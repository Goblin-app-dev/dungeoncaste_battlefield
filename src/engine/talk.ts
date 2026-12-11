import type { GameObject, GameState, Topic, World } from '../models/types';
import { visibleObjects } from '../models/world';
import { joinList } from './describe';
import { scholarGift } from './guide';
import { resolveTarget } from './keywords';
import { hasTried, markTried } from './search';
import { objectToTarget } from './targets';

/** Talking takes no time. What people know is written on them, as `topics` in their area's file. */

export function peopleHere(world: World, state: GameState): GameObject[] {
  return visibleObjects(world, state, state.locationId).filter((object) => object.kind === 'npc');
}

const heardKey = (topic: Topic) => `ask-${topic.name}`;

export const hasHeard = (state: GameState, person: GameObject, topic: Topic) =>
  hasTried(state, heardKey(topic), person.id);

function topicAbout(person: GameObject, asked: string): Topic | undefined {
  const words = asked.split(/[^a-z']+/);
  return (
    person.topics?.find((topic) => topic.name.toLowerCase() === asked || topic.keywords.includes(asked)) ??
    person.topics?.find((topic) => topic.keywords.some((keyword) => words.includes(keyword)))
  );
}

export function talk(world: World, state: GameState, who: string, about?: string): string {
  const people = peopleHere(world, state);
  if (people.length === 0) return 'There is nobody here to talk to.';
  const found = resolveTarget(who, people.map(objectToTarget));
  const person =
    found.status === 'match'
      ? people.find((each) => each.id === found.target.id)
      : !who && people.length === 1
        ? people[0]
        : undefined;
  if (!person) return `Talk to whom? Here: ${joinList(people.map((each) => each.name))}.`;
  if (state.combat) return 'Not in the middle of a fight.';
  state.lastTarget = { type: 'object', id: person.id };

  // The answer first, then the card.
  const gift = (person.id === 'scholar' && scholarGift(state)) || '';
  const says = (text: string) => (gift ? `${text} ${gift}` : text);

  const topics = person.topics ?? [];
  const asks = topics.length > 0 ? ` You could ask about ${joinList(topics.map((topic) => topic.name))}.` : '';
  if (!about) return says(`${person.greeting ?? `${person.name} nods, and says nothing.`}${asks}`);
  const topic = topicAbout(person, about);
  if (!topic) return says(`${person.name} knows nothing about that.${asks}`);
  markTried(state, heardKey(topic), person.id);
  return says(topic.says);
}

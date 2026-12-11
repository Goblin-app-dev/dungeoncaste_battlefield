import { getLocation, inCompassOrder, visibleExits } from '../models/world';
import type { GameState, Target, World } from '../models/types';
import { mobsHere } from './combat';
import { joinList } from './describe';
import { exitGate } from './rules';

/** What can be seen down each open way. */
export function scanLine(world: World, state: GameState): string {
  const seen = inCompassOrder(world, state.locationId, visibleExits(world, state, state.locationId))
    // Nobody can look through a portal.
    .filter((exit) => !exit.portal && exitGate(world, state, exit).ok)
    .map((exit) => {
      const there = mobsHere(world, { ...state, locationId: exit.to });
      return `${exit.label}, ${joinList(there.map((mob) => mob.def.name.toLowerCase())) || 'nothing moving'}`;
    });
  return seen.length > 0 ? `You look about. ${seen.join('; ')}.` : 'There is nowhere to look into from here.';
}

/** The word that matters in "the old beard", and the ways it might be written. */
function forms(words: string): string[] {
  const last = words.toLowerCase().replace(/[^a-z' -]/g, '').trim().split(/\s+/).pop() ?? '';
  if (last.length < 3) return [];
  return [last, `${last}s`, last.replace(/es$/, ''), last.replace(/s$/, '')].filter((each) => each.length >= 3);
}

const says = (text: string, words: string) =>
  forms(words).some((form) => new RegExp(`\\b${form}\\b`, 'i').test(text));

export type Mention =
  /** Written up for this room. */
  | { kind: 'detail'; text: string }
  /** A part of something here, which answers for it. */
  | { kind: 'part'; of: Target }
  /** Only the room's own words speak of it. */
  | { kind: 'scenery'; word: string };

/** Something the words mention that is no thing of its own. */
export function mentionOf(world: World, state: GameState, words: string, targets: Target[]): Mention | undefined {
  const room = getLocation(world, state.locationId);
  const wanted = forms(words);
  const detail = room.details?.find((each) => each.words.some((word) => wanted.includes(word)));
  if (detail) return { kind: 'detail', text: detail.text };

  const of = targets.find((target) => {
    if (target.ref.type === 'object') return says(world.objects[target.ref.id]?.description ?? '', words);
    if (target.ref.type === 'item') return says(world.items[target.ref.id]?.description ?? '', words);
    if (target.ref.type !== 'mob') return false;
    const mob = world.mobs[target.ref.id];
    return Boolean(mob) && says(`${mob!.description} ${mob!.roomText}`, words);
  });
  if (of) return { kind: 'part', of };

  const told = `${room.description} ${room.lookText ?? ''} ${room.ambience ?? ''} ${room.exits.map((exit) => exit.description ?? '').join(' ')}`;
  return says(told, words) ? { kind: 'scenery', word: words.toLowerCase().trim() } : undefined;
}

const TREES = /\b(tree|trees|oak|oaks|pine|pines|beech|beeches|evergreen|evergreens)\b/i;

/** An ordinary tree that is here to be climbed. A tree that is a way up has its own exit. */
export function treeToClimb(world: World, state: GameState, words: string): boolean {
  if (!TREES.test(words)) return false;
  const room = getLocation(world, state.locationId);
  if (room.exits.some((exit) => exit.label === 'up' || exit.label === 'down')) return false;
  const things = (room.objects ?? []).flatMap((id) => world.objects[id] ?? []);
  const itsOwn = things.some(
    (thing) => TREES.test(`${thing.name} ${thing.keywords.join(' ')}`) && (thing.refusals?.climb || thing.responses?.climb),
  );
  if (itsOwn) return false;
  const named = things.map((thing) => thing.name).join(' ');
  return TREES.test(`${room.description} ${room.lookText ?? ''} ${named}`);
}

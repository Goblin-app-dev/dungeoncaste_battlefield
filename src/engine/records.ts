import type { GameState, MobDefinition, MobId, World } from '../models/types';
import { isContainer } from '../models/world';
import { joinList } from './describe';
import { kindOf } from './foes';
import { log } from './state';

export interface RecordEntry {
  by: string;
  at: string;
}

/**
 * Shared by every character, which is why this is not part of a save. Played
 * alone, "everyone" is everyone who uses this browser. On a server it is everyone there.
 */
export interface RecordBook {
  /** Who was first, by what they did: `enter:hall`, `kill:ghoul`, `level:3`. */
  firsts: Record<string, RecordEntry>;
  largest?: RecordEntry & { mobId: MobId };
}

export function emptyRecords(): RecordBook {
  return { firsts: {} };
}

/** Adds to a count kept for the whole life of the character. */
export function tally(state: GameState, key: string, amount = 1): void {
  state.tally[key] = (state.tally[key] ?? 0) + amount;
}

/** "A Ghoul" and "Large Fountain" both read as "the" something here. */
const named = (entry: { name: string } | undefined, id: string) =>
  `the ${(entry?.name ?? id).replace(/^(?:an?|the) /i, '')}`;

/** Acts that are everyday, or already a first of another kind. */
const PLAIN_ACTS = ['examine', 'look', 'search', 'sweep', 'take', 'open', 'close', 'attack'];

const PHRASES: Record<string, string> = {
  drink: 'drink from',
  listen: 'listen at',
  pick_lock: 'pick the lock of',
  cut: 'cut open',
};

/** Every kind of first. Each covers all the world holds, so new areas need no new code. */
const KINDS: Record<
  string,
  { of: (world: World, state: GameState) => string[]; says: (world: World, id: string) => string }
> = {
  enter: {
    of: (_, state) => state.visited,
    says: (world, id) => `reach “${world.locations[id]?.name ?? id}”`,
  },
  kill: {
    of: (world, state) => Object.keys(world.mobs).filter((id) => state.tally[`kill:${id}`]),
    says: (world, id) => `kill ${named(world.mobs[id], id)}`,
  },
  find: {
    of: (_, state) => state.discovered,
    says: (world, id) => `find ${named(world.objects[id], id)}`,
  },
  open: {
    of: (world, state) =>
      Object.values(world.objects)
        .filter((object) => isContainer(object) && object.state?.open !== true)
        .filter((object) => state.objectStates[object.id]?.open === true)
        .map((object) => object.id),
    says: (world, id) => `open ${named(world.objects[id], id)}`,
  },
  hold: {
    // Everyone starts with the kit, so picking a piece of it back up is no first.
    of: (world, state) =>
      state.character.inventory
        .map((entry) => entry.itemId)
        .filter((id) => !world.startingItems?.includes(id)),
    says: (world, id) => `hold ${named(world.items[id], id)}`,
  },
  act: {
    of: (_, state) => (state.tried ?? []).filter((key) => !PLAIN_ACTS.includes(key.split(':')[0]!)),
    says: (world, key) => {
      const [action = '', id = ''] = key.split(':');
      const verb = (world.actions[action]?.label ?? action).toLowerCase();
      return `${PHRASES[action] ?? verb} ${named(world.objects[id], id)}`;
    },
  },
  level: {
    of: (_, state) => Array.from({ length: state.character.level - 1 }, (_, index) => `${index + 2}`),
    says: (_, id) => `reach level ${id}`,
  },
  life: {
    of: (_, state) => ['deaths', 'corpses'].filter((id) => state.tally[id]),
    says: (_, id) => (id === 'deaths' ? 'die' : 'recover a corpse'),
  },
};

/** Everything this character has done that somebody could have been first to do. */
export function deeds(world: World, state: GameState): string[] {
  return Object.entries(KINDS).flatMap(([kind, { of }]) =>
    of(world, state).map((id) => `${kind}:${id}`),
  );
}

export function describeFirst(world: World, key: string): string {
  const [kind = '', id = ''] = key.split(/:(.*)/);
  return KINDS[kind]?.says(world, id) ?? key;
}

/**
 * Enter whatever was done since `before` that nobody had done. Only new deeds
 * count, so a reset does not hand everything back to whoever is playing.
 */
export function claimFirsts(
  world: World,
  state: GameState,
  before: string[],
  book: RecordBook | undefined,
): void {
  if (!book) return;
  const won = [...new Set(deeds(world, state))].filter(
    (key) => !before.includes(key) && !book.firsts[key],
  );
  if (won.length === 0) return;
  for (const key of won) {
    book.firsts[key] = { by: state.character.name, at: new Date().toISOString() };
    if (!state.firsts.includes(key)) state.firsts.push(key);
  }
  log(state, 'system', `First ever to ${joinList(won.map((key) => describeFirst(world, key)))}.`);
}

/** Bigger by level, then by how much it takes to bring down. */
function larger(a: MobDefinition, b: MobDefinition | undefined): boolean {
  if (!b) return true;
  return a.level !== b.level ? a.level > b.level : a.hp > b.hp;
}

/**
 * What a character was there for, whether or not the blow was theirs: this kind of
 * monster down, and whether it was two, three or four times their level.
 */
export function noteFeats(world: World, state: GameState, mobId: MobId, level = state.character.level): void {
  const def = world.mobs[mobId];
  if (!def) return;
  state.tally[`feat:${kindOf(mobId)}`] = 1;
  for (const times of [2, 3, 4]) {
    if (def.level >= times * level) state.tally[`feat:x${times}`] = 1;
  }
}

/**
 * Count a kill, and note it if it is the largest yet. Without a book, as in
 * tests or while records are paused, only the character's own counts change.
 */
export function recordKill(
  world: World,
  state: GameState,
  mobId: MobId,
  book: RecordBook | undefined,
  /** The level before the kill paid out. */
  level = state.character.level,
): void {
  const def = world.mobs[mobId];
  if (!def) return;
  noteFeats(world, state, mobId, level);
  tally(state, 'kills');
  tally(state, `kill:${kindOf(mobId)}`);
  state.tally.strongest = Math.max(state.tally.strongest ?? 0, def.level);
  if (!book || !larger(def, book.largest && world.mobs[book.largest.mobId])) return;
  book.largest = { mobId, by: state.character.name, at: new Date().toISOString() };
  tally(state, 'largestKills');
  log(state, 'system', `Record: ${def.name} is the largest monster yet killed, and the blow was yours.`);
}

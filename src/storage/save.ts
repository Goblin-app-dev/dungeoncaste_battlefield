import type { Character, GameState, World } from '../models/types';
import { hydrateMobStates } from '../engine/state';
import { createCharacter, hasItem, spareQty } from '../models/character';
import { equipSlotFor, wearTrouble } from '../models/gear';
import { fullHealth } from '../models/progression';
import { evenStats } from '../models/stats';
import { sameRank } from '../models/royals';
import { initialObjectStates } from '../models/world';

export const SAVE_VERSION = 2;
export const SAVE_SLOT = 'watchtower';

export interface SaveFile {
  version: number;
  savedAt: string;
  locationId: string;
  state: GameState;
}

export function toSaveFile(state: GameState): SaveFile {
  return {
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    locationId: state.locationId,
    state,
  };
}

export interface LoadResult {
  state: GameState;
  savedAt: string;
}

/** Older saves lack what has been added since; take that from the world. */
function hydrateObjectStates(
  world: World,
  saved: GameState['objectStates'],
): GameState['objectStates'] {
  const states = initialObjectStates(world);
  for (const [id, state] of Object.entries(saved)) {
    states[id] = { ...states[id], ...state };
  }
  return states;
}

/**
 * Where a thing is worn, and the level it needs, belong to the world: older saves kept cloaks
 * and vests in one "armor" slot. What cannot be worn any more goes back in the pack.
 */
function hydrateEquipment(world: World, character: Character): Character['equipment'] {
  const { equipment } = createCharacter();
  for (const id of Object.values(character.equipment ?? {})) {
    const item = world.items[id ?? ''];
    const probe = { ...character, equipment };
    const slot = item && equipSlotFor(probe, item);
    if (item && slot && !equipment[slot] && hasItem(character, item.id) && spareQty(probe, item) > 0 && !wearTrouble(character, item)) {
      equipment[slot] = item.id;
    }
  }
  return equipment;
}

/**
 * Saves from when there were four stats begin again even. Health follows from stats, gear, level
 * and cards, so it is worked out afresh and no save can be left with another.
 */
function settled(world: World, saved: Character): Character {
  const base = {
    ...saved,
    inventory: saved.inventory.filter((entry) => world.items[entry.itemId]),
    attributes: saved.attributes.precision === undefined ? evenStats() : saved.attributes,
  };
  const character = { ...base, equipment: hydrateEquipment(world, base) };
  const max = fullHealth(world, character);
  return { ...character, hp: { max, current: Math.max(1, Math.min(max, character.hp.current)) } };
}

/**
 * Rebuilds a usable state from a save, filling in anything an older save is
 * missing and refusing saves that do not match this world.
 */
export function fromSaveFile(world: World, file: unknown): LoadResult | null {
  if (!file || typeof file !== 'object') return null;
  const save = file as Partial<SaveFile>;
  if (save.version !== SAVE_VERSION) return null;
  if (!save.state || typeof save.state !== 'object') return null;

  const state = save.state as GameState;
  if (!state.character || !state.locationId) return null;
  // A room can be redrawn away under somebody's feet. They wake somewhere safe rather than losing the save.
  if (!world.locations[state.locationId]) state.locationId = world.arrival ?? world.startLocation;

  // Older saves could slot two cards of one rank. The extra ones go back into the deck.
  const slots: string[] = [];
  const extra: string[] = [];
  for (const card of state.character.slots ?? []) (sameRank(slots, card) ? extra : slots).push(card);

  return {
    state: {
      ...state,
      heldCards: extra.length ? [...(state.heldCards ?? []), ...extra] : state.heldCards,
      turn: state.turn ?? 0,
      seed: state.seed ?? 1,
      draws: state.draws ?? 0,
      visited: state.visited ?? [state.locationId],
      discovered: state.discovered ?? [],
      achievements: state.achievements ?? [],
      tally: state.tally ?? {},
      firsts: state.firsts ?? [],
      ground: state.ground ?? {},
      flags: state.flags ?? {},
      objectStates: hydrateObjectStates(world, state.objectStates ?? {}),
      mobs: hydrateMobStates(world, state.mobs ?? {}),
      log: state.log ?? [],
      gameOver: state.gameOver ?? false,
      character: settled(world, {
        ...state.character,
        xp: state.character.xp ?? 0,
        level: state.character.level ?? 1,
        cards: state.character.cards ?? [],
        slots: state.character.slots && slots,
        locked: state.character.locked?.filter((card) => slots.includes(card)),
        // Older saves gave everyone ranks. Only court cards do that, and there are none yet.
        skills: createCharacter().skills,
        inventory: state.character.inventory ?? [],
      }),
    },
    savedAt: save.savedAt ?? new Date(0).toISOString(),
  };
}

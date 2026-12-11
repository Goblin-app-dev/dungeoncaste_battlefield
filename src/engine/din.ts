import type { GameState, LocationId, MobId, World } from '../models/types';
import { getLocation } from '../models/world';
import { ensureBattlefield } from './battlefield';
import { happens } from './chance';
import { log } from './state';
import { noseFor } from './temper';

/**
 * Noise, and who comes to see about it. Monsters move only here: `MobState.at` says one
 * is away from the room that holds it, and clearing that sends it home. Anything that
 * makes monsters wander later can use the same.
 */

/** Percent chance a blow at a thing brings something: for the first, and added by each more. */
export const DIN = { first: 10, more: 5, most: 40 };
/** Turns of quiet, or beats on a server, for one blow to be forgotten. */
export const DIN_FADES = 6;
/** How many rooms off something can hear. */
const EARSHOT = 3;
/** How far above its area a visitor may be. */
const ABOVE = 2;

/** Every monster in a room: those that belong there and have not gone, and those that have come. */
export function mobIdsIn(world: World, state: Pick<GameState, 'mobs'>, room: LocationId): MobId[] {
  const home = (world.locations[room]?.mobs ?? []).filter((id) => !state.mobs[id]?.at);
  const come = Object.keys(state.mobs).filter((id) => state.mobs[id]!.at === room);
  return come.length > 0 ? [...home, ...come] : home;
}

const clock = (state: GameState): number => state.now ?? state.turn;

/** Blows still ringing here. */
function ringing(state: GameState): number {
  const { din } = state;
  if (!din || din.room !== state.locationId) return 0;
  return Math.max(0, din.blows - Math.floor((clock(state) - din.when) / DIN_FADES));
}

/** The chance the next blow brings something. Nothing in town or where beginners are. */
export function dinChance(world: World, state: GameState): number | undefined {
  if (getLocation(world, state.locationId).sheltered) return undefined;
  return Math.min(DIN.most, DIN.first + DIN.more * ringing(state));
}

/** The rooms within earshot, nearest first, through ways that stand open to anyone. */
function nearby(world: World, from: LocationId): LocationId[] {
  const area = getLocation(world, from).area;
  const steps = new Map<LocationId, number>([[from, 0]]);
  for (const [room, far] of steps) {
    if (far >= EARSHOT) continue;
    for (const exit of getLocation(world, room).exits) {
      if (exit.portal || exit.requires?.length || exit.revealedBy || steps.has(exit.to)) continue;
      const next = getLocation(world, exit.to);
      if (next.area === area && !next.sheltered) steps.set(exit.to, far + 1);
    }
  }
  steps.delete(from);
  return [...steps.keys()];
}

/** Who would come: a living, free, ordinary monster that is wary or hostile. The hostile first, then the nearest. */
function whoHears(world: World, state: GameState): MobId | undefined {
  const here = getLocation(world, state.locationId);
  const level = (here.level ?? 1) + ABOVE;
  const able = nearby(world, here.id).flatMap((room) =>
    (getLocation(world, room).mobs ?? []).filter((id) => {
      const def = world.mobs[id];
      const mob = state.mobs[id];
      if (!def || !mob?.alive || mob.dormant || mob.at || mob.engaged || mob.players) return false;
      return def.level <= level && noseFor(def) > 0;
    }),
  );
  return able.sort((a, b) => noseFor(world.mobs[b]!) - noseFor(world.mobs[a]!))[0];
}

/** One at a time: nothing else comes while a visitor is still about the area. */
function visited(world: World, state: GameState): boolean {
  const area = getLocation(world, state.locationId).area;
  return Object.values(state.mobs).some((mob) => mob.alive && mob.at && getLocation(world, mob.at).area === area);
}

/** A loud blow has landed on something. */
export function din(world: World, state: GameState): void {
  const chance = dinChance(world, state);
  if (chance === undefined) return;
  state.din = { room: state.locationId, blows: ringing(state) + 1, when: clock(state) };
  if (!happens(state, chance) || visited(world, state)) return;
  const id = whoHears(world, state);
  if (!id) return;
  const mob = state.mobs[id]!;
  mob.at = state.locationId;
  mob.engaged = true;
  state.combat = true;
  ensureBattlefield(world, state);
  state.combatTarget ??= id;
  delete state.unseen;
  log(state, 'harm', `${world.mobs[id]!.name} comes to see what the noise is, and goes for you.`, 'foe');
}

/** Alone: whatever has been left behind goes back where it belongs. A server does this for itself. */
export function goHome(state: GameState): void {
  if (state.shared) return;
  for (const mob of Object.values(state.mobs)) {
    if (!mob.at || mob.wandering || mob.at === state.locationId) continue;
    delete mob.at;
    delete mob.engaged;
  }
}

export const WANDER_ROOM_CAP = 2;

/** Moves eligible non-newbie mobs between adjacent open rooms in their area, respecting noWander and a 2-mob room cap. */
export function wanderStep(
  world: World,
  mobs: Record<MobId, import('../models/types').MobState>,
  tick: number,
  seed: number,
  blockedRooms: Set<LocationId> = new Set(),
): Array<{ mobId: MobId; from: LocationId; to: LocationId }> {
  if (tick <= 0 || tick % 12 !== 0) return [];
  const homeOf = new Map<MobId, LocationId>();
  for (const room of Object.values(world.locations)) {
    for (const id of room.mobs ?? []) homeOf.set(id, room.id);
  }
  const candidates = Object.keys(mobs).filter((id) => {
    const def = world.mobs[id];
    const mob = mobs[id];
    const homeId = homeOf.get(id);
    if (!def || !mob || !homeId) return false;
    if (def.rank !== 'normal' || def.level < 2) return false;
    if (!mob.alive || mob.dormant || mob.engaged || mob.players) return false;
    const home = world.locations[homeId];
    const currentId = mob.at ?? homeId;
    if (!home || home.noWander || home.sheltered) return false;
    if (blockedRooms.has(currentId)) return false;
    return true;
  });
  if (candidates.length === 0) return [];

  const moved: Array<{ mobId: MobId; from: LocationId; to: LocationId }> = [];
  const picks = 1;
  for (let i = 0; i < picks; i += 1) {
    const idx = Math.abs((seed * 31 + tick * 17 + i * 13) % candidates.length);
    const mobId = candidates[idx]!;
    const mob = mobs[mobId]!;
    const homeId = homeOf.get(mobId)!;
    const fromId = mob.at ?? homeId;
    const fromRoom = world.locations[fromId];
    const homeRoom = world.locations[homeId];
    if (!fromRoom || !homeRoom) continue;

    const exits = fromRoom.exits.filter((exit) => {
      if (exit.portal || exit.requires?.length || exit.revealedBy) return false;
      const dest = world.locations[exit.to];
      if (!dest || dest.area !== homeRoom.area) return false;
      if (dest.noWander || dest.sheltered || blockedRooms.has(dest.id)) return false;
      const livingInDest = mobIdsIn(world, { mobs }, dest.id).filter((id) => mobs[id]?.alive).length;
      return livingInDest < WANDER_ROOM_CAP;
    });
    if (exits.length === 0) continue;

    const chosen = exits[Math.abs((seed + tick + i) % exits.length)]!;
    const toId = chosen.to;
    if (toId === homeId) {
      delete mob.at;
      delete mob.wandering;
    } else {
      mob.at = toId;
      mob.wandering = true;
    }
    moved.push({ mobId, from: fromId, to: toId });
  }
  return moved;
}

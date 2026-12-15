import { worthTo } from '../models/rework';
import { armourWords, temperWords } from '../engine/temper';
import { dinChance } from '../engine/din';
import { drawAt } from '../engine/chance';
import { genId } from '../engine/gearGen';
import { startArena } from '../engine/arena';
import type {
  ActionContext,
  ActionDefinition,
  ActionOutcome,
  Effect,
  Exit,
  GameLocation,
  GameObject,
  ItemDefinition,
  StateValue,
} from '../models/types';
import {
  EQUIP_SLOTS,
  hasItem,
  inventoryQty,
  spareQty,
} from '../models/character';
import { harmFrom } from '../models/difficulty';
import { COINS, equipSlotFor, placesFor, wearTrouble, wornSlotOf } from '../models/gear';
import { changeText } from '../engine/gearStats';
import {
  getLocation,
  holdsKeyFor,
  isContainer,
  itemsInside,
  opensEasily,
  readObjectState,
  taskLevel,
  trapSpotted,
  trapStateOf,
  visibleExits,
  visibleObjects,
} from '../models/world';
import { exitGate } from '../engine/rules';
import { insideText, isSearched, searchObject, sweepQueue } from '../engine/search';
import { stepsFor } from '../engine/suggest';
import {
  ambush,
  attackMob,
  attackWith,
  closeAndStrike,
  considerMob,
  drinkDraught,
  eatFood,
  fleeChance,
  inCombat,
  objectBlow,
  planDrink,
} from '../engine/combat';
import { attempt, between } from '../engine/chance';
import { skillNamed } from '../engine/royalFight';
import { restTimes } from '../engine/recovery';
import { scanLine } from '../engine/around';
import { describeLocation, joinList } from '../engine/describe';
import { template } from '../engine/text';

function stateOf(ctx: ActionContext, key: string): StateValue | undefined {
  return ctx.target?.ref.type === 'object'
    ? readObjectState(ctx.state, ctx.world, ctx.target.ref.id, key)
    : undefined;
}

function setState(ctx: ActionContext, key: string, value: StateValue) {
  if (ctx.target?.ref.type !== 'object') return [];
  return [
    { type: 'setObjectState' as const, objectId: ctx.target.ref.id, key, value },
  ];
}

/** Harm from a mistake here, by how far along the world it is. */
function harm(ctx: ActionContext, kind: Parameters<typeof harmFrom>[0]): Effect {
  return { type: 'damage', amount: harmFrom(kind, taskLevel(ctx.world, ctx.state, objectTarget(ctx))) };
}

/** Percent of your own health that a bad blow at a thing, or the last one, costs. It never finishes you. */
const RECOIL = 5;

function recoil(ctx: ActionContext, times: number) {
  const { hp } = ctx.state.character;
  const amount = Math.max(1, Math.round((hp.max * RECOIL * times) / 100));
  return { type: 'damage' as const, amount: Math.min(amount, Math.max(0, hp.current - 1)) };
}

/** The trap on the current target, if it has one and is still armed. */
function armedTrap(ctx: ActionContext) {
  const object = objectTarget(ctx);
  if (!object?.trap) return undefined;
  if (trapStateOf(ctx.world, ctx.state, object.id) !== 'armed') return undefined;
  return object;
}

/** Searching or opening a container you have not disarmed sets the trap off. */
function springTrap(ctx: ActionContext): ActionOutcome | undefined {
  const object = armedTrap(ctx);
  if (!object?.trap) return undefined;
  return {
    tier: 'failure',
    text: object.trap.triggerText,
    effects: [
      ...setState(ctx, 'trap', 'sprung'),
      harm(ctx, 'trap'),
    ],
  };
}

function itemTarget(ctx: ActionContext): ItemDefinition | undefined {
  return ctx.target?.ref.type === 'item' ? ctx.world.items[ctx.target.ref.id] : undefined;
}

function itemEntry(ctx: ActionContext, itemId: string) {
  const lying = ctx.state.ground[ctx.state.locationId] ?? [];
  return [...ctx.state.character.inventory, ...lying].find((entry) => entry.itemId === itemId);
}

/** True when the named item is on the floor rather than in the pack. */
function isLoose(ctx: ActionContext): boolean {
  return ctx.target?.ref.type === 'item' && ctx.target.ref.locationId !== undefined;
}

const MID_FIGHT = 'You are in the middle of a fight. Flee, or finish it.';

function isOpen(ctx: ActionContext, item: ItemDefinition): boolean {
  return itemEntry(ctx, item.id)?.state?.open === true;
}

function objectTarget(ctx: ActionContext): GameObject | undefined {
  return ctx.target && ctx.target.ref.type === 'object'
    ? ctx.world.objects[ctx.target.ref.id]
    : undefined;
}

const look: ActionDefinition = {
  id: 'look',
  label: 'Look',
  verbs: ['look', 'l'],
  phrases: ['look around', 'look about', 'take a look', 'survey the room'],
  needsTarget: false,
  universal: true,
  outcomes: { neutral: { tier: 'neutral', text: '' } },
  resolve: (ctx) => {
    const view = describeLocation(ctx.world, ctx.state);
    const lines = [view.lookText];
    if (view.mobs.length > 0) {
      lines.push(view.mobs.map((mob) => mob.roomText).join(' '));
    }
    if (view.objects.length > 0) {
      lines.push(`You can see ${joinList(view.objects.map((object) => object.name.toLowerCase()))}.`);
    } else if (view.mobs.length === 0 && view.ground.length === 0) {
      lines.push('There is nothing else of note here.');
    }
    if (view.ground.length > 0) {
      lines.push(`On the ground: ${joinList(view.ground.map((name) => name.toLowerCase()))}.`);
    }
    // Exits are shown on their own line under the command bar, not in the prose.
    return { tier: 'neutral', text: lines.join(' ') };
  },
};

const examine: ActionDefinition = {
  id: 'examine',
  label: 'Examine',
  verbs: ['examine', 'inspect', 'check', 'study', 'look at', 'read', 'x', 'ex', 'exam'],
  phrases: ['look closely at', 'take a closer look at', 'see what is', 'what is'],
  needsTarget: true,
  universal: true,
  outcomes: { neutral: { tier: 'neutral', text: 'You examine the {target}.' } },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Examine what?' };

    if (ctx.target.ref.type === 'item') {
      const item = ctx.world.items[ctx.target.ref.id];
      if (!item) return { tier: 'neutral', text: 'You examine it closely.' };
      if (item.readText && isOpen(ctx, item)) return { tier: 'neutral', text: item.readText };
      return { tier: 'neutral', text: item.description };
    }
    if (ctx.target.ref.type === 'exit') {
      const location = getLocation(ctx.world, ctx.state.locationId);
      const exit = location.exits.find((candidate) => candidate.label === ctx.target?.ref.id);
      return {
        tier: 'neutral',
        text:
          exit?.description ??
          `It leads to ${ctx.world.locations[exit?.to ?? '']?.name ?? 'somewhere else'}.`,
      };
    }
    if (ctx.target.ref.type === 'location') {
      return { tier: 'neutral', text: describeLocation(ctx.world, ctx.state).description };
    }
    if (ctx.target.ref.type === 'mob') {
      const mob = ctx.world.mobs[ctx.target.ref.id];
      if (mob) {
        const armour = armourWords(mob);
        return { tier: 'neutral', text: `${mob.description}${armour ? ` ${armour}` : ''} ${temperWords(mob, ctx.state.mobs[mob.id]?.engaged)}` };
      }
    }

    const object = objectTarget(ctx);
    if (!object) return { tier: 'failure', text: 'You examine it closely.' };
    const trap = object.trap;
    const trapLine =
      trap && !trapSpotted(ctx.world, ctx.state, object.id) ? ` ${trap.description}` : '';
    const custom = object.responses?.examine;
    const condition = stateOf(ctx, 'examinedNote');
    const extra = typeof condition === 'string' ? ` ${condition}` : '';
    const document = object.itemId ? ctx.world.items[object.itemId] : undefined;
    if (document?.readText && stateOf(ctx, 'open') === true) {
      return { tier: 'neutral', text: document.readText };
    }
    const hints = stepsFor(ctx.world, ctx.state, object, true)
      .filter((step) => step.ready)
      .map((step) => step.command)
      .slice(0, 3);
    const insideLine =
      isContainer(object) && stateOf(ctx, 'open') === true
        ? ` ${insideText(ctx.world, ctx.state, object)}`
        : '';
    const hintLine = hints.length > 0 ? ` Try: ${hints.join(', ')}.` : '';
    return {
      tier: 'neutral',
      text: `${custom ?? object.description}${extra}${insideLine}${trapLine}${hintLine}`,
      effects: trapLine ? setState(ctx, 'trapSeen', true) : [],
      hints,
    };
  },
};

const search: ActionDefinition = {
  id: 'search',
  label: 'Search',
  verbs: ['search', 'rummage', 'investigate', 's'],
  phrases: ['search the room', 'search around', 'look for', 'check for traps'],
  needsTarget: false,
  universal: true,
  outcomes: { neutral: { tier: 'neutral', text: 'You search carefully but find nothing.' } },
  resolve: (ctx) => {
    if (!ctx.target || ctx.target.ref.type === 'location') {
      if (inCombat(ctx.world, ctx.state)) return { tier: 'failure', text: MID_FIGHT };
      const objects = sweepQueue(ctx.world, ctx.state);
      if (objects.length === 0) {
        return { tier: 'neutral', text: 'You search the room thoroughly. Nothing else turns up.' };
      }
      return {
        tier: 'success',
        // Each thing costs its own turn as the sweep reaches it; see searchRound.
        turns: 0,
        text: 'You search the room, one thing at a time.',
        effects: [{ type: 'startSweep', objects }],
      };
    }

    const sprung = springTrap(ctx);
    if (sprung) return sprung;

    const object = objectTarget(ctx);
    if (!object) {
      return { tier: 'neutral', text: `You search the ${ctx.target.shortName} but find nothing.` };
    }

    const { find } = object;
    if (find?.verbs.includes('search')) {
      const key = 'found:' + object.id;
      if (ctx.state.flags[key]) return { tier: 'neutral', text: find.again };
      return {
        tier: 'success',
        text: find.text,
        effects: [
          { type: 'setFlag', flag: key, value: true },
          ...(find.itemId ? [{ type: 'addItem' as const, itemId: find.itemId, qty: find.qty ?? 1 }] : []),
        ],
      };
    }

    const look = object.responses?.examine ?? object.description;
    const result = searchObject(ctx.world, ctx.state, object);
    return { tier: 'neutral', text: `${look} ${result.text}`, effects: result.effects };
  },
};

const open: ActionDefinition = {
  id: 'open',
  label: 'Open',
  verbs: ['open'],
  phrases: ['open up', 'pull open', 'push open'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You open the {target}.' } },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Open what?' };

    const carried = itemTarget(ctx);
    if (carried && isLoose(ctx)) {
      return { tier: 'failure', text: `Pick up the ${carried.shortName} first.` };
    }
    // A purse from before they paid out on being taken.
    if (carried?.coins) {
      const qty = inventoryQty(ctx.state.character, carried.id);
      return {
        tier: 'success',
        text: `You open the ${carried.shortName}.`,
        effects: [{ type: 'removeItem', itemId: carried.id, qty }, { type: 'addItem', itemId: carried.id, qty }],
      };
    }
    if (carried) {
      if (!carried.readText) {
        return { tier: 'failure', text: `${ctx.target.name} is not something that opens.` };
      }
      if (isOpen(ctx, carried)) {
        return { tier: 'failure', text: `The ${carried.shortName} is already open.` };
      }
      return {
        tier: 'success',
        text: carried.openText ?? `You open the ${carried.shortName}.`,
        effects: [{ type: 'setItemState', itemId: carried.id, key: 'open', value: true }],
      };
    }

    if (stateOf(ctx, 'open') === true) {
      return { tier: 'failure', text: `${ctx.target.name} is already open.` };
    }
    const locked = stateOf(ctx, 'locked') === true;
    if (locked && !holdsKeyFor(ctx.world, ctx.state, ctx.target.ref.id)) {
      return { tier: 'failure', text: `${ctx.target.name} is locked.` };
    }

    const sprung = springTrap(ctx);
    if (sprung) return sprung;

    const object = objectTarget(ctx);
    const contents = [...(object?.contents ?? [])];
    const looted = stateOf(ctx, 'looted') === true;
    if (object?.richLoot && !looted) {
      const base = [...object.id].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 17) & 0x7fffffff;
      for (let i = 0; i < object.richLoot.rolls; i += 1) {
        const roll = drawAt(ctx.state.seed, 8_000_000 + base + i * 97);
        contents.push(genId(object.richLoot.level, 1 + Math.floor(roll * 1e6)));
      }
    }
    const effects: NonNullable<ActionOutcome['effects']> = setState(ctx, 'open', true);
    if (locked) effects.push(...setState(ctx, 'locked', false));
    let extra = '';

    if (contents.length > 0 && !looted) {
      for (const itemId of contents) {
        effects.push({ type: 'stockItem', itemId, container: ctx.target.ref.id });
      }
      effects.push(...setState(ctx, 'looted', true), { type: 'findCard', numbersOnly: object?.numberCard });
    }
    if (isContainer(object)) {
      const names = [
        ...(looted ? [] : contents),
        ...itemsInside(ctx.state, object.id).map((entry) => entry.itemId),
      ].map((itemId) => ctx.world.items[itemId]?.name ?? itemId);
      extra = names.length > 0 ? ` Inside: ${joinList(names)}.` : ' It is empty.';
    }

    return {
      tier: 'success',
      text: `${locked ? 'The key turns. ' : ''}${template('You open the {target}.', ctx)}${extra}${!looted && object?.lootNote ? ` ${object.lootNote}` : ''}`,
      effects,
    };
  },
};

const close: ActionDefinition = {
  id: 'close',
  label: 'Close',
  verbs: ['close', 'shut'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You close {target}.' } },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Close what?' };

    const carried = itemTarget(ctx);
    if (carried && isLoose(ctx)) {
      return { tier: 'failure', text: `Pick up the ${carried.shortName} first.` };
    }
    if (carried) {
      if (!carried.readText || !isOpen(ctx, carried)) {
        return { tier: 'failure', text: `${ctx.target.name} is not open.` };
      }
      return {
        tier: 'success',
        text: `You fold the ${carried.shortName} closed.`,
        effects: [{ type: 'setItemState', itemId: carried.id, key: 'open', value: false }],
      };
    }

    if (stateOf(ctx, 'open') !== true) {
      return { tier: 'failure', text: `${ctx.target.name} is already closed.` };
    }
    return {
      tier: 'success',
      text: template('You close {target}.', ctx),
      effects: setState(ctx, 'open', false),
    };
  },
};

function takeFixture(object: GameObject): Effect[] {
  return [
    { type: 'addItem', itemId: object.itemId ?? '' },
    { type: 'setObjectState', objectId: object.id, key: 'taken', value: true },
  ];
}

/** GET ALL CHEST: everything in a container, opening it on the way if that is easy. */
function takeAllFrom(ctx: ActionContext, object: GameObject): ActionOutcome {
  if (!isContainer(object)) {
    // A grave or a nest: whatever searching it has turned up.
    const given = Object.values(object.reveals ?? {}).flat();
    const finds = roomObjects(ctx).filter(
      (found) =>
        found.itemId !== undefined &&
        given.includes(found.id) &&
        readObjectState(ctx.state, ctx.world, found.id, 'taken') !== true,
    );
    if (finds.length > 0) {
      const names = finds.map(
        (found) => ctx.world.items[found.itemId ?? '']?.name ?? found.shortName,
      );
      return {
        tier: 'success',
        text: `You take what you found: ${joinList(names)}.`,
        effects: finds.flatMap(takeFixture),
      };
    }
    return isSearched(ctx.world, ctx.state, object.id)
      ? { tier: 'neutral', text: `There is nothing more in the ${object.shortName}.` }
      : {
          tier: 'neutral',
          text: `You see nothing to take. You could search the ${object.shortName}.`,
          hints: [`search ${object.shortName}`],
        };
  }

  const opening = stateOf(ctx, 'open') === true ? undefined : open.resolve!(ctx);
  if (opening && opening.tier !== 'success') return opening;
  const inside = itemsInside(ctx.state, object.id).map((entry) => entry.itemId);
  for (const effect of opening?.effects ?? []) {
    if (effect.type === 'stockItem') inside.push(effect.itemId);
  }
  const names = inside.map((itemId) => ctx.world.items[itemId]?.name ?? itemId);
  const taken =
    names.length > 0
      ? `You take ${joinList(names)} from the ${object.shortName}.`
      : `The ${object.shortName} is empty.`;
  return {
    tier: names.length > 0 ? 'success' : 'neutral',
    text: opening ? `You open the ${object.shortName}. ${taken}` : taken,
    effects: [
      ...(opening?.effects ?? []),
      ...inside.map((itemId) => ({ type: 'pickUpItem' as const, itemId, container: object.id })),
    ],
  };
}

const take: ActionDefinition = {
  id: 'take',
  label: 'Take',
  verbs: ['take', 'get', 'grab', 'collect', 'pick up'],
  phrases: ['pick up', 'put in my bag', 'take with me'],
  needsTarget: true,
  allowsLocationTarget: true,
  outcomes: { success: { tier: 'success', text: 'You take the {target}.' } },
  resolve: (ctx) => {
    if (ctx.all && ctx.instrumentTarget) {
      const inner = { ...ctx, target: ctx.instrumentTarget };
      const from = objectTarget(inner);
      if (from) return takeAllFrom(inner, from);
    }
    if (!ctx.target && !ctx.all) return { tier: 'failure', text: 'Take what?' };

    if (!ctx.target || ctx.target.ref.type === 'location') {
      const loose = roomObjects(ctx).filter(
        (object) =>
          object.itemId !== undefined &&
          !object.fixed &&
          readObjectState(ctx.state, ctx.world, object.id, 'taken') !== true,
      );
      const lying = (ctx.state.ground[ctx.state.locationId] ?? []).map((entry) => entry.itemId);
      if (loose.length === 0 && lying.length === 0) {
        return { tier: 'neutral', text: 'There is nothing here to pick up.' };
      }
      const names = [
        ...loose.map((object) => ctx.world.items[object.itemId ?? '']?.name ?? object.shortName),
        ...lying.map((itemId) => ctx.world.items[itemId]?.name ?? itemId),
      ];
      return {
        tier: 'success',
        text: `You gather what you can: ${joinList(names)}.`,
        effects: [
          ...loose.flatMap(takeFixture),
          ...lying.map((itemId) => ({ type: 'pickUpItem' as const, itemId })),
        ],
      };
    }

    if (isLoose(ctx)) {
      return {
        tier: 'success',
        text: template('You take the {target}.', ctx),
        effects: [
          { type: 'pickUpItem', itemId: ctx.target.ref.id, container: ctx.target.ref.container },
        ],
      };
    }
    if (ctx.target.ref.type === 'item') {
      return { tier: 'failure', text: `You already have the ${ctx.target.shortName}.` };
    }
    const object = objectTarget(ctx);
    if (!object?.itemId || object.fixed) {
      return { tier: 'failure', text: `${ctx.target.name} cannot be taken.` };
    }
    // Reveal holders (a cavity, a niche) name the item, not the fixture.
    const item = ctx.world.items[object.itemId];
    return {
      tier: 'success',
      text:
        object.hidden && item
          ? `You take the ${item.name.toLowerCase()}.`
          : template('You take the {target}.', ctx),
      effects: [
        { type: 'addItem', itemId: object.itemId },
        { type: 'setObjectState', objectId: object.id, key: 'taken', value: true },
        ...(stateOf(ctx, 'open') === true
          ? [{ type: 'setItemState' as const, itemId: object.itemId, key: 'open', value: true }]
          : []),
      ],
    };
  },
};

/** Everything carried but not in use, once per copy. */
/** The thing named, if it is in the pack. */
function carriedTarget(ctx: ActionContext): ItemDefinition | undefined {
  const { ref } = ctx.target ?? {};
  return ref?.type === 'item' && hasItem(ctx.state.character, ref.id) ? ctx.world.items[ref.id] : undefined;
}

function spareItems(ctx: ActionContext): ItemDefinition[] {
  return ctx.state.character.inventory.flatMap((entry) => {
    // Not this one, nor another copy of something that is bound.
    if (ctx.state.character.inventory.some((each) => each.itemId === entry.itemId && each.outcasteBound)) return [];
    const item = ctx.world.items[entry.itemId];
    if (!item) return [];
    return Array.from({ length: spareQty(ctx.state.character, item) }, () => item);
  });
}

/** Why the named item cannot be put down: the only one carried is being worn. */
function inUse(ctx: ActionContext): string | undefined {
  const item = itemTarget(ctx);
  return item && !ctx.all && spareQty(ctx.state.character, item) < 1
    ? `You are using the ${item.shortName}. Remove it first.`
    : undefined;
}

const drop: ActionDefinition = {
  id: 'drop',
  label: 'Drop',
  verbs: ['drop', 'discard', 'put down'],
  phrases: ['put down', 'let go of'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You drop the {target}.' } },
  resolve: (ctx) => {
    if (ctx.all) {
      const spare = spareItems(ctx);
      if (spare.length === 0) return { tier: 'neutral', text: 'You have nothing to put down.' };
      return {
        tier: 'success',
        text: `You drop ${joinList(spare.map((item) => item.name))}.`,
        effects: spare.map((item) => ({ type: 'dropItem', itemId: item.id })),
      };
    }
    if (!ctx.target) return { tier: 'failure', text: 'Drop what?' };
    if (ctx.target.ref.type !== 'item' || isLoose(ctx)) {
      return { tier: 'failure', text: `You are not carrying the ${ctx.target.shortName}.` };
    }
    if (inUse(ctx)) return { tier: 'failure', text: inUse(ctx)! };
    if (ctx.state.character.inventory.some((entry) => entry.itemId === ctx.target!.ref.id && entry.outcasteBound)) {
      return { tier: 'failure', text: 'Outcaste-bound items can only be kept in your personal vault or destroyed.' };
    }
    return {
      tier: 'success',
      text: template('You drop the {target}.', ctx),
      effects: [{ type: 'dropItem', itemId: ctx.target.ref.id }],
    };
  },
};

const put: ActionDefinition = {
  id: 'put',
  label: 'Put',
  verbs: ['put', 'place', 'insert', 'stow'],
  phrases: ['put in', 'put inside', 'put into', 'put away'],
  needsTarget: true,
  universal: true,
  outcomes: { success: { tier: 'success', text: 'You put the {target} away.' } },
  resolve: (ctx) => {
    if (!ctx.target && !ctx.all) return { tier: 'failure', text: 'Put what?' };
    const place = ctx.instrumentTarget;
    const container = place?.ref.type === 'object' ? ctx.world.objects[place.ref.id] : undefined;
    if (container?.actions.includes('offer')) return offer.resolve!(ctx);
    if (isContainer(container)) {
      if (readObjectState(ctx.state, ctx.world, container.id, 'open') !== true) {
        return {
          tier: 'failure',
          text: `The ${container.shortName} is shut.`,
          hints: [`open ${container.shortName}`],
        };
      }
      const carried = itemTarget(ctx);
      if (inUse(ctx)) return { tier: 'failure', text: inUse(ctx)! };
      if (!ctx.all && carried && ctx.state.character.inventory.some((entry) => entry.itemId === carried.id && entry.outcasteBound)) {
        return { tier: 'failure', text: 'Outcaste-bound items can only be kept in your personal vault or destroyed.' };
      }
      const stowed = ctx.all ? spareItems(ctx) : carried && !isLoose(ctx) ? [carried] : [];
      if (stowed.length === 0) {
        return { tier: 'failure', text: 'You are not carrying anything to put there.' };
      }
      return {
        tier: 'success',
        text: `You put ${joinList(stowed.map((item) => item.name))} in the ${container.shortName}.`,
        effects: stowed.map((item) => ({
          type: 'dropItem',
          itemId: item.id,
          container: container.id,
        })),
      };
    }
    if (!ctx.target) return drop.resolve!(ctx);
    if (ctx.target.ref.type !== 'item' || isLoose(ctx)) {
      return { tier: 'failure', text: `You are not carrying the ${ctx.target.shortName}.` };
    }

    if (inUse(ctx)) return { tier: 'failure', text: inUse(ctx)! };
    return {
      tier: 'success',
      text: place
        ? `You put the ${ctx.target.shortName} down by the ${place.shortName}.`
        : `You put the ${ctx.target.shortName} down.`,
      effects: [{ type: 'dropItem', itemId: ctx.target.ref.id }],
    };
  },
};

/**
 * The shut door an exit waits on, when going through is only a matter of
 * opening it. Walking into a door you can open should not need three commands.
 */
function closedDoor(ctx: ActionContext, exit: Exit): GameObject | undefined {
  const [need, ...others] = exit.requires ?? [];
  if (!need || others.length > 0 || need.kind !== 'objectState' || !need.id.endsWith('.open')) {
    return undefined;
  }
  const door = ctx.world.objects[need.id.slice(0, -'.open'.length)];
  return door?.actions.includes('open') && opensEasily(ctx.world, ctx.state, door.id)
    ? door
    : undefined;
}

function openDoor(door: GameObject): Effect[] {
  return [
    { type: 'setObjectState', objectId: door.id, key: 'locked', value: false },
    { type: 'setObjectState', objectId: door.id, key: 'open', value: true },
  ];
}

const move: ActionDefinition = {
  id: 'move',
  label: 'Move',
  verbs: ['go', 'move', 'walk', 'head', 'travel', 'enter', 'run'],
  phrases: ['go to', 'walk to', 'head towards', 'make my way'],
  needsTarget: true,
  allowsLocationTarget: true,
  universal: true,
  outcomes: { success: { tier: 'success', text: 'You head for the {direction}.' } },
  resolve: (ctx) => {
    const location = getLocation(ctx.world, ctx.state.locationId);
    const exits = visibleExits(ctx.world, ctx.state, location.id);
    const wanted = (ctx.direction ?? ctx.targetWord ?? ctx.target?.shortName ?? '').toLowerCase();

    if (ctx.target?.ref.type === 'object') {
      const object = ctx.world.objects[ctx.target.ref.id];
      const linked = object && exits.find(
        (candidate) =>
          candidate.label.toLowerCase() === object.shortName.toLowerCase() ||
          candidate.keywords.some(
            (keyword) =>
              keyword.toLowerCase() === object.shortName.toLowerCase() ||
              object.keywords.some((word) => word.toLowerCase() === keyword.toLowerCase()),
          ) ||
          candidate.requires?.some((need) => need.id === `${object.id}.open`),
      );
      if (!linked) {
        return {
          tier: 'failure',
          text: object?.refusals?.move ?? `The ${ctx.target.shortName} is not a passage.`,
        };
      }
      if (ctx.state.combat) return { tier: 'failure', text: MID_FIGHT };
      const gate = exitGate(ctx.world, ctx.state, linked);
      const door = gate.ok ? undefined : closedDoor(ctx, linked);
      if (!gate.ok && !door) {
        return { tier: 'failure', text: gate.reason ?? 'The way is blocked.' };
      }
      if (door) {
        const locked = readObjectState(ctx.state, ctx.world, door.id, 'locked') === true;
        return {
          tier: 'success',
          text: `${locked ? 'The key turns. ' : ''}You open the ${door.shortName} and go through.`,
          effects: [
            ...(locked ? [{ type: 'setObjectState' as const, objectId: door.id, key: 'locked', value: false }] : []),
            { type: 'setObjectState' as const, objectId: door.id, key: 'open', value: true },
          ],
          movedTo: linked.to,
        };
      }
      return {
        tier: 'success',
        text: `You go ${linked.label}.`,
        movedTo: linked.to,
      };
    }

    const exit =
      exits.find((candidate) => candidate.label.toLowerCase() === wanted) ??
      exits.find((candidate) =>
        candidate.keywords.some((keyword) => wanted.includes(keyword.toLowerCase())),
      ) ??
      (ctx.target?.ref.type === 'exit'
        ? exits.find((candidate) => candidate.label === ctx.target?.ref.id)
        : undefined);

    if (!exit) {
      return { tier: 'failure', text: `You cannot go that way from the ${location.name}.` };
    }

    if (ctx.state.combat) return { tier: 'failure', text: MID_FIGHT };
    const gate = exitGate(ctx.world, ctx.state, exit);
    const door = gate.ok ? undefined : closedDoor(ctx, exit);
    if (!gate.ok && !door) {
      return { tier: 'failure', text: gate.reason ?? 'The way is blocked.' };
    }
    if (door) {
      const locked = readObjectState(ctx.state, ctx.world, door.id, 'locked') === true;
      return {
        tier: 'success',
        text: `${locked ? 'The key turns. ' : ''}You open the ${door.shortName} and go through.`,
        effects: [
          ...openDoor(door),
          { type: 'move', to: exit.to },
        ],
      };
    }

    return {
      tier: 'success',
      text: /^(north|south|east|west|up|down)$/.test(exit.label)
        ? `You go ${exit.label}.`
        : `You head for the ${exit.label}.`,
      effects: [{ type: 'move', to: exit.to }],
    };
  },
};

const push: ActionDefinition = {
  id: 'push',
  label: 'Push',
  verbs: ['push', 'shove', 'press'],
  needsTarget: true,
  // Only what hides something is worth the effort.
  checkFor: (target, world) => {
    const object = target?.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
    return object?.reveals?.push ? { skill: 'athletics' } : undefined;
  },
  checkReason: 'It might give, if you put your back into it.',
  outcomes: { neutral: { tier: 'neutral', text: '{Target} does not move.' } },
  resolve: (ctx) => {
    const object = objectTarget(ctx);
    const custom = object?.responses?.push;
    if (object?.reveals?.push) {
      if (ctx.check?.tier.endsWith('success')) {
        return {
          tier: 'success',
          text: custom
            ? `${custom} This time it gives way.`
            : `You set your shoulder to ${object.name} and heave. It gives way.`,
          effects: (object.reveals?.[ctx.action.id] ?? []).map((id) => ({
            type: 'discover' as const,
            target: id,
          })),
        };
      }
      return {
        tier: 'failure',
        text: custom ?? `You heave against ${object.name}. It does not give.`,
      };
    }

    if (custom) return { tier: 'neutral', text: custom };
    return {
      tier: 'neutral',
      text: template('You push against {target}. Nothing gives.', ctx),
    };
  },
};

const pull: ActionDefinition = {
  id: 'pull',
  label: 'Pull',
  verbs: ['pull', 'tug', 'drag', 'yank'],
  needsTarget: true,
  outcomes: { neutral: { tier: 'neutral', text: '{Target} does not move.' } },
  resolve: (ctx) => {
    const object = objectTarget(ctx);
    if (object?.id === 'arena-bell') {
      return { tier: 'success', text: startArena(ctx.world, ctx.state) };
    }
    if (object?.id === 'master-breaker') {
      if (stateOf(ctx, 'halted') === true || ctx.state.discovered.includes('toymaker-production-halted')) {
        return { tier: 'neutral', text: 'The Master Production Breaker is already thrown down; the assembly belt stands dead and silent.' };
      }
      if (!ctx.state.discovered.includes('toymaker-production-halted')) {
        ctx.state.discovered.push('toymaker-production-halted');
      }
      let extra = '';
      if ((ctx.state.tally['kill:boss-chunky'] ?? 0) > 0 && !ctx.state.tried?.includes('quest:toymaker-done')) {
        (ctx.state.tried ??= []).push('quest:toymaker-done');
        extra = ' With Chunky already destroyed, Master Geppo’s workshop is finally safe! You receive Geppo’s Master Chronometer and 3,500 CR.';
        return {
          tier: 'success',
          text: `You heave the red iron handle down with a shower of blue sparks. The roaring assembly conveyor grinds to a halt across the warehouse!${extra}`,
          effects: [
            ...setState(ctx, 'halted', true),
            { type: 'addItem', itemId: 'geppo-chronometer' },
            { type: 'addItem', itemId: COINS, qty: 3500 },
          ],
        };
      }
      return {
        tier: 'success',
        text: 'You heave the red iron handle down with a shower of blue sparks. The roaring assembly conveyor grinds to a halt across the warehouse — now only Chunky remains on the Prototype Showcase north!',
        effects: setState(ctx, 'halted', true),
      };
    }
    const custom = object?.responses?.pull;
    if (custom) return { tier: 'neutral', text: custom };
    return {
      tier: 'neutral',
      text: template('You pull at {target}. It holds fast.', ctx),
    };
  },
};

const listen: ActionDefinition = {
  id: 'listen',
  label: 'Listen',
  verbs: ['listen', 'hear', 'eavesdrop'],
  phrases: ['listen at', 'listen through', 'listen to', 'listen for'],
  needsTarget: false,
  universal: true,
  outcomes: { neutral: { tier: 'neutral', text: 'You listen. Silence.' } },
  resolve: (ctx) => {
    const custom = objectTarget(ctx)?.responses?.listen;
    if (custom) return { tier: 'neutral', text: custom };

    if (ctx.target) {
      return {
        tier: 'neutral',
        text: `You listen at the ${ctx.target.shortName}. Nothing but silence.`,
      };
    }
    const location = getLocation(ctx.world, ctx.state.locationId);
    return {
      tier: 'neutral',
      text: location.ambience
        ? `You listen. ${location.ambience}`
        : 'You listen. Silence, and the sound of your own breathing.',
    };
  },
};

const unlock: ActionDefinition = {
  id: 'unlock',
  label: 'Unlock',
  verbs: ['unlock'],
  phrases: ['unlock with', 'open with key'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'The {target} unlocks.' } },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Unlock what?' };
    if (stateOf(ctx, 'locked') !== true) {
      return { tier: 'failure', text: `${ctx.target.name} is not locked.` };
    }

    const keys = ctx.state.character.inventory
      .map((entry) => ctx.world.items[entry.itemId])
      .filter((item) => item?.keyFor?.includes(ctx.target?.ref.id ?? ''));

    if (ctx.instrument) {
      const used = ctx.state.character.inventory
        .map((entry) => ctx.world.items[entry.itemId])
        .find(
          (item) =>
            item &&
            item.keyFor?.includes(ctx.target?.ref.id ?? '') &&
            (ctx.instrument ?? '').toLowerCase().includes(item.shortName.toLowerCase()),
        );
      if (!used) {
        return {
          tier: 'failure',
          text: `The ${ctx.instrument} does not fit ${ctx.target.name}.`,
        };
      }
    }

    if (keys.length === 0) {
      return { tier: 'failure', text: `${ctx.target.name} needs a key you do not have.` };
    }

    return {
      tier: 'success',
      text: template('The key turns. The {target} unlocks.', ctx),
      effects: setState(ctx, 'locked', false),
    };
  },
};

const lock: ActionDefinition = {
  id: 'lock',
  label: 'Lock',
  verbs: ['lock'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You lock the {target}.' } },
  resolve: (ctx) => {
    const object = objectTarget(ctx);
    if (!object) return { tier: 'failure', text: 'Lock what?' };
    if (stateOf(ctx, 'locked') === true) {
      return { tier: 'neutral', text: `${object.name} is already locked.` };
    }
    if (stateOf(ctx, 'lockDamaged') === true || stateOf(ctx, 'defeated') === true) {
      return { tier: 'failure', text: `${object.name} has no lock worth turning now.` };
    }
    if (!holdsKeyFor(ctx.world, ctx.state, object.id)) {
      return { tier: 'failure', text: `${object.name} needs a key you do not have.` };
    }
    return {
      tier: 'success',
      text: `You ${stateOf(ctx, 'open') === true ? 'close it and ' : ''}turn the key. The ${object.shortName} is locked.`,
      effects: [...setState(ctx, 'open', false), ...setState(ctx, 'locked', true)],
    };
  },
};

const rest: ActionDefinition = {
  id: 'rest',
  label: 'Rest',
  verbs: ['rest', 'sleep', 'sit'],
  phrases: ['sit down', 'lie down'],
  needsTarget: false,
  outcomes: { success: { tier: 'success', text: 'You rest.' } },
  resolve: (ctx) => {
    if (ctx.state.arena?.active) {
      return { tier: 'failure', text: 'The crowd roars — there is no rest between waves in the Arena!' };
    }
    if (inCombat(ctx.world, ctx.state)) return { tier: 'failure', text: MID_FIGHT };
    const { hp } = ctx.state.character;
    if (hp.current >= hp.max && ctx.state.character.spirit === undefined) {
      return { tier: 'neutral', text: 'You are as rested as this place allows.' };
    }
    ctx.state.resting = true;
    delete ctx.state.meditating;
    return {
      tier: 'success',
      text:
        restTimes(ctx.world, ctx.state) > 1
          ? 'You sit down beside the water, and the ache begins to leave you at once. Your wounds close faster here.'
          : 'You sit down with your back to something solid. Your wounds begin to close.',
    };
  },
};

/** The way back to the fountain, as most MUDs have it. Never out of a fight: that is what FLEE is for. */
const recall: ActionDefinition = {
  id: 'recall',
  label: 'Recall',
  verbs: ['recall', 'home'],
  phrases: ['go home', 'return to town', 'go to town', 'back to town'],
  needsTarget: false,
  outcomes: { success: { tier: 'success', text: 'You think of the fountain.' } },
  resolve: ({ world, state }) => {
    if (inCombat(world, state)) return { tier: 'failure', text: MID_FIGHT };
    if (state.locationId.startsWith('calib-')) {
      return { tier: 'failure', text: 'The calibration wing containment field blocks your recall. Finish the run through the vestibule.' };
    }
    if (state.locationId === world.startLocation) return { tier: 'neutral', text: 'You are by the fountain already.' };
    return {
      tier: 'success',
      text: 'You shut your eyes and listen for the hum under the fountain. When you open them, you are beside it.',
      effects: [{ type: 'move', to: world.startLocation }],
    };
  },
};

/** The same as resting. In a fight there is no time for it. */
const healSelf: ActionDefinition = {
  id: 'heal',
  label: 'Heal',
  verbs: ['heal'],
  phrases: ['heal myself', 'heal self', 'heal me'],
  needsTarget: false,
  outcomes: { success: { tier: 'success', text: 'You rest.' } },
  resolve: (ctx) =>
    inCombat(ctx.world, ctx.state)
      ? { tier: 'neutral', text: 'There is no time for that in a fight. Drink a healing draught, or use a hearts card that heals.' }
      : rest.resolve!(ctx),
};

/** The miniatures a command is about: the named one, or every one carried. */
function miniaturesFor(ctx: ActionContext): ItemDefinition[] {
  const named = itemTarget(ctx);
  const all = spareItems(ctx).filter((item) => item.miniature);
  return named ? all.filter((item) => item.id === named.id) : all;
}

const eat: ActionDefinition = {
  id: 'eat',
  label: 'Eat',
  verbs: ['eat', 'swallow'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You eat the {target}.' } },
  resolve: (ctx) => {
    const fighting = inCombat(ctx.world, ctx.state);
    const meal = ctx.all ? undefined : carriedTarget(ctx);
    if (meal?.food) return fighting ? { tier: 'failure', text: 'There is no time to chew.' } : eatFood(ctx.state, meal);
    if (meal?.miniature || (!meal && miniaturesFor(ctx).length > 0)) {
      return { tier: 'failure', text: 'Miniatures are for the altar in the temple, not for eating.' };
    }
    return { tier: 'failure', text: 'You have nothing like that to eat.' };
  },
};

const offer: ActionDefinition = {
  id: 'offer',
  label: 'Offer',
  verbs: ['offer', 'sacrifice', 'donate'],
  phrases: ['turn in', 'hand in'],
  needsTarget: false,
  outcomes: { success: { tier: 'success', text: 'You lay it on the altar.' } },
  resolve: (ctx) => {
    const altar = visibleObjects(ctx.world, ctx.state, ctx.state.locationId).find((object) =>
      object.actions.includes('offer'),
    );
    if (!altar) return { tier: 'failure', text: 'There is nowhere here to offer anything.' };
    const given = miniaturesFor(ctx);
    if (given.length === 0) {
      return { tier: 'failure', text: `The ${altar.shortName} wants only miniatures, and you have none to give.` };
    }
    return {
      tier: 'success',
      text: `You give ${given.length === 1 ? `the ${given[0]!.shortName}` : `${given.length} miniatures`} to the ${altar.shortName}. It hums and takes ${given.length === 1 ? 'it' : 'them'}.`,
      effects: [
        ...given.map((item) => ({ type: 'removeItem' as const, itemId: item.id })),
        { type: 'awardXp', amount: given.reduce((sum, item) => sum + (item.miniature ? worthTo(ctx.state.character, item.miniature) : 0), 0) },
      ],
    };
  },
};

const drink: ActionDefinition = {
  id: 'drink',
  label: 'Drink',
  verbs: ['drink', 'sip', 'quaff'],
  phrases: ['drink from', 'drink out of'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You drink from the {target}.' } },
  resolve: (ctx) => {
    if (ctx.target?.ref.type === 'item') {
      const item = carriedTarget(ctx);
      if (!item) return { tier: 'failure', text: template('You are not carrying the {target}.', ctx) };
      return inCombat(ctx.world, ctx.state) ? planDrink(ctx.state, item) : drinkDraught(ctx.state, item);
    }
    const object = objectTarget(ctx);
    return {
      tier: 'success',
      text: object?.responses?.drink ?? template('You drink from the {target}.', ctx),
      ...(object?.drinkHeals ? { effects: [{ type: 'heal' as const, amount: object.drinkHeals }] } : {}),
    };
  },
};

const wait: ActionDefinition = {
  id: 'wait',
  label: 'Wait',
  verbs: ['wait', 'z'],
  needsTarget: false,
  outcomes: { neutral: { tier: 'neutral', text: 'You wait. Nothing hurries to meet you.' } },
};

const pickLock: ActionDefinition = {
  id: 'pick_lock',
  label: 'Pick Lock',
  verbs: ['pick', 'picklock', 'lockpick', 'jimmy'],
  phrases: ['pick the lock', 'pick lock', 'pick the lock on', 'work the lock'],
  needsTarget: true,
  check: { skill: 'lockpicking' },
  checkReason: 'Locks give way to patience and a thin blade, or they do not give way at all.',
  outcomes: {
    success: { tier: 'success', text: 'The tumblers click into place.' },
    failure: { tier: 'failure', text: 'The pick slips. The lock holds.' },
    'critical-success': { tier: 'critical-success', text: 'The lock opens as if it wanted to.' },
    'critical-failure': { tier: 'critical-failure', text: 'Something snaps inside the lock.' },
  },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Pick the lock on what?' };
    if (stateOf(ctx, 'locked') !== true) {
      return { tier: 'failure', text: `${ctx.target.name} is not locked.` };
    }
    if (stateOf(ctx, 'lockDamaged') === true) {
      return {
        tier: 'failure',
        text: `${ctx.target.name}'s lock is ruined. It will not open with picks.`,
      };
    }

    const tier = ctx.check?.tier ?? 'failure';
    if (tier === 'success' || tier === 'critical-success') {
      return {
        tier,
        text:
          tier === 'critical-success'
            ? `The lock clicks open at the first touch. ${ctx.target.name} is unlocked.`
            : `You work the pick patiently. The ${ctx.target.shortName} unlocks with a soft click.`,
        effects: setState(ctx, 'locked', false),
      };
    }
    if (tier === 'critical-failure') {
      return {
        tier,
        text: `The pick snaps off inside ${ctx.target.name}. The lock is ruined.`,
        effects: setState(ctx, 'lockDamaged', true),
      };
    }
    return { tier: 'failure', text: `Your pick scrapes and slips. ${ctx.target.name} stays locked.` };
  },
};

/** Up, a look round, and down again. A slip costs a little health, never the last of it. */
function treeClimb(ctx: ActionContext, location: GameLocation): ActionOutcome {
  if (inCombat(ctx.world, ctx.state)) return { tier: 'failure', text: MID_FIGHT };
  const tier = ctx.check?.tier ?? 'failure';
  if (tier === 'success' || tier === 'critical-success') {
    const up = location.treeText ?? 'You climb the tree and look around, then climb down.';
    return { tier, turns: 3, text: `${up} ${scanLine(ctx.world, ctx.state)}${location.treeText ? ' You climb down.' : ''}` };
  }
  const amount = Math.min(2, ctx.state.character.hp.current - 1);
  return {
    tier,
    turns: 3,
    text: `You slip part way up and come down harder than you meant to. You take ${amount}.`,
    effects: [{ type: 'damage', amount }],
  };
}

function climbLike(id: 'climb' | 'descend', label: string, verbs: string[]): ActionDefinition {
  return {
    id,
    label,
    verbs,
    needsTarget: false,
    check: { skill: 'athletics' },
    // A climb that is a way out is rated on the way out.
    checkFor: (target, world, state) => {
      const object = target?.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
      const ways = visibleExits(world, state, state.locationId).filter((exit) => exit.difficulty);
      const way =
        ways.find((exit) => exit.label === target?.name || object?.keywords.some((word) => exit.keywords.includes(word))) ?? ways[0];
      const difficulty = object?.difficulty ?? way?.difficulty;
      return { skill: 'athletics', ...(difficulty ? { difficulty } : {}) };
    },
    checkReason: 'The stone is worn smooth, and a slip would be a long one.',
    outcomes: {
      success: { tier: 'success', text: 'You haul yourself along.' },
      failure: { tier: 'failure', text: 'You lose your grip and have to stop.' },
      'critical-failure': { tier: 'critical-failure', text: 'You fall hard.' },
    },
    resolve: (ctx) => {
      const location = getLocation(ctx.world, ctx.state.locationId);
      if (ctx.direction === 'a tree') return treeClimb(ctx, location);
      const exits = visibleExits(ctx.world, ctx.state, location.id);
      // A named target wins over the verb: "descend staircase" must not pick the trapdoor.
      const named =
        ctx.target?.ref.type === 'object' ? ctx.world.objects[ctx.target.ref.id] : undefined;
      const namedExit =
        ctx.target?.ref.type === 'exit'
          ? exits.find((candidate) => candidate.label === ctx.target?.ref.id)
          : undefined;
      const byTarget = named
        ? exits.find(
            (candidate) =>
              candidate.label === named.shortName ||
              named.keywords.some((keyword) => candidate.keywords.includes(keyword)),
          )
        : undefined;
      if (named && !byTarget) {
        if (named.responses?.[id]) {
          const tier = ctx.check?.tier ?? 'failure';
          if (tier === 'success' || tier === 'critical-success') {
            return { tier, text: named.responses[id] };
          }
          return { tier, text: `You try to ${id} the ${named.shortName}, but lose your footing and drop back down.` };
        }
        return {
          tier: 'failure',
          text:
            named.refusals?.[id] ??
            `You cannot ${id} the ${named.shortName}.`,
        };
      }

      // A bare direction may itself be an exit name ("descend trapdoor").
      const directionExit = ctx.direction
        ? exits.find(
            (candidate) => candidate.label.toLowerCase() === ctx.direction?.toLowerCase(),
          )
        : undefined;

      const exit =
        namedExit ??
        directionExit ??
        byTarget ??
        exits.find((candidate) => candidate.keywords.includes('stairs')) ??
        exits.find((candidate) => candidate.keywords.includes(id)) ??
        exits.find((candidate) => candidate.label.toLowerCase().includes(id));

      if (!exit) {
        return { tier: 'failure', text: `There is nothing to ${id} here.` };
      }

      if (ctx.state.combat) return { tier: 'failure', text: MID_FIGHT };
      const gate = exitGate(ctx.world, ctx.state, exit);
      const door = gate.ok ? undefined : closedDoor(ctx, exit);
      if (!gate.ok && !door) {
        return { tier: 'failure', text: gate.reason ?? 'The way is blocked.' };
      }

      // The same staircase is climbed from below and descended from above.
      const from = location.map;
      const to = ctx.world.locations[exit.to]?.map;
      const downward =
        (from && to ? to.y > from.y : false) ||
        exit.keywords.includes('down') ||
        (!exit.keywords.includes('up') && id === 'descend');

      if (id === 'descend' && !downward) {
        return { tier: 'failure', text: `The ${exit.label} does not lead down from here.` };
      }

      const tier = ctx.check?.tier ?? 'failure';
      const through = ['trapdoor', 'hatch'].includes(exit.label.toLowerCase());
      if (tier === 'success' || tier === 'critical-success') {
        return {
          tier,
          text: through
            ? `You ${door ? 'open it and ' : ''}haul yourself ${downward ? 'down' : 'up'} through the ${exit.label}.`
            : `You make your way ${downward ? 'down' : 'up'} the ${exit.label}.`,
          effects: [...(door ? openDoor(door) : []), { type: 'move', to: exit.to }],
        };
      }
      if (tier === 'critical-failure') {
        return {
          tier,
          text: `Your foot slips and you fall hard, bruising ribs and pride.`,
          effects: [harm(ctx, 'fall')],
        };
      }
      return { tier: 'failure', text: 'You lose your grip and have to stop.' };
    },
  };
}

const disarm: ActionDefinition = {
  id: 'disarm',
  label: 'Disarm',
  verbs: ['disarm', 'defuse', 'disable', 'neutralise', 'neutralize'],
  phrases: ['disarm the trap', 'defuse the trap', 'take the trap apart'],
  needsTarget: true,
  checkFor: (target, world) => {
    const object = target?.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
    // Traps answer to Disarm, whatever they were written with.
    return object?.trap ? { ...object.trap, skill: 'disarm' as const } : undefined;
  },
  outcomes: { success: { tier: 'success', text: 'You work the mechanism loose.' } },
  resolve: (ctx) => {
    const object = objectTarget(ctx);
    const trap = object?.trap;
    if (!object || !trap) {
      return { tier: 'failure', text: 'There is nothing to disarm there.' };
    }
    if (!trapSpotted(ctx.world, ctx.state, object.id)) {
      return {
        tier: 'failure',
        text: `You would have to look closely at the ${object.shortName} first.`,
      };
    }

    const state = trapStateOf(ctx.world, ctx.state, object.id);
    if (state === 'disarmed') {
      return { tier: 'neutral', text: `The trap on the ${object.shortName} is already slack.` };
    }
    if (state === 'sprung') {
      return {
        tier: 'neutral',
        text: `The trap on the ${object.shortName} has already sprung. There is nothing left to disarm.`,
      };
    }

    const tier = ctx.check?.tier ?? 'failure';
    if (tier === 'success' || tier === 'critical-success') {
      return { tier, text: trap.disarmText, effects: setState(ctx, 'trap', 'disarmed') };
    }
    if (tier === 'critical-failure') {
      return {
        tier,
        text: trap.triggerText,
        effects: [
          ...setState(ctx, 'trap', 'sprung'),
          harm(ctx, 'trap'),
        ],
      };
    }
    return { tier: 'failure', text: trap.failText };
  },
};

const follow: ActionDefinition = {
  id: 'follow',
  label: 'Follow',
  verbs: ['follow', 'track', 'trace'],
  phrases: [],
  needsTarget: true,
  check: { skill: 'perception' },
  checkReason: 'The dust keeps its secrets badly.',
  outcomes: {
    success: { tier: 'success', text: 'You pick out the trail.' },
    failure: { tier: 'failure', text: 'The trail is too faint.' },
  },
  resolve: (ctx) => {
    const tier = ctx.check?.tier ?? 'failure';
    const clue = objectTarget(ctx)?.responses?.follow;

    if (tier === 'success' || tier === 'critical-success') {
      return {
        tier,
        text:
          clue ??
          `You crouch low and read the marks. ${ctx.target?.name ?? 'The tracks'} lead somewhere you can follow.`,
        effects: [
          ...(ctx.target
            ? [{ type: 'setFlag' as const, flag: `followed:${ctx.target.id}`, value: true }]
            : []),
          ...(ctx.target?.ref.type === 'object'
            ? (ctx.world.objects[ctx.target.ref.id]?.reveals?.[ctx.action.id] ?? []).map((id) => ({
                type: 'discover' as const,
                target: id,
              }))
            : []),
        ],
      };
    }
    return {
      tier: 'failure',
      text: `You kneel and squint, but the marks blur together. You cannot tell where they lead.`,
    };
  },
};

const cut: ActionDefinition = {
  id: 'cut',
  label: 'Cut',
  verbs: ['cut', 'slash', 'slice', 'saw', 'rip', 'tear', 'hack'],
  phrases: ['cut open', 'cut it open', 'slash open', 'slice open', 'rip open', 'tear open', 'saw through'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You cut into the {target}.' } },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Cut what?' };
    const object = objectTarget(ctx);
    if (!object?.cutText) {
      return { tier: 'failure', text: `There is nothing to cut on ${ctx.target.name.toLowerCase()}.` };
    }
    const blade = ctx.state.character.inventory.some(
      (entry) => {
        const item = ctx.world.items[entry.itemId];
        return item?.slot === 'weapon' && item.rangeType !== 'missile';
      },
    );
    if (!blade) return { tier: 'failure', text: 'You need an edge for that.' };
    if (stateOf(ctx, 'cut') === true) {
      return { tier: 'neutral', text: `${object.name} is already open.` };
    }
    return {
      tier: 'success',
      text: object.cutText,
      effects: [
        ...setState(ctx, 'cut', true),
        ...(object.releases ? [{ type: 'releaseMob' as const, mobId: object.releases }] : []),
      ],
    };
  },
};

const charge: ActionDefinition = {
  id: 'charge',
  label: 'Charge',
  verbs: ['charge', 'close on', 'close in on', 'rush'],
  needsTarget: true,
  outcomes: { neutral: { tier: 'neutral', text: '' } },
  resolve: (ctx) => {
    if (ctx.target?.ref.type !== 'mob') return { tier: 'failure', text: 'Charge what?' };
    return closeAndStrike(ctx.world, ctx.state, ctx.target.ref.id);
  },
};

const ambushing: ActionDefinition = {
  id: 'ambush',
  label: 'Ambush',
  verbs: ['ambush', 'backstab'],
  needsTarget: true,
  check: { skill: 'stealth' },
  checkReason: 'Only what has not seen you can be taken by surprise.',
  outcomes: {
    success: { tier: 'success', text: 'You strike from nowhere.' },
    failure: { tier: 'failure', text: 'You miss.' },
    'critical-success': { tier: 'critical-success', text: 'A perfect strike.' },
    'critical-failure': { tier: 'critical-failure', text: 'You stumble.' },
  },
  resolve: (ctx) =>
    ctx.target?.ref.type === 'mob'
      ? ambush(ctx.world, ctx.state, ctx.target.ref.id)
      : { tier: 'failure', text: 'Ambush what?' },
};

const attack: ActionDefinition = {
  id: 'attack',
  label: 'Attack',
  verbs: ['attack', 'hit', 'strike', 'fight', 'kill', 'swing at', 'break', 'smash', 'bash', 'destroy', 'kick', 'punch', 'ram', 'force'],
  needsTarget: true,
  check: { skill: 'athletics' },
  checkReason: 'Steel decides it, and steel does not care who is right.',
  outcomes: {
    success: { tier: 'success', text: 'Your blow lands.' },
    failure: { tier: 'failure', text: 'You miss.' },
    'critical-success': { tier: 'critical-success', text: 'A perfect strike.' },
    'critical-failure': { tier: 'critical-failure', text: 'You stumble and hurt yourself.' },
  },
  resolve: (ctx) => {
    if (!ctx.target) return { tier: 'failure', text: 'Attack what?' };
    if (ctx.target.ref.type === 'mob') {
      const skill = ctx.instrument ? skillNamed(ctx.instrument) : undefined;
      return skill
        ? attackWith(ctx.world, ctx.state, ctx.target.ref.id, skill)
        : attackMob(ctx.world, ctx.state, ctx.target.ref.id);
    }
    if (ctx.target.ref.type === 'item' && !isLoose(ctx)) {
      const carried = itemTarget(ctx);
      if (carried && carried.id !== COINS) {
        const boundIdx = ctx.state.character.inventory.findIndex((entry) => entry.itemId === carried.id && entry.outcasteBound);
        if (boundIdx >= 0) {
          const entry = ctx.state.character.inventory[boundIdx]!;
          entry.qty -= 1;
          if (entry.qty <= 0) ctx.state.character.inventory.splice(boundIdx, 1);
          for (const slot of EQUIP_SLOTS) {
            if (ctx.state.character.equipment[slot] === carried.id && !ctx.state.character.inventory.some((e) => e.itemId === carried.id)) {
              ctx.state.character.equipment[slot] = null;
            }
          }
          return { tier: 'success', text: `You shatter the Outcaste-bound ${carried.shortName}. Its grey binding dissolves into ash.` };
        }
      }
    }
    const object = objectTarget(ctx);
    if (!object?.hp) {
      return { tier: 'failure', text: `${ctx.target.name} is not something you can fight.` };
    }
    if (stateOf(ctx, 'defeated') === true) {
      return { tier: 'neutral', text: `${ctx.target.name} is already broken.` };
    }

    // Every blow at a thing is heard, whether it tells or not.
    const noise = dinChance(ctx.world, ctx.state);
    const loud: ActionOutcome['effects'] = [{ type: 'din' }];
    const heard = noise === undefined ? '' : ` The noise carries: ${noise}% that something comes to see.`;
    const sprung = springTrap(ctx);
    if (sprung) return { ...sprung, text: `${sprung.text}${heard}`, effects: [...sprung.effects!, ...loud] };

    const tier = ctx.check?.tier ?? 'failure';
    if (tier === 'failure' || tier === 'critical-failure') {
      const hurt = recoil(ctx, tier === 'critical-failure' ? 2 : 1);
      return {
        tier,
        text: `${
          tier === 'critical-failure'
            ? 'You swing wildly, miss, and wrench your shoulder.'
            : `Your blow glances off ${ctx.target.name} and jars your arm.`
        } You take ${hurt.amount}.${heard}`,
        effects: [hurt, ...loud],
      };
    }

    const currentHp = Number(stateOf(ctx, 'hp') ?? object.hp);
    const damage = objectBlow(ctx.world, ctx.state) * (tier === 'critical-success' ? 2 : 1);
    const remaining = Math.max(0, currentHp - damage);
    const effects: ActionOutcome['effects'] = [
      { type: 'setObjectState', objectId: object.id, key: 'hp', value: remaining },
    ];
    // A lid or a door gives way as it would to its key. Breaking pays no experience: only miniatures do.
    const shuts = object.state?.open !== undefined;
    const locked = stateOf(ctx, 'locked') === true;
    let end = '';
    if (remaining === 0) {
      effects.push({ type: 'setObjectState', objectId: object.id, key: 'defeated', value: true });
      if (locked) effects.push(...setState(ctx, 'locked', false));
      else if (shuts) effects.push(...setState(ctx, 'open', true));
      const hurt = recoil(ctx, 1);
      effects.push(hurt);
      end = `${
        locked
          ? `The lock splits. ${ctx.target.name} is yours to open.`
          : shuts
            ? `${ctx.target.name} bursts open.`
            : `Your blow lands true. ${ctx.target.name} collapses and is still.`
      } Splinters catch you for ${hurt.amount}.`;
    }
    return {
      tier,
      text: `${end || `Your blow lands. ${ctx.target.name} reels, wounded but standing.`}${heard}`,
      effects: [...effects, ...loud],
    };
  },
};

/** Doors that want an answer have their own, in `responses.knock`. */
const knock: ActionDefinition = {
  id: 'knock',
  label: 'Knock',
  verbs: ['knock', 'rap'],
  phrases: ['knock on', 'knock at', 'rap on'],
  needsTarget: true,
  universal: true,
  outcomes: { neutral: { tier: 'neutral', text: 'You knock.' } },
  resolve: (ctx) => {
    const object = objectTarget(ctx);
    if (object?.responses?.knock) return { tier: 'neutral', text: object.responses.knock };
    const door = [object?.shortName ?? '', ...(object?.keywords ?? []), ctx.target?.ref.type === 'exit' ? ctx.target.name : ''].some((word) =>
      /\b(door|doors|gate|gates|grate|trapdoor)\b/.test(word),
    );
    return { tier: 'neutral', text: door ? 'You knock. Nothing answers.' : 'That is not a thing that answers a knock.' };
  },
};

const consider: ActionDefinition = {
  id: 'consider',
  label: 'Consider',
  verbs: ['consider', 'con', 'gauge'],
  phrases: ['size up'],
  needsTarget: true,
  outcomes: { neutral: { tier: 'neutral', text: 'You weigh the odds.' } },
  resolve: (ctx) => {
    const mob = ctx.target?.ref.type === 'mob' ? ctx.world.mobs[ctx.target.ref.id] : undefined;
    if (!mob) return { tier: 'failure', text: 'There is no fight to be had there.' };
    return { tier: 'neutral', text: considerMob(ctx.world, ctx.state, mob) };
  },
};

const flee: ActionDefinition = {
  id: 'flee',
  label: 'Flee',
  verbs: ['flee', 'escape', 'retreat'],
  phrases: ['run away'],
  needsTarget: false,
  outcomes: { success: { tier: 'success', text: 'You run.' } },
  resolve: (ctx) => {
    const { world, state } = ctx;
    if (!inCombat(world, state)) return { tier: 'neutral', text: 'Nothing is chasing you.' };

    const open = visibleExits(world, state, state.locationId).filter(
      (exit) => exitGate(world, state, exit).ok,
    );
    if (open.length === 0) return { tier: 'failure', text: 'There is no way out to run for.' };

    if (attempt(state, fleeChance(world, state)).endsWith('failure')) {
      return { tier: 'failure', text: 'You look for a way out and find your path cut off.' };
    }
    const exit = open[between(state, [0, open.length - 1])]!;
    return {
      tier: 'success',
      text: `You break away and run for the ${exit.label}.`,
      effects: [{ type: 'move', to: exit.to }],
    };
  },
};

const HEAVY = ' It is heavy: while you wear it you cannot go unseen.';

const wear: ActionDefinition = {
  id: 'wear',
  label: 'Equip',
  verbs: ['wear', 'wield', 'equip', 'don', 'hold'],
  phrases: ['put on'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You ready the {target}.' } },
  resolve: (ctx) => {
    if (ctx.all) {
      const { character } = ctx.state;
      const { equipment } = character;
      const pickedCount = new Map<string, number>();
      const spare = spareItems(ctx);
      const chosen: ItemDefinition[] = [];
      for (const slot of EQUIP_SLOTS) {
        if (equipment[slot]) continue;
        const candidate = spare
          .filter((item) => {
            if (!item.slot || !placesFor(item).includes(slot) || wearTrouble(character, item)) return false;
            const left = spareQty(character, item) - (pickedCount.get(item.id) ?? 0);
            return left > 0;
          })
          .sort((a, b) => (b.level ?? 1) - (a.level ?? 1))[0];
        if (candidate) {
          chosen.push(candidate);
          pickedCount.set(candidate.id, (pickedCount.get(candidate.id) ?? 0) + 1);
        }
      }
      if (chosen.length === 0) return { tier: 'neutral', text: 'You have nothing more to put on.' };
      return {
        tier: 'success',
        text: `You ready ${joinList(chosen.map((item) => item.name))}.${chosen.some((item) => item.kind === 'heavy') ? HEAVY : ''}${changeText(ctx.world, ctx.state, chosen)}`,
        effects: chosen.map((item) => ({ type: 'equip', itemId: item.id })),
      };
    }
    const item = itemTarget(ctx);
    if (!item || isLoose(ctx)) {
      return { tier: 'failure', text: `You are not carrying the ${ctx.target?.shortName ?? 'that'}.` };
    }
    const trouble = wearTrouble(ctx.state.character, item);
    if (!item.slot || trouble) return { tier: 'failure', text: trouble ?? '' };
    if (spareQty(ctx.state.character, item) < 1) {
      return { tier: 'neutral', text: `You already have the ${item.shortName} ready.` };
    }
    const targetSlot = equipSlotFor(ctx.state.character, item);
    if (!targetSlot) return { tier: 'failure', text: `You cannot wear the ${item.shortName}.` };
    return {
      tier: 'success',
      text: `You ${item.slot === 'weapon' ? 'wield' : 'put on'} the ${item.shortName}.${item.kind === 'heavy' ? HEAVY : ''}${changeText(ctx.world, ctx.state, [item])}`,
      effects: [{ type: 'equip', itemId: item.id }],
    };
  },
};

const swap: ActionDefinition = {
  id: 'swap',
  label: 'Switch weapons',
  verbs: ['swap', 'switch'],
  needsTarget: false,
  outcomes: { success: { tier: 'success', text: 'You switch weapons.' } },
  resolve: (ctx) => {
    const { character } = ctx.state;
    const next = character.readied ? 'weapon' : 'ranged';
    const item = ctx.world.items[character.equipment[next] ?? ''];
    if (next === 'ranged' && !item) return { tier: 'neutral', text: 'You have no ranged weapon to switch to.' };
    return {
      tier: 'success',
      text: item ? `You ready the ${item.shortName}.` : 'You put the ranged weapon away.',
      effects: [{ type: 'swapWeapons' }],
    };
  },
};

const remove: ActionDefinition = {
  id: 'remove',
  label: 'Unequip',
  verbs: ['remove', 'unequip', 'unwield', 'doff'],
  phrases: ['take off'],
  needsTarget: true,
  outcomes: { success: { tier: 'success', text: 'You put the {target} away.' } },
  resolve: (ctx) => {
    if (ctx.all) {
      const used = EQUIP_SLOTS.filter((slot) => ctx.state.character.equipment[slot]);
      if (used.length === 0) return { tier: 'neutral', text: 'You are not using anything.' };
      return {
        tier: 'success',
        text: `You put away everything you were using.${changeText(ctx.world, ctx.state, used)}`,
        effects: used.map((slot) => ({ type: 'unequip', slot })),
      };
    }
    const item = itemTarget(ctx);
    const slot = item && !isLoose(ctx) ? wornSlotOf(ctx.state.character, item.id) : undefined;
    if (!item || !slot) {
      return { tier: 'failure', text: `You are not using the ${ctx.target?.shortName ?? 'that'}.` };
    }
    return {
      tier: 'success',
      text: `You put the ${item.shortName} away.${changeText(ctx.world, ctx.state, [slot])}`,
      effects: [{ type: 'unequip', slot }],
    };
  },
};

export const actionLibrary: ActionDefinition[] = [
  look,
  examine,
  search,
  open,
  close,
  take,
  drop,
  put,
  move,
  push,
  pull,
  listen,
  unlock,
  lock,
  pickLock,
  disarm,
  climbLike('climb', 'Climb', ['climb', 'scale']),
  climbLike('descend', 'Descend', ['descend', 'clamber down']),
  follow,
  ambushing,
  attack,
  charge,
  cut,
  knock,
  consider,
  flee,
  healSelf,
  eat,
  offer,
  wear,
  swap,
  remove,
  rest,
  recall,
  wait,
  drink,
];

/** Objects in the current room that LOOK should mention. */
export function roomObjects(ctx: ActionContext) {
  return visibleObjects(ctx.world, ctx.state, ctx.state.locationId);
}

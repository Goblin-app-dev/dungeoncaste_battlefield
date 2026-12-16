import { areaLines } from '../data/areas/list';
import { TERRAIN_LABELS } from '../data/battlefield-terrain';
import { addItem, EQUIP_SLOTS, inventoryQty, removeItem, SKILL_LABELS, skillModifier, skillRanks } from '../models/character';
import { COINS, equipSlotFor, guards, money, shieldHolds, stealthCost, tooHeavy, weaponDamage } from '../models/gear';
import { ATTRIBUTE_LABELS } from '../models/stats';
import type { Character, AttributeId, GameObject, GameState, ItemDefinition, SkillId, World } from '../models/types';
import { exitGate } from './rules';
import { findExit } from './way';
import { getLocation, visibleExits, visibleObjects } from '../models/world';
import { PLAYER_UNIT, insideGrid } from './battlefield';
import { stepAway } from './combat';
import { draughtWait, hostileMobs, inCombat, mobsHere } from './combat';
import { gearText, joinList } from './describe';
import { readBy } from './lore';
import { rouse, slipIn } from './notice';
import { shopsHere, shopStock } from './shop';
import { collectTargets, itemToTarget } from './targets';
import { itemLabels } from './itemNames';
import { mentionOf } from './around';
import { din, mobIdsIn } from './din';
import { afflictionList } from './afflictions';
import { resolveTarget } from './keywords';
import { log } from './state';
import { attempt, taskChance } from './chance';

/** The small commands: looking about, taking stock, and the postures. None of them needs a thing's own say. */

export const WORD_VERBS = [
  'peek', 'scan', 'dig', 'compare', 'areas', 'affects', 'stand', 'kneel', 'pray', 'light', 'extinguish', 'rescue', 'split', 'jokerbind', 'handle', 'stealth', 'cancel', 'bandage', 'tracks', 'meditate',
  'grid', 'step',
] as const;
export type WordVerb = (typeof WORD_VERBS)[number];

const SPELLINGS: Record<string, WordVerb> = {
  peer: 'peek', excavate: 'dig', aff: 'affects', ignite: 'light', douse: 'extinguish', hide: 'stealth', sneak: 'stealth', stop: 'cancel', firstaid: 'bandage', first: 'bandage',
};

/** "peer north" and the like, if that is what was typed. */
export function wordCommand(spoken: string): { verb: WordVerb; rest: string } | undefined {
  const [, word, rest = ''] = /^([a-z]+)(?:\s+(.*))?$/.exec(spoken) ?? [];
  if (!word) return undefined;
  const verb = SPELLINGS[word] ?? WORD_VERBS.find((each) => each === word);
  if (!verb) return undefined;
  return { verb, rest: rest.replace(/^(?:up|down)$/, verb === 'stand' ? '' : '$&').trim() };
}

/** PEEK: the next room without going in, where the way is open. Nothing hidden shows. */
function peek(world: World, state: GameState, words: string): string {
  const asked = words.replace(/^(?:through|into|to|at)\s+/, '').replace(/^the\s+/, '');
  if (!asked) return 'Peek which way?';
  const exit = findExit(world, state, asked);
  if (!exit) return 'You see no way like that to peek down.';
  if (exit.portal) return 'Nobody can see through a portal.';
  if (!exitGate(world, state, exit).ok) return 'The way is shut. There is nothing to see.';
  const room = getLocation(world, exit.to);
  const there = mobsHere(world, { ...state, locationId: room.id }).map((mob) => mob.def.name.toLowerCase());
  return `You peek ${exit.label}. ${room.name}: ${room.description}${there.length > 0 ? ` You make out ${joinList(there)}.` : ' Nothing moves.'}`;
}

/** SCAN: glance down every open exit at once to spot creatures and people one room away. */
function scan(world: World, state: GameState): string {
  const exits = visibleExits(world, state, state.locationId).filter((exit) => !exit.portal);
  if (exits.length === 0) return 'There are no open ways out to scan.';
  const lines: string[] = [];
  for (const exit of exits) {
    if (!exitGate(world, state, exit).ok) {
      lines.push(`${exit.label}: shut`);
      continue;
    }
    const room = getLocation(world, exit.to);
    const foes = mobsHere(world, { ...state, locationId: room.id }).map((mob) => mob.def.name);
    const npcs = visibleObjects(world, state, room.id)
      .filter((obj) => obj.kind === 'npc')
      .map((obj) => obj.name);
    const spotted = [...foes, ...npcs];
    lines.push(
      spotted.length > 0
        ? `${exit.label} (${room.name}): ${joinList(spotted)}`
        : `${exit.label} (${room.name}): clear`,
    );
  }
  return `You scan the surroundings — ${lines.join('; ')}.`;
}

/** DIG: a few places have something under them, once for each character. */
function dig(world: World, state: GameState): string {
  if (inCombat(world, state)) return 'Not in the middle of a fight.';
  const room = getLocation(world, state.locationId);
  if (!room.dig) return 'There is no ground here that wants digging.';
  state.turn += 1;
  rouse(world, state);
  if (state.dug?.includes(room.id)) return 'You have turned this earth over already. There is nothing more.';
  state.dug = [...(state.dug ?? []), room.id];
  const { text, coins, item } = room.dig;
  if (coins) addItem(state.character, COINS, coins);
  if (item) addItem(state.character, item);
  const found = [coins ? money(coins) : '', item ? (world.items[item]?.name ?? item) : ''].filter(Boolean);
  return `${text}${found.length > 0 ? ` You take ${joinList(found)}.` : ''}`;
}

/** Words a player will try that nothing else claims. Several are the same word to the game. */
export const ODD_VERBS: Record<string, string> = Object.fromEntries(
  `smell:sniff taste touch:feel turn:twist pry lift:raise,haul lower jump swim lie ring burn pour fill empty wash:clean,wipe
  throw shake spin wind tie untie feed pet kiss wake count measure:weigh sharpen wave shout:call sing play blow reach
  leave cross lean watch write draw squeeze crawl hang bury`
    .split(/\s+/)
    .flatMap((entry) => {
      const [word, others = ''] = entry.split(':');
      return [word!, ...others.split(',').filter(Boolean)].map((each) => [each, word!]);
    }),
);

const PLAIN: Record<string, string> = {
  smell: 'It smells of what this place smells of.',
  taste: 'You would rather not.',
  touch: 'It feels as it looks.',
  turn: 'It does not turn.',
  pry: 'It will not be pried loose.',
  lift: 'It will not lift.',
  ring: 'There is nothing there that rings.',
  jump: 'You hop, and land where you began.',
  swim: 'There is nowhere here you would care to swim.',
  pet: 'It does not look as if it wants that.',
  wake: 'Whatever it is, it does not stir.',
};

/** Prepositions and articles between the word and the thing. */
const BETWEEN = /^(?:(?:at|on|to|from|with|into|in|inside|up|down|the|a|an)\s+)+/;

/** HANDLE: "<word> <thing>", for the words above and for what is only mentioned. */
function handle(world: World, state: GameState, spoken: string): string {
  const [typed = '', ...others] = spoken.split(' ');
  const verb = ODD_VERBS[typed] ?? typed;
  const words = others.join(' ').replace(BETWEEN, '').trim();
  const plain = PLAIN[verb] ?? `You think about it, and find no good reason to ${verb} here.`;
  if (!words) return plain;

  const targets = collectTargets(world, state);
  const found = resolveTarget(words, targets);
  if (found.status === 'none') {
    const mention = mentionOf(world, state, words, targets);
    if (mention?.kind === 'detail' && (verb === 'examine' || verb === 'search')) return mention.text;
    if (mention?.kind === 'scenery' && verb === 'examine') return `Nothing about the ${mention.word} stands out.`;
    if (!mention) return `You do not see any "${words}" here.`;
    return verb === 'examine' ? plain : (PLAIN[verb] ?? `That is not something you can ${verb}.`);
  }
  const target = found.status === 'match' ? found.target : found.candidates[0]!;
  const object = target.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
  if (!object) return plain;
  const got = takeFind(world, state, object, verb);
  if (got) return got;
  if (object.rings && verb === 'ring') {
    din(world, state);
    state.turn += 1;
  }
  return object.responses?.[verb] ?? plain;
}

/** What a thing gives up once, if this is the word for it. */
function takeFind(world: World, state: GameState, object: GameObject, verb: string): string | undefined {
  const { find } = object;
  if (!find?.verbs.includes(verb)) return undefined;
  if (state.flags[`found:${object.id}`]) return find.again;
  state.flags[`found:${object.id}`] = true;
  if (find.itemId && world.items[find.itemId]) addItem(state.character, find.itemId, find.qty ?? 1);
  state.turn += 1;
  return find.text;
}

/** What a thing gives, as numbers that can be set side by side. */
function givenBy(item: ItemDefinition): Map<string, number> {
  const given = new Map<string, number>();
  if (item.slot === 'weapon') {
    const [low, high] = item.damage ?? weaponDamage(item.level ?? 1);
    given.set('average damage', (low + high) / 2);
  }
  const { soak, evasion } = guards(item);
  if (soak) given.set('% less damage taken', soak);
  if (evasion) given.set('% harder to hit', evasion);
  if (item.size) given.set(' damage the shield takes', shieldHolds(item));
  if (stealthCost(item)) given.set('% Stealth lost', stealthCost(item));
  for (const [id, points] of Object.entries(item.stats ?? {})) given.set(` ${ATTRIBUTE_LABELS[id as AttributeId]}`, points);
  for (const [id, percent] of Object.entries(item.bonus ?? {})) given.set(`% ${SKILL_LABELS[id as SkillId]}`, percent);
  return given;
}

function differences(next: ItemDefinition, worn: ItemDefinition): string {
  const [ours, theirs] = [givenBy(next), givenBy(worn)];
  const changes = [...new Set([...ours.keys(), ...theirs.keys()])].flatMap((key) => {
    const by = Math.round(((ours.get(key) ?? 0) - (theirs.get(key) ?? 0)) * 10) / 10;
    return by ? `${by > 0 ? '+' : ''}${by}${key}` : [];
  });
  return changes.length > 0 ? `Changing would give you ${changes.join(', ')}.` : 'In numbers there is nothing between them.';
}

/** COMPARE: something carried, lying here or on sale, against what is worn in its place. */
function compare(world: World, state: GameState, words: string): string {
  if (!words) return 'Compare what? Name something to wear or wield.';
  const places = [
    state.character.inventory.map((entry) => entry.itemId),
    (state.ground[state.locationId] ?? []).map((entry) => entry.itemId),
    shopsHere(world, state).flatMap((keeper) => shopStock(world, state, keeper).map((item) => item.id)),
  ];
  const asked = words.replace(/^(?:the|my|a|an)\s+/, '');
  for (const ids of places) {
    const items = [...new Set(ids)].flatMap((id) => world.items[id] ?? []).filter((item) => item.slot);
    // Something not yet worn is the more likely thing to be asking about.
    const spare = items.filter((item) => !EQUIP_SLOTS.some((slot) => state.character.equipment[slot] === item.id));
    for (const among of [spare, items]) {
      const labels = itemLabels(world, state.character);
      const found = resolveTarget(asked, among.map((each) => itemToTarget(each, labels.get(each.id))));
      const target = found.status === 'match' ? found.target : found.status === 'ambiguous' ? found.candidates[0] : undefined;
      const item = target && world.items[target.ref.id];
      if (!item?.slot) continue;
      const targetSlot = equipSlotFor(state.character, item) ?? item.slot;
      const wornId = state.character.equipment[targetSlot];
      const worn = wornId ? world.items[wornId] : undefined;
      const read = (each: ItemDefinition) => readBy(world, state.character, each);
      if (worn?.id === item.id) return `You are using the ${item.shortName}: ${gearText(read(item))}.`;
      if (!worn) return `${item.name}: ${gearText(read(item))}. You have nothing in that place.`;
      return `${item.name}: ${gearText(read(item))}. You are using ${worn.name}: ${gearText(read(worn))}. ${differences(read(item), read(worn))}`;
    }
  }
  return 'You see nothing like that to wear or wield.';
}

const beats = (count: number) => `${count} more ${count === 1 ? 'beat' : 'beats'}`;

/** AFFECTS: what is on the character now, read off the state that is already there. */
function affects(world: World, state: GameState): string {
  const { character, fight } = state;
  const on: string[] = [];
  on.push(...afflictionList(state));
  const { fed } = character;
  if (fed) on.push(`fed: wounds close ${fed.times} times as fast for ${beats(fed.beats)} of being hurt`);
  if (state.resting) on.push('resting, until you do something else or are whole');
  if (state.stealth) on.push('stealth: on, trying to enter rooms unseen');
  if (state.unseen === state.locationId) on.push('unseen, until you make a noise');
  for (const effect of character.effects) {
    on.push(`${effect.name}${effect.remaining === null ? '' : `, ${effect.remaining} turns left`}`);
  }
  if (fight && inCombat(world, state)) {
    if (fight.ward > 0) on.push(`a ward that takes the next ${fight.ward} damage`);
    if (fight.bolstered > 0 && fight.bolstered >= fight.beat) on.push(`bolstered, ${beats(fight.bolstered - fight.beat + 1)}`);
    if (fight.dodge) on.push('the next blow at you will miss');
    if (fight.slip !== undefined && fight.slip >= fight.beat) on.push(`fleeing is easier, ${beats(fight.slip - fight.beat + 1)}`);
    if (fight.vengeance > 0) on.push(`${fight.vengeance} Vengeance, until the fight ends`);
    if (fight.guarded && fight.guarded.until >= fight.beat) {
      on.push(`guarded by ${fight.guarded.by}, who takes ${Math.round(fight.guarded.share * 100)}% of the damage, ${beats(fight.guarded.until - fight.beat + 1)}`);
    }
    if (fight.lingering && fight.lingering.until >= fight.beat) {
      on.push(`${fight.lingering.skill} goes on, ${beats(fight.lingering.until - fight.beat + 1)}`);
    }
  }
  const wait = draughtWait(state);
  if (wait > 0) on.push(`another draught will not stay down for ${beats(wait)}`);
  const foes = hostileMobs(world, state).flatMap((foe) => {
    const now = fight?.beat ?? 0;
    const states = Object.entries(foe.state.tags ?? {})
      .filter(([, tag]) => tag.until >= now)
      .map(([name, tag]) => `${name === 'bleed' ? 'bleeding' : name === 'burn' ? 'burning' : name} (${beats(tag.until - now + 1)})`);
    return states.length > 0 ? `The ${foe.def.shortName} is ${joinList(states)}.` : [];
  });
  return [on.length > 0 ? `On you: ${on.join('; ')}.` : 'Nothing is on you.', ...foes].join(' ');
}

const things = (world: World, state: GameState, words: RegExp) =>
  visibleObjects(world, state, state.locationId).find((object) => object.keywords.some((word) => words.test(word)));

const PRAYERS = [
  'You kneel before it. The stone is cold through your knees, and something hums far below.',
  'You say the words you remember. Nothing answers, which here is a mercy.',
  'You bow your head. For a moment you are sure somebody else has too.',
];

function kneel(world: World, state: GameState, praying: boolean): string {
  if (inCombat(world, state)) return 'Not in the middle of a fight.';
  const altar = things(world, state, /\b(altar|shrine)\b/);
  if (altar) return praying ? PRAYERS[state.turn % PRAYERS.length]! : `You kneel before the ${altar.shortName}.`;
  return praying
    ? 'You bow your head. The hum under the world goes on, and takes no notice.'
    : 'You kneel for a moment, and get up with wet knees.';
}

function flame(world: World, state: GameState, lighting: boolean): string {
  const fire = things(world, state, /\b(fire|fireplace|hearth|brazier|braziers|torch|torches|lamp|lantern|candle|candlestick|candles)\b/);
  if (!fire) return lighting ? 'There is nothing here to light.' : 'There is nothing here to put out.';
  return lighting
    ? `You hold your tinderbox to the ${fire.shortName}. It takes no notice of you, and does as it was doing.`
    : `You think about putting out the ${fire.shortName}, and leave it. Somebody else may want it.`;
}


function jokerbind(world: World, state: GameState, rest: string): string {
  const words = rest.replace(/^(?:the|my|an?)\s+/i, '').trim();
  if (!words) return 'Bind which item? Type: jokerbind <item>.';
  const held = state.character.inventory
    .filter((entry) => entry.itemId !== COINS && entry.itemId !== 'joker')
    .flatMap((entry) => world.items[entry.itemId] ?? []);
  const labels = itemLabels(world, state.character);
  const found = resolveTarget(words, held.map((each) => itemToTarget(each, labels.get(each.id))));
  if (found.status === 'ambiguous') return `Which: ${joinList(found.candidates.map((each) => each.name))}?`;
  if (found.status !== 'match') return `You are not carrying any "${words}".`;
  const item = world.items[found.target.ref.id]!;
  if (!item.slot) return 'A Joker binds only something you can wear or wield.';
  const entry = state.character.inventory.find((each) => each.itemId === item.id && !each.outcasteBound)
    ?? state.character.inventory.find((each) => each.itemId === item.id);
  if (!entry) return `You are not carrying any "${words}".`;
  if (entry.outcasteBound) return `The ${item.shortName} is already Outcaste-bound to ${entry.boundOwner ?? state.character.name}.`;

  const heldCards = state.heldCards ?? [];
  const jokerIdx = heldCards.findIndex((card) => /\bjoker\b/i.test(card));
  if (jokerIdx >= 0) {
    heldCards.splice(jokerIdx, 1);
  } else if (inventoryQty(state.character, 'joker') > 0) {
    removeItem(state.character, 'joker', 1);
  } else {
    return 'You have no Joker to bind it with.';
  }

  if (entry.qty > 1) {
    entry.qty -= 1;
    state.character.inventory.push({
      itemId: item.id,
      qty: 1,
      outcasteBound: true,
      boundOwner: state.character.name,
    });
  } else {
    entry.outcasteBound = true;
    entry.boundOwner = state.character.name;
  }
  return `You burn a Joker over the ${item.name}. It binds permanently to ${state.character.name} (Outcaste-bound: personal vault or destroy only).`;
}

/** MEDITATE: sit for spirit, and nothing else. */
function meditate(world: World, state: GameState): string {
  if (!skillRanks(state.character, 'meditation')) return 'You have not trained Meditation. Put a skill point into it first.';
  if (inCombat(world, state)) return 'Not in the middle of a fight.';
  if (state.character.spirit === undefined) return 'Your mind is already clear.';
  state.resting = true;
  state.meditating = true;
  return 'You sit, close your eyes and let your breathing slow.';
}

/** Turns that pass before a wound can be dressed again. */
export const AID_REST = 4;

/** FIRST AID: a fifth of your health back, more with practice, between fights. */
/** Percent of full health one dressing gives back. */
export const bandagePercent = (world: World, character: Character): number =>
  Math.min(50, 20 + 0.5 * skillModifier(world, character, 'firstaid'));

function bandage(world: World, state: GameState): string {
  const { character } = state;
  if (!skillRanks(character, 'firstaid')) return 'You have not trained First Aid. Put a skill point into it first.';
  if (inCombat(world, state)) return 'Not in the middle of a fight.';
  if (character.hp.current >= character.hp.max) return 'You are not hurt.';
  const now = state.now ?? state.turn;
  if (character.aidedAt !== undefined && now - character.aidedAt < AID_REST) return 'Your dressings are still fresh. Give them a moment.';
  character.aidedAt = now;
  const percent = bandagePercent(world, character);
  const mended = Math.min(character.hp.max - character.hp.current, Math.round((character.hp.max * percent) / 100));
  character.hp.current += mended;
  return `You bind your wounds and recover ${mended}. You have ${character.hp.current} of ${character.hp.max}.`;
}

/** How far a trail can be read, in rooms. */
export const TRACK_RANGE = 12;

/**
 * TRACKS <name>: a Tracking check against the nearest monster of that name in this area.
 * A pass gives the way there, step by step; the trail runs through rooms not yet seen, but never through a portal or a shut way.
 */
function tracks(world: World, state: GameState, rest: string): string {
  if (!skillRanks(state.character, 'tracking')) return 'You have not trained Tracking. Put a skill point into it first.';
  const wanted = rest.trim().toLowerCase().replace(/^(?:an?|the) /, '');
  if (!wanted) return 'Track what? Type tracks and the name of a creature, such as tracks skeleton.';
  const area = world.locations[state.locationId]?.area;
  const named = (id: string) => {
    const mob = world.mobs[id];
    if (!mob || !state.mobs[id]?.alive || state.mobs[id]?.dormant) return false;
    const name = mob.name.toLowerCase();
    return name === wanted || mob.shortName.toLowerCase() === wanted || mob.keywords.some((word) => word.toLowerCase() === wanted) || name.endsWith(` ${wanted}`);
  };
  if (mobIdsIn(world, state, state.locationId).some(named)) return 'It is right here.';

  const parent = new Map<string, { from: string; label: string }>();
  const depth = new Map<string, number>([[state.locationId, 0]]);
  const queue = [state.locationId];
  let found: { room: string; mobId: string } | undefined;
  while (queue.length && !found) {
    const current = queue.shift()!;
    if ((depth.get(current) ?? 0) >= TRACK_RANGE) continue;
    for (const exit of visibleExits(world, state, current)) {
      if (exit.portal || depth.has(exit.to) || !exitGate(world, state, exit).ok) continue;
      if (area && world.locations[exit.to]?.area !== area) continue;
      depth.set(exit.to, (depth.get(current) ?? 0) + 1);
      parent.set(exit.to, { from: current, label: exit.label });
      const mobId = mobIdsIn(world, state, exit.to).find(named);
      if (mobId) {
        found = { room: exit.to, mobId };
        break;
      }
      queue.push(exit.to);
    }
  }
  if (!found) return 'You find no sign of anything by that name.';

  const mob = world.mobs[found.mobId]!;
  const tier = attempt(state, taskChance(world, state.character, 'tracking', 'average', mob.level));
  if (tier === 'failure' || tier === 'critical-failure') return 'The signs cross and fade. You cannot tell which way it went.';
  const steps: string[] = [];
  for (let cursor = found.room; cursor !== state.locationId; ) {
    const link = parent.get(cursor)!;
    steps.unshift(link.label);
    cursor = link.from;
  }
  return `The trail of the ${mob.shortName.toLowerCase()} leads ${joinList(steps)}.`;
}

/** STEALTH: toggle moving unseen on or off. */
function toggleStealth(world: World, state: GameState, rest: string): string {
  const arg = rest.trim().toLowerCase();
  const wantOff = arg === 'off' || arg === 'stop' || (arg === '' && Boolean(state.stealth));
  if (wantOff) {
    const was = Boolean(state.stealth || state.unseen);
    delete state.stealth;
    delete state.unseen;
    return was ? 'Stealth is off.' : 'Stealth is already off.';
  }
  if (arg && arg !== 'on' && arg !== 'start') return 'Type stealth, stealth on, or stealth off.';
  if (inCombat(world, state)) return 'Not in the middle of a fight.';
  const heavy = tooHeavy(world, state.character);
  if (heavy) {
    delete state.stealth;
    return `Nobody creeps in a ${heavy.shortName}. Take off heavy armour to use stealth.`;
  }
  if (state.stealth) return 'Stealth is already on.';
  state.stealth = true;
  slipIn(world, state);
  return state.unseen === state.locationId
    ? 'Stealth is on. You slip into the shadows.'
    : 'Stealth is on. You will try to enter rooms unseen.';
}

/** CANCEL / STOP: clears a queued combat action or stops resting, searching, or traveling. */
function cancelAction(state: GameState): string {
  if (state.healing) {
    delete state.healing;
    delete state.aidTo;
    return 'Queued action canceled. You will make a normal attack on the next beat.';
  }
  if (state.travel) {
    const place = state.travel.place;
    delete state.travel;
    return `You stop heading for ${place}.`;
  }
  if (state.sweep) {
    delete state.sweep;
    return 'You stop searching.';
  }
  if (state.resting) {
    delete state.resting;
    return 'You get to your feet.';
  }
  return 'Nothing is queued to cancel.';
}

/** The squares of the field, named the way they are read: column letter, then row number. */
function cellName(col: number, row: number): string {
  return `${String.fromCharCode(65 + col)}${row + 1}`;
}

const SIDEWAYS: Record<string, { col: number; row: number }> = {
  north: { col: 0, row: -1 },
  south: { col: 0, row: 1 },
  east: { col: 1, row: 0 },
  west: { col: -1, row: 0 },
  northeast: { col: 1, row: -1 },
  northwest: { col: -1, row: -1 },
  southeast: { col: 1, row: 1 },
  southwest: { col: -1, row: 1 },
  n: { col: 0, row: -1 },
  s: { col: 0, row: 1 },
  e: { col: 1, row: 0 },
  w: { col: -1, row: 0 },
  ne: { col: 1, row: -1 },
  nw: { col: -1, row: -1 },
  se: { col: 1, row: 1 },
  sw: { col: -1, row: 1 },
};

/** GRID: the field as text, so a fight can be fought without a picture of it. */
function gridLines(world: World, state: GameState): string[] {
  const battlefield = state.battlefield;
  if (!battlefield) return ['You are not fighting on a grid. There is no field to show.'];
  const mark = (col: number, row: number): string => {
    const unit = Object.values(battlefield.units).find((each) => each.col === col && each.row === row);
    if (!unit) return '.';
    if (unit.side === 'player') return unit.id === PLAYER_UNIT ? '@' : '+';
    return (world.mobs[unit.id]?.shortName ?? unit.id).slice(0, 1).toUpperCase();
  };
  const letters = Array.from({ length: battlefield.cols }, (_, col) => String.fromCharCode(65 + col));
  const ground = TERRAIN_LABELS[battlefield.terrain ?? 'hall'];
  const lines = [`The field: ${battlefield.cols} wide, ${battlefield.rows} deep, on ${ground}. Columns ${letters[0]} to ${letters.at(-1)}, rows 1 to ${battlefield.rows}.`];
  // Two-digit rows must keep the map square in a monospace log.
  const gutter = String(battlefield.rows).length;
  for (let row = 0; row < battlefield.rows; row += 1) {
    const cells: string[] = [];
    for (let col = 0; col < battlefield.cols; col += 1) cells.push(mark(col, row));
    lines.push(`${String(row + 1).padStart(gutter)} ${cells.join(' ')}`);
  }
  const you = battlefield.units[PLAYER_UNIT];
  if (you) lines.push(`@ is you at ${cellName(you.col, you.row)}, with ${you.move ?? 0} Move left this beat.`);
  if (state.arrivedFrom) lines.push(`You came in from the ${state.arrivedFrom}; the field keeps you on the west wall either way.`);
  for (const ally of Object.values(battlefield.units)) {
    if (ally.side === 'player' && ally.id !== PLAYER_UNIT) lines.push(`+ is ${ally.id} at ${cellName(ally.col, ally.row)}.`);
  }
  const foes = Object.values(battlefield.units).filter((unit) => unit.side === 'monster');
  for (const foe of foes) {
    const def = world.mobs[foe.id];
    const mob = state.mobs[foe.id];
    lines.push(`${mark(foe.col, foe.row)} is ${def?.name ?? foe.id} at ${cellName(foe.col, foe.row)}${mob ? ` (${mob.hp} of ${def?.hp ?? mob.hp} hp)` : ''}.`);
  }
  lines.push('step <direction> walks one square.');
  return lines;
}

/** STEP: one square across the field, for a fight fought by typing. It costs Move, not a turn. */
function stepField(world: World, state: GameState, rest: string): string {
  const battlefield = state.battlefield;
  if (!battlefield) return 'You are not fighting on a grid.';
  const unit = battlefield.units[PLAYER_UNIT];
  if (!unit) return 'You are not on the field.';
  const way = rest.trim().toLowerCase();
  const side = SIDEWAYS[way];
  if (!side) return 'Step which way? north, south, east or west, and the corners between.';
  if ((unit.move ?? 0) < 1) return 'You have no Move left this beat.';
  const col = unit.col + side.col;
  const row = unit.row + side.row;
  if (!insideGrid(battlefield, col, row)) return 'That is the edge of the field.';
  if (!stepAway(world, state, PLAYER_UNIT, col, row)) return 'Something is standing there.';
  return `You step ${way} to ${cellName(col, row)}. ${unit.move} Move left this beat.`;
}

export function runWord(world: World, state: GameState, verb: WordVerb, rest: string): void {
  if (verb === 'grid') {
    for (const line of gridLines(world, state)) log(state, 'system', line);
    return;
  }
  const said = (): string => {
    switch (verb) {
      case 'peek':
        return peek(world, state, rest);
      case 'scan':
        return scan(world, state);
      case 'dig':
        return dig(world, state);
      case 'compare':
        return compare(world, state, rest);
      case 'areas':
        return `Areas and the levels they are for. ${areaLines().join(' ')}`;
      case 'affects':
        return affects(world, state);
      case 'stand':
        return 'You are on your feet.';
      case 'kneel':
      case 'pray':
        return kneel(world, state, verb === 'pray');
      case 'light':
      case 'extinguish':
        return flame(world, state, verb === 'light');
      case 'rescue':
        return 'That takes a group, and you are alone.';
      case 'split':
        return 'There is nobody here to split it with.';
      case 'jokerbind':
        return jokerbind(world, state, rest);
      case 'handle':
        return handle(world, state, rest);
      case 'stealth':
        return toggleStealth(world, state, rest);
      case 'bandage':
        return bandage(world, state);
      case 'meditate':
        return meditate(world, state);
      case 'tracks':
        return tracks(world, state, rest);
      case 'cancel':
        return cancelAction(state);
      case 'step':
        return stepField(world, state, rest);
    }
  };
  log(state, verb === 'peek' || verb === 'dig' || verb === 'handle' ? 'narrative' : 'system', said());
}

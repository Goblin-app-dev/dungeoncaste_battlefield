import { describe, expect, it } from 'vitest';
import { ATTRIBUTES } from '@/models/stats';
import { type FoeTag } from '@/data/skills';
import { world } from '@/data/world';
import { ensureBattlefield, getRoyalSkillSpec, PLAYER_UNIT } from '@/engine/battlefield';
import { fleeChance, playerSpirit } from '@/engine/combat';
import { combatRound, playTurn, type Game } from '@/engine/game';
import {
  STATE,
  addTags,
  damageBonus,
  extraCritical,
  fightOf,
  healingTimes,
  hitPenalty,
  skillCost,
  skillsReady,
  stacksOf,
  wardTimes,
} from '@/engine/royalFight';
import { GLOSSARY, withTerms } from '@/models/glossary';
import { COMBINATIONS, ROYALS, aspectNamed } from '@/models/royals';
import type { GameState } from '@/models/types';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';
import { randomCharacter } from './fixtures/roster';

const ROOM = Object.values(world.locations).find(
  (place) => (place.mobs ?? []).filter((id) => world.mobs[id]!.rank !== 'training').length >= 2,
)!;
const [AIMED, BESIDE] = ROOM.mobs! as [string, string];

type Tags = Partial<Record<FoeTag, number>>;
interface Setup {
  aimed?: Tags;
  beside?: Tags;
  vengeance?: number;
  hp?: number;
  spirit?: number;
}

/** Two foes that cannot die, and a player of level 5 who hits every time. */
function duel(card: string, aspect: number | undefined, seed: number, setup: Setup = {}): Game {
  const game = randomCharacter(5, seed);
  const { state } = game;
  state.locationId = ROOM.id;
  // With no stats and no number cards, only the court card is measured.
  state.character.cards = [];
  for (const id of ATTRIBUTES) state.character.attributes[id] = 0;
  state.character.slots = state.character.locked = [card];
  if (aspect !== undefined) state.character.aspects = { [card]: aspect };
  // A heavy weapon, so that shares of a blow are whole numbers to look at.
  // Armour would shave the figures, so these two foes wear none.
  const bare = Object.fromEntries([AIMED, BESIDE].map((id) => [id, { ...world.mobs[id]!, armour: 0 }]));
  game.world = { ...world, mobs: { ...world.mobs, ...bare }, items: { ...world.items, maul: { ...world.items['rusty-blade']!, id: 'maul', damage: [100, 100] } } };
  state.character.inventory.push({ itemId: 'maul', qty: 1 });
  state.character.equipment.weapon = 'maul';
  state.character.hp = { current: setup.hp ?? 5000, max: 10_000 };
  // A round pool, so that what an Aspect gives back is not cut off at this level's own.
  state.character.spiritMax = 100;
  state.character.spirit = setup.spirit ?? 60;
  state.combat = true;
  state.combatTarget = AIMED;
  const fight = fightOf(state);
  if (setup.vengeance !== undefined) fight.vengeance = setup.vengeance;
  for (const [id, tags] of [[AIMED, setup.aimed], [BESIDE, setup.beside]] as const) {
    const mob = Object.assign(state.mobs[id]!, { hp: 100_000, engaged: true, dormant: false });
    for (const [tag, stacks] of Object.entries(tags ?? {}) as [FoeTag, number][]) {
      for (let i = 0; i < stacks; i += 1) addTags(state, mob, { [tag]: 3 }, 100);
    }
  }
  return game;
}

/** Puts the aimed foe two squares off, where a ranged skill can reach it. */
function spaceOut(state: GameState): void {
  const battlefield = ensureBattlefield(world, state, AIMED);
  const me = battlefield.units[PLAYER_UNIT];
  const foe = battlefield.units[AIMED];
  if (!me || !foe) return;
  foe.col = Math.min(battlefield.cols - 1, me.col + 2);
  foe.row = me.row;
}

/** Uses a skill for a few beats, on the first seed where it hits plainly both with the Aspect and without. */
function both(name: string, aspect: string, setup: Setup = {}, beats = 1) {
  const { card, index } = aspectNamed(aspect)!;
  const run = (chosen: number | undefined, seed: number) => {
    const game = duel(card, chosen, seed, setup);
    if (getRoyalSkillSpec(name)?.range === 'ranged') spaceOut(game.state);
    playTurn(game, name);
    const said: string[] = [];
    for (let beat = 0; beat < beats; beat += 1) {
      said.push(...(combatRound(game)?.entries ?? []).map((entry) => entry.text));
    }
    return { state: game.state, said: said.join('\n') };
  };
  for (let seed = 1; seed < 200; seed += 1) {
    const pair = { plain: run(undefined, seed), with: run(index, seed) };
    const clean = [pair.plain, pair.with].every(({ said }) =>
      new RegExp(`${name}! You (?!swing|critically)`).test(said) && !/miss|critical/i.test(said.replace(/ and misses|swings at you and misses/g, '')),
    );
    if (clean) return { plain: pair.plain.state, with: pair.with.state, said: pair.with.said };
  }
  throw new Error(`${name} never hit`);
}

const lost = (state: GameState, id = AIMED) => 100_000 - state.mobs[id]!.hp;
const stacks = (state: GameState, tag: FoeTag, id = AIMED) => stacksOf(state, state.mobs[id]!, tag);

describe('each Aspect changes the skill it says it does', () => {
  it('King of Spades', () => {
    const razor = both('Sever', 'Aspect of the Razor', { aimed: { bleed: 3 } });
    // 18% for the skill and 66% for three stacks, then the quarter for bleeding.
    expect(stacks(razor.with, 'bleed')).toBe(0);
    expect(lost(razor.with) - lost(razor.plain)).toBeCloseTo(66 * 1.25, -0.5);
    const cleave = both('Gale Cleave', 'Aspect of the Razor');
    expect([stacks(cleave.with, 'bleed'), stacks(cleave.with, 'bleed', BESIDE)]).toEqual([1, 0]);
    expect(stacks(both('Gale Cleave', 'Aspect of the North Wind').with, 'chill')).toBe(2);
    const keen = duel('king of spades', 1, 1, { aimed: { chill: 1 } }).state;
    expect(extraCritical(world, keen, keen.mobs[AIMED]!, skillsReady(keen)[0])).toBe(10);
    expect(extraCritical(world, keen, keen.mobs[BESIDE]!, skillsReady(keen)[0])).toBe(0);
  });

  it('Queen of Spades', () => {
    expect(stacks(both('Frost Lash', 'Aspect of Stillness').with, 'blind')).toBe(1);
    const squall = both('Rime Squall', 'Aspect of Stillness', {}, 4).with;
    expect([stacks(squall, 'blind'), stacks(squall, 'blind', BESIDE)]).toEqual([1, 1]);
    const scythe = both('Frost Lash', 'Aspect of the Scythe', { aimed: { bleed: 5 } }, 3);
    expect(lost(scythe.with)).toBeGreaterThan(lost(scythe.plain));
    const storm = both('Rime Squall', 'Aspect of the Scythe', { beside: { bleed: 1 } }, 2);
    expect(lost(storm.with, BESIDE) - lost(storm.plain, BESIDE)).toBe(15);
  });

  it('Jack of Spades', () => {
    for (const skill of ['Shadow Lunge', 'Riposte']) {
      const duelist = both(skill, 'Aspect of the Duelist');
      expect([duelist.plain.fight!.bolstered, duelist.with.fight!.bolstered > 0]).toEqual([0, true]);
    }
    const lunge = both('Shadow Lunge', 'Aspect of the Zephyr');
    expect(fleeChance(world, lunge.with)).toBe(Math.min(95, fleeChance(world, lunge.plain) + STATE.slip));
    const riposte = both('Riposte', 'Aspect of the Zephyr');
    expect(riposte.with.fight!.rested).toBe(riposte.plain.fight!.rested! - 1);
  });

  it('King of Hearts', () => {
    expect(both('Tide Surge', 'Aspect of the Chalice').said).toContain('Tide Surge heals you for 39');
    expect(stacks(both('Tide Surge', 'Aspect of the Blood-Tide').with, 'tethered')).toBe(1);
    const lance = both('Sympathetic Lance', 'Aspect of the Blood-Tide', { beside: { tethered: 1 } });
    expect(lost(lance.with, BESIDE)).toBe(Math.floor(lost(lance.with) * 0.3));
    expect(lost(lance.plain, BESIDE)).toBe(0);
  });

  it('Queen of Hearts', () => {
    // Foes swing in the same beat, so ask for a shield that was there to soak.
    expect(both('Soul Tether', 'Aspect of Empathy').said + JSON.stringify(both('Soul Tether', 'Aspect of Empathy').with.fight)).toMatch(/Your shield takes|"ward":45/);
    expect(both('Spring of Grace', 'Aspect of Empathy').with.fight!.bolstered).toBeGreaterThan(0);
    // Half a blow of 100, a tenth more from the card, and 75% of that for its holder.
    expect(both('Spring of Grace', 'Aspect of Mercy', {}, 2).said).toContain('Spring of Grace heals you for 41');
  });

  it('Jack of Hearts', () => {
    const hurt = both('Riptide Ward', 'Aspect of Mist', { hp: 4000 });
    expect(hurt.said).toContain('swings where you were');
    expect(both('Riptide Ward', 'Aspect of Mist', { hp: 6000 }).said).not.toContain('swings where you were');
    expect(both('Undertow', 'Aspect of Mist').with.fight!.bolstered).toBeGreaterThan(0);
    const ward = both('Riptide Ward', 'Aspect of Rebound');
    expect(lost(ward.with) - lost(ward.plain)).toBe(15);
    expect(stacks(ward.with, 'chill')).toBe(1);
    const undertow = both('Undertow', 'Aspect of Rebound');
    expect(lost(undertow.with) - lost(undertow.plain)).toBe(75);
    expect(stacks(undertow.with, 'blind')).toBe(1);
  });

  it('King of Diamonds', () => {
    const anvil = both('Crushing Blow', 'Aspect of the Anvil', { aimed: { rooted: 1 } });
    expect(lost(anvil.with) / lost(anvil.plain)).toBeCloseTo(1.35, 1);
    expect(stacks(both('Pinpoint Spike', 'Aspect of the Anvil').with, 'sunder')).toBe(1);
    expect(stacks(both('Crushing Blow', 'Aspect of the Appraiser', { aimed: { sunder: 3 } }).with, 'marked')).toBe(1);
    expect(stacks(both('Crushing Blow', 'Aspect of the Appraiser', { aimed: { sunder: 2 } }).with, 'marked')).toBe(0);
    const spirit = [undefined, 1].map((aspect) => {
      const game = duel('king of diamonds', aspect, 3, { aimed: { marked: 1, bleed: 1 } });
      game.state.mobs[AIMED]!.hp = 1;
      combatRound(game);
      expect(game.state.mobs[AIMED]!.alive).toBe(false);
      return playerSpirit(game.state);
    });
    expect(spirit[1]! - spirit[0]!).toBe(15);
  });

  it('Queen of Diamonds', () => {
    expect(stacks(both('Spire Thrust', 'Aspect of the Quarry', {}, 3).with, 'sunder')).toBe(2);
    const sanctum = both('Obsidian Sanctum', 'Aspect of the Quarry', {}, 2);
    expect(stacks(sanctum.with, 'rooted')).toBe(1);
    expect(lost(sanctum.with)).toBeGreaterThanOrEqual(lost(sanctum.plain) + 15);
    expect(both('Spire Thrust', 'Aspect of the Vault').said + JSON.stringify(both('Spire Thrust', 'Aspect of the Vault').with.fight)).toMatch(/Your shield takes|"ward":35/);
    const vault = both('Obsidian Sanctum', 'Aspect of the Vault', { spirit: 40 }, 5);
    expect(playerSpirit(vault.with) - playerSpirit(vault.plain)).toBe(16);
  });

  it('Jack of Diamonds', () => {
    expect(stacks(both('Shrapnel Snare', 'Aspect of Sabotage').with, 'silenced')).toBe(1);
    expect(both('Brace Impact', 'Aspect of Sabotage').with.fight!.brace).toBeUndefined();
    const braced = Array.from({ length: 30 }, (_, seed) => {
      const game = duel('jack of diamonds', 0, seed + 1);
      playTurn(game, 'brace impact');
      const said = combatRound(game)!.entries.map((entry) => entry.text).join('\n');
      return [new RegExp(`${world.mobs[AIMED]!.name} (?:grazes|hits|batters|mauls) you`).test(said), stacks(game.state, 'sunder') > 0];
    });
    expect(braced.some(([hit]) => hit)).toBe(true);
    for (const [hit, sundered] of braced) if (hit) expect(sundered).toBe(true);
    const snare = both('Shrapnel Snare', 'Aspect of the Broker', { aimed: { marked: 1 } });
    expect(playerSpirit(snare.with) - playerSpirit(snare.plain)).toBe(6);
    const broker = both('Brace Impact', 'Aspect of the Broker', { vengeance: 2 });
    expect(playerSpirit(broker.with) - playerSpirit(broker.plain)).toBe(24);
    expect(broker.with.fight!.vengeance).toBe(0);
  });

  it('King of Clubs', () => {
    expect(stacks(both('Cinder Smash', 'Aspect of the Pyre', { aimed: { burn: 3 } }).with, 'scorch')).toBe(1);
    const pyre = both('Pyre Detonation', 'Aspect of the Pyre', { aimed: { burn: 2 } }).with;
    expect([stacks(pyre, 'scorch'), stacks(pyre, 'burn')]).toEqual([1, 0]);
    const angry = duel('king of clubs', 1, 1, { vengeance: 4 }).state;
    expect(skillCost(angry, skillsReady(angry)[0]!)).toBe(0);
    angry.fight!.vengeance = 3;
    expect(skillCost(angry, skillsReady(angry)[0]!)).toBe(12);
    expect(both('Pyre Detonation', 'Aspect of the Berserker').with.fight!.vengeance).toBeGreaterThan(0);
  });

  it('Queen of Clubs', () => {
    const hearth = both('Searing Brand', 'Aspect of the Hearth', { aimed: { scorch: 1 } });
    expect(playerSpirit(hearth.with) - playerSpirit(hearth.plain)).toBe(8);
    const ringed = both('Blazing Ring', 'Aspect of the Hearth', {}, 2);
    expect(ringed.said).not.toContain('heals');
    expect(ringed.said + JSON.stringify(ringed.with.fight)).toMatch(/Your ward takes|"ward":[1-9]/);
    const brand = both('Searing Brand', 'Aspect of Cinders', { aimed: { scorch: 1 } });
    expect([stacks(brand.plain, 'burn'), stacks(brand.with, 'burn')]).toEqual([0, 1]);
    const ring = both('Blazing Ring', 'Aspect of Cinders', { aimed: { scorch: 1 } }, 3);
    expect(stacks(ring.with, 'burn') - stacks(ring.plain, 'burn')).toBe(2);
  });

  it('Jack of Clubs', () => {
    const charge = both('Meteor Charge', 'Aspect of the Vanguard').with;
    expect([stacks(charge, 'burn'), stacks(charge, 'burn', BESIDE)]).toEqual([1, 1]);
    expect(both('Roar of Defiance', 'Aspect of the Vanguard').said + JSON.stringify(both('Roar of Defiance', 'Aspect of the Vanguard').with.fight)).toMatch(/Your shield takes|"ward":40/);
    const lion = both('Meteor Charge', 'Aspect of the Lion');
    expect(lion.with.fight!.vengeance - lion.plain.fight!.vengeance).toBe(1);
    expect(stacks(both('Roar of Defiance', 'Aspect of the Lion', { vengeance: 1 }).with, 'silenced', BESIDE)).toBe(1);
    expect(stacks(both('Roar of Defiance', 'Aspect of the Lion', { vengeance: 0 }).with, 'silenced', BESIDE)).toBe(0);
  });
});

describe('the numbers', () => {
  it('add bonuses together and strengthen only what they say', () => {
    const { state } = duel('king of clubs', undefined, 1, { vengeance: 5, aimed: { sunder: 5, marked: 1, scorch: 1 } });
    expect(damageBonus(world, state, state.mobs[AIMED]!)).toBe(5 * 7 + 3 * 12 + 4 * 2);
    state.character.slots = state.character.locked = ['queen of hearts'];
    expect([healingTimes(world, state), wardTimes(state)]).toEqual([1.1, 1]);
    state.character.slots = state.character.locked = ['king of hearts', 'queen of hearts'];
    expect(healingTimes(world, state)).toBeCloseTo(1.25);
    expect(wardTimes(state)).toBe(1.15);
  });

  it('stop at five stacks', () => {
    const { state } = duel('queen of spades', undefined, 1, { aimed: { chill: 9 } });
    expect(hitPenalty(state, state.mobs[AIMED])).toBe(STATE.chill + 4 * STATE.chillExtra);
  });

  it('let one skill build on the last, though each has to be waited for', () => {
    const game = duel('king of clubs', undefined, 5);
    let most = 0;
    for (let beat = 0; beat < 80; beat += 1) {
      game.state.character.spirit = 100;
      playTurn(game, 'cinder smash');
      combatRound(game);
      most = Math.max(most, stacks(game.state, 'burn'));
    }
    expect(most).toBeGreaterThanOrEqual(3);
  });

  it('heal through a tether only by what the foe had left', () => {
    const game = duel('king of hearts', undefined, 3, { aimed: { tethered: 1 } });
    game.state.mobs[AIMED]!.hp = 5;
    game.state.mobs[BESIDE]!.alive = false;
    const { current } = game.state.character.hp;
    for (let i = 0; i < 20 && game.state.mobs[AIMED]!.alive; i += 1) combatRound(game);
    expect(game.state.character.hp.current - current).toBeLessThan(5);
  });
});

describe('choosing an Aspect', () => {
  it('needs the card, the level and no fight, and can be changed', () => {
    const game = randomCharacter(4, 1);
    const says = (input: string) => {
      playTurn(game, input);
      return game.state.log.at(-1)!.text;
    };
    expect(says('aspect of the razor')).toContain('Slot the king of spades first');
    game.state.character.slots = ['king of spades'];
    expect(says('aspect razor')).toContain('level 5');
    game.state.character.level = 5;
    expect(says('aspect of nothing')).toContain('no Aspect');
    expect(says('choose aspect of the razor')).toContain('takes the Aspect of the Razor');
    expect(says('aspect north wind')).toContain('takes the Aspect of the North Wind');
    game.state.combat = true;
    expect(says('aspect razor')).toContain('middle of a fight');
  });
});

describe('together', () => {
  function pair(card: string, aspect: number) {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', ROOM.id);
    const bob = enter(realm, 'Bob', ROOM.id);
    ann.does('group bob');
    bob.does('accept');
    for (const { player } of [ann, bob]) {
      player.state.character.level = 5;
      player.state.character.hp = { current: 3000, max: 5000 };
    }
    Object.assign(ann.player.state.character, { slots: [card], locked: [card], aspects: { [card]: aspect } });
    const { mobs } = realm.toFile();
    for (const id of ROOM.mobs!) mobs[id]!.alive = id === AIMED;
    ann.does(`attack ${world.mobs[AIMED]!.shortName}`);
    expect(realm.fighting(bob.player)).toBe(true);
    const mob = () => realm.toFile().mobs[AIMED]!;
    mob().hp = 100_000;
    return { realm, ann, bob, mob };
  }

  it('takes part of a friend’s wounds through Soul Tether, but never the last point', () => {
    for (const [aspect, part] of [[0, 0.3], [1, 0.45]] as const) {
      const { realm, ann, bob } = pair('queen of hearts', aspect);
      ann.does('soul tether on bob');
      realm.beat();
      const { fight } = bob.player.state;
      expect(fight!.guarded).toMatchObject({ by: 'Ann', share: part });
      let spared = 0;
      for (let i = 0; i < 60 && !spared; i += 1) {
        fight!.guarded = { by: 'Ann', share: part, until: fight!.beat + 5 };
        fight!.ward = 0;
        // Should the foe turn on Ann, the swing misses: this is about what Ann takes for Bob.
        const own = ann.player.state.fight;
        if (own) own.dodge = true;
        ann.player.state.character.hp.current = 2;
        realm.beat();
        spared = Number(/Ann takes (\d+) of it for you/.exec(bob.said())?.[1] ?? 0);
      }
      expect(spared).toBeGreaterThan(0);
      expect(ann.said()).toContain('for Bob. You have 1 of 5000.');
      expect(ann.player.state.character.hp.current).toBeGreaterThan(0);
      expect(bob.said()).toContain('Ann can bear no more for you.');
    }
  });

  it('gives the group what the skill says', () => {
    const tether = pair('queen of hearts', 0);
    tether.ann.does('soul tether');
    tether.realm.beat();
    expect(tether.bob.said()).toContain('Ann gives you a Ward.');
    const lance = pair('king of hearts', 0);
    // The room's field says where its monsters stand, so here it is Ann who steps back.
    const { units } = lance.ann.player.state.battlefield!;
    units[PLAYER_UNIT]!.row = (units[AIMED]!.row + 3) % 6;
    lance.ann.does('sympathetic lance');
    lance.realm.beat();
    expect(lance.bob.said()).toMatch(/Ann gives you \d+ health/);
    const surge = pair('king of hearts', 0);
    surge.bob.player.state.character.hp.current = 100;
    surge.ann.does('tide surge');
    surge.realm.beat();
    expect(surge.bob.said()).toMatch(/Ann gives you \d+ health/);
  });

  it('lets a support skill help the friend it names', () => {
    const jack = pair('jack of hearts', 0);
    jack.ann.does('riptide ward on bob');
    jack.realm.beat();
    expect(jack.bob.said()).toContain('Ann gives you a Ward.');
    expect(jack.ann.said()).toContain('You give Bob a Ward.');

    const king = pair('king of hearts', 1);
    king.ann.does('tide surge bob');
    king.realm.beat();
    expect(king.bob.said()).toContain('a moment Bolstered');
    expect(king.ann.player.state.fight!.bolstered).toBe(0);

    const spade = pair('queen of diamonds', 1);
    spade.ann.does('obsidian sanctum');
    spade.realm.beat();
    expect(spade.ann.player.state.fight!.bolsterShare).toBe(1);
    // Other suits: all of it for the holder, and half for the group.
    expect(spade.bob.player.state.fight!.bolsterShare).toBe(0.5);
    const named = pair('queen of diamonds', 1);
    named.ann.does('obsidian sanctum on bob');
    expect(named.ann.said()).toContain('already reaches your whole group');

    const queen = pair('queen of hearts', 1);
    queen.ann.does('spring of grace on bob');
    for (let beat = 0; beat < 4; beat += 1) queen.realm.beat();
    expect(queen.bob.said().match(/Ann gives you \d+ health/g)).toHaveLength(3);
  });

  it('gives the jack of hearts a heal at level 1, for the worst hurt or the one named', () => {
    const worst = pair('jack of hearts', 0);
    worst.ann.player.state.character.level = 1;
    worst.bob.player.state.character.hp.current = 100;
    worst.ann.does('mending tide');
    worst.realm.beat();
    expect(worst.bob.said()).toMatch(/Ann gives you \d+ health/);
    expect(worst.ann.said()).toMatch(/You give Bob \d+ health/);

    const own = pair('jack of hearts', 0);
    own.bob.player.state.character.hp.current = 100;
    own.ann.does('mending tide on me');
    own.realm.beat();
    expect(own.ann.said()).toMatch(/Mending Tide heals you for \d+/);
    expect(own.bob.said()).not.toContain('Ann gives you');
  });

  it('lets hearts help others in full, and their holder at three quarters', () => {
    const surge = pair('king of hearts', 1);
    surge.ann.does('tide surge');
    surge.realm.beat();
    expect(surge.bob.said()).toContain('Ann gives you a moment Bolstered');
    const share = ({ player }: typeof surge.ann) => player.state.fight!.bolsterShare;
    expect([share(surge.ann), share(surge.bob)]).toEqual([0.75, 1]);

    const healed = (who: 'ann' | 'bob') => {
      const both = pair('jack of hearts', 0);
      both[who].player.state.character.hp.current = 100;
      both.ann.does('mending tide');
      both.realm.beat();
      return Number(/gives you (\d+) health/.exec(both[who].said())![1]);
    };
    expect(healed('ann')).toBeLessThan(healed('bob'));

    const spring = pair('queen of hearts', 1);
    spring.ann.does('spring of grace');
    for (let beat = 0; beat < 4; beat += 1) spring.realm.beat();
    expect(spring.bob.said().match(/Ann gives you \d+ health/g)).toHaveLength(3);
    expect(spring.ann.said()).toMatch(/Spring of Grace heals you for \d+/);
  });

  it('turns down a skill for foes, and anyone who is not there', () => {
    const { ann } = pair('jack of hearts', 0);
    ann.does('riptide ward on carl');
    expect(ann.said()).toContain('Nobody called carl is in your group here');
    const king = pair('king of spades', 0);
    king.ann.does('sever on bob');
    expect(king.ann.said()).toContain('does nothing for a friend');
  });

  it('burns a foe once a beat, and keeps its states when one of them leaves', () => {
    const { realm, ann, bob, mob } = pair('king of clubs', 0);
    mob().tags = { burn: { until: 1000, stacks: 5, blow: 100 } };
    realm.beat();
    const burned = [ann, bob].map((each) => each.said().split(' from burning').length - 1);
    expect(burned[0]! + burned[1]!).toBe(1);
    bob.player.state.locationId = 'temple';
    bob.does('look');
    expect(mob().tags?.burn).toBeDefined();
    ann.player.state.locationId = 'temple';
    realm.beat();
    expect(mob().tags).toBeUndefined();
  });
});

describe('the glossary', () => {
  it('has every state the cards name, and finds it in the text', () => {
    const texts = [
      ...ROYALS.flatMap((card) =>
        card.skills.flatMap((skill) => [skill.text, ...skill.upgrades, skill.evolution ?? '']),
      ),
      ...COMBINATIONS.flatMap(({ arcana }) => [arcana.aura, arcana.catalyst, arcana.finisher.text]),
    ];
    expect(new Set(GLOSSARY.map((term) => term.name)).size).toBe(GLOSSARY.length);
    const used = new Set(
      texts.flatMap((text) => withTerms(text).map((part) => (typeof part === 'string' ? '' : part.term.name))),
    );
    for (const text of texts) {
      const plain = withTerms(text).map((part) => (typeof part === 'string' ? part : '')).join('');
      expect(plain, text).not.toMatch(/[[\]]/);
      const whole = withTerms(text).map((part) => (typeof part === 'string' ? part : part.word)).join('');
      expect(whole).toBe(text.replace(/[[\]]/g, ''));
    }
    for (const name of ['Vengeance', 'Ward', 'Cleanse', 'Bolstered', 'Resonance', 'Shrouded']) {
      expect(used, name).toContain(name);
    }
  });
});

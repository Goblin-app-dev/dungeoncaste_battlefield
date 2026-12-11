import { describe, expect, it } from 'vitest';
import { ACTIVE_SKILLS, ROYAL_KITS } from '@/data/skills';
import { world } from '@/data/world';
import { canUseRoyalSkill, ensureBattlefield, getRoyalSkillSpec, PLAYER_UNIT } from '@/engine/battlefield';
import { inCombat, playerSpirit } from '@/engine/combat';
import { combatRound, playTurn, type Game } from '@/engine/game';
import { SKILL_REST, skillCost, skillWait, skillsReady } from '@/engine/royalFight';
import { ROYALS, ROYAL_IDS } from '@/models/royals';
import { randomCharacter } from './fixtures/roster';

/** Moves the foe `distance` squares off, where the skill can reach it. */
function spaceOut(state: Game['state'], mobId: string, distance: number): void {
  const battlefield = ensureBattlefield(world, state, 'west', mobId);
  const me = battlefield.units[PLAYER_UNIT];
  const foe = battlefield.units[mobId];
  if (!me || !foe) return;
  foe.col = Math.min(battlefield.cols - 1, me.col + distance);
  foe.row = me.row;
}

/** A fight with one foe in its own room, the others already gone. */
function facing(mobId: string, slots: string[], level: number, seed: number, distance = 1): Game {
  const game = randomCharacter(level, seed);
  const { state } = game;
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(mobId))!;
  state.locationId = room.id;
  for (const id of room.mobs!) if (id !== mobId) state.mobs[id]!.alive = false;
  state.character.slots = state.character.locked = slots;
  playTurn(game, `attack ${world.mobs[mobId]!.shortName}`);
  if (distance !== 1) spaceOut(state, mobId, distance);
  return game;
}

/** Share of fights won by someone who uses any skill as soon as it is ready. */
function wins(mobId: string, slots: string[], level = world.mobs[mobId]!.level, count = 500, aspects = {}): number {
  let won = 0;
  for (let seed = 1; seed <= count; seed += 1) {
    const game = facing(mobId, slots, level, seed);
    const { state } = game;
    state.character.aspects = aspects;
    for (let beat = 0; beat < 200 && inCombat(world, state); beat += 1) {
      const skill = [...skillsReady(state)]
        .reverse()
        .find(
          (each) =>
            skillWait(state, each) === 0 &&
            skillCost(state, each) <= playerSpirit(state) &&
            canUseRoyalSkill(state.battlefield, PLAYER_UNIT, each.name, state.combatTarget ?? mobId),
        );
      if (skill) playTurn(game, skill.name);
      combatRound(game);
    }
    if (!state.mobs[mobId]!.alive) won += 1;
  }
  return won / count;
}

describe('royal skills', () => {
  it('match the cards in the notes', () => {
    expect(Object.keys(ROYAL_KITS).sort()).toEqual([...ROYAL_IDS].sort());
    expect(new Set(ACTIVE_SKILLS.map((skill) => skill.name)).size).toBe(25);
    for (const card of ROYALS) {
      const kit = ROYAL_KITS[card.id]!;
      expect(card.skills.slice(1, 3).map(({ name, level }) => ({ name, level }))).toEqual(
        kit.skills.map(({ name, level }) => ({ name, level })),
      );
    }
  });

  it.each(ACTIVE_SKILLS.map((skill) => skill.name))('%s takes the beat, costs spirit and has to be readied', (name) => {
    const card = ROYAL_IDS.find((id) => [...ROYAL_KITS[id]!.skills, ROYAL_KITS[id]!.third].some((skill) => skill?.name === name))!;
    // A ranged skill needs a gap to strike across; the rest are used at arm's length.
    const distance = getRoyalSkillSpec(name)?.range === 'ranged' ? 2 : 1;
    const game = facing('queen-spider', [card], 5, 4, distance);
    const { state } = game;
    state.character.hp = { current: 500, max: 900 };
    state.mobs['queen-spider']!.hp = 5000;
    const skill = skillsReady(state).find((each) => each.name === name)!;
    playTurn(game, name.toLowerCase());
    const before = playerSpirit(state);
    const said = combatRound(game)!.entries.map((entry) => entry.text).join(' ');
    expect(said).toContain(`${name}!`);
    expect(playerSpirit(state)).toBeLessThan(before);
    expect(skillWait(state, skill)).toBe(Math.max(skill.wait, SKILL_REST));
  });

  it('need the card, the level and a fight, and leave nothing behind', () => {
    const game = facing('zombie', ['king of clubs'], 1, 2);
    const last = () => game.state.log.at(-1)!.text;
    playTurn(game, 'sever');
    expect(last()).toContain('slot and lock the card');
    playTurn(game, 'pyre detonation');
    expect(last()).toContain('level 5');
    playTurn(game, 'unslot king of clubs');
    expect(last()).toContain('middle of a fight');
    for (let i = 0; i < 200 && inCombat(world, game.state); i += 1) {
      playTurn(game, 'cinder smash');
      combatRound(game);
    }
    expect(game.state.fight).toBeUndefined();
    expect(Object.values(game.state.mobs).every((mob) => !mob.tags)).toBe(true);
    playTurn(game, 'cinder smash');
    expect(last()).toContain('for a fight');
  });

  it('are half offence, a quarter support and a quarter defence, and only hearts heal', () => {
    const of = (role: string) => ROYAL_IDS.filter((card) => ROYAL_KITS[card]!.role === role);
    expect([of('offence').length, of('support').length, of('defence').length]).toEqual([6, 3, 3]);
    for (const card of ROYAL_IDS.filter((id) => !id.endsWith('hearts'))) {
      const { passive, skills, aspects } = ROYAL_KITS[card]!;
      const text = [passive, ...skills.map((skill) => skill.does), ...aspects.flatMap((each) => each.does)].join(' ');
      expect(text.replace('cannot heal', ''), card).not.toMatch(/heal(?!th)/i);
    }
  });

  it('heals and logs clearly for every healing skill and tethered lifesteal', () => {
    // Mending Tide (jack of hearts)
    {
      const game = facing('queen-spider', ['jack of hearts'], 5, 4);
      game.state.character.hp = { current: 200, max: 900 };
      game.state.mobs['queen-spider']!.hp = 5000;
      playTurn(game, 'mending tide');
      const res = combatRound(game)!;
      const healEntry = res.entries.find((e) => e.tone === 'aid' && /Mending Tide heals you for \d+ HP/.test(e.text));
      expect(healEntry).toBeDefined();
      expect(game.state.character.hp.current).toBeGreaterThan(200);
    }

    // Sympathetic Lance (king of hearts)
    {
      const game = facing('queen-spider', ['king of hearts'], 5, 4, 2);
      game.state.character.hp = { current: 200, max: 900 };
      game.state.mobs['queen-spider']!.hp = 5000;
      playTurn(game, 'sympathetic lance');
      const res = combatRound(game)!;
      const skillEntry = res.entries.find((e) => e.tone === 'skill' && /Healed \+\d+ HP/.test(e.text));
      expect(skillEntry).toBeDefined();
      expect(game.state.character.hp.current).toBeGreaterThan(200);
    }

    // Spring of Grace (queen of hearts): lingering heal across 3 beats
    {
      const game = facing('queen-spider', ['queen of hearts'], 5, 4);
      game.state.character.hp = { current: 200, max: 900 };
      game.state.mobs['queen-spider']!.hp = 5000;
      playTurn(game, 'spring of grace');
      const cast = combatRound(game)!;
      expect(cast.entries.some((e) => e.text.includes('Healing spring (3 beats)'))).toBe(true);
      let healTicks = 0;
      for (let i = 0; i < 3; i += 1) {
        game.state.character.hp.current = 200;
        const tick = combatRound(game)!;
        if (tick.entries.some((e) => e.tone === 'aid' && /Spring of Grace heals you for \d+ HP/.test(e.text))) {
          healTicks += 1;
        }
      }
      expect(healTicks).toBe(3);
    }

    // Tethered lifesteal (king of hearts + Aspect of the Blood-Tide)
    {
      const game = facing('queen-spider', ['king of hearts'], 5, 4);
      game.state.character.aspects = { 'king of hearts': 1 };
      game.state.character.hp = { current: 200, max: 900 };
      game.state.mobs['queen-spider']!.hp = 5000;
      playTurn(game, 'tide surge');
      combatRound(game);
      let sawTetherHeal = false;
      for (let i = 0; i < 5; i += 1) {
        game.state.character.hp.current = 200;
        const tick = combatRound(game)!;
        if (tick.entries.some((e) => e.tone === 'aid' && /Tether heals you for \d+ HP/.test(e.text))) {
          sawTetherHeal = true;
          break;
        }
      }
      expect(sawTetherHeal).toBe(true);
    }
  });

  it('applies and logs buffs for every buffing skill', () => {
    const cases: { card: string; skill: string; pattern: RegExp; check: (game: Game) => void }[] = [
      {
        card: 'jack of hearts',
        skill: 'riptide ward',
        pattern: /Ward \+\d+/,
        check: (g) => expect(g.state.fight!.ward).toBeGreaterThanOrEqual(0),
      },
      {
        card: 'queen of hearts',
        skill: 'soul tether',
        pattern: /Ward \+\d+/,
        check: () => {},
      },
      {
        card: 'king of hearts',
        skill: 'tide surge',
        pattern: /Bolstered \(2 beats\)/,
        check: (g) => expect(g.state.fight!.bolstered).toBeGreaterThan(0),
      },
      {
        card: 'queen of diamonds',
        skill: 'obsidian sanctum',
        pattern: /Bolstered \(4 beats\)/,
        check: (g) => expect(g.state.fight!.bolstered).toBeGreaterThan(0),
      },
      {
        card: 'king of diamonds',
        skill: 'pinpoint spike',
        pattern: /Bolstered \(2 beats\)/,
        check: (g) => expect(g.state.fight!.bolstered).toBeGreaterThan(0),
      },
      {
        card: 'jack of clubs',
        skill: 'roar of defiance',
        pattern: /Bolstered \(3 beats\).*Vengeance \+2/,
        check: (g) => {
          expect(g.state.fight!.bolstered).toBeGreaterThan(0);
          expect(g.state.fight!.vengeance).toBeGreaterThanOrEqual(3);
        },
      },
      {
        card: 'jack of spades',
        skill: 'shadow lunge',
        pattern: /Shrouded/,
        check: () => {},
      },
      {
        card: 'jack of spades',
        skill: 'riposte',
        pattern: /Shrouded/,
        check: () => {},
      },
      {
        card: 'jack of hearts',
        skill: 'undertow',
        pattern: /Shrouded/,
        check: () => {},
      },
      {
        card: 'jack of diamonds',
        skill: 'brace impact',
        pattern: /Braced \(75% reflect\).*Vengeance \+1/,
        check: (g) => expect(g.state.fight!.vengeance).toBeGreaterThanOrEqual(1),
      },
      {
        card: 'king of clubs',
        skill: 'cinder smash',
        pattern: /Vengeance \+1/,
        check: (g) => expect(g.state.fight!.vengeance).toBeGreaterThanOrEqual(1),
      },
    ];

    for (const { card, skill, pattern, check } of cases) {
      const game = facing('queen-spider', [card], 5, 4);
      game.state.character.hp = { current: 200, max: 900 };
      game.state.mobs['queen-spider']!.hp = 5000;
      playTurn(game, skill);
      const res = combatRound(game)!;
      const skillLine = res.entries.find((e) => e.tone === 'skill');
      expect(skillLine, skill).toBeDefined();
      expect(skillLine!.text, skill).toMatch(pattern);
      check(game);
    }
  });

  it('help, without making a fight certain', { timeout: 600_000 }, () => {
    const rows = ROYAL_IDS.map((card) => {
      const row = { card, first: wins('zombie', [card]), boss: wins('queen-spider', [card]) };
      return row;
    });
    const bare = { first: wins('zombie', []), boss: wins('queen-spider', []) };
    const trio = wins('queen-spider', ['king of clubs', 'queen of hearts', 'jack of spades']);
    expect(trio).toBeLessThan(0.95);
    // The two strongest of the Aspects on a card by itself.
    for (const card of ['queen of clubs', 'queen of diamonds']) {
      expect(wins('queen-spider', [card], 5, 500, { [card]: 0 }), card).toBeLessThan(0.9);
    }
    for (const row of rows) {
      expect(row.first, row.card).toBeGreaterThan(bare.first);
      expect(row.boss, row.card).toBeGreaterThan(bare.boss);
      expect(row.first, row.card).toBeLessThan(0.85);
      expect(row.boss, row.card).toBeLessThan(0.85);
    }
  });
});

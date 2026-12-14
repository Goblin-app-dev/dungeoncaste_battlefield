/**
 * Eight characters from creation to the top level, fighting a foe of their own level each time.
 * node scripts/play.mjs tests/career.play.ts   (SEEDS=3 for three careers of each build)
 */
import { world } from '@/data/world';
import { ARTS, ART_IDS, type ArtId } from '@/data/combatSkills';
import { makeMob, miniatureOf } from '@/engine/foes';
import { playCard } from '@/engine/cards';
import { mobSkill, type MobSkillName } from '@/data/skills';
import { createGame, playTurn } from '@/engine/game';
import { learnArt, unlocksLeft } from '@/models/arts';
import { ATTRIBUTES, addItem, createCharacter, skillPointsLeft } from '@/models/character';
import { equipItem, gainXp } from '@/models/progression';
import { LEVEL_MOST, evenStats, statMost, statsLeft, type Stats } from '@/models/stats';
import { worthTo } from '@/models/rework';
import { royalOf, sameRank } from '@/models/royals';
import { EQUIP_SLOTS, wearTrouble } from '@/models/gear';
import { isGearUpgrade } from '@/components/InventoryPane';
import type { AttributeId, MobDefinition } from '@/models/types';
import { fight, without } from './fixtures/tactician';

for (const each of (process.env.WITHOUT ?? '').split(',')) if (each) without.add(each);

interface Build { name: string; stats: AttributeId[]; arts: ArtId[] }
const BUILDS: Build[] = [
  { name: 'Might', stats: ['might'], arts: ['kick', 'bash', 'cleave', 'sweep', 'parry', 'dodge'] },
  { name: 'Precision', stats: ['precision'], arts: ['pierce', 'cleave', 'boxing', 'trip', 'parry', 'dodge'] },
  { name: 'Agility', stats: ['agility'], arts: ['boxing', 'trip', 'pierce', 'dodge', 'parry', 'cleave'] },
  { name: 'Endurance', stats: ['endurance'], arts: ['bash', 'turtle', 'kick', 'cleave', 'parry', 'dodge'] },
  { name: 'Wits', stats: ['wits'], arts: ['boxing', 'cleave', 'pierce', 'bash', 'parry', 'dodge'] },
  { name: 'Resolve', stats: ['resolve'], arts: ['boxing', 'cleave', 'bash', 'pierce', 'parry', 'dodge'] },
  { name: 'Even', stats: [], arts: ['boxing', 'cleave', 'bash', 'pierce', 'parry', 'dodge'] },
  { name: 'Might+End', stats: ['might', 'endurance'], arts: ['kick', 'bash', 'turtle', 'sweep', 'cleave', 'parry'] },
];
const SEEDS = Number(process.env.SEEDS ?? 3);
const DRAUGHT = Object.values(world.items).find((item) => item.draught && !('spirit' in item.draught))!;
const SKILLED = Object.values(world.mobs).filter((mob) => mob.rank === 'normal' && mob.skills.length > 0 && !mob.dormant);

/** The foe for one fight: a real monster's skills and leanings, made at the player's level. */
function foeFor(level: number, turn: number): MobDefinition {
  const near = [...SKILLED].sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level)).slice(0, 8);
  const source = near[turn % near.length]!;
  return makeMob({ ...source, level, attributes: evenStats(level), skills: source.skills.map((skill) => skill.name as MobSkillName).filter((name) => mobSkill(name).power !== undefined), id: 'zombie' });
}

const bands = ['1-10', '11-20', '21-30', '31-40', '41-50'];
type Tally = { fights: number; wins: number; beats: number; left: number };
const blank = (): Tally => ({ fights: 0, wins: 0, beats: 0, left: 0 });
const results = new Map<string, Tally[]>();
const used = new Map<string, number>();
const faults = new Map<string, number>();
const room = Object.values(world.locations).find((place) => place.mobs?.includes('zombie'))!;

for (const build of BUILDS) {
  const tallies = bands.map(blank);
  results.set(build.name, tallies);
  for (let seed = 1; seed <= SEEDS; seed += 1) {
    const first = createGame({ seed, startAt: 'graveyard-road' });
    const { inventory, equipment } = first.state.character;
    const character = { ...createCharacter({ attributes: evenStats(1) }), inventory, equipment };
    let cards: string[] = [];
    let dressed = 0;
    for (let turn = 0; character.level < LEVEL_MOST && turn < 3000; turn += 1) {
      const { level } = character;
      // Spend what the level brought: the chosen stat first, then the others in turn.
      for (const id of [...build.stats, ...ATTRIBUTES]) {
        const spare = statsLeft(character.attributes, level, character.traded);
        const room_ = statMost(level) - character.attributes[id];
        const give = Math.min(spare, room_, build.stats.includes(id) ? room_ : 1);
        if (give > 0) (character.attributes as Stats)[id] += give;
      }
      if (skillPointsLeft(character) > 0) character.training = { ...character.training, stealth: (character.training?.stealth ?? 0) + 1 };
      for (let left = unlocksLeft(character); left > 0; left -= 1) {
        const next = [...build.arts].sort((a, b) => (character.arts?.[a] ?? 0) - (character.arts?.[b] ?? 0)).find((id) => learnArt(character, id));
        if (!next) break;
      }
      const game = createGame({ seed: seed * 100_000 + turn, startAt: 'graveyard-road' });
      const { state } = game;
      state.character = character;
      state.heldCards = cards;
      for (const card of [...cards]) {
        if (!royalOf(card)) {
          state.heldCards = state.heldCards.filter((each) => each !== card);
          playCard(game.world, state, card);
        } else if (!sameRank(character.slots ?? [], card)) {
          playTurn(game, `use ${card}`);
          playTurn(game, `lock ${card}`);
        }
      }
      if (level > dressed) {
        dressed = level;
        // Each level: the best shop or found piece near it for every place, and whatever dropped that reads better.
        for (const slot of EQUIP_SLOTS) {
          if (slot === 'ring2' || slot === 'ranged') continue;
          const item = Object.values(game.world.items)
            .filter((each) => each.slot === slot && each.rangeType !== 'missile' && each.source !== 'starter' && (each.level ?? 1) <= level - 1)
            .sort((a, b) => (b.level ?? 1) - (a.level ?? 1) || (b.damage?.[1] ?? 0) - (a.damage?.[1] ?? 0))
            // A fighter takes the hardest-hitting weapon of the newest few; other places vary.
            .slice(0, 6)
            .sort((a, b) => (slot === 'weapon' ? (b.damage?.[0] ?? 0) + (b.damage?.[1] ?? 0) - (a.damage?.[0] ?? 0) - (a.damage?.[1] ?? 0) : 0))[slot === 'weapon' ? 0 : turn % 2];
          // The starting bow is long left behind: kept, it would be drawn at every gap.
          character.equipment.ranged = null;
          delete character.readied;
          if (item && (slot === 'weapon' || (turn + slot.length) % 5 < 3) && !wearTrouble(character, item)) {
            addItem(character, item.id);
            equipItem(game.world, character, item);
          }
        }
        for (const { itemId } of [...character.inventory]) {
          const item = game.world.items[itemId];
          if (item?.slot && itemId.startsWith('gen:') && isGearUpgrade(game.world, state, item)) equipItem(game.world, character, item);
        }
      }
      character.inventory = character.inventory.filter((entry) => entry.itemId !== DRAUGHT.id);
      addItem(character, DRAUGHT.id, 2);
      character.hp.current = character.hp.max;
      delete character.spirit;

      const foe = foeFor(level, turn);
      game.world = { ...game.world, mobs: { ...game.world.mobs, zombie: foe } };
      state.locationId = room.id;
      for (const id of room.mobs!) if (id !== 'zombie') state.mobs[id]!.alive = false;
      state.mobs.zombie!.hp = foe.hp;
      const band = tallies[Math.min(4, Math.floor((level - 1) / 10))]!;
      try {
        playTurn(game, `attack ${foe.shortName}`);
        const done = fight(game, build.arts, undefined, process.env.PLAIN === '1');
        if (!Number.isFinite(character.hp.current) || !Number.isFinite(character.hp.max)) faults.set(`hp ${character.hp.current}/${character.hp.max} after ${done.used.slice(-6).join(',')} L${level} ${build.name} seed ${seed} turn ${turn} vs ${foe.skills.map((k) => k.name)}`, 1);
        band.beats += done.beats;
        for (const word of done.used) used.set(word, (used.get(word) ?? 0) + 1);
      } catch (error) {
        const text = (error as Error).message;
        faults.set(text, (faults.get(text) ?? 0) + 1);
      }
      band.fights += 1;
      cards = state.heldCards ?? [];
      if (!state.mobs.zombie!.alive) {
        band.wins += 1;
        band.left += Math.max(0, character.hp.current / character.hp.max);
        gainXp(game.world, character, worthTo(character, { ...miniatureOf(foe).miniature! }));
      }
    }
    if (character.level < LEVEL_MOST) faults.set(`${build.name} stopped at level ${character.level}`, 1);
  }
  const all = tallies.reduce((sum, t) => ({ fights: sum.fights + t.fights, wins: sum.wins + t.wins, beats: sum.beats + t.beats, left: sum.left + t.left }), blank());
  const show = (t: Tally) => `${Math.round((100 * t.wins) / Math.max(1, t.fights))}%`;
  console.log(
    `${build.name.padEnd(10)} ${tallies.map((t, i) => `${bands[i]} ${show(t)}`).join(' | ')} | all ${show(all)} of ${all.fights} fights, ` +
      `${(all.beats / all.fights).toFixed(1)} beats, ${Math.round((100 * all.left) / Math.max(1, all.wins))}% hp left`,
  );
}
const total = [...used.values()].reduce((a, b) => a + b, 0);
console.log('USED', [...used].sort((a, b) => b[1] - a[1]).map(([name, n]) => `${name} ${Math.round((1000 * n) / total) / 10}%`).join(', '));
console.log('NEVER', ART_IDS.filter((id) => !used.has(ARTS[id].name.toLowerCase())).join(', '));
console.log('FAULTS', faults.size, [...faults].slice(0, 10));

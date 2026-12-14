/** Plays several characters to level 12 and reports what happens. Run with vite-node. */
import { Realm } from '../server/realm';
import { inCombat } from '@/engine/combat';
import { combatNumbers } from '@/engine/gearStats';
import { rarityOf } from '@/engine/gearGen';
import { ARTS, type ArtId } from '@/data/combatSkills';
import { artBlock } from '@/engine/artFight';
import { genId } from '@/engine/gearGen';
import { addItem } from '@/models/character';
import { enter } from './fixtures/realm';
import { stepPlayerTowardTarget } from './fixtures/grid';
import { tuesdayWorld as world, yard } from './fixtures/tuesday';

const BUILDS: { name: string; stats: string[]; skills: string[]; arts: ArtId[] }[] = [
  { name: 'Ada', stats: ['might', 'endurance'], skills: ['athletics', 'firstaid'], arts: ['kick', 'bash', 'turtle', 'sweep', 'taunt'] },
  { name: 'Bex', stats: ['agility', 'precision'], skills: ['stealth', 'tracking'], arts: ['boxing', 'trip', 'dodge', 'parry', 'dualWield'] },
  { name: 'Cyn', stats: ['precision', 'wits'], skills: ['lore', 'haggling'], arts: ['pierce', 'cleave', 'push', 'kick'] },
  { name: 'Dov', stats: ['resolve', 'might'], skills: ['meditation', 'firstaid'], arts: ['bash', 'kick', 'taunt', 'sweep'] },
];
const faults = new Map<string, number>();
const fault = (text: string) => faults.set(text, (faults.get(text) ?? 0) + 1);
const BAD = /undefined|NaN|\[object|Infinity|null/;

const realm = new Realm(world);
for (const build of BUILDS) {
  const me = enter(realm, build.name, yard(1));
  const state = () => me.player.state;
  const seen = new Set<string>();
  const look = () => {
    for (const entry of state().log) {
      if (seen.has(String(entry.id))) continue;
      seen.add(String(entry.id));
      if (BAD.test(entry.text)) fault(`bad words: ${entry.text.slice(0, 120)}`);
    }
    const c = state().character;
    for (const [what, value] of Object.entries({ hp: c.hp.current, max: c.hp.max, spirit: c.spirit ?? 0, xp: c.xp })) {
      if (!Number.isFinite(value)) fault(`${build.name}: ${what} is ${value}`);
    }
  };
  const does = (input: string) => {
    try {
      me.does(input);
    } catch (error) {
      fault(`threw on "${input}": ${(error as Error).message}`);
    }
    look();
  };
  const used = new Map<string, number>();
  const tried = new Set<string>();
  let fights = 0;
  let dressed = 0;
  let beats = 0;
  let deaths = 0;
  let found = { common: 0, rare: 0, legendary: 0 };
  const counted = new Set<string>();

  for (let guard = 0; state().character.level < 12 && guard < 1500; guard += 1) {
    const c = state().character;
    if (guard % 50 === 0) console.log(`  ${build.name} guard ${guard} level ${c.level} xp ${c.xp} carrying ${c.inventory.length}`);
    for (const stat of build.stats) does(`train ${stat} 1`);
    for (const skill of build.skills) does(`train ${skill} 1`);
    for (const art of build.arts) does(`learn ${ARTS[art].name.toLowerCase()}`);
    for (const card of [...(state().heldCards ?? [])]) does(`use ${card}`);
    // Each new level brings a few drops of that level's generated gear to try.
    if (c.level > dressed) {
      dressed = c.level;
      for (let n = 0; n < 12; n += 1) {
        const id = genId(c.level, n * 97 + build.name.charCodeAt(0) * 1000 + c.level);
        if (world.items[id]) addItem(c, id);
      }
    }

    // Wear what is better; taking it off again must put every number back.
    for (const { itemId } of [...c.inventory]) {
      const item = world.items[itemId]!;
      if (itemId.startsWith('gen:') && !counted.has(itemId)) {
        counted.add(itemId);
        found[rarityOf(item)] += 1;
      }
      if (!item.slot || tried.has(itemId) || (item.level ?? 1) > c.level) continue;
      tried.add(itemId);
      // With shared names the best copy goes on; putting on and off is tested exactly in gear-gen.test.
      const worn = () => Object.values(c.equipment).map((id) => id && world.items[id]!.name);
      does(`wear ${item.name.toLowerCase()}`);
      if (!worn().includes(item.name) && !/locked|cannot|two hands|both hands|level|already|suit/i.test(me.last())) fault(`could not wear ${item.name}: ${me.last()}`);
    }

    const room = yard(Math.max(1, Math.min(12, c.level - 1)));
    state().locationId = room;
    if (c.hp.current < c.hp.max * 0.8) {
      if (build.skills.includes('firstaid')) does('bandage');
      for (let rest = 0; rest < 60 && c.hp.current < c.hp.max; rest += 1) realm.worldBeat(false);
      c.hp.current = Math.max(c.hp.current, Math.round(c.hp.max * 0.8));
      if (build.skills.includes('meditation')) does('meditate');
    }
    const kind = world.locations[room]!.mobs!;
    const target = kind[guard % kind.length]!;
    realm['mobs'][target] = { hp: world.mobs[target]!.hp, alive: true };
    for (const id of world.locations[room]!.mobs!) if (id !== target) realm['mobs'][id]!.alive = false;
    c.hp.current = c.hp.max;
    const wasDead = state().tally.deaths ?? 0;
    does(`attack ${world.mobs[target]!.shortName}`);
    fights += 1;
    for (let turn = 0; turn < 120 && inCombat(world, state()); turn += 1, beats += 1) {
      stepPlayerTowardTarget(world, state());
      const ready = build.arts.filter((id) => c.arts?.[id] && !('passive' in ARTS[id]) && !artBlock(world, state(), id));
      const art = ready[turn % Math.max(1, ready.length)];
      if (art) {
        does(ARTS[art].name.toLowerCase());
        used.set(art, (used.get(art) ?? 0) + 1);
      }
      try {
        realm.combatBeat();
      } catch (error) {
        fault(`beat threw: ${(error as Error).message}`);
        break;
      }
      look();
    }
    if (inCombat(world, state())) fault(`${build.name}: a fight at level ${c.level} never ended (${target})`);
    deaths += (state().tally.deaths ?? 0) - wasDead;
    does('take all');
    state().locationId = 'temple-altar';
    does('offer all miniature');
    if (guard < 2 && BUILDS.indexOf(build) === 0) console.log('  offer says: ' + me.last());
  }

  const c = state().character;
  const numbers = combatNumbers(world, state());
  console.log(
    `${build.name}: level ${c.level}, ${fights} fights, ${deaths} deaths, ${(beats / Math.max(1, fights)).toFixed(1)} beats a fight, hp ${c.hp.max}, ` +
      `numbers ${JSON.stringify(numbers)}\n  arts ${JSON.stringify(c.arts)} used ${JSON.stringify(Object.fromEntries(used))}\n  stats ${JSON.stringify(c.attributes)} training ${JSON.stringify(c.training)}\n  generated gear found ${JSON.stringify(found)}`,
  );
}
console.log('FAULTS', faults.size);
for (const [text, times] of [...faults].slice(0, 60)) console.log(`${times}x ${text}`);
process.exit(0);

/** Uses every combat skill at every rank and every card skill once, and prints what each did. */
import { Realm } from '../server/realm';
import { ARTS, ART_IDS } from '@/data/combatSkills';
import { ROYAL_KITS } from '@/data/skills';
import { gainXp, xpForLevel } from '@/models/progression';
import { addItem } from '@/models/character';
import { maxSpirit } from '@/models/rework';
import { damageType } from '@/engine/artFight';
import { enter } from './fixtures/realm';
import { stepPlayerTowardTarget } from './fixtures/grid';
import { tuesdayWorld as world, yard } from './fixtures/tuesday';

const find = (test: (item: (typeof world.items)[string]) => boolean) => Object.values(world.items).find((item) => !item.id.startsWith('gen:') && test(item))!;
const blade = find((i) => i.slot === 'weapon' && damageType(i) === 'slashing' && i.source !== 'starter' && !i.rangeType);
const point = find((i) => i.slot === 'weapon' && damageType(i) === 'piercing' && !i.rangeType);
const shield = find((i) => i.slot === 'shield');

function fight(seed: number, set: (c: Realm extends never ? never : any) => void) {
  const realm = new Realm(world);
  const me = enter(realm, 'Tess', yard(5));
  me.player.state.seed = seed;
  const c = me.player.state.character;
  gainXp(world, c, xpForLevel(12));
  set(c);
  c.hp.current = c.hp.max = 500;
  c.spirit = maxSpirit(c);
  const [first, ...rest] = world.locations[yard(5)]!.mobs!;
  for (const id of rest) realm['mobs'][id]!.alive = false;
  realm['mobs'][first!]!.hp = 5000;
  me.does('attack zombie');
  for (let i = 0; i < 6; i += 1) {
    stepPlayerTowardTarget(world, me.player.state);
    realm.combatBeat();
    c.hp.current = c.hp.max - 100;
  }
  c.spirit = maxSpirit(c);
  stepPlayerTowardTarget(world, me.player.state);
  return { realm, me, c };
}

function use(name: string, set: (c: any) => void) {
  const out: string[] = [];
  const { realm, me, c } = fight(5, set);
  const mark = me.player.state.log.length;
  const before = c.spirit!;
  try {
    me.does(name.toLowerCase());
    realm.combatBeat();
  } catch (error) {
    out.push(`THREW ${(error as Error).message}`);
  }
  const lines = me.player.state.log.slice(mark).map((e) => e.text).filter((t) => !/^a Tuesday|^The zombie (turns|comes)/.test(t));
  return `${out.join(' ')}[spirit -${before - (c.spirit ?? 0)}] ${lines.join(' | ')}`.slice(0, 330);
}

for (const id of ART_IDS) {
  const art = ARTS[id];
  if ('passive' in art) continue;
  for (const rank of [1, 2, 3]) {
    console.log(`ART ${art.name} ${rank}: ` + use(art.name, (c) => {
      c.arts = { [id]: rank };
      const needs = (art as { needs?: { damageType?: string; shield?: boolean } }).needs;
      const weapon = needs?.damageType === 'piercing' ? point : blade;
      for (const item of [weapon, shield]) addItem(c, item.id);
      c.equipment.weapon = weapon.id;
      c.equipment.shield = shield.id;
    }));
  }
}
for (const [card, kit] of Object.entries(ROYAL_KITS)) {
  for (const skill of kit.skills) {
    console.log(`CARD ${card} ${skill.name}: ` + use(skill.name, (c) => {
      c.slots = [card];
      c.locked = [card];
      addItem(c, blade.id);
      c.equipment.weapon = blade.id;
    }));
  }
}

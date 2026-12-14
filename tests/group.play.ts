/** Three players talk, group, fight together and use their non-combat skills. */
import { Realm } from '../server/realm';
import { inCombat } from '@/engine/combat';
import { gainXp, xpForLevel } from '@/models/progression';
import { enter } from './fixtures/realm';
import { stepPlayerTowardTarget } from './fixtures/grid';
import { tuesdayWorld as world, yard } from './fixtures/tuesday';

const realm = new Realm(world);
const [ann, bob, cat] = ['Ann', 'Bob', 'Cat'].map((name) => enter(realm, name, yard(3)));
for (const each of [ann!, bob!, cat!]) {
  const c = each.player.state.character;
  gainXp(world, c, xpForLevel(8));
  c.hp.current = c.hp.max;
}
const show = (label: string, who: typeof ann, input: string) => {
  const marks = [ann!, bob!, cat!].map((each) => each.player.state.log.length);
  who!.does(input);
  realm.flush();
  console.log(`> ${label}: ${input}`);
  [ann!, bob!, cat!].forEach((each, i) => {
    const lines = each.player.state.log.slice(marks[i]).map((e) => e.text).join(' | ');
    if (lines) console.log(`    ${each.player.name}: ${lines.slice(0, 220)}`);
  });
};
for (const line of ['say hello all', "'quoted hello", 'emote waves', 'gossip anyone about', 'tell bob psst', 'whisper cat quietly', 'tell nobody hi', 'say', 'who']) show('Ann', ann, line);
for (const line of ['reply got it', 'r again']) show('Bob', bob, line);
for (const line of ['group invite bob', 'group invite cat']) show('Ann', ann, line);
show('Bob', bob, 'accept');
show('Cat', cat, 'accept');
for (const line of ['gtell stay close', 'group']) show('Ann', ann, line);
show('Bob', bob, 'follow ann');
show('Ann', ann, 'south');
show('Ann', ann, 'north');
show('Ann', ann, 'assist');
show('Ann', ann, 'attack zombie');
show('Bob', bob, 'assist ann');
show('Cat', cat, 'attack zombie');
let beats = 0;
for (; beats < 60 && [ann!, bob!, cat!].some((each) => inCombat(world, each.player.state)); beats += 1) {
  for (const each of [ann!, bob!, cat!]) stepPlayerTowardTarget(world, each.player.state);
  realm.combatBeat();
}
console.log('beats', beats);
for (const each of [ann!, bob!, cat!]) console.log(each.player.name, each.player.state.character.hp, each.player.state.character.inventory.filter((e) => /mini|coins/.test(e.itemId)).map((e) => `${e.itemId}x${e.qty}`).join(' '));
for (const line of ['split 3', 'give coins bob', 'give 1 coins cat', 'take all', 'rescue bob', 'stealth', 'tracks', 'bandage', 'meditate', 'score', 'where', 'group leader bob']) show('Ann', ann, line);
for (const line of ['group kick cat', 'group disband', 'gtell anyone']) show('Bob', bob, line);

/** How the leaning builds fare against a plain foe of their level. node scripts/play.mjs tests/might.play.ts */
import { world } from '@/data/world';
import { makeMob } from '@/engine/foes';
import { playTurn } from '@/engine/game';
import { addItem } from '@/models/character';
import { evenStats } from '@/models/stats';
import type { ArtId } from '@/data/combatSkills';
import type { AttributeId } from '@/models/types';
import { fightOut, type Style } from './fixtures/routine';
import { leaning, randomCharacter } from './fixtures/roster';

const KIT: ArtId[] = ['bash', 'parry', 'dodge', 'cleave', 'pierce', 'kick'];
const FIGHTS = Number(process.env.FIGHTS ?? 300);
const DRAUGHT = Object.values(world.items).find((item) => item.draught && !('spirit' in item.draught))!;

function trial(level: number, lean: AttributeId | undefined, style: Style) {
  const foe = makeMob({ ...world.mobs.zombie!, level, attributes: evenStats(level), skills: ['Dead Weight'] });
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(foe.id))!;
  let wins = 0;
  let beats = 0;
  let left = 0;
  for (let seed = 1; seed <= FIGHTS; seed += 1) {
    const game = randomCharacter(level, seed, leaning(level, lean));
    game.world = { ...game.world, mobs: { ...game.world.mobs, [foe.id]: foe } };
    const { state } = game;
    const rank = level >= 10 ? 3 : level >= 5 ? 2 : 1;
    state.character.arts = Object.fromEntries(KIT.map((id) => [id, rank]));
    addItem(state.character, DRAUGHT.id, 2);
    state.locationId = room.id;
    for (const id of room.mobs!) if (id !== foe.id) state.mobs[id]!.alive = false;
    state.mobs[foe.id]!.hp = foe.hp;
    playTurn(game, `attack ${foe.shortName}`);
    beats += fightOut(game, KIT, style);
    if (state.mobs[foe.id]!.alive) continue;
    wins += 1;
    left += Math.max(0, state.character.hp.current / state.character.hp.max);
  }
  return `${Math.round((100 * wins) / FIGHTS)}% (${(beats / FIGHTS).toFixed(1)} beats, ${Math.round((100 * left) / Math.max(1, wins))}% hp left)`;
}

console.log(`${FIGHTS} fights each, draught: ${DRAUGHT.name}`);
for (const level of [3, 6, 12, 20]) {
  for (const lean of [undefined, 'might', 'precision', 'agility', 'endurance', 'resolve'] as const) {
    const row = (['plain', 'careless', 'careful'] as const).map((style) => `${style} ${trial(level, lean, style)}`);
    console.log(`L${level} ${(lean ?? 'even').padEnd(9)} ${row.join(' | ')}`);
  }
}

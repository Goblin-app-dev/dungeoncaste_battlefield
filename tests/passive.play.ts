/** What each rank of Parry and Dodge adds to plain attacks. node scripts/play.mjs tests/passive.play.ts */
import { world } from '@/data/world';
import { makeMob } from '@/engine/foes';
import { playTurn } from '@/engine/game';
import { evenStats } from '@/models/stats';
import type { AttributeId } from '@/models/types';
import { fightOut } from './fixtures/routine';
import { leaning, randomCharacter } from './fixtures/roster';

const FIGHTS = Number(process.env.FIGHTS ?? 1500);

function wins(level: number, lean: AttributeId | undefined, arts: Record<string, number>) {
  const foe = makeMob({ ...world.mobs.zombie!, level, attributes: evenStats(level), skills: ['Dead Weight'] });
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(foe.id))!;
  let won = 0;
  for (let seed = 1; seed <= FIGHTS; seed += 1) {
    const game = randomCharacter(level, seed, leaning(level, lean));
    game.world = { ...game.world, mobs: { ...game.world.mobs, [foe.id]: foe } };
    const { state } = game;
    state.character.arts = arts;
    state.locationId = room.id;
    for (const id of room.mobs!) if (id !== foe.id) state.mobs[id]!.alive = false;
    state.mobs[foe.id]!.hp = foe.hp;
    playTurn(game, `attack ${foe.shortName}`);
    fightOut(game, [], 'plain');
    if (!state.mobs[foe.id]!.alive) won += 1;
  }
  return Math.round((1000 * won) / FIGHTS) / 10;
}

for (const level of [12, 40]) {
  for (const lean of [undefined, 'agility'] as const) {
    const base = wins(level, lean, {});
    const gain = (arts: Record<string, number>) => `+${(wins(level, lean, arts) - base).toFixed(1)}`;
    console.log(
      `L${level} ${(lean ?? 'even').padEnd(8)} none ${base} | dodge ${[1, 2, 3].map((dodge) => gain({ dodge })).join(' ')} | ` +
        `parry ${[1, 2, 3].map((parry) => gain({ parry })).join(' ')} | both at 3 ${gain({ dodge: 3, parry: 3 })}`,
    );
  }
}

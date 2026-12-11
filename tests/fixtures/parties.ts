import { world } from '@/data/world';
import { Realm } from '../../server/realm';
import { enter } from './realm';
import { randomCharacter } from './roster';

const NAMES = ['Ann', 'Bob', 'Cat', 'Dan', 'Eve', 'Fay'];

/**
 * Fights a monster with parties of random characters of its level, on the real
 * server. Nobody heals or runs, so this is the odds before anyone is clever.
 */
export function partyTrial(mobId: string, size: number, count = 300, level = world.mobs[mobId]!.level) {
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(mobId))!;
  let wins = 0;
  let beats = 0;
  let fallen = 0;
  for (let seed = 1; seed <= count; seed += 1) {
    const realm = new Realm();
    const { mobs } = realm.toFile();
    for (const id of room.mobs!) mobs[id]!.alive = id === mobId;
    mobs[mobId]!.dormant = false;
    const party = NAMES.slice(0, size).map((name, index) => {
      const each = enter(realm, name);
      const { state } = randomCharacter(level, seed * 10 + index);
      Object.assign(each.player.state, {
        character: { ...state.character, name },
        seed: state.seed,
        draws: state.draws,
        locationId: room.id,
      });
      return each;
    });
    for (const each of party) each.does(`attack ${world.mobs[mobId]!.shortName}`);
    while (mobs[mobId]!.alive && party.some((each) => realm.fighting(each.player))) {
      realm.beat();
      beats += 1;
    }
    if (mobs[mobId]!.alive) continue;
    wins += 1;
    fallen += party.filter((each) => each.player.state.tally.deaths).length;
  }
  return { wins: wins / count, beats: beats / count, fallen: wins > 0 ? fallen / wins : 0 };
}

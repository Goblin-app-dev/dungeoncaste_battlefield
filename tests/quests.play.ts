/**
 * Plays every quest up to a level by typing, as a strong character: kills what each stage names, examines what it
 * names, then claims at the temple altar, and reports any quest that is not paid. A quest that needs another is
 * played after it, in the same life. MAX_LEVEL sets the highest quest level (default 11).
 *
 *   node scripts/play.mjs tests/quests.play.ts
 */
import { quests, type Quest } from '@/data/quests';
import { inCombat } from '@/engine/combat';
import { kindOf } from '@/engine/foes';
import { beat, createGame, playTurn, type Game } from '@/engine/game';
import { stepPlayerTowardTarget } from './fixtures/grid';

const MAX = Number(process.env.MAX_LEVEL ?? 11);

function play(game: Game, quest: Quest, problems: string[]): string {
  const { state, world } = game;
  const c = state.character;
  const strong = () => {
    const level = Math.min(50, quest.level + 8);
    c.level = Math.max(c.level, level);
    for (const stat of Object.keys(c.attributes) as (keyof typeof c.attributes)[]) c.attributes[stat] = 12 + level;
    c.hp = { current: 80 + level * 15, max: 80 + level * 15 };
  };
  const type = (words: string) => {
    const before = state.log.length;
    playTurn(game, words);
    for (let n = 0; n < 800 && (inCombat(world, state) || state.resting); n += 1) {
      stepPlayerTowardTarget(world, state);
      beat(game);
    }
    return state.log.slice(before).map((entry) => entry.text).join(' / ');
  };
  const kills = (kind: string) => state.tally[`kill:${kind}`] ?? 0;
  /** Kills up to `times` of a kind, bringing back the dead between rounds as a respawn would. */
  const hunt = (kind: string, times = 1) => {
    const start = kills(kind);
    for (let round = 0; round < 12 && kills(kind) - start < times; round += 1) {
      for (const place of Object.values(world.locations)) {
        for (const id of place.mobs ?? []) {
          if (kindOf(id) !== kind || kills(kind) - start >= times) continue;
          if (state.mobs[id] && !state.mobs[id]!.alive) delete (state.mobs as Record<string, unknown>)[id];
          strong();
          state.locationId = place.id;
          type(`attack ${world.mobs[id]!.shortName}`);
        }
      }
    }
    if (kills(kind) === start) problems.push(`${kind} never died`);
  };
  for (const stage of quest.stages) {
    for (const kind of stage.kill ?? []) if (!kills(kind)) hunt(kind);
    if (stage.points) {
      const worth = Object.entries(stage.points.worth).sort((a, b) => b[1] - a[1]);
      const have = () => worth.reduce((sum, [kind, each]) => sum + each * kills(kind), 0);
      for (let pass = 0; pass < 6 && have() < stage.points.need; pass += 1) for (const [kind] of worth) if (have() < stage.points.need) hunt(kind, 2);
    }
    for (const id of stage.seen ?? []) {
      const place = Object.values(world.locations).find((each) => each.objects.includes(id) || (each.mobs ?? []).includes(id));
      if (!place) { problems.push(`${id} is in no room`); continue; }
      strong();
      state.locationId = place.id;
      const thing = world.objects[id] ?? world.mobs[id];
      const said = type(`examine ${thing?.keywords?.[0] ?? thing?.name}`);
      if (!state.tally[`seen:${id}`]) problems.push(`examining ${id} did not count: ${said.slice(0, 120)}`);
    }
  }
  strong();
  state.locationId = 'temple-altar';
  return type('claim');
}

let failed = 0;
for (const quest of quests.filter((each) => each.level <= MAX)) {
  const game = createGame({ seed: 11 });
  const problems: string[] = [];
  const first = quest.after ? quests.find((each) => each.id === quest.after) : undefined;
  if (first) play(game, first, problems);
  const said = play(game, quest, problems);
  const paid = game.state.character.questsDone?.includes(quest.id);
  if (!paid) failed += 1;
  console.log(`${paid ? 'paid  ' : 'UNPAID'} ${quest.id} (level ${quest.level})${paid ? '' : ` | ${said.slice(0, 200)}`}`);
  for (const problem of new Set(problems)) console.log(`       ${problem}`);
}
console.log(failed ? `${failed} quests could not be finished.` : 'Every quest was finished and paid.');

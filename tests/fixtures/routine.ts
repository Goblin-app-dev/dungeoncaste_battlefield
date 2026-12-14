/**
 * How a sensible player fights, one beat at a time: move into reach, drink when nearly down, and
 * otherwise hit with whatever pays best for the build. Trials in might.play.ts showed that
 * guarding loses more fights than it saves, and Parry and Dodge now work by themselves.
 */
import { ARTS, type ArtId } from '@/data/combatSkills';
import { artBlock, tierOf } from '@/engine/artFight';
import { bestHealingDraught, inCombat, playerSpirit } from '@/engine/combat';
import { combatRound, playTurn, type Game } from '@/engine/game';
import { stepPlayerTowardTarget } from './grid';

/** Best first, by the stat the build leans on. */
const BLOWS: Record<string, ArtId[]> = {
  might: ['kick', 'cleave', 'pierce'],
  agility: ['boxing', 'pierce', 'cleave', 'kick'],
  precision: ['boxing', 'cleave', 'pierce'],
  other: ['boxing', 'cleave', 'pierce', 'kick'],
};

/** What to type this beat, or nothing for a plain blow. */
export function choose(game: Game): string | undefined {
  const { state, world } = game;
  const { character } = state;
  const hurt = character.hp.current / character.hp.max;
  const spirit = playerSpirit(state);
  if (hurt < 0.4) {
    const draught = bestHealingDraught(world, state);
    if (draught) return `drink ${draught.name.toLowerCase()}`;
  }
  const { might, agility, precision, endurance, wits, resolve } = character.attributes;
  const top = Math.max(might, agility, precision, endurance, wits, resolve);
  const lean = might === top ? 'might' : agility === top ? 'agility' : precision === top ? 'precision' : 'other';
  // Bash pays for its beat once it has ranks behind it, for the strong.
  const order: ArtId[] = lean === 'might' && (character.arts?.bash ?? 0) >= 3 ? ['kick', 'bash', ...BLOWS.might!] : [...BLOWS[lean]!];
  const best = order.find((id) => character.arts?.[id] && !artBlock(world, state, id) && spirit - tierOf(state, id)!.spirit >= 0);
  return best && ARTS[best].name.toLowerCase();
}

export type Style = 'plain' | 'careless' | 'careful';

/** Fights whatever has been attacked to the end. Returns the beats it took. */
export function fightOut(game: Game, arts: ArtId[], style: Style): number {
  const { state, world } = game;
  let beats = 0;
  for (; inCombat(world, state) && beats < 200; beats += 1) {
    stepPlayerTowardTarget(world, state);
    if (style === 'careful') {
      const words = choose(game);
      if (words) playTurn(game, words);
    } else if (style === 'careless') {
      // The old bot: whatever is next in its list and ready.
      const ready = arts.filter((id) => !artBlock(world, state, id));
      const next = ready[beats % Math.max(1, ready.length)];
      if (next) playTurn(game, ARTS[next].name.toLowerCase());
    }
    combatRound(game);
  }
  return beats;
}

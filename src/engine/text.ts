import { getLocation } from '../models/world';
import type { ActionContext } from '../models/types';

/** Replaces {target}, {character}, {location} and friends in prose. */
export function template(text: string, ctx: ActionContext): string {
  const location = getLocation(ctx.world, ctx.state.locationId);
  return text
    .replace(/\{target\}/g, ctx.target?.shortName ?? ctx.targetWord ?? 'that')
    .replace(/\{Target\}/g, ctx.target?.name ?? ctx.targetWord ?? 'That')
    .replace(/\{character\}/g, ctx.state.character.name)
    .replace(/\{location\}/g, location.name)
    .replace(/\{direction\}/g, ctx.direction ?? 'that way')
    .replace(/\{instrument\}/g, ctx.instrument ?? 'that');
}

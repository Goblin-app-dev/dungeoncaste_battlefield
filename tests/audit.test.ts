import { describe, expect, it } from 'vitest';
import { world } from '../src/data/world';
import { towerGame } from './fixtures/tower';
import { buildContext } from '../src/engine/rules';
import { template } from '../src/engine/text';
import type { ActionDefinition, Target } from '../src/models/types';

const FORCED_SUCCESS = { chance: 95, tier: 'success' as const };

function targetFor(id: string): Target {
  const object = world.objects[id];
  if (!object) throw new Error(`unknown object ${id}`);
  return {
    id,
    name: object.name,
    shortName: object.shortName,
    keywords: object.keywords,
    kind: 'object',
    ref: { type: 'object', id },
  };
}

/**
 * An advertised verb must either change something, reveal something, or say
 * something specific. Anything that falls through to the stock template is a
 * verb the prose invites and the game then ignores.
 */
describe('content audit', () => {
  it('no advertised action resolves to its stock template', () => {
    const dead: string[] = [];

    for (const location of Object.values(world.locations)) {
      for (const objectId of location.objects) {
        const object = world.objects[objectId];
        if (!object) continue;

        for (const actionId of object.actions) {
          if (actionId === 'examine') continue;
          const action: ActionDefinition | undefined = world.actions[actionId];
          if (!action) {
            dead.push(`${objectId}: advertises unknown action ${actionId}`);
            continue;
          }
          if (!action.resolve) continue;

          const game = towerGame();
          game.state.locationId = location.id;
          const ctx = buildContext(
            game.world,
            game.state,
            { action, target: targetFor(objectId) },
            FORCED_SUCCESS,
          );
          const outcome = action.resolve(ctx);
          const stock = template(action.outcomes.success?.text ?? '', ctx);

          const meaningful =
            (outcome.effects?.length ?? 0) > 0 ||
            Boolean(object.responses?.[actionId]) ||
            Boolean(object.reveals?.[actionId]) ||
            outcome.text !== stock;

          if (!meaningful) {
            dead.push(`${location.id}/${objectId} → ${actionId}: "${outcome.text}"`);
          }
        }
      }
    }

    expect(dead).toEqual([]);
  });
});

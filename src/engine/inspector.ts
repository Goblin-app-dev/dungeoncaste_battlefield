import type {
  ActionDefinition,
  ActionId,
  GameObject,
  GameState,
  LocationId,
  OutcomeTier,
  Requirement,
  SkillCheck,
  World,
} from '../models/types';
import { CORPSE_ID, getLocation, objectState } from '../models/world';
import { buildKeywordIndex, type KeywordIndex } from './keywords';
import { collectTargets } from './targets';
import type { Target } from '../models/types';

/**
 * Authoring/debug view of a location: what can be named here, which actions
 * each thing accepts, and which conditions gate them.
 */

export type AvailabilityProbe = (
  action: ActionDefinition,
  target: Target,
) => { available: boolean; reasons: string[] };

export interface ActionInspection {
  id: ActionId;
  label: string;
  verbs: string[];
  needsTarget: boolean;
  check?: SkillCheck;
  requirements: Requirement[];
  outcomeTiers: OutcomeTier[];
  /** Live state of the gates, or null when no probe was supplied. */
  available: boolean | null;
  reasons: string[];
}

export interface EntityInspection {
  id: string;
  name: string;
  kind: Target['kind'];
  keywords: string[];
  hidden: boolean;
  visible: boolean;
  /** Current object state, when applicable. */
  state?: Record<string, unknown>;
  actions: ActionInspection[];
  /** Actions the entity accepts but the world does not define. */
  missingActions: string[];
}

export interface LocationInspection {
  locationId: LocationId;
  name: string;
  description: string;
  keywords: string[];
  entities: EntityInspection[];
  keywordIndex: KeywordIndex;
  collisions: { keyword: string; ids: string[] }[];
  actionsUsed: string[];
}

export function inspectAction(
  action: ActionDefinition,
  target: Target,
  probe?: AvailabilityProbe,
  difficulty?: GameObject['difficulty'],
): ActionInspection {
  const result = probe ? probe(action, target) : null;
  const check =
    action.check && difficulty ? { ...action.check, difficulty } : action.check;
  return {
    id: action.id,
    label: action.label,
    verbs: action.verbs,
    needsTarget: action.needsTarget,
    check,
    requirements: action.requires ?? [],
    outcomeTiers: Object.keys(action.outcomes) as OutcomeTier[],
    available: result ? result.available : null,
    reasons: result ? result.reasons : [],
  };
}

export function inspectLocation(
  world: World,
  state: GameState,
  locationId: LocationId = state.locationId,
  probe?: AvailabilityProbe,
): LocationInspection {
  const location = getLocation(world, locationId);
  const targets = collectTargets(world, state).filter((target) => {
    if (target.ref.type === 'location') return target.id === locationId;
    if (target.ref.type === 'exit') return target.ref.locationId === locationId;
    return true;
  });

  const entities: EntityInspection[] = targets.map((target) => {
    const object =
      target.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
    const actionIds =
      target.ref.type === 'object'
        ? object?.actions ?? []
        : target.ref.type === 'exit'
          ? ['move']
          : target.ref.type === 'location'
            ? ['look', 'search', 'listen']
            : ['examine'];

    const actions: ActionInspection[] = [];
    const missingActions: string[] = [];

    for (const actionId of actionIds) {
      const action = world.actions[actionId];
      if (!action) {
        missingActions.push(actionId);
        continue;
      }
      actions.push(inspectAction(action, target, probe, object?.difficulty));
    }

    return {
      id: target.id,
      name: target.name,
      kind: target.kind,
      keywords: target.keywords,
      hidden: object?.hidden ?? false,
      visible: !object?.hidden || state.discovered.includes(object.id),
      state: object ? { ...objectState(state, world, object.id) } : undefined,
      actions,
      missingActions,
    };
  });

  const index = buildKeywordIndex(
    entities.map((entity) => ({
      id: entity.id,
      name: entity.name,
      keywords: entity.keywords,
      kind: 'object' as const,
    })),
  );

  return {
    locationId: location.id,
    name: location.name,
    description: location.description,
    keywords: location.keywords,
    entities,
    keywordIndex: index,
    collisions: index.collisions,
    actionsUsed: [...new Set(entities.flatMap((entity) => entity.actions.map((a) => a.id)))].sort(),
  };
}

export interface WorldInspection {
  locations: number;
  objects: number;
  items: number;
  actions: number;
  keywords: number;
  collisions: { keyword: string; ids: string[] }[];
  /** Objects that no location contains. */
  orphans: string[];
  /** Actions that no object or location uses. */
  unusedActions: string[];
}

export function inspectWorld(world: World): WorldInspection {
  const entities = [
    ...Object.values(world.objects).map((object) => ({
      id: object.id,
      name: object.name,
      keywords: object.keywords,
      kind: 'object' as const,
    })),
    ...Object.values(world.items).map((item) => ({
      id: item.id,
      name: item.name,
      keywords: item.keywords,
      kind: 'item' as const,
    })),
  ];
  const index = buildKeywordIndex(entities);

  const placed = new Set(Object.values(world.locations).flatMap((location) => location.objects));
  const orphans = Object.keys(world.objects).filter((id) => !placed.has(id) && id !== CORPSE_ID);

  const used = new Set<string>();
  for (const object of Object.values(world.objects)) {
    for (const actionId of object.actions) used.add(actionId);
  }
  // Universal and inventory-targeted actions never appear on an object.
  for (const action of Object.values(world.actions)) {
    if (action.universal) used.add(action.id);
  }
  used.add('move');
  used.add('drop');
  used.add('take');
  // Aimed at mobs, exits and carried items or at nothing, rather than listed on objects.
  for (const id of ['ambush', 'charge', 'consider', 'flee', 'wear', 'swap', 'remove', 'lock', 'rest', 'recall', 'wait', 'heal', 'eat']) {
    used.add(id);
  }

  const unusedActions = Object.keys(world.actions).filter((id) => !used.has(id));

  return {
    locations: Object.keys(world.locations).length,
    objects: Object.keys(world.objects).length,
    items: Object.keys(world.items).length,
    actions: Object.keys(world.actions).length,
    keywords: Object.keys(index.byKeyword).length,
    collisions: index.collisions,
    orphans,
    unusedActions,
  };
}

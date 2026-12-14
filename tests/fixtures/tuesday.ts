/**
 * "It Happened on a Tuesday": a test-only area, never part of the game. A safe step and one yard for
 * each level from 1 to 12, each with three creatures of that level to practise on.
 */
import { defineWorld } from '@/models/world';
import { makeMob, miniatureOf } from '@/engine/foes';
import { evenStats } from '@/models/stats';
import { world, worldInput } from '@/data/world';
import type { GameLocation, MobDefinition } from '@/models/types';

export const TUESDAY = 'It Happened on a Tuesday';
export const yard = (level: number) => `tuesday-yard-${level}`;

const KINDS = ['zombie', 'skeleton', 'ghoul'].filter((id) => world.mobs[id]);
const LEVELS = Array.from({ length: 12 }, (_, index) => index + 1);

const mobs: MobDefinition[] = LEVELS.flatMap((level) =>
  [0, 1, 2].map((index) => {
    const source = world.mobs[KINDS[index % KINDS.length]!]!;
    return makeMob({
      ...source,
      skills: source.skills.map((skill) => skill.name) as never,
      id: `tuesday-${level}-${index}`,
      name: `a Tuesday ${source.shortName} of level ${level}`,
      shortName: source.shortName,
      level,
      rank: 'normal',
      attributes: evenStats(level),
      respawn: 1,
    });
  }),
);

const way = (to: string, label: string) => ({ to, label, keywords: [label] });
const room = (id: string, name: string, extra: Partial<GameLocation>): GameLocation => ({
  id,
  name,
  description: 'A square of packed earth where nothing was supposed to happen.',
  area: TUESDAY,
  keywords: [],
  objects: [],
  exits: [],
  noWander: true,
  level: 1,
  ...extra,
});

const rooms: GameLocation[] = [
  room('tuesday-step', 'The Tuesday Step', { sheltered: true, exits: [way(yard(1), 'north')] }),
  ...LEVELS.map((level) =>
    room(yard(level), `Yard ${level}`, {
      level,
      mobs: [0, 1, 2].map((index) => `tuesday-${level}-${index}`),
      exits: [way(level === 1 ? 'tuesday-step' : yard(level - 1), 'south'), ...(level < 12 ? [way(yard(level + 1), 'north')] : [])],
    }),
  ),
];

export const tuesdayWorld = defineWorld({
  ...worldInput,
  locations: [...worldInput.locations, ...rooms],
  mobs: [...worldInput.mobs!, ...mobs],
  items: [...worldInput.items!, ...mobs.map(miniatureOf)],
});

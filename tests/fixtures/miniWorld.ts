import type { WorldInput } from '@/models/world';
import { actionLibrary } from '@/data/actions';

/**
 * Small two-room world used to prove the data model works without any
 * location-specific code.
 */
export const miniWorldInput: WorldInput = {
  startLocation: 'hall',
  locations: [
    {
      id: 'hall',
      name: 'Dusty Hall',
      description: 'A narrow hall with a low ceiling.',
      keywords: ['hall', 'room', 'here'],
      objects: ['oak-door', 'crate', 'satchel', 'scratches'],
      exits: [{ to: 'cellar', label: 'stairs', keywords: ['stairs', 'down', 'cellar'] }],
      map: { x: 0, y: 0 },
    },
    {
      id: 'cellar',
      name: 'Cold Cellar',
      description: 'Roots push through the walls.',
      keywords: ['cellar', 'room', 'here'],
      objects: ['crate'],
      exits: [{ to: 'hall', label: 'stairs', keywords: ['stairs', 'up', 'hall'] }],
      map: { x: 0, y: 1 },
    },
  ],
  objects: [
    {
      id: 'oak-door',
      name: 'Oak Door',
      shortName: 'door',
      description: 'A heavy door, swollen in its frame.',
      keywords: ['door', 'oak', 'entrance'],
      actions: ['examine', 'open', 'close', 'unlock', 'pick_lock', 'listen'],
      state: { open: false, locked: true },
      kind: 'feature',
      fixed: true,
    },
    {
      id: 'crate',
      name: 'Wooden Crate',
      shortName: 'crate',
      description: 'A crate bound with iron bands.',
      keywords: ['crate', 'box', 'container', 'wooden'],
      actions: ['examine', 'open', 'take'],
      itemId: 'crate-item',
      state: { open: false },
    },
    {
      id: 'satchel',
      name: 'Leather Satchel',
      shortName: 'satchel',
      description: 'A satchel gone stiff with age.',
      keywords: ['satchel', 'bag', 'container', 'leather'],
      actions: ['examine', 'open', 'take'],
      state: { open: false },
    },
    {
      id: 'scratches',
      name: 'Faint Scratches',
      shortName: 'scratches',
      description: 'Someone counted the days here.',
      keywords: ['scratches', 'marks', 'wall'],
      actions: ['examine'],
      kind: 'feature',
      hidden: true,
      fixed: true,
    },
  ],
  items: [
    {
      id: 'crate-item',
      name: 'Wooden Crate',
      shortName: 'crate',
      description: 'A crate bound with iron bands.',
      keywords: ['crate', 'box'],
    },
    {
      id: 'iron-key',
      name: 'Iron Key',
      shortName: 'key',
      description: 'A small iron key.',
      keywords: ['key', 'iron'],
      keyFor: ['oak-door'],
    },
  ],
  actions: actionLibrary,
};

import type { Area } from '../../models/types';

/**
 * Frostpeak Citadel — Mountain-Top Giant Fortress (levels 47 to 50).
 * Timed hostage-rescue trial: fight through 3 mandatory keyed checkpoints (each key carried
 * by a giant captain/warden so you cannot sneak or run past) and kill Jarl-King Thrym atop
 * the Execution Spire before the countdown hits zero and Prisoner Astrid is executed.
 */
export const frostpeak: Area = {
  title: 'Frostpeak Citadel',
  terrain: 'snow',
  levels: [47, 50],
  way: 'up from the shell-crater drop of The Iron Front, or through the frostpeak portal',
  level: 49,
  noWander: true,
  rooms: [
    {
      id: 'frostpeak-ledge',
      name: 'The Wind-Lashed Approach Ledge',
      description:
        'Knife-edged sleet slashes across a narrow stone switchback carved into the sheer summit face. Towering granite ramparts crown the ridge directly north, where a great iron horn blasts a warning across the peaks — Jarl-King Thrym is dragging a captive to the execution block. Down drops back toward the Iron Front; the Outer Gatehouse looms north.',
      lookText: 'A freezing summit switchback beneath the towering granite ramparts of Frostpeak Citadel.',
      ambience: 'A deep iron horn echoes down from the highest spire, counting down the prisoner’s remaining moments.',
      keywords: ['ledge', 'approach', 'summit', 'frostpeak'],
      objects: ['frostpeak-horn-marker'],
      exits: [
        {
          to: 'iron-front-crater',
          label: 'down',
          keywords: ['down', 'iron front', 'out'],
          description: 'A steep rocky drop leads down back toward the Iron Front.',
        },
        {
          to: 'frostpeak-outer-gate',
          label: 'north',
          keywords: ['north', 'gatehouse', 'gate', 'citadel'],
          description: 'Broad frost-rimed steps climb north to the Outer Gatehouse.',
        },
      ],
      map: { x: 37, y: 27 },
    },
    {
      id: 'frostpeak-outer-gate',
      name: 'Checkpoint I — The Outer Gatehouse',
      description:
        'Massive granite arches frame the Outer Portcullis, its wrist-thick iron bars bolted shut with a giant-forged lock that no mortal lockpick can turn. Gate-Captain Skaldor holds the courtyard threshold here with the Gatehouse Key chained to his belt. South returns to the approach ledge; north passes through the Outer Portcullis once unlocked and opened.',
      lookText: 'The Outer Portcullis of Frostpeak Citadel — locked tight against anyone without Skaldor’s Gatehouse Key.',
      ambience: 'Sleet rattles against the iron portcullis bars.',
      keywords: ['outer gate', 'gatehouse', 'checkpoint', 'portcullis'],
      objects: ['frostpeak-outer-portcullis'],
      mobs: ['giant-gate-captain'],
      exits: [
        {
          to: 'frostpeak-ledge',
          label: 'south',
          keywords: ['south', 'ledge', 'out'],
          description: 'The wind-lashed approach ledge lies south.',
        },
        {
          to: 'frostpeak-courtyard',
          label: 'north',
          keywords: ['north', 'portcullis', 'courtyard', 'in'],
          description: 'The unlocked Outer Portcullis opens north into the Glacial Courtyard.',
          requires: [
            {
              kind: 'objectState',
              id: 'frostpeak-outer-portcullis.open',
              op: '==',
              value: true,
              message: 'The Outer Portcullis is locked shut — slay Gate-Captain Skaldor, take the Gatehouse Key, and open the portcullis.',
            },
          ],
        },
      ],
      map: { x: 37, y: 26 },
    },
    {
      id: 'frostpeak-courtyard',
      name: 'The Glacial Courtyard',
      description:
        'Wind-scoured flagstones glitter with black ice across a broad muster yard scaled for twelve-foot warriors. Braziers of burning whale-oil throw long orange shadows across giant weapon racks. South returns through the Outer Gatehouse, and heavy timber doors open north into the Giant Barracks.',
      lookText: 'An ice-glazed giant muster yard lit by roaring whale-oil braziers.',
      ambience: 'Distant shouting drifts down from the Execution Spire high above.',
      keywords: ['courtyard', 'glacial', 'yard'],
      objects: ['giant-braziers'],
      mobs: ['frost-giant-sentry'],
      exits: [
        {
          to: 'frostpeak-outer-gate',
          label: 'south',
          keywords: ['south', 'gatehouse'],
          description: 'The Outer Gatehouse lies south.',
        },
        {
          to: 'frostpeak-barracks',
          label: 'north',
          keywords: ['north', 'barracks', 'hall'],
          description: 'Tall iron-bound doors open north into the Giant Barracks.',
        },
      ],
      map: { x: 37, y: 25 },
    },
    {
      id: 'frostpeak-barracks',
      name: 'Checkpoint II — The Giant Barracks',
      terrain: 'hall',
      description:
        'Long stone trestle tables and fur-heaped sleeping platforms fill a vaulted garrison hall reeking of hearth-smoke and wet wool. At the northern end stands the massive bronze-studded Inner Bastion Gate, locked tight until Barracks-Jarl Hrimnir yields the Bastion Key. South returns to the courtyard; north climbs into the Bastion Gallery once opened.',
      lookText: 'A smoky giant garrison hall ending at the locked Inner Bastion Gate.',
      ambience: 'Logs crackle loudly in the colossal stone hearth.',
      keywords: ['barracks', 'checkpoint', 'hall', 'bastion'],
      objects: ['frostpeak-inner-gate'],
      mobs: ['giant-barracks-jarl', 'frost-giant-sentry~2'],
      exits: [
        {
          to: 'frostpeak-courtyard',
          label: 'south',
          keywords: ['south', 'courtyard'],
          description: 'The Glacial Courtyard lies south.',
        },
        {
          to: 'frostpeak-watch-hall',
          label: 'north',
          keywords: ['north', 'gate', 'watch-hall', 'keep'],
          description: 'The unlocked Inner Bastion Gate climbs north into the Keep Watch-Hall.',
          requires: [
            {
              kind: 'objectState',
              id: 'frostpeak-inner-gate.open',
              op: '==',
              value: true,
              message: 'The Inner Bastion Gate is locked tight — defeat Barracks-Jarl Hrimnir for the Bastion Key and open the gate.',
            },
          ],
        },
      ],
      map: { x: 37, y: 24 },
    },
    {
      id: 'frostpeak-watch-hall',
      name: 'Checkpoint III — The Keep Watch-Hall',
      terrain: 'hall',
      description:
        'A narrow, frost-crusted stone gallery winds up the core of the fortress spire. Heavy iron chains hang from wall rings beside the black-iron Execution Spire Door — the final locked checkpoint, keyed solely to Jailer-Giant Varg’s Spire Key. South returns to the barracks; north bursts out onto the Execution Spire once opened.',
      lookText: 'A frost-crusted upper watch-hall sealed by the black-iron Execution Spire Door.',
      ambience: 'Through the iron door ahead comes the roar of summit wind and Jarl-King Thrym’s booming voice.',
      keywords: ['watch-hall', 'checkpoint', 'gallery', 'spire door'],
      objects: ['frostpeak-throne-door'],
      mobs: ['giant-jailer-varg'],
      exits: [
        {
          to: 'frostpeak-barracks',
          label: 'south',
          keywords: ['south', 'barracks'],
          description: 'The Giant Barracks lie south.',
        },
        {
          to: 'frostpeak-spire',
          label: 'north',
          keywords: ['north', 'spire', 'execution', 'thrym', 'door'],
          description: 'The unlocked Execution Spire Door opens north onto the summit platform.',
          requires: [
            {
              kind: 'objectState',
              id: 'frostpeak-throne-door.open',
              op: '==',
              value: true,
              message: 'The Execution Spire Door is locked — kill Jailer-Giant Varg for the Spire Key and open the door.',
            },
          ],
        },
      ],
      map: { x: 37, y: 23 },
    },
    {
      id: 'frostpeak-spire',
      name: 'The Execution Spire',
      description:
        'High above the clouds, a circular granite summit platform is ringed by jagged ice parapets. Near the centre stands a frost-rimed execution block where Prisoner Astrid is bound in iron chains, while Jarl-King Thrym looms overhead with his glacial war-maul raised. The only exit leads south back into the Keep Watch-Hall.',
      lookText: 'A wind-lashed summit execution platform where Jarl-King Thrym looms over bound Prisoner Astrid.',
      ambience: 'Howling summit gale whips snow across the execution block.',
      keywords: ['spire', 'execution', 'summit', 'thrym'],
      objects: ['frostpeak-prisoner', 'execution-block'],
      mobs: ['giant-king-thrym'],
      exits: [
        {
          to: 'frostpeak-watch-hall',
          label: 'south',
          keywords: ['south', 'watch-hall', 'down', 'out'],
          description: 'The black-iron doors lead south back into the Keep Watch-Hall.',
        },
      ],
      map: { x: 37, y: 22 },
    },
  ],
  objects: [
    {
      id: 'frostpeak-horn-marker',
      name: 'Frost-Rimed Watch Stone',
      shortName: 'stone',
      description: 'A cracked granite milestone overlooking the fortress gate: three giant-locked checkpoints stand between here and the Execution Spire.',
      keywords: ['stone', 'marker', 'milestone'],
      actions: ['examine'],
      fixed: true,
    },
    {
      id: 'frostpeak-outer-portcullis',
      name: 'Outer Portcullis',
      shortName: 'portcullis',
      description: 'A massive iron portcullis fitted with a giant-forged lock. Only Gate-Captain Skaldor’s Gatehouse Key can open it.',
      keywords: ['portcullis', 'gate', 'bars', 'outer'],
      actions: ['examine', 'open', 'close', 'unlock'],
      state: { locked: true, open: false },
      fixed: true,
    },
    {
      id: 'giant-braziers',
      name: 'Whale-Oil Braziers',
      shortName: 'braziers',
      description: 'Iron cauldrons taller than a human, roaring with orange flame against the mountain gale.',
      keywords: ['braziers', 'fire', 'flames'],
      actions: ['examine'],
      fixed: true,
    },
    {
      id: 'frostpeak-inner-gate',
      name: 'Inner Bastion Gate',
      shortName: 'bastion gate',
      description: 'Bronze-studded oak gates sealed by an enormous giant lock. Barracks-Jarl Hrimnir carries the Bastion Key.',
      keywords: ['bastion gate', 'inner gate', 'gate', 'door'],
      actions: ['examine', 'open', 'close', 'unlock'],
      state: { locked: true, open: false },
      fixed: true,
    },
    {
      id: 'frostpeak-throne-door',
      name: 'Execution Spire Door',
      shortName: 'spire door',
      description: 'Double doors of blackened iron barring the final climb to Jarl-King Thrym. Jailer-Giant Varg holds the Spire Key.',
      keywords: ['spire door', 'throne door', 'door', 'iron door'],
      actions: ['examine', 'open', 'close', 'unlock'],
      state: { locked: true, open: false },
      fixed: true,
    },
    {
      id: 'frostpeak-prisoner',
      name: 'Prisoner Astrid',
      shortName: 'astrid',
      kind: 'npc',
      shortLook: 'A bruised, frost-bitten mountain scout kneels beside the granite execution block in heavy iron chains, glaring defiantly up at Jarl-King Thrym. She watches the door with desperate hope.',
      description:
        'A bruised, frost-bitten mountain scout kneels beside the granite execution block in heavy iron chains, glaring defiantly up at Jarl-King Thrym. She watches the door with desperate hope. If Thrym falls before the trial timer expires, she walks free.',
      keywords: ['astrid', 'prisoner', 'captive', 'scout'],
      actions: ['examine'],
      fixed: true,
      greeting:
        '"Cut Thrym down before his horn tolls again! Every gate on this peak is keyed to his captains — if he falls in time, my Frostpeak Oath-Signet is yours!"',
      topics: [
        {
          name: 'thrym',
          keywords: ['thrym', 'king', 'giant', 'boss'],
          says: '"Jarl-King Thrym drags every scout caught on the ridge up to this block. Bring him down fast — I won’t survive if the countdown runs out."',
        },
        {
          name: 'keys',
          keywords: ['keys', 'checkpoints', 'gates'],
          says: '"Skaldor holds the Outer Portcullis key, Hrimnir holds the Bastion key, and Varg holds the Spire key. No sneaking past them."',
        },
      ],
    },
    {
      id: 'execution-block',
      name: 'Frost-Rimed Execution Block',
      shortName: 'block',
      description: 'A chipped slab of dark mountain granite scarred by colossal axe blows and ringed with iron shackle-bolts.',
      keywords: ['block', 'slab', 'chains'],
      actions: ['examine'],
      fixed: true,
    },
  ],
};

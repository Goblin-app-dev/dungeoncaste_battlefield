import type { Area } from '../../models/types';
import { calibration } from './calibration';
import { deepcity } from './deepcity';
import { dwarves } from './dwarves';
import { gothicTemple } from './gothic-temple';
import { haondor } from './haondor';
import { midennir } from './midennir';
import { midgaard } from './midgaard';
import { mines } from './mines';
import { orcs } from './orcs';
import { sewers } from './sewers';
import { weepingWarrens } from './weeping-warrens';
import { thalos } from './thalos';
import { watchtower } from './watchtower';
import { mahnTor } from './mahn-tor';
import { sorcererTower } from './sorcerer-tower';
import { redfernesResidence } from './redfernes-residence';
import { elementalCanyon } from './elemental-canyon';
import { blizzardHalls } from './blizzard-halls';
import { blizzardPass } from './blizzard-pass';
import { ylsrim } from './ylsrim';
import { gnomeVillage } from './gnome-village';
import { saltreach } from './saltreach';
import { trollmoore } from './trollmoore';
import { waste } from './waste';
import { toymaker } from './toymaker';
import { paleDeep } from './pale-deep';
import { ironFront } from './iron-front';
import { frostpeak } from './frostpeak';

/** Every area. A new one is a file here and a line in this list. */
export const areas: Area[] = [
  midgaard,
  calibration,
  watchtower,
  haondor,
  saltreach,
  midennir,
  sewers,
  weepingWarrens,
  orcs,
  mines,
  dwarves,
  thalos,
  deepcity,
  gothicTemple,
  mahnTor,
  sorcererTower,
  redfernesResidence,
  elementalCanyon,
  blizzardPass,
  blizzardHalls,
  ylsrim,
  gnomeVillage,
  trollmoore,
  waste,
  toymaker,
  paleDeep,
  ironFront,
  frostpeak,
];

import type { Area } from '../../models/types';
import { arachnos } from './arachnos';
import { calibration } from './calibration';
import { deepcity } from './deepcity';
import { dwarves } from './dwarves';
import { graveyard } from './graveyard';
import { haondor } from './haondor';
import { midennir } from './midennir';
import { midgaard } from './midgaard';
import { mines } from './mines';
import { orcs } from './orcs';
import { sewers } from './sewers';
import { streets } from './streets';
import { thalos } from './thalos';
import { training } from './training';
import { watchtower } from './watchtower';
import { mahnTor } from './mahn-tor';
import { sorcererTower } from './sorcerer-tower';
import { redfernesResidence } from './redfernes-residence';
import { elementalCanyon } from './elemental-canyon';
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
  streets,
  training,
  calibration,
  watchtower,
  graveyard,
  arachnos,
  haondor,
  saltreach,
  midennir,
  sewers,
  orcs,
  mines,
  dwarves,
  thalos,
  deepcity,
  mahnTor,
  sorcererTower,
  redfernesResidence,
  elementalCanyon,
  blizzardPass,
  ylsrim,
  gnomeVillage,
  trollmoore,
  waste,
  toymaker,
  paleDeep,
  ironFront,
  frostpeak,
];

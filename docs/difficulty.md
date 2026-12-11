# Difficulty ratings

Written by `node scripts/difficulty.mjs`. Change a rating in the area file (`src/data/areas`) or in `src/data/mobs.ts`, then run it again.

Difficulties, added to a rating: simple +60, easy +30, average +0, hard -25, extreme -50.
Alertness, the difficulty of slipping past: dull is easy, ordinary is average, watchful is hard, keen is extreme.

## the training yard, level 1

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Straw Dummy (`straw-dummy`) | 1 | dull | peaceful |
| An Angry Goose (`angry-goose`) | 1 | ordinary | peaceful |
| A Stray Dog (`stray-dog`) | 1 | ordinary | peaceful |
| A Grain Rat (`grain-rat`) | 1 | ordinary | peaceful |
| A Barley Beetle (`barley-beetle`) | 1 | dull | peaceful |

## Calibration Wing 10023, level 1

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Boot-Sized Pillbug (`pillbug`) | 1 | dull | peaceful |
| A Cave Roach (`cave-roach`) | 1 | ordinary | peaceful |
| A Dog-Sized Centipede (`cave-centipede`) | 1 | ordinary | peaceful |
| A Velvet Mite (`velvet-mite`) | 1 | dull | peaceful |
| A Cinder-Shell Stag Beetle (`stag-beetle`) | 1 | ordinary | peaceful |
| The Albino Vinegaroon (`vinegaroon`) | 1 | ordinary | peaceful |

## the watchtower, level 1

| Thing | Check | Difficulty |
| --- | --- | --- |
| Wooden Door (`wooden-door`) | lock | easy |
| Iron-Bound Chest (`chest`) | lock | easy |
| Iron-Bound Chest (`chest`) | break | easy |
| Suit of Plate Armor (`armor`) | break | simple |
| Spiral Staircase (`staircase`) | climb | simple |
| Bare Footprints (`footprints`) | trail | simple |
| Damaged Wall (`damaged-wall`) | push | easy |
| Damaged Wall (`damaged-wall`) | break | easy |
| Trapdoor (`trapdoor`) | climb | simple |
| Bronze Bell (`bell`) | break | simple |
| Iron Strongbox (`strongbox`) | lock | average |
| Iron Strongbox (`strongbox`) | trap | average |
| Iron Strongbox (`strongbox`) | break | average |
| Watchtower Ground Floor, staircase (`hall`) | climb | simple |
| Watchtower Ground Floor, trapdoor (`hall`) | climb | simple |
| Watchtower Upper Floor, staircase (`upper`) | climb | simple |
| Watchtower Cellar, trapdoor (`cellar`) | climb | simple |

## the graveyard, level 3

| Thing | Check | Difficulty |
| --- | --- | --- |
| Dark Evergreen Trees (`evergreens`) | climb | easy |
| Chapel Door (`chapel-door`) | break | simple |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Skeleton (`skeleton`) | 1 | dull | peaceful |
| A Zombie (`zombie`) | 1 | dull | hostile |
| A Ghoul (`ghoul`) | 3 | ordinary | hostile |

## the web-forest, level 4

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Giant Spider (`giant-spider`) | 2 | ordinary | hostile |
| The Wrapped Spider (`hollow-spider`) | 2 | ordinary | hostile |
| A Hunter Spider (`hunter-spider`) | 3 | ordinary | hostile |
| The Queen Spider (`queen-spider`) | 5 | watchful | hostile |

## Haon-Dor, level 4

| Thing | Check | Difficulty |
| --- | --- | --- |
| Woodcutter's Chest (`cabin-chest`) | lock | easy |
| Woodcutter's Chest (`cabin-chest`) | break | easy |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Ferocious Hare (`mad-hare`) | 3 | ordinary | peaceful |
| A Grey Fox (`grey-fox`) | 3 | ordinary | wary |
| The Other Woodcutter (`stranger-woodcutter`) | 6 | ordinary | hostile |
| An Old Buck (`old-buck`) | 4 | ordinary | wary |
| A Log Badger (`log-badger`) | 4 | ordinary | wary |
| A Grotesque Vulture (`carrion-vulture`) | 4 | ordinary | hostile |
| An Oak Bobcat (`oak-bobcat`) | 5 | watchful | hostile |
| The Bear of Haon-Dor (`brown-bear`) | 6 | watchful | hostile |

## the plains and Miden’Nir, level 6

| Thing | Check | Difficulty |
| --- | --- | --- |
| Goblin Coffer (`goblin-chest`) | lock | easy |
| Goblin Coffer (`goblin-chest`) | break | easy |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Goblin Scout (`goblin-scout`) | 5 | keen | peaceful |
| A Goblin Archer (`goblin-archer`) | 6 | ordinary | hostile |
| A Goblin Drummer (`goblin-drummer`) | 6 | ordinary | hostile |
| A Worg (`plains-worg`) | 7 | watchful | hostile |
| The Dark Horseman (`dark-horseman`) | 8 | ordinary | hostile |
| A Jagged Wyvern (`jagged-wyvern`) | 8 | ordinary | hostile |
| A Goblin Lieutenant (`goblin-lieutenant`) | 7 | ordinary | hostile |
| The Goblin Warlord (`goblin-warlord`) | 8 | watchful | hostile |

## the sewers, level 8

| Thing | Check | Difficulty |
| --- | --- | --- |
| Steel Locker (`store-locker`) | lock | average |
| Steel Locker (`store-locker`) | trap | average |
| Steel Locker (`store-locker`) | break | average |
| Keeper's Toolbox (`keeper-box`) | lock | average |
| Keeper's Toolbox (`keeper-box`) | break | average |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Pale Lemure (`pale-lemure`) | 7 | ordinary | hostile |
| A Blackwater Snake (`blackwater-snake`) | 7 | ordinary | wary |
| A Drain Beetle (`drain-beetle`) | 8 | dull | peaceful |
| Cruncher Jones (`two-headed-jones`) | 8 | ordinary | hostile |
| The Drain Hag (`drain-hag`) | 9 | ordinary | hostile |
| A Grey Wanderer (`grey-wanderer`) | 9 | ordinary | hostile |
| A Homunculus (`pipe-homunculus`) | 10 | watchful | hostile |
| The Keeper of the Valves (`valve-keeper`) | 10 | watchful | hostile |

## the orcs, level 10

| Thing | Check | Difficulty |
| --- | --- | --- |
| Oak Cabinet (`study-cabinet`) | lock | average |
| Oak Cabinet (`study-cabinet`) | trap | average |
| Oak Cabinet (`study-cabinet`) | break | average |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| An Orc Hunter (`orc-hunter`) | 9 | ordinary | wary |
| An Orc Digger (`orc-digger`) | 9 | dull | wary |
| An Orc Shaman (`orc-shaman`) | 10 | watchful | hostile |
| A Twisted Orc (`twisted-orc`) | 10 | ordinary | peaceful |
| The Orc Chief (`orc-chief`) | 11 | watchful | hostile |
| A Broken Thing (`broken-thing`) | 11 | dull | hostile |
| The Two Hundred and Twelfth (`caged-terror`) | 12 | watchful | hostile |
| Elstar the Unmaker (`elstar`) | 12 | watchful | hostile |

## the old mines, level 12

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Rock Viper (`rock-viper`) | 12 | watchful | hostile |
| A Deep Centipede (`deep-centipede`) | 11 | watchful | wary |
| A Kobold Trapper (`kobold-trapper`) | 11 | watchful | hostile |
| A Hobgoblin Reaver (`hobgoblin-reaver`) | 12 | watchful | hostile |
| A Hill Giant (`hill-giant`) | 14 | dull | hostile |
| A Lost Warrior (`lost-warrior`) | 13 | ordinary | hostile |
| The Mine Troll (`mine-troll`) | 13 | watchful | hostile |
| The End of the Tunnel (`tunnel-wurm`) | 14 | watchful | hostile |

## the dwarves, level 14

| Thing | Check | Difficulty |
| --- | --- | --- |
| Iron-Bound Cask (`ale-cask`) | lock | average |
| Iron-Bound Cask (`ale-cask`) | break | average |
| Royal Coffer (`royal-coffer`) | lock | hard |
| Royal Coffer (`royal-coffer`) | trap | hard |
| Royal Coffer (`royal-coffer`) | break | hard |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Dwarf Sentry (`dwarf-sentry`) | 14 | watchful | wary |
| A Dwarf Mineworker (`dwarf-miner`) | 13 | dull | wary |
| A Giant Lizard (`cave-lizard`) | 13 | ordinary | hostile |
| The Dwarven Surgeon (`dwarf-surgeon`) | 14 | ordinary | peaceful |
| The Queen's Champion (`castle-champion`) | 15 | watchful | hostile |
| The Ninth Guest (`cellar-wraith`) | 15 | ordinary | hostile |
| The Queen Under Stone (`queen-under-stone`) | 16 | watchful | hostile |

## Thalos, level 16

| Thing | Check | Difficulty |
| --- | --- | --- |
| Tavern Till (`tavern-till`) | lock | average |
| Tavern Till (`tavern-till`) | break | average |
| Instrument Case (`overseer-case`) | lock | hard |
| Instrument Case (`overseer-case`) | trap | hard |
| Instrument Case (`overseer-case`) | break | hard |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Horned Sand Lizard (`sand-lizard`) | 15 | ordinary | wary |
| A Headless Watchman (`headless-watchman`) | 16 | ordinary | hostile |
| A Lamia (`thalos-lamia`) | 16 | watchful | hostile |
| The Garden Golem (`garden-golem`) | 17 | ordinary | hostile |
| A Roof Howler (`roof-howler`) | 17 | keen | hostile |
| A Patient Chest (`patient-chest`) | 16 | dull | wary |
| The Overseer (`many-eyed-overseer`) | 18 | keen | hostile |

## the city below, level 18

| Thing | Check | Difficulty |
| --- | --- | --- |
| Lacquered Chest (`house-chest`) | lock | hard |
| Lacquered Chest (`house-chest`) | break | hard |
| Reliquary (`altar-reliquary`) | lock | extreme |
| Reliquary (`altar-reliquary`) | trap | extreme |
| Reliquary (`altar-reliquary`) | break | hard |

| Monster | Level | Alertness | Temper |
| --- | --- | --- | --- |
| A Web Runner (`web-runner`) | 17 | watchful | hostile |
| A Drow Warrior (`drow-warrior`) | 17 | keen | hostile |
| The Slavekeeper (`drow-slaver`) | 18 | watchful | hostile |
| A Drow Mage (`drow-mage`) | 18 | watchful | hostile |
| The Weaponsmaster (`drow-weaponsmaster`) | 19 | keen | peaceful |
| A Priestess of the Mother (`drow-priestess`) | 19 | watchful | hostile |
| A Handmaiden of Mist (`mist-handmaiden`) | 19 | keen | hostile |
| An Obsidian Sentinel (`temple-sentinel`) | 20 | watchful | hostile |
| The Champion of the First House (`drow-champion`) | 20 | keen | hostile |
| The Matron Who Remembers (`matron-who-remembers`) | 20 | keen | hostile |

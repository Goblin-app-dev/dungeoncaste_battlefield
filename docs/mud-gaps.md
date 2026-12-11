# What established MUDs have that DungeonCaste does not

Suggestions for the owner, from 7 December 2026. Numbers 1, 2, 4 and 5 were built the same day, and on 8 December part of 6
(tempers, helping in a fight, coming to a noise) and most of the small things. The rest is neither built nor decided. The comparison used the full command tables of
tbaMUD and QuickMUD (ROM), MUME's command list and quest help, the feature pages of Aardwolf and Achaea, Wikipedia on Discworld MUD, and the list of
Evennia's add-ons. DungeonCaste was checked by typing the commands and searching the code.

## Build these, in this order

| | What | Who has it | What is missing here | Size |
| --- | --- | --- | --- | --- |
| 1, built | **Help by topic, and a guided first ten minutes** | All. Aardwolf's academy is its first quest | `help` is one long paragraph, and `help rest` is refused. Nothing makes sure a new player learns that experience comes only from offering miniatures. A test player that did not know killed 2,650 monsters and stayed level 1 | Small |
| 2, built | **Looking after the shared world** | All: ignore, mute, freeze, ban, password | No `ignore`, no way to remove a troublemaker, no change of password, no deleting a character, and no automatic backups of the one file that holds everyone. Anyone with the link can make an account | Small to medium |
| 3 | **Quests and a quest log** | All but plain ROM | People have things to say and nothing to ask for. Achievements are the only goals. MUME and Achaea start theirs by talking to people, and ours already talk | Medium |
| 4, built | **Give, and a safe trade** | Give: both Diku games and MUME. Trade: an Evennia add-on | The only way to hand a friend a sword is to drop it, and anyone in the room can take it | Small |
| 5, built | **Something to spend money on** | Potions, food, scrolls, banks | Shops sell only gear and cards. The baker sells nothing. Money has little use once dressed, and no bank keeps it from staying with your corpse | Medium |
| 6, part built | **Monsters that behave** | Wandering, helping each other, remembering, scripts | Each is peaceful, wary or hostile, some join a fight, and one comes to the noise of breaking. None wanders by itself, hunts whoever ran, or poisons anyone. `MobState.at` is how one is moved | Medium |
| 7 | **A hunt to come back for** | Aardwolf's questmaster, tbaMUD's autoquests | Nothing is new each day, and nothing is left to do after level 20. Somebody in town names a monster near your level, and pays for it | Small after 3 |

## Small things worth doing when nearby

- **Socials** (`smile`, `bow`, `nod at ann`): one data file. `emote` already does the work.
- **Commands people will type from habit**: `time`, `news`, `alias`, `title`. (`affects`, `compare`, `areas`, `stand`, `knock`, `peek`, `dig`, `split`, `quit` and `camp` are built.)
- **Day, night and weather** for mood, and for a few things that happen only at night.
- **Notes on a board** or mail, so that two people who play at different hours can leave word.
- **A list of leaders**: highest level, most firsts. The realm already keeps the records.

## Later, once there are more players

- Auctions and player shops, crafting, houses and guild halls.
- Remort, or another long road after the last level.
- World bosses and timed events for everyone. These need more than two people.
- Building tools inside the game. Files are quicker while one person builds.

## Leave out

- **Hunger, thirst and rent.** Friction with nothing behind it.
- **Classes, races and practice sessions.** Cards and stats do that work here.
- **Killing other players, and stealing.** Not for a small group of friends. A duel both agree to could come later.
- **Cities run by players, gods and ships.** They are what Achaea is, and they need its numbers.

## Already here

Guild and personal banks for money and things, rescue, split, abbreviations, `consider`, `scan`, `flee`, `wimpy`, `recall`, corpses, zone resets, containers, locks, traps, hidden things, stealth, tracking,
shops priced by level, talking to people, channels, tells, groups that share kills, guilds with ranks, achievements, firsts, a map, bug reports,
a limit on how fast anyone can send commands, and a balance test. Pictures, tapping instead of typing, and odds shown first are more than the old games have.

## Sources

- tbaMUD commands: <https://github.com/tbamud/tbamud/blob/master/src/interpreter.c>, and its help file in `lib/text/help/help.hlp`
- QuickMUD (ROM 2.4) commands: <https://github.com/avinson/rom24-quickmud/blob/master/src/interp.c>
- MUME: <https://mume.org/help/commands> and <https://www.mume.org/help/quests>
- Aardwolf: <https://www.aardwolf.com/> and <https://www.aardwolf.com/quests.html>
- Achaea: <https://www.achaea.com/game-features/> and <https://www.achaea.com/game-features/quests>
- Discworld MUD: <https://en.wikipedia.org/wiki/Discworld_MUD>
- Evennia: <https://www.evennia.com/docs/latest/Contribs/Contribs-Overview.html>

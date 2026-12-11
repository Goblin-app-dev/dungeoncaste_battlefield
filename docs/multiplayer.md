# Multiplayer

How several people share one world. Single-player still runs wholly in the browser and needs no server.

## The idea

`GameState` stays one character's whole view of the world, so the engine, the interface and the saves keep working
unchanged. The server (`server/realm.ts`) owns the shared parts. Before it runs the engine for a player it copies the
shared parts into that player's state, and afterwards it copies them back. Node runs one thing at a time, so no two
players are ever halfway through at once. The browser is sent the result and draws it with the same components.

| Shared by everyone | One per player |
| --- | --- |
| Monsters: health, spirit, alive or dead | Who a monster is angry with |
| Doors: open and locked | Chests, traps, things taken, things searched and found |
| Things dropped on a floor | Pack, cards, achievements, corpse and what is in it |
| Records, guilds | Log, map, luck |

**Treasure is yours; monsters and doors are everybody's.** Older MUDs shared chests and refilled them with zone resets,
so a second player found the tower already emptied. Here nobody can spoil the mystery for anyone else.
A door counts as a door because an exit requires it to be open, so a new one needs no server code.

## The clock

The server's beat is 1.5 s, as in single-player. `state.shared` tells the engine that a server owns time:

1. Each player in a fight takes their own beat, and each search turns over one thing.
2. Each monster swings **once**, at one player: whoever fought it first, then the next when they fall or run. This is how
   Diku does it.
3. Everyone out of a fight mends 2 health, or a tenth of their health if resting. Commands do not heal, so typing
   cannot buy health and nobody can duck out of a group's fight for an instant rest.
4. Monsters nobody is fighting mend. The dead return after 60 beats once their room is empty. The ones that never return in
   single-player return after 400 (ten minutes), because others still need to meet them. Doors reset after 200 beats with nobody on either side.

Everyone who fought a monster and is still standing in the room when it falls gets what they would have got alone:
loot and a miniature, which is where the experience comes from. Nobody has to race for the last blow.

Closing the page does not end a fight. The character fights on and leaves when it is over.

## Signing in

`server/accounts.ts`. An account has a name, a password of 8 characters or more, and up to six characters
(`MOST_CHARACTERS`). Signing in leads to a screen where one is chosen or made (`CharacterSelect`), and `Characters` in the
game goes back to it. A character's name is its own across the whole realm and need not match the account's.
Nothing deletes a character yet.

`New account` is a choice of its own, so a mistyped name never makes one. Passwords are kept only as salted scrypt hashes. The
page keeps a token and not the password, for a reload or a lost connection; tokens end when the server stops. Five
wrong tries close an account for a minute.

The first account made is the admin, which alone can reset or pause the records. To hand that to another account, which must
exist already, stop the server and run `npm run server -- make-admin <account>`.

For a forgotten password, the admin types `resetpassword <name>` in the game: the account gets a temporary password, shown to
the admin once and never saved, and its pages are signed out. If it is the admin's own, stop the server and run `npm run server -- forget-password <account>`. Whoever then chooses
`New account` with that name sets its password and gets its characters, so do it at once.

Signed in and not yet playing, a page can change the password (which signs out the account's other pages) or delete a character with the bin on its card, after a confirm.
Both are messages of their own, not commands, so a password never reaches a log. A deleted leader's guild goes to an officer, or to the oldest member.

## Looking after it

The first account made is the keeper's. Playing any character on it, they can type `announce`, `kick`, `mute`, `unmute`, `ban <name> <why>`, `unban`,
`banned`, `newcomers off`, `resetpassword` and `backup` (`server/keeper.ts`). A character's name stands for its whole account. Nothing is tied to an address, because
everyone comes through one tunnel, so to keep a banned person out, turn newcomers off too.

The server copies `realm.json` into `backups` beside it when it starts and every hour. It keeps 24 hourly copies and one a day for two weeks, and never
deletes a file it did not name. To go back: stop the server, put a copy in place of `realm.json`, and start it.

## Messages

JSON over a WebSocket (`src/net/protocol.ts`). The browser sends `join` with the password or token and is sent its
characters. It sends `enter` with a character's name, or `create` with a name and a portrait, and then commands as typed text.
The server sends the player's state without its log, the new log lines, and who is about. Each person in the room comes as a name, a
portrait and a short look (`Neighbour`).

This changed with the portraits: an older page cannot show who is in the room, so build the page and restart the server together.

## Portraits

A character's portrait is one of `PORTRAITS` in `src/data/portraits.ts`. The server refuses any other (`portraitTrouble` in
`server/listen.ts`) before it makes the character, keeps the choice in the character's save, and shows it to the room. Characters made
before there was a choice get one worked out from their name (`portraitOf`), so it never changes. Uploading a picture is shown as coming
later and does nothing.

Tapping someone opens their short look and a box that sends `tell`. `glance <name>` is the same look typed, and they are not told of it;
`look <name>` is the long look, and they are.

## One address

The server hands out the built game (`server/page.ts`, from `dist`) and runs it on the same port, so one address is all a
player needs. A built page connects to wherever it came from. While developing, Vite serves the page and it connects to
port 12001. `vite preview` serves the page without the game, so it only suits playing alone.

To let someone elsewhere play, with the server left running and no other set-up:

```powershell
npm.cmd run build
npm.cmd run server
cloudflared tunnel --url http://localhost:12001
```

Leave out `--http-host-header`: the server compares the page's address with the one asked for. The link is public and changes
each time the tunnel starts. Anyone who has it can make an account.

## Records

Firsts and the largest kill belong to the realm (`realm.records`). The inspector's reset and testing switch act on the server's
book while playing together, and on the browser's own while playing alone.

## Limits of v1

- The server listens on this computer only. It accepts pages from this computer and its own page through a Cloudflare
  quick tunnel (`allowedOrigin`), and turns away any other site.
- Passwords cross the connection as typed. That is safe on this computer and over a private network that encrypts, or
  through a Cloudflare tunnel, which is HTTPS. Any other public address must have HTTPS in front first.
- Everything is one JSON file, `server-data/realm.json`, written to one side and then swapped in.

## Talking

`server/social/channels.ts`. `say` and `emote` reach the room, `tell` and `reply` one person, `gossip` everyone playing and
`gtell` the group. `gossip` alone, or `channels gossip off`, turns a channel off. Speaking on it turns it on again.

`ignore <name>` shuts out one character: talk, tells, invitations, gifts and trades. It is kept with the player.

## Giving and trading

`give 2 loaf to ann` is at once. `trade ann sword for 50 coins` is one offer that names both sides, and one answer, so there is no window to change. It is checked
again when accepted: same room, nobody fighting, both still have it. A trade must have been the newest offer for 2 beats (`READ_IT`) before it can be
accepted, or someone could switch it just as the other presses Accept. Nobody can have two trades on offer. Cards cannot be traded between players yet.

## Groups

`server/social/groups.ts`. Up to four people, by invitation. Accepting one also follows the leader, because that is what
people join a group to do. Those following take the leader's way, see doors the leader found, and are left behind if they are in a fight.
When someone in the group starts a fight, those beside them join in unless they have typed `assist off`.

A monster grows with the number of players **in the fight** (`scaled` in `src/engine/foes.ts`). It keeps its share of
wounds as it grows, joining a fight gives no free opening blow, and it does not shrink when someone falls or runs, until everybody has gone.
Each player after the first adds its whole health again and a third of its damage, so against four it hits twice as hard. Groups
of its own level win more often than one player does, and `tests/groups.test.ts` holds the measured odds.

It swings at one player, at first whoever started it. Each beat there is a chance (`TURN_PERCENT`: 20%, 30% for a mini-boss, 40%
for a boss) that it turns on whoever has hurt it most, and the room is told. `rescue` turns it onto the rescuer.

## Royal skills in a group

States on a monster belong to the monster, so everyone fighting it gains from them, and they are counted by the server's
beat (`state.now`). Bleed and Burn harm it once a beat however many are fighting, by the strongest blow that gave them. The states
go when nobody is left in the fight, not when one person leaves.

A skill that helps the group leaves an `Aid` in the giver's state, and the realm hands it to those of the group in the same room
(`handOutAid`). The amount is settled by the giver, so the receiver's own cards never multiply it again. Wards, Bolstered and spirit
reach only those in a fight.

Hearts give others all of it and the giver 75%. Other suits give the giver all of it and others 50%. From level 25 everyone is to get all
of it (`sharesOf` in `data/skills.ts`; those skills are not built). Only hearts heal.

Soul Tether leaves `fight.guarded` on the friend. `mobSwings` takes the guard's share off each blow that lands and sends it back as an
`Aid` with `harm`, which `takeFor` takes from the guard. It never takes their last point, and ends there.

A support skill (`isSupport`, hearts only) can name one friend: `riptide ward on ann`. `state.friends` holds who of the group is in the room, set by
the realm before each act and each update. Both are told what was given. Only locked royal cards give skills.

## Guilds

`server/social/guilds.ts`. A leader, officers and members, kept by name in the realm's file, so people belong whether or not they are
playing. Officers can invite, set the message of the day and put members out. The leader can also change ranks, hand over and
disband, which needs the guild's name typed in full.

## Synthetic Anomalies

`server/synthetics.ts`. Each has a `body`: a `Player` with `bot: true`, no `send`, and its own state. It is never in
`realm.players`, so it is not saved, counted as playing, or reached by channels, guilds or trades. Recruiting puts the
body in the player's `Party`, and the fight code treats it as any other member. `beat` gives a recruited body its blow.
It keeps no loot (`tidy`), never leads, and goes home if it falls or its recruiter leaves the group.

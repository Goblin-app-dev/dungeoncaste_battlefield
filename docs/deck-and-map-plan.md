# Plan: the Deck Table and the fast-travel map

Written 2026-12-08 from a plan the owner brought, checked against the code. **Decisions made, nothing built.**

## Changed from the brought plan

| It said | Here | Why |
| --- | --- | --- |
| Python backend, WebSocket and API handlers | TypeScript only; new things are engine commands | There is no Python. The server runs the same engine as the page |
| Sage and aged parchment | Charcoal and graphite from the theme variables in `src/styles/themes.css` | Owner's rule: no sepia or cream |
| `[ KING ]` and Arcana slots | Three royal slots; the Arcana shows as what the three awaken | That is how royal cards work. Level 25 and up waits |
| Joker overlay | Left out | Not without a new instruction (`HANDOFF.md`) |
| A new `discovered_zones` list | Work it out from `state.visited` | Already saved, so existing characters get their places at once |
| Sound effects | Left out | There are no sound files |
| `[D]` and `[M]` keys | Typed `deck` and `map`; keys only when no text box has focus | Typing a command must not open a window |
| Drag and drop | Tap or click; drag is not needed | Must work on a phone |
| TSR modules named in the art brief | Describe the look in plain words | Do not copy or name someone else's work |
| Hand-lettered labels in the picture | Labels drawn by the page over the picture | The picture generator cannot letter; fonts follow the owner's rule |

## Decided by the owner (2026-12-08)

1. Remove the Ring of Portals, only after the map works.
2. Travel from anywhere, but not out of a fight: flee first. It always takes you to the start of the zone, and it
   takes some beats. 5 beats (the owner, 2026-12-08), broken off if a fight starts or you do something else.
3. Travel costs nothing.
4. A group travels together: those in the room with the leader, to places each has visited.
5. Changed on 8 December 2026: a slotted card is a preview until it is locked. Unlocks: one, and one more every 10 levels.

## Step 1: the Deck Table pop-up (Sonnet)

No engine or save changes: it sends the existing `use`, `slot` and `unslot` commands (`src/engine/deck.ts`).

- New `src/components/DeckTable.tsx` on the existing `Dialog`.
- Top: three slots, Jack, Queen, King, each filled or empty, with the awakened Arcana named below when all three are in.
- Bottom: held royal cards, filtered by suit and rank. Tapping one shows its skills, costs and what it would awaken
  (`src/models/royals.ts`), then a Slot button. If the rank is taken, say which card it replaces.
- In a fight: everything can be read, the buttons are off and say why.
- Opens from the Cards tab and by typing `deck`. Number cards stay on the Cards tab.
- **Done when:** a card can be previewed, slotted and removed at desktop and phone width; nothing changes mid-fight;
  Escape closes; a test covers `deck`.

## Step 2: fast travel in the engine (Opus: saves and multiplayer)

- One list of destinations: area, arrival room, levels. Take the arrival rooms from the portal exits in
  `src/data/areas/midgaard.ts` before they go, and the titles and levels from `src/data/areas`.
- A place is open once any room of that area is in `state.visited`.
- Command `travel` (list) and `travel <place>`. Travel works from anywhere. Refuse in a fight ("flee first") or to a place
  not visited. Keep the existing too-hard warning (`src/engine/zones.ts`).
- Travel is not instant: it runs over several beats, like resting or searching, and ends at the zone's start.
- A group goes as decided in point 4 (`server/`).
- **Done when:** tests cover each refusal, the beats passing and being broken off, an old save, and a group.

## Step 3: the map pop-up (Sonnet)

Build it first without a picture, as a list of places with levels; it is useful on its own.

- New `src/components/WorldMap.tsx` on `Dialog`: unvisited places are not named, the current one is marked.
- Choosing a place asks "Travel to ...?" and sends `travel <place>`.
- Opens by typing `travel`, and from a button on the Map tab. The room minimap stays as it is.
- Hazard summaries need a line of text for each area, as data.
- **Done when:** it works by keyboard and by tap, at desktop and phone width.

## Step 4: the illustration (drawing session)

- Test one picture first: the local generator may not manage 2048 by 1536 or distinct landmarks.
- Monochrome charcoal and graphite, open space around each landmark, no lettering.
- Pins placed by percentage in data; pan and zoom with buttons and scroll or pinch.
- **Done when:** the owner has approved the picture and every pin sits on its landmark. The list stays as a fallback.

## Step 5: remove the portals (Sonnet, once the map works)

- Remove the `portal-room`, its exit from the altar, its objects and any help, guide or tip text that mentions it.
- Keep the `portal` mark itself: the way out of the Calibration Wing uses it.
- Move anyone saved in `portal-room` to the altar.
- **Done when:** the journey and scan tests pass and an old save standing in the room loads.

## Each step

Its own commit; `npx tsc --noEmit --noUnusedLocals` and the tests; one browser check at desktop and phone width on a
private server (`HANDOFF.md`); publish only with the owner's go-ahead.

# Description scan: decisions

Made 2026-12-08 by reading the 455 items of `scan-report.md` in context. **Nothing here is applied yet.** The test was what a
MUD player would expect: a sword called out matters, a quill does not. The open questions are in `scan-unsure.html`.

## One rule that settles most of it

- **A part answers with its whole.** `examine beard` by Odin's statue shows the statue; `examine coat` shows the dog. This
  settles the 183 "own description" items and most monster ones, with no new text.
- **Scenery answers plainly.** A word from the room's own description that nothing else claims (wall, floor, roof, stone,
  path, rafters) gets a short "nothing about it stands out", never "you do not see any".
- **No natural word is refused as unknown.** `smell`, `touch`, `turn`, `pry`, `ring`, `lift`, `pet`, `swim`, `jump` and
  `wake` get real answers; the rest of the 53 get a short sensible one.

## Fix

**Drops** (a weapon or token the text calls out; give each the stats of gear at the monster's level):

| Monster | Add |
| --- | --- |
| Goblin Scout | whistle, notebook (readable) |
| Orc Chief | club, oak-leaf crown |
| Orc Hunter | spear |
| Hobgoblin Reaver | saw-edged sword |
| Lost Warrior | sword |
| Queen's Champion | shield with the picture of the door |
| Web Runner | sword |
| Drow Warrior | sword |
| Priestess of the Mother | five-headed whip |
| Champion of the First House | spear |

**Things that need their own answer** (a player will type these): the note on the weapon shop counter; the glowing moss in
Cell 01; the thin line of smoke outside the east gate; the monocle on the refuse heap; the axe over the baker's oven; the
club under the Grubby Inn's bar; the chalk crosses in the goblin headquarters; the orcs lying in the sickroom; the medical
tools and the drain in the operating theatre; the pile in the Cave of Bones; the stone patients; the granite courtiers; the
statues in the Third House; the weapons on the weaponsmaster's walls; the whip propping the slave chamber door.

**Obvious commands**

- Open doors and gates that stand open say so (Temple, Chitin Vault, Exit Gate, Mountain, Thalos, City Entrance, Temple Doors).
- Every named water answers `drink`. Benches, beds and the armchair let you `sit` and rest.
- The ladder under the dump climbs. `turn` works on the valves and the winch.
- Stuck things say why (the note is nailed up, the jug is sunk in mud, the grate is wedged).

**Directions**

- `north` works at the graveyard grate, and `south` at the chapel door.
- The Forest Clearing says a path leads west, and none does: take "west" out.
- Add the missing direction to the 21 descriptions that leave an exit out.

**Out of date:** the notice board still says "the box in the temple". It should say the altar.

## Leave alone

- Figures of speech: "white as candle wax", "like lanterns", "a tail like a spear", rings on water, a bootlace tied in a bow.
- Small or passing things: pens, quills, inkpots, medals of bottle tops, scars, aprons, shirts, dead mice.
- Sounds and smells told only as atmosphere (a banging shutter, a creaking floorboard). `listen` already answers.
- Directions that describe a view (the desert, the watchtower, the nailed door, the chief's south wall).

## Size of the work

The one rule, the new words and the directions are a day's work for Sonnet. The new drops touch balance and suit Opus.

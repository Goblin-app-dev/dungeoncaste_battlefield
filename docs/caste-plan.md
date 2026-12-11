# Caste plan

Proposed 2026-12-08 from the owner's `dungeoncaste_handoff_v1.zip`, used as a guide, not imported. **Section 1 approved and built; the rest is not.** Breaking things no longer pays experience.

## Rules that stay

No classes. Experience comes only from miniatures, never from a kill. No dice, only percent chances. No sepia or cream.
Real starting HP in the story. Level 2 stays at 100 experience. Cards keep their current suit meanings.

## 1. Titles and tagline (Sonnet)

- No tagline: the owner had it removed from the title screen.
- A title from the level: Null (1), Pip (2 to 10), Court: Jack (11), Queen (16), King (21), Arcane (25), Sovereign (40 to 50).
- The suit in a title is the one the character's used cards add most to. It can change and locks nothing. No card, no suit.
- The AI announces each promotion. The title shows on the character card, the character list, `score` and `who`.
- Titles only: royal cards, skills and the Arcana work as they do now.
- Done when a new character reads Null Caste and five training miniatures at the altar make them Pip Caste.

## 2. The first wing (Sonnet; pictures go to the drawing session)

- Keep the eight rooms, their order and the way out to the temple.
- Add from the zip: a floor grate to pry, old newsprint (1961), a tin shiv, vines to climb, a healing draught.
- The vinegaroon (a whip scorpion) becomes the Null-Sweeper.
- The training bugs return, so nobody can run out of miniatures and be stuck.
- Done when `tests/calibration.test.ts` and `tests/journey.test.ts` pass.

## 3. Suit gear (Opus, because of balance)

- Twelve items, three a suit, for levels 2, 5 and 8, as data in `data/equipment.ts`.
- Anyone may wear any of them. Matching your suit adds a small bonus.
- Translate to the stats we have. Do not add new combat stats for them.

## Left out

Jokers and Outcaste, wear and repair, salvage, mail, guild bank, work orders, sound (there are no files), a second currency
(we have cryptic coins), 100 HP, suit locks. Rename "James Workshop", "Commissar" and "Inquisitor": too close to Warhammer.

## Open for the owner

1. Is the suit taken from your cards, as above?
2. Bonus for matching gear rather than a lock?
3. Keep the current wing and add details, rather than replace it?
4. Breaking a thing (a door, a lock) still pays experience. Keep that?

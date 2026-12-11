# Working on DungeonCaste

Read `HANDOFF.md` first, and only the sections the task needs. The owner decides game rules; ask only when a
choice is theirs and hard to undo.

## Save tokens and time

- **One feature, one session.** A long session re-reads its whole history on every step. When a feature is committed
  and the next one is unrelated, say so and suggest a new session. `HANDOFF.md` carries what it needs.
- **Read narrowly.** Search first, then read the lines that matter. Do not read a file again after editing it.
- **Put new content in data.** Rooms, monsters, items and achievements need no engine code and almost no reading.
- **Print only what decides something:**

  ```bash
  npx tsc --noEmit --noUnusedLocals
  npx vitest run tests/<file>.test.ts 2>&1 | grep -E "Tests|×|Error:|Expected|Received"   # while working
  npx vitest run 2>&1 | grep -E "Tests|×"                                                  # once, before committing
  ```

- **One browser check per feature**, reading page text. Take a screenshot only to judge layout, at desktop and phone
  width. Test on `http://[::1]:12000/`; the owner's saved game is on `localhost:12000`.
- **Run long jobs in the background** (art, downloads) and carry on.
- **Group the owner's small requests** into one change, one test run and one commit per feature.

## Which model

Tell the owner when the next task suits a different model, in one line at the end of a reply.

| Model | Use it for |
| --- | --- |
| Haiku | Text fixes, new rooms and items that copy an existing pattern, running the art script, small lookups |
| Sonnet | Most features that follow a pattern already here: a command, a panel, an achievement track, tests |
| Opus | New systems and anything costly to get wrong: the multiplayer server, saves, combat balance, court cards, bugs that survived two attempts |

Move up if two attempts at the same problem fail. Move down once the design is settled and what is left is filling in.

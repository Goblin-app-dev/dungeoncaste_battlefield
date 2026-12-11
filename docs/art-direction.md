# Art direction

Set by the project owner on 2026-12-07: no sepia; mostly fantasy, with an undercurrent of technology, "like AI
produced fantasy".

## Pictures

The target is the black-and-white interior illustration of 1980s fantasy role-playing books.

- Pen and ink with dense cross-hatching, or ink wash and charcoal. Solid blacks take up much of the frame.
- One hard light from one side.
- Figures in motion: armour, weapons, monsters mid-lunge. Low or tilted viewpoints.
- Ruled black frames, which a figure may break out of.
- Pure black, white and grey. No cream paper, no brown, no tint.

The reference pictures are published, signed work. They are not in this repository and should not be copied.

The owner approved style v1 on 7 December 2026, from the chapel and the ghoul: rough charcoal and ink, a wide range of soft
greys, and large empty areas of grey haze. `art/finish.mjs` sets the tones, so CSS does not filter the pictures.

## Portraits

Every mob has `public/images/mobs/<id>.jpg`. Everyone of kind `npc`, and every face in `src/data/portraits.ts`, has
`public/images/people/<id>.jpg`. `tests/looks.test.ts` fails if one is missing. All are square, 512 pixels or more.

| State | Which |
| --- | --- |
| Style v1, drawn by `npm run art` | those named in `art/manifest.json` |
| The owner's own pictures, in use for now: cropped, turned grey and cut to 512 pixels | the first twenty in `src/data/portraits.ts` |
| Stand-ins: plain shapes, to be replaced | any other in `mobs`, and any other in `people`, that is not in `art/manifest.json` |

Their subjects are already in `art/subjects.mjs`, so `npm run art -- scholar` replaces a stand-in. Drawing one takes ten to
twenty minutes.

## Interface

Colours are variables in `src/styles/themes.css` and nowhere else; a test fails on any written in a component or another
stylesheet. There are three themes, chosen in the header and remembered in the browser (`src/app/theme.ts`):

| Theme | For |
| --- | --- |
| Midnight (the default) | Layered blue-greys instead of pure black, with softened accents. |
| Daylight | White panels on cool grey, for bright rooms. |
| High contrast | Low vision: white on black, plain letters, larger type, thicker edges. Only when chosen. |

- `tests/themes.test.ts` works out the contrast of every text and control colour on every ground. Midnight and Daylight meet
  the figures in WCAG 2.2 AA (4.5 to 1 for text, 3 to 1 for edges); High contrast is held to 7 and 4.5. That proves the
  colours and nothing else. It is not an audit, and not a claim of legal compliance.
- No sepia: the test also fails if a ground, a line or plain text is warmer than it is cool.
- Nothing is told by colour alone. People are round and foes are square, the chosen portrait has a tick, and every number
  behind a bar is written out or in the button's label.
- Everything works from the keyboard, the focus ring has its own colour (`--focus`), and animation stops for anyone who has asked for
  less motion.

The owner asked for an easy, traditional computer font: the story and what the system counts are in JetBrains Mono (in `public/fonts`, Latin letters only), and buttons and lists in Tahoma. Boxes and colour keep the system's voice apart. `--signal`
means the system is speaking, or something is chosen.

### Etched Terminal Fantasy UI Theme

All character panels, tables, paper-doll equipment slots, room loot cards, and tactical HUD controls follow the **Etched Terminal Fantasy** aesthetic:

- **Surfaces:** Layered cool slates (`--ink` backplate, `--page` panel ground, `--page-raised` interactive cards, `--signal-wash` active selections). Never sepia or warm brown.
- **Frames:** Crisp etched double-line borders (`--rule` inner divider + `--rule-strong` interactive edge) with subtle corner ticks on primary sections, echoing 1980s pen-and-ink bookplates paired with a modern terminal console.
- **Typography:** Uppercase tracked `JetBrains Mono` (`--font-machine`) for section headings, numeric columns, keycaps, and status badges; clean `Tahoma` (`--font-ui`) for descriptions and labels.
- **Iconography:** Unified `1.75px` monochrome line-art SVGs (`src/components/Icons.tsx`) colored exclusively through theme tokens (`--blood` weapons/HP, `--signal` armour, `--skill` jewels/magic, `--aid` spirit, `--hit` food, `--gold` keys & CR).
- **Non-blocking docking:** The Character Menu docks beneath the Room Art rather than covering portraits behind a modal veil, so items and CR can be dragged directly from Tab 4 onto player portraits.

### The combat window

The colours follow ROM's defaults (`fight_yhit`, `fight_thit`, `fight_ohit`), which many MUDs kept.

| Line | Colour |
| --- | --- |
| Your blows | green, `--hit` |
| Blows on you, and falling | red, `--blood` |
| Other people's fights | yellow, `--ally` |
| Royal skills, bleeding and burning | violet, `--skill` (ROM uses white, which the plain text already is) |
| Healing and shields | aqua, `--aid` |
| Misses | grey |
| A kill | bold |

The engine says which a line is when it writes it (`LogTone`); nothing reads the words to find out.

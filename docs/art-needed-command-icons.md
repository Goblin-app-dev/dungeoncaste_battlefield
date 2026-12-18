# Command icons: art needed

The buttons under a room's text (Look, Scan, Search Room, Affects, Areas, Recall, Get All, Rest...) reuse small
line icons drawn for other things: Scan and Search Room share one picture, Look uses the lore icon, Areas the
tracking icon. Each command wants a picture of its own, in the style of the skill icons.

## Style (LOCKED — UI / COMMAND / SKILL ICONS)

- **Base:** Raw, gritty hand-drawn greyscale graphite and charcoal pencil sketch on a flat, solid dark charcoal
  background (#161618). Visible hatching, cross-hatching, and thin hand-inked dark outlines everywhere. NO clean
  vector fills, NO smooth airbrushed digital painting, NO pure digital white highlights (shade pale highlights in
  ivory/grey).
- **Color:** 90–95% monochrome cool greyscale. Add a single selective, translucent watercolor splash to ONE small
  detail per icon, with uneven wet pigment pooling (richer and more saturated in part of the splash, fading softly
  so the raw pencil hatching always shows through — never flat opaque paint or edge-to-edge coloring).
- **Light sources:** Whenever an icon includes a lantern, candle, flame, or other light source, ALWAYS add a warm
  amber-gold watercolor splash inside/around the light (translucent pooling pigment, no digital bloom or neon glow).
- **Composition:** Tangible, weathered medieval artifacts with bold silhouettes readable at 20–32 px, upper-left
  lighting, filling ~70% of each cell with wide empty padding.
- **Strictly NO** neon glows, NO colored auras, NO halos, NO grid lines, NO frames, NO borders, NO floor shadows,
  NO scenery, NO text or labels.

## Delivery

One object per icon, no lettering, sliced to 128x128 WebP into `public/images/skills/` (or
`public/images/commands/`), readable at 20 px. This locked style supersedes the earlier `@basic_white_equip_style`
light-ground look for these icons.

| # | File name | Command(s) | What to draw |
| --- | --- | --- | --- |
| 1 | look.webp | Look, Examine, Inspect | An open eye above a small page corner |
| 2 | scan.webp | Scan | A spyglass pointing out, short sight-lines fanning from it |
| 3 | search.webp | Search Room | A magnifying glass over scattered floor stones |
| 4 | read.webp | Read | An open book with a ribbon |
| 5 | affects.webp | Affects | A small buckler with three faint rings around it |
| 6 | areas.webp | Areas, Map, Travel | A folded map with a compass pin |
| 7 | recall.webp | Recall | A glowing altar stone with a rising thread of light |
| 8 | get-all.webp | Get All, Get, Take, Loot | A hand sweeping coins and a sack together |
| 9 | rest.webp | Rest | A bedroll under a small lantern |
| 10 | meditate.webp | Meditate | A seated figure outline with a calm halo |
| 11 | stand.webp | Stand | A figure rising from a crouch, one boot planted |
| 12 | drink.webp | Drink | A corked draught bottle, half full |
| 13 | shop-list.webp | List, Buy, Sell | A hanging shop sign with a coin |
| 14 | exit.webp | Go, Enter, Climb | An open doorway with a step leading through |
| 15 | open.webp | Open, Unlock | A key in a lock |
| 16 | pick.webp | Pick | Two lockpicks in a keyhole |
| 17 | attack.webp | Attack, Kill | Two crossed blades |
| 18 | stealth.webp | Hide, Sneak | A hooded face half in shadow |
| 19 | pull.webp | Pull, Push, Lever | A wall lever, handle thrown over |
| 20 | offer.webp | Offer miniatures | A small bound miniature on an altar dish |
| 21 | talk.webp | Talk, Ask, Greet | Two speech marks over a hand held open |
| 22 | group.webp | Group, Follow | Three small figures side by side |

Notes: the six stats and 49 skills already have pictures. These 22 are only for the grid and card buttons. Once the
sheet arrives, `commandIcon()` in `src/components/ActionPanel.tsx` maps each verb to its file.

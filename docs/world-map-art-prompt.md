# World map: art prompt

Matches the current world map (`public/images/world-map.jpg`) and the art direction in `docs/art-direction.md`.
Layout follows `docs/world-map-template.svg`. Paste the prompt; then, if the tool takes a reference, give it the current
world map and the template.

## Prompt

> A hand-drawn illustrated fantasy world map, seen from a high three-quarter aerial angle, in rough charcoal and graphite
> pencil with ink linework and soft grey wash. Pure black, white and grey only: no colour, no sepia, no cream or tan paper
> tint, no parchment texture. Wide range of soft greys, solid blacks in the deepest shadows and crevices, and large areas
> of empty grey haze between regions. Cross-hatching for cliffs, mountains and shadow; loose stippling for plains and
> sand. One hard light from the upper left. The style of a black-and-white interior illustration from a 1980s fantasy
> role-playing book, slightly worn and grainy, as if scanned from a sketchbook.
>
> Wide 3:2 landscape. No lettering of any kind: no labels, no title, no compass, no legend, no banners, no signs. Zones
> are drawn as landmarks and terrain, joined by thin winding roads and paths that lead from one zone to the next. Leave
> a clear, uncluttered patch of ground at each zone's location (about a tenth of the width) so labels and markers can sit
> on top later.
>
> Layout, west to east and north to south:
> - Far west, a chain along one coast road: a walled central city (Midgaard, a fortified town with a chapel spire) with
>   training yards, then west of it a ruined watchtower and graveyard (the Western Marches), then dense dark forest
>   (Haon-Dor), then a salt-flat coast with a fishing village and a wrecked ship (Saltreach). Sewer grates and a river
>   drain south of the city.
> - East of the city, an open plain with a small mud-hut town (Miden'Nir) at its centre. Roads fan out from it to a
>   burrow-village of gnomes, a desert town with palms and a sunken arena (Ylsrim), a snowbound mountain pass
>   (Blizzard Pass), an orc stockade of spiked palisades, and beyond that a cracked canyon with glowing fissures
>   (Elemental Canyon).
> - South of the plain, mine entrances in a hillside (the Old Mines) lead to a dwarven gate carved into a mountain.
>   Around the mountain: a god's house floating on a cloud and held by a chain (Redferne's), a tall black obsidian spire
>   (the Sorcerer's Tower), a lonely keep on a high ridge above a grey sea (Mahn-Tor), a buried city of columns and
>   arches (the City Below, near a ruined cliff-top city called Thalos).
> - South of Mahn-Tor's keep, a mist-draped boggy moor with standing stones and trolls (Trollmoore). East of it, a
>   bleached, cracked, empty wasteland (the Waste). Further east, a huge toy warehouse with oversized rusted dolls
>   (the Toymaker). South of the wasteland, a glowing mushroom cavern (the Pale Deep), then a war-torn land of shell
>   craters, barbed wire and concrete bunkers (the Iron Front), and at the far south-east edge a frozen mountain-top giant
>   fortress (Frostpeak Citadel).
> - The sea runs along the west and south-west edges with a few small ships. Mountains along the north.
>
> Keep every region clearly separate and readable, each distinct in silhouette, nothing cut off at the edges.

## Notes

- Ask for 2720 x 1814 or similar (3:2); the game crops and scales it, and zone markers are placed over it afterwards in
  `src/data/destinations.ts` (`map: { x, y }` in percent).
- Do not let the tool add text: lettering is drawn by the game.
- If a generated map drifts to colour or parchment, add "monochrome, black and white only, no paper texture" and
  regenerate.

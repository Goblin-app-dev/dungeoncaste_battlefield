# Item icons to make in Gemini

Paste the prompt below into Gemini with image generation on. It makes sheet 1; answer "next" for each of the other four.
Save the sheets as `sheet-1.png` to `sheet-5.png` in `art/inbox/icons`, then run `node scripts/import-gemini.mjs`. Each cell is cut out by its place on the sheet, so the order matters.

```text
I need 41 inventory icons for a dark fantasy role-playing game, made as five image sheets. Make sheet 1 now as one image. Each time I say "next", make the following sheet as a new image in exactly the same style.

LAYOUT, the same for every sheet
- One square image, the highest resolution you can make, holding a 3 by 3 grid of nine equal cells.
- One item per cell, in the order listed: left to right, top row first.
- Each item is centred, fills about 75% of its cell, and has wide empty space around it. Nothing touches or crosses into another cell.
- The background is one flat pure white (#FFFFFF) over the whole sheet. No grid lines, frames, panels, shadows, reflections, glow or scenery.
- No text, numbers, labels, logos or watermarks anywhere, including on the items.

STYLE, the same for every item
- Hand-painted digital illustration, premium fantasy RPG inventory art: rich colour, crisp highlights, soft shading, believable worn materials.
- A thin, unbroken dark outline around every item, so that it stands out from the white.
- Light from the upper left. Front view unless the item says otherwise.
- It must still read clearly at 64 pixels: a strong simple outline and a few bold details.
- Pale items are shaded in ivory and grey, never pure white.
- The item only: no person, no body, no mannequin, no hands.

LEG WEAR RULE (all of sheet 1, and items 1 to 3 of sheet 2)
These are worn on the legs. Never show boots, shoes or feet. Trousers are empty and end in open hems. Shin guards end at the ankle.

SHEET 1
1. Brown leather trousers, stitched seams, laced at the waist, legs hanging straight.
2. Black oiled leather trousers, small buckled straps round the thighs.
3. Loose grey-green woollen trousers, drawstring waist, patched knees.
4. Flowing deep purple silk trousers, gathered at the ankle, gold sash at the waist.
5. Dark brown leather trousers covered in rows of round steel studs, wide belt.
6. Trousers of overlapping bronze and steel scales, leather belt.
7. Worn blue denim jeans, pale at the knees.
8. Polished steel plate thigh guards joined to round knee plates, hanging from a leather belt and ending at the knee.
9. A pair of curved iron shin guards side by side, each one tall plate with a pointed knee, leather straps behind.

SHEET 2
1. A pair of shin guards of glossy black volcanic glass, sharp edges, leather straps behind.
2. A pair of thick shin guards carved from rough grey stone, bronze rivets, leather straps behind.
3. Two wide shining platinum thigh bands, each an open ring, engraved with a single eye.
4. Tall black leather riding boots, low heels, small steel spurs.
5. Crude boots of thick warty green-grey troll hide, sewn with heavy cord.
6. Soft black satin slippers with pointed toes, each trimmed with a row of small silver bells.
7. Tall supple boots of pale grey snakeskin with a fine scale pattern.
8. Soft low ankle boots of grey felt and brown suede, thick felt soles, a drawstring.
9. Scuffed modern running shoes, white and red, with laces and no brand marks.

SHEET 3
1. A cracked porcelain doll face mask, rosy painted cheeks, black empty eye holes, leather straps at the sides.
2. A plain spear, long ash shaft, broad leaf-shaped steel head, lying diagonally from corner to corner.
3. A wooden crossbow with a steel bow, taut string and iron trigger, seen from above at an angle.
4. A plain faded grey cotton T-shirt with a washed-out abstract smudge of a print on the chest.
5. A slender stiletto dagger, needle blade of dark violet glass with one bright star shining inside the blade, silver hilt, lying diagonally.
6. The left half of a steel breastplate, leather straps where the right half should be, a row of bottle tops pinned on it like medals.
7. A finger ring of tarnished silver holding one large lustrous grey pearl.
8. A crude helmet of weathered grey driftwood staves held by riveted iron bands, with a little green weed on it.
9. Chest armour of layered plates of warty dark green troll hide riveted over blackened iron.

SHEET 4
1. A helmet made of a bleached beetle shell welded to cold grey iron, small blue sparks along the seam.
2. A pair of brass clockwork gauntlets with jointed fingers, open gears and wound springs on the backs.
3. A heavy brass pocket watch with its lid open, pale dial, black hands, no numerals, short brass chain.
4. Chest armour of dense chalk-pale bone plates, overlapping like the shell of a cave insect.
5. A finger ring of smooth pale bone set with one huge glossy black glass lens like an eye.
6. A dull grey steel First World War helmet with a wide flat brim, dented and scratched, muddy leather chin strap.
7. A First World War bolt-action rifle of walnut and grey steel, long bayonet fixed at the muzzle, spattered with mud, lying diagonally from corner to corner.
8. First World War body armour of thick blackened steel: a breastplate with three hinged plates overlapping below it.
9. A blackened iron military medal, a round wreath with crossed rifles, hanging from a worn striped ribbon.

SHEET 5 (five items; leave the last four cells plain white)
1. A massive breastplate of pale blue frozen iron, rimed with frost and hung with small icicles.
2. A colossal two-handed war hammer with an iron-banded head of solid blue ice, rimed with frost, lying diagonally.
3. A long sash belt of shiny deep red silk, tied in a knot, with tasselled ends.
4. A brown leather neck guard collar, stitched edges, brass buckle.
5. Dark brown leather ankle boots covered in round steel studs.

Make sheet 1 now.
```

The cells follow the order of `ICONS` in `art/icons.mjs`, nine to a sheet, so cell n of sheet s is icon `(s - 1) * 9 + n`.

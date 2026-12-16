# Rooms and portraits to make in Gemini, for the areas up to level 10

Written by `node scripts/gemini-pictures.mjs --to-level 10`: do not edit it by hand. 100 places and 51 portraits are missing, and 10 places were drawn before their text changed.
Areas: Midgaard, Calibration Wing 10023, The Western Marches, Haon-Dor, Saltreach, The Plains and Miden'Nir, the sewers, The Orc Enclave, Blizzard Pass, Ylsrim, Gnome Village. Each batch keeps to one area where it can.

1. Start a new chat and attach `public/images/rooms/chapel.jpg` and `public/images/mobs/ghoul.jpg`, the two approved pictures.
2. Paste the opening text for places or for portraits.
3. Paste one batch, and say "next" until it is done. Start a new chat for each batch, so that the style does not drift.
4. Save the batch into a folder of its own in `art/inbox`, named as the batch is: `low-places-1`, `low-portraits-1`. The names Gemini gives do not
   matter, only that the pictures are saved in order. To redo one, or bring in part of a batch, name files by number, as in `4.png`.
5. `node scripts/import-gemini.mjs` puts them in the game under the names listed below each batch. Do not write this list
   again until the pictures made from it are in, because the batches would no longer match.

## Opening text for places

```text
I need wide pictures of places for a dark fantasy game, one image for each numbered scene I give you. The two attached pictures are from the same game. Match their drawing style exactly: the same charcoal, the same roughness, the same light. Do not copy what they show.

STYLE: A rough charcoal and black ink sketch. Compressed charcoal scribbled in fast, overlapping, visible strokes, with loose broken black ink contour lines drawn over the top and grey charcoal dust smudged by hand between them. The marks are coarse and unfinished, strokes overrun the edges of things, and some areas are only a few angry lines.
CAMERA: Wide view at the eye level of a person standing in the doorway, natural perspective. The place is deserted.
MOOD: Grim, bleak and oppressive. The deepest shadows are heavy black charcoal with no detail in them, and between black and white lies a wide range of soft smudged mid greys. Large quiet areas are left empty, only flat grey charcoal haze with no lines in it, so the subject stands alone. One weak cold light comes from the upper left and only grazes the nearest rough surfaces. Everything is old, damp, cracked, worn and neglected. Something is wrong here.
FINISH: Strictly black, white and neutral grey. The picture runs off all four sides, with no border, frame or margin. Hand drawn on rough paper by someone who was really there.

RULES
- Shape: very wide, 21:9. Keep everything that matters away from the top and bottom edges, which are trimmed a little.
- No colour at all. No text, numbers, signatures, borders or watermarks.
- Each scene is one separate image, never a grid or a collage.
- No people, creatures or bodies, unless the scene names them.
- "You" in a scene is the viewer, who is never seen.

I will paste a list of scenes. Make only number 1, then wait. Each time I say "next", make the following number in the same style.
```

## Opening text for portraits

```text
I need portraits of monsters and people for a dark fantasy game, one image for each numbered scene I give you. The two attached pictures are from the same game. Match their drawing style exactly: the same charcoal, the same roughness, the same light. Do not copy what they show.

STYLE: A rough charcoal and black ink sketch. Compressed charcoal scribbled in fast, overlapping, visible strokes, with loose broken black ink contour lines drawn over the top and grey charcoal dust smudged by hand between them. The marks are coarse and unfinished, strokes overrun the edges of things, and some areas are only a few angry lines.
CAMERA: Head and upper body only, close and large, filling most of the height, cut off at the chest by the bottom edge, seen slightly from below, facing the viewer, centred. Black scribbled charcoal close behind it thins out into empty grey haze at the sides.
MOOD: Grim, bleak and oppressive. The deepest shadows are heavy black charcoal with no detail in them, and between black and white lies a wide range of soft smudged mid greys. Large quiet areas are left empty, only flat grey charcoal haze with no lines in it, so the subject stands alone. One weak cold light comes from the upper left and only grazes the nearest rough surfaces. Everything is old, damp, cracked, worn and neglected. Something is wrong here.
FINISH: Strictly black, white and neutral grey. The picture runs off all four sides, with no border, frame or margin. Hand drawn on rough paper by someone who was really there.

RULES
- Shape: square, 1:1.
- No colour at all. No text, numbers, signatures, borders or watermarks.
- Each scene is one separate image, never a grid or a collage.
- One figure only, unless the scene says otherwise.
- If a scene says the whole creature must be seen, show all of it with space around it.

I will paste a list of scenes. Make only number 1, then wait. Each time I say "next", make the following number in the same style.
```

## Places

### Low Places 1

```text
1. The snowline on a mountain road, brown plains behind and deep snow ahead, with a window cut in the cliff beside the road and frozen crags above.
2. A blinding whiteout of driving snow, with one leaning marker post just visible.
3. Two ancient pillars stand alone in the storm with nothing on either side of them. Between them hangs a lattice of ice, fine as lace, and no wind has broken it. The snow does not fall within an arm's length of the gate.
4. The snow simply stops, and so does the ground. A blue-black crack drops away at your feet, deeper than the light goes. The wind swirls back over the edge and pushes at you from every side.
5. Walls of blue ice rise on both sides to a thin line of sky. The snow on the floor is packed hard, as if by feet. To the east the ice gives way to cut stone, the corner of something very old that the glacier has not managed to crush.
6. An ancient square temple under a glacier, ice for a roof. Four big stone reliefs on the walls show a flame, a wave, a mountain and a whirlwind.
7. The trail narrows and climbs, with the rock on one side and white air on the other. It passes the mouth of a cave half filled with drifted snow. Something has been going in and out, and the prints are longer than your forearm.
8. The pass squeezes between two chimneys of frosted rock and goes up in tight switchbacks. The wind comes through in gusts that could take you off your feet. You learn to wait for one to end and climb before the next.
9. A fork in a snowy mountain pass, one way climbing to a ridge and the other dropping out of sight, snow blowing across both.
10. The walls of the ravine cut off the wind as if someone had shut a door. In the quiet, small hardy plants grow out of the rock, and wintergreen shows dark against the snow. A little temple stands at the eastern end.
```

Save as: 1 `rooms/blizzard-pass-pass.jpg` · 2 `rooms/blizzard-pass-blizzard.jpg` · 3 `rooms/blizzard-pass-gate.jpg` · 4 `rooms/blizzard-pass-crevasse.jpg` · 5 `rooms/blizzard-pass-bottom.jpg` · 6 `rooms/blizzard-pass-elemental.jpg` · 7 `rooms/blizzard-pass-pass2.jpg` · 8 `rooms/blizzard-pass-n-pass.jpg` · 9 `rooms/blizzard-pass-pass3.jpg` · 10 `rooms/blizzard-pass-ravine.jpg`

### Low Places 2

```text
1. A small open temple of snow-covered stone on a mountainside, a surveyor’s pack and ice pick propped by a pillar, and a smooth ice chute dropping away at the back.
2. The path is a ledge here, with a sheer drop beside it. Bitter cold comes down from the heights, and then, between one breath and the next, a wave of warm air comes up from below. The snow at the edge has begun to drip.
3. The end of a high snowy pass where the snow thins to wet grass, with a green valley of oaks opening out below.
4. A broad meadow lies between oaks and pines, as warm as early summer.
5. Arched masonry spanning a brisk mountain stream fed by melting rime. The ice chute from the Snow Temple terminates into the embankment here.
6. Silt and gravel slope down to the stream beside the footings of the bridge. Warm water and cold run side by side here without mixing, and the surface bends where they meet, so that the stones beneath seem to move.
7. The leaves are amber and the ground is thick with them. It might be any autumn wood, but for the frost: it clings to the north side of every oak, hard as glass, in air that is quite warm.
8. A waterfall drops out of the mist into a basin of rock. Then it meets the pool, which is warm, and melts again. The noise is like glass breaking, for ever.
9. Someone once quarried here and left in a hurry. The scaffolding still stands against the broken mounds of stone, and a coffer lies among the tools. An old marker names a village that is not on any map you have seen.
10. A spring rises quietly in the middle of the clearing and keeps the grass green and tall all round it. The air is mild, and the only sound is water. It takes you a moment to notice how strange that feels.
```

Save as: 1 `rooms/blizzard-pass-snow-temple.jpg` · 2 `rooms/blizzard-pass-s-pass.jpg` · 3 `rooms/blizzard-pass-e-pass.jpg` · 4 `rooms/blizzard-pass-valley.jpg` · 5 `rooms/blizzard-pass-bridge.jpg` · 6 `rooms/blizzard-pass-stream.jpg` · 7 `rooms/blizzard-pass-woods.jpg` · 8 `rooms/blizzard-pass-waterfall.jpg` · 9 `rooms/blizzard-pass-r-land.jpg` · 10 `rooms/blizzard-pass-grassy.jpg`

### Low Places 3

```text
1. Ancient holly closes round a small grove under the overhang of the ridge. Somebody has hung a garland here and laid a scimitar beneath it, with care. It is a grave, or a promise.
2. The trees creak and whisper in the wind, and there is no path at all. Holly bars the way on three sides, as dense as a wall and a good deal sharper.
3. Huge old trunks stand well apart here, with birds flitting between them and quarrelling about it.
4. Grain, herbs, dried fruit and a good many things of no known use fill the shelves of this little store. A bell on the door goes on ringing after it should have stopped.
5. The floor in front of the counter has been worn smooth by the boots of learners. Leather books with tired covers line the high shelves.
6. Chalk circles cover the boards of this long, bare hall. A straw man stands in the biggest of them, with a patch on every place that matters.
7. A dusty lane climbing into a village of small round-roofed cottages, all alike, with a low gate at the bottom.
8. A small village green with a tarnished brass sundial in the middle, ringed by round-roofed cottages.
9. The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing. One board sits higher than the rest.
10. A workshop crowded with bellows, copper coil and a bench humming with something overcharged. A surveyor's ledger sits level on a folded newspaper.
```

Save as: 1 `rooms/blizzard-pass-shady.jpg` · 2 `rooms/blizzard-pass-woods2.jpg` · 3 `rooms/blizzard-pass-woods3.jpg` · 4 `rooms/blizzard-pass-store.jpg` · 5 `rooms/blizzard-pass-training.jpg` · 6 `rooms/blizzard-pass-practice.jpg` · 7 `rooms/gnome-entrance.jpg` · 8 `rooms/village-green.jpg` · 9 `rooms/gnome-commons.jpg` · 10 `rooms/tinker-workshop.jpg`

### Low Places 4

```text
1. A path follows the stream below the village. The water runs very clear over stones laid in a pattern. The air smells of struck flint.
2. An old weir crosses the stream in a broken line, its stones slick and some of them missing. A small roof shows through the trees on the western side.
3. The hut is one room, and most of it is workbench. Springs, files and half-made things lie in neat rows, and there is only one stool. A reinforced strongbox has been pushed as far under the bench as it will go.
4. A wide field of very tall grass with narrow mouse runs all through it, and a throne of sticks and bent spoons in a trampled ring at its centre.
5. An iron gateway closes the road above the village. Clockwork stands on each side of it, polished, upright and perfectly still, until you notice that both heads have turned to keep you in view.
6. Old garden terraces climb the hill behind the gateway, steep and choked with bramble. Nobody has used this way for years, and the thorns have had time to plan.
7. The chief's hall: a low timbered room with a long table covered in drawings of the shaft, each sealing it a different way.
8. The mouth of a small mine shored with cedar timbers, iron spikes and a set of narrow rails running in over wet slate.
9. A low mine chamber ankle deep in rusty water, with round brass grates in the floor and copper suction pipes up the walls.
10. A flooded mine drift with half-sunk ore carts and slick slate ledges, and a bright vein of copper ore in the wall above the water.
```

Save as: 1 `rooms/stream-path.jpg` · 2 `rooms/stream-crossing.jpg` · 3 `rooms/hermit-hut.jpg` · 4 `rooms/mouse-meadow.jpg` · 5 `rooms/iron-gateway.jpg` · 6 `rooms/overgrown-path.jpg` · 7 `rooms/chief-hall.jpg` · 8 `rooms/mine-adit.jpg` · 9 `rooms/drainage-sump.jpg` · 10 `rooms/flooded-seam.jpg`

### Low Places 5

```text
1. A tall narrow mine shaft with huge leather and brass bellows pumping beside a thin plank catwalk.
2. A vaulted granite mine gallery with two lines of cart rails, small ore carts on them, and veins of copper ore in the walls.
3. A zigzag ramp of crushed granite in a mine, with tipped-over slag barrows and rusted lantern hooks along it.
4. A slate-lined mine alcove stacked with small sealed powder kegs, a brass assay scale on a shelf.
5. A plank platform with big iron cable winches on the edge of a deep mine chamber, a suspended catwalk crossing to the far side.
6. A huge round chamber bored out of solid rock, spiral drill grooves all the way up its walls and heaps of broken stone on the floor.
7. The edge of an ancient oak wood by the sea, the last trees bent hard inland and crusted with salt. Wind-flattened bracken and sea grass run down toward grey water.
8. A long back of granite, scoured bare by the wind, looks down on Saltreach: a handful of sod roofs, one thread of smoke, and a grey harbour with too few boats in it.
9. The green of a tiny fishing village: a patch of salt-bitten grass with a stone well and an iron fire basket, ringed by low stone cottages with turf roofs and bolted shutters.
10. Stone cabins crowd so close that their sod roofs nearly touch over the alley. The storm shutters are bolted from inside, and somebody has chalked a tally of days on one door. Barrels of brined herring line the walls, sweating salt.
```

Save as: 1 `rooms/ventilation-shaft.jpg` · 2 `rooms/ore-gallery.jpg` · 3 `rooms/slag-switchback.jpg` · 4 `rooms/blasting-locker.jpg` · 5 `rooms/hoist-platform.jpg` · 6 `rooms/mine-shaft.jpg` · 7 `rooms/saltreach-verge.jpg` · 8 `rooms/saltreach-ridge.jpg` · 9 `rooms/saltreach-square.jpg` · 10 `rooms/saltreach-cottages.jpg`

### Low Places 6

```text
1. A narrow footpath climbing through wind-bent bracken along a bare sea headland, a cliff edge on one side and a fishing village small in the bay below.
2. The rafters are black with a hundred years of alder smoke. Racks of split fish swing over the salt bins, turning slowly, though you feel no draught.
3. A long sea-wall of huge worn granite blocks, its top slick with weed, waves breaking over one side and still grey harbour water on the other.
4. Driftwood frames stand in rows across the mud, hung with hemp nets. They should be drying.
5. Greased timber skids run down the shingle into the surf. The skiffs that should sit on them lie broken on the gravel instead, every hull stove in from below.
6. A granite pier runs out into deep water, and the waves go straight over it. Iron spikes jut from the edges where the boats once moored. Most are bent the same way: seaward, as though something had pulled.
7. High promontory overlooking the entire bay. An iron basket cradles an eternal watch-fire whose tarnished brass mounting ring bears the cold-stamped mark 10023.
8. Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor. Glowing anemones cling to overhead limestone.
9. Black basalt teeth show between the surges and vanish again. The ribs of old ships are wedged among them, picked clean.
10. A basalt arch as high as a temple stands half drowned, and the sea goes in under it and does not seem to stop. Whale ribs lie cracked across the floor of the cave. Whatever broke them had a use for the marrow.
```

Save as: 1 `rooms/saltreach-headland.jpg` · 2 `rooms/saltreach-smokehouse.jpg` · 3 `rooms/saltreach-causeway.jpg` · 4 `rooms/saltreach-nets.jpg` · 5 `rooms/saltreach-slipway.jpg` · 6 `rooms/saltreach-jetty.jpg` · 7 `rooms/saltreach-watchfire.jpg` · 8 `rooms/saltreach-cave.jpg` · 9 `rooms/saltreach-reef.jpg` · 10 `rooms/saltreach-arch.jpg`

### Low Places 7

```text
1. A collapsed timber watch post built into a wall of spiked logs and wire, with a row of poles carrying skulls that all face inward.
2. A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.
3. A timber signal tower has come down across the thorns, and the thorns have taken it. One long observation beam still points at the sky. Nobody lit one.
4. Rows of apple trees stand black and dead in scorched earth, and every one of them is heavy with fruit. The apples are pale, perfect and cold to the touch. No bird has been at them.
5. Goblin rope-bridges sway between the high branches, braided from bark, hair and stolen harness. The planks creak under your weight, which the goblins have certainly thought of.
6. Pens of sharpened briar and split rail crowd under the trees. The ground inside is trodden to paste and scattered with bones chewed to splinters. It stinks of wet fur, and the gates are tied from the outside with very good knots.
7. Supply wagons from Midgaard have been tipped over and dragged into a wall across the trail. Torn sacks and broken wheels fill the gaps. One wagon still rests on its axle, and something square and iron is pinned under it.
8. A narrow shelf of wet shale on the lip of a ravine filled with mist, with broken wagons just visible at the bottom.
9. A causeway of logs runs just under the surface of the black water. You cannot see it, only feel for it with your feet.
10. A dripping limestone cave with a wide natural stone basin of black water in the middle and a rough passage leading on behind it.
```

Save as: 1 `rooms/orc-shrine.jpg` · 2 `rooms/orc-crawlway.jpg` · 3 `rooms/watch-tower-ruin.jpg` · 4 `rooms/inn-orchard.jpg` · 5 `rooms/canopy-walk.jpg` · 6 `rooms/worg-den.jpg` · 7 `rooms/wagon-graveyard.jpg` · 8 `rooms/ravine-ledge.jpg` · 9 `rooms/mud-ford.jpg` · 10 `rooms/cave-cistern.jpg`

### Low Places 8

```text
1. A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone. A low electrical hum vibrates faintly through the rock floor.
2. A low brick sewer chamber where black water slides over a long stone weir into a lower channel. An iron rung ladder climbs the wall to a round shaft.
3. A round brick cistern drained dry, with a cracked mud floor, high-water stains on the wall, a tool rack, and an iron rung ladder going up to a hatch.
4. A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth. Seven empty pegs line the oak rack above a worn bench, each peg numbered cleanly beneath two remaining cloak hooks.
5. A small stone landing halfway up a spiral stair in an old tower, lit by narrow arrow slits. A long fresh scrape runs across the floor where something heavy has been dragged.
6. Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple. Thick, mist-hung evergreens crowd the eastern shore where a damp trail winds toward the Web-Forest's still pool.
7. Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.
8. Weathered headstones leaning in thistles on a gentle rise, draped in damp moss, with a drag trail through the dirt between them.
9. Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.
10. A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.
```

Save as: 1 `rooms/drill-yard.jpg` · 2 `rooms/sewer-weir.jpg` · 3 `rooms/sewer-dry-cistern.jpg` · 4 `rooms/warden-alcove.jpg` · 5 `rooms/mezzanine-landing.jpg` · 6 `rooms/watchtower-pond.jpg` · 7 `rooms/cemetery-nw.jpg` · 8 `rooms/cemetery-ne.jpg` · 9 `rooms/cemetery-w.jpg` · 10 `rooms/cemetery-e.jpg`

### Low Places 9

```text
1. Stone tombs split apart by the thick roots of an old oak that burst up through the flagstones, two of the graves standing open.
2. A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.
3. A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern. Caravan merchants rest beasts of burden near the stone basin.
4. Long tables of rough palm wood stand under awnings, and half of Ylsrim seems to be eating at them. The air is thick with cumin, mutton fat and fermented goat's milk. Nobody asks your business, though several people look at your purse.
5. A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.
6. Draughts from the cellar keep the forge-room cool enough to stand in. Scimitars, weighted maces and recurve bows hang along the limestone walls, every one freshly oiled against the grit.
7. Kaliid Road is the spine of Ylsrim, paved in sandstone worn smooth by boots and dromedaries.
8. A street of pale sandstone beside a tall church with heavy cedar doors, fine sand drifted against its foot.
9. A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.
10. Notices cover the walls of this round hall three deep: bounties, caravans wanting guards, caravans wanting finding. The newest are mostly the last kind.
```

Save as: 1 `rooms/cemetery-sw.jpg` · 2 `rooms/cemetery-se.jpg` · 3 `rooms/ylsrim-bazaar.jpg` · 4 `rooms/ylsrim-s-bazaar.jpg` · 5 `rooms/ylsrim-armory.jpg` · 6 `rooms/ylsrim-weaponry.jpg` · 7 `rooms/ylsrim-kaliid4.jpg` · 8 `rooms/ylsrim-kaliid3.jpg` · 9 `rooms/ylsrim-church.jpg` · 10 `rooms/ylsrim-adv-hall.jpg`

### Low Places 10

```text
1. The open top of a mud-brick desert watchtower with a low parapet, a big wheel of bronze and slate on a stand in the middle, and scrub and dunes to the horizon.
2. A wide desert street under strings of dried palm banners, with practice staves stacked by the arched door of a fighters’ hall.
3. Limestone pillars hold up a hall that smells of sweat, oil and liniment. Racks of weapons and benches for the wounded share the walls, and a sign-in ledger lies open by the door.
4. A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.
5. A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.
6. A desert street along the thick blank mud-brick wall of a bank vault, small whirls of dust at its foot.
7. The paving breaks up into hard earth and blown sand, and the city stops. Part of the western wall has fallen outward. Nobody has rebuilt it, and the desert has started to come in through the gap.
8. Dunes roll away in every direction under a sun that fills half the sky. The wind takes your footprints almost before you have made them. A patch of shadow to one side turns out to be a hole.
9. The crust gave way here and dropped into cool, hollow rock. After the dunes the shade feels like water.
10. A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.
```

Save as: 1 `rooms/ylsrim-tower.jpg` · 2 `rooms/ylsrim-kaliid5.jpg` · 3 `rooms/ylsrim-fighter-hall.jpg` · 4 `rooms/ylsrim-fighter.jpg` · 5 `rooms/ylsrim-arena-pit.jpg` · 6 `rooms/ylsrim-kaliid6.jpg` · 7 `rooms/ylsrim-kaliid7.jpg` · 8 `rooms/ylsrim-sand-room.jpg` · 9 `rooms/ylsrim-sand-hole.jpg` · 10 `rooms/ylsrim-pit-tunnel.jpg`

## Portraits

### Low Portraits 1

```text
1. A huge shaggy white yeti rearing up with its arms raised, ice in its fur and its mouth wide open.
2. A small sly leprechaun with a pointed beard, a battered buckled hat and an evil grin, snow on his shoulders.
3. A lean white hunter that you see only once it has started moving. No breath clouds in front of its face. The snow barely takes its prints.
4. A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes. Your own breath drifts toward it and does not come back.
5. Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest. Splinters break from its joints and ring on the floor.
6. A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving. Wet leaves close behind it without a sound.
7. An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip. The axe edge is bright from constant honing.
8. A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves. Frost climbs your boots while it decides.
9. A frost-bearded surveyor in a thick fur-lined coat leaning on an ice pick, squinting into the distance.
10. A small woman in three cardigans smiles at you over a counter heaped with grain and string. She has the look of somebody who has priced your boots already. "Feel free to browse, dear. If it ticks, put it back."
```

Save as: 1 `mobs/blizzard-pass-yeti.jpg` · 2 `mobs/blizzard-pass-seamas.jpg` · 3 `mobs/ice-stalker.jpg` · 4 `mobs/frost-wraith.jpg` · 5 `mobs/crevasse-golem.jpg` · 6 `mobs/vale-prowler.jpg` · 7 `mobs/orc-forager.jpg` · 8 `mobs/rime-archon.jpg` · 9 `people/surveyor-halv.jpg` · 10 `people/blizzard-pass-storekeeper.jpg`

### Low Portraits 2

```text
1. A very old man in round spectacles glances up as you come in, and marks his place with a finger. He looks as if a breeze would carry him off, and the dents in the counter are the shape of his fists. He has taught everybody who ever went up the cliff. He keeps a list, with two columns.
2. A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat. It keeps checking a spring knife that does not need checking.
3. A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders. Every few paces it stops, clicks, and looks again.
4. A tinker muttering over a sparking coil. Every spell is spoken aloud. The words it mutters come out slightly before its lips move.
5. A field mouse as big as a badger, and it has friends. It is far too bold for something so small. Its whiskers shake while it decides about you.
6. A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it. It grooms one paw and never takes its eyes off you.
7. The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. "Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here." The blueprints at his belt are stained with tea and grease.
8. A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up. Black oil weeps from the rivets along its spine.
9. An old gnome sits with her back to the sundial. She is watching the floorboards. She has the look of someone who has been waiting for help and has stopped expecting it.
10. A gnome scientist in two pairs of spectacles, his fingers black with ink, hunched over a ledger with a measuring rule.
```

Save as: 1 `people/blizzard-pass-mortimer.jpg` · 2 `mobs/gnome-skirmisher.jpg` · 3 `mobs/clockwork-sentry.jpg` · 4 `mobs/gnome-tinker-hexer.jpg` · 5 `mobs/field-mouse.jpg` · 6 `mobs/mouse-king.jpg` · 7 `mobs/chief-tinker-pipwick.jpg` · 8 `mobs/corrupted-bore-golem.jpg` · 9 `people/elder-nissa.jpg` · 10 `people/grimbottle.jpg`

### Low Portraits 3

```text
1. A young recruit of the Watch in a padded coat, holding a blunted blade the wrong way round, then the right way. The straps of the borrowed jerkin keep slipping. The recruit counts under their breath between swings.
2. A broad guard behind a practice kite shield, content to let you hit it all day. The rim is notched all the way round. Only the eyes show over the boss, and they are patient.
3. A lean guard with a long ashwood pike, who keeps you exactly as far off as they like. The butt of the pike rests in a well-worn hollow. The point never stops tracking your chest.
4. A barnacle-armoured sea-crab the size of a wash-tub with heavy chipped pincers and sea-foam frothing at its mandibles.
5. A wiry web-fingered sea-raider draped in wet bladderwrack, with pale unblinking eyes and curved bone barbs jutting from its forearms.
6. A chalk-white segmented sea-leech thick as a ship’s cable, rearing up with rows of glassy teeth ringing its sucker mouth.
7. A broad-shouldered scaled sea-fiend with coral-ridged forearms, flaring gills, and old iron boat-hooks lodged in its hide.
8. A gaunt salt-crusted sea-witch with webbed fingers and strings of dull shells and silver rattling at her throat.
9. A squat lantern-jawed amphibious brute plated with calcified barnacles, mouth gaping wide in sea spray.
10. A huge pale-eyed sea-serpent coiled beneath wet black stone, its ridged flanks scarred by bent iron harpoons and jaws wide with fangs.
```

Save as: 1 `mobs/watch-recruit.jpg` · 2 `mobs/watch-shieldbearer.jpg` · 3 `mobs/watch-pikeman.jpg` · 4 `mobs/salt-crawler.jpg` · 5 `mobs/kelp-stalker.jpg` · 6 `mobs/tide-leech.jpg` · 7 `mobs/reef-reaver.jpg` · 8 `mobs/foam-hag.jpg` · 9 `mobs/skerry-gulper.jpg` · 10 `mobs/brine-maw.jpg`

### Low Portraits 4

```text
1. A broad-shouldered older fisherwoman in an oiled wool jersey, salt-bleached braid over one shoulder, scarred hands holding a wooden net-needle and a heavy iron boat-hook.
2. A goblin that moves in step with the others, which goblins do not do. It will not hold still long enough to be counted. A bundle of short javelins rattles on its back.
3. A crow the size of a cat, watching you with a bright, unblinking eye. One eye is bright and the other is milk white. It hops sideways along the stone, keeping the good eye on you.
4. A mangy hound with teeth like old iron, the colour of the casks it noses among. Orange flakes fall from its jaw as it pants. It smells of old iron left out in the rain.
5. A heavy-shouldered shape in salt-stained Watch mail, dragging a notched broadsword across the stone. It stands its watch a beat behind the living. When it turns, the wall shows through its shoulder.
6. A towering Warden in dented plate, motionless under the great bell until a boot touches the top step. A low note comes from somewhere inside its chest. The belfry stones hum whenever it shifts its weight.
7. A lean middle-aged desert traveller in a patched dusty cloak and headscarf, a pack on one shoulder, looking sideways.
8. A stout bald armourer in a leather apron over bronze scale mail, a breastplate held under one arm.
9. A strong weathered woman smith with rolled sleeves and a bright headscarf, a curved scimitar resting on her shoulder.
10. A tall, very upright high priestess in plain heavy robes and a basalt sun pendant, one hand raised as she speaks.
```

Save as: 1 `people/maren-netmender.jpg` · 2 `mobs/goblin-skirmisher.jpg` · 3 `mobs/tower-crow.jpg` · 4 `mobs/rust-hound.jpg` · 5 `mobs/warden-echo.jpg` · 6 `mobs/hollow-bell-warden.jpg` · 7 `mobs/ylsrim-traveler.jpg` · 8 `mobs/ylsrim-max.jpg` · 9 `mobs/ylsrim-shiela.jpg` · 10 `mobs/ylsrim-priest.jpg`

### Low Portraits 5

```text
1. A giant of a warrior with long brown hair streaming behind him and enormous arms, in worn dirty battle armour.
2. A stocky, strongly built martial arts master in a plain belted wrap, both open hands held ready.
3. A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit. The sand moves a moment before it does.
4. A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap. A curved knife rides low on one hip.
5. A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step. Kael watches your feet and not your blade.
6. One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly. The smile arrives well before the knife.
7. A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it. Bramm plants both boots and waits for you to come to it.
8. A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip. The long point circles lazily, looking for a way in.
9. A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands. Every third word Zahara speaks, the lamps dip.
10. A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off. Heat shimmers from the plates across the chest.
```

Save as: 1 `mobs/ylsrim-roshd.jpg` · 2 `mobs/ylsrim-segata.jpg` · 3 `mobs/sand-viper.jpg` · 4 `mobs/dune-bandit.jpg` · 5 `mobs/kael.jpg` · 6 `mobs/desert-cutthroat.jpg` · 7 `mobs/bramm.jpg` · 8 `mobs/pit-pikeman.jpg` · 9 `mobs/zahara.jpg` · 10 `mobs/kiln-guard.jpg`

### Low Portraits 6

```text
1. A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen. A slow breath goes in, and the stance settles.
```

Save as: 1 `mobs/dojo-disciple.jpg`

## Places to draw again

Use the opening text for places. Each replaces a picture already in the game.

### Low Repaints 1

```text
1. The inside of a round ruined bell chamber at the top of a stone tower. One enormous old bronze bell hangs from a heavy beam in the exact middle of the room, a frayed rope below it. Broken arched windows circle the room from the far left to the far right, and a ragged nest of twigs and wire is wedged in one of them.
2. A small squat stone chapel with a dark wooden door and tiny black windows, standing at the end of a gravel clearing among black evergreen trees and a few leaning graves.
3. A narrow path leading straight into a dense dead evergreen forest, tall trunks crowding the far left and the far right, mist lying between them, long sagging strands of cobweb strung across the path from the trees on one side to the trees on the other.
4. A forest hollow roofed over with thick web, every trunk wrapped in silk, and long man-shaped silk cocoons hanging from the web on threads.
5. A huge dark hollow walled with layers of thick web, rows of swollen pale egg sacs hanging at the far end, dry husks and bones littering the floor.
6. The Crossroads on the Plains, in wide grass plains, with nobody in it. Four roads meet on the open plain, at a signpost taller than any reason for it.
7. A narrow dirt trail where open grass plain gives way to the first thin trees of a dark forest. Far off on the left, over the plain, the walls and roofs of a city sit low on the horizon.
8. A well-worn path opening into a clearing in a dark forest. An old wooden inn stands burned out in the middle of it, a little smoke still rising from its chimney, and a painted sign hangs crooked over the porch.
9. A path deep in a dark forest of old crooked trunks, bent all one way by the wind, the undergrowth thick on the far left and the far right. The path runs on ahead into deeper black wood.
10. A Crossroads in the Forest, in a dark goblin forest, with nobody in it. The trees seem to be closing in on you at this point, and you can barely see the sky through the thick branches above your head.
```

Save as: 1 `rooms/upper.jpg` · 2 `rooms/graveyard-end.jpg` · 3 `rooms/arachnos-edge.jpg` · 4 `rooms/arachnos-threads.jpg` · 5 `rooms/arachnos-lair.jpg` · 6 `rooms/plains-cross.jpg` · 7 `rooms/miden-trail.jpg` · 8 `rooms/miden-inn.jpg` · 9 `rooms/miden-deep.jpg` · 10 `rooms/miden-crossroads.jpg`

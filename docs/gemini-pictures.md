# Rooms and portraits to make in Gemini

Written by `node scripts/gemini-pictures.mjs`: do not edit it by hand. 295 places and 160 portraits are missing.

1. Start a new chat and attach `public/images/rooms/chapel.jpg` and `public/images/mobs/ghoul.jpg`, the two approved pictures.
2. Paste the opening text for places or for portraits.
3. Paste one batch, and say "next" until it is done. Start a new chat for each batch, so that the style does not drift.
4. Save the batch into a folder of its own in `art/inbox`, named as the batch is: `places-1`, `portraits-3`. The names Gemini gives do not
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

### Places 1

```text
1. You stand on the timber landing above the entrance hall. A scarred oak reception desk sits against the far wall with an open guest register and a brass bell.
2. Barrels stand along the walls of a low back room. In the middle of the floor, where no barrel has been put, is a heavy trapdoor.
3. You are in a brick cellar under the inn. The south wall was bricked up once, and has since been taken down from the other side, with the bricks in a neat stack.
4. Rows of narrow iron cots stand neatly made beneath racks of blunted ashwood pikes and dented kite shields. A ledger sits open on the duty desk, its ink fresh despite the dust on the windowsill. The training yard opens back outside.
5. A sunken oval fighting pit of raked pale sand, ringed by weathered limestone tiers. A heavy iron gate is set in the far wall and a brass bell hangs from a post beside the sand.
6. A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth. Seven empty pegs line the oak rack above a worn bench, each peg numbered cleanly beneath two remaining cloak hooks.
7. A small stone landing halfway up a spiral stair in an old tower, lit by narrow arrow slits. A long fresh scrape runs across the floor where something heavy has been dragged.
8. Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple. Thick, mist-hung evergreens crowd the eastern shore where a damp trail winds toward the Web-Forest's still pool.
9. Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.
10. Weathered headstones leaning in thistles on a gentle rise, draped in damp moss, with a drag trail through the dirt between them.
```

Save as: 1 `rooms/inn-reception.jpg` · 2 `rooms/grubby-back.jpg` · 3 `rooms/grubby-cellar.jpg` · 4 `rooms/training-barracks.jpg` · 5 `rooms/midgaard-arena.jpg` · 6 `rooms/warden-alcove.jpg` · 7 `rooms/mezzanine-landing.jpg` · 8 `rooms/watchtower-pond.jpg` · 9 `rooms/cemetery-nw.jpg` · 10 `rooms/cemetery-ne.jpg`

### Places 2

```text
1. Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.
2. A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.
3. Stone tombs split apart by the thick roots of an old oak that burst up through the flagstones, two of the graves standing open.
4. A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.
5. The edge of an ancient oak wood by the sea, the last trees bent hard inland and crusted with salt. Wind-flattened bracken and sea grass run down toward grey water.
6. A long back of granite, scoured bare by the wind, looks down on Saltreach: a handful of sod roofs, one thread of smoke, and a grey harbour with too few boats in it.
7. The green of a tiny fishing village: a patch of salt-bitten grass with a stone well and an iron fire basket, ringed by low stone cottages with turf roofs and bolted shutters.
8. Stone cabins crowd so close that their sod roofs nearly touch over the alley. The storm shutters are bolted from inside, and somebody has chalked a tally of days on one door. Barrels of brined herring line the walls, sweating salt.
9. A narrow footpath climbing through wind-bent bracken along a bare sea headland, a cliff edge on one side and a fishing village small in the bay below.
10. The rafters are black with a hundred years of alder smoke. Racks of split fish swing over the salt bins, turning slowly, though you feel no draught.
```

Save as: 1 `rooms/cemetery-w.jpg` · 2 `rooms/cemetery-e.jpg` · 3 `rooms/cemetery-sw.jpg` · 4 `rooms/cemetery-se.jpg` · 5 `rooms/saltreach-verge.jpg` · 6 `rooms/saltreach-ridge.jpg` · 7 `rooms/saltreach-square.jpg` · 8 `rooms/saltreach-cottages.jpg` · 9 `rooms/saltreach-headland.jpg` · 10 `rooms/saltreach-smokehouse.jpg`

### Places 3

```text
1. A long sea-wall of huge worn granite blocks, its top slick with weed, waves breaking over one side and still grey harbour water on the other.
2. Driftwood frames stand in rows across the mud, hung with hemp nets. They should be drying.
3. Greased timber skids run down the shingle into the surf. The skiffs that should sit on them lie broken on the gravel instead, every hull stove in from below.
4. A granite pier runs out into deep water, and the waves go straight over it. Iron spikes jut from the edges where the boats once moored. Most are bent the same way: seaward, as though something had pulled.
5. High promontory overlooking the entire bay. An iron basket cradles an eternal watch-fire whose tarnished brass mounting ring bears the cold-stamped mark 10023.
6. Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor. Glowing anemones cling to overhead limestone.
7. Black basalt teeth show between the surges and vanish again. The ribs of old ships are wedged among them, picked clean.
8. A basalt arch as high as a temple stands half drowned, and the sea goes in under it and does not seem to stop. Whale ribs lie cracked across the floor of the cave. Whatever broke them had a use for the marrow.
9. A timber signal tower has come down across the thorns, and the thorns have taken it. One long observation beam still points at the sky. Nobody lit one.
10. Rows of apple trees stand black and dead in scorched earth, and every one of them is heavy with fruit. The apples are pale, perfect and cold to the touch. No bird has been at them.
```

Save as: 1 `rooms/saltreach-causeway.jpg` · 2 `rooms/saltreach-nets.jpg` · 3 `rooms/saltreach-slipway.jpg` · 4 `rooms/saltreach-jetty.jpg` · 5 `rooms/saltreach-watchfire.jpg` · 6 `rooms/saltreach-cave.jpg` · 7 `rooms/saltreach-reef.jpg` · 8 `rooms/saltreach-arch.jpg` · 9 `rooms/watch-tower-ruin.jpg` · 10 `rooms/inn-orchard.jpg`

### Places 4

```text
1. Goblin rope-bridges sway between the high branches, braided from bark, hair and stolen harness. The planks creak under your weight, which the goblins have certainly thought of.
2. Pens of sharpened briar and split rail crowd under the trees. The ground inside is trodden to paste and scattered with bones chewed to splinters. It stinks of wet fur, and the gates are tied from the outside with very good knots.
3. Supply wagons from Midgaard have been tipped over and dragged into a wall across the trail. Torn sacks and broken wheels fill the gaps. One wagon still rests on its axle, and something square and iron is pinned under it.
4. A narrow shelf of wet shale on the lip of a ravine filled with mist, with broken wagons just visible at the bottom.
5. A causeway of logs runs just under the surface of the black water. You cannot see it, only feel for it with your feet.
6. A dripping limestone cave with a wide natural stone basin of black water in the middle and a rough passage leading on behind it.
7. A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone. A low electrical hum vibrates faintly through the rock floor.
8. A low brick sewer chamber where black water slides over a long stone weir into a lower channel. An iron rung ladder climbs the wall to a round shaft.
9. A round brick cistern drained dry, with a cracked mud floor, high-water stains on the wall, a tool rack, and an iron rung ladder going up to a hatch.
10. A collapsed timber watch post built into a wall of spiked logs and wire, with a row of poles carrying skulls that all face inward.
```

Save as: 1 `rooms/canopy-walk.jpg` · 2 `rooms/worg-den.jpg` · 3 `rooms/wagon-graveyard.jpg` · 4 `rooms/ravine-ledge.jpg` · 5 `rooms/mud-ford.jpg` · 6 `rooms/cave-cistern.jpg` · 7 `rooms/drill-yard.jpg` · 8 `rooms/sewer-weir.jpg` · 9 `rooms/sewer-dry-cistern.jpg` · 10 `rooms/orc-shrine.jpg`

### Places 5

```text
1. A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.
2. A dry, fortified timber alcove smells pleasantly of cedar shavings, paraffin lamp oil, and banked coal from an iron cast stove. Thick pine props hold back the ceiling, creating an oasis of warmth and quiet amid the damp subterranean tunnels.
3. Heavy oak haulage props lean precariously under fractured shale slabs, groaning with every gust that filters down from the northern opening. Rotted ore carts sit half-buried in scree, their rusted iron bands flaking away in sheets. A padlock secures a battered steel foreman's chest.
4. Knee-deep black drainage water sloshes through this low-arched drainage ditch, thick with mineral scum and rotten wooden ties. Slender stone ledges offer muffled passage along the wall for those careful enough to keep out of the splashing murk.
5. The dry, biting smell of saltpeter and charcoal hangs heavy in this narrow slate niche cut out of the shale wall. Tightly bound iron hoops secure stacks of wax-sealed gunpowder barrels and spools of braided copper detonation wire.
6. Ankle-deep mineral runoff saturated with rust-orange sediment streams along the floor of this collapsed haulage drift. Wide, ribbed compression grooves cut deep through the mud and broken shale, tracing the passage of something massive that burrowed through the ceiling rock toward the north. Rotting support beams lean precariously above the waterline.
7. The Entrance to the Mountain, in an underground dwarven village, with nobody in it. A view an entrance to the dwarven kingdom. It stands open a hand's width, and has been standing like that for long enough to rust.
8. Inside the Entrance, in an underground dwarven village, with nobody in it. Everything here is covered in soot and very grimy.
9. A Store Room, in an underground dwarven village, with nobody in it. There is a layer of dust on the floor at least three inches thick! It is probable that not many people have been in here for many months.
10. A Turn in the Road, in an underground dwarven village, with nobody in it. The houses are cut into the rock on both sides, and every door is shut.
```

Save as: 1 `rooms/orc-crawlway.jpg` · 2 `rooms/mine-camp.jpg` · 3 `rooms/mine-gallery.jpg` · 4 `rooms/mine-sump.jpg` · 5 `rooms/mine-powder.jpg` · 6 `rooms/mine-seam.jpg` · 7 `rooms/dwarf-gate.jpg` · 8 `rooms/dwarf-inside.jpg` · 9 `rooms/dwarf-store.jpg` · 10 `rooms/dwarf-road.jpg`

### Places 6

```text
1. The Hospital, in an underground dwarven village, with nobody in it. A view inside the Dwarven Hospital. All the beds are full, and all the patients are stone.
2. The First Barrack Room, in an underground dwarven village, with nobody in it. A view the main room of the barracks, with rows of short, wide beds.
3. The Path to the Castle, in an underground dwarven village, with nobody in it. A view on a path that will eventually lead to the castle, or back to the dwarven village, whichever way you wish to go.
4. The Door to the Castle, in an underground dwarven village, with nobody in it. The castle is a single smooth tower, cut out of the pillar that holds up the roof of the cavern.
5. The Wine Cellar, in an underground dwarven village, with nobody in it. There are nine chairs round a long table, all pushed back at once. Stairs go up.
6. Inside the Castle, in an underground dwarven village, with nobody in it. A view just inside the castle. It is very tubular in shape, and it is very featureless.
7. The Queen's Waiting Room, in an underground dwarven village, with nobody in it. This is the Queen's waiting room, and everyone in it has been waiting. Forty courtiers stand along the walls, with their hats in their hands, and all of them are granite. At the far end is a throne, and what sits on it is only partly granite. Stairs go down.
8. The Great Eastern Desert, in a desert, with nobody in it. The grass gives up, and then the road does.
9. A Small Oasis, in a desert, with nobody in it. A ring of palms stands round a pool in the sand. The water is clean, and clear to the bottom, and there are white stones down there as well.
10. The Grand Gate of Thalos, in a ruined desert city, with nobody in it. A view under a gigantic stone archway. The two steel gates have been forced open and have rusted in place. A hollow gust of wind blows by you into the deserted, and seemingly destroyed, city.
```

Save as: 1 `rooms/dwarf-hospital.jpg` · 2 `rooms/dwarf-barracks.jpg` · 3 `rooms/dwarf-path.jpg` · 4 `rooms/dwarf-castle-door.jpg` · 5 `rooms/dwarf-cellar.jpg` · 6 `rooms/dwarf-castle.jpg` · 7 `rooms/dwarf-queen.jpg` · 8 `rooms/desert-road.jpg` · 9 `rooms/desert-oasis.jpg` · 10 `rooms/thalos-gate.jpg`

### Places 7

```text
1. Main Street of Thalos, in a ruined desert city, with nobody in it. This was once a magnificent street, but now is in total ruin. The street is barren and windswept and the silence is unending. Howls and screams echo through the deserted city.
2. The City Hall, in a ruined desert city, with nobody in it. This is the main reception area of Thalos' city hall. The walls have been charred and scored massively and debris is spread from wall to wall. Obviously no one will be seeing you through today.
3. The Private Gardens, in a ruined desert city, with nobody in it. What a shame that the destruction also touched this once beautiful place. Flowers and trees have been smashed into the ground and lawn benches thrown through walls. A large marble fountain in the center of the courtyard still stands, though, defying any attempts to destroy its beauty.
4. The Temple of Thalos, in a ruined desert city, with nobody in it. A view within one of the most holy places in the realm. This stunning domed temple once housed the city's worshipers en masse. Long benches lie toppled and the altar desecrated. Large chunks of stone have fallen from the roof, sending sunlight streaming in on you.
5. A Bath House, in a ruined desert city, with nobody in it. This was once the bath house for the commoners of the city. Hot steamy water still wells up from a hole in the floor, and somebody has cut steps into the side of it, going down. They are dry, and that should not be possible.
6. The Market Place, in a ruined desert city, with nobody in it. A view in the middle of a large square lined on each side with baskets, carts, and stands of all shapes and sizes. Abandoned, these little shops still contain some of their goods once sold to a demanding public.
7. The Tavern of the Sun, in a ruined desert city, with nobody in it. A glorious place in its prime, this tavern now lies in ruin; tables and chairs are broken, bottles and glasses shattered, and a small performance stage crushed. Musical instruments and personal belongings lie under the rubble, but the people they once belonged to are not with them.
8. Under a Ruined Watchtower, in a ruined desert city, with nobody in it. A view at the base of a tall watchtower built to protect the city from invaders. From the looks of things, it did not do a good job.
9. The Thalos Watchtower, in a ruined desert city, with nobody in it. A view atop one of the city watchtowers. The view is magnificent from here and you can see all the way to the western mountains. Every window faces inward, over the city, and every one is full of eyes.
10. The City Entrance, in an underground city of dark elves, with nobody in it. A view at the entrance to a small underground city. Dry steps climb back up through the steam.
```

Save as: 1 `rooms/thalos-street.jpg` · 2 `rooms/thalos-hall.jpg` · 3 `rooms/thalos-garden.jpg` · 4 `rooms/thalos-temple.jpg` · 5 `rooms/thalos-bath.jpg` · 6 `rooms/thalos-market.jpg` · 7 `rooms/thalos-tavern.jpg` · 8 `rooms/thalos-alley.jpg` · 9 `rooms/thalos-tower.jpg` · 10 `rooms/drow-entrance.jpg`

### Places 8

```text
1. A City Street, in an underground city of dark elves, with nobody in it. A view along a highly ornate street going north to the gate and south into the city.
2. The Slave Chamber, in an underground city of dark elves, with nobody in it. The room is in shambles. Straw is strewn all about the room as beds for the unfortunate creatures who have fallen prey to drow imperialism.
3. The Third House, in an underground city of dark elves, with nobody in it. A view inside the third house of the city; it is fairly well decorated by drow standards, having a few statues, murals and such.
4. The Main Gate of the First House, in an underground city of dark elves, with nobody in it. A view at the entrance to the first house of the city. A large gate, almost as big and elegant as the one at the entrance to the city, stands here.
5. The Weaponsmaster's Chamber, in an underground city of dark elves, with nobody in it. The floor of this chamber is marked with circles inside circles, and there are no chairs. Every weapon you have ever seen hangs on the walls, and several that you have not.
6. The Entrance to the Temple, in an underground city of dark elves, with nobody in it. The temple is the largest building in the city. Even its doors are beyond imagination. Inside of the temple entrance, the walls are made of gold and black metal.
7. A Long Hallway, in an underground city of dark elves, with nobody in it. A view in a long hallway lined with black metal. The walls are engraved with pictures of elves and spiders. As you look down the hallway you can make out one or two figures moving away from you.
8. The Robing Room, in an underground city of dark elves, with nobody in it. Robes hang in rows from the ceiling, and a pale mist stands in the aisles between them.
9. The Grand Stairway, in an underground city of dark elves, with nobody in it. A view at the bottom of a giant obsidian stairway. The edges are trimmed with gold.
10. The Main Chamber, in an underground city of dark elves, with nobody in it. This is the side of a large auditorium used for services by the drow priestesses.
```

Save as: 1 `rooms/drow-street.jpg` · 2 `rooms/drow-slaves.jpg` · 3 `rooms/drow-house.jpg` · 4 `rooms/drow-square.jpg` · 5 `rooms/drow-hall.jpg` · 6 `rooms/drow-temple-door.jpg` · 7 `rooms/drow-hallway.jpg` · 8 `rooms/drow-mist.jpg` · 9 `rooms/drow-stair.jpg` · 10 `rooms/drow-chamber.jpg`

### Places 9

```text
1. The Altar, in an underground city of dark elves, with nobody in it. A view in front of a highly and freshly bloodstained altar. Engraved on the top of the altar is a giant spider with a human head. Above you is an enormous illusion of a woman turning into a giant spider and back again.
2. A medieval Gothic writing room under low ribbed vaults, with two rows of slanted wooden desks and a weathered stone statue of a hooded monk bent over each, quill in hand. The shelves are empty and burnt, and in front one thick book is chained to a lectern with a knife driven through it.
3. A medieval Gothic choir under high pointed arches. Tall carved wooden stalls with spired canopies face each other across a strip of carpet, and in every stall stands a weathered grey stone statue of a hooded monk with its mouth open, chipped and cracked. A music stand is in the middle, and a stair goes down behind.
4. A bare stone cell furred all over with frost. A boulder of clear ice as big as a cow stands on an altar with a small light inside it, and a long oak casket rimed with ice lies at its foot.
5. A low vaulted crypt running back into darkness, a stone bishop lying on each tomb. Squat iron stoves stand glowing between the tombs, joined by pipes, and a bronze arch opens at the far end.
6. A low brick vault full of long rows of copper warming pans, each holding a leathery egg the size of a pumpkin with a small name card. One tray by the door is cold, its eggs split, with a black ribbon laid over them.
7. A round ancient chamber lined with tall mirrors, every one turned to face the wall. In the middle furs and small fires are heaped round a throne built of broken stone saints.
8. Tall, windless pines close overhead, choking out the pale mountain sky. Behind you, the steep trail drops back out toward the dwarven mountain gate; ahead, the dark track presses south into stagnant, silent woods where a weathered marker leans beside the path.
9. A narrow path between huge leafless skeletal trees that meet overhead, a few thin shafts of light falling on the bare forest floor.
10. A small round clearing where three forest paths meet, lit from a gap in the trees. Letters have been scrawled in blood in the dirt at its centre.
```

Save as: 1 `rooms/drow-altar.jpg` · 2 `rooms/gothic-scriptorium.jpg` · 3 `rooms/gothic-choir.jpg` · 4 `rooms/gothic-winter-cell.jpg` · 5 `rooms/gothic-crypt.jpg` · 6 `rooms/gothic-hatchery.jpg` · 7 `rooms/gothic-sanctum.jpg` · 8 `rooms/mahn-tor-2300.jpg` · 9 `rooms/mahn-tor-2301.jpg` · 10 `rooms/mahn-tor-2302.jpg`

### Places 10

```text
1. A small path squeezed between close black trunks under a solid roof of branches, choked with moss and dead needles.
2. The last trees of a dark wood on one side and open rocky foothills on the other, a path crossing from one to the other.
3. A forest path turned to a wet quagmire, deep footprints filling with water, dark trees on both sides and a swampy track branching off.
4. A steep path of loose broken rock climbing out of dark trees toward bare hills, with a slide mark where somebody fell.
5. A damp track leading under thick trees into a black swamp, with pale gas hanging over the water.
6. A bend in a forest path: dank ground and reeds ahead, and stony hills beyond the trees to one side.
7. A rough stony path winding between low bare rocky hills.
8. A soggy swamp path between round pools of quicksand and heaps of rotting plants.
9. This is a small intersection. You are struck by the carnage here when you enter the clearing. There appears to have been a great battle here. Pieces of beaten armour and broken blades lie all around.
10. A treacherous swamp with gas bubbling up and mist over the ground, huge gnarled trees hung with moss closing out the sky.
```

Save as: 1 `rooms/mahn-tor-2304.jpg` · 2 `rooms/mahn-tor-2303.jpg` · 3 `rooms/mahn-tor-2305.jpg` · 4 `rooms/mahn-tor-2309.jpg` · 5 `rooms/mahn-tor-2327.jpg` · 6 `rooms/mahn-tor-2306.jpg` · 7 `rooms/mahn-tor-2308.jpg` · 8 `rooms/mahn-tor-2328.jpg` · 9 `rooms/mahn-tor-2307.jpg` · 10 `rooms/mahn-tor-2329.jpg`

### Places 11

```text
1. A steep hillside of broken rock and boulders with a faint climbing track picking its way up.
2. A raised bend of firm ground in a swampy path, looking out over a wide dark swamp filled with mist.
3. A flat shelf of ground at the edge of steep foothills, old bones scattered on it, with a narrow pass cutting down the far side.
4. A ring of weathered boulders shelters a gnarled, storm-twisted tree at the center of the hollow. Its dry boughs groan in the mountain gusts.
5. Bare foothills of rock and dry dirt with a few scraggly bushes and weather-beaten trees.
6. A path that vanishes under murky knee-deep water and sludge between swamp trees.
7. You stand directly before a huge dark cave. The rocks and boulders outside the cave are covered with blood stains and all types of broken and shattered bones lie around. An unbearable stench comes from within the cave itself.
8. You stand on a barren section of hills that overlook a rocky shoreline. The stiff ocean wind has blown the rocks smooth here and you have to lean forward a bit to keep your balance. The salty sea air fills your nostrils and you notice signs of life in the rocky crags here.
9. Barren foothills of boulders and dead plants under an empty sky.
10. Marsh mud with one line of deep bootprints going into a blinding white mist.
```

Save as: 1 `rooms/mahn-tor-2310.jpg` · 2 `rooms/mahn-tor-2330.jpg` · 3 `rooms/mahn-tor-2312.jpg` · 4 `rooms/mahn-tor-2314.jpg` · 5 `rooms/mahn-tor-2311.jpg` · 6 `rooms/mahn-tor-2331.jpg` · 7 `rooms/mahn-tor-2315.jpg` · 8 `rooms/mahn-tor-2318.jpg` · 9 `rooms/mahn-tor-2313.jpg` · 10 `rooms/mahn-tor-2335.jpg`

### Places 12

```text
1. The stench is overwhelming. You can hardly breathe as you enter the cave. Looking around, you realize that some bizarre and horrible creature uses this cave as a home. Skeletal remains lie all over. Several half-eaten corpses are rotting away slowly in the gloomy darkness. In the back of the cave, you see a large pile of rotting cloth, fur, and plant matter.
2. A bare rocky summit worn smooth by wind, looking down on a rough shore with breaking waves.
3. A clifftop at the end of the foothills, sea birds nesting in the rocks, with a rocky shore and a wide ocean far below.
4. You are on a rocky shore that borders a vast sea. A stiff wind blows here and whistles among the rocks. Far out along the surf-beaten coast, a weathered altar is barely visible through the spray.
5. Mountain mist so thick that ground and sky run together, with only a few stones of a path showing.
6. A wall of thick mist with the dim shape of one dead tree in it.
7. Dense mist lying ankle deep over wet moss, small child-size footprints crossing it.
8. Inside the base of the obsidian spire, the black walls slickly catch the light and hum with distant spellcraft from the upper floors. Outside, the faint clink of dwarven ironwork drifts from the mountain gate.
9. A small dark round store room of black stone, its far wall shelved to the roof with jars, bundles of herbs and bones.
10. Hundreds of tallow and beeswax candles of every colour and height crowd the ledges and floor, dripping thick rivulets of wax across the dark stone.
```

Save as: 1 `rooms/mahn-tor-2316.jpg` · 2 `rooms/mahn-tor-2319.jpg` · 3 `rooms/mahn-tor-2317.jpg` · 4 `rooms/mahn-tor-2321.jpg` · 5 `rooms/mahn-tor-2332.jpg` · 6 `rooms/mahn-tor-2333.jpg` · 7 `rooms/mahn-tor-2337.jpg` · 8 `rooms/sorcerer-tower-base.jpg` · 9 `rooms/sorcerer-tower-black.jpg` · 10 `rooms/sorcerer-tower-candle.jpg`

### Places 13

```text
1. Dry cedar racks line this quiet chamber, stacked with bound parchment scrolls and sealed tubes of the sorcerer’s notes.
2. Long slate benches and dusty shelves hold rows of glass phials, alembics, and stoppered bottles smelling faintly of bitter herbs.
3. Blackened scorch marks and cracked flagstones scar this testing chamber where fierce spells were loosed against the walls.
4. Empty iron-bound plinths line this vaulted storeroom, stripped bare to feed whatever working crackles at the crown of the spire.
5. A cold bare cell of black stone with empty iron collars and chains bolted to the wall, and frost on the floor in the shape of a figure.
6. The bottom of a tall bare black stone shaft, looking up at a small lit opening in the ceiling. Dust and a loose page float upward in the middle of it.
7. A small ante-room of dark flagstones with sparks jumping between two iron posts that flank a heavy door.
8. You are in a very large and exceedingly magical room, devoted to the pursuit of magic in all its form. Flames dance over the walls to light the scene, although they are merely for effect as a permanent fire fountain erupts from the center of the room. Gargoyles wink at you from the walls and objects move quietly in complex patterns, getting on with the jobs they have been given.
9. A narrow stone window ledge high on the outside of a black tower, an open window beside it and a tiny courtyard far below.
10. A vaulted strongroom of fitted black stone, stacked with locked coffers, silver vessels, and arcane curiosities hoarded by the sorcerer.
```

Save as: 1 `rooms/sorcerer-tower-scroll.jpg` · 2 `rooms/sorcerer-tower-potion.jpg` · 3 `rooms/sorcerer-tower-spell.jpg` · 4 `rooms/sorcerer-tower-magical.jpg` · 5 `rooms/sorcerer-tower-wraith.jpg` · 6 `rooms/sorcerer-tower-levitation.jpg` · 7 `rooms/sorcerer-tower-ante.jpg` · 8 `rooms/sorcerer-tower-sorcerer.jpg` · 9 `rooms/sorcerer-tower-ledge.jpg` · 10 `rooms/sorcerer-tower-treasure.jpg`

### Places 14

```text
1. A dense, sunlit cloud forms a firm plateau high above the northern hills. Through breaks in the mist below, you can make out the mine ridge and the distant roofs of Midgaard, while the massive iron chain drops back down and out to the hillside path.
2. One end of a vast dim hall in a grand house, a large framed portrait on the wall and a tall oak door at the end.
3. A gigantic iron chain, each link bigger than a person, rising from the hills far below into gathering clouds.
4. The far end of a huge hall, in the shadow beneath a grand wooden staircase, with doors to either side.
5. A dark windowless strongroom, heaps of coins and gilt cups dimly catching light from the open door.
6. This is truly a magnificent place! Books and scrolls lie together on every shelf. A large globe, with the map of the world upon it, stands in the dimly lit far corner of the room. Two large and comfortable leather arm-chairs adorn the center of the library together with a huge oak desk.
7. The middle of a grand wooden staircase with carved banisters, climbing out of sight both ways.
8. A large old kitchen with a cold hearth, hanging copper pans and a long table of half-eaten meat and bread with crumbs trailing off the edge.
9. Deep claw-gouges score the thick stone walls and iron bars of this heavy pen, as though something large and fierce once paced here in the dark.
10. You are standing in the middle of a really comfortable place. The walls are decorated with paintings of smiling Kings and Queens. The most attractive picture is one of a Prince in shiny armour. By one of the walls there is an old arm-chair.
```

Save as: 1 `rooms/redfernes-residence-7900.jpg` · 2 `rooms/redfernes-residence-7901.jpg` · 3 `rooms/redfernes-residence-7918.jpg` · 4 `rooms/redfernes-residence-7904.jpg` · 5 `rooms/redfernes-residence-7910.jpg` · 6 `rooms/redfernes-residence-7902.jpg` · 7 `rooms/redfernes-residence-7909.jpg` · 8 `rooms/redfernes-residence-7906.jpg` · 9 `rooms/redfernes-residence-7913.jpg` · 10 `rooms/redfernes-residence-7905.jpg`

### Places 15

```text
1. A broad, quiet bedchamber warmed by a stone hearth burning steadily along the far wall. A vast four-poster bed draped in dark velvet dominates the center of the room.
2. Shelves and stone bins sag under sacks of grain, cured hams, and stacked provisions, while bold rats rustle through the shadows.
3. A chill, frost-rimmed cellar stacked floor to ceiling with casks of ale, dark wine bottles, and pitchers of cold spring water.
4. A stone balcony on a mansion that stands on a cloud, looking down on a whole country of valleys, rivers and tiny towns.
5. A steep gravel path climbs the scree in switchbacks, up from the orc barrier. Loose pebbles clatter into the ravine at every step, and the air smells of scorched rock.
6. Narrow, wind-scraped shelf hugs the sheer cliffside above a dizzying drop into the basin. Thin air carries a sharp tang of sulfur mingled with biting frost, coating the pale rock with treacherous dusting.
7. Old stone burial cairns on a mountainside under the peak, dry bones showing between the stones, with a stack of crates and a brass scale set up among them as a stall.
8. The ascending track bends sharply around a looming overhang of crumbly shale, choking the path down to a single file. Heavy, guttural breathing echoes off the close canyon walls as iron-studded timber scrapes the grit.
9. A sweeping stone precipice opens up an unobstructed panorama of the vast canyon basin sprawling beneath churning multicolored vapor clouds.
10. Carved deep into granite bedrock, this sheltered wind-break holds a glowing surveyor's iron brazier that radiates restorative warmth. The howling winds of the canyon soften here to a gentle whisper, providing total safety from roaming beasts.
```

Save as: 1 `rooms/redfernes-residence-7911.jpg` · 2 `rooms/redfernes-residence-7907.jpg` · 3 `rooms/redfernes-residence-7908.jpg` · 4 `rooms/redfernes-residence-7912.jpg` · 5 `rooms/elemental-canyon-9201.jpg` · 6 `rooms/elemental-canyon-9202.jpg` · 7 `rooms/elemental-canyon-9203.jpg` · 8 `rooms/elemental-canyon-9204.jpg` · 9 `rooms/elemental-canyon-9205.jpg` · 10 `rooms/elemental-canyon-9206.jpg`

### Places 16

```text
1. Immense sandstone pillars flank the descending mouth where the mountain trail spills onto the canyon basin floor. The air thickens noticeably, vibrating with competing currents of dry desert heat and bitter frost.
2. A grand four-way junction marked by fractured stone archways worn smooth by relentless cross-winds. Churned colored dust marks intersecting trails leading into the elemental quarters of the basin.
3. Dark basalt flagging underfoot bears spiderweb fissures glowing with subterranean magma heat. The air smells sharply of brimstone, shimmering in thermal waves that blur the western horizon.
4. Dark, iron-flecked sands crunch underfoot, pulling with a subtle magnetic drag on metal buckles and greaves.
5. Vitrified obsidian stone mirrors the crimson haze hanging above the western fire fissure. Heat ripples warp the air into dizzying waves that crackle with dry, superheated static.
6. Central flags meet at the basin's true geometric heart, scored with four intersecting leyline grooves that pulse with subtle light. A rhythmic, low-frequency hum vibrates steadily through the soles of delvers' boots.
7. Dense, acrid mist drifts inland from the frothing riverbank to the east, coating nearby boulders in a chalky mineral glaze. The sharp, alkaline sting of chemical vapor prickles the eyes and throat.
8. Thick gray ash drifts down like quiet snow from the gaping western rock cleft, burying boot tracks within seconds. Pockets of smoldering embers burst with sudden pops under pressure, releasing scorching drafts of smoke.
9. Lofty natural columns of fluted quartz sing with haunting harmonics as brisk canyon gusts roar between them. Prismatic sunbeams scatter blinding light across polished stone flags.
10. Frigid subterranean updrafts encrust the shaded limestone canyon hollow in brittle white rime. Every intake of breath burns the chest like shattered glass amidst the muffled quiet.
```

Save as: 1 `rooms/elemental-canyon-9207.jpg` · 2 `rooms/elemental-canyon-9209.jpg` · 3 `rooms/elemental-canyon-9208.jpg` · 4 `rooms/elemental-canyon-9210.jpg` · 5 `rooms/elemental-canyon-9211.jpg` · 6 `rooms/elemental-canyon-9212.jpg` · 7 `rooms/elemental-canyon-9213.jpg` · 8 `rooms/elemental-canyon-9214.jpg` · 9 `rooms/elemental-canyon-9215.jpg` · 10 `rooms/elemental-canyon-9216.jpg`

### Places 17

```text
1. Gigantic slabs of charred sandstone form massive, uneven terrace steps ascending steeply toward the western rim of the high mesa. Hot updrafts buffet climbers as they rise out of the canyon basin floor.
2. Tattered silken tents dyed in four clashing elemental hues cluster around a cracked stone platform. Smoldering braziers release resinous incense while robed cultists watch approach routes with drawn daggers.
3. A deeply furrowed gorge narrows between curving walls of wind-polished sandstone that funnel screeching gusts.
4. Molten slag churns in open rock troughs that run alongside a narrow, blistered stone catwalk. Choking plumes of sulfurous gas billow out of jagged vents, scorching leather gear with every step.
5. A crucible chamber of blackened rock: a round pit of tall blue-white flame in the middle with a metal-banded stone pylon rising out of it, molten slag in troughs along the walls.
6. Foaming, mineral-heavy acid-brine rushes violently over slick limestone boulders, splashing corrosive yellow droplets against the bank. The biting stench of vinegar and salt fills the humid corridor.
7. Waist-deep icy brine tears at delvers' footing as they wade across the slippery limestone ford. Caustic currents hiss against armor joints while floating mineral cakes scrape past legs.
8. A subterranean limestone basin holds a swirling emerald pool of concentrated mineral acid and glacial brine. Anchored in the depths, a massive Water Leyline Pylon radiates pulsing azure energy across the churning surface.
9. Damp, pitch-black rock walls press in closely, dripping with cold, iron-saturated water. Magnetic stones pull persistently at weapons and shield bosses with an unsettling unseen drag.
10. A yawning split cavern whose mineral veins hum with palpable electrical tension that raises the hair on delvers' necks. Loose iron filings dance in swirling eddies across the slick stone floor.
```

Save as: 1 `rooms/elemental-canyon-9217.jpg` · 2 `rooms/elemental-canyon-9218.jpg` · 3 `rooms/elemental-canyon-9219.jpg` · 4 `rooms/elemental-canyon-9237.jpg` · 5 `rooms/elemental-canyon-9238.jpg` · 6 `rooms/elemental-canyon-9228.jpg` · 7 `rooms/elemental-canyon-9229.jpg` · 8 `rooms/elemental-canyon-9230.jpg` · 9 `rooms/elemental-canyon-9220.jpg` · 10 `rooms/elemental-canyon-9221.jpg`

### Places 18

```text
1. A dead-end side pocket choked with dry sandstone powder that billows up at every footfall. Abandoned iron pickaxes and shattered timber support beams lie half-buried in dry grit.
2. Monolithic lodestone pillars surround an enormous stone chamber vibrating with a deep, low electrical thrum that rumbles in delvers' teeth. At the center rises a monolithic Earth Leyline Pylon bound in magnetic iron bands.
3. High, wind-scoured limestone ridge exposed to screaming gales that threaten to sweep delvers over the precipice. Ozone crackles sharply in the air while charred dragon claw gouges score the northern bedrock.
4. An isolated limestone spire juts high into roaring cloud banks, crackling violently with blue atmospheric static.
5. A colossal crater of glassy black rock on a mountain top. Four glowing troughs run in from its edges and meet in the middle over cracked bedrock, scored with huge claw marks.
6. The snowline on a mountain road, brown plains behind and deep snow ahead, with a window cut in the cliff beside the road and frozen crags above.
7. A blinding whiteout of driving snow, with one leaning marker post just visible.
8. Two ancient pillars stand alone in the storm with nothing on either side of them. Between them hangs a lattice of ice, fine as lace, and no wind has broken it. The snow does not fall within an arm's length of the gate.
9. The snow simply stops, and so does the ground. A blue-black crack drops away at your feet, deeper than the light goes. The wind swirls back over the edge and pushes at you from every side.
10. Walls of blue ice rise on both sides to a thin line of sky. The snow on the floor is packed hard, as if by feet. To the east the ice gives way to cut stone, the corner of something very old that the glacier has not managed to crush.
```

Save as: 1 `rooms/elemental-canyon-9223.jpg` · 2 `rooms/elemental-canyon-9222.jpg` · 3 `rooms/elemental-canyon-9253.jpg` · 4 `rooms/elemental-canyon-9254.jpg` · 5 `rooms/elemental-canyon-9255.jpg` · 6 `rooms/blizzard-pass-pass.jpg` · 7 `rooms/blizzard-pass-blizzard.jpg` · 8 `rooms/blizzard-pass-gate.jpg` · 9 `rooms/blizzard-pass-crevasse.jpg` · 10 `rooms/blizzard-pass-bottom.jpg`

### Places 19

```text
1. An ancient square temple under a glacier, ice for a roof. Four big stone reliefs on the walls show a flame, a wave, a mountain and a whirlwind.
2. The trail narrows and climbs, with the rock on one side and white air on the other. It passes the mouth of a cave half filled with drifted snow. Something has been going in and out, and the prints are longer than your forearm.
3. The pass squeezes between two chimneys of frosted rock and goes up in tight switchbacks. The wind comes through in gusts that could take you off your feet. You learn to wait for one to end and climb before the next.
4. A fork in a snowy mountain pass, one way climbing to a ridge and the other dropping out of sight, snow blowing across both.
5. The walls of the ravine cut off the wind as if someone had shut a door. In the quiet, small hardy plants grow out of the rock, and wintergreen shows dark against the snow. A little temple stands at the eastern end.
6. A small open temple of snow-covered stone on a mountainside, a surveyor’s pack and ice pick propped by a pillar, and a smooth ice chute dropping away at the back.
7. The path is a ledge here, with a sheer drop beside it. Bitter cold comes down from the heights, and then, between one breath and the next, a wave of warm air comes up from below. The snow at the edge has begun to drip.
8. The end of a high snowy pass where the snow thins to wet grass, with a green valley of oaks opening out below.
9. A broad meadow lies between oaks and pines, as warm as early summer.
10. Arched masonry spanning a brisk mountain stream fed by melting rime. The ice chute from the Snow Temple terminates into the embankment here.
```

Save as: 1 `rooms/blizzard-pass-elemental.jpg` · 2 `rooms/blizzard-pass-pass2.jpg` · 3 `rooms/blizzard-pass-n-pass.jpg` · 4 `rooms/blizzard-pass-pass3.jpg` · 5 `rooms/blizzard-pass-ravine.jpg` · 6 `rooms/blizzard-pass-snow-temple.jpg` · 7 `rooms/blizzard-pass-s-pass.jpg` · 8 `rooms/blizzard-pass-e-pass.jpg` · 9 `rooms/blizzard-pass-valley.jpg` · 10 `rooms/blizzard-pass-bridge.jpg`

### Places 20

```text
1. Silt and gravel slope down to the stream beside the footings of the bridge. Warm water and cold run side by side here without mixing, and the surface bends where they meet, so that the stones beneath seem to move.
2. The leaves are amber and the ground is thick with them. It might be any autumn wood, but for the frost: it clings to the north side of every oak, hard as glass, in air that is quite warm.
3. A waterfall drops out of the mist into a basin of rock. Then it meets the pool, which is warm, and melts again. The noise is like glass breaking, for ever.
4. Someone once quarried here and left in a hurry. The scaffolding still stands against the broken mounds of stone, and a coffer lies among the tools. An old marker names a village that is not on any map you have seen.
5. A spring rises quietly in the middle of the clearing and keeps the grass green and tall all round it. The air is mild, and the only sound is water. It takes you a moment to notice how strange that feels.
6. Ancient holly closes round a small grove under the overhang of the ridge. Somebody has hung a garland here and laid a scimitar beneath it, with care. It is a grave, or a promise.
7. A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern. Caravan merchants rest beasts of burden near the stone basin.
8. Long tables of rough palm wood stand under awnings, and half of Ylsrim seems to be eating at them. The air is thick with cumin, mutton fat and fermented goat's milk. Nobody asks your business, though several people look at your purse.
9. A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.
10. Draughts from the cellar keep the forge-room cool enough to stand in. Scimitars, weighted maces and recurve bows hang along the limestone walls, every one freshly oiled against the grit.
```

Save as: 1 `rooms/blizzard-pass-stream.jpg` · 2 `rooms/blizzard-pass-woods.jpg` · 3 `rooms/blizzard-pass-waterfall.jpg` · 4 `rooms/blizzard-pass-r-land.jpg` · 5 `rooms/blizzard-pass-grassy.jpg` · 6 `rooms/blizzard-pass-shady.jpg` · 7 `rooms/ylsrim-bazaar.jpg` · 8 `rooms/ylsrim-s-bazaar.jpg` · 9 `rooms/ylsrim-armory.jpg` · 10 `rooms/ylsrim-weaponry.jpg`

### Places 21

```text
1. Kaliid Road is the spine of Ylsrim, paved in sandstone worn smooth by boots and dromedaries.
2. A street of pale sandstone beside a tall church with heavy cedar doors, fine sand drifted against its foot.
3. A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.
4. Notices cover the walls of this round hall three deep: bounties, caravans wanting guards, caravans wanting finding. The newest are mostly the last kind.
5. The open top of a mud-brick desert watchtower with a low parapet, a big wheel of bronze and slate on a stand in the middle, and scrub and dunes to the horizon.
6. A wide desert street under strings of dried palm banners, with practice staves stacked by the arched door of a fighters’ hall.
7. Limestone pillars hold up a hall that smells of sweat, oil and liniment. Racks of weapons and benches for the wounded share the walls, and a sign-in ledger lies open by the door.
8. A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.
9. A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.
10. A desert street along the thick blank mud-brick wall of a bank vault, small whirls of dust at its foot.
```

Save as: 1 `rooms/ylsrim-kaliid4.jpg` · 2 `rooms/ylsrim-kaliid3.jpg` · 3 `rooms/ylsrim-church.jpg` · 4 `rooms/ylsrim-adv-hall.jpg` · 5 `rooms/ylsrim-tower.jpg` · 6 `rooms/ylsrim-kaliid5.jpg` · 7 `rooms/ylsrim-fighter-hall.jpg` · 8 `rooms/ylsrim-fighter.jpg` · 9 `rooms/ylsrim-arena-pit.jpg` · 10 `rooms/ylsrim-kaliid6.jpg`

### Places 22

```text
1. The paving breaks up into hard earth and blown sand, and the city stops. Part of the western wall has fallen outward. Nobody has rebuilt it, and the desert has started to come in through the gap.
2. Dunes roll away in every direction under a sun that fills half the sky. The wind takes your footprints almost before you have made them. A patch of shadow to one side turns out to be a hole.
3. The crust gave way here and dropped into cool, hollow rock. After the dunes the shade feels like water.
4. A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.
5. A dusty lane climbing into a village of small round-roofed cottages, all alike, with a low gate at the bottom.
6. A small village green with a tarnished brass sundial in the middle, ringed by round-roofed cottages.
7. The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing. One board sits higher than the rest.
8. A workshop crowded with bellows, copper coil and a bench humming with something overcharged. A surveyor's ledger sits level on a folded newspaper.
9. A path follows the stream below the village. The water runs very clear over stones laid in a pattern. The air smells of struck flint.
10. An old weir crosses the stream in a broken line, its stones slick and some of them missing. A small roof shows through the trees on the western side.
```

Save as: 1 `rooms/ylsrim-kaliid7.jpg` · 2 `rooms/ylsrim-sand-room.jpg` · 3 `rooms/ylsrim-sand-hole.jpg` · 4 `rooms/ylsrim-pit-tunnel.jpg` · 5 `rooms/gnome-entrance.jpg` · 6 `rooms/village-green.jpg` · 7 `rooms/gnome-commons.jpg` · 8 `rooms/tinker-workshop.jpg` · 9 `rooms/stream-path.jpg` · 10 `rooms/stream-crossing.jpg`

### Places 23

```text
1. The hut is one room, and most of it is workbench. Springs, files and half-made things lie in neat rows, and there is only one stool. A reinforced strongbox has been pushed as far under the bench as it will go.
2. A wide field of very tall grass with narrow mouse runs all through it, and a throne of sticks and bent spoons in a trampled ring at its centre.
3. An iron gateway closes the road above the village. Clockwork stands on each side of it, polished, upright and perfectly still, until you notice that both heads have turned to keep you in view.
4. Old garden terraces climb the hill behind the gateway, steep and choked with bramble. Nobody has used this way for years, and the thorns have had time to plan.
5. The chief's hall: a low timbered room with a long table covered in drawings of the shaft, each sealing it a different way.
6. The mouth of a small mine shored with cedar timbers, iron spikes and a set of narrow rails running in over wet slate.
7. A low mine chamber ankle deep in rusty water, with round brass grates in the floor and copper suction pipes up the walls.
8. A flooded mine drift with half-sunk ore carts and slick slate ledges, and a bright vein of copper ore in the wall above the water.
9. A tall narrow mine shaft with huge leather and brass bellows pumping beside a thin plank catwalk.
10. A vaulted granite mine gallery with two lines of cart rails, small ore carts on them, and veins of copper ore in the walls.
```

Save as: 1 `rooms/hermit-hut.jpg` · 2 `rooms/mouse-meadow.jpg` · 3 `rooms/iron-gateway.jpg` · 4 `rooms/overgrown-path.jpg` · 5 `rooms/chief-hall.jpg` · 6 `rooms/mine-adit.jpg` · 7 `rooms/drainage-sump.jpg` · 8 `rooms/flooded-seam.jpg` · 9 `rooms/ventilation-shaft.jpg` · 10 `rooms/ore-gallery.jpg`

### Places 24

```text
1. A zigzag ramp of crushed granite in a mine, with tipped-over slag barrows and rusted lantern hooks along it.
2. A slate-lined mine alcove stacked with small sealed powder kegs, a brass assay scale on a shelf.
3. A plank platform with big iron cable winches on the edge of a deep mine chamber, a suspended catwalk crossing to the far side.
4. A huge round chamber bored out of solid rock, spiral drill grooves all the way up its walls and heaps of broken stone on the floor.
5. A cold wind sweeps across low rolling hills of brown heather and exposed grey rock. A tall cairn of stacked slate marks the boundary where the track down from the hills below the Keep of Mahn-Tor ends and Trollmoore begins. Eastward the tussock ridge rises toward an ancient burial mound; southward a mud-rutted cart track drops toward the black mire. Westward the track climbs back into the hills below the Keep of Mahn-Tor.
6. Steep turf hillocks roll eastward here, broken by mossy outcrops and sheep-paths long abandoned to larger, heavier footprints. Gnawed marrow-bones lie half-buried in the bracken.
7. Deep wagon ruts filled with rainwater cut between two grassy knolls. A shattered merchant cart lies overturned in the ditch, its iron tires bent like reeds by tremendous strength.
8. A great grass-cloaked burial mound swells above the northern moor, ringed by leaning monoliths carved with worn ship-runes. Between two mossy lintel stones, cold stone steps descend into the ancient burial chambers beneath the hill.
9. Here the last dry turf of the rolling hills gives way to shoulder-high sedge and black, sucking mud. Drag-marks wide as a rowboat cut straight through the reeds toward the drowned alders to the east, while the sunk cart-track climbs back onto firm ground to the north.
10. Slick oak logs lashed together centuries ago form a narrow, half-submerged walkway across the black bog. Several timbers have been snapped clean by immense weight.
```

Save as: 1 `rooms/slag-switchback.jpg` · 2 `rooms/blasting-locker.jpg` · 3 `rooms/hoist-platform.jpg` · 4 `rooms/mine-shaft.jpg` · 5 `rooms/trollmoore-verge.jpg` · 6 `rooms/trollmoore-hills-north.jpg` · 7 `rooms/trollmoore-hills-south.jpg` · 8 `rooms/trollmoore-barrow-slope.jpg` · 9 `rooms/trollmoore-reed-edge.jpg` · 10 `rooms/trollmoore-causeway.jpg`

### Places 25

```text
1. A wide expanse of quaking moss and black water stretches between islands of gnarled root. Pale marsh-lights flicker over sunken pools, and the air reeks of iron and rot.
2. Pale, dead alder trunks stand knee-deep in stagnant tea-brown water, their branches draped in wet grey beard-moss. Claw-gouges strip the bark high above a human’s head.
3. A dry shelf of root-bound clay rises above the black water, heaped with cracked cattle skulls, split iron shields, and fire-blackened stones that were never lit for cooking.
4. Ochre-red mineral water wells up through black peat around a drowned stone marker, coating every root in slick orange rust. Trolls come here to tear bog-iron ore straight from the mud.
5. Two massive curved ribs, bound with braided bog-vine and hung with dented helmets, arch over a sloping mud ramp descending beneath an ancient tangled root-mound. Footprints the size of hearthstones sink deep into the clay.
6. A vast, dripping dome of intertwined bog-oak roots arches over a half-flooded cavern. In the dry centre sits a crude throne of split shields and timber, beside a heavy ironbound chest dragged out of some forgotten caravan.
7. Cold, peat-stained flagstones form a low vaulted chamber beneath the heather mound. Deep stone niches line both walls, packed with dry funerary bones and verdigris bronze shields.
8. Tall standing slabs carved with drowned longships flank a narrow processional aisle. Two raised stone plinths hold peat-preserved warlords clad in tarnished gold and iron mail.
9. A domed vault built of black bog-oak ribs and mortared skulls rises above a sunken bone-altar. On the eastern wall, five pale stone seals ring a seamless granite slab engraved with a crowned serpent — only the fall of all five barrow-lords can break its lock.
10. Beyond the broken granite seal lies the untouched royal treasury of the drowned moor-kings. Gold-inlaid coffers, a carved stone sarcophagus, and an iron war-chest gleam beneath dust-thickened webs, radiating an ancient wealth rarely seen above ground.
```

Save as: 1 `rooms/trollmoore-mire.jpg` · 2 `rooms/trollmoore-drowned-alders.jpg` · 3 `rooms/trollmoore-bone-hollow.jpg` · 4 `rooms/trollmoore-iron-seep.jpg` · 5 `rooms/trollmoore-lair-mouth.jpg` · 6 `rooms/trollmoore-boss-lair.jpg` · 7 `rooms/trollmoore-barrow-1.jpg` · 8 `rooms/trollmoore-barrow-2.jpg` · 9 `rooms/trollmoore-barrow-3.jpg` · 10 `rooms/trollmoore-vault.jpg`

### Places 26

```text
1. Grass, soil, and color end along a razor-straight seam in the ground. Beyond it lies The Waste — flat pale basalt etched with hairline grid scars where failing code stripped the land bare.
2. Nothing grows on this dead shelf of pale grey stone. Ghostly rectangular outlines show where trees and cottages once stood before the terrain was wiped clean, leaving only scurrying fused shapes in the dust.
3. A perfectly square-cut gully slices through the bedrock, its walls lined with brittle grey filaments that snap like spider silk when brushed. Mismatched tracks — clawed, hoofed, and webbed — crisscross the dust at the bottom.
4. Half a graveyard iron fence merges seamlessly into a slice of forest tree-trunk here, both sheared flat at waist height as if two dungeons were overwritten onto the same address. Static ripples across the seam.
5. A stone archway stands free in the open waste, its right pillar carved with medieval masonry while its left side tapers off into bare grey outlines with nothing behind them.
6. Blank, textureless flagstones form a wide square where a fortress yard was erased mid-step. Strands of grey static-silk stretch between broken pedestals.
7. A shallow circular crater sinks into the pale rock, ringed by shattered boundary markers that all point inward to empty dust. Cloven tracks and wolf prints overlap along the rim.
8. Antlers, spider carapaces, rusted goblin spears, and human ribs are melted together in a jagged ridge of bleached debris — the scrap-pile of a dozen overwritten encounters.
9. Arches of slick sewer brick jut out of the dry canyon walls, where no sewer could ever have been. The water that drips from them is gone before it meets the dust.
10. A ring of snapped black monoliths round a sunken circular stone floor cut with an immense clock face whose hands both point to zero.
```

Save as: 1 `rooms/waste-threshold.jpg` · 2 `rooms/waste-flats-west.jpg` · 3 `rooms/waste-trench.jpg` · 4 `rooms/waste-memory-seam.jpg` · 5 `rooms/waste-broken-arch.jpg` · 6 `rooms/waste-courtyard.jpg` · 7 `rooms/waste-basin.jpg` · 8 `rooms/waste-bone-heap.jpg` · 9 `rooms/waste-ravine.jpg` · 10 `rooms/waste-core.jpg`

### Places 27

```text
1. Wide timber loading bays smell of pine shavings, machine oil, and scorched copper wire. Overturned shipping crates stamped "GEPPO AUTOMATA — DO NOT WIND" spill straw and grinning porcelain heads across the boards.
2. An office behind a glass partition over a factory floor, drafting tables shoved up against the glass as a barricade, with blueprints, calipers and one oil lamp on a workbench.
3. Floor-to-ceiling iron racks line both sides of the narrow passage, stacked with hundreds of open display boxes. Every doll inside has its painted eyes turned toward the aisle.
4. Towering walls of stencilled pine crates form a cramped canyon smells of sawdust and oil. Several lids have been kicked out from the inside, leaving jagged wood splinters and tiny brass footprints.
5. Overhead chains rattle steadily along steel rails, carrying rows of dangling porcelain arms and empty brass torsos toward the assembly belt. Copper cables sag low between the racks, spitting pale blue sparks.
6. Rows of glossy painted doll faces hang drying from wire racks above spilled tins of crimson lacquer and black enamel. The air reeks of turpentine and hot grease.
7. A wide iron roller-belt clanks across the heart of the building, stamping fresh brass clockwork frames into porcelain shells at relentless speed. Heavy steam-pistons hiss along the catwalk.
8. Long oak workbenches covered in glass eyes, scalpels, and wound mainsprings surround a central brass control pillar. Bolted to the pillar is the heavy red-handled Master Production Breaker that powers the entire assembly line.
9. Spinning brass flywheels and thick leather drive-belts roar along the eastern wall, showering ozone into the cramped room. Bolted into the stone floor beside the dynamo sits Master Geppo’s iron safe.
10. A raised velvet display stage under a cracked glass skylight, ringed by smashed glass cases, with a child’s wooden chair slashed with knife marks in the middle.
```

Save as: 1 `rooms/toymaker-dock.jpg` · 2 `rooms/toymaker-office.jpg` · 3 `rooms/toymaker-aisle-south.jpg` · 4 `rooms/toymaker-crate-maze.jpg` · 5 `rooms/toymaker-aisle-north.jpg` · 6 `rooms/toymaker-paint-bay.jpg` · 7 `rooms/toymaker-conveyor.jpg` · 8 `rooms/toymaker-workshop.jpg` · 9 `rooms/toymaker-power-room.jpg` · 10 `rooms/toymaker-boss-stage.jpg`

### Places 28

```text
1. A jagged fissure drops away from the dry basalt of The Waste into cool, damp subterranean air thick with luminous blue spores. Giant shelf-fungi form natural steps descending into an underground forest of pale toadstools. An iron caver’s rack stands abandoned beside the ledge, still holding a pitch-fire brand.
2. Pale, tree-sized toadstools rise thirty feet to the dripping cavern ceiling, their gills shedding a cold, steady luminescence. The spongy ground absorbs every footstep. Pale, noseless silhouettes watch motionless between the stalks.
3. Overlapping mushroom caps blot out the cavern roof, trapping a cold, sweet-smelling fog between the stalks. Scorched char-marks scar one stalk where an earlier expedition discovered that only flame bites cleanly through Pale One flesh.
4. Braided white fungal roots as thick as ship cables bridge a black subterranean chasm, pulsing faintly beneath your boots. Across the glowing canopy, huge black eyes blink in the gloom without a sound.
5. A still subterranean pool of chalk-white mineral water mirrors the glowing blue mushroom canopy overhead. Half-submerged lanterns and blackened spear-shafts line the spongy bank.
6. Immense curved fungal ribs arch overhead like the inside of a whale’s chest, weeping cold bioluminescent dew. A forgotten caver’s iron cache sits wedged beneath a petrified stalk.
7. Two rows of towering bone-white mushroom stalks like church columns, framing a wide cave aisle that leads to a bright round dais.
8. A vast round cavern roofed by one colossal glowing mushroom cap, with a raised round dais of white fungus in the middle and a smaller one to each side.
9. You drop knee-deep into cold, rainwater-filled mud at the bottom of a fresh artillery crater. Overhead, grey flare-smoke drifts across a scarred expanse of barbed wire, splintered duckboards, and three concrete machine-gun bunkers spitting crossfire from the northern ridge. A faded field order is pinned to a broken timber post.
10. Coils of rusted barbed wire snag on shattered rifle stocks along a shallow mud trench.
```

Save as: 1 `rooms/pale-descent.jpg` · 2 `rooms/pale-grove-south.jpg` · 3 `rooms/pale-thicket.jpg` · 4 `rooms/pale-mycelium-way.jpg` · 5 `rooms/pale-spore-pool.jpg` · 6 `rooms/pale-gill-vault.jpg` · 7 `rooms/pale-nave.jpg` · 8 `rooms/pale-sanctum.jpg` · 9 `rooms/iron-front-crater.jpg` · 10 `rooms/iron-front-wire-west.jpg`

### Places 29

```text
1. Waterlogged duckboards zigzag between flooded shell holes and blackened tree stumps. Straight ahead stands the central concrete pillbox and, set deep into the hillside behind it, a massive steel blast door leading into the Command Tunnels — sealed tight until all three machine-gun bunkers are knocked out.
2. A jagged chain of overlapping shell craters cuts east toward a concrete pillbox perched on the muddy ridge. Broken telegraph wire sparks faintly in the puddles.
3. Thick poured-concrete walls stink of cordite and boiling coolant water. A heavy tripod-mounted machine gun commands the narrow firing slit, ringed by stacked canvas ammo belts.
4. The largest of the three concrete pillboxes anchors the ridge, its floor knee-deep in spent brass and torn ration tins. Behind the gun platform sits a riveted steel blast bulkhead leading north into the Command Tunnels — bolted shut by the bunker line until all three machine-gun nests are silenced.
5. Reinforced concrete slabs scarred by mortar hits enclose a cramped eastern firing post. Crates of stick grenades and canvas ammo belts stack high against the damp wall.
6. A concrete tunnel shored with timber going down under a hill, a blown steel bulkhead hanging open at its mouth and caged lamps along the ceiling.
7. Thick bundles of field-telephone cable run along iron brackets into a shattered switchboard alcove. Sandbagged firing baffles choke the corridor into a brutal kill-zone.
8. Heavy steel blast-shields bolted across the gallery leave only a narrow firing lane in front of an oak-and-iron officer’s door. An officer’s footlocker sits beside a stack of shell casings.
9. A reinforced concrete war room deep underground, a long map table covered in small flags under one brass lamp, with a field telephone and an officer’s chair.
10. A narrow stone switchback cut into a sheer icy summit, giant granite ramparts and a great iron horn on the ridge above.
```

Save as: 1 `rooms/iron-front-wire-centre.jpg` · 2 `rooms/iron-front-wire-east.jpg` · 3 `rooms/iron-front-bunker-west.jpg` · 4 `rooms/iron-front-bunker-centre.jpg` · 5 `rooms/iron-front-bunker-east.jpg` · 6 `rooms/iron-front-tunnel-1.jpg` · 7 `rooms/iron-front-tunnel-2.jpg` · 8 `rooms/iron-front-tunnel-3.jpg` · 9 `rooms/iron-front-hq.jpg` · 10 `rooms/frostpeak-ledge.jpg`

### Places 30

```text
1. Massive granite arches round a giant portcullis of wrist-thick iron bars with an enormous lock, snow blowing through it.
2. Wind-scoured flagstones glitter with black ice across a broad muster yard scaled for twelve-foot warriors. Braziers of burning whale-oil throw long orange shadows across giant weapon racks.
3. Long stone trestle tables and fur-heaped sleeping platforms fill a vaulted garrison hall reeking of hearth-smoke and wet wool. At the northern end stands the massive bronze-studded Inner Bastion Gate, locked tight until Barracks-Jarl Hrimnir yields the Bastion Key.
4. A narrow frost-crusted stone gallery winding up inside a fortress, heavy chains hanging from wall rings, ending at a giant black-iron door.
5. A round granite platform on a mountain top above the clouds, ringed by jagged ice, with a frosted stone execution block and broken chains in the middle.
```

Save as: 1 `rooms/frostpeak-outer-gate.jpg` · 2 `rooms/frostpeak-courtyard.jpg` · 3 `rooms/frostpeak-barracks.jpg` · 4 `rooms/frostpeak-watch-hall.jpg` · 5 `rooms/frostpeak-spire.jpg`

## Portraits

### Portraits 1

```text
1. A young recruit of the Watch in a padded coat, holding a blunted blade the wrong way round, then the right way. The straps of the borrowed jerkin keep slipping. The recruit counts under their breath between swings.
2. A broad guard behind a practice kite shield, content to let you hit it all day. The rim is notched all the way round. Only the eyes show over the boss, and they are patient.
3. A lean guard with a long ashwood pike, who keeps you exactly as far off as they like. The butt of the pike rests in a well-worn hollow. The point never stops tracking your chest.
4. A crow the size of a cat, watching you with a bright, unblinking eye. One eye is bright and the other is milk white. It hops sideways along the stone, keeping the good eye on you.
5. A mangy hound with teeth like old iron, the colour of the casks it noses among. Orange flakes fall from its jaw as it pants. It smells of old iron left out in the rain.
6. A heavy-shouldered shape in salt-stained Watch mail, dragging a notched broadsword across the stone. It stands its watch a beat behind the living. When it turns, the wall shows through its shoulder.
7. A towering Warden in dented plate, motionless under the great bell until a boot touches the top step. A low note comes from somewhere inside its chest. The belfry stones hum whenever it shifts its weight.
8. A barnacle-armoured sea-crab the size of a wash-tub with heavy chipped pincers and sea-foam frothing at its mandibles.
9. A wiry web-fingered sea-raider draped in wet bladderwrack, with pale unblinking eyes and curved bone barbs jutting from its forearms.
10. A chalk-white segmented sea-leech thick as a ship’s cable, rearing up with rows of glassy teeth ringing its sucker mouth.
```

Save as: 1 `mobs/watch-recruit.jpg` · 2 `mobs/watch-shieldbearer.jpg` · 3 `mobs/watch-pikeman.jpg` · 4 `mobs/tower-crow.jpg` · 5 `mobs/rust-hound.jpg` · 6 `mobs/warden-echo.jpg` · 7 `mobs/hollow-bell-warden.jpg` · 8 `mobs/salt-crawler.jpg` · 9 `mobs/kelp-stalker.jpg` · 10 `mobs/tide-leech.jpg`

### Portraits 2

```text
1. A broad-shouldered scaled sea-fiend with coral-ridged forearms, flaring gills, and old iron boat-hooks lodged in its hide.
2. A gaunt salt-crusted sea-witch with webbed fingers and strings of dull shells and silver rattling at her throat.
3. A squat lantern-jawed amphibious brute plated with calcified barnacles, mouth gaping wide in sea spray.
4. A huge pale-eyed sea-serpent coiled beneath wet black stone, its ridged flanks scarred by bent iron harpoons and jaws wide with fangs.
5. A broad-shouldered older fisherwoman in an oiled wool jersey, salt-bleached braid over one shoulder, scarred hands holding a wooden net-needle and a heavy iron boat-hook.
6. A goblin that moves in step with the others, which goblins do not do. It will not hold still long enough to be counted. A bundle of short javelins rattles on its back.
7. A surveyor in a stiff canvas coat, chalk on both hands and a lantern turned low beside them. Their maps of the drift are pinned down with rail spikes, and the eastern side of every one is blank. They have not decided whether that is because nobody has been there.
8. A young cobra-person covered all over in small wet scales. A wide flared cobra hood frames a round smiling scaled face with no nose, only two slits, big eyes with upright slit pupils, and two long thin fangs unfolding from the mouth. The neck is as thick as the head, the neck of a snake.
9. A lean cobra-person covered in dark grey scales, a wide flared cobra hood on each side of a narrow scaled snake face with slit eyes and a forked tongue. A torn fur-lined priest’s surplice hangs from scaled shoulders, and one clawed scaled hand holds up a curved knife.
10. A massive cobra-person, heavy wide hood flared, the blunt face of a pit viper with a broad jaw, slit eyes and fangs. Thick overlapping scales like roof slates armour the neck and shoulders, cracked across one shoulder. A carved wooden church door is held in front as a shield.
```

Save as: 1 `mobs/reef-reaver.jpg` · 2 `mobs/foam-hag.jpg` · 3 `mobs/skerry-gulper.jpg` · 4 `mobs/brine-maw.jpg` · 5 `people/maren-netmender.jpg` · 6 `mobs/goblin-skirmisher.jpg` · 7 `people/surveyor-bram.jpg` · 8 `mobs/naga-hatchling.jpg` · 9 `mobs/naga-acolyte.jpg` · 10 `mobs/naga-temple-guard.jpg`

### Portraits 3

```text
1. A tall woman with smooth stone-like skin in a long grey veil, small snakes pushing at the cloth from inside. Her chalk-dusted hand lifts one corner of it.
2. A medusa with a head of alert snakes all looking different ways, wrapped in two coats and a blanket, drawing a horn bow with a stone-tipped arrow.
3. A heavily muscled medusa with snakes tied back in a kerchief, in a leather apron white with stone dust, a chisel in one hand and a large mallet in the other.
4. A gigantic cobra-woman with a huge flared hood patterned like a pair of eyes, a broad scaled face with slit pupils and bared fangs, four thick scaled arms, a black ribbon tied round one, two of her hands gripping long-handled round copper pans.
5. A stern gorgon in a black nun’s habit with a conductor’s baton raised, the snakes of her hair braided up into a crown. Her eyes are just opening.
6. A regal gorgon queen seated among small fires, heavy furs sliding from her shoulders, a hundred snakes rising from her head to stare at the viewer, and coils of her enormous snake body looped behind the throne.
7. A wounded knight in dented mail sitting against a rock with a shield across the knees, calm and tired. Everything below the waist has turned to cracked grey stone.
8. The ethereal knight is clad in shadowy black armor. It appears as though he was involved in the carnage that occurred here. His soul is trapped here, as he waits for release.
9. The weeping willow has long thins branches. These branches seem to droop in anguish and dismay. You hear a faint sound of crying.
10. A grey toad. Its about the size of a cow. Small horns grow all over its body.
```

Save as: 1 `mobs/veiled-medusa.jpg` · 2 `mobs/medusa-archer.jpg` · 3 `mobs/medusa-sculptor.jpg` · 4 `mobs/naga-brood-warden.jpg` · 5 `mobs/gorgon-abbess.jpg` · 6 `mobs/gorgon-queen.jpg` · 7 `people/dying-warden.jpg` · 8 `mobs/mahn-tor-2300.jpg` · 9 `mobs/mahn-tor-2304.jpg` · 10 `mobs/mahn-tor-2303.jpg`

### Portraits 4

```text
1. The old tree looks as though the wind has battered and torn at it for years. Very few leaves remain. Its limbs are crooked and gnarled. It moans as the wind pushes it back and forth.
2. The cave dweller looks like a mixture of several disgusting monsters. It has a bird's beak, huge white eyes, a furry body, and long clawed hands and feet. It sees you and snarls.
3. A thin wisp of mist that has grown a childlike face and small grasping hands.
4. A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. Its breath leaves no cloud in the cold. It has been following you since the trailhead.
5. A figure made of swamp sitting up out of black water, weed hanging over a wide hungry face.
6. A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Her claws are crusted with sea-salt. Its talons are crusted with sea-salt and older things.
7. A huge heavy-browed ogre in rough hides carrying a boulder under one arm.
8. The mist gathers into a tall, veiled woman with a mistling at her skirts. The giggling you heard was her children. Every path in the mist leads back to her.
9. A warlord in barnacled plate rises from the surf before the altar, sea-water running from the joints. His keep is somewhere under the waves behind him. He fought the battle at the crossing and lost it, and the sea took him rather than let him rest. He has been waiting for someone to finish it.
10. A wraith pouring out of the dark like smoke, with a hollow hooded face, long thin hands, and a broken chain round its neck.
```

Save as: 1 `mobs/mahn-tor-2301.jpg` · 2 `mobs/mahn-tor-2302.jpg` · 3 `mobs/mahn-tor-2305.jpg` · 4 `mobs/mahn-tor-dusk-stalker.jpg` · 5 `mobs/mahn-tor-bog-lurker.jpg` · 6 `mobs/mahn-tor-cliff-harpy.jpg` · 7 `mobs/mahn-tor-hill-ogre.jpg` · 8 `mobs/mahn-tor-mist-matron.jpg` · 9 `mobs/mahn-tor-drowned-lord.jpg` · 10 `mobs/sorcerer-tower-wraith.jpg`

### Portraits 5

```text
1. Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken. He has not slept since the storerooms emptied. Every storeroom below was stripped to feed what he is building, and the hum in the walls is it. He is annoyed to be interrupted.
2. A sleek black cat staring straight out of deep shadow, with bright eyes and a small silver sigil on its collar.
3. A young apprentice with iron bands riveted round both wrists levels a wand at you. The bands keep the wand pointed; the apprentice looks sorry. A ledger number is stamped on each band.
4. A tall candle-flame has come loose from its wick and drifts toward you, guttering. The air around it smells of hot wax and old prayers. Wax runs uphill wherever it has been.
5. A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It giggles whenever one of them fizzes. It throws them at you one at a time, and catches the ones you dodge.
6. A tangled knot of hard light hanging in the air, broken runes and bolts spitting out of it at all angles.
7. A figure of black iron stands by the sceptre, sparks crawling over it like ants. It turns its blank face slowly to follow you. The hair on your arms rises before it moves.
8. A powerful, kindly smiling knight in white and silver plate with a long cloak, resting both hands on an upright greatsword.
9. A rat the size of a hound, sleek from the god's own larder. It eats like it was told to finish everything. Crumbs of gilt cake cling to its whiskers.
10. An empty suit of white-and-silver armour steps down off its stand. The visor is open, and there is nobody in it. Its joints are oiled, and it bows before it swings.
```

Save as: 1 `mobs/sorcerer-tower-shazareth.jpg` · 2 `mobs/sorcerer-tower-cat.jpg` · 3 `mobs/sorcerer-apprentice.jpg` · 4 `mobs/sorcerer-candle-wisp.jpg` · 5 `mobs/sorcerer-phial-imp.jpg` · 6 `mobs/sorcerer-misfire.jpg` · 7 `mobs/sorcerer-spark-sentinel.jpg` · 8 `mobs/redfernes-residence-7900.jpg` · 9 `mobs/redferne-larder-rat.jpg` · 10 `mobs/redferne-hall-armour.jpg`

### Portraits 6

```text
1. A smiling king has stepped out of his frame and left a blank canvas behind. He is still smiling, and still flat. Paint flakes from him when he turns side-on.
2. A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It rattles when it breathes. It counts under its breath, and it does not like your number.
3. Something large paces behind the bars, and the claw-marks on the walls are fresh. It has too many shoulders. Whatever the god kept here, he stopped feeding it.
4. A tall, gracious man in dark velvet rises from beside the hearth with a glass in each hand. One of them is for you, and it always was. Behind his smile the room hums like a machine left running. He has never let a guest leave, and he does not mean to start.
5. A weather-beaten mountain climber in a fur-collared coat, coils of rope over one shoulder and an ice axe in hand.
6. A skinny little horned imp with bat ears, clutching a stolen purse to its chest and smirking.
7. A hulking cyclops with one huge eye and broken teeth, an iron-studded club over its shoulder and a bone in its other hand.
8. A small elemental the size of a child, a rough figure of whirling pebbles and flame with two bright eyes.
9. A tall guardian figure split into four quarters, one of fire, one of water, one of stone and one of whirling air, standing with its arms crossed.
10. A towering elemental of boulders, fire, spray and wind, filling the view, with a cracked stone face.
```

Save as: 1 `mobs/redferne-portrait-shade.jpg` · 2 `mobs/redferne-hoard-keeper.jpg` · 3 `mobs/redferne-pen-thing.jpg` · 4 `mobs/redferne-host.jpg` · 5 `mobs/elemental-canyon-9201.jpg` · 6 `mobs/elemental-canyon-9236.jpg` · 7 `mobs/elemental-canyon-9202.jpg` · 8 `mobs/elemental-canyon-9205.jpg` · 9 `mobs/elemental-canyon-9204.jpg` · 10 `mobs/elemental-canyon-9207.jpg`

### Portraits 7

```text
1. A cult warrior in a hooded striped robe over light armour, four stones hung round the neck, a drawn dagger in each hand.
2. A man-sized elemental of stone slabs and running water with flame showing in the joints.
3. A single snowflake the size of a dinner plate floating upright, razor-edged, with a faint unfriendly face in its centre.
4. A tiny lopsided elemental, a knee-high figure of mud, spark and breeze that has not quite held together.
5. A fist-sized ball of hard light hanging in the air, thin arcs of energy circling it.
6. A drifting bank of mist drawn together into the rough shape of a head and reaching hands, water dripping from it.
7. An elderly magician in a travel-worn robe with a flame in one palm and a ball of water in the other, a map stuffed in his belt.
8. A squat four-legged beast of cracked black rock with molten lava showing in every crack and dripping from its jaws.
9. A thin elegant illusionist in a high-collared coat, shimmering ghost copies of his own face curling up from his fingertips.
10. A quivering blob of clear acid as big as a dog, sparks running through it and the stone smoking beneath it.
```

Save as: 1 `mobs/elemental-canyon-9232.jpg` · 2 `mobs/elemental-canyon-9206.jpg` · 3 `mobs/elemental-canyon-9216.jpg` · 4 `mobs/elemental-canyon-9203.jpg` · 5 `mobs/elemental-canyon-9223.jpg` · 6 `mobs/elemental-canyon-9222.jpg` · 7 `mobs/elemental-canyon-9231.jpg` · 8 `mobs/elemental-canyon-9220.jpg` · 9 `mobs/elemental-canyon-9233.jpg` · 10 `mobs/elemental-canyon-9219.jpg`

### Portraits 8

```text
1. A living pebble the size of a fist with two small eyes and stubby legs, standing its ground.
2. A hulking figure of wet mud with long dripping arms and two dark holes for eyes.
3. A whirling column of dust and grit with two hollow eyes and a wide open mouth.
4. A tall roaring flame with a half-formed human face and figure trapped inside it, pressing to get out.
5. A floating horseshoe of black lodestone bigger than a person, swords, nails and armour stuck all over it, with a humanoid figure held helpless in its pull.
6. A stooped alchemist hung with pouches of herbs and glass flasks, goggles pushed up, a smoking flask ready to throw.
7. A puddle that has risen up in the middle into a small watery head and shoulders with a resentful look.
8. A dragon that breathes cinder, sleet, stone and lightning by turns, fed by the four lines that run under it. Its scales change colour from one line to the next. When it breathes in, every trough in the caldera dims.
9. A weathered vendor leans against a stack of crates among the cairns, a brass counter scale glinting beside him. Every bottle on the crates is stoppered with wax and stamped with the same small number. He watches the canyon, not you. Elixirs for the climb, and for what waits at the top."
10. A huge shaggy white yeti rearing up with its arms raised, ice in its fur and its mouth wide open.
```

Save as: 1 `mobs/elemental-canyon-9217.jpg` · 2 `mobs/elemental-canyon-9221.jpg` · 3 `mobs/elemental-canyon-9224.jpg` · 4 `mobs/elemental-canyon-9226.jpg` · 5 `mobs/elemental-canyon-9227.jpg` · 6 `mobs/elemental-canyon-9234.jpg` · 7 `mobs/elemental-canyon-9214.jpg` · 8 `mobs/elemental-dragon.jpg` · 9 `people/elixir-vendor.jpg` · 10 `mobs/blizzard-pass-yeti.jpg`

### Portraits 9

```text
1. A small sly leprechaun with a pointed beard, a battered buckled hat and an evil grin, snow on his shoulders.
2. A lean white hunter that you see only once it has started moving. No breath clouds in front of its face. The snow barely takes its prints.
3. A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes. Your own breath drifts toward it and does not come back.
4. Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest. Splinters break from its joints and ring on the floor.
5. A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving. Wet leaves close behind it without a sound.
6. An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip. The axe edge is bright from constant honing.
7. A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves. Frost climbs your boots while it decides.
8. A frost-bearded surveyor in a thick fur-lined coat leaning on an ice pick, squinting into the distance.
9. A lean middle-aged desert traveller in a patched dusty cloak and headscarf, a pack on one shoulder, looking sideways.
10. A stout bald armourer in a leather apron over bronze scale mail, a breastplate held under one arm.
```

Save as: 1 `mobs/blizzard-pass-seamas.jpg` · 2 `mobs/ice-stalker.jpg` · 3 `mobs/frost-wraith.jpg` · 4 `mobs/crevasse-golem.jpg` · 5 `mobs/vale-prowler.jpg` · 6 `mobs/orc-forager.jpg` · 7 `mobs/rime-archon.jpg` · 8 `people/surveyor-halv.jpg` · 9 `mobs/ylsrim-traveler.jpg` · 10 `mobs/ylsrim-max.jpg`

### Portraits 10

```text
1. A strong weathered woman smith with rolled sleeves and a bright headscarf, a curved scimitar resting on her shoulder.
2. A tall, very upright high priestess in plain heavy robes and a basalt sun pendant, one hand raised as she speaks.
3. A giant of a warrior with long brown hair streaming behind him and enormous arms, in worn dirty battle armour.
4. A stocky, strongly built martial arts master in a plain belted wrap, both open hands held ready.
5. A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit. The sand moves a moment before it does.
6. A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap. A curved knife rides low on one hip.
7. A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step. Kael watches your feet and not your blade.
8. One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly. The smile arrives well before the knife.
9. A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it. Bramm plants both boots and waits for you to come to it.
10. A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip. The long point circles lazily, looking for a way in.
```

Save as: 1 `mobs/ylsrim-shiela.jpg` · 2 `mobs/ylsrim-priest.jpg` · 3 `mobs/ylsrim-roshd.jpg` · 4 `mobs/ylsrim-segata.jpg` · 5 `mobs/sand-viper.jpg` · 6 `mobs/dune-bandit.jpg` · 7 `mobs/kael.jpg` · 8 `mobs/desert-cutthroat.jpg` · 9 `mobs/bramm.jpg` · 10 `mobs/pit-pikeman.jpg`

### Portraits 11

```text
1. A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands. Every third word Zahara speaks, the lamps dip.
2. A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off. Heat shimmers from the plates across the chest.
3. A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen. A slow breath goes in, and the stance settles.
4. A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat. It keeps checking a spring knife that does not need checking.
5. A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders. Every few paces it stops, clicks, and looks again.
6. A tinker muttering over a sparking coil. Every spell is spoken aloud. The words it mutters come out slightly before its lips move.
7. A field mouse as big as a badger, and it has friends. It is far too bold for something so small. Its whiskers shake while it decides about you.
8. A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it. It grooms one paw and never takes its eyes off you.
9. The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. "Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here." The blueprints at his belt are stained with tea and grease.
10. A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up. Black oil weeps from the rivets along its spine.
```

Save as: 1 `mobs/zahara.jpg` · 2 `mobs/kiln-guard.jpg` · 3 `mobs/dojo-disciple.jpg` · 4 `mobs/gnome-skirmisher.jpg` · 5 `mobs/clockwork-sentry.jpg` · 6 `mobs/gnome-tinker-hexer.jpg` · 7 `mobs/field-mouse.jpg` · 8 `mobs/mouse-king.jpg` · 9 `mobs/chief-tinker-pipwick.jpg` · 10 `mobs/corrupted-bore-golem.jpg`

### Portraits 12

```text
1. An old gnome sits with her back to the sundial. She is watching the floorboards. She has the look of someone who has been waiting for help and has stopped expecting it.
2. A gnome scientist in two pairs of spectacles, his fingers black with ink, hunched over a ledger with a measuring rule.
3. A lanky, moss-shouldered troll hunches low among the heather, knuckles dragging over the stones. Its dull yellow eyes track movement across the ridge. Old spear scars knit visibly across its grey-green hide as it prowls the hills.
4. A broad, slate-skinned troll shoulders a splintered wagon axle like a cudgel. Lichen crusts its brow like an old boundary stone. It charges anything warm-blooded that crosses its stretch of moor.
5. A lean, web-toed swamp troll crouches half-submerged in black sedge, long talons dripping peat. It moves across quaking bog without a splash. Unlike its heavier kin, it darts in fast to rake tendons and fade back into the reeds.
6. A bloated, peat-black troll drags a rusted anchor chain through the stagnant water. Steam rises off its foul, self-mending hide. It smells of bog-iron and wet bone, and it hunts the causeway tirelessly.
7. A towering troll with plates of rusted swamp-iron wired straight into its own flesh. Every ragged breath steams in the chill mire air. It is one of Ulgath’s chosen enforcers, roaming the deep swamp in search of intruders.
8. An ancient, crowned colossus of knotted muscle and bog-iron scars towers beneath the vault of roots. A slab of jagged iron rests across one scarred shoulder. Broken shields and rusted helms are braided into its matted mane, and deep wounds close before your eyes.
9. A tall, peat-tanned corpse in verdigris bronze mail stands before the inner threshold, gripping a blackened targe. Pale blue cold lingers in its hollow eyes. It still keeps the tally of the dead who enter the barrow.
10. A sinewy bog-preserved warrior wrapped in black burial linen clutches twin notched bronze knives. Cold bog-water drips from its jaw without ceasing. It circles the burial niches in eerie silence, waiting to hamstring tomb-robbers.
```

Save as: 1 `people/elder-nissa.jpg` · 2 `people/grimbottle.jpg` · 3 `mobs/moore-hill-troll.jpg` · 4 `mobs/moore-stone-troll.jpg` · 5 `mobs/moore-bog-stalker.jpg` · 6 `mobs/moore-bog-troll.jpg` · 7 `mobs/moore-mire-brute.jpg` · 8 `mobs/troll-king-ulgath.jpg` · 9 `mobs/barrow-seneschal.jpg` · 10 `mobs/grave-warden.jpg`

### Portraits 13

```text
1. A massive funerary warlord crowned in tarnished bog-gold hefts a bearded funeral axe. Grey ash drifts from the seams of its ancient mail. Laid to rest with a hundred oaths, it rises furious whenever the living tread its hall.
2. A gaunt, water-logged wraith in a twisted gold torc mouths a soundless dirge. Frost gathers on the flagstones wherever its ragged cloak trails. Its whispered curses peel the warmth straight from bone and steel.
3. A crowned skeleton bound in bog-oak roots floats above the ossuary floor, a cold blue sigil burning inside its ribcage. Whispering corpse-mist coils around its fingers. It is the last seal holding the hidden treasure vault shut.
4. An armoured tomb-guard draped in tarnished gold chains stands watch over the sunken hoard. Its blade is bright despite centuries underground. Even with the outer seals broken, it yields the kings’ treasure only to force.
5. A mangy yard-dog fused mid-rib with a hissing white goose, its jagged wings beating out of sync with four twitching legs. Faint grey static crackles along the seam down its spine. Failing world-code welded two Training Yard fixtures into one rabid hunter.
6. A segmented barley-beetle carapace splits open to reveal rat-whiskered jaws and a dripping vinegaroon tail. Its legs click in an unnatural, stuttering rhythm. Fragments of the Calibration Wing and Training Yard have collapsed together inside its shell.
7. Six jointed spider legs burst straight out of a grave-rotted ghoul’s ribcage, hoisting its jawless skull sideways. Broken strands of pale silk flutter behind it like torn wire. The Graveyard and Web-Forest collided here and never separated.
8. A bleached graveyard skeleton fused to the heavy shoulders of a Haon-Dor stag, crowned with rusted iron-tipped antlers. Badger claws sprout where its gauntleted hands should be. It lowers its rack and charges anything that enters its grid square.
9. A hunched Miden’Nir worg with a goblin’s grinning torso jutting straight from its shoulders, clutching a bent spear in a wolf-clawed fist. Both mouths snarl in broken harmony. It bounds across the stripped flats with ferocious, jerky speed.
10. A bloated graveyard zombie grafted onto the abdomen of a Web-Forest queen spider, dragging a frayed lattice of grey static-silk. Pale eyes blink out of its torso. Every step leaves dead black pixels burned briefly into the stone.
```

Save as: 1 `mobs/ashen-jarl.jpg` · 2 `mobs/drowned-skald.jpg` · 3 `mobs/peat-lich.jpg` · 4 `mobs/moore-vault-wight.jpg` · 5 `mobs/waste-goose-hound.jpg` · 6 `mobs/waste-rat-beetle.jpg` · 7 `mobs/waste-spider-ghoul.jpg` · 8 `mobs/waste-stag-skeleton.jpg` · 9 `mobs/waste-goblin-worg.jpg` · 10 `mobs/waste-shroud-spinner.jpg`

### Portraits 14

```text
1. A hulking twisted orc from the sewers whose forearms end in coiling, fanged viper necks instead of hands. Tarnished sewer iron is fused right into its scaled chest. It thrashes violently at every living shape that crosses the ravine.
2. A towering nightmare stitched from half a dozen broken dungeons — stag antlers, bear shoulders, spider legs, skeletal ribs, and snapping wolf-and-goose heads flickering with pale static. Failing code hums inside its hollow chest.
3. A child-sized porcelain android in faded striped overalls darts between the shelves, grinning with painted red lips. Twin packing-knives click out of its brass wrists. Its head swivels a full half-turn without breaking stride.
4. A painted tin-and-iron nutcracker android marches stiffly down the aisle, a brass key spinning furiously in its back. Its oversized iron bayonet is honed to a razor edge. Built to salute children, it now impales anything that moves.
5. A pale, long-limbed android puppet dangles from humming overhead copper cables, fingers sparking with blue workshop current. Its glass eyes click open and shut in rapid succession. It whips arcs of live voltage down the packing aisles.
6. A squat, brightly lacquered clown-doll rolls forward on iron casters, chuckling through a tin speaker-box. A spinning brass saw-wheel buzzes where its right hand should be. Oil and red paint streak its ruffed collar.
7. An unfinished, skinless brass-and-steel android torso stalks off the conveyor belt, hydraulic claws snapping shut like bolt-cutters. Two bare glass eyes stare out of its open skull-frame. Even half-built, it obeys Chunky’s kill order.
8. A towering, velvet-coated android mannequin stands guard before the master breaker, swinging a heavy iron riveting-maul. Its immaculate porcelain face is painted with a serene, terrifying smile. Chunky posted it here to keep anyone from shutting down production.
9. A scarred, red-haired android doll in oil-stained denim overalls perches on a velvet display chair, flipping a gleaming serrated butcher’s knife. Behind its bright glass eyes hums a cold, homicidal clockwork mind. Master Geppo’s finest prototype seized the workshop, rewired every doll on the floor, and giggles softly as it lunges for your ankles and throat.
10. A grey-haired clockmaker with oil-stained fingers and brass magnifiers pushed up onto his forehead grips a cracked wrench behind a stack of drafting tables. His hands shake as he listens to the clanking outside. He built the finest wind-up androids in the realm until his master prototype turned on him.
```

Save as: 1 `mobs/waste-sewer-hulk.jpg` · 2 `mobs/waste-prime-chimera.jpg` · 3 `mobs/porcelain-stocker.jpg` · 4 `mobs/windup-soldier.jpg` · 5 `mobs/clockwork-marionette.jpg` · 6 `mobs/sawblade-clown.jpg` · 7 `mobs/assembly-drone.jpg` · 8 `mobs/porcelain-overseer.jpg` · 9 `mobs/boss-chunky.jpg` · 10 `people/toymaker-geppo.jpg`

### Portraits 15

```text
1. A hairless, chalk-white genderless figure crouches beneath a giant mushroom cap, its smooth face featureless save for two huge black eyes and a round mouth ringed with small needle teeth. It makes no sound at all except a wet clicking from its circular jaw.
2. A gaunt, noseless pale being glides between luminous toadstools, its round, tooth-ringed mouth opening wide in silent hunger. Pale grey spores cling to its smooth, genderless shoulders.
3. A towering, broad-shouldered Pale One with no nose, enormous unblinking eyes, and a wide circular maw packed with concentric rings of small teeth. It swings long, smooth forearms heavy as stone stalactites.
4. A slender, floating Pale One whose huge black eyes reflect the blue glow of subterranean fungi; its noseless face splits into a silent, tooth-ringed O. Cold psychic pressure radiates from its gaze.
5. A tall, genderless Pale One with huge luminous eyes and a round, tooth-ringed mouth held open in a silent drone. Pale filaments of ward-light stream from its raised palms straight onto the Pale Sovereign.
6. A matching tall, noseless Pale One whose huge black eyes lock onto yours while its circular tooth-ringed mouth hums a sub-audible chord. Bright threads of protective ward-magic bind it to the Pale Sovereign.
7. An immense, alabaster, genderless figure floats above the fungal dais — no nose, vast abyssal eyes, and a wide circular mouth lined with triple rows of needle teeth.
8. A greatcoated soldier in a dented steel helmet crouches behind soaked sandbags, cycling a bolt-action rifle through the smoke. Mud crusts his boots to the knee. He fires flat across the shell-pocked wire whenever a helmet shows.
9. A water-cooled heavy machine gun pokes through a narrow concrete embrasure, belching brass casings and sweeping the western wire. Two helmeted gunners feed cloth ammo belts in grim rhythm.
10. A twin-shielded heavy machine gun dominates the central concrete pillbox, chattering in blistering bursts across No Man’s Land. Spent brass lies ankle-deep behind the sandbags.
```

Save as: 1 `mobs/pale-stalker.jpg` · 2 `mobs/pale-forager.jpg` · 3 `mobs/pale-hulk.jpg` · 4 `mobs/pale-whisperer.jpg` · 5 `mobs/pale-cantor-left.jpg` · 6 `mobs/pale-cantor-right.jpg` · 7 `mobs/pale-sovereign.jpg` · 8 `mobs/trench-rifleman.jpg` · 9 `mobs/bunker-mg-west.jpg` · 10 `mobs/bunker-mg-centre.jpg`

### Portraits 16

```text
1. An armoured concrete pillbox on the eastern ridge houses a rattling belt-fed machine gun flanked by stacked grenade crates. Its gunners sweep the shell craters with disciplined crossfire.
2. A crouching shock-trooper in a snouted canvas gas mask clutches a spiked trench club and a serrated bayonet. He darts between concrete blast baffles without a word. Elite tunnel defenders like him guard every bend leading to the General’s command bunker.
3. A broad-shouldered combat engineer clad in heavy blackened breastplate steel hefts a sharpened trench shovel like a battleaxe. Mortar dust coats his visor slit. He holds the narrow subterranean gallery with brutal discipline.
4. A tall, scarred commander in a mud-hemmed greatcoat and blackened steel cuirass stands beside a map-draped table, drawing a razor-honed cavalry sabre and a heavy service revolver. Cold artillery thunder shakes dust from the concrete ceiling above him. He has held the Iron Front through ten thousand shells and refuses to surrender a single inch of trench.
5. A twelve-foot blue-skinned giant in fur-trimmed iron mail stands watch in the driving snow, leaning on a jagged halberd. Frost cakes its braided beard. It bellows an alarm the instant a mortal climbs onto the battlements.
6. A scar-faced frost giant captain clad in riveted iron shoulder-plates guards the outer portcullis, a forearm-long iron gatehouse key chained to his belt. He hefts a frost-rimed battleaxe. Nobody passes the first checkpoint without taking that key off his corpse.
7. A towering, white-bearded giant war-chief stands before the inner bastion gate, swinging a spiked bronze flail. The heavy Bastion Key hangs from an iron ring on his chest.
8. A hunched, iron-manacled mountain giant blocks the final stairs to the Execution Spire, dragging a heavy chain-hook. The black-iron Spire Key dangles from his gauntlet. He is the last lock standing between you and Jarl-King Thrym’s execution block.
9. A colossal, crowned frost giant towers beside a blood-stained execution block atop the wind-lashed spire, raising a glacial war-maul over Prisoner Astrid. Every breath clouds the freezing summit air.
10. A bruised, frost-bitten mountain scout kneels beside the granite execution block in heavy iron chains, glaring defiantly up at Jarl-King Thrym. She watches the door with desperate hope.
```

Save as: 1 `mobs/bunker-mg-east.jpg` · 2 `mobs/trench-stormtrooper.jpg` · 3 `mobs/tunnel-sapper.jpg` · 4 `mobs/iron-general.jpg` · 5 `mobs/frost-giant-sentry.jpg` · 6 `mobs/giant-gate-captain.jpg` · 7 `mobs/giant-barracks-jarl.jpg` · 8 `mobs/giant-jailer-varg.jpg` · 9 `mobs/giant-king-thrym.jpg` · 10 `people/frostpeak-prisoner.jpg`

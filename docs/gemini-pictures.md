# Rooms and portraits to make in Gemini

Written by `node scripts/gemini-pictures.mjs`: do not edit it by hand. 457 places and 216 portraits are missing.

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
1. A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth. Seven empty pegs line the oak rack above a worn bench, each peg numbered cleanly beneath two remaining cloak hooks.
2. A small stone landing halfway up a spiral stair in an old tower, lit by narrow arrow slits. A long fresh scrape runs across the floor where something heavy has been dragged.
3. Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple. Thick, mist-hung evergreens crowd the eastern shore where a damp trail winds toward the Web-Forest's still pool.
4. Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.
5. Weathered headstones leaning in thistles on a gentle rise, draped in damp moss, with a drag trail through the dirt between them.
6. Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.
7. A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.
8. Stone tombs split apart by the thick roots of an old oak that burst up through the flagstones, two of the graves standing open.
9. A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.
10. The edge of an ancient oak wood by the sea, the last trees bent hard inland and crusted with salt. Wind-flattened bracken and sea grass run down toward grey water.
```

Save as: 1 `rooms/warden-alcove.jpg` · 2 `rooms/mezzanine-landing.jpg` · 3 `rooms/watchtower-pond.jpg` · 4 `rooms/cemetery-nw.jpg` · 5 `rooms/cemetery-ne.jpg` · 6 `rooms/cemetery-w.jpg` · 7 `rooms/cemetery-e.jpg` · 8 `rooms/cemetery-sw.jpg` · 9 `rooms/cemetery-se.jpg` · 10 `rooms/saltreach-verge.jpg`

### Places 2

```text
1. A long back of granite, scoured bare by the wind, looks down on Saltreach: a handful of sod roofs, one thread of smoke, and a grey harbour with too few boats in it.
2. The green of a tiny fishing village: a patch of salt-bitten grass with a stone well and an iron fire basket, ringed by low stone cottages with turf roofs and bolted shutters.
3. Stone cabins crowd so close that their sod roofs nearly touch over the alley. The storm shutters are bolted from inside, and somebody has chalked a tally of days on one door. Barrels of brined herring line the walls, sweating salt.
4. A narrow footpath climbing through wind-bent bracken along a bare sea headland, a cliff edge on one side and a fishing village small in the bay below.
5. The rafters are black with a hundred years of alder smoke. Racks of split fish swing over the salt bins, turning slowly, though you feel no draught.
6. A long sea-wall of huge worn granite blocks, its top slick with weed, waves breaking over one side and still grey harbour water on the other.
7. Driftwood frames stand in rows across the mud, hung with hemp nets. They should be drying.
8. Greased timber skids run down the shingle into the surf. The skiffs that should sit on them lie broken on the gravel instead, every hull stove in from below.
9. A granite pier runs out into deep water, and the waves go straight over it. Iron spikes jut from the edges where the boats once moored. Most are bent the same way: seaward, as though something had pulled.
10. High promontory overlooking the entire bay. An iron basket cradles an eternal watch-fire whose tarnished brass mounting ring bears the cold-stamped mark 10023.
```

Save as: 1 `rooms/saltreach-ridge.jpg` · 2 `rooms/saltreach-square.jpg` · 3 `rooms/saltreach-cottages.jpg` · 4 `rooms/saltreach-headland.jpg` · 5 `rooms/saltreach-smokehouse.jpg` · 6 `rooms/saltreach-causeway.jpg` · 7 `rooms/saltreach-nets.jpg` · 8 `rooms/saltreach-slipway.jpg` · 9 `rooms/saltreach-jetty.jpg` · 10 `rooms/saltreach-watchfire.jpg`

### Places 3

```text
1. Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor. Glowing anemones cling to overhead limestone.
2. Black basalt teeth show between the surges and vanish again. The ribs of old ships are wedged among them, picked clean.
3. A basalt arch as high as a temple stands half drowned, and the sea goes in under it and does not seem to stop. Whale ribs lie cracked across the floor of the cave. Whatever broke them had a use for the marrow.
4. A timber signal tower has come down across the thorns, and the thorns have taken it. One long observation beam still points at the sky. Nobody lit one.
5. Rows of apple trees stand black and dead in scorched earth, and every one of them is heavy with fruit. The apples are pale, perfect and cold to the touch. No bird has been at them.
6. Goblin rope-bridges sway between the high branches, braided from bark, hair and stolen harness. The planks creak under your weight, which the goblins have certainly thought of.
7. Pens of sharpened briar and split rail crowd under the trees. The ground inside is trodden to paste and scattered with bones chewed to splinters. It stinks of wet fur, and the gates are tied from the outside with very good knots.
8. Supply wagons from Midgaard have been tipped over and dragged into a wall across the trail. Torn sacks and broken wheels fill the gaps. One wagon still rests on its axle, and something square and iron is pinned under it.
9. A narrow shelf of wet shale on the lip of a ravine filled with mist, with broken wagons just visible at the bottom.
10. A causeway of logs runs just under the surface of the black water. You cannot see it, only feel for it with your feet.
```

Save as: 1 `rooms/saltreach-cave.jpg` · 2 `rooms/saltreach-reef.jpg` · 3 `rooms/saltreach-arch.jpg` · 4 `rooms/watch-tower-ruin.jpg` · 5 `rooms/inn-orchard.jpg` · 6 `rooms/canopy-walk.jpg` · 7 `rooms/worg-den.jpg` · 8 `rooms/wagon-graveyard.jpg` · 9 `rooms/ravine-ledge.jpg` · 10 `rooms/mud-ford.jpg`

### Places 4

```text
1. A dripping limestone cave with a wide natural stone basin of black water in the middle and a rough passage leading on behind it.
2. A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone. A low electrical hum vibrates faintly through the rock floor.
3. A low brick sewer chamber where black water slides over a long stone weir into a lower channel. An iron rung ladder climbs the wall to a round shaft.
4. A round brick cistern drained dry, with a cracked mud floor, high-water stains on the wall, a tool rack, and an iron rung ladder going up to a hatch.
5. A collapsed timber watch post built into a wall of spiked logs and wire, with a row of poles carrying skulls that all face inward.
6. A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.
7. A dry, fortified timber alcove smells pleasantly of cedar shavings, paraffin lamp oil, and banked coal from an iron cast stove. Thick pine props hold back the ceiling, creating an oasis of warmth and quiet amid the damp subterranean tunnels.
8. Heavy oak haulage props lean precariously under fractured shale slabs, groaning with every gust that filters down from the northern opening. Rotted ore carts sit half-buried in scree, their rusted iron bands flaking away in sheets. A padlock secures a battered steel foreman's chest.
9. Knee-deep black drainage water sloshes through this low-arched drainage ditch, thick with mineral scum and rotten wooden ties. Slender stone ledges offer muffled passage along the wall for those careful enough to keep out of the splashing murk.
10. The dry, biting smell of saltpeter and charcoal hangs heavy in this narrow slate niche cut out of the shale wall. Tightly bound iron hoops secure stacks of wax-sealed gunpowder barrels and spools of braided copper detonation wire.
```

Save as: 1 `rooms/cave-cistern.jpg` · 2 `rooms/drill-yard.jpg` · 3 `rooms/sewer-weir.jpg` · 4 `rooms/sewer-dry-cistern.jpg` · 5 `rooms/orc-shrine.jpg` · 6 `rooms/orc-crawlway.jpg` · 7 `rooms/mine-camp.jpg` · 8 `rooms/mine-gallery.jpg` · 9 `rooms/mine-sump.jpg` · 10 `rooms/mine-powder.jpg`

### Places 5

```text
1. Ankle-deep mineral runoff saturated with rust-orange sediment streams along the floor of this collapsed haulage drift. Wide, ribbed compression grooves cut deep through the mud and broken shale, tracing the passage of something massive that burrowed through the ceiling rock toward the north. Rotting support beams lean precariously above the waterline.
2. The Entrance to the Mountain, in an underground dwarven village, with nobody in it. A view an entrance to the dwarven kingdom. It stands open a hand's width, and has been standing like that for long enough to rust.
3. Inside the Entrance, in an underground dwarven village, with nobody in it. Everything here is covered in soot and very grimy.
4. A Store Room, in an underground dwarven village, with nobody in it. There is a layer of dust on the floor at least three inches thick! It is probable that not many people have been in here for many months.
5. A Turn in the Road, in an underground dwarven village, with nobody in it. The houses are cut into the rock on both sides, and every door is shut.
6. The Hospital, in an underground dwarven village, with nobody in it. A view inside the Dwarven Hospital. All the beds are full, and all the patients are stone.
7. The First Barrack Room, in an underground dwarven village, with nobody in it. A view the main room of the barracks, with rows of short, wide beds.
8. The Path to the Castle, in an underground dwarven village, with nobody in it. A view on a path that will eventually lead to the castle, or back to the dwarven village, whichever way you wish to go.
9. The Door to the Castle, in an underground dwarven village, with nobody in it. The castle is a single smooth tower, cut out of the pillar that holds up the roof of the cavern.
10. The Wine Cellar, in an underground dwarven village, with nobody in it. There are nine chairs round a long table, all pushed back at once. Stairs go up.
```

Save as: 1 `rooms/mine-seam.jpg` · 2 `rooms/dwarf-gate.jpg` · 3 `rooms/dwarf-inside.jpg` · 4 `rooms/dwarf-store.jpg` · 5 `rooms/dwarf-road.jpg` · 6 `rooms/dwarf-hospital.jpg` · 7 `rooms/dwarf-barracks.jpg` · 8 `rooms/dwarf-path.jpg` · 9 `rooms/dwarf-castle-door.jpg` · 10 `rooms/dwarf-cellar.jpg`

### Places 6

```text
1. Inside the Castle, in an underground dwarven village, with nobody in it. A view just inside the castle. It is very tubular in shape, and it is very featureless.
2. The Queen's Waiting Room, in an underground dwarven village, with nobody in it. This is the Queen's waiting room, and everyone in it has been waiting. Forty courtiers stand along the walls, with their hats in their hands, and all of them are granite. At the far end is a throne, and what sits on it is only partly granite. Stairs go down.
3. The Great Eastern Desert, in a desert, with nobody in it. The grass gives up, and then the road does.
4. A Small Oasis, in a desert, with nobody in it. A ring of palms stands round a pool in the sand. The water is clean, and clear to the bottom, and there are white stones down there as well.
5. The Grand Gate of Thalos, in a ruined desert city, with nobody in it. A view under a gigantic stone archway. The two steel gates have been forced open and have rusted in place. A hollow gust of wind blows by you into the deserted, and seemingly destroyed, city.
6. Main Street of Thalos, in a ruined desert city, with nobody in it. This was once a magnificent street, but now is in total ruin. The street is barren and windswept and the silence is unending. Howls and screams echo through the deserted city.
7. The City Hall, in a ruined desert city, with nobody in it. This is the main reception area of Thalos' city hall. The walls have been charred and scored massively and debris is spread from wall to wall. Obviously no one will be seeing you through today.
8. The Private Gardens, in a ruined desert city, with nobody in it. What a shame that the destruction also touched this once beautiful place. Flowers and trees have been smashed into the ground and lawn benches thrown through walls. A large marble fountain in the center of the courtyard still stands, though, defying any attempts to destroy its beauty.
9. The Temple of Thalos, in a ruined desert city, with nobody in it. A view within one of the most holy places in the realm. This stunning domed temple once housed the city's worshipers en masse. Long benches lie toppled and the altar desecrated. Large chunks of stone have fallen from the roof, sending sunlight streaming in on you.
10. A Bath House, in a ruined desert city, with nobody in it. This was once the bath house for the commoners of the city. Hot steamy water still wells up from a hole in the floor, and somebody has cut steps into the side of it, going down. They are dry, and that should not be possible.
```

Save as: 1 `rooms/dwarf-castle.jpg` · 2 `rooms/dwarf-queen.jpg` · 3 `rooms/desert-road.jpg` · 4 `rooms/desert-oasis.jpg` · 5 `rooms/thalos-gate.jpg` · 6 `rooms/thalos-street.jpg` · 7 `rooms/thalos-hall.jpg` · 8 `rooms/thalos-garden.jpg` · 9 `rooms/thalos-temple.jpg` · 10 `rooms/thalos-bath.jpg`

### Places 7

```text
1. The Market Place, in a ruined desert city, with nobody in it. A view in the middle of a large square lined on each side with baskets, carts, and stands of all shapes and sizes. Abandoned, these little shops still contain some of their goods once sold to a demanding public.
2. The Tavern of the Sun, in a ruined desert city, with nobody in it. A glorious place in its prime, this tavern now lies in ruin; tables and chairs are broken, bottles and glasses shattered, and a small performance stage crushed. Musical instruments and personal belongings lie under the rubble, but the people they once belonged to are not with them.
3. Under a Ruined Watchtower, in a ruined desert city, with nobody in it. A view at the base of a tall watchtower built to protect the city from invaders. From the looks of things, it did not do a good job.
4. The Thalos Watchtower, in a ruined desert city, with nobody in it. A view atop one of the city watchtowers. The view is magnificent from here and you can see all the way to the western mountains. Every window faces inward, over the city, and every one is full of eyes.
5. The City Entrance, in an underground city of dark elves, with nobody in it. A view at the entrance to a small underground city. Dry steps climb back up through the steam.
6. A City Street, in an underground city of dark elves, with nobody in it. A view along a highly ornate street going north to the gate and south into the city.
7. The Slave Chamber, in an underground city of dark elves, with nobody in it. The room is in shambles. Straw is strewn all about the room as beds for the unfortunate creatures who have fallen prey to drow imperialism.
8. The Third House, in an underground city of dark elves, with nobody in it. A view inside the third house of the city; it is fairly well decorated by drow standards, having a few statues, murals and such.
9. The Main Gate of the First House, in an underground city of dark elves, with nobody in it. A view at the entrance to the first house of the city. A large gate, almost as big and elegant as the one at the entrance to the city, stands here.
10. The Weaponsmaster's Chamber, in an underground city of dark elves, with nobody in it. The floor of this chamber is marked with circles inside circles, and there are no chairs. Every weapon you have ever seen hangs on the walls, and several that you have not.
```

Save as: 1 `rooms/thalos-market.jpg` · 2 `rooms/thalos-tavern.jpg` · 3 `rooms/thalos-alley.jpg` · 4 `rooms/thalos-tower.jpg` · 5 `rooms/drow-entrance.jpg` · 6 `rooms/drow-street.jpg` · 7 `rooms/drow-slaves.jpg` · 8 `rooms/drow-house.jpg` · 9 `rooms/drow-square.jpg` · 10 `rooms/drow-hall.jpg`

### Places 8

```text
1. The Entrance to the Temple, in an underground city of dark elves, with nobody in it. The temple is the largest building in the city. Even its doors are beyond imagination. Inside of the temple entrance, the walls are made of gold and black metal.
2. A Long Hallway, in an underground city of dark elves, with nobody in it. A view in a long hallway lined with black metal. The walls are engraved with pictures of elves and spiders. As you look down the hallway you can make out one or two figures moving away from you.
3. The Robing Room, in an underground city of dark elves, with nobody in it. Robes hang in rows from the ceiling, and a pale mist stands in the aisles between them.
4. The Grand Stairway, in an underground city of dark elves, with nobody in it. A view at the bottom of a giant obsidian stairway. The edges are trimmed with gold.
5. The Main Chamber, in an underground city of dark elves, with nobody in it. This is the side of a large auditorium used for services by the drow priestesses.
6. The Altar, in an underground city of dark elves, with nobody in it. A view in front of a highly and freshly bloodstained altar. Engraved on the top of the altar is a giant spider with a human head. Above you is an enormous illusion of a woman turning into a giant spider and back again.
7. A bare stone cell furred all over with frost. A boulder of clear ice as big as a cow stands on an altar with a small light inside it, and a long oak casket rimed with ice lies at its foot.
8. A low vaulted crypt running back into darkness, a stone bishop lying on each tomb. Squat iron stoves stand glowing between the tombs, joined by pipes, and a bronze arch opens at the far end.
9. A low brick vault full of long rows of copper warming pans, each holding a leathery egg the size of a pumpkin with a small name card. One tray by the door is cold, its eggs split, with a black ribbon laid over them.
10. A round ancient chamber lined with tall mirrors, every one turned to face the wall. In the middle furs and small fires are heaped round a throne built of broken stone saints.
```

Save as: 1 `rooms/drow-temple-door.jpg` · 2 `rooms/drow-hallway.jpg` · 3 `rooms/drow-mist.jpg` · 4 `rooms/drow-stair.jpg` · 5 `rooms/drow-chamber.jpg` · 6 `rooms/drow-altar.jpg` · 7 `rooms/gothic-winter-cell.jpg` · 8 `rooms/gothic-crypt.jpg` · 9 `rooms/gothic-hatchery.jpg` · 10 `rooms/gothic-sanctum.jpg`

### Places 9

```text
1. Tall, windless pines close overhead, choking out the pale mountain sky. Behind you, the steep trail drops back out toward the dwarven mountain gate; ahead, the dark track presses south into stagnant, silent woods where a weathered marker leans beside the path.
2. A narrow path between huge leafless skeletal trees that meet overhead, a few thin shafts of light falling on the bare forest floor.
3. A small round clearing where three forest paths meet, lit from a gap in the trees. Letters have been scrawled in blood in the dirt at its centre.
4. A small path squeezed between close black trunks under a solid roof of branches, choked with moss and dead needles.
5. The last trees of a dark wood on one side and open rocky foothills on the other, a path crossing from one to the other.
6. A forest path turned to a wet quagmire, deep footprints filling with water, dark trees on both sides and a swampy track branching off.
7. A steep path of loose broken rock climbing out of dark trees toward bare hills, with a slide mark where somebody fell.
8. A damp track leading under thick trees into a black swamp, with pale gas hanging over the water.
9. A bend in a forest path: dank ground and reeds ahead, and stony hills beyond the trees to one side.
10. A rough stony path winding between low bare rocky hills.
```

Save as: 1 `rooms/mahn-tor-2300.jpg` · 2 `rooms/mahn-tor-2301.jpg` · 3 `rooms/mahn-tor-2302.jpg` · 4 `rooms/mahn-tor-2304.jpg` · 5 `rooms/mahn-tor-2303.jpg` · 6 `rooms/mahn-tor-2305.jpg` · 7 `rooms/mahn-tor-2309.jpg` · 8 `rooms/mahn-tor-2327.jpg` · 9 `rooms/mahn-tor-2306.jpg` · 10 `rooms/mahn-tor-2308.jpg`

### Places 10

```text
1. A soggy swamp path between round pools of quicksand and heaps of rotting plants.
2. This is a small intersection. You are struck by the carnage here when you enter the clearing. There appears to have been a great battle here. Pieces of beaten armour and broken blades lie all around.
3. A treacherous swamp with gas bubbling up and mist over the ground, huge gnarled trees hung with moss closing out the sky.
4. A steep hillside of broken rock and boulders with a faint climbing track picking its way up.
5. A raised bend of firm ground in a swampy path, looking out over a wide dark swamp filled with mist.
6. A flat shelf of ground at the edge of steep foothills, old bones scattered on it, with a narrow pass cutting down the far side.
7. A ring of weathered boulders shelters a gnarled, storm-twisted tree at the center of the hollow. Its dry boughs groan in the mountain gusts.
8. Bare foothills of rock and dry dirt with a few scraggly bushes and weather-beaten trees.
9. A path that vanishes under murky knee-deep water and sludge between swamp trees.
10. You stand directly before a huge dark cave. The rocks and boulders outside the cave are covered with blood stains and all types of broken and shattered bones lie around. An unbearable stench comes from within the cave itself.
```

Save as: 1 `rooms/mahn-tor-2328.jpg` · 2 `rooms/mahn-tor-2307.jpg` · 3 `rooms/mahn-tor-2329.jpg` · 4 `rooms/mahn-tor-2310.jpg` · 5 `rooms/mahn-tor-2330.jpg` · 6 `rooms/mahn-tor-2312.jpg` · 7 `rooms/mahn-tor-2314.jpg` · 8 `rooms/mahn-tor-2311.jpg` · 9 `rooms/mahn-tor-2331.jpg` · 10 `rooms/mahn-tor-2315.jpg`

### Places 11

```text
1. You stand on a barren section of hills that overlook a rocky shoreline. The stiff ocean wind has blown the rocks smooth here and you have to lean forward a bit to keep your balance. The salty sea air fills your nostrils and you notice signs of life in the rocky crags here.
2. Barren foothills of boulders and dead plants under an empty sky.
3. Marsh mud with one line of deep bootprints going into a blinding white mist.
4. The stench is overwhelming. You can hardly breathe as you enter the cave. Looking around, you realize that some bizarre and horrible creature uses this cave as a home. Skeletal remains lie all over. Several half-eaten corpses are rotting away slowly in the gloomy darkness. In the back of the cave, you see a large pile of rotting cloth, fur, and plant matter.
5. A bare rocky summit worn smooth by wind, looking down on a rough shore with breaking waves.
6. A clifftop at the end of the foothills, sea birds nesting in the rocks, with a rocky shore and a wide ocean far below.
7. You are on a rocky shore that borders a vast sea. A stiff wind blows here and whistles among the rocks.
8. Mountain mist so thick that ground and sky run together, with only a few stones of a path showing.
9. A wall of thick mist with the dim shape of one dead tree in it.
10. Dense mist lying ankle deep over wet moss, small child-size footprints crossing it.
```

Save as: 1 `rooms/mahn-tor-2318.jpg` · 2 `rooms/mahn-tor-2313.jpg` · 3 `rooms/mahn-tor-2335.jpg` · 4 `rooms/mahn-tor-2316.jpg` · 5 `rooms/mahn-tor-2319.jpg` · 6 `rooms/mahn-tor-2317.jpg` · 7 `rooms/mahn-tor-2321.jpg` · 8 `rooms/mahn-tor-2332.jpg` · 9 `rooms/mahn-tor-2333.jpg` · 10 `rooms/mahn-tor-2337.jpg`

### Places 12

```text
1. You stand on broken shingle at the foot of the hills.
2. The hills come down to meet the sea here in a slope of wet grey boulders.
3. You walk along the waterline, and the size of the ocean makes you feel about as tall as a pebble.
4. A low stone altar stands on the shore with its feet in the sea. Above it hangs a portal of swirling blue light, just wide enough to walk into, and cold air pours out of it from the south. Small letters are cut into the rock at its base.
5. The tide has come up over the rocks here and left them slick with weed. You slip and slide with every step.
6. You hang weightless in blue light, tumbling head over heels until you find which way is up. Two windows float in the blue.
7. You peer into the mist and see nothing but more of it. It slides around you and leaves your coat wet, and it swallows every sound you make.
8. You have walked for what feels like an hour when the shapes of trees and hills come up out of the grey to the east. The mist is thin on that side and thick on every other.
9. The mist turns you round until you would not swear to your own name. A line of footprints crosses the mud in front of you. They are yours.
10. A path of packed earth rises out of the swamp and goes north under the trees. There is light here, and air, and a sky you can see.
```

Save as: 1 `rooms/mahn-tor-2320.jpg` · 2 `rooms/mahn-tor-2322.jpg` · 3 `rooms/mahn-tor-2323.jpg` · 4 `rooms/mahn-tor-2324.jpg` · 5 `rooms/mahn-tor-2325.jpg` · 6 `rooms/mahn-tor-2326.jpg` · 7 `rooms/mahn-tor-2334.jpg` · 8 `rooms/mahn-tor-2336.jpg` · 9 `rooms/mahn-tor-2338.jpg` · 10 `rooms/mahn-tor-2339.jpg`

### Places 13

```text
1. The path runs north through thick forest, with high bushes crowding both sides. A thin line of smoke rises over the trees ahead, above what looks like a wooden gate.
2. Two huge, crude gates of split logs stand open in front of you. Through them you can see huts, and very large people walking about between the huts. They are ogres.
3. The huts here are whole tree trunks leaned together and roofed with turf. The ogres cut this village out of the heart of the forest and hunt the swamp beside it, and the bones are stacked neatly by size.
4. You stand just inside the village, among huts and cooking fires.
5. Small huts of wood and thatch lean over the path. Grunts and snarls come out of them, and a smell that makes your eyes water.
6. The ogres meet in this wide clearing. A mound rises in the middle with a rough throne on top, and the ground in front of it has been worn bare by people kneeling.
7. You stand at the edge of a fire pit big enough to roast a horse, and the embers make you sweat. The spits above it are empty, and they are about your length.
8. The smell hits you like a plank. Everything the village did not finish has been thrown here: bones, rotten food, and a number of boots with the owners still partly in them.
9. Animal pelts and other trophies cover the walls of this entry hall, and a few of the trophies wore armour. A padlocked chest sits on each side of the door.
10. A huge throne trimmed with skulls sits against the west wall, facing a bloodstained altar on the east. Torch smoke crawls along the ceiling.
```

Save as: 1 `rooms/mahn-tor-2340.jpg` · 2 `rooms/mahn-tor-2341.jpg` · 3 `rooms/mahn-tor-2342.jpg` · 4 `rooms/mahn-tor-2343.jpg` · 5 `rooms/mahn-tor-2344.jpg` · 6 `rooms/mahn-tor-2345.jpg` · 7 `rooms/mahn-tor-2346.jpg` · 8 `rooms/mahn-tor-2347.jpg` · 9 `rooms/mahn-tor-2348.jpg` · 10 `rooms/mahn-tor-2349.jpg`

### Places 14

```text
1. A hill of furs fills the far corner, and padlocked chests fill most of the rest. The walls are hung with the swords and shields of people who came here before you. For an ogre it is almost elegant.
2. You are in a small temple built entirely of ice, its walls frosted as white as milk.
3. Snow and wind come at you from every side at once, and your breath freezes on your collar.
4. Something has ploughed a trench through the snow here, wider than a cart and perfectly round. The edges have already begun to freeze.
5. A ring of hides and ribs marks an old camp, with the snow drifted over everything but the tent poles. Someone still keeps the fire pit clear.
6. The snow blows flat across the ground here, and you cannot see your own feet. The waste goes on in every direction.
7. Blue ice shows through the snow, smooth as glass, and there is a shadow a long way down inside it. The shadow is not always in the same place.
8. Tall drifts have frozen into waves, and tufts of white hair are caught on their edges. The wind has cut the hollows into something like caves.
9. The wind eases for a moment, and you see a dark line to the south that might be a cliff. Then the snow closes over it again.
10. A line of cairns crosses the snow, each one topped with a horned skull.
```

Save as: 1 `rooms/mahn-tor-2350.jpg` · 2 `rooms/mahn-tor-2353.jpg` · 3 `rooms/mahn-tor-2351.jpg` · 4 `rooms/mahn-tor-2352.jpg` · 5 `rooms/mahn-tor-2354.jpg` · 6 `rooms/mahn-tor-2355.jpg` · 7 `rooms/mahn-tor-2356.jpg` · 8 `rooms/mahn-tor-2357.jpg` · 9 `rooms/mahn-tor-2358.jpg` · 10 `rooms/mahn-tor-2359.jpg`

### Places 15

```text
1. The snow falls lightly here, in the shelter of a steep black cliff.
2. You cling to the side of the cliff and make the mistake of looking down. The pegs climb on above you into cloud.
3. You stand at the top of the cliff before a pair of enormous gates cut almost entirely out of ice. Through them you can make out the lights of a city, and a keep standing over it.
4. You stand just inside a city cut from the rock of the mountain. Sheet ice covers everything but the most trodden paths, and the doorways are all nine feet high.
5. Shops and homes stand shoulder to shoulder under the snow, with their doors shut and their windows lit. A curtain moves as you go by.
6. The cobbles here are glazed with ice, and the locals have scattered ash where they mean to walk. Window light throws long horned shadows over the street.
7. Warm light and the noise of a crowd spill out of a tavern to the south. The sign over its door shows a horn, broken off short.
8. A great fountain stands in the middle of the main square, frozen in the act, with its water hanging in arcs of clear ice.
9. Snow drifts against the house fronts, and the wind comes down the street as if it lived here.
10. You come into the warm. Fireplaces roar at both ends of a long room full of small tables, and at the tables sit minotaurs of every size. They stop talking, look you over, and start again.
```

Save as: 1 `rooms/mahn-tor-2360.jpg` · 2 `rooms/mahn-tor-2361.jpg` · 3 `rooms/mahn-tor-2362.jpg` · 4 `rooms/mahn-tor-2364.jpg` · 5 `rooms/mahn-tor-2363.jpg` · 6 `rooms/mahn-tor-2365.jpg` · 7 `rooms/mahn-tor-2366.jpg` · 8 `rooms/mahn-tor-2367.jpg` · 9 `rooms/mahn-tor-2368.jpg` · 10 `rooms/mahn-tor-2369.jpg`

### Places 16

```text
1. Racks of arms and harness fill this shop, most of it made for people a good deal wider than you. The smaller racks are at the front and are dusted more often. A big desk stands at the back between two fires.
2. This was a shop once. Old shelves line the walls with nothing on them, and snow has blown in across the stone floor.
3. The road climbs steeply east, cut into steps for hooves. A huge keep stands at the top of it, half building and half mountain.
4. You stand before a keep carved into the side of the mountain.
5. A huge fire keeps this guard house warm, and thick rugs and curtains keep the draught out. A card game has been left on the table halfway through a hand. Somebody was winning.
6. Deep rugs cover the floor of this warm little guard house, and the beds along the wall look better than yours at home. Outside, the wind roars at the shutters.
7. Stone pillars rise from the floor to a vaulted ceiling so high that the torchlight gives up on the way. The work looks dwarven, and older than the people who live here.
8. Tapestries cover the walls of this long hall, and statues stand in rows between them. No two are by the same hand, and several were clearly taken from somewhere else.
9. The main hall of the keep is a lake of polished marble, shining in the light of the torches.
10. Pillars as thick as houses hold up the roof of the great hall. Your footsteps come back to you from a long way off.
```

Save as: 1 `rooms/mahn-tor-2370.jpg` · 2 `rooms/mahn-tor-2371.jpg` · 3 `rooms/mahn-tor-2375.jpg` · 4 `rooms/mahn-tor-2377.jpg` · 5 `rooms/mahn-tor-2376.jpg` · 6 `rooms/mahn-tor-2378.jpg` · 7 `rooms/mahn-tor-2379.jpg` · 8 `rooms/mahn-tor-2380.jpg` · 9 `rooms/mahn-tor-2381.jpg` · 10 `rooms/mahn-tor-2382.jpg`

### Places 17

```text
1. The throne of Mahn-Tor fills the whole east wall, gold from the floor to the rafters. Nobody could sit in it and reach the armrests. It is there to be looked at, which is a good way to stop people looking at anything else.
2. Torches as long as spears burn along the walls, and the marble throws their light back up at you.
3. A short, torchlit passage runs from the back of a golden panel in the west to a heavy stone door in the east. The floor is worn in two lines, where guards have stood for a very long time.
4. Your boots sink into a deep rug. Candles burn overhead, and a huge fire warms the room.
5. Heaped furs and low couches fill this dim, warm room, where the lord of the keep receives the few people he likes. Music plays quietly from somewhere you cannot find.
6. The furniture here is stone, carved and gilded, with cushions on it. Furs and tapestries soften the walls, and every candle is the same height as the next.
7. A bed the size of a barge fills the middle of this room, under a hill of furs. Candles stand on everything, and a great fire burns in the hearth. An axe rack is bolted to the wall, and it is empty.
8. The hall narrows here into a guard post with a stone counter and slits for crossbows. It would be easy to hold, so something behind it must be worth holding.
9. A quiet, torchlit hall has been cut out of solid stone.
10. The hall goes on, quiet and torchlit.
```

Save as: 1 `rooms/mahn-tor-2383.jpg` · 2 `rooms/mahn-tor-2384.jpg` · 3 `rooms/mahn-tor-2385.jpg` · 4 `rooms/mahn-tor-2386.jpg` · 5 `rooms/mahn-tor-2393.jpg` · 6 `rooms/mahn-tor-2395.jpg` · 7 `rooms/mahn-tor-2396.jpg` · 8 `rooms/mahn-tor-2387.jpg` · 9 `rooms/mahn-tor-2388.jpg` · 10 `rooms/mahn-tor-2389.jpg`

### Places 18

```text
1. The walls of the hall are wet here, and the torches spit.
2. The hall comes to an end at a blank stone wall.
3. Weapons of every kind hang on these walls, between the cuts and dents they have made in them. Old targets and the stuffing of practice dummies litter the floor.
4. This room reeks of blood. Signs you would rather not read have been painted on the floor around a small altar, and the altar is wet.
5. Everything here is white: the furniture, the hangings, and the rows of small idols to every god who ever did anybody any good. It is very peaceful.
6. Somebody has brought a forest indoors. The furniture is green, the rugs are moss, and the air smells of pine. Arrow marks score the far wall in a very tight group.
7. A small altar stands here among the relics of a dozen religions, all labelled in a neat hand. This is the room of someone who believes in doing the reading.
8. Shelves of jars climb the walls, and a pentagram takes up the whole of the floor. The air is thick with smoke and incense. One jar is knocking on its own lid.
9. Trees and flowers grow here in great stone pots, in a room with no window, on the coldest mountain in the world. They are all in bloom.
10. Odds and ends are heaped to the ceiling: spoons, saddles, one oar, a great many purses. It looks as though nothing that came into this room has ever left it.
```

Save as: 1 `rooms/mahn-tor-2392.jpg` · 2 `rooms/mahn-tor-2397.jpg` · 3 `rooms/mahn-tor-2372.jpg` · 4 `rooms/mahn-tor-2373.jpg` · 5 `rooms/mahn-tor-2374.jpg` · 6 `rooms/mahn-tor-2399.jpg` · 7 `rooms/mahn-tor-2390.jpg` · 8 `rooms/mahn-tor-2391.jpg` · 9 `rooms/mahn-tor-2394.jpg` · 10 `rooms/mahn-tor-2398.jpg`

### Places 19

```text
1. Inside the base of the obsidian spire, the black walls slickly catch the light and hum with distant spellcraft from the upper floors. Outside, the pale cloud plateau of Redferne’s manor drifts beside the spire.
2. A small dark round store room of black stone, its far wall shelved to the roof with jars, bundles of herbs and bones.
3. Hundreds of tallow and beeswax candles of every colour and height crowd the ledges and floor, dripping thick rivulets of wax across the dark stone.
4. Dry cedar racks line this quiet chamber, stacked with bound parchment scrolls and sealed tubes of the sorcerer’s notes.
5. Long slate benches and dusty shelves hold rows of glass phials, alembics, and stoppered bottles smelling faintly of bitter herbs.
6. Blackened scorch marks and cracked flagstones scar this testing chamber where fierce spells were loosed against the walls.
7. Empty iron-bound plinths line this vaulted storeroom, stripped bare to feed whatever working crackles at the crown of the spire.
8. A cold bare cell of black stone with empty iron collars and chains bolted to the wall, and frost on the floor in the shape of a figure.
9. The bottom of a tall bare black stone shaft, looking up at a small lit opening in the ceiling. Dust and a loose page float upward in the middle of it.
10. A small ante-room of dark flagstones with sparks jumping between two iron posts that flank a heavy door.
```

Save as: 1 `rooms/sorcerer-tower-base.jpg` · 2 `rooms/sorcerer-tower-black.jpg` · 3 `rooms/sorcerer-tower-candle.jpg` · 4 `rooms/sorcerer-tower-scroll.jpg` · 5 `rooms/sorcerer-tower-potion.jpg` · 6 `rooms/sorcerer-tower-spell.jpg` · 7 `rooms/sorcerer-tower-magical.jpg` · 8 `rooms/sorcerer-tower-wraith.jpg` · 9 `rooms/sorcerer-tower-levitation.jpg` · 10 `rooms/sorcerer-tower-ante.jpg`

### Places 20

```text
1. You are in a very large and exceedingly magical room, devoted to the pursuit of magic in all its form. Flames dance over the walls to light the scene, although they are merely for effect as a permanent fire fountain erupts from the center of the room. Gargoyles wink at you from the walls and objects move quietly in complex patterns, getting on with the jobs they have been given.
2. A narrow stone window ledge high on the outside of a black tower, an open window beside it and a tiny courtyard far below.
3. A vaulted strongroom of fitted black stone, stacked with locked coffers, silver vessels, and arcane curiosities hoarded by the sorcerer.
4. A dense, sunlit cloud forms a firm plateau high above the northern hills. Through breaks in the mist below, you can make out the mine ridge and the distant roofs of Midgaard, while the massive iron chain drops back down and out to the hillside path. Directly north stands the wrought-iron gate of Redferne’s manor, and to the east a narrow stair of black glass climbs from the cloud to a tall obsidian spire.
5. One end of a vast dim hall in a grand house, a large framed portrait on the wall and a tall oak door at the end.
6. A gigantic iron chain, each link bigger than a person, rising from the hills far below into gathering clouds.
7. The far end of a huge hall, in the shadow beneath a grand wooden staircase, with doors to either side.
8. A dark windowless strongroom, heaps of coins and gilt cups dimly catching light from the open door.
9. This is truly a magnificent place! Books and scrolls lie together on every shelf. A large globe, with the map of the world upon it, stands in the dimly lit far corner of the room. Two large and comfortable leather arm-chairs adorn the center of the library together with a huge oak desk.
10. The middle of a grand wooden staircase with carved banisters, climbing out of sight both ways.
```

Save as: 1 `rooms/sorcerer-tower-sorcerer.jpg` · 2 `rooms/sorcerer-tower-ledge.jpg` · 3 `rooms/sorcerer-tower-treasure.jpg` · 4 `rooms/redfernes-residence-7900.jpg` · 5 `rooms/redfernes-residence-7901.jpg` · 6 `rooms/redfernes-residence-7918.jpg` · 7 `rooms/redfernes-residence-7904.jpg` · 8 `rooms/redfernes-residence-7910.jpg` · 9 `rooms/redfernes-residence-7902.jpg` · 10 `rooms/redfernes-residence-7909.jpg`

### Places 21

```text
1. A large old kitchen with a cold hearth, hanging copper pans and a long table of half-eaten meat and bread with crumbs trailing off the edge.
2. Deep claw-gouges score the thick stone walls and iron bars of this heavy pen, as though something large and fierce once paced here in the dark.
3. You are standing in the middle of a really comfortable place. The walls are decorated with paintings of smiling Kings and Queens. The most attractive picture is one of a Prince in shiny armour. By one of the walls there is an old arm-chair.
4. A broad, quiet bedchamber warmed by a stone hearth burning steadily along the far wall. A vast four-poster bed draped in dark velvet dominates the center of the room.
5. Shelves and stone bins sag under sacks of grain, cured hams, and stacked provisions, while bold rats rustle through the shadows.
6. A chill, frost-rimmed cellar stacked floor to ceiling with casks of ale, dark wine bottles, and pitchers of cold spring water.
7. A stone balcony on a mansion that stands on a cloud, looking down on a whole country of valleys, rivers and tiny towns.
8. A steep gravel path climbs the scree in switchbacks, up from the orc barrier. Loose pebbles clatter into the ravine at every step, and the air smells of scorched rock.
9. Narrow, wind-scraped shelf hugs the sheer cliffside above a dizzying drop into the basin. Thin air carries a sharp tang of sulfur mingled with biting frost, coating the pale rock with treacherous dusting.
10. Old stone burial cairns on a mountainside under the peak, dry bones showing between the stones, with a stack of crates and a brass scale set up among them as a stall.
```

Save as: 1 `rooms/redfernes-residence-7906.jpg` · 2 `rooms/redfernes-residence-7913.jpg` · 3 `rooms/redfernes-residence-7905.jpg` · 4 `rooms/redfernes-residence-7911.jpg` · 5 `rooms/redfernes-residence-7907.jpg` · 6 `rooms/redfernes-residence-7908.jpg` · 7 `rooms/redfernes-residence-7912.jpg` · 8 `rooms/elemental-canyon-9201.jpg` · 9 `rooms/elemental-canyon-9202.jpg` · 10 `rooms/elemental-canyon-9203.jpg`

### Places 22

```text
1. The ascending track bends sharply around a looming overhang of crumbly shale, choking the path down to a single file. Heavy, guttural breathing echoes off the close canyon walls as iron-studded timber scrapes the grit.
2. A sweeping stone precipice opens up an unobstructed panorama of the vast canyon basin sprawling beneath churning multicolored vapor clouds.
3. Carved deep into granite bedrock, this sheltered wind-break holds a glowing surveyor's iron brazier that radiates restorative warmth. The howling winds of the canyon soften here to a gentle whisper, providing total safety from roaming beasts.
4. Immense sandstone pillars flank the descending mouth where the mountain trail spills onto the canyon basin floor. The air thickens noticeably, vibrating with competing currents of dry desert heat and bitter frost.
5. A grand four-way junction marked by fractured stone archways worn smooth by relentless cross-winds. Churned colored dust marks intersecting trails leading into the elemental quarters of the basin.
6. Dark basalt flagging underfoot bears spiderweb fissures glowing with subterranean magma heat. The air smells sharply of brimstone, shimmering in thermal waves that blur the western horizon.
7. Dark, iron-flecked sands crunch underfoot, pulling with a subtle magnetic drag on metal buckles and greaves.
8. Vitrified obsidian stone mirrors the crimson haze hanging above the western fire fissure. Heat ripples warp the air into dizzying waves that crackle with dry, superheated static.
9. Central flags meet at the basin's true geometric heart, scored with four intersecting leyline grooves that pulse with subtle light. A rhythmic, low-frequency hum vibrates steadily through the soles of delvers' boots.
10. Dense, acrid mist drifts inland from the frothing riverbank to the east, coating nearby boulders in a chalky mineral glaze. The sharp, alkaline sting of chemical vapor prickles the eyes and throat.
```

Save as: 1 `rooms/elemental-canyon-9204.jpg` · 2 `rooms/elemental-canyon-9205.jpg` · 3 `rooms/elemental-canyon-9206.jpg` · 4 `rooms/elemental-canyon-9207.jpg` · 5 `rooms/elemental-canyon-9209.jpg` · 6 `rooms/elemental-canyon-9208.jpg` · 7 `rooms/elemental-canyon-9210.jpg` · 8 `rooms/elemental-canyon-9211.jpg` · 9 `rooms/elemental-canyon-9212.jpg` · 10 `rooms/elemental-canyon-9213.jpg`

### Places 23

```text
1. Thick gray ash drifts down like quiet snow from the gaping western rock cleft, burying boot tracks within seconds. Pockets of smoldering embers burst with sudden pops under pressure, releasing scorching drafts of smoke.
2. Lofty natural columns of fluted quartz sing with haunting harmonics as brisk canyon gusts roar between them. Prismatic sunbeams scatter blinding light across polished stone flags.
3. Frigid subterranean updrafts encrust the shaded limestone canyon hollow in brittle white rime. Every intake of breath burns the chest like shattered glass amidst the muffled quiet.
4. Gigantic slabs of charred sandstone form massive, uneven terrace steps ascending steeply toward the western rim of the high mesa. Hot updrafts buffet climbers as they rise out of the canyon basin floor.
5. Tattered silken tents dyed in four clashing elemental hues cluster around a cracked stone platform. Smoldering braziers release resinous incense while robed cultists watch approach routes with drawn daggers.
6. A deeply furrowed gorge narrows between curving walls of wind-polished sandstone that funnel screeching gusts.
7. Molten slag churns in open rock troughs that run alongside a narrow, blistered stone catwalk. Choking plumes of sulfurous gas billow out of jagged vents, scorching leather gear with every step.
8. A crucible chamber of blackened rock: a round pit of tall blue-white flame in the middle with a metal-banded stone pylon rising out of it, molten slag in troughs along the walls.
9. Foaming, mineral-heavy acid-brine rushes violently over slick limestone boulders, splashing corrosive yellow droplets against the bank. The biting stench of vinegar and salt fills the humid corridor.
10. Waist-deep icy brine tears at delvers' footing as they wade across the slippery limestone ford. Caustic currents hiss against armor joints while floating mineral cakes scrape past legs.
```

Save as: 1 `rooms/elemental-canyon-9214.jpg` · 2 `rooms/elemental-canyon-9215.jpg` · 3 `rooms/elemental-canyon-9216.jpg` · 4 `rooms/elemental-canyon-9217.jpg` · 5 `rooms/elemental-canyon-9218.jpg` · 6 `rooms/elemental-canyon-9219.jpg` · 7 `rooms/elemental-canyon-9237.jpg` · 8 `rooms/elemental-canyon-9238.jpg` · 9 `rooms/elemental-canyon-9228.jpg` · 10 `rooms/elemental-canyon-9229.jpg`

### Places 24

```text
1. A subterranean limestone basin holds a swirling emerald pool of concentrated mineral acid and glacial brine. Anchored in the depths, a massive Water Leyline Pylon radiates pulsing azure energy across the churning surface.
2. Damp, pitch-black rock walls press in closely, dripping with cold, iron-saturated water. Magnetic stones pull persistently at weapons and shield bosses with an unsettling unseen drag.
3. A yawning split cavern whose mineral veins hum with palpable electrical tension that raises the hair on delvers' necks. Loose iron filings dance in swirling eddies across the slick stone floor.
4. A low side cavern is choked with sandstone powder that billows up at every step. Abandoned pickaxes and broken props lie half buried in the grit. The way north is the one the miners used, and they seem to have had no time for the darker ones, south and east.
5. Monolithic lodestone pillars surround an enormous stone chamber vibrating with a deep, low electrical thrum that rumbles in delvers' teeth. At the center rises a monolithic Earth Leyline Pylon bound in magnetic iron bands.
6. High, wind-scoured limestone ridge exposed to screaming gales that threaten to sweep delvers over the precipice. Ozone crackles sharply in the air while charred dragon claw gouges score the northern bedrock.
7. An isolated limestone spire juts high into roaring cloud banks, crackling violently with blue atmospheric static.
8. A colossal crater of glassy black rock on a mountain top. Four glowing troughs run in from its edges and meet in the middle over cracked bedrock, scored with huge claw marks.
9. The cave floor drops here, a little at a time, until you notice that your ears have popped. The walls are packed with stones that look like sleeping faces.
10. Your light does not seem to work properly here.
```

Save as: 1 `rooms/elemental-canyon-9230.jpg` · 2 `rooms/elemental-canyon-9220.jpg` · 3 `rooms/elemental-canyon-9221.jpg` · 4 `rooms/elemental-canyon-9223.jpg` · 5 `rooms/elemental-canyon-9222.jpg` · 6 `rooms/elemental-canyon-9253.jpg` · 7 `rooms/elemental-canyon-9254.jpg` · 8 `rooms/elemental-canyon-9255.jpg` · 9 `rooms/elemental-canyon-9224.jpg` · 10 `rooms/elemental-canyon-9225.jpg`

### Places 25

```text
1. The dark thins out enough to show a tall opening to the east, with no door in it. Nothing has ever been carried in or out of there, to judge by the dust.
2. The chamber is as round as the inside of an egg, and no tool ever touched it. After a moment you see that the heap is sitting on a throne, and that the throne is also the heap.
3. You can see the bottom of the bay, thirty feet down, as clearly as the floor of a room. Then it comes to you that you are standing on the water.
4. Plates of ice float on the water here, and creak as they rub together. The walking is no harder than it was, only colder, and your reflection is a step behind you.
5. The water is green here, and so clear that you flinch from the rocks under it. Fish hang in the air below your feet and take no interest in you.
6. You stand in the middle of the bay, with nothing under you but light. Far below, a ring of white stones has been laid out on the sand.
7. The ring of white stones lies straight below you, and the water over it turns slowly.
8. This hall stands on the floor of the bay, with walls of clear water that nothing holds up. You can breathe, which is a relief, and you are quite dry, which is a surprise. Fish look in at you through the walls, as people do at a window.
9. Everything in this garden is on fire, and nothing in it is burning down. The hedges burn, the roses burn, and the air burns a little at the edges.
10. A throne of blue flame stands at the end of this chamber, as high as a house. They all stop when you come in.
```

Save as: 1 `rooms/elemental-canyon-9226.jpg` · 2 `rooms/elemental-canyon-9227.jpg` · 3 `rooms/elemental-canyon-9231.jpg` · 4 `rooms/elemental-canyon-9232.jpg` · 5 `rooms/elemental-canyon-9233.jpg` · 6 `rooms/elemental-canyon-9234.jpg` · 7 `rooms/elemental-canyon-9235.jpg` · 8 `rooms/elemental-canyon-9236.jpg` · 9 `rooms/elemental-canyon-9242.jpg` · 10 `rooms/elemental-canyon-9245.jpg`

### Places 26

```text
1. The path glows and hums underfoot, and it is surprisingly kind to tired feet.
2. Sparks chase each other round this hollow, and it takes you a moment to see that there are rules. One of them is always it.
3. A low bowl of blue glass has been worn smooth here by things that slide. It all seems carefree enough, and yet you keep looking over your shoulder.
4. Somebody has piled up glass balls here, and knocked them down, and piled them up again. The tooth marks on them are the size of your hand.
5. The sparks keep away from this corner, and the glass underfoot is cracked in long forks. The game does not come here.
6. Steps have been cut up the side of a hill here, and the hill is flashing. Each flash shows you the steps a little nearer than you thought they were.
7. A board of copper levers covers one wall, and a wide window looks out over the whole canyon. Somebody sits here and decides where it is going to strike. One of the levers is worn much more than the others, and the label on it says JUST FOR FUN.
8. The ground is a hundred feet below you, and you are not standing on anything. The wind says in your ear that this is perfectly all right. It has a pleasant voice, and you decide not to think about it.
9. Straight down below your boots is the dragon's crater, small and round and glowing like the end of a pipe. It is best seen from here.
10. A tall stone doorway hangs here in the empty air, with the sky on both sides of it. It casts a shadow on a cloud.
```

Save as: 1 `rooms/elemental-canyon-9246.jpg` · 2 `rooms/elemental-canyon-9247.jpg` · 3 `rooms/elemental-canyon-9248.jpg` · 4 `rooms/elemental-canyon-9249.jpg` · 5 `rooms/elemental-canyon-9250.jpg` · 6 `rooms/elemental-canyon-9251.jpg` · 7 `rooms/elemental-canyon-9252.jpg` · 8 `rooms/elemental-canyon-9256.jpg` · 9 `rooms/elemental-canyon-9257.jpg` · 10 `rooms/elemental-canyon-9258.jpg`

### Places 27

```text
1. The wind in this tunnel comes at you as if somebody were pushing it. You have to lean on it to get along. Everything loose was blown out of here long ago, and you are the next loosest thing.
2. Little whirlwinds dance across the floor of this high white room, and bow to each other, and part. At the back stands a huge throne made of turning cloud. You can see weather going on inside it.
3. The snowline on a mountain road, brown plains behind and deep snow ahead, with a window cut in the cliff beside the road and frozen crags above.
4. A blinding whiteout of driving snow, with one leaning marker post just visible.
5. Two ancient pillars stand alone in the storm with nothing on either side of them. Between them hangs a lattice of ice, fine as lace, and no wind has broken it. The snow does not fall within an arm's length of the gate.
6. The snow simply stops, and so does the ground. A blue-black crack drops away at your feet, deeper than the light goes. The wind swirls back over the edge and pushes at you from every side.
7. Walls of blue ice rise on both sides to a thin line of sky. The snow on the floor is packed hard, as if by feet. To the east the ice gives way to cut stone, the corner of something very old that the glacier has not managed to crush.
8. An ancient square temple under a glacier, ice for a roof. Four big stone reliefs on the walls show a flame, a wave, a mountain and a whirlwind.
9. The trail narrows and climbs, with the rock on one side and white air on the other. It passes the mouth of a cave half filled with drifted snow. Something has been going in and out, and the prints are longer than your forearm.
10. The pass squeezes between two chimneys of frosted rock and goes up in tight switchbacks. The wind comes through in gusts that could take you off your feet. You learn to wait for one to end and climb before the next.
```

Save as: 1 `rooms/elemental-canyon-9259.jpg` · 2 `rooms/elemental-canyon-9260.jpg` · 3 `rooms/blizzard-pass-pass.jpg` · 4 `rooms/blizzard-pass-blizzard.jpg` · 5 `rooms/blizzard-pass-gate.jpg` · 6 `rooms/blizzard-pass-crevasse.jpg` · 7 `rooms/blizzard-pass-bottom.jpg` · 8 `rooms/blizzard-pass-elemental.jpg` · 9 `rooms/blizzard-pass-pass2.jpg` · 10 `rooms/blizzard-pass-n-pass.jpg`

### Places 28

```text
1. A fork in a snowy mountain pass, one way climbing to a ridge and the other dropping out of sight, snow blowing across both.
2. The walls of the ravine cut off the wind as if someone had shut a door. In the quiet, small hardy plants grow out of the rock, and wintergreen shows dark against the snow. A little temple stands at the eastern end.
3. A small open temple of snow-covered stone on a mountainside, a surveyor’s pack and ice pick propped by a pillar, and a smooth ice chute dropping away at the back.
4. The path is a ledge here, with a sheer drop beside it. Bitter cold comes down from the heights, and then, between one breath and the next, a wave of warm air comes up from below. The snow at the edge has begun to drip.
5. The end of a high snowy pass where the snow thins to wet grass, with a green valley of oaks opening out below.
6. A broad meadow lies between oaks and pines, as warm as early summer.
7. Arched masonry spanning a brisk mountain stream fed by melting rime. The ice chute from the Snow Temple terminates into the embankment here.
8. Silt and gravel slope down to the stream beside the footings of the bridge. Warm water and cold run side by side here without mixing, and the surface bends where they meet, so that the stones beneath seem to move.
9. The leaves are amber and the ground is thick with them. It might be any autumn wood, but for the frost: it clings to the north side of every oak, hard as glass, in air that is quite warm.
10. A waterfall drops out of the mist into a basin of rock. Then it meets the pool, which is warm, and melts again. The noise is like glass breaking, for ever.
```

Save as: 1 `rooms/blizzard-pass-pass3.jpg` · 2 `rooms/blizzard-pass-ravine.jpg` · 3 `rooms/blizzard-pass-snow-temple.jpg` · 4 `rooms/blizzard-pass-s-pass.jpg` · 5 `rooms/blizzard-pass-e-pass.jpg` · 6 `rooms/blizzard-pass-valley.jpg` · 7 `rooms/blizzard-pass-bridge.jpg` · 8 `rooms/blizzard-pass-stream.jpg` · 9 `rooms/blizzard-pass-woods.jpg` · 10 `rooms/blizzard-pass-waterfall.jpg`

### Places 29

```text
1. Someone once quarried here and left in a hurry. The scaffolding still stands against the broken mounds of stone, and a coffer lies among the tools. An old marker names a village that is not on any map you have seen.
2. A spring rises quietly in the middle of the clearing and keeps the grass green and tall all round it. The air is mild, and the only sound is water. It takes you a moment to notice how strange that feels.
3. Ancient holly closes round a small grove under the overhang of the ridge. Somebody has hung a garland here and laid a scimitar beneath it, with care. It is a grave, or a promise.
4. The trees creak and whisper in the wind, and there is no path at all. Holly bars the way on three sides, as dense as a wall and a good deal sharper.
5. Huge old trunks stand well apart here, with birds flitting between them and quarrelling about it.
6. Grain, herbs, dried fruit and a good many things of no known use fill the shelves of this little store. A bell on the door goes on ringing after it should have stopped.
7. The floor in front of the counter has been worn smooth by the boots of learners. Leather books with tired covers line the high shelves.
8. Chalk circles cover the boards of this long, bare hall. A straw man stands in the biggest of them, with a patch on every place that matters.
9. You cling to a cliff beside a window cut in the living rock. Far below, the pass sways back and forth, or else you do.
10. You crawl along a ravine barely wider than your shoulders, with ice on both sides of it.
```

Save as: 1 `rooms/blizzard-pass-r-land.jpg` · 2 `rooms/blizzard-pass-grassy.jpg` · 3 `rooms/blizzard-pass-shady.jpg` · 4 `rooms/blizzard-pass-woods2.jpg` · 5 `rooms/blizzard-pass-woods3.jpg` · 6 `rooms/blizzard-pass-store.jpg` · 7 `rooms/blizzard-pass-training.jpg` · 8 `rooms/blizzard-pass-practice.jpg` · 9 `rooms/blizzard-halls-window.jpg` · 10 `rooms/blizzard-halls-treravine.jpg`

### Places 30

```text
1. A small field lies shut in by cliffs, its thick grass dusted with snow. Nothing has grazed here for years, and yet the grass is short.
2. The hut is one damp room, and most of it is rubbish. Some of the rubbish was once part of something living, and some of it you cannot name.
3. Grey light falls through a broken window into a small stone room. Snow has blown in and lies in a neat line along the floor.
4. The window next door lights one wall of this room and leaves you to guess at the rest. Somebody camped here, packed in a hurry and did not pack everything.
5. A dark passage meets another here in the shape of a T. The dust on the floor is thick and smooth, and the only footprints in it are yours.
6. The passage runs wide and straight through the mountain, wall after wall of fitted stone.
7. Rows of pegs line the walls of this narrow room, and nearly all of them are empty. The benches are dusty, but the floor in front of them is worn to a shine.
8. This is a large, dark, empty room, and it makes your footsteps sound like somebody else's.
9. A few paces of corridor join a dark room in the east to a great hall in the west. Somebody has swept in here, and recently.
10. This was a store room once, and it is a dirty one now. The shelves hold nothing but rings where the jars stood. A cake of soap sits on the sill, unused, which explains a good deal.
```

Save as: 1 `rooms/blizzard-halls-pasture.jpg` · 2 `rooms/blizzard-halls-hut.jpg` · 3 `rooms/blizzard-halls-chamber.jpg` · 4 `rooms/blizzard-halls-gloomy.jpg` · 5 `rooms/blizzard-halls-passage.jpg` · 6 `rooms/blizzard-halls-stonewalled.jpg` · 7 `rooms/blizzard-halls-robing.jpg` · 8 `rooms/blizzard-halls-dark.jpg` · 9 `rooms/blizzard-halls-corridor.jpg` · 10 `rooms/blizzard-halls-storage.jpg`

### Places 31

```text
1. Pillars as thick as oaks hold a mountain off your head. Stone gargoyles lean out from every one of them, and every one of them is looking at the middle of the floor. A great pattern is cut there, and it is the only thing in the hall without dust on it.
2. Dark drapes hang between the pillars of a crypt that smells of old meat. The air is cold and does not move.
3. Two high arches face each other across this small chamber, north and south. The floor between them is worn, except for two patches the size and shape of very large feet.
4. Hundreds of bookcases stand here in rows, and not one of them holds a book. They are eaten through like old cheese. Dust lies on the shelves in the shape of everything that was there.
5. Stalagmites have grown up almost to the roof of this cavern, and some have met what was growing down. A low stone wall rings a well in the middle of the floor.
6. You stand at the bottom of a narrow well with dry stones under your feet. The walls are rough enough to climb, so getting out should be only a little harder than falling in.
7. A low, musty room is hidden down here behind the wall of the well. Somebody went to great trouble to have a place to put things. They do not seem to have come back for them.
8. The shields of forgotten heroes hang on every pillar of this enormous hall. Some have crests, some have names, and most have holes.
9. Deep, angular runes are cut into every wall of this rough cave, from the floor to higher than you can reach. They are nothing you can read. Whoever cut them pressed harder toward the end.
10. The walls of this huge cavern pulse red with light from below. A slow river of lava slides west along the southern side, and now and then it bursts with a noise like a door being kicked in.
```

Save as: 1 `rooms/blizzard-halls-pentacle.jpg` · 2 `rooms/blizzard-halls-crypt.jpg` · 3 `rooms/blizzard-halls-entrance.jpg` · 4 `rooms/blizzard-halls-library.jpg` · 5 `rooms/blizzard-halls-large-cavern.jpg` · 6 `rooms/blizzard-halls-well.jpg` · 7 `rooms/blizzard-halls-secret-chamber.jpg` · 8 `rooms/blizzard-halls-pillared.jpg` · 9 `rooms/blizzard-halls-rune-cave.jpg` · 10 `rooms/blizzard-halls-lava-cavern.jpg`

### Places 32

```text
1. The path runs much too close to the lava for comfort. The heat comes at you in blows, and the haze hides where the path goes next.
2. The path ends here at a wall of cooled black rock. The lava is further off, but the red glow still reaches you, and so does the heat. Pieces of rock glass lie about, each with a small red light in it.
3. You have to stoop in this low passage, and it smells of candles.
4. Enormous pillars hold up the roof of a dark temple, and their shadows do not quite keep still. The altar in the middle has been broken across, with great care, by somebody who knew where to hit it. It sits on a flat platform, a little crooked.
5. The air under the temple has not been breathed for several centuries, and you can tell.
6. Shelves of bones line the walls, packed as tightly as firewood. Dark openings lead off in every direction, and all but two of them end in more bones.
7. Passages cross here between walls made wholly of skulls. Every one of them faces the crossing, so that you feel you have interrupted a meeting.
8. The catacombs stop here at an empty shelf. It is swept clean, and it is about your length.
9. The walls of this deep room are carved with creatures, and none of them was ever finished. You find you are grateful for that.
10. Steep stairs lead up and down from a narrow landing. In the faint light below you can just make out several men standing in rows, quite still.
```

Save as: 1 `rooms/blizzard-halls-lava-path.jpg` · 2 `rooms/blizzard-halls-lava-bank.jpg` · 3 `rooms/blizzard-halls-secret.jpg` · 4 `rooms/blizzard-halls-ruined.jpg` · 5 `rooms/blizzard-halls-under-ruined.jpg` · 6 `rooms/blizzard-halls-catacomb-south.jpg` · 7 `rooms/blizzard-halls-catacomb-cross.jpg` · 8 `rooms/blizzard-halls-catacomb-end.jpg` · 9 `rooms/blizzard-halls-priests.jpg` · 10 `rooms/blizzard-halls-landing.jpg`

### Places 33

```text
1. A great deal of magic was used in this hall, and all of it at once. The walls are burned in rings, and pieces as big as carts have been blown out of them.
2. The corridor is so low that its roof is worn smooth by other people's hats.
3. Stone couches stand round the walls of what must have been a quiet place to sit. There is a great deal of dried blood on the floor, and the marks of sorcery over the top of it.
4. Earth walls close in under a low roof, with roots hanging out of it like wet hair. There are claw marks in the soft part, and they are old.
5. A corridor joins two caves here, running east and west.
6. Long benches stand bare in what was a sorcerer's workroom. Everything that mattered has been carried away, leaving clean shapes in the dust. One long red wand still lies in its own shape, as if nobody liked to touch it.
7. This cave is the most beautiful thing in the mountain. Stone hangs from the roof in curtains of rose, green and gold, and the floor answers it point for point.
8. Mould covers the walls and the floor of this low passage, and it is soft, and it is warm. Walking here takes care.
9. A low arched corridor runs through the dungeons, dank and thick with old misery.
10. This room smells of old blood.
```

Save as: 1 `rooms/blizzard-halls-shattered.jpg` · 2 `rooms/blizzard-halls-narrow.jpg` · 3 `rooms/blizzard-halls-rest-chamber.jpg` · 4 `rooms/blizzard-halls-dark-cave.jpg` · 5 `rooms/blizzard-halls-shadowy.jpg` · 6 `rooms/blizzard-halls-laboratory.jpg` · 7 `rooms/blizzard-halls-limestone.jpg` · 8 `rooms/blizzard-halls-moldy.jpg` · 9 `rooms/blizzard-halls-dungeon.jpg` · 10 `rooms/blizzard-halls-dark-chamber.jpg`

### Places 34

```text
1. Several wooden gallows stand across the damp ceiling, all of one careful make. The floor below them was never cleaned.
2. The cell is cold, bare and four paces long. Scratches cover the walls in rows of five, and the rows go on for a very long time.
3. You stand on a ledge in a crack in the world, so wide that the far wall is lost in the dark.
4. The ledge is as wide as your foot, and it is the only thing here that is not a drop. Another traveller came this way, and their pack is still hooked on a spur of rock.
5. The walls of the fissure rise on both sides of you and seem to lean together at the top. A ribbon of grey light lies along the floor.
6. The walls lean in at mad angles, and you have to take them one shoulder at a time. A boulder has rolled against one side.
7. An ornate gallery looks down on a wide guardroom.
8. Rank after rank of guardsmen fills this long stone room. They still have their uniforms, and not all of them still have their faces.
9. A red glow from the east lights this large guardroom.
10. Red light jumps on the walls of this wide passage, and your shadow jumps with it.
```

Save as: 1 `rooms/blizzard-halls-messy.jpg` · 2 `rooms/blizzard-halls-stone-cell.jpg` · 3 `rooms/blizzard-halls-fissure.jpg` · 4 `rooms/blizzard-halls-narrow-ledge.jpg` · 5 `rooms/blizzard-halls-fissure-bottom.jpg` · 6 `rooms/blizzard-halls-crack.jpg` · 7 `rooms/blizzard-halls-gallery.jpg` · 8 `rooms/blizzard-halls-guard-west.jpg` · 9 `rooms/blizzard-halls-guard-east.jpg` · 10 `rooms/blizzard-halls-flickering.jpg`

### Places 35

```text
1. You stand at one end of a cavern that could hold a town.
2. From the raised end of the great cavern you can look back almost the whole length of it. The far wall is only a difference in the dark. Anything coming would be seen long before it arrived, which is perhaps why somebody has been sitting here.
3. A narrow canyon has been cut through the rock by a patient little stream.
4. A deep blue stream runs along the side of this stony canyon. A crack in the eastern wall leads into a dripping, shadowy cave.
5. Water drips steadily from a roof thick with moss and weed. A round pit opens in the middle of the floor, and its edges shine.
6. The pit used to be full of slime. The slime has left, the smell has not, and your stomach would like a word with you about both. The sides are sticky enough to climb.
7. Stone ribs spread across the roof of this hall like the fingers of an opened hand. It would do credit to any cathedral, and it is under a mountain, where nobody sees it.
8. This small stone room is empty, apart from a heavy grille set flat in the floor.
9. A thief could get into this room, and no thief could get out of it without a friend. The walls are as smooth as glass. Somebody has left a knotted rope hanging from the grille, which is the kindest thing in this mountain.
10. Every wall of this magnificent hall is painted with beasts and powers from some other world. The throne itself is gone, and four deep dents in the floor show how heavy it was.
```

Save as: 1 `rooms/blizzard-halls-huge-cavern.jpg` · 2 `rooms/blizzard-halls-rocky.jpg` · 3 `rooms/blizzard-halls-canyon.jpg` · 4 `rooms/blizzard-halls-rocky-canyon.jpg` · 5 `rooms/blizzard-halls-damp.jpg` · 6 `rooms/blizzard-halls-slime-pit.jpg` · 7 `rooms/blizzard-halls-fan-hall.jpg` · 8 `rooms/blizzard-halls-grille-room.jpg` · 9 `rooms/blizzard-halls-treasure.jpg` · 10 `rooms/blizzard-halls-throne.jpg`

### Places 36

```text
1. This low passage winds about like something dug by a person in a great hurry to be elsewhere. A wooden sign is nailed to the rock.
2. Millions of tiny crystals throw your light back at you in every colour there is. Nobody but a giant could use them, and there is one here.
3. A thundering roar fills this cave and gets into your teeth. A deep channel of lava runs straight across it, and a huge gateway stands on the other side.
4. The walls of this hall glow as if the rock itself were alight. A red pentacle burns on one of them, beside a carving of a bridge half open.
5. A wide ledge looks down on a pool of bubbling lava. You can see straight through the bridge, and you would prefer not to.
6. This ledge faces its twin across a wide pit of fire, with a crystal bridge running north between them. The crystal is quite cool to the touch.
7. A great fire burns at the end of this temple, on nothing at all. Shapes reach out of the air toward you and turn back into shadows when you look. It is like standing in front of somebody very important who has not yet decided about you.
8. The workroom is round, so that nothing can stand in a corner of it. Firelight flickers in through the western door and moves about on the benches. Whoever worked here made one thing over and over, and kept only the last.
9. A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern. Caravan merchants rest beasts of burden near the stone basin.
10. Long tables of rough palm wood stand under awnings, and half of Ylsrim seems to be eating at them. The air is thick with cumin, mutton fat and fermented goat's milk. Nobody asks your business, though several people look at your purse.
```

Save as: 1 `rooms/blizzard-halls-rough.jpg` · 2 `rooms/blizzard-halls-glittering.jpg` · 3 `rooms/blizzard-halls-fire-gate.jpg` · 4 `rooms/blizzard-halls-hall-of-fire.jpg` · 5 `rooms/blizzard-halls-lava-ledge.jpg` · 6 `rooms/blizzard-halls-south-ledge.jpg` · 7 `rooms/blizzard-halls-temple.jpg` · 8 `rooms/blizzard-halls-workroom.jpg` · 9 `rooms/ylsrim-bazaar.jpg` · 10 `rooms/ylsrim-s-bazaar.jpg`

### Places 37

```text
1. A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.
2. Draughts from the cellar keep the forge-room cool enough to stand in. Scimitars, weighted maces and recurve bows hang along the limestone walls, every one freshly oiled against the grit.
3. Kaliid Road is the spine of Ylsrim, paved in sandstone worn smooth by boots and dromedaries.
4. A street of pale sandstone beside a tall church with heavy cedar doors, fine sand drifted against its foot.
5. A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.
6. Notices cover the walls of this round hall three deep: bounties, caravans wanting guards, caravans wanting finding. The newest are mostly the last kind.
7. The open top of a mud-brick desert watchtower with a low parapet, a big wheel of bronze and slate on a stand in the middle, and scrub and dunes to the horizon.
8. A wide desert street under strings of dried palm banners, with practice staves stacked by the arched door of a fighters’ hall.
9. Limestone pillars hold up a hall that smells of sweat, oil and liniment. Racks of weapons and benches for the wounded share the walls, and a sign-in ledger lies open by the door.
10. A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.
```

Save as: 1 `rooms/ylsrim-armory.jpg` · 2 `rooms/ylsrim-weaponry.jpg` · 3 `rooms/ylsrim-kaliid4.jpg` · 4 `rooms/ylsrim-kaliid3.jpg` · 5 `rooms/ylsrim-church.jpg` · 6 `rooms/ylsrim-adv-hall.jpg` · 7 `rooms/ylsrim-tower.jpg` · 8 `rooms/ylsrim-kaliid5.jpg` · 9 `rooms/ylsrim-fighter-hall.jpg` · 10 `rooms/ylsrim-fighter.jpg`

### Places 38

```text
1. A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.
2. A desert street along the thick blank mud-brick wall of a bank vault, small whirls of dust at its foot.
3. The paving breaks up into hard earth and blown sand, and the city stops. Part of the western wall has fallen outward. Nobody has rebuilt it, and the desert has started to come in through the gap.
4. Dunes roll away in every direction under a sun that fills half the sky. The wind takes your footprints almost before you have made them. A patch of shadow to one side turns out to be a hole.
5. The crust gave way here and dropped into cool, hollow rock. After the dunes the shade feels like water.
6. A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.
7. A dusty lane climbing into a village of small round-roofed cottages, all alike, with a low gate at the bottom.
8. A small village green with a tarnished brass sundial in the middle, ringed by round-roofed cottages.
9. The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing. One board sits higher than the rest.
10. A workshop crowded with bellows, copper coil and a bench humming with something overcharged. A surveyor's ledger sits level on a folded newspaper.
```

Save as: 1 `rooms/ylsrim-arena-pit.jpg` · 2 `rooms/ylsrim-kaliid6.jpg` · 3 `rooms/ylsrim-kaliid7.jpg` · 4 `rooms/ylsrim-sand-room.jpg` · 5 `rooms/ylsrim-sand-hole.jpg` · 6 `rooms/ylsrim-pit-tunnel.jpg` · 7 `rooms/gnome-entrance.jpg` · 8 `rooms/village-green.jpg` · 9 `rooms/gnome-commons.jpg` · 10 `rooms/tinker-workshop.jpg`

### Places 39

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

### Places 40

```text
1. A tall narrow mine shaft with huge leather and brass bellows pumping beside a thin plank catwalk.
2. A vaulted granite mine gallery with two lines of cart rails, small ore carts on them, and veins of copper ore in the walls.
3. A zigzag ramp of crushed granite in a mine, with tipped-over slag barrows and rusted lantern hooks along it.
4. A slate-lined mine alcove stacked with small sealed powder kegs, a brass assay scale on a shelf.
5. A plank platform with big iron cable winches on the edge of a deep mine chamber, a suspended catwalk crossing to the far side.
6. A huge round chamber bored out of solid rock, spiral drill grooves all the way up its walls and heaps of broken stone on the floor.
7. A cold wind sweeps across low rolling hills of brown heather and exposed grey rock. A tall cairn of stacked slate marks the boundary where the track down from the hills below the Keep of Mahn-Tor ends and Trollmoore begins. Eastward the tussock ridge rises toward an ancient burial mound; southward a mud-rutted cart track drops toward the black mire. Westward the track climbs back into the hills below the Keep of Mahn-Tor.
8. Steep turf hillocks roll eastward here, broken by mossy outcrops and sheep-paths long abandoned to larger, heavier footprints. Gnawed marrow-bones lie half-buried in the bracken.
9. Deep wagon ruts filled with rainwater cut between two grassy knolls. A shattered merchant cart lies overturned in the ditch, its iron tires bent like reeds by tremendous strength.
10. A great grass-cloaked burial mound swells above the northern moor, ringed by leaning monoliths carved with worn ship-runes. Between two mossy lintel stones, cold stone steps descend into the ancient burial chambers beneath the hill.
```

Save as: 1 `rooms/ventilation-shaft.jpg` · 2 `rooms/ore-gallery.jpg` · 3 `rooms/slag-switchback.jpg` · 4 `rooms/blasting-locker.jpg` · 5 `rooms/hoist-platform.jpg` · 6 `rooms/mine-shaft.jpg` · 7 `rooms/trollmoore-verge.jpg` · 8 `rooms/trollmoore-hills-north.jpg` · 9 `rooms/trollmoore-hills-south.jpg` · 10 `rooms/trollmoore-barrow-slope.jpg`

### Places 41

```text
1. Here the last dry turf of the rolling hills gives way to shoulder-high sedge and black, sucking mud. Drag-marks wide as a rowboat cut straight through the reeds toward the drowned alders to the east, while the sunk cart-track climbs back onto firm ground to the north.
2. Slick oak logs lashed together centuries ago form a narrow, half-submerged walkway across the black bog. Several timbers have been snapped clean by immense weight.
3. A wide expanse of quaking moss and black water stretches between islands of gnarled root. Pale marsh-lights flicker over sunken pools, and the air reeks of iron and rot.
4. Pale, dead alder trunks stand knee-deep in stagnant tea-brown water, their branches draped in wet grey beard-moss. Claw-gouges strip the bark high above a human’s head.
5. A dry shelf of root-bound clay rises above the black water, heaped with cracked cattle skulls, split iron shields, and fire-blackened stones that were never lit for cooking.
6. Ochre-red mineral water wells up through black peat around a drowned stone marker, coating every root in slick orange rust. Trolls come here to tear bog-iron ore straight from the mud.
7. Two massive curved ribs, bound with braided bog-vine and hung with dented helmets, arch over a sloping mud ramp descending beneath an ancient tangled root-mound. Footprints the size of hearthstones sink deep into the clay.
8. A vast, dripping dome of intertwined bog-oak roots arches over a half-flooded cavern. In the dry centre sits a crude throne of split shields and timber, beside a heavy ironbound chest dragged out of some forgotten caravan.
9. Cold, peat-stained flagstones form a low vaulted chamber beneath the heather mound. Deep stone niches line both walls, packed with dry funerary bones and verdigris bronze shields.
10. Tall standing slabs carved with drowned longships flank a narrow processional aisle. Two raised stone plinths hold peat-preserved warlords clad in tarnished gold and iron mail.
```

Save as: 1 `rooms/trollmoore-reed-edge.jpg` · 2 `rooms/trollmoore-causeway.jpg` · 3 `rooms/trollmoore-mire.jpg` · 4 `rooms/trollmoore-drowned-alders.jpg` · 5 `rooms/trollmoore-bone-hollow.jpg` · 6 `rooms/trollmoore-iron-seep.jpg` · 7 `rooms/trollmoore-lair-mouth.jpg` · 8 `rooms/trollmoore-boss-lair.jpg` · 9 `rooms/trollmoore-barrow-1.jpg` · 10 `rooms/trollmoore-barrow-2.jpg`

### Places 42

```text
1. A domed vault built of black bog-oak ribs and mortared skulls rises above a sunken bone-altar. On the eastern wall, five pale stone seals ring a seamless granite slab engraved with a crowned serpent — only the fall of all five barrow-lords can break its lock.
2. Beyond the broken granite seal lies the untouched royal treasury of the drowned moor-kings. Gold-inlaid coffers, a carved stone sarcophagus, and an iron war-chest gleam beneath dust-thickened webs, radiating an ancient wealth rarely seen above ground.
3. Grass, soil, and color end along a razor-straight seam in the ground. Beyond it lies The Waste — flat pale basalt etched with hairline grid scars where failing code stripped the land bare.
4. Nothing grows on this dead shelf of pale grey stone. Ghostly rectangular outlines show where trees and cottages once stood before the terrain was wiped clean, leaving only scurrying fused shapes in the dust.
5. A perfectly square-cut gully slices through the bedrock, its walls lined with brittle grey filaments that snap like spider silk when brushed. Mismatched tracks — clawed, hoofed, and webbed — crisscross the dust at the bottom.
6. Half a graveyard iron fence merges seamlessly into a slice of forest tree-trunk here, both sheared flat at waist height as if two dungeons were overwritten onto the same address. Static ripples across the seam.
7. A stone archway stands free in the open waste, its right pillar carved with medieval masonry while its left side tapers off into bare grey outlines with nothing behind them.
8. Blank, textureless flagstones form a wide square where a fortress yard was erased mid-step. Strands of grey static-silk stretch between broken pedestals.
9. A shallow circular crater sinks into the pale rock, ringed by shattered boundary markers that all point inward to empty dust. Cloven tracks and wolf prints overlap along the rim.
10. Antlers, spider carapaces, rusted goblin spears, and human ribs are melted together in a jagged ridge of bleached debris — the scrap-pile of a dozen overwritten encounters.
```

Save as: 1 `rooms/trollmoore-barrow-3.jpg` · 2 `rooms/trollmoore-vault.jpg` · 3 `rooms/waste-threshold.jpg` · 4 `rooms/waste-flats-west.jpg` · 5 `rooms/waste-trench.jpg` · 6 `rooms/waste-memory-seam.jpg` · 7 `rooms/waste-broken-arch.jpg` · 8 `rooms/waste-courtyard.jpg` · 9 `rooms/waste-basin.jpg` · 10 `rooms/waste-bone-heap.jpg`

### Places 43

```text
1. Arches of slick sewer brick jut out of the dry canyon walls, where no sewer could ever have been. The water that drips from them is gone before it meets the dust.
2. A ring of snapped black monoliths round a sunken circular stone floor cut with an immense clock face whose hands both point to zero.
3. Wide timber loading bays smell of pine shavings, machine oil, and scorched copper wire. Overturned shipping crates stamped "GEPPO AUTOMATA — DO NOT WIND" spill straw and grinning porcelain heads across the boards.
4. An office behind a glass partition over a factory floor, drafting tables shoved up against the glass as a barricade, with blueprints, calipers and one oil lamp on a workbench.
5. Floor-to-ceiling iron racks line both sides of the narrow passage, stacked with hundreds of open display boxes. Every doll inside has its painted eyes turned toward the aisle.
6. Towering walls of stencilled pine crates form a cramped canyon smells of sawdust and oil. Several lids have been kicked out from the inside, leaving jagged wood splinters and tiny brass footprints.
7. Overhead chains rattle steadily along steel rails, carrying rows of dangling porcelain arms and empty brass torsos toward the assembly belt. Copper cables sag low between the racks, spitting pale blue sparks.
8. Rows of glossy painted doll faces hang drying from wire racks above spilled tins of crimson lacquer and black enamel. The air reeks of turpentine and hot grease.
9. A wide iron roller-belt clanks across the heart of the building, stamping fresh brass clockwork frames into porcelain shells at relentless speed. Heavy steam-pistons hiss along the catwalk.
10. Long oak workbenches covered in glass eyes, scalpels, and wound mainsprings surround a central brass control pillar. Bolted to the pillar is the heavy red-handled Master Production Breaker that powers the entire assembly line.
```

Save as: 1 `rooms/waste-ravine.jpg` · 2 `rooms/waste-core.jpg` · 3 `rooms/toymaker-dock.jpg` · 4 `rooms/toymaker-office.jpg` · 5 `rooms/toymaker-aisle-south.jpg` · 6 `rooms/toymaker-crate-maze.jpg` · 7 `rooms/toymaker-aisle-north.jpg` · 8 `rooms/toymaker-paint-bay.jpg` · 9 `rooms/toymaker-conveyor.jpg` · 10 `rooms/toymaker-workshop.jpg`

### Places 44

```text
1. Spinning brass flywheels and thick leather drive-belts roar along the eastern wall, showering ozone into the cramped room. Bolted into the stone floor beside the dynamo sits Master Geppo’s iron safe.
2. A raised velvet display stage under a cracked glass skylight, ringed by smashed glass cases, with a child’s wooden chair slashed with knife marks in the middle.
3. A jagged fissure drops away from the dry basalt of The Waste into cool, damp subterranean air thick with luminous blue spores. Giant shelf-fungi form natural steps descending into an underground forest of pale toadstools. An iron caver’s rack stands abandoned beside the ledge, still holding a pitch-fire brand.
4. Pale, tree-sized toadstools rise thirty feet to the dripping cavern ceiling, their gills shedding a cold, steady luminescence. The spongy ground absorbs every footstep. Pale, noseless silhouettes watch motionless between the stalks.
5. Overlapping mushroom caps blot out the cavern roof, trapping a cold, sweet-smelling fog between the stalks. Scorched char-marks scar one stalk where an earlier expedition discovered that only flame bites cleanly through Pale One flesh.
6. Braided white fungal roots as thick as ship cables bridge a black subterranean chasm, pulsing faintly beneath your boots. Across the glowing canopy, huge black eyes blink in the gloom without a sound.
7. A still subterranean pool of chalk-white mineral water mirrors the glowing blue mushroom canopy overhead. Half-submerged lanterns and blackened spear-shafts line the spongy bank.
8. Immense curved fungal ribs arch overhead like the inside of a whale’s chest, weeping cold bioluminescent dew. A forgotten caver’s iron cache sits wedged beneath a petrified stalk.
9. Two rows of towering bone-white mushroom stalks like church columns, framing a wide cave aisle that leads to a bright round dais.
10. A vast round cavern roofed by one colossal glowing mushroom cap, with a raised round dais of white fungus in the middle and a smaller one to each side.
```

Save as: 1 `rooms/toymaker-power-room.jpg` · 2 `rooms/toymaker-boss-stage.jpg` · 3 `rooms/pale-descent.jpg` · 4 `rooms/pale-grove-south.jpg` · 5 `rooms/pale-thicket.jpg` · 6 `rooms/pale-mycelium-way.jpg` · 7 `rooms/pale-spore-pool.jpg` · 8 `rooms/pale-gill-vault.jpg` · 9 `rooms/pale-nave.jpg` · 10 `rooms/pale-sanctum.jpg`

### Places 45

```text
1. You drop knee-deep into cold, rainwater-filled mud at the bottom of a fresh artillery crater. Overhead, grey flare-smoke drifts across a scarred expanse of barbed wire, splintered duckboards, and three concrete machine-gun bunkers spitting crossfire from the northern ridge. A faded field order is pinned to a broken timber post.
2. Coils of rusted barbed wire snag on shattered rifle stocks along a shallow mud trench.
3. Waterlogged duckboards zigzag between flooded shell holes and blackened tree stumps. Straight ahead stands the central concrete pillbox and, set deep into the hillside behind it, a massive steel blast door leading into the Command Tunnels — sealed tight until all three machine-gun bunkers are knocked out.
4. A jagged chain of overlapping shell craters cuts east toward a concrete pillbox perched on the muddy ridge. Broken telegraph wire sparks faintly in the puddles.
5. Thick poured-concrete walls stink of cordite and boiling coolant water. A heavy tripod-mounted machine gun commands the narrow firing slit, ringed by stacked canvas ammo belts.
6. The largest of the three concrete pillboxes anchors the ridge, its floor knee-deep in spent brass and torn ration tins. Behind the gun platform sits a riveted steel blast bulkhead leading north into the Command Tunnels — bolted shut by the bunker line until all three machine-gun nests are silenced.
7. Reinforced concrete slabs scarred by mortar hits enclose a cramped eastern firing post. Crates of stick grenades and canvas ammo belts stack high against the damp wall.
8. A concrete tunnel shored with timber going down under a hill, a blown steel bulkhead hanging open at its mouth and caged lamps along the ceiling.
9. Thick bundles of field-telephone cable run along iron brackets into a shattered switchboard alcove. Sandbagged firing baffles choke the corridor into a brutal kill-zone.
10. Heavy steel blast-shields bolted across the gallery leave only a narrow firing lane in front of an oak-and-iron officer’s door. An officer’s footlocker sits beside a stack of shell casings.
```

Save as: 1 `rooms/iron-front-crater.jpg` · 2 `rooms/iron-front-wire-west.jpg` · 3 `rooms/iron-front-wire-centre.jpg` · 4 `rooms/iron-front-wire-east.jpg` · 5 `rooms/iron-front-bunker-west.jpg` · 6 `rooms/iron-front-bunker-centre.jpg` · 7 `rooms/iron-front-bunker-east.jpg` · 8 `rooms/iron-front-tunnel-1.jpg` · 9 `rooms/iron-front-tunnel-2.jpg` · 10 `rooms/iron-front-tunnel-3.jpg`

### Places 46

```text
1. A reinforced concrete war room deep underground, a long map table covered in small flags under one brass lamp, with a field telephone and an officer’s chair.
2. A narrow stone switchback cut into a sheer icy summit, giant granite ramparts and a great iron horn on the ridge above.
3. Massive granite arches round a giant portcullis of wrist-thick iron bars with an enormous lock, snow blowing through it.
4. Wind-scoured flagstones glitter with black ice across a broad muster yard scaled for twelve-foot warriors. Braziers of burning whale-oil throw long orange shadows across giant weapon racks.
5. Long stone trestle tables and fur-heaped sleeping platforms fill a vaulted garrison hall reeking of hearth-smoke and wet wool. At the northern end stands the massive bronze-studded Inner Bastion Gate, locked tight until Barracks-Jarl Hrimnir yields the Bastion Key.
6. A narrow frost-crusted stone gallery winding up inside a fortress, heavy chains hanging from wall rings, ending at a giant black-iron door.
7. A round granite platform on a mountain top above the clouds, ringed by jagged ice, with a frosted stone execution block and broken chains in the middle.
```

Save as: 1 `rooms/iron-front-hq.jpg` · 2 `rooms/frostpeak-ledge.jpg` · 3 `rooms/frostpeak-outer-gate.jpg` · 4 `rooms/frostpeak-courtyard.jpg` · 5 `rooms/frostpeak-barracks.jpg` · 6 `rooms/frostpeak-watch-hall.jpg` · 7 `rooms/frostpeak-spire.jpg`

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
4. The mist pulls itself together into the shape of a great warrior, with nothing inside the helmet. Cold comes off him in waves. He seems to remember how to fight, and nothing else.
5. An overworked ogre in rags shuffles past with its head down and a sack on its back. It sees you and cringes. Even a frightened ogre is nine feet tall, so it would be best not to corner it.
6. A very large ogre stands here in thick fur armour, growling at nothing in particular. Then it finds you, and growls at that. Its spear was a young tree last week.
7. An ogre stands at its post with a war club over one shoulder and both feet planted. It looks ready to die before it moves. It has been told to stand here, and it is not going to be talked out of it.
8. The shaman is wrapped in furs and hung with charms, teeth and the holy symbols of gods who did not help. He chants and waves his arms. He sees you, snarls, and starts to chant your part.
9. This is the biggest ogre you have ever seen, and he is sitting down. He gets up, and goes on getting up for some time. His gauntlets are better made than anything else in the village, and were plainly made for somebody else.
10. A barbarian in heavy furs leans into the wind as if it were a wall put there to lean on. Ice has set in the beard. The cold does not seem to have been mentioned to this one.
```

Save as: 1 `mobs/mahn-tor-2301.jpg` · 2 `mobs/mahn-tor-2302.jpg` · 3 `mobs/mahn-tor-2305.jpg` · 4 `mobs/mahn-tor-2306.jpg` · 5 `mobs/mahn-tor-2307.jpg` · 6 `mobs/mahn-tor-2308.jpg` · 7 `mobs/mahn-tor-2309.jpg` · 8 `mobs/mahn-tor-2310.jpg` · 9 `mobs/mahn-tor-2311.jpg` · 10 `mobs/mahn-tor-2312.jpg`

### Portraits 5

```text
1. A huge white ape crouches in the snow, with curved talons on the ends of its long arms. You notice the mouth first, because the rest is the colour of everything else. It has been downwind of you for a while.
2. A worm fifty feet long heaves up out of the snow, pale blue and ringed like a tree. Its mouth takes up the whole of one end. Ice and sleet spray out of it as it comes straight at you.
3. A ragged, cold minotaur hurries along with its collar up and its ears flat. It is looking for somewhere warm. It would much rather not be bothered, and it has a curved sword in case it is.
4. A minotaur in heavy furs stands watch with a battle axe, and steel shows where the furs part. Its breath comes out in two long plumes. Strangers are not allowed in the city, and you are a stranger.
5. A huge minotaur with black fur and red eyes rests both hands on a halberd. Its armour has been hit a great many times and has not minded. It is looking for intruders, and has now finished looking.
6. A minotaur stands to attention in front of the keep with snow piled on both horns. It looks thoroughly miserable. It has not been relieved since yesterday, and a single iron key hangs on a chain around its neck.
7. This guard is dressed in blue steel from horn to hoof, and the visor is down. It moves very little and wastes none of it. Both hands are already on the sword.
8. A huge guard in red steel swings a glaive off its shoulder as you come in. The blade is as long as your arm. Behind the visor something snorts, and it does not sound like a question.
9. Crimson plate, crimson helm, and a morningstar the size of a bucket. The elite guard stand where nobody is supposed to come. You are the first person this one has seen in a long time, and it has kept in practice.
10. A minotaur in a pressed black coat stands perfectly straight beside the fire. His horns have been polished. He regards your boots, and then the rug, and then your boots.
```

Save as: 1 `mobs/mahn-tor-2313.jpg` · 2 `mobs/mahn-tor-2314.jpg` · 3 `mobs/mahn-tor-2315.jpg` · 4 `mobs/mahn-tor-2316.jpg` · 5 `mobs/mahn-tor-2317.jpg` · 6 `mobs/mahn-tor-2318.jpg` · 7 `mobs/mahn-tor-2319.jpg` · 8 `mobs/mahn-tor-2320.jpg` · 9 `mobs/mahn-tor-2321.jpg` · 10 `mobs/mahn-tor-2323.jpg`

### Portraits 6

```text
1. A huge minotaur fills the guard post, with a ring of coloured keys at his belt and spiked brass on his knuckles. The keys are red, black, white, brown, yellow, maroon, green and grey. He counts them every time he moves, and he is not going to lose one to you.
2. Gorak is the master warrior of Mahn-Tor, and his armour creaks when he breathes in. Every weapon on the wall has his grip worn into it. He is delighted to see you, because he has run out of practice dummies.
3. A black cloak, black steel, and a short black blade that makes the candles lean away from it. Darkoth is grinning. He took an oath once, word for word the same as Tyrgoth across the hall, and then crossed out the parts he did not like.
4. A white-furred minotaur in gilded plate kneels in front of the idols, with a great mace laid beside him. You feel perfectly safe here. That will last exactly as long as you keep your weapon where it is.
5. Amyrok is small for a minotaur, with loose robes and wire spectacles on the end of a long nose. The air around him hums. He has been waiting all week for something to try this on.
6. A minotaur in glowing white robes looks up from his book and marks the place with one finger. He is goodness itself. He will heal you afterwards if there is enough left, and he says so quite sincerely.
7. Nasturn is dressed in leather and leaves, and wears no metal of any kind. He is watering something with teeth. He looks at you and smiles, and so do several of the plants.
8. Belrak is lean for a minotaur, in green and brown, with a crossbow as wide as a door. He wears a slight smirk. He heard you at the guard post, and he has been aiming at the door ever since.
9. Something tall and thin, dressed all in black, is standing very still behind the saddles. Minotaurs are not made for hiding, and this one has practised. One of the purses on the heap behind him looks a lot like yours.
10. Mahn-Tor stands up from the edge of the bed, and his horns brush the ceiling. He holds the largest axe you have ever seen, in one hand. He led his people across a sea, a wasteland and a mountain to be left alone here, and you have walked in on him in his bedroom.
```

Save as: 1 `mobs/mahn-tor-2324.jpg` · 2 `mobs/mahn-tor-2325.jpg` · 3 `mobs/mahn-tor-2326.jpg` · 4 `mobs/mahn-tor-2327.jpg` · 5 `mobs/mahn-tor-2328.jpg` · 6 `mobs/mahn-tor-2329.jpg` · 7 `mobs/mahn-tor-2330.jpg` · 8 `mobs/mahn-tor-2331.jpg` · 9 `mobs/mahn-tor-2332.jpg` · 10 `mobs/mahn-tor-2333.jpg`

### Portraits 7

```text
1. A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. It has been following you since the trailhead. Its ribs show through matted fur that smells of wet pine needles.
2. A figure made of swamp sitting up out of black water, weed hanging over a wide hungry face.
3. A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Its talons are crusted with sea-salt and older things. It circles once above your head before diving.
4. A huge heavy-browed ogre in rough hides carrying a boulder under one arm.
5. The mist gathers into a tall, veiled woman with a mistling at her skirts. The giggling you heard was her children. Every path in the mist leads back to her.
6. A broad, brown-furred minotaur polishes a tankard the size of a bucket. One of her horns is snapped off short. She has named the inn after it, so that people will ask her about it once and then stop. Pay first, then sit by the fire."
7. A grey-muzzled minotaur in a leather apron sits behind the desk, sharpening a hook. He looks at your sword the way a baker looks at shop bread. The small sizes are kept at the front, for dwarves, children and people like you.
8. A wraith pouring out of the dark like smoke, with a hollow hooded face, long thin hands, and a broken chain round its neck.
9. Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken. Every storeroom below was stripped to feed what he is building, and the hum in the walls is it. He is annoyed to be interrupted.
10. A sleek black cat staring straight out of deep shadow, with bright eyes and a small silver sigil on its collar.
```

Save as: 1 `mobs/mahn-tor-dusk-stalker.jpg` · 2 `mobs/mahn-tor-bog-lurker.jpg` · 3 `mobs/mahn-tor-cliff-harpy.jpg` · 4 `mobs/mahn-tor-hill-ogre.jpg` · 5 `mobs/mahn-tor-mist-matron.jpg` · 6 `people/mahn-tor-innkeeper.jpg` · 7 `people/mahn-tor-outfitter.jpg` · 8 `mobs/sorcerer-tower-wraith.jpg` · 9 `mobs/sorcerer-tower-shazareth.jpg` · 10 `mobs/sorcerer-tower-cat.jpg`

### Portraits 8

```text
1. A young apprentice with iron bands riveted round both wrists levels a wand at you. The bands keep the wand pointed; the apprentice looks sorry. A ledger number is stamped on each band.
2. A tall candle-flame has come loose from its wick and drifts toward you, guttering. Wax runs uphill wherever it has been. The air around it smells of scorched tallow and old paper.
3. A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It throws them at you one at a time, and catches the ones you dodge. Cork dust and green stains cover its knuckles.
4. A tangled knot of hard light hanging in the air, broken runes and bolts spitting out of it at all angles.
5. A figure of black iron stands by the sceptre, sparks crawling over it like ants. The hair on your arms rises before it moves. Its joints click softly, measuring the distance between you.
6. A powerful, kindly smiling knight in white and silver plate with a long cloak, resting both hands on an upright greatsword.
7. A rat the size of a hound, sleek from the god's own larder. It eats like it was told to finish everything. Crumbs of gilt cake cling to its whiskers.
8. An empty suit of white-and-silver armour steps down off its stand. The visor is open, and there is nobody in it. Its joints are oiled, and it bows before it swings.
9. A smiling king has stepped out of his frame and left a blank canvas behind. He is still smiling, and still flat. Paint flakes from him when he turns side-on.
10. A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It counts under its breath, and it does not like your number. Silver plates shift over its chest like scales whenever it breathes.
```

Save as: 1 `mobs/sorcerer-apprentice.jpg` · 2 `mobs/sorcerer-candle-wisp.jpg` · 3 `mobs/sorcerer-phial-imp.jpg` · 4 `mobs/sorcerer-misfire.jpg` · 5 `mobs/sorcerer-spark-sentinel.jpg` · 6 `mobs/redfernes-residence-7900.jpg` · 7 `mobs/redferne-larder-rat.jpg` · 8 `mobs/redferne-hall-armour.jpg` · 9 `mobs/redferne-portrait-shade.jpg` · 10 `mobs/redferne-hoard-keeper.jpg`

### Portraits 9

```text
1. Something large paces behind the bars, and the claw-marks on the walls are fresh. It has too many shoulders. Whatever the god kept here, he stopped feeding it.
2. A tall, gracious man in dark velvet rises from beside the hearth with a glass in each hand. One of them is for you, and it always was. Behind his smile the room hums like a machine left running. He has never let a guest leave, and he does not mean to start.
3. A weather-beaten mountain climber in a fur-collared coat, coils of rope over one shoulder and an ice axe in hand.
4. A skinny little horned imp with bat ears, clutching a stolen purse to its chest and smirking.
5. A hulking cyclops with one huge eye and broken teeth, an iron-studded club over its shoulder and a bone in its other hand.
6. A small elemental the size of a child, a rough figure of whirling pebbles and flame with two bright eyes.
7. A tall guardian figure split into four quarters, one of fire, one of water, one of stone and one of whirling air, standing with its arms crossed.
8. A towering elemental of boulders, fire, spray and wind, filling the view, with a cracked stone face.
9. A cult warrior in a hooded striped robe over light armour, four stones hung round the neck, a drawn dagger in each hand.
10. A man-sized elemental of stone slabs and running water with flame showing in the joints.
```

Save as: 1 `mobs/redferne-pen-thing.jpg` · 2 `mobs/redferne-host.jpg` · 3 `mobs/elemental-canyon-9201.jpg` · 4 `mobs/elemental-canyon-9236.jpg` · 5 `mobs/elemental-canyon-9202.jpg` · 6 `mobs/elemental-canyon-9205.jpg` · 7 `mobs/elemental-canyon-9204.jpg` · 8 `mobs/elemental-canyon-9207.jpg` · 9 `mobs/elemental-canyon-9232.jpg` · 10 `mobs/elemental-canyon-9206.jpg`

### Portraits 10

```text
1. A single snowflake the size of a dinner plate floating upright, razor-edged, with a faint unfriendly face in its centre.
2. A tiny lopsided elemental, a knee-high figure of mud, spark and breeze that has not quite held together.
3. A fist-sized ball of hard light hanging in the air, thin arcs of energy circling it.
4. A drifting bank of mist drawn together into the rough shape of a head and reaching hands, water dripping from it.
5. An elderly magician in a travel-worn robe with a flame in one palm and a ball of water in the other, a map stuffed in his belt.
6. A squat four-legged beast of cracked black rock with molten lava showing in every crack and dripping from its jaws.
7. A thin elegant illusionist in a high-collared coat, shimmering ghost copies of his own face curling up from his fingertips.
8. A quivering blob of clear acid as big as a dog, sparks running through it and the stone smoking beneath it.
9. A living pebble the size of a fist with two small eyes and stubby legs, standing its ground.
10. A hulking figure of wet mud with long dripping arms and two dark holes for eyes.
```

Save as: 1 `mobs/elemental-canyon-9216.jpg` · 2 `mobs/elemental-canyon-9203.jpg` · 3 `mobs/elemental-canyon-9223.jpg` · 4 `mobs/elemental-canyon-9222.jpg` · 5 `mobs/elemental-canyon-9231.jpg` · 6 `mobs/elemental-canyon-9220.jpg` · 7 `mobs/elemental-canyon-9233.jpg` · 8 `mobs/elemental-canyon-9219.jpg` · 9 `mobs/elemental-canyon-9217.jpg` · 10 `mobs/elemental-canyon-9221.jpg`

### Portraits 11

```text
1. A whirling column of dust and grit with two hollow eyes and a wide open mouth.
2. A tall roaring flame with a half-formed human face and figure trapped inside it, pressing to get out.
3. A floating horseshoe of black lodestone bigger than a person, swords, nails and armour stuck all over it, with a humanoid figure held helpless in its pull.
4. A stooped alchemist hung with pouches of herbs and glass flasks, goggles pushed up, a smoking flask ready to throw.
5. A puddle that has risen up in the middle into a small watery head and shoulders with a resentful look.
6. He looks as old as the earth, and the same shape. You cannot tell where he stops and the wall begins. He knows every secret that was ever buried, and he is in no hurry to tell you one.
7. It is hard to see where the throne leaves off and the Fire Ruler starts. He leans forward when he is interested, and things near him catch fire. He is becoming interested in you.
8. Looking at her is like looking at the sky, and you catch yourself checking for rain. She has no face until she wants one. She is choosing one now, and it looks rather like yours.
9. There is a flash and a deafening bang, and when you can see again he is standing right in front of you, grinning. He does this to everybody. He has been waiting all day for somebody to do it to.
10. As you look at her she turns to mist and drifts all round you. Just as you begin to mind, she pulls herself together again, a little nearer. She has the bottom of the sea in her eyes.
```

Save as: 1 `mobs/elemental-canyon-9224.jpg` · 2 `mobs/elemental-canyon-9226.jpg` · 3 `mobs/elemental-canyon-9227.jpg` · 4 `mobs/elemental-canyon-9234.jpg` · 5 `mobs/elemental-canyon-9214.jpg` · 6 `mobs/elemental-canyon-9208.jpg` · 7 `mobs/elemental-canyon-9209.jpg` · 8 `mobs/elemental-canyon-9210.jpg` · 9 `mobs/elemental-canyon-9211.jpg` · 10 `mobs/elemental-canyon-9212.jpg`

### Portraits 12

```text
1. A flame about as high as your knee comes hopping along the path with nothing under it. It stops when it sees you. Then it gets a good deal taller.
2. A spark goes zipping from one place to another without troubling the places in between. It is hard work, at that speed, and it is hardly out of breath. It has decided that you are it.
3. A twist of wind as tall as a man goes round and round here, full of leaves and somebody's hat. It picks at your buckles. It would like your hat too.
4. A dragon no bigger than a cart horse is rolling on its back, and its scales go through every colour as it rolls. It is only a baby. It has just noticed that you are the right size to play with.
5. A man stands here inside a block of ice, with one arm out and a blade in it. He was robbing somebody when it happened. He is still trying to finish.
6. The shape of a man stands in the rock, up to the wrists in it. He considers you in stony silence. Then he pulls his hands out, and brings a good deal of the rock with him.
7. A storm the size of a room roars up and down the tunnel, with a man in the middle of it. His mouth is open. It may be that he is the one making the noise.
8. A dragon that breathes cinder, sleet, stone and lightning by turns, fed by the four lines that run under it. Its scales change colour from one line to the next. When it breathes in, every trough in the caldera dims.
9. A weathered vendor leans against a stack of crates among the cairns, a brass counter scale glinting beside him. Every bottle on the crates is stoppered with wax and stamped with the same small number. He watches the canyon, not you. Elixirs for the climb, and for what waits at the top."
10. A huge shaggy white yeti rearing up with its arms raised, ice in its fur and its mouth wide open.
```

Save as: 1 `mobs/elemental-canyon-9215.jpg` · 2 `mobs/elemental-canyon-9218.jpg` · 3 `mobs/elemental-canyon-9225.jpg` · 4 `mobs/elemental-canyon-9235.jpg` · 5 `mobs/elemental-canyon-9228.jpg` · 6 `mobs/elemental-canyon-9229.jpg` · 7 `mobs/elemental-canyon-9230.jpg` · 8 `mobs/elemental-dragon.jpg` · 9 `people/elixir-vendor.jpg` · 10 `mobs/blizzard-pass-yeti.jpg`

### Portraits 13

```text
1. A small sly leprechaun with a pointed beard, a battered buckled hat and an evil grin, snow on his shoulders.
2. A lean white hunter that you see only once it has started moving. No breath clouds in front of its face. The snow barely takes its prints.
3. A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes. Your own breath drifts toward it and does not come back.
4. Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest. Splinters break from its joints and ring on the floor.
5. A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving. Wet leaves close behind it without a sound.
6. An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip. The axe edge is bright from constant honing.
7. A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves. Frost climbs your boots while it decides.
8. A frost-bearded surveyor in a thick fur-lined coat leaning on an ice pick, squinting into the distance.
9. A small woman in three cardigans smiles at you over a counter heaped with grain and string. She has the look of somebody who has priced your boots already. "Feel free to browse, dear. If it ticks, put it back."
10. A very old man in round spectacles glances up as you come in, and marks his place with a finger. He looks as if a breeze would carry him off, and the dents in the counter are the shape of his fists. He has taught everybody who ever went up the cliff. He keeps a list, with two columns.
```

Save as: 1 `mobs/blizzard-pass-seamas.jpg` · 2 `mobs/ice-stalker.jpg` · 3 `mobs/frost-wraith.jpg` · 4 `mobs/crevasse-golem.jpg` · 5 `mobs/vale-prowler.jpg` · 6 `mobs/orc-forager.jpg` · 7 `mobs/rime-archon.jpg` · 8 `people/surveyor-halv.jpg` · 9 `people/blizzard-pass-storekeeper.jpg` · 10 `people/blizzard-pass-mortimer.jpg`

### Portraits 14

```text
1. A hungry, unwashed hermit sits on the only clean part of the floor, with a small bag held tight in both arms. He looks at you the way you would look at a sandwich. He has not decided yet whether you are company or supper.
2. A squat stone thing with folded wings crouches here, as ugly as somebody could make it. It turns its head to keep you in view. The grating noise that makes is the only warning you get.
3. A guardsman stands to attention in a uniform that has lasted better than he has. Nobody ever told him he could stop. His eyes come round to you a moment after his sword does.
4. An evil-looking ghoul skulks among the drapes, on all fours and then not on all fours. Its mouth is too wide, and it is smiling all the way along. It has been very hungry and very patient.
5. A pale worm as long as a rowing boat eases out between the shelves with a page in its mouth. It has eaten the whole library, and is none the wiser. You must look to it like something with a hard cover and a soft middle.
6. A huge figure stands with folded arms between the two arches, and you can see the far wall through its chest. It was set here to keep people from stealing the books. Nobody has told it about the books.
7. A skeleton in a leather apron is putting bones away on a shelf, longest at the bottom. It holds one up against your leg to see. It seems you would go on the second shelf down.
8. A tall dead man in rotted vestments turns round with his hands held out, as if you were late. He is still saying the service. It has been going on for three hundred years, and you have walked in at the part with the knife.
9. A grey shape sits against the wall with its wrists held together, though there is no rope on them now. It has forgotten what it did. It has decided that you are the one who remembers.
10. A heap of green slime as high as your chest comes sliding over the stones, leaving them very clean. There is a boot inside it, and a spoon, and half a pair of spectacles. It pulls itself up tall when it feels you move.
```

Save as: 1 `mobs/blizzard-halls-hermit.jpg` · 2 `mobs/blizzard-halls-gargoyle.jpg` · 3 `mobs/blizzard-halls-zombie-guard.jpg` · 4 `mobs/blizzard-halls-ghoul.jpg` · 5 `mobs/blizzard-halls-bookworm.jpg` · 6 `mobs/blizzard-halls-figure.jpg` · 7 `mobs/blizzard-halls-bone-digger.jpg` · 8 `mobs/blizzard-halls-bone-priest.jpg` · 9 `mobs/blizzard-halls-prisoner.jpg` · 10 `mobs/blizzard-halls-slime.jpg`

### Portraits 15

```text
1. A large ogre wanders past, looking for heads to break. He has been told not to break the ones in the guardroom, and it has been preying on his mind. Then he sees yours.
2. A lizard the length of a horse climbs up out of the lava and shakes itself, like a dog out of a pond. Where the drops land, the stone smokes. It opens its mouth, and it is brighter inside than out.
3. A giant snores in the corner of the cave with his beard spread over him like a blanket. Small lightning goes in and out of his nose. You could walk past him on tiptoe, and that is certainly what the sign would like you to do.
4. Riatha the Acolyte stands arrogantly in front of the fire, in red to the floor, and does not turn round at once. Every sorcerer in this mountain outranked her. She has waited for all of them to die, one by one, and she is not going to start taking orders again now.
5. A lean middle-aged desert traveller in a patched dusty cloak and headscarf, a pack on one shoulder, looking sideways.
6. A stout bald armourer in a leather apron over bronze scale mail, a breastplate held under one arm.
7. A strong weathered woman smith with rolled sleeves and a bright headscarf, a curved scimitar resting on her shoulder.
8. A tall, very upright high priestess in plain heavy robes and a basalt sun pendant, one hand raised as she speaks.
9. A giant of a warrior with long brown hair streaming behind him and enormous arms, in worn dirty battle armour.
10. A stocky, strongly built martial arts master in a plain belted wrap, both open hands held ready.
```

Save as: 1 `mobs/blizzard-halls-ogre.jpg` · 2 `mobs/blizzard-halls-salamander.jpg` · 3 `mobs/blizzard-halls-storm-giant.jpg` · 4 `mobs/blizzard-halls-riatha.jpg` · 5 `mobs/ylsrim-traveler.jpg` · 6 `mobs/ylsrim-max.jpg` · 7 `mobs/ylsrim-shiela.jpg` · 8 `mobs/ylsrim-priest.jpg` · 9 `mobs/ylsrim-roshd.jpg` · 10 `mobs/ylsrim-segata.jpg`

### Portraits 16

```text
1. A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit. The sand moves a moment before it does.
2. A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap. A curved knife rides low on one hip.
3. A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step. Kael watches your feet and not your blade.
4. One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly. The smile arrives well before the knife.
5. A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it. Bramm plants both boots and waits for you to come to it.
6. A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip. The long point circles lazily, looking for a way in.
7. A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands. Every third word Zahara speaks, the lamps dip.
8. A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off. Heat shimmers from the plates across the chest.
9. A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen. A slow breath goes in, and the stance settles.
10. A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat. It keeps checking a spring knife that does not need checking.
```

Save as: 1 `mobs/sand-viper.jpg` · 2 `mobs/dune-bandit.jpg` · 3 `mobs/kael.jpg` · 4 `mobs/desert-cutthroat.jpg` · 5 `mobs/bramm.jpg` · 6 `mobs/pit-pikeman.jpg` · 7 `mobs/zahara.jpg` · 8 `mobs/kiln-guard.jpg` · 9 `mobs/dojo-disciple.jpg` · 10 `mobs/gnome-skirmisher.jpg`

### Portraits 17

```text
1. A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders. Every few paces it stops, clicks, and looks again.
2. A tinker muttering over a sparking coil. Every spell is spoken aloud. The words it mutters come out slightly before its lips move.
3. A field mouse as big as a badger, and it has friends. It is far too bold for something so small. Its whiskers shake while it decides about you.
4. A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it. It grooms one paw and never takes its eyes off you.
5. The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. "Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here." The blueprints at his belt are stained with tea and grease.
6. A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up. Black oil weeps from the rivets along its spine.
7. An old gnome sits with her back to the sundial. She is watching the floorboards. She has the look of someone who has been waiting for help and has stopped expecting it.
8. A gnome scientist in two pairs of spectacles, his fingers black with ink, hunched over a ledger with a measuring rule.
9. A lanky, moss-shouldered troll hunches low among the heather, knuckles dragging over the stones. Its dull yellow eyes track movement across the ridge. Old spear scars knit visibly across its grey-green hide as it prowls the hills.
10. A broad, slate-skinned troll shoulders a splintered wagon axle like a cudgel. Lichen crusts its brow like an old boundary stone. It charges anything warm-blooded that crosses its stretch of moor.
```

Save as: 1 `mobs/clockwork-sentry.jpg` · 2 `mobs/gnome-tinker-hexer.jpg` · 3 `mobs/field-mouse.jpg` · 4 `mobs/mouse-king.jpg` · 5 `mobs/chief-tinker-pipwick.jpg` · 6 `mobs/corrupted-bore-golem.jpg` · 7 `people/elder-nissa.jpg` · 8 `people/grimbottle.jpg` · 9 `mobs/moore-hill-troll.jpg` · 10 `mobs/moore-stone-troll.jpg`

### Portraits 18

```text
1. A lean, web-toed swamp troll crouches half-submerged in black sedge, long talons dripping peat. It moves across quaking bog without a splash. Unlike its heavier kin, it darts in fast to rake tendons and fade back into the reeds.
2. A bloated, peat-black troll drags a rusted anchor chain through the stagnant water. Steam rises off its foul, self-mending hide. It smells of bog-iron and wet bone, and it hunts the causeway tirelessly.
3. A towering troll with plates of rusted swamp-iron wired straight into its own flesh. Every ragged breath steams in the chill mire air. It is one of Ulgath’s chosen enforcers, roaming the deep swamp in search of intruders.
4. An ancient, crowned colossus of knotted muscle and bog-iron scars towers beneath the vault of roots. A slab of jagged iron rests across one scarred shoulder. Broken shields and rusted helms are braided into its matted mane, and deep wounds close before your eyes.
5. A tall, peat-tanned corpse in verdigris bronze mail stands before the inner threshold, gripping a blackened targe. Pale blue cold lingers in its hollow eyes. It still keeps the tally of the dead who enter the barrow.
6. A sinewy bog-preserved warrior wrapped in black burial linen clutches twin notched bronze knives. Cold bog-water drips from its jaw without ceasing. It circles the burial niches in eerie silence, waiting to hamstring tomb-robbers.
7. A massive funerary warlord crowned in tarnished bog-gold hefts a bearded funeral axe. Grey ash drifts from the seams of its ancient mail. Laid to rest with a hundred oaths, it rises furious whenever the living tread its hall.
8. A gaunt, water-logged wraith in a twisted gold torc mouths a soundless dirge. Frost gathers on the flagstones wherever its ragged cloak trails. Its whispered curses peel the warmth straight from bone and steel.
9. A crowned skeleton bound in bog-oak roots floats above the ossuary floor, a cold blue sigil burning inside its ribcage. Whispering corpse-mist coils around its fingers. It is the last seal holding the hidden treasure vault shut.
10. An armoured tomb-guard draped in tarnished gold chains stands watch over the sunken hoard. Its blade is bright despite centuries underground. Even with the outer seals broken, it yields the kings’ treasure only to force.
```

Save as: 1 `mobs/moore-bog-stalker.jpg` · 2 `mobs/moore-bog-troll.jpg` · 3 `mobs/moore-mire-brute.jpg` · 4 `mobs/troll-king-ulgath.jpg` · 5 `mobs/barrow-seneschal.jpg` · 6 `mobs/grave-warden.jpg` · 7 `mobs/ashen-jarl.jpg` · 8 `mobs/drowned-skald.jpg` · 9 `mobs/peat-lich.jpg` · 10 `mobs/moore-vault-wight.jpg`

### Portraits 19

```text
1. A mangy yard-dog fused mid-rib with a hissing white goose, its jagged wings beating out of sync with four twitching legs. Faint grey static crackles along the seam down its spine. Failing world-code welded two Training Yard fixtures into one rabid hunter.
2. A segmented barley-beetle carapace splits open to reveal rat-whiskered jaws and a dripping vinegaroon tail. Its legs click in an unnatural, stuttering rhythm. Fragments of the Calibration Wing and Training Yard have collapsed together inside its shell.
3. Six jointed spider legs burst straight out of a grave-rotted ghoul’s ribcage, hoisting its jawless skull sideways. Broken strands of pale silk flutter behind it like torn wire. The Graveyard and Web-Forest collided here and never separated.
4. A bleached graveyard skeleton fused to the heavy shoulders of a Haon-Dor stag, crowned with rusted iron-tipped antlers. Badger claws sprout where its gauntleted hands should be. It lowers its rack and charges anything that enters its grid square.
5. A hunched Miden’Nir worg with a goblin’s grinning torso jutting straight from its shoulders, clutching a bent spear in a wolf-clawed fist. Both mouths snarl in broken harmony. It bounds across the stripped flats with ferocious, jerky speed.
6. A bloated graveyard zombie grafted onto the abdomen of a Web-Forest queen spider, dragging a frayed lattice of grey static-silk. Pale eyes blink out of its torso. Every step leaves dead black pixels burned briefly into the stone.
7. A hulking twisted orc from the sewers whose forearms end in coiling, fanged viper necks instead of hands. Tarnished sewer iron is fused right into its scaled chest. It thrashes violently at every living shape that crosses the ravine.
8. A towering nightmare stitched from half a dozen broken dungeons — stag antlers, bear shoulders, spider legs, skeletal ribs, and snapping wolf-and-goose heads flickering with pale static. Failing code hums inside its hollow chest.
9. A child-sized porcelain android in faded striped overalls darts between the shelves, grinning with painted red lips. Twin packing-knives click out of its brass wrists. Its head swivels a full half-turn without breaking stride.
10. A painted tin-and-iron nutcracker android marches stiffly down the aisle, a brass key spinning furiously in its back. Its oversized iron bayonet is honed to a razor edge. Built to salute children, it now impales anything that moves.
```

Save as: 1 `mobs/waste-goose-hound.jpg` · 2 `mobs/waste-rat-beetle.jpg` · 3 `mobs/waste-spider-ghoul.jpg` · 4 `mobs/waste-stag-skeleton.jpg` · 5 `mobs/waste-goblin-worg.jpg` · 6 `mobs/waste-shroud-spinner.jpg` · 7 `mobs/waste-sewer-hulk.jpg` · 8 `mobs/waste-prime-chimera.jpg` · 9 `mobs/porcelain-stocker.jpg` · 10 `mobs/windup-soldier.jpg`

### Portraits 20

```text
1. A pale, long-limbed android puppet dangles from humming overhead copper cables, fingers sparking with blue workshop current. Its glass eyes click open and shut in rapid succession. It whips arcs of live voltage down the packing aisles.
2. A squat, brightly lacquered clown-doll rolls forward on iron casters, chuckling through a tin speaker-box. A spinning brass saw-wheel buzzes where its right hand should be. Oil and red paint streak its ruffed collar.
3. An unfinished, skinless brass-and-steel android torso stalks off the conveyor belt, hydraulic claws snapping shut like bolt-cutters. Two bare glass eyes stare out of its open skull-frame. Even half-built, it obeys Chunky’s kill order.
4. A towering, velvet-coated android mannequin stands guard before the master breaker, swinging a heavy iron riveting-maul. Its immaculate porcelain face is painted with a serene, terrifying smile. Chunky posted it here to keep anyone from shutting down production.
5. A scarred, red-haired android doll in oil-stained denim overalls perches on a velvet display chair, flipping a gleaming serrated butcher’s knife. Behind its bright glass eyes hums a cold, homicidal clockwork mind. Master Geppo’s finest prototype seized the workshop, rewired every doll on the floor, and giggles softly as it lunges for your ankles and throat.
6. A grey-haired clockmaker with oil-stained fingers and brass magnifiers pushed up onto his forehead grips a cracked wrench behind a stack of drafting tables. His hands shake as he listens to the clanking outside. He built the finest wind-up androids in the realm until his master prototype turned on him.
7. A hairless, chalk-white genderless figure crouches beneath a giant mushroom cap, its smooth face featureless save for two huge black eyes and a round mouth ringed with small needle teeth. It makes no sound at all except a wet clicking from its circular jaw.
8. A gaunt, noseless pale being glides between luminous toadstools, its round, tooth-ringed mouth opening wide in silent hunger. Pale grey spores cling to its smooth, genderless shoulders.
9. A towering, broad-shouldered Pale One with no nose, enormous unblinking eyes, and a wide circular maw packed with concentric rings of small teeth. It swings long, smooth forearms heavy as stone stalactites.
10. A slender, floating Pale One whose huge black eyes reflect the blue glow of subterranean fungi; its noseless face splits into a silent, tooth-ringed O. Cold psychic pressure radiates from its gaze.
```

Save as: 1 `mobs/clockwork-marionette.jpg` · 2 `mobs/sawblade-clown.jpg` · 3 `mobs/assembly-drone.jpg` · 4 `mobs/porcelain-overseer.jpg` · 5 `mobs/boss-chunky.jpg` · 6 `people/toymaker-geppo.jpg` · 7 `mobs/pale-stalker.jpg` · 8 `mobs/pale-forager.jpg` · 9 `mobs/pale-hulk.jpg` · 10 `mobs/pale-whisperer.jpg`

### Portraits 21

```text
1. A tall, genderless Pale One with huge luminous eyes and a round, tooth-ringed mouth held open in a silent drone. Pale filaments of ward-light stream from its raised palms straight onto the Pale Sovereign.
2. A matching tall, noseless Pale One whose huge black eyes lock onto yours while its circular tooth-ringed mouth hums a sub-audible chord. Bright threads of protective ward-magic bind it to the Pale Sovereign.
3. An immense, alabaster, genderless figure floats above the fungal dais — no nose, vast abyssal eyes, and a wide circular mouth lined with triple rows of needle teeth.
4. A greatcoated soldier in a dented steel helmet crouches behind soaked sandbags, cycling a bolt-action rifle through the smoke. Mud crusts his boots to the knee. He fires flat across the shell-pocked wire whenever a helmet shows.
5. A water-cooled heavy machine gun pokes through a narrow concrete embrasure, belching brass casings and sweeping the western wire. Two helmeted gunners feed cloth ammo belts in grim rhythm.
6. A twin-shielded heavy machine gun dominates the central concrete pillbox, chattering in blistering bursts across No Man’s Land. Spent brass lies ankle-deep behind the sandbags.
7. An armoured concrete pillbox on the eastern ridge houses a rattling belt-fed machine gun flanked by stacked grenade crates. Its gunners sweep the shell craters with disciplined crossfire.
8. A crouching shock-trooper in a snouted canvas gas mask clutches a spiked trench club and a serrated bayonet. He darts between concrete blast baffles without a word. Elite tunnel defenders like him guard every bend leading to the General’s command bunker.
9. A broad-shouldered combat engineer clad in heavy blackened breastplate steel hefts a sharpened trench shovel like a battleaxe. Mortar dust coats his visor slit. He holds the narrow subterranean gallery with brutal discipline.
10. A tall, scarred commander in a mud-hemmed greatcoat and blackened steel cuirass stands beside a map-draped table, drawing a razor-honed cavalry sabre and a heavy service revolver. Cold artillery thunder shakes dust from the concrete ceiling above him. He has held the Iron Front through ten thousand shells and refuses to surrender a single inch of trench.
```

Save as: 1 `mobs/pale-cantor-left.jpg` · 2 `mobs/pale-cantor-right.jpg` · 3 `mobs/pale-sovereign.jpg` · 4 `mobs/trench-rifleman.jpg` · 5 `mobs/bunker-mg-west.jpg` · 6 `mobs/bunker-mg-centre.jpg` · 7 `mobs/bunker-mg-east.jpg` · 8 `mobs/trench-stormtrooper.jpg` · 9 `mobs/tunnel-sapper.jpg` · 10 `mobs/iron-general.jpg`

### Portraits 22

```text
1. A twelve-foot blue-skinned giant in fur-trimmed iron mail stands watch in the driving snow, leaning on a jagged halberd. Frost cakes its braided beard. It bellows an alarm the instant a mortal climbs onto the battlements.
2. A scar-faced frost giant captain clad in riveted iron shoulder-plates guards the outer portcullis, a forearm-long iron gatehouse key chained to his belt. He hefts a frost-rimed battleaxe. Nobody passes the first checkpoint without taking that key off his corpse.
3. A towering, white-bearded giant war-chief stands before the inner bastion gate, swinging a spiked bronze flail. The heavy Bastion Key hangs from an iron ring on his chest.
4. A hunched, iron-manacled mountain giant blocks the final stairs to the Execution Spire, dragging a heavy chain-hook. The black-iron Spire Key dangles from his gauntlet. He is the last lock standing between you and Jarl-King Thrym’s execution block.
5. A colossal, crowned frost giant towers beside a blood-stained execution block atop the wind-lashed spire, raising a glacial war-maul over Prisoner Astrid. Every breath clouds the freezing summit air.
6. A bruised, frost-bitten mountain scout kneels beside the granite execution block in heavy iron chains, glaring defiantly up at Jarl-King Thrym. She watches the door with desperate hope.
```

Save as: 1 `mobs/frost-giant-sentry.jpg` · 2 `mobs/giant-gate-captain.jpg` · 3 `mobs/giant-barracks-jarl.jpg` · 4 `mobs/giant-jailer-varg.jpg` · 5 `mobs/giant-king-thrym.jpg` · 6 `people/frostpeak-prisoner.jpg`

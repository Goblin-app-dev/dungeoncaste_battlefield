# Art still needed

Written by `node scripts/art-list.mjs`: do not edit it by hand. To change what a picture should show, change `art/briefs.mjs`
and run it again. Everything here plays with a stand-in picture until its own file is in place under the name given.

| What | How many | Size | Folder |
| --- | --- | --- | --- |
| Room pictures | 457 | 1024×416 | public/images/rooms/ |
| Monster portraits | 208 | 640×640 | public/images/mobs/ |
| People portraits | 13 | 640×640 | public/images/people/ |
| Zone maps | 14 | 1536×1024 | public/images/maps/ |
| Item icons | 2 | 128×128 | public/images/items/ |
| Item icons that borrow another item's (optional) | 170 | 128×128 | public/images/items/ |
| Skill icons | 0 | 128×128 | public/images/skills/ |
| Rooms to check, perhaps redraw | 11 | 1024×416 | public/images/rooms/ |

## How to ask for one

Give the style, then the entry's own text, then the camera for its kind, then the mood and finish. The style is locked
(`art/style-v1.mjs`), so that every picture belongs to the same book.

- **Style:** A rough charcoal and black ink sketch. Compressed charcoal scribbled in fast, overlapping, visible strokes, with loose broken black ink contour lines drawn over the top and grey charcoal dust smudged by hand between them. The marks are coarse and unfinished, strokes overrun the edges of things, and some areas are only a few angry lines.
- **Camera, rooms:** Wide view at the eye level of a person standing in the doorway, natural perspective. The place is deserted. Leave out any person or monster the text mentions: the game draws those on top.
- **Camera, monsters and people:** Head and upper body only, close and large, filling most of the height, cut off at the chest by the bottom edge, seen slightly from below, facing the viewer, centred. Black scribbled charcoal close behind it thins out into empty grey haze at the sides.
- **Camera, zone maps:** High bird’s-eye oblique cartographic view looking down across the whole landscape from above, with clear space between each landmark and no text, labels, or compass rose.
- **Mood:** Grim, bleak and oppressive. The deepest shadows are heavy black charcoal with no detail in them, and between black and white lies a wide range of soft smudged mid greys. Large quiet areas are left empty, only flat grey charcoal haze with no lines in it, so the subject stands alone. One weak cold light comes from the upper left and only grazes the nearest rough surfaces. Everything is old, damp, cracked, worn and neglected. Something is wrong here.
- **Finish:** Strictly black, white and neutral grey. The picture runs off all four sides, with no border, frame or margin. Hand drawn on rough paper by someone who was really there.

## Room pictures

### The Western Marches

- `warden-alcove.jpg` — **Wardens' Vigil Alcove.** A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth. Seven empty pegs line the oak rack above a worn bench, each peg numbered cleanly beneath two remaining cloak hooks.
- `mezzanine-landing.jpg` — **Mezzanine Landing.** A small stone landing halfway up a spiral stair in an old tower, lit by narrow arrow slits. A long fresh scrape runs across the floor where something heavy has been dragged.
- `watchtower-pond.jpg` — **Watchtower Pond.** Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple. Thick, mist-hung evergreens crowd the eastern shore where a damp trail winds toward the Web-Forest's still pool.
- `cemetery-nw.jpg` — **Old Oak Grove.** Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.
- `cemetery-ne.jpg` — **Mossy Headstone Slope.** Weathered headstones leaning in thistles on a gentle rise, draped in damp moss, with a drag trail through the dirt between them.
- `cemetery-w.jpg` — **Sunken Family Tombs.** Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.
- `cemetery-e.jpg` — **East Wall and Needle Gate.** A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.
- `cemetery-sw.jpg` — **Root-Split Crypts.** Stone tombs split apart by the thick roots of an old oak that burst up through the flagstones, two of the graves standing open.
- `cemetery-se.jpg` — **Collapsed Mausoleum.** A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.

### Saltreach

- `saltreach-verge.jpg` — **The Salt-Bent Verge.** The edge of an ancient oak wood by the sea, the last trees bent hard inland and crusted with salt. Wind-flattened bracken and sea grass run down toward grey water.
- `saltreach-ridge.jpg` — **The Coastal Ridge.** A long back of granite, scoured bare by the wind, looks down on Saltreach: a handful of sod roofs, one thread of smoke, and a grey harbour with too few boats in it.
- `saltreach-square.jpg` — **Saltreach Village Green.** The green of a tiny fishing village: a patch of salt-bitten grass with a stone well and an iron fire basket, ringed by low stone cottages with turf roofs and bolted shutters.
- `saltreach-cottages.jpg` — **Among the Sod-Roof Cottages.** Stone cabins crowd so close that their sod roofs nearly touch over the alley. The storm shutters are bolted from inside, and somebody has chalked a tally of days on one door. Barrels of brined herring line the walls, sweating salt.
- `saltreach-headland.jpg` — **The North Headland Trail.** A narrow footpath climbing through wind-bent bracken along a bare sea headland, a cliff edge on one side and a fishing village small in the bay below.
- `saltreach-smokehouse.jpg` — **The Smokehouse and Salt-Shed.** The rafters are black with a hundred years of alder smoke. Racks of split fish swing over the salt bins, turning slowly, though you feel no draught.
- `saltreach-causeway.jpg` — **The Tide-Worn Sea-Wall.** A long sea-wall of huge worn granite blocks, its top slick with weed, waves breaking over one side and still grey harbour water on the other.
- `saltreach-nets.jpg` — **The Net-Drying Yard.** Driftwood frames stand in rows across the mud, hung with hemp nets. They should be drying.
- `saltreach-slipway.jpg` — **The Boat Slipway.** Greased timber skids run down the shingle into the surf. The skiffs that should sit on them lie broken on the gravel instead, every hull stove in from below.
- `saltreach-jetty.jpg` — **The Storm-Beaten Jetty.** A granite pier runs out into deep water, and the waves go straight over it. Iron spikes jut from the edges where the boats once moored. Most are bent the same way: seaward, as though something had pulled.
- `saltreach-watchfire.jpg` — **The Cliffside Watchfire.** High promontory overlooking the entire bay. An iron basket cradles an eternal watch-fire whose tarnished brass mounting ring bears the cold-stamped mark 10023.
- `saltreach-cave.jpg` — **The Tide-Pool Cave.** Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor. Glowing anemones cling to overhead limestone.
- `saltreach-reef.jpg` — **The Breaker Reef.** Black basalt teeth show between the surges and vanish again. The ribs of old ships are wedged among them, picked clean.
- `saltreach-arch.jpg` — **The Sunken Sea-Arch.** A basalt arch as high as a temple stands half drowned, and the sea goes in under it and does not seem to stop. Whale ribs lie cracked across the floor of the cave. Whatever broke them had a use for the marrow.

### The Plains and Miden'Nir

- `watch-tower-ruin.jpg` — **The Fallen Signal Post.** A timber signal tower has come down across the thorns, and the thorns have taken it. One long observation beam still points at the sky. Nobody lit one.
- `inn-orchard.jpg` — **The Scorched Apple Orchard.** Rows of apple trees stand black and dead in scorched earth, and every one of them is heavy with fruit. The apples are pale, perfect and cold to the touch. No bird has been at them.
- `canopy-walk.jpg` — **The Rope-Bridge Canopy.** Goblin rope-bridges sway between the high branches, braided from bark, hair and stolen harness. The planks creak under your weight, which the goblins have certainly thought of.
- `worg-den.jpg` — **The Briar Worg-Kennels.** Pens of sharpened briar and split rail crowd under the trees. The ground inside is trodden to paste and scattered with bones chewed to splinters. It stinks of wet fur, and the gates are tied from the outside with very good knots.
- `wagon-graveyard.jpg` — **The Overturned Convoy.** Supply wagons from Midgaard have been tipped over and dragged into a wall across the trail. Torn sacks and broken wheels fill the gaps. One wagon still rests on its axle, and something square and iron is pinned under it.
- `ravine-ledge.jpg` — **The Mist-Choked Ravine Rim.** A narrow shelf of wet shale on the lip of a ravine filled with mist, with broken wagons just visible at the bottom.
- `mud-ford.jpg` — **The Sunken Timber Causeway.** A causeway of logs runs just under the surface of the black water. You cannot see it, only feel for it with your feet.
- `cave-cistern.jpg` — **The Subterranean Cistern.** A dripping limestone cave with a wide natural stone basin of black water in the middle and a rough passage leading on behind it.
- `drill-yard.jpg` — **The Underground Drill Hall.** A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone. A low electrical hum vibrates faintly through the rock floor.

### the sewers

- `sewer-weir.jpg` — **The Overflow Weir.** A low brick sewer chamber where black water slides over a long stone weir into a lower channel. An iron rung ladder climbs the wall to a round shaft.
- `sewer-dry-cistern.jpg` — **The Dry Maintenance Cistern.** A round brick cistern drained dry, with a cracked mud floor, high-water stains on the wall, a tool rack, and an iron rung ladder going up to a hatch.

### The Orc Enclave

- `orc-shrine.jpg` — **The Collapsed Watch-Niche.** A collapsed timber watch post built into a wall of spiked logs and wire, with a row of poles carrying skulls that all face inward.
- `orc-crawlway.jpg` — **The Drainage Crawlway.** A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.

### the old mines

- `mine-camp.jpg` — **Surveyor's Shaft-Camp.** A dry, fortified timber alcove smells pleasantly of cedar shavings, paraffin lamp oil, and banked coal from an iron cast stove. Thick pine props hold back the ceiling, creating an oasis of warmth and quiet amid the damp subterranean tunnels.
- `mine-gallery.jpg` — **Collapsed Timber Gallery.** Heavy oak haulage props lean precariously under fractured shale slabs, groaning with every gust that filters down from the northern opening. Rotted ore carts sit half-buried in scree, their rusted iron bands flaking away in sheets. A padlock secures a battered steel foreman's chest.
- `mine-sump.jpg` — **Sump Bypass.** Knee-deep black drainage water sloshes through this low-arched drainage ditch, thick with mineral scum and rotten wooden ties. Slender stone ledges offer muffled passage along the wall for those careful enough to keep out of the splashing murk.
- `mine-powder.jpg` — **Blasting Powder Niche.** The dry, biting smell of saltpeter and charcoal hangs heavy in this narrow slate niche cut out of the shale wall. Tightly bound iron hoops secure stacks of wax-sealed gunpowder barrels and spools of braided copper detonation wire.
- `mine-seam.jpg` — **Flooded Seam.** Ankle-deep mineral runoff saturated with rust-orange sediment streams along the floor of this collapsed haulage drift. Wide, ribbed compression grooves cut deep through the mud and broken shale, tracing the passage of something massive that burrowed through the ceiling rock toward the north. Rotting support beams lean precariously above the waterline.

### the dwarves

- `dwarf-gate.jpg` — **The Entrance to the Mountain.** The Entrance to the Mountain, in an underground dwarven village, with nobody in it. A view an entrance to the dwarven kingdom. It stands open a hand's width, and has been standing like that for long enough to rust.
- `dwarf-inside.jpg` — **Inside the Entrance.** Inside the Entrance, in an underground dwarven village, with nobody in it. Everything here is covered in soot and very grimy.
- `dwarf-store.jpg` — **A Store Room.** A Store Room, in an underground dwarven village, with nobody in it. There is a layer of dust on the floor at least three inches thick! It is probable that not many people have been in here for many months.
- `dwarf-road.jpg` — **A Turn in the Road.** A Turn in the Road, in an underground dwarven village, with nobody in it. The houses are cut into the rock on both sides, and every door is shut.
- `dwarf-hospital.jpg` — **The Hospital.** The Hospital, in an underground dwarven village, with nobody in it. A view inside the Dwarven Hospital. All the beds are full, and all the patients are stone.
- `dwarf-barracks.jpg` — **The First Barrack Room.** The First Barrack Room, in an underground dwarven village, with nobody in it. A view the main room of the barracks, with rows of short, wide beds.
- `dwarf-path.jpg` — **The Path to the Castle.** The Path to the Castle, in an underground dwarven village, with nobody in it. A view on a path that will eventually lead to the castle, or back to the dwarven village, whichever way you wish to go.
- `dwarf-castle-door.jpg` — **The Door to the Castle.** The Door to the Castle, in an underground dwarven village, with nobody in it. The castle is a single smooth tower, cut out of the pillar that holds up the roof of the cavern.
- `dwarf-cellar.jpg` — **The Wine Cellar.** The Wine Cellar, in an underground dwarven village, with nobody in it. There are nine chairs round a long table, all pushed back at once. Stairs go up.
- `dwarf-castle.jpg` — **Inside the Castle.** Inside the Castle, in an underground dwarven village, with nobody in it. A view just inside the castle. It is very tubular in shape, and it is very featureless.
- `dwarf-queen.jpg` — **The Queen's Waiting Room.** The Queen's Waiting Room, in an underground dwarven village, with nobody in it. This is the Queen's waiting room, and everyone in it has been waiting. Forty courtiers stand along the walls, with their hats in their hands, and all of them are granite. At the far end is a throne, and what sits on it is only partly granite. Stairs go down.

### Thalos

- `desert-road.jpg` — **The Great Eastern Desert.** The Great Eastern Desert, in a desert, with nobody in it. The grass gives up, and then the road does.
- `desert-oasis.jpg` — **A Small Oasis.** A Small Oasis, in a desert, with nobody in it. A ring of palms stands round a pool in the sand. The water is clean, and clear to the bottom, and there are white stones down there as well.
- `thalos-gate.jpg` — **The Grand Gate of Thalos.** The Grand Gate of Thalos, in a ruined desert city, with nobody in it. A view under a gigantic stone archway. The two steel gates have been forced open and have rusted in place. A hollow gust of wind blows by you into the deserted, and seemingly destroyed, city.
- `thalos-street.jpg` — **Main Street of Thalos.** Main Street of Thalos, in a ruined desert city, with nobody in it. This was once a magnificent street, but now is in total ruin. The street is barren and windswept and the silence is unending. Howls and screams echo through the deserted city.
- `thalos-hall.jpg` — **The City Hall.** The City Hall, in a ruined desert city, with nobody in it. This is the main reception area of Thalos' city hall. The walls have been charred and scored massively and debris is spread from wall to wall. Obviously no one will be seeing you through today.
- `thalos-garden.jpg` — **The Private Gardens.** The Private Gardens, in a ruined desert city, with nobody in it. What a shame that the destruction also touched this once beautiful place. Flowers and trees have been smashed into the ground and lawn benches thrown through walls. A large marble fountain in the center of the courtyard still stands, though, defying any attempts to destroy its beauty.
- `thalos-temple.jpg` — **The Temple of Thalos.** The Temple of Thalos, in a ruined desert city, with nobody in it. A view within one of the most holy places in the realm. This stunning domed temple once housed the city's worshipers en masse. Long benches lie toppled and the altar desecrated. Large chunks of stone have fallen from the roof, sending sunlight streaming in on you.
- `thalos-bath.jpg` — **A Bath House.** A Bath House, in a ruined desert city, with nobody in it. This was once the bath house for the commoners of the city. Hot steamy water still wells up from a hole in the floor, and somebody has cut steps into the side of it, going down. They are dry, and that should not be possible.
- `thalos-market.jpg` — **The Market Place.** The Market Place, in a ruined desert city, with nobody in it. A view in the middle of a large square lined on each side with baskets, carts, and stands of all shapes and sizes. Abandoned, these little shops still contain some of their goods once sold to a demanding public.
- `thalos-tavern.jpg` — **The Tavern of the Sun.** The Tavern of the Sun, in a ruined desert city, with nobody in it. A glorious place in its prime, this tavern now lies in ruin; tables and chairs are broken, bottles and glasses shattered, and a small performance stage crushed. Musical instruments and personal belongings lie under the rubble, but the people they once belonged to are not with them.
- `thalos-alley.jpg` — **Under a Ruined Watchtower.** Under a Ruined Watchtower, in a ruined desert city, with nobody in it. A view at the base of a tall watchtower built to protect the city from invaders. From the looks of things, it did not do a good job.
- `thalos-tower.jpg` — **The Thalos Watchtower.** The Thalos Watchtower, in a ruined desert city, with nobody in it. A view atop one of the city watchtowers. The view is magnificent from here and you can see all the way to the western mountains. Every window faces inward, over the city, and every one is full of eyes.

### the city below

- `drow-entrance.jpg` — **The City Entrance.** The City Entrance, in an underground city of dark elves, with nobody in it. A view at the entrance to a small underground city. Dry steps climb back up through the steam.
- `drow-street.jpg` — **A City Street.** A City Street, in an underground city of dark elves, with nobody in it. A view along a highly ornate street going north to the gate and south into the city.
- `drow-slaves.jpg` — **The Slave Chamber.** The Slave Chamber, in an underground city of dark elves, with nobody in it. The room is in shambles. Straw is strewn all about the room as beds for the unfortunate creatures who have fallen prey to drow imperialism.
- `drow-house.jpg` — **The Third House.** The Third House, in an underground city of dark elves, with nobody in it. A view inside the third house of the city; it is fairly well decorated by drow standards, having a few statues, murals and such.
- `drow-square.jpg` — **The Main Gate of the First House.** The Main Gate of the First House, in an underground city of dark elves, with nobody in it. A view at the entrance to the first house of the city. A large gate, almost as big and elegant as the one at the entrance to the city, stands here.
- `drow-hall.jpg` — **The Weaponsmaster's Chamber.** The Weaponsmaster's Chamber, in an underground city of dark elves, with nobody in it. The floor of this chamber is marked with circles inside circles, and there are no chairs. Every weapon you have ever seen hangs on the walls, and several that you have not.
- `drow-temple-door.jpg` — **The Entrance to the Temple.** The Entrance to the Temple, in an underground city of dark elves, with nobody in it. The temple is the largest building in the city. Even its doors are beyond imagination. Inside of the temple entrance, the walls are made of gold and black metal.
- `drow-hallway.jpg` — **A Long Hallway.** A Long Hallway, in an underground city of dark elves, with nobody in it. A view in a long hallway lined with black metal. The walls are engraved with pictures of elves and spiders. As you look down the hallway you can make out one or two figures moving away from you.
- `drow-mist.jpg` — **The Robing Room.** The Robing Room, in an underground city of dark elves, with nobody in it. Robes hang in rows from the ceiling, and a pale mist stands in the aisles between them.
- `drow-stair.jpg` — **The Grand Stairway.** The Grand Stairway, in an underground city of dark elves, with nobody in it. A view at the bottom of a giant obsidian stairway. The edges are trimmed with gold.
- `drow-chamber.jpg` — **The Main Chamber.** The Main Chamber, in an underground city of dark elves, with nobody in it. This is the side of a large auditorium used for services by the drow priestesses.
- `drow-altar.jpg` — **The Altar.** The Altar, in an underground city of dark elves, with nobody in it. A view in front of a highly and freshly bloodstained altar. Engraved on the top of the altar is a giant spider with a human head. Above you is an enormous illusion of a woman turning into a giant spider and back again.

### Gothic Temple

- `gothic-winter-cell.jpg` — **The Winter Cell.** A bare stone cell furred all over with frost. A boulder of clear ice as big as a cow stands on an altar with a small light inside it, and a long oak casket rimed with ice lies at its foot.
- `gothic-crypt.jpg` — **The Crypt.** A low vaulted crypt running back into darkness, a stone bishop lying on each tomb. Squat iron stoves stand glowing between the tombs, joined by pipes, and a bronze arch opens at the far end.
- `gothic-hatchery.jpg` — **The Hatchery.** A low brick vault full of long rows of copper warming pans, each holding a leathery egg the size of a pumpkin with a small name card. One tray by the door is cold, its eggs split, with a black ribbon laid over them.
- `gothic-sanctum.jpg` — **The Queen's Sanctum.** A round ancient chamber lined with tall mirrors, every one turned to face the wall. In the middle furs and small fires are heaped round a throne built of broken stone saints.

### Keep of Mahn-Tor

- `mahn-tor-2300.jpg` — **The dark woods.** Tall, windless pines close overhead, choking out the pale mountain sky. Behind you, the steep trail drops back out toward the dwarven mountain gate; ahead, the dark track presses south into stagnant, silent woods where a weathered marker leans beside the path.
- `mahn-tor-2301.jpg` — **The dark woods.** A narrow path between huge leafless skeletal trees that meet overhead, a few thin shafts of light falling on the bare forest floor.
- `mahn-tor-2302.jpg` — **The small intersection in the forest.** A small round clearing where three forest paths meet, lit from a gap in the trees. Letters have been scrawled in blood in the dirt at its centre.
- `mahn-tor-2304.jpg` — **In the dense forest.** A small path squeezed between close black trunks under a solid roof of branches, choked with moss and dead needles.
- `mahn-tor-2303.jpg` — **The edge of the forest and hills.** The last trees of a dark wood on one side and open rocky foothills on the other, a path crossing from one to the other.
- `mahn-tor-2305.jpg` — **The dark forest path.** A forest path turned to a wet quagmire, deep footprints filling with water, dark trees on both sides and a swampy track branching off.
- `mahn-tor-2309.jpg` — **The rocky path.** A steep path of loose broken rock climbing out of dark trees toward bare hills, with a slide mark where somebody fell.
- `mahn-tor-2327.jpg` — **The swampy path.** A damp track leading under thick trees into a black swamp, with pale gas hanging over the water.
- `mahn-tor-2306.jpg` — **A turn in the path.** A bend in a forest path: dank ground and reeds ahead, and stony hills beyond the trees to one side.
- `mahn-tor-2308.jpg` — **The rocky path.** A rough stony path winding between low bare rocky hills.
- `mahn-tor-2328.jpg` — **The swampy path.** A soggy swamp path between round pools of quicksand and heaps of rotting plants.
- `mahn-tor-2307.jpg` — **The bloody intersection.** This is a small intersection. You are struck by the carnage here when you enter the clearing. There appears to have been a great battle here. Pieces of beaten armour and broken blades lie all around.
- `mahn-tor-2329.jpg` — **The swampy path.** A treacherous swamp with gas bubbling up and mist over the ground, huge gnarled trees hung with moss closing out the sky.
- `mahn-tor-2310.jpg` — **Up the rocky hillside.** A steep hillside of broken rock and boulders with a faint climbing track picking its way up.
- `mahn-tor-2330.jpg` — **The turn in the swampy path.** A raised bend of firm ground in a swampy path, looking out over a wide dark swamp filled with mist.
- `mahn-tor-2312.jpg` — **Standing on level ground.** A flat shelf of ground at the edge of steep foothills, old bones scattered on it, with a narrow pass cutting down the far side.
- `mahn-tor-2314.jpg` — **Before the huge tree.** A ring of weathered boulders shelters a gnarled, storm-twisted tree at the center of the hollow. Its dry boughs groan in the mountain gusts.
- `mahn-tor-2311.jpg` — **The sparse foothills.** Bare foothills of rock and dry dirt with a few scraggly bushes and weather-beaten trees.
- `mahn-tor-2331.jpg` — **The swampy path.** A path that vanishes under murky knee-deep water and sludge between swamp trees.
- `mahn-tor-2315.jpg` — **Before the dark cave.** You stand directly before a huge dark cave. The rocks and boulders outside the cave are covered with blood stains and all types of broken and shattered bones lie around. An unbearable stench comes from within the cave itself.
- `mahn-tor-2318.jpg` — **The hills overlooking the shoreline.** You stand on a barren section of hills that overlook a rocky shoreline. The stiff ocean wind has blown the rocks smooth here and you have to lean forward a bit to keep your balance. The salty sea air fills your nostrils and you notice signs of life in the rocky crags here.
- `mahn-tor-2313.jpg` — **In the foothills.** Barren foothills of boulders and dead plants under an empty sky.
- `mahn-tor-2335.jpg` — **Lost in the Mist.** Marsh mud with one line of deep bootprints going into a blinding white mist.
- `mahn-tor-2316.jpg` — **Inside the horrid cave.** The stench is overwhelming. You can hardly breathe as you enter the cave. Looking around, you realize that some bizarre and horrible creature uses this cave as a home. Skeletal remains lie all over. Several half-eaten corpses are rotting away slowly in the gloomy darkness. In the back of the cave, you see a large pile of rotting cloth, fur, and plant matter.
- `mahn-tor-2319.jpg` — **The hills above the shoreline.** A bare rocky summit worn smooth by wind, looking down on a rough shore with breaking waves.
- `mahn-tor-2317.jpg` — **The hills overlooking the shore.** A clifftop at the end of the foothills, sea birds nesting in the rocks, with a rocky shore and a wide ocean far below.
- `mahn-tor-2321.jpg` — **The rocky shoreline.** You are on a rocky shore that borders a vast sea. A stiff wind blows here and whistles among the rocks.
- `mahn-tor-2332.jpg` — **Lost in the Mist.** Mountain mist so thick that ground and sky run together, with only a few stones of a path showing.
- `mahn-tor-2333.jpg` — **Lost in the Mist.** A wall of thick mist with the dim shape of one dead tree in it.
- `mahn-tor-2337.jpg` — **Lost in the Mist.** Dense mist lying ankle deep over wet moss, small child-size footprints crossing it.
- `mahn-tor-2320.jpg` — **The Rocky Shore.** You stand on broken shingle at the foot of the hills.
- `mahn-tor-2322.jpg` — **The Rocky Shore.** The hills come down to meet the sea here in a slope of wet grey boulders.
- `mahn-tor-2323.jpg` — **The Edge of the Sea.** You walk along the waterline, and the size of the ocean makes you feel about as tall as a pebble.
- `mahn-tor-2324.jpg` — **The Blood Sea Portal.** A low stone altar stands on the shore with its feet in the sea. Above it hangs a portal of swirling blue light, just wide enough to walk into, and cold air pours out of it from the south. Small letters are cut into the rock at its base.
- `mahn-tor-2325.jpg` — **The Edge of the Sea.** The tide has come up over the rocks here and left them slick with weed. You slip and slide with every step.
- `mahn-tor-2326.jpg` — **Floating in Blue Light.** You hang weightless in blue light, tumbling head over heels until you find which way is up. Two windows float in the blue.
- `mahn-tor-2334.jpg` — **Lost in the Mist.** You peer into the mist and see nothing but more of it. It slides around you and leaves your coat wet, and it swallows every sound you make.
- `mahn-tor-2336.jpg` — **Lost in the Mist.** You have walked for what feels like an hour when the shapes of trees and hills come up out of the grey to the east. The mist is thin on that side and thick on every other.
- `mahn-tor-2338.jpg` — **Lost in the Mist.** The mist turns you round until you would not swear to your own name. A line of footprints crosses the mud in front of you. They are yours.
- `mahn-tor-2339.jpg` — **The Solid Path.** A path of packed earth rises out of the swamp and goes north under the trees. There is light here, and air, and a sky you can see.
- `mahn-tor-2340.jpg` — **A Forested Path.** The path runs north through thick forest, with high bushes crowding both sides. A thin line of smoke rises over the trees ahead, above what looks like a wooden gate.
- `mahn-tor-2341.jpg` — **The Gate of the Ogre Village.** Two huge, crude gates of split logs stand open in front of you. Through them you can see huts, and very large people walking about between the huts. They are ogres.
- `mahn-tor-2342.jpg` — **Among the Crude Huts.** The huts here are whole tree trunks leaned together and roofed with turf. The ogres cut this village out of the heart of the forest and hunt the swamp beside it, and the bones are stacked neatly by size.
- `mahn-tor-2343.jpg` — **Inside the Gates.** You stand just inside the village, among huts and cooking fires.
- `mahn-tor-2344.jpg` — **Among the Crude Huts.** Small huts of wood and thatch lean over the path. Grunts and snarls come out of them, and a smell that makes your eyes water.
- `mahn-tor-2345.jpg` — **The Gathering Place.** The ogres meet in this wide clearing. A mound rises in the middle with a rough throne on top, and the ground in front of it has been worn bare by people kneeling.
- `mahn-tor-2346.jpg` — **The Firepit before the Lodge.** You stand at the edge of a fire pit big enough to roast a horse, and the embers make you sweat. The spits above it are empty, and they are about your length.
- `mahn-tor-2347.jpg` — **The Village Dump.** The smell hits you like a plank. Everything the village did not finish has been thrown here: bones, rotten food, and a number of boots with the owners still partly in them.
- `mahn-tor-2348.jpg` — **The Entry to the Lodge.** Animal pelts and other trophies cover the walls of this entry hall, and a few of the trophies wore armour. A padlocked chest sits on each side of the door.
- `mahn-tor-2349.jpg` — **The Ogre Throne Room.** A huge throne trimmed with skulls sits against the west wall, facing a bloodstained altar on the east. Torch smoke crawls along the ceiling.
- `mahn-tor-2350.jpg` — **The Chieftain's Room.** A hill of furs fills the far corner, and padlocked chests fill most of the rest. The walls are hung with the swords and shields of people who came here before you. For an ogre it is almost elegant.
- `mahn-tor-2353.jpg` — **The Glacier Temple.** You are in a small temple built entirely of ice, its walls frosted as white as milk.
- `mahn-tor-2351.jpg` — **The Frigid Wastelands.** Snow and wind come at you from every side at once, and your breath freezes on your collar.
- `mahn-tor-2352.jpg` — **The Frigid Wastelands.** Something has ploughed a trench through the snow here, wider than a cart and perfectly round. The edges have already begun to freeze.
- `mahn-tor-2354.jpg` — **The Frigid Wastelands.** A ring of hides and ribs marks an old camp, with the snow drifted over everything but the tent poles. Someone still keeps the fire pit clear.
- `mahn-tor-2355.jpg` — **The Frigid Wastelands.** The snow blows flat across the ground here, and you cannot see your own feet. The waste goes on in every direction.
- `mahn-tor-2356.jpg` — **The Frigid Wastelands.** Blue ice shows through the snow, smooth as glass, and there is a shadow a long way down inside it. The shadow is not always in the same place.
- `mahn-tor-2357.jpg` — **The Frigid Wastelands.** Tall drifts have frozen into waves, and tufts of white hair are caught on their edges. The wind has cut the hollows into something like caves.
- `mahn-tor-2358.jpg` — **The Frigid Wastelands.** The wind eases for a moment, and you see a dark line to the south that might be a cliff. Then the snow closes over it again.
- `mahn-tor-2359.jpg` — **The Frigid Wastelands.** A line of cairns crosses the snow, each one topped with a horned skull.
- `mahn-tor-2360.jpg` — **The Edge of the Frigid Wastes.** The snow falls lightly here, in the shelter of a steep black cliff.
- `mahn-tor-2361.jpg` — **On the Cliffside.** You cling to the side of the cliff and make the mistake of looking down. The pegs climb on above you into cloud.
- `mahn-tor-2362.jpg` — **Before the Gates of Mahn-Tor.** You stand at the top of the cliff before a pair of enormous gates cut almost entirely out of ice. Through them you can make out the lights of a city, and a keep standing over it.
- `mahn-tor-2364.jpg` — **Inside the Gates of Mahn-Tor.** You stand just inside a city cut from the rock of the mountain. Sheet ice covers everything but the most trodden paths, and the doorways are all nine feet high.
- `mahn-tor-2363.jpg` — **The City Streets of Mahn-Tor.** Shops and homes stand shoulder to shoulder under the snow, with their doors shut and their windows lit. A curtain moves as you go by.
- `mahn-tor-2365.jpg` — **The City Streets of Mahn-Tor.** The cobbles here are glazed with ice, and the locals have scattered ash where they mean to walk. Window light throws long horned shadows over the street.
- `mahn-tor-2366.jpg` — **The City Streets of Mahn-Tor.** Warm light and the noise of a crowd spill out of a tavern to the south. The sign over its door shows a horn, broken off short.
- `mahn-tor-2367.jpg` — **The Square of Mahn-Tor.** A great fountain stands in the middle of the main square, frozen in the act, with its water hanging in arcs of clear ice.
- `mahn-tor-2368.jpg` — **The Streets of Mahn-Tor.** Snow drifts against the house fronts, and the wind comes down the street as if it lived here.
- `mahn-tor-2369.jpg` — **The Inn of the Broken Horn.** You come into the warm. Fireplaces roar at both ends of a long room full of small tables, and at the tables sit minotaurs of every size. They stop talking, look you over, and start again.
- `mahn-tor-2370.jpg` — **The Mahn-Tor Equipment Shop.** Racks of arms and harness fill this shop, most of it made for people a good deal wider than you. The smaller racks are at the front and are dusted more often. A big desk stands at the back between two fires.
- `mahn-tor-2371.jpg` — **The Mahn-Tor General Store.** This was a shop once. Old shelves line the walls with nothing on them, and snow has blown in across the stone floor.
- `mahn-tor-2375.jpg` — **The Road to the Keep of Mahn-Tor.** The road climbs steeply east, cut into steps for hooves. A huge keep stands at the top of it, half building and half mountain.
- `mahn-tor-2377.jpg` — **Before the Keep of Mahn-Tor.** You stand before a keep carved into the side of the mountain.
- `mahn-tor-2376.jpg` — **The North Guard House.** A huge fire keeps this guard house warm, and thick rugs and curtains keep the draught out. A card game has been left on the table halfway through a hand. Somebody was winning.
- `mahn-tor-2378.jpg` — **The South Guard House.** Deep rugs cover the floor of this warm little guard house, and the beds along the wall look better than yours at home. Outside, the wind roars at the shutters.
- `mahn-tor-2379.jpg` — **The Entry to the Keep of Mahn-Tor.** Stone pillars rise from the floor to a vaulted ceiling so high that the torchlight gives up on the way. The work looks dwarven, and older than the people who live here.
- `mahn-tor-2380.jpg` — **The Hall.** Tapestries cover the walls of this long hall, and statues stand in rows between them. No two are by the same hand, and several were clearly taken from somewhere else.
- `mahn-tor-2381.jpg` — **The Grand Hall.** The main hall of the keep is a lake of polished marble, shining in the light of the torches.
- `mahn-tor-2382.jpg` — **The Great Hall.** Pillars as thick as houses hold up the roof of the great hall. Your footsteps come back to you from a long way off.
- `mahn-tor-2383.jpg` — **Before the Throne.** The throne of Mahn-Tor fills the whole east wall, gold from the floor to the rafters. Nobody could sit in it and reach the armrests. It is there to be looked at, which is a good way to stop people looking at anything else.
- `mahn-tor-2384.jpg` — **The Great Hall.** Torches as long as spears burn along the walls, and the marble throws their light back up at you.
- `mahn-tor-2385.jpg` — **The Secret Hallway.** A short, torchlit passage runs from the back of a golden panel in the west to a heavy stone door in the east. The floor is worn in two lines, where guards have stood for a very long time.
- `mahn-tor-2386.jpg` — **The Entry to the Royal Chambers.** Your boots sink into a deep rug. Candles burn overhead, and a huge fire warms the room.
- `mahn-tor-2393.jpg` — **The Chamber of Furs.** Heaped furs and low couches fill this dim, warm room, where the lord of the keep receives the few people he likes. Music plays quietly from somewhere you cannot find.
- `mahn-tor-2395.jpg` — **The Living Room.** The furniture here is stone, carved and gilded, with cushions on it. Furs and tapestries soften the walls, and every candle is the same height as the next.
- `mahn-tor-2396.jpg` — **The Master Bedroom.** A bed the size of a barge fills the middle of this room, under a hill of furs. Candles stand on everything, and a great fire burns in the hearth. An axe rack is bolted to the wall, and it is empty.
- `mahn-tor-2387.jpg` — **The Guard Post.** The hall narrows here into a guard post with a stone counter and slits for crossbows. It would be easy to hold, so something behind it must be worth holding.
- `mahn-tor-2388.jpg` — **The Guarded Hall: Red and Yellow.** A quiet, torchlit hall has been cut out of solid stone.
- `mahn-tor-2389.jpg` — **The Guarded Hall: Black and Maroon.** The hall goes on, quiet and torchlit.
- `mahn-tor-2392.jpg` — **The Guarded Hall: White and Green.** The walls of the hall are wet here, and the torches spit.
- `mahn-tor-2397.jpg` — **The Guarded Hall: Brown and Grey.** The hall comes to an end at a blank stone wall.
- `mahn-tor-2372.jpg` — **Gorak's Training Room.** Weapons of every kind hang on these walls, between the cuts and dents they have made in them. Old targets and the stuffing of practice dummies litter the floor.
- `mahn-tor-2373.jpg` — **Darkoth's Dark Study.** This room reeks of blood. Signs you would rather not read have been painted on the floor around a small altar, and the altar is wet.
- `mahn-tor-2374.jpg` — **Tyrgoth's Inner Sanctum.** Everything here is white: the furniture, the hangings, and the rows of small idols to every god who ever did anybody any good. It is very peaceful.
- `mahn-tor-2399.jpg` — **Belrak's Green Room.** Somebody has brought a forest indoors. The furniture is green, the rugs are moss, and the air smells of pine. Arrow marks score the far wall in a very tight group.
- `mahn-tor-2390.jpg` — **Sumaron's Sanctum.** A small altar stands here among the relics of a dozen religions, all labelled in a neat hand. This is the room of someone who believes in doing the reading.
- `mahn-tor-2391.jpg` — **Amyrok's Arcane Study.** Shelves of jars climb the walls, and a pentagram takes up the whole of the floor. The air is thick with smoke and incense. One jar is knocking on its own lid.
- `mahn-tor-2394.jpg` — **Nasturn's Humble Abode.** Trees and flowers grow here in great stone pots, in a room with no window, on the coldest mountain in the world. They are all in bloom.
- `mahn-tor-2398.jpg` — **Dorgar's Dismal Domicile.** Odds and ends are heaped to the ceiling: spoons, saddles, one oar, a great many purses. It looks as though nothing that came into this room has ever left it.

### Tower of the Sorcerer

- `sorcerer-tower-base.jpg` — **Base of the Tower.** Inside the base of the obsidian spire, the black walls slickly catch the light and hum with distant spellcraft from the upper floors. Outside, the pale cloud plateau of Redferne’s manor drifts beside the spire.
- `sorcerer-tower-black.jpg` — **Black Tower.** A small dark round store room of black stone, its far wall shelved to the roof with jars, bundles of herbs and bones.
- `sorcerer-tower-candle.jpg` — **Candle Room.** Hundreds of tallow and beeswax candles of every colour and height crowd the ledges and floor, dripping thick rivulets of wax across the dark stone.
- `sorcerer-tower-scroll.jpg` — **Scroll Room.** Dry cedar racks line this quiet chamber, stacked with bound parchment scrolls and sealed tubes of the sorcerer’s notes.
- `sorcerer-tower-potion.jpg` — **Potion Store Room.** Long slate benches and dusty shelves hold rows of glass phials, alembics, and stoppered bottles smelling faintly of bitter herbs.
- `sorcerer-tower-spell.jpg` — **Spell Room.** Blackened scorch marks and cracked flagstones scar this testing chamber where fierce spells were loosed against the walls.
- `sorcerer-tower-magical.jpg` — **Magical Item Storeroom.** Empty iron-bound plinths line this vaulted storeroom, stripped bare to feed whatever working crackles at the crown of the spire.
- `sorcerer-tower-wraith.jpg` — **Wraith Room.** A cold bare cell of black stone with empty iron collars and chains bolted to the wall, and frost on the floor in the shape of a figure.
- `sorcerer-tower-levitation.jpg` — **Levitation Room.** The bottom of a tall bare black stone shaft, looking up at a small lit opening in the ceiling. Dust and a loose page float upward in the middle of it.
- `sorcerer-tower-ante.jpg` — **Sorcerer's Ante-room.** A small ante-room of dark flagstones with sparks jumping between two iron posts that flank a heavy door.
- `sorcerer-tower-sorcerer.jpg` — **Sorcerer's Room.** You are in a very large and exceedingly magical room, devoted to the pursuit of magic in all its form. Flames dance over the walls to light the scene, although they are merely for effect as a permanent fire fountain erupts from the center of the room. Gargoyles wink at you from the walls and objects move quietly in complex patterns, getting on with the jobs they have been given.
- `sorcerer-tower-ledge.jpg` — **The Window Ledge.** A narrow stone window ledge high on the outside of a black tower, an open window beside it and a tiny courtyard far below.
- `sorcerer-tower-treasure.jpg` — **Treasure Chamber.** A vaulted strongroom of fitted black stone, stacked with locked coffers, silver vessels, and arcane curiosities hoarded by the sorcerer.

### Redferne's Residence

- `redfernes-residence-7900.jpg` — **Outside Redferne's residence.** A dense, sunlit cloud forms a firm plateau high above the northern hills. Through breaks in the mist below, you can make out the mine ridge and the distant roofs of Midgaard, while the massive iron chain drops back down and out to the hillside path. Directly north stands the wrought-iron gate of Redferne’s manor, and to the east a narrow stair of black glass climbs from the cloud to a tall obsidian spire.
- `redfernes-residence-7901.jpg` — **The Southern end of the hall.** One end of a vast dim hall in a grand house, a large framed portrait on the wall and a tall oak door at the end.
- `redfernes-residence-7918.jpg` — **The Mighty Chain of Naris.** A gigantic iron chain, each link bigger than a person, rising from the hills far below into gathering clouds.
- `redfernes-residence-7904.jpg` — **The Northern end of the hall.** The far end of a huge hall, in the shadow beneath a grand wooden staircase, with doors to either side.
- `redfernes-residence-7910.jpg` — **The Treasure room.** A dark windowless strongroom, heaps of coins and gilt cups dimly catching light from the open door.
- `redfernes-residence-7902.jpg` — **Redferne's Library.** This is truly a magnificent place! Books and scrolls lie together on every shelf. A large globe, with the map of the world upon it, stands in the dimly lit far corner of the room. Two large and comfortable leather arm-chairs adorn the center of the library together with a huge oak desk.
- `redfernes-residence-7909.jpg` — **On the stairs.** The middle of a grand wooden staircase with carved banisters, climbing out of sight both ways.
- `redfernes-residence-7906.jpg` — **The Kitchen of Naris.** A large old kitchen with a cold hearth, hanging copper pans and a long table of half-eaten meat and bread with crumbs trailing off the edge.
- `redfernes-residence-7913.jpg` — **The Monster Pen.** Deep claw-gouges score the thick stone walls and iron bars of this heavy pen, as though something large and fierce once paced here in the dark.
- `redfernes-residence-7905.jpg` — **The Sitting room of Naris.** You are standing in the middle of a really comfortable place. The walls are decorated with paintings of smiling Kings and Queens. The most attractive picture is one of a Prince in shiny armour. By one of the walls there is an old arm-chair.
- `redfernes-residence-7911.jpg` — **Redferne's Bedroom.** A broad, quiet bedchamber warmed by a stone hearth burning steadily along the far wall. A vast four-poster bed draped in dark velvet dominates the center of the room.
- `redfernes-residence-7907.jpg` — **The Larder.** Shelves and stone bins sag under sacks of grain, cured hams, and stacked provisions, while bold rats rustle through the shadows.
- `redfernes-residence-7908.jpg` — **The Cold Cellar.** A chill, frost-rimmed cellar stacked floor to ceiling with casks of ale, dark wine bottles, and pitchers of cold spring water.
- `redfernes-residence-7912.jpg` — **The Balcony of Redferne's Residence.** A stone balcony on a mansion that stands on a cloud, looking down on a whole country of valleys, rivers and tiny towns.

### Elemental Canyon

- `elemental-canyon-9201.jpg` — **A Mountain Path.** A steep gravel path climbs the scree in switchbacks, up from the orc barrier. Loose pebbles clatter into the ravine at every step, and the air smells of scorched rock.
- `elemental-canyon-9202.jpg` — **The Winding Ledge.** Narrow, wind-scraped shelf hugs the sheer cliffside above a dizzying drop into the basin. Thin air carries a sharp tang of sulfur mingled with biting frost, coating the pale rock with treacherous dusting.
- `elemental-canyon-9203.jpg` — **The Mountainside Tombs.** Old stone burial cairns on a mountainside under the peak, dry bones showing between the stones, with a stack of crates and a brass scale set up among them as a stall.
- `elemental-canyon-9204.jpg` — **Blind Cyclops Curve.** The ascending track bends sharply around a looming overhang of crumbly shale, choking the path down to a single file. Heavy, guttural breathing echoes off the close canyon walls as iron-studded timber scrapes the grit.
- `elemental-canyon-9205.jpg` — **The Vista.** A sweeping stone precipice opens up an unobstructed panorama of the vast canyon basin sprawling beneath churning multicolored vapor clouds.
- `elemental-canyon-9206.jpg` — **The Overlook.** Carved deep into granite bedrock, this sheltered wind-break holds a glowing surveyor's iron brazier that radiates restorative warmth. The howling winds of the canyon soften here to a gentle whisper, providing total safety from roaming beasts.
- `elemental-canyon-9207.jpg` — **The Entrance to Elemental Canyon.** Immense sandstone pillars flank the descending mouth where the mountain trail spills onto the canyon basin floor. The air thickens noticeably, vibrating with competing currents of dry desert heat and bitter frost.
- `elemental-canyon-9209.jpg` — **The Elemental Gateway.** A grand four-way junction marked by fractured stone archways worn smooth by relentless cross-winds. Churned colored dust marks intersecting trails leading into the elemental quarters of the basin.
- `elemental-canyon-9208.jpg` — **The Basalt Threshold.** Dark basalt flagging underfoot bears spiderweb fissures glowing with subterranean magma heat. The air smells sharply of brimstone, shimmering in thermal waves that blur the western horizon.
- `elemental-canyon-9210.jpg` — **The Lodestone Verge.** Dark, iron-flecked sands crunch underfoot, pulling with a subtle magnetic drag on metal buckles and greaves.
- `elemental-canyon-9211.jpg` — **The Slag-Glass Flats.** Vitrified obsidian stone mirrors the crimson haze hanging above the western fire fissure. Heat ripples warp the air into dizzying waves that crackle with dry, superheated static.
- `elemental-canyon-9212.jpg` — **The Resonant Crossroads.** Central flags meet at the basin's true geometric heart, scored with four intersecting leyline grooves that pulse with subtle light. A rhythmic, low-frequency hum vibrates steadily through the soles of delvers' boots.
- `elemental-canyon-9213.jpg` — **The Brine-Mist Crossing.** Dense, acrid mist drifts inland from the frothing riverbank to the east, coating nearby boulders in a chalky mineral glaze. The sharp, alkaline sting of chemical vapor prickles the eyes and throat.
- `elemental-canyon-9214.jpg` — **The Cinder-Ash Basin.** Thick gray ash drifts down like quiet snow from the gaping western rock cleft, burying boot tracks within seconds. Pockets of smoldering embers burst with sudden pops under pressure, releasing scorching drafts of smoke.
- `elemental-canyon-9215.jpg` — **The Quartz Wind-Corridor.** Lofty natural columns of fluted quartz sing with haunting harmonics as brisk canyon gusts roar between them. Prismatic sunbeams scatter blinding light across polished stone flags.
- `elemental-canyon-9216.jpg` — **The Frost-Rime Hollow.** Frigid subterranean updrafts encrust the shaded limestone canyon hollow in brittle white rime. Every intake of breath burns the chest like shattered glass amidst the muffled quiet.
- `elemental-canyon-9217.jpg` — **The Scorched Escalade.** Gigantic slabs of charred sandstone form massive, uneven terrace steps ascending steeply toward the western rim of the high mesa. Hot updrafts buffet climbers as they rise out of the canyon basin floor.
- `elemental-canyon-9218.jpg` — **The Rainbow Cult Camp.** Tattered silken tents dyed in four clashing elemental hues cluster around a cracked stone platform. Smoldering braziers release resinous incense while robed cultists watch approach routes with drawn daggers.
- `elemental-canyon-9219.jpg` — **The Wind-Carved Narrows.** A deeply furrowed gorge narrows between curving walls of wind-polished sandstone that funnel screeching gusts.
- `elemental-canyon-9237.jpg` — **The Cinder Approach.** Molten slag churns in open rock troughs that run alongside a narrow, blistered stone catwalk. Choking plumes of sulfurous gas billow out of jagged vents, scorching leather gear with every step.
- `elemental-canyon-9238.jpg` — **The Blue Flame's Crucible.** A crucible chamber of blackened rock: a round pit of tall blue-white flame in the middle with a metal-banded stone pylon rising out of it, molten slag in troughs along the walls.
- `elemental-canyon-9228.jpg` — **By the Brine River.** Foaming, mineral-heavy acid-brine rushes violently over slick limestone boulders, splashing corrosive yellow droplets against the bank. The biting stench of vinegar and salt fills the humid corridor.
- `elemental-canyon-9229.jpg` — **In the Ford.** Waist-deep icy brine tears at delvers' footing as they wade across the slippery limestone ford. Caustic currents hiss against armor joints while floating mineral cakes scrape past legs.
- `elemental-canyon-9230.jpg` — **The Elemental Bay.** A subterranean limestone basin holds a swirling emerald pool of concentrated mineral acid and glacial brine. Anchored in the depths, a massive Water Leyline Pylon radiates pulsing azure energy across the churning surface.
- `elemental-canyon-9220.jpg` — **The Dark Cave.** Damp, pitch-black rock walls press in closely, dripping with cold, iron-saturated water. Magnetic stones pull persistently at weapons and shield bosses with an unsettling unseen drag.
- `elemental-canyon-9221.jpg` — **The Lodestone Junction.** A yawning split cavern whose mineral veins hum with palpable electrical tension that raises the hair on delvers' necks. Loose iron filings dance in swirling eddies across the slick stone floor.
- `elemental-canyon-9223.jpg` — **The Dust-Choked Cavern.** A low side cavern is choked with sandstone powder that billows up at every step. Abandoned pickaxes and broken props lie half buried in the grit. The way north is the one the miners used, and they seem to have had no time for the darker ones, south and east.
- `elemental-canyon-9222.jpg` — **The Magneto's Vault.** Monolithic lodestone pillars surround an enormous stone chamber vibrating with a deep, low electrical thrum that rumbles in delvers' teeth. At the center rises a monolithic Earth Leyline Pylon bound in magnetic iron bands.
- `elemental-canyon-9253.jpg` — **Mesa West.** High, wind-scoured limestone ridge exposed to screaming gales that threaten to sweep delvers over the precipice. Ozone crackles sharply in the air while charred dragon claw gouges score the northern bedrock.
- `elemental-canyon-9254.jpg` — **Mesa East.** An isolated limestone spire juts high into roaring cloud banks, crackling violently with blue atmospheric static.
- `elemental-canyon-9255.jpg` — **The Dragon's Caldera.** A colossal crater of glassy black rock on a mountain top. Four glowing troughs run in from its edges and meet in the middle over cracked bedrock, scored with huge claw marks.
- `elemental-canyon-9224.jpg` — **The Root of the Mountain.** The cave floor drops here, a little at a time, until you notice that your ears have popped. The walls are packed with stones that look like sleeping faces.
- `elemental-canyon-9225.jpg` — **The Darkest Caves.** Your light does not seem to work properly here.
- `elemental-canyon-9226.jpg` — **Before the Earth Chamber.** The dark thins out enough to show a tall opening to the east, with no door in it. Nothing has ever been carried in or out of there, to judge by the dust.
- `elemental-canyon-9227.jpg` — **The Earth Chamber.** The chamber is as round as the inside of an egg, and no tool ever touched it. After a moment you see that the heap is sitting on a throne, and that the throne is also the heap.
- `elemental-canyon-9231.jpg` — **Walking on the Bay.** You can see the bottom of the bay, thirty feet down, as clearly as the floor of a room. Then it comes to you that you are standing on the water.
- `elemental-canyon-9232.jpg` — **The Cold Corner of the Bay.** Plates of ice float on the water here, and creak as they rub together. The walking is no harder than it was, only colder, and your reflection is a step behind you.
- `elemental-canyon-9233.jpg` — **The Green Shallows.** The water is green here, and so clear that you flinch from the rocks under it. Fish hang in the air below your feet and take no interest in you.
- `elemental-canyon-9234.jpg` — **The Middle of the Bay.** You stand in the middle of the bay, with nothing under you but light. Far below, a ring of white stones has been laid out on the sand.
- `elemental-canyon-9235.jpg` — **Above the White Stones.** The ring of white stones lies straight below you, and the water over it turns slowly.
- `elemental-canyon-9236.jpg` — **The Water Chamber.** This hall stands on the floor of the bay, with walls of clear water that nothing holds up. You can breathe, which is a relief, and you are quite dry, which is a surprise. Fish look in at you through the walls, as people do at a window.
- `elemental-canyon-9242.jpg` — **The Burning Gardens.** Everything in this garden is on fire, and nothing in it is burning down. The hedges burn, the roses burn, and the air burns a little at the edges.
- `elemental-canyon-9245.jpg` — **The Fire Chamber.** A throne of blue flame stands at the end of this chamber, as high as a house. They all stop when you come in.
- `elemental-canyon-9246.jpg` — **The Electric Path.** The path glows and hums underfoot, and it is surprisingly kind to tired feet.
- `elemental-canyon-9247.jpg` — **The West Playground.** Sparks chase each other round this hollow, and it takes you a moment to see that there are rules. One of them is always it.
- `elemental-canyon-9248.jpg` — **The South Playground.** A low bowl of blue glass has been worn smooth here by things that slide. It all seems carefree enough, and yet you keep looking over your shoulder.
- `elemental-canyon-9249.jpg` — **The North Playground.** Somebody has piled up glass balls here, and knocked them down, and piled them up again. The tooth marks on them are the size of your hand.
- `elemental-canyon-9250.jpg` — **The East Playground.** The sparks keep away from this corner, and the glass underfoot is cracked in long forks. The game does not come here.
- `elemental-canyon-9251.jpg` — **The Lightning Causeway.** Steps have been cut up the side of a hill here, and the hill is flashing. Each flash shows you the steps a little nearer than you thought they were.
- `elemental-canyon-9252.jpg` — **The Lightning Chamber.** A board of copper levers covers one wall, and a wide window looks out over the whole canyon. Somebody sits here and decides where it is going to strike. One of the levers is worn much more than the others, and the label on it says JUST FOR FUN.
- `elemental-canyon-9256.jpg` — **Floating over the Mesa.** The ground is a hundred feet below you, and you are not standing on anything. The wind says in your ear that this is perfectly all right. It has a pleasant voice, and you decide not to think about it.
- `elemental-canyon-9257.jpg` — **Floating over the Caldera.** Straight down below your boots is the dragon's crater, small and round and glowing like the end of a pipe. It is best seen from here.
- `elemental-canyon-9258.jpg` — **The Door in the Sky.** A tall stone doorway hangs here in the empty air, with the sky on both sides of it. It casts a shadow on a cloud.
- `elemental-canyon-9259.jpg` — **The Windy Tunnel.** The wind in this tunnel comes at you as if somebody were pushing it. You have to lean on it to get along. Everything loose was blown out of here long ago, and you are the next loosest thing.
- `elemental-canyon-9260.jpg` — **The Air Chamber.** Little whirlwinds dance across the floor of this high white room, and bow to each other, and part. At the back stands a huge throne made of turning cloud. You can see weather going on inside it.

### Blizzard Pass

- `blizzard-pass-pass.jpg` — **Blizzard Pass.** The snowline on a mountain road, brown plains behind and deep snow ahead, with a window cut in the cliff beside the road and frozen crags above.
- `blizzard-pass-blizzard.jpg` — **The Blizzard.** A blinding whiteout of driving snow, with one leaning marker post just visible.
- `blizzard-pass-gate.jpg` — **The Gate of Sorcerers.** Two ancient pillars stand alone in the storm with nothing on either side of them. Between them hangs a lattice of ice, fine as lace, and no wind has broken it. The snow does not fall within an arm's length of the gate.
- `blizzard-pass-crevasse.jpg` — **The Crevasse.** The snow simply stops, and so does the ground. A blue-black crack drops away at your feet, deeper than the light goes. The wind swirls back over the edge and pushes at you from every side.
- `blizzard-pass-bottom.jpg` — **The Crevasse Bottom.** Walls of blue ice rise on both sides to a thin line of sky. The snow on the floor is packed hard, as if by feet. To the east the ice gives way to cut stone, the corner of something very old that the glacier has not managed to crush.
- `blizzard-pass-elemental.jpg` — **The Elemental Temple.** An ancient square temple under a glacier, ice for a roof. Four big stone reliefs on the walls show a flame, a wave, a mountain and a whirlwind.
- `blizzard-pass-pass2.jpg` — **The Pass.** The trail narrows and climbs, with the rock on one side and white air on the other. It passes the mouth of a cave half filled with drifted snow. Something has been going in and out, and the prints are longer than your forearm.
- `blizzard-pass-n-pass.jpg` — **The Narrow Pass.** The pass squeezes between two chimneys of frosted rock and goes up in tight switchbacks. The wind comes through in gusts that could take you off your feet. You learn to wait for one to end and climb before the next.
- `blizzard-pass-pass3.jpg` — **The Pass Fork.** A fork in a snowy mountain pass, one way climbing to a ridge and the other dropping out of sight, snow blowing across both.
- `blizzard-pass-ravine.jpg` — **The Ravine.** The walls of the ravine cut off the wind as if someone had shut a door. In the quiet, small hardy plants grow out of the rock, and wintergreen shows dark against the snow. A little temple stands at the eastern end.
- `blizzard-pass-snow-temple.jpg` — **The Snow Temple.** A small open temple of snow-covered stone on a mountainside, a surveyor’s pack and ice pick propped by a pillar, and a smooth ice chute dropping away at the back.
- `blizzard-pass-s-pass.jpg` — **The Southern Pass.** The path is a ledge here, with a sheer drop beside it. Bitter cold comes down from the heights, and then, between one breath and the next, a wave of warm air comes up from below. The snow at the edge has begun to drip.
- `blizzard-pass-e-pass.jpg` — **The End of the Pass.** The end of a high snowy pass where the snow thins to wet grass, with a green valley of oaks opening out below.
- `blizzard-pass-valley.jpg` — **The Valley.** A broad meadow lies between oaks and pines, as warm as early summer.
- `blizzard-pass-bridge.jpg` — **The Humpbacked Bridge.** Arched masonry spanning a brisk mountain stream fed by melting rime. The ice chute from the Snow Temple terminates into the embankment here.
- `blizzard-pass-stream.jpg` — **The Stream Bank.** Silt and gravel slope down to the stream beside the footings of the bridge. Warm water and cold run side by side here without mixing, and the surface bends where they meet, so that the stones beneath seem to move.
- `blizzard-pass-woods.jpg` — **In the Woods.** The leaves are amber and the ground is thick with them. It might be any autumn wood, but for the frost: it clings to the north side of every oak, hard as glass, in air that is quite warm.
- `blizzard-pass-waterfall.jpg` — **The Waterfall.** A waterfall drops out of the mist into a basin of rock. Then it meets the pool, which is warm, and melts again. The noise is like glass breaking, for ever.
- `blizzard-pass-r-land.jpg` — **Rough Land.** Someone once quarried here and left in a hurry. The scaffolding still stands against the broken mounds of stone, and a coffer lies among the tools. An old marker names a village that is not on any map you have seen.
- `blizzard-pass-grassy.jpg` — **A Grassy Clearing.** A spring rises quietly in the middle of the clearing and keeps the grass green and tall all round it. The air is mild, and the only sound is water. It takes you a moment to notice how strange that feels.
- `blizzard-pass-shady.jpg` — **A Shady Clearing.** Ancient holly closes round a small grove under the overhang of the ridge. Somebody has hung a garland here and laid a scimitar beneath it, with care. It is a grave, or a promise.
- `blizzard-pass-woods2.jpg` — **Deep in the Holly Woods.** The trees creak and whisper in the wind, and there is no path at all. Holly bars the way on three sides, as dense as a wall and a good deal sharper.
- `blizzard-pass-woods3.jpg` — **In the Tall Woods.** Huge old trunks stand well apart here, with birds flitting between them and quarrelling about it.
- `blizzard-pass-store.jpg` — **The Woodside Store.** Grain, herbs, dried fruit and a good many things of no known use fill the shelves of this little store. A bell on the door goes on ringing after it should have stopped.
- `blizzard-pass-training.jpg` — **The Training Center.** The floor in front of the counter has been worn smooth by the boots of learners. Leather books with tired covers line the high shelves.
- `blizzard-pass-practice.jpg` — **The Practice Hall.** Chalk circles cover the boards of this long, bare hall. A straw man stands in the biggest of them, with a patch on every place that matters.

### Under Blizzard Pass

- `blizzard-halls-window.jpg` — **The Cliff Window.** You cling to a cliff beside a window cut in the living rock. Far below, the pass sways back and forth, or else you do.
- `blizzard-halls-treravine.jpg` — **The Treacherous Ravine.** You crawl along a ravine barely wider than your shoulders, with ice on both sides of it.
- `blizzard-halls-pasture.jpg` — **The Hidden Pasture.** A small field lies shut in by cliffs, its thick grass dusted with snow. Nothing has grazed here for years, and yet the grass is short.
- `blizzard-halls-hut.jpg` — **The Hermit's Hut.** The hut is one damp room, and most of it is rubbish. Some of the rubbish was once part of something living, and some of it you cannot name.
- `blizzard-halls-chamber.jpg` — **The Stonewalled Chamber.** Grey light falls through a broken window into a small stone room. Snow has blown in and lies in a neat line along the floor.
- `blizzard-halls-gloomy.jpg` — **The Gloomy Room.** The window next door lights one wall of this room and leaves you to guess at the rest. Somebody camped here, packed in a hurry and did not pack everything.
- `blizzard-halls-passage.jpg` — **The Dark Passage.** A dark passage meets another here in the shape of a T. The dust on the floor is thick and smooth, and the only footprints in it are yours.
- `blizzard-halls-stonewalled.jpg` — **The Stonewalled Passage.** The passage runs wide and straight through the mountain, wall after wall of fitted stone.
- `blizzard-halls-robing.jpg` — **The Robing Room.** Rows of pegs line the walls of this narrow room, and nearly all of them are empty. The benches are dusty, but the floor in front of them is worn to a shine.
- `blizzard-halls-dark.jpg` — **The Dark Room.** This is a large, dark, empty room, and it makes your footsteps sound like somebody else's.
- `blizzard-halls-corridor.jpg` — **The Short Corridor.** A few paces of corridor join a dark room in the east to a great hall in the west. Somebody has swept in here, and recently.
- `blizzard-halls-storage.jpg` — **The Store Room.** This was a store room once, and it is a dirty one now. The shelves hold nothing but rings where the jars stood. A cake of soap sits on the sill, unused, which explains a good deal.
- `blizzard-halls-pentacle.jpg` — **The Pentacle Hall.** Pillars as thick as oaks hold a mountain off your head. Stone gargoyles lean out from every one of them, and every one of them is looking at the middle of the floor. A great pattern is cut there, and it is the only thing in the hall without dust on it.
- `blizzard-halls-crypt.jpg` — **The Crypt.** Dark drapes hang between the pillars of a crypt that smells of old meat. The air is cold and does not move.
- `blizzard-halls-entrance.jpg` — **The Library Entrance.** Two high arches face each other across this small chamber, north and south. The floor between them is worn, except for two patches the size and shape of very large feet.
- `blizzard-halls-library.jpg` — **The Library.** Hundreds of bookcases stand here in rows, and not one of them holds a book. They are eaten through like old cheese. Dust lies on the shelves in the shape of everything that was there.
- `blizzard-halls-large-cavern.jpg` — **The Large Cavern.** Stalagmites have grown up almost to the roof of this cavern, and some have met what was growing down. A low stone wall rings a well in the middle of the floor.
- `blizzard-halls-well.jpg` — **The Dried-Up Well.** You stand at the bottom of a narrow well with dry stones under your feet. The walls are rough enough to climb, so getting out should be only a little harder than falling in.
- `blizzard-halls-secret-chamber.jpg` — **The Secret Chamber.** A low, musty room is hidden down here behind the wall of the well. Somebody went to great trouble to have a place to put things. They do not seem to have come back for them.
- `blizzard-halls-pillared.jpg` — **The Pillared Hall.** The shields of forgotten heroes hang on every pillar of this enormous hall. Some have crests, some have names, and most have holes.
- `blizzard-halls-rune-cave.jpg` — **The Cave of Runes.** Deep, angular runes are cut into every wall of this rough cave, from the floor to higher than you can reach. They are nothing you can read. Whoever cut them pressed harder toward the end.
- `blizzard-halls-lava-cavern.jpg` — **The Lava Cavern.** The walls of this huge cavern pulse red with light from below. A slow river of lava slides west along the southern side, and now and then it bursts with a noise like a door being kicked in.
- `blizzard-halls-lava-path.jpg` — **The Lava Path.** The path runs much too close to the lava for comfort. The heat comes at you in blows, and the haze hides where the path goes next.
- `blizzard-halls-lava-bank.jpg` — **The End of the Lava Path.** The path ends here at a wall of cooled black rock. The lava is further off, but the red glow still reaches you, and so does the heat. Pieces of rock glass lie about, each with a small red light in it.
- `blizzard-halls-secret.jpg` — **The Low Secret Passage.** You have to stoop in this low passage, and it smells of candles.
- `blizzard-halls-ruined.jpg` — **The Ruined Temple Hall.** Enormous pillars hold up the roof of a dark temple, and their shadows do not quite keep still. The altar in the middle has been broken across, with great care, by somebody who knew where to hit it. It sits on a flat platform, a little crooked.
- `blizzard-halls-under-ruined.jpg` — **Under the Ruined Temple.** The air under the temple has not been breathed for several centuries, and you can tell.
- `blizzard-halls-catacomb-south.jpg` — **The South Catacombs.** Shelves of bones line the walls, packed as tightly as firewood. Dark openings lead off in every direction, and all but two of them end in more bones.
- `blizzard-halls-catacomb-cross.jpg` — **The Catacombs.** Passages cross here between walls made wholly of skulls. Every one of them faces the crossing, so that you feel you have interrupted a meeting.
- `blizzard-halls-catacomb-end.jpg` — **A Dead End in the Catacombs.** The catacombs stop here at an empty shelf. It is swept clean, and it is about your length.
- `blizzard-halls-priests.jpg` — **The Priests' Room.** The walls of this deep room are carved with creatures, and none of them was ever finished. You find you are grateful for that.
- `blizzard-halls-landing.jpg` — **The Landing.** Steep stairs lead up and down from a narrow landing. In the faint light below you can just make out several men standing in rows, quite still.
- `blizzard-halls-shattered.jpg` — **The Shattered Hall.** A great deal of magic was used in this hall, and all of it at once. The walls are burned in rings, and pieces as big as carts have been blown out of them.
- `blizzard-halls-narrow.jpg` — **The Narrow Corridor.** The corridor is so low that its roof is worn smooth by other people's hats.
- `blizzard-halls-rest-chamber.jpg` — **The Rest Chamber.** Stone couches stand round the walls of what must have been a quiet place to sit. There is a great deal of dried blood on the floor, and the marks of sorcery over the top of it.
- `blizzard-halls-dark-cave.jpg` — **The Dark Cave.** Earth walls close in under a low roof, with roots hanging out of it like wet hair. There are claw marks in the soft part, and they are old.
- `blizzard-halls-shadowy.jpg` — **The Shadowy Corridor.** A corridor joins two caves here, running east and west.
- `blizzard-halls-laboratory.jpg` — **The Old Laboratory.** Long benches stand bare in what was a sorcerer's workroom. Everything that mattered has been carried away, leaving clean shapes in the dust. One long red wand still lies in its own shape, as if nobody liked to touch it.
- `blizzard-halls-limestone.jpg` — **The Limestone Grotto.** This cave is the most beautiful thing in the mountain. Stone hangs from the roof in curtains of rose, green and gold, and the floor answers it point for point.
- `blizzard-halls-moldy.jpg` — **The Mouldy Passage.** Mould covers the walls and the floor of this low passage, and it is soft, and it is warm. Walking here takes care.
- `blizzard-halls-dungeon.jpg` — **The Dungeon Corridor.** A low arched corridor runs through the dungeons, dank and thick with old misery.
- `blizzard-halls-dark-chamber.jpg` — **The Dark Chamber.** This room smells of old blood.
- `blizzard-halls-messy.jpg` — **The Messy Chamber.** Several wooden gallows stand across the damp ceiling, all of one careful make. The floor below them was never cleaned.
- `blizzard-halls-stone-cell.jpg` — **The Stone Cell.** The cell is cold, bare and four paces long. Scratches cover the walls in rows of five, and the rows go on for a very long time.
- `blizzard-halls-fissure.jpg` — **The Fissure.** You stand on a ledge in a crack in the world, so wide that the far wall is lost in the dark.
- `blizzard-halls-narrow-ledge.jpg` — **The Narrow Ledge.** The ledge is as wide as your foot, and it is the only thing here that is not a drop. Another traveller came this way, and their pack is still hooked on a spur of rock.
- `blizzard-halls-fissure-bottom.jpg` — **The Bottom of the Fissure.** The walls of the fissure rise on both sides of you and seem to lean together at the top. A ribbon of grey light lies along the floor.
- `blizzard-halls-crack.jpg` — **The Narrow Crack.** The walls lean in at mad angles, and you have to take them one shoulder at a time. A boulder has rolled against one side.
- `blizzard-halls-gallery.jpg` — **The Gallery.** An ornate gallery looks down on a wide guardroom.
- `blizzard-halls-guard-west.jpg` — **The West Guard Room.** Rank after rank of guardsmen fills this long stone room. They still have their uniforms, and not all of them still have their faces.
- `blizzard-halls-guard-east.jpg` — **The East Guard Room.** A red glow from the east lights this large guardroom.
- `blizzard-halls-flickering.jpg` — **The Flickering Passage.** Red light jumps on the walls of this wide passage, and your shadow jumps with it.
- `blizzard-halls-huge-cavern.jpg` — **The Huge Cavern.** You stand at one end of a cavern that could hold a town.
- `blizzard-halls-rocky.jpg` — **The Rocky Cavern.** From the raised end of the great cavern you can look back almost the whole length of it. The far wall is only a difference in the dark. Anything coming would be seen long before it arrived, which is perhaps why somebody has been sitting here.
- `blizzard-halls-canyon.jpg` — **The Canyon.** A narrow canyon has been cut through the rock by a patient little stream.
- `blizzard-halls-rocky-canyon.jpg` — **The Rocky Canyon.** A deep blue stream runs along the side of this stony canyon. A crack in the eastern wall leads into a dripping, shadowy cave.
- `blizzard-halls-damp.jpg` — **The Large Damp Cave.** Water drips steadily from a roof thick with moss and weed. A round pit opens in the middle of the floor, and its edges shine.
- `blizzard-halls-slime-pit.jpg` — **The Slime Pit.** The pit used to be full of slime. The slime has left, the smell has not, and your stomach would like a word with you about both. The sides are sticky enough to climb.
- `blizzard-halls-fan-hall.jpg` — **The Fan-Vaulted Hall.** Stone ribs spread across the roof of this hall like the fingers of an opened hand. It would do credit to any cathedral, and it is under a mountain, where nobody sees it.
- `blizzard-halls-grille-room.jpg` — **The Grille Room.** This small stone room is empty, apart from a heavy grille set flat in the floor.
- `blizzard-halls-treasure.jpg` — **The Treasure Chamber.** A thief could get into this room, and no thief could get out of it without a friend. The walls are as smooth as glass. Somebody has left a knotted rope hanging from the grille, which is the kindest thing in this mountain.
- `blizzard-halls-throne.jpg` — **The Throne Hall.** Every wall of this magnificent hall is painted with beasts and powers from some other world. The throne itself is gone, and four deep dents in the floor show how heavy it was.
- `blizzard-halls-rough.jpg` — **The Low Rough Passage.** This low passage winds about like something dug by a person in a great hurry to be elsewhere. A wooden sign is nailed to the rock.
- `blizzard-halls-glittering.jpg` — **The Glittering Cave.** Millions of tiny crystals throw your light back at you in every colour there is. Nobody but a giant could use them, and there is one here.
- `blizzard-halls-fire-gate.jpg` — **The Fire Gate.** A thundering roar fills this cave and gets into your teeth. A deep channel of lava runs straight across it, and a huge gateway stands on the other side.
- `blizzard-halls-hall-of-fire.jpg` — **The Hall of Fire.** The walls of this hall glow as if the rock itself were alight. A red pentacle burns on one of them, beside a carving of a bridge half open.
- `blizzard-halls-lava-ledge.jpg` — **The North Lava Ledge.** A wide ledge looks down on a pool of bubbling lava. You can see straight through the bridge, and you would prefer not to.
- `blizzard-halls-south-ledge.jpg` — **The South Lava Ledge.** This ledge faces its twin across a wide pit of fire, with a crystal bridge running north between them. The crystal is quite cool to the touch.
- `blizzard-halls-temple.jpg` — **The Temple of Riatha.** A great fire burns at the end of this temple, on nothing at all. Shapes reach out of the air toward you and turn back into shadows when you look. It is like standing in front of somebody very important who has not yet decided about you.
- `blizzard-halls-workroom.jpg` — **The Sorcerer's Workroom.** The workroom is round, so that nothing can stand in a corner of it. Firelight flickers in through the western door and moves about on the benches. Whoever worked here made one thing over and over, and kept only the last.

### Ylsrim

- `ylsrim-bazaar.jpg` — **The Central Bazaar.** A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern. Caravan merchants rest beasts of burden near the stone basin.
- `ylsrim-s-bazaar.jpg` — **The South Bazaar.** Long tables of rough palm wood stand under awnings, and half of Ylsrim seems to be eating at them. The air is thick with cumin, mutton fat and fermented goat's milk. Nobody asks your business, though several people look at your purse.
- `ylsrim-armory.jpg` — **The Ylsrim Armory.** A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.
- `ylsrim-weaponry.jpg` — **The Ylsrim Weaponry.** Draughts from the cellar keep the forge-room cool enough to stand in. Scimitars, weighted maces and recurve bows hang along the limestone walls, every one freshly oiled against the grit.
- `ylsrim-kaliid4.jpg` — **Kaliid Road North of the Bazaar.** Kaliid Road is the spine of Ylsrim, paved in sandstone worn smooth by boots and dromedaries.
- `ylsrim-kaliid3.jpg` — **Kaliid Road by the Church.** A street of pale sandstone beside a tall church with heavy cedar doors, fine sand drifted against its foot.
- `ylsrim-church.jpg` — **Ylsrim Church.** A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.
- `ylsrim-adv-hall.jpg` — **The Adventurers' Hall.** Notices cover the walls of this round hall three deep: bounties, caravans wanting guards, caravans wanting finding. The newest are mostly the last kind.
- `ylsrim-tower.jpg` — **Ylsrim Tower.** The open top of a mud-brick desert watchtower with a low parapet, a big wheel of bronze and slate on a stand in the middle, and scrub and dunes to the horizon.
- `ylsrim-kaliid5.jpg` — **Kaliid Road near the Fighters' Hall.** A wide desert street under strings of dried palm banners, with practice staves stacked by the arched door of a fighters’ hall.
- `ylsrim-fighter-hall.jpg` — **The Hall of Fighters.** Limestone pillars hold up a hall that smells of sweat, oil and liniment. Racks of weapons and benches for the wounded share the walls, and a sign-in ledger lies open by the door.
- `ylsrim-fighter.jpg` — **The Fighters' Sanctuary.** A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.
- `ylsrim-arena-pit.jpg` — **The Sunken Sand-Pit.** A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.
- `ylsrim-kaliid6.jpg` — **Kaliid Road South of the Bank.** A desert street along the thick blank mud-brick wall of a bank vault, small whirls of dust at its foot.
- `ylsrim-kaliid7.jpg` — **The Western Edge of Ylsrim.** The paving breaks up into hard earth and blown sand, and the city stops. Part of the western wall has fallen outward. Nobody has rebuilt it, and the desert has started to come in through the gap.
- `ylsrim-sand-room.jpg` — **A Sandy Desert Outside Ylsrim.** Dunes roll away in every direction under a sun that fills half the sky. The wind takes your footprints almost before you have made them. A patch of shadow to one side turns out to be a hole.
- `ylsrim-sand-hole.jpg` — **A Dark Hole in the Sand.** The crust gave way here and dropped into cool, hollow rock. After the dunes the shade feels like water.
- `ylsrim-pit-tunnel.jpg` — **The Gladiator Tunnel.** A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.

### Gnome Village

- `gnome-entrance.jpg` — **Entrance to Gnome Village.** A dusty lane climbing into a village of small round-roofed cottages, all alike, with a low gate at the bottom.
- `village-green.jpg` — **The Village Green.** A small village green with a tarnished brass sundial in the middle, ringed by round-roofed cottages.
- `gnome-commons.jpg` — **The Gnome Commons.** The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing. One board sits higher than the rest.
- `tinker-workshop.jpg` — **The Tinker's Workshop.** A workshop crowded with bellows, copper coil and a bench humming with something overcharged. A surveyor's ledger sits level on a folded newspaper.
- `stream-path.jpg` — **Path by the Stream.** A path follows the stream below the village. The water runs very clear over stones laid in a pattern. The air smells of struck flint.
- `stream-crossing.jpg` — **On the Stream.** An old weir crosses the stream in a broken line, its stones slick and some of them missing. A small roof shows through the trees on the western side.
- `hermit-hut.jpg` — **A Small Hermit Hut.** The hut is one room, and most of it is workbench. Springs, files and half-made things lie in neat rows, and there is only one stool. A reinforced strongbox has been pushed as far under the bench as it will go.
- `mouse-meadow.jpg` — **The Field of Mice's Dreams.** A wide field of very tall grass with narrow mouse runs all through it, and a throne of sticks and bent spoons in a trampled ring at its centre.
- `iron-gateway.jpg` — **The Iron Gateway.** An iron gateway closes the road above the village. Clockwork stands on each side of it, polished, upright and perfectly still, until you notice that both heads have turned to keep you in view.
- `overgrown-path.jpg` — **The Overgrown Path.** Old garden terraces climb the hill behind the gateway, steep and choked with bramble. Nobody has used this way for years, and the thorns have had time to plan.
- `chief-hall.jpg` — **The Chief's Hall.** The chief's hall: a low timbered room with a long table covered in drawings of the shaft, each sealing it a different way.
- `mine-adit.jpg` — **The Timbered Adit.** The mouth of a small mine shored with cedar timbers, iron spikes and a set of narrow rails running in over wet slate.
- `drainage-sump.jpg` — **The Drainage Sump.** A low mine chamber ankle deep in rusty water, with round brass grates in the floor and copper suction pipes up the walls.
- `flooded-seam.jpg` — **The Flooded Copper Seam.** A flooded mine drift with half-sunk ore carts and slick slate ledges, and a bright vein of copper ore in the wall above the water.
- `ventilation-shaft.jpg` — **The Air-Bellows Drift.** A tall narrow mine shaft with huge leather and brass bellows pumping beside a thin plank catwalk.
- `ore-gallery.jpg` — **The Copper-Seam Gallery.** A vaulted granite mine gallery with two lines of cart rails, small ore carts on them, and veins of copper ore in the walls.
- `slag-switchback.jpg` — **The Slag-Cart Switchback.** A zigzag ramp of crushed granite in a mine, with tipped-over slag barrows and rusted lantern hooks along it.
- `blasting-locker.jpg` — **The Powder and Assay Alcove.** A slate-lined mine alcove stacked with small sealed powder kegs, a brass assay scale on a shelf.
- `hoist-platform.jpg` — **The Winch and Hoist Platform.** A plank platform with big iron cable winches on the edge of a deep mine chamber, a suspended catwalk crossing to the far side.
- `mine-shaft.jpg` — **The Bore-Chamber.** A huge round chamber bored out of solid rock, spiral drill grooves all the way up its walls and heaps of broken stone on the floor.

### Trollmoore

- `trollmoore-verge.jpg` — **The Cairn-Marked Verge.** A cold wind sweeps across low rolling hills of brown heather and exposed grey rock. A tall cairn of stacked slate marks the boundary where the track down from the hills below the Keep of Mahn-Tor ends and Trollmoore begins. Eastward the tussock ridge rises toward an ancient burial mound; southward a mud-rutted cart track drops toward the black mire. Westward the track climbs back into the hills below the Keep of Mahn-Tor.
- `trollmoore-hills-north.jpg` — **Wind-Scoured Tussock Ridge.** Steep turf hillocks roll eastward here, broken by mossy outcrops and sheep-paths long abandoned to larger, heavier footprints. Gnawed marrow-bones lie half-buried in the bracken.
- `trollmoore-hills-south.jpg` — **The Sunk Cart-Track.** Deep wagon ruts filled with rainwater cut between two grassy knolls. A shattered merchant cart lies overturned in the ditch, its iron tires bent like reeds by tremendous strength.
- `trollmoore-barrow-slope.jpg` — **The Barrow-Slope.** A great grass-cloaked burial mound swells above the northern moor, ringed by leaning monoliths carved with worn ship-runes. Between two mossy lintel stones, cold stone steps descend into the ancient burial chambers beneath the hill.
- `trollmoore-reed-edge.jpg` — **The Reed-Choked Shelf.** Here the last dry turf of the rolling hills gives way to shoulder-high sedge and black, sucking mud. Drag-marks wide as a rowboat cut straight through the reeds toward the drowned alders to the east, while the sunk cart-track climbs back onto firm ground to the north.
- `trollmoore-causeway.jpg` — **The Sunken Causeway.** Slick oak logs lashed together centuries ago form a narrow, half-submerged walkway across the black bog. Several timbers have been snapped clean by immense weight.
- `trollmoore-mire.jpg` — **The Peat Mire.** A wide expanse of quaking moss and black water stretches between islands of gnarled root. Pale marsh-lights flicker over sunken pools, and the air reeks of iron and rot.
- `trollmoore-drowned-alders.jpg` — **The Drowned Alders.** Pale, dead alder trunks stand knee-deep in stagnant tea-brown water, their branches draped in wet grey beard-moss. Claw-gouges strip the bark high above a human’s head.
- `trollmoore-bone-hollow.jpg` — **The Bone-Strewn Hollow.** A dry shelf of root-bound clay rises above the black water, heaped with cracked cattle skulls, split iron shields, and fire-blackened stones that were never lit for cooking.
- `trollmoore-iron-seep.jpg` — **The Bog-Iron Seep.** Ochre-red mineral water wells up through black peat around a drowned stone marker, coating every root in slick orange rust. Trolls come here to tear bog-iron ore straight from the mud.
- `trollmoore-lair-mouth.jpg` — **Mouth of the Sunken Lair.** Two massive curved ribs, bound with braided bog-vine and hung with dented helmets, arch over a sloping mud ramp descending beneath an ancient tangled root-mound. Footprints the size of hearthstones sink deep into the clay.
- `trollmoore-boss-lair.jpg` — **The Bog-King's Hollow.** A vast, dripping dome of intertwined bog-oak roots arches over a half-flooded cavern. In the dry centre sits a crude throne of split shields and timber, beside a heavy ironbound chest dragged out of some forgotten caravan.
- `trollmoore-barrow-1.jpg` — **Burial Chamber I — The Barrow Antechamber.** Cold, peat-stained flagstones form a low vaulted chamber beneath the heather mound. Deep stone niches line both walls, packed with dry funerary bones and verdigris bronze shields.
- `trollmoore-barrow-2.jpg` — **Burial Chamber II — The Hall of Bog-Kings.** Tall standing slabs carved with drowned longships flank a narrow processional aisle. Two raised stone plinths hold peat-preserved warlords clad in tarnished gold and iron mail.
- `trollmoore-barrow-3.jpg` — **Burial Chamber III — The Sunken Ossuary.** A domed vault built of black bog-oak ribs and mortared skulls rises above a sunken bone-altar. On the eastern wall, five pale stone seals ring a seamless granite slab engraved with a crowned serpent — only the fall of all five barrow-lords can break its lock.
- `trollmoore-vault.jpg` — **The Hidden Treasure Chamber.** Beyond the broken granite seal lies the untouched royal treasury of the drowned moor-kings. Gold-inlaid coffers, a carved stone sarcophagus, and an iron war-chest gleam beneath dust-thickened webs, radiating an ancient wealth rarely seen above ground.

### The Waste

- `waste-threshold.jpg` — **The Bleached Threshold.** Grass, soil, and color end along a razor-straight seam in the ground. Beyond it lies The Waste — flat pale basalt etched with hairline grid scars where failing code stripped the land bare.
- `waste-flats-west.jpg` — **The Stripped Flats.** Nothing grows on this dead shelf of pale grey stone. Ghostly rectangular outlines show where trees and cottages once stood before the terrain was wiped clean, leaving only scurrying fused shapes in the dust.
- `waste-trench.jpg` — **The Null-Wire Trench.** A perfectly square-cut gully slices through the bedrock, its walls lined with brittle grey filaments that snap like spider silk when brushed. Mismatched tracks — clawed, hoofed, and webbed — crisscross the dust at the bottom.
- `waste-memory-seam.jpg` — **The Fractured Memory Seam.** Half a graveyard iron fence merges seamlessly into a slice of forest tree-trunk here, both sheared flat at waist height as if two dungeons were overwritten onto the same address. Static ripples across the seam.
- `waste-broken-arch.jpg` — **The Half-Drawn Arch.** A stone archway stands free in the open waste, its right pillar carved with medieval masonry while its left side tapers off into bare grey outlines with nothing behind them.
- `waste-courtyard.jpg` — **The Stripped Courtyard.** Blank, textureless flagstones form a wide square where a fortress yard was erased mid-step. Strands of grey static-silk stretch between broken pedestals.
- `waste-basin.jpg` — **The Dead-Pointer Basin.** A shallow circular crater sinks into the pale rock, ringed by shattered boundary markers that all point inward to empty dust. Cloven tracks and wolf prints overlap along the rim.
- `waste-bone-heap.jpg` — **The Fused Bone-Heap.** Antlers, spider carapaces, rusted goblin spears, and human ribs are melted together in a jagged ridge of bleached debris — the scrap-pile of a dozen overwritten encounters.
- `waste-ravine.jpg` — **The Glitching Ravine.** Arches of slick sewer brick jut out of the dry canyon walls, where no sewer could ever have been. The water that drips from them is gone before it meets the dust.
- `waste-core.jpg` — **The Zero-Sector Core.** A ring of snapped black monoliths round a sunken circular stone floor cut with an immense clock face whose hands both point to zero.

### The Toymaker's Warehouse

- `toymaker-dock.jpg` — **The Shipping Dock.** Wide timber loading bays smell of pine shavings, machine oil, and scorched copper wire. Overturned shipping crates stamped "GEPPO AUTOMATA — DO NOT WIND" spill straw and grinning porcelain heads across the boards.
- `toymaker-office.jpg` — **The Barricaded Office.** An office behind a glass partition over a factory floor, drafting tables shoved up against the glass as a barricade, with blueprints, calipers and one oil lamp on a workbench.
- `toymaker-aisle-south.jpg` — **Packing Aisle South.** Floor-to-ceiling iron racks line both sides of the narrow passage, stacked with hundreds of open display boxes. Every doll inside has its painted eyes turned toward the aisle.
- `toymaker-crate-maze.jpg` — **The Crate Stacks.** Towering walls of stencilled pine crates form a cramped canyon smells of sawdust and oil. Several lids have been kicked out from the inside, leaving jagged wood splinters and tiny brass footprints.
- `toymaker-aisle-north.jpg` — **Packing Aisle North.** Overhead chains rattle steadily along steel rails, carrying rows of dangling porcelain arms and empty brass torsos toward the assembly belt. Copper cables sag low between the racks, spitting pale blue sparks.
- `toymaker-paint-bay.jpg` — **The Paint & Lacquer Bay.** Rows of glossy painted doll faces hang drying from wire racks above spilled tins of crimson lacquer and black enamel. The air reeks of turpentine and hot grease.
- `toymaker-conveyor.jpg` — **The Assembly Conveyor.** A wide iron roller-belt clanks across the heart of the building, stamping fresh brass clockwork frames into porcelain shells at relentless speed. Heavy steam-pistons hiss along the catwalk.
- `toymaker-workshop.jpg` — **The Master Workshop.** Long oak workbenches covered in glass eyes, scalpels, and wound mainsprings surround a central brass control pillar. Bolted to the pillar is the heavy red-handled Master Production Breaker that powers the entire assembly line.
- `toymaker-power-room.jpg` — **The Dynamo Alcove.** Spinning brass flywheels and thick leather drive-belts roar along the eastern wall, showering ozone into the cramped room. Bolted into the stone floor beside the dynamo sits Master Geppo’s iron safe.
- `toymaker-boss-stage.jpg` — **The Prototype Showcase.** A raised velvet display stage under a cracked glass skylight, ringed by smashed glass cases, with a child’s wooden chair slashed with knife marks in the middle.

### The Pale Deep

- `pale-descent.jpg` — **The Fungal Sinkhole.** A jagged fissure drops away from the dry basalt of The Waste into cool, damp subterranean air thick with luminous blue spores. Giant shelf-fungi form natural steps descending into an underground forest of pale toadstools. An iron caver’s rack stands abandoned beside the ledge, still holding a pitch-fire brand.
- `pale-grove-south.jpg` — **The Spore-Lit Mushroom Forest.** Pale, tree-sized toadstools rise thirty feet to the dripping cavern ceiling, their gills shedding a cold, steady luminescence. The spongy ground absorbs every footstep. Pale, noseless silhouettes watch motionless between the stalks.
- `pale-thicket.jpg` — **The Crowded Cap-Thicket.** Overlapping mushroom caps blot out the cavern roof, trapping a cold, sweet-smelling fog between the stalks. Scorched char-marks scar one stalk where an earlier expedition discovered that only flame bites cleanly through Pale One flesh.
- `pale-mycelium-way.jpg` — **The Mycelial Causeway.** Braided white fungal roots as thick as ship cables bridge a black subterranean chasm, pulsing faintly beneath your boots. Across the glowing canopy, huge black eyes blink in the gloom without a sound.
- `pale-spore-pool.jpg` — **The Milky Spore-Pool.** A still subterranean pool of chalk-white mineral water mirrors the glowing blue mushroom canopy overhead. Half-submerged lanterns and blackened spear-shafts line the spongy bank.
- `pale-gill-vault.jpg` — **The Gill-Vault.** Immense curved fungal ribs arch overhead like the inside of a whale’s chest, weeping cold bioluminescent dew. A forgotten caver’s iron cache sits wedged beneath a petrified stalk.
- `pale-nave.jpg` — **The Whispering Nave.** Two rows of towering bone-white mushroom stalks like church columns, framing a wide cave aisle that leads to a bright round dais.
- `pale-sanctum.jpg` — **The Spore-Lit Sanctum.** A vast round cavern roofed by one colossal glowing mushroom cap, with a raised round dais of white fungus in the middle and a smaller one to each side.

### The Iron Front

- `iron-front-crater.jpg` — **The Shell-Crater Drop.** You drop knee-deep into cold, rainwater-filled mud at the bottom of a fresh artillery crater. Overhead, grey flare-smoke drifts across a scarred expanse of barbed wire, splintered duckboards, and three concrete machine-gun bunkers spitting crossfire from the northern ridge. A faded field order is pinned to a broken timber post.
- `iron-front-wire-west.jpg` — **Western Wire Trench.** Coils of rusted barbed wire snag on shattered rifle stocks along a shallow mud trench.
- `iron-front-wire-centre.jpg` — **No Man's Land — Centre Line.** Waterlogged duckboards zigzag between flooded shell holes and blackened tree stumps. Straight ahead stands the central concrete pillbox and, set deep into the hillside behind it, a massive steel blast door leading into the Command Tunnels — sealed tight until all three machine-gun bunkers are knocked out.
- `iron-front-wire-east.jpg` — **Eastern Shell-Hole Approach.** A jagged chain of overlapping shell craters cuts east toward a concrete pillbox perched on the muddy ridge. Broken telegraph wire sparks faintly in the puddles.
- `iron-front-bunker-west.jpg` — **West Machine-Gun Bunker.** Thick poured-concrete walls stink of cordite and boiling coolant water. A heavy tripod-mounted machine gun commands the narrow firing slit, ringed by stacked canvas ammo belts.
- `iron-front-bunker-centre.jpg` — **Centre Machine-Gun Bunker.** The largest of the three concrete pillboxes anchors the ridge, its floor knee-deep in spent brass and torn ration tins. Behind the gun platform sits a riveted steel blast bulkhead leading north into the Command Tunnels — bolted shut by the bunker line until all three machine-gun nests are silenced.
- `iron-front-bunker-east.jpg` — **East Machine-Gun Bunker.** Reinforced concrete slabs scarred by mortar hits enclose a cramped eastern firing post. Crates of stick grenades and canvas ammo belts stack high against the damp wall.
- `iron-front-tunnel-1.jpg` — **Command Tunnel — Blast Gallery.** A concrete tunnel shored with timber going down under a hill, a blown steel bulkhead hanging open at its mouth and caged lamps along the ceiling.
- `iron-front-tunnel-2.jpg` — **Command Tunnel — Signal Junction.** Thick bundles of field-telephone cable run along iron brackets into a shattered switchboard alcove. Sandbagged firing baffles choke the corridor into a brutal kill-zone.
- `iron-front-tunnel-3.jpg` — **Command Tunnel — Sapper Chokepoint.** Heavy steel blast-shields bolted across the gallery leave only a narrow firing lane in front of an oak-and-iron officer’s door. An officer’s footlocker sits beside a stack of shell casings.
- `iron-front-hq.jpg` — **The General's Command Bunker.** A reinforced concrete war room deep underground, a long map table covered in small flags under one brass lamp, with a field telephone and an officer’s chair.

### Frostpeak Citadel

- `frostpeak-ledge.jpg` — **The Wind-Lashed Approach Ledge.** A narrow stone switchback cut into a sheer icy summit, giant granite ramparts and a great iron horn on the ridge above.
- `frostpeak-outer-gate.jpg` — **Checkpoint I — The Outer Gatehouse.** Massive granite arches round a giant portcullis of wrist-thick iron bars with an enormous lock, snow blowing through it.
- `frostpeak-courtyard.jpg` — **The Glacial Courtyard.** Wind-scoured flagstones glitter with black ice across a broad muster yard scaled for twelve-foot warriors. Braziers of burning whale-oil throw long orange shadows across giant weapon racks.
- `frostpeak-barracks.jpg` — **Checkpoint II — The Giant Barracks.** Long stone trestle tables and fur-heaped sleeping platforms fill a vaulted garrison hall reeking of hearth-smoke and wet wool. At the northern end stands the massive bronze-studded Inner Bastion Gate, locked tight until Barracks-Jarl Hrimnir yields the Bastion Key.
- `frostpeak-watch-hall.jpg` — **Checkpoint III — The Keep Watch-Hall.** A narrow frost-crusted stone gallery winding up inside a fortress, heavy chains hanging from wall rings, ending at a giant black-iron door.
- `frostpeak-spire.jpg` — **The Execution Spire.** A round granite platform on a mountain top above the clouds, ringed by jagged ice, with a frosted stone execution block and broken chains in the middle.

## Monster portraits

### Midgaard

- `watch-recruit.jpg` — **a Watch Recruit.** A young recruit of the Watch in a padded coat, holding a blunted blade the wrong way round, then the right way. The straps of the borrowed jerkin keep slipping. The recruit counts under their breath between swings.
- `watch-shieldbearer.jpg` — **a Watch Shieldbearer.** A broad guard behind a practice kite shield, content to let you hit it all day. The rim is notched all the way round. Only the eyes show over the boss, and they are patient.
- `watch-pikeman.jpg` — **a Watch Pikeman.** A lean guard with a long ashwood pike, who keeps you exactly as far off as they like. The butt of the pike rests in a well-worn hollow. The point never stops tracking your chest.

### The Western Marches

- `tower-crow.jpg` — **a tower crow.** A crow the size of a cat, watching you with a bright, unblinking eye. One eye is bright and the other is milk white. It hops sideways along the stone, keeping the good eye on you.
- `rust-hound.jpg` — **a rust-hound.** A mangy hound with teeth like old iron, the colour of the casks it noses among. Orange flakes fall from its jaw as it pants. It smells of old iron left out in the rain.
- `warden-echo.jpg` — **a warden echo.** A heavy-shouldered shape in salt-stained Watch mail, dragging a notched broadsword across the stone. It stands its watch a beat behind the living. When it turns, the wall shows through its shoulder.
- `hollow-bell-warden.jpg` — **the Hollow Bell-Warden.** A towering Warden in dented plate, motionless under the great bell until a boot touches the top step. A low note comes from somewhere inside its chest. The belfry stones hum whenever it shifts its weight.

### Saltreach

- `salt-crawler.jpg` — **A Salt-Shell Crawler.** A barnacle-armoured sea-crab the size of a wash-tub with heavy chipped pincers and sea-foam frothing at its mandibles.
- `kelp-stalker.jpg` — **A Kelp-Draped Stalker.** A wiry web-fingered sea-raider draped in wet bladderwrack, with pale unblinking eyes and curved bone barbs jutting from its forearms.
- `tide-leech.jpg` — **A Pale Tide-Leech.** A chalk-white segmented sea-leech thick as a ship’s cable, rearing up with rows of glassy teeth ringing its sucker mouth.
- `reef-reaver.jpg` — **A Reef Reaver.** A broad-shouldered scaled sea-fiend with coral-ridged forearms, flaring gills, and old iron boat-hooks lodged in its hide.
- `foam-hag.jpg` — **A Brine-Singer.** A gaunt salt-crusted sea-witch with webbed fingers and strings of dull shells and silver rattling at her throat.
- `skerry-gulper.jpg` — **A Skerry Gulper.** A squat lantern-jawed amphibious brute plated with calcified barnacles, mouth gaping wide in sea spray.
- `brine-maw.jpg` — **The Brine-Maw.** A huge pale-eyed sea-serpent coiled beneath wet black stone, its ridged flanks scarred by bent iron harpoons and jaws wide with fangs.

### The Plains and Miden'Nir

- `goblin-skirmisher.jpg` — **a goblin skirmisher.** A goblin that moves in step with the others, which goblins do not do. It will not hold still long enough to be counted. A bundle of short javelins rattles on its back.

### Gothic Temple

- `naga-hatchling.jpg` — **A Naga Hatchling.** A young cobra-person covered all over in small wet scales. A wide flared cobra hood frames a round smiling scaled face with no nose, only two slits, big eyes with upright slit pupils, and two long thin fangs unfolding from the mouth. The neck is as thick as the head, the neck of a snake.
- `naga-acolyte.jpg` — **A Naga Acolyte.** A lean cobra-person covered in dark grey scales, a wide flared cobra hood on each side of a narrow scaled snake face with slit eyes and a forked tongue. A torn fur-lined priest’s surplice hangs from scaled shoulders, and one clawed scaled hand holds up a curved knife.
- `naga-temple-guard.jpg` — **A Naga Temple Guard.** A massive cobra-person, heavy wide hood flared, the blunt face of a pit viper with a broad jaw, slit eyes and fangs. Thick overlapping scales like roof slates armour the neck and shoulders, cracked across one shoulder. A carved wooden church door is held in front as a shield.
- `veiled-medusa.jpg` — **A Veiled Medusa.** A tall woman with smooth stone-like skin in a long grey veil, small snakes pushing at the cloth from inside. Her chalk-dusted hand lifts one corner of it.
- `medusa-archer.jpg` — **A Medusa Archer.** A medusa with a head of alert snakes all looking different ways, wrapped in two coats and a blanket, drawing a horn bow with a stone-tipped arrow.
- `medusa-sculptor.jpg` — **The Medusa Sculptor.** A heavily muscled medusa with snakes tied back in a kerchief, in a leather apron white with stone dust, a chisel in one hand and a large mallet in the other.
- `naga-brood-warden.jpg` — **The Brood Warden.** A gigantic cobra-woman with a huge flared hood patterned like a pair of eyes, a broad scaled face with slit pupils and bared fangs, four thick scaled arms, a black ribbon tied round one, two of her hands gripping long-handled round copper pans.
- `gorgon-abbess.jpg` — **The Gorgon Abbess.** A stern gorgon in a black nun’s habit with a conductor’s baton raised, the snakes of her hair braided up into a crown. Her eyes are just opening.
- `gorgon-queen.jpg` — **The Gorgon Queen.** A regal gorgon queen seated among small fires, heavy furs sliding from her shoulders, a hundred snakes rising from her head to stare at the viewer, and coils of her enormous snake body looped behind the throne.

### Keep of Mahn-Tor

- `mahn-tor-2300.jpg` — **The Dark Ethereal Knight.** The ethereal knight is clad in shadowy black armor. It appears as though he was involved in the carnage that occurred here. His soul is trapped here, as he waits for release.
- `mahn-tor-2304.jpg` — **The Weeping Willow.** The weeping willow has long thins branches. These branches seem to droop in anguish and dismay. You hear a faint sound of crying.
- `mahn-tor-2303.jpg` — **The Rock Toad.** A grey toad. Its about the size of a cow. Small horns grow all over its body.
- `mahn-tor-2301.jpg` — **The Old Treant.** The old tree looks as though the wind has battered and torn at it for years. Very few leaves remain. Its limbs are crooked and gnarled. It moans as the wind pushes it back and forth.
- `mahn-tor-2302.jpg` — **The Cave Dweller.** The cave dweller looks like a mixture of several disgusting monsters. It has a bird's beak, huge white eyes, a furry body, and long clawed hands and feet. It sees you and snarls.
- `mahn-tor-2305.jpg` — **The Mistling.** A thin wisp of mist that has grown a childlike face and small grasping hands.
- `mahn-tor-2306.jpg` — **The Swamp Wraith.** The mist pulls itself together into the shape of a great warrior, with nothing inside the helmet. Cold comes off him in waves. He seems to remember how to fight, and nothing else.
- `mahn-tor-2307.jpg` — **An Ogre Villager.** An overworked ogre in rags shuffles past with its head down and a sack on its back. It sees you and cringes. Even a frightened ogre is nine feet tall, so it would be best not to corner it.
- `mahn-tor-2308.jpg` — **An Ogre Warrior.** A very large ogre stands here in thick fur armour, growling at nothing in particular. Then it finds you, and growls at that. Its spear was a young tree last week.
- `mahn-tor-2309.jpg` — **An Ogre Guard.** An ogre stands at its post with a war club over one shoulder and both feet planted. It looks ready to die before it moves. It has been told to stand here, and it is not going to be talked out of it.
- `mahn-tor-2310.jpg` — **The Ogre Shaman.** The shaman is wrapped in furs and hung with charms, teeth and the holy symbols of gods who did not help. He chants and waves his arms. He sees you, snarls, and starts to chant your part.
- `mahn-tor-2311.jpg` — **The Ogre Chieftain.** This is the biggest ogre you have ever seen, and he is sitting down. He gets up, and goes on getting up for some time. His gauntlets are better made than anything else in the village, and were plainly made for somebody else.
- `mahn-tor-2312.jpg` — **A Plains Barbarian.** A barbarian in heavy furs leans into the wind as if it were a wall put there to lean on. Ice has set in the beard. The cold does not seem to have been mentioned to this one.
- `mahn-tor-2313.jpg` — **A White Yeti.** A huge white ape crouches in the snow, with curved talons on the ends of its long arms. You notice the mouth first, because the rest is the colour of everything else. It has been downwind of you for a while.
- `mahn-tor-2314.jpg` — **An Ice Worm.** A worm fifty feet long heaves up out of the snow, pale blue and ringed like a tree. Its mouth takes up the whole of one end. Ice and sleet spray out of it as it comes straight at you.
- `mahn-tor-2315.jpg` — **A Minotaur Citizen.** A ragged, cold minotaur hurries along with its collar up and its ears flat. It is looking for somewhere warm. It would much rather not be bothered, and it has a curved sword in case it is.
- `mahn-tor-2316.jpg` — **A Minotaur Guard.** A minotaur in heavy furs stands watch with a battle axe, and steel shows where the furs part. Its breath comes out in two long plumes. Strangers are not allowed in the city, and you are a stranger.
- `mahn-tor-2317.jpg` — **A Minotaur Warrior.** A huge minotaur with black fur and red eyes rests both hands on a halberd. Its armour has been hit a great many times and has not minded. It is looking for intruders, and has now finished looking.
- `mahn-tor-2318.jpg` — **The Minotaur Gatekeeper.** A minotaur stands to attention in front of the keep with snow piled on both horns. It looks thoroughly miserable. It has not been relieved since yesterday, and a single iron key hangs on a chain around its neck.
- `mahn-tor-2319.jpg` — **A High Minotaur Guard.** This guard is dressed in blue steel from horn to hoof, and the visor is down. It moves very little and wastes none of it. Both hands are already on the sword.
- `mahn-tor-2320.jpg` — **A Royal Minotaur Guard.** A huge guard in red steel swings a glaive off its shoulder as you come in. The blade is as long as your arm. Behind the visor something snorts, and it does not sound like a question.
- `mahn-tor-2321.jpg` — **An Elite Minotaur Guard.** Crimson plate, crimson helm, and a morningstar the size of a bucket. The elite guard stand where nobody is supposed to come. You are the first person this one has seen in a long time, and it has kept in practice.
- `mahn-tor-2323.jpg` — **The Minotaur Butler.** A minotaur in a pressed black coat stands perfectly straight beside the fire. His horns have been polished. He regards your boots, and then the rug, and then your boots.
- `mahn-tor-2324.jpg` — **The Minotaur Ring-Keeper.** A huge minotaur fills the guard post, with a ring of coloured keys at his belt and spiked brass on his knuckles. The keys are red, black, white, brown, yellow, maroon, green and grey. He counts them every time he moves, and he is not going to lose one to you.
- `mahn-tor-2325.jpg` — **Gorak.** Gorak is the master warrior of Mahn-Tor, and his armour creaks when he breathes in. Every weapon on the wall has his grip worn into it. He is delighted to see you, because he has run out of practice dummies.
- `mahn-tor-2326.jpg` — **Darkoth.** A black cloak, black steel, and a short black blade that makes the candles lean away from it. Darkoth is grinning. He took an oath once, word for word the same as Tyrgoth across the hall, and then crossed out the parts he did not like.
- `mahn-tor-2327.jpg` — **Tyrgoth.** A white-furred minotaur in gilded plate kneels in front of the idols, with a great mace laid beside him. You feel perfectly safe here. That will last exactly as long as you keep your weapon where it is.
- `mahn-tor-2328.jpg` — **Amyrok.** Amyrok is small for a minotaur, with loose robes and wire spectacles on the end of a long nose. The air around him hums. He has been waiting all week for something to try this on.
- `mahn-tor-2329.jpg` — **Sumaron.** A minotaur in glowing white robes looks up from his book and marks the place with one finger. He is goodness itself. He will heal you afterwards if there is enough left, and he says so quite sincerely.
- `mahn-tor-2330.jpg` — **Nasturn.** Nasturn is dressed in leather and leaves, and wears no metal of any kind. He is watering something with teeth. He looks at you and smiles, and so do several of the plants.
- `mahn-tor-2331.jpg` — **Belrak.** Belrak is lean for a minotaur, in green and brown, with a crossbow as wide as a door. He wears a slight smirk. He heard you at the guard post, and he has been aiming at the door ever since.
- `mahn-tor-2332.jpg` — **Dorgar.** Something tall and thin, dressed all in black, is standing very still behind the saddles. Minotaurs are not made for hiding, and this one has practised. One of the purses on the heap behind him looks a lot like yours.
- `mahn-tor-2333.jpg` — **Mahn-Tor.** Mahn-Tor stands up from the edge of the bed, and his horns brush the ceiling. He holds the largest axe you have ever seen, in one hand. He led his people across a sea, a wasteland and a mountain to be left alone here, and you have walked in on him in his bedroom.
- `mahn-tor-dusk-stalker.jpg` — **a dusk stalker.** A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. It has been following you since the trailhead. Its ribs show through matted fur that smells of wet pine needles.
- `mahn-tor-bog-lurker.jpg` — **a bog lurker.** A figure made of swamp sitting up out of black water, weed hanging over a wide hungry face.
- `mahn-tor-cliff-harpy.jpg` — **a cliff harpy.** A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Its talons are crusted with sea-salt and older things. It circles once above your head before diving.
- `mahn-tor-hill-ogre.jpg` — **a hill ogre.** A huge heavy-browed ogre in rough hides carrying a boulder under one arm.
- `mahn-tor-mist-matron.jpg` — **the Mist Matron.** The mist gathers into a tall, veiled woman with a mistling at her skirts. The giggling you heard was her children. Every path in the mist leads back to her.

### Tower of the Sorcerer

- `sorcerer-tower-wraith.jpg` — **The Wraith.** A wraith pouring out of the dark like smoke, with a hollow hooded face, long thin hands, and a broken chain round its neck.
- `sorcerer-tower-shazareth.jpg` — **Shazareth.** Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken. Every storeroom below was stripped to feed what he is building, and the hum in the walls is it. He is annoyed to be interrupted.
- `sorcerer-tower-cat.jpg` — **The Midnight Familiar.** A sleek black cat staring straight out of deep shadow, with bright eyes and a small silver sigil on its collar.
- `sorcerer-apprentice.jpg` — **an iron-bound apprentice.** A young apprentice with iron bands riveted round both wrists levels a wand at you. The bands keep the wand pointed; the apprentice looks sorry. A ledger number is stamped on each band.
- `sorcerer-candle-wisp.jpg` — **a candle-flame wisp.** A tall candle-flame has come loose from its wick and drifts toward you, guttering. Wax runs uphill wherever it has been. The air around it smells of scorched tallow and old paper.
- `sorcerer-phial-imp.jpg` — **a phial imp.** A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It throws them at you one at a time, and catches the ones you dodge. Cork dust and green stains cover its knuckles.
- `sorcerer-misfire.jpg` — **a misfired spell.** A tangled knot of hard light hanging in the air, broken runes and bolts spitting out of it at all angles.
- `sorcerer-spark-sentinel.jpg` — **a spark sentinel.** A figure of black iron stands by the sceptre, sparks crawling over it like ants. The hair on your arms rises before it moves. Its joints click softly, measuring the distance between you.

### Redferne's Residence

- `redfernes-residence-7900.jpg` — **The Grand Knight of paladins.** A powerful, kindly smiling knight in white and silver plate with a long cloak, resting both hands on an upright greatsword.
- `redferne-larder-rat.jpg` — **a sky-fed rat.** A rat the size of a hound, sleek from the god's own larder. It eats like it was told to finish everything. Crumbs of gilt cake cling to its whiskers.
- `redferne-hall-armour.jpg` — **a suit of hall armour.** An empty suit of white-and-silver armour steps down off its stand. The visor is open, and there is nobody in it. Its joints are oiled, and it bows before it swings.
- `redferne-portrait-shade.jpg` — **a stepped-out portrait.** A smiling king has stepped out of his frame and left a blank canvas behind. He is still smiling, and still flat. Paint flakes from him when he turns side-on.
- `redferne-hoard-keeper.jpg` — **a hoard-keeper.** A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It counts under its breath, and it does not like your number. Silver plates shift over its chest like scales whenever it breathes.
- `redferne-pen-thing.jpg` — **the Thing in the Pen.** Something large paces behind the bars, and the claw-marks on the walls are fresh. It has too many shoulders. Whatever the god kept here, he stopped feeding it.
- `redferne-host.jpg` — **Redferne the Host.** A tall, gracious man in dark velvet rises from beside the hearth with a glass in each hand. One of them is for you, and it always was. Behind his smile the room hums like a machine left running. He has never let a guest leave, and he does not mean to start.

### Elemental Canyon

- `elemental-canyon-9201.jpg` — **The mountain climber.** A weather-beaten mountain climber in a fur-collared coat, coils of rope over one shoulder and an ice axe in hand.
- `elemental-canyon-9236.jpg` — **A little imp.** A skinny little horned imp with bat ears, clutching a stolen purse to its chest and smirking.
- `elemental-canyon-9202.jpg` — **The cyclops.** A hulking cyclops with one huge eye and broken teeth, an iron-studded club over its shoulder and a bone in its other hand.
- `elemental-canyon-9205.jpg` — **A small elemental.** A small elemental the size of a child, a rough figure of whirling pebbles and flame with two bright eyes.
- `elemental-canyon-9204.jpg` — **The elemental guardian.** A tall guardian figure split into four quarters, one of fire, one of water, one of stone and one of whirling air, standing with its arms crossed.
- `elemental-canyon-9207.jpg` — **A large elemental.** A towering elemental of boulders, fire, spray and wind, filling the view, with a cracked stone face.
- `elemental-canyon-9232.jpg` — **A rainbow warrior.** A cult warrior in a hooded striped robe over light armour, four stones hung round the neck, a drawn dagger in each hand.
- `elemental-canyon-9206.jpg` — **A medium elemental.** A man-sized elemental of stone slabs and running water with flame showing in the joints.
- `elemental-canyon-9216.jpg` — **A small snowflake.** A single snowflake the size of a dinner plate floating upright, razor-edged, with a faint unfriendly face in its centre.
- `elemental-canyon-9203.jpg` — **A tiny elemental.** A tiny lopsided elemental, a knee-high figure of mud, spark and breeze that has not quite held together.
- `elemental-canyon-9223.jpg` — **A particle.** A fist-sized ball of hard light hanging in the air, thin arcs of energy circling it.
- `elemental-canyon-9222.jpg` — **An elemental mist.** A drifting bank of mist drawn together into the rough shape of a head and reaching hands, water dripping from it.
- `elemental-canyon-9231.jpg` — **An elemental magician.** An elderly magician in a travel-worn robe with a flame in one palm and a ball of water in the other, a map stuffed in his belt.
- `elemental-canyon-9220.jpg` — **A lava beast.** A squat four-legged beast of cracked black rock with molten lava showing in every crack and dripping from its jaws.
- `elemental-canyon-9233.jpg` — **An illusionist.** A thin elegant illusionist in a high-collared coat, shimmering ghost copies of his own face curling up from his fingertips.
- `elemental-canyon-9219.jpg` — **A small blob of acid.** A quivering blob of clear acid as big as a dog, sparks running through it and the stone smoking beneath it.
- `elemental-canyon-9217.jpg` — **A small rock.** A living pebble the size of a fist with two small eyes and stubby legs, standing its ground.
- `elemental-canyon-9221.jpg` — **A mud monster.** A hulking figure of wet mud with long dripping arms and two dark holes for eyes.
- `elemental-canyon-9224.jpg` — **A dust cloud.** A whirling column of dust and grit with two hollow eyes and a wide open mouth.
- `elemental-canyon-9226.jpg` — **The Blue Flame.** A tall roaring flame with a half-formed human face and figure trapped inside it, pressing to get out.
- `elemental-canyon-9227.jpg` — **The Magneto.** A floating horseshoe of black lodestone bigger than a person, swords, nails and armour stuck all over it, with a humanoid figure held helpless in its pull.
- `elemental-canyon-9234.jpg` — **An alchemist.** A stooped alchemist hung with pouches of herbs and glass flasks, goggles pushed up, a smoking flask ready to throw.
- `elemental-canyon-9214.jpg` — **A puddle.** A puddle that has risen up in the middle into a small watery head and shoulders with a resentful look.
- `elemental-canyon-9208.jpg` — **The Earth Ruler.** He looks as old as the earth, and the same shape. You cannot tell where he stops and the wall begins. He knows every secret that was ever buried, and he is in no hurry to tell you one.
- `elemental-canyon-9209.jpg` — **The Fire Ruler.** It is hard to see where the throne leaves off and the Fire Ruler starts. He leans forward when he is interested, and things near him catch fire. He is becoming interested in you.
- `elemental-canyon-9210.jpg` — **The Air Ruler.** Looking at her is like looking at the sky, and you catch yourself checking for rain. She has no face until she wants one. She is choosing one now, and it looks rather like yours.
- `elemental-canyon-9211.jpg` — **The Lightning Ruler.** There is a flash and a deafening bang, and when you can see again he is standing right in front of you, grinning. He does this to everybody. He has been waiting all day for somebody to do it to.
- `elemental-canyon-9212.jpg` — **The Water Ruler.** As you look at her she turns to mist and drifts all round you. Just as you begin to mind, she pulls herself together again, a little nearer. She has the bottom of the sea in her eyes.
- `elemental-canyon-9215.jpg` — **A Small Flame.** A flame about as high as your knee comes hopping along the path with nothing under it. It stops when it sees you. Then it gets a good deal taller.
- `elemental-canyon-9218.jpg` — **A Small Spark.** A spark goes zipping from one place to another without troubling the places in between. It is hard work, at that speed, and it is hardly out of breath. It has decided that you are it.
- `elemental-canyon-9225.jpg` — **An Eddy.** A twist of wind as tall as a man goes round and round here, full of leaves and somebody's hat. It picks at your buckles. It would like your hat too.
- `elemental-canyon-9235.jpg` — **A Baby Rainbow Dragon.** A dragon no bigger than a cart horse is rolling on its back, and its scales go through every colour as it rolls. It is only a baby. It has just noticed that you are the right size to play with.
- `elemental-canyon-9228.jpg` — **The Ice Bandit.** A man stands here inside a block of ice, with one arm out and a blade in it. He was robbing somebody when it happened. He is still trying to finish.
- `elemental-canyon-9229.jpg` — **The Rock Monster.** The shape of a man stands in the rock, up to the wrists in it. He considers you in stony silence. Then he pulls his hands out, and brings a good deal of the rock with him.
- `elemental-canyon-9230.jpg` — **The Hurricane.** A storm the size of a room roars up and down the tunnel, with a man in the middle of it. His mouth is open. It may be that he is the one making the noise.
- `elemental-dragon.jpg` — **the Elemental Dragon.** A dragon that breathes cinder, sleet, stone and lightning by turns, fed by the four lines that run under it. Its scales change colour from one line to the next. When it breathes in, every trough in the caldera dims.

### Blizzard Pass

- `blizzard-pass-yeti.jpg` — **The Yeti.** A huge shaggy white yeti rearing up with its arms raised, ice in its fur and its mouth wide open.
- `blizzard-pass-seamas.jpg` — **Seamas.** A small sly leprechaun with a pointed beard, a battered buckled hat and an evil grin, snow on his shoulders.
- `ice-stalker.jpg` — **an ice-stalker.** A lean white hunter that you see only once it has started moving. No breath clouds in front of its face. The snow barely takes its prints.
- `frost-wraith.jpg` — **a frost-wraith.** A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes. Your own breath drifts toward it and does not come back.
- `crevasse-golem.jpg` — **a crevasse golem.** Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest. Splinters break from its joints and ring on the floor.
- `vale-prowler.jpg` — **a vale prowler.** A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving. Wet leaves close behind it without a sound.
- `orc-forager.jpg` — **an orc forager.** An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip. The axe edge is bright from constant honing.
- `rime-archon.jpg` — **the Rime-Bound Archon.** A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves. Frost climbs your boots while it decides.

### Under Blizzard Pass

- `blizzard-halls-hermit.jpg` — **The Hermit.** A hungry, unwashed hermit sits on the only clean part of the floor, with a small bag held tight in both arms. He looks at you the way you would look at a sandwich. He has not decided yet whether you are company or supper.
- `blizzard-halls-gargoyle.jpg` — **A Stone Gargoyle.** A squat stone thing with folded wings crouches here, as ugly as somebody could make it. It turns its head to keep you in view. The grating noise that makes is the only warning you get.
- `blizzard-halls-zombie-guard.jpg` — **A Zombie Guardsman.** A guardsman stands to attention in a uniform that has lasted better than he has. Nobody ever told him he could stop. His eyes come round to you a moment after his sword does.
- `blizzard-halls-ghoul.jpg` — **The Crypt Ghoul.** An evil-looking ghoul skulks among the drapes, on all fours and then not on all fours. Its mouth is too wide, and it is smiling all the way along. It has been very hungry and very patient.
- `blizzard-halls-bookworm.jpg` — **A Giant Bookworm.** A pale worm as long as a rowing boat eases out between the shelves with a page in its mouth. It has eaten the whole library, and is none the wiser. You must look to it like something with a hard cover and a soft middle.
- `blizzard-halls-figure.jpg` — **The Library Guardian.** A huge figure stands with folded arms between the two arches, and you can see the far wall through its chest. It was set here to keep people from stealing the books. Nobody has told it about the books.
- `blizzard-halls-bone-digger.jpg` — **A Catacomb Digger.** A skeleton in a leather apron is putting bones away on a shelf, longest at the bottom. It holds one up against your leg to see. It seems you would go on the second shelf down.
- `blizzard-halls-bone-priest.jpg` — **A Priest of the Broken Altar.** A tall dead man in rotted vestments turns round with his hands held out, as if you were late. He is still saying the service. It has been going on for three hundred years, and you have walked in at the part with the knife.
- `blizzard-halls-prisoner.jpg` — **A Forgotten Prisoner.** A grey shape sits against the wall with its wrists held together, though there is no rope on them now. It has forgotten what it did. It has decided that you are the one who remembers.
- `blizzard-halls-slime.jpg` — **A Wandering Slime.** A heap of green slime as high as your chest comes sliding over the stones, leaving them very clean. There is a boot inside it, and a spoon, and half a pair of spectacles. It pulls itself up tall when it feels you move.
- `blizzard-halls-ogre.jpg` — **A Guardroom Ogre.** A large ogre wanders past, looking for heads to break. He has been told not to break the ones in the guardroom, and it has been preying on his mind. Then he sees yours.
- `blizzard-halls-salamander.jpg` — **A Fire Salamander.** A lizard the length of a horse climbs up out of the lava and shakes itself, like a dog out of a pond. Where the drops land, the stone smokes. It opens its mouth, and it is brighter inside than out.
- `blizzard-halls-storm-giant.jpg` — **The Storm Giant.** A giant snores in the corner of the cave with his beard spread over him like a blanket. Small lightning goes in and out of his nose. You could walk past him on tiptoe, and that is certainly what the sign would like you to do.
- `blizzard-halls-riatha.jpg` — **Riatha the Acolyte.** Riatha the Acolyte stands arrogantly in front of the fire, in red to the floor, and does not turn round at once. Every sorcerer in this mountain outranked her. She has waited for all of them to die, one by one, and she is not going to start taking orders again now.

### Ylsrim

- `ylsrim-traveler.jpg` — **A traveler.** A lean middle-aged desert traveller in a patched dusty cloak and headscarf, a pack on one shoulder, looking sideways.
- `ylsrim-max.jpg` — **Max, the local armorer.** A stout bald armourer in a leather apron over bronze scale mail, a breastplate held under one arm.
- `ylsrim-shiela.jpg` — **Shiela, the local weapon vendor.** A strong weathered woman smith with rolled sleeves and a bright headscarf, a curved scimitar resting on her shoulder.
- `ylsrim-priest.jpg` — **Ix'Tala, high priestess of the Priests.** A tall, very upright high priestess in plain heavy robes and a basalt sun pendant, one hand raised as she speaks.
- `ylsrim-roshd.jpg` — **Roshd Burlyneck, Master Warrior.** A giant of a warrior with long brown hair streaming behind him and enormous arms, in worn dirty battle armour.
- `ylsrim-segata.jpg` — **Master Hadrun of the Open Hand.** A stocky, strongly built martial arts master in a plain belted wrap, both open hands held ready.
- `sand-viper.jpg` — **a sand-viper.** A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit. The sand moves a moment before it does.
- `dune-bandit.jpg` — **a dune-bandit.** A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap. A curved knife rides low on one hip.
- `kael.jpg` — **Kael the Dune-Dancer.** A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step. Kael watches your feet and not your blade.
- `desert-cutthroat.jpg` — **a desert cutthroat.** One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly. The smile arrives well before the knife.
- `bramm.jpg` — **Bramm the Brass-Ox.** A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it. Bramm plants both boots and waits for you to come to it.
- `pit-pikeman.jpg` — **a pit pikeman.** A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip. The long point circles lazily, looking for a way in.
- `zahara.jpg` — **Zahara of the Glass Kiln.** A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands. Every third word Zahara speaks, the lamps dip.
- `kiln-guard.jpg` — **a kiln-guard.** A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off. Heat shimmers from the plates across the chest.
- `dojo-disciple.jpg` — **a dojo disciple.** A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen. A slow breath goes in, and the stance settles.

### Gnome Village

- `gnome-skirmisher.jpg` — **a gnome skirmisher.** A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat. It keeps checking a spring knife that does not need checking.
- `clockwork-sentry.jpg` — **a clockwork sentry.** A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders. Every few paces it stops, clicks, and looks again.
- `gnome-tinker-hexer.jpg` — **a gnome tinker-hexer.** A tinker muttering over a sparking coil. Every spell is spoken aloud. The words it mutters come out slightly before its lips move.
- `field-mouse.jpg` — **a field mouse.** A field mouse as big as a badger, and it has friends. It is far too bold for something so small. Its whiskers shake while it decides about you.
- `mouse-king.jpg` — **the Mouse-King.** A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it. It grooms one paw and never takes its eyes off you.
- `chief-tinker-pipwick.jpg` — **Chief Tinker Pipwick.** The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. "Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here." The blueprints at his belt are stained with tea and grease.
- `corrupted-bore-golem.jpg` — **the Corrupted Bore-Golem.** A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up. Black oil weeps from the rivets along its spine.

### Trollmoore

- `moore-hill-troll.jpg` — **A Moorland Hill-Troll.** A lanky, moss-shouldered troll hunches low among the heather, knuckles dragging over the stones. Its dull yellow eyes track movement across the ridge. Old spear scars knit visibly across its grey-green hide as it prowls the hills.
- `moore-stone-troll.jpg` — **A Cairn-Back Troll.** A broad, slate-skinned troll shoulders a splintered wagon axle like a cudgel. Lichen crusts its brow like an old boundary stone. It charges anything warm-blooded that crosses its stretch of moor.
- `moore-bog-stalker.jpg` — **A Fen-Runner Troll.** A lean, web-toed swamp troll crouches half-submerged in black sedge, long talons dripping peat. It moves across quaking bog without a splash. Unlike its heavier kin, it darts in fast to rake tendons and fade back into the reeds.
- `moore-bog-troll.jpg` — **A Mire-Maw Troll.** A bloated, peat-black troll drags a rusted anchor chain through the stagnant water. Steam rises off its foul, self-mending hide. It smells of bog-iron and wet bone, and it hunts the causeway tirelessly.
- `moore-mire-brute.jpg` — **A Bog-Iron Troll.** A towering troll with plates of rusted swamp-iron wired straight into its own flesh. Every ragged breath steams in the chill mire air. It is one of Ulgath’s chosen enforcers, roaming the deep swamp in search of intruders.
- `troll-king-ulgath.jpg` — **Ulgath, King of the Moore.** An ancient, crowned colossus of knotted muscle and bog-iron scars towers beneath the vault of roots. A slab of jagged iron rests across one scarred shoulder. Broken shields and rusted helms are braided into its matted mane, and deep wounds close before your eyes.
- `barrow-seneschal.jpg` — **The Barrow-Wight Seneschal.** A tall, peat-tanned corpse in verdigris bronze mail stands before the inner threshold, gripping a blackened targe. Pale blue cold lingers in its hollow eyes. It still keeps the tally of the dead who enter the barrow.
- `grave-warden.jpg` — **The Peat-Bound Warden.** A sinewy bog-preserved warrior wrapped in black burial linen clutches twin notched bronze knives. Cold bog-water drips from its jaw without ceasing. It circles the burial niches in eerie silence, waiting to hamstring tomb-robbers.
- `ashen-jarl.jpg` — **The Ashen Jarl.** A massive funerary warlord crowned in tarnished bog-gold hefts a bearded funeral axe. Grey ash drifts from the seams of its ancient mail. Laid to rest with a hundred oaths, it rises furious whenever the living tread its hall.
- `drowned-skald.jpg` — **The Drowned Skald.** A gaunt, water-logged wraith in a twisted gold torc mouths a soundless dirge. Frost gathers on the flagstones wherever its ragged cloak trails. Its whispered curses peel the warmth straight from bone and steel.
- `peat-lich.jpg` — **The Peat-Lich of the Moore.** A crowned skeleton bound in bog-oak roots floats above the ossuary floor, a cold blue sigil burning inside its ribcage. Whispering corpse-mist coils around its fingers. It is the last seal holding the hidden treasure vault shut.
- `moore-vault-wight.jpg` — **A Gilded Vault-Wight.** An armoured tomb-guard draped in tarnished gold chains stands watch over the sunken hoard. Its blade is bright despite centuries underground. Even with the outer seals broken, it yields the kings’ treasure only to force.

### The Waste

- `waste-goose-hound.jpg` — **A Stray-Goose Amalgam.** A mangy yard-dog fused mid-rib with a hissing white goose, its jagged wings beating out of sync with four twitching legs. Faint grey static crackles along the seam down its spine. Failing world-code welded two Training Yard fixtures into one rabid hunter.
- `waste-rat-beetle.jpg` — **A Chitin-Gnawer Chimera.** A segmented barley-beetle carapace splits open to reveal rat-whiskered jaws and a dripping vinegaroon tail. Its legs click in an unnatural, stuttering rhythm. Fragments of the Calibration Wing and Training Yard have collapsed together inside its shell.
- `waste-spider-ghoul.jpg` — **A Web-Fused Ghoul.** Six jointed spider legs burst straight out of a grave-rotted ghoul’s ribcage, hoisting its jawless skull sideways. Broken strands of pale silk flutter behind it like torn wire. The Graveyard and Web-Forest collided here and never separated.
- `waste-stag-skeleton.jpg` — **An Antlered Bone-Husk.** A bleached graveyard skeleton fused to the heavy shoulders of a Haon-Dor stag, crowned with rusted iron-tipped antlers. Badger claws sprout where its gauntleted hands should be. It lowers its rack and charges anything that enters its grid square.
- `waste-goblin-worg.jpg` — **A Warped Goblin-Worg.** A hunched Miden’Nir worg with a goblin’s grinning torso jutting straight from its shoulders, clutching a bent spear in a wolf-clawed fist. Both mouths snarl in broken harmony. It bounds across the stripped flats with ferocious, jerky speed.
- `waste-shroud-spinner.jpg` — **The Shroud-Spinner Husk.** A bloated graveyard zombie grafted onto the abdomen of a Web-Forest queen spider, dragging a frayed lattice of grey static-silk. Pale eyes blink out of its torso. Every step leaves dead black pixels burned briefly into the stone.
- `waste-sewer-hulk.jpg` — **A Spliced Sewer-Hulk.** A hulking twisted orc from the sewers whose forearms end in coiling, fanged viper necks instead of hands. Tarnished sewer iron is fused right into its scaled chest. It thrashes violently at every living shape that crosses the ravine.
- `waste-prime-chimera.jpg` — **The Null-Spliced Prime Chimera.** A towering nightmare stitched from half a dozen broken dungeons — stag antlers, bear shoulders, spider legs, skeletal ribs, and snapping wolf-and-goose heads flickering with pale static. Failing code hums inside its hollow chest.

### The Toymaker's Warehouse

- `porcelain-stocker.jpg` — **A Porcelain Stocker-Doll.** A child-sized porcelain android in faded striped overalls darts between the shelves, grinning with painted red lips. Twin packing-knives click out of its brass wrists. Its head swivels a full half-turn without breaking stride.
- `windup-soldier.jpg` — **A Tin-Plate Toy Soldier.** A painted tin-and-iron nutcracker android marches stiffly down the aisle, a brass key spinning furiously in its back. Its oversized iron bayonet is honed to a razor edge. Built to salute children, it now impales anything that moves.
- `clockwork-marionette.jpg` — **A Copper-Wire Marionette.** A pale, long-limbed android puppet dangles from humming overhead copper cables, fingers sparking with blue workshop current. Its glass eyes click open and shut in rapid succession. It whips arcs of live voltage down the packing aisles.
- `sawblade-clown.jpg` — **A Wind-Up Jester-Automaton.** A squat, brightly lacquered clown-doll rolls forward on iron casters, chuckling through a tin speaker-box. A spinning brass saw-wheel buzzes where its right hand should be. Oil and red paint streak its ruffed collar.
- `assembly-drone.jpg` — **A Heavy Assembly-Frame Doll.** An unfinished, skinless brass-and-steel android torso stalks off the conveyor belt, hydraulic claws snapping shut like bolt-cutters. Two bare glass eyes stare out of its open skull-frame. Even half-built, it obeys Chunky’s kill order.
- `porcelain-overseer.jpg` — **The Workshop Foreman-Doll.** A towering, velvet-coated android mannequin stands guard before the master breaker, swinging a heavy iron riveting-maul. Its immaculate porcelain face is painted with a serene, terrifying smile. Chunky posted it here to keep anyone from shutting down production.
- `boss-chunky.jpg` — **Chunky, the Runaway Doll.** A scarred, red-haired android doll in oil-stained denim overalls perches on a velvet display chair, flipping a gleaming serrated butcher’s knife. Behind its bright glass eyes hums a cold, homicidal clockwork mind. Master Geppo’s finest prototype seized the workshop, rewired every doll on the floor, and giggles softly as it lunges for your ankles and throat.

### The Pale Deep

- `pale-stalker.jpg` — **A Pale Stalker.** A hairless, chalk-white genderless figure crouches beneath a giant mushroom cap, its smooth face featureless save for two huge black eyes and a round mouth ringed with small needle teeth. It makes no sound at all except a wet clicking from its circular jaw.
- `pale-forager.jpg` — **A Pale Spore-Walker.** A gaunt, noseless pale being glides between luminous toadstools, its round, tooth-ringed mouth opening wide in silent hunger. Pale grey spores cling to its smooth, genderless shoulders.
- `pale-hulk.jpg` — **A Pale Cavern-Brute.** A towering, broad-shouldered Pale One with no nose, enormous unblinking eyes, and a wide circular maw packed with concentric rings of small teeth. It swings long, smooth forearms heavy as stone stalactites.
- `pale-whisperer.jpg` — **A Pale Deep-Seer.** A slender, floating Pale One whose huge black eyes reflect the blue glow of subterranean fungi; its noseless face splits into a silent, tooth-ringed O. Cold psychic pressure radiates from its gaze.
- `pale-cantor-left.jpg` — **The Left Pale Cantor.** A tall, genderless Pale One with huge luminous eyes and a round, tooth-ringed mouth held open in a silent drone. Pale filaments of ward-light stream from its raised palms straight onto the Pale Sovereign.
- `pale-cantor-right.jpg` — **The Right Pale Cantor.** A matching tall, noseless Pale One whose huge black eyes lock onto yours while its circular tooth-ringed mouth hums a sub-audible chord. Bright threads of protective ward-magic bind it to the Pale Sovereign.
- `pale-sovereign.jpg` — **The Pale Sovereign.** An immense, alabaster, genderless figure floats above the fungal dais — no nose, vast abyssal eyes, and a wide circular mouth lined with triple rows of needle teeth.

### The Iron Front

- `trench-rifleman.jpg` — **A Mud-Caked Trench Rifleman.** A greatcoated soldier in a dented steel helmet crouches behind soaked sandbags, cycling a bolt-action rifle through the smoke. Mud crusts his boots to the knee. He fires flat across the shell-pocked wire whenever a helmet shows.
- `bunker-mg-west.jpg` — **The West Bunker Machine-Gun Crew.** A water-cooled heavy machine gun pokes through a narrow concrete embrasure, belching brass casings and sweeping the western wire. Two helmeted gunners feed cloth ammo belts in grim rhythm.
- `bunker-mg-centre.jpg` — **The Centre Bunker Machine-Gun Crew.** A twin-shielded heavy machine gun dominates the central concrete pillbox, chattering in blistering bursts across No Man’s Land. Spent brass lies ankle-deep behind the sandbags.
- `bunker-mg-east.jpg` — **The East Bunker Machine-Gun Crew.** An armoured concrete pillbox on the eastern ridge houses a rattling belt-fed machine gun flanked by stacked grenade crates. Its gunners sweep the shell craters with disciplined crossfire.
- `trench-stormtrooper.jpg` — **A Gas-Masked Trench Raider.** A crouching shock-trooper in a snouted canvas gas mask clutches a spiked trench club and a serrated bayonet. He darts between concrete blast baffles without a word. Elite tunnel defenders like him guard every bend leading to the General’s command bunker.
- `tunnel-sapper.jpg` — **An Armoured Tunnel Sapper.** A broad-shouldered combat engineer clad in heavy blackened breastplate steel hefts a sharpened trench shovel like a battleaxe. Mortar dust coats his visor slit. He holds the narrow subterranean gallery with brutal discipline.
- `iron-general.jpg` — **The Iron General.** A tall, scarred commander in a mud-hemmed greatcoat and blackened steel cuirass stands beside a map-draped table, drawing a razor-honed cavalry sabre and a heavy service revolver. Cold artillery thunder shakes dust from the concrete ceiling above him. He has held the Iron Front through ten thousand shells and refuses to surrender a single inch of trench.

### Frostpeak Citadel

- `frost-giant-sentry.jpg` — **A Frostpeak Giant Sentry.** A twelve-foot blue-skinned giant in fur-trimmed iron mail stands watch in the driving snow, leaning on a jagged halberd. Frost cakes its braided beard. It bellows an alarm the instant a mortal climbs onto the battlements.
- `giant-gate-captain.jpg` — **Gate-Captain Skaldor.** A scar-faced frost giant captain clad in riveted iron shoulder-plates guards the outer portcullis, a forearm-long iron gatehouse key chained to his belt. He hefts a frost-rimed battleaxe. Nobody passes the first checkpoint without taking that key off his corpse.
- `giant-barracks-jarl.jpg` — **Barracks-Jarl Hrimnir.** A towering, white-bearded giant war-chief stands before the inner bastion gate, swinging a spiked bronze flail. The heavy Bastion Key hangs from an iron ring on his chest.
- `giant-jailer-varg.jpg` — **Jailer-Giant Varg.** A hunched, iron-manacled mountain giant blocks the final stairs to the Execution Spire, dragging a heavy chain-hook. The black-iron Spire Key dangles from his gauntlet. He is the last lock standing between you and Jarl-King Thrym’s execution block.
- `giant-king-thrym.jpg` — **Jarl-King Thrym of Frostpeak.** A colossal, crowned frost giant towers beside a blood-stained execution block atop the wind-lashed spire, raising a glacial war-maul over Prisoner Astrid. Every breath clouds the freezing summit air.

### Elsewhere

- `arena-wave-1.jpg` — **An Arena Pit-Fighter.** A wiry sand-dusted pit-fighter circles with a notched shortsword and scarred buckler, testing your guard for the crowd. Cheers rumble down from the stone tiers.
- `arena-wave-2.jpg` — **An Arena Blade-Dancer.** A swift, lean duelist in oiled leather darts across the arena sand, twirling twin curved knives. The crowd leans forward as the second wave closes in. No breath is given between rounds.
- `arena-wave-3.jpg` — **An Arena Iron Halberdier.** An armoured pit-veteran marches out in banded steel, swinging a long iron halberd to match your own pace. Sand sprays beneath heavy iron sabatons.
- `arena-wave-4.jpg` — **The Arena Blood-Gladiator.** A scarred, broad-chested gladiator steps out of the iron gate hefting a spiked war-axe, pushing past your own level with brutal momentum. The crowd rises to its feet. Only one final champion stands behind this wave.
- `arena-wave-5.jpg` — **The Grand Pit-Champion.** The reigning Grand Champion of the Midgaard Arena strides into the centre of the sand in burnished helm and scarred plate, two levels stronger than your prime. The entire amphitheatre erupts.

## People portraits

### Saltreach

- `maren-netmender.jpg` — **Maren the Net-Mender.** A broad-shouldered older fisherwoman in an oiled wool jersey, salt-bleached braid over one shoulder, scarred hands holding a wooden net-needle and a heavy iron boat-hook.

### the old mines

- `surveyor-bram.jpg` — **Surveyor Bram.** A surveyor in a stiff canvas coat, chalk on both hands and a lantern turned low beside them. Their maps of the drift are pinned down with rail spikes, and the eastern side of every one is blank. They have not decided whether that is because nobody has been there.

### Gothic Temple

- `dying-warden.jpg` — **Warden Corvin.** A wounded knight in dented mail sitting against a rock with a shield across the knees, calm and tired. Everything below the waist has turned to cracked grey stone.

### Keep of Mahn-Tor

- `mahn-tor-innkeeper.jpg` — **Orla of the Broken Horn.** A broad, brown-furred minotaur polishes a tankard the size of a bucket. One of her horns is snapped off short. She has named the inn after it, so that people will ask her about it once and then stop. Pay first, then sit by the fire."
- `mahn-tor-outfitter.jpg` — **Hask the Outfitter.** A grey-muzzled minotaur in a leather apron sits behind the desk, sharpening a hook. He looks at your sword the way a baker looks at shop bread. The small sizes are kept at the front, for dwarves, children and people like you.

### Elemental Canyon

- `elixir-vendor.jpg` — **The Elixir Vendor.** A weathered vendor leans against a stack of crates among the cairns, a brass counter scale glinting beside him. Every bottle on the crates is stoppered with wax and stamped with the same small number. He watches the canyon, not you. Elixirs for the climb, and for what waits at the top."

### Blizzard Pass

- `blizzard-pass-storekeeper.jpg` — **Dorrit Pell.** A small woman in three cardigans smiles at you over a counter heaped with grain and string. She has the look of somebody who has priced your boots already. "Feel free to browse, dear. If it ticks, put it back."
- `blizzard-pass-mortimer.jpg` — **Mortimer the Headmaster.** A very old man in round spectacles glances up as you come in, and marks his place with a finger. He looks as if a breeze would carry him off, and the dents in the counter are the shape of his fists. He has taught everybody who ever went up the cliff. He keeps a list, with two columns.
- `surveyor-halv.jpg` — **Surveyor Halv.** A frost-bearded surveyor in a thick fur-lined coat leaning on an ice pick, squinting into the distance.

### Gnome Village

- `elder-nissa.jpg` — **Elder Nissa.** An old gnome sits with her back to the sundial. She is watching the floorboards. She has the look of someone who has been waiting for help and has stopped expecting it.
- `grimbottle.jpg` — **Master Scientist Grimbottle.** A gnome scientist in two pairs of spectacles, his fingers black with ink, hunched over a ledger with a measuring rule.

### The Toymaker's Warehouse

- `toymaker-geppo.jpg` — **Master Geppo the Toymaker.** A grey-haired clockmaker with oil-stained fingers and brass magnifiers pushed up onto his forehead grips a cracked wrench behind a stack of drafting tables. His hands shake as he listens to the clanking outside. He built the finest wind-up androids in the realm until his master prototype turned on him.

### Frostpeak Citadel

- `frostpeak-prisoner.jpg` — **Prisoner Astrid.** A bruised, frost-bitten mountain scout kneels beside the granite execution block in heavy iron chains, glaring defiantly up at Jarl-King Thrym. She watches the door with desperate hope.

## Zone maps

The numbers come from where the rooms are in the game. A finished map also needs its pins in `src/data/areaMaps.ts`.

- `dwarves.jpg` — **the dwarves.** 11 landmarks, each at percent across and percent down: The Entrance to the Mountain (10, 30); Inside the Entrance (30, 30); A Store Room (30, 10); A Turn in the Road (50, 30); The Hospital (50, 10); The First Barrack Room (70, 30); The Path to the Castle (70, 50); The Door to the Castle (70, 70); The Wine Cellar (90, 90); Inside the Castle (90, 70); The Queen's Waiting Room (90, 50).
- `thalos.jpg` — **Thalos.** 12 landmarks, each at percent across and percent down: The Great Eastern Desert (10, 37); A Small Oasis (23, 37); The Grand Gate of Thalos (37, 37); Main Street of Thalos (50, 37); The City Hall (50, 63); The Private Gardens (50, 90); The Temple of Thalos (63, 37); A Bath House (63, 63); The Market Place (77, 37); The Tavern of the Sun (77, 10); Under a Ruined Watchtower (77, 63); The Thalos Watchtower (90, 37).
- `city-below.jpg` — **the city below.** 12 landmarks, each at percent across and percent down: The City Entrance (50, 10); A City Street (50, 21); The Slave Chamber (10, 21); The Third House (90, 21); The Main Gate of the First House (50, 33); The Weaponsmaster's Chamber (90, 33); The Entrance to the Temple (50, 44); A Long Hallway (50, 56); The Robing Room (10, 56); The Grand Stairway (50, 67); The Main Chamber (50, 79); The Altar (50, 90).
- `gothic-temple.jpg` — **Gothic Temple.** 16 landmarks, each at percent across and percent down: The Chasm Ledge (10, 26); The Rope Bridge (23, 26); The Garden of Statues (37, 26); The Churchyard (37, 10); The Temple Porch (50, 26); The Nave (63, 26); The Belfry (63, 10); The Crossing (63, 42); The Baptistery (50, 42); The Scriptorium (77, 42); The Choir (63, 58); The Cloister (77, 58); The Winter Cell (90, 58); The Crypt (63, 74); The Hatchery (50, 74); The Queen's Sanctum (63, 90).
- `keep-of-mahn-tor.jpg` — **Keep of Mahn-Tor.** 100 landmarks, each at percent across and percent down: The dark woods (16, 19); The dark woods (16, 22); The small intersection in the forest (16, 25); In the dense forest (22, 25); The edge of the forest and hills (16, 28); The dark forest path (22, 28); The rocky path (10, 28); The swampy path (28, 28); A turn in the path (22, 32); The rocky path (10, 32); The swampy path (35, 28); The bloody intersection (16, 32); The swampy path (41, 28); Up the rocky hillside (16, 35); The turn in the swampy path (47, 28); Standing on level ground (22, 35); Before the huge tree (16, 38); The sparse foothills (10, 35); The swampy path (47, 32); Before the dark cave (22, 38); The hills overlooking the shoreline (16, 41); In the foothills (10, 38); Lost in the Mist (53, 32); Inside the horrid cave (28, 38); The hills above the shoreline (22, 41); The hills overlooking the shore (10, 41); The rocky shoreline (16, 44); Lost in the Mist (53, 28); Lost in the Mist (59, 32); Lost in the Mist (53, 35); The Rocky Shore (10, 44); The Rocky Shore (22, 44); The Edge of the Sea (10, 47); The Blood Sea Portal (16, 47); The Edge of the Sea (22, 47); Floating in Blue Light (16, 50); Lost in the Mist (65, 28); Lost in the Mist (65, 32); Lost in the Mist (65, 35); The Solid Path (72, 32); A Forested Path (72, 28); The Gate of the Ogre Village (72, 25); Among the Crude Huts (65, 22); Inside the Gates (72, 22); Among the Crude Huts (78, 22); The Gathering Place (65, 19); The Firepit before the Lodge (72, 19); The Village Dump (78, 19); The Entry to the Lodge (72, 16); The Ogre Throne Room (72, 13); The Chieftain's Room (72, 10); The Glacier Temple (16, 53); The Frigid Wastelands (16, 56); The Frigid Wastelands (22, 56); The Frigid Wastelands (10, 56); The Frigid Wastelands (16, 59); The Frigid Wastelands (10, 59); The Frigid Wastelands (22, 59); The Frigid Wastelands (16, 62); The Frigid Wastelands (10, 62); The Edge of the Frigid Wastes (16, 65); On the Cliffside (22, 65); Before the Gates of Mahn-Tor (28, 65); Inside the Gates of Mahn-Tor (28, 68); The City Streets of Mahn-Tor (22, 68); The City Streets of Mahn-Tor (35, 68); The City Streets of Mahn-Tor (22, 72); The Square of Mahn-Tor (28, 72); The Streets of Mahn-Tor (35, 72); The Inn of the Broken Horn (22, 75); The Mahn-Tor Equipment Shop (28, 75); The Mahn-Tor General Store (35, 75); The Road to the Keep of Mahn-Tor (41, 72); Before the Keep of Mahn-Tor (47, 72); The North Guard House (47, 68); The South Guard House (47, 75); The Entry to the Keep of Mahn-Tor (53, 72); The Hall (59, 72); The Grand Hall (65, 72); The Great Hall (65, 75); Before the Throne (72, 72); The Great Hall (72, 75); The Secret Hallway (78, 72); The Entry to the Royal Chambers (84, 72); The Chamber of Furs (84, 75); The Living Room (90, 72); The Master Bedroom (90, 75); The Guard Post (65, 78); The Guarded Hall: Red and Yellow (65, 81); The Guarded Hall: Black and Maroon (65, 84); The Guarded Hall: White and Green (65, 87); The Guarded Hall: Brown and Grey (65, 90); Gorak's Training Room (59, 81); Darkoth's Dark Study (59, 84); Tyrgoth's Inner Sanctum (59, 87); Belrak's Green Room (59, 90); Sumaron's Sanctum (72, 81); Amyrok's Arcane Study (72, 84); Nasturn's Humble Abode (72, 87); Dorgar's Dismal Domicile (72, 90).
- `tower-of-the-sorcerer.jpg` — **Tower of the Sorcerer.** 13 landmarks, each at percent across and percent down: Base of the Tower (10, 90); Black Tower (21, 90); Candle Room (21, 10); Scroll Room (10, 10); Potion Store Room (33, 10); Spell Room (33, 90); Magical Item Storeroom (44, 90); Wraith Room (56, 90); Levitation Room (56, 10); Sorcerer's Ante-room (67, 10); Sorcerer's Room (79, 10); The Window Ledge (90, 10); Treasure Chamber (79, 90).
- `redfernes-residence.jpg` — **Redferne's Residence.** 14 landmarks, each at percent across and percent down: Outside Redferne's residence (30, 90); The Southern end of the hall (30, 70); The Mighty Chain of Naris (50, 90); The Northern end of the hall (30, 50); The Treasure room (50, 70); Redferne's Library (10, 70); On the stairs (70, 70); The Kitchen of Naris (30, 30); The Monster Pen (50, 50); The Sitting room of Naris (10, 50); Redferne's Bedroom (90, 70); The Larder (30, 10); The Cold Cellar (50, 30); The Balcony of Redferne's Residence (90, 90).
- `under-blizzard-pass.jpg` — **Under Blizzard Pass.** 70 landmarks, each at percent across and percent down: The Cliff Window (65, 26); The Treacherous Ravine (65, 18); The Hidden Pasture (70, 18); The Hermit's Hut (70, 10); The Stonewalled Chamber (60, 26); The Gloomy Room (60, 18); The Dark Passage (60, 34); The Stonewalled Passage (55, 34); The Robing Room (55, 26); The Dark Room (50, 34); The Short Corridor (45, 34); The Store Room (45, 26); The Pentacle Hall (40, 34); The Crypt (65, 34); The Library Entrance (65, 42); The Library (65, 50); The Large Cavern (70, 34); The Dried-Up Well (75, 34); The Secret Chamber (80, 34); The Pillared Hall (70, 42); The Cave of Runes (75, 42); The Lava Cavern (70, 50); The Lava Path (70, 58); The End of the Lava Path (75, 58); The Low Secret Passage (25, 34); The Ruined Temple Hall (25, 42); Under the Ruined Temple (30, 42); The South Catacombs (30, 50); The Catacombs (25, 50); A Dead End in the Catacombs (20, 50); The Priests' Room (25, 58); The Landing (10, 66); The Shattered Hall (15, 66); The Narrow Corridor (20, 66); The Rest Chamber (20, 74); The Dark Cave (25, 66); The Shadowy Corridor (30, 66); The Old Laboratory (30, 74); The Limestone Grotto (35, 66); The Mouldy Passage (35, 74); The Dungeon Corridor (35, 82); The Dark Chamber (30, 82); The Messy Chamber (35, 90); The Stone Cell (40, 82); The Fissure (45, 82); The Narrow Ledge (45, 90); The Bottom of the Fissure (50, 82); The Narrow Crack (50, 90); The Gallery (55, 90); The West Guard Room (50, 74); The East Guard Room (55, 74); The Flickering Passage (60, 74); The Huge Cavern (60, 66); The Rocky Cavern (65, 66); The Canyon (70, 66); The Rocky Canyon (75, 66); The Large Damp Cave (80, 66); The Slime Pit (80, 74); The Fan-Vaulted Hall (85, 66); The Grille Room (90, 66); The Treasure Chamber (90, 74); The Throne Hall (85, 58); The Low Rough Passage (85, 50); The Glittering Cave (85, 42); The Fire Gate (65, 74); The Hall of Fire (70, 74); The North Lava Ledge (75, 74); The South Lava Ledge (75, 82); The Temple of Riatha (75, 90); The Sorcerer's Workroom (80, 90).
- `trollmoore.jpg` — **Trollmoore.** 16 landmarks, each at percent across and percent down: The Cairn-Marked Verge (10, 37); Wind-Scoured Tussock Ridge (26, 37); The Sunk Cart-Track (10, 63); The Barrow-Slope (42, 37); The Reed-Choked Shelf (10, 90); The Sunken Causeway (26, 63); The Peat Mire (42, 63); The Drowned Alders (26, 90); The Bone-Strewn Hollow (42, 90); The Bog-Iron Seep (58, 63); Mouth of the Sunken Lair (58, 90); The Bog-King's Hollow (74, 90); Burial Chamber I — The Barrow Antechamber (42, 10); Burial Chamber II — The Hall of Bog-Kings (58, 10); Burial Chamber III — The Sunken Ossuary (74, 10); The Hidden Treasure Chamber (90, 10).
- `waste.jpg` — **The Waste.** 10 landmarks, each at percent across and percent down: The Bleached Threshold (10, 90); The Stripped Flats (10, 50); The Null-Wire Trench (37, 90); The Fractured Memory Seam (37, 50); The Half-Drawn Arch (10, 10); The Stripped Courtyard (37, 10); The Dead-Pointer Basin (63, 90); The Fused Bone-Heap (63, 50); The Glitching Ravine (63, 10); The Zero-Sector Core (90, 50).
- `toymakers-warehouse.jpg` — **The Toymaker's Warehouse.** 10 landmarks, each at percent across and percent down: The Shipping Dock (50, 90); The Barricaded Office (10, 90); Packing Aisle South (50, 74); The Crate Stacks (10, 74); Packing Aisle North (50, 58); The Paint & Lacquer Bay (10, 58); The Assembly Conveyor (50, 42); The Master Workshop (50, 26); The Dynamo Alcove (90, 26); The Prototype Showcase (50, 10).
- `pale-deep.jpg` — **The Pale Deep.** 8 landmarks, each at percent across and percent down: The Fungal Sinkhole (50, 90); The Spore-Lit Mushroom Forest (50, 70); The Crowded Cap-Thicket (10, 70); The Mycelial Causeway (50, 50); The Milky Spore-Pool (10, 50); The Gill-Vault (90, 50); The Whispering Nave (50, 30); The Spore-Lit Sanctum (50, 10).
- `iron-front.jpg` — **The Iron Front.** 11 landmarks, each at percent across and percent down: The Shell-Crater Drop (50, 90); Western Wire Trench (10, 90); No Man's Land — Centre Line (50, 77); Eastern Shell-Hole Approach (90, 90); West Machine-Gun Bunker (10, 77); Centre Machine-Gun Bunker (50, 63); East Machine-Gun Bunker (90, 77); Command Tunnel — Blast Gallery (50, 50); Command Tunnel — Signal Junction (50, 37); Command Tunnel — Sapper Chokepoint (50, 23); The General's Command Bunker (50, 10).
- `frostpeak-citadel.jpg` — **Frostpeak Citadel.** 6 landmarks, each at percent across and percent down: The Wind-Lashed Approach Ledge (50, 90); Checkpoint I — The Outer Gatehouse (50, 74); The Glacial Courtyard (50, 58); Checkpoint II — The Giant Barracks (50, 42); Checkpoint III — The Keep Watch-Hall (50, 26); The Execution Spire (50, 10).
- `midennir.jpg` — **Already drawn, but incomplete.** It shows the cave mouths only: no interiors for the drill hall or the warlord's headquarters.

## Item icons

One object, centred, on a transparent background. An icon also needs a line in `src/data/itemIcons.ts`.

- `t-shirt.webp` — **Faded T-Shirt.** A soft cotton shirt with a print washed past reading. It is yours, from before.
- `jeans.webp` — **Worn Jeans.** Blue jeans gone pale at the knees. The pockets are empty.

## Item icons that borrow another item's

These have a picture already, but it is also some other item's. Optional, and best done last.

- `chain-hauberk.webp` — **Chain Hauberk.** Mail to the knee, oiled and quiet. It is like wearing a cold river.
- `hide-boots.webp` — **Rough Hide Boots.** Hide with the hair still on. They were comfortable for the first owner, too.
- `fencing-gloves.webp` — **Fencing Gloves.** Thin kid with a padded back. They make your hand feel cleverer than you are.
- `duelist-gloves.webp` — **Duelist's Gloves.** Grey suede, one palm stained. They come as a pair and were lost one at a time.
- `rusty-blade.webp` — **Rusted Blade.** A short sword, pitted to lace by years underground. It would still open a door if you pushed hard enough.
- `gravedigger-gloves.webp` — **Gravedigger's Gloves.** Thick hide, black with soil that does not wash out. The grip is very good. It had to be.
- `earthen-hauberk.webp` — **Earthen Ringmail Hauberk.** Rings of fired clay, red and grey. They should have broken long ago, and have not been told.
- `warden-greaves.webp` — **Stone-Warden Greaves.** Cut from one grey boulder. Standing still in them is the easiest thing in the world.
- `ash-boots.webp` — **Ash-Walker Boots.** They leave footprints a moment late, and not always behind you.
- `goblin-bow.webp` — **Goblin Longbow.** A bow as tall as a goblin, badly made. There are no arrows worth the name, and until you learn to shoot it you can only hit with it.
- `surgeons-hammer.webp` — **Surgeon's Hammer.** A small, heavy hammer with a leather grip, kept very clean. It has chips of grey stone in the face.
- `cutter-gloves.webp` — **Woodcutter's Gloves.** Thick hide, split at the thumb and sewn up twice. Both of them are left hands, and they fit.
- `lieutenants-cuirass.webp` — **Lieutenant's Half-Cuirass.** The left half of a very good breastplate. The medals are bottle tops, and you find that you are proud of them.
- `horseman-boots.webp` — **Horseman's Boots.** Tall black boots. They leave hoof marks, and then they leave none.
- `snakeskin-wrap.webp` — **Blackwater Wrap.** Black skin with white diamonds. They show the way out of the sewers, and then the way out of other things.
- `chain-cuff.webp` — **Broken Cuff.** A steel cuff with three links left. The lock was not opened. It was outgrown.
- `troll-hide-boots.webp` — **Troll-Hide Boots.** Grey, warty and very warm. They heal.
- `brewers-girdle.webp` — **Brewer's Iron Girdle.** The top hoop of a barrel, with a buckle on it. It remembers being full.
- `champions-plate.webp` — **The Champion's Gilded Plate.** Gold over stone over nothing. It stands up when you put it down.
- `watchmans-halberd.webp` — **Watchman's Halberd.** Green and gold cord round the shaft. It comes down to bar the way a moment before you think of it.
- `mimic-buckle.webp` — **Patient Buckle.** A fine iron buckle on a strap. You have never seen it open its mouth, but your sandwiches have been going missing.
- `gold-monocle.webp` — **The Gentleman's Monocle.** A gold-rimmed monocle. You remember it. When you look through it, everything in the world has a small neat number, and you do not.
- `priestess-slippers.webp` — **Slippers of the Mother.** Black satin, with eight small silver bells. None of them rings.
- `masters-edge.webp` — **The Weaponsmaster's Edge.** A slim sword with no mark on it at all. It is already a little to the left.
- `obsidian-greaves.webp` — **Obsidian Greaves.** Black glass, and sharp at every edge. You can see yourself in them, running.
- `serpent-queens-belt.webp` — **Snakeskin Belt.** One long skin, shed in a single piece, with the head for a buckle. It tightens when somebody looks at you.
- `sloughed-boots.webp` — **Snakeskin Boots.** Soft grey scales, sewn with the grain so they grip the floor. They do not like being put down on cold stone.
- `winterkeeps-edge.webp` — **The Winterkeep's Edge.** A narrow sword of old blue ice with leather wound round one end. It has been in a hot church for a hundred years, and has not lost a drop.
- `hide-jack.webp` — **Hide Jack.** It gives some cover and creaks a little.
- `cloth-leggings.webp` — **Cloth Leggings.** It is made to move in.
- `oiled-leather-cap.webp` — **Oiled Leather Cap.** It is made to move in.
- `moth-silk-hood.webp` — **Moth-Silk Hood.** It is made to move in.
- `studded-coif.webp` — **Studded Coif.** It gives some cover and creaks a little.
- `blackened-coif.webp` — **Blackened Coif.** It gives some cover and creaks a little.
- `pot-helm.webp` — **Pot Helm.** It is very solid and very loud.
- `iron-greathelm.webp` — **Iron Greathelm.** It is very solid and very loud.
- `tempered-greathelm.webp` — **Tempered Greathelm.** It is very solid and very loud.
- `oiled-leathers.webp` — **Oiled Leathers.** It is made to move in.
- `shadow-leathers.webp` — **Shadow Leathers.** It is made to move in.
- `old-breastplate.webp` — **Old Breastplate.** It is very solid and very loud.
- `iron-cuirass.webp` — **Iron Cuirass.** It is very solid and very loud.
- `shadow-bracers.webp` — **Shadow Bracers.** It is made to move in.
- `silk-bracers.webp` — **Silk Bracers.** It is made to move in.
- `studded-bracers.webp` — **Studded Bracers.** It gives some cover and creaks a little.
- `blackened-vambraces.webp` — **Blackened Vambraces.** It gives some cover and creaks a little.
- `steel-rerebraces.webp` — **Steel Rerebraces.** It is very solid and very loud.
- `oiled-leggings.webp` — **Oiled Leggings.** It is made to move in.
- `shadow-leggings.webp` — **Shadow Leggings.** It is made to move in.
- `silk-leggings.webp` — **Silk Leggings.** It is made to move in.
- `studded-leggings.webp` — **Studded Leggings.** It gives some cover and creaks a little.
- `scale-leggings.webp` — **Scale Leggings.** It gives some cover and creaks a little.
- `blackened-greaves.webp` — **Blackened Greaves.** It gives some cover and creaks a little.
- `pot-iron-greaves.webp` — **Pot-Iron Greaves.** It is very solid and very loud.
- `iron-cuisses.webp` — **Iron Cuisses.** It is very solid and very loud.
- `steel-cuisses.webp` — **Steel Cuisses.** It is very solid and very loud.
- `splinted-gloves.webp` — **Splinted Gloves.** It gives some cover and creaks a little.
- `iron-gauntlets.webp` — **Iron Gauntlets.** It is very solid and very loud.
- `steel-gauntlets.webp` — **Steel Gauntlets.** It is very solid and very loud.
- `studded-boots.webp` — **Studded Boots.** It gives some cover and creaks a little.
- `iron-sabatons.webp` — **Iron Sabatons.** It is very solid and very loud.
- `steel-sabatons.webp` — **Steel Sabatons.** It is very solid and very loud.
- `rope-belt.webp` — **Rope Belt.** It is made to move in.
- `studded-belt.webp` — **Studded Belt.** It gives some cover and creaks a little.
- `iron-girdle.webp` — **Iron Girdle.** It is very solid and very loud.
- `cloth-wrap.webp` — **Cloth Wrap.** It is made to move in.
- `silk-wrap.webp` — **Silk Wrap.** It is made to move in.
- `studded-wristband.webp` — **Studded Wristband.** It gives some cover and creaks a little.
- `scale-wristband.webp` — **Scale Wristband.** It gives some cover and creaks a little.
- `iron-wristguard.webp` — **Iron Wristguard.** It is very solid and very loud.
- `wool-scarf.webp` — **Wool Scarf.** It is made to move in.
- `scale-gorget.webp` — **Scale Gorget.** It gives some cover and creaks a little.
- `iron-gorget.webp` — **Iron Gorget.** It is very solid and very loud.
- `steel-gorget.webp` — **Steel Gorget.** It is very solid and very loud.
- `plank-heater.webp` — **Plank Heater.** The common shape, flat-topped and pointed below.
- `iron-tower-shield.webp` — **Iron Tower Shield.** Tall enough to stand behind.
- `clubs-knuckleduster.webp` — **Clubs-Stamped Brass Knuckles.** Heavy brass knuckles stamped with a black club. Only a Clubs-suited hand can bear their weight.
- `clubs-cestus.webp` — **Clubs-Bound Iron Cestus.** Ribbed iron gauntlets etched with clubs along the knuckles, built for brawlers of the Clubs caste.
- `spades-slippers.webp` — **Spades-Stitched Felt Slippers.** Soft-soled dark slippers embroidered with a silver spade on each vamp.
- `spades-hood.webp` — **Spades-Cut Velvet Hood.** A deep shadow-dyed hood cut in the sharp silhouette of a spade.
- `diamonds-armguard.webp` — **Diamonds-Faceted Armguard.** A lozenge-shaped steel wrist-guard bossed with a cut-iron diamond.
- `diamonds-girdle.webp` — **Diamonds-Studded Girdle.** A broad leather-and-plate belt riveted with diamond-headed iron studs.
- `diamonds-hauberk.webp` — **Diamonds-Plate Hauberk.** Overlapping diamond-shaped steel scales wired over boiled leather.
- `gnome-village-1508.webp` — **A bat ring.** A ring in the shape of a bat lies here.
- `gnome-village-1504.webp` — **A gnome sword.** A gnome sword catches your eye.
- `ylsrim-leather-armor.webp` — **A suit of leather armor.** An ordinary suit of leather armor. It is worn on one's arms, torso and legs.
- `blizzard-pass-talisman.webp` — **Talisman.** A battered silver talisman has been dumped here.
- `blizzard-halls-scarlet-robe.webp` — **A Scarlet Robe.** A scarlet robe, neatly folded on the bench and left there.
- `blizzard-halls-black-robe.webp` — **A Black Robe with Silver Bolts.** A black robe with two silver lightning bolts down the back. It is hard to say what the owner thought of himself, but he thought it quite loudly.
- `blizzard-halls-shield.webp` — **A Heavy Painted Shield.** One shield has fallen from its nail. The paint shows a hero holding this shield, on which there is a smaller hero.
- `blizzard-halls-statuette.webp` — **A Small Gold Statuette.** A small gold figure of a priest, with both hands over his own eyes.
- `blizzard-halls-pointed-hat.webp` — **A Tall Pointed Hat.** A tall pointed hat, lying at the bottom of the pit. It is quite clean inside. It is best not to think about where the wizard went.
- `blizzard-halls-knife.webp` — **A Surgeon's Knife.** A small, curved knife, still very clean. It is the only clean thing in the room.
- `blizzard-halls-guardian-band.webp` — **The Guardian's Armband.** A band of cold light that closes round the arm and can be felt but hardly seen.
- `blizzard-halls-necklace.webp` — **A Beautiful Necklace.** A necklace of pale stones, laid out on black cloth as if for somebody who was expected.
- `blizzard-halls-storm-belt.webp` — **The Storm Giant's Belt.** It went round his wrist, or so it seems from the size of it. It hums before bad weather.
- `elemental-canyon-9201.webp` — **The Earth Ring.** A dark ring that seems to drink up the light around it.
- `elemental-canyon-9202.webp` — **A Stony Breastplate.** A breastplate cut from stone out of the deep earth. It is as warm as a wall in the evening.
- `elemental-canyon-9203.webp` — **A Fiery Dagger.** A dagger made of fire, with a handle that thoughtfully is not.
- `elemental-canyon-9204.webp` — **A Flame-Red Cape.** A cape of thin red stuff that moves like a flame, even when you do not.
- `elemental-canyon-9205.webp` — **The Wind Boots.** A pair of boots that look fast standing still.
- `elemental-canyon-9206.webp` — **A Hurricane Helmet.** A helmet that has come through a great many storms, and was the cause of some of them.
- `elemental-canyon-9208.webp` — **An Electric Shield.** A shield made entirely of something that buzzes.
- `elemental-canyon-9209.webp` — **An Icy Girth.** A broad belt of ice that bends and never melts.
- `elemental-canyon-9210.webp` — **A Waterfall Cloak.** A small waterfall, made up into a cloak. It falls all the time, and never gets to the floor.
- `elemental-canyon-9213.webp` — **Some platinum arm bands.** A pair of platinum arm bands, once worn by the Cyclops, lie here.
- `elemental-canyon-9214.webp` — **Some platinum leg bands.** A pair of platinum leg bands, once worn by the Cyclops, lie here.
- `elemental-canyon-9215.webp` — **Elemental wand of fire.** A fire wand lies forgotten on the ground.
- `sorcerer-tower-wand.webp` — **Wand.** It seems to be discharged.
- `sorcerer-tower-sceptre.webp` — **Sceptre.** The sceptre tapers to a narrow end, scarcely two inches in diameter, which seems scratched and worn away. Otherwise, the silver finish is perfect.
- `mahn-tor-2346.webp` — **A suit of ethereal plate.** A suit of shimmering plate rests here.
- `mahn-tor-2347.webp` — **An ethereal helm.** A shimmering helm rests here.
- `mahn-tor-2348.webp` — **An ethereal blade.** A shimmering blade lies here.
- `mahn-tor-2390.webp` — **Gauntlets of Ogre Power.** Heavy gauntlets of black iron, dwarf-made. Your hands feel larger inside them.
- `mahn-tor-2392.webp` — **A Thick Fur Cape.** A thick cape of grey fur that smells of smoke and somebody else.
- `mahn-tor-2361.webp` — **The White Pelt of a Yeti.** A heavy white pelt. Snow will not settle on it.
- `mahn-tor-2362.webp` — **A Kopesh Sword.** A bronze sword curved like a sickle, made for a bigger hand.
- `mahn-tor-2300.webp` — **Minotaur Combat Gloves.** Metal-plated gloves, cut for four thick fingers and laced down to fit five thin ones.
- `mahn-tor-2309.webp` — **Nightbringer.** A short black sword. Lamps burn lower near it.
- `mahn-tor-2314.webp` — **Dawnbringer.** A great white mace. It is always slightly warm, like a stone that has been in the sun.
- `mahn-tor-2318.webp` — **A Gnarled Magius Staff.** A gnarled staff with a claw at the top, closed around nothing.
- `mahn-tor-2324.webp` — **A Golden Holy Symbol.** A small holy symbol on a gold chain. It stands for all of them, as far as you can tell.
- `mahn-tor-2334.webp` — **Belrak's Huge Crossbow.** A crossbow as wide as a door. You can just about draw it with both feet.
- `mahn-tor-2336.webp` — **A Black Leather Hood.** A soft black hood, with the holes for the horns neatly sewn shut.
- `mahn-tor-2345.webp` — **Mahn-Tor's Great Axe.** The largest axe you have ever seen, and now it is yours. The haft is worn smooth by one pair of hands.
- `tarred-oilskin.webp` — **Tarred Oilskin Coat.** Heavy canvas boiled in linseed and pine tar, stiff enough to turn cold spray and sea-claws alike.
- `salt-cured-boots.webp` — **Salt-Cured Deck Boots.** Supple seal-leather boots with scored soles that grip wet granite without slipping.
- `whaler-harpoon.webp` — **Barbed Whaler Harpoon.** A heavy ash-shafted iron harpoon forged by Saltreach smiths to punch through thick sea-hide.
- `saltreach-gaff.webp` — **Saltreach Iron Gaff.** A stout oak pole tipped with a curved, razor-honed iron hook built for hauling sea-monsters onto the stones.
- `seneschal-buckler.webp` — **Barrow-Seneschal Buckler.** A peat-blackened bronze targe rimmed with bog-iron rivets, still cold from the burial mound.
- `jarl-greataxe.webp` — **Ashen Jarl's Greataxe.** A bearded funeral axe quenched in peat-water, its edge etched with drowned longships.
- `skald-torc.webp` — **Drowned Skald’s Torc.** Twisted bog-gold hammered thick around the collar, humming faintly whenever mist gathers.
- `peat-lich-band.webp` — **Signet of the Peat-Lich.** A black bog-oak ring inlaid with a sliver of cold bone that drinks warmth from the hand.
- `mire-hide-cuirass.webp` — **Troll-Hide Mire Cuirass.** Layered plates of cured bog-troll hide riveted over blackened iron, supple and stubbornly self-mending.
- `bog-king-cleaver.webp` — **Bog-King's Iron Cleaver.** A monstrous slab of bog-iron hammered to a jagged edge by Ulgath himself, heavy enough to split oak shields.
- `chitin-static-helm.webp` — **Static-Fused Chitin Helm.** Bleached beetle carapace welded seamlessly to cold iron where two broken templates collided.
- `waste-core-band.webp` — **Null-Sector Band.** A grey metallic ring whose inner edge flickers with faint hairline coordinates whenever a monster draws near.
- `null-spliced-blade.webp` — **Null-Spliced Edge.** A pale steel longsword sheared cleanly along a fault line in reality, humming with cold static.
- `waste-purge-medal.webp` — **Seal of the Purged Sector.** A heavy slate-and-silver medallion stamped with a zeroed sector clock, awarded for clearing every corrupted chimera from The Waste before reset.
- `porcelain-mask-helm.webp` — **Cracked Porcelain Doll-Mask.** A glossy painted porcelain visage riveted over dark iron plate, smiling faintly through a hairline fracture.
- `brass-gear-gauntlets.webp` — **Clockwork Brass Gauntlets.** Articulated iron-and-brass fingers linked by wound mainsprings that tighten a grip past human strength.
- `chunky-butcher-knife.webp` — **Chunky's Serrated Kitchen Knife.** A wickedly honed steel butcher’s blade stained with machine oil and red lacquer, still warm from an android doll’s brass grip.
- `geppo-chronometer.webp` — **Geppo's Master Chronometer.** A heavy brass pocket-chronometer gifted by Master Geppo after shutting down his rogue workshop and destroying Chunky.
- `pitchfire-torch.webp` — **Pitch-Fire Caver’s Brand.** An iron-caged brand packed with oil-soaked fungal pitch that burns with a steady, fierce flame — Pale Ones have no resistance against its fire.
- `ember-glass-spear.webp` — **Ember-Glass Fungal Spear.** A blackened iron pike tipped with volcanic glass that glows cherry-red on impact, searing straight through Pale One flesh.
- `spore-veil-cloak.webp` — **Mycelial Spore-Veil Cloak.** Woven from pale subterranean shelf-fungus fibres, deadening footsteps and dulling cold cavern drafts.
- `pale-chitin-cuirass.webp` — **Ossified Pale-Hide Cuirass.** Dense, chalk-white plates harvested from the deep caverns, strangely numb to steel yet warm to the touch.
- `sovereign-eye-ring.webp` — **Band of the Unblinking Eye.** A smooth ring of pale bone set with a huge, glassy black lens that seems to watch the dark behind you.
- `pale-sovereign-blade.webp` — **Tooth-Ringed Obsidian Edge.** A stark black cavern blade notched like a Pale One’s circular maw, taken from the fallen Pale Sovereign.
- `steel-trench-helm.webp` — **Shrapnel-Dented Trench Helm.** A wide-brimmed dull grey steel helmet creased by machine-gun grazing fire, strapped with mud-stiff leather.
- `trench-bayonet-rifle.webp` — **Mud-Caked Bolt Rifle.** A heavy walnut-and-steel bolt-action rifle fitted with a long fluted trench bayonet.
- `sapper-flak-cuirass.webp` — **Sapper Steel Trench-Plate.** Thick overlapping plates of blackened crucible steel issued to tunnel sappers storming machine-gun nests.
- `iron-general-sabre.webp` — **The Iron General's Officer Sabre.** A razor-honed cavalry officer’s sabre taken from the fallen commander of the Iron Front, its steel etched with trench maps.
- `iron-cross-medal.webp` — **Tarnished Iron Front Medallion.** A blackened iron campaign decoration recovered from the command bunker after silencing all three machine-gun nests and defeating the Iron General.
- `frostpeak-plate-cuirass.webp` — **Frost-Iron Giant Plate.** Massive plates of glacial-quenched iron reforged for a mortal frame, cold as the mountain summit.
- `giant-frost-maul.webp` — **Thrym's Glacial Execution Maul.** A colossal iron-banded war-maul rimed with eternal frost, wrested from Jarl-King Thrym atop Frostpeak Citadel.
- `frostpeak-oath-signet.webp` — **Astrid's Frostpeak Oath-Signet.** A carved silver mountain-signet gifted by Prisoner Astrid for cutting through the giant checkpoints and saving her before the axe fell.
- `heavy-purse.webp` — **Heavy Purse.** A heavy purse with a lead seal. The coins in it have not been counted lately.
- `fat-purse.webp` — **Fat Purse.** A purse as fat as a goose, tied with a dead king’s ribbon.
- `blizzard-halls-silver-key.webp` — **A Small Silver Key.** A small silver key from the robing room. The wards are in the shape of an eye.
- `blizzard-halls-red-wand.webp` — **A Long Red Wand.** A long red wand, with a drawbridge of fire etched down one side of it, half open.
- `sorcerer-tower-red-candle.webp` — **Candle.** A red candle burns here, emitting a soft flickering flame.
- `sorcerer-tower-blue-candle.webp` — **Candle.** A blue candle burns here, emitting a soft flickering flame.
- `sorcerer-tower-green-candle.webp` — **Candle.** A green candle burns here, emitting a soft flickering flame.
- `sorcerer-tower-staff.webp` — **Staff.** You attempt to decipher the runes. They seem to be some kind of protective spell, maybe against other magical items.
- `mahn-tor-2350.webp` — **The Keep Key.** A plain iron key, stiff with frost, from the chain around the Gatekeeper's neck.
- `mahn-tor-2382.webp` — **A Ring of Coloured Keys.** Eight small keys on an iron ring: red, black, white, brown, yellow, maroon, green and grey.
- `mahn-tor-2359.webp` — **A Runed Key.** A small stone key, cut all over with runes that match nothing you can read.
- `frostpeak-gate-key.webp` — **Giant Iron Gatehouse Key.** A forearm-long iron key pried from Gate-Captain Skaldor, forged for the Outer Portcullis of Frostpeak Citadel.
- `frostpeak-barracks-key.webp` — **Jarl’s Bastion Key.** A frost-rimmed bronze key taken from Barracks-Jarl Hrimnir, fitting the heavy Inner Bastion Gate.
- `frostpeak-warden-key.webp` — **Warden’s Spire Key.** A jagged black-iron key carried by Jailer-Giant Varg, unlocking the iron doors to the Execution Spire.

## Rooms to check

These have a picture, drawn before the room was renamed and rewritten. Redraw any that no longer fits.

- `upper.jpg` — **Watchtower Belfry.** Drawn when it was "Watchtower Upper Floor". Now: Broken windows ring the high belfry, letting in a cold draft that never moves the dust on the beams. Beneath a great bronze bell whose rope sways in still air, a towering Warden in dented plate stands motionless until your boot touches the top step.
- `graveyard-end.jpg` — **Chapel Forecourt.** Drawn when it was "In front of the Chapel". Now: An open gravel forecourt flanked by weeping old oaks and twin tombs dead-ends before an ivy-choked stone chapel whose reinforced oak door remains sealed against the encroaching graveyard silence.
- `chapel.jpg` — **Desecrated Chapel.** Drawn when it was "Inside the Chapel". Now: Mildewed pews and tarnished brass candlesticks stand scattered within the shadowy chapel walls amidst fallen plaster and rotting timber. Crouched near the altar, a bloated ghoul raises bloodied talons as the hinges groan.
- `arachnos-edge.jpg` — **Web-Forest Edge.** Drawn when it was "The Edge of the Web-Forest". Now: Pine branches droop under heavy curtains of sticky white gossamer as the forest closes in, muffling all woodland sounds into deadened stillness.
- `arachnos-threads.jpg` — **Tangled Threads.** Drawn when it was "The Threaded Hollow". Now: Thick cables of gray silk span the gap between ancient trunks like tripwires. Chittering mandibles clack above the canopy as bloated arachnids scuttle across trembling strands.
- `arachnos-lair.jpg` — **The Web-Lair.** Drawn when it was "The Queen's Lair". Now: A cavernous cocoon of sheet-web suspends calcified prey and hollowed armor plates above the forest floor. In the center of the web ceiling, multiple crimson eyes burn through the gloom as an enormous arachnid descends with unnerving grace.
- `plains-cross.jpg` — **The Grand Crossroads.** Drawn when it was "The Crossroads on the Plains". Now: Two old imperial roads meet here, and nobody has mended either since the empire. A tall signpost stands at the centre, grey with weather, its arms pointing to more places than you knew there were. The wind comes across the plains with nothing to stop it.
- `miden-trail.jpg` — **The Rutted Path.** Drawn when it was "The Trail to Miden'Nir". Now: You are in a light forest.
- `miden-inn.jpg` — **The Burned Woodsman's Inn.** Drawn when it was "The Front of the Inn". Now: You are standing on a well-worn path which opens into a clearing. An old, wooden building is here, burned out, with a little smoke still coming from its chimney. A painted sign is visible on the porch.
- `miden-deep.jpg` — **The Iron Canopy.** Drawn when it was "The Miden'Nir". Now: The forest is deep here and the wind blows through the trees and through your hair. However, the southern path places you even deeper in the wood.
- `miden-crossroads.jpg` — **The Beating Clear.** Drawn when it was "A Crossroads in the Forest". Now: Here footworn paths meet, leading north, south and east. The trees seem to be closing in on you at this point, and you can barely see the sky through the thick branches above your head.

/**
 * What to draw, for things whose words in the game do not say enough to draw from: the text is filler, is about
 * rules or smells, or is shared with another room. `scripts/art-list.mjs` uses these before the game's own words.
 *
 * Same rules as subjects.mjs: plain sentences naming what is there, and nothing about style, medium or mood.
 * Once a picture is drawn its brief can go.
 */
/** Rooms and creatures can share an id (both come from the old area files), so they are kept apart. */
export const ROOM_BRIEFS = {
  // The Gothic Temple, rooms.
  'gothic-ledge': 'A rock ledge as wide as a cart along the lip of a bottomless underground chasm. A rope bridge leaves from its far end toward a tall black Gothic church spire that rises out of the dark on the other side.',
  'gothic-bridge': 'A long sagging bridge of planks and rope over a black chasm, seen from one end. A smooth winding groove is worn down the middle of the planks, and a few planks halfway across are rimed with thin frost, their rope hung with small icicles. The black church stands at the far end.',
  'gothic-garden': 'A dead garden of black grass crowded with life-size stone people, caught running, shielding their faces and falling, none on a pedestal. One is a robed mage with an arm flung out. The pointed porch of a Gothic church stands behind them.',
  'gothic-yard': 'A small churchyard inside a spiked iron fence, its old headstones leaning together. Every grave has been dug open from below and holds a nest of ash with a coiled hollow pressed in it. One headstone is much taller than the rest.',
  'gothic-porch': 'A deep Gothic church porch, pointed arches set one inside another. The great double doors are hung with three layers of stitched animal hides, and a bronze plaque is bolted to the wall beside them.',
  'gothic-nave': 'The long nave of a Gothic church with ribbed vaults. Two rows of iron braziers burn the broken pews, and long shed snakeskins hang from the gallery like banners.',
  'gothic-belfry': 'The inside of a stone church spire with a huge bronze bell wrapped in blankets and tied with cord. Narrow window slits ring the wall, a sheaf of arrows stacked under each.',
  'gothic-crossing': 'The crossing of a Gothic church, four enormous clustered pillars under a high vault. The floor between them is one big mosaic of hooded monks carrying a great ice stone, bordered by stiff snakes with women’s faces.',
  'gothic-baptistery': 'An eight-sided tiled chapel filled by a huge round marble font raised on short stone legs and brim-full of dark water, steam drifting off the still surface. Logs glow on the floor in the gap underneath it. Thin wet trails wind across the tiles.',
  'gothic-scriptorium': 'A medieval Gothic writing room under low ribbed vaults, with two rows of slanted wooden desks and a weathered stone statue of a hooded monk bent over each, quill in hand. The shelves are empty and burnt, and in front one thick book is chained to a lectern with a knife driven through it.',
  'gothic-choir': 'A medieval Gothic choir under high pointed arches. Tall carved wooden stalls with spired canopies face each other across a strip of carpet, and in every stall stands a weathered grey stone statue of a hooded monk with its mouth open, chipped and cracked. A music stand is in the middle, and a stair goes down behind.',
  'gothic-cloister': 'A covered Gothic walk round a square of dead grass littered with half-carved statues, chisels and a mallet. The far side is thick with white frost round a small low door, and snake tracks in the dirt stop short of it.',
  'gothic-winter-cell': 'A bare stone cell furred all over with frost. A boulder of clear ice as big as a cow stands on an altar with a small light inside it, and a long oak casket rimed with ice lies at its foot.',
  'gothic-crypt': 'A low vaulted crypt running back into darkness, a stone bishop lying on each tomb. Squat iron stoves stand glowing between the tombs, joined by pipes, and a bronze arch opens at the far end.',
  'gothic-hatchery': 'A low brick vault full of long rows of copper warming pans, each holding a leathery egg the size of a pumpkin with a small name card. One tray by the door is cold, its eggs split, with a black ribbon laid over them.',
  'gothic-sanctum': 'A round ancient chamber lined with tall mirrors, every one turned to face the wall. In the middle furs and small fires are heaped round a throne built of broken stone saints.',

  // Midgaard and the marches.
  'midgaard-arena': 'A sunken oval fighting pit of raked pale sand, ringed by weathered limestone tiers. A heavy iron gate is set in the far wall and a brass bell hangs from a post beside the sand.',
  'mezzanine-landing': 'A small stone landing halfway up a spiral stair in an old tower, lit by narrow arrow slits. A long fresh scrape runs across the floor where something heavy has been dragged.',
  'cemetery-ne': 'Weathered headstones leaning in thistles on a gentle rise, draped in damp moss, with a drag trail through the dirt between them.',
  'cemetery-sw': 'Stone tombs split apart by the thick roots of an old oak that burst up through the flagstones, two of the graves standing open.',

  // Saltreach: four rooms share one text in the game.
  'saltreach-verge': 'The edge of an ancient oak wood by the sea, the last trees bent hard inland and crusted with salt. Wind-flattened bracken and sea grass run down toward grey water.',
  'saltreach-square': 'The green of a tiny fishing village: a patch of salt-bitten grass with a stone well and an iron fire basket, ringed by low stone cottages with turf roofs and bolted shutters.',
  'saltreach-headland': 'A narrow footpath climbing through wind-bent bracken along a bare sea headland, a cliff edge on one side and a fishing village small in the bay below.',
  'saltreach-causeway': 'A long sea-wall of huge worn granite blocks, its top slick with weed, waves breaking over one side and still grey harbour water on the other.',

  // The sewers and the orcs: shared or misplaced text.
  'sewer-weir': 'A low brick sewer chamber where black water slides over a long stone weir into a lower channel. An iron rung ladder climbs the wall to a round shaft.',
  'sewer-dry-cistern': 'A round brick cistern drained dry, with a cracked mud floor, high-water stains on the wall, a tool rack, and an iron rung ladder going up to a hatch.',
  'orc-shrine': 'A collapsed timber watch post built into a wall of spiked logs and wire, with a row of poles carrying skulls that all face inward.',
  'ravine-ledge': 'A narrow shelf of wet shale on the lip of a ravine filled with mist, with broken wagons just visible at the bottom.',
  'cave-cistern': 'A dripping limestone cave with a wide natural stone basin of black water in the middle and a rough passage leading on behind it.',

  // Keep of Mahn-Tor: rooms that say little or repeat.
  'mahn-tor-2301': 'A narrow path between huge leafless skeletal trees that meet overhead, a few thin shafts of light falling on the bare forest floor.',
  'mahn-tor-2302': 'A small round clearing where three forest paths meet, lit from a gap in the trees. Letters have been scrawled in blood in the dirt at its centre.',
  'mahn-tor-2303': 'The last trees of a dark wood on one side and open rocky foothills on the other, a path crossing from one to the other.',
  'mahn-tor-2304': 'A small path squeezed between close black trunks under a solid roof of branches, choked with moss and dead needles.',
  'mahn-tor-2305': 'A forest path turned to a wet quagmire, deep footprints filling with water, dark trees on both sides and a swampy track branching off.',
  'mahn-tor-2306': 'A bend in a forest path: dank ground and reeds ahead, and stony hills beyond the trees to one side.',
  'mahn-tor-2308': 'A rough stony path winding between low bare rocky hills.',
  'mahn-tor-2309': 'A steep path of loose broken rock climbing out of dark trees toward bare hills, with a slide mark where somebody fell.',
  'mahn-tor-2310': 'A steep hillside of broken rock and boulders with a faint climbing track picking its way up.',
  'mahn-tor-2311': 'Bare foothills of rock and dry dirt with a few scraggly bushes and weather-beaten trees.',
  'mahn-tor-2312': 'A flat shelf of ground at the edge of steep foothills, old bones scattered on it, with a narrow pass cutting down the far side.',
  'mahn-tor-2313': 'Barren foothills of boulders and dead plants under an empty sky.',
  'mahn-tor-2317': 'A clifftop at the end of the foothills, sea birds nesting in the rocks, with a rocky shore and a wide ocean far below.',
  'mahn-tor-2319': 'A bare rocky summit worn smooth by wind, looking down on a rough shore with breaking waves.',
  'mahn-tor-2327': 'A damp track leading under thick trees into a black swamp, with pale gas hanging over the water.',
  'mahn-tor-2328': 'A soggy swamp path between round pools of quicksand and heaps of rotting plants.',
  'mahn-tor-2329': 'A treacherous swamp with gas bubbling up and mist over the ground, huge gnarled trees hung with moss closing out the sky.',
  'mahn-tor-2330': 'A raised bend of firm ground in a swampy path, looking out over a wide dark swamp filled with mist.',
  'mahn-tor-2331': 'A path that vanishes under murky knee-deep water and sludge between swamp trees.',
  'mahn-tor-2332': 'Mountain mist so thick that ground and sky run together, with only a few stones of a path showing.',
  'mahn-tor-2333': 'A wall of thick mist with the dim shape of one dead tree in it.',
  'mahn-tor-2335': 'Marsh mud with one line of deep bootprints going into a blinding white mist.',
  'mahn-tor-2337': 'Dense mist lying ankle deep over wet moss, small child-size footprints crossing it.',

  // Tower of the Sorcerer.
  'sorcerer-tower-black': 'A small dark round store room of black stone, its far wall shelved to the roof with jars, bundles of herbs and bones.',
  'sorcerer-tower-wraith': 'A cold bare cell of black stone with empty iron collars and chains bolted to the wall, and frost on the floor in the shape of a figure.',
  'sorcerer-tower-levitation': 'The bottom of a tall bare black stone shaft, looking up at a small lit opening in the ceiling. Dust and a loose page float upward in the middle of it.',
  'sorcerer-tower-ledge': 'A narrow stone window ledge high on the outside of a black tower, an open window beside it and a tiny courtyard far below.',
  'sorcerer-tower-ante': 'A small ante-room of dark flagstones with sparks jumping between two iron posts that flank a heavy door.',

  // Redferne's Residence.
  'redfernes-residence-7901': 'One end of a vast dim hall in a grand house, a large framed portrait on the wall and a tall oak door at the end.',
  'redfernes-residence-7904': 'The far end of a huge hall, in the shadow beneath a grand wooden staircase, with doors to either side.',
  'redfernes-residence-7906': 'A large old kitchen with a cold hearth, hanging copper pans and a long table of half-eaten meat and bread with crumbs trailing off the edge.',
  'redfernes-residence-7909': 'The middle of a grand wooden staircase with carved banisters, climbing out of sight both ways.',
  'redfernes-residence-7910': 'A dark windowless strongroom, heaps of coins and gilt cups dimly catching light from the open door.',
  'redfernes-residence-7912': 'A stone balcony on a mansion that stands on a cloud, looking down on a whole country of valleys, rivers and tiny towns.',
  'redfernes-residence-7918': 'A gigantic iron chain, each link bigger than a person, rising from the hills far below into gathering clouds.',

  // Elemental Canyon.
  'elemental-canyon-9238': 'A crucible chamber of blackened rock: a round pit of tall blue-white flame in the middle with a metal-banded stone pylon rising out of it, molten slag in troughs along the walls.',
  'elemental-canyon-9203': 'Old stone burial cairns on a mountainside under the peak, dry bones showing between the stones, with a stack of crates and a brass scale set up among them as a stall.',
  'elemental-canyon-9255': 'A colossal crater of glassy black rock on a mountain top. Four glowing troughs run in from its edges and meet in the middle over cracked bedrock, scored with huge claw marks.',

  // Blizzard Pass: four rooms share one text in the game.
  'blizzard-pass-pass': 'The snowline on a mountain road, brown plains behind and deep snow ahead, with a window cut in the cliff beside the road and frozen crags above.',
  'blizzard-pass-elemental': 'An ancient square temple under a glacier, ice for a roof. Four big stone reliefs on the walls show a flame, a wave, a mountain and a whirlwind.',
  'blizzard-pass-snow-temple': 'A small open temple of snow-covered stone on a mountainside, a surveyor’s pack and ice pick propped by a pillar, and a smooth ice chute dropping away at the back.',
  'blizzard-pass-e-pass': 'The end of a high snowy pass where the snow thins to wet grass, with a green valley of oaks opening out below.',
  'blizzard-pass-blizzard': 'A blinding whiteout of driving snow, with one leaning marker post just visible.',
  'blizzard-pass-pass3': 'A fork in a snowy mountain pass, one way climbing to a ridge and the other dropping out of sight, snow blowing across both.',

  // Ylsrim.
  'ylsrim-tower': 'The open top of a mud-brick desert watchtower with a low parapet, a big wheel of bronze and slate on a stand in the middle, and scrub and dunes to the horizon.',
  'ylsrim-kaliid3': 'A street of pale sandstone beside a tall church with heavy cedar doors, fine sand drifted against its foot.',
  'ylsrim-kaliid5': 'A wide desert street under strings of dried palm banners, with practice staves stacked by the arched door of a fighters’ hall.',
  'ylsrim-kaliid6': 'A desert street along the thick blank mud-brick wall of a bank vault, small whirls of dust at its foot.',

  // Gnome Village: rooms whose text has design notes caught in it.
  'gnome-entrance': 'A dusty lane climbing into a village of small round-roofed cottages, all alike, with a low gate at the bottom.',
  'village-green': 'A small village green with a tarnished brass sundial in the middle, ringed by round-roofed cottages.',
  'mine-adit': 'The mouth of a small mine shored with cedar timbers, iron spikes and a set of narrow rails running in over wet slate.',
  'drainage-sump': 'A low mine chamber ankle deep in rusty water, with round brass grates in the floor and copper suction pipes up the walls.',
  'flooded-seam': 'A flooded mine drift with half-sunk ore carts and slick slate ledges, and a bright vein of copper ore in the wall above the water.',
  'ventilation-shaft': 'A tall narrow mine shaft with huge leather and brass bellows pumping beside a thin plank catwalk.',
  'ore-gallery': 'A vaulted granite mine gallery with two lines of cart rails, small ore carts on them, and veins of copper ore in the walls.',
  'slag-switchback': 'A zigzag ramp of crushed granite in a mine, with tipped-over slag barrows and rusted lantern hooks along it.',
  'blasting-locker': 'A slate-lined mine alcove stacked with small sealed powder kegs, a brass assay scale on a shelf.',
  'hoist-platform': 'A plank platform with big iron cable winches on the edge of a deep mine chamber, a suspended catwalk crossing to the far side.',
  'mine-shaft': 'A huge round chamber bored out of solid rock, spiral drill grooves all the way up its walls and heaps of broken stone on the floor.',
  'mouse-meadow': 'A wide field of very tall grass with narrow mouse runs all through it, and a throne of sticks and bent spoons in a trampled ring at its centre.',

  // Rooms whose text names the monsters in them; the picture is of the empty place.
  'waste-core': 'A ring of snapped black monoliths round a sunken circular stone floor cut with an immense clock face whose hands both point to zero.',
  'pale-nave': 'Two rows of towering bone-white mushroom stalks like church columns, framing a wide cave aisle that leads to a bright round dais.',
  'pale-sanctum': 'A vast round cavern roofed by one colossal glowing mushroom cap, with a raised round dais of white fungus in the middle and a smaller one to each side.',
  'toymaker-boss-stage': 'A raised velvet display stage under a cracked glass skylight, ringed by smashed glass cases, with a child’s wooden chair slashed with knife marks in the middle.',
  'toymaker-office': 'An office behind a glass partition over a factory floor, drafting tables shoved up against the glass as a barricade, with blueprints, calipers and one oil lamp on a workbench.',
  'iron-front-tunnel-1': 'A concrete tunnel shored with timber going down under a hill, a blown steel bulkhead hanging open at its mouth and caged lamps along the ceiling.',
  'iron-front-hq': 'A reinforced concrete war room deep underground, a long map table covered in small flags under one brass lamp, with a field telephone and an officer’s chair.',
  'frostpeak-outer-gate': 'Massive granite arches round a giant portcullis of wrist-thick iron bars with an enormous lock, snow blowing through it.',
  'frostpeak-ledge': 'A narrow stone switchback cut into a sheer icy summit, giant granite ramparts and a great iron horn on the ridge above.',
  'frostpeak-watch-hall': 'A narrow frost-crusted stone gallery winding up inside a fortress, heavy chains hanging from wall rings, ending at a giant black-iron door.',
  'frostpeak-spire': 'A round granite platform on a mountain top above the clouds, ringed by jagged ice, with a frosted stone execution block and broken chains in the middle.',
};

/** Monsters and people. */
export const FACE_BRIEFS = {
  // The Gothic Temple, monsters.
  'naga-hatchling': 'A young cobra-person covered all over in small wet scales. A wide flared cobra hood frames a round smiling scaled face with no nose, only two slits, big eyes with upright slit pupils, and two long thin fangs unfolding from the mouth. The neck is as thick as the head, the neck of a snake.',
  'naga-acolyte': 'A lean cobra-person covered in dark grey scales, a wide flared cobra hood on each side of a narrow scaled snake face with slit eyes and a forked tongue. A torn fur-lined priest’s surplice hangs from scaled shoulders, and one clawed scaled hand holds up a curved knife.',
  'naga-temple-guard': 'A massive cobra-person, heavy wide hood flared, the blunt face of a pit viper with a broad jaw, slit eyes and fangs. Thick overlapping scales like roof slates armour the neck and shoulders, cracked across one shoulder. A carved wooden church door is held in front as a shield.',
  'naga-cantor': 'A very old white cobra-person, ragged pale hood flared wide, a wrinkled scaled snake face lifted in song with eyes closed, jaws stretched open far too wide to show two long fangs and a forked tongue. A long scaled snake’s neck rises out of a rotten choir robe.',
  'veiled-medusa': 'A tall woman with smooth stone-like skin in a long grey veil, small snakes pushing at the cloth from inside. Her chalk-dusted hand lifts one corner of it.',
  'medusa-archer': 'A medusa with a head of alert snakes all looking different ways, wrapped in two coats and a blanket, drawing a horn bow with a stone-tipped arrow.',
  'medusa-sculptor': 'A heavily muscled medusa with snakes tied back in a kerchief, in a leather apron white with stone dust, a chisel in one hand and a large mallet in the other.',
  'naga-brood-warden': 'A gigantic cobra-woman with a huge flared hood patterned like a pair of eyes, a broad scaled face with slit pupils and bared fangs, four thick scaled arms, a black ribbon tied round one, two of her hands gripping long-handled round copper pans.',
  'gorgon-abbess': 'A stern gorgon in a black nun’s habit with a conductor’s baton raised, the snakes of her hair braided up into a crown. Her eyes are just opening.',
  'gorgon-queen': 'A regal gorgon queen seated among small fires, heavy furs sliding from her shoulders, a hundred snakes rising from her head to stare at the viewer, and coils of her enormous snake body looped behind the throne.',
  'dying-warden': 'A wounded knight in dented mail sitting against a rock with a shield across the knees, calm and tired. Everything below the waist has turned to cracked grey stone.',

  // Monsters whose text is filler.
  'ylsrim-traveler': 'A lean middle-aged desert traveller in a patched dusty cloak and headscarf, a pack on one shoulder, looking sideways.',
  'ylsrim-max': 'A stout bald armourer in a leather apron over bronze scale mail, a breastplate held under one arm.',
  'ylsrim-shiela': 'A strong weathered woman smith with rolled sleeves and a bright headscarf, a curved scimitar resting on her shoulder.',
  'ylsrim-priest': 'A tall, very upright high priestess in plain heavy robes and a basalt sun pendant, one hand raised as she speaks.',
  'ylsrim-roshd': 'A giant of a warrior with long brown hair streaming behind him and enormous arms, in worn dirty battle armour.',
  'ylsrim-segata': 'A stocky, strongly built martial arts master in a plain belted wrap, both open hands held ready.',
  'blizzard-pass-yeti': 'A huge shaggy white yeti rearing up with its arms raised, ice in its fur and its mouth wide open.',
  'blizzard-pass-seamas': 'A small sly leprechaun with a pointed beard, a battered buckled hat and an evil grin, snow on his shoulders.',
  'elemental-canyon-9201': 'A weather-beaten mountain climber in a fur-collared coat, coils of rope over one shoulder and an ice axe in hand.',
  'elemental-canyon-9236': 'A skinny little horned imp with bat ears, clutching a stolen purse to its chest and smirking.',
  'elemental-canyon-9202': 'A hulking cyclops with one huge eye and broken teeth, an iron-studded club over its shoulder and a bone in its other hand.',
  'elemental-canyon-9203': 'A tiny lopsided elemental, a knee-high figure of mud, spark and breeze that has not quite held together.',
  'elemental-canyon-9205': 'A small elemental the size of a child, a rough figure of whirling pebbles and flame with two bright eyes.',
  'elemental-canyon-9206': 'A man-sized elemental of stone slabs and running water with flame showing in the joints.',
  'elemental-canyon-9207': 'A towering elemental of boulders, fire, spray and wind, filling the view, with a cracked stone face.',
  'elemental-canyon-9204': 'A tall guardian figure split into four quarters, one of fire, one of water, one of stone and one of whirling air, standing with its arms crossed.',
  'elemental-canyon-9232': 'A cult warrior in a hooded striped robe over light armour, four stones hung round the neck, a drawn dagger in each hand.',
  'elemental-canyon-9216': 'A single snowflake the size of a dinner plate floating upright, razor-edged, with a faint unfriendly face in its centre.',
  'elemental-canyon-9223': 'A fist-sized ball of hard light hanging in the air, thin arcs of energy circling it.',
  'elemental-canyon-9222': 'A drifting bank of mist drawn together into the rough shape of a head and reaching hands, water dripping from it.',
  'elemental-canyon-9231': 'An elderly magician in a travel-worn robe with a flame in one palm and a ball of water in the other, a map stuffed in his belt.',
  'elemental-canyon-9220': 'A squat four-legged beast of cracked black rock with molten lava showing in every crack and dripping from its jaws.',
  'elemental-canyon-9233': 'A thin elegant illusionist in a high-collared coat, shimmering ghost copies of his own face curling up from his fingertips.',
  'elemental-canyon-9219': 'A quivering blob of clear acid as big as a dog, sparks running through it and the stone smoking beneath it.',
  'elemental-canyon-9217': 'A living pebble the size of a fist with two small eyes and stubby legs, standing its ground.',
  'elemental-canyon-9221': 'A hulking figure of wet mud with long dripping arms and two dark holes for eyes.',
  'elemental-canyon-9224': 'A whirling column of dust and grit with two hollow eyes and a wide open mouth.',
  'elemental-canyon-9226': 'A tall roaring flame with a half-formed human face and figure trapped inside it, pressing to get out.',
  'elemental-canyon-9227': 'A floating horseshoe of black lodestone bigger than a person, swords, nails and armour stuck all over it, with a humanoid figure held helpless in its pull.',
  'elemental-canyon-9234': 'A stooped alchemist hung with pouches of herbs and glass flasks, goggles pushed up, a smoking flask ready to throw.',
  'elemental-canyon-9214': 'A puddle that has risen up in the middle into a small watery head and shoulders with a resentful look.',
  'sorcerer-tower-cat': 'A sleek black cat staring straight out of deep shadow, with bright eyes and a small silver sigil on its collar.',
  'sorcerer-tower-wraith': 'A wraith pouring out of the dark like smoke, with a hollow hooded face, long thin hands, and a broken chain round its neck.',
  'mahn-tor-2305': 'A thin wisp of mist that has grown a childlike face and small grasping hands.',
  'redfernes-residence-7900': 'A powerful, kindly smiling knight in white and silver plate with a long cloak, resting both hands on an upright greatsword.',
  'sorcerer-misfire': 'A tangled knot of hard light hanging in the air, broken runes and bolts spitting out of it at all angles.',
  'mahn-tor-hill-ogre': 'A huge heavy-browed ogre in rough hides carrying a boulder under one arm.',
  'mahn-tor-bog-lurker': 'A figure made of swamp sitting up out of black water, weed hanging over a wide hungry face.',

  // People.
  'surveyor-halv': 'A frost-bearded surveyor in a thick fur-lined coat leaning on an ice pick, squinting into the distance.',
  grimbottle: 'A gnome scientist in two pairs of spectacles, his fingers black with ink, hunched over a ledger with a measuring rule.',
};

/** Rooms that already have a picture, drawn for the name it had before. Check each against its new text, and redraw if it no longer fits. */
export const REPAINT = {
  upper: 'Watchtower Upper Floor',
  'graveyard-end': 'In front of the Chapel',
  chapel: 'Inside the Chapel',
  'arachnos-edge': 'The Edge of the Web-Forest',
  'arachnos-threads': 'The Threaded Hollow',
  'arachnos-lair': "The Queen's Lair",
  'plains-cross': 'The Crossroads on the Plains',
  'miden-trail': "The Trail to Miden'Nir",
  'miden-inn': 'The Front of the Inn',
  'miden-deep': "The Miden'Nir",
  'miden-crossroads': 'A Crossroads in the Forest',
};

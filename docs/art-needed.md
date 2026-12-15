# Art still needed

Checked against the game data on 2026-12-15. Every entry plays with a borrowed picture until its own file is put in place.
The file name must match exactly; the game then uses it with no code change.

| What | How many | Size | Folder |
| --- | --- | --- | --- |
| Monster portraits | 147 (15 bosses, 32 mini-bosses) | 640×640 JPG | `public/images/mobs/` |
| People portraits | 8 | 640×640 JPG | `public/images/people/` |
| Room pictures | 289 | 1024×416 JPG | `public/images/rooms/` |
| Rooms to check | 11 | 1024×416 JPG | `public/images/rooms/` |
| Area maps | 12 | 1024×768 JPG | `public/images/maps/` |

Suggested order: bosses, mini-bosses, people, other monsters, then rooms an area at a time. Item, skill and draught icons
and the portrait frames are done.

## Style, for every picture

The black-and-white interior illustration of 1980s fantasy role-playing books. Full rules: `docs/art-direction.md`.

- Charcoal, pen and ink with dense cross-hatching. Solid blacks, a wide range of soft greys, large areas of grey haze.
- One hard light from one side. Low or tilted viewpoints.
- Pure black, white and grey: no sepia, no cream paper, no tint. A colour named below is there for the mood only.
- No words, numbers, signatures or borders in the picture. Where the text mentions the mark 10023, suggest it with faint scratches.
- **Portraits:** one subject, close up, head and shoulders (the whole body for a small creature), readable at 64 pixels.
  Copies of a monster share one picture.
- **Rooms:** wide view at eye level, no people or monsters even where the text mentions them, since portraits are laid on top.
  Keep the bottom third quiet.

## Monster portraits

### Midgaard (8)

- `arena-wave-5.jpg` — **The Grand Pit-Champion**: BOSS. The reigning Grand Champion of the Midgaard Arena strides into the centre of the sand in burnished helm and scarred plate, two levels stronger than your prime. The entire amphitheatre erupts. Defeat the final wave without resting to claim the arena’s richest loot.
- `arena-wave-4.jpg` — **The Arena Blood-Gladiator**: MINI-BOSS. A scarred, broad-chested gladiator steps out of the iron gate hefting a spiked war-axe, pushing past your own level with brutal momentum. The crowd rises to its feet. Only one final champion stands behind this wave.
- `arena-wave-1.jpg` — **An Arena Pit-Fighter**: A wiry sand-dusted pit-fighter circles with a notched shortsword and scarred buckler, testing your guard for the crowd. Cheers rumble down from the stone tiers. The first of five relentless arena waves.
- `arena-wave-2.jpg` — **An Arena Blade-Dancer**: A swift, lean duelist in oiled leather darts across the arena sand, twirling twin curved knives. The crowd leans forward as the second wave closes in. No breath is given between rounds.
- `arena-wave-3.jpg` — **An Arena Iron Halberdier**: An armoured pit-veteran marches out in banded steel, swinging a long iron halberd to match your own pace. Sand sprays beneath heavy iron sabatons. Matched dead-even to your level, this is the midpoint of the five-wave gauntlet.
- `watch-recruit.jpg` — **a Watch Recruit**: A young recruit of the Watch in a padded coat, holding a blunted blade the wrong way round, then the right way. The straps of the borrowed jerkin keep slipping. The recruit counts under their breath between swings.
- `watch-shieldbearer.jpg` — **a Watch Shieldbearer**: A broad guard behind a practice kite shield, content to let you hit it all day. The rim is notched all the way round. Only the eyes show over the boss, and they are patient.
- `watch-pikeman.jpg` — **a Watch Pikeman**: A lean guard with a long ashwood pike, who keeps you exactly as far off as they like. The butt of the pike rests in a well-worn hollow. The point never stops tracking your chest.

### The Western Marches (4)

- `hollow-bell-warden.jpg` — **the Hollow Bell-Warden**: MINI-BOSS. A towering Warden in dented plate, motionless under the great bell until a boot touches the top step. A low note comes from somewhere inside its chest. The belfry stones hum whenever it shifts its weight.
- `tower-crow.jpg` — **a tower crow**: A crow the size of a cat, watching you with a bright, unblinking eye. One eye is bright and the other is milk white. It hops sideways along the stone, keeping the good eye on you.
- `rust-hound.jpg` — **a rust-hound**: A mangy hound with teeth like old iron, the colour of the casks it noses among. Orange flakes fall from its jaw as it pants. It smells of old iron left out in the rain.
- `warden-echo.jpg` — **a warden echo**: A heavy-shouldered shape in salt-stained Watch mail, dragging a notched broadsword across the stone. It stands its watch a beat behind the living. When it turns, the wall shows through its shoulder.

### Saltreach (7)

- `brine-maw.jpg` — **The Brine-Maw**: BOSS. A huge, pale-eyed sea-beast coils beneath the dripping arch, its flanks scarred by bent iron harpoons. Cold seawater sluices down its ridged spine with every surge. It is the terror that has driven the raiders onto Saltreach shore, and its jaws yawn wide enough to crush a fishing skiff in two.
- `salt-crawler.jpg` — **A Salt-Shell Crawler**: A barnacle-armoured crab the size of a wash-tub scuttles sideways over the wet stone. Pale sea-foam froths between its mandibles. Its heavy pincers are chipped from shearing straight through tarred fishing nets.
- `kelp-stalker.jpg` — **A Kelp-Draped Stalker**: A wiry, web-fingered sea-raider crouches low beneath wet curtains of bladderwrack. Its pale eyes never blink in the salt spray. Curved bone barbs jut from its forearms, slick with dark seawater.
- `tide-leech.jpg` — **A Pale Tide-Leech**: A segmented, chalk-white sea-leech as thick as a ship’s cable coils along the wet stone. Rows of glassy teeth flex around its sucker mouth. It leaves a cold iridescent trail wherever it drags itself out of the tide pools.
- `reef-reaver.jpg` — **A Reef Reaver**: A broad-shouldered scaled sea-fiend heaves itself over the stones on coral-ridged forearms. Its gills flare wide in the cold wind. Old village boat-hooks are lodged in its hide like splinters it never bothered to pull free.
- `foam-hag.jpg` — **A Brine-Singer**: A gaunt, salt-crusted sea-witch sways on the slick rock, chanting in a voice like grinding shingle. Frost-cold mist curls off her webbed fingers. Strings of dull shells and wet silver rattle softly at her throat as she calls the tide higher.
- `skerry-gulper.jpg` — **A Skerry Gulper**: A squat, lantern-jawed amphibious brute hunches over the basalt, mottled the grey of storm water. Its thick hide is plated with calcified barnacles. Whenever a wave breaks over its back, it opens a cavernous gullet and bellows into the spray.

### The Plains and Miden'Nir (1)

- `goblin-skirmisher.jpg` — **a goblin skirmisher**: A goblin that moves in step with the others, which goblins do not do. It will not hold still long enough to be counted. A bundle of short javelins rattles on its back.

### Keep of Mahn-Tor (12)

- `mahn-tor-drowned-lord.jpg` — **Mahn-Tor, the Drowned Lord**: BOSS. A warlord in barnacled plate rises from the surf before the altar, sea-water running from the joints. His keep is somewhere under the waves behind him. He fought the battle at the crossing and lost it, and the sea took him rather than let him rest. He has been waiting for someone to finish it.
- `mahn-tor-2302.jpg` — **The Cave Dweller**: MINI-BOSS. The cave dweller looks like a mixture of several disgusting monsters. It has a bird's beak, huge white eyes, a furry body, and long clawed hands and feet. It sees you and snarls.
- `mahn-tor-mist-matron.jpg` — **the Mist Matron**: MINI-BOSS. The mist gathers into a tall, veiled woman with a mistling at her skirts. The giggling you heard was her children. Every path in the mist leads back to her.
- `mahn-tor-2300.jpg` — **The Dark Ethereal Knight**: The ethereal knight is clad in shadowy black armor. It appears as though he was involved in the carnage that occurred here. His soul is trapped here, as he waits for release.
- `mahn-tor-2304.jpg` — **The Weeping Willow**: The weeping willow has long thins branches. These branches seem to droop in anguish and dismay. You hear a faint sound of crying.
- `mahn-tor-2303.jpg` — **The Rock Toad**: A grey toad. Its about the size of a cow. Small horns grow all over its body.
- `mahn-tor-2301.jpg` — **The Old Treant**: The old tree looks as though the wind has battered and torn at it for years. Very few leaves remain. Its limbs are crooked and gnarled. It moans as the wind pushes it back and forth.
- `mahn-tor-2305.jpg` — **The Mistling**: A thin wisp of mist that has thickened into a small, child-like figure with a sly smile.
- `mahn-tor-dusk-stalker.jpg` — **a dusk stalker**: A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. It has been following you since the trailhead.
- `mahn-tor-bog-lurker.jpg` — **a bog lurker**: The swamp sits up. Under the weed there is a face, and the face is hungry. Gas bubbles up wherever it has been lying.
- `mahn-tor-cliff-harpy.jpg` — **a cliff harpy**: A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Its talons are crusted with sea-salt and older things.
- `mahn-tor-hill-ogre.jpg` — **a hill ogre**: An ogre twice your height picks its way down the rocks with a boulder under one arm. It has already chosen where to put the boulder.

### Tower of the Sorcerer (8)

- `sorcerer-tower-shazareth.jpg` — **Shazareth**: BOSS. Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken. Every storeroom below was stripped to feed what he is building, and the hum in the walls is it. He is annoyed to be interrupted.
- `sorcerer-tower-wraith.jpg` — **The Wraith**: MINI-BOSS. A wraith pours out of the dark like smoke out of a flue, cold enough that your breath shows. It is the sorcerer's pet, kept for when he needs one, and it has been waiting a long time.
- `sorcerer-tower-cat.jpg` — **The Midnight Familiar**: A black cat staring out of deep shadow, only the eyes and the edge of its face lit.
- `sorcerer-apprentice.jpg` — **an iron-bound apprentice**: A young apprentice with iron bands riveted round both wrists levels a wand at you. The bands keep the wand pointed; the apprentice looks sorry. A ledger number is stamped on each band.
- `sorcerer-candle-wisp.jpg` — **a candle-flame wisp**: A tall candle-flame has come loose from its wick and drifts toward you, guttering. Wax runs uphill wherever it has been.
- `sorcerer-phial-imp.jpg` — **a phial imp**: A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It throws them at you one at a time, and catches the ones you dodge.
- `sorcerer-misfire.jpg` — **a misfired spell**: A spell that went wrong years ago still hangs in the air, a knot of light that has forgotten what it was for. It tries every working it knows on you, one after another.
- `sorcerer-spark-sentinel.jpg` — **a spark sentinel**: A figure of black iron stands by the sceptre, sparks crawling over it like ants. The hair on your arms rises before it moves.

### Redferne's Residence (7)

- `redferne-host.jpg` — **Redferne the Host**: BOSS. A tall, gracious man in dark velvet rises from beside the hearth with a glass in each hand. One of them is for you, and it always was. Behind his smile the room hums like a machine left running. He has never let a guest leave, and he does not mean to start.
- `redferne-pen-thing.jpg` — **the Thing in the Pen**: MINI-BOSS. Something large paces behind the bars, and the claw-marks on the walls are fresh. It has too many shoulders. Whatever the god kept here, he stopped feeding it.
- `redfernes-residence-7900.jpg` — **The Grand Knight of paladins**: The Knight is standing here, smiling at you. He is dressed all in white, blue and silver. He looks VERY strong, as he stands here, ready to help the innocent.
- `redferne-larder-rat.jpg` — **a sky-fed rat**: A rat the size of a hound, sleek from the god's own larder. It eats like it was told to finish everything. Crumbs of gilt cake cling to its whiskers.
- `redferne-hall-armour.jpg` — **a suit of hall armour**: An empty suit of white-and-silver armour steps down off its stand. The visor is open, and there is nobody in it. Its joints are oiled, and it bows before it swings.
- `redferne-portrait-shade.jpg` — **a stepped-out portrait**: A smiling king has stepped out of his frame and left a blank canvas behind. He is still smiling, and still flat. Paint flakes from him when he turns side-on.
- `redferne-hoard-keeper.jpg` — **a hoard-keeper**: A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It counts under its breath, and it does not like your number.

### Elemental Canyon (24)

- `elemental-dragon.jpg` — **the Elemental Dragon**: BOSS. A dragon that breathes cinder, sleet, stone and lightning by turns, fed by the four lines that run under it. Its scales change colour from one line to the next. When it breathes in, every trough in the caldera dims.
- `elemental-canyon-9204.jpg` — **The elemental guardian**: MINI-BOSS. The elemental guardian: a towering figure made in equal parts of fire, water, stone and storm, so no one element wins.
- `elemental-canyon-9226.jpg` — **The Blue Flame**: MINI-BOSS. A tall column of pale flame with a trapped face and an almost human figure inside it.
- `elemental-canyon-9227.jpg` — **The Magneto**: MINI-BOSS. A great standing lodestone crusted with swords, nails and armour, a humanoid figure held fast against it by the pull.
- `elemental-canyon-9234.jpg` — **An alchemist**: MINI-BOSS. An alchemist kneeling among rocks, gathering herbs into a satchel, stoppered flasks hanging from the belt.
- `elemental-canyon-9201.jpg` — **The mountain climber**: A mountain climber with coiled rope over one shoulder and a pick in hand, squinting up at a peak out of frame.
- `elemental-canyon-9236.jpg` — **A little imp**: A small horned imp clutching a stolen purse to its chest, grinning over its shoulder as it runs.
- `elemental-canyon-9202.jpg` — **The cyclops**: A hulking cyclops looking straight at the viewer with its one great eye, a gnawed bone in its fist, about to have dinner.
- `elemental-canyon-9205.jpg` — **A small elemental**: A child-sized elemental, a rough humanoid of swirling stone, water and flame.
- `elemental-canyon-9207.jpg` — **A large elemental**: A giant elemental filling the frame, boulders for shoulders, water and fire running between them. Same family as the small and medium ones.
- `elemental-canyon-9232.jpg` — **A rainbow warrior**: A cult warrior in ritual paint and layered sashes, spear raised, bands of light arcing from the blade.
- `elemental-canyon-9206.jpg` — **A medium elemental**: A man-sized elemental: stone and water wound into a humanoid, flame showing through the joints. Same family as the small and large ones.
- `elemental-canyon-9216.jpg` — **A small snowflake**: A single living snowflake the size of a shield, six sharp arms, a faint face at its centre.
- `elemental-canyon-9203.jpg` — **A tiny elemental**: The runt of the elementals: a fist-sized knot of rock, flame and spray that barely holds its shape.
- `elemental-canyon-9223.jpg` — **A particle**: A hovering mote of raw energy, a hard bright core throwing off sparks and thin arcs.
- `elemental-canyon-9222.jpg` — **An elemental mist**: A low bank of mist drawing itself up into a figure, droplets hanging where the eyes should be.
- `elemental-canyon-9231.jpg` — **An elemental magician**: A robed magician in travel-stained clothes, the four elements circling one open hand.
- `elemental-canyon-9220.jpg` — **A lava beast**: A beast of cracked black rock on four legs, molten lava showing through every crack and dripping from its jaws.
- `elemental-canyon-9233.jpg` — **An illusionist**: He seeks their aid for a powerful new spell of deception. Shimmering phantoms curl around his fingertips.
- `elemental-canyon-9219.jpg` — **A small blob of acid**: A quivering blob of acid, small arcs of lightning inside it, the stone beneath pitted and smoking.
- `elemental-canyon-9217.jpg` — **A small rock**: A small living pebble with two dark eyes and a stubborn look, seen very close so it fills the frame.
- `elemental-canyon-9221.jpg` — **A mud monster**: A hunched monster of wet mud, dripping and half-formed, reeds and stones stuck in its body.
- `elemental-canyon-9224.jpg` — **A dust cloud**: A spinning cloud of dust and grit with the hint of a scowling face.
- `elemental-canyon-9214.jpg` — **A puddle**: A living puddle: a shallow pool rising at one edge into a watery lip, two ripples like eyes.

### Blizzard Pass (8)

- `rime-archon.jpg` — **the Rime-Bound Archon**: BOSS. A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves. Frost climbs your boots while it decides.
- `blizzard-pass-seamas.jpg` — **Seamas**: MINI-BOSS. A leprechaun with an evil grin and narrowed eyes, peering from under a battered hat, snow on his shoulders.
- `blizzard-pass-yeti.jpg` — **The Yeti**: A huge shaggy yeti rearing up with both arms raised, jaws open, driven snow caught in its fur.
- `ice-stalker.jpg` — **an ice-stalker**: A lean white hunter that you see only once it has started moving. No breath clouds in front of its face. The snow barely takes its prints.
- `frost-wraith.jpg` — **a frost-wraith**: A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes. Your own breath drifts toward it and does not come back.
- `crevasse-golem.jpg` — **a crevasse golem**: Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest. Splinters break from its joints and ring on the floor.
- `vale-prowler.jpg` — **a vale prowler**: A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving. Wet leaves close behind it without a sound.
- `orc-forager.jpg` — **an orc forager**: An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip. The axe edge is bright from constant honing.

### Ylsrim (15)

- `ylsrim-segata.jpg` — **Master Hadrun of the Open Hand**: BOSS. Stocky and strongly built, this legendary master of martial arts helps train fighters to become the very best they can be, so that they may fulfill their duty. Hadrun fights with open hands and nothing else. For armed combat training, guildmaster Roshd is still the trainer.
- `kael.jpg` — **Kael the Dune-Dancer**: MINI-BOSS. A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step. Kael watches your feet and not your blade.
- `bramm.jpg` — **Bramm the Brass-Ox**: MINI-BOSS. A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it. Bramm plants both boots and waits for you to come to it.
- `zahara.jpg` — **Zahara of the Glass Kiln**: MINI-BOSS. A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands. Every third word Zahara speaks, the lamps dip.
- `ylsrim-traveler.jpg` — **A traveler**: A road-worn desert traveller, shoulders low under a bundled pack, eyes sliding sideways as if checking who followed him.
- `ylsrim-max.jpg` — **Max, the local armorer**: A desert armourer behind his stall, leather apron over bare arms, a half-riveted breastplate on his knee.
- `ylsrim-shiela.jpg` — **Shiela, the local weapon vendor**: A desert weapon seller, sleeves rolled, testing the edge of a curved sword with her thumb. A rack of blades hangs behind her.
- `ylsrim-priest.jpg` — **Ix'Tala, high priestess of the Priests**: A desert high priestess standing very straight in layered ceremonial robes, chin raised, one hand lifted mid-sermon.
- `ylsrim-roshd.jpg` — **Roshd Burlyneck, Master Warrior**: Roshd Burlyneck is the master warrior of the fighters. Immense in size, Roshd stands well over seven feet tall. Long brown hair streams out behind him, and his biceps are so large it would take several hand spans to fit around them. Roshd's armor is worn and covered in dirt as if he has just returned from combat. Roshd initiates new members into the ways of combat.
- `sand-viper.jpg` — **a sand-viper**: A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit. The sand moves a moment before it does.
- `dune-bandit.jpg` — **a dune-bandit**: A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap. A curved knife rides low on one hip.
- `desert-cutthroat.jpg` — **a desert cutthroat**: One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly. The smile arrives well before the knife.
- `pit-pikeman.jpg` — **a pit pikeman**: A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip. The long point circles lazily, looking for a way in.
- `kiln-guard.jpg` — **a kiln-guard**: A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off. Heat shimmers from the plates across the chest.
- `dojo-disciple.jpg` — **a dojo disciple**: A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen. A slow breath goes in, and the stance settles.

### Gnome Village (7)

- `corrupted-bore-golem.jpg` — **the Corrupted Bore-Golem**: BOSS. A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up. Black oil weeps from the rivets along its spine.
- `mouse-king.jpg` — **the Mouse-King**: MINI-BOSS. A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it. It grooms one paw and never takes its eyes off you.
- `chief-tinker-pipwick.jpg` — **Chief Tinker Pipwick**: MINI-BOSS. The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. "Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here." The blueprints at his belt are stained with tea and grease.
- `gnome-skirmisher.jpg` — **a gnome skirmisher**: A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat. It keeps checking a spring knife that does not need checking.
- `clockwork-sentry.jpg` — **a clockwork sentry**: A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders. Every few paces it stops, clicks, and looks again.
- `gnome-tinker-hexer.jpg` — **a gnome tinker-hexer**: A tinker muttering over a sparking coil. Every spell is spoken aloud. The words it mutters come out slightly before its lips move.
- `field-mouse.jpg` — **a field mouse**: A field mouse as big as a badger, and it has friends. It is far too bold for something so small. Its whiskers shake while it decides about you.

### Trollmoore (12)

- `troll-king-ulgath.jpg` — **Ulgath, King of the Moore**: BOSS. An ancient, crowned colossus of knotted muscle and bog-iron scars towers beneath the vault of roots. A slab of jagged iron rests across one scarred shoulder. Broken shields and rusted helms are braided into its matted mane, and deep wounds close before your eyes.
- `barrow-seneschal.jpg` — **The Barrow-Wight Seneschal**: MINI-BOSS. A tall, peat-tanned corpse in verdigris bronze mail stands before the inner threshold, gripping a blackened targe. Pale blue cold lingers in its hollow eyes. It still keeps the tally of the dead who enter the barrow.
- `grave-warden.jpg` — **The Peat-Bound Warden**: MINI-BOSS. A sinewy bog-preserved warrior wrapped in black burial linen clutches twin notched bronze knives. Cold bog-water drips from its jaw without ceasing. It circles the burial niches in eerie silence, waiting to hamstring tomb-robbers.
- `ashen-jarl.jpg` — **The Ashen Jarl**: MINI-BOSS. A massive funerary warlord crowned in tarnished bog-gold hefts a bearded funeral axe. Grey ash drifts from the seams of its ancient mail. Laid to rest with a hundred oaths, it rises furious whenever the living tread its hall.
- `drowned-skald.jpg` — **The Drowned Skald**: MINI-BOSS. A gaunt, water-logged wraith in a twisted gold torc mouths a soundless dirge. Frost gathers on the flagstones wherever its ragged cloak trails. Its whispered curses peel the warmth straight from bone and steel.
- `peat-lich.jpg` — **The Peat-Lich of the Moore**: MINI-BOSS. A crowned skeleton bound in bog-oak roots floats above the ossuary floor, a cold blue sigil burning inside its ribcage. Whispering corpse-mist coils around its fingers. It is the last seal holding the hidden treasure vault shut.
- `moore-hill-troll.jpg` — **A Moorland Hill-Troll**: A lanky, moss-shouldered troll hunches low among the heather, knuckles dragging over the stones. Its dull yellow eyes track movement across the ridge. Old spear scars knit visibly across its grey-green hide as it prowls the hills.
- `moore-stone-troll.jpg` — **A Cairn-Back Troll**: A broad, slate-skinned troll shoulders a splintered wagon axle like a cudgel. Lichen crusts its brow like an old boundary stone. It charges anything warm-blooded that crosses its stretch of moor.
- `moore-bog-stalker.jpg` — **A Fen-Runner Troll**: A lean, web-toed swamp troll crouches half-submerged in black sedge, long talons dripping peat. It moves across quaking bog without a splash. Unlike its heavier kin, it darts in fast to rake tendons and fade back into the reeds.
- `moore-bog-troll.jpg` — **A Mire-Maw Troll**: A bloated, peat-black troll drags a rusted anchor chain through the stagnant water. Steam rises off its foul, self-mending hide. It smells of bog-iron and wet bone, and it hunts the causeway tirelessly.
- `moore-mire-brute.jpg` — **A Bog-Iron Troll**: A towering troll with plates of rusted swamp-iron wired straight into its own flesh. Every ragged breath steams in the chill mire air. It is one of Ulgath’s chosen enforcers, roaming the deep swamp in search of intruders.
- `moore-vault-wight.jpg` — **A Gilded Vault-Wight**: An armoured tomb-guard draped in tarnished gold chains stands watch over the sunken hoard. Its blade is bright despite centuries underground. Even with the outer seals broken, it yields the kings’ treasure only to force.

### The Waste (8)

- `waste-prime-chimera.jpg` — **The Null-Spliced Prime Chimera**: BOSS. A towering nightmare stitched from half a dozen broken dungeons — stag antlers, bear shoulders, spider legs, skeletal ribs, and snapping wolf-and-goose heads flickering with pale static. Failing code hums inside its hollow chest. Until it and every other chimera in The Waste are purged before the clock resets, the sector will never stay clean.
- `waste-shroud-spinner.jpg` — **The Shroud-Spinner Husk**: MINI-BOSS. A bloated graveyard zombie grafted onto the abdomen of a Web-Forest queen spider, dragging a frayed lattice of grey static-silk. Pale eyes blink out of its torso. Every step leaves dead black pixels burned briefly into the stone.
- `waste-sewer-hulk.jpg` — **A Spliced Sewer-Hulk**: MINI-BOSS. A hulking twisted orc from the sewers whose forearms end in coiling, fanged viper necks instead of hands. Tarnished sewer iron is fused right into its scaled chest. It thrashes violently at every living shape that crosses the ravine.
- `waste-goose-hound.jpg` — **A Stray-Goose Amalgam**: A mangy yard-dog fused mid-rib with a hissing white goose, its jagged wings beating out of sync with four twitching legs. Faint grey static crackles along the seam down its spine. Failing world-code welded two Training Yard fixtures into one rabid hunter.
- `waste-rat-beetle.jpg` — **A Chitin-Gnawer Chimera**: A segmented barley-beetle carapace splits open to reveal rat-whiskered jaws and a dripping vinegaroon tail. Its legs click in an unnatural, stuttering rhythm. Fragments of the Calibration Wing and Training Yard have collapsed together inside its shell.
- `waste-spider-ghoul.jpg` — **A Web-Fused Ghoul**: Six jointed spider legs burst straight out of a grave-rotted ghoul’s ribcage, hoisting its jawless skull sideways. Broken strands of pale silk flutter behind it like torn wire. The Graveyard and Web-Forest collided here and never separated.
- `waste-stag-skeleton.jpg` — **An Antlered Bone-Husk**: A bleached graveyard skeleton fused to the heavy shoulders of a Haon-Dor stag, crowned with rusted iron-tipped antlers. Badger claws sprout where its gauntleted hands should be. It lowers its rack and charges anything that enters its grid square.
- `waste-goblin-worg.jpg` — **A Warped Goblin-Worg**: A hunched Miden’Nir worg with a goblin’s grinning torso jutting straight from its shoulders, clutching a bent spear in a wolf-clawed fist. Both mouths snarl in broken harmony. It bounds across the stripped flats with ferocious, jerky speed.

### The Toymaker's Warehouse (7)

- `boss-chunky.jpg` — **Chunky, the Runaway Doll**: BOSS. A child-sized clockwork doll with scarred porcelain, wild hair and oil-stained workman’s overalls, perched on a velvet display chair and flipping a serrated knife. Make it our own design: visible brass joints and wind-up key, and no resemblance to any film doll.
- `porcelain-overseer.jpg` — **The Workshop Foreman-Doll**: MINI-BOSS. A towering, velvet-coated android mannequin stands guard before the master breaker, swinging a heavy iron riveting-maul. Its immaculate porcelain face is painted with a serene, terrifying smile. Chunky posted it here to keep anyone from shutting down production.
- `porcelain-stocker.jpg` — **A Porcelain Stocker-Doll**: A child-sized porcelain android in faded striped overalls darts between the shelves, grinning with painted red lips. Twin packing-knives click out of its brass wrists. Its head swivels a full half-turn without breaking stride.
- `windup-soldier.jpg` — **A Tin-Plate Toy Soldier**: A painted tin-and-iron nutcracker android marches stiffly down the aisle, a brass key spinning furiously in its back. Its oversized iron bayonet is honed to a razor edge. Built to salute children, it now impales anything that moves.
- `clockwork-marionette.jpg` — **A Copper-Wire Marionette**: A pale, long-limbed android puppet dangles from humming overhead copper cables, fingers sparking with blue workshop current. Its glass eyes click open and shut in rapid succession. It whips arcs of live voltage down the packing aisles.
- `sawblade-clown.jpg` — **A Wind-Up Jester-Automaton**: A squat, brightly lacquered clown-doll rolls forward on iron casters, chuckling through a tin speaker-box. A spinning brass saw-wheel buzzes where its right hand should be. Oil and red paint streak its ruffed collar.
- `assembly-drone.jpg` — **A Heavy Assembly-Frame Doll**: An unfinished, skinless brass-and-steel android torso stalks off the conveyor belt, hydraulic claws snapping shut like bolt-cutters. Two bare glass eyes stare out of its open skull-frame. Even half-built, it obeys Chunky’s kill order.

### The Pale Deep (7)

- `pale-sovereign.jpg` — **The Pale Sovereign**: BOSS. An immense, alabaster, genderless figure floats above the fungal dais — no nose, vast abyssal eyes, and a wide circular mouth lined with triple rows of needle teeth. While either Pale Cantor lives, a blinding magic ward turns aside nearly every blow. Destroy both miniboss Cantors to break its shield, and strike with fire to bypass its chalk-dense hide.
- `pale-cantor-left.jpg` — **The Left Pale Cantor**: MINI-BOSS. A tall, genderless Pale One with huge luminous eyes and a round, tooth-ringed mouth held open in a silent drone. Pale filaments of ward-light stream from its raised palms straight onto the Pale Sovereign. Until both Cantors fall, their magic ward blocks nearly all damage to their master — and like all Pale Ones, it has no resistance against fire.
- `pale-cantor-right.jpg` — **The Right Pale Cantor**: MINI-BOSS. A matching tall, noseless Pale One whose huge black eyes lock onto yours while its circular tooth-ringed mouth hums a sub-audible chord. Bright threads of protective ward-magic bind it to the Pale Sovereign. Bring down both Cantors to shatter the Sovereign’s ward — and use fire to bypass their dense pale flesh.
- `pale-stalker.jpg` — **A Pale Stalker**: A hairless, chalk-white genderless figure crouches beneath a giant mushroom cap, its smooth face featureless save for two huge black eyes and a round mouth ringed with small needle teeth. Steel glances off its dense, rubbery hide — only fire bites deep. It makes no sound at all except a wet clicking from its circular jaw.
- `pale-forager.jpg` — **A Pale Spore-Walker**: A gaunt, noseless pale being glides between luminous toadstools, its round, tooth-ringed mouth opening wide in silent hunger. Conventional blows barely dent its chalk-dense skin, though flame sears it easily. Pale grey spores cling to its smooth, genderless shoulders.
- `pale-hulk.jpg` — **A Pale Cavern-Brute**: A towering, broad-shouldered Pale One with no nose, enormous unblinking eyes, and a wide circular maw packed with concentric rings of small teeth. Its thick alabaster hide shrugs off steel unless burned with fire. It swings long, smooth forearms heavy as stone stalactites.
- `pale-whisperer.jpg` — **A Pale Deep-Seer**: A slender, floating Pale One whose huge black eyes reflect the blue glow of subterranean fungi; its noseless face splits into a silent, tooth-ringed O. Only fire cuts cleanly through its unnatural resilience. Cold psychic pressure radiates from its gaze.

### The Iron Front (7)

- `iron-general.jpg` — **The Iron General**: BOSS. A tall, scarred commander in a mud-hemmed greatcoat and blackened steel cuirass stands beside a map-draped table, drawing a razor-honed cavalry sabre and a heavy service revolver. Cold artillery thunder shakes dust from the concrete ceiling above him. He has held the Iron Front through ten thousand shells and refuses to surrender a single inch of trench.
- `bunker-mg-west.jpg` — **The West Bunker Machine-Gun Crew**: MINI-BOSS. A water-cooled heavy machine gun pokes through a narrow concrete embrasure, belching brass casings and sweeping the western wire. Two helmeted gunners feed cloth ammo belts in grim rhythm. Silencing all three bunker nests is the only way to breach the command tunnel blast door.
- `bunker-mg-centre.jpg` — **The Centre Bunker Machine-Gun Crew**: MINI-BOSS. A twin-shielded heavy machine gun dominates the central concrete pillbox, chattering in blistering bursts across No Man’s Land. Spent brass lies ankle-deep behind the sandbags. Take out all three bunker nests to force open the command tunnel blast door.
- `bunker-mg-east.jpg` — **The East Bunker Machine-Gun Crew**: MINI-BOSS. An armoured concrete pillbox on the eastern ridge houses a rattling belt-fed machine gun flanked by stacked grenade crates. Its gunners sweep the shell craters with disciplined crossfire. Destroying all three bunkers opens the command tunnels leading to the Iron General.
- `trench-rifleman.jpg` — **A Mud-Caked Trench Rifleman**: A greatcoated soldier in a dented steel helmet crouches behind soaked sandbags, cycling a bolt-action rifle through the smoke. Mud crusts his boots to the knee. He fires flat across the shell-pocked wire whenever a helmet shows.
- `trench-stormtrooper.jpg` — **A Gas-Masked Trench Raider**: A crouching shock-trooper in a snouted canvas gas mask clutches a spiked trench club and a serrated bayonet. He darts between concrete blast baffles without a word. Elite tunnel defenders like him guard every bend leading to the General’s command bunker.
- `tunnel-sapper.jpg` — **An Armoured Tunnel Sapper**: A broad-shouldered combat engineer clad in heavy blackened breastplate steel hefts a sharpened trench shovel like a battleaxe. Mortar dust coats his visor slit. He holds the narrow subterranean gallery with brutal discipline.

### Frostpeak Citadel (5)

- `giant-king-thrym.jpg` — **Jarl-King Thrym of Frostpeak**: BOSS. A colossal, crowned frost giant towers beside a blood-stained execution block atop the wind-lashed spire, raising a glacial war-maul over Prisoner Astrid. Every breath clouds the freezing summit air. Bring him down before the trial countdown hits zero or the prisoner is lost.
- `giant-gate-captain.jpg` — **Gate-Captain Skaldor**: MINI-BOSS. A scar-faced frost giant captain clad in riveted iron shoulder-plates guards the outer portcullis, a forearm-long iron gatehouse key chained to his belt. He hefts a frost-rimed battleaxe. Nobody passes the first checkpoint without taking that key off his corpse.
- `giant-barracks-jarl.jpg` — **Barracks-Jarl Hrimnir**: MINI-BOSS. A towering, white-bearded giant war-chief stands before the inner bastion gate, swinging a spiked bronze flail. The heavy Bastion Key hangs from an iron ring on his chest. Only by felling Hrimnir can you unlock the second checkpoint.
- `giant-jailer-varg.jpg` — **Jailer-Giant Varg**: MINI-BOSS. A hunched, iron-manacled mountain giant blocks the final stairs to the Execution Spire, dragging a heavy chain-hook. The black-iron Spire Key dangles from his gauntlet. He is the last lock standing between you and Jarl-King Thrym’s execution block.
- `frost-giant-sentry.jpg` — **A Frostpeak Giant Sentry**: A twelve-foot blue-skinned giant in fur-trimmed iron mail stands watch in the driving snow, leaning on a jagged halberd. Frost cakes its braided beard. It bellows an alarm the instant a mortal climbs onto the battlements.

## People portraits

- `surveyor-bram.jpg` — **Surveyor Bram (the old mines)**: A surveyor in a stiff canvas coat, chalk on both hands and a lantern turned low beside them. Their maps of the drift are pinned down with rail spikes, and the eastern side of every one is blank. They have not decided whether that is because nobody has been there.
- `elixir-vendor.jpg` — **The Elixir Vendor (Elemental Canyon)**: A weathered vendor leans against a stack of crates among the cairns, a brass counter scale glinting beside him. Every bottle on the crates is stoppered with wax and stamped with the same small number. He watches the canyon, not you. "LIST, BUY, VALUE, SELL. Elixirs for the climb, and for what waits at the top."
- `maren-netmender.jpg` — **Maren the Net-Mender (Saltreach)**: A broad-shouldered fisherwoman in an oiled wool jersey sits beside the fire, knotting tarred cord with scarred hands. Salt has bleached her braid almost white. A heavy iron boat-hook rests across her knees while her eyes keep flicking west toward the slipway.
- `surveyor-halv.jpg` — **Surveyor Halv (Blizzard Pass)**: A frost-bearded surveyor leaning on an ice pick, eyes fixed on a mountain pass out of frame.
- `elder-nissa.jpg` — **Elder Nissa (Gnome Village)**: An old gnome sits with her back to the sundial. She is watching the floorboards. She has the look of someone who has been waiting for help and has stopped expecting it.
- `grimbottle.jpg` — **Master Scientist Grimbottle (Gnome Village)**: A gnome surveyor hunches over a ledger. His fingers are black with ink and grit. He has been measuring the same crack all morning and likes it less each time.
- `toymaker-geppo.jpg` — **Master Geppo the Toymaker (The Toymaker's Warehouse)**: A grey-haired clockmaker with oil-stained fingers and brass magnifiers pushed up onto his forehead grips a cracked wrench behind a stack of drafting tables. His hands shake as he listens to the clanking outside. He built the finest wind-up androids in the realm until his master prototype turned on him.
- `frostpeak-prisoner.jpg` — **Prisoner Astrid (Frostpeak Citadel)**: A bruised, frost-bitten mountain scout kneels beside the granite execution block in heavy iron chains, glaring defiantly up at Jarl-King Thrym. She watches the door with desperate hope. If Thrym falls before the trial timer expires, she walks free.

## Room pictures

### Midgaard (5)

- `inn-reception.jpg` — **The Reception of the Grunting Boar Inn**: You stand on the timber landing above the entrance hall. A scarred oak reception desk sits against the far wall with an open guest register and a brass bell. A row of narrow numbered doors lines the corridor, and the small staircase leads back down to the entrance hall.
- `grubby-back.jpg` — **The Back Room of the Grubby Inn**: Barrels stand along the walls of a low back room. In the middle of the floor, where no barrel has been put, is a heavy trapdoor. The bar is north, through the curtain.
- `grubby-cellar.jpg` — **Filthy's Cellar**: You are in a brick cellar under the inn. The south wall was bricked up once, and has since been taken down from the other side, with the bricks in a neat stack. A sewer pipe runs on south through the gap. Steps go up to the trapdoor.
- `training-barracks.jpg` — **The Watch Barracks**: Rows of narrow iron cots stand neatly made beneath racks of blunted ashwood pikes and dented kite shields. A ledger sits open on the duty desk, its ink fresh despite the dust on the windowsill. The training yard opens back outside.
- `midgaard-arena.jpg` — **The Midgaard Fighting Arena**: A sunken oval pit of raked pale sand sits in the southwestern quarter of Midgaard, ringed by weathered limestone tiers and a heavy iron challenger's gate. A brass Arena Bell hangs beside the sand — pull it to face five progressively harder, level-matched waves with no rest between rounds for arena loot. East lies the city dump.

### The Western Marches (9)

- `warden-alcove.jpg` — **Wardens' Vigil Alcove**: A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth. Seven empty pegs line the oak rack above a worn bench, each peg numbered cleanly beneath two remaining cloak hooks.
- `mezzanine-landing.jpg` — **Mezzanine Landing**: Narrow arrow slits cut this mid-stair landing, admitting pale light across the steps. A heavy-shouldered echo in salt-stained Watch mail blocks the spiral turn, dragging a notched broadsword across the stone.
- `watchtower-pond.jpg` — **Watchtower Pond**: Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple. Thick, mist-hung evergreens crowd the eastern shore where a damp trail winds toward the Web-Forest's still pool.
- `cemetery-nw.jpg` — **Old Oak Grove**: Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.
- `cemetery-ne.jpg` — **Mossy Headstone Slope**: Weathered headstones lean into choked thistle along a gentle rise, draped in damp moss as a slow-moving corpse drags through the dirt.
- `cemetery-w.jpg` — **Sunken Family Tombs**: Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.
- `cemetery-e.jpg` — **East Wall and Needle Gate**: A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.
- `cemetery-sw.jpg` — **Root-Split Crypts**: Subterranean oak roots burst through flagstone floors and split stone tombs apart. Two putrid corpses linger over open graves, dull eyes unmoving until footfalls vibrate through the moss.
- `cemetery-se.jpg` — **Collapsed Mausoleum**: A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.

### Saltreach (14)

- `saltreach-verge.jpg` — **The Salt-Bent Verge**: The edge of an old dark oak forest where it meets the sea: oaks leaning hard inland, crusted with salt, thinning into twisted scrub and sea grass.
- `saltreach-ridge.jpg` — **The Coastal Ridge**: Wind-scoured granite rise looking down onto the sod roofs and grey waters of Saltreach harbor.
- `saltreach-square.jpg` — **Saltreach Village Green**: A small village green ringed by low sod-roofed stone cottages with bolted storm shutters, grey harbour water beyond. Wind-flattened grass, nobody about.
- `saltreach-cottages.jpg` — **Among the Sod-Roof Cottages**: Tightly packed stone cabins with bolted storm shutters. Rows of brined herring barrels line the damp alleyways.
- `saltreach-headland.jpg` — **The North Headland Trail**: A narrow trail along a bare northern headland, wind-bent bracken on one side and a drop to grey surf on the other.
- `saltreach-smokehouse.jpg` — **The Smokehouse and Salt-Shed**: Rafters caked with soot and alder smudge. Hanging drying racks swing above salt bins.
- `saltreach-causeway.jpg` — **The Tide-Worn Sea-Wall**: An old stone sea-wall, its top worn hollow by tides, waves breaking over it and weed hanging from the blocks.
- `saltreach-nets.jpg` — **The Net-Drying Yard**: Open mud-flats crisscrossed with driftwood frames draped in tangled hemp netting and rotting kelp.
- `saltreach-slipway.jpg` — **The Boat Slipway**: Greased timber skids leading into churning surf. Several clinker-built skiffs lie shattered on the gravel.
- `saltreach-jetty.jpg` — **The Storm-Beaten Jetty**: Deep-water granite pier constantly washed over by waves. Heavy iron mooring spikes jut from the edges.
- `saltreach-watchfire.jpg` — **The Cliffside Watchfire**: High promontory overlooking the entire bay. An iron basket cradles an eternal watch-fire whose tarnished brass mounting ring bears the cold-stamped mark 10023.
- `saltreach-cave.jpg` — **The Tide-Pool Cave**: Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor. Glowing anemones cling to overhead limestone.
- `saltreach-reef.jpg` — **The Breaker Reef**: Jagged black basalt spines exposed between crashing surges. Old ship ribs are wedged into the teeth of the stone.
- `saltreach-arch.jpg` — **The Sunken Sea-Arch**: Colossal submerged basalt archway opening directly into oceanic depths. Colossal whale ribs lie cracked across the cavern bed.

### The Plains and Miden'Nir (9)

- `watch-tower-ruin.jpg` — **The Fallen Signal Post**: A toppled timber signal tower half-swallowed by thorns and overgrowth.
- `inn-orchard.jpg` — **The Scorched Apple Orchard**: Rows of blackened apple trees bearing pale, unblemished, unbruised fruit amid charred earth.
- `canopy-walk.jpg` — **The Rope-Bridge Canopy**: Creaking braided goblin rope-bridges strung high within the forest canopy at archer perch elevation.
- `worg-den.jpg` — **The Briar Worg-Kennels**: Crude pens assembled from sharpened briars and reinforced split-rail timber fencing.
- `wagon-graveyard.jpg` — **The Overturned Convoy**: Shattered Midgaard supply wagons pillaged and banked into a defensive barricade linking the Horseman trail with the southern mire.
- `ravine-ledge.jpg` — **The Mist-Choked Ravine Rim**: A damp shale shelf cloaked in heavy mist dropping from the horseman's clearing down to the convoy debris, completing a full circular route.
- `mud-ford.jpg` — **The Sunken Timber Causeway**: Submerged corduroy logs bridging black stagnant water, forming an alternate western mountain approach.
- `cave-cistern.jpg` — **The Subterranean Cistern**: A dripping limestone basin in a mountain cave, black still water, a low passage leading further in.
- `drill-yard.jpg` — **The Underground Drill Hall**: A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone. A low electrical hum vibrates faintly through the rock floor.

### the sewers (2)

- `sewer-weir.jpg` — **The Overflow Weir**: A sewer junction where black water spills over a concrete weir. An iron rung ladder climbs to the surface. Steam in the air.
- `sewer-dry-cistern.jpg` — **The Dry Maintenance Cistern**: A round, dry concrete cistern with old tide-marks on the walls and an iron rung ladder up to the surface. Warm, humid air.

### The Orc Enclave (2)

- `orc-shrine.jpg` — **The Collapsed Watch-Niche**: Heavy boundary wall constructed from spiked lumber and wire. The skull-poles hum with a high, sharp resonance; strangely, every severed skull faces inward toward the enclave rather than outward toward intruders.
- `orc-crawlway.jpg` — **The Drainage Crawlway**: A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.

### the old mines (5)

- `mine-camp.jpg` — **Surveyor's Shaft-Camp**: A dry, fortified timber alcove smells pleasantly of cedar shavings, paraffin lamp oil, and banked coal from an iron cast stove. Thick pine props hold back the ceiling, creating an oasis of warmth and quiet amid the damp subterranean tunnels.
- `mine-gallery.jpg` — **Collapsed Timber Gallery**: Heavy oak haulage props lean precariously under fractured shale slabs, groaning with every gust that filters down from the northern opening. Rotted ore carts sit half-buried in scree, their rusted iron bands flaking away in sheets. A padlock secures a battered steel foreman's chest.
- `mine-sump.jpg` — **Sump Bypass**: Knee-deep black drainage water sloshes through this low-arched drainage ditch, thick with mineral scum and rotten wooden ties. Slender stone ledges offer muffled passage along the wall for those careful enough to keep out of the splashing murk.
- `mine-powder.jpg` — **Blasting Powder Niche**: The dry, biting smell of saltpeter and charcoal hangs heavy in this narrow slate niche cut out of the shale wall. Tightly bound iron hoops secure stacks of wax-sealed gunpowder barrels and spools of braided copper detonation wire.
- `mine-seam.jpg` — **Flooded Seam**: Ankle-deep mineral runoff saturated with rust-orange sediment streams along the floor of this collapsed haulage drift. Wide, ribbed compression grooves cut deep through the mud and broken shale, tracing the passage of something massive that burrowed through the ceiling rock toward the north. Rotting support beams lean precariously above the waterline.

### the dwarves (11)

- `dwarf-gate.jpg` — **The Entrance to the Mountain**: Here is an entrance to the dwarven kingdom. The door looks very well built, and you can hear noise coming from within. It stands open a hand's width, and has been standing like that for long enough to rust. The broken tunnel is west, and the way in is east. On a nearby crag rises the jagged black spire of the Tower of the Sorcerer, smelling faintly of scorched stone, while a cold pine trail climbs higher toward the Keep of Mahn-Tor.
- `dwarf-inside.jpg` — **Inside the Entrance**: Everything here is covered in soot and very grimy. The path continues to the north and east, and the great door is to the west.
- `dwarf-store.jpg` — **A Store Room**: There is a layer of dust on the floor at least three inches thick! It is probable that not many people have been in here for many months. The only door is south.
- `dwarf-road.jpg` — **A Turn in the Road**: You are on a swept stone road through the dwarven village, which leads north to the hospital, east to the barracks and back west to the entrance. The houses are cut into the rock on both sides, and every door is shut.
- `dwarf-hospital.jpg` — **The Hospital**: You are inside the Dwarven Hospital. It smells like rubbing alcohol, and there is blood all over the walls. All the beds are full, and all the patients are stone. The road is south.
- `dwarf-barracks.jpg` — **The First Barrack Room**: Here is the main room of the barracks, with rows of short, wide beds. There is a stench that is unbearable. The road is west, and a path to the castle goes south.
- `dwarf-path.jpg` — **The Path to the Castle**: You are on a path that will eventually lead to the castle, or back to the dwarven village, whichever way you wish to go. The path continues to the north and south, between lamp posts carved to look like dwarves holding lamps.
- `dwarf-castle-door.jpg` — **The Door to the Castle**: Here there is a door to the castle to the east. The castle is a single smooth tower, cut out of the pillar that holds up the roof of the cavern. The path goes back north.
- `dwarf-cellar.jpg` — **The Wine Cellar**: This room smells like wine, and you can only assume it is still a wine cellar, although there is no wine. There are nine chairs round a long table, all pushed back at once. Stairs go up.
- `dwarf-castle.jpg` — **Inside the Castle**: You are just inside the castle. It is very tubular in shape, and it is very featureless. Stairs lead up and down, and the door leads out of the castle to the west.
- `dwarf-queen.jpg` — **The Queen's Waiting Room**: This is the Queen's waiting room, and everyone in it has been waiting. Forty courtiers stand along the walls, with their hats in their hands, and all of them are granite. At the far end is a throne, and what sits on it is only partly granite. Stairs go down.

### Thalos (12)

- `desert-road.jpg` — **The Great Eastern Desert**: The grass gives up, and then the road does. Sand runs to the edge of the sky on either side and to the east, and a line of white stones shows the way to somebody who is no longer looking. The plains are west.
- `desert-oasis.jpg` — **A Small Oasis**: A ring of palms stands round a pool in the sand. The water is clean, and clear to the bottom, and there are white stones down there as well. The desert goes on to the west, and to the east there is a gate with no road under it.
- `thalos-gate.jpg` — **The Grand Gate of Thalos**: You stand under a gigantic stone archway. The two steel gates have been forced open and have rusted in place. A hollow gust of wind blows by you into the deserted, and seemingly destroyed, city. The city lies east, and the desert west.
- `thalos-street.jpg` — **Main Street of Thalos**: This was once a magnificent street, but now is in total ruin. The street is barren and windswept and the silence is unending. To the south you see the entrance to a large ruined hall. To the east you see a large domed building, relatively intact. Howls and screams echo through the deserted city. The street leads back west.
- `thalos-hall.jpg` — **The City Hall**: This is the main reception area of Thalos' city hall. The walls have been charred and scored massively and debris is spread from wall to wall. Obviously no one will be seeing you through today. The street is north, and an archway leads south.
- `thalos-garden.jpg` — **The Private Gardens**: What a shame that the destruction also touched this once beautiful place. Flowers and trees have been smashed into the ground and lawn benches thrown through walls. A large marble fountain in the center of the courtyard still stands, though, defying any attempts to destroy its beauty. An archway leads north.
- `thalos-temple.jpg` — **The Temple of Thalos**: You stand within one of the most holy places in the realm. This stunning domed temple once housed the city's worshipers en masse. Long benches lie toppled and the altar desecrated. Large chunks of stone have fallen from the roof, sending sunlight streaming in on you. Archways open to the west, the south and the east.
- `thalos-bath.jpg` — **A Bath House**: This was once the bath house for the commoners of the city. Hot steamy water still wells up from a hole in the floor, and somebody has cut steps into the side of it, going down. They are dry, and that should not be possible. The temple is north.
- `thalos-market.jpg` — **The Market Place**: You stand in the middle of a large square lined on each side with baskets, carts, and stands of all shapes and sizes. Abandoned, these little shops still contain some of their goods once sold to a demanding public. The temple is west, a tavern is north, and an alley goes south.
- `thalos-tavern.jpg` — **The Tavern of the Sun**: A glorious place in its prime, this tavern now lies in ruin; tables and chairs are broken, bottles and glasses shattered, and a small performance stage crushed. Musical instruments and personal belongings lie under the rubble, but the people they once belonged to are not with them. The market is south.
- `thalos-alley.jpg` — **Under a Ruined Watchtower**: You stand at the base of a tall watchtower built to protect the city from invaders. From the looks of things, it did not do a good job. The alley goes back north, and the stairs go up.
- `thalos-tower.jpg` — **The Thalos Watchtower**: You stand atop one of the city watchtowers. The view is magnificent from here and you can see all the way to the western mountains. Far beyond the parapet, the desert stretches to the horizon. Every window faces inward, over the city, and every one is full of eyes. A way leads back down.

### the city below (12)

- `drow-entrance.jpg` — **The City Entrance**: You are at the entrance to a small underground city. A great black gate lies open to the south, allowing entrance into it. Dry steps climb back up through the steam.
- `drow-street.jpg` — **A City Street**: You walk along a highly ornate street going north to the gate and south into the city. A long low building lies to the west, and a smaller street goes east.
- `drow-slaves.jpg` — **The Slave Chamber**: The room is in shambles. Straw is strewn all about the room as beds for the unfortunate creatures who have fallen prey to drow imperialism. The door to the east has no handle on this side, and is propped open with a whip.
- `drow-house.jpg` — **The Third House**: You stand inside the third house of the city; it is fairly well decorated by drow standards, having a few statues, murals and such. The street is west.
- `drow-square.jpg` — **The Main Gate of the First House**: You are at the entrance to the first house of the city. A large gate, almost as big and elegant as the one at the entrance to the city, stands here. Streets go north and south, and a practice hall stands open to the east.
- `drow-hall.jpg` — **The Weaponsmaster's Chamber**: The floor of this chamber is marked with circles inside circles, and there are no chairs. Every weapon you have ever seen hangs on the walls, and several that you have not. The way out is west.
- `drow-temple-door.jpg` — **The Entrance to the Temple**: The temple is the largest building in the city. Even its doors are beyond imagination. Inside of the temple entrance, the walls are made of gold and black metal. The street is north, and the hall opens to the south.
- `drow-hallway.jpg` — **A Long Hallway**: You are in a long hallway lined with black metal. The walls are engraved with pictures of elves and spiders. As you look down the hallway you can make out one or two figures moving away from you. The doors are north, an obsidian stairway goes south, and an arch opens to the west.
- `drow-mist.jpg` — **The Robing Room**: Robes hang in rows from the ceiling, and a pale mist stands in the aisles between them. The arch back to the hallway is east.
- `drow-stair.jpg` — **The Grand Stairway**: You are standing at the bottom of a giant obsidian stairway. The edges are trimmed with gold. The hallway is north, and the main chamber is south.
- `drow-chamber.jpg` — **The Main Chamber**: This is the side of a large auditorium used for services by the drow priestesses. In the center is a large sacrificial pit and beyond that, to the south, is an altar. The stairway is north.
- `drow-altar.jpg` — **The Altar**: You are standing in front of a highly and freshly bloodstained altar. Engraved on the top of the altar is a giant spider with a human head. Above you is an enormous illusion of a woman turning into a giant spider and back again. The chamber is north.

### Keep of Mahn-Tor (30)

- `mahn-tor-2300.jpg` — **The dark woods**: Tall, windless pines close overhead, choking out the pale mountain sky. Behind you, the steep trail drops back out toward the dwarven mountain gate; ahead, the dark track presses south into stagnant, silent woods where a weathered marker leans beside the path.
- `mahn-tor-2301.jpg` — **The dark woods**: You wearily travel through the darkness of the forest. Huge skeletal trees line the edges of the path and tower above you. Errant rays of light spear down through the gaps in the canopy above and provide small spots of light that seem to attract what little foliage can grow on the dark forest floor. The path winds north and south into darkness.
- `mahn-tor-2302.jpg` — **The small intersection in the forest**: The forest path splits here in three directions. Small paths lead to the east, north, and south. The trees above leave a gap which allows light to fill the intersection. It is almost as though you are in a circle of light that provides sanctuary in this land of darkness. Something has been scrawled in the dirt in blood here.
- `mahn-tor-2304.jpg` — **In the dense forest**: You walk along a small path leading through a dark forest. No sounds can be heard and little light penetrates the canopy of trees above you. The air here smells musty and you long for a fresh breath. You see an intersection of paths to the west. The path you are on leads south into the darkening woods.
- `mahn-tor-2303.jpg` — **The edge of the forest and hills**: You stand at the edge of a dark forest. A path leads north into the forest and its deadly darkness and silence. Looking west, you see a path that leads up into a foothills region. Standing here on the boundary between light and darkness, you feel very vulnerable and alone.
- `mahn-tor-2305.jpg` — **The dark forest path**: You continue on through darkness and gloom. The path below you has become a wet quagmire. It is difficult to walk, and you make squishing sounds as you move on. Looking east, you see a swampy path. The main path leads north and south into darkness.
- `mahn-tor-2309.jpg` — **The rocky path**: The path here is very rocky and treacherous. The travelling is rough and you slip and fall often. Looking south, you see that the path continues into the hills. Smoother ground is to the east, but the path seems to lead into a dark forest in that direction.
- `mahn-tor-2327.jpg` — **The swampy path**: This damp path seems to lead into a deep, dark swamp. The trees above block out all light and stifle the wind. You smell swamp gas and hear damp squashing sounds all around you. The path leads east deeper into the swamp. You also see a dark forest to the west.
- `mahn-tor-2306.jpg` — **A turn in the path**: The forest path turns here towards the north and west. To the north, you see that the ground has become dank and swampy, while the western path appears to be entering a hilly area. You hear sounds of swamp creatures in the distance.
- `mahn-tor-2308.jpg` — **The rocky path**: The path here winds among the low rocky hills. The long trek up and down the hills begins to tire you greatly. Looking east, you see a small clearing. More hills are to the north of here.
- `mahn-tor-2328.jpg` — **The swampy path**: You tread lightly in a wet, swampy path. All around you, you see pools of quicksand and rotting vegetation. Unlike the forest to the west, the swamp is teeming with life. Some of it is harmless, some is not. The path leads east and west into more swamp.
- `mahn-tor-2307.jpg` — **The bloody intersection**: This is a small intersection. Paths lead east, west, and south. You are struck by the carnage here when you enter the clearing. There appears to have been a great battle here. Blood is everywhere and the ground is all torn up. Pieces of beaten armour and broken blades lie all around. Examining the tracks here lead you to believe that the dead and wounded were dragged off in two directions, south and east.
- `mahn-tor-2329.jpg` — **The swampy path**: You weave your way through the treacherous swamp. Gas rises all around you and a damp mist covers the ground, making it impossible to travel safely, without carefully picking your way around obstacles. Large, gnarled trees rise above you. Their moss covered branches block out all traces of the sun. The path here leads east and west.
- `mahn-tor-2310.jpg` — **Up the rocky hillside**: You are climbing on a rocky hillside. As you scramble about, loose rocks and small boulders bounce and fall down below you. Looking to the east and west, you see more stable ground. The hillside itself goes on higher to the south and it drops away to the north.
- `mahn-tor-2330.jpg` — **The turn in the swampy path**: You come upon a bend in the swampy path. The ground here is fairly sturdy, as this place is elevated above the rest of the swamp. Looking around, you see a dark, mist filled swamp. Small paths lead south and west into the mist.
- `mahn-tor-2312.jpg` — **Standing on level ground**: You are standing at the edge of a steep set of foothills. Looking down, you see what appears to be a marshy, dark forest. It reeks of death and decay. Even here, you catch its scent on the winds. From here, you can travel south deeper into the foothills or to the west where a small pass will allow you to climb down.
- `mahn-tor-2314.jpg` — **Before the huge tree**: A ring of weathered boulders shelters a gnarled, storm-twisted tree at the center of the hollow. Its dry boughs groan in the mountain gusts. Stony hillside tracks branch north, east, south, and west.
- `mahn-tor-2311.jpg` — **The sparse foothills**: You are in foothills that are sparsely covered by scraggly bushes and weather beaten trees. There are little signs of life here. Only bare rock and dry dirt can be seen. Looking east, you see a small pass that will allow you to leave the foothills. The foothills themselves extend to the south.
- `mahn-tor-2331.jpg` — **The swampy path**: You tread lightly through the mirky water and sludge that makes up the path you follow. To the east, there is a thick wall of mist. You can see nothing within it. Harder ground rises to the north.
- `mahn-tor-2315.jpg` — **Before the dark cave**: You stand directly before a huge dark cave. The rocks and boulders outside the cave are covered with blood stains and all types of broken and shattered bones lie around. An unbearable stench comes from within the cave itself. The dark cave entrance looms to the east. The hills themselves lead towards the north, south, and west.
- `mahn-tor-2318.jpg` — **The hills overlooking the shoreline**: You stand on a barren section of hills that overlook a rocky shoreline. The stiff ocean wind has blown the rocks smooth here and you have to lean forward a bit to keep your balance. The salty sea air fills your nostrils and you notice signs of life in the rocky crags here. You can climb down towards the shore or head north into the hills themselves. The rocky summit you are standing leads east and west along the shoreline.
- `mahn-tor-2313.jpg` — **In the foothills**: You are in a barren set of foothills. Looking around, all you see are dead plants and boulders. From the south, you get a whiff of salty air. Barren paths lead east, north, and south into more barren hills.
- `mahn-tor-2335.jpg` — **Lost in the Mist**: Cold marsh mud sucks at your boots beneath a blinding shroud of white mist. Faint, mocking whispers drift from nowhere in particular. Dim tracks fade into the mist north, east, south, and west.
- `mahn-tor-2316.jpg` — **Inside the horrid cave**: The stench is overwhelming. You can hardly breathe as you enter the cave. Looking around, you realize that some bizarre and horrible creature uses this cave as a home. Skeletal remains lie all over. Several half-eaten corpses are rotting away slowly in the gloomy darkness. In the back of the cave, you see a large pile of rotting cloth, fur, and plant matter. Light and safety is towards the west.
- `mahn-tor-2319.jpg` — **The hills above the shoreline**: You stand on a rocky summit overlooking a rough shoreline below. The sea wind blows hard across the rocks here and they have been worn smooth with time. Looking around, you notice that you can safely climb down towards the shore. The hills themselves stretch towards the north. The rough summit you stand upon leads west along the shoreline.
- `mahn-tor-2317.jpg` — **The hills overlooking the shore**: Standing at the edge of the foothills, you are able to look down upon a rocky shoreline and a vast ocean beyond. Sea birds have made their nests here in the rocks and you are heartened by the presence of life here. The hills themselves are to the north, and the ridge leads east along the shoreline.
- `mahn-tor-2321.jpg` — **The rocky shoreline**: You are on a rocky shore that borders a vast sea. A stiff wind blows here and whistles among the rocks. Far out along the surf-beaten coast, a weathered altar is barely visible through the spray. Looking up, you see foothills and rocky crags.
- `mahn-tor-2332.jpg` — **Lost in the Mist**: Swirling mountain mist blots out every landmark until sky and ground blur into grey. Quiet giggles echo through the damp air. Faint trails run north and south.
- `mahn-tor-2333.jpg` — **Lost in the Mist**: Thick, cold mist curls around your shoulders with a faint prickle of static, muffling every footstep. The only visible track leads back west.
- `mahn-tor-2337.jpg` — **Lost in the Mist**: Dense mist coils ankle-deep over wet moss, swallowing the soft squelch of your boots. Pale tracks disappear north and south into the gloom.

### Tower of the Sorcerer (13)

- `sorcerer-tower-base.jpg` — **Base of the Tower**: Inside the base of the obsidian spire, the black walls slickly catch the light and hum with distant spellcraft from the upper floors. Outside, the faint clink of dwarven ironwork drifts from the mountain gate. An open stone archway leads east into a dark storeroom, while the heavy outer door stands sealed.
- `sorcerer-tower-black.jpg` — **Black Tower**: You are in a small dark room in one of the lower levels of the black tower. It appears to be a store room for spell ingredients which line the shelves on the northern wall. An archway leads west to the tower entrance.
- `sorcerer-tower-candle.jpg` — **Candle Room**: Hundreds of tallow and beeswax candles of every colour and height crowd the ledges and floor, dripping thick rivulets of wax across the dark stone. A narrow archway leads west, and a heavy panelled door opens south.
- `sorcerer-tower-scroll.jpg` — **Scroll Room**: Dry cedar racks line this quiet chamber, stacked with bound parchment scrolls and sealed tubes of the sorcerer’s notes. A doorway leads east to the candle room, and a narrow spiral stair climbs up into the tower.
- `sorcerer-tower-potion.jpg` — **Potion Store Room**: Long slate benches and dusty shelves hold rows of glass phials, alembics, and stoppered bottles smelling faintly of bitter herbs. A doorway opens south, and a spiral stair descends down to the scroll room.
- `sorcerer-tower-spell.jpg` — **Spell Room**: Blackened scorch marks and cracked flagstones scar this testing chamber where fierce spells were loosed against the walls. A soot-stained doorway leads north, and a glowing stair rises up into the higher floors.
- `sorcerer-tower-magical.jpg` — **Magical Item Storeroom**: Empty iron-bound plinths line this vaulted storeroom, stripped bare to feed whatever working crackles at the crown of the spire. A doorway leads east toward a cold shadow-haunted chamber, and a glowing stair drops down to the spell room.
- `sorcerer-tower-wraith.jpg` — **Wraith Room**: You find yourself in the room where the Sorcerer keeps his undead creatures, in particular his pet Wraith, until he needs them. Exits lead north and west.
- `sorcerer-tower-levitation.jpg` — **Levitation Room**: This bare, lightless shaft seems to swallow sound and shadow alike. Your feet lift lightly off the stone as a quiet upward current pulls toward an opening in the ceiling above; the only other doorway lies south. You can drift up through the shaft or step back south.
- `sorcerer-tower-ante.jpg` — **Sorcerer's Ante-room**: Sharp sparks dance across the dark flagstones of the sorcerer’s ante-room, raising the hairs on your arms. An open shaft drops down to the levitation chamber, and a tall doorway leads east.
- `sorcerer-tower-sorcerer.jpg` — **Sorcerer's Room**: You are in a very large and exceedingly magical room, devoted to the pursuit of magic in all its form. Flames dance over the walls to light the scene, although they are merely for effect as a permanent fire fountain erupts from the center of the room. Gargoyles wink at you from the walls and objects move quietly in complex patterns, getting on with the jobs they have been given. There is a door to the south, and a doorway leads west. A splendid arched window looks east across the world.
- `sorcerer-tower-ledge.jpg` — **The Window Ledge**: You are perched on a precarious window ledge looking down the black tower into the courtyard below. The safety (?) of the Sorcerer's Room is back west.
- `sorcerer-tower-treasure.jpg` — **Treasure Chamber**: A vaulted strongroom of fitted black stone, stacked with locked coffers, silver vessels, and arcane curiosities hoarded by the sorcerer. A heavy iron-studded door leads back north.

### Redferne's Residence (14)

- `redfernes-residence-7900.jpg` — **Outside Redferne's residence**: A dense, sunlit cloud forms a firm plateau high above the northern hills. Through breaks in the mist below, you can make out the mine ridge and the distant roofs of Midgaard, while the massive iron chain drops back down and out to the hillside path. Directly north stands the wrought-iron gate of Redferne’s manor.
- `redfernes-residence-7901.jpg` — **The Southern end of the hall**: You are standing in a vast hall that is dimly lit, but wherefrom the light comes, is a mystery. The walls seem to radiate warmth and give the pleasant feeling of being welcome here. A large portrait is hanging on one of the walls. A large wooden staircase leads up into the tower. To the east there is a high passage away from the hall. This ends shortly after by a tall oak door. The enormous hall extends further north from here. To the south you can see a huge, and VERY heavy- looking iron-wrought door. It looks like this is the only exit from this magnificent old house. To the west you can see a large ashen door.
- `redfernes-residence-7918.jpg` — **The Mighty Chain of Naris**: This place offers a splendid view of the WHOLE COUNTRY SIDE!!! A magnificent light shines upon you and the way up through the clouds is opened. Up there you can now see the Mansion of Naris, Residence of the Greater God Redferne. The chain beneath you seems to evaporate in the mustering clouds that surround you by now.
- `redfernes-residence-7904.jpg` — **The Northern end of the hall**: You are standing in the northern end of the huge hall. This part is under the grand wooden staircase so the light seems a little less bright here, but this doesn't bother your sight at all. To the north lies the kitchen. To the south lies the Southern end of the hall. To the east there is a huge metal door. To the west there is a large aspenwood door.
- `redfernes-residence-7910.jpg` — **The Treasure room**: A gloomy treasure room heaped with chests and coin, seen by what light comes through one oak door on the west side.
- `redfernes-residence-7902.jpg` — **Redferne's Library**: This is truly a magnificent place! Books and scrolls lie together on every shelf. A large globe, with the map of the world upon it, stands in the dimly lit far corner of the room. Two large and comfortable leather arm-chairs adorn the center of the library together with a huge oak desk. Dim light radiates from an enormous crystal chandelier hanging down from the ceiling approximately 10 feet off the floor. To the east there is a great old ashen door, and a tall glass window overlooks the clouds.
- `redfernes-residence-7909.jpg` — **On the stairs**: You can see up and down the stairway. It seems to take forever, either going up OR down. It's just a seemingly insurmountable climb, either way. Up is the bedroom of Redferne, and Down leads to the Southern end of the hall.
- `redfernes-residence-7906.jpg` — **The Kitchen of Naris**: This must be the place of food and drink. You can hear the faint noise of rats feasting on meat and bread from somewhere undeterminable. The sound makes you feel the agony of HUNGER. The only visible exit is south to the Northern end of the hall. To the north there is a larder, and to the east is the cold cellar.
- `redfernes-residence-7913.jpg` — **The Monster Pen**: Deep claw-gouges score the thick stone walls and iron bars of this heavy pen, as though something large and fierce once paced here in the dark. The scarred iron door leads back west into the hall.
- `redfernes-residence-7905.jpg` — **The Sitting room of Naris**: You are standing in the middle of a really comfortable place. The walls are decorated with paintings of smiling Kings and Queens. The most attractive picture is one of a Prince in shiny armour. By one of the walls there is an old arm-chair. The only exit is through the aspenwood door to the east.
- `redfernes-residence-7911.jpg` — **Redferne's Bedroom**: A broad, quiet bedchamber warmed by a stone hearth burning steadily along the far wall. A vast four-poster bed draped in dark velvet dominates the center of the room. A wide wooden staircase descends down to the main hall, and double doors open south onto a stone balcony.
- `redfernes-residence-7907.jpg` — **The Larder**: Shelves and stone bins sag under sacks of grain, cured hams, and stacked provisions, while bold rats rustle through the shadows. The doorway leads south back to the kitchen.
- `redfernes-residence-7908.jpg` — **The Cold Cellar**: A chill, frost-rimmed cellar stacked floor to ceiling with casks of ale, dark wine bottles, and pitchers of cold spring water. The heavy door leads west back into the kitchen.
- `redfernes-residence-7912.jpg` — **The Balcony of Redferne's Residence**: You see a splendid view of most of this world. The distant valleys stretch as far as the eye reaches from here. Down below you can see the entrance of this magnificent building. To the north are the doors to Redferne's Bedroom.

### Elemental Canyon (31)

- `elemental-canyon-9201.jpg` — **A Mountain Path**: A steep gravel switchback climbs jagged scree eastward from orc-barrier, bordered by jagged limestone ribs that funnel cold canyon winds. Loose pebbles clatter down the dry ravine with every step as the scent of scorched mineral dust drifts from the heights above.
- `elemental-canyon-9202.jpg` — **The Winding Ledge**: Narrow, wind-scraped shelf hugs the sheer cliffside above a dizzying drop into the basin. Thin air carries a sharp tang of sulfur mingled with biting frost, coating the pale rock with treacherous dusting.
- `elemental-canyon-9203.jpg` — **The Mountainside Tombs**: Weathered stone cairns stand silent in the cold shadow of the mountain peak, surrounding centuries of dry, exposed skeletal remains. A weathered vendor leans against a stack of crates, his brass counter scale glinting dully under the pale mountain sky.
- `elemental-canyon-9204.jpg` — **Blind Cyclops Curve**: The ascending track bends sharply around a looming overhang of crumbly shale, choking the path down to a single file. Heavy, guttural breathing echoes off the close canyon walls as iron-studded timber scrapes the grit.
- `elemental-canyon-9205.jpg` — **The Vista**: A sweeping stone precipice opens up an unobstructed panorama of the vast canyon basin sprawling beneath churning multicolored vapor clouds. Down below, fiery glows, bubbling green channels, dark cavern mouths, and wind-whipped plateaus demarcate four elemental territories.
- `elemental-canyon-9206.jpg` — **The Overlook**: Carved deep into granite bedrock, this sheltered wind-break holds a glowing surveyor's iron brazier that radiates restorative warmth. The howling winds of the canyon soften here to a gentle whisper, providing total safety from roaming beasts.
- `elemental-canyon-9207.jpg` — **The Entrance to Elemental Canyon**: Immense sandstone pillars flank the descending mouth where the mountain trail spills onto the canyon basin floor. The air thickens noticeably, vibrating with competing currents of dry desert heat and bitter frost.
- `elemental-canyon-9209.jpg` — **The Elemental Gateway**: A grand four-way junction marked by fractured stone archways worn smooth by relentless cross-winds. Churned colored dust marks intersecting trails leading into the elemental quarters of the basin.
- `elemental-canyon-9208.jpg` — **The Basalt Threshold**: Dark basalt flagging underfoot bears spiderweb fissures glowing with subterranean magma heat. The air smells sharply of brimstone, shimmering in thermal waves that blur the western horizon.
- `elemental-canyon-9210.jpg` — **The Lodestone Verge**: Dark, iron-flecked sands crunch underfoot, pulling with a subtle magnetic drag on metal buckles and greaves. Low hums reverberate out of the dark cave openings yawning directly to the east.
- `elemental-canyon-9211.jpg` — **The Slag-Glass Flats**: Vitrified obsidian stone mirrors the crimson haze hanging above the western fire fissure. Heat ripples warp the air into dizzying waves that crackle with dry, superheated static.
- `elemental-canyon-9212.jpg` — **The Resonant Crossroads**: Central flags meet at the basin's true geometric heart, scored with four intersecting leyline grooves that pulse with subtle light. A rhythmic, low-frequency hum vibrates steadily through the soles of delvers' boots.
- `elemental-canyon-9213.jpg` — **The Brine-Mist Crossing**: Dense, acrid mist drifts inland from the frothing riverbank to the east, coating nearby boulders in a chalky mineral glaze. The sharp, alkaline sting of chemical vapor prickles the eyes and throat.
- `elemental-canyon-9214.jpg` — **The Cinder-Ash Basin**: Thick gray ash drifts down like quiet snow from the gaping western rock cleft, burying boot tracks within seconds. Pockets of smoldering embers burst with sudden pops under pressure, releasing scorching drafts of smoke.
- `elemental-canyon-9215.jpg` — **The Quartz Wind-Corridor**: Lofty natural columns of fluted quartz sing with haunting harmonics as brisk canyon gusts roar between them. Prismatic sunbeams scatter blinding light across polished stone flags.
- `elemental-canyon-9216.jpg` — **The Frost-Rime Hollow**: Frigid subterranean updrafts encrust the shaded limestone canyon hollow in brittle white rime. Every intake of breath burns the chest like shattered glass amidst the muffled quiet.
- `elemental-canyon-9217.jpg` — **The Scorched Escalade**: Gigantic slabs of charred sandstone form massive, uneven terrace steps ascending steeply toward the western rim of the high mesa. Hot updrafts buffet climbers as they rise out of the canyon basin floor.
- `elemental-canyon-9218.jpg` — **The Rainbow Cult Camp**: Tattered silken tents dyed in four clashing elemental hues cluster around a cracked stone platform. Smoldering braziers release resinous incense while robed cultists watch approach routes with drawn daggers.
- `elemental-canyon-9219.jpg` — **The Wind-Carved Narrows**: A deeply furrowed gorge narrows between curving walls of wind-polished sandstone that funnel screeching gusts. Static electricity prickles the skin as steps lead sharply up toward Mesa East.
- `elemental-canyon-9237.jpg` — **The Cinder Approach**: Molten slag churns in open rock troughs that run alongside a narrow, blistered stone catwalk. Choking plumes of sulfurous gas billow out of jagged vents, scorching leather gear with every step.
- `elemental-canyon-9238.jpg` — **The Blue Flame's Crucible**: A rocky crucible in the canyon, scorched bowl-shaped walls around a tall column of pale flame.
- `elemental-canyon-9228.jpg` — **By the Brine River**: Foaming, mineral-heavy acid-brine rushes violently over slick limestone boulders, splashing corrosive yellow droplets against the bank. The biting stench of vinegar and salt fills the humid corridor.
- `elemental-canyon-9229.jpg` — **In the Ford**: Waist-deep icy brine tears at delvers' footing as they wade across the slippery limestone ford. Caustic currents hiss against armor joints while floating mineral cakes scrape past legs.
- `elemental-canyon-9230.jpg` — **The Elemental Bay**: A subterranean limestone basin holds a swirling emerald pool of concentrated mineral acid and glacial brine. Anchored in the depths, a massive Water Leyline Pylon radiates pulsing azure energy across the churning surface.
- `elemental-canyon-9220.jpg` — **The Dark Cave**: Damp, pitch-black rock walls press in closely, dripping with cold, iron-saturated water. Magnetic stones pull persistently at weapons and shield bosses with an unsettling unseen drag.
- `elemental-canyon-9221.jpg` — **The Lodestone Junction**: A yawning split cavern whose mineral veins hum with palpable electrical tension that raises the hair on delvers' necks. Loose iron filings dance in swirling eddies across the slick stone floor.
- `elemental-canyon-9223.jpg` — **The Dust-Choked Cavern**: A dead-end side pocket choked with dry sandstone powder that billows up at every footfall. Abandoned iron pickaxes and shattered timber support beams lie half-buried in dry grit.
- `elemental-canyon-9222.jpg` — **The Magneto's Vault**: Monolithic lodestone pillars surround an enormous stone chamber vibrating with a deep, low electrical thrum that rumbles in delvers' teeth. At the center rises a monolithic Earth Leyline Pylon bound in magnetic iron bands.
- `elemental-canyon-9253.jpg` — **Mesa West**: High, wind-scoured limestone ridge exposed to screaming gales that threaten to sweep delvers over the precipice. Ozone crackles sharply in the air while charred dragon claw gouges score the northern bedrock.
- `elemental-canyon-9254.jpg` — **Mesa East**: An isolated limestone spire juts high into roaring cloud banks, crackling violently with blue atmospheric static. In the center, an Air Leyline Pylon channels howling gale currents directly down into the bedrock conduits.
- `elemental-canyon-9255.jpg` — **The Dragon's Caldera**: A sunken, colossal crater of vitrified basalt crowns the highest summit, where four luminescent leyline troughs converge beneath the cracked bedrock. A constant, heavy electrical hum reverberates through the stone, making teeth ache as acrid ozone hangs thick in the air. The massive scaled bulk of the Elemental Dragon coils atop the apex junction, eyes burning with elemental fury.

### Blizzard Pass (21)

- `blizzard-pass-pass.jpg` — **Blizzard Pass**: The snowline at the foot of a mountain pass, warm brown plains behind and the first deep snow ahead, frozen crags above.
- `blizzard-pass-blizzard.jpg` — **The Blizzard**: A blinding whiteout: almost empty frame, driven snow, one faint dark shape that may be a rock.
- `blizzard-pass-gate.jpg` — **The Gate of Sorcerers**: Twin ancient stone pillars bound together by unnatural rime-crusted ice lattices.
- `blizzard-pass-crevasse.jpg` — **The Crevasse**: A jagged precipice overlooking a deep glacial trench. Disorienting gusts swirl continuously over the edge.
- `blizzard-pass-bottom.jpg` — **The Crevasse Bottom**: Blue-tinted glacial trench floor carpeted with packed snow, angling east toward ancient subterranean masonries.
- `blizzard-pass-elemental.jpg` — **The Elemental Temple**: A temple carved into mountain ice and rock, four great stone reliefs on the walls, one for each element, light coming from the floor.
- `blizzard-pass-pass2.jpg` — **The Pass**: Ascent along a narrow snowy trail winding past a snow-drifted cavern opening.
- `blizzard-pass-n-pass.jpg` — **The Narrow Pass**: Sheer vertical switchback flanked by frosted rock chimneys where crosswinds create dangerous footholds.
- `blizzard-pass-pass3.jpg` — **The Pass Fork**: A broader junction buffeted by divergent winds, dividing the route toward the eastern ridge and southern decline.
- `blizzard-pass-ravine.jpg` — **The Ravine**: Sheltered alpine cut that shields travelers from upper drafts, lined with hardy mountain flora.
- `blizzard-pass-snow-temple.jpg` — **The Snow Temple**: A small stone temple half buried in drifted snow, its doorway dark, icicles the length of spears along the lintel.
- `blizzard-pass-s-pass.jpg` — **The Southern Pass**: Exposed ledge overlooking a sheer drop. The air here begins to fluctuate between biting cold and sudden warm thermal currents.
- `blizzard-pass-e-pass.jpg` — **The End of the Pass**: The last of a mountain pass: snow walls close in and the trail stops at a cliff, frozen crags above.
- `blizzard-pass-valley.jpg` — **The Valley**: Broad meadow enclosed by rustling oak and pine branches, bathed in sheltered thermal valley warmth.
- `blizzard-pass-bridge.jpg` — **The Humpbacked Bridge**: Arched masonry spanning a brisk mountain stream fed by melting rime. The ice chute from the Snow Temple terminates into the embankment here.
- `blizzard-pass-stream.jpg` — **The Stream Bank**: Silted gravel shore beside the bridge foundations where thermal energies warp the water surface.
- `blizzard-pass-woods.jpg` — **In the Woods**: Dense amber forest where unseasonal frost patches cling to the northern bark of massive oak trunks.
- `blizzard-pass-waterfall.jpg` — **The Waterfall**: A mist-shrouded cataract plunging into a rocky basin. The spray freezes in mid-air before splashing as warm water into the pool.
- `blizzard-pass-r-land.jpg` — **Rough Land**: Broken quarry mounds strewn with abandoned wooden scaffolding and an ancient village marker.
- `blizzard-pass-grassy.jpg` — **A Grassy Clearing**: A tranquil, spring-fed meadow ringed by tall grasses.
- `blizzard-pass-shady.jpg` — **A Shady Clearing**: Sheltered grove surrounded by ancient holly and late-autumn brush, tucked quietly beneath the ridge overhang.

### Ylsrim (18)

- `ylsrim-bazaar.jpg` — **The Central Bazaar**: A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern. Caravan merchants rest beasts of burden near the stone basin.
- `ylsrim-s-bazaar.jpg` — **The South Bazaar**: An open-air dining patio filled with rough-hewn date-palm tables, scented with cumin, mutton fat, and fermented goat milk.
- `ylsrim-armory.jpg` — **The Ylsrim Armory**: A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.
- `ylsrim-weaponry.jpg` — **The Ylsrim Weaponry**: A forge-room cooled by drafting vents. Scimitars, weighted maces, and recurve bows line the limestone walls, freshly oiled against desert grit.
- `ylsrim-kaliid4.jpg` — **Kaliid Road North of the Bazaar**: The primary thoroughfare of Ylsrim, paved with dry sandstone blocks worn smooth by desert boots and pack dromedaries.
- `ylsrim-kaliid3.jpg` — **Kaliid Road by the Church**: Fine desert grit accumulates against the southern building foundations along the stone masonry outside the heavy cedar doors of the church.
- `ylsrim-church.jpg` — **Ylsrim Church**: A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.
- `ylsrim-adv-hall.jpg` — **The Adventurers' Hall**: A wide circular administrative rotunda displaying municipal postings, regional bounties, and caravan safety declarations.
- `ylsrim-tower.jpg` — **Ylsrim Tower**: A fortified observation platform exposed to the desert wind, looking out across the scrub toward the distant plains. In the center rests the Tower Stargate Astrolabe (ylsrim-tower-stargate), a bronze and slate navigational wheel.
- `ylsrim-kaliid5.jpg` — **Kaliid Road near the Fighters' Hall**: The road widens beneath dried-palm banners. The thud of wooden practice staves and rhythmic combat shouting drift over the northern parapet.
- `ylsrim-fighter-hall.jpg` — **The Hall of Fighters**: A bustling guild facility constructed around limestone pillars. Weapon racks, medicine benches, and sign-in ledgers cover the perimeter.
- `ylsrim-fighter.jpg` — **The Fighters' Sanctuary**: A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.
- `ylsrim-arena-pit.jpg` — **The Sunken Sand-Pit**: A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.
- `ylsrim-kaliid6.jpg` — **Kaliid Road South of the Bank**: Flanked by the heavy, reinforced mud-brick walls of the civic vault. Dust devils curl along the curb.
- `ylsrim-kaliid7.jpg` — **The Western Edge of Ylsrim**: The cobblestone breaks down into packed caliche and drifting sand. The western mud-brick wall is partially collapsed, exposing the open wilderness.
- `ylsrim-sand-room.jpg` — **A Sandy Desert Outside Ylsrim**: Rolling, windswept dunes stretching beneath the blinding sun. Footprints wash away quickly in the moving grit.
- `ylsrim-sand-hole.jpg` — **A Dark Hole in the Sand**: A collapsed natural sinkhole that cuts through the surface crust into cool, hollow caliche bedrock. Shaded from the heat.
- `ylsrim-pit-tunnel.jpg` — **The Gladiator Tunnel**: A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.

### Gnome Village (20)

- `gnome-entrance.jpg` — **Entrance to Gnome Village**: Dusty ascending lane lined with standardized round-roofed cottages leading from plains-cross connects south to plains-cross, north to village-green.
- `village-green.jpg` — **The Village Green**: A village green ringed by round-roofed gnome cottages, a tarnished brass sundial at its centre.
- `gnome-commons.jpg` — **The Gnome Commons**: The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing. One board sits higher than the rest.
- `tinker-workshop.jpg` — **The Tinker's Workshop**: A workshop crowded with bellows, copper coil and a bench humming with something overcharged. A surveyor's ledger sits level on a folded newspaper.
- `stream-path.jpg` — **Path by the Stream**: A path follows the stream below the village. The air smells of struck flint.
- `stream-crossing.jpg` — **On the Stream**: Slick weir masonry crosses the stream in a broken line, and a small roof shows on the far side.
- `hermit-hut.jpg` — **A Small Hermit Hut**: A secluded workshop outbuilding, with a reinforced strongbox under the bench.
- `mouse-meadow.jpg` — **The Field of Mice's Dreams**: A meadow of very long grass moving in a hundred places at once, a hint of a small crown showing in the middle.
- `iron-gateway.jpg` — **The Iron Gateway**: An iron gateway closes the road above the village, with clockwork standing on either side of it.
- `overgrown-path.jpg` — **The Overgrown Path**: Steep terraces choked with bramble climb round behind the gateway.
- `chief-hall.jpg` — **The Chief's Hall**: The chief's hall: a low timbered room with a long table covered in drawings of the shaft, each sealing it a different way.
- `mine-adit.jpg` — **The Timbered Adit**: The timbered mouth of a mine: damp cedar props, iron rails running in, wet slate walls.
- `drainage-sump.jpg` — **The Drainage Sump**: A low brick sump, ankle-deep dark water draining through brass floor grates, thick copper pipes along the walls.
- `flooded-seam.jpg` — **The Flooded Copper Seam**: A flooded mine gallery, half-sunk ore carts and slick slate ledges around a faintly glowing copper vein.
- `ventilation-shaft.jpg` — **The Air-Bellows Drift**: A tall mine shaft with huge leather-and-brass bellows at work above a narrow catwalk.
- `ore-gallery.jpg` — **The Copper-Seam Gallery**: A vaulted granite mine drift with twin ore-cart rails and an old cart, copper-green veins running through the walls.
- `slag-switchback.jpg` — **The Slag-Cart Switchback**: A crushed-granite path zigzagging past overturned slag barrows and rusted lantern hooks.
- `blasting-locker.jpg` — **The Powder and Assay Alcove**: A slate-lined alcove stacked with wax-sealed powder kegs, brass assay scales on a bench.
- `hoist-platform.jpg` — **The Winch and Hoist Platform**: A timber platform with iron cable winches and a hanging catwalk, looking down into a great bore-chamber.
- `mine-shaft.jpg` — **The Bore-Chamber**: A great round bore-chamber cut into rock, spiral drill marks on the walls, broken machinery and steam.

### Trollmoore (16)

- `trollmoore-verge.jpg` — **The Cairn-Marked Verge**: A cold wind sweeps across low rolling hills of brown heather and exposed grey rock. A tall cairn of stacked slate marks the boundary where the mountain road ends and Trollmoore begins. Eastward the tussock ridge rises toward an ancient burial mound; southward a mud-rutted cart track drops toward the black mire.
- `trollmoore-hills-north.jpg` — **Wind-Scoured Tussock Ridge**: Steep turf hillocks roll eastward here, broken by mossy outcrops and sheep-paths long abandoned to larger, heavier footprints. Gnawed marrow-bones lie half-buried in the bracken. The cairn verge lies west, a heather-grown barrow slope rises east, and a sunken timber causeway drops south into the swamp.
- `trollmoore-hills-south.jpg` — **The Sunk Cart-Track**: Deep wagon ruts filled with rainwater cut between two grassy knolls. A shattered merchant cart lies overturned in the ditch, its iron tires bent like reeds by tremendous strength. The track leads north to the cairn verge, east onto the sunken causeway, and south to the reed-choked edge of the mire.
- `trollmoore-barrow-slope.jpg` — **The Barrow-Slope**: A great grass-cloaked burial mound swells above the northern moor, ringed by leaning monoliths carved with worn ship-runes. Between two mossy lintel stones, cold stone steps descend into the ancient burial chambers beneath the hill. The tussock ridge lies west, and the peat mire steams to the south.
- `trollmoore-reed-edge.jpg` — **The Reed-Choked Shelf**: Here the last dry turf of the rolling hills gives way to shoulder-high sedge and black, sucking mud. Drag-marks wide as a rowboat cut straight through the reeds toward the drowned alders to the east, while the sunk cart-track climbs back onto firm ground to the north.
- `trollmoore-causeway.jpg` — **The Sunken Causeway**: Slick oak logs lashed together centuries ago form a narrow, half-submerged walkway across the black bog. Several timbers have been snapped clean by immense weight. The tussock ridge rises north, the cart-track lies west, the steaming peat mire opens east, and drowned alders crowd to the south.
- `trollmoore-mire.jpg` — **The Peat Mire**: A wide expanse of quaking moss and black water stretches between islands of gnarled root. Pale marsh-lights flicker over sunken pools, and the air reeks of iron and rot. The barrow-slope rises north, the causeway lies west, rust-stained bog-iron seeps east, and a bone-strewn hummock sits south.
- `trollmoore-drowned-alders.jpg` — **The Drowned Alders**: Pale, dead alder trunks stand knee-deep in stagnant tea-brown water, their branches draped in wet grey beard-moss. Claw-gouges strip the bark high above a human’s head. The causeway lies north, the reed-choked shelf west, and a bone-strewn hollow east.
- `trollmoore-bone-hollow.jpg` — **The Bone-Strewn Hollow**: A dry shelf of root-bound clay rises above the black water, heaped with cracked cattle skulls, split iron shields, and fire-blackened stones that were never lit for cooking. The peat mire lies north, the drowned alders west, and a rib-framed tunnel mouth yawns to the east.
- `trollmoore-iron-seep.jpg` — **The Bog-Iron Seep**: Ochre-red mineral water wells up through black peat around a drowned stone marker, coating every root in slick orange rust. Trolls come here to tear bog-iron ore straight from the mud. The peat mire lies west, and the mouth of the sunken lair opens south.
- `trollmoore-lair-mouth.jpg` — **Mouth of the Sunken Lair**: Two massive curved ribs, bound with braided bog-vine and hung with dented helmets, arch over a sloping mud ramp descending beneath an ancient tangled root-mound. Footprints the size of hearthstones sink deep into the clay. The iron seep lies north, the bone hollow west, and the Bog-King’s Hollow yawns east.
- `trollmoore-boss-lair.jpg` — **The Bog-King's Hollow**: A vast, dripping dome of intertwined bog-oak roots arches over a half-flooded cavern. In the dry centre sits a crude throne of split shields and timber, beside a heavy ironbound chest dragged out of some forgotten caravan. The only way out is west up the mud ramp.
- `trollmoore-barrow-1.jpg` — **Burial Chamber I — The Barrow Antechamber**: Cold, peat-stained flagstones form a low vaulted chamber beneath the heather mound. Deep stone niches line both walls, packed with dry funerary bones and verdigris bronze shields. Mossy steps climb back up to the barrow-slope, and a heavy carved archway opens east into the Hall of Bog-Kings.
- `trollmoore-barrow-2.jpg` — **Burial Chamber II — The Hall of Bog-Kings**: Tall standing slabs carved with drowned longships flank a narrow processional aisle. Two raised stone plinths hold peat-preserved warlords clad in tarnished gold and iron mail. The antechamber lies west, and a skull-linteled doorway leads east into the Sunken Ossuary.
- `trollmoore-barrow-3.jpg` — **Burial Chamber III — The Sunken Ossuary**: A domed vault built of black bog-oak ribs and mortared skulls rises above a sunken bone-altar. On the eastern wall, five pale stone seals ring a seamless granite slab engraved with a crowned serpent — only the fall of all five barrow-lords can break its lock. The Hall of Bog-Kings lies west.
- `trollmoore-vault.jpg` — **The Hidden Treasure Chamber**: Beyond the broken granite seal lies the untouched royal treasury of the drowned moor-kings. Gold-inlaid coffers, a carved stone sarcophagus, and an iron war-chest gleam beneath dust-thickened webs, radiating an ancient wealth rarely seen above ground. The only exit leads west back into the Sunken Ossuary.

### The Waste (10)

- `waste-threshold.jpg` — **The Bleached Threshold**: Grass, soil, and color end along a razor-straight seam in the ground. Beyond it lies The Waste — flat pale basalt etched with hairline grid scars where failing code stripped the land bare. A humming sector pylon stands beside the boundary, counting down in cold grey numerals. South lies the heather verge of Trollmoore; bleached flats stretch north and east.
- `waste-flats-west.jpg` — **The Stripped Flats**: Nothing grows on this dead shelf of pale grey stone. Ghostly rectangular outlines show where trees and cottages once stood before the terrain was wiped clean, leaving only scurrying fused shapes in the dust. The threshold lies south, a fractured memory seam runs east, and a half-drawn stone arch looms north.
- `waste-trench.jpg` — **The Null-Wire Trench**: A perfectly square-cut gully slices through the bedrock, its walls lined with brittle grey filaments that snap like spider silk when brushed. Mismatched tracks — clawed, hoofed, and webbed — crisscross the dust at the bottom. The threshold lies west, the memory seam north, and a dead-pointer basin opens east.
- `waste-memory-seam.jpg` — **The Fractured Memory Seam**: Half a graveyard iron fence merges seamlessly into a slice of forest tree-trunk here, both sheared flat at waist height as if two dungeons were overwritten onto the same address. Static ripples across the seam. Exits lead west to the flats, south to the trench, north to a stripped courtyard, and east to a fused bone-heap.
- `waste-broken-arch.jpg` — **The Half-Drawn Arch**: A stone archway stands free in the open waste, its right pillar carved with medieval masonry while its left side tapers off into bare grey outlines with nothing behind them. The stripped flats lie south, and a wiped courtyard opens east.
- `waste-courtyard.jpg` — **The Stripped Courtyard**: Blank, textureless flagstones form a wide square where a fortress yard was erased mid-step. Strands of grey static-silk stretch between broken pedestals. The half-drawn arch stands west, the memory seam lies south, and a glitching ravine drops away to the east.
- `waste-basin.jpg` — **The Dead-Pointer Basin**: A shallow circular crater sinks into the pale rock, ringed by shattered boundary markers that all point inward to empty dust. Cloven tracks and wolf prints overlap along the rim. The null-wire trench runs west, and a fused bone-heap rises north.
- `waste-bone-heap.jpg` — **The Fused Bone-Heap**: Antlers, spider carapaces, rusted goblin spears, and human ribs are melted together in a jagged ridge of bleached debris — the scrap-pile of a dozen overwritten encounters. The memory seam lies west, the dead-pointer basin south, the glitching ravine north, and the zero-sector core hums to the east.
- `waste-ravine.jpg` — **The Glitching Ravine**: Slick stone sewer-arches jut impossibly out of dry canyon walls here, dripping water that vanishes before it hits the dust. The stripped courtyard lies west, the fused bone-heap south, and the zero-sector core glows faintly to the southeast through a broken cleft.
- `waste-core.jpg` — **The Zero-Sector Core**: At the eastern heart of The Waste stands a ring of snapped black monoliths around a sunken circular floor etched with an immense zeroed clock. Here the failing code bleeds thickest, knitting fragments of every early dungeon into one towering apex chimera. The only way out is west toward the fused bone-heap.

### The Toymaker's Warehouse (10)

- `toymaker-dock.jpg` — **The Shipping Dock**: Wide timber loading bays smell of pine shavings, machine oil, and scorched copper wire. Overturned shipping crates stamped "GEPPO AUTOMATA — DO NOT WIND" spill straw and grinning porcelain heads across the boards. East lies the fault seam of The Waste; a barricaded office door stands west, and the tall warehouse aisles open north.
- `toymaker-office.jpg` — **The Barricaded Office**: Drafting tables, brass calipers, and rolled blueprints have been shoved against the glass partition overlooking the warehouse floor. A single oil lamp burns beside a workbench where Master Geppo huddles with a cracked wrench, flinching whenever tiny footsteps patter outside. The shipping dock lies east.
- `toymaker-aisle-south.jpg` — **Packing Aisle South**: Floor-to-ceiling iron racks line both sides of the narrow passage, stacked with hundreds of open display boxes. Every doll inside has its painted eyes turned toward the aisle. The shipping dock lies south, a maze of wooden crate stacks opens west, and the aisle continues north toward the workshop.
- `toymaker-crate-maze.jpg` — **The Crate Stacks**: Towering walls of stencilled pine crates form a cramped canyon smells of sawdust and oil. Several lids have been kicked out from the inside, leaving jagged wood splinters and tiny brass footprints. Packing Aisle South lies east, and the sharp tang of lacquer drifts from the paint bay to the north.
- `toymaker-aisle-north.jpg` — **Packing Aisle North**: Overhead chains rattle steadily along steel rails, carrying rows of dangling porcelain arms and empty brass torsos toward the assembly belt. Copper cables sag low between the racks, spitting pale blue sparks. South leads back down the aisle, west opens to the paint bay, and north reaches the roaring assembly conveyor.
- `toymaker-paint-bay.jpg` — **The Paint & Lacquer Bay**: Rows of glossy painted doll faces hang drying from wire racks above spilled tins of crimson lacquer and black enamel. The air reeks of turpentine and hot grease. The crate stacks lie south, Packing Aisle North lies east, and a steel service door opens north onto the assembly conveyor.
- `toymaker-conveyor.jpg` — **The Assembly Conveyor**: A wide iron roller-belt clanks across the heart of the building, stamping fresh brass clockwork frames into porcelain shells at relentless speed. Heavy steam-pistons hiss along the catwalk. South returns to Packing Aisle North, west drops into the paint bay, and a riveted double gate leads north into the Master Workshop.
- `toymaker-workshop.jpg` — **The Master Workshop**: Long oak workbenches covered in glass eyes, scalpels, and wound mainsprings surround a central brass control pillar. Bolted to the pillar is the heavy red-handled Master Production Breaker that powers the entire assembly line. South returns to the conveyor, east opens to the dynamo alcove, and velvet curtains frame the Prototype Showcase to the north.
- `toymaker-power-room.jpg` — **The Dynamo Alcove**: Spinning brass flywheels and thick leather drive-belts roar along the eastern wall, showering ozone into the cramped room. Bolted into the stone floor beside the dynamo sits Master Geppo’s iron safe. The Master Workshop lies west.
- `toymaker-boss-stage.jpg` — **The Prototype Showcase**: A raised velvet display stage stands beneath a cracked glass skylight, ringed by shattered glass cases and oil-splattered floorboards. In the centre sits a child’s wooden chair carved with jagged knife-marks — Chunky’s throne. The only exit leads south back into the Master Workshop.

### The Pale Deep (8)

- `pale-descent.jpg` — **The Fungal Sinkhole**: A jagged fissure drops away from the dry basalt of The Waste into cool, damp subterranean air thick with luminous blue spores. Giant shelf-fungi form natural steps descending into an underground forest of pale toadstools. An iron caver’s rack stands abandoned beside the ledge, still holding a pitch-fire brand. Up climbs back to The Waste; the glowing mushroom forest stretches north.
- `pale-grove-south.jpg` — **The Spore-Lit Mushroom Forest**: Pale, tree-sized toadstools rise thirty feet to the dripping cavern ceiling, their gills shedding a cold, steady luminescence. The spongy ground absorbs every footstep. Pale, noseless silhouettes watch motionless between the stalks. The sinkhole lies south, a dense fungal thicket spreads west, and a mycelial trail winds north.
- `pale-thicket.jpg` — **The Crowded Cap-Thicket**: Overlapping mushroom caps blot out the cavern roof, trapping a cold, sweet-smelling fog between the stalks. Scorched char-marks scar one stalk where an earlier expedition discovered that only flame bites cleanly through Pale One flesh. The south forest lies east, and a sunken spore-pool glimmers north.
- `pale-mycelium-way.jpg` — **The Mycelial Causeway**: Braided white fungal roots as thick as ship cables bridge a black subterranean chasm, pulsing faintly beneath your boots. Across the glowing canopy, huge black eyes blink in the gloom without a sound. South leads back to the mushroom forest, west reaches the spore-pool, east opens to the Gill-Vault, and north approaches the Whispering Nave.
- `pale-spore-pool.jpg` — **The Milky Spore-Pool**: A still subterranean pool of chalk-white mineral water mirrors the glowing blue mushroom canopy overhead. Half-submerged lanterns and blackened spear-shafts line the spongy bank. The cap-thicket lies south, and the mycelial causeway runs east.
- `pale-gill-vault.jpg` — **The Gill-Vault**: Immense curved fungal ribs arch overhead like the inside of a whale’s chest, weeping cold bioluminescent dew. A forgotten caver’s iron cache sits wedged beneath a petrified stalk. The mycelial causeway lies west, and a narrow fungal arch opens north into the Whispering Nave.
- `pale-nave.jpg` — **The Whispering Nave**: Two rows of towering, bone-white fungal columns frame a wide subterranean aisle leading north toward a blindingly pale circular dais. A sub-audible vibration — felt in the marrow rather than heard — pulses from the sanctum ahead, where two Pale Cantors weave a shimmering ward around their Sovereign. South returns to the causeway, east opens to the Gill-Vault, and north enters the Spore-Lit Sanctum.
- `pale-sanctum.jpg` — **The Spore-Lit Sanctum**: A vast circular cavern domed by a single colossal luminous mushroom cap. At its centre floats the Pale Sovereign, flanked on left and right by two Pale Cantors whose outstretched hands weave a blinding magic ward over their master. Bring down both Cantors to shatter the ward, and bring fire to burn through Pale One flesh. The only exit leads south back to the Whispering Nave.

### The Iron Front (11)

- `iron-front-crater.jpg` — **The Shell-Crater Drop**: You drop knee-deep into cold, rainwater-filled mud at the bottom of a fresh artillery crater. Overhead, grey flare-smoke drifts across a scarred expanse of barbed wire, splintered duckboards, and three concrete machine-gun bunkers spitting crossfire from the northern ridge. A faded field order is pinned to a broken timber post. South climbs back through a shattered rift toward The Pale Deep; muddy crawl-trenches branch west, north, and east toward the three bunkers.
- `iron-front-wire-west.jpg` — **Western Wire Trench**: Coils of rusted barbed wire snag on shattered rifle stocks along a shallow mud trench. Tracers zip low overhead from the concrete embrasure directly north. The drop crater lies east, and the West Bunker’s firing slit looms north.
- `iron-front-wire-centre.jpg` — **No Man's Land — Centre Line**: Waterlogged duckboards zigzag between flooded shell holes and blackened tree stumps. Straight ahead stands the central concrete pillbox and, set deep into the hillside behind it, a massive steel blast door leading into the Command Tunnels — sealed tight until all three machine-gun bunkers are knocked out. The drop crater lies south, the Centre Bunker north, and flanking trenches lead west and east.
- `iron-front-wire-east.jpg` — **Eastern Shell-Hole Approach**: A jagged chain of overlapping shell craters cuts east toward a concrete pillbox perched on the muddy ridge. Broken telegraph wire sparks faintly in the puddles. The drop crater lies west, and the East Bunker rises north.
- `iron-front-bunker-west.jpg` — **West Machine-Gun Bunker**: Thick poured-concrete walls stink of cordite and boiling coolant water. A heavy tripod-mounted machine gun commands the narrow firing slit, ringed by stacked canvas ammo belts. Exits lead south to the western trench and east toward the centre line.
- `iron-front-bunker-centre.jpg` — **Centre Machine-Gun Bunker**: The largest of the three concrete pillboxes anchors the ridge, its floor knee-deep in spent brass and torn ration tins. Behind the gun platform sits a riveted steel blast bulkhead leading north into the Command Tunnels — bolted shut by the bunker line until all three machine-gun nests are silenced. South drops back to the centre line.
- `iron-front-bunker-east.jpg` — **East Machine-Gun Bunker**: Reinforced concrete slabs scarred by mortar hits enclose a cramped eastern firing post. Crates of stick grenades and canvas ammo belts stack high against the damp wall. Exits lead south to the eastern craters and west to the centre line.
- `iron-front-tunnel-1.jpg` — **Command Tunnel — Blast Gallery**: Beyond the blown bulkhead, a timber-shored concrete tunnel descends deep beneath the ridge. Caged electric bulbs flicker wildly along the ceiling while muddy footprints lead deeper north. South climbs back out to the Centre Bunker; the gallery continues north.
- `iron-front-tunnel-2.jpg` — **Command Tunnel — Signal Junction**: Thick bundles of field-telephone cable run along iron brackets into a shattered switchboard alcove. Sandbagged firing baffles choke the corridor into a brutal kill-zone. South leads back to the blast gallery, and north pushes into the Sapper Chokepoint.
- `iron-front-tunnel-3.jpg` — **Command Tunnel — Sapper Chokepoint**: Heavy steel blast-shields bolted across the gallery leave only a narrow firing lane in front of an oak-and-iron officer’s door. An officer’s footlocker sits beside a stack of shell casings. South returns to the signal junction, and north opens directly into the General’s Command Bunker.
- `iron-front-hq.jpg` — **The General's Command Bunker**: Deep beneath the shattered ridge sits a reinforced concrete war room. A long map table pinned with red and black trench flags dominates the floor beneath a steady brass lamp. Standing behind it in mud-hemmed greatcoat and blackened steel stands The Iron General, waiting with sabre drawn. The only exit leads south back into the tunnels.

### Frostpeak Citadel (6)

- `frostpeak-ledge.jpg` — **The Wind-Lashed Approach Ledge**: Knife-edged sleet slashes across a narrow stone switchback carved into the sheer summit face. Towering granite ramparts crown the ridge directly north, where a great iron horn blasts a warning across the peaks — Jarl-King Thrym is dragging a captive to the execution block. Down drops back toward the Iron Front; the Outer Gatehouse looms north.
- `frostpeak-outer-gate.jpg` — **Checkpoint I — The Outer Gatehouse**: Massive granite arches frame the Outer Portcullis, its wrist-thick iron bars bolted shut with a giant-forged lock that no mortal lockpick can turn. Gate-Captain Skaldor holds the courtyard threshold here with the Gatehouse Key chained to his belt. South returns to the approach ledge; north passes through the Outer Portcullis once unlocked and opened.
- `frostpeak-courtyard.jpg` — **The Glacial Courtyard**: Wind-scoured flagstones glitter with black ice across a broad muster yard scaled for twelve-foot warriors. Braziers of burning whale-oil throw long orange shadows across giant weapon racks. South returns through the Outer Gatehouse, and heavy timber doors open north into the Giant Barracks.
- `frostpeak-barracks.jpg` — **Checkpoint II — The Giant Barracks**: Long stone trestle tables and fur-heaped sleeping platforms fill a vaulted garrison hall reeking of hearth-smoke and wet wool. At the northern end stands the massive bronze-studded Inner Bastion Gate, locked tight until Barracks-Jarl Hrimnir yields the Bastion Key. South returns to the courtyard; north climbs into the Bastion Gallery once opened.
- `frostpeak-watch-hall.jpg` — **Checkpoint III — The Keep Watch-Hall**: A narrow, frost-crusted stone gallery winds up the core of the fortress spire. Heavy iron chains hang from wall rings beside the black-iron Execution Spire Door — the final locked checkpoint, keyed solely to Jailer-Giant Varg’s Spire Key. South returns to the barracks; north bursts out onto the Execution Spire once opened.
- `frostpeak-spire.jpg` — **The Execution Spire**: High above the clouds, a circular granite summit platform is ringed by jagged ice parapets. Near the centre stands a frost-rimed execution block where Prisoner Astrid is bound in iron chains, while Jarl-King Thrym looms overhead with his glacial war-maul raised. The only exit leads south back into the Keep Watch-Hall.

## Rooms to check

These have a picture, but the room has since been renamed or rewritten. Repaint only if the picture no longer fits.

- `upper.jpg` — was "Watchtower Upper Floor", now "Watchtower Belfry": Broken windows ring the high belfry, letting in a cold draft that never moves the dust on the beams. Beneath a great bronze bell whose rope sways in still air, a towering Warden in dented plate stands motionless until your boot touches the top step.
- `graveyard-end.jpg` — was "In front of the Chapel", now "Chapel Forecourt": An open gravel forecourt flanked by weeping old oaks and twin tombs dead-ends before an ivy-choked stone chapel whose reinforced oak door remains sealed against the encroaching graveyard silence.
- `chapel.jpg` — was "Inside the Chapel", now "Desecrated Chapel": Mildewed pews and tarnished brass candlesticks stand scattered within the shadowy chapel walls amidst fallen plaster and rotting timber. Crouched near the altar, a bloated ghoul raises bloodied talons as the hinges groan.
- `arachnos-edge.jpg` — was "The Edge of the Web-Forest", now "Web-Forest Edge": Pine branches droop under heavy curtains of sticky white gossamer as the forest closes in, muffling all woodland sounds into deadened stillness.
- `arachnos-threads.jpg` — was "The Threaded Hollow", now "Tangled Threads": Thick cables of gray silk span the gap between ancient trunks like tripwires. Chittering mandibles clack above the canopy as bloated arachnids scuttle across trembling strands.
- `arachnos-lair.jpg` — was "The Queen's Lair", now "The Web-Lair": A cavernous cocoon of sheet-web suspends calcified prey and hollowed armor plates above the forest floor. In the center of the web ceiling, multiple crimson eyes burn through the gloom as an enormous arachnid descends with unnerving grace.
- `plains-cross.jpg` — was "The Crossroads on the Plains", now "The Grand Crossroads": The intersection of old imperial arteries. In the center stands plains-sign, weathered by decades of salt winds and rain.
- `miden-trail.jpg` — was "The Trail to Miden'Nir", now "The Rutted Path": You are in a light forest. A path leads south, but the passage to the east is easy enough. The sprawl of Midgaard can be seen over the plain to the northwest.
- `miden-inn.jpg` — was "The Front of the Inn", now "The Burned Woodsman's Inn": You are standing on a well-worn path which opens into a clearing. An old, wooden building is here, burned out, with a little smoke still coming from its chimney. A painted sign is visible on the porch. The path goes back west.
- `miden-deep.jpg` — was "The Miden'Nir", now "The Iron Canopy": The forest is deep here and the wind blows through the trees and through your hair. To the north, the forest gets lighter. However, the southern path places you even deeper in the wood.
- `miden-crossroads.jpg` — was "A Crossroads in the Forest", now "The Beating Clear": Here footworn paths meet, leading north, south and east. The trees seem to be closing in on you at this point, and you can barely see the sky through the thick branches above your head.

## Area maps

These areas have no illustrated map. Match the maps already in the folder. Each one also needs its pins placed in
`src/data/areaMaps.ts`, so agree the file name first.

- the dwarves
- Thalos
- the city below
- Keep of Mahn-Tor
- Tower of the Sorcerer
- Redferne's Residence
- Trollmoore
- The Waste
- The Toymaker's Warehouse
- The Pale Deep
- The Iron Front
- Frostpeak Citadel

Also: `midennir.jpg` shows the cave mouths only, with no interiors for the drill hall or the warlord's headquarters.

# Royal cards and every combination

Made by `node scripts/royal-cards.mjs`. Do not edit by hand. In the game, type `royals` to search this. From level 5 each card takes one of its two Aspects, the indented lines. The Arcana do not work yet.

## The twelve cards

### King of Spades

Mostly offence.

- **King's Decree** (level 1): Your critical hits make a foe bleed.
- **Sever** (level 1): A hard cut, a quarter harder against a bleeding or chilled foe. Costs 12 spirit.
  - Aspect of the Razor: Sever spends all Bleed on the foe. Each stack adds 22% of a plain blow.
  - Aspect of the North Wind: Sever is 10% more likely to be critical against a chilled foe.
  - Level 42 and up, not working yet. Rift Sever: If Sever kills a target or shatters a [Ward], it immediately strikes a second enemy in the room at 0 Spirit cost.
- **Gale Cleave** (level 5): Strikes every foe fighting you and chills them, so they hit you less often. Costs 22 spirit, then 6 beats to ready.
  - Aspect of the Razor: Gale Cleave also makes your target bleed.
  - Aspect of the North Wind: Gale Cleave gives two stacks of Chill, not one.
- **Arterial Echo** (level 32, not working yet): On tag proc trigger, 45% power. Ready every 2 beats.

### King of Hearts

Mostly support.

- **King's Decree** (level 1): Your healing and shields are 15% stronger.
- **Tide Surge** (level 1): A blow of water that leaves you and your group here Bolstered for two beats. You get 75% of it yourself. Costs 14 spirit.
  - Aspect of the Chalice: Tide Surge heals whoever is worst hurt, you or one of your group here, by 45% of a plain blow. You get 75% of it yourself.
  - Aspect of the Blood-Tide: Tide Surge also tethers the foe.
- **Sympathetic Lance** (level 5): A heavy blow, a third harder against a tethered foe. It heals whoever is worst hurt, you or one of your group here. You get 75% of it yourself. Costs 22 spirit, then 6 beats to ready.
  - Aspect of the Chalice: Sympathetic Lance also heals each of your group here by half as much.
  - Aspect of the Blood-Tide: Sympathetic Lance does 30% of its damage to every other tethered foe.
  - Level 42 and up, not working yet. Abyssal Deluge: Sympathetic Lance strikes all [Tethered] enemies simultaneously at 85% effectiveness (non-propagating).
- **Overflow** (level 32, not working yet): Overheal to ward, 50% power. Applies Ward. Ready every 2 beats.

### King of Diamonds

Mostly offence.

- **King's Decree** (level 1): A hit on a Sundered or Marked foe is 15% more likely to be critical.
- **Crushing Blow** (level 1): Sunders a foe, so it takes more damage. Costs 12 spirit.
  - Aspect of the Anvil: Crushing Blow does 35% more to a foe that is Prone or Rooted.
  - Aspect of the Appraiser: Crushing Blow marks a foe that already has three stacks of Sunder.
- **Pinpoint Spike** (level 5): A heavy blow that marks a foe, so it takes more damage. It leaves you Bolstered for two beats. Costs 22 spirit, then 6 beats to ready.
  - Aspect of the Anvil: Pinpoint Spike also gives a stack of Sunder.
  - Aspect of the Appraiser: A foe you kill while it is Marked gives you back 15 spirit.
  - Level 42 and up, not working yet. Shatterpoint: Pinpoint Spike detonates all [Sunder] stacks on critical hits for 0.30x armor-bypass damage per stack.
- **Faultline Crit** (level 32, not working yet): On crit trigger, 50% power. Applies Prone. Ready every 3 beats.

### King of Clubs

Mostly offence.

- **King's Decree** (level 1): Each Vengeance adds 7% to your damage, not 3%.
- **Cinder Smash** (level 1): Sets a foe burning. Below 70% health it also gives you Vengeance. Costs 12 spirit.
  - Aspect of the Pyre: Cinder Smash scorches a foe that already has three stacks of Burn.
  - Aspect of the Berserker: Cinder Smash costs no spirit while you have four or more Vengeance.
- **Pyre Detonation** (level 5): Strikes every foe fighting you and blows up any Burn on them. Costs 22 spirit, then 6 beats to ready.
  - Aspect of the Pyre: Pyre Detonation scorches every foe it hits.
  - Aspect of the Berserker: Pyre Detonation gives you Vengeance for each foe it hits.
  - Level 42 and up, not working yet. Supernova Collapse: Pyre Detonation leaves a 2-tick molten floor hazard applying 1 [Burn] to all enemies each heartbeat.
- **Unyielding Will** (level 32, not working yet): On tag proc trigger, 8% power. Ready every 2 beats.

### Queen of Spades

Mostly defence.

- **Queen's Presence** (level 1): On one beat in ten, every foe loses its swing.
- **Frost Lash** (level 1): Chills a foe, so it hits you less often. One already chilled is also silenced for two beats. Costs 14 spirit, then 1 beat to ready.
  - Aspect of Stillness: Frost Lash also blinds the foe for two beats.
  - Aspect of the Scythe: A foe hit by Frost Lash takes 15% more from Bleed while the cold lasts.
- **Rime Squall** (level 5): A storm that chills every foe fighting you and hurts them for three beats. Costs 24 spirit, then 7 beats to ready.
  - Aspect of Stillness: Rime Squall blinds every foe on its third beat.
  - Aspect of the Scythe: Each beat of Rime Squall hurts a bleeding foe by 15% of a plain blow more.
  - Level 42 and up, not working yet. Absolute Zero: Rime Squall freezes any enemy reaching 3 [Chill] stacks for 1 tick, bypassing up to 2 ticks of [Control Immunity].
- **Shatter Counter** (level 32, not working yet): Restore spirit, 14% power. Ready every 2 beats.

### Queen of Hearts

Mostly support.

- **Queen's Presence** (level 1): Your healing is 10% stronger, and you regain 2 more spirit a beat.
- **Soul Tether** (level 1): A blow, and you share the pain of a friend: the one you name, or whoever else in your group here is worst hurt. For four beats you take 30% of the damage done to them. It never takes your last point of health. Alone, you get a small Ward. Costs 14 spirit, then 1 beat to ready.
  - Aspect of Empathy: Soul Tether gives you and your group here a Ward of 25% of a plain blow. You get 75% of it yourself.
  - Aspect of Mercy: With Soul Tether you take 45% of the damage done to your friend, not 30%.
  - Level 42 and up, not working yet. Tri-Soul Web: Soul Tether links up to 3 targets simultaneously instead of 2 (all shared damage marked non-propagating).
- **Spring of Grace** (level 5): A blow, and a spring that heals you and your group here for three beats. You get 75% of it yourself. Costs 24 spirit, then 7 beats to ready.
  - Aspect of Empathy: Spring of Grace leaves you and your group here Bolstered for a beat, you at 75%.
  - Aspect of Mercy: Each beat of Spring of Grace heals by 50% of a plain blow, not 35%.
- **Martyr Link** (level 32, not working yet): On low hp trigger, 70% power. Applies Ward. Ready every 2 beats.

### Queen of Diamonds

Mostly defence.

- **Queen's Presence** (level 1): You take 8% less damage.
- **Spire Thrust** (level 1): Roots a foe, so it hits you less often and is easier to flee. Costs 14 spirit, then 1 beat to ready.
  - Aspect of the Quarry: A foe that is Rooted gains a stack of Sunder each beat.
  - Aspect of the Vault: Spire Thrust gives you a Ward of 35% of a plain blow.
- **Obsidian Sanctum** (level 5): Raises black stone around you. You are Bolstered for four beats, and your group here half as much. Costs 24 spirit, then 7 beats to ready.
  - Aspect of the Quarry: Obsidian Sanctum roots the foe, and harms every rooted foe by 15% of a plain blow on each of its four beats.
  - Aspect of the Vault: Obsidian Sanctum gives you 4 spirit on each of its four beats, and each of your group here 2.
  - Level 42 and up, not working yet. Bastion Monolith: Obsidian Sanctum reflects 25% of all melee attacks made against allies inside the room.
- **Stone Skin** (level 32, not working yet): On low hp trigger, 40% power. Applies Bolstered and Ward. Ready every 2 beats.

### Queen of Clubs

Mostly offence.

- **Queen's Presence** (level 1): Foes that hit you take 10% of the damage back.
- **Searing Brand** (level 1): Scorches a foe, so it takes more damage and cannot heal. Costs 14 spirit, then 1 beat to ready.
  - Aspect of the Hearth: Searing Brand gives back 8 spirit if the foe is already Scorched.
  - Aspect of Cinders: Searing Brand also gives Burn to a foe that is already Scorched.
- **Blazing Ring** (level 5): A ring of fire that burns every foe fighting you for three beats. Costs 24 spirit, then 7 beats to ready.
  - Aspect of the Hearth: Each beat of Blazing Ring gives you a Ward of 20% of a plain blow, and each of your group here half of that.
  - Aspect of Cinders: Each beat of Blazing Ring gives every scorched foe another stack of Burn.
- **Hearth Ward** (level 32, not working yet): On low hp trigger, 35% power. Applies Ward. Ready every 3 beats.
  - Phoenix Pyre: Hearth Ward no longer consumes your [Vengeance] stacks when granting its emergency [Ward].

### Jack of Spades

Mostly defence.

- **Jack's Gambit** (level 1): Foes are 5% less likely to hit you.
- **Shadow Lunge** (level 1): Strikes from behind and leaves you Shrouded, so the next blow at you misses. Costs 14 spirit, then 7 beats to ready.
  - Aspect of the Duelist: Shadow Lunge also leaves you Bolstered for two beats.
  - Aspect of the Zephyr: For three beats after Shadow Lunge, you are 25% more likely to get away when you flee.
- **Riposte** (level 5): Turns the next blow aside and chills the foe, so it hits less often. Costs 18 spirit, then 10 beats to ready.
  - Aspect of the Duelist: Riposte also leaves you Bolstered for three beats.
  - Aspect of the Zephyr: When Riposte turns a blow aside, your next skill is ready a beat sooner.
  - Level 42 and up, not working yet. Phantom Riposte: Riposte automatically triggers a free Shadow Lunge counterattack upon a successful parry.
- **Slipstream** (level 32, not working yet): On dodge or parry trigger, 100% power. Ready every 2 beats.

### Jack of Hearts

Mostly support.

- **Jack's Gambit** (level 1): Your skills cost 15% less spirit.
- **Riptide Ward** (level 1): A blow, and a Ward that soaks up damage for whoever is worst hurt, you or one of your group here. You get 75% of it yourself. Costs 14 spirit, then 1 beat to ready.
  - Aspect of Mist: Used below half health, Riptide Ward also leaves you Shrouded.
  - Aspect of Rebound: Riptide Ward hits for 15% of a plain blow more, and chills the foe.
- **Undertow** (level 5): Drags the foe off balance and leaves you Shrouded, so the next blow at you misses. Costs 18 spirit, then 6 beats to ready.
  - Aspect of Mist: Undertow leaves you and your group here Bolstered for a beat, you at 75%.
  - Aspect of Rebound: Undertow hits for 75% of a plain blow more, and blinds the foe for a beat.
- **Mending Tide** (level 1): A blow, and healing for whoever is worst hurt, you or one of your group here. You get 75% of it yourself. Costs 14 spirit, then 1 beat to ready.
- **Mirror Pool** (level 32, not working yet): On ward break trigger, 45% power. Applies Blind. Ready every 2 beats.
  - Aspect of Rebound: Deals 0.45x water splash damage to the attacker when your [Ward] breaks.
  - Tidal Reflection: Mirror Pool immediately reforms 40% of the shattered [Ward] after splashing [Blind].

### Jack of Diamonds

Mostly offence.

- **Jack's Gambit** (level 1): You take 5% less damage.
- **Shrapnel Snare** (level 1): Sunders a foe, so it takes more damage. Costs 14 spirit, then 1 beat to ready.
  - Aspect of Sabotage: Shrapnel Snare also silences the foe for a beat.
  - Aspect of the Broker: Shrapnel Snare gives back 6 spirit if the foe is already Sundered or Marked.
  - Level 42 and up, not working yet. Tectonic Minefield: Shrapnel Snare leaves an active trap in the room that triggers a second time on the next enemy entry or strike.
- **Brace Impact** (level 5): A hard blow from behind your guard. A foe that hits you this beat takes three quarters of the damage back. Gives you Vengeance. Costs 18 spirit, then 6 beats to ready.
  - Aspect of Sabotage: A foe that hits you while you are braced gains a stack of Sunder.
  - Aspect of the Broker: When the brace ends, all your Vengeance turns into spirit, 8 for each stack.
- **Guardian Intercept** (level 32, not working yet): Intercept ally damage, 25% power. Applies Marked. Ready every 2 beats.

### Jack of Clubs

Mostly offence.

- **Jack's Gambit** (level 1): You start each fight with one Vengeance, and a kill gives 15 spirit.
- **Meteor Charge** (level 1): A crashing blow that knocks a foe down, so it loses its next swing. Costs 14 spirit, then 2 beats to ready.
  - Aspect of the Vanguard: Meteor Charge leaves a trail of fire: every foe fighting you gains a stack of Burn.
  - Aspect of the Lion: Meteor Charge also gives you Vengeance when it hits.
  - Level 42 and up, not working yet. Cataclysmic Rush: Meteor Charge resets its cooldown once per 4 ticks if the target has [Burn] or [Scorch], dealing +0.35x fire damage.
- **Roar of Defiance** (level 5): You gain two Vengeance and are Bolstered for three beats. Your group here is Bolstered half as much. Costs 18 spirit, then 6 beats to ready.
  - Aspect of the Vanguard: If two or more foes are fighting you, Roar of Defiance gives you a Ward of 40% of a plain blow, and each of your group here half of that.
  - Aspect of the Lion: With three or more Vengeance, Roar of Defiance silences every foe fighting you for a beat.
- **Flashpoint** (level 32, not working yet): Cleanse tag, 10% power. Applies Vengeance. Ready every 2 beats.

## What the words mean

- **Arcana**: What a king, queen and jack make together. The king and queen choose which. It does nothing until level 25.
- **Aspect**: A choice you make for each royal card from level 5. It changes both skills you use. You can change it whenever you are not in a fight.
- **Beat**: One round of a fight, a second and a half long. You act once and each foe swings once.
- **Plain blow**: The middle of your weapon’s damage, with nothing added.
- **Spirit**: What skills cost. You have 100 at the start of a fight and regain 8 a beat, or more or less with your Resolve.
- **Critical**: A hit that does double damage, after every other bonus. One swing in twenty is critical by itself, and Wits adds to the chance.
- **Stack**: How many times over something is in a state. The most is 5. Some skills need 3.
- **Group**: Those you have joined with when playing together. Only those in the same room gain from your skills.
- **Bleed**: Each beat a foe takes 12% of a plain blow for each stack. Nothing raises or lowers it but what says so. It stacks up to 5 times. It lasts up to 6 beats, and using it again starts that afresh.
- **Burn**: Each beat a foe takes 12% of a plain blow for each stack, as with Bleed, and Pyre Detonation can blow it up. It stacks up to 5 times. It lasts up to 6 beats, and using it again starts that afresh.
- **Chill**: A foe is 4% less likely to hit you, and 2% more for each stack after the first. It stacks up to 5 times. It lasts up to 6 beats, and using it again starts that afresh.
- **Sunder**: A foe takes 12% more from your blows, and 2% more for each stack after the first. It stacks up to 5 times. It lasts up to 6 beats, and using it again starts that afresh.
- **Marked**: A foe takes 12% more from your blows. It lasts up to 7 beats and adds to Sunder and Scorch.
- **Scorch**: A foe takes 12% more from your blows and cannot heal itself. It lasts up to 6 beats, and using it again starts that afresh.
- **Rooted**: A foe is 5% less likely to hit you, and cannot cut you off when you flee. It lasts up to 5 beats.
- **Tethered**: 20% of the damage your blows do to a foe heals you. It lasts up to 6 beats, and using it again starts that afresh.
- **Prone**: Knocked down. A foe loses its next swing getting up.
- **Silenced**: A foe cannot use its own skills. It can still swing.
- **Blind**: A foe is 10% less likely to hit you.
- **Ward**: A shield that takes damage before your health does. A new one does not add to the old: the larger stays. It goes when the fight ends.
- **Bolstered**: You take 20% less damage from each hit, or three quarters of that from your own hearts. It does not stack: a longer one takes the place of a shorter.
- **Vengeance**: Each stack adds 3% to the damage of your blows, or 7% with the King of Clubs. It stacks up to 5 times. It lasts until the fight ends or something spends it.
- **Shrouded**: The next swing at you misses, whoever makes it.
- **Braced**: Ready for a blow, for the swings of one beat. A foe that hits you takes part of the damage back.
- **Aura**: The always-on part of an Arcana. Not in the game yet.
- **Catalyst**: The part of an Arcana that builds Resonance when you do a certain thing. Not in the game yet.
- **Resonance**: What a Catalyst builds, up to 5. The level 40 skill needs 3 or more, and does more for each. Not in the game yet.
- **Power**: How strong a skill is beside a plain blow. Not in the game yet.
- **x**: A share of a plain blow: 0.25x is a quarter of one. Not in the game yet.
- **Cleanse**: Takes a harmful state off you or one of your group. Not in the game yet.
- **Debuff**: Any harmful state, such as Burn or Blind. Not in the game yet.
- **Tag**: Another word for a state, such as Bleed or Ward. Not in the game yet.
- **Proc**: When one thing sets off another by itself. Not in the game yet.
- **Overheal**: Healing beyond full health. Not in the game yet.
- **Splash**: Harm to foes beside the one you struck. Not in the game yet.
- **Execution**: Does more to a foe that is nearly dead. Not in the game yet.
- **Balance**: How soon you can act again after a skill. Not in the game yet.
- **Tempo**: How soon your skills are ready. Not in the game yet.
- **Cooldown**: The beats before a skill can be used again. Not in the game yet.
- **Parry**: Turning a blow aside. Not in the game yet.
- **Telegraph**: A foe’s warning that it is about to do something large. Not in the game yet.
- **Control Immunity**: A short time in which a foe cannot be stopped again. Not in the game yet.
- **Non-propagating**: Harm or healing that sets nothing else off, so it cannot feed on itself. Not in the game yet.
- **Threat**: How firmly foes keep to the one they are fighting. Not in the game yet.
- **Mitigation**: Less harm taken, or a better chance to shrug off a state. Not in the game yet.
- **Evasion**: The chance that a blow misses. Not in the game yet.
- **Hazard**: Something left in the room that acts on every beat. Not in the game yet.
- **Intercept**: Taking damage meant for one of your group. Not in the game yet.

## The sixteen Arcana

### I. The Magician

- **Aura** (level 25): [Tethered] and [Chill] targets take +10% precision damage.
- **Catalyst** (level 25): Hitting a [Chill] or [Tethered] foe with a strike grants +1 Resonance and restores 10 Spirit.
- **Arcane Severance** (level 40): Strikes target for 1.15x + 0.35x/Res damage, pulses 0.75x + 0.25x/Res heal to lowest-HP ally, and inflicts [Silenced] (1t).

### II. The High Priestess

- **Aura** (level 25): Allies in room gain +10% Spirit regen and +10% resist to [Silenced] and [Blind].
- **Catalyst** (level 25): Applying [Tethered] or [Chill] grants +1 Resonance and restores 12 HP to lowest-HP ally.
- **Tidal Sanctuary** (level 40): Heals party for 1.15x + 0.40x/Res, applies [Bolstered] (2 stacks), and inflicts [Chill] on room foes.

### III. The Empress

- **Aura** (level 25): Party [Ward] shields and healing received increase by +12%.
- **Catalyst** (level 25): Healing or shielding a [Rooted] or [Bolstered] ally grants +1 Resonance and a 0.25x [Ward].
- **Verdant Bastion** (level 40): Grants party a [Ward] (1.25x + 0.45x/Res), deals 0.70x + 0.20x/Res earth/water pulse, and roots primary foe (2t).

### IV. The Emperor

- **Aura** (level 25): Room allies gain +12% physical/fire mitigation and threat stability.
- **Catalyst** (level 25): Applying [Sunder], [Rooted], or [Vengeance] grants +1 Resonance and +8% armor for 2 ticks.
- **Sovereign Mandate** (level 40): Slams room foes for 0.95x + 0.30x/Res damage, applies [Sunder] + [Marked], and grants party [Ward] (1.00x + 0.35x/Res).

### V. The Hierophant

- **Aura** (level 25): Room ground grants +10% status resistance and +10% healing efficiency.
- **Catalyst** (level 25): Applying [Marked] or [Tethered] grants +1 Resonance and restores 12 Spirit to self/ally.
- **Consecrated Ground** (level 40): Creates a 3-tick sanctum (1.10x + 0.40x/Res total heal/shield) and inflicts [Rooted] + [Marked] on primary foe.

### VI. The Lovers

- **Aura** (level 25): Linked/allied targets share +10% damage/healing output and +10% Spirit regen.
- **Catalyst** (level 25): Applying [Burn] or [Tethered] grants +1 Resonance and heals lowest-HP ally for 0.45x.
- **Twin Flame & Tide** (level 40): Deals 1.10x + 0.35x/Res fire damage, heals/bolsters bonded ally for 0.90x + 0.30x/Res, and applies [Scorch].

### VII. The Chariot

- **Aura** (level 25): Moving rooms or breaking guards grants +12% tempo and +8% damage for 2 ticks.
- **Catalyst** (level 25): Applying [Bleed], [Burn], or [Sunder] grants +1 Resonance and advances Balance by 0.20s.
- **Relentless Charge** (level 40): Deals 1.40x + 0.45x/Res physical/fire damage, inflicts [Prone] (1t), and grants a [Ward] (0.50x + 0.20x/Res).

### VIII. Strength

- **Aura** (level 25): [Vengeance] max stacks +1 and incoming heavy hit damage reduced by 12%.
- **Catalyst** (level 25): Gaining [Vengeance] or applying [Burn]/[Sunder] grants +1 Resonance and +10% crit chance (2t).
- **Unbroken Might** (level 40): Consumes [Vengeance] for 1.35x + 0.45x/Res burst, knocks [Prone] (1t), and grants [Bolstered] (2 stacks).

### XI. Justice

- **Aura** (level 25): Targets with [Sunder] or [Marked] suffer -10% evasion and -10% ward strength.
- **Catalyst** (level 25): Landing a crit or interrupting a telegraph grants +1 Resonance and refreshes [Marked] or [Sunder].
- **Scale of Ruin** (level 40): Deals 1.35x + 0.45x/Res damage (+35% if target has 2+ tags) and strips enemy wards.

### XIII. Death

- **Aura** (level 25): Enemies below 40% HP in the room take +12% damage from your attacks.
- **Catalyst** (level 25): Consuming [Bleed] or [Burn] stacks grants +1 Resonance and deals 0.25x splash damage.
- **Final Severance** (level 40): High-execution strike (1.55x + 0.55x/Res; +50% below 35% HP) applying [Bleed] and [Burn].

### XIV. Temperance

- **Aura** (level 25): Converts 15% of overhealing or [Vengeance] into a balanced HP/Spirit pool.
- **Catalyst** (level 25): Triggering [Burn] or [Tethered] damage grants +1 Resonance and cleanses 1 debuff from self/ally.
- **Alchemical Crucible** (level 40): Balances party HP% (0.95x + 0.30x/Res heal) and deals 1.05x + 0.35x/Res fire/water burst.

### XV. The Devil

- **Aura** (level 25): Enemies with [Sunder] or [Bleed] suffer -15% healing received and +12% crit damage taken.
- **Catalyst** (level 25): Hitting a [Rooted], [Marked], or [Bleed] target grants +1 Resonance and deals 0.30x bonus damage.
- **Iron Shackles** (level 40): Deals 1.40x + 0.45x/Res damage, inflicts [Rooted] (2t) + [Sunder], and drains 15 Spirit.

### XVI. The Tower

- **Aura** (level 25): Attacks against [Ward], [Chill], or [Burn] targets deal +15% break/crit damage.
- **Catalyst** (level 25): Applying [Scorch] or [Chill] grants +1 Resonance and deals 0.35x shock/burn burst.
- **Cataclysm** (level 40): Shatters wards (+75% ward damage) for 1.45x + 0.50x/Res AoE damage and inflicts [Scorch] + [Silenced] (1t).

### XIX. The Sun

- **Aura** (level 25): All allies gain +10% outgoing damage and +10% healing in lit/open rooms.
- **Catalyst** (level 25): Breaking a [Ward] or landing a [Tethered]/burn hit grants +1 Resonance and bolsters allies.
- **Solar Surge** (level 40): Cleanses negative tags on party, grants [Bolstered] + [Ward] (0.90x + 0.30x/Res), and blasts foes for 1.10x + 0.35x/Res.

### XX. Judgement

- **Aura** (level 25): When below 50% HP, gain +15% damage/healing and +1 Resonance on next trigger.
- **Catalyst** (level 25): Triggering a Slot-4 reaction or [Scorch]/[Marked] hit grants +1 Resonance and 15 Spirit.
- **Final Reckoning** (level 40): Deals 1.15x + 0.38x/Res AoE damage, cleanses self debuffs, and restores 0.85x + 0.30x/Res HP/Ward.

### XXI. The World

- **Aura** (level 25): Grants +8% to all resistances and +8% to all outgoing damage/healing.
- **Catalyst** (level 25): Any status combo ([Sunder] + [Bleed]/[Burn]/[Tethered]) grants +1 Resonance and 10 HP/Spirit.
- **Worldbreaker** (level 40): Full-room tremor dealing 1.10x + 0.35x/Res damage, knocking [Prone] (1t), and granting party [Ward] (0.85x + 0.30x/Res).

## All 64 combinations

| Cards | Arcana | Skills |
| --- | --- | --- |
| King of Spades, Queen of Spades, Jack of Spades | XIII. Death | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Final Severance |
| King of Spades, Queen of Spades, Jack of Hearts | XIII. Death | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Final Severance |
| King of Spades, Queen of Spades, Jack of Diamonds | XIII. Death | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Final Severance |
| King of Spades, Queen of Spades, Jack of Clubs | XIII. Death | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Final Severance |
| King of Spades, Queen of Hearts, Jack of Spades | I. The Magician | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Arcane Severance |
| King of Spades, Queen of Hearts, Jack of Hearts | I. The Magician | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Arcane Severance |
| King of Spades, Queen of Hearts, Jack of Diamonds | I. The Magician | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Arcane Severance |
| King of Spades, Queen of Hearts, Jack of Clubs | I. The Magician | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Arcane Severance |
| King of Spades, Queen of Diamonds, Jack of Spades | XI. Justice | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Scale of Ruin |
| King of Spades, Queen of Diamonds, Jack of Hearts | XI. Justice | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Scale of Ruin |
| King of Spades, Queen of Diamonds, Jack of Diamonds | XI. Justice | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Scale of Ruin |
| King of Spades, Queen of Diamonds, Jack of Clubs | XI. Justice | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Scale of Ruin |
| King of Spades, Queen of Clubs, Jack of Spades | VII. The Chariot | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Relentless Charge |
| King of Spades, Queen of Clubs, Jack of Hearts | VII. The Chariot | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Relentless Charge |
| King of Spades, Queen of Clubs, Jack of Diamonds | VII. The Chariot | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Relentless Charge |
| King of Spades, Queen of Clubs, Jack of Clubs | VII. The Chariot | King's Decree, Sever, Gale Cleave, Arterial Echo, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Relentless Charge |
| King of Hearts, Queen of Spades, Jack of Spades | II. The High Priestess | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Tidal Sanctuary |
| King of Hearts, Queen of Spades, Jack of Hearts | II. The High Priestess | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Tidal Sanctuary |
| King of Hearts, Queen of Spades, Jack of Diamonds | II. The High Priestess | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Tidal Sanctuary |
| King of Hearts, Queen of Spades, Jack of Clubs | II. The High Priestess | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Tidal Sanctuary |
| King of Hearts, Queen of Hearts, Jack of Spades | XIX. The Sun | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Solar Surge |
| King of Hearts, Queen of Hearts, Jack of Hearts | XIX. The Sun | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Solar Surge |
| King of Hearts, Queen of Hearts, Jack of Diamonds | XIX. The Sun | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Solar Surge |
| King of Hearts, Queen of Hearts, Jack of Clubs | XIX. The Sun | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Solar Surge |
| King of Hearts, Queen of Diamonds, Jack of Spades | III. The Empress | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Verdant Bastion |
| King of Hearts, Queen of Diamonds, Jack of Hearts | III. The Empress | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Verdant Bastion |
| King of Hearts, Queen of Diamonds, Jack of Diamonds | III. The Empress | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Verdant Bastion |
| King of Hearts, Queen of Diamonds, Jack of Clubs | III. The Empress | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Verdant Bastion |
| King of Hearts, Queen of Clubs, Jack of Spades | XIV. Temperance | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Alchemical Crucible |
| King of Hearts, Queen of Clubs, Jack of Hearts | XIV. Temperance | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Alchemical Crucible |
| King of Hearts, Queen of Clubs, Jack of Diamonds | XIV. Temperance | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Alchemical Crucible |
| King of Hearts, Queen of Clubs, Jack of Clubs | XIV. Temperance | King's Decree, Tide Surge, Sympathetic Lance, Overflow, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Alchemical Crucible |
| King of Diamonds, Queen of Spades, Jack of Spades | XV. The Devil | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Iron Shackles |
| King of Diamonds, Queen of Spades, Jack of Hearts | XV. The Devil | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Iron Shackles |
| King of Diamonds, Queen of Spades, Jack of Diamonds | XV. The Devil | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Iron Shackles |
| King of Diamonds, Queen of Spades, Jack of Clubs | XV. The Devil | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Iron Shackles |
| King of Diamonds, Queen of Hearts, Jack of Spades | V. The Hierophant | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Consecrated Ground |
| King of Diamonds, Queen of Hearts, Jack of Hearts | V. The Hierophant | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Consecrated Ground |
| King of Diamonds, Queen of Hearts, Jack of Diamonds | V. The Hierophant | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Consecrated Ground |
| King of Diamonds, Queen of Hearts, Jack of Clubs | V. The Hierophant | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Consecrated Ground |
| King of Diamonds, Queen of Diamonds, Jack of Spades | XXI. The World | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Worldbreaker |
| King of Diamonds, Queen of Diamonds, Jack of Hearts | XXI. The World | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Worldbreaker |
| King of Diamonds, Queen of Diamonds, Jack of Diamonds | XXI. The World | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Worldbreaker |
| King of Diamonds, Queen of Diamonds, Jack of Clubs | XXI. The World | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Worldbreaker |
| King of Diamonds, Queen of Clubs, Jack of Spades | IV. The Emperor | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Sovereign Mandate |
| King of Diamonds, Queen of Clubs, Jack of Hearts | IV. The Emperor | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Sovereign Mandate |
| King of Diamonds, Queen of Clubs, Jack of Diamonds | IV. The Emperor | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Sovereign Mandate |
| King of Diamonds, Queen of Clubs, Jack of Clubs | IV. The Emperor | King's Decree, Crushing Blow, Pinpoint Spike, Faultline Crit, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Sovereign Mandate |
| King of Clubs, Queen of Spades, Jack of Spades | XVI. The Tower | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Cataclysm |
| King of Clubs, Queen of Spades, Jack of Hearts | XVI. The Tower | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Cataclysm |
| King of Clubs, Queen of Spades, Jack of Diamonds | XVI. The Tower | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Cataclysm |
| King of Clubs, Queen of Spades, Jack of Clubs | XVI. The Tower | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Frost Lash, Rime Squall, Shatter Counter, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Cataclysm |
| King of Clubs, Queen of Hearts, Jack of Spades | VI. The Lovers | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Twin Flame & Tide |
| King of Clubs, Queen of Hearts, Jack of Hearts | VI. The Lovers | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Twin Flame & Tide |
| King of Clubs, Queen of Hearts, Jack of Diamonds | VI. The Lovers | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Twin Flame & Tide |
| King of Clubs, Queen of Hearts, Jack of Clubs | VI. The Lovers | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Soul Tether, Spring of Grace, Martyr Link, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Twin Flame & Tide |
| King of Clubs, Queen of Diamonds, Jack of Spades | VIII. Strength | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Unbroken Might |
| King of Clubs, Queen of Diamonds, Jack of Hearts | VIII. Strength | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Unbroken Might |
| King of Clubs, Queen of Diamonds, Jack of Diamonds | VIII. Strength | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Unbroken Might |
| King of Clubs, Queen of Diamonds, Jack of Clubs | VIII. Strength | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Spire Thrust, Obsidian Sanctum, Stone Skin, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Unbroken Might |
| King of Clubs, Queen of Clubs, Jack of Spades | XX. Judgement | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shadow Lunge, Riposte, Slipstream, Final Reckoning |
| King of Clubs, Queen of Clubs, Jack of Hearts | XX. Judgement | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Riptide Ward, Undertow, Mending Tide, Mirror Pool, Final Reckoning |
| King of Clubs, Queen of Clubs, Jack of Diamonds | XX. Judgement | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Shrapnel Snare, Brace Impact, Guardian Intercept, Final Reckoning |
| King of Clubs, Queen of Clubs, Jack of Clubs | XX. Judgement | King's Decree, Cinder Smash, Pyre Detonation, Unyielding Will, Queen's Presence, Searing Brand, Blazing Ring, Hearth Ward, Jack's Gambit, Meteor Charge, Roar of Defiance, Flashpoint, Final Reckoning |

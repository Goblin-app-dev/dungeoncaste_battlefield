> Design reference, supplied by the project owner on 2026-12-07. v1 has the court cards up to level 24; leave the rest.
> It proposes Python; this project is TypeScript, so take the rules and not the stack.

Project Handoff: Deck-of-Fate Combat & Progression System (LitRPG Dungeon MUD)
This handoff captures both what we built and finalized and how we arrived at each decision—including rejected ideas, course corrections, and Red Team balance hardening—so you or an AI coding assistant can pick up straight into implementation without repeating design detours.
1. Narrative & Design Evolution (Key Discussions & Course Corrections)

* Why We Replaced Abstract "Essences" with Cards & Tarot:
   * The system started as a collectible card combat and progression framework designed to replace generic "essences" with tactical readability, steady leveling rewards, and parity across builds.
   * Hearts & `[Tethered]`: We initially placed `[Chill]` on Hearts, then caught the thematic clash—Hearts represent warmth, vitality, water, emotion, and magic rather than freezing ice. We moved `[Chill]` to Spades and selected `[Tethered]` for Hearts so Hearts act as tactical conductors of sympathetic links (allied lifelines and hostile damage/healing sharing).
* Why We Cut Pip Cards (`2–10`) in Favor of Self-Contained Court Cards:
   * We initially explored pairing Court Cards with `2–10` Pip cards / Awakening Stones in sockets, then decided that was unnecessary complexity and inventory clutter.
   * Instead, each of the 12 Court Cards (`King`, `Queen`, `Jack` × 4 suits) is a self-contained 4-ability kit with Rank-II binary Aspects (`A` vs. `B`) and late-game Sovereign Evolutions.
* Previewing vs. Locking & Free Same-Card Upgrades:
   * Players can slot owned cards into Preview slots freely to test combinations and inspect resulting Ace Confluences with zero combat effect or lock cost.
   * Locking a card commits it to active play—starting with Skill 1 (Passive) and Skill 2 (Active Verb) on your first locked card at Level 1.
   * Slotting a higher-rarity version of a card you already have locked at a Sanctuary Shrine is free and preserves `card_xp`, whereas swapping to a different card uses Free Lock/Respec Tokens (milestones) or unspent XP + Gold.
* 50-Level Curve, Level 25 Ace Awakening, Level 40 Full Kit & Levels 40–50 Endgame:
   * We expanded to Levels 1–50 across five non-metal card rarity tiers: Unbound (`1–10`), Inked (`11–20`), Gilded (`21–30`), Arcane (`31–40`), and Sovereign (`41–50`).
   * Ace Awakening occurs at Level 25 (Apex 1 Aura + Apex 2 Catalyst), all 15 base skills are unlocked by Level 40 (Apex 3 Finisher), and Levels 40–50 stay exciting through Sovereign Skill Evolutions (Lvls 42, 45, 48), a 4th-Suit Splice slot (Lvl 44), Ace Overcharge (Lvl 46), Sovereign Abyss dungeon mutators, and Level 50 Paragon XP.
* Jokers as High-Value Wildcard Chase Cards:
   * Jokers are ultra-rare wildcards (`max 1` equipped in the primary Spread, plus Level-44 Splice compatibility) that can imprint as any of the 12 Court Cards, re-imprint at Sanctuary Shrines with minimal friction, and scale in potency and Resonance cap (`+1` max Resonance at Sovereign). Even low-rarity Jokers carry major trade/utility value because they complete Spreads or enable build pivots.
* Two Red Team Balance Audits:
   * Audit #1 (Exploits & Progression Traps): Fixed card-order lock-skipping by tying slot unlocks to stable slot identity rather than mutable lock order; capped `Cataclysmic Rush` cooldown resets (`once per 4 ticks`); added `non_propagating: true` to `[Tethered]` splash chains to prevent runaway feedback loops; and added minimum character-level floors on early paid slot unlocks.
   * Audit #2 (Level-by-Level & Archetype Parity): Added Level-1 Skill-2 active access so early levels aren't passive-only; added a Lone Card Resonance boost when only 1 card is locked so Queen/Jack starters don't lag King starters in early solo delves; and kept card rarity potency additive (`+5%` per tier: `1.00x`–`1.20x`) on the card's own skills to keep builds within a target 45%–55% win-rate band.

2. Finalized System Architecture & Ruleset

* Live Room & Tick Engine:
   * `1.5s` fixed room heartbeat (`TICK_SECONDS = 1.5`) running per active combat room in `asyncio`, draining a command queue sorted by `(priority_tier, -agility, sequence_id)` while keeping combat math in pure, synchronous modules shared with a headless balance simulator.
   * Core pools: HP, Spirit (`0–100` base, `8/tick` regen), Global Balance (`1`-tick off-balance on active commands), and Resonance (`0–5` base, `6` with Sovereign Joker; Catalysts grant `+1` max every `2` ticks; Finishers require `3+` Resonance).
* 4 Suits & 20 Status Tags:
   * Spades (Air / Blades): `[Bleed]`, `[Chill]`, `[Silenced]`
   * Hearts (Water / Life / Magic): `[Bolstered]`, `[Ward]`, `[Tethered]`
   * Diamonds (Earth / Craft / Precision): `[Sunder]`, `[Rooted]`, `[Marked]`
   * Clubs (Fire / Will / Warding): `[Burn]`, `[Scorch]`, `[Vengeance]`
   * Hard Control & Universal: `[Stunned]`, `[Prone]`, `[Blind]`, `[Parrying]`, `[Shrouded]`, `[Telegraphing]`, `[Control Immunity]`, `[Exhausted]`
* 42 Combat Primitives:
   * Grouped across 6 categories: Damage & Scaling (`8`), Healing & Warding (`6`), Tag & State Control (`8`), Positioning & Room Hazards (`6`), Resource & Cooldown Economy (`6`), and Reactions, Triggers & Passives (`8`).
* 15-Ability Spread & 16 Major Arcana Confluences:
   * 12 Court Cards (4 skills each + Rank-II Aspects + Lvl 42/45/48 Sovereign Evolutions) + 1 Joker (`joker.yaml`) + 16 Major Arcana Confluences (`01_the_magician.yaml` through `21_the_world.yaml`, each with a `2.40x` baseline at 3 Resonance scaling to `3.20x` at 5 Resonance).

3. Deliverables Already Produced & Recommended Next Coding Steps

* YAML Data Bundle (`deck_of_fate_yaml_bundle.zip`): Contains all 29 YAML files—12 Court Cards under `deck_of_fate/court_cards/`, 16 Major Arcana Confluences under `deck_of_fate/arcana/`, and `deck_of_fate/special/joker.yaml`.
* Immediate Next Coding Tasks:
   1. Implement `schemas/cards.py` and `schemas/combat.py` in Pydantic v2 to load and validate the 29 YAML definitions.
   2. Implement `rules/tags.py`, `rules/primitives.py`, and `rules/tick_resolver.py` using the Red Team guardrails.
   3. Wire `sim/cli_sim.py` to load the YAML files directly and verify 1v1 and 3v3 win rates sit inside the 45%–55% band before hooking up `world/room_runner.py`.

Would you like to start by generating the Pydantic v2 schemas (`schemas/cards.py` and `schemas/combat.py`) or the pure rules engine (`rules/tags.py`, `rules/primitives.py`, and `rules/tick_resolver.py`)?

# Warcraft III & Warcraft Forever: Cross-Pollination Master Roadmap
## 7-Part Trans-Title Expansion Architecture
**Document Version:** 1.0 (Master Systems & Narrative Roadmap)  
**Lead Designer:** Systems & Class Balance Team  

---

## 1. Executive Design Philosophy: The "Forsaken Kingdom" Precedent

> *The launch of **Warcraft III Reforged: Forsaken Kingdom** demonstrated the immense creative power of narrative and mechanical cross-pollination. By exploring the four-year gap between Arthas’s return to Lordaeron and the establishment of the Undercity through the eyes of Garek Bandarion, the RTS delivered a compelling semi-open world RPG campaign while introducing the **Forsaken Paladin** as a high-impact Tavern Hero. In turn, **World of Warcraft Forever** received the narrative groundwork, thematic assets, and class-fantasy backing to validate the Undead Paladin.*
>
> *Our objective is to replicate this synergy across seven new expansions. Each expansion pairs a dedicated Warcraft III Reforged campaign—utilizing the "Rexxar-style" persistent hero engine, 24-unit selection cap, and Definitive Edition fidelity—with a direct Ascension Class, world hub, and dungeon/raid tier in World of Warcraft Forever.*
>
> *As always, our foundational pillar remains inviolate: **The frontline tanking meta in World of Warcraft Forever is the exclusive domain of Protection Warriors, Protection Paladins, and Feral Druids.** Under no circumstances do cross-pollinated classes infringe upon the tanking role. Every newly introduced hero class is engineered strictly for DPS or Healer/Support archetypes.*

---

## 2. Expansion Matrix Overview

| Expansion # | Warcraft III Reforged Expansion | Primary WC3 Hero Unit | Warcraft Forever Cross-Pollination | Role Archetypes | Primary Zone / Hub |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **I** | *Echoes of the Loa* | Shadow Hunter of Sen'jin | **The Shadow Hunter** (Ascension) | Ranged Phys DPS / Reactive Healer | Echo Isles / Sunken Temple |
| **II** | *The Silicon Core* | High Tinkerer / Omni-Rigger | **The Tinkerer** (Ascension) | Ranged Phys DPS / Positional Healer | Deeprun Tram / Gnomeregan |
| **III** | *The Violet Covenant* | Kirin Tor Spellblade | **The Battlemage** (Ascension) | Melee Elemental DPS / Mid-Range Cleave | Dalaran Crater / Azshara |
| **IV** | *Umbral Vigil* | Warden Shadow-Stalker | **The Warden** (Ascension) | Melee Control DPS / Mid-Range Physical | Barrow Deeps / Mount Hyjal |
| **V** | *The Burning Path* | Wandering Blademaster | **The Blade Master** (Ascension) | Burst Evasion DPS / Sustained Cleave | Alterac Peaks / Nagrand Border |
| **VI** | *Requiem of Eversong* | Banshee Ranger Elite | **The Dark Ranger** (Ascension) | Ranged Summoner DPS / Shadow Debuffer | Ghostlands / Deadwind Pass |
| **VII** | *The Animus Theorem* | Kel'Thuzad's Soulbinder | **The Necromancer** (Ascension) | Attrition DoT DPS / Swarm Pet DPS | Scholomance / Karazhan Crypts |

---

## 3. Detailed Expansion Roadmaps

```
                           THE CROSS-POLLINATION PIPELINE
   =============================================================================
   WARCRAFT III REFORGED (RTS/RPG)          WORLD OF WARCRAFT FOREVER (MMORPG)
   -------------------------------          ----------------------------------
   Narrative Groundwork (Campaign)   --->   Ascension Ritual & Lore Questline
   RTS Hero Abilities (Tavern Hero)  --->   Baseline Toolkit & Specializations
   Creep Camps & Boss Mechanics      --->   5-Man Dungeons & Raid Encounters
   Environmental Asset Kits          --->   World Hubs & Overworld Anomalies
   =============================================================================
```

---

### Expansion I: *Echoes of the Loa* $\leftrightarrow$ The Shadow Hunter

#### 1. Warcraft III Reforged: *Echoes of the Loa*
*   **Narrative Campaign:** Set during the exodus of the Darkspear tribe from their home archipelago to the shores of Durotar. Players follow young Rokhan and the witch doctor Sen'jin in his final days, navigating treacherous naga incursions and dark sea witch rituals. The campaign utilizes a dual-layer map: the surface jungles of the Darkspear Isles and the spiritual underworld known as The Other Side.
*   **New RTS Tavern Hero – Shadow Hunter (Agility/Intelligence):**
    *   **Voodoo Hex (Q):** Curses an enemy ground unit, reducing armor by $3/5/7$ and causing $20\%$ of damage taken to ripple to nearby foes.
    *   **Serpent Ward: Rejuvenation (W):** Summons an immovable totem with 120 HP that pulses a 45 HP heal to the lowest health nearby allied unit every 2 seconds for 20 seconds.
    *   **Shadow Jaunt (E - Passive):** Upon receiving a physical attack, the hero has a $15/25/35\%$ chance to enter the spirit realm for 1.25 seconds, dropping aggro and ignoring unit collision.
    *   **Death's Dance (R - Ultimate):** Channels the Loa Bwonsamdi. For 15 seconds, the Shadow Hunter’s attacks pierce 100% of armor and grant 30% lifesteal to all nearby friendly units.

#### 2. Warcraft Forever Implementation: The Shadow Hunter
*   **The Ascension:** Level 60 Priest or Hunter with 300/300 Alchemy. Players synthesize the *Elixir of the Crossroads* in the Sunken Temple, dying to bargain directly with Bwonsamdi.
*   **Role & Specializations:** Mail Armor / Thrown Weapons, Bows.
    *   *Headhunter (Ranged Physical DPS):* First true user of Thrown Weapons in the endgame meta. Stacks armor-penetration debuffs and consumes *Voodoo* to unleash bouncing weapon flurries.
    *   *Spirit Ward (Reactive Healer):* Drops static wards and applies delayed-trigger shields (*Hex of Protection*) that burst heal targets when falling below 20% HP.
*   **World Integration:**
    *   **Hub:** *Zul'Sen'jin* (an elevated coastal sanctuary on the southern cliffs of Durotar).
    *   **Dungeon:** *The Altars of Zalazane* (Level 60, 5-man). A ritual dungeon beneath Echo Isles featuring multi-stage totem puzzles and shifting spirit-realm phases.

---

### Expansion II: *The Silicon Core* $\leftrightarrow$ The Tinkerer

#### 1. Warcraft III Reforged: *The Silicon Core*
*   **Narrative Campaign:** Explores the tragic political split between High Tinker Gelbin Mekkatorque and Sicco Thermaplugg directly prior to the radioactive venting of Gnomeregan. Players engineer the first Omni-Harness prototypes, deploy mechanical armies against trogg swarms, and explore the forgotten titan conduits deep beneath Dun Morogh.
*   **New RTS Tavern Hero – Omni-Rigger (Intelligence):**
    *   **Deploy Micro-Turret (Q):** Deploys an automated turret dealing $18/28/38$ piercing damage to ground and air units. Lasts 25 seconds. (Max 2 active).
    *   **Rocket Salvo (W):** Launches a barrage of three micro-missiles in a line, stunning mechanical and biological units for 1.5 seconds and dealing $100/175/250$ damage.
    *   **Heat Dissipation (E - Passive):** Every spell cast charges the Omni-Harness. At 3 charges, the hero’s next attack vents a cone of fire dealing 80 damage and burning mana.
    *   **Defibrillation Pulse (R - Ultimate):** Shocks all fallen biological allied units within 800 range, instantly reviving up to 4 non-hero units with 50% HP or healing nearby heroes for 500 HP.

#### 2. Warcraft Forever Implementation: The Tinkerer
*   **The Ascension:** Level 60 Character of any class with 300/300 Engineering. Players discover the *Scrambled Gyro-Matrix* from mechanical dungeon bosses and assemble the Omni-Harness in a phased Deeprun Tram laboratory.
*   **Role & Specializations:** Mail Armor / Guns, Crossbows, Wrenches (1H Maces), Shields.
    *   *Artillery (Ranged Physical DPS):* Manages the **Heat** gauge ($0-100\%$). Balances sustained rocket fire while avoiding the *Overheated* silence penalty, spending Heat on devastating *Emergency Vent* AoE burst.
    *   *Med-Tech (Positional Healer):* Utilizes targeted cones (*Healing Spray*) and stationary consumables (*Rejuvenation Station*). Brings an in-combat resurrection (*Defibrillate*) without encroaching on Druid battle-res exclusivity.
*   **World Integration:**
    *   **Hub:** *The Deeprun Sub-Station Alpha* (an engineering hub beneath the mountain passes).
    *   **Dungeon:** *The Irradiated Core* (Level 60, 5-man). Set in the quarantined deepest level of Gnomeregan, featuring hazardous radiation vents and mechanical monstrosities.

---

### Expansion III: *The Violet Covenant* $\leftrightarrow$ The Battlemage

#### 1. Warcraft III Reforged: *The Violet Covenant*
*   **Narrative Campaign:** Set in the immediate aftermath of the Second War and Dalaran’s reconstruction. A rogue cabal of Kirin Tor battle-scholars, realizing that traditional chanting makes magi vulnerable in close combat, establish a secret combat doctrine within the Alterac Mountains. Players follow warmages defending the leylines against renegade Syndicate forces and blue dragonflight incursions.
*   **New RTS Tavern Hero – Kirin Tor Spellblade (Strength/Intelligence):**
    *   **Arcane Strike (Q):** Teleports 300 units forward to strike an enemy, dealing $120/190/260$ physical and arcane damage. Refunds 50% mana if it kills the unit.
    *   **Phase Shift: Tactical (W):** Instantly phases out of physical reality for 2 seconds, dodging incoming projectiles and leaving behind an unstable ley-decoy that explodes for 150 damage.
    *   **Spell-Weave (E - Passive):** Every melee swing increases the hero's spell resistance by $4/8/12\%$ and grants $10/20/30$ bonus spell damage on the next ability cast.
    *   **Ley-Storm (R - Ultimate):** Channels raw leyline energy into the ground. A vortex erupts over an 800-radius area for 10 seconds, repeatedly drawing enemies to the center and dealing 70 damage per second.

#### 2. Warcraft Forever Implementation: The Battlemage
*   **The Ascension:** Level 60 Mage, Warrior, or Paladin. The player journeys into the hidden *Violet Enclave* beneath Dalaran Crater and permanently fuses arcane aptitude with martial steel.
*   **Role & Specializations:** Mail Armor / 1H Swords, Maces, Staves, Polearms.
    *   *Spellblade (Melee DPS):* Fast-paced dual-resource rotation utilizing **Mana** and **Ley-Charges** ($0-5$). Infuses blades with Fire, Frost, or Nature, culminating in *Arcane Detonation* burst phases.
    *   *Warmage (Mid-Range DPS):* Projects kinetic force via polearms from a unique 20-yard engagement sweet spot. Specializes in sustained cleave via *Force Lance* and *Gravity Well*.
*   **World Integration:**
    *   **Hub:** *The Violet Enclave* (phased subterranean sanctuary beneath Dalaran Crater).
    *   **Dungeon:** *The Ley-Vaults of Azshara* (Level 60, 5-man). A subterranean Highborne arcane reservoir overflowing with corrupted mana-wyrms and Blue Dragonkin.

---

### Expansion IV: *Umbral Vigil* $\leftrightarrow$ The Warden

#### 1. Warcraft III Reforged: *Umbral Vigil*
*   **Narrative Campaign:** Focuses on Maiev Shadowsong’s secretive order during the long millennia of the Long Vigil. Players command the Watchers in the deep, lightless labyrinth of the Barrow Deeps, hunting down rogue demons, ancient satyrs, and mutinous Night Elven prisoners long before the Third War unfolded.
*   **New RTS Tavern Hero – Warden Shadow-Stalker (Agility):**
    *   **Blink: Umbral (Q):** Short-range teleport (500 range). The Warden's next basic attack within 3 seconds inflicts an automatic critical strike.
    *   **Umbral Cage (W):** Creates a ring of shadowy spikes around an enemy hero or unit for $3/5/7$ seconds. The caged unit cannot leave the boundary; enemies touching the spikes take 100 damage.
    *   **Shadow Strike (E):** Hurls a poisoned dagger dealing $100/175/250$ upfront damage, slowing movement speed by $50\%$, and dealing damage over 10 seconds.
    *   **Avatar of Vengeance (R - Ultimate):** Summons a terrifying spectral avatar for 45 seconds that raises invincible Spirits of Vengeance from corpses to strike down foes.

#### 2. Warcraft Forever Implementation: The Warden
*   **The Ascension:** Level 60 Rogue or Hunter with Exalted reputation with Darnassus (Alliance) or Undercity/Thunder Bluff (Horde via equivalent umbral sects). Requires venturing into the lowest tiers of the Barrow Deeps.
*   **Role & Specializations:** Mail Armor / Moonglaives, Chakrams, Daggers.
    *   *Watcher (Melee Control DPS):* Anti-kiting and gap-closure specialist. Uses *Shadow Strike* and *Blink* to relentlessly shut down mobile casters and ranged DPS in PvP and PvE encounters.
    *   *Jailer (Mid-Range AoE DPS):* Operates at 15-20 yards using thrown Chakrams, *Fan of Knives*, and *Umbral Cage* to establish physical perimeter control without generating tank-level threat.
*   **World Integration:**
    *   **Hub:** *The Shadow Vault* (Mount Hyjal border).
    *   **Dungeon:** *The Subterranean Deeps* (Level 60, 5-man). A claustrophobic, multi-level prison complex requiring tactical shadow-vision mechanics to unveil hidden jailbreakers.

---

### Expansion V: *The Burning Path* $\leftrightarrow$ The Blade Master

#### 1. Warcraft III Reforged: *The Burning Path*
*   **Narrative Campaign:** Focuses on the remnants of the Burning Blade clan who rejected the demonic blood haze following the Second War. Players lead the legendary swordmasters Samuro and Lantresor through the barren steppes of Desolace and the peaks of Alterac, completing trials of pure martial discipline, weapon-crafting, and blade-dancing.
*   **New RTS Tavern Hero – Swordmaster of the Burning Path (Agility):**
    *   **Wind Walk (Q):** Grants invisibility and $+20/35/50\%$ movement speed for up to 20 seconds. The strike breaking invisibility deals $60/100/140$ bonus damage.
    *   **Flame Blade (W):** Passive imbue. Melee strikes ignite targets, burning 5 mana per swing and dealing $12/24/36$ Fire damage over 6 seconds.
    *   **Mirror Illusion (E):** Creates $1/2/3$ duplicate phantoms dealing 15% damage and taking 200% damage. Cleanses all negative debuffs upon activation.
    *   **Omnislash (R - Ultimate):** The Blade Master teleports between up to 6 nearby enemy units in rapid succession, striking each for 250 physical damage while remaining completely invulnerable during the flurry.

#### 2. Warcraft Forever Implementation: The Blade Master
*   **The Ascension:** Level 60 Warrior or Rogue. Players climb the wind-swept cliffs of the Alterac Mountains to challenge an ancient phantom master, permanently shattering their heavy plate and weapons to embrace the way of the Katana.
*   **Role & Specializations:** Leather Armor / Two-Handed Swords, Dual-Wielded One-Handed Swords.
    *   *Wind-Walker (Burst / Evasion DPS):* Master of single-target stealth-burst with a massive 2H sword. Avoids incoming damage via *Mirror Image* and *Deflect* rather than heavy armor mitigation.
    *   *Flame-Lash (Sustained Cleave DPS):* Dual-wielding fire-infused skirmisher. Bypasses up to 30% of target armor with *Flame Weapon* and executes the iconic *Bladestorm* channeled AoE.
*   **World Integration:**
    *   **Hub:** *The Sanctuary of the Burning Blade* (Alterac Mountains peak).
    *   **Dungeon:** *The Trial of Steel* (Level 60, 5-man). A gauntlet-style dungeon with no trash mobs—only five master duelists testing martial mechanics, interrupts, and evasion.

---

### Expansion VI: *Requiem of Eversong* $\leftrightarrow$ The Dark Ranger

#### 1. Warcraft III Reforged: *Requiem of Eversong*
*   **Narrative Campaign:** Explores the tragic defense and fall of Quel'Thalas from the perspective of Sylvanas’s Farstrider cadre, followed by their horrific resurrection as banshees and their agonizing climb back toward physical embodiment. The campaign bridges the gap between the Scourge conquest and the liberation of the Forsaken in Lordaeron.
*   **New RTS Tavern Hero – Banshee Ranger (Agility):**
    *   **Black Arrow (Q):** Auto-cast or targeted. Adds $10/20/30$ shadow damage to attacks. Units dying under this effect spawn a Dark Minion with 300 HP for 20 seconds.
    *   **Silence / Wail of Despair (W):** Emits a piercing shriek preventing all enemy spellcasting in a 400 radius for $3.5/5.5/7.5$ seconds.
    *   **Life Siphon (E):** Channels dark energy, draining $30/50/70$ hit points per second from an enemy into the Ranger.
    *   **Possession (R - Ultimate):** Takes permanent control of an enemy non-hero ground unit up to Level 6.

#### 2. Warcraft Forever Implementation: The Dark Ranger
*   **The Ascension:** Level 60 Hunter or Rogue with Exalted status with Undercity or Darnassus. The character undergoes a lethal covert operation in the Eastern Plaguelands, accepting a pact with a Val'kyr or spectral sentinel upon death.
*   **Role & Specializations:** Leather/Mail Armor / Bows, Crossbows.
    *   *Black Arrow (Sustained Ranged DPS):* Relies on **Focus** and shadow-imbued archery. Critical strikes with *Black Arrow* continually raise disposable Skeletal Minions to swarm the target.
    *   *Banshee (Debuff / Magic DPS):* A 25-yard mobile shadow caster. Employs *Wail of the Damned* for mass silence/slows and channels *Mind Flay* variants to control combat flow.
*   **World Integration:**
    *   **Hub:** *The Weeping Haven* (secluded outpost along the Ghostlands-Plaguelands border).
    *   **Dungeon:** *The Naxxramas Outer Bastion* (Level 60, 5-man). Infiltrating the subterranean logistics network of Kel'Thuzad's necropolis before it takes flight.

---

### Expansion VII: *The Animus Theorem* $\leftrightarrow$ The Necromancer

#### 1. Warcraft III Reforged: *The Animus Theorem*
*   **Narrative Campaign:** Chronicling the secret founding of the Cult of the Damned by Kel'Thuzad within the ruins of Caer Darrow (Scholomance) and Stratholme. The gameplay revolves around corrupting grain networks, covertly gathering bodies from civilian settlements, and resisting Kirin Tor inquisitors through strategic necromantic reanimation.
*   **New RTS Tavern Hero – Cult Soulbinder (Intelligence):**
    *   **Bone Spear (Q):** Fires a projectile of compressed bone that pierces enemy units in a line, dealing $100/160/220$ damage and applying a 3-second bleed.
    *   **Corpse Explosion (W):** Detonates target corpse or summons, dealing $120/200/280$ area-of-effect damage in a 350 radius.
    *   **Harvest Essence (E - Passive):** Whenever any unit dies within 800 range of the Soulbinder, the hero restores $15/25/35$ mana and gains 2% spell power for 10 seconds (stacks up to 5 times).
    *   **Assemble Abomination (R - Ultimate):** Sacrifices up to 3 nearby corpses to construct a massive Abomination with Cleave, Disease Cloud, and 1400 HP for 60 seconds.

#### 2. Warcraft Forever Implementation: The Necromancer
*   **The Ascension:** Level 55+ Mage or Warlock. Players acquire the *Tattered Cultist Ledger* in Scholomance, descend into the Karazhan Crypts, and voluntarily consume concentrated Blight to be reborn.
*   **Role & Specializations:** Cloth Armor / Staves, Daggers, Wands.
    *   *Plague (Damage-over-Time DPS):* Specializes in long-duration attrition warfare with *Flesh Rot*, *Decrepify*, and area denial via *Miasma*.
    *   *Reanimation (Swarm Pet DPS):* Micro-intensive caster generating **Soul Essence** to maintain temporary Skeletal Mages, Flesh Golems, and suicidal explosive zombies.
*   **World Integration:**
    *   **Hub:** *The Karazhan Catacombs* (secret underground network beneath Deadwind Pass).
    *   **Dungeon:** *The Forbidden Wing of Scholomance* (Level 60, 5-man). An unexplored basement level where the Cult's original flesh-shaping vats remain fully functional.

---

## 4. Systems Integration & Ecosystem Safeguards

```
                         THE WARCRAFT FOREVER TRIAD
                         
                             [ Frontline Tanks ]
                        Exclusively 3 Specializations:
                        * Protection Warrior
                        * Protection Paladin
                        * Feral Druid
                                     |
                 +-------------------+-------------------+
                 |                                       |
        [ Pure & Hybrid DPS ]                   [ Dedicated Healers ]
     * Baseline Classes                      * Baseline Classes
     * Ascension Introductions:              * Ascension Introductions:
       - Spellblade / Warmage                  - Med-Tech Tinkerer
       - Frost / Unholy Death Knight           - Spirit Ward Shadow Hunter
       - Artillery Tinkerer                    - Anima Weaver Blood Mage
       - Havoc / Ruin Demon Hunter
       - Headhunter Shadow Hunter
       - Black Arrow / Banshee Ranger
       - Wind-Walker / Flame-Lash Blademaster
       - Watcher / Jailer Warden
       - Plague / Reanimation Necromancer
       - Verdant Flame Blood Mage
```

### 4.1 Strict Tanking Protection Protocol
Every cross-pollinated class is audited against the following core tenets:
1.  **Threat Multipliers:** Zero active or passive threat-generating stances, auras, or abilities are permitted. Spells like *Death Grip* or *Rocket Jump* generate flat, minimal threat equivalent to a standard ranged pull.
2.  **Mitigation Ceilings:** No new class possesses passive unhittable defensive scaling (e.g., passive block, excessive parry conversions, or sustained 60%+ armor values).
3.  **Encounters & Boss Mechanics:** Raid bosses in *Warcraft Forever* feature un-tauntable physical crushing blows tuned exclusively for the mitigation profiles of **Protection Warriors**, **Protection Paladins**, and **Feral Druids**. Any attempt to frontline an Ascension class will result in immediate fatal spikes.

### 4.2 Cross-Platform Progression & Account Unlocks
*   **Reforged Campaign Feats of Strength:** Completing each Warcraft III Reforged campaign on Hard difficulty awards an account-wide title (e.g., *"The Ley-Weaver"*, *"Bwonsamdi's Chosen"*) and a cosmetic Tabard in *Warcraft Forever*.
*   **Unified Visual Identity:** Hero unit models, sound effects, and voice lines recorded for the Warcraft III expansion heroes are directly shared with their corresponding Ascension NPC trainers and ritual cinematics in *Warcraft Forever*, creating an unbroken aesthetic continuum across both games.
export const CHARACTERS = {
  astarion: {
    id: "astarion",
    name: "Astarion",
    player: "Shared Companion",
    subtitle: "Gloom Stalker 5 · Thief 5 · Fighter 2",
    tagline: "Dual Hand Crossbow Turret — 4 shots every turn, 6–7 on Round 1",
    themeColor: "#7a1f2b",
    themeAccent: "#a33342",
    themeSoft: "#f7ecee",
    portrait: "/images/thumbs/astarion.webp",
    watermark: "/images/watermark-astarion.webp",
    badge: "/images/thumbs/astarion-badge.webp",
    stats: [
      { label: "STR", val: "8", note: "Dump" },
      { label: "DEX", val: "18→20", note: "Primary (+4/+5)" },
      { label: "CON", val: "14", note: "HP & Conc." },
      { label: "INT", val: "8", note: "Dump" },
      { label: "WIS", val: "14", note: "Init / Saves" },
      { label: "CHA", val: "10", note: "Leftover" }
    ],
    quickPills: [
      { label: "AC", value: "18–22 (Light/Med)" },
      { label: "Attacks/Turn", value: "4 (6–7 Round 1)" },
      { label: "Crit Range", value: "17–20 (Stacked)" },
      { label: "Rest Type", value: "Short Rest" }
    ],
    thirtySec: [
      {
        badge: "Position",
        type: "free",
        title: "Always take High Ground",
        text: "High ground gives +2 to hit. Sharpshooter deletes the low-ground penalty, so elevation is pure upside."
      },
      {
        badge: "Volume",
        type: "action",
        title: "Fire 4–5 shots every single turn",
        text: "Main Action = 2 main-hand shots. Thief Fast Hands = 2 Bonus Actions = 2 off-hand crossbow shots. Plus a free Dread Ambusher shot on Round 1!"
      },
      {
        badge: "Sneak Attack",
        type: "reaction",
        title: "Trigger Sneak Attack (+3d6) once per turn",
        text: "Since Paladin wears the Risky Ring, Astarion gets Sneak Attack by shooting an enemy standing next to Paladin/Lae'zel OR using Bonus Action 1 to Hide."
      },
      {
        badge: "Toggle",
        type: "toggle",
        title: "Keep Dual-Wield Auto-Attack OFF (R3)",
        text: "In your inventory/radial, toggle Dual-Wielding OFF so your main shot doesn't auto-fire your off-hand into a dead body. Fire off-hand shots manually!"
      },
      {
        badge: "Accuracy",
        type: "toggle",
        title: "Flip Sharpshooter OFF vs. High-AC Bosses (18+ AC)",
        text: "Sharpshooter adds +10 damage per bolt at -5 to hit. Leave it ON for normal enemies; toggle it OFF if your hit chance drops below ~65%."
      }
    ],
    longRest: [
      {
        id: "ast-longstrider",
        title: "Cast Longstrider on all 4 party members",
        detail: "Free ritual spell (costs 0 spell slots, lasts all day). Gives everyone +3m (10ft) movement speed."
      },
      {
        id: "ast-happy",
        title: "Vampire Bite a camp hireling (or first enemy) for 'Happy'",
        detail: "Grants +1 to ALL attack rolls, saving throws, and ability checks until next Long Rest."
      },
      {
        id: "ast-dw-off",
        title: "Verify Dual-Wield Auto-Attack is OFF",
        detail: "Prevents wasting a Bonus Action when your main-hand shot kills the target."
      },
      {
        id: "ast-elixir",
        title: "Drink Elixir: Viciousness (Crits) or Bloodlust (Extra Action)",
        detail: "Elixir of Viciousness lowers crit threshold by 1 (stacks with Knife of the Undermountain King!)."
      },
      {
        id: "ast-reactions",
        title: "Check Reactions: Sneak Attack = Ask/Auto, Uncanny Dodge = Ask",
        detail: "Uncanny Dodge halves damage from one big hit per round using your Reaction."
      }
    ],
    turnLoop: [
      {
        phase: "Pre-Fight Opener (When Possible)",
        steps: [
          {
            type: "free",
            name: "Ungroup & Crouch (Hide) on High Ground",
            desc: "Shoot the priority enemy from stealth to start combat with Advantage + free Sneak Attack."
          }
        ]
      },
      {
        phase: "Round 1 — The 6-to-7 Shot Ambush Nova",
        steps: [
          {
            type: "bonus",
            name: "Bonus Action 1: Hunter's Mark (or Hide)",
            desc: "Put Hunter's Mark (+1d6 per shot) on the biggest threat—or use Cunning Action: Hide if no ally is next to the target."
          },
          {
            type: "free",
            name: "Dread Ambusher: Ranged (Free Turn-1 Attack)",
            desc: "Fires an extra crossbow bolt that deals normal weapon damage +10 Sharpshooter + 1d8 Piercing + 1d6 Hunter's Mark."
          },
          {
            type: "action",
            name: "Main Action: 2× Main-Hand Crossbow Shots",
            desc: "Extra Attack gives 2 shots. Your first qualifying hit triggers Sneak Attack (+3d6)."
          },
          {
            type: "free",
            name: "Action Surge (At Level 12): 2× More Main-Hand Shots",
            desc: "Refreshes on Short Rest. Immediately fire 2 more main-hand shots!"
          },
          {
            type: "bonus",
            name: "Bonus Action 2: Off-Hand Crossbow Shot",
            desc: "Uses Ne'er Misser (Force damage) with full DEX modifier to damage (from Fighter 1 Two-Weapon Fighting)."
          }
        ]
      },
      {
        phase: "Round 2+ — Standard 4-Shot Loop",
        steps: [
          {
            type: "action",
            name: "If Paladin or Lae'zel is in Melee with Target",
            desc: "Don't waste a Bonus Action hiding! Fire 2 Main-Hand shots (Action) + 2 Off-Hand shots (both Bonus Actions) = 4 full attacks."
          },
          {
            type: "bonus",
            name: "If Target is Alone (No Ally Within 1.5m)",
            desc: "Bonus Action 1: Cunning Action Hide (grants Advantage) → Action: 2 Main-Hand shots (triggers Sneak Attack) → Bonus Action 2: Off-Hand shot."
          }
        ]
      }
    ],
    bossPlan: {
      headline: "High-HP Boss Plan: Auto-Crit Barrage & Special Arrows",
      summary: "When Paladin lands Hold Person or Sorcerer lands Hold Monster, every single bolt Astarion fires into that boss (especially within 3m) is a 100% guaranteed Critical Hit.",
      steps: [
        "Turn 1 Bonus Action 1: Apply Hunter's Mark OR coat weapons with Purple Worm Toxin / Diluted Oil of Sharpness.",
        "Fire Dread Ambusher Shot (#1) first to chip the boss or clear an add.",
        "Use Special Arrows on your 2 Main Action shots (#2, #3) and 2 Action Surge shots (#4, #5): Arrow of Slaying (Fiend/Undead/Humanoid/Dragon) deals DOUBLE damage on hit, and Arrow of Many Targets ricochets to 3 adds!",
        "Fire Off-Hand Crossbow with Bonus Action 2 (#6) — or 2 Off-Hand shots if Helmet of Grit (<50% HP) gives you a 3rd Bonus Action!",
        "If the boss is AC 19+ and not Paralyzed/Prone, toggle Sharpshooter OFF so all 6 bolts connect."
      ]
    },
    jargon: [
      {
        term: "Why equip melee daggers if he only shoots crossbows?",
        def: "In BG3, passive perks on melee weapons (like Knife of the Undermountain King's 'Crit on 19–20' and Dolor Amarus's '+7 damage on crits') apply to your RANGED crossbow shots too, even while the daggers stay sheathed on your hips!"
      },
      {
        term: "How does Sneak Attack work without Risky Ring?",
        def: "Sneak Attack adds +3d6 damage once per turn. It triggers automatically whenever (A) you have Advantage on the shot (e.g., from Hiding or High Ground + status) OR (B) an ally (Paladin or Lae'zel) is standing right next to the enemy (within 1.5m) and you don't have Disadvantage."
      },
      {
        term: "Why take Fighter at Levels 11–12 instead of more Rogue?",
        def: "Fighter 1 gives the Two-Weapon Fighting style, which adds your +4/+5 DEX modifier to every Off-Hand Hand Crossbow shot (+8 to +10 free damage per turn). Fighter 2 gives Action Surge (+2 main-hand shots every Short Rest)."
      }
    ],
    radials: [
      {
        wheelTitle: "Wheel 1 — Core Shoot & Move (Every Turn)",
        wheelNote: "Your thumb stays here 90% of the time. Keep main shot, off-hand shot, and Hide right next to each other.",
        slots: [
          { pos: "N", dir: "12:00", name: "Main Hand Ranged Attack", type: "action", note: "Default 2-shot Action" },
          { pos: "NE", dir: "1:30", name: "Off-Hand Ranged (BA)", type: "bonus", note: "Manual Bonus Action shot" },
          { pos: "E", dir: "3:00", name: "Dread Ambusher: Ranged", type: "free", note: "Free Round-1 extra shot (+1d8)" },
          { pos: "SE", dir: "4:30", name: "Sneak Attack (Ranged)", type: "action", note: "Explicit button to force Sneak" },
          { pos: "S", dir: "6:00", name: "Cunning Action: Hide", type: "bonus", note: "Bonus Action stealth → Advantage" },
          { pos: "SW", dir: "7:30", name: "Cunning Action: Dash", type: "bonus", note: "Bonus Action reposition" },
          { pos: "W", dir: "9:00", name: "Hunter's Mark / Reapply", type: "bonus", note: "+1d6 damage on every bolt" },
          { pos: "NW", dir: "10:30", name: "Sharpshooter: All In", type: "toggle", note: "Toggle +10 dmg / -5 hit" }
        ]
      },
      {
        wheelTitle: "Wheel 2 — Cooldowns, Escape & Utility Spells",
        wheelNote: "Once-per-fight bursts and emergency escape buttons.",
        slots: [
          { pos: "N", dir: "12:00", name: "Action Surge", type: "free", note: "+1 full Action (Lvl 12)" },
          { pos: "NE", dir: "1:30", name: "Misty Step", type: "bonus", note: "Teleport to high ground / safety" },
          { pos: "E", dir: "3:00", name: "Vampire Bite", type: "bonus", note: "Get 'Happy' (+1 all rolls)" },
          { pos: "SE", dir: "4:30", name: "Second Wind", type: "bonus", note: "Bonus Action self-heal (Lvl 11)" },
          { pos: "S", dir: "6:00", name: "Umbral Shroud", type: "action", note: "Turn invisible when obscured" },
          { pos: "SW", dir: "7:30", name: "Spike Growth", type: "action", note: "Chokepoint area denial" },
          { pos: "W", dir: "9:00", name: "Pass Without Trace", type: "action", note: "+10 Stealth aura for ambush" },
          { pos: "NW", dir: "10:30", name: "Uncanny Dodge", type: "toggle", note: "Halve incoming hit damage" }
        ]
      },
      {
        wheelTitle: "Wheel 3 — Morning Rituals, Special Arrows & Coatings",
        wheelNote: "Cast Longstrider at 12 o'clock every morning, and keep your best arrows organized here.",
        slots: [
          { pos: "N", dir: "12:00", name: "Longstrider (Ritual)", type: "free", note: "Cast on all 4 every morning!" },
          { pos: "NE", dir: "1:30", name: "Arrow of Many Targets", type: "action", note: "Hits 4 enemies + spreads coatings" },
          { pos: "E", dir: "3:00", name: "Arrows of Slaying", type: "action", note: "Double damage vs Boss type" },
          { pos: "SE", dir: "4:30", name: "Arrow of Ilmater", type: "action", note: "Stops boss from healing" },
          { pos: "S", dir: "6:00", name: "Arrow of Arcane Interf.", type: "action", note: "Instantly breaks concentration" },
          { pos: "SW", dir: "7:30", name: "Weapon Coatings", type: "bonus", note: "Oil of Sharpness / Toxin" },
          { pos: "W", dir: "9:00", name: "Elixirs", type: "bonus", note: "Viciousness / Bloodlust" },
          { pos: "NW", dir: "10:30", name: "Healing Potion", type: "bonus", note: "Emergency heal" }
        ]
      }
    ],
    respecNote: "Missing Longstrider or Pass Without Trace? Pay Withers 100g, keep Ranger 5 / Thief 5, and pick: Ranger 2 = Hunter's Mark + Longstrider; Ranger 3 = Ensnaring Strike; Ranger 5 = Pass Without Trace + swap Ensnaring Strike for Spike Growth.",
    levelUp: [
      { lvl: 1, cls: "Ranger 1", pick: "Favoured Enemy: Bounty Hunter · Natural Explorer: Urban Tracker", notes: "Sleight of Hand proficiency + heavy/medium/martial proficiencies." },
      { lvl: 2, cls: "Ranger 2", pick: "Fighting Style: Archery (+2 ranged hit) · Spells: Hunter's Mark, Longstrider", notes: "Archery applies to BOTH main-hand and off-hand hand crossbows!" },
      { lvl: 3, cls: "Ranger 3", pick: "Subclass: Gloom Stalker · Spell: Ensnaring Strike (temp)", notes: "Unlocks Dread Ambusher (+3 Initiative + free Turn-1 attack) & Umbral Shroud." },
      { lvl: 4, cls: "Ranger 4", pick: "Feat: Sharpshooter", notes: "+10 ranged damage / -5 hit; ignores low-ground penalty." },
      { lvl: 5, cls: "Ranger 5", pick: "Extra Attack · Spell: Pass Without Trace · Swap Ensnaring → Spike Growth", notes: "2 shots per Main Action + 2nd-level Ranger spells." },
      { lvl: 6, cls: "Rogue 1", pick: "Sneak Attack (1d6) · Expertise: Stealth & Sleight of Hand", notes: "Lockpicking and trap disarming master." },
      { lvl: 7, cls: "Rogue 2", pick: "Cunning Action (Hide, Dash, Disengage as Bonus Action)", notes: "Bonus Action Hide buys Advantage whenever needed." },
      { lvl: 8, cls: "Rogue 3", pick: "Subclass: Thief → Fast Hands (2 Bonus Actions!)", notes: "Core build spike: 2 off-hand crossbow shots every turn." },
      { lvl: 9, cls: "Rogue 4", pick: "Feat: ASI +2 DEX (DEX → 18/20)", notes: "+1 to hit, +1 damage on all 4–7 shots, +1 AC, +1 Initiative, +1 Sleight of Hand." },
      { lvl: 10, cls: "Rogue 5", pick: "Uncanny Dodge · Sneak Attack upgrades to 3d6", notes: "Current Level 10 milestone! Reaction halves incoming hit." },
      { lvl: 11, cls: "Fighter 1", pick: "Fighting Style: Two-Weapon Fighting · Second Wind", notes: "Adds +4/+5 DEX modifier to Off-Hand Crossbow damage rolls!" },
      { lvl: 12, cls: "Fighter 2", pick: "Action Surge (1/Short Rest)", notes: "Full extra Action = 2 more main-hand crossbow shots on Round 1!" }
    ],
    equipment: [
      { id: "ast-eq-1", act: "Act 2", slot: "Ranged Main", item: "Hellfire Hand Crossbow", where: "Yurgir (Gauntlet of Shar)", why: "+2 Hand Crossbow; inflicts Burning when shooting from Hiding/Invisible.", defaultOwned: false },
      { id: "ast-eq-2", act: "Act 2", slot: "Ranged Off-Hand", item: "Ne'er Misser", where: "Roah Moonglow (Moonrise Towers)", why: "+1 Hand Crossbow that deals pure FORCE damage (bypasses piercing resistance!) + free Lvl 3 Magic Missile.", defaultOwned: false },
      { id: "ast-eq-3", act: "Act 1/2", slot: "Melee Stat-Stick 1", item: "Knife of the Undermountain King", where: "Crèche Y'llek (Already Owned!)", why: "Crits on 19–20 and rerolls damage dice ≤2 — works on your ranged crossbows while sheathed!", defaultOwned: true },
      { id: "ast-eq-4", act: "Act 2", slot: "Armour (Act 2)", item: "Yuan-Ti Scale Mail", where: "Quartermaster Talli (Last Light Inn)", why: "15 AC + uncapped full DEX modifier + +1 Initiative.", defaultOwned: false },
      { id: "ast-eq-5", act: "Act 1/2", slot: "Gloves", item: "Gloves of Archery", where: "Grat the Trader (Goblin Camp)", why: "Flat +2 damage to every main-hand and off-hand crossbow shot.", defaultOwned: false },
      { id: "ast-eq-6", act: "Act 1/2", slot: "Rings", item: "Caustic Band + Strange Conduit Ring", where: "Derryth (Underdark) & Crèche Inquisitor Chamber", why: "+2 Acid and +1d4 Psychic (while concentrating on Hunter's Mark) on every single bolt.", defaultOwned: false },
      { id: "ast-eq-7", act: "Act 3", slot: "Head (Act 3 BiS)", item: "Helmet of Grit", where: "Szarr Palace (Cazador's Dungeon chest — destroy cursed corpse from range first)", why: "Grants a 3rd Bonus Action while ≤50% HP!", defaultOwned: false },
      { id: "ast-eq-8", act: "Act 3", slot: "Armour (Act 3 BiS)", item: "Armour of Agility", where: "Gloomy Fentonson (Stormshore Armoury, Lower City)", why: "17 AC + full uncapped DEX mod + +2 to all Saving Throws.", defaultOwned: false },
      { id: "ast-eq-9", act: "Act 3", slot: "Melee Stat-Stick 2", item: "Dolor Amarus or Rhapsody", where: "Dolor (Wine Festival / Facemaker's) or Cazador", why: "Dolor adds +7 damage on crits (ranged too!); Rhapsody adds +3 hit & +3 dmg per shot.", defaultOwned: false },
      { id: "ast-eq-10", act: "Act 3", slot: "Cloak", item: "Shade-Slayer Cloak", where: "Sticky Dondo (The Guildhall, Lower City)", why: "Reduces crit threshold by 1 while Hiding (stacks to 17–20 crits!).", defaultOwned: false }
    ]
  },

  sorcerer: {
    id: "sorcerer",
    name: "Sorceress",
    player: "Partner's Custom Character",
    subtitle: "Pure 12 Draconic Bloodline (Fire)",
    tagline: "Twin Haste the two melee fighters once, then throw Fireballs & Scorching Rays",
    themeColor: "#b3361e",
    themeAccent: "#d96b27",
    themeSoft: "#fdf0ec",
    portrait: "/images/thumbs/sorcerer.webp",
    watermark: "/images/watermark-sorcerer.webp",
    badge: "/images/thumbs/sorcerer-badge.webp",
    stats: [
      { label: "STR", val: "8", note: "Dump" },
      { label: "DEX", val: "14", note: "+2 AC & Init" },
      { label: "CON", val: "16", note: "Haste Conc." },
      { label: "INT", val: "8", note: "Dump" },
      { label: "WIS", val: "10", note: "Saves" },
      { label: "CHA", val: "20", note: "Spell Power (+5)" }
    ],
    quickPills: [
      { label: "Base AC", value: "15–17 (+5 Shield)" },
      { label: "Sorcery Pts", value: "10–12 / Long Rest" },
      { label: "Fire Bonus", value: "+5 to EVERY Fire roll" },
      { label: "Complexity", value: "Low & High-Impact" }
    ],
    thirtySec: [
      {
        badge: "Turn 1",
        type: "action",
        title: "Big Fight Opener: Twinned Spell → Haste",
        text: "Turn on Twinned Spell, pick Haste, and click BOTH the Paladin and Lae'zel. Then walk back to safety!"
      },
      {
        badge: "Groups",
        type: "action",
        title: "2+ Enemies Grouped Up → Fireball",
        text: "Aim the circle so allies are outside it. If an ally is inside the circle, toggle Careful Spell first!"
      },
      {
        badge: "Single Target",
        type: "action",
        title: "1 Big Enemy → Scorching Ray",
        text: "Fires 3 to 7 separate fire beams—and your Dragon blood adds +5 damage to EVERY beam!"
      },
      {
        badge: "Free Turn",
        type: "free",
        title: "Saving Slots / Cleanup → Fire Bolt or Magic Missile",
        text: "Fire Bolt is free and hits hard. Magic Missile never misses (100% accuracy) to finish low-HP enemies."
      },
      {
        badge: "Safety",
        type: "reaction",
        title: "Stand Near the Paladin & Say YES to Shield / Counterspell",
        text: "Standing near the Paladin gives you +4/+6 to keep Haste active. When the game pops up 'Shield' or 'Counterspell', hit YES!"
      }
    ],
    longRest: [
      {
        id: "sorc-no-mage-armour",
        title: "Skip Mage Armour (Your Dragon Scales give free 13 + DEX AC!)",
        detail: "Wear Cloth/Robes (never light/medium armor) so Draconic Resilience stays active automatically."
      },
      {
        id: "sorc-reactions",
        title: "Verify Reactions: Shield = Ask, Counterspell = Ask",
        detail: "The game will automatically pause and ask you when you're attacked or when an enemy casts a spell."
      },
      {
        id: "sorc-elixir",
        title: "Drink Elixir of Peerless Focus (Advantage on Concentration saves)",
        detail: "Keeps Twinned Haste from breaking if an archer hits you! (Or Elixir of Battlemage's Power on boss days)."
      },
      {
        id: "sorc-buffs",
        title: "Receive Longstrider (from Astarion) & Upcast Aid (from Paladin)",
        detail: "Gives you +3m movement speed and +10–15 extra max HP all day."
      },
      {
        id: "sorc-kereska",
        title: "(In Act 3 w/ Markoheshkir) Cast Kereska's Favour → Flame",
        detail: "Free buff that adds extra fire damage all day and gives a free Fireball + Wall of Fire every Short Rest."
      }
    ],
    turnLoop: [
      {
        phase: "Turn 1 — The Party Supercharger",
        steps: [
          {
            type: "toggle",
            name: "1. Toggle 'Twinned Spell' (East on Wheel 1)",
            desc: "Costs 3 Sorcery Points when used with a 3rd-level spell."
          },
          {
            type: "action",
            name: "2. Cast 'Haste' (South-East on Wheel 1)",
            desc: "Click the Paladin, then click Lae'zel, then confirm. Both of them get an extra full Action every turn!"
          },
          {
            type: "free",
            name: "3. Walk Back Near the Paladin",
            desc: "Stay 6–8m back from enemies, ideally near the Paladin's Aura of Protection so you never lose Concentration."
          }
        ]
      },
      {
        phase: "Turn 2+ — Pick One Obvious Button",
        steps: [
          {
            type: "action",
            name: "Groups (2+ Enemies): Fireball",
            desc: "Drag the circle so allies aren't inside. (If allies are inside, tap Careful Spell first so they auto-pass the save)."
          },
          {
            type: "action",
            name: "One Tough Enemy: Scorching Ray (Upcast to Lvl 3/4/5)",
            desc: "Pick a higher spell slot level for more beams. Every single beam gets your +5 CHA fire bonus!"
          },
          {
            type: "action",
            name: "Fire-Immune Enemies (Devils/Fiends): Cone of Cold or Chain Lightning",
            desc: "If an enemy says 'Immune to Fire', use Cone of Cold (Lvl 5), Chain Lightning (Lvl 6), Magic Missile, or Ray of Frost."
          },
          {
            type: "bonus",
            name: "Want a Flashy Double-Spell Turn? Toggle 'Quickened Spell'",
            desc: "Costs 3 Sorcery Points to let you cast a SECOND Fireball or Scorching Ray using your Bonus Action!"
          }
        ]
      }
    ],
    bossPlan: {
      headline: "High-HP Boss Plan: Pick Option A (Haste) or Option B (Freeze the Boss)",
      summary: "Remember: Haste and Hold Monster both use Concentration, so pick ONE job for the boss fight—don't cast Hold Monster while you're already holding Twinned Haste!",
      steps: [
        "Option A (Easiest & Safest): Cast Twinned Haste on Paladin + Lae'zel on Turn 1, then blast the boss with upcast Scorching Ray every turn after.",
        "Option B (Boss Paralyzer): Toggle Heightened Spell (gives boss Disadvantage on its save) → Cast Hold Monster on the boss. When it lands, Paladin & Lae'zel get 100% guaranteed Critical Hits!",
        "Pro Combo (With Hat of Fire Acuity): Shoot Scorching Ray first (each beam boosts your Spell Save DC!), then use Quickened Spell + Hold Monster on the same turn so the boss cannot resist!",
        "Emergency Button: If surrounded, Bonus Action Misty Step away (or Dimension Door to bring a friend with you). At Level 12, drop Globe of Invulnerability to make the whole party invincible inside the dome!"
      ]
    },
    jargon: [
      {
        term: "What is Concentration (and why is Haste a promise)?",
        def: "Spells like Haste, Hold Monster, and Wall of Fire require you to keep focusing on them. You can only have ONE Concentration spell active at a time. Casting a second Concentration spell cancels the first—and if Haste ends early, both hasted allies become Lethargic (skip their next turn)!"
      },
      {
        term: "What does Careful Spell actually do on Fireball?",
        def: "Careful Spell makes your allies automatically succeed their saving throw—which on Fireball means they take HALF damage instead of full damage. Always try to aim the Fireball circle edge away from allies first!"
      },
      {
        term: "What is Upcasting?",
        def: "When you click Scorching Ray or Magic Missile, the game lets you choose a Spell Slot level (II, III, IV, V). Picking a higher Roman numeral shoots extra beams for much bigger single-target damage!"
      },
      {
        term: "What if I run out of Sorcery Points?",
        def: "Use 'Create Sorcery Points' on Wheel 2 to melt an unused low-level spell slot into extra Sorcery Points!"
      }
    ],
    radials: [
      {
        wheelTitle: "Wheel 1 — The 'Every Turn' Wheel (90% of Gameplay)",
        wheelNote: "Clear out the clutter so Wheel 1 has ONLY these 8 buttons. Notice Twinned Spell (East) is right next to Haste (South-East)!",
        slots: [
          { pos: "N", dir: "12:00", name: "Fireball", type: "action", note: "Main AoE button for groups" },
          { pos: "NE", dir: "1:30", name: "Scorching Ray", type: "action", note: "Main single-target multi-beam" },
          { pos: "E", dir: "3:00", name: "Twinned Spell", type: "toggle", note: "Tap 1st → then tap Haste!" },
          { pos: "SE", dir: "4:30", name: "Haste", type: "action", note: "Cast on Paladin + Lae'zel" },
          { pos: "S", dir: "6:00", name: "Fire Bolt", type: "action", note: "Free cantrip when saving slots" },
          { pos: "SW", dir: "7:30", name: "Magic Missile", type: "action", note: "100% guaranteed hit finisher" },
          { pos: "W", dir: "9:00", name: "Careful Spell", type: "toggle", note: "Tap before Fireball if allies close" },
          { pos: "NW", dir: "10:30", name: "Quickened Spell", type: "toggle", note: "Cast a 2nd spell as Bonus Action" }
        ]
      },
      {
        wheelTitle: "Wheel 2 — Bosses, Non-Fire Spells & Escapes",
        wheelNote: "Use this wheel when an enemy is Fire-Immune, when paralyzing a boss, or when teleporting to safety.",
        slots: [
          { pos: "N", dir: "12:00", name: "Hold Monster", type: "action", note: "Paralyzes any boss for auto-crits" },
          { pos: "NE", dir: "1:30", name: "Heightened Spell", type: "toggle", note: "Tap before Hold Monster!" },
          { pos: "E", dir: "3:00", name: "Cone of Cold / Chain Light.", type: "action", note: "Huge damage vs Fire-Immune foes" },
          { pos: "SE", dir: "4:30", name: "Ray of Frost", type: "action", note: "Free cold cantrip + slows enemy" },
          { pos: "S", dir: "6:00", name: "Misty Step", type: "bonus", note: "Bonus Action teleport to safety" },
          { pos: "SW", dir: "7:30", name: "Dimension Door", type: "action", note: "Teleport yourself + 1 ally far away" },
          { pos: "W", dir: "9:00", name: "Healing Potion", type: "bonus", note: "Quick self-heal" },
          { pos: "NW", dir: "10:30", name: "Create Sorcery Points", type: "bonus", note: "Convert extra spell slots to SP" }
        ]
      }
    ],
    respecNote: "Withers Respec (100g): Pure Sorcerer 1–12, Draconic Bloodline → Red Dragon Ancestry (Fire). Stats: STR 8, DEX 14, CON 16, INT 8, WIS 10, CHA 16. Do NOT take Mage Armour (Dragon scales give base 13 AC automatically). Leave Shield & Counterspell off the radial wheel—they pop up automatically as Reaction prompts!",
    levelUp: [
      { lvl: 1, cls: "Sorcerer 1", pick: "Draconic Bloodline (Red = Fire) · Cantrips: Fire Bolt, Ray of Frost, Shocking Grasp, Mage Hand · Spells: Shield, Magic Missile", notes: "Draconic Resilience gives 13 + DEX AC in robes and +1 HP per level." },
      { lvl: 2, cls: "Sorcerer 2", pick: "Metamagic: Twinned Spell + Careful Spell · Spell: Chromatic Orb", notes: "Twinned Spell lets one single-target spell hit two targets." },
      { lvl: 3, cls: "Sorcerer 3", pick: "Metamagic: Quickened Spell · Spell: Scorching Ray", notes: "Scorching Ray becomes your #1 boss/single-target spell." },
      { lvl: 4, cls: "Sorcerer 4", pick: "Feat: ASI +2 CHA (CHA → 18) · Cantrip: Minor Illusion · Spell: Misty Step", notes: "Misty Step gives a Bonus Action escape button." },
      { lvl: 5, cls: "Sorcerer 5", pick: "Spell: Fireball", notes: "Huge 3rd-level power spike." },
      { lvl: 6, cls: "Sorcerer 6", pick: "Elemental Affinity: Damage (+CHA to all Fire spells!) · Spell: Haste", notes: "Every fire spell and every ray of Scorching Ray now gets +4/+5 damage!" },
      { lvl: 7, cls: "Sorcerer 7", pick: "Spell: Wall of Fire · Swap Chromatic Orb → Counterspell", notes: "Counterspell lets you cancel enemy spells as a Reaction." },
      { lvl: 8, cls: "Sorcerer 8", pick: "Feat: ASI +2 CHA (CHA → 20) · Spell: Dimension Door", notes: "Max natural CHA (20 = +5 to spell attack, DC, and fire damage)." },
      { lvl: 9, cls: "Sorcerer 9", pick: "Spell: Cone of Cold", notes: "Big 8d8 cold AoE for fire-immune enemies." },
      { lvl: 10, cls: "Sorcerer 10", pick: "Metamagic: Heightened Spell · Cantrip: Light · Spell: Hold Monster", notes: "Current Level 10! Heightened Hold Monster paralyzes bosses." },
      { lvl: 11, cls: "Sorcerer 11", pick: "Draconic Flight (Free Fly!) · 6th-Lvl Spell: Chain Lightning", notes: "You can now Fly anywhere using normal movement (no spell slot, no action!)." },
      { lvl: 12, cls: "Sorcerer 12", pick: "Feat: War Caster (Adv. on Concentration saves!) · Spell: Globe of Invulnerability", notes: "War Caster keeps Twinned Haste rock-solid; Globe makes the party immune to damage." }
    ],
    equipment: [
      { id: "sorc-eq-1", act: "Act 1/2", slot: "Staff (Act 1/2)", item: "Melf's First Staff or Incandescent Staff", where: "Blurg (Underdark) or Talli (Last Light Inn)", why: "Melf's gives +1 Spell DC/Attack; Incandescent gives Fire Resistance + a free Fireball per day.", defaultOwned: false },
      { id: "sorc-eq-2", act: "Act 2", slot: "Robe (Act 2 BiS)", item: "Potent Robe", where: "Alfira at Last Light Inn (Rescue the Tieflings)", why: "+1 AC, temp HP every turn, and adds +5 CHA to Fire Bolt (making Fire Bolt hit for 3d10+10!).", defaultOwned: false },
      { id: "sorc-eq-3", act: "Act 2", slot: "Head (Act 2/3 BiS)", item: "Hat of Fire Acuity", where: "Strange Ox at Last Light Inn (or Lower City barn)", why: "Every beam of Scorching Ray gives +2 Spell Attack & Save DC, making Hold Monster unresistable!", defaultOwned: false },
      { id: "sorc-eq-4", act: "Act 1/2", slot: "Boots", item: "Disintegrating Night Walkers", where: "Nere (Grymforge)", why: "Cannot slip/fall Prone (protects Concentration!) + free Misty Step.", defaultOwned: false },
      { id: "sorc-eq-5", act: "Act 2", slot: "Rings", item: "Coruscation Ring + Callous Glow Ring", where: "Last Light Cellar & Gauntlet of Shar Vault", why: "Adds +2 Radiant damage and debuffs enemy attack rolls on every spell hit.", defaultOwned: false },
      { id: "sorc-eq-6", act: "Act 3", slot: "Staff (Act 3 BiS)", item: "Markoheshkir (Legendary)", where: "Ramazith's Tower (Sorcerous Sundries portal)", why: "Arcane Battery (free Level 6 spell!) + Kereska's Flame (free Fireball & Wall of Fire every Short Rest).", defaultOwned: false },
      { id: "sorc-eq-7", act: "Act 3", slot: "Robe (Act 3 Bosses)", item: "Robe of the Weave", where: "Ramazith's Tower (next to Markoheshkir)", why: "+2 AC, +1 Spell Save DC & Attack, heals when passing spell saves.", defaultOwned: false },
      { id: "sorc-eq-8", act: "Act 3", slot: "Amulet (Act 3 BiS)", item: "Amulet of the Devout", where: "Stormshore Tabernacle Basement chest", why: "+2 to Spell Save DC — huge for landing Hold Monster and Fireball.", defaultOwned: false }
    ]
  },

  paladin: {
    id: "paladin",
    name: "Paladin (Hexadin)",
    player: "Your Custom Character (Half-Orc)",
    subtitle: "Vengeance Paladin 11 · Hexblade 1",
    tagline: "Single-Stat CHA Executioner — Bound Greatsword, +4/+6 Save Aura & Crit Smites",
    themeColor: "#8b5a19",
    themeAccent: "#b87a24",
    themeSoft: "#fbf4e6",
    portrait: "/images/thumbs/paladin.webp",
    watermark: "/images/watermark-paladin.webp",
    badge: "/images/thumbs/paladin-badge.webp",
    stats: [
      { label: "STR", val: "8", note: "Dumped (Use Bind!)" },
      { label: "DEX", val: "13", note: "Initiative" },
      { label: "CON", val: "16→23", note: "HP & Saves" },
      { label: "INT", val: "8", note: "Dump" },
      { label: "WIS", val: "10", note: "Aura covers" },
      { label: "CHA", val: "19→24", note: "Atk/Dmg/Aura/DC" }
    ],
    quickPills: [
      { label: "Aura Saves", value: "+4 now → +6/+7 Act 3" },
      { label: "Attack Stat", value: "CHA (via Hex Bind)" },
      { label: "Advantage", value: "Always ON (Risky Ring)" },
      { label: "Crit Dice", value: "Half-Orc Savage + Smite" }
    ],
    thirtySec: [
      {
        badge: "Morning #1",
        type: "free",
        title: "BIND HEXED WEAPON Every Single Morning!",
        text: "Your STR is 8 (-1). Binding your 2H weapon makes it scale off CHA 19+ (+4/+6). Re-bind anytime you swap weapons!"
      },
      {
        badge: "Advantage",
        type: "toggle",
        title: "Risky Ring is ON → Keep GWM: All In ON",
        text: "Risky Ring gives permanent Advantage on every swing, paying for Great Weapon Master's -5 hit penalty (+10 damage per hit)."
      },
      {
        badge: "Smites",
        type: "reaction",
        title: "Don't Smite Trash — Smite Crits & Boss Finishers",
        text: "Keep Divine Smite reaction on 'Ask'. Save 3rd-level slots for Haste/Blinding Smite/Revivify; burn 1st/2nd slots when you Crit!"
      },
      {
        badge: "Snowball",
        type: "action",
        title: "Kill an Add → Killer's Sweetheart Crit on the Boss",
        text: "Killing any weak enemy charges Killer's Sweetheart (1/long rest): your next swing on the boss is a 100% guaranteed Critical Hit + GWM Bonus Attack!"
      },
      {
        badge: "Defense",
        type: "reaction",
        title: "Heal Out of Combat; Use Shield (+5 AC) in Combat",
        text: "Never waste your Action on Cure Wounds mid-fight. Pre-cast Aid in the morning, use Shield reaction when attacked, and keep Lae'zel in your Aura."
      }
    ],
    longRest: [
      {
        id: "pal-bind",
        title: "🔴 BIND HEXED WEAPON on your main 2H weapon",
        detail: "CRITICAL! Without this you swing with STR 8 (-1) instead of CHA 19+ (+4/+6). Check tooltip says 'Hexed Weapon'."
      },
      {
        id: "pal-aid",
        title: "Cast Upcast Aid (Level 2 or 3 slot) on all 4 party members",
        detail: "Group everyone together and cast Aid for +5/+10 max HP all day (no Concentration required)."
      },
      {
        id: "pal-drakethroat",
        title: "(If carrying Drakethroat Glaive) Cast Draconic Elemental Weapon",
        detail: "Buffs your main weapon (or Lae'zel's/Astarion's) with +1 to hit and +1d4 elemental damage all day."
      },
      {
        id: "pal-reactions",
        title: "Check Reactions: Divine Smite (Normal) = ASK, Crit = ASK/AUTO, Shield = ASK",
        detail: "Divine Smite reaction does NOT consume your Reaction point, so you can Smite AND cast Shield (+5 AC) in the same round!"
      },
      {
        id: "pal-elixir",
        title: "Drink Elixir: Peerless Focus (if Hasting w/ Risky Ring) or Bloodlust",
        detail: "Risky Ring gives Disadvantage on saves; Peerless Focus gives Advantage on Concentration saves to cancel it out!"
      }
    ],
    turnLoop: [
      {
        phase: "Standard / Trash Fights — The Cleave & GWM Snowball",
        steps: [
          {
            type: "bonus",
            name: "1. Bonus Action: Hexblade's Curse or Vow of Enmity on the Elite",
            desc: "Hexblade's Curse adds +proficiency damage, crits on 19–20, and heals on kill (1/short rest). Vow of Enmity gives Advantage if Risky Ring isn't equipped."
          },
          {
            type: "action",
            name: "2. Action: Cleave (vs 2–3 Clustered Enemies) or 2× Main-Hand Swings",
            desc: "Cleave hits up to 3 enemies at once—and flat GWM +10 damage applies in full to every target hit!"
          },
          {
            type: "bonus",
            name: "3. On Kill or Crit: Great Weapon Master Bonus Attack",
            desc: "Whenever you kill an enemy or land a Crit, your Bonus Action lights up for a 3rd full greatsword swing."
          },
          {
            type: "reaction",
            name: "4. Reaction: Shield (+5 AC) Against Big Hits",
            desc: "Uses your 1st-level Warlock Pact Slot (refreshes on Short Rest) or a 1st-level Paladin slot."
          }
        ]
      },
      {
        phase: "Ranged / Out-of-Reach Backup",
        steps: [
          {
            type: "action",
            name: "Eldritch Blast (2–3 Beams, Scales off CHA!)",
            desc: "If an enemy is flying or up on a ledge you can't reach, fire Eldritch Blast instead of wasting your turn dashing."
          }
        ]
      }
    ],
    bossPlan: {
      headline: "High-HP Boss Plan: Hold Person Auto-Crits & Killer's Sweetheart Nuke",
      summary: "As a Half-Orc Vengeance Paladin with Killer's Sweetheart, your single-hit critical smite deletes bosses. Coordinate Haste with the Sorceress so sheTwins Haste on you + Lae'zel while you focus on smiting or Crusader's Mantle!",
      steps: [
        "Turn 1 Bonus Action: Cast Hexblade's Curse on the boss (+4 dmg/hit, crits on 19–20). Against Fiends/Undead, Divine Sense also adds +1d8 to Smites!",
        "Humanoid Boss Play: Swing twice with Helmet of Arcane Acuity (+4 Spell Save DC), or cast Hold Person right away. A Paralyzed humanoid boss gives 100% guaranteed Critical Hits to you, Lae'zel, and Astarion!",
        "The Killer's Sweetheart Nuke: Kill one weak add first → trigger Killer's Sweetheart Executioner on your next swing at the boss → pump a 3rd-level Divine Smite (8d8 Radiant on crit + 5d6 Greatsword + GWM +10)!",
        "Aura Positioning: Stay within 3m (10ft) of Lae'zel (and Sorceress if nearby) so your +4 to +6 Aura of Protection and Aura of Courage (Fear immunity at Lvl 11) cover them."
      ]
    },
    jargon: [
      {
        term: "⚠️ Why must I NEVER equip Balduran's Giantslayer on this Paladin?",
        def: "Balduran's Giantslayer doubles your STRENGTH modifier—and your Strength is 8 (-1)! It will literally subtract damage. Give Balduran's Giantslayer to Lae'zel (who has 20–27 STR) and give the Paladin Sword of Chaos or Silver Sword!"
      },
      {
        term: "⚠️ How do I safely cast Haste while wearing Risky Ring?",
        def: "Risky Ring gives Disadvantage on all Saving Throws, including Concentration saves! Better options: (1) Let the Sorceress Twin Haste on you + Lae'zel while you cast non-concentration spells or Crusader's Mantle, OR (2) Drink an Elixir of Peerless Focus / equip Amulet of Greater Health (Act 3) which gives Advantage on CON saves and cancels Risky Ring's Disadvantage!"
      },
      {
        term: "Does Divine Smite use up my Reaction for Shield?",
        def: "No! Even though you set Divine Smite to 'Ask' in the Reactions menu so a popup appears on hit, triggering a Smite costs only a Spell Slot, NOT your actual Reaction point. You can Smite on your turn and still cast Shield (+5 AC) when attacked!"
      }
    ],
    radials: [
      {
        wheelTitle: "Wheel 1 — Home / Every Turn (Strikes & Core Curses)",
        wheelNote: "Your main melee combat wheel. Keep GWM toggle at 9 o'clock so you can check it at a glance.",
        slots: [
          { pos: "N", dir: "12:00", name: "Main Hand Attack", type: "action", note: "Default CHA-bound 2H swing" },
          { pos: "NE", dir: "1:30", name: "Vow of Enmity", type: "bonus", note: "Free Advantage (1/Short Rest)" },
          { pos: "E", dir: "3:00", name: "Cleave", type: "action", note: "Hit up to 3 clustered enemies" },
          { pos: "SE", dir: "4:30", name: "Hexblade's Curse", type: "bonus", note: "Boss curse: +dmg & crit 19–20" },
          { pos: "S", dir: "6:00", name: "GWM Bonus Attack / Pommel", type: "bonus", note: "Extra swing on Crit or Kill!" },
          { pos: "SW", dir: "7:30", name: "Misty Step", type: "bonus", note: "Teleport straight to the boss" },
          { pos: "W", dir: "9:00", name: "GWM: All In (Toggle)", type: "toggle", note: "Keep ON with Risky Ring" },
          { pos: "NW", dir: "10:30", name: "Healing Potion", type: "bonus", note: "Bonus Action heal (save Actions!)" }
        ]
      },
      {
        wheelTitle: "Wheel 2 — Spells, Smites & Ranged Backup",
        wheelNote: "Your active spellcasting and special smite buttons.",
        slots: [
          { pos: "N", dir: "12:00", name: "Hold Person", type: "action", note: "Paralyze humanoid boss = Auto-Crit" },
          { pos: "NE", dir: "1:30", name: "Blinding Smite", type: "bonus", note: "3rd-lvl Smite + Blinds boss" },
          { pos: "E", dir: "3:00", name: "Haste", type: "action", note: "Lvl 10+ (if Sorc isn't Hasting)" },
          { pos: "SE", dir: "4:30", name: "Wrathful / Thunderous Smite", type: "bonus", note: "1st-lvl Frighten or Prone Smite" },
          { pos: "S", dir: "6:00", name: "Crusader's Mantle", type: "action", note: "+1d4 Radiant to all nearby allies" },
          { pos: "SW", dir: "7:30", name: "Eldritch Blast", type: "action", note: "2–3 beam CHA ranged backup" },
          { pos: "W", dir: "9:00", name: "Bless", type: "action", note: "+1d4 Attack & Saves for party" },
          { pos: "NW", dir: "10:30", name: "Divine Sense", type: "bonus", note: "Advantage vs Undead/Fiends" }
        ]
      },
      {
        wheelTitle: "Wheel 3 — Morning Rituals & Emergency Recovery",
        wheelNote: "Put Bind Hexed Weapon at 12 o'clock (North) so you NEVER forget it after a Long Rest!",
        slots: [
          { pos: "N", dir: "12:00", name: "🔴 Bind Hexed Weapon", type: "action", note: "DO THIS FIRST EVERY MORNING!" },
          { pos: "NE", dir: "1:30", name: "Lesser Restoration", type: "action", note: "Cure paralysis/blind/poison" },
          { pos: "E", dir: "3:00", name: "Aid (Upcast)", type: "action", note: "Morning +10/+15 max HP for party" },
          { pos: "SE", dir: "4:30", name: "Elixirs", type: "bonus", note: "Peerless Focus / Bloodlust" },
          { pos: "S", dir: "6:00", name: "Lay on Hands", type: "action", note: "Big out-of-combat heal" },
          { pos: "SW", dir: "7:30", name: "Oil of Accuracy", type: "bonus", note: "+2 to hit before big bosses" },
          { pos: "W", dir: "9:00", name: "Revivify", type: "action", note: "3rd-lvl revive downed ally" },
          { pos: "NW", dir: "10:30", name: "Draconic Elemental Weapon", type: "action", note: "Morning buff from Drakethroat" }
        ]
      }
    ],
    respecNote: "Withers Click Order: Paladin 1–6 (Oath of Vengeance, Great Weapon Fighting, ASI +2 CHA at 4) → Warlock 1 (The Hexblade: Bind Hexed Weapon, Eldritch Blast + Minor Illusion, Shield + Hex/Armour of Agathys) → Paladin 7–11 (GWM at Paladin 8). Base Stats: STR 8, DEX 13, CON 16, INT 8, WIS 10, CHA 17 (+2 ASI = 19).",
    levelUp: [
      { lvl: 1, cls: "Paladin 1", pick: "Oath of Vengeance · Skills: Persuasion & Insight", notes: "Half-Orc already grants Intimidation; high CHA makes you the party face." },
      { lvl: 2, cls: "Paladin 2", pick: "Fighting Style: Great Weapon Fighting · Divine Smite", notes: "Rerolls 1s and 2s on all two-handed melee dice." },
      { lvl: 3, cls: "Paladin 3", pick: "Vengeance Channel Oath: Vow of Enmity · Spells: Bane, Hunter's Mark", notes: "Vow of Enmity gives 10 turns of Advantage on a Bonus Action." },
      { lvl: 4, cls: "Paladin 4", pick: "Feat: ASI +2 CHA (CHA 17 → 19)", notes: "Boosts attack, damage, spell DC, dialogue, and your future Aura." },
      { lvl: 5, cls: "Paladin 5", pick: "Extra Attack · Oath Spells: Hold Person, Misty Step", notes: "2 swings per Action + your two best Oath spells." },
      { lvl: 6, cls: "Paladin 6", pick: "Aura of Protection (+CHA to all Saving Throws within 3m)", notes: "Gives you and nearby allies +4 (later +6) to every saving throw!" },
      { lvl: 7, cls: "Warlock 1", pick: "Subclass: The Hexblade · Cantrips: Eldritch Blast, Minor Illusion · Spell: Shield", notes: "THE DIP: Unlocks Bind Hexed Weapon (CHA to hit/dmg), Hexblade's Curse & Shield!" },
      { lvl: 8, cls: "Paladin 7", pick: "Relentless Avenger (+4.5m movement after Opportunity Attack)", notes: "Prepares for your second feat next level." },
      { lvl: 9, cls: "Paladin 8", pick: "Feat: Great Weapon Master (or Savage Attacker if no Risky Ring)", notes: "+10 damage per swing (offset by Risky Ring Advantage) + Bonus Action swing on Crit/Kill." },
      { lvl: 10, cls: "Paladin 9", pick: "3rd-Level Spells: Haste (Oath), Blinding Smite, Crusader's Mantle, Revivify", notes: "Major Act 2/3 milestone: unlocks 3rd-level slots (max 4d8 Smite + Haste/Mantle)." },
      { lvl: 11, cls: "Paladin 10", pick: "Aura of Courage", notes: "You and all allies within 3m cannot be Frightened." },
      { lvl: 12, cls: "Paladin 11", pick: "Improved Divine Smite", notes: "Every single melee hit deals an automatic free +1d8 Radiant damage!" }
    ],
    equipment: [
      { id: "pal-eq-1", act: "Act 2", slot: "Ring 1 (Core)", item: "Risky Ring", where: "Araj Oblodra (Moonrise Towers / Act 3 Lower City)", why: "Permanent Advantage on all attacks — makes Great Weapon Master (+10 dmg) super accurate!", defaultOwned: true },
      { id: "pal-eq-2", act: "Act 2", slot: "Ring 2 (Core)", item: "Killer's Sweetheart", where: "Self-Same Trial (Gauntlet of Shar)", why: "After killing an add, your next attack is a 100% guaranteed Critical Hit (1/long rest).", defaultOwned: true },
      { id: "pal-eq-3", act: "Act 2", slot: "Armour & Gloves (Act 2)", item: "Flawed Helldusk Armour & Gloves", where: "Dammon (Last Light Inn — Infernal Iron)", why: "19 AC heavy armour + +1d4 Fire damage on every weapon swing.", defaultOwned: true },
      { id: "pal-eq-4", act: "Act 2", slot: "Head & Cloak (Act 2)", item: "Helmet of Arcane Acuity + Cloak of Protection", where: "Mason's Guild Basement & Talli (Last Light Inn)", why: "Weapon hits stack +Spell Save DC (for Hold Person); Cloak adds +1 AC & +1 Saves.", defaultOwned: true },
      { id: "pal-eq-5", act: "Act 2", slot: "Weapon (Act 2)", item: "Drakethroat Glaive (or Bound 2H Greatsword)", where: "Roah Moonglow (Moonrise Towers)", why: "+2 Two-Hander that also casts Draconic Elemental Weapon (+1 hit, +1d4 elemental).", defaultOwned: false },
      { id: "pal-eq-6", act: "Act 3", slot: "Head (Act 3 BiS)", item: "Birthright", where: "Sorcerous Sundries (Lorroakan's Projection)", why: "+2 CHA (up to 22) — boosts attack, damage, and Aura of Protection!", defaultOwned: false },
      { id: "pal-eq-7", act: "Act 3", slot: "Amulet (Act 3 BiS)", item: "Amulet of Greater Health", where: "House of Hope Archive", why: "Sets CON to 23 and gives Advantage on CON saves — completely cancels Risky Ring's Concentration penalty!", defaultOwned: false },
      { id: "pal-eq-8", act: "Act 3", slot: "Armour & Gloves (Act 3 BiS)", item: "Armour of Persistence + Legacy of the Masters", where: "Dammon at Forge of the Nine (Lower City)", why: "Permanent Blade Ward + Resistance (20 AC) and +2 Attack / +2 Damage on every swing.", defaultOwned: false },
      { id: "pal-eq-9", act: "Act 3", slot: "Weapon (Act 3 BiS)", item: "Sword of Chaos (Sarevok) or Silver Sword", where: "Murder Tribunal (Sarevok) or Voss", why: "Sword of Chaos heals 1d6 HP on every hit & smite rider! (NEVER use Balduran's Giantslayer—it uses STR 8!).", defaultOwned: false },
      { id: "pal-eq-10", act: "Act 3", slot: "Permanent Buff", item: "Mirror of Loss (+2 CHA +1 Patriar's Memory)", where: "House of Grief (Cloister of Sombre Embrace)", why: "Pushes CHA to 23–24 for a +6/+7 party-wide Aura of Protection!", defaultOwned: false }
    ]
  },

  laezel: {
    id: "laezel",
    name: "Lae'zel",
    player: "Shared Companion",
    subtitle: "Pure 12 Battle Master Fighter",
    tagline: "3-Attack Greatsword Blender — #1 Twinned Haste Target (10 Swings on Turn 1!)",
    themeColor: "#3b4d5e",
    themeAccent: "#56708a",
    themeSoft: "#eef2f6",
    portrait: "/images/thumbs/laezel.webp",
    watermark: "/images/watermark-laezel.webp",
    badge: "/images/thumbs/laezel-badge.webp",
    stats: [
      { label: "STR", val: "20→23/27", note: "Primary Power" },
      { label: "DEX", val: "14", note: "+2 Initiative" },
      { label: "CON", val: "16", note: "Frontline HP" },
      { label: "INT", val: "8", note: "Dump" },
      { label: "WIS", val: "12", note: "Astral Know." },
      { label: "CHA", val: "8", note: "Dump" }
    ],
    quickPills: [
      { label: "Attacks/Action", value: "3 (at Level 11+)" },
      { label: "Turn 1 w/ Haste", value: "10 Greatsword Swings!" },
      { label: "Superiority", value: "5× d10 / Short Rest" },
      { label: "Gear Overlap", value: "Zero (Gets all STR/Gith)" }
    ],
    thirtySec: [
      {
        badge: "Morning",
        type: "free",
        title: "Activate Astral Knowledge (Wisdom) Every Morning",
        text: "Githyanki racial gives free proficiency in ALL Wisdom skills (Perception, Survival, Insight) all day."
      },
      {
        badge: "Opener",
        type: "action",
        title: "Open Every Turn with Trip Attack or Disarming Attack",
        text: "Hit #1 with Trip Attack knocks the enemy Prone—giving Advantage on all remaining swings for both Lae'zel and the Paladin!"
      },
      {
        badge: "Haste Carry",
        type: "action",
        title: "At Level 11, Each Action = 3 Swings (Haste + Surge = 10 Swings!)",
        text: "Base Action (3) + Sorcerer's Twinned Haste (3) + Action Surge (3) + GWM Bonus Attack (1) = 10 Greatsword attacks in one turn!"
      },
      {
        badge: "Position",
        type: "free",
        title: "Fight Next to the Paladin (Within 3m) when Possible",
        text: "Standing in the Paladin's Aura of Protection gives Lae'zel +4 to +6 on every Saving Throw so she never gets charmed or paralyzed."
      },
      {
        badge: "Short Rest",
        type: "free",
        title: "Spend Action Surge & All 5 Superiority Dice Freely",
        text: "Everything Lae'zel has refreshes on a Short Rest. Burn Action Surge on Round 1 of every serious fight!"
      }
    ],
    longRest: [
      {
        id: "lae-astral",
        title: "Activate Githyanki Astral Knowledge → Choose Wisdom",
        detail: "Free proficiency in all 5 Wisdom skills (including Perception to spot traps/ambushes) until Long Rest."
      },
      {
        id: "lae-buffs",
        title: "Receive Longstrider (from Astarion) & Upcast Aid (from Paladin)",
        detail: "Gives +3m movement speed and +10–15 max HP all day."
      },
      {
        id: "lae-elixir",
        title: "Drink Elixir: Hill/Cloud Giant Strength (21/27 STR) or Bloodlust",
        detail: "Cloud Giant Strength sets STR to 27 (+8 modifier—which doubles to +16 per swing with Balduran's Giantslayer!)."
      },
      {
        id: "lae-reactions",
        title: "Check Reactions: Riposte = ASK, Opportunity Attack = ON",
        detail: "Riposte lets you make a free +1d10 Greatsword counterattack whenever an enemy swings at you and misses!"
      },
      {
        id: "lae-gwm",
        title: "Verify GWM: All In is ON (Use Precision Attack vs High AC)",
        detail: "If an enemy has high AC and isn't Prone yet, toggle Precision Attack (+1d10 to hit) so your +10 GWM swing lands."
      }
    ],
    turnLoop: [
      {
        phase: "Positioning & Gap-Closing",
        steps: [
          {
            type: "free",
            name: "Githyanki Psionics: Jump (Pre-Fight) or Misty Step",
            desc: "Lae'zel can leap across the entire battlefield to land directly on enemy casters or bosses."
          }
        ]
      },
      {
        phase: "Standard Turn Loop (2 Swings at Lvl 5–10 · 3 Swings at Lvl 11+)",
        steps: [
          {
            type: "action",
            name: "Swing 1: Trip Attack (Melee) or Disarming Attack",
            desc: "Trip Attack knocks the target Prone (giving you and the Paladin Advantage!). Disarming Attack forces weapon bosses to drop their weapon."
          },
          {
            type: "action",
            name: "Swings 2 & 3: Heavy GWM Greatsword Strikes",
            desc: "Swing into the Prone target with Advantage and Great Weapon Master (+10 damage per hit)."
          },
          {
            type: "bonus",
            name: "Bonus Action: GWM Bonus Attack (on Crit or Kill)",
            desc: "Whenever you crit or kill an enemy, use your Bonus Action for an extra full Greatsword swing! Otherwise use Second Wind or Jump."
          },
          {
            type: "reaction",
            name: "Enemy's Turn: Trigger Riposte on Any Missed Melee Attack",
            desc: "When an enemy misses you, spend 1 Superiority Die to hit them back immediately on their own turn."
          }
        ]
      }
    ],
    bossPlan: {
      headline: "High-HP Boss Plan: The 10-Swing Round 1 Blender",
      summary: "Once the Sorceress casts Twinned Haste on Lae'zel + Paladin, Lae'zel becomes the highest single-target physical damage dealer in the game.",
      steps: [
        "Step 1 (Control Opener): Hit the boss with Soulbreaker (2-turn Stun on Githyanki Greatswords!), Trip Attack (Prone), or Disarming Attack (then pick up the boss's dropped weapon for free!).",
        "Step 2 (Accuracy Insurance): If the boss isn't Prone/Stunned and has 19+ AC, use Precision Attack (+1d10 to hit) so GWM All-In connects.",
        "Step 3 (Unleash Haste + Action Surge): Base Action (3 swings) + Haste Action (3 swings) + Action Surge (3 swings) + GWM Bonus Attack (1 swing) = 10 Greatsword swings in Round 1!",
        "Step 4 (Save Reroll): If a boss hits you with a nasty spell, use Indomitable (Fighter 9) inside the Paladin's Aura to reroll the saving throw."
      ]
    },
    jargon: [
      {
        term: "Why does Lae'zel get Balduran's Giantslayer while the Paladin avoids it?",
        def: "Balduran's Giantslayer doubles your Strength modifier on every hit. The Paladin uses Charisma (with 8 STR), whereas Lae'zel has 20–27 Strength (+5 to +8 doubled = +10 to +16 damage per swing!). Every piece of STR and Githyanki gear belongs to her."
      },
      {
        term: "When should I use Precision Attack vs. Trip Attack?",
        def: "Use Trip Attack when your hit chance is decent (≥65%) and the enemy can be knocked Prone. Use Precision Attack (+1d8/1d10 to the attack roll) when facing a high-AC boss or a Huge creature that is immune to Prone."
      },
      {
        term: "What happens when I pick up Gauntlets of Hill Giant Strength in Act 3?",
        def: "They lock your Strength at 23 permanently! You can either wear them as-is, or pay Withers 100g to dump base STR to 8 and put all those stat points into DEX (16), CON (16), and WIS (16) for massive Initiative and Saving Throws!"
      }
    ],
    radials: [
      {
        wheelTitle: "Wheel 1 — Core Strikes & Manoeuvres (Every Turn)",
        wheelNote: "Your main swing and your 4 best Battle Master manoeuvres live on Wheel 1.",
        slots: [
          { pos: "N", dir: "12:00", name: "Main Hand Attack", type: "action", note: "Standard Greatsword swing" },
          { pos: "NE", dir: "1:30", name: "Trip Attack (Melee)", type: "action", note: "+1d10 dmg + Knocks Prone!" },
          { pos: "E", dir: "3:00", name: "Disarming Attack (Melee)", type: "action", note: "+1d10 dmg + Drops boss weapon!" },
          { pos: "SE", dir: "4:30", name: "Menacing Attack (Melee)", type: "action", note: "+1d10 dmg + Frightens enemy" },
          { pos: "S", dir: "6:00", name: "GWM Bonus Attack", type: "bonus", note: "Glows on Crit or Kill!" },
          { pos: "SW", dir: "7:30", name: "Precision Attack", type: "free", note: "Adds +1d10 to your Attack Roll" },
          { pos: "W", dir: "9:00", name: "Cleave", type: "action", note: "Sweep up to 3 enemies at once" },
          { pos: "NW", dir: "10:30", name: "GWM: All In (Toggle)", type: "toggle", note: "+10 damage / -5 to hit" }
        ]
      },
      {
        wheelTitle: "Wheel 2 — Bursts, Mobility & Weapon Actions",
        wheelNote: "Action Surge, Soulbreaker stun, and Githyanki mobility tools.",
        slots: [
          { pos: "N", dir: "12:00", name: "Action Surge", type: "free", note: "+1 full Action (3 swings at L11!)" },
          { pos: "NE", dir: "1:30", name: "Soulbreaker", type: "action", note: "2-Turn Stun (Githyanki swords)!" },
          { pos: "E", dir: "3:00", name: "Psionics: Misty Step", type: "bonus", note: "Free Githyanki teleport" },
          { pos: "SE", dir: "4:30", name: "Psionics: Jump", type: "bonus", note: "Triple jump distance" },
          { pos: "S", dir: "6:00", name: "Second Wind", type: "bonus", note: "Bonus Action self-heal" },
          { pos: "SW", dir: "7:30", name: "Pommel Strike", type: "bonus", note: "Bonus Action daze strike" },
          { pos: "W", dir: "9:00", name: "Pushing Attack", type: "action", note: "+1d10 dmg + 4.5m knockback" },
          { pos: "NW", dir: "10:30", name: "Lacerate", type: "action", note: "Inflict Bleeding" }
        ]
      },
      {
        wheelTitle: "Wheel 3 — Morning Rituals, Ranged Backup & Consumables",
        wheelNote: "Keep Astral Knowledge at 12 o'clock so you tap it every morning.",
        slots: [
          { pos: "N", dir: "12:00", name: "☀️ Astral Knowledge", type: "free", note: "Cast every morning (Pick WIS)!" },
          { pos: "NE", dir: "1:30", name: "Riposte (Reaction Toggle)", type: "toggle", note: "Free counterattack on enemy miss" },
          { pos: "E", dir: "3:00", name: "Throw / Ranged Attack", type: "action", note: "Throw javelin/handaxe if out of reach" },
          { pos: "SE", dir: "4:30", name: "Elixir of Giant STR / Bloodlust", type: "bonus", note: "Morning elixir slot" },
          { pos: "S", dir: "6:00", name: "Healing Potion", type: "bonus", note: "Bonus Action heal" },
          { pos: "SW", dir: "7:30", name: "Oil of Accuracy", type: "bonus", note: "+2 to hit weapon coating" },
          { pos: "W", dir: "9:00", name: "Potion of Speed", type: "bonus", note: "Backup Haste if needed" },
          { pos: "NW", dir: "10:30", name: "Giant Form (Giantslayer)", type: "action", note: "Act 3 Balduran's Giantslayer buff" }
        ]
      }
    ],
    respecNote: "Pure Battle Master Fighter 1–12 (no multiclass!). Fighting Style: Great Weapon Fighting. Base Stats: STR 17 (or 16), DEX 14, CON 16, INT 8, WIS 12, CHA 8. Fighter gets 4 Feats (at Levels 4, 6, 8, and 12)!",
    levelUp: [
      { lvl: 1, cls: "Fighter 1", pick: "Fighting Style: Great Weapon Fighting · Second Wind", notes: "Rerolls 1s and 2s on all greatsword & superiority damage dice." },
      { lvl: 2, cls: "Fighter 2", pick: "Action Surge (1/Short Rest)", notes: "Grants an entire extra Action (2 attacks at L5, 3 attacks at L11!)." },
      { lvl: 3, cls: "Fighter 3", pick: "Subclass: Battle Master · Manoeuvres: Trip Attack, Disarming Attack, Riposte", notes: "4× d8 Superiority Dice per Short Rest." },
      { lvl: 4, cls: "Fighter 4", pick: "Feat 1: Great Weapon Master (or ASI +2 STR first, then GWM at 6)", notes: "+10 damage per hit + Bonus Action swing on Crit or Kill." },
      { lvl: 5, cls: "Fighter 5", pick: "Extra Attack (2 Attacks per Action)", notes: "Action Surge now gives 4 swings on Turn 1." },
      { lvl: 6, cls: "Fighter 6", pick: "Feat 2: ASI +2 STR (STR → 18/19)", notes: "Fighter bonus feat! Boosts attack, damage, jump distance, and Trip/Disarm DC." },
      { lvl: 7, cls: "Fighter 7", pick: "+1 Superiority Die (5 total) · Manoeuvres: Precision Attack, Menacing Attack", notes: "Precision Attack (+1d8/1d10 to hit) solves high-AC bosses." },
      { lvl: 8, cls: "Fighter 8", pick: "Feat 3: Savage Attacker (or ASI +2 STR to hit 20 STR)", notes: "Rerolls all melee weapon damage dice and takes the highest result." },
      { lvl: 9, cls: "Fighter 9", pick: "Indomitable (Reroll failed Saving Throw 1/Long Rest)", notes: "Stacks with the Paladin's Aura of Protection." },
      { lvl: 10, cls: "Fighter 10", pick: "Improved Combat Superiority (d8 → d10!) · Manoeuvres: Pushing Attack, Feinting Attack", notes: "Current Level 10! All 5 Superiority Dice upgrade to d10s." },
      { lvl: 11, cls: "Fighter 11", pick: "⭐ Improved Extra Attack (3 Attacks per Action!)", notes: "Massive power spike: 3 attacks per Action, 6 with Haste, 9 with Action Surge!" },
      { lvl: 12, cls: "Fighter 12", pick: "Feat 4: Alert (+5 Initiative, Never Surprised)", notes: "Ensures Lae'zel always acts at the top of Round 1 right after Sorcerer's Haste." }
    ],
    equipment: [
      { id: "lae-eq-1", act: "Act 1.5/2", slot: "Weapon (Act 1.5–2)", item: "Soulbreaker Greatsword", where: "Ch'r'ai W'wargaz (Crèche Y'llek)", why: "+1d4 Psychic damage for Githyanki, +2 Initiative, and Soulbreaker 2-turn Stun!", defaultOwned: true },
      { id: "lae-eq-2", act: "Act 1/2", slot: "Armour (Act 1–2)", item: "Adamantine Splint or Psionic Ward Armour", where: "Grymforge or Act 2 Githyanki Ambush (Road to Baldur's Gate)", why: "Adamantine gives Crit Immunity; Psionic Ward gives Githyanki healing on spell saves.", defaultOwned: false },
      { id: "lae-eq-3", act: "Act 1/2", slot: "Gloves (Act 1–2)", item: "Gloves of the Growling Underdog", where: "Dror Ragzlin's Treasure (Goblin Camp)", why: "Automatic Advantage on melee attacks whenever 2+ enemies are near Lae'zel!", defaultOwned: false },
      { id: "lae-eq-4", act: "Act 2", slot: "Head & Boots (Gith Set)", item: "Circlet of Psionic Revenge + Boots of Psionic Movement", where: "Crèche Y'llek & Ch'r'ai Tska'an (Act 2 Ambush)", why: "+1d4 Psychic on melee after saving throws, plus Fly + 1d4 Psychic from boots.", defaultOwned: false },
      { id: "lae-eq-5", act: "Act 3", slot: "Weapon A (Act 3 Gith BiS)", item: "Silver Sword of the Astral Plane (Legendary)", where: "Kith'rak Voss (Act 3 Sharess' Caress / Sewers)", why: "+3 Greatsword, +1d6 Psychic, Advantage on ALL INT/WIS/CHA Saves, Immunity to Charmed!", defaultOwned: false },
      { id: "lae-eq-6", act: "Act 3", slot: "Weapon B (Act 3 Boss DPS)", item: "Balduran's Giantslayer (Legendary)", where: "Ansur (Wyrmway, Act 3)", why: "Doubles your huge STR modifier (+6 to +8 × 2!) on every hit + Giant Form.", defaultOwned: false },
      { id: "lae-eq-7", act: "Act 3", slot: "Gloves (Act 3 BiS)", item: "Gauntlets of Hill Giant Strength", where: "House of Hope Archive", why: "Sets Strength to 23 permanently (+6 modifier).", defaultOwned: false },
      { id: "lae-eq-8", act: "Act 3", slot: "Armour (Act 3 BiS)", item: "Helldusk Armour (Legendary)", where: "Raphael (House of Hope)", why: "21 AC, Fire Immunity, Fly, and reflects fire damage to attackers.", defaultOwned: false }
    ]
  }
};

export const PARTY_DATA = {
  morningRoutine: [
    {
      id: "party-morn-1",
      who: "Paladin",
      color: "#8b5a19",
      title: "1. 🔴 Bind Hexed Weapon (Top of Wheel 3)",
      desc: "Put on your main two-hander and cast Bind Hexed Weapon so attacks scale off CHA 19+ instead of STR 8!"
    },
    {
      id: "party-morn-2",
      who: "Astarion",
      color: "#7a1f2b",
      title: "2. Cast Longstrider on all 4 + Bite for 'Happy'",
      desc: "Longstrider is a free ritual (+3m movement all day). Bite a camp hireling (or first enemy) for +1 to all rolls all day."
    },
    {
      id: "party-morn-3",
      who: "Lae'zel",
      color: "#3b4d5e",
      title: "3. Activate Githyanki Astral Knowledge (Wisdom)",
      desc: "Free proficiency in Perception, Survival, Insight, Medicine, and Animal Handling until Long Rest."
    },
    {
      id: "party-morn-4",
      who: "Paladin",
      color: "#8b5a19",
      title: "4. Cast Upcast Aid (Level 3 Slot) on the Whole Party",
      desc: "Group all 4 characters together and cast Aid for +10 max HP all day (no Concentration required)."
    },
    {
      id: "party-morn-5",
      who: "Everyone",
      color: "#2c593d",
      title: "5. Drink Elixirs & Verify Toggles",
      desc: "Sorcerer: Peerless Focus · Paladin: Peerless Focus/Bloodlust (GWM ON) · Astarion: Viciousness (Dual-Wield OFF) · Lae'zel: Giant STR/Bloodlust (GWM ON)."
    }
  ],
  bossSynergy: [
    {
      step: "Step 1 — The Buff Multiplier",
      who: "Sorceress",
      action: "Twinned Spell → Haste on Lae'zel + Paladin",
      detail: "For 3 Sorcery Points and one 3rd-level slot, Lae'zel gets +3 extra attacks and the Paladin gets +2 extra attacks every single turn. Then Sorceress steps back near the Paladin's Aura."
    },
    {
      step: "Step 2 — The Setup / Paralyze",
      who: "Paladin or Sorceress or Lae'zel",
      action: "Hold Person / Hold Monster OR Trip / Soulbreaker Stun",
      detail: "Humanoid boss? Paladin casts Hold Person (or Sorceress uses Heightened Hold Monster instead of Haste). Non-humanoid brute? Lae'zel opens with Trip Attack (Prone) or Soulbreaker (2-turn Stun) so all melee attacks get Advantage."
    },
    {
      step: "Step 3 — The 10-Swing Blender",
      who: "Lae'zel",
      action: "Base Action (3) + Haste Action (3) + Action Surge (3) + GWM BA (1)",
      detail: "Lae'zel unloads up to 10 Greatsword swings with Great Weapon Master (+10 dmg each), fighting right next to the Paladin for +4/+6 Saving Throws."
    },
    {
      step: "Step 4 — The Crit Execution",
      who: "Paladin + Astarion",
      action: "Killer's Sweetheart 3rd-Lvl Smite + 6-Bolt Action Surge Barrage",
      detail: "Paladin kills an add to proc Killer's Sweetheart (or swings into a Held boss) for a guaranteed Critical 3rd-Level Divine Smite + Half-Orc Savage Attacks. Astarion fires Dread Ambusher + 4 Main Shots (Action Surge) + Off-Hand shots with Arrows of Slaying!"
    }
  ],
  gearMatrix: [
    {
      slot: "Weapons",
      paladin: "Drakethroat Glaive → Sword of Chaos (CHA-bound)",
      laezel: "Soulbreaker → Silver Sword / Balduran's Giantslayer (STR)",
      astarion: "Hellfire Hand Crossbow + Ne'er Misser (+ Undermountain King stat-stick)",
      sorcerer: "Melf's / Incandescent Staff → Markoheshkir"
    },
    {
      slot: "Headwear",
      paladin: "Helmet of Arcane Acuity → Birthright (+2 CHA)",
      laezel: "Circlet of Psionic Revenge / Helm of Balduran",
      astarion: "Helmet of Grit (+1 Bonus Action ≤50% HP)",
      sorcerer: "Hat of Fire Acuity"
    },
    {
      slot: "Armour",
      paladin: "Flawed Helldusk → Armour of Persistence",
      laezel: "Adamantine / Psionic Ward → Helldusk Armour",
      astarion: "Yuan-Ti Scale Mail → Armour of Agility",
      sorcerer: "Potent Robe → Robe of the Weave (Never wear armor!)"
    },
    {
      slot: "Gloves",
      paladin: "Flawed Helldusk → Legacy of the Masters (+2 Hit/Dmg)",
      laezel: "Growling Underdog → Gauntlets of Hill Giant STR (23 STR)",
      astarion: "Gloves of Archery (+2 ranged dmg) / Helldusk Gloves",
      sorcerer: "Daredevil Gloves → Spellmight Gloves"
    },
    {
      slot: "Rings & Amulet",
      paladin: "Risky Ring + Killer's Sweetheart · Amulet of Greater Health",
      laezel: "Crusher's Ring + Free Action · Misty Step Amulet",
      astarion: "Caustic Band + Strange Conduit · Surgeon's Subjugation",
      sorcerer: "Coruscation + Callous Glow · Amulet of the Devout (+2 DC)"
    }
  ],
  controllerTips: [
    "Turn OFF 'Automatically Add to Radial' in Options → Interface so level-ups and looted scrolls/potions stop scrambling your wheels.",
    "On PS5/Xbox, open any Radial Wheel and press Square (PS5) / X (Xbox) on a slot to Swap, Clear, or Set Slot — clearing unused spells does NOT delete them from your spellbook!",
    "Reactions (Shield, Counterspell, Opportunity Attack, Divine Smite, Sneak Attack, Riposte, Uncanny Dodge) do NOT need to take up space on your Radial Wheels — set them to 'Ask' in the Reactions menu and the game will prompt you automatically!",
    "Keep Wheel 1 as your 'Muscle Memory Turn Wheel' (Main Attack at 12 o'clock, main Bonus Action at 6 o'clock or 1:30, main Toggle at 9 o'clock or 10:30)."
  ]
};

import type { GearItem, GearSlot, GearTier } from './types';

// Curated notable equipment. Stats, slots, class restrictions and drop sources are
// cross-checked against the EQL Wiki's {{Itempage}} data (scripts/import-items.mjs,
// docs/reports/item-import.md) — Legends re-cut several items and re-homed their drops
// vs. classic EQ, so these follow Legends, not classic memory. Kunark items (Rulers of
// Kunark, live 2026-12-08) take stats and drop sources from the EQL Wiki's 2026-12-19 data
// pack. An item whose Legends source is not obtainable carries `available: false` and is
// flagged in the UI rather than shown with a fabricated location. Each item links to the
// zone it farms in (Atlas) and, where modeled, the mob that drops it (Bestiary).

export const SLOT_LABELS: Record<GearSlot, string> = {
  weapon: 'Weapon',
  shield: 'Shield',
  head: 'Head',
  chest: 'Chest',
  arms: 'Arms',
  hands: 'Hands',
  wrist: 'Wrist',
  legs: 'Legs',
  feet: 'Feet',
  neck: 'Neck',
  back: 'Back',
  waist: 'Waist',
  face: 'Face',
  ears: 'Ear',
  fingers: 'Ring'
};

export const TIER_LABELS: Record<GearTier, string> = {
  starter: 'Starter',
  mid: 'Mid-game',
  endgame: 'Endgame',
  raid: 'Raid'
};

export const GEAR: GearItem[] = [
  // ── Starter (rough level 10-20) ────────────────────────────
  {
    id: 'fishbone-earring',
    name: 'Fishbone Earring',
    slot: 'ears',
    notable:
      'A worn Enduring Breath plus DEX +3, wearable by every class from level 1. Permanent underwater breathing without spending a spell slot is worth more than the stat line suggests — it makes Kedge Keep, Dagnor’s Cauldron and every sunken corridor routine.',
    levelMin: 1,
    tier: 'starter',
    zoneId: 'qeynos-hills',
    monsterId: 'hadden',
    source: 'Drops from Hadden, the fisherman who wanders the pond in Qeynos Hills.',
    farm: 'Hadden is a low-level roamer on a slow timer near the water, and any character can take him — so the camp is contested. Find him on a quiet pick and check back between pulls.'
  },
  {
    id: 'gorilla-hide-leggings',
    name: 'Gorilla Hide Leggings',
    slot: 'legs',
    notable:
      'AC 6 with STR +3 and DEX +4 for any class — the best leg slot a starting character is likely to see, at the cost of CHA −8. Hand it to someone who is not doing the merchant runs.',
    levelMin: 10,
    tier: 'starter',
    zoneId: 'kerra-isle',
    monsterId: 'lord-gongo',
    source: 'Drops from Lord Gongo on Kerra Isle.',
    farm: 'Gongo holds the island interior, well past the Kerran village. A duo in the low teens can take him; Kerran characters start in the zone, everyone else arrives through Toxxulia.'
  },
  {
    id: 'screaming-mace',
    name: 'Screaming Mace',
    slot: 'weapon',
    notable: 'A 1H Blunt (8 dmg / 35 delay) whose proc is a short STR + AC buff, much like a self-cast Yaulp — a strong early hybrid/melee reward. Usable by all but the pure INT casters.',
    levelMin: 12,
    tier: 'starter',
    zoneId: 'crushbone',
    source: 'Final reward of the Screaming Mace Quest, given by the dwarven smith in Crushbone.',
    farm: 'Not a drop — run the Screaming Mace Quest in Crushbone: recover the smith’s stolen goods (Brass Earring, Shiny Brass Shield), prove the deaths of Emperor Crush and the orc warlord, then have the elven priest enchant a Dwarven Mace into the Screaming Mace. A low-teens group clearing Crushbone can finish it over a few sessions.'
  },
  {
    id: 'guise-deceiver',
    name: 'Guise of the Deceiver',
    slot: 'face',
    notable: 'Clicks a permanent Dark Elf illusion (AC 4, CHA +13, MR +7) — one of the most coveted vanity/utility items in the game. NO DROP and only equippable by bards and rogues, but clickable from inventory by any class.',
    levelMin: 18,
    tier: 'starter',
    zoneId: 'lower-guk',
    source: 'Rare NO DROP off a ghoul assassin in Lower Guk (restored to the Legends beta May 2026; when it stops dropping, the assassin drops Mask of Deception instead).',
    farm: 'Camp the ghoul-assassin spawns on the live side of Lower Guk and rotate placeholders. A patient group in the 20s–30s can hold it; expect a long grind for the rare.'
  },
  {
    id: 'granite-tomahawk',
    name: 'Polished Granite Tomahawk',
    slot: 'weapon',
    notable: 'A fast 1H Slashing weapon (6 dmg / 26 delay) whose Berserker Strength proc adds STR and a small damage shield — a great early melee one-hander for warriors, knights, rangers, bards and rogues.',
    levelMin: 20,
    tier: 'starter',
    classes: ['warrior', 'paladin', 'ranger', 'shadow-knight', 'bard', 'rogue'],
    zoneId: 'highpass',
    source: 'Drops from Grenix Mucktail in Highpass Hold.',
    farm: 'Camp Grenix Mucktail and his gnoll cohort in Highpass Hold; a small group or a strong duo in the low 20s can hold the spawn and rotate placeholders.'
  },

  // ── Mid-game (rough level 20-40) ───────────────────────────
  {
    id: 'collar-undead-protection',
    name: 'Collar of Undead Protection',
    slot: 'neck',
    notable:
      'AC 5 with Disease and Poison resist +7 each, usable by everyone. The neck slot is thin at this level and those resists are exactly what the Guks, Befallen, and every undead camp throw at you.',
    levelMin: 20,
    tier: 'mid',
    zoneId: 'upper-guk',
    source: 'Drops from a froglok gaz squire in Upper Guk.',
    farm: 'Gaz squires spawn commonly through the upper tunnels, so this is a matter of clearing rather than holding one placeholder — a group grinding Upper Guk for experience will see one.'
  },
  {
    id: 'bracer-of-the-forlorn',
    name: 'Bracer of the Forlorn',
    slot: 'wrist',
    notable:
      'AC 6 with WIS +3 and mana +5 for the plate and hybrid classes — an easy wrist upgrade off a named that a mid-teens group can already handle.',
    levelMin: 15,
    tier: 'mid',
    classes: ['warrior', 'cleric', 'paladin', 'shadow-knight', 'bard'],
    zoneId: 'the-warrens',
    monsterId: 'prince-bragnar',
    source: 'Drops from Prince Bragnar in The Warrens.',
    farm: 'Bragnar holds a chamber in the kobold warrens under Paineel. The zone is small enough that a full sweep beats sitting on his placeholder.'
  },
  {
    id: 'etched-chitin-shield',
    name: 'Etched Chitin Shield',
    slot: 'shield',
    notable:
      'AC 11 and a two-charge click of Rune I — a damage-absorb shield in the hands of a mid-game tank. NO DROP, and the clicky only fires while you are carrying a Cat’s Eye Agate.',
    levelMin: 18,
    tier: 'mid',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'druid', 'shaman'],
    zoneId: 'the-warrens',
    monsterId: 'the-muglwump',
    source: 'Drops from The Muglwump in The Warrens.',
    farm: 'The Muglwump is the warrens’ signature named. Buy the Cat’s Eye Agate off any gem vendor before you go — without it you are carrying an AC 11 shield and nothing else.'
  },
  {
    id: 'flowing-black-silk-sash',
    name: 'Flowing Black Silk Sash',
    slot: 'waist',
    notable: 'The famous “FBSS” — +21% haste on the waist with no level requirement, usable by every class. A permanent DPS upgrade the whole server chases.',
    levelMin: 25,
    tier: 'mid',
    zoneId: 'lower-guk',
    monsterId: 'frenzied-ghoul',
    source: 'Drops from a frenzied ghoul (and other froglok ghouls) in Lower Guk.',
    farm: 'Camp the Frenzied Ghoul spawn on the live side; hold the room and rotate placeholders. A strong group in the 30s farms it for cash even when it’s not for you.'
  },
  {
    id: 'ssoy',
    name: 'Short Sword of the Ykesha',
    slot: 'weapon',
    notable: 'The “SSoY” — a fast 1H Slashing weapon (9 dmg / 24 delay) with the Ykesha aggro proc; an excellent ratio prized by warriors for threat and by rogues/hybrids for DPS.',
    levelMin: 20,
    tier: 'mid',
    classes: ['warrior', 'paladin', 'ranger', 'shadow-knight', 'bard', 'rogue'],
    zoneId: 'lower-guk',
    source: 'Drops off the ghoul lord in Lower Guk.',
    farm: 'Work the froglok ghoul camps toward the ghoul lord’s spawn. Manageable for a mid-20s group; watch for froglok adds and shaman heals.'
  },




  // ── Endgame (rough level 40-50) ────────────────────────────
  {
    id: 'dark-mail-gauntlets',
    name: 'Dark Mail Gauntlets',
    slot: 'hands',
    notable:
      'AC 10 with DEX +5 and mana +50. A mana pool that size on a melee hand slot is unusual, which makes these the gloves of choice for paladins, shadow knights, rangers and bards.',
    levelMin: 35,
    tier: 'endgame',
    classes: ['warrior', 'paladin', 'ranger', 'shadow-knight', 'bard', 'rogue'],
    zoneId: 'lower-guk',
    source: 'Drops from a ghoul sentinel in Lower Guk.',
    farm: 'Ghoul sentinels patrol the live side. A group holding a Lower Guk camp in the high 30s clears plenty of them — treat this as a bonus off the experience grind, not a dedicated camp.'
  },
  {
    id: 'adamantite-band',
    name: 'Adamantite Band',
    slot: 'fingers',
    notable:
      'HP +75 on a ring, against MR −10. Flat health that large is a genuine tanking upgrade and the magic-resist hit only really bites in the planes.',
    levelMin: 35,
    tier: 'endgame',
    zoneId: 'lower-guk',
    source: 'Drops from a reanimated hand in Lower Guk; also a reward from the Call of Flame quest.',
    farm: 'Reanimated hands spawn through the dead side. If the drop refuses to appear, the Call of Flame quest hands one over on a fixed path instead of a random one.'
  },
  {
    id: 'imbued-shield-paineel',
    name: 'Imbued Shield of Paineel',
    slot: 'shield',
    notable:
      'AC 22 with STR +4, two resists, and a worn Enduring Breath — the best shield a classic-era tank will find outside a raid, and it comes off a named rather than a boss.',
    levelMin: 50,
    tier: 'endgame',
    classes: ['warrior', 'cleric', 'paladin', 'shadow-knight', 'bard'],
    zoneId: 'the-hole',
    monsterId: 'dartain-the-lost',
    source: 'Drops from Dartain the Lost in The Hole.',
    farm: 'Everything in The Hole sees invisibility, so this is a fighting descent rather than a sneak. Dartain is level 55 in Legends (the wiki reports a 36-hour respawn), so bring a real group at the cap; the launch patch cut the zone’s respawn timers, so a wipe costs less time than it used to.'
  },
  {
    id: 'loam-encrusted-choker',
    name: 'Loam Encrusted Choker',
    slot: 'neck',
    notable:
      'AC 3 with STR +4, CHA +3 and mana +10 for the four INT casters — part of the Loam Encrusted set that The Hole scatters across its named.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['necromancer', 'wizard', 'magician', 'enchanter'],
    zoneId: 'the-hole',
    monsterId: 'rocksoul',
    source: 'Drops from Rocksoul in The Hole.',
    farm: 'Rocksoul is one of the elemental named in the ruins. Bring a group that can see invisible and plan a full circuit — the Loam pieces drop across several named, so one run beats one camp.'
  },
  {
    id: 'loam-encrusted-sleeves',
    name: 'Loam Encrusted Sleeves',
    slot: 'arms',
    notable:
      'AC 4 with INT +5, mana +5 and Fire resist +10 for the INT casters — the arm slot of the same Hole set, and the fire resist is exactly what the zone deals out.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['necromancer', 'wizard', 'magician', 'enchanter'],
    zoneId: 'the-hole',
    source: 'Drops from a Bejeweled Elemental in The Hole.',
    farm: 'Bejeweled Elementals turn up among the ruins’ elemental pulls. Run them on the same trip as Rocksoul rather than making a second descent.'
  },

  {
    id: 'cloak-of-flames',
    name: 'Cloak of Flames',
    slot: 'back',
    notable: '+36% haste on a cloak, plus AC 10 and AGI/DEX +9 and HP +50 — a best-in-slot melee back piece, usable by any class. In Legends it drops from the red dragon himself rather than a named efreeti.',
    levelMin: 50,
    tier: 'raid',
    zoneId: 'nagafens-lair',
    monsterId: 'lord-nagafen',
    source: 'Drops from Lord Nagafen in Nagafen’s Lair (Sol B).',
    farm: 'A raid drop: bring an 8-player raid with fire resist to Lord Nagafen’s lair, clear the giant halls, and beat his enrage. Pair the kill with the Djarn camp to clear Sol B’s best prizes in one trip.'
  },
  {
    id: 'golden-efreeti-boots',
    name: 'Golden Efreeti Boots',
    slot: 'feet',
    notable: 'Permanent run-speed on your feet slot, plus AC 5 and WIS/INT +9 — “GEBs” free up a buff slot and let any class outrun trouble.',
    levelMin: 40,
    tier: 'endgame',
    zoneId: 'nagafens-lair',
    monsterId: 'efreeti-djarn',
    source: 'Drops from Efreeti Lord Djarn in Nagafen’s Lair (Sol B).',
    farm: 'Same camp as the Cloak of Flames — hold Djarn’s spawn and clear his placeholders. Two of the era’s best drops share one rare mob, so the camp is worth defending.'
  },
  {
    id: 'rubicite-breastplate',
    name: 'Rubicite Breastplate',
    slot: 'chest',
    notable: 'The iconic blood-red breastplate (AC 19) with a striking look — usable by a wide melee/priest spread (warrior, cleric, paladin, ranger, shadow knight, bard, rogue, shaman), not just plate tanks.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'bard', 'rogue', 'shaman'],
    zoneId: 'cazic-thule',
    source: 'Drops from the Avatar of Fear in Cazic-Thule.',
    farm: 'Assemble a strong group/mini-raid in the mid-40s+ and fight to the Avatar of Fear’s spawn in the temple. The full Rubicite set is a long-term chase — pieces are rare.'
  },

  // ── Raid (level 46-50) ─────────────────────────────────────
  {
    id: 'white-dragonscale',
    name: 'White Dragonscale Armor (Vox)',
    slot: 'chest',
    notable: 'Class-specific raid armor cut from Lady Vox’s hide — a full-set upgrade for every class at the level cap.',
    levelMin: 50,
    tier: 'raid',
    zoneId: 'permafrost',
    monsterId: 'lady-vox',
    source: 'Lady Vox drops class dragonscale pieces and her hide for tailored armor',
    farm: 'An 8-player raid with cold resist gear breaks into her lair past the ice giant halls. Bring a plan for her fear and ice breath; loot rights and dragonscale tailoring make this a guild project.'
  },
  {
    id: 'black-dragonscale',
    name: 'Black Dragonscale Armor (Nagafen)',
    slot: 'chest',
    notable: 'Lord Nagafen’s counterpart to the Vox sets — class raid armor and scales from the red dragon of Sol B.',
    levelMin: 50,
    tier: 'raid',
    zoneId: 'nagafens-lair',
    monsterId: 'lord-nagafen',
    source: 'Lord Nagafen drops class dragonscale pieces and his hide',
    farm: 'Deep in Nagafen’s Lair — the raid needs fire resist and the DPS to beat his enrage. Pair the kill with the Djarn camp and you clear the era’s two best Sol B prizes in one trip.'
  },
  {
    id: 'plane-of-fear-armor',
    name: 'Plane of Fear Class Armor',
    slot: 'chest',
    notable: 'The first true raid armor sets — a class-specific suit assembled from Fear’s drops, the milestone gear of the classic endgame.',
    levelMin: 46,
    tier: 'raid',
    zoneId: 'plane-of-fear',
    source: 'Class-specific armor quest pieces drop throughout the Plane of Fear',
    farm: 'A full raid breaks in through the Feerrott portal and controls the golems and dracoliche. Sort loot by class and expect several successful break-ins to complete a set.'
  },
  {
    id: 'plane-of-hate-armor',
    name: 'Plane of Hate Class Armor',
    slot: 'chest',
    notable: 'Hate’s class armor and caster robes (the Robe of the Ishva and its kin) — the second pillar of classic raid gearing alongside Fear.',
    levelMin: 46,
    tier: 'raid',
    zoneId: 'plane-of-hate',
    source: 'Class armor pieces and robes drop across the Plane of Hate',
    farm: 'Teleport in with a full raid and grind Maestro’s minions toward Innoruuk. Like Fear, it’s a set assembled over multiple raids — split loot by class from the start.'
  },

  // ── Rulers of Kunark: leveling (rough level 10-40) ────────
  {
    id: 'iksar-berserker-club',
    name: 'Iksar Berserker Club',
    slot: 'weapon',
    notable: 'A 9 dmg / 18 delay 1H Blunt with STR +4, WIS +4 and 35% haste, plus a Fleeting Fury proc from level 10. Haste that size on a weapon a level-14 named drops is absurd value for any melee or priest.',
    levelMin: 10,
    tier: 'starter',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'druid', 'monk', 'bard', 'rogue', 'shaman'],
    zoneId: 'kurns-tower',
    monsterId: 'undead-jester',
    source: 'Drops from an undead jester in the basement of Kurn’s Tower (also a skeletal caretaker in Karnor’s Castle).',
    farm: 'Camp the jester’s basement placeholders. Do not kill the thick boned skeleton placeholder unless you want the burynai hostile.'
  },
  {
    id: 'carrion-beetle-leggings',
    name: 'Carrion Beetle Leggings',
    slot: 'legs',
    notable: 'AC 7 with AGI +5 and disease and poison resist +5 each — a real leg slot for a new Iksar, off a level-12 named.',
    levelMin: 10,
    tier: 'starter',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'druid', 'monk', 'bard', 'rogue', 'shaman'],
    zoneId: 'field-of-bone',
    monsterId: 'carrion-queen',
    source: 'Drops from the Carrion Queen in the Field of Bone.',
    farm: 'Kill the beetle hatchlings at the bottom of the hill below Cabilis until the queen spawns; she wanders, so look along her path.'
  },
  {
    id: 'shrunken-goblin-skull-earring',
    name: 'Shrunken Goblin Skull Earring',
    slot: 'ears',
    notable: 'AC 3 and a must-equip Grim Aura clicky from level 15, wearable by every class — a self-buff earring that lasts a whole career of alts.',
    levelMin: 15,
    tier: 'starter',
    zoneId: 'warsliks-woods',
    monsterId: 'grachnist',
    source: 'Drops from Grachnist the Destroyer in Warsliks Woods.',
    farm: 'Grachnist replaces ordinary goblins anywhere in the zone; clearing the goblin fort is the most reliable way to raise him. He takes a lot of killing for a level-32.'
  },
  {
    id: 'targishins-bone-mask',
    name: 'Targishin’s Bone Mask',
    slot: 'face',
    notable: 'AC 12 on the face slot for every class — more armor than most chest pieces at this level.',
    levelMin: 30,
    tier: 'mid',
    zoneId: 'field-of-bone',
    monsterId: 'targishin',
    source: 'Rare drop from Targishin in the Field of Bone.',
    farm: 'Targishin is a guaranteed 22-minute spawn with no placeholder. The mask is rare (one wiki report took 32 kills), so bring something to do between spawns.'
  },
  {
    id: 'sarnak-headguard',
    name: 'Sarnak Headguard',
    slot: 'head',
    notable: 'AC 15 with HP +11 and magic resist +10 for warriors, clerics, paladins, shadow knights and bards.',
    levelMin: 35,
    tier: 'mid',
    classes: ['warrior', 'cleric', 'paladin', 'shadow-knight', 'bard'],
    zoneId: 'dalnir',
    monsterId: 'the-kly',
    source: 'Drops from The Kly in the Crypt of Dalnir.',
    farm: 'The Kly is a very rare spawn on the crypt’s third floor and hits far above his level. Bring a full group, and keep him off melee if you can.'
  },
  {
    id: 'staff-of-the-dreaded-gaze',
    name: 'Staff of the Dreaded Gaze',
    slot: 'weapon',
    notable: 'A necromancer staff with INT +6, mana +40 and a must-equip Invoke Fear clicky from level 40.',
    levelMin: 35,
    tier: 'mid',
    classes: ['necromancer'],
    zoneId: 'kaesora',
    monsterId: 'xalgoz',
    source: 'Drops from Xalgoz in Kaesora.',
    farm: 'Xalgoz runs on a 30-minute timer, longer than the zone’s 18-minute reset, and shares his room with three other spawns. Clear the room, then hold it.'
  },
  {
    id: 'kunzar-cloak',
    name: 'Kunzar Cloak',
    slot: 'back',
    notable: 'AC 7 with WIS, INT and STA +2, fire resist +10 and ATK +15, for every class.',
    levelMin: 35,
    tier: 'mid',
    zoneId: 'kaesora',
    source: 'Drops from a spectral librarian in Kaesora and from the Caller of Sathir in Karnor’s Castle.',
    farm: 'The Kaesora librarians are the lower-level route; Karnor’s Castle courtyards drop it as a bonus off the Caller of Sathir.'
  },

  // ── Rulers of Kunark: endgame groups (rough level 40-55) ──
  {
    id: 'fungus-great-staff',
    name: 'Fungus Covered Great Staff',
    slot: 'weapon',
    notable: 'A 2H Blunt (18/35) with WIS and INT +8 and an instant Fungal Regrowth clicky that works from any slot, usable by every class. A druid/shaman-only “Fungi Covered” copy drops too, whose clicky needs equipping at level 35.',
    levelMin: 45,
    tier: 'endgame',
    zoneId: 'old-sebilis',
    monsterId: 'myconid-spore-king',
    source: 'Drops from the Myconid Spore King in Old Sebilis (the wiki confirms the all-class version dropping on 2026-12-12).',
    farm: 'Same camp as the Fungi Tunic. The Spore King respawns in about 22 minutes and is heavily contested.'
  },
  {
    id: 'fungi-tunic',
    name: 'Fungus Covered Scale Tunic',
    slot: 'chest',
    notable: 'The legendary “Fungi Tunic”: AC 21 and a worn Fungal Regrowth (+15 HP/tick) that stacks with spell and racial regen, against DEX and AGI −10. The most sought-after non-raid chest piece.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'druid', 'monk', 'bard', 'rogue', 'shaman'],
    zoneId: 'old-sebilis',
    monsterId: 'myconid-spore-king',
    source: 'Drops from the Myconid Spore King in Old Sebilis (it is not a Lower Guk drop in Legends).',
    farm: 'Hold the Spore King camp with a strong group. Get the Trakanon Idol from Emperor Ganak first; it is the key into Sebilis.'
  },
  {
    id: 'robe-of-living-fungus',
    name: 'Robe of Living Fungus',
    slot: 'chest',
    notable: 'AC 10 with STA +12, WIS +8, DEX +4, HP regen +20 and fire resist +10 — the cleric, druid and monk answer to the Fungi Tunic.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['cleric', 'druid', 'monk'],
    zoneId: 'old-sebilis',
    monsterId: 'myconid-spore-king',
    source: 'Drops from the Myconid Spore King in Old Sebilis.',
    farm: 'A third reason to hold the Spore King. Settle roll rules before the first kill.'
  },
  {
    id: 'deepwater-helm',
    name: 'Deepwater Helm',
    slot: 'head',
    notable: 'A paladin helm (AC 21) with a must-equip Daring clicky from level 45 — part of the Deepwater armor set.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['paladin'],
    zoneId: 'old-sebilis',
    monsterId: 'crypt-caretaker',
    source: 'Drops from the Crypt Caretaker in Old Sebilis.',
    farm: 'The caretaker has two spawn points in the crypt and about a 20-minute respawn. He summons and sees invisible, so pull him rather than sneaking past.'
  },
  {
    id: 'lamentation',
    name: 'Lamentation',
    slot: 'weapon',
    notable: 'A very fast 1H Slashing weapon (10 dmg / 19 delay) with STR +6, STA +6 and HP +100 — a benchmark one-hander for warriors, rangers and shadow knights.',
    levelMin: 45,
    tier: 'endgame',
    classes: ['warrior', 'ranger', 'shadow-knight'],
    zoneId: 'old-sebilis',
    monsterId: 'sebilite-guardian',
    source: 'Drops from the Sebilite Guardian in Old Sebilis.',
    farm: 'The guardian holds the pyramid above the crypt entrance on a 27-minute respawn; clear its sebilite golem placeholder each cycle.'
  },
  {
    id: 'larrikans-mask',
    name: 'Larrikan’s Mask',
    slot: 'face',
    notable: 'AC 6 and ten charges of Superior Camouflage (invisibility) from level 45, for every class. It recharges, so melee and healers get invis without a bag of potions.',
    levelMin: 45,
    tier: 'endgame',
    zoneId: 'old-sebilis',
    monsterId: 'sebilite-guardian',
    source: 'Drops from the Sebilite Guardian in Old Sebilis.',
    farm: 'Shares the Lamentation camp — hold the guardian and both drops come to you.'
  },
  {
    id: 'tree-weave',
    name: 'Tree Weave',
    slot: 'chest',
    notable: 'AC 25 with STR +10 for most melee and priest classes — a strong chest for anyone without raid armor.',
    levelMin: 40,
    tier: 'endgame',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'druid', 'monk', 'bard', 'rogue', 'shaman'],
    zoneId: 'dreadlands',
    monsterId: 'mountain-giant-patriarch',
    source: 'Drops from a mountain giant patriarch in the Dreadlands, and from forest giant ancients and Gorgul Paclock in Burning Wood.',
    farm: 'The patriarch is a rare spawn among the north-side giants. Burning Wood’s giant fort is the alternative.'
  },
  {
    id: 'throneblade-of-the-ykesha',
    name: 'Throneblade of the Ykesha',
    slot: 'weapon',
    notable: 'A 2H Slashing sword (33 / 51) with STR and INT +6 and the Ykesha proc from level 46 — a big-hitting two-hander for warriors, paladins, rangers, shadow knights and berserkers.',
    levelMin: 46,
    tier: 'endgame',
    classes: ['warrior', 'paladin', 'ranger', 'shadow-knight', 'berserker'],
    zoneId: 'city-of-mist',
    monsterId: 'lord-ghiosk',
    source: 'Drops from Lord Ghiosk in the City of Mist, and from a Chokidai Fleshripper in Chardok.',
    farm: 'Lord Ghiosk only rises in place of a black reaver’s corpse, so clear reavers and watch for him. He resists slows.'
  },
  {
    id: 'helm-of-rile',
    name: 'Helm of Rile',
    slot: 'head',
    notable: 'AC 9 with STR +9, AGI +5 and magic resist +7, for every class.',
    levelMin: 45,
    tier: 'endgame',
    zoneId: 'karnors-castle',
    source: 'Common drop from the Construct of Sathir in Karnor’s Castle’s “hand room”.',
    farm: 'The construct shares the hand room with Hangnail and a cursed hand, so one clear of the room checks several tables.'
  },
  {
    id: 'signet-ring-of-lord-everling',
    name: 'Signet Ring of Lord Everling',
    slot: 'fingers',
    notable: 'AC 10 with STR and INT +7, DEX +5, HP and mana +15 and magic resist +5, for shadow knights and the four INT casters.',
    levelMin: 50,
    tier: 'endgame',
    classes: ['shadow-knight', 'necromancer', 'wizard', 'magician', 'enchanter'],
    zoneId: 'nektropos-castle',
    monsterId: 'lord-rikantus-everling',
    source: 'Drops from Lord Rikantus Everling in Nektropos Castle.',
    farm: 'Finish Hate, Betrayal, and Trust to open the castle, then work down to Lord Rikantus. Root him and push him through his golem and zombie phases one at a time.'
  },
  {
    id: 'unstoppable-girdle',
    name: 'Unstoppable Girdle',
    slot: 'waist',
    notable: 'AC 15 with STR +25, HP +35 and endurance +45 — a heavy melee belt for berserkers and warriors.',
    levelMin: 50,
    tier: 'endgame',
    classes: ['berserker', 'warrior'],
    zoneId: 'nektropos-castle',
    monsterId: 'the-juggernaught',
    source: 'Drops from The Juggernaught in Nektropos Castle.',
    farm: 'The Juggernaught also drops the Nektropos Basement Key, so you will be killing him on the way to Lord Rikantus anyway.'
  },

  // ── Rulers of Kunark: raids (level 55) ───────────────────
  {
    id: 'necklace-of-superiority',
    name: 'Necklace of Superiority',
    slot: 'neck',
    notable: 'AC 5 with +5 to every stat, HP and mana +10 and +5 to every resist, for every class.',
    levelMin: 55,
    tier: 'raid',
    zoneId: 'karnors-castle',
    monsterId: 'drusella-sathir',
    source: 'Drops from Drusella Sathir, the final boss of the Karnor’s Castle raid.',
    farm: 'Clear the Karnor’s raid instance from its voidling; Drusella is the last of its bosses and also drops the Blackened Crystal Heart for the Veeshan’s Peak key.'
  },
  {
    id: 'kunark-class-armor',
    name: 'Kunark Class Armor',
    slot: 'chest',
    notable: 'Each class’s Kunark armor set (Blood Ember, Cobalt, Deepwater, Jaundiced Bone, Tolan’s Darkwood, Mrylokar’s, Singing Steel, Donal’s, Elder Spiritist’s) — the chest is the flagship piece, e.g. Blood Ember Breastplate at AC 40.',
    levelMin: 50,
    tier: 'raid',
    zoneId: 'old-sebilis',
    monsterId: 'trakanon',
    source: 'Breastplates drop from Trakanon; leggings from Venril Sathir in Veeshan’s Peak; boots and gauntlets from Karnor’s Castle named and drolvarg.',
    farm: 'A set assembled across three raids and the Karnor’s named. Sort by class before the first kill.'
  },
  {
    id: 'cloak-of-piety',
    name: 'Cloak of Piety',
    slot: 'back',
    notable: '+34% haste on a cloak, plus AC 12, STR, WIS and INT +12 and fire and magic resist +10 — NO TRADE, wearable by any class.',
    levelMin: 55,
    tier: 'raid',
    zoneId: 'old-sebilis',
    monsterId: 'trakanon',
    source: 'Drops from Trakanon in Old Sebilis.',
    farm: 'Trakanon’s raid sits past the mushroom maze and the sebilite juggernauts. Kill him fast — his AE poison DoT wins long fights.'
  },
  {
    id: 'mana-robe',
    name: 'Mana Robe',
    slot: 'chest',
    notable: 'AC 14, INT +8 and mana +500, with a must-equip Mana Conversion clicky at level 50 — the INT casters’ trophy robe.',
    levelMin: 55,
    tier: 'raid',
    classes: ['necromancer', 'wizard', 'magician', 'enchanter'],
    zoneId: 'old-sebilis',
    monsterId: 'trakanon',
    source: 'Drops from Trakanon in Old Sebilis.',
    farm: 'Same kill as the Cloak of Piety.'
  },
  {
    id: 'dragon-hero-bracer',
    name: 'Dragon Hero Bracer',
    slot: 'wrist',
    notable: 'AC 11 with STR +10, AGI +5, magic resist +10 and disease and poison +5 — a melee wrist every Kunark dragon can drop.',
    levelMin: 55,
    tier: 'raid',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'monk', 'bard', 'rogue', 'shaman', 'beastlord', 'berserker'],
    zoneId: 'skyfire-mountains',
    monsterId: 'talendor',
    source: 'Drops from Talendor, Gorenaire and Severilous in Skyfire, and Faydedar in Timorous Deep.',
    farm: 'Four dragons share it, so it falls steadily once a guild runs the Skyfire ring of fire.'
  },
  {
    id: 'shield-of-the-red-dragon',
    name: 'Shield of the Red Dragon',
    slot: 'shield',
    notable: 'AC 25 with STR and CHA +10 and fire resist +40 (other resists +5), against AGI −5. Each Kunark dragon drops its own colored shield; the red is the fire-resist one.',
    levelMin: 55,
    tier: 'raid',
    classes: ['warrior', 'cleric', 'paladin', 'ranger', 'shadow-knight', 'druid', 'bard', 'rogue', 'shaman'],
    zoneId: 'skyfire-mountains',
    monsterId: 'talendor',
    source: 'Drops from Talendor in Skyfire Mountains.',
    farm: 'Talendor is the wiki’s pick for the easiest of the Skyfire three. Bring fear protection.'
  },
  {
    id: 'incarnadine-breastplate',
    name: 'Incarnadine Breastplate',
    slot: 'chest',
    notable: 'AC 35 with STR and DEX +15, INT +5 and HP +25, and a Gather Shadows clicky at level 50 — warrior and shadow knight plate.',
    levelMin: 55,
    tier: 'raid',
    classes: ['warrior', 'shadow-knight'],
    zoneId: 'chardok',
    monsterId: 'overking-bathezid',
    source: 'Drops from Overking Bathezid in the Chardok raid.',
    farm: 'Part of the Incarnadine set spread across the Chardok royals; the prince, overking and queen each drop pieces.'
  },
  {
    id: 'ring-of-unholy-conquest',
    name: 'Ring of Unholy Conquest',
    slot: 'fingers',
    notable: 'AC 15 with STR and STA +10 and INT +7 on a NO TRADE ring, for every class.',
    levelMin: 55,
    tier: 'raid',
    zoneId: 'veeshans-peak',
    monsterId: 'venril-sathir',
    source: 'From Venril Sathir’s loot chest in the Veeshan’s Peak raid.',
    farm: 'You need the Defiled Key to the Peak first (Sebilis and Veeshan’s Peak key quest). Venril leaves at about 50% health and drops a chest at his spawn.'
  },
  {
    id: 'shroud-of-veeshan',
    name: 'Shroud of Veeshan',
    slot: 'back',
    notable: 'AC 15 with STR, DEX, STA, AGI and CHA +8, WIS and INT +12, HP +55 and mana +110 on a NO TRADE cloak for every class.',
    levelMin: 55,
    tier: 'raid',
    zoneId: 'veeshans-peak',
    monsterId: 'phara-dar',
    source: 'Drops from Phara Dar in Veeshan’s Peak.',
    farm: 'Kill her three lava drakes before engaging, and stack magic resist for her breath.'
  }
];

/** notable gear grouped by the zone it drops in (for the zone page) */
export const GEAR_BY_ZONE: Record<string, GearItem[]> = GEAR.reduce((acc, g) => {
  (acc[g.zoneId] ??= []).push(g);
  return acc;
}, {} as Record<string, GearItem[]>);

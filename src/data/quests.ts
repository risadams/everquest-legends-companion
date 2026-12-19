import type { Quest } from './types';
import { MAX_LEVEL } from './meta';

// Curated classic-era quests. Names and details follow classic EverQuest,
// which EQL recreates — expect small differences as the game patches.

export const QUESTS: Quest[] = [
  // ── Repeatable leveling turn-ins ──────────────────────────
  {
    id: 'crushbone-belts',
    name: 'Crushbone Belts',
    type: 'turn-in',
    startZoneId: 'kaladim',
    giver: 'Storm Guard soldiers, Kaladim',
    levelMin: 5,
    levelMax: 16,
    forAlignments: ['good', 'neutral'],
    forClasses: [],
    summary:
      'Collect belts from Crushbone orcs and turn them in to the dwarven Storm Guard in Kaladim in stacks. The definitive Faydwer leveling loop: hunt Crushbone, bank in Kaladim, repeat.',
    reward: 'Superb experience through the mid-teens, coin, and Storm Guard faction',
    repeatable: true
  },
  {
    id: 'crushbone-pads',
    name: 'Crushbone Shoulderpads',
    type: 'turn-in',
    startZoneId: 'kelethin',
    giver: 'Faydark’s Champions, Kelethin',
    levelMin: 5,
    levelMax: 16,
    forAlignments: ['good', 'neutral'],
    forClasses: [],
    summary:
      'Orc legionnaires and centurions in Crushbone drop shoulderpads; the rangers of Kelethin pay for every set. Runs alongside the belt loop if you hunt deeper in the keep.',
    reward: 'Experience, coin, and Kelethin faction',
    repeatable: true
  },
  {
    id: 'gnoll-fangs',
    name: 'Gnoll Fangs',
    type: 'turn-in',
    startZoneId: 'qeynos',
    giver: 'Captain Tillin, Qeynos militia',
    levelMin: 3,
    levelMax: 12,
    forAlignments: ['good', 'neutral'],
    forClasses: [],
    summary:
      'Blackburrow gnolls drop fangs; the Qeynos militia wants proof of every kill. The classic western leveling loop — Qeynos Hills and Blackburrow feed it endlessly.',
    reward: 'Experience, coin, and Qeynos faction',
    repeatable: true
  },
  {
    id: 'bone-chips',
    name: 'Bone Chips for Kaladim',
    type: 'turn-in',
    startZoneId: 'kaladim',
    giver: 'The clerics of Kaladim',
    levelMin: 1,
    levelMax: 15,
    forAlignments: ['good', 'neutral'],
    forClasses: [],
    summary:
      'Every skeleton in Norrath drops bone chips, and the dwarven clergy buys them four at a time. Save every chip from level 1 — they convert directly into experience.',
    reward: 'Experience and dwarven faction',
    repeatable: true
  },
  {
    id: 'deathfist-belts',
    name: 'Deathfist Slashed Belts',
    type: 'turn-in',
    startZoneId: 'freeport',
    giver: 'The Freeport Militia',
    levelMin: 3,
    levelMax: 12,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Deathfist orcs in East Commonlands and North Ro carry slashed belts; the corrupt Freeport Militia pays for them no questions asked. One of the few turn-ins evil races can use freely.',
    reward: 'Experience, coin, and Freeport Militia faction',
    repeatable: true
  },
  {
    id: 'lightstones',
    name: 'Lightstones for the Gypsies',
    type: 'turn-in',
    startZoneId: 'north-ro',
    giver: 'The gypsy camp, North Ro dunes',
    levelMin: 5,
    levelMax: 15,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Wisps across the Commonlands and Karanas drop lightstones. The desert gypsies trade for every one — greater lightstones fetch a premium. Neutral to everyone, even trolls.',
    reward: 'Experience, coin, and useful trinkets',
    repeatable: true
  },
  {
    id: 'highpass-scalps',
    name: 'Gnoll Scalps for Highpass',
    type: 'turn-in',
    startZoneId: 'highpass',
    giver: 'The guards of Highpass Hold',
    levelMin: 12,
    levelMax: 20,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'The gnolls infesting the pass have a bounty on their heads. Hunt the caves below the hold and cash in scalps between pulls.',
    reward: 'Experience, coin, and Highpass faction (useful for everyone)',
    repeatable: true
  },
  // ── Iconic items & quest lines ────────────────────────────
  {
    id: 'journeymans-boots',
    name: 'Journeyman’s Boots',
    type: 'item',
    startZoneId: 'najena',
    giver: 'Drelzna (drop) / Hasten Bootstrutter, Rathe Mountains (quest)',
    levelMin: 18,
    levelMax: 30,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Permanent run speed on clickable boots — the single biggest quality-of-life item of the era. Drelzna in Najena’s crypt drops them; Hasten Bootstrutter’s quest line in the Rathe Mountains (built around the Ancient Cyclops’ golden idol from South Ro) is the other road.',
    reward: 'Journeyman’s Boots — clickable run speed, forever',
    repeatable: false
  },
  {
    id: 'soulfire',
    name: 'SoulFire',
    type: 'class',
    startZoneId: 'freeport',
    giver: 'The Priests of Marr, Freeport',
    levelMin: 20,
    levelMax: 40,
    forAlignments: ['good', 'neutral'],
    forClasses: ['paladin'],
    summary:
      'The great Freeport paladin quest line: prove your devotion to Mithaniel Marr, uncover the corruption of Sir Lucan D’Lere, and face what the city’s guard has become. A story quest as famous as its sword.',
    reward: 'SoulFire — the classic paladin blade (clickable heals)',
    repeatable: false
  },
  {
    id: 'ghoulbane',
    name: 'Ghoulbane',
    type: 'class',
    startZoneId: 'lower-guk',
    giver: 'The Ghoul Lord (drop)',
    levelMin: 35,
    levelMax: 50,
    forAlignments: ['good', 'neutral'],
    forClasses: ['paladin'],
    summary:
      'The undead-slaying blade of legend, carried by the Ghoul Lord in Lower Guk’s dead side. Assemble a group that can hold the camp and the sword is yours.',
    reward: 'Ghoulbane — massive bonus damage against the undead',
    repeatable: false
  },
  {
    id: 'stein-of-moggok',
    name: 'The Stein of Moggok',
    type: 'item',
    startZoneId: 'oggok',
    giver: 'The ogres of Oggok',
    levelMin: 15,
    levelMax: 30,
    forAlignments: ['evil', 'neutral'],
    forClasses: ['enchanter', 'magician', 'necromancer', 'wizard', 'shaman'],
    summary:
      'An errand chain that starts in the ogre city and winds across Antonica, ending in one of the era’s best caster off-hand items. One of the few famous quests that favors evil-aligned characters.',
    reward: 'Stein of Moggok — top-tier intelligence off-hand',
    repeatable: false
  },
  {
    id: 'robe-of-oracle',
    name: 'Robe of the Oracle',
    type: 'item',
    startZoneId: 'ocean-of-tears',
    giver: 'The Oracle of K`Arnon (drop)',
    levelMin: 25,
    levelMax: 40,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['enchanter', 'magician', 'necromancer', 'wizard'],
    summary:
      'A lone seer on an Ocean of Tears island wears the most coveted caster robe of the mid-game. Take the boat, take a friend, take his robe.',
    reward: 'Robe of the Oracle — iconic INT caster robe',
    repeatable: false
  },
  {
    id: 'fbss',
    name: 'Flowing Black Silk Sash',
    type: 'item',
    startZoneId: 'lower-guk',
    giver: 'The Frenzied Ghoul (drop)',
    levelMin: 40,
    levelMax: 50,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['warrior', 'monk', 'rogue', 'berserker', 'ranger', 'bard', 'beastlord'],
    summary:
      'The haste belt every melee dreams about, held by the Frenzied Ghoul in Lower Guk. Expect competition for the camp — it defined “contested spawn” for a generation.',
    reward: 'FBSS — attack speed haste, the melee chase item of the era',
    repeatable: false
  },
  {
    id: 'guise',
    name: 'Guise of the Deceiver',
    type: 'item',
    startZoneId: 'lower-guk',
    giver: 'A ghoul assassin (drop)',
    levelMin: 35,
    levelMax: 50,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'A mask that cloaks the wearer in a dark elf illusion — equal parts useful (faction tricks) and legendary (bragging rights). Drops from the ghoul assassin in Lower Guk.',
    reward: 'Guise of the Deceiver — clickable dark elf illusion',
    repeatable: false
  },
  {
    id: 'pegasus-cloak',
    name: 'Pegasus Feather Cloak',
    type: 'item',
    startZoneId: 'south-karana',
    giver: 'Quillmane (drop)',
    levelMin: 28,
    levelMax: 45,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Quillmane, the rare pegasus of South Karana, drops the game’s signature levitation cloak. Bring tracking or bring patience — mostly patience.',
    reward: 'Pegasus Feather Cloak — clickable levitation',
    repeatable: false
  },
  {
    id: 'efreeti-boots',
    name: 'Golden Efreeti Boots',
    type: 'item',
    startZoneId: 'nagafens-lair',
    giver: 'Efreeti Lord Djarn (drop)',
    levelMin: 44,
    levelMax: 50,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['monk', 'warrior', 'rogue', 'berserker', 'beastlord'],
    summary:
      'The efreeti chamber in Nagafen’s Lair holds the endgame melee boot camp. A disciplined group can hold it for hours; monks in particular treat these as a pilgrimage.',
    reward: 'Golden Efreeti Boots — elite AC and stats',
    repeatable: false
  },
  {
    id: 'dwarven-work-boots',
    name: 'Dwarven Work Boots',
    type: 'item',
    startZoneId: 'unrest',
    giver: 'Garanel Rucksif (drop)',
    levelMin: 20,
    levelMax: 32,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'The mad dwarf ghost of the Estate of Unrest walks the halls in boots worth killing him for. A natural bonus while you level through the house.',
    reward: 'Dwarven Work Boots — excellent mid-game footwear',
    repeatable: false
  },
  {
    id: 'dragoon-dirk',
    name: 'Dragoon Dirk',
    type: 'item',
    startZoneId: 'crushbone',
    giver: 'Ambassador DVinn (drop)',
    levelMin: 8,
    levelMax: 18,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['rogue', 'warrior', 'ranger', 'bard', 'shadow-knight'],
    summary:
      'The dark elf ambassador in Crushbone carries the best low-level piercer on Faydwer. Camp the castle until he shows.',
    reward: 'Dragoon Dirk — outstanding early piercing weapon',
    repeatable: false
  },
  {
    id: 'guild-armor',
    name: 'Hometown Guild Armor',
    type: 'class',
    startZoneId: 'qeynos',
    giver: 'Your class guildmaster (every starting city)',
    levelMin: 5,
    levelMax: 20,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Every class guild in every starting city runs an armor quest series — collect materials from your region’s hunting grounds and forge your first real set. Ask your guildmaster and check the combine recipes before you sell anything odd-looking.',
    reward: 'A full set of class-appropriate armor with stats',
    repeatable: false
  },

  // ── New Sebilisian Expedition (Legends-original, live at launch) ──
  {
    id: 'what-happened-here',
    name: 'What Happened Here?',
    type: 'class',
    startZoneId: 'new-sebilis-expedition',
    giver: 'Your class guildmaster, New Sebilisian Expedition',
    levelMin: 1,
    levelMax: 15,
    forAlignments: ['evil'],
    forClasses: [],
    summary:
      'The Expedition’s own origin story, and the first thing an Iksar should run. Question Orator Zikorisy, recover three ancient scrolls from around the ruins, hear out Defector Jabitzu on the sand-golem experiments that failed here, then put down the Abomination of Ro and the three spirits bound to it — Spirit of Dessication, the Flaming Wraith, and a Vitrified Skeleton — before reporting back.',
    reward: 'New Sebilisian Bindings and 250 New Sebilisian Expedition faction',
    repeatable: false
  },
  {
    id: 'supplies-for-the-expedition',
    name: 'Supplies for the New Sebilisian Expedition',
    type: 'turn-in',
    startZoneId: 'new-sebilis-expedition',
    giver: 'Crusader Iktra',
    levelMin: 1,
    levelMax: 15,
    forAlignments: ['evil'],
    forClasses: [],
    summary:
      'Crusader Iktra takes supply runs off anyone willing to make them. The reliable way to raise standing with the Expedition if you soured it, and worth doing early either way.',
    reward: 'New Sebilisian Expedition faction',
    repeatable: true
  },

  // ── Lake Nerius (Legends-original, Nektropos Castle update) ──
  {
    id: 'half-dark-elf-unlock',
    name: 'Half Dark Elf Unlock (Something Fishy → Unfortunate News)',
    type: 'class',
    startZoneId: 'lake-nerius',
    giver: 'Nikko Canti, by the fishing hut in the northwest corner of Lake Nerius',
    levelMin: 10,
    levelMax: 20,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Five quests in a row, all for any class. Something Fishy: Nikko lends you a pole and bait; catch three Fresh Fish, kill two large piranhas in the river south of the lake, then kill a ghost gill for Defiled Fish Scales. Alchemical Solution (level 10+): take the scales to the alchemist Dorian G`Wyn, bring him Putrid Bile from a fire drake and Imp Blood from a fire imp in Lavastorm, recover his Dusty Scroll Case from the West Freeport wall (-119, 35), collect an Encoded Missive from Ty`Klerr in Neriak’s Foreign Quarter, and fish up Fetid Lake Muck. What’s Going On Here?: question six Lake Nerius locals (Yelayna, Konro Strongfoot, Blergagh, Neuven F`Lok, The Great Zultor, Nikko). Call for Aid: Dorian reveals he is a Half Dark Elf and hands you three pleas for Sir Mollin in North Freeport, Pishtian F`Lok at the Neriak Commons bank, and Lord Lyfyx of Burwood in the Temple of Solusek Ro. Unfortunate News: bring the three refusals back to Dorian. The quest givers want Indifferent faction or better, and two stops are inside Neriak, so good races should plan for invisibility or faction work first.',
    reward:
      'The Half Dark Elf race (achievement "Race Unlock - Half Dark Elves"), experience at each step, and +435 Nerius Trade Association faction over the chain',
    repeatable: false
  },

  // ── Rulers of Kunark: class epic quests ───────────────────
  // Every class's Epic 1.0 arrived with Rulers of Kunark (2026-12-08); EQL fixed the worst
  // bottlenecks and made the epic weapons upgradeable. Start NPC/zone and recommended level
  // follow each EQL Wiki "<Class> Epic Quest" page; the summaries name stages, not every step.
  {
    id: 'epic-bard',
    name: 'Bard Epic: Singing Short Sword',
    type: 'class',
    startZoneId: 'dreadlands',
    giver: 'Baldric Slezaf (final turn-in); the first steps start with Konia Swiftfoot in West Karana',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['bard'],
    summary:
      'Collect the pages of Maestro’s Symphony — a torch relay across Antonica for Konia Swiftfoot, and a mechanical-doll errand for Baenar Swiftsong in South Karana — then build a Mystical Lute from its head, body and Undead Dragongut Strings (from a bard-triggered Trakanon) and finish with Baldric Slezaf in the Dreadlands.',
    reward: 'Singing Short Sword',
    repeatable: false
  },
  {
    id: 'epic-beastlord',
    name: 'Beastlord Epic: Claws of the Savage Spirit',
    type: 'class',
    startZoneId: 'field-of-bone',
    giver: 'Elder Animist Dumu, on the small island north of the Field of Bone',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['beastlord'],
    summary:
      'Ask Dumu “what beast” and trade him an Ancient War Commendation from Karnor’s Castle for the Khati Sha seal. Then six spirit encounters (Emerald Jungle, Permafrost, the Feerrott, Lesser Faydark, Stonebrunt, Swamp of No Hope), a Timorous Deep encounter, armory components from Trakanon’s Teeth, Sebilis and the City of Mist, and a final Draz Nurakk fight in Kaesora.',
    reward: 'Claws of the Savage Spirit (a pair)',
    repeatable: false
  },
  {
    id: 'epic-berserker',
    name: 'Berserker Epic: Kerasian Axe of Ire',
    type: 'class',
    startZoneId: 'lake-of-ill-omen',
    giver: 'Keras McArik',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['berserker'],
    summary:
      'Hail Keras McArik and say “great stride” for the Throwing Axe of the Spirit. The trials begin with the Trial of Blood — keep Lingering Axefall alive while you kill the Impervious Bloodbeast — and range through Dagnor’s Cauldron, the Plane of Fear, Stonebrunt, the Emerald Jungle, the Field of Bone, Toxxulia and Warsliks Woods.',
    reward: 'Kerasian Axe of Ire',
    repeatable: false
  },
  {
    id: 'epic-cleric',
    name: 'Cleric Epic: Water Sprinkler of Nem Ankh',
    type: 'class',
    startZoneId: 'lake-rathetear',
    giver: 'Shmendrik Lavawalker',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['cleric'],
    summary:
      'Starts with the Orb of Frozen Water: Lord Bergurgle’s crown to Shmendrik Lavawalker. Later steps run through Natasha Whitewater and Omat in Timorous Deep (in EQL Natasha is always up there, but turn-in order still matters), the Sceptre of Ixiblat Fer from Burning Wood, and the Singed Scroll from Overking Bathezid in Chardok.',
    reward: 'Water Sprinkler of Nem Ankh',
    repeatable: false
  },
  {
    id: 'epic-druid',
    name: 'Druid Epic: Nature Walkers Scimitar',
    type: 'class',
    startZoneId: 'burning-wood',
    giver: 'Telin Darkforest',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['druid'],
    summary:
      'Tell Telin Darkforest “I will take action”, then carry tokens through Faelin Bloodbriar (Greater Faydark), Giz X`Tin (Kithicor) and Althele’s druids in East Karana — the last turn-in spawns dark elf ambushers. Then the Hardened Mixture, the Runed Bowl, the stones and the Cleansed Spirits of Antonica, Faydwer and Kunark; triggered Venril Sathir and Faydedar spawns supply quest drops.',
    reward: 'Nature Walkers Scimitar',
    repeatable: false
  },
  {
    id: 'epic-enchanter',
    name: 'Enchanter Epic: Staff of the Serpent',
    type: 'class',
    startZoneId: 'erudin',
    giver: 'Stofo Olan',
    levelMin: 50,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['enchanter'],
    summary:
      'Hail Stofo Olan at level 50 and build Jeb’s Seal (Ink of the Dark, a Mechanical Pen, White Paper). Then four enchanter masters set the Tests of Illusion, Enlightenment, Charm and the Phantasm for the four staff pieces; The Tangrin’s Sands of the Mystics, Impaler Tzilug’s Enchanted Emerald and Prince Selrach Di`zok all feature.',
    reward: 'Staff of the Serpent',
    repeatable: false
  },
  {
    id: 'epic-magician',
    name: 'Magician Epic: Orb of Mastery',
    type: 'class',
    startZoneId: 'lake-rathetear',
    giver: 'Rykas (optional start), then Jahsohn Ak`sot in West Commonlands',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['magician'],
    summary:
      'Recover the torn pages of Magi`Kot (Kithicor, Unrest, Lower Guk) for Jahsohn Ak`sot, gather the four Powers of the Elements (Mistmoore, Solusek’s Eye, Kaesora, Lesser Faydark) for Walnan in Butcherblock, then the Words of Mastery and the Elements of Fire, Earth, Water and Wind for the orb.',
    reward: 'Orb of Mastery',
    repeatable: false
  },
  {
    id: 'epic-monk',
    name: 'Monk Epic: Celestial Fists',
    type: 'class',
    startZoneId: 'erudin',
    giver: 'Tomekeeper Danl',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['monk'],
    summary:
      'Needs the Robe of the Lost Circle first (a drop from Brother Zephyl or Brother Qwinn, or a tailoring sub-quest). The trials then run through Eejag, Gwan, Trunt in the Mines of Nurga and Deep, and end with Vorash and Xenevorash at the Lake of Ill Omen.',
    reward: 'Celestial Fists',
    repeatable: false
  },
  {
    id: 'epic-necromancer',
    name: 'Necromancer Epic: Scythe of the Shadowed Soul',
    type: 'class',
    startZoneId: 'nektulos',
    giver: 'Venenzi Oberzendi',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['necromancer'],
    summary:
      'A chain of symbols: Sir Edwin Motte’s head to Kazen Fecae in Lake Rathetear (Apprentice), Najena’s Flowing Black Robe and Emkel Kabae (Serpent), Ssessthrass in the Swamp of No Hope and a Manisi Herb from Chardok’s herbalists (Testing), then the Symbol of Insanity and “Gzallk in a Box”.',
    reward: 'Scythe of the Shadowed Soul',
    repeatable: false
  },
  {
    id: 'epic-paladin',
    name: 'Paladin Epic: Fiery Defender',
    type: 'class',
    startZoneId: 'plane-of-fear',
    giver: 'Irak Altil',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['paladin'],
    summary:
      'The sequel to the Fiery Avenger — finish that quest (with SoulFire and Ghoulbane) first. Then cleanse tainted darksteel into a gleaming crested breastplate, sword and shield: the breastplate from a thought destroyer in the Plane of Hate plus Jark’s Pure Crystal from North Kaladim, turned in to Reklon Gnallen in Erudin; the sword starts with the Keeper of the Tombs in The Hole.',
    reward: 'Fiery Defender',
    repeatable: false
  },
  {
    id: 'epic-ranger',
    name: 'Ranger Epic: Swiftwind and Earthcaller',
    type: 'class',
    startZoneId: 'burning-wood',
    giver: 'Telin Darkforest',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['ranger'],
    summary:
      'Shares the druid’s opening: ask Telin Darkforest “what action” and run the Faelin Bloodbriar, Giz X`Tin and East Karana chain. Then make the Hardened Mixture and the Runecrested Bowl, forge Swiftwind, refine a mithril blade and finish Earthcaller; a triggered Venril Sathir supplies a quest drop.',
    reward: 'Swiftwind and Earthcaller',
    repeatable: false
  },
  {
    id: 'epic-rogue',
    name: 'Rogue Epic: Ragebringer',
    type: 'class',
    startZoneId: 'qeynos',
    giver: 'Malka Rale, Qeynos Aqueducts (appears at 10 PM game time)',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['rogue'],
    summary:
      'Tell Malka Rale “I can help” for Stanos’ Pouch. Pickpocket the parchment halves in North Kaladim and Neriak’s Third Gate, meet Stanos in Highpass Hold, then Eldreth in Lake Rathetear and Yendar Starpyre in Steamfont. The Jagged Diamond Dagger and the Cazic Quill sub-quest lead to Ragebringer.',
    reward: 'Ragebringer',
    repeatable: false
  },
  {
    id: 'epic-shadow-knight',
    name: 'Shadow Knight Epic: Innoruuk’s Curse',
    type: 'class',
    startZoneId: 'the-overthere',
    giver: 'Kurron Ni, Overthere outpost',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['shadow-knight'],
    summary:
      'Kurron Ni wants a Darkforge breastplate, greaves and helm plus 900 platinum for the Letter to Duriek. Then the Dusty Tome, the Corrupted Ghoulbane, the Dark Shroud and Lhranc’s Coin from the City of Mist. The wiki’s warning: make sure every NPC cons indifferent before you trade, or it eats the item.',
    reward: 'Innoruuk’s Curse',
    repeatable: false
  },
  {
    id: 'epic-shaman',
    name: 'Shaman Epic: Spear of Fate',
    type: 'class',
    startZoneId: 'field-of-bone',
    giver: 'A lesser spirit (appears after kills in the Field of Bone, Rathe Mountains, Ocean of Tears or Butcherblock)',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['shaman'],
    summary:
      'Answer the lesser spirit correctly (in EQL a wrong answer ends the talk and you need a new spirit), then Bondl Felligan in North Freeport and the Greater Spirits. Tests of Patience, Wisdom and Might follow, then the City of Mist reports, Lord Ghiosk’s three books, the Icon of the High Scale and High Scale Kirn.',
    reward: 'Spear of Fate',
    repeatable: false
  },
  {
    id: 'epic-warrior',
    name: 'Warrior Epic: Jagged Blade of War',
    type: 'class',
    startZoneId: 'freeport',
    giver: 'Kargek Redblade and Wenden Blackhammer, East Freeport',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['warrior'],
    summary:
      'Build a jeweled dragon-head hilt (from the bottom of Lake Rathetear) and a finely crafted one (Timorous Deep’s chessboard, a mountain giant patriarch’s monocle via Frontier Mountains, a Plane of Fear golem), then the red scabbard and the Ancient Blade from Queen Velazul Di`zok, and assemble the sword.',
    reward: 'Jagged Blade of War (or the Blade of Strategy and Blade of Tactics)',
    repeatable: false
  },
  {
    id: 'epic-wizard',
    name: 'Wizard Epic: Staff of the Four',
    type: 'class',
    startZoneId: 'temple-of-solusek-ro',
    giver: 'Solomen',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: ['wizard'],
    summary:
      'Solomen sends you to Camin and Arantir Karondor and Arantir’s Ring, then three staves: Sylen Tyrn’s Blue Crystal Staff, Demunir Scry’s Gnarled Staff and the gnome’s Staff of Gabstik. One turn-in is in Halas, so evil wizards need wolf form, harmony or a friend to pull the NPC.',
    reward: 'Staff of the Four',
    repeatable: false
  },

  // ── Rulers of Kunark: keys and iconic item quests ─────────
  {
    id: 'sebilis-vp-keys',
    name: 'Sebilis and Veeshan’s Peak Keys',
    type: 'item',
    startZoneId: 'trakanons-teeth',
    giver: 'Emperor Ganak',
    levelMin: 25,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Old Sebilis: bring Emperor Ganak the Medallions of the Kunzar and Nathsar (froglok foragers and hunters in Trakanon’s Teeth) for the Trakanon Idol. Veeshan’s Peak (level 50+): take the Head of Troveg and a Runic Golem Core from the Karnor’s raid to Packleader Tomar for a Drolvarg Disguise, trade Trakanon’s Tooth to Ganak for the Key to the Peak, and combine both with Drusella Sathir’s Blackened Crystal Heart.',
    reward: 'Trakanon Idol (opens Old Sebilis) and the Defiled Key to the Peak',
    repeatable: false
  },
  {
    id: 'key-to-charasis',
    name: 'Key to Charasis',
    type: 'item',
    startZoneId: 'swamp-of-no-hope',
    giver: 'Dugroz, north of the southeast settlement',
    levelMin: 40,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Dugroz, a froglok who escaped an Iksar necromancer, knows the way into Charasis (Howling Stones). Ask him about the work he fled; the quest draws on Xalgoz in Kaesora and the Chancellor of Di`Zok in the Lake of Ill Omen.',
    reward: 'Key to Charasis',
    repeatable: false
  },
  {
    id: 'regal-band-of-bathezid',
    name: 'Regal Band of Bathezid',
    type: 'item',
    startZoneId: 'chardok',
    giver: 'Herald Telcha',
    levelMin: 51,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Needs the Di`Zok Signet of Service first. A goblin traitor in the Temple of Droga and a sarnak spy get you a forged note; a shady goblin turns it and a Drogan Warlord’s Insignia into a report, and handing that to an angry goblin spawns Warlord Skargus. Bring his head and the signet to Herald Telcha once you are allied with the Di`Zok.',
    reward: 'Regal Band of Bathezid',
    repeatable: false
  },
  {
    id: 'spirit-wracked-cord',
    name: 'Spirit Wracked Cord',
    type: 'item',
    startZoneId: 'chardok',
    giver: 'Queen Velazul Di`zok',
    levelMin: 55,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'The third sarnak ring step: hold the Regal Band of Bathezid and Ally faction, then serve the queen with pieces from Drusella Sathir, Trakanon and the sebilite juggernauts.',
    reward: 'Spirit Wracked Cord',
    repeatable: false
  },
  {
    id: 'claw-of-the-spiritual-elder',
    name: 'Claw of the Spiritual Elder',
    type: 'class',
    startZoneId: 'cabilis',
    giver: 'Prime Patriarch Vuzx and Elder Patriarch Ixthal',
    levelMin: 1,
    levelMax: MAX_LEVEL,
    forAlignments: ['evil'],
    forClasses: ['beastlord'],
    summary:
      'Tiered Cabilis beastlord claws, from the Claw of the Cub upward; each tier takes the previous claw, so keep them all. The higher tiers need higher levels, and the last fight is Lativ in the Emerald Jungle, who only becomes attackable after you hand him the Seal of Choatl. Low on guild faction? Do Trooper Mozo’s bone chips first.',
    reward: 'Claw of the Spiritual Elder',
    repeatable: false
  },
  {
    id: 'geozite-tool',
    name: 'Geozite Tool',
    type: 'class',
    startZoneId: 'cabilis',
    giver: 'Drill Master Vygan, Fortress Talishan (East Cabilis)',
    levelMin: 8,
    levelMax: 20,
    forAlignments: ['evil'],
    forClasses: ['warrior'],
    summary:
      'The Iksar warrior’s gateway to the Legion of Cabilis pike upgrades. The work takes you to the warlords Hikyg, Vyzer and Zyzz in the Swamp of No Hope, Warsliks Woods and the Field of Bone.',
    reward: 'Geozite Tool (for the warrior pike quests)',
    repeatable: false
  },
  {
    id: 'hate-betrayal-and-trust',
    name: 'Hate, Betrayal, and Trust',
    type: 'item',
    startZoneId: 'lake-nerius',
    giver: 'Retainer Ozval, at the central huts',
    levelMin: 46,
    levelMax: MAX_LEVEL,
    forAlignments: ['good', 'neutral', 'evil'],
    forClasses: [],
    summary:
      'Recover the Ancient Signet Ring of House Everling from the Corrupted Kedgespawn underwater, say “Ozval sent me” to Merchant Tyslin in Northern Felwithe (Peerless Sapphire) and Rylin Coil in Ak’Anon (Exquisite Gem Setter), then swear to the High Priestess of Ulkorruuk on the second floor of the non-instanced Plane of Hate and bring her blessing back to Ozval.',
    reward: 'Access to Nektropos Castle',
    repeatable: false
  }
];

export const QUESTS_BY_ZONE: Record<string, Quest[]> = {};
for (const q of QUESTS) {
  (QUESTS_BY_ZONE[q.startZoneId] ??= []).push(q);
}

export const QUEST_TYPE_LABELS: Record<Quest['type'], string> = {
  'turn-in': 'Repeatable turn-in',
  item: 'Iconic item',
  class: 'Class quest'
};

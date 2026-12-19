import type { Faction } from './types';

// Significant classic-era factions, curated from eqlwiki.com's faction pages
// (Category:Significant Factions, June 2026). Kunark factions added for
// Rulers of Kunark (2026-12-08) from the wiki's Kunark-era faction pages —
// much of that data is inherited from classic Kunark, so in-game standings
// may differ; Velious factions stay out of era.

export const FACTIONS: Faction[] = [
  // ── Qeynos ─────────────────────────────────────────────────
  {
    id: 'guards-of-qeynos',
    name: 'Guards of Qeynos',
    homeZoneIds: ['qeynos', 'qeynos-hills', 'surefall-glade'],
    description:
      'The good guards of Qeynos, loyal to Antonius Bayle against his corrupt brother Kane, the roguish Circle of Unseen Hands, and the Bloodsaber cult.',
    raise: [
      'Kill Blackburrow gnolls and the bandits of the Qeynos hinterlands',
      'Dozens of city quests: Bone Chips, Bandit Sashes, Blackburrow Stout Shipment'
    ],
    rivals: ['corrupt-qeynos-guards']
  },
  {
    id: 'corrupt-qeynos-guards',
    name: 'Corrupt Qeynos Guards',
    homeZoneIds: ['qeynos'],
    description:
      'Kane Bayle’s crooked half of the Qeynos guard, in bed with the Bloodsabers beneath the aqueducts.',
    raise: ['Bloodsaber and aqueduct quest lines on the wrong side of the law'],
    rivals: ['guards-of-qeynos'],
    warning:
      'Working for the good guards and Priests of Life will sink this faction — expect cold shoulders in the underbelly.'
  },
  {
    id: 'priests-of-life',
    name: 'Priests of Life',
    homeZoneIds: ['qeynos'],
    description:
      'The cleric and paladin guild of Rodcet Nife, keepers of the Temple of Life in Qeynos.',
    raise: ['Aegis of Life, Bear Hide Armor, and other temple quests', 'Crush the undead of the region']
  },

  // ── Halas ──────────────────────────────────────────────────
  {
    id: 'wolves-of-the-north',
    name: 'Wolves of the North',
    homeZoneIds: ['halas', 'everfrost'],
    description:
      'The warriors of Halas under Kylan O’Danos, allied with the Merchants of Halas and the Steel Warriors of Qeynos and Freeport.',
    raise: [
      'Turn in Blackburrow Gnoll Fangs to Lysbith McNaff — no rogue-faction penalty on this one'
    ],
    rivals: ['rogues-of-the-white-rose']
  },
  {
    id: 'rogues-of-the-white-rose',
    name: 'Rogues of the White Rose',
    homeZoneIds: ['halas'],
    description: 'The Halas rogue guild under Dun McDowell, keeping to a quiet neutrality.',
    raise: ['Rogue guild quests in Halas'],
    rivals: ['wolves-of-the-north'],
    warning:
      'The Halas banker is on this faction. Grind enough warrior and merchant guild quests and you will be unable to bank in Halas.'
  },
  {
    id: 'merchants-of-halas',
    name: 'Merchants of Halas',
    homeZoneIds: ['halas'],
    description: 'The shopkeepers of the barbarian capital.',
    raise: ['Merchant errand quests around Halas and Everfrost']
  },

  // ── Freeport ───────────────────────────────────────────────
  {
    id: 'the-freeport-militia',
    name: 'The Freeport Militia',
    homeZoneIds: ['freeport', 'east-commonlands'],
    description:
      'The rather corrupt guard of Freeport — the muscle that makes an evil-aligned visitor feel almost welcome.',
    raise: [
      'Deathfist Slashed Belts (evil version)',
      'Cutthroat Rings and Gnoll Scalp Collecting'
    ],
    rivals: ['knights-of-truth']
  },
  {
    id: 'knights-of-truth',
    name: 'Knights of Truth',
    homeZoneIds: ['freeport'],
    description:
      'Paladins of Mithaniel Marr in the Hall of Truth, keeping North Freeport safe and actively opposing the Militia and their Dismal Rage allies.',
    raise: ['Corrupt Guards, Bard Reports, and other Hall of Truth quests'],
    rivals: ['the-freeport-militia']
  },

  // ── Rivervale & Neriak ─────────────────────────────────────
  {
    id: 'guardians-of-the-vale',
    name: 'Guardians of the Vale',
    homeZoneIds: ['rivervale', 'misty-thicket'],
    description:
      'Sheriff Roglio’s deputy-warriors (the masks are Zorro-esque, but they are warriors, not rogues), defending the Vale from Clan Runnyeye and the Pickclaw goblins.',
    raise: ['Kill Runnyeye and Misty Thicket goblins', 'Errands for Mayor Gubbin’s folk']
  },
  {
    id: 'dreadguard-outer',
    name: 'Dreadguard Outer',
    homeZoneIds: ['neriak', 'nektulos'],
    description:
      'The dark elf guards of Neriak’s Foreign Quarter — the faction that decides whether a non-Teir`Dal may walk the city at all.',
    raise: ['Kill halfling spies and infiltrators (Neriak, Rivervale, Najena)'],
    warning: 'Essential faction for evil-aligned outsiders who want to shop in Neriak.'
  },

  // ── Grobb & Oggok ──────────────────────────────────────────
  {
    id: 'da-bashers',
    name: 'Da Bashers',
    homeZoneIds: ['grobb', 'innothule'],
    description:
      'Grobb’s warrior guild. Bashers strong. Bashers hate the Broken Skull Clan, who not strong like Da Bashers.',
    raise: ['Ranjor’s basher quests in Grobb', 'Bounties on Innothule frogloks']
  },
  {
    id: 'oggok-guards',
    name: 'Oggok Guards',
    homeZoneIds: ['oggok', 'feerrott'],
    description:
      'The ogre bouncers out in the Feerrott (the ones inside Oggok are on the separate Clurg faction).',
    raise: ['Bounty quests on Feerrott lizardmen']
  },

  // ── Odus ───────────────────────────────────────────────────
  {
    id: 'high-guard-of-erudin',
    name: 'High Guard of Erudin',
    homeZoneIds: ['erudin', 'toxxulia'],
    description:
      'Erudin’s guards — all paladins, since Erudites cannot be warriors. They consider Clan Kolbok a grave threat and are hated on Kerra Isle.',
    raise: ['Erudin city quests', 'Kill Heretic agents in Toxxulia Forest'],
    rivals: ['heretics']
  },
  {
    id: 'heretics',
    name: 'Heretics',
    homeZoneIds: ['paineel', 'the-warrens', 'stonebrunt'],
    description:
      'The necromantic exiles of Paineel, at open war with Erudin — Toxxulia Forest is their battleground.',
    raise: ['Kill kobolds in the Warrens and Stonebrunt Mountains'],
    rivals: ['high-guard-of-erudin']
  },

  // ── Faydwer ────────────────────────────────────────────────
  {
    id: 'storm-guard',
    name: 'Storm Guard',
    homeZoneIds: ['kaladim', 'butcherblock'],
    description:
      'The dwarven army of Kaladim, sworn enemies of the Crushbone orcs and allied with the halflings of the Vale.',
    raise: ['Crushbone Belts turn-in in Kaladim', 'Kill Butcherblock and Crushbone orcs']
  },
  {
    id: 'faydarks-champions',
    name: 'Faydark’s Champions',
    homeZoneIds: ['kelethin', 'greater-faydark'],
    description: 'The ranger protectors of Kelethin, watching the treetop platforms and the forest floor below.',
    raise: ['Crushbone Belts turn-in in Kelethin', 'Kill orcs of the Faydarks']
  },
  {
    id: 'king-ak-anon',
    name: 'King Ak`Anon',
    homeZoneIds: ['ak-anon', 'steamfont'],
    description: 'The gnome king’s court and the loyal clockworks of the mechanized city.',
    raise: ['Bounty quests on Steamfont minotaurs and kobolds']
  },
  {
    id: 'keepers-of-the-art',
    name: 'Keepers of the Art',
    homeZoneIds: ['felwithe'],
    description: 'The high elf casters’ guilds of Felwithe, guardians of high magic.',
    raise: ['Errands and turn-ins for the Felwithe mage guilds']
  },

  // ── Highpass ───────────────────────────────────────────────
  {
    id: 'highpass-guards',
    name: 'Highpass Guards',
    homeZoneIds: ['highpass', 'highkeep'],
    description:
      'The guards of Highhold — corrupt like most human guard factions, paid off by the local mob boss Carson McCabe, and friendly with the Militia and Corrupt Qeynos Guards.',
    raise: ['Kill the gnolls infesting Highpass Hold', 'Smuggling errands for McCabe’s people']
  },

  // ── New Sebilisian Expedition (Legends-original, live at launch) ──
  {
    id: 'new-sebilisian-expedition',
    name: 'New Sebilisian Expedition',
    homeZoneIds: ['new-sebilis-expedition', 'north-ro'],
    description:
      'An Iksar expedition newly camped at the edge of the northern desert of Ro, and the faction every Iksar starts inside. Cautious toward outsiders, but they will deal with anyone who helps them dig.',
    raise: [
      'Supplies for the New Sebilisian Expedition, from Crusader Iktra',
      'What Happened Here? — the class guildmaster task chain (250 faction)'
    ],
    warning:
      'Crusader Iktra and Troopers Axlia, Kraer, and Tygin are each worth −100 faction if you kill them — do not clear the camp for experience.'
  },

  // ── Lake Nerius (Legends-original, Nektropos Castle update) ──
  {
    id: 'nerius-trade-association',
    name: 'Nerius Trade Association',
    homeZoneIds: ['lake-nerius'],
    description:
      'The crafters, merchants, and banker of the handicraft market at Lake Nerius, in the shadow of Nektropos Castle. Their best customer, the alchemist Dorian G`Wyn, is quietly the Half Dark Elves’ link to the outside world.',
    raise: [
      'The Half Dark Elf unlock chain, Something Fishy through Unfortunate News (+435 over five quests)'
    ]
  },
  {
    id: 'the-everling-dynasty',
    name: 'The Everling Dynasty',
    homeZoneIds: ['nektropos-castle'],
    description:
      'The surviving household of Lord Rikantus Everling, whose son Lord Ollix invites discreet adventurers into the castle to keep the family’s horrors quiet. Introduced with Nektropos Castle in October 2026.',
    raise: [
      'Kill the castle’s monsters on the Host of Nektropos faction (2026-10-27 patch)'
    ],
    warning:
      'Castle quest NPCs no longer refuse to talk over faction since the October patches, so this standing matters less than its name suggests.'
  },

  // ── Kunark: Cabilis (Rulers of Kunark) ─────────────────────
  {
    id: 'legion-of-cabilis',
    name: 'Legion of Cabilis',
    homeZoneIds: [
      'cabilis',
      'field-of-bone',
      'lake-of-ill-omen',
      'swamp-of-no-hope',
      'warsliks-woods'
    ],
    description:
      'The warrior troopers who guard the Iksar city of Cabilis and its outposts — the faction that decides whether you can walk Cabilis at all. Sworn enemies of the Sarnak, and of the elven outpost at Firiona Vie.',
    raise: [
      'Kill goblins across Kunark (Warsliks Woods, Frontier Mountains, Lake of Ill Omen) — everywhere except the Temple of Droga',
      'Cabilis newbie and guild quests: Scaled Curskins, Sarnak Hatchling Brains, Watcher Torches, the Warrior Pike line'
    ],
    rivals: ['sarnak-collective', 'firiona-vie'],
    warning:
      'Since the 2026-12-10 hotfix, several Cabilis factions react differently to Kerrans — re-check your standing before walking in.'
  },
  {
    id: 'crusaders-of-greenmist',
    name: 'Crusaders of Greenmist',
    homeZoneIds: ['cabilis'],
    description:
      'The Iksar shadow knights of Cabilis — the second guard faction alongside the Legion, and the keepers of the Crusader’s Tests.',
    raise: [
      'The six Crusader’s Tests (Pawn, Pain, Suffering, Zealot, Betrayal, Hero)',
      'Shared Cabilis quests: Blood Ink, Curscale Shield, Sarnak Hatchling Brains, the Warrior Pike line'
    ],
    warning: 'The Crusader’s Tests also lower your standing with Venril Sathir’s Overthere outpost.'
  },
  {
    id: 'brood-of-kotiz',
    name: 'Brood of Kotiz',
    homeZoneIds: ['cabilis'],
    description:
      'The Iksar necromancers of West Cabilis, closely tied to the standing of every other Iksar faction.',
    raise: [
      'Kill the outcast Iksar of the Forsaken (Field of Bone, Warsliks Woods, Emerald Jungle) — the easiest route',
      'The Necromancer Skullcap rank quests'
    ]
  },
  {
    id: 'scaled-mystics',
    name: 'Scaled Mystics',
    homeZoneIds: ['cabilis'],
    description: 'The Iksar shamans of Cabilis, including the Crusader patrols of the surrounding wilds.',
    raise: ['Cabilis newbie quests only (Cures, The Penance, Cursed Wafers, and the shared Cabilis turn-ins)'],
    warning: 'There is no kill-based way to raise this faction — do the starter quests while they still give credit.'
  },

  // ── Kunark: the wider continent ────────────────────────────
  {
    id: 'firiona-vie',
    name: 'Firiona Vie',
    homeZoneIds: ['tomars-terrorfields'],
    description:
      'The guards and merchants of the good-aligned elven outpost of Firiona Vie on Kunark’s south coast — the one safe harbor for good races on a continent built by an Iksar empire.',
    raise: [
      'Kill goblins of Warsliks Woods, Frontier Mountains, and Lake of Ill Omen, and the bandits of Timorous Deep',
      'Outpost quests: Beguile Plants, Brain Bite (Good), Drolvarg Teeth, Goblin Raiders'
    ],
    rivals: ['legion-of-cabilis']
  },
  {
    id: 'sarnak-collective',
    name: 'Sarnak Collective',
    homeZoneIds: ['chardok', 'lake-of-ill-omen', 'burning-wood'],
    description:
      'The Sarnak — a race bred by the meddling of Iksar necromancers — in open war with the Legion of Cabilis. They hold a fortress at Lake of Ill Omen and their ancestral city of Chardok in the Burning Wood.',
    raise: ['The Di`Zok Signet of Service quest in Chardok'],
    rivals: ['legion-of-cabilis'],
    warning: 'Effectively kill-on-sight for most adventurers; Chardok is a hostile dungeon unless you commit to the grind.'
  },
  {
    id: 'brood-of-di-zok',
    name: 'Brood of Di`Zok',
    homeZoneIds: ['chardok'],
    description:
      'The Sarnak royal brood of Chardok — prince, queen, and overking — closely aligned with the Sarnak Collective.',
    raise: [
      'Kill goblins in the Temple of Droga, Mines of Nurga, and Frontier Mountains',
      'The Di`Zok Signet of Service quest'
    ],
    warning:
      'A notoriously long grind: goblin kills are worth about one point each, and the same kills cost you standing with the goblin clans.'
  },
  {
    id: 'venril-sathir',
    name: 'Venril Sathir',
    homeZoneIds: ['the-overthere'],
    description:
      'The dark elf outpost in the ruins of the Danak shipyards on the Overthere, loyal to the Iksar necromancer-king Venril Sathir — the evil races’ foothold on Kunark.',
    raise: [
      'Outpost quests: Brain Bite (Evil), Protect the Shipyard',
      'Kill the Ring of Scale’s dragons (Gorenaire, Severilous, and Talendor in the Skyfire Mountains, and the wurms of Veeshan’s Peak)'
    ],
    rivals: ['ring-of-scale'],
    warning: 'Killing anything in Karnor’s Castle, Kaesora, or Howling Stones costs standing here.'
  },
  {
    id: 'ring-of-scale',
    name: 'Ring of Scale',
    homeZoneIds: ['veeshans-peak', 'skyfire-mountains'],
    description:
      'The dragons who split from Veeshan’s Claws and claimed Kunark — aggressive, contemptuous of the mortal races, and the masters of Veeshan’s Peak. Their greatest enemies are Venril Sathir and Mayong Mistmoore.',
    raise: [
      'Kill Mayong Mistmoore’s servants in Castle Mistmoore',
      'Rogue Redemption'
    ],
    rivals: ['venril-sathir'],
    warning:
      'Every Kunark dragon kill lowers it, so a Veeshan’s Peak raider will be kill-on-sight to dragonkind. That is normal.'
  }
];

export const FACTION_BY_ID: Record<string, Faction> = Object.fromEntries(
  FACTIONS.map((f) => [f.id, f])
);

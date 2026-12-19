# Bestiary import — EQL Wiki cross-check report

Source: `https://eqlwiki.com/api.php` (`{{Namedmobpage}}`)  ·  generated 2026-12-19

The EQL Wiki is authoritative for Legends mob data. This validates the curated Bestiary and
surfaces stats it does not carry (level, AC, HP, spawn %, respawn, aggro radius, drop rates).
Curated `where`/`notes` prose is never touched — a human folds harvested numbers into
monsters.ts after reviewing the mismatches. Loot links back to the items harvested by
`import-items.mjs`.

## Summary

| monster | era | wiki zone | lvl (curated→wiki) | HP / AC | respawn | loot (rate) | note |
|---|---|---|---|---|---|---|---|
| Fippy Darkpaw | Classic | **North Qeynos** (curated qeynos-hills) | 3-5 → 4 | 39 / 38 | — | Rusty Weapons (34%); Fippy's Paw (100%); Patch of Gnoll Fur (100%); Gnoll Fang (20%) |  |
| Hadden | Classic | Qeynos Hills | **5-8 → 28** | 1250 / 201 | 6 to 8 minutes | Fishbone Earring (50%); Fishing Pole (50%); Flame of Vox (50%) |  |
| Holly Windstalker | Classic | Qeynos Hills | **18-22 → 27** | 999 / 194 | — | Bronze Short Sword (100%) |  |
| Lord Elgnub | Classic | Blackburrow | **10-12 → 22** | 850 / ? | — | Baby Joseph Sayer; Dark Runed Leggings; Wicked Sallet |  |
| Elite gnoll guardsmen | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Dark Assassin | Paineel | Everfrost Peaks, The Feerrott | 48-52 → 50 | 14500 / 344 | — | Bloody Mantle; Bloody Dirk; Combine Dagger; Fading Shadow Dagger |  |
| The Lich of Miragul | Classic | Everfrost Peaks | **35-40 → 45** | 10 / 311 | 1 week? | — |  |
| Tundra mammoths | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Lady Vox | Classic | Permafrost | 50-55 → 55 | 32000 / 470 | 7 Days (+/- 8 Hours Variance) | Block of Permafrost; Crystalline Spear; Dragon Bone Bracelet; Kavruul`s Mystic Pouch |  |
| Ice giants | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Goblin warlords of Permafrost | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Grizzleknuckle | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Bandit camp leaders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Griffins of the plains | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Ravine gnoll chieftain | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Wandering hill giants | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Quillmane | Classic | **Southern Karana** (curated south-karana) | 30-34 → 30 | 1200 / 235 | — | Feathered Leggings; Pegasus Feather Cloak | **not-yet-live zone** |
| Grimfeather | — | **Northern Karana** (curated south-karana) | **24-28 → 37** | 2.2 / 259 | — | Jade Ring (50%); Griffon Eye (50%); Salil's Writ Pg. 60 (Left); Salil's Writ Pg. 90 (Left) (50%) | **not-yet-live zone** |
| Hill giants | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The Splitpaw chieftain | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Splitpaw elite guards | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Highpass gnoll chieftain | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The nobles of HighKeep | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Goblin cellar raiders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The dead of Kithicor | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Renux Herkanor | Epic Quests | **North Qeynos, Steamfont Mountains** (curated kithicor) | **35-40 → 43** | 20000 / 415 | — | Jagged Diamond Dagger; Trochilic's Skean; Ravenscale Belt; Ravenscale Cloak |  |
| Wall goblin raiders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The Evil Eye | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Goblin headmaster | Classic | **Ocean of Tears** (curated runnyeye) | **12-16 → 24** | 875 / 181 | 6 mins | Bonechipped Mask; Shadowed Knife; Rune of Clay |  |
| Minotaur elders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Evil eyes of the gorge | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Wandering griffons | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Dervish cutthroat camps | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Deathfist camp taskmasters | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The crypt keepers of Befallen | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Baron Telyx V`Zher | Classic | Befallen | 26-30 → 28 | 2234 / ? | 4:27 | Pristine Studded Leather Tunic; The Baron's Blade |  |
| Shadowed men | — | — | — | — | — | — | ⚠ no {{Namedmobpage}} (generic/plural camp, not a single named) |
| Fire drakes | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Najena | — | — | — | — | — | — | ⚠ no {{Namedmobpage}} (generic/plural camp, not a single named) |
| Drelzna | Classic | Najena | 24-27 → 25 | 875 / 226 | — | Journeyman's Boots (20%); Tentacle Whip (20%); Ashenwood Short Spear (20%); Stiletto of the Bloodclaw (20%) |  |
| Fire goblin taskmasters | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Lord Nagafen | Classic | Nagafen's Lair | 52-55 → 55 | 32000 / 470 | — | Bladestopper; Cloak of Flames; Gauntlets of Fiery Might; Gold Plated Koshigatana |  |
| King Tranix | Classic | Nagafen's Lair | **45-48 → 52** | 15550 / 446 | 8 Hours | Polished Mithril Torque; Crown of King Tranix; Throwing Boulder; Fire Giant Toes |  |
| Efreeti Lord Djarn | Classic | Nagafen's Lair | 46-49 → 50 | 9550 / 429 | 9 minute | Djarn's Amethyst Ring (25%); Golden Efreeti Boots (75%) |  |
| Dorn B`Dynn | — | **Northern Desert of Ro** (curated north-ro) | **32-36 → 14** | 336 / 110 | 12:22 | Dragoon Dirk | **not-yet-live zone** |
| Dune orc taskmasters | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Abomination of Ro | Classic | New Sebilis Expedition | 10-14 → ? | ? / ? | — | Control Circlet; Singed Armature Rod | **not-yet-live zone** |
| Spirit of Dessication, Flaming Wraith & a Vitrified Skeleton | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Desert scavengers & sand crawlers | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Lockjaw | Classic | Oasis of Marr | **18-22 → 25** | 875 / 181 | — | Lockjaw Hide Vest (50%); Glowing Wooden Crook (50%); Gator Meat (12%); Dark Elf Parts |  |
| Sand giants of the Oasis | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Spectres of the isle | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Cazel | — | **Oasis of Marr** (curated south-ro) | **34-38 → 51** | 9750 / 350 | — | Fine Steel Long Sword (50%); Golden Earring (50%); Words of Duress (33%); Sand of Ro (33%) |  |
| Ancient Cyclops | — | — | — | — | — | — | ⚠ no {{Namedmobpage}} (generic/plural camp, not a single named) |
| Ograbme | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Froglok bog raiders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The Froglok King | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The ancient croc of Guk | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The froglok shin lord | Classic | Upper Guk | 28-32 → 30 | 1200 / 267 | 8.5 minutes | Silver-Plated Bracer; Ghoulbane; Mesh Armor; Rusty Short Sword |  |
| The Frenzied Ghoul | Classic | Lower Guk | 42-46 → 42 | 6261 / 364 | 9.5 min | Flowing Black Silk Sash; Moonstone Ring |  |
| The Ghoul Lord | Classic | Lower Guk | 44-48 → 47 | 10863 / 405 | 9 min | Scalp of the Ghoul Lord; Skull-shaped Barbute (75%); Short Sword of the Ykesha (25%) |  |
| The Ghoul Arch Magus | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| A ghoul assassin | Classic | Lower Guk | **40-44 → 34** | 1656 / 308 | — | Guise of the Deceiver (80%); Serrated Bone Dirk (20%); Mask of Deception |  |
| The Ghoul Executioner | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Spectres of the broken bridge | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Tae Ew oracles | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Avatars of Fear | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Temple hierophants | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Hill giants of the Rathes | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Cyclops wanderers | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Aviak rooks of the isle | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Gnoll spiritists | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The Oracle of K`Arnon | Classic | Ocean of Tears | **28-32 → 36** | 1656 / 253 | ~6 hours | Robe of the Oracle (100%) |  |
| The Allizewsaur | Classic | Ocean of Tears | **38-44 → 50** | 15000 / 344 | 6.0 min | Classic Raid Tier Treasures; Crystallized Sulfur |  |
| Cyclopes of Sister Isle | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Crushbone taskmasters | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Emperor Crush | Classic | Crushbone | **12-15 → 18** | 504 / 136 | 9 minutes | Dwarven Ringmail Tunic; Crown of Crush; Crushbone Battle Beads; Dwarven Mace |  |
| Ambassador DVinn | Classic | Crushbone | **13-16 → 20** | 600 / 150 | 9 mins; orc pawn as PH. | Dragoon Dirk; Black Heart; Dark Elf Parts; Elven Blood |  |
| Lord Darish | Classic | Crushbone | 11-14 → 14 | 336 / 110 | — | Dwarven Axe (50%); Dwarven Two-Handed Axe; Torn Elvish Tapestry; Bandolier of Teeth |  |
| The Equestrielle | Classic | Lesser Faydark | **30-35 → 40** | 3250 / 279 | — | Unicorn Horn; Equestrielle's Eye; Unicorn Horn Fragments |  |
| Brownie scouts | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Meldrath the Malignant | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Minotaur elders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Greenblood goblin leaders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The chessboard wanderers | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Cauldron goblin skirmishers | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The Festering Hag | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Garanel Rucksif | Classic | The Estate of Unrest | **24-28 → 35** | 1675 / 246 | 22 minutes (or A Festering Hag) | Dwarven Work Boots (13%); Jagged Band (13%); Sphere of Unrest (12%) |  |
| Paralyzing ghouls | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Phinigel Autropos | Classic | Kedge Keep | 48-52 → 53 | 18600 / 454 | Spawns once per raid instance | Blue Crystal Staff; Kedge Backbone; Robe of the Kedge; Rod of Malisement |  |
| Estrella of Gloomwater | — | Kedge Keep | **40-44 → 51** | 9750 / 438 | 3 Days (2.5-3?) | Prayer Shawl; Lamentation Blade; Rod of Drones |  |
| Mayong Mistmoore | Classic | **Mistmoore Castle** (curated mistmoore) | 50-55 → 53 | ? / ? | — | Fanged Skull Stiletto | **not-yet-live zone** |
| Gargoyle sentries | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The vampiric court | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Kobold shaman packs | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Lord Gongo | — | **Kerra Island** (curated kerra-isle) | **12-16 → 20** | 600 / 149 | — | Gorilla Hide Mask (50%); Gorilla Hide Leggings (50%) | **not-yet-live zone** |
| Rogue kejek war-leaders | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Bull sharks | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| The island kerran shaman | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Prince Bragnar | Classic | **The Warrens** (curated the-warrens) | 14-18 → 18 | 504 / 169 | — | Shield of the Forlorn; Bracer of the Forlorn; Cloak of the Forlorn; Tiny Pouch of Bone Dice |  |
| The Muglwump | Classic | **The Warrens** (curated the-warrens) | **16-20 → 25** | 875 / 226 | — | Etched Chitin Shield; Uliorn`s Fishing Pole; Cast Iron Stein; Soiled Evoker`s Robe |  |
| The Kobold King | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Highland panthers | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Highland gorillas | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Master Yael | Classic | **The Hole** (curated the-hole) | 50-55 → 56 | 32000 / 478 | Never respawns, only appears in Raid instances | Earthshaker; Serpent's Tooth; Imbued Granite Spaulders; Loam Encrusted Robe |  |
| Dartain the Lost | Kunark | **The Hole** (curated the-hole) | **46-50 → 55** | 13750 / 470 | 36 hours | Tome of Miragul (33%); Withered Leather Tunic; Imbued Shield of Paineel | Kunark |
| Rocksoul | Classic | **The Hole** (curated the-hole) | 45-49 → 49 | 7500 / 421 | — | Loam Encrusted Cap (100%); Loam Encrusted Choker (100%) |  |
| Ratmen caretakers | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Cazic-Thule | — | — | — | — | — | — | ⚠ no {{Namedmobpage}} (generic/plural camp, not a single named) |
| The Dracoliche | Fear | Plane of Fear | **52-56 → 58** | 175000 / 600 | — | Bone-Clasped Girdle; Bone Razor; Spined Dragon Claws; Staff of Undead Legions |  |
| Fright, Dread, and Terror | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Innoruuk | — | — | — | — | — | — | ⚠ no {{Namedmobpage}} (generic/plural camp, not a single named) |
| The Maestro of Rancor | Hate | Plane of Hate | 52-56 → 52 | 16 / 363 | 3 Days (+/- 8 Hours) | Evensong; Eye of Innoruuk; Kelin`s Seven Stringed Lute; Mempo of Likato |  |
| Minions of Hate | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Noble Dojorn | Classic | Plane of Sky | **52-56 → 63** | 32 / 409 | — | Brass_Knuckles; Efreeti War Shield; Efreeti War Axe; Efreeti Scimitar |  |
| The Spiroc Lord | Classic | Plane of Sky | **52-56 → 63** | 33261 / 428 | — | Ceremonial Belt; Crude Wooden Flute; Dove Slippers; Fine Cloth Raiment |  |
| The Eye of Veeshan | Classic | Plane of Sky | **58-60 → 70** | 32000 / 474 | — | Blood Sky Ruby; Bloodsky Sapphire; Efreeti Great Staff; Ethereal Emerald |  |
| Carrion Queen | Kunark | Field of Bone | 12-12 → 12 | 264 / 97 | — | Carrion Beetle Leggings (100%); Carrion Queen Liver | Kunark |
| Targishin | Kunark | Field of Bone | 32-35 → 32 | 1400 / ? | 22 Minutes | Targishin's Bone Mask | Kunark |
| The Tangrin | Epic Quests | Field of Bone | 54-54 → 54 | 32000 / 370 | 48 hours | Spell: Regrowth of the Grove (20%); Spell: Acumen (20%); Spell: Enlightenment (20%); Spell: Thrall of Bones (20%) |  |
| A skeletal cook | Kunark | Kurn's Tower | 14-14 → 14 | 336 / 137 | 18:20 min | Shield of Kurn; Bone-Covered Plate Arms; Fine Steel Long Sword | Kunark |
| An undead jester | Kunark | Kurn's Tower | 14-14 → 14 | 336 / 137 | 18:20 | Iksar Berserker Club (20%); Fine Steel Two Handed Sword (61%); Tattered Scroll (89%); Hollow Skull (Skull of the Tower Cook) (89%) | Kunark |
| Chancellor of Di`Zok | Kunark | Lake of Ill Omen | 40-40 → 40 | 3650 / 279 | 2 hours <span class='ddb'>(8/13/11 patch)</span> | Jade Chokidai Prod (100%); Ketchata Koro Mis | Kunark |
| Vorash and Xenevorash | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Ssessthrass | Kunark | Swamp of No Hope | 55-55 → 55 | 13750 / 234 | — | — | Kunark |
| Froglok berserker cycle | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Grachnist the Destroyer | Kunark | Warsliks Woods | 32-32 → 32 | 1344 / 227 | — | Iksar Scaled Gloves (15%); Grachnist's Head (100%); Shrunken Goblin Skull Earring; Totem of the Warrior Spirit | Kunark |
| Faydedar | Kunark | Timorous Deep | 55-55 → 55 | 32 / 506 | 7 Days (+/- 8 Hours Variance) | Dragon Hero Bracer; Selo`s Drums of the March; Shield of the Water Dragon; Runed Bolster Belt | Kunark |
| Packleader Tomar | Kunark | Tomar's Terrorfields | 50-50 → 50 | ? / ? | ? | — | Kunark |
| Bloodscale the Vicious | Kunark | Frontier Mountains | 43-43 → 43 | 4699 / 181 | — | Blood Splattered Veil | Kunark |
| The Kly | Kunark | Crypt of Dalnir | 42-42 → 42 | 3200 / 383 | — | Sarnak Headguard | Kunark |
| Xalgoz | Kunark | Kaesora | 40-40 → 40 | 3460 / 172 | 30 minutes | Blade of Xalgoz; Xalgozian Fang; Spectral Pestle; Staff of the Dreaded Gaze | Kunark |
| Emperor Ganak | Kunark | Trakanon's Teeth | 60-60 → 60 | 34000 / 409 | — | — | Kunark |
| Silvermane | Kunark | Trakanon's Teeth | 50-50 → 50 | 8750 / 344 | — | Sabertooth Amulet | Kunark |
| General V`Deers | Kunark | **The Overthere** (curated the-overthere) | 58-58 → 58 | 16750 / 396 | — | Dragoon Dirk | Kunark |
| Impaler Tzilug | Kunark | **The Overthere** (curated the-overthere) | 50-50 → 50 | 8750 / 344 | — | — | Kunark |
| Tainted gorilla | Kunark | Emerald Jungle | 39-41 → 39 | 2376 / 1063 | — | — | Kunark |
| Lativ | Kunark | Emerald Jungle, Trakanon's Teeth | 50-50 → 50 | ? / ? | — | Lativ's Remains; Sacred Figurine | Kunark |
| Overseer Dlubish | Kunark | Mines of Nurga | 29-29 → 29 | 1131 / 228 | — | Dai Nozok skull canopic | Kunark |
| Trunt | Epic Quests | Mines of Nurga | 59-59 → 59 | 29000 / 503 | Triggered | Trunt's Head (100%) |  |
| Chief RokGus | Kunark | Temple of Droga | 38-38 → 38 | 2494 / 234 | — | Essence of Dol (33%); Idol of the Thorned (33%); RukGus' Sticker; Eye of RokGus | Kunark |
| Warlord Skargus | Kunark | Temple of Droga | 56-56 → 56 | 14350 / 324 | Triggered | Head of Skargus | Kunark |
| A mountain giant patriarch | Kunark | Dreadlands | 44-44 → 44 | 9070 / 305 | — | Giant Grub Digger (20%); Forest Loop (20%); Straw Spun Belt (20%); Giant Lord's Tunic (20%) | Kunark |
| Lord Ghiosk | Kunark | City of Mist | 53-53 → 53 | 11750 / 363 | — | Throneblade of the Ykesha; Mace of the Shadowed Soul; Historic Article (100%); Crusades of the High Scale (100%) | Kunark |
| Neh`Ashiir | Kunark | City of Mist | 54-54 → 54 | 12750 / 406 | — | Neh`Ashiir's Diary; Key of Torsis; Torch of the Elements; Ornate Rune Shield | Kunark |
| Lhranc | Epic Quests | City of Mist | 60-70 → 70 | 19000 / 409 | 3 days | Innoruuk's Curse (100%) |  |
| Ixiblat Fer | Epic Quests | Burning Woods | 62-62 → 62 | 32000 / 422 | [[Triggered]] | Mantle of Fire (12%); Cloak of Flames (12%); Circlet of Fire (13%); Belt of Fire (13%) |  |
| Gullerback | Kunark | Burning Woods | 47-51 → 47 | 5750 / 350 | — | Tattered Mantle (50%) | Kunark |
| Drusella Sathir | Kunark | Karnor's Castle | 55-55 → 55 | 15750 / 376 | 24 hours | Rod of Oblations; Runed Morning Star; Necklace of Superiority; Spirit Wracked Urn | Kunark |
| Venril Sathir (Triggered) | Kunark | Karnor's Castle | 55-55 → 55 | 32 / 414 | [[Triggered]] | Pulsing Green Stone | Kunark |
| Captain Rottgrime | Kunark | Karnor's Castle | 55-55 → 55 | 28750 / 376 | — | Tears of Erollisi | Kunark |
| Knight of Sathir | Kunark | Karnor's Castle | 51-51 → 51 | 9750 / 350 | — | Blood Ember Boots (25%); Runed Blade (25%); Sathir's Wand (25%); Oggok Cleaver (25%) | Kunark |
| Gorenaire | Kunark | Skyfire Mountains | 60-60 → 60 | 32000 / 409 | — | Dragon Hero Bracer; Shield of the White Dragon; Runed Bolster Belt; McVaxius` Horn of War | Kunark |
| Talendor | Kunark | Skyfire Mountains | 60-60 → 60 | 33000 / 409 | — | Tobrin's Mystical Eyepatch; Dragon Hero Bracer; Shield of the Red Dragon; Runed Bolster Belt | Kunark |
| Severilous | Kunark | Skyfire Mountains | 60-60 → 60 | 32000 / 409 | — | Dragon Hero Bracer; Shield of the Green Dragon; Runed Bolster Belt; Dragon Bone Bracelet | Kunark |
| The Undertaker Lord | Kunark | Howling Stones | 56-56 → 56 | 22750 / 421 | — | Kylong Gauntlets; Thorny Blackjack | Kunark |
| Prince Selrach Di`zok | Kunark | Chardok | 61-61 → 61 | 25000 / 519 | 2 hours | Head of a Prince; Incarnadine Boots; Palladium Axe; Jagged Blade of Mourning | Kunark |
| Overking Bathezid | Kunark | Chardok | 65-65 → 65 | 32000 / 551 | 2 hours | Incarnadine Breastplate; Argent Defender; Water Sprinkler of the Forgiven; Note from Prince Selrach | Kunark |
| Queen Velazul Di`zok | Kunark | Chardok | 62-62 → 62 | 30000 / 527 | 2 hours | Ancient Blade (100%); Incarnadine Helm (25%); Insignia Protector (5%); Shard of Night (25%) | Kunark |
| Trakanon | Kunark | Old Sebilis | 65-65 → 65 | 32000 / 551 | 3 Days (+/- 8 hours)
+ race_line         = At the zone in | Mana Robe; Poisoned Mantle; Cloak of Piety; Cobalt Breastplate | Kunark |
| Myconid Spore King | Kunark | Old Sebilis | 56-56 → 56 | 17750 / 478 | 22 minutes | Fungus Covered Scale Tunic; Robe of Living Fungus; Fungi Covered Great Staff; Chunk of Dense Fungal Padding | Kunark |
| Crypt Caretaker | Kunark | Old Sebilis | 53-53 → 53 | 11750 / 454 | — | Obulus Mantle; Deepwater Helm; Rod of Annihilation; Spell: Infusion | Kunark |
| Sebilite Guardian | Kunark | Old Sebilis | 53-53 → 53 | 11750 / 454 | 27 minutes | Larrikan's Mask (25%); Lamentation (25%); Wind Saber (25%) | Kunark |
| The crypt nobles | — | — | — | — | — | — | ⚠ missingtitle: The page you specified doesn't exist. |
| Sebilite protector | Kunark | Old Sebilis | 60-60 → 60 | 19000 / 511 | 2 hours 45 minutes | Hardened Clay Bracelet; Poison Wind Censer; Staff of Battle; Spell: Greater Vocaration: Air | Kunark |
| Venril Sathir | Kunark | Veeshan's Peak | 65-65 → 65 | 45000 / 414 | N/A | Cobalt Greaves (8%); Blood Ember Greaves (8%); Jaundiced Bone Greaves (8%); Tolan's Darkwood Greaves (8%) | Kunark |
| Venril`s Left Hand | Kunark | Veeshan's Peak | 65-65 → 65 | ? / ? | — | Greater Vocaration: Air; Mask of the Hunter; Pox of Bertoxxulous; Wind of Tashanian | Kunark |
| Phara Dar | Kunark | Veeshan's Peak | 65-65 → 65 | 59000 / 559 | N/A | Shroud of Veeshan; Claw of Phara Dar; Robe of the Azure Sky; Shield of Elders | Kunark |
| Hoshkar | Kunark | Veeshan's Peak | 65-65 → 65 | 70000 / 559 | N/A | Blade of Falling Stars; Fatesealer; Grey Suede Boots; Shissar Apothic Staff | Kunark |
| Nexona | Kunark | Veeshan's Peak | 65-65 → 65 | 53000 / 551 | N/A | Bo Staff of Trorsmang; Howling Cutlass; Nightfall; Pulsating Gem | Kunark |
| Corrupted Kedgespawn | Classic | Lake Nerius | 55-55 → 55 | ? / ? | 12 minutes | Ancient Signet Ring of House Everling; Angler's Finery |  |
| The Head Librarian | Classic | Nektropos Castle | 55-55 → 55 | ? / ? | — | Unbroken Golem Core; Dark Ironbound Tome; The Unbreakable Word |  |
| The Juggernaught | Classic | Nektropos Castle | 62-62 → 62 | ? / ? | — | Scars of the Indominable; Unstoppable Girdle |  |
| Lord Rikantus Everling | Classic | Nektropos Castle | 65-65 → 65 | ? / ? | ~15 minutes | Signet Ring of Lord Everling; Idol of Forsaken Ideals; Blood's Unity; Warstaff of Hope's Demise |  |

_99/174 monsters matched a wiki page; 35 with a zone/level flag to reconcile._

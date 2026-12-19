import type { Zone } from '../types';
import { MAX_LEVEL } from '../meta';

// Rulers of Kunark (live 2026-12-08). Levels follow the eqlwiki Recommended Levels
// list and zone pages; zone lines come from the EQL client's own maps (patched
// 2026-12-15), which differ from classic in two ways that matter:
//   - Firiona Vie is now Tomar's Terrorfields (client zone 84, shortname firiona),
//     a drolvarg-held wild with no elven outpost and no docks in service.
//   - There are no boats to Kunark. Translocators link Butcherblock and the
//     Oasis of Marr to Timorous Deep, and Timorous Deep's translocators run on to
//     the Field of Bone.
// Named NPCs and levels are cross-checked against the wiki's 2026-12-19 data pack.

export const KUNARK_ZONES: Zone[] = [
  // ── Cabilis & the Iksar heartland ─────────────────────────
  {
    id: 'cabilis',
    name: 'Cabilis',
    continent: 'kunark',
    type: 'city',
    levelMin: 1,
    levelMax: 5,
    cityAlignment: 'evil',
    connections: ['field-of-bone', 'swamp-of-no-hope', 'lake-of-ill-omen', 'warsliks-woods'],
    hotspots: [
      { name: 'East Cabilis: Temple of Terror, Court of Pain, Fortress Talishan', levels: '1-5', note: 'Shaman, shadow knight, monk and warrior guilds' },
      { name: 'West Cabilis: necromancer halls', levels: '1-5' },
      { name: 'Temple catacombs (east tower)', levels: '1-5', note: 'Newbie creatures — and deep pit traps' }
    ],
    dangers: ['Every race but Iksar is attacked on sight by the city’s guards'],
    notes:
      'New Sebilis — the Iksar capital, split into East and West Cabilis. EQL: a forbidden scribe here starts the Rulers of Kunark Artes quest. Iksar still begin at the New Sebilisian Expedition in Ro, not here.',
    mapX: 60, mapY: 50
  },
  {
    id: 'field-of-bone',
    name: 'Field of Bone',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 1,
    levelMax: 15,
    connections: [
      'cabilis',
      'warsliks-woods',
      'swamp-of-no-hope',
      'emerald-jungle',
      'kurns-tower',
      'kaesora',
      'timorous-deep'
    ],
    hotspots: [
      { name: 'Outpost ruins by the Cabilis gate', levels: '1-8', note: 'Merchants for patchwork armor and survival gear' },
      { name: 'Scorpions, beetles & scaled wolves', levels: '5-15', note: 'Curscale skins and the Carrion Queen (12)' },
      { name: 'Kaesora ruins bind spot', levels: '10-15', note: 'Bind here for Kurn’s Tower or Kaesora' }
    ],
    dangers: [
      'Targishin (32-35), an aggressive skeleton that cons lower than he hits',
      'The Tangrin (54) on the island off the northern shore',
      'Kerosh Blackhand (33) holds the marauder hideout'
    ],
    notes:
      'The dry old reservoir of Cabilis, littered with the bones of the war between the Iksar and the Ring of Scale. EQL: Timorous Deep’s translocator lands here, which makes the Field Kunark’s front door.',
    mapX: 72, mapY: 44
  },
  {
    id: 'lake-of-ill-omen',
    name: 'Lake of Ill Omen',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 5,
    levelMax: 30,
    connections: ['cabilis', 'warsliks-woods', 'frontier-mountains', 'tomars-terrorfields'],
    hotspots: [
      { name: 'Skeleton shores near West Cabilis', levels: '5-12', note: 'Bone chips for necromancer and shadow knight quests' },
      { name: 'Goblin mine & outcast Iksar ruins', levels: '12-22' },
      { name: 'Sarnak fortress (southwest)', levels: '20-30', note: 'Lord Gorelik and the Chancellor of Di`Zok (40)' }
    ],
    dangers: [
      'Powerful goblins wander among weak spawns and are hard to see at night',
      'Bloodgill goblins in the water are aggressive to swimmers'
    ],
    notes:
      'A great lake over the sunken, cursed city of Varnek. Sarnak hold the southwest fortress and goblins mine the northern hills; the Iksar send their young here to thin both.',
    mapX: 48, mapY: 52
  },
  {
    id: 'swamp-of-no-hope',
    name: 'Swamp of No Hope',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 10,
    levelMax: 35,
    connections: ['cabilis', 'field-of-bone', 'trakanons-teeth', 'tomars-terrorfields'],
    hotspots: [
      { name: 'Marsh edge by Cabilis', levels: '10-16', note: 'Leeches, mosquitos and skeletons' },
      { name: 'Banished Iksar & skeleton camps', levels: '15-25' },
      { name: '“Frogtown” platforms', levels: '22-35', note: 'Froglok town; pull from the platform edges' }
    ],
    dangers: [
      'Heavy wandering traffic — easy to crest a hill into a froglok patrol',
      'Ulump Pujluk (55) is far above the rest of the swamp'
    ],
    notes:
      'A vast froglok marsh running east from Cabilis toward Trakanon’s Teeth. The Iksar raid it for slaves; the frogloks raid back.',
    mapX: 62, mapY: 68
  },
  {
    id: 'warsliks-woods',
    name: 'Warsliks Woods',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 10,
    levelMax: 35,
    connections: ['cabilis', 'field-of-bone', 'lake-of-ill-omen', 'the-overthere', 'dalnir'],
    hotspots: [
      { name: 'Scaled wolves near the city', levels: '10-18' },
      { name: 'Goblin fort above the gorge', levels: '18-28', note: 'Pull to the fort’s southeast corner' },
      { name: 'Forest giants & Bandit Lake', levels: '25-35', note: 'Grachnist the Destroyer (32)' }
    ],
    dangers: [
      'Everything here is aggressive and roams — no gentle newbie yard by the gate',
      'Skulking brutes wander the whole forest'
    ],
    notes:
      'Rough forest from Cabilis to the northern sea, held by forest giants and goblins. The road to the Overthere and the Crypt of Dalnir.',
    mapX: 60, mapY: 32
  },
  {
    id: 'kurns-tower',
    name: 'Kurn’s Tower',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 10,
    levelMax: 20,
    connections: ['field-of-bone'],
    hotspots: [
      { name: 'Upper floors: skeletons', levels: '10-15' },
      { name: 'Basement & catacombs: burynai', levels: '15-20', note: 'Bargynn (20); burynai cast necromancer spells and Harm Touch' }
    ],
    dangers: [
      'Undead are aggressive at any level',
      'The drop to the catacombs is one-way — the only way out leads back to the Field of Bone'
    ],
    notes:
      'Warlord Kurn Machta’s tower, where the experiments that bred the sarnak began. The natural step up from the Field of Bone; necromancers come for the bones.',
    mapX: 78, mapY: 37
  },
  {
    id: 'kaesora',
    name: 'Kaesora',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 20,
    levelMax: 35,
    connections: ['field-of-bone'],
    hotspots: [
      { name: 'Entry halls & spider nests', levels: '20-28' },
      { name: 'Lower crypts: Strathbone undead', levels: '28-35', note: 'Xalgoz (40) at the bottom' }
    ],
    dangers: [
      'One-way pits — once you drop, the way out runs past everything',
      'Spiders root and some see through invisibility'
    ],
    notes:
      'Ruined vampire stronghold beneath the Field of Bone. Most of its loot drops from any monster, so a balanced group can just clear and collect.',
    mapX: 82, mapY: 50
  },
  {
    id: 'dalnir',
    name: 'Dalnir',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 20,
    levelMax: 30,
    connections: ['warsliks-woods'],
    hotspots: [
      { name: 'Front tunnels: coerced & nibblers', levels: '20-26' },
      { name: 'Kly halls below', levels: '25-30', note: 'The Kly Overseer (35); The Kly (42) at the end' }
    ],
    dangers: [
      'Kly and coerced casters are dense — bring crowd control',
      'Levels are joined by pits that hurt to fall down'
    ],
    notes:
      'The crypt of Dalnir, an ancient Haggle Baron of Cabilis, now taken over by the Kly and their enthralled captives. Journal pages scattered through the crypt tell its story.',
    mapX: 70, mapY: 25
  },
  // ── The western sea ───────────────────────────────────────
  {
    id: 'timorous-deep',
    name: 'Timorous Deep',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 5,
    levelMax: 50,
    connections: ['butcherblock', 'oasis', 'field-of-bone'],
    hotspots: [
      { name: 'Ship graveyard bandits', levels: '14-20' },
      { name: 'Ogre camp & spiroc aviary', levels: '25-35', note: 'The Great Oowomp (34) wanders the camp' },
      { name: 'Golra iceberg', levels: '25-40', note: 'Halara (40) spawns among the golras' },
      { name: 'Raptor islands', levels: '40-50' },
      { name: 'Faydedar', levels: `${MAX_LEVEL} raid`, note: 'Dragon raid encounter' }
    ],
    dangers: [
      'Raptors have huge aggro ranges and swim faster than you',
      'Miles of open water — learn /loc or you will get lost'
    ],
    notes:
      'The island-strewn ocean between Kunark and the old continents. EQL: there is no boat run — translocators connect it to Butcherblock and the Oasis of Marr, and from here on to the Field of Bone. The sunken Combine tower in the southwest still holds one-way firepots to the major cities.',
    mapX: 8, mapY: 46
  },
  // ── The southwest: Terrorfields & Dreadlands ──────────────
  {
    id: 'tomars-terrorfields',
    name: 'Tomar’s Terrorfields',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 23,
    levelMax: 38,
    connections: ['lake-of-ill-omen', 'swamp-of-no-hope', 'dreadlands'],
    hotspots: [
      { name: 'Drachnid forest (west)', levels: '25-33', note: 'Fast, aggressive spellcasters' },
      { name: 'Froglok & leech fields', levels: '23-30' },
      { name: 'Drolvarg docks & camps (east)', levels: '26-38', note: 'Packleader Tomar (50) holds the docks' }
    ],
    dangers: [
      'Dense patrols, and some mobs see through invisibility',
      'The old docks are drolvarg ground now — no boats call here'
    ],
    notes:
      'The wild that classic players knew as Firiona Vie. In EverQuest Legends it is drolvarg territory under Packleader Tomar, and its docks see no boats. Lake of Ill Omen lies up the stream west of the docks, and a tunnel leads to the Dreadlands.',
    mapX: 30, mapY: 76
  },
  {
    id: 'dreadlands',
    name: 'The Dreadlands',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 35,
    levelMax: 50,
    connections: ['tomars-terrorfields', 'frontier-mountains', 'burning-wood', 'karnors-castle'],
    hotspots: [
      { name: 'Glacier yetis & mountain giants', levels: '35-45' },
      { name: 'Drachnid woods (east)', levels: '38-45' },
      { name: 'Blasted fields around Karnor’s', levels: '40-50', note: 'Drolvarg and cockatrices; good sightlines' }
    ],
    dangers: [
      'Drolvarg and giants see through every kind of invisibility',
      'Most mobs outrun an unbuffed character — carry run speed'
    ],
    notes:
      'Harsh glacier and wasteland around Karnor’s Castle, with an old Combine outpost hidden in a side valley. Wide open views make it one of the safer high-level hunting grounds on the continent.',
    mapX: 24, mapY: 58
  },
  {
    id: 'karnors-castle',
    name: 'Karnor’s Castle',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 40,
    levelMax: 50,
    connections: ['dreadlands'],
    hotspots: [
      { name: 'Courtyard & drolvarg barracks', levels: '40-46' },
      { name: 'Inner halls: Knights & Sentries of Sathir', levels: '45-50', note: 'Kunark class-armor drops' },
      { name: 'Venril Sathir', levels: `${MAX_LEVEL} raid`, note: 'EQL: one of the new Rulers of Kunark raids' }
    ],
    dangers: [
      'Pulls almost always bring two or more',
      'One main exit — everyone fleeing a train runs through the same hall'
    ],
    notes:
      'The ruined Iksar war-fortress at the heart of the Dreadlands, held together by the lich Venril Sathir.',
    mapX: 18, mapY: 64
  },
  // ── The central mountains ─────────────────────────────────
  {
    id: 'frontier-mountains',
    name: 'Frontier Mountains',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 20,
    levelMax: 40,
    connections: [
      'lake-of-ill-omen',
      'the-overthere',
      'dreadlands',
      'burning-wood',
      'mines-of-nurga',
      'temple-of-droga'
    ],
    hotspots: [
      { name: 'Goblin & burynai mining camps', levels: '20-30', note: 'Boogoog (23)' },
      { name: 'Sarnak patrols', levels: '25-35' },
      { name: 'Mountain giant fort', levels: '30-40', note: 'Fast respawns; room for two groups. Gromlok (32)' }
    ],
    dangers: [
      'Mountain giants see through invisibility',
      'Fatal drops everywhere — Levitate makes the crossing safe'
    ],
    notes:
      'Kunark’s highest, roughest range, mined by goblins, burynai and giants. The hub between the Lake, the Overthere, the Dreadlands and the Burning Wood; full of rares for anyone who can track.',
    mapX: 38, mapY: 40
  },
  {
    id: 'mines-of-nurga',
    name: 'Mines of Nurga',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 30,
    levelMax: 35,
    connections: ['frontier-mountains', 'temple-of-droga'],
    hotspots: [
      { name: 'Goblin mine shafts', levels: '29-33', note: 'Overseer Dlubish (29)' },
      { name: 'Spider caverns', levels: '31-35' },
      { name: 'Burynai slave pens', levels: '30-35' }
    ],
    dangers: [
      'The waterfall at the Frontier entrance is a long fall',
      'Goblin casters flee when hurt and pull more as they run'
    ],
    notes:
      'Goblin slave mines under the Frontier Mountains. Its camps sit in discrete pockets, so it is gentler to group in than the Temple of Droga next door.',
    mapX: 44, mapY: 30
  },
  {
    id: 'temple-of-droga',
    name: 'Temple of Droga',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 30,
    levelMax: 35,
    connections: ['frontier-mountains', 'mines-of-nurga'],
    hotspots: [
      { name: 'Temple halls', levels: '29-34' },
      { name: 'Inner sanctum', levels: '33-38', note: 'Chief Rokgus (38); Warlord Skargus (56) is far above the rest' }
    ],
    dangers: [
      'Both entrances are one-way drops',
      'Whipcracker patrols sweep the halls constantly'
    ],
    notes:
      'The goblins’ holy city, swarming and fast to respawn. Nothing inside sees invisibility, which makes setting up camp easier.',
    mapX: 34, mapY: 30
  },
  // ── The north: Overthere, Burning Wood, Skyfire ───────────
  {
    id: 'the-overthere',
    name: 'The Overthere',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 25,
    levelMax: 50,
    connections: ['warsliks-woods', 'frontier-mountains', 'skyfire-mountains', 'howling-stones'],
    hotspots: [
      { name: 'Eastern plains (Warsliks side)', levels: '20-30', note: 'Sparse, open — a druid’s kiting field' },
      { name: 'Sarnak & tiger country', levels: '30-40' },
      { name: 'Scorpiki chasm', levels: '40-50' }
    ],
    dangers: [
      'The shipyard outpost is guarded by mobs in the high 50s (Admiral Tylix, General V`Deers)',
      'Monsters get stronger and more aggressive the farther south and west you go'
    ],
    notes:
      'Open plains running to Kunark’s northern shore, broken by ancient chasms. In classic EQ the boat from the Oasis docked here; the EQL client lists no boat or translocator to the Overthere.',
    mapX: 48, mapY: 16
  },
  {
    id: 'burning-wood',
    name: 'Burning Wood',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 35,
    levelMax: 50,
    connections: ['frontier-mountains', 'dreadlands', 'skyfire-mountains', 'chardok'],
    hotspots: [
      { name: 'Hornet nest (southwest)', levels: '35-42' },
      { name: 'Forest giant town by the crater', levels: '38-46' },
      { name: 'Sarnak fortress (northeast)', levels: '42-50', note: 'Phurzikon (47), Nezekezena (51)' }
    ],
    dangers: ['Meteor craters swallow careless runners', 'Thick forest edges hide wanderers'],
    notes:
      'A once-great forest scarred by falling stars, now home to sarnak, forest giants and fire hornets. The only way into Chardok.',
    mapX: 26, mapY: 36
  },
  {
    id: 'chardok',
    name: 'Chardok',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 45,
    levelMax: 55,
    connections: ['burning-wood'],
    hotspots: [
      { name: 'Outer halls: sarnak & chokidai', levels: '45-52' },
      { name: 'Royal halls', levels: '52-55' },
      { name: 'Overking Bathezid & Queen Velazul Di`zok', levels: `${MAX_LEVEL} raid` }
    ],
    dangers: [
      'Sarnak flee at low health and heal each other through walls',
      'Chokidai see rogues sneaking',
      'The entrance is not the exit — learn the route out first'
    ],
    notes: 'The sarnak war-fortress, home of the Di`zok royal line. Most loot drops from anything in the zone.',
    mapX: 16, mapY: 30
  },
  {
    id: 'skyfire-mountains',
    name: 'Skyfire Mountains',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 45,
    levelMax: 55,
    connections: ['burning-wood', 'the-overthere', 'veeshans-peak'],
    hotspots: [
      { name: 'Wurm & drake slopes', levels: '45-52', note: 'High-level spell drops' },
      { name: 'The Skyfire named cycle', levels: '50-55', note: 'Eldrig the Old (51)' },
      { name: 'Dragon raids: Talendor, Gorenaire, Severilous', levels: `${MAX_LEVEL} raid` }
    ],
    dangers: [
      'Drakes and wyverns social-aggro and summon',
      'Chromodracs dispel in an area',
      'Lava rivers and lakes along the routes'
    ],
    notes:
      'Lava-lit badlands claimed by the dragons of the Ring of Scale. Veeshan’s Peak stands in the middle.',
    mapX: 30, mapY: 14
  },
  {
    id: 'howling-stones',
    name: 'Howling Stones',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 45,
    levelMax: 55,
    connections: ['the-overthere'],
    hotspots: [
      { name: 'Entry halls & golems', levels: '45-50' },
      { name: 'Crypt wings', levels: '50-55', note: 'Undertaker Lord, Golem Master and the other wing bosses' }
    ],
    dangers: [
      'Needs the Key to Charasis quest to enter',
      'Pit traps drop you to the basement; keys to get back in are on your corpse'
    ],
    notes:
      'Charasis, Venril Sathir’s private necromantic retreat, reached from the Overthere. A dungeon crawl for organized groups.',
    mapX: 54, mapY: 23
  },
  {
    id: 'veeshans-peak',
    name: 'Veeshan’s Peak',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 55,
    levelMax: 55,
    connections: ['skyfire-mountains'],
    hotspots: [
      { name: 'Outer drolvarg & skeleton ring', levels: '55', note: 'A drolvarg illusion helps against the skeletons' },
      { name: 'Ring of Scale dragons', levels: `${MAX_LEVEL} raid`, note: 'Phara Dar, Hoshkar, Nexona, Venril Sathir and more' }
    ],
    dangers: [
      'Needs the Defiled Key to the Peak (Sebilis and Veeshan’s Peak key quest)',
      'Wandering dragons can join a fight already in progress'
    ],
    notes:
      'The Ring of Scale’s mountain fortress. EQL: a raid zone with seven bosses — finish the key quest, then click the gate to start the raid version, solo or with a group.',
    mapX: 24, mapY: 10
  },
  // ── The southeast: Emerald Jungle & Trakanon's Teeth ──────
  {
    id: 'emerald-jungle',
    name: 'Emerald Jungle',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 30,
    levelMax: 50,
    connections: ['field-of-bone', 'trakanons-teeth', 'city-of-mist'],
    hotspots: [
      { name: 'Clifftop jungle', levels: '30-38' },
      { name: 'Iksar outcast camps', levels: '35-40' },
      { name: 'Lower jungle', levels: '40-50' }
    ],
    dangers: [
      'Nearly everything is aggressive and sees invisibility',
      'Dark, overgrown and full of ruins — hard to spot what is coming'
    ],
    notes:
      'A sunken jungle below a long cliff, hiding the City of Mist.',
    mapX: 82, mapY: 62
  },
  {
    id: 'city-of-mist',
    name: 'City of Mist',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 30,
    levelMax: 40,
    connections: ['emerald-jungle'],
    hotspots: [
      { name: 'Front yard', levels: '30-36' },
      { name: 'City buildings', levels: '35-40', note: 'Wraith of Jaxion (45)' },
      { name: 'Floating towers', levels: '40+', note: 'Lord Rak`Ashiir (54) and Lord Ghiosk (53)' }
    ],
    dangers: [
      'Gaps in the tower walkways drop you to the city floor',
      'Black reavers keep spawning replacements'
    ],
    notes:
      'Torsis, the old Iksar city whose lord lost faith in Cazic-Thule. EQL: the Torsis lift no longer needs its key, and the Stone Key respects earned achievements for the Palace of Ghiosk door.',
    mapX: 90, mapY: 70
  },
  {
    id: 'trakanons-teeth',
    name: 'Trakanon’s Teeth',
    continent: 'kunark',
    type: 'outdoor',
    levelMin: 20,
    levelMax: 35,
    connections: ['swamp-of-no-hope', 'emerald-jungle', 'old-sebilis'],
    hotspots: [
      { name: 'Jungle frogloks & cockatrices', levels: '20-30' },
      { name: 'Behind the wall by Sebilis', levels: '28-35', note: 'Few wanderers — set up against the wall' },
      { name: 'Hunter and Forager named cycles', levels: '35-50', note: 'Needed for the Key to Sebilis' }
    ],
    dangers: [
      'Trakaraptors and the Trakanasaurus Rex (50) roam',
      'Emperor Ganak’s spirit (60) haunts the ruins'
    ],
    notes:
      'Mountain swamp around the surface ruins of Sebilis. The portal to Old Sebilis lies under the eastern ruins.',
    mapX: 76, mapY: 80
  },
  {
    id: 'old-sebilis',
    name: 'Old Sebilis',
    continent: 'kunark',
    type: 'dungeon',
    levelMin: 45,
    levelMax: 55,
    connections: ['trakanons-teeth'],
    hotspots: [
      { name: 'First bridge & froglok halls', levels: '45-50' },
      { name: 'Deep halls & crypts', levels: '50-55', note: 'Emperor Chottal (60)' },
      { name: 'Trakanon', levels: `${MAX_LEVEL} raid`, note: 'Dragon raid encounter' }
    ],
    dangers: [
      'Needs a Trakanon Idol (Key to Sebilis quest) to enter',
      'The entrance is not the exit — bring a way to port out'
    ],
    notes:
      'The drowned capital of the Iksar Empire, ruined by Trakanon. Some of the best non-raid loot in Kunark.',
    mapX: 84, mapY: 86
  }
];

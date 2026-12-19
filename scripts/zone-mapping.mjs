// Shared app-zone-id -> ordered list of source {file, label} variants, keyed by
// EQ zone shortname. Used by both import-maps.mjs (2D SVG) and
// import-maps-3d.mjs (WebGL wireframe).
//
// The shortnames match the EQ Legends client's own maps/ folder, which is the
// primary source. The client also ships longer-named duplicates for a few zones
// (northro.txt alongside nro.txt, toxxulia.txt alongside tox.txt); those are
// alternate packs, not what the engine loads — always key on the shortname.
// Per-zone entries pick the CLASSIC layout by hand (e.g. freportw/n/e,
// qeynos2/qeynos) — do not bulk-glob the folder.

export const MAPPING = {
  qeynos: [
    { file: 'qeynos2', label: 'North Qeynos' },
    { file: 'qeynos', label: 'South Qeynos' }
  ],
  'surefall-glade': [{ file: 'qrg', label: 'Surefall Glade' }],
  halas: [{ file: 'halas', label: 'Halas' }],
  rivervale: [{ file: 'rivervale', label: 'Rivervale' }],
  freeport: [
    { file: 'freportw', label: 'West Freeport' },
    { file: 'freportn', label: 'North Freeport' },
    { file: 'freporte', label: 'East Freeport' }
  ],
  neriak: [
    { file: 'neriaka', label: 'Foreign Quarter' },
    { file: 'neriakb', label: 'Commons' },
    { file: 'neriakc', label: 'Third Gate' }
  ],
  grobb: [{ file: 'grobb', label: 'Grobb' }],
  oggok: [{ file: 'oggok', label: 'Oggok' }],
  'qeynos-hills': [{ file: 'qeytoqrg', label: 'Qeynos Hills' }],
  blackburrow: [{ file: 'blackburrow', label: 'Blackburrow' }],
  everfrost: [{ file: 'everfrost', label: 'Everfrost Peaks' }],
  permafrost: [{ file: 'permafrost', label: 'Permafrost Keep' }],
  'west-karana': [{ file: 'qey2hh1', label: 'West Karana' }],
  'north-karana': [{ file: 'northkarana', label: 'North Karana' }],
  'east-karana': [{ file: 'eastkarana', label: 'East Karana' }],
  'south-karana': [{ file: 'southkarana', label: 'South Karana' }],
  splitpaw: [{ file: 'paw', label: 'Splitpaw Lair' }],
  highpass: [{ file: 'highpass', label: 'Highpass Hold' }],
  highkeep: [{ file: 'highkeep', label: 'HighKeep' }],
  kithicor: [{ file: 'kithicor', label: 'Kithicor Forest' }],
  'misty-thicket': [{ file: 'misty', label: 'Misty Thicket' }],
  runnyeye: [{ file: 'runnyeye', label: 'Runnyeye Citadel' }],
  'gorge-of-king-xorbb': [{ file: 'beholder', label: 'Gorge of King Xorbb' }],
  'west-commonlands': [{ file: 'commons', label: 'West Commonlands' }],
  'east-commonlands': [{ file: 'ecommons', label: 'East Commonlands' }],
  befallen: [{ file: 'befallen', label: 'Befallen' }],
  nektulos: [{ file: 'nektulos', label: 'Nektulos Forest' }],
  lavastorm: [{ file: 'lavastorm', label: 'Lavastorm Mountains' }],
  najena: [{ file: 'najena', label: 'Najena' }],
  'soluseks-eye': [{ file: 'soldunga', label: 'Solusek’s Eye' }],
  'nagafens-lair': [{ file: 'soldungb', label: 'Nagafen’s Lair' }],
  'north-ro': [{ file: 'nro', label: 'North Ro' }],
  oasis: [{ file: 'oasis', label: 'Oasis of Marr' }],
  'south-ro': [{ file: 'sro', label: 'South Ro' }],
  innothule: [{ file: 'innothule', label: 'Innothule Swamp' }],
  'upper-guk': [{ file: 'guktop', label: 'Upper Guk' }],
  'lower-guk': [{ file: 'gukbottom', label: 'Lower Guk' }],
  feerrott: [{ file: 'feerrott', label: 'The Feerrott' }],
  'cazic-thule': [{ file: 'cazicthule', label: 'Cazic-Thule' }],
  'rathe-mountains': [{ file: 'rathemtn', label: 'Rathe Mountains' }],
  'lake-rathetear': [{ file: 'lakerathe', label: 'Lake Rathetear' }],
  arena: [{ file: 'arena', label: 'The Arena' }],
  'ocean-of-tears': [{ file: 'oot', label: 'Ocean of Tears' }],
  kelethin: [{ file: 'gfaydark', label: 'Greater Faydark (Kelethin platforms)' }],
  felwithe: [
    { file: 'felwithea', label: 'North Felwithe' },
    { file: 'felwitheb', label: 'South Felwithe' }
  ],
  kaladim: [
    { file: 'kaladima', label: 'South Kaladim' },
    { file: 'kaladimb', label: 'North Kaladim' }
  ],
  'ak-anon': [{ file: 'akanon', label: 'Ak’Anon' }],
  'greater-faydark': [{ file: 'gfaydark', label: 'Greater Faydark' }],
  crushbone: [{ file: 'crushbone', label: 'Crushbone' }],
  'lesser-faydark': [{ file: 'lfaydark', label: 'Lesser Faydark' }],
  steamfont: [{ file: 'steamfont', label: 'Steamfont Mountains' }],
  butcherblock: [{ file: 'butcher', label: 'Butcherblock Mountains' }],
  'dagnors-cauldron': [{ file: 'cauldron', label: 'Dagnor’s Cauldron' }],
  unrest: [{ file: 'unrest', label: 'Estate of Unrest' }],
  'kedge-keep': [{ file: 'kedge', label: 'Kedge Keep' }],
  mistmoore: [{ file: 'mistmoore', label: 'Castle Mistmoore' }],
  erudin: [
    { file: 'erudnext', label: 'Erudin' },
    { file: 'erudnint', label: 'Erudin Palace' }
  ],
  paineel: [{ file: 'paineel', label: 'Paineel' }],
  toxxulia: [{ file: 'tox', label: 'Toxxulia Forest' }],
  'kerra-isle': [{ file: 'kerraridge', label: 'Kerra Isle' }],
  // Legends-original zone — the client is the only source that has it
  'new-sebilis-expedition': [{ file: 'newsebexp', label: 'New Sebilisian Expedition' }],
  'eruds-crossing': [{ file: 'erudsxing', label: 'Erud’s Crossing' }],
  'the-warrens': [{ file: 'warrens', label: 'The Warrens' }],
  stonebrunt: [{ file: 'stonebrunt', label: 'Stonebrunt Mountains' }],
  'the-hole': [{ file: 'hole', label: 'The Hole' }],
  'plane-of-fear': [{ file: 'fearplane', label: 'Plane of Fear' }],
  'plane-of-hate': [
    { file: 'hateplane', label: 'Plane of Hate (classic)' },
    { file: 'hateplaneb', label: 'Plane of Hate (revamp)' }
  ],
  'plane-of-sky': [{ file: 'airplane', label: 'Plane of Sky' }],
  // ── Antonica additions (2026-10 / 2026-12) ──
  'temple-of-solusek-ro': [{ file: 'soltemple', label: 'Temple of Solusek Ro' }],
  // Nektropos zones ship as .eqg (no .s3d), so they get 2D/3D maps but no solid mesh
  'lake-nerius': [{ file: 'lakenerius', label: 'Lake Nerius' }],
  'nektropos-castle': [{ file: 'nektropos', label: 'Nektropos Castle' }],
  'nektropos-undercrofts': [{ file: 'nektrunder', label: 'Nektropos Undercrofts' }],
  // ── Rulers of Kunark ──
  cabilis: [
    { file: 'cabeast', label: 'East Cabilis' },
    { file: 'cabwest', label: 'West Cabilis' }
  ],
  'field-of-bone': [{ file: 'fieldofbone', label: 'Field of Bone' }],
  'lake-of-ill-omen': [{ file: 'lakeofillomen', label: 'Lake of Ill Omen' }],
  'swamp-of-no-hope': [{ file: 'swampofnohope', label: 'Swamp of No Hope' }],
  'warsliks-woods': [{ file: 'warslikswood', label: 'Warsliks Woods' }],
  'kurns-tower': [{ file: 'kurn', label: 'Kurn’s Tower' }],
  'timorous-deep': [{ file: 'timorous', label: 'Timorous Deep' }],
  // client zone 84 "firiona" is named Tomar's Terrorfields in EQL
  'tomars-terrorfields': [{ file: 'firiona', label: 'Tomar’s Terrorfields' }],
  'frontier-mountains': [{ file: 'frontiermtns', label: 'Frontier Mountains' }],
  dalnir: [{ file: 'dalnir', label: 'Dalnir' }],
  kaesora: [{ file: 'kaesora', label: 'Kaesora' }],
  'trakanons-teeth': [{ file: 'trakanon', label: 'Trakanon’s Teeth' }],
  'the-overthere': [{ file: 'overthere', label: 'The Overthere' }],
  'emerald-jungle': [{ file: 'emeraldjungle', label: 'Emerald Jungle' }],
  'mines-of-nurga': [{ file: 'nurga', label: 'Mines of Nurga' }],
  'temple-of-droga': [{ file: 'droga', label: 'Temple of Droga' }],
  dreadlands: [{ file: 'dreadlands', label: 'The Dreadlands' }],
  'city-of-mist': [{ file: 'citymist', label: 'City of Mist' }],
  'burning-wood': [{ file: 'burningwood', label: 'Burning Wood' }],
  'karnors-castle': [{ file: 'karnor', label: 'Karnor’s Castle' }],
  'skyfire-mountains': [{ file: 'skyfire', label: 'Skyfire Mountains' }],
  'howling-stones': [{ file: 'charasis', label: 'Howling Stones' }],
  chardok: [{ file: 'chardok', label: 'Chardok' }],
  'old-sebilis': [{ file: 'sebilis', label: 'Old Sebilis' }],
  'veeshans-peak': [{ file: 'veeshan', label: 'Veeshan’s Peak' }]
};

/**
 * `--only id1,id2` limits an importer run to those app zone ids, so adding zones
 * doesn't rewrite every existing output. Returns null when the flag is absent.
 */
export function onlyZones(argv) {
  const i = argv.indexOf('--only');
  if (i === -1) return null;
  const ids = new Set((argv[i + 1] ?? '').split(',').map((s) => s.trim()).filter(Boolean));
  for (const id of ids) {
    if (!(id in MAPPING)) throw new Error(`--only: no MAPPING entry for "${id}"`);
  }
  return ids;
}

/** positional (non-flag) arguments, skipping the values of `--only` / `--epsilon` */
export function positionalArgs(argv) {
  const out = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--only' || argv[i] === '--epsilon') i++;
    else if (!argv[i].startsWith('--')) out.push(argv[i]);
  }
  return out;
}

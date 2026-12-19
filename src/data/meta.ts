export const DATA_VERSION = '0.7.0 — Rulers of Kunark (client build 2026-12-15, patches through 2026-12-10)';

/** Level cap. 50 at launch (2026-07-28); 55 since Rulers of Kunark (2026-12-08). */
export const MAX_LEVEL = 55;

export const DISCLAIMER =
  'EverQuest Legends went live on July 28, 2026 and added the Rulers of Kunark expansion on December 8, 2026. It patches weekly, so zone levels, class rules, and loot tables still move. ' +
  'This is an unofficial fan-made companion; it is not affiliated with Daybreak Game Company or Game Jawn. ' +
  'Game data files live in src/data and are easy to edit as the game evolves.';

export const SOURCES = [
  { label: 'Official site', url: 'https://everquestlegends.com/' },
  { label: 'Official patch notes', url: 'https://www.everquestlegends.com/patch-notes' },
  { label: 'EQL Wiki', url: 'https://eqlwiki.com/' },
  { label: 'EQProgression Legends FAQ', url: 'https://www.eqprogression.com/legends/faq/' },
  // maps come from the client's own maps/ folder; Brewall still covers the
  // handful of dungeons the client ships no map for
  { label: 'Zone maps by Brewall (fallback zones)', url: 'https://www.eqmaps.info/' }
];

# EQL Companion

An unofficial fan-made companion app for **[EverQuest Legends](https://everquestlegends.com/)** — the reimagined classic Norrath from Daybreak and Game Jawn, live since July 28, 2026, with the Rulers of Kunark expansion since December 8, 2026.

Set up your character (race, class trio, level) once, and every page personalizes itself: where to hunt, what to kill, which quests pay, and the exact hotbuttons to build before you pull.

**Live app:** https://eql.quest

![Zone atlas with real map geometry](docs/screenshot-atlas.png)

## Features

- **🗺 Atlas** — all 97 zones across Antonica, Faydwer, Odus, Kunark, and the Planes (the launch world, Nektropos, and Rulers of Kunark) with level ranges, hunting camps, dangers, and connection graphs. Zone maps render real geometry straight from the EverQuest Legends client's own map files as **aged parchment charts** — sepia ink, paper grain, compass rose, and title cartouche in the spirit of the classic [EQ Atlas](https://eqatlas.ca/atlas.html) — with pan/zoom, POI label filtering, multi-district city maps, and clickable zone-line exits.
- **⚔ Races & Classes** — 16 races, 16 classes, and a combo explorer that grades any trio of EQL's 3-class system for role coverage (tank / healer / CC / pull / pets). Every class links to a **detail page with its full spell/song list** (~1,900 spells through the Kunark era harvested from the EQL Wiki — auto-granted vs. vendor vs. drop/quest sources), **skill tables** (trained vs. auto, caps through 50 and to the level-55 cap), and **complete AA tables** (class, archetype, general, and special).
- **🐉 Bestiary** — 174 curated named monsters (Kunark and Nektropos included), raid targets, and famous camps with levels, locations, and the loot that made them legends.
- **✉ Quest Guide** — repeatable XP turn-ins, iconic item quests, all 16 Kunark class epics, and the Half Dark Elf unlock chain, gated by level, race alignment (trolls need not apply to Qeynos), and class.
- **⌨ Macro Guide** — 41 classic social macros, including one-button cross-class rotations only possible with multiclassing (shaman slow → shadow knight lifetap, one hotkey).
- **🛡 Stances & Invocations** — all 10 melee stances, 11 magic invocations, and the new Kunark Artes (EQL's replacement for disciplines), filtered to your trio with the multiclass scaling formulas computed for your combo.
- **🌀 Travel Guide** — the complete port network (druid rings/circles, wizard gates/portals, evacs, planar ports), the translocators into Kunark, plus the new Rituals system, color-coded by what your combo can cast at its current level.
- **📖 Systems Handbook** — AAs from level 1, Exaltation gear customization, tradeskill rules and formulas, instances & picks, deities, loadout gear sets, and the Kunark systems (Reincarnation, Auction House, +11, Collections, Aliases, Artes, Dungeon Crawls).
- **⚖ Faction Guide** — 31 significant factions (classic, Kunark, and Nektropos) with home zones, raise methods, rivalries, and banker gotchas, personalized to your race (home turf vs. KOS risk) — plus EQL's faction-achievement and race-unlock changes.
- **🕯 Lore & History** — the five ages of Norrath as a timeline, all 16 gods with domains and followers (linked to their visitable planes), 24 figures of note behind the zones, and a personalized "your place in the world" origin for your race.
- **📜 Progression Guide** — a band-by-band roadmap from the newbie yard through the planar endgame and on to Kunark's cap at 55.
- **🧭 Personal Advisor** — ranked hunting zones (level fit + walking distance from your home city + build durability + faction warnings), build analysis, quests worth doing now, named mobs in reach, and next milestones.
- **Installable PWA** — works offline, full map data included (~9 MB), multiple characters stored locally in your browser.

![Personalized advisor](docs/screenshot-advisor.png)

## Development

```bash
npm install
npm run dev        # dev server with hot reload
npm test           # vitest — data integrity + advisor logic (134 tests)
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

Built with Vite + React 19 + TypeScript (strict), `react-router-dom`, and `vite-plugin-pwa`. No backend — character profiles live in `localStorage`.

## Editing game data

The game patches weekly and data will shift. Everything lives in typed, hand-editable files:

| File | Contents |
|---|---|
| `src/data/zones/*.ts` | zones: level ranges, connections, hotspots, dangers |
| `src/data/races.ts` / `classes.ts` | races, classes, legal primary classes, roles |
| `src/data/monsters.ts` / `quests.ts` | bestiary and quest guide |
| `src/data/macros.ts` | macro guide |
| `src/data/abilities.ts` | stances & invocations |
| `src/data/travel.ts` | port network & travel spells |
| `src/data/factions.ts` | faction guide |
| `src/data/lore.ts` | lore guide: eras, deities, figures, race origins |
| `src/data/classdata/*.json` | per-class spells, skills, AAs (generated — see below) |
| `src/data/progression.ts` | level-band leveling guide |

Run `npm test` after editing — integrity tests verify every cross-reference (zone connections, class ids, map coverage).

### Refreshing spells, skills & AAs

Per-class spell lists, skill caps, and AA tables are harvested from the [EQL Wiki](https://eqlwiki.com/) class pages and the Alternate Advancement page:

```bash
node scripts/import-classdata.mjs
```

This regenerates `src/data/classdata/*.json` (one lazy-loaded chunk per class plus `shared-aa.json`). Re-run it whenever the wiki gets a content pass — sparse classes (e.g. Ranger skills) fill in automatically as editors do.

Then top up the 16 autogranted **Unbound** class AAs, which the wiki only covers for 10 classes:

```bash
node scripts/import-unbound-aas.mjs   # reads the client's dbstr_us.txt
```

It merges rather than overwrites — a wiki description with real per-rank numbers wins over the client's placeholder string, and every one of the 16 is flagged `autogranted` so the AA advisor stops offering it as a purchase.

### Growing the item catalog

`src/data/gear.ts` is hand-curated prose; two scripts keep it honest and point at what is missing:

```bash
node scripts/import-items.mjs      # re-check curated stats against the wiki
node scripts/discover-items.mjs    # rank uncurated classic items per slot
```

Both are report-only (`docs/reports/item-import.md`, `docs/reports/item-candidates.md`) and never rewrite `gear.ts`. `discover-items` walks Category:Items ∩ Category:Classic Era, keeps only items that drop in a zone the Atlas actually ships, and ranks what is left by how much a curated entry would add. Use `--slot NECK` to focus one slot.

### Refreshing map geometry

Zone maps are imported from the game client's own `maps/` folder, which is
refreshed every patch and is the only source that covers Legends-original zones:

```bash
# defaults to D:\EverQuest Legends\maps
node scripts/import-maps.mjs [<maps-folder>] [--epsilon <n>]
```

This regenerates `src/data/maps/*.json` (one lazy-loaded chunk per zone).

## Verification scripts

`scripts/verify-app.mjs`, `verify-maps.mjs`, `verify-guides.mjs`, `verify-macros.mjs`, and `verify-systems.mjs` drive the built app in headless Chrome (via `puppeteer-core` and a local Chrome install) and assert end-to-end behavior — run any of them against `npm run preview`:

```bash
node scripts/verify-app.mjs http://localhost:4173 ./shots
```

## Credits & disclaimer

- Zone geometry from the **EverQuest Legends client**; POI labels and the few dungeons the
  client ships no map for come from **Brewall** — [eqmaps.info](https://www.eqmaps.info/)
- Game facts sourced from the [official site](https://everquestlegends.com/), [EQL Wiki](https://eqlwiki.com/), and [EQProgression](https://www.eqprogression.com/legends/faq/)
- This is an unofficial fan project, not affiliated with or endorsed by Daybreak Game Company or Game Jawn. EverQuest is a registered trademark of Daybreak Game Company LLC. Monster, quest, and zone details follow classic EverQuest (which EQL recreates) except where Legends is known to diverge, and shift as the game patches.

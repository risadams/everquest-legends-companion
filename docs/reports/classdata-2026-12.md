# Class data refresh: Rulers of Kunark (2026-12-19)

Re-harvest of `src/data/classdata/*.json` from eqlwiki.com (`node scripts/import-classdata.mjs`),
then the client passes against `C:\EverQuest Legends` (client patched 2026-12-14):
`import-spells.mjs --write`, `import-spell-icons.mjs`, `import-unbound-aas.mjs`.
Baseline is the 2026-08-04 harvest (commit `d8427a6`).

## Scraper changes the wiki forced

- **Spell rows moved to a new template.** Class pages now use `{{KhazamSpellRow}}` instead of
  `{{RadSpellRow2}}`. It has `effects=` where the old one had `max=`, and it has no
  `description=` at all. The importer accepts both. The effects text goes into `maxEffect`, which
  the class page already shows when a spell has no description.
- **Descriptions and sources are kept.** 572 of 1,928 wiki rows leave `location=` empty, and no
  row has a description now. When the wiki value is empty, the importer keeps the previous
  harvest's description and source for that spell, matched by name. A non-empty wiki value still
  wins. Of the 437 Kunark-era spells, 422 have no source on the wiki. They show as "?" on the
  class page, not as "Special".
- **Skill tables without a Trained column.** The Shadow Knight combat table is now
  Level / Skill / Cap at level 50. Without a fix, 19 skills would have been lost.
- **Special AAs (Reincarnation) use a different layout.** The table is Name / Rank I / Rank II /
  Rank III / Description / Hotkey. Those columns hold per-rank values, not costs. The rows are
  imported as earned AAs (`autogranted`, cost 0), with the per-rank values and the rank-3
  activated ability written into the description.
- **AA cost strings like `2/3/4/5/6; Ranks 1–5`** are padded with `?` up to the rank count, for
  example `2/3/4/5/6/?/?/?`. The advisor then treats ranks 6 to 8 as unknown rather than repeating
  the last price.
- The importer also strips `&nbsp;`, `{{!}}` and `[url label]` links, and waits 1 second between
  requests.

## Counts per class

Spells 51-55 are the new levels below the cap. Spells 56-60 are the wiki's rows above the cap.
The 2026-12-08 patch notes say each 2 spell ranks lower a spell's required level by 1 (rank 10
is 5 levels lower), so a level-55 character can work toward these spells. The class page marks
them with a "56+" badge and its level filter now goes up to 60.

| class | spells before | spells after | 51-55 | 56-60 | skills | class AAs |
|---|--:|--:|--:|--:|--:|--:|
| bard | 61 | 92 | 14 | 17 | 32 → 35 | 7 → 7 |
| beastlord | 75 | 112 | 19 | 17 | 20 → 28 | 5 → 6 |
| berserker | 0 | 0 | 0 | 0 | 13 → 16 | 4 → 4 |
| cleric | 165 | 212 | 21 | 28 | 20 → 23 | 6 → 6 |
| druid | 192 | 241 | 21 | 22 | 25 → 26 | 3 → 3 |
| enchanter | 191 | 236 | 25 | 20 | 23 → 24 | 1 → 2 |
| magician | 157 | 204 | 26 | 21 | 13 → 24 | 5 → 5 |
| monk | 0 | 0 | 0 | 0 | 30 → 33 | 5 → 7 |
| necromancer | 143 | 180 | 19 | 17 | 24 → 24 | 5 → 6 |
| paladin | 71 | 86 | 7 | 8 | 31 → 34 | 7 → 6 |
| ranger | 66 | 83 | 9 | 8 | 5 → 40 | 4 → 4 |
| rogue | 0 | 0 | 0 | 0 | 28 → 32 | 6 → 6 |
| shadow-knight | 68 | 87 | 9 | 9 | 30 → 34 | 6 → 5 |
| shaman | 163 | 199 | 16 | 20 | 23 → 25 | 2 → 4 |
| warrior | 0 | 0 | 0 | 0 | 27 → 32 | 6 → 7 |
| wizard | 142 | 196 | 24 | 27 | 23 → 24 | 5 → 5 |
| **total** | **1494** | **1928** | **210** | **214** | **367 → 454** | **77 → 83** |

Shared AAs: general 30 → 34, archetype 34 → 38, special 1 → 35.

## Spell changes at levels 1-50

- New: druid Ring/Circle of the Combines, Ro's Fiery Sundering, Wind of the South/North,
  Zephyr: Combines; wizard Combine Gate/Portal, Translocate: Combine; magician Dimensional Pocket
  (6); beastlord Languid Pace (35); Lifebite for necromancer (8) and shadow knight (10), from the
  2026-09-01 patch.
- Changed: shadow knight Lifespike moved from level 8 to level 5.
- Gone from the wiki: cleric Temperance and Blessing of Temperance; magician Summon Orb.

## AA changes, checked against the patch notes

| patch | change | in data |
|---|---|---|
| 2026-09-01 | Valiant Steed and Abyssal Steed removed | The wiki still lists both, marked "This AA has been removed". The importer drops them. |
| 2026-09-01 | Full Potential auto-granted at 50 | General AA, flagged `autogranted`. |
| 2026-09-15 | Master of All is a single rank costing 10 | Archetype, ranks 1, cost 10. |
| 2026-09-22 | Point Blank Fire (RNG/MNK/ROG/BER) | Archetype, flagged `autogranted`. |
| 2026-09-22 | Widened Perception (+1 loadout) | General AA. |
| 2026 | Strike As One (beastlord) | Beastlord class AA, level 35, cost 6. |
| 2026 | Harm Touch ranks 9-10 add a DoT; Leech Touch passive | Harm Touch has 10 ranks and its description mentions the DoT. Leech Touch is a 1-rank passive. |
| 2026 | Lay on Hands, 10 ranks | Paladin, cost 0. |
| 2026-10-22 | Rampage rank 2 at level 40 (WAR/BER) | The archetype Rampage description lists ranks 2-4 at levels 40, 50 and 55. |
| RoK | Reincarnation AAs (16 class, 16 race including Half Dark Elf, 2 completionist) and Banestrike | Special AAs, flagged earned. |

Other new class AAs: monk Distant Strike (51) and Technique of Master Wu (51); warrior Living
Shield (51); necromancer Theft of Life; shaman Rabid Bear and Virulent Paralysis; enchanter
Trickster's Misdirection; cleric Innate Divine Healing. Berserker "Tireless Spirit" is now
"Tireless Sprint".

Unbound AAs: all 16 are kept from the wiki and flagged by `import-unbound-aas.mjs`. Ten now list
4 ranks, with a fourth rank granted at 55. The wiki has numbers for that rank for necromancer,
shadow knight, shaman and warrior; the other six show `?`.

## Client cross-check (spells_us.txt, 2026-12-14 build)

- The file has 192 fields now (173 in July). I scored each column against the curated values.
  Range (4), cast (8), recast (10), mana (14), resist (29) and the per-class level run (36-51)
  have not moved. **The spellbook icon moved from field 75 to field 76**: all 496 curated icons
  match at 76. `import-spells.mjs` now reads 76 and fails if Blast of Cold's icon is not 56. It
  also checks a Kunark row: Lure of Frost, wizard 52, 252 mana.
- Result: **0 level and 0 mana corrections across 1,920 spells**, so the wiki's Kunark rows match
  the client exactly. 1,919 of 1,920 got an icon. 8 curated spells have no client row for that
  class (the same as before). The "Live superset" list now goes up to level 60: 815 rows, not
  added.
- `import-spell-icons.mjs`: the current ImageMagick reads the TGA sheets with a +0+256 page
  offset, which made `-crop` return blank cells (a 14 KB sprite of mostly empty icons). The fix is
  `+repage` before the crop. The sprite has 149 icons, 71 KB, checked by eye.

## Not verified or left out

- Where Kunark spells come from: the wiki leaves it blank for 422 of 437.
- The wiki's Kunark stance, invocation and Arte rows are marked as pre-release information.
- The wiki has no fourth-rank numbers yet for six Unbound AAs (bard, cleric, magician, ranger,
  rogue, wizard).
- Disciplines: the Berserker, Monk, Rogue and Ranger pages now have discipline tables. The
  classdata model has no slot for them, so they were not imported. Follow-up.

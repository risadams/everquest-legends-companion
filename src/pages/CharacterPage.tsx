import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RACES, RACE_BY_ID } from '../data/races';
import { CLASSES, CLASS_BY_ID } from '../data/classes';
import { buildName } from '../data/buildNames';
import { LORE_DEITIES } from '../data/lore';
import { useCharacters } from '../context/CharacterContext';
import { newCharacterId } from '../lib/storage';
import {
  recommendZones,
  roleCoverage,
  nextMilestones,
  recommendQuests,
  huntTargets,
  deityAdvice
} from '../lib/advisor';
import { ZONE_BY_ID } from '../data/zones';
import { FitBadge } from '../components/ZoneCard';
import {
  loadClassData,
  loadSharedAa,
  spellSource,
  SPELL_SOURCE_LABELS,
  castLabel,
  ownKey,
  isAutoGranted,
  spellOwned,
  type AaRow,
  type SharedAa,
  type SpellRow
} from '../lib/classdata';
import { suggestAAs, parseSpentCost } from '../lib/aa';
import {
  downloadCharacters,
  parseCharacterImport,
  encodeShare,
  decodeShare
} from '../lib/characterIo';
import { CharacterSheet } from '../components/CharacterSheet';
import { SpellIcon } from '../components/SpellIcon';
import type { CharacterProfile } from '../data/types';
import { MAX_LEVEL } from '../data/meta';

function sourceBadge(s: SpellRow): string {
  const kind = spellSource(s);
  return kind === 'auto' ? 'gold' : kind === 'vendor' ? '' : kind === 'drop' ? 'warn' : 'blue';
}

function SpellsComingUp({ character }: { character: CharacterProfile }) {
  const { toggleOwned } = useCharacters();
  const [byClass, setByClass] = useState<
    Array<{ classId: string; className: string; spells: SpellRow[] }> | null
  >(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let live = true;
    Promise.all(
      character.classIds.map(async (id) => {
        const data = await loadClassData(id);
        return { classId: id, className: CLASS_BY_ID[id]?.name ?? id, spells: data?.spells ?? [] };
      })
    ).then((rows) => {
      if (live) setByClass(rows);
    });
    return () => {
      live = false;
    };
  }, [character.classIds]);

  const hi = showAll ? MAX_LEVEL : Math.min(MAX_LEVEL, character.level + 4);
  const owned = useMemo(() => new Set(character.ownedSpells ?? []), [character.ownedSpells]);
  const upcoming = useMemo(() => {
    if (!byClass) return null;
    const items: Array<{ className: string; spell: SpellRow }> = [];
    for (const c of byClass) {
      for (const s of c.spells) {
        if (s.level > character.level && s.level <= hi && !spellOwned(s, character.level, owned)) {
          items.push({ className: c.className, spell: s });
        }
      }
    }
    items.sort(
      (a, b) => a.spell.level - b.spell.level || a.spell.name.localeCompare(b.spell.name)
    );
    return items;
  }, [byClass, character.level, hi, owned]);

  const multi = character.classIds.length > 1;

  return (
    <section>
      <h3>
        Spells coming up{' '}
        <span className="small muted">
          {character.level >= MAX_LEVEL ? '(at level cap)' : `(levels ${character.level + 1}–${hi})`}
        </span>
      </h3>
      {!upcoming && <p className="muted small">Loading your spell lines…</p>}
      {upcoming && upcoming.length === 0 && (
        <p className="small muted">
          {character.level >= MAX_LEVEL
            ? 'You’re at the cap — every spell in your combo is already available.'
            : owned.size > 0
              ? 'Nothing new to pick up in the next few levels — you’re caught up. Check off more on your class pages.'
              : 'Nothing new in the next few levels — keep hunting, then check back.'}
        </p>
      )}
      {upcoming && upcoming.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table className="data">
            <thead>
              <tr>
                <th title="Owned">✓</th>
                <th></th>
                <th>Lv</th>
                <th>Spell</th>
                {multi && <th>Class</th>}
                <th>Cast</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map(({ className, spell }, i) => {
                const auto = isAutoGranted(spell);
                return (
                <tr key={`${spell.name}-${className}-${i}`}>
                  <td>
                    <input
                      type="checkbox"
                      checked={false}
                      disabled={auto}
                      onChange={() => toggleOwned('spell', ownKey(spell.name))}
                      title={auto ? `Auto-granted at level ${spell.level}` : 'Mark owned'}
                      aria-label={`Owned: ${spell.name}`}
                    />
                  </td>
                  <td><SpellIcon index={spell.icon} title={spell.name} size={26} /></td>
                  <td>{spell.level}</td>
                  <td
                    style={{ color: 'var(--gold)', cursor: 'help' }}
                    title={`${spell.description || spell.maxEffect}${spell.school ? ` — ${spell.school}` : ''}`}
                  >
                    {spell.name}
                  </td>
                  {multi && <td className="small">{className}</td>}
                  <td className="small">{castLabel(spell.castMs)}</td>
                  <td>
                    {spell.source ? (
                      <span className={`badge ${sourceBadge(spell)}`} title={spell.source}>
                        {SPELL_SOURCE_LABELS[spellSource(spell)]}
                      </span>
                    ) : (
                      <span className="muted small" title="The wiki does not list where this spell comes from yet">
                        ?
                      </span>
                    )}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {character.level < MAX_LEVEL && (
        <p className="small">
          <button onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Show just the next few levels' : `Show everything to level ${MAX_LEVEL}`}
          </button>
        </p>
      )}
    </section>
  );
}

function CharacterForm({
  initial,
  onSave,
  onCancel
}: {
  initial?: CharacterProfile;
  onSave: (c: CharacterProfile) => void;
  onCancel?: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [raceId, setRaceId] = useState(initial?.raceId ?? 'human');
  const [classIds, setClassIds] = useState<string[]>(initial?.classIds ?? []);
  const [level, setLevel] = useState(initial?.level ?? 1);
  const [aaPoints, setAaPoints] = useState(initial?.aaPoints ?? 0);
  const [deityId, setDeityId] = useState(initial?.deityId ?? '');

  const race = RACE_BY_ID[raceId];
  const primary = classIds[0];

  function toggleClass(id: string) {
    setClassIds((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      const max = 3;
      if (prev.length >= max) return prev;
      // First pick must be a legal primary for the race.
      if (prev.length === 0 && !race.allowedPrimaryClasses.includes(id)) return prev;
      return [...prev, id];
    });
  }

  const canSave = name.trim().length > 0 && classIds.length >= 1 && level >= 1 && level <= MAX_LEVEL;

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>{initial ? `Edit ${initial.name}` : 'New character'}</h3>
      <div className="filter-bar">
        <input
          placeholder="Character name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          value={raceId}
          onChange={(e) => {
            setRaceId(e.target.value);
            setClassIds([]);
          }}
        >
          {RACES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <label className="small muted">
          Level{' '}
          <input
            type="number"
            min={1}
            max={MAX_LEVEL}
            value={level}
            onChange={(e) => setLevel(Math.max(1, Math.min(MAX_LEVEL, Number(e.target.value) || 1)))}
            style={{ width: '4.5rem' }}
          />
        </label>
        <label className="small muted">
          Unspent AA{' '}
          <input
            type="number"
            min={0}
            max={999}
            value={aaPoints}
            onChange={(e) => setAaPoints(Math.max(0, Math.min(999, Number(e.target.value) || 0)))}
            style={{ width: '4.5rem' }}
          />
        </label>
        <select
          value={deityId}
          onChange={(e) => setDeityId(e.target.value)}
          aria-label="Deity"
          title="Deity choice colors factions, worshiper gear, and a few quest lines"
        >
          <option value="">— agnostic —</option>
          {LORE_DEITIES.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} · {d.epithet}
            </option>
          ))}
        </select>
      </div>

      <p className="small muted" style={{ marginBottom: '0.2rem' }}>
        Classes (pick 1–3; your <strong>first pick is your primary</strong> and must be legal for{' '}
        {race.name}
        {level < 10 && classIds.length >= 2
          ? ' — note: the third class unlocks in-game at level 10'
          : ''}
        ):
      </p>
      <div className="chip-row">
        {CLASSES.map((c) => {
          const selected = classIds.includes(c.id);
          const isPrimarySlot = classIds.length === 0;
          const disabled =
            !selected &&
            ((isPrimarySlot && !race.allowedPrimaryClasses.includes(c.id)) || classIds.length >= 3);
          return (
            <button
              key={c.id}
              className={selected ? 'active' : ''}
              disabled={disabled}
              style={disabled ? { opacity: 0.35 } : undefined}
              onClick={() => toggleClass(c.id)}
            >
              {selected && classIds[0] === c.id ? '★ ' : ''}
              {c.name}
            </button>
          );
        })}
      </div>
      {primary && (
        <p className="small muted">
          Primary: <strong>{CLASS_BY_ID[primary].name}</strong>
          {classIds.length > 1 &&
            ` · also ${classIds.slice(1).map((c) => CLASS_BY_ID[c].name).join(' and ')}`}
        </p>
      )}
      {/* the trio's name updates live as classes are picked */}
      {buildName(classIds) && (
        <p className="small" data-build-preview>
          Build: <strong style={{ color: 'var(--gold)' }}>{buildName(classIds)}</strong>
        </p>
      )}
      <div className="filter-bar">
        <button
          className="primary"
          disabled={!canSave}
          onClick={() =>
            onSave({
              ...initial,
              id: initial?.id ?? newCharacterId(),
              name: name.trim(),
              raceId,
              classIds,
              level,
              aaPoints,
              deityId: deityId || undefined
            })
          }
        >
          Save character
        </button>
        {onCancel && <button onClick={onCancel}>Cancel</button>}
      </div>
    </div>
  );
}

function AaAdvisor({ character }: { character: CharacterProfile }) {
  const [classAas, setClassAas] = useState<Array<{ className: string; aas: AaRow[] }> | null>(null);
  const [shared, setShared] = useState<SharedAa | null>(null);

  useEffect(() => {
    let live = true;
    Promise.all(
      character.classIds.map(async (id) => {
        const data = await loadClassData(id);
        return { className: CLASS_BY_ID[id]?.name ?? id, aas: data?.aas ?? [] };
      })
    ).then((rows) => {
      if (live) setClassAas(rows);
    });
    loadSharedAa().then((s) => {
      if (live) setShared(s);
    });
    return () => {
      live = false;
    };
  }, [character.classIds]);

  const suggestions = useMemo(() => {
    if (!classAas || !shared) return null;
    return suggestAAs(character, classAas, shared, 9);
  }, [character, classAas, shared]);

  // where the points went: sum per-rank costs across everything purchased
  const invested = useMemo(() => {
    if (!classAas || !shared) return null;
    const ranks = character.aaRanks ?? {};
    const byKey = new Map<string, AaRow>();
    for (const c of classAas) for (const a of c.aas) byKey.set(ownKey(a.name), a);
    for (const a of [...shared.general, ...shared.archetype, ...shared.special]) {
      byKey.set(ownKey(a.name), a);
    }
    let points = 0;
    let totalRanks = 0;
    let lines = 0;
    let hasUnknown = false;
    for (const [key, n] of Object.entries(ranks)) {
      if (n <= 0) continue;
      lines++;
      totalRanks += n;
      const row = byKey.get(key);
      const cost = row ? parseSpentCost(row.cost, n) : null;
      if (cost === null) hasUnknown = true;
      else points += cost;
    }
    return { points, totalRanks, lines, hasUnknown };
  }, [character.aaRanks, classAas, shared]);

  // the launch "Unbound" lines: already yours, so they are worth naming but
  // never worth suggesting
  const granted = useMemo(
    () =>
      (classAas ?? []).flatMap(({ className, aas }) =>
        aas.filter((a) => a.autogranted).map((a) => ({ className, aa: a }))
      ),
    [classAas]
  );

  const points = character.aaPoints ?? 0;

  return (
    <section data-aa-advisor>
      <h3>Spend your AA points</h3>
      <p className="small muted" style={{ margin: '0.2rem 0 0.5rem' }}>
        {points > 0 ? (
          <>
            <span className="badge gold">{points} unspent</span> — the advisor ranks your combo’s
            signature class lines and the shared picks that fit your roles.
          </>
        ) : (
          'No points banked right now — here’s what to save for. AA XP accrues from level 1 in EQL.'
        )}
      </p>
      {invested && invested.lines > 0 && (
        <p className="small" data-aa-invested>
          <span className="badge blue">
            {invested.hasUnknown ? '≥' : ''}
            {invested.points} pts invested
          </span>{' '}
          across {invested.lines} AA line{invested.lines === 1 ? '' : 's'} ({invested.totalRanks}{' '}
          rank{invested.totalRanks === 1 ? '' : 's'}) — track ranks on your class pages’ AA tab.
        </p>
      )}
      {!suggestions && <p className="muted small">Weighing the AA lines…</p>}
      {suggestions && (
        <ul className="tight small">
          {suggestions.map(({ aa, source, firstCost, minLevel, eligible, affordable, why }) => (
            <li key={aa.name}>
              <strong style={{ color: 'var(--gold)' }}>{aa.name}</strong>{' '}
              <span className="badge">{source}</span>{' '}
              {affordable ? (
                <span className="badge good">
                  {firstCost === 0 ? 'free — grab it' : `buy now (${firstCost} pt${firstCost === 1 ? '' : 's'})`}
                </span>
              ) : eligible ? (
                <span className="badge warn">
                  {firstCost === null ? 'cost unknown' : `save ${firstCost} pts`}
                </span>
              ) : (
                <span className="badge">at level {minLevel}</span>
              )}{' '}
              — {why}
              {aa.ranks !== '1' && <span className="muted"> · {aa.ranks} ranks ({aa.cost})</span>}
            </li>
          ))}
        </ul>
      )}
      {granted.length > 0 && (
        <p className="small" data-aa-granted>
          <span className="badge good">granted</span> Your trio already carries{' '}
          {granted.map(({ className, aa }, i) => (
            <span key={aa.name}>
              {i > 0 && (i === granted.length - 1 ? ' and ' : ', ')}
              <strong style={{ color: 'var(--gold)' }} title={aa.description}>
                {aa.name}
              </strong>{' '}
              <span className="muted">({className})</span>
            </span>
          ))}
          {' '}— autogranted at launch, no points needed.
        </p>
      )}
      <p className="small">
        Full tables on your class pages:{' '}
        {character.classIds.map((id, i) => (
          <span key={id}>
            {i > 0 && ' · '}
            <Link to={`/classes/${id}`}>{CLASS_BY_ID[id]?.name ?? id} AAs</Link>
          </span>
        ))}
      </p>
    </section>
  );
}

function AdvisorReport({ character }: { character: CharacterProfile }) {
  const race = RACE_BY_ID[character.raceId];
  const coverage = useMemo(() => roleCoverage(character.classIds), [character.classIds]);
  const recs = useMemo(() => recommendZones(character, 8), [character]);
  const milestones = useMemo(() => nextMilestones(character), [character]);
  const quests = useMemo(() => recommendQuests(character, 6), [character]);
  const targets = useMemo(() => huntTargets(character, 5), [character]);

  return (
    <div>
      <CharacterSheet character={character} />

      <h2>Advisor</h2>

      <div className="two-col">
        <div>
          <h3>Where to hunt</h3>
          <table className="data">
            <thead>
              <tr>
                <th>Zone</th>
                <th>Levels</th>
                <th>Fit</th>
                <th>Why / watch out</th>
              </tr>
            </thead>
            <tbody>
              {recs.map((r) => (
                <tr key={r.zone.id}>
                  <td>
                    <Link to={`/atlas/${r.zone.id}`}>{r.zone.name}</Link>
                    {r.hops !== null && r.hops <= 2 && (
                      <span className="badge" style={{ marginLeft: '0.4rem' }}>near home</span>
                    )}
                  </td>
                  <td>
                    {r.zone.levelMin}–{r.zone.levelMax}
                  </td>
                  <td>
                    <FitBadge fit={r.fit} />
                  </td>
                  <td className="small">
                    {r.reasons[0]}
                    {r.warnings.length > 0 && (
                      <div className="muted">⚠ {r.warnings.join(' · ')}</div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <SpellsComingUp character={character} />
        </div>
        <div>
          <h3>Your build</h3>
          <ul className="tight small">
            {coverage.advice.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          {race && (
            <>
              <h3>Home turf</h3>
              <p className="small">
                You began at <Link to={`/atlas/${race.startingZoneId}`}>{race.startingCity}</Link>.{' '}
                {race.alignment === 'evil'
                  ? 'As an evil-aligned race, expect guards in good cities (Qeynos, the Faydwer cities, Erudin, Rivervale, Halas) to attack on sight — trade in Freeport’s tunnels or your own city.'
                  : race.alignment === 'good'
                    ? 'Good cities across Norrath welcome you; steer clear of Neriak, Grobb, Oggok, and Paineel.'
                    : 'Neutral factions open most cities to you — a real luxury for shopping and banking.'}
              </p>
              {deityAdvice(character) && (
                <p className="small" data-deity-advice>
                  ✦ {deityAdvice(character)}{' '}
                  <Link to="/factions">Faction guide →</Link>
                </p>
              )}
            </>
          )}
          <h3>Next milestones</h3>
          <ul className="tight small">
            {milestones.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>

          <AaAdvisor character={character} />

          {quests.length > 0 && (
            <>
              <h3>Quests worth doing</h3>
              <ul className="tight small">
                {quests.map(({ quest, status }) => (
                  <li key={quest.id}>
                    <strong>{quest.name}</strong>{' '}
                    {status === 'now' ? (
                      <span className="badge good">now</span>
                    ) : (
                      <span className="badge">at {quest.levelMin}+</span>
                    )}{' '}
                    — {quest.reward}
                    {ZONE_BY_ID[quest.startZoneId] && (
                      <span className="muted">
                        {' '}(<Link to={`/atlas/${quest.startZoneId}`}>
                          {ZONE_BY_ID[quest.startZoneId].name}
                        </Link>)
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          {targets.length > 0 && (
            <>
              <h3>Named mobs to hunt</h3>
              <ul className="tight small">
                {targets.map((m) => (
                  <li key={m.id}>
                    <strong>{m.name}</strong> (L{m.lvlMin}
                    {m.lvlMax !== m.lvlMin ? `–${m.lvlMax}` : ''}
                    {ZONE_BY_ID[m.zoneId] && (
                      <>
                        , <Link to={`/atlas/${m.zoneId}`}>{ZONE_BY_ID[m.zoneId].name}</Link>
                      </>
                    )}
                    ){m.loot && m.loot.length > 0 && <> — {m.loot[0]}</>}
                  </li>
                ))}
              </ul>
              <p className="small">
                <Link to="/bestiary">Full bestiary →</Link> · <Link to="/quests">Quest guide →</Link> ·{' '}
                <Link to="/macros">Macros for your combo →</Link>
              </p>
            </>
          )}

          <p className="small">
            <Link to="/progression">See the full progression guide →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CharacterPage() {
  const { characters, active, setActiveId, upsert, remove } = useCharacters();
  const [editing, setEditing] = useState<CharacterProfile | null>(null);
  const [creating, setCreating] = useState(characters.length === 0);
  const importInput = useRef<HTMLInputElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // incoming share link: ?share=<token> adds the build as a new character.
  // The ref guards against double-processing (StrictMode re-runs effects).
  const handledShare = useRef<string | null>(null);
  const shareToken = searchParams.get('share');
  useEffect(() => {
    if (!shareToken || handledShare.current === shareToken) return;
    handledShare.current = shareToken;
    try {
      const shared = decodeShare(shareToken);
      const race = RACE_BY_ID[shared.raceId]?.name ?? shared.raceId;
      const classes = shared.classIds.map((c) => CLASS_BY_ID[c]?.name ?? c).join(' / ');
      if (confirm(`Add shared character "${shared.name}" (level ${shared.level} ${race}, ${classes})?`)) {
        upsert(shared);
        setCreating(false);
        setEditing(null);
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'That share link could not be read.');
    }
    setSearchParams({}, { replace: true });
  }, [shareToken, upsert, setSearchParams]);

  function printSheet() {
    document.body.classList.add('print-sheet-only');
    const done = () => {
      document.body.classList.remove('print-sheet-only');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  function copyShareLink() {
    if (!active) return;
    const url = `${location.origin}${location.pathname}#/character?share=${encodeShare(active)}`;
    navigator.clipboard
      .writeText(url)
      .then(() => alert(`Share link for ${active.name} copied to the clipboard.`))
      .catch(() => prompt('Copy this share link:', url));
  }

  async function handleImportFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { characters: imported, warnings } = parseCharacterImport(await file.text());
      imported.forEach(upsert);
      setCreating(false);
      setEditing(null);
      alert(
        `Imported ${imported.length} character${imported.length === 1 ? '' : 's'}: ` +
          `${imported.map((c) => c.name).join(', ')}.` +
          (warnings.length > 0 ? `\n\nSkipped:\n${warnings.join('\n')}` : '')
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Import failed.');
    }
  }

  return (
    <div>
      <h1>My Character</h1>
      <p className="muted">
        Set up your race, class trio, and level — every page of this app personalizes itself to the
        active character.
      </p>

      <div className="filter-bar">
        {characters.map((c) => (
          <button
            key={c.id}
            className={active?.id === c.id ? 'active' : ''}
            onClick={() => setActiveId(c.id)}
          >
            {c.name} · L{c.level}
          </button>
        ))}
        <button className="primary" onClick={() => { setCreating(true); setEditing(null); }}>
          + New character
        </button>
        {active && (
          <>
            <button
              className="primary"
              disabled={active.level >= MAX_LEVEL}
              title={active.level >= MAX_LEVEL ? 'Level cap!' : `Level up to ${active.level + 1}`}
              onClick={() => upsert({ ...active, level: Math.min(MAX_LEVEL, active.level + 1) })}
            >
              🔔 Ding! {active.level < MAX_LEVEL ? `→ L${active.level + 1}` : `L${MAX_LEVEL}`}
            </button>
            <button
              title="Bank an earned AA point"
              onClick={() => upsert({ ...active, aaPoints: (active.aaPoints ?? 0) + 1 })}
            >
              ✦ +1 AA
            </button>
            {(active.aaPoints ?? 0) > 0 && (
              <button
                title="Spend an AA point"
                onClick={() =>
                  upsert({ ...active, aaPoints: Math.max(0, (active.aaPoints ?? 0) - 1) })
                }
              >
                − spend
              </button>
            )}
            <span className="badge gold">{active.aaPoints ?? 0} AA banked</span>
            <button onClick={() => { setEditing(active); setCreating(false); }}>
              Edit {active.name}
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete ${active.name}?`)) remove(active.id);
              }}
            >
              Delete
            </button>
            <button
              title={`Save ${active.name} to a JSON file`}
              onClick={() => downloadCharacters([active])}
            >
              ⤓ Export
            </button>
            <button
              title={`Copy a link that shares ${active.name}'s build (race, classes, level)`}
              onClick={copyShareLink}
            >
              🔗 Share
            </button>
            <button title="Print the character sheet on its own page" onClick={printSheet}>
              🖨 Print
            </button>
          </>
        )}
        {characters.length > 1 && (
          <button
            title="Save all characters to a JSON file"
            onClick={() => downloadCharacters(characters)}
          >
            ⤓ Export all
          </button>
        )}
        <button
          title="Load characters from an exported JSON file"
          onClick={() => importInput.current?.click()}
        >
          ⤒ Import…
        </button>
        <input
          ref={importInput}
          type="file"
          accept=".json,application/json"
          style={{ display: 'none' }}
          onChange={handleImportFile}
        />
      </div>

      {(creating || editing) && (
        <CharacterForm
          initial={editing ?? undefined}
          onSave={(c) => {
            upsert(c);
            setCreating(false);
            setEditing(null);
          }}
          onCancel={() => {
            setCreating(false);
            setEditing(null);
          }}
        />
      )}

      {active && !creating && !editing && <AdvisorReport character={active} />}
    </div>
  );
}

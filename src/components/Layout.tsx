import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useCharacters } from '../context/CharacterContext';
import { RACE_BY_ID } from '../data/races';
import { DATA_VERSION, DISCLAIMER, SOURCES } from '../data/meta';
import BrandMark from './BrandMark';

interface NavItem {
  to: string;
  label: string;
}
interface NavGroup {
  label: string;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    label: 'World',
    items: [
      { to: '/travel', label: 'Travel Guide' },
      { to: '/bestiary', label: 'Bestiary' },
      { to: '/gear', label: 'Notable Gear' },
      { to: '/quests', label: 'Quest Guide' },
      { to: '/factions', label: 'Factions' }
    ]
  },
  {
    label: 'Classes',
    items: [
      { to: '/classes', label: 'Races & Classes' },
      { to: '/spells', label: 'Spells & Skills' },
      { to: '/abilities', label: 'Stances & Invocations' },
      { to: '/macros', label: 'Macro Guide' }
    ]
  },
  {
    label: 'Guides',
    items: [
      { to: '/progression', label: 'Progression' },
      { to: '/tradeskills', label: 'Tradeskills' },
      { to: '/handbook', label: 'Systems Handbook' },
      { to: '/lore', label: 'Lore & History' }
    ]
  }
];

export default function Layout() {
  const { characters, active, setActiveId } = useCharacters();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);

  // the phone drawer closes whenever a link is followed
  useEffect(() => setNavOpen(false), [location.pathname]);

  return (
    <div className={`app-shell${navOpen ? ' nav-open' : ''}`}>
      <aside className="site-rail">
        <div className="rail-top">
          <Link to="/" className="brand">
            <BrandMark size={30} /> EQL Companion
          </Link>
          <button
            className="rail-toggle"
            aria-expanded={navOpen}
            aria-controls="site-nav"
            onClick={() => setNavOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {navOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
            Menu
          </button>
        </div>
        <nav id="site-nav" className="rail-nav" aria-label="Site">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/atlas">Atlas</NavLink>
          <NavLink to="/character">My Character</NavLink>
          {GROUPS.map((g) => (
            <div key={g.label} className="rail-group">
              <p className="rail-label">{g.label}</p>
              {g.items.map((i) => (
                <NavLink key={i.to} to={i.to}>
                  {i.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="app-main">
        {characters.length > 0 && (
          <div className="topbar">
            <label className="char-switch">
              {active && (
                <img
                  src={`${import.meta.env.BASE_URL}races/${active.raceId}.webp`}
                  alt=""
                  onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
                />
              )}
              <select
                aria-label="Active character"
                value={active?.id ?? ''}
                onChange={(e) => setActiveId(e.target.value || null)}
              >
                <option value="">No character</option>
                {characters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} · {RACE_BY_ID[c.raceId]?.name ?? '?'} · L{c.level}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
        <main className="page" key={location.pathname}>
          <Outlet />
        </main>
        <footer className="site-footer">
          <BrandMark size={22} />
          <p>{DISCLAIMER}</p>
          <p>
            Data version: {DATA_VERSION} ·{' '}
            {SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ' · '}
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        </footer>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useCharacters } from '../context/CharacterContext';
import { RACE_BY_ID } from '../data/races';
import { CLASS_BY_ID } from '../data/classes';
import { recommendZones, nextMilestones } from '../lib/advisor';
import { bandForLevel } from '../data/progression';
import { MAX_LEVEL } from '../data/meta';
import { FitBadge } from '../components/ZoneCard';
import { ClassPortrait } from '../components/ClassPortrait';

/** the sketches paraded under the hero — a fixed, recognizable lineup */
const HERO_CLASSES = ['warrior', 'cleric', 'wizard', 'rogue', 'shaman', 'enchanter', 'ranger', 'necromancer'];

interface NavCard {
  to: string;
  title: string;
  blurb: string;
}

/** stroke icon paths (24×24) for the nav cards, keyed by route */
const ICONS: Record<string, string> = {
  '/atlas': 'M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3zM9 3v15M15 6v15',
  '/bestiary': 'M12 3c4 3 7 6 7 10a7 7 0 0 1-14 0c0-4 3-7 7-10zM9.5 13h.01M14.5 13h.01',
  '/quests': 'M4 5h16v14H4zM4 5l8 7 8-7',
  '/factions': 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7zM19 7l-3 7a3 3 0 0 0 6 0l-3-7zM8 21h8',
  '/travel': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z',
  '/classes': 'M14.5 4.5 20 4l-.5 5.5L9 20l-5-5L14.5 4.5zM6.5 12.5l5 5',
  '/spells': 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  '/abilities': 'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3z',
  '/macros': 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',
  '/progression': 'M4 20h16M6 16l4-5 3 3 5-7',
  '/tradeskills': 'M14 6l4 4M3 21l9-9M12.5 3.5l8 8-3 3-8-8z',
  '/handbook': 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zM5 17a3 3 0 0 1 3-3h11',
  '/lore': 'M12 3c1.5 2 3 3.2 3 5a3 3 0 0 1-6 0c0-1.8 1.5-3 3-5zM9 13h6v8H9z',
  '/character': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'
};

const SECTIONS: { label: string; cards: NavCard[] }[] = [
  {
    label: 'The World',
    cards: [
      {
        to: '/atlas',
        title: 'Atlas',
        blurb:
          'Every zone across Antonica, Faydwer, Odus, Kunark, and the Planes — level ranges, hunting camps, dangers, and connection maps.'
      },
      {
        to: '/bestiary',
        title: 'Bestiary',
        blurb:
          'Nameds, raid dragons, and famous camps — levels, locations, and the loot that made them legends.'
      },
      {
        to: '/quests',
        title: 'Quest Guide',
        blurb:
          'Repeatable XP turn-ins and the iconic item quests — filtered to what your character can actually do.'
      },
      {
        to: '/factions',
        title: 'Faction Guide',
        blurb:
          'The significant classic-era factions — who to raise, who it costs you, and which cities are safe for your race.'
      },
      {
        to: '/travel',
        title: 'Travel Guide',
        blurb:
          'The full port network — druid rings, wizard gates, evacs, and the new Rituals system — colored by what your combo can cast.'
      }
    ]
  },
  {
    label: 'Your Classes',
    cards: [
      {
        to: '/classes',
        title: 'Races & Classes',
        blurb:
          '16 races, 16 classes, and the 3-class system — with a combo explorer to pressure-test your trio before you commit.'
      },
      {
        to: '/spells',
        title: 'Spells & Skills',
        blurb:
          'Every class’s full spell book, skill caps, and AA tables — with auto-granted vs. vendor vs. drop sources for all ~1,900 spells.'
      },
      {
        to: '/abilities',
        title: 'Stances & Invocations',
        blurb:
          'EQL’s combat modes decoded — which stances, invocations and Kunark Artes your trio unlocks, with multiclass scaling computed.'
      },
      {
        to: '/macros',
        title: 'Macro Guide',
        blurb:
          'Ready-to-build social macros for your combo — including one-button cross-class rotations unique to the 3-class system.'
      }
    ]
  },
  {
    label: 'Guides & Lore',
    cards: [
      {
        to: '/progression',
        title: 'Progression Guide',
        blurb:
          `A band-by-band roadmap from level 1 through the Planes to the Kunark endgame at ${MAX_LEVEL} — milestones, role tips, and where to hunt at every stage.`
      },
      {
        to: '/tradeskills',
        title: 'Tradeskill Guide',
        blurb:
          'Every craft from Alchemy to Tinkering — who can practice it, the cheapest 0-to-cap ladder, and the recipes people pay for.'
      },
      {
        to: '/handbook',
        title: 'Systems Handbook',
        blurb:
          'AAs, Exaltations, Reincarnation, the Auction House, +11 merging, Collections, Dungeon Crawls, and more — the systems the manual never shipped for.'
      },
      {
        to: '/lore',
        title: 'Lore & History',
        blurb:
          'Five ages of Norrath, sixteen gods, and the kings, dragons, and villains behind the zones — plus your race’s place in the story.'
      },
      {
        to: '/character',
        title: 'Personal Advisor',
        blurb:
          'Your character sheet and advisor: ranked hunting zones, build analysis, AA planning, and your next milestones.'
      }
    ]
  }
];

export default function Home() {
  const { active } = useCharacters();

  return (
    <div>
      <section className="home-hero">
        <svg className="home-hero-contours" aria-hidden="true" viewBox="0 0 460 300" fill="none">
          <path d="M40 160c40-70 120-110 200-90s140 60 180 20" />
          <path d="M70 190c50-60 120-90 190-70s120 50 160 20" />
          <path d="M100 220c40-40 100-60 160-50s100 40 140 20" />
          <path d="M130 250c40-25 80-35 130-28s80 30 120 14" />
          <path className="route" d="M300 120l60 40 50-10" />
          <circle cx="300" cy="120" r="5" />
        </svg>
        <div className="home-hero-body">
          <p className="eyebrow">Rulers of Kunark is live · level cap {MAX_LEVEL}</p>
          <h1>
            The world of Norrath, <em>charted for you.</em>
          </h1>
          <p className="home-hero-tag">
            An unofficial atlas, class compendium and leveling advisor for{' '}
            <strong>EverQuest Legends</strong>, tuned to your race, class trio and level.
          </p>
          <div className="hero-cta">
            <Link to="/character" className="btn primary">
              {active ? 'Open my advisor' : 'Create your character'}
            </Link>
            <Link to="/atlas" className="btn">
              Browse the Atlas
            </Link>
          </div>
          <p className="small muted home-hero-sub">
            Open source on{' '}
            <a href="https://github.com/risadams/everquest-legends-companion" target="_blank" rel="noreferrer">
              GitHub
            </a>{' '}
            · issues and data corrections welcome
          </p>
        </div>
        <div className="hero-band" aria-hidden="true">
          {HERO_CLASSES.map((id) => (
            <Link key={id} to={`/classes/${id}`} tabIndex={-1}>
              <ClassPortrait classId={id} parchment />
            </Link>
          ))}
        </div>
      </section>

      {active ? (
        <ActiveDashboard />
      ) : (
        <div className="advice-callout">
          <strong>Start here:</strong> <Link to="/character">create your character</Link> (race, class
          trio, level) and every page — atlas, maps, progression guide — will tailor itself to you.
        </div>
      )}

      {SECTIONS.map((section) => (
        <section key={section.label} className="home-group">
          <h2 className="home-group-label">{section.label}</h2>
          <div className="card-grid">
            {section.cards.map((c) => (
              <Link key={c.to} to={c.to} className="card card--nav">
                <svg className="nav-icon" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={ICONS[c.to]} />
                </svg>
                <h3>{c.title}</h3>
                <p className="small muted">{c.blurb}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function ActiveDashboard() {
  const { active } = useCharacters();
  if (!active) return null;
  const race = RACE_BY_ID[active.raceId];
  const recs = recommendZones(active, 3);
  const band = bandForLevel(active.level);
  const milestones = nextMilestones(active).slice(0, 3);

  return (
    <section className="home-dash">
      <div className="home-dash-main">
        <div className="home-dash-portrait">
          <ClassPortrait classId={active.classIds[0]} parchment />
        </div>
        <div className="home-dash-body">
          <h2 className="home-dash-name">{active.name}</h2>
          <p className="home-dash-sub">
            Level {active.level} {race?.name} ·{' '}
            {active.classIds.map((c) => CLASS_BY_ID[c]?.name).join(' / ')}
          </p>
          <h3 className="kicker">Hunt next</h3>
          <ul className="hunt-list">
            {recs.map((r) => (
              <li key={r.zone.id}>
                <Link to={`/atlas/${r.zone.id}`}>{r.zone.name}</Link>
                <span className="hunt-levels">
                  {r.zone.levelMin}–{r.zone.levelMax}
                </span>
                <FitBadge fit={r.fit} />
              </li>
            ))}
          </ul>
          <Link to="/character" className="small">
            Full character sheet and advisor →
          </Link>
        </div>
      </div>
      <aside className="home-dash-road">
        <h3>The road ahead</h3>
        <p className="road-band">
          Levels {band.label}: {band.title}
        </p>
        <ul>
          {milestones.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <Link to="/progression">Progression guide →</Link>
      </aside>
    </section>
  );
}

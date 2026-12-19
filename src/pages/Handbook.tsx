import { Link } from 'react-router-dom';
import { MAX_LEVEL } from '../data/meta';

// Static game-systems reference harvested from eqlwiki.com, with the launch
// systems taken from the official patch notes of 2026-07-28 and 2026-07-29:
// Tradeskills, Alternate Advancement, Exaltations, difficulty tiers, and deities.
// The Rulers of Kunark systems (Reincarnation, Auction House, +11, Collections,
// Aliases, Artes, Dungeon Crawls) come from the patch notes of 2026-09-09
// through 2026-12-10 and the wiki pages for Reincarnation, Dungeon Crawl,
// Artes, and the Mote Guide. Several of these have no wiki page yet, so the
// patch notes are the only source and some details are thin.

const TRADESKILLS: { name: string; makes: string; note?: string }[] = [
  { name: 'Alchemy', makes: 'Potions: haste, regen, illusions, stat buffs', note: 'Shaman-flavored; big money-maker.' },
  { name: 'Baking', makes: 'Stat food and long-duration rations' },
  { name: 'Blacksmithing', makes: 'Banded armor, fine plate, sharpening stones', note: 'Skill-ups also check Strength.' },
  { name: 'Brewing', makes: 'Ales, short beers, and quest booze' },
  { name: 'Fletching', makes: 'Bows and arrows — sustained ammo for Ranged stance users', note: 'Skill-ups also check Dexterity.' },
  { name: 'Jewelcrafting', makes: 'Enchanted stat jewelry from gems and bars' },
  { name: 'Pottery', makes: 'Firing sheets, idols, and quest containers' },
  { name: 'Tailoring', makes: 'Leather and silk armor, backpacks' },
  { name: 'Tinkering', makes: 'Gadgets, rebreathers, collapsible tools', note: 'Gnomes only.' }
];

const DEITIES: { name: string; epithet: string }[] = [
  { name: 'Bertoxxulous', epithet: 'The Plaguebringer' },
  { name: 'Brell Serilis', epithet: 'The Duke of Below' },
  { name: 'Bristlebane Fizzlethrope', epithet: 'The King of Thieves' },
  { name: 'Cazic-Thule', epithet: 'The Faceless' },
  { name: 'Erollisi Marr', epithet: 'The Queen of Love' },
  { name: 'Innoruuk', epithet: 'The Prince of Hate' },
  { name: 'Karana', epithet: 'The Rainkeeper' },
  { name: 'Mithaniel Marr', epithet: 'The Lightbearer' },
  { name: 'Prexus', epithet: 'The Oceanlord' },
  { name: 'Quellious', epithet: 'The Tranquil' },
  { name: 'Rallos Zek', epithet: 'The Warlord' },
  { name: 'Rodcet Nife', epithet: 'The Prime Healer' },
  { name: 'Solusek Ro', epithet: 'The Burning Prince' },
  { name: 'The Tribunal', epithet: 'The Six Hammers' },
  { name: 'Tunare', epithet: 'The Mother of All' },
  { name: 'Veeshan', epithet: 'The Wurmqueen' }
];

const EXALTATION_SLOTS: { slot: string; itemLevel: string; does: string }[] = [
  { slot: 'Ornamentation', itemLevel: '+0 (base)', does: 'Copies the visual appearance of another item (via Ornamentation Tokens).' },
  { slot: 'Focus', itemLevel: '+1', does: 'Transfers a focus effect (e.g. Burning Affliction) from another item.' },
  { slot: 'Click', itemLevel: '+2', does: 'Transfers a click effect from another item.' },
  { slot: 'Worn', itemLevel: '+3', does: 'Transfers a passive worn effect from another item.' },
  { slot: 'Proc', itemLevel: '+4', does: 'Transfers a weapon proc — e.g. move a lifetap proc onto your best weapon.' },
  { slot: 'Amplification', itemLevel: '+11', does: 'Generated automatically on +11 gear; adds heroic stats (Rulers of Kunark).' }
];

/** Rulers of Kunark systems, one card each */
const KUNARK_SYSTEMS: { name: string; body: string; thin?: boolean }[] = [
  {
    name: 'Reincarnation',
    body:
      'At max level (55 with Rulers of Kunark, 50 without) in a three-class loadout, spend a reincarnation token to reset all three classes and your race to level 1. Each reincarnation gives one rank of the matching class and race Reincarnation AAs (3 ranks each, free, permanent across loadouts; the third class rank adds an activated ability, and all of those share one cooldown). A Reincarnation Completionist AA adds 1/2/3% melee damage as you finish class reincarnations. The cost: each reincarnation adds 10% to the XP needed for levels you have already reincarnated at, capped at +300%; AAs are unaffected. Tokens come from the Marketplace (Token of Reincarnation), from completing 5 Dungeon Crawls (Dungeon Crawler’s Reincarnation Token), or from your third weekly Void-Touched Potential task (Void-Touched Reincarnation Token).'
  },
  {
    name: 'Auction House',
    body:
      'Replaces bazaar trading. Use the Auction tab on auction merchants to list items for platinum with no time limit or for 3, 7, or 14 days, and change the price or cancel at any time. Search every listing on your server by item or seller. Purchases and returned listings arrive as parcels from “Auction House” (a Delivery Voucher sends them straight to your bags). Each sale pays a 5% commission. No Drop, No Trade, temporary, and No Storage items cannot be listed, and listings come back if the account goes 30 days without logging in. Extra listing slots are sold in the Marketplace, up to 200 per account.'
  },
  {
    name: '+11 gear and spells',
    body:
      'Gear, spells, and disciplines can now pass +10. +11 gear gets upgraded stats plus an Amplification exaltation of heroic stats; rank 11 spells and disciplines get every normal rank-up improvement except a further mana or endurance cost cut. Completing Kunark raids provides the ingredient that crosses the +10 barrier. Per the 2026-12-10 hotfix, the Void Fragment of the Beyond works like a Void-Touched Potential and can break the Tier 11 barrier.'
  },
  {
    name: 'Fragments and discipline upgrades',
    body:
      'Since 2026-11-10, disciplines upgrade with motes the way spells do, and Fragments of Potential (rare mote drops) carry far more upgrade power than the matching mote. Fragments keep the same item tier limits as motes. Per the wiki’s Mote Guide, they can drop in place of motes from monsters above level 35, and raid bosses and Dungeon Crawl completions are the main sources. The Construct of Potential gained a fragment upgrade quest on 2026-11-17.'
  },
  {
    name: 'Collections',
    body:
      'Collect items into a Collection Book: there is a Classic book and a Rulers of Kunark book, each bought once from the Marketplace (or bundled with the Premium and Deluxe editions) and unlocked for every character on the account. Finishing a page, chapter, or book grants an achievement, and the meta books reward reusable armor and weapon Ornamentation Tokens. Find Item searches your collections, and Advanced Loot can auto-collect items.',
    thin: true
  },
  {
    name: 'Aliases',
    body:
      'One character, several names. Each alias has its own surname, guild, logout location, and last-used loadout, but shares the character’s items, bank, progress, UI layouts, hot buttons, and loot filters. Pick the alias at Character Select. Slots are account-wide per server: none by default, one with the Deluxe Edition, up to 6 bought from the Marketplace. Switching aliases drops you from any expedition or shared task.'
  },
  {
    name: 'Artes',
    body:
      'Combination fighting styles that replace your Stance and Invocation while active. Three are documented: Summoner (extra pets based on how many pet classes are in your loadout), Triumvirate (all classes), and Unyielding (melee). Each is unlocked by a quest chain of named kills across Kunark, started from books sold by a forbidden scribe in Cabilis. The same scribe sells the new Weapon Affinity Stance and the Anchored and Bifurcation Invocations. The wiki notes its Artes details predate launch.',
    thin: true
  },
  {
    name: 'Dungeon Crawls',
    body:
      'The old Non-Respawning Zones, renamed on 2026-09-09. Pick “Dungeon Crawl” instead of “Normal” in the instance selector. Nothing respawns. Kill every rare creature and enough of the zone’s population to finish, and the reward is motes, experience, a Bonus Chest built from what you killed, and your instance charge back. The payout shrinks when the zone is easy for you. Since Rulers of Kunark, each zone sets its own completion percentage, which the tracker’s tooltip shows. Crawls run solo or in groups, and you need to be present for most of the kills to qualify.'
  }
];

/** smaller rule changes from the patches leading up to and including Kunark */
const RULE_CHANGES: { what: string; detail: string }[] = [
  {
    what: 'Rank-ups lower the level requirement',
    detail:
      'Spell, combat ability, and discipline upgrades lower the required level by one for every two ranks, so rank 10 is usable 5 levels early. The spell display shows the reduced level in green (2026-12-08).'
  },
  {
    what: 'Twincast',
    detail: 'Only spells cast from spell gems can Twincast. Procs, clickies, and similar effects cannot (2026-12-08).'
  },
  {
    what: 'Blood Rune',
    detail:
      'Berserker Blood Rune now triggers on finishing blows, deadly strikes, and double and triple bow-shot criticals (2026-12-08). Its cap is 5/8/10% of maximum HP (fixed 2026-09-09).'
  },
  {
    what: 'Group XP bonus',
    detail: 'Grouping gives a small experience bonus (2026-08-18). The size has not been published.'
  },
  {
    what: 'Full Potential and Master of All',
    detail:
      'Full Potential is auto-granted at level 50 (2026-09-01). Master of All is a single rank costing 10 AAs that lifts all your specialization skills past the limit (2026-09-15).'
  }
];

export default function Handbook() {
  return (
    <div>
      <h1>Systems Handbook</h1>
      <p className="muted">
        A field guide to EQL&rsquo;s new and returning systems beyond classes and zones:
        alternate advancement, gear customization, crafting, the gods of Norrath, and the
        systems that arrived with <strong>Rulers of Kunark</strong> (2026-12-08, level cap{' '}
        {MAX_LEVEL}). For stances
        and invocations, see the <Link to="/abilities">dedicated guide</Link>; for ports and
        rituals, the <Link to="/travel">Travel Guide</Link>.
      </p>

      <section>
        <h2>New in Rulers of Kunark</h2>
        <p className="small">
          The expansion brought Kunark, a level cap of {MAX_LEVEL}, epic quests for every class,
          and these account and character systems. Entries marked{' '}
          <span className="badge warn">thin</span> have no wiki page yet and rest on the patch
          notes alone.
        </p>
        <div className="card-grid">
          {KUNARK_SYSTEMS.map((k) => (
            <div className="card" key={k.name}>
              <strong style={{ color: 'var(--gold)' }}>{k.name}</strong>{' '}
              {k.thin && <span className="badge warn">thin</span>}
              <p className="small" style={{ margin: '0.4rem 0 0' }}>{k.body}</p>
            </div>
          ))}
        </div>
        <h3 style={{ color: 'var(--gold-dim)' }}>Rule changes worth knowing</h3>
        <ul className="small" style={{ paddingLeft: '1.1rem' }}>
          {RULE_CHANGES.map((r) => (
            <li key={r.what}>
              <strong>{r.what}:</strong> {r.detail}
            </li>
          ))}
        </ul>
        <p className="small muted">
          Sources: the{' '}
          <a href="https://eqlwiki.com/Patch_Notes" target="_blank" rel="noreferrer">
            wiki&rsquo;s patch notes archive
          </a>{' '}
          (2026-08-18 to 2026-12-10) and its Reincarnation System, Dungeon Crawl, Artes, and Mote
          Guide pages. For stances, invocations, and Artes by class, see the{' '}
          <Link to="/abilities">abilities guide</Link>.
        </p>
      </section>

      <section>
        <h2>Alternate Advancement (AA)</h2>
        <p className="small">
          Unlike classic EQ, AAs start at <strong>level 1</strong> — there is no slider; AA points
          accrue alongside normal XP at a fixed rate. Open the AA window with <code>V</code>. Four
          tabs: <strong>General</strong> (everyone), <strong>Archetype</strong> and{' '}
          <strong>Class</strong> (driven by your class picks), and <strong>Special</strong>.
        </p>
        <div className="advice-callout small">
          <strong>Early picks worth knowing:</strong>{' '}
          <em>Origin</em> (free — teleport to your starting city every 18 minutes),{' '}
          <em>Gather Party</em> (free — summon your group to you, 6-hour cooldown),{' '}
          <em>Quick Buff</em> (rebuff the whole group with one click),{' '}
          <em>Combat Fury / Combat Agility</em> (cheap crit and avoidance for melee trios), and{' '}
          <em>First Aid</em> (bind wound up to 100% health — a real sustain tool for meleers).
          Recent patches also auto-grant class passives like DoT and heal crit lines, so check the
          window after each patch.
        </div>
      </section>

      <section>
        <h2>Exaltations — gear customization</h2>
        <p className="small">
          Exaltations let you strip the best properties off gear you have outgrown and slot them
          into what you actually wear — stats from one item, proc from another, looks from a
          third. Combining duplicate items raises an item&rsquo;s level; each level unlocks
          another slot type:
        </p>
        <table className="data">
          <thead>
            <tr>
              <th>Slot</th>
              <th>Item level</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            {EXALTATION_SLOTS.map((s) => (
              <tr key={s.slot}>
                <td style={{ color: 'var(--gold)' }}>{s.slot}</td>
                <td>{s.itemLevel}</td>
                <td>{s.does}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small muted">
          Watch the restrictions: an exaltation carries its own class limits, and the host item
          narrows to the overlap. Exaltations in traded items become attuned on trade — buy
          carefully. This is why duplicate drops of named-mob items stay valuable; see the{' '}
          <Link to="/bestiary">Bestiary</Link> for who drops what.
        </p>
      </section>

      <section>
        <h2>Tradeskills</h2>
        <p className="small">
          The short version — the <Link to="/tradeskills">full Tradeskill Guide</Link> covers
          leveling ladders, trivials, and the recipes worth making for every craft.
        </p>
        <table className="data">
          <thead>
            <tr>
              <th>Craft</th>
              <th>Makes</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {TRADESKILLS.map((t) => (
              <tr key={t.name}>
                <td style={{ color: 'var(--gold)' }}>{t.name}</td>
                <td>{t.makes}</td>
                <td className="muted">{t.note ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="advice-callout small" style={{ marginTop: '0.8rem' }}>
          <strong>The rules that matter:</strong>
          <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
            <li>
              Your highest of INT/WIS governs skill-up chance (Smithing also checks STR, Fletching
              DEX). Charisma improves merchant buy/sell prices.
            </li>
            <li>
              <strong>Stats never affect combine success</strong> — only your skill vs. the
              recipe&rsquo;s trivial. Trivial combines still fail 5% of the time; hard ones still
              succeed 5% of the time.
            </li>
            <li>
              Plan your main craft: only one skill can pass 200 until you buy the{' '}
              <em>Crafting Mastery</em> AA (each rank frees another skill up to 300).
            </li>
            <li>
              When combining stackables, put each item in its own container slot —{' '}
              <code>CTRL</code>-click takes one off a stack.
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Deities of Norrath</h2>
        <p className="small">
          At creation you follow a deity or stay agnostic (options depend on race and class).
          Deity choice colors faction standings, usable "worshiper" gear, and a few quest lines.
        </p>
        <div className="chip-row">
          {DEITIES.map((d) => (
            <span className="badge" key={d.name} title={d.epithet}>
              {d.name} · <span className="muted">{d.epithet}</span>
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2>Instances &amp; picks</h2>
        <p className="small">
          EQL instances classic Norrath three ways:
        </p>
        <ul className="small" style={{ paddingLeft: '1.1rem' }}>
          <li>
            <strong>Picks</strong> — crowded zones spawn extra copies; switch via the Difficulty
            UI (<code>/pick</code>).
          </li>
          <li>
            <strong>Difficulty tiers</strong> — the same UI sets how hard the copy is, and since
            the July 29 hotfix that choice <em>is</em> your loot table: drops correspond to the
            tier you are standing in, with a diminishing chance to roll higher. In D1 you roll +1
            or better; in D4 you roll +4 or better. Running a camp at a tier you can hold is
            worth more than farming a soft one quickly.
          </li>
          <li>
            <strong>Personal instances</strong> — a private copy of a dungeon for you (or your
            group) from the same Difficulty UI. Currently disabled for zones that are also raid
            zones: The Hole, Kedge Keep, Nagafen&rsquo;s Lair, Permafrost, and the Planes of Hate,
            Fear, and Sky.
          </li>
          <li>
            <strong>Raid instances</strong> — requested from NPCs (e.g. the voidlings in Paineel
            open Master Yael raids in The Hole), with solo-scaled raid versions of dragon fights
            like Nagafen. Loot lockouts are per-NPC for you and your group, so separate raid
            targets in one zone can be run on separate timers — and a boss on lockout is now
            guaranteed to drop one unique treasure on top of its normal loot pool.
          </li>
        </ul>
        <p className="small muted">
          Also live at launch: mounts are enabled (classic horse models with
          per-race riding animations), and point-blank AoE spells cap at 8 targets. Content
          arrives in <strong>eras</strong>: Classic launched the game, and the Kunark era began with
          Rulers of Kunark on 2026-12-08. Velious is still to come (the wiki tags pages by era for
          this reason).
        </p>
      </section>

      <section>
        <h2>Loadouts &amp; gear sets</h2>
        <p className="small">
          Your three classes form a <strong>loadout</strong>, and characters can hold more than
          one — swapping loadouts swaps classes, spells, and (via saved{' '}
          <strong>Loadout Equipment Sets</strong> and the <strong>Bandolier</strong>) entire gear
          configurations, down to the exact exaltations each piece carried. Equipment and
          Augmentation keyrings hold 50 items each outside your bags. This system is still
          churning patch to patch — re-check specifics against the patch notes.
        </p>
      </section>

      <section>
        <h2>Live at launch</h2>
        <p className="small">
          What the July 28 launch patch and its July 29 hotfix put in the game. These are the
          rules most likely to catch out anyone who learned the game in beta.
        </p>
        <ul className="small" style={{ paddingLeft: '1.1rem' }}>
          <li>
            <strong>Void-touched Potential</strong> — a raid token earned from voidlings, capped
            at <strong>3 per week</strong>. It merges the way motes do, pushing an item or a
            spell up <strong>one rank</strong>. Weekly-capped and rank-defining, so decide what
            you are upgrading before you spend it.
          </li>
          <li>
            <strong>Autogranted class AAs</strong> — every class received a passive{' '}
            <strong>Unbound</strong> line, granted rather than purchased. Your class page lists
            yours with a <span className="badge good">granted</span> badge; it costs no points.
          </li>
          <li>
            <strong>Tasks</strong> — the quest tracker, on <code>Alt+Q</code>. Guildmaster task
            chains like <em>What Happened Here?</em> in the New Sebilisian Expedition run through
            it, and hand out faction as well as gear.
          </li>
          <li>
            <strong>Stun immunity</strong> — a stunned player gets a brief immunity afterwards, so
            chain-stunning no longer locks anyone down.
          </li>
          <li>
            <strong>Loss of control caps at 30 seconds</strong> — mez, charm, fear, and root all
            fall under it. Long mez pulls are gone: a crowd-control trio has to plan around
            re-application rather than one long sleep, and charm needs re-establishing far more
            often than in classic.
          </li>
          <li>
            <strong>Faster dungeons</strong> — placeholders were removed and respawn timers cut in{' '}
            <Link to="/atlas/the-hole">The Hole</Link>,{' '}
            <Link to="/atlas/nagafens-lair">Nagafen&rsquo;s Lair</Link>,{' '}
            <Link to="/atlas/lower-guk">Lower Guk</Link>,{' '}
            <Link to="/atlas/splitpaw">Splitpaw Lair</Link>,{' '}
            <Link to="/atlas/the-warrens">The Warrens</Link>, and{' '}
            <Link to="/atlas/mistmoore">Castle Mistmoore</Link>. Camping a named in these zones is
            markedly faster than the classic experience suggests.
          </li>
          <li>
            <strong>Kerra Isle and the New Sebilisian Expedition</strong> — the{' '}
            <Link to="/atlas/kerra-isle">Kerran</Link> and{' '}
            <Link to="/atlas/new-sebilis-expedition">Iksar</Link> starting zones, both rebuilt for
            the starter level range and both opened up further by the launch patch.
          </li>
        </ul>
        <p className="small muted">
          Source:{' '}
          <a
            href="https://www.everquestlegends.com/patch-notes"
            target="_blank"
            rel="noreferrer"
          >
            official patch notes
          </a>{' '}
          for 2026-07-28 and 2026-07-29.
        </p>
      </section>
    </div>
  );
}

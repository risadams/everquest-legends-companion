import type { CharacterProfile, Monster, Quest, Role, Zone } from '../data/types';
import { ZONES, ZONE_BY_ID } from '../data/zones';
import { CLASS_BY_ID } from '../data/classes';
import { RACE_BY_ID } from '../data/races';
import { bandForLevel } from '../data/progression';
import { QUESTS } from '../data/quests';
import { MONSTERS } from '../data/monsters';
import { DEITY_BY_ID } from '../data/lore';
import { MAX_LEVEL } from '../data/meta';

// ── Zone graph ──────────────────────────────────────────────

/** Undirected adjacency: a connection listed on either side counts both ways. */
export function buildAdjacency(zones: Zone[] = ZONES): Map<string, Set<string>> {
  const adj = new Map<string, Set<string>>();
  for (const z of zones) adj.set(z.id, new Set());
  for (const z of zones) {
    for (const c of z.connections) {
      if (!adj.has(c)) continue;
      adj.get(z.id)!.add(c);
      adj.get(c)!.add(z.id);
    }
  }
  return adj;
}

/** BFS hop-distance from a starting zone to every reachable zone. */
export function zoneDistances(
  fromZoneId: string,
  adj: Map<string, Set<string>> = buildAdjacency()
): Map<string, number> {
  const dist = new Map<string, number>();
  if (!adj.has(fromZoneId)) return dist;
  dist.set(fromZoneId, 0);
  const queue = [fromZoneId];
  while (queue.length) {
    const cur = queue.shift()!;
    const d = dist.get(cur)!;
    for (const next of adj.get(cur) ?? []) {
      if (!dist.has(next)) {
        dist.set(next, d + 1);
        queue.push(next);
      }
    }
  }
  return dist;
}

// ── Role coverage ───────────────────────────────────────────

export interface RoleCoverage {
  covered: Role[];
  hasTank: boolean;
  hasHealer: boolean;
  hasCC: boolean;
  hasDps: boolean;
  hasPull: boolean;
  advice: string[];
}

export function roleCoverage(classIds: string[]): RoleCoverage {
  const covered = new Set<Role>();
  for (const id of classIds) {
    const cls = CLASS_BY_ID[id];
    if (cls) for (const r of cls.roles) covered.add(r);
  }
  const hasTank = covered.has('tank');
  const hasHealer = covered.has('healer');
  const hasCC = covered.has('cc');
  const hasDps = covered.has('melee-dps') || covered.has('caster-dps') || covered.has('pet');
  const hasPull = covered.has('pull');

  const advice: string[] = [];
  if (hasTank && hasHealer)
    advice.push(
      'You can tank and heal yourself — dungeons and tough camps are open to you, even solo.'
    );
  if (!hasTank)
    advice.push(
      'No tank class: avoid toe-to-toe fights with hard hitters. Favor kiting, pets, or open outdoor zones where you can control range — or group with a tank.'
    );
  if (!hasHealer)
    advice.push(
      'No healer class: your downtime will be high and mistakes unforgiving. Carry bandages and food, fight below your level in dungeons, or bump difficulty only outdoors.'
    );
  if (!hasDps)
    advice.push(
      'Low damage output: kills will be slow. Consider a DPS class for your remaining slot, or embrace long, safe fights.'
    );
  if (hasCC)
    advice.push('You have crowd control — multi-mob camps and dungeon crawls are far safer for you than for most.');
  if (hasPull)
    advice.push('You can split camps (pulling tools) — take camps others skip by breaking them one mob at a time.');
  if (covered.has('pet'))
    advice.push('Pet classes give you a second body: let the pet take the first hits when no tank is present.');
  return { covered: [...covered], hasTank, hasHealer, hasCC, hasDps, hasPull, advice };
}

// ── Zone fit & recommendations ──────────────────────────────

export type Fit = 'perfect' | 'good' | 'risky' | 'trivial' | 'deadly';

export function levelFit(zone: Zone, level: number): Fit {
  if (zone.type === 'city') return level <= zone.levelMax ? 'good' : 'trivial';
  if (level < zone.levelMin - 3) return 'deadly';
  if (level < zone.levelMin) return 'risky';
  if (level > zone.levelMax + 5) return 'trivial';
  if (level > zone.levelMax) return 'good';
  const mid = (zone.levelMin + zone.levelMax) / 2;
  const span = Math.max(1, (zone.levelMax - zone.levelMin) / 2);
  return Math.abs(level - mid) / span <= 0.75 ? 'perfect' : 'good';
}

export interface ZoneRecommendation {
  zone: Zone;
  score: number;
  fit: Fit;
  hops: number | null;
  reasons: string[];
  warnings: string[];
}

export function recommendZones(
  character: CharacterProfile,
  limit = 8
): ZoneRecommendation[] {
  const race = RACE_BY_ID[character.raceId];
  const coverage = roleCoverage(character.classIds);
  const dist = race ? zoneDistances(race.startingZoneId) : new Map<string, number>();

  const recs: ZoneRecommendation[] = [];
  for (const zone of ZONES) {
    if (zone.type === 'city' || zone.excludeFromAdvisor) continue;
    const fit = levelFit(zone, character.level);
    if (fit === 'deadly' || fit === 'trivial') continue;

    const reasons: string[] = [];
    const warnings: string[] = [];
    let score = 0;

    // Level fit is the dominant factor.
    if (fit === 'perfect') {
      score += 100;
      reasons.push(`Squarely in your level range (${zone.levelMin}-${zone.levelMax})`);
    } else if (fit === 'good') {
      score += 70;
      reasons.push(`Workable at level ${character.level} (zone is ${zone.levelMin}-${zone.levelMax})`);
    } else {
      score += 35;
      warnings.push('Slightly above your level — hunt the edges, not the heart');
    }

    // Proximity to home turf.
    const hops = dist.get(zone.id) ?? null;
    if (hops !== null) {
      const proximity = Math.max(0, 24 - hops * 4);
      score += proximity;
      if (hops <= 2) reasons.push('Close to your home city');
      else if (hops > 8) {
        score -= 6;
        warnings.push('Far from your home turf — plan a long trip or catch a port');
      }
    } else if (zone.continent !== 'planes') {
      warnings.push('No walking route from your home — requires a boat or teleport');
    }

    // Durability gate for dungeons.
    if (zone.type === 'dungeon' || zone.type === 'plane') {
      if (coverage.hasTank && coverage.hasHealer) {
        score += 12;
        reasons.push('Dungeon-ready build: you cover tank and healer');
      } else if (!coverage.hasTank && !coverage.hasHealer) {
        score -= 30;
        warnings.push('Dungeon with no tank or healer in your build — bring a group');
      } else {
        score -= 10;
        warnings.push(
          coverage.hasTank
            ? 'No healer: dungeon downtime will be brutal'
            : 'No tank: dungeon mobs will chew through you'
        );
      }
      if (coverage.hasCC) score += 8;
      if (coverage.hasPull) score += 6;
    } else if (!coverage.hasTank) {
      // Outdoors favors kiters and pet users.
      score += 6;
    }

    // Alignment friction: hunting next to hostile cities.
    if (race) {
      for (const cid of zone.connections) {
        const c = ZONE_BY_ID[cid];
        if (!c || c.type !== 'city' || !c.cityAlignment) continue;
        const hostile =
          (race.alignment === 'evil' && c.cityAlignment === 'good') ||
          (race.alignment === 'good' && c.cityAlignment === 'evil') ||
          // Cabilis's guards attack every race but their own (eqlwiki Character Races)
          (c.id === 'cabilis' && race.id !== 'iksar');
        if (hostile) {
          score -= 8;
          warnings.push(`${c.name} guards nearby will attack you on sight`);
        }
      }
      if (
        race.alignment === 'evil' &&
        zone.continent === 'faydwer'
      ) {
        score -= 8;
        warnings.push('Faydwer is thick with good-aligned cities — travel and sell carefully');
      }
      if (race.id === 'iksar' && zone.continent !== 'planes') {
        // Iksar are broadly hated; nudge toward wilderness.
        if (zone.type === 'outdoor') score += 3;
      }
      if (race.id === 'iksar' && zone.continent === 'kunark') {
        // still born in the Ro desert camp, but Kunark is home ground
        score += 6;
        reasons.push('Iksar homeland — Cabilis is a friendly city here');
      }
    }
    if (zone.continent === 'kunark') {
      warnings.push(
        'Needs the Rulers of Kunark expansion — translocators in Butcherblock and the Oasis of Marr lead there'
      );
    }

    recs.push({ zone, score, fit, hops, reasons, warnings });
  }

  recs.sort((a, b) => b.score - a.score);
  return recs.slice(0, limit);
}

// ── Quest & monster recommendations ─────────────────────────

export function questAvailable(quest: Quest, character: CharacterProfile): boolean {
  const race = RACE_BY_ID[character.raceId];
  if (!race || !quest.forAlignments.includes(race.alignment)) return false;
  if (quest.forClasses.length > 0 && !quest.forClasses.some((c) => character.classIds.includes(c)))
    return false;
  return true;
}

export interface QuestRecommendation {
  quest: Quest;
  status: 'now' | 'soon' | 'later';
}

export function recommendQuests(
  character: CharacterProfile,
  limit = 6
): QuestRecommendation[] {
  const recs: QuestRecommendation[] = [];
  for (const quest of QUESTS) {
    if (!questAvailable(quest, character)) continue;
    let status: QuestRecommendation['status'];
    if (character.level >= quest.levelMin - 1 && character.level <= quest.levelMax) {
      status = 'now';
    } else if (character.level < quest.levelMin - 1 && quest.levelMin - character.level <= 6) {
      status = 'soon';
    } else {
      continue;
    }
    recs.push({ quest, status });
  }
  recs.sort((a, b) => {
    if (a.status !== b.status) return a.status === 'now' ? -1 : 1;
    const am = (a.quest.levelMin + a.quest.levelMax) / 2;
    const bm = (b.quest.levelMin + b.quest.levelMax) / 2;
    return Math.abs(am - character.level) - Math.abs(bm - character.level);
  });
  return recs.slice(0, limit);
}

export type MonsterFit = 'target' | 'stretch' | 'trophy' | 'out-of-reach';

/** How a monster relates to a character's level (solo-group scale). */
export function monsterFit(monster: Monster, level: number): MonsterFit {
  if (level >= monster.lvlMin && level <= monster.lvlMax + 3) return 'target';
  if (level >= monster.lvlMin - 4 && level < monster.lvlMin) return 'stretch';
  if (level > monster.lvlMax + 3) return 'trophy';
  return 'out-of-reach';
}

export function huntTargets(character: CharacterProfile, limit = 6): Monster[] {
  return MONSTERS.filter((m) => {
    const fit = monsterFit(m, character.level);
    return fit === 'target' || fit === 'stretch';
  })
    .sort((a, b) => {
      const am = (a.lvlMin + a.lvlMax) / 2;
      const bm = (b.lvlMin + b.lvlMax) / 2;
      return Math.abs(am - character.level) - Math.abs(bm - character.level);
    })
    .slice(0, limit);
}

// ── Milestones & summary ────────────────────────────────────

export function nextMilestones(character: CharacterProfile): string[] {
  const out: string[] = [];
  if (character.classIds.length < 3) {
    out.push(
      character.level >= 10
        ? 'You can unlock your third class NOW — visit your trainer (level 10 unlock).'
        : `Third class unlocks at level 10 (${10 - character.level} levels away). Scout the combo explorer early.`
    );
  }
  if (character.level < 46) {
    out.push(`Planar access (Fear, Hate, Sky) opens at level 46 — ${46 - character.level} levels away.`);
  } else {
    out.push('The Planes are open to you. Join an 8-player raid for your first break-in.');
  }
  if (character.level >= 15 && character.level < MAX_LEVEL) {
    out.push(
      'Kunark (Rulers of Kunark expansion): take the translocator in Butcherblock or the Oasis of Marr to Timorous Deep, then on to the Field of Bone.'
    );
  }
  if (character.level >= 40 && character.level < 45) {
    out.push(
      `Nektropos Castle (45-55) opens through the quest Hate, Betrayal, and Trust — start it with Retainer Ozval in Lake Nerius (${45 - character.level} levels away).`
    );
  }
  if (character.level >= 50 && character.level < MAX_LEVEL) {
    out.push(`The level cap is ${MAX_LEVEL} — ${MAX_LEVEL - character.level} levels to go, mostly earned on Kunark (plus Nektropos Castle at home).`);
  }
  const band = bandForLevel(character.level);
  out.push(...band.milestones);
  return out;
}

// ── Deity ───────────────────────────────────────────────────

/** faith-flavored advice: how the character's deity plays with their race and the world */
export function deityAdvice(character: CharacterProfile): string | null {
  const deity = character.deityId ? DEITY_BY_ID[character.deityId] : undefined;
  if (!deity) return null;
  const race = RACE_BY_ID[character.raceId];
  const parts: string[] = [];

  if (race && deity.alignment === 'evil' && race.alignment !== 'evil') {
    parts.push(
      `You follow ${deity.name}, ${deity.epithet} — keep the faith quiet in good cities; ` +
        `priests who spot ${deity.name}'s marks will remember it, and several "worshiper" ` +
        `quest lines close to you while their rivals' open.`
    );
  } else if (race && deity.alignment === 'good' && race.alignment === 'evil') {
    parts.push(
      `A ${race.name} sworn to ${deity.name}, ${deity.epithet}? A hard road — your own city ` +
        `distrusts converts, but ${deity.name}'s temples will trade with you when no other ` +
        `good-aligned door opens.`
    );
  } else {
    parts.push(
      `As a follower of ${deity.name}, ${deity.epithet}, expect warmer welcomes from ` +
        `${deity.followers.charAt(0).toLowerCase()}${deity.followers.slice(1)} — and colder ` +
        `ones from that god's rivals. Deity-marked "worshiper" gear on vendors is yours to use.`
    );
  }

  if (deity.planeZoneId) {
    parts.push(
      character.level >= 46
        ? `Your god's own plane is open to you — a pilgrimage worth raiding.`
        : `At level 46 you can walk your god's own plane (${46 - character.level} levels away).`
    );
  }
  return parts.join(' ');
}

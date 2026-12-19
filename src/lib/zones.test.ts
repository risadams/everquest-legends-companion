import { describe, it, expect } from 'vitest';
import { ZONES, ZONE_BY_ID, CONTINENTS } from '../data/zones';
import { MAX_LEVEL } from '../data/meta';

describe('zone data integrity', () => {
  it('zone ids are unique', () => {
    expect(new Set(ZONES.map((z) => z.id)).size).toBe(ZONES.length);
  });

  // Genuinely one-way links, confirmed against the client's map files.
  const KNOWN_ONE_WAY = new Set([
    'lower-guk -> innothule' // gukbottom: "portal to Innothule Swamp"; Innothule only reaches Upper Guk
  ]);

  it('connections are reciprocal (zone lines, translocators and portals work both ways)', () => {
    const oneWay: string[] = [];
    for (const z of ZONES) {
      for (const c of z.connections) {
        const other = ZONE_BY_ID[c];
        const key = `${z.id} -> ${c}`;
        if (other && !other.connections.includes(z.id) && !KNOWN_ONE_WAY.has(key)) oneWay.push(key);
      }
    }
    expect(oneWay).toEqual([]);
  });

  it('no zone lists itself or a duplicate connection', () => {
    for (const z of ZONES) {
      expect(z.connections.includes(z.id), z.id).toBe(false);
      expect(new Set(z.connections).size, z.id).toBe(z.connections.length);
    }
  });

  it('levels sit inside 1..MAX_LEVEL with min <= max', () => {
    for (const z of ZONES) {
      expect(z.levelMin, z.id).toBeGreaterThanOrEqual(1);
      expect(z.levelMax, z.id).toBeLessThanOrEqual(MAX_LEVEL);
      expect(z.levelMin, z.id).toBeLessThanOrEqual(z.levelMax);
    }
  });

  it('overview-map positions are inside the 0-100 sheet', () => {
    for (const z of ZONES) {
      for (const v of [z.mapX, z.mapY]) {
        expect(v, z.id).toBeGreaterThanOrEqual(0);
        expect(v, z.id).toBeLessThanOrEqual(100);
      }
    }
  });

  it('every continent has zones, and Kunark is reached from the old world', () => {
    for (const c of CONTINENTS) {
      expect(ZONES.some((z) => z.continent === c), c).toBe(true);
    }
    const kunark = new Set(ZONES.filter((z) => z.continent === 'kunark').map((z) => z.id));
    const gateways = ZONES.filter(
      (z) => z.continent !== 'kunark' && z.connections.some((c) => kunark.has(c))
    ).map((z) => z.id);
    expect(gateways.sort()).toEqual(['butcherblock', 'oasis']);
  });
});

import { describe, it, expect } from 'vitest';
import { GEAR } from '../data/gear';
import { MONSTERS } from '../data/monsters';
import { ZONE_BY_ID } from '../data/zones';
import { CLASS_BY_ID } from '../data/classes';
import { MAX_LEVEL } from '../data/meta';

describe('gear data integrity', () => {
  const monsters = new Map(MONSTERS.map((m) => [m.id, m]));

  it('every item has a unique id, a real zone, and known classes', () => {
    const ids = new Set<string>();
    for (const g of GEAR) {
      expect(ids.has(g.id), `duplicate gear id ${g.id}`).toBe(false);
      ids.add(g.id);
      expect(ZONE_BY_ID[g.zoneId], `${g.id} zone ${g.zoneId}`).toBeDefined();
      for (const c of g.classes ?? []) expect(CLASS_BY_ID[c], `${g.id} class ${c}`).toBeDefined();
      expect(g.levelMin).toBeGreaterThan(0);
      expect(g.levelMin).toBeLessThanOrEqual(MAX_LEVEL);
    }
  });

  it('a linked monster exists and farms in the same zone as the item', () => {
    for (const g of GEAR) {
      if (!g.monsterId) continue;
      const m = monsters.get(g.monsterId);
      expect(m, `${g.id} monster ${g.monsterId}`).toBeDefined();
      expect(m!.zoneId, `${g.id} zone vs ${g.monsterId}`).toBe(g.zoneId);
    }
  });

  it('Kunark items are obtainable now that Rulers of Kunark is live', () => {
    for (const g of GEAR) {
      if (ZONE_BY_ID[g.zoneId]?.continent !== 'kunark') continue;
      expect(g.available, `${g.id} still flagged unavailable`).not.toBe(false);
    }
  });
});

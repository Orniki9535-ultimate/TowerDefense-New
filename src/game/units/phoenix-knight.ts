import type { Unit } from '../types.ts';

export const phoenixKnight: Unit = {
  id: 'phoenix-knight', name: 'Phoenix Knight',
  desc: 'Fast, wide fire splash',
  rarity: 3, element: 'fire', cost: 60, dmg: 30, cd: 1, range: 140, splash: 50, aura: '#ef4444',
  skill: { name: 'Rebirth Blaze', desc: 'fire nova around it', cd: 8, r: 140, mult: 3, fx: 'nova', col: '#f97316' },
  look: { skin: '#f6d0b1', hat: 'plume', hatCol: '#ef4444', outfit: '#b91c1c', trim: '#fbbf24', weapon: 'sword', weaponCol: '#fdba74', wings: '#fb923c' },
};

import type { Unit } from '../types.ts';

export const starSage: Unit = {
  id: 'star-sage', name: 'Starlight Sage',
  rarity: 4, element: 'light', desc: 'Fast long-range strikes', cost: 90, dmg: 55, cd: 0.9, range: 180, target: 'strong', aura: '#f0abfc',
  skill: { name: 'Starfall', desc: 'x3 hit on every enemy', cd: 10, r: 0, mult: 3, fx: 'pillar', col: '#f472b6' },
  look: { skin: '#8d5a3b', hair: '#f5d0fe', style: 'long', hat: 'wizard', hatCol: '#86198f', outfit: '#a21caf', trim: '#fde047', weapon: 'staff', weaponCol: '#fde047' },
};

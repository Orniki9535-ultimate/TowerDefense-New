import type { Unit } from '../types.ts';

export const highPriestess: Unit = {
  id: 'high-priestess', name: 'High Priestess',
  desc: 'Huge slowing blast',
  rarity: 4, element: 'light', cost: 90, dmg: 70, cd: 1.5, range: 160, splash: 70, slow: 0.5, aura: '#facc15',
  skill: { name: 'Heaven\'s Blessing', desc: 'hits every enemy, slows', cd: 10, r: 0, mult: 2, slow: 0.5, fx: 'pillar', col: '#facc15' },
  look: { skin: '#f6d0b1', hair: '#fde68a', style: 'long', hat: 'band', hatCol: '#facc15', outfit: '#fffbeb', trim: '#eab308', weapon: 'staff', weaponCol: '#fde047', halo: '#facc15' },
};

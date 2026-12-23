import type { Unit } from '../types.ts';

export const sakuraDancer: Unit = {
  id: 'sakura-dancer', name: 'Sakura Dancer',
  rarity: 3, element: 'light', desc: 'Petal splash that slows', cost: 60, dmg: 26, cd: 1.1, range: 150, splash: 50, slow: 0.6, aura: '#f9a8d4',
  skill: { name: 'Petal Storm', desc: 'near-freezes everything nearby', cd: 9, r: 160, mult: 1, slow: 0.15, fx: 'petals' },
  look: { skin: '#f6d0b1', hair: '#f472b6', style: 'buns', outfit: '#fce7f3', trim: '#db2777', weapon: 'fan', weaponCol: '#f9a8d4' },
};

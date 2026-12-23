import type { Unit } from '../types.ts';

export const spiritMedium: Unit = {
  id: 'spirit-medium', name: 'Spirit Medium',
  rarity: 4, element: 'light', desc: 'Summoner: 2 spirit wisps fly out to strike', cost: 90, dmg: 30, cd: 0.8, range: 140, wisps: 2, aura: '#fb923c',
  skill: { name: 'Spirit Parade', desc: '+3 wisps for 6s', cd: 10, r: 0, mult: 0, wisps: 3, wispT: 6, fx: 'wisps' },
  look: { skin: '#e9dff0', hair: '#1f2937', style: 'bob', outfit: '#fef3c7', trim: '#ea580c', weapon: 'lantern', weaponCol: '#fdba74', halo: '#fdba74' },
};

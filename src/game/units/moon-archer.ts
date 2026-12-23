import type { Unit } from '../types.ts';

export const moonArcher: Unit = {
  id: 'moon-archer', name: 'Moon Archer',
  desc: 'Far sniper that slows',
  rarity: 3, element: 'dark', cost: 60, dmg: 60, cd: 1.8, range: 200, target: 'strong', slow: 0.6, aura: '#c4b5fd',
  skill: { name: 'Moon Arrow', desc: 'x6 hit on the toughest, slows', cd: 7, r: 0, top: 1, mult: 6, slow: 0.3, fx: 'beam' },
  look: { skin: '#e9dff0', hair: '#ede9fe', style: 'long', hat: 'band', hatCol: '#8b5cf6', outfit: '#4c1d95', trim: '#c4b5fd', weapon: 'bow', weaponCol: '#ddd6fe', ears: true },
};

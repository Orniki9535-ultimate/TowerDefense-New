import type { Unit } from '../types.ts';

export const frostKnight: Unit = {
  id: 'frost-knight', name: 'Frost Knight',
  rarity: 2, element: 'ice', desc: 'Icy hammer splash that slows', cost: 35, dmg: 7, cd: 1, range: 105, splash: 45, slow: 0.45, aura: '#93c5fd',
  look: { skin: '#f6d0b1', hat: 'helm', hatCol: '#93c5fd', outfit: '#1e40af', trim: '#e0f2fe', weapon: 'hammer', weaponCol: '#bfdbfe' },
};

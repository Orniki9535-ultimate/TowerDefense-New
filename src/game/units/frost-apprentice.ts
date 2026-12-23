import type { Unit } from '../types.ts';

export const frostApprentice: Unit = {
  id: 'frost-apprentice', name: 'Frost Apprentice',
  desc: 'Slows what it hits',
  rarity: 0, element: 'ice', cost: 20, dmg: 3, cd: 1, range: 100, slow: 0.5, aura: '#67e8f9',
  look: { skin: '#f6d0b1', hair: '#e0f2fe', style: 'bob', hat: 'wizard', hatCol: '#0284c7', outfit: '#0369a1', trim: '#bae6fd', weapon: 'staff', weaponCol: '#67e8f9' },
};

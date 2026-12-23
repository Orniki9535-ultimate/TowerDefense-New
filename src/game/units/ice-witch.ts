import type { Unit } from '../types.ts';

export const iceWitch: Unit = {
  id: 'ice-witch', name: 'Ice Witch',
  desc: 'Freezing splash',
  rarity: 2, element: 'ice', cost: 35, dmg: 5, cd: 1.2, range: 110, splash: 40, slow: 0.4, aura: '#7dd3fc',
  look: { skin: '#e9dff0', hair: '#93c5fd', style: 'long', hat: 'wizard', hatCol: '#3730a3', outfit: '#4338ca', trim: '#a5f3fc', weapon: 'staff', weaponCol: '#a5f3fc' },
};

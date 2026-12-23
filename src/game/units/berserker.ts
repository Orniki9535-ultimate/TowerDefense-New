import type { Unit } from '../types.ts';

export const berserker: Unit = {
  id: 'berserker', name: 'Flame Berserker',
  desc: 'Axe swings that hit a whole group',
  rarity: 1, element: 'fire', cost: 30, dmg: 10, cd: 1.6, range: 100, splash: 45, aura: '#facc15',
  look: { skin: '#c98f63', hair: '#dc2626', style: 'spiky', hat: 'band', hatCol: '#facc15', outfit: '#7f1d1d', trim: '#fbbf24', weapon: 'axe', weaponCol: '#e5e7eb', beard: '#dc2626' },
};

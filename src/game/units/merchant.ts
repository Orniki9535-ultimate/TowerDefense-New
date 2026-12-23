import type { Unit } from '../types.ts';

export const merchant: Unit = {
  id: 'merchant', name: 'Merchant',
  desc: 'Makes gold, never attacks',
  rarity: 1, element: 'dark', cost: 25, max: 3, dmg: 0, cd: 6, range: 0, farm: 5, aura: '#f472b6',
  look: { skin: '#f6d0b1', hair: '#713f12', style: 'short', hat: 'feather', hatCol: '#be185d', outfit: '#9d174d', trim: '#fbcfe8', weapon: 'bag', weaponCol: '#d97706' },
};

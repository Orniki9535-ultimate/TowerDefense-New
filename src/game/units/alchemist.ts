import type { Unit } from '../types.ts';

export const alchemist: Unit = {
  id: 'alchemist', name: 'Ember Alchemist',
  desc: 'Explosive flasks that splash',
  rarity: 2, element: 'fire', cost: 40, dmg: 18, cd: 1.4, range: 110, splash: 50, aura: '#f97316',
  look: { skin: '#f6d0b1', hair: '#ea580c', style: 'spiky', hat: 'goggles', hatCol: '#78350f', outfit: '#a16207', trim: '#fef3c7', weapon: 'flask', weaponCol: '#f97316' },
};

import type { Unit } from '../types.ts';

export const emberRogue: Unit = {
  id: 'ember-rogue', name: 'Ember Rogue',
  desc: 'Rapid daggers, short range',
  rarity: 0, element: 'fire', cost: 15, dmg: 3, cd: 0.3, range: 90, aura: '#fb923c',
  look: { skin: '#c98f63', hat: 'hood', hatCol: '#c2410c', outfit: '#7c2d12', trim: '#fdba74', weapon: 'daggers', weaponCol: '#fed7aa' },
};

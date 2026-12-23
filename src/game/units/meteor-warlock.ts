import type { Unit } from '../types.ts';

export const meteorWarlock: Unit = {
  id: 'meteor-warlock', name: 'Meteor Warlock',
  desc: 'Molten blasts that splash a crowd',
  rarity: 4, element: 'fire', cost: 95, dmg: 80, cd: 1.5, range: 150, splash: 70, aura: '#f97316',
  skill: { name: 'Meteor Shower', desc: 'x3 hit on the 6 toughest foes', cd: 10, r: 0, top: 6, mult: 3, fx: 'pillar', col: '#f97316' },
  look: { skin: '#b45f4d', hair: '#1c1917', style: 'long', hat: 'horns', hatCol: '#292524', outfit: '#431407', trim: '#fb923c', weapon: 'staff', weaponCol: '#ef4444', eyes: '#dc2626' },
};

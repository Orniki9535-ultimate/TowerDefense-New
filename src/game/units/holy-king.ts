import type { Unit } from '../types.ts';

export const holyKing: Unit = {
  id: 'holy-king', name: 'Holy King',
  rarity: 5, element: 'light', desc: 'Royal strikes on the toughest', cost: 120, dmg: 130, cd: 0.9, range: 160, target: 'strong', aura: '#fbbf24',
  skill: { name: 'Royal Decree', desc: 'x8 hit on the 3 toughest, +gold', cd: 10, r: 0, top: 3, mult: 8, gold: 30, fx: 'slash', col: '#facc15' },
  look: { skin: '#f6d0b1', hair: '#fef3c7', style: 'short', hat: 'crown', hatCol: '#facc15', outfit: '#fffbeb', trim: '#ca8a04', weapon: 'greatsword', weaponCol: '#fef08a', cape: '#dc2626', beard: '#fef3c7' },
};

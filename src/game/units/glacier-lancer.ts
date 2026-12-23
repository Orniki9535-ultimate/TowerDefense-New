import type { Unit } from '../types.ts';

export const glacierLancer: Unit = {
  id: 'glacier-lancer', name: 'Glacier Lancer',
  desc: 'Boss hunter: long-range strikes on the toughest foe',
  rarity: 4, element: 'ice', cost: 95, dmg: 72, cd: 1, range: 170, target: 'strong', slow: 0.8, aura: '#7dd3fc',
  skill: { name: 'Glacial Lance', desc: 'x5 hit + slow on the 3 toughest foes', cd: 10, r: 0, top: 3, mult: 5, slow: 0.5, fx: 'beam', col: '#38bdf8' },
  look: { skin: '#f6d0b1', hat: 'plume', hatCol: '#e0f2fe', outfit: '#0c4a6e', trim: '#7dd3fc', weapon: 'spear', weaponCol: '#38bdf8', cape: '#0ea5e9' },
};

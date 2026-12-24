import type { Unit } from '../types.ts';

export const abyssKnight: Unit = {
  id: 'abyss-knight', name: 'Abyss Knight',
  rarity: 4, element: 'dark', desc: 'Dark flame blast', cost: 95, dmg: 90, cd: 1.8, range: 140, splash: 70, aura: '#a855f7',
  skill: { name: 'Black Flame', desc: 'x4 nova around it', cd: 9, r: 140, mult: 4, fx: 'blackFlame', col: '#a855f7' },
  look: { shape: 'knight', skin: '#a393d1', hatCol: '#473874', outfit: '#2a2145', trim: '#c084fc', eyes: '#e879f9', cape: '#6d28d9', weapon: 'voidblade', weaponCol: '#a855f7', flame: '#a855f7' },
};

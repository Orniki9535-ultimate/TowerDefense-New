import type { Unit } from '../types.ts';

export const abyssKnight: Unit = {
  id: 'abyss-knight', name: 'Abyss Knight',
  rarity: 4, element: 'dark', desc: 'Dark flame blast', cost: 95, dmg: 90, cd: 1.8, range: 140, splash: 70, aura: '#6366f1',
  skill: { name: 'Black Flame', desc: 'x4 nova around it', cd: 9, r: 140, mult: 4, fx: 'nova', col: '#3b0764' },
  look: { skin: '#e9dff0', hat: 'horned', hatCol: '#312e81', outfit: '#1e1b4b', trim: '#818cf8', weapon: 'greatsword', weaponCol: '#6366f1', cape: '#4338ca', face: 'visor', eyes: '#a5b4fc' },
};

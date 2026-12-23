import type { Unit } from '../types.ts';

export const eclipseQueen: Unit = {
  id: 'eclipse-queen', name: 'Eclipse Queen',
  rarity: 5, element: 'dark', desc: 'Huge slowing void blast', cost: 120, dmg: 110, cd: 1.3, range: 170, splash: 60, slow: 0.5, aura: '#a78bfa',
  skill: { name: 'Total Eclipse', desc: 'x5 hit on every enemy and freezes them', cd: 12, r: 0, mult: 5, slow: 0.01, fx: 'eclipse', col: '#fde047' },
  look: { skin: '#e9dff0', hair: '#1e1b4b', style: 'long', hat: 'crown', hatCol: '#fde047', outfit: '#2e1065', trim: '#fde047', weapon: 'orb', weaponCol: '#a78bfa', wings: '#312e81', halo: '#a78bfa' },
};

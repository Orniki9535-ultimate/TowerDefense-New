import type { Unit } from '../types.ts';

export const tideReaver: Unit = {
  id: 'tide-reaver', name: 'Tide Reaver',
  moonWeight: 50, rarity: 3, element: 'ice', cost: 78, dmg: 32, cd: 0.95, range: 140, splash: 48, desc: 'A sea raider with a blade as heavy as an anchor.', aura: '#38bdf8',
  skill: { name: 'Water Prison', icon: 'vortex', desc: 'Hits enemies around the lead target for ×2.5 damage and slows them by 55%', cd: 8, r: 150, area: 60, mult: 2.5, slow: 0.45, fx: 'waterPrison' },
  look: { skin: '#c98f63', hair: '#0e7490', style: 'spiky', hat: 'band', hatCol: '#0f172a', outfit: '#155e75', trim: '#a5f3fc', weapon: 'greatsword', weaponCol: '#7dd3fc' },
};

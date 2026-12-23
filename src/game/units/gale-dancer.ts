import type { Unit } from '../types.ts';

export const galeDancer: Unit = {
  id: 'gale-dancer', name: 'Gale Dancer',
  moonWeight: 120, rarity: 3, element: 'light', cost: 72, dmg: 39, cd: 0.85, range: 165, desc: 'One sweep of the war fan cuts a path through a crowd.', aura: '#2dd4bf',
  skill: { name: 'Wind Scythe', icon: 'wind', desc: 'Cuts a wide line toward the lead enemy for ×2.8 damage to every enemy in its path', cd: 8, r: 175, pierce: 26, mult: 2.8, fx: 'beam' },
  look: { skin: '#f6d0b1', hair: '#fbbf24', style: 'buns', outfit: '#134e4a', trim: '#5eead4', weapon: 'fan', weaponCol: '#2dd4bf' },
};

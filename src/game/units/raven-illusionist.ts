import type { Unit } from '../types.ts';

export const ravenIllusionist: Unit = {
  id: 'raven-illusionist', name: 'Raven Illusionist',
  moonWeight: 4, rarity: 5, element: 'dark', cost: 95, dmg: 90, cd: 0.85, range: 150, desc: 'Traps enemies in a flock of illusory ravens.', aura: '#e65265',
  skill: { name: 'Raven Nightmare', icon: 'clone', desc: 'Hits and stops up to 7 enemies for 2.4s (1.2s on bosses), then slows susceptible targets by 40% for 1.5s', cd: 10, r: 170, top: 7, mult: 2, stun: 2.4, afterSlow: 0.6, fx: 'ravens', col: '#e65265' },
  look: { skin: '#e9dff0', hat: 'hood', hatCol: '#171926', outfit: '#20212c', trim: '#be123c', weapon: 'scythe', weaponCol: '#e65265', wings: '#171926', eyes: '#e11d48' },
};

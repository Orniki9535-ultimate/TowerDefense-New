import type { Unit } from '../types.ts';

export const bladeJuggler: Unit = {
  id: 'blade-juggler', name: 'Blade Juggler',
  moonWeight: 320, rarity: 3, element: 'fire', cost: 68, dmg: 26, cd: 0.7, range: 130, splash: 43, desc: 'Never seen with fewer than six knives in the air.', aura: '#fb7185',
  skill: { name: 'Rising Blades', icon: 'shuriken', desc: 'Hits enemies in a wide forward fan for ×2.4 damage', cd: 7, r: 145, fan: 0.62, mult: 2.4, fx: 'blades' },
  look: { skin: '#f6d0b1', hair: '#881337', style: 'bob', outfit: '#e11d48', trim: '#fecdd3', weapon: 'knives', weaponCol: '#e5e7eb' },
};

import type { Unit } from '../types.ts';

export const earthTrapper: Unit = {
  id: 'earth-trapper', name: 'Earth Trapper',
  moonWeight: 160, rarity: 3, element: 'thunder', cost: 76, dmg: 42, cd: 1, range: 140, desc: 'Digs in ahead of the enemy and waits.', aura: '#e5ae65',
  skill: { name: 'Underground Ambush', icon: 'trap', desc: 'Sets a trap ahead of the lead enemy. When crossed, deals ×3.6 damage and stops nearby enemies for 0.65s (half on bosses)', cd: 8, r: 155, trap: 48, mult: 3.6, stun: 0.65, fx: 'earthAmbush' },
  look: { skin: '#c98f63', hair: '#78716c', style: 'spiky', hat: 'goggles', hatCol: '#44403c', outfit: '#4d7c0f', trim: '#e5ae65', weapon: 'pick', weaponCol: '#d6d3d1' },
};

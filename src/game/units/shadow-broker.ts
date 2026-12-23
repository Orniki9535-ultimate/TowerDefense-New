import type { Unit } from '../types.ts';

export const shadowBroker: Unit = {
  id: 'shadow-broker', name: 'Shadow Broker',
  moonWeight: 220, rarity: 3, element: 'dark', cost: 72, max: 2, dmg: 0, cd: 3.5, range: 135, farm: 8, desc: 'Every shadow has a price, and this one collects.', aura: '#c4b5fd',
  skill: { name: 'Shadow Bind', icon: 'bounty', desc: 'Stops up to 6 enemies for 1.4s (0.7s on bosses) and marks them for 7s. Each pays 7 extra gold on defeat', cd: 10, r: 145, top: 6, stun: 1.4, bounty: 7, duration: 7, fx: 'shadowBind', col: '#8172b1' },
  look: { skin: '#e9dff0', hair: '#18181b', style: 'short', hat: 'tophat', hatCol: '#3b0764', outfit: '#27272a', trim: '#a78bfa', weapon: 'bag', weaponCol: '#8172b1', eyes: '#7c3aed' },
};

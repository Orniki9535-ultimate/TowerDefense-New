import type { Unit } from '../types.ts';

export const stormblade: Unit = {
  id: 'stormblade', name: 'Stormblade',
  rarity: 3, element: 'thunder', desc: 'Rapid cuts on the toughest', cost: 65, dmg: 24, cd: 0.5, range: 130, target: 'strong', aura: '#60a5fa',
  skill: { name: 'Chain Lightning', desc: 'x3 hit on the 5 toughest', cd: 7, r: 0, top: 5, mult: 3, fx: 'chain', col: '#bfdbfe' },
  look: { skin: '#f6d0b1', hair: '#dbeafe', style: 'spiky', outfit: '#1e3a8a', trim: '#60a5fa', weapon: 'daggers', weaponCol: '#fde047', cape: '#2563eb' },
};

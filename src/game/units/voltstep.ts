import type { Unit } from '../types.ts';

export const voltstep: Unit = {
  id: 'voltstep', name: 'Voltstep Swordsman',
  moonWeight: 15, rarity: 4, element: 'thunder', cost: 85, dmg: 65, cd: 0.85, range: 160, desc: 'Strikes before the thunder is heard.', aura: '#60a5fa',
  skill: { name: 'Arc Current', icon: 'spark', desc: 'Strikes up to 6 enemies for ×3.5 damage each, jumping up to 90 range between hits', cd: 8, r: 160, chain: 6, jump: 90, mult: 3.5, fx: 'chain', col: '#93c5fd' },
  look: { skin: '#f6d0b1', hair: '#e11d48', style: 'bob', hat: 'band', hatCol: '#f8fafc', outfit: '#1e40af', trim: '#93c5fd', weapon: 'rapier', weaponCol: '#93c5fd', cape: '#facc15' },
};

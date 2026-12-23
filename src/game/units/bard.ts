import type { Unit } from '../types.ts';

export const bard: Unit = {
  id: 'bard', name: 'Bard',
  rarity: 2, element: 'ice', desc: 'Support: +25% attack speed nearby', cost: 45, max: 3, dmg: 0, cd: 1, range: 90, buff: { spd: 0.25 }, aura: '#5eead4',
  look: { skin: '#f6d0b1', hair: '#b45309', style: 'bob', hat: 'feather', hatCol: '#0d9488', outfit: '#0f766e', trim: '#ccfbf1', weapon: 'lute', weaponCol: '#d97706' },
};

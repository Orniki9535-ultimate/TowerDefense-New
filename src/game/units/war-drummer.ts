import type { Unit } from '../types.ts';

export const warDrummer: Unit = {
  id: 'war-drummer', name: 'War Drummer',
  rarity: 1, element: 'fire', desc: 'Support: +20% damage nearby', cost: 30, max: 4, dmg: 0, cd: 1, range: 90, buff: { dmg: 0.2 }, aura: '#fde047',
  look: { skin: '#8d5a3b', hair: '#1c1917', style: 'spiky', hat: 'band', hatCol: '#dc2626', outfit: '#b45309', trim: '#fde047', weapon: 'drum', weaponCol: '#dc2626' },
};

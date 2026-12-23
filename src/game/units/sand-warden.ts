import type { Unit } from '../types.ts';

export const sandWarden: Unit = {
  id: 'sand-warden', name: 'Sand Warden',
  moonWeight: 30, rarity: 4, element: 'light', cost: 90, max: 2, dmg: 0, cd: 2, range: 130, walls: 3, wallHp: 1.5, desc: 'Raises barricades from desert sand.', aura: '#f4ba69',
  skill: { name: 'Sand Bastion', icon: 'barrier', desc: 'Restores and replaces up to three sand barricades, each with 50% more HP than a standard wall', cd: 8, r: 130, walls: true, fx: 'sand', col: '#f4ba69' },
  look: { skin: '#8d5a3b', hat: 'turban', hatCol: '#f5deb3', outfit: '#92400e', trim: '#f4ba69', weapon: 'staff', weaponCol: '#f4ba69', beard: '#292524' },
};

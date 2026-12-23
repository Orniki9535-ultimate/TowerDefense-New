import type { Unit } from '../types.ts';

export const plagueDoctor: Unit = {
  id: 'plague-doctor', name: 'Plague Doctor',
  moonWeight: 80, rarity: 3, element: 'ice', cost: 74, dmg: 30, cd: 1.05, range: 135, desc: 'Fights sickness with a worse one.', aura: '#c084fc',
  skill: { name: 'Poison Mist', icon: 'venom', desc: 'Poisons enemies in a cloud for 6s, dealing 85% of this unit’s attack damage per second through hit-count shields', cd: 9, r: 145, area: 62, poison: 0.85, duration: 6, fx: 'poisonMist' },
  look: { skin: '#e7e5e4', hat: 'tophat', hatCol: '#27272a', outfit: '#3f3f46', trim: '#84cc16', weapon: 'flask', weaponCol: '#c084fc', face: 'beak' },
};

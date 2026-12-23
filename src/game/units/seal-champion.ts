import type { Unit } from '../types.ts';

export const sealChampion: Unit = {
  id: 'seal-champion', name: 'Moonseal Champion',
  moonWeight: 1, rarity: 5, element: 'fire', cost: 100, dmg: 125, cd: 0.9, range: 160, target: 'strong', desc: 'Drives a sphere of moonlight into the strongest enemy.', aura: '#38bdf8',
  skill: { name: 'Moonseal Burst', icon: 'seal', desc: 'Marks the strongest enemy to take 30% more damage for 6s, then strikes it for ×5.5 attack damage. Defeating it releases a ×2.5 burst', cd: 10, r: 185, top: 1, expose: 0.3, duration: 6, mult: 5.5, sealBurst: { radius: 50, mult: 2.5 }, fx: 'moonseal', col: '#7dd3fc' },
  look: { skin: '#c98f63', hair: '#eef2ff', style: 'long', hat: 'horns', hatCol: '#facc15', outfit: '#9f1239', trim: '#facc15', weapon: 'orb', weaponCol: '#38bdf8', cape: '#1e1b4b' },
};

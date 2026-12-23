import type { Unit } from '../types.ts';

export const vampireLord: Unit = {
  id: 'vampire-lord', name: 'Vampire Lord',
  desc: 'Summoner: 3 shadow bats swoop in to strike',
  rarity: 4, element: 'dark', cost: 90, dmg: 24, cd: 0.8, range: 150, wisps: 3, aura: '#a855f7',
  skill: { name: 'Night Swarm', desc: 'x2 hit on foes in range, +3 bats for 6s', cd: 10, r: 150, mult: 2, wisps: 3, wispT: 6, fx: 'wisps' },
  look: { skin: '#e9dff0', hair: '#18181b', style: 'short', outfit: '#1c1917', trim: '#dc2626', cape: '#7f1d1d', wings: '#3b0764', eyes: '#dc2626', fangs: true },
};

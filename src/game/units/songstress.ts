import type { Unit } from '../types.ts';

export const songstress: Unit = {
  id: 'songstress', name: 'Aurora Songstress',
  rarity: 4, element: 'ice', desc: 'Support: +25% dmg, +20% speed, +15% range nearby', cost: 100, max: 2, dmg: 0, cd: 1, range: 110, buff: { dmg: 0.25, spd: 0.2, rng: 0.15 }, aura: '#86efac',
  skill: { name: 'Aurora Song', desc: 'allies nearby attack x2 speed for 4s', cd: 12, r: 0, mult: 0, haste: 4, fx: 'aurora' },
  look: { skin: '#f6d0b1', hair: '#a7f3d0', style: 'long', outfit: '#ecfeff', trim: '#22d3ee', weapon: 'harp', weaponCol: '#facc15', wings: '#a5f3fc', halo: '#86efac' },
};

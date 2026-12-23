import type { Unit } from '../types.ts';

export const mason: Unit = {
  id: 'mason', name: 'Dwarf Mason',
  rarity: 3, element: 'ice', desc: 'Summoner: builds 2 road walls enemies must break', cost: 55, max: 3, dmg: 0, cd: 8, range: 110, walls: 2, aura: '#d97706',
  skill: { name: 'Emergency Repairs', desc: 'repairs and refills their walls', cd: 12, r: 0, mult: 0, walls: true, fx: 'timber', col: '#a16207' },
  look: { skin: '#c98f63', hair: '#b45309', style: 'short', hat: 'helm', hatCol: '#facc15', outfit: '#57534e', trim: '#f59e0b', weapon: 'hammer', weaponCol: '#a8a29e', beard: '#b45309' },
};

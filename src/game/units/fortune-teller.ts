import type { Unit } from '../types.ts';

export const fortuneTeller: Unit = {
  id: 'fortune-teller', name: 'Fortune Teller',
  rarity: 4, element: 'thunder', desc: 'Support + gold: small dmg/speed aura, Golden Rain pays gold', cost: 100, max: 2, dmg: 0, cd: 1, range: 90, buff: { dmg: 0.08, spd: 0.08 }, aura: '#facc15',
  skill: { name: 'Golden Rain', desc: 'allies nearby earn +3 gold per kill for 5s, +8 gold', cd: 12, r: 0, mult: 0, rich: { n: 3, t: 5 }, gold: 8, fx: 'coins', col: '#eab308' },
  look: { skin: '#8d5a3b', hair: '#3b0764', style: 'long', hat: 'turban', hatCol: '#7e22ce', outfit: '#a16207', trim: '#fde047', weapon: 'orb', weaponCol: '#fde047' },
};

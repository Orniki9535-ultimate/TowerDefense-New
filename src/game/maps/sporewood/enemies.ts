import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Sporeling', hp: 1.1, speed: 1, gold: 4, size: 40, leak: 1, body: '#e9d8c3', split: { kind: 'slime', n: 2, hp: 0.3 },
    look: { outfit: '#e9d8c3', face: 'evil', skin: '#f3e3d0', hat: 'mushroom', hatCol: '#a21caf', trim: '#c4b5a5' } },
  runner: { name: 'Cap Hopper', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#e9d8c3',
    look: { outfit: '#e9d8c3', face: 'evil', skin: '#f3e3d0', hat: 'mushroom', hatCol: '#f472b6', trim: '#c4b5a5' } },
  tank: { name: 'Treant', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#5b3a22', regen: 0.015,
    look: { outfit: '#5b3a22', face: 'evil', shape: 'golem', skin: '#7a5230', hat: 'leaves', hatCol: '#4d7c0f', trim: '#a3e635', eyes: '#d9f99d' } },
  boss: { name: 'Mushroom Queen', hp: 20, speed: 0.52, gold: 44, size: 68, leak: 5, body: '#a21caf', regen: 0.012, summon: { kind: 'slime', n: 2, every: 7, hp: 0.5 },
    look: { outfit: '#a21caf', face: 'evil', skin: '#f3e3d0', hat: 'mushroom', hatCol: '#be185d', hair: '#f5d0fe', style: 'long', trim: '#fce7f3', weapon: 'staff', weaponCol: '#d9f99d' } },
  'reinforced-runner': { name: 'Spore Flicker', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#db78ae', blink: { every: 5, distance: 38 },
    look: { outfit: '#db78ae', face: 'evil', skin: '#f3e3d0', hat: 'mushroom', hatCol: '#0d9488', trim: '#ccfbf1' } },
  'reinforced-tank': { name: 'Barkshield Treant', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#836c94', regen: 0, shield: 3,
    look: { outfit: '#836c94', face: 'evil', shape: 'golem', skin: '#75658a', hat: 'leaves', hatCol: '#7e22ce', trim: '#e9d5ff', eyes: '#f5d0fe' } },
};

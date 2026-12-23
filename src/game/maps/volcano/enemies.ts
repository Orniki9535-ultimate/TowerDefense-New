import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Magma Imp', split: { kind: 'slime', n: 2, hp: 0.35 }, hp: 1, speed: 1, gold: 3, size: 40, leak: 1, body: '#f97316',
    look: { outfit: '#f97316', face: 'evil', skin: '#f97316', hat: 'horns', hatCol: '#44403c', trim: '#fde047', eyes: '#7f1d1d' } },
  runner: { name: 'Ember Imp', dodge: 0.3, hp: 0.5, speed: 1.9, gold: 3, size: 32, leak: 1, body: '#ef4444',
    look: { outfit: '#ef4444', face: 'evil', skin: '#ef4444', hat: 'horns', hatCol: '#1c1917', trim: '#fdba74', wings: '#7f1d1d' } },
  tank: { name: 'Obsidian Golem', armor: 0.4, hp: 3.3, speed: 0.55, gold: 7, size: 50, leak: 2, body: '#44403c',
    look: { outfit: '#44403c', face: 'evil', shape: 'golem', skin: '#57534e', trim: '#f97316', eyes: '#fb923c' } },
  boss: { name: 'Demon Lord', enrage: { below: 0.5, speed: 1.8 }, hp: 16, speed: 0.5, gold: 45, size: 66, leak: 5, body: '#991b1b',
    look: { outfit: '#991b1b', face: 'evil', skin: '#dc2626', hat: 'horns', hatCol: '#1c1917', trim: '#fbbf24', wings: '#450a0a', weapon: 'greatsword', weaponCol: '#fb923c', eyes: '#facc15' } },
  'reinforced-tank': { name: 'Cinder Golem', armor: 0.2, hp: 3.3, speed: 0.55, gold: 7, size: 50, leak: 2, body: '#a85571', shield: 2,
    look: { outfit: '#a85571', face: 'evil', shape: 'golem', skin: '#a85571', trim: '#fecdd3', eyes: '#fecdd3' } },
};

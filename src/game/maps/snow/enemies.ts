import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Frost Goblin', hp: 1, speed: 1, gold: 3, size: 40, leak: 1, body: '#e0f2fe',
    look: { outfit: '#e0f2fe', face: 'evil', skin: '#7fb6d6', ears: true, hat: 'hood', hatCol: '#f1f5f9', trim: '#64748b', weapon: 'club', weaponCol: '#94a3b8' } },
  runner: { name: 'Ice Sprite', freeze: { r: 70, t: 1.5 }, hp: 0.5, speed: 1.8, gold: 3, size: 32, leak: 1, body: '#67e8f9',
    look: { outfit: '#67e8f9', face: 'evil', shape: 'ghost', skin: '#a5f3fc', hat: 'horns', hatCol: '#e0f2fe', trim: '#0891b2', eyes: '#0e7490' } },
  tank: { name: 'Yeti', noSlow: true, hp: 3.2, speed: 0.5, gold: 7, size: 50, leak: 2, body: '#f8fafc',
    look: { outfit: '#f8fafc', face: 'evil', shape: 'golem', skin: '#e8eef5', hat: 'horns', hatCol: '#94a3b8', trim: '#93c5fd', eyes: '#1d4ed8' } },
  boss: { name: 'Frost Giant', freezeAura: { every: 5, r: 100, t: 2.5 }, hp: 15, speed: 0.5, gold: 40, size: 66, leak: 5, body: '#1d4ed8',
    look: { outfit: '#1d4ed8', face: 'evil', skin: '#93c5fd', hat: 'crown', hatCol: '#e0f2fe', beard: '#f8fafc', trim: '#e0f2fe', weapon: 'hammer', weaponCol: '#bae6fd' } },
  'reinforced-runner': { name: 'Snow Phantom', hp: 0.5, speed: 1.8, gold: 3, size: 32, leak: 1, body: '#818cf8', blink: { every: 4.8, distance: 44 },
    look: { outfit: '#818cf8', face: 'evil', shape: 'ghost', skin: '#c7d2fe', trim: '#6366f1', eyes: '#4338ca' } },
};

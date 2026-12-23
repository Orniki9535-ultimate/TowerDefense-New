import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Sand Raider', hp: 1, speed: 1, gold: 3, size: 40, leak: 1, body: '#d9a441',
    look: { outfit: '#d9a441', face: 'evil', skin: '#c98f63', hat: 'turban', hatCol: '#f5e6c8', trim: '#7c2d12', weapon: 'sword', weaponCol: '#e5e7eb' } },
  runner: { name: 'Dune Thief', dash: { every: 2.5, time: 0.6, k: 2.6 }, hp: 0.5, speed: 2, gold: 3, size: 32, leak: 1, body: '#0f9488',
    look: { outfit: '#0f9488', face: 'evil', skin: '#c98f63', hat: 'hood', hatCol: '#115e59', trim: '#fde68a', weapon: 'daggers', weaponCol: '#fde68a' } },
  tank: { name: 'Mummy', regen: 0.04, hp: 3, speed: 0.55, gold: 6, size: 48, leak: 2, body: '#e7e0c9',
    look: { outfit: '#e7e0c9', face: 'bandage', skin: '#e7e0c9', trim: '#b8ac8a', eyes: '#facc15' } },
  boss: { name: 'Undead Pharaoh', summon: { kind: 'tank', n: 2, every: 6, hp: 0.35 }, hp: 15, speed: 0.5, gold: 40, size: 66, leak: 5, body: '#eab308',
    look: { outfit: '#eab308', face: 'evil', skin: '#b8a77e', hat: 'nemes', hatCol: '#1d4ed8', trim: '#1d4ed8', weapon: 'staff', weaponCol: '#facc15', eyes: '#22d3ee' } },
  'reinforced-runner': { name: 'Mirage Thief', dash: { every: 2.5, time: 0.6, k: 2.6 }, hp: 0.5, speed: 2, gold: 3, size: 32, leak: 1, body: '#f9a8d4', dodge: 0, blink: { every: 5, distance: 40 },
    look: { outfit: '#f9a8d4', face: 'evil', skin: '#c98f63', hat: 'hood', hatCol: '#db2777', trim: '#fff1f2', weapon: 'daggers', weaponCol: '#fce7f3' } },
};

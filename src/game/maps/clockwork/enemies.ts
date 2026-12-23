import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Clockwork Soldier', hp: 1.1, speed: 1, gold: 4, size: 40, leak: 1, body: '#b45309',
    look: { outfit: '#b45309', face: 'evil', skin: '#d6a45c', hat: 'tophat', hatCol: '#7f1d1d', trim: '#fde68a', eyes: '#dc2626', weapon: 'sword', weaponCol: '#e5e7eb' } },
  runner: { name: 'Gear Runner', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#eab308', noSlow: true,
    look: { outfit: '#eab308', face: 'evil', skin: '#fde68a', hat: 'goggles', hatCol: '#78350f', trim: '#78350f', weapon: 'daggers', weaponCol: '#d6d3d1' } },
  tank: { name: 'Boiler Golem', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#422e23', armor: 0.35,
    look: { outfit: '#422e23', face: 'evil', shape: 'golem', skin: '#8a5a3a', trim: '#fb923c', eyes: '#fde047' } },
  boss: { name: 'Iron Colossus', hp: 19, speed: 0.52, gold: 44, size: 68, leak: 5, body: '#b45309', armor: 0.16, enrage: { below: 0.35, speed: 1.45 },
    look: { outfit: '#b45309', face: 'evil', shape: 'golem', skin: '#78716c', hat: 'horned', hatCol: '#57534e', trim: '#fbbf24', eyes: '#ef4444' } },
  'reinforced-runner': { name: 'Phase Runner', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#f0b45c', noSlow: false, blink: { every: 5.2, distance: 36 },
    look: { outfit: '#f0b45c', face: 'evil', skin: '#f0b45c', hat: 'goggles', hatCol: '#5b21b6', trim: '#5b21b6', weapon: 'daggers', weaponCol: '#e9d5ff' } },
  'reinforced-tank': { name: 'Aegis Golem', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#5a656f', armor: 0.2, shield: 4,
    look: { outfit: '#5a656f', face: 'evil', shape: 'golem', skin: '#8595a3', trim: '#67e8f9', eyes: '#67e8f9' } },
};

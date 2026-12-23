import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Dusk Acolyte', hp: 1.15, speed: 1.05, gold: 4, size: 39, leak: 1, body: '#64609c',
    look: { outfit: '#64609c', face: 'evil', skin: '#e9dff0', hat: 'hood', hatCol: '#4a4680', trim: '#e9d5ff', weapon: 'staff', weaponCol: '#c4b5fd' } },
  runner: { name: 'Moon Assassin', hp: 0.58, speed: 1.38, gold: 5, size: 33, leak: 1, body: '#a855f7', blink: { every: 4, distance: 48 },
    look: { outfit: '#a855f7', face: 'evil', skin: '#e9dff0', hat: 'hood', hatCol: '#2f2350', trim: '#f0abfc', weapon: 'daggers', weaponCol: '#f0abfc', eyes: '#c026d3' } },
  tank: { name: 'Masked Guardian', hp: 3.8, speed: 0.6, gold: 9, size: 52, leak: 2, body: '#455477', shield: 4,
    look: { outfit: '#455477', face: 'evil', shape: 'golem', skin: '#6b7ba3', hat: 'helm', hatCol: '#fbbf24', trim: '#a5f3fc', eyes: '#a5f3fc' } },
  boss: { name: 'Veil Warlord', hp: 24, speed: 0.55, gold: 52, size: 70, leak: 5, body: '#69285b', shield: 5, blink: { every: 7, distance: 36 },
    look: { outfit: '#69285b', face: 'visor', skin: '#e9dff0', eyes: '#f9a8d4', hat: 'horned', hatCol: '#fbbf24', trim: '#fbbf24', cape: '#3b0a2f', weapon: 'greatsword', weaponCol: '#f9a8d4' } },
};

import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Storm Cultist', hp: 1.1, speed: 1, gold: 4, size: 40, leak: 1, body: '#1d4ed8',
    look: { outfit: '#1d4ed8', face: 'evil', skin: '#f6d0b1', hat: 'hood', hatCol: '#1e40af', trim: '#fde047', weapon: 'daggers', weaponCol: '#fde047' } },
  runner: { name: 'Wind Harpy', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#e0f2fe', dash: { every: 3.5, time: 1, k: 1.55 },
    look: { outfit: '#e0f2fe', face: 'evil', skin: '#f6d0b1', hair: '#7dd3fc', style: 'spiky', trim: '#38bdf8', wings: '#bae6fd' } },
  tank: { name: 'Storm Knight', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#293b68', armor: 0.28, noSlow: true,
    look: { outfit: '#293b68', face: 'visor', skin: '#f6d0b1', eyes: '#fde047', hat: 'helm', hatCol: '#475a8f', trim: '#fde047', weapon: 'hammer', weaponCol: '#94a3b8' } },
  boss: { name: 'Tempest Tyrant', hp: 22, speed: 0.52, gold: 44, size: 68, leak: 5, body: '#1d4ed8', armor: 0.12, enrage: { below: 0.45, speed: 1.65 }, noSlow: true,
    look: { outfit: '#1d4ed8', face: 'evil', skin: '#a9b8e8', hat: 'horned', hatCol: '#1e3a8a', beard: '#e0f2fe', trim: '#fef08a', cape: '#172554', weapon: 'greatsword', weaponCol: '#fef08a' } },
  'reinforced-runner': { name: 'Cloud Harpy', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#91ceff', blink: { every: 4.6, distance: 42 },
    look: { outfit: '#91ceff', face: 'evil', skin: '#f6d0b1', hair: '#f8fafc', style: 'long', trim: '#f8fafc', wings: '#f8fafc' } },
  'reinforced-tank': { name: 'Thunderguard', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#6c85c1', armor: 0.16, noSlow: false, shield: 5,
    look: { outfit: '#6c85c1', face: 'visor', skin: '#f6d0b1', eyes: '#67e8f9', hat: 'plume', hatCol: '#6c85c1', trim: '#a5f3fc', weapon: 'shield', weaponCol: '#a5f3fc' } },
};

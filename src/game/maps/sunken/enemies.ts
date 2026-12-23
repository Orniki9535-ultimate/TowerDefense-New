import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Drowned Sailor', hp: 1.1, speed: 1, gold: 4, size: 40, leak: 1, body: '#0e7490',
    look: { outfit: '#0e7490', face: 'evil', skin: '#8fc1b5', hat: 'band', hatCol: '#164e63', trim: '#e0f2fe', weapon: 'sword', weaponCol: '#94a3b8' } },
  runner: { name: 'Tide Raider', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#22d3ee', dash: { every: 4, time: 1, k: 1.45 },
    look: { outfit: '#22d3ee', face: 'evil', skin: '#5fb3c4', ears: true, hat: 'fin', hatCol: '#f472b6', trim: '#ecfeff', weapon: 'spear', weaponCol: '#ecfeff' } },
  tank: { name: 'Coral Guard', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#164e63', armor: 0.25,
    look: { outfit: '#164e63', face: 'evil', shape: 'golem', skin: '#e2788a', trim: '#fecdd3', eyes: '#ecfeff' } },
  boss: { name: 'Abyssal King', hp: 18, speed: 0.52, gold: 44, size: 68, leak: 5, body: '#0e7490', summon: { kind: 'runner', n: 2, every: 6, hp: 0.45 },
    look: { outfit: '#0e7490', face: 'evil', skin: '#3f8fa3', ears: true, hat: 'crown', hatCol: '#5eead4', beard: '#99f6e4', trim: '#5eead4', cape: '#083344', weapon: 'spear', weaponCol: '#facc15' } },
  'reinforced-runner': { name: 'Undertow Phantom', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#8ee7e6', blink: { every: 5.5, distance: 32 },
    look: { outfit: '#8ee7e6', face: 'evil', shape: 'ghost', skin: '#a7f3ee', hat: 'fin', hatCol: '#0d9488', trim: '#0f766e', eyes: '#134e4a' } },
  'reinforced-tank': { name: 'Pearl Guard', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#528da3', armor: 0.15, shield: 3,
    look: { outfit: '#528da3', face: 'visor', skin: '#5fb3c4', hat: 'helm', hatCol: '#f1f5f9', trim: '#f1f5f9', weapon: 'shield', weaponCol: '#f1f5f9', eyes: '#67e8f9' } },
};

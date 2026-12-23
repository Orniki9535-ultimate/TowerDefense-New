import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Goblin', hp: 1, speed: 1, gold: 3, size: 40, leak: 1, body: '#a16207',
    look: { outfit: '#a16207', face: 'evil', skin: '#86b84c', ears: true, trim: '#fde68a', weapon: 'club', weaponCol: '#92400e' } },
  runner: { name: 'Goblin Scout', hp: 0.5, speed: 1.8, gold: 3, size: 32, leak: 1, body: '#0284c7',
    look: { outfit: '#0284c7', face: 'evil', skin: '#86b84c', ears: true, hat: 'band', hatCol: '#ef4444', trim: '#bae6fd', weapon: 'daggers', weaponCol: '#e5e7eb' } },
  tank: { name: 'Goblin Brute', hp: 2.8, speed: 0.6, gold: 6, size: 48, leak: 2, body: '#7c3aed',
    look: { outfit: '#7c3aed', face: 'evil', skin: '#5f9140', ears: true, hat: 'helm', hatCol: '#94a3b8', trim: '#ddd6fe', weapon: 'axe', weaponCol: '#cbd5e1' } },
  boss: { name: 'Goblin King', split: { kind: 'slime', n: 3, hp: 0.4 }, hp: 14, speed: 0.5, gold: 40, size: 66, leak: 5, body: '#dc2626',
    look: { outfit: '#dc2626', face: 'evil', skin: '#86b84c', ears: true, hat: 'crown', hatCol: '#facc15', trim: '#facc15', cape: '#7f1d1d', weapon: 'club', weaponCol: '#78350f' } },
};

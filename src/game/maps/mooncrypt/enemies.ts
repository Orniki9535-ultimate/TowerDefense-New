import type { EnemyType } from '../../types.ts';

export const enemies: Record<string, EnemyType> = {
  slime: { name: 'Skeleton', hp: 1.1, speed: 1, gold: 4, size: 40, leak: 1, body: '#4c4462',
    look: { outfit: '#4c4462', face: 'skull', skin: '#f1ead8', trim: '#f1ead8', weapon: 'sword', weaponCol: '#a8a29e' } },
  runner: { name: 'Shade', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#c4b5fd', dodge: 0.22,
    look: { outfit: '#c4b5fd', face: 'evil', shape: 'ghost', skin: '#8b7bc4', hat: 'hood', hatCol: '#3b2a6b', trim: '#4c1d95', eyes: '#fde047' } },
  tank: { name: 'Crypt Knight', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#27243d', noSlow: true,
    look: { outfit: '#27243d', face: 'skull', skin: '#f1ead8', hat: 'helm', hatCol: '#64748b', trim: '#a78bfa', weapon: 'greatsword', weaponCol: '#94a3b8' } },
  boss: { name: 'Lich King', hp: 20, speed: 0.52, gold: 44, size: 68, leak: 5, body: '#6d28d9', freezeAura: { every: 6, r: 85, t: 1.7 }, dodge: 0.1,
    look: { outfit: '#6d28d9', face: 'skull', skin: '#f1ead8', hat: 'crown', hatCol: '#c4b5fd', trim: '#ddd6fe', cape: '#2e1065', weapon: 'staff', weaponCol: '#a3e635', eyes: '#a3e635' } },
  'reinforced-runner': { name: 'Veil Phantom', hp: 0.55, speed: 1.8, gold: 4, size: 32, leak: 1, body: '#8b5cf6', dodge: 0, blink: { every: 4.2, distance: 48 },
    look: { outfit: '#8b5cf6', face: 'evil', shape: 'ghost', skin: '#ede9fe', hat: 'hood', hatCol: '#7c3aed', trim: '#7c3aed', eyes: '#db2777' } },
  'reinforced-tank': { name: 'Graveward Knight', hp: 3.4, speed: 0.55, gold: 8, size: 50, leak: 2, body: '#6f72ac', noSlow: false, shield: 4,
    look: { outfit: '#6f72ac', face: 'skull', skin: '#f1ead8', hat: 'horned', hatCol: '#6f72ac', trim: '#a5f3fc', weapon: 'shield', weaponCol: '#a5f3fc' } },
};

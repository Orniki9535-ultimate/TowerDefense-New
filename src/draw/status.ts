// Status effects: names and icon paths (24 x 24), shared by the canvas and the HTML.
const RAIN = 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm-1 4h2v2h3v2h-5v1h5v5h-3v2h-2v-2H8v-2h6v-1H8V8h3z';
export const TRAP_ICON = 'M12 2l10 17H2zm-1 7v5h2V9zm0 7v2h2v-2z';
export const STATUS = {
  damage: { name: 'Damage up', color: '#fca5a5', path: 'M12 2l4 5-2 2 4 4-2 2-4-4-5 5 2 2-2 2-5-5 2-2 2 2 5-5-2-2z', info: 'A support aura raises this hero’s damage.' },
  speed: { name: 'Attack speed up', color: '#fde047', path: 'M13 1L4 13h7l-1 10 10-13h-7z', info: 'A support aura raises this hero’s attack speed.' },
  range: { name: 'Range up', color: '#93c5fd', path: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14zm0 4a3 3 0 1 0 0 6 3 3 0 1 0 0-6z', info: 'A support aura raises this hero’s range.' },
  haste: { name: 'Haste', color: '#86efac', path: 'M3 3l8 9-8 9 3 1 9-10-9-10zm8 0 8 9-8 9 3 1 9-10-9-10z', info: 'A skill speeds up this hero’s attacks for a while.' },
  rich: { name: 'Golden Rain', color: '#fcd34d', path: RAIN, info: 'This hero earns extra gold for each enemy it defeats.' },
  freeze: { name: 'Frozen', color: '#bae6fd', path: 'M11 2h2v20h-2zM2 11h20v2H2zM4 5l1-1 15 15-1 1zM19 4l1 1L5 20l-1-1z', info: 'An enemy stopped this hero’s attacks and skill for a while.' },
  expose: { name: 'Exposed', color: '#f0abfc', path: 'M5 2h14v5l-3 3v7l-4 5-4-5v-7L5 7zm6 3v5h2V5zm0 8v5h2v-5z', info: 'Takes more damage.' },
  stun: { name: 'Stopped', color: '#fde68a', path: 'M5 3h5v18H5zm9 0h5v18h-5z', info: 'Cannot move or break walls.' },
  poison: { name: 'Poisoned', color: '#c4b5fd', path: 'M12 1C8 7 4 11 4 16a8 7 0 0 0 16 0c0-5-4-9-8-15zm-3 16 1 2h4l1-2-2-2h-2z', info: 'Takes damage over time, even through hit shields.' },
  bounty: { name: 'Bounty', color: '#fbbf24', path: RAIN, info: 'Pays extra gold when defeated.' },
  slow: { name: 'Slowed', color: '#a5f3fc', path: 'M3 3h18v3h-2c0 4-2 5-4 6 2 1 4 2 4 6h2v3H3v-3h2c0-4 2-5 4-6-2-1-4-2-4-6H3zm5 3c0 3 2 4 4 5 2-1 4-2 4-5zm0 12h8c-.5-3-2-4-4-5-2 1-3.5 2-4 5z', info: 'Walks more slowly.' },
  shield: { name: 'Hit shield', color: '#67e8f9', path: 'M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5zm0 4-4 2v4c0 3 1 4 4 6 3-2 4-3 4-6V8z', info: 'Blocks as many hits as the number shows.' },
  enrage: { name: 'Enraged', color: '#fb923c', path: 'M12 2c1 4 6 6 9 11 2 5-2 9-8 9-7 0-11-4-9-9 1-3 3-5 5-7 0 3 1 4 2 5 2-3 2-6 1-9z', info: 'Moves faster at low health.' },
  regen: { name: 'Regenerating', color: '#86efac', path: 'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z', info: 'Recovers health over time.' },
};
export type StatusId = keyof typeof STATUS;
export const HERO_STATUSES: StatusId[] = ['damage', 'speed', 'range', 'haste', 'rich', 'freeze'];
export const ENEMY_STATUSES: StatusId[] = ['expose', 'stun', 'slow', 'poison', 'bounty', 'shield', 'enrage', 'regen'];
export const ELEMENT_INFO = {
  light: { icon: '✨', name: 'Light', color: '#fde68a' }, dark: { icon: '🌑', name: 'Dark', color: '#8b5cf6' },
  fire: { icon: '🔥', name: 'Fire', color: '#f97316' }, ice: { icon: '❄️', name: 'Ice', color: '#67e8f9' },
  thunder: { icon: '⚡', name: 'Thunder', color: '#facc15' },
};

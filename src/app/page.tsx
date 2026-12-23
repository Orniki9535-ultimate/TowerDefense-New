import { RARITY } from '../game/config.ts';
import { STAGES } from '../game/maps.ts';
import { UNITS } from '../game/units.ts';
import { Figure } from './figure.tsx';

// Every hero and enemy, until the game screen lands.
export default function Home() {
  return <main>
    <h1>Critter Defense</h1>
    {RARITY.map((r, i) => <section key={r.name}>
      <h2 style={{ color: r.color }}>{r.name}</h2>
      <ul>{UNITS.filter(u => u.rarity === i).map(u => <li key={u.id}><Figure look={u.look} name={u.name} /><b>{u.name}</b><small>{u.element}</small></li>)}</ul>
    </section>)}
    {STAGES.map(m => <section key={m.id}>
      <h2>{m.name}</h2>
      <ul>{Object.entries(m.enemies).map(([kind, e]) => <li key={kind}><Figure look={e.look} name={e.name} size={kind === 'boss' ? 128 : 96} /><b>{e.name}</b></li>)}</ul>
    </section>)}
  </main>;
}

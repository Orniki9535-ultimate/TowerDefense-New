import { MAPS } from '../game/maps.ts';
import { UNITS } from '../game/units.ts';

// Placeholder until the game screen lands.
export default function Home() {
  return <main><h1>Critter Defense</h1><p>{UNITS.length} units and {MAPS.length} maps ready. The game screen comes next.</p></main>;
}

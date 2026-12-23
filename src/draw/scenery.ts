// Painted backdrops, one file per map in scenery/, plus the small things that move in some of them.
import * as meadow from './scenery/meadow.ts';
import * as desert from './scenery/desert.ts';
import * as volcano from './scenery/volcano.ts';
import * as snow from './scenery/snow.ts';
import * as sunken from './scenery/sunken.ts';
import * as clockwork from './scenery/clockwork.ts';
import * as sporewood from './scenery/sporewood.ts';
import * as mooncrypt from './scenery/mooncrypt.ts';
import * as skyhold from './scenery/skyhold.ts';
import * as moonSanctuary from './scenery/moon-sanctuary.ts';
import * as endlessFire from './scenery/endless-fire.ts';
import * as endlessIce from './scenery/endless-ice.ts';
import * as endlessThunder from './scenery/endless-thunder.ts';
import * as endlessLight from './scenery/endless-light.ts';
import * as endlessDark from './scenery/endless-dark.ts';
import type { G, Rnd } from './scenery/helpers.ts';

// Static scenery under the road. `rnd` is seeded, so a map always looks the same.
export const DECOR: Record<string, (g: G, rnd: Rnd) => void> = {
  meadow: meadow.decor,
  desert: desert.decor,
  volcano: volcano.decor,
  snow: snow.decor,
  sunken: sunken.decor,
  clockwork: clockwork.decor,
  sporewood: sporewood.decor,
  mooncrypt: mooncrypt.decor,
  skyhold: skyhold.decor,
  'moon-sanctuary': moonSanctuary.decor,
  'endless-fire': endlessFire.decor,
  'endless-ice': endlessIce.decor,
  'endless-thunder': endlessThunder.decor,
  'endless-light': endlessLight.decor,
  'endless-dark': endlessDark.decor,
};

// Ambient motion, `t` in seconds.
export const LIFE: Record<string, (g: G, t: number) => void> = {
  sunken: sunken.life,
  clockwork: clockwork.life,
  sporewood: sporewood.life,
  mooncrypt: mooncrypt.life,
  skyhold: skyhold.life,
};

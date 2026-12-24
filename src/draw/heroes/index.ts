// Heroes with their own art, by Look. Anything not in here is drawn from the Look itself (figure.ts).
import type { Look } from '../../game/types.ts';
import { UNITS } from '../../game/units.ts';
import type { Art } from './brush.ts';
import { SECRET } from './secret.ts';
import { HEROES } from './wardrobe.ts';

export const ART = new Map<Look, Art>(UNITS.flatMap(u => { const art = SECRET[u.id] ?? HEROES[u.id]; return art ? [[u.look, art] as const] : []; }));

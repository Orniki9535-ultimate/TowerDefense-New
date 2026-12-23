import type { Unit } from './types.ts';
import { squire } from './units/squire.ts';
import { emberRogue } from './units/ember-rogue.ts';
import { spearman } from './units/spearman.ts';
import { frostApprentice } from './units/frost-apprentice.ts';
import { berserker } from './units/berserker.ts';
import { arbalist } from './units/arbalist.ts';
import { merchant } from './units/merchant.ts';
import { pyromancer } from './units/pyromancer.ts';
import { iceWitch } from './units/ice-witch.ts';
import { duelist } from './units/duelist.ts';
import { alchemist } from './units/alchemist.ts';
import { phoenixKnight } from './units/phoenix-knight.ts';
import { moonArcher } from './units/moon-archer.ts';
import { highPriestess } from './units/high-priestess.ts';
import { slinger } from './units/slinger.ts';
import { nightHunter } from './units/night-hunter.ts';
import { frostKnight } from './units/frost-knight.ts';
import { treasurer } from './units/treasurer.ts';
import { stormblade } from './units/stormblade.ts';
import { sakuraDancer } from './units/sakura-dancer.ts';
import { abyssKnight } from './units/abyss-knight.ts';
import { starSage } from './units/star-sage.ts';
import { eclipseQueen } from './units/eclipse-queen.ts';
import { holyKing } from './units/holy-king.ts';
import { warDrummer } from './units/war-drummer.ts';
import { bard } from './units/bard.ts';
import { songstress } from './units/songstress.ts';
import { mason } from './units/mason.ts';
import { spiritMedium } from './units/spirit-medium.ts';
import { fortuneTeller } from './units/fortune-teller.ts';
import { sealChampion } from './units/seal-champion.ts';
import { ravenIllusionist } from './units/raven-illusionist.ts';
import { voltstep } from './units/voltstep.ts';
import { sandWarden } from './units/sand-warden.ts';
import { tideReaver } from './units/tide-reaver.ts';
import { plagueDoctor } from './units/plague-doctor.ts';
import { galeDancer } from './units/gale-dancer.ts';
import { earthTrapper } from './units/earth-trapper.ts';
import { shadowBroker } from './units/shadow-broker.ts';
import { bladeJuggler } from './units/blade-juggler.ts';
import { glacierLancer } from './units/glacier-lancer.ts';
import { meteorWarlock } from './units/meteor-warlock.ts';
import { vampireLord } from './units/vampire-lord.ts';

// Each unit has its own file in units/. To add one, create its file, then import and list it here.
// Order only affects the Rate Up rotation; profiles refer to units by id.
export const UNITS: Unit[] = [
  squire, emberRogue, spearman, frostApprentice, berserker, arbalist, merchant, pyromancer, iceWitch, duelist,
  alchemist, phoenixKnight, moonArcher, highPriestess, slinger, nightHunter, frostKnight, treasurer,
  stormblade, sakuraDancer, abyssKnight, starSage, eclipseQueen, holyKing, warDrummer, bard, songstress,
  mason, spiritMedium, fortuneTeller, sealChampion, ravenIllusionist, voltstep, sandWarden, tideReaver,
  plagueDoctor, galeDancer, earthTrapper, shadowBroker, bladeJuggler, glacierLancer, meteorWarlock,
  vampireLord,
];

export const unitById = (id: string): Unit => {
  const unit = UNITS.find(u => u.id === id);
  if (!unit) throw new Error('Unknown unit: ' + id);
  return unit;
};

// Eight Mansions (八宅): the personal Kua number and the eight directions it gives, and the house Kua from the sitting.
// The same method as I Ching Academy's fengshui.js, here with palace codes (N, NE, …). Pure functions, unit tested.
import { PALACE_NUMBER, LO_SHU_PALACE } from './stars.js';

const wrap = (n) => ((((n - 1) % 9) + 9) % 9) + 1;

/**
 * Kua number (命卦) from the solar year of birth (the year starts at Li Chun, so a birthday before about 4 February
 * counts for the year before) and birth sex 'm' or 'f', as the traditional formula has it.
 * Male: 11 − year, female: year + 4, reduced to 1…9 (the same as the digit sums of the usual formula).
 * 5 has no trigram: it becomes 2 (male) or 8 (female).
 */
export function kuaNumber(solarYear, sex) {
  let k = sex === 'f' ? wrap(solarYear + 4) : wrap(11 - solarYear);
  if (k === 5) k = sex === 'f' ? 8 : 2;
  return { kua: k, palace: LO_SHU_PALACE[k], group: [1, 3, 4, 9].includes(k) ? 'east' : 'west' };
}

/** The house Kua is the Lo Shu number of the sitting palace (坐山): a home sitting North is a Kan (1) house. */
export const houseKuaOf = (sittingPalace) => PALACE_NUMBER[sittingPalace];

// Trigram lines bottom to top (1 = yang) for each palace of the Later Heaven Bagua.
const LINES = { N: [0, 1, 0], NE: [0, 0, 1], E: [1, 0, 0], SE: [0, 1, 1], S: [1, 0, 1], SW: [0, 0, 0], W: [1, 1, 0], NW: [1, 1, 1] };
const PALACE_OF = Object.fromEntries(Object.entries(LINES).map(([p, l]) => [l.join(''), p]));

/** The eight mansions; `good` ones first, in the traditional order of strength. */
export const MANSIONS = [
  { key: 'shengqi', zh: '生氣', name: 'Sheng Qi', good: true },
  { key: 'tianyi', zh: '天醫', name: 'Tian Yi', good: true },
  { key: 'yannian', zh: '延年', name: 'Yan Nian', good: true },
  { key: 'fuwei', zh: '伏位', name: 'Fu Wei', good: true },
  { key: 'huohai', zh: '禍害', name: 'Huo Hai', good: false },
  { key: 'wugui', zh: '五鬼', name: 'Wu Gui', good: false },
  { key: 'liusha', zh: '六煞', name: 'Liu Sha', good: false },
  { key: 'jueming', zh: '絕命', name: 'Jue Ming', good: false },
];
// Change the lines of your own trigram in turn (3 = top, 2 = middle, 1 = bottom), the "wandering year" (遊年) method.
const STEPS = [[3, 'shengqi'], [2, 'wugui'], [1, 'yannian'], [2, 'liusha'], [3, 'huohai'], [2, 'tianyi'], [1, 'jueming']];

/** The palace of each mansion for a Kua number (or house Kua): { fuwei: 'N', shengqi: 'SE', … }. */
export function mansions(kua) {
  const own = LO_SHU_PALACE[kua === 5 ? 2 : kua];
  const out = { fuwei: own };
  const lines = [...LINES[own]];
  for (const [line, key] of STEPS) { lines[line - 1] = 1 - lines[line - 1]; out[key] = PALACE_OF[lines.join('')]; }
  return out;
}

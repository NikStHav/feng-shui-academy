// Flying Stars (玄空飛星) engine: the 24 mountains, the nine periods, natal charts with mountain and water stars,
// replacement stars (替卦), chart formations, and the annual and monthly stars with the year's afflictions.
// Pure functions, no DOM; unit tested in test/stars.test.mjs.
//
// School (see PLAN.md §2): San Yuan Xuan Kong Flying Stars on the magnetic compass, as taught after Shen Zhulin.
// Choices that other lineages make differently are options here, with the default named:
//   - replacement stars: used when the facing lies more than `replacementFrom` degrees (default 4.5°, i.e. within 3°
//     of the mountain's edge) from the centre of its mountain, and only at an edge towards a neighbour of the other
//     yin/yang or across a palace line (e.g. S2 towards S1, not towards S3); when the star to be replaced is the 5, it
//     stays the 5. Both as in the published table the engine is tested against (test/reference.test.mjs, SOURCES.md).
//     'never' and 'always' are available
//   - void lines: within 1.5° of a palace edge (大空亡) or of a mountain edge (小空亡) the chart is marked unreliable
//   - the solar year, and so the period and the annual stars, start at Li Chun (立春, the sun at 315°)
import { findSolarLongitude, sunLongitude, jdFromMs } from './astro.js';

const mod = (a, n) => ((a % n) + n) % n;
const sunLon = (ms) => sunLongitude(jdFromMs(ms));
/** 1…9 cycle: wrap(10) = 1, wrap(0) = 9. */
export const wrap = (n) => mod(n - 1, 9) + 1;

// ---------- the nine palaces ----------

/** Flight path of the stars through the nine palaces (the Lo Shu path): centre, NW, W, NE, S, N, SW, E, SE. */
export const FLIGHT_PATH = ['C', 'NW', 'W', 'NE', 'S', 'N', 'SW', 'E', 'SE'];
/** The palaces as compass sectors, clockwise from North (centre excluded). */
export const PALACES = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
/** Lo Shu number → palace (5 is the centre). */
export const LO_SHU_PALACE = { 1: 'N', 2: 'SW', 3: 'E', 4: 'SE', 5: 'C', 6: 'NW', 7: 'W', 8: 'NE', 9: 'S' };
/** Palace → Lo Shu number. */
export const PALACE_NUMBER = Object.fromEntries(Object.entries(LO_SHU_PALACE).map(([n, p]) => [p, Number(n)]));
export const OPPOSITE = { N: 'S', NE: 'SW', E: 'W', SE: 'NW', S: 'N', SW: 'NE', W: 'E', NW: 'SE', C: 'C' };

/** The nine stars: number, traditional name, element and colour. */
export const STARS = [
  null,
  { n: 1, zh: '一白貪狼', name: 'Tan Lang', colour: 'White', element: 'water' },
  { n: 2, zh: '二黑巨門', name: 'Ju Men', colour: 'Black', element: 'earth' },
  { n: 3, zh: '三碧祿存', name: 'Lu Cun', colour: 'Jade', element: 'wood' },
  { n: 4, zh: '四綠文曲', name: 'Wen Qu', colour: 'Green', element: 'wood' },
  { n: 5, zh: '五黃廉貞', name: 'Lian Zhen', colour: 'Yellow', element: 'earth' },
  { n: 6, zh: '六白武曲', name: 'Wu Qu', colour: 'White', element: 'metal' },
  { n: 7, zh: '七赤破軍', name: 'Po Jun', colour: 'Red', element: 'metal' },
  { n: 8, zh: '八白左輔', name: 'Zuo Fu', colour: 'White', element: 'earth' },
  { n: 9, zh: '九紫右弼', name: 'You Bi', colour: 'Purple', element: 'fire' },
];

/**
 * Fly a star through the nine palaces, starting with `centre` in the centre.
 * forward: the numbers rise along the flight path (yang); backward: they fall (yin).
 * Returns { C, NW, W, NE, S, N, SW, E, SE }.
 */
export function fly(centre, forward = true) {
  const out = {};
  FLIGHT_PATH.forEach((p, i) => { out[p] = wrap(centre + (forward ? i : -i)); });
  return out;
}

// ---------- the 24 mountains ----------

// Clockwise from N1 (337.5°). sub: 1 = Earth (地元), 2 = Heaven (天元), 3 = Man (人元) position in the palace.
const MOUNTAIN_ROWS = [
  ['ren', '壬', 'Ren', 'N'], ['zi', '子', 'Zi', 'N'], ['gui', '癸', 'Gui', 'N'],
  ['chou', '丑', 'Chou', 'NE'], ['gen', '艮', 'Gen', 'NE'], ['yin', '寅', 'Yin', 'NE'],
  ['jia', '甲', 'Jia', 'E'], ['mao', '卯', 'Mao', 'E'], ['yi', '乙', 'Yi', 'E'],
  ['chen', '辰', 'Chen', 'SE'], ['xun', '巽', 'Xun', 'SE'], ['si', '巳', 'Si', 'SE'],
  ['bing', '丙', 'Bing', 'S'], ['wu', '午', 'Wu', 'S'], ['ding', '丁', 'Ding', 'S'],
  ['wei', '未', 'Wei', 'SW'], ['kun', '坤', 'Kun', 'SW'], ['shen', '申', 'Shen', 'SW'],
  ['geng', '庚', 'Geng', 'W'], ['you', '酉', 'You', 'W'], ['xin', '辛', 'Xin', 'W'],
  ['xu', '戌', 'Xu', 'NW'], ['qian', '乾', 'Qian', 'NW'], ['hai', '亥', 'Hai', 'NW'],
];
const CARDINAL = new Set(['N', 'E', 'S', 'W']);

/**
 * The 24 mountains with their compass range and Xuan Kong polarity.
 * Polarity: in the cardinal palaces (N, E, S, W) the 1st mountain is yang and the 2nd and 3rd yin; in the corner
 * palaces (NE, SE, SW, NW) the 1st is yin and the 2nd and 3rd yang.
 */
export const MOUNTAINS = MOUNTAIN_ROWS.map(([key, zh, name, palace], i) => {
  const sub = (i % 3) + 1;
  const yang = CARDINAL.has(palace) ? sub === 1 : sub !== 1;
  const from = mod(337.5 + i * 15, 360);
  return { index: i, key, zh, name, palace, sub, code: `${palace}${sub}`, yang, from, centre: mod(from + 7.5, 360), to: mod(from + 15, 360) };
});
export const MOUNTAIN_BY_KEY = Object.fromEntries(MOUNTAINS.map((m) => [m.key, m]));
export const MOUNTAIN_BY_CODE = Object.fromEntries(MOUNTAINS.map((m) => [m.code, m]));
const mountainIn = (palace, sub) => MOUNTAINS.find((m) => m.palace === palace && m.sub === sub);

/**
 * The mountain a compass bearing falls in, with how far the bearing is from the mountain's centre (−7.5…7.5°,
 * positive = clockwise) and from the nearest mountain and palace edges.
 */
export function mountainAt(degrees) {
  const d = mod(degrees, 360);
  const i = Math.floor(mod(d - 337.5, 360) / 15);
  const m = MOUNTAINS[i];
  const offset = mod(d - m.centre + 180, 360) - 180;
  const toMountainEdge = 7.5 - Math.abs(offset);
  // palace edges are the outer edges of the 1st and 3rd mountains
  const toPalaceEdge = m.sub === 1 ? offset + 7.5 : m.sub === 3 ? 7.5 - offset : 7.5 + 15 - Math.abs(offset);
  return { mountain: m, degrees: d, offset, toMountainEdge, toPalaceEdge: Math.min(toPalaceEdge, 22.5) };
}

/** Replacement stars (替卦) by mountain, from the rhyme 子癸並甲申，貪狼一路行 … */
export const REPLACEMENT = {
  zi: 1, gui: 1, jia: 1, shen: 1,
  ren: 2, mao: 2, yi: 2, wei: 2, kun: 2,
  qian: 6, hai: 6, chen: 6, xun: 6, si: 6, xu: 6,
  you: 7, xin: 7, chou: 7, gen: 7, bing: 7,
  yin: 9, wu: 9, geng: 9, ding: 9,
};

// ---------- periods ----------

/** The period (1–9) a solar year belongs to. Period 1 began in 1864; each lasts 20 years (Period 9: 2024–2043). */
export const periodOfYear = (solarYear) => mod(Math.floor((solarYear - 1864) / 20), 9) + 1;
/** First and last solar year of the period that contains `solarYear`. */
export function periodRange(solarYear) {
  const first = 1864 + Math.floor((solarYear - 1864) / 20) * 20;
  return { period: periodOfYear(solarYear), first, last: first + 19 };
}

/** Li Chun (the sun at 315°) of a Gregorian year, as an instant (ms UTC). */
export const liChun = (year) => findSolarLongitude(315, Date.UTC(year, 1, 4));

/** The Chinese solar year an instant (ms UTC) belongs to: it starts at Li Chun. */
export function solarYearOf(ms) {
  const y = new Date(ms).getUTCFullYear();
  return ms < liChun(y) ? y - 1 : y;
}

/** Period of a date (year, month 1–12, day), taken at noon in China (UTC+8) – close enough except on Li Chun itself. */
export const periodOfDate = (year, month, day) => periodOfYear(solarYearOf(Date.UTC(year, month - 1, day, 4)));

// ---------- natal chart ----------

/**
 * The natal chart of a building.
 *   period       the building's period (1–9)
 *   facing       facing direction in degrees (magnetic compass), or a mountain key / code ('wu', 'S2')
 *   replacement  'auto' (default): replacement stars when |offset| > replacementFrom at an edge where they apply
 *                (replacementEdge); 'never'; 'always'
 *   replacementFrom  degrees from the mountain centre (default 4.5)
 * Returns { period, facing, sitting, replaced, palaces: { C: { base, mountain, water }, … }, formations, warnings }.
 */
/**
 * Whether the edge a facing leans towards is one where replacement stars apply: the neighbouring mountain on that side
 * is of the other yin/yang, or lies in another palace. Leaning towards a neighbour of the same palace and the same
 * yin/yang (S2 towards S3) keeps the ordinary chart.
 */
export function replacementEdge(f) {
  const m = f.mountain, n = MOUNTAINS[(m.index + (f.offset < 0 ? 23 : 1)) % 24];
  return n.palace !== m.palace || n.yang !== m.yang;
}

export function natalChart({ period, facing, replacement = 'auto', replacementFrom = 4.5 }) {
  if (!(period >= 1 && period <= 9)) throw new RangeError('period must be 1–9');
  const deg = typeof facing === 'number' ? facing : (MOUNTAIN_BY_KEY[facing] || MOUNTAIN_BY_CODE[facing])?.centre;
  if (deg === undefined) throw new RangeError(`unknown facing: ${facing}`);
  const f = mountainAt(deg);
  const facingM = f.mountain;
  const sittingM = MOUNTAINS[(facingM.index + 12) % 24];
  const replaced = replacement === 'always' || (replacement === 'auto' && Math.abs(f.offset) > replacementFrom && replacementEdge(f));

  const base = fly(period, true);
  // The star in the sitting (facing) palace goes to the centre as mountain (water) star. Its direction comes from the
  // mountain in that star's home palace at the same position (1st, 2nd, 3rd) as the sitting (facing) mountain;
  // for 5, which has no palace, from the sitting (facing) mountain itself.
  const lead = (m) => {
    const s = base[m.palace];
    const rule = s === 5 ? m : mountainIn(LO_SHU_PALACE[s], m.sub);
    return { star: s, rule, centre: replaced && s !== 5 ? REPLACEMENT[rule.key] : s, forward: rule.yang };
  };
  const mt = lead(sittingM), wt = lead(facingM);
  const mountain = fly(mt.centre, mt.forward), water = fly(wt.centre, wt.forward);

  const palaces = {};
  for (const p of FLIGHT_PATH) palaces[p] = { base: base[p], mountain: mountain[p], water: water[p] };

  const warnings = [];
  if (typeof facing === 'number') {
    if (f.toPalaceEdge < 1.5) warnings.push('major-void'); // 大空亡: on the line between two palaces
    else if (f.toMountainEdge < 1.5) warnings.push('minor-void'); // 小空亡: on the line between two mountains
  }
  const chart = {
    period, degrees: f.degrees, offset: f.offset,
    facing: facingM, sitting: sittingM, replaced,
    mountainCentre: { star: mt.centre, forward: mt.forward, from: mt.star }, waterCentre: { star: wt.centre, forward: wt.forward, from: wt.star },
    palaces, warnings,
  };
  chart.formations = formations(chart);
  if (replaced) {
    const plain = natalChart({ period, facing: deg, replacement: 'never' });
    chart.replacementDiffers = FLIGHT_PATH.some((p) => plain.palaces[p].mountain !== palaces[p].mountain || plain.palaces[p].water !== palaces[p].water);
  }
  return chart;
}

const sameResidueDistinct = (a, b, c) => a % 3 === b % 3 && b % 3 === c % 3 && new Set([a, b, c]).size === 3;
// three different stars that follow each other in the 1…9 cycle (9-1-2 counts)
const consecutive = (a, b, c) => [a, b, c].some((x) => [x, wrap(x + 1), wrap(x + 2)].every((y) => [a, b, c].includes(y)));

/**
 * Formations of a natal chart:
 *   'wang-shan-wang-shui' (旺山旺水)  period star of the mountain chart at the sitting, of the water chart at the facing
 *   'shang-shan-xia-shui' (上山下水)  reversed: mountain period star at the facing, water period star at the sitting
 *   'double-sitting' (雙星到坐), 'double-facing' (雙星到向)  both period stars at the sitting / facing palace
 *   'ten-mountain', 'ten-water' (合十)  in every palace the mountain (water) star and the base star add up to 10
 *   'pearl-string' (連珠三般卦)  in every palace the three stars are consecutive (e.g. 7-8-9, 9-1-2)
 *   'parent-string' (父母三般卦)  in every palace the three stars are 1-4-7, 2-5-8 or 3-6-9
 *   'fu-yin-mountain' / 'fu-yin-water' (伏吟)  that chart repeats the Lo Shu: 5 in the centre, flying forward
 *   'fan-yin-mountain' / 'fan-yin-water' (反吟)  5 in the centre flying backward: every palace opposed to the Lo Shu
 */
export function formations(chart) {
  const { period: P, palaces } = chart;
  const s = chart.sitting.palace, f = chart.facing.palace;
  const out = [];
  if (palaces[s].mountain === P && palaces[f].water === P) out.push('wang-shan-wang-shui');
  if (palaces[f].mountain === P && palaces[s].water === P) out.push('shang-shan-xia-shui');
  if (palaces[s].mountain === P && palaces[s].water === P) out.push('double-sitting');
  if (palaces[f].mountain === P && palaces[f].water === P) out.push('double-facing');
  const all = (fn) => FLIGHT_PATH.every((p) => fn(palaces[p], p));
  if (all((x) => x.base + x.mountain === 10)) out.push('ten-mountain');
  if (all((x) => x.base + x.water === 10)) out.push('ten-water');
  if (all((x) => consecutive(x.base, x.mountain, x.water))) out.push('pearl-string');
  if (all((x) => sameResidueDistinct(x.base, x.mountain, x.water))) out.push('parent-string');
  for (const kind of ['mountain', 'water']) {
    if (palaces.C[kind] !== 5) continue;
    if (all((x, p) => x[kind] === PALACE_NUMBER[p])) out.push(`fu-yin-${kind}`);
    else out.push(`fan-yin-${kind}`);
  }
  return out;
}

/** Eight Mansions: the house trigram number (Lo Shu) from the sitting palace. */
export const houseKua = (chart) => PALACE_NUMBER[chart.sitting.palace];

// ---------- time stars ----------

/** Branch index (0 = Zi … 11 = Hai) of a solar year. */
export const yearBranch = (solarYear) => mod(solarYear - 4, 12);
const BRANCH_MOUNTAIN = ['zi', 'chou', 'yin', 'mao', 'chen', 'si', 'wu', 'wei', 'shen', 'you', 'xu', 'hai'];
/** Three Killings (三煞) palace by the year branch's trine: Shen-Zi-Chen → S, Si-You-Chou → E, Yin-Wu-Xu → N, Hai-Mao-Wei → W. */
const THREE_KILLINGS = ['S', 'E', 'N', 'W']; // by branch mod 4

/** Centre star of a solar year (2024 = 3, 2025 = 2, 2026 = 1, 2027 = 9); the year stars fly forward. */
export const annualCentre = (solarYear) => wrap(3 - (solarYear - 2024));

/** Year afflictions for a solar year: Tai Sui, Year Breaker (mountains) and Three Killings (palace). */
export function afflictions(solarYear) {
  const b = yearBranch(solarYear);
  return {
    taiSui: MOUNTAIN_BY_KEY[BRANCH_MOUNTAIN[b]],
    yearBreaker: MOUNTAIN_BY_KEY[BRANCH_MOUNTAIN[(b + 6) % 12]],
    threeKillings: THREE_KILLINGS[b % 4],
  };
}

const where = (stars, n) => Object.keys(stars).find((p) => stars[p] === n);

/** The annual chart for a solar year: { solarYear, start, end, centre, stars, fiveYellow, twoBlack, …afflictions }. */
export function annualChart(solarYear) {
  const centre = annualCentre(solarYear);
  const stars = fly(centre, true);
  return {
    solarYear, start: liChun(solarYear), end: liChun(solarYear + 1), centre, stars,
    fiveYellow: where(stars, 5), twoBlack: where(stars, 2), ...afflictions(solarYear),
  };
}

/** Centre star of the first solar month (寅月) by year branch: Zi/Wu/Mao/You 8, Chen/Xu/Chou/Wei 5, Yin/Shen/Si/Hai 2. */
const FIRST_MONTH = [8, 5, 2]; // by branch mod 3: Zi(0)…; Chou(1) → 5; Yin(2) → 2

/**
 * The monthly chart for an instant (ms UTC). Solar months start at the "Jie" terms (the sun at 315°, 345°, 15° …);
 * month 1 (寅月) starts at Li Chun. The month stars fly forward; the centre falls by one each month.
 */
export function monthlyChart(ms) {
  const solarYear = solarYearOf(ms);
  const month = Math.floor(mod(sunLon(ms) - 315, 360) / 30); // 0 = 寅月 … 11 = 丑月
  const centre = wrap(FIRST_MONTH[yearBranch(solarYear) % 3] - month);
  const stars = fly(centre, true);
  const start = findSolarLongitude(mod(315 + month * 30, 360), ms - 15 * 86400000);
  const end = findSolarLongitude(mod(345 + month * 30, 360), start + 30 * 86400000);
  return { solarYear, month: month + 1, start, end, centre, stars, fiveYellow: where(stars, 5), twoBlack: where(stars, 2) };
}

/** Annual and monthly stars for an instant, together. */
export function timeStars(ms) {
  return { year: annualChart(solarYearOf(ms)), month: monthlyChart(ms) };
}


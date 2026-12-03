// The compass dial of the Compass tab, drawn as SVG in the style of a simple luopan (羅盤). From the outside in:
// degrees, the 24 mountains (yang mountains in red, as on a traditional luopan), the eight trigrams, the directions
// with their Lo Shu numbers, and the heaven pool (天池) with the needle. The dial is drawn with north at the top;
// the Compass tab turns it so that the degree under the red cross line is the phone's heading.
import { MOUNTAINS, PALACE_NUMBER } from './stars.js';
import { TRIGRAMS } from './diagrams.js';

export const C = 200; // centre of the 400 × 400 view box
const PALACE_ANGLE = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };
const pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
const f1 = (n) => n.toFixed(1);
const ring = (deg1, deg2, r1, r2) => {
  const [a, b, c, d] = [pt(deg1, r1), pt(deg2, r1), pt(deg2, r2), pt(deg1, r2)];
  return `M${f1(a[0])} ${f1(a[1])} A${r1} ${r1} 0 0 1 ${f1(b[0])} ${f1(b[1])} L${f1(c[0])} ${f1(c[1])} A${r2} ${r2} 0 0 0 ${f1(d[0])} ${f1(d[1])} Z`;
};
const line = (deg, r1, r2, cls) => { const [x1, y1] = pt(deg, r1), [x2, y2] = pt(deg, r2); return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" class="${cls}"/>`; };
// text placed at an angle and turned with it, so it reads outward like on a real luopan
const rtext = (deg, r, s, cls) => { const [x, y] = pt(deg, r); return `<text x="${f1(x)}" y="${f1(y)}" class="${cls}" text-anchor="middle" dominant-baseline="central" transform="rotate(${deg} ${f1(x)} ${f1(y)})">${s}</text>`; };

/** The dial, north at the top. `short(p)` gives the direction letters in the current language. */
export function dialSvg(short) {
  const parts = [`<circle cx="${C}" cy="${C}" r="198" class="lp-rim"/><circle cx="${C}" cy="${C}" r="98" class="lp-dirs"/>`];
  // degrees: 1° ticks, longer every 5°, numbers every 15°
  for (let d = 0; d < 360; d++) parts.push(line(d, 196, d % 5 ? 191 : 186, d % 5 ? 'lp-tick' : 'lp-tick5'));
  for (let d = 0; d < 360; d += 15) parts.push(rtext(d, 178, d, 'lp-deg'));
  // 24 mountains
  for (const m of MOUNTAINS) {
    parts.push(`<path d="${ring(m.from, m.from + 15, 170, 134)}" class="lp-m" data-m="${m.index}"/>`);
    parts.push(rtext(m.centre, 152, m.zh, `lp-mzh${m.yang ? ' yang' : ''}`));
  }
  // eight trigrams (bottom line innermost)
  for (const [p, a] of Object.entries(PALACE_ANGLE)) {
    parts.push(`<path d="${ring(a - 22.5, a + 22.5, 134, 98)}" class="lp-p" data-p="${p}"/>`);
    const rows = TRIGRAMS[p].lines.map((yang, i) => { const y = C - 104 - (i * 9) - 6; return yang ? `<rect x="${C - 15}" y="${y}" width="30" height="5" rx="1"/>` : `<rect x="${C - 15}" y="${y}" width="13" height="5" rx="1"/><rect x="${C + 2}" y="${y}" width="13" height="5" rx="1"/>`; }).join('');
    parts.push(`<g class="lp-tri" transform="rotate(${a} ${C} ${C})">${rows}</g>`);
    parts.push(rtext(a, 86, `${short(p)} ${PALACE_NUMBER[p]}`, 'lp-dir'));
  }
  for (const a of Object.values(PALACE_ANGLE)) parts.push(line(a - 22.5, 98, 170, 'lp-edge'));
  for (const m of MOUNTAINS) parts.push(line(m.from, 134, 170, 'lp-medge'));
  parts.push(`<circle cx="${C}" cy="${C}" r="98" class="lp-line"/><circle cx="${C}" cy="${C}" r="134" class="lp-line"/><circle cx="${C}" cy="${C}" r="170" class="lp-line"/>`);
  // heaven pool with the needle: red end to the north
  parts.push(`<circle cx="${C}" cy="${C}" r="62" class="lp-pool"/><circle cx="${C}" cy="${C}" r="56" class="lp-pool-in"/>`);
  parts.push(`<path d="M${C} ${C - 50} L${C + 6} ${C} L${C - 6} ${C} Z" class="lp-north"/><path d="M${C} ${C + 50} L${C + 6} ${C} L${C - 6} ${C} Z" class="lp-south"/><circle cx="${C}" cy="${C}" r="4" class="lp-pin"/>`);
  return parts.join('');
}

/** The fixed red cross line (天心十道) over the dial; the top end is where the phone points. */
export const crossSvg = () => `<line x1="${C}" y1="0" x2="${C}" y2="400" class="lp-cross"/><line x1="0" y1="${C}" x2="400" y2="${C}" class="lp-cross thin"/><path d="M${C - 9} 0 L${C + 9} 0 L${C} 14 Z" class="lp-mark"/>`;

/** The angle to show next, so the dial turns the short way round (359° → 1° is +2°, not −358°). */
export const unwrap = (shown, target) => shown + ((((target - shown) % 360) + 540) % 360) - 180;

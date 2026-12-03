// The reference check: the engine against a published table of all 432 charts (9 periods × 24 facings, without and
// with replacement stars), from Wikibooks (test/fixtures/wikibooks-charts.json, see its "source").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { natalChart, MOUNTAIN_BY_CODE } from '../www/js/stars.js';

const REF = JSON.parse(readFileSync(new URL('./fixtures/wikibooks-charts.json', import.meta.url), 'utf8'));
const ORDER = ['SE', 'S', 'SW', 'E', 'C', 'W', 'NE', 'N', 'NW'];
const asText = (c) => ORDER.map((p) => `${c.palaces[p].mountain}${c.palaces[p].base}${c.palaces[p].water}`).join(' ');
const chart = (key, replacement) => { const [p, face] = key.split('/'); return natalChart({ period: Number(p), facing: MOUNTAIN_BY_CODE[face].centre, replacement }); };

test('all 216 charts without replacement stars match the published table', () => {
  for (const [key, want] of Object.entries(REF.original)) assert.equal(asText(chart(key, 'never')), want, key);
});

// Where the star to be replaced is the 5, the table keeps the 5 (flying by the mountain's own yin or yang); the app
// gives it the mountain's replacement star. Schools differ on this point: see SOURCES.md. All other replacement
// charts must match.
test('replacement-star charts match the published table, except where the replaced star is the 5', () => {
  let same = 0, five = 0;
  for (const [key, want] of Object.entries(REF.substitute)) {
    const c = chart(key, 'always');
    const plain = chart(key, 'never');
    const fiveReplaced = plain.palaces[plain.facing.palace].base === 5 || plain.palaces[plain.sitting.palace].base === 5;
    if (asText(c) === want) same++;
    else { five++; assert.ok(fiveReplaced, `${key}: differs although no 5 is replaced\n  table ${want}\n  app   ${asText(c)}`); }
  }
  assert.equal(same + five, 216);
  assert.equal(five, 48);
});

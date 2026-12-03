// The reference check: the engine against a published table of all 432 charts (9 periods × 24 facings, without and
// with replacement stars), from Wikibooks (test/fixtures/wikibooks-charts.json, see its "source").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { natalChart, MOUNTAIN_BY_CODE, MOUNTAINS } from '../www/js/stars.js';

const REF = JSON.parse(readFileSync(new URL('./fixtures/wikibooks-charts.json', import.meta.url), 'utf8'));
const ORDER = ['SE', 'S', 'SW', 'E', 'C', 'W', 'NE', 'N', 'NW'];
const asText = (c) => ORDER.map((p) => `${c.palaces[p].mountain}${c.palaces[p].base}${c.palaces[p].water}`).join(' ');
const chart = (key, replacement) => { const [p, face] = key.split('/'); return natalChart({ period: Number(p), facing: MOUNTAIN_BY_CODE[face].centre, replacement }); };

test('all 216 charts without replacement stars match the published table', () => {
  for (const [key, want] of Object.entries(REF.original)) assert.equal(asText(chart(key, 'never')), want, key);
});

test('all 216 charts with replacement stars match the published table', () => {
  for (const [key, want] of Object.entries(REF.substitute)) assert.equal(asText(chart(key, 'always')), want, key);
});

// The table's list of which edges use replacement stars (Wikibooks, Substitute Star): "pre" is the 3° at the lower
// edge, "post" at the upper edge; the rest of each mountain uses the ordinary chart.
test('replacement stars at the edges the table lists, and only there', () => {
  const WITH = new Set(REF.edges);
  for (const m of MOUNTAINS) for (const [side, deg] of [['pre', m.from + 1.5], ['post', m.from + 13.5]]) {
    const r = natalChart({ period: 9, facing: deg }).replaced;
    assert.equal(r, WITH.has(`${m.code}_${side}`), `${m.code}_${side}`);
  }
  for (const m of MOUNTAINS) assert.equal(natalChart({ period: 9, facing: m.centre }).replaced, false, m.code);
});

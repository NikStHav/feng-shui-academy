// The lessons 7–16 helpers: the chart builder of lessons 10–11 and Eight Mansions of lesson 7.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { natalChart, MOUNTAINS } from '../www/js/stars.js';
import { builderRule } from '../www/js/diagrams-course.js';
import { kuaNumber, mansions } from '../www/js/mansions.js';

test('the builder\'s rule as the lesson explains it gives the engine\'s chart for all 216 charts', () => {
  for (let p = 1; p <= 9; p++) for (const m of MOUNTAINS) {
    const c = natalChart({ period: p, facing: m.centre, replacement: 'never' });
    const r = builderRule(p, m.code);
    for (const k of Object.keys(r)) assert.deepEqual(r[k], { base: c.palaces[k].base, mountain: c.palaces[k].mountain, water: c.palaces[k].water }, `P${p} ${m.code} ${k}`);
  }
});

test('Kua numbers: the usual formula examples', () => {
  assert.equal(kuaNumber(1984, 'm').kua, 7); assert.equal(kuaNumber(1984, 'f').kua, 8);
  assert.equal(kuaNumber(2000, 'm').kua, 9); assert.equal(kuaNumber(2000, 'f').kua, 6);
  assert.equal(kuaNumber(1986, 'm').kua, 2); // 5 → 2 for men
  assert.equal(kuaNumber(1985, 'f').kua, 9);
  assert.equal(kuaNumber(1987, 'm').group, 'east');
});

test('Eight Mansions: the line-changing method gives the standard table', () => {
  const order = ['shengqi', 'tianyi', 'yannian', 'fuwei', 'huohai', 'wugui', 'liusha', 'jueming'];
  const table = { 1: 'SE E S N W NE NW SW', 2: 'NE W NW SW E SE S N', 3: 'S N SE E SW NW NE W', 4: 'N S E SE NW SW W NE',
    6: 'W NE SW NW SE E N S', 7: 'NW SW NE W N S SE E', 8: 'SW NW W NE S N E SE', 9: 'E SE N S NE W SW NW' };
  for (const [k, want] of Object.entries(table)) { const m = mansions(Number(k)); assert.equal(order.map((o) => m[o]).join(' '), want, `Kua ${k}`); }
});

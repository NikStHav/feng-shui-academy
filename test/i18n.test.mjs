// Every English UI string used with t('…') must have a German translation, and every year text must exist in both.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import DE from '../www/js/i18n/de-ui.js';
import { ANNUAL_STARS, AFFLICTIONS } from '../www/js/content/year.js';
import { STARS } from '../www/js/stars.js';
import { STEMS, BRANCHES } from '../www/js/ganzhi.js';

const src = readFileSync(new URL('../www/js/app.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');

test('all t() strings in app.js have German', () => {
  const keys = new Set();
  for (const m of src.matchAll(/\bt\(\s*(['"])((?:(?!\1)[^\\]|\\.)*)\1/g)) keys.add(m[2].replace(/\\(['"])/g, '$1'));
  for (const m of html.matchAll(/data-t="([^"]+)"/g)) keys.add(m[1]);
  const missing = [...keys].filter((k) => !(k in DE));
  assert.deepEqual(missing, []);
});

test('data words used with t() have German', () => {
  const words = [...new Set([...STEMS.map((s) => s.element[0].toUpperCase() + s.element.slice(1)), ...BRANCHES.map((b) => b.animal), ...STARS.slice(1).map((s) => s.colour)])];
  assert.deepEqual(words.filter((w) => !(w in DE)), []);
});

test('placeholders match between English and German', () => {
  const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const [en, de] of Object.entries(DE)) assert.equal(ph(de), ph(en), en);
});

test('year texts exist in English and German', () => {
  for (let n = 1; n <= 9; n++) for (const l of ['en', 'de']) assert.ok(ANNUAL_STARS[n][l].title && ANNUAL_STARS[n][l].text, `${n} ${l}`);
  for (const a of Object.values(AFFLICTIONS)) for (const l of ['en', 'de']) assert.ok(a[l].title && a[l].text);
});

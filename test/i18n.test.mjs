// Every English UI string used with t('…') must have a German translation, and every year text must exist in both.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import DE from '../www/js/i18n/de-ui.js';
import { ANNUAL_STARS, AFFLICTIONS } from '../www/js/content/year.js';
import { STARS } from '../www/js/stars.js';
import { STEMS, BRANCHES } from '../www/js/ganzhi.js';
import { TRIGRAMS } from '../www/js/diagrams.js';
import { LESSONS } from '../www/js/content/lessons.js';

const src = ['app.js', 'diagrams.js', 'diagrams-course.js'].map((f) => readFileSync(new URL(`../www/js/${f}`, import.meta.url), 'utf8')).join('\n');
const html = readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');

test('all t() strings in app.js have German', () => {
  const keys = new Set();
  for (const m of src.matchAll(/\bt\(\s*(['"])((?:(?!\1)[^\\]|\\.)*)\1/g)) keys.add(m[2].replace(/\\(['"])/g, '$1'));
  for (const m of html.matchAll(/data-t="([^"]+)"/g)) keys.add(m[1]);
  const missing = [...keys].filter((k) => !(k in DE));
  assert.deepEqual(missing, []);
});

test('data words used with t() have German', () => {
  const words = [...new Set([...Object.values(TRIGRAMS).flatMap((g) => [g.nature, g.element, g.family]), ...STEMS.map((s) => s.element[0].toUpperCase() + s.element.slice(1)), ...BRANCHES.map((b) => b.animal), ...STARS.slice(1).map((s) => s.colour)])];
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

test('lessons: both languages, same structure, valid quizzes', () => {
  for (const l of LESSONS) {
    for (const lg of ['en', 'de']) {
      const x = l[lg];
      assert.ok(x.title && x.summary && x.body, `${l.id} ${lg}`);
      for (const q of x.quiz) { assert.ok(q.a >= 0 && q.a < q.opts.length, `${l.id} ${lg}: ${q.q}`); assert.ok(q.ex); }
    }
    const diagrams = (b) => [...b.matchAll(/data-diagram="([^"]+)"/g)].map((m) => m[1]).join();
    assert.equal(diagrams(l.de.body), diagrams(l.en.body), `${l.id}: same pictures`);
    assert.equal(l.de.quiz.length, l.en.quiz.length);
    l.en.quiz.forEach((q, i) => assert.equal(l.de.quiz[i].a, q.a, `${l.id} question ${i + 1}: same right answer`));
  }
  assert.equal(LESSONS.length, 16);
  assert.deepEqual(LESSONS.map((l) => l.n), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
});

test('About the sources: the same points in both languages, every text filled in', async () => {
  const { SCHOOL, SOURCES, CHOICES, citeOf } = await import('../www/js/content/sources.js');
  assert.deepEqual(Object.keys(SCHOOL.en), Object.keys(SCHOOL.de));
  for (const k of Object.keys(SCHOOL.en)) assert.ok(SCHOOL.en[k] && SCHOOL.de[k], k);
  for (const s of SOURCES) assert.ok(citeOf(s, 'en') && citeOf(s, 'de') && s.en && s.de, citeOf(s, 'en'));
  for (const c of CHOICES) for (const l of ['en', 'de']) for (const k of ['point', 'use', 'other']) assert.ok(c[l][k], `${c.id} ${l} ${k}`);
});

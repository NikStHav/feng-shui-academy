// Every English UI string used with t('…') must have a German and a Spanish translation, and every text must exist in
// all three languages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import DE from '../www/js/i18n/de-ui.js';
import ES from '../www/js/i18n/es-ui.js';
const DICTS = { de: DE, es: ES };
const LANGS = ['en', 'de', 'es'];
import { ANNUAL_STARS, AFFLICTIONS } from '../www/js/content/year.js';
import { STARS } from '../www/js/stars.js';
import { STEMS, BRANCHES } from '../www/js/ganzhi.js';
import { TRIGRAMS } from '../www/js/diagrams.js';
import { LESSONS } from '../www/js/content/lessons.js';

const src = ['app.js', 'diagrams.js', 'diagrams-course.js'].map((f) => readFileSync(new URL(`../www/js/${f}`, import.meta.url), 'utf8')).join('\n');
const html = readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');

test('all t() strings in app.js have German and Spanish', () => {
  const keys = new Set();
  for (const m of src.matchAll(/\bt\(\s*(['"])((?:(?!\1)[^\\]|\\.)*)\1/g)) keys.add(m[2].replace(/\\(['"])/g, '$1'));
  for (const m of html.matchAll(/data-t="([^"]+)"/g)) keys.add(m[1]);
  for (const [l, d] of Object.entries(DICTS)) assert.deepEqual([...keys].filter((k) => !(k in d)), [], l);
});

test('the Spanish dictionary has the same keys as the German one', () => {
  assert.deepEqual(Object.keys(DE).filter((k) => !(k in ES)), []);
  assert.deepEqual(Object.keys(ES).filter((k) => !(k in DE)), []);
});

test('data words used with t() have German', () => {
  const words = [...new Set([...Object.values(TRIGRAMS).flatMap((g) => [g.nature, g.element, g.family]), ...STEMS.map((s) => s.element[0].toUpperCase() + s.element.slice(1)), ...BRANCHES.map((b) => b.animal), ...STARS.slice(1).map((s) => s.colour)])];
  for (const d of Object.values(DICTS)) assert.deepEqual(words.filter((w) => !(w in d)), []);
});

test('placeholders match between English and the translations', () => {
  const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const d of Object.values(DICTS)) for (const [en, tr] of Object.entries(d)) assert.equal(ph(tr), ph(en), en);
});

test('year texts exist in all languages', () => {
  for (let n = 1; n <= 9; n++) for (const l of LANGS) assert.ok(ANNUAL_STARS[n][l].title && ANNUAL_STARS[n][l].text, `${n} ${l}`);
  for (const a of Object.values(AFFLICTIONS)) for (const l of LANGS) assert.ok(a[l].title && a[l].text);
});

test('lessons: all languages, same structure, valid quizzes', () => {
  for (const l of LESSONS) {
    for (const lg of LANGS) {
      const x = l[lg];
      assert.ok(x.title && x.summary && x.body, `${l.id} ${lg}`);
      for (const q of x.quiz) { assert.ok(q.a >= 0 && q.a < q.opts.length, `${l.id} ${lg}: ${q.q}`); assert.ok(q.ex); }
    }
    const diagrams = (b) => [...b.matchAll(/data-diagram="([^"]+)"/g)].map((m) => m[1]).join();
    for (const lg of ['de', 'es']) {
      assert.equal(diagrams(l[lg].body), diagrams(l.en.body), `${l.id} ${lg}: same pictures`);
      assert.equal(l[lg].quiz.length, l.en.quiz.length);
      l.en.quiz.forEach((q, i) => { assert.equal(l[lg].quiz[i].a, q.a, `${l.id} ${lg} question ${i + 1}: same right answer`); assert.equal(l[lg].quiz[i].opts.length, q.opts.length); });
    }
  }
  assert.equal(LESSONS.length, 16);
  assert.deepEqual(LESSONS.map((l) => l.n), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
});

test('About the sources: the same points in all languages, every text filled in', async () => {
  const { SCHOOL, SOURCES, CHOICES, citeOf } = await import('../www/js/content/sources.js');
  for (const l of LANGS) assert.deepEqual(Object.keys(SCHOOL[l]), Object.keys(SCHOOL.en));
  for (const k of Object.keys(SCHOOL.en)) for (const l of LANGS) assert.ok(SCHOOL[l][k], `${l} ${k}`);
  for (const s of SOURCES) for (const l of LANGS) assert.ok(citeOf(s, l) && s[l], `${citeOf(s, 'en')} ${l}`);
  for (const c of CHOICES) for (const l of LANGS) for (const k of ['point', 'use', 'other']) assert.ok(c[l][k], `${c.id} ${l} ${k}`);
});

test('home, star and remedy texts exist in all languages', async () => {
  const { FORMATIONS, WARNINGS } = await import('../www/js/content/home.js');
  const { TIMELINESS, STAR_MEANINGS, COMBOS, REMEDIES } = await import('../www/js/content/stars9.js');
  for (const f of Object.values(FORMATIONS)) for (const l of LANGS) assert.ok(f[l].title && f[l].text);
  for (const w of Object.values(WARNINGS)) for (const l of LANGS) assert.ok(w[l]);
  for (const o of [TIMELINESS, COMBOS, REMEDIES]) for (const x of Object.values(o)) for (const l of LANGS) assert.ok(x[l]);
  for (const m of Object.values(STAR_MEANINGS)) for (const l of LANGS) assert.ok(m[l].nature && m[l].timely && m[l].untimely);
});

// The website build: page counts, the web-app flag and that every internal link points to a page that exists.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'fsa-site-'));
execFileSync(process.execPath, ['tools/build-site.mjs', out, 'test']);
const read = (p) => fs.readFileSync(path.join(out, p), 'utf8');
const htmlFiles = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== 'app') walk(p); } else if (p.endsWith('.html')) htmlFiles.push(p); } })(out);

test('pages: landing, 2 years, index and 24 facings, in both languages', () => {
  for (const p of ['index.html', 'de/index.html', 'flying-stars/index.html', 'de/fliegende-sterne/index.html',
    'flying-stars/south-2/index.html', 'de/fliegende-sterne/sueden-2/index.html', 'flying-stars/northwest-3/index.html',
    'de/fliegende-sterne/nordwesten-3/index.html', 'sources/index.html', 'de/quellen/index.html', '404.html', 'sitemap.xml', 'robots.txt', 'CNAME', 'impressum.html', 'app/index.html', 'app/sw.js'])
    assert.ok(fs.existsSync(path.join(out, p)), p);
  assert.equal(fs.readdirSync(path.join(out, 'flying-stars')).filter((x) => x !== 'index.html').length, 24);
  assert.equal(fs.readdirSync(path.join(out, 'de/fliegende-sterne')).filter((x) => x !== 'index.html').length, 24);
  assert.equal((read('sitemap.xml').match(/<url>/g) || []).length, 2 * (1 + 2 + 1 + 24 + 1));
});

test('the web app is built with WEB_BUILD = true and an offline cache', () => {
  assert.match(read('app/js/build-flags.js'), /WEB_BUILD = true/);
  assert.match(read('app/js/build-flags.js'), /web-test/);
  assert.match(read('app/sw.js'), /fsa-[0-9a-f]{12}/);
});

test('a facing page shows the right chart: South 2, Period 9 has double stars at the sitting', () => {
  const s = read('flying-stars/south-2/index.html');
  assert.match(s, /337\.5|172\.5°/);
  assert.match(s, /Double stars at the sitting/);
  assert.match(read('de/fliegende-sterne/sueden-2/index.html'), /Doppelsterne an der Sitzseite/);
});

test('every internal link resolves', () => {
  const bad = [];
  for (const f of htmlFiles) {
    for (const [, href] of read(path.relative(out, f)).matchAll(/href="([^"]+)"/g)) {
      if (/^(https?:|mailto:|#)/.test(href)) continue;
      const clean = href.split('#')[0];
      if (!clean) continue;
      const target = clean.startsWith('/') ? path.join(out, clean) : path.resolve(path.dirname(f), clean);
      const ok = fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
      if (!ok) bad.push(`${path.relative(out, f)} → ${href}`);
    }
  }
  assert.deepEqual(bad, []);
});

test('hreflang pairs point at each other', () => {
  const en = read('flying-stars/east-1/index.html'), de = read('de/fliegende-sterne/osten-1/index.html');
  assert.match(en, /hreflang="de" href="https:\/\/fengshuiacademy\.app\/de\/fliegende-sterne\/osten-1\/"/);
  assert.match(de, /hreflang="en" href="https:\/\/fengshuiacademy\.app\/flying-stars\/east-1\/"/);
});

test('under a sub-path (the github.io address) the links get the path in front', () => {
  const sub = fs.mkdtempSync(path.join(os.tmpdir(), 'fsa-sub-'));
  execFileSync(process.execPath, ['tools/build-site.mjs', sub, 'test'], { env: { ...process.env, SITE_BASE: '/feng-shui-academy' } });
  const s = fs.readFileSync(path.join(sub, 'index.html'), 'utf8');
  assert.match(s, /href="\/feng-shui-academy\/site\.css"/);
  assert.match(s, /href="\/feng-shui-academy\/app\/"/);
  assert.doesNotMatch(s, /href="\/(?!feng-shui-academy|\/)/);
  assert.match(s, /rel="canonical" href="https:\/\/fengshuiacademy\.app\/"/);
  assert.match(fs.readFileSync(path.join(sub, 'impressum.html'), 'utf8'), /href="\/feng-shui-academy\//);
});

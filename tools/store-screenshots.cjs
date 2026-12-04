// Generates the store screenshots for Google Play and the App Store in English, German and Spanish.
//   node tools/store-screenshots.cjs store-screenshots [langs, e.g. en,de,es] [only: ios | android]
// It serves www/ itself, so no separate server is needed. Premium is switched on and a sample home is added.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const out = process.argv[2];
if (!out) { console.error('Usage: node tools/store-screenshots.cjs <output folder> [langs] [ios|android]'); process.exit(1); }
const LANG_LIST = (process.argv[3] || 'en,de,es').split(',');
const ONLY = process.argv[4] || '';

const root = path.join(__dirname, '..', 'www');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/$/, '/index.html'));
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(data);
  });
});

// Screen sizes in CSS pixels; at deviceScaleFactor 3 they give 1320×2868, 1242×2688 and 1080×1920.
const SETS = [['ios-6.9in', 440, 956], ['ios-6.5in', 414, 896], ['android-phone', 360, 640]];

const scrollTo = (sel, offset = 0) => async (p) => {
  await p.evaluate(([s, o]) => {
    const el = document.querySelector(s); if (!el) return;
    el.scrollIntoView({ block: 'start' });
    const v = document.getElementById('view');
    (v && v.scrollHeight > v.clientHeight ? v : document.scrollingElement).scrollBy(0, o);
  }, [sel, offset]);
};
// Answers the first question of the lesson quiz correctly (reloads after a wrong tap), so the explanation shows.
const answerRight = async (p) => {
  for (let k = 0; k < 6; k++) {
    await p.evaluate(() => document.querySelector('#lquiz')?.scrollIntoView({ block: 'start' }));
    await p.click(`#lquiz .lq[data-q="0"] .q-opt[data-o="${k}"]`); await p.waitForTimeout(150);
    if (!(await p.$('#lquiz .q-opt.wrong'))) return;
    await p.reload(); await p.waitForFunction(() => window.__fsStarted === true); await p.waitForTimeout(300);
  }
};
// Turns the compass to the facing of the sample home, as if measured.
const compassAt = (deg) => async (p) => { await p.fill('#lp-in', String(deg)); await p.dispatchEvent('#lp-in', 'input'); await p.dispatchEvent('#lp-in', 'change'); };
// Opens the reading of one palace of the sample home.
const palace = (pal) => async (p) => { await p.click(`#hgrid [data-p="${pal}"]`); };

// [file name, route, action before the shot]
// Google Play (8 phone screenshots): the features first.
const SHOTS_PLAY = [
  ['1-this-year', '#/year', null],
  ['2-home-chart', '#/home/sample', scrollTo('#htop', -12)],
  ['3-palace-reading', '#/home/sample', palace('S')],
  ['4-compass', '#/compass', compassAt(165)],
  ['5-learn', '#/learn', null],
  ['6-lesson-flight', '#/lesson/loshu', scrollTo('[data-diagram="flight"]', -60)],
  ['7-lesson-24-mountains', '#/lesson/compass', scrollTo('[data-diagram="ring24"]', -60)],
  ['8-lesson-quiz', '#/lesson/what', answerRight],
];
// App Store (10 screenshots): learning first, because Apple reviews feng shui and astrology apps for their own substance (guideline 4.3).
const SHOTS_IOS = [
  ['01-learn', '#/learn', null],
  ['02-lesson-flight', '#/lesson/loshu', scrollTo('[data-diagram="flight"]', -60)],
  ['03-lesson-quiz', '#/lesson/what', answerRight],
  ['04-lesson-24-mountains', '#/lesson/compass', scrollTo('[data-diagram="ring24"]', -60)],
  ['05-lesson-chart-builder', '#/lesson/chart1', scrollTo('[data-diagram="builder"]', -60)],
  ['06-quiz', '#/quiz', null],
  ['07-this-year', '#/year', null],
  ['08-home-chart', '#/home/sample', scrollTo('#htop', -12)],
  ['09-palace-reading', '#/home/sample', palace('S')],
  ['10-compass', '#/compass', compassAt(165)],
];

const HOME_NAME = { en: 'Our flat', de: 'Unsere Wohnung', es: 'Nuestro piso' };

(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}/index.html`;
  const b = await chromium.launch();
  for (const lang of LANG_LIST) for (const [dir, w, h] of SETS) {
    if (ONLY && !dir.startsWith(ONLY)) continue;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
      colorScheme: 'light', timezoneId: 'Europe/Berlin', locale: { en: 'en-GB', de: 'de-DE', es: 'es-ES' }[lang] });
    await ctx.addInitScript(([l, name]) => {
      localStorage.setItem('fsa.lang', l);
      localStorage.setItem('fsa.premium', 'true');
      localStorage.setItem('fsa.progress', JSON.stringify({ done: { what: true, elements: true, bagua: true, loshu: true } }));
      localStorage.setItem('fsa.homes', JSON.stringify([{ id: 'sample', name, facing: 165, year: 2006, afterLiChun: null, replacement: 'auto', created: 1 }]));
    }, [lang, HOME_NAME[lang]]);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => console.error(`${lang}/${dir}: ${e.message}`));
    const dirPath = path.join(out, lang, dir); fs.mkdirSync(dirPath, { recursive: true });
    for (const [n, r, act] of dir.startsWith('ios') ? SHOTS_IOS : SHOTS_PLAY) {
      await p.goto(base + r); await p.waitForFunction(() => window.__fsStarted === true); await p.waitForTimeout(400);
      if (act) { await act(p); await p.waitForTimeout(300); }
      await p.screenshot({ path: path.join(dirPath, `${n}.png`) });
    }
    await ctx.close();
  }
  await b.close(); server.close();
})();

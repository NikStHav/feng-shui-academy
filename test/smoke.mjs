// Smoke test: serve www/, open the app on a phone-sized screen in English and German, and check that "This year"
// renders without errors and without missing translations. Run: npm run smoke  (screenshots to test/out/ with --shots)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
// Playwright: the project's own copy if installed (npm i -D playwright), otherwise a global one
const { chromium } = createRequire(import.meta.url)('playwright');

const root = new URL('../www/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const server = http.createServer(async (req, res) => {
  const path = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/$/, '/index.html'));
  try { res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(await readFile(path)); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}/index.html`;
const shots = process.argv.includes('--shots');
if (shots) await mkdir(new URL('./out/', import.meta.url), { recursive: true });

const browser = await chromium.launch();
let failed = false;
for (const locale of ['en-GB', 'de-DE', 'es-ES']) {
  const errors = [];
  // Without Premium: lessons 7–16 show the paywall and the Premium screen offers the purchase.
  {
    const free = await browser.newPage({ viewport: { width: 390, height: 844 }, locale, deviceScaleFactor: 1 });
    free.on('pageerror', (e) => errors.push(e.message));
    await free.goto(`${base}#/lesson/mansions`);
    await free.waitForFunction(() => window.__fsStarted === true, null, { timeout: 5000 });
    if (!(await free.locator('.paywall a[href="#/premium"]').count())) errors.push('free: lesson 7 is not locked');
    if (await free.locator('.lq').count()) errors.push('free: lesson 7 shows its quiz');
    await free.goto(`${base}#/premium`);
    await free.waitForSelector('#buy');
    if (!(await free.locator('#restore').count())) errors.push('free: no restore button');
    free.once('dialog', (d) => d.accept());
    await free.click('#buy');
    await free.waitForFunction(() => localStorage.getItem('fsa.premium') === 'true', null, { timeout: 3000 }).catch(() => errors.push('free: simulated purchase did not unlock'));
    const missing = await free.evaluate(() => [...(window.__i18nMissing || [])]);
    if (missing.length) errors.push(`free: missing ${locale}: ${missing.join(' | ')}`);
    await free.close();
  }
  // From here on with Premium (as after the purchase): all 16 lessons open.
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, locale, deviceScaleFactor: 1 });
  await page.addInitScript(() => localStorage.setItem('fsa.premium', 'true'));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  const LESSON_IDS = ['what', 'elements', 'bagua', 'loshu', 'compass', 'form', 'mansions', 'periods', 'stars', 'chart1', 'chart2', 'combos', 'special', 'time', 'remedies', 'reading'];
  for (const hash of ['#/year', '#/year/2027', '#/year/2027/3', '#/learn', ...LESSON_IDS.map((id) => `#/lesson/${id}`), '#/quiz', '#/compass', '#/sources', '#/premium', '#/home']) {
    await page.goto(`${base}${hash}`);
    await page.waitForFunction(() => window.__fsStarted === true, null, { timeout: 5000 });
    await page.waitForTimeout(100);
    if (hash.startsWith('#/year')) {
      const cells = await page.locator('#ygrid .cell').count();
      if (cells !== 9) { errors.push(`${hash}: ${cells} cells`); }
      await page.locator('#ygrid .cell').nth(4).click();
      if (await page.locator('#sheet-backdrop').isHidden()) errors.push(`${hash}: sheet did not open`);
      await page.locator('#sheet-close').click();
    }
    if (hash.startsWith('#/lesson/')) {
      const empty = await page.locator('[data-diagram]:empty').count();
      if (empty) errors.push(`${hash}: ${empty} empty picture(s)`);
      for (const b of await page.locator('[data-diagram] button').all()) if (await b.isEnabled()) await b.click();
      if (await page.locator('[data-r]').count()) await page.locator('[data-r]').fill('158');
      // answer every question with the right option (marked by the app after a first wrong guess is not needed:
      // read the right index from the lesson data in the page)
      const qs = await page.locator('.lq').count();
      for (let i = 0; i < qs; i++) {
        const ok = await page.evaluate(async ({ id, i, lang }) => { const m = await import('./js/content/lessons.js'); const l = m.LESSONS.find((x) => x.id === id); return (l[lang] || l.en).quiz[i].a; }, { id: hash.split('/')[2], i, lang: locale.slice(0, 2) });
        await page.locator(`.lq[data-q="${i}"] [data-o="${ok}"]`).click();
      }
      if (await page.locator('#ldone').isHidden()) errors.push(`${hash}: lesson not marked done`);
    }
    if (hash === '#/quiz') {
      await page.locator('#pq [data-o]').first().click();
      if (await page.locator('#pnext').isHidden()) errors.push('quiz: no next button');
    }
    if (hash === '#/compass') {
      // type a facing on the line between two mountains, turn it by +1°, then hand it to a new home
      await page.fill('#lp-in', '172.5');
      if (await page.locator('#lp-warn .tip').count() !== 1) errors.push('compass: no warning on a mountain line');
      await page.click('[data-step="1"]');
      const read = await page.locator('#lp-facing').textContent();
      if (!/S2|Wu/.test(read) || !/173[.,]5/.test(await page.locator('#lp-deg').textContent())) errors.push(`compass: wrong reading ${read}`);
      if (await page.locator('.lp-m.on').count() !== 1) errors.push('compass: mountain not highlighted');
      // dragging the dial a quarter turn
      const box = await page.locator('.lp-svg').boundingBox();
      const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
      await page.mouse.move(cx, cy - box.height * 0.4); await page.mouse.down();
      await page.mouse.move(cx + box.width * 0.4, cy, { steps: 8 }); await page.mouse.up();
      const after = parseFloat((await page.locator('#lp-deg').textContent()).replace(',', '.'));
      if (Math.abs(after - 83.5) > 1) errors.push(`compass: drag gave ${after}, expected about 83.5`);
      await page.click('#lp-use');
      await page.waitForSelector('#hfacing');
      if (Math.abs(Number(await page.inputValue('#hfacing')) - after) > 0.5) errors.push('compass: facing not handed to the home form');
      await page.goto(`${base}#/compass`);
    }
    if (hash === '#/home') {
      // add a home: facing 180° (S2), finished 2005 → Period 8, double facing
      await page.click('a[href="#/home/new"]');
      await page.fill('#hname', 'Test');
      await page.fill('#hfacing', '180');
      await page.fill('#hyear', '2005');
      await page.click('#hform button[type=submit]');
      await page.waitForSelector('#hgrid');
      const cells = await page.locator('#hgrid .cell').count();
      if (cells !== 9) errors.push(`home: ${cells} cells`);
      const top = await page.locator('#hgrid .cell').nth(1).getAttribute('data-p');
      if (top !== 'S') errors.push(`home: facing palace not at the top (${top})`);
      const south = await page.locator('#hgrid .cell[data-p="S"] .mw').innerText();
      if (south.replace(/\s+/g, '') !== '88') errors.push(`home: S palace mountain/water ${south}`);
      await page.locator('#hgrid .cell').nth(4).click();
      if (await page.locator('#sheet-backdrop').isHidden()) errors.push('home: sheet did not open');
      await page.locator('#sheet-close').click();
      await page.click('a[href^="#/home/edit/"]');
      await page.waitForSelector('#hform');
      await page.fill('#hyear', '2024');
      if (await page.locator('#hlc').isHidden()) errors.push('home: Li Chun question not shown for 2024');
      await page.click('#hform button[type=submit]');
      if (await page.locator('#herr').isHidden()) errors.push('home: no error without the Li Chun answer');
      if (shots) await page.screenshot({ path: new URL(`./out/${locale}-home-form.png`, import.meta.url).pathname, fullPage: true });
      await page.click('#hlc-seg [data-v="after"]');
      await page.click('#hform button[type=submit]');
      await page.waitForSelector('#hgrid');
      const hero = await page.locator('.hero').innerText();
      if (!/Perio(de?|do) 9 /.test(hero)) errors.push(`home: 2024 after Li Chun should be Period 9 (${hero})`);
    }
    const missing = await page.evaluate(() => [...(window.__i18nMissing || [])]);
    if (missing.length) errors.push(`${hash}: missing ${locale}: ${missing.join(' | ')}`);
    if (shots) await page.screenshot({ path: new URL(`./out/${locale}-${hash.replace(/[#/]+/g, '_')}.png`, import.meta.url).pathname, fullPage: true });
  }
  if (errors.length) { failed = true; console.error(`${locale}:\n  ${errors.join('\n  ')}`); } else console.log(`${locale}: ok`);
  await page.close();
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);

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
for (const locale of ['en-GB', 'de-DE']) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, locale, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  for (const hash of ['#/year', '#/year/2027', '#/year/2027/3', '#/learn', '#/home', '#/quiz']) {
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

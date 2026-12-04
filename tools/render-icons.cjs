// Renders resources/icon.svg, resources/icon-foreground.svg and www/img/icon.svg to the PNGs that
// Capacitor Assets needs (resources/*.png). Then: npm run assets. Needs Playwright (Chromium).
// The characters 風水 in the SVGs are outlines from Noto Serif TC Bold (SIL OFL), so no font is needed.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const R = path.join(root, 'resources') + '/';
const icon = fs.readFileSync(R + 'icon.svg', 'utf8');
const fg = fs.readFileSync(R + 'icon-foreground.svg', 'utf8');
const rounded = fs.readFileSync(path.join(root, 'www/img/icon.svg'), 'utf8');
const page = (w, h, body, bg = 'transparent') => `<html><body style="margin:0;width:${w}px;height:${h}px;background:${bg};display:flex;align-items:center;justify-content:center;overflow:hidden">${body}</body></html>`;
const sized = (svg, px) => svg.replace('<svg ', `<svg width="${px}" height="${px}" `);
(async () => {
  const b = await chromium.launch();
  const shot = async (file, w, h, html, omitBackground = false) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.setContent(html); await p.screenshot({ path: R + file, omitBackground }); await p.close();
  };
  await shot('icon-only.png', 1024, 1024, page(1024, 1024, sized(icon, 1024)));
  await shot('play-icon-512.png', 512, 512, page(512, 512, sized(icon, 512)));
  await shot('icon-foreground.png', 1024, 1024, page(1024, 1024, sized(fg, 1024)), true);
  await shot('icon-background.png', 1024, 1024, page(1024, 1024, '', '#4a2545'));
  await shot('splash.png', 2732, 2732, page(2732, 2732, sized(rounded, 600), '#f8f3ec'));
  await shot('splash-dark.png', 2732, 2732, page(2732, 2732, sized(rounded, 600), '#1a1419'));
  await b.close();
})();

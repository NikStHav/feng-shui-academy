// Renders resources/icon.svg, resources/icon-foreground.svg and www/img/icon.svg to the PNGs that
// Capacitor Assets needs (resources/*.png), and the Google Play feature graphics (resources/feature-graphic*.png, 1024×500).
// Then: npm run assets. Needs Playwright (Chromium).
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
  // Google Play feature graphic: the icon and the name on a plum gradient, one per store language.
  const FEATURE = {
    '': ['Learn Flying Stars feng shui', 'This year · Your home chart · Compass'],
    '-de': ['Feng Shui der Fliegenden Sterne lernen', 'Dieses Jahr · Karte Ihrer Wohnung · Kompass'],
    '-es': ['Aprende el feng shui de las Estrellas Voladoras', 'Este año · La carta de tu casa · Brújula'],
  };
  for (const [suffix, [tagline, features]] of Object.entries(FEATURE)) {
    await shot(`feature-graphic${suffix}.png`, 1024, 500, `<html><body style="margin:0;width:1024px;height:500px;overflow:hidden;
      background:linear-gradient(135deg,#5a2e55,#2a1228);display:flex;align-items:center;font-family:Inter,system-ui,sans-serif">
      <div style="margin-left:70px;width:260px;height:260px;flex:none;border-radius:56px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.25)">${sized(icon, 260)}</div>
      <div style="margin-left:48px;margin-right:40px">
        <div style="color:#faf3ea;font-size:58px;font-weight:700;letter-spacing:-.5px;line-height:1.1">Feng Shui Academy</div>
        <div style="color:#e9c46a;font-size:${tagline.length > 36 ? 24 : 28}px;margin-top:18px">${tagline}</div>
        <div style="color:#eadde6;font-size:21px;margin-top:22px">${features}</div>
      </div></body></html>`);
  }
  await b.close();
})();

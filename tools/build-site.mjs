// Builds the website into dist/site (or the folder given):
//   /                     landing page (English)          /de/                      landing page (German)
//   /feng-shui-YYYY/      the annual stars of this and next year, in both languages (/de/feng-shui-YYYY/)
//   /flying-stars/<f>/    the 24 facing directions with their charts for Periods 9, 8 and 7 (/de/fliegende-sterne/<f>/)
//   /app/                 the web app (www/ with WEB_BUILD = true and an offline cache)
//   legal pages from docs/, sitemap.xml, robots.txt, 404.html, CNAME
// All charts and texts come from the app itself (www/js), so the website and the app always agree.
//   node tools/build-site.mjs [outDir=dist/site] [build label]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MOUNTAINS, natalChart, annualChart, monthlyChart, liChun, solarYearOf, fly } from '../www/js/stars.js';
import { yearPillar } from '../www/js/ganzhi.js';
import { ANNUAL_STARS, AFFLICTIONS } from '../www/js/content/year.js';
import { FORMATIONS } from '../www/js/content/home.js';
import { SCHOOL, SOURCES, CHOICES, citeOf } from '../www/js/content/sources.js';
import DE from '../www/js/i18n/de-ui.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(root, process.argv[2] || 'dist/site');
const label = process.argv[3] || 'local';
// The path the site is served under: '' on fengshuiacademy.app, '/feng-shui-academy' on the github.io address
// (the website workflow passes what GitHub Pages reports). Links in the pages are written from the root and get it
// put in front.
const base = (process.env.SITE_BASE || '').replace(/\/+$/, '');
export const SITE = 'https://fengshuiacademy.app';
const DAY = 86400000;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ---------- words ----------
const DIRS = {
  N: { en: ['North', 'N'], de: ['Norden', 'N'] }, NE: { en: ['Northeast', 'NE'], de: ['Nordosten', 'NO'] },
  E: { en: ['East', 'E'], de: ['Osten', 'O'] }, SE: { en: ['Southeast', 'SE'], de: ['Südosten', 'SO'] },
  S: { en: ['South', 'S'], de: ['Süden', 'S'] }, SW: { en: ['Southwest', 'SW'], de: ['Südwesten', 'SW'] },
  W: { en: ['West', 'W'], de: ['Westen', 'W'] }, NW: { en: ['Northwest', 'NW'], de: ['Nordwesten', 'NW'] },
  C: { en: ['Centre', 'Centre'], de: ['Mitte', 'Mitte'] },
};
const dir = (p, l) => DIRS[p][l][0];
const dirS = (p, l) => DIRS[p][l][1];
const tr = (s, l) => (l === 'de' ? DE[s] ?? s : s);
const slug = (m, l) => `${dir(m.palace, l).toLowerCase().replace(/ü/g, 'ue').replace(/ö/g, 'oe')}-${m.sub}`;
const deg = (d, l) => `${String(d).replace('.', l === 'de' ? ',' : '.')}°`;
const PERIODS = { 9: '2024–2043', 8: '2004–2023', 7: '1984–2003' };
const fmt = (ms, l, opts) => new Intl.DateTimeFormat(l === 'de' ? 'de-DE' : 'en-GB', { timeZone: 'Europe/Berlin', ...opts }).format(new Date(ms));

const T = {
  en: {
    brand: 'Feng Shui Academy', other: 'Deutsch', home: '/', sources: '/sources/', facings: '/flying-stars/', year: (y) => `/feng-shui-${y}/`,
    appCta: 'Open the free web app', appSoon: 'iPhone and Android apps: spring 2027',
    legal: 'Legal notice (Impressum)', privacy: 'Privacy', privacyUrl: '/privacy.html',
    disclaimer: 'Traditional knowledge for learning and reflection – not a guarantee and not a replacement for professional advice.',
    landingTitle: 'Feng Shui Academy – learn Flying Stars feng shui for your own home',
    landingDesc: 'Learn Flying Stars feng shui step by step and apply it to your own home: the annual stars, your home\'s chart from its facing direction and building year, and lessons in plain language. Free web app.',
    heroH: 'Learn Flying Stars feng shui – for your own home',
    heroSub: 'Measure the direction your home faces, enter when it was built, and see its Flying Star chart. The lessons explain every step, in plain language.',
    launch: (y) => `The stars of ${y} begin on ${fmt(liChun(y), 'en', { day: 'numeric', month: 'long' })}. <a href="/feng-shui-${y}/">See where the 5 Yellow and the 2 Black fall in ${y}</a>.`,
    features: [
      ['年', 'This year', 'The annual and monthly stars on a nine-palace grid, with the 5 Yellow, the 2 Black, Tai Sui and Three Killings – and what the tradition advises.'],
      ['宅', 'My home', 'Enter the facing direction (or measure it with your phone) and the building year: the app draws your home\'s natal chart and names what stands out.'],
      ['学', 'Learn', 'A course in 16 lessons, from qi and the five elements to reading your own home. Lessons 1–6 are online now, with interactive pictures and quizzes.'],
      ['羅', 'One school, named', 'San Yuan Xuan Kong Flying Stars on the magnetic compass. Where lineages differ, the lessons say so – and the app lets you choose.'],
    ],
    facingsH: 'Flying Star charts for all 24 facing directions', facingsLead: 'The natal charts for homes built in Period 9 (2024–2043), Period 8 (2004–2023) and Period 7 (1984–2003), for each of the 24 mountains.',
    faqH: 'Questions',
    faq: [
      ['Is it free?', 'The web app, this year\'s stars, your home\'s chart and lessons 1–6 are free. The phone apps will add the full course and the detailed reading as an optional one-time purchase.'],
      ['What is Flying Stars?', 'Flying Stars (玄空飛星, Xuan Kong Fei Xing) is a compass method of feng shui. It combines the direction a building faces with the time it was built, and with the stars of each year and month.'],
      ['Do I need a feng shui compass?', 'No. An ordinary compass is enough, and the app can read your phone\'s compass. The lessons show how to measure carefully.'],
      ['What happens to my data?', 'Everything you enter stays on your device. There are no accounts, no tracking and no analytics.'],
    ],
    yearTitle: (y, n) => `Feng Shui ${y}: the annual Flying Stars of the ${n} year`,
    yearDesc: (y, a) => `The Flying Stars of ${y}: ${a.centre} in the centre, the 5 Yellow in the ${dir(a.fiveYellow, 'en')}, the 2 Black in the ${dir(a.twoBlack, 'en')}, Tai Sui in the ${dir(a.taiSui.palace, 'en')}. With the twelve months and what the tradition advises.`,
    yearLead: (y, a) => `The year runs from ${fmt(a.start, 'en', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} to ${fmt(a.end, 'en', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} (Central European Time). The centre star is ${a.centre}.`,
    gridH: 'The annual stars (North at the top)', careH: 'Where to be careful', monthsH: 'The twelve months', starsH: 'The nine stars',
    monthCols: ['Month', 'From', 'Centre star', '5 Yellow', '2 Black'],
    yearCta: 'See these stars on your own home', yearCtaText: 'Add your home in the free web app and switch on “Show this year\'s stars”.',
    fiveIn: (d) => `5 Yellow in the ${d}`, twoIn: (d) => `2 Black in the ${d}`,
    facingTitle: (m) => `${dir(m.palace, 'en')} ${m.sub} (${m.name} ${m.zh}) facing home: Flying Star charts`,
    facingDesc: (m) => `Flying Star natal charts for a home facing ${dir(m.palace, 'en')} ${m.sub} (${m.name}, ${deg(m.from, 'en')}–${deg(m.to || 360, 'en')}), sitting ${dir(MOUNTAINS[(m.index + 12) % 24].palace, 'en')}: Period 9, 8 and 7, with what stands out in each chart.`,
    facingLead: (m, s) => `A home faces <b>${dir(m.palace, 'en')} ${m.sub}</b> – the mountain ${m.name} ${m.zh} – when its facing direction lies between <b>${deg(m.from, 'en')} and ${deg(m.to || 360, 'en')}</b> on a magnetic compass. It then sits ${dir(s.palace, 'en')} ${s.sub} (${s.name} ${s.zh}). Which chart applies depends on when the building was finished.`,
    periodH: (p) => `Period ${p} (built ${PERIODS[p]})`,
    legend: '<span class="m">green</span>: mountain star · <span class="wa">blue</span>: water star · large: period star · gold border: the facing palace. Facing at the top.',
    standsOut: 'What stands out',
    replNote: (p, edges) => `Within 3° of ${edges}, the app uses replacement stars (替卦), and in Period ${p} they change the chart. Enter your exact degrees in the app to see it.`,
    replEdge: (a, b) => (a && b ? `either edge (${a.deg} and ${b.deg})` : `the edge at ${(a || b).deg} (towards ${(a || b).name})`),
    replSame: (p) => `Replacement stars (替卦) don't change this chart in Period ${p}.`,
    facingCta: 'Your own home', facingCtaText: 'Enter your exact facing in degrees and the building year: the app shows the chart, this year\'s stars on top, and warns you near the lines between mountains.',
    allFacings: 'All 24 facing directions', older: 'Built before 1984? The app draws the chart for any period.',
    notFound: 'Page not found', back: 'Back to the start page',
  },
  de: {
    brand: 'Feng Shui Academy', other: 'English', home: '/de/', sources: '/de/quellen/', facings: '/de/fliegende-sterne/', year: (y) => `/de/feng-shui-${y}/`,
    appCta: 'Kostenlose Web-App öffnen', appSoon: 'Apps für iPhone und Android: Frühjahr 2027',
    legal: 'Impressum', privacy: 'Datenschutz', privacyUrl: '/datenschutz.html',
    disclaimer: 'Traditionelles Wissen zum Lernen und Nachdenken – keine Garantie und kein Ersatz für fachlichen Rat.',
    landingTitle: 'Feng Shui Academy – Fliegende Sterne lernen, für die eigene Wohnung',
    landingDesc: 'Feng Shui der Fliegenden Sterne Schritt für Schritt lernen und auf die eigene Wohnung anwenden: die Jahressterne, die Karte Ihrer Wohnung aus Ausrichtung und Baujahr, Lektionen in verständlicher Sprache. Kostenlose Web-App.',
    heroH: 'Feng Shui der Fliegenden Sterne lernen – für Ihre eigene Wohnung',
    heroSub: 'Messen Sie, wohin Ihre Wohnung ausgerichtet ist, geben Sie das Baujahr ein und sehen Sie ihre Fliegende-Sterne-Karte. Die Lektionen erklären jeden Schritt, verständlich und auf Deutsch.',
    launch: (y) => `Die Sterne von ${y} beginnen am ${fmt(liChun(y), 'de', { day: 'numeric', month: 'long' })}. <a href="/de/feng-shui-${y}/">Sehen Sie, wo ${y} die 5 Gelb und die 2 Schwarz stehen</a>.`,
    features: [
      ['年', 'Dieses Jahr', 'Die Jahres- und Monatssterne im Neun-Paläste-Raster, mit der 5 Gelb, der 2 Schwarz, Tai Sui und den Drei Tötungen – und dem Rat der Tradition.'],
      ['宅', 'Mein Zuhause', 'Ausrichtung eingeben (oder mit dem Handy messen) und Baujahr: Die App zeichnet die Karte Ihrer Wohnung und nennt, was auffällt.'],
      ['学', 'Lernen', 'Ein Kurs in 16 Lektionen, vom Qi und den fünf Elementen bis zur Deutung der eigenen Wohnung. Die Lektionen 1–6 sind jetzt online, mit interaktiven Bildern und Quizfragen.'],
      ['羅', 'Eine Schule, klar benannt', 'San-Yuan-Xuan-Kong-Fliegende-Sterne auf dem Magnetkompass. Wo sich Linien unterscheiden, sagen es die Lektionen – und die App lässt Sie wählen.'],
    ],
    facingsH: 'Fliegende-Sterne-Karten für alle 24 Ausrichtungen', facingsLead: 'Die Karten für Gebäude aus Periode 9 (2024–2043), Periode 8 (2004–2023) und Periode 7 (1984–2003), für jeden der 24 Berge.',
    faqH: 'Fragen',
    faq: [
      ['Ist das kostenlos?', 'Die Web-App, die Sterne dieses Jahres, die Karte Ihrer Wohnung und die Lektionen 1–6 sind kostenlos. Die Handy-Apps bringen den ganzen Kurs und die ausführliche Deutung als optionalen einmaligen Kauf.'],
      ['Was sind die Fliegenden Sterne?', 'Die Fliegenden Sterne (玄空飛星, Xuan Kong Fei Xing) sind eine Kompassmethode des Feng Shui. Sie verbinden die Ausrichtung eines Gebäudes mit seinem Baujahr und mit den Sternen jedes Jahres und Monats.'],
      ['Brauche ich einen Feng-Shui-Kompass?', 'Nein. Ein gewöhnlicher Kompass genügt, und die App kann den Kompass Ihres Handys lesen. Die Lektionen zeigen, wie man sorgfältig misst.'],
      ['Was passiert mit meinen Daten?', 'Alles, was Sie eingeben, bleibt auf Ihrem Gerät. Es gibt keine Konten, kein Tracking und keine Analyse.'],
    ],
    yearTitle: (y, n) => `Feng Shui ${y}: die Jahressterne im Jahr ${n}`,
    yearDesc: (y, a) => `Die Fliegenden Sterne ${y}: ${a.centre} in der Mitte, die 5 Gelb im ${dir(a.fiveYellow, 'de')}, die 2 Schwarz im ${dir(a.twoBlack, 'de')}, Tai Sui im ${dir(a.taiSui.palace, 'de')}. Mit den zwölf Monaten und dem Rat der Tradition.`,
    yearLead: (y, a) => `Das Jahr reicht vom ${fmt(a.start, 'de', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} bis zum ${fmt(a.end, 'de', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} (mitteleuropäische Zeit). Der Zentralstern ist die ${a.centre}.`,
    gridH: 'Die Jahressterne (Norden oben)', careH: 'Wo Vorsicht geboten ist', monthsH: 'Die zwölf Monate', starsH: 'Die neun Sterne',
    monthCols: ['Monat', 'Ab', 'Zentralstern', '5 Gelb', '2 Schwarz'],
    yearCta: 'Diese Sterne in Ihrer eigenen Wohnung', yearCtaText: 'Fügen Sie Ihre Wohnung in der kostenlosen Web-App hinzu und schalten Sie „Die Sterne dieses Jahres zeigen“ ein.',
    fiveIn: (d) => `5 Gelb – ${d}`, twoIn: (d) => `2 Schwarz – ${d}`,
    facingTitle: (m) => `Wohnung mit Front ${dir(m.palace, 'de')} ${m.sub} (${m.name} ${m.zh}): Fliegende-Sterne-Karten`,
    facingDesc: (m) => `Fliegende-Sterne-Karten für eine Wohnung mit Front ${dir(m.palace, 'de')} ${m.sub} (${m.name}, ${deg(m.from, 'de')}–${deg(m.to || 360, 'de')}), Sitz ${dir(MOUNTAINS[(m.index + 12) % 24].palace, 'de')}: Periode 9, 8 und 7, mit dem, was in jeder Karte auffällt.`,
    facingLead: (m, s) => `Eine Wohnung hat die Front <b>${dir(m.palace, 'de')} ${m.sub}</b> – den Berg ${m.name} ${m.zh} –, wenn ihre Ausrichtung auf dem Magnetkompass zwischen <b>${deg(m.from, 'de')} und ${deg(m.to || 360, 'de')}</b> liegt. Ihr Sitz ist dann ${dir(s.palace, 'de')} ${s.sub} (${s.name} ${s.zh}). Welche Karte gilt, hängt davon ab, wann das Gebäude fertiggestellt wurde.`,
    periodH: (p) => `Periode ${p} (gebaut ${PERIODS[p]})`,
    legend: '<span class="m">grün</span>: Bergstern · <span class="wa">blau</span>: Wasserstern · groß: Periodenstern · goldener Rand: der Frontpalast. Front oben.',
    standsOut: 'Was auffällt',
    replNote: (p, edges) => `Innerhalb von 3° ${edges} verwendet die App Ersatzsterne (替卦), und in Periode ${p} ändern sie die Karte. Geben Sie Ihre genauen Grad in der App ein, um sie zu sehen.`,
    replEdge: (a, b) => (a && b ? `an beiden Rändern (${a.deg} und ${b.deg})` : `am Rand bei ${(a || b).deg} (zu ${(a || b).name} hin)`),
    replSame: (p) => `Ersatzsterne (替卦) ändern diese Karte in Periode ${p} nicht.`,
    facingCta: 'Ihre eigene Wohnung', facingCtaText: 'Geben Sie Ihre genaue Ausrichtung in Grad und das Baujahr ein: Die App zeigt die Karte, darüber die Sterne dieses Jahres, und warnt Sie nahe den Linien zwischen den Bergen.',
    allFacings: 'Alle 24 Ausrichtungen', older: 'Vor 1984 gebaut? Die App zeichnet die Karte für jede Periode.',
    notFound: 'Seite nicht gefunden', back: 'Zur Startseite',
  },
};

// ---------- page frame ----------
const pages = []; // { path, lang } for the sitemap
function page({ l, path: p, alt, title, desc, body }) {
  const t = T[l], o = l === 'en' ? 'de' : 'en';
  pages.push({ path: p, lang: l });
  const html = `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${p}">
${alt ? `<link rel="alternate" hreflang="${l}" href="${SITE}${p}">\n<link rel="alternate" hreflang="${o}" href="${SITE}${alt}">\n<link rel="alternate" hreflang="x-default" href="${SITE}${l === 'en' ? p : alt}">` : ''}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${p}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#7b2f28">
<link rel="icon" href="/img/icon.svg">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="stylesheet" href="/site.css">
</head>
<body>
<header class="top"><a class="brand" href="${t.home}"><img src="/img/icon.svg" width="32" height="32" alt="">${t.brand}</a>
<span class="langs">${alt ? `<a href="${alt}" hreflang="${o}">${t.other}</a>` : ''}</span></header>
<main>
${body}
</main>
<footer><p>${esc(t.disclaimer)}</p><p><a href="/app/">${t.appCta}</a> · <a href="${t.facings}">${T[l].allFacings}</a> · <a href="${t.sources}">${SCHOOL[l].title}</a> · <a href="/impressum.html">${t.legal}</a> · <a href="${t.privacyUrl}">${t.privacy}</a></p><p>© 2026 NSH Holding GmbH</p></footer>
</body>
</html>
`;
  write(p, html);
}
function write(p, content) {
  const f = path.join(out, p.endsWith('/') ? `${p}index.html` : p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

// ---------- grids ----------
const RING = [1, 2, 5, 8, 7, 6, 3, 0];
const RINGP = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
function layoutFor(top) {
  const g = Array(9); g[4] = 'C';
  const i = RINGP.indexOf(top);
  RING.forEach((cell, k) => { g[cell] = RINGP[(i + k) % 8]; });
  return g;
}
const natalGrid = (c, l) => `<div class="g9">${layoutFor(c.facing.palace).map((p) => {
  const x = c.palaces[p];
  return `<div class="${p === 'C' ? 'c' : ''}${p === c.facing.palace ? ' f' : ''}"><div class="d">${esc(dirS(p, l))}</div><div class="mw"><span class="m">${x.mountain}</span><span class="wa">${x.water}</span></div><div class="b">${x.base}</div></div>`;
}).join('')}</div>`;
const yearGrid = (stars, marks, l) => `<div class="g9">${layoutFor('N').map((p) => `<div class="${p === 'C' ? 'c' : ''}${marks[p] ? ' w' : ''}"><div class="d">${esc(dirS(p, l))}</div><div class="b">${stars[p]}</div>${(marks[p] || []).map((m) => `<div class="tg">${esc(m)}</div>`).join('')}</div>`).join('')}</div>`;

// ---------- landing ----------
function landing(l) {
  const t = T[l];
  const now = Date.now(), cy = solarYearOf(now), ny = cy + 1;
  const showNext = liChun(ny) - now < 120 * DAY;
  page({ l, path: t.home, alt: T[l === 'en' ? 'de' : 'en'].home, title: t.landingTitle, desc: t.landingDesc, body: `
<section class="hero"><div class="hero-zh">風水</div><h1>${esc(t.heroH)}</h1><p class="sub">${esc(t.heroSub)}</p>
${showNext ? `<p class="launch">${t.launch(ny)}</p>` : ''}
<div class="cta"><a class="btn primary" href="/app/">${t.appCta}</a><span class="soon">${t.appSoon}</span></div></section>
<section class="features">${t.features.map(([zh, h, p]) => `<div class="feat"><div class="fi zh-big">${zh}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</section>
<section><h2>${esc(t.yearTitle(cy, yearName(cy, l)).replace(/^Feng Shui \d+: /, `${cy}: `))}</h2>
<p><a href="${t.year(cy)}">${l === 'de' ? `Die Jahressterne ${cy}` : `The annual stars of ${cy}`}</a> · <a href="${t.year(ny)}">${l === 'de' ? `Die Jahressterne ${ny}` : `The annual stars of ${ny}`}</a></p></section>
<section><h2>${esc(t.facingsH)}</h2><p>${esc(t.facingsLead)}</p>${facingList(l)}</section>
<section class="faq"><h2>${esc(t.faqH)}</h2>${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` });
}
const yearName = (y, l) => { const { stem, branch } = yearPillar(y); const el = stem.element[0].toUpperCase() + stem.element.slice(1); return l === 'de' ? `${tr(el, 'de')}-${tr(branch.animal, 'de')}` : `${el} ${branch.animal}`; };
const facingList = (l) => `<div class="facing-list">${MOUNTAINS.map((m) => `<a href="${T[l].facings}${slug(m, l)}/"><b>${esc(dirS(m.palace, l))}${m.sub}</b> ${m.name} ${m.zh}<br><span class="small">${deg(m.from, l)}–${deg(m.to || 360, l)}</span></a>`).join('')}</div>`;

// ---------- year pages ----------
function yearPage(y, l) {
  const t = T[l], a = annualChart(y), name = yearName(y, l), { stem, branch } = yearPillar(y);
  const marks = {};
  const add = (p, s) => { (marks[p] ||= []).push(s); };
  add(a.fiveYellow, tr('5 Yellow', l)); add(a.twoBlack, tr('2 Black', l));
  add(a.taiSui.palace, `Tai Sui ${dirS(a.taiSui.palace, l)}${a.taiSui.sub}`);
  add(a.yearBreaker.palace, `${l === 'de' ? 'Brecher' : 'Breaker'} ${dirS(a.yearBreaker.palace, l)}${a.yearBreaker.sub}`);
  add(a.threeKillings, tr('3 Killings', l));
  const months = Array.from({ length: 12 }, (_, k) => monthlyChart(liChun(y) + (k * 30.44 + 15) * DAY));
  const aff = (k, where) => `<h3>${esc(AFFLICTIONS[k][l].title)}: ${esc(where)}</h3><p>${esc(AFFLICTIONS[k][l].text)}</p>`;
  const mt = (m) => `${dir(m.palace, l)} ${m.sub} (${m.name} ${m.zh}, ${deg(m.from, l)}–${deg(m.to || 360, l)})`;
  page({ l, path: t.year(y), alt: T[l === 'en' ? 'de' : 'en'].year(y), title: t.yearTitle(y, name), desc: t.yearDesc(y, a), body: `
<article class="art"><p class="crumbs"><a href="${t.home}">${t.brand}</a></p>
<p class="zh-big" style="font-size:48px;margin:8px 0 0">${stem.zh}${branch.zh}</p>
<h1>${esc(t.yearTitle(y, name))}</h1>
<p class="lead">${esc(t.yearLead(y, a))}</p>
<h2>${esc(t.gridH)}</h2>${yearGrid(a.stars, marks, l)}
<h2>${esc(t.careH)}</h2>
<h3>${esc(t.fiveIn(dir(a.fiveYellow, l)))}</h3><p>${esc(ANNUAL_STARS[5][l].text)}</p>
<h3>${esc(t.twoIn(dir(a.twoBlack, l)))}</h3><p>${esc(ANNUAL_STARS[2][l].text)}</p>
${aff('taiSui', mt(a.taiSui))}${aff('yearBreaker', mt(a.yearBreaker))}${aff('threeKillings', dir(a.threeKillings, l))}
<div class="cta-box"><h2>${esc(t.yearCta)}</h2><p>${esc(t.yearCtaText)}</p><a class="btn primary" href="/app/#/year/${y}">${t.appCta}</a></div>
<h2>${esc(t.monthsH)}</h2>
<div class="tbl-wrap"><table class="tbl"><tr>${t.monthCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>
${months.map((m) => `<tr><td>${m.month}</td><td>${esc(fmt(m.start, l, { day: 'numeric', month: 'long', year: 'numeric' }))}</td><td>${m.centre}</td><td>${esc(dir(m.fiveYellow, l))}</td><td>${esc(dir(m.twoBlack, l))}</td></tr>`).join('')}</table></div>
<h2>${esc(t.starsH)}</h2>
${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<h3>${n} – ${esc(ANNUAL_STARS[n][l].title)} (${esc(dir(Object.keys(a.stars).find((p) => a.stars[p] === n), l))})</h3><p>${esc(ANNUAL_STARS[n][l].text)}</p>`).join('')}
</article>` });
}

// ---------- facing pages ----------
function facingPage(m, i, l) {
  const t = T[l], s = MOUNTAINS[(m.index + 12) % 24];
  const prev = MOUNTAINS[(i + 23) % 24], next = MOUNTAINS[(i + 1) % 24];
  const section = (P) => {
    const c = natalChart({ period: P, facing: m.key });
    // replacement stars apply at one or both edges (the table's rule); the chart is the same at either edge
    const lo = natalChart({ period: P, facing: m.from + 1.5 }), hi = natalChart({ period: P, facing: m.from + 13.5 });
    const r = lo.replaced ? lo : hi;
    const edge = (on, d, n) => (on ? { deg: deg(d, l), name: `${dir(n.palace, l)} ${n.sub}` } : null);
    const edges = t.replEdge(edge(lo.replaced, m.from, prev), edge(hi.replaced, m.to || 360, next));
    return `<h2>${esc(t.periodH(P))}</h2>${natalGrid(c, l)}<p class="legend">${t.legend}</p>
<h3>${esc(t.standsOut)}</h3>${c.formations.map((f) => `<p><b>${esc(FORMATIONS[f][l].title)}</b> – ${esc(FORMATIONS[f][l].text)}</p>`).join('')}
<p class="small">${esc(r.replacementDiffers ? t.replNote(P, edges) : t.replSame(P))}</p>`;
  };
  page({ l, path: `${t.facings}${slug(m, l)}/`, alt: `${T[l === 'en' ? 'de' : 'en'].facings}${slug(m, l === 'en' ? 'de' : 'en')}/`, title: t.facingTitle(m), desc: t.facingDesc(m), body: `
<article class="art"><p class="crumbs"><a href="${t.home}">${t.brand}</a> › <a href="${t.facings}">${esc(t.allFacings)}</a></p>
<h1>${esc(t.facingTitle(m))}</h1>
<p class="lead">${t.facingLead(m, s)}</p>
${[9, 8, 7].map(section).join('')}
<p>${esc(t.older)}</p>
<div class="cta-box"><h2>${esc(t.facingCta)}</h2><p>${esc(t.facingCtaText)}</p><a class="btn primary" href="/app/#/home/new">${t.appCta}</a></div>
<p class="pnav"><a href="${t.facings}${slug(prev, l)}/">‹ ${esc(dir(prev.palace, l))} ${prev.sub}</a><a href="${t.facings}${slug(next, l)}/">${esc(dir(next.palace, l))} ${next.sub} ›</a></p>
</article>` });
}
function sourcesPage(l) {
  const t = T[l], x = SCHOOL[l];
  page({ l, path: t.sources, alt: T[l === 'en' ? 'de' : 'en'].sources, title: `${x.title} – ${t.brand}`, desc: x.lead.slice(0, 155).replace(/\s+\S*$/, '') + '…', body: `
<article class="art"><p class="crumbs"><a href="${t.home}">${t.brand}</a></p><h1>${esc(x.title)}</h1>
<p class="lead">${esc(x.lead)}</p><p>${esc(x.method)}</p>
<h2>${esc(x.sourcesH)}</h2><ul class="sources">${SOURCES.map((s) => `<li><b>${esc(citeOf(s, l))}</b><br>${esc(s[l])}</li>`).join('')}</ul>
<h2>${esc(x.choicesH)}</h2>${CHOICES.map((c) => `<h3>${esc(c[l].point)}</h3><p><b>${esc(x.choiceUse)}:</b> ${esc(c[l].use)}</p><p class="small"><b>${esc(x.choiceOther)}:</b> ${esc(c[l].other)}</p>`).join('')}
<p class="small">${esc(x.closing)}</p></article>` });
}
function facingIndex(l) {
  const t = T[l];
  page({ l, path: t.facings, alt: T[l === 'en' ? 'de' : 'en'].facings, title: `${t.facingsH} – ${t.brand}`, desc: t.facingsLead, body: `
<article class="art"><p class="crumbs"><a href="${t.home}">${t.brand}</a></p><h1>${esc(t.facingsH)}</h1><p class="lead">${esc(t.facingsLead)}</p>${facingList(l)}
<div class="cta-box"><h2>${esc(t.facingCta)}</h2><p>${esc(t.facingCtaText)}</p><a class="btn primary" href="/app/#/home/new">${t.appCta}</a></div></article>` });
}

// ---------- the web app ----------
function buildApp() {
  const app = path.join(out, 'app');
  fs.cpSync(path.join(root, 'www'), app, { recursive: true });
  const flags = path.join(app, 'js/build-flags.js');
  let f = fs.readFileSync(flags, 'utf8');
  if (!f.includes('export const WEB_BUILD = false;')) throw new Error('WEB_BUILD flag not found');
  f = f.replace('export const WEB_BUILD = false;', 'export const WEB_BUILD = true;').replace("export const BUILD = 'local';", `export const BUILD = 'web-${label}';`);
  fs.writeFileSync(flags, f);
  const index = path.join(app, 'index.html');
  fs.writeFileSync(index, fs.readFileSync(index, 'utf8').replace('<title>Feng Shui Academy</title>', `<title>Feng Shui Academy – Flying Stars for your home · Fliegende Sterne für Ihre Wohnung</title>
  <meta name="description" content="Flying Stars feng shui: this year's stars, your home's chart, lessons. Feng Shui der Fliegenden Sterne: Jahressterne, die Karte Ihrer Wohnung, Lektionen.">`));
  const files = [];
  (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else files.push(path.relative(app, p).split(path.sep).join('/')); } })(app);
  const hash = crypto.createHash('sha256');
  files.sort().forEach((x) => hash.update(x).update(fs.readFileSync(path.join(app, x))));
  const version = hash.digest('hex').slice(0, 12);
  fs.writeFileSync(path.join(app, 'sw.js'), `// Generated by tools/build-site.mjs – offline cache for the Feng Shui Academy web app.
const CACHE = 'fsa-${version}';
const FILES = ${JSON.stringify(['./', ...files])};
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((hit) => hit || fetch(r).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); }
    return res;
  }).catch(() => (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
`);
  return files.length;
}

// ---------- build ----------
export function build() {
  fs.rmSync(out, { recursive: true, force: true });
  fs.cpSync(path.join(root, 'docs'), out, { recursive: true });
  const appFiles = buildApp();
  const cy = solarYearOf(Date.now());
  for (const l of ['en', 'de']) {
    landing(l);
    for (const y of [cy, cy + 1]) yearPage(y, l);
    facingIndex(l);
    sourcesPage(l);
    MOUNTAINS.forEach((m, i) => facingPage(m, i, l));
  }
  // 404 in both languages
  fs.writeFileSync(path.join(out, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>404 – Feng Shui Academy</title><link rel="stylesheet" href="/site.css"><meta name="robots" content="noindex"></head><body><main class="hero"><div class="hero-zh">風水</div><h1>${T.en.notFound} · ${T.de.notFound}</h1><p><a href="/">${T.en.back}</a> · <a href="/de/">${T.de.back}</a></p></main></body></html>\n`);
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  fs.writeFileSync(path.join(out, 'CNAME'), 'fengshuiacademy.app\n');
  if (base) (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (p !== path.join(out, 'app')) walk(p); } else if (p.endsWith('.html')) fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\b(href|src)="\/(?!\/)/g, `$1="${base}/`));
    }
  })(out);
  return { pages: pages.length, appFiles };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = build();
  console.log(`Website built in ${path.relative(root, out)}: ${r.pages} pages, web app with ${r.appFiles} files`);
}

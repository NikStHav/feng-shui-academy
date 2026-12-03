// Feng Shui Academy – screens and router. Built like I Ching Academy's app.js (hash routes, one render function per
// screen, a bottom sheet), without a build step. Only "This year" is finished; the other tabs say what is coming.
import { t, pick, lang, LOCALE, setLang, LANGS } from './i18n.js';
import { annualChart, monthlyChart, solarYearOf, liChun, STARS } from './stars.js';
import { yearPillar } from './ganzhi.js';
import { ANNUAL_STARS, AFFLICTIONS } from './content/year.js';

const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const DAY = 86400000;

// ---------- settings ----------
const SETTINGS_KEY = 'fsa.settings';
const settings = (() => { try { return { southUp: false, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }; } catch { return { southUp: false }; } })();
const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ } };

// ---------- words ----------
const DIRS = {
  N: { en: ['North', 'N'], de: ['Norden', 'N'] }, NE: { en: ['Northeast', 'NE'], de: ['Nordosten', 'NO'] },
  E: { en: ['East', 'E'], de: ['Osten', 'O'] }, SE: { en: ['Southeast', 'SE'], de: ['Südosten', 'SO'] },
  S: { en: ['South', 'S'], de: ['Süden', 'S'] }, SW: { en: ['Southwest', 'SW'], de: ['Südwesten', 'SW'] },
  W: { en: ['West', 'W'], de: ['Westen', 'W'] }, NW: { en: ['Northwest', 'NW'], de: ['Nordwesten', 'NW'] },
  C: { en: ['Centre', 'Centre'], de: ['Mitte', 'Mitte'] },
};
const dirName = (p) => pick(DIRS[p])[0];
const dirShort = (p) => pick(DIRS[p])[1];
const ELEMENT = { wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water' };
const mountainCode = (m) => `${dirShort(m.palace)}${m.sub}`;
const degRange = (m) => `${String(m.from).replace('.', lang === 'de' ? ',' : '.')}°–${String(m.to).replace('.', lang === 'de' ? ',' : '.')}°`;

const fmtDate = (ms, opts = { day: 'numeric', month: 'long', year: 'numeric' }) => new Intl.DateTimeFormat(LOCALE, opts).format(new Date(ms));
const fmtDateTime = (ms) => new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(ms));

// ---------- the nine-palace grid ----------
const LAYOUT_NORTH = ['NW', 'N', 'NE', 'W', 'C', 'E', 'SW', 'S', 'SE'];
const LAYOUT_SOUTH = ['SE', 'S', 'SW', 'E', 'C', 'W', 'NE', 'N', 'NW'];

/** stars: { C: n, N: n, … }; marks: { palace: [{ text, ok }] }; cls: { palace: 'warn' | 'good' } */
function grid(stars, marks = {}, cls = {}, id = '') {
  const layout = settings.southUp ? LAYOUT_SOUTH : LAYOUT_NORTH;
  return `<div class="grid9"${id ? ` id="${id}"` : ''}>${layout.map((p) => `
    <button class="cell${p === 'C' ? ' centre' : ''}${cls[p] ? ` ${cls[p]}` : ''}" data-p="${p}" type="button" aria-label="${esc(`${dirName(p)}: ${stars[p]}`)}">
      <span class="dir">${esc(dirShort(p))}</span>
      <span class="star"><i class="dot s${stars[p]}"></i>${stars[p]}</span>
      <span class="tags">${(marks[p] || []).map((m) => `<span class="tag${m.ok ? ' ok' : ''}">${esc(m.text)}</span>`).join('')}</span>
    </button>`).join('')}</div>`;
}

function orientationSwitch() {
  return `<div class="seg" id="ori" role="group" aria-label="${esc(t('Orientation'))}">
    <button type="button" data-o="n" class="${settings.southUp ? '' : 'on'}">${t('North at the top')}</button>
    <button type="button" data-o="s" class="${settings.southUp ? 'on' : ''}">${t('South at the top (traditional)')}</button></div>`;
}
function bindOrientation(rerender) {
  $('#ori')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-o]'); if (!b) return;
    settings.southUp = b.dataset.o === 's'; saveSettings(); rerender();
  });
}

// ---------- sheet ----------
const sheet = $('#sheet-backdrop');
function openSheet(html) { $('#sheet-body').innerHTML = html; sheet.hidden = false; }
function closeSheet() { sheet.hidden = true; }
$('#sheet-close').addEventListener('click', closeSheet);
sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });

// ---------- This year ----------
function yearName(y) {
  const { stem, branch } = yearPillar(y);
  return { zh: `${stem.zh}${branch.zh}`, name: t('{element} {animal}', { element: t(ELEMENT[stem.element]), animal: t(branch.animal) }) };
}

/** Marks for the annual grid: 5 Yellow, 2 Black and the three afflictions. */
function yearMarks(a) {
  const marks = {}, cls = {};
  const add = (p, text, ok = false) => { (marks[p] ||= []).push({ text, ok }); };
  add(a.fiveYellow, t('5 Yellow'));
  add(a.twoBlack, t('2 Black'));
  add(a.taiSui.palace, t('Tai Sui {m}', { m: mountainCode(a.taiSui) }));
  add(a.yearBreaker.palace, t('Breaker {m}', { m: mountainCode(a.yearBreaker) }));
  add(a.threeKillings, t('3 Killings'));
  for (const p of Object.keys(a.stars)) {
    if (p === 'C') continue;
    if (marks[p]) cls[p] = 'warn';
    else if (ANNUAL_STARS[a.stars[p]].kind === 'good') cls[p] = 'good';
  }
  return { marks, cls };
}

function starText(n) {
  const s = ANNUAL_STARS[n], tx = pick(s);
  return `<div class="star-row"><span class="num"><i class="dot s${n}"></i></span><div>
    <div class="t">${n} · ${esc(t(STARS[n].colour))} <span class="zh muted">${STARS[n].zh}</span></div>
    <div class="t">${esc(tx.title)}</div><p class="small">${esc(tx.text)}</p></div></div>`;
}

function palaceSheet(a, p, monthStars = null) {
  const n = (monthStars || a.stars)[p];
  const parts = [`<h3 style="margin-top:0">${esc(dirName(p))}${monthStars ? ` · ${t('this month')}` : ''}</h3>`, starText(n)];
  if (!monthStars) {
    if (a.taiSui.palace === p) parts.push(`<p class="small"><b>${esc(pick(AFFLICTIONS.taiSui).title)}</b> (${mountainCode(a.taiSui)}, ${degRange(a.taiSui)}): ${esc(pick(AFFLICTIONS.taiSui).text)}</p>`);
    if (a.yearBreaker.palace === p) parts.push(`<p class="small"><b>${esc(pick(AFFLICTIONS.yearBreaker).title)}</b> (${mountainCode(a.yearBreaker)}, ${degRange(a.yearBreaker)}): ${esc(pick(AFFLICTIONS.yearBreaker).text)}</p>`);
    if (a.threeKillings === p) parts.push(`<p class="small"><b>${esc(pick(AFFLICTIONS.threeKillings).title)}</b>: ${esc(pick(AFFLICTIONS.threeKillings).text)}</p>`);
  }
  if (p === 'C') parts.push(`<p class="note">${t('The centre of the home: the annual star here colours the whole year.')}</p>`);
  return parts.join('');
}

function monthsOf(y) {
  const lc = liChun(y);
  return Array.from({ length: 12 }, (_, k) => monthlyChart(lc + (k * 30.44 + 15) * DAY));
}

function renderYear(arg) {
  const now = Date.now();
  const current = solarYearOf(now);
  const [ys, ms] = String(arg || '').split('/');
  const y = Math.min(2100, Math.max(1900, Number(ys) || current));
  const a = annualChart(y);
  const nm = yearName(y);
  const months = monthsOf(y);
  const nowMonth = months.findIndex((m) => now >= m.start && now < m.end);
  const sel = ms ? Math.min(11, Math.max(0, Number(ms) - 1)) : (nowMonth >= 0 ? nowMonth : 0);
  const m = months[sel];
  const { marks, cls } = yearMarks(a);
  const nextSoon = y === current && liChun(y + 1) - now < 75 * DAY;

  setTitle(t('This year'));
  view.innerHTML = `
    <div class="year-nav">
      <a class="btn secondary" href="#/year/${y - 1}" aria-label="${esc(t('Previous year'))}">‹ ${y - 1}</a>
      <div class="mid small muted">${y === current ? t('current year') : y > current ? t('coming') : t('past')}</div>
      <a class="btn secondary" href="#/year/${y + 1}" aria-label="${esc(t('Next year'))}">${y + 1} ›</a>
    </div>
    <div class="card hero" style="margin-top:12px">
      <div class="zh-year">${nm.zh}</div>
      <div style="font-size:22px;font-weight:600">${y} · ${esc(nm.name)}</div>
      <p class="small">${t('From {from} to {to}', { from: fmtDateTime(a.start), to: fmtDateTime(a.end) })}</p>
      <p class="small">${t('Centre star {n} · Period 9 (2024–2043)', { n: a.centre })}</p>
    </div>
    ${nextSoon ? `<a class="card daily" href="#/year/${y + 1}" style="display:block;text-decoration:none;color:inherit"><div class="t">${t('The stars of {y} begin on {d}', { y: y + 1, d: fmtDate(liChun(y + 1)) })}</div><div class="s">${t('See the year ahead now')} ›</div></a>` : ''}
    <div class="card">
      <h3 style="margin-top:0">${t('The annual stars in your home')}</h3>
      <p class="small muted">${t('Stand in the centre of your home with a compass: each area gets the star of its direction. Tap an area to read about it.')}</p>
      ${orientationSwitch()}
      ${grid(a.stars, marks, cls, 'ygrid')}
    </div>
    <div class="card">
      <h3 style="margin-top:0">${t('Where to be careful in {y}', { y })}</h3>
      <div class="star-row"><span class="num"><i class="dot s5"></i></span><div><div class="t">${t('5 Yellow in the {d}', { d: dirName(a.fiveYellow) })}</div><p class="small">${esc(pick(ANNUAL_STARS[5]).text)}</p></div></div>
      <div class="star-row"><span class="num"><i class="dot s2"></i></span><div><div class="t">${t('2 Black in the {d}', { d: dirName(a.twoBlack) })}</div><p class="small">${esc(pick(ANNUAL_STARS[2]).text)}</p></div></div>
      <div class="star-row"><span class="num">歲</span><div><div class="t">${esc(pick(AFFLICTIONS.taiSui).title)}: ${esc(dirName(a.taiSui.palace))} (${mountainCode(a.taiSui)}, ${degRange(a.taiSui)})</div><p class="small">${esc(pick(AFFLICTIONS.taiSui).text)}</p></div></div>
      <div class="star-row"><span class="num">破</span><div><div class="t">${esc(pick(AFFLICTIONS.yearBreaker).title)}: ${esc(dirName(a.yearBreaker.palace))} (${mountainCode(a.yearBreaker)}, ${degRange(a.yearBreaker)})</div><p class="small">${esc(pick(AFFLICTIONS.yearBreaker).text)}</p></div></div>
      <div class="star-row"><span class="num">煞</span><div><div class="t">${esc(pick(AFFLICTIONS.threeKillings).title)}: ${esc(dirName(a.threeKillings))}</div><p class="small">${esc(pick(AFFLICTIONS.threeKillings).text)}</p></div></div>
    </div>
    <div class="card">
      <h3 style="margin-top:0">${t('The months of {y}', { y })}</h3>
      <p class="small muted">${t('Each solar month has its own stars, on top of the year\'s. Months begin at the solar terms, around the 4th–8th of each month.')}</p>
      <div class="months">${months.map((mm, k) => `<button type="button" class="month${k === sel ? ' on' : ''}${k === nowMonth ? ' now' : ''}" data-m="${k + 1}">
        <b>${mm.centre}</b>${esc(fmtDate(mm.start, { day: 'numeric', month: 'short' }))}</button>`).join('')}</div>
      <h4>${t('{from} – {to}: centre star {n}', { from: fmtDate(m.start, { day: 'numeric', month: 'long' }), to: fmtDate(m.end - 60000, { day: 'numeric', month: 'long' }), n: m.centre })}</h4>
      ${grid(m.stars, { [m.fiveYellow]: [{ text: t('5 Yellow') }], [m.twoBlack]: [{ text: t('2 Black') }] }, { [m.fiveYellow]: 'warn', [m.twoBlack]: 'warn' }, 'mgrid')}
      <p class="small muted">${t('When the monthly 5 or 2 lands on the same area as the annual 5 or 2, the tradition is especially careful there.')}</p>
    </div>
    <div class="card">
      <h3 style="margin-top:0">${t('The nine stars')}</h3>
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(starText).join('')}
    </div>
    <p class="note">${t('Directions are measured with a magnetic compass from the centre of your home. This is traditional knowledge for learning and reflection, not a guarantee and not a replacement for professional advice.')}</p>`;

  bindOrientation(() => renderYear(arg));
  $('#ygrid').addEventListener('click', (e) => { const c = e.target.closest('[data-p]'); if (c) openSheet(palaceSheet(a, c.dataset.p)); });
  $('#mgrid').addEventListener('click', (e) => { const c = e.target.closest('[data-p]'); if (c) openSheet(palaceSheet(a, c.dataset.p, m.stars)); });
  view.querySelector('.months').addEventListener('click', (e) => {
    const b = e.target.closest('[data-m]'); if (b) go(`#/year/${y}/${b.dataset.m}`, true);
  });
}

// ---------- placeholders for the tabs still to come ----------
function coming(title, text) {
  setTitle(title);
  view.innerHTML = `<div class="card"><h2 style="margin-top:0">${esc(title)}</h2><p>${esc(text)}</p>
    <a class="btn" href="#/year">${t('See this year\'s stars')}</a></div>`;
}

// ---------- router ----------
function setTitle(title) { $('#title').textContent = title; $('#back').hidden = true; }
function go(hash, replace = false) { if (replace) location.replace(hash); else location.hash = hash; }

const routes = {
  year: (arg) => renderYear(arg),
  learn: () => coming(t('Learn'), t('The course is being written: 16 lessons from the basics to reading your own home. The first six lessons will be here in January.')),
  home: () => coming(t('My home'), t('Here you will measure your home\'s facing direction and see its Flying Star chart. Coming soon.')),
  quiz: () => coming(t('Quiz'), t('Quizzes on the stars, the directions and the periods are coming with the lessons.')),
};

function router() {
  closeSheet();
  const [, name = 'year', ...rest] = (location.hash || '#/year').split('/');
  const route = routes[name] ? name : 'year';
  document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('active', a.dataset.tab === route));
  routes[route](rest.length ? decodeURIComponent(rest.join('/')) : undefined);
  view.scrollTop = 0;
}

// ---------- start ----------
document.documentElement.lang = lang;
document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
const langBtn = $('#lang-btn');
langBtn.textContent = lang.toUpperCase();
langBtn.setAttribute('aria-label', t('Language'));
langBtn.addEventListener('click', () => {
  const codes = Object.keys(LANGS);
  setLang(codes[(codes.indexOf(lang) + 1) % codes.length]);
  location.reload();
});
window.addEventListener('hashchange', router);
router();
window.__fsStarted = true;

// Feng Shui Academy – screens and router. Built like I Ching Academy's app.js (hash routes, one render function per
// screen, a bottom sheet), without a build step. Only "This year" is finished; the other tabs say what is coming.
import { t, pick, lang, LOCALE, setLang, LANGS } from './i18n.js';
import { annualChart, monthlyChart, solarYearOf, liChun, STARS, PALACES, natalChart, mountainAt, periodOfYear, periodRange, replacementEdge } from './stars.js';
import { startCompass, compassAvailable } from './compass.js';
import { yearPillar } from './ganzhi.js';
import { ANNUAL_STARS, AFFLICTIONS } from './content/year.js';
import { FORMATIONS, WARNINGS } from './content/home.js';
import { LESSONS } from './content/lessons.js';
import { SCHOOL, SOURCES, CHOICES, citeOf } from './content/sources.js';
import { renderDiagrams } from './diagrams.js';
import { WEB_BUILD, BUILD } from './build-flags.js';
import * as premium from './premium.js';
import { plugin } from './cap.js';
import { dialSvg, crossSvg, unwrap } from './luopan.js';

const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const DAY = 86400000;

// ---------- settings ----------
const SETTINGS_KEY = 'fsa.settings';
const DEFAULTS = { southUp: false, homeTop: 'facing', showYear: true };
const settings = (() => { try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }; } catch { return { ...DEFAULTS }; } })();
const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ } };

// ---------- words ----------
const DIRS = {
  N: { en: ['North', 'N'], de: ['Norden', 'N'], es: ['Norte', 'N'] }, NE: { en: ['Northeast', 'NE'], de: ['Nordosten', 'NO'], es: ['Noreste', 'NE'] },
  E: { en: ['East', 'E'], de: ['Osten', 'O'], es: ['Este', 'E'] }, SE: { en: ['Southeast', 'SE'], de: ['Südosten', 'SO'], es: ['Sureste', 'SE'] },
  S: { en: ['South', 'S'], de: ['Süden', 'S'], es: ['Sur', 'S'] }, SW: { en: ['Southwest', 'SW'], de: ['Südwesten', 'SW'], es: ['Suroeste', 'SO'] },
  W: { en: ['West', 'W'], de: ['Westen', 'W'], es: ['Oeste', 'O'] }, NW: { en: ['Northwest', 'NW'], de: ['Nordwesten', 'NW'], es: ['Noroeste', 'NO'] },
  C: { en: ['Centre', 'Centre'], de: ['Mitte', 'Mitte'], es: ['Centro', 'Centro'] },
};
const dirName = (p) => pick(DIRS[p])[0];
const dirShort = (p) => pick(DIRS[p])[1];
const ELEMENT = { wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water' };
const mountainCode = (m) => `${dirShort(m.palace)}${m.sub}`;
const dec = (n) => String(n).replace('.', lang === 'en' ? '.' : ',');
const degRange = (m) => `${dec(m.from)}°–${dec(m.to)}°`;

const fmtDate = (ms, opts = { day: 'numeric', month: 'long', year: 'numeric' }) => new Intl.DateTimeFormat(LOCALE, opts).format(new Date(ms));
const fmtDateTime = (ms) => new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(ms));

// ---------- the nine-palace grid ----------
// The grid read row by row, with `top` in the top middle: the eight outer cells go clockwise from there.
const RING = [1, 2, 5, 8, 7, 6, 3, 0];
function layoutFor(top) {
  const out = Array(9); out[4] = 'C';
  const i = PALACES.indexOf(top);
  RING.forEach((cell, k) => { out[cell] = PALACES[(i + k) % 8]; });
  return out;
}

/** stars: { C: n, N: n, … }; marks: { palace: [{ text, ok }] }; cls: { palace: 'warn' | 'good' } */
function grid(stars, marks = {}, cls = {}, id = '') {
  const layout = layoutFor(settings.southUp ? 'S' : 'N');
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
let sheetCleanup = null; // called once when the sheet closes (e.g. to stop the compass)
function openSheet(html, onClose = null) { sheetCleanup?.(); sheetCleanup = onClose; $('#sheet-body').innerHTML = html; sheet.hidden = false; }
function closeSheet() { sheet.hidden = true; const f = sheetCleanup; sheetCleanup = null; f?.(); }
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


// ---------- My home ----------
const HOMES_KEY = 'fsa.homes';
const loadHomes = () => { try { return JSON.parse(localStorage.getItem(HOMES_KEY) || '[]'); } catch { return []; } };
const saveHomes = (list) => { try { localStorage.setItem(HOMES_KEY, JSON.stringify(list)); } catch { /* ignore */ } };
const isPeriodStart = (y) => ((y - 1864) % 20 + 20) % 20 === 0;
const fmtDeg = (d) => `${(Math.round(d * 10) / 10).toLocaleString(LOCALE)}°`;

/** The solar year a building counts from: in a period's first year, completion before Li Chun belongs to the last period. */
const buildYear = (h) => (isPeriodStart(h.year) && h.afterLiChun === false ? h.year - 1 : h.year);
function chartOf(h) {
  return natalChart({ period: periodOfYear(buildYear(h)), facing: h.facing, replacement: h.replacement || 'auto' });
}
const mountainLabel = (m) => `${mountainCode(m)} · ${m.name} ${m.zh}`;

/** Grid of a natal chart: mountain star top left, water star top right, period star large, optional annual star. */
function chartGrid(c, annual = null) {
  const top = settings.homeTop === 'facing' ? c.facing.palace : settings.homeTop;
  return `<div class="grid9 chart9" id="hgrid">${layoutFor(top).map((p) => {
    const x = c.palaces[p];
    const role = p === c.facing.palace ? t('Facing') : p === c.sitting.palace ? t('Sitting') : '';
    return `<button class="cell${p === 'C' ? ' centre' : ''}${p === c.facing.palace ? ' facing' : ''}" data-p="${p}" type="button"
      aria-label="${esc(t('{d}: mountain {m}, water {w}, period {b}', { d: dirName(p), m: x.mountain, w: x.water, b: x.base }))}">
      <span class="dir">${esc(dirShort(p))}${role ? ` · ${esc(role)}` : ''}</span>
      <span class="mw"><span class="ms">${x.mountain}</span><span class="ws">${x.water}</span></span>
      <span class="bs">${x.base}</span>
      ${annual ? `<span class="ys" title="${esc(t('Annual star'))}"><i class="dot s${annual[p]}"></i>${annual[p]}</span>` : ''}
    </button>`;
  }).join('')}</div>`;
}

function homeTopSwitch() {
  const o = settings.homeTop;
  return `<div class="seg" id="htop" role="group" aria-label="${esc(t('Orientation'))}">
    <button type="button" data-o="facing" class="${o === 'facing' ? 'on' : ''}">${t('Facing at the top')}</button>
    <button type="button" data-o="N" class="${o === 'N' ? 'on' : ''}">${t('North')}</button>
    <button type="button" data-o="S" class="${o === 'S' ? 'on' : ''}">${t('South')}</button></div>`;
}

function renderHomeIntro() {
  setTitle(t('My home'));
  view.innerHTML = `
    <div class="card hero"><div class="zh-year">宅</div>
      <div style="font-size:20px;font-weight:600">${t('The Flying Star chart of your home')}</div>
      <p class="small">${t('Two things are needed: the direction your home faces, and when it was built. The app does the rest.')}</p></div>
    <div class="card"><ol class="how-to">
      <li><b>${t('The facing direction')}</b><br><span class="small muted">${t('Usually the side with the front door and the street. Measure it with a compass or the phone, standing outside, looking away from the building.')}</span></li>
      <li><b>${t('When it was built')}</b><br><span class="small muted">${t('The year the building was finished. It decides the period of the home.')}</span></li>
    </ol><a class="btn block" href="#/home/new">${t('Add your home')}</a></div>
    <p class="note">${t('Everything stays on this device. Nothing is sent anywhere.')}</p>`;
}

function renderHomeForm(id, facing = null) {
  const homes = loadHomes();
  const h = homes.find((x) => x.id === id) || { name: '', facing, year: null, afterLiChun: null, replacement: 'auto' };
  setTitle(id ? t('Edit home') : t('Add your home'), true);
  const thisYear = new Date().getFullYear();
  view.innerHTML = `
    <form class="card" id="hform" novalidate>
      <label for="hname">${t('Name')}</label>
      <input id="hname" maxlength="40" placeholder="${esc(t('My home'))}" value="${esc(h.name || '')}">

      <label for="hfacing">${t('Facing direction (degrees, magnetic compass)')}</label>
      <div class="row"><input id="hfacing" type="number" inputmode="decimal" min="0" max="360" step="0.5" value="${h.facing ?? ''}" placeholder="0–360">
        <button class="btn secondary" type="button" id="hcompass" style="flex:0 0 auto">${t('Use the phone')}</button></div>
      <div class="help" id="hfacing-info">${t('Stand outside, a few steps from the front door, with your back to the building, and read the direction you are looking.')}</div>

      <label for="hyear">${t('Year the building was finished')}</label>
      <input id="hyear" type="number" inputmode="numeric" min="1700" max="${thisYear}" value="${h.year ?? ''}" placeholder="${t('e.g. 1998')}">
      <div class="help" id="hyear-info">${t('Not sure? Use the year you know best (the land registry or the seller often knows). Some schools count a major renovation (new roof, the inside rebuilt) as a new start; this app uses the year the building was finished.')}</div>
      <div id="hlc" hidden>
        <label>${t('Finished before or after Li Chun (about 4 February)?')}</label>
        <div class="seg" id="hlc-seg"><button type="button" data-v="before">${t('Before')}</button><button type="button" data-v="after">${t('After')}</button></div>
      </div>

      <details style="margin-top:14px"><summary class="small">${t('Advanced')}</summary>
        <label>${t('Replacement stars (替卦)')}</label>
        <div class="seg" id="hrep"><button type="button" data-v="auto">${t('When the facing is off centre')}</button><button type="button" data-v="never">${t('Never')}</button></div>
        <div class="help">${t('Schools differ here. With the first setting the app uses replacement stars when the facing is within 3° of an edge of its mountain where the table uses them.')}</div>
      </details>
      <p class="error" id="herr" hidden></p>
      <button class="btn block" type="submit" style="margin-top:16px">${t('Show the chart')}</button>
      ${id ? `<button class="btn secondary block" type="button" id="hdel" style="margin-top:10px">${t('Delete this home')}</button>` : ''}
    </form>`;

  let afterLiChun = h.afterLiChun, replacement = h.replacement || 'auto';
  const setSeg = (sel, v) => view.querySelectorAll(`${sel} [data-v]`).forEach((b) => b.classList.toggle('on', b.dataset.v === v));
  setSeg('#hrep', replacement);
  if (afterLiChun !== null) setSeg('#hlc-seg', afterLiChun ? 'after' : 'before');
  const facingIn = $('#hfacing'), yearIn = $('#hyear');
  const facingInfo = () => {
    const d = parseFloat(String(facingIn.value).replace(',', '.'));
    if (!(d >= 0 && d <= 360)) return;
    const f = mountainAt(d), s = mountainAt(d + 180);
    $('#hfacing-info').textContent = t('Facing {f} ({d}), sitting {s}', { f: `${dirName(f.mountain.palace)} ${mountainLabel(f.mountain)}`, d: fmtDeg(f.degrees), s: `${dirName(s.mountain.palace)} ${mountainLabel(s.mountain)}` });
  };
  const yearInfo = () => {
    const y = Number(yearIn.value);
    $('#hlc').hidden = !(y >= 1700 && isPeriodStart(y));
    if (y >= 1700 && y <= thisYear) {
      const r = periodRange(y);
      $('#hyear-info').textContent = t('Period {p} ({a}–{b})', { p: r.period, a: r.first, b: r.last });
    }
  };
  facingIn.addEventListener('input', facingInfo); yearIn.addEventListener('input', yearInfo);
  facingInfo(); yearInfo();
  $('#hlc-seg').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; afterLiChun = b.dataset.v === 'after'; setSeg('#hlc-seg', b.dataset.v); });
  $('#hrep').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; replacement = b.dataset.v; setSeg('#hrep', replacement); });
  $('#hcompass').addEventListener('click', () => compassSheet((deg) => { facingIn.value = Math.round(deg * 2) / 2; facingInfo(); }));
  $('#hdel')?.addEventListener('click', () => {
    if (!confirm(t('Delete this home?'))) return;
    saveHomes(loadHomes().filter((x) => x.id !== id)); go('#/home');
  });
  $('#hform').addEventListener('submit', (e) => {
    e.preventDefault();
    const facing = parseFloat(String(facingIn.value).replace(',', '.')), year = Number(yearIn.value);
    const err = !(facing >= 0 && facing <= 360) ? t('Please enter the facing direction in degrees (0–360).')
      : !(Number.isInteger(year) && year >= 1700 && year <= thisYear) ? t('Please enter the year the building was finished.')
        : isPeriodStart(year) && afterLiChun === null ? t('Please say whether it was finished before or after Li Chun.') : '';
    if (err) { $('#herr').textContent = err; $('#herr').hidden = false; return; }
    const rec = { id: id || `h${Date.now().toString(36)}`, name: $('#hname').value.trim(), facing: facing % 360, year,
      afterLiChun: isPeriodStart(year) ? afterLiChun : null, replacement, created: h.created || Date.now() };
    const list = loadHomes().filter((x) => x.id !== rec.id);
    list.unshift(rec); saveHomes(list);
    go(`#/home/${rec.id}`, true);
  });
}

function compassSheet(onUse) {
  if (!compassAvailable()) {
    openSheet(`<h3 style="margin-top:0">${t('Compass')}</h3><p>${t('This device has no compass the app can read. Use a real compass and enter the degrees.')}</p>`);
    return;
  }
  openSheet(`<h3 style="margin-top:0">${t('Compass')}</h3>
    <p class="small">${t('Hold the phone flat, with its top edge pointing straight out from the front of the building. Keep away from cars, railings and other metal.')}</p>
    <div class="center"><div class="score-big" id="cdeg" style="font-size:44px;font-weight:700;color:var(--accent)">–</div><div class="small muted" id="cinfo">${t('Waiting for the compass…')}</div></div>
    <button class="btn block" id="cuse" type="button" disabled style="margin-top:14px">${t('Use this reading')}</button>
    <p class="help">${t('Phone compasses can be off by several degrees. Measure three times at different spots and compare with a real compass if you can.')}</p>`,
  () => { closed = true; stop?.(); });
  let last = null, stop = null, closed = false;
  startCompass((r) => {
    last = r;
    $('#cdeg').textContent = fmtDeg(r.mean);
    const m = mountainAt(r.mean).mountain;
    $('#cinfo').textContent = r.spread > 5 ? t('Unsteady reading – move away from metal and hold still') : `${dirName(m.palace)} ${mountainLabel(m)}`;
    $('#cuse').disabled = r.samples < 5 || r.spread > 5;
  }).then((s) => { stop = s; if (closed) s(); }).catch((e) => {
    $('#cinfo').textContent = e.message === 'denied' ? t('The compass was not allowed. Enter the degrees by hand instead.') : t('This device has no compass the app can read. Use a real compass and enter the degrees.');
  });
  $('#cuse').addEventListener('click', () => { if (last) onUse(last.mean); closeSheet(); });
}

function chartPalaceSheet(c, p, annual) {
  const x = c.palaces[p];
  const role = p === c.facing.palace ? t('the facing palace') : p === c.sitting.palace ? t('the sitting palace') : '';
  return `<h3 style="margin-top:0">${esc(dirName(p))}${role ? ` · ${esc(role)}` : ''}</h3>
    <table><tr><th>${t('Mountain star')}</th><td>${x.mountain} · ${esc(t(STARS[x.mountain].colour))} <span class="zh muted">${STARS[x.mountain].zh}</span></td></tr>
    <tr><th>${t('Water star')}</th><td>${x.water} · ${esc(t(STARS[x.water].colour))} <span class="zh muted">${STARS[x.water].zh}</span></td></tr>
    <tr><th>${t('Period star')}</th><td>${x.base}</td></tr>
    ${annual ? `<tr><th>${t('Annual star')}</th><td>${annual[p]}</td></tr>` : ''}</table>
    <p class="small muted">${t('The mountain star is read for people: health and relationships. The water star is read for activity and money. What each pair means is explained in the lessons.')}</p>`;
}

function renderHome(id) {
  const homes = loadHomes();
  const h = homes.find((x) => x.id === id);
  if (!h) { go('#/home', true); return; }
  const c = chartOf(h);
  const r = periodRange(buildYear(h));
  const year = solarYearOf(Date.now());
  const annual = settings.showYear ? annualChart(year).stars : null;
  setTitle(h.name || t('My home'), homes.length > 1);
  const warnings = [...c.warnings, ...(c.replaced && c.replacementDiffers ? ['replaced'] : [])];
  view.innerHTML = `
    <div class="card hero">
      <div style="font-size:22px;font-weight:600">${esc(h.name || t('My home'))}</div>
      <p class="small">${t('Facing {f} ({d}) · sitting {s}', { f: `${dirName(c.facing.palace)} ${mountainLabel(c.facing)}`, d: fmtDeg(c.degrees), s: mountainLabel(c.sitting) })}</p>
      <p class="small">${t('Built {y} · Period {p} ({a}–{b})', { y: h.year, p: c.period, a: r.first, b: r.last })}${c.replaced ? ` · ${t('replacement stars')}` : ''}</p>
    </div>
    ${warnings.map((w) => `<p class="tip" style="margin:0 0 14px">${esc(pick(WARNINGS[w]))}</p>`).join('')}
    <div class="card">
      <h3 style="margin-top:0">${t('The chart of your home')}</h3>
      ${homeTopSwitch()}
      ${chartGrid(c, annual)}
      <div class="legend small muted"><span><b class="ms">4</b> ${t('mountain star')}</span><span><b class="ws">3</b> ${t('water star')}</span><span><b>8</b> ${t('period star')}</span>${annual ? `<span><i class="dot s9"></i> ${t('annual star {y}', { y: year })}</span>` : ''}</div>
      <label class="small" style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" id="hyearstars" style="width:auto;min-height:0" ${settings.showYear ? 'checked' : ''}> ${t('Show this year\'s stars')}</label>
    </div>
    <div class="card">
      <h3 style="margin-top:0">${t('What stands out')}</h3>
      ${c.formations.map((f) => { const x = pick(FORMATIONS[f]); return `<div class="star-row"><div><div class="t">${esc(x.title)}</div><p class="small">${esc(x.text)}</p></div></div>`; }).join('')}
      <p class="small muted">${t('The full reading, palace by palace, comes with the lessons.')}</p>
    </div>
    <div class="row"><a class="btn secondary" href="#/home/edit/${h.id}">${t('Edit')}</a></div>
    <p class="note">${t('Directions are measured with a magnetic compass from the centre of your home. This is traditional knowledge for learning and reflection, not a guarantee and not a replacement for professional advice.')}</p>`;

  $('#htop').addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (!b) return; settings.homeTop = b.dataset.o; saveSettings(); renderHome(id); });
  $('#hyearstars').addEventListener('change', (e) => { settings.showYear = e.target.checked; saveSettings(); renderHome(id); });
  $('#hgrid').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) openSheet(chartPalaceSheet(c, b.dataset.p, annual)); });
}

function routeHome(arg) {
  const [a, b] = String(arg || '').split('/');
  if (a === 'new') return renderHomeForm(null, Number(b) >= 0 && Number(b) < 360 ? Number(b) : null);
  if (a === 'edit') return renderHomeForm(b);
  if (a) return renderHome(a);
  const homes = loadHomes();
  if (homes.length) return renderHome(homes[0].id);
  return renderHomeIntro();
}


// ---------- Compass ----------
// A luopan-style dial: with a phone compass it turns live; without one (or on hold) it can be turned by hand.
let viewCleanup = null; // called by the router when the screen changes (stops the compass)
const COMPASS_KEY = 'fsa.compass';
function renderCompass() {
  setTitle(t('Compass'));
  let deg = (() => { const v = Number(localStorage.getItem(COMPASS_KEY)); return v >= 0 && v < 360 ? v : 180; })();
  let shown = deg, live = false, held = false, stop = null, lastSpread = null, gotReading = false, waitTimer = null;
  view.innerHTML = `
    <div class="lp-wrap" id="lp">
      <svg viewBox="0 0 400 400" class="lp-svg" role="img" aria-label="${esc(t('Compass dial'))}">
        <g id="lp-dial" style="transform: rotate(${-deg}deg)">${dialSvg(dirShort)}</g>${crossSvg()}
      </svg>
    </div>
    <div class="card lp-read" aria-live="polite">
      <div class="lp-deg" id="lp-deg">–</div>
      <div id="lp-facing"></div>
      <div class="small muted" id="lp-sitting"></div>
      <div id="lp-warn"></div>
      <div class="small muted" id="lp-status"></div>
    </div>
    <div class="row lp-btns">
      <button class="btn" type="button" id="lp-start">${t('Start the compass')}</button>
      <button class="btn secondary" type="button" id="lp-hold" hidden>${t('Hold')}</button>
    </div>
    <div class="row lp-fine">
      <button class="btn secondary" type="button" data-step="-1" aria-label="−1°">−1°</button>
      <input id="lp-in" type="number" inputmode="decimal" min="0" max="359.5" step="0.5" aria-label="${esc(t('Direction in degrees'))}">
      <button class="btn secondary" type="button" data-step="1" aria-label="+1°">+1°</button>
    </div>
    <button class="btn block" type="button" id="lp-use" style="margin-top:12px">${t('Use as the facing of a new home')}</button>
    <div class="card" style="margin-top:16px">
      <h3 style="margin-top:0">${t('How to measure')}</h3>
      <p>${t('Stand outside, a few steps from the front door, with your back to the building. Hold the phone flat at waist height, its top edge pointing straight out, away from the building: the red line at the top then shows the facing, the bottom end the sitting.')}</p>
      <p>${t('Keep away from cars, railings, steel doors and other metal. Measure three times at different spots; if the readings differ by more than a few degrees, trust a real compass.')}</p>
      <p class="small muted">${t('Feng shui uses the magnetic compass, so the reading is not corrected to true north. No compass on this device? Turn the dial with your finger or type the degrees.')}</p>
    </div>`;
  const dial = $('#lp-dial'), input = $('#lp-in');
  const status = (s) => { $('#lp-status').textContent = s; };
  const show = (d, fromInput = false) => {
    deg = ((d % 360) + 360) % 360;
    shown = unwrap(shown, deg);
    dial.style.transform = `rotate(${-shown}deg)`;
    const f = mountainAt(deg), s = mountainAt(deg + 180), m = f.mountain;
    $('#lp-deg').textContent = fmtDeg(f.degrees);
    $('#lp-facing').innerHTML = `<b>${esc(dirName(m.palace))} ${m.sub}</b> · ${m.name} ${m.zh} <span class="small muted">(${esc(degRange(m))})</span>`;
    $('#lp-sitting').textContent = t('Facing {f} – sitting {s}', { f: mountainCode(m), s: `${mountainCode(s.mountain)} · ${s.mountain.name} ${s.mountain.zh}` });
    const off = Math.abs(f.offset);
    const warn = f.toPalaceEdge < 1.5 ? t('On the line between two palaces (大空亡)') : f.toMountainEdge < 1.5 ? t('On the line between two mountains (小空亡)')
      : off > 4.5 && replacementEdge(f) ? t('{d} from the centre of the mountain: the app uses replacement stars here (替卦).', { d: fmtDeg(off) }) : '';
    $('#lp-warn').innerHTML = warn ? `<p class="tip" style="margin:8px 0 0">${esc(warn)}</p>` : '';
    view.querySelectorAll('.lp-m').forEach((p) => p.classList.toggle('on', Number(p.dataset.m) === m.index));
    view.querySelectorAll('.lp-p').forEach((p) => p.classList.toggle('on', p.dataset.p === m.palace));
    if (!fromInput) input.value = Math.round(deg * 2) / 2;
    try { localStorage.setItem(COMPASS_KEY, String(Math.round(deg * 10) / 10)); } catch { /* ignore */ }
  };
  const manual = (d, fromInput = false) => { if (live && !held) setHeld(true); show(d, fromInput); };
  const setHeld = (h) => {
    held = h;
    $('#lp-hold').textContent = held ? t('Follow the compass') : t('Hold');
    if (held) status(t('Held. Turn the dial by hand to fine-tune, or follow the compass again.'));
  };
  show(deg);

  $('#lp-start').addEventListener('click', async () => {
    try {
      stop = await startCompass((r) => {
        gotReading = true; lastSpread = r.spread;
        if (held) return;
        show(r.mean);
        status(r.spread > 5 ? t('Unsteady reading – move away from metal and hold still') : t('Steady reading (±{s})', { s: fmtDeg(r.spread) }));
      });
      live = true;
      if (!view.contains($('#lp-start'))) { stop(); return; } // the screen changed while asking for permission
      $('#lp-start').hidden = true; $('#lp-hold').hidden = false;
      status(t('Waiting for the compass…'));
      waitTimer = setTimeout(() => { if (!gotReading) status(t('No compass readings on this device. Turn the dial by hand or type the degrees.')); }, 3000);
    } catch (e) {
      status(e.message === 'denied' ? t('The compass was not allowed. Turn the dial by hand or type the degrees.') : t('No compass readings on this device. Turn the dial by hand or type the degrees.'));
    }
  });
  $('#lp-hold').addEventListener('click', () => { setHeld(!held); if (!held) status(lastSpread === null ? t('Waiting for the compass…') : ''); });
  view.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => manual(deg + Number(b.dataset.step))));
  input.addEventListener('input', () => { const v = parseFloat(String(input.value).replace(',', '.')); if (v >= 0 && v <= 360) manual(v, true); });
  $('#lp-use').addEventListener('click', () => go(`#/home/new/${Math.round(deg * 2) / 2}`));

  // turning the dial by hand: the dial follows the finger around the centre
  const svg = view.querySelector('.lp-svg');
  let drag = null;
  const angleOf = (e) => { const r = svg.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  svg.addEventListener('pointerdown', (e) => { drag = { a: angleOf(e), d: deg }; svg.setPointerCapture(e.pointerId); svg.classList.add('dragging'); });
  svg.addEventListener('pointermove', (e) => { if (!drag) return; manual(drag.d - (angleOf(e) - drag.a)); });
  const end = () => { drag = null; svg.classList.remove('dragging'); };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);

  viewCleanup = () => { clearTimeout(waitTimer); stop?.(); };
}

// ---------- Learn ----------
const PROGRESS_KEY = 'fsa.progress';
const progress = (() => { try { return { done: {}, ...JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') }; } catch { return { done: {} }; } })();
const saveProgress = () => { try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch { /* ignore */ } };
const TOTAL_LESSONS = LESSONS.length;
// Lessons 7–16 are part of the one-time Premium purchase in the phone apps (PLAN.md §3, premium.js). The web version
// shows them as a preview and points to the apps.
const lessonOpen = (l) => premium.lessonOpen(l);
const fullSub = () => (WEB_BUILD ? t('Lessons 7–16 · in the app') : premium.isPremium() ? t('Lessons 7–16') : t('Lessons 7–16 · Premium ✦'));

function renderLearn() {
  setTitle(t('Learn'));
  const done = LESSONS.filter((l) => progress.done[l.id]).length;
  const next = LESSONS.find((l) => !progress.done[l.id] && lessonOpen(l));
  view.innerHTML = `
    <div class="card hero"><div class="zh-year">風水</div>
      <div style="font-size:20px;font-weight:600">${t('Flying Stars, step by step')}</div>
      <p class="small">${t('{d} of {n} lessons done', { d: done, n: TOTAL_LESSONS })}</p>
      <div class="progress"><i style="width:${Math.round(done / TOTAL_LESSONS * 100)}%"></i></div></div>
    ${WEB_BUILD || premium.isPremium() ? '' : `<a class="card premium-banner" href="#/premium"><span class="pb-icon">✦</span><span><b>${t('Premium')}</b> · ${t('unlock the full course, lessons 7–16')}</span><span class="pb-go">›</span></a>`}
    ${[[t('Foundations'), t('Lessons 1–6'), LESSONS.filter((l) => !l.premium)], [t('The full course'), fullSub(), LESSONS.filter((l) => l.premium)]].map(([h, sub, list]) => `
    <div class="lvl-head"><h3>${h}</h3><span class="small muted">${sub}</span></div>
    <div class="list">${list.map((l) => { const x = pick(l); return `
      <a class="card lesson-item${progress.done[l.id] ? ' done' : ''}${next === l ? ' here' : ''}${lessonOpen(l) ? '' : ' locked'}" href="#/lesson/${l.id}">
        <span class="badge">${l.zh}</span><span><span class="lvl">${t('Lesson {n}', { n: l.n })}${progress.done[l.id] ? ' · ✓' : ''}</span><span class="t" style="display:block">${esc(x.title)}</span><span class="s">${esc(x.summary)}</span></span></a>`; }).join('')}</div>`).join('')}
    <a class="card lesson-item" href="#/sources" style="margin-top:16px"><span class="badge">源</span><span><span class="t" style="display:block">${esc(pick(SCHOOL).title)}</span><span class="s">${t('Which school the app follows, its sources, and where lineages differ')}</span></span></a>`;
}

function renderSources() {
  const x = pick(SCHOOL);
  setTitle(x.title, true);
  view.innerHTML = `
    <div class="card lesson-body"><p>${esc(x.lead)}</p><p>${esc(x.method)}</p></div>
    <h3>${esc(x.sourcesH)}</h3>
    <div class="list">${SOURCES.map((s) => `<div class="card"><b>${esc(citeOf(s, lang))}</b><p class="small" style="margin-bottom:0">${esc(pick(s))}</p></div>`).join('')}</div>
    <h3>${esc(x.choicesH)}</h3>
    <div class="list">${CHOICES.map((c) => { const y = pick(c); return `<div class="card"><h4 style="margin-top:0">${esc(y.point)}</h4>
      <p><b>${esc(x.choiceUse)}:</b> ${esc(y.use)}</p><p class="small muted" style="margin-bottom:0"><b>${esc(x.choiceOther)}:</b> ${esc(y.other)}</p></div>`; }).join('')}</div>
    <p class="small muted">${esc(x.closing)}</p>`;
}

const diagramCtx = () => ({ t, lang, dirName, dirShort, fmtDeg, layout: () => layoutFor(settings.southUp ? 'S' : 'N'), layoutFor });

function renderLesson(id) {
  const i = LESSONS.findIndex((l) => l.id === id);
  if (i < 0) { go('#/learn', true); return; }
  const l = LESSONS[i], x = pick(l), next = LESSONS[i + 1];
  setTitle(t('Lesson {n}', { n: l.n }), true);
  if (!lessonOpen(l)) {
    view.innerHTML = `<div class="lesson-body"><div class="lvl">${t('Lesson {n}', { n: l.n })} · <span class="zh">${l.zh}</span></div><h2>${esc(x.title)}</h2>
      <p>${esc(x.summary)}.</p>${x.body.split('</p>')[0]}</p></div>
      ${WEB_BUILD ? `<div class="card hero"><p style="margin-top:0"><b>${t('Lessons 7–16 are part of the full course in the iPhone and Android app (spring 2027).')}</b></p>
      <p class="small" style="margin-bottom:0">${t('A one-time purchase, no subscription. Everything you have done here stays on your device.')}</p></div>`
      : `<div class="card paywall"><div class="pw-icon">✦</div><p><b>${t('Lessons 7–16 are part of the full course (Premium).')}</b></p>
      <p class="small">${t('A one-time purchase, no subscription.')}</p>
      <a class="btn block" href="#/premium">✦ ${t('See Premium')}</a></div>`}
      <div class="row"><a class="btn secondary" href="#/learn">‹ ${t('All lessons')}</a></div>`;
    return;
  }
  view.innerHTML = `
    <div class="lesson-body">
      <div class="lvl">${t('Lesson {n}', { n: l.n })} · <span class="zh">${l.zh}</span></div>
      <h2>${esc(x.title)}</h2>
      ${x.body}
    </div>
    <div class="card" id="lquiz"><h3 style="margin-top:0">${t('Check what you learned')}</h3>
      ${x.quiz.map((q, qi) => `<div class="lq" data-q="${qi}"><p class="t">${qi + 1}. ${esc(q.q)}</p>
        <div class="q-opts">${q.opts.map((o, oi) => `<button class="q-opt" type="button" data-o="${oi}">${esc(o)}</button>`).join('')}</div>
        <p class="q-explain small" hidden></p></div>`).join('')}
      <p class="done-note" id="ldone" ${progress.done[l.id] ? '' : 'hidden'}>${t('Lesson done.')}</p>
    </div>
    <div class="row">${next ? `<a class="btn" href="#/lesson/${next.id}">${t('Next lesson')} ›</a>` : `<a class="btn" href="#/home">${t('Try it on your home')} ›</a>`}</div>`;
  renderDiagrams(view, diagramCtx());
  const answers = {};
  $('#lquiz').addEventListener('click', (e) => {
    const b = e.target.closest('[data-o]'); if (!b) return;
    const box = b.closest('[data-q]'), qi = Number(box.dataset.q);
    if (qi in answers) return;
    const q = x.quiz[qi], oi = Number(b.dataset.o);
    answers[qi] = oi === q.a;
    box.querySelectorAll('[data-o]').forEach((o) => { o.disabled = true; if (Number(o.dataset.o) === q.a) o.classList.add('right'); });
    if (oi !== q.a) b.classList.add('wrong');
    const ex = box.querySelector('.q-explain'); ex.textContent = (oi === q.a ? '✓ ' : '✗ ') + q.ex; ex.hidden = false;
    if (Object.keys(answers).length === x.quiz.length) {
      const right = Object.values(answers).filter(Boolean).length;
      const passed = right >= x.quiz.length - 1;
      if (passed) { progress.done[l.id] = true; saveProgress(); }
      const d = $('#ldone');
      d.textContent = passed ? t('{r} of {n} right – lesson done.', { r: right, n: x.quiz.length }) : t('{r} of {n} right. Read the lesson once more and try again later.', { r: right, n: x.quiz.length });
      d.hidden = false;
    }
  });
}

// ---------- Quiz: practice with the questions of the lessons ----------
let quizScore = { right: 0, total: 0 };
function renderQuiz() {
  setTitle(t('Quiz'));
  const all = LESSONS.filter(lessonOpen).flatMap((l) => pick(l).quiz.map((q) => ({ ...q, lesson: l })));
  const q = all[Math.floor(Math.random() * all.length)];
  view.innerHTML = `
    <div class="q-head"><span>${premium.isPremium() ? t('Practice: questions from all lessons') : t('Practice: questions from lessons 1–6')}</span><span>${quizScore.right} / ${quizScore.total}</span></div>
    <div class="card" id="pq" style="margin-top:10px"><p class="lvl">${t('Lesson {n}', { n: q.lesson.n })}</p><p class="t">${esc(q.q)}</p>
      <div class="q-opts">${q.opts.map((o, oi) => `<button class="q-opt" type="button" data-o="${oi}">${esc(o)}</button>`).join('')}</div>
      <p class="q-explain small" hidden></p></div>
    <button class="btn block" type="button" id="pnext" hidden>${t('Next question')}</button>
    ${WEB_BUILD ? `<p class="small muted center">${t('The quizzes of lessons 7–16 come with the full course in the app.')}</p>` : premium.isPremium() ? '' : `<p class="small muted center">${t('The quizzes of lessons 7–16 come with Premium.')} <a href="#/premium">${t('See Premium')}</a></p>`}`;
  $('#pq').addEventListener('click', (e) => {
    const b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
    const oi = Number(b.dataset.o);
    view.querySelectorAll('[data-o]').forEach((o) => { o.disabled = true; if (Number(o.dataset.o) === q.a) o.classList.add('right'); });
    if (oi !== q.a) b.classList.add('wrong');
    quizScore = { right: quizScore.right + (oi === q.a ? 1 : 0), total: quizScore.total + 1 };
    const ex = view.querySelector('.q-explain'); ex.textContent = (oi === q.a ? '✓ ' : '✗ ') + q.ex; ex.hidden = false;
    $('#pnext').hidden = false;
  });
  $('#pnext').addEventListener('click', renderQuiz);
}

// ---------- Premium ----------
function renderPremium() {
  setTitle(t('Premium'), true);
  if (WEB_BUILD) {
    view.innerHTML = `<div class="card hero"><div class="zh-year">✦</div><h2 style="margin:8px 0 4px">${t('Feng Shui Academy Premium')}</h2>
      <p>${t('Lessons 7–16 are part of the full course in the iPhone and Android app (spring 2027).')}</p></div>`;
    return;
  }
  const has = premium.isPremium();
  view.innerHTML = `<div class="card hero"><div class="zh-year">✦</div><h2 style="margin:8px 0 4px">${t('Feng Shui Academy Premium')}</h2>
      <p>${has ? t('Premium is active. Thank you for supporting the app!') : t('One purchase. The full course unlocked. Yours for good.')}</p></div>
    <div class="card"><ul class="benefits">
      <li><b>${t('The full course: lessons 7–16')}</b><span>${t('Eight Mansions and your Kua number, the periods, the nine stars, building a chart step by step, replacement stars, combinations, formations, annual and monthly stars, remedies, and how a reading is done')}</span></li>
      <li><b>${t('All quizzes')}</b><span>${t('The questions of all 16 lessons, also in the practice quiz')}</span></li>
      <li><b>${t('No ads, no subscription')}</b><span>${t('A one-time purchase; your data stays on your device')}</span></li></ul>
      ${has ? `<a class="btn block" href="#/learn">${t('Continue learning')}</a>` : `<button class="btn block" type="button" id="buy">${t('Unlock for {price}', { price: premium.getPrice() })}</button>`}
      <button class="btn secondary block" type="button" id="restore" style="margin-top:10px">${t('Restore purchase')}</button>
      <p class="small muted" style="margin-bottom:0">${t('One-time payment through your {store} account. No subscription, nothing renews.', { store: t(premium.storeName) })}</p>
      ${premium.isTestBuild ? `<p class="tip small" style="margin-bottom:0">${t('Test build {b}: Premium is unlocked for testing. Store versions use the real purchase.', { b: BUILD })}</p>` : ''}</div>`;
  const b = $('#buy');
  if (b) b.addEventListener('click', async () => {
    b.disabled = true;
    const r = await premium.buy();
    b.disabled = false;
    if (r === 'purchased') { alert(t('Thank you! Premium is now unlocked.')); router(); }
    else if (r === 'pending') alert(t('Your purchase is pending. Premium unlocks as soon as the payment is confirmed.'));
    else if (r.startsWith('error:')) alert(t('The purchase could not be completed. Please try again later.'));
  });
  $('#restore').addEventListener('click', async () => {
    const ok = await premium.restore();
    alert(ok ? t('Premium restored.') : t('No earlier purchase found for this store account.'));
    router();
  });
}

// ---------- router ----------
function setTitle(title, back = false) { $('#title').textContent = title; $('#back').hidden = !back; }
$('#back').addEventListener('click', () => { if (history.length > 1) history.back(); else go('#/year'); });
function go(hash, replace = false) { if (replace) location.replace(hash); else location.hash = hash; }

const routes = {
  year: (arg) => renderYear(arg),
  learn: () => renderLearn(),
  lesson: (id) => renderLesson(id),
  home: (arg) => routeHome(arg),
  compass: () => renderCompass(),
  sources: () => renderSources(),
  quiz: () => renderQuiz(),
  premium: () => renderPremium(),
};

function router() {
  closeSheet();
  const cleanup = viewCleanup; viewCleanup = null; cleanup?.();
  const [, name = 'year', ...rest] = (location.hash || '#/year').split('/');
  const route = routes[name] ? name : 'year';
  const tab = { lesson: 'learn', sources: 'learn', premium: 'learn' }[route] || route;
  document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
  routes[route](rest.length ? decodeURIComponent(rest.join('/')) : undefined);
  if (WEB_BUILD) view.insertAdjacentHTML('beforeend', `<p class="web-foot small muted"><a href="../">fengshuiacademy.app</a> · <a href="../impressum.html">${t('Legal notice (Impressum)')}</a> · <a href="../${lang === 'de' ? 'datenschutz' : 'privacy'}.html">${t('Privacy')}</a></p>`);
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
premium.onChange(() => router());
premium.init();

// Android hardware back button (Capacitor): close the sheet, go back, or leave the app on a main screen.
const CapApp = plugin('App');
if (CapApp) {
  Promise.resolve().then(() => CapApp.addListener('backButton', ({ canGoBack }) => {
    if (!sheet.hidden) closeSheet();
    else if (canGoBack && !['', '#', '#/', '#/year'].includes(location.hash)) history.back();
    else CapApp.exitApp();
  })).catch(() => {});
}
if (WEB_BUILD && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache is optional */ });

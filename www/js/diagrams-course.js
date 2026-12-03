// Interactive pictures for lessons 7–16 (see diagrams.js for how they are placed). Everything is computed with the
// app's own engine, so a picture always shows what the app's charts show.
//   kua        your Kua number and your eight directions (lesson 7)
//   periods    the three cycles and nine periods (8)
//   stars9     the nine stars, tap for their meaning in Period 9 (9)
//   builder    building a chart step by step; data-steps="1" stops after the period chart (10, 11)
//   combos     a mountain and a water star together (12)
//   special    example charts for the special formations (13)
//   yearstars  the annual stars of any year (14)
//   remedy     a difficult star before and after an element remedy (15)
//   sample     the sample house with this year's stars, tap a palace for its reading (16)
import { fly, FLIGHT_PATH, LO_SHU_PALACE, MOUNTAINS, MOUNTAIN_BY_CODE, STARS, natalChart, annualChart, periodRange, solarYearOf } from './stars.js';
import { kuaNumber, mansions, MANSIONS } from './mansions.js';
import { STAR_MEANINGS, TIMELINESS_P9, TIMELINESS, comboOf, relation, REMEDIES, weakenerOf } from './content/stars9.js';
import { FORMATIONS } from './content/home.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const EL = { water: 'Water', wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal' };
const pk = (ctx, o) => o[ctx.lang] || o.en;
/** The sample house of the course: facing South 2 (Wu 午), built in Period 8 (2004–2023). */
export const SAMPLE = { period: 8, facing: 'S2' };
const sampleChart = () => natalChart({ period: SAMPLE.period, facing: MOUNTAIN_BY_CODE[SAMPLE.facing].centre });

function grid(ctx, top, cell, cls = '') {
  return `<div class="grid9 ${cls}">${ctx.layoutFor(top).map((p) => `<div class="cell${p === 'C' ? ' centre' : ''}" data-p="${p}">${cell(p)}</div>`).join('')}</div>`;
}
const chartCell = (ctx, c, p, show = { base: true, mountain: true, water: true }) => {
  const x = c.palaces[p];
  return `<span class="dir">${esc(ctx.dirShort(p))}</span><span class="mw"><span class="ms">${show.mountain ? x.mountain : '·'}</span><span class="ws">${show.water ? x.water : '·'}</span></span><span class="bs">${show.base ? x.base : '·'}</span>`;
};
const mountainName = (ctx, m) => `${ctx.dirShort(m.palace)}${m.sub} ${m.name} ${m.zh}`;

export const COURSE_DIAGRAMS = {
  kua(el, ctx) {
    const { t } = ctx;
    let year = 1985, sex = 'f', early = false;
    el.innerHTML = `<div class="row" style="align-items:flex-end">
        <div style="flex:1"><label>${esc(t('Year of birth'))}</label><input type="number" data-y min="1900" max="2100" value="${year}" inputmode="numeric"></div>
        <div class="seg" style="flex:1"><button type="button" data-s="f" class="on">${esc(t('Female'))}</button><button type="button" data-s="m">${esc(t('Male'))}</button></div></div>
      <label class="check"><input type="checkbox" data-e> ${esc(t('Born before Li Chun (about 4 February)'))}</label>
      <div data-out></div>`;
    const render = () => {
      if (!(year >= 1900 && year <= 2100)) return;
      const k = kuaNumber(early ? year - 1 : year, sex), m = mansions(k.kua);
      const at = Object.fromEntries(MANSIONS.map((x) => [m[x.key], x]));
      el.querySelector('[data-out]').innerHTML = `<p class="center"><b>${esc(t('Kua {k}', { k: k.kua }))}</b> · ${esc(t(k.group === 'east' ? 'East group' : 'West group'))}</p>
        ${grid(ctx, 'S', (p) => p === 'C' ? `<span class="star">${k.kua}</span>` : `<span class="dir">${esc(ctx.dirShort(p))}</span><span class="t">${at[p].zh}</span><span class="small">${esc(at[p].name)}</span>`, 'kua9')}`;
      el.querySelectorAll('.kua9 .cell').forEach((c) => { const x = at[c.dataset.p]; if (x) c.classList.add(x.good ? 'good' : 'warn'); });
    };
    el.addEventListener('input', (e) => { if (e.target.matches('[data-y]')) { year = Number(e.target.value); render(); } if (e.target.matches('[data-e]')) { early = e.target.checked; render(); } });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; sex = b.dataset.s; el.querySelectorAll('[data-s]').forEach((x) => x.classList.toggle('on', x === b)); render(); });
    render();
  },

  periods(el, ctx) {
    const { t } = ctx;
    const now = periodRange(solarYearOf(Date.now())).period;
    let sel = now;
    const render = () => {
      const first = 1864 + (sel - 1) * 20, yuan = sel <= 3 ? 'Upper cycle (上元)' : sel <= 6 ? 'Middle cycle (中元)' : 'Lower cycle (下元)';
      el.innerHTML = `<div class="timeline">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => `<button type="button" data-p="${p}" class="tl${p === sel ? ' on' : ''}${p === now ? ' now' : ''}${p % 3 === 1 ? ' yuan' : ''}"><b>${p}</b><span>${1864 + (p - 1) * 20}</span></button>`).join('')}</div>
        <p class="center"><b>${esc(t('Period {p}', { p: sel }))}</b>: ${first}–${first + 19} · ${esc(t(yuan))}<br>
        <span class="small">${esc(t('Ruling star: {n} ({zh})', { n: sel, zh: STARS[sel].zh }))}${sel === now ? ` · <b>${esc(t('now'))}</b>` : ''}</span></p>`;
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) { sel = Number(b.dataset.p); render(); } });
    render();
  },

  stars9(el, ctx) {
    const { t } = ctx;
    let sel = 9;
    const render = () => {
      const s = STARS[sel], m = pk(ctx, STAR_MEANINGS[sel]);
      el.innerHTML = `<div class="star-cards">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-n="${n}" class="sc${n === sel ? ' on' : ''} tm-${TIMELINESS_P9[n]}"><i class="dot s${n}"></i>${n}</button>`).join('')}</div>
        <div class="card star-card"><h4 style="margin-top:0">${sel} · ${s.zh} ${esc(s.name)}</h4>
        <p class="small">${esc(t(s.colour))} · ${esc(t(EL[s.element]))} · ${esc(m.nature)}</p>
        <p class="small"><b>${esc(t('In Period 9'))}:</b> ${esc(pk(ctx, TIMELINESS[TIMELINESS_P9[sel]]))}</p>
        <p><b>${esc(t('Timely'))}:</b> ${esc(m.timely)}</p><p style="margin-bottom:0"><b>${esc(t('Untimely'))}:</b> ${esc(m.untimely)}</p></div>`;
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b) { sel = Number(b.dataset.n); render(); } });
    render();
  },

  builder(el, ctx) {
    const { t } = ctx;
    const maxStep = Number(el.dataset.steps) || 5;
    let period = SAMPLE.period, facing = SAMPLE.facing, step = 1;
    const render = () => {
      const fm = MOUNTAIN_BY_CODE[facing], sm = MOUNTAINS[(fm.index + 12) % 24];
      const c = natalChart({ period, facing: fm.centre, replacement: 'never' });
      // the rule as the lesson explains it, checked against the engine's chart
      const lead = (m) => { const s = c.palaces[m.palace].base; const r = s === 5 ? m : MOUNTAINS.find((x) => x.palace === LO_SHU_PALACE[s] && x.sub === m.sub); return { s, r }; };
      const ml = lead(sm), wl = lead(fm);
      const show = { base: step >= 1, mountain: step >= 3, water: step >= 5 };
      const centreOnly = (p) => p === 'C' && ((step >= 2 && !show.mountain) || (step >= 4 && !show.water));
      const texts = [
        t('Period {p}: the {p} goes to the centre and flies forward. These are the period stars (large).', { p: period }),
        t('The sitting palace ({d}) has the period star {s}. It goes to the centre as the mountain star (green, left).', { d: ctx.dirName(sm.palace), s: ml.s }),
        ml.s === 5 ? t('5 has no palace, so the sitting mountain itself decides: {m} is {yy}, so the mountain stars fly {dir}.', { m: mountainName(ctx, sm), yy: t(sm.yang ? 'yang' : 'yin'), dir: t(sm.yang ? 'forward' : 'backward') })
          : t('The sitting is the mountain {m} – number {sub} in its palace. Number {sub} in the home palace of the {s} is {r}, which is {yy}: the mountain stars fly {dir}.', { m: mountainName(ctx, sm), sub: sm.sub, s: ml.s, r: mountainName(ctx, ml.r), yy: t(ml.r.yang ? 'yang' : 'yin'), dir: t(ml.r.yang ? 'forward' : 'backward') }),
        t('The facing palace ({d}) has the period star {s}. It goes to the centre as the water star (blue, right).', { d: ctx.dirName(fm.palace), s: wl.s }),
        wl.s === 5 ? t('5 has no palace, so the facing mountain itself decides: {m} is {yy}, so the water stars fly {dir}.', { m: mountainName(ctx, fm), yy: t(fm.yang ? 'yang' : 'yin'), dir: t(fm.yang ? 'forward' : 'backward') })
          : t('The facing is the mountain {m}. Number {sub} in the home palace of the {s} is {r}, which is {yy}: the water stars fly {dir}.', { m: mountainName(ctx, fm), sub: fm.sub, s: wl.s, r: mountainName(ctx, wl.r), yy: t(wl.r.yang ? 'yang' : 'yin'), dir: t(wl.r.yang ? 'forward' : 'backward') }),
      ];
      el.innerHTML = `<div class="row">
          <select data-per aria-label="${esc(t('Period'))}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((p) => `<option value="${p}" ${p === period ? 'selected' : ''}>${esc(t('Period {p}', { p }))}</option>`).join('')}</select>
          ${maxStep > 1 ? `<select data-fac aria-label="${esc(t('Facing'))}">${MOUNTAINS.map((m) => `<option value="${m.code}" ${m.code === facing ? 'selected' : ''}>${esc(t('Facing'))} ${esc(mountainName(ctx, m))}</option>`).join('')}</select>` : ''}</div>
        ${grid(ctx, maxStep > 1 ? fm.palace : 'S', (p) => {
          const x = c.palaces[p];
          if (centreOnly(p)) return `<span class="dir">${esc(ctx.dirShort(p))}</span><span class="mw"><span class="ms">${step >= 2 ? x.mountain : '·'}</span><span class="ws">${step >= 4 ? x.water : '·'}</span></span><span class="bs">${x.base}</span>`;
          return chartCell(ctx, c, p, show);
        }, 'chart9')}
        <p class="tip" data-txt>${esc(texts[step - 1])}</p>
        ${maxStep > 1 ? `<div class="row"><button class="btn secondary" type="button" data-prev ${step === 1 ? 'disabled' : ''}>‹ ${esc(t('Back'))}</button><button class="btn secondary" type="button" data-next>${esc(step < maxStep ? t('Next step') : t('Start again'))} ›</button></div>` : ''}`;
      if (maxStep > 1) el.querySelectorAll('.cell').forEach((x) => x.classList.toggle('facing', x.dataset.p === fm.palace));
    };
    el.addEventListener('change', (e) => {
      if (e.target.matches('[data-per]')) period = Number(e.target.value);
      if (e.target.matches('[data-fac]')) facing = e.target.value;
      step = 1; render();
    });
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-next]')) { step = step < maxStep ? step + 1 : 1; render(); }
      if (e.target.closest('[data-prev]')) { step = Math.max(1, step - 1); render(); }
    });
    render();
  },

  combos(el, ctx) {
    const { t } = ctx;
    let a = 1, b = 4;
    const sel = (k, v) => `<select data-k="${k}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option ${n === v ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
    el.innerHTML = `<div class="row" style="align-items:flex-end"><div style="flex:1"><label class="ms">${esc(t('Mountain star'))}</label>${sel('a', a)}</div><div style="flex:1"><label class="ws">${esc(t('Water star'))}</label>${sel('b', b)}</div></div><div data-out></div>`;
    const render = () => {
      const ea = STARS[a].element, eb = STARS[b].element, r = relation(ea, eb), cb = comboOf(a, b);
      const rel = { same: 'Both are {e}: they strengthen each other.', produces: '{a} ({ea}) produces {b} ({eb}): the mountain star feeds the water star.', produced: '{b} ({eb}) produces {a} ({ea}): the water star feeds the mountain star.', controls: '{a} ({ea}) controls {b} ({eb}): the mountain star restrains the water star.', controlled: '{b} ({eb}) controls {a} ({ea}): the water star restrains the mountain star.' }[r];
      el.querySelector('[data-out]').innerHTML = `<div class="card"><p style="margin-top:0">${esc(t(rel, { a, b, e: t(EL[ea]), ea: t(EL[ea]), eb: t(EL[eb]) }))}</p>
        <p class="small"><b class="ms">${a}</b>: ${esc(pk(ctx, TIMELINESS[TIMELINESS_P9[a]]))}<br><b class="ws">${b}</b>: ${esc(pk(ctx, TIMELINESS[TIMELINESS_P9[b]]))}</p>
        ${cb ? `<p style="margin-bottom:0"><b>${cb.zh ? `${cb.zh} · ` : ''}${esc(t('Classic combination'))}:</b> ${esc(pk(ctx, cb))}</p>` : `<p class="small muted" style="margin-bottom:0">${esc(t('No named classic combination: read it from the elements and the timeliness.'))}</p>`}</div>`;
    };
    el.addEventListener('change', (e) => { const k = e.target.dataset.k; if (k === 'a') a = Number(e.target.value); if (k === 'b') b = Number(e.target.value); render(); });
    render();
  },

  special(el, ctx) {
    const { t } = ctx;
    // the first chart (Period 9, then 8, 7 …; facings in order) that shows each formation
    const examples = [];
    for (const f of Object.keys(FORMATIONS)) {
      outer: for (const p of [9, 8, 7, 6, 4, 3, 2, 1]) for (const m of MOUNTAINS) {
        const c = natalChart({ period: p, facing: m.centre, replacement: 'never' });
        if (c.formations.includes(f)) { examples.push({ f, c }); break outer; }
      }
    }
    let i = 0;
    const render = () => {
      const { f, c } = examples[i], x = pk(ctx, FORMATIONS[f]);
      el.innerHTML = `<select data-f>${examples.map((e, k) => `<option value="${k}" ${k === i ? 'selected' : ''}>${esc(pk(ctx, FORMATIONS[e.f]).title)}</option>`).join('')}</select>
        <p class="small center">${esc(t('Example: Period {p}, facing {m}', { p: c.period, m: mountainName(ctx, c.facing) }))}</p>
        ${grid(ctx, c.facing.palace, (p) => chartCell(ctx, c, p), 'chart9')}
        <p class="tip">${esc(x.text)}</p>`;
      el.querySelectorAll('.cell').forEach((x) => x.classList.toggle('facing', x.dataset.p === c.facing.palace));
    };
    el.addEventListener('change', (e) => { if (e.target.matches('[data-f]')) { i = Number(e.target.value); render(); } });
    render();
  },

  yearstars(el, ctx) {
    const { t } = ctx;
    let y = solarYearOf(Date.now());
    const render = () => {
      const a = annualChart(y);
      const marks = { [a.fiveYellow]: ['5 Yellow'], [a.twoBlack]: ['2 Black'] };
      (marks[a.taiSui.palace] ||= []).push('Tai Sui'); (marks[a.yearBreaker.palace] ||= []).push('Year Breaker'); (marks[a.threeKillings] ||= []).push('3 Killings');
      el.innerHTML = `<div class="year-nav"><button class="btn secondary" type="button" data-d="-1">‹</button><div class="mid"><b>${y}</b><br><span class="small">${esc(t('Centre star {n}', { n: a.centre }))}</span></div><button class="btn secondary" type="button" data-d="1">›</button></div>
        ${grid(ctx, ctx.layout()[1], (p) => `<span class="dir">${esc(ctx.dirShort(p))}</span><span class="star"><i class="dot s${a.stars[p]}"></i>${a.stars[p]}</span>${(marks[p] || []).map((m) => `<span class="tag">${esc(t(m))}</span>`).join('')}`)}`;
      el.querySelectorAll('.cell').forEach((c) => c.classList.toggle('warn', !!marks[c.dataset.p]));
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) { y = Math.min(2100, Math.max(1900, y + Number(b.dataset.d))); render(); } });
    render();
  },

  remedy(el, ctx) {
    const { t } = ctx;
    let star = 2, after = false;
    const render = () => {
      const e = STARS[star].element, w = weakenerOf(e);
      el.innerHTML = `<div class="star-cards">${Object.keys(REMEDIES).map((n) => `<button type="button" data-n="${n}" class="sc${Number(n) === star ? ' on' : ''}"><i class="dot s${n}"></i>${n}</button>`).join('')}</div>
        <div class="remedy-pic"><div class="rp-box"><span class="rp-star"><i class="dot s${star}"></i>${star}</span><span class="small">${esc(t(EL[e]))}</span></div>
          <span class="rp-arrow">${after ? '→' : ''}</span>
          <div class="rp-box${after ? ' on' : ' off'}"><span class="rp-el">${after ? esc(t(EL[w])) : '?'}</span><span class="small">${after ? esc(t('takes the strength of the {e}', { e: t(EL[e]) })) : esc(t('remedy'))}</span></div></div>
        <div class="seg"><button type="button" data-a="0" class="${after ? '' : 'on'}">${esc(t('Before'))}</button><button type="button" data-a="1" class="${after ? 'on' : ''}">${esc(t('After'))}</button></div>
        ${after ? `<p class="tip">${esc(pk(ctx, REMEDIES[star]))}</p>` : `<p class="small center">${esc(t('{n} ({e}) in a busy room. Tap “After” to see the element the tradition adds.', { n: star, e: t(EL[e]) }))}</p>`}`;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-n]'); if (b) { star = Number(b.dataset.n); after = false; render(); return; }
      const a = e.target.closest('[data-a]'); if (a) { after = a.dataset.a === '1'; render(); }
    });
    render();
  },

  sample(el, ctx) {
    const { t } = ctx;
    const c = sampleChart(), y = solarYearOf(Date.now()), a = annualChart(y);
    let sel = c.facing.palace;
    const render = () => {
      const x = c.palaces[sel], cb = comboOf(x.mountain, x.water);
      const role = sel === c.facing.palace ? t('the facing: water stars matter most here') : sel === c.sitting.palace ? t('the sitting: mountain stars matter most here') : sel === 'C' ? t('the centre') : '';
      el.innerHTML = `${grid(ctx, c.facing.palace, (p) => `${chartCell(ctx, c, p)}<span class="ys"><i class="dot s${a.stars[p]}"></i>${a.stars[p]}</span>`, 'chart9')}
        <p class="small center">${esc(t('The sample house: Period {p}, facing {m}. Small: the annual stars of {y}. Tap a palace.', { p: c.period, m: mountainName(ctx, c.facing), y }))}</p>
        <div class="card"><h4 style="margin-top:0">${esc(ctx.dirName(sel))}${role ? ` – ${esc(role)}` : ''}</h4>
          <p class="small"><b class="ms">${esc(t('Mountain'))} ${x.mountain}</b>: ${esc(pk(ctx, TIMELINESS[TIMELINESS_P9[x.mountain]]))}<br>
          <b class="ws">${esc(t('Water'))} ${x.water}</b>: ${esc(pk(ctx, TIMELINESS[TIMELINESS_P9[x.water]]))}<br>
          <b>${esc(t('Annual star'))} ${a.stars[sel]}</b>${a.stars[sel] === 5 || a.stars[sel] === 2 ? ` – ${esc(t('keep this area quiet this year'))}` : ''}</p>
          ${cb ? `<p style="margin-bottom:0">${cb.zh ? `${cb.zh} · ` : ''}${esc(pk(ctx, cb))}</p>` : ''}</div>`;
      el.querySelectorAll('.cell').forEach((q) => { q.classList.toggle('facing', q.dataset.p === c.facing.palace); q.classList.toggle('good', q.dataset.p === sel); });
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) { sel = b.dataset.p; render(); } });
    render();
  },
};

// for the tests: the builder's rule must give the engine's chart for every period and facing
export function builderRule(period, code) {
  const fm = MOUNTAIN_BY_CODE[code], sm = MOUNTAINS[(fm.index + 12) % 24];
  const base = fly(period, true);
  const lead = (m) => { const s = base[m.palace]; const r = s === 5 ? m : MOUNTAINS.find((x) => x.palace === LO_SHU_PALACE[s] && x.sub === m.sub); return fly(s, r.yang); };
  const ms = lead(sm), ws = lead(fm);
  return Object.fromEntries(FLIGHT_PATH.map((p) => [p, { base: base[p], mountain: ms[p], water: ws[p] }]));
}

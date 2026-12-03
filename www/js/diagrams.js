// Interactive pictures for the lessons. A lesson body contains <div data-diagram="name"></div>; renderDiagrams()
// fills each one and binds its buttons. The app passes in what it shares (t, direction names, grid layout, settings).
import { fly, FLIGHT_PATH, LO_SHU_PALACE, MOUNTAINS, mountainAt } from './stars.js';
import { COURSE_DIAGRAMS } from './diagrams-course.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// lines: bottom to top, 1 = yang (solid), 0 = yin (broken)
export const TRIGRAMS = {
  N: { lines: [0, 1, 0], sym: '☵', zh: '坎', name: 'Kan', nature: 'Water', element: 'Water', family: 'middle son' },
  NE: { lines: [0, 0, 1], sym: '☶', zh: '艮', name: 'Gen', nature: 'Mountain', element: 'Earth', family: 'youngest son' },
  E: { lines: [1, 0, 0], sym: '☳', zh: '震', name: 'Zhen', nature: 'Thunder', element: 'Wood', family: 'eldest son' },
  SE: { lines: [0, 1, 1], sym: '☴', zh: '巽', name: 'Xun', nature: 'Wind', element: 'Wood', family: 'eldest daughter' },
  S: { lines: [1, 0, 1], sym: '☲', zh: '離', name: 'Li', nature: 'Fire', element: 'Fire', family: 'middle daughter' },
  SW: { lines: [0, 0, 0], sym: '☷', zh: '坤', name: 'Kun', nature: 'Earth', element: 'Earth', family: 'mother' },
  W: { lines: [1, 1, 0], sym: '☱', zh: '兌', name: 'Dui', nature: 'Lake', element: 'Metal', family: 'youngest daughter' },
  NW: { lines: [1, 1, 1], sym: '☰', zh: '乾', name: 'Qian', nature: 'Heaven', element: 'Metal', family: 'father' },
};
/** A trigram drawn as three lines (fonts draw the ☰…☷ symbols too differently to rely on them). */
export function trigramSvg(lines, cls = 'tri-svg') {
  const row = (yang, i) => { const y = 4 + (2 - i) * 14; return yang ? `<rect x="0" y="${y}" width="44" height="8" rx="1.5"/>` : `<rect x="0" y="${y}" width="19" height="8" rx="1.5"/><rect x="25" y="${y}" width="19" height="8" rx="1.5"/>`; };
  return `<svg viewBox="0 0 44 40" class="${cls}" aria-hidden="true">${lines.map(row).join('')}</svg>`;
}
const PALACE_NUM = Object.fromEntries(Object.entries(LO_SHU_PALACE).map(([n, p]) => [p, Number(n)]));
const PALACE_EDGES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
const EL_COLOUR = { Wood: '#4f8a4a', Fire: '#c0392b', Earth: '#b98a2e', Metal: '#8a8f98', Water: '#2f5f8f' };

/** ctx: { t, lang, dirName, dirShort, fmtDeg, layout: () => [9 palaces], layoutFor(top) } */
export function renderDiagrams(root, ctx) {
  root.querySelectorAll('[data-diagram]').forEach((el) => {
    const fn = DIAGRAMS[el.dataset.diagram] || COURSE_DIAGRAMS[el.dataset.diagram];
    el.classList.add('diagram');
    if (fn) fn(el, ctx);
  });
}

function cellGrid(ctx, content, id) {
  return `<div class="grid9"${id ? ` id="${id}"` : ''}>${ctx.layout().map((p) => `<div class="cell${p === 'C' ? ' centre' : ''}" data-p="${p}">${content(p)}</div>`).join('')}</div>`;
}

const DIAGRAMS = {
  'sit-face'(el, { t }) {
    el.innerHTML = `<svg viewBox="0 0 300 230" class="dg-svg" role="img" aria-label="${esc(t('A house with its facing and sitting sides'))}">
      <rect x="10" y="8" width="280" height="26" rx="6" class="dg-street"/><text x="150" y="26" class="dg-small" text-anchor="middle">${esc(t('street'))}</text>
      <rect x="90" y="80" width="120" height="100" rx="6" class="dg-house"/>
      <rect x="138" y="72" width="24" height="12" rx="2" class="dg-door"/>
      <path d="M150 70 V44" class="dg-arrow" marker-end="url(#ah)"/>
      <text x="222" y="62" class="dg-label">${esc(t('Facing'))} 向</text>
      <text x="150" y="136" class="dg-small" text-anchor="middle">${esc(t('home'))}</text>
      <path d="M150 182 V212" class="dg-arrow muted-stroke" marker-end="url(#ah2)"/>
      <text x="222" y="210" class="dg-label">${esc(t('Sitting'))} 坐</text>
      <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="dg-head"/></marker>
      <marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="dg-head-muted"/></marker></defs>
    </svg><p class="help center">${esc(t('The facing is the front, where qi comes in; the sitting is the back, which gives support.'))}</p>`;
  },

  elements(el, { t }) {
    const POS = { Fire: [150, 46], Earth: [256, 124], Metal: [216, 248], Water: [84, 248], Wood: [44, 124] };
    const ORDER = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
    const pairs = {
      produce: ORDER.map((e, i) => [e, ORDER[(i + 1) % 5]]),
      control: ORDER.map((e, i) => [e, ORDER[(i + 2) % 5]]),
      weaken: ORDER.map((e, i) => [ORDER[(i + 1) % 5], e]),
    };
    const R = 31;
    const line = ([a, b]) => {
      const [x1, y1] = POS[a], [x2, y2] = POS[b], d = Math.hypot(x2 - x1, y2 - y1);
      const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
      return `<path d="M${(x1 + ux * (R + 2)).toFixed(1)} ${(y1 + uy * (R + 2)).toFixed(1)} L${(x2 - ux * (R + 6)).toFixed(1)} ${(y2 - uy * (R + 6)).toFixed(1)}" class="dg-arrow" marker-end="url(#eh)"/>`;
    };
    const draw = (mode) => `<svg viewBox="0 0 300 290" class="dg-svg" role="img" aria-label="${esc(t('The five elements'))}">
      <defs><marker id="eh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="dg-head"/></marker></defs>
      ${pairs[mode].map(line).join('')}
      ${ORDER.map((e) => `<circle cx="${POS[e][0]}" cy="${POS[e][1]}" r="${R}" fill="${EL_COLOUR[e]}"/><text x="${POS[e][0]}" y="${POS[e][1] + 5}" class="dg-el" text-anchor="middle">${esc(t(e))}</text>`).join('')}
    </svg>`;
    let mode = 'produce';
    const render = () => {
      el.innerHTML = `<div class="seg">${[['produce', t('Producing')], ['control', t('Controlling')], ['weaken', t('Weakening')]].map(([k, l]) => `<button type="button" data-m="${k}" class="${k === mode ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>${draw(mode)}`;
    };
    render();
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; render(); } });
  },

  bagua(el, ctx) {
    const { t, dirName } = ctx;
    el.innerHTML = cellGrid(ctx, (p) => p === 'C'
      ? `<span class="dir">${esc(t('Centre'))}</span><span class="tri">5</span><span class="small muted">太極</span>`
      : `<span class="dir">${esc(ctx.dirShort(p))} · ${PALACE_NUM[p]}</span>${trigramSvg(TRIGRAMS[p].lines)}<span class="small">${TRIGRAMS[p].name} ${TRIGRAMS[p].zh}</span>`)
      + `<p class="help center" data-info>${esc(t('Tap a trigram.'))}</p>`;
    el.addEventListener('click', (e) => {
      const c = e.target.closest('[data-p]'); if (!c || c.dataset.p === 'C') return;
      const g = TRIGRAMS[c.dataset.p];
      el.querySelectorAll('.cell').forEach((x) => x.classList.toggle('good', x === c));
      el.querySelector('[data-info]').innerHTML = `<b>${g.name} ${g.zh}</b> – ${esc(t(g.nature))} · ${esc(dirName(c.dataset.p))} · ${esc(t('Element'))}: ${esc(t(g.element))} · ${esc(t(g.family))} · ${PALACE_NUM[c.dataset.p]}`;
    });
  },

  loshu(el, ctx) {
    el.innerHTML = cellGrid(ctx, (p) => `<span class="dir">${esc(ctx.dirShort(p))}</span><span class="star"><i class="dot s${PALACE_NUM[p]}"></i>${PALACE_NUM[p]}</span>`)
      + `<p class="help center">${esc(ctx.t('Every row, column and diagonal adds up to 15.'))}</p>`;
  },

  flight(el, ctx) {
    const { t } = ctx;
    let centre = 5, forward = true, shown = 9;
    const render = () => {
      const stars = fly(centre, forward);
      const visible = new Set(FLIGHT_PATH.slice(0, shown));
      const current = FLIGHT_PATH[shown - 1];
      el.innerHTML = `<div class="row" style="align-items:center">
          <label style="margin:0;flex:0 0 auto">${esc(t('Centre'))}</label>
          <select data-c style="flex:0 0 76px">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option ${n === centre ? 'selected' : ''}>${n}</option>`).join('')}</select>
          <div class="seg" style="flex:1"><button type="button" data-f="1" class="${forward ? 'on' : ''}">${esc(t('Forward'))}</button><button type="button" data-f="0" class="${forward ? '' : 'on'}">${esc(t('Backward'))}</button></div></div>
        ${cellGrid(ctx, (p) => `<span class="dir">${esc(ctx.dirShort(p))}</span><span class="star">${visible.has(p) ? `<i class="dot s${stars[p]}"></i>${stars[p]}` : '·'}</span><span class="small muted">${FLIGHT_PATH.indexOf(p) + 1}.</span>`)}
        <div class="row"><button class="btn secondary" type="button" data-step>${esc(t('Next step'))}</button><button class="btn secondary" type="button" data-all>${esc(t('Show all'))}</button></div>`;
      el.querySelectorAll('.cell').forEach((c) => c.classList.toggle('good', shown < 9 && c.dataset.p === current));
    };
    render();
    el.addEventListener('change', (e) => { if (e.target.matches('[data-c]')) { centre = Number(e.target.value); shown = 1; render(); } });
    el.addEventListener('click', (e) => {
      const f = e.target.closest('[data-f]'); if (f) { forward = f.dataset.f === '1'; shown = 1; render(); return; }
      if (e.target.closest('[data-step]')) { shown = shown >= 9 ? 1 : shown + 1; render(); }
      if (e.target.closest('[data-all]')) { shown = 9; render(); }
    });
  },

  ring24(el, ctx) {
    const { t, dirName } = ctx;
    const C = 150, R1 = 138, R2 = 92;
    const pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    const sector = (m) => {
      const [a1, a2] = [m.from, m.from + 15];
      const p = [pt(a1, R1), pt(a2, R1), pt(a2, R2), pt(a1, R2)].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`);
      return `M${p[0]} A${R1} ${R1} 0 0 1 ${p[1]} L${p[2]} A${R2} ${R2} 0 0 0 ${p[3]} Z`;
    };
    let deg = 180;
    el.innerHTML = `<div data-svg></div><input type="range" min="0" max="359.5" step="0.5" value="${deg}" data-r aria-label="${esc(t('Direction in degrees'))}"><div data-txt></div>`;
    const render = () => {
      const f = mountainAt(deg), m = f.mountain;
      const warn = f.toPalaceEdge < 1.5 ? t('On the line between two palaces (大空亡)') : f.toMountainEdge < 1.5 ? t('On the line between two mountains (小空亡)') : '';
      const [hx, hy] = pt(deg, 84);
      el.querySelector('[data-svg]').innerHTML = `<svg viewBox="0 0 300 300" class="dg-svg" role="img" aria-label="${esc(t('The 24 mountains'))}">
        ${MOUNTAINS.map((x) => { const [tx, ty] = pt(x.centre, (R1 + R2) / 2); return `<path d="${sector(x)}" class="ring-s${x === m ? ' on' : ''}"/><text x="${tx.toFixed(1)}" y="${(ty + 6).toFixed(1)}" class="ring-zh${x === m ? ' on' : ''}" text-anchor="middle">${x.zh}</text>`; }).join('')}
        ${PALACE_EDGES.map((d) => { const [x1, y1] = pt(d, R2 - 4), [x2, y2] = pt(d, R1 + 4); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="ring-edge"/>`; }).join('')}
        ${['N', 'E', 'S', 'W'].map((p, i) => { const [x, y] = pt(i * 90, 66); return `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" class="dg-label" text-anchor="middle">${esc(ctx.dirShort(p))}</text>`; }).join('')}
        <path d="M${C} ${C} L${hx.toFixed(1)} ${hy.toFixed(1)}" class="dg-arrow" marker-end="url(#rh)"/>
        <defs><marker id="rh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="dg-head"/></marker></defs>
      </svg>`;
      el.querySelector('[data-txt]').innerHTML = `<p class="center"><b>${esc(ctx.fmtDeg(deg))}</b> – ${esc(dirName(m.palace))} ${m.sub} · ${m.name} ${m.zh} (${esc(ctx.fmtDeg(m.from))}–${esc(ctx.fmtDeg(m.to === 0 ? 360 : m.to))})</p>${warn ? `<p class="tip">${esc(warn)}</p>` : ''}`;
    };
    render();
    el.querySelector('[data-r]').addEventListener('input', (e) => { deg = Number(e.target.value); render(); });
  },

  animals(el, { t }) {
    el.innerHTML = `<svg viewBox="0 0 300 300" class="dg-svg" role="img" aria-label="${esc(t('The four celestial animals around a home'))}">
      <rect x="110" y="110" width="80" height="80" rx="6" class="dg-house"/>
      <rect x="138" y="104" width="24" height="10" rx="2" class="dg-door"/>
      <text x="150" y="156" class="dg-small" text-anchor="middle">${esc(t('home'))}</text>
      <text x="150" y="40" class="dg-animal" text-anchor="middle" fill="#c0392b">朱雀</text><text x="150" y="60" class="dg-small" text-anchor="middle">${esc(t('Red Phoenix · front, open'))}</text>
      <text x="150" y="246" class="dg-animal" text-anchor="middle">玄武</text><text x="150" y="266" class="dg-small" text-anchor="middle">${esc(t('Black Tortoise · behind, support'))}</text>
      <text x="52" y="146" class="dg-animal" text-anchor="middle" fill="#4f8a4a">青龍</text><text x="52" y="166" class="dg-small" text-anchor="middle">${esc(t('Green Dragon'))}</text><text x="52" y="180" class="dg-small" text-anchor="middle">${esc(t('left, higher'))}</text>
      <text x="248" y="146" class="dg-animal" text-anchor="middle" fill="#8a8f98">白虎</text><text x="248" y="166" class="dg-small" text-anchor="middle">${esc(t('White Tiger'))}</text><text x="248" y="180" class="dg-small" text-anchor="middle">${esc(t('right, lower'))}</text>
    </svg><p class="help center">${esc(t('Seen from the front door, looking out (up in the picture).'))}</p>`;
  },
};

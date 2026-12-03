// Tests for the Flying Stars engine. Two kinds:
//  - rules and examples worked out by hand from the method (see the comments), and
//  - properties every correct chart must have, checked for all 24 facings × 9 periods.
// Still to do (PLAN.md §6): compare all charts with a published reference table (test/reference-charts.json).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  wrap, fly, FLIGHT_PATH, LO_SHU_PALACE, PALACE_NUMBER, OPPOSITE, MOUNTAINS, MOUNTAIN_BY_KEY, mountainAt, REPLACEMENT,
  periodOfYear, periodRange, periodOfDate, solarYearOf, liChun, natalChart, houseKua,
  annualCentre, annualChart, monthlyChart, yearBranch,
} from '../www/js/stars.js';

const BIG_FOUR = ['wang-shan-wang-shui', 'shang-shan-xia-shui', 'double-sitting', 'double-facing'];
const day = (y, m, d, h = 12) => Date.UTC(y, m - 1, d, h);

test('wrap stays in 1…9', () => {
  assert.deepEqual([0, 1, 9, 10, 18, -1].map(wrap), [9, 1, 9, 1, 9, 8]);
});

test('5 in the centre flying forward is the Lo Shu itself', () => {
  const s = fly(5, true);
  for (const [n, p] of Object.entries(LO_SHU_PALACE)) assert.equal(s[p], Number(n), p);
});

test('flight path and backward flight', () => {
  assert.deepEqual(fly(8, true), { C: 8, NW: 9, W: 1, NE: 2, S: 3, N: 4, SW: 5, E: 6, SE: 7 });
  assert.deepEqual(fly(3, false), { C: 3, NW: 2, W: 1, NE: 9, S: 8, N: 7, SW: 6, E: 5, SE: 4 });
  // opposite palaces sit at path positions k and 9 − k
  FLIGHT_PATH.slice(1).forEach((p, i) => assert.equal(OPPOSITE[p], FLIGHT_PATH[8 - i]));
});

test('24 mountains: ranges, order and polarity', () => {
  assert.equal(MOUNTAINS.length, 24);
  assert.equal(MOUNTAIN_BY_KEY.zi.centre, 0);
  assert.equal(MOUNTAIN_BY_KEY.wu.centre, 180);
  assert.equal(MOUNTAIN_BY_KEY.ren.from, 337.5);
  assert.equal(MOUNTAIN_BY_KEY.kun.centre, 225);
  for (const m of MOUNTAINS) {
    const cardinal = ['N', 'E', 'S', 'W'].includes(m.palace);
    assert.equal(m.yang, cardinal ? m.sub === 1 : m.sub !== 1, m.key);
    assert.equal(mountainAt(m.centre).mountain, m);
    assert.equal(mountainAt(m.from + 0.01).mountain, m);
    assert.equal(mountainAt(m.to - 0.01).mountain, m);
  }
  // yang: Ren, Jia, Bing, Geng (stems) and Gen, Xun, Kun, Qian (trigrams) and Yin, Si, Shen, Hai
  const yang = MOUNTAINS.filter((m) => m.yang).map((m) => m.key).sort();
  assert.deepEqual(yang, ['bing', 'gen', 'geng', 'hai', 'jia', 'kun', 'qian', 'ren', 'shen', 'si', 'xun', 'yin']);
});

test('mountainAt: offsets and edges', () => {
  const a = mountainAt(185); // Wu, 5° clockwise of its centre
  assert.equal(a.mountain.key, 'wu');
  assert.equal(a.offset, 5);
  assert.equal(a.toMountainEdge, 2.5);
  assert.equal(a.toPalaceEdge, 17.5);
  const b = mountainAt(173); // Wu (172.5–187.5), 0.5° inside its edge with Bing
  assert.equal(b.mountain.key, 'wu');
  assert.ok(Math.abs(b.toMountainEdge - 0.5) < 1e-9);
  const c = mountainAt(158); // Bing (S1), 0.5° from the SE/S palace edge
  assert.equal(c.mountain.key, 'bing');
  assert.ok(Math.abs(c.toPalaceEdge - 0.5) < 1e-9);
  assert.equal(mountainAt(-10).mountain.key, 'ren'); // 350°
  assert.equal(mountainAt(360).mountain.key, 'zi');
});

test('replacement table covers each mountain once', () => {
  assert.deepEqual(Object.keys(REPLACEMENT).sort(), MOUNTAINS.map((m) => m.key).sort());
  const count = (n) => Object.values(REPLACEMENT).filter((v) => v === n).length;
  assert.deepEqual([1, 2, 6, 7, 9].map(count), [4, 5, 6, 5, 4]);
});

test('periods', () => {
  assert.equal(periodOfYear(1864), 1);
  assert.equal(periodOfYear(1863), 9);
  assert.equal(periodOfYear(1984), 7);
  assert.equal(periodOfYear(2003), 7);
  assert.equal(periodOfYear(2004), 8);
  assert.equal(periodOfYear(2023), 8);
  assert.equal(periodOfYear(2024), 9);
  assert.equal(periodOfYear(2043), 9);
  assert.equal(periodOfYear(2044), 1);
  assert.deepEqual(periodRange(2030), { period: 9, first: 2024, last: 2043 });
  // Li Chun 2024 was on 4 February
  assert.equal(periodOfDate(2024, 2, 3), 8);
  assert.equal(periodOfDate(2024, 2, 5), 9);
});

test('Li Chun and the solar year', () => {
  const lc = new Date(liChun(2027) + 8 * 3600000); // China time
  assert.equal(lc.getUTCMonth(), 1);
  assert.equal(lc.getUTCDate(), 4);
  assert.equal(solarYearOf(day(2027, 2, 3)), 2026);
  assert.equal(solarYearOf(day(2027, 2, 5)), 2027);
  assert.equal(solarYearOf(day(2026, 12, 31)), 2026);
});

// Worked by hand: Period 8, sitting Zi (N2), facing Wu (S2).
// Base: C8 NW9 W1 NE2 S3 N4 SW5 E6 SE7. Sitting N holds 4 → home palace SE, 2nd mountain Xun (yang) → forward.
// Facing S holds 3 → home palace E, 2nd mountain Mao (yin) → backward. Both 8s land at the facing: double facing.
test('Period 8, facing S2 (worked example)', () => {
  const c = natalChart({ period: 8, facing: 'S2' });
  assert.equal(c.facing.key, 'wu');
  assert.equal(c.sitting.key, 'zi');
  assert.deepEqual(c.mountainCentre, { star: 4, forward: true, from: 4 });
  assert.deepEqual(c.waterCentre, { star: 3, forward: false, from: 3 });
  assert.deepEqual(c.palaces.S, { base: 3, mountain: 8, water: 8 });
  assert.deepEqual(c.palaces.N, { base: 4, mountain: 9, water: 7 });
  assert.deepEqual(c.formations, ['double-facing']);
  assert.equal(houseKua(c), 1);
});

// Worked by hand: Period 9, sitting Zi, facing Wu. Sitting N holds 5 → the sitting mountain Zi decides (yin) → backward:
// 5 backward in the centre is Fan Yin for the mountain chart. Facing S holds 4 → SE2 Xun (yang) → forward.
test('Period 9, facing S2 (worked example)', () => {
  const c = natalChart({ period: 9, facing: 'S2' });
  assert.deepEqual(c.mountainCentre, { star: 5, forward: false, from: 5 });
  assert.deepEqual(c.waterCentre, { star: 4, forward: true, from: 4 });
  assert.deepEqual(c.palaces.N, { base: 5, mountain: 9, water: 9 });
  assert.deepEqual(c.formations, ['double-sitting', 'fan-yin-mountain']);
});

// Worked by hand: Period 8 facing Wu at 185° (5° off centre → replacement stars).
// Mountain: 4 → Xun → replacement 6, still forward. Water: 3 → Mao → replacement 2, still backward.
test('replacement stars', () => {
  const plain = natalChart({ period: 8, facing: 175, replacement: 'never' });
  assert.equal(plain.replaced, false);
  assert.equal(plain.palaces.C.mountain, 4);
  const r = natalChart({ period: 8, facing: 175 }); // S2 leaning towards S1 (丙, yang): replacement stars
  assert.equal(r.replaced, true);
  assert.deepEqual(r.mountainCentre, { star: 6, forward: true, from: 4 });
  assert.deepEqual(r.waterCentre, { star: 2, forward: false, from: 3 });
  assert.equal(r.replacementDiffers, true);
  // S2 leaning towards S3 (丁, yin like 午, same palace): the ordinary chart
  assert.equal(natalChart({ period: 8, facing: 185 }).replaced, false);
  // within 4.5° of the centre: no replacement
  assert.equal(natalChart({ period: 8, facing: 176 }).replaced, false);
  assert.equal(natalChart({ period: 8, facing: 176, replacementFrom: 3 }).replaced, true);
  assert.equal(natalChart({ period: 8, facing: 180, replacement: 'always' }).replaced, true);
});

test('void lines', () => {
  assert.deepEqual(natalChart({ period: 9, facing: 157.8 }).warnings, ['major-void']); // SE/S palace edge at 157.5
  assert.deepEqual(natalChart({ period: 9, facing: 187 }).warnings, ['minor-void']); // S2/S3 edge at 187.5
  assert.deepEqual(natalChart({ period: 9, facing: 180 }).warnings, []);
});

test('all 216 standard charts: properties of a correct chart', () => {
  for (let P = 1; P <= 9; P++) {
    for (const m of MOUNTAINS) {
      const c = natalChart({ period: P, facing: m.key });
      const opp = natalChart({ period: P, facing: MOUNTAINS[(m.index + 12) % 24].key });
      assert.equal(c.replaced, false);
      assert.equal(c.palaces.C.base, P);
      assert.equal(c.sitting.palace, OPPOSITE[c.facing.palace]);
      for (const p of FLIGHT_PATH) {
        // every star chart is a Lo Shu flight: the nine palaces hold 1…9 once each
        for (const kind of ['base', 'mountain', 'water']) assert.ok(c.palaces[p][kind] >= 1 && c.palaces[p][kind] <= 9);
        // turning the house round swaps the mountain and water charts
        assert.equal(opp.palaces[p].mountain, c.palaces[p].water, `P${P} ${m.code} ${p}`);
      }
      for (const kind of ['base', 'mountain', 'water']) {
        assert.equal(new Set(FLIGHT_PATH.map((p) => c.palaces[p][kind])).size, 9);
      }
      // the centre mountain/water stars are the base stars of the sitting/facing palaces
      assert.equal(c.palaces.C.mountain, c.palaces[c.sitting.palace].base);
      assert.equal(c.palaces.C.water, c.palaces[c.facing.palace].base);
      // without replacement, each period star lands at the sitting or the facing palace, so exactly one of the four
      // big formations holds
      assert.equal(c.formations.filter((f) => BIG_FOUR.includes(f)).length, 1, `P${P} ${m.code}`);
      // the three mountains of a palace in the same "yuan" give the same chart: 2nd and 3rd always agree
      if (m.sub === 2) {
        const third = natalChart({ period: P, facing: MOUNTAINS[m.index + 1].key });
        assert.deepEqual(third.palaces, c.palaces, `P${P} ${m.code}/${m.palace}3`);
      }
    }
  }
});

test('Period 5: a 5 in the centre of a mountain or water chart is Fu Yin or Fan Yin', () => {
  for (const m of MOUNTAINS) {
    const c = natalChart({ period: 5, facing: m.key });
    for (const kind of ['mountain', 'water']) {
      if (c.palaces.C[kind] !== 5) continue;
      const fu = FLIGHT_PATH.every((p) => c.palaces[p][kind] === PALACE_NUMBER[p]);
      assert.ok(c.formations.includes(`${fu ? 'fu' : 'fan'}-yin-${kind}`));
    }
  }
});

test('annual stars', () => {
  assert.deepEqual([2000, 2024, 2025, 2026, 2027, 2028].map(annualCentre), [9, 3, 2, 1, 9, 8]);
  const y26 = annualChart(2026);
  assert.equal(y26.fiveYellow, 'S');
  assert.equal(y26.taiSui.key, 'wu');
  assert.equal(y26.yearBreaker.key, 'zi');
  assert.equal(y26.threeKillings, 'N'); // Yin-Wu-Xu
  const y27 = annualChart(2027);
  assert.equal(y27.centre, 9);
  assert.equal(y27.fiveYellow, 'N');
  assert.equal(y27.twoBlack, 'W');
  assert.equal(y27.taiSui.code, 'SW1'); // Wei
  assert.equal(y27.yearBreaker.code, 'NE1'); // Chou
  assert.equal(y27.threeKillings, 'W'); // Hai-Mao-Wei
  assert.equal(annualChart(2028).threeKillings, 'S'); // Shen year: Shen-Zi-Chen
  assert.equal(annualChart(2029).threeKillings, 'E'); // You year: Si-You-Chou
  assert.equal(yearBranch(2026), 6);
});

test('monthly stars', () => {
  // Wu year 2026: the first month (from Li Chun) has 8 in the centre, then one less each month
  assert.equal(monthlyChart(day(2026, 2, 10)).centre, 8);
  assert.equal(monthlyChart(day(2026, 2, 10)).month, 1);
  assert.equal(monthlyChart(day(2026, 3, 10)).centre, 7);
  // January 2027 is still the 12th month of solar year 2026
  const jan = monthlyChart(day(2027, 1, 15));
  assert.equal(jan.solarYear, 2026);
  assert.equal(jan.month, 12);
  assert.equal(jan.centre, 6);
  // 2027 is a Wei year: first month 5; 2025 a Si year: first month 2
  assert.equal(monthlyChart(day(2027, 2, 10)).centre, 5);
  assert.equal(monthlyChart(day(2025, 2, 10)).centre, 2);
  // month boundaries are the Jie terms around the given day
  const m = monthlyChart(day(2026, 3, 10));
  assert.ok(m.start < day(2026, 3, 10) && m.end > day(2026, 3, 10));
  assert.ok(m.end - m.start > 29 * 86400000 && m.end - m.start < 32 * 86400000);
});

test('compass: circular mean and spread', async () => {
  const { circularStats, headingFrom } = await import('../www/js/compass.js');
  const a = circularStats([359, 1, 0]);
  assert.ok(Math.abs(((a.mean + 180) % 360) - 180) < 1e-9); // mean 0 across north
  assert.ok(a.spread < 1);
  assert.ok(circularStats([0, 90, 180, 270]).spread > 50);
  assert.equal(headingFrom({ webkitCompassHeading: 182 }), 182);
  assert.equal(headingFrom({ absolute: true, alpha: 90 }), 270);
  assert.equal(headingFrom({ alpha: 90 }), null);
});

// Stems and branches for naming a solar year (e.g. 丁未, the Fire Goat). Same data as BaZi Academy's data.js, reduced.
const mod = (a, n) => ((a % n) + n) % n;
export const STEMS = [
  { zh: '甲', name: 'Jia', element: 'wood', yang: true }, { zh: '乙', name: 'Yi', element: 'wood', yang: false },
  { zh: '丙', name: 'Bing', element: 'fire', yang: true }, { zh: '丁', name: 'Ding', element: 'fire', yang: false },
  { zh: '戊', name: 'Wu', element: 'earth', yang: true }, { zh: '己', name: 'Ji', element: 'earth', yang: false },
  { zh: '庚', name: 'Geng', element: 'metal', yang: true }, { zh: '辛', name: 'Xin', element: 'metal', yang: false },
  { zh: '壬', name: 'Ren', element: 'water', yang: true }, { zh: '癸', name: 'Gui', element: 'water', yang: false },
];
export const BRANCHES = [
  { zh: '子', name: 'Zi', animal: 'Rat' }, { zh: '丑', name: 'Chou', animal: 'Ox' }, { zh: '寅', name: 'Yin', animal: 'Tiger' },
  { zh: '卯', name: 'Mao', animal: 'Rabbit' }, { zh: '辰', name: 'Chen', animal: 'Dragon' }, { zh: '巳', name: 'Si', animal: 'Snake' },
  { zh: '午', name: 'Wu', animal: 'Horse' }, { zh: '未', name: 'Wei', animal: 'Goat' }, { zh: '申', name: 'Shen', animal: 'Monkey' },
  { zh: '酉', name: 'You', animal: 'Rooster' }, { zh: '戌', name: 'Xu', animal: 'Dog' }, { zh: '亥', name: 'Hai', animal: 'Pig' },
];
/** Stem and branch of a solar year: 1984 = 甲子. */
export const yearPillar = (solarYear) => ({ stem: STEMS[mod(solarYear - 4, 10)], branch: BRANCHES[mod(solarYear - 4, 12)] });

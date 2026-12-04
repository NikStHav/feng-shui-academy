// The nine stars as the course teaches them (lessons 9, 12, 15, 16): what each stands for when timely and when
// untimely, which stars are timely in Period 9, and the classic combinations of a mountain and a water star.
// Plain language, following the wording check list. Sources: SOURCES.md (Zi Bai Jue, Shen, Skinner).

// Period 9 (2024–2043): 9 is the ruling star, 1 and 2 are coming (生氣), 8 is retreating (退氣); 3, 4, 6 and 7 are
// out of their time; the 5 is treated with care in every period.
export const TIMELINESS_P9 = { 9: 'ruling', 1: 'coming', 2: 'coming', 8: 'retreating', 3: 'out', 4: 'out', 5: 'five', 6: 'out', 7: 'out' };
export const TIMELINESS = {
  ruling: { en: 'Ruling star of the period – at its strongest', de: 'Herrschender Stern der Periode – am stärksten' },
  coming: { en: 'Coming – growing in strength', de: 'Kommend – wird stärker' },
  retreating: { en: 'Retreating – the ruling star of the last period, still helpful', de: 'Weichend – der herrschende Stern der letzten Periode, noch hilfreich' },
  out: { en: 'Out of its time – its difficult side shows more easily', de: 'Nicht in seiner Zeit – seine schwierige Seite zeigt sich leichter' },
  five: { en: 'The 5 – treated with care in every period', de: 'Die 5 – in jeder Periode mit Vorsicht behandelt' },
};

export const STAR_MEANINGS = {
  1: { en: { nature: 'Wisdom, career, new beginnings, travel', timely: 'Recognition, a good name, study and career that move forward.', untimely: 'Isolation, worry, problems with the kidneys and ears in the tradition\'s view.' },
       de: { nature: 'Weisheit, Laufbahn, Neubeginn, Reisen', timely: 'Anerkennung, ein guter Ruf, Studium und Beruf kommen voran.', untimely: 'Vereinzelung, Sorgen, nach Ansicht der Tradition Beschwerden an Nieren und Ohren.' } },
  2: { en: { nature: 'Earth and the land, the mother, health', timely: 'Property and land, a steady growth of wealth, a caring household.', untimely: 'Illness – the tradition calls it the sickness star.' },
       de: { nature: 'Erde und Land, die Mutter, Gesundheit', timely: 'Grundbesitz und Land, stetig wachsender Wohlstand, ein fürsorglicher Haushalt.', untimely: 'Krankheit – die Tradition nennt ihn den Krankheitsstern.' } },
  3: { en: { nature: 'Growth, drive, the eldest son', timely: 'Energy, new ventures, success through effort.', untimely: 'Quarrels, gossip and legal disputes.' },
       de: { nature: 'Wachstum, Tatkraft, der älteste Sohn', timely: 'Energie, neue Vorhaben, Erfolg durch Einsatz.', untimely: 'Streit, Gerede und Rechtsstreitigkeiten.' } },
  4: { en: { nature: 'Learning, writing, romance, the eldest daughter', timely: 'Study, exams, writing and the arts; romance.', untimely: 'Scattered attention, affairs, a restless mind.' },
       de: { nature: 'Lernen, Schreiben, Romantik, die älteste Tochter', timely: 'Studium, Prüfungen, Schreiben und Kunst; Romantik.', untimely: 'Zerstreute Aufmerksamkeit, Affären, ein unruhiger Geist.' } },
  5: { en: { nature: 'The centre and the emperor – power without a palace', timely: 'Great authority, but only in its own period (Period 5).', untimely: 'Misfortune and illness; the tradition advises not to disturb it.' },
       de: { nature: 'Die Mitte und der Kaiser – Macht ohne eigenen Palast', timely: 'Große Autorität, aber nur in seiner eigenen Periode (Periode 5).', untimely: 'Unglück und Krankheit; die Tradition rät, ihn nicht zu stören.' } },
  6: { en: { nature: 'Heaven, the father, authority, discipline', timely: 'Leadership, promotion, helpful people, a wealth that lasts.', untimely: 'Loneliness at the top, rigidity, injuries from metal.' },
       de: { nature: 'Himmel, der Vater, Autorität, Disziplin', timely: 'Führung, Beförderung, hilfreiche Menschen, beständiger Wohlstand.', untimely: 'Einsamkeit an der Spitze, Starrheit, Verletzungen durch Metall.' } },
  7: { en: { nature: 'Speech, joy, the youngest daughter', timely: 'Eloquence, pleasure, income through speaking and selling.', untimely: 'Theft, sharp words, deception.' },
       de: { nature: 'Sprache, Freude, die jüngste Tochter', timely: 'Redegewandtheit, Vergnügen, Einkommen durch Reden und Verkaufen.', untimely: 'Diebstahl, scharfe Worte, Täuschung.' } },
  8: { en: { nature: 'Wealth, stillness, the youngest son', timely: 'Wealth and property, steady success – the star of Period 8.', untimely: 'Less dangerous than most; obstacles and setbacks for the young.' },
       de: { nature: 'Wohlstand, Stille, der jüngste Sohn', timely: 'Wohlstand und Besitz, stetiger Erfolg – der Stern der Periode 8.', untimely: 'Weniger gefährlich als die meisten; Hindernisse und Rückschläge für junge Menschen.' } },
  9: { en: { nature: 'Fire, light, celebration, the middle daughter', timely: 'Fame, joy, celebrations and weddings – the ruling star of Period 9.', untimely: 'Hot temper, quarrels, the risk of fire; problems with the eyes and heart in the tradition\'s view.' },
       de: { nature: 'Feuer, Licht, Feiern, die mittlere Tochter', timely: 'Ruhm, Freude, Feste und Hochzeiten – der herrschende Stern der Periode 9.', untimely: 'Hitzköpfigkeit, Streit, Brandgefahr; nach Ansicht der Tradition Beschwerden an Augen und Herz.' } },
};

// Classic combinations of the two stars in one palace (in either order). From the Zi Bai Jue and later Xuan Kong
// texts; named where the tradition has a name.
export const COMBOS = {
  '1-4': { zh: '四一同宮', en: 'Study and a good name: the tradition\'s classic combination for exams, writing and romance.', de: 'Studium und ein guter Name: die klassische Kombination der Tradition für Prüfungen, Schreiben und Romantik.' },
  '1-6': { zh: '一六共宗', en: 'Metal produces water: authority, scholarship and career.', de: 'Metall nährt Wasser: Autorität, Gelehrsamkeit und Laufbahn.' },
  '6-8': { zh: '', en: 'Two white stars: wealth and authority, especially while they are timely.', de: 'Zwei weiße Sterne: Wohlstand und Autorität, vor allem solange sie zeitgemäß sind.' },
  '8-9': { zh: '', en: 'Fire produces earth: celebrations, weddings and happy events.', de: 'Feuer nährt Erde: Feiern, Hochzeiten und frohe Ereignisse.' },
  '2-5': { zh: '', en: 'The two sickness stars together: the tradition treats this as the most difficult combination for health.', de: 'Die beiden Krankheitssterne zusammen: Die Tradition sieht darin die schwierigste Kombination für die Gesundheit.' },
  '2-3': { zh: '鬥牛煞', en: '“Fighting Ox”: wood controls earth – quarrels and disputes.', de: '„Kämpfender Ochse“: Holz kontrolliert Erde – Streit und Auseinandersetzungen.' },
  '6-7': { zh: '交劍煞', en: '“Crossed swords”: two metal stars – conflict, sharp words, injuries.', de: '„Gekreuzte Schwerter“: zwei Metallsterne – Konflikt, scharfe Worte, Verletzungen.' },
  '7-9': { zh: '', en: 'Fire melts metal: the tradition warns of fire and of heated arguments.', de: 'Feuer schmilzt Metall: Die Tradition warnt vor Feuer und hitzigem Streit.' },
  '2-7': { zh: '二七同道', en: 'A pair of the River Map that forms fire: the tradition warns of fire when untimely.', de: 'Ein Paar der Flusskarte, das Feuer bildet: Die Tradition warnt unzeitgemäß vor Feuer.' },
  '3-7': { zh: '', en: 'Metal cuts wood: the tradition associates it with theft and injury.', de: 'Metall schneidet Holz: Die Tradition verbindet es mit Diebstahl und Verletzung.' },
};
export const comboOf = (a, b) => COMBOS[`${Math.min(a, b)}-${Math.max(a, b)}`] || null;

// The element relation of the mountain star (a) to the water star (b).
const PRODUCES = { water: 'wood', wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water' };
const CONTROLS = { water: 'fire', fire: 'metal', metal: 'wood', wood: 'earth', earth: 'water' };
export function relation(ea, eb) {
  if (ea === eb) return 'same';
  if (PRODUCES[ea] === eb) return 'produces';
  if (PRODUCES[eb] === ea) return 'produced';
  if (CONTROLS[ea] === eb) return 'controls';
  return 'controlled';
}
export const weakenerOf = (element) => PRODUCES[element];

// Remedies of the tradition with the five elements (lesson 15): the element that weakens a difficult star.
export const REMEDIES = {
  2: { en: 'Metal weakens the earth of the 2: a metal object, a metal wind chime (hollow rods), white and metallic colours. The tradition avoids fire and red here, which would feed it.', de: 'Metall schwächt die Erde der 2: ein Gegenstand aus Metall, ein Windspiel aus Metall (hohle Röhren), Weiß und Metallfarben. Feuer und Rot vermeidet die Tradition hier, sie würden sie nähren.' },
  5: { en: 'Metal weakens the earth of the 5, as for the 2. The tradition also advises keeping the area quiet: no building work, no digging, no heavy activity.', de: 'Metall schwächt die Erde der 5, wie bei der 2. Zudem rät die Tradition, den Bereich ruhig zu halten: keine Bauarbeiten, kein Graben, keine schweren Arbeiten.' },
  3: { en: 'Fire weakens the wood of the 3: red, warm light, a lamp that is often on. The tradition avoids water and plants here, which would feed it.', de: 'Feuer schwächt das Holz der 3: Rot, warmes Licht, eine Lampe, die oft brennt. Wasser und Pflanzen vermeidet die Tradition hier, sie würden sie nähren.' },
  7: { en: 'Water weakens the metal of the 7: still water, black or dark blue. The tradition avoids adding more metal and earth here.', de: 'Wasser schwächt das Metall der 7: stilles Wasser, Schwarz oder Dunkelblau. Mehr Metall und Erde vermeidet die Tradition hier.' },
  9: { en: 'When the 9 is untimely or meets the 7, earth calms its fire: ceramics, stones, earth colours.', de: 'Ist die 9 unzeitgemäß oder trifft sie auf die 7, beruhigt Erde ihr Feuer: Keramik, Steine, Erdfarben.' },
};

// Spanish (content/es/stars9.js)
import { TIMELINESS_ES, STAR_MEANINGS_ES, COMBOS_ES, REMEDIES_ES } from './es/stars9.js';
for (const k of Object.keys(TIMELINESS)) TIMELINESS[k].es = TIMELINESS_ES[k];
for (const k of Object.keys(STAR_MEANINGS)) STAR_MEANINGS[k].es = STAR_MEANINGS_ES[k];
for (const k of Object.keys(COMBOS)) COMBOS[k].es = COMBOS_ES[k];
for (const k of Object.keys(REMEDIES)) REMEDIES[k].es = REMEDIES_ES[k];

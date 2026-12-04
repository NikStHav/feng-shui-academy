// "About the sources": which school the app follows, its sources and the points where lineages differ.
// Shown in the app (Learn → About the sources) and on the website (/sources/, /de/quellen/). The detailed list of
// which source backs which rule is SOURCES.md. Plain language, following the wording check list.

export const SCHOOL = {
  en: {
    title: 'About the sources',
    lead: 'Feng Shui Academy teaches one school and says so up front: San Yuan Xuan Kong Flying Stars (三元玄空飛星), as it was written down by Shen Zhureng and is taught in most books today. Other lineages teach some points differently. Where they do, this page and the lessons name the difference and say which view the app uses.',
    method: 'The calculations (periods, charts, the annual and monthly stars) follow the classical rules exactly and are checked by automated tests. The meanings of the stars and formations are the tradition\'s, told in plain language: what the tradition regards as favourable or difficult, and what it advises – not promises or predictions.',
    sourcesH: 'Sources',
    choicesH: 'Where lineages differ',
    choiceUse: 'This app', choiceOther: 'Other views',
    closing: 'Other lineages teach some points differently, and the app names the main differences. Factual errors are corrected; the school the app follows stays the same.',
  },
  de: {
    title: 'Über die Quellen',
    lead: 'Die Feng Shui Academy lehrt eine Schule und sagt das gleich zu Beginn: die San-Yuan-Xuan-Kong-Fliegenden-Sterne (三元玄空飛星), wie Shen Zhureng sie aufgeschrieben hat und wie die meisten Bücher sie heute lehren. Andere Linien lehren manche Punkte anders. Wo das so ist, nennen diese Seite und die Lektionen den Unterschied und sagen, welcher Sicht die App folgt.',
    method: 'Die Berechnungen (Perioden, Karten, Jahres- und Monatssterne) folgen genau den klassischen Regeln und werden mit automatischen Tests geprüft. Die Bedeutungen der Sterne und Formationen sind die der Tradition, in verständlicher Sprache: was die Tradition als günstig oder schwierig ansieht und was sie rät – keine Versprechen und keine Vorhersagen.',
    sourcesH: 'Quellen',
    choicesH: 'Wo sich die Linien unterscheiden',
    choiceUse: 'Diese App', choiceOther: 'Andere Sichtweisen',
    closing: 'Andere Linien lehren manche Punkte anders, die App nennt die wichtigsten Unterschiede. Sachliche Fehler werden korrigiert; die Schule, der die App folgt, bleibt dieselbe.',
  },
};

// Classical texts first, then modern books, with what the app takes from each. `cite` is a string when it reads the
// same in both languages.
export const citeOf = (s, l) => (typeof s.cite === 'string' ? s.cite : s.cite[l] ?? s.cite.en);
export const SOURCES = [
  { cite: { en: 'Qing Nang Ao Yu 青囊奧語 and Tian Yu Jing 天玉經, attributed to Yang Yunsong 楊筠松 (Tang dynasty)', de: 'Qing Nang Ao Yu 青囊奧語 und Tian Yu Jing 天玉經, Yang Yunsong 楊筠松 zugeschrieben (Tang-Dynastie)' },
    en: 'The classical verses of Xuan Kong: the 24 mountains, yin and yang of the mountains, the idea of time and direction together.',
    de: 'Die klassischen Verse des Xuan Kong: die 24 Berge, Yin und Yang der Berge, der Gedanke von Zeit und Richtung zusammen.' },
  { cite: { en: 'Jiang Dahong 蔣大鴻, Di Li Bian Zheng 地理辨正 (17th century)', de: 'Jiang Dahong 蔣大鴻, Di Li Bian Zheng 地理辨正 (17. Jahrhundert)' },
    en: 'The commented edition of the classics on which the later Xuan Kong schools build.',
    de: 'Die kommentierte Ausgabe der Klassiker, auf der die späteren Xuan-Kong-Schulen aufbauen.' },
  { cite: { en: 'Zi Bai Jue 紫白訣, the classical verses on the nine stars', de: 'Zi Bai Jue 紫白訣, die klassischen Verse über die neun Sterne' },
    en: 'The nine stars of the years and months and their traditional meanings.',
    de: 'Die neun Sterne der Jahre und Monate und ihre traditionellen Bedeutungen.' },
  { cite: { en: 'Shen Zhureng 沈竹礽, Shen Shi Xuan Kong Xue 沈氏玄空學 (published 1925)', de: 'Shen Zhureng 沈竹礽, Shen Shi Xuan Kong Xue 沈氏玄空學 (erschienen 1925)' },
    en: 'The method as the app uses it: the natal chart, the replacement stars (替卦), the formations of a chart.',
    de: 'Die Methode, wie die App sie verwendet: die Karte des Gebäudes, die Ersatzsterne (替卦), die Formationen einer Karte.' },
  { cite: 'Eva Wong, A Master Course in Feng-Shui (Shambhala, 2001)',
    en: 'A modern course in English covering the Form school and Flying Stars.',
    de: 'Ein moderner Kurs auf Englisch zur Formschule und den Fliegenden Sternen.' },
  { cite: 'Stephen Skinner, Flying Star Feng Shui (Tuttle, 2003)',
    en: 'A modern introduction to Flying Stars in English, with chart tables.',
    de: 'Eine moderne Einführung in die Fliegenden Sterne auf Englisch, mit Kartentabellen.' },
  { cite: { en: 'Jean Meeus, Astronomical Algorithms (Willmann-Bell, 2nd edition 1998)', de: 'Jean Meeus, Astronomical Algorithms (Willmann-Bell, 2. Auflage 1998)' },
    en: 'The position of the sun, for Li Chun and the start of each month.',
    de: 'Die Stellung der Sonne, für Li Chun und den Beginn jedes Monats.' },
];

// The disputed points. `use` is what the app does, `other` the views of other lineages.
export const CHOICES = [
  { id: 'north',
    en: { point: 'Which north', use: 'The magnetic compass, as shown by an ordinary compass or the phone. The reading is not corrected to true north.', other: 'A few modern practitioners use true north. The classical luopan is a magnetic compass, and most schools keep it.' },
    de: { point: 'Welcher Norden', use: 'Der Magnetkompass, wie ihn ein gewöhnlicher Kompass oder das Handy zeigt. Der Wert wird nicht auf geografisch Nord umgerechnet.', other: 'Einige moderne Praktiker verwenden geografisch Nord. Der klassische Luopan ist ein Magnetkompass, und die meisten Schulen bleiben dabei.' } },
  { id: 'facing',
    en: { point: 'The facing of a building', use: 'The side that faces the most open, active space – usually the street and the front door. For a flat, the facing of the whole building.', other: 'Some schools always take the side of the front door. For flats, some use the side of the flat\'s own windows or balcony instead of the building.' },
    de: { point: 'Die Front eines Gebäudes', use: 'Die Seite zum offensten, belebtesten Raum hin – meist zur Straße und zur Haustür. Bei einer Wohnung die Front des ganzen Gebäudes.', other: 'Manche Schulen nehmen immer die Seite der Haustür. Bei Wohnungen nehmen manche die Seite der eigenen Fenster oder des Balkons statt des Gebäudes.' } },
  { id: 'period',
    en: { point: 'The period of a home', use: 'The year the building was finished. A building finished in the first weeks of a period year is asked about Li Chun.', other: 'Some schools use the year you moved in, or count a major renovation (new roof, the inside rebuilt) as a new start.' },
    de: { point: 'Die Periode einer Wohnung', use: 'Das Jahr, in dem das Gebäude fertiggestellt wurde. Bei einem Gebäude aus den ersten Wochen eines Periodenjahres fragt die App nach Li Chun.', other: 'Manche Schulen nehmen das Jahr des Einzugs oder zählen eine große Renovierung (neues Dach, das Innere neu gebaut) als neuen Beginn.' } },
  { id: 'periods',
    en: { point: 'The periods', use: 'Nine periods of 20 years; Period 9 runs from 2024 to 2043.', other: 'A few lineages count the periods differently. The 20-year count is the one most schools use.' },
    de: { point: 'Die Perioden', use: 'Neun Perioden zu je 20 Jahren; Periode 9 reicht von 2024 bis 2043.', other: 'Einige Linien zählen die Perioden anders. Die Zählung in 20 Jahren ist die der meisten Schulen.' } },
  { id: 'year',
    en: { point: 'When the year begins', use: 'At Li Chun, the start of spring (about 4 February). The months begin at the solar terms (节).', other: 'Some popular books use Chinese New Year. Flying Stars schools almost all use Li Chun.' },
    de: { point: 'Wann das Jahr beginnt', use: 'Mit Li Chun, dem Frühlingsbeginn (um den 4. Februar). Die Monate beginnen an den Sonnenabschnitten (节).', other: 'Manche populären Bücher nehmen das chinesische Neujahr. Die Schulen der Fliegenden Sterne nehmen fast alle Li Chun.' } },
  { id: 'replacement',
    en: { point: 'Replacement stars (替卦)', use: 'Used within 3° of the edge of a mountain, at the edges where the published table uses them: towards a neighbouring mountain of the other yin/yang, or across a palace line. When the star to be replaced is the 5, it stays the 5. You can switch them off for each home.', other: 'Some schools never use them; some use them at every edge or from a different distance; some also replace the 5.' },
    de: { point: 'Ersatzsterne (替卦)', use: 'Verwendet innerhalb von 3° am Rand eines Berges, an den Rändern, an denen die veröffentlichte Tabelle sie verwendet: zu einem Nachbarberg mit anderem Yin/Yang hin oder über eine Palastgrenze. Ist der zu ersetzende Stern die 5, bleibt es die 5. Sie lassen sich für jede Wohnung ausschalten.', other: 'Manche Schulen verwenden sie nie, manche an jedem Rand oder ab einem anderen Abstand; manche ersetzen auch die 5.' } },
  { id: 'void',
    en: { point: 'Void lines (空亡)', use: 'A warning within 1.5° of the line between two mountains or two palaces.', other: 'Schools draw this zone with different widths, some up to 3°.' },
    de: { point: 'Leere Linien (空亡)', use: 'Eine Warnung innerhalb von 1,5° an der Linie zwischen zwei Bergen oder zwei Palästen.', other: 'Die Schulen ziehen diese Zone unterschiedlich breit, manche bis 3°.' } },
];

// Spanish (content/es/sources.js)
import { SCHOOL_ES, SOURCES_ES, CHOICES_ES } from './es/sources.js';
SCHOOL.es = SCHOOL_ES;
SOURCES.forEach((s, i) => {
  const [cite, text] = SOURCES_ES[i];
  if (cite) s.cite = typeof s.cite === 'string' ? { en: s.cite, de: s.cite, es: cite } : { ...s.cite, es: cite };
  s.es = text;
});
for (const c of CHOICES) c.es = CHOICES_ES[c.id];

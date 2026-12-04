// Texts for the "This year" page: what the tradition associates with each annual star and with the year's
// afflictions. Written for the app in plain language; wording follows the check list in CONTENT_REVIEW.md of the other
// Academy apps ("the tradition associates…", no promises, no fear). Sources: to be listed in SOURCES.md.

/** Annual stars, 1–9. good: traditionally regarded as favourable (in Period 9), bad: as difficult, mixed: depends. */
export const ANNUAL_STARS = [
  null,
  { kind: 'good',
    en: { title: 'Water – career and new beginnings', text: 'The star of the coming Period 1. The tradition associates it with career, travel and fresh starts. A good area for a desk or for beginning something new.' },
    de: { title: 'Wasser – Beruf und Neubeginn', text: 'Der Stern der kommenden Periode 1. Die Tradition verbindet ihn mit Beruf, Reisen und Neuanfängen. Ein guter Bereich für einen Schreibtisch oder um etwas Neues zu beginnen.' } },
  { kind: 'bad',
    en: { title: 'Earth – health, in the tradition the illness star', text: 'Traditionally linked with illness and tiredness. Keep the area quiet: no renovation, no digging. Metal (brass, a metal bowl) is the traditional way to weaken it. A health problem belongs with a doctor, not with feng shui.' },
    de: { title: 'Erde – Gesundheit, in der Tradition der Krankheitsstern', text: 'Traditionell mit Krankheit und Erschöpfung verbunden. Den Bereich ruhig halten: nicht renovieren, nicht graben. Metall (Messing, eine Metallschale) ist das traditionelle Mittel, um ihn zu schwächen. Ein gesundheitliches Problem gehört zum Arzt, nicht zum Feng Shui.' } },
  { kind: 'bad',
    en: { title: 'Wood – arguments and disputes', text: 'Associated with quarrels, gossip and disputes. Not the best place for meetings or difficult talks. The tradition calms it with red and fire colours.' },
    de: { title: 'Holz – Streit und Auseinandersetzungen', text: 'Wird mit Streit, Gerede und Konflikten verbunden. Nicht der beste Ort für Besprechungen oder schwierige Gespräche. Die Tradition beruhigt ihn mit Rot und Feuerfarben.' } },
  { kind: 'good',
    en: { title: 'Wood – study, writing and romance', text: 'The star of learning, writing and creativity, and of romance. A good area for studying or a desk.' },
    de: { title: 'Holz – Lernen, Schreiben und Romantik', text: 'Der Stern des Lernens, Schreibens und der Kreativität, auch der Romantik. Ein guter Bereich zum Lernen oder für einen Schreibtisch.' } },
  { kind: 'bad',
    en: { title: 'Earth – the Five Yellow, the most difficult annual star', text: 'Traditionally the star of obstacles and misfortune. The classic advice: do not renovate, dig or start building work in this area during the year, and keep it calm. Metal is used to weaken it.' },
    de: { title: 'Erde – die Fünf Gelb, der schwierigste Jahresstern', text: 'Traditionell der Stern der Hindernisse und des Unglücks. Der klassische Rat: in diesem Bereich im Laufe des Jahres nicht renovieren, graben oder Bauarbeiten beginnen, und ihn ruhig halten. Metall wird verwendet, um ihn zu schwächen.' } },
  { kind: 'good',
    en: { title: 'Metal – authority and helpful people', text: 'Associated with leadership, discipline and support from mentors. A good area for a study or office.' },
    de: { title: 'Metall – Autorität und hilfreiche Menschen', text: 'Wird mit Führung, Disziplin und Unterstützung durch Förderer verbunden. Ein guter Bereich für ein Arbeitszimmer oder Büro.' } },
  { kind: 'bad',
    en: { title: 'Metal – loss and sharp words', text: 'Out of its time since Period 7 ended. Traditionally linked with loss, theft and harsh words. Still water (a bowl of water) is the traditional way to drain it.' },
    de: { title: 'Metall – Verlust und scharfe Worte', text: 'Seit dem Ende von Periode 7 nicht mehr zeitgemäß. Traditionell mit Verlust, Diebstahl und harten Worten verbunden. Ruhiges Wasser (eine Schale Wasser) ist das traditionelle Mittel, um ihn abzuleiten.' } },
  { kind: 'mixed',
    en: { title: 'Earth – wealth and property, now retreating', text: 'The star of the past Period 8, associated with wealth and property. In Period 9 it is retreating, but as an annual star the tradition still regards it as supportive.' },
    de: { title: 'Erde – Wohlstand und Besitz, jetzt im Rückzug', text: 'Der Stern der vergangenen Periode 8, verbunden mit Wohlstand und Besitz. In Periode 9 zieht er sich zurück, als Jahresstern gilt er in der Tradition aber weiterhin als unterstützend.' } },
  { kind: 'good',
    en: { title: 'Fire – the star of Period 9: joy and recognition', text: 'The ruling star of the current period (2024–2043). Associated with celebrations, recognition and good news. A lively area: a good place for the living room or for gatherings.' },
    de: { title: 'Feuer – der Stern der Periode 9: Freude und Anerkennung', text: 'Der herrschende Stern der aktuellen Periode (2024–2043). Wird mit Festen, Anerkennung und guten Nachrichten verbunden. Ein lebendiger Bereich: gut für das Wohnzimmer oder für Zusammenkünfte.' } },
];

export const AFFLICTIONS = {
  taiSui: {
    en: { title: 'Tai Sui (Grand Duke of the year)', text: 'The direction of the year\'s ruling branch. The tradition advises not to face it directly for long (for example at a desk) and not to renovate or dig there.' },
    de: { title: 'Tai Sui (Großherzog des Jahres)', text: 'Die Richtung des herrschenden Erdzweigs des Jahres. Die Tradition rät, ihr nicht lange direkt gegenüberzusitzen (etwa am Schreibtisch) und dort nicht zu renovieren oder zu graben.' } },
  yearBreaker: {
    en: { title: 'Year Breaker (Sui Po)', text: 'The direction opposite the Tai Sui. The tradition advises against starting renovation or building work there.' },
    de: { title: 'Jahresbrecher (Sui Po)', text: 'Die Richtung gegenüber dem Tai Sui. Die Tradition rät, dort keine Renovierung oder Bauarbeiten zu beginnen.' } },
  threeKillings: {
    en: { title: 'Three Killings (San Sha)', text: 'A whole palace (three mountains). The traditional advice: sit facing it rather than with your back to it, and don\'t start renovation there.' },
    de: { title: 'Drei Tötungen (San Sha)', text: 'Ein ganzer Palast (drei Berge). Der traditionelle Rat: mit dem Gesicht zu dieser Richtung sitzen statt mit dem Rücken, und dort keine Renovierung beginnen.' } },
};

// Spanish (content/es/year.js)
import { STARS_ES, AFFLICTIONS_ES } from './es/year.js';
ANNUAL_STARS.forEach((s, i) => { if (s) s.es = STARS_ES[i]; });
for (const k of Object.keys(AFFLICTIONS)) AFFLICTIONS[k].es = AFFLICTIONS_ES[k];

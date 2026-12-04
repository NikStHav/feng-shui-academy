// Texts for "My home": the formations of a natal chart and the warnings about the measurement. Written for the app
// in plain language, following the wording check list ("the tradition regards…", no promises). Sources: SOURCES.md.

export const FORMATIONS = {
  'wang-shan-wang-shui': {
    en: { title: 'Prosperous mountain, prosperous water (旺山旺水)', text: 'The period\'s mountain star is at the back of the home and its water star at the front. The tradition regards this as the best arrangement: support behind, activity in front.' },
    de: { title: 'Blühender Berg, blühendes Wasser (旺山旺水)', text: 'Der Bergstern der Periode steht an der Rückseite der Wohnung, ihr Wasserstern an der Vorderseite. Die Tradition hält das für die beste Anordnung: Halt im Rücken, Aktivität vorne.' } },
  'shang-shan-xia-shui': {
    en: { title: 'Mountain up, water down (上山下水)', text: 'Reversed: the period\'s mountain star is at the front and its water star at the back. The tradition regards this as the most difficult arrangement and works with the surroundings to correct it: water or open space behind, something solid in front.' },
    de: { title: 'Berg hinauf, Wasser hinab (上山下水)', text: 'Umgekehrt: Der Bergstern der Periode steht vorne, ihr Wasserstern hinten. Die Tradition hält das für die schwierigste Anordnung und gleicht sie mit der Umgebung aus: Wasser oder freier Raum hinten, etwas Festes vorne.' } },
  'double-sitting': {
    en: { title: 'Double stars at the sitting (雙星到坐)', text: 'Both stars of the period are at the back of the home. The tradition sees this as supportive for health and relationships when there is support behind, and suggests some open space or water at the back as well.' },
    de: { title: 'Doppelsterne an der Sitzseite (雙星到坐)', text: 'Beide Sterne der Periode stehen an der Rückseite. Die Tradition sieht das als förderlich für Gesundheit und Beziehungen, wenn es hinten Halt gibt, und empfiehlt dort zusätzlich etwas freien Raum oder Wasser.' } },
  'double-facing': {
    en: { title: 'Double stars at the facing (雙星到向)', text: 'Both stars of the period are at the front of the home. The tradition sees this as supportive for wealth and activity when the front is open, and suggests something solid in the front area too, for the mountain star.' },
    de: { title: 'Doppelsterne an der Vorderseite (雙星到向)', text: 'Beide Sterne der Periode stehen an der Vorderseite. Die Tradition sieht das als förderlich für Wohlstand und Aktivität, wenn die Vorderseite offen ist, und empfiehlt dort für den Bergstern zusätzlich etwas Festes.' } },
  'ten-mountain': {
    en: { title: 'Combination of ten, mountain (合十)', text: 'In every palace the mountain star and the period star add up to ten. The tradition regards this as harmonious; it softens a difficult chart.' },
    de: { title: 'Zehner-Kombination, Berg (合十)', text: 'In jedem Palast ergeben Bergstern und Periodenstern zusammen zehn. Die Tradition hält das für harmonisch; es mildert eine schwierige Karte.' } },
  'ten-water': {
    en: { title: 'Combination of ten, water (合十)', text: 'In every palace the water star and the period star add up to ten. The tradition regards this as harmonious; it softens a difficult chart.' },
    de: { title: 'Zehner-Kombination, Wasser (合十)', text: 'In jedem Palast ergeben Wasserstern und Periodenstern zusammen zehn. Die Tradition hält das für harmonisch; es mildert eine schwierige Karte.' } },
  'pearl-string': {
    en: { title: 'Pearl string (連珠三般卦)', text: 'In every palace the three stars follow each other (like 7-8-9). A rare, special formation that the tradition regards as linking the whole home.' },
    de: { title: 'Perlenschnur (連珠三般卦)', text: 'In jedem Palast folgen die drei Sterne aufeinander (etwa 7-8-9). Eine seltene, besondere Formation, die nach der Tradition die ganze Wohnung verbindet.' } },
  'parent-string': {
    en: { title: 'Parent string (父母三般卦)', text: 'In every palace the three stars are 1-4-7, 2-5-8 or 3-6-9. A rare, special formation that the tradition regards as favourable across the periods.' },
    de: { title: 'Elternschnur (父母三般卦)', text: 'In jedem Palast sind die drei Sterne 1-4-7, 2-5-8 oder 3-6-9. Eine seltene, besondere Formation, die die Tradition über die Perioden hinweg als günstig ansieht.' } },
  'fu-yin-mountain': {
    en: { title: 'Fu Yin in the mountain chart (伏吟)', text: 'The 5 is in the centre of the mountain chart and the stars repeat the Lo Shu. The tradition regards this as stagnant and difficult.' },
    de: { title: 'Fu Yin in den Bergsternen (伏吟)', text: 'Die 5 steht in der Mitte der Bergsterne, und die Sterne wiederholen das Lo Shu. Die Tradition hält das für stockend und schwierig.' } },
  'fu-yin-water': {
    en: { title: 'Fu Yin in the water chart (伏吟)', text: 'The 5 is in the centre of the water chart and the stars repeat the Lo Shu. The tradition regards this as stagnant and difficult.' },
    de: { title: 'Fu Yin in den Wassersternen (伏吟)', text: 'Die 5 steht in der Mitte der Wassersterne, und die Sterne wiederholen das Lo Shu. Die Tradition hält das für stockend und schwierig.' } },
  'fan-yin-mountain': {
    en: { title: 'Fan Yin in the mountain chart (反吟)', text: 'The 5 is in the centre of the mountain chart and flies backward, against the Lo Shu. The tradition regards this as difficult: sudden reversals.' },
    de: { title: 'Fan Yin in den Bergsternen (反吟)', text: 'Die 5 steht in der Mitte der Bergsterne und fliegt rückwärts, gegen das Lo Shu. Die Tradition hält das für schwierig: plötzliche Umschwünge.' } },
  'fan-yin-water': {
    en: { title: 'Fan Yin in the water chart (反吟)', text: 'The 5 is in the centre of the water chart and flies backward, against the Lo Shu. The tradition regards this as difficult: sudden reversals.' },
    de: { title: 'Fan Yin in den Wassersternen (反吟)', text: 'Die 5 steht in der Mitte der Wassersterne und fliegt rückwärts, gegen das Lo Shu. Die Tradition hält das für schwierig: plötzliche Umschwünge.' } },
};

export const WARNINGS = {
  'major-void': {
    en: 'The facing lies on the line between two palaces (大空亡). The tradition regards the chart as unreliable here. Measure again from several places; if the reading stays on the line, Flying Stars cannot read this home clearly.',
    de: 'Die Ausrichtung liegt auf der Linie zwischen zwei Palästen (大空亡). Die Tradition hält die Karte hier für unzuverlässig. Messen Sie an mehreren Stellen erneut; bleibt der Wert auf der Linie, lässt sich die Wohnung mit den Fliegenden Sternen nicht klar deuten.' },
  'minor-void': {
    en: 'The facing is close to the line between two mountains (小空亡). Measure again: a few degrees can change the chart.',
    de: 'Die Ausrichtung liegt nahe der Linie zwischen zwei Bergen (小空亡). Messen Sie noch einmal: Wenige Grad können die Karte ändern.' },
  replaced: {
    en: 'The facing is within 3° of the edge of its mountain, on a side where the tradition uses replacement stars (替卦), so the chart uses them. Not every school does this; you can turn it off when you edit the home.',
    de: 'Die Ausrichtung liegt innerhalb von 3° am Rand ihres Berges, auf einer Seite, an der die Tradition Ersatzsterne (替卦) verwendet, daher nutzt die Karte sie. Nicht jede Schule tut das; Sie können es beim Bearbeiten der Wohnung ausschalten.' },
};

// Spanish (content/es/home.js)
import { FORMATIONS_ES, WARNINGS_ES } from './es/home.js';
for (const k of Object.keys(FORMATIONS)) FORMATIONS[k].es = FORMATIONS_ES[k];
for (const k of Object.keys(WARNINGS)) WARNINGS[k].es = WARNINGS_ES[k];

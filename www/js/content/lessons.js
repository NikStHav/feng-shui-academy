// The course, lessons 1–6 (free; the web launch). Each lesson: { id, n, zh, en: {…}, de: {…} } with title, summary,
// body (HTML; <div data-diagram="…"></div> is replaced by an interactive picture from diagrams.js) and a short quiz:
// { q, opts, a (index of the right option), ex (explanation) }.
// Written for the app in plain language, following the wording check list; sources go into SOURCES.md.
// Lessons 7–16 are listed in COMING (PLAN.md §4) until they are written.

export const LESSONS = [
  { id: 'what', n: 1, zh: '風水',
    en: { title: 'What feng shui is – and isn\'t', summary: 'Qi, the two schools, sitting and facing',
      body: `<p><b>Feng shui</b> (風水, <i>fēng shuǐ</i>) means “wind and water”. The name comes from one of the oldest texts on the subject, the <i>Book of Burial</i> (葬書) attributed to Guo Pu (4th century): <i>“Qi rides the wind and scatters; it is held where it meets water.”</i></p>
<p><b>Qi</b> (氣) is the central idea: the life force or energy that moves through the land, through buildings and through people. Feng shui asks where qi gathers, where it rushes past and where it stagnates – and how a home can be arranged so that the people in it are supported.</p>
<h3>Two schools, one practice</h3>
<ul><li><b>Form school</b> (巒頭, <i>luán tóu</i>, “mountain heads”): reads the landscape and the building – hills, water, roads, neighbouring buildings, the shape of the rooms. It is the oldest part.</li>
<li><b>Compass school</b> (理氣, <i>lǐ qì</i>, “the pattern of qi”): reads directions and time with the compass. <b>Flying Stars</b> (玄空飛星), the method of this course, belongs here, and so does <b>Eight Mansions</b> (八宅).</li></ul>
<p>Practitioners use both. A classic saying puts it this way: <i>form is the body, the compass is how it works</i> (巒頭為體，理氣為用). A chart never replaces a look at the real place.</p>
<h3>Sitting and facing</h3>
<p>Every building has a <b>facing</b> (向, <i>xiàng</i>) – the front, where it receives qi, usually the side with the main entrance and the street – and a <b>sitting</b> (坐, <i>zuò</i>), the back, which gives support. Everything in Flying Stars starts from this one direction.</p>
<div data-diagram="sit-face"></div>
<p class="tip">For a flat, schools differ: most take the facing of the whole building (its main entrance side); some take the side of the flat with the most light and openness, such as the balcony. This course uses the building's facing and mentions the other view where it matters.</p>
<h3>What feng shui isn't</h3>
<p>It isn't interior decoration, and it isn't a shop for lucky charms. Many “cures” sold in its name are modern marketing. The traditional practice is about the place, the direction and the time – and about how you use your rooms.</p>
<p class="note">Feng shui is traditional knowledge for learning and reflection. It doesn't replace a building survey, a doctor or professional advice.</p>`,
      quiz: [
        { q: 'What does “feng shui” mean literally?', opts: ['Earth and sky', 'Wind and water', 'Light and shadow', 'Mountain and river'], a: 1, ex: '風 is wind, 水 is water – from the old saying that qi scatters with the wind and is held by water.' },
        { q: 'Which school does Flying Stars belong to?', opts: ['Form school', 'Compass school', 'Neither', 'Both equally'], a: 1, ex: 'Flying Stars reads directions and time with the compass: compass school (理氣).' },
        { q: 'What is the “facing” of a building?', opts: ['The side with the most windows', 'The back that gives support', 'The front, where it receives qi', 'The direction of magnetic north'], a: 2, ex: 'The facing (向) is the front – usually the main entrance and street side. The sitting (坐) is the back.' },
      ] },
    de: { title: 'Was Feng Shui ist – und was nicht', summary: 'Qi, die zwei Schulen, Sitz und Front',
      body: `<p><b>Feng Shui</b> (風水, <i>fēng shuǐ</i>) heißt „Wind und Wasser“. Der Name stammt aus einem der ältesten Texte dazu, dem <i>Buch der Begräbnisse</i> (葬書), das Guo Pu (4. Jahrhundert) zugeschrieben wird: <i>„Das Qi reitet auf dem Wind und zerstreut sich; wo es auf Wasser trifft, wird es gehalten.“</i></p>
<p><b>Qi</b> (氣) ist der zentrale Begriff: die Lebenskraft oder Energie, die durch die Landschaft, durch Gebäude und durch Menschen fließt. Feng Shui fragt, wo sich Qi sammelt, wo es vorbeirauscht und wo es stockt – und wie eine Wohnung so eingerichtet werden kann, dass sie die Menschen darin stützt.</p>
<h3>Zwei Schulen, eine Praxis</h3>
<ul><li><b>Formschule</b> (巒頭, <i>luán tóu</i>, „Bergköpfe“): liest die Landschaft und das Gebäude – Hügel, Wasser, Straßen, Nachbargebäude, die Form der Räume. Sie ist der älteste Teil.</li>
<li><b>Kompassschule</b> (理氣, <i>lǐ qì</i>, „das Muster des Qi“): liest Richtungen und Zeit mit dem Kompass. Die <b>Fliegenden Sterne</b> (玄空飛星), die Methode dieses Kurses, gehören dazu, ebenso die <b>Acht Häuser</b> (八宅).</li></ul>
<p>In der Praxis nutzt man beide. Ein klassischer Satz sagt: <i>Die Form ist der Körper, der Kompass seine Wirkungsweise</i> (巒頭為體，理氣為用). Eine Karte ersetzt nie den Blick auf den tatsächlichen Ort.</p>
<h3>Sitz und Front</h3>
<p>Jedes Gebäude hat eine <b>Front</b> (向, <i>xiàng</i>) – die Vorderseite, an der es Qi empfängt, meist die Seite mit dem Haupteingang und der Straße – und einen <b>Sitz</b> (坐, <i>zuò</i>), die Rückseite, die Halt gibt. Alles in den Fliegenden Sternen beginnt mit dieser einen Richtung.</p>
<div data-diagram="sit-face"></div>
<p class="tip">Bei einer Wohnung in einem Mehrfamilienhaus unterscheiden sich die Schulen: Die meisten nehmen die Front des ganzen Gebäudes (die Seite des Haupteingangs), manche die hellste und offenste Seite der Wohnung, etwa den Balkon. Dieser Kurs nimmt die Front des Gebäudes und nennt die andere Sicht, wo sie wichtig ist.</p>
<h3>Was Feng Shui nicht ist</h3>
<p>Es ist keine Innendekoration und kein Laden für Glücksbringer. Viele „Heilmittel“, die unter seinem Namen verkauft werden, sind modernes Marketing. Die traditionelle Praxis handelt vom Ort, der Richtung und der Zeit – und davon, wie Sie Ihre Räume nutzen.</p>
<p class="note">Feng Shui ist traditionelles Wissen zum Lernen und Nachdenken. Es ersetzt kein Bausachverständigengutachten, keinen Arzt und keinen fachlichen Rat.</p>`,
      quiz: [
        { q: 'Was bedeutet „Feng Shui“ wörtlich?', opts: ['Erde und Himmel', 'Wind und Wasser', 'Licht und Schatten', 'Berg und Fluss'], a: 1, ex: '風 ist Wind, 水 ist Wasser – nach dem alten Satz, dass sich Qi mit dem Wind zerstreut und vom Wasser gehalten wird.' },
        { q: 'Zu welcher Schule gehören die Fliegenden Sterne?', opts: ['Formschule', 'Kompassschule', 'Zu keiner', 'Zu beiden gleich'], a: 1, ex: 'Die Fliegenden Sterne lesen Richtungen und Zeit mit dem Kompass: Kompassschule (理氣).' },
        { q: 'Was ist die „Front“ eines Gebäudes?', opts: ['Die Seite mit den meisten Fenstern', 'Die Rückseite, die Halt gibt', 'Die Vorderseite, an der es Qi empfängt', 'Die Richtung des magnetischen Nordens'], a: 2, ex: 'Die Front (向) ist die Vorderseite – meist Haupteingang und Straßenseite. Der Sitz (坐) ist die Rückseite.' },
      ] } },

  { id: 'elements', n: 2, zh: '五行',
    en: { title: 'Yin and yang and the five elements', summary: 'Producing, controlling and weakening',
      body: `<p>Two ideas run through all of Chinese metaphysics, and feng shui uses both all the time.</p>
<h3>Yin and yang</h3>
<p><b>Yin</b> (陰) is the shaded side of the hill: still, receptive, dark, quiet. <b>Yang</b> (陽) is the sunny side: active, bright, moving. Neither is good or bad – a bedroom wants more yin, a living room more yang. In Flying Stars yin and yang also decide whether a star flies <b>forward or backward</b> through the house (lesson 11).</p>
<h3>The five elements</h3>
<p>The <b>five elements</b> (五行, <i>wǔ xíng</i>, better “five phases”) are <b>Wood, Fire, Earth, Metal and Water</b>. Each of the nine stars belongs to one of them, and so does each direction. Tap the buttons to see how they relate:</p>
<div data-diagram="elements"></div>
<ul><li><b>Producing</b> (生): Wood feeds Fire, Fire makes Earth (ash), Earth bears Metal, Metal carries Water (condensation), Water nourishes Wood.</li>
<li><b>Controlling</b> (剋): Wood breaks Earth, Earth dams Water, Water puts out Fire, Fire melts Metal, Metal cuts Wood.</li>
<li><b>Weakening</b> (洩): what an element produces drains it. Fire weakens Wood, Metal weakens Earth, Water weakens Metal.</li></ul>
<h3>Why it matters in the home</h3>
<p>The traditional way of handling a difficult star is gentle: you don't fight it, you <b>weaken</b> it. The 2 and the 5 are Earth stars, so the tradition uses <b>Metal</b> (brass, a metal bowl), which Earth produces and which therefore drains it. Fire would feed them – the classic mistake is a red lamp in the area of the 5 Yellow. A good star, on the other hand, is supported with the element that produces it.</p>
<p class="tip">The five elements are the core of BaZi, the Chinese birth chart, as well. BaZi Academy teaches them in depth.</p>`,
      quiz: [
        { q: 'Which element produces Fire?', opts: ['Water', 'Wood', 'Metal', 'Earth'], a: 1, ex: 'Wood feeds Fire in the producing cycle.' },
        { q: 'The 5 Yellow is an Earth star. Which element weakens it in the traditional way?', opts: ['Fire', 'Wood', 'Metal', 'Water'], a: 2, ex: 'Earth produces Metal, so Metal drains Earth. Fire would feed it.' },
        { q: 'Which element controls Water?', opts: ['Earth', 'Fire', 'Wood', 'Metal'], a: 0, ex: 'Earth dams Water.' },
      ] },
    de: { title: 'Yin und Yang und die fünf Elemente', summary: 'Hervorbringen, Kontrollieren und Schwächen',
      body: `<p>Zwei Gedanken ziehen sich durch die ganze chinesische Metaphysik, und Feng Shui verwendet beide ständig.</p>
<h3>Yin und Yang</h3>
<p><b>Yin</b> (陰) ist die Schattenseite des Hügels: still, empfangend, dunkel, ruhig. <b>Yang</b> (陽) ist die Sonnenseite: aktiv, hell, bewegt. Keines ist gut oder schlecht – ein Schlafzimmer braucht mehr Yin, ein Wohnzimmer mehr Yang. Bei den Fliegenden Sternen entscheiden Yin und Yang außerdem, ob ein Stern <b>vorwärts oder rückwärts</b> durch das Haus fliegt (Lektion 11).</p>
<h3>Die fünf Elemente</h3>
<p>Die <b>fünf Elemente</b> (五行, <i>wǔ xíng</i>, genauer „fünf Wandlungsphasen“) sind <b>Holz, Feuer, Erde, Metall und Wasser</b>. Jeder der neun Sterne gehört zu einem von ihnen, ebenso jede Himmelsrichtung. Tippen Sie auf die Schaltflächen, um ihre Beziehungen zu sehen:</p>
<div data-diagram="elements"></div>
<ul><li><b>Hervorbringen</b> (生): Holz nährt Feuer, Feuer erzeugt Erde (Asche), Erde birgt Metall, Metall trägt Wasser (Kondensation), Wasser nährt Holz.</li>
<li><b>Kontrollieren</b> (剋): Holz bricht Erde, Erde staut Wasser, Wasser löscht Feuer, Feuer schmilzt Metall, Metall schneidet Holz.</li>
<li><b>Schwächen</b> (洩): Was ein Element hervorbringt, zehrt es aus. Feuer schwächt Holz, Metall schwächt Erde, Wasser schwächt Metall.</li></ul>
<h3>Warum das in der Wohnung wichtig ist</h3>
<p>Der traditionelle Umgang mit einem schwierigen Stern ist sanft: Man bekämpft ihn nicht, man <b>schwächt</b> ihn. Die 2 und die 5 sind Erdsterne, deshalb verwendet die Tradition <b>Metall</b> (Messing, eine Metallschale), das die Erde hervorbringt und das sie deshalb auszehrt. Feuer würde sie nähren – der klassische Fehler ist eine rote Lampe im Bereich der 5 Gelb. Einen guten Stern dagegen stützt man mit dem Element, das ihn hervorbringt.</p>
<p class="tip">Die fünf Elemente sind auch der Kern von BaZi, dem chinesischen Geburtshoroskop. BaZi Academy behandelt sie ausführlich.</p>`,
      quiz: [
        { q: 'Welches Element bringt Feuer hervor?', opts: ['Wasser', 'Holz', 'Metall', 'Erde'], a: 1, ex: 'Im Hervorbringungszyklus nährt Holz das Feuer.' },
        { q: 'Die 5 Gelb ist ein Erdstern. Welches Element schwächt sie auf traditionelle Weise?', opts: ['Feuer', 'Holz', 'Metall', 'Wasser'], a: 2, ex: 'Erde bringt Metall hervor, also zehrt Metall die Erde aus. Feuer würde sie nähren.' },
        { q: 'Welches Element kontrolliert Wasser?', opts: ['Erde', 'Feuer', 'Holz', 'Metall'], a: 0, ex: 'Erde staut Wasser.' },
      ] } },

  { id: 'bagua', n: 3, zh: '八卦',
    en: { title: 'The eight trigrams and the Later Heaven Bagua', summary: 'Eight directions, eight trigrams, eight family members',
      body: `<p>A <b>trigram</b> (卦, <i>guà</i>) is a stack of three lines, each solid (yang) or broken (yin). There are exactly eight, and in feng shui each one stands for a direction.</p>
<p>The arrangement used for directions is the <b>Later Heaven Bagua</b> (後天八卦), traditionally linked to King Wen of Zhou. It describes the world in motion – the seasons and the course of the day: Fire in the South (noon, summer), Water in the North (midnight, winter), Thunder in the East (morning, spring), Lake in the West (evening, autumn). Tap a trigram:</p>
<div data-diagram="bagua"></div>
<h3>The trigram family</h3>
<p>Each trigram is also a member of a family: Heaven ☰ the father, Earth ☷ the mother, and three sons and three daughters. The traditional reading of a home sometimes connects a direction with the family member of its trigram – the Northwest with the father, the Southwest with the mother.</p>
<h3>The numbers</h3>
<p>Each direction also has a number, from the Lo Shu square of the next lesson: North 1, Southwest 2, East 3, Southeast 4, the centre 5, Northwest 6, West 7, Northeast 8, South 9. These numbers are the <b>nine stars</b> – and their “home” palaces.</p>
<p class="tip">There is also an <b>Earlier Heaven</b> arrangement (先天八卦), with Heaven in the South and Earth in the North. It describes the ideal order and is used in other methods. For directions in the home, feng shui uses the Later Heaven arrangement. I Ching Academy explains both.</p>`,
      quiz: [
        { q: 'Which trigram stands in the South in the Later Heaven Bagua?', opts: ['Kan, Water', 'Li, Fire', 'Qian, Heaven', 'Zhen, Thunder'], a: 1, ex: 'Li ☲, Fire, is in the South: noon and summer.' },
        { q: 'What is the Lo Shu number of the Northwest?', opts: ['2', '4', '6', '8'], a: 2, ex: 'Northwest is Qian, Heaven, with the number 6.' },
        { q: 'Which family member is the trigram Kun ☷, Earth?', opts: ['The father', 'The eldest son', 'The mother', 'The youngest daughter'], a: 2, ex: 'Kun, three yin lines, is the mother. Its direction is the Southwest.' },
      ] },
    de: { title: 'Die acht Trigramme und das Bagua des Späteren Himmels', summary: 'Acht Richtungen, acht Trigramme, acht Familienmitglieder',
      body: `<p>Ein <b>Trigramm</b> (卦, <i>guà</i>) besteht aus drei übereinanderliegenden Linien, jede durchgezogen (Yang) oder unterbrochen (Yin). Es gibt genau acht, und im Feng Shui steht jedes für eine Himmelsrichtung.</p>
<p>Die Anordnung für die Richtungen ist das <b>Bagua des Späteren Himmels</b> (後天八卦), traditionell mit König Wen von Zhou verbunden. Es beschreibt die Welt in Bewegung – die Jahreszeiten und den Lauf des Tages: Feuer im Süden (Mittag, Sommer), Wasser im Norden (Mitternacht, Winter), Donner im Osten (Morgen, Frühling), See im Westen (Abend, Herbst). Tippen Sie auf ein Trigramm:</p>
<div data-diagram="bagua"></div>
<h3>Die Trigramm-Familie</h3>
<p>Jedes Trigramm ist auch ein Familienmitglied: der Himmel ☰ der Vater, die Erde ☷ die Mutter, dazu drei Söhne und drei Töchter. Die traditionelle Deutung einer Wohnung verbindet manchmal eine Richtung mit dem Familienmitglied ihres Trigramms – den Nordwesten mit dem Vater, den Südwesten mit der Mutter.</p>
<h3>Die Zahlen</h3>
<p>Jede Richtung hat außerdem eine Zahl aus dem Lo-Shu-Quadrat der nächsten Lektion: Norden 1, Südwesten 2, Osten 3, Südosten 4, die Mitte 5, Nordwesten 6, Westen 7, Nordosten 8, Süden 9. Diese Zahlen sind die <b>neun Sterne</b> – und ihre „Heimat“-Paläste.</p>
<p class="tip">Es gibt auch die Anordnung des <b>Früheren Himmels</b> (先天八卦) mit dem Himmel im Süden und der Erde im Norden. Sie beschreibt die ideale Ordnung und wird in anderen Methoden verwendet. Für die Richtungen in der Wohnung nutzt Feng Shui den Späteren Himmel. I Ching Academy erklärt beide.</p>`,
      quiz: [
        { q: 'Welches Trigramm steht im Bagua des Späteren Himmels im Süden?', opts: ['Kan, Wasser', 'Li, Feuer', 'Qian, Himmel', 'Zhen, Donner'], a: 1, ex: 'Li ☲, Feuer, steht im Süden: Mittag und Sommer.' },
        { q: 'Welche Lo-Shu-Zahl hat der Nordwesten?', opts: ['2', '4', '6', '8'], a: 2, ex: 'Der Nordwesten ist Qian, der Himmel, mit der Zahl 6.' },
        { q: 'Welches Familienmitglied ist das Trigramm Kun ☷, Erde?', opts: ['Der Vater', 'Der älteste Sohn', 'Die Mutter', 'Die jüngste Tochter'], a: 2, ex: 'Kun, drei Yin-Linien, ist die Mutter. Ihre Richtung ist der Südwesten.' },
      ] } },

  { id: 'loshu', n: 4, zh: '洛書',
    en: { title: 'The Lo Shu square and the flight of the stars', summary: 'The magic square and the path every star follows',
      body: `<p>The legend says that Yu the Great, while taming the floods, saw a turtle rise from the river Luo with a pattern of dots on its shell. That pattern is the <b>Lo Shu</b> (洛書, “writing from the Luo”), a square of the numbers 1 to 9:</p>
<div data-diagram="loshu"></div>
<p>Every row, every column and both diagonals add up to <b>15</b>. The 5 sits in the centre; the odd numbers take the four cardinal directions, the even numbers the corners. Traditional Chinese maps put <b>South at the top</b>, so the 9 is drawn at the top – the app lets you choose.</p>
<h3>The flight path</h3>
<p>Now follow the numbers in order: 5 in the centre, then 6, 7, 8, 9, 1, 2, 3, 4. They visit the palaces in a fixed order: <b>centre → Northwest → West → Northeast → South → North → Southwest → East → Southeast</b>. This is the <b>flight path</b> (飛星路線), and it is the heart of Flying Stars.</p>
<p>Put any other number in the centre and let it fly the same path, counting up: that is how every chart in this course is made – the period chart, the annual stars, the monthly stars. Counting <b>down</b> instead gives a backward flight. Try it:</p>
<div data-diagram="flight"></div>
<p class="tip">With 1 in the centre flying forward you get the stars of 2026 – the same grid as on the “This year” screen. With 9 in the centre, those of 2027.</p>`,
      quiz: [
        { q: 'What does every row of the Lo Shu add up to?', opts: ['9', '10', '15', '45'], a: 2, ex: 'Every row, column and diagonal adds up to 15.' },
        { q: 'After the centre, which palace does a star visit first?', opts: ['North', 'Northwest', 'South', 'East'], a: 1, ex: 'The path goes centre → Northwest → West → Northeast → South → North → Southwest → East → Southeast.' },
        { q: '7 is in the centre, flying forward. Which star lands in the Northwest?', opts: ['6', '7', '8', '9'], a: 2, ex: 'Forward means counting up: the Northwest, the first stop, gets 7 + 1 = 8.' },
      ] },
    de: { title: 'Das Lo-Shu-Quadrat und der Flug der Sterne', summary: 'Das magische Quadrat und der Weg, dem jeder Stern folgt',
      body: `<p>Der Legende nach sah Yu der Große, als er die Fluten bändigte, eine Schildkröte aus dem Fluss Luo steigen, mit einem Muster aus Punkten auf ihrem Panzer. Dieses Muster ist das <b>Lo Shu</b> (洛書, „Schrift aus dem Luo“), ein Quadrat der Zahlen 1 bis 9:</p>
<div data-diagram="loshu"></div>
<p>Jede Zeile, jede Spalte und beide Diagonalen ergeben <b>15</b>. Die 5 sitzt in der Mitte; die ungeraden Zahlen besetzen die vier Haupthimmelsrichtungen, die geraden die Ecken. Traditionelle chinesische Karten legen <b>Süden nach oben</b>, deshalb steht die 9 oben – in der App können Sie wählen.</p>
<h3>Die Flugbahn</h3>
<p>Folgen Sie nun den Zahlen der Reihe nach: 5 in der Mitte, dann 6, 7, 8, 9, 1, 2, 3, 4. Sie besuchen die Paläste in fester Reihenfolge: <b>Mitte → Nordwesten → Westen → Nordosten → Süden → Norden → Südwesten → Osten → Südosten</b>. Das ist die <b>Flugbahn</b> (飛星路線), und sie ist das Herz der Fliegenden Sterne.</p>
<p>Setzen Sie eine andere Zahl in die Mitte und lassen Sie sie denselben Weg fliegen, aufwärts zählend: So entsteht jede Karte in diesem Kurs – die Periodenkarte, die Jahressterne, die Monatssterne. Zählt man stattdessen <b>abwärts</b>, fliegt der Stern rückwärts. Probieren Sie es:</p>
<div data-diagram="flight"></div>
<p class="tip">Mit der 1 in der Mitte, vorwärts fliegend, erhalten Sie die Sterne von 2026 – dasselbe Raster wie auf dem Bildschirm „Dieses Jahr“. Mit der 9 in der Mitte die von 2027.</p>`,
      quiz: [
        { q: 'Was ergibt jede Zeile des Lo Shu?', opts: ['9', '10', '15', '45'], a: 2, ex: 'Jede Zeile, Spalte und Diagonale ergibt 15.' },
        { q: 'Welchen Palast besucht ein Stern nach der Mitte zuerst?', opts: ['Norden', 'Nordwesten', 'Süden', 'Osten'], a: 1, ex: 'Der Weg führt Mitte → Nordwesten → Westen → Nordosten → Süden → Norden → Südwesten → Osten → Südosten.' },
        { q: 'Die 7 steht in der Mitte und fliegt vorwärts. Welcher Stern landet im Nordwesten?', opts: ['6', '7', '8', '9'], a: 2, ex: 'Vorwärts heißt aufwärts zählen: Der Nordwesten, die erste Station, erhält 7 + 1 = 8.' },
      ] } },

  { id: 'compass', n: 5, zh: '羅盤',
    en: { title: 'The compass and the 24 mountains', summary: 'How the circle is divided – and how to measure your home',
      body: `<p>The feng shui compass, the <b>luopan</b> (羅盤), divides the circle into eight palaces of 45°, and each palace into three <b>mountains</b> (山) of 15°: <b>24 mountains</b> in all. Each has a name – one of the heavenly stems, one of the twelve earthly branches, or, in the four corners, a trigram:</p>
<div data-diagram="ring24"></div>
<p>The three mountains of a palace are counted clockwise as 1, 2 and 3 – South 1 (Bing 丙), South 2 (Wu 午), South 3 (Ding 丁). The facing of a home is always given as one of these 24, because two homes in the same palace can have different charts.</p>
<h3>How to measure</h3>
<ol class="how-to">
<li><b>Find the facing side.</b> Usually the main entrance and the street. If the door is on the side, the facing is still the front of the building.</li>
<li><b>Stand outside</b>, 2–3 steps in front of the facing side, with your back to the building, and hold the compass flat.</li>
<li><b>Keep away from metal</b>: cars, railings, lamp posts, a phone case with a magnet. Steel reinforcement in the building can disturb the needle too, which is why you stand outside.</li>
<li><b>Measure three times</b> at different spots along the front and take the value that repeats.</li></ol>
<p>Feng shui uses <b>magnetic north</b>, the reading of the needle. Don't correct it to true north. A phone compass works, but it can be off by several degrees – compare with a real compass if you can.</p>
<h3>The lines between mountains</h3>
<p>Close to the line between two mountains (小空亡) or between two palaces (大空亡), the tradition regards a chart as unclear. If your reading falls within about 1.5° of such a line, measure again with extra care. The app warns you when this happens.</p>`,
      quiz: [
        { q: 'How many degrees does one mountain cover?', opts: ['5°', '15°', '30°', '45°'], a: 1, ex: '360° / 24 mountains = 15°. Three mountains make a palace of 45°.' },
        { q: 'Which mountain is South 2?', opts: ['Bing 丙', 'Wu 午', 'Ding 丁', 'Zi 子'], a: 1, ex: 'South 1 is Bing, South 2 is Wu (172.5°–187.5°), South 3 is Ding.' },
        { q: 'Where do you stand to measure the facing direction?', opts: ['In the centre of the home', 'At the back door', 'Outside, in front of the facing side, back to the building', 'On the balcony, facing the building'], a: 2, ex: 'Outside, a few steps in front of the facing side, looking away from the building and away from metal.' },
      ] },
    de: { title: 'Der Kompass und die 24 Berge', summary: 'Wie der Kreis geteilt wird – und wie Sie Ihre Wohnung messen',
      body: `<p>Der Feng-Shui-Kompass, das <b>Luopan</b> (羅盤), teilt den Kreis in acht Paläste zu 45° und jeden Palast in drei <b>Berge</b> (山) zu 15°: insgesamt <b>24 Berge</b>. Jeder hat einen Namen – einen der Himmelsstämme, einen der zwölf Erdzweige oder, in den vier Ecken, ein Trigramm:</p>
<div data-diagram="ring24"></div>
<p>Die drei Berge eines Palastes werden im Uhrzeigersinn als 1, 2 und 3 gezählt – Süden 1 (Bing 丙), Süden 2 (Wu 午), Süden 3 (Ding 丁). Die Front einer Wohnung wird immer als einer dieser 24 angegeben, denn zwei Wohnungen im selben Palast können verschiedene Karten haben.</p>
<h3>So messen Sie</h3>
<ol class="how-to">
<li><b>Die Frontseite finden.</b> Meist Haupteingang und Straße. Liegt die Tür seitlich, ist die Front trotzdem die Vorderseite des Gebäudes.</li>
<li><b>Draußen stehen</b>, 2–3 Schritte vor der Frontseite, mit dem Rücken zum Gebäude, den Kompass flach halten.</li>
<li><b>Abstand zu Metall</b>: Autos, Geländer, Laternen, eine Handyhülle mit Magnet. Auch Stahlbewehrung im Gebäude kann die Nadel stören – deshalb steht man draußen.</li>
<li><b>Dreimal messen</b>, an verschiedenen Stellen entlang der Front, und den Wert nehmen, der sich wiederholt.</li></ol>
<p>Feng Shui verwendet den <b>magnetischen Norden</b>, also die Anzeige der Nadel. Korrigieren Sie ihn nicht auf geografisch Nord. Ein Handy-Kompass geht, kann aber um mehrere Grad abweichen – vergleichen Sie wenn möglich mit einem echten Kompass.</p>
<h3>Die Linien zwischen den Bergen</h3>
<p>Nahe der Linie zwischen zwei Bergen (小空亡) oder zwischen zwei Palästen (大空亡) hält die Tradition eine Karte für unklar. Liegt Ihr Wert innerhalb von etwa 1,5° einer solchen Linie, messen Sie besonders sorgfältig nach. Die App warnt Sie, wenn das passiert.</p>`,
      quiz: [
        { q: 'Wie viele Grad umfasst ein Berg?', opts: ['5°', '15°', '30°', '45°'], a: 1, ex: '360° / 24 Berge = 15°. Drei Berge ergeben einen Palast von 45°.' },
        { q: 'Welcher Berg ist Süden 2?', opts: ['Bing 丙', 'Wu 午', 'Ding 丁', 'Zi 子'], a: 1, ex: 'Süden 1 ist Bing, Süden 2 ist Wu (172,5°–187,5°), Süden 3 ist Ding.' },
        { q: 'Wo stehen Sie, um die Ausrichtung zu messen?', opts: ['In der Mitte der Wohnung', 'An der Hintertür', 'Draußen vor der Frontseite, mit dem Rücken zum Gebäude', 'Auf dem Balkon, mit Blick auf das Gebäude'], a: 2, ex: 'Draußen, ein paar Schritte vor der Frontseite, vom Gebäude weg schauend und mit Abstand zu Metall.' },
      ] } },

  { id: 'form', n: 6, zh: '巒頭',
    en: { title: 'Form school: the land around your home', summary: 'The four celestial animals, roads and water, the front door',
      body: `<p>Before any compass, feng shui looks at the place itself. The ideal site in the classics is an armchair: a hill behind, gentle rises on both sides, and an open view to the front.</p>
<h3>The four celestial animals</h3>
<p>Stand in your front door, looking out. The four sides around you are named after four animals:</p>
<div data-diagram="animals"></div>
<ul><li><b>Black Tortoise</b> (玄武), behind: support. A hill, a taller building or a solid row of trees behind the home is regarded as good.</li>
<li><b>Red Phoenix</b> (朱雀), in front: an open space, the <b>bright hall</b> (明堂), where qi can gather before it enters – a front garden, a square, a quiet street. Something low in the distance is ideal.</li>
<li><b>Green Dragon</b> (青龍), on your left: slightly higher than the right side.</li>
<li><b>White Tiger</b> (白虎), on your right: slightly lower, so the tiger stays calm.</li></ul>
<p>In a city, neighbouring buildings take the place of hills. Few homes match the ideal, and that's fine – the picture helps you see what supports a place and what is missing.</p>
<h3>Roads and water</h3>
<p>Roads count as <b>virtual water</b>: they carry qi. A road or river that curves around the home, as if embracing it, is regarded as favourable. A road that points straight at the front door – a T-junction – or a sharp corner of a building aimed at the home is regarded as <b>sha qi</b> (煞氣), cutting energy. The traditional answer is to screen it: a hedge, a wall, a tree.</p>
<h3>The front door</h3>
<p>The front door is the <b>mouth of qi</b> (氣口): where the home breathes in. It should open freely, into a space that isn't cramped, and be easy to find. Clutter, a dead plant or a broken light at the entrance are things the tradition always fixes first.</p>
<p class="tip">Flying Stars builds on this: a good water star needs real openness or water in front of it, a good mountain star needs real support. Lesson 13 shows how chart and land work together.</p>`,
      quiz: [
        { q: 'Which animal stands behind the home?', opts: ['Red Phoenix', 'Green Dragon', 'Black Tortoise', 'White Tiger'], a: 2, ex: 'The Black Tortoise (玄武) is behind: support, ideally a hill or a taller building.' },
        { q: 'Standing in the front door looking out, where is the Green Dragon?', opts: ['In front', 'On your left', 'On your right', 'Behind'], a: 1, ex: 'The Dragon is on your left, the Tiger on your right – seen from the door, looking out.' },
        { q: 'What do roads count as in form school?', opts: ['Mountains', 'Virtual water', 'Sha qi, always', 'Nothing'], a: 1, ex: 'Roads carry qi like water. Curving around the home is good; pointing straight at the door is sha qi.' },
      ] },
    de: { title: 'Formschule: die Umgebung Ihrer Wohnung', summary: 'Die vier Himmelstiere, Straßen und Wasser, die Haustür',
      body: `<p>Vor jedem Kompass schaut Feng Shui auf den Ort selbst. Der ideale Platz in den Klassikern ist ein Lehnstuhl: ein Hügel im Rücken, sanfte Erhebungen zu beiden Seiten und ein freier Blick nach vorn.</p>
<h3>Die vier Himmelstiere</h3>
<p>Stellen Sie sich in Ihre Haustür und schauen Sie hinaus. Die vier Seiten um Sie herum sind nach vier Tieren benannt:</p>
<div data-diagram="animals"></div>
<ul><li><b>Schwarze Schildkröte</b> (玄武), hinten: Halt. Ein Hügel, ein höheres Gebäude oder eine dichte Baumreihe hinter dem Haus gilt als gut.</li>
<li><b>Roter Phönix</b> (朱雀), vorne: ein freier Raum, die <b>helle Halle</b> (明堂), in der sich Qi sammeln kann, bevor es eintritt – ein Vorgarten, ein Platz, eine ruhige Straße. Etwas Niedriges in der Ferne ist ideal.</li>
<li><b>Grüner Drache</b> (青龍), links: etwas höher als die rechte Seite.</li>
<li><b>Weißer Tiger</b> (白虎), rechts: etwas niedriger, damit der Tiger ruhig bleibt.</li></ul>
<p>In der Stadt übernehmen Nachbargebäude die Rolle der Hügel. Wenige Wohnungen entsprechen dem Ideal, und das ist in Ordnung – das Bild hilft zu sehen, was einen Ort stützt und was fehlt.</p>
<h3>Straßen und Wasser</h3>
<p>Straßen gelten als <b>virtuelles Wasser</b>: Sie tragen Qi. Eine Straße oder ein Fluss, der das Haus umschließt, als würde er es umarmen, gilt als günstig. Eine Straße, die direkt auf die Haustür zuläuft – eine T-Kreuzung – oder eine scharfe Gebäudeecke, die auf das Haus zeigt, gilt als <b>Sha Qi</b> (煞氣), schneidende Energie. Die traditionelle Antwort ist, sie abzuschirmen: eine Hecke, eine Mauer, ein Baum.</p>
<h3>Die Haustür</h3>
<p>Die Haustür ist der <b>Mund des Qi</b> (氣口): Hier atmet die Wohnung ein. Sie sollte sich frei öffnen lassen, in einen Raum, der nicht beengt ist, und leicht zu finden sein. Unordnung, eine vertrocknete Pflanze oder eine kaputte Lampe am Eingang behebt die Tradition immer zuerst.</p>
<p class="tip">Die Fliegenden Sterne bauen darauf auf: Ein guter Wasserstern braucht echte Offenheit oder Wasser vor sich, ein guter Bergstern echten Halt. Lektion 13 zeigt, wie Karte und Umgebung zusammenwirken.</p>`,
      quiz: [
        { q: 'Welches Tier steht hinter dem Haus?', opts: ['Roter Phönix', 'Grüner Drache', 'Schwarze Schildkröte', 'Weißer Tiger'], a: 2, ex: 'Die Schwarze Schildkröte (玄武) steht hinten: Halt, am besten ein Hügel oder ein höheres Gebäude.' },
        { q: 'Sie stehen in der Haustür und schauen hinaus. Wo ist der Grüne Drache?', opts: ['Vorne', 'Links', 'Rechts', 'Hinten'], a: 1, ex: 'Der Drache ist links, der Tiger rechts – von der Tür aus gesehen, mit Blick nach draußen.' },
        { q: 'Als was gelten Straßen in der Formschule?', opts: ['Als Berge', 'Als virtuelles Wasser', 'Immer als Sha Qi', 'Als nichts'], a: 1, ex: 'Straßen tragen Qi wie Wasser. Ein Bogen um das Haus ist gut; eine Straße direkt auf die Tür zu ist Sha Qi.' },
      ] } },
];

/** Lessons 7–16, shown in the list until they are written. */
export const COMING = [
  { n: 7, zh: '八宅', en: 'Eight Mansions: the house Kua and your personal Kua', de: 'Acht Häuser: das Kua des Hauses und Ihr persönliches Kua' },
  { n: 8, zh: '三元', en: 'Time: the three cycles and the nine periods', de: 'Zeit: die drei Zyklen und die neun Perioden' },
  { n: 9, zh: '九星', en: 'The nine stars, timely and untimely', de: 'Die neun Sterne, zeitgemäß und unzeitgemäß' },
  { n: 10, zh: '運盤', en: 'Building the chart, step 1: the period star', de: 'Die Karte aufbauen, Schritt 1: der Periodenstern' },
  { n: 11, zh: '山向', en: 'Step 2: mountain and water stars', de: 'Schritt 2: Berg- und Wassersterne' },
  { n: 12, zh: '組合', en: 'Reading the combinations', de: 'Die Kombinationen lesen' },
  { n: 13, zh: '格局', en: 'Special charts', de: 'Besondere Karten' },
  { n: 14, zh: '流年', en: 'Time stars: years, months and the afflictions', de: 'Zeitsterne: Jahre, Monate und die Belastungen' },
  { n: 15, zh: '化解', en: 'Remedies with the five elements', de: 'Ausgleich mit den fünf Elementen' },
  { n: 16, zh: '合參', en: 'Putting it together: reading a home', de: 'Alles zusammen: eine Wohnung deuten' },
];

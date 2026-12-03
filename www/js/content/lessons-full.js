// The full course, lessons 7–16 (part of the one-time purchase in the phone apps; PLAN.md §3, §4). Same structure as
// lessons.js. The sample house of the course: facing South 2 (Wu 午), sitting North 2 (Zi 子), built in Period 8.
// Its chart (mountain-period-water): SE 3-7-4 · S 8-3-8 · SW 1-5-6 · E 2-6-5 · C 4-8-3 · W 6-1-1 · NE 7-2-9 ·
// N 9-4-7 · NW 5-9-2 (double stars at the facing). Plain language, following the wording check list; sources in
// SOURCES.md.

export const FULL_LESSONS = [
  { id: 'mansions', n: 7, zh: '八宅', premium: true,
    en: { title: 'Eight Mansions: the house Kua and your personal Kua', summary: 'East and West groups, your four good directions',
      body: `<p>Before Flying Stars, there is an older and simpler compass method: <b>Eight Mansions</b> (八宅, <i>bā zhái</i>). It doesn't use time at all. It asks two questions: which trigram does the <b>house</b> belong to, and which trigram does each <b>person</b> belong to?</p>
<h3>The house Kua</h3>
<p>The house takes the trigram of its <b>sitting</b> direction. A home that sits North (and faces South) is a <b>Kan house</b> (坎宅), house Kua 1. The sample house of this course sits North 2, so it is a Kan house too.</p>
<h3>Your personal Kua</h3>
<p>Your <b>Kua number</b> (命卦, <i>mìng guà</i>) comes from your year of birth – the solar year, which begins at Li Chun, so a birthday in January counts for the year before. The traditional formula also uses birth sex. A Kua of 5 has no trigram; it becomes 2 for men and 8 for women.</p>
<div data-diagram="kua"></div>
<h3>East and West groups</h3>
<p>The eight Kua numbers form two groups. <b>East group</b>: 1, 3, 4, 9 (North, East, Southeast, South). <b>West group</b>: 2, 6, 7, 8 (Southwest, Northwest, West, Northeast). Your four good directions are always the four of your own group:</p>
<ul><li><b>Sheng Qi</b> (生氣) – vitality and success, the best direction to face when you work.</li>
<li><b>Tian Yi</b> (天醫) – health, good for the bed.</li>
<li><b>Yan Nian</b> (延年) – relationships and harmony.</li>
<li><b>Fu Wei</b> (伏位) – your own trigram: calm, clarity, study.</li></ul>
<p>The four directions of the other group are <b>Huo Hai</b> (禍害), <b>Wu Gui</b> (五鬼), <b>Liu Sha</b> (六煞) and <b>Jue Ming</b> (絕命), from mild to most difficult. They are fine for storage, a bathroom or a utility room.</p>
<p class="tip">How this course uses it: Flying Stars describes the <b>home in time</b>, Eight Mansions the <b>fit between a person and a direction</b>. Where the two disagree, most Flying Stars practitioners let Flying Stars decide where activity goes and use Eight Mansions to choose the direction you sit or sleep facing. I Ching Academy explains the trigrams and the Eight Mansions method in more depth.</p>`,
      quiz: [
        { q: 'A home sits North and faces South. Which house is it?', opts: ['A Li house (9)', 'A Kan house (1)', 'A Kun house (2)', 'A Qian house (6)'], a: 1, ex: 'The house takes the trigram of its sitting: North is Kan, number 1.' },
        { q: 'Which Kua numbers belong to the East group?', opts: ['1, 3, 4, 9', '2, 6, 7, 8', '1, 2, 3, 4', '6, 7, 8, 9'], a: 0, ex: 'East group: 1, 3, 4, 9 – North, East, Southeast and South.' },
        { q: 'A man born in 1986 has Kua 5 by the formula. What does he use?', opts: ['5', '8', '2', 'No Kua at all'], a: 2, ex: '5 has no trigram: it becomes 2 for men and 8 for women.' },
      ] },
    de: { title: 'Acht Häuser: das Kua des Hauses und Ihr persönliches Kua', summary: 'Ost- und Westgruppe, Ihre vier guten Richtungen',
      body: `<p>Vor den Fliegenden Sternen gibt es eine ältere und einfachere Kompassmethode: die <b>Acht Häuser</b> (八宅, <i>bā zhái</i>). Sie kommt ganz ohne Zeit aus. Sie stellt zwei Fragen: Zu welchem Trigramm gehört das <b>Haus</b>, und zu welchem Trigramm gehört jeder <b>Mensch</b>?</p>
<h3>Das Kua des Hauses</h3>
<p>Das Haus erhält das Trigramm seines <b>Sitzes</b>. Eine Wohnung mit Sitz im Norden (und Front nach Süden) ist ein <b>Kan-Haus</b> (坎宅), Haus-Kua 1. Das Beispielhaus dieses Kurses sitzt Norden 2, ist also ebenfalls ein Kan-Haus.</p>
<h3>Ihr persönliches Kua</h3>
<p>Ihre <b>Kua-Zahl</b> (命卦, <i>mìng guà</i>) ergibt sich aus Ihrem Geburtsjahr – dem Sonnenjahr, das mit Li Chun beginnt; ein Geburtstag im Januar zählt also zum Vorjahr. Die traditionelle Formel verwendet außerdem das Geburtsgeschlecht. Ein Kua 5 hat kein Trigramm; es wird bei Männern zur 2 und bei Frauen zur 8.</p>
<div data-diagram="kua"></div>
<h3>Ost- und Westgruppe</h3>
<p>Die acht Kua-Zahlen bilden zwei Gruppen. <b>Ostgruppe</b>: 1, 3, 4, 9 (Norden, Osten, Südosten, Süden). <b>Westgruppe</b>: 2, 6, 7, 8 (Südwesten, Nordwesten, Westen, Nordosten). Ihre vier guten Richtungen sind immer die vier Ihrer eigenen Gruppe:</p>
<ul><li><b>Sheng Qi</b> (生氣) – Lebenskraft und Erfolg, die beste Richtung, in die Sie beim Arbeiten blicken.</li>
<li><b>Tian Yi</b> (天醫) – Gesundheit, gut für das Bett.</li>
<li><b>Yan Nian</b> (延年) – Beziehungen und Harmonie.</li>
<li><b>Fu Wei</b> (伏位) – Ihr eigenes Trigramm: Ruhe, Klarheit, Lernen.</li></ul>
<p>Die vier Richtungen der anderen Gruppe sind <b>Huo Hai</b> (禍害), <b>Wu Gui</b> (五鬼), <b>Liu Sha</b> (六煞) und <b>Jue Ming</b> (絕命), von mild bis am schwierigsten. Sie eignen sich gut für Abstellraum, Bad oder Hauswirtschaftsraum.</p>
<p class="tip">So nutzt dieser Kurs die Methode: Die Fliegenden Sterne beschreiben die <b>Wohnung in der Zeit</b>, die Acht Häuser die <b>Passung zwischen Mensch und Richtung</b>. Wo beide auseinandergehen, lassen die meisten Praktiker der Fliegenden Sterne diese entscheiden, wo Aktivität hingehört, und wählen mit den Acht Häusern die Richtung, in die man beim Sitzen oder Schlafen blickt. Die I Ching Academy erklärt die Trigramme und die Acht Häuser ausführlicher.</p>`,
      quiz: [
        { q: 'Eine Wohnung sitzt im Norden und hat die Front nach Süden. Welches Haus ist sie?', opts: ['Ein Li-Haus (9)', 'Ein Kan-Haus (1)', 'Ein Kun-Haus (2)', 'Ein Qian-Haus (6)'], a: 1, ex: 'Das Haus erhält das Trigramm seines Sitzes: Norden ist Kan, die Zahl 1.' },
        { q: 'Welche Kua-Zahlen gehören zur Ostgruppe?', opts: ['1, 3, 4, 9', '2, 6, 7, 8', '1, 2, 3, 4', '6, 7, 8, 9'], a: 0, ex: 'Ostgruppe: 1, 3, 4, 9 – Norden, Osten, Südosten und Süden.' },
        { q: 'Ein Mann, Jahrgang 1986, hat nach der Formel Kua 5. Was verwendet er?', opts: ['5', '8', '2', 'Gar kein Kua'], a: 2, ex: 'Die 5 hat kein Trigramm: Sie wird bei Männern zur 2 und bei Frauen zur 8.' },
      ] } },

  { id: 'periods', n: 8, zh: '三元', premium: true,
    en: { title: 'Time: the three cycles and the nine periods', summary: 'Why Period 9 matters, and the period of your home',
      body: `<p>What makes Flying Stars different from Eight Mansions is <b>time</b>. The tradition divides time into a great cycle of <b>180 years</b>, the <b>Three Cycles</b> (三元, <i>sān yuán</i>): an upper, a middle and a lower cycle of 60 years each. Each cycle has three <b>periods</b> (運, <i>yùn</i>) of 20 years – nine periods in all.</p>
<div data-diagram="periods"></div>
<p>Each period is ruled by the star of the same number. The present great cycle began in <b>1864</b>. Period 8 ran from 2004 to 2023, ruled by the 8 White. <b>Period 9</b> began at Li Chun on 4 February <b>2024</b> and lasts until 2043, ruled by the <b>9 Purple</b> (九紫), the star of fire, light and celebration. After 2043 a new great cycle begins with Period 1.</p>
<h3>The period of a building</h3>
<p>A building gets the period in which it was <b>completed</b> – its qi is “set” then, as the tradition puts it, like the birth chart of a person. This course uses the year the building was finished. A building finished in the first weeks of 2024 needs one more question: before or after Li Chun?</p>
<p class="tip">Schools differ here. Some take the year you <b>moved in</b>. Some count a <b>major renovation</b> – a new roof, the inside rebuilt, a long time empty – as a new start in the current period. The app uses the year the building was finished; if you follow another view, enter that year instead.</p>
<h3>Why it matters now</h3>
<p>A star is strongest in its own period. A home built in Period 8 was arranged around the 8; since 2024 the 9 is the ruling star, and the 1 and 2 are the stars that are coming. That is why the change of period in 2024 was such a topic among practitioners – and why the next lessons look at which star is timely.</p>`,
      quiz: [
        { q: 'How long is one period?', opts: ['9 years', '20 years', '60 years', '180 years'], a: 1, ex: 'Nine periods of 20 years make up the great cycle of 180 years.' },
        { q: 'When did Period 9 begin?', opts: ['1 January 2024', 'Chinese New Year 2024', 'Li Chun, 4 February 2024', '2023'], a: 2, ex: 'Like every Flying Stars year, the period begins at Li Chun, about 4 February – in 2024.' },
        { q: 'Which period does this course give a building?', opts: ['The year it was finished', 'The year it was bought', 'The current period, always', 'The year the land was bought'], a: 0, ex: 'The course uses the year the building was finished. Other schools take the move-in year or count a major renovation as a new start.' },
      ] },
    de: { title: 'Zeit: die drei Zyklen und die neun Perioden', summary: 'Warum Periode 9 wichtig ist, und die Periode Ihrer Wohnung',
      body: `<p>Was die Fliegenden Sterne von den Acht Häusern unterscheidet, ist die <b>Zeit</b>. Die Tradition teilt die Zeit in einen großen Zyklus von <b>180 Jahren</b>, die <b>Drei Zyklen</b> (三元, <i>sān yuán</i>): einen oberen, mittleren und unteren Zyklus zu je 60 Jahren. Jeder Zyklus hat drei <b>Perioden</b> (運, <i>yùn</i>) zu 20 Jahren – insgesamt neun Perioden.</p>
<div data-diagram="periods"></div>
<p>Jede Periode wird vom Stern derselben Zahl regiert. Der jetzige große Zyklus begann <b>1864</b>. Periode 8 reichte von 2004 bis 2023, regiert von der 8 Weiß. <b>Periode 9</b> begann mit Li Chun am 4. Februar <b>2024</b> und dauert bis 2043, regiert von der <b>9 Purpur</b> (九紫), dem Stern von Feuer, Licht und Feiern. Nach 2043 beginnt ein neuer großer Zyklus mit Periode 1.</p>
<h3>Die Periode eines Gebäudes</h3>
<p>Ein Gebäude erhält die Periode, in der es <b>fertiggestellt</b> wurde – sein Qi wird dann „festgelegt“, wie die Tradition sagt, wie die Geburtskarte eines Menschen. Dieser Kurs verwendet das Jahr der Fertigstellung. Bei einem Gebäude aus den ersten Wochen des Jahres 2024 braucht es eine weitere Frage: vor oder nach Li Chun?</p>
<p class="tip">Hier unterscheiden sich die Schulen. Manche nehmen das Jahr des <b>Einzugs</b>. Manche zählen eine <b>große Renovierung</b> – ein neues Dach, das Innere neu gebaut, langer Leerstand – als neuen Beginn in der aktuellen Periode. Die App verwendet das Jahr der Fertigstellung; folgen Sie einer anderen Sicht, geben Sie stattdessen jenes Jahr ein.</p>
<h3>Warum das jetzt wichtig ist</h3>
<p>Ein Stern ist in seiner eigenen Periode am stärksten. Eine Wohnung aus Periode 8 war um die 8 herum angelegt; seit 2024 ist die 9 der herrschende Stern, und die 1 und die 2 sind die kommenden Sterne. Deshalb war der Periodenwechsel 2024 unter Praktikern ein so großes Thema – und deshalb schauen die nächsten Lektionen darauf, welcher Stern zeitgemäß ist.</p>`,
      quiz: [
        { q: 'Wie lang ist eine Periode?', opts: ['9 Jahre', '20 Jahre', '60 Jahre', '180 Jahre'], a: 1, ex: 'Neun Perioden zu 20 Jahren bilden den großen Zyklus von 180 Jahren.' },
        { q: 'Wann begann Periode 9?', opts: ['Am 1. Januar 2024', 'Zum chinesischen Neujahr 2024', 'Mit Li Chun, am 4. Februar 2024', '2023'], a: 2, ex: 'Wie jedes Jahr der Fliegenden Sterne beginnt die Periode mit Li Chun, um den 4. Februar – im Jahr 2024.' },
        { q: 'Welche Periode gibt dieser Kurs einem Gebäude?', opts: ['Die des Jahres der Fertigstellung', 'Die des Kaufjahres', 'Immer die aktuelle Periode', 'Die des Jahres, in dem das Grundstück gekauft wurde'], a: 0, ex: 'Der Kurs verwendet das Jahr der Fertigstellung. Andere Schulen nehmen das Einzugsjahr oder zählen eine große Renovierung als neuen Beginn.' },
      ] } },

  { id: 'stars', n: 9, zh: '九星', premium: true,
    en: { title: 'The nine stars, timely and untimely', summary: 'Names, elements, and why the same star can help or harm',
      body: `<p>The nine numbers of the Lo Shu are the <b>nine stars</b> (九星). They are not stars in the sky: they are nine kinds of qi, each with a name taken from the Big Dipper, a colour, an element and a character.</p>
<div data-diagram="stars9"></div>
<h3>Timely and untimely</h3>
<p>The key idea of Flying Stars is that <b>no star is simply good or bad</b>. A star that is <b>timely</b> (當令, <i>dāng lìng</i>) shows its good side; a star that is <b>untimely</b> (失令, <i>shī lìng</i>) shows its difficult side more easily. In Period 9:</p>
<ul><li><b>9</b> is the ruling star – at its strongest.</li>
<li><b>1</b> and <b>2</b> are coming (生氣) – they grow in strength and will rule Periods 1 and 2.</li>
<li><b>8</b> is retreating (退氣) – it ruled Period 8 and is still helpful, but fading.</li>
<li><b>3</b>, <b>4</b>, <b>6</b> and <b>7</b> are out of their time; their difficult side comes out more easily.</li>
<li>The <b>5</b> is treated with care in every period.</li></ul>
<p class="tip">An example: the 2 is the sickness star when it is untimely. In Period 9 it is coming, so many practitioners now treat a 2 water star more kindly than before. The same star, a different time.</p>
<h3>Mountain and water</h3>
<p>Every palace of a home chart has two of these stars, a <b>mountain star</b> (山星) and a <b>water star</b> (向星, “facing star”). The mountain star is about <b>people</b> – health, relationships, the household. The water star is about <b>wealth and activity</b>. Lessons 10 and 11 show where they come from.</p>`,
      quiz: [
        { q: 'Which star rules Period 9?', opts: ['8 White', '9 Purple', '1 White', '5 Yellow'], a: 1, ex: 'Each period is ruled by the star of its number: Period 9 by the 9 Purple.' },
        { q: 'What does “untimely” mean?', opts: ['The star is always bad', 'The star is out of its time, so its difficult side shows more easily', 'The star is missing from the chart', 'The star is in the centre'], a: 1, ex: 'No star is simply good or bad. Out of its time, its difficult side comes out more easily.' },
        { q: 'What does the mountain star stand for?', opts: ['Wealth and activity', 'People: health and relationships', 'The year', 'The front door'], a: 1, ex: 'Mountain stars are about people, water stars about wealth and activity.' },
      ] },
    de: { title: 'Die neun Sterne, zeitgemäß und unzeitgemäß', summary: 'Namen, Elemente, und warum derselbe Stern helfen oder schaden kann',
      body: `<p>Die neun Zahlen des Lo Shu sind die <b>neun Sterne</b> (九星). Es sind keine Sterne am Himmel: Es sind neun Arten von Qi, jede mit einem Namen aus dem Großen Wagen, einer Farbe, einem Element und einem Charakter.</p>
<div data-diagram="stars9"></div>
<h3>Zeitgemäß und unzeitgemäß</h3>
<p>Der Kerngedanke der Fliegenden Sterne: <b>Kein Stern ist einfach gut oder schlecht.</b> Ein <b>zeitgemäßer</b> Stern (當令, <i>dāng lìng</i>) zeigt seine gute Seite; ein <b>unzeitgemäßer</b> Stern (失令, <i>shī lìng</i>) zeigt leichter seine schwierige Seite. In Periode 9:</p>
<ul><li>Die <b>9</b> ist der herrschende Stern – am stärksten.</li>
<li>Die <b>1</b> und die <b>2</b> sind kommend (生氣) – sie werden stärker und regieren die Perioden 1 und 2.</li>
<li>Die <b>8</b> ist weichend (退氣) – sie regierte Periode 8 und hilft noch, verblasst aber.</li>
<li>Die <b>3</b>, <b>4</b>, <b>6</b> und <b>7</b> sind nicht in ihrer Zeit; ihre schwierige Seite zeigt sich leichter.</li>
<li>Die <b>5</b> wird in jeder Periode mit Vorsicht behandelt.</li></ul>
<p class="tip">Ein Beispiel: Die 2 ist unzeitgemäß der Krankheitsstern. In Periode 9 ist sie kommend, daher sehen viele Praktiker einen Wasserstern 2 heute milder als früher. Derselbe Stern, eine andere Zeit.</p>
<h3>Berg und Wasser</h3>
<p>Jeder Palast einer Wohnungskarte hat zwei dieser Sterne, einen <b>Bergstern</b> (山星) und einen <b>Wasserstern</b> (向星, „Frontstern“). Der Bergstern betrifft die <b>Menschen</b> – Gesundheit, Beziehungen, den Haushalt. Der Wasserstern betrifft <b>Wohlstand und Aktivität</b>. Die Lektionen 10 und 11 zeigen, woher sie kommen.</p>`,
      quiz: [
        { q: 'Welcher Stern regiert Periode 9?', opts: ['8 Weiß', '9 Purpur', '1 Weiß', '5 Gelb'], a: 1, ex: 'Jede Periode wird vom Stern ihrer Zahl regiert: Periode 9 von der 9 Purpur.' },
        { q: 'Was bedeutet „unzeitgemäß“?', opts: ['Der Stern ist immer schlecht', 'Der Stern ist nicht in seiner Zeit, seine schwierige Seite zeigt sich leichter', 'Der Stern fehlt in der Karte', 'Der Stern steht in der Mitte'], a: 1, ex: 'Kein Stern ist einfach gut oder schlecht. Außerhalb seiner Zeit zeigt sich leichter seine schwierige Seite.' },
        { q: 'Wofür steht der Bergstern?', opts: ['Wohlstand und Aktivität', 'Die Menschen: Gesundheit und Beziehungen', 'Das Jahr', 'Die Haustür'], a: 1, ex: 'Bergsterne betreffen die Menschen, Wassersterne Wohlstand und Aktivität.' },
      ] } },

  { id: 'chart1', n: 10, zh: '運盤', premium: true,
    en: { title: 'Building the chart, step 1: the period star', summary: 'The period chart, the base of every home chart',
      body: `<p>Every home chart starts with the <b>period chart</b> (運盤, <i>yùn pán</i>). It needs only one thing: the period in which the building was finished.</p>
<p>Put the number of the period in the centre and let it fly <b>forward</b> along the flight path from lesson 4: centre → Northwest → West → Northeast → South → North → Southwest → East → Southeast. The numbers you get are the <b>period stars</b> (運星), drawn large in the middle of each palace.</p>
<div data-diagram="builder" data-steps="1"></div>
<p>The sample house of this course was built in <b>Period 8</b>. So the 8 goes in the centre, the 9 to the Northwest, the 1 to the West, the 2 to the Northeast, the <b>3 to the South</b> and the <b>4 to the North</b>, the 5 to the Southwest, the 6 to the East and the 7 to the Southeast.</p>
<h3>What the period chart tells you</h3>
<ul><li>Every building of the same period has the <b>same period chart</b>, whatever its direction. The direction comes in at step 2.</li>
<li>The period chart always flies forward. Only the mountain and water stars can fly backward.</li>
<li>The two numbers that matter for step 2 are the period stars in the <b>sitting</b> palace and in the <b>facing</b> palace. For the sample house (sitting North, facing South) these are 4 and 3.</li></ul>
<p class="tip">Check yourself: with 9 in the centre (Period 9), which star lands in the South? Count: Northwest 1, West 2, Northeast 3, South 4. Set the picture to Period 9 to see it.</p>`,
      quiz: [
        { q: 'What goes in the centre of the period chart?', opts: ['The number of the period', 'The sitting direction', 'The year of the reading', 'Always the 5'], a: 0, ex: 'The number of the period goes in the centre and flies forward.' },
        { q: 'The sample house was built in Period 8. Which period star is in the South?', opts: ['8', '4', '3', '9'], a: 2, ex: 'Centre 8, Northwest 9, West 1, Northeast 2, South 3.' },
        { q: 'Two homes built in the same period face different directions. Their period charts are…', opts: ['the same', 'mirror images', 'different', 'only the centre is the same'], a: 0, ex: 'The period chart depends only on the period; the direction comes in with the mountain and water stars.' },
      ] },
    de: { title: 'Die Karte aufbauen, Schritt 1: der Periodenstern', summary: 'Die Periodenkarte, die Grundlage jeder Wohnungskarte',
      body: `<p>Jede Wohnungskarte beginnt mit der <b>Periodenkarte</b> (運盤, <i>yùn pán</i>). Sie braucht nur eines: die Periode, in der das Gebäude fertiggestellt wurde.</p>
<p>Setzen Sie die Zahl der Periode in die Mitte und lassen Sie sie <b>vorwärts</b> die Flugbahn aus Lektion 4 entlangfliegen: Mitte → Nordwesten → Westen → Nordosten → Süden → Norden → Südwesten → Osten → Südosten. Die Zahlen, die Sie erhalten, sind die <b>Periodensterne</b> (運星), groß in der Mitte jedes Palastes.</p>
<div data-diagram="builder" data-steps="1"></div>
<p>Das Beispielhaus dieses Kurses wurde in <b>Periode 8</b> gebaut. Also kommt die 8 in die Mitte, die 9 in den Nordwesten, die 1 in den Westen, die 2 in den Nordosten, die <b>3 in den Süden</b> und die <b>4 in den Norden</b>, die 5 in den Südwesten, die 6 in den Osten und die 7 in den Südosten.</p>
<h3>Was die Periodenkarte sagt</h3>
<ul><li>Alle Gebäude derselben Periode haben <b>dieselbe Periodenkarte</b>, gleich in welche Richtung sie schauen. Die Richtung kommt in Schritt 2 hinzu.</li>
<li>Die Periodenkarte fliegt immer vorwärts. Nur Berg- und Wassersterne können rückwärts fliegen.</li>
<li>Für Schritt 2 zählen die Periodensterne im <b>Sitz</b>-Palast und im <b>Front</b>-Palast. Beim Beispielhaus (Sitz Norden, Front Süden) sind das 4 und 3.</li></ul>
<p class="tip">Prüfen Sie sich: Mit der 9 in der Mitte (Periode 9) – welcher Stern landet im Süden? Zählen Sie: Nordwesten 1, Westen 2, Nordosten 3, Süden 4. Stellen Sie das Bild auf Periode 9, um es zu sehen.</p>`,
      quiz: [
        { q: 'Was steht in der Mitte der Periodenkarte?', opts: ['Die Zahl der Periode', 'Die Sitzrichtung', 'Das Jahr der Deutung', 'Immer die 5'], a: 0, ex: 'Die Zahl der Periode steht in der Mitte und fliegt vorwärts.' },
        { q: 'Das Beispielhaus stammt aus Periode 8. Welcher Periodenstern steht im Süden?', opts: ['8', '4', '3', '9'], a: 2, ex: 'Mitte 8, Nordwesten 9, Westen 1, Nordosten 2, Süden 3.' },
        { q: 'Zwei Wohnungen derselben Periode schauen in verschiedene Richtungen. Ihre Periodenkarten sind …', opts: ['gleich', 'spiegelbildlich', 'verschieden', 'nur in der Mitte gleich'], a: 0, ex: 'Die Periodenkarte hängt nur von der Periode ab; die Richtung kommt mit den Berg- und Wassersternen hinzu.' },
      ] } },

  { id: 'chart2', n: 11, zh: '山向', premium: true,
    en: { title: 'Step 2: mountain and water stars', summary: 'Which star goes to the centre, and which way it flies',
      body: `<p>Now the direction comes in. Two more stars go into the centre, and each flies through the nine palaces:</p>
<ul><li>The period star of the <b>sitting</b> palace becomes the <b>mountain star</b> of the centre (written on the left, green in the app).</li>
<li>The period star of the <b>facing</b> palace becomes the <b>water star</b> of the centre (on the right, blue).</li></ul>
<h3>Forward or backward?</h3>
<p>This is the one rule to learn. Each of the 24 mountains is yin or yang (lesson 5). Take the star that went to the centre and find its <b>home palace</b> in the Lo Shu (the 4 lives in the Southeast, the 3 in the East …). Look at the mountain in that palace in the <b>same position</b> – first, second or third – as your sitting (or facing) mountain. If that mountain is <b>yang</b>, the star flies forward; if it is <b>yin</b>, backward.</p>
<p>The 5 has no home palace. When the 5 goes to the centre, the sitting (or facing) mountain itself decides.</p>
<div data-diagram="builder"></div>
<h3>The sample house</h3>
<p>The sample house sits <b>North 2</b> (Zi 子) and faces <b>South 2</b> (Wu 午).</p>
<ul><li>Mountain star: the North has the period star 4. The 4 lives in the Southeast; the second mountain there is Xun 巽, which is yang – the mountain stars fly <b>forward</b> from 4.</li>
<li>Water star: the South has the period star 3. The 3 lives in the East; the second mountain there is Mao 卯, which is yin – the water stars fly <b>backward</b> from 3.</li></ul>
<p>Step through the picture to see the result: in the South, the facing palace, both the mountain and the water star are <b>8</b> – the star of Period 8, the period the house was built in.</p>
<h3>Replacement stars</h3>
<p>When the facing lies close to the edge of its mountain, many schools use <b>replacement stars</b> (替卦, <i>tì guà</i>): the star that goes to the centre is swapped for another one from a fixed table before it flies. The app does this within 3° of the edge of a mountain – but only at an edge towards a neighbour of the other yin/yang, or across a palace line: South 2 (午, yin) leaning towards South 1 (丙, yang) uses them, leaning towards South 3 (丁, yin like 午) doesn't. When the star to be replaced is the 5, it stays the 5. You can switch replacement stars off for each home.</p>
<p class="tip">Schools differ on the details: some never use replacement stars, some use them at every edge, and some also replace the 5. The app follows a published table of all 432 charts; the page “About the sources” lists these points.</p>`,
      quiz: [
        { q: 'Which star becomes the water star in the centre?', opts: ['The period star of the sitting palace', 'The period star of the facing palace', 'The number of the period', 'Always the 9'], a: 1, ex: 'The facing palace gives the water star, the sitting palace the mountain star.' },
        { q: 'The star in the centre is 3, and the mountain at the same position in the East is yin. How does it fly?', opts: ['Forward', 'Backward', 'It stays in the centre', 'That depends on the year'], a: 1, ex: 'A yin mountain means a backward flight, a yang mountain a forward one.' },
        { q: 'What decides the direction when the 5 goes to the centre?', opts: ['The 5 always flies forward', 'The sitting or facing mountain itself', 'The year of building', 'The Kua of the owner'], a: 1, ex: 'The 5 has no home palace, so the sitting (or facing) mountain itself decides.' },
      ] },
    de: { title: 'Schritt 2: Berg- und Wassersterne', summary: 'Welcher Stern in die Mitte kommt und in welche Richtung er fliegt',
      body: `<p>Jetzt kommt die Richtung hinzu. Zwei weitere Sterne kommen in die Mitte, und jeder fliegt durch die neun Paläste:</p>
<ul><li>Der Periodenstern des <b>Sitz</b>-Palastes wird zum <b>Bergstern</b> der Mitte (links geschrieben, in der App grün).</li>
<li>Der Periodenstern des <b>Front</b>-Palastes wird zum <b>Wasserstern</b> der Mitte (rechts, blau).</li></ul>
<h3>Vorwärts oder rückwärts?</h3>
<p>Das ist die eine Regel, die man lernen muss. Jeder der 24 Berge ist Yin oder Yang (Lektion 5). Nehmen Sie den Stern, der in die Mitte kam, und suchen Sie seinen <b>Heimatpalast</b> im Lo Shu (die 4 wohnt im Südosten, die 3 im Osten …). Schauen Sie auf den Berg in diesem Palast an <b>derselben Stelle</b> – erste, zweite oder dritte – wie Ihr Sitz- (oder Front-)Berg. Ist dieser Berg <b>Yang</b>, fliegt der Stern vorwärts; ist er <b>Yin</b>, rückwärts.</p>
<p>Die 5 hat keinen Heimatpalast. Kommt die 5 in die Mitte, entscheidet der Sitz- (oder Front-)Berg selbst.</p>
<div data-diagram="builder"></div>
<h3>Das Beispielhaus</h3>
<p>Das Beispielhaus sitzt <b>Norden 2</b> (Zi 子) und hat die Front <b>Süden 2</b> (Wu 午).</p>
<ul><li>Bergstern: Der Norden hat den Periodenstern 4. Die 4 wohnt im Südosten; der zweite Berg dort ist Xun 巽, und der ist Yang – die Bergsterne fliegen von der 4 aus <b>vorwärts</b>.</li>
<li>Wasserstern: Der Süden hat den Periodenstern 3. Die 3 wohnt im Osten; der zweite Berg dort ist Mao 卯, und der ist Yin – die Wassersterne fliegen von der 3 aus <b>rückwärts</b>.</li></ul>
<p>Gehen Sie das Bild Schritt für Schritt durch: Im Süden, dem Frontpalast, sind Berg- und Wasserstern beide <b>8</b> – der Stern der Periode 8, in der das Haus gebaut wurde.</p>
<h3>Ersatzsterne</h3>
<p>Liegt die Front nahe am Rand ihres Berges, verwenden viele Schulen <b>Ersatzsterne</b> (替卦, <i>tì guà</i>): Der Stern, der in die Mitte kommt, wird vor dem Flug nach einer festen Tabelle gegen einen anderen getauscht. Die App tut das innerhalb von 3° am Rand eines Berges – aber nur an einem Rand zu einem Nachbarn mit anderem Yin/Yang hin oder über eine Palastgrenze: Süden 2 (午, Yin), der zu Süden 1 (丙, Yang) neigt, nutzt sie; zu Süden 3 (丁, Yin wie 午) hin nicht. Ist der zu ersetzende Stern die 5, bleibt es die 5. Sie können Ersatzsterne für jede Wohnung ausschalten.</p>
<p class="tip">In den Einzelheiten unterscheiden sich die Schulen: Manche verwenden nie Ersatzsterne, manche an jedem Rand, und manche ersetzen auch die 5. Die App folgt einer veröffentlichten Tabelle aller 432 Karten; die Seite „Über die Quellen“ nennt diese Punkte.</p>`,
      quiz: [
        { q: 'Welcher Stern wird zum Wasserstern der Mitte?', opts: ['Der Periodenstern des Sitz-Palastes', 'Der Periodenstern des Front-Palastes', 'Die Zahl der Periode', 'Immer die 9'], a: 1, ex: 'Der Front-Palast liefert den Wasserstern, der Sitz-Palast den Bergstern.' },
        { q: 'In der Mitte steht die 3, und der Berg an derselben Stelle im Osten ist Yin. Wie fliegt sie?', opts: ['Vorwärts', 'Rückwärts', 'Sie bleibt in der Mitte', 'Das hängt vom Jahr ab'], a: 1, ex: 'Ein Yin-Berg bedeutet einen Rückwärtsflug, ein Yang-Berg einen Vorwärtsflug.' },
        { q: 'Was entscheidet die Richtung, wenn die 5 in die Mitte kommt?', opts: ['Die 5 fliegt immer vorwärts', 'Der Sitz- oder Front-Berg selbst', 'Das Baujahr', 'Das Kua des Eigentümers'], a: 1, ex: 'Die 5 hat keinen Heimatpalast, daher entscheidet der Sitz- (oder Front-)Berg selbst.' },
      ] } },

  { id: 'combos', n: 12, zh: '組合', premium: true,
    en: { title: 'Reading the combinations', summary: 'Mountain and water star together in each palace',
      body: `<p>Each palace now has three numbers: the mountain star, the period star and the water star. Reading a chart means reading the <b>pair of mountain and water star</b> in each palace – with three questions:</p>
<ol><li><b>Are they timely?</b> In Period 9, a 9, 1 or 2 is supported by the time; a 3, 4, 6 or 7 less so (lesson 9).</li>
<li><b>Where are they?</b> A good <b>water star</b> wants open space, movement, a door or a window: that “activates” it. A good <b>mountain star</b> wants something solid and quiet: a wall, a tall cabinet, a bedroom.</li>
<li><b>How do their elements meet?</b> Producing, controlling or the same element (lesson 2).</li></ol>
<div data-diagram="combos"></div>
<h3>Classic combinations</h3>
<p>Some pairs have names of their own in the classical texts. The best known: <b>1 and 4</b> (四一同宮) for study and a good name, <b>1 and 6</b> for authority, <b>8 and 9</b> for celebrations. Among the difficult ones: <b>2 and 5</b> (the two sickness stars), <b>2 and 3</b> (“Fighting Ox”, 鬥牛煞, quarrels), <b>6 and 7</b> (“Crossed swords”, 交劍煞) and <b>7 and 9</b> (the tradition warns of fire).</p>
<h3>In the sample house</h3>
<ul><li>The <b>West</b> has mountain 6 and water 1 – metal produces water, the classic 1-6.</li>
<li>The <b>East</b> (2-5) and the <b>Northwest</b> (5-2) have the two sickness stars together: places to keep quiet, not for a bedroom.</li>
<li>The <b>North</b>, the sitting, has the mountain star <b>9</b> – the ruling star of Period 9, at the back of the house, where mountain stars belong.</li></ul>
<p class="tip">Combinations describe tendencies the tradition sees, not fate. A difficult palace is used for storage, a bathroom or a quiet corridor; that is all the tradition asks.</p>`,
      quiz: [
        { q: 'A timely water star wants…', opts: ['a solid wall', 'open space, movement, a door', 'darkness', 'a bed'], a: 1, ex: 'Water stars are activated by open space and movement; mountain stars like something solid and quiet.' },
        { q: 'Which pair is the tradition\'s classic combination for study?', opts: ['2 and 5', '6 and 7', '1 and 4', '7 and 9'], a: 2, ex: '四一同宮 – the 1 and the 4 together – is the classic combination for study and a good name.' },
        { q: 'In the sample house, which palace has the 2 and the 5 together?', opts: ['The South', 'The West', 'The East', 'The North'], a: 2, ex: 'The East has mountain 2 and water 5 (and the Northwest 5 and 2).' },
      ] },
    de: { title: 'Die Kombinationen lesen', summary: 'Berg- und Wasserstern zusammen in jedem Palast',
      body: `<p>Jeder Palast hat jetzt drei Zahlen: den Bergstern, den Periodenstern und den Wasserstern. Eine Karte lesen heißt, das <b>Paar aus Berg- und Wasserstern</b> in jedem Palast zu lesen – mit drei Fragen:</p>
<ol><li><b>Sind sie zeitgemäß?</b> In Periode 9 wird eine 9, 1 oder 2 von der Zeit getragen, eine 3, 4, 6 oder 7 weniger (Lektion 9).</li>
<li><b>Wo stehen sie?</b> Ein guter <b>Wasserstern</b> will offenen Raum, Bewegung, eine Tür oder ein Fenster: Das „aktiviert“ ihn. Ein guter <b>Bergstern</b> will etwas Festes und Ruhiges: eine Wand, einen hohen Schrank, ein Schlafzimmer.</li>
<li><b>Wie treffen sich ihre Elemente?</b> Nährend, kontrollierend oder dasselbe Element (Lektion 2).</li></ol>
<div data-diagram="combos"></div>
<h3>Klassische Kombinationen</h3>
<p>Manche Paare haben in den klassischen Texten eigene Namen. Die bekanntesten: <b>1 und 4</b> (四一同宮) für Studium und einen guten Namen, <b>1 und 6</b> für Autorität, <b>8 und 9</b> für Feste. Unter den schwierigen: <b>2 und 5</b> (die beiden Krankheitssterne), <b>2 und 3</b> („Kämpfender Ochse“, 鬥牛煞, Streit), <b>6 und 7</b> („Gekreuzte Schwerter“, 交劍煞) und <b>7 und 9</b> (die Tradition warnt vor Feuer).</p>
<h3>Im Beispielhaus</h3>
<ul><li>Der <b>Westen</b> hat Berg 6 und Wasser 1 – Metall nährt Wasser, die klassische 1-6.</li>
<li>Der <b>Osten</b> (2-5) und der <b>Nordwesten</b> (5-2) haben die beiden Krankheitssterne zusammen: Orte, die ruhig bleiben sollen, nicht für ein Schlafzimmer.</li>
<li>Der <b>Norden</b>, der Sitz, hat den Bergstern <b>9</b> – den herrschenden Stern der Periode 9, an der Rückseite des Hauses, wo Bergsterne hingehören.</li></ul>
<p class="tip">Kombinationen beschreiben Neigungen, wie die Tradition sie sieht, kein Schicksal. Ein schwieriger Palast dient als Abstellraum, Bad oder ruhiger Flur; mehr verlangt die Tradition nicht.</p>`,
      quiz: [
        { q: 'Ein zeitgemäßer Wasserstern will …', opts: ['eine feste Wand', 'offenen Raum, Bewegung, eine Tür', 'Dunkelheit', 'ein Bett'], a: 1, ex: 'Wassersterne werden durch offenen Raum und Bewegung aktiviert; Bergsterne mögen etwas Festes und Ruhiges.' },
        { q: 'Welches Paar ist die klassische Kombination der Tradition für das Lernen?', opts: ['2 und 5', '6 und 7', '1 und 4', '7 und 9'], a: 2, ex: '四一同宮 – die 1 und die 4 zusammen – ist die klassische Kombination für Studium und einen guten Namen.' },
        { q: 'Welcher Palast des Beispielhauses hat die 2 und die 5 zusammen?', opts: ['Der Süden', 'Der Westen', 'Der Osten', 'Der Norden'], a: 2, ex: 'Der Osten hat Berg 2 und Wasser 5 (und der Nordwesten 5 und 2).' },
      ] } },

  { id: 'special', n: 13, zh: '格局', premium: true,
    en: { title: 'Special charts', summary: 'Double stars, combinations of ten, strings, Fu Yin and Fan Yin',
      body: `<p>Some charts have a pattern that runs through the whole home. The tradition calls them <b>formations</b> (格局, <i>gé jú</i>). The app names them under every home chart; here is what they mean.</p>
<h3>Where the period stars land</h3>
<ul><li><b>Prosperous mountain, prosperous water</b> (旺山旺水): the period's mountain star at the sitting, its water star at the facing – the best arrangement.</li>
<li><b>Mountain up, water down</b> (上山下水): reversed – the period's mountain star at the facing, its water star at the sitting. The tradition corrects it with the surroundings: water or open space behind, something solid in front.</li>
<li><b>Double stars at the facing</b> (雙星到向) or <b>at the sitting</b> (雙星到坐): both stars of the period on one side.</li></ul>
<h3>Patterns in every palace</h3>
<ul><li><b>Combination of ten</b> (合十): the mountain (or water) star and the period star add up to ten in every palace.</li>
<li><b>Strings</b>: the three stars of every palace follow each other (pearl string, 連珠, like 7-8-9) or form 1-4-7, 2-5-8, 3-6-9 (parent string, 父母三般卦).</li>
<li><b>Fu Yin</b> (伏吟) and <b>Fan Yin</b> (反吟): the 5 in the centre of the mountain or water chart, repeating the Lo Shu or flying against it – both regarded as difficult.</li></ul>
<div data-diagram="special"></div>
<p>The <b>sample house</b> has <b>double stars at the facing</b>: both 8s are in the South. In Period 8 that called for open space in front and something solid there too, for the mountain star. In Period 9 the 8 is retreating – the formation still helps, but less than it did.</p>
<p class="tip">A formation is a frame, not a verdict. Most homes have none; the palaces still say a lot. And a “difficult” formation is first checked against the real surroundings – the form school of lesson 6 comes first.</p>`,
      quiz: [
        { q: 'What is “mountain up, water down” (上山下水)?', opts: ['The best arrangement', 'The period\'s mountain star at the facing and its water star at the sitting', 'Both period stars at the facing', 'The 5 in the centre'], a: 1, ex: 'It is the reversed arrangement: the mountain star at the front and the water star at the back.' },
        { q: 'In a combination of ten, which two stars add up to ten in every palace?', opts: ['Mountain and water star', 'The mountain or water star and the period star', 'The annual and the monthly star', 'The period star and the year'], a: 1, ex: 'Either the mountain star or the water star adds up to ten with the period star, in every palace.' },
        { q: 'Which formation does the sample house have?', opts: ['Double stars at the facing', 'Double stars at the sitting', 'Fan Yin', 'A pearl string'], a: 0, ex: 'Both 8s are in the South, the facing palace: double stars at the facing.' },
      ] },
    de: { title: 'Besondere Karten', summary: 'Doppelsterne, Zehner-Kombinationen, Schnüre, Fu Yin und Fan Yin',
      body: `<p>Manche Karten haben ein Muster, das durch die ganze Wohnung geht. Die Tradition nennt sie <b>Formationen</b> (格局, <i>gé jú</i>). Die App nennt sie unter jeder Wohnungskarte; hier steht, was sie bedeuten.</p>
<h3>Wo die Periodensterne landen</h3>
<ul><li><b>Blühender Berg, blühendes Wasser</b> (旺山旺水): der Bergstern der Periode am Sitz, ihr Wasserstern an der Front – die beste Anordnung.</li>
<li><b>Berg hinauf, Wasser hinab</b> (上山下水): umgekehrt – der Bergstern der Periode an der Front, ihr Wasserstern am Sitz. Die Tradition gleicht das mit der Umgebung aus: Wasser oder freier Raum hinten, etwas Festes vorne.</li>
<li><b>Doppelsterne an der Front</b> (雙星到向) oder <b>am Sitz</b> (雙星到坐): beide Sterne der Periode auf einer Seite.</li></ul>
<h3>Muster in jedem Palast</h3>
<ul><li><b>Zehner-Kombination</b> (合十): Berg- (oder Wasser-)Stern und Periodenstern ergeben in jedem Palast zehn.</li>
<li><b>Schnüre</b>: Die drei Sterne jedes Palastes folgen aufeinander (Perlenschnur, 連珠, etwa 7-8-9) oder bilden 1-4-7, 2-5-8, 3-6-9 (Elternschnur, 父母三般卦).</li>
<li><b>Fu Yin</b> (伏吟) und <b>Fan Yin</b> (反吟): die 5 in der Mitte der Berg- oder Wassersterne, die das Lo Shu wiederholt oder gegen es fliegt – beides gilt als schwierig.</li></ul>
<div data-diagram="special"></div>
<p>Das <b>Beispielhaus</b> hat <b>Doppelsterne an der Front</b>: Beide 8en stehen im Süden. In Periode 8 verlangte das offenen Raum vorne und dort auch etwas Festes für den Bergstern. In Periode 9 ist die 8 weichend – die Formation hilft noch, aber weniger als früher.</p>
<p class="tip">Eine Formation ist ein Rahmen, kein Urteil. Die meisten Wohnungen haben keine; die Paläste sagen trotzdem viel. Und eine „schwierige“ Formation wird zuerst an der wirklichen Umgebung geprüft – die Formschule aus Lektion 6 kommt zuerst.</p>`,
      quiz: [
        { q: 'Was ist „Berg hinauf, Wasser hinab“ (上山下水)?', opts: ['Die beste Anordnung', 'Der Bergstern der Periode an der Front und ihr Wasserstern am Sitz', 'Beide Periodensterne an der Front', 'Die 5 in der Mitte'], a: 1, ex: 'Es ist die umgekehrte Anordnung: der Bergstern vorne und der Wasserstern hinten.' },
        { q: 'Welche zwei Sterne ergeben bei einer Zehner-Kombination in jedem Palast zehn?', opts: ['Berg- und Wasserstern', 'Berg- oder Wasserstern und der Periodenstern', 'Jahres- und Monatsstern', 'Periodenstern und Jahr'], a: 1, ex: 'Entweder der Bergstern oder der Wasserstern ergibt mit dem Periodenstern zehn, in jedem Palast.' },
        { q: 'Welche Formation hat das Beispielhaus?', opts: ['Doppelsterne an der Front', 'Doppelsterne am Sitz', 'Fan Yin', 'Eine Perlenschnur'], a: 0, ex: 'Beide 8en stehen im Süden, dem Frontpalast: Doppelsterne an der Front.' },
      ] } },

  { id: 'time', n: 14, zh: '流年', premium: true,
    en: { title: 'Time stars: years, months and the afflictions', summary: '5 Yellow, 2 Black, Tai Sui, Year Breaker, Three Killings',
      body: `<p>The home chart stays the same for as long as the building stands. On top of it come the <b>time stars</b>, which change every year and every month.</p>
<h3>The annual stars</h3>
<p>Each year one star is in the centre and flies <b>forward</b>. The year begins at <b>Li Chun</b>, about 4 February – not on 1 January, and not at Chinese New Year. The centre star goes down by one each year: 2026 had the 1 in the centre, <b>2027 has the 9</b>, 2028 the 8.</p>
<div data-diagram="yearstars"></div>
<h3>The monthly stars</h3>
<p>The months fly the same way, starting at the solar terms (节) around the 4th to 8th of each month. In a year of the Rat, Rabbit, Horse or Rooster the first month has the 8 in the centre; in a year of the Ox, Dragon, Goat or Dog the 5; in a year of the Tiger, Snake, Monkey or Pig the 2. Then one less each month.</p>
<h3>The afflictions</h3>
<ul><li><b>5 Yellow</b> (五黃) and <b>2 Black</b> (二黑): wherever they land in a year, the tradition advises keeping the area quiet – no building work, no digging, no heavy renovation – and uses metal to weaken their earth (lesson 15).</li>
<li><b>Tai Sui</b> (太歲), the Grand Duke of the year, sits in the mountain of the year's animal. The tradition advises not to dig or build there, and not to sit facing it.</li>
<li><b>The Year Breaker</b> (歲破) is the mountain directly opposite Tai Sui – also left undisturbed.</li>
<li><b>Three Killings</b> (三煞) covers a whole direction. The tradition advises sitting with your back to it rather than facing it, and not starting building work there.</li></ul>
<h3>On the sample house</h3>
<p>In 2027 the 5 Yellow is in the <b>North</b> – the sitting of the sample house, where its mountain star 9 is. The tradition would keep the North quiet this year: no renovation there, no new heavy furniture moved in. The 2 Black is in the West, with the mountain 6 and water 1.</p>
<p class="tip">Annual stars matter most where a home's own stars are already sensitive, and where there is activity: a front door, a busy room. The “This year” screen and “Show this year's stars” on your home put them together for you.</p>`,
      quiz: [
        { q: 'When does the year of the annual stars begin?', opts: ['1 January', 'At Chinese New Year', 'At Li Chun, about 4 February', 'At the winter solstice'], a: 2, ex: 'Flying Stars years begin at Li Chun, the start of spring, about 4 February.' },
        { q: '2026 had the 1 in the centre. Which star is in the centre in 2027?', opts: ['2', '9', '1', '5'], a: 1, ex: 'The centre star goes down by one each year: 1, then 9.' },
        { q: 'What does the tradition advise where the 5 Yellow lands in a year?', opts: ['Start a renovation there', 'Keep the area quiet and use metal', 'Put a fire there', 'Nothing – it only matters in Period 5'], a: 1, ex: 'Keep the area quiet – no building work or digging – and use metal to weaken its earth.' },
      ] },
    de: { title: 'Zeitsterne: Jahre, Monate und die Belastungen', summary: '5 Gelb, 2 Schwarz, Tai Sui, Jahresbrecher, Drei Tötungen',
      body: `<p>Die Wohnungskarte bleibt gleich, solange das Gebäude steht. Darüber legen sich die <b>Zeitsterne</b>, die jedes Jahr und jeden Monat wechseln.</p>
<h3>Die Jahressterne</h3>
<p>Jedes Jahr steht ein Stern in der Mitte und fliegt <b>vorwärts</b>. Das Jahr beginnt mit <b>Li Chun</b>, um den 4. Februar – nicht am 1. Januar und nicht zum chinesischen Neujahr. Der Zentralstern sinkt jedes Jahr um eins: 2026 stand die 1 in der Mitte, <b>2027 die 9</b>, 2028 die 8.</p>
<div data-diagram="yearstars"></div>
<h3>Die Monatssterne</h3>
<p>Die Monate fliegen genauso und beginnen an den Sonnenabschnitten (节), etwa am 4. bis 8. jedes Monats. In einem Jahr der Ratte, des Hasen, des Pferdes oder des Hahns hat der erste Monat die 8 in der Mitte; in einem Jahr des Büffels, Drachen, der Ziege oder des Hundes die 5; in einem Jahr des Tigers, der Schlange, des Affen oder des Schweins die 2. Dann jeden Monat eins weniger.</p>
<h3>Die Belastungen</h3>
<ul><li><b>5 Gelb</b> (五黃) und <b>2 Schwarz</b> (二黑): Wo sie in einem Jahr landen, rät die Tradition, den Bereich ruhig zu halten – keine Bauarbeiten, kein Graben, keine schwere Renovierung – und schwächt ihre Erde mit Metall (Lektion 15).</li>
<li><b>Tai Sui</b> (太歲), der Großherzog des Jahres, sitzt im Berg des Jahrestieres. Die Tradition rät, dort nicht zu graben oder zu bauen und nicht mit dem Blick zu ihm zu sitzen.</li>
<li><b>Der Jahresbrecher</b> (歲破) ist der Berg genau gegenüber von Tai Sui – auch er bleibt ungestört.</li>
<li><b>Die Drei Tötungen</b> (三煞) umfassen eine ganze Himmelsrichtung. Die Tradition rät, ihnen eher den Rücken zuzuwenden, als in sie zu blicken, und dort keine Bauarbeiten zu beginnen.</li></ul>
<h3>Im Beispielhaus</h3>
<p>2027 steht die 5 Gelb im <b>Norden</b> – am Sitz des Beispielhauses, wo sein Bergstern 9 steht. Die Tradition würde den Norden dieses Jahr ruhig halten: keine Renovierung dort, keine neuen schweren Möbel. Die 2 Schwarz steht im Westen, bei Berg 6 und Wasser 1.</p>
<p class="tip">Jahressterne zählen vor allem dort, wo die eigenen Sterne einer Wohnung schon empfindlich sind, und wo Aktivität ist: an einer Haustür, in einem belebten Raum. Der Bildschirm „Dieses Jahr“ und „Die Sterne dieses Jahres zeigen“ bei Ihrer Wohnung legen beides für Sie übereinander.</p>`,
      quiz: [
        { q: 'Wann beginnt das Jahr der Jahressterne?', opts: ['Am 1. Januar', 'Zum chinesischen Neujahr', 'Mit Li Chun, um den 4. Februar', 'Zur Wintersonnenwende'], a: 2, ex: 'Die Jahre der Fliegenden Sterne beginnen mit Li Chun, dem Frühlingsbeginn, um den 4. Februar.' },
        { q: '2026 stand die 1 in der Mitte. Welcher Stern steht 2027 in der Mitte?', opts: ['2', '9', '1', '5'], a: 1, ex: 'Der Zentralstern sinkt jedes Jahr um eins: 1, dann 9.' },
        { q: 'Was rät die Tradition dort, wo die 5 Gelb in einem Jahr landet?', opts: ['Dort eine Renovierung beginnen', 'Den Bereich ruhig halten und Metall verwenden', 'Dort ein Feuer anzünden', 'Nichts – sie zählt nur in Periode 5'], a: 1, ex: 'Den Bereich ruhig halten – keine Bauarbeiten, kein Graben – und mit Metall ihre Erde schwächen.' },
      ] } },

  { id: 'remedies', n: 15, zh: '化解', premium: true,
    en: { title: 'Remedies with the five elements', summary: 'What the tradition does, what it doesn\'t, and what is modern marketing',
      body: `<p>When a palace has a difficult star, the tradition has three ways of dealing with it, in this order:</p>
<ol><li><b>Use the room for something else.</b> A difficult palace becomes the storeroom, the bathroom, the quiet corridor. The best palaces get the bedroom, the desk, the front door. This is the most important remedy, and it costs nothing.</li>
<li><b>Keep it quiet or activate it.</b> Movement, noise and open doors “wake up” a star – good for a timely water star, not for the 5 or the 2. Leave a difficult area calm.</li>
<li><b>Use the elements.</b> The tradition weakens a difficult star with the element it <b>produces</b>, which draws its strength away: metal for the earth of the 2 and 5, fire for the wood of the 3, water for the metal of the 7.</li></ol>
<div data-diagram="remedy"></div>
<h3>What this means in a home</h3>
<p>“Metal” can be a metal lamp, a brass bowl, a metal wind chime with hollow rods, white and metallic colours. “Fire” can be warm light and red. “Water” can be still water or dark blue. Nothing has to be expensive or exotic – the element is what matters.</p>
<h3>What the tradition doesn't do</h3>
<p class="tip">The classical texts work with the land, water, mountains, the elements and time. Many products sold today as feng shui “cures” – figurines, special crystals, lucky charms, bowls of coins for wealth – are modern marketing, not part of the classical method. This course doesn't sell or recommend any. And no remedy replaces a doctor, a lawyer or a repair: if something in a home is broken, fix it.</p>
<p>In the <b>sample house</b>, the East (2-5) and the Northwest (5-2) would be the places for storage or a bathroom, with a metal object if they are used at all. In 2027, with the annual 5 in the North, the sitting is left calm for the year.</p>`,
      quiz: [
        { q: 'What is the first remedy of the tradition?', opts: ['Buying a figurine', 'Using the room for something else', 'Moving house', 'Painting everything red'], a: 1, ex: 'Using a difficult palace for storage or a bathroom, and the best palaces for living, comes first and costs nothing.' },
        { q: 'Which element weakens the earth of the 2 and the 5?', opts: ['Fire', 'Wood', 'Metal', 'Water'], a: 2, ex: 'Earth produces metal, so metal draws strength away from earth.' },
        { q: 'Why does the tradition avoid fire next to the 5?', opts: ['Fire produces earth and would feed the 5', 'Fire controls earth too strongly', 'Fire is always bad', 'It doesn\'t; fire is the remedy'], a: 0, ex: 'Fire produces earth: it would strengthen the 5 instead of weakening it.' },
      ] },
    de: { title: 'Ausgleich mit den fünf Elementen', summary: 'Was die Tradition tut, was nicht, und was modernes Marketing ist',
      body: `<p>Hat ein Palast einen schwierigen Stern, kennt die Tradition drei Wege, damit umzugehen, in dieser Reihenfolge:</p>
<ol><li><b>Den Raum anders nutzen.</b> Ein schwieriger Palast wird zum Abstellraum, Bad, ruhigen Flur. Die besten Paläste bekommen das Schlafzimmer, den Schreibtisch, die Haustür. Das ist der wichtigste Ausgleich, und er kostet nichts.</li>
<li><b>Ruhig halten oder aktivieren.</b> Bewegung, Lärm und offene Türen „wecken“ einen Stern – gut für einen zeitgemäßen Wasserstern, nicht für die 5 oder die 2. Einen schwierigen Bereich lässt man ruhig.</li>
<li><b>Die Elemente nutzen.</b> Die Tradition schwächt einen schwierigen Stern mit dem Element, das er <b>nährt</b> – es zieht ihm Kraft ab: Metall für die Erde der 2 und 5, Feuer für das Holz der 3, Wasser für das Metall der 7.</li></ol>
<div data-diagram="remedy"></div>
<h3>Was das in einer Wohnung heißt</h3>
<p>„Metall“ kann eine Metalllampe sein, eine Messingschale, ein Windspiel aus Metall mit hohlen Röhren, Weiß und Metallfarben. „Feuer“ kann warmes Licht und Rot sein. „Wasser“ kann stilles Wasser oder Dunkelblau sein. Nichts muss teuer oder exotisch sein – es kommt auf das Element an.</p>
<h3>Was die Tradition nicht tut</h3>
<p class="tip">Die klassischen Texte arbeiten mit dem Land, mit Wasser, Bergen, den Elementen und der Zeit. Viele Produkte, die heute als Feng-Shui-„Heilmittel“ verkauft werden – Figuren, besondere Kristalle, Glücksbringer, Münzschalen für Reichtum –, sind modernes Marketing, kein Teil der klassischen Methode. Dieser Kurs verkauft oder empfiehlt keines davon. Und kein Ausgleich ersetzt einen Arzt, einen Anwalt oder eine Reparatur: Ist in einer Wohnung etwas kaputt, reparieren Sie es.</p>
<p>Im <b>Beispielhaus</b> wären der Osten (2-5) und der Nordwesten (5-2) die Orte für Abstellraum oder Bad, mit einem Gegenstand aus Metall, wenn sie überhaupt genutzt werden. 2027, mit der Jahres-5 im Norden, bleibt der Sitz für dieses Jahr ruhig.</p>`,
      quiz: [
        { q: 'Was ist der erste Ausgleich der Tradition?', opts: ['Eine Figur kaufen', 'Den Raum anders nutzen', 'Umziehen', 'Alles rot streichen'], a: 1, ex: 'Einen schwierigen Palast als Abstellraum oder Bad nutzen und die besten Paläste zum Wohnen – das kommt zuerst und kostet nichts.' },
        { q: 'Welches Element schwächt die Erde der 2 und der 5?', opts: ['Feuer', 'Holz', 'Metall', 'Wasser'], a: 2, ex: 'Erde nährt Metall, daher zieht Metall der Erde Kraft ab.' },
        { q: 'Warum vermeidet die Tradition Feuer neben der 5?', opts: ['Feuer nährt Erde und würde die 5 stärken', 'Feuer kontrolliert Erde zu stark', 'Feuer ist immer schlecht', 'Tut sie nicht; Feuer ist der Ausgleich'], a: 0, ex: 'Feuer nährt Erde: Es würde die 5 stärken statt schwächen.' },
      ] } },

  { id: 'reading', n: 16, zh: '合參', premium: true,
    en: { title: 'Putting it together: reading a home', summary: 'The sample house, step by step – and choosing dates',
      body: `<p>Everything comes together in a reading. Practitioners follow roughly the same order every time:</p>
<ol><li><b>Look at the place first.</b> The street, the land, the neighbours, where the light comes from, the front door (lesson 6). The chart never overrules what you see.</li>
<li><b>Measure the facing</b> carefully, three times (lesson 5), and check for void lines.</li>
<li><b>Find the period</b> of the building (lesson 8) and <b>build the chart</b> (lessons 10–11).</li>
<li><b>Look for a formation</b> (lesson 13).</li>
<li><b>Read each palace</b>: timeliness, the pair of stars, the use of the room (lessons 9, 12).</li>
<li><b>Add the time stars</b> of this year and month (lesson 14).</li>
<li><b>Decide on remedies</b>, starting with the use of the rooms (lesson 15).</li></ol>
<div data-diagram="sample"></div>
<h3>The sample house, read</h3>
<ul><li><b>Form:</b> facing South onto a quiet street, a garden behind.</li>
<li><b>Chart:</b> Period 8, facing South 2 – double stars at the facing.</li>
<li><b>South (facing, 8-3-8):</b> the front door and an open living area keep the retreating 8 water star active; a solid bookshelf there gives the 8 mountain star something to rest on.</li>
<li><b>North (sitting, 9-4-7):</b> the mountain star 9 – the ruling star of Period 9 – at the back. A good place for the main bedroom. In 2027 the annual 5 is here, so no renovation in the North this year.</li>
<li><b>West (6-1-1):</b> the classic 1-6, with the coming water star 1 – a good place for a study or home office.</li>
<li><b>East (2-6-5) and Northwest (5-9-2):</b> the 2 and 5 together – storage, bathroom, utility room.</li></ul>
<h3>Choosing dates</h3>
<p>Moving in, starting a renovation, opening a business: the tradition also chooses <b>when</b>. Date selection (擇日) is its own discipline, based on the Chinese calendar. BaZi Academy has an almanac for it; this course only adds one rule from Flying Stars: don't start building work in the area of this year's 5 Yellow, 2 Black, Tai Sui or Year Breaker.</p>
<p class="tip">You have finished the course. Try it on your own home – and remember that a reading describes what the tradition sees in a place. What you make of a home is up to you.</p>`,
      quiz: [
        { q: 'What comes first in a reading?', opts: ['The chart', 'The annual stars', 'Looking at the place itself', 'The remedies'], a: 2, ex: 'Form comes first: the street, the land, the light and the front door. The chart never overrules what you see.' },
        { q: 'In the sample house, where would the main bedroom go?', opts: ['The East (2-5)', 'The North, with the mountain star 9', 'The Northwest (5-2)', 'The centre'], a: 1, ex: 'The North has the mountain star 9, the ruling star of Period 9, at the back of the house – good for rest.' },
        { q: 'What does Flying Stars add to choosing a date for building work?', opts: ['Nothing', 'Not to start in the area of this year\'s 5 Yellow, 2 Black, Tai Sui or Year Breaker', 'Always start on 4 February', 'Only start in Period 9'], a: 1, ex: 'Building work is not started in the areas of the year\'s afflictions.' },
      ] },
    de: { title: 'Alles zusammen: eine Wohnung deuten', summary: 'Das Beispielhaus Schritt für Schritt – und die Wahl des Datums',
      body: `<p>In einer Deutung kommt alles zusammen. Praktiker folgen fast immer derselben Reihenfolge:</p>
<ol><li><b>Zuerst den Ort ansehen.</b> Die Straße, das Gelände, die Nachbarn, woher das Licht kommt, die Haustür (Lektion 6). Die Karte setzt sich nie über das hinweg, was Sie sehen.</li>
<li><b>Die Front messen</b>, sorgfältig und dreimal (Lektion 5), und auf leere Linien achten.</li>
<li><b>Die Periode</b> des Gebäudes bestimmen (Lektion 8) und <b>die Karte aufbauen</b> (Lektionen 10–11).</li>
<li><b>Nach einer Formation suchen</b> (Lektion 13).</li>
<li><b>Jeden Palast lesen</b>: Zeitgemäßheit, das Sternpaar, die Nutzung des Raumes (Lektionen 9, 12).</li>
<li><b>Die Zeitsterne</b> dieses Jahres und Monats hinzunehmen (Lektion 14).</li>
<li><b>Über einen Ausgleich entscheiden</b>, beginnend mit der Nutzung der Räume (Lektion 15).</li></ol>
<div data-diagram="sample"></div>
<h3>Das Beispielhaus, gedeutet</h3>
<ul><li><b>Form:</b> Front nach Süden zu einer ruhigen Straße, hinten ein Garten.</li>
<li><b>Karte:</b> Periode 8, Front Süden 2 – Doppelsterne an der Front.</li>
<li><b>Süden (Front, 8-3-8):</b> Die Haustür und ein offener Wohnbereich halten den weichenden Wasserstern 8 aktiv; ein festes Bücherregal gibt dort dem Bergstern 8 Halt.</li>
<li><b>Norden (Sitz, 9-4-7):</b> der Bergstern 9 – der herrschende Stern der Periode 9 – an der Rückseite. Ein guter Ort für das Hauptschlafzimmer. 2027 steht die Jahres-5 hier, also in diesem Jahr keine Renovierung im Norden.</li>
<li><b>Westen (6-1-1):</b> die klassische 1-6, mit dem kommenden Wasserstern 1 – ein guter Ort für ein Arbeitszimmer.</li>
<li><b>Osten (2-6-5) und Nordwesten (5-9-2):</b> die 2 und die 5 zusammen – Abstellraum, Bad, Hauswirtschaftsraum.</li></ul>
<h3>Die Wahl des Datums</h3>
<p>Einziehen, eine Renovierung beginnen, ein Geschäft eröffnen: Die Tradition wählt auch das <b>Wann</b>. Die Datumswahl (擇日) ist eine eigene Disziplin, die auf dem chinesischen Kalender beruht. Die BaZi Academy hat dafür einen Almanach; dieser Kurs fügt nur eine Regel der Fliegenden Sterne hinzu: Beginnen Sie keine Bauarbeiten im Bereich der 5 Gelb, der 2 Schwarz, von Tai Sui oder dem Jahresbrecher dieses Jahres.</p>
<p class="tip">Sie haben den Kurs abgeschlossen. Probieren Sie es an Ihrer eigenen Wohnung – und denken Sie daran: Eine Deutung beschreibt, was die Tradition in einem Ort sieht. Was Sie aus einer Wohnung machen, liegt bei Ihnen.</p>`,
      quiz: [
        { q: 'Was kommt in einer Deutung zuerst?', opts: ['Die Karte', 'Die Jahressterne', 'Den Ort selbst ansehen', 'Der Ausgleich'], a: 2, ex: 'Die Form kommt zuerst: Straße, Gelände, Licht und Haustür. Die Karte setzt sich nie über das hinweg, was Sie sehen.' },
        { q: 'Wohin käme im Beispielhaus das Hauptschlafzimmer?', opts: ['In den Osten (2-5)', 'In den Norden, mit dem Bergstern 9', 'In den Nordwesten (5-2)', 'In die Mitte'], a: 1, ex: 'Der Norden hat den Bergstern 9, den herrschenden Stern der Periode 9, an der Rückseite des Hauses – gut zum Ruhen.' },
        { q: 'Was fügen die Fliegenden Sterne der Datumswahl für Bauarbeiten hinzu?', opts: ['Nichts', 'Nicht im Bereich der 5 Gelb, 2 Schwarz, von Tai Sui oder dem Jahresbrecher dieses Jahres zu beginnen', 'Immer am 4. Februar beginnen', 'Nur in Periode 9 beginnen'], a: 1, ex: 'Bauarbeiten beginnen nicht in den Bereichen der Belastungen des Jahres.' },
      ] } },
];

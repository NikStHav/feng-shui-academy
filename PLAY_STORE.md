# Publishing Feng Shui Academy on Google Play

> **Plan: free download with a one-time Premium unlock, published by NSH Holding GmbH.** Billing plugin `@capgo/native-purchases`.
> Premium (`fengshui_premium`): **launch price €4.99**, later **€7.99** (after about 20 reviews – just change the price in Play
> Console, no new app version needed; don't advertise it as a discount).
> Free: lessons 1–6 with their quizzes, This year (annual and monthly stars), My home (Flying Star charts of your homes), the
> compass, the practice quiz and the page about the sources. Premium: lessons 7–16 and their quizzes. Ads: none · Subscription: none.

## 1. One-time setup

1. **Google Play developer account.** If the GmbH already has one for BaZi Academy, use the same account – nothing to do here.
   Otherwise create it at <https://play.google.com/console> (one-time fee of US$25) as an **Organization** for NSH Holding GmbH,
   with the GmbH's **D-U-N-S number**, the payments profile (VAT ID DE345104874) and the **trader status** (EU Digital Services Act),
   as described in BaZi Academy's `PLAY_STORE.md`.
2. **Create an upload key** for this app (keep the file and passwords safe; you need them for every update):
   ```bash
   keytool -genkeypair -v -keystore fengshui-upload.jks -alias fengshui-upload \
     -keyalg RSA -keysize 2048 -validity 10000
   ```
   Google Play App Signing manages the actual app signing key. This file is only the *upload* key.
3. **Add the GitHub secrets** (repository → Settings → Secrets and variables → Actions):
   | Secret | Value |
   |---|---|
   | `ANDROID_KEYSTORE_BASE64` | output of `base64 -w0 fengshui-upload.jks` |
   | `ANDROID_KEYSTORE_PASSWORD` | keystore password |
   | `ANDROID_KEY_ALIAS` | `fengshui-upload` |
   | `ANDROID_KEY_PASSWORD` | key password |

   To build locally instead, create `android/keystore.properties` (it is gitignored):
   ```properties
   storeFile=/absolute/path/fengshui-upload.jks
   storePassword=...
   keyAlias=fengshui-upload
   keyPassword=...
   ```

## 2. Build the bundle

Run the workflow **Feng Shui Academy (Android)** (Actions tab → *Run workflow*). Once the secrets exist, it also builds the signed
bundle: download the artifact `feng-shui-academy-release-aab`. Each run uses the run number as `versionCode`, so every upload has a
higher version. Bump `versionName` in `android/app/build.gradle` for user-visible versions.

## 3. Create the app in Play Console

*Home → Create app*:
- App name: **Feng Shui Academy**
- Default language: English (United States)
- App or game: App · Free (contains in-app purchases)
- Category: **Education** (alternative: Lifestyle)
- Package name: `app.fengshuiacademy` (the reverse of the domain fengshuiacademy.app). It is permanent after the first upload.
- Email: `support@baziacademy.app` (until the app has its own address) · Website: `https://fengshuiacademy.app/`

### Premium in-app product

Play only lets you create in-app products after you have uploaded a build that contains the billing library, so first upload the
`.aab` to the *Internal testing* track. Then go to **Monetize with Play → Products → In-app products → Create product**:
- Product ID: **`fengshui_premium`** (must match `www/js/premium.js`)
- Name `Feng Shui Academy Premium`, description `The full course: lessons 7–16 with all quizzes. One-time purchase.`
- Price **€4.99** (launch price; later €7.99), then **Activate**. Google suggests prices for other countries – accept them.
- German: name `Feng Shui Academy Premium`, description `Der ganze Kurs: Lektionen 7–16 mit allen Quiz. Einmaliger Kauf.`
- Spanish: name `Feng Shui Academy Premium`, description `El curso completo: lecciones 7–16 con todos los tests. Pago único.`

To test without being charged, add your Google account under *Settings → License testing*.

### Store listing

*Grow users → Store presence → Main store listing*:

**App name** (max. 30 characters): Feng Shui Academy

**Short description** (max. 80 characters):
> Learn Flying Stars feng shui: the stars of the year, your home chart, a compass

**Full description:**
> Learn Flying Stars feng shui (玄空飛星), the classical Chinese school that reads a home through space and time – step by step, in plain words.
>
> THIS YEAR
> The annual stars of every year and month, on the real solar calendar (the year begins at Li Chun, the months at the solar terms):
> • Where the 5 Yellow, the 2 Black, Tai Sui, the Year Breaker and the Three Killings are this year
> • Tap any area of your home to read what the tradition says about it
> • North or South at the top – as in modern maps or in the classical books
> • Look ahead to next year, or back to any year
>
> YOUR HOME
> Enter the direction your home faces and the year it was built, and the app draws its Flying Star chart:
> • The period of your home, with the mountain, water and period star of every palace
> • Replacement stars, Li Chun and the edge cases handled the way the classical tables do it
> • What stands out in your chart: double stars at the facing or sitting, special formations and more
> • This year's stars on top of your chart
> • Save several homes – your flat, your office, a home you are thinking of buying
>
> COMPASS
> A luopan-style compass with the 24 mountains and the eight trigrams. Measure the facing of your home with your phone's compass, or enter the degrees from a real one, and use it straight away for a new home chart.
>
> LEARN STEP BY STEP
> 16 short lessons take you from zero to reading a home:
> • What feng shui is – and isn't; qi, the two schools, sitting and facing
> • Yin and yang, the five elements, the eight trigrams and the Lo Shu square
> • The compass and the 24 mountains, and form school: the land around your home
> • Eight Mansions, the house Kua and your personal Kua
> • The three cycles and nine periods – and why Period 9 matters
> • The nine stars, building a chart step by step, mountain and water stars
> • Reading the combinations, special charts, the annual and monthly stars
> • Remedies with the five elements – what the tradition does, what it doesn't, and what is modern marketing
> • Putting it together: reading a sample house, step by step
> Interactive pictures let you try things out: fly the stars yourself, turn the compass, build a chart.
>
> PRACTISE
> Every lesson ends with a short quiz, and the practice quiz mixes questions from all lessons.
>
> HONEST ABOUT ITS SOURCES
> The app follows one school, San Yuan Xuan Kong Flying Stars as written down by Shen Zhureng, and says so. A page on the sources names the classical texts, and where lineages differ, the lessons say which view the app uses.
>
> FREE TO TRY – ONE PURCHASE, NO SUBSCRIPTION
> Lessons 1–6 with their quizzes, This year, your home charts, the compass, the practice quiz and the sources are free. One single purchase unlocks the full course forever: lessons 7–16 with all their quizzes.
>
> PRIVATE BY DESIGN
> Works completely offline. No account, no ads, no tracking. Your homes never leave your phone. English, German and Spanish, and dark mode.
>
> Feng shui is a traditional Chinese practice. This app explains what the tradition says; it is for learning and makes no promises about health, money or luck.

**Graphics** (in `resources/`):
- App icon 512×512: `play-icon-512.png`
- Feature graphic 1024×500: `feature-graphic.png` (German: `feature-graphic-de.png`, Spanish: `feature-graphic-es.png`)
- Phone screenshots: `store-screenshots/en/android-phone/` (1080×1920), all 8 in order, `1-this-year` to `8-lesson-quiz`.

### App content (Policy section)

| Item | Answer |
|---|---|
| Privacy policy URL | `https://fengshuiacademy.app/privacy.html` (German: `https://fengshuiacademy.app/datenschutz.html`) |
| Ads | No ads |
| In-app purchases | Yes – one non-consumable product (`fengshui_premium`) |
| App access | All functionality available without login |
| Content rating (IARC questionnaire) | Category "Reference, News, or Educational"; answer *No* to violence, sexuality, gambling and similar questions. Expected rating: Everyone / PEGI 3 / USK 0 |
| Target audience | 13+ (or 18+); not designed for children |
| Data safety | **No data collected, no data shared.** All data stays on the device. The purchase is handled by Google Play, not by the app |
| Government / financial / health app | No |

## 4. Release

1. *Testing → Closed testing*: create a track, upload the `.aab`, add testers (an email list or Google Group), and roll it out.
2. After the test period: *Production → Create new release*, upload the bundle or promote the tested release, then send it for review.
3. Review usually takes from a few days up to about a week for new apps.

## Updates

Change the code, run the workflow again, and upload the new `.aab` to a track. The `versionCode` increases automatically.

## Screenshots and graphics

They are made from the app itself, with Premium switched on and a sample home ("Our flat", facing 165°, built 2006):
```bash
node tools/store-screenshots.cjs store-screenshots
```
```bash
node tools/render-icons.cjs
```
The first command makes all screenshots (English, German, Spanish; Android and both iPhone sizes). The second makes the icons and the
feature graphics. Run them again after visible changes to the app.

## German store listing (Deutsch)

In Play Console → *Main store listing* → **Manage translations → Add your own translations → German (de-DE)**, then paste:

**App name:** Feng Shui Academy

**Short description** (max. 80 characters):
> Feng Shui der Fliegenden Sterne lernen: Jahressterne, Ihre Wohnung, Kompass

**Full description:**
> Lernen Sie Feng Shui der Fliegenden Sterne (玄空飛星), die klassische chinesische Schule, die eine Wohnung nach Raum und Zeit liest – Schritt für Schritt und in einfachen Worten.
>
> DIESES JAHR
> Die Jahressterne jedes Jahres und Monats, nach dem echten Sonnenkalender (das Jahr beginnt mit Li Chun, die Monate mit den Solartermen):
> • Wo in diesem Jahr die 5 Gelb, die 2 Schwarz, Tai Sui, der Jahresbrecher und die Drei Tötungen stehen
> • Tippen Sie auf einen Bereich Ihrer Wohnung und lesen Sie, was die Tradition dazu sagt
> • Norden oder Süden oben – wie auf heutigen Karten oder wie in den klassischen Büchern
> • Ein Blick auf das nächste Jahr oder zurück auf jedes beliebige Jahr
>
> IHRE WOHNUNG
> Geben Sie die Ausrichtung Ihrer Wohnung und das Baujahr ein, und die App zeichnet ihre Fliegende-Sterne-Karte:
> • Die Periode Ihrer Wohnung, mit Berg-, Wasser- und Periodenstern in jedem Palast
> • Ersatzsterne, Li Chun und Grenzfälle so, wie es die klassischen Tabellen tun
> • Was in Ihrer Karte auffällt: Doppelsterne an Front oder Sitz, besondere Formationen und mehr
> • Die Sterne dieses Jahres direkt auf Ihrer Karte
> • Mehrere Wohnungen speichern – Ihre Wohnung, Ihr Büro, eine Wohnung, die Sie kaufen möchten
>
> KOMPASS
> Ein Kompass im Stil des Luopan mit den 24 Bergen und den acht Trigrammen. Messen Sie die Ausrichtung Ihrer Wohnung mit dem Kompass Ihres Handys oder geben Sie die Grad eines echten Kompasses ein, und legen Sie damit gleich eine neue Karte an.
>
> SCHRITT FÜR SCHRITT LERNEN
> 16 kurze Lektionen führen Sie von null bis zum Lesen einer Wohnung:
> • Was Feng Shui ist – und was nicht; Qi, die zwei Schulen, Sitz und Front
> • Yin und Yang, die fünf Elemente, die acht Trigramme und das Lo-Shu-Quadrat
> • Der Kompass und die 24 Berge, und die Formschule: das Land um Ihre Wohnung
> • Acht Häuser, das Kua des Hauses und Ihr persönliches Kua
> • Die drei Zyklen und neun Perioden – und warum Periode 9 wichtig ist
> • Die neun Sterne, eine Karte Schritt für Schritt aufbauen, Berg- und Wassersterne
> • Die Kombinationen lesen, besondere Karten, Jahres- und Monatssterne
> • Abhilfen mit den fünf Elementen – was die Tradition tut, was nicht, und was modernes Marketing ist
> • Alles zusammen: ein Beispielhaus Schritt für Schritt lesen
> Interaktive Bilder laden zum Ausprobieren ein: Lassen Sie die Sterne selbst fliegen, drehen Sie den Kompass, bauen Sie eine Karte.
>
> ÜBEN
> Jede Lektion endet mit einem kurzen Quiz, und das Übungsquiz mischt Fragen aus allen Lektionen.
>
> EHRLICH ÜBER DIE QUELLEN
> Die App folgt einer Schule, den Fliegenden Sternen des San Yuan Xuan Kong, wie Shen Zhureng sie aufgeschrieben hat, und sagt das offen. Eine Seite über die Quellen nennt die klassischen Texte, und wo Linien sich unterscheiden, sagen die Lektionen, welcher Sicht die App folgt.
>
> KOSTENLOS TESTEN – EIN KAUF, KEIN ABO
> Die Lektionen 1–6 mit ihren Quiz, Dieses Jahr, die Karten Ihrer Wohnungen, der Kompass, das Übungsquiz und die Quellen sind kostenlos. Ein einziger Kauf schaltet den ganzen Kurs für immer frei: die Lektionen 7–16 mit allen Quiz.
>
> PRIVAT VON GRUND AUF
> Funktioniert komplett offline. Kein Konto, keine Werbung, kein Tracking. Ihre Wohnungen verlassen nie Ihr Handy. Deutsch, Englisch und Spanisch, mit Dunkelmodus.
>
> Feng Shui ist eine traditionelle chinesische Praxis. Diese App erklärt, was die Tradition sagt; sie dient dem Lernen und verspricht nichts über Gesundheit, Geld oder Glück.

**Graphics:** feature graphic `resources/feature-graphic-de.png`; screenshots `store-screenshots/de/android-phone/` (all 8 in order).

## Spanish store listing (Español)

In Play Console → *Main store listing* → **Manage translations → Add your own translations**, add **Spanish (Latin America) es-419**,
**Spanish (Spain) es-ES** and **Spanish (United States) es-US**, and paste the same texts into all three. They use neutral Spanish
with *tú*, as in the app.

**App name:** Feng Shui Academy

**Short description** (max. 80 characters):
> Aprende feng shui de Estrellas Voladoras: estrellas del año, tu casa, brújula

**Full description:**
> Aprende el feng shui de las Estrellas Voladoras (玄空飛星), la escuela clásica china que lee una casa a través del espacio y del tiempo – paso a paso y en palabras sencillas.
>
> ESTE AÑO
> Las estrellas anuales de cada año y de cada mes, según el verdadero calendario solar (el año empieza en Li Chun y los meses en los términos solares):
> • Dónde están este año el 5 Amarillo, el 2 Negro, el Tai Sui, el Rompedor del Año y los Tres Asesinos
> • Toca cualquier zona de tu casa y lee lo que dice la tradición sobre ella
> • El norte o el sur arriba – como en los mapas modernos o como en los libros clásicos
> • Mira el año que viene o vuelve a cualquier año
>
> TU CASA
> Introduce hacia dónde mira tu casa y el año en que se construyó, y la app dibuja su carta de Estrellas Voladoras:
> • El periodo de tu casa, con la estrella de montaña, de agua y del periodo de cada palacio
> • Estrellas de reemplazo, Li Chun y los casos límite tal como lo hacen las tablas clásicas
> • Lo que destaca en tu carta: estrellas dobles en la orientación o en el asiento, formaciones especiales y más
> • Las estrellas de este año encima de tu carta
> • Guarda varias casas – tu piso, tu oficina, una casa que piensas comprar
>
> BRÚJULA
> Una brújula al estilo del luopan con las 24 montañas y los ocho trigramas. Mide la orientación de tu casa con la brújula del móvil, o introduce los grados de una brújula de verdad, y úsala enseguida para una carta nueva.
>
> APRENDE PASO A PASO
> 16 lecciones breves te llevan desde cero hasta leer una casa:
> • Qué es el feng shui – y qué no; el qi, las dos escuelas, el asiento y la orientación
> • El yin y el yang, los cinco elementos, los ocho trigramas y el cuadrado Lo Shu
> • La brújula y las 24 montañas, y la escuela de la forma: el terreno alrededor de tu casa
> • Las Ocho Mansiones, el Kua de la casa y tu Kua personal
> • Los tres ciclos y los nueve periodos – y por qué importa el Periodo 9
> • Las nueve estrellas, construir una carta paso a paso, estrellas de montaña y de agua
> • Leer las combinaciones, cartas especiales, las estrellas anuales y mensuales
> • Remedios con los cinco elementos – qué hace la tradición, qué no, y qué es marketing moderno
> • Todo junto: leer una casa de ejemplo paso a paso
> Las imágenes interactivas te dejan probarlo todo: haz volar las estrellas, gira la brújula, construye una carta.
>
> PRACTICA
> Cada lección termina con un test breve, y el test de práctica mezcla preguntas de todas las lecciones.
>
> HONESTA CON SUS FUENTES
> La app sigue una escuela, las Estrellas Voladoras San Yuan Xuan Kong tal como las escribió Shen Zhureng, y lo dice. Una página sobre las fuentes nombra los textos clásicos, y donde los linajes difieren, las lecciones dicen qué visión sigue la app.
>
> PRUÉBALA GRATIS – UNA SOLA COMPRA, SIN SUSCRIPCIÓN
> Las lecciones 1–6 con sus tests, Este año, las cartas de tus casas, la brújula, el test de práctica y las fuentes son gratis. Una única compra desbloquea el curso completo para siempre: las lecciones 7–16 con todos sus tests.
>
> PRIVADA POR DISEÑO
> Funciona totalmente sin conexión. Sin cuenta, sin anuncios, sin rastreo. Tus casas nunca salen de tu móvil. Español, inglés y alemán, con modo oscuro.
>
> El feng shui es una práctica tradicional china. Esta app explica lo que dice la tradición; sirve para aprender y no promete nada sobre la salud, el dinero o la suerte.

**Graphics:** feature graphic `resources/feature-graphic-es.png`; screenshots `store-screenshots/es/android-phone/` (all 8 in order).

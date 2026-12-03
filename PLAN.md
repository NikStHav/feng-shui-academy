# Feng Shui Academy – plan

The third Academy app, next to BaZi Academy and I Ching Academy. Same stack, structure, price model and release
process. Written 3 December 2026.

## 1. In one paragraph

An offline app for Android, iPhone and the browser that teaches **Flying Stars feng shui (玄空飛星)** step by step and
applies it to the user's own home: you measure the facing direction, enter when the building was built, and the
app draws the chart and explains it, lesson by lesson. Eight Mansions (八宅) and the annual and monthly stars come
with it. It is a course with a calculator inside, not a calculator for people who already know the system. That is
the gap: the Flying Stars apps on the App Store (Azure Pro, Feng Shui Master, Life Compass, FengShui Analytic,
feng shui tool) are calculators for practitioners, I found none on Android, and there is no German learning app.

## 2. Positioning

| | |
|---|---|
| Name | **Feng Shui Academy** – decided (no app has this exact name; "FBA Academy Fengshui" is the closest). Store name e.g. *Feng Shui Academy: Flying Stars* |
| Subtitle | *Learn feng shui for your home* (≤ 30) |
| Domain | **`fengshuiacademy.app`** – decided, registered at netcup (netcup name servers; DNS records for GitHub Pages added in phase 2). No `.de` forwarder: `fengshuiacademy.de` and `fengshuiakademie.de` are taken, and the app is found in the stores anyway. The domain carries the privacy policy, support page and Impressum the stores require, and the web version |
| Bundle ID | **`app.fengshuiacademy`** – fixed, from the domain (cannot be changed after the first upload) |
| Publisher | NSH Holding GmbH, as the other two |
| Languages at launch | **German and English** (BaZi has DE/EN/ES, I Ching only EN). Spanish later with BaZi's process |
| Hook | **Period 9** (4 Feb 2024 – 4 Feb 2044): "Is your home good for Period 9?" Every home built before 2024 is a Period 8 (or older) house |
| Tone | Like the other two: teaches the tradition plainly, names the school it follows, no promises, sells nothing physical (no crystals, no "cures" shop) |

### Which school

Pick one and say so in the app and on the website. Proposal: **San Yuan Xuan Kong Flying Stars**, the 24 mountains
on the magnetic compass, periods counted from Li Chun, the classic forward/backward flight rules, and **replacement
stars (替卦) shown as an option** for facings within 3° of a mountain boundary (the rule schools disagree on most).
Each choice is backed by the sources in `SOURCES.md` and the other views are explained in the lessons (see §9).

## 3. Features

### Free

- **Learn:** lessons 1–6 (see §4) with interactive pictures and a short quiz each.
- **This year's stars:** the annual chart for everyone (centre star, 5 Yellow, 2 Black, Tai Sui, Year Breaker,
  Three Killings) with what to avoid where. This is the seasonal traffic driver: searches for "Feng Shui 2027"
  peak in January and February.
- **My home:** one home, with its natal chart drawn (period, mountain and water stars in all nine palaces).
- **Compass:** measure the facing direction with the phone, or enter degrees from a real compass.
- **Quiz:** the basic categories.

### Premium (one-time purchase, product ID `fengshui_premium`)

- Lessons 7–16 and their quizzes.
- The **reading** of the home chart: each palace's mountain/water combination explained, timely and untimely stars
  for Period 9, special formations (double facing, double sitting, combination of ten, parent strings, pearl
  strings, Fu Yin / Fan Yin).
- **Monthly stars** overlaid on the home, with a reminder when they change (at each solar-term "Jie", ~5th of the month).
- **Eight Mansions** for the home (house Kua from the sitting direction) and for each person in it (personal Kua),
  with good and bad sectors for bed, desk and door.
- **Floor plan:** put a photo or drawing of the plan under the 3×3 grid, rotate it to the facing direction,
  drag the corners to fit. The stars are drawn in each room.
- Unlimited homes (friends, the office, a flat you're thinking of renting) and **compare homes**.
- **Room by room:** "where should the bed / desk / front door go", combining natal, annual and Eight Mansions stars.
- Share the chart as an image, backup.

Price: launch **€4.99**, later **€7.99** (same approach as BaZi: change the price point after about 20 ratings, no new
version needed). Apple and Google offer no simple cross-app bundle for in-app purchases, so no bundle with the other
two apps.

### Not in version 1

Daily stars, Water Dragon formulas, Xuan Kong Da Gua, San He water methods, a luopan with all rings, AR. They can
come later as "advanced" lessons if people ask.

## 4. The course (16 lessons)

Each lesson: interactive picture(s), terms with characters and pinyin, a worked example on the sample house, a quiz.
The sample house is the same in every lesson (e.g. a south-facing Period 8 house), so the learner builds one chart from
start to finish.

| # | Lesson | Interactive | Free |
|---|---|---|---|
| 1 | What feng shui is – and isn't: Qi, the Form and Compass schools, sitting and facing | house with sitting/facing arrows | ✓ |
| 2 | Yin and yang and the five elements: producing, controlling, weakening cycles | element wheel (from BaZi) | ✓ |
| 3 | The eight trigrams and the Later Heaven Bagua | Bagua circle (from I Ching) | ✓ |
| 4 | The Lo Shu square and the flight path of the stars | animated flight through the nine palaces | ✓ |
| 5 | The compass and the 24 mountains; how to measure the facing direction | 24-mountain ring, compass practice | ✓ |
| 6 | Form school: landforms, the four celestial animals, roads and water, the front door | site picture | ✓ |
| 7 | Eight Mansions: the house Kua and the personal Kua, East and West groups | your own Kua (from I Ching) | |
| 8 | Time: the three cycles and the nine periods; why Period 9 matters | period timeline | |
| 9 | The nine stars: names, elements, meaning when timely and untimely | star cards | |
| 10 | Building the natal chart, step 1: the period star | step-by-step builder | |
| 11 | Step 2: mountain and water stars, flying forward or backward | builder continues | |
| 12 | Reading the combinations: mountain + water star in each palace | tap a palace | |
| 13 | Special charts: double facing, double sitting, combination of ten, strings, Fu Yin / Fan Yin | example charts | |
| 14 | Time stars: annual and monthly stars, 5 Yellow and 2 Black, Tai Sui, Year Breaker, Three Killings | year slider | |
| 15 | Remedies with the five elements: what the tradition does, what it doesn't, and what's modern marketing | before/after palace | |
| 16 | Putting it together: reading a home step by step, and choosing dates (link to BaZi Academy's almanac) | full reading of the sample house | |

About 15–20 % shorter per lesson than BaZi's, because the app's own chart carries the rest.

## 5. Screens

Tabs like the other two: **Learn · My home · This year · Quiz**, settings and About behind the header.

- **My home:** list of homes → home page with the 3×3 chart (facing at the top or South at the top, switchable, as in
  I Ching's Bagua map), period and built-year, facing degrees and mountain, stars per palace, then the reading
  (Premium) and the floor plan (Premium).
- **Add a home** (wizard): 1. facing direction (compass or degrees; a short "how to find the facing side" with
  pictures) → 2. when it was built or last fully renovated → period, with "not sure" help → 3. optional plan photo.
- **This year:** the year's chart, month list with each month's centre star, and the afflictions, with the date the
  year changes (Li Chun) shown clearly.
- **Compass:** large dial with the 24 mountains, live reading, "hold the phone flat, away from metal", average over
  3 seconds, lock the reading, warn when the reading jumps (interference).

## 6. Technology – what is reused, what is new

Same stack: plain HTML/CSS/JS ES modules in `www/`, no build step, Capacitor 8, node:test, Playwright smoke test,
GitHub Actions for Android, iOS and the website. **Start from a copy of I Ching Academy** (the newer and smaller of
the two), then bring over BaZi's i18n setup for German.

### Reused (copied, as I Ching did from BaZi)

| File | From | Use |
|---|---|---|
| `vsop.js`, `astro.js` | BaZi / I Ching | Li Chun (year boundary), solar-term months for the monthly stars |
| `fengshui.js` | I Ching | Lo Shu, trigram directions, Kua number, Eight Mansions |
| `data.js` (stems, branches, trigrams) | BaZi / I Ching | 24 mountains are built from stems, branches and trigrams; Tai Sui etc. from branches |
| `almanac.js` | BaZi | only as a link target / lesson 16 example, not copied |
| `i18n.js`, `i18n/` setup, `tools/i18n-keys.cjs` | BaZi | German + English |
| `premium.js`, `backup.js`, `share.js`, `notify.js`, `cap.js` | BaZi / I Ching | purchase, backup, chart image, monthly-star reminders |
| `figures.js` / `diagrams.js` patterns | I Ching | SVG trigrams, Bagua circles |
| `tools/build-web.cjs`, `build-seo`, `check-release.cjs`, workflows, `smoke-native.cjs` | both | website, SEO pages, release checks, CI |

### New

| Module | What | Size |
|---|---|---|
| `stars.js` | 24 mountains (15° each, yin/yang of each), periods from a date, natal chart (period/mountain/water stars, forward/backward flight, the 5 rule), replacement stars, annual and monthly centre stars, Tai Sui / Year Breaker / Three Killings, special formations | small: pure maths, ~300 lines, fully unit-tested |
| `combos.js` + texts | meanings of the nine stars and the 81 mountain/water combinations, period-aware (timely/untimely) | the main writing job |
| `compass.js` | heading from the `deviceorientation` event in the WebView (iOS `webkitCompassHeading` with the permission prompt, Android `deviceorientationabsolute`), smoothing, interference warning | small; **try without a native plugin first**, add one only if the WebView reading is unreliable on test phones |
| `plan.js` | floor-plan underlay: photo via file input, rotate, four-corner fit, 3×3 grid over it; stored on the device | medium: the fiddliest UI |
| lessons, diagrams, quiz generators | as in the other apps | large: content |

Magnetic vs true north: feng shui uses the magnetic compass (a luopan points to magnetic north), so the reading is
**not** corrected for declination. Say this in lesson 5 and next to the compass.

### Testing the engine

There is no library to cross-check against (BaZi used lunar-javascript). So:

- a test table of **all 24 facings × Periods 7, 8 and 9 = 72 natal charts** taken from a published reference and
  checked by hand once, plus the replacement charts;
- annual centre stars for 1900–2100 (2026 = 1, 2027 = 9), the year starting at Li Chun;
- monthly stars for each year branch group;
- the flight rule checked against the Lo Shu itself (Period 5 chart = Lo Shu).

## 7. Cross-selling between the three apps

- **BaZi Academy:** on the chart screen, "Your Kua number and your good directions → Feng Shui Academy"; in the year
  ahead, "This year's stars in your home". The almanac's date planner is the link back from lesson 16.
- **I Ching Academy:** its Premium feng shui module stays (people paid for it). Add one card under it: "Go further:
  Flying Stars for your home → Feng Shui Academy". Lesson 21 ("I Ching in everyday life") gets the same link.
- **Feng Shui Academy:** lessons 2, 3 and 7 link back to BaZi and I Ching for the full story of the elements, the
  trigrams and the Kua.
- **Myong Qigong:** no cross-link. It is your own method and brand, and a feng shui card would feel out of place there.
- Store links go into each app's `store-links.js` once the new app is live.

## 8. Website and SEO

`fengshuiacademy.app` with the landing pages (EN/DE) and the web app under `/app/`, built like BaZi's site:

- **24 facing pages × Period 9** ("South-facing house in Period 9", "Haus nach Süden ausgerichtet – Periode 9"), each
  with the chart and a short reading: 48 pages generated from the engine, the long-tail search terms people
  actually type.
- **Year pages:** "Feng Shui 2027: the annual stars" / "Feng Shui 2027: die Jahressterne" with the year's chart and
  afflictions. 2027: 9 in the centre, **5 Yellow in the North, 2 Black in the West**, Tai Sui in the Southwest
  (Wei), Year Breaker in the Northeast (Chou), Three Killings in the West. A new page every year, before Li Chun.
- Articles from the lessons, as BaZi's `docs/learn/`.
- The web app is the "shop window" as in BaZi: free part works, Premium parts show "available in the app".

## 9. Content and review

There is no external proofreader, so correctness rests on four checks instead. The same approach is used for BaZi
Academy and I Ching Academy (`CONTENT_REVIEW.md` in each repository).

1. **The engine is checked by tests, not by a person.** Flying Star charts follow fixed rules: the 72 natal charts,
   the replacement charts and the annual and monthly stars are tested against a published reference table (§6).
   If the tests pass, the charts are right.
2. **Two sources for every claim.** `SOURCES.md` lists, per lesson, the sources for each rule and each star meaning,
   at least two each. Candidates to confirm while writing: Shen Zhulin's *Shen shi Xuan Kong xue* (沈氏玄空學, the
   basis of most modern Flying Stars teaching) for the charts and combinations, *Bazhai mingjing* (八宅明鏡) for Eight
   Mansions, and two or three widely used modern textbooks in English or German for cross-checking. Nothing goes into
   a lesson that only one source says, unless the lesson says so.
3. **Disagreements are shown, not hidden.** Replacement stars, the period of a renovated house, how to measure the
   facing direction, and the remedies: the lesson gives the main views and says which one the app uses. A reader can't
   catch a "mistake" that is really a difference between schools.
4. **Say which school, up front.** An "About the sources" page names the school, the sources and that other
   lineages differ, so a practitioner of another lineage sees why the app says what it says. There is **no "Report an
   error" link** and no call for corrections. Emails to the support address are acted on only for factual errors
   (typo, wrong character, a chart that differs from the published table); everything else gets a standard reply
   (text in `CONTENT_REVIEW.md` of BaZi and I Ching Academy).

Also:

- All lesson texts and the 81 combination texts are written for the app, in plain language, from the traditional
  meanings, and not copied from a modern book (as with the I Ching texts).
- **Careful wording:** no promises, no health or money predictions; remedies are described as what the tradition
  does, not as cures (the wording check list in `CONTENT_REVIEW.md`, the same as in the other two apps).
- German is written as German, not translated line by line (the BaZi German packs are the model).
- A clear note in the app and the store text: traditional knowledge for learning and reflection, not a guarantee
  and not a replacement for a building survey, a doctor or an adviser.
- **Optional, later:** if a consultant turns up after the web launch, a paid one-off check of lessons 7–16 and the
  combination texts. Not a requirement for any release.

## 10. Timeline

The natural deadline is **Li Chun, 4 February 2027**, when the 2027 stars take over and searches peak. That is about
nine weeks away, too short for the full app in both stores with review. So two releases:

| Phase | Content | Target |
|---|---|---|
| 0. Decisions | ~~name, domain, bundle ID~~ done; school choices; `SOURCES.md` started | this week |
| 1. Engine | `stars.js` + tests against the published reference table (72 charts, replacement charts, annual, monthly), `compass.js` tested on one Android phone and one iPhone | mid-December |
| 2. Web launch | site + web app: This year, My home (free part), lessons 1–6, year pages 2027, the 48 facing pages; EN + DE; "About the sources" page | **before 10 January 2027** – gives search engines time before the peak |
| 3. Full app | lessons 7–16, reading, Eight Mansions, monthly stars, floor plan, Premium; source list complete for every lesson; wording check list passed | February–March |
| 4. Stores | Play Store and App Store with Premium, store listings DE/EN, screenshots, cross-links in BaZi and I Ching | March–April 2027 |
| 5. After launch | Spanish, price step to €7.99 after ~20 ratings, advanced lessons if asked for | from May |

If the web launch before Li Chun is too much, drop phase 2 to "year pages + This year only" and keep the rest.

## 11. Risks

| Risk | What to do |
|---|---|
| Schools disagree (replacement stars, period of a renovated house, measuring the facing) | name the school, show replacement stars as an option, explain the disagreements in the lessons |
| Phone compass is wrong near metal, in steel-frame buildings or with magnetic cases | averaging, jump warning, manual degrees, "measure outside, 2–3 m from the door, three times" |
| Users don't know the build year / period | "not sure" helper: last major renovation, moving-in year as a fallback, and show both possible charts |
| Overlap with I Ching's paid feng shui module | Feng Shui Academy centres on Flying Stars; I Ching's module stays and links to it |
| No external proofreader: a wrong rule or meaning goes unnoticed | engine tested against a published table; two sources per claim in `SOURCES.md`; disputed points shown as such; the school named on an "About the sources" page |
| Emails from practitioners of other lineages | no error link, no call for corrections; the school is named up front; standard reply; only factual errors are fixed |
| App Store review sees it as "fortune telling" | Education category, course framing, no predictions, same wording that got BaZi/I Ching through |

## 12. Decisions for you

1. ~~Name and domain~~ Decided: *Feng Shui Academy*, `fengshuiacademy.app`, app ID `app.fengshuiacademy`, no `.de`.
2. The school choices in §2, or another lineage you prefer?
3. ~~Who proofreads?~~ Decided: no external proofreader; the four checks in §9 instead, optional paid check later.
4. Go for the web launch before Li Chun 2027, or one full release in spring?
5. Price: €4.99 launch, €7.99 later?

# Feng Shui Academy

An offline app for Android, iPhone and the browser for learning **Flying Stars feng shui (玄空飛星)** step by step
and applying it to your own home. The third Academy app, after
[BaZi Academy](https://github.com/NikStHav/bazi-academy) and [I Ching Academy](https://github.com/NikStHav/iching-academy),
with the same stack, structure and release process.

Status: planning. See **[PLAN.md](PLAN.md)** for the features, the course, the technology, the timeline and the open
decisions.

## The engine

Plain JavaScript ES modules, no build step, the same stack as the other two Academy apps.

```
www/js/stars.js    Flying Stars engine: 24 mountains, periods, natal charts (mountain and water stars, replacement
                   stars, void lines), formations, annual and monthly stars, Tai Sui, Year Breaker, Three Killings
www/js/astro.js    solar longitude and Li Chun (from I Ching Academy / BaZi Academy)
www/js/app.js      screens and router: Learn (16 lessons; 7–16 are the full course, locked in the web version), My home,
                   Compass, This year and a practice quiz
www/js/diagrams.js interactive pictures for the lessons (elements, Bagua, Lo Shu and the flight path, 24 mountains …);
                   diagrams-course.js those of lessons 7–16 (Kua, periods, stars, the chart builder …)
www/js/mansions.js Eight Mansions: Kua number and the eight directions
www/js/luopan.js   the luopan dial of the Compass tab (degrees, 24 mountains, trigrams, heaven pool)
www/js/compass.js  phone compass for the facing direction (device orientation events, averaged, no plugin)
www/js/content/    texts for the screens, in English and German (sources.js: the "About the sources" page)
www/js/i18n.js     German and English, following the phone (switch with the button in the header)
docs/              legal pages and the website's stylesheet
tools/build-site.mjs  builds the website: landing, year and facing pages, /app/ with an offline cache
test/              node:test unit tests, translation checks and a browser smoke test
```

```bash
npm test             # engine and translation tests
npm run smoke        # opens every screen in English and German in a phone-sized browser (needs Playwright)
npm run serve        # open http://localhost:8080 in a browser
node tools/build-site.mjs   # the website, in dist/site (deployed by the Website workflow to GitHub Pages)
```

The school and the options the engine offers (replacement stars, void lines, the year starting at Li Chun) are
described at the top of `www/js/stars.js`. The tests check worked examples and the properties every correct chart
must have, for all 24 facings in all 9 periods. Still to do: compare every chart with a published reference table.

Sources: `SOURCES.md` lists which source backs which rule and text, and the points where schools differ.

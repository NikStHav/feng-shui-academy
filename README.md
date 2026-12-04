# Feng Shui Academy

An offline app for Android, iPhone and the browser for learning **Flying Stars feng shui (玄空飛星)** step by step
and applying it to your own home. The third Academy app, after
[BaZi Academy](https://github.com/NikStHav/bazi-academy) and [I Ching Academy](https://github.com/NikStHav/iching-academy),
with the same stack, structure and release process.

Status: the web app is live at https://fengshuiacademy.app/app/; the Android and iPhone apps are built by GitHub
Actions (test builds, not yet in the stores). See **[PLAN.md](PLAN.md)** for the features, the course, the technology,
the timeline and the open decisions.

## The engine

Plain JavaScript ES modules, no build step, the same stack as the other two Academy apps.

```
www/js/stars.js    Flying Stars engine: 24 mountains, periods, natal charts (mountain and water stars, replacement
                   stars, void lines), formations, annual and monthly stars, Tai Sui, Year Breaker, Three Killings
www/js/astro.js    solar longitude and Li Chun (from I Ching Academy / BaZi Academy)
www/js/app.js      screens and router: Learn (16 lessons; 7–16 are the full course, Premium), My home, Compass,
                   This year, a practice quiz and the Premium screen
www/js/premium.js  the one-time Premium purchase (product fengshui_premium, via @capgo/native-purchases), as in BaZi
www/js/cap.js      safe access to Capacitor plugins; www/js/vendor/capacitor.js is the bridge (npm run vendor)
www/js/build-flags.js  WEB_BUILD (website), TEST_BUILD (test APK, Premium unlocked) – both false in the repository
www/js/diagrams.js interactive pictures for the lessons (elements, Bagua, Lo Shu and the flight path, 24 mountains …);
                   diagrams-course.js those of lessons 7–16 (Kua, periods, stars, the chart builder …)
www/js/mansions.js Eight Mansions: Kua number and the eight directions
www/js/luopan.js   the luopan dial of the Compass tab (degrees, 24 mountains, trigrams, heaven pool)
www/js/compass.js  phone compass for the facing direction (device orientation events, averaged, no plugin)
www/js/content/    texts for the screens, in English and German; content/es/ the Spanish (merged in each file)
www/js/i18n.js     English, German and Spanish, following the phone (switch with the button in the header)
docs/              legal pages and the website's stylesheet
tools/build-site.mjs  builds the website: landing, year and facing pages, /app/ with an offline cache
android/, ios/     the Capacitor 8 projects (app ID app.fengshuiacademy)
resources/         the app icon and splash screen (SVG sources and the PNGs made from them)
test/              node:test unit tests, translation checks and a browser smoke test
```

```bash
npm test             # engine and translation tests
npm run smoke        # opens every screen in English, German and Spanish in a phone-sized browser (needs Playwright)
npm run serve        # open http://localhost:8080 in a browser
node tools/build-site.mjs   # the website, in dist/site (deployed by the Website workflow to GitHub Pages)
node tools/render-icons.cjs && npm run assets   # after changing the icon SVGs: all icon and splash sizes
npm run build:apk    # Android debug APK (needs the Android SDK); build:aab for the signed release bundle
```

## The phone apps

Same setup as BaZi Academy. On every push, the workflows build:

- **Android** (`.github/workflows/android.yml`): tests, the smoke test, then a **test APK** with Premium unlocked
  (artifact `feng-shui-academy-debug-apk`, signed with the fixed test key `android/app/debug.keystore`, so each test
  build installs over the last one). Once the secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`,
  `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` are set, also the signed `.aab` for Google Play.
- **iOS** (`.github/workflows/ios.yml`): a simulator build; with the App Store Connect secrets
  (`APPSTORE_API_PRIVATE_KEY`, `APPSTORE_API_KEY_ID`, `APPSTORE_API_ISSUER_ID`, `APPLE_TEAM_ID`) a TestFlight upload.

Premium: create the in-app product `fengshui_premium` (one-time, non-consumable) in Google Play Console and App Store
Connect; launch price €4.99. In a browser the purchase is simulated; the website shows lessons 7–16 as "in the app".

Publishing: `PLAY_STORE.md` and `APP_STORE.md` walk through the store setup step by step and hold the store texts in
English, German and Spanish. The screenshots in `store-screenshots/<lang>/` (Android 1080×1920, iPhone 6.9" and 6.5")
are made from the app itself with `node tools/store-screenshots.cjs store-screenshots`; the Google Play feature graphics
`resources/feature-graphic*.png` with `node tools/render-icons.cjs`.

The school and the options the engine offers (replacement stars, void lines, the year starting at Li Chun) are
described at the top of `www/js/stars.js`. The tests check worked examples and the properties every correct chart
must have, for all 24 facings in all 9 periods. `test/reference.test.mjs` compares all 432 charts with the published Wikibooks table.

Sources: `SOURCES.md` lists which source backs which rule and text, and the points where schools differ.

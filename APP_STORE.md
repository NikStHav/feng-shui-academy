# Publishing Feng Shui Academy on the Apple App Store

> **Plan: free download with a one-time Premium unlock, published by NSH Holding GmbH** (Organization account, needs the GmbH's
> D-U-N-S number). You need the **Paid Apps Agreement** with bank account and tax forms (section 1) and the in-app purchase
> (section 4). App price: Free · Premium: **launch price €4.99**, later **€7.99** (after about 20 ratings; change the price point of
> the in-app purchase – no new app version needed, don't advertise it as a discount).

You do **not** need your own Mac: the workflow `.github/workflows/ios.yml` builds and uploads the app on a GitHub-hosted Mac.

## 1. Apple Developer Program (as NSH Holding GmbH)

If the GmbH already has an account for BaZi Academy, use the same one – nothing to do here. Otherwise:
- <https://developer.apple.com/programs/enroll/>: **US$99 per year**, enrol as an **Organization** with the GmbH's **D-U-N-S number**
  (free lookup/request: <https://developer.apple.com/enroll/duns-lookup/>), a public company website and authority to sign for the company.
- In App Store Connect → **Business**: accept the **Paid Apps Agreement** and add the GmbH's bank account and tax forms
  (non-US company: W-8BEN-E). Without this, in-app purchases can't be sold or even tested.
- **EU trader status (Digital Services Act)**: declare that you are a trader; Apple then shows the company's address, phone and email.
- Note your **Team ID** (Membership details).

## 2. Register the app ID

[Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list) → **+** → App IDs → App:
- Description: `Feng Shui Academy`
- Bundle ID (explicit): `app.fengshuiacademy` (already set in `capacitor.config.json` and the Xcode project). It can't be changed after the first upload.
- Capabilities: **In-App Purchase** (usually on by default). Nothing else.

## 3. Create the app in App Store Connect

[App Store Connect](https://appstoreconnect.apple.com) → Apps → **+** → New App:
- Platform: iOS · Name: **Feng Shui Academy** (names must be unique on the App Store; if it is taken: *Feng Shui Academy: Flying Stars*)
- Primary language: English (U.S.) · Bundle ID: `app.fengshuiacademy` · SKU: `feng-shui-academy-ios` · Full access

## 4. Create the Premium in-app purchase

App Store Connect → your app → **Monetization → In-App Purchases** → **+**:
- Type: **Non-Consumable** · Reference name: `Premium` · Product ID: **`fengshui_premium`** (must match `www/js/premium.js`)
- Price: **€4.99** (launch price; later €7.99 – choose the price point, Apple converts it for other countries)
- Localization (max. 30 / 45 characters):
  | Language | Display name | Description |
  |---|---|---|
  | English | `Feng Shui Academy Premium` | `The full course: lessons 7–16 and quizzes` |
  | German | `Feng Shui Academy Premium` | `Der ganze Kurs: Lektionen 7–16 und Quiz` |
  | Spanish | `Feng Shui Academy Premium` | `El curso completo: lecciones 7–16 y tests` |
- Review information: a screenshot of the Premium screen (Learn → Premium) and the note: *“Unlocks lessons 7–16 of the course
  and their quizzes. Lessons 1–6, This year, My home, the compass, the practice quiz and the sources are free.”*
- *Family Sharing*: on is customer-friendly.
- When you submit the first app version, **add the in-app purchase to that version** (section *In-App Purchases and Subscriptions*
  on the version page). The first in-app purchase must be reviewed together with an app version.

**Testing:** in TestFlight builds, purchases run in Apple's sandbox and cost nothing. *Restore purchase* is on the Premium screen (Apple requires it).

## 5. Let GitHub upload the builds

1. App Store Connect → **Users and Access → Integrations → App Store Connect API** → generate a **Team key** with the **Admin** role
   (Admin is needed so the build can create the distribution certificate). Download the `.p8` file; you can only download it once.
   If the GmbH already has such a key for BaZi Academy, you can use the same key for this app.
2. In this GitHub repository → Settings → Secrets and variables → Actions, add:
   | Secret | Value |
   |---|---|
   | `APPSTORE_API_PRIVATE_KEY` | full contents of the `.p8` file, including the BEGIN/END lines |
   | `APPSTORE_API_KEY_ID` | Key ID shown next to the key |
   | `APPSTORE_API_ISSUER_ID` | Issuer ID shown above the key list |
   | `APPLE_TEAM_ID` | your 10-character Team ID |
3. Actions → **Feng Shui Academy (iOS)** → *Run workflow*. After about 15–30 minutes of processing, the build appears under
   **TestFlight** in App Store Connect. Each run uses the run number as build number. Bump `MARKETING_VERSION` in
   `ios/App/App.xcodeproj/project.pbxproj` for a new user-visible version.

## 6. Test on your iPhone

Install **TestFlight** from the App Store. In App Store Connect → TestFlight → *Internal Testing*, add yourself and open the invite
on your iPhone. Internal testing needs no review.

## 7. Store listing

| Field | Text |
|---|---|
| Name (≤30) | Feng Shui Academy |
| Subtitle (≤30) | Learn Flying Stars Feng Shui |
| Category | Primary **Education**, secondary **Reference** |
| Keywords (≤100) | `flying stars,xuan kong,luopan,compass,bagua,lo shu,five elements,annual stars,home,chinese,kua` |
| Support URL | `https://fengshuiacademy.app/` |
| Privacy Policy URL | `https://fengshuiacademy.app/privacy.html` |
| Copyright | `2026 NSH Holding GmbH` |
| Price | Free (with in-app purchase) |

The words of the name and subtitle (feng shui, academy, learn, flying stars) count as keywords already, so they are not repeated.

**Promotional text** (≤170, can be changed anytime):
> Learn Flying Stars feng shui step by step: 16 lessons with interactive pictures and quizzes, the stars of the year, your home chart and a compass. No ads, no account.

**Description:** use the full description from `PLAY_STORE.md` (≤4000 characters, fits unchanged).

**Screenshots**: ready in `store-screenshots/en/`:
- `ios-6.9in/` (1320×2868): upload for the **6.9" iPhone** display size (required). Apple scales them down for smaller iPhones.
- `ios-6.5in/` (1242×2688): only if App Store Connect asks for 6.5".

Upload all 10 in order. The App Store set is deliberately learning-first – the course, interactive lesson pictures and quizzes come
before the year and the home chart – because Apple reviews feng shui and astrology apps for their own substance (guideline 4.3).
The app is iPhone-only, so no iPad screenshots are needed.

1. `01-learn` – the course, step by step, with progress
2. `02-lesson-flight` – fly the stars through the Lo Shu yourself
3. `03-lesson-quiz` – the quiz at the end of every lesson
4. `04-lesson-24-mountains` – the 24 mountains on an interactive ring
5. `05-lesson-chart-builder` – build a chart step by step
6. `06-quiz` – practice questions from all lessons
7. `07-this-year` – the annual stars in your home
8. `08-home-chart` – the Flying Star chart of your home
9. `09-palace-reading` – the stars of one palace
10. `10-compass` – measure the facing with the luopan-style compass

## 8. App Privacy, age rating, compliance

- **App Privacy** → *Data Collection*: **“No, we do not collect data from this app.”** → privacy label “Data Not Collected”.
  The purchase is handled by Apple, and the app sends nothing to the developer.
- **Age rating questionnaire**: answer *None/No* everywhere. The result is **4+**.
- **Export compliance**: already answered in `Info.plist` (`ITSAppUsesNonExemptEncryption = NO`), so Apple won't ask.
- **Content rights**: the app contains no third-party content (the Chinese characters in the icon are outlines from Noto Serif TC, SIL Open Font License).

## 9. Submit for review

In the version page, select the TestFlight build and add these **App Review notes**:

> Feng Shui Academy is an educational app that teaches the classical Chinese school of Flying Stars feng shui (Xuan Kong Fei Xing) through 16 structured lessons with interactive diagrams and quizzes. It also calculates the traditional annual and monthly stars from the solar calendar, draws the Flying Star chart of a home from its facing direction and building year, and includes a luopan-style compass that reads the phone's compass sensor on the device. It is a learning tool: it explains what the tradition says and makes no promises about health, money or luck; a page on the sources names the classical texts and the school the app follows. Lessons 1–6, the year view, the home charts, the compass and the practice quiz are free; a single non-consumable in-app purchase (Premium) unlocks lessons 7–16 and their quizzes. There are no subscriptions, ads or accounts; Restore purchase is on the Premium screen (Learn → Premium). The app is available in English, German and Spanish, works fully offline and collects no data.

Review usually takes 1–3 days.

### Avoiding common rejections

- **Guideline 4.3 (Spam / saturated categories).** Apple counts astrology, horoscopes and fortune telling as saturated. The answer is
  the app's educational depth: keep the listing, screenshots and keywords about *learning*. If it is rejected anyway, reply in
  Resolution Center with the review notes above.
- **Guideline 4.2 (Minimum functionality).** The app is fully offline and interactive, not a wrapped website.
- **Guideline 2.1 (Completeness).** Make sure the support and privacy URLs load before you submit.

## German localization (Deutsch)

App Store Connect → your app → *App Information* → **Localizable Information** → add **German**. Use:

| Field | Text |
|---|---|
| Name (≤30) | Feng Shui Academy |
| Subtitle (≤30) | Fliegende Sterne lernen |
| Keywords (≤100) | `xuan kong,luopan,kompass,bagua,lo shu,fünf elemente,jahressterne,wohnung,haus,chinesisch,kua` |
| Privacy Policy URL | `https://fengshuiacademy.app/datenschutz.html` |

**Promotional text:**
> Feng Shui der Fliegenden Sterne Schritt für Schritt: 16 Lektionen mit interaktiven Bildern und Quiz, die Jahressterne, die Karte Ihrer Wohnung, Kompass. Ohne Werbung.

**Description:** use the German full description from `PLAY_STORE.md`. Screenshots: `store-screenshots/de/ios-6.9in/`.

## Spanish localization (Español)

App Store Connect → your app → *App Information* → **Localizable Information** → add **Spanish (Mexico)** and **Spanish (Spain)**.
Use the same texts for both; they are written in neutral Spanish. Mexico's Spanish is also shown to Spanish-speaking users in the US.

| Field | Text |
|---|---|
| Name (≤30) | Feng Shui Academy |
| Subtitle (≤30) | Aprende Estrellas Voladoras |
| Keywords (≤100) | `xuan kong,luopan,brújula,bagua,lo shu,cinco elementos,estrellas anuales,casa,hogar,china,kua` |
| Privacy Policy URL | `https://fengshuiacademy.app/privacy.html` (there is no Spanish version yet) |

**Promotional text:**
> Aprende feng shui de Estrellas Voladoras: 16 lecciones con imágenes interactivas y tests, las estrellas del año, la carta de tu casa y una brújula. Sin anuncios.

**Description:** use the Spanish full description from `PLAY_STORE.md`. Screenshots: `store-screenshots/es/ios-6.9in/`.

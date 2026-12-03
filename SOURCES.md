# Sources

Which source backs which rule and which text in Feng Shui Academy. This is the working list behind the
"About the sources" page (`www/js/content/sources.js`, shown in the app under Learn and on the website at
`/sources/` and `/de/quellen/`). See PLAN.md §9 for the review approach.

**The rule:** every rule and every meaning needs two sources. Until both are checked against the book, the row says
so. Nothing in this file has been checked page by page yet. The column "Checked" is filled in when it has.

## The sources

| Key | Source | What the app takes from it |
|---|---|---|
| QN | Qing Nang Ao Yu 青囊奧語, Tian Yu Jing 天玉經, attributed to Yang Yunsong 楊筠松 (Tang) | 24 mountains, yin/yang of the mountains |
| JDH | Jiang Dahong 蔣大鴻, Di Li Bian Zheng 地理辨正 (17th c.) | the commented classics behind the later Xuan Kong schools |
| ZBJ | Zi Bai Jue 紫白訣 | the nine stars of years and months and their meanings |
| SHEN | Shen Zhureng 沈竹礽, Shen Shi Xuan Kong Xue 沈氏玄空學 (1925) | natal chart method, replacement stars (替卦), formations |
| WONG | Eva Wong, A Master Course in Feng-Shui (Shambhala, 2001) | Form school; Flying Stars in English |
| SKIN | Stephen Skinner, Flying Star Feng Shui (Tuttle, 2003) | Flying Stars in English; chart tables for the reference check |
| WB | Wikibooks, Feng Shui: Substitute Star, the charts of Periods 1–9 (CC BY-SA) | the reference table: 432 charts, without and with replacement stars |
| MEEUS | Jean Meeus, Astronomical Algorithms (2nd ed., 1998) | sun longitude: Li Chun and the solar terms |

## The engine (`www/js/stars.js`, `www/js/astro.js`)

| Rule | Sources | Tested | Checked |
|---|---|---|---|
| Lo Shu and the flight path C, NW, W, NE, S, N, SW, E, SE | SHEN, SKIN | `stars.test.mjs` || WB table, all 216 charts match |
| 24 mountains of 15°, N1 Ren from 337.5° | QN, SHEN, SKIN | yes || WB table, all 216 charts match |
| Yin/yang of the mountains: cardinal palaces + − −, corner palaces − + + | QN, SHEN | yes || WB table, all 216 charts match |
| Natal chart: period star of the sitting/facing palace to the centre, direction from the mountain at the same position in that star's home palace; 5 takes the mountain's own | SHEN, SKIN | yes, worked examples || WB table, all 216 charts match |
| Replacement stars table (子癸甲申→1; 壬卯乙未坤→2; 乾亥辰巽巳戌→6; 酉辛丑艮丙→7; 寅午庚丁→9) | SHEN, SKIN | yes || WB table, all 216 charts match (the 5 stays the 5) |
| Replacement stars within 3° of an edge, only towards the other yin/yang or across a palace line; the 5 stays the 5 | WB; **schools differ** | yes | WB edge list, all 48 edges match |
| Void lines within 1.5° of a mountain/palace line | SKIN; **schools differ** | yes | – |
| Formations: wang shan wang shui, shang shan xia shui, double sitting/facing, combination of ten, pearl string, parent string, Fu Yin, Fan Yin | SHEN, SKIN | yes | – |
| Periods of 20 years, Period 1 from 1864, Period 9 2024–2043 | SHEN, SKIN; **a few lineages differ** | yes | – |
| The year begins at Li Chun (sun at 315°), months at the Jie terms | ZBJ, SKIN, MEEUS | yes | – |
| Annual centre star (2024 = 3, one less each year, flying forward) | ZBJ, SKIN | yes | – |
| Monthly centre star: month 1 is 8, 5 or 2 by the year branch, one less each month | ZBJ, SKIN | yes | – |
| Tai Sui (year branch), Year Breaker (opposite), Three Killings by branch group | SKIN, WONG | yes | – |

**The reference check (3 December 2026).** `test/reference.test.mjs` compares the engine with the published WB
table of all 432 charts (9 periods × 24 facings, without and with replacement stars; the table is kept in
`test/fixtures/wikibooks-charts.json`).

- All 216 charts **without** replacement stars match.
- Of the 216 **with** replacement stars, 168 matched at first. The 48 others were exactly the charts where the star
  to be replaced is the **5**: the table keeps the 5 (flying by the mountain's own yin or yang).
- The WB table also uses replacement stars only on **some edges** of a mountain: towards a neighbour of the other
  yin/yang, or across a palace line (e.g. S2 only towards S1, not towards S3).
- **Decided (3 December 2026): the app follows the table on both points.** Since then all 432 charts and all 48
  edges match.

## Texts (`www/js/content/`)

| Text | Sources | Checked |
|---|---|---|
| The nine stars, annual meanings (`year.js`) | ZBJ, SKIN | – |
| Tai Sui, Year Breaker, Three Killings, and the traditional advice (`year.js`) | SKIN, WONG | – |
| Formations and warnings (`home.js`) | SHEN, SKIN | – |
| Lesson 1 – what feng shui is, the Form and Compass schools | WONG, SKIN | – |
| Lesson 2 – the five elements | WONG, SKIN | – |
| Lesson 3 – the Bagua, trigrams of the Later Heaven sequence | WONG, QN | – |
| Lesson 4 – the Lo Shu and the flight path | SHEN, SKIN | – |
| Lesson 5 – the compass, 24 mountains, measuring | QN, WONG, SKIN | – |
| Lesson 6 – Form school, the four celestial animals | WONG, SKIN | – |
| Lesson 7 – Eight Mansions, Kua number, East/West groups (`mansions.js`, checked against the standard table) | WONG, SKIN | – |
| Lesson 8 – the three cycles and nine periods | SHEN, SKIN | – |
| Lesson 9 – the nine stars, timely and untimely (`content/stars9.js`) | ZBJ, SHEN, SKIN | – |
| Lessons 10–11 – building the chart, replacement stars | SHEN, SKIN; WB table | – |
| Lesson 12 – combinations, the named pairs (四一同宮, 鬥牛煞, 交劍煞 …) | ZBJ, SKIN | – |
| Lesson 13 – formations | SHEN, SKIN | – |
| Lesson 14 – annual and monthly stars, Tai Sui, Year Breaker, Three Killings | ZBJ, SKIN, WONG | – |
| Lesson 15 – remedies with the elements; modern products named as modern | WONG, SKIN | – |
| Lesson 16 – the order of a reading, date selection (link to BaZi Academy) | WONG, SKIN | – |

## Points where schools differ

Each is on the "About the sources" page with the app's choice and the other views, and in the lesson where it comes
up. Changing a choice means changing the page, the lesson and, where there is one, the setting.

| Point | The app | Setting in the app | Lesson |
|---|---|---|---|
| Which north | magnetic | – | 5 |
| The facing of a building, of a flat | the open, active side; for a flat the whole building | – | 1, 5 |
| The period of a home | the year the building was finished | – (planned: "period from another year") | 8, 10 |
| The periods | 20-year count | – | 8 |
| When the year begins | Li Chun; months at the Jie terms | – | 14 |
| Replacement stars | within 3° of an edge where WB uses them | per home: on / never | 11 |
| Void lines | 1.5° | – | 5 |
| Replacement of the 5 | the 5 stays the 5, as in WB | – | 11 |
| Which edges get replacement stars | only towards the other yin/yang or across a palace line, as in WB | – | 11 |

## Factual errors that were reported

None yet. Reported errors that are real (a typo, a wrong character, a number that differs from a published table)
are listed here with the version that fixed them. Different lineages are not errors; see PLAN.md §9.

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
| MEEUS | Jean Meeus, Astronomical Algorithms (2nd ed., 1998) | sun longitude: Li Chun and the solar terms |

## The engine (`www/js/stars.js`, `www/js/astro.js`)

| Rule | Sources | Tested | Checked |
|---|---|---|---|
| Lo Shu and the flight path C, NW, W, NE, S, N, SW, E, SE | SHEN, SKIN | `stars.test.mjs` | – |
| 24 mountains of 15°, N1 Ren from 337.5° | QN, SHEN, SKIN | yes | – |
| Yin/yang of the mountains: cardinal palaces + − −, corner palaces − + + | QN, SHEN | yes | – |
| Natal chart: period star of the sitting/facing palace to the centre, direction from the mountain at the same position in that star's home palace; 5 takes the mountain's own | SHEN, SKIN | yes, worked examples | – |
| Replacement stars table (子癸甲申→1; 壬卯乙未坤→2; 乾亥辰巽巳戌→6; 酉辛丑艮丙→7; 寅午庚丁→9) | SHEN, SKIN | yes | – |
| Replacement stars from 4.5° off the mountain centre | SKIN; **schools differ** | yes | – |
| Void lines within 1.5° of a mountain/palace line | SKIN; **schools differ** | yes | – |
| Formations: wang shan wang shui, shang shan xia shui, double sitting/facing, combination of ten, pearl string, parent string, Fu Yin, Fan Yin | SHEN, SKIN | yes | – |
| Periods of 20 years, Period 1 from 1864, Period 9 2024–2043 | SHEN, SKIN; **a few lineages differ** | yes | – |
| The year begins at Li Chun (sun at 315°), months at the Jie terms | ZBJ, SKIN, MEEUS | yes | – |
| Annual centre star (2024 = 3, one less each year, flying forward) | ZBJ, SKIN | yes | – |
| Monthly centre star: month 1 is 8, 5 or 2 by the year branch, one less each month | ZBJ, SKIN | yes | – |
| Tai Sui (year branch), Year Breaker (opposite), Three Killings by branch group | SKIN, WONG | yes | – |

**Outstanding: the reference check.** All 24 facings × 9 periods are to be compared with a published chart table
(SKIN or another book). The tests already check worked examples and the properties every correct chart has. A
table check needs either the book or network access to a published table.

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
| Replacement stars | from 4.5° off centre | per home: on / never | 11, 13 |
| Void lines | 1.5° | – | 5 |

## Factual errors that were reported

None yet. Reported errors that are real (a typo, a wrong character, a number that differs from a published table)
are listed here with the version that fixed them. Different lineages are not errors; see PLAN.md §9.

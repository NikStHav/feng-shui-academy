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
test/              node:test unit tests
```

```bash
npm test
```

The school and the options the engine offers (replacement stars, void lines, the year starting at Li Chun) are
described at the top of `www/js/stars.js`. The tests check worked examples and the properties every correct chart
must have, for all 24 facings in all 9 periods. Still to do: compare every chart with a published reference table.

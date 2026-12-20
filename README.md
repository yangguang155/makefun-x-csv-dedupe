# makefun-x-csv-dedupe

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/yangguang155/makefun-x-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/yangguang155/makefun-x-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Fastest CSV dedupe sprint in Node: `main.ts` writes the entry program (a short `main.mjs`, 713 characters) to `/output/entry.txt`. The program reads a CSV file from `/input/<id>.in` and writes the deduplicated CSV to `/output/<id>.out`: header printed once unchanged, exact duplicate data rows removed keeping the first occurrence in original order, rows compared as whole lines, a single trailing empty line ignored, every output line ending in a newline.

## Run

```bash
node main.ts
```

## Notes

- One pass, no parsing: rows are compared as whole lines, so quoted commas need no special handling and nothing is re-serialized. A `Set` of seen lines makes every lookup O(1); the size-before/size-after check does it with a single `add` instead of a `has` plus an `add`. The header enters the set first, so it prints once even if a data row repeats it.
- Edge cases: no trailing newline on the last row, one trailing empty line ignored (a second one is a real empty row, kept once), header-only and empty inputs, blank rows, rows differing only by trailing spaces, unicode.
- Benchmarks (this VM, in-process minima, 50% duplicate rows): at 20k rows the Set version takes about 4 ms against about 2,529 ms for an `includes`-scan version; at 200k rows the single-lookup size check takes about 56 ms against about 59 ms for `has` plus `add`. Two optimization rounds: round 1 replaced the quadratic array scan with the Set; round 2 collapsed `has`+`add` into the single-lookup size check and trimmed the program to the leanest form that still reads clearly. Verified on 11 cases: basic dedupe, no trailing newline, repeated header, two trailing blank lines, empty input, header-only with and without newline, blank-row duplicates, quoted commas compared as whole lines, unicode, and rows differing only by trailing spaces.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>

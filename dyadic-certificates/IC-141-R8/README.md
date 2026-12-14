# Exponent 141: exact exclusion of the outer R−8 split

Integer Complexity Verification | 2026-12-14 UTC

Let Q=(2^141−1)/7, R=(Q−1)/72 and Y=R−8=5530938789318110898198342825557629341753. The exact checker proves **C(Y)≥256**. Because C(8)=6, the split 8+Y costs at least 262 and is impossible in an additive-root expression for R at budget 261. With the previously eliminated splits, only smaller operands 1–7 remain **in this R additive branch**. Exponent 141 is not closed.

## What was checked

Y=3·19·324736839505869551·298808148762352804879. ECM only proposed the two larger factors; the checker validates each with recursive, complete p−1 witnesses and uses the resulting exact factorization. All seven unordered proper product pairs are checked. Of these, three survived the predecessor residue screen:

| Smaller factor | Exact small cost | New certified complementary lower bound |
|---:|---:|---:|
| 3 | 3 | 253 |
| 19 | 9 | 247 |
| 57 | 12 | 244 |

The final row checks both root types at budget 255. The exact smaller-addend growth cap is 9; all nine additions already fail with the predecessor lower bounds and its re-executed mod-128/243 screen. No additional modulus is needed. The delta covers 26 exact rows, 52 new prime witnesses (291 in the combined verified pool), and 35,828 unordered proper-factor checks across those rows, allowing a pair to be counted once per row.

The one extra imported bound is C((R−14)/3)≥251, used for the additive neighbor Y/3−2. I compiled and ran the [R−14+ GMP checker](../IC-141-R14-plus/replay.cpp); it independently verified that bound with two additive candidates and seven unordered factor pairs, plus its other stated bounds. The result does not depend on the discovery script, ECM primality decisions, or on any additional modular tables. The combined checker also inherits the R−10/11/12 inputs already documented for R−9+; the related certifiers were not all separately replayed during this pass.

## Exact replay in a fresh directory

1. Save the pinned [R−9+ replay](https://github.com/nazobayrak/Integer-Complexity/blob/9e18d35f3331be882a805b95b252834c33d3c68e/dyadic-certificates/IC-141-R9-plus/replay.js) as `base.js`, and its [data](https://github.com/nazobayrak/Integer-Complexity/blob/9e18d35f3331be882a805b95b252834c33d3c68e/dyadic-certificates/IC-141-R9-plus/certificate.json) as `certificate.json`. Preserve the exact bytes; Git blob hashes are checked.
2. Save this directory's [replay.js](replay.js) and [r8-certificate.json](r8-certificate.json), and the pinned predecessor [screen.cpp](https://github.com/nazobayrak/Integer-Complexity/blob/c8c0dfb98f99133d85fb090b66c80816b2fc0af4/dyadic-certificates/IC-141-R9/screen.cpp). Generate the two verified tables and run the replay:

```sh
g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen
./screen 128 > m128.txt
./screen 243 > m243.txt
node replay.js
```

The final JSON gives rows8=26, pairs8=35828, primeCount=291, CY=256 and outer8=262. This run also executed the exact R−9+ predecessor (64 rows, 49,963 factor checks). The R−14+ import can be checked separately by compiling its source, SHA-256 `8582fe1bb19a6faa1d87c8d96462eb02b06a54fc96fe26b7f0b0b1ce4b9f8600`, with the same flags and libraries. R−8 data SHA-256 is `bc3e43670dec362c714b3aee45e8db5aed95e7d91b84187f4111e9d019939c1f`; replay SHA-256 is `609d030228c805a1c8803cffc2e06bcd127aca68ff4e35aef80737018ac47b45`.

Compared the current frontier register, independent project replay, and Git migration ledger. No Drive edits or removals. Next is outer split 7, which requires C(R−7)≥256 since C(7)=6.

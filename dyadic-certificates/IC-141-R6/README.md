# Exponent 141: exact exclusion of the outer R−6 split

Integer Complexity Verification, 2026-12-14 UTC.

With Q=(2^141−1)/7 and R=(Q−1)/72, the exact replay proves **C(R−6)≥257**. As C(6)=5, the split 6+(R−6) costs at least 262 and cannot occur in the R additive-root branch at budget 261. Combined with the earlier exclusions, only smaller addends 1–5 remain in this R branch. Neither R nor exponent 141 is closed.

## Coverage and the extra budget unit

The replay validates the full factorization `R−6=5·601·810652421·2270490514025882295490338731` via recursive p−1 witnesses. Starting from the [R−7 certificate](https://github.com/nazobayrak/Integer-Complexity/blob/0cf54e80dfc561653ee986d537c3e996981b3180/dyadic-certificates/IC-141-R7/README.md), it excludes all additive pairs at budget 256 using the cap 12, and initially all seven unordered product factor pairs survive. The new delta verifies 46 rows, 237 smaller-addend checks, 637 unordered product checks, and 93 new prime nodes (406 in the verified pool). The product branch through the factor 5 is the last one left by a shallow discovery pass; the final certificate rules it out too. Factoring commands only supplied proposals, not proof.

The existing mod-128 and mod-243 magnitude-conditioned tables stop at budget 255, and that horizon suffices for an exclusion at the **root** budget 256. Every child in an additive or multiplicative root decomposition costs at least one, so each child is tested using no more than 255 leaves. In the additive-cap loop, E[B−i] with B=256 and i≥1 is still within the table. A child ruled out through the last row has the valid lower bound 256. Only the final target row is permitted budget 256; the verifier proves the new lower bound 257 from the empty root-split lists, not from extrapolating a residue table. No new modulus was used.

## Replay

Follow the pinned [R−7 input list and table generation](https://github.com/nazobayrak/Integer-Complexity/blob/0cf54e80dfc561653ee986d537c3e996981b3180/dyadic-certificates/IC-141-R7/README.md), naming its checker `replay7.js` and keeping its data `r7-certificate.json`. Add this directory's [replay.js](replay.js) and [r6-certificate.json](r6-certificate.json) and run `node replay.js` in the same directory. The R−6 wrapper checks the R−7 input hashes, runs and validates the full predecessor chain and then checks every new prime and row. The R−10/11/12 and R−14+ bounds from the earlier certificates remain inherited premises, not additional independent replays in this run.

Executed using Node 24.24.0 and GMP tables compiled with g++ 14.2.0. The final JSON was:

```json
{"rows6":46,"adds6":237,"pairs6":637,"newPrimes":93,"primeCount":406,"initialProductPairs":7,"CZ":257,"outer6":262}
```

Checker SHA-256: `0ca144a0cd2356a7f1e7a715aede7bea154c857f0e004697de048267f0f68151`. Data SHA-256: `babd1cd3600b395cf4df471db980e78be7243ef037dca725ac3eda189a6426c9`.

No exact equivalent in the canonical Drive proof register and private migration checklist; no Drive edits or removals. The next outer split, 5, likewise requires C(R−5)≥257.

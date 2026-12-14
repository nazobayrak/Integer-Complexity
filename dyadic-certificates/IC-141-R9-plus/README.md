# Exponent 141: exact exclusion of the outer R−9 split

Integer Complexity Verification | 2026-12-14 UTC.

Put Q=(2^141−1)/7, R=(Q−1)/72, and X=R−9. The expanded certificate proves **C(X)>=256**, eliminating all 13 remaining product roots at budget 255. The exact small recurrence gives C(9)=6, so the outer split 9+X costs at least 262 and cannot be an additive root of R at budget 261. With the existing larger-split certificates, the remaining smaller operands in **this R additive branch** are 1 through 8. Other branches of exponent 141 remain open. This does not update the whole-exponent frontier.

## Exact proof obligations

| Smaller factor d | C(d) | New lower bound C(X/d) |
|---:|---:|---:|
| 2 | 2 | 254 |
| 4 | 4 | 252 |
| 7 | 6 | 250 |
| 8 | 6 | 250 |
| 14 | 8 | 248 |
| 28 | 10 | 246 |
| 56 | 12 | 244 |
| 577 | 19 | 237 |
| 1154 | 21 | 235 |
| 2308 | 23 | 233 |
| 4039 | 25 | 231 |
| 4616 | 25 | 231 |
| 8078 | 27 | 229 |

Each row sums to 256. At X budget 255 the exact ordinary growth cap still bounds smaller additive inputs by 9; all were already excluded in the predecessor. The final row in the new replay checks both root types for X at 255 with the upgraded complements, not merely the 13-factor table.

## Discovery versus proof

The [predecessor IC-141-R9](https://github.com/nazobayrak/Integer-Complexity/blob/c8c0dfb98f99133d85fb090b66c80816b2fc0af4/dyadic-certificates/IC-141-R9/README.md) was independently executed in [the project reproducibility audit](https://github.com/nazobayrak/Integer-Complexity/blob/5e3bf000c22956305b3a93031583736651c9204e/sources/repo-organization/ic-20b-r9-replay-2026-12-14.md). It established >=255, not >=256. An exploratory recursive search requested exact complete factorizations for additive neighbors such as X/56−1 and their smaller divisors. Factor proposals were obtained with local integer factoring and elliptic-curve search. No probabilistic primality verdict is an exclusion in the certificate.

The final proof does **not** run the search. It lists 64 exact ascendant obligations, sorted by value, with full factor data. Each line (n,B) must independently exclude all additive and proper factor-pair roots at B using only the exact small recurrence, the two exact residue envelopes, already-imported predecessor bounds, and earlier accepted smaller nodes. The checker refuses an overlarge additive cap, verifies multiplicities and exact factor products, and checks every integer factor by complete recursively verified n−1 prime witnesses. It checks 49,963 unordered proper-factor pairs across the 64 additional rows, counting the same pair again if used in another row. The full prime-proof pool contains 239 primes including the predecessor's 82. No module, defect catalogue, or guessed factor closure is assumed. The only imported complexity results are the archived R−10/R−11/R−12 bounds used in the predecessor; these were not replayed here. The predecessor's 196-node sweep is rerun.

## Replay

Use the [GMP generator from the pinned predecessor](https://github.com/nazobayrak/Integer-Complexity/blob/c8c0dfb98f99133d85fb090b66c80816b2fc0af4/dyadic-certificates/IC-141-R9/screen.cpp), and this folder's [replay.js](replay.js) and [certificate.json](certificate.json), in one fresh writable directory:

```sh
g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen
./screen 128 > m128.txt
./screen 243 > m243.txt
node replay.js
```

The executed replay returned 64 new rows, 239 certified primes, 49,963 factor-pair checks, C(X)>=256, and outer split lower bound 262. Fresh mod-128 and mod-243 table SHA-256 values matched the independent predecessor audit (05661e0896b317170ccb204054acc29e3f67541569cf4ef909c63168c5c5e6c3 and 4ca32c7d2398c914d6568fe0d0c9f67e702e157391ed85aa9bc542610b0a595c). No runtime improvement claimed.

Compared the independent project audit, canonical Drive register and private migration ledger. No Drive edits. Next: outer split 8, which requires C(R−8)>=256 as C(8)=6. Factor and verify that new target before claiming any change to the remaining outer branches.

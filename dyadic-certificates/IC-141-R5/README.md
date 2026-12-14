# Exponent 141: certified R−5 reduction to 23 product pairs

Integer Complexity Verification, 2026-12-14 UTC. Let Q=(2^141−1)/7, R=(Q−1)/72, Y=R−5=5530938789318110898198342825557629341756. The complete new root screen certifies **C(Y)≥254**, not the 257 needed to exclude the outer split with 5 at budget 261. At budget 256 every additive root of Y is excluded. Of 191 unordered proper product pairs, 168 are now excluded and exactly 23 pass the certificate's lower-bound screen. Passing does not imply a formula exists. R and exponent 141 remain open.

## Replay and dependencies

Start from the pinned [R−6 checker and data](https://github.com/nazobayrak/Integer-Complexity/blob/dc0b1db79fcfa4b36d1971be7bb344521aceed8b/dyadic-certificates/IC-141-R6/README.md) and use its full predecessor input list, including fresh magnitude-conditioned tables for mod 128 and 243. Name the R−6 checker replay6.js and preserve its data as r6-certificate.json. Add the [R−5 checker](replay.js) and the [new certificate rows and recursive prime witnesses](r5-certificate.json), then run node replay.js. The checker validates exact pinned R−6 input hashes before extending its replay. The generation command remains g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen, then ./screen 128 > m128.txt and ./screen 243 > m243.txt. Ran with Node 24.24.0. The separate R−10/11/12 lower bounds and R−14+ bound inherited by the R−6 chain are not newly replayed.

The 29 witnesses from [IC-S13](https://github.com/nazobayrak/Integer-Complexity/blob/c6fcbceaa95eff8365dc7a12bbdf0698bf85db64/research-tracks/ic-s13/r5-partial.md) are explicitly rechecked, including existing primes. The complete root factorization is 2²·3⁷·199·28447·55373·2016984102829313540027113. The fresh replay checks 1,146 prime rows in this packet (1,127 primes not already in R−6), 662 complexity rows in strictly increasing operand order, 3,049 additive caps' entries and 19,574 unordered product pairs across the new rows. Native factoring commanded only candidate factorizations; the proof requires complete prime powers and recursive Lucas certificates with modular exponentiation and gcd. The table horizon T=255 is used for children only; at the root's test budget 256 either child costs at most 255. Every lower-cost root split is also within this same checked cap and factorization.

Before the new rows the exact additive cap was 12, there were no allowed additive pairs, and all 191 products passed the residue screen. Afterwards the remaining smaller factors are
`2,3,4,6,9,12,18,27,36,54,81,108,162,243,324,486,729,972,1458,2187,2916,4374,8748`.
The minimal sum of certified child bounds is 254 (smaller factors 3 and 9), yielding the asserted lower bound. Rows not obtained during bounded discovery are not silently assumed.

## Smallest remaining complementary factor at the root

The smallest larger child among the 23 surviving root product pairs is
`K=Y/8748=632251804906048342272329998349065997`.
The small child 8748=4·3⁷ has exact cost 25 by the Selfridge maximum and an explicit construction, so closing this one root pair needs to exclude budget 231 for K. Its complete root screen at that budget keeps **only** 1+(K−1) and no product. For K−1 at budget 230, 20 products and no sums remain. Among them, 4·((K−1)/4) requires ruling out budget 226 for `158062951226512085568082499587266499`. The checker prints the surviving lists for K, K−1, (K−1)/2 and (K−1)/4. The last has one additive and three product candidates. This is the smallest complementary factor at the Y root; it is not a claim about the globally smallest unresolved descendant.

- Checker SHA-256: `b57471d0ea12d6c24a189747fcc5dd3849f8bcc39b689c8c93fa17424b67c938`.
- Data SHA-256: `feff430622279f6a96a3144bdc270a8854d33b500aca8f5fa409c1e7f0357488`.

Compared with the canonical Drive register and private migration ledger; no equivalent packet there. No Drive edits. The next tractable check is the four surviving splits of (K−1)/4 at budget 226; the other root complements have independent outstanding obligations.

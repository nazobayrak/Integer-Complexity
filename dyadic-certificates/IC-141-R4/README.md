# Exponent 141: outer R−4 split excluded

Integer Complexity Verification, 2026-12-14 UTC. As in the [pinned R−5 chain](https://github.com/nazobayrak/Integer-Complexity/blob/a9812dc1f3a87762e94d66f1d95e10c0e29f01d8/dyadic-certificates/IC-141-R5-closure/README.md), let Q=(2^141−1)/7 and R=(Q−1)/72. Set X=R−4=5530938789318110898198342825557629341757. The replay establishes **C(X) ≥ 258**. Since C(4)=4, the split 4+X costs at least 262 and is excluded at the R additive-root budget 261. Combined with earlier exclusions, only smaller addends **1, 2 and 3** remain in this branch. This does not close R, Q or exponent 141.

## Why the 255-leaf tables suffice

[IC-S19's boundary audit](https://github.com/nazobayrak/Integer-Complexity/blob/c2560df3a64a1ec609bb2448e8bf5ae9f1db5f9f/research-tracks/ic-s19/boundary.md) identified the precise root cutoff independently. For any sum with child budgets i and 257−i, take i≤128, without ordering children by value. A feasible split needs E[i]+E[257−i]≥X, so its smaller value cannot exceed the maximum E[i] among feasible i. The exact cap is 9. The replay extends only the unconstrained extremal sequence by the recurrence at 256 and checks E[256]=4·3^84. It does **not** extend a residue table. A child could cost 256 at this root only if its partner costs one, hence equals 1; this is excluded by the freshly replayed bound C(R−5)≥257. Proper product factors both cost at least two. All remaining child budgets at the root are therefore ≤255, and all descendant exclusion budgets in the new data are also ≤255. The nine smaller addends are all excluded before adding any new rows.

## Exact replay and discovery boundary

The five recursively certified prime factors of X are 257, 269, 4127, 12011, and 1613986184848260973359462157. The initial screen leaves all 15 unordered proper factor pairs and no additive splits. The new extension replays 216 numeric descendant rows in strictly increasing order, 358 new recursive prime witnesses, 462 additive cap entries and 6,125 unordered proper product pairs within those rows, plus the root's nine additive candidates and 15 product pairs. At the root no pair survives. The late surviving factor 257 has exact cost 17; its complementary factor needed complexity ≥241. Two hard discovered factorizations used further down the dependency are
`
10760581302175313031514285652835854749 = 176789322842273 · 60866692225387580652413
413868511622127424289010986647532874 = 2·3·223·9760390889478431·31691227485769783.
`
Factoring tools are discovery only: the arithmetic proof checks every prime recursively by complete p−1 factorizations and witnesses, then every required root split. Six additional trial moduli did not improve the latter descendant at budget 226; they are not required by the proof. Earlier R−10/11/12 and R−14+ lower bounds that were already imported by the predecessor checkers remain inherited, not independently audited by this delta.

Follow the linked R−5 closure setup, name its checker `replayY.js` and preserve `Y-certificate.json`. Add this directory's [replay.js](replay.js) and [X-certificate.json](X-certificate.json) under the same replay working directory, regenerate the same four exact tables with the pinned GMP source, then run:

~~~sh
node replay.js 125 169
~~~

The last line must report `{"rows":216,"primes":358,"adds4":462,"products4":6125,"initialPairs":15,"post4":{"cap":"9","A":[],"P":[]},"lower4":258,"outer4":262}`. Node 24.24.0 was used. SHA-256:

- replay.js `cf7488a399a76f0b0ad14cb3934aa64a69d433aebeb9c120c70d4c08c563bb15`
- X-certificate.json `5401f1e0bb00f57492a7dbcc9047133fbb06eba797e4b2487c0cd590b7fb5c41`

Next: C(R−3)≥259 requires a budget-258 test. At an additive root, the already checked R−4 and R−5 bounds handle addends 1 and 2. The proper product by 2 is possible because R−3 is even; any need for a 256-leaf child must be handled explicitly, not by extrapolating existing tables.

Drive reconciliation: the canonical proof register and current migration ledger do not hold this new exact packet. No Drive files were changed or removed.

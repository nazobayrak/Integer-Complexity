# Faster exact residue-table generation for the dyadic k=200 campaign

2026-12-14 UTC. **The checked table generator is faster in the matched workload; no complete exponent or complete proof search speedup is claimed.** The fastest tested variant was reused in the checked R−3 chain and to extend the screen to mod 512 and 729. This pushes H−1 from 114 down to 86 budget-255 product pairs, and k=200 from 347 down to 307 direct additive candidates. Neither result proves k=141 or k=200.

## Why the pruning preserves every table entry

Let R be the output row for budget t, initialized from the previous cumulative row. Its entries can only increase. Let L be its minimum at initialization. For a split i+(t−i), if the sum of child maxima is at most L, not one sum can improve the row. Otherwise, with fixed positive left value A, only right values B>L−A can improve by addition. For a product and a fixed left residue a, all destinations are multiples of g=gcd(a,m). Define L_g as the minimum initial row entry over those destinations. A necessary condition to improve a product is B>floor(L_g/A). An equality can be skipped because the corresponding entry already attains that value. These floors also apply to residue 0, with g=m and only destination 0. A child value of zero is a sentinel case, never a positive witness.

Mode 0 is the pinned GMP generator's unpruned recurrence with instrumentation. Mode 1 uses only the split and per-left maximum tests. Mode 2 additionally visits the right residues in descending value and stops as soon as both threshold tests fail; all remaining values are no larger, so neither operation can improve any destination. The proof is inductive on budget since all child rows are already complete. This is an exact change to table generation, not to any arithmetic formula search or residue semantics.

## Matched benchmark and verification

GCC 14.2.0, GMP, Xeon Platinum 8573C remote runner. One timed execution per cell, same binary and output format; passes executed sequentially, but shared-runner load was not isolated. Setup, computation and decimal emission timed separately; RSS is process peak KiB. MPZ add/mul counts in table below are actual candidate operations, not bound-only prechecks/divisions (the raw JSON records prechecks separately). All modes' outputs matched byte-for-byte for the four workloads, including the previously archived SHA-256 hashes for their 255- and 399-leaf versions. No timing comparison is made against S32's separate unimplemented per-candidate cache.

| Modulus | Horizon | Mode | Setup sec | Compute sec | Emit sec | RSS KiB | Root additions | Root products |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 128 | 255 | 0 | 0.0095 | 6.807 | 0.017 | 3456 | 222899906 | 222899906 |
| 128 | 255 | 1 | 0.0055 | 3.072 | 0.007 | 3456 | 118671 | 211437041 |
| 128 | 255 | 2 | 0.0016 | 1.255 | 0.007 | 3584 | 44006 | 81922529 |
| 243 | 255 | 0 | 0.0120 | 19.958 | 0.020 | 5120 | 776089138 | 776089138 |
| 243 | 255 | 1 | 0.0081 | 10.018 | 0.016 | 4992 | 592139 | 756433989 |
| 243 | 255 | 2 | 0.0119 | 2.387 | 0.013 | 5376 | 153988 | 157663221 |
| 128 | 399 | 0 | 0.0096 | 14.239 | 0.015 | 4352 | 582987458 | 582987458 |
| 128 | 399 | 1 | 0.0024 | 7.916 | 0.021 | 4352 | 173967 | 563838449 |
| 128 | 399 | 2 | 0.0022 | 3.676 | 0.014 | 4608 | 63590 | 248259281 |
| 243 | 399 | 0 | 0.0095 | 57.006 | 0.024 | 6784 | 2056883818 | 2056883818 |
| 243 | 399 | 1 | 0.0047 | 30.032 | 0.041 | 6784 | 942059 | 2024748189 |
| 243 | 399 | 2 | 0.0060 | 7.822 | 0.021 | 7296 | 237508 | 404666277 |

At modulus 243 and horizon 399 the generator computation took 57.006 s unpruned versus 7.822 s sorted (7.29× in this measurement). Across the above four workloads the generator-only compute ratio was 3.87×–8.36×. The larger-mode runs used about 32 and 30 seconds of elapsed computation in the parallel batch; do not compare those times to serial rows as equivalent workloads.

## Using the winning variant

- Rebuilt the pinned 125,128,169,243 tables through 255 with mode 2 and got all four incumbent hashes. The unchanged [R−3-plus replay](https://github.com/nazobayrak/Integer-Complexity/blob/9efcad6f8d1c9730bbd6fec64be1bb3c1b0de63d/dyadic-certificates/IC-141-R3-plus/README.md) completed with identical exact bounds and 114 H−1 product survivors. Rebuilt the previous eight-table horizon-399 [root matrix](https://github.com/nazobayrak/Integer-Complexity/blob/3593a07ae8ec668b5012fbae5e166debcc00c820/dyadic-certificates/IC-K200-root-bench/README.md) and got identical 60-exponent output SHA-256 9b13a00bd74d888c8654d2c44c159e0dd25043232174d485cafb1c2b7d82673c.
- Refined mod 128/243 by mod 512/729, keeping 49/121/125/169 on the direct root workload. Independent unpruned mode and pruned mode match through cost 64 for both new moduli; their full rows through 399 project exactly to the old tables modulo 128 and 243. The exact recurrence proof justifies using the remaining fine rows, not projection alone. Across the 60 direct additive screens there are 8,223 surviving splits vs 9,055 under the previous best, a reduction of 832. At k=200: 347→307; no exponent's additive screen is empty.
- At H−1 only use rows through 255, after the unchanged replay. Mod 512 excludes 21 pairs and mod 729 excludes nine, with two overlaps, hence 28 unique exclusions and 86 remain. This includes 28447 times 97214799263861055615677273975421474; its lower-bound sum improves from 30+225 to 31+225. No product witness is asserted for a survivor. The branch still needs C(H−1)≥256; k=141 is open.

## Reproduce

Compile [bound-table.cpp](bound-table.cpp) and compare modes 0,1,2 at (128,255),(243,255),(128,399),(243,399), for example:

    g++ -O3 -std=c++17 bound-table.cpp -lgmpxx -lgmp -o bound
    ./bound 243 399 0 > baseline.txt
    ./bound 243 399 2 > optimized.txt
    cmp baseline.txt optimized.txt

For the additive screens, run the following and check matrix SHA-256 2643cbab1db10380355471c959dbb19c5e854a31d5512d9644eaea4b51986b32:

    for m in 49 64 81 121 125 128 169 243 512 729; do ./bound "$m" 399 2 > "m$m.txt"; done
    node root-screen-large.js

The new tables' hashes are 87efb7d2c549a45d89abecf395cbba47d9efd829e164043c5b16074404606371 (512) and adeb33ecd75e98fc380afbf141137207c750259a7f68e7683afe5accb301f5c3 (729). Keep those two full tables. For the frontier, stage all unchanged inputs to the linked R−3-plus replay, regenerate **125,128,169,243 at horizon 255**, and add these two fine tables and [replay-fine.js](replay-fine.js). Run node replay-fine.js 125 169. This reruns the same predecessor chain with its already documented imported bounds, validates hashes and the two projections through 255, and prints the exact 28 excluded split IDs.

Drive register and migration ledger checked. No equivalent historical source was identified; no Drive changes. Recommended next: carry the smaller 86-pair census into exact descendant certification and measure a separate factoring/cache pass before making any end-to-end performance claim.

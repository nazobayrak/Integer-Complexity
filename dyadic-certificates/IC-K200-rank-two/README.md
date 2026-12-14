# Rank-two magnitude-conditioned residue bound

December 14, 2026 UTC. **At horizon 399, the extra modulus-243 rank removes 73 exact additive candidates previously retained for k=141–200. Four are at k=200 (307→303). The H−1 budget-255 frontier is still 86.** No full exponent is certified.

## Exact forward rule

For each budget t and residue r modulo m, retain the largest and second-largest **distinct** positive values M(t,r) and S(t,r) attainable with at most t ones. Use zero for a missing value. A positive target n of residue r is impossible if n>M(t,r) or S(t,r)<n<M(t,r). Equality to either retained value does not justify an exclusion. Values below the second entry are generally undecided.

Initialize the row by copying the previous cumulative row, with 1 supplied at t=1. For each root split i+(t−i), and each pair of child residues, compute the operation on the two maxima and on each one-sided substitution of the second value when available. For fixed positive child values, addition and multiplication are strictly increasing in either child, so any omitted pair with both ranks ≥2 is below both the maximal pair and at least one mixed pair. If a child is below its second value, moving just that child to its second value and then its first gives two distinct larger results of the same residue. The rank-two recurrence is therefore exact even with duplicate output values and after aggregation across residue pairs and splits. A value equal to the largest is not eligible for the second slot.

The previous sorted generator prunes against the initial row minimum for addition and against the minimum over reachable product destinations for multiplication. Replacing both minima by minima of the **second** row is required: a candidate at or below an initial second value can improve neither rank. This preserves all entries, not just the maxima, including before a second value exists. The tests then follow from the definition of the cumulative table. No second-rank data are extrapolated beyond the generated rows.

## Matched check and decision order

1. Compute admissible root splits using exact magnitude caps from the ordinary growth recurrence. Use exact small costs through 1458 on the direct-root workload. On H−1, require complete checked factorization, certified exact/inherited bounds and the full replay; no probable-prime assumptions.
2. Apply the checked [older bounds](https://github.com/nazobayrak/Integer-Complexity/blob/9efcad6f8d1c9730bbd6fec64be1bb3c1b0de63d/dyadic-certificates/IC-141-R3-plus/README.md) and [fine first-rank envelopes](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/README.md). Fine moduli dominate their projected coarse first-rank tests; coprime small-modulus tables remain separate. This leaves 8,223 direct candidates and 86 exact frontier products.
3. Optional second rank: use mod 243 on direct additive survivors when amortizing setup across many checks. Skip the tested mod 128 second rank for this workload (zero marginal exclusions). Neither second rank was useful on the local H−1 product workload (86→86), so do not put them in the default frontier pipeline. A query is one modular reduction and two table comparisons per reached budget. In these measurements overlapping marginal exclusions were zero because modulus 128 added none.

Matched first-rank arrays are byte-identical for both moduli through 399. A truly independent enumeration of all distinct formula values at budgets 0–19 matched every first and second entry on moduli 7, 16 and 27 (556 distinct values at budget 19). For the mature direct-root stage, [exact IDs](results.json) list the 73 marginal exclusions across 32 exponents: 8,223→8,150. At k=200 the four excluded smaller addends are 268, 307, 331 and 339; each larger child had budget 381. Exact frontier replay rechecked all 86 products with no improvement. Generator runs below overlap on a shared machine, so do not treat elapsed ratios as controlled benchmarks. Setup and emission are separate; root operation counts include mixed-rank evaluations.

| m | ranks | setup s | compute s | emit s | peak KiB | candidate additions | candidate products |
|---:|---:|---:|---:|---:|---:|---:|---:|
|128|1|0.0045|13.295|0.0246|4352|63,590|248,259,281|
|128|2|0.0041|35.232|0.0547|6784|134,872|774,785,386|
|243|1|0.0074|8.448|0.0517|7040|237,508|404,666,277|
|243|2|0.0516|42.082|0.0577|11648|484,146|1,303,860,548|

## Replay

Stage the exact predecessor `bound-table.cpp` and `root-screen-large.js` from the linked fine-envelope source. Use GCC 14.2 and GMP or compatible versions.

    g++ -O3 -std=c++17 bound-table.cpp -lgmpxx -lgmp -o bound
    g++ -O3 -std=c++17 top-two.cpp -lgmpxx -lgmp -o top
    for m in 49 64 81 121 125 128 169 243 512 729; do ./bound "$m" 399 2 > "m$m.txt"; done
    for m in 128 243; do ./top "$m" 399 2 > "t$m.txt"; head -n 400 "t$m.txt" | cmp - "m$m.txt"; done
    node root-screen-large.js
    node verify-direct.js | cmp - results.json

Independently check small distinct-value sets with a temporary child directory:

    mkdir small
    (cd small; for m in 7 16 27; do ../top "$m" 19 2 > "t$m.txt"; done; node ../verify-direct.js brute)

To replay H−1, stage every file for the linked R−3-plus certificate in a child directory `front`. Take the first 256 rows of m125/m128/m169/m243 as the local short tables; link to full m512 and m729 files from the parent directory. Place `replay-gap.js` in that directory; run `node replay-gap.js 125 169`. Its last line should give 86 before and after. The parent contains both two-rank tables; each stores all 400 maximum rows first, then all 400 second rows. Hashes: t128 `878904ba701f153fa967568cfd27c415282266157a1a8241d4b8a437db7893fb`, t243 `36fcfd5c0f578cf960f8a44d1386458d794b323dab978e210e41dbeda8df60ed`, results `46a41a323a3739dc427c22cc702baf6b7af7cb5aeeeae7533ba7ed3f88a43ab8` (SHA-256). The fine and predecessor hashes are checked by the inherited frontier replay. No Drive changes.

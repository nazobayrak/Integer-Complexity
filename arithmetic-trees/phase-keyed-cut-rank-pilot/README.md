# Phase-keyed interval cut-rank pilot

Compare a dense exact modular rank calculation with the [endpoint graph](https://github.com/nazobayrak/Integer-Complexity/tree/08261670a005d2148d926160dbcf7acbf27bd7d9/arithmetic-trees/two-budget-interval-cut-rank) inside already matched shared-slot phase blocks. This is an exact cut-rank pilot on synthetic heterogeneous blocks, not a solver-wide speed claim and not a new exponent, maximum-value proof or witness enumeration.

Keep each exact shared tuple as a key. After both inequalities are applied, matching profile columns can be deduplicated for rank, not for counting witnesses. Sort and check whether right profiles form an antichain. If yes, query interval endpoints by binary search and compute their graphic rank by union-find; if not, use the full matrix fallback **over F_37 only**. In the supported antichain blocks the interval incidence proof gives the same rank over every field, so comparison to dense Gaussian rank modulo 37 is exact there, including rational rank. Outside that hypothesis a modular fallback is not an exact rational-rank oracle: [two-layer dominance torsion](../two-budget-dominance-torsion/README.md) gives a block with m=38 and determinant −37, so its rational rank is 39 but its F_37 rank is 38. Two non-antichain cases (including a tie in the first coordinate) exercise the fallback. A repeated-slot negative control uses exponents 5 and 21, with the same joint residues (51,0) modulo (64,81). The exact equality tensor has rank 2; gluing only by joint phase gives rank 1. Therefore the phase key supplements rather than replaces exact synchronization; there is no transfer to S62's exact target witnesses.

## Matched measurements

All 28 fixed block IDs match. The baseline tests 513,540 pairs, compared with 51,482 binary-search probes (different operations). The largest dense input matrix has 24,806 numeric cells; the baseline also copies it for elimination. The graph path's maximum auxiliary graph storage is 318 Int32 cells plus at most 325 referenced profile slots in two ordering arrays, excluding shared inputs and runtime overhead. These are working-set counts, not process memory.

Seven alternating-order V8 measurements, coarse milliseconds, include dense matrix construction and elimination. The medians were **1,848 ms dense** versus **10 ms graph including about 2 ms of sorting/validation**. This is only a comparison to the supplied dense baseline on synthetic matched blocks, not to a production residue or dyadic solver. The timing log is nondeterministic; the result replay is exact.

    node replay.js | cmp - results.json
    node replay.js --timing

This ranks a boundary support relation and does not replace residue-conditioned magnitude DP or the repeated-slot fold.

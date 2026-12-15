# Use cheap CRT projections to cap exact joint residue-envelope updates

This is a proof-preserving backend pilot for the exact joint-modulus tables used in the [residue-aware ancestor cut](https://github.com/nazobayrak/Integer-Complexity/blob/98d95eeb4a2d6d3edb6d626f51e6993da3eb084c/arithmetic-trees/residue-aware-ancestral-cut-frontier/README.md). We compute all entries, rather than substitute separate congruence maxima for the exact same-target row. Orthogonal to S64's phase-compatible vertex join. A fixed phase cell (including shared-slot coherence) can consume the resulting exact table unchanged; this optimization alone does not skip cells or change witness IDs.

## Saturation is safe, projection replacement is not

Write M_m(t,r) for the exact at-most-t max value of an all-ones arithmetic formula of residue r modulo m, zero if the class is empty. For coprime a,b with m=ab, define
```
U(t,r) = min(M_a(t,r mod a), M_b(t,r mod b)).
```
It is an upper bound: the same expression attaining any positive joint entry satisfies both projected congruences. Suppose the tentative joint maximum has reached U during a row update. It is actually attained (or zero if the class is empty) since the tentative row starts at the previous budget and only accepts attainable candidates. This cell can now be frozen for the rest of the row. In a root pair loop, check the destination for saturation **before** computing the big integer sum or product. Both operations are checked separately because they have different destinations. Child maxima remain exact, so induction over increasing t gives bit-for-bit equality with the ordinary max recurrence. Row-level magnitude stops in the comparison tool are the same in both modes.

The projections cannot replace the joint table. At t=7 and r=1 modulo 72, the exact joint max is 1, while the maxima at residue 1 separately modulo 8 and 9 are 9 and 10. This means a genuine cross-residue obstruction remains despite both projections testing positive. Across all benchmark rows 118,170 entries fell strictly below both separate maxima.

## Exact matched benchmark

    node replay.js | cmp - results.json
    node replay.js --timing > /dev/null

Compared **144,909 joint entries** for moduli 72,144,216,225,432 at horizons 120–140. The operation counts include computing both separate tables; total big-integer multiplications fall by 33.6–50.5%. Every joint value equals the uncapped reference. The paired scan visits the same number of candidate pairs in each of these controls; none of these rows stopped entirely. The technique reduces arithmetic, not pair visitation on this corpus.

Projection memory is (a+b)(B+1) extra stored table entries, 2,397–5,203 here, plus one m-entry transient cap array and m saturation flags. The reference and capped solvers both use resident pair index arrays for the joint modulus; the projection builds also need their temporary pair arrays, so the entry counts are not a total memory or RSS claim. Sample cold V8 elapsed observations are in timings.json: baseline, projection setup, and capped joint pass measured separately. Some pipelines are slightly faster and others slightly slower after setup in that one run; there is no verified runtime gain. Output exactness and the operation savings, not those timings, are the result.

This requires useful proper projections; it does not justify extra projection builds for the prime-power-729 table that screened the dyadic branch, and changes no certified dyadic endpoint. It applies directly to tiny fixed phase-cell joint envelopes where the factor tables already exist. No external wire theorem or shared-read-once assumption is needed for these literal-one residue tables.

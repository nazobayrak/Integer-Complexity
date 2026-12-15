# Exact joint-residue maxima with one repeated slot

This merges the [S67 shared-exponent interface](https://github.com/nazobayrak/Integer-Complexity/blob/35f54f1833f75e6022351412fc7693d70d4ace9c/research-tracks/ic-s67/exact-witness-boundary.md) with the [single-boost graded join](https://github.com/nazobayrak/Integer-Complexity/tree/35f54f1833f75e6022351412fc7693d70d4ace9c/arithmetic-trees/single-boost-graded-residue-join).

Let e be the one repeated exponent. Charge it once and let all other slots be read once, with independent lower bounds, common base b, total exponent budget B and joint modulus M. Within a residue-phase cell, nonnegative coefficients give a convex sum of exponentials, even when one slot occurs repeatedly. The integral simplex vertex theorem therefore still allows at most one exponent above its phase representative.

For each shared phase representative a, set all shared occurrences to b^a, subtract a from the budget, and run the private two-channel join. This covers no boost and every private boost. For a shared boost, instead keep every private slot at its own phase representative. The target-compatible exact private cost support c can be computed at a with channel 0: changing the shared exponent within its phase cannot change any output residue. In a periodic phase of period p, at each such c the largest compatible shared exponent is e(c)=a+p floor((B-a-c)/p). Monotonicity proves it dominates smaller shared exponents at the same private cost. Group the costs by e(c), run the private channel-0 join at each group exponent, and read only that group's exact private costs. A preperiod phase has no successors. If the first join has no target residue, its channel-0 support is also empty and there is no shared boost worth trying. Disjoint private slots justify every join, so the reported maximum is both attained and exact.

This is not witness preservation. For F=2*3^e+2 mod 18, e=2 and 3 have the same phase but values 20 and 56; retaining 56 loses the witness for 20. Use the S67 exact support interface for witnesses. Distinct-slot budget, nonnegative coefficients and common-period simplex are required; no wire-cost or literal-one transfer.

## Replay

    node replay.js | cmp - results.json

4,752 exact small residue queries agree with full allocation, including 1,764 nonempty fibers, S67's four tree shapes, products, nonunit sums and preperiods. A five-private-slot synthetic fixture compares both slice methods and full allocation on the first up to three reachable and three unreachable residues per modulus (16 additional matches). Including support-building pairs, empty-fiber pair visits fell about 14–34%, while some nonempty mod-32 controls increased about 28%. Use the empty-phase cut; do not assume support construction is always worthwhile. The arithmetic counts include rejected pairs; no wall-clock or frontier improvement is claimed.

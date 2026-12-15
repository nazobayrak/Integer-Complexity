# Smith torsion of a budgeted CRT compatibility tensor

This extends [the interval-budget rank/winding proof in IC S68](https://github.com/nazobayrak/Integer-Complexity/blob/6a60c37cabb1e23f885f8b89bf3acdb43d76250e/research-tracks/ic-s68/budgeted-cut-rank.md) from field ranks to an integral invariant. It links S68's shared-index compatibility model to S66's torsion questions. It does not identify integral torsion with the preprint's geometric wire price and gives no scalar integer-complexity lower bound.

## Integral cycle-gcd theorem

For cut periods P,Q the support flattening of shared exponent e in [0,N) has entry one exactly if there is such an e in the indicated two residue classes. Let d=gcd(P,Q); permute rows and columns into d congruence blocks and cap N at lcm(P,Q) without changing the support. After the CRT reindexing a block consists of indicator columns of cyclic intervals in p=P/d rows. For each column of length z≤p starting at u, write v=(u+z) mod p and w=floor((u+z)/p). Its edge goes u→v and carries weight w. Empty columns may be ignored (zero vectors).

Let C be the number of components of the resulting graph on its p vertices, including isolated vertices. Let g≥0 be the gcd of all signed cycle weights, computed on fundamental cycles of any spanning forest (g=0 if all vanish or there are none). The nonzero Smith entries of this block are p−C entries equal to 1, followed, if g>0, by g.

To prove it, apply the unimodular integral row transform taking a column vector x to the first p−1 entries of its cyclic difference x_i−x_(i−1), followed by x_(p−1). This has an integral inverse by cumulatively summing the differences from the last coordinate. Each interval now has truncated oriented incidence e_u−e_v and last row w, because x_(p−1) detects the wrap even when the interval ends exactly at the cut (full loops included). On each tree, delete one root incidence row to read a determinant ±1 by leaf elimination. Only one incidence row was deleted globally by the cyclic-difference transform; omitted extra root constraints in other components are integral sums of their tree rows. Hence the forest columns provide p−C unit pivots and span a saturated incidence lattice. Subtract the unique forest path combination of each nonforest column to kill its incidence. Its remaining coordinate is precisely the signed cycle sum. Clear the forest weights in the last row using the same unit pivots. A one-row integer matrix reduces by Bézout operations to its gcd. This also proves the field rank formula and gives a precise interpretation of the characteristic-dependent loss.

Across multiple CRT blocks the torsion subgroup is the direct sum of their cyclic groups of orders g>1. For invariant factors rather than cyclic summands, sort prime valuations separately and align; simply concatenating cyclic orders need not be Smith normal form.

## Every nontrivial cyclic order occurs

Take P=p, Q=p+1, N=p²−1=(p−1)(p+1), p≥3. After the cyclic interval permutation, all p+1 columns are intervals of length p−1, with starts covering every row and one repeat. They are the columns of J−I up to permutation, plus one duplicate. Their p×p determinant has absolute value p−1, and all but the final Smith factor are units by the cycle theorem (the interval edges u→u−1 give a connected cycle). Hence the torsion is Z/(p−1)Z. These periods can be realized by a common base b≥2 modulo b^p−1 and b^(p+1)−1, whose orders are exactly p and p+1; no smaller positive exponent can give 1 by the size inequality. Thus the effect is not restricted to formal period pairs or to order two.

## Exact comparison

Replay computes direct determinantal divisors on the original 0/1 matrices, using recursive integer minors, independently of the graph algorithm. It matched all 1,076 matrices for 1≤P,Q≤8 and 0≤N≤lcm(P,Q)+1. 86 exhibited nontrivial torsion; cyclic orders 2,3,4,5,6 appear within that corpus. No residue-conditioned maximum, arithmetic-tree exclusion, or dyadic endpoint follows from this classification.

    node replay.js | cmp - results.json

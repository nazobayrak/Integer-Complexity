# Sharp three-label exact-support threshold over all clean boxes

For the q=37, n=9 integral graph-tensor expectation test, the sharp normalized off-support threshold for three clean labels is **81/49**, improving the previous dilation-orbit seven-box result of 3/2. This is exact over all clean boxes, all nonnegative pair and triple footprint weights, and all box mixtures in the weighted expectation certificate, not the true error threshold over arbitrary methods. Uses the same assumptions as the [two-label all-box analysis](https://github.com/nazobayrak/Integer-Complexity/tree/5088651cd57c3860b99a03ed1dc299cee57632ed/shared-circuits/all-box-weighted-pair-frontier). Exact support means there are no singleton errors.

## Universal lower bound on the estimator's worst column

For any fixed pair of labels, its exact-pair patterns contribute six entries to the projective syndrome direction (1,−1,1). For a fixed clean triple of labels, the same projective count depends only on the affine orbit of the label set. The anchored census has six clean triple types, and their exact-triple counts in this direction are 6,15,6,6,6,6. In particular the coefficient is at least six for every triple. Normalized averaging over the 36 nonzero syndromes in this one direction therefore gives a lower bound of (P+Q)/6 on the largest weighted coefficient, where P and Q are the sums of pair and triple weights. This lower bound uses the same column distribution for every individual box, so it also holds for normalized mixtures.

For each m, fix P,Q and redistribute them uniformly. The obstruction of any nonuniform weighting is at most the uniform obstruction: take a uniform-optimal cover and average its cost over all permutations of labels. Some actual permuted cover costs no more than that average with the nonuniform weights. Uniform weights a,c on pairs and triples give
```
T_m(a,c) = min_j [ a*j + c*t_min(m,j) ],
```
where j pairs are used, and the uncovered triples are exactly the triangles in the graph of remaining pairs. An exact finite census gives t_min for each j. The clean box census rules out m≥8. For each m≤7 and ratio a:c, a lower bound for the normalized worst column is (choose(m,2)*a+choose(m,3)*c)/(6*T_m). On each interval between intersections of the cover lines this ratio is linear-fractional, so it suffices to test those intersections and c=0; a=0 gives T=0. Exact comparisons show every such ratio is at least 49/81. This bounds every estimator mixture using the same projective direction, not just individual upper bounds.

## Matching certificate

Take S={0,1,3,7,8,18,27}, pair weight 3 and triple weight 1. The cover obstruction is 27, and the largest projective weighted sum across all 1,407 directions is 588, attained at (1,−1,1). Uniform dilation of S spreads each projective sum among its 36 columns, so the certificate is (49/3)ρ₁<27, matching the lower bound. If singleton errors are allowed, giving them weight 10 keeps obstruction 27 (check the cover after deleting d labels for d=0..7), proving the sufficient but not necessarily optimal robust inequality
```
70 ρ₀ + (49/3) ρ₁ < 27.
```
No conclusion here for fractional errors, restricted denominators, wire cost, or a dyadic exponent.

    node replay.js | cmp - results.json

The replay checks the complete affine clean box census, the six triple types, all remaining triangle counts on graphs through seven labels, 173 exact weight-ratio comparisons, and the chosen seven-label certificate against every projective direction.

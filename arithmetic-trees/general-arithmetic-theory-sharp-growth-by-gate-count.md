# Exact growth with fixed addition and multiplication counts

1. Sharp gate-count bound

For a positive read-once formula with L literal ones and A binary additions, let p=L−A, one plus the number of multiplication gates. Write L=pq+r with 0≤r<p. The largest possible output for these resources is q^(p−r)(q+1)^r. This is an unconditional envelope over all formulas, not an exact formula for a prescribed output.

Stronger normalization. Label the leaves independently, and substitute 1+y_i for each leaf. There is a partition of the L labels into exactly p nonempty blocks such that the product of the respective block sums dominates the original polynomial coefficient by coefficient. Thus the partition bounds all mixed derivatives at the all-ones point simultaneously, not just the value.

Proof. A leaf yields one block. Products concatenate partitions, with dominance preserved by nonnegative coefficients. At an addition, write the two already-dominating block products as aX and bY, where a and b are any one block sum from each child. Merge those two blocks. The new product is (a+b)XY, and its excess over aX+bY is aX(Y−1)+bY(X−1). This has nonnegative coefficients since X and Y have constant term at least one, including the empty product. The block counts add at multiplication and add minus one at addition, hence give p. If unit products are forbidden, the same induction leaves no singleton blocks in a nonunit formula: at addition merge any singleton leaf-child block, and at multiplication both children are nonunits. Thus for L≥2p the balanced product attains the unrestricted maximum without unit products; no other nonunit profiles are feasible. Now set y_i=0. The maximum product of p positive integers summing to L is balanced: replacing sizes u,v with u+1,v−1 improves the product when v−u≥2. A product of the balanced literal sums attains the result with exactly A additions.

Corollary. If every y_i is specialized to y, then the number of degree-j monomials of the substituted expression, with multiplicity, is at most q^(p−r)(q+1)^r·binom(p,j), sharp simultaneously in j. Also, any formula for n requires A≥ceil(log₂ n), since s≤2^(s−1) for each block size s. The latter bound can also be proved by direct induction and is not a novelty claim.

2. Computation, limits, and next test

Exact BigInt dynamic programming reproduced all 630 pairs 1≤L≤35 and 0≤A<L. To replay: seed E(1,0)=1. For each split i+j=L, and 0≤a<i, 0≤b<j, maximize E(L,a+b) with E(i,a)·E(j,b) and E(L,a+b+1) with E(i,a)+E(j,b); compare each finished row to the balanced product. Both children have positive value, so taking only their maxima is exact.

Normalization does not preserve the value, residue class, or set of feasible outputs. For example, 7=1+(2×3) uses six literal ones and four additions, whereas products of two literal sums on six leaves give only 5, 8, or 9. Do not replace an exact or residue-conditioned recurrence with the balanced envelope. Next test: in a proof obligation with an independent restriction on A, intersect this envelope with the existing residue envelopes and measure how many cases disappear. If no independent restriction on A is available, maximizing over A recovers the standard growth bound and adds no exclusion.

3. Context and novelty status

The current Drive notes on cographs and binary rigidity use size and graph-derived invariants. This note isolates the exact unconditional envelope by the two gate counts and its coefficientwise certificate. For general growth and exact algorithms see Q. He, Improved Algorithms for Integer Complexity (https://arxiv.org/abs/2308.10301). For the graph translation see D. Eppstein, Integer complexity and cographs (https://11011110.github.io/blog/2026/07/19/integer-complexity-cographs.html). Limited literature check only; no priority or improvement to the current pure-power certificate is asserted.

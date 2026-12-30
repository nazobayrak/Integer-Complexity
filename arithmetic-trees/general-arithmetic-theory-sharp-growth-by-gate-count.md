# Exact growth with fixed addition and multiplication counts

1. Sharp gate-count bound

For a positive read-once formula with L literal ones and A binary additions, let p=L−A, one plus the number of multiplication gates. Write L=pq+r with 0≤r<p. The largest possible output for these resources is q^(p−r)(q+1)^r. This is an unconditional envelope over all formulas, not an exact formula for a prescribed output.

Stronger normalization. Label the leaves independently, and substitute 1+y_i for each leaf. There is a partition of the L labels into exactly p nonempty blocks such that the product of the respective block sums dominates the original polynomial coefficient by coefficient. Thus the partition bounds all mixed derivatives at the all-ones point simultaneously, not just the value.

Proof. A leaf yields one block. Products concatenate partitions, with dominance preserved by nonnegative coefficients. At an addition, write the two already-dominating block products as aX and bY, where a and b are any one block sum from each child. Merge those two blocks. The new product is (a+b)XY, and its excess over aX+bY is aX(Y−1)+bY(X−1). This has nonnegative coefficients since X and Y have constant term at least one, including the empty product. The block counts add at multiplication and add minus one at addition, hence give p. For nonunit formulas without unit products, merge any leaf-child singleton at addition; products concatenate nonsingleton blocks. Hence L≥2p is necessary and the balanced product attains the bound precisely on these profiles. Now set y_i=0. The maximum product of p positive integers summing to L is balanced: replacing sizes u,v with u+1,v−1 improves the product when v−u≥2. A product of the balanced literal sums attains the result with exactly A additions.

Corollary. If every y_i is specialized to y, then the number of degree-j monomials of the substituted expression, with multiplicity, is at most q^(p−r)(q+1)^r·binom(p,j), sharp simultaneously in j. Also, any formula for n requires A≥ceil(log₂ n), since s≤2^(s−1) for each block size s. The latter bound can also be proved by direct induction and is not a novelty claim.

2. Computation, limits, and next test

Exact BigInt dynamic programming reproduced all 630 pairs 1≤L≤35 and 0≤A<L. To replay: seed E(1,0)=1. For each split i+j=L, and 0≤a<i, 0≤b<j, maximize E(L,a+b) with E(i,a)·E(j,b) and E(L,a+b+1) with E(i,a)+E(j,b); compare each finished row to the balanced product. Both children have positive value, so taking only their maxima is exact.

Normalization does not preserve the value, residue class, or set of feasible outputs. For example, 7=1+(2×3) uses six literal ones and four additions, whereas products of two literal sums on six leaves give only 5, 8, or 9. Do not replace an exact or residue-conditioned recurrence with the balanced envelope. Next test: in a proof obligation with an independent restriction on A, intersect this envelope with the existing residue envelopes and measure how many cases disappear. If no independent restriction on A is available, maximizing over A recovers the standard growth bound and adds no exclusion.

3. Context and novelty status

The current Drive notes on cographs and binary rigidity use size and graph-derived invariants. This note isolates the exact unconditional envelope by the two gate counts and its coefficientwise certificate. For general growth and exact algorithms see Q. He, Improved Algorithms for Integer Complexity (https://arxiv.org/abs/2308.10301). For the graph translation see D. Eppstein, Integer complexity and cographs (https://11011110.github.io/blog/2026/07/19/integer-complexity-cographs.html). Limited literature check only; no priority or improvement to the current pure-power certificate is asserted.


## 4. Exact fixed-gate top-rank ratio atlas, and complete second-rank formula (30 December 2026)

**Overlap/literature audit at `7ce8a244a7093812f3caf7af2ebdfdf1cef45199`.** Checked THEORY.md, both topical indexes, this balanced-growth proof, [unit-product gate profiles](general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md), joint gate/maximal-face envelope and additive-root bound, [ranked-residue consolidation](../integer-complexity/ranked-residue-canonical-synthesis.md), fixed-defect ranks, weighted normal form, and [canonical vector rank finite cores §8](../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md#8-exact-top-rank-finite-cores-and-complete-ranked-growth-atlas-for-vector-budgets-30-december-2026). Existing rotation and balancing prove the maximum; §8 deals with upper vector caps, not fixed gate counts. The following is a strict extension to all fixed top ranks under **exact** literal-one gate signatures in unit-product-free formulas. The general integer-complexity algorithm reference [He, 2023](https://arxiv.org/abs/2308.10301) concerns minimal leaf costs, not this exact-signature rank atlas. No priority claim.

**Setting.** Consider L>=2 literal ones, p=1+(number of multiplication gates) with 1<=p<=L/2, and formulas without multiplication by one. Put L=pq+r, 0<=r<p, so q>=2. Let E= q^(p-r)(q+1)^r be the established maximum. Rank descending *distinct* feasible values for this fixed signature, with no output residue or root restriction. Fix K>=1 and an integer q>=2. There is an effective finite family of rational numbers with linear feasibility conditions in (p,r) giving exactly the first K distinct values as E times the K largest feasible ratios.

**Proof: balanced distance and bounded dirty cores.** By the strict rotations of vector finite-core §8 (which preserve exact leaf and gate counts and the no-unit rule), any value of rank<=K reaches a product of p pure additive blocks in at most K-1 rotations. Every rotation creates a strictly larger value in the same signature, so any intermediate including the final product still has rank<=K. For a block size vector of that product, repeatedly balance any two sizes differing by at least two, transferring one literal from the larger to the smaller. Each strictly increases product, preserves both resources, and maintains block sizes>=2. Therefore the final product before balancing can reach the balanced partition in at most K-1 such steps.

Let D be its minimum L1 distance to a permutation of the balanced vector with p-r entries q and r entries q+1. Each balancing step changes this distance by at most two and the last distance is zero, giving D<=2(K-1). The difference vector to the chosen balanced permutation sums to zero; its positive part therefore has sum D/2. Every block has size <=q+1+K-1=q+K, and at most 2(K-1) blocks have sizes outside {q,q+1}.

As in vector §8, call an addition dirty when it has a multiplication descendant. The dirty-count argument shows at most K-1 such nodes, every original clean additive subtree survives to a clean block in the final rotation product, and every product region directly below an addition has at most K nonproduct factors (otherwise the prefix-product rotations give K distinct larger feasible values). Thus, after flattening the original outermost product, all its dirty addition-rooted factors have at most

    N=2K(K-1)(q+K)

leaves **combined**: their <=K-1 dirty additions each have two child regions of at most K top factors and each terminal clean block has at most q+K leaves. The clean factors already in the outermost product are unaffected by rotations inside other factors, so at most 2(K-1) of those can have sizes outside {q,q+1}, and all are between 2 and q+K. (Allow each dirty factor the stated bound N separately in a candidate list; this harmlessly enlarges the catalogue with valid formulas.)

**Exact ratio list.** Enumerate a finite collection of exceptional patterns: at most K-1 dirty addition-rooted factors, each a unit-product-free formula with at most N leaves; at most 2(K-1) pure additive blocks of sizes in [2,q+K] outside {q,q+1}. Include the empty pattern. For each pattern, write l0 for total leaves, p0 for sum of 1+(multiplication counts) of the factors, and V0 for the product of their values (0,0,1 for the empty pattern). The only remaining factors are x blocks of size q and y blocks of size q+1, fixed uniquely by the signature:

    delta=l0-q p0,
    y=r-delta,
    x=p-p0-y.

A pattern is feasible exactly when x,y>=0 (and the overall product nonempty, as p>=1). Its output is

    V0 q^x (q+1)^y = E * [V0 q^(delta-p0)(q+1)^(-delta)].

All factors are valid nonunit values, so every feasible pattern is an actual formula with exact resources. Conversely the structural argument includes all rank<=K outputs. Sort the feasible rational ratios in descending order, deduplicate by exact equality and take the first K or the whole list if shorter. This is the exact rank atlas, not just a product-only catalogue. Its precomputation depends on (q,K) but not on p,r; its subsequent compact ratio evaluation uses only the displayed linear tests in (p,r) and fixed rational order.

In particular if q is fixed and both r and p-r tend to infinity, all finite pattern feasibility inequalities eventually hold; the first K ratios are then constants independent of (p,r). At least K distinct ratios exist eventually: replace j disjoint pairs of size-(q+1) blocks by (q,q+2), j=0,...,K-1, once r>=2(K-1). They have strictly decreasing product ratios. At a fixed boundary r or p-r the same eventual constancy follows by retaining just patterns satisfying the fixed boundary inequality. This treats exact gate signatures, not arbitrary growth under upper vector caps where the multiplication premium can fail.

### Explicit second rank (no finite pattern enumeration)

For any admissible L,p above, the second largest distinct value, divided by E, is exactly as follows, or absent:

| Condition | Second-rank ratio |
|---|---|
| p=1, or q=2 and r=0 | absent |
| r>=2 | q(q+2)/(q+1)^2 |
| q=2, r=1, p>=2 | 5/6 |
| q>=3, p-r>=2, r<2 | (q-1)(q+1)/q^2 |
| q>=3, p=2, r=1 | (q-1)(q+2)/(q(q+1)) |

These conditions cover all L>=2p. Each product ratio is furnished by a one-step reverse balancing of the indicated pair of balanced blocks: two q+1, two q, or one of each respectively. For the mixed pair reverse balancing takes (q,q+1) to (q-1,q+2), not a mere swap. Every nonbalanced product can be strictly balanced to the optimum; its largest possible nonoptimal value is one of the one-step predecessors. Comparing the three ratios shows the one using two q+1 blocks is best if available, followed by the one using two q blocks, then the mixed pair. Size-one blocks are forbidden.

It remains to compare dirty formulas, since product rank alone is not enough. A dirty second-rank formula must reach a balanced product in exactly one strict rotation (otherwise it has at least two distinct larger feasible values). Inverting that rotation replaces x(y+z) within the balanced product by xy+z; y+z is a clean block of size q or q+1, x is a nonempty product of balanced factors and x>=q, y>=2 and z>=1. Thus the relative loss is

    (x-1)z / [x(y+z)] >= (q-1)/(q(q+1)).

For r>=2 this is larger than the loss 1/(q+1)^2 in the best product predecessor. For q>=3, r<2 and two q blocks, it is at least 1/q²; in the remaining mixed case q>=3 it is at least 2/[q(q+1)], so the product predecessor is again no worse. If q=2,r=0, no nonbalanced unit-free product exists and a one-step inverse is impossible because y+z=2 requires y=1, violating the unit rule. Thus there is only one distinct value (otherwise the second largest would give a contradiction). If q=2,r=1 and p>=2, all clean products are balanced; a dirty second rank loses at least 1/6, and the factor 5=2*2+1 with the remaining p-2 size-two blocks realizes exactly 5/6 times E=3*2^(p-1). If p=1 there are no products at all. This proves the full table, independent of the finite atlas construction.

**Checks.** Independent exact attainable-set DP for unit-product-free formulas at exact L,p through L=22, K=3, q=2..8, compared against the finite exceptional pattern construction restricted to that leaf horizon (dirty-root lists derived from independent child DP and product patterns enumerated separately): all 102 signature rank-list comparisons and 1,948 feasible pattern evaluations matched. Separate DP through L=25 checked the explicit second-rank table for all 156 admissible signatures, including 35 absent second ranks and 11 cases of the 5/6 dirty-root exception. Neither replay is a target-specific computation or evidence of a fast precomputation for large K. No assertion for residue-specific, unrestricted unit-product, or equality-constrained ranks; an actual optimal complexity formula is unit-product-free, so the conditional envelope can be applied when its exact signature is independently justified.


## 5. Complete unrestricted fixed-gate rank atlas via sharp unit-padding normalization (30 December 2026)

**Existing-idea audit at `1f518ddf6804503705c19b961d64b00b06debd65`.** Checked THEORY.md, arithmetic-trees/index.md, integer-complexity/index.md, this file §§1,4, general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md (additive-root maxima), integer-complexity/ranked-residue-canonical-synthesis.md and fixed-defect-rank-shells.md. The balanced maximum and the exact unit-product-free rank catalogue are already established; the earlier elimination proof treats restricted root maxima, not the entire distinct-value set with arbitrary unit products. The following is a strict extension to every unrestricted exact literal-one gate signature, including the overpadded regime L<2p. The proof reuses the unit-free catalogue and does not assert a new intrinsic complexity classification.

**Notation and exact spectrum identity.** For L>=1 literal ones let p=1+number of multiplication gates, 1<=p<=L, and A=L-p the number of additions. Write S(L,p) for all distinct values realized by arbitrary such formulas and U(L,p) for those realized without multiplying by a value-one operand. When A=0 all formulas evaluate to 1. Otherwise put P=min(p,A). Then

    S(L,p) = union_(j=1..P) U(A+j,j).                        (1)

Proof. A value-one subtree has no addition because all labels are positive; if it contains t leaves, it has t-1 products. At a multiplication by that operand replace the node by the other child, removing exactly t leaves and t products (hence t from both L and p), preserving A and the output. Repeat until no such product remains. Since A>=1 the normalized tree has value>=2, with j>=1 and A+j>=2j by §1, so j<=min(p,A). This proves the forward containment. Conversely for each such normalized tree multiply by a literal 1 exactly p-j times. The output is unchanged and the resources become (L,p), proving equality. No value-one factor survives in U. This works at all gate counts and preserves the entire numeric spectrum, not only its envelope; it does not preserve a prescribed additive or product root or individual original leaf positions.

**Only the K nearest normalized signatures matter.** For j=1..A let E_j be the balanced maximum in U(A+j,j). Then E_j is strictly increasing until j=A. To see this, if j<A, some maximizing block has size s>=3 since the sum of sizes is A+j>2j. Replace s by two blocks (2,s-1), adding one leaf and one block, retaining A additions and increasing value by the factor 2(s-1)/s>=4/3. In particular

    E_j/E_(j+1)<=3/4.

For a given original signature, every value from j<=P-K is strictly dominated by the K distinct maxima E_P,...,E_(P-K+1). Consequently the top K distinct values of S(L,p) are obtained by taking the union of the unit-free top-K lists ONLY at

    j=P-t, 0<=t<min(P,K),

sorting, deduplicating and taking the first K. It is safe to truncate each contributing list individually: a value with K larger distinct competitors in its own subfamily has rank>K in the full family. This gives an exact algorithm immediately from §4. It also shows that the full attainable spectrum for fixed A saturates when p>=A (not just the maximum); additional unit padding leaves it unchanged.

**Fixed-size rational ratio atlas.** To match the parametric form of §4, set q=1+floor(A/P)>=2, r=A-(q-1)P in [0,P-1], and E=E_P=q^(P-r)(q+1)^r. For any contributing t, j=P-t, let Q=1+floor(A/j), R=A-(Q-1)j. For fixed q,K the possible Q are bounded by 1+qK because A<qP and P/(P-t)<=K. Multiply each valid ratio for U(A+j,j) from §4 at (Q,j,R) by E_j/E. This multiplier admits only finitely many rational constants, with linear tests in (P,r):

* If Q=q, then R=r+(q-1)t and E_j/E=q^(-qt)(q+1)^((q-1)t).
* If Q=q+1, set d=P-r and z=qt-d=R. Then 1<=d<=qt, and the multiplier is q^(-d)(q+1)^(d-t-z)(q+2)^z. Enumerate the finitely many d values satisfying this linear constraint and 0<=z<j.
* If Q>=q+2, the inequality A>=(q+1)(P-t) and A<=qP-1 forces P<=(q+1)t-1. Hence only finitely many (P,r) occur; enumerate them exactly.

The validity conditions in §4 remain linear after substituting j=P-t and R=A-(Q-1)j on each fixed-Q cell. Include only nonempty signature lists and true realizable ratios. This produces a finite list of constants depending solely on q,K, sorted exactly by rational comparison, with linear feasibility conditions, for the **unrestricted** top K after normalizing by E. When p>A, the normalized q=2,r=0,P=A; the extra original multiplication count no longer appears. When p<=A, P=p and the normalized maximum agrees with the original balanced envelope of §1. This construction retains the fixed-rank compactness of the unit-free theorem even when the original p is much greater than A or a neighboring signature crosses a balanced quotient seam.

### Complete unrestricted second-rank formula

For A=0 or P=1 there is only one value. For P>=2, the second largest distinct output is exactly the second-largest unit-free output at (A+P,P) whenever that second rank exists, and otherwise equals 3*2^(P-2) (the absent unit-free case is exactly q=2,r=0).

Indeed by the top-2 reduction only U(A+P,P) and U(A+P-1,P-1) matter. The latter has maximum <=(3/4)E, by the split improvement above. Every existing unit-free second ratio in §4 is at least 5/6 (use q>=3 in the q>=3 cases and q=2 in the remaining ones). Consequently it beats all values of the smaller signature. When q=2,r=0, E=2^P and the unit-free set at P consists solely of E by §4; the next signature has P-1 blocks on 2P-1 leaves, with one 3 and P-2 twos, giving 3*2^(P-2), including P=2. Thus all p>=A>=2 have the same second ratio 3/4; the smaller signature strictly changes the second rank precisely on the saturated addition-count face where the unit-free second rank was absent. This is a complete formula independent of any search.

**Exact finite controls.** Independent attainable-set dynamic programs permitting and forbidding all unit products through L=22, with route p=a+b for product and p=a+b-1 for sum, tested the full identity (1) at all 253 signatures; all 1,155 top-K checks for K=1..5 and A>=1 matched the truncated union; all 231 applicable second-rank decisions matched, including 121 saturated signatures p>=A and 190 adjacent maximum comparisons. Separately all 156,530 multiplier checks over q=2..12, P=1..75, 0<=r<P and 0<=t<min(P,5) matched exact integer cross-products, including 42,298 single-quotient seam and 5,882 bounded small-signature cases. These are exact general signature checks, not a fixed-exponent search or a calculation of the finite exceptional atlas for unbounded q,K. Root-specific and residue-specific ranks still need separate restrictions: normalization preserves value and hence residue, so (1) can also be filtered by residue, but the K-nearest-signature domination proof is for **unrestricted** ranks only because maximizing values in other signatures need not have the requested residue.

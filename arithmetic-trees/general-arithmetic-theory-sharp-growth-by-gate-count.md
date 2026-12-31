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


## 6. The addition-only projection: no gaps, exact first defect band, and sharp binary shell growth (30 December 2026)

**Overlap audit at `e0d39a12b27bdfa7ed6d597fa4f644604bff142c`.** Checked THEORY.md, arithmetic-trees/index.md, integer-complexity/index.md, this file §§1,4–5, fixed-defect-rank-shells.md, the weighted normal-form README, the canonical ternary digit map and general-tree-state-and-feasibility.md §§9,16–19. The lower bound on the number of additions, the saturated fixed-A spectrum and its rank atlas are established. The present contribution characterizes the addition-coordinate spectrum of **each prescribed value** and the first defect band of the projected cost, with a separate binary finite-cover argument. The weighted normal form starts with positive label cost, so it cannot be cited directly for this zero-leaf-price specialization. No claim about ordinary integer-complexity equality or literature priority.

**Definition.** Let a(n) be the minimum number of binary additions over positive literal-one formulas using + and *; multiplication and each leaf 1 are free, no sharing or subtraction, a(1)=0. This is not the length of an addition chain or the ordinary number-of-ones complexity C(n). Section 1 gives a(n)>=ceil(log_2 n). Multiplying by 1 can be removed without affecting the addition count; in a unit-product-free formula for n>=2, L<=2A follows from L>=2p and A=L-p, so C(n)<=2a(n). These are inequalities only.

**Exact addition-coordinate interval.** The set of realizable addition counts for n is exactly

    {a(n),a(n)+1,...,n-1}.

Proof by induction on n. The upper bound n-1 follows by induction on any positive tree: at a sum combine x-1 and y-1 plus one; at a product x+y-2<=xy-1. For n=1 only zero additions occur. Ignore products by one. For all proper summands or factors the induction hypothesis makes their addition spectra intervals, and adding intervals keeps an interval. Every sum-root spectrum has maximal endpoint n-1, so their union is one interval [s(n),n-1], s(n)=min_(x+y=n)(a(x)+a(y)+1). Every nonunit product root xy=n similarly contributes [a(x)+a(y), x+y-2]. It suffices to show s(xy)<=x+y-1, ensuring all product intervals meet or are adjacent to the common sum-root interval.

For any x>=2 with 2a(x)<=x, use xy=x(y-1)+x, allowing y-1=1; this costs at most 2a(x)+(y-2)+1<=x+y-1 additions and has sum root. We may interchange x,y. The inequality 2a(x)<=x holds for x=2 and every even x (use 2*(x/2) with the second factor a pure sum). It also holds for odd x=2k+1>=9: a(k)<=k-2 for k>=4 using 4 as 2*2 plus remaining ones, whence a(2k+1)<=a(k)+2<=k. Thus only pairs with both factors in {3,5,7} remain. Explicit sum-root expressions for 9,15,21,25,35,49 respectively are 8+1,14+1,20+1,24+1,34+1,48+1, using 8=2^3,14=2*7,20=4*5,24=3*8,34=2*(16+1),48=3*16; their addition costs are at most 4,6,6,6,7,7, within x+y-1 in the six cases. Thus every interval joins and the union starts at a(n). Induction closes. Combining with §5 gives, for every p>=A>=1, the exact saturated fixed-gate spectrum {n>=A+1:a(n)<=A}; the last inequality removes values too small to realize exactly A additions. This is not an interval claim about leaf counts when A is fixed below saturation.

**Complete growth-equality band for the projected cost.** Define binary addition defect delta_+(n)=a(n)-log_2 n. Then

    delta_+(n)<1  iff  n=2^a,
                       or n=2^a(2^b+1) with b>=1,
                       or n=9*2^a,                         (a>=0).

Equivalently these and only these n satisfy a(n)=ceil(log_2 n). Proof. Use any addition-optimal formula, delete unit products and assign every subtree its nonnegative budget defect A(T)-log_2 value(T). At products defects add. At a sum x+y with x<=y, the exact drop-smaller charge is A(x)+1-log_2(1+x/y), added to the defect of the larger subtree. For x>=2 this charge is >=A(x)>=1, impossible in a tree of defect<1 when terminal extraction follows larger children and product branches, since all other charges and terminal defects are nonnegative. When x=y=1, the sum is a zero-defect 2 atom. Otherwise x=1 and y>=2, and the charge is at least log_2(4/3). Hence at most two nontrivial +1 corrections occur because 3 log_2(4/3)>1. Zero corrections give powers of 2. One correction gives 2^a(2^b+1), and two corrections are either parallel, 2^a(2^b+1)(2^c+1), b,c>=1, or nested, 2^a(2^b(2^c+1)+1), b>=0,c>=1. For a parallel pair the defect is <1 exactly when (1+2^(-b))(1+2^(-c))>2, forcing b=c=1; for a nested pair the condition is 1+2^(-c)+2^(-b-c)>2, impossible. Conversely the displayed families have witnessed addition counts a, a+b+1, a+4, respectively, all equal to the growth lower bound. The n=1 case is power zero.

For integer budget B>=4 the closed first binary defect shell {n:a(n)<=B, n>=2^(B-1)} is therefore exactly

    {2^B,2^(B-1),9*2^(B-4)}
       union {2^(B-1)+2^i: 0<=i<B-1}.

There are B+2 distinct values. At modulus 2^h with 0<=h<=B-4, exactly B+2-h of them are in the zero residue, and the only nonzero residues with witnesses are 2^i, 0<=i<h, each with one witness. The exact first-band spectrum refers only to the projected addition cost, not to ordinary integer complexity.

**General fixed-defect cover in the zero-leaf-price model.** Fix D>=0 and q=floor D. Let H_B^+(D)={n:a(n)<=B, B-log_2 n<=D}. There is an effective finite family of positive multilinear polynomial templates with at most q+1 binary exponent variables and cost c+sum exponents covering every such n, using actual minimum addition cost. Consequently |H_B^+(D)|=O_D((1+B)^q), uniformly in B, and the exponent is sharp for integer D=q.

For completeness use the same subtree defect ledger as above on an optimal formula. At any retained sum, its smaller child x has A(x)<=D since the charge is >=A(x), hence x<=2^D by the binary growth bound. Choose epsilon>0 with (q+1)(1-epsilon)>D, and then a fixed large threshold N so that whenever x+y>=N, the charge is >=1-epsilon (use x<=2^D and y>=N/2). Recurse through product children and the large child of sums above N, recording smaller children as corrections with their actual cost; stop at values below N. All contributions are nonnegative, so there are at most q recorded sums. Each remaining terminal has value below N and integer addition cost <=D+log_2 N, making a finite cost-labelled terminal menu, and the positive terminal defects have a positive minimum. Only boundedly many positive-defect terminals are possible. Zero-defect terminals are powers of 2 with witnessed cost equal to their exponent (including value-one leaves at exponent zero); they can be replaced by products of 2 atoms. Flatten each product region into a bounded product of fixed positive-defect terminals, the factor 2^e with cost e, and corrected child regions. The at most q corrections create at most q+1 product regions. Each correction is a positive constant addition plus bounded cost, so the resulting expression is a positive multilinear polynomial in the region variables 2^e. All variables occur in the full monomial and all coefficients are nonnegative. Each fixed template has actual witnessed cost c+sum e (an empty factor is just value-one bookkeeping, realizable with a free literal 1). This handles the free leaf explicitly, rather than importing a positive leaf-price hypothesis. For W=sum e, growth and the template upper value f(1,...,1)*2^W show B-D-log_2 f(1)<=W<=B-c, a bounded interval; counting exponent tuples gives the bound. For integer q, the binary sparse expressions 2^S+sum_(i=1..q)2^e_i for distinct 0<=e_i<S use at most S+q additions (binary Horner) and exceed 2^S. Thus binomial(S,q) distinct outputs occur in H_(S+q)^+(q), showing sharpness. The proof is a binary counterpart of the existing ternary fixed-defect shell method, not a second proof of Altman's theorem for C(n).

**Exact controls.** Independent dynamic programming over all sums and proper factors for n<=10,000 computed a(n). All 10,000 growth-equality decisions matched the explicit family (103 positive instances); all ten full first-band rows B=4..13 matched the exact list. Separately bitset convolution of exact possible addition counts over all sums and factor splits for n<=320 reproduced the complete no-gap interval at every n, independently of the interval proof. These checks concern the projected resource, not fixed-target solving. The general shell bound follows from the finite-cover proof, not from extrapolating these first-band controls.


## 7. Complete second binary addition-defect band (31 December 2026)

**Overlap audit at `6b586ea6a5888b3555f47175fc36fbce5ff7913d`.** Checked THEORY.md, arithmetic-trees/index.md, integer-complexity/index.md, this file §§1,5–6, and general-tree-state-and-feasibility.md on bounded cores. The addition-only projection a(n), its first band delta_+(n)<1 and general fixed-defect finite cover are already established in §6. The following strictly classifies every value of defect **less than two**, with a finite exact enumeration certificate for all small correction skeletons. It refers to the projected number-of-additions cost, not ordinary integer complexity; the ternary defect-two classification for C(n) is a different problem.

**Exact family theorem.** Write b,c>=1 and u,a>=0. The set {n: a(n)-log_2 n<2} consists exactly of all 2^a times a member of the following union (parameters vary independently in each family):

    1,
    2^b+1,
    (2^b+1)(2^c+1),
    2^u(2^b+1)+1,
    9(2^b+1),
    3(3*2^u+1),
    9*2^u+1,
    135.

Members of the first band (precisely the powers of two, binary binomials times powers of two, and 9 times powers of two, by §6) have a(n)=ceil(log_2 n). Every other member of the displayed set has a(n)=ceil(log_2 n)+1. Values outside it have a(n)-log_2 n>=2. These conclusions are exact at all n, not just asymptotically; overlapping families are permitted. The closed band with defect <=2 is a separate endpoint condition not asserted here.

**Reduction to a finite correction catalogue.** In any addition-optimal unit-product-free expression of defect<2, use the same nonnegative drop-smaller charge of §6,

    A(x)+1-log_2(1+x/y), x<=y.

At every retained sum A(x)<2 because the charge is >=A(x). Thus x=1 or 2, by n<=2^A. A sum 1+1 is a zero-defect 2 atom. A nontrivial +1 correction (y>=2) costs at least log_2(4/3), and a +2 correction (y>=2) costs at least 1. Consequently there are at most four +1 corrections, or at most one +2 correction accompanied by at most two +1 corrections. Recurse on both product children and larger summand of each correction. All remaining atoms are 2 (plus the standalone free literal 1). Flatten multiplicative regions: a rooted region tree with q correction edges (q<=4) contains at each region a power 2^e times its child regions with their corresponding +1 or +2 corrections. The exterior root exponent a>=0 is unrestricted; each nonroot exponent has minimum 1 if its region has no correction child, otherwise 0. This ensures the larger summand is >=2; residues or minimum-cost choices elsewhere are not assumed. An edge with added constant z=1 or 2 has addition cost z (one gate plus minimum cost of the constant); the total witnessed addition count is W+c0, where W is the sum of all exponents and c0 is the sum of edge labels. The representation is exhaustive by the charge argument, and conversely every displayed skeleton/exponent choice is an actual positive formula.

**Exact rational truncation.** Ignore the exterior exponent for defect. For each nonroot region set u_i=2^(-e_i), and let U_i be the product of u_j over all regions in that child's subtree including itself. Define recursively Q_i=prod_(children j)(Q_j+z_j U_j), with empty Q_i=1. Normalizing the evaluated integer by 2^W gives exactly Q_root, a multilinear polynomial in these u_i with nonnegative integer coefficients, constant term 1. Hence the strict defect condition is

    Q_root(2^(-e_1),...,2^(-e_q)) > 2^(c0-2).

It is simply a finite rational dyadic comparison. For a partially fixed exponent pattern, let low be the vector of all remaining exponent minima and let lim be the value with the remaining u_i set to zero. If the value at low fails the strict threshold, reject the entire pattern by monotonicity. If lim is at least the threshold and the value at low passes, keep the whole pattern with all its remaining exponents free: equality of lim with the threshold is still strictly improved at every finite assignment by a positive term involving a free coordinate (if there is no such term, low would fail). Otherwise lim is strictly smaller. Increase an integer H>=all exponent minima until evaluating every remaining exponent at H fails the strict threshold. Such H exists by convergence. Every admissible tuple must then have at least one remaining exponent <H. Branch by choosing that variable and fixing it at each integer from its minimum through H-1, recurse, and discard any subpattern contained in another. This procedure terminates (one variable fixed per descent), uses integer comparisons after clearing powers of two, and covers exactly all satisfying tuples. No numerical logarithm equality or tail approximation is used.

**Finite enumeration certificate.** Ordered rooted trees with q=0,1,2,3,4 edges have respectively 1,1,2,5,14 shapes. Mark all edges +1, or one +2 when q<=3, giving exactly 43 ordered edge-labelled skeletons. Apply the preceding truncation, starting H at max(1, exponent minima) and treating each compatible choice of variable in the union. The exact recursion visits 369 partial patterns; all fixed exponents are <=3 (maximum tested H=4), and after containment pruning there are 48 boxes before identifying commutative tree symmetries. The following table is their compressed nonempty content. All unmentioned shapes at the listed edge counts are empty; permutation of product factors is immaterial. In the table one omits the exterior 2^a, and exponents b,d,e are positive unless written u or assigned 0.

| Corrections and shape | All surviving conditions / values |
|---|---|
| zero or one correction | 1, 2^b+1, or 2^b+2, any b>=1 |
| two +1, parallel or chain | (2^b+1)(2^d+1) or 2^u(2^b+1)+1, unrestricted |
| +2 and +1, parallel | (2^b+2)(2^d+1), b=1 with d free, or (b,d)=(2,1) |
| +2 outer after +1 | only b=1,u=0: (2^1+1)+2=5 |
| +1 outer after +2 | only inner exponent b=1, outer u free: 4*2^u+1 |
| three +1, all parallel | at least two exponents equal 1, or a permutation of (1,2,2),(1,2,3) |
| three +1, one factor a chain | (2^b+1)(2^u(2^d+1)+1): (b,u,d)=(1,0,2),(1,1,2),(1,*,1),(*,0,1),(2,1,1),(2,2,1); * free in its own domain |
| three +1, a corrected pair inside outer +1 | 2^u(2^b+1)(2^d+1)+1 only b=d=1 |
| three +1, full chain | 2^u(2^v(2^b+1)+1)+1 only v=0,b=1 |
| one +2 and two +1 | only all parallel with exponents 1,1,1, yielding 36 |
| four +1, all parallel | all four exponents 1, or exactly one exponent 2 and the rest 1, yielding 81,135 |
| four +1, two lone factors beside one chain | both lone exponents 1 and chain inner exponent 1, intermediate exponent 0, yielding 36 |

For a compact independent replay, generate ordered trees recursively by ordered compositions of q into child subtree sizes (a tree with one vertex is a leaf). Number nodes in preorder, assign the permitted edge labels, and run the exact truncation on exponents of nonroot nodes. The counts by (q,c0) of (ordered skeletons, nonempty skeletons, pruned boxes) are (0,0):(1,1,1); (1,1):(1,1,1); (1,2):(1,1,1); (2,2):(2,2,2); (2,3):(4,4,6); (3,3):(5,5,26); (3,4):(15,3,3); (4,4):(14,4,8). This specifies the whole computation using a fixed finite rational recurrence, rather than a target enumeration.

Simplify the table: every +2-containing case yields powers-of-two multiples of first-band values (2^b+2 reduces by a factor 2, and the exceptional products reduce to 9,5 or a binomial after this scaling). The three-parallel row gives 9(2^b+1),75,135; 75 already equals 3(3*2^3+1). The mixed row gives 18,33,3(3*2^u+1),4(2^b+1),35,65; all constants other than the stated family are already binomial/nested-product cases (35=2(2^4+1)+1). The corrected-pair-inside row gives 9*2^u+1; the chain row is a binary binomial. The four-correction constants other than 135 are 81 (already (2^3+1)^2) and 36 (already 4*9). This proves every eligible value belongs to the eight-family union.

Conversely each family has a direct skeleton in the table passing the strict comparison for all its stated parameters; e.g. 9(2^b+1) has normalized charge ratio 2^(-3)*(3/2)^2*(1+2^(-b))>1/4, and 3(3*2^u+1),9*2^u+1 have witnessed cost u+5 and value >8*2^u. The constant 135=3*3*3*5 has cost 9 and 135>2^7. Scaling by an exterior 2^a adds a to the witnessed cost and leaves the defect bound unchanged. The first-band classification of §6 then certifies the exact minimum cost for every member: not first-band and strictly below defect two implies a(n)=ceil(log_2 n)+1.

**Executed controls.** Exact dyadic truncation of the 43 ordered skeletons yielded the table counts above; independently enumerate their exponent assignments and exterior powers up to output 10,000, with 352 in-range inner template instances (before exterior powers). The resulting distinct set equaled the compact eight-family union exactly. Independent addition-cost DP over all sums and proper factors through n=10,000 matched every strict eligibility test 4n>2^a(n): 637 eligible values, of which 534 were not first-band. These are exact generic-input controls of the complete symbolic classification, not a fixed-target complexity search.


## 8. Exact joint addition/leaf-cost profiles below binary defect two (31 December 2026)

**Overlap audit at `7def4101889764ca7d11f250125cfe6314431717`.** Checked THEORY.md, arithmetic-trees/index.md, this file §§1,4–7, general-tree-state-and-feasibility.md §§8,16–20 and the weighted normal-form README. The fixed gate-count maximum and exact rank atlas, the addition-only minimum a(n), and the eight-family defect<2 classification are already established. The following is a strict joint-resource refinement: retain the actual number of leaf ones throughout the defect-two classification instead of projecting away its gate signature. It gives exact conditional minimum leaf cost and all attainable signatures in that defect band; it does not claim that an ordinary complexity minimizer must lie in that band.

**Sharp general savings bound.** For any literal-one formula of value n, with A additions and L leaves, put s=2A-L. Then

    n <= 2^A (3/4)^s,
    A-log_2 n >= s log_2(4/3).                              (1)

The inequality holds even when s<0; in nonunit unit-product-free formulas s>=0 by §1. Rotate to a product of additive blocks as in §1. A block of k>=1 ones contributes k-1 additions and k-2 savings, and satisfies k<=2^(k-1)*(3/4)^(k-2), i.e. k<=2*(3/2)^(k-2). Equality occurs exactly at k=2,3 (k=1 is strict, and for k>=3 the successive ratio k+1 over k is smaller than 3/2). Multiply the block inequalities. Equality in (1) for a nonunit formula requires it to have no unit product (deleting a unit product reduces L and strictly strengthens the bound), and to have no dirty addition because a rotation would be strict on a unit-product-free formula. Thus equality is attained precisely by products of pure additive blocks of sizes 2 and 3, in any association. For every nonnegative s with A>=2s (and a nonempty product), the product of s threes and A-2s twos realizes equality and the exact conditional maximum 2^(A-2s)3^s. This is a sharp linear resource tradeoff consequence of the existing balanced-envelope theorem, not a duplicate maximum proof. Its relevance is that binary projected defect<2 forces s<=4, independently of A, for every unit-free representation.

**Complete table at every exact A below defect two.** Let A be any specified nonnegative integer satisfying A-log_2 n<2; it need not be addition-optimal. For n>=2, all unit-product-free representations are exactly covered, in terms of their (n,A,L) signatures, by the following finite families. The notation in each row is that the actual value is 2^a times the displayed n0, actual additions A=a+A0 and actual leaves L=2A-s; a,u>=0 and b,c>=1. Multiple rows can represent the same value and even the same A; keep all resulting signatures. Ignore the row n0=1,a=0 in this nonunit case.

| Savings s | Base n0 | Addition count A0 |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 2^b+1 | b+1 |
| 2 | 2^b+2 | b+2 |
| 2 | (2^b+1)(2^c+1) | b+c+2 |
| 2 | 2^u(2^b+1)+1 | u+b+2 |
| 3 | 4(2^b+1) | b+4 |
| 3 | 5 | 4 |
| 3 | 4*2^u+1 | u+4 |
| 3 | 9(2^b+1) | b+5 |
| 3 | 3(3*2^u+1) | u+5 |
| 3 | 9*2^u+1 | u+5 |
| 3 | 18 | 6 |
| 3 | 33,35 | 7 |
| 3 | 75,65 | 8 |
| 3 | 135 | 9 |
| 4 | 36 | 7 |
| 4 | 81 | 8 |
| 4 | 135 | 9 |

Proof. Apply §7's correction ledger with the actual addition count A, not minimum a(n); all subtree defects are nonnegative by growth, so the charge count, allowed constants and exact rational skeleton truncation apply unchanged. All smaller operands of retained sums are 1 or 2 (a value-one unit-free subtree is exactly a literal 1, and a value-two unit-free subtree is exactly 1+1). After the extraction, every terminal is a pure 2 atom, and multiplicative regions are products of these atoms and corrected child regions. With W atoms, q1 singleton corrections and q2 two-valued corrections, the formula has exactly

    A=W+q1+2q2,     L=2W+q1+2q2,
    s=2A-L=q1+2q2.

Each unit-free skeleton from §7's table therefore contributes the value and addition count with savings equal to its fixed correction cost. Substitute the surviving exponents into those region expressions, collecting identical (n0,A0,s) rows. In particular do **not** delete rows merely because their values are in a smaller defect band: e.g. the value 36 in the s=4 row has a different signature from a scaled first-band formula for 9. The two-correction weighted rows give 4(2^b+1),18,5,4*2^u+1 at s=3. The three +1 rows supply the remaining s=3 families and constants; the one-2/two-1 row and four-1 rows give exactly 36,81,135 at s=4. Every row is an actual surviving skeleton (with the exterior factors restored), and the count identity proves its leaf cost. Conversely every normalized formula under the defect cutoff yields one of these rows by §7, so no signatures are missed. The n=1 case has A=0 and arbitrary positive L by pure unit multiplications; the unit-free version is the single leaf.

**Exact conditional cost.** For a specified n>=2 and A in the strict band, let S(n,A) be the set of savings s for matching rows in the table, with a determined exterior exponent. If none match, there is no representation with exactly A additions. Otherwise the attainable unit-product-free leaf counts are exactly {2A-s:s in S(n,A)}; the minimum leaf cost with that exact addition count is 2A-max S(n,A). With arbitrary unit products, every integer L at least this minimum is realizable by multiplying by extra literal ones; and every padded formula reduces to a unit-free one at the same A. The joint (L,p) signature follows from p=L-A. This is an exact conditional integer-complexity formula for this high-addition-efficiency band. Example: n=135 and A=9 gives normalized costs 15 and 14 from the s=3 and s=4 rows, so its exact conditional minimum is 14. For n=9,A=4, the first and two-correction binomial cases give L=7 and 6 respectively. No claim that all values of ordinary C(n) arise in one of these conditional A choices; an ordinary optimum can have addition defect outside the band.

**Executed controls.** Independent full literal-one attainable-set DP with and without units, through L=22 at every exact addition signature. For all 252 non-single-leaf (L,A) rows, compare the strictly eligible 4n>2^A output sets with the displayed table; all matched, comprising 530 normalized value/signature entries and 2,484 unrestricted padded entries (including the unit-only cases). Separately all 22,931 normalized value/signature entries (not restricted to defect two) satisfied the sharp integer cross-product n*4^s<=2^A*3^s; 51 equalities matched the product-of-2/3 block bound. These are exact general finite controls of signatures and normalization, not a fixed-target search.


## 9. Sharp joint savings-defect dimension of exact gate shells (31 December 2026)

**Overlap audit at `055dba61cbfc82d24fb1e6e71605ececdc2511a8`.** Checked THEORY.md, both topical indexes, this file §§1,5–8, fixed-defect-rank-shells.md and general-tree-state-and-feasibility.md on finite cores. The sharp universal savings inequality §8, general addition-defect shell exponent §6, and exact second-band joint table are established. The following strictly refines the **all fixed defect bands** shell dimension when the joint gate signature is fixed: the savings resource consumes an exact amount of defect before any free exponent dimensions occur. It proves matching upper and lower exponents, not just an interpolation from the small second-band table.

**Statement.** For an integer savings s>=0 and real fixed D>=0, let B grow through integer addition counts. Define the unit-product-free joint gate shell

    J_B(D,s)={n: some normalized positive literal-one formula has
                 A=B, L=2B-s, B-log_2 n<=D}.

Take n>=2 (the standalone literal 1 is immaterial at large B). Let gamma=log_2(4/3). If D<gamma s, the shell is empty by §8. Otherwise define

    d(D,s)=min(s, floor((D-gamma*s)/(1-gamma))).

Then, for every fixed D,s with D>=gamma s,

    |J_B(D,s)| = Theta_(D,s)((1+B)^d(D,s))

as B grows through all sufficiently large integers. In particular at exactly D=gamma s there is only the sharp 2/3-block maximum for large B; the dimension jumps by one at each threshold gamma*s+j(1-gamma), j=1,...,s, and reaches s at D=s. The bound also controls the number of higher attainables above any eligible value at the same signature; it is not a claim about unrestricted ordinary complexity or fixed output congruence. Note that all formula costs in this statement are actual joint counts, not minimizers of a(n).

**Proof: a two-resource defect ledger.** For every normalized tree T write A(T), L(T), s(T)=2A(T)-L(T), and delta(T)=A(T)-log_2 value(T). At product roots both s and delta add. At a sum x+y, 1<=x<=y, let X be the smaller subtree and record the local savings and defect charges

    h(X)=2A(X)+2-L(X),       tau(X,y)=A(X)+1-log_2(1+x/y).

Then s(T)=s(Y)+h(X) and delta(T)=delta(Y)+tau(X,y). The exact identity follows directly from A(T)=A(X)+A(Y)+1 and L(T)=L(X)+L(Y). A normalized unit subtree is one literal, yielding h=1 and A(X)=0. For x>=2, §1 gives L(X)<=2A(X), so h>=2; in all cases L(X)>=A(X)+1 (at least one more leaf than additions), hence h<=A(X)+1. Since h>=1,

    A(X)+1 >= h >= gamma h+(1-gamma).

Retain large-sum corrections exactly as in §6. Each tau is nonnegative and at least A(X), so all smaller children of a tree of defect<=D have A(X)<=D and value x<=2^D. Choose a constant epsilon>0 sufficiently small, and a threshold N>2 so that at every retained sum of value>=N,

    log_2(1+x/y)<=epsilon,
    tau(X,y)>=gamma h(X)+(1-gamma)-epsilon.

This threshold is uniform because the smaller value is bounded and y>=N/2. Recurse through product children and the larger subtrees of these sums; stop at values below N. Every reached terminal is nonunit: the initial n>=2, product children in normalized trees are nonunit, and larger retained children have y>=N/2>1. Thus its savings is nonnegative and its defect satisfies the sharp inequality delta>=gamma s of §8. Summing the two exact ledgers over q_c retained corrections and all terminals gives

    s=sum_(corrections) h + sum_(terminals) s_T,
    delta >= gamma*s + q_c*(1-gamma-epsilon).

In particular q_c<=s because each h>=1 and all terminal savings are nonnegative. If d(D,s)<s, choose epsilon sufficiently small so that gamma*s+(d(D,s)+1)*(1-gamma-epsilon)>D, which is possible by the definition of the floor, including when D is exactly a threshold. This excludes q_c>=d(D,s)+1. If d(D,s)=s the first bound already suffices. This is the additional dimension-saving mechanism: an unbounded correction uses not only its local savings but at least one full additive gate in the large-argument limit.

**Finite cover and upper counting.** As in §6, the smaller correction values and their actual addition counts are bounded; their normalized formulas have L<=2A or are the literal 1, so only finitely many realized correction choices need be recorded. Terminals have value below N and defect<=D, so their addition counts are bounded, and only boundedly many strictly positive-defect terminals occur by the positive finite minimum defect. Zero-defect terminals are pure powers of 2 with savings zero, witnessed by products of 2 atoms. Replace these with products of 2 atoms, preserving actual A,L. Flatten multiplicative regions and record the fixed correction and positive-defect terminal costs. At most d retained corrections give at most d+1 integer exponent variables for products of 2 atoms. Every valid template produces a positive sparse multilinear polynomial in these powers; its actual addition count equals c+sum e_i for a fixed cost c. Here A=B is exact, so the sum of exponents equals B-c. There are O((1+B)^d) nonnegative assignments; finite template union and duplicate removal can only reduce that upper bound. Keeping the joint savings constraint exactly is legitimate because each tight 2 atom adds one addition and two leaves and hence zero savings. The preceding argument establishes the finite catalogue for every fixed D,s, without using the special enumeration in §7. For numerical implementation choose conservative effective epsilon,N when the relevant fixed threshold comparisons are supplied exactly.

**Matching lower family, uniform at the thresholds.** Put d=d(D,s) and for large B consider formulas

    n = 2^a * 3^(s-d) * prod_(i=1..d)(2^(k_i)+1),
    a = B - 2(s-d) - d - sum_i k_i >=0.

All 3 factors are pure sums of three ones, and all powers of 2 are products of two-one atoms. Each binomial has addition count k_i+1 and leaf count 2k_i+1; the fixed threes have A=2,L=3, and every exterior 2 factor has A=1,L=2. Thus the displayed formula has precisely A=B and L=2B-s. Its defect equals

    gamma*(s-d) + sum_i [1-log_2(1+2^(-k_i))]
    <= gamma*s+d*(1-gamma) <= D.

The inequalities are strict at the first comparison when d>=1, so the exact jump threshold is included, not just a one-sided limit. For d=0 the unique constructed value 2^(B-2s)*3^s attains the sharp savings bound exactly. For d>=1 choose positive ordered superincreasing k_i from intervals of widths proportional to B around suitably small increasing fractions of B, leaving a>=0. There are Theta(B^d) choices. Their values are distinct: v_2(n)=a because the other factors are odd; divide by 2^a and the fixed 3^(s-d), then use the binary support of the product to recover its superincreasing weights by greedy subset-sum reconstruction, just as the ternary sharp families in fixed-defect-rank-shells.md. This proves the matching lower bound on every sufficiently large B.

**Interpretation and limits.** Below the first jump, the number of accessible values stays bounded even while the total gate budget grows. Each succeeding jump adds a full free exponent dimension. The result separates the fixed A-only exponent floor(D) of §6 from the simultaneous leaf/signature count: when s is fixed and D is near gamma*s, the actual number can be much smaller. The lower-family formulas also show the exact floor cannot be improved in general at any fixed threshold. A separate residue may remove further dimensions. Multiplication by unit leaves changes the observed L/s; do not apply the normalized signature formula to an arbitrary padded signature without using the union over normalized counts from §5.

**Executed controls.** Checked 326 possible smaller-child normalized (A,L) profiles through A=25 against the exact integer inequality 2^A*3^(h-1)>=4^(h-1) (equivalent to A+1>=gamma h+(1-gamma)). All matched. Constructed 1,263 distinct exact integer family values in 75 groups with s=0..6, d=0..min(s,4), B=1000,1800,3000; checked their joint resource counts, distinct binary-support construction, and the sharp defect-threshold inequality by integer cross-products against 2^(-d)*(3/4)^(s-d). These controls check the resource charge and matching family, not the full large-B finite catalogue; the theorem establishes the universal exponent. No fixed-target complexity solving.


## 10. Sharp binary digit/savings tradeoff and complete near-carry-free profile (31 December 2026)

**Overlap audit at `066d65161fa36cd5731ec4195f4d269254cf14c3`.** Checked THEORY.md, this file §§6–9, general-weighted-formula-normal-form README, integer-complexity/ternary-digit-sum-defect/README.md and general-tree-state-and-feasibility.md. The sharp ordinary ternary digit-defect coefficient and weighted positive-leaf analogues are known; the projected addition-defect and savings ledgers are existing. The following proves a distinct resource-dependent binary digit theorem, structural classification at the 3/4 digit-saturation threshold, exact feasibility of maximal digit sum in a gate signature, and a sharp *second* defect penalty when all possible binary digit branches must survive. These concern actual literal-one read-once formulas with addition count and savings fixed, not the ordinary ternary defect or a claim of ordinary integer-complexity equality.

**Binary digit/savings inequality.** Let T be a unit-product-free literal-one tree of value n>=2, A additions, L leaves, s=2A-L>=0, and let w_2(n) be its binary digit sum. Then

    w_2(n) <= 2^s.

Moreover equality holds exactly when the formula is a product of powers of two and s binomials 2^(b_i)+1, b_i>=1, where each power of two is a product of literal-two atoms and the b_i have pairwise distinct subset sums. Here and below structural product descriptions permit any association and any product-factor ordering, with no hidden sharing. To prove the inequality, use induction on normalized trees. At product roots s adds and w_2(xy)<=w_2(x)w_2(y), since the expanded sum of binary unit powers loses one unit at every carry. In this inequality equality holds precisely when no two occupied exponent sums coincide. At the atom 1+1, s=0,w_2=1. For a sum 1+y, y>=2, savings is s_y+1 and w_2(1+y)<=1+w_2(y)<=1+2^(s_y)<=2^(s_y+1), with equality only if s_y=0 and no carry. For a sum x+y with x,y>=2, savings is s_x+s_y+2, so

    w_2(x+y)<=2^(s_x)+2^(s_y)<=2^(s_x+s_y+1) < 2^s.

A zero-savings normalized nonunit formula can have no addition other than a 2 atom by the exact savings ledger of §9, hence is a pure product of twos. These observations give the equality description inductively; for a product of binomials its raw binary expansion contains one token at every subset sum, so precisely the no-collision condition prevents any carry. In particular, for the minimum-addition projection a(n), combine the inequality with §8 and an addition-optimal normalized tree to obtain

    a(n)-log_2 n >= gamma * log_2 w_2(n),    gamma=log_2(4/3).

The coefficient gamma is sharp at 3. Equality holds exactly for powers of two and 3 times powers of two (including n=1 separately): simultaneous equality in §8 requires a product of twos and threes, and two or more threes make repeated weight 1 and hence carry loss in the digit bound. No positive-leaf scalar price hypothesis is needed for this proof.

**Near-saturation structural threshold.** Define R(T)=w_2(n)/2^s. If R>3/4, the formula must be a product of powers of two and ordinary binomials as in the equality description, except that subset sums may collide. Their precise carry loss is 2^s-w_2(n); hence the admissible product patterns are exactly those whose ordinary binary normalization uses fewer than 2^(s-2) carries. At R=3/4 there are only two possibilities:

1. A product of s ordinary binomials and an exterior power of two, with exactly 2^(s-2) carries.
2. One nested factor 2^u(2^b+1)+1 with u,b>=1 (savings two), s-2 ordinary binomials and an exterior power of two, **with no carries at all** when multiplying those factors.

The statement is a structural type classification of normalized witnesses, not a uniqueness assertion for n. Proof: at a product root R<=R(X)R(Y), and each normalized nonunit child's ratio is <=1. At a sum with both children nonunit the ratio is <=1/2, so it cannot occur in a witness at or above 3/4 as established by induction. For a +1 correction to a subtree of savings s_y>=1 the ratio satisfies R<= (1+2^s_y)/2^(s_y+1) <=3/4, with equality only when s_y=1, child has full digit weight 2, and adding 1 causes no carry (the child is even). Thus the child is 2^u(2^b+1), with u,b>=1, by the equality classification. Any additional such nested correction above it would have savings at least two and ratio strictly below 3/4; any second in a separate product factor would give ratio <=9/16. At a product involving the single ratio-3/4 factor, all other factors must have ratio one and multiplication must cause no carry. A +1 on a zero-savings power of two gives an ordinary binomial. These inductive cases establish the classification, including propagation of a ratio below 3/4. When s<2 the exact 3/4 equality conditions are void if the required carry count is not integral.

**Exact maximal-digit feasibility at a joint gate signature.** For s>=1, at actual additions A and leaves 2A-s, the maximum bound w_2=2^s is attainable if and only if

    A >= s + 2^s - 1.

Necessity: the equality description gives s positive weights b_i with 2^s distinct subset sums all in [0,sum b_i]; consequently sum b_i>=2^s-1, and the witnessed addition count is A=a+s+sum b_i with a>=0. Sufficiency: take weights 1,2,4,...,2^(s-1) and exterior exponent a=A-s-(2^s-1). At equality of the displayed cost threshold, a=0 and the ordered weights must be exactly these powers of two. Indeed the distinct subset sums then fill every integer from 0 to 2^s-1; the smallest weight must be 1, and after an initial block of powers of two the next weight is the least remaining subset sum, otherwise there is a gap or a collision. The unique value at this minimum joint cost is the Mersenne integer 2^(2^s)-1, by the geometric product identity. When s=0 the normalized nonunit spectrum consists of a single power of two at each positive A, as before.

**Sharp binary defect among all fully digit-saturated formulas.** More strongly, at any fixed s>=1 over all A, the smallest possible addition defect among formulas attaining w_2=2^s is

    D_digitmax(s)=s - 1 - log_2(1-2^(-2^s)),

attained exactly by exterior powers of two times the Mersenne value 2^(2^s)-1 with the power-of-two subset weights. This is a substantial additional penalty beyond the savings-only lower bound gamma*s when s>=2. Proof. Sort the positive weights b_1<...<b_s; all subset sums must be distinct. The defect for a product of binomials is

    s - log_2 prod_i(1+2^(-b_i)).

We maximize the product. If the weights do not equal 1,2,4,..., let j be the first departure from the power-of-two sequence and put B=2^(j-1). The previous subset sums fill [0,B-1], so b_j>=B+1 (a smaller new weight would collide). Any two later individual weights must differ by at least B: otherwise their difference is a previous subset sum, causing a collision. For B>=2 the remaining ordered weight sequence therefore has b_(j+i)>=B+1+iB. Put x=2^(-B)<=1/4. Their product is at most

    prod_(i>=0)(1+2^(-B-1-iB))
      <= 1/[1-x/(2(1-x))] < 1+x.

The inequality prod(1+t_i)<=1/(1-sum t_i) for nonnegative terms of sum<1 follows by comparing elementary symmetric sums with the geometric series. The strict final inequality is equivalent to 3x<1, true for x<=1/4. Hence the entire competitor tail is worse than even the next canonical factor 1+2^(-B), without needing its later canonical factors. If B=1 (first weight is at least 2), then for s>=2 the competitor product is at most (5/4) exp(1/4)<5/3, while the first two canonical factors already give (3/2)(5/4)=15/8; for s=1 the claim is immediate. Thus the unique maximizing weights are powers of two. The identity prod_(i=0..s-1)(1+2^(-2^i))=2(1-2^(-2^s)) gives the stated defect. Every exterior factor changes A and log value equally and does not affect the criterion. This proves sharpness over all fully digit-saturated normalized formulas, not merely a specific number of leaves. It does not claim minimum ordinary complexity of these Mersenne values.

**Executed controls.** Independent full unit-product-free value/signature DP through L=23: all 33,397 value/signature entries satisfied the binary digit bound, 162 attained equality, and 500 met the >=3/4 saturation condition (337 exactly at the threshold). An independently generated binomial-product catalogue plus the single nested three-term factor matched the full high-saturation value sets on all 132 feasible signature rows; the minimum-A threshold for equality also matched. Separately enumerate strictly increasing weights in 1..22 for s=1..5, retaining only distinct-subset-sum sets: 31,171 candidate extensions and 9,301 full admissible sets. Exact rational cross-product comparison gave the unique maximizing sequence of powers of two at every s. These checks validate the algebraic classification and sharpness mechanisms, not a search for a fixed counterexample. General theory only.


## 11. Weighted direct-sum digit extremizers and the exact mixed-radix exponent cost (31 December 2026)

**Overlap audit at `9404ebd1818f3d86e5f4dc9501d982f98caaed8b`.** Checked THEORY.md, arithmetic-trees/index.md, this file §§1,4–5,8–10, weighted normal-form README and structural-divisibility-and-reconstruction.md. The coefficientwise block maximum and binary binomial Mersenne threshold are established. The following is a strict generalization from binary binomial weights to arbitrary block cardinalities and positive exponent prices, with a sharp application to the whole fixed gate-count digit envelope. It is a theorem for a supplied exponent-label menu and no-carry direct-sum structure, not an automatic bound on ordinary literal-one cost when such shifts are unavailable.

**Weighted direct-sum theorem.** Let E_i be finite sets of nonnegative integer exponents of sizes s_i>=1, i=1,...,p. Assume that all P=prod_i s_i mixed sums sum_i e_i, e_i in E_i, are distinct (the multiplication of polynomials with unit coefficients on these exponent sets has no support collision). For given positive real prices lambda_i per exponent in block i, write mu_i=(sum_{e in E_i} e)/s_i and w_i=lambda_i s_i. Sort the block indices in nonincreasing order w_1>=...>=w_p and put P_0=1, P_j=prod_(i<=j) s_i. Then

    min sum_i lambda_i sum_(e in E_i)e
       = (1/2) sum_i w_i (P_i-P_(i-1))
       = (1/2) sum_i lambda_i s_i (s_i-1) P_(i-1).          (1)

The minimum is attained by the mixed-radix sets

    E_i=P_(i-1)*{0,1,...,s_i-1}.

Proof. For any subset J the partial sums are distinct, since any collision could be extended by the same choices in its complement. There are prod_(i in J)s_i of them, all nonnegative integers, so their mean is at least (prod s_i-1)/2. Each individual exponent appears with the same multiplicity, hence their mean is sum_(i in J) mu_i. In particular for each ordered prefix j,

    sum_(i<=j) mu_i >= (P_j-1)/2.

With w_(p+1)=0, weighted summation by parts gives

    sum_i w_i mu_i = sum_j (w_j-w_(j+1)) sum_(i<=j) mu_i
                    >= (1/2) sum_j (w_j-w_(j+1))(P_j-1)
                     = (1/2) sum_j w_j(P_j-P_(j-1)).

The mixed-radix sets make every prefix sumset exactly {0,...,P_j-1}, each element uniquely, giving equality in every constraint. This proves the global optimum, not just optimality among digit sets already known to have contiguous support. Sorting by effective price lambda_i s_i, not merely lambda_i or cardinality alone, is essential when rates differ.

**Exact equality structure.** In a minimizing tuple, for every strict price drop w_j>w_(j+1) (including the last positive weight to zero) the prefix sumset must be precisely [0,P_j-1] in integers, because equality of the nonnegative weighted terms forces equality of the corresponding means. Conversely these prefix equalities suffice. Thus if all effective prices are distinct, each block is forced to be the displayed mixed-radix set: once the previous prefix fills [0,P_(j-1)-1], the intervals translated by the next block must be disjoint and tile [0,P_j-1], forcing those translates to start at multiples of P_(j-1) with no gaps. More generally group tied weights into consecutive classes. At any group boundary the full prefix is contiguous. If the previous prefix has cardinality Q, the combined sumset of the next tied group equals Q*{0,...,S-1}, where S is the product of cardinalities in that group, by exactly the same disjoint-interval tiling argument. As all summands are nonnegative and their combined set contains zero, each individual group set contains zero and consists of multiples of Q. After dividing by Q these group sets form an arbitrary direct-sum decomposition of [0,S-1] with the prescribed cardinalities. This is a necessary and sufficient description of all equality cases, without imposing uniqueness inside a tied group. In all cases the full sumset is [0,P-1].

**Application: exact binary digit-saturation cost at arbitrary balanced gate signatures.** Now allow a supplied alphabet of labels 2^e for integers e>=0, with declared per-leaf scalar price w0+lambda e (lambda>0), fixed nonnegative addition and multiplication fees, and repeated leaves separate. More generally one can attach the same nonnegative vector coefficient to the exponent sum; here we treat its positive scalar rate, and the minimal exponent sum is the simultaneous optimum when the only varying resource is that sum. Fix L>=2 leaves and p=1+#products with L>=2p, so q=floor(L/p)>=2 and r=L-pq, 0<=r<p. Set

    E=q^(p-r)(q+1)^r.

The maximal conceivable binary digit sum at this gate signature is E, and the exact minimum total leaf exponent sum needed to attain it is

    T_min = [ q E + (q+1)^r - q - 1 ]/2.                   (2)

Thus the minimum declared total cost among formulas at this signature with binary digit sum E equals

    w0 L + lambda T_min + a(L-p) + m(p-1).

At this minimum the represented integer is uniquely 2^E-1 (though the expression can have different tied-block factorizations and associations). This is a joint-exponent/gate resource theorem, not an estimate of C(2^E-1) in the ordinary literal-one model. A bounded exponent menu retains the lower bound but may not attain it; the mixed-radix construction gives an explicit sufficient range of available exponents.

Proof. Substitute value one at every labelled leaf in the formula. Its resulting value equals the number of unit-coefficient monomials of the read-once expanded leaf polynomial. Indeed + concatenates disjoint supports and * combines disjoint variable sets, so the raw monomial count satisfies exactly the ones-tree recurrence. Each actual monomial at labels 2^e is a binary unit power; every binary carry reduces their count. Hence actual binary digit sum <=ones-tree value<=E by §1. At equality both inequalities are equalities. The ones tree cannot contain multiplication by a value-one subtree: removing such unit padding would keep A=L-p but reduce p, when p<=A, and §5 proves the normalized maxima strictly increase with p up to A. Thus its value would have been strictly below E. With no unit products, any dirty addition admits a strict value-increasing rotation as in §4, also impossible at the maximum. The tree is therefore a product of additive blocks of sizes q or q+1, exactly r of the latter. No binary carries means the exponent sets of these blocks have all mixed sums distinct. Apply (1) with lambda_i=1; the effective prices are the block sizes, so choose all q+1 blocks before all q blocks. The geometric sum gives

    T_min = (q+1)/2 *((q+1)^r-1) + q/2 *(q+1)^r*(q^(p-r)-1),

which is (2). The explicit mixed radix blocks realize every exponent from zero through E-1 exactly once, so their product has E binary digits equal to one and value 2^E-1. Conversely positivity of all effective weights forces the full sumset to be exactly this interval at any exponent-minimizer. The fixed leaf and gate counts add the displayed constant price. QED.

**Arbitrary radices.** The direct-sum theorem (1) is base-independent when the required condition is distinct monomial exponents (unit coefficients). For B>=2 labels B^e, the same mixed-radix construction gives support [0,E-1] with value (B^E-1)/(B-1), and minimizes exponent cost within the collision-free unit-support subclass at the given gate profile. For B>2, ordinary base-B digit-sum saturation alone is weaker: powers at one position may repeat up to B-1 times without a carry. Thus (2) is an exact digit-sum saturation threshold specifically in binary, and cannot be transferred to B>2 without the distinct-support hypothesis. For p>A (q=1) unit padding in the all-ones tree may be admissible and the necessity of a balanced unit-free shape needs a separate argument; it is not claimed here.

**Executed controls.** Eight direct-sum cardinality and weight menus: sizes (2,2),(2,3),(3,3),(2,2,2),(2,3,2),(3,2,2),(2,2,2,2),(2,3,2) with rates respectively (1,1),(1,1),(1,2),(1,2,3),(1,2,1),(2,3,1),(1,1,1,1),(3,2,1). Enumerate exponent sets containing zero in 0..15 and retain only distinct mixed sums; all 52,447 admissible tuples satisfied the exact weighted lower bound, the minima matched (1) in every menu, and all 35 observed extremizers satisfied the 45 applicable prefix-boundary equality tests. Shifting any block minimum to zero preserves distinctness and lowers its positive weight cost, so restricting this finite fixture is sound for testing the minimum. Separately full independent attainable-value DP on actual labels 2^e with total exponent budget<=14, L<=6, all gate signatures L>=2p: 135 signature/exponent rows and 22,538 values checked. No value exceeded E binary digits or saturated below (2); in all eight feasible minimum-exponent rows every saturated output was exactly 2^E-1. These are finite exact structural tests, not a fixed-target complexity calculation.


## 12. Capacity-constrained radix saturation: exact prefix equality and finite cost states (31 December 2026)

**Existing-idea audit at `4fadc3f567e37c5a5a13fa084413c5af67f394a7`.** Read THEORY.md, arithmetic-trees/index.md and README.md, this file §§1,4–5,10–11, general-tree-state-and-feasibility.md, weighted normal-form README, structural-divisibility-and-reconstruction.md and ternary-digits-growth-shells-and-sparse-factors.md. Section 11 explicitly leaves repeated exponent positions in radices bigger than two untreated. The following strictly extends its prefix-mean method to coefficient capacity, gives a complete equality decision (including tied prices), proves an arithmetic obstruction absent from the binary theorem, and supplies an exact finite state algorithm where the lower bound is not attained. No new intrinsic integer-complexity bound is inferred.

**Capacity model.** Fix integer c>=1. In block i choose a multiset E_i of s_i>=1 nonnegative exponents, represented by the polynomial F_i(X)=sum_(e in E_i) X^e (multiplicities retained). Require every coefficient of F=prod F_i to be <=c. For radix B this is exactly the no-carry condition when c=B-1. All partial products also have coefficient capacity c, since any excessive coefficient would persist after fixing one term of each remaining factor. Prices lambda_i>0 per exponent, effective prices w_i=lambda_i s_i, total cost V=sum_i lambda_i F_i'(1). Sort w_i in nonincreasing order; put P_0=1, P_j=prod_(i<=j)s_i, w_(p+1)=0. For P=cq+r, 0<=r<c, write

    H_c(P;X)=c*(1+X+...+X^(q-1))+r*X^q,
    M_c(P)=[c*q*(q-1)/2+r*q]/P.

For q=0 the geometric sum is empty; for r=0 omit the zero last term. The exact general lower bound is

    V >= L_c = sum_j (w_j-w_(j+1))*M_c(P_j).       (1)

Unlike the distinct-support case, equality need not be possible. Proof: a multiset of P nonnegative integers with each multiplicity <=c has minimum sum when the first q positions each contain c and the next r. Equality is unique as a multiset, by moving any occurrence into an earlier unsaturated position. The mean of the partial convolution equals sum_(i<=j) F_i'(1)/s_i by counting each occurrence. Apply weighted summation by parts as in §11. Every positive weight difference forces the entire prefix polynomial to be H_c(P_j;X), and these equalities suffice. For c=1 this recovers exactly §11.

**Complete equality decision.** Partition the sorted blocks into groups of equal effective weight and let A and B denote the product cardinalities before and after one group (B=A*S). For the first group use H_c(1)=1. Equality is possible if and only if each group can factor the prescribed quotient H_c(B)/H_c(A) as a product of polynomials with nonnegative integral coefficients of evaluations at 1 equal to the individual block sizes. No quotient with negative or nonintegral coefficients can qualify. Necessity follows from the prefix equality and polynomial cancellation; sufficiency follows by multiplying the group factorizations. This is a finite exact decision: each factor degree is at most the quotient degree, each coefficient is between zero and its block size, and constants must be positive because the quotient has positive constant. Singletons have factor 1 in a minimizing tuple. The separate group decisions are independent.

For S>1, a nonnegative integral quotient exists exactly in one of these cases:

* B<=c: quotient S (all exponents zero).
* A<c<B and A divides c: quotient H_(c/A)(S).
* A>=c and c divides A: quotient 1+X^(A/c)+...+X^((S-1)A/c).

Indeed, if A<c and B>c, H_c(A)=A is constant, so the coefficient c of the numerator requires A|c, and that also divides its last remainder. If c|A, the geometric quotient is immediate. In the remaining case A=cq+r with q>=1 and 0<r<c, B>=2A implies floor(B/c)>q. Both packed polynomials have first q coefficients c. Comparing the product with a putative nonnegative integral quotient forces its constant 1, coefficients 1..q-1 equal to zero, and at degree q requires c*d_q+r=c, impossible in integers. This proves the classification (S=1 is trivial).

In particular for strictly descending effective prices this gives a necessary and sufficient arithmetic criterion without any factor search, and the minimizing block multisets are unique whenever the criterion holds. For tied prices, the B<=c and c|A cases always factor with the prescribed sizes (constant blocks or ordinary mixed radix applied after scaling exponents by A/c). Only the crossing group A<c<B, A|c needs the residual-capacity factorization. With distinct prices and sizes (3,3), c=2, L_c is not attained: the first prefix is 2+X, whereas the second packed polynomial is 2+2X+2X^2+2X^3+X^4, incompatible already at coefficient X.

**Incomplete packed-polynomial obstruction, including ties.** If P>c and P=cq+r with 0<r<c, all complex roots of H_c(P) have modulus strictly greater than 1. Multiplication by 1-X gives c-(c-r)X^q-rX^(q+1). For |X|<1 the last two terms have combined modulus <c; for |X|=1 equality requires both powers equal 1, hence X=1, which is not a root of H_c(P). Each nonconstant positive-integral factor therefore has constant coefficient strictly greater than its leading coefficient, by the product of root moduli, hence constant at least two. Constant coefficients multiply to c and product of constant blocks divides gcd(c,r). Thus at most Omega(c) blocks can be nonconstant, counting prime factors of c with multiplicity. In particular if c is prime and c does not divide P, every block except one must have size one: the packed polynomial cannot be factored into two blocks of size >1. This follows because at most one factor can be nonconstant, and nontrivial constant factors would divide gcd(c,r)=1. So for ternary digit saturation (c=2), odd product of at least two nontrivial block sizes precludes equality in (1) even with tied prices. At a crossing group the same obstruction applies with reduced capacity c/A and total size S.

**Exact finite minimum when equality fails.** The mixed-radix distinct-support construction of §11 supplies a feasible upper bound U for V; its capacity is 1<=c. A minimizer has minimum exponent zero in each block (translation downward preserves capacity and strictly lowers positive price). Each exponent of block i is <=floor(U/lambda_i). Enumerate the multisets of s_i exponents in this range containing zero, or equivalently their polynomial coefficient arrays. Start with the state polynomial 1 and cost zero. To advance one block, convolve the state with its polynomial, discard any coefficient >c or cumulative cost >U, and keep only the lowest cost and a witness for each identical resulting polynomial. This deduplication is exact since all future capacity and added costs depend only on the current polynomial, not on its factorization. Every feasible minimizer survives, and the finite terminal minimum gives the true threshold with an explicit witness. Rational prices may be scaled to integers for exact comparisons; for arbitrary supplied real prices this is a finite minimization formula requiring an exact price comparison oracle to implement. No polynomial complexity claim in the full size multiplicative P is made.

**Gate-signature consequence.** As in §11, at L>=2p and balanced sizes q,q+1 the maximum raw monomial count E=q^(p-r)(q+1)^r is also the maximum possible base-B digit sum because every carry loses B-1 and mixed radix attains E. Equality forces the same product of balanced additive blocks. But the exponent multiset factors now need coefficient capacity B-1, not distinctness. Equation (1) with lambda_i=1 is a necessary exponent budget, the group criterion decides whether it is attained, and the finite algorithm supplies the exact minimum otherwise. When equality is attained, the unique output at that minimum is H_(B-1)(E;B) = B^floor(E/(B-1))-1 + (E mod (B-1))*B^floor(E/(B-1)), since the last weight drops to zero. For odd balanced sizes in radix three with at least two blocks this predicted packed digit configuration is impossible at any exponent cost. This is an actual structural obstacle, not just a failure of a greedy mixed-radix construction. Gate and base leaf fees add their fixed values as in §11.

**Executed exact controls.** Tested the quotient classification for c=1..12, A=1..30 and S=2..8: all 2520 packed-polynomial integer-division tests matched. Independently enumerated normalized exponent multisets in 0..8 for capacities 1..4, six block size menus (2,2),(3,2),(3,3),(2,2,2),(3,2,2),(4,2), and unit or descending integer price schedules. Among 44,718 admissible complete tuples all satisfied (1), and all 49 equality tuples had exactly the required final packed polynomial. The (3,3), c=2, equal-price example had lower bound 16/3 and observed exact finite-menu minimum 6, attained by (2+X^3)(1+X+X^2); integer costs imply this is the global minimum. These controls are exact finite examples of a general theorem, not target-specific solver work.

Replay pseudocode (integer arrays; trim trailing zeros):
```text
pack(P,c): [c]*floor(P/c) followed by [P mod c] if nonzero
quotient(A,B):
    R=B; Q=[]
    for j=0..len(B)-len(A):
        t=R[j]/A[0]
        if t is negative or nonintegral: return FAIL
        Q.append(t); R[j:j+len(A)] -= t*A
    return Q if R is identically zero else FAIL
for c=1..12, A=1..30, S=2..8:
    B=A*S
    assert (quotient(pack(A,c),pack(B,c)) != FAIL)
        == (B<=c or (A<c and c%A==0) or (A>=c and A%c==0))
# For each listed size/price fixture, sort by effective weight.
# Enumerate nondecreasing multisets starting at 0 in [0,8].
visit(j,F,V):
    if j==p:
        assert V>=L_c  # evaluate rationally
        if V==L_c: assert F==pack(P_p,c)
        return
    for E in normalized_multisets(s_j,8):
        G=convolve(F,histogram(E))
        if max(G)<=c: visit(j+1,G,V+lambda_j*sum(E))
visit(0,[1],0)
```


## 13. Near-radix-saturation carry budgets: exact relaxed costs and all-subset pruning (31 December 2026)

**Overlap audit at `e054cc3e60d2971cca7f1923d7f98a889ad23c97`.** Checked THEORY.md, arithmetic-trees/index.md, §§4–5 and 10–12 of this gate file, ternary-digits-growth-shells-and-sparse-factors.md, general-tree-state-and-feasibility.md, and the weighted normal-form README's “Exact per-template inversion with carry conservation”. The latter already counts carries exactly for a fixed target and template. The literal-one ternary digit/defect coefficient is a different model. Section 12 solves *zero carries* via capacity and partial-convolution means. This is a strict extension to permitted carries: an exact polynomial numerical-size token-budget relaxation, replicated carry bounds over every subset, and a sharp gate-rank transfer. No fixed target or intrinsic literal-one complexity bound is asserted.

**Token budget.** Fix radix B>=2, c=B-1, P>=1 raw tokens (unit powers of B at nonnegative exponents), and integer 0<=T<=floor((P-1)/c). Define R_B(P,T) as the minimum total raw exponent sum over all multisets of P tokens whose radix carry normalization takes at most T elementary carries. The resulting integer has digit sum at least P-cT. Every carry consumes B tokens at a position e and creates one token at e+1, so the number t of elementary carries is independent of normalization order and equals (P-digit_sum)/c. Let J_c(d)=c*q*(q-1)/2+r*q for d=cq+r, 0<=r<c. Then

    R_B(P,T) >= max(0,J_c(P-cT)-T),       R_B(P,0)=J_c(P).

In fact the final digit moment is at least J_c(P-ct), and the change in exponent sum during a carry at e is 1-ce<=1. Since J_c is nondecreasing and t<=T, the lower bound follows. At T=0 it is attained by the packed coefficient polynomial H_c(P) in §12. For T<=c and P-cT>=2c, the elementary lower bound is exact: start from the packed final digits, split T tokens at exponent 1 into B copies of exponent 0. This retains precisely P tokens, the normalization uses T carries and raw moment decreases by T. For larger T the naive bound can be strictly low: B=2,P=5,T=2 gives lower bound 1, true minimum 2 (raw exponents 0,0,0,1,1 represent 7 with three binary digits). Raw moment <=1 would leave either all five tokens at zero (value 5, two digits) or four at zero and one at one (value 6, two digits), neither feasible.

**Exact relaxation in polynomial numerical P,T.** Let a_e be the raw coefficient at position e, k_e the incoming carry count (k_0=0), q_e=floor((a_e+k_e)/B), and d_e=a_e+k_e-Bq_e. Normalization gives k_(e+1)=q_e and total t=sum q_e. In any minimum there is no interior empty position with a_e=k_e=0 below a higher nonzero raw token: shift the entire higher raw suffix down one position. There is no carry bridging the empty position, no new interaction with lower digits, and the raw exponent sum strictly decreases. Beyond the last raw token, any nonterminal position must have an incoming carry. The number of positions with positive raw count is <=P, while the number with positive incoming carry is <=T (since each such position uses at least one earlier elementary carry). Hence in a minimizer all positions used in normalization lie in 0..P+T-1. A no-carry construction always supplies feasibility.

Use a rolling DP indexed by (p,t,k), meaning used raw tokens, carries paid so far, incoming carry. Cost is the accumulated raw exponent sum; start (0,0,0) at zero. For e=0,...,P+T-1, choose each integer 0<=a<=P-p; set q=floor((a+k)/B); if t+q<=T retain the least cost at (p+a,t+q,q) with candidate cost previous+e*a. The terminal minimum over (P,t,0), t<=T, is exactly R_B(P,T); predecessor links recover a minimizer. Zero padding after normalization is allowed. Exact digit sum P-ct is obtained by selecting the particular t terminal instead of minimizing. There are O(P(T+1)^2) states per layer, O(P) transitions each, and P+T layers, giving O((P+T)P^2(T+1)^2) integer operations and O(P(T+1)^2) rolling memory. This is polynomial in *numerical raw token count*, not its bit length; P may itself be exponential in a formula's leaf count. Unlike a dense enumeration of represented integers, this DP only stores carry/resource states.

**Replicated carries in product blocks.** Use arbitrary exponent-price blocks from §12, with F=prod_i F_i and P=prod_i s_i, raw monomial exponents the mixed sums. For every subset I of blocks, put P_I=prod_(i in I)s_i and t_I=carry count of F_I evaluated at B. Normalizing the partial product before multiplying the other factors gives

    digit_sum_B(F(B)) <= digit_sum_B(F_I(B))*(P/P_I),
    t_full >= t_I*(P/P_I).

Indeed the product of the normalized digit tokens of the partial product and the raw suffix tokens is another representation, with (P_I-c*t_I)*(P/P_I) tokens; subsequent carries can only decrease this. The inequality holds simultaneously for *every* subset, not merely arranged prefixes. Consequently any solution with t_full<=T satisfies

    sum_(i in I) mu_i >= R_B(P_I, floor(T P_I/P))/P_I =: g(I),
    mu_i=F_i'(1)/s_i.

The empty subset has mean zero. These inequalities give a finite linear relaxation minimizing sum_i w_i mu_i over nonnegative means, with one constraint per subset. In particular for prefixes I_j sorted by effective w_i=lambda_i s_i,

    V >= sum_j (w_j-w_(j+1))*g(I_j).                       (2)

This exactly reduces to the §12 capacity lower bound at T=0. The all-subset linear program can be strictly stronger than (2). Example binary, s_1=s_2=2,T=1. Both singleton budgets are zero, forcing each mean >=1/2 and each block exponent sum >=1. The full scalar relaxation has R_2(4,1)=2, mean >=1/2. Equal unit exponent rates yield prefix lower bound 1 but singleton constraints yield 2. The actual minimum is 3: normalized blocks with total cost 2 both have exponents {0,1}, giving value 9 and two carries; {0,1} and {0,2} give no carries and sum 3. If exactly one carry is prescribed the minimum is 4, attained by {0,2} twice. To see the latter minimality, any total cost <=3 with two nonconstant normalized binomial blocks has increments (1,1) or (1,2) in some order; these give two or zero carries. Translation of blocks cannot change carry count and only increases cost. A repeated exponent in either block is ruled out by the zero singleton budget. Thus even the stronger linear relaxation need not be exact for actual product factorizations.

**Exact product-state pruning.** In the finite polynomial-convolution algorithm of §12, replace capacity rejection by rejection when t_I>floor(T P_I/P) at each partial product, evaluating the carry count by sparse token normalization. Keep the same minimum cost per identical polynomial. All feasible full outputs survive, and at the terminal state enforce at most T (or exactly a prescribed t). For the at-most case the distinct-support upper bound U of §11 remains feasible, so enumeration of exponents <=U/lambda_i terminates. For an exact-t problem no such upper bound follows from the zero-carry construction; a supplied feasible witness with finite cost suffices, otherwise this finite algorithm is asserted only for a declared cost cap. Subset lower bounds can additionally be used to reject infeasible resource assignments without claiming that the relaxation ensures factorizability.

**Transfer to the gate-rank atlas.** For an arithmetic tree on supplied labels B^e, let E be the maximum raw all-ones value at a fixed gate signature and E_2 the second-largest distinct raw value (if it exists), computed in §§4–5. For actual digit sum d, its unknown raw count R must satisfy R>=d and R≡d mod c. If d>E_2 (or only one raw count exists), necessarily R=E. With L>=2p the maximizing raw tree is then the same balanced product of blocks of sizes q,q+1 from §11, even when there are carries. Thus its weighted exponent sum is subject to (2) and the all-subset constraints with exact total t=(E-d)/c; the cost-capped product algorithm gives an exact decision in this high-digit band. For lower d, other raw counts and tree shapes can occur; the raw rank atlas may prune candidates but the balanced-block inference no longer follows. This is the intended cross-lane implication from gate rank and carry conservation to declared exponent price, without claiming a bound on the standard literal-one cost of arbitrary n.

**Executed controls.** Independent brute enumeration of all sorted P-token exponent multisets in 0..P+floor((P-1)/c)-1 for B=2..5, P=1..7 evaluated actual integers and digit sums, then obtained the exact minima for every permitted T. All 66 DP minimum comparisons matched across 85,999 enumerated multisets; 6 minima strictly exceeded the elementary bound. Separately 6,225 exact subset checks on normalized exponent multisets in 0..4, B=2..4 and sizes (2,2),(2,3),(3,2),(2,2,2),(3,3) verified both carry replication and the subset cost bound. The following replay (integer costs; missing states +infinity) reproduces the DP independently of represented integer evaluation.

```text
R(B,P,T):
    D={(0,0,0):0}
    for e=0..P+T-1:
        N={}
        for (p,t,k),v in D:
            for a=0..P-p:
                q=(a+k)//B
                if t+q<=T:
                    N[p+a,t+q,q]=min(N.get(p+a,t+q,q,infinity),v+e*a)
        D=N
    return min(D.get(P,t,0,infinity) for t=0..T)
for B=2..5, P=1..7:
    C=(P-1)//(B-1)
    m=[infinity]*(C+1)
    for E in combinations_with_replacement(0..P+C-1,P):
        n=sum(B**e for e in E)
        t=(P-digit_sum_B(n))//(B-1)
        for T=t..C: m[T]=min(m[T],sum(E))
    for T=0..C: assert m[T]==R(B,P,T)
```


## 14. Logarithmic carry profile and exact large-digit-margin exponent cost (31 December 2026)

**Overlap audit at `0821c44591b701fef65fda9d75ad73e1264a5f80`.** Read THEORY.md, arithmetic-trees/index.md, gate §§10–13, fixed-defect-rank-shells.md, ternary-digits-growth-shells-and-sparse-factors.md, weighted normal-form README (carry-conservation inversion and sharp digit-defect coefficient). The existing §13 solves the general relaxed raw-token problem by a DP polynomial in the *numerical* number of tokens. The following is a strict improvement in the large residual-digit regime: unique optimal carry profile obtained by logarithmically shrinking integer inversion, sharp exact exponent cost, and a polynomial-bit-size evaluation rather than numerical-size DP. It applies to §13's subset lower bounds, not intrinsically to arbitrary literal-one integer complexity.

Use radix B>=2, c=B-1, raw P tokens, total t carries and final digit count d=P-ct>0. Let a_e,d_e,q_e be respectively raw coefficients, final digits (0<=d_e<=c) and elementary carry counts at position e, with incoming q_(e-1), q_(-1)=0. Thus

    a_e=d_e+B q_e-q_(e-1),   sum q_e=t,   sum d_e=d.
    sum e*a_e = sum e*d_e + c sum e*q_e - t.                (1)

Nonnegative raw coefficients necessarily imply q_e>=floor(q_(e-1)/B) for each e>=1, since d_e<=B-1. Conversely a finitely supported nonnegative integral q satisfying this condition can be realized with full digits c wherever needed. First minimize the carry moment A_B(t)=min sum e*q_e over all such carry sequences of total t, ignoring the residual-digit-count constraint. Define

    L_B(q)=sum_(j>=0) floor(q/B^j)=(Bq-s_B(q))/c,
    Q_B(t)=max {q>=0 : L_B(q)<=t},
    r_B(t)=t-Q_B(t).

For a given initial q, L_B(q) is the smallest possible total including its forced decaying tail. Thus Q_B(t) is the maximum feasible first entry (any extra total can be appended in ones, each compatible with the floor constraint). The exact unique minimizing sequence, apart from trailing zeros, is obtained by

    t_0=t; q_i=Q_B(t_i), t_(i+1)=r_B(t_i), until t_i=0.
    A_B(t)=t_1+t_2+... ;  A_B(0)=0.                         (2)

**Proof of greedy optimality and uniqueness.** A_B(t) is nondecreasing: take any minimizer for t+1 and decrement its first positive entry, which cannot violate its preceding lower bound (all earlier entries zero) and only weakens the following bound. This gives a feasible profile for t with no greater cost. If the first entry of a profile is q, its tail of total r=t-q has cost at least r+A_B(r), by ignoring the initial lower bound imposed on the tail and accounting for the shift of positions. The function r+A_B(r) is strictly increasing in integral r. Since q<=Q_B(t), this is uniquely minimized in q by Q_B(t). For this choice the tail budget r contains the minimal forced tail starting at floor(q/B), that is L_B(floor(q/B))<=r. By induction Q_B(r)>=floor(q/B), so the greedy optimal tail is compatible with the chosen first entry. This attains the lower bound and proves uniqueness inductively. At t=0 the only profile is zero. Formula (2) follows by telescoping the tails.

**Logarithmically shrinking exact recurrence.** For t>0 put q=Q_B(t), delta=t-L_B(q). Then 0<=delta<=nu_B(q+1), where nu_B(n) is the largest integer v with B^v|n (no primality assumption). This is because L_B(q+1)-L_B(q)=1+nu_B(q+1). The number q has at least nu_B(q+1) final digits equal to B-1, so s_B(q)>=c*delta. Consequently

    t-B r_B(t)=s_B(q)-c*delta>=0.

In particular r_B(t)<=floor(t/B), so at most m+1 positive carry positions occur for m=floor(log_B t). Define the nonnegative integer saving K_B(t)=t-c A_B(t). Equations (2) give the exact recurrence

    K_B(0)=0,
    K_B(t)=t-B r_B(t)+K_B(r_B(t))
          =s_B(Q_B(t))-c*(t-L_B(Q_B(t)))+K_B(r_B(t)).        (3)

Every term is nonnegative. Since each q_i<=t_i<=t/B^i, it has at most m-i+1 base-B digits, and therefore

    0<=K_B(t)<=c*(m+1)*(m+2)/2.

This logarithmic-square bound need not be sharp for every t; equation (3) is exact. Inversion of L_B uses monotone integer binary search on 0..t, evaluating L_B by digit divisions. Together with the geometric shrink this uses polynomially many bit operations in log(t+1)+log B (for fixed B, O(log^3(t+1)) elementary integer arithmetic steps). It avoids the full numerical-state DP.

**Exact large-margin theorem.** Write J_c(d)=c*q*(q-1)/2+r*q for d=cq+r. For prescribed exact t, (1) implies

    raw moment >= J_c(d)-K_B(t).                            (4)

For t>0 this is attained whenever d>=c*(2+floor(log_B t)); t=0 always attains it. Indeed take the unique packed final digits H_c(d) from §12 and the greedy profile in (2). If h is the number of positive carry positions, h<=floor(log_B t)+1, so the packed digits are c at every position 0..h. For e<=h, set a_e=d_e+Bq_e-q_(e-1); by the floor inequality this is nonnegative. For e>h no carries are active and a_e=d_e. These raw coefficients produce exactly the stipulated profile and digit representation: using incoming q_(e-1) gives d_e+Bq_e, so its quotient and remainder are exactly q_e,d_e. Their total is d+ct=P; their moment attains (4). Both packed final digits and the carry profile are uniquely forced at equality, so the raw multiset is unique. The sufficient margin can also be checked directly from the profile, requiring d_e>=max(0,q_(e-1)-Bq_e) only at its occupied positions.

For an **at-most T** carry budget, assume T>0 and P-cT>=c*(2+floor(log_B T)). Then

    R_B(P,T)=J_c(P-cT)-K_B(T),                              (5)

with a unique minimizing raw multiset and exactly T carries. To prove the latter, every t<=T lies in the sufficient margin of its own fixed-t theorem. Appending one carry at the first free position of the minimizing profile for t-1 is feasible (the trailing incoming constraint is already zero, and floor(1/B)=0). Hence A_B(t)-A_B(t-1)<=h(t-1)<=1+floor(log_B T), with h(0)=0. The change in correction c A_B(t)-t is at most c*h(t-1)-1. But increasing t by one decreases J_c(P-ct) by exactly P-ct, because J_c(d+c)-J_c(d)=d. This exceeds the possible correction increase under the stipulated margin. So the fixed-t optimum strictly decreases up to T. At T=0 use J_c(P).

**Scope and applications.** For fixed radix in the large-margin regime, the exact relaxed moment is quadratic in the residual digit mass, down to an explicitly bounded O(log^2(T+1)) carry saving. It is possible to evaluate (5) directly for enormous *symbolic token cardinalities*, without expanding the represented integers, via the bit-size formula for J and greedy recurrence. For each subset I in §13, insert its own P_I and replicated budget floor(T P_I/P), and use (5) only if its corresponding margin holds, otherwise the exact DP or a valid lower bound. This improves the numerical-size computation of the means g(I) and gives the unique sharp unconstrained multiset; it does not imply that such multisets factor into the requested arithmetic blocks. The margin cannot simply be removed: binary P=4,T=2 gives d=2, formula (5) predicts zero, but true at-most minimum is one by §13. The unique packed-plus-greedy construction fails because digit capacity is unavailable where the incoming carry requires it.

**Executed exact controls.** Compared the greedy recursion to the independent dynamic optimization min_(q>=lower) [t-q+F(t-q,floor(q/B))] for B=2..8, t=0..150: all 1,057 matched. For B=2..16 and t=1,138,...<=99999, all 10,950 checks matched the shrink, nonnegative saving, total carry and logarithmic-square bound. Independently compared (5) to the §13 raw-token DP at B=2..5, T=1..12, residual d equal to the sufficient threshold, threshold+1 and threshold+3: all 144 exact minima matched. Below-margin controls found 60 differences from the unqualified formula, retained as scope checks.

```text
greedy(B,t):
    A=0; K=0; profile=[]
    while t>0:
        q=binary_search_max(0,t, lambda q: sum_floor_powers(q,B)<=t)
        r=t-q
        profile.append(q)
        A+=r; K+=t-B*r; t=r
    return A,K,profile
F(t,lo):
    if t==0: return 0 if lo==0 else infinity
    return min(t-q+F(t-q,q//B) for q=max(1,lo)..t)
# Memoize F. Compare F(t,0) to A; use §13's independent raw-token
# DP for the large-margin comparisons, not a second copy of (5).
```


## 15. Weighted-digit law for optimal carry savings: sharp maximum and Gaussian scale (31 December 2026)

**Existing-idea and primary-literature audit at `bdcc89f464dad4de94bbe851b5e53ef2f937634f`.** Read THEORY.md, arithmetic-trees/index.md, gate §§12–14, fixed-defect-rank-shells.md, ternary-digits-growth-shells-and-sparse-factors.md, and weighted normal-form README. The previous section gives unique greedy carry optimization and a logarithmic-square *upper* bound for K_B(t). It does not identify the sharp scale or distribution. Literature comparison:

| Source | Established result | Relation to present theorem |
|---|---|---|
| [Beyerstedt, Moll and Sun, The p-adic Valuation of the ASM Numbers, JIS 14 (2011), §1](https://cs.uwaterloo.ca/journals/JIS/VOL14/Moll/moll2.pdf) | Classical Legendre floor sum and digit identity for factorial valuation, and periodic valuation increments | For prime B, our L_B(q)=q+v_B(q!) is exactly that floor sum with the j=0 term. For composite radix the same floor identity is valid but is not a prime-valuation claim. |
| [Drmota and Gajdosik, The distribution of the sum-of-digits function, JTNB 10 (1998), 17–32](https://www.numdam.org/item/JTNB_1998__10_1_17_0/) | Generating-function central and local limit laws for digit sums in recurrence numeration systems | Relevant method, not the same statistic: the present integer is the inverse-floor-indexed, position-weighted saving from declared arithmetic-token optimization. The explicit plateau law and coupling below are independent deductions from §14. No priority claim about all weighted digital statistics. |

### Closed law over the inverse-floor plateaus

Write c=B-1, L=L_B, K=K_B as in §14. For any t>=0 take q=Q_B(t), v=nu_B(q+1), delta=t-L(q) in [0,v]. If q=sum d_j B^j, define W_B(q)=sum_(j>=0)(j+1)d_j. Then

    K_B(L_B(q)+delta)
      = W_B(q)+delta-c*delta*(2v+1-delta)/2.               (1)

This evaluates K with only one monotone inversion of L, without repeated greedy inversion. In particular at delta=0, K_B(L_B(q))=W_B(q). Although L is a classical factorial-related floor sum, its inverse plateau statistic here is the optimal exponent-cost saving, not the factorial valuation.

Proof. L(q)=q+L(floor(q/B)). With delta=0 the greedy recursion gives q_i=floor(q/B^i) and zero residual throughout; summing digit-sum increments from §14 gives W_B(q). For delta>0, q has v trailing maximal digits. As long as the shifted q_i=floor(q/B^i) has at least delta+1 trailing maximal digits, the next residual budget is L(q_(i+1))+delta and its inverse is exactly q_(i+1). At i=v-delta its trailing run has length delta, and the next residual is L(q_(i+1))+delta=L(q_(i+1)+1), by the increment formula for L. Thus after k=v-delta+1 steps the residual is reset to zero and the inverse index is floor(q/B^k)+1. The first k terms of the carry-saving recurrence contribute sum_(i<k)s_B(floor(q/B^i))-c*delta*k. The remaining term is W_B(floor(q/B^k)+1), compared with the delta=0 baseline W_B(floor(q/B^k)). Incrementing this shifted q removes delta-1 trailing maximal digits and raises digit delta (one-based position) by one, a weighted change of delta-c*delta*(delta-1)/2. Substitution gives (1). This includes q=0 and t=0 by delta=0.

Since delta<=v, the correction in (1) is nonpositive (and zero at delta=0). Hence K(t)<=W_B(q). On the complete inverse block

    0<=t<L_B(B^m)=(B^(m+1)-1)/c,

the inverse indices run through 0<=q<B^m. As a result the exact maximum is

    max K_B(t)=c*m*(m+1)/2,

attained at t=L_B(B^m-1), delta=0. This gives the sharp leading constant c/2 on the logarithmic-square scale as t grows through complete blocks. The upper bound in §14 has the right order and leading constant, not merely a proof artifact.

### Exact generating polynomial

The complete-block generating polynomial G_m(z)=sum_(0<=t<L_B(B^m)) z^K_B(t) follows directly from (1). For each v=0,...,m-1, q has v trailing maximal digits, digit v+1 in 0,...,c-1, and its remaining digits arbitrary in 0,...,c. Thus its contribution is

    [sum_(delta=0)^v z^(c*v*(v+1)/2 +delta-c*delta*(2v+1-delta)/2)]
      * [sum_(a=0)^(c-1) z^((v+1)*a)]
      * prod_(j=v+2)^m [sum_(a=0)^c z^(j*a)].

Add the all-maximal index q=B^m-1 contribution

    sum_(delta=0)^m z^(c*m*(m+1)/2 +delta-c*delta*(2m+1-delta)/2).

These are nonnegative integer exponents, as is clear from the saving identity. The resulting coefficient of z^a counts precisely the number of carry budgets with saving a; G_m(1)=L_B(B^m). This is a compact exact distribution by polynomial multiplication, independent of the size of the represented arithmetic integers. With fixed radix its degree is O(m^2).

### Typical saving and normal law

Sample t uniformly in the complete inverse block. The pair (q,delta) ranges bijectively over 0<=q<B^m, 0<=delta<=nu_B(q+1). Equivalently choose delta=k with probability B^(m-k)/L_B(B^m), k=0,...,m; then sample q uniformly among the B^(m-k) indices whose first k digits are maximal. This gives a direct coupling to an independent uniform m-digit integer U: draw delta independently of U and overwrite the first delta least significant digits with c. Conditional on delta=k the additional maximal run v-k has tail at most B^(-ell) at length ell. Both delta and v-delta have uniformly bounded moments of every fixed order.

Consequently the difference K_B(t)-W_B(U), by (1), is bounded in absolute value by O_B((1+delta+v)^2): overwriting k digits changes W by at most c*k*(k+1)/2 and the plateau correction is quadratic in the trailing run. In particular this difference has uniformly bounded first and second moments, and is O_P(1). For U the digits D_j are iid uniform on 0,...,c and W_B(U)=sum_(j=1)^m j D_j, so

    E K_B(t)=c*m*(m+1)/4 + O_B(1),
    Var K_B(t)=[(B^2-1)/12]*m*(m+1)*(2m+1)/6 + O_B(m^(3/2)).

The variance error follows by Cauchy-Schwarz applied to the coupling difference. The leading variance is order m^3. For the independent weighted digit sum, the sum of centered absolute third moments is O_B(m^4), while variance to power 3/2 has order m^(9/2). Hence Lyapunov's central limit criterion applies. The bounded-moment coupling difference vanishes on this scale, giving

    (K_B(t)-c*m*(m+1)/4) /
        sqrt((B^2-1)*m*(m+1)*(2m+1)/72)  =>  N(0,1).

Thus typical savings are asymptotically one half of the sharp maximum, with m^(3/2) fluctuations. This proof concerns the supplied uniform carry-budget distribution, not a probabilistic claim about optimal arbitrary arithmetic expressions or about intrinsic integer complexity. In the large-digit-margin regime of §14 these savings are literally the difference between the packed final-digit exponent moment and the exact relaxed raw-token minimum; outside that margin one must use the prior DP or valid inequalities. No unproved local limit result is transferred from the literature.

**Exact controls.** Compared (1) to the original recursive saving law for B=2..8, q=0..5999, and every allowed plateau delta: all 57,534 exact comparisons matched. Independently enumerated all t in complete blocks B=2..6,m=1..6, confirming 30 exact maxima and all 870 generating-polynomial coefficient comparisons. Replay the recurrence K(t)=t-B*(t-Q_B(t))+K(t-Q_B(t)) with Q from integer binary search; generate the histogram by integer increments, and convolve the displayed digit factors for the independent generating polynomial. The limiting law is proved above, not inferred from the finite histograms.


## 16. Universal carry-profile majorization and nonlinear position prices (31 December 2026)

**Overlap audit at `82a5b1ea503a58960c814ed8087823c831a3e60e`.** Read THEORY.md, arithmetic-trees/index.md, gate §§11–15, weighted normal-form README, state/feasibility §§6–9,24–27 and structural-divisibility/reconstruction map. Section 14's greedy profile minimizes the *linear* index moment in a constant radix; §15 identifies its saving. Section 11 handles linear leaf exponent prices and §13 subset carry costs. The following strictly generalizes the abstract carry optimization to position-dependent radices and *all* monotone position weights, then obtains sharp nonlinear cost results in a common radix and a multiplicative moment transfer to actual supplied exponent-labelled blocks. It does not assert that an arbitrary nonlinear price can be pushed through the mean-addition argument of §11.

### Universal prefix dominance for variable radix profiles

Let B_e>=2 be a supplied integer radix at each position e>=0. Consider finitely supported nonnegative integral profiles q_e subject to sum q_e=t and

    q_(e+1) >= floor(q_e/B_(e+1)).

An initial lower requirement q_0>=l is permitted if feasible. Set

    L_e(q)=q+floor(q/B_(e+1))+floor(q/(B_(e+1)B_(e+2)))+...,
    Q_e(t)=max{q>=0:L_e(q)<=t}.

L_e(q) is exactly the minimum total profile mass from position e onward when its first entry is q, by repeated floors; any larger total can be accommodated by appending ones. The greedy profile g_e is Q_e(t_e), t_(e+1)=t_e-g_e starting at t_0=t. The recursion terminates and respects all lower bounds: L_(e+1)(floor(g_e/B_(e+1)))<=t_(e+1), hence the next greedy entry is at least that required lower. Since B_i>=2, L_e(q)<=2q-1 for q>0 (sum of binary floors), so g_e>=ceil(t_e/2) and t_(e+1)<=floor(t_e/2).

**Dominance.** This one profile minimizes sum w_e q_e for *every* nondecreasing real weight sequence w_0<=w_1<=...; if weights strictly increase it is unique (up to trailing zero). Equivalently for every feasible profile q,

    sum_(i<=j) q_i <= sum_(i<=j) g_i        for every j.       (1)

For ties, a profile minimizes exactly when its prefix sum equals the greedy sum at every strict price jump w_j<w_(j+1).

Proof. At any starting position e subtract w_e from every weight; this changes the objective by the same fixed w_e*t. Let the residual minimum with no incoming lower bound be F_e(t). All adjusted weights are nonnegative. F_e(t) is nondecreasing in t: from a feasible profile of positive total decrement its first positive entry; its preceding lower bound remains zero and the following requirement only weakens. This cannot raise adjusted cost. The decrement argument proves monotonicity of the infimum even before the existence of a minimizer has been established; the greedy construction below establishes attainment. For first entry q, residual t'=t-q, the unconstrained suffix lower bound is (w_(e+1)-w_e)*t'+F_(e+1)(t'), a nondecreasing function of t'. It is minimized by q=Q_e(t); when the weight jump is strict this choice is forced. Induction on total t now proves the greedy suffix attains the infimum, and satisfies the incoming lower bound as above. A leading zero with t>0 cannot defeat the conclusion: for any feasible profile beginning with zeros, apply the same suffix lower bound, F_(e+1)(t) >= F_(e+1)(t') by monotonicity, and compare to the greedy suffix at smaller positive-decremented t'. The induction only needs that attaining suffix at smaller t'. This proves simultaneous minimization; use step weights 0 up to j and 1 thereafter to obtain (1). Summation by parts with equal totals then expresses every objective difference as sum_j(w_(j+1)-w_j)*(greedy prefix minus actual prefix), giving the equality classification.

This is an abstract relaxation of mixed-radix normalization. If digits at e are capped by B_e-1, outgoing carry q_e satisfies a_e=d_e+B_e q_e-q_(e-1), so the inequality above is necessary. Mixed-radix token conservation is sum a_e-sum d_e=sum (B_e-1)q_e, not a constant times t; thus physical feasibility at fixed input/output mass requires that additional constraint. The majorization theorem does not silently replace it.

### Exact nonlinear common-radix price threshold

Return to common radix B and c=B-1. Give each raw token at exponent e a supplied nonnegative strictly increasing position price phi(e), and put

    w_e = B phi(e)-phi(e+1),
    J_phi(d) = c sum_(e=0)^(q-1) phi(e) + r phi(q),
                 d=cq+r, 0<=r<c.

The minimum packed final-digit price is J_phi(d). Suppose w_e is nondecreasing, equivalently

    phi(e+2)-phi(e+1) <= B*(phi(e+1)-phi(e)).

This includes linear prices and exponential prices phi(e)=A^e with 1<A<=B, and many nonlinear prices. Given exactly t carries and final digit mass d=P-ct, the raw cost identity is

    sum a_e phi(e) = sum d_e phi(e) + sum q_e w_e.

(The positions e of the incoming carry term shift by one.) The universal profile therefore gives the sharp lower bound J_phi(d)+sum g_e w_e where g is the constant-radix greedy profile. Under the same margin d>=c*(2+floor(log_B t)) of §14 for t>0, the packed digits plus greedy profile can be realized as nonnegative raw coefficients. At t=0 no margin is needed. Thus in this regime the bound is exact for any such phi, simultaneously across all these declared prices; for strict w_j<w_(j+1) the unique minimizer is the very same raw multiset as in §14, regardless of which price is chosen. If weights have ties, equality requires packed final digits and a feasible profile whose prefix sums agree at every strict jump; no claim is made that the other abstract tied profiles always satisfy the particular mass constraints.

For an at-most T budget use the analogous margin P-cT>=c*(2+floor(log_B T)). The optimum has exactly T carries. Indeed compare consecutive fixed-t costs. Append one carry at the first free position h of the preceding greedy profile, which is abstractly feasible and shows the carry objective increment is <=w_h. Under the margin h<=1+floor(log_B T) and the new packed digit mass d is >=c*(h+1), so the c removed digits are all at positions >=h+1. This decreases packed price by at least c*phi(h+1). Strict increase of phi gives c*phi(h+1)>B*phi(h)-phi(h+1)=w_h. Therefore total optimal price decreases strictly at every t up to T. The exact expression (using all T) has O(log T) nonzero carry terms plus the packed digit sum. Actual evaluation complexity additionally depends on the supplied price representation and output magnitude; there is no bit-size complexity assertion for an arbitrary real price oracle.

**Essential price condition.** Mere convexity of the leaf price is insufficient. At B=2, phi(e)=e^2 gives w_0=-1,w_1=-2. With exactly one carry and d>=3 packed final digits, reverse-splitting the token at exponent 2 instead of exponent 1 decreases price by two instead of one. Thus the linear-price greedy profile is strictly suboptimal in this declared nonlinear cost model despite a sufficiently large digit margin. This is a concrete failure of a universal optimizer claim without the monotone-carry-price hypothesis.

### Transfer to product-block exponential leaf prices

For any fixed real 1<A<B and block multisets of §12, write S_i(A)=sum_(e in E_i) A^e. For each subset I, raw monomial moment is exactly prod_(i in I) S_i(A), by distributivity, and its carry budget is at most T_I=floor(T P_I/P), by §13. Let R_{B,A}(P_I,T_I) denote the minimum raw phi=A^e price of P_I tokens with at most T_I carries. The just-proved formula supplies its exact value in the margin regime, and its then-valid lower bounds outside that regime can instead be obtained by minimizing the fixed-t lower inequalities or by the finite DP with transition price a*phi(e) from §13. For all subsets we have

    prod_(i in I) S_i(A) >= R_{B,A}(P_I,T_I).

In particular for declared block prices lambda_i S_i(A), lambda_i>0, the minimum of sum lambda_i exp(x_i) over x_i>=log(s_i) and sum_(i in I)x_i>=log R_{B,A}(P_I,T_I) is a convex lower relaxation of total leaf price. The all-block constraint alone gives p*(prod lambda_i * R_{B,A}(P,T))^(1/p) by AM-GM. Unlike the linear price mean proof, this exponential transfer is exact at the moment-factorization step; the relaxation in real x need not be a realizable block factorization. For A=B it reduces to a value constraint; A>B violates the monotone-carry-price condition and the greedy formula is no longer justified. A supplied gate fee can be added at fixed signature. No automatic assertion about ordinary literal-one complexity follows.

**Exact controls.** For period menus (2),(3),(2,3),(3,2),(2,5,3),(4,2,5), t=1..25, compared greedy weighted cost to an independent memoized recurrence selecting q_e>=max(1,lower) (zero gaps can be omitted in constant radix but for variable radix the tested recurrence is restricted to positive entries until termination; the general proof above covers zeros). For weights e,e^2,2^e,floor(e/2), all 600 cost comparisons and 406 adjacent lower-requirement checks matched. Separately 360 layered finite-horizon profile comparisons (same menus, t=1..15, positions through t+2) permitting arbitrary intermediate zeros all matched, supporting the zero-gap case. In the common-radix raw-token DP, B=2..4,T=1..5, d at the margin threshold, +1,+2, tested phi=e+2 and, for B>=3, phi=2^e and e^2, using exact integer arithmetic. All 105 minima matched the nonlinear formula. Replay the abstract recurrence via enumerating positive q from max(1,lower) to t, charge w_e*q, recurse with residual t-q and lower floor(q/B_(e+1)); base t=0 feasible iff lower=0. The raw-token recurrence independently charges a*phi(e) on each transition as in §13. The boxed monotone-carry-price theorem includes arbitrary zeros and weights by its general dominance proof, not by induction on only the tested menus.


## 17. Exact prescribed-digit carry optimization, including sparse long gaps (31 December 2026)

**Overlap audit at `6288a30a94322ef4073d3a47fa7fdcdb2001587f`.** Checked THEORY.md, arithmetic-trees/index.md, gate §§12–16, state/feasibility §§24–27, structural divisibility/reconstruction, weighted normal-form README's sparse-token carry conservation and per-template inversion. Section 13 optimizes unconstrained final digit mass by numerical token-count DP; §§14–16 give sharp large-margin formulas and unconstrained profile dominance. The existing weighted sparse inversion handles a *fixed arithmetic template*, not a free multiset of raw power tokens. The following strictly extends the profile optimization to prescribed final digits, with no large-margin assumption, exact feasible carry intervals, polynomial bit-size dense algorithm and bounded-carry sparse evaluation. It is a relaxation for exponent-labelled arithmetic trees, not a solution of ordinary literal-one integer complexity at any fixed integer or exponent.

### Exact feasibility and suffix intervals

Fix common radix B>=2, c=B-1, positive final integer N with digits d_e in [0,c] at e=0,...,h, and d=sum d_e. Require exactly P raw tokens (unit powers of B) summing to N. A representation exists iff d<=P<=N and P≡d mod c. Indeed inverse carries each increase token population by c, and fully expanding every final token attains N copies at zero; any intermediate count in the progression occurs by stopping this expansion. The prescribed carry total is t=(P-d)/c.

Let q_e be outgoing carries at position e, q_(-1)=0, q_h=0. The raw token counts are exactly a_e=d_e+Bq_e-q_(e-1). Thus feasibility for fixed digit vector means these are nonnegative and sum q_e=t. There is the sharp coordinate cap

    U_e=floor(N/B^(e+1)),   U_h=0,
    U_e=d_(e+1)+B U_(e+1).

The cap follows by recursively applying the inequalities q_(e-1)<=d_e+Bq_e backwards from q_h=0. It is simultaneously attainable when all raw tokens are ones at zero. With incoming k=q_(e-1), the minimal permissible next count is

    ell_e(k)=max(0,ceil((k-d_e)/B)).

Fix any incoming k<=d_e+B U_e at the start of a suffix. Its minimum total carry mass is obtained by taking ell_e(k) then recursively ell_(e+1), etc.; its maximum is sum_(j>=e) U_j, independent of k. **Every integer between these two totals is feasible.** To prove the interval assertion start from the minimal suffix profile, which is componentwise least by monotonicity of ell. Repeatedly increase the latest position that is below its cap U by one. Its successor is already at its cap, so q_j+1<=U_j=d_(j+1)+B U_(j+1) stays feasible, and its predecessor constraint only becomes weaker. This reaches the all-cap profile by single increments, without changing the fixed incoming k. The terminal q_h=0 is enforced throughout.

For a proposed q at e, define S_e(q) as the minimum *following* suffix mass (apply ell starting at e+1 with incoming q), and M_e=sum_(j>e)U_j as its maximum. S_e is nondecreasing. If the remaining total including e is T, the feasible interval for q is exactly

    max(0,ell_e(k),T-M_e) <= q <= min(U_e,T),
    q+S_e(q)<=T.                                               (1)

The last inequality is monotone in q; thus maximization uses integer binary search. Given initial feasibility, the interval is nonempty.

### Universal exact optimizer for fixed final digits

Greedily choose the largest q satisfying (1), then decrement the remaining total and use q as incoming at the next position. This yields g. Its cumulative prefix masses dominate every feasible carry profile for these exact final digits and carry count. Hence g minimizes sum w_e q_e for **every** nondecreasing weight sequence w; it is uniquely forced if all consecutive weight jumps are strict, and equality with ties is exactly agreement of prefix totals at strict jumps.

Proof (adapting §16 to the new digit caps). At each position e consider the adjusted minimum F_e(T) with incoming zero, fixed digit suffix, and weights w_j-w_e>=0. F_e is nondecreasing on its feasible mass interval 0..sum_(j>=e)U_j: from any nonzero profile decrement its first positive count, which does not violate its preceding nonnegativity constraint (incoming zero before it) and relaxes the following one. Its adjusted cost cannot increase. For first q and residual T'=T-q, the best suffix ignoring the incoming lower requirement has cost at least (w_(e+1)-w_e)T'+F_(e+1)(T'), a nondecreasing function of T'. Maximizing q among the feasible interval (1) minimizes this lower bound. For that chosen q, a feasible suffix with incoming q exists by the interval theorem. By backward induction on the finite remaining positions, the unconstrained greedy suffix (incoming zero) begins with the largest possible first entry, which is at least the first entry of this feasible suffix, so it also respects the stronger incoming lower requirement ell_(e+1)(q). Subsequent requirements are already enforced by its construction. Thus it attains the bound compatibly and completes the induction. Strict price jumps force the largest first q, recursively. Apply step weights zero through j and one afterwards for prefix dominance, and use summation by parts for the equality criterion. The argument permits negative weights because subtracting w_e on a prescribed total changes only a constant. It does not assume the unconstrained large-margin greedy sequence is feasible for the specified digits.

**Cost consequences.** For raw exponent sum the price identity yields the exact optimum

    sum e*d_e + c sum e*g_e - t.

For a supplied position price phi(e) with nondecreasing carry weights B phi(e)-phi(e+1), its exact minimum is

    sum d_e phi(e) + sum g_e*(B phi(e)-phi(e+1)).

No packed-digit or large-margin hypothesis is needed: the final digits are prescribed. This holds for linear, suitable nonlinear, and multiple monotone-price coordinates simultaneously. Equality/uniqueness follows as above. It supplies an exact relaxed lower constraint for an arithmetic-block synthesis with requested final digit vector, without equating factor feasibility and arbitrary token feasibility.

### Dense and sparse implementations

For an ordinary dense radix input of length h+1 precompute U_e and suffix sums M_e. Each evaluation of S_e(q) uses at most h-e elementary updates; binary search over 0..min(U_e,T) has O(log(t+1)) steps per position. Thus the full carry profile and coefficients can be computed in O((h+1)^2 log(t+2)) integer arithmetic operations and O(h+1) stored integers of O(log(N+1)) bits (plus the specified price evaluation, if requested). This is polynomial in conventional input bit size even when P and the carry count are exponentially large in their own bit lengths.

For a sparse final digit input, there is also an implementation avoiding scans across enormous zero gaps when t is numerically bounded. Any q_e>0 requires some occupied final digit at p>e within distance t: as long as the subsequent digits are zero, the recursion ell forces each outgoing count to stay at least one. Each such position consumes at least one unit of total t. Therefore only positions in the union of the length-t intervals [max(0,p-t),p-1] over occupied p can have positive carry counts. The q=0 case everywhere outside this union is forced, and the raw coefficients are supported on final digit positions, these active positions and their immediate successors.

The suffix test can jump across an entire zero gap of length g. Starting with q>0 it produces ceil(q/B^i) after i zero positions, so its added minimal mass is exactly

    g + sum_(i=1)^g floor((q-1)/B^i),

and its last outgoing count is ceil(q/B^g). For q=0 the gap cost is zero. Evaluate the floor sum only until its terms vanish, and perform capped comparisons at t+1 to reject impossible long tails early. At each nonzero digit apply ell. For U_e and M_e only capped values up to t+1 matter, and sparse digit positions give

    U_e=sum_(p>e) d_p B^(p-e-1),
    M_e=sum_(p>e+1) d_p (B^(p-e-1)-1)/c.

Compute these with saturated powers/geometric sums, not by constructing N. This also checks P<=N by a capped evaluation. For m occupied digit positions there are at most m*t active positions. Sorting them and applying (1) with gap-jumping gives an exact algorithm polynomial in m, numerical t, and bit lengths of the digit positions and radix, e.g. O(m^2 t log^2(t+2)) elementary bounded-integer calculations apart from sorting and output/price arithmetic. If a skipped gap follows a nonzero carry, the first skipped position must be able to absorb that incoming count; choosing via (1) guarantees feasibility, after which zero stays zero until the next active position. One can explicitly verify raw coefficients at all active positions and their successors. For t=0 just return the unchanged final digits. There is no claim that an explicit profile of length proportional to t can be returned in polynomial log(t) time on all sparse inputs.

### Independent controls

Exact greedy profiles checked for B=2..5, every N<=600 and every feasible token count P: all 371,206 reconstructions matched N, P and nonnegative raw coefficients. Independently enumerated sorted raw exponent multisets with P=1..7, exponents 0..5, B=2..4; restricted values below B^6 so all possible raw exponents were included. Compared both the exact exponent-sum and the increasing nonlinear-price minimum (phi=e^2 for B>=3, phi=e+1 for B=2). All 2,633 prescribed-output comparisons matched both minima. Dense versus sparse gap-jumping profiles matched in 800 mixed-digit random fixtures, and 200 synthetic long-gap inputs with one occupied position around 10^9 and t<=80 evaluated via the sparse representation, without expanding those integers or doing literal-one solving. In a one-digit long gap with t shorter than the gap length, the profile is a run of t ones immediately before the occupied position, independently validating the skip rule.

Replay:
```text
digits=d_e; t=(P-sum d_e)/(B-1)
U[e]=floor(N/B^(e+1)); M[e]=sum U[j] for j>e
k=0
for e=0..h:
    S(q)=sum of subsequent iterates q<-max(0,ceil((q-d[j])/B))
    g[e]=binary_search_max(0,min(U[e],t), lambda q:q+S(q)<=t)
    assert g[e]>=max(0,ceil((k-d[e])/B),t-M[e])
    a[e]=d[e]+B*g[e]-k
    k=g[e]; t-=g[e]
assert t==0 and k==0
```
Use the stated zero-gap identities and capped sparse sums instead of expanded N for sparse inputs. These controls test the general carry optimization and no fixed-exponent complexity certificates.


## 18. Raw-token weak majorization and the exact upward price polyhedron (31 December 2026)

**Overlap audit at `57e74bde780c1b2ec32b8f96a5b3eb47688ad82b`.** Read THEORY.md, arithmetic-trees/index.md, gate §§11–17, general-tree-state-and-feasibility §§24–27, structural-divisibility/reconstruction, weighted normal-form README's sparse carry inversion and coefficient-digit token expansions, and sparse-digit-chambers-and-cube-rigidity.md. Section 17 establishes simultaneous optimality of the fixed-output carry profile for monotone carry weights, but only states common position-price consequences. The following is the corresponding exact *raw exponent* majorization, identifies the full upward convex relaxation for independently priced labelled tokens, and transfers it into linear subset screens on actual supplied arithmetic templates. It is a strict cross-lane synthesis, not a claim that the relaxed token multiset always factors into a desired tree.

Let B>=2, N>0 with prescribed digits, and P a feasible raw token count as in §17. Denote by g=(g_1<=...<=g_P) the sorted raw exponents obtained from the unique greedy carry-profile minimizer of the linear exponent moment. Here g is the **raw** exponent vector, not the carry counts. Every feasible multiset of P exponents yielding N, written x_1<=...<=x_P, satisfies

    sum_(i=1)^k x_i >= G_k := sum_(i=1)^k g_i   (k=1,...,P). (1)

In particular a single multiset minimizes the sum of every number of smallest raw exponents simultaneously, not just their total. We use “weak lower majorization” only in the explicit sense (1), avoiding different sorting conventions.

Proof. For any integer level L>=0 use the nondecreasing capped price phi_L(e)=min(e,L). Its carry weights B phi_L(e)-phi_L(e+1) are nondecreasing: they are (B-1)e-1 for e<L and (B-1)L afterwards (for L=0 all weights vanish). Thus §17 proves sum_i min(x_i,L)>=sum_i min(g_i,L) for every such L. For any sorted nonnegative integer vector z,

    sum_(i=1)^k z_i = max_(L>=0 integer)
                       (sum_i min(z_i,L)-(P-k)L).

The expression is at most the sum of its first k coordinates because the other capped terms are <=L, and equality occurs at L=z_k. Take L=g_k in this identity for x and use the capped-price inequality. This proves (1). Conversely (1) implies the capped-price inequalities via min_(k=0..P) [sum_(i<=k)z_i+(P-k)L]. So these are exactly equivalent descriptions of raw weak lower majorization. Any common nonnegative increasing concave position price also has its minimum at g by writing its values on the relevant finite integer range as a nonnegative linear combination of linear and capped prices, plus a constant.

### Independently priced labelled raw tokens

Give the P independently assignable tokens arbitrary nonnegative linear exponent rates lambda_i. Sort rates in *decreasing* order lambda_(1)>=...>=lambda_(P). The minimum across all token representations and all assignments is exactly

    sum_i lambda_(i) g_i.

For a fixed representation, rearrangement pairs the largest rate with smallest exponent (a two-index interchange proves this). Then Abel summation rewrites the difference of priced costs as sum_k (lambda_(k)-lambda_(k+1))*(sum_(i<=k)x_i-G_k), where lambda_(P+1)=0. This is nonnegative by (1), and the greedy representation with the specified permutation realizes equality. This is new compared to §17: token rates need not be identical and need not arise from a common position-price curvature. The assignments are free in this relaxation, not arbitrary reassignment of labels inside a fixed template.

In fact let F be the finite set of all **labelled** feasible exponent vectors for N,P (each coordinate<=highest position of N). Let Pi(g) be the permutations of g. The full upward convex hull is

    conv(F)+R_{≥0}^P = conv(Pi(g))+R_{≥0}^P
                       = { x in R^P : sum_(i in I)x_i >= G_|I|
                                         for every I subseteq [P] }.     (2)

The inclusions from left to right follow from (1), coordinate permutations and the fact that g itself represents N. For the reverse, the middle set is closed (compact convex hull plus closed orthant) and convex. A separating linear functional for a point outside it, with value strictly less than its infimum there, must have nonnegative coordinates, as the set is closed upward. For any such functional, sorting its rates decreasingly and applying the displayed nested subset inequalities in that ordering gives lower bound sum lambda_(i)g_i by Abel summation. This is exactly the middle set's minimum, attained by a permutation of g. Hence no point satisfying the right-hand inequalities can be separated, proving (2). This is a complete convex description for *all nonnegative linear objectives*, not a complete integer representation test. For a simple strict failure of sufficiency as a representation test take B=2,N=10,P=3: g=(0,0,3); vector (0,1,2) satisfies all (1) with the same total exponent sum but represents 7, not 10. Even an exact relaxed linear cost does not replace arithmetic equality.

### Exact separation on compressed arithmetic template tokens

Consider any supplied positive common-radix polynomial template, including an efficient low-defect augmented template when B=3. Expand its coefficients into base-B unit digits so the raw monomials have token positions

    L_i(e) = alpha_i dot e + beta_i,  i=1,...,P,

where alpha_i are the incidence/exponent rows and beta_i coefficient offsets. This list may be stored by repeated identical forms with multiplicities. The raw count P is fixed by the template. For a prescribed final digit vector N a necessary condition for any assignment e representing N is the **linear** family

    sum_(i in I) (alpha_i dot e + beta_i) >= G_|I|, all I.    (3)

This is a convex polyhedron in the exponent parameters, even though final arithmetic equality has a nonconvex carry arrangement. It strengthens the total moment screen (take I=[P]) and also yields exact weighted linear screens for arbitrary nonnegative per-token rates, by the pricing result. The constants G_k come from the target-digit greedy carry algorithm; no expansion of enormous integer values is needed when the sparse fixed-carry algorithm applies. In particular for any coefficient token subset, its aggregate exponent row and summed offsets must meet a known exact threshold. One can add (3) to the existing cost/valuation/residue feasibility problem and use linear separation or derive inequalities on selected shared exponent variables. This is a certified rejection rule only: the target-specific token relaxation permits any split forest and not just the prescribed template.

For separation, sort the actual form evaluations at the candidate e. The most restrictive subset of each cardinality is its k smallest positions. It suffices to compare their cumulative sums to G_k. If the supplied raw forms have multiplicities, sort only distinct group values, and check just the cumulative **group endpoints** (and k=0). Indeed the candidate prefix sum is affine as a function of integer k inside a run of equal positions, while G_k has nondecreasing increments g_k and is convex. Their difference is concave on that interval, so cannot have a negative interior minimum if both endpoints are nonnegative. A negative endpoint gives a concrete violated linear inequality with integer coefficients by choosing its corresponding token groups. The greedy constants can similarly be stored as sorted exponent runs with multiplicities and prefix sums, allowing endpoint evaluation by binary search in that compressed list. Work is polynomial in the number of supplied distinct affine forms, their evaluation sizes, and the computed greedy output representation, without enumerating P choose k subsets or labels. If the flexible price problem allows choosing lambda_i but the actual tree fixes token attachments, use the arbitrary-price minimum only as a lower bound; no reassignment of the real tree's leaves is implied.

### Exact finite controls

For B=2..4, P=1..7, exhaust all sorted exponent multisets in 0..5. Group by actual integer N, compute g by §17, and compare every prefix sum and four independently sorted nonnegative rate menus (linear descending, quadratic descending, two-level, zero trailing rates). All 30,888 prefix and 20,580 weighted-price comparisons matched. Separately 3,000 random repeated-value arrays (including failing inequalities) gave identical full-prefix and group-endpoint decisions. Replay by cumulative sums of sorted exponents and of their greedy counterpart, then compare weighted dot products in decreasing-rate order. Exact upward polyhedron follows from the support-function proof, not from the finite tests. This result is general token/template theory; no numerical dyadic frontier was run.


## 19. Exact raw-token prefix occupancy and digit-interval split bounds (31 December 2026)

**Overlap audit at `b5bfe063c5b8c8ac985d7c4104555419cfc18d62`.** Read THEORY.md, arithmetic-trees/index.md, gate §§13–18, general-tree-state-and-feasibility, weighted normal-form's carry-conservation sparse inversion, fixed-defect-rank-shells and canonical ternary digit map. Section 17 provides optimal monotone carry weights and feasible suffix carry intervals; §18 provides lower prefix *moments* of the sorted raw exponent vector. Those do not give the exact possible number of raw tokens whose exponents fall at or below a prescribed position. The following strictly extends them via digit-interval splitting, with a polynomial digit algorithm for exact occupancy and sharp extrema; the occupancy set need not be an interval. It is an exact free-token relaxation for a supplied arithmetic representation and not an automatic intrinsic integer-complexity bound.

Fix B>=2, c=B-1, positive specified integer N, and feasible raw token count P (s_B(N)<=P<=N and P≡N mod c). At cut e>=0 set F=B^(e+1), L=N mod F, H=floor(N/F), d_L=s_B(L), d_H=s_B(H). Use d=0 for zero. The number k of raw tokens with exponent <=e is called the raw prefix occupancy. Across the cut let q be the number of outgoing carries, so the low raw token value is L+q F and the upper raw token value, after rescaling by F, is H-q.

### Exact occupancy decision

For any 0<=k<=P define

    q_lo=max(0,ceil((k-L)/F)),
    q_hi=min(H,floor((k-d_L)/B),H-(P-k)).

Then k is feasible **if and only if** q_lo<=q_hi and

    min {s_B(y): H-q_hi <= y <= H-q_lo,
                     y≡P-k mod c} <= P-k.                     (1)

A minimum over an empty set is +infinity (for c=1 the residue restriction is vacuous). This can be evaluated by an ordinary two-tight-flag digit DP: scan equal-length padded base-B endpoint digits, track remaining residue mod c of the digit sum, and minimize total digit sum after choosing each digit in the permitted lower/upper prefix range. Since B≡1 mod c, this is exactly the numerical residue condition. The DP costs O((h+1) B c) operations for a dense base-B length h+1, polynomial for fixed radix, with exact witness reconstruction. Integer endpoint arithmetic uses O(log(N+1)+log(P+1)) bits. Trivial large cuts e>=h need no DP: k=P.

Proof. A value X=L+qF using raw exponents at most e has minimum token count d_L+Bq: write the low digits of L and qB tokens at e (equivalently the unrestricted carry result must pay q carries across the prohibited next position). Its maximum count is X copies of exponent zero. Every intermediate count congruent to X mod c is produced by reverse splitting on the allowed exponents, from that restricted greedy representation to all ones. Similarly the unrestricted high value y=H-q admits exactly the token counts from s_B(y) to y congruent to y mod c, including y=0 only with zero tokens. Thus the low section requires d_L+Bq<=k<=L+qF and k≡d_L+q mod c; the high section requires s_B(H-q)<=P-k<=H-q and P-k≡H-q mod c. The count inequalities except for digit sum give precisely q_lo,q_hi; the two congruences are equivalent since P≡d_L+H mod c. Formula (1) follows, and from a digit-DP witness y one builds both raw representations via reverse carries independently, then shifts the high ones by e+1. This establishes exactness rather than a relaxation with missing compatibility.

Occupancies can have holes even in the smallest examples. For B=2,N=6,P=3,e=0 one can take raw exponents (1,1,1) or (0,0,2), with occupancies zero and two, but occupancy one is impossible by parity. Thus bounds on min/max alone are not sufficient.

### Closed exact minimal occupancy and digit-DP maximal occupancy

An interval method avoids checking each possible k when only extrema are needed. Write

    t=(P-d_L-d_H)/c,
    C_L=(L-d_L)/c, M=(H-d_H)/c, A(q)=C_L+q*(F-1)/c,
    S(q)=(s_B(H-q)-d_H+q)/c,  0<=q<=H.

Here A(q) is the maximum total carries in positions <=e for fixed boundary q, and S(q) is the minimum total carries above e. To verify A, the maximal raw prefix count is L+qF; by carry conservation its count is d_L+c*T_prefix+q, giving A. The smallest prefix total is q, realized by its restricted greedy raw token list. All intermediate carry totals are feasible by reverse splitting. For the high half the minimal raw token count is s_B(H-q); by token conservation its count equals d_H+c*T_suffix-q, yielding S. Its maximum total carries is M, independent of q, since its largest raw count H-q gives T_suffix=M. Every intermediate suffix total is feasible. Also S is nondecreasing: subtracting one from H-q changes digit sum by at least -1, so the numerator change is nonnegative, or use the minimal-borrow recurrence of §17.

For a boundary q the prefix carry total lies in the exact integer interval

    max(q,t-M) <= T_prefix <= min(A(q),t-S(q)).

The feasible q form the integer interval [u,v], with

    u=max(0,ceil((t-M-C_L)/((F-1)/c))),
    v=max{0<=q<=min(H,t):q+S(q)<=t}.

The second uses monotone binary search. Feasibility assures u<=v: q<=A(q) automatically, S(q)<=M for q<=H, and the two remaining inequalities give the displayed interval. For a fixed q the raw prefix count is d_L+c*T_prefix+q. The minimum over all q is therefore attained at u, giving

    k_min=d_L+c*max(u,t-M)+u.                              (2)

For the maximum split the feasible q interval into two parts. Let z be the largest q in [u,v] with A(q)+S(q)<=t, or z=u-1 if none exists. Again this uses monotone binary search. On [u,z], the maximizing prefix total is A(q), so the count is increasing and the best is d_L+c*A(z)+z. On [z+1,v], the maximizing prefix total is t-S(q), so its raw prefix count is exactly

    d_L+c*t+q-c*S(q)=P-s_B(H-q).

Hence

    k_max = max( d_L+c*A(z)+z        if z>=u,
                 P - min_(H-v <= y <= H-(z+1)) s_B(y)
                                               if z<v ).        (3)

Use the two-tight digit DP without a residue requirement in the second term. Empty alternatives are omitted. Equations (2)–(3) are exact polynomial dense-input algorithms in the length of N and log(P+1), for fixed B, needing neither floating logarithms nor enumeration of arbitrary raw exponent multisets. All carries and extrema have witnesses by selecting the corresponding low and high token populations in their feasible progressions. They do not imply that every count between the extrema is attainable; (1) supplies the exact test.

### Use as a template bound

For a fixed common-radix arithmetic template expanded into P labelled coefficient tokens with affine exponent forms L_i(x), let k_e(x)=#{i:L_i(x)<=e}, retaining multiplicities. Equations (2)–(3) give necessary bounds on this count for every cut, and (1) is a stronger exact free-token filter even if those bounds both pass. In a partial affine assignment, count which token positions are *forced* to fall below or above the cut; if the resulting interval of possible occupancy does not intersect the feasible set in (1), reject. For exact occupancy, all the constraints can be used at once, but independent feasibility at individual cuts is not sufficient for a single joint token multiset or for arithmetic-factor realization. This complements, rather than replaces, the convex lower-moment inequalities of §18 or the exact sparse equality verifier.

**Executed controls.** Exhaustive sorted raw exponent multisets with B=2..4,P=1..7 and exponents 0..5, retaining final values N<B^6, were grouped by N,P. For every cut e=0..5, (2)–(3) matched both brute extrema in all 15,798 comparisons. Checking every possible k from 0 through P against (1) matched all 105,210 feasibility controls, including 2,393 interior holes. Digit-DP minima were computed independently by two tight flags and, for (1), cumulative residue mod c. Replay by enumerating the sorted raw exponent multisets, adding their occupancies to a set indexed by (B,P,N,e), then checking the exact set via (1) and the endpoints via (2)–(3). These controls concern generic raw representations, not an exponent-specific ordinary complexity computation.


## 20. Sharp separated-digit extremum for radix partitions with fixed carry budget (31 December 2026)

**Existing-idea and primary-literature audit at `de665b2a49547fa9f6a1f68bbbcc0262e886df80`.** Read THEORY.md, arithmetic-trees/index.md, gate §§13–19, state/feasibility, weighted normal-form's carry conservation and inverse-token matching, sparse-digit-chambers-and-cube-rigidity and fixed-defect ranks. The previously used labelled inverse-carry **forests** encode possible decompositions; different forests can produce the same unlabelled token multiset. The new conclusion is the exact maximum **number of distinct unlabelled raw multisets** at fixed carry count and fixed final digit multiplicities, including necessary and sufficient equality conditions and a cost-refined counting series.

| Primary literature | Established input | Relation |
|---|---|---|
| [Lisa Hui Sun and Mingzhi Zhang, On the Enumeration and Congruences for m-ary Partitions, arXiv:1706.07148, Theorems 1.1–1.2](https://arxiv.org/abs/1706.07148) | Bijection with bounded integer digit-associated sequences and nested summation for the total number of unlabelled radix partitions | The reverse-carry count sequence itself is equivalent to the established bijection; no novelty claim for it. |
| [Maciej Ulas and Błażej Żmija, On arithmetic properties of binary partition polynomials, 2019](https://doi.org/10.1016/j.aam.2019.07.001) | Refines binary partition enumeration by the number of parts and studies its recurrences and congruences | Fixing part count is equivalent to fixing carry mass; the result below is an independent separated-digit extremal/counting deduction, not a new definition of that enumerator. |
| [Krenn and Wagner, Compositions into Powers of b, Algorithmica 75 (2016)](https://doi.org/10.1007/s00453-015-0061-3) | Ordered representations and transfer-matrix asymptotics | Related but different counting convention; their ordered composition counts are not substituted for unordered raw token multisets. |

### Local reverse-split series

Fix radix B>=2 and write c=B-1. For a positive integer N with occupied digit positions p_1<...<p_m and digits d_i in 1..c, let D=sum d_i. Write A_B(N,t) for the number of raw power-token multisets summing to N with P=D+ct tokens, equivalently exactly t elementary carries. Regard this as zero if the carry budget is infeasible. For a local population a>=0 define W_a(z)=sum W_a(t)z^t as the count of finite sequences of nonnegative integral inverse-split counts s_0,s_1,... with

    0<=s_0<=a,  0<=s_(j+1)<=B s_j,  sum_j s_j=t.

After a zero all subsequent entries are zero; trailing zeros are not distinguished. Here a is a population of tokens of the same starting exponent, not necessarily a canonical digit (the recurrence may visit a>B-1). These counts are well defined, since positive entries sum to t. They obey

    W_a(0)=1, W_0(t>0)=0,
    W_a(t)=sum_(j=1)^min(a,t) W_(Bj)(t-j) for t>0,
    W_a(z)=1+sum_(j=1)^a z^j W_(Bj)(z).                         (1)

Choosing j initial splits creates Bj children available for the next level; the rest of the state is then independent. If a cluster starts at exponent p>=t there is no lower-bound restriction from exponent zero, so W_a(t) counts exactly its local raw multisets: its raw multiplicities are a-s_0 at p, B s_(j-1)-s_j at p-j. The map to such multiplicities is injective by recovering the counts successively. For smaller p restrict to at most p split layers. These reverse-count variables agree with the established nested-summation description of Sun–Zhang.

### Sharp universal extremum and exact equality

For every N,t,

    A_B(N,t) <= [z^t] prod_(i=1)^m W_(d_i)(z).                 (2)

For t=0 equality always holds. For t>0 the following condition is **necessary and sufficient for equality**:

    p_1>=t, and p_(i+1)-p_i>=t for every consecutive pair.     (3)

In particular the right side is the exact attained maximum over positions for any fixed list of positive digit multiplicities. It is independent of their order; separated positions arbitrarily high realize it.

Proof. Normalize any raw multiset by elementary carries, keeping a rooted inverse-split forest identifying which tokens contributed to each final digit token. Group roots at each occupied position, with multiplicity d_i. Within each group the level counts satisfy (1) and the actual bottom restriction; the sum of their split masses is t. Forgetting original labels and combining their raw multiplicities recovers the raw multiset. Thus the product of local unlabelled choices with total t, height-restricted if needed, maps onto all representations; this proves the upper bound even though the inverse forest is not unique.

Under (3) all local profiles of mass <=t are physically feasible, and a cluster at p_i has nonzero *carry-count* positions only in [p_i-t,p_i-1]. These intervals are disjoint. A raw multiset determines its complete outgoing carry profile uniquely by normalization (the linear digit equations of §17); thus it recovers each local profile from its own interval. The product-to-raw map is injective as well as surjective. Note that raw exponent positions themselves may touch at a boundary; using outgoing carry positions gives the exact gap threshold t rather than an unnecessary extra unit.

Conversely if p_1<t, the formal local sequence consisting of t consecutive single splits at the bottom cluster is counted in the product but not feasible (it goes below zero). The actual domain is a strict subset, so equality is impossible. Otherwise p_i>=t for all i. Suppose adjacent roots have gap g=p_(i+1)-p_i<t. Take all t splits as one consecutive chain from the upper cluster, with other groups unchanged. Compare the distinct local tuple performing a chain of g splits from that upper cluster and a chain of t-g splits from the lower cluster. Both are legal and use t splits. Their combined outgoing carry counts agree exactly (ones on [p_(i+1)-t,p_(i+1)-1]), hence their raw multisets are identical. Thus the map is not injective, proving strict inequality. This proves the necessity of every requirement, including when t is much larger than the first gap. No restriction to labelled forest counts is used.

**Fixed digit mass, free digit multiplicities.** More generally if only total digit mass D is fixed,

    A_B(N,t) <= [z^t] W_1(z)^D.                               (4)

For t>0 equality holds iff all occupied digits equal one, their smallest position is at least t, and successive gaps are at least t. Proof: decompose into D individual root-token clusters instead of grouping equal final positions and use the same surjection. With a repeated position, two distinct individual labels carrying the single chain of t splits yield identical raw output (if their height is too low the chain is already infeasible). Thus equality forces distinct roots; (3) then proves the remaining characterization. These are exact finite extremal counts of free radix-token representations, not ordered compositions or realizability by a given arithmetic expression.

For fixed t>=2 as D tends to infinity, W_1(z)=1+z+z^2+O(z^3) for every B>=2, so the maximum in (4) equals

    binom(D,t) + D*binom(D-1,t-2) + O_t((1+D)^(t-2))
      = D^t/t! + D^(t-1)/(2*(t-2)!) + O_t((1+D)^(t-2)).

The leading term selects t distinct one-split roots; the next includes one root with two splits. The remainder uses at most t-2 active roots. For t=1 the exact maximum is D, and for t=0 it is 1. For a fixed multiplicity histogram with m occupied positions, m_2 of which have digit>=2, replace the second term by (m+m_2)*binom(m-1,t-2) and the leading binomial by binom(m,t), since W_a(2)=1 when a=1 and 2 when a>=2. The bounds on fixed-degree coefficients are uniform in B,a (each positive sequence of total t is a composition of t, at most 2^(t-1) choices).

Truncating at T, recurrence (1) needs only population states 0..T (cap Bj and a at T). For each increasing t, compute W_a(t) as the running sum over initial split count j<=a; this is O(T^2) integer arithmetic operations for the full table. Products by multiplicity histogram use truncated generating functions (or repeated squaring); no represented integer expansion is needed. Coefficient growth is bounded by compositions and distributing t among the occupied roots. This provides a cheap count ceiling before inverse template matching and exact counts on the separated chambers.

### Cost-refined partition polynomial

Record the local depth moment u=sum j*s_j by

    V_a(z,y)=sum_s z^(sum s_j) y^(sum j*s_j)
            =1+sum_(j=1)^a z^j V_(Bj)(zy,y).

For the cluster at p_i, reverse-splitting a token at position p_i-j into B children at position p_i-j-1 changes the raw exponent sum by c*(p_i-j-1)-1. The baseline exponent sum of the final digits is J=sum p_i d_i. Therefore the Laurent polynomial

    y^J prod_i V_(d_i)( z*y^(c*(p_i-1)-1), y^(-c) )

counts formal local tuples by total carries and raw exponent moment. Each actual partition has at least one height-legal local decomposition with that exact moment; coefficients bound the actual count from above. At every carry degree t satisfying (3) they are exact by the already-proved injection, not merely the total unrefined count. Negative formal exponents from illegal low positions are irrelevant to bounds on actual nonnegative raw moments; one may enforce local height restrictions for tighter coefficients. This gives an independent literature-compatible refinement of the carry-cost minima in §§17–19. For a supplied template, the target raw exponent moment is a linear function of its parameter exponents, so a zero coefficient at that moment excludes its compatibility; a nonzero coefficient is not a proof of factor realization.

**Exact controls.** Independent ordinary unbounded-coin count DP with part number on B=2..5, N=1..1800, t=1..6 gave 43,200 matched upper bounds and equality classifications for (2), and 43,200 for (4), including 2,579 and 1,192 actual equality cases respectively. Independently enumerated raw multisets (B=2..4,N=1..350,t<=4) and compared the cost-refined polynomial; all 25,058 observed coefficient upper bounds and 2,505 separated exact coefficient comparisons matched. Replay the unrestricted count with D[0,0]=1 and for each denomination B^e update D[n,p]+=D[n-B^e,p-1] in increasing n,p; check D[N,D+ct] against the truncated products. For moment controls enumerate multiplicities under sum a_e B^e=N, retain (t,sum e*a_e), and compare them with the independent local depth-count recurrence. These controls concern generic radix representations, not fixed dyadic integer complexity.


## 21. Nested optimal reverse splits and bit-size sparse carry optimizer (31 December 2026)

**Overlap audit at `6f8229f78af02e6bf01c0d591f46e915160d1043`.** Read THEORY.md, arithmetic-trees/index.md, gate §§14–20, general-tree-state-and-feasibility §§24–27, structural-divisibility/reconstruction and weighted normal-form's sparse normalization and per-template inversion. Section 17 proves universal monotone-price optimality for a fixed output and carry total using nested carry-interval queries; its sparse algorithm is polynomial in *numerical* t. Section 20 counts inverse-split profiles, but counting does not identify how its optimal profile changes with t. The following strict improvement proves that the entire optimal family is nested by one elementary reverse split, gives a deterministic depth-first rule, and evaluates its optimum for huge sparse exponents and carry budgets using bit-size work and interval-compressed output. It applies to the fixed-digit free-token relaxation, not an intrinsic integer-complexity solution.

### The nested optimal-profile theorem

Use fixed radix B>=2, c=B-1, integer N with canonical base-B digits d_e and highest exponent h. Every t in 0..(N-s_B(N))/c is a feasible elementary carry count. Let g(t) be the unique greedy outgoing carry profile of §17 that simultaneously minimizes all nondecreasing carry weights, with uniqueness for strictly increasing weights. Then as long as t is not maximal,

    g(t+1)=g(t)+unit_e,

where e is the smallest index such that the raw representation at t contains a token at exponent e+1 (a positive-exponent token). Thus start with the canonical digits and repeatedly reverse-split a token of the **lowest positive exponent**. The resulting raw multiset at every step is the optimum of §17 and §18. No recomputation of the optimization is needed.

Proof. In any suffix of the fixed digit vector, the largest feasible first carry q for prescribed total T is determined by the monotone upper test q+S(q)<=T and fixed positional cap U, as in §17. Whenever incoming constraints are feasible this maximum is independent of the incoming lower requirement: that requirement only cuts a lower end of the admissible interval, which already contains the maximum. T-M is another lower bound. Since q+S(q) is strictly increasing in integer q, the largest first carry increases by either zero or one when the suffix total increases by one. Induct on suffix length. If it remains the same, the remaining suffix budget increases by one and the incoming constraint is unchanged; by induction the remaining profile increases at exactly one index. If it increases by one, the remaining suffix total is unchanged and its maximizing profile is independent of the changed incoming requirement, since feasibility is guaranteed. Thus precisely one coordinate of the full profile increases. In the raw digit identity a_e=d_e+B q_e-q_(e-1), that increment adds B tokens at e and removes one at e+1, so it is a legal split. Any other legal split at a lower index e'<e would yield a feasible profile of total t+1 whose prefix through e' is larger than g(t+1), contradicting the established universal prefix dominance of §17. Hence the selected split is the lowest possible one. Conversely if several tokens share that exponent, splitting any one produces the same raw multiplicity list.

This simultaneously proves compatibility across all budgets for the exact nonnegative token-price polyhedron of §18, since its generating optimizer is precisely this raw multiset. For arbitrary monotone carry weights the greedy solution remains one optimum even when ties admit other optima. The proof does not assert that choosing the lowest available position works for arbitrary nonmonotone carry prices.

### Compact depth-first expansion

A single token at p has a full reverse-split B-ary tree of height p. Fully expanding it to ones requires

    I_p=(B^p-1)/c

internal splits and creates B^p raw tokens at zero. The lowest-positive-exponent rule exhausts one original root token before moving to a larger root: as soon as this root is split its children have strictly smaller exponents, and recursive splitting of one child has priority over its siblings. Thus the expansion is a depth-first preorder of full B-ary trees, processing original roots in increasing exponent order. Ties at a level can be assigned arbitrary labels without changing the resulting unlabeled multiset.

Given sparse final digits (p,d_p) and budget t, process occupied positions in increasing order, skipping p=0. Exhaust as many whole root trees at that position as the remaining budget permits: q=min(d_p,floor(t/I_p)), with q=0 if I_p>t. This leaves q B^p zero tokens and subtracts q I_p from t. If any budget remains but cannot exhaust the next root, expand the prefix of just that single root, and leave all other original roots untouched. There can be at most one partially expanded root in the entire result.

For a partially expanded root of height p with 0<t<I_p, perform its first split, set t'=t-1, and let J=I_(p-1). (If p=1, no positive partial budget exists.) Complete q=floor(t'/J) children entirely, adding q B^(p-1) zeros. If t' mod J=s>0, recurse into one child of height p-1 with budget s; leave B-q-1 untouched tokens at p-1. If s=0, leave B-q untouched tokens at p-1 and stop. When t'=0 simply return B tokens at p-1. This is the usual preorder recursion, but full subtrees are skipped in one integer division.

**Skip arbitrarily long descending chains.** At a partial root with current budget T>0, choose H(T) as the least integer H with I_H>T. This is O(1+log_B(T+1)). If current height p>H(T), for the first u=min(T,p-H(T)) steps every first child's full size exceeds the original budget. No entire child can yet be completed, so all u steps descend through the first child and leave c untouched sibling tokens at every exponent p-u,...,p-1. Store that complete interval with multiplicity c, subtract u from T and replace p by p-u. If T=0 add the single remaining active token at p; otherwise the residual height is <=H(original T), hence O(log_B(T_original+1)). Use the preceding child-quotient recursion for the remaining short descent. This exact jump is what avoids a dependence on numerical t or maximum exponent.

The input has m occupied digit positions encoded in binary. Carry counts I_p need only be computed capped at remaining t+1: evaluate I_next=1+B I with saturation, stopping once the cap is exceeded, and compare p with the reached step index. Whenever a full subtree is actually used, B^p=1+c I_p is computed exactly with O(log B+log(t+1)) bits rather than materializing B^p for huge p. The algorithm outputs O(m+log(t+2)) singleton/interval entries (combine overlapping bins by an endpoint sweep if desired); each interval denotes a constant multiplicity at every integer exponent in its endpoint range. It takes a number of integer operations polynomial in m and the bit lengths of t,B and the exponent positions, using integers of polynomial bit length in those inputs. No explicit polynomial-size listing of every raw exponent occurrence is promised; those can be exponentially numerous. The resulting optimal exponent sum uses an arithmetic-series evaluation on intervals, and the G_k prefix function of §18 can likewise be computed by run lengths and sum formula, skipping full runs. Exponential/common-radix symbolic prices can use geometric series; evaluating arbitrary supplied position prices still depends on their own interval-sum/evaluation representation.

**Simple exact high-valuation band.** If p_* is the lowest occupied *positive* exponent and t<=p_*, the whole budget descends a single chain from that one root. Let J=sum d_e e denote the original digit moment. All t reverse splits occur consecutively from p_* to p_*-t, giving

    min raw exponent sum
      = J + [c(p_*-1)-1] t - c*t*(t-1)/2.

All other original tokens remain unchanged. No digit-separation condition is required, and digits at zero simply stay unchanged. This complements the large-digit-mass formula of §14: sparse high-position targets admit an exact direct price threshold even when their total digit sum is one. The proof uses only fixed-digit token feasibility, not literal-one power complexity.

**Exact controls.** Independently compared atomic lowest-positive reverse splits with the former carry-interval binary-search optimizer on B=2..5, N=1..220 and every feasible P: all 49,419 profiles matched. Compared the compact descendant-skipping implementation against actual atomic splits for B=2..5,N=1..180 and all feasible P; all 33,023 complete multiplicity comparisons matched. Finally 400 synthetic sparse one-root fixtures with heights around 10^15 and carry budgets around 10^12 verified interval length, total raw token count and closed moment formula without materializing the represented value or raw exponent list. These are free-token algorithm checks only, not ordinary integer-complexity certificates. Replay small fixtures by starting from canonical digits, find the least positive occupied exponent p, decrement its count, increase p-1 by B, and compare every step to §17's independently computed profile; for compact replay use the capped I_p recurrence, full child quotient and interval jump just proved. All validation used exact integers.


## 22. Exact variable-token-count price and interval optimization (31 December 2026)

**Overlap audit at `84e8550b913ac63a08cac8d8f736ee6eb2a073d6`.** Checked THEORY.md, arithmetic-trees/index.md, gate §§13–21, general-tree-state-and-feasibility §§24–27 and weighted normal-form's carry/resource price models. Earlier sections solve fixed token count/output, or an at-most carry cap with *free final digit mass* in a large-margin regime. Section 21 yields a nested depth-first optimum at fixed carry total. The following is a strict new consequence for **prescribed output and a variable token count interval**, including the unrestricted closed endpoint formula, a sparse interval optimization algorithm and exact affine-price specializations. The minimum price may occur strictly inside the allowed interval; one must not simply maximize the carry budget. No dyadic-specific or literal-one optimum inference is made.

Fix common radix B>=2, c=B-1, prescribed final integer N, and a nonnegative position price phi(p). Assume its carry price w_e=B phi(e)-phi(e+1) is nondecreasing. The nested lowest-positive reverse-split sequence of §21 yields an optimal raw representation for each carry count t between zero and (N-s_B(N))/c, for this price simultaneously. We now minimize its raw price over a specified interval L<=t<=U, possibly with no bound except feasibility. A token-count interval converts to a carry interval by P=d+ct, where d is final digit sum; round to the nearest feasible counts, rejecting empty intervals.

### Unrestricted optimum: choose complete or untouched subtrees

For a single canonical token at exponent p, every admissible partial reverse-split expansion into raw tokens has price at least

    min(phi(p), B^p phi(0)).                                 (1)

Both choices are feasible (leave root intact or expand fully to zero). Proof by induction in p. If its top split price w_(p-1)<0, all split prices at lower positions are <=w_(p-1) and negative, so completing the entire tree cannot increase the price and attains the minimum. If w_(p-1)>=0, every split representation consists of B child subtrees, each of minimum at least min(phi(p-1), B^(p-1)phi(0)) by induction. Their total is >=min(B phi(p-1),B^p phi(0))>=min(phi(p),B^p phi(0)). The root-only case and p=0 are immediate. This applies to any partial tree, not just the greedy path. Decompose any raw representation into inverse-split trees rooted at the final digit tokens, as in §20. Then the unrestricted minimum is exactly

    sum_(p occupied) d_p * min(phi(p), B^p phi(0)).          (2)

Choose each root's optimal endpoint independently to realize it. This removes the fixed token-count and large-digit-margin restrictions entirely for this declared price model.

For affine per-token price phi(p)=alpha+lambda p with rational alpha,lambda>=0, the weights are w_e=c(alpha+lambda e)-lambda and are nondecreasing. Thus the cost-minimal unrestricted representation either assigns a canonical token its direct exponent price or replaces it by B^p unit tokens, whichever is cheaper. If alpha>=lambda/c, all w_e>=0 and no reverse splits can improve the price. If alpha=0 expansion of every token is optimal. For alpha>0, the ratio phi(p)/B^p has successive difference -w_p/B^(p+1), increasing until the carry-price crossing and decreasing thereafter. Its comparison to phi(0) can therefore change from preferring full expansion to preferring the unsplit positive root at most once (ties allowed). Unbounded-output counts can be reported symbolically when B^p is enormous; the bounded-budget algorithm below caps all expansions at the permitted budget.

### Exact interval algorithm for one root

Let I_p=(B^p-1)/c. Denote by R_p([L,U]) the minimal price of the greedy depth-first prefix of a height-p root over integer t in [L,U] subset [0,I_p]. This is also the optimum over all free-token representations in that count interval, by §21. If [0,I_p] is the full interval, (1) is the endpoint answer. For an empty or invalid interval reject; for U=0 or p=0 return the root if allowed.

If t>=1, the root is split and its B child trees are visited sequentially. Put J=I_(p-1), X=phi(p-1), Y=B^(p-1)phi(0). After completing j children and spending s carries in the next child, t=1+jJ+s, 0<=j<=B-1 and 0<=s<=J. Boundary times may admit two equivalent descriptions. The price minimum on the portion of the interval lying in this child block is exactly

    j Y+(B-j-1) X + R_(p-1)(intersection of [L,U]-1-jJ with [0,J]).  (3)

Include root cost phi(p) if L=0. For p=1 only t=0 or1 is possible, tested directly. For p>1 the requested interval intersects a consecutive set of child blocks. At most its first and last are partially covered. Every complete block can use (1), so its minimal price is affine in j; the minimum across any consecutive collection of complete blocks is attained at one of its endpoints. Thus evaluate at most two partial child calls and two complete-block boundary values, choosing the minimum and carrying a witness t if requested. Once an interval has split into a left suffix and right prefix, each has only one further partially covered child; recursion branches at most once into two active boundary paths. This handles arbitrary lower and upper carry caps, not only prefixes.

For the simpler at-most U partial root, 0<U<I_p, set q=floor((U-1)/J), s=(U-1) mod J. The equivalent single-branch formula is

    R_p([0,U]) = min(
       phi(p),
       B X + min(0,q*(Y-X)),
       q Y+(B-q-1)X + R_(p-1)([0,s])
    ).                                                       (4)

The middle term covers every fully traversed child block by its better endpoint. A prefix need not minimize at root-only or at U: B=2 and phi(e)=e with p=4, U=9 has initial price 4 and final-at-9 price 4 but an intermediate price 3 at t=8. Thus the interval recurrence is necessary, not a purely endpoint rule for an incomplete prefix.

### Sparse jump and global interval

When p is very large compared with U use the same capped subtree sizes as §21. Let H be the least integer I_H>U; while current height exceeds H, the initial descent visits only first children. It lasts for u=min(U,p-H) steps before the usual short recursion can resume. At depth s<=u its total root price is

    C(s)=phi(p-s)+c sum_(j=p-s)^(p-1) phi(j).

The increments C(s+1)-C(s)=w_(p-s-1) are nonincreasing as s increases, so C is discretely concave. On any integer subinterval of this chain its minimum is attained at an endpoint. For the portion of the requested interval beyond u, add the accumulated untouched sibling price c sum_(j=p-u)^(p-1)phi(j) and recurse at height p-u with carry interval shifted by u. If U exhausts the chain, the endpoint rule alone solves it. This jump uses interval sums of phi rather than enumerating the run, and leaves height O(log(U+1)). The two boundary paths described above consequently have only logarithmically many remaining levels. Any needed full subtree with price Y is only evaluated if that subtree is traversed within U, so its size is O(BU) and has polynomial bit length.

For the full sparse N, process original root groups by increasing exponent as in §21. Each group of d_p identical roots has d_p consecutive blocks of length I_p (zeros need no splits), with affine change per completed root Y_p-phi(p), Y_p=B^p phi(0). The requested interval [L,U] intersects a sequence of groups; for any consecutive range of completed whole roots the minimum is at one of its endpoint states, by (1) and the linear baseline change. Only the first and last partially covered roots need calls to (3); if both endpoints lie in the same root, make one interval call. The rest of the original digits remain untouched, and the cumulative cost shifts are known from the complete-expansion counts. Use capped I_p recurrence and integer division to locate the two boundary roots, without expanding their trees or enumerating d_p individual roots. Compare all group endpoint candidates within the interval and the partial-root results. This returns an actual feasible t and hence an optimal compressed raw representation via §21.

For supplied affine rational price phi, interval sums of phi are arithmetic-series values and exact comparisons use polynomial-bit-size integers; the whole procedure uses polynomial work in the bit length of B,L,U and sparse exponent positions and the number of occupied digits, even for enormous U. For other prices the same exact recurrence works if their individual values and interval sums can be compared and manipulated in the chosen representation; no arbitrary real-price evaluation complexity is asserted.

**Scope and use.** A raw token-count allowance is a real resource constraint in many supplied arithmetic-tree templates where the expansion size or a carry budget is controlled. The exact cost/occupancy/majorization results of §§17–21 now extend to arbitrary count intervals without assuming the optimum uses the most carries. In a fixed tree model these free-token prices are certified relaxations; attaining them does not by itself establish a particular prescribed factor or additive tree. No fixed-exponent computation is needed.

**Exact controls.** Independent atomic lowest-exponent reverse splits enumerated every prefix for B=2..4, p=1..6, and affine integer prices e,3e+1,e+2 plus e^2 and 2^e for B>=3 (all satisfy monotone carry weights). All 12,243 one-root prefix comparisons and 34,793 whole-N prefix comparisons (N=1..100) matched (4) and complete-root endpoint grouping. Also 6,240 independent interval queries, chosen at varied interior ranges of these full one-root sequences, matched (3) and the affine complete-block endpoint rule. Replay by enumerating the atomic split sequence, storing price at each step, comparing its minimum on the selected interval to the recursive endpoint/partial-block formula. The sparse jump is proved by concavity of the exact step increments; no numerical target frontier is solved.


## 23. Directed carry exchanges and exact two-radix token-count feasibility (31 December 2026)

**Overlap audit at `cbdf2bde4a70306ff4bad91ee113b4b817d649c2`.** Read THEORY.md, arithmetic-trees/index.md, gate §§16–22, general-tree-state-and-feasibility §§1,24–27, structural-divisibility/reconstruction and weighted normal-form. Section 16's variable-radix majorization treats an abstract fixed number of carries and explicitly does not impose the different raw token-count increases at different positions. Sections 17 and 21–22 solve the prescribed-output optimizer and nested profiles in a **common** radix. The following is a strict extension to genuinely mixed-radix output, gives a directed feasible exchange path, then uses it to close joint carry-count/raw-count feasibility when just two radix values occur in monotone order. It is a free-token representation theorem and not a claim about arbitrary gate costs or ordinary literal-one integer complexity.

### Prescribed output in a mixed radix

Fix integers B_0,...,B_h>=2, place values R_0=1, R_(e+1)=B_e R_e, and specified digits 0<=d_e<B_e with d_h>0. Let N=sum d_e R_e and D=sum d_e. In a multiset of place-value tokens representing N, denote raw multiplicities a_e and outgoing carries q_e, with q_(-1)=q_h=0. Then

    a_e = d_e+B_e q_e-q_(e-1),
    q_(e-1) <= d_e+B_e q_e,
    U_e=floor(N/R_(e+1)),   q_e<=U_e,
    T=sum q_e,   P=sum a_e=D+sum_(e<h)(B_e-1)q_e.

The caps obey U_(e-1)=d_e+B_e U_e, and U_h=0. Feasible carry profiles of total T exist for every integer 0<=T<=sum U_e. With incoming k at position e the minimal permissible outgoing count is ell_e(k)=max(0,ceil((k-d_e)/B_e)), and the all-cap profile gives the largest suffix mass. As in §17, any intermediate integer suffix mass is attained by increasing the latest count below its cap by one at each step, preserving both adjacent inequalities. This proof works without identical radices.

For fixed T choose the largest feasible first count, recursively, using the suffix minimum from ell and the fixed suffix-cap sum. The proof of §17 (subtract the first price weight, use monotonicity of the suffix infimum by decrementing its first positive count, then enforce the incoming lower bound) gives a unique **prefix-dominating** profile g(T): every feasible q satisfies sum_(i<=j)q_i<=sum_(i<=j)g_i. The proof uses only the interval property and monotonicity of ell, not a constant radix. Equivalently g minimizes every nondecreasing linear carry-price vector. The first feasible maximum increases by at most one as T increases by one, by the strict integral increase of q+minimum_suffix_mass(q). That maximum is independent of the incoming requirement when it is feasible. The same induction as §21 therefore gives g(T+1)=g(T)+one unit at a single position. Computing g uses the dense bit-size binary-search algorithm of §17 with the respective B_e in each recurrence. We do not assume that changing T by one changes the raw token count by a constant.

There is also a prefix-minimal profile v(T): fill the counts to caps beginning at e=h-1 and proceeding downward until total T is reached. It is feasible, since each increased predecessor has its successor already full, and all lower unfilled predecessors are zero. Its prefix sums equal max(0,T-sum_(i>j)U_i), the lower bounds on every feasible profile's prefix. It too is nested by a unit as T increases. Thus it maximizes all nondecreasing carry-price vectors.

### Directed exchanges

For any feasible q of the fixed total T there is a path to g using at most T moves of the form

    q_i <- q_i+1,   q_j <- q_j-1,   i<j,

every intermediate profile feasible. Moreover the increased coordinate is a current deficit relative to g, and the decreased coordinate a current surplus. This is not an assertion that all adjacent single-step transfers work; nonadjacent transfers are essential.

Proof. If q differs from g, take any deficit i. If increasing q_i by one violates its next-digit constraint, then q_i+1>d_(i+1)+B_(i+1) q_(i+1). Feasibility of g and g_i>=q_i+1 imply g_(i+1)>q_(i+1), so advance the chosen deficit to the next position. Repeating reaches a deficit whose increment does not violate the following constraint; this must occur before the terminal q_h=g_h=0. Its own upper cap permits the increment because q_i+1<=g_i<=U_i. Prefix dominance and equality of totals ensure there is some surplus strictly after this chosen i: otherwise all prefix differences after i would remain positive, contradicting total equality. Let j>i be the first such surplus. Then q_(j-1)<=g_(j-1) (and if j=i+1 the incremented predecessor q_i+1 still satisfies that inequality). Since q_j-1>=g_j, feasibility of g gives

    q_(j-1) (after possible increment) <= g_(j-1)
                 <= d_j+B_j g_j <= d_j+B_j(q_j-1).

Thus decrementing q_j is compatible with its predecessor, and only loosens its following constraint. All unchanged constraints remain valid. This moves two coordinates toward g and reduces L1 distance by two. The path terminates in at most half the initial distance, <=T. It decreases every nondecreasing linear carry-price objective throughout. In general the coordinates cannot be restricted to adjacent positions: for common radix two and final digits (0,1,0,1), the total-one profile with its carry at e=2 cannot be moved to the optimal e=0 using only feasible adjacent exchanges.

### Exact raw token counts for two monotone radix values

Assume the carry radices B_0,...,B_(h-1) are nondecreasing and use only two distinct values b_lo<b_hi. Write c=b_lo-1, Delta=b_hi-b_lo. For any given total T define

    P_min(T)=D+sum (B_e-1) g_e(T),
    P_max(T)=D+sum (B_e-1) v_e(T).

These are exact extrema of raw token count because the weights B_e-1 are nondecreasing. Furthermore the **entire** feasible raw count set at this T is

    { P : P_min(T)<=P<=P_max(T),
          P≡D+c*T mod Delta }.                              (1)

Every profile has this congruence, and the directed path from v to g has raw count increments either 0 or -Delta (moving a unit from a high-radix position to a low-radix one), so it hits every displayed value. This supplies the missing mass constraint beyond §16's abstract carry majorization. In any ordering of just two radix values, the raw counts still form a full arithmetic progression between their true extrema: both exact extremizers connect by exchanges through g, and each move changes count by 0 or +/-Delta. The monotone ordering is essential for obtaining those extrema by the two simple prefix profiles.

For arbitrary nondecreasing radices the same path shows successive attainable raw counts at fixed T are separated by at most max B_e-min B_e, and one has the common congruence modulo gcd_e(B_e-B_0). It does NOT follow that all intermediate congruent counts occur if three or more values appear. Example carry radices (2,4,7) with a final digit one at positions 1,2,3 and no digit at zero: at total one there are exactly three possible split positions, so raw count increments are {1,3,6} despite gcd of their pair differences equal to one. This demonstrates why independent mass/carry relaxation alone is insufficient in general.

### Polynomial bit-size decision for a prescribed raw count

Suppose the carry radices are two-valued nondecreasing as above, but T is *not* prescribed. Both P_min(T) and P_max(T) strictly increase with T, since g and v are nested by a single unit with positive coefficient B_e-1. Hence the total-carry values for which the interval in (1) contains a prescribed P form an integer interval

    T_lo=min {T:P_max(T)>=P},
    T_hi=max {T:P_min(T)<=P},

intersected with [0,sum U_e]; empty if either endpoint does not exist or T_lo>T_hi. Find the endpoints by binary search and the exact dense profile calculations. Feasible T values are exactly that interval intersected with the elementary linear congruence

    c*T ≡ P-D mod Delta.

Solve it by gcd and modular inversion (if Delta=1 there is no restriction). This is polynomial in the dense mixed-radix input bit length and log(P+1), since U_e and total cap have O(log(N+1)) bits in the conventional radix input representation. If the radices are constant, use the simpler exact condition P=D+cT. If h=0 the only representation has P=D and T=0. Optional carry-count bounds intersect the same interval, so minimizing or maximizing T subject to raw P and a carry cap, or any linear objective of T at fixed P, is equally decidable. The exchange path gives an explicit realizing profile at a feasible T, but the path may have length proportional to numerical T; polynomial-bit witness generation for arbitrary two-radix resource inputs is not claimed here.

This theorem connects the carry-count state to the actual declared token-count resource rather than discarding mixed-radix dependence. In a supplied tree synthesis it remains an exact representation relaxation, with any additional block/gate/valuation constraints imposed separately.

**Exact controls.** Enumerated all bounded mixed-radix profiles for digit menus with radices (2,2,3,3),(2,3,3,3),(2,2,4,4),(3,3,4),(2,2,2,2),(2,3,4),(2,4,5),(3,2,4), varying every digit with positive highest digit. All 17,099 profile dominance checks and 35,428 directed exchanges were exact, with nonnegative reconstructed multiplicities after each exchange. All 8,032 two-valued fixed-T progression checks and 4,851 prescribed-P feasibility comparisons matched full sets. Replay by enumerating q_h=0 and then q_(e-1)=0..d_e+B_e q_e backwards, bin by sum q; compare the lexicographic maximum with every prefix and follow the stated exchanges, compute counts D+sum(B_e-1)q_e and compare their sets against (1). The finite controls check the exchange and interval mechanism, not numerical complexity of a particular exponent.


## 24. Exact block-mass states and the mixed-radix complexity boundary (31 December 2026)

**Overlap and literature audit at `b574e830eefe8267efb70238addf2648d211c57b`.** Read THEORY.md, arithmetic-trees/index.md, gate §§17,21–23, general-tree-state-and-feasibility, structural-divisibility/reconstruction and weighted normal-form. Section 23 gives exact polynomial-bit decision for two monotone radix values but its exchange-path witness can take numerical T steps. It also gives a bounded-gap obstruction for larger menus but not a computational hardness theorem. The following proves a concise exact block-total state and *polynomial-bit witness* for the two-value result, and gives an NP-completeness boundary if the number of distinct monotone radices is allowed to grow. The classical input is [Karp, Reducibility Among Combinatorial Problems (1972), “Knapsack” zero-one exact sum formulation](https://sites.cc.gatech.edu/classes/AY2010/cs6505_spring/lectures/karp.pdf). The digit-to-coin reduction below is independent; these results concern the declared mixed-radix free-token problem only, not the complexity class of ordinary literal-one integer complexity and not P versus NP itself.

Use §23's digit vector d_e, place radices B_e, carry profile q_e with q_(-1)=q_h=0, caps U_e and relation q_(e-1)<=d_e+B_e q_e. Partition the carry positions 0,...,h-1 into any prescribed contiguous nonempty blocks. For each block prescribe its carry total T_j. Raw total P is fixed by these block totals when each block has a constant radix. More than two blocks are allowed, and the radices need not be monotone for the block-state theorem.

### Exact outgoing boundary state

For a block [a,b] and given incoming k=q_(a-1), define the componentwise minimal forward counts

    l_(a-1)=k,  l_i=max(0,ceil((l_(i-1)-d_i)/B_i)), a<=i<=b.
    m=sum_(i=a)^(b-1) l_i, v=l_b.

For a proposed outgoing s=q_b, recursively compute the backward prefix caps

    u_b(s)=s,   u_(i-1)(s)=d_i+B_i*u_i(s).

Each u_i(s) has integral affine form C_i+L_i s. Their sum over the block including s itself is A(s)=C+L s with L>=1. If v<=s<=U_b, the minimum block carry mass is m+s and the maximum is A(s). Every integer in between is attainable. Indeed the minimum uses the forward lower counts except the stipulated final s. The backward caps respect the incoming constraint because s>=l_b and successive backward application preserves dominance over the forward minimum. To realize any intermediate total start at that minimum profile and increase the latest available predecessor up to its backward cap, spending as much remaining total as possible at once. If more budget remains its successor is now at cap, and the following inequality permits the next full increase. This gives the same interval property as §17 but with both endpoints fixed, and uses at most b-a bulk updates rather than numerical individual transfers.

Consequently, for block total T the least feasible outgoing count is the explicit candidate

    s_min=max(v,0,ceil((T-C)/L)),

and the block is feasible exactly when

    s_min <= min(U_b, T-m).                                  (1)

If not, no higher s works. For a feasible block choose its least outgoing boundary and reconstruct within the fixed total by the bulk cap procedure. This state is monotone in k: increasing the incoming lower requirement only reduces the set of feasible profiles and cannot decrease the least outgoing count when feasible.

Process all blocks in increasing order using the least boundary (1), starting k=0. This is a complete exact decision and witness algorithm for the **entire prescribed block-total vector**. To justify the sequential choice, compare an arbitrary global feasible profile: inductively the chosen incoming at each block is no larger than the competing incoming. The competing block remains feasible under a weaker incoming lower constraint, so (1) succeeds and its least outgoing is no larger than the competing one. At the final block the cap U_(h-1)=d_h ensures terminal q_h=0 is valid. Conversely the block witnesses glue because the prescribed outgoing is used as the next incoming. All actual raw multiplicities a_i=d_i+B_i q_i-q_(i-1) are therefore nonnegative and have the required value and block totals. The caps, affine coefficients, forward recurrence, single ceiling division and bulk witness use O(h) big-integer operations for the whole dense input, with sizes polynomial in the bit length of the digits, radices and specified totals. No numerical iteration in the carry mass is required.

This also completes the two-valued monotone result of §23 at the witness level: for fixed feasible (T,P), the high-radix block must have carry total Y=(P-D-(b_lo-1)T)/(b_hi-b_lo), and the low block total is T-Y. These are integers by the progression theorem. The present block algorithm returns the corresponding actual profile in polynomial bit complexity. For variable T, pick any T in the binary-searched interval and congruence class of §23, then use these two block totals. More generally for arbitrary monotone k-valued radices and a given vector of per-radix carry totals, (1) is an exact polynomial test; choosing those totals from a single aggregate weighted sum, however, has the following genuine hardness boundary.

### NP-completeness with an arbitrary monotone radix menu

Consider the dense mixed-radix decision problem: radices B_0<=...<=B_(h-1) binary-encoded, canonical output digits d_0,...,d_h, specified total carries T and specified raw token count P. Decide whether some nonnegative raw multiplicities represent that output with these two resources. Even under the restriction that every digit equals T and every carry radix is greater than T, the problem is NP-complete when the number of distinct radices is unbounded.

Membership in NP: a carry profile q of length h+1 with q_h=0, nonnegative integers, sum q=T, weighted mass P-D=sum(B_e-1)q_e and inequalities q_(e-1)<=d_e+B_e q_e is the resource certificate. Every component is <=T, so all tests and certificate size are polynomial in binary input. The checked profile reconstructs raw tokens exactly; it is not an approximate arithmetic evaluation.

For hardness start from positive-integer SUBSET SUM a_1,...,a_n with target W>=0. Choose an integer marker base M>max(n*max a_i,W,n). Introduce two positive coin weights for each item i=1,...,n:

    c_i^no = M^i,
    c_i^yes = M^i+a_i.

Let C_target=sum_(i=1)^n M^i+W. Sort the 2n coin weights into nondecreasing order c_e, make carry radices B_e=c_e+1 for e=0,...,2n-1, and choose B_(2n) at least the last radix. Set all 2n+1 digits d_e=n, total T=n and P=(2n+1)n+C_target. These are valid canonical digits since B_e>n. Any nonnegative integer profile q_0,...,q_(2n-1) of total n automatically satisfies all adjacent inequalities: every q_(e-1)<=n=d_e, including the final terminal position. Thus the carry constraints impose no additional restriction, and the target raw mass is precisely the unbounded-choice exact cardinality coin equation

    sum_e q_e c_e=C_target,   sum_e q_e=n.

Under this total-count cap the low base-M digit sum of selected a_i is <=n*max a_i<M, so carries into marker positions cannot occur. The count in each marker position is <=n<M, so carries between markers are also impossible. Every marker digit of C_target is exactly one. Therefore q_i^no+q_i^yes=1 for each item: each original item was chosen once as yes or no. The low digit equation is exactly sum_i q_i^yes a_i=W. This proves both directions of the reduction. The coin weights and radices have binary size O(n log M) each, and there are 2n of them; all other inputs have polynomial size as well. Thus the reduction is polynomial and maintains monotone radices and identical digits. It uses large radix values from the source instance; no strong-NP-hardness claim is made.

The contrast with §23 is mathematically precise: two constant radix blocks admit exact polynomial bit-size decision **and witness**; allowing the number of monotone radix types to grow gives NP-completeness of the joint resource problem despite trivial local carry inequalities in this construction. This does not settle the fixed-k or bounded-radix intermediate regimes, or imply NP-hardness of a classic integer-complexity evaluation. It shows that unrestricted resource merging cannot in general be reduced to a universal interval or greedy scalar price test.

**Executed exact controls.** Enumerated all mixed-radix carry profiles for (2,2,3,3),(2,3,4,5),(3,2,3,2),(2,2,2,2,2), all canonical digit vectors of those lengths with positive highest digit, and every contiguous block segmentation. Compared all possible block-total vectors (including values just above each maximum) against (1) and the bulk witness. All 446,293 decisions matched; every one of 107,376 feasible witnesses was reconstructed with correct mass and adjacency. For the reduction, generated 400 independent subset-sum fixtures with n=1..5, compared exhaustive zero-one subsets with exact all-nonnegative-cardinality tagged coin assignments, and all matched (108 positive instances). Replay the first by enumerating q_h=0 and all q_(e-1) in [0,d_e+B_e q_e], binning the total vector for each segmentation, then checking (1) and the reconstructed profile. Replay the reduction by enumerating the n choices across 2n tagged weights and checking the target exact sum. No fixed dyadic or ordinary integer-complexity calculation.


## 25. Exact resource-refined M-ary partition counting and the single-resource hardness boundary (31 December 2026)

**Overlap and primary-literature audit at `ace6690a56ff8da7fc9a54fe8e23272bdeec8a73`.** Checked THEORY.md, both topical indexes, the joint gate/face envelope, gate §§17,19–24, general-tree-state-and-feasibility, structural-divisibility/reconstruction and weighted normal-form. The unlabelled partition interpretation in §20 is equivalent to the classical radix-partition model. Section 24 proves decision hardness with *both* a carry total and a raw count, but does not establish the complexity of counting representations or of prescribing raw count alone. The following is a strict extension of §24, with an exact resource-refined transfer and pseudopolynomial upper bound.

| Primary source | Comparison |
| --- | --- |
| [Błażej Żmija, High order congruences for M-ary partitions, Period. Math. Hungar. 89 (2024), 155–167, definition and Theorem 1.3](https://doi.org/10.1007/s10998-024-00579-0) | His part sizes are prefix products of radices, exactly our free mixed-radix token alphabet. His congruence concerns the unrestricted partition number, not the two-resource coefficient isolated here. |
| [Gerardo Berbeglia and Geňa Hahn, Counting feasible solutions of the traveling salesman problem with pickups and deliveries is #P-complete, Discrete Appl. Math. 157 (2009), 2541–2547, Theorem 4](https://doi.org/10.1016/j.dam.2009.03.003) | Theorem 4 proves #Subset Sum complete by a parsimonious reduction from #3-SAT. The resource encoding below is our independent number-preserving reduction from that counting problem. |

### Exact joint coefficient transfer

Retain §23's notation: h carry positions, arbitrary binary-encoded radices B_e>=2, canonical digits d_0,...,d_h, D=sum d_e, c_e=B_e-1 and profile q_(-1)=q_h=0 with q_e>=0 and q_(e-1)<=d_e+B_e q_e. This is the unlabelled partition model with allowed parts 1,B_0,B_0 B_1,...,product_(e<h) B_e. Each raw multiset gives one profile and conversely a_i=d_i+B_i q_i-q_(i-1); the final a_h=d_h-q_(h-1). Thus we count multiset descriptions, not carry schedules or syntactic trees. The two resources are total T=sum q_e and raw excess W=P-D=sum c_e q_e.

Assume h>=1 (h=0 has only the canonical multiset). Fix T and W, let c=min c_e, define E=W-cT and b_e=c_e-c>=0. Negative E gives zero; otherwise let F_e(q,t,z) count prefixes through carry position e whose final q_e=q, partial total t and partial shifted excess z=sum_(i<=e) b_i q_i. Initialize F_(-1)(0,0,0)=1 and all other states zero. Then exactly

    F_e(q,t,z) = sum_(0<=k<=min(T,d_e+B_e q))
                       F_(e-1)(k,t-q,z-b_e q).                 (1)

Negative indices and indices outside t<=T,z<=E vanish. The answer is sum_(q<=min(T,d_h)) F_(h-1)(q,T,E). Equation (1) follows by the unique preceding profile and the single local carry inequality; the terminal condition is exactly q_(h-1)<=d_h. It is valid without monotone radices and retains multiplicities even when distinct prefixes merge into the same state. The shifted weight can also be chosen as b_e=max c_i-c_e with E=(max c_i)T-W: use the smaller nonnegative shifted excess, or reject if either is negative. This is useful for near-extremal raw-count budgets.

For each fixed previous (t,z), take cumulative sums in k. Every transition in (1) is one cumulative-array access, so a whole transfer uses O((T+1)^2(E+1)) additions/accesses for each position, or O(h(T+1)^2(E+1)) total, with two layers of that size. A single stored coefficient has at most O(h log(T+1)+1) bits, since each of h profile entries is <=T. The computation gives **exact counts**, not a heuristic search. Its output can also be used for exact unranking: at the terminal state choose q with its count as block length, then choose each preceding k from the corresponding cumulative counts, subtracting whole preceding blocks from the given rank. Each integer rank between zero and count-1 determines one profile, by induction on remaining positions; storing the layers suffices, and a uniform rank therefore samples a uniform unlabelled representation.

### Raw count alone

If T is not specified, use W instead of shifted excess and omit t entirely. Put Q=floor(W/min c_e) (reject negative W). The exact recurrence is

    G_e(q,w) = sum_(0<=k<=min(Q,d_e+B_e q)) G_(e-1)(k,w-c_e q),

with G_(-1)(0,0)=1, output sum_(q<=min(Q,d_h)) G_(h-1)(q,W). The bound on Q follows from positivity of all carry charges. Prefix sums cost O(h(Q+1)(W+1)) additions/accesses and O((Q+1)(W+1)) working memory, with count bit size O(h log(Q+1)+1). Both versions are pseudopolynomial, not polynomial in arbitrary binary-encoded W,T. In particular the decision problem has a pseudopolynomial algorithm, including with arbitrary radix order. Thus the NP-completeness result below is weak in the usual numerical-parameter sense; strong NP-hardness for bounded numerical resource/radix data would imply P=NP. No claim about fixed-cardinality radix alphabets of size >=3 follows.

One can read the same recurrence as coefficient extraction from a finite product of transfer matrices indexed by incoming and outgoing carry count, with matrix entry 1_(k<=d_e+B_e q) x^q y^(c_e q). The boundary vectors are delta_0 at input and 1_(q<=d_h) at output. Section 20's separated-cluster count gives a different sharp extremal formula for constant radix and fixed carry budget; the present transfer handles arbitrary gaps, repeated digits, unequal radices and two distinct budgets.

### Parsimonious completeness even without a fixed carry total

For unrestricted monotone binary radix menus, counting these partitions for a prescribed raw count P alone is #P-complete (and testing nonzero count is NP-complete). This holds even for instances with all canonical digits identical, every radix distinct and greater than that digit. The two-resource counting version is likewise #P-complete.

Proof: take a positive-integer Subset Sum instance (a_1,...,a_n; target L>=0) with n>=1. Choose M>max(n max a_i,L,n), H=M^(n+1), and modify the tagged coins of §24 to

    c_i^no=H+M^i,    c_i^yes=H+M^i+a_i,
    W=n H+sum_(i=1)^n M^i+L.

Sort the 2n coins, set carry radices B_e=c_e+1, and d_e=n for all 2n+1 positions. The last radix (if needed) can be chosen strictly larger than all others. Choose P=D+W; do not specify T. All coins are distinct, because a_i>0 and consecutive marker intervals are disjoint, and all B_e>n. If a profile realizes raw excess W, the total count S=sum q_e is automatically <=n: every coin is >=H and W<(n+1)H. For S<=n the low digit sum is <=n max a_i<M, and each marker digit sum <=n<M; there are no carries among the digits through the H place. Uniqueness of base-M expansion forces S=n, q_i^no+q_i^yes=1 for each item, and sum_i q_i^yes a_i=L. Conversely a subset of sum L determines exactly those profile components, all 0 or 1, and every adjacent inequality holds since d_e=n. All numbers have polynomial binary length. The two assignments are inverse, so the reduction preserves the **number** of solutions, not only their existence. Adding the constraint T=n does not change this number, proving the joint version too.

Membership in #P: when W>=0 every q_e<=W, giving a fixed-width binary certificate with one string per profile. Verify the h adjacency inequalities, terminal state and weighted excess in polynomial time, also checking T if specified. No separate choices of carry order are represented in the certificate. Berbeglia–Hahn Theorem 4 supplies #P-hardness of the source; Karp's decision subset-sum reduction supplies NP-hardness. This closes a limitation in §24: the hardness is not caused merely by imposing two simultaneous counts. Even the one-resource raw-count slice is hard in unrestricted radix menus, while the low-dimensional monotone case of §23 is exactly decidable in polynomial bit complexity.

**Exact controls and replay.** A deterministic unsigned 32-bit LCG (seed 31122026; update s=1664525s+1013904223 mod 2^32; output s mod limit) generated 240 menus: h=1+rnd(5); h radices 2+rnd(6); lower digits rnd(B_e); highest digit 1+rnd(3). Enumerated profiles independently backwards from q_h=0, choosing each q_e in [0,d_(e+1)+B_(e+1)q_(e+1)] and pruning only if both t>7 and w>12; bounding w by max(12,7 max B_e) is safe for all tested states. The joint table at t<=7 (all w<=t max c_e) matched all 33,616 coefficients, and the one-resource table for w<=12 matched 3,120 coefficients. The backward enumeration visited 23,170 full profiles in their union. For the reduction continue the LCG for 250 fixtures: n=1+rnd(5), a_i=1+rnd(9), L=rnd(1+sum a_i). Enumerate all subsets, then all multiplicities in the sorted tagged coin list with remaining excess nonnegative and total <=n. All 250 exact counts matched (137 positive instances; 181 solutions in total). Replay transfers by direct prefix sums using (1) and its one-resource form; use arbitrary-precision counters and marker arithmetic. No fixed target, dyadic solver or intrinsic integer-complexity bound is claimed.


## 26. Independent block-prefix optimizers and polynomial feasibility for three monotone radices (31 December 2026)

**Overlap audit at `7f5f67adb978603a4fac85bf01495df0979d42d4`.** Checked THEORY.md, both topical indexes, gate §§17,21–25, canonical general-tree-state-and-feasibility, structural-divisibility/reconstruction and general-weighted-formula-normal-form. Section 23 proves one-block mixed-radix prefix dominance and two-value feasibility; §24 proves fixed vector block feasibility and NP-completeness with an unbounded radix alphabet; §25 gives exact pseudopolynomial counts. The fixed-three monotone regime was explicitly unresolved in §24. The following resolves it in polynomial *binary* input size by independent block boundary states. It also gives a weighted optimization transfer conditional on prescribed block totals. This is a structural theorem for the declared mixed-radix representation relaxation, not a claim for intrinsic ordinary integer complexity.

### Independent blockwise prefix maxima

Use the canonical digits d_e, radices B_e, caps U_e and nonnegative profile q_e of §§23–24. Partition carry positions into any contiguous nonempty blocks J=[a,b]. For a fixed total t in [0,sum_(i in J) U_i], temporarily ignore the incoming requirement from the previous block, i.e. set incoming k=0. Retain the terminal cap q_b<=U_b and all internal inequalities. Let G_J(t) be the lexicographically maximal profile on this truncated block with total t.

The one-block prefix and nesting arguments of §23 apply without modification: the minimum suffix mass is obtained by the forward ceiling recurrence, the upper caps obey U_(i-1)=d_i+B_i U_i, every integer between minimum and cap mass is attainable, and q_b<=U_b is the endpoint constraint. Equivalently attach a terminal digit U_b at b+1, which need not itself be canonical but imposes exactly the same inequality q_b<=U_b. The proof in §23 uses only the caps/inequalities, not canonicality of this auxiliary terminal digit. Thus for every feasible local profile v,

    sum_(i=a)^j (G_J(t))_i >= sum_(i=a)^j v_i     (a<=j<=b),
    G_J(t+1)=G_J(t)+one unit in one coordinate.           (1)

In particular G simultaneously has **largest first count** and **smallest last count**, including when a=b. Define the two boundary functions

    A_J(t) = d_a + B_a (G_J(t))_a,
    Z_J(t) = (G_J(t))_b.                                 (2)

A_J is the largest allowable incoming count among any locally feasible total-t profiles, and Z_J the least outgoing count. Both are nondecreasing in t by nesting. These extrema are attained by a single local profile, not by incompatible separate relaxations. They can also be obtained without constructing the whole profile: G_a is the largest first q below its cap with q+minimal suffix mass(q)<=t, as in §23; Z_J(t)=max(0,ceil((t-C)/L)) by §24 with incoming zero and backward-cap affine mass C+L s. The full G is computed by successive first-count binary searches on the integer cap interval, propagating local remaining total and minimum suffix. All arithmetic uses polynomial bit length.

**Exact gluing.** For a proposed vector t_1,...,t_k of local block totals, check the local ranges, and then simply check each independent boundary inequality

    Z_(J_j)(t_j) <= A_(J_(j+1))(t_(j+1)),   1<=j<k.      (3)

If a global profile exists, its last count in block j is >=Z_j and its first count in the next block is <=(G_next)_first, so (3) is necessary. Conversely concatenate the independent G_J(t_j). Within blocks their local constraints hold, and (3) is exactly the constraint across the adjacent boundary. The initial and final inequalities hold by the zero initial incoming and terminal cap. Thus the independent concatenation is itself a witness, proving sufficiency. This gives an alternative to §24's sequential least-boundary algorithm, with the additional property that it simultaneously maximizes every global prefix: within-block prefix domination combined with the fixed preceding block totals gives the comparison directly.

Consequently for any carry weights w_e that are nondecreasing *within each block* (they may decrease arbitrarily across boundaries), concatenated G minimizes sum w_e q_e over all global profiles of these totals. To see this, apply summation by parts separately on each block: the objective is w_b t minus sum_(j=a)^(b-1) (w_(j+1)-w_j) prefix_j. A strict increase within every nontrivial block makes the minimizer unique. For a declared raw token price phi_e, its cost is sum d_e phi_e + sum_(e<h)(B_e phi_e-phi_(e+1))q_e; hence take w_e=B_e phi_e-phi_(e+1). This is an exact optimizer whenever those carry price increments are blockwise monotone and the block totals are fixed; no universal assumption on symbolic tree leaf prices is made. In particular with two monotone radices and fixed (T,P), both block totals are determined and the previous decision algorithm now optimizes all such weighted objectives in polynomial bit complexity.

### Three monotone values: an exact interval of Diophantine solutions

Suppose the carry radices are nondecreasing and have exactly three distinct values b_1<b_2<b_3, so there are three contiguous constant-radix blocks J_1,J_2,J_3. The final digit radix does not need to be one of these three. Put c_i=b_i-1, W=P-D, and prescribe total T and raw count P. Required block totals x,y,z satisfy

    x+y+z=T,   c_1 x+c_2 y+c_3 z=W.

Let alpha=c_3-c_2, beta=c_2-c_1, g=gcd(alpha,beta). Eliminating y gives -beta x+alpha z=W-c_2 T. If g does not divide the right side there is no solution. Otherwise use extended gcd to obtain one integer solution (x0,y0,z0), with y0=T-x0-z0. Every integer solution is exactly

    x(s)=x0+(alpha/g)s,
    y(s)=y0-((alpha+beta)/g)s,
    z(s)=z0+(beta/g)s,    s in Z.                         (4)

Intersect the three inequalities 0<=x_i(s)<=sum_(e in J_i) U_e. This is an explicit finite integer interval I obtained by floor/ceiling operations. (Empty intervals reject.) It is the range of locally possible block totals, before cross-boundary tests.

The first boundary test is

    Z_1(x(s)) <= A_2(y(s)),

whose left side is nondecreasing in s and right side nonincreasing. Hence its truth set in I is an initial interval, possibly empty. The second test

    Z_2(y(s)) <= A_3(z(s))

has left side nonincreasing, right side nondecreasing, and its truth set is a final interval. Their intersection is exactly the global feasible parameter set, by (3). It is a single integer interval, with no interior holes. Find each endpoint by binary search using the exact boundary functions (2); perform both searches even if the unrestricted congruence would allow many points. Every point in the final interval yields an actual raw multiset by concatenating G and reconstructing the a_e. This is not a claim that every feasible raw count across three values has the progression property (see the counterexample in §23); it solves the decision/witness problem for a specified P,T by a different monotone parameter.

The number of evaluations of the boundary functions is O(log(2+|I|)), and each evaluation uses ceiling recurrences and binary searches of poly-bit bounded integers. The cap sizes and |I| have binary length polynomial in that of the dense digit/radix data and P,T. Hence joint feasibility and witness construction with **three monotone radix values** are in P. Cases of one or two values remain as in §§23–24. Any objective linear in block totals, including a charge constant on each of the three blocks, is affine in s and is optimized by the appropriate endpoint of the feasible interval. For blockwise monotone but nonconstant carry weights the concatenation optimizes conditional on each s, not necessarily across s. This leaves four or more distinct fixed radix values and nonmonotone three-value orderings unresolved; it is compatible with §24's arbitrary-alphabet NP-completeness result.

### Why there need not be a simultaneous prefix minimum

The gluing argument relies on the local prefix maximum maximizing incoming capacity while minimizing outgoing count. It cannot be reversed naively. In common radix two take four carry positions and digits d_0=0,d_1=1,d_2=0,d_3=1,d_4=1; fix total one in each block [0,1] and [2,3]. The two feasible profiles (0,1,1,0) and (1,0,0,1) minimize the first and third positions respectively. Any global prefix-minimizing profile would need q_0=0 and q_2=0, hence q_1=1=q_3, contradicting q_1<=d_2+2 q_2. Thus weighted maximization needs extra state; the positive and negative price directions are genuinely different under these resource constraints.

**Exact controls.** Generated 200 three-constant-block menus with starts b1=2+rnd(3), b2=b1+1+rnd(4), b3=b2+1+rnd(5), each block length 1+rnd(2), lower digits rnd(B_e) and highest digit 1+rnd(3); another 100 arbitrary menus had h=2+rnd(5), radices 2+rnd(5), analogous digits and random contiguous cuts (cut if rnd(2) is one or at end). LCG unsigned 32-bit seed 41231, update 1664525s+1013904223 mod 2^32, output s mod limit. For each fixture enumerate every global profile backwards subject to total carries <=min(12,sum U_e). Independently enumerate all bounded local total vectors, construct each local G by first-count binary searches with minimum suffix recurrence, and apply (3). All 115,625 vector decisions matched, with 95,200 feasible reconstructed witnesses; all 521,025 actual profiles passed 2,665,885 prefix dominance comparisons. The nested local state check matched 9,432 consecutive pairs. For the 200 three-value fixtures, group local vectors by (T,W), order by x and check the two opposite monotone boundary tests and contiguity of accepting vectors: all 90,782 checks matched. The caps were not truncated in the local greedy recurrence; only the general-input test total was bounded. These exact controls support the proof, not a fixed numerical exponent verification. The predecessor-minimum counterexample above follows by direct substitution.


## 27. Carry-parameter hardness and exact sparse meet-in-the-middle counts (31 December 2026)

**Overlap and literature audit at `e9121d31bfe0d064766148f0d66276e6b82e6f8f`.** Checked THEORY.md, both topical indexes, gate §§17,20–26, canonical general-tree-state-and-feasibility, structural-divisibility/reconstruction and weighted normal-form. Section 17 localizes bounded carries in sparse gaps; §20 counts separated common-radix clusters; §§24–25 prove NP/#P-completeness and pseudopolynomial resource transfer; §26 handles three monotone radix values in polynomial binary time. In contrast the question here is parameterization by a *small numerical carry count*, with arbitrarily large binary radix costs and an unbounded alphabet. Primary comparison: [Abboud, Lewi and Williams, Losing Weight by Gaining Edges (2014), §4](https://arxiv.org/abs/1311.3054) proves the clique/vector-sum reduction and bounded-integer k-SUM W[1]-completeness; the vertex/edge tagging argument below uses that classical mechanism, not a new graph-theoretic hardness result. [Downey–Fellows, Fixed-Parameter Tractability and Completeness I](https://doi.org/10.1137/S0097539792228228) supplies Clique hardness; [Flum–Grohe, The Parameterized Complexity of Counting Problems](https://doi.org/10.1137/S0097539703427203) supplies the corresponding #Clique counting framework. The new results in the project's representation model are the carry-parameter reduction, an exact pivot-based half-exponent algorithm, and explicit joint-parameter tractability. No claim about an arbitrary formula class's intrinsic optimum follows.

### Hardness when only the carry budget is small

For joint resource feasibility with total carries T and raw excess W=P-D, parameterized by T alone, the problem is W[1]-hard even with strictly increasing radices and identical canonical digits greater than or equal to every possible individual carry. Exact counting is #W[1]-hard under parameterized counting reductions. For a raw-count-only instance the same respective hardness holds with parameter Q=floor(W/min_e(B_e-1)), an explicit upper bound on total carries. These are hardness assertions, not W[1]-membership or completeness claims for unrestricted binary inputs.

Proof: use a k-colored graph with k>=2, with one vertex to be chosen from each color and an edge required between every pair. Set T=k+binom(k,2). Label vertices within each color by distinct positive integers at most n (n may be the largest class size). Introduce T marker coordinates, one for each vertex color and each unordered pair of colors, and k(k-1) incidence coordinates, one for each end of each pair. Assign a nonnegative vector to every choice:

* a vertex v of color i and label l: put 1 at the marker for i and l at all incidence coordinates belonging to end i;
* an edge between colors i,j with endpoint labels l_i,l_j: put 1 at the marker for pair {i,j} and n-l_i, n-l_j at its two incidence coordinates;
* all other coordinates are zero.

The target has one at every marker and n in every incidence coordinate. Convert vectors to nonnegative integers by a common base M>T max(n,1). Let H=M^(number of coordinates), and add H to each resulting coin c. Let W=T H+encoded target vector. Every coin is distinct: markers separate groups, and within a group the vertex label or the two edge labels distinguish the vectors. A simple graph is used so no parallel duplicate choice is needed. The lower target is <H. Any multiset summing to W has at most T coins, since every coin>=H. With that bound all coordinate sums are <M, so no base-M carries occur. The H place then forces the number of coins exactly T; the marker place constraints force one vertex per color and one edge per pair, even though repetitions of any coin were initially permitted. Incidence constraints force the chosen edges' endpoints to be precisely the chosen vertices. Thus the multiset is equivalent to the colored clique, bijectively.

Sort the coins, make B_e=c_e+1 at their associated carry positions, use all final digits d_e=T (including top digit) and choose the final auxiliary radix >T if needed. Then every possible realizing carry profile has q_e<=T and the local inequalities q_(e-1)<=d_e+B_e q_e are automatic because d_e=T. Conversely every selected multiset of T coins is such a profile. The raw excess W realizes exactly those clique choices. The additional T constraint is redundant in this construction, and Q=floor(W/min c_e)<=T. The bit length of each coin is O(k^2 log(Tn+1)), and the number of positions is polynomial in the colored graph input. Thus parameterization by T, or by Q alone for raw count, inherits the stated hardness. For ordinary k-Clique form k color copies of the vertex set with cross-color edges for distinct adjacent original vertices. Each original k-clique gives exactly k! colored cliques, so counting is a parameterized reduction with a computable correction factor; deciding needs no correction. Degenerate empty choices can be rejected directly. The result rules out an algorithm with dependence f(T)*poly(input bit length) for arbitrary radix menus unless FPT=W[1], despite §25's pseudopolynomial algorithm. The small-parameter graph embedding is more restrictive than the unrestricted Subset Sum reduction of §§24–25.

### Exact half-exponent enumeration, without a numerical raw-excess table

For arbitrary binary radix data and prescribed T>=1, there is nonetheless a meet-in-the-middle algorithm for exact counting, decision and witness generation with cost at most

    poly(h,T,input bit length) * binom(h+floor(T/2),floor(T/2)),

using comparably bounded space (memory can be reduced by processing one pivot case at a time). This dependence is an XP bound in T, not FPT in T. It eliminates any direct table of length W and handles arbitrary ordering and huge radix weights. The central trick is to split by a *quantile of the carry multiset*, retaining just one pivot count as a boundary state.

Represent the carry profile q by its sorted list of T position labels with repetition. Set r=ceil(T/2). Let p be the position of the r-th item and v=q_p>=1; L=sum_(e<p) q_e and R=sum_(e>p)q_e. These uniquely satisfy

    L<r<=L+v,    L+v+R=T,
    L<=r-1,      R<=T-r.

Both L and R are <=floor(T/2). Loop over p, v and L satisfying these relations (R is determined). On each half separately enumerate position multisets of the prescribed size, check all local inequalities, and check the respective boundary constraint to/from the fixed pivot. In the left half require initial incoming zero and q_(p-1)<=d_p+B_p v, with absent predecessor set to zero. In the right half require incoming v at its first position p+1 and eventual q_(h-1)<=d_h; when the right half is empty this is the direct constraint v<=d_h. These checks include zero gaps; no positivity assumption about carries at absent positions is made. For each valid half multiset calculate its exact binary weighted excess x or y, using weights c_e=B_e-1, and store the number of profiles at that weight. Then the number of complete profiles for the case is

    sum_x count_left(x) * count_right(W-c_p v-x).

Sort and merge or hash on exact integers. A retained representative per bucket recovers a witness; all counts retain multiplicities. No profile belongs to two cases because the median position, its multiplicity and preceding total are unique, and the two halves determine it exactly. Every valid profile appears, and the boundary checks ensure that each assembled one is legal. For T=0 test W=0; empty carry positions are handled separately. The number of half multisets is at most binom(h+floor(T/2),floor(T/2)), and there are O(h(T+1)^2) cases. Checking one profile is polynomial in dense input length and T; count bit lengths are bounded by O(T log(h+T)+1), using the total number of multisets. Thus the claimed bound holds. If only W is prescribed, sum the answer for T=0..Q, costing at most a polynomial factor in Q times the same bound at Q.

### Two useful joint fixed parameters

1. Let the number of distinct carry charges c_e be j (any order) and prescribe T. A prefix state records the vector u in [0,T]^j of charge-class carry totals and the most recent outgoing carry q<=T. A transition at position e of class i increases u_i by q' and is allowed exactly when q<=d_e+B_e q'. Use prefix sums over the predecessor q as in §25. For each fixed other resource vector, all q' and their corresponding shifted vectors can be considered in O(T+1) cumulative accesses. Thus exact count computation takes O(h(T+1)^(j+1)) additions/accesses, using O((T+1)^(j+1)) states per layer. Finally test sum u=T and sum c_i u_i=W and the terminal cap. Bit lengths are polynomial in input and h log(T+1); the vector index does not depend on numerical W. This is FPT in the combined parameter (T,j), including nonmonotone order, but does not resolve the arbitrary-T fixed-four-radix problem. With raw count alone use Q instead of T and test only the weighted sum.

2. Suppose the input final digits are sparse, with m nonzero positions and possibly enormous binary-encoded heights; radices at queried positions must be accessible from a declared run list or other polynomial-bit representation. By §17's localization argument, valid q_e>0 requires an occupied digit p>e at distance <=T: if all subsequent digits until p are zero, a positive predecessor forces a positive next carry until that digit, consuming at least one carry unit per traversed position. This argument uses B_e>=2 but no common-radix assumption. Hence the union of the backwards windows [max(0,p-T),p-1] contains every potentially active carry, and has at most mT positions. Enumerating position multisets only in that union has at most binom(mT+T-1,T) candidates for m,T>=1, a function solely of m,T. Check adjacent inequalities at all nonzero carries and their immediate successor, including the implicit zeros outside the windows, and compute W from the queried binary charges. This is exact and FPT in (m,T), with no expanded integer N or dense range scan. The same holds for (m,Q) when only W is prescribed. It recovers the sparse-gap principle of §17 but applies it directly to **joint** resource decision/counting in arbitrary radix data; the parameterized hardness above has unbounded digit support. Both joint-parameter schemes allow exact counts as well as witnesses, under the stated representations.

**Exact controls and replay.** LCG unsigned 32-bit seed 501231, update 1664525s+1013904223 mod 2^32, rnd(b)=s mod b. Constructed 90 small colored graphs of alternating k=2,3, with two labels per color, including each potential cross-color edge when rnd(101)<65. The marker/incidence encoding above, with base M=2T+1, was evaluated by exact BigInt arithmetic. Enumerated all nondecreasing coin lists of length <=T with sum <=W, without conditioning on their marker coordinates, and compared target hits against independent enumeration of colored vertex tuples satisfying every edge. All 90 counts matched across 1,038,540 attempted coin-list extensions (79 nonempty graphs, 178 solutions). For the half-enumeration continue the LCG for 150 menus h=1+rnd(6), B_e=2+rnd(8), lower d_e=rnd(B_e), top d_h=1+rnd(3), T=1+rnd(6). Compare backward enumeration of every feasible T-profile to the pivot algorithm, testing all W from zero to T max c_e. All 3,563 exact coefficient comparisons matched; both methods counted 2,780 profiles over the fixtures, with no repeated pivot assignments. In the pivot replay enumerate each half independently with its given incoming and final scalar cap, bin by excess, and convolve its weights with the pivot charge. These controls are general finite instances only; the reductions and local-state proofs establish the general claims and do not certify fixed dyadic or intrinsic ordinary complexity targets.

## 28. Polynomial-bit carry interpolation, bounded LP fringes, and the nonmonotone three-run theorem (31 December 2026)

**Overlap and literature audit at `69dff4f955e818b60962c3b8664f4a818136a346`.** Checked THEORY.md, arithmetic-trees/index.md, integer-complexity/index.md, gate §§16–27, general-tree-state-and-feasibility, structural-divisibility-and-reconstruction, weighted normal-form and the latest saturated-forest §§13–15. Section 23 already proves directed unit exchanges toward a prefix-dominator and an exact two-value progression in arbitrary ordering, but leaves its endpoint optimization and arbitrary-order polynomial-bit witnesses unresolved. Sections 24,26 supply polynomial witnesses for prescribed block totals and up to three *monotone* distinct radices, not the alternating two-value three-run order. The new results are arbitrary-endpoint exchange, a polynomial-bit bracket-to-witness algorithm without numerical-T iteration, a bounded LP uncertainty fringe for arbitrary orders, and complete polynomial decision even with raw count alone for the three-run two-value case. Rational LP polynomial time is classical [Khachiyan's algorithm, 1980 presentation](https://doi.org/10.1016/0196-6774(80)90002-4); compare [Cook, Gerards, Schrijver and Tardos, Sensitivity theorems in integer linear programming (1986)](https://www.math.uwaterloo.ca/~bico/papers/sensitivity.pdf), whose general determinant-dependent proximity bound concerns optimal integer points. Our elementary rounding below gives determinant-free proximity to a feasible fixed-total profile, NOT proximity to an optimal integer point. This is a declared mixed-radix carry model, not a claim for intrinsic literal-one complexity.

### Arbitrary-endpoint exchanges and exact-total rounding

Use the chain of q_e>=0, q_(-1)=q_h=0, q_(e-1)<=d_e+B_e q_e and fixed integer total T, with physical integer caps U_e as in §23. All caps, digits and radices may be binary encoded. For ANY two integer feasible profiles a,b of total T, there is a sequence of exchanges from a to b changing one increasing and one decreasing coordinate per step, each toward its target coordinate, with no other changes. Unlike §23 the increased coordinate need not be earlier.

Proof: from a current profile q unequal to b, choose any deficit i with q_i<b_i. If its increment violates the following constraint, then q_i+1>d_(i+1)+B_(i+1)q_(i+1), so b_(i+1)>q_(i+1) by feasibility of b; advance to this deficit. Continue until the increment is legal; terminal q_h=b_h=0 ensures termination. Similarly choose a surplus j. If decrementing it violates the preceding constraint, then q_(j-1)>d_j+B_j(q_j-1)>=d_j+B_j b_j, hence q_(j-1)>b_(j-1). Move left to that surplus until its decrement is legal; initial q_(-1)=b_(-1)=0 ensures termination. The simultaneous changes preserve their own bounds. If j=i+1, their shared inequality remains valid because q_i+1<=b_i<=d_j+B_j b_j<=d_j+B_j(q_j-1); if i=j+1 both changes loosen the shared constraint. Otherwise each local legality check is independent. Thus each step reduces L1 distance by two. Total steps are exactly ||a-b||_1/2, possibly numerical T; each single step is computable in O(h) comparisons.

Now allow a rational real feasible vector x of total integer T. Ceil each coordinate to y_i=ceil x_i. The chain is preserved since ceil(x_(i-1))<=d_i+B_i ceil(x_i), the caps are integers, and terminal zero is unchanged. Set r=sum y_i-T, an integer 0<=r<h. Delete r units, always from the smallest index whose current coordinate is positive. Such a deletion is legal: all earlier coordinates are zero, so the predecessor constraint is vacuous and the following constraint is loosened. This returns an integer feasible profile R(x) of exact total T with

    ||R(x)-x||_1 <= 2r < 2h,   sum_i (R(x)_i-x_i)=0.              (1)

For any linear price w (which may have negative entries), with range Delta_w=max w_i-min w_i, the absolute objective error is at most r Delta_w, because positive and negative coordinate differences have equal total mass <=r. More precisely for any class of coordinates C, the class-total error lies strictly between -|complement C| and |C| when both are nonempty: every positive increase is bounded by the corresponding ceiling error, and use zero total difference for the other side. All rounding and repair operations use O(h) arithmetic/comparisons (a forward pointer can implement the deletions). Arbitrary feasible LP extrema therefore provide determinant-independent additive approximations to the extrema of every declared linear carry price at fixed T. No claim about an optimal tree shape or ordinary complexity is made.

### Polynomial-bit bracket-to-witness theorem

Suppose integer feasible profiles a,b have price w dot a<=K<=w dot b, for an integer price vector w and any target K. We can find either an exact-price profile, or two feasible profiles straddling K whose prices differ by at most Delta_w, in polynomial bit time, independent of numerical T and numerical price magnitude.

Consider the rational segment x(t)=(1-t)a+t b, t in [0,1], which is feasible in the LP relaxation at fixed T. Bisect [0,1], evaluating R(x(midpoint)) and retaining endpoints with prices on opposite sides of K (return any equality). The rounded price need not be monotone; bisection needs only a valid sign bracket, so no monotonicity assertion is used. After O(log(2+max_i|a_i-b_i|)) midpoint evaluations the endpoint parameters differ by at most 1/(1+max_i|a_i-b_i|); their real vectors have L1 distance <h, and their rounded profiles have L1 distance <5h by (1). Starting from the lower-price endpoint, use the arbitrary-endpoint exchanges just proved, stopping at the first threshold crossing. At most ceil(5h/2) unit moves are needed. Every unit move changes the price by at most Delta_w; hence the crossing pair meets the promised bound. Exact arithmetic numerator and denominator sizes grow by only one binary digit per bisection, so all these operations are polynomial in the dense input bit length. Constant price is trivial.

In particular if w takes only two values normalize it to a zero-one class indicator. Whenever a target class-total H is between two known feasible class totals, the final exchange changes H by at most one, and hence the algorithm constructs a profile with precisely H. This upgrades §23's arbitrary-order two-value progression from existence and a potentially enormous unit path to an actual polynomial-bit interpolation witness, EVEN when positions of the two radices alternate arbitrarily often. If three or more arbitrary charges occur, exact interpolation is not asserted: the computed gap <=Delta_w may contain missing prices, consistent with §23's {1,3,6} example.

### Explicit LP decision fringe for unrestricted two-value order

Write b_lo<b_hi, c=b_lo-1, Delta=b_hi-b_lo. With specified T,W=P-D, the required high-radix class total H=(W-cT)/Delta must first be an integer. Let C be the high class, h_H=|C|, h_L=h-h_H. Solve the rational LP for the minimum l and maximum u of the high class total at total T (or reject an infeasible relaxation). Round each optimizer by (1), with attained totals H_- and H_+. If both classes exist then

    ceil(l)<=true integer minimum<=H_-<=ceil(l)+h_H-1,
    floor(u)>=true integer maximum>=H_+>=floor(u)-h_L+1.           (2)

Thus every target outside [ceil(l),floor(u)] is impossible, and every integer target between min(H_-,H_+) and max(H_-,H_+) has an explicit polynomial-bit witness by interpolation. All undecided candidate H lie in two short fringes: at most h_H-1 integers near the lower LP endpoint and h_L-1 near the upper LP endpoint. This bounds the number of uncertain price values by O(h), independent of counts and radix magnitude; it is not yet an exact algorithm for eliminating those fringes. Class-total optimization itself is deterministically approximable to that additive error. More generally rounding an LP point satisfying several resource equations gives simultaneous error less than h times each row's price range (or the class-specific bounds above) without claiming exact simultaneous feasibility.

The fringe genuinely matters. In radices (5,5,2,5,5) with digits (1,0,1,1,0,2), T=4, exact enumeration finds integer high totals 2..4 whereas the minimum LP high total is 18/31, so ceil(l)=1 is not feasible. Moreover rounding a single optimal LP point and searching only downward repairs from its ceiling need not even attain the integer optimum. In radices (2,2,4,4,2,4), digits (0,0,0,0,1,0,1), T=2, the LP minimum high total is 10/53, attained at (64,32,8,2,0,0)/53. Indeed q0<=2q1<=8q2, q1<=4q2 and q2<=4q3 imply q0+q1<=(48/5)(q2+q3); also q4<=4q5. Therefore T<=(53/5)H, equality forcing the stated point. Its ceiling (2,1,1,1,0,0) has only one feasible total-two downward repair, (0,0,1,1,0,0), with H=2. But (0,0,0,0,1,1) has H=1, the true minimum. This rules out a naive exact-optimality claim for LP ceiling repair.

### Complete exact feasibility for alternating three runs

Suppose the carry radix sequence is A...A B...B A...A, A!=B, in three nonempty contiguous constant-value blocks J_1,J_2,J_3 (either value may be larger). Let their total capacities be C_j=sum_(e in J_j) U_e. Use §26's local prefix optimizers G_j(t) and monotone boundary functions A_j(t), Z_j(t). For specified A-class mass S and B-class mass H, the possible block totals are (x,H,S-x) with

    max(0,S-C_3)<=x<=min(S,C_1),    0<=H<=C_2.

The two boundary tests are Z_1(x)<=A_2(H) and Z_2(H)<=A_3(S-x). BOTH are true on initial intervals in x, since Z_1 and A_3 are nondecreasing in their own arguments. Consequently the least possible x=max(0,S-C_3) is feasible whenever any x is. Test just that point and reconstruct by concatenating G. The full feasible x set is an initial interval of the displayed local range; its upper endpoint is obtainable by binary search. This solves all alternating three-run joint (T,P) instances in polynomial binary time; the A/B masses are determined by the two linear resource equations. One or two runs were already solved in §§23–24.

The RAW-COUNT-ONLY version is also polynomial without enumerating T. Let c_A=A-1,c_B=B-1 and W=P-D. The nonnegative class solutions are parametrized by

    S=S0+(c_B/g)t,  H=H0-(c_A/g)t,     g=gcd(c_A,c_B), t in Z,

when g divides W. Intersect the integer parameter interval with 0<=S<=C_1+C_3 and 0<=H<=C_2, and any prescribed range on T=S+H (linear in t). For each such t choose x=max(0,S-C_3), z=min(S,C_3). Now the first boundary Z_1(x)<=A_2(H) is true on an initial interval of t and the second Z_2(H)<=A_3(z) on a final interval. Binary search gives their exact intersection and every retained t gives a polynomial-bit witness. Optimizing any linear function of T or the class masses is achieved by the appropriate endpoint. The same argument handles fixed T and a variable raw objective by parameterizing H=T-S, and thereby computes the exact arbitrary-order two-valued extrema for three runs. It neither requires a pseudopolynomial loop nor solves four or more alternating runs.

For fixed S,H any declared carry weights nondecreasing inside each of the three blocks are optimized conditionally on x by the §26 prefix optimizer. If all weights in J_1 are <= every weight in J_3, increasing x by one moves a nested marginal from block 3 to block 1, so choose the largest feasible x to minimize price; if all weights in J_1 are >= every weight in J_3, choose the smallest feasible x. These exact additional optimization cases require the explicit cross-block weight ordering, not just monotonicity within blocks.

**Exact replay.** Seed 54011, LCG update 1664525s+1013904223 modulo 2^32, rnd(n)=(s>>>8) mod n. Generated 240 menus h=3+rnd(3), radix choices a=2+rnd(2), b=a+1+rnd(3) with independent random 2-choice order (force both if constant), digits rnd(B_i), highest 1+rnd(3), T=rnd(10). Enumerated feasible profiles backwards and LP vertices independently by exact rational Gaussian elimination on the total row and h-1 active bounds/adjacency inequalities. Added 1,500 menus h=2+rnd(6), a=2+rnd(3), b=a+1+rnd(10), same digit rule, T=rnd(12); no LP enumeration for these. Across 1,712 nonempty slices, 269,021 integer profiles, 17,120 random arbitrary-endpoint paths and 8,379 bracketed class targets matched; 17,799 rounded profiles valid. All 238 LP slices (3,571 feasible vertex bases) passed 476 directional fringe checks. The explicit LP-ceiling counterexample above was independently enumerated. For a bit-size control h=16, T=10^80, carry radices T+3 at every third index and T+8 elsewhere, all digits T, interpolate between the first two unit-position totals to target floor(37T/101)+19 in the high class; 261 exact bisections and 11 terminal exchanges suffice, with no numerical-T loop. For ABA, independent seed 54455, 400 random alternating menus (a=2+rnd(3), b=a+1+rnd(4), swap randomly, run lengths1..3, canonical random digits and top1..3), exhaustive backwards profiles of total<=12 against least-x gluing, all 36,400 decisions matched including 31,744 witnesses. No fixed numerical target certification; the remaining unrestricted alternating-order fringe problem is explicit.

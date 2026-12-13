# Cost-filtered augmentation and localized spectral repair

Research continuation, 2026-12-13. Companion to `pruning-augmentation-filtration-2026-12-13.md`, `residue-fiber-and-odd-block-descent-2026-12-13.md`, and `central-gap-carrier-mass-continuation-2026-12-12.md`. Scope: read-once positive +,* expression trees with literal ones; pruning means zeroing subtrees/leaves and simplifying zeros and redundant multiplicative units. All least-counterexample statements are conditional; no global conjecture is resolved. Literature priority not assessed.

## 1. Cost-filtered residue spaces

Let Q=2^k and R=F_2[g]/(g^Q-1)=F_2[X]/(X^Q), X=g-1. For a specified family of legal prunings, possibly restricted to a numerical interval, let c(r) be the least certified displayed cost among prunings of residue r mod Q; infinity means unavailable. Formal zero has cost zero. One can also work with upper cost estimates or a selected family: then the results are exact for that supplied family/accounting, not necessarily all prunings.

For b>=0 let W_b=span{g^r:c(r)<=b} and define kappa(p)=min{b: some f in W_b has ord_X f=p}, 0<=p<Q. All nonzero orders are strictly below Q. The family is increasing in b. At each b the number of finite pivots <=b equals dim W_b, the number of distinct residues available at budget b.

**Cost-pivot transform.** Split a length-Q residue cost vector into halves c0,c1 (indexed by 0..Q/2-1). Form their pointwise min and max. The complete pivot cost vector is the concatenation

    K_Q(c) = K_(Q/2)(min(c0,c1)) || K_(Q/2)(max(c0,c1)),
    K_1(c) = c.

Proof: put H=Q/2. Since g^H=1+X^H, the lower-degree projection of W_b is the span on the union of the two half-residue sets. Its kernel is X^H times the span on their intersection: low components cancel exactly iff the paired coefficients agree. Hence pivots split into the union pivots at indices <H and intersection pivots shifted by H. Thresholding the min/max arrays gives exactly union/intersection, proving the recursion simultaneously for all b.

Consequences: O(Q log Q) min/max comparisons given the residue costs; K_Q permutes the multiset of input costs (including infinity); kappa(i)<=kappa(j) whenever i is a binary submask of j. For the last claim use Boolean downset of pivots at each budget: a dependence at a submask i, multiplied pointwise by the digit monomial for j-i, gives a dependence at j. Alternatively induct using monotonicity of the min/max transform.

For each finite kappa(p), choose f_p in W_kappa(p) of order p. Distinct leading orders give independence; at every b the f_p with kappa(p)<=b form a basis by the pivot count. Thus the cost Rees module sum_b t^b W_b has a free F_2[t] basis t^kappa(p) f_p compatible with the augmentation filtration. Its associated graded by X-order has bivariate Hilbert series sum_{finite p} t^kappa(p) z^p/(1-t). This is an exact two-filtration invariant of a specified family of legal modifications.

## 2. Addition, contextual scaling, and rank duality

For independent subtrees A,B, choose witnesses in W_c(A), W_d(B) with orders p,q. Additive convolution is multiplication in R. If p+q<Q, the product has exact order p+q and comes from prunings of displayed cost <=c+d. Thus kappa_(A+B)(p+q)<=kappa_A(p)+kappa_B(q), for families whose allowed sums include those pairs. This holds for any number of independent summands with total order <Q. It is a lower-cost certificate, not equality in general.

Translation g^r -> g^(r+A) multiplies by a unit and preserves all pivot costs. Odd scaling g^r -> g^(Kr) is an automorphism preserving orders, since g^K-1 has order one for odd K. For v2(K)=e<k, first project the source cost profile to modulus 2^(k-e) by taking min costs over residues that coalesce. Scaling multiplies orders by 2^e and then translation preserves them. A fixed affine expression context of cost c adds at most c to each witness budget. When e>=k the image is one residue. These are exact order transformations for the supplied cost accounting, and actual simplified pruning costs can be lower.

**Complementary-pivot rank theorem.** For residue sets S,T and arbitrary t mod Q, let B_t(f,h)=[g^t](fh). Then rank of B_t on W(S) x W(T) is at least the number of p in Pi(S) with Q-1-p in Pi(T). Indeed choose witnesses f_i of increasing such orders p_i and h_j of orders Q-1-p_j. The matrix is triangular: for i>j product has order >=Q and is zero, while for i=j the product is X^(Q-1)=sum_{r=0}^{Q-1}g^r, hence diagonal coefficient one for every target t. In the residue bases, the pairing matrix has a single one for each complementary pair r+s=t mod Q and otherwise zero. Its rank equals the number of those pairs. This is therefore a lower bound on the number of distinct residue decompositions, not just existence. If the families are restricted to intervals where each residue occurs at most once, the count also gives distinct attainable numerical pairs. For two budgets c,d the pivot sets are {p:kappa_A(p)<=c},{q:kappa_B(q)<=d}.

## 3. Periodic top-pivot theorem and local repair

Take d=2^h<=Q. In the group basis,

    X^(Q-d) = sum_{j=0}^{Q/d-1} g^(jd).

Proof: Q-d=d(Q/d-1), so expand (1+g^d)^(Q/d-1) mod 2 using Lucas. The ideal (X^(Q-d)) is precisely the space of vectors invariant under multiplication by g^d: the indicated sum and its first d shifts have disjoint supports and span the d-dimensional periodic space. Thus any nonzero element of order >=Q-d has its support a nonempty union of complete residue cosets modulo d. Conversely a complete coset gives a vector of exact order Q-d. In particular

    kappa(Q-d) = min_{0<=r<d} max_{0<=j<Q/d} c(r+jd).

This is an exact budget identity, stronger than a count of residues. It is the minimum cost budget covering a complete coset.

Let M=2^m, Q=2^k<=M, d=2^h<=Q. Choose legal pruning families whose numerical sums v lie in the band

    M-Q+1 <= v <= M+Q-d.

Suppose their additive convolution has a nonzero witness of order at least Q-d, all terms of cost <=c. By periodicity there is a represented residue -D mod Q with 0<=D<d. Within the band the only integer in that residue is M-D: the preceding candidate M-D-Q is strictly below the lower bound, and the next candidate M-D+Q exceeds the upper bound. Thus some legal pruning has value M-D and cost <=c. Appending an expression for D repairs exactly to M, at cost <=c+U_d, where U_d is any certified upper bound on C_0(D) for 0<=D<d. For d=1 use U_1=0; for h>=1 binary construction gives U_d<=3h-2 (and for d=2,4,8 exact maxima 1,3,6, obtainable by the elementary integer complexity DP). Here C_0(0)=0, C_0(n)=C(n) otherwise.

**Least-counterexample obstruction.** If T has value 2^a and cost L=2a-s (s>=1), a reduced root is additive A+B. For any 1<=m<a and any independent pruning bands J_A,J_B with sum in the above band, define their cost-pivot vectors using modulus Q. For every p,q with Q-d<=p+q<Q,

    kappa_(A,J_A)(p)+kappa_(B,J_B)(q)+U_d >= 2m.

Otherwise the two witnesses convolve to a legal repair of 2^m with cost <2m. At m=a-1, the sufficient exclusion condition c+U_d<=L-2 is independent of the unknown saving s and matches the earlier central-gap repair lemma. In particular d=1 gives exact half; d=2 gives either M or M-1 and costs at most one extra leaf. Unlike global congruence isolation, the localized window distinguishes an actual smaller value from a congruent near-original value. Small Q can therefore suffice even for large target M. The theorem is valid for any specified families in the bands, not just exhaustive pruning sets.

The same rank argument at d=1 gives at least the number of complementary pivot pairs as distinct half-pruning value pairs in one such pair of windows, at a common pair of budgets. It uses nonzero products below the truncation order, not an assumed cancellation when a product becomes zero.

## 4. Cost-aware multiplicative filtration (audit and extension)

For k>=3, restrict to odd positive residues mod Q and use the multiplicative group ring F_2[(Z/Q)^*]. Write u=(-1)^s5^t, s in {0,1}, t mod 2^(k-2); ring is F_2[z,y]/(z^2,y^(Q/4)), z=[-1]-1, y=[5]-1. The additive augmentation order of a distribution on odd residues equals its first weighted multiplicative monomial degree (weights z=2, y=4).

To audit the identification: the bit of u at position 1 is s; at position i>=2 it is the bit of t at position i-2 plus a Boolean polynomial in strictly lower coordinates. This follows from 5^(2^(i-2))=1+2^i mod 2^(i+1), proved by induction by squaring (base i=2). Give s weight 2 and the binary t coordinates weights 4,8,... . All lower-coordinate monomials have smaller weight than the current bit. Hence the Lucas moment columns of the two coordinate systems differ by a unitriangular weighted change, and first nonzero moments agree. The moments of s and t are exactly the coefficients of z^epsilon y^j under expansion of (1+z)^s(1+y)^t. All odd additive pivots are even (bit zero is constant). Each even weighted degree <Q has a unique monomial z^epsilon y^j.

Thus for two odd-support cost-pivot profiles, if p+q<Q and p,q are not both 2 mod 4, their leading monomials multiply without vanishing or interference from higher orders. The multiplicative convolution gives exact additive order p+q, so its pivot cost is <=kappa_A(p)+kappa_B(q). If both are 2 mod 4, the leading product vanishes; the product can even be zero in the finite group ring, and no existence claim follows without a deeper nonzero component or endpoint constraint. This is the correct finite-ring scope of the earlier nilpotence bonuses. Fixed-valuation product profiles follow by odd normalization and scaling.

**Diagonal Frobenius profile.** For 2^j independent identical copies (j>=1) of an odd-valued subtree, one allowed subfamily uses the same pruning in every copy. The residue of its product u^(2^j)=5^(2^j t) depends only on t mod 2^max(0,k-2-j); sign is erased. Form a cost vector on this exponent quotient by taking the cheapest source pruning for each exponent residue. Apply the exact min-max transform to it, obtaining K(p). Then the diagonal subfamily has pivots of additive order 2^(j+2)p, each with cost <=2^j K(p) (if j>=k-2 only p=0 is possible). Indeed its group-algebra span is generated by (1+y^(2^j))^t and the exponent augmentation order scales by 2^j in y and 4 in additive degree. The formula is exact for accounting in which each copy pays its original selected pruning cost, not necessarily for simplified cost or all independently pruned products. This extends the earlier repeated geometric-progression witnesses from two-point choices to arbitrary cost-filtered source families.

## 5. Limits of scalar profiles

Even the entire cost-pivot vector loses residue correlations. For example modulo 8, assign all elements cost one. S={0,1}, T={0,1}, and T'={0,3} all have the same pivot profile (pivots 0,1). Yet S+T has three residues and S+T' has four. Thus no exact recursive sumset law can depend on the cost-pivot vectors alone. One must retain leading-coefficient data or actual residue locations for a complete theory. The min-plus rule is a certified construction only. It should not be used in the opposite direction.

## 6. Executed checks and benchmark limitations

`cost_filtered_pruning.py` constructs one optimal child display for every n<=1024 by exact ordinary DP, then enumerates its attainable values with minimum simplified pruning costs. It checks the transform against independent GF(2) Pascal-row elimination and the periodic-coset test at 3,600 random cost-budget instances, Q=2,4,8,16,32,64; no failures. The code also verifies preservation of the multiset of costs. For each additive split of 2^a, 3<=a<=10 (1,020 displays), test every pair of ordered children and selected small bands Q=2,4,8,16, d=1,2,4 with d<Q. Bands start at u (a multiple of Q) and v=M-Q+1-u, widths Q-d+1 and Q, respectively; their sum lies in the proved window. Pivot costs are computed by the transform and paired under Q-d<=p+q<Q. Correction upper bound uses exact small C_0(D). A relative success means repaired cost <=L-2; this would contradict minimality IF the original display were a saving least counterexample. All window results are compared against direct exact positive-pruning repair, including an assertion that they do not understate its cost. No display is a counterexample, and no returned bound beats the known small dyadic optimum.

Totals: exact half saving >=2 leaves, 999; direct exact positive-pruning plus optimal correction saving >=2, 1019; localized spectral exact half certificates, 939; localized spectral repair certificates, 998. Repair extends the localized exact-half certificate by 59 cases, including 9 with no exact half saving two leaves. The direct baseline excludes empty pruning, avoiding the vacuous construction of the target from scratch. The data are in `cost_filtered_pruning.csv` and `cost_filtered_pruning_by_excess.csv`.

Caution: the vast majority of tested additive displays have much more than 2a leaves. Only 13 have L<=2a+2; the localized method succeeds for 11 of those, direct positive repair for 12. In particular the 64=1+63 display with L=13 has best direct positive-pruning repair cost 12, not <=11. This is not a universal relative-descent theorem. The comparison is not a runtime speedup over the previous grouped-witness method: full costed pruning sets were used as input. A practical next step is to compute small-window cost profiles using certified sparse families and then derive structural cost bounds without exhaustive supports. The algebraic inequalities are symbolic proofs; the experiments verify selected instances, not the conjecture.

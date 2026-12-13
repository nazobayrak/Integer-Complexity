# Interval carry and inverse-quotient sieves for integer-complexity certificates

## 1. Drive synchronization and proof boundaries

Read the latest `DAG-v10-to-v28-consolidated-audit-and-speedup-roadmap-2026-12-13.md`, `DAG-v28-prefix-index-update-2026-12-13.md`, `first-counterexample-k141-low-defect-closure.md`, `Integer complexity — order–defect theory, divisor obstructions and current frontier`, and `inverse-carry-forest-certificates.md`. The existing archive reports equality through exponent 140; this was not independently replayed here. The latest consolidated audit identifies exponent 141 as unresolved. Its unit-exterior branch has Q=(2^141−1)/7=398227592830903984670280683440149312606793. Of 81 coarse additive splits for C_+(Q)>=275, the v23 report says 79 were replayed; the outstanding unrestricted obligations are C(Q−1)>=274 and C(Q−2)>=273. The latest verification note did not replay those 79 or close these two. The residual factorizations are partial:

- Q−1 = 2^3·3^2·47·139·846615458337381126312313305611147917.
- Q−2 = 17·23425152519464940274722393143538194859223.

The large cofactors are not established prime by those records. The source notes give a fresh independently replayed exponent-96 benchmark, not a new historical frontier. Do not conflate these. No new computations on the residual targets are performed here. The prior complete defect-three catalogue is not automatically sufficient at larger defect; all uses below require separately justified budget coverage. Unrestricted lower bounds require both root types.

Sources: [consolidated DAG audit](https://drive.google.com/file/d/1IobZald_cW50GkiRsnlqrLe5Z37gwym3/view); [v28 update](https://drive.google.com/file/d/1SAaAYaBASW691lClxcgjzGQqcqyLR7kv/view); [141 low-defect closure](../dyadic-certificates/first-counterexample-k141-low-defect-closure.md); [inverse carry forest](../mixed-powers/inverse-carry-forest-certificates.md); [scale potentials and lifted boxes](../integer-complexity/scale-potential-and-lifted-box-certificates.md). Literature priority not checked; the algebraic identities are elementary and the proposed integration is internal research.

## 2. Exact minimum carry completion without root assignments

Fix a base b>=2 (b=3 in applications), target N>0 with digit multiplicities d_j, 0<=j<=J, J=floor(log_b N). A positive polynomial specialization can be regarded as a multiset of unit tokens b^j. Let a_j be counts of a selected subset of its input tokens; initially permit arbitrary additional tokens at any nonnegative exponent. Reject a selected token above J immediately. A carry profile c_j counts operations replacing b tokens at exponent j by one at exponent j+1. Put c_{-1}=c_J=0. For a complete input histogram A_j the equations are

    A_j + c_{j-1} = d_j + b c_j,     0<=j<=J.       (1)

Each c_j is a nonnegative integer. Conversely (1) is sufficient: process levels in increasing order, retaining d_j tokens and carrying exactly c_j groups. This constructs the target by ordinary carrying. Summing (1) gives W−s_b(N)=(b−1)sum c_j when W=sum A_j.

**Theorem 1 (global minimal completion).** Define r_{-1}=0 and for j=0,...,J,

    r_j = max(0, ceil((a_j+r_{j-1}−d_j)/b)).        (2)

A completion of the selected tokens to N exists iff r_J=0. If it exists, the minimum number of carries in any completion is exactly sum_{j=0}^{J−1} r_j.

Proof. Since A_j>=a_j, (1) forces c_j>=max(0,ceil((a_j+c_{j-1}−d_j)/b)). The right side is monotone in c_{j-1}. Induction gives c_j>=r_j at every level. Hence r_J>0 forbids all completions. If r_J=0, set A_j=d_j+b r_j−r_{j-1}; (2) makes A_j>=a_j>=0. Equation (1) holds, so this is a genuine completion by adding A_j−a_j tokens at each level, attaining the lower bound. QED.

The theorem optimizes over all root assignments of the previous inverse forest construction at once. No labeling of roots or leaves is needed. It is an exact result for arbitrary additional tokens, not for additional tokens constrained to come from a given polynomial.

If a template has total token count W, put T=(W−s_b(N))/(b−1). If T is negative or not integral reject. Any specialization equal to N must have exactly T carries. Therefore if r_J>0 or sum_{j<J}r_j>T for a selected subset, the entire candidate is impossible. If all W tokens are included, these tests are also sufficient: the completion has at least W tokens and at most s_b(N)+(b−1)T=W, so it adds none. A selected input of four tokens at level zero with target 9=100_3 and total W=5 illustrates the strengthening: each selected token individually fits the inverse-depth budget T=2; total selected value 4<=9. But r_0=2, r_1=1 and r_2=0, so at least three carries are required, and this subset is impossible within T. This is a hand example, not a search result.

## 3. Interval dual formulation and box certificates

**Theorem 2 (exact interval formula).** For the same selected histogram,

    r_j = max(0, max_{0<=h<=j} ceil( [sum_{i=h}^j b^i(a_i−d_i)] / b^{j+1} )).       (3)

Proof by induction from (2), using ceil((z+ceil(x))/b)=ceil((z+x)/b) for integral z, positive integral b, and real x. The zero branch of r_{j−1} produces h=j, and every earlier interval extends one column to the right. The maximum and ceiling commute over finite sets. QED.

A direct proof of each interval lower bound, useful for checking a certificate without the recurrence, is obtained by summing (1) over h<=i<=j after multiplication by b^i:

    sum_{i=h}^j b^i(A_i−d_i)=b^{j+1}c_j−b^h c_{h−1}.

The incoming carry is nonnegative. Thus each interval independently forces a lower bound on c_j. Multiple intervals with the same right endpoint can only be combined by maximum, not sum; lower bounds at distinct right endpoints can be added because they charge different carry levels.

**Box rule.** Suppose a symbolic exponent box provides a uniform lower bound M_{h,j} on the input token mass in levels [h,j]. Choose any set of intervals and define

    L_j=max(0, max_{chosen h} ceil((M_{h,j}−sum_{i=h}^j b^i d_i)/b^{j+1})).       (4)

If L_J>0 or sum_{j<J}L_j>T, reject the whole box. Empty choices give L_j=0. Formula (4) is a compact dual certificate; no assignment of an actual exponent vector or carry tree is needed. A positive lower bound on input mass strictly above J is an independent immediate rejection.

This is stronger than spending the global carry budget independently on every token. It also avoids a potentially expensive inverse forest assignment enumeration. It is an outer relaxation on a box: different interval minima need not be simultaneously attainable, which is harmless for a lower bound but may leave survivors. It is exact on a fixed selected histogram by (3).

## 4. Implicit monomial aggregation via a two-variable endpoint polynomial

To avoid expanding a low-defect template F into its exponentially many monomials, choose a positive arithmetic polynomial formula for F. At every constant c expand c into base-b digits once, but do NOT subsequently normalize coefficients in the expanded polynomial. Use one labeled token per digit unit; products multiply multisets by Cartesian sum of positions, and additions concatenate multisets. A variable X_i=b^{e_i} is one token at e_i. This convention defines a fixed token count W, usually different from sum of digit sums of the fully collected coefficients in the previous note. The new W can be larger; all carry budgets and tests must use the SAME convention. The evaluation at b always equals F(b^e).

For a box ell_i<=e_i<=u_i, build an endpoint histogram G(z,w) by evaluating the formula in the semiring of nonnegative bivariate polynomials:

    c -> sum_{j>=0} digit_j(c) z^j w^j;
    X_i -> z^{ell_i} w^{u_i};
    addition -> addition;
    multiplication -> multiplication.

A coefficient g_{l,u} counts labeled tokens whose position is bounded by [l,u] on the box. Induction on the formula proves this exactly, since every token exponent is a sum of nonnegative constant offsets and variable exponents. Repeated variables cause no issue for endpoint bounds. W=G(1,1), independently of the box. The verifier may cap both endpoints at J+1 using saturated addition a⊕b=min(J+1,a+b); this preserves the needed information for intervals within [0,J]. A positive coefficient with lower endpoint J+1 rejects the box. A token whose upper endpoint alone is capped may or may not overflow and cannot be discarded as impossible.

For any [h,j] within [0,J],

    M_{h,j} = sum_{l>=h, u<=j} g_{l,u} b^l       (5)

is a valid uniform mass lower bound: every counted token is guaranteed in that interval, and has value >=b^l. Other tokens are ignored. Combine (5) with (4). On singleton exponent boxes with no overflow, G is diagonal and all input exponents are fixed, so the resulting interval profile is exact. The same positive formula may also be evaluated at all lower and all upper exponents to provide exact monotone magnitude bounds; do not use the saturated histogram for those values.

**Compression.** The saturated histogram has at most (J+2)(J+3)/2 entries because l<=u. A dense exact implementation uses additions and truncated 2D convolutions, and coefficients are nonnegative integers with bit lengths bounded by log_2(W+1). No enumeration of individual tokens or of individual monomial supports is required. W can be exponential in the number of independent binomials, but its binary representation is not of size W. A 2D suffix/prefix sum of the entries weighted by b^l yields all interval masses. Polynomial dependence on J is pseudopolynomial in log_b N (which is proportional to the bit size of N), not a promise about the number of template boxes or their covering size. A naive convolution costs O(J^4) operations per multiplication; sparse representations, interval coarsening and selective intervals are optional improvements. No runtime comparison has been made.

## 5. General carry-price dual and exact algebraic interpretation

For a full input polynomial H(z)=sum A_j z^j and target digit polynomial D(z)=sum d_j z^j, (1) is equivalent to

    H(z)−D(z)=(b−z) K(z),      K(z)=sum_{j=0}^{J−1} c_j z^j.       (6)

K must have nonnegative integer coefficients and K(1)=T. For a full fixed token histogram, this is an exact algebraic certificate of equality; if H(b)=D(b), ordinary carrying supplies K. For any real (or preferably rational for replay) weights w_0,...,w_J, (6) implies

    sum_j w_j(A_j−d_j)=sum_{j<J}(b w_j−w_{j+1}) c_j.              (7)

Hence the left side is between T times the minimum and T times the maximum of b w_j−w_{j+1}. This provides an additional family of joint tests. For example w_j=t^j gives H(t)>=D(t) for 0<t<b and H(t)<=D(t) for t>b, with strict inequality if T>0. At t=b equality is required. For t>=1 the monotonicity of H(t) in all e_i gives uniform box upper/lower bounds via its endpoints, and for 0<t<1 the direction reverses. More generally for nonnegative or signed w_j, each histogram token interval gives a lower/upper bound min/max_{l<=j<=u}w_j; summing with g_{l,u} safely bounds the left side of (7). Overflow must first be excluded or domains clipped to [0,J] for necessary tests, since any actual equality has no token above J.

Interpretation: when T>=0 and J>=1 the possible real differences A−d lie in T times the convex hull of the vectors b e_j−e_{j+1} for j<J (here e_j are coordinate unit vectors, not template exponents). The support inequalities (7) describe this simplex exactly by finite-dimensional separation. For fixed integral A,d any admissible real c is integral: start c_J=0, then solve (1) backwards using c_{j−1}=d_j+b c_j−A_j. The J=0 case just requires A_0=d_0 and T=0. Thus there is no independent hidden integrality obstruction in the carry profile at fixed A; all remaining difficulty is in the symbolic template constraints. The interval certificate of Section 3 is a particularly cheap, structured subset of such linear tests for partial input data.

## 6. Inverse-quotient sieve: factor boxes without factoring N

A separate rule attacks a product-root obligation without requiring a complete template for both children. Suppose F(b^e) is a candidate nonunit factor of n with e in a box, and a certified monotone value interval L<=F<=U, L>=2. Let f=F(b^e), g=n/f. Nontrivial products require

    max(2,ceil(n/U)) <= g <= floor(n/L).                         (8)

Intersect with any proved upper magnitude bound for the cofactor at the admissible leaf budget. If a catalogue guarantees a displayed cost c+b sum e_i (b=3 for the integer-complexity ternary specialization) equal to the optimal factor cost for the covering specialization, one may use the minimum such cost on the box to cap the cofactor budget. A merely constructive cost for an arbitrary factor must NOT be treated as a lower bound on C(f). Use independently certified lower bounds or explicitly cost-preserving catalogue coverage.

**Theorem 3 (prefix quotient inversion).** Suppose f≡r (mod m) is certified for the whole box, e.g. m=3^p and every variable exponent in the box is either fixed below p or always >=p. Let d=gcd(r,m). If d does not divide n, reject. Otherwise for d<m, every cofactor satisfies

    g ≡ (r/d)^{-1}(n/d) (mod m/d).                             (9)

Proof: fg=n implies rg≡n mod m, then divide the congruence by d; r/d is invertible mod m/d. If d=m, only m|n is required by this modulus. QED.

Use exact floor/ceiling arithmetic to intersect (8) with (9) and with any additional certified cofactor cells, residues, or ranked bounds. Empty intersection rejects the entire box. If the interval width is less than m/d, at most one cofactor survives. For a surviving singleton g_0, test n mod g_0=0 and f=n/g_0; if divisible, reduce the template obligation to EXACT equality with this known f and invoke the interval carry sieve. This is not a primality test. Several moduli may be combined by generalized CRT; incompatible congruences reject the box and the effective combined modulus, not the individual moduli, governs the uniqueness test. Never confuse a fixed f residue with a globally fixed quotient when the residue varies across the box.

For ternary low-defect templates the fixed-prefix case is unusually simple: in mod 3^p every variable with ell_i>=p becomes zero, so only the low-exponent prefix of the template matters. A certificate can split a coordinate into 0,...,p−1 singletons and [p,U] (intersected with existing bounds), but there is no need to split a coordinate whose contribution is already zero mod 3^p. This is a factorization-free cover, and may be combined with the previously proved lifted congruences at non-ternary moduli. It does not require that the cofactor is smooth or prime.

**Hand family, strict rejection of a large exponent interval.** Set m=3^p, p>=1, n=m^2+1, and take f=1+3^e for any e>=p. If f is a proper factor of n, then g>=2, f>=m+1 gives g<=floor((m^2+1)/(m+1))=m−1. But f≡1 mod m forces g≡1 mod m. No such g exists. Thus every e>=p is rejected in one modular interval certificate, without enumerating e or factoring n. Both n and f are even, so parity alone cannot reject the family. This example proves that the quotient-size coupling can remove a whole family in one step; no general complexity speedup follows from it.

## 8. Audit and remaining bottlenecks

Theorems 1–3 and the box construction are proved above with exact integer arithmetic. No endpoint or exhaustive complexity computation was run. The hand examples are algebraic illustrations only. The minimum-carry relaxation can accept a box that contains no specialization; it is complete only for free additions of tokens, or exact fixed histograms at full mass. The implicit histogram may increase W compared with canonical coefficient expansion, weakening the carry budget even as it saves representation size. Choosing a factored or partially collected tokenization is a genuine optimization problem; the checker must bind all rules to that choice. Histograms and prefix inversion are complementary, not guaranteed to outperform the optimized v28 engine. The major missing result is a compact, complete cover for all low-cost factors at the actual residual defect budgets, and a small number of boxes that can be closed by these tests. Future implementation should measure coverage and certificate size under the existing benchmark protocol, not infer speedups from hand examples. No inherited proof file was modified or retracted.

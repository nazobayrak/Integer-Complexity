# Scale-sensitive defect potentials and lifted-box certificates

Research development — December 12, 2026 (Chicago)

Scope: new certificate architectures and elementary soundness theorems, not another numerical search for complexity values. No frontier enumeration was run; no new bound at exponent 141 is claimed. Literature priority and uniqueness across every prior project note remain unverified.

## 1. Motivation and dependencies

The latest project extension reports equality C(2^k)=2k through k=140; this is an inherited result, not replayed here. The current 141 note reports a partial lower bound of 273. Existing DAG v1–v10 certificates use specific integer claims, complete factorizations, a bounded-defect catalogue, ranked residue envelopes, and conditional divisor-group descent. Existing work also proves a fixed-modulus maximum-envelope barrier. The goal here is different: certify families of values and factor decompositions with local rational inequalities and algebraic rectangle witnesses, without enumerating the individual integers or proving every cofactor prime.

Read: [DAG v1–v10](https://drive.google.com/file/d/1I35VhbSsTPSXvh-tQSAauMdmf45Nq4aU/view), [rank-four residue frontiers](../dyadic-certificates/rank-four-residue-frontiers-and-audit.md), [residue envelope barrier](../integer-complexity/residue-envelopes-and-concentration.md), [contextual carry](../mixed-powers/contextual-carry-and-multipartition-audit.md), [frontier 141](../dyadic-certificates/frontier-141-ranked-divisor-descent.md), [extension through 140](../dyadic-certificates/extension-through-k-140.md). These notes were examined selectively, not audited exhaustively.

Let C(n) denote ordinary integer complexity; C_+(n) and C_times(n) constrain the root to a sum or a product of two nonunits. For a displayed expression E of cost l and value n define its rational inefficiency

    R(E) = 3^l / n^3.

By the standard maximum-value bound R(E)>=1. This bound follows by normalizing to a product of sums of ones (or directly using the integer-break maximum). The advantage over logarithmic defect is that all comparisons below are exact rational inequalities. R(E)=3^(l-3 log_3 n).

## 2. Certificate I: finite-cell rational defect potentials

Fix a maximum value N and optionally a cost cap T. Partition [1,N] into finitely many cells, such as intersections of integer intervals with residue classes. Empty cells may be omitted, but the partition must be verified as exhaustive and disjoint. Write S_i for a cell and L_i,U_i for certified lower and upper bounds on its members. Attach to each cell a rational weight w_i>=1. The intended assertion is R(E)>=w_i for every expression in S_i (of cost <=T if a cap is used).

For each pair of cells i,j, produce a conservative cover of possible output cells for each operation. Every actual result <=N must be covered. It is sufficient to use the containing interval [L_i+L_j,U_i+U_j] or [L_i L_j,U_i U_j] intersected with the correct output residue. For a common modulus, the residue is simply r_i+r_j or r_i r_j. More precise cover rules may be used if their soundness is independently checked.

Certificate conditions:

* The cell of 1 has w_i<=3.
* Every covered product transition i,j -> o satisfies w_o <= w_i w_j.
* Every covered sum transition satisfies

    w_o <= max(1, w_i w_j (L_i L_j/(L_i+L_j))^3).

The maximum with 1 uses the already proved universal growth bound. In a sum transition a better certified lower bound on xy/(x+y), uniform over the transition, may replace L_i L_j/(L_i+L_j).

**Soundness theorem.** All asserted weights are valid. Proof by induction on the number of leaves. The base is R(1)=3. At a product R(E)=R(E_1)R(E_2). At a sum of x,y,

    R(E)=R(E_1)R(E_2) (xy/(x+y))^3.

The function xy/(x+y) is increasing in each positive input. Thus the two local inequalities propagate the inductive hypotheses. Every subtree of an expression with value <=N has value <=N, since all operations on positive integers are nondecreasing in either operand. Under a cost cap its subexpressions also have cost <=T. This proves soundness, without any appeal to a complexity table or factorization of a target integer.

**Target extraction.** If n is in S_o, and w_o n^3>3^t, then C(n)>t. A separate root-specific output weight w_o^+ or w_o^times is certified with just the corresponding operation's inequalities, always using unrestricted child weights. A product-root certificate for nontrivial products need not consider a unit factor; ordinary weights can be proved for all expressions or just unit-free optimal expressions. A root-specific bound is NOT an unrestricted bound.

**Sparse certificates.** Unlisted weights default to 1. Only transitions into cells carrying a nontrivial weight require a nontrivial inequality, since growth supplies 1 globally. This suggests proof discovery by backward refinement from the target; verification still must check the full incoming cover, not only the transitions encountered during discovery. Arbitrary exact rational weights may be proposed by a solver; the checker never trusts the solver.

**Refinement theorem.** Splitting a cell into smaller cells and inheriting its weight preserves validity and local checks if the new conservative covers refine the old ones and the new lower size bounds are at least the inherited bounds. It can strictly improve the possible certificates because the sum ratio becomes larger and spurious transitions disappear. At the limit of singleton cells, the exact weights 3^C(n)/n^3 are feasible, by subadditivity under both operations. This establishes completeness of the certificate *format* at finite N, not a guarantee of efficient proof discovery. Do not interpret the singleton construction as the intended algorithm.

**Optional external anchors.** If an entire cell is independently known to satisfy a lower weight, its incoming transition checks may be bypassed by citing the checked premise. In particular a singleton smaller dyadic anchor can use its established canonical complexity. In an induction for the least failing exponent, anchors must be strictly smaller established powers; the target cannot be installed as an anchor. For a cost-bounded certificate, an anchor remains valid for all formulas meeting the cap.

### 2.1 A strictly sharper sum transition using output localization

For a sum transition to a cell with lower endpoint L_o, let S=max(L_i+L_j,L_o). If a real pair in the input rectangle can reach this output, then the minimum of xy/(x+y) subject to x+y>=S is attained on x+y=S. Indeed one can reduce one or both coordinates until their sum is S without crossing the lower endpoints, and this weakly decreases the ratio. The feasible x interval at that sum is

    p=max(L_i,S-U_j), q=min(U_i,S-L_j).

If p>q the transition is impossible. Otherwise x(S-x)/S is concave in x, so the minimum is

    min(p(S-p),q(S-q))/S.

Using a continuous rectangle only weakens the bound; no integer optimization or enumeration is needed. Output upper bounds and residue conditions can be imposed separately. This is stronger than simply substituting the two lower endpoints whenever the output lower endpoint forces a larger sum.

### 2.2 Budget windows and sound pruning

At an allocation i+j<=T, child values in cell S with weight w satisfy

    x^3 <= 3^i/w.

Intersect S with [1,floor_cuberoot(3^i/w)] using exact integer comparisons. If the window is empty, reject that allocation. Likewise for the other child. For an exact product n, a child window [L_x,U_x] is narrowed further to [ceil(n/U_y),floor(n/L_y)], and conversely. For a sum, use [n-U_y,n-L_y]. This is valid without factoring n. Apply these windows to root-specific exclusions or to a cost-bounded weight proof: every affordable tree has one covered allocation. The weight proof must use only already justified child weights (or simultaneous leaf induction), never a conclusion at the same tree size. One can verify a budget guard from the rational inequalities directly, not by rounding logarithms.

## 3. Stronger barrier: even modulus 2^k cannot rescue a global residue-only defect potential

This differs from the earlier fixed-modulus maximum-envelope barrier: the modulus grows exponentially with k and the statement concerns an arbitrary defect lower potential on all positive integers, not only maxima at a leaf budget.

**Padding-orbit lemma.** Suppose gcd(3,m)=1, and W(r) is any valid global lower bound on 3^C(n)/n^3 for n congruent to r modulo m. If a+b3^t == r modulo m for some nonnegative t, then

    W(r) <= 3^(C(a)+C(b))/b^3.

Proof: write h=ord_m(3). For t'=t+qh tending to infinity, the same residue is represented by a+b3^t', at cost <=C(a)+C(b)+3t'. Its inefficiency is at most 3^(C(a)+C(b))/(b+a/3^t')^3. The claim follows by taking the limit. Each of those displayed expressions also provides a strict finite upper bound on W(r) for positive a. This is a statement about global potentials, not fixed-size or fixed-budget potentials.

**Uniform dyadic obstruction.** For every k>=3 there exists j>=0 with 7*9^j == -1 (mod 2^k). To prove this, observe v_2(9^(2^u)-1)=u+3 by induction from 9-1=8, since each successive squaring multiplies the difference by a number of valuation one. The order of 9 modulo 2^k is therefore 2^(k-3), and its cyclic subgroup is exactly the units congruent to 1 modulo 8 (same cardinality). The unit -1/7 is in that subgroup. Thus the orbit 1+7*9^j is zero modulo 2^k, with infinitely many j. Since 7=1+2*3 costs six ones, for any global residue-only weight on this modulus,

    W(0) < 3^7/7^3 = 2187/343.

To exclude a saving of one at 2^k by such a weight requires W(0)>(9/8)^k/3. These conditions are incompatible once (9/8)^k>=6561/343, in particular for k>=26 (integer comparison). No amount of optimizing a global potential depending solely on the full residue modulo 2^k escapes this barrier. The obstruction also applies to any tuple of dyadic residues of precision <=k, by passing to the largest modulus. It does NOT apply to a larger combined modulus with odd-prime information, a finite size window, a bounded cost table, or a certificate that distinguishes exact values. The example itself is not a counterexample at 2^k; its value is generally much larger. This proves why the scale coordinate in Certificate I is necessary for this type of dyadic potential.

## 4. Certificate II: factorization-free lifted boxes

A second proof type certifies that an entire arithmetic-progression rectangle cannot contain a factor pair of B. It can be used as a transition-cover justification inside Certificate I, or in the existing root-budget/DAG engine. It requires no assumption that B or any remaining cofactor has been factored.

Consider x=a+m u, y=b+m v, where u,v lie in explicitly bounded integer intervals and m>=2. Here a,b may be any integer representatives, conveniently the first positive elements of the corresponding windows; all actual x,y are positive. The equation xy=B first requires B==ab (mod m). If this holds, dividing the difference by m gives

    (B-ab)/m = b u+a v + m u v.

Consequently every factor pair must satisfy the *linear* lifted congruence

    b u+a v == (B-ab)/m (mod m).

Take alpha, beta to be any signed representatives of b,a modulo m. Set D=(B-ab)/m and compute exact interval extrema L,U of alpha*u+beta*v over the box. If no integer z satisfies

    L <= D+m z <= U,

then the whole box is impossible. The checker needs only the equality mod m and the inequality ceil((L-D)/m)>floor((U-D)/m). The representatives can be chosen centered to shrink U-L. This certificate is sound even if B is an unfactored composite. It does not assert that a box surviving the test has a factor pair.

**Hand example (not a frontier search).** Take m=16, x=17+16u, y=19+16v, u,v in {0,1}, and B=435. The product range is [323,1155] and B has the required residue 3 modulo 16. The lifted equation is 3u+v == 7 mod 16. Its left side lies in [0,4]; no congruent integer occurs there. Thus the box is rejected with one inequality, although the coarse size and residue conditions both passed. No divisor enumeration is used.

### 4.1 Higher-order and multifactor lifts

For r factor windows x_i=a_i+m u_i, expand

    product_i x_i = P_0 + m P_1(u) + m^2 P_2(u) + ...,
    P_j(u) = sum_{|I|=j} (product_{i in I} u_i)(product_{i notin I} a_i).

This identity is exact; therefore mod m^h only j<h matter. The j=1 lift is the linear constraint

    sum_i (product_{j != i} a_j) u_i == (B-P_0)/m (mod m),

provided m divides B-P_0. Reduce the coefficients modulo m and take the extrema over the integer box as before. For a higher-order lift use a certified interval for the truncated polynomial sum_{j=1}^{h-1} m^(j-1) P_j and reject if the interval contains no integer congruent to (B-P_0)/m modulo m^(h-1). Terms may be centered modulo m^(h-1) before interval bounding. A proof may bound monomials independently (conservative), use sign-aware subdivision, or prove a tighter polynomial range. A failed test is UNKNOWN.

For prime-power moduli and nonunit residues, one may also split known valuations first: x_i=p^{v_i} y_i with units y_i and sum v_i=v_p(B). Unknown valuations are disjunctions to cover, not assumptions. Then apply lifted boxes to unit factors. For factors with a_i and b_i not coprime to m, the formula remains valid as stated; no modular inverses are needed.

### 4.2 Exact proof-tree format and integration

A factor-box certificate covers the integer child windows induced by a cost allocation and growth/potential bounds. Each node either:

1. partitions one coordinate's integer interval into an exhaustive disjoint list of smaller intervals (or splits by residues and verifies the partition);
2. rejects by interval size, low-residue mismatch, a lifted linear/polynomial congruence gap, or a certified complexity/anchor inequality; or
3. is an unresolved leaf (in which case the parent is not certified).

Proof checking is by induction on the finite cover tree. A root product of an affordable expression determines a child budget allocation, then an actual point in one box. If every allowed allocation and every box is closed, no such product exists. If only some boxes close, the output is a partial certificate of those exclusions, not a lower bound for the full target. For a least dyadic counterexample, the same format applies to the dominant product N-A, after verifying the exhaustive root correction cover and optimality hypotheses already in the project.

A useful strengthened leaf rule comes from the exact product equation: every feasible x in [L_x,U_x] forces y into [ceil(B/U_x),floor(B/L_x)]; alternate this with the symmetric update and rounding to the residue progressions. After each narrowing, the lifted congruence gap may close the box. This is interval propagation, not factor discovery. Terminate or mark UNKNOWN when no progress occurs. Completeness of the finite box format follows by refinement to singleton intervals and checking the exact product equality, but this worst case is not promised efficient.

## 5. Further algebraic certificate for low-defect exponent boxes

The project already uses affine/inverse low-defect catalogues and exponent locking. The following generalizes local lifts to a polynomial template rather than a single product of two integer values. It is a potential backend for symbolic catalogue certification; it does not assert the catalogue is complete.

Let F be an integer polynomial, e_i=epsilon_i+2(r_i+2^h z_i) with epsilon_i in {0,1}, r_i>=0, z_i nonnegative in bounded intervals. The same valuation calculation gives 9^(2^h)=1+2^(h+3) w_h with w_h odd. For modulus 2^K, write A_i=3^epsilon_i 9^r_i and q=2^(h+3)w_h. Then

    3^e_i == A_i * sum_{d=0}^{floor((K-1)/(h+3))} binom(z_i,d) q^d (mod 2^K).

This follows from the finite binomial theorem; all higher terms have valuation >=K, and binom(z,d)=0 for d>z. Substitute into F, reduce modulo 2^K, and retain degrees whose q powers can survive. More compactly for a monomial with exponent vector alpha, its contribution is coefficient * product A_i^alpha_i * (1+q)^(sum alpha_i z_i); expand just once. Thus cancellation between monomials can be performed exactly in the truncated Newton/binomial basis before bounding the resulting polynomial on the exponent box.

If 2(h+3)>=K, only constant and linear terms survive, so the congruence reduces to a single affine linear condition. If K<=h+3, only the constant survives. In general use the truncated polynomial with a sound range or residue obstruction. To certify an exponent box empty of solutions F(...)=N, it suffices to exclude its congruence modulo 2^K. If a box survives, that proves nothing about exact equality. Coverage of template families and budget constraints must be justified independently. This is useful when the exponent variables are low-dimensional, the target precision is chosen adaptively, or cancellation reduces the Newton coefficients. At high precision with weakly refined boxes the degree can be large, so no universal runtime advantage is claimed.

## 6. Practical proof-development order (not executed)

A. Establish a checker for rational cell weights, exhaustive incoming transition covers, and exact root-specific extraction. Use small hand cases and malformed-proof tests before any numerical frontier application. Sparse default weights and output-conditioned sum bounds are the first proof-compression features.

B. Add lifted-box proof records to the existing DAG verifier as an alternative to full prime factorization, especially for difficult unresolved cofactors. The verifier must check coverage of all budget allocations, child intervals and residue branches, and must reject unresolved leaves. No proof may silently omit a branch.

C. For low-defect polynomial templates, replace the certificate's pointwise exponent exclusions with modular Newton-box witnesses only where a complete cover is already available. Check all polynomial arithmetic modulo exact powers of two, and distinguish the known completeness theorem from new modular exclusions.

D. At the frontier, the question is whether these new proof objects reduce dependencies or proof size compared with complete divisor lattice replay. A future controlled comparison must measure checker work, proof bytes, discovery cost, and overlap with prior certificates. None of those measurements is claimed here.

## 7. Status

Proved: rational defect propagation and root-specific extraction, sparse-default rule, refinement preservation and finite singleton completeness, output-conditioned harmonic-mean bound, cost-window restrictions, global padding-orbit barrier at growing dyadic modulus, linear and higher-order lifted product-box rules, finite cover soundness, and truncated Newton congruence for arbitrary integer polynomial templates.

Not proved: that compact rational potentials suffice to close exponent 141; that every unresolved factor box has a short lifted witness; that the template representation is complete beyond existing catalogue theorems; any new finite complexity bound or publication novelty. No new numerical search was performed. The priority is new proof formats, not another run of the existing algorithms.

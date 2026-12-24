# Weighted arithmetic formula growth and bounded-defect normal form

2026-12-15. General positive read-once formulas; no sharing or subtraction.
This extends the perspective of [recursive arithmetic geometry](../recursive-arithmetic-geometry-xvii.md) and the ordinary [value-sensitive defect ledger](../../integer-complexity/arithmetic-structure-and-proofs-value-sensitive-defect-ledger.md). No literature-priority claim or resolution of an open integer-complexity conjecture.

## Definitions and sharp growth

Finite nonempty alphabet A of positive integers, positive integral label prices w, nonnegative integral addition and multiplication fees a,m. Repeated labels are separate occurrences. W(T) is the sum of leaf prices and gate fees; K(T)=W(T)+m. Multiplication is additive in K; addition adds a-m to the sum of child K's. Unattainable values have minimum cost infinity.

Lemma 1. Every tree is majorized in value by a product of additive blocks with exactly the same leaf multiset and gate counts. At an addition above a multiplication rotate xy+z to x(y+z), after swapping children if necessary. This increases value by z(x-1)>=0 and strictly decreases the number of pairs (addition ancestor, multiplication descendant): the rotated addition loses the multiplication root and all multiplication nodes in x, and gains none; other addition ancestors' counts are unchanged. If there is an inverted pair there is an adjacent inverted pair. Termination leaves all products above all sums.

For a nonempty multiset B of alphabet labels put s(B)=sum labels and k(B)=sum prices+(|B|-1)a+m. Then
rho = max_B log(s(B))/k(B) > 0.
The maximum exists: if L=max A and w0=min w, the ratio of a length r block is <=log(rL)/(r w0), which tends to zero. A block of length two has positive efficiency even when A={1}. Given a positive candidate log(b)/k, an exact horizon H>=3 is certified by (HL)^k < b^(H w0); the real bound decreases for r>=H, so enumerate blocks of length <=H. All comparisons use integer powers. A maximizing block has b>=2.

Theorem 2. Every tree has log V<=rho K; C_W(n)>=log(n)/rho-m, with equality at b^j for every j>=1. Indeed a product of blocks has additive shifted cost, and the bound follows from Lemma 1. Repeating an efficient block gives equality. Ordinary complexity recovers rho=log(3)/3 (integer r^(1/r) peaks at 3).

## A quantitative finite-core theorem

Put kappa=1/rho and D(T)=K(T)-kappa log V(T)>=0. Fix a defect budget D0>=0.
At any sum x+y=n with x<=y, let S be the smaller-valued child, t=W(S)+a>=w0. The exact charge for dropping S from the retained recursion is
D(T)=D(Y)+t-kappa log(n/y).
Choose the threshold as follows. Let t0 be the least integer with b^t0>=2^(2k). Choose integer B>=1 with B^k>=b^(t0-1+m), and integer N>max A, N>=2 such that
b^w0 N^(2k) >= (N+2B)^(2k).
Such N exists since b^w0>1. This is an exact rational/integer test, not a floating-point cutoff.

Theorem 3. For every sum n>=N, the charge is at least t/2.
If t>=t0, n/y<=2 gives kappa log(n/y)<=t/2. Otherwise K(S)=t-a+m<=t0-1+m, so x<=B by Theorem 2. Since y>=n/2, n/y<=1+2B/N; the threshold inequality gives kappa log(n/y)<=w0/2<=t/2.

Extraction: stop at values <N; at a product recurse in both children; at a sum of value >=N record its smaller child S as an entire correction and recurse only into Y. This covers every leaf because N>max A. Let F be terminal subtrees and Q the recorded corrections (disjoint original occurrences). The exact identities are
K(T)=sum_{F}K(F)+sum_Q t_Q,
D(T)=sum_F D(F)+sum_Q [t_Q-kappa log(n_Q/y_Q)].
Thus sum_Q t_Q<=2D0 and q=|Q|<=floor(2D0/w0). The full discarded correction subtree costs are controlled, not just the number of retained sum gates. This applies to every formula, not only optimal ones.

At terminals, values v are in [1,N-1]. For each v the possible shifted costs are positive integers. Any strictly positive terminal defect is >=
epsilon = min_{1<=v<N} (floor(kappa log v)+1-kappa log v)>0.
Even if kappa log v is an integer, the expression is 1, as required for strictly positive defect. Therefore at most floor(D0/epsilon) positive-defect terminals exist, and their combined shifted cost is at most D0+kappa log(N-1) floor(D0/epsilon). The expression for epsilon is effective: kappa log v=k log(v)/log(b); comparison with integers uses b^j versus v^k. An exact rational positive lower bound can be obtained by certified logarithm intervals, treating equality by integer powers.

Zero-defect terminals can be replaced, at exactly the same value and shifted cost, by products of efficient additive blocks: apply Lemma 1; the growth bound forces equality in value and in every block efficiency. There are finitely many efficient block types (same horizon argument). Write their values and costs as (b_j,k_j).

## Exact template consequence and prime constraints

Contract the retained multiplication regions, treating each recorded sum as a unary correction Y -> Y+s with s=V(S). The result can be represented with q+1 product regions, counting empty-factor regions as needed: there is one top region, and every unary correction introduces one region below it. Each product region consists of its terminal factors and its child corrected regions. Equivalently the root is a recursive expression
E_v = A_v * product_j b_j^(e_vj) * product_{u child of v}(E_u+s_u).
Here A_v is the product of positive-defect terminal values assigned to that region, empty products are bookkeeping units, not paid leaves. Keep the individual costs of these terminals and every correction's t_u. No region is allowed to be entirely empty: it must have at least one real factor, including a corrected child if present. All exponents are nonnegative integers.

For fixed D0, the region tree, bad terminal menu, and correction menu range over a finite set: q is bounded; corrections have W(S)+a<=2D0 and a finite alphabet with positive prices, so only finitely many such trees; bad terminals have bounded cost and bounded count. The sole unbounded variables are efficient-block multiplicities. Conversely each nonempty region expression with recorded genuine factors is realizable with exact shifted cost
K = sum_{v,j} e_vj k_j + sum_bad K(F) + sum_corrections t_u.
This follows from multiplicative additivity of K and the sum-child charge t_u. Thus for every target admitting defect <=D0, its exact minimum weighted complexity is the minimum of this expression minus m over finite templates and exponent assignments satisfying E_root=n and K-kappa log n<=D0. If no candidate exists, no formula in that defect budget exists. For a fixed n the exponent search is finite because all factors are positive and b_j>=2: e_vj<=floor(log_{b_j} n). This is a bounded-defect exact parametrization, not an unrestricted closed-form evaluation or a polynomial-time guarantee.

For any prime p, product regions contribute sum_j e_vj v_p(b_j)+v_p(A_v) plus valuations of corrected children. For a corrected child E+s, unequal valuations give their minimum; equal valuation h gives h+v_p(E/p^h+s/p^h). Thus the finite skeleton localizes all possible valuation cancellations to its q correction edges and to precomputed terminal/correction constants. Prime factors of efficient blocks need not divide the final output: additive corrections can destroy them. The growth majorant itself is NOT an arithmetic equivalence.

## Exact replay

Run node replay.js in this directory. The checker enumerates additive blocks up to a certified horizon H=20, obtains a maximizing ratio by integer-power comparisons, finds exact B,N, computes optimal costs by all additive splits and nonunit factor pairs up to 1000 (all three examples contain a leaf 1, so every target is attainable; multiplying by a unit can never improve cost), and extracts one optimal witness per n. It checks growth, the half-charge inequality, and the exact shifted-cost and rationalized defect ledger b^K/n^k via BigInt cross-products. Observed:

| Alphabet (label, price) | a,m | b,k | B,N | targets | max extracted q |
|---|---|---|---|---|---|
| (1,1) | 0,0 | 3,3 | 3,30 | 1000 | 4 |
| (1,2),(4,3),(9,7) | 1,2 | 4,5 | 6,38 | 1000 | 4 |
| (1,1),(2,3),(7,5) | 0,1 | 7,6 | 6,69 | 1000 | 5 |

The replay checks one selected optimal tree per target, not all optimal trees, and does not enumerate the full finite template catalogue. The preceding proofs supply the universal assertions.


## Sharp digit-defect coefficient and finite extremizer rays (23 December 2026)

**Existing-idea audit at main c718cf9baa97bb6d8e1107fece28de4a588e0a27.** Checked THEORY.md, arithmetic-trees/index.md, this file's Theorems 2–3, [ordinary sharp digit-sum coefficient](../../integer-complexity/ternary-digit-sum-defect/README.md), [uniform stabilization](../critical-precision-and-uniform-stabilization.md), and [prime-cost residue graph](../general-prime-cost-residue-graph/README.md). The ordinary ternary coefficient, growth majorization and additive defect ledger are prior results. The following weighted finite sharpness and extremizer-ray characterization synthesize them; the fixed-menu residue-graph theorem does not imply an unrestricted arithmetic cost optimum. No priority assertion or numerical endpoint update.

Let b_i,k_i be all maximum-efficiency block values and shifted costs in Theorem 2. Since b_i^{k_j}=b_j^{k_i}, their prime exponent vectors lie on a common rational ray. Choose the common integer radix B so b_i=B^{e_i}, where gcd(e_i)=1. Then lambda=k_i/e_i=kappa log B is an integer in the scaled integral price model (Bezout). The efficient exponent semigroup S=<e_i> contains all sufficiently large integers. Every attainable zero-defect value is B^e with e in S, by equality in Theorem 2. Use s_B for the base-B digit sum and D(n)=K_min(n)-kappa log n. No leaf 1 assumption is needed; restrict to attainable positive n.

**Theorem (finite sharp coefficient).** There is an effective finite cutoff N depending only on the declared model such that the optimal constant A in log s_B(n) <= A D(n) is the positive, attained finite maximum of log s_B(n)/D(n) over attainable n<=N with D(n)>0. This is an exact symbolic finite maximum and computable real; no claim of deciding arbitrary ties between logarithm ratios.

Proof. Put t(x)=K_min(x)-m+a>0 and l(x)=log(1+s_B(x))/t(x). Since s_B(x)<=(B-1)(1+log_B x) and t(x)>=kappa log x+a-m, l(x) tends uniformly to zero; a positive maximum L exists and is found in an effective finite range (the ratio of logarithmic growth in log x to linear log x eventually decreases). Take x realizing L and an efficient y=B^k>x. The digit sum of x+y is 1+s_B(x)>1, so D(x+y)>0, and the construction gives D(x+y)<=t(x)-kappa log(1+x/y)<t(x). Hence its ratio strictly exceeds L. One can find a positive rational A0 strictly between L and a supplied witness ratio using certified strict interval comparisons, without deciding which tied x maximizes L.

At an optimal sum x+y with x<=y the exact charge q=t(x)-kappa log(1+x/y) gives D(x+y)=D(y)+q. The increase in log digit sum is at most log(1+s_B(x)). For large t, the local ratio is bounded above by

    log(1+(B-1)(1+(t-a+m)/lambda)) / (t-kappa log 2),

which tends to zero, eventually decreases, and has positive denominator. Thus choose effective t0 so that this bound is strictly below A0 for all t>=t0. There are finitely many attainable x with t<t0 by the growth theorem. For each such x the local ratio log(1+s_B(x))/q tends to l(x)<A0 as y increases. Choose common integer Y containing all leaf labels and the witness, beyond which the local ratio is strictly below A0 and q>0 for all x<=y. Each strict threshold is effective. Set N=2Y and A to the stated finite maximum; exact cost DP on n<=N uses leaf, positive-sum and proper-factor possibilities (unit multipliers strictly waste cost). A>A0 by the witness. Induct on n: under a proper product defects add and digit sums are submultiplicative; a zero-defect factor has digit sum 1. A sum with y<Y is in the finite maximum; a sum with y>=Y gives log s_B(x+y)<A D(y)+A0 q<=A D(x+y). Leaves are in the finite range. This proves sharpness and attainment.

**Corollary (extremal ray classification).** Every positive-defect extremizer is a product of bounded extremal leaf/additive-root blocks and efficient B powers, with carry-free digit multiplication; conversely every such product is extremal and its displayed product cost is optimal. Indeed, if an optimal extremizer has a product root, equality must hold in both child inequalities for positive-defect children and in digit submultiplicativity. A large additive root is excluded by the strict estimate above. Flatten products, so nonzero-defect blocks belong to the finite extremal menu of n<=N. Base-B digit convolution has equality of digit sums iff no carry occurs (a carry decreases the digit mass by B-1). Conversely a carry-free product of extremal blocks has log digit sum equal to A times its displayed defect. Any cheaper expression would violate the universal inequality, proving optimum.

Let D0 be the maximum base-B digit degree of a member of this finite positive-defect menu. In a carry-free product of r such blocks, s_B(product)>=2^r whereas the maximal digit sum of a polynomial of degree at most rD0 is (B-1)(rD0+1). Therefore

    2^r <= (B-1)(rD0+1)

bounds the number of nonzero-defect blocks by an effective absolute constant for the model. Strip efficient B powers, enumerate the remaining finite carry-free products U of these blocks (nonempty). The complete positive-defect equality set is

    union_{u in U} {u B^e : e in S}.

Duplicates can be identified by the B-free core (remove the largest full power of B, even for composite B). Since S is cofinite, the equality set is a finite union of whole eventual B-rays plus finite initial exceptions. If there are h distinct cores, its cumulative count <=X is h log_B X+O(1); in fixed residues modulo Q the eventual exponent condition is periodic by finiteness of multiplication modulo Q. This is not merely an asymptotic estimate on the number of near-optimal values; it classifies exact equality for the sharp inequality.

For attainable n define stable defect by minimizing over attained shifts nB^e (eventual efficient shifts exist and scaled costs form a discrete set bounded below). Digit sum is unchanged by B-shifts, so the same A works and ordinary positive-defect equality entails stable equality. Conversely an attainable n is a stable positive-defect extremizer exactly when its B-free core is one of the finite ordinary extremizer cores: its sufficiently large stable shift is an ordinary equality value, and every attained shift on an eventual equality ray has stable equality. In ordinary integer complexity B=3, the exact coefficient already proved in the linked ternary file is A=log 2/log_3(9/8). This is a specialization, not a new ordinary inequality.

**Finite controls (not exact certification of all logarithm comparisons).** Exact integer cost DP to 5,000 on eight menus: alphabet {1} price 1 with fees (0,0),(1,0),(0,1),(0,3),(1,2),(3,0); alphabet {(2,1),(3,2)} with fees (0,0); alphabet {(1,1),(17,1)} with fees (0,3). Efficient radices 3,2,4,5,3,2,2,17; shifted per-exponent costs 3,3,5,8,7,5,1,4. Numerical finite cutoff candidates 8,8,10,14,10,8,16,38 gave main ratio witnesses 2,3,3,4,4,3,3,34 respectively. Comparing all positive-defect values through 5,000 with these maxima and independently generating carry-free extremal products followed by efficient shifts matched every numerical equality class in the tested range. These controls include a model without unit1. Certified logarithm interval arithmetic can replace the exploratory tolerances when computing a particular sharp value; the general proof, unlike the checks, does not rely on finite-range extrapolation.


## Exact weighted catalogue, sharp growth ranks, and residue shell dimensions (23 December 2026)

**Existing-idea audit at 395eed7cd22b513b0684d34afb79173e06734765.** Checked THEORY.md, arithmetic-trees/index.md, the extraction and region templates above, [ordinary fixed-defect rank shells](../../integer-complexity/fixed-defect-rank-shells.md) §§1–4, [ordinary ranked residue window counting](../../integer-complexity/ranked-residue-window-counting.md) §§1–2, [ordinary sparse digit chambers](../../integer-complexity/sparse-digit-chambers-and-cube-rigidity.md) §§2–3, [canonical digit/shell map](../../research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md) and [general-tree state and feasibility](../../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md). The finite supplied-expression skeleton above and ordinary exact bounded-defect/Presburger counts are prior results; the extension here is the exact truncated *weighted* cover and sharp phase-by-phase rank and digit cap for all finite positive alphabets. Keep ordinary source-specific root-mode results, and the independent finite residue closure, unchanged. Published inputs for comparison: [Altman, exact ordinary low-defect covering](https://arxiv.org/abs/1603.06122) and [Woods, Presburger counting](https://arxiv.org/abs/1211.0020). No publication-priority or numerical frontier claim.

Use common radix B and per-phase shifted price lambda from the preceding section. Put tau=min_leaf_price+a>0. All efficient block products have exponents in a numerical semigroup S with finite conductor; all sufficiently large B powers are efficient. Restrict to attainable values, without assuming 1 is a leaf.

**Theorem 1 (exact weak and strict weighted catalogues).** At any fixed defect threshold s>=0 there is a finite catalogue of nonnegative-integer-coefficient multilinear polynomials F with positive full-monomial coefficient and shifted labels C, such that every image F(B^{k_1},...,B^{k_d}), k_i>=0, has a genuine supplied cost C+lambda sum k_i and supplied defect <=s; each attainable value with intrinsic defect <=s has an efficient representation in this catalogue. Strict <s works with the corresponding strict filter. Every template has d<=floor(s/tau)+1. The construction is effective for rational s (or other exactly comparable thresholds).

Proof. Theorem 3 and the positive-defect terminal bound give finitely many extracted region skeletons and recorded corrections at budget s. Replace the efficient-block multiplicities in each region by one exponent in S. When a region has no other genuine factor, require a strictly positive exponent. Split each admissible semigroup domain into finitely many singleton exceptions and one full tail h+N_0; absorb h and its exact cost. Every resulting template is a positive read-once polynomial in independent remaining phase variables. Its supplied defect at k is
```
 D_F(k) = C - lambda log_B(sum_J c_J B^(-sum_{i notin J} k_i)).
```
It is nondecreasing in every phase, and its limit with all remaining phases infinite is C-lambda log_B c_full. If this limit is <=s (weak) accept every tuple; for strict <s, accept the equality-limit box iff some monomial omits a free coordinate (otherwise defect is constant and the box is empty). If the limit is >s, choose finite H with D_F(H,...,H)>s. Every admissible tuple then has at least one coordinate <H. Enumerate that coordinate and all finite values and recurse after substitution, reducing dimension. The base case is a constant exact comparison. This finite truncation removes precisely the inadmissible supplied assignments; every efficient original representation survives. All rational threshold comparisons reduce to rational/integer powers of B, so no floating cutoff is needed.

For the degree bound, take the limiting defect of a partially fixed region expression when every remaining phase diverges. At a product, it adds over factors. A corrected child E+c with at least one remaining free phase drops c from its full-degree leading coefficient, contributing its recorded correction price W(c)+a>=tau in addition to the child's limiting defect. If no free phase remains in a subtree, its actual supplied defect is nonnegative. Each free nonroot region has a distinct parent correction edge whose subtree still contains a free variable. Only the root can have a free region without such an edge. Hence the limiting defect is >=tau(d-1) and <=s. Note that this proof does not require the extra fee threshold for exact p-adic pruning comparisons.

**Sharp cumulative rank, every weighted menu.** Let N_s(X) count attainable values <=X of defect <s, s>0 (or <=s including s=0). For q=floor(s/tau),
```
 N_s(X)=Theta_s((1+log X)^(q+1)).
```
The upper bound follows from Theorem 1: the full monomial bounds the sum of all free phases by log_B X. For the lower bound, choose a globally cheapest leaf label u, of price w0 (not necessarily 1). Take
```
 B^t product_{i=1}^q (B^{k_i}+u)
```
with all phases beyond the efficient conductor. The cost is lambda(t+sum k_i)+q tau, and each positive correction has defect strictly below tau. For q=0 use efficient powers; weak s=0 is exactly the efficient case. For q>0 choose phases in positive scaled integer intervals with all subset-sum exponents separated, and total bounded by log_B X-O_s(1). The interval boxes contain Theta((log X)^(q+1)) phase choices. Each monomial has one of finitely many fixed positive coefficients u^j; widely separated digit blocks identify their positions within a bounded shift. The phase vector is recovered from the exponent of the empty subset and the q singletons up to boundedly many choices among the finitely many block positions. Hence bounded multiplicity and the matching lower count. This removes the cheapest-unit hypothesis that a naive construction of B^k+1 would impose; the exact same exponent is sharp for every finite weighted alphabet.

**Theorem 2 (exact eventual residue shell degree and digit-sum cap).** For fixed rational s>=0, modulus Q>=1 and residue z, count the distinct values satisfying K_min(n)<=b, b-kappa log n<=s, n congruent z mod Q, where b is an integer shifted budget. There is a finite common period P (depending on the fixed model and Q) and, on each class b mod lambda P, an effectively specified integer d_max or no feasible positive-dimensional cell. If d_max exists the count is Theta((1+b)^(d_max-1)) as b grows in that congruence class; otherwise it is eventually zero. The largest possible base-B digit sum is eventually a constant on each nonempty class, with an exact finite formula below. The count of digit-cap maximizers has the same form with its own maximal dimension.

Construction. Slack r=b-K_min(n) is a nonnegative integer at most floor(s). For each such r take the exact weak catalogue from Theorem 1 at threshold s-r. Every value in the budget shell has an efficient representation from its corresponding slack r; conversely any valid supplied representation of cost b-r and defect <=s-r gives a value in the requested shell, even if that representation is not optimal. This gives exact union without assuming every represented cost is minimal. For each phase split the finite sequence B^k mod Q into its exceptional singleton prefix and periodic progressions of a common tail period P. Split all phases, substitute singleton coordinates and absorb the offsets of progression tails. Keep only output residue z. Each surviving cell is a polynomial H in independent phases l with radix B^P and cost C'+lambda P sum l_i. (The absorbed coefficients include any B-offset factors.) For a particular b, its tuples satisfy sum l_i=(b-r-C')/(lambda P), which is nonnegative integral exactly when the cost class and cutoff allow it. Zero-dimensional cells are isolated finite values of b. On each congruence class retain the cells with matching cost residue; d_max is the largest number of free variables. The same construction works for strict shell defect <s by strict truncation and corresponding integer slack.

Upper count for a d-dimensional cell follows by counting nonnegative compositions of the fixed sum, O(b^(d-1)). For lower, choose positive proportions within the sum-one simplex avoiding every equality of dot products of distinct monomial support rows. These hyperplanes do not exhaust that simplex: a nonzero row difference either is not proportional to the all-one vector, or gives a nonzero constant on the simplex. In a small open neighborhood, all distinct monomial exponent forms separate by a positive fraction of the phase sum, for large b. There are Omega(b^(d-1)) integral composition tuples in that neighborhood (d=1 means one). Each value arises from boundedly many phase tuples: every free region has a monomial obtained by following the root-to-region path and choosing constant corrections at all other branches. On the remaining free variables these path rows form a triangular unimodular matrix when regions are ordered parent-first. Substituting fixed phases preserves those rows (positive coefficients cannot cancel). Thus the d path exponents determine the tuple. For separated monomial blocks, each path exponent is recovered up to a bounded offset from a nonzero radix digit position; the number of nonzero positions is bounded by the sum of the coefficient digit sums. The number of choices for the d rows is therefore bounded independently of b. This proves sharp rank for distinct outputs, not just a count of tuples.

For digit ceiling assign to each cell the label L(H)=sum_J s_B(c_J), where coefficients are collected after singleton and offset substitutions and s_B remains in the original radix. Digit subadditivity gives an upper bound for all tuples; the separated-composition construction has disjoint coefficient digit blocks and attains L(H) for all sufficiently large matching budgets. The sharp eventual digit cap is therefore the maximum L(H) over compatible positive-dimensional cells. Moreover restrict to cells attaining that maximum; their largest dimension gives the sharp count exponent for distinct digit-cap maximizers by the same bounded-multiplicity argument. This is an exact cell formula for the cap and dimension, not a claim that constructing the entire catalogue is cheap.

**Finite checks.** 100 random positive multilinear cells with at most four variables, radices 2,3,6, fixed period steps and offsets, and fixed composition totals from 26 to 50. Enumerated 395,749 phase tuples; none exceeded its coefficient-digit cap and every fixture attained that cap. These are controls of the composition/digit block mechanism, not a numerical implementation of the full weighted exact cover. No fixed-target arithmetic run.


## Explicit uniform stabilization and stable radix-saturated catalogue (23 December 2026)

**Prior-idea check at acd001d28adf04416d7466b6c576a5eb6bcdc870.** Checked THEORY.md, arithmetic-trees/index.md, the exact weighted catalogue and phase representation above, [ordinary critical precision and uniform stabilization](../critical-precision-and-uniform-stabilization.md) §§3–4, [ordinary polynomial intercept and bounded-token recovery](../../integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md) §§10,13,18 and [ordinary rank shells](../../integer-complexity/fixed-defect-rank-shells.md). Ordinary defect-only uniform shift and bounded carry displacement are already established ideas; their use with the exact weighted common-radix catalogue yields the following effective composite-radix extension, including inaccessible small shifts and an exact stable saturation cover. References for ordinary stability and exact covers: [Altman–Arias de Reyna](https://arxiv.org/abs/2111.00671), [Altman](https://arxiv.org/abs/1603.06122); for counting [Woods](https://arxiv.org/abs/1211.0020). No new claim for the classical ordinary shift bound itself.

Consider every positive integer n for which some nB^j is attainable, not necessarily n. Use full radix divisibility nu_B(n)=max{e>=0:B^e divides n}; for composite B this is not a single prime valuation. Set
```
 K_st(n)=min_{j>=0: n B^j attainable} (K_min(n B^j)-lambda j),
 D_st(n)=K_st(n)-kappa log n .
```
The minimum exists since shifted prices and lambda are integers and the growth lower bound applies. If it is first achieved at j0, attaching any efficient B^h, h above the conductor, achieves the same minimum. In particular D_st(B^i n)=D_st(n) for all i>=0, even if some intermediate shifts are not attainable or B itself has no efficient formula.

**Theorem (computable uniform stabilization).** From the exact weak weighted catalogue at threshold s, set its free *root-region* phase, if present, to zero (substitute the radix variable 1) in each member. Denote the resulting finite collection by G_s. Every G has positive constant coefficient c0: after removing the outer power, taking constant corrections in child regions supplies its constant term. For G=sum_J c_J x^J put
```
 V_G = nu_B(c0) + floor((sum_J s_B(c_J)-1)/(B-1)),
 V(s)=max_{G in G_s} V_G.
```
If the sublevel is empty, the claim is vacuous. Then for every radially attainable n with D_st(n)<=s, every j>=max(0,V(s)-nu_B(n)) is attainable and satisfies
```
 K_min(n B^j)=K_st(n)+lambda j.
```
In particular no extra conductor term is required in the uniform cutoff, and the statement covers arbitrary composite efficient radices.

Proof. For a positive-coefficient polynomial with c0>0, regard each digit of each coefficient as that many unit radix tokens. After evaluation at B^k, token positions are shifted but their total count T=sum s_B(c_J) is unchanged. Each radix carry merges B tokens into one and reduces count by B-1. Every initial token has a descendant final token, displaced by no more than the total number of carries. Choose a token at the lowest nonzero constant-coefficient digit, position nu_B(c0). Its descendant has position <=nu_B(c0)+floor((T-1)/(B-1)); since all coefficients and tokens are positive this bounds the lowest nonzero final digit, i.e. nu_B(G(B^k))<=V_G. This argument uses full radix divisibility and is independent of prime factorization of B.

Let j0 be the first attaining shift of n. If j0>0, take an efficient representation of nB^j0 in the s-catalogue. Any free root phase with exponent >=1 could be decremented by one, remaining in the same exact tail box and giving nB^(j0-1) at shifted cost reduced by lambda and identical defect. This contradicts minimality of j0. Thus the attained value is an evaluation of a member of G_s (also when the root phase was fixed). The token bound gives nu_B(n)+j0<=V(s). In particular whenever nu_B(n)>=V(s), j0 cannot be positive, so n itself is attained at the stable cost. Apply this observation to every shift nB^j with nu_B(n)+j>=V(s), using D_st(B^j n)=D_st(n), to obtain the claimed simultaneous stability. This last step avoids having to assume B itself efficient or append a conductor delay. One may sharpen V_G to the actual maximum radix valuation of G by finite evaluation modulo B^(V_G+1), taking representatives k=0,...,V_G+1 (larger powers are zero). This retains an exact certificate of the bound.

**Corollary (exact stable catalogue).** Take R=V(s). An integer n belongs to the radially attainable stable sublevel D_st<=s iff B^R n belongs to the ordinary weighted sublevel D<=s. In the exact ordinary catalogue split every free exponent into the singletons 0,...,R-1 and tail R+k; substitute fixed exponents and absorb tail baseline and cost. Every remaining positive-degree monomial now contains a B^R factor; keep precisely cells whose resulting constant coefficient is divisible by B^R. Divide every coefficient by B^R and subtract lambda R from the cost label. The resulting finite integral-coefficient catalogue represents exactly the stable sublevel, with every label a stable upper bound and at least one exact stable label per value. It may include n not attainable at shift zero, as it should in this definition. If original attainable n alone is required in a model without a leaf 1, impose attainability separately; do not infer it from stable membership. With 1 available the distinction disappears.

**Corollary (exact finite stability pattern).** For each catalogue representation of stable cost K_st(n), whether shift i with 0<=i<=R attains stable cost is equivalent to existence of an ordinary s-catalogue representation of B^i n with supplied label K_st(n)+lambda i. No such representation means either nB^i is unattainable or its cost is strictly greater. All i>=R are already attained; thus the first attaining shift and the first shift after which every shift is optimal are determined by a finite pattern, which can differ when B itself is not efficient. This pattern, as well as the choice of minimum stable label among duplicate representations, is Presburger-definable in tied phase variables. For equality between two finite polynomial evaluations in the same radix, move terms to a signed sum of powers, sort their affine exponent forms and split at gaps at least H where B^H exceeds the sum of absolute coefficients. Every separated cluster must cancel independently (otherwise the highest nonzero cluster, divisible by its minimum power, dominates the lower tail). Each cluster has bounded span, so enumerate its bounded integer offsets and exact coefficient cancellation; these are finite systems of linear equalities and inequalities. Cost labels are affine, and quantifying over alternate catalogue tuples is Presburger. The magnitude test n<=B^T uses the same cluster partition with the sign of its highest nonzero cluster. Consequently the count of distinct radially attainable n<=B^T with a given stability pattern is eventually quasipolynomial in T, via canonical least-cost then lexicographic representative and the Presburger counting theorem. This last count is at fixed s and fixed declared model, not a claim that finding all phase cells is fast.

**Control:** 25,000 positive multilinear radix evaluations, radices 2,3,4,6,10,12,17, 1–5 variables, coefficients with arbitrary low radix shifts and phases 0–29. Exact integer token-valuation bounds had zero violations, 283 equality instances; these test the carry bound rather than an exhaustive compilation of weighted stable catalogues. No fixed-exponent solving.


## Weighted polynomial-ray geometry and rational signed defects (23 December 2026)

**Prior-idea audit at 187e3dec71b842654094d3c0ee868cef3aeeb1b1.** Checked THEORY.md, arithmetic-trees/index.md, exact weighted catalogue and stabilization above, [ordinary asymptotic complexity](../../integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md) §§6–6.1 (signed/rational dichotomy), §§10,13 (exact ordinary intercept and dilation), [ordinary independent-gap borrow](../../integer-complexity/multiscale-borrow.md), [ordinary sparse digit chambers](../../integer-complexity/sparse-digit-chambers-and-cube-rigidity.md), and [canonical ternary digit map](../../research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md). The ordinary signed/rational asymptotic law and ordinary polyhedral chambers are already established in those sources. The extensions below concern general fixed weighted growth models, composite common radix, explicit rational ray fan, and exact periodic digit slopes. The finite exact cover depends on the above weighted theorem and the published ordinary comparison [Altman's bounded-defect cover](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna's stability theorem](https://arxiv.org/abs/2111.00671). No novelty claim for the ordinary underlying statements.

Here assume the unit 1 is an available leaf (not necessarily cheapest), so all positive integers can be constructed; keep K, B, lambda, and D as above. All costs shifted by the multiplication fee.

### Exact weighted asymptotic polynomial law

For a fixed nonzero polynomial P in Z[1/B][X] with nonnegative coefficients and integral constant, degree d, the following holds for large integral t:
```
 K_min(P(B^t)) = lambda d t + H(P),
 K_st(P(B^t)) = lambda d t + H_st(P),
```
where both intercepts are effectively computable integers. Positive constant polynomials are included separately. Sparse Horner evaluation clears B-denominators using a bounded shift, and uses efficient B powers once the phase gaps are large; thus supplied defect is bounded. Exact catalogue inversion gives the assertion, as follows.

For any fixed signed integer polynomial F in several variables at k in N^m, compare F(B^k) to a positive-region catalogue G(B^l). If F has B-local rational coefficients, clear a common B-power (the argument is unchanged). Write the signed difference as a finite sum of powers with fixed coefficients. Choose D with B^D exceeding their total absolute coefficient mass, then split ordered terms at exponent gaps >=D. Every resulting cluster must cancel independently. A G-monomial exponent therefore lies within bounded distance of an exponent of a positive source term; each cluster has bounded span. For each free region of G take the path monomial of the preceding section: these rows form a triangular unimodular matrix, even after fixed phases. Enumerating the matching source row and bounded integer offset for each selected row gives finitely many integral affine candidates
```
 l = U^(-1)(V k + c).
```
Check candidate nonnegativity and polynomial evaluation by bounded-cluster equality. This yields exact finite polyhedral cost cells for the ordinary weighted sublevel; minimizing all feasible cost labels gives intrinsic cost (every efficient representation appears). The stable version applies the same argument to a single uniform scaled input, subtracting its common price.

On a ray k=t v with nonnegative integral direction v, each candidate is l=A v t+b. Candidate feasibility is eventual and the signed identity is equivalent to cancellation of the coefficient groups at equal slopes; distinct integral slopes are separated by at least t. Thus all equality and availability decisions stabilize after a finite threshold independent of v for fixed F and defect bound. Refine the positive orthant by rational hyperplanes comparing source support rows, rows of A, and composed source/catalogue exponent rows. On each relative interior of this finite fan, slope-group memberships, their coefficient signs, feasibility, and matched degree are constant or fixed linear forms of v. If the collapsed ray polynomial F(X^v) has nonnegative coefficients and is nonzero, a sparse Horner upper bound on the intercept is uniform over v (only finitely many coefficient sums of the fixed source and at most the original number of terms occur). Choose one exact catalogue at that defect cutoff. By positive full monomial, every feasible label has slope lambda deg(F(X^v)); minimum constant term over the same feasible candidates is constant on each cone. Hence the weighted ray intercept is piecewise constant, slope piecewise linear, with a uniform integral-ray onset. For a fixed affine offset k=a+t v, absorb B^a into source coefficients first. Ordinary specialization B=3 is covered by the earlier digit-chamber result. This weighted construction is effective but not a practical claim about catalogue sizes.

### Rational signed-polynomial extension with an exact digit slope

Let P in Q[X] have degree d>=1 and positive leading coefficient, and suppose P(B^t) is a positive integer for infinitely many t. Along each eventually admissible residue phase, its ordinary and stable weighted defects are bounded iff every coefficient of P is nonnegative and in Z[1/B]; otherwise both defects are Theta(log t). More precisely its base-B digit sum is eventually affine in t on each admissible residue phase, with an explicit nonnegative rational slope.

To prove the digit statement, choose s>=0 so Q(X)=B^s P(X)=sum q_i X^i has all coefficient denominators dividing M coprime to B. Multiplication by B^s preserves digit sum. On each residue phase t modulo h=ord_M(B) (h=1 if M=1), define suffix Q_i(X)=sum_{j>=i} q_j X^{j-i}. Its fractional part at X=B^t is fixed. The omitted lower tail in Q(X)/X^i tends to zero and has eventually fixed sign. Thus for sufficiently large t the floor is Q_i(X)-theta_i, where theta_i is the fixed fractional part when nonzero, and otherwise is 1 if the omitted tail is negative, 0 otherwise. Set theta_0=theta_(d+1)=0 on integral evaluation phases. The base-X digit blocks of Q(B^t) are the integers
```
 b_i = q_i + B^t theta_(i+1) - theta_i,  0<=b_i<B^t .
```
They follow by subtracting B^t times the higher floor from the lower floor, so have disjoint base-B digit positions. If theta_(i+1)=0, the block is a bounded constant. If theta_(i+1)=1, the block is B^t minus a fixed positive integer, with digit slope B-1. If 0<theta_(i+1)<1, its base-B expansion is purely periodic with period dividing h (denominator coprime to B); its length-t prefix has digit slope equal to the period's mean digit. The actual block differs from this prefix by a bounded integer constant on the residue phase. That correction affects only boundedly many low digits: in one digit period there is a digit below B-1 (stops carry) and a nonzero digit (stops borrow). Because the suffix pattern is fixed on the phase, the digit-sum correction is eventually constant. Summing blocks proves the exact eventual affine digit-slope formula, where the slope is sum_i mean_B(theta_(i+1)) (mean_B(0)=0, mean_B(1)=B-1). It is zero iff all theta_i vanish, which holds iff all q_i are nonnegative integers. Otherwise at least one strictly positive slope appears. The sharp weighted digit-defect inequality above, also for stable defects, yields the Omega(log t) lower bound in the positive-slope case.

For completeness the matching upper bound extends to any rational denominator. Write P=R/D with integer polynomial R of positive leading coefficient. Choose each admissible residue phase of B^t mod D after the B-supported preperiod; let D=D0 M0 with D0 supported on primes of B and gcd(M0,B)=1. Choose an integer r in that residue class sufficiently large that R(DZ+r)/D has nonnegative integer coefficients: for each positive-degree coefficient divisibility by D is automatic, the constant is integral by admissibility, and the signs follow from large positive shift via Taylor coefficients. Pick t0 in this class large enough that D0 divides B^t0 and B^t0>r, and h0=ord_M0(B) (or 1). For t=t0+h0 j,
```
 (B^t-r)/D =
 [B^t0(B^h0-1)/D] (1+B^h0+...+B^(h0(j-1))) + (B^t0-r)/D.
```
All fixed coefficients here are positive integers. The repunit S_j in radix U=B^h0 satisfies S_(2j)=S_j(1+U^j), S_(2j+1)=U S_(2j)+1. Efficient powers for sufficiently large phases and finitely many smaller exceptions give K_min(S_j)<=lambda h0 j+O(log j) by binary recursion. Thus the integer Z=(B^t-r)/D costs <=lambda t+O(log t). Evaluating the nonnegative integer polynomial R(DZ+r)/D by Horner gives K_min(P(B^t))<=lambda d t+O(log t), matching the digit lower bound on positive-slope phases. In the zero-slope case P has nonnegative B-local coefficients; its constant is integral if large evaluations are integral, and the exact weighted polynomial law above applies. This provides the same dichotomy for composite efficient radix and arbitrary finite prices, not only the ternary literal-one model.

**Controls.** 4,000 signed rational polynomials (degree 1–5, denominators 1–18, radices 2,3,4,6,10,12,17); select admissible phases after clearing radix-supported denominator primes. Exact BigInt evaluations at t,t+h,t+2h agreed with predicted periodic affine digit increments in every case (324 zero-slope, 3,676 positive). This checks the digit mechanism; the weighted exact complexity conclusion uses the sharp inequality and explicit constructions. No fixed-target solver computations.


## Weighted support grades and exact cheapest-label equality (23 December 2026)

**Existing-idea audit at 311107a68fa2db49103457067551fefe0a1fe280.** Checked THEORY.md, arithmetic-trees/index.md, the weighted region leading-coefficient ledger and polynomial-ray law above, [ordinary support recurrence](../../integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md) §§11,16–17 (including latest 23-term range), [saturated forest and near-cube gap](../../integer-complexity/saturated-forest-and-near-cube-gap.md), and [general-tree state/feasibility](../../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md). The ordinary collision-allowed/direct support bounds and ordinary forest structural results are existing. The extension here characterizes *exact equality in the weak support bound* for arbitrary weighted alphabets distinguishing ordinary and radix-stable costs; no claim that the unrestricted weighted support optimum always equals the direct recurrence. It follows from the weighted exact catalogue, not an identification of all weighted formulas with ordinary ones.

For a normalized finite nonempty support S (minimum zero), let g(S) be the minimum number of literal constant-insertion operations in the abstract support grammar with translations and Minkowski sums, allowing sum collisions. Let g_cf(S) be the same recurrence but all sums must be direct, i.e. unique sum decomposition. The singleton has grade zero. For either grade, minimize 1+grade(normalize(S without min)) and grade(A)+grade(B) over normalized nontrivial A+B=S (direct in the second recurrence). This is precisely the support recurrence in the ordinary source, as a combinatorial definition independent of weights.

Write tau=min_leaf_price+a, B the efficient radix, lambda=kappa log B. For a nonnegative fixed univariate polynomial P, if the ordinary or stable weighted cost along B^t has a bounded intercept H, its limiting defect satisfies
```
 H - kappa log(lc P) >= tau g(supp P).
```
Here stable means radially attainable as above; no general attainability of polynomial evaluations is asserted when leaf 1 is absent. The same bound applies to an intercept reached along an infinite subsequence by exact catalogues.

Proof. In a tail-optimal affine phase representation, specialize all zero-slope phases. Call a region active if its remaining efficient power has strictly positive slope in t. Let r be the number of active nonroot regions and q the number of correction edges having some active region below them. Hence q>=r. At each such edge the correction disappears from the full polynomial leading coefficient, leaving its exact recorded price >=tau in the limiting normalized defect. All other fixed factors have nonnegative defect; the weighted region ledger gives H-kappa log(lc P)>=q tau. On supports, each active nonroot phase shifts that subtree by a positive exponent, and its parent correction adjoins zero, costing one abstract insertion; an inactive own phase leaves nonzero constant inside its child, so its correction adds no new support. Products correspond to Minkowski sums, exterior scale/translation is irrelevant. Thus g(supp P)<=r. The argument is unchanged for a fixed radix-scaled stable polynomial, since support and limiting defect are invariant under this normalization. This proof does not require the stronger fee condition for comparing p-adic pruning to intrinsic defect.

**Theorem (sharp equality, no uniqueness assumption on cheapest labels).** Let P be nonconstant, monic with coefficients 0/1, P(0)=1, and S its support. Then
- Ordinary asymptotic equality H(P)=tau g(S) occurs iff g(S)=g_cf(S) and label 1 has minimum leaf price.
- Stable equality H_st(P)=tau g(S) occurs iff g(S)=g_cf(S) and some minimum-price leaf label is a nonnegative integral power of B (including B^0=1).

These are equivalences for eventual equality, or for attainment of the stated intercept infinitely often. The sufficiency in the stable clause supplies radial attainability itself for all sufficiently large t. If leaf 1 is available but not cheapest, the ordinary bound may be strictly larger even when the stable bound attains equality. No cheapest-label uniqueness, extra digit condition, or arbitrary root phase feasibility hypothesis is needed.

Proof of necessity. Equality in the support-ledger lower bound forces g(S)=r=q and every active correction has price exactly tau. Positive leaf prices and nonnegative fees imply its smaller subtree is a single minimum-price leaf (no nontrivial tree can have W=min_leaf_price). Every remaining fixed factor has zero defect and hence is an efficient B power. Since q=r, no inactive-own-phase edge can have active descendants; after contracting constant factors the active forest has forms
```
 F_v(X)= c_v + B^{b_v} X^{a_v} product_{w child of v} F_w(X),
 a_v>0, b_v integer, c_v a globally cheapest leaf value.
```
For equality on an infinite ray subsequence the finite affine recovery argument above supplies one such tail representation. The root expression is an exterior B-power times the component forest product. Because P has constant 1, its own root slope is zero. In the ordinary case the exterior scalar is an actual positive integer (fixed efficient factors), and the component constants c_v are positive integers. Their product times that scalar equals 1. Hence every component root label is 1 and it is cheapest. For stable equality the original polynomial may first be multiplied by B^R, so the corresponding constant is B^R, but the following normalization applies equally.

Normalize each component to be monic. By Gauss's lemma each monic rational factor of the monic integral P is integral; its constant is a positive integer and the product of constants is 1. Hence each normalized component has constant 1 and is exactly F_v/c_v. Since all other normalized components have constant 1 and nonnegative coefficients, each has coefficients in {0,1}. Its smallest positive coefficient is
```
 B^{b_v} (product_child c_w)/c_v.
```
It must equal 1. Removing the constant and factoring out X^{a_v} gives the product of child normalized factors F_w/c_w, again monic integral with coefficients 0/1 and constant 1. Repeat the Gauss argument recursively. Therefore every relation c_v=B^{b_v} product_child c_w holds. At an active leaf this requires c_v=B^{b_v}, an integral B power, and induction gives the same property for all active labels. This proves the necessity of at least one cheapest B-power label for the stable clause. All normalized forest factors now have unit coefficients; at every product any monomial collision would create coefficient >=2, impossible. Hence the same minimum forest has direct sums throughout, so g_cf(S)=g(S).

Proof of sufficiency. Take a collision-free forest realizing grade g(S). If cheapest leaf 1 exists, use its constant at each insertion and an efficient power B^{a_v t} for each active shift; for all large t every such phase is attainable. The resulting polynomial P has supplied cost lambda deg(P)t+tau g(S), so the lower bound proves ordinary and stable equality. More generally if any cheapest label is c=B^u, u>=0, use it at every node and choose shift exponent a_v t+u(1-number of children). These are all sufficiently large for t large, even when the fixed offset is negative. By induction each resulting component is c times its normalized forest polynomial. If there are m roots, the product is B^{um} P(B^t), with supplied cost lambda deg(P)t+lambda um+tau g(S), since the sum of offsets is um. Normalizing this scale gives the stable intercept upper bound, matching the lower. This is a genuine radially attained construction without needing the unit label.

Consequences. The ordinary literal-one case has tau=1 and c=1, recovering the grade equality implication. If g_cf=g+1, then ordinary and stable intercept equal g+1 in that model (integer gaps), but for general tau>1 the strict lower improves only to tau*g+1 in scaled integer prices. Any weighted stable equality when 1 is not cheapest but another B-power label is, is a genuine distinction from ordinary equality. Example alphabet (1,price2),(2,price1), fees zero: B=2, lambda=tau=1. For P=X+1, stable intercept is 1 by using the cheapest label 2. The ordinary value 2^t+1 is odd, so every expression must contain label 1. Replacing one such leaf by 2 increases or preserves value and reduces cost by one. Growth then implies the original cost at least t+2; the construction adding the price-two unit to 2^t attains t+2. Thus ordinary intercept 2, stable intercept 1, without any target-specific test.

**Controls:** 2,000 random positive-shift forests up to eight nodes, radices 2,3,4,6,10, cheapest candidate B^u with u=0..3. Direct integer evaluation using offsets u(1-number of children) matched the scaled formal forest polynomial at every node; 824 generated root products happened to have 0/1 coefficients. This tests the scale construction, not the universal optimality proof. Prior ordinary unit support threshold 23 terms in §17.10 is unchanged.


## Uniform defect-parameterized weighted inversion on succinct inputs (23 December 2026)

**Overlap audit at f5dd106ff870ab09e2189e89aea9374de6805174.** Checked THEORY.md, arithmetic-trees/index.md, this canonical finite-core theorem and exact catalogue/phase/stabilization results above, [ordinary asymptotic proof audit](../../integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md) §§12.3–12.4 (already proves constant-candidate sparse ternary inversion and uniform ordinary FPT), [ordinary two-exponent catalogue query](../../integer-complexity/arithmetic-literature-review-bounded-defect-catalogue-query-cost.md), [Altman implementation audit](../../integer-complexity/arithmetic-literature-review-altman-source-audit-and-square-root-free-lookup.md), and [canonical state/feasibility](../../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md). The exact *ordinary* algorithm is prior work; the result here is its uniform weighted analogue from the declared-weight finite-core theorem, with a smaller per-template digit-token budget and stable query valid for composite radix and no unit assumption. Published comparison: [Altman, Integer complexity: Algorithms and Computational Results](https://arxiv.org/abs/1606.03635), [Altman, exact cover](https://arxiv.org/abs/1603.06122), [He, improved algorithms](https://arxiv.org/abs/2308.10301). The latter general single-value running time is measured in the numerical value, not defect-parameterized sparse binary positions. No claim of improving unrestricted worst-case exponent or of a particular implementation speedup.

Fix the finite weighted model; all hidden constants may depend on it. Recall lambda=kappa log B is an integer after scaling prices. For any positive n define the integer growth budget b0(n)=ceil(kappa log n)=ceil(log_B n^lambda). Let h>=0 be an integer. The input may be standard binary digits or the exact list of nonzero base-B digit positions/digits, with positions in binary and total encoding length L.

**Theorem.** Decide whether K_min(n)<=b0(n)+h, and if yes compute K_min(n) exactly, in 2^{O((h+1)^2)} poly(L) time, for the fixed weighted model. A no answer includes unattainable values. The same bound holds for K_st(n)<=b0(n)+h and exact stable cost on yes, allowing radial attainability rather than initial attainability. Neither algorithm requires a precomputed exact truncated catalogue or factoring the numerical input. The result also gives a finite verifiable exhaustive candidate search for the budget decision.

### Unfiltered finite grammar of exponential size

An optimum of cost at most the target budget has D(n)<=h+1. Apply the existing Theorems 2–3 with s=h+1. The sum of correction subtree costs is O(h+1); the sum of all positive-defect terminal costs is O(h+1), since terminal values are bounded by the fixed threshold N and positive terminal defects have a fixed positive gap. There are O(h+1) product regions and corrections. Enumerate the extracted region tree, ordered lists of bad terminal subtrees, and actual smaller correction subtrees of these total bounded costs. A subtree with positive prices has its leaf count bounded by its cost up to a fixed constant, hence its binary node count bounded too, even when gate fees vanish. A plane-tree parenthesis encoding with finite tags for region, terminal, correction, and leaf labels serializes such skeletons in O(h+1) symbols; permuting arbitrary subtrees is unnecessary. Thus at most 2^{O(h+1)} choices suffice. Efficient-block multiplicities are not enumerated: replace each region by a common-radix semigroup exponent, split into finitely many singleton exceptions and one conductor-tail variable (or the strictly positive variant for otherwise empty regions). The per-region number of choices is fixed by the model. This produces <=2^{O(h+1)} unfiltered multilinear region templates G of dimension d=O(h+1), shifted labels C=O(h+1). Every assignment is a genuine expression and every qualifying optimum appears. There is no need to truncate defects inside this cover: the final integer cost test handles extraneous images.

Let T_G=sum_J s_B(c_J) in G=sum_J c_J X^J. The base assignment at all free phases zero is a genuine construction of shifted cost C=O(h+1), including its tail baselines; growth gives G(1,...,1)<=exp(rho C)=2^{O(h+1)}. Hence both number of support monomials and digit-token mass T_G are 2^{O(h+1)}. The region path rows (as in the ray theorem above) form a triangular unimodular matrix. Even with fixed intermediate regions, a selected path row is the indicator of its free ancestors and itself, because one chooses constant corrections at all other branches. Its effective coefficient is positive.

### Exact per-template inversion with carry conservation

For target n, let w=s_B(n), and let Pos(n) be the set of nonzero digit positions. In any representation by G, the total number of carries in token normalization is exactly
```
 C_G(n) = (T_G-w)/(B-1).
```
Reject a negative or nonintegral value. This exact budget is often much smaller than a worst-case total coefficient bound. For each selected path row U_i choose the lowest digit of its coefficient c_i, at offset nu_B(c_i). Its descendant final token has some position p in Pos(n) and has moved by at most C_G(n) carries, so
```
 U_i dot k belongs to {p - nu_B(c_i) - j : p in Pos(n), 0<=j<=C_G(n)}.
```
Discard negative row values. There are at most w(C_G(n)+1) candidates per row. For the exterior root phase, if present, the constant token after setting that phase to zero also bounds the root exponent in [max(0,nu_B(n)-nu_B(c0)-C_G(n)), nu_B(n)] (all other token positions are at least the root exponent; the chosen constant token cannot move farther than the global carry budget). This optional interval filter preserves every representation. Choose the row values recursively in parent-first order and recover k_i as its selected row value minus its nearest free ancestor's row value (zero for a root). The triangular system is integral, no integer programming/factoring needed. Reject negative phases. Verify G(B^k)=n by sparse radix token carrying (at most T_G carries, manipulate exponent keys in binary), then test C+lambda sum k_i against the integer budget and minimize among passing values. A constant template needs only equality verification.

The candidate count per template is at most (T_G(T_G+1))^d=2^{O((h+1)^2)}. Each sparse evaluation uses <=2^{O(h+1)} tokens and polynomial bit work in their position sizes; positions are never expanded into a dense integer. The input base-B digit sum, positions and equality can be computed directly from succinct digits. For ordinary binary input, radix conversion is polynomial; to compute b0, sparsely form n^lambda (lambda a fixed integer), carry and inspect its highest digit, testing whether it is a pure B power. This works in polynomial sparse-input length because the exponent lambda is constant for the model. Thus the whole decision/minimization has the claimed bound. Rejecting all templates and their finitely many path choices is an exact negative certificate relative to the proved finite-core enumeration, not merely a failed search with heuristic pruning.

### Stable query, same asymptotic bound

Use the same unfiltered grammar, set its root phase (if free) to zero and apply the full-radix carry bound of the stabilization theorem. This gives an effective V<=2^{O(h+1)} over all such root-zero polynomials: coefficient digit mass <=2^{O(h+1)} and constant radix valuation O(h+1). The proof of the uniform cutoff works without exact truncation because decrementing a free positive root exponent stays in a genuine tail and preserves defect. If D_st(n)<=h+1, nB^V has ordinary cost equal to the stable cost plus lambda V, even when n itself is unattainable. Conversely any ordinary witness at that shift supplies a stable upper bound. Therefore apply the ordinary algorithm once at sparse shifted n B^V and integer budget b0(n)+h+lambda V, whose excess over b0(nB^V) is still h. The position shift V has only O(h+1) bits, so the time bound stays the same. On yes subtract lambda V from the returned cost; on no no stable witness meets the threshold. The finite stability pattern may also be recovered by scanning shifts j<=V with the corresponding exact target budget, still within 2^{O((h+1)^2)} poly(L). This is a weighted extension of the ordinary FPT algorithm, not a replacement of the unparameterized general algorithms.

**Controls.** 300 random positive region-polynomial inversion fixtures, 1–3 variables, radices 2,3,4,6,10, compared all returned solutions in phases 0–5 against exhaustive enumeration. Zero misses/extras; 55 cases immediately rejected by exact digit-mass filter. Also 100 random separated region templates evaluated in sparse form with exponents of magnitude 10^30, 301 selected path-row token/descendant checks, zero failures, without constructing enormous integers. These are scoped inverse checks, not timing or correctness claims for an unrestricted numerical solver.


## Exact simultaneous unit-prime closure and finite lifting for weighted defect sublevels (23 December 2026)

**Overlap audit at 43cb6ee156eaf5648bdbba8bafe0d2cc7a56d558.** Checked THEORY.md, arithmetic-trees/index.md, the exact weak/strict catalogue, residue-shell and stable-catalogue sections above, [general-tree state and feasibility](../../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md), [structural divisibility and reconstruction](../../research-ops/consolidation-2026-12-15/structural-divisibility-and-reconstruction.md), [uniform stabilization](../critical-precision-and-uniform-stabilization.md) and [ordinary profinite local zeros](../profinite-defect-lifting-xxi.md), especially §§1–3. The latter already proves a finite simultaneous zero test for ordinary low-defect trees using fresh outer multiplier variables and compatible CRT lifts. The residue-shell section here gives finite-modulus exact counts, not the simultaneous closure at all precisions. This synthesis is a strict extension in declared costs and arbitrary *scalar* multiaffine catalogue polynomials: it computes the entire joint unit-prime image as finite boxes, not just whether zero is in it. Repository text searches for 'multiaffine balls', 'clopen boxes', 'p-adic image ball', 'unit phase image', 'weighted uniform finite lifting' returned no matches; absence is not proof of novelty. No priority claim.

**Scalar multiaffine ball lemma.** Let p be prime, F a multiaffine polynomial over Z_p, and input box x_i=a_i+p^(e_i)z_i, z_i in Z_p, e_i>=0. Expand

    F(a+p^e z)=c_empty + sum_{nonempty S} c_S prod_{i in S} z_i.

Put h=min_{S nonempty} v_p(c_S), with infinity if all nonconstant coefficients vanish. The exact image of the box is c_empty+p^h Z_p (a singleton when h=infinity).

Proof: membership in this coset follows from all nonconstant coefficients being divisible by p^h. If h is finite, choose a variable j in a minimizing S. The coefficient of z_j in the expansion is a multiaffine polynomial G in the other variables; p^(-h)G modulo p is not the zero polynomial. A nonzero multiaffine polynomial over F_p is not identically zero on F_p^d: induct on variables by evaluating the last at 0 and 1 to separate the two coefficient polynomials. Fix every remaining variable to residue representatives with G/p^h a unit, which is therefore exactly of valuation h. Varying z_j over Z_p realizes its full affine ball. Its center differs from c_empty by a multiple of p^h; this is the desired coset. No smoothness of the original unscaled polynomial is required. This is scalar; for a vector of outputs, shared variables can impose correlations, e.g. (x,x) has only diagonal image, so individual balls are not a product theorem for vectors.

**Independent CRT unit phases.** Fix any finite nonempty set P of primes coprime to the common efficient radix B of the weighted catalogue. For odd p choose L divisible by ord_p(B); for p=2 choose it divisible by ord_4(B), since B then is odd. A single common L (their lcm suffices) works. Put E_p=v_p(B^L-1) (>=1 for odd p, >=2 for 2). LTE or the usual principal-unit filtration shows that B^L generates a dense subgroup of 1+p^(E_p)Z_p: at precision E_p+j its order is exactly p^j. Consequently for any r in [0,L-1],

    closure{(B^(r+Lk))_{p in P}: k>=0}
      = product_{p in P} B^r(1+p^(E_p)Z_p).

The inclusion is immediate; for the reverse, each local desired principal unit at precision E_p+j_p determines one exponent class modulo p^j_p. The moduli are pairwise coprime, so ordinary CRT gives a common nonnegative k. It can be chosen arbitrarily large. Independent phase variables allow this simultaneously coordinate by coordinate. This choice of a common base period handles all shared order restrictions; mixing arbitrary distinct local initial residues without a common r would be unsound.

**Exact box theorem.** For any fixed rational defect threshold s>=0 (weak, or strict where nonempty), take the exact weighted catalogue above. For each template F and each vector r in {0,...,L-1}^d, at prime p use the translated multiaffine polynomial F(a+p^(E_p)z) with a_i=B^(r_i). If h_{F,r,p} is its minimum nonconstant coefficient valuation and b_{F,r}=F(B^r), then the joint closure of the sublevel in prod_{p in P} Z_p is precisely

    union_{F,r} product_{p in P} (b_{F,r}+p^(h_{F,r,p}) Z_p).

Proof: the exact catalogue gives all integer sublevel values and only sublevel values. Split each exponent by r modulo L; their simultaneous closure is the product of local principal-unit boxes, since the CRT lemma applies independently to each variable. A polynomial is continuous, so the image of this compact closure equals the closure of its dense integer-phase image. For each prime separately the scalar lemma computes its full image, and the local input boxes are independent across distinct primes. Taking the finite union proves equality.

One can ensure finite h (and hence a finite union of clopen boxes, not singletons) without changing the closure: replace every F by B^c YF, where c>=1 is an efficient exponent conductor and Y=B^k, k>=0, is a new independent exterior variable. This multiplies by an efficient block product of exponent c+k, leaving supplied defect unchanged. Conversely for any integer output from F and any finite collection of prime-power precisions, choose c+k divisible by all the relevant orders; the modified output is congruent to the original. Thus the two closure unions are equal, including constant template cases. The polynomial is now nonconstant and its translated nonconstant coefficient minimum finite.

**Consequences.** Let H_p=max_{F,r} h_{F,r,p} for this finite nonempty modified catalogue. For any target vector t in prod Z_p, the following are equivalent: t is in the closure; there is a template box containing t; at the *single finite precision* p^(H_p) for every p there exists an actual sublevel integer congruent to t at those precisions. If all those congruences hold, then the corresponding box contains t; conversely every box point is approximable at every finite precision by actual sublevel integers. This gives uniform simultaneous lifting for the full tuple of target residues, not merely divisibility by all p; in particular arbitrarily high simultaneous prime divisibility is decided by checking those finite caps. Empty sublevels are handled separately by an empty catalogue. For each individual choice of finite precisions j_p, the exact set of actual residue tuples is the projection of the same finite union, since each residue class is open. No correctness assumption about joint vector-valued output images or about the number of required boxes is made. The algorithm is effective (compute orders, L, translated coefficients, integer valuations) but no efficient bound in the size of P or model prices is claimed.

The stable and ordinary defect sublevels have identical joint closures at these unit primes: ordinary points belong to the stable sublevel. Conversely a stable point n (even if only an efficient shift of it is attainable) has a shift nB^k attaining its stable defect. Subsequent shifts by every exponent >=conductor have the same defect, so choose total shift divisible by every desired local order and sufficiently large. This supplies ordinary sublevel points congruent to n at arbitrary simultaneous precisions. The reverse inclusion follows. This works for strict or weak threshold and does not require 1 to be a label or the fee-sensitive p-adic pruning inequality. It is restricted to p not dividing B; at radix-supported primes compactification, rather than unit CRT independence, is required.

**Exact finite controls.** For 240 deterministic multiaffine signed integer polynomials of dimension 2 or 3, input box radii p^E with p in {2,3,5,7} and E in {1,2}; exhaustively enumerate each coordinate modulo p², compare all scalar outputs modulo p^(E+2) with the projected predicted ball, including cardinality. All 150,000 evaluated tuples matched. Separately for B=3, primes 2,5,7, L=12 and E=(4,1,1), 32 two-variable polynomials and initial residue vectors r were checked by all 70² pairs of tail exponent choices (independent local orders 2,5,7 at respective precisions E+1). All 156,800 evaluations lay in the predicted joint boxes and every projected box point was attained, verified by cardinality. These finite exact controls test the scalar and CRT mechanisms, not full enumeration of weighted catalogues. No dyadic endpoint is used.


## Mixed radix-supported/unit-prime fibers and an explicit uniform full-radix precision (23 December 2026)

**Overlap audit at 9a891335cf1913b7b16eeae97c164a0d27d1cf0c.** Read THEORY.md, both topical indexes, the exact finite catalogue, digit-token uniform stabilization and the preceding unit-prime box theorem, [ordinary profinite local zeros](../profinite-defect-lifting-xxi.md), [uniform stabilization](../critical-precision-and-uniform-stabilization.md), [general-tree state and feasibility](../../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md) and [divisibility and reconstruction](../../research-ops/consolidation-2026-12-15/structural-divisibility-and-reconstruction.md). The current unit-prime closure theorem does not handle radix-supported local factors. The previous stabilization uses bounded carry displacement to estimate radix valuation, not full mixed fibers. The following is a strict extension of both mechanisms; ordinary literal-one theory is the specialization B=3 with the corresponding exact catalogue. It concerns scalar polynomial images, not arbitrary simultaneous vector-valued outputs, and does not require the cheap-unit or fee threshold.

Let S be a nonempty finite set of primes dividing B, and U a finite set coprime to B, disjoint from S. For a positive integer coefficient multiaffine catalogue polynomial F (zero coefficients allowed), fix a formal limit of its independent phases by choosing a subset J of phases which diverge; the remaining exponents k_i are fixed nonnegative integers. The radix-supported coordinates of its joint limit are all equal to the *same* ordinary nonnegative integer

    m = F(y_1,...,y_d),  y_i=0 for i in J, y_i=B^k_i otherwise.

At each p in U the fixed coordinates remain their fixed powers and the divergent coordinates range over the joint unit phase groups of the preceding theorem. Indeed each integer exponent sequence either has a constant subsequence or a subsequence diverging to infinity; pass to such subsequences for finitely many variables. Divergent powers tend to zero at every prime in S, but their unit coordinates lie in the compact procyclic unit closure. Conversely approximate arbitrary unit-tail coordinates through common CRT exponent choices tending to infinity. Continuity gives exactly this mixed limit, and a finite catalogue permits choosing one recurring F. No assumption about independence of different radix-supported coordinates is valid: they all describe the same m.

**Exact finite fiber at fixed m.** To describe the entire U-coordinate fiber over m>=0 at all primes in S, enumerate F and J and fix each nondivergent exponent in 0<=k_i<=floor(log_B m) for m>0; when m=0 take J to be all variables. Retain assignments with displayed degeneration equal to m. For each retained assignment, the U-coordinate image is the finite union of scalar boxes obtained by applying the preceding unit theorem to the polynomial in the remaining free (divergent) variables after substituting the fixed powers. Do not add an exterior free factor to that polynomial unless independently justified: a singleton fiber is allowed and may be essential.

Here is why the finite exponent bound is exact, despite possible invisible phases in a particular degeneration. A nondivergent variable appearing in any surviving monomial of the degenerated polynomial satisfies B^k_i<=m because its monomial has positive integer coefficient and all other factors >=1. If a nondivergent variable is invisible (every monomial containing it is killed by another zero variable), declaring it divergent as well leaves the degenerated value unchanged. In U it can approach its formerly fixed power, by choosing exponents diverging in every required unit-order congruence class. Repeating for all invisible variables yields the bounded representation without losing any mixed point. When m=0 no monomial survives, so all variables can be declared divergent. This proves the finite description and shows there is no mixed point whose S-coordinates are unequal or not images of the same nonnegative integer.

**Uniform full-radix cap for this mixed fiber.** There is a concrete cutoff, independent of every unit-prime precision, at which a congruence to m modulo a power of B is already equivalent to being in the projected mixed fiber. In particular this is stronger than just saying that the finite-precision images converge eventually for each fixed unit modulus.

For a particular template put
```
T = sum over monomials of s_B(coefficient);
C = floor((T-1)/(B-1));
h0 = max over nonzero coefficients of floor(log_B coefficient);
L = floor(log_B m) for m>0, L=-1 for m=0;
H_F(m) = 1+max(L, d*max(L,0)+h0+C).
```
Use H(m)=max_F H_F(m) for a finite nonempty catalogue. Let Q be any positive integer coprime to B, however large. Then the residues modulo Q of actual sublevel integers congruent to m modulo B^H(m) are *exactly* the modulo-Q projection of the finite mixed fiber above. The same equality holds for any larger H.

Proof of upper inclusion. In F(B^k) regard each coefficient digit as that many unit tokens, shifted by the sum of the appropriate phases. There are initially T tokens; any base-B carry merges B tokens into one and decreases their total by B-1. Consequently there are at most C carries and every initial token's descendant position differs from its starting position by at most C. Let J be the phases with k_i>L. Call initial tokens belonging to monomials avoiding J retained, and the others removed. For m=0 this retains only the constant coefficient tokens. Every retained token starts at a position <=d*max(L,0)+h0, so its final descendant lies strictly below H. Every removed token starts above L and cannot move down. Since the evaluated integer is congruent to m modulo B^H, all final tokens below H are at positions <=L (no such tokens at all if m=0). Hence retained tokens all end at <=L; removed tokens all end above L. A carry cannot combine a retained and removed token, since their descendants would coincide and violate these two disjoint position constraints. Weight is conserved under carries. Therefore the sum of retained token weights is exactly m. But that sum is exactly F with the phases J zeroed, and all other original exponents <=L. This is precisely a qualifying bounded degeneration. For unit residue modulo Q, the actual values of the phases in J have the same residues as a sequence diverging in their respective multiplicative-order congruence classes, so the actual value's Q-residue belongs to the mixed fiber.

Conversely a qualifying degeneration with a unit-prime point can at any finite Q-precision approximate that point by choosing the divergent exponents simultaneously sufficiently large (at least H) in the required unit-order congruence classes, using the CRT theorem. Then their radix-supported powers vanish modulo B^H and the fixed degeneration gives exactly residue m. The resulting integer is an actual sublevel value by the exact catalogue. This proves equality and its uniformity in Q. For S a proper subset of the primes of B, the mixed *closure* description still holds, but the explicit cap uses the full modulus B^H, not merely one prime divisor; that distinction is essential.

**Consequences and limits.** For any desired collection of unit-prime powers, congruence to m at this one explicit radix precision allows the entire compatible unit residue set to be computed from the finite degenerate-fiber catalogue, with no new search over phase exponents as those unit precisions increase. A fiber may have singleton boxes (all effective phases fixed), so a uniform unit-prime precision deciding equality to *every* p-adic target is not inferred in this mixed case. If m=0, the mixed fiber ordinary/stable closures on units agree and equal the pure unit-prime closure: multiply any sublevel integer by arbitrarily large efficient B powers congruent to one at the chosen unit precisions; this sends every radix-supported coordinate to zero and preserves defect. This last argument does not identify nonzero ordinary and stable fibers when the radix-supported coordinate is fixed.

**Exact finite replay.** 180 deterministic positive-coefficient multiaffine fixtures (two or three variables, radices 2,3,4,6, unit moduli 5,7,11, m obtained from a finite degeneration or chosen small) were checked by enumerating an exact finite exponent quotient for the combined modulus B^H Q: exponents 0..H-1 and all tail order positions H..H+ord_Q(B)-1. Compare the actual Q-residue set among tuples giving radix congruence to m against the predicted set from all degenerations with fixed exponents <=floor(log_B m), varying free exponents over their unit order. All 1,740,243 phase evaluations matched; 250 qualifying bounded degenerations occurred. This checks the explicit cap exactly, not the enumeration of the entire weighted catalogue. No fixed numerical exponent or dyadic certificate is involved.


## Single supported-prime precision and signed-polynomial extension (23 December 2026)

**Overlap audit at 4542f88a3de23441699a19e9b30b7a1bcb2c2030.** Checked THEORY.md, both topical indexes, the mixed radix-supported/unit-prime fiber theorem immediately above, the original weighted exact catalogue, [critical precision and uniform stabilization](../critical-precision-and-uniform-stabilization.md), [general exact state map](../../research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md), [ordinary profinite lifting](../profinite-defect-lifting-xxi.md) and [signed multiscale borrow](../../integer-complexity/multiscale-borrow.md). The preceding full-radix digit-token bound is sharper when all supported primes are constrained and coefficients are positive; signed borrow theory concerns digit blocks, not this mixed-fiber lifting question. This strict extension needs only **one** prime dividing the radix and works for arbitrary integral-polynomial phase maps, including signed coefficients. It does not extend the weighted positive-formula catalogue to subtraction.

**Finite gap lemma.** Let B>=2, p a prime dividing B, v=v_p(B)>0. Let F in Z[X_1,...,X_d] be any polynomial of total degree D, with absolute coefficient sum C. Fix any ordinary integer target m, positive, zero or negative. Choose integers A>=1 and ell>=1 with p^A>C+|m| and p^ell>=B. Define
```
K_0=0,
h_i=A+D*ell*K_i,
K_(i+1)=max(K_i+1, ceil(h_i/v)), i=0,...,d-1,
H=h_d.
```
If F(B^k_1,...,B^k_d) is congruent to m modulo p^H, then one can replace a subset of the phases by zero, leaving every other exponent <=K_d, so that the degenerated value is **exactly m**.

Proof. If all exponents are <=K_d, the absolute difference from m is <=(C+|m|) B^(D K_d)<p^H; the congruence implies actual equality. Otherwise some exponent exceeds K_d. Among the d disjoint nonempty-in-length intervals (K_i,K_(i+1)] for i=0..d-1 at least one contains no exponent, since at most d-1 exponents can lie in these intervals. Fix an empty interval indexed i and zero all variables with k_j>K_i. All those exponents in fact exceed K_(i+1). Every removed monomial has at least one such variable to a positive power, so is divisible by p^(v(K_(i+1)+1)), in particular p^h_i. The resulting integer has absolute difference from m <=(C+|m|)B^(D K_i)<p^h_i. Since H>=h_i, it is also congruent to m modulo p^h_i, hence equals m. The remaining exponents are <=K_i<=K_d. When d=0 the first argument alone applies. The proof uses only nonnegative phase exponents, ordinary integral coefficients and a finite degree bound; neither coefficient positivity nor multiaffinity is needed.

**Exact single-prime state theorem.** Consider any finite polynomial catalogue of the above sort, with all independent phase tuples allowed, and fix m. Use the maximum H over its templates and keep each template's K_d for its degeneration enumeration. For any Q coprime to B, the exact set of residues modulo Q of catalogue outputs satisfying just

    F(B^k) = m (mod p^H)

is the same as the projection of the mixed closure fiber with every radix-supported coordinate fixed to m and unit coordinates in the joint unit-phase closures. In particular it suffices to observe a single supported prime, even if B has several prime factors.

For upper inclusion apply the finite gap lemma. Any zeroed phase retains its original unit residues by taking arbitrarily large exponents congruent to its original one modulo ord_Q(B); fixed phases remain fixed. These choices yield the requested unit residue together with a limit of m at every supported prime, since all zeroed phases tend to zero there. Conversely every qualifying degeneration with its specified unit residues can be approximated by actual phases with all divergent exponents >=ceil(H/v), simultaneously in the required order classes. The actual output then has congruence m mod p^H. To see that the finite enumeration is exhaustive even for a fixed exponent limit originally outside K_d, choose actual approximants to that mixed point at p^H and at increasing unit precision. By the gap lemma, their mixed representatives come from finitely many choices of F, J and bounded fixed exponents. One choice recurs, and its compact unit-phase image is closed, hence contains the original point. Thus no infinite search over finite exponents is required.

Explicit algorithm:
1. For every F compute A, ell, K_d and H by integer bounds; take the maximum H.
2. Enumerate vectors with entries in {ZERO,0,...,K_d}, where ZERO means a divergent variable. Evaluate F substituting zero or the exact radix power, and discard unless the resulting integer equals m.
3. For each retained vector fix the bounded variables at their stated powers, leave ZERO variables active for the unit coordinates. For scalar multiaffine F use the exact common-period principal-unit box theorem above on this specialized polynomial (keep singleton boxes, do not add exterior factors). For arbitrary polynomial F, finite-Q queries instead enumerate the independent residues of the ZERO exponents modulo ord_Q(B), computing the exact output residues.
4. Union the resulting projected sets. A requested unit residue fails precisely when it belongs to none of the enumerated images; this supplies an exact finite rejection certificate. The common p^H test is independent of Q and of every chosen unit precision. For multiaffine F the same finite collection of closed balls/singletons describes the full fiber in any fixed set of unit primes.

The explicit K_d,H may be very large; no polynomial-time claim. For positive F, the preceding sharper bounded visible-phase result reduces the enumeration to exponents <=floor(log_B m) (or all zero for m=0); use the gap lemma only to obtain the supported-prime precision. The smaller full-radix digit-token cap still applies when congruence to m modulo B^H rather than modulo just p^H is required. Counting the state spaces or merely computing one minimum residue cost would not by itself establish these exact fiber equivalences.

**Why positivity was necessary for the earlier small exponent bound.** For any K>=2 take B=2, F(X,Y)=X-(2^K-1)Y and m=1. The fixed phases (2^K,1) give the integer 1, so the unit fiber contains 1 at every odd prime. Restricting finite exponents to floor(log_2 1)=0 leaves as only qualifying degeneration X=1,Y=0. Its unit-coordinate image is 1-(2^K-1)y with y an odd p-adic unit at an odd prime, and never includes 1, since Z_p has no zero divisors. Thus the small exponent bound provably fails for signed polynomials, even linear ones with two independent phases. The larger gap bound repairs this without assuming signed arithmetic is allowed in the positive complexity model.

**Exact replay.** 72 deterministic signed integral polynomial fixtures with one or two variables and degree <=2, radices 2,3,6,10, supported prime p chosen among their factors, unit moduli 7,11, integer m from a degeneration or chosen small. Compute cap H and enumerate the complete finite exponent quotient for p^H Q: exponents below ceil(H/v_p B) and one entire unit-order cycle thereafter. Compare the actual Q-residue set among outputs m mod p^H with the predicted set from all bounded degenerations and independently varying divergent unit exponents. All 5,136,514 exact BigInt phase evaluations agreed; 280 qualifying bounded degenerations occurred, largest H=876. No extrapolation from finite replay is needed for the theorem, and no fixed-exponent numerical search was used.


## Multi-factor lattice support forced by incompatible first coefficient states (23 December 2026)

**Overlap audit at 80bf6a614c7b3d63e6dee99a164a1f43fb4086ba.** Checked THEORY.md, both topical indexes, this weighted README, the canonical general-tree state/feasibility and structural-divisibility maps, and the ordinary asymptotic complexity proof §§17.17–18. The latter's two-factor ternary-rational lattice obstruction supplies the specialization below. The weighted catalogue and residue state results do not impose a subgroup on support from incompatible coefficient states. This is a strict cross-lane extension to arbitrary finite coefficient alphabets, any number of factors, and ordered abelian exponent groups. It concerns a supplied normalized product node; transfer to unrestricted weighted formula cost requires a proved coefficient alphabet for every affordable factor.

**Theorem (positive product state dichotomy).** Let G be a totally ordered abelian group, and let
```
F_i = f_i + sum_{g>0} a_(i,g) X^g   (1<=i<=m)
```
have finite supports and positive rational constants f_i. All other coefficients belong to specified finite sets E_i of nonnegative rationals containing zero. Suppose the coefficient of every positive exponent of the product belongs to a finite set D of nonnegative rationals containing zero. Define the candidate first-state set
```
K = { a in product E_i : a!=0, L(a) in D }
L(a)=sum_i a_i product_(k!=i) f_k
B(a,b)=sum_(i!=j) a_i b_j product_(k!=i,j) f_k.
```
If K is empty all factors are constant. Otherwise write s for the least exponent in the union of nonconstant supports. Suppose for every a,b in K there is no c in product E_i satisfying
```
L(c)+B(a,b) in D.
```
Then every support exponent belongs to the cyclic subgroup Zs. The stronger conclusion holds for any subgroup H containing s.

Proof. The coefficient at s is L(a_s), because two positive support exponents cannot sum to s. Thus a_s belongs to K. If t is the least support exponent outside H, then t>s and the coefficient at t is L(a_t): any contribution using at least two positive exponents uses only smaller exponents in H, hence cannot sum to t. Thus a_t belongs to K. At s+t, a contribution with two or more positive exponents cannot consist only of exponents below t (their sum lies in H). Two exponents at least t already give sum at least 2t>s+t. So a contribution with at least two positives consists of one exponent at least t and at least one exponent at least s. Equality forces exactly the two exponents t and s, in distinct factors. All remaining factors contribute their constants. Therefore the product coefficient at s+t is exactly L(a_(s+t))+B(a_s,a_t), a contradiction. Taking H=Zs proves the theorem. This proof uses only the order, finite support, positivity and the coefficient alphabets; it does not require freeness of the group or any residue modulus.

In Z^d with a translation-invariant total order, this is a rank-one exponent support theorem, not just an ordinary congruence restriction. For m=2 and the ternary-rational coefficient grids of the ordinary proof, K is the set of nonzero L(R) states after clearing denominators. The obstruction reduces to absence of a state at R-3(i j'+i' j), and the unique-state version coincides with §17.18. In particular, it works for several possible first states if **every ordered pair** is incompatible. Testing only the least-cost first state is not sufficient.

**Finite prefix rejection.** Under the lattice conclusion all positive exponents have the form ns, n>=1. At stage n the coefficients of all product monomials involving two or more positive exponents are known from earlier states: their index sums equal n with every summand less than n. Call their sum h_n. The exact local extension test is
```
a_n in product E_i,  L(a_n)+h_n in D.
```
At n=1 require a nonzero state. If the finite branching prefix tree is exhausted by some horizon, no nonconstant product has the specified alphabets. This gives a degree-independent rejection certificate. Surviving prefixes need not extend to finite polynomials, and costs or global normalization constraints can only remove branches; the local recurrence does not give a converse to full arithmetic-tree feasibility. This is a direct multi-factor generalization of the two-factor replay in §17.18, not a solver for integer complexity.

**Matched examples and exact controls.** For m=2,3,4 take f_i=1/2, E_i={0,1}, and let D be zero together with the nonconstant coefficients of (1/2+X)^m. The first-state set consists just of the all-ones state. Its B value is respectively 2,3,3, while the largest permitted positive coefficient is 1,3/2,2. Hence the theorem forces all exponents to lie in Zs; the equal-binomial product is a nonconstant realization, so the condition is not vacuous. Enumerating every subset of {1,2,3,4} for every factor, excluding the all-constant combination, independently check product coefficients after multiplying each factor by two. The allowed scaled values are respectively {0,4}, {0,6,12,8}, {0,8,24,32,16}. Exact convolution found:
```
m     nonconstant combinations   valid products    support violations
2     255                        4                 0
3     4095                       4                 0
4     65535                      4                 0
```
The four valid combinations in each line are the common single positive exponent in {1,2,3,4}. These 69,885 finite controls verify the arithmetic examples, not the unrestricted proof. Any application to declared weighted arithmetic trees must first justify its alphabets from the declared label/operation menu and normalization constraints; the ordinary 32-term theorem is a specialization with separate cost arguments and is not automatically a weighted bound.


## Exact-cost phase congruence fibers and the failure of a scalar ball under phase coupling (23 December 2026)

**Overlap audit at f4703342ad8375c960b582b4bea86038bdcc16cc.** Checked THEORY.md, arithmetic-trees/index.md, this README's exact weighted catalogue, fixed-cost shell dimension, unit-prime closure and mixed-fiber sections, the canonical general state and divisibility maps, critical-precision-and-uniform-stabilization.md, profinite-defect-lifting-xxi.md, prime-resource-checkpoint.md, vector-cycle-lattice-quotient/README.md and general-prime-exact-winding-counts/README.md. The prior scalar ball theorem assumes independent phase variables; the shell count fixes their total cost but does not identify the exact finite residue fiber. The following is a strict extension of that phase interface and an exact counterexample to extending the independent scalar ball conclusion to a coupled shell.

**Sharp uniform exact-cost phase threshold.** Work in a prescribed tail cell of a common-radix catalogue, absorbing fixed phases and lower tail shifts into its constant labels and subtracting their fixed shifted cost. Allow positive integral phase prices w_1,...,w_d (not necessarily equal), normalized by their gcd. Let S be the additive numerical semigroup generated by the normalized prices, including 0, and c its conductor (c=0 when S contains 1). Consider nonnegative free exponents k_i with exact normalized remaining cost N=sum w_i k_i. Fix a unit modulus Q coprime to the radix B and put L=ord_Q(B); Q=1 may use L=1. Joint residue queries at multiple unit moduli use their common order L. For a representative tuple r in {0,...,L-1}^d the following conditions are equivalent:
```
there is k>=0 with k_i=r_i mod L and sum w_i k_i=N
N-sum w_i r_i belongs to L S.
```
Indeed write k_i=r_i+L t_i with t_i>=0. This is an exact finite criterion, including small-cost holes. Write W=sum w_i. The smallest nonnegative uniform cutoff beyond which every residue tuple satisfying sum w_i r_i=N mod L lifts is
```
N0=(L-1)W+L(c-1)+1.
```
For a compatible nonlifting tuple, the integer (N-sum w_i r_i)/L is not in S and so is at most c-1 (including negative integers). Therefore N<= (L-1)W+L(c-1)=N0-1. Conversely if N0>0, the tuple with every r_i=L-1 at N=N0-1 is compatible and cannot lift because c-1 is the largest gap, or -1 if c=0. Thus the threshold is sharp as a uniform statement about all exact budgets and all residue tuples, not necessarily for an individual polynomial's output projection. Since gcd(w_i)=1, the map (Z/L)^d -> Z/L given by the weighted sum is onto, so exactly L^(d-1) compatible phase tuples occur at each N>=N0. The same formula includes d=1,L=1. With equal normalized prices 1 it gives N0=(d-1)(L-1).

For any polynomial output F(B^k), evaluate precisely these phase tuples modulo Q and take their image. The output count may be smaller due to collisions; this algorithm counts phase tuples exactly and makes no claim all are distinguished by F. A cell's tail offsets can be restored by shifting the fixed cost and variable labels. If exponent domains have semigroup holes, use the previously established finite decomposition into singleton exceptions and conductor tails; fixed variables can be removed from the row. Do not apply the cutoff directly to undecomposed domains.

**Compatible joint closure.** Fix a sequence of remaining costs N_j tending to infinity, with eventually constant residues modulo every order L arising from a fixed set of unit primes. At each precision those residues define a compatible value ν_L in the inverse limit of the cyclic order groups. The limiting phase tuples are exactly the inverse-limit fiber sum w_i r_i=ν_L modulo each L. Necessity follows from the exact cost equation. For sufficiency, any prescribed finite phase tuple in the fiber lifts at all sufficiently large j by the cutoff; these lifts approximate the compatible infinite tuple at successively increasing precisions. The image of this compact fiber under the polynomial evaluation is the corresponding limiting joint output set (continuity and compactness). This is generally not the unrestricted independent product of the prime-phase domains, even though the CRT computation inside each phase is still valid.

**Counterexample and exact scalar image.** Let B=4, the observed unit prime be 3, and F(X,Y)=X+Y with equal phase prices. The polynomial is positive and multiaffine. Take costs N_j=3^j tending to infinity so ν_L=0 for every L=ord_(3^h)(4)=3^(h-1). The order formula follows by induction from v_3(4^(3^k)-1)=k+1, expanding a cube at each step; hence powers of 4 are dense in 1+3Z_3. The exact limiting coupled phase domain is x in 1+3Z_3 and y=x^(-1), not the independent product. Its scalar image is exactly
```
{2+z^2 : z in 3Z_3}.
```
To prove this, square roots in 1+3Z_3 are unique: solve w^2=x starting at w=1 mod3 and lift the next base-three digit using the nonzero derivative 2w mod3. Then x+x^(-1)-2=(w-w^(-1))^2. Conversely any z in 3Z_3 gives a unique w in 1+3Z_3 solving w^2-zw-1=0, by the same successive digit lifting (derivative 2w-z nonzero mod3). Taking x=w^2 yields the desired value. This set includes 2, and its nonzero differences from 2 have even 3-adic valuation >=2 with square unit part (necessarily 1 mod3). Thus it is neither the ball 2+9Z_3 nor any single ball: it contains 2+9 but not 2+18. It is not even a finite union of clopen balls and singletons. Indeed every ball about 2 contains non-squares, and every neighborhood of 2 contains nonzero squares; any finite union of clopen balls missing 2 stays a positive distance from 2. F remains a positive polynomial throughout. The Laurent expression after imposing the cost constraint, not a signed formula, causes the failure of independent multiaffine ball geometry.

**Exact replay.** For normalized price vectors (1,1), (1,1,1), (2,3), (3,5), (4,7), (2,3,5), (3,4,7), (1,2,3,4), (4,5,7) and L=1,...,8, computed the semigroup conductor by exact integer reachability and compared the criterion with an independent budget/state DP. DP starts with zero residue tuple at cost zero, increments one coordinate modulo L for its price, and records all reachable tuples through N0+4. All 1,034,352 comparisons matched, with 72 cutoffs and 69 nonnegative sharp failure budgets. For the coupled example at h=1,...,9, enumerate each power of 4 modulo 3^h, sum it with the inverse power and compare with 2+z^2 for all multiples z of 3. Exact output counts 1,1,2,4,11,31,92,274,821 match both descriptions at every precision. The proofs are unrestricted in phase length, precision and polynomial degree. They concern a declared exact-cost cell, not an assumed lower bound on literal-one complexity.


## Exact joint lift rank on a coupled phase fiber (23 December 2026)

**Overlap audit at 3cdbaf1cbc04ce4bccc0f4889b47452ccdcc3bdc.** Checked THEORY.md, arithmetic-trees/index.md, the weighted catalogue, independent unit-prime closure and sharp exact-cost phase cutoff above, the canonical exact-state and structural-divisibility maps, critical-precision-and-uniform-stabilization.md, profinite-defect-lifting-xxi.md, vector-cycle-lattice-quotient/README.md, general-prime-exact-winding-counts/README.md, prime-resource-checkpoint.md, and the orbit/derivative/relative Smith reading map. Earlier derivative filtrations concern different tensor and orbit states; the independent scalar-ball theorem does not count lifts under an exact weighted phase row. This is a strict extension of the immediately preceding coupled phase theorem, giving an explicit linear-algebraic next-precision transition and a full-lift criterion for vector outputs.

**Setup and exact one-step lift.** Fix an integer radix B, prime p not dividing B, a precision h>=1 (h>=2 when p=2), and L=ord_(p^h)(B). Assume v_p(B^L-1)=h. Then L grows by p at each subsequent precision: the binomial expansion of a p-th power increases the valuation exactly one under these hypotheses. Put b=(B^L-1)/p^h, nonzero mod p. Use positive gcd-normalized integral phase prices w=(w_1,...,w_d), a compatible exact-cost residue ν modulo pL, and a parent phase tuple r with 0<=r_i<L and w·r=ν mod L. Every lift of r modulo pL is r+L e with e in F_p^d. It satisfies the phase cost row exactly modulo pL precisely when
```
w·e = kappa := (ν-w·r)/L mod p.
```
This is a nonempty affine hyperplane because w is primitive. For an m-output vector F of integral polynomials set x_i=B^(r_i) modulo p^(h+1). Define its logarithmic Jacobian over F_p:
```
J_(a,i)=x_i (partial F_a / partial X_i)(x) mod p.
```
The exact change in output at the new digit is
```
F(B^(r+Le)) = F(x)+p^h b J e  (mod p^(h+1)).
```
Indeed x_i changes by p^h b x_i e_i modulo p^(h+1), and every term of Taylor order >=2 is divisible by p^(2h), hence by p^(h+1). No division by a possibly nonunit polynomial coefficient is used.

Let rho be the dimension of J(ker(w)) over F_p, equivalently rank of the matrix formed by stacking w atop J minus one. For any one solution e0 of the cost row, the next output digits form exactly the affine space b J e0+b J(ker(w)), relative to the chosen base F(x). Thus precisely p^rho distinct output lifts arise from this parent, each with p^(d-1-rho) phase-digit witnesses. To reject a requested output lift, solve the stacked linear system; inconsistency yields a row-dependence witness. This is an exact statement for the compatible profinite cost fiber. For finite literal costs N, use ν=N mod pL and require the prior exact-cost cutoff at order pL for unrestricted lifting; below that cutoff retain only digit tuples satisfying the exact semigroup criterion. The linear system alone must not be used to erase finite holes.

**Full rank yields a closed box with exact multiplicities.** At all finer precisions descending from this parent, x modulo p is unchanged, hence the same J and rank rho apply. Suppose rho=m. Then every target output vector in F(x)+(p^h Z_p)^m can be lifted recursively while obeying every successive compatible cost digit. Taking coherent phase lifts gives an actual point in the inverse-limit phase fiber; the output map has the entire box as its image. For precision h+a and a specified output vector in that box there are exactly
```
p^(a(d-1-m))
```
descendant phase tuples modulo p^a L. This follows by multiplying the constant number of choices for each newly specified output digit. At an exact finite cost N the same counts hold at precision h+a if N satisfies the sharp cutoff at order p^a L and the parent cost row. These are counts of residue phase tuples, not counts of unbounded integer exponents or distinct expressions. If rho<m, the entire box is already impossible from this particular parent at its first lift. The rank condition is therefore necessary and sufficient for a *full box at the parent precision*. Deficient rank does not imply a finite image, a singleton, or a particular eventual dimension; singular higher digits can vary.

The formula is for a single prime. When several unit primes are constrained, their orders may share factors; apply the exact common-order phase constraint rather than treating the local lifts as independent. A larger parent state or simultaneous congruence system is needed for joint counts.

**Structural examples.** With B=4,p=3,w=(1,1), and r=(0,0), F=X+2Y has Jacobian (1,2) modulo 3, nonzero on ker(w), so its coupled scalar fiber fills its parent ball. For F=X+Y the Jacobian is (1,1), zero on ker(w); the preceding exact square-image example shows why zero first-lift rank need not mean a constant map. With d=3, w=(1,1,1), F=(X,Y), the restricted Jacobian is onto both output coordinates and the joint 2-dimensional box is filled with exactly one residue phase witness per target lift. These statements use the same cost coupling rather than an assumption of independent x,y.

**Exact matched replay.** Across p=2,3,5,7, radices 3,4,5,8,10 coprime to p, precisions 1..3 (skip h=1 at p=2 and order steps without growth), dimensions 2..4 and six deterministic fixtures per choice, generated primitive positive weight rows, one- or two-output polynomials with four terms, exponents in 0..2, and positive coefficients. Enumerate all digit vectors satisfying the cost row. Independently evaluate actual powers and polynomial values modulo p^(h+1); compare the result to the Taylor/Jacobian formula and verify the affine-space cardinality and equal witness counts. All 46,872 digit lifts and 7,666 output multiplicity checks matched across 666 fixtures (552 full-rank and 114 deficient). This is finite verification of the exact transition, not a proof by sampling. The argument permits arbitrary positive arithmetic-tree template polynomials with the declared cost row and also general integral polynomial maps. It supplies an exact structural algorithm, not a lower bound on intrinsic literal-one complexity.


## Smith-saturated phase constraints, exact lookahead and coupled vector lifting (23 December 2026)

**Overlap audit at 6d95d870933a53b6b1e1b9194b2443c8c8859b94.** Checked THEORY.md, both topical indexes, this README's exact-cost phase threshold and constrained Jacobian lift, the canonical state and structural-divisibility maps, vector-cycle-lattice-quotient/README.md, orbit/derivative/relative Smith synthesis, profinite-defect-lifting-xxi.md and critical-precision-and-uniform-stabilization.md. The earlier Smith results describe integer charge lattices, tensor/relative images or unconstrained congruence fibers. The preceding constrained lift theorem handles a single primitive row. The following is a strict cross-lane synthesis: general phase rows must be Smith-saturated before linearized output ranks describe indefinitely extendable states.

**Finite phase membership.** For an integral resource matrix A with columns a_i, exact total resource vector N, common order L, and free nonnegative phase exponents, a residue representative r in [0,L-1]^d lifts to an exact-cost realization if and only if
```
N-Ar belongs to L * {sum_i t_i a_i : t_i nonnegative integers}.
```
This follows by writing k=r+Lt. It generalizes the one-row conductor formula, but for multiple rows the affine-semigroup membership cannot in general be replaced by a one-dimensional conductor. The following saturation results concern the compatible profinite row fiber, not a guarantee of nonnegative finite resource feasibility.

**Smith saturation.** Let A be q by d, with integral Smith form U A V = diag(s_1,...,s_r,0), where r is its rational rank, all s_i>0, and U,V unimodular. Let n be a target in Z_p^q. The full p-adic fiber is nonempty precisely when n'=Un has n'_i divisible by s_i in Z_p for i<=r and n'_i=0 for i>r. Assume this compatibility. In coordinates z=V^(-1) k, its exact equations are
```
z_i=b_i:=n'_i/s_i  (i<=r).
```
Write C for the first r rows of V^(-1), so the fiber is Ck=b, and C has row rank r modulo every prime. Let e_i=v_p(s_i), E=max e_i (E=0 if r=0).

At phase precision p^a, a raw solution of Ak=n modulo p^a need not extend. The indefinitely extendable states are precisely Ck=b modulo p^a: necessity follows from the full equations; sufficiency follows by choosing the unconstrained Smith coordinates freely and lifting their specified residues. The count of extendable phase states is p^(a(d-r)), whereas the count of raw solutions is
```
p^(a(d-r)+sum_i min(a,e_i)).
```
For each nonzero diagonal row the raw equation merely fixes z_i modulo p^max(0,a-e_i), leaving p^min(a,e_i) choices. Thus the overcount factor is exactly the Smith torsion factor, not merely the rank deficiency modulo p.

**Sharp common lookahead.** A state modulo p^a, a>=1, is indefinitely extendable exactly when it has a solution lift of the original equations modulo p^(a+E). For if such lift exists, its i-th constrained coordinate agrees with b_i modulo p^(a+E-e_i), hence modulo p^a. Conversely every saturated state lifts to a full p-adic solution. For E>0, lookahead E is sharp uniformly over states: choose an index with e_i=E and change b_i by p^(a-1) in that Smith coordinate, keeping the other coordinates fixed at a full solution. This is nonextendable modulo p^a, but satisfies the raw equations modulo p^(a+E-1); its raw lift can be chosen to be that very p-adic tuple. For E=0 no lookahead is needed. Global target compatibility in Z_p (including zero Smith rows) is essential; bounded lookahead cannot certify an arbitrary incompatible infinite target's zero rows.

**Phase orders and saturated Jacobian.** Suppose the hypotheses of the preceding single-prime lifting theorem hold, so L=ord_(p^h)(B) and L grows by p at each finer precision. Write L=m0 p^a with p not dividing m0. The order inverse limit is a fixed cyclic m0 component and a Z_p component by CRT. For the fixed m0 component require the original congruence A k=n modulo m0, independently of the p-adic saturation. For the p component, retain only parent tuples satisfying Ck=b modulo p^a. Then a next phase digit e gives r+Le and must satisfy
```
C e = (b-Cr)/L mod p,
```
where the division is in Q_p and yields an element of Z_p because the parent is saturated. This affine system has exactly p^(d-r) solutions, since C has full row rank r modulo p. It is not generally equivalent to using the unsaturated equation A e=(n-Ar)/L mod p. The latter can admit extra directions whose phase digits fail at a later precision, precisely as the lookahead theorem predicts.

For an m-output integral polynomial F, use the same log Jacobian J at the parent as in the preceding lift theorem. The output change at the new digit is p^h b0 J e with b0=(B^L-1)/p^h nonzero modulo p. Thus the exact indefinitely extendable next output digits have rank
```
rho=rank_Fp([C;J])-r,
```
number p^rho, and p^(d-r-rho) phase witnesses per output digit. All derivatives modulo p stay fixed on the descendant tree. Full rho=m is equivalent to the fixed parent fiber filling its full p-adic output box, and at depth j every output residue has exactly p^(j(d-r-m)) extendable phase residue witnesses. If rho<m the first precision already misses some output digits for that parent, while higher-order singular effects may still be nontrivial. For exact finite budgets keep the column-semigroup criterion at each final modulus; the infinite-fiber counts do not assert its automatic saturation.

For instance A=[p,0], target zero, gives raw tangent rank zero modulo p and would treat both phase directions as unrestricted. Smith saturation instead fixes the first phase coordinate; F(X,Y)=X has rank zero on the true tangent and constant output on the appropriate phase component. Conversely F(X,Y)=Y has full scalar lift rank. The raw p-torsion direction can produce a spurious Jacobian rank. This explains precisely why the earlier relative Smith and constrained Jacobian interfaces must be combined rather than substituted for one another.

**Exact replay.** Constructed test matrices A=diag(p^e_i) times the first r rows of the unimodular upper triangular map z_i=k_i+2k_(i+1) (last coordinate unchanged), with p=2,3,5, d=2,3, r=1..d, maximal Smith valuation E=0,1,2 (omit E=2 at p=5), a=1,2 and compatible target from k=(1,...,d). For each fixture enumerate every tuple modulo p^a, then enumerate independently every tuple modulo p^(a+E) and project its raw image fiber to precision p^a. Compare with the saturated equations and raw/extendable count formula. All 105,212 raw state evaluations, 7,737,164 lookahead evaluations, 105,212 projected membership comparisons and 50 sharp shorter-lookahead witnesses matched across 80 fixtures. The proof is by integer Smith form, not generalization from these samples. Weighted arithmetic-tree applications require the resource matrix and the polynomial interface to be justified; there is no automatic unrestricted integer-complexity bound.


## Finite multi-resource phase saturation via facet erosion (23 December 2026)

**Overlap audit at ad7f6d7bf2910c37e10c1694f3a5d68ff530b796.** Checked THEORY.md, both topical indexes, W's exact-cost and Smith-saturated phase interfaces, canonical state and divisibility maps, prime-resource-checkpoint.md, vector-cycle-lattice-quotient/README.md, inverse-precision-duality.md, and integer-complexity/new-mathematical-machinery-xxviii.md §5. The last source already proves the affine-semigroup conductor via finite lattice remainders (standard affine-semigroup theory; compare Bruns–Gubeladze–Trung, [math/0101116](https://arxiv.org/abs/math/0101116)). We reuse that proof, not present the conductor itself as new. The deduction below is the finite multi-resource analogue of the one-row exact phase cutoff and supplies the missing finite-budget hypothesis in the Smith/Jacobian interface. Its rounded facet bounds and exact phase count apply to a fixed resource matrix, not arbitrary formulas.

**Setup.** Use the same resource matrix A with d columns a_i, nonnegative integer resource vectors, and put S=A N_0^d, Λ=A Z^d, C=cone(a_i), rank r=rank Λ. All cone and lattice statements are in their intrinsic real span, so Λ need not be a full ambient lattice. For a common phase order L>=1 and exact total resource N∈Λ, phase representatives u∈{0,...,L-1}^d lift precisely if
```
(N-Au)/L belongs to S.
```
Call a representative lattice-compatible if N-Au∈LΛ, which is stronger than ambient coordinatewise congruence when Λ is nonsaturated. The map (Z/L)^d -> Λ/LΛ from A is onto, since the columns generate Λ as a group. Hence the number of compatible representatives is L^(d-r), for every N∈Λ. This does not assert finite nonnegative feasibility.

**Rounded facet saturation.** Take any conductor witness c∈S with c+(C∩Λ) subset S, as given by the canonical semigroup proof above. Write W=sum a_i. Let ell run over primitive integer facet forms in the dual of Λ, nonnegative on C. If for every facet
```
ell(N) >= (L-1) ell(W)+L*(ell(c)-1)+1,
```
then every lattice-compatible phase representative lifts, and there are exactly L^(d-r) finite-cost phase states. Indeed ell(Au)<=(L-1)ell(W), since ell(a_i)>=0. Compatibility makes ell((N-Au)/L) an integer. The displayed inequalities make this integer strictly greater than ell(c)-1, hence at least ell(c). Thus (N-Au)/L-c belongs to every cone halfspace and to Λ; the conductor property gives membership in S. All finite lifts were already lattice-compatible, proving equality and the count.

The stronger unrounded sufficient condition N-(L-1)W-Lc∈C follows immediately and can be useful with a known geometric erosion bound. The rounded condition saves up to L-1 in every primitive facet coordinate. In rank one with normalized positive prices and the smallest numerical-semigroup conductor, it reduces exactly to the earlier sharp cutoff (L-1)W+L(c-1)+1. In higher rank this is a sufficient uniform bound for the supplied c, not an assertion of minimal facet shifts or a sharp universal conductor. If there are zero resource columns they simply contribute free phase coordinates and do not change the cone test.

**Connection to finite Smith/Jacobian lifts.** At a finite precision with common order L, when the facet criterion holds, the finite-budget phase residue fiber equals the lattice-compatible fiber. In Smith coordinates this divides out the resource invariant factors before reducing modulo L, exactly the saturated row condition (including all prime components). Thus the preceding exact Jacobian digit counts apply at any final precision whose common order satisfies this finite resource erosion criterion. If the condition fails, the exact semigroup membership test remains necessary; neither a large total resource norm nor ambient CRT congruence suffices.

**Boundary controls.** For columns (2,0),(0,2), the lattice is 2Z^2. At L=2,N=(4m,4m) with m>=1, u=(1,1) passes ambient congruence but N-Au is not in 2Λ, however deep N lies in the cone. For columns (2,0),(3,0),(0,1), the intrinsic lattice is Z^2, but every point (1,y), y>=0, is absent from S; large y alone never removes that facet hole. A conductor witness is c=(2,0). A normal menu (2,0),(0,2),(1,1) has lattice {(x,y):x=y mod2} and conductor zero. For (1,0),(1,2),(1,3), c=(1,2) works: any lattice point x>=0,0<=y<=3x translates to y>=2 and remains below 3x; every such y is written as a sum of at most x terms in {2,3} (use 3s except replace a remainder 1 by two 2s), with remaining columns (1,0). The separable menu (2,0),(3,0),(0,2),(0,3) has conductor witness (2,2).

**Exact replay.** For these five menus, orders L=1,...,5, all total resource pairs in [0,30]^2, and every phase representative, independently computed reachable residue states via direct resource/state DP (increment a phase coordinate by paying its column). Compared with semigroup membership using direct resource reachability. All 1,642,349 state comparisons matched. The unrounded conductor condition gave 8108 qualifying budgets, with 161,516 phase-state comparisons; every compatible state lifted and each phase count equaled L^(d-2). Testing the rounded facet condition independently gave 9433 qualifying budgets, including 1325 additional budgets, and 24,426 compatible states; zero failures. These are finite checks of the structural deductions, not evidence for a fixed-exponent complexity claim. The exact same argument applies to any given arithmetic-tree phase cell with nonnegative columns and a verified conductor; discovering such a cell or conductor for an unrestricted weighted optimum is a separate problem.


## Joint support and constant-digit price cone (23 December 2026)

**Overlap audit at 03a02c448cc7963525ba9deab210c9a70e4f7747.** Checked THEORY.md, both topical indexes, this README's sharp digit-defect coefficient, exact weighted polynomial ray law and support-grade equality, the canonical state/divisibility maps, and ordinary asymptotic support §17.21's constant-token envelope. The ordinary finite envelope conditions on uncollected tokens; the existing weighted support grade counts insertions and the sharp numerical digit coefficient prices digits of fixed values. Neither states the following joint support/constant-digit bound on polynomial intercepts. This is a strict cross-lane synthesis, with a simple ordinary power-of-three-leading specialization. No generalization of the exact 35-term theorem to arbitrary weights is asserted.

Use the common-radix model from the weighted growth theorem: shifted cost K, efficient slope lambda=kappa log B, addition fee a and multiplication fee m, smallest leaf price w0, tau=w0+a. For an attainable positive integer c set q(c)=s_B(c), D(c)=K_min(c)-kappa log c, and t(c)=K_min(c)+a-m, the minimum cost contribution of a constant correction to a positive-degree subtree. For a B-local nonnegative rational number, extend s_B by clearing a B-power; put s_B(0)=0. Multiplication by any signed power of B then preserves digit mass.

**Joint lower bound.** Let alpha,beta>=0 satisfy the following price constraints for every attainable integer c:
```
beta log q(c) <= D(c)
alpha log 2 + beta log q(c) <= t(c)
beta log(1+q(c)) <= t(c).
```
For any nonnegative polynomial P in the attained common-radix affine-ray model, with degree d and ordinary or stable intercept H or H_st, write Delta=H-kappa log(lc P) or H_st-kappa log(lc P), respectively. Then
```
Delta >= alpha log |supp P| + beta log max(1,s_B(P(0))).
```
This holds for a supplied finite tail representation as well as the attained optimum. The same proof applies to normalized intermediate polynomial subtrees with the relevant supplied leading-coefficient cost ledger. The inequalities are sufficient; no assertion that their polyhedron describes every possible universal price pair.

Proof. Via the existing affine-ray recovery, use an eventual polynomial representation from the exact weighted catalogue. Specialize zero-slope regions to their attainable fixed constants. A positive-degree monomial efficient phase B^b X^a has zero limiting defect, even for a signed integer offset b, because its supplied cost slope and intercept match the log leading coefficient. Every fixed positive constant c can be given its supplied cost, at least K_min(c); each correction of a positive-degree subtree by a fixed integer c contributes its supplied correction cost, at least t(c), to the limiting defect. Polynomial products add the two limiting defects since both degrees and log leading coefficients add. Adding a constant to positive degree leaves its leading coefficient unchanged. These three operations, and radix shifts, give the required ledger exactly. Stable exterior radix shifts cancel in Delta and do not change the digit statistic.

Expand all fixed constants into their base-B digit tokens, multiplying and concatenating tokens formally without carrying. At a supplied polynomial subtree let M=number of occupied support exponents and T=number of uncollected tokens at exponent zero (zero if the constant is absent). Define potential h=alpha log M+beta log max(1,T). For a fixed positive scalar c, M=1,T=q(c), so h is bounded by its scalar defect via the first price constraint. For a primitive positive-degree efficient monomial M=1,T=0. At a product, M<=M_1 M_2 and T=T_1 T_2, so h<=h_1+h_2 (also when one T_i=0). At an addition c to a positive-degree expression:
- If its constant was zero, at most one new support exponent is added, so M_new/M<=2 and T_new=q(c). The second price constraint pays the full potential increase.
- If the constant was positive, support size stays unchanged and (T+q(c))/T<=1+q(c); the third price constraint pays that increase.
A monomial shift may set T to zero and leaves support size unchanged, so costs no potential. Scalar radix shifts leave T and M unchanged. Induction bounds h by the supplied limiting defect. Finally carrying at exponent zero reduces the uncollected token count, so s_B(P(0))<=T when positive. This proves the claimed bound. In particular the statistic is not the digit count of the complete integer evaluation; it combines polynomial support and its constant coefficient, with no assumption of independent phase variables.

**Effective finite price region.** Let A_sharp be the finite sharp constant from the preceding numerical digit-defect theorem, log s_B(c)<=A_sharp D(c). The scalar inequalities are exactly beta<=1/A_sharp (zero-defect scalar powers have q=1). The cheapest positive leaf gives alpha<=tau/log 2. The remaining correction inequalities can therefore be checked on finitely many c: q(c)<=(B-1)(1+log_B c), while t(c)>=kappa log c+a-m. Uniformly over the bounded candidate rectangle, alpha log2+beta log q(c) and beta log(1+q(c)) grow only as log log c, so an effective integer cutoff makes both strictly smaller than the cost lower bound. One can find it by bounding their eventually decreasing ratios to the linear function of log c. Exact cost DP on the finite attainable constants and certified logarithm comparisons give the price region; optimizing the displayed linear objective gives a computable joint lower bound. This is not a new numerical sharp digit coefficient. The earlier result supplies its scalar face, and the support-grade bound remains independent (take the stronger bound in applications).

**Ordinary monic specialization.** In the literal-one intrinsic grammar with leading coefficient a power of three, every multiplicative constant is a power of three (including signed offsets), since any other positive-integer prime factor would survive in the final leading coefficient. Therefore the scalar constraint is vacuous on this restricted grammar. With B=3 choose alpha=beta=1/log 2: every integer correction has q(c)=s_3(c)<=C(c), and 2q<=2^q, 1+q<=2^q for q>=1. The preceding proof gives the exact simple envelope
```
M * max(1,T) <= 2^b
```
for normalized addend budget b, including uncollected constant tokens T. This complements the finer two-parameter recurrence of ordinary §17.21: e.g. b=8,T>=8 yields M<=32 immediately, while its additional outer-chain structural constraints improve that particular case to M<=8. The simple bound is sharp: a product of q two-token binomials and l one-token binomials with collision-free exponents has b=2q+l, T=2^q, M=2^(q+l), so MT=2^b. This construction is in the normalized supplied polynomial grammar; no extension to arbitrary optimal numerical expressions at undilated values is assumed.

**Replay of the price proof.** In log-base-two units take (alpha,beta)=(1,1),(2,1),(1,2),(0,2),(3,1). For abstract token charges q=1..5 assign scalar cost ceil(beta log2 q) and correction cost max(ceil(alpha+beta log2 q),ceil(beta log2(1+q))). Generate 1000 deterministic-random support/token trees per price pair, including products of disjoint/repeated supports, monomial shifts that zero the constant, scalar multipliers and additions of constants. Track exact support sets by Minkowski sum, carry-free constant token counts by multiplication/addition, and supplied costs. All 5000 checks of M^alpha max(1,T)^beta<=2^cost match using integer powers (no floating comparisons), with maximum tested support size 29. These controls exercise the abstract local inequalities, not the attainability of the artificial price menus as actual weighted integer alphabets. The catalogue ledger proof supplies the stated actual weighted application.


## Joint prime phase lifting: exact activation, CRT ranks, and eventual independent digit increments (23 December 2026)

**Overlap audit at 75bcae3f11f80411bbfa68f487b1459d8cfa4c46.** Checked THEORY.md, arithmetic-tree index, this README's independent unit closure, exact common-order cost fibers, constrained Jacobian, Smith saturation, and finite facet cutoff, the canonical state and structural-divisibility maps, general-prime-exact-winding-counts/README.md, vector-cycle-lattice-quotient/README.md and profinite-defect-lifting-xxi.md. The preceding single-prime Jacobian theorem explicitly did not justify simultaneous lift independence. This extension identifies exactly when each next prime digit can vary in the common phase order and proves the CRT product rank formula under the saturated resource constraints.

**Common-order lift activation.** Fix distinct primes p_i not dividing B and parent precisions h_i>=1 (>=2 for p_i=2), assume L_i=ord_(p_i^h_i)(B) with v_(p_i)(B^L_i-1)=h_i, so the next individual order is p_i L_i by the elementary binomial lifting argument above. Set
```
L=lcm_i L_i,
L'=lcm_i (p_i L_i),
I={i : v_(p_i)(L_i)=v_(p_i)(L)}.
R=L'/L=product_(i in I) p_i.
```
This is an exact identity, because at prime p_i only its own order multiplies by p_i; if another order already has strictly larger p_i valuation the lcm does not grow in that direction. Call I the active primes for this lift. For every i put b_i=(B^L-1)/p_i^h_i mod p_i. Then b_i is nonzero exactly when i is active: the valuation of B^L-1 is h_i+v_(p_i)(L/L_i), by the same order-lifting property (or direct binomial expansion). At an inactive prime the next output digit is frozen from the parent phase tuple.

**Saturated resource row and exact joint count.** Let the resource columns generate the intrinsic lattice Λ of rank r. Choose a Z-basis of Λ, so the coordinate matrix A0 is onto Z^r. Use resource target n0 in this lattice (or a compatible inverse-limit target in lattice coordinates). A parent tuple z mod L must solve A0 z=n0 mod L. Any child mod L' has form z+L e for e∈(Z/R)^d, and lattice-compatible children are exactly
```
A0 e = kappa := (n0-A0 z)/L mod R.
```
For finite resources the preceding facet-erosion cutoff at L' guarantees precisely these lattice-compatible states actually lift to nonnegative exponents; below the cutoff retain semigroup feasibility. Using ambient coordinate equations without intrinsic lattice normalization may admit spurious Smith torsion directions.

CRT decomposes e and this system independently over the active distinct primes. At each active p_i let J_i be the log Jacobian of the prescribed integral polynomial vector F evaluated at x_j=B^(z_j) modulo p_i. Its exact output transition at p_i^(h_i+1) is
```
F(B^(z+L e))=F(B^z)+p_i^h_i b_i J_i e_i mod p_i^(h_i+1),
```
where e_i is the p_i component of e. This is the same Taylor expansion as before; at inactive primes b_i=0 and no e_i component is needed. Since A0 is primitive/onto, each local system A0 e_i=kappa_i is a nonempty affine space of dimension d-r. Set rho_i=rank_Fpi([A0;J_i])-r. Precisely p_i^rho_i next output vectors occur at each active prime; the local set is affine. These local choices occur **jointly** by CRT in e. Therefore the exact number of distinct joint next output tuples is the product over active primes of p_i^rho_i, and each joint output tuple has exactly the product of p_i^(d-r-rho_i) phase-representative witnesses. Inactive output digits are determined and contribute a factor one. This is a transition from a *fixed parent phase tuple*, not a count aggregated over several possibly overlapping parent images.

**Effective activation horizon and full joint boxes.** Fix initial precisions h_i^0 satisfying the stable-order hypothesis and let L_i^0 be their orders. Since increasing h_j beyond its initial level multiplies L_j only by powers of p_j, the off-diagonal p_i valuations for j!=i do not change. Increasing h_i by a raises its own p_i valuation by a. Thus an explicit eventual all-active horizon is the first simultaneous increase a>=0 with
```
a >= max_i max(0,max_(j!=i) v_(p_i)(L_j^0)-v_(p_i)(L_i^0)).
```
Every subsequent simultaneous one-digit lift remains all-active. Along descendants of any fixed phase parent, x_j modulo each p_i and hence J_i are unchanged. If at an all-active parent rho_i equals the number m_i of requested output coordinates at every prime, the entire product of those local output boxes is realized by coherent compatible phase lifts. After k simultaneous increments, each specified joint output residue has product_i p_i^(k(d-r-m_i)) compatible phase witnesses. Finite exact resource states have the same count when the final common order satisfies the facet cutoff; otherwise use the exact semigroup test. Full local ranks before the all-active horizon do not make frozen digits vary. This theorem concerns joint compatible phase states, not independence of arbitrary unrestricted polynomial variables.

**Example of the hidden delay.** B=2, unit primes 3,7, h_3=h_7=1: L_3=2,L_7=3 and L=6. The next individual orders are 6 and 21, common L'=42, so R=7: the next 3-adic digit is frozen even though the next 7-adic digit can vary. At h_3=2 its own order catches the cross-prime 3-part, and from there both primes are active under simultaneous refinement. This is exactly the obstruction to assuming independent lifts merely because output moduli are coprime.

**Matched control.** For prime pairs (2,3),(3,5),(3,7),(5,7), radices 2,3,4,5,8,10,11 coprime to both, precisions 1 or2 satisfying the stable-order hypothesis, phase dimensions 2,3, three deterministic primitive weight rows and parent/target fixtures per choice, independently enumerated every e mod R obeying the weight row. Used F(X)=sum_j j X_j+product_j X_j (j indexed from one) with positive coefficients. Compare exact polynomial values modulo each new prime power with the local Taylor rule, and verify the Cartesian product of local outputs and constant witness multiplicity. All 101292 lifts and 5904 output-multiplicity checks matched across 336 tests including 72 tests with at least one inactive prime. The proof uses CRT and intrinsic row surjectivity for general multi-row resource matrices; the finite controls here use one primitive row. No unrestricted weighted-optimum or ordinary complexity bound follows without a justified phase cell.


## Higher-precision Smith-linearization of regular coupled phase images (23 December 2026)

**Overlap audit at 40b6159369ca55341cb287035f49de994c2323ea.** Checked THEORY.md, arithmetic-trees/index.md, W's constrained Jacobian lift, Smith-saturated rows, joint prime activation and coupled square-image counterexample, canonical state and structural-divisibility maps, profinite-defect lifting, critical-precision-and-uniform-stabilization and vector-cycle-lattice-quotient. The earlier full-rank condition was over F_p on a single digit and the resource Smith theorem concerns phase coordinates, not the higher valuation of the output Jacobian. This section gives an explicit deeper neighborhood on which a full-row-rank Q_p derivative, even if singular modulo p, determines the exact output lattice and witness counts. It is the elementary quantitative local inverse argument applied to the already established phase interface; no claim of novelty for general p-adic inverse function theory.

**Local Smith image theorem.** Let G:Z_p^d -> Z_p^m be an integral polynomial map, or an integral Laurent polynomial map restricted to a neighborhood of a point a whose required inverse coordinates are units. Let J be its Jacobian at a, with full row rank m over Q_p. In Smith coordinates over Z_p, choose unimodular U,V with U J V=[diag(p^e_1,...,p^e_m) 0], e_i>=0. Write E=max e_i. For any integer k>E,
```
G(a+p^k Z_p^d)=G(a)+p^k J Z_p^d.
```
Moreover for any n>=0, reducing the right side modulo p^(k+n) gives exactly p^sum_i max(0,n-e_i) distinct output classes. Each class has exactly
```
p^(n*d - sum_i max(0,n-e_i))
```
input classes z modulo p^n in a+p^k z. These are local residue counts, not a global fiber count over several patches.

Proof. Expand G(a+p^k Vw)=G(a)+p^k J Vw+p^(2k)R(w), where R is integral and 1-Lipschitz for the maximum p-adic norm. For ordinary polynomials this follows from their binomial expansion. For Laurent powers at unit a, the binomial series coefficients are integral and higher powers of p^k ensure convergence; after dividing by p^(2k), the remaining series still has integral coefficients tending to zero, hence is 1-Lipschitz. Apply U, divide coordinate i by p^(k+e_i), and obtain
```
Y_i=w_i+p^(k-e_i) R'_i(w),  1<=i<=m.
```
The perturbation is strictly contracting because k>e_i. Keeping the last d-m coordinates of w fixed, solve w_i=Y_i-p^(k-e_i)R'_i(w) by iteration; the maximum-norm error decreases by at least one p-adic digit each step. A unique solution exists for every Y in Z_p^m. Thus the map w -> (Y,w_(m+1),...,w_d) is a bijection preserving all residue partitions modulo p^n: the forward map is 1-Lipschitz, and the contraction proof digit by digit gives a 1-Lipschitz inverse. This establishes the image equality (and its inclusion follows already from k>=E). In transformed coordinates an output residue modulo p^(k+n) fixes Y_i precisely modulo p^max(0,n-e_i); all other coordinates are free. Counting independent choices modulo p^n gives both formulas, including n<=some e_i. The strict cutoff k>E rather than k=E is needed for the guaranteed contraction; no general converse below it is asserted.

**Application to constrained phases.** At a compatible prime-unit phase point x=a_X in the saturated resource fiber, choose an integral basis matrix W of the kernel of its primitive resource rows (the free Smith-coordinate columns). The local free phase changes are independent principal units y_l near 1, with
```
x_i=a_(X,i) product_l y_l^(W_(i,l)).
```
Justification: for a stable-order phase neighborhood with h>=1 (h>=2 for p=2), powers of the common-order phase step are dense in 1+p^h Z_p when the prime is active, by the individual order growth formula. The primitive resource row kernel gives exactly the permitted p-adic exponent directions. Changing a free exponent by the corresponding principal-unit coordinate is therefore an independent parametrization; integer negative basis entries act by inversion on units. For the original output polynomial F the resulting map G in the free unit variables is a Laurent polynomial with integral p-adic coefficients. At y=1 its Jacobian is the original log-Jacobian J_log(a_X) W. If this has full row rank over Q_p, compute its Smith exponents; choose k>=h and k>max e_i. The local image and exact counts follow from the theorem. For a finite exact budget these counts additionally require the earlier lattice/affine-semigroup cutoff at the final common phase order. If the local prime is inactive at the parent, pass first to a stable active neighborhood; joint multi-prime statements require the common-order activation and CRT resource conditions already proved.

In particular a zero or deficient first-digit rank does not force a singular map over Q_p. The previous coupled scalar example x+x^(-1) with x in 1+3Z_3 has derivative x-x^(-1) in the free multiplicative coordinate. At any x0!=1 in that domain, the valuation is e=v_3(x0-1), since x0+1 is a unit. For k>e, varying x=x0(1+3^k z) gives exactly the local ball
```
(x0+x0^(-1))+3^(k+e) Z_3.
```
The point x0=1 has derivative zero and is not covered by this theorem. Its square-image obstruction from the earlier section remains essential for the global image; a finite union of shallow linearized balls need not account for the accumulating singular region.

**Matched controls.** For p=2,3,5, parameter dimensions d=2,3 and two outputs, construct the Jacobian rows [p^e1,2p^e1,0] and [p^e1,2p^e1+p^e2,2p^e2] truncated to d, where e1=0,1 and e2=e1 or e1+1. Integral row and column elimination gives precisely the stated Smith exponents e1,e2. Add fixed quadratic terms x_1^2+x_2*x_3 (replace x_3 with x_2 if d=2) and x_1*x_2+x_3^2 (replace x_3 with x_1 if d=2). At a=0 choose k=e2+1 or e2+2 and n=1..3, skipping p=5,d=3,n=3 to keep the enumeration compact. Independently enumerate all input residues, compare actual quadratic image with the linear image, and verify equal witness multiplicities. All 431608 input states and 47736 output-multiplicity checks matched in 136 fixtures. This includes genuinely nonunit Smith factors. The theorem is proved by contraction on Laurent unit neighborhoods; the finite controls use polynomial examples and are not evidence of unrestricted weighted or ordinary complexity optimality.


## One-dimensional singular phase normal form, including ramified powers (23 December 2026)

**Overlap audit at 6c581010ff2a990694f9923e23be2139e0ef20db.** Checked THEORY.md, arithmetic-tree index, W's coupled scalar square-image example, constrained Jacobian and higher-precision Smith-linearization, canonical state/divisibility maps, profinite-defect lifting and critical-precision-and-uniform-stabilization. The regular theorem expressly excludes points whose derivative vanishes; the square-image example treats one critical point of order two. This is a strict extension to every finite critical order in a scalar one-free-phase Laurent polynomial, with exact local image and count formulas even when p divides that order. The root-extraction argument is standard elementary p-adic lifting, applied to the established constrained phase interface.

**Local singular normal form.** Let f be an integral p-adic polynomial or Laurent polynomial on a unit neighborhood of a, and assume f is not locally constant. Expand
```
f(a+h)=f(a)+c_m h^m+c_(m+1) h^(m+1)+..., c_m!=0,
```
where m>=1 is the first nonzero derivative order in the power series (not the unscaled derivative), g=v_p(c_m)>=0, e=v_p(m). The Taylor coefficients are integral, including Laurent powers at units. For any k>=g+2e+1 (and k large enough to stay in the unit neighborhood), there is a bijection psi:Z_p->Z_p preserving every residue partition such that
```
f(a+p^k z)=f(a)+c_m p^(km) psi(z)^m.
```
In particular the local image is exactly the translate of a scaled m-th power set, rather than an assumed affine ball.

Proof. Factor the lowest term:
```
f(a+p^k z)-f(a)=c_m p^(km) z^m (1+p^delta W(z)),   delta=k-g.
```
The remaining W has integral convergent power-series coefficients and is 1-Lipschitz: every higher Taylor order contributes at least k-g beyond the leading coefficient valuation. To extract an m-th root of the final unit, seek R(z)=1+p^(delta-e) u. Expanding the m-th power yields
```
( R(z)^m-1 )/p^delta = (m/p^e) u + P(u),
```
where P is an integral polynomial with all coefficients divisible by p, because every term of order >=2 has valuation at least 2(delta-e)>delta. The linear coefficient m/p^e is a unit. Solve this equation equal to W(z) by fixed-point iteration for u. The perturbation is contracting by a factor at most p^-1, so a unique solution exists and depends 1-Lipschitzly on W(z) and hence z. Thus R(z)^m=1+p^delta W(z). Put psi(z)=z R(z)=z+p^(delta-e) z u(z). This is the identity plus a strictly contracting perturbation and so is a bijection with a 1-Lipschitz inverse, again by fixed-point iteration. Both maps preserve all residue partitions. This proves the identity and the exact local image, without a restriction p not dividing m. When m=1 the result reduces to a scalar local ball, consistent with the preceding Smith theorem; the singular case is m>=2.

**Exact finite counts.** Normalize the translated output by c_m p^(km). At normalized precision p^N, the image and multiplicities equal those of z->z^m on Z/p^N. Let phi(p^n)=(p-1)p^(n-1), K_m(p^n)=number of units u mod p^n with u^m=1. For each integer t>=0 satisfying mt<N, exactly phi(p^(N-mt))/K_m(p^(N-mt)) distinct outputs have valuation mt, and each has exactly
```
p^((m-1)t) K_m(p^(N-mt))
```
input witnesses modulo p^N. Indeed write z=p^t u, reduce the unit coordinate to p^(N-mt), use the multiplicative group homomorphism u->u^m, then count the extra (m-1)t digits of the original unit coordinate. The zero residue has p^(N-ceil(N/m)) witnesses. Thus the total image count is one plus the sum of the displayed nonzero valuation-class counts. K_m may be computed directly in the unit group; using its classical structure it is gcd(m,phi(p^n)) for odd p, and for p=2 respectively 1 (n=1), gcd(m,2) (n=2), gcd(m,2)*gcd(m,2^(n-2)) (n>=3). At precision p^(km+g+N) in the original output this gives the same count and the same partition of local input coordinates. At coarser precision the image is a singleton. These are counts in one local parametrized neighborhood, not necessarily distinct global outputs of multiple overlapping patches.

**Application to a one-free-phase fiber.** In the saturated resource interface, if the kernel dimension is one, each fixed local phase component is parametrized by a single principal unit y, and the scalar output becomes a Laurent polynomial f(y) with integral p-adic coefficients; negative kernel coordinates give inverse unit powers. The local theorem applies at each point of that domain, including every finite critical order. A nonconstant Laurent polynomial has finitely many zeros of its derivative on the unit group (clear denominators, and use characteristic zero); thus on one closed principal-unit component its image is a finite union of regular ball images and finitely many singular scaled power images. To see this, choose one contained neighborhood as above at each critical point, then cover the compact complement by finitely many regular neighborhoods using the previous Smith theorem. This is a finite image description once the critical points/neighborhoods are specified, not a root-isolation or complexity-class algorithm; arbitrary overlaps must not be counted twice. If the Laurent map is constant use a singleton instead. Exact finite-budget applications still need the appropriate phase resource feasibility at the final order, and in multiple free phase directions this one-dimensional theorem alone does not classify singular image geometry.

For the earlier example f(y)=y+y^(-1), critical point y=1 at p=3, the leading nonconstant coefficient has order m=2 and valuation g=0, e=0; the bound k>=1 gives exactly the square image 2+3^(2k){z^2}. This recovers the singular calculation, while the regular Smith result describes noncritical neighborhoods. The new form also covers e>0, where the stronger depth is essential to the elementary root extraction.

**Exact controls.** For p=2,3,5, m=2..7, g=0..2, k=g+2v_p(m)+1 or one more, and normalized precision N=1..4, test the local polynomial f(h)=p^g h^m+h^(m+1)+2h^(m+2) at h=p^k z. Independently compare its normalized output histogram to z^m mod p^N, and verify the valuation-class size and witness formulas including zero. All 33480 input states and 15564 output-multiplicity checks matched across 432 fixtures, 144 of them with p dividing m. This is an exact test of the normalized image rather than extrapolation from numerical optima. The theorem does not assert an intrinsic integer-complexity lower bound.


## Exact residue count for overlapping scalar phase images (23 December 2026)

**Overlap audit at f81430c82f6d915c65f400b49728b9aba863a197.** Checked THEORY.md, arithmetic-tree index, W's independent unit images, coupled scalar square counterexample, regular Smith localization and one-dimensional singular power normal form, canonical state/divisibility maps, profinite-defect lifting and critical-precision-and-uniform-stabilization. The previous singular theorem supplies a finite union of balls and scaled power sets but expressly did not add counts of overlapping patches. The following is an exact disjoint counting synthesis with a rational measure and periodic finite-precision error. It concerns the scalar one-free-phase interface, not arbitrary higher-dimensional singular images or integer complexity values.

**Power membership has a finite unit test.** For m>=1, put e=v_p(m), M=2e+1. Every unit in 1+p^M Z_p has an m-th root: the root-lifting computation of the preceding singular theorem with delta=M gives an m-th root 1+p^(M-e)u by contraction. Therefore the subgroup of m-th powers in Z_p^units is determined by its residues modulo p^M. For a scaled power patch
```
A_i=a_i+c_i (Z_p)^m_i,   c_i!=0,
h_i=v_p(c_i), M_i=2v_p(m_i)+1,
```
take h_i>=0 and a_i∈Z_p as in a local integral output. Apart from its center a_i, membership of x is equivalent to
```
v=v_p(x-a_i)>=h_i, v=h_i mod m_i,
(x-a_i)/p^v mod p^M_i belongs to U_i,
```
where U_i is the set of m_i-th power unit residues multiplied by c_i/p^h_i modulo p^M_i. All these sets are finite and exact. Proof: for a nonzero root with valuation t, v=h_i+m_i t, and the quotient is the indicated unit m_i-power coset. Conversely lift the unit using the root subgroup membership and take valuation t. This procedure works also when p divides m_i.

**Disjoint center decomposition.** Let A be a finite union of such power patches and ordinary clopen balls in Z_p, as supplied by the one-free-phase normal form. The following assumes a finite list of patches/centers with their required exact residue data; it is not an additional critical-root isolation theorem. Choose M=max M_i, T=lcm m_i (or T=1 if there are no power patches). Let the distinct power centers be a_j. Choose K nonnegative at least every h_i and every ordinary ball precision, and so that
```
K>=v_p(a_j-a_i)+M_i
```
for every pair of distinct centers. Thus the center balls a_j+p^K Z_p are disjoint. Every patch centered elsewhere has constant membership on any one of these balls, by the valuation and finite unit test. Every ordinary ball also has constant membership there.

If a center ball is fully included by an ordinary ball or a patch at a different center, put it into a covered clopen region. Outside all the remaining center balls, membership can be tested at precision H=K+M: outside all centers the relevant valuations are <K, so unit precision requires at most H digits. This clopen part is exactly a finite set of, say, C residues modulo p^H (counting covered center balls as well). On a remaining center ball j only its own centered power patches matter. The center belongs to their union. For each residue r mod T define U_(j,r) ⊆ (Z/p^M)^units as the union of the lifted unit sets U_i for patches centered there such that r=h_i mod m_i. For each valuation v>=K, the allowed unit residues are exactly U_(j,v mod T), because v already exceeds all the h_i. This gives disjoint shells and handles patch overlaps by taking a finite union of unit classes, rather than summing patch counts.

**Exact count and eventual periodic correction.** Write N for precision, N>=H. The number C_A(N) of distinct residues of A modulo p^N is
```
C_A(N)=C*p^(N-H)
   + sum_j [1 + sum_(v=K)^(N-1) |U_(j,v mod T) mod p^min(M,N-v)| * p^max(0,N-v-M)].
```
Here j runs only over the remaining center balls. In a shell with v<N the first nonzero digit position is fixed, the unit residues project as stated, and all further unrestricted digits multiply the count by the indicated power. The center plus all shells of valuation >=N contributes a single residue. Distinct center balls and shell residues do not overlap, so the formula is exact, even if the original patches overlapped extensively.

The normalized Haar measure is rational:
```
mu(A)=C/p^H
  + sum_j [ sum_(r=0)^(T-1) |U_(j,(K+r) mod T)| p^(-K-r-M) ]/(1-p^(-T)).
```
This follows by summing the disjoint valuation shell measures. More precisely there are rational constants beta_0,...,beta_(T-1) such that for all N>=H,
```
C_A(N)=mu(A)*p^N + beta_(N mod T).
```
To see this subtract the measure multiplied by p^N from the exact residue count. All full shells v<=N-M cancel exactly. The last M-1 shells contribute the difference between their truncated unit-class counts and their full measure times p^N; this depends only on N mod T. At each center the single residue representing the tail v>=N differs from the tail measure times p^N by a convergent geometric series with period T, again depending only on N mod T. The clopen part cancels. This proves both the common leading coefficient and the bounded periodic correction, not just a separate slope for each precision class. In particular
```
C_A(N+2T) - (p^T+1) C_A(N+T) + p^T C_A(N)=0   (N>=H).
```
One can compute the periodic corrections by evaluating the counting formula at one N>=H in each residue class. Empty power lists reduce to ordinary ball counting. This is an exact rational generating/counting law for the finite patch image. For a scalar one-free-phase Laurent polynomial the previous local theorem guarantees such a finite patch cover, but computing that cover from arbitrary coefficients is a separate task. Finite exact-resource outputs also require the earlier feasibility cutoff; this count describes the saturated phase image, not all finite-budget holes.

**Matched controls.** Tested five overlapping patch lists, with power patches written (center,c,m) and ordinary balls (center,h):
```
p=2: [(0,1,2),(0,3,3),(1,1,2)], balls [(5,3)]
p=3: [(0,1,2),(3,3,4),(0,2,3)], balls [(2,2)]
p=3: [(0,3,2),(1,2,2)], balls [(1,1)]
p=2: [(0,4,4),(0,3,2)], balls [(1,3)]
p=5: [(0,1,2),(0,2,3),(1,5,2)], balls [(2,1)]
```
Use the finite unit residue test, center decomposition, and counting formula. Independently enumerate each patch modulo p^N and union its actual residues, comparing at every N>=H up to the smaller of 10 and the precision with p^N<=200000. All 27 full residue-union comparisons matched. In addition all 115 recurrence checks over N=H,...,H+2T+10 matched exact integer arithmetic. The fixtures exercise shared centers, covered centers, disjoint residual shells and ramified powers. This count law is derived directly from the finite normal form rather than assuming arbitrary p-adic definable images have that period or cutoff.


## Weighted token-menu bicriterion stabilization and unbounded frontier obstruction (23 December 2026)

**Overlap audit at 9d5172b277572666940924e23ab4b4595d663391.** Checked THEORY.md, both topical indexes, this README's joint support/constant-digit price cone and efficient-radix normal form, canonical state/feasibility and structural-divisibility maps, and ordinary asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md §§17.21–22,17.31–34. The ordinary joint Pareto theorem is not copied as a weighted result: this section isolates sufficient cost conditions for its transfer and gives exact weighted counterexamples once these conditions are removed. The established low-defect polynomial framework (Altman https://arxiv.org/abs/1603.06122; Altman–Arias de Reyna https://arxiv.org/abs/2111.00671) supplies context only, not the following count-menu theorems.

**Declared grammar.** Consider supplied positive-degree polynomials with a primitive monomial of zero normalized charge, free positive monomial shifts and radix-power rescalings, and additive product charge. A correction giving q>=1 uncollected tokens costs an integer c(q)>=1 in normalized units; the menu may specify multiple choices. Exponents are freely chosen for attaining a count envelope, with independent dilation at products and no cancellation. Take the minimum declared price for each available q. Let D,t,M be total uncollected tokens, constant tokens and occupied support positions as in ordinary §17.31. In this count grammar the primitive state is (1,0,1); correction sends it generally from (D,t,M) to (D+q,t+q,M+[t=0]); product multiplies the three coordinates in the collision-free maximum, and shift zeros only t. These are attainable **count** transitions, not a claim that a fixed prescribed coefficient array or exponent set can be realized. For instance choose correction scalars with the declared digit mass and normalize via sufficiently large free radix powers, then separate supports by dilation. A non-radix scalar multiplying a polynomial or a nonzero extra multiplication fee would change the normalized ledger; neither is silently allowed. An actual weighted intrinsic-complexity application needs a verified reduction to this ledger and menu.

**Transfer theorem.** Suppose a one-token correction of cost one is available and every allowed q-token correction satisfies 2^c(q)>=q+1. Write F_b(t) for the coordinatewise nondominated pairs (D,M) at constant-token count t and at-most budget b. Then
```
F_b(t)=2^(b-t) F_t(t)  (b>=t).
```
Proof. A correction increases D by at most a factor q+1<=2^c(q); M at most doubles, hence both D,M<=2^b by induction on the grammar. This bound is jointly attained for t=0 (shift a product of b one-token binomials), or for t=1 and b>=1 (omit final shift). A correction costing more than q can be replaced for these count coordinates by q successive one-token insertions: the result has identical D,t,M and charge q. Thus without loss for an at-most frontier take c(q)<=q. Each pair has a dominating normalized core of charge c<=min(b,t), as follows. For t=0 or 1 use the preceding sharp witnesses. For t>1 induct first on t, then b. An unused-budget step is dominated by its earlier core; a product with t=uv, u,v>=2 combines dominating cores at total charge <=u+v<=t. A product with one constant count 1 has that child's normalized pair <=(1,1), so omit it and use the dominating core of the other child at smaller budget. A correction q to child count t-q uses a child core of charge c'<=min(b-c(q),t-q), whose normalized pair dominates the original. After correction at charge c'+c(q)<=t the normalized pair remains dominating, because the new normalized terms are 2^(-c(q)) times q/2^c' and [t=q]/2^c'; these are at least their corresponding terms at the original larger child charge. Shifts cannot produce positive t. This completes the core induction. Pad a core with one-token binomials to budget t and then b, preserving t and doubling both coordinates per unit. This proves equality of downward closures and therefore equality of frontiers. In particular the ordinary grammar c(q)=q is a specialization; discounted q-token corrections such as c(3)=2, c(7)=3 are genuinely included. As in the ordinary theorem this compression only serves monotone thresholds, not exact token-count congruence classes.

**Boundary 1: the one-token padding hypothesis matters.** With only a q-token correction of cost one, q>=2, the zero-constant frontier is ((q+1)^b,2^b), achieved by shifting a collision-free product of b q-token binomials. All positive t are multiples of q; t=q can arise neither as a product of positive-constant children (each has t>=q) nor by adding q to a positive-constant child. Hence the only nontrivial outer step yielding t=q is a correction to t=0. For b>=1 the exact frontier is the single pair
```
((q+1)^(b-1)+q, 2^(b-1)+1).
```
It is attained by the zero-constant maximizing core of budget b-1 followed by this correction. The support coordinate does not exactly scale by two with b, and the token coordinate does not exactly scale by q+1. This example is a declared correction model; it is not asserted to arise from a particular intrinsic leaf alphabet.

**Boundary 2: cheap high-token corrections produce an unbounded exact bicriterion frontier.** Allow q=1 and q=Q, Q>=3, each with charge one, and no other positive corrections. Put R=Q+1. At t=0 the joint maximum is (R^b,2^b), attained by shifting a product of Q-token binomials. At t=1 and b>=1 the complete frontier is the following b distinct pairs, indexed by k=1,...,b:
```
(2^(k-1)(R^(b-k)+1), 2^(k-1)(2^(b-k)+1)).
```
In particular its cardinality grows without bound even at the fixed constant-token count one. There can be no finite stabilized bicriterion frontier obtained by common scalar multiplication or coordinatewise positive rescaling.

Proof. A positive-constant expression with t=1, after ignoring unused budget and radix scalings, has a flattened product of k>=1 positive-degree factors ending in a one-token addition to a zero-constant child. Every product splitting t=1 has both child counts one, while a Q-token insertion cannot yield t=1 and a shift gives zero. Thus for factor budget 1+d_i the maximum pair is (R^d_i+1,2^d_i+1), attained jointly by the zero-constant maximizing child. The sum of budgets is <=b; for dominance spend all unused budget on some d_i. For r>1 and u,v>=0,
```
(r^u+1)(r^v+1) <= 2(r^(u+v)+1)
```
because (r^u-1)(r^v-1)>=0. Repeated concentration of all spare budget b-k into one factor improves both objectives. This gives exactly the displayed attainable pair for each k. As k increases its M strictly increases, by increment 2^(k-1), while its D strictly decreases: the difference D_k-D_(k+1)=2^(k-1)((R-2)R^(b-k-1)-1)>0. Thus the b displayed pairs are mutually nondominated and dominate all attainable pairs. For Q=2 the same proof gives the list with the penultimate point deleted (it ties the final D but has smaller M), and the frontier still grows unboundedly. This provides the exact obstruction to replacing genuinely unequal token charges by the ordinary joint-max screen. In particular at b=2 and Q>=3, the attainable maxima (Q+2,3) and (4,4) cannot be realized in one pair. The ordinary small-budget observation of coincident maxima is not universal across weighted count menus.

**Exact replay.** Monotone Pareto recurrence: per budget and fixed t, take the prior-budget pairs, all allowed correction images from budget b-c(q) and t-q, and coordinatewise products from every positive budget split and constant-count divisor split; include zero shifts and products at t=0. Sort descending D and keep strictly increasing M. Eight growth-compatible menus (including {1:1,3:2}, {1:1,7:3,15:4}, and expensive redundant corrections) were tested through budget 16 and t<=70; all 1,224 comparisons between b>=t rows and scaled t rows matched. Missing-padding q=2 and cheap Q=4 controls through budget 10 matched the stated two scalar envelopes. Independently, BigInt exact t=1 product recurrence for Q=2,...,12 and b=1,...,18 matched all 198 complete frontier lists, including the Q=2 tie deletion. The structural proof covers arbitrary positive budgets; replays establish neither transfer to a different intrinsic model nor exact fixed-support feasibility. Next: identify which attained common-radix intrinsic menus satisfy the normalized growth-compatible hypothesis and derive a weighted parity-aware envelope for those that do not.


## Joint singular monomial curves: exact residue counts and fractional growth corrections (23 December 2026)

**Overlap audit at 5f50b2ecbb9edf92503d5512cf11a91dad87a2ae.** Checked THEORY.md, both topical indexes, this README's regular Smith linearization, one-dimensional singular normal form, overlapping scalar power-image count, coupled vector activation, canonical state/feasibility and structural-divisibility maps, and profinite-defect-lifting-xxi.md. The scalar power-image formulas and ordinary common-phase Smith counts are prior work. The new result is an exact simultaneous count for a *shared singular parameter* with possibly different vanishing orders and unequal precisions; separate scalar images do not encode this. General rationality of p-adic Poincare series is classical (see Denef–Loeser, Definable sets, motives and p-adic integrals, https://webusers.imj-prg.fr/~francois.loeser/defjams.pdf); the contribution here is the explicit elementary shell formula, recurrence roots, and shared-phase obstruction for these monomial curves, not a new general rationality theorem or priority claim.

**Setting and exact joint count.** Fix a prime p. Suppose a supplied one-free-phase local output vector, after a common bijective residue-preserving parameter change, is
```
F(z)_i = a_i + c_i p^d_i z^m_i,    z in Z_p,
```
with a_i in Z_p, units c_i, integers d_i>=0 and m_i>=1 for 1<=i<=r. All components use the SAME z; this hypothesis does not follow merely from separate scalar singular normal forms. Coordinatewise translation and unit scaling preserve counts; hence reduce to a_i=0,c_i=1. Let I(N) be the number of attainable vectors modulo p^N, N>=1. Put
```
T = max(0, max_i ceil((N-d_i)/m_i)),
n_i(t)=N-d_i-m_i t,
A(t)={i : n_i(t)>0}.
```
All z divisible by p^T produce the zero vector. Each shell v_p(z)=t<T has a nonempty A(t), and distinct shells produce disjoint nonzero output sets: for t<t', pick any active i at t and compare its valuation d_i+m_i t to the strictly larger (or vanished) coordinate at t'. Its joint image size L(t) is
```
p odd:
  E = max(0, max_{i in A(t)} (n_i(t)-1-v_p(m_i)))
  B = lcm_{i in A(t)} ((p-1)/gcd(p-1,m_i))
  L(t) = B*p^E

p=2:
  E = max(0, max_{i in A(t)} (n_i(t)-2-v_2(m_i)))
  epsilon = 1 if any active i has n_i(t)>=2 and m_i odd, otherwise 0
  L(t) = 2^(E+epsilon).
```
Consequently
```
I(N)=1+sum_{0<=t<T} L(t).
```
Every vector in shell t has exactly (p-1)p^(N-t-1)/L(t) input witnesses modulo p^N, while the zero vector has p^(N-T) witnesses. In particular the resulting joint count is never computed by a product of marginal image sizes unless there is an independent parameter for each component.

**Proof and exact membership.** Write z=p^t u with u a unit. At precision N the active coordinates are equivalent to simultaneous powers u^m_i modulo p^n_i; inactive coordinates vanish. Set h=max_i n_i<=N-t. For odd p choose a compatible generator of the cyclic unit group modulo p^h, whose reductions generate at every n_i. The common exponent e is taken modulo (p-1)p^(h-1). The kernel consists exactly of e satisfying (p-1)p^(n_i-1) | m_i e for all active i. Its index is the least common multiple of the individual divided orders, which separates into the tame factor B and p^E above. For p=2 and h>=2 the unit group is generated by -1 and 5 in the direct product of cyclic groups of orders 2 and 2^max(h-2,0). At n_i=1 there is no condition; for n_i>=2 the sign is constrained iff m_i odd, and the 5-exponent is constrained by 2^max(n_i-2-v_2(m_i),0). This gives index 2^(E+epsilon), and the h=1 group is trivial. Every fiber over the image has the same kernel cardinality because the map on units is a group homomorphism, and reducing units from precision N-t to h adds precisely the remaining equal multiplicity. This proves the exact witnesses. For a supplied candidate vector, first find the unique shell from its nonzero truncated valuations and check all inactive/active coordinates. Divide active coordinates by c_i p^(d_i+m_i t). For odd p take the unit discrete logarithms relative to the compatible generator and solve the simultaneous linear congruences m_i e = log(u_i) modulo their orders. A linear congruence reduces to a single residue class when its coefficient gcd divides the right side; the generalized CRT decides compatibility between the resulting classes. For p=2 solve the sign equations and the linear 5-exponent congruences separately. This gives exact feasibility, with the count formula itself requiring no discrete logarithms. For r=1 this specializes to the earlier scalar shell theorem, including ramification.

**Explicit eventual linear recurrence.** Let m*=min_i m_i, and P=lcm_i m_i. Then on each residue class of N modulo P, for sufficiently large N, I(N) is a rational linear combination of
```
p^N,  1,  p^((1-m*/m_i)N) (1<=i<=r).
```
Here powers may be interpreted as sequences along N=N0+Pj; coefficients on each such sequence are rational after absorbing the fixed initial power into the coefficient, i.e. I(N0+Pj) is a rational linear combination of the integer bases p^P, 1 and p^(P-P*m*/m_i) raised to j. Equivalently the step-P forward-shift recurrence has distinct roots among these bases. Some coefficients vanish, and repeated roots need occur only once.

Proof. Define b_i=d_i+v_p(m_i)+s where s=1 for odd p and s=2 for p=2. The exponent E in the exact count equals max(0,N-min_i(b_i+m_i t)); including inactive i cannot increase it. There is an effective constant t_c such that for all t>=t_c, the minimum affine function equals m*t+b*, where b*=min_{m_i=m*} b_i. For 0<=t<t_c, all coordinates are active and all relevant sign conditions stable for sufficiently large N; E is linear in N there. Those finitely many contributions have the form constant times p^N. On the rest, the tame factor B or sign factor changes only at thresholds ceil((N-d_i)/m_i) or, for p=2, ceil((N-d_i-1)/m_i) for the sign condition. The positive E region ends at ceil((N-b*)/m*) and the shell sequence ends at T. All these thresholds are affine integer functions of j on each fixed N modulo P; their relative order is eventually fixed. Subdivide at them and t_c. On each positive-E subinterval the weight is a constant times p^(N-b*-m*t). Its geometric sum has endpoint terms with exponents N-m*t_endpoint; each linear endpoint has slope 1/m_i or zero, giving exactly the listed bases along j. On the E=0 part there are at most O(1) shells, since T and ceil((N-b*)/m*) differ by a bounded number for sufficiently large N (the largest cutoff comes from a minimum exponent m_i). Their endpoints are parallel affine functions on the fixed residue class, so the sum is eventually constant there. The zero vector contributes one. This proves the recurrence, gives computable stabilization cutoffs via finite affine comparisons, and shows why repeated denominators do not create polynomial-in-j factors in this one-parameter case.

**Sharp fractional correction and loss of scalar-style bounded error.** For F(z)=(z^2,z^3) and any odd p, put a=ceil(N/3), b=ceil(N/2). On shells 0<=t<a both coordinates remain active; their unit tame factor is p-1 (the two orders have gcd one), and E=N-2t-1 dominates even when p=3. On a<=t<b only the square is active, giving tame factor (p-1)/2 and the same exponent. Direct geometric summation gives
```
I(N) = 1 + (p^(N+1)/(p+1))*(1 - (1/2)p^(-2a) - (1/2)p^(-2b)).
```
Thus I(N)=(p/(p+1))*p^N - Theta(p^(N/3)) as N grows, with coefficients periodic by N mod 6 and a bounded remainder. This contradicts any assertion that all one-free-phase joint singular images have the scalar union form mu*p^N+O(1), even when every component is a monomial. The prior scalar union statement stays valid in its scalar setting. The lost cubic precision at valuation approximately N/3 makes previously distinguished signs indistinguishable in the joint residue vector. Both the exact count and the asymptotic correction are about residue images, not intrinsic arithmetic costs. In the saturated exact-cost phase setting, transfer requires the earlier lifting cutoff at the input phase precision, a common local parameter and the displayed simultaneous monomial form; no claim is made that arbitrary vector analytic germs admit this form.

**Exact finite controls.** Enumerated every input modulo p^N for p=2,3,5,7, precision up to 9,6,5,4 respectively, and 19 deterministic exponent/offset tuples of 2 or 3 components per prime and precision (m_i up to 8, d_i up to 3). All 456 complete image counts and 71,780 output multiplicities matched the formula including zero and ramified 2-adic shells. Separately checked the step-P recurrence on six exponent/offset tuples, all four primes and N=100..139 (960 exact BigInt comparisons), and the displayed cusp formula through N=60 at p=3,5,7,11 (240 comparisons). These are independent finite validations, not the proof. Next: extend exact joint singular counts to nonmonomial analytic vector curves using leading power and first symmetry-breaking coefficients; do not infer a simultaneous normal form from separate scalar changes.


## Tame singular vector germs: finite symmetry-breaking state and exact partition transfer (23 December 2026)

**Overlap audit at 715a8ae0cac5647ac22c918b8fe97e6bf8e6cfe7.** Checked THEORY.md, both topical indexes, this README's scalar singular normal form, regular Smith localization, scalar overlap theorem, joint singular monomial curves, canonical state/feasibility and structural-divisibility maps, and profinite-defect-lifting-xxi.md. The monomial-curve formula supplies counts once a simultaneous monomial model exists, but a common reparametrization making every component monomial was not proved. The following strict extension gives equality of residue *partitions* with a finite monomial state on a deep ball, even when the original vector components contain many terms. General rationality for subanalytic sets is classical (Denef–van den Dries, https://annals.math.princeton.edu/1988/128-1/p04); the explicit state and proof below do not use that theorem or claim broad priority.

**Normalized tame setting.** Let p be odd, m>=1 with p not dividing m, and d>=0. In a common local parameter z in Z_p suppose, after translation and unit scaling of the anchor coordinate, that the vector has first component p^d z^m and other components
```
g_i(z)=sum_{k>=m} a_(i,k) z^k,     a_(i,k) in p^d Z_p,
```
with restricted power series (coefficients tend to zero p-adically). Constants can be subtracted. Put h=gcd(m,p-1), and let H=mu_h be the h-th roots of unity in Z_p. For each zeta in H and each i for which some a_(i,k)!=0 has zeta^k!=1, select its *least such degree* k(i,zeta). Record the pair (v_p(a_(i,k)),k) of that coefficient. Let S be the finite set of all these pairs, including anchor pair (d,m). Its size is at most 1+(h-1)(number of other components), allowing duplicates. Choose an integer t0>=1 greater than the valuations of every selected coefficient (the anchor can be included in the maximum). We only require the selected leading terms to have strictly smaller valuation than every higher noninvariant term on shells t>=t0; the given bound is simple and sufficient. Terms with no symmetry-breaking degree impose no state.

**Exact partition theorem.** On the deep input ball p^t0 Z_p, for every output precision N, equality of the original full vector modulo p^N is equivalent to equality of the finite monomial state
```
(p^v z^k)_(v,k in S) modulo p^N.
```
This is equality of partitions of the *same* input set, hence preserves image cardinality and every fiber multiplicity (not equality of actual output vectors). In particular neither a separate coordinate change for every g_i nor independent variation of their arguments is used.

Proof. For z=p^t u with unit u and t>=t0, set n=N-d-mt. If n<=0 the anchor and all other components vanish modulo p^N because k>=m and coefficient valuations>=d. Otherwise the anchor valuation determines t uniquely, and anchor equality for another input z'=p^t u' is u'^m=u^m modulo p^n. Since p does not divide m, the unit kernel lifts exactly from mu_h: equivalently u'=zeta u modulo p^n for one zeta in H. This uses the cyclic finite unit group or simple-root lifting; the choice of zeta is unique modulo p. Every series term a_(i,k) z^k has valuation at least d+mt, so replacing u' by zeta u changes it by a multiple of p^N (the polynomial difference is divisible by u'-zeta u, also for the convergent series by limits). Thus only exact root-of-unity rotation remains.

For a selected leading symmetry-breaking degree k0=k(i,zeta), zeta^k0-1 is a unit: distinct roots of order dividing p-1 reduce distinctly modulo p. All lower terms cancel exactly. The difference
```
g_i(p^t zeta u)-g_i(p^t u)
   = sum_{k>=k0} a_(i,k) p^(kt) u^k (zeta^k-1)
```
has valuation precisely v_p(a_(i,k0))+k0*t, because every higher nonzero term has valuation at least d+(k0+1)t, strictly larger by the depth choice. For an invariant component the difference is identically zero. Consequently the vector agrees iff every breaking leading term for this zeta vanishes modulo p^N. Necessity for the full state S also holds for selected terms arising from a *different* root of unity: any such term either is invariant under the current zeta or has degree at least the current component's least breaking degree, and if strictly higher its valuation is strictly larger. Thus agreement implies equality in all state coordinates; conversely S includes each current breaking term, so equality of S implies vector agreement. The anchor ties the valuation shells and handles the inactive tail. This proves exact partition equality.

**One-dimensional algorithm and transfer to a general tame germ.** At shell t with n>0, put
```
g(t,N)=gcd(h, all k with (v,k) in S and v+k*t<N).
```
The subgroup of allowed rotations has order g(t,N). The image size of the shell is phi(p^n)/g(t,N), because u mod p^n has phi(p^n) possibilities and multiplication by this subgroup is free. Each output has g(t,N)*p^(N-t-n) witnesses among input residues modulo p^N in the deep ball. The zero fiber comprises z multiples of p^max(t0,ceil((N-d)/m)) (truncate that exponent at N when counting residues). When N<=t0 there is just one admissible residue and one output. The total image size is one plus the shell sum over t0<=t<ceil((N-d)/m). This is the preceding monomial theorem restricted to the ball, but the state is of fixed finite size even if the analytic expansions are infinite. All the recurrence conclusions carry over: dropping the fixed shells t<t0 removes eventually a constant times p^N, so the same step-period roots apply to this local ball. To compute the state from an arbitrary supplied restricted series one needs its first noninvariant coefficients or an invariance test; exact identification of a zero infinite series is not asserted from arbitrary finite coefficient access.

For an integral analytic vector germ at a point, let m be its least nonconstant Taylor order across components and assume p does not divide m. Choose as anchor a component of order m with the smallest leading-coefficient valuation g among order-m components. On a sufficiently deep ball around the original center, h_original=p^K z with K>=g+1, every nonanchor coefficient has after rescaling valuation at least d=g+Km: order m follows from the anchor choice, and higher orders have valuation at least K(m+1)>d. The scalar singular normal form above removes the anchor unit factor by a common parameter change psi(z)=z times a unit congruent to 1 modulo p. In the tame case this change and its inverse are *restricted analytic*, not just residue-preserving. Indeed perform the root extraction contraction from that proof in the complete restricted power-series algebra Z_p<z> with the coefficient supremum norm. The polynomial perturbation is strictly contracting on its integral unit ball, so the limit belongs to that algebra. The inverse of psi=identity+p times an integral restricted series is obtained there by the same contraction under composition with integral series of norm <=1; substitution is well-defined and 1-Lipschitz in that norm. Both series fix zero and have unit linear coefficient. Composition by the inverse preserves order at least m and divisibility of every coefficient by p^d (factor z^m times an integral series). Hence the whole vector is in the normalized tame setting on this common coordinate and the preceding finite state applies on a further deep ball. No analogous tame-root equality is presumed for p dividing m, where first-coordinate equality has extra principal-unit kernel. The restricted model does not count overlapping neighborhoods of different centers or automatically give a literal-one complexity bound. For actual finite-cost phase fibers use the earlier input phase saturation cutoff; the state describes the residue partition once those input residues are genuinely present.

**Nonmonomial example.** Consider (z^2,z^4+z^5) for any odd p on pZ_p. The only nontrivial root in H is -1, and its first breaking term in the second component is z^5, while z^4 is invariant. The exact state is therefore (z^2,z^5), not the two components' separate leading monomials (z^2,z^4). In fact the equivalence holds on all shells by the direct difference -2z^5. With a=ceil(N/5), b=ceil(N/2), the shell sizes are (p-1)p^(N-2t-1) for 1<=t<a, and half that for a<=t<b. Thus the count on pZ_p is
```
1+[p^(N-1) - (1/2)p^(N+1-2a) - (1/2)p^(N+1-2b)]/(p+1).
```
The first symmetry-breaking order 5, rather than order 4 of the second component, controls the fractional correction of order p^(3N/5). More generally (z^m,g(z)) cannot be approximated by only the leading monomial of g if that monomial leaves a nontrivial subgroup of H unbroken and a later coefficient breaks it. The finite-state theorem identifies exactly which coefficients must be retained at every precision.

**Matched controls.** For p=3,5,7, deterministic tame anchor orders m in {2,3,4,6}, anchor valuation 0 or 1, and three nonmonomial polynomial components of three terms each, enumerate all residues in the ball t0=1+maximum coefficient valuation up to precision 9,7,6 respectively. The full expanded monomial vector and the summed vector have exactly the same input partition; checking both maps between their residue classes also checked the image counts against the shell gcd formula. All 280 fixtures, 89,400 input residues and 1,844 distinct output classes matched (44 fixtures had more than one output). Independently checked the displayed nonmonomial example's exact shell-sum formula at p=3,5,7,11 and N=1..60 (240 exact integer comparisons). These controls are for normalized finite-polynomial germs; the restricted analytic transfer is supplied by the contraction proof. Next: incorporate additional principal-unit kernel digits in the ramified anchor case and classify possible cancellation between competing symmetry-breaking terms at shallow precision.


## Ramified singular vector germs: divisor-indexed finite state at every prime (23 December 2026)

**Overlap audit at 001f8b14c4fdb968c5aacd60d4475472b8507aeb.** Checked THEORY.md, both indexes, this README's scalar ramified normal form, regular Smith localization, scalar overlap formula, joint monomial curves and tame vector partition theorem, canonical state/feasibility and divisibility maps, profinite-defect lifting, and ordinary §17.35's unrelated total-token valuation bound. The preceding tame theorem explicitly left the principal-unit kernel unaccounted for. The following strict extension handles it at sufficient depth, including p=2, and compresses the symmetry state across *all* components to a number bounded by the divisor count of an anchor-root order. This is a local restricted-analytic partition theorem. General p-adic subanalytic counting is classical (Denef–van den Dries, https://annals.math.princeton.edu/1988/128-1/p04; Denef–Loeser https://webusers.imj-prg.fr/~francois.loeser/defjams.pdf); neither provides the specific divisor-indexed construction by citation here.

**General normalized setting.** Let p be any prime, m>=1, e=v_p(m), d>=0. Use the anchor p^d z^m and remaining translated components g_i(z)=sum_{k>=m} a_(i,k)z^k with integral restricted series and all a_(i,k) divisible by p^d. Define the finite root group H of m-th roots of unity in Z_p by its order
```
h=gcd(m,p-1) for odd p,
h=1 for p=2 and m odd,
h=2 for p=2 and m even.
```
For each divisor r>1 of h, find the least k>=m for which r does not divide k and at least one g_i has nonzero a_(i,k); among such coefficients at that degree let v be the smallest valuation. If there is no such coefficient, omit r. Record (v,k), deduplicate these pairs, and include the anchor pair (d,m). Denote this finite state by S. Its cardinality is at most the number of positive divisors of h, independent of the number of vector components. Choose t0>=1 with t0>=e and t0 greater than every selected coefficient valuation. A sharper depth may be obtained using the actual coefficients and orders; the stated threshold suffices.

**Exact partition theorem.** On the ball p^t0 Z_p, for every N>=1, equality of the original analytic vector modulo p^N is equivalent to equality of
```
(p^v z^k)_(v,k in S) modulo p^N.
```
This strengthens the preceding tame theorem and removes the tame restriction, without requiring the original functions themselves to be simultaneously monomial.

Proof. If z=p^t u with t>=t0 and u a unit, put n=N-d-mt. As before n<=0 makes the whole vector and state vanish, and for n>0 the anchor determines the unique shell. Two units u,u' in that shell have equal anchor iff their ratio is in the m-th-power kernel modulo p^n. Precisely:

- For odd p, this is equivalent to u' = zeta u mod p^R for some zeta in H, with R=max(1,n-e). The reduction mod p is an m-th root of unity; lift it uniquely to zeta. On the ratio divided by zeta, which is in 1+pZ_p, the valuation of the m-th power minus one is its valuation minus one in the sense v_p(w^m-1)=v_p(w-1)+e. This is the usual elementary lifting-the-exponent identity, also valid for w=1 with infinite valuation.
- For p=2 and m odd, R=n and zeta=1, since odd powers are automorphisms of the finite unit group.
- For p=2 and m even, take R=max(2,n-e), zeta in {1,-1}. Choose zeta making the ratio congruent to one modulo four. On 1+4Z_2 the same lifting identity holds; for n=1 the condition still describes all odd ratios, since the two signs exhaust their reductions modulo four. Either sign may be used at a precision too coarse to distinguish it. Using the indicated R and signs gives exactly the full kernel.

For completeness, for odd p and w=1+p^l u, l>=1 and u unit, raising to a prime-to-p integer preserves v_p(w-1), and raising to p increases it by one by the binomial expansion (all higher terms have larger valuation). The same two statements for p=2 hold at l>=2. Iteration yields the stated identities and the finite-order kernel description. This also proves existence of the modulus conditions from the elementary unit-group structure in the previous monomial theorem.

The additional ramified principal-unit digits are invisible to all nonanchor components on these deep shells. Indeed write u'=zeta u w, where w=1 mod p^R. For odd p, or p=2 with R>=2, the same identity gives v_p(w^k-1)>=R+v_p(k). The p=2 odd-anchor case needs only the elementary bound v_2(w^k-1)>=R. For k=m this makes v_p(a_(i,m))+mt+v_p(w^m-1)>=d+mt+n=N. For k>m, the extra factor (k-m)t>=e gives v_p(a_(i,k))+kt+R>=d+mt+e+R>=N, including the odd-anchor case e=0. Therefore evaluation of every g_i and every state monomial is unchanged when u' is replaced by zeta u modulo p^N. The same is true in the convergent infinite series by closure of p^N Z_p.

Only the finite root rotation remains. A root zeta of order r affects exactly the degrees k not divisible by r. For odd p every nonzero zeta^k-1 is a unit; for p=2 the only nonidentity root is -1, so every such factor instead has valuation one. Denote this common extra valuation by lambda (zero or one respectively). For the selected (v,k) of order r, the least possible valuation of the full vector difference is exactly
```
v+k*t+lambda.
```
To see this, a component with that coefficient has no smaller noninvariant degree; all larger noninvariant degrees have strictly larger valuation because t>v, while every component at the same degree has coefficient valuation >=v. Thus one component attains the minimum and no component can have a smaller difference valuation. If r has no selected pair, the entire rotation is identically invisible. Every other state monomial that is affected by this rotation has exponent at least k, and at exponent k its coefficient valuation is at least v, by the same minimal choice across all *original* components. Therefore the original vector rotation is invisible modulo p^N iff the rotation of the finite state is invisible there. The anchor handles shell discrimination and the zero tail; combining this with the principal-unit invisibility proves exact equality of partitions at all precisions. This proof does not require each component to have the same initial degree, only the anchor's minimal-order hypothesis and coefficient dominance.

**Analytic transfer without a tame assumption.** For an integral analytic vector germ choose an anchor of smallest nonconstant Taylor order m and smallest leading coefficient valuation g at that order. Rescale the original local variable by p^K on a ball with K>=g+2v_p(m)+1 (make K larger if needed for convergence). Then the scalar singular proof gives a factor 1+p^delta W with delta=K-g>2e and a coordinate change z -> zR(z). Repeat its root contraction in the complete restricted power-series algebra, using R=1+p^(delta-e)U; the linear coefficient m/p^e is a unit, and the polynomial remainder is strictly contracting. Thus R is restricted analytic, and zR(z) has a restricted analytic inverse by the identity-plus-strict-contraction argument from the tame section. The other components after this common reparametrization retain order >=m and coefficient divisibility by p^(g+Km), since the original rescaled series have these properties and composition by an integral restricted series fixing zero preserves them. This is exactly the normalized setting. Hence every nonconstant integral analytic one-parameter vector germ admits the finite divisor-indexed monomial residue state on a sufficiently deep local ball, for every prime, including ramified anchor orders. A constant germ is trivially a singleton. For arbitrary presentations of infinite series the absence of a symmetry-breaking term still needs an invariance proof; this theorem is not an algorithm to decide zero for a black-box infinite series.

**Counting algorithm and sharp depth caution.** Apply the previous exact monomial shell formula to the pairs (v,k) in S, using the same input z and summing only t>=t0. All output multiplicities and eventual step-period recurrence roots follow from equality of partitions, with periods formed from the retained exponent orders; deleting the finitely many omitted shallow shells of the monomial model is an eventual multiple of p^N. The state is only local: no sum of overlapping patches without a separate intersection audit. The condition t0>=e is substantive. At p=3 the shallow anchor z^3 has equal values for units 1 and 4 modulo 9, but z^4 distinguishes them, so S consisting of only the cube (h=1) fails on the shallow unit shell. On deep enough shells this additional kernel becomes invisible as proved. Similarly on shallow 2-adic shells z^2 and z^3 have different precisions. This explains why simply extending the tame proof by replacing one root group size would be unsound.

**Exact matched controls.** For p=2,3,5,7, twelve anchor orders from 1 to 14, four coefficient patterns, and three three-term polynomial components, choose t0 as above. At output precision N=d+m*t0+U enumerate z=p^t0 u with u modulo p^U, U<=8,6,4,3 respectively. This is exhaustive at each stated precision because dependence on u is already constant modulo p^U by the coefficient/order hypothesis. Compare both directions of the input partition equivalence with the divisor-indexed state and the exact monomial image count. All 1,008 fixtures (376 ramified), 133,488 enumerated residues and 78,644 image classes agreed. Additional fixtures at p=7 and 13 with anchor orders 6,42,12,156 deliberately distinguished several divisor-refinement stages; all 24 cases and 11,112 residues matched, including a four-coordinate state for h=12. These are finite normalized-polynomial controls; the restricted analytic transfer uses the contraction proof, not numerical extrapolation. Current open dependency: exact overlap counting between neighborhoods of distinct singular centers for vectors; and several free phase parameters. No intrinsic integer-complexity claim follows from these local residue counts.


## Exact overlapping joint monomial phase patches at a common center (23 December 2026)

**Overlap audit at 734b8deb73784201bffa16c5f596ce7cc9a79a68.** Checked THEORY.md, both indexes, this README's scalar union disjoint-shell formula, joint monomial curves, tame and ramified vector states, regular Smith localization and saturated resource interface, canonical state and divisibility maps, and profinite-defect lifting. Earlier scalar overlap counting and individual vector shell counting are prior. The following strict synthesis counts arbitrary finite unions of common-center joint monomial patches without double-counting finite-precision images, by grouping truncated vector valuations and solving coset intersections in finite abelian unit groups. General p-adic counting rationality is established by Denef–van den Dries (https://annals.math.princeton.edu/1988/128-1/p04) and Denef–Loeser (https://webusers.imj-prg.fr/~francois.loeser/defjams.pdf); the explicit finite state here is elementary, distinct from a general rationality theorem or publication-priority claim.

**Model and signature decomposition.** Fix a prime p and precision N. Let a finite family of patches in Z_p^r have common translated center a, with j-th patch parametrized by
```
F_j(z)_i = a_i+c_(j,i) p^d_(j,i) z^m_(j,i),  z in Z_p,
```
where c are units, d>=0, m>=1, and all output coordinates use the same free parameter within a patch. A restriction z in p^K Z_p can be absorbed by replacing each offset d with d+Km. The parameter sets of the distinct patches are independent. Translate the common center to zero. For every shell t>=0 of patch j, form its truncated signature
```
v_i=min(N,d_(j,i)+m_(j,i)t),   n_i=N-v_i.
```
Its nonzero output set is disjoint from every shell with a different signature. All signatures with every v_i=N correspond to the one common zero vector, counted once. In each nonzero signature a given patch contributes at most one shell since any active coordinate determines t uniquely. There are finitely many nonzero shells, at most J*N for J patches (all exponents >=1). Group them by signature. In a group, the active output units obtained by dividing coordinate i by p^v_i inhabit the common finite abelian group
```
G = product_(i:n_i>0) (Z/p^n_i)^units.
```
Each patch contributes exactly one translated subgroup c_j H_j of G, where H_j is the image of the simultaneous unit-power map u -> (u^m_(j,i) mod p^n_i)_i. This follows from the individual monomial shell theorem and preserves all correlations in an active vector. The total union cardinality is therefore
```
1 + sum_(nonzero signatures sigma) | union_(j in sigma) c_j H_j |.
```

**Exact lattice algorithm for arbitrary coset intersections.** Write G in additive cyclic coordinates Z^D/D0 Z^D, where D0 is the diagonal matrix of the cyclic orders. For odd p, in each active coordinate use a compatible primitive root (reduce a generator at max precision) and order (p-1)p^(n_i-1). Then H_j is generated by the column of exponents m_(j,i), and translation is the column of discrete logarithms of its units c_(j,i). For p=2, use sign and base-five coordinates at n_i>=2, orders 2 and 2^max(n_i-2,0), omitting trivial order-one rows. The subgroup is generated by the two columns corresponding to common -1 and 5, with m_(j,i) on the respective sign or principal rows. This covers ramification and all active precisions. Denote the resulting generator matrix B_j, and translation vector b_j. Define the full-rank integral lattice
```
Lambda_j = D0 Z^D + B_j Z^(number of columns).
```
The coset in G is exactly (b_j+Lambda_j)/D0 Z^D. For a finite subset of patches compute its intersection iteratively, starting with one such coset. Given current coset b+Lambda and next b'+Gamma, the affine intersection is nonempty iff b'-b belongs to Lambda+Gamma. Obtain a basis for the sum by column Hermite normal form, or solve the integer linear system b+Lx=b'+Ry using Smith normal form (L,R are lattice basis matrices). Incompatible Smith divisibility gives a finite proof of disjointness. Otherwise an integer solution gives a common representative w. The integer kernel of [L,-R], projected through L on the x variables, generates Lambda intersect Gamma; reduce this to a full-rank basis to continue. It contains D0 Z^D, since every constituent lattice does, and the new affine intersection is w+(Lambda intersect Gamma). At the end the exact size in G is
```
det(D0) / abs(det(basis of intersection lattice))
```
if nonempty, or zero otherwise. This is the index [intersection lattice:D0 Z^D], so unlike a product of marginal cardinalities it is exact. It is also valid when G is trivial (zero-dimensional determinant one). Evaluate the ordinary finite inclusion-exclusion sum of intersection cardinalities in each signature group to obtain the exact union size. This is an effective algorithm using standard integer lattice arithmetic and finite unit logarithms; inclusion-exclusion may be exponential in the number of coincident patches, and discrete logarithms are not claimed computationally cheap. The count does not require a large enumeration of raw input residues. We do not claim this algorithm applies to unequal centers, or to general nonmonomial curves merely because their separate input partitions admit monomial states: a partition equivalence alone does not identify the actual output coordinates between different patches.

**Sharper exact obstruction from two singular curves.** Even nonparallel monomial curves with distinct characteristic orders can have a growing joint overlap solely at truncated precision. For odd p compare two patches
```
A(z)=(z^2,z^3),    B(w)=(w^2,w^5).
```
Put a=ceil(N/3), b=ceil(N/2), and c_p=4 for p congruent to 1 mod 4, c_p=2 for p congruent to 3 mod 4. Their exact intersection count is
```
|A_N intersect B_N|
 = 1+c_p + ((p-1)/2)*sum_(a<=t<b) p^(N-2t-1)
 = 1+c_p + [p^(N+1-2a)-p^(N+1-2b)]/[2(p+1)].
```
Proof. A nonzero first coordinate forces the two input valuations to coincide, t<b. At t=0, w^2=z^2 mod p^N implies w=epsilon z mod p^N for epsilon=+1 or -1. Equality z^3=w^5 then implies z^2=epsilon; these unit roots give precisely two outputs for z^2=1 and another two if -1 is a square, all distinct. Tame simple-root lifting shows the count is constant at all N. At t>0, the second coordinate has different valuations 3t and 5t until both vanish; thus equality is possible only for t>=a. All such shells have identical square-only image in the first coordinate, containing (p-1)p^(N-2t-1)/2 values by the scalar power theorem. For t>=b both patches give zero. The sum follows and is geometric. It grows as Theta(p^(N/3)) up to the fixed unit and zero contributions. This overlap is not explained by simply counting the common actual p-adic points: outside zero, exact equality of these two maps forces unit inputs and the finite unit roots above; the increasing additional finite-precision overlap collapses toward zero. Therefore even a finite actual intersection of two singular curves does not justify treating their residue-image overlap as O(1). The correction is captured by truncated valuation signatures, not by the cardinality of the underlying intersection. Individual image cardinalities remain as in the joint monomial section, so inclusion-exclusion now gives their exact union as well.

**Matched finite controls and scope.** Independently generated 144 three-patch ensembles for p=2,3,5,7 with varied exponent vectors, valuation offsets, unit coefficients and 2 or 3 output coordinates, using precisions up to 6,4,3,3 respectively. Exhaustive direct polynomial image unions were compared with grouped signature cosets generated by compatible unit generators. All 690 nonzero shell states, 663 signature groups and 27 coincident-pair intersection-size/product-subgroup comparisons matched. A further 180 ensembles with common exponents and offsets but different unit translations tested 975 pair overlaps and 325 triple intersections under the same inclusion-exclusion decomposition; all exact counts matched. These tests enumerate the small unit groups independently rather than claiming a benchmark of an optimized Smith/Hermite implementation. Checked the explicit two-curve formula at p=3,5,7,11 and N=1..50 (200 comparisons), with direct image intersection at 15 small prime/precision combinations. The algebraic coset intersection algorithm is supplied by the proof, not by extrapolation. In finite-cost phase applications, first verify each patch's input residue realization at the required precision using the earlier resource saturation results. No intrinsic arithmetic-complexity lower bound follows here. Next: unequal centers and genuine analytic vector overlap, where output coordinates rather than only input partitions must be matched.


## Regular joint phase-patch overlap via analytic contact orders (23 December 2026)

**Overlap audit at 85db51b13d969315253c2a28a8c0a5ad678f82b0.** Checked THEORY.md, both indexes, this README's regular Smith localization, scalar overlap formula, local singular vector state and common-center monomial union theorem, canonical state/feasibility and structural-divisibility maps, and profinite-defect lifting. The prior joint monomial union required a common center and exact monomial output maps, and expressly did not transfer from separate partition normal forms. This new theorem applies to regular analytic graph patches with possibly unequal centers, under a common anchor-coordinate hypothesis; it computes eventual exact intersections by actual output differences rather than local input-partition equivalence. General rationality of p-adic subanalytic image counts is known (Denef–van den Dries https://annals.math.princeton.edu/1988/128-1/p04; Denef–Loeser https://webusers.imj-prg.fr/~francois.loeser/defjams.pdf). Here the explicit contact exponent, count and finite-union construction are derived directly.

**Regular graph model and normalization.** Fix a prime p and a finite collection of local vector patches sharing a distinguished output coordinate. The j-th graph is parametrized by
```
x=a_j+p^d_j y,
other output_i=b_(j,i)+p^d_j g_(j,i)(y),
y in Z_p,
```
where d_j>=0, a_j,b_(j,i) are integral p-adic numbers, and g are integral restricted power series. There is no shared input parameter across different graphs except the common *observed* coordinate x. For an actual regular one-free-phase analytic vector map F near a point, if the same coordinate in each patch has derivative of minimal finite valuation e_j among all coordinates, the displayed form holds after restricting each patch sufficiently deeply. Taylor expand on a ball of depth K_j>e_j (deeper if required for restricted convergence); the anchor coordinate is a_j+p^(K_j+e_j) times a unit-linear series plus a strictly p-small nonlinear series. This series gives a restricted analytic bijection Z_p->Z_p by the same identity-plus-contraction proof as above, after absorbing the linear unit. All other nonconstant Taylor terms are divisible by p^(K_j+e_j) due to minimal derivative valuation and the deeper order of higher terms. Composition by the inverse preserves this divisibility. Thus d_j=K_j+e_j and the graph form follows. If different regular patches require different cheapest anchor coordinates, this common-coordinate theorem is not asserted without an additional argument.

**Intersection theorem.** Consider a nonempty subset J of these graphs. Their first-coordinate balls are either disjoint as a family or have common intersection equal to the smallest ball, say a+p^d Z_p with d=max d_j. For N>d the first case has zero joint intersection modulo p^N. Otherwise restrict every graph to that common anchor ball by writing x=a+p^d u. In j-th coordinates y=y_j0+p^(d-d_j)u, with y_j0 integral. The corresponding other coordinates become
```
beta_(j,i)+p^d G_(j,i)(u)
```
with G integral restricted, by subtracting the evaluation at y_j0 and expanding each nonconstant term of the substituted series. If for some coordinate the beta values are not all congruent modulo p^d, the intersection is empty at every N>d. If they are congruent, take one reference graph j0 and define the finite vector of integral restricted series
```
H_(j,i)(u)= (beta_(j,i)-beta_(j0,i))/p^d
             +G_(j,i)(u)-G_(j0,i)(u)     (j in J except j0).
```
Let n=N-d. A common output residue is then equivalent to an input residue u modulo p^n satisfying every H_(j,i)(u)=0 mod p^n. In fact the anchor residue specifies u mod p^n uniquely, and the other coordinates of every graph are constant on that residue by their integral restricted coefficients. Even if the original graphs have different depths, an anchor match at precision N>d comes from their common actual ball: any chosen lift of that anchor residue lies in all first-coordinate balls. Hence the equivalence counts distinct common output vectors, not merely input-pair solutions.

If all H are identically zero (including a singleton subset), the result is exactly p^n. Otherwise their simultaneous zeros in Z_p are finite, say R. For every alpha in R and every nonidentically-zero H_i let m_(alpha,i)>=1 be its local vanishing order and w_(alpha,i)>=0 its first nonzero Taylor coefficient valuation. For all sufficiently large N the exact intersection size is
```
sum_(alpha in R) p^(n-T_alpha(n)),
T_alpha(n) = max_i ceil((n-w_(alpha,i))/m_(alpha,i)).
```
An empty R gives eventual zero. In this large-precision formula T_alpha is nonnegative and at most n, and each term counts precisely a ball of input residues about its common root.

Proof of the count. A nonzero integral restricted series has at each zero a finite Taylor order: translation by an integral center is an invertible continuous substitution in the restricted-series algebra, so an all-zero translated series would force the original series to be zero. Since its leading nonzero term dominates all higher terms on a sufficiently deep ball, each zero is isolated. Its zero set is closed in compact Z_p, and thus finite; simultaneous zeros are a subset of that finite set. Choose pairwise disjoint clopen balls about the common roots, sufficiently deep so all nonzero difference series at each root have leading-term valuation throughout every noncentral shell, e.g. greater depth than all their leading coefficient valuations. At root alpha, the joint congruence conditions are then precisely v_p(u-alpha)>=T_alpha(n), provided n is sufficiently large to make the threshold at least the fixed ball depth. The residue count is p^(n-T_alpha(n)). On the compact complement of the root balls, at least one H_i(u) is nonzero at each point. A finite cover by neighborhoods on each of which that series stays nonzero modulo some fixed precision gives a global finite precision beyond which no approximate joint zero exists there. This establishes the exact high-precision formula and, when the root balls and leading coefficients are certified, an effective cutoff: enumerate residues outside those balls at increasing precision until none satisfy all congruences, which terminates by the compactness argument. This is not an algorithm to decide all exact roots or identically-zero black-box power series without further input.

**Contact exponents, recurrences and union.** For a common root alpha let m_alpha=min_i m_(alpha,i), and w_alpha=min w_(alpha,i) among series attaining that minimum order. For sufficiently large n, the maximizing threshold in the formula is ceil((n-w_alpha)/m_alpha), because this affine slope is the largest and the intercept comparison within that slope is fixed. Thus each root contributes exactly
```
p^(n-ceil((n-w_alpha)/m_alpha)).
```
Its growth exponent in n is 1-1/m_alpha, with periodic factor of period m_alpha. Simple simultaneous contact (some difference order one) yields eventually constant overlap; higher contact yields fractional growth even though every original graph is regular. For instance over every prime, the graphs (x,x^2,x^3) and (x,x^2+x^5,x^3+x^7) have only the actual common point x=0 in Z_p, but at precision N their exact intersection count is p^(N-ceil(N/5)), since the two difference congruences are x^5 and x^7. Contact order five rather than rank or parameter dimension governs its leading overlap, in contrast to trying to count the actual common points.

For a finite collection satisfying the common-anchor hypothesis, use this construction for every nonempty subset and apply finite inclusion-exclusion. Each subset either shares an identical normalized graph on the common first-coordinate ball (leading full-size p^(N-d) term), has only finitely many contact contributions, or has eventual empty intersection. Hence for large N the union count is a finite signed sum of explicit terms, and for L the least common multiple of every finite contact order its step-L recurrence has roots among p^L, 1 and p^(L-L/m_alpha). Identical graph contributions may cancel in inclusion-exclusion; repeated roots are not needed because each term is a pure exponential along each fixed residue class of N modulo L. When graphs with different anchors do not admit a common normalized coordinate, or when a singular patch is involved, the exact interpolation above does not automatically apply. In finite phase-resource problems each graph patch must still have all its input residues realized at the requested precision; the preceding saturation cutoffs handle that separate condition.

**Exact matched controls.** For p=2,3,5,7, twenty deterministic two-component polynomial difference vectors H_i=p^v_i u^a_i(u-r)^b_i, with two common roots 0,r and v_p(r)=0 or 1, enumerate all residues through bounded precisions satisfying the exterior valuation cutoff. All 335 fixtures, 56,557 input residues and exact two-root contact counts matched. Independently compare intersections of actual unequal-depth anchor graphs: first graph (x,x^2,x^3) on all x, second graph at x=c+p*u with other coordinates x^2+pH_1(u),x^3+pH_2(u); all 335 inherited intersection counts matched exhaustive output enumeration. In addition, a three-graph family with distinct multiples of one two-root polynomial tested finite subset intersections and inclusion-exclusion; 116 complete unions and 1,228 available exact subset comparisons matched. These are finite polynomial replays of the analytic contact argument; the proof covers arbitrary integral restricted analytic series in the displayed graph model. No intrinsic complexity or target-specific numerical claim is made. Next: singular graph-to-curve overlaps when the anchor map has nonunit branching not removable via a single common bijective parameter, and regular neighborhoods lacking a common minimum-derivative coordinate.


## Singular-curve to regular-graph overlap: exact contact-to-anchor reduction (23 December 2026)

**Overlap audit at 14be03a8da7732bc3129efe3dff83d03aa448d20.** Checked THEORY.md, arithmetic-tree index, canonical state/feasibility and structural-divisibility maps, critical precision, profinite-defect lifting, and this README's scalar power normal form, scalar union count, local singular vector partition theorem, common-center monomial union and immediately preceding regular graph intersection theorem. The last theorem leaves singular-to-regular overlap open. The new result is a strict extension to arbitrary ramification of the curve, with an exact reduction to scalar power-image unions on precision-dependent shrinking input balls. In contrast to the singular-vector image count, the finite symmetry-breaking vector state is unnecessary for this particular intersection. Classical subanalytic rationality (Denef–van den Dries, https://annals.math.princeton.edu/1988/128-1/p04) gives broader existence context; the explicit contact-to-anchor reduction and shell formula below are independently derived.

**Graph membership lemma.** Let p be any prime, let B=a+p^d Z_p, and let the regular graph be (x,G_1(x),...,G_s(x)) with
```
G_i(a+p^d y)=b_i+p^d g_i(y),
```
where the g_i are integral restricted series. Let a curve F(z)=(f(z),h_1(z),...,h_s(z)) have integral restricted analytic coordinates on Z_p (or a specified clopen input ball). For N>d, define A={z:f(z) in B} and H_i(z)=h_i(z)-G_i(f(z)) on A. The set A is clopen and is a finite union of residue balls on each of which H_i are restricted analytic in the ball coordinate: use the continuity of f mod p^d and compose the integral restricted series after rescaling. Then the cardinality of the intersection of the curve and graph images modulo p^N is *exactly*
```
# { f(z) mod p^N : z in A, H_i(z)=0 mod p^N for all i }.
```
Indeed an anchor match modulo p^N forces f(z) in B, and the graph's remaining outputs depend only on that anchor residue because G_i are 1-Lipschitz on B. Thus the difference congruences are necessary and sufficient, and projection to the anchor is a bijection on common output residues. This is not a statement about equality of input partitions on the whole singular curve. Inside the contact locus alone, the graph identifies every other coordinate once the anchor is known.

**Exact local law at a common point.** Let alpha in A satisfy every H_i(alpha)=0. In a local integral coordinate u=z-alpha (or the translated coordinate of a rescaled input ball), suppose the anchor is nonconstant with first nonzero translated term c u^m, d_f=v_p(c), m>=1. Suppose at least one H_i is not identically zero near alpha. For its nonzero differences write k_i for the first nonzero Taylor degree, w_i for its coefficient valuation. On a sufficiently deep fixed ball of depth t0, each H_i has exact valuation w_i+k_i v_p(u) away from u=0. Also by the preceding ramified scalar normal form we can use a valuation-preserving local coordinate change u -> u R(u), where R is a restricted analytic unit close to 1 and the change maps every deeper centered ball bijectively onto itself. In that coordinate f=f(alpha)+c u^m; equivalently the scalar image of every ball v_p(u)>=T>=t0 is exactly f(alpha)+c p^(mT) (Z_p)^m. This last assertion follows directly by shrinking the root-contraction domain until all nonlinear coefficients are strictly p-small, then applying the bijection and its inverse after rescaling each deeper ball. The coordinate change is not applied separately to the different vector components.

It follows that the local graph-curve intersection at precision N has exact anchor image
```
f(alpha)+c p^(m T(N)) (Z_p)^m mod p^N,
T(N)=max(t0, max_i ceil((N-w_i)/k_i)).
```
If f is constant near alpha, replace this image by the singleton f(alpha). If instead all H_i vanish identically on a ball, its entire anchor image contributes; that exceptional ball is a fixed scalar image, not a shrinking contact ball. For isolated contact points the formula holds at every N>d in the chosen local ball. Set D=N-d_f-mT(N). For a nonconstant anchor the count is
```
I_alpha(N)=1 + sum_(j>=0, m*j<D) U_(p,m)(D-m*j),
```
where U_(p,m)(n) is the number of m-th powers in the unit group modulo p^n. Explicitly for n>=1, e=v_p(m),
```
odd p: U(n)=((p-1)/gcd(m,p-1))*p^max(0,n-1-e);
p=2:   U(n)=2^([m odd and n>=2]+max(0,n-2-e)).
```
These are the elementary unit-group counts already proved in the joint monomial theorem. The initial 1 is the center and zero tail; the other terms are disjoint by valuation. They count distinct outputs, not witnesses.

**Contact exponent.** Write k=min_i k_i and w=min_i w_i over differences of order k. For all large N, T(N)=ceil((N-w)/k) by comparing affine slopes. If k<m, D eventually becomes negative, hence the intersection is exactly one residue; if k=m, the count is bounded and periodic in N modulo m. If k>m then D grows linearly with slope 1-m/k and
```
I_alpha(N)=Theta(p^((1-m/k)*N)).
```
For clarity, the geometric sum above is bounded above by a constant times p^D and below by its first term, a constant times p^D; both bounds have constants depending on the fixed p,m,d_f,w,k. More precisely the prior scalar union law applied to (Z_p)^m at precision D yields mu*p^D+beta_(D mod m) for sufficiently large D, with rational mu>0 and periodic beta. With L=lcm(k,m), D(N+L)=D(N)+L-mL/k; the residue D mod m is unchanged. For k>m this gives an eventual step-L recurrence with roots 1 and p^(L-mL/k). The regular contact exponent 1-1/k is precisely the special case m=1; the contact order of a singular parameter alone is not the correct exponent. For example, (z^2,z^3) versus (x,0) has overlap growth Theta(p^(N/3)) for every prime, whereas counting its contact-parameter residues would give p^(N-ceil(N/3)) and overcount distinct common vectors.

**Several contact roots, including repeated anchor centers.** Assume on each clopen component of A at least one H_i is nonzero as a restricted series. The roots of those nonzero series are isolated and finite by the preceding regular contact proof, so the simultaneous zero set is finite. Choose disjoint root balls as above; the compact complement has no approximate simultaneous zero at all sufficiently high precisions, by the finite-cover argument used for regular graphs. Thus the global intersection is the scalar union of the finitely many shrinking power patches just displayed (plus possible singleton anchor images). Distinct values f(alpha) have disjoint residue neighborhoods for sufficiently large N, since T(N) tends to infinity. If multiple roots share an anchor value a', it is *not* valid to add their scalar counts. For each of these centers count one central residue. For all valuations v<N take the union of finite unit cosets for the nonconstant patches j satisfying
```
v>=h_j(N)=d_(f,j)+m_j T_j(N),     v=h_j(N) mod m_j.
```
Here the unit coset is c_j/p^d_(f,j) times the m_j-th powers. With M=max_j(2v_p(m_j)+1), the contribution at v is the cardinality of the union projected to unit residues modulo p^min(M,N-v), multiplied by p^max(0,N-v-M). This follows from the exact scalar unit membership test and holds despite the N-dependent depths. Sum over these disjoint v-shells and anchor centers. A constant-anchor root contributes nothing beyond its own center. In particular if the contact set is nonempty, the total intersection has growth Theta(p^(rho*N)), with rho=max(0,max_j(1-m_j/k_j)) over its nonconstant contacts: for an upper bound sum individual counts, for a lower bound use the largest individual count. If there are no common roots the intersection is eventually empty. This global formula assumes isolated contact roots on each component; an identically matching component contributes its whole fixed scalar image by the membership lemma and can be unioned with the shrinking patches using the fixed scalar membership test, but the isolated-root formula alone must not be used to discard that component.

**Matched finite controls.** First use F(z)=(p^d z^m, (p^d z^m)^2+H(z)) with H(z)=p^w z^k+z^(k+1) and graph (x,x^2), on z in p^(w+1)Z_p. At p=2,3,5,7, m in {1,2,3,4,6,8,9}, k in {m,m+1,2m,2m+3}, d in {0,1}, w in {d,d+1}, and N=d+m(w+1)+U for U=1..9,6,4,3 respectively, exhaustive input residues of the form p^(w+1)u with u mod p^U give the full anchor-contact set (all relevant polynomial terms are constant on these residues). Compare to the exact power-shell formula above; all 2,464 fixtures and 368,816 residues agreed (70,552 distinct common-residue counts summed). Second use anchor f(z)=z^m(z-1)^r and difference H(z)=z^k(z-1)^l with m,r,k,l in {1,2,3}, p=2,3,5,7, and N<=12,8,5,4 respectively; retain fixtures where ceil(N/k)>=2v_p(m)+1 and ceil(N/l)>=2v_p(r)+1. For k,l>=1 the contact condition is exactly the union of the two root balls (since consecutive z,z-1 cannot both be divisible by p). Both roots share anchor zero, with coefficients (-1)^r and 1 respectively. Exhaustively enumerate z mod p^N and compare the actual common anchor set size with the union-of-unit-cosets shell formula. All 1,973 fixtures and 1,980,345 input residues matched; in 170 fixtures even the noncentral shell overlap made addition of individual counts incorrect. These are exact finite polynomial controls; the proof uses local analytic root normalization and compactness. No integer-complexity lower bound or unrestricted singular-to-singular overlap follows. The remaining frontier is an exact overlap theorem for two singular curves without a regular graph coordinate, and general multivariate free phases.



## Exact regular-patch intersections without a prescribed common anchor (23 December 2026)

**Overlap audit at 0c61efbc403d8697f953b65ba881ab6870bfccb6.** Checked THEORY.md, arithmetic-trees/index.md, canonical state/feasibility and structural-divisibility maps, critical precision, profinite lifting, this README's Smith linearization, regular common-anchor analytic overlap and singular-to-regular contact reduction. The preceding regular theorem assumed all patches had the same cheapest anchor coordinate. This strict extension removes that condition for finite families of regular one-free-phase patches. Subanalytic rationality is classical (Denef–van den Dries, https://annals.math.princeton.edu/1988/128-1/p04); the following direct rank-one geometric decomposition gives explicit intersection counts rather than only rationality.

After sufficiently deep local rescaling every regular analytic patch has the form
```
F_j(u)=a_j+p^d_j (v_j u+p R_j(u)),    u in Z_p,
```
where d_j>=0, v_j is an integral vector not zero modulo p, R_j an integral restricted vector series fixing zero. Indeed choose the ball depth greater than the minimum derivative valuation, absorb the linear coefficients and translate the base point, as in the preceding regular graph normalization. Define its tangent line over F_p to be the span of v_j mod p. For u!=u', the difference quotient of the normalized patch is v_j modulo p, because an integral restricted power series satisfies R(u)-R(u') divisible by u-u'. Hence
```
min_i v_p(F_j(u)_i-F_j(u')_i)=d_j+v_p(u-u').
```
This formula controls both the injection on visible parameter residues and the joint direction of each leading difference.

**Two exhaustive cases for each subset J.**
1. If all tangent lines agree, there is a coordinate i nonzero on that line and thus minimal-valuation derivative for every patch. After translating constants, its normalized scalar series is unit-linear plus p times an integral restricted series, so is a restricted analytic bijection Z_p->Z_p by the earlier contraction proof. Use i as the common graph coordinate and apply the exact regular common-anchor intersection formula to this subset, including distinct anchor balls or unequal centers and depths.
2. If two patches have different tangent lines, for every N the intersection of their images modulo p^N contains at most one output residue. Proof: take two approximate matching parameter pairs (u,v),(u',v'). Then
```
F_1(u)-F_1(u') = F_2(v)-F_2(v') mod p^N.
```
If the smaller of d_1+v_p(u-u'), d_2+v_p(v-v') is less than N, unequal valuations contradict equality. Equal valuations below N also contradict it by reducing after dividing by that common power of p: the leading vectors are nonzero on distinct F_p lines. Thus both differences vanish modulo p^N and every matching pair yields the same output. Any larger subset containing this pair likewise has at most one common residue. By compactness, it is eventually empty unless there is an actual common point in all its patches: if approximate common residues exist at arbitrarily large precisions, a convergent subsequence of parameter tuples yields an exact common point. If that point exists, the count is one at every precision. An effective vanishing test when there is no true common point is to enumerate successive precisions until the count is zero; computing existence of a common point from black-box analytic data is a separate issue.

Consequently an arbitrary finite family of such regular analytic patches has eventual exact union count by inclusion-exclusion. Apply case 1 to subsets whose tangent lines agree and case 2 to every other subset. Its step-period recurrence has roots among p^L, 1 and p^(L-L/k), where k runs over the finite contact orders actually arising in the regular common-anchor subsets and L is their lcm (take L=1 if none). A finite family of noncritical compact analytic parameter balls can first be divided into finitely many sufficiently small patches of this form, using compactness and the nonvanishing derivative hypothesis. No common original coordinate or tangent-line assumption across that family is needed. Singular parameter points are not covered by this regular theorem. Exact finite-resource phase applications must still verify saturation.

**Matched controls.** For p=2,3,5,7, choose 160 deterministic pairs of primitive three-coordinate vectors (1,z mod p,floor(z/p) mod p) and (z mod p,1,floor(z/p^2) mod p), discarding proportional pairs. Use independent depths from 0..2, integral quadratic perturbations divisible by p, and either the same center or a translated center. Exhaustively enumerate actual output residues for precisions up to 9,6,4,3 respectively. All 2,880 comparisons (433,302 total distinct patch residues summed) had intersection size at most one; every shared-center fixture had size exactly one. This checks the independent-tangent argument; the common-line case reduces exactly to the previous graph theorem rather than a separate numerical hypothesis.


## Singular-curve intersections with an identical ramified anchor: finite rotation contacts (23 December 2026)

**Overlap audit at 0c61efbc403d8697f953b65ba881ab6870bfccb6.** Checked the same current front door, index, state/feasibility, structural-divisibility, critical-precision and profinite lifting sources above. Compared this README's all-prime divisor-indexed finite state, common-center monomial union theorem, regular overlap and singular-regular contact reduction. The monomial union theorem requires actual monomial coordinate maps, while separate local partition states alone cannot give any overlap between actual analytic outputs. The following handles genuine nonmonomial pairs or finite families with a common normalized singular anchor, by comparing their actual rotated analytic differences before using the existing finite state. This is a strict extension under the explicit identical-anchor hypothesis, not general unequal-order or unequal-center singular overlap.

**Model.** Translate a common output center to zero. Fix p, m>=1,d>=0, and two normalized analytic vector germs
```
F(z)=(p^d z^m, f_1(z),...,f_s(z)),
G(w)=(p^d w^m, g_1(w),...,g_s(w)),
```
where each nonanchor series is integral restricted, has all coefficients divisible by p^d, and has no terms below order m. Let H be the group of actual m-th roots of unity in Z_p, with h=gcd(m,p-1) for odd p and h=1 or2 for p=2 according to m odd/even. For each zeta in H and each coordinate i, form the actual restricted analytic difference
```
D_(zeta,i)(z)=f_i(z)-g_i(zeta z).
```
If nonzero, let k_(zeta,i)>=m be first order and w_(zeta,i)>=d its first coefficient valuation. Choose a common local depth t0>=1,v_p(m), greater than all these finite leading valuations and at least the sufficient depth for F's divisor-indexed partition state. For each precision N>=1 define
```
T_zeta(N)=max(t0, max_(i:D nonzero) ceil((N-w_(zeta,i))/k_(zeta,i))),
T(N)=min_(zeta in H) T_zeta(N).
```
An empty inner maximum leaves t0. Then the exact intersection of the two images modulo p^N on their common domain p^t0 Z_p is
```
F(p^T(N) Z_p) mod p^N.
```
In particular this is an identity of actual output residue sets, not only an equality of cardinalities, and requires no inclusion-exclusion over rotations.

**Proof including ramification.** A noncentral anchor residue of F comes from z=p^t u, t>=t0, n=N-d-mt>0. Any matching w has the same valuation t because the anchor fixes its nonzero valuation. Write w=p^t v. By the elementary root-kernel description in the all-prime state theorem, equality of anchors means v=zeta u mod p^R for some zeta in H, with R=max(1,n-e) for odd p (e=v_p(m)), R=n for p=2,m odd and R=max(2,n-e) for p=2,m even. At coarse precision where two signs or rotations cannot be distinguished, this formulation still allows every anchor match. By the principal-unit invisibility calculation in that theorem, for every nonanchor coefficient of degree k=m, LTE gives valuation at least d+mt+n=N for the difference between the evaluations at p^t v and p^t zeta u. For k>m, the extra factor (k-m)t>=e gives d+kt+R>=N; the p=2 odd case uses R=n directly. Therefore the actual value of G(w) modulo p^N equals G(zeta z), not merely its anchor. The congruence F(z)=G(w) is now equivalent to all D_(zeta,i)(z) vanishing modulo p^N. On each deep shell t>=t0 the leading difference coefficient dominates its higher terms strictly, so its valuation is exactly w_(zeta,i)+k_(zeta,i)t, independent of the unit u. Hence a matching w exists iff t>=T_zeta(N) for some zeta, equivalently t>=T(N); for sufficiency the exact w=zeta z works. The center and the entire zero-anchor tail have all coordinates zero modulo p^N by the coefficient/order assumptions. They are included by T(N), since every w>=d,k>=m. This proves the exact set identity for every N, including p=2 and ramified orders.

**Cardinality and asymptotic law.** Apply F's existing finite divisor-indexed monomial partition state S (which includes (d,m)), but sum the exact unit-shell cardinalities only over t>=T(N) with d+mt<N, adding one for the center. No other change to the state is necessary. If some rotation gives all D=0, then T(N)=t0 and there is exact equality of the two full local images. Otherwise for each zeta let k_zeta=min k_(zeta,i), w_zeta the minimum valuation among differences of that order; put k*=max_zeta k_zeta and w*=max w_zeta among rotations attaining k*. For all large N,
```
T(N)=ceil((N-w*)/k*).
```
This follows by comparing the slopes of the finitely many affine functions and then intercepts. If k*=m the overlap is bounded; if k*>m it has growth Theta(p^((1-m/k*)N)). For the latter bound, at a shell t the anchor alone supplies at least a fixed positive constant times p^(N-d-mt) distinct residues, while every coordinate is insensitive to units modulo p^(N-d-mt) by the coefficient/order hypothesis. Sum the resulting geometric series from the first admissible t (or use the first shell as lower bound). Thus the largest contact order among actual root rotations determines the growth exponent. Neither the number of rotations nor separate local rank/partition profiles is a substitute for this compatibility test.

For a finite family sharing the identical normalized anchor and common center, choose F as reference. Each additional patch has its own T_j(N) by the pair theorem; all congruence matches are independent given the reference input z, and membership of a reference output in another patch is independent of its chosen representative. Therefore the exact common output set is F(p^max_j T_j(N) Z_p) mod p^N. Apply this procedure to every nonempty subset for inclusion-exclusion. This extends beyond joint monomial patches without any assumption that nonanchor analytic functions are monomial. The case of different anchor orders or unrelated singular centers needs a further simultaneous parametrization or separate contact argument and is deliberately left open.

**Exact matched controls.** At primes 2,3,5,7, anchor orders 1,2,3,4,6,8,9, offsets d=0,1, and 18 deterministic pairs of nonanchor three-term series p^d sum_(i=0..2) c_i z^(m+i) with c_i in {0,1,2}, lift all actual roots in H by the elementary unit-group method (odd p: unique lifts to roots of order dividing p-1; at 2 use the signs). Use depth greater than all finite leading-difference valuations and >=v_p(m). Determine the T(N) threshold, then independently enumerate both actual output sets of z=p^t0 u at N=d+mt0+U, U up to 7,5,4,3 respectively, and compare their actual set intersection to the image of F restricted to valuation at least T(N). The parameter modulo p^U is exhaustive by the coefficient/order assumption. All 2,394 fixtures, 452,592 enumerated input residues (both patches) and 8,995 summed common-output counts matched. This includes ramified powers and p=2 sign kernels, not just tame rotations. Roots and leading coefficient valuations were computed at precision p^128, more than the required tested output precision; the analytic proof itself uses exact p-adic coefficients. No intrinsic integer-complexity lower bound or numerical exponent result follows from either overlap theorem.




## Unequal-order singular anchors: gcd synchronization and bounded coarse-shell repair (23 December 2026)

**Overlap audit at 2faaed03d3beeb75d2a128fda637715dd0c9459b.** Read THEORY.md, arithmetic-tree index, canonical state/feasibility and structural-divisibility maps, critical precision, profinite lifting, this README's scalar power-image membership, all-prime ramified vector state, common-center monomial union, regular and singular-regular overlap, and identical-anchor rotation contacts. The last theorem requires identical anchor order and scale. The present strict extension covers two normalized analytic curves with differing anchor orders, offsets and unit factors at a common output center. It supplies exact failure certificates, synchronized states and a fixed-state shell algorithm. General p-adic subanalytic counting is classical (Denef–van den Dries, https://annals.math.princeton.edu/1988/128-1/p04); the explicit gcd synchronization and finite-precision repair below are independently proved.

**Setting.** Translate the common vector center to zero. Let
```
F(z)=(c_1 p^d_1 z^m, f_1(z),...,f_s(z)),
G(w)=(c_2 p^d_2 w^l, g_1(w),...,g_s(w)),
```
with positive integral m,l, integral d_1,d_2>=0, units c_1,c_2, and every nonanchor function integral restricted with order at least m or l respectively and coefficients divisible by p^d_1 or p^d_2. Initially restrict inputs to deep balls with depths at least max(v_p(m),v_p(l),1). For a nonzero common anchor residue at precision N the anchor valuation V<N must satisfy
```
V=d_1+m t=d_2+l s,       t=v_p(z), s=v_p(w).
```
Set g=gcd(m,l), a=m/g, b=l/g, L=lcm(m,l)=m b=l a, e=v_p(g), H=2e+1. If g does not divide d_2-d_1 then there is no such shared shell at any precision; the intersection is the single central residue. Otherwise all shared shell pairs meeting the input depth restrictions have the form
```
t=t_0+b j,   s=s_0+a j,   V=V_0+L j,   j>=0,
```
where (t_0,s_0) is the smallest allowed solution in this progression and V_0=d_1+m t_0=d_2+l s_0. This is a one-dimensional integer Diophantine calculation. Unmatched shells cannot contribute noncentral output overlap (their anchor valuations differ); zero-anchor tails in both images represent only the center. Write n=N-V>0 for the remaining precision on each shared shell.

**Finite precision repair and an exact compatibility interface.** If n>=H, the actual anchor congruence for unit inputs u,v is
```
c_1 u^m = c_2 v^l mod p^n.
```
It implies c_2/c_1 is a g-th power unit. Indeed u^m/v^l=(u^a/v^b)^g, and the remaining error belongs to 1+p^n Z_p, all of whose units admit g-th roots because n>=2v_p(g)+1 (the earlier scalar root contraction). Conversely unit compatibility means there is at least one exact anchor solution, computed by a g-th root gamma of c_2/c_1 and Bezout integers A m+B l=g: take u_0=gamma^A,v_0=gamma^(-B). It can be tested by the finite unit-membership rule modulo p^H; a missing class is a certificate of no overlap on any shell with n>=H.

More strongly *every* approximate anchor pair at n>=H can be repaired to an exact anchor pair with unchanged vector residues modulo p^N. Choose the side whose anchor order has valuation e, which exists since e=min(v_p(m),v_p(l)). The residual unit quotient belongs to 1+p^n Z_p and has a root of this chosen order in 1+p^(n-e) Z_p by the same contraction (invert the quotient if needed). Multiply that input unit by the root. For the chosen side's nonanchor terms at its anchor order, the change is invisible modulo p^N by the lifting-the-exponent identity (at p=2 with even order use n-e>=2; for odd order a unit-linear product identity suffices). For higher degrees, the extra depth of at least e from one additional order gives valuation at least V+n=N even if their powers have no extra valuation. All coefficients are divisible by the declared p^d and the infinite sum preserves congruence. This is the principal-unit invisibility calculation of the previous all-prime state, applied now as a correction of one anchor rather than a self-partition. No separate repair of other coordinates is necessary, and no approximation of an arbitrary pair by a true contact point is asserted: we repair the anchor exactly, then still require the remaining difference congruences.

For n<H we do not assert unit compatibility or exact repair. Instead enumerate all original unit pairs separately as sets of output residues, with each parameter taken modulo p^n, and intersect the two sets. Their values are constant on such unit residues since the original nonanchor orders and coefficient valuations are dominated by the anchor scale V. This costs at most two p^H-size enumerations per coarse shell, and there are at most H such shells at any N, independent of N. This bounded correction is essential. For example at p=2, m=l=2, c_1=1,c_2=3, the unit ratio is not a square but both anchors are identical modulo 2 on their first visible shell. An exact-unit-only intersection rule would miss it.

**Simultaneous parametrization on high-precision shells.** Assume unit compatibility and fix u_0,v_0 as above. Every exact anchor unit pair can be expressed as
```
u=u_0*zeta^alpha*r^b,  v=v_0*zeta^(-beta)*r^a,
zeta^g=1 in Z_p^units, r in Z_p^units, alpha a+beta b=1.
```
Proof: divide by u_0,v_0; the remaining pair satisfies (u'^a/v'^b)^g=1. Set this quotient to zeta. Divide u' by zeta^alpha and multiply v' by zeta^beta to obtain U^a=W^b. Then r=U^beta W^alpha gives r^b=U and r^a=W. Conversely direct substitution verifies the equality and quotient. This uses integral Bezout exponents on units only and includes every actual torsion branch, including p=2 signs.

Absorb the shell depth j into q=p^j r. For each finite zeta define actual analytic pullback patches
```
F_zeta(q)=F(p^t_0 u_0 zeta^alpha q^b),
G_zeta(q)=G(p^s_0 v_0 zeta^(-beta) q^a).
```
Both have precisely the same anchor c_1 u_0^m p^V_0 q^L, independent of zeta, because zeta^g=1. Their remaining orders are at least L and coefficient valuations at least V_0. A common unit scaling in the first coordinate normalizes this shared anchor to p^V_0 q^L. On every high-precision shell, the exact set of original common output residues is therefore the union over zeta of
```
{F_zeta(q) mod p^N : v_p(q)=j, F_zeta(q)=G_zeta(q) mod p^N}.
```
Necessity follows by repairing any approximate anchor match without changing outputs, then using the exact unit parametrization; sufficiency follows from evaluating original inputs. Crucially the two parameter orders a,b are synchronized, not selected independently. A single original image partition does not describe the image overlap.

**Fixed-state contact algorithm.** For each zeta compare the actual nonanchor differences F_zeta-G_zeta. Every nonzero difference has first order K>=L and coefficient valuation W>=V_0. Choose a fixed J sufficiently deep that all these leading terms and the following finite states dominate for j>=J (e.g. greater than their leading valuations suffices); this restricts attention to the aligned deeper input balls t>=t_0+b J, s>=s_0+a J. The set reduction above remains valid even at earlier shells, but the following fixed-state threshold need not hold there. On a high-precision deep shell, zeta is active iff
```
j>=T_zeta(N)=max(J,max_(nonzero differences) ceil((N-W)/K)).
```
Thus each active zeta contributes its entire F_zeta image on that shell, not merely a subset of unit parameters. Compute the finite divisor-indexed monomial partition states for all F_zeta, and the finite rotation-contact thresholds for every ordered pair of F_zeta with the identical shared anchor (the preceding theorem). Enlarge J to meet their finite depth conditions. At a given j with V<N, all active pairs can be compared by their thresholds: the intersection of any nonempty subset of active images is the entire reference F_zeta shell image if j meets all its pair thresholds, and empty otherwise. This follows by restricting the identical-anchor theorem to that one shell, using the unique nonzero anchor valuation; the other inputs in pairwise matches can be chosen independently for a fixed reference output. Count the reference state shell by the exact monomial unit formula. Therefore the following finite algorithm gives the exact deeper-ball intersection cardinality at arbitrary precision:
```
count = 1  # central residue
for j>=J with V_0+L*j<N:
  n=N-V_0-L*j
  if n<H: count += exact original unit-shell set intersection at precision n
  elif unit ratio incompatible: continue
  else:
    active = {zeta : j>=T_zeta(N)}
    for nonempty subset S of active:
      choose reference zeta0 in S
      if j meets all pair-contact thresholds from reference to S:
        count += (-1)^(|S|+1) * exact F_zeta0 state shell count
return count
```
Different j shells cannot overlap as their nonzero anchor valuations differ. In the low-n branch use the original coefficients evaluated after rescaling by p^V; the set test is finite integer arithmetic. There are O(N/L+1) shells and a fixed finite torsion/subset/state table independent of N. This is a mathematical counting bound for supplied exact analytic leading-order data, not a claim of a uniform bit-complexity polynomial in the description of arbitrary black-box series. Computing exact zero identities and sufficient depths must still be certified; for polynomial pullbacks this is explicit.

**Contact exponent.** If unit compatibility fails, the overlap is bounded by the coarse-shell finite-state limit plus the center. If compatibility holds and some zeta makes every difference zero, the corresponding F_zeta deep patch supplies a positive-constant fraction of p^N residues and the entire overlap is Theta(p^N). Otherwise let K*=max_zeta min_(i:D nonzero) K_(zeta,i). The earliest active deep high shell has j=N/K*+O(1); if K*>L then it lies before the coarse-shell boundary for every sufficiently large N. Its anchor alone supplies a positive constant times p^(N-V_0-Lj) distinct residues. All other active shells have at most a constant multiple of that cardinality (unit inputs modulo p^(N-V) suffice), summing geometrically, with finitely many torsion branches. Therefore the overlap grows as Theta(p^((1-L/K*)N)). If K*=L, every active shell is within a bounded distance of the last nonzero anchor shell, so the overlap is bounded. This is the unequal-order counterpart of the previous identical-anchor exponent, using lcm of anchor orders, not their minimum. General unrelated output centers, absent common normalizable anchor coordinate, and several free phase variables still require further arguments.

**Exact finite replay.** At p=2,3,5,7, anchor pairs (m,l) in {(2,3),(2,4),(3,6),(4,6),(6,9),(2,6),(3,4),(4,8)}, choose six deterministic cases of offsets making a common base valuation, depths at least one plus maximum ramification index, unit coefficients with a known compatible pair u_0,v_0 or a deliberately incompatible class found modulo p^H, and nonanchor three-term polynomial series with coefficients 0,1,2 at the first three orders. At N=V_0+U with U<=8,6,4,3 respectively, exhaustively enumerate both actual images using parameters mod p^U, then independently use the shell decomposition: at n<H direct low-precision unit sets; at n>=H the torsion-parametrized exact anchor pairs and actual vector comparisons (no leading-order threshold assumption in this finite replay). All 1,008 full set intersections matched, using 266,976 enumerated original parameter residues, 972 high shells and 108 coarse shells; 20 incompatible-unit fixture families were included. Summed common-residue counts were 1,114. The fixed-state acceleration for deeper balls follows from the analytic leading-term and identical-anchor theorems, not a numerical extrapolation. No literal-one complexity or numerical target conclusion follows.




## Arbitrary-coordinate common-center families: simultaneous anchor synchronization and finite contact state (24 December 2026)

**Overlap audit at fb51a12f1e94a8f76108a52c3ac06a6655b6d28a.** Checked THEORY.md, both topical indexes, canonical structural-divisibility-and-reconstruction and general-tree-state-and-feasibility maps, profinite-defect lifting XXI, critical precision and uniform stabilization, and this README's scalar singular normal form, ramified vector state, regular arbitrary-anchor overlap, identical-anchor contacts and unequal-order two-curve synchronization. The previous theorem assumes two curves already have the same normalizable anchor coordinate. The result below removes this assumption locally for any finite family at a shared output center and extends exact simultaneous anchor repair, shell counting and contact exponents to an arbitrary finite number of one-phase curves. This is a strict synthesis, not a general multi-free-phase theorem. Analytic p-adic cell decomposition and integrals are classical (Cluckers, https://arxiv.org/abs/math/0206161); the explicit simultaneous anchor and bounded-shell construction below is an elementary independent proof, not a literature-priority claim.

**Intrinsic leading directions and normalization.** Let F_i be finitely many nonconstant integral restricted analytic maps from a one-dimensional p-adic ball into Z_p^D, with a specified point a_i in each input and F_i(a_i)=c common to all. Expand around those points (ordinary polynomial or Laurent phase maps at unit arguments are included). After any initial shrinking necessary for integral Taylor coefficients, write
```
F_i(a_i+h)-c = p^g_i v_i h^m_i + sum_(r>m_i) C_(i,r) h^r,
m_i>=1, g_i>=0, v_i integral primitive vector.
```
Take depth k_i>=g_i+2v_p(m_i)+1 and translate/rescale h=p^k_i z. Put d_i=g_i+k_i m_i. The first term is p^d_i v_i z^m_i, every higher coefficient is divisible by p^(d_i+1), and all coordinates have order at least m_i. For each nonzero z with t=v_p(z), the vector valuation (minimum coordinate valuation) of the output is exactly d_i+m_i t. Its first nonzero digit is the nonzero unit power (z/p^t)^m_i times v_i mod p. Thus the projective line [v_i mod p] is an intrinsic first-digit direction, not a property of a preselected output coordinate.

If two directions differ modulo p, the entire family intersection consists of the central residue at **every** precision on these deep input neighborhoods: a noncentral common residue would have the same vector valuation and the same nonzero first-digit vector and hence the same projective direction. Otherwise all leading lines agree. Choose a coordinate where their common projective direction is nonzero. Its leading coefficient is p^d_i c_i with c_i a unit for every i. Permute it to the first coordinate (a unimodular transformation, preserving vector congruences). There is therefore no exceptional local family lacking a shared normalized anchor *and* having potentially noncentral intersection.

In the chosen coordinate apply the scalar singular normal form to the scaled inputs. The root correction and inverse can be taken restricted analytic with integral coefficients, not just residue-preserving continuous maps: perform the contraction used there in the complete Tate algebra Z_p<z> with the Gauss norm. Higher coefficients are divisible by p^(k_i-g_i), the linear coefficient in the root equation is a unit, and every nonlinear correction is divisible by p; hence the fixed point is an integral restricted series. The transformation psi(z)=z+p^(k_i-g_i-v_p(m_i))z u(z) has a restricted analytic inverse by the same contracting iteration in the variable z, since integral restricted series are 1-Lipschitz for Gauss-norm substitution on the unit ball. It fixes zero, preserves valuation and every residue partition, and its derivative at zero is one (the root correction evaluated at zero is one by uniqueness). Substitution into the other coordinates preserves their order >=m_i and coefficient divisibility by p^d_i. Consequently the original deep patches have exactly the same vector image sets, after common translation/permutation, as
```
P_i(z)=(c_i p^d_i z^m_i, f_(i,2)(z),...,f_(i,D)(z)).
```
All nonanchor functions have order >=m_i and coefficients divisible by p^d_i. Deepen the inputs further so their parameter depths are at least e_i=v_p(m_i). No approximation of image sets has been introduced.

A sharper coordinate-free separation test is available even when the leading directions agree mod p. If two primitive leading vectors are not proportional over Q_p, let h be the minimum valuation of their nonzero two-by-two minors. Further shrink the original inputs so all terms beyond their leading term, at every parameter valuation, vanish modulo p^(h+1) after dividing by the vector valuation. A common noncentral residue of vector valuation V at precision N must then satisfy N-V<=h: otherwise the normalized leading vectors would be unit multiples modulo p^(h+1), contradicting a minor of valuation h. Each such shell has at most p^(N-V) outputs (unit parameters modulo p^(N-V) suffice), so the total intersection has at most 1+sum_(n=1)^h p^n outputs uniformly in N. The case h=0 recovers first-digit separation. Distinct specified centers can also be separated by shrinking both families to balls deeper than the vector valuation of their difference; this does not solve intersections of arbitrary large unrelated patches.

**Common anchor shells for an arbitrary finite family.** For the normalized P_i above, a noncentral common residue at precision N requires the common integer anchor valuation
```
V=d_i+m_i t_i<N for every i, with t_i>=the declared input depth.
```
Let L=lcm_i m_i. The generalized CRT says the congruences V=d_i mod m_i are compatible iff d_i=d_j mod gcd(m_i,m_j) for every pair. This follows by successive two-modulus CRT, or by taking each prime's most restrictive component. If incompatible, only the central residue remains. Otherwise choose the smallest compatible V_0 satisfying all depth lower bounds and write t_i0=(V_0-d_i)/m_i. All simultaneous shells are
```
V=V_0+L j; t_i=t_i0+(L/m_i) j, j>=0.
```
Put H=max_i (2e_i+1), n=N-V. At n>=H the common anchor unit residue exists iff the exact unit cosets c_i (Z_p^units)^(m_i) have a common point. Their membership depends only on residues modulo p^H, by the root-contraction lemma. Thus take their finite intersection there. If it is nonempty, choose an exact common unit C and units u_i0 with c_i u_i0^m_i=C. Moreover every approximate common anchor tuple at residual precision n can be repaired to an exact one **simultaneously**, with no change to any vector output mod p^N. Choose any lift C' of the common unit residue. For side i, C'/(c_i u_i^m_i) belongs to 1+p^n Z_p, whose m_i-th root belongs to 1+p^(n-e_i) Z_p. Multiply u_i by that root. The change in each order-m_i term is invisible at precision n, by its multiplicative root relation; for terms of order greater than m_i the additional parameter depth t_i>=e_i supplies the missing valuation. Therefore all vector residues are unchanged. If n<H, test the original unit-shell image sets directly with units mod p^n: there are fewer than H such shells, each using at most p^H parameters per input patch. As before, exact-coset incompatibility alone does not exclude coarse overlaps.

**A single shared phase plus torsion (no higher-dimensional family fiber).** Given exact common units, set U_i=u_i/u_i0. Then U_i^m_i=Q is independent of i. Write b_i=L/m_i. Since gcd_i b_i=1, choose integers alpha_i such that sum_i alpha_i b_i=1. Put r=product_i U_i^alpha_i; raising to L gives r^L=Q. Therefore
```
u_i=u_i0*zeta_i*r^b_i,    zeta_i^m_i=1,
r a unit, independently chosen finite actual torsion elements zeta_i.
```
Conversely every such tuple is an exact solution, with common anchor unit C*r^L. This proves the parametrization without any assumption that each unit group is cyclic. It also proves the intersection of the m_i-th power subgroups equals the L-th powers, directly by the Bezout identity. Duplication between torsion tuples is allowed and accounted for below.

Absorb j into q=p^j r and define, for each finite torsion choice,
```
R_(i,zeta_i)(q)=P_i(p^t_i0 u_i0 zeta_i q^b_i).
```
All have identical anchor C p^V_0 q^L, all other functions have order at least L and coefficients divisible by p^V_0. Thus multiplication of the anchor coordinate by C^(-1) places every patch into the previous identical-ramified-anchor theorem. At a high-precision shell, after the exact tuple repair, the common original image is exactly the union over torsion tuples of R_(1,zeta_1)(q) subject to each R_(i,zeta_i)(q)=R_(1,zeta_1)(q) mod p^N and v_p(q)=j. Both directions follow from the repair and exact parametrization; no independent choice of per-prime or per-curve phases is substituted for q.

**Exact state and counting algorithm.** For each tuple Z collect first orders K and coefficient valuations W of every nonzero coordinate difference R_(i,zeta_i)-R_(1,zeta_1). Choose a finite depth J so that all these differences have their leading valuation W+Kj at j>=J. Also meet the depth conditions of the earlier all-prime ramified vector state and identical-anchor rotation-contact theorem for all possible reference branches R_(1,zeta_1). This is explicit when the local leading-order and exact zero-identity data are supplied (for general restricted series their determination is a separate issue). A high-precision shell has active tuple Z iff
```
j>=T_Z(N)=max(J,max_(nonzero differences) ceil((N-W)/K)).
```
An active tuple contributes the entire reference shell, not merely part of it. Deduplicate active reference branches by index, and apply the identical-anchor theorem to reference-image intersections. For any subset of such branches choose a reference and check its pair contact thresholds against every other branch; passing means the whole reference shell is present in their intersection, failing means empty. The pairwise matches may be selected independently for a fixed reference output. The monomial-state exact count of the reference shell and inclusion-exclusion give the distinct common-residue count. Add one central residue and the low-n original shell intersections. Nonzero shells are disjoint by the anchor's valuation. The algorithm has O(N/L+1) shell steps and a fixed finite torsion/state table independent of N (but not uniform in input orders, prime, or family size). This counts the family intersection on aligned sufficiently deep balls t_i>=t_i0+b_i J, including all coarse precision truncations of those balls. At earlier allowed shells the exact tuple reduction is still valid without the constant-leading-term threshold shortcut.

**Growth rate.** If no compatible high-precision anchor exists, the count stays bounded (and has only the central residue if the valuation CRT fails). If an active torsion tuple makes all differences identically zero, the intersection has Theta(p^N) residues, by the anchor alone on a fixed sufficiently deep shell. Otherwise let K*=max_Z min_(nonzero differences) K, so K*>=L. Earliest high-precision active shell is j=N/K*+O(1); if K*>L this precedes the coarse boundary for all sufficiently large N. One shell supplies Omega(p^(N-V_0-Lj)) via the scalar power-anchor count, while the finite branch union and geometric sum over later shells give the matching O bound. Thus the growth is Theta(p^((1-L/K*)N)). If K*=L, only boundedly many near-tail shells contribute with bounded unit precision, so the count stays bounded. This includes regular orders and ramified orders in the same theorem. A generic choice of shared direction is not needed, and the leading direction separation test avoids expensive anchor computations where possible.

**Exact controls.** Independently tested families of three and four normalized patches at p=2,3,5, orders (2,3,4), (2,4,6), (1,2,3), (2,2,2), (3,6,9), and (2,3,4,6), with five patterns of leading units, offsets/depths and two higher coordinate polynomials. Choose t_i0>=1+e_i, d_i=V_0-m_i t_i0, V_0=max_i m_i t_i0; evaluate the scaled original images mod p^U for U<=8,5,3 respectively. Compare full intersections to the shell construction: n<H directly intersect shell sets; n>=H intersect the anchor unit cosets mod p^n, select unit representatives, traverse actual torsion and common unit parameter, and compare full vector residues (without any analytic threshold shortcut). Unit representatives mod p^n may be repaired invisibly by the proved high-precision lemma, so this finite replay uses no unverified exact root selection. All 480 full-set comparisons matched, with 97,660 original parameter evaluations, 385 high shells (98 incompatible) and 190 coarse shells, and total 525 common residues. This replay includes both nontrivial intersections and singleton intersections; it tests the simultaneous synchronization, not general arbitrary analytic series identity detection. The normalization, leading-line test and threshold exponent follow by proof. Application to a weighted arithmetic-tree phase fiber requires the previously specified one-free-phase integral Laurent/analytic interface and sufficiently deep local balls. No arithmetic-tree resource cost or ordinary integer-complexity lower bound is inferred merely from image counting.




## Closed shell summation and explicit simple-root recurrences for analytic common-center overlaps (24 December 2026)

**Overlap audit at db40f8cc09f048c5151923c2986611eec330b3d4.** Reviewed THEORY.md, both topical indexes, canonical structural-divisibility-and-reconstruction and general-tree-state-and-feasibility maps, profinite-defect lifting XXI and critical-precision-and-uniform-stabilization. In this README the overlapping *scalar* phase images have a rational leading measure and bounded periodic correction, joint monomial curves have an explicit step-period recurrence with fractional exponential corrections, and the latest arbitrary-coordinate common-center families theorem supplies an exact shell intersection procedure and leading growth exponent. The new result combines the actual contact thresholds with divisor-indexed partition states to sum the entire high-precision range without scanning O(N) shells, determine a finite list of all possible recurrence roots, and compute the eventual exact coefficient on each precision residue class. No assumption that partition equivalence between separate images implies actual overlap is made. General rationality of subanalytic Poincare series is classical (Denef–van den Dries, https://annals.math.princeton.edu/1988/128-1/p04; Cluckers, https://arxiv.org/abs/math/0206161); in particular the intersection of the *finite-precision projections* need not be the projection of the actual intersection, so we work directly with the finite-precision overlap. The explicit elementary simple-root spectrum below is a strict synthesis in the one-phase local setting, not a general rationality or literature-priority claim.

**Input.** Use the preceding family theorem, with compatible valuation CRT and actual unit cosets unless otherwise stated. Write V=V_0+L j for the simultaneous shell, j>=J for the sufficiently deep aligned input balls, H=max_i(2v_p(m_i)+1) for the coarse residual cutoff. For every finite exact torsion tuple Z retain its actual contact threshold T_Z(N) and reference branch R_(1,zeta_1) with divisor-indexed monomial state S_Z. For every pair of reference branches retain the actual identical-anchor contact threshold U_(Z,Z')(N) (the minimum over true rotations of their maximum required contact depths). Repeated references or tuples can be kept: inclusion-exclusion remains valid with duplicates. Their normalized common anchor is p^V_0 q^L after the shared unit scaling. Every state includes (V_0,L); its other pairs (v,k) satisfy v>=V_0, k>=L. Increase the finite depth J if necessary to meet J>=v_p(L), as well as the preceding theorem's state and contact-leading hypotheses. This is a theorem about the resulting deeper local balls, not permission to omit earlier shells of the original neighborhoods.

**High-precision contribution as a finite signed list of interval sums.** For a nonempty subset A of torsion tuples, choose a reference Z0 in A. Define
```
l_A(N)=max(J, max_(Z in A) T_Z(N), max_(Z in A) U_(Z0,Z)(N)),
u(N)=floor((N-V_0-H)/L).
```
For Z=Z0 use U=J. At a given high-precision shell, every tuple in A is active iff its T threshold holds; the intersection of their reference images is the *entire* Z0 reference shell iff all its U thresholds also hold, and is empty otherwise. This is exactly the previous identical-anchor theorem for actual branch images, not a consequence of counting or comparing their states. Let W_S(N,j) be the monomial-state shell cardinality. Then
```
I(N)=1+C_coarse(N)
     + sum_(nonempty A) (-1)^(|A|+1)
           sum_(j=l_A(N))^u(N) W_(S_Z0)(N,j),
```
with an empty interval counted as zero. If unit cosets are incompatible, omit the entire high-precision sum. If valuation CRT is incompatible, I(N)=1 at all N. The leading-direction test in the previous theorem can also terminate before computing any shells. This identity follows from inclusion-exclusion applied to all tuple images at each shell, then interchanging two finite sums. Repeated image sets are handled by inclusion-exclusion, so no torsion canonicalization is necessary.

**Closed sum for each interval.** Write e=v_p(L), s=1 for odd p and s=2 for p=2. For every retained state pair (v,k), the affine offset controlling the principal-unit exponent satisfies
```
v+v_p(k)+s+k*j >= V_0+e+s+L*j     (j>=J).
```
If k=L this follows from v>=V_0; if k>L then (k-L)j>=e, enough because v_p(k)>=0. Hence the anchor alone attains the minimum offset. On every nonzero anchor shell the exact monomial count reduces to
```
W_S(N,j) = B_S(N,j)*p^max(0,N-V_0-e-s-L*j).
```
For odd p, B is the least common multiple of (p-1)/gcd(p-1,k) for active (v,k) with v+k*j<N. For p=2, B=2 precisely if some odd order k is active with v+k*j<=N-2; otherwise B=1. This is the full earlier monomial count, simplified by the dominated anchor, not an approximation. It gives a finite list of cut positions
```
ceil((N-v)/k),                          all state pairs
ceil((N-v-1)/k),                        odd k if p=2
ceil((N-V_0-e-s)/L),                    exponent cutoff.
```
Inside each integer half-open piece [a,b) between sorted cut positions (including the requested l and u+1), B is constant and the max exponent is either positive or identically zero. If positive put D=N-V_0-e-s. The exact piece sum is
```
B * p^(D-L*(b-1)) * (p^(L*(b-a))-1)/(p^L-1),
```
and in the zero region it is B*(b-a). Every displayed quotient is an integer geometric sum. All exponents are nonnegative on positive pieces; zero-length pieces are omitted. This yields the following direct computation at **every** precision on the declared deep domain:
```
result=1+coarse_original_unit_set_count(N)
if valuation_CRT and high_unit_compatibility:
    for nonempty subset A of torsion tuples:
        l=max(J, all tuple thresholds, all reference contact thresholds)
        u=floor((N-V0-H)/L)
        if l<=u:
            sort state cut positions inside [l,u+1], including endpoints
            result += sign(A)*sum(closed_piece_sum for each piece)
return result
```
The coarse step uses fewer than H shells, with at most p^H parameters per input patch per shell. The high-precision step has a fixed number of threshold evaluations, integer comparisons and geometric-sum operations for supplied finite contact/state data, independent of N. Binary exponentiation evaluates the powers using O(log N) multiplications, but the integers may of course have O(N) digits/bits; this is not a constant bit-complexity claim. The fixed subset table may be large as a function of the input family, root orders and prime.

**Coarse contribution eventually exactly periodic.** A coarse nonzero shell has residual n=N-V in 1..H-1, and V=V_0+L j. At that fixed n, as N grows along its possible precision classes, j grows and every input depth t_i=t_i0+(L/m_i)j grows. Divide each scaled vector by p^V. All terms beyond its leading order m_i then vanish modulo p^n once t_i>=H (this simple sufficient cutoff uses coefficient dominance); the reduced image is exactly the unit powers of the primitive leading vector of the normalized P_i. Let c_n be the cardinality of the intersection of these leading-vector unit sets modulo p^n. These are finite exact data, even when the exact anchor cosets are incompatible. For all N sufficiently large,
```
C_coarse(N)=sum_(1<=n<H, N-V_0=n mod L) c_n .
```
The condition j>=J is automatic eventually in this finite list. Thus the coarse term is periodic modulo L rather than an uncontrolled bounded error. A sufficient coarse cutoff is N>=V_0+L*max(J,max_i ceil((H-t_i0)/(L/m_i)))+H. For H=1 the sum is empty.

**Explicit eventual simple-root recurrence.** Let Dset contain L and every retained state order k, and every *finite* first contact order K in the actual tuple differences and reference-branch rotated differences. Each is >=L. Constant/identically zero contact thresholds contribute no additional orders. Define
```
P=lcm(Dset),
Roots={1,p^P} union {p^(P-P*L/K): K in Dset},
```
with duplicates removed. Let E_P denote the step-P forward shift in precision N. Then the exact overlap count satisfies
```
prod_(rho in Roots) (E_P-rho) I(N)=0
```
for every sufficiently large N, with a computable cutoff given certified leading-order data and depths. In particular all listed roots are simple; no polynomial-in-N factors are needed, even when multiple orders or branches collide. The set is a safe explicit superset of the actual recurrence roots; cancellation can remove roots.

Proof. Fix N=r+P h, with r a residue class modulo P. Each primitive ceiling (N-W)/K used in the contact or state thresholds is an affine integer function of h with slope P/K and an integer intercept. Every threshold used by the algorithm is a finite max/min of these and constants. On each precision class these affine comparisons eventually stabilize (unequal slopes cross at most once; equal slopes compare fixed intercepts). Consequently each endpoint of every nonempty sorted interval piece is eventually an affine function of h with slope either zero or P/K. Empty pieces and their signs also stabilize. The closed positive-exponent piece sum is a rational multiple of a difference of two powers with exponent N-L times an endpoint, up to fixed offsets. The two bases along h therefore belong to {p^P} union {p^(P-P*L/K)}. On a zero-exponent piece, the condition N-V_0-e-s-L*j<=0 together with V_0+L*j<N puts j within a uniformly bounded distance of the last visible anchor shell. Its two eventual affine endpoints must have the same slope if the piece is nonempty; hence its length, and its contribution, is eventually constant on each precision class. The central and coarse terms are likewise constant on that class. Summing the finite signed list proves that I(r+P h) is a rational linear combination of the listed integer bases raised to h for sufficiently large h. Evaluate the finite set of affine comparisons at their last possible crossing, taking the maximum over residues and the coarse cutoff, to obtain an effective common bound. This proves the recurrence. Incompatibility of the high unit cosets simply deletes the high contributions, leaving a periodic sequence; the CRT-incompatible or leading-line-separated case is constant.

Equivalently, the ordinary generating series sum_(N>=1) I(N) X^N is rational with a denominator dividing
```
prod_(rho in Roots) (1-rho X^P).
```
After the cutoff, for each precision class one may extract exact rational coefficients by solving a Vandermonde system at |Roots| successive step-P values of the closed formula. Distinct bases make this unique; no regression or numerical asymptotic fit is involved. The earlier contact exponent further identifies the leading nonzero mode: when a compatible nonidentical family has K*>L, Theta(p^((1-L/K*)N)) on all sufficiently large N implies that on every precision residue class the coefficient of the base p^(P-P*L/K*) is strictly positive (higher modes vanish). If an exact coincident branch exists, replace that base by p^P. If the overlap is bounded, only the root 1 survives on each class.

**Actual unequal-order family with a fractional lower mode.** At a prime p=1 mod 4 consider F(z)=(z^2,z^3), G(w)=(w^4,w^6+w^8), with z in p^2 Z_p and w in p Z_p. L=4, V_0=0 on the q-parametrized depth J=1, and H=1. Equal anchors imply z=+w^2 or -w^2 after the exact tame repair. For the plus branch the difference has order eight; for the minus branch it has order six (coefficient two is a unit). At a shell v_p(w)=j the minus branch, when active at N<=6j, gives the same residue as the plus branch because the cubic term of F then vanishes. Thus the common image is exactly the image of (q^4,q^6) on q divisible by p^max(1,ceil(N/8)). The exact tame factor is (p-1)/2 while the sixth-power coordinate remains active, and (p-1)/4 after it vanishes; the fourth power controls the p-exponent. For sufficiently large N define a=ceil(N/8), b=ceil(N/6), c=ceil(N/4). The count is
```
I(N)=1 + (p-1)*p^(N-1)/(1-p^(-4))
             * ( (1/2)*p^(-4a) -(1/4)*p^(-4b) -(1/4)*p^(-4c) ).
```
In particular the exact positive leading mode has exponent 1/2 and the nonzero negative lower mode exponent 1/3; on each precision class modulo 24 these are genuine simple exponential modes with a bounded constant correction. This is an overlap of actual nonlinear curves of different anchor orders, not the earlier one-image monomial cusp example. The upper-contact order alone would not identify its second mode.

**Exact replay.** For p=2,3,5,7 and L=2,3,4,6, five deterministic synthetic finite-state/threshold patterns each, use S={(d,L),(d+1,L+1+(mode mod2)),(d+(mode mod2),2L)}, d=mode mod3, J=5, H=2v_p(L)+1, K=L+2+(mode mod2), W=d+mode. Compare the direct monomial shell sum on max(J,ceil((N-W)/K))<=j<=floor((N-d-H)/L) with its closed geometric partition. All 16,000 comparisons for N=1..200 matched across the 80 patterns. Evaluate the displayed step-period recurrence using exact integer polynomial coefficients and the closed sums (plus central 1), N=500..519: all 1,600 comparisons matched. These are controls on the summation/recurrence algebra for supplied states and thresholds, not claims all synthetic data are realizable by actual curves. Independently enumerate both actual unequal-order curve images above at p=5,13,17 and N=4+U (U<=6,3,3), comparing their intersection with the predicted restricted (q^4,q^6) image and exact shell count. All 12 full-set tests matched, with 54,256 original parameter evaluations and 3,764 summed common residues. The finite-precision exhaustive enumeration uses parameters modulo p^U after removing the initial p^4 output scale. No numerical integer-complexity endpoint or intrinsic formula-cost consequence is asserted by this overlap counting theorem.



## Next research target

Make the finite template catalogue minimal under prime-aware equivalence and compute its size as a function of D0. Then use joint congruence and growth constraints to invert templates without enumerating all exponent vectors. In the ordinary case this should be compared to existing low-defect polynomial theory; the present result is a weighted structural bound on all near-efficient formulas, not a claim to supersede that literature.

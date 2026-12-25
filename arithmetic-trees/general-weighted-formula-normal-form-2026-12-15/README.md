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




## Global finite-contact decomposition and effective elimination cutoffs (24 December 2026)

**Overlap audit at 9f06f417c4c6d81377306d13bb390dad0bcd5a9f.** Checked THEORY.md, both topical indexes, canonical state/feasibility and structural-divisibility/reconstruction maps, profinite-defect lifting XXI, critical precision, and this README's scalar union, regular arbitrary-center, singular-regular, unequal-anchor, arbitrary common-center family and closed-shell recurrence theorems. The last two provide exact *local* shared-center family overlaps and an explicit recurrence, with general unrelated larger patches left open. This section gives a global reduction whenever the actual common-output set and its preimages are finite, and a computable polynomial-elimination separation certificate for algebraically isolated contacts. The input to each local state calculation is still an actual analytic leading-order/contact packet, not just separate image partition states. The algebraic ingredients are standard zero-dimensional elimination and strong Hensel lifting (see the description of [zero-dimensional elimination](https://ocw.mit.edu/courses/6-972-algebraic-techniques-and-semidefinite-optimization-spring-2006/50c3626bc591ac9b01f2bc68b279d17f_lecture_15.pdf) and the formal [strong Hensel lemma](https://isa-afp.org/browser_info/current/AFP/Padic_Ints/outline.pdf)); Denef–van den Dries [1988](https://annals.math.princeton.edu/1988/128-1/p04) is the prior broad rationality context. The explicit local-to-global intersection and cutoff construction is a strict synthesis in the finite-contact one-phase regime, not a new general resolution or rationality theorem.

**Setting and compact separation.** Let F_i:D_i->Z_p^D be a finite family, with each D_i a finite union of closed p-adic parameter balls, and integral analytic maps on them (polynomial or Laurent phase maps on unit balls in particular). Assume each map is nonconstant on each retained ball. Let
```
C = intersection_i F_i(D_i)
```
be the actual common output set, and suppose C is finite and each preimage A_(i,c)={a in D_i:F_i(a)=c} is finite. Take this complete finite contact/preimage list as input. We count
```
I(N)=| intersection_i (F_i(D_i) mod p^N) |,
```
which is not generally |C mod p^N|. For every c and every preimage a choose a sufficiently deep parameter ball around it inside the original domain. For each i, choose these balls pairwise disjoint and with images in distinct disjoint output neighborhoods when c differs. For algebraic/integral analytic data we can use ordinary residue balls. The coordinates are translated around the specified preimage exactly as in the prior local theorems.

The compact product of the original D_i minus the union over c of the products of their preimage-ball unions is compact (the omitted unions are clopen). It contains no actual common-image tuple. If this complement is nonempty the continuous function max_i ||F_i(z_i)-F_1(z_1)||_p has a strictly positive minimum there. Therefore some finite N_* excludes every approximate common tuple outside those same-center products: for N>=N_* an approximate tuple has all its inputs in neighborhoods of preimages of a *single* actual center. This argument also treats C empty, in which case the entire global intersection is eventually empty rather than one central residue. For a finite list of balls with integral Laurent or restricted analytic evaluations known exactly modulo powers of p, one can find such an N_* by scanning precisions above the chosen input depths until no off-neighborhood tuple of parameter residues has equal vector outputs. This finite search is guaranteed to terminate once the supplied contact list is complete. It is a certificate for separation, not a method to infer completeness of an arbitrary guessed contact list. If a map requires a fixed smaller input/output modulus scaling for its Lipschitz bound, use the corresponding refined input precision, which exists on each supplied compact analytic ball.

**Simultaneous choice of local domains.** At a fixed c, there may be many preimages from each F_i. For every nonconstant germ in the finite list choose its local anchor normal form, with intrinsic vector valuation d_a+m_a t as in the arbitrary-coordinate family theorem. Different mod-p leading lines imply only central overlap. If a subset shares a leading direction, choose a shared unit coordinate within that subset and normalize; the normalization preserves the parameter valuation and the same intrinsic vector valuation. There are finitely many subsets of the entire list at c. For every subset with compatible valuation CRT and high unit cosets, construct its local common-anchor contact/partition state data and the sufficient aligned shell depth J from the preceding theorems. These bounds involve actual rotated difference orders and valuations. Choose a single vector-valuation cutoff V_c sufficiently large to exceed the starting/required valuations of *all* these finitely many local subset calculations. Restrict each original local input ball further to outputs of vector valuation at least V_c relative to c. This is exactly a deeper input ball because the local vector valuation is d_a+m_a t. The cutoff can be increased also to separate all distinct c's, by requiring it larger than their pairwise vector-distance valuations. Subsets having incompatible CRT or separated directions need no additional threshold.

This simultaneous shrinking is important: an inclusion-exclusion term cannot silently use a different neighborhood from other terms. On any resulting subset of patches, every common noncentral shell must have V>=V_c with V=d_a+m_a t_a for all its members. Any individually earlier unmatched shells add nothing to the subset intersection; the central residue remains present. Thus the actual intersection of the chosen deeper balls is exactly the local family's aligned shell calculation with its lower bound adjusted to V>=V_c. The same state/contact thresholds already hold there. All identical-anchor unit-rotation and divisor-state calculations in the previous theorem apply without change; if high cosets fail there is only the bounded coarse correction, still covered after the cutoff. This justifies using the preceding recurrence theorem on every subset of the *same* chosen local domains. After the shrinking use the compact-separation argument again, so no genuine high-precision approximate contacts anywhere in the original domains are thrown away.

**Global image decomposition and overlap recurrence.** For N larger than the separation depth and the precision separating distinct c's, write I_(i,c,a)(N) for the residues of the chosen local input ball at a. For each i, the local residues at c are the union over a in A_(i,c). Then the global common image is a disjoint union across c of
```
intersection_i union_(a in A_(i,c)) I_(i,c,a)(N)
 = union_(tuples (a_1,...,a_s) in product A_(i,c))
       intersection_i I_(i,c,a_i)(N).
```
This is equality of actual output sets, not counts inferred from partition equivalence. Enumerate the finitely many tuples on the right. To count their union apply inclusion-exclusion. The intersection of any collection of tuple intersections equals the intersection of the union of their underlying local patches, a finite common-center family of precisely the kind now covered above. Repeated occurrences of a patch can be dropped. Therefore every term is computable by the earlier exact closed-shell algorithm, using the shared compatible domains. In particular no uncontrolled overcount at repeated preimages or crossed contacts enters the formula.

On each local subset the preceding simple-root recurrence theorem gives eventually, on precision classes modulo a finite period P_subset, a rational combination of powers with base p raised to a rational exponent in [0,1]. Empty/separated/periodic cases contribute zero or constants on each phase. Take P the least common multiple of all local periods and let Lambda be the union of their finitely many exponents (including zero for central terms), without repetition. After the common cutoff, changing N by P gives the global simple-root recurrence
```
prod_(lambda in Lambda) (E_P-p^(P*lambda)) I(N)=0,
```
with integer base powers, each once. This follows by lifting every local phase to P and summing the signed finite list. The ordinary generating function of I(N) is rational, with denominator dividing prod_(lambda in Lambda)(1-p^(P*lambda)X^P); the finite initial prefix only changes its numerator. In particular the reduction supplies explicit local contact orders as recurrence bases rather than appealing only to the existence of a rational subanalytic Poincare series. The leading growth exponent, when C is nonempty, is the maximum of the local tuple-intersection growth exponents, with bounded intersections interpreted as exponent zero: a union is between its largest constituent and the sum of all constituents, and different centers are disjoint. No cancellation in inclusion-exclusion can erase that growth. If there are no actual common centers, the eventual count is zero. Arbitrary large patches of the **same** algebraic image with positive-dimensional common sets are not covered by this finite-contact theorem; neither are several independent free phases.

**Explicit polynomial elimination and Hensel cutoff.** For an effective special case suppose the maps are given by integral polynomial coordinate functions (or Laurent functions on unit domains; clear denominator monomials, or adjoin inverse coordinates with equations t_i*s_i=1). Let D_{i,l}(t)=F_i(t_i)_l-F_1(t_1)_l at every coordinate and i>1, with denominators cleared by unit monomials where appropriate. Assume for each parameter an exact nonzero integer-polynomial elimination identity has been found:
```
A_i(t_i)=sum_(j,l) B_(i,j,l)(t) D_(j,l)(t),
```
all coefficients integral, or with additional domain inverse equations which vanish exactly. This is a verifiable algebraic certificate; no solution of the multivariable congruences can violate v_p(A_i(t_i))>=N. If any A_i is a nonzero constant, then N>v_p(A_i) immediately proves no high-precision overlap. Otherwise write B_i(X) for an integer squarefree part of A_i, and choose a positive integer mu_i at least its largest root multiplicity. By factoring over Q and clearing denominators there exist nonzero integer d_i and integer polynomial C_i with
```
d_i B_i^mu_i=A_i C_i.
```
Since B_i is squarefree in characteristic zero, Euclidean Bezout and denominator clearing give integer polynomials U_i,V_i and nonzero integer b_i with U_i B_i+V_i B_i'=b_i. Put delta_i=v_p(b_i). For an approximate common tuple at precision N,
```
v_p(B_i(t_i)) >= ceil((N-v_p(d_i))/mu_i).
```
When B_i(t_i) is nonzero and the right side exceeds delta_i, the Bezout identity forces v_p(B_i'(t_i))<=delta_i. If the right side exceeds 2 delta_i, the strong Hensel lemma produces an actual B_i root alpha_i in Z_p, satisfying
```
v_p(t_i-alpha_i) >= v_p(B_i(t_i))-delta_i.
```
For B_i(t_i)=0 take alpha_i=t_i. This is an explicit localization of input tuples, not just a statement about possible output valuations.

Given an integer depth K>=1, a sufficient bound ensuring each approximate input lies in the p^K ball of a root of its eliminant is
```
N_elim(K)=max_i [ v_p(d_i)+mu_i*max(2 delta_i+1,delta_i+K) ].
```
The root sets are finite. The same Hensel lemma and residue search at precision 2 delta_i+1 suffice to find all roots in Z_p: for each residue class where B_i is zero mod p^(2delta_i+1), lift by Hensel, deduplicate roots, and restrict to original domains. Exact algebraic identities, equality tests and local leading data must still be supplied or certified when required; finite p-adic approximations alone are not licensed to decide equality of arbitrary infinite series. For rational polynomial coefficients the roots are algebraic and ordinary exact algebraic-number and root-isolation data can be used. Determine which Cartesian combinations of these finitely many roots have identical actual F_i outputs; these are precisely the true contact tuples (the eliminants were necessary, and exact output equality is now checked). Elimination roots whose outputs do not agree may still produce coarse approximate overlaps and must not be discarded at low precision.

Choose K at least the depth of the original domain conditions, all the chosen local contact balls, and strictly larger than the vector distance valuations max_i/min coordinate used to separate every noncontact root tuple. More precisely for each noncontact tuple take w=min_{i,l} v_p(F_i(alpha_i)_l-F_1(alpha_1)_l) over nonzero differences; then require K>w. Integral polynomials and integral Laurent functions on units are 1-Lipschitz, so a parameter tuple congruent to those roots mod p^K has the corresponding unequal output mod p^(w+1), and cannot give a common residue at precision N>=K. Roots outside the original domain cannot be congruent to allowed parameters mod p^K by the domain depth choice. Thus
```
N>=max(K,N_elim(K))
```
is an explicit global separation cutoff for the local exact-count decomposition. This replaces the compactness-driven unknown separation depth with a certified finite bound, possibly conservative. It does not eliminate the finite analytic state/leading-data work within each true contact.

For rational polynomial maps of one variable, a useful sufficient algebraic hypothesis for the required eliminants is that at least two nonconstant Zariski-closed image curves over the algebraic closure are distinct. Their intersection is finite (a proper closed subset of an irreducible curve has dimension zero); the full common image is then finite, each parameter fiber of a nonconstant map is finite, and the contact ideal is zero-dimensional or the unit ideal. A univariate polynomial in each coordinate belongs to a zero-dimensional ideal (multiplication by that coordinate acts on the finite-dimensional quotient; use its characteristic polynomial); clear rational denominators in the resulting membership identities. This argument also applies to Laurent parameterizations after adding their unit-domain inverse equations, if the resulting algebraic contact ideal is zero-dimensional. No generic distinctness assumption on arithmetic-tree phase curves is silently imposed.

**Matched controls with different centers and repeated preimages.** Take F(t)=(t(t-1),0) and G(u)=(u(u-1),(u(u-1)(u-2))^k), k=1,2,3. Actual common centers are (0,0) and (2,0); at the first F and G each have parameter roots 0,1, and at the second F has roots -1,2 and G has root2. Write B_u=u(u-1)(u-2), B_t=t(t-1)(t(t-1)-2). The eliminants can be taken A_i=B_i^k: B_t(u)=B_u(u)*(u+1), and the difference B_t(t)^k-B_t(u)^k is divisible by t(t-1)-u(u-1), the first coordinate difference. Thus the displayed identities have integral coefficients, squarefree parts B_i, d_i=1 and mu_i=k. Bezout constants for B_i and their derivatives can be the resultant/discriminant magnitudes 4 and144 respectively (products of squared differences of their distinct integer roots). At p=2,3,5 choose parameter-ball depth K=2; centers 0 and2 are distinct mod p^K. Confirm the complete contact list, then compute global intersections by exhaustive residues and compare with the union of same-center local intersections at all N from2 up to12,8,6 respectively. Of 69 tests, all 17 at or above the displayed certified localization cutoff match, and 46 additional earlier tests match; the six earlier discrepancies (p=3 or5, k=2 or3) are retained, demonstrating that a shallow local-domain restriction is not globally justified at every precision. Across all 69 tests there are 225300 original parameter evaluations; summed common counts over the 63 matching tests are 5808.

For an exact global recurrence example with two true centers and arbitrarily high finite contact order, use F(t)=(t,0), G(u)=(u,(u(u-1))^k). The common image mod p^N consists precisely of u with v_p(u(u-1))>=ceil(N/k); one of u,u-1 is a unit whenever the product is divisible by p. Therefore the two disjoint center balls give the exact formula 2*p^(N-ceil(N/k)) for every N>=1, with step-k base p^(k-1). All 88 exhaustive counts for p=2,3,5 and k=1..4 at the tested precision ranges matched. This exhibits the contact exponent on the original large domains, not just an isolated prechosen germ. No intrinsic integer-complexity bound or multi-free-phase claim follows from these local-to-global image results.





## Shared polynomial normalization: global positive-dimensional overlap and its metric density (24 December 2026)

**Overlap and literature audit at 40a6e5622ba3da4d1cc16dcb53457930105030ea.** Checked THEORY.md, both topical indexes, structural-divisibility/reconstruction and state/feasibility maps, profinite-defect lifting XXI, critical precision, this README's scalar phase-image union/Haar formula, arbitrary common-center family, closed shell recurrence, and global finite-contact decomposition. The scalar union theorem already gives a common leading coefficient and bounded periodic correction in the scalar finite-power-patch model. The global finite-contact theorem above treats only finitely many actual common outputs; its local common-center theorem does allow exact coincident branches. The following is a strict local-to-global synthesis for shared polynomial normalization with finitely many exceptional fibers. It gives a vector-image metric density formula, an eventual explicit simple-root recurrence and a criterion for a nonzero leading mode. General rationality and analytic valuation partitions are classical (Denef–van den Dries, [1988](https://annals.math.princeton.edu/1988/128-1/p04); Cluckers, [Analytic p-adic Cell Decomposition and Integrals](https://arxiv.org/abs/math/0206161)). The result below is an elementary specialization with the explicit repository contact/state interfaces, not a new general subanalytic rationality theorem.

**Hypotheses.** Fix a prime p and finitely many nonconstant scalar integral polynomial maps g_i:D_i->Z_p, with D_i finite unions of parameter balls. Let H:Z_p->Z_p^D be a nonconstant integral polynomial coordinate vector, and consider F_i=H composed with g_i. Assume the set of off-diagonal parameter collision pairs (t,u), t!=u, H(t)=H(u), is finite in Z_p^2. Injective H, including the cuspidal parameterization (t^2,t^3), is allowed; finite self-intersections are allowed too. This explicit common parameterization is input, not something inferred merely from two curves having the same Zariski closure. For effective implementation require complete exceptional-root/collision data and the exact local leading and zero-identity certificates of the previous common-center theorem. With rational polynomial coefficients a sufficient algebraic collision-list condition is zero-dimensionality of the polynomial coincidence ideal after adjoining w(t-u)-1=0; univariate eliminants and algebraic root isolation then supply finite candidates, filtered for actual equality and p-adic integrality. No such test is needed when injectivity or the collision list is proved directly.

Write S_i=g_i(D_i), S=intersection_i S_i, and v(t)=min_l v_p(H_l'(t)), with v(t)=infinity if all derivatives vanish. Normalize additive Haar measure mu on Z_p by mu(Z_p)=1. Then the overlap count
```
I(N)=| intersection_i (H(S_i) mod p^N) |
```
has an eventual simple-root recurrence on a common step P, with explicit bases from the previous local family theorem together with p^P. More strongly, it has a precision-independent leading density
```
lim_(N->infinity) p^(-N) I(N) = integral_S p^(-v(t)) dmu(t) = rho.
```
Use p^(-infinity)=0. The coefficient rho is rational when the preceding finite exact contact/state data are supplied. It is positive iff the actual common vector-image set is infinite. If rho>0 the entire overlap is Theta(p^N), including when the selected regular cells outside an initial collection of exceptional neighborhoods have empty intersection. If rho=0 the p^P leading mode is absent; the remaining local modes determine any fractional growth. The statement concerns actual joint vector images, not the product of separate scalar residue counts.

**Regular chart table and global cut.** Let B be the finite union of (i) all components of off-diagonal collision pairs, (ii) all common zeros of the coordinate derivatives H_l', and (iii) critical values g_i(a) for a in D_i with g_i'(a)=0. Finiteness follows from the nonconstant polynomial assumptions in characteristic zero and the collision hypothesis. Let C=H(B); every preimage of a member of C lies in B, since an additional distinct preimage would be a collision component. Distinct centers of C are separated at finite precision.

For a parameter ball a+p^k Z_p disjoint from the derivative zeros of H, if k>v(a), integral Taylor expansion shows exactly
```
min_l v_p(H_l(t)-H_l(u)) = v(a)+v_p(t-u)
        (t,u in a+p^k Z_p, t!=u).
```
Indeed the divided difference equals H'(a) coordinatewise plus a vector divisible by p^k, so a coordinate of minimal derivative valuation retains it without cancellation. The value v(t) is constant there. Consequently this ball supplies exactly p^max(0,N-k-v(a)) distinct vector residues, for every N; it is injective as an exact chart. For a scalar polynomial g_i on a source ball with k>v_p(g_i'(a)), the same divided-difference test and the contraction inverse for the normalized map z -> unit*z+p*(integral polynomial in z) show that its image is the full ball g_i(a)+p^(k+v_p(g_i'(a))) Z_p, not merely an injective subset. These elementary regular charts are compatible with the existing Smith-linearization results.

Choose V sufficiently large that all p^V vector balls about distinct members c of C are disjoint. For each c the complete list of preimages of c under all F_i is finite because the components are nonconstant polynomials. By compactness, the preimages of c+p^V Z_p^D are contained in arbitrarily small fixed disjoint balls about these roots for sufficiently large V. The intrinsic vector valuation around each root is d+m*v_p(t-a) on a sufficiently deep ball by the previous local normal form. Hence this preimage is exactly a union of still-deeper balls, with depths given by the relevant ceiling of (V-d)/m. Increase V to meet every local state/contact threshold for the finite collection of all subsets of germs at every c, as in the preceding finite-contact theorem. This uses *the same* resulting domains for every inclusion-exclusion term. If a center has no preimage for some member of the family, compactness makes that member's preimage of the whole center ball empty for sufficiently large V.

On the complement of these exceptional vector balls, every H parameter lies away from B. The scalar parameter region R=Z_p minus the preimages of those balls under H is compact clopen. Every g_i preimage of R is also compact clopen and has nonzero derivative. By the full scalar chart test, S_i intersect R is a finite union of scalar balls: cover its compact preimage by sufficiently small regular source charts. For effective polynomial data, subdivision of input residue balls terminates for this chart table: first ensure each maps entirely inside or outside the chosen clopen region, then subdivide outside until the derivative criterion holds. Take a finite common refinement of the resulting image-ball table and the H charts on R, with each regular cell either entirely present or absent for each S_i. Distinct cells have disjoint actual H images, since all off-diagonal collisions were removed; all are compact, and sufficiently high precision separates every pair. Thus, for N beyond a fixed cutoff, the complete regular contribution to I(N) is
```
sum_(cells A=a+p^k Z_p present in every S_i) p^(N-k-v(a)).
```
It is crucial to intersect the *parameter membership* table before counting H residues, rather than comparing only individual H image sizes.

In each exceptional C-ball the original F_i images are the finite unions of the chosen local germ images. Intersect across i, expand as a union of tuple intersections, and apply inclusion-exclusion over this finite tuple list, exactly as in the previous global theorem. Every term is a genuine common-center family of germs, whose local exact/zero contact data are valid on the simultaneously restricted balls. The local theorem covers coincident branches as well as unequal orders, including infinitely many actual common points in one exceptional ball. The regular cells and these disjoint vector balls together exhaust the original domains; there is no global finite-contact hypothesis in this decomposition. Separation can be verified by finite residue scans on the clopen compact chart pieces and the certified root neighborhoods, with termination guaranteed by the complete collision/critical lists. The resulting exact recurrence follows by combining all local periods, keeping each distinct base once, and adding p^P for regular terms. Finite prefix remains separate. If B is empty, use just the compact regular chart table.

**Common leading coefficient, not a separate coefficient per phase.** Choose instead arbitrary sufficiently large K and remove the disjoint scalar balls b+p^K Z_p, b in B. On the remaining compact parameter region the same regular chart partition applies, and the actual vector images of the regular part are disjoint from the exceptional parameter-ball images because collisions occur only between points of B. High precision separates these compact pieces even if the gap depends on K. For all sufficiently large N (depending on K), the normalized regular overlap count equals exactly
```
rho_K=integral_(S minus union_(b in B)(b+p^K Z_p)) p^(-v(t)) dmu(t).
```
The rest of the overlap count is nonnegative and at most the total vector residues from the exceptional parameters, no more than |B| p^(N-K) when N>=K because H is 1-Lipschitz. Thus
```
0<=p^(-N) I(N)-rho_K<=|B| p^(-K).
```
The contribution to the integral from those same B-balls is bounded by |B|p^(-K). Letting K tend to infinity proves the stated limit. This argument does not require identifying the phase-dependent lower-order modes. The exact recurrence above consists, on each residue class modulo P, of finitely many pure exponentials with rational coefficients (Vandermonde extraction as in the closed-shell theorem). If p^P is present, its coefficient when written as rho_r*p^N must therefore be the same rho on every residue class. If absent, the limit is zero; either way the value is rational under the finite exact state assumptions. This metric density is generally not simply mu(S): the chart derivative valuation determines the volume distortion.

An infinite actual common vector-image set contains a point outside finite C. Its preimage under H is unique, lies outside B, and belongs to every S_i. Each scalar chart is open there, so S contains a parameter ball of positive measure, with finite constant derivative valuation. This gives rho>0. Conversely rho>0 implies infinitely many points of S (finite sets have zero Haar measure) and each H fiber is finite. This proves the criterion, and rules out a nonzero p^P mode for an actual finite intersection. It is stronger than checking whether any regular cell of one chosen cut happens to be shared: an exceptional neighborhood may contain a whole common branch on which the density is positive.

**Exact controls, including overlap on a common curve and a self-intersection.** For odd p ==3 mod4 take H(t)=(p t,t^2), g_1(x)=x^2, g_2(x)=1+x^2 on Z_p. The exceptional parameters are 0,1. At N>=2 any common residue must come from parameters equal mod p^(N-1), by the first coordinate. They cannot be 0 mod p because -1 is not a square. At unit parameters equality of second coordinates then forces equality mod p^N. Let R_p count nonzero scalar classes a mod p for which a and a-1 are both nonzero squares; equivalently enumerate the nonzero square group and its translate, avoiding 0 and1. The shared regular classes each contribute p^(N-1). At a=1 mod p, g_1 contains the whole ball but g_2 supplies exactly 1 plus squares divisible by p^2. Hence for every N>=2
```
I(N)=R_p*p^(N-1)+1+sum_(j>=1,2j<N) ((p-1)/2)*p^(N-2j-1),
rho=R_p/p+1/(2p(p+1)).
```
All 20 exact comparisons at p=3,7,11,19, N=2..9,6,5,4 respectively matched (84,093 summed common residues). The four N=1 tests include three genuine discrepancies, retained rather than assuming small-precision separation. Total original parameter evaluations including those tests: 962,988. R_p=0,1,2,4 respectively. In particular p=3 has no shared regular class in this coarse cut, yet positive density 1/24 from a shared branch inside the exceptional neighborhood.

For a node take H(t)=(t^2,t(t^2-1)), odd p, and let D_1 be the union of parameter classes 0,1 mod p, D_2 those 0,-1 mod p, both g_i identity. The only unequal parameter coincidence is t=1,u=-1 or reverse, giving (1,0). In the common 0 chart the derivative of the second coordinate is a unit, yielding p^(N-1) residues. The distinct 1 and -1 charts have a common output mod p^N only if u=-t mod p^N by the square coordinate, and then equality of the second requires 2t(t^2-1)=0 mod p^N, forcing t=1 mod p^N. Their single common residue is disjoint from the regular chart. Thus I(N)=p^(N-1)+1 for every N>=1, rho=1/p. All 26 exact comparisons at p=3,5,7,11, N=1..9,7,6,4 matched (201,776 parameter evaluations, 50,470 summed common residues). This handles a positive-dimensional common component and a separate repeated preimage without an inclusion-exclusion double count.

This theorem uses one scalar normalization parameter and finite off-diagonal collisions. An arbitrary shared algebraic image need not arrive with such a supplied integral parameterization on the original domains; finding it and lifting those domains is separate. Multidimensional free-phase overlaps and finite-cost reachability of all parameter residues still require their own hypotheses. Nothing here directly bounds intrinsic literal-one complexity or general weighted formula cost.



## Rational one-phase curves: canonical projective normalization and global overlap recurrence (24 December 2026)

**Overlap and literature audit at 98fafc07c252bb5a87afa2ff56033fd8c4543db0.** Checked THEORY.md, both topical indexes, structural-divisibility/reconstruction and state/feasibility maps, profinite-defect lifting XXI, critical precision, and the scalar image, local common-center, closed-shell, finite global contact, and shared polynomial normalization sections above. The latter requires a supplied common integral polynomial parameterization with finite collisions; it explicitly leaves arbitrary shared-image normalization open. Classical Lüroth theory supplies the missing common rational parameter, and its polynomial subfield version is already known (see the research paper [Fast Computations in the Lattice of Polynomial Rational Function Fields](https://www.algebra.uni-linz.ac.at/~xbx/pub/issac/paper.pdf), §1.2 items 7–8 and §3 for constructive generators). Denef–van den Dries [1988](https://annals.math.princeton.edu/1988/128-1/p04) and Cluckers [analytic cell decomposition](https://arxiv.org/abs/math/0206161) are the broader rationality framework. The strict synthesis here is the unconditional reduction of arbitrary shared rational **one-phase** images into our explicit finite exceptional-state recurrences and an invariant leading metric density, including domains crossing infinity. No novelty claim for Lüroth's theorem itself or general p-adic rationality.

**Common projective parameter theorem.** Let K=Q_p, F_i:D_i->Z_p^D be nonconstant rational vector functions in one variable, each D_i a finite union of compact parameter balls in K where all F_i coordinates have no poles. Assume exact rational function data; for computation over Q or another effective coefficient field embedded in K use exact equality/root-isolation data. Let C_i be the Zariski-closed irreducible image curve, equivalently the curve defined by the kernel of the substitution homomorphism K[Y_1,...,Y_D]->K(t_i). The restricted domains have the same Zariski closures as the rational maps, since a nonempty ball is infinite. (Empty domains give zero and are omitted from the proof.)

If two C_i differ, the actual common output set is finite and every output has finitely many preimages: apply the previous global finite-contact theorem to the rational maps on sufficiently small analytic source balls. In the equal-curve case write C for the common image and K(C) for its function field. The pullback via F_1 injects K(C) into K(t_1). By Lüroth there is a generator z with K(C)=K(z). Write the coordinate functions of C as H_l(z) in K(z), and z itself as a rational function R(Y) on C. Pullback by every F_i gives a nonconstant rational function g_i(t_i)=R(F_i(t_i)) in K(t_i). Thus
```
F_i=H composed with g_i,   K(H_1(z),...,H_D(z))=K(z),
R(H(z))=z
```
as rational identities. Treat g_i as a morphism into P^1(K) including its poles (value infinity). Treat H on the complement of its coordinate poles in P^1(K). The image S_i=g_i(D_i) is compact in P^1(K) and cannot meet a pole of H: composition with a nonconstant rational g_i attaining a pole necessarily has a pole in that coordinate, by its local order, contrary to the actual original pole-free domain. The displayed rational identities extend to the entire original domains as actual continuous maps, including a g_i pole at which H is regular in the reciprocal chart. Thus no domain lifting or deleting the pole of a chosen affine parameter is necessary.

The map H has finitely many off-diagonal collisions where finite. In fact at every point where the rational inverse R(Y)=A(Y)/B(Y) is defined with B!=0, the output determines its parameter. Every remaining collision parameter lies in the finite zero set of the nonzero rational function B(H(z)), together with the possible infinity point, and every output fiber is finite by any nonconstant coordinate. The field-generator property is essential: using a nonbirational H could leave whole off-diagonal families and the previous finite-exception decomposition would fail.

For polynomial F_i this reduces to the preceding polynomial theorem particularly simply. In the initial field K(F_{1,l}(t)), choose a Lüroth generator h. A nonconstant polynomial coordinate is R_0(h) for a rational function R_0; every pole of R_0 must have all its preimages under h at infinity (the polynomial has no finite poles). A nonconstant rational map of projective lines is surjective over an algebraic closure, so every pole equals h(infinity), a K-rational projective point. Change h by a fractional linear function sending this point to infinity. The new generator is polynomial because it has no finite poles. All H_l are then polynomial (a finite pole would pull back to a finite pole), and every g_i is polynomial for the same reason. This is the classical polynomial-subfield result, here with its pole proof and its application to the common curve. When g_i or H have nonintegral coefficients, choose M so that g_i'=p^M g_i has integral coefficients on input Z_p; then choose K0 so that H'(z)=p^K0 H(p^-M z) has integral coefficients. On the original integral-output domains
```
F_i'=p^K0 F_i=H' composed with g_i',   I_original(N)=I_scaled(N+K0).
```
The equality is exact (multiplication by p^K0 is an injection of residue vectors into the corresponding submodule), not a heuristic precision shift. For general compact input balls first choose their affine coordinates. The direct rational procedure below avoids even this global affine scaling.

**Two-chart regular/exceptional decomposition.** Partition P^1(K) into disjoint compact clopen charts Z_p in the coordinate z, and p Z_p in the coordinate w=1/z, with infinity at w=0. These are charts of the *same* normalization parameter, not separate free variables. Let S=intersection S_i. Take a compact clopen subset of their union of charts containing all S_i but excluding H poles (finite covers by sufficiently small balls suffice). In the chosen chart coordinate v, put
```
d(v)=min_l v_p((d/dv) H_l(v))
```
with infinity for simultaneous derivative zero. This valuation may be negative in a rational chart; do not replace it by zero. A rational analytic map on a compact pole-free ball has a finite Lipschitz constant. Around any regular point a choose a sufficiently deep subball a+p^k Z_p: expand each coordinate in its convergent Taylor series, increase k so all higher divided-difference terms have valuation strictly greater than d(a). Such k exists by convergence on a slightly larger ball, or directly from a denominator nonvanishing Taylor expansion. Then
```
min_l v_p(H_l(v)-H_l(u))=d(a)+v_p(v-u)
```
on that subball, with d constant. The local residue count is p^max(0,N-k-d(a)) when the chart image is integral; on the relevant common cells this is guaranteed by the original outputs. For a scalar rational chart coordinate of g_i, the identical Taylor test and contraction inverse give a full scalar image ball, as in the preceding theorem. Negative derivative valuations are harmless: use k large enough that the map and linearized image stay in the chosen target chart, and take N above that fixed depth.

The finite exceptional parameter set B consists of H's finite-valued collision components, common zeros of its coordinate derivatives in each projective chart, and critical values of each g_i as a rational map to P^1. In characteristic zero the critical points and values are finite (the derivative of a nonconstant rational function in a local coordinate is not identically zero, and the infinity point is separately included if critical). Discard B outside the compact pole-free parameter region. Include every finite-valued collision component in that region; preimages elsewhere outside the chosen region are irrelevant. The output centers C0=H(B) are finite; H preimages of these centers in the region are contained in B. Pick mutually disjoint sufficiently deep output balls about them. Exactly as in the preceding shared-polynomial proof, every preimage under any F_i of those balls lies in finitely many small source balls at roots of the equations F_i(t)=c. These are ordinary rational analytic germs, integral after rescaling the *input* ball (F_i already takes integral values there). Simultaneously shrink output depth to meet the prior common-center contact/state thresholds for all subsets. The preimage balls use the intrinsic valuation depth, not a guessed common input radius. Missing centers are separated by compactness. Off these output balls the normalization parameter region is compact clopen, H is regular and injective, and all scalar chart g_i maps on their preimages have nonzero derivative. Inverse scalar charts make S_i there finite unions of parameter balls. The original g_i preimages of each chosen chart or removed output ball are clopen compact, hence finite unions of source balls; there is no loss from crossing infinity. Take their common refinement into regular parameter cells, using the exact separated finite table as before.

Distinct regular cells have disjoint compact H images, and the exceptional clusters are disjoint from them; all approximate cross-cluster coincidences cease at a finite certified precision. One can find this precision by finite residue subdivisions using a fixed Lipschitz precision loss on each analytic source chart. A regular cell shared by all S_i contributes p^(N-k-d(a)) at large N. For every exceptional center use the previous actual local-family intersection followed by inclusion-exclusion over its preimage tuples, including coincident branches; finite pure-exponential modes on common precision phases follow. Thus **every finite family of rational one-phase vector maps on compact pole-free domains has an eventual simple-root step-P overlap recurrence**, under the explicit complete local contact/state data of our one-phase theorem. If the Zariski closures differ it follows by finite global contacts; if equal the normalized regular/exceptional table gives it. Exact input coefficients and algebraic root data allow certification of local nonzero/identically-zero difference tests when the normalized germs are algebraic. In particular the previous shared-image assumption is no longer needed for rational phase maps, but it is still not a multidimensional or arbitrary restricted-analytic parameter theorem.

**Metric density on a projective parameter.** With additive Haar measure normalized to mu(Z_p)=1 in each local coordinate, the common leading coefficient is
```
rho = sum_(charts v) integral_(S in chart v) p^(-d(v)) dmu(v).
```
To prove convergence of p^-N I(N), remove arbitrarily small depth-k parameter balls at the finitely many B in each chart. As before, the regular chart counts give exactly the integral on the retained part for all sufficiently high precision. Uniform Lipschitz loss ell on the compact pole-free chart portions bounds the total residues coming from a removed parameter ball by p^max(0,N+ell-k); this follows by subdividing it into input residues mod p^(N+ell). Thus the error after normalization is at most |B| p^(ell-k), tending to zero. The same finite bound p^ell on the integrand controls the removed integral. Change of coordinate on regular overlap does not alter the metric measure: if v=phi(w) has nonzero derivative, then the derivative valuation shifts by v_p(phi'), exactly matching the scalar Haar Jacobian on small regular charts. Equivalently both charts give the same actual local residue count. Hence the coefficient is intrinsic to the normalized common image, not a chart convention. It is positive iff the common actual output set is infinite, by the shared regular-ball argument. The recurrence gives rationality of the coefficient as before, and on every precision phase the p^P coefficient is the same after writing the count as rho*p^N. When different algebraic curves give finite actual contacts, the density is zero by compact localization near finitely many preimages, with the same Lipschitz bound as k tends to infinity. Fractional lower modes may still be nonzero.

**Exact rational controls through infinity and ramified scalar parametrization.** Let p==3 mod4 and H(z)=(z/(1+z^2),1/(1+z^2)). It is regular on P^1(Q_p), with infinity value (0,0); the parameter is recovered as the ratio of the coordinates wherever the second is nonzero. For a,b positive integers use g_1(t)=t^a and g_2(t)=t^(-b) on all Z_p. The original maps are
```
F_1(t)=(t^a/(1+t^(2a)),1/(1+t^(2a))),
F_2(t)=(t^b/(1+t^(2b)),t^(2b)/(1+t^(2b))).
```
All denominators are units, including at t=0 (where g_2 is infinity). At every N>=1 a common vector residue has second coordinate unit, since every F_1 does; hence the F_2 input must be unit. Equality of the ratio then implies the F_1 input is unit as well, and common residues are in bijection with the intersection of the unit a-th and b-th power subgroups. Conversely any common unit parameter residue realizes a unique H residue, so no approximate cross-chart ambiguity remains. The cyclic unit group of odd prime powers gives exactly
```
I(N)=phi(p^N)/lcm(gcd(a,phi(p^N)),gcd(b,phi(p^N))).
```
For N sufficiently large, writing q=lcm(a,b), the limiting density is (1-1/p)/(p^v_p(q)*gcd(q/p^v_p(q),p-1)). The normalization charts predict the same measure (H's metric derivative valuation on units is zero, using its inverse ratio of integral analytic functions with unit denominator). This is an exact one-phase rational example with poles of a chosen parameter inside original domains and with ramification allowed in g_i. Exact modular replay at p=3,7,11,19 and N=1..7,4,3,3 respectively; pairs (a,b)=(1,1),(2,4),(3,6),(6,10),(p,2p): all 85 comparisons matched, 147,810 original parameter evaluations and 24,568 summed common residues. Each modular evaluation uses the genuine unit denominator inverse, not an evaluation of the singular affine g_2 at zero. Together with the polynomial-node and cuspidal controls of the preceding theorem, this demonstrates the compact projective normalization mechanism, not a test of all algebraic equality algorithms.

**Practical boundary.** For rational coefficients, kernels and normalization can be certified by exact polynomial/rational identities: compute a polynomial or rational Lüroth generator and an inverse expression in the coordinates, express H in that generator, and verify compositions with each F_i. The projective form deals with infinitely many exceptional *domain values* only by regular charts; algebraic poles, critical points and collisions remain finite. The finite local state computation still needs actual branch leading and identity information, not merely a common curve equation. This is a structural result for the one-free-phase rational maps appearing in weighted arithmetic-tree models after their resource-specific full residue realization hypotheses hold. No intrinsic weighted or literal-one cost lower bound follows from image count alone.



## Finite algebraic contact-jet certificates for rational phase recurrences (24 December 2026)

**Overlap and literature audit at 76fe09d84e1d81d2c449a21a1d180b6c9da2f2a0.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction and state/feasibility maps, profinite lifting XXI, critical precision and this README's divisor-indexed vector state, common-center synchronization, closed shell sums, global elimination-Hensel cutoff and projective rational normalization. These prior algorithms require exact nonzero leading orders and zero-identity data of normalized analytic differences; even the rational one-phase theorem explicitly left that data to be certified. The following strict extension provides a finite algebraic jet cutoff for every such contact and rotation difference, without guessing whether an indefinitely vanishing Taylor prefix is an identity. Classical background includes resultant bounds and elimination (van der Hoeven–Lecerf et al., [Elimination ideal and bivariate resultant over finite fields](https://arxiv.org/abs/2302.08891), and [Bivariate polynomial reduction and elimination ideal](https://www.sciencedirect.com/science/article/abs/pii/S0747717124000713); the elementary degree estimate used below follows directly from the Sylvester determinant), and contact order of formal plane branches ([On the intersection multiplicity of plane branches](https://arxiv.org/abs/1710.05346)). General p-adic cell/decomposition and rationality are prior, not asserted as new. This is a constructive specialization to the repository's synchronized rational one-phase state; no unrestricted analytic identity test or cost transfer.

**Finite contact bound for a branch of an anchor equality.** Let K be a field of characteristic zero. Let two rational vector functions F(t),G(u) have coordinates finite at t=a,u=b, with specified common output center and a shared nonconstant anchor coordinate. Write their anchor equality after clearing denominators as A(t,u)=0, and a selected other coordinate difference as D(t,u) divided by its nonzero denominator product. Here A,D are polynomials over K; A is nonzero as a bivariate polynomial since the two anchor functions in independent variables are nonconstant. If D is identically zero there is of course no contact difference to compute.

Suppose exact formal series t(z),u(z) over an extension of K satisfy
```
t(0)=a, u(0)=b,
ord_z(t-a)=r>0, ord_z(u-b)=s>0,
A(t(z),u(z))=0.
```
These are precisely the synchronized source parameters produced by the rational normalized common-anchor construction: r=L/m_i and s=L/m_j (or those orders multiplied by a common substitution power). All formal orders below are orders in z, not p-adic valuations. On the specified branch D(t(z),u(z)) is either zero identically or its order k obeys
```
k <= min(r,s) * (deg_t(A)*deg_u(D)+deg_u(A)*deg_t(D)).
```
The rational coordinate difference has the same order because its denominator is a unit in the formal series ring. The bound applies to a branch on an anchor equation with multiple components, including diagonal or other coincident-image components. Removing factors rather than taking a possibly identically zero resultant is crucial.

Proof. Remove the vertical content of A in t (factors independent of u), and remove repeated irreducible factors. Then remove every irreducible factor shared with D, obtaining A_* (over the exact coefficient field; equivalently use a primitive squarefree part and polynomial gcd). Assume D(t(z),u(z)) is not the zero series. Every removed common factor is then nonzero on the branch, and vertical content is nonzero because t(z) is nonconstant. The formal series ring is an integral domain, so A_*(t(z),u(z))=0. In particular A_* cannot be a nonzero constant or a nonconstant polynomial in t only. It is relatively prime to D over K(t)[u]. The Sylvester resultant R_t(t)=Res_u(A_*,D) is nonzero, with an exact identity
```
R_t(t)=U(t,u) A_*(t,u)+V(t,u) D(t,u)
```
for polynomial U,V (the adjugate construction, or the constant-in-u resultant identity when D is independent of u). The determinant has deg_t at most deg_u(A_*) deg_t(D)+deg_u(D) deg_t(A_*), since each term uses the corresponding numbers of coefficient entries from each polynomial. Substitution gives R_t(t(z))=V(t(z),u(z))D(t(z),u(z)), so
```
k <= ord_z R_t(t(z)) = r * mult_a(R_t).
```
The last equality is exact by factoring the root (t-a) in the nonzero univariate polynomial, with all remaining factors nonzero at a. In particular this is <=r times the displayed determinant degree bound. Repeat with t and u swapped and horizontal content removed, yielding k<=s times the same coarse bidegree combination. Taking the minimum proves the theorem. A shared component cannot be silently removed on the assumption that the selected branch lies elsewhere: the nonidentity hypothesis in the proof is what legitimizes removing it.

One may compute and keep the sharper local bound min(r mult_a(R_t),s mult_b(R_u)) using the actual nonzero resultants after removal. If one residual anchor polynomial is constant, all nonvertical/nonhorizontal anchor branches are common factors and the coordinate difference is an identity on the given nonconstant branch. If a resultant root multiplicity is zero and the two center coordinates agree, the nonidentity alternative would give k<=0, impossible, so the branch difference is an identity. Thus even the coarse degree bound is a finite *zero-identity certificate*: a jet vanishing through that bound (inclusive) proves equality of the full normalized rational analytic germs on the branch. It is not an approximate equality test.

**Degree form for original rational phase maps.** Write F_anchor=f_1/f_0 and G_anchor=g_1/g_0, with degrees bounded by M_F,M_G respectively across their numerator and denominator. Then A=f_1(t)g_0(u)-f_0(t)g_1(u) has bidegree at most (M_F,M_G). If the selected other coordinate uses numerator/denominator degrees at most N_F,N_G, its cleared D has bidegree bounded by (N_F,N_G). It follows that the sufficient jet depth for this pair is
```
J_jet = min(r,s)*(M_F*N_G+M_G*N_F).
```
Affine source translation/scaling preserves these degree bounds; using rational Laurent functions includes clearing unit powers with denominators nonzero at the specified center. In a common-center family with L least common multiple of anchor orders, r=L/m_i,s=L/m_j; compute a separate bound for each pair and coordinate, or take their maximum. No denominator-degree factor from the full normalized algebraic series is required. Degree bounds are algebraic, independent of p-adic precision N; large L or original degrees can still make the bound large.

**Exact implementation interface.** On a sufficiently deep normalized source ball, the anchor is factored as leading monomial times a unit with constant one. Obtain the root correction R(z) with R(0)=1 by recursively solving R^m=unit: over characteristic zero its coefficient at degree k is linear with nonzero coefficient m, so each truncated root coefficient is determined by earlier ones. Invert z R(z) by formal coefficient recursion (linear coefficient one). Substitute the finitely many exact synchronized unit/root-of-unity constants and powers z^r. All these computations take place in a finite algebraic extension of the original exact coefficient field when centers, anchor-unit roots and torsion elements are specified algebraically. The convergence and integral Gauss-norm properties are the previous normal-form theorem, not assumed from a formal computation alone.

For each required pair of normalized branches and each nonanchor coordinate:
```
compute M = min(r,s)*(anchor_degree_F*coord_degree_G
                     +anchor_degree_G*coord_degree_F)
form exact original-source normalized jets through M
form coordinate differences through M
if every coefficient is zero: record identity
else record first nonzero order k and exact coefficient c_k
     compute W=v_p(c_k) in the specified p-adic embedding
```
For rational/algebraic input, equality and valuation of these finitely many algebraic numbers can be checked by the usual exact algebraic operations and local root-isolation/valuation certificates. Numerical p-adic near-zero approximations alone do not certify zero. The sole formal-order upper bound does not bound W (leading coefficients can have arbitrarily large p-adic valuation at fixed degree). If the synchronized difference series have integral coefficients as in the normalized theorem, then for v_p(z)=j>W each higher term has valuation >=(k+1)j>W+kj. Thus J>=W+1 suffices for the actual leading-valuation threshold of the closed-shell algorithm (as well as its other anchor/ramification depth conditions). If the series all share a known p^D scalar divisor, apply this bound to the normalized series and restore D. This gives a concrete effective separation between the algebraic jet depth and the p-adic shell depth.

The same theorem supplies the divisor-indexed vector state: for each divisor order of the finite anchor root group choose a root zeta of that order and compare a branch at z and zeta*z using its original rational source parameters. Anchor equality is automatic. The first nonzero difference has the first degree not fixed by zeta; divide its coefficient by zeta^k-1 to recover the original normalized component coefficient and its valuation. Take the minimum across components at the first degree, or omit the divisor if every component has identity. This finite procedure also applies to every reference-branch comparison in inclusion-exclusion. The previously required nonzero/identity *local* contact data are therefore finitely computable for rational maps with exact algebraic inputs. Global root/collision-list completeness and resource-specific coverage remain the separate certified tasks identified in the global theorem.

**Exact jet controls.** First use nonmonomial polynomial anchors F_a(t)=(t+t^2)^m,G_a(u)=(u+u^2)^n, with respective other coordinates t^r+(t+t^2)^2 and u^s+(u+u^2)^2. Synchronize by t=T(z^(L/m)),u=T(zeta*z^(L/n)) with T the inverse of x+x^2 and zeta=1, or -1 when n is even. Exact coefficients are signed Catalan numbers: T(x)=sum_{j>=1}(-1)^(j-1) Cat_(j-1) x^j. For each m,n in 1..4, r,s in {2,3,5}, and the stated sign choices, compute the difference through the degree bound above, then independently extend the exact jet through twice the bound. All 216 comparisons matched: 12 identities, 204 finite first orders (max six), largest coarse bound210. This checks algebraic inverse branches, not just normalization of monomial anchors.

Second use rational anchors (t/(1+t))^m,(u/(1+u))^n, with coordinates t^r+(t/(1+t))^2 and u^s+(u/(1+u))^2. Inverse t=z^(L/m)/(1-z^(L/m)), u=zeta*z^(L/n)/(1-zeta*z^(L/n)) gives geometric series. The cleared degree bounds of the nonanchor coordinates are r+2,s+2. Repeat the exact finite-jet versus double-jet comparison at m,n=1..4, r,s in {2,5,12}, same sign choices. Again all 216 matched, 12 identities and 204 finite orders, max13, largest degree bound294. Combined 432 controls include actual coincident branches and cancellation, and test that no arbitrary truncation is required. The independent proof by nonzero resultant, rather than the double-jet comparison, certifies all higher coefficients of an identified identity.

For a simple sharp order witness, common anchor t^m=u^m and nonanchor t^k versus u^k+t-independent coefficient times u^M with M>k, same rotation t=u=z, has order exactly M. Its primitive branch elimination detects that order rather than declaring equality from a long common prefix. A coefficient p^W in the extra term demonstrates why a formal degree bound cannot alone control shell threshold. No intrinsic integer-complexity bound is implied.



## Ambient-density convergence for multiple free phases via critical-value certificates (24 December 2026)

**Overlap and literature audit at fdf112c70411e86945cb0e8679e840a97c8e38d9.** Checked THEORY.md, both topical indexes, structural-divisibility/reconstruction and state/feasibility maps, profinite lifting XXI, critical precision, and this README's constrained Jacobian, higher-precision Smith linearization, one-phase scalar union, regular graph intersection, common-center synchronization, global contact decomposition, rational normalization and algebraic contact-jet certificates. Prior one-phase recurrence counts are much sharper for curves but do not provide a multidimensional ambient-density error. General semialgebraic counting/measure rationality is classical (e.g. Cluckers, [Cell decomposition and p-adic integration](https://arxiv.org/abs/math/0301023); Cluckers–Halupczok, [p-adic measure and definability](https://arxiv.org/abs/2003.01500)). The characteristic-zero differential/transcendence-degree fact used below is standard ([Stacks, smooth schemes over fields](https://stacks.math.columbia.edu/tag/04QM)). New here is the explicit critical-value certificate combined with our Smith image theorem and elementary volume estimate, for the polynomial multi-free-phase grammar. No claim to a sharp lower-dimensional recurrence or intrinsic cost bound.

**Setup and theorem.** Fix a prime p, output dimension m>=1, and finitely many integral polynomial maps F_i:Z_p^(d_i)->Z_p^m. Each source domain D_i is a finite union of whole residue boxes (equivalently compact open, including the empty case), and let h0>=1 be a common depth at which membership is constant. Put Y_i=F_i(D_i), Y=intersection_i Y_i, and I(N)=number of joint common output residues mod p^N. Haar measure mu on Z_p^m is normalized to one. For each i there is a nonzero integral critical-value polynomial P_i(y) and an exact polynomial identity over Q_p
```
p^c_i P_i(F_i(x))=sum_J A_i,J(x) M_i,J(x),
```
with integral A_i,J, where M_i,J ranges over all m-by-m Jacobian minors. If no full rank minor exists the right side can be empty (P_i(F_i)=0). If the minor ideal is the unit ideal, P_i may be constant. Choose c_i>=0 after clearing all coefficient denominators. Let P=product_i P_i, c=max_i c_i, s=floor(N/2). For N>=2h0 and s>c, write L=s-c. Then
```
0 <= p^(-m*N) I(N) - mu(Y)
   <= mu{y in Z_p^m : v_p(P(y)) >= L}.
```
If D=deg(P)>=1, choose primitive v=(1,a_2,...,a_m) of integer entries in [0,D] off the zero set of the degree-D homogeneous part P_D, and put w=v_p(P_D(v)). For L>w,
```
p^(-m*N) I(N) - mu(Y) <= min(1, D*p^(-ceil((L-w)/D))).
```
When P is constant and L>v_p(P), the discrepancy is exactly zero. Thus I(N)=rho*p^(mN)+O(p^(mN-N/(2D))) when D>0, with rho=mu(Y); an effective explicit leading-volume approximation using only residue counts and polynomial certificates. Rationality of rho for rational/p-adic polynomial coefficients follows from the classical semialgebraic measure theorem (not from the error estimate alone). For rational coefficients all the algebraic certificate data can be computed by elimination over Q and clearing denominators. The method is valid even if some map has lower image dimension; rho is then zero, but the exponent bound need not be sharp.

**Existence and computation of the certificate.** Work over a characteristic-zero coefficient field K and its algebraic closure. Let C be the affine algebraic set on which all maximal output minors vanish (if d_i<m, take C to be the entire source). For every irreducible component Z of C, the differential of the restricted F_i at its generic smooth point has rank <m, since the ambient derivative has rank <m. Algebraically, the differentials of the m coordinate functions in Omega of the function field Kbar(Z) span a space of dimension <m. In characteristic zero, algebraic independence of m elements would make their differentials independent (extend them to a transcendence basis; the remaining field extension is separable algebraic). Hence the coordinate functions are algebraically dependent, so the Zariski closure of the image of every component is proper in A^m. The zero set C has finitely many irreducible components. Therefore the elimination ideal from (all maximal minors, y-F_i(x)) to K[y] contains a nonzero polynomial: over the algebraic closure choose the product of the component relations, use the Nullstellensatz to take a power in the ideal, and descend by faithful scalar extension, or compute a Groebner elimination basis directly over K. Substitution yields the stated identity. If C is empty the minor ideal is the unit ideal. Normalize P_i to be integral, and multiply the equality by a sufficiently large p-power to make every coefficient on the right integral. One can use any certified nonzero relation (not necessarily irreducible); a smaller degree/valuation improves the bound. This avoids needing to enumerate or stratify infinitely many singular source values.

**Local-to-global proof of the volume inequality.** Suppose y is an output residue representative common to all F_i mod p^N and v_p(P(y))<L. For each i choose x_i in D_i with F_i(x_i)==y mod p^N. Since integral polynomials preserve congruence and L<=N, v_p(P_i(F_i(x_i)))=v_p(P_i(y))<L (all P_i are integral). The certificate gives at least one m-by-m minor of valuation e_i<=c_i+v_p(P_i(y))<s. Fix the other coordinates and vary the selected m coordinates on x_i+p^s Z_p^m; this whole slice lies in D_i by s>=h0. With J the corresponding square derivative, Taylor expansion has form
```
F_i(x_i+p^s z)=F_i(x_i)+p^s J z+p^(2s) R(z),
```
where R is integral polynomial and hence 1-Lipschitz. The adjugate identity shows J^(-1) has entries of valuation >=-e_i. The map z -> z+p^s J^(-1)R(z) on Z_p^m is bijective by contraction (s-e_i>=1): to hit w iterate z <- w-p^s J^(-1)R(z). Thus the actual image contains F_i(x_i)+p^s J Z_p^m, in particular F_i(x_i)+p^(s+e_i) Z_p^m by the adjugate. Since s+e_i<=2s-1<N, the entire common residue cylinder y+p^N Z_p^m belongs to Y_i, for every i. This is exactly the earlier Smith local ball theorem applied on a selected full-rank slice.

The set of all common cylinders has measure p^(-mN) I(N) and contains Y. Every cylinder outside the critical-value tube {v_p(P)>=L} is wholly in Y by the preceding argument. The tube itself is a union of whole depth-N cylinders. Therefore the error is at most its volume, as claimed. This proof controls actual common image versus merely common residues, not just individual image error. It also gives a certified finite-precision **interior**/ambiguity decomposition: the good cylinders are actual feasible outputs, and only the explicit sublevel tube needs further analysis.

**Elementary sublevel estimate and positivity criterion.** A nonzero degree-D homogeneous polynomial evaluated at (1,a_2,...,a_m) is a nonzero polynomial in m-1 variables of individual degree<=D. The grid {0,...,D} in each variable cannot consist entirely of zeros (induct by univariate interpolation), so the stated primitive v exists. Extend v with the remaining standard coordinate columns; the unimodular change preserves Haar measure. In the first variable z, for each fixed vector of other coordinates, P becomes a degree-D univariate polynomial of constant leading coefficient P_D(v). In an algebraic closure with extended valuation factor it into its D roots counted with multiplicity. If v_p(P)>=L, then the sum of the D valuations of the differences to these roots is >=L-w; some difference has valuation >=(L-w)/D. For each root the set of z in Z_p with that property is empty or is a single ball mod p^ceil((L-w)/D), by the ultrametric inequality (integer valuations of z differences). Taking the union bound and integrating over the other coordinates proves the claimed estimate. In particular the zero set of any such nonzero P has measure zero. If mu(Y)>0, choose an actual common output outside P=0; every map then has a full-rank preimage. Conversely an actual common output admitting a full-rank preimage in each open domain is interior by the same local argument, so mu(Y)>0. This is a **simultaneous regular-preimage criterion** for nonzero ambient-density leading term. Positive-dimensional lower-rank overlaps may have zero ambient density, unlike the one-phase metric density normalization; there is no implication that they are finite.

**Exact controls (367 comparisons).** For F_1(x,y)=(x^a,y+x), F_2(x,y)=(x^b,y+x^2), entire domains, the second coordinate can be independently set. The common residues are p^N times the cardinality of the intersection of a-th and b-th powers mod p^N. The actual common first coordinate set consists of q-th powers, q=lcm(a,b): on the unit groups this follows by intersecting multiplication subgroups in the torsion/pro-p decomposition, and nonzero valuations must be multiples of q. With U=(1-1/p)/(p^v_p(q) gcd(q,p-1)) for odd p, replace gcd(q,p-1) by gcd(q,2) at p=2. Then rho=U/(1-p^(-q)). The critical certificates P_i=y_1 have c=max(v_p(a),v_p(b)) from multiplying the determinant by x. One can use the single common polynomial y_1 rather than the product of equal P_i, as its tube already contains the union of exceptional tubes. Independently compute all modular powers at p=2,3,5,7 and precisions 2..10,2..7,2..5,2..4 respectively with a,b in {2,3,4,6}. All 352 measured discrepancies were nonnegative and <=p^(-L) whenever L>0, otherwise <=1.

For genuinely coupled F=(x,xy), G=(x,y^2), the first image has v_p(output_2)>=v_p(output_1), the second has square output_2. Here use P_1=y_1 (determinant x) and P_2=y_2 (twice y is the determinant), c=v_p(2). The actual overlap has measure U/(1-p^(-2))-p^(-1)U/(1-p^(-4)), where U is Haar volume of square units (the q=2 formula above); integrate over even valuation shells of output_2, whose first-coordinate allowed volume is 1-p^(-(v_p(output_2)+1)). Modular common count is obtained by looping first residues and distinct square second residues, requiring the truncated valuation inequality. For p=2,3,5,7 and N=2..8,2..5,2..3,2..3 respectively all 15 exact comparisons match the nonnegative error bound min(1,2*p^(-ceil(L/2))) for L>0. Here P=y_1*y_2 has degree two and top coefficient one in direction (1,1). No enumeration of a numerical integer-complexity frontier or certificate is involved.

**Scope.** This applies directly to a weighted arithmetic-tree phase interface once its full multiplanar residue realization is justified, when the remaining phase parameters range over integral polynomial residue boxes (or finite unions under affine normalization). It does not claim all exact-budget phase domains are boxes, nor that arbitrary analytic exponential couplings admit the algebraic certificate. Lower-dimensional image contact counts, rational poles, and sharper joint recurrence exponents beyond ambient measure remain distinct tasks. The result strengthens the multi-parameter regular Smith patch theorem by providing a global, quantitative error certificate even with positive-dimensional singular loci.



## Pole-free rational multi-phase charts and exact adaptive output-cylinder pruning (24 December 2026)

**Overlap and literature audit at ad0aa846440d50730bfba628beea3e06c63802b0.** Checked THEORY.md, both topical indexes, structural-divisibility/reconstruction, state/feasibility, critical precision, profinite lifting XXI, and this README's finite facet and Smith residue realization, rational one-phase compact normalization, finite algebraic contact jets and preceding polynomial multiple-phase ambient-density theorem. Prior polynomial tube estimate and local contraction are reused; the strict extension is integral rational chart normalization, localized critical-value certificates and an exact early stopping rule for the output enumeration tree. Classical algebraic differential independence in characteristic zero uses separably generated extensions ([Stacks, separable extensions](https://stacks.math.columbia.edu/tag/030I)); classical semialgebraic rationality is distinct ([Cluckers–Halupczok](https://arxiv.org/abs/2003.01500)). No sharp lower-dimensional count recurrence or unconditional weighted-cost transfer is claimed.

**Finite rational chart normalization, all primes.** Let each F_i:D_i -> Z_p^m have rational-function coordinates over Q_p, where D_i is a finite union of residue boxes in Z_p^(d_i), and denominators in the supplied representations have no zero on D_i. The integral-output hypothesis concerns actual values, not coefficients. Multiply numerator and denominator of each coordinate by a common scalar to make both integral polynomial. Compactness and nonvanishing bound the p-valuations of all denominators on each D_i. Choose h large enough that each D_i is a union of depth-h boxes and h exceeds every one of those denominator valuations. This h is found by a terminating finite search: test all depth-h box representatives a in D_i for denominators satisfying v_p(Q(a))<h. The test covers the full box by integral polynomial congruence preservation; compactness proves eventual success.

On a box x=a+p^h z, q=v_p(Q(a))<h. Expand numerator and denominator in z and divide both by p^q. All their nonconstant coefficients were divisible by p^h. The numerator constant is divisible by p^q because F_i(a) is integral, and the denominator constant after division is a unit. So the resulting coordinate G(z)=R(z)/S(z) has R,S integral polynomial, with S(z) a unit for **every** z in Z_p^(d_i), even congruent to its constant mod p. The affine chart covers its entire source box. No fixed-depth output truncation or loss is introduced; original images equal the finite unions of the new chart images. If values lie only in a bounded Q_p^m set, first scale every original map by the same p^K to make outputs integral, and translate precision and Haar volume accordingly. We state the rest in the integral-output coordinates.

**Localized critical-value certificate.** For any one normalized chart with G=(R_l/S_l), let S=product_l S_l and work in K[x,1/S], K=Q_p. Its rational Jacobian minors lie in that localization; by clearing their denominators, the common vanishing locus within the principal open set S != 0 is algebraic there. Exactly as in the preceding theorem, its image is contained in a proper algebraic subset of output space: on each irreducible component the generic differentials of the output functions have rank <m. Compute the elimination ideal in K[x,t,y], using tS-1, S_l y_l-R_l, and the cleared minor numerators. It contains a nonzero polynomial P(y), because the graph-restricted algebraic critical locus has nondense image. The use of tS-1 is indispensable: the numerator equations alone can add spurious pole components. Substituting t=1/S and y=G(x) into the ideal identity and rescaling coefficients gives
```
p^c P(G(x)) = sum_J A_J(x,1/S(x)) M_J(x),
```
with P integral, c>=0 and integral polynomial A_J in the displayed arguments, M_J the actual rational Jacobian minors. The denominator-clearing factors on minor numerators are products of S_l and can be absorbed into A_J. Since S is a unit on the chart, every coefficient on the right evaluates integrally. When the Jacobian rank is everywhere deficient, use a nonzero algebraic dependence P(G)=0 instead. When the critical locus is empty a constant P suffices. Exact rational coefficients permit ordinary elimination over Q and exact certificate validation by clearing the unit denominators.

For the finite family of normalized charts of all F_i, let P_* be the product of their certificate polynomials, c_* the largest c; a common repeated polynomial may be kept just once. A chartwise full-rank witness is all that is required for each original map, not full rank in every chart. If v_p(P_*(y))<s-c_* for a common residue at precision N>=2s, its chosen preimage in each map lies in some chart and that chart has a minor with valuation e<s. If P_* is constant the same test is valid, including eventual exact termination when s exceeds c_*+v_p(P_*).

**Rational Smith slices.** On a normalized chart S_l is a unit, the inverse is integral and 1-Lipschitz. At a selected full-rank square slice of m coordinates and any s>=1, expansion satisfies
```
G(x+p^s z)=G(x)+p^s Jz+p^(2s) R_x,s(z),
```
where R_x,s is integral and 1-Lipschitz in z. To see this, expand the polynomial numerators and denominators; their second-order remainders after division by p^(2s) are integral polynomials. For a scalar unit denominator S, writing S'=S(x)+p^s U(z), use the exact identity
```
1/S' = 1/S(x) - p^s U(z)/S(x)^2
       + p^(2s) U(z)^2/(S(x)^2 S').
```
The last term after removal of p^(2s) is integral and 1-Lipschitz, since all inverse denominators are units and the U terms are integral polynomials. The linear term of U gives the rational derivative, while its remaining p^s factor belongs to the remainder. Products and sums of integral 1-Lipschitz functions retain that property. Now the identical adjugate contraction from the preceding theorem applies when e=v_p(det J)<s. In particular the actual chart image contains the complete output cylinder y+p^N Z_p^m if y is congruent to the chart value at depth N>=2s. This does not depend on a Taylor expansion of a rational function around a pole.

**Exact adaptive census.** Put s=floor(N/2), use P_*,c_* above. The preceding theorem's volume estimate and explicit polynomial sublevel bound now hold for these arbitrary compact-open pole-free rational input maps, since every common output residue with v_p(P_*(y))<s-c_* fills its entire cylinder. Additionally, an exact residue-census tree can permanently label output cylinders rather than repeating shallow regular states at every precision:
```
for each undecided depth-N output cylinder C=y+p^N Z_p^m:
    test common residue feasibility by the chart images mod p^N
    if no: mark permanently empty
    else if floor(N/2)>c_* and v_p(P_*(y))<floor(N/2)-c_*:
          mark permanently full
    else: retain as unresolved
for next depth refine only unresolved cylinders into p^m children
count I(N) by full cylinders weighted by their depth plus retained feasible leaves
```
At starting depth use all cylinders (or exact initial feasible list). The modular chart maps can be evaluated on representatives at the same depth, because their normalized rational coordinates preserve congruences. Each chart is a full parameter box; exact finite enumeration is a fallback, while sparse algebraic solvers can replace the feasibility check without changing the proof. For a good cylinder the valuation test is invariant under all representatives, as its threshold is <N. The exact full/empty permanence follows from actual image membership and modular infeasibility respectively. Thus no false full labels and no missed residues. At depth N all unresolved cylinders lie in the sublevel tube. If D=deg(P_*)>0 and w is the preceding theorem's top-coefficient valuation, their number is at most
```
min(p^(mN), D*p^(mN-ceil((floor(N/2)-c_*-w)/D)))
```
whenever the exponent in the ceiling is positive. The next depth needs at most p^m times that many checks; each check may remain expensive in the input dimension, so this is an output-state census bound, not a full runtime guarantee. Exact image membership at each output not on P_*=0 is decided at finite depth N>=2(c_*+v_p(P_*(y))+1). Points on the critical polynomial can require a separate singular-state algorithm. This gives a provably safe general pruning interface and a precise obstruction to termination by regular states alone.

**Exact rational controls across every small prime (352 count comparisons, 24 full-cylinder checks).** For integer a>=1 use the original domain x in p^2 Z_p, y in Z_p, and
```
F_a(x,y)=(p^a x^a/(p^(2a)+x^(2a)), y+x/p^2).
```
The displayed denominator is not a unit on the original domain (valuation 2a) yet never zero there; the second coordinate is also written with a nonunit denominator and remains integral. The chart x=p^2 z gives first coordinate H(t)=t/(1+t^2), t=(pz)^a; second coordinate y+z ranges freely. On p Z_p, H is an isometry since
```
H(t)-H(u)=(t-u)(1-tu)/((1+t^2)(1+u^2)),
```
with all factors except t-u units. In particular equality mod p^N is equivalent to t==u mod p^N, and its restriction preserves Haar measure by the induced finite residue bijections of each ball. The actual common first-coordinate images for F_a,F_b are H of q-th powers of valuation >=q, q=lcm(a,b), including zero. Thus rho=U*p^(-q)/(1-p^(-q)) with U the q-th-power unit volume of the preceding theorem. The Jacobian determinant in chart coords is a*t/z*(1-t^2)/(1+t^2)^2 (interpret at z=0 by its polynomial limit). P(Y)=Y_1*(1-4Y_1^2) has identity P(H(t))=t*(1-t^2)^2/(1+t^2)^3, so P(G)=J*z*(1-t^2)/(a*(1+t^2)). Clear the p-part of a to obtain the integral localized certificate, c=v_p(a). On all image residues the factor 1-4Y_1^2 is a unit, so v(P)=v(Y_1).

For p=2,3,5,7, a,b in {2,3,4,6}, depths N=2..10,2..7,2..5,2..4 respectively, enumerate normalized input t from (p z)^a mod p^N (z mod p^(N-1)), apply exact unit denominator inverse, intersect output sets and multiply the count by p^N for the free second coordinate. Every discrepancy from rho satisfied 0<=error<=p^(-L) for L=floor(N/2)-max(v_p(a),v_p(b))>0, otherwise <=1. For the shorter depth ranges 2..8,2..5,2..3,2..3, independently recompute both images at the next depth and test all p first-coordinate lifts of every classified full residue (the second coordinate is free). All 24 full-cylinder cases passed; 326 cases remained unresolved by this conservative criterion. The checks use actual nonunit-denominator charts and exact rational residue evaluations, not an assumption that the original denominator is a unit. The proof, not the finite replay, ensures full labels hold at every higher depth.

**Scope and boundary.** Multifree-phase polynomial and rational maps on compact open boxes are covered in ambient volume and exact adaptive census. The proof requires a complete chart and resource-residue realization certificate, not a heuristic source-size bound. Arbitrary restricted analytic maps with transcendental relations, sharp lower-dimensional overlaps, and input-state feasibility complexity are separate. No fixed exponent check or direct implication for cost of a literal-one expression.



## Intrinsic-dimensional overlap density with a supplied birational parameter (24 December 2026)

**Overlap and literature audit at f62b9779398f69fdb1172cad1a2c399c4a5c8972.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction and state/feasibility maps, critical precision, profinite lifting XXI, this README's regular Smith slices, common-center state, shared polynomial/rational one-phase normalization and both multi-phase ambient-density/adaptive census theorems. Prior one-phase normalization gives exact recurrences and metric density for curves; ambient-density counts in m-dimensional output space vanish on lower-dimensional images. Here is a strict multi-parameter extension of the density part, using a supplied rational inverse and explicit exceptional-tube error in the *intrinsic parameter dimension*. General p-adic definable-set metric geometry is prior (Cluckers–Comte–Loeser [local metric properties](https://arxiv.org/abs/0910.0799), Kulkarni–Lerario [p-adic integral geometry](https://arxiv.org/abs/1908.04775), Bürgisser–Kulkarni–Lerario [nonarchimedean integral geometry](https://arxiv.org/abs/2206.03708)). The specific overlap/error mechanism below uses certificate and Smith data from this repository. It is not a general resolution of singularities, recurrence for all varieties, or new claim to the area formula.

**Setup.** Let 1<=r<=m, H:Z_p^r -> Z_p^m be integral polynomial, and suppose there are integral polynomials U_1,...,U_r,V in m coordinates with V(H(t)) not identically zero and
```
U_j(H(t)) = t_j V(H(t))  as polynomial identities, j=1,...,r.
```
This is a supplied rational inverse on its regular domain, not global injectivity (singular/exceptional fibers allowed). Let g_i:D_i -> Z_p^r be finitely many integral polynomial maps or compact-open pole-free rational maps from the previous two theorems. Put S_i=g_i(D_i), S=intersection_i S_i. The maps of interest are F_i=H o g_i, with I(N) the common count of F_i output residues modulo p^N. Let P_i be critical-value certificate polynomials of g_i (product over its rational normalized charts if necessary), c the largest certificate coefficient loss, and h0 a depth sufficient for the source-box membership/local chart hypotheses as in the previous theorem. Let
```
P_*(t)=V(H(t))*product_i P_i(t)   (repeated factors may be removed if each relevant valuation is bounded)
w(t)=min valuation among all r-by-r minors of J_H(t)
```
with w=infinity when all those minors vanish. Define the intrinsic-dimensional coefficient
```
rho = integral_(t in S) p^(-w(t)) dmu_r(t),
```
where p^(-infinity)=0 and Haar volume of Z_p^r is one. For integers L>=1, h=2*max(h0,L+c), N>=h+L, one has
```
abs(p^(-r*N) I(N) - rho) <= mu_r{t : v_p(P_*(t))>=L}.
```
The right side has the elementary degree-based bound from the preceding ambient-density theorem: for D=deg(P_*)>0 and top-form directional valuation W, <=min(1,D*p^(-ceil((L-W)/D))) if L>W. In particular for sufficiently large N take L=floor((N-2c)/3). This gives I(N)=rho*p^(rN)+O(p^(rN-N/(3D))) (if P_* is constant the regular count is eventually exact). Unlike ambient normalization by p^(mN), this can be nonzero for r<m. It is explicit but not claimed sharp. The integral is rational by standard p-adic semialgebraic integration (or introduce an extra scalar ball of volume p^-w and take its definable volume; see [Cluckers–Halupczok](https://arxiv.org/abs/2003.01500)). The integer w is the sum of the r Smith exponents of the m-by-r Jacobian at a full-rank point, not its largest exponent.

**Inverse separation and metric depth.** If two parameters t,t' in Z_p^r satisfy H(t)==H(t') mod p^N and v=v_p(V(H(t)))<N, the denominator valuations agree, and the inverse identities give
```
t'_j-t_j =
 (U_j(H(t'))-U_j(H(t))-t_j*(V(H(t'))-V(H(t))))/V(H(t')).
```
The numerator is divisible by p^N since t_j is integral. Hence t'==t mod p^(N-v). This uses a loss of v, not twice v, because the known inverse value is integral. Differentiating U(H)=t V(H) gives a left inverse of J_H whose entries have valuations >=-v: its row j is (dU_j-t_j dV)/V at H(t). Thus multiplying the left inverse by p^v makes it integral. In Smith coordinates this implies largest Smith exponent e_r<=v, and full column rank. In particular the other exponents e_j are all nonnegative and <=v.

**Exact regular chart count.** Call a parameter good if v_p(P_*(t))<L. Every separate factor valuation then is <L; the good/exceptional status is constant on depth-h parameter boxes. On a good box t+p^h Z_p^r, membership in every S_i is constant by the preceding critical-value cylinder theorem at depth h: if the representative residue is attained by g_i it fills the whole parameter box, otherwise none of it is attained. For H on this box write
```
H(t+p^h z)=H(t)+p^h J_H(t) z+p^(2h) R(z)
```
with integral, 1-Lipschitz R. For z!=z' let k be the minimum coordinate valuation of z-z'. Then the minimum valuation of J_H(t)(z-z') is <=e_r+k by the left-inverse bound or Smith form. The remainder after dividing by p^h has minimum valuation >=h+k>e_r+k, since h>=2L>e_r. No cancellation of its lowest output digit is possible. Hence two chart outputs agree mod p^N exactly when p^h J_H(t)(z-z')==0 mod p^N. The Smith form gives exactly p^(r(N-h)-sum e_j) distinct residues (N>=h+L>h+e_r). The exponents, and in particular w=sum e_j, are constant on the box: J_H changes by p^h E; after unimodular row/column diagonalization, its top r-by-r block is diag(p^e_j) times a unimodular matrix since h>e_r, and the remaining rows can be removed by integral row operations. Thus the count normalized by p^-rN equals exactly the integral of p^-w on the box.

If a common residue has a representative from a good parameter t in one S_i, the inverse separation gives every other parameter representative in the *same* depth-h box, since N-v>=h. Good boxes are disjoint in output residues and cannot collide with exceptional boxes; their common count is precisely the sum over good boxes contained in every S_i. Consequently the good contribution to p^-rN I(N) equals the integral on the good portion of S. Every remaining common residue has only exceptional parameter representatives. The exceptional parameter set is a union of depth-N residue boxes since P_* is integral and L<=N. Each maps into one depth-N residue via integral H, so its output count divided by p^rN is at most its parameter Haar volume. The exceptional portion of the integral has the same upper bound (0<=p^-w<=1). The absolute difference of these nonnegative errors is therefore <=that volume. This proves the theorem, including arbitrary-dimensional exceptional loci. The coefficient is positive iff S has positive r-dimensional Haar measure; equivalently some common parameter outside P_*=0 exists, since its whole regular parameter box lies in S. Zero density can still describe an infinite lower-dimensional overlap.

**Implementation interface.** The good-box count needs only a finite exact certificate verification: choose L and h, enumerate depth-h parameter boxes outside the sublevel tube, test each g_i's residue feasibility mod p^h, compute the r Smith exponents of J_H, and add p^(r(N-h)-sum e_j). Every joint residue from the unprocessed exceptional tube is bounded above by its parameter-box count at depth N. This certifies a normalized count interval without enumerating all output residues; the unresolved bound is explicit in the degree and coefficient valuation of P_*. No inference that the input g_i feasibility queries are cheap is made. It composes the prior ambient-state theorem with the supplied birational parameter and is independent of any special fixed numerical input.

**Exact controls (367 matched comparisons).** First take r=2,m=3, H(x,y)=(x^2,x^3,y), inverse denominator V=Y_1, U=(Y_2,Y_1*Y_3). Let g_1=(x^a,y),g_2=(x^b,y) on the full boxes; the parameter overlap in x is q-th powers, q=lcm(a,b), with y free. Reuse the critical certificate x for the power maps and c=max(v_p(a),v_p(b)). Then P_*=x^3. The Smith weight is w=min(v_p(2x),v_p(3x^2)); for odd p it is v_p(x), and for p=2 it is zero for unit x and v_p(x)+1 for nonunit x. With U the Haar volume of q-th-power units from the earlier power-map formula, summing the shells gives rho=U/(1-p^(-2q)) for odd p and rho=U*(1+p^(-1-2q)/(1-p^(-2q))) for p=2. Independently enumerate modular pairs (x^(2a),x^(3a)) and the corresponding b set, intersect and multiply by p^N for free y. For p=2,3,5,7 at depths 2..10,2..7,2..5,2..4 respectively and a,b in {2,3,4,6}, 352 comparisons of the normalized count with the formula and explicit tube bound matched (take trivial bound one if L<=0). The cusp degeneracy x=0 is included, rather than excised from the modular count.

For a second full-parameter example H(x,y)=(x,xy,y^2,y^3) with g_i the identity, r=2,m=4, rational inverse denominator x, U=(Y_1^2,Y_2), P_*=x. One Smith exponent is zero, the other min(v_p(x),v_p(2y),v_p(3y²)). At odd p its distribution has Pr(w>=k)=p^(-2k); summing the weight gives rho=(1-p^-2)/(1-p^-3). At p=2, Pr(w>=1)=1/4 and Pr(w>=k)=2^(1-2k) for k>=2, hence rho=47/56. Exact enumeration of output tuples at p=2,3,5,7 and depths 2..8,2..5,2..3,2..3 gave 15 comparisons satisfying the stated error bound. Both examples are intrinsically two-dimensional in a larger output space, so the preceding ambient-density theorem alone would have given coefficient zero. No fixed numerical integer-complexity target is involved.

**Scope.** This covers multi-parameter common weighted arithmetic-tree phase interfaces once a shared polynomial parameter map with rational inverse and the required resource-residue realization have been supplied. It does not assert that every common algebraic image is rational, that arbitrary parametrizations admit a rational inverse, or that all lower-dimensional overlap orders are now known. In particular, finite-fiber maps of degree greater than one without a rational inverse need multiplicity-aware separation, and sharp recurrence/effective lower-dimensional leading terms when rho=0 remain open.



## Finite-group parameter quotients: orbit separation and multiplicity-corrected intrinsic census (24 December 2026)

**Overlap and literature audit at bd9f1b5c91465e9c4940113396f1bbe7410dcb64.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction and state/feasibility maps, critical precision, profinite lifting XXI, this README's local Smith slices, divisor-indexed one-phase rotation state, common normalization, rational critical-value adaptive census and preceding intrinsic-dimensional density with supplied birational inverse. That theorem requires rational inverse; the following strict extension covers a nonbirational class with explicit finite group symmetry and nontrivial stabilizers. Finite-group invariant orbit separation is classical ([Dufresne and Jeffries, separating invariants](https://arxiv.org/abs/1309.6012); [Stacks, group actions and integral closure](https://stacks.math.columbia.edu/tag/0BRE)). The new component is a quantitative modular separation from an orbit coefficient certificate and a finite-state intrinsic count with stabilizer tube error. Prior p-adic metric density work is as cited above; this is not a general claim about all generically finite varieties.

**Setup and explicit orbit certificate.** Let a finite group G, |G|=g, act faithfully by polynomial automorphisms of Z_p^r with integral coefficients and integral-polynomial inverses. In particular these automorphisms are congruence-preserving bijections at every precision and preserve Haar measure. Let H:Z_p^r -> Z_p^m, m>=r, be an integral invariant polynomial map, and suppose its polynomial Jacobian has at least one nonzero r-minor M(t). Assume the following finite certificate: the coefficients in u=(u_1,...,u_r) and Z of the orbit polynomial
```
B_t(Z,u)=product_(gamma in G) (Z - sum_j u_j (gamma t)_j)
```
are polynomials in the coordinates H(t) over Q_p. This holds in particular if H generates the invariant polynomial algebra over Q_p (a stronger sufficient condition than necessary). Choose c_sep>=0 clearing the denominators of all these finitely many expressing polynomials, so p^c_sep times each expression has integral coefficients. The certificate consists of exact polynomial identities and can be verified symbolically. We do not presume arbitrary invariant coordinates form such a generating system.

Let g_i:D_i -> Z_p^r be the supplied integral polynomial or compact-open pole-free rational maps of the previous critical-value theorem, S_i=g_i(D_i), and T_i=union_(gamma in G) gamma S_i. Put T=intersection_i T_i and F_i=H o g_i. This saturation is essential: two maps may reach distinct representatives of the same orbit even when S_i have empty intersection. Define w(t)=minimum valuation of the r-minors of J_H (infinity at rank drop), and the normalized intrinsic coefficient
```
rho = (1/g) integral_(T) p^(-w(t)) dmu_r(t).
```
The division by g is in the rational real measure, valid also if p divides g. The count I(N) is again the number of joint common output residues mod p^N.

For each nonidentity gamma choose a nonzero coordinate polynomial d_gamma(t) of (gamma t)-t. Form a nonzero integral polynomial
```
P(t)=product_(eta in G) [(M * product_(gamma!=1)d_gamma * product_i P_i)(eta t)],
```
where P_i are the critical-value certs of the g_i, including all chart certs if needed. Use the full product or any reduced certificate whose small-valuation condition bounds all original factor valuations. c is their largest coefficient loss, h0 their source-box threshold. P is exactly invariant as written, because group multiplication permutes the factors. For L>=1, h=2*max(h0,L+c), and N>=c_sep+g*h, we have
```
abs(p^(-rN) I(N)-rho) <= mu_r{t : v_p(P(t))>=L}.
```
The same degree/top-form sublevel bound from the ambient theorem applies to this polynomial P. If D=deg P>0, take L=floor((N-c_sep)/(2g))-c for large N, giving error O(p^(-N/(2gD))) in normalized count. Constant P gives eventual exact good count. This is not a sharp lower-dimensional singular recurrence, but it provides an explicit intrinsic leading-volume approximation for a nonbirational quotient, including primes dividing the group order.

**Quantitative orbit separation, valid without dividing by g.** Suppose H(t')==H(t) mod p^N. By the integral coefficient certificate, after substituting Z=sum u_j t'_j, every coefficient of B_t(Z,u)-B_t'(Z,u) has valuation >=N-c_sep. But B_t' at that substitution is identically zero (its identity factor vanishes). Therefore
```
v_Gauss(product_(gamma in G) sum_j u_j(t'_j-(gamma t)_j)) >= N-c_sep.
```
The minimum valuation of polynomial coefficients is additive under multiplication: divide each polynomial by the power p of its minimum valuation, and their nonzero reductions over the integral-domain polynomial ring F_p[u] have nonzero product. This proof works even when p divides the group order and even when some factors are zero (use infinite valuation). Consequently
```
sum_(gamma in G) min_j v_p(t'_j-(gamma t)_j) >= N-c_sep
```
and at least one gamma gives t'==gamma t mod p^ceil((N-c_sep)/g) whenever N>c_sep. In particular equal exact H images are exactly orbits by compactness/finite group (indeed equality gives one factor identically zero), not merely an approximation. This provides a single certificate for all simultaneous source coordinates and all precisions. Separate coordinate root matching could pick different gamma for different coordinates and would not suffice.

**Good orbit chart count.** A good parameter is v_p(P(t))<L. All orbit translates are good, individual factor valuations are <L, and the source stabilizer is trivial modulo p^h: if gamma!=1 fixed t modulo p^h, d_gamma(t) would have valuation >=h>=L, contradiction. Thus each orbit of good precision-h boxes consists of exactly g disjoint boxes. Each selected Jacobian minor has valuation <L, so largest Smith exponent <=sum exponents w<=v_p(M)<L. Full-rank and constant Smith on the good box follow by the same higher-precision perturbation proof from the preceding theorem. For each gamma, the g_i-membership of gamma t is constant on its entire good box (test g_i mod p^h; the individual critical polynomials at gamma t have valuation <L and h>=2(L+c)). Consequently membership in each T_i and in T is constant on every good box.

On a good parameter box, H produces exactly p^(r(N-h)-w) residues: Taylor's error is higher valuation than the lowest Smith linear digit, as proved above, since h>largest Smith exponent. Its output set is identical to those of the g-1 other orbit boxes because H is invariant. Conversely the quantitative separation at N>=c_sep+g h implies outputs of different box orbits cannot coincide, and no exceptional box can collide with a good orbit. A good orbit contributes to common overlap exactly when each map reaches at least one of its boxes (not necessarily the same representative), equivalently the orbit is in T. Thus the normalized common count from all good orbits equals (1/g) times the sum of p^-w p^-rh over their individual good boxes, the good integral in rho. The Smith exponents agree under orbit transforms because differentiating H o gamma=H and the integral-polynomial inverse gives J_gamma unimodular at every point. All remaining common residues have exceptional parameter representatives; there are at most p^(rN) times the exceptional parameter measure, because every depth-N parameter box maps to a single residue by integrality, and the exception criterion is a union of such boxes. The omitted integral divided by g is also at most the exceptional measure. Taking the absolute difference proves the bound.

**Exact census interface and positivity.** Enumerate good depth-h parameter boxes by orbit, or canonicalize their residue representatives under G, test for each map whether any box of the orbit is attainable by its g_i, sum the one-box Smith count for successful orbits, and retain upper tube count for the unresolved part. The certificate replaces branching over all possible cross-parametrization matches by one simultaneous orbit computation. This is exact regular counting with a proven exceptional bound, not an assertion that singular residues are accounted for exactly. The coefficient rho is positive iff T has positive measure, equivalently there is a common good actual orbit outside P=0. Rationality follows from semialgebraic volume/integration as before.

**Exact nonbirational controls.** For independent sign changes of x,y (g=4), use H=(x²,y²,x²y²), which generates the invariant ring, and g_a(x,y)=(x^a,y), g_b=(x^b,y) on full domains. The orbit polynomial coefficients are integral polynomials in x²,y² (c_sep=0). The third coordinate is determined by the first two, and common output counts are the intersection of 2a/2b-th powers times the square count. For q=lcm(2a,2b), the common exact first-coordinate residues of powers coincide with q-th powers: nonzero valuation must be a multiple of q and unit residues lie in both power subgroups. For p odd the unit power count at depth k is phi(p^k)/gcd(q,phi(p^k)); at p=2 use the cyclic groups at k=1,2 and C2 × C_(2^(k-2)) for k>=3. The total scalar count is one for zero plus the sum of unit power counts at depths N-jq for j>=0 with jq<N. For p=2,3,5,7 at depths 2..10,2..7,2..5,2..4, a,b in {2,3,4,6}, all 352 independent modular product comparisons matched this exact finite shell formula. The limiting intrinsic volume is the product of the q-th power and square Haar volumes. It is positive, despite no birational inverse to sign-free parameters; the preceding ambient theorem in output dimension three would give zero.

A genuinely colliding symmetric example uses G of order two interchanging x,y, H=(x+y,xy,(x+y)^2+(xy)^2), g_1 the identity, g_2 parameter domain x in p Z_p and y arbitrary. The first two coordinates generate the symmetric invariant ring, and the orbit polynomial expressions have integral coefficients by elementary symmetric polynomial identities. Here T is the union of x divisible by p and y divisible by p, *not* just the original g_2 rectangle. The Smith weight w=v_p(x-y), because the first two derivative rows have determinant x-y and the third row is an integral linear combination of them. The exchanged diagonal is the fixed locus. The formula gives
```
rho=(p-1)/p² + 1/(2*p²*(p+1)).
```
Indeed exactly one divisible coordinate has measure 2(p-1)/p² and w=0; both divisible has measure p^-2 and conditional expected p^-w=p^-1*p/(p+1). Divide their sum by two. For p=2,3,5,7 at depths 2..8,2..5,2..3,2..3 respectively, direct modular common-residue counts give 15 comparisons satisfying the explicit sublevel error (here use d_gamma=x-y=M and P=(x-y)^4, c_sep=c=0; equivalent sharper tube from a single x-y bounds the factor valuations). Independent checks compared every repeated output residue to its first stored pair at the required depth ceil(N/2), allowing either direct or swapped match: all 175,633 pair comparisons succeeded, including ramified p=2. These tests do not assume freeness at all residues; the good-orbit proof excludes the stabilizer tube only from the regular exact count and bounds the rest.

**Boundary.** The supplied orbit-polynomial coefficient certificate is meaningful for arithmetic-tree tensor/residue symmetries, but must actually be checked; generic finite maps need not be finite group quotients nor carry such a certificate. Maps g_i must realize their indicated residue domains. No direct intrinsic integer-complexity cost implication follows without that transfer. Sharp singular-overlap recurrences and nongroup finite covers remain separate problems.



## Rational invariant-field certificates and generic orbit separation (24 December 2026)

**Overlap and literature audit at 08e6b0d3658964ca894fedf6803205214f469388.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction and state/feasibility maps, critical precision, profinite lifting XXI, this README's rational chart normalization, critical-value and intrinsic-density theorems, and preceding finite-group orbit coefficient certificate. The previous result assumes polynomial expressions for orbit coefficients in the output coordinates. Here we relax that to rational expressions, and identify a standard invariant-field hypothesis sufficient to generate such data. Classical background: Artin's fixed-field theorem ([Stacks Galois theory, §9.21](https://stacks.math.columbia.edu/tag/09DU)), generically finite morphisms ([Stacks §29.52](https://stacks.math.columbia.edu/tag/02NV)), classical orbit coefficient invariants as above. These field and generic degree facts are not new; the new deduction is the effective exceptional-denominator quantitative orbit separation and resulting intrinsic residue census. No general nongroup finite-cover theorem or fixed numeric target.

**Invariant-field hypothesis and certificate extraction.** Retain the setup of the preceding theorem: G is a faithful finite group of order g of integral polynomial automorphisms with integral inverses on Z_p^r, H integral invariant polynomial r->m with full generic column rank, g_i specified residue-box parameter maps, and F_i=H o g_i. Work in K(t_1,...,t_r), K=Q_p. Suppose
```
K(H_1,...,H_m) = K(t_1,...,t_r)^G .
```
Equivalently, when the extension is generically finite, [K(t):K(H)]=g: inclusion into the fixed field follows from invariance, and [K(t):K(t)^G]=g by Artin's theorem, so compare degrees by the tower law. In characteristic zero, generic geometric fiber cardinal g is also sufficient, using generic finiteness and separability after restriction to an open set. Do not confuse this with merely having a faithful group of automorphisms leaving H fixed.

Every coefficient C_j(t) of the orbit polynomial B_t(Z,u) is invariant (the factors are permuted under the group), hence belongs to K(H). Choose a common denominator V(H(t)) nonzero as a polynomial in t, and integral polynomial numerators R_j and denominator V after clearing scalar p-denominators simultaneously, so
```
R_j(H(t))=C_j(t) V(H(t)).
```
No claim that V has no zeros on Z_p^r: it may vanish on a positive-dimensional exceptional fiber. The finite list of exact identities is the **rational orbit certificate**; the theorem below also accepts this certificate directly, without separately establishing invariant-field equality or generic degree.

For rational coefficients, an elementary extraction algorithm for each C_j is to increase a degree cap for polynomials R,V in the m outputs and solve the linear homogeneous coefficient equations of R(H)-C_j V(H)=0. Reject candidates with V(H) identically zero, which is another linear test. If the field hypothesis holds then some finite degree has a solution and this procedure terminates; a rational solution is found by exact linear algebra over Q because the equations are rational (the existence of a Q_p solution with V(H) nonzero implies a rational one by linear basis extension). Multiply denominators to make a common V and integral expressions, and verify every identity independently. No unconditional runtime bound if the field hypothesis is not established.

**Quantitative separation off the denominator tube.** If H(t')==H(t) mod p^N and v=v_p(V(H(t)))<N, the denominator values have equal valuation. Because C_j(t) is an integral polynomial value (the group automorphisms have integral coefficients), the exact identity
```
C_j(t')-C_j(t) =
 [ R_j(H(t'))-R_j(H(t)) - C_j(t)*(V(H(t'))-V(H(t))) ] / V(H(t'))
```
shows every coefficient difference has valuation >=N-v. This uses one denominator loss v, not two, because the known coefficient value is integral. Substituting Z=u.t' and applying Gauss min-coefficient valuation additivity exactly as in the preceding orbit theorem gives
```
sum_(gamma in G) min_j v_p(t'_j-(gamma t)_j) >= N-v.
```
Thus a *single* gamma satisfies t'==gamma t mod p^ceil((N-v)/g). This is the desired simultaneous separation even when H's coordinate algebra is a proper subalgebra of the invariant ring. On the good domain exact equal outputs are still exactly group orbits. We make no such claim on V(H)=0, where fibers may collapse.

**Intrinsic census with exceptional denominator.** Retain M(t) a nonzero r-minor of J_H, d_gamma chosen nonzero coordinate differences for nonidentity gamma, critical certs P_i for each g_i, largest coefficient loss c and source depth h0. In the preceding theorem's invariant polynomial product over all group translates now also include V(H(t)):
```
P(t)= V(H(t)) * product_(eta in G)[(M * product_(gamma!=1)d_gamma * product_i P_i)(eta t)].
```
All factors are nonzero, including V(H), and P invariant. Let T=intersection_i union_(gamma in G) gamma g_i(D_i), w=min valuation of r-minors of J_H, rho=(1/g)*integral_T p^-w. For L>=1 set h=2 max(h0,L+c), require N>=g*h+L. At good t, v(P)<L ensures v(V(H))<L, hence separation of distinct good box orbits at depth h by the new rational certificate. The rest of the earlier proof is unchanged: each good orbit has g boxes, every g_i membership constant on each box, all boxes have identical output residues within an orbit, and each contributes p^(r(N-h)-w) distinct vector residues via the Smith metric. Haar invariance and identical w between group translates justify division by g. Bad boxes cannot collide with good orbits since the separation places any collision inside a translate of the same good depth-h box. Both the exceptional normalized count and exceptional integral are at most the parameter tube measure. Therefore
```
abs(p^(-rN) I(N)-rho) <= mu_r{v_p(P)>=L}.
```
The polynomial sublevel estimate from the ambient theorem applies. For D=deg(P)>0, take L=floor((N-2gc)/(2g+1)) at sufficiently large N, giving O(p^(-N/((2g+1)D))) normalized error, or use the exact degree/directional valuation bound. This is a quantitative census of all regular orbits and a certified upper error for the rest, not a claim of sharp singular error. It includes the ramified primes and permits rational quotient-coordinate poles. The density stays exactly the group-corrected intrinsic integral from the previous theorem. In particular the generator hypothesis was unnecessary for this leading term; invariant-field generation suffices.

**Exact non-generator fixture and controls.** Let G={1, x->-x} on (x,y), and H=(x²,x² y,x² y²). The invariant field K(x²,y) is generated by H since y=Y_2/Y_1 off x=0, but its coordinate algebra does not generate the invariant polynomial ring: every H coordinate vanishes at x=0, whereas y is not constant there. The orbit polynomial has expression (Z-u_y y)^2-u_x² x², rational in H with denominator Y_1² sufficient. The derivative minors have common minimal valuation w=v_p(2)+3v_p(x) for x!=0 (the first two rows give determinant 2x³, the others are integral multiples). This is a genuine nonglobal quotient parametrization: the whole line x=0 collapses.

For g_a(t,y)=(t^a,y),g_b=(t^b,y) on full boxes, q=2 lcm(a,b). Common first-coordinate output residues z are exactly q-th powers: unit images intersect in the q-power subgroup, and valuation must be a multiple of q. At nonzero z mod p^N of valuation j<N, the second/third coordinates produce precisely p^(N-j) pairs: z*y determines y mod p^(N-j), and z*y² is then determined as well; this holds for all primes. At z=0 there is a single pair. Consequently the exact finite count is
```
I(N)=1+sum_(j>=0:qj<N) U_count(p,N-qj,q)*p^(N-qj),
```
where U_count is the unit q-power count at that depth (cyclic odd prime-power group, and C_2 times C_(2^(k-2)) for p=2,k>=3 with depths1,2 separately). The limiting coefficient p^-2N I(N) is U/(1-p^(-2q)), U the q-power unit Haar volume. This agrees with the corrected orbit integral: the saturated x-coordinate set is plus/minus lcm(a,b)-powers and division by two accounts for sign copies, with Smith weight p^(-v_p(2)-3v_p(x)). For p=2,3,5,7 at N=2..10,2..7,2..5,2..4 and a,b in {2,3,4,6}, 352 independent modular first-coordinate counts weighted by p^(N-v_p(z)) exactly matched the formula. For the shorter ranges 2..8,2..5,2..3,2..3, independently store one (x,y) representative for every output triple mod p^N and compare each repeated-output pair with the first. Whenever z!=0 mod p^N, both y coordinates agree and x coordinates agree up to simultaneous sign at precision ceil((N-v_p(z))/2): all 185,671 comparisons matched. This stronger specific separation bound follows from y recovery and x² difference factorization; the generic rational orbit bound may lose the valuation of Y_1² instead. The collapsed z=0 residue was included in the count and excluded only from regular separation checks.

**Boundary and relevance to arithmetic trees.** If H=(x^4,y) and G is just the sign group, H is invariant but generic degree four instead of two, so the invariant-field hypothesis fails. Over Q_p with p==1 mod4, x=1 and a primitive fourth root of unity have identical first output and different sign orbits. The multiplicity correction for that chosen G cannot generally be applied. This separates invariance from generic orbit separation and prevents overclaiming on formal tensor symmetries. For a genuine finite symmetry reduction of a weighted arithmetic-tree phase, the exact field/certificate plus full resource residue realization suffices; arbitrary nongroup finite covers and sharp exceptional counting are still open. No unconditional formula-cost or fixed dyadic inference.



## Nongroup finite covers: synchronized anchor sheets and variable-multiplicity intrinsic density (24 December 2026)

**Overlap and literature audit at 4c349d4a33476e06762a37566b49b36e4f4bb587.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction, state/feasibility, critical precision, profinite lifting XXI, and this README's Smith slices, one-phase common-center/generic rational normalization, critical-value census, intrinsic birational parameter, finite invariant quotients and rational invariant-field certificates. The prior finite-group argument requires a fixed group multiplicity; arbitrary polynomial generically finite covers need not be Galois or have constant p-adic fiber cardinality. The following strict extension handles all integral polynomial H of full generic column rank with a common supplied parameter map, using a square anchor and integral algebra certificates to stabilize local sheet equivalence. Algebraic finiteness after localization and integrality in finite algebras are classical ([Stacks §10.36 finite and integral ring extensions](https://stacks.math.columbia.edu/tag/00GH), [§29.52 generically finite morphisms](https://stacks.math.columbia.edu/tag/02NV)). General p-adic area/metric density is prior ([Cluckers–Comte–Loeser](https://arxiv.org/abs/0910.0799), [Kulkarni–Lerario](https://arxiv.org/abs/1908.04775)). The explicit synchronized-sheet/tube residue estimate is the new deduction, not a claim to a general resolution or recurrence on arbitrary varieties.

**Setup and theorem.** Let H:Z_p^r -> Z_p^m, 1<=r<=m, be integral polynomial with a nonzero r-by-r Jacobian minor as a polynomial. Choose the corresponding r coordinates as a square anchor A:Z_p^r -> Z_p^r. Let g_i:D_i -> Z_p^r satisfy the previous integral polynomial or compact-open pole-free rational parameter-map hypotheses, S_i=g_i(D_i), and F_i=H o g_i. Write T_i=H^{-1}(H(S_i)) within Z_p^r, T=intersection_i T_i. Define
```
w(t)=min valuation of r-minors of J_H(t),
nu(t)=#{u in Z_p^r : H(u)=H(t)}.
```
There is a nonzero computable polynomial P(z) in anchor coordinates and a nonnegative integer C with these properties: outside P(A(t))=0, nu(t) is finite positive and each H preimage is regular. Define rho=integral_(t in T, P(A(t))!=0) p^-w(t)/nu(t) dmu_r(t). At each integer L>=1 take s=max(h0,L+C) (h0 the parameter source depth in the ambient critical-value theorem), k=3s. For precision N>=4s,
```
abs(p^(-rN) I(N)-rho) <= mu_r{t in Z_p^r : v_p(P(A(t)))>=L}.
```
Here I(N) counts common F_i output residues at mod p^N. In particular the preceding elementary sublevel estimate applied to nonzero integral P(A(t)), of degree D and top-form directional valuation W, gives <=min(1,D*p^(-ceil((L-W)/D))) if L>W. For large N take L=floor(N/4)-C; the normalized discrepancy is O(p^(-N/(4D))) when D>0, eventually zero for constant certificate of sufficiently small valuation. The limit rho uses actual variable p-adic fiber multiplicity, not algebraic generic degree, and is rational by semialgebraic integration: nu takes finitely many values on the open regular locus by the finite-fiber certificate below and each value-fiber condition is definable. This covers nonbirational, nongroup finite maps without a rational inverse. The field and true image domains must be as specified; no cost conclusion absent residue realization.

**Algebraic certificates for one common anchor.** Full generic rank of A in characteristic zero implies its coordinates algebraically independent (the differential rank would otherwise be smaller). Hence K(t)/K(A), K=Q_p, is finite algebraic. Use three types of certificates.

1. By the preceding ambient critical-value theorem applied to A, there is a nonzero integral polynomial P_A(z) with an identity p^c_A P_A(A(t))=Q(t)*det J_A(t), Q integral. This bounds the determinant valuation at *every* integral preimage of a given good anchor z by c_A+v(P_A(z)).
2. If P_i(t) is the product of critical-value certificate polynomials for all normalized charts of g_i, it is nonzero in the function field K(t). Take its minimal polynomial over K(A); its constant coefficient is nonzero. Clearing polynomial denominators and scalar p-denominators gives integral Q_i,j(z) with Q_i,0 nonzero and sum_j Q_i,j(A(t))*P_i(t)^j=0. Thus for integral t, v(P_i(t))<=v(Q_i,0(A(t))) whenever that numerator is nonzero. This transfers the bad-source-parameter test to the common anchor *uniformly over all its sheets*. P_i need not be invariant under any symmetry, and g_i may be lower-rank.
3. For each coordinate j of H consider the difference D_j=H_j(t)-H_j(u) on the pair equations A(t)=A(u). We need a nonzero integral polynomial B_j(z) such that every nonzero such difference at regular anchor z outside a denominator locus has v(D_j)<=v(B_j(z)). Each coordinate t_l is algebraic over K(A), hence satisfies a monic polynomial whose coefficients become regular after localizing the anchor polynomial ring K[z] by a single nonzero q(z). The source coordinate algebra after this localization is finite as a module, generated by products of powers below the monic degrees. The pair algebra on A(t)=A(u) is the tensor product of two such finite source algebras over the localized base, hence finite. Every D_j is therefore integral over that base (the elementary finite-module integrality theorem), so satisfies a monic polynomial f_j(X). Factor out its largest X^a power, and clear denominators/scalars in the remaining factor R_j(z,X) to make it integral with nonzero constant coefficient B_j(z). The identity D_j^a R_j(z,D_j)=0 holds on all pair solutions with q(z)!=0, including components with D_j identically zero. For D_j!=0 this gives B_j(z)=-D_j sum_{l>=1} R_j,l(z)D_j^(l-1), so the desired valuation bound follows. If the remaining factor is constant then D_j must vanish at those anchors, and its constant still supplies a valid certificate. This construction avoids falsely requiring all pair differences to be nonzero or taking a resultant that vanishes on a diagonal component.

Take P(z) the product of P_A, all Q_i,0, all B_j, and the nonzero base denominators (scaled integral). Any fixed scalar factors are included in the coefficient losses. Take C large enough to dominate c_A and the largest g_i critical certificate coefficient loss, including their fixed scalings. For good anchor z with v(P(z))<L, every above factor has valuation <L; every integral preimage has e=v(det J_A)<s and every P_i(t) with its g_i coefficient loss has valuation sum <s. All unequal H outputs in the same anchor fiber differ in some coordinate at valuation <L. These are exact finite certificates, computable over rational coefficients by field elimination, polynomial identities and determinant trick; no need to know every critical value or enumerate the whole fiber symbolically.

**Local sheets over a good anchor box.** Let W_z=z+p^k Z_p^r, k=3s, for good z. Goodness is constant on it. Every solution t of A(t)=z in Z_p^r has square derivative determinant valuation e<s. On t+p^s Z_p^r the adjugate-contraction argument from the ambient theorem makes A injective and its image exactly z+p^s J_A(t)Z_p^r; this contains W_z. In addition it gives inverse precision loss at most e on that chart: for two outputs differing modulo p^n with n>=s+e, the input difference is mod p^(n-e). This follows from the Taylor congruence metric as for the Smith chart, or by the isometry of the contraction-corrected linear coordinates. The determinant e and largest Smith exponent bound remain valid on the chart.

Distinct exact roots of A(t)=z are in distinct depth-s boxes, hence there are finitely many integral roots. For any u with A(u) in W_z, the determinant bound also holds at u. Apply the same contraction on u+p^s to correct its anchor to exactly z, giving a root t at distance valuation at least k-e>=2s. This root is unique in that source chart. Consequently the full integral preimage of W_z is a disjoint union of finitely many sheets U_a=A^{-1}(W_z) intersected with each root's depth-s box, each mapping bijectively onto W_z. Every parameter on a sheet coincides with its center root modulo p^(2s). Its membership in each S_i is constant on that sheet: by certificate 2, v(P_i(t))+c_i<s, so the previous ambient critical-value theorem makes membership constant at depth2s (including the negative answer if not feasible). This argument requires no uniform choices of external algebraic roots, only actual integral roots of an anchor fiber.

**Stable H-sheet equivalence and exact count.** At the center anchor z, partition the sheets by identical H values at their center roots. For z' in W_z, all sheet roots move by at least 2s digits, so H values move by at least 2s digits. If two center H values agree, the two H values at z' are equal mod p^(2s) and have the same anchor; certificate 3 forces equality exactly (any nonzero difference has valuation <L<=s). Conversely unequal center values remain unequal at all z' as their differing coordinate has valuation <L. The equivalence relation of sheets under H is therefore constant on the anchor box, and every equivalence class of nu sheets has exactly identical actual vector image over this box. The multiplicity nu(t) is their cardinal, not necessarily constant between different anchor boxes.

For approximate collisions when N>=k+s, if two vector outputs in W_z agree mod p^N, their anchors do too. Correct the second input inside its own sheet to the first anchor; inverse precision loss <=e<s ensures the correction loses at most s digits, and integral H moves by the same lower bound. The resulting two outputs at a common exact anchor agree mod p^(N-s), forcing equality by certificate 3. Thus distinct H-sheet classes cannot share a mod p^N vector residue. Also two different depth-k anchor boxes cannot coincide mod p^N. Good and bad anchors cannot collide at that precision because P is integral.

Within one sheet, the source subset is a union of depth-k parameter boxes since both the depth-s condition and anchor-depth-k membership are congruence conditions. On every such box the Jacobian metric gives exact count p^(r(N-k)-w(t)), as in the supplied-birational theorem: largest Smith exponent of J_H is <=e because it contains J_A as a row submatrix, and k>e. For two such source boxes in the same sheet, a collision mod p^N in H implies anchor collision mod p^N and hence input congruence mod p^(N-e)>=p^k, so their outputs are disjoint. It follows that the sheet image count normalized by p^-rN equals integral p^-w over that sheet exactly. All sheets in the same equivalence class have equal actual images, hence equal residue counts and integrals. Such a class contributes to the common F_i image exactly if every map has at least one S_i sheet in the class (different maps may choose different representatives). Then all its sheets belong to T. Sum the integrals over the class and divide by the class size nu. The exact joint count on all good anchor boxes, normalized by p^-rN, is thus exactly the good contribution to rho. Bad common residues come only from parameter points with v(P(A(t)))>=L. Their count divided by p^rN is at most that tube's Haar measure: it is a union of depth-N parameter boxes, and integral H maps every such box to just one residue. The bad part of rho is at most the same measure because p^-w/nu<=1. Their absolute difference is therefore bounded by the tube measure. This proves the estimate.

**Implementation-ready sheet census.** Enumerate good anchor boxes at depth k via P, and find all exact root boxes mod p^s by enumerating A-preimages mod p^k. The contraction theorem certifies every root box represented at this coarse precision has a unique exact center root. To classify H-equivalence it suffices to compare center values mod p^L (use approximate preimages mod p^k), because nonzero differences at same anchor have valuation <L and corrections lose <s digits. For input map membership test each root box representative mod p^(2s) via the earlier critical-value feasibility test, and use the complete class membership criterion above. Count any representative sheet of a good common class by its depth-k source Smith sums. Retain an explicit upper tube error for the bad anchors. This is an exact good-state count and rigorous approximation of the whole output count; no claim that finding every preimage at depth k is computationally inexpensive. It generalizes the previous rational inverse and group-multiplicity recipes, while avoiding an unsupported assumption that all p-adic sheets have algebraic generic multiplicity.

**Exact nongroup controls.** Consider f(x)=x³-x and two-parameter anchor A=(f(x),y), with two g_i the identity restricted to boxes distinguished by even versus odd representatives of x mod p, and unrestricted y. Take H=(f(x),y,f(x)y). The degree-three cover of f is generically non-Galois: its generic cubic has discriminant 4-27z², not a square in characteristic-zero K(z), and is irreducible by the degree of f, so no degree-three group quotient assumption applies. Here P_A=4-27z² from the elementary identity
```
4-27 f(x)^2=(3x²-1)^2*(4-3x²),
```
c_A=0; g_i certificates are one and pair differences are identically zero on equal-anchor pairs. Use L=floor(N/4),s=L,k=3L. At p=2,3,5,7,11,13 for N=4..13,4..8,4..6,4..5,4,4 respectively, enumerate x mod p^k above good anchor residues and group by x mod p^s. For every root sheet of determinant valuation e, the number of depth-k preimages of a fixed anchor residue is exactly p^e. All 4,778 sheet checks matched, and all 22 direct higher-depth counts of good common residues in f mod p^N matched the predicted coarse count times p^(N-k). The y coordinate simply multiplies the output count by p^N. For example modulo five the regular anchor class zero has three roots and the other attained regular classes one each; the two input boxes x=0,2 versus1,3 share the zero class despite having no common source point. The multiplicity correction accounts for all the roots without falsely requiring a single shared parameter.

For a second map with the same anchor take H'=(f(x),y,x²), which separates the generic same-anchor sheets. A direct pair-difference certificate follows from f(x)=f(u) and x!=u: if a=x+u,b=xu then b=a²-1 and z=a-a³. Writing D=x²-u² gives W=D²=a²(4-3a²). The three possible a² roots have elementary symmetric functions 2,1,z², hence the W values have sum2, pair-product sum1 and product z²(4-27z²). Thus
```
D² * ((D²)^3-2*(D²)^2+D²-z²(4-27z²))=0
```
for every same-anchor pair, including diagonals. Nonzero D then has valuation <=v(z²(4-27z²)), as in certificate 3. This makes the extra exceptional locus z=0 explicit. For the disjoint parity source boxes there is no generic common vector image, but at odd primes ±1 from different boxes can share (z,x²)=(0,1), giving a lower-dimensional overlap with free y. In the same 22 modular fixtures, every common residue of (f(x),x²) lay in the exceptional tube conservatively given by v(z*(4-27z²))>=L: all 12 common-residue checks matched. This reduced tube is valid in the fixtures because away from its mod-p zero locus distinct modulo-p roots are separated, and at higher L the direct comparisons verify the indicated test; the theorem itself uses the full certificate factor z²(4-27z²), which may give a wider tube. The result preserves lower-dimensional contacts instead of incorrectly treating vanishing intrinsic density as no actual solutions.

**Scope.** This removes birational, group quotient and fixed algebraic multiplicity assumptions for a common generically full-rank integral polynomial parameter H. It does not establish that unrelated parametrizations always share such a map, nor cover arbitrary restricted analytic maps with no algebraic relation certificate. Exact singular recurrence/next-dimensional count when rho=0 remains open. Weighted arithmetic-tree phase application requires the separate full resource-realization hypotheses. No fixed exponent or cost inference.



## Unrelated full-rank parameter maps: common projection and cross-sheet intrinsic census (24 December 2026)

**Overlap and literature audit at 0cafcadbeb4a0243a133a489ac514ded226c6f92.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction and state/feasibility maps, critical precision, profinite lifting XXI, and this README's one-phase global normalization, regular Smith slices, algebraic contact jets, critical-value census, rational boxes, birational/group and nongroup synchronized-anchor density theorems. The most recent nongroup proof still assumes F_i=H o g_i with a common H. Here remove that requirement for arbitrary polynomial maps of a common full parameter dimension (including genuinely different algebraic image varieties). The classical fact that generically finite maps become finite after localization is used as before ([Stacks §29.52](https://stacks.math.columbia.edu/tag/02NV)); common projection is a generic-rank argument, related to but weaker than finite Noether normalization ([Stacks §33.18](https://stacks.math.columbia.edu/tag/0CBG)). Classical p-adic metric geometry is prior ([Kulkarni–Lerario](https://arxiv.org/abs/1908.04775)). The strict extension is the simultaneous projection and cross-*map* sheet identity certificate giving an intrinsic overlap census and error, with no common-source parametrization, group, or common image relation assumed.

**Theorem.** Let F_i:D_i -> Z_p^m be finitely many integral polynomial maps, each extending to Z_p^r, all with the same parameter dimension r<=m and generic derivative column rank r. Each D_i is compact open, a finite union of whole residue boxes (empty domains give trivial zero). Let Y_i=F_i(D_i), Y=intersection_i Y_i, I(N) the count of common output residues mod p^N. For each i there is a nonnegative Smith weight w_i(t), the minimum valuation of r-minors of J_Fi(t) (infinity at rank drop), and on the good locus define nu_i(t)=#{u in D_i:F_i(u)=F_i(t)}. There is an integral invertible output change T in GL_m(Z_p), with integer entries, such that the first r coordinates A_i of T F_i all have nonzero generic determinant. There is a **single nonzero anchor certificate polynomial P(z)**, integer constant C>=0 (p-adic coefficient loss), and integer h0>=1 (common domain depth) with the following property. Put s=max(h0,L+C) for integer L>=1, k=3s, N>=4s. Define
```
rho_i = integral_(t in D_i, F_i(t) in Y, P(A_i(t))!=0)
           p^(-w_i(t))/nu_i(t) dmu_r(t).
```
The fiber multiplicity is finite and positive on this integration locus. For every i,
```
abs(p^(-rN) I(N)-rho_i)
 <= mu_r{t in D_i : v_p(P(A_i(t)))>=L}.
```
All rho_i therefore equal the same rho, and the smallest of these tube bounds can be used. In particular if D_i^*=deg(P(A_i))>0 then at large N, L=floor(N/4)-C gives error O(p^(-N/(4D_i^*))) using the previous elementary polynomial sublevel estimate. A constant good certificate gives an eventually exact leading count. The normalized limit counts intrinsic r-dimensional common volume even if m>r; rho can be zero when the actual intersection is infinite but smaller-dimensional. It is a rational semialgebraic integral as before. No common H or rational inverse, finite group structure, or identical algebraic image closure is assumed.

**Simultaneous projection.** For each F_i choose a fixed generic full-rank Jacobian value J_i over K=Q_p (a point where some minor is nonzero exists because nonzero polynomials do not vanish on an open box). For variable m-by-m T, determinant of the first r rows of T J_i is a nonzero polynomial in T's entries: one choice is a permutation placing independent rows first. Their finite product is nonzero over K. Substitute T=I+pX, with X integer-entry variable matrix; the substitution is an invertible affine change over K, so the resulting polynomial is still nonzero. Integer grid interpolation gives some integer X at which it is nonzero. Then det T is a p-adic unit since T==I mod p. This supplies a single admissible coordinate change, preserving every full-vector residue equality and every Jacobian Smith weight because T is integral unimodular over Z_p. One may search increasing grids to find it, checking the determinants exactly. No common coordinate minor is presumed to exist before this change.

**Cross-map certificate construction.** Write G_i=T F_i, A_i its first r coordinates. Each anchor is a dominant generically finite polynomial map by its nonzero square derivative. Let B=K[z]. For each i, localize by a nonzero q_i(z) to make the source coordinate ring a finite B-module, using monic equations of each parameter coordinate over K(z) exactly as in the preceding nongroup theorem. Take a common denominator q=product q_i. For every pair (i,j), including i=j, the pair algebra
```
K[t,u,1/q(z)]/(A_i(t)-z,A_j(u)-z)
```
is a finite algebra over B[1/q]. Each difference D_ij,l=G_i,l(t)-G_j,l(u) is integral over that base and has a monic polynomial relation. Factor the maximal pure power X^a from this relation and clear coefficients/denominators of the remaining factor to get an integral polynomial R_ij,l(z,X) with its constant term B_ij,l(z) nonzero, and identity D^a R(z,D)=0 over good anchor fibers. Hence every nonzero coordinate difference of outputs at the same anchor obeys v_p(D)<=v_p(B_ij,l(z)). When the remaining factor is constant, the difference must be identically zero on that good locus; no special diagonal exception is required.

For each A_i the previous ambient critical-value theorem gives nonzero integral P_i(z) and p^c_i P_i(A_i(t))=Q_i(t) det J_Ai(t) with integral coefficient function Q_i. Let P be the product of these P_i, B_ij,l and all nonzero localized denominators, scaled to integral coefficients. Choose C>=max c_i. At a good z with vP(z)<L all anchor preimages have determinant loss e<s, and every nonzero cross-map difference at that anchor has valuation <L. This is one simultaneous algebraic certificate covering all map pairs and all their local sheets, even if the image varieties differ.

**Exact cross-sheet state and proof of count.** On a good anchor box W=z+p^k Z_p^r with k=3s, every integral root of A_i(t)=z lies in a distinct depth-s chart within its own source. The square Smith contraction makes the anchor a bijection on its local sheet onto W, with inverse loss <=e<s; all roots above W are corrected to the center as in the preceding nongroup theorem. Since h0<=s, whether a sheet lies in D_i is determined by its center root. Retain only the admitted sheets. Partition this combined list of sheets from every map by equality of their center **full output** G_i(t), comparing mod p^L suffices by the pair certificate. That determines equality throughout W: roots move by at least k-e>=2s digits, so equal center outputs stay equal mod p^(2s), hence equal exactly by the certificate on the new common anchor. Different center outputs differ at valuation <L and remain distinct. Thus these cross-map equivalence classes are the exact common-output graph branches over W. A class contributes to the common image precisely if it contains an admitted sheet of *every* map, not necessarily with the same number of sheets in each map.

For approximate common outputs at depth N>=k+s, equal anchors mod p^N can be synchronized within the second sheet to the first exact anchor by inverse precision loss <s. Integral G_i then preserves enough digits (N-s>=L), and the cross-map certificate forces true equality at the aligned anchor. Consequently distinct classes do not overlap in output residues, distinct anchor boxes cannot overlap, and no bad anchor can overlap a good box. Within one admitted sheet, partition source into depth-k boxes. The Taylor/Smith metric proof gives count p^(r(N-k)-w_i) for each box: largest Smith exponent <=anchor determinant valuation e<s, so the linear term dominates the remainder, and w_i is constant on the box. Different boxes of the same sheet cannot collide at depth N because anchor inverse loss <=e. Thus that sheet's normalized output count equals its integral of p^-w_i exactly.

Choose any one map i as reference. Within a common cross-map class, if it has nu_i sheets from map i then each has the identical image, and integrating over their union with weight 1/nu_i counts it once. No other sheets of map i supply that same exact output, since its anchor is fixed and equality class accounts for all admitted sheets. Summing over good boxes/classes gives exactly the good-parameter contribution to rho_i and the exact good common residue count. Every remaining common residue has only bad-anchor representatives, hence its normalized count is at most the bad-source measure for the chosen map i: P(A_i(t)) is integral polynomial, the bad set is a union of depth-N residue boxes, and every such source box produces at most one output residue. The omitted integral is also at most this measure. Taking the absolute difference proves the estimate for any reference map. Since each P(A_i) is nonzero by dominance, the bad measure tends to zero by the earlier degree sublevel bound. The equality of all reference-map integrals follows from their convergence to the same counts. This is a variable within-map multiplicity correction, not multiplication by a generic algebraic degree or an assumption of shared parameter values.

**Algorithm and rational-chart extension.** For each good anchor at depth k, solve each anchor equation mod p^k and deduplicate roots mod p^s, discard inadmissible boxes (domain h0), evaluate G_i mod p^L and classify by equal vectors, and sum a reference sheet's exact depth-k Smith sums for every class with all map labels. This uses only finite congruence data; exact algebraic roots are not required (the contraction theorem validates each represented root). Bad-anchor measure bounds the unresolved count; it does not guarantee cheap preimage solving.

The proof also works for a finite family of **normalized rational charts** with unit denominators from the earlier pole-free rational theorem. Apply the simultaneous projection across every chart, and use the localized rational coordinate rings (invert denominator product on each source). Over K(z) the parameter coordinates and these inverses are algebraic; localize a further common q(z) so every such generator is integral over K[z,1/q]. The resulting finite pair algebras include the rational coordinate differences, so the identical monic relation and clearing argument applies. The chart-normalized rational Taylor expansion and congruence preservation proved previously provide the same square and rectangular Smith estimates. Treat the finite charts for one original map as disjoint source copies, and count its multiplicity across all of them. The integral defining rho_i is the sum of its chart-coordinate integrals with that multiplicity, and the bad-source bound is the sum of chart tube volumes (rational polynomial denominators on a chart are units, or clear a bounded unit denominator, so the same nonzero polynomial sublevel estimate applies). Thus arbitrary integral-output pole-free rational maps of full generic column rank on compact-open r-dimensional domains are included after certified normalization. This is not an ambient inequality for different ranks, nor a theorem on arbitrary restricted analytic maps without an algebraic certificate.

**Exact unrelated-map fixtures.** Let f(x)=x³-x, g(u)=u²+u, F_1=(f(x),y,f(x)y), F_2=(g(u),v,g(u)v), and restrict the first source coordinate to even representatives modulo p in map1 and odd in map2, leaving second coordinate free. The common anchor is first two output coordinates. The critical polynomials are P1(z)=4-27z², P2(z)=1+4z, with identities P1(f)=(3x²-1)^2(4-3x²), P2(g)=(2u+1)^2. The third-coordinate difference at equal anchors vanishes, despite distinct parametrizations of degrees three and two. Use L=floor(N/4),s=L,k=3L. For p=2,3,5,7,11,13 at depths N=4..13,4..8,4..6,4..5,4,4 respectively, enumerate both sets of x mod p^k above anchor residues with v(P1 P2)<L, group by source mod p^s, and count admitted sheets. At fixed center anchor each root box with determinant valuation e contains exactly p^e such preimages. All 9,150 individual sheet checks matched. All 22 direct common good-anchor counts mod p^N matched the coarse predicted count times p^(N-k); free second coordinate gives an additional p^N vector-residue factor.

Change F_2's last coordinate to g(u)v+g(u), while keeping F_1 fixed. Now at a shared anchor the third-coordinate difference is minus the first anchor coordinate z, with cert B=z. Distinct image varieties meet in the lower-dimensional z=0 fiber, not in a positive r-volume set. In the same modular tests all ten observed common first-coordinate residues for this pair were at z=0 mod p^N and therefore in the exceptional tube. This gives a concrete zero-intrinsic-density yet possible actual-contact example. Finally F_1(x,y)=(x,y,0,0) and F_2(u,v)=(0,0,u,v) on full boxes have no common coordinate choice of rank-two minor at all. Use output transform first two coordinates Y1+Y3,Y2+Y4 and retain Y3,Y4 as the remaining two; determinant is one. Both anchors now identity, their cross differences are x and y in the last coordinates, and their common residues consist of the origin at every precision. This verifies why a generic simultaneous coordinate projection, rather than trying only the original output coordinates, is essential.

**Boundary and applicability.** The common r assumption is on the full generic parameter rank, not just on the ambient output dimension or a guessed intersection dimension. Different source ranks, excess source fibers, and the sharp next leading term when rho=0 require separate work. For general weighted arithmetic-tree phase interfaces, the result removes a common-parameter restriction once each rational full-rank phase chart and its actual residue realization have been supplied. No literal-one lower bound is inferred from counting alone; no fixed numerical exponent was tested. The main outstanding geometry issue is now lower-rank/singular strata and mixed source dimensions, not generic equal-dimensional unrelated maps.



## Singular monomial-graph overlap: fractional covers, optimal faces and repeated recurrence roots (24 December 2026)

**Overlap and literature audit at 7e9b6cca1387a12d0b161fd7aec3c61464db0725.** Checked THEORY.md, both indexes, structural-divisibility/reconstruction, state/feasibility, critical precision, profinite lifting XXI, this README's singular monomial **one-parameter** curve counts, common-center simple-root recurrences, critical-value density and cross-sheet full-rank census. Those results control the leading regular contribution, but the lower-rank overlap when its coefficient is zero remains open in general. The present explicit graph family classifies the entire singular residue count using weighted lattice cones. Classical ingredients: the Igusa zeta/Poincare identity and rationality ([Denef, Report on Igusa's local zeta function](https://www.numdam.org/article/SB_1990-1991__33__359_0.pdf)); computation for Newton polyhedra ([Denef–Hoornaert](https://doi.org/10.1006/jnth.2000.2606)); rational generating functions of lattice cones ([Barvinok–Woods](https://arxiv.org/abs/math/0211146)). These results are prior, and the monomial valuation computation recovers their elementary special case. The structural synthesis here identifies the fractional covering optimum and optimal-face dimension as the exact exponential and polynomial orders of a phase-overlap census. It also provides a decisive counterexample to transferring the earlier simple-root recurrence and actual-dimension normalization to multi-phase singular contacts. No new claim to general Igusa rationality or an integer-cost bound.

**Monomial graph overlap.** Let A be a finite nonnegative integer matrix with r columns and at least one row, every row nonzero. For each row a_i write f_i(x)=product_j x_j^(a_ij). On Z_p^r consider the two full-rank polynomial graphs
```
F_0(x)=(x,0,...,0), F_1(x)=(x,f_1(x),...,f_m(x)).
```
Their common output residue count I(N) is exactly the number of x mod p^N with all f_i(x)==0 mod p^N: the first coordinates force the same residue, and the last output coordinates must vanish. The actual common image is the union of coordinate subspaces where the coordinates set to zero meet the support of every row. Let h_min be the smallest cardinality of such a hitting set. Its actual dimension is r-h_min. Define the fractional valuation covering polyhedron and optimal face
```
P={v in R^r : v>=0, A v>=1},
tau=min_{v in P} sum_j v_j,
F={v in P : sum_j v_j=tau}, d=dim_affine F .
```
P is nonempty (all coordinates one works), tau positive rational, F compact nonempty rational polytope. A 0/1 hitting set gives a feasible covering vector, so tau<=h_min. Then at fixed p,
```
I(N)=Theta(N^d * p^((r-tau)N)).
```
The constants depend on A,p, not N. The count has a rational generating function, and after restriction to finitely many precision residue classes each such count is eventually an exponential-polynomial sequence. Its leading degree on *every* residue class is d, with positive leading coefficient and common exponential exponent r-tau. Thus a polynomial factor is genuinely required when d>0; the exponent can strictly exceed the actual dimension r-h_min when the optimal fractional cover is nonintegral or an exponent exceeds one.

**Proof of sharp order.** Under normalized Haar measure on Z_p^r, the coordinate valuations v_j are independent geometric random variables with probability (1-1/p)p^-v for v>=0; zero coordinates have Haar measure zero and do not have to be separately counted in the volume. The modular condition is the entire congruence cylinder, so with q=1/p the exact formula is
```
p^(-rN) I(N) = (1-q)^r sum_{v in Z^r_{>=0}, Av>=N} q^(sum v_j).
```
The minimum cost on NP is Ntau. For the upper bound, a pointed rational polyhedron is the convex hull of finitely many vertices plus the conical hull of finitely many extreme rays. All rays of P have nonnegative coordinates and thus strictly positive sum for a nonzero ray. Fix a vertex f_0 of F. For any v in NP with sum v<=Ntau+j+1, write v as N times convex weights of P's vertices plus nonnegative ray terms. Replace each nonoptimal vertex by f_0 and remove all ray terms. The resulting point lies in NF. The norm distance between it and v is at most a fixed constant times the cost excess j+1: use the maximum ratio distance-to-f_0 divided by positive objective gap for nonoptimal vertices and ray norm divided by objective increment for rays. Hence the integer points in this shell lie within a tube of radius O(j+1) of NF. Cover NF by O((N+1)^d) bounded-radius balls using a grid in its affine span; the tube contains at most O((N+1)^d (j+1)^r) integer points because every enlarged ball does. Summing their weights p^(-Ntau-j) over j>=0 yields O(N^d p^-Ntau).

For a lower bound, choose Omega(N^d) points in NF separated by a fixed sufficiently large distance (a d-dimensional simplex of positive volume inside F gives such a grid). Round each coordinate upward. Since A has nonnegative entries, the rounded integer points remain feasible for Av>=N; their sums are <=Ntau+r. Separation ensures their roundings are distinct. Their contributions give Omega(N^d p^-Ntau). For d=0 use the single rounded minimizer. This proves sharp two-sided order without any assumptions of smoothness or no carries in the original modular problem.

**Exact rational recurrence.** Form the pointed rational cone C={(v,N): v>=0,N>=0, Av>=N}. Use integral primitive rays and a finite triangulation by simplicial cones, with inclusion-exclusion on their face intersections. In a simplicial cone every lattice point decomposes uniquely into a lattice point of a half-open fundamental parallelepiped plus nonnegative integer multiples of its primitive rays, in the lattice of its span. Its weighted generating term is a finite sum of numerator monomials divided by factors (1-q^(sum v_ray) z^(N_ray)). Rays with N_ray=0 have positive cost and give only nonzero constant denominator factors under specialization. This proves rationality of sum_N p^(-rN) I(N)z^N, and substituting z=p^r X gives rationality of the original I(N) series. This is an implementable exact computation from the input exponent matrix (triangulation plus bounded lattice enumeration; no claim to uniform polynomial time). Every possible pole is a root of unity times a positive real power of p, since the denominators have the form just displayed. Choose L a common multiple of positive ray N-coordinates in the finite decomposition. Partial fractions then give eventual polynomial combinations of positive real bases raised to j on N=N0+Lj (with integer bases for I after clearing rational exponents via L). By the proved upper/lower Theta order, each such phase has largest active exponential base p^(L(r-tau)) and its polynomial coefficient has degree exactly d and positive leading coefficient. Indeed a larger base or degree contradicts the upper bound, a smaller base/degree contradicts the lower bound at all sufficiently large N in that phase. This explains why repeated characteristic roots appear precisely when a positive-dimensional active optimal face contributes a polynomial leading factor. It does not require computing all subleading poles to identify the dominant order.

**One monomial: exact pole multiplicities.** For a single row a=(a_1,...,a_r) with all a_j>0, the valuation of f is W=sum a_j v_j. Its probability generating function is B(z)=product_j[(1-q)/(1-q z^(a_j))]. Summing the finite geometric series from N=0 to W gives exactly
```
sum_{N>=0} p^(-rN) I(N) z^N = (1-z B(z))/(1-z).
```
This is the classical monomial instance of the Igusa zeta/Poincare relation; the apparent z=1 singularity is removable. At a pole of B its numerator after combining terms is -z(1-q)^r, which is nonzero, so no pole multiplicity cancels. Thus the recurrence roots for I(N) are the reciprocals of those poles after substituting z=p^r X. For each distinct weight a_j, its roots have a different absolute value from other weights; its multiplicity is the number of times that weight occurs. The largest weight M determines tau=1/M, and if M occurs m times then d=m-1, agreeing with the general optimal-face theorem. After step M the dominant root p^(rM-1) has multiplicity m in each phase. Root simplicity holds for the single-monomial graph family only if the relevant weights are distinct, not in general. With all a=1 the elementary negative-binomial tail gives the exact count for N>=1
```
I(N)=p^((r-1)N) * sum_{j=0}^{r-1} binom(N+j-1,j) (1-1/p)^j.
```
For proof, interpret the tail as at least N failures before the r-th success in Bernoulli trials, or expand the rational generating function above; equivalently the count of failures before the r-th success has distribution binom(n+r-1,r-1)(1-q)^r q^n. At r=2 this becomes I(N)=p^N(1+N(1-1/p)). The actual intersection of the full-rank graphs (x,y,0) and (x,y,xy) is the union of the two coordinate axes, of dimension one, yet its common modular count divided by p^N diverges linearly. This is a concrete obstruction to a finite intrinsic density at the actual overlap dimension when the parameter-image dimension is larger, and to extending the one-phase simple-root recurrence blindly. The preceding full-rank multi-sheet theorem gives zero density when normalized by p^(2N), entirely consistently.

**Fractional exponent example and exact controls.** For three monomial constraints xy,xz,yz, the actual zero set is the union of the three axes (h_min=2,dimension1). The fractional cover optimum is unique at (1/2,1/2,1/2), tau=3/2,d=0, giving I(N)=Theta(p^(3N/2)), with phase dependence from half-integrality. Thus no normalization only by actual dimension can be generally correct even without repeated leading roots. For weighted constraints x²y and yz², the optimal face is the segment x=z=(1-y)/2,0<=y<=1, tau=1,d=1, giving Theta(N p^(2N)).
Independent finite controls use truncated valuations 0<=v_j<=N, each weighted by (p-1)p^(N-v_j-1) for v_j<N and 1 for v_j=N. Sum products of weights over Av>=N. The matrices checked were [[1,1]], [[2,1]], [[2,2,1]], [[1,1,1]], triangle [[1,1,0],[1,0,1],[0,1,1]], [[1,1,0],[1,0,1]], and [[2,1,0],[0,1,2]]. For p=2,3,5 and N=1..5,1..3,1..2 respectively all 70 direct modular tuple counts matched the valuation sum. Further exact bucket evaluations at N=20,21,30,31, normalized by the predicted exponential and polynomial order, showed the expected bounded phase behavior. At p=2, triangle ratios at these depths were 2.498535,2.473838,2.499954,2.474841; for (2,2,1) they were .412512,.387233,.400000,.376363. These are finite controls, not the proof of asymptotic existence. No numerical integer-complexity targets were used.

**Transfer boundary.** If a weighted arithmetic-tree phase-interface graph imposes simultaneous monomial vanishing constraints in independent integral parameters with the identity output coordinates retained, the LP and count apply exactly. For general polynomial cancellation the valuation cone can have extra residue classes or inequalities; one may use resolution or a certified local monomial atlas, but must retain its Jacobian and resource-realization data. This is a precise singular-state family absent from the generic regular-sheet count, not a universal cost lower bound or full singular recurrence result.


## Mixed-dimensional image intersection: finite anchor base change and relative regularity (24 December 2026)

**Overlap and literature audit at 272c33a20d5eebd76d946b8f50c0d13968fcebe0.** Checked THEORY.md, both topical indexes, state/feasibility, structural-divisibility/reconstruction, critical precision, profinite lifting XXI, and this README's ambient critical-value, common nongroup cover, unrelated equal-rank cross-sheet, and singular monomial-graph overlap theorems. Earlier equal-rank synchronization requires every map to have the same number of full-rank parameters; the ambient critical-value theorem alone cannot certify membership in a higher-dimensional image of positive codimension. The new synthesis uses a finite algebra **base-changed to the reference parameters** and the existing anchor norm transfer. It proves a relative regularity theorem for different source dimensions, not a general singular-stratum theorem. Classical algebraic inputs are finite localization for generically finite maps and finite-module integrality/base change ([Stacks, generically finite morphisms](https://stacks.math.columbia.edu/tag/02NV), [integral and finite morphisms](https://stacks.math.columbia.edu/tag/01WG)); p-adic metric density is established theory ([Cluckers–Comte–Loeser](https://arxiv.org/abs/0910.0799)). The explicit relative lift, projection-dependent hypothesis and effective residue error are the new deductions.

**Setup.** Let F_i:D_i -> Z_p^m be integral polynomial maps on compact-open domains D_i in Z_p^(r_i), with full generic column rank r_i. Let F_0 be a reference of minimum dimension r=r_0>=1; r_i may differ. All domains are unions of boxes of a common finite depth h0. Choose for each map an integral linear projection pi_i to r_i coordinates such that A_i=pi_i F_i is a dominant square anchor (the earlier simultaneous integral unimodular projection argument permits a single common output coordinate system, but different projections also suffice). Integral linear projections preserve residue congruences. Write K=Q_p and z_i(t)=pi_i F_0(t).

For each i>0 choose a nonzero localization denominator q_i(z) such that K[u,1/q_i(A_i(u))] is integral finite over K[z,1/q_i(z)] through z=A_i(u). Also choose the square critical-value certificate of the earlier theorem:
```
p^c_i P_i(A_i(u)) = Q_i(u) det J_Ai(u)
```
with integral polynomials P_i,Q_i and P_i nonzero. The hypothesis is **relative avoidance**:
```
(q_i P_i)(z_i(t)) is not identically zero in K[t] for every i>0.
```
For a same-dimensional reference and target, choose projections for which both anchors are dominant, and this condition is automatic. For larger r_i, dominance of A_i alone is not enough. A reference lying entirely over a critical or localization divisor may violate it. No assumption of transverse images, shared parameters or equal image varieties is made.

**Theorem.** There is a nonzero integral polynomial P(z) on the reference anchor and an integer C>=0, effectively obtainable from exact algebraic certificates when coefficients and field operations are computable, such that with s=max(h0,L+C,1), k=3s, N>=4s, L>=1, the common modular-image count I(N) obeys
```
abs(p^(-rN) I(N)-rho) <= mu_r{t in D_0 : v_p(P(A_0(t)))>=L},
rho = integral_(t in T, P(A_0(t))!=0) p^-w(t)/nu(t) dmu_r(t),
T = {t in D_0 : F_0(t) belongs to every F_i(D_i)},
w(t) = minimum valuation of r-minors of J_F0(t),
nu(t) = #{u in D_0 : F_0(u)=F_0(t)} .
```
Here nu is the reference map's actual positive finite multiplicity on the good locus; there is no factor from the dimensions or fiber degrees of the other maps. The integral and normalized count converge as L grows with N as in the earlier full-rank theorem. The explicit degree/tube bound applies to nonzero P(A_0(t)); for degree D>0, top-form directional valuation W and L>W, the error is at most min(1,D p^-ceil((L-W)/D)). In particular the count is O(p^(rN)); if rho>0 its sharp leading exponent is r. If rho=0 the result is only an effective upper bound, not sharp identification of the lower singular exponent.

**Relative difference certificate.** The reference self-pair difference, reference determinant and domain-sheet certificates are those of the preceding nongroup theorem. For a target i>0, use the finite anchor algebra over K[z,1/q_i]. Base-change it by z=z_i(t) to K[t,1/q_i(z_i(t))]; the hypothesis makes this a localization of a polynomial domain, and the resulting algebra
```
K[t,u,1/q_i(z_i(t))]/(A_i(u)-z_i(t))
```
is still finite as a module. Each coordinate difference D_ij=F_i,j(u)-F_0,j(t) is integral over this base. Choose its monic equation, remove the largest X^a factor, clear the localization and scalar denominators of the remaining polynomial R_ij(t,X). Then
```
D_ij^a R_ij(t,D_ij)=0,   B_ij(t)=R_ij(t,0) != 0
```
as a relation on all anchor-aligned pairs outside the localization divisor. At integral inputs with D_ij!=0, integrality of the other coefficients gives v(D_ij)<=v(B_ij(t)). This removes generic diagonal/zero components rather than asking for a nonvanishing ordinary resultant. It works even when the larger-dimensional image contains the entire reference image, and also when no generic reference point is feasible.

Multiply all integral-scaled B_ij(t), q_i(z_i(t)), P_i(z_i(t)) into one nonzero integral polynomial B(t). Transfer its valuation to the reference anchor as in the preceding common-cover theorem: since K(t)/K(A_0) is finite, B satisfies a polynomial equation over K(A_0) with nonzero constant coefficient. Clear denominators to obtain integral coefficients R_j(A_0(t)) and nonzero R_0(z). Whenever R_0(A_0(t)) is nonzero, B(t) is nonzero and v(B(t))<=v(R_0(A_0(t))). Let P be the product of R_0 and the reference self-pair/determinant certificates and any reference localization denominator, with integral scalings. Choose C to absorb the fixed losses in the critical identities. Therefore at a good reference anchor v(P)<L every reference sheet has nonzero B(t), all its constituent valuations are <L, and **all integral target preimages of its projected output** have anchor determinant loss <s. Nonzero target-reference differences at an aligned target anchor have some coordinate valuation <L. This single reference-anchor certificate makes the good/bad partition saturated across reference sheets; testing B on one representative without the transfer would not in general suffice.

**Relative lift and local membership.** If t is good, and a target output F_i(u) is congruent to F_0(t) mod p^N, their projected anchors agree at that precision. In fact a depth-2s agreement suffices. Since P_i(z_i(t)) has valuation <L, at the nearby anchor A_i(u) it has the same valuation by integrality. The square Smith contraction from the earlier theorem on u+p^s Z_p^(r_i) corrects u to u' with A_i(u')=z_i(t), losing <s digits. This stays in D_i, and full outputs now differ by valuation at least s>=L. The relative difference certificate forces exact equality of every coordinate. Thus approximate high-dimensional target membership at sufficient precision is equivalent to true membership at a good reference point. No lifting of a deficient rectangular derivative is used; only a full-rank square anchor is inverted.

If t,t' are good reference parameters congruent mod p^(2s), the same argument applied to a target preimage of F_0(t) corrects it to a preimage of F_0(t'). Domain membership is preserved and all loss bounds hold at the new alignment. The reverse implication follows by exchanging t,t'. Hence target membership is constant on each reference anchor sheet over a good depth-k anchor box (its reference parameters are congruent mod p^(2s)). Across reference sheets with identical full output, membership agrees trivially. The complete reference self-sheet partition and separation of distinct classes at depth N>=4s are already proved in the common-cover theorem. Retain the admitted classes for which every target membership test succeeds. The count of normalized good output residues is exactly the sum of each retained reference class's Smith integral divided by its reference multiplicity, by the previous proof. No false approximate intersections with a bad reference anchor are possible, as that anchor is itself an integral projected output. Remaining common residues are bounded by the bad-reference source measure; the excluded integral is bounded by the same measure because p^-w/nu<=1. This proves the error estimate. For a finite implementation enumerate reference root boxes mod p^k, classify reference outputs via their self-pair certificate, and for each good class test target membership mod p^(2s), using the corrected reference root mod p^(2s). All positive and negative tests are certified by the lift, not a search over unspecified exact roots.

**Explicit mixed-rank fixture.** Use the following integral maps on full boxes, with ambient dimension three and source ranks 1,2,3:
```
F_0(t)=(t,t²,0)
F_1(u,v)=(u²,v,v-u^4)
F_2(a,b,c)=(a³,b,c).
```
For F_1 take the first two coordinates as anchor, for F_2 take the whole output. Both q_i=1 from the monic equations. The critical certificates can use P_i(z)=z_1, c_i=v_p(2) or v_p(3), since the anchor determinants are 2u and 3a², respectively. The remaining target-coordinate differences vanish exactly on the anchor-aligned reference pairs. The common set is exactly the sixth powers parametrized by t: if t=y²=z³ is nonzero then t=(y/z)^6, and its sixth root has nonnegative integral valuation. Conversely every sixth power satisfies both conditions, as does zero. In this fixture we can use P(t)=t directly for both tests and C=max(v_p(2),v_p(3)). The reference has w=0 and nu=1. If U_6(p) is the Haar fraction *within the unit group* consisting of sixth powers, the density is (1-1/p) U_6(p)/(1-p^-6); for p odd U_6=1/gcd(6,p-1) times p^-v_p(6), and for p=2 U_6=1/4 from the unit decomposition C2 times Z_2. This is distinct from either independent square or cube density.

The good residue count for v(t)<L is exactly the sum, over j=0,6,12,... with j<L, of the unit sixth-power image cardinality mod p^(N-j). For p odd this cardinality is phi(p^n)/gcd(6,phi(p^n)); for p=2,n>=3 it is [2/gcd(6,2)]*[2^(n-2)/gcd(6,2^(n-2))], with n=1,2 handled directly. Independently construct sets of squared and cubed residues mod p^N and intersect, and compare both this formula and the good depth-k count times p^(N-k). At p=2,3,5,7,11,13 use respective depths N=8..16,8..10,4..7,4..6,4..5,4, with L=floor(N/4)-C. All 22 comparisons match. E.g. p=11,N=5 yields 73,205 good residues and 73,206 total.

Replace the last coordinate of F_1 by v-u^4+u². The relative difference at aligned anchors equals t, so take B(t)=t. Then every common residue has t=0 modulo p^N; the 22 same-depth tests have precisely this single exceptional residue and zero good count. This gives an example of different image varieties with zero reference density. For a noninjective reference, instead take F_0(t)=(f(t),f(t)²,0), f(t)=t³-t, retaining the original two target maps. The reference anchor is f, with P_ref(z)=z(4-27z²); the determinant identity is 4-27f(t)^2=(3t²-1)^2(4-3t²). Enumerate the cubic image and common square/cube sets at the same depths, compare good count with depth-k scaling, and verify each admitted reference center root class mod p^s has precisely p^e representatives mod p^k with e=v(3t²-1). All 22 coarse/fine counts and 831 root-sheet checks match. Some primes have zero good classes under this conservative certificate, so no sharp singular-density estimate follows from those cases.

**Scope boundary.** With F_0(t)=(0,t,0) and F_1(u,v)=(u²,v,u³), every integral preimage of the reference has u=0, and every rank-two minor of the larger map vanishes there. Any critical-value polynomial for any admissible projection must vanish identically on the projected reference by its determinant identity. The theorem therefore deliberately does not cover this relative singular intersection, even though the true intersection is easy in this example. A resolution/stratification with a controlled fiber valuation and local Jacobian is needed there. The mixed-rank theorem applies to distinct phase-interface maps from weighted trees only after their full-rank parameter models and actual attainable source domains are supplied. It gives a common residue census, not an intrinsic literal-one cost or dyadic certificate.


## Exact singular leading constants via transverse lattice cones (24 December 2026)

**Overlap and literature audit at b489a6aea7486d90ab1b7bd135d38c115c50f03a.** Checked THEORY.md, both indexes, canonical state/feasibility and structural-divisibility maps, critical precision, profinite XXI, and the preceding monomial-graph fractional-cover, rational recurrence, mixed-dimensional regularity and one-phase contact sections. In the monomial-graph theorem the prior sharp order is Theta(N^d p^((r-tau)N)); no general leading coefficient was computed. The following strict extension gives every leading constant and an error, with period controlled by the quotient of the optimal affine face. The classical background is the rational Newton-polyhedron method for local zeta functions ([Denef–Hoornaert](https://doi.org/10.1006/jnth.2000.2606)) and rational lattice-point generating functions ([Barvinok–Woods](https://arxiv.org/abs/math/0211146)); the latter explicitly handles projections in fixed dimension. We use elementary fixed-polytope lattice discrepancy and cone decomposition, not a claim to a new general local-zeta rationality theorem. The new deduction is the volume-times-transverse-coset formula in the phase-overlap framework, with exact simpler fixtures and period information. General polynomial cancellation is not included absent an actual monomial atlas.

**General weighted lattice-tail theorem.** Let P={v in R^r : Bv>=b} be a nonempty full-dimensional rational polyhedron, ell a rational linear functional strictly positive on every nonzero recession direction, and 0<q<1. Suppose the minimum tau of ell on P is finite and achieved, with compact optimal face F, affine dimension d. The assumption on recession directions ensures the compactness when the minimum is finite. Consider
```
S_N = sum_(v in NP intersect Z^r) q^ell(v),  N>=1.
V = linear span(F-F),   Lambda=V intersect Z^r,
pi:R^r -> R^r/V,   L=pi(Z^r).
```
V is rational, Lambda is saturated and L is a full lattice in the quotient. Normalize d-dimensional volume in V by giving a Lambda fundamental cell volume one (volume of a point when d=0 is one). Choose f in relative interior F; the point y0=pi(f) is rational and independent of f. It has ell(y0)=tau, where ell descends to the quotient because it annihilates V. Let I be the inequality indices tight throughout F. Their rows B_i annihilate V, so define the transverse rational cone
```
K = {w in R^r/V : B_i w>=0 for every i in I}.
```
The covectors in this expression are the descended rows. Let M be any positive integer with M y0 in L. Define, for N congruent to j mod M,
```
C_j(q) = vol_Lambda(F) * sum_(w in K intersect (L-j*y0)) q^ell(w).
```
Then every C_j is finite and strictly positive, and
```
q^(-N*tau) S_N = C_j(q) N^d + O((N+1)^(d-1))   (d>=1).
q^(-N*tau) S_N = C_j(q) + O(q^(epsilon*N))        (d=0)
```
for some epsilon>0 in the latter case. Constants depend on P,ell,q, not N. This is a sharper phase period for the leading coefficient than an arbitrary lcm of all integer ray heights in a full rational recurrence. The period may divide M; no claim that M is always least. For rational q,ell integral on Z^r, q^(j*tau) C_j(q) is rational and computable by rational cone enumeration and rational normalized volume. For rational ell one may clear its denominators first.

**Proof: quotient positivity and lattice fibers.** Every active B_i annihilates V because it is constant throughout F. For each nonzero w in K, choose a lift a in R^r. At f, every inactive inequality has positive slack, so f+epsilon*a belongs to P for all sufficiently small positive epsilon. Hence ell(w)>=0 by minimality. If equality held, that point would lie in F, forcing w=0, a contradiction. Thus ell is strictly positive on K minus zero; compactness of its intersection with the unit sphere gives ell(w)>=c||w|| for a constant c>0. Full-dimensional P also makes K full-dimensional in the quotient: the projected direction from f toward an interior point is strictly positive on all nonzero active descended rows (ignore tautological zero rows). Thus every lattice coset L-j y0 meets K, by translating along an interior rational direction and rounding with bounded lattice error. Positivity and convergence of the sum follow immediately.

For each integer v in NP, the projected offset w=pi(v)-N y0 lies in K and in L-N y0, and ell(v)=N tau+ell(w). Conversely fix one such offset. Choose any linear right inverse a(w) of pi, bounded in norm by a constant times ||w||. The affine fiber above N y0+w has the form N f+a(w)+V, and its integer points, before imposing inequalities, form a translate of Lambda because the projected point belongs to L. For active inequalities the required condition is exactly w in K. For each inactive row let delta_i=B_i f-b_i>0. Writing a point as N f+a(w)+u, u in V, the remaining inequalities are
```
B_i u >= -N delta_i-B_i a(w).
```
The centered face F-f in V is exactly the polytope given by B_i u>=-delta_i over those inactive rows. Choose a fixed A>=0 such that |B_i a(w)|<=A||w|| delta_i for every inactive row (take any positive A when there are none), and set alpha=A||w||. When N>=alpha, the fiber slice in V lies between (N-alpha)(F-f) and (N+alpha)(F-f); the upper containment also holds when N<alpha. This is a direct inequality sandwich independent of the lattice translate or the chosen lift. Consequently, for each fixed w in the phase coset, its integer-point count L_N(w) is vol_Lambda(F) N^d+O((N+1)^(d-1)(||w||+1)) for bounded w, and uniformly for N>=alpha it differs from vol N^d by at most
```
O((N+alpha+1)^(d-1)(alpha+1)).
```
For justification in d>=1, a fixed d-dimensional rational polytope dilated by t and intersected with any translate of Lambda has count vol*t^d+O((t+1)^(d-1)): compare the union of fundamental cells to the polytope, bounding their symmetric difference by a fixed-radius neighborhood of the finitely many facets. The same uniform bound works at t=0. The two dilate counts sandwich the fiber count, and the binomial expansion bounds their volume differences. For d=0, the fiber lattice is a singleton and both bounds show L_N(w)=1 whenever N>=alpha; it is always 0 or1.

Now sum
```
q^(-N*tau) S_N = sum_(w in K intersect (L-j*y0)) q^ell(w) L_N(w).
```
For N>=alpha, the error series is O((N+1)^(d-1)) by ell(w)>=c||w|| and the polynomial lattice-ball count in the quotient. For N<alpha, the upper sandwich gives L_N(w)=O((N+alpha+1)^d), so the omitted weighted tail is exponentially small in N (absorb its polynomial factor in a smaller positive exponential exponent). The same tail estimate for d=0 proves the displayed exponential remainder. This yields both formulas without an exchange of unbounded limits justified only heuristically.

**Exact computation of the coefficient.** Work in any integral basis of L and represent the rational vector j y0; the sum over K intersect (L-j y0) is q^(-j*tau) times the ordinary lattice generating function of the translated rational cone K+j y0, specialized by X^ell with X=q. One elementary construction homogenizes this translated cone at height one, triangulates its pointed rational cone by integer rays and uses fundamental parallelepiped enumeration with face inclusion-exclusion. Extract the coefficient of height one; only finitely many positive-height ray multiples can enter this coefficient, and the height-zero rays give denominators 1-q^ell(ray) which are nonzero. Thus the weighted sum after the phase factor is rational for rational q and integral ell. Compute vol_Lambda(F) by rational triangulation in a Lambda basis. This is exact but makes no claim of efficient unbounded-dimension enumeration. A useful consequence is that phase dependence of the leading constant comes only from the translation of the image lattice coset; different denominators among individual optimal vertices do not force a longer leading period when they disappear in the quotient.

**Application to the monomial graph count.** Use P={v>=0,Av>=1}, ell(v)=sum v_j, q=1/p, for the previous singular monomial-graph overlap. Its full-dimensionality follows by taking v with sufficiently large positive coordinates (all rows nonzero). Then I(N)=p^(rN)(1-q)^r S_N. The leading constant on N=j mod M, relative to N^d p^((r-tau)N), is exactly (1-q)^r C_j(q). The absolute error after dividing by p^((r-tau)N) is O(N^(d-1)) for d>=1 and exponentially small for d=0. The weighted-tail theorem also allows unequal positive integer valuation costs ell, if the actual phase resource distribution is proportional to q^ell on the independent lattice states. It is not a statement that arbitrary arithmetic-formula costs have that distribution.

**Checks and exact formulas.**
1. For the single product of r variables, tau=1, d=r-1, F the unit simplex and quotient ell, Lambda-normalized volume is 1/(r-1)!. K is the nonnegative ray and y0=1 in the quotient lattice. Hence the leading constant for I(N) is (1-q)^(r-1)/(r-1)!, in agreement with the earlier exact negative-binomial polynomial.
2. For triangle monomials xy,xz,yz, F is the singleton (1/2,1/2,1/2), tau=3/2, d=0. K comprises w_i+w_j>=0. For even N the offset lattice is Z³, for odd N the half-integer coset. Either all coordinates are nonnegative, or exactly one is negative and the others at least its magnitude. Geometric summation gives
```
even leading constant: 1+3q
odd leading constant:  q^(1/2)(3+q).
```
Moreover the exact finite sum restricts the single negative coordinate to magnitude <=N/2 (the original nonnegativity constraints). Its omitted tail is 3q^(N/2+1) from either coset after multiplication by (1-q)^3. Thus for N>=1
```
I(N) = p^(3N/2) * [C_phase - 3q^(N/2+1)].
```
Equivalently this is p^(3N/2)+3p^(3N/2-1)-3p^(N-1) for even N; for odd N it is 3p^((3N-1)/2)+p^((3N-3)/2)-3p^(N-1). These are integer-valued exact recurrences with a nontrivial leading phase, not just the earlier order estimate.
3. For x²y,yz² the face is the segment (x,z)=(1-y)/2, 0<=y<=1. Its primitive direction is (-1,2,-1), so Lambda-normalized length is 1/2. Use projection pi(v)=(2x+y,y+2z): its image lattice consists of integer pairs of equal parity, y0=(1,1) belongs to it, ell=(z1+z2)/2 in quotient coordinates, and K is the nonnegative quadrant. Its geometric series is (1+q)/(1-q)^2. The leading coefficient for I(N) is (1-q²)/2 with no phase dependence, although the face vertices have denominator two. Indeed conditioning on valuation of y gives the exact formula
```
I(N) = p^(2N) [1+(1-q)(floor(N/2)+q ceil(N/2))].
```
For y-valuation >=N the constraints vanish; for y<N, both other valuations must be at least ceil((N-v_y)/2), giving q^(2 ceil((N-v_y)/2)) in the conditional probability. Sum by parity to obtain the stated expression. This illustrates a shorter leading period than the full recurrence.

Independent replay for the last two examples: enumerate all truncated valuation triples 0<=v_i<=N, weighted by (p-1)p^(N-v_i-1) if v_i<N and by one at v_i=N. Apply the respective linear constraints and sum exact BigInt products. For p=2,3,5,7 and N=1..20,29,30,49,50, all 192 counts match the two exact formulas. The analytic formula is proved above; the controls are not its proof. No fixed integer-complexity targets or unsupported cost transfers.


## Affine valuation offsets, moving congruence lattices and conditional optimal-face laws (24 December 2026)

**Overlap and literature audit at a3496803b20a932fa3a22a5dd67dffc418e37eae.** Checked THEORY.md, both indexes, canonical state/feasibility and structural-divisibility maps, critical precision, profinite XXI, and the immediately preceding transverse lattice cone theorem, finite multi-resource phase saturation, exact-cost phase fibers and Smith-lattice lifting sections. Previous transverse result treats NP on the full integer lattice, with no precision offsets and no valuation congruences. The following strict extension treats fixed affine offsets and moving full-rank congruence cosets simultaneously, and identifies conditional excess-cost and tangential residue laws. Presburger-definable lattice counts and rational generating functions are classical ([Woods, Presburger arithmetic, rational generating functions, and quasi-polynomials](https://arxiv.org/abs/1211.0020)); fixed-polyhedron rational enumeration is also established ([Barvinok–Woods](https://arxiv.org/abs/math/0211146)). The weighted leading coefficient and independence of the two limiting coordinates are derived here from the existing quotient-face proof. No claim to general cost realizability or all singular polynomial cancellations.

**Affine congruence tail theorem.** Retain the preceding notation: full-dimensional nonempty rational P={v:Bv>=b}, rational linear ell strictly positive on nonzero recession directions, compact optimum F of value tau and dimension d, V=span(F-F), pi the quotient by V and y0=pi(F). Let c be a fixed rational row-offset vector, Gamma a full-rank sublattice of Z^r, and a,z in Z^r. Count the weighted valuation/resource states
```
S_N(c,a,z,Gamma) =
 sum_(v in a+N z+Gamma, Bv>=N b+c) q^ell(v),    0<q<1.
```
Define Lambda_Gamma=V intersect Gamma, L_Gamma=pi(Gamma), I the rows tight throughout F, and the transverse polyhedron
```
K_c={w in R^r/V : B_i w>=c_i for i in I},
C_j=vol_Lambda_Gamma(F)
   * sum_(w in K_c intersect [pi(a)+j(pi(z)-y0)+L_Gamma]) q^ell(w).
```
Tautological zero constraints with b_i=0 must either be removed if c_i<=0 or declared infeasible if c_i>0; assume they are removed. An integer M>=1 with M(pi(z)-y0) in L_Gamma exists because V,y0 are rational and L_Gamma is a full lattice. For N=j mod M,
```
q^(-N*tau) S_N = C_j N^d + O((N+1)^(d-1))    if d>=1,
q^(-N*tau) S_N = C_j + O(q^(epsilon N))         if d=0.
```
Here C_j is finite strictly positive; vol is lattice-normalized and equals one in dimension zero. In particular neither fixed precision offsets nor full-rank valuation congruence restrictions change the leading exponential exponent or polynomial degree, though they can change the leading constant and its period. The quotient determines a leading-period bound, not necessarily the least period. For rational data and q the constants are computable by rational polyhedron enumeration, with an algebraic phase factor when ell on the coset is fractional. For rank-deficient Gamma or lower-dimensional P the assertion is not made: some phases may become infeasible, or the optimum may change.

**Proof.** All active rows B_i annihilate V. The recession cone of K_c is the former transverse cone K, on which ell is strictly positive except at zero by the relative-interior feasible-direction argument. Nonzero active rows have a common strict positive direction obtained by projecting a direction from an optimal relative-interior point toward an interior point of P. Moving sufficiently far in that direction satisfies any fixed offsets c_i with arbitrarily large slack. Thus K_c is full dimensional and meets every translate of the full quotient lattice (bounded rounding). Its recession cone is pointed and ell-positive, so by vertex/ray decomposition ell(w)>=c_0||w||-C_0 on K_c for fixed c_0>0,C_0. The weighted coset sums converge with exponentially small tails.

Write v=N f+a_w+u, f in relative interior F, a_w any bounded linear lift of w=pi(v)-N y0, u in V. The coset condition on v is soluble in this affine fiber exactly when w belongs to pi(a)+N(pi(z)-y0)+L_Gamma; its solutions are a translate of Lambda_Gamma. The active inequalities are precisely K_c. For an inactive row with delta_i=B_i f-b_i>0, the remaining condition is
```
B_i u >= -N delta_i+c_i-B_i a_w.
```
Choose alpha=A(||w||+1) large enough for all inactive rows, so |c_i-B_i a_w|<=alpha delta_i. The fiber slice is sandwiched by (N-alpha)(F-f) and (N+alpha)(F-f) when N>=alpha, with the upper containment always. The earlier fixed-polytope, arbitrary-lattice-translate discrepancy bound therefore gives a main count vol_Lambda_Gamma(F) N^d and error O((N+alpha+1)^(d-1)(alpha+1)); dimension zero is exactly one point for N>=alpha. The lattice weight in the fiber is constant q^(N tau+ell(w)). Sum as in the preceding theorem: ell(w)>=c_0||w||-C_0 makes the complementary N<alpha tail exponentially small. This proves the assertions, preserving full affine offsets in the transverse region instead of rounding them away. For computation, K_c plus the rational coset representative is a rational pointed polyhedron; use its homogenized cone's height-one coefficient as before, with any integral basis of L_Gamma. Fixed height and ell-positive recession give a rational series up to the phase scalar. When c or a,z are nonzero, this is a genuine affine-cone section, not in general a translation of K by a single common active-row solution.

**Conditional law and tangential congruence equidistribution.** Sample v from the weighted admissible lattice points with probability proportional to q^ell(v). At fixed N phase, the pair (W_N,v/N) with W_N=pi(v)-N y0 converges to an independent pair:
- W has the discrete law on the displayed transverse coset in K_c, with probabilities proportional to q^ell(w).
- the normalized location on F is uniform with respect to relative lattice-normalized Lebesgue measure (a point mass if d=0).

To prove this, for each fixed w the same lattice sandwich shows the fiber's normalized counting measure converges to the uniform measure on F. One can compare fundamental cells intersecting the scaled slice and a bounded continuous test function on F (or on a compact neighborhood); after division by N the lift and boundary discrepancy vanish. The fiber weight is constant. Truncate the transverse lattice at a finite radius, sum its finite set of limits, then remove the truncation with the uniform exponential tail proved above. This proves joint convergence and independence, including the exact limiting law of the additive excess ell(v)-N tau=ell(W_N), rather than just its exponential rate. Because the tail is exponential, all fixed polynomial excess moments converge by the same uniform-tail argument. These statements concern the counted weighted lattice model, not a guessed distribution over optimal arithmetic formulas.

A useful special case separates prime valuation phases in a finite full-rank congruence quotient. On the unrestricted Z^r model with fixed affine c, let Q=Z^r/Gamma. The quotient map Q -> L/L_Gamma is surjective, with kernel Lambda/Lambda_Gamma, where Lambda=V intersect Z^r. Indeed if the projected residue lies in L_Gamma, subtract a Gamma element of the same projection and obtain a vector in Lambda; the kernel and its index follow. Hence each fixed projected congruence class contains exactly J=[Lambda:Lambda_Gamma] ambient classes. These classes have the same transverse coset sum, and vol_Lambda_Gamma(F)=vol_Lambda(F)/J. They contribute identical leading masses. **Conditional on the projected congruence class, the tangential residues are asymptotically uniform** over the J classes, although the projected residues themselves may have strongly unequal leading probabilities. This is the precise scope of equidistribution; claiming independent uniform valuations in all coordinates would in general be false. The full-rank assumption and retained quotient are essential.

**Exact controls and phase examples.**
1. Affine offset triangle: valuation constraints v1+v2>=N+1, v1+v3>=N, v2+v3>=N, v>=0. The optimum of the underlying P is the former singleton (1/2,1/2,1/2). The active offset admits shift u=(1/2,1/2,-1/2) with ell(u)=1/2; K_c=u+K. For even N, subtract u from integral transverse coordinates to obtain the odd half-integer coset of the preceding triangle, and conversely for odd N. With q=1/p and normalized Haar measure mu_N for independent p-adic valuations,
```
q^(-3N/2) mu_N =
    C_phase - 2q^(N/2+2)-q^(N/2+1),
C_even=q(3+q), C_odd=q^(1/2)(1+3q).
```
The finite correction arises because K has at most one strictly negative coordinate; after the shift the lower bounds on the three coordinates are -(N+1)/2,-(N+1)/2,-(N-1)/2. The geometric tails omitted past these three bounds give the displayed correction. This is exactly a congruence cylinder mod p^(N+1), not mod p^N. Its integer count at depth N+1 is p^(3(N+1)) mu_N. At even N this equals 3p^(3N/2+2)+p^(3N/2+1)-2p^(N+1)-p^(N+2); at odd N it equals p^((3N+5)/2)+3p^((3N+3)/2)-2p^(N+1)-p^(N+2). Independently enumerate all three truncated valuations through N+1 with their exact residue multiplicities and compare. At p=2,3,5,7 and N=1..20,29,30,49,50, all 96 counts match.
2. Moving parity total: constraints 2v1+2v2>=N and v1+v2 congruent N mod2, v>=0. Here tau=1/2,d=1, projected coordinate y=v1+v2, y0=1/2, L_Gamma=2Z and Lambda_Gamma=Lambda. Normalize vol(F)=1/2. The transverse gap g_j from zero is respectively 0,1/2,1,3/2 when N=0,1,2,3 mod4. The leading Haar coefficient relative to N q^(N/2) is (1-q)^2 q^g_j/[2(1-q²)]. If instead the total valuation is always even, the gaps are 0,3/2,1,1/2. In both cases let T be the first integer >=N/2 of the required parity. Direct convolution gives the exact **true valuation** probability, not a finite residue-cylinder count:
```
mu_N=(1-q)^2 q^T [(T+1)/(1-q²)+2q²/(1-q²)^2]
     = [(p²-1)(T+1)+2]/[(p+1)^2 p^T].
```
As exact controls, the difference of this expression at T and T+2 matches (T+1)(1-q)^2 q^T, independently the mass for the single total valuation T; the base probabilities for T=0 and1 are respectively (p²+1)/(p+1)^2 and 2p/(p+1)^2 from the two independent parity distributions. All 96 recurrence controls and eight base checks at the same p range match. This illustrates a leading phase period four, larger than the denominator-two optimal value, arising purely from a moving congruence sublattice.
3. Tangential parity: v1+v2>=N and v1 even. Here the projected lattice is unchanged (sum coordinate), but the tangential index J=2. Thus the leading probability is half the unrestricted probability. In fact conditioning on v1<N or v1>=N gives exactly
```
mu_even=q^N [(1-q) ceil(N/2)+q^delta/(1+q)],
delta=0 for N even, 1 for N odd;
mu_all=q^N [1+N(1-q)].
```
Their ratio tends1/2 with O(1/N) error. In contrast example 2 has a restriction entirely on the projected lattice, and phase amplitudes genuinely vary. This distinguishes uniform tangential residue fibers from nonuniform excess-cost phases.

**Transfer boundary.** The affine congruence count applies to supplied arithmetic-tree valuation interfaces whose feasibility is expressed by these actual resource inequalities and linear congruences with full-rank lattice and the stated weight q^ell (for Haar independent p-adic valuations normalizing constants must also be included). It allows simultaneous upper-budget and shifted lower-precision rows through arbitrary rational B. It does not certify that such a model describes all attainable expressions, nor apply to a rank-deficient congruence fiber without redoing its dimension and optimum. True-valuation parity constraints need not be finite-depth residue cylinders, as explicitly distinguished in example 2. No direct integer-complexity lower bound or fixed exponent solve is claimed.


## Thin affine fibers and Presburger phasewise weighted growth theorem (24 December 2026)

**Overlap and primary-literature audit at 39059affd28663606d7949fe6247b0d6cc387142.** Checked THEORY.md, both topical indexes, canonical state/feasibility, structural-divisibility/reconstruction, critical precision, profinite XXI, the affine congruence/conditional-face theorem and earlier singular monomial count and exact-cost phase sections. The ordinary asymptotic proof's polyhedral atlas and quasipolynomial census (§§15,17.48) concern particular bounded-complexity polynomial families; they are not the following weighted valuation-state statement. The previous transverse theorem assumed full-dimensional limiting P and full-rank source congruence lattice to ensure every leading phase was positive. We now remove those assumptions and characterize empty phases, then use actual Presburger disjoint decomposition to obtain phase-dependent sharp weighted growth. External prior work: Woods, [Presburger arithmetic, rational generating functions, and quasi-polynomials](https://arxiv.org/abs/1211.0020), Theorem 1.5 and its proof of the polyhedron/lattice-coset characterization, and §3/Theorem 3.2 on quantifier elimination, yielding Boolean linear inequalities/congruences. His result provides rational generating functions and disjoint polyhedral descriptions; it does not by itself give the explicit transverse-coset leading constant calculated here. Rational generating functions and their partial fractions are classical, so no novelty claim to rationality. This is a strict synthesis in the present weighted arithmetic-interface theory.

**Thin limiting polyhedra.** In the preceding affine offset theorem allow P={v:Bv>=b} to be a nonempty rational polyhedron of any affine dimension, with ell strictly positive on each nonzero recession direction and compact nonempty optimum F, value tau, dimension d. Continue to use a full-rank ambient congruence lattice Gamma and moving coset a+Nz+Gamma; v may lie on thin affine fibers. Let V=span(F-F), quotient pi, Lambda_Gamma=Gamma intersect V, L_Gamma=pi(Gamma), y0=pi(F), and I the rows tight throughout F. For
```
K_c={w in R^r/V: B_i w>=c_i (i in I)},
Q_j=pi(a)+j(pi(z)-y0)+L_Gamma,
M(pi(z)-y0) in L_Gamma,
```
the same coefficient formula holds:
```
C_j=vol_Lambda_Gamma(F) sum_(w in K_c intersect Q_j) q^ell(w).
```
The crucial change is that C_j is **nonnegative**, not necessarily positive. More precisely:
- If K_c intersect Q_j is empty, the weighted lattice sum on that phase is identically zero, for every positive N congruent j mod M.
- Otherwise the same positive leading coefficient, error O(N^(d-1)) for d>=1 (and exponential error for d=0 after normalization), and conditional transverse/face law hold.

Proof. Choose f in relative interior F; an inequality not tight throughout F is strictly slack at f even when P is lower-dimensional. For the unshifted transverse cone K=K_0, a lift of any w in K is a feasible infinitesimal direction at f by precisely those slack inequalities, with all tight rows already satisfied. As before ell(w)>0 for nonzero w, or else the minimum would be contradicted or the direction would lie in V. No interior point of the ambient P was needed for this argument. Hence the recession cone of K_c is ell-positive even if it spans a proper subspace and K_c is empty or thin. For nonempty K_c the same vertex/ray growth bound controls its lattice tails. For every feasible v at any N, its offset necessarily lies in the displayed coset intersection; emptiness therefore excludes **all** v, not just the leading level. Conversely for a fixed w there, the transverse active inequalities hold and the remaining fiber is sandwiched by (N-A(||w||+1))(F-f) and (N+A(||w||+1))(F-f) in V. Its lattice translate exists by the choice of the projected coset. Thus it has the same normalized lattice volume asymptotics, or exactly one point eventually in dimension zero. Sum the exponentially controlled tails exactly as before. This proves both alternatives and conditional independence on all positive phases. Rational integer feasibility of the transverse coset is decidable by the same Presburger or lattice-polyhedron machinery; no assertion of polynomial running time for unbounded dimension. The earlier full-dimensional case is exactly the special case where every phase meets K_c.

**Rank-deficient congruence lattices.** For Gamma of rank s<r write its injective lattice-basis map G:Z^s -> Z^r, so v=a+N z+G t. The transformed inequalities are
```
(B G)t >= N(b-B z)+(c-B a),
ell(v)=N ell(z)+ell(a)+(ell o G)(t).
```
Apply the thin-polyhedron theorem in the s coordinate variables on the full lattice Z^s to P'={w: (B G)w>=b-Bz}. The exponent shifts by ell(z), the constant by q^ell(a), and the dimension is the optimal-face dimension *inside the actual permitted affine directions*, not the original unrestricted rank. If P' is empty, a finite Farkas certificate (a nonnegative linear combination of its constraints with zero coefficient row and strictly positive right side) excludes the affine-offset constraints for all sufficiently large N. If P' is nonempty and the objective is positive on recession directions, the preceding theorem covers it even when the limiting slice itself is thin; all projected lattice empty phases are retained. At s=0 there is only the single candidate a+Nz, checked directly. This uses exact lattice basis, not a real-span relaxation that could introduce phantom residue classes. For arbitrary resource costs not satisfying the recession assumption, summability and finite optimization need separate analysis.

**General Presburger weighted growth.** Let S be any Presburger-definable set of (N,v) in Z_{>=0} times Z_{>=0}^r, and ell(v)=sum_j w_j v_j with fixed positive integer weights. Fix q in (0,1) and define the absolutely convergent model sum
```
W(N)=sum_{v:(N,v) in S} q^ell(v).
```
There exists a computable finite period M such that, separately on each N=j mod M, either W(N)=0 for all sufficiently large N, or there are rational tau_j>=0, integer d_j>=0 and strictly positive computable C_j with
```
W(N)=q^(tau_j N) [C_j N^d_j+O((N+1)^(d_j-1))]   if d_j>=1;
W(N)=q^(tau_j N) [C_j+O(q^(epsilon_j N))]          if d_j=0.
```
For rational q the leading coefficients are given by explicit rational polyhedron series and normalized face volumes, up to the rational-exponent phase factors. The exponent and degree may genuinely differ by phase; they are not forced to be uniform across the whole integer sequence. This is a weighted-tail, potentially infinite-fiber statement, distinct from counting bounded fibers without weights.

**Derivation from Presburger elimination.** Use the extended quantifier-free description by integer linear inequalities and congruences. Partition by the joint truth values of the finitely many inequalities (negations become complementary integer inequalities after clearing denominators) and the residues of all variables modulo a common multiple of congruence moduli. This yields a finite disjoint family of cells with N phase fixed, v in a full-rank residue lattice coset and Bv>=Nb+c, including v>=0. Each limiting P is rational and may be empty or lower-dimensional. Empty P contributes nothing eventually by the Farkas argument; for nonempty P its recession directions are nonnegative original v directions, so ell is positive on every nonzero one, minimum is finite and attained, and optimum compact. Apply the thin-polyhedron theorem to each cell and refine the joint phase modulus by its quotient period. On each refined phase discard zero cones, then among the remaining cells choose the smallest tau, and among cells with that tau choose the largest d; add positive leading constants for precisely those cells. The disjointness prevents cancellation. Contributions with greater tau are exponentially smaller; same-tau lower degrees differ by at least one. This proves the formula and gives an implementable, though potentially large, finite algorithm based on quantifier elimination, LP, Smith/lattice bases, exact rational active-face polyhedra and congruence series. Infinite fibers cause no divergence, since S is contained in nonnegative v and all weights are positive.

For rational q the **full** weighted ordinary generating series is rational as well. Woods's multivariate characteristic rational generating function has a nonnegative-exponent power series; alternatively use the disjoint cells and their homogenized rational polyhedra, with lattice cosets. Specialize the v variables to q^w and the N variable to Z. A nonzero recession ray with zero N-height has nonzero nonnegative v and hence strictly positive weight, so its specialized denominator is 1-q^ell(ray)!=0. The sums converge absolutely for |Z|<1 by the nonnegative-v geometric majorant. Thus the specialized expression is genuinely rational near zero, and gives an exact eventual recurrence. The phasewise leading law above is more informative than mere rationality/partial fractions; it explicitly identifies surviving phases and positive leading contributions from the limiting optimization problems.

**Examples and independent exact controls.**
1. Thin equality v1=N/2 with v2>=0. Odd N phases are exactly empty; on even phases S_N=q^(N/2)/(1-q). The optimum is a point, active equality restricts the transverse integer coset, and d=0. This is a finite residue cylinder at depth K=N+1 after multiplying by the Haar normalization (1-q)^2. The exact number of depth-K pairs for even N is (p-1)p^(2K-N/2-1), and zero for odd N. This is not obtainable by blindly assuming every full ambient congruence phase contributes a positive coefficient.
2. Rank-one lattice v1=v2=t, t>=ceil(N/2). The actual true-valuation weighted sum is q^(2 ceil(N/2))/(1-q²). The phase exponent is1 and d=0, with coefficients 1/(1-q²) and q/(1-q²). In the truncated depth-K residue convention two zero residues coincide at valuation K even though their actual valuations may differ, so the coarse equal-valuation count is
```
(p-1)^2 [p^(2(K-T))-1]/(p²-1)+1, T=ceil(N/2).
```
After division by p^(2K) this exceeds the true Haar measure by 2p^(-2K)/(p+1), exactly accounting for the unresolved zero-residue box. With moving lattice v1=v2=t congruent N mod2, the first allowable t=T_m is the least integer >=T of that parity. The true weighted sum is q^(2T_m)/(1-q^4). Normalized amplitude now varies on four phases. Directly summing the valid finite t=T_m,T_m+2,...,<K yields the finite geometric count; the box with both zeros is deliberately unresolved, not silently declared to have the correct parity.
3. A single Presburger resource family with genuinely different phase exponents: declare no admissible states when N=2 mod3; otherwise for even N impose v1+v2>=N and for odd N impose v1>=N,v2>=N. The six phases have respectively even-type at residues0,4, odd-type at1,3, and empty at2,5. For even-type W=q^N[(N+1)/(1-q)+q/(1-q)^2], with tau=1,d=1; for odd-type W=q^(2N)/(1-q)^2, with tau=2,d=0. This is an explicit counterexample to a global shared exponent or degree for arbitrary Presburger arithmetic-resource phases. With q=1/p and Haar normalization, residue count at depth N is p^N+(p-1)N p^(N-1) on even-type, one on odd-type, zero on empty. These conditions are finite cylinders.

Independent controls use truncated valuation multiplicities (p-1)p^(K-v-1) for v<K, one for v=K. At p=2,3,5,7, N=1..20,29,30,49,50, K=N+1, directly enumerate pairs and compare the lifted finite cylinders in examples1 and3 and the two specified truncated equality/parity counts in example2. All 384 exact BigInt counts match (96 per case). The true-valuation correction is derived explicitly, not conflated with a cylinder approximation. The proof is not a numerical extrapolation.

**Arithmetic-tree transfer.** This theorem applies when the actual attainable weighted phase-resource states (including valuations or costs that are integer parameters) admit a Presburger description and the weighting is the stated independent geometric/product weight. It includes arbitrary finite unions and Boolean linear constraints/congruences, exact-rank restrictions and affine budgets. It does not assume arbitrary expression-tree reachability is Presburger; nonlinear multiplication of variable integer states or genuine cancellation may defeat this description. Any transfer to observed formula costs requires a supplied exact phase model, not just a semilinear relaxation. No intrinsic literal-one bound or fixed numerical exponent verification is claimed.


## Multivariate precision chambers and exact unequal-triangle crossover (24 December 2026)

**Overlap and primary-literature audit at 89c99610d7f886334cfce722c13ecf8872d59004.** Checked THEORY.md, both indexes, canonical state/feasibility, structural-divisibility maps, critical precision, profinite XXI, prior exact-cost phase fibers, multi-resource facet saturation, the monomial fractional-cover theorem, transverse constant, affine moving-congruence and thin Presburger phase laws. Those results give sharp one-parameter scaling or finite resource-state descriptions. The following strict extension treats multiple separately growing precision/resource thresholds, with a uniform chamber-wise leading formula and explicit wall crossover. Chamber-wise exponential-polynomial lattice sums are established theory, notably [Szenes–Vergne, Residue formulae for vector partitions and Euler-Maclaurin sums](https://arxiv.org/abs/math/0202253) and [Woods, Counting with rational generating functions](https://arxiv.org/abs/math/0504059). We use the elementary vertex-chamber construction together with the existing transverse-face proof; no priority claim to multiparametric polyhedral counting. The specific normalized valuation-interface formula and exact unequal triangle examples connect those tools to the canonical arithmetic-tree theory without assuming arbitrary formula attainability.

**Parametric setup and chamber construction.** Let n in Z_{>=0}^k be independent precision/resource parameters, B,C fixed rational matrices, c a fixed rational offset, Gamma a full-rank lattice in Z^r, and a,Z integral affine-lattice data (Z an r-by-k matrix). Consider
```
P(t)={v in R^r : Bv>=C t},
W(n)=sum_(Bv>=C n+c, v in a+Z n+Gamma) q^ell(v),   0<q<1.
```
Here ell is a fixed rational linear objective strictly positive on every nonzero recession direction Bv>=0. Thus there are no lines and whenever a limiting P(t) is nonempty it has vertices and a compact optimal face F(t), with minimum tau(t). This includes nonnegative monomial valuation variables with positive cost weights. Allow lower-dimensional P(t).

There is a finite rational polyhedral cone decomposition of the direction parameter space such that on the relative interior of each cone where P is nonempty:
1. the feasible vertex bases and their coincidences are constant, and the optimal vertices are fixed rational linear functions of t;
2. the optimal face's affine dimension d, active rows I (those tight throughout F), tangent space V and quotient pi:R^r -> R^r/V are constant;
3. y0(t)=pi(F(t)) and tau(t)=ell(y0(t)) are rational linear functions, and the Lambda_Gamma-normalized volume vol(F(t)) is a homogeneous rational polynomial of degree d on that cone, with Lambda_Gamma=V intersect Gamma.

For construction enumerate independent r-row bases of B and their candidate vertices v_J(t)=B_J^-1 C_J t. Subdivide by the signs of every original inequality at every candidate, the coordinate differences of candidate pairs (to detect coincidences), and the objective differences between feasible candidates; this is a finite homogeneous rational arrangement. A pointed nonempty polyhedron has a vertex, so feasibility and the minimizing vertex set are exactly determined. Its compact optimal face is their convex hull. Face incidence is fixed by the active constraint sets. In the relative interior of the optimum, the directions annihilating I are feasible in both signs for small displacement; optimality then forces ell to vanish on them and they span precisely V. The average of all distinct minimizing vertices gives a rational linear relative-interior section f(t). For volume use the barycentric triangulation of the fixed face lattice in an integral Lambda_Gamma basis: its simplex vertices are rational linear functions of t, and their oriented determinants are homogeneous polynomials of degree d with sign constant in the connected chamber. Sum their absolute normalized volumes. In dimension zero volume is one. This construction is finite, not an efficiency claim for growing dimension.

**Uniform transverse law inside a chamber.** Fix a compact set D of normalized parameters within the relative interior of one such cone, using R=||n||_1>0 and t=n/R. Let L_Gamma=pi(Gamma). Set
```
K_c={w in R^r/V : B_i w>=c_i for i in I},
Q(n)=pi(a)+pi(Z n)-y0(n)+L_Gamma.
```
There is a finite-index period lattice in parameter space such that Q(n) is constant on each congruence class: clear the denominators of the rational linear map pi Z-y0 in an L_Gamma basis. A positive integer M with M times each column in L_Gamma suffices for a rectangular period. On a fixed chamber and congruence class, put
```
T_phase(q)=sum_(w in K_c intersect Q(n)) q^ell(w).
```
If this intersection is empty, W(n)=0 exactly on that chamber/class (even for finite n with the stated active I). Otherwise T_phase is finite positive and, uniformly for n/R in D,
```
q^(-tau(n)) W(n)
   = vol_Lambda_Gamma(F(n)) * T_phase(q)
     + O((R+1)^(d-1))                                  if d>=1;
   = T_phase(q) + O(q^(epsilon R))                     if d=0.
```
This is stronger than a direction-by-direction limit. Since vol(F(n))=R^d vol(F(t)) with vol(F(t)) bounded below away from zero on D, the relative error is O(1/R) in a positive-dimensional chamber. The formula also includes moving congruences and thin limiting faces: positivity is determined by the actual offset-lattice intersection, not by full dimension. For rational q the phase transverse constants are computable by the earlier rational-polyhedron series after removal of the rational phase shift.

Proof. The active rows I and their annihilator V do not vary in the chamber. At f(t) every inactive inequality has a positive slack delta_i(t)=B_i f(t)-C_i t, bounded below on D by some delta>0. The transverse recession cone is independent of t; the same relative-interior direction argument gives ell strictly positive on its nonzero directions and a bound ell(w)>=c0||w||-C0 on nonempty K_c. The projected offset of every feasible v is in K_c intersect Q(n). Conversely fix such w and a bounded linear lift a_w. Write v=R f(t)+a_w+u, u in V. The lattice points in the affine fiber are a translate of Lambda_Gamma, and inactive inequalities become
```
B_i u >= -R delta_i(t)+c_i-B_i a_w.
```
Choose alpha=A(||w||+1) using the uniform lower bound on all delta_i(t). The fiber slice is sandwiched between (R-alpha)(F(t)-f(t)) and (R+alpha)(F(t)-f(t)) when R>=alpha, with upper containment always. Over D the normalized faces are bounded, have fixed finite facet directions and bounded diameters; the fixed-radius lattice-cell boundary estimate is uniform, giving count vol(F(n))+O((R+alpha+1)^(d-1)(alpha+1)) for d>=1 and R>=alpha. Dimension zero has exactly one lattice point in that fiber once R>=alpha. As before the tail R<alpha is exponentially small because ell(w) grows linearly off the origin on K_c. Summation proves the result. This also gives uniform conditional independence of the scaled face position and the offset lattice law along compact chamber directions; the face distribution is uniform on F(t), which varies with t, not a fixed universal face.

For any finite disjoint union of prescribed such resource cells, refine the chamber arrangement by all the comparisons of their linear tau and refine the congruence period simultaneously. On a compact direction subset of a resulting relative-interior chamber, the viable cells are fixed; among them choose smallest tau(t) then largest d. Any strict tau difference is bounded below on D before multiplication by R, so competing cells with larger exponent are exponentially smaller. Equal-exponent cells with lower dimension give the lower-order polynomial error, and equal leading cells add their positive volume polynomials times phase constants. This is a multivariate extension of the one-parameter Presburger synthesis for fixed cells and directions; it does not assert a uniform asymptotic across changing affine cell applicability on a chamber boundary.

**Exact two-threshold wall crossover.** For independent Haar valuations x,y,z and constraints x+y>=m, y+z>=n, assume integers m>=n>=0 and write q=1/p. The optimum has value m; for m>n its face is the segment y in [n,m], x=m-y,z=0, dimension one and normalized length m-n; at m=n the face collapses to a point. Quotient coordinates are u=x+y and z, with unit lattice, ell=u+z, active constraints u>=m,z>=0 in the open chamber. The transverse sum is 1/(1-q)^2 and geometric Haar normalization (1-q)^3, giving leading mass q^m(m-n)(1-q). Conditioning on y gives the exact formula
```
mu(m,n) = q^m [1+(m-n)(1-q)+q(1-q^n)].
```
Indeed for y<n both outer valuations are constrained, giving a geometric total q^(m+1)(1-q^n); for n<=y<m each such layer has mass (1-q)q^m; for y>=m the total is q^m. This shows wall behavior explicitly: when m-n is fixed as n grows the constant term is comparable to the volume term; when m-n grows proportionally to m the chamber's relative error is O(1/m). A single leading degree is not uniform through the collapsing face.

**Exact unequal triangle thresholds.** For x+y>=a, x+z>=b, y+z>=c with positive integer a,b,c, the chamber transition is determined by triangle inequalities on these three thresholds. If they are all strict, the unique LP optimum is
```
v* = ((a+b-c)/2,(a+c-b)/2,(b+c-a)/2),
tau=(a+b+c)/2.
```
The objective lower bound follows by summing the three constraints, and the displayed point attains it. All coordinates are strictly positive, the transverse cone comprises w_i+w_j>=0, and the lattice offsets are either integral in all three coordinates or half-integral in all three, according to the parity of a+b+c. The exact Haar volume is
```
mu(a,b,c)=q^tau [
  C_phase - q^(v*_1+1)-q^(v*_2+1)-q^(v*_3+1)],
C_even=1+3q, C_odd=q^(1/2)(3+q).
```
This is the earlier triangle coset sum with the exact truncation: at most one transverse coordinate can be negative; the omitted geometric tail for coordinate i starts at magnitude v*_i+1 and contributes q^(v*_i+1) after Haar normalization. In the strict chamber the error is exponentially small in the smallest triangle slack, uniformly controlled on compact directions.

If c>=a+b (or permute labels to place a dominant threshold in this slot), LP minimum is c. For c>a+b the optimum segment is x=0,y>=a,z>=b,y+z=c, with normalized length c-a-b; at equality it is a singleton. For all such integer thresholds the exact Haar volume is
```
mu(a,b,c)=q^c [1+(c-a-b)(1-q)+q(2-q^a-q^b)].
```
To prove it condition on x=t. The new lower bounds for y,z are A=max(a-t,0), B=max(b-t,0), with A+B<=c. Use the ordinary two-geometric tail after shifting by A,B: probability q^c[1+(c-A-B)(1-q)]. Average the independent geometric x, observing E[(a-x)_+]=a-q(1-q^a)/(1-q), and similarly b. At the wall c=a+b, both expressions agree: the third formula yields q^c[1+2q-q^(a+1)-q^(b+1)], while the strictly triangular expression extended to v*_1=0 subtracts the extra q from C_even. This is a concrete exact higher-dimensional singular crossover, including a face-dimension jump and a nontrivial parity phase in the interior.

**Exact controls.** The actual vanishing constraints are residue cylinders at depth K=max(a,b,c), so multiply Haar probability by p^(3K). Enumerate all truncated valuation triples 0<=x,y,z<=K with exact multiplicities (p-1)p^(K-v-1) for v<K and one at v=K. Use all a,b,c in {1,...,5}, plus triples (20,20,20),(10,20,30),(1,17,19),(6,13,20),(9,11,19),(9,11,20),(9,11,21),(19,19,2),(15,13,28),(15,13,29),(17,18,25), and p=2,3,5,7. All 544 BigInt counts match (276 strict-interior,132 boundary,136 outside). To implement the half-integral phase exactly, note that tau+v*_i is one of a+b,a+c,b+c, so every exponent in the scaled integer formula is integral after the phase factors. These finite controls are not a proof of the general chamber theorem.

**Arithmetic-tree scope.** Multiple prime-power precision requirements or shared declared-resource budgets naturally induce several independent linear threshold parameters. When the actual attainable valuation/resource state has the stipulated affine polyhedral/congruence description and geometric weight, the chamber construction yields its leading exponent, polynomial factor, period and constants simultaneously, with explicit error away from walls. Nonlinear carry effects, cancellation, and unsupported tree-state realizability still require separate modeling. The exact wall formulas show why no uniform single leading exponent/dimension can be assumed at chamber transitions. No fixed integer-complexity exponent or direct cost lower bound is inferred.



## Two-scale precision-wall law with moving transverse offsets (24 December 2026)

**Overlap and primary-literature audit at dd8aeb422697b8cf230b3b9094c6ce8488826f80.** Checked THEORY.md, both topic indexes, canonical state/feasibility map (959509a9), critical precision (e87f9c8d), profinite XXI (f4c4eb87), weighted normal form's affine/congruence, thin Presburger, and multivariate precision-chamber theorems. Prior multivariate formula is uniform only on compact interior directions of a fixed chamber; its fixed offset cannot model a growing deviation from a lower-dimensional wall. This is a strict extension with a uniform relative remainder for sublinear deviations, including shrinking or growing transverse phase mass. Literature comparison: [Szenes–Vergne](https://arxiv.org/abs/math/0202253) supplies exact exponential-polynomial lattice sums near chambers; [Baldoni–Berline–Köppe–Vergne](https://arxiv.org/abs/1011.6002) develops intermediate lattice-slice generating functions, and [Baldoni et al., Three Ehrhart Quasi-polynomials](https://arxiv.org/abs/1410.8632) gives chamber-wise parametric polynomial-weighted sums. These are the established counting framework. The deduction here is a direct two-scale relative estimate for geometric-weight tails with a moving affine congruence, not a priority claim to wall-crossing theory or to the earlier exact triangle formula.

**Two-scale setting.** Use the preceding theorem's rational B,C, full rank lattice Gamma, offset c, affine data a,Z, 0<q<1 and objective ell positive on every nonzero recession direction. Let n0 lie in a chosen (possibly lower-dimensional) chamber of the homogeneous parameter fan, R=||n0||_1 tending to infinity, and n0/R range in a compact subset of its relative interior. Write the actual parameter as n=n0+h, with integer h and n nonnegative; n0 may be rational, provided the stated lattice coset below is used. Put H=||h||+1. Require H=o(R). Let F(n0) be the reference optimal face of dimension d, V its tangent space, I its active rows, pi the quotient, y0 its quotient position, tau its optimal value, Lambda=Gamma intersect V, L=pi(Gamma). Define
```
K_h = {w in R^r/V : B_i w >= c_i+(C h)_i for i in I},
Q_h = pi(a)+pi(Z(n0+h))-y0(n0)+L,
T_h(q) = sum_(w in K_h intersect Q_h) q^ell(w).
```
For every viable parameter (K_h intersect Q_h nonempty), the weighted lattice tail satisfies, uniformly along such references and offsets,
```
W(n) = q^tau(n0) vol_Lambda(F(n0)) T_h(q)
             [1+O(H/R)]                       if d>=1;
W(n) = q^tau(n0) T_h(q)[1+O(q^(epsilon R))]    if d=0.
```
Here epsilon>0 can be chosen uniformly once H/R is sufficiently small. For an empty transverse coset intersection W(n)=0 exactly. Unlike a fixed-chamber formula, this retains the entire lower-dimensional moving-parameter sum T_h rather than evaluating a constant at h=0 or assuming the new face has a stable dimension. In each viable phase this is a relative estimate even if T_h itself grows or decays geometrically in H.

**Proof: moving-tail control.** All quotient inequalities have fixed normals and right sides O(H). The recession cone K={B_i w>=0:i in I} has ell>0 away from zero by the reference optimal-face argument. It is pointed. Every nonempty K_h has finitely many vertices of norm O(H), since each is the solution of a fixed full-rank subset of the quotient rows with right sides O(H); this also covers thin K_h because equality rows can participate in an independent basis. Choose fixed integral generators of all rational recession rays in L. By vertex-ray decomposition any w in K_h intersect Q_h can be written as a convex combination of vertices plus nonnegative multiples of these ray generators. Subtract floors of the ray coefficients, preserving both membership and the exact lattice coset Q_h, to produce a lattice point w0 of norm O(H). In consequence T_h>=q^(C_1 H) for a uniform C_1 (choose a bound on ell(w0)). Vertex-ray decomposition also gives ell(w)>=alpha||w||-C_2 H for some alpha>0. Since the shifted lattice Q_h has uniformly polynomial point counts in norm balls, for every fixed nonnegative integer m the normalized weighted law on K_h intersect Q_h satisfies
```
E[(||w||+H)^m] <= C_m H^m.
```
Indeed on ||w||<=A H this is immediate; outside a sufficiently large multiple A H the ratio of each weight to T_h is at most q^(alpha||w||/2). Summing the polynomially many lattice points gives an exponentially bounded tail, uniformly in the moving coset. The same estimate gives exponentially small conditional mass, with any fixed polynomial multiplier, for ||w||>epsilon' R when H/R is sufficiently small. This lower-sum comparison is essential; an absolute tail estimate alone does not justify a relative error if T_h vanishes asymptotically.

**Proof: moving fibers.** At the reference relative-interior section f(n0/R), the inactive inequalities have a uniform positive normalized slack. Lift w by a bounded linear section of pi and write v=R f(n0/R)+a_w+u, u in V. The constant perturbation of any inactive row is now c_i+(C h)_i-B_i a_w, of magnitude O(H+||w||). Repeat the preceding chamber proof with dilation error beta=A'(H+||w||), not a fixed constant. For R>=beta the fiber is sandwiched between (R-beta)(F(n0/R)-f) and (R+beta)(F(n0/R)-f) and its lattice point count differs from vol_Lambda(F(n0)) by at most C(R+beta+1)^(d-1)(beta+1) for d>=1, uniformly in the affine fiber's lattice translate. Divide by the volume, which is bounded below by c R^d on the compact reference directions, and integrate with the normalized transverse law: the error is O(H/R) by its first moment (and higher moments if needed). For R<beta use the upper dilation bound and the exponentially small tail proved above. When d=0 the fiber contains exactly one point for R>=beta, and at most one otherwise; the same normalized tail yields the relative exponential error. If the coset is empty, projection of every feasible point would contradict emptiness, proving the exact-zero alternative. In particular a nonempty coset indeed gives nonzero W for all sufficiently large references with H=o(R).

**Consequent hierarchical calculation.** The wall determines tau(n0), d and its volume; the deviation problem is itself a rational polyhedral geometric tail in the quotient, with RHS of order H and an explicitly moving congruence. It can be analyzed using the same chamber and transverse theorems if h has its own limiting direction. Thus if its quotient optimum scales linearly in H, the second scale contributes its own exponential factor, polynomial degree and arithmetic phase, while the first count keeps the reference wall's volume. This does not require the original direction n/R to stay a fixed distance from the wall. Iteration requires the corresponding scale separations and viable coset at each stage; no uniform global phase assumption is made.

**Exact triangle wall family.** Take the previous three Haar valuation constraints with a=b=N,c=2N+h and |h|<=N. Reference wall n0=(N,N,2N) has d=0, tau=2N and optimum (0,N,N). In the quotient the normalized Haar multiplier (1-q)^3 times T_h is
```
D(h) = q^h[1+h(1-q)+2q]                       for h>=0;
D(h) = q^(h/2)[C_parity(h)-q^(1-h/2)]         for h<0,
C_even=1+3q, C_odd=q^(1/2)(3+q).
```
One can obtain this by removing the inactive y,z>=0 constraints and summing, or by taking N to infinity with h fixed in the exact triangle formula (the quotient sum is independent of N and the relative error just proved tends to zero). The actual probability has the exact correction
```
mu(N,N,2N+h) = q^(2N) D(h) - 2 q^(3N+h+1).
```
For h>=0 this is immediate from the dominant-threshold formula. For h<0 the strict-triangle coordinates are (-h/2,N+h/2,N+h/2), and the two inactive-coordinate tail terms give precisely this correction. At h=0 both wall amplitudes agree. If h tends to positive infinity with h=o(N), the second scale has a factor linear in h; for h negative and decreasing, the second scale has parity-dependent bounded amplitude and a half-threshold exponent. Hence the tangent dimension of the reference face alone cannot account for crossover growth. No new triangle identity is claimed; this calculation is an exact instance of the new general relative wall law.

**Independent exact controls.** For p=2,3,5,7, N=4,8,16,32, and every integer h from -min(N,7) through 7, take K=max(N,2N+h) and count residue pairs x,y using exact truncated valuation multiplicities w(x)=(p-1)p^(K-x-1) for x<K and w(K)=1. If x+y>=N, the third residue must have valuation at least z0=max(0,N-x,2N+h-y); it has exactly p^(K-z0) choices. Sum w(x)w(y)p^(K-z0) and compare with p^(3K) times the displayed wall law minus correction (half powers cancel after parity). All 228 BigInt comparisons match. For p=2,N=4,h=-3,0,3 respectively, wall contribution and exact correction are (832,64),(131072,4096),(14680064,262144) in residue count units. These controls are on general supplied valuation geometry, not a numerical integer-complexity target.

**Scope.** Exact arithmetic-tree resource families with independently specified growing precision constraints and a verified polyhedral/congruence state description may use the wall calculation directly. The result does not establish that unrestricted formula reachability or carry behavior has such a model; the geometric weight must be checked. No intrinsic literal-one complexity improvement is inferred.


## Joint resource moments and covariance-rank splitting on precision faces (24 December 2026)

**Overlap and literature audit at e13a64ada32dda9a445de1b251ae47181a8421a7.** Checked THEORY.md, both topic indexes, weighted state/feasibility and structural-divisibility maps (959509a9,655bf4ce), critical precision (e87f9c8d), profinite XXI (f4c4eb87), exact affine congruence, multivariate chamber and two-scale wall sections. The earlier conditional limit identifies independent uniform face position and geometric excess but gives no quantitative mixed polynomial moment law or covariance-rank/eigenvalue splitting. This is a strict extension to joint moments and exact eventual covariance rank. Established weighted lattice-sum background: [Baldoni–Berline–De Loera–Köppe–Vergne, Three Ehrhart Quasi-polynomials](https://arxiv.org/abs/1410.8632) gives chamberwise polynomial-weighted lattice sums and sliced generating functions; [Szenes–Vergne](https://arxiv.org/abs/math/0202253) treats exponential-polynomial sums. The deduction uses elementary cell integration and the earlier relative transverse-tail estimate, not a claim of novelty for weighted Ehrhart theory.

**Joint moment theorem in the two-scale regime.** Use the preceding two-scale wall law with viable lattice coset, reference n0, scale R, H=||h||+1=o(R), F=F(n0/R), tangent V and perpendicular quotient identified with V^perp using an arbitrary fixed Euclidean inner product. Let X be the actual random lattice point, with probability proportional to q^ell(x) among feasible points. Write
```
U = proj_V(X-R f(n0/R))/R,
W = pi(X)-y0(n0),   Y=W/H.
```
Let U0 be uniform normalized volume on F-f, and W0 have the moving transverse probability proportional to q^ell(w) on K_h intersect Q_h. For any fixed polynomials A on V and B on V^perp,
```
E[A(U) B(Y)] = E[A(U0)] E[B(W0/H)] + O(H/R)
```
uniformly on compact relative-interior reference directions for d>=1. For d=0 use U=U0=0 and a relative exponential moment error O(q^(epsilon R)), with epsilon possibly reduced for the polynomial. All fixed-degree moments of Y are uniformly bounded. The result also applies to bounded Lipschitz A on bounded sets with polynomial growth outside, and a fixed polynomial-growth measurable test of Y: no derivatives of the discrete quotient test are needed.

Proof. In each affine fiber at w, write X=R f+a_w+u with the orthogonal lift a_w. The tangential U equals u/R. Let beta=A0(H+||w||) be the dilation sandwich error of the preceding theorem. For R>=beta its entire scaled fiber lies in a fixed bounded set, and the discrepancy between its lattice sum of A(u/R) and the continuous reference integral R^d int_(F-f) A is O((beta+1) R^(d-1)). Indeed use fixed-diameter lattice fundamental cells. Boundary cells occupy a collar of thickness O(1/R) with total volume O(1/R) in normalized space, uniformly for the fixed facet directions. On each interior cell replacing A by its value at the lattice point gives O(1/R) error by the bounded Lipschitz constant. The outer/inner dilation difference after scaling has volume O(beta/R), giving the remaining bound for signed A as well. When R<beta use the upper dilation bound with polynomial growth, and the exponential relative transverse tail. Multiply by B(w/H) and sum under the probability of W0. The moment estimates E[(||W0||+H)^j]=O(H^j) proved in the two-scale wall section bound the integrated discrepancy by O(R^(d-1)H) times the geometric transverse sum. Divide by the actual normalizer R^d vol(F) times that sum [1+O(H/R)], with vol(F) uniformly bounded below. This proves the joint moment claim. In dimension zero each affine fiber has at most one point and equals one for R>=beta; the normalized weighted tail proves the stated stronger error. The proof covers arbitrary fixed polynomial degree rather than only bounded continuous observables.

**Covariance structure in fixed viable phases.** Fix h and a reference direction t, run R along one arithmetic phase so that K_h and Q_h are fixed. Put A_F=Cov(U0), B_Q=Cov(W0) (in orthonormal tangent and quotient coordinates). The mixed moment theorem gives in raw coordinates X centered by its mean:
```
Cov(X) = [ R^2 A_F + O(R)     O(1)
             O(1)             B_Q + O(1/R) ].
```
In fact the mixed block is O(1) because E[U W^T]-E[U]E[W]^T=O(1/R) for fixed H. The uniform-volume covariance A_F is positive definite on V: a nonzero functional cannot be constant on a full-dimensional relative-interior body. If d=0 there is no tangent block. Thus exactly d eigenvalues grow quadratically, their normalized limits being the eigenvalues of A_F, and the remaining quotient eigenvalues tend to those of B_Q including multiplicity (some can be zero). For the latter claim, min-max gives d large eigenvalues and the rest bounded; the Schur complement for bounded eigenvalue z differs from the quotient block minus zI by O(R^-2), since the inverse large tangent block is O(R^-2) and the mixed blocks are O(1). Equivalently interpolate the mixed block from zero to its true value; the separated bounded clusters cannot cross gaps except within O(R^-2) neighborhoods of the quotient eigenvalues. The quotient block itself converges at rate O(1/R).

There is also an exact eventual rank statement. Let L0=span_R{w-w':w,w' in K_h intersect Q_h}, of dimension r0. Then B_Q has rank r0 since every viable offset has strictly positive probability and its second moment is finite. For sufficiently large R the actual covariance rank is exactly d+r0: all feasible differences have quotient in L0, so this is an upper bound; choose finitely many offset witnesses spanning L0 and one nonempty fiber giving d affine-independent tangent differences. The fiber sandwich ensures these witnesses lift for all sufficiently large R, and that the large full-dimensional reference slice in V contains a translated lattice basis's worth of independent differences (use its expanding relative-interior ball). Together the tangent and quotient witnesses give the lower rank. This distinguishes a thin projected congruence support from genuinely low-dimensional face fluctuation; it does not assume the full quotient is spanned. Under moving h=o(R) the normalized covariance of (U,W/H) still splits up to O(H/R), but its transverse block may vary or degenerate with h; no fixed-rank/eigenvalue rate is asserted without the fixed-phase hypotheses.

**Exact chain controls and finite coupling.** For independent geometric Haar valuations x,y,z with q=1/p and constraints x+y>=2N, y+z>=N, write u=x+y-2N>=0. Given u,z, the feasible y range is the integer interval [max(0,N-z),2N+u]. Its length and midpoint are
```
L=N+1+u+min(z,N),
M=(3N+u-min(z,N))/2.
```
Thus if U*,Z* are independent ordinary geometrics with parameter q, the conditional law of u,z is exactly their size-biased law with weight L/E[L]; given u,z, y has mean M and variance (L^2-1)/12. In particular put mu=q/(1-q), sigma2=q/(1-q)^2, T=min(Z*,N), Dbar=N+1+mu+E[T]. Then the exact excess covariance is
```
Cov(u,z) = -sigma2 Cov(Z*,T)/Dbar^2.
```
This follows by expanding the weighted expectations of u,z,uz under independent U*,Z*; cross terms cancel except the negative product of the two mean shifts. Hence finite precision genuinely couples the two excess coordinates even though their limiting law is independent. As N increases, E[T] tends to mu and Cov(Z*,T) to sigma2 exponentially up to polynomial factors, yielding negative covariance asymptotic -sigma2^2/N^2. Meanwhile Cov(u,y) tends to sigma2/2 and Cov(z,y) to -sigma2/2, by the conditional midpoint and the exact covariance identity. The scaled y/N tends to uniform [1,2], so the tangent coordinate (-x+y)/sqrt(2) has variance asymptotic N^2/6. The two bounded orthonormal quotient covariance eigenvalues tend to sigma2/2 and sigma2, from u/sqrt(2),z. This explicitly exhibits an O(1) unscaled mixed block and negative finite-precision dependence, not exact independence.

**Independent controls.** Use p in {2,3,5,7}, N in {1,2,3,5,8,13,21}. Compute the unnormalized ten moments of (1,u,z,y,u^2,z^2,y^2,uz,uy,zy) by expanding L and M above against independent geometric moments through degree3; truncated powers E[z^j min(z,N)^k] split a finite sum z<N and shifted geometric tail. Multiply by (1-q)q^(2N). Independently condition on y=0,...,2N-1 and the remaining tail y=2N+G, with x=max(0,2N-y)+G1,z=max(0,N-y)+G2 independent shifted geometrics. All 280 exact rational comparisons match. For p=2,N=5, the means (u,z,y) are (319/255,104/85,1922/255) and the three cross covariances (uz,uy,zy) are (-1216/21675,89152/65025,-24278/21675). These computations directly test the finite coupling formulas, not convergence by extrapolation.

**Scope.** This covariance splitting can diagnose which linear declared resources fluctuate on macroscopic optimal-face scales and which only through discrete excess modes, provided the weighted arithmetic-tree interface has the stipulated exact affine/congruence state model. It is not a claim that unrestricted arithmetic-tree costs have such a joint distribution, nor an intrinsic literal-one lower bound.


## Excess moment-generating domain, normal-fan growth transitions and critical tilts (24 December 2026)

**Overlap and primary-literature audit at f895323a0925342d744928f5dd5f1cfbc2c21d5a.** Checked THEORY.md, both topical indexes, canonical state/feasibility (959509a9), critical precision (e87f9c8d), profinite XXI (f4c4eb87), monomial-cover, affine transverse, multivariate chamber, moving-offset wall and covariance-rank sections. Prior results cover polynomial moments at fixed objective and threshold perturbations but not the precise exponential-moment domain or changes of optimal face under objective tilts. Primary framework: [Normal cones to a polyhedral convex set and generating efficient faces in linear multiobjective programming](https://math.ac.vn/acta/2000-volume25/1/normal-cones-to-a-polyhedral-convex-set-and-generating-efficient-faces-in-linear-multiobjective-programming) relates linear objectives to polyhedral faces; [Szenes–Vergne](https://arxiv.org/abs/math/0202253) supplies exponential-polynomial lattice sums in parameter chambers, and [Baldoni et al.](https://arxiv.org/abs/1410.8632) treats sliced parametric weighted sums. The following is a strict synthesis for geometric-precision resource distributions, not a new general normal-fan theorem.

**Setup and exact moment identity.** In the fixed-direction, fixed-offset version of the preceding weighted theory let P(t)={v:Bv>=Ct}, with pointed recession cone K0, objective ell strictly positive on K0 minus zero, reference optimum F of dimension d, value tau, quotient by V=span(F-F) denoted pi, and y0=pi(F). Let actual lattice states satisfy Bv>=R Ct+c and v in a+R Zt+Gamma, with full-rank Gamma and rational direction t chosen so the affine cosets are defined. Work along a viable congruence phase. Write S_ell(R)=sum q^ell(v), and let X_R be a state under the normalized weight. Its excess offset is W_R=pi(X_R)-R y0. For a rational linear functional g on the quotient (equivalently one vanishing on V when lifted), define M_R(g)=E[q^(-g(W_R))]. This is an exponential moment expressed in base q rather than e.

Define the changed objective ell_g(v)=ell(v)-g(pi(v)). Then exactly
```
M_R(g) = q^(R g(y0)) S_(ell_g)(R) / S_ell(R).
```
If ell_g is not strictly positive on K0 minus zero, this moment is infinite for every viable R. Indeed K0 is rational pointed and there exists a rational extreme ray with ell_g<=0; a nonzero lattice multiple in Gamma of that ray may be added repeatedly to any feasible lattice point with weights not tending to zero. Conversely if ell_g>0 on K0 minus zero the moment is finite: vertex-ray decomposition gives at least linear growth of ell_g off a bounded set. This sharp finite-R domain need not be the domain of the limiting excess distribution.

**Limit domain and three asymptotic phases.** Let K={w:B_i w>=0 for all rows i active on F} be the quotient's transverse recession cone. The limiting excess W0 exists on the viable affine quotient coset by the earlier theorem. Its moment E[q^(-g(W0))] is finite iff ell_g is strictly positive on K minus zero. The same ray argument applies using lattice L=pi(Gamma), and strict positivity gives geometric convergence. For ell_g positive on K0, let F_g be the (compact) minimizing face for ell_g on P(t), with dimension d_g and optimum tau_g. Refine the congruence period to the common lattice periods of F and F_g. Along each viable phase define C_0=vol_Lambda(F) T_0 and C_g=vol_(V_g intersect Gamma)(F_g) T_g using the preceding exact transverse constants for the corresponding objective and quotient face. Both are positive: empty projected cosets would imply no actual lattice point. Then
```
M_R(g) = (C_g/C_0) R^(d_g-d)
           q^(R [tau_g-tau+g(y0)]) [1+O(1/R)].
```
Use exponential errors for zero-dimensional individual faces where applicable. This follows directly by applying the exact transverse asymptotic to numerator and denominator of the identity. The bracketed exponent is always <=0, since the original F is a feasible candidate for the new objective.

There are exactly three alternatives within the finite-R domain.
1. Interior: ell_g strictly positive on K minus zero. Every feasible point projects to y0 plus an element of K; because ell_g vanishes on V, exactly F minimizes, so tau_g=tau-g(y0), d_g=d. The ratio converges to the finite moment of W0, equal to T_h(ell_g)/T_h(ell) with the same offset coset.
2. Boundary: ell_g nonnegative on K, zero on some nonzero w in K. The face F is still optimal, but a lift of w is feasible for a sufficiently small positive displacement from a relative-interior point of F (active inequalities nonnegative, inactive strict slacks). Thus F_g properly contains F, dimension d_g>d. In the finite-R domain the new face is compact; the same exponent is zero but the moment diverges polynomially as R^(d_g-d).
3. Exterior: ell_g negative on some w in K. The same feasible-displacement argument proves tau_g<tau-g(y0); the moment grows exponentially, times the polynomial indicated above. If instead the finite-R positivity condition already fails, the infinite-moment alternative applies.

Hence the precise limiting exponential-moment domain is the relative normal-cone interior given by strict positivity on K, while the larger finite-R domain can include both a polynomial transition and an exponential-growth region. This is stronger than a statement that covariance directions are bounded: bounded polynomial moments do not guarantee exponential integrability at all tilts.

**Critical window of width 1/R.** Fix any rational g_* in the finite-R domain, in particular a boundary tilt where the optimal face grows. Let g_R=g_*+j/R, with j in a fixed compact bounded set of quotient linear functionals. The critical transition satisfies
```
M_R(g_R)/M_R(g_*)
   = (1/vol(F_*)) int_(F_*) q^(-j(pi(x)-y0)) dvol(x)
       + O(1/R),
```
where F_* is the minimizing face for ell_(g_*) and the probability uses relative normalized volume there (for a point, evaluate at the point). Indeed after extracting M_R(g_*), the remaining factor is the expectation of q^(-j(pi(X_R/R)-y0)) under the tilted law. Apply the same fiber-cell integration proof as in the preceding joint-moment theorem to this smooth test on bounded sets. On the tails its growth is at most exp(C||w_*||/R) times a bounded factor on the scaled face and dilation collar; strict positivity of the fixed tilted transverse objective gives uniform geometric domination for all sufficiently large R. Boundary and lattice-discretization errors are O(1/R), uniformly for compact j. Thus a whole near-critical exponential-moment crossover is described by the volume-Laplace transform of the newly optimal face, rather than a potentially nonuniform neighboring-chamber constant.

**Exact triangle example with a finite critical tilt.** For independent Haar prime valuations x,y,z impose x+y,x+z,y+z>=N with N even, m=N/2, q=1/p. The original optimum is (m,m,m), tau=3m, d=0. Use g(w)=-alpha w_x, so the moment is E[q^(alpha(x-m)) | all three constraints]. The tilted objective is (1+alpha)x+y+z, strictly positive on K0=R^3_>=0 for alpha>=0. Its transverse cone at the original vertex has rays (-1,1,1),(1,-1,1),(1,1,-1). Their tilted costs are 1-alpha,1+alpha,1+alpha, giving boundary alpha=1. At alpha=1 the new optimum is the segment x in [0,m], y=z=N-x (dimension one); for alpha>1 optimum is the endpoint (0,N,N). This exhibits all three finite-moment phases.

Condition on x. For x<=m the pairwise y,z constraint is automatic after imposing y,z>=N-x; for x>m use the ordinary two-geometric sum tail after shifting both lower bounds by max(0,N-x). The exact tilted numerator divided by q^(3m) is
```
(1-q) [ sum_(j=0)^m q^((1-alpha)j)
    + sum_(j>=1) q^((1+alpha)j) (1+2 min(j,m)(1-q)) ].
```
The denominator divided by q^(3m) is C_even-3q^(m+1), C_even=1+3q, from the earlier exact triangle theorem. Thus for 0<=alpha<1 the moment tends to
```
(1-q)/C_even * [1/(1-q^(1-alpha))
    + A/(1-A) + 2(1-q) A/(1-A)^2],
A=q^(1+alpha).
```
At alpha=1 it is asymptotic to N(1-q)/(2 C_even). At alpha>1 it is asymptotic to [(1-q)/(C_even(1-q^(alpha-1)))] q^(-(alpha-1)N/2). The moment is finite at each finite N throughout these phases. Finally for alpha=1+s/N with real bounded s, the critical-window limit is
```
M_N(1+s/N)/N -> (1-q)/C_even * int_0^(1/2) q^(-s t) dt.
```
This follows directly from the Riemann sum in the first term and bounded second term, agreeing with the uniform-volume transform on the critical segment. It also specifies the continuous interpolation at s=0.

**Exact independent controls.** For p=2,3,5,7, N=2,4,6,10,16,24 and alpha=0,1,2,3, evaluate the geometric finite-head and infinite-tail formula above over rational numbers. Independently sum over x,y=0,...,N-1 and their tails >=N, imposing x+y>=N and multiplying by the exact tail probability q^max(0,N-x,N-y) for z (with x or y replaced by N in that cap when its tail is used). The tilted x-tail weight is (1-q)q^((1+alpha)N-alpha*m)/(1-q^(1+alpha)), the ordinary y-tail q^N. All 96 exact numerators match. For p=2,N=10 the conditional moments at alpha0,1,2,3 are 1,1735/1256,1815113/140672,447328347/1607680. The primary proof is the objective geometry and exact lattice sums, not extrapolation from these fixtures.

**Applicability.** This determines threshold-dependent exponential tails and the onset of new macroscopic resource modes in supplied positive arithmetic-tree valuation models with exact polyhedral/congruence states and geometric weights. It is not an assertion about unrestricted formula reachability or a literal-one integer complexity cost bound.


## Polyhedral resource large deviations and arithmetic local prefactors (24 December 2026)

**Overlap and literature audit at 9318a066c640a4577a0e5ec8b511f77fbecccbab.** Checked THEORY.md, both topical indexes, state/feasibility and structural-divisibility maps (959509a9,655bf4ce), critical precision (e87f9c8d), profinite XXI (f4c4eb87), monomial covering and all transverse, chamber, wall, covariance and exponential-moment sections. Prior work provides the conditional face law, exact geometric count prefactors and objective-tilt growth, but does not establish a full large-deviation law with moving affine/congruence restrictions or distinguish its continuum rate from exact local atom support. Standard background: [Dembo–Zeitouni, Large Deviations Techniques and Applications](https://link.springer.com/book/10.1007/978-3-642-03311-7); [Mörters, Large deviation theory and applications](https://www.mi.uni-koeln.de/~moerters/lectures/LDP.pdf), contraction and exponential tightness; [Szenes–Vergne](https://arxiv.org/abs/math/0202253), exponential-polynomial lattice sums. We derive the following directly from the supplied polyhedral model. It is a strict synthesis of the previous sections, not a priority claim about general large-deviation theory.

**Setting and good rate.** Let P={x:Bx>=b} be any nonempty rational polyhedron in R^r, not necessarily full dimensional, with ell a linear functional strictly positive on every nonzero recession direction. Let tau=min_P ell. For R tending to infinity, actual feasible states are
```
A_R={v : Bv>=R b+c_R, v in a_R+Gamma},
c_R=O(H_R), H_R=o(R),
```
with fixed full-rank lattice Gamma and any translated cosets a_R+Gamma. Take only a viable subsequence, A_R nonempty. Give its points probability proportional to q^ell(v), 0<q<1, and put Y_R=X_R/R. Then Y_R satisfies the large-deviation principle with speed R and good rate
```
I(x)=(-log q) [ell(x)-tau]    for x in P,
     +infinity               otherwise.
```
Specifically for open G and closed C, the lower/upper limits of R^-1 log P(Y_R in G or C) are bounded respectively by -inf_G I and -inf_C I. This is uniform in the sense that every viable moving sequence satisfying the stated o(R) offset hypothesis obeys the same rate. No common arithmetic phase or fixed direction in the offset is needed. Goodness follows because ell has compact sublevels on P.

**Proof of support approximation even for thin P.** Let V=span(P-P) and pi the quotient, y0=pi(P). The rows I0 tight throughout P have a common relative-interior point of P at which every other row is strictly slack. The cone of w in the quotient satisfying B_i w>=0 for i in I0 has no nonzero vector: any bounded lift would give a feasible sufficiently small relative-interior displacement not in V, contradiction. Thus the projected offsets pi(v)-R y0 of actual feasible points lie in a bounded polyhedron of norm O(H_R+1) (fixed row normals and right sides O(H_R+1); use the independent vertex bases, or compactness of the zero-recession cone). For each R choose one such offset from any actual feasible point, which exists by viability. The affine fiber has a translated lattice Gamma intersect V acting in V, of full rank there since V is rational. For any fixed x in the relative interior of P, approximate R x plus a bounded linear lift of the chosen offset by a point in this fiber's lattice, within its fixed covering radius. The active rows stay feasible; the other rows have slack of order R, dominating O(H_R+1). Thus the resulting point is feasible and differs from R x by O(H_R+1). This also works when V=0 with a single fiber point. For boundary x, take a relative-interior x' arbitrarily near it before passing to large R. This constructive approximation is why thin limiting polytopes and moving congruences cannot simply be ignored.

**Proof of exponential bounds.** Pointedness and fixed rational constraint normals give every vertex of the shifted real polyhedron norm O(R+H_R+1). Its recession rays are fixed; ell is strictly positive on all of them, so vertex-ray decomposition gives ell(v)>=c||v||-C R for constants c>0,C along large R. The lattice translate has uniformly O((T+1)^r) points in a norm ball of radius T; hence the total weight of ||v||>M R is at most a polynomial factor times q^((c' M-C')R), with c'>0 (take half the coercivity to sum the geometric tail). This proves exponential tightness after normalization. On any compact scaled set the number of lattice points is polynomial in R, and every limit point of feasible scaled states belongs to P because c_R/R tends to zero. Therefore the logarithmic upper bound for the unnormalized sum over a compact set is log(q) times the minimum ell on its intersection with P (or eventually absent for a disjoint compact set). Tail control extends this to closed sets. The support-approximation construction above gives, in any open set meeting P, an actual lattice point with scaled value arbitrarily close to any chosen relative-interior x in that set. Its individual weight proves the matching logarithmic lower bound. Applying these same estimates to the whole space gives log S_R/R -> tau log q, including the moving offsets and empty-phase exclusion. Division by this normalizer proves the rate. This proof does not need differentiability of the limiting moment function; such differentiability fails at the previously derived normal-fan walls.

**Contraction, polyhedral rate and tilted dual.** For any fixed rational linear resource map A, the scaled resource AY_R has good rate
```
J(z)=(-log q) [tau_z-tau],
tau_z = min{ell(x): x in P, A x=z},
```
with infinity for an empty slice. This follows by the continuous contraction principle (or directly by taking inverse images of open and closed sets). The epigraph of tau_z is the linear projection of the rational polyhedron {(x,h):Bx>=b, h>=ell(x)} under (x,h)->(Ax,h), hence is polyhedral; the lower function is attained when finite by coercivity. Therefore J is a closed convex piecewise-affine function on its polyhedral domain, even when the domain is lower dimensional. Its zeros are exactly the image of the original optimal face.

For a real resource tilt theta, the convex dual J*(theta) is sup_(x in P)[theta dot Ax-(-log q)(ell(x)-tau)]. When the modified objective ell-theta A/(-log q) is strictly positive on K0 minus zero, the exact weighted-tail argument gives this dual as the scaled log moment E exp(R theta dot AY_R) limit. For a negative recession direction the dual and finite-R moment are infinite. At a boundary with zero recession direction the LP dual may be finite (all modified recession costs nonnegative), while the actual unbounded lattice moment is infinite for every viable R by the infinite-ray argument in the prior section. The good rate is nevertheless recovered by taking the Legendre transform over the *strict* finite-moment domain: for a boundary finite dual approximate theta by (1-epsilon)theta, using the strictly positive original ell. Convexity gives limsup of the dual values at most the boundary value, lower semicontinuity gives the converse. Values at infinite dual cannot raise its Legendre supremum. This identifies exactly why a naive use of pointwise moment convergence at the boundary is not valid.

**Exact local rare-event prefactors.** For a rational specified resource z and affine local tolerance written as an equality A v=R z+d, add this to the original inequalities as two signed rows. The exact event is empty if its actual quotient coset is empty, even if z belongs to the continuum domain and J(z)=0. With fixed offsets and along a common viable arithmetic phase for the event and original model, let F_z be the minimum-ell face of P intersect {Ax=z}, with dimension d_z, and C_z its positive transverse leading constant from the earlier thin-fiber theorem. Then
```
Pr(A X_R=R z+d)
 = (C_z/C_0) R^(d_z-d) q^(R(tau_z-tau)) [1+O(1/R)].
```
The prefactor theorem follows by exact ratio of the two weighted counts and includes all lower-dimensional congruence constraints; zero-dimensional factors admit the stronger prior error. In a moving o(R) deviation from a reference slice, the same ratio uses its two moving transverse sums, not fixed-phase constants. Exact affine inequalities for rare regions are handled by adding their rows similarly. This refines the logarithmic LDP, which alone cannot guarantee positive atoms or determine their powers of R.

**Exact triangle projected-resource example.** For x,y,z independent Haar valuations conditioned on x+y,x+z,y+z>=N, project to x/N. In the normalized LP, for x=t>=0, minimizing y+z gives max(1,2-2t). The full optimum is3/2, so J(t)=(-log q)|t-1/2| for t>=0, infinite otherwise. The continuum rate is symmetric about1/2 within its domain, but the exact local prefactors are asymmetric. For even N=2m and integer k>=0, conditioning on x=k gives the unnormalized atom
```
Pr(x=k and constraints)
 = (1-q) q^(3m+|k-m|)             for k<=m,
 = (1-q) q^(3m+k-m) [1+min(2(k-m),N)(1-q)] for k>=m.
```
Indeed the conditional two-variable lower bounds are both max(0,N-k), and either imply the third sum requirement automatically or leave an ordinary shifted two-geometric tail. Divide by the exact original triangle probability q^(3m)[1+3q-3q^(m+1)]. At fixed t=k/N<1/2 the prefactor is bounded and positive; at fixed t>1/2 it is linear in N, because the optimum in the slice has a one-dimensional free segment. Both sides have the same absolute rate slope even though exact atoms differ by a polynomial factor.

**Thin-phase counterexample at zero rate.** For x+y>=N among two independent Haar valuations, the event x+y=N and x=y has perfectly valid continuum resource (1,0) for A(x,y)=(x+y,x-y) after scaling; its rate is zero. Nonetheless it is empty for all odd N. For even N its conditional probability is exactly
```
(1-q)^2 / [1+N(1-q)],
```
since both must equal N/2 and the denominator is the two-geometric tail. It tends to zero polynomially of order1/N on the even phase. Thus the continuous LDP and its zero set do not imply existence of a local exact value, even arbitrarily far along a parameter sequence.

**Independent exact controls.** For primes2,3,5,7 and even N=2,4,6,10,16, enumerate k=0,...,2N; independently condition on y=0,...,N-1 and its tail>=N, imposing k+y>=N and integrating z's exact lower bound max(0,N-k,N-y). All 324 atom numerators match the triangle formula. For p=2,N=10, conditional atom probabilities at k=2,5,8,11 are 4/157,32/157,16/157,3/157. For p=2,3,5,7,N=1..20, enumerate finite depth-N truncated valuation pairs and count x+y=N,x=y; all 80 exact counts equal zero for odd N and (p-1)^2 p^(N-2) for even N. These controls validate explicit atoms and phase support, not a numerical extrapolation of the general LDP.

**Scope.** The rate and prefactors apply only when the actual declared arithmetic-tree valuation/resource states are exactly given by the stated polyhedral/congruence model with geometric weight, or a proved finite union of such cells. The latter can be handled phase by phase or by choosing the minimum component rate, but different viability must be accounted for before a single global rate is claimed. No claim of general formula-state semilinearity or new intrinsic literal-one cost bound is made.


## Uniform projected local limit, face-volume density and excess-congruence phases (24 December 2026)

**Overlap and primary-literature audit at 76470088afa3c5f16360a6c54f01561ede548618.** Checked THEORY.md, both topic indexes, canonical state and feasibility (959509a9), critical precision (e87f9c8d), profinite XXI (f4c4eb87), affine congruence/conditional face, multivariate chambers, moving wall, moment/tilt and large-deviation sections. Prior exact local prefactors treat one fixed resource slice; prior tangential residue law compares finite lattice classes conditional on an offset. The following strict extension is uniform over a compact continuum of projected face-interior locations, with a normalized face-spline density and exact joint congruence restriction on the offset, including across interior slice-chamber walls. Classical background: [Xu, Application of multivariate splines to discrete mathematics](https://arxiv.org/abs/math/0505129) relates relative polytope volume and continuous/discrete truncated powers; [Szenes–Vergne](https://arxiv.org/abs/math/0202253) gives chamberwise partition sums; [Baldoni et al.](https://arxiv.org/abs/1410.8632) gives parametric sliced sums. The deduction below isolates the geometric-normalizer and quotient-residue weight for the arithmetic-resource distribution, not a new general spline theory.

**Setup.** Use the fixed-direction affine/congruence problem Bv>=R b+c, v in a_R+Gamma with fixed positive geometric weight q^ell(v), full-rank lattice Gamma, compact minimizing reference face F of dimension d, value tau, tangent V, Lambda=Gamma intersect V, quotient pi and y0=pi(F). Let K_c intersect Q be the fixed viable transverse offset coset along a congruence phase as in the earlier theorem. Its weight T=sum_(w in K_c intersect Q) q^ell(w). The full count is q^(R tau) R^d vol_Lambda(F) T [1+O(1/R)] (with the preceding exponential improvement for points).

Let A be a rational linear map to R^k, 1<=k<=d, such that A(V)=R^k. Use any fixed image lattice coordinates so projected resource values lie in A(a_R)+A(Gamma). Define
```
L_A=A(Lambda),   Lambda_0=Lambda intersect ker A,
F_z=F intersect {x:A x=z},   z in A(F).
```
Here L_A is full rank in R^k; Lambda_0 is full rank in the fiber tangent V intersect ker A of dimension d-k. On the relative interior of A(F), F_z has dimension d-k. Its normalized volume uses Lambda_0, and in zero dimension the volume is one.

For each offset w in K_c intersect Q, choose *any* representative v_w in the original lattice coset with pi(v_w)=R y0+w; it need not yet be feasible. Define the reachable resource class rho_R(w)=A(v_w) mod L_A. This is well-defined, since another representative differs by Lambda. Differences between offsets induce a homomorphism pi(Gamma)->A(Gamma)/L_A; translating a_R or R y0 merely changes its affine origin. For a prescribed resource p_R set
```
T_R(p_R)=sum_(w in K_c intersect Q, rho_R(w)=p_R mod L_A) q^ell(w).
```
This is the exact compatible transverse residue weight. Since A(Gamma)/L_A is finite, along a fixed transverse phase its possible nonzero values belong to a finite positive set: a change of affine origin only permutes residue classes. If desired refine the rational affine lattice phase by the finite order of this class translation to keep all coefficients fixed.

**Uniform local law.** For z=p_R/R in any compact subset of the interior of A(F), uniformly over these resource values, an empty compatible transverse sum implies Pr(A X_R=p_R)=0 exactly. Otherwise
```
Pr(A X_R=p_R)
 = R^(-k) [vol_Lambda0(F_z)/vol_Lambda(F)]
             [T_R(p_R)/T] [1+O(1/R)].
```
The formula uses local density on L_A, not on the possibly denser A(Gamma). Conditional on this exact resource value, the law of W_R=pi(X_R)-R y0 converges in total variation, uniformly over the same p_R, to probability proportional to q^ell(w) on the compatible set used in T_R(p_R), with error O(1/R). When d=k, the conditional offset error is exponentially small. Thus a microscopic class of a macroscopic resource may determine a nontrivial excess congruence even though their *scaled continuous* limits are independent. No assumptions of uncorrelated residue weights are used.

**Proof.** Projection of any actual state gives exactly the offset condition and the indicated class, proving the zero alternative. For a compatible offset write v=R f_z+a_w+l_w+u, where f_z lies in the slice F_z, a_w is a bounded linear lift of w, l_w in V is chosen using a fixed right inverse of A restricted to V to cancel A(a_w), and u lies in V intersect ker A. The last affine fiber consists of a translate of Lambda_0 precisely because the resource class matches. Both lifts have norm O(||w||). At every z in the compact interior set one can choose f_z with uniformly positive slack in every row inactive throughout F. To construct it, choose f in relint F; for some fixed epsilon>0, write each z=epsilon A f+(1-epsilon)z' with z' in A F (compact interior distance allows this uniform interpolation) and lift z' to F. The same convex combination in F gives the desired slack. Slices have uniformly bounded diameter, uniformly positive relative inradius in V intersect ker A, and finite fixed facet directions. Inactive inequalities on u differ from R(F_z-f_z) by O(1+||w||); as in the earlier fiber proof, inner/outer dilations with error beta=C(1+||w||) sandwich the actual set. Counting its translated lattice by bounded fundamental cells gives
```
N_R(w,p_R)=R^(d-k) vol_Lambda0(F_z)
            + O((R+beta+1)^(d-k-1)(beta+1))
```
when R>=beta and d>k, uniformly on the compact set. If d=k, exactly one lattice point is present when R>=beta. If R<beta use the upper dilation bound (at most one point for d=k). The previous geometric quotient tail estimate applies uniformly and the compatible mass is either zero or bounded below by a positive phase constant. Sum over the compatible cosets with q^ell(w) and divide by the full count. The same estimate with absolute errors inside the sum proves total-variation convergence of the conditional offset weights. This proof includes slice-combinatorial changes within the compact interior: no uniform lower slack is claimed at the outer boundary A(F).

**Face density and normalized coarea.** On the macroscopic scale the pushforward of uniform normalized volume on F has density
```
f(z)=vol_Lambda0(F_z)/vol_Lambda(F)
```
relative to Lebesgue measure normalized by the image lattice L_A. Indeed the exact integer sequence 0->Lambda_0->Lambda->L_A->0 admits a basis built from a kernel basis and lifts of an image basis. In these coordinates normalized product Lebesgue measure is the original measure; ordinary Fubini gives the integral of slice volumes and shows that f integrates to one. On finitely many rational polyhedral cells of A(F) the fiber vertices are affine functions of z with constant feasible-basis combinatorics; barycentric triangulation and normalized determinant volumes give a polynomial of degree at most d-k on each cell. This is the standard polytopal spline interpretation. For the limit density, the sum of T_R(p_R)/T over the distinct reachable classes is one; all classes have the same macro mesh density. Thus the residue weights disappear under continuous integration but remain in individual exact values.

**Parity example from the chain.** Let x+y>=2N, y+z>=N (independent Haar valuations). The optimal face is x+y=2N,z=0,y in [N,2N]. Take A=x-y. Tangential lattice generator (-1,1,0) maps to -2, so L_A=2Z whereas A(Gamma)=Z. Write u=x+y-2N. Target p'=x-y in [-2N,0] is compatible iff u congruent p' mod2. In the quotient limit u,z are independent ordinary geometrics, so the two conditional phase weights are 1/(1+q), q/(1+q). At these exact targets the normalized numerator is explicitly
```
Pr(x-y=p' and constraints)
 = q^(2N) (1-q) q^parity(p')/(1+q)
```
since x=(2N+u+p')/2,y=(2N+u-p')/2 are nonnegative and y>=N, leaving z unrestricted. Divide by q^(2N)[1+N(1-q)+q(1-q^N)]. Thus N Pr(x-y=p'|constraints) tends to the corresponding parity weight, not to one half. The continuous (x-y)/N law is uniform on [-2,0] with ordinary density1/2 and L_A-normalized density1. Conditional on p', the limiting u is geometric restricted to its parity class and z remains independent geometric. This exhibits arithmetic phase information lost by the macroscopic limit.

**A slice-wall example.** For two independent constraints x1+x2>=N,x3+x4>=N take A=x1+x3. The optimum face is a square in the coordinates x1/N,x3/N, and A(V) has lattice Z. The projected density is the triangular spline min(t,2-t) on [0,2]. For exact p' in [0,2N], the excesses u,v of the two constrained sums are nonnegative. The number of pairs x1+x3=p' given u,v is p'+1 for p'<=N, or p'+1-(p'-N-u)_+-(p'-N-v)_+ for p'>N. Under the base independent geometric excess law its mean is
```
C_N(p') = p'+1                                    if p'<=N;
          2N-p'+1+2q(1-q^(p'-N))/(1-q)             if N<p'<=2N.
```
Thus the exact conditional atom is (1-q)^2 C_N(p')/[1+N(1-q)]^2. In particular the uniform local law crosses the interior slice wall p'=N without changing the projected lattice phase; the density's polynomial pieces meet there. The parity example and the square show respectively phase-refined and phase-trivial spline laws.

**Independent exact replay.** For p in {2,3,5,7}, N in {1,2,3,5,8,13,21}, compare the chain numerator for every integer p' from -2N through0 to the independent y-sum with x=y+p', lower y=ceil((2N-p')/2), and unrestricted z. All452 exact rational values match. For the square, every p' from0 through2N was independently enumerated by x1=k,x3=p'-k and direct geometric lower-tail probabilities for x2,x4; all452 match. For p=2,N=5, chain atoms at -8,-7 are64/765 and32/765; square atoms at3,5,7 are4/49,6/49,11/98. These are 904 exact finite validations of the stated examples, not extrapolation for the local theorem.

**Transfer limit.** For supplied arithmetic-tree resource models with exact affine/congruence feasible states, this gives the interior local probability, finite excess-class diagnosis and slice density simultaneously. Resource maps whose macroscopic rank is smaller than the ambient output require first separating the zero tangent directions (those are governed by the discrete excess law). The theorem does not assert exact polyhedral attainability of arbitrary formulas or transfer to literal-one cost lower bounds.


## Two-scale local boundary law and vanishing face-spline order (24 December 2026)

**Overlap and literature audit at b1270449e8fbe3def653ceeaf50cd95c4fcbdfe8.** Checked THEORY.md, both indexes, canonical state/feasibility and structural-divisibility maps (959509a9,655bf4ce), critical precision (e87f9c8d), profinite XXI (f4c4eb87), weighted chamber/wall, local large-deviation and projected local-limit sections. The prior local theorem is uniform only on compact interiors of the macroscopic projection; the prior two-scale wall law covers moving precision thresholds but does not identify the shrinking slice dimension or the order of vanishing of the projected density. This is a strict synthesis: apply the two-scale transverse law to an exact resource equality on a boundary projection face and identify the inner dimension and matching continuous density. The spline-volume background [Xu](https://arxiv.org/abs/math/0505129) and chamberwise lattice/slice theory [Szenes–Vergne](https://arxiv.org/abs/math/0202253), [Baldoni et al.](https://arxiv.org/abs/1410.8632) are established. We derive the geometric-resource crossover, not a separate claim of novelty for polytopal splines.

**Boundary setup and exact relative law.** Use the fixed-reference model P={x:Bx>=b}, compact minimizing face F of dimension d, tau=min ell, and affine lattice actual states Bv>=R b+c,v in a_R+Gamma. Let A(V)=R^k as before (V=span(F-F)), and fix a rational boundary point z0 in A(F). The exact resource event is A v=R z0+h, with h=O(H), H=||h||+1=o(R). Add the signed equality rows A v>=R z0+h and -A v>=-R z0-h to the linear system. Its reference minimum is still tau and its minimizing face is F0=F intersect {Ax=z0}, of dimension d0<=d-k. Write V0=span(F0-F0), pi0 the quotient, y00=pi0(F0), Lambda0=Gamma intersect V0. Let T_h be the full moving geometric transverse sum for this equality-augmented reference, using all rows tight on F0 including the two signed A rows (so its quotient offsets satisfy A w=h exactly). The moving affine coset is pi0(a_R)-R y00+pi0(Gamma). Let C=vol_(Gamma intersect V)(F) T denote the original positive leading constant in the selected original phase.

Then, whenever the event's compatible transverse sum is nonempty, uniformly for H=o(R),
```
Pr(A X_R=R z0+h)
 = R^(-(d-d0)) [vol_Lambda0(F0)/C] T_h [1+O(H/R)].
```
If the transverse intersection is empty the event is exactly empty. If d0=0 the numerator count has exponential relative error, though the full ratio retains the denominator O(1/R) unless it too is sharper. This follows by the previous moving-offset wall theorem applied to the augmented system and division by the original count. Crucially T_h is retained completely, not evaluated at h=0. Its phase may change with the exact resource deviation, and it may be exponentially small in H.

**Secondary inward/outward optimization.** Consider a nonzero rational deviation direction u and h=L u for L tending to infinity with L=o(R), refining viable congruence phases as necessary. The inner homogeneous polyhedron in the quotient by V0 is
```
K(u)={w: B_i w>=0 for all original rows i tight throughout F0,
             A w=u}.
```
The objective ell descends to this quotient. Every feasible w has ell(w)>=0: lift it at a relative-interior point f0 of F0 and take a sufficiently small positive displacement, which satisfies all tight inequalities and retains the strictly slack ones. A negative ell(w) would contradict the optimality of f0. Equality occurs precisely for directions of the tangent cone to F at f0 whose A-image is u. In particular the inner minimum equals zero iff u belongs to the tangent cone of A(F) at z0. To see the image identity, for small epsilon>0, a tangent direction u in the polyhedral A(F) has z0+epsilon u in A(F), lift that point to F and take its displacement from f0; conversely any tangent displacement in F projects to a tangent displacement in A(F). This argument uses the actual feasible cones, not an arbitrary linearized tangent subspace. If the inner polyhedron is empty, no such homogeneous direction is viable; if feasible but u outside the tangent image, the inner minimum is strictly positive, since the objective is positive on every nonzero recession direction of K(u). The latter recession cone is the augmented transverse recession cone, whose positivity was proved in the earlier wall theorem.

For u pointing strictly inward, meaning z0+epsilon u belongs to the relative interior of A(F) for sufficiently small positive epsilon, the zero-cost minimizing inner set
```
Delta(u) = {w in pi0(V): w is a tangent direction of F at F0, A w=u}
```
has dimension m=d-k-d0. It is compact: a recession direction lies in pi0(V) with A-image zero and gives a tangent direction in F0 at its relative-interior point, hence lies in V0 and is zero in the quotient. It has the asserted full affine dimension because one can choose a point of relint F above z0+epsilon u. (The relative interior of a convex polytope maps onto the relative interior of its linear image; this also follows by mixing a fixed relative-interior point with a lift of a slightly extended image point.) Its displacement is strictly feasible for every inequality tight at F0 but not at all of F, proving full dimension d-k in the A-slice before quotienting by V0. Thus m>=0 exactly.

Apply the existing transverse local asymptotic again to T_h at scale L in this quotient, with its own affine offset and congruence lattice. Along any fixed viable inner phase it yields T_(L u) = C_inner L^m [1+O(1/L)] for strictly inward u, with positive phase constant C_inner (and exponential error if m=0). Consequently the full atom has leading shape
```
R^(-k) (L/R)^m * [vol_Lambda0(F0) C_inner/C]
```
with relative O(L/R+1/L). An inward resource approaching the edge can therefore vanish faster than the ordinary R^-k interior scale when m>0. For outward feasible u with positive inner minimum tau_inner, use the same formula with its inner face dimension and factor q^(L tau_inner), giving true mesoscopic exponential suppression. If u is tangent to another boundary face, use that direction's actual smaller inner optimum and phase; no common full-dimensional exponent is asserted. Viability is a real lattice condition at each scale, not just feasibility of K(u).

**Continuous spline matching.** The inward power m is exactly the near-boundary vanishing order of the macroscopic face-slice density, not just an arithmetic power. Let Lambda=Gamma intersect V and Lambda_ker=Lambda intersect ker A. The kernel of A along F has a quotient lattice Lambda_delta=pi0(Lambda_ker) after modding out Lambda0. In the slice F_{z0+epsilon u}, project displacements from f0 by pi0. Their images lie in epsilon Delta(u); for each w in Delta(u), a bounded lift satisfying A w=u gives a fiber along V0. Rows inactive at F0 have uniform positive slack at f0, so the same inner/outer dilation sandwich bounds that fiber between (1-O(epsilon)) and (1+O(epsilon)) dilations of F0 about a translated anchor. The lifts are uniformly bounded since Delta(u) is compact. Thus every inner offset fiber has volume vol_Lambda0(F0)+O(epsilon) in relative normalized units (or one in dimension zero). The lattice-normalized coarea decomposition of Lambda_ker into Lambda0 and Lambda_delta then gives
```
vol_Lambda_ker(F_{z0+epsilon u})
 = epsilon^m vol_Lambda0(F0) vol_Lambda_delta(Delta(u)) [1+O(epsilon)].
```
Divide by vol_Lambda(F) to obtain the macroscopic spline density's vanishing order. This identifies the geometric part of the exact two-scale atom formula; the additional transverse/phase constant still cannot be recovered from continuous volume alone.

**Exact square-to-edge crossover.** For independent Haar valuation pairs x1+x2>=N,x3+x4>=N, take A=x1+x3. The reference optimal face is a square, d=2,k=1; at its upper projected endpoint z0=2 the minimizing slice is a point (d0=0), so inward m=1. Let exact resource p'=2N+h with |h|=o(N). Write q=1/p, mu=q/(1-q). Under the base geometric excess law the expected number of split positions x1+x3=p' is exactly
```
C_N(h) = 1-h + 2 mu (1-q^(N+h))                    for -N<=h<=0;
C_N(h) = q^h [h+1 + 2 mu (1-q^N)]                  for h>=0.
```
The conditional atom is (1-q)^2 C_N(h)/[1+N(1-q)]^2. The first formula is the earlier interior square exact count. To derive the outward formula let U,V be independent geometrics before size bias, the two excesses above N. For h>=0 a split position exists iff U+V>=h, and the unrestricted count is (U+V-h+1)_+. Correct the upper individual caps by subtracting (U-N-h)_+ and (V-N-h)_+ (when either is nonzero feasibility is automatic). Since U+V has mass (k+1)(1-q)^2 q^k, the first expectation equals q^h[h+1+2mu], while each correction equals mu q^(N+h). This proves the exact formula. At h=0 both expressions agree; for h inward negative and |h| growing sublinearly, the atom is of order |h|/N^2, matching the triangular spline's linear vanishing. For h growing outward it is of order h q^h/N^2. At fixed h the full additive constant in C_N matters, and replacing it by |h| would be wrong. This exhibits a boundary resource crossover on both sides of the face's support.

**Exact controls.** For p=2,3,5,7, N=2,4,8,16,32, h=-min(N,7),...,+7, independently enumerate x1=k,x3=2N+h-k, 0<=k<=2N+h, and integrate x2,x4 by their exact geometric lower tails. Compare to the closed C_N formula times (1-q)^2 q^(2N), using rationals throughout. All268 match (including the inner boundary). For p=2,N=8 and h=-3,0,3 the exact conditional atom probabilities are19/320,383/12800,767/102400. These controls validate the example, not the general quotient proof.

**Scope.** This result separates boundary resource scarcity arising from a shrinking optimal-face slice (power m), excess cost beyond the face (inner exponent), and actual congruence viability (phase amplitude). It is applicable to exact declared arithmetic-tree valuation/resource models satisfying the affine/congruence hypotheses. It does not infer unrestricted formula-state attainability or new literal-one cost bounds.


## Rank-deficient joint resource local law with exact transverse output (24 December 2026)

**Overlap and literature audit at deffbc6a0445ce0ad437348087a4b28922df4d81.** Checked THEORY.md (a18e6d0a14e2314ce0a45b3e3407743c73852038), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and the canonical weighted proof (5b5137cffd95b7106af081eaf0b0b08907341792), especially exact affine/congruence, two-scale wall, covariance splitting, projected interior and projected boundary laws. The earlier projected interior theorem requires surjective tangential resource map and mentions the rank-deficient case without its joint formula. Covariance splitting and weak independence do not determine exact atoms or conditional phase viability. The result here is a strict synthesis: resolve joint exact output into its macroscopic tangential slice and a possibly growing transverse equality in the geometric quotient. It specializes to the prior interior local theorem at full tangential rank. Classical [Xu, Multivariate splines and polytopes](https://arxiv.org/abs/0806.1127) identifies slice volumes, and [Baldoni–Berline–Köppe–Vergne, Intermediate sums on polyhedra](https://arxiv.org/abs/1011.6002) studies lattice-projected slice integrals. We derive the following geometric-weight conditional local law, not a claim of priority for lattice coarea or spline theory.

**Setting.** Retain the fixed-reference affine/congruence model and hypotheses: actual states Bv>=R b+c, v in a_R+Gamma, geometric weight q^ell(v), compact optimal reference face F of dimension d with value tau, rational tangent V=span(F-F), Lambda=Gamma intersect V, quotient pi by V, y0=pi(F). The original transverse set is K_c intersect Q_R, with the same definitions as in the preceding interior theorem; it is viable and in a fixed original congruence phase, with weight T>0. Let A be an arbitrary rational linear map, taking its actual linear image as output space E. Define
```
U=A(V),  r=dim U,  bar pi:E->E/U,
bar A(pi(v))=bar pi(A v), L_A=A(Lambda),
Lambda_0=Lambda intersect ker A.
```
Choose any rational linear projection J:E->U which is identity on U. For an exact prescribed output p_R, write z=J(p_R)/R and h=bar pi(p_R)-R bar A(y0). The reference slice F_z=F intersect {J A x=z} has dimension d-r whenever z is in relint J A(F); its volume uses Lambda_0. Interpret the statement with dimension zero when r=0, or d=r. Assume z stays in a compact subset of that relative interior and H=1+||h||=o(R).

For each w in the original quotient lattice coset Q_R choose any v_w in a_R+Gamma with pi(v_w)=R y0+w. (Feasibility is not required.) Define the exact affine compatibility set
```
S_R(p_R)={w in K_c intersect Q_R : A(v_w)-p_R in L_A},
T_R(p_R)=sum_(w in S_R(p_R)) q^ell(w).
```
Representative independence follows by subtraction in Lambda. This condition simultaneously enforces bar A(w)=h and the residual integral class within U; neither may be dropped. On any nonempty S_R, differences belong to the lattice M=pi(Gamma intersect ker A), because a difference gamma whose A-image lies in A(Lambda) can be corrected by subtracting the corresponding element of Lambda. Conversely that lattice preserves compatibility. M spans ker bar A: for any rational w in the kernel a rational lift can be corrected by a rational vector in V to land in ker A, then cleared into the full-rank rational Gamma. Thus S_R is precisely K_c intersect the affine slice bar A(w)=h intersect a translate of M, not a product of independently compatible coordinate classes.

**Joint local law.** If T_R(p_R)=0, the exact output event is impossible. Otherwise, uniformly in this two-scale regime,
```
Pr(A X_R=p_R)
 = R^(-r) [vol_Lambda0(F_z)/vol_Lambda(F)]
             [T_R(p_R)/T] [1+O(H/R)].
```
Conditional on this exact output, the law of the transverse offset W_R=pi(X_R)-R y0 differs in total variation by O(H/R) from the normalized weights q^ell(w) on S_R(p_R). If d=r, the *numerator* count and conditional offset law have exponential relative/TV error O(q^(epsilon R)); the full atom ratio retains the original denominator's O(1/R) unless d=0. This relative statement includes exponentially rare compatible transverse targets, not only fixed h. The power is the tangential rank r, not the ambient resource dimension dim E.

Proof. The geometry of K_c intersect {bar A(w)=h} has fixed rational row normals and RHS O(H). Its recession cone is contained in that of K_c, where ell is strictly positive off zero. Its compatible lattice is a translate of M in its affine equality space; if additional inequalities make a thin face, no full-dimensional point assumption is needed. Each vertex is O(H) by the fixed row system. Recession rays admit fixed integral multiples in M. Applying the vertex-ray floor subtraction argument from the two-scale wall theorem to any compatible lattice point gives another of norm O(H). Hence T_R(p_R)>=q^(C H), and ell(w)>=alpha||w||-C' H on the sliced polyhedron. Uniform polynomial lattice counts yield E[(1+||w||)^j]=O(H^j) for its normalized weights and exponentially small weighted polynomial tails beyond epsilon'R, exactly as in the earlier moving-wall proof. This argument is needed because a fixed absolute bound on rare-event errors does not establish relative convergence.

Choose a reference anchor f_z in F_z with uniform positive slack for every row inactive throughout F. The interpolation argument of the surjective interior proof applies to J A restricted to V, including r=0. Every compatible w admits an affine lift v=R f_z+a_w+l+u, with a_w a bounded linear lift of w, l in V chosen by a fixed right inverse of J A|V to enforce J A v=J p_R, and u in V intersect ker A. Since bar A(w)=h, this equality enforces the whole real output. The correction l has norm O(||w||): J p_R=R z, so only J A(a_w) needs canceling. The affine output fiber is a translate of Lambda_0 precisely by the integral class condition. Its inactive inequalities differ from the reference R(F_z-f_z) by O(1+||w||); its uniformly positive slack and bounded facet geometry give the prior dilation sandwich and lattice cell count. In positive dimension d-r the resulting fiber count is R^(d-r) vol_Lambda0(F_z) plus O((R+beta+1)^(d-r-1)(beta+1)) for beta=O(1+||w||) and beta<=R; use the upper dilation bound otherwise. In dimension zero the count is exactly one for beta<=R and at most one otherwise. Sum weighted errors relative to T_R(p_R) using the conditional moments above. Divide by the original normalizer. Summing the absolute fiber errors before normalization also proves the conditional total-variation bound. Projection of any actual state must satisfy the compatibility condition, proving the exact-zero assertion. The volume is uniformly positive on the chosen compact interior. This completes the proof.

**Mixed discrete/continuous limit.** For fixed quotient output h and phase, the image of the exact transverse lattice W in E/U is discrete. Jointly the macroscopic J A X_R/R tends to the face-volume spline with density vol_Lambda0(F_z)/vol_Lambda(F) relative to L_A-normalized Lebesgue measure on U, while bar pi(A X_R)-R bar A(y0) tends to bar A(W). These two limits are independent by the preceding tangential/transverse moment theorem (or by summing the local formula over the residual class for each w). Nonetheless individual exact outputs have the coupled class condition above. It is possible for an exact interior macro location and individually viable quotient output to be jointly impossible.

**Exact arithmetic-chain family.** For three independent Haar valuations x,y,z, constrain x+y>=2N,y+z>=N. As before the optimum face is the segment x+y=2N,z=0,y in [N,2N], d=1. For a in {1,2}, use the two-output map A_a(x,y,z)=(x-y,a(x+y)+z), with tangent rank r=1, L_A=2Z in the first component. Write the exact output as (j,2aN+h), where -2N<=j<=0 and j,h integral. In quotient coordinates u=x+y-2N,z, compatibility is
```
u,z>=0, a u+z=h, u congruent j mod 2.
```
Any compatible pair gives exactly one actual state, x=(2N+u+j)/2,y=(2N+u-j)/2, so x>=0,y>=N; no additional clipping is needed even when h is large. The exact atom is
```
Pr(A_a=(j,2aN+h) | constraints)
 = (1-q)^3 q^h [sum_(0<=u<=floor(h/a), u congruent j mod2) q^(-(a-1)u)]
   / [1+N(1-q)+q(1-q^N)]
```
with empty sum zero, including h<0. This follows by the exact state weight (1-q)^3 q^(2N+h-(a-1)u), summed and divided by the existing chain normalizer. For a=1 the quotient weights are equal within the h slice; the number is floor(h/2)+1 for even j and floor((h+1)/2) for odd j. For a=2 the weights are genuinely geometric and the dominant compatible u lies as near floor(h/2) as its parity permits, exhibiting both shrinking excess mass and a finite residue phase. At h=0 an odd j is impossible though the exact quotient h=0 is individually viable and the macro j/N lies in the segment. At h>=0 growing, the leading scale is R^-1 times this discrete geometric sum, not R^-2.

**Exact replay.** For p=2,3,5,7, N=1,2,4,8,16, h in {-2,-1,0,1,2,3,5,8,13}, a=1,2 and each j=-2N,...,0, independently enumerate nonnegative x,y with z=2aN+h-a(x+y)>=0 and test both constraints and x-y=j. Compare integer-scaled weights p^(K-x-y-z), K=2N+max(0,h)+3, to p^(K-2N-h+(a-1)u) summed over the displayed compatible u. All 4824 exact comparisons matched, including 1444 exact empty slices. For p=2,N=4,a=2,j=-3,h=0,3,8, the scaled numerator weights are respectively 0,16,80 (K=11,14,19). The finite controls validate these explicit joint outputs, not the general asymptotic proof.

**Transfer boundary.** This gives a compact resource-interface state for exact affine/congruence valuation models on supplied arithmetic trees: macro rank, kernel lattice, and one simultaneous quotient class/weight, with a uniform local error even when the transverse resource grows sublinearly. Independent coordinate feasibility and ambient-dimensional density are insufficient. No general unrestricted formula-reachability or intrinsic integer-complexity cost claim is made.


## Information rank and exact residual-class entropy of arithmetic-resource projections (24 December 2026)

**Overlap and literature audit at b9220c648bca41b196b1f94461d2bd4c72b605a3.** Checked THEORY.md (5359f39f05bbbb401431fdaf3ae181b41ace0793), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural-divisibility/reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (0ef578df67cce3409a706452286a4b3f14235104), including affine/congruence conditional face laws, covariance rank, projected local laws, boundary crossover, and rank-deficient exact resource classes. These identify weak limits, local mass and rank but not entropy or information retained by the microscopic class. The result is a strict synthesis: the rank gives the logarithmic entropy coefficient, and the exact simultaneous quotient class gives the complete finite residual information about the transverse state. Background is [Rényi, On the dimension and entropy of probability distributions (1959)](https://web.eng.ucsd.edu/~massimo/ECE287C/Handouts_files/RA%3F%28C%29nyi1959_Article_OnTheDi%20mensionAndEntropyOfProb.pdf) (quantization dimension and entropy) and [Wu–Verdú, Fundamental Limits of Almost Lossless Analog Compression](https://www.stat.yale.edu/~yw562/reprints/renyi.isit09). We derive the exact finite correction for the varying arithmetic lattice distribution; no priority claim is made for information dimension or entropy under ordinary scalar quantization.

**Setting and residual class.** Use the fixed viable congruence phase of the rank-deficient joint resource local law. Thus P_R={v:Bv>=R b+c}, actual lattice a_R+Gamma, q in (0,1), objective ell, compact optimizing face F of dimension d, tangent V, Lambda=Gamma intersect V and quotient offset W_R=pi(X_R)-R y0. Let W denote the limiting geometric quotient variable on the fixed viable coset, proportional to q^ell(w). For a rational output map A with actual linear image E, put U=A(V), r=dim U, L_A=A(Lambda), and select rational projection J:E->U as above. Choose a fixed offset w_* in the compatible transverse lattice coset and for each R any representative v_{R,*} in the original affine lattice with pi(v_{R,*})=R y0+w_*. It need not be feasible. For w in the same coset define
```
C_A(w)= [A(v_{R,w}-v_{R,*})] in A(Gamma)/L_A.
```
This is independent of representative and of R in the fixed phase: w-w_* determines the difference modulo Lambda. The finitely generated abelian group G_A=A(Gamma)/L_A can have both free and finite torsion components. Its class records the transverse resource equality and residual tangential lattice phase jointly. In actual states C_A(W_R)=[AX_R-A(v_{R,*})], so the class is a deterministic function of either W_R or AX_R (at the given R). Changing the base only translates class labels and leaves entropy unchanged.

Let f_A be the volume spline of the uniform face law pushed forward by J A; use L_A-normalized Lebesgue measure on U, and a point of mass one for r=0. All entropy uses natural logarithms, with H discrete Shannon entropy and h differential entropy in the specified normalized measure.

**Entropy and exact information theorem.** As R tends to infinity along the fixed viable phase,
```
H(AX_R) = r log R + h(f_A) + H(C_A(W)) + o(1),
H(AX_R,W_R) = r log R + h(f_A) + H(W) + o(1),
I(AX_R;W_R) = H(C_A(W)) + o(1).
```
In particular I(AX_R;W_R | C_A(W_R)) tends to zero. The class is an asymptotically information-sufficient discrete interface to the transverse state, even when the ambient output is rank deficient, when exact atoms are rare, or when a class is missing. This claim is stronger than weak independence of the scaled output and W_R; their exactly observed lattice phase can retain nonzero information. The entropy coefficient of log R is the rank on the optimizing tangent, not the ambient output dimension or the covariance rank including bounded transverse fluctuations.

**Proof.** Pick a bounded fundamental parallelepiped D of L_A (volume one in normalized coordinates). For each class c in G_A the J projections of actual candidate outputs with that class belong to one translate of L_A; there is exactly one full output per such lattice projection because the component modulo U is fixed. Spread the mass of output p uniformly over the cell (Jp+D)/R in U, within its class label. The cells tile U for each admissible class, and nonfeasible points have zero mass. Call the resulting mixed density g_R(c,t). It equals R^r Pr(AX_R=p) on the respective cell. Consequently
```
H(AX_R)-r log R = -sum_c int_U g_R(c,t) log g_R(c,t) dt.
```
The r=0 case uses counting measure on a singleton, and the formula still holds. For a fixed c, the compatible offset set consists of exactly those w with C_A(w)=c; this is independent of R after the chosen translation. For almost every interior t of J A(F), the lattice point attached to the cell differs from Rt by a uniformly bounded amount. The rank-deficient resource local law gives
```
g_R(c,t) -> Pr(C_A(W)=c) f_A(t).
```
Here the output deviation modulo U for a fixed class is fixed, even if the class is represented by infinitely many w. The conclusion follows at every interior continuity point of the spline; the finitely many lower-dimensional slice walls need not be considered. Outside the compact projected face, the earlier outer dilation sandwich shows that any compatible w contributing to a cell separated from the face must have norm at least a positive constant times R, for all large R. The geometric tail bound then gives pointwise convergence to zero there. No approximation at the moving boundary itself is required because its relative measure is zero (in r=0 there is no boundary issue).

For entropy convergence, a uniform integrable envelope is essential; convergence in probability or total variation alone would not suffice. The original transverse tail has ell(w)>=a||w||-b at fixed offsets. The entire affine fiber at w lies within distance O(1+||w||) of R F (the outer dilation bounds), so the slice along V intersect ker A has diameter O(R+1+||w||). Lattice point counting by a fixed fundamental cell uniformly bounds every such slice by C(R+1+||w||)^(d-r), including rank zero. Divide by the original normalizer bounded below by c0 q^(R tau) R^d and multiply by R^r. This bounds g_R(c,t) by a constant times the sum of (1+||w||)^(d-r) q^ell(w) over compatible offsets contributing to that cell. The free coordinates of the finitely generated group G_A are rational linear functions of w-w_* and the torsion part is finite; therefore each contributing w has ||c||<=C(1+||w||) for a fixed word norm. Also ||t||<=C(1+||w||) because the original state norm is at most C(R+1+||w||), R>=1, and the jitter cell is bounded. Polynomial lattice-point counts and exponential weights now give the uniform envelope
```
0 <= g_R(c,t) <= C' exp(-delta(||c||+||t||))
```
for some delta>0. It also bounds the zero-dimensional case. A square root of the same exponential envelope times a constant dominates |g_R log g_R|, using |x log x|<=C sqrt(x) on a bounded interval including zero. This is integrable over counting measure on G_A (polynomial group growth) times Lebesgue measure. Dominated convergence proves the first entropy identity and finiteness of its limiting terms; the compact bounded spline has finite h(f_A).

For the joint law with W_R, label the jittered density by w itself instead of c. The identical cell entropy identity now gives H(AX_R,W_R)-r log R. At a fixed w the exact compatible affine output class is determined, and the single-fiber count from the local theorem gives the limit Pr(W=w) f_A(t) almost everywhere. The same envelope proof works with ||w|| in place of ||c||, with no compatibility sum needed. Dominated convergence gives the second identity. Finally H(W_R)->H(W) follows by the original fiber count and the exponentially dominated quotient probabilities. The chain rule yields I(AX_R;W_R)=H(AX_R)+H(W_R)-H(AX_R,W_R)=H(C_A(W))+o(1). The class probabilities themselves are exponentially dominated and converge, hence H(C_A(W_R))->H(C_A(W)). Since the class is a function of both variables, the conditional information identity subtracts exactly H(C_A(W_R)), proving the last assertion.

**Two simultaneous resource maps.** Let A,B be any two rational maps, with joint map D=(A,B). Define K_M=h(f_M)+H(C_M(W)) for M=A,B,D, always using the corresponding image lattice and affine class. The preceding result for these three maps yields
```
I(AX_R;BX_R)
 = (r_A+r_B-r_D) log R + K_A+K_B-K_D + o(1).
```
The rank coefficient is exactly the dimension of the intersection of their pulled-back row spaces in V*: the rank of the stacked map is the dimension of their row-space sum. Thus duplicated tangential information costs logarithmic redundancy, whereas arithmetic coupling alone can give a finite nonzero residual even when the tangent row spaces are disjoint. The finite correction requires the actual joint class and spline, not the sum of coordinate corrections. This provides a quantitative criterion for selecting a compact simultaneous resource description on a supplied arithmetic tree.

**Exact chain examples.** For x+y>=2N,y+z>=N the optimizing segment is x+y=2N,z=0,y in [N,2N]. The limiting excesses U=x+y-2N and Z=z are independent ordinary geometrics with mass (1-q) q^u. For A=x and B=y the ranks are1,1 and joint1. Each image lattice is Z, and the joint tangent lattice is generated by (-1,1); each normalized face projection is uniform on a length-one interval in the corresponding lattice coordinates. Both individual classes are trivial, while the joint class records U. Therefore
```
I(x;y) = log N - H(U) + o(1),
H(U)=-log(1-q)-q log(q)/(1-q).
```
For A=x-y and B=x+y+z (subtract the constant 2N in B), ranks1,0,joint1. The normalized lattice length of the first face projection is one because L_A=2Z; the joint projection uses the same tangent lattice. The exact classes are parity(U), U+Z, and their pair. Thus
```
I(x-y;x+y+z) -> I(parity(U);U+Z) > 0.
```
Indeed Pr(U+Z=h)=(h+1)(1-q)^2 q^h, and conditional U is uniform on 0,...,h. The conditional probability of even U is (floor(h/2)+1)/(h+1); the unconditional even probability is 1/(1+q). In particular h=0 forces even, whereas the unconditional odd probability is positive, proving strict nonindependence. The limiting finite information is computed by subtracting the expectation of the binary entropy of the preceding conditional probability from the entropy of the unconditional parity. This gives an explicit case where zero tangential redundancy coefficient does not imply zero information.

**Exact count controls and numerical entropy illustration.** Enumerate u=x+y-2N,z>=0,u+z<=36, y=max(0,N-z),...,2N+u, x=2N+u-y, with exact integer-scaled weights p^(36-u-z), for p=2,3,5 and N=8,32,128,512. Independently check the total by counting N+u+min(z,N)+1 allowed splits at each u,z; verify all six marginal/joint histograms for (x,y), (x-y,U+z) have the same exact total weight. All12 totals and72 histogram checks match. Evaluate entropies numerically on these explicitly truncated distributions only. At N=512, p=2 the observed I(x;y)-log N is -1.37662 versus predicted -1.38629; I(x-y;x+y+z) is0.13217 versus the limiting0.12919 (latter evaluated on the truncated product geometric law). For p=3 the corresponding values are -0.94855 vs -0.95477 and0.18810 vs0.18624; p=5 gives -0.62112 vs -0.62550 and0.20672 vs0.20548. These illustrate convergence; the exact finite count checks do not establish the entropy theorem, which follows from the dominated-convergence argument.

**Transfer boundary.** The information rank and finite arithmetic residual are for supplied exact affine/congruence resource models with geometric weights and compact minimizing face. They provide a principled compression objective for simultaneous valuation/order resource interfaces. They do not prove exact semilinear attainability of arbitrary formula states, nor a new intrinsic literal-one complexity lower bound or a general computational complexity result.


## Rényi spectrum, sharp maximal atom and optimal finite resource lists (24 December 2026)

**Overlap and literature audit at a1b7a3d5a54b5b17a43f36739dc9ee3030094f93.** Checked THEORY.md (14b18cf8bcef9131a59d1d7f15a0d44a7f361dc9), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (a6a08323d9f3542fdef0c1117d6dae31eecc30c3), particularly the projected interior/boundary laws, arbitrary-rank joint local law and information-rank/class entropy theorem. The preceding Shannon entropy law and pointwise interior probability do not control the largest atom, higher-order collision power sums, or best finite list capture across moving boundary slices. This is a strict synthesis spanning the full positive Rényi family, the supremum endpoint, and an optimal resource-list theorem. Background: [Rényi, On Measures of Entropy and Information (1961)](https://projecteuclid.org/euclid.bsmsp/1200512181) and [Entropy Density and Mismatch in High-Rate Scalar Quantization with Rényi Entropy Constraint](https://arxiv.org/abs/1108.1730). The independent argument here is for the varying geometric lattice distribution and its explicit class factor, not a novelty claim for standard quantization entropy.

**Setup.** Use exactly the fixed viable phase and notation in the information-rank theorem: positive geometric weight q^ell, compact optimal reference face F of dimension d, tangent V, lattice Lambda, quotient geometric variable W and actual W_R, rational resource map A, tangent output space U=A(V) of dimension r, image lattice L_A, and exact class C_A(W) in G_A=A(Gamma)/L_A with chosen harmless affine base. Let pi_c=Pr(C_A(W)=c). Write f=f_A for the face-volume probability spline on U, with Lebesgue measure normalized by L_A, including the singleton point measure for r=0. Denote by p_R(p) the exact conditional probability of output p=A X_R. The earlier jitter construction gives mixed density g_R(c,t) equal to R^r p_R(p) on the class-specific cells of volume R^-r, converging almost everywhere to g(c,t)=pi_c f(t), and uniformly bounded by an integrable exponential envelope C exp(-delta(||c||+||t||)). All of these assertions use the original compact optimal-face and fixed-lattice geometric hypotheses; no arbitrary formula-state attainability is assumed.

**Full positive-order power sum theorem.** For every fixed real alpha>0,
```
R^(r(alpha-1)) sum_p p_R(p)^alpha
  -> [sum_c pi_c^alpha] [int_U f(t)^alpha dt].
```
For alpha!=1 take log divided by 1-alpha, and at alpha=1 use the previous Shannon theorem:
```
H_alpha(A X_R)=r log R+H_alpha(C_A(W))+h_alpha(f)+o(1).
```
Here H_alpha and h_alpha are respectively discrete and lattice-normalized differential Rényi entropy. The power formula is immediate from the exact cell identity int sum_c g_R^alpha=R^(r(alpha-1))sum p_R^alpha and dominated convergence by the alpha-th power of the exponential envelope; this is a valid integrable bound even for alpha<1. Neither the rank nor the finite arithmetic correction can in general be computed from independent coordinate entropies. For the joint law of (A X_R,W_R), label by w instead of its class: the same result replaces sum_c pi_c^alpha by sum_w Pr(W=w)^alpha. The pointwise limit and envelope for this density were proved in the Shannon section. We do not assert a finite order-zero entropy when the lattice output has infinite support.

For alpha=2 the formula is the exact leading collision probability of two independent arithmetic-resource draws. More generally positive integral alpha is the probability all alpha such draws have the same output. The product form isolates the geometric collision integral and the genuinely discrete joint class collision probability. This interpretation uses independent draws from the same conditioned model, not independent resource coordinates.

**Sharp maximal-atom theorem (order infinity).**
```
R^r max_p p_R(p) -> (max_c pi_c) ||f||_infinity.
H_infinity(A X_R)=r log R+H_infinity(C_A(W))+h_infinity(f)+o(1).
```
The infinity norm is the essential supremum for L_A-normalized measure. This is not deduced just from L^alpha convergence for finite alpha: a moving boundary spike could invalidate that inference. Here the geometry rules it out.

Proof. For the lower bound take a class attaining max pi_c and an interior continuity point of f whose value is arbitrarily close to its essential supremum. Its compatible class grids have mesh1/R. The interior local law gives the corresponding scaled atom tending to pi_c f(t), proving the lower bound. The r=0 case is the same statement for the singleton resource macro-coordinate. For the upper bound choose a sequence of near-maximal scaled atoms. The exponential bound for g_R makes classes escaping to infinity or macro-coordinates escaping to infinity negligible, and the lower bound is positive. Thus pass to a subsequence with fixed class c and Jp_R/R converging to z. Fix a compatible transverse offset w. The actual scaled fiber lies O((1+||w||)/R) from F by the outer dilation bound, and every point of this output fiber has J A value Jp_R/R. Any accumulation point of these bounded fibers therefore belongs to the reference slice F_z. In fixed coordinates along the kernel V intersect ker A (using affine lifts that converge after scaling), their lattice counts divided by R^(d-r) have limsup at most vol_Lambda0(F_z), or zero if the slice is empty. Indeed all scaled points eventually lie in any prescribed neighborhood of the limiting compact slice, and the contribution of the scaled fundamental cells is contained in a slightly enlarged neighborhood. Let the enlargement tend to zero. This works for a lower-dimensional limiting slice (zero relative volume), or for d=r where each fiber has at most one point.

The previous uniform O((R+1+||w||)^(d-r)) fiber bound supplies a summable weighted dominator after scaling. Summing the limsup over w and dividing by the exact leading normalizer yields limsup scaled atom <= pi_c vol_Lambda0(F_z)/vol_Lambda(F). A boundary slice volume is no larger than the essential supremum of the interior volume spline: for a point z' in any open interior subset of the projected face, pick a lift to F; convex combinations with F_z embed a translated (1-epsilon)-dilate of F_z in the slice at (1-epsilon)z+epsilon z'. As z' varies over that open subset, the resulting slice-volume lower bound holds on a positive-measure interior set. Send epsilon down to zero. Thus the essential supremum bounds every boundary slice; for a point projection the claim is immediate. This proves the upper bound and the sharp law, including arbitrarily moving boundary targets. The same proof with fixed w as class gives the maximum of the joint law (A X_R,W_R), replacing max_c pi_c by max_w Pr(W=w).

**Optimal finite output lists.** For r>0 let L_R(k) denote the largest probability that can be captured by a list of at most k exact outputs. Define for s>=0
```
M(s) = sup { int_S g dmu : mu(S)<=s },
mu = counting measure on G_A times normalized volume on U.
```
Equivalently M(s) is the integral of the decreasing rearrangement of g over its first s units of measure (include a fractional level set if needed). For any integer k_R with k_R/R^r -> s<infinity,
```
L_R(k_R) -> M(s).
```
Proof. The mixed space is nonatomic since r>0. The cells of g_R all have measure R^-r, so the supremum of its integral over sets of measure <=k_R R^-r is exactly the sum of its k_R largest atom masses: whole cells can be chosen after sorting, and partially selecting equally dense cells cannot improve the total. Dominated convergence gives ||g_R-g||_1->0, so the two supremums for the same measure budget differ by at most this L1 error. The value function M is Lipschitz with constant ||g||_infinity (remove/add at most the extra requested measure), proving the limit at varying s. For a fixed desired capture 1-epsilon in (0,1), the smallest required list size divided by R^r converges to the unique s with M(s)=1-epsilon. Indeed M is continuous, tends to1, and is strictly increasing until it reaches1: while uncaptured positive density remains, a positive-measure portion of it can be added. One can justify optimal sets by superlevel sets and a fractional boundary level, using nonatomicity. Squeezing at s plus/minus any small positive number gives the inverse limit. For r=0 the previous class distribution convergence in total variation directly gives optimal fixed integer list capture; no nonatomic interpolation is asserted.

This identifies not just an entropy scaling but a sharp operational state-compression constant at any fixed allowed missing mass. It can distinguish two resource systems with the same tangent rank and the same continuous volume law but different arithmetic class distribution.

**Exact parity fixture.** Take two independent Haar valuations x,y constrained by x+y>=N, with q=1/p and D=1+N(1-q). Let A=x-y. Then the optimum segment gives r=1, lattice L_A=2Z, normalized projected spline f=1 on [-1,1] (normalized measure of this interval is one). Its limiting class probabilities are pi_even=1/(1+q), pi_odd=q/(1+q), after translating the phase by N. For an exact integer j=x-y let
```
m_j=|j|+2 max(0,ceil((N-|j|)/2)), K=(1-q)/[(1+q)D].
p_N(j)=K q^(m_j-N).
```
This follows by summing the geometric tail over the smaller valuation with x+y>=N. For |j|<=N there are N+1 outputs of parity N with mass K, and N of opposite parity with mass K q. Outside this interval the two tails each have masses K q^k, k>=1. Consequently every alpha>0 has the exact finite-N formula
```
sum_j p_N(j)^alpha
  = K^alpha [(N+1)+N q^alpha+2 q^alpha/(1-q^alpha)],
max_j p_N(j)=K.
```
Thus N^(alpha-1)sum p_N^alpha -> (1+q^alpha)/(1+q)^alpha, and N max p_N ->1/(1+q), exactly the class factors. The optimal finite-list capture at scale k/N->s is
```
M(s)=pi_even min(s,1)+pi_odd min(max(s-1,0),1).
```
In particular a list of roughly N outputs captures only pi_even, not all the mass, despite the normalized continuous support having volume one. The optimal use of the list depends on arithmetic parity. This is not a claim that the exterior tails have zero mass at finite N.

For joint A'=(x+y,x-y), r remains one, but its class now records the entire geometric excess u=x+y-N (parity is determined). The N+u+1 split positions have equal mass K' q^u, K'=(1-q)^2/D. Exactly
```
sum_p p_N(p)^alpha=(K')^alpha
    [(N+1)/(1-q^alpha)+q^alpha/(1-q^alpha)^2],
max_p p_N(p)=K'.
```
The limiting scaled power constant is (1-q)^alpha/(1-q^alpha), and maximal constant1-q, matching the often more informative joint class. Both maps have identical macroscopic tangent rank; their collision and finite-list precision differ for purely arithmetic reasons.

**Exact controls.** For p=2,3,5,7, N=1,2,4,8,16,32, alpha=1,2,3,4, sum the directly computed exponent weight p^(-alpha*(m_j-N)) for j from -N-12 to N+12, append the exact two geometric tails, and compare to the displayed bracket. All96 rational power-sum brackets match. For the joint map, independently count all splits x=0,...,N+u for u=0,...,12, append the exact arithmetic-geometric tail and compare its displayed bracket; all96 match. For alpha=1 verify that the maximal normalized exponent weight in each finite window equals1 and that the tail only decreases; all24 pass. Total216 exact checks. The controls concern these example power sums; the general power, supremum and list limits follow from the dominated local law and geometric slice upper bound proved above.

**Transfer boundary.** These results give sharp resource collision/guessing and optimal list-compression bounds when an arithmetic-tree state is described by the verified affine/congruence geometric model. They do not imply arbitrary formula states satisfy that model, nor imply an intrinsic integer-complexity or computational-complexity lower bound.


## Finite resource-cell mixtures: rare-phase Rényi transitions and distinct typical versus worst-case rank (24 December 2026)

**Overlap and literature audit at 56c1b5f932956252b41c94dde9b8927c93d85653.** Checked THEORY.md (b4dd72231570182099a9239cc7c40714882b5a3b), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), divisibility/reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (3843a39d2e14602694e25a8d521dd1b326e7e45f), especially the finite Presburger/rank-deficient cell decomposition, phasewise weighted growth, conditional resource local laws, Shannon information rank, and full Rényi/maximal-atom/list theorem. The prior finite-union theorem ranks components by total mass; the power-sum and maximal-atom laws concern individual cells. The strict synthesis below exhibits a different selection law for a mixed exact output distribution: a polynomially rare phase can dominate high-order collisions and worst-case concentration. Classical related work is [Wu–Verdú, Rényi Information Dimension (2010)](https://www.stat.yale.edu/~yw562/reprints/renyidim.pdf) for mixed discrete/continuous information dimension, and [Śmieja–Tabor, Rényi entropy dimension of the mixture of measures](https://ww2.ii.uj.edu.pl/~smieja/science/renyi.pdf) for fixed mixture weights. We use elementary finite-sum bounds and the previously proved cell asymptotics for *varying*, possibly vanishing mixing weights, not a priority claim for mixture entropy theory.

**Setup.** Suppose the exact supplied geometric-weight resource model is a finite disjoint union of affine/congruence cells, with any rank-deficient affine equalities reduced exactly as in the thin-cell theorem. Fix a viable common congruence phase and reference ray R; discard cells empty on that phase. Assume each retained cell satisfies the earlier compact optimal-face and geometric tail hypotheses after its exact affine parameterization, with unnormalized mass
```
Z_i(R)=q^(R tau_i) R^d_i C_i [1+O(1/R)],  C_i>0.
```
For a fixed rational resource output A (on the original common ambient states), let r_i be the rank of A on cell i's reference optimal-face tangent, and p_i,R its exact conditional output law. By the preceding individual cell theorem, for alpha>0 finite and alpha!=1,
```
sum_p p_i,R(p)^alpha = R^(-r_i(alpha-1)) K_i(alpha) [1+o(1)],
K_i(alpha)=[sum_c pi_i(c)^alpha] [int f_i^alpha] >0,
max_p p_i,R(p) = R^(-r_i) K_i(infinity) [1+o(1)],
H(p_i,R)=r_i log R+O(1).
```
Use output-lattice normalization and actual class distributions separately for each cell; no common lattice across cells is required for the exponent result. In particular different cells' output distributions may overlap, even fully, and the mixture is over disjoint underlying states, not necessarily disjoint output events.

Let tau_* be the minimum tau_i, d_* the maximum d_i among cells with tau_i=tau_*, and C_* the sum of C_i over those cells attaining both. Let b_i=d_*-d_i for cells of minimal tau and a_i=C_i/C_*. Their mixing weights satisfy w_i=Z_i/sum Z_j=a_i R^-b_i[1+O(1/R)]; cells with tau_i>tau_* have exponentially small weights (up to a fixed polynomial). The full conditional output is p_R=sum_i w_i p_i,R.

**Varying-mixture order law.** For every fixed alpha>0, alpha!=1, put
```
lambda_i(alpha)=alpha b_i+(alpha-1)r_i   (tau_i=tau_*),
lambda_*(alpha)=min_i lambda_i(alpha).
```
Then
```
sum_p p_R(p)^alpha = Theta(R^-lambda_*(alpha)),
H_alpha(p_R)= [lambda_*(alpha)/(alpha-1)] log R+O(1).
```
For alpha infinity,
```
max_p p_R(p)=Theta(R^-m_*),   m_*=min_(tau_i=tau_*) (b_i+r_i),
H_infinity(p_R)=m_* log R+O(1).
```
In particular the selecting rank depends on the entropy order, even when only one cell dominates the total mass. For Shannon entropy the leading rank instead is
```
H(p_R)=(sum_(tau_i=tau_*,b_i=0) a_i r_i) log R+O(1).
```
This average need not be an integer. Higher-tau cells never dominate any fixed positive order under these assumptions; polynomially rare cells of the minimum exponential cost can dominate.

Proof. For alpha>1 apply sum_i x_i^alpha <=(sum_i x_i)^alpha<=m^(alpha-1)sum_i x_i^alpha pointwise to nonnegative x_i=w_i p_i,R(p), where m is the finite cell count. For 0<alpha<1 the inequalities reverse with the same factor. Summing over p bounds the full power sum above and below by fixed positive constants times the sum of component power contributions. Inserting the individual cell law, each minimum-tau contribution has asymptotic a_i^alpha K_i(alpha) R^-lambda_i(alpha); larger-tau contributions are exponentially negligible. This yields the exponent and bounded logarithmic remainder. For infinity, max_i w_i max_p p_i,R(p) <= max_p sum_i w_i p_i,R(p) <= sum_i w_i max_p p_i,R(p), giving the asserted power. For Shannon, introduce the latent cell label I. The entropy chain identity sandwiches H(p_R) between sum_i w_i H(p_i,R) and that sum plus H(I)<=log m. The O(1/R) weight estimate for the surviving cells ensures replacement by a_i changes the log R term by o(1); all other components contribute o(1) to the rank term. This proves the statement without assuming asymptotic identifiability of the cell label.

**Exact constant when one cell wins.** If precisely one component j minimizes lambda_i(alpha), then
```
R^lambda_* sum_p p_R(p)^alpha -> a_j^alpha K_j(alpha).
```
For alpha<1 use the single dominant summand as pointwise lower bound and subadditivity for the upper bound. For alpha>1 take the ℓ_alpha norm: it is at least the dominant component's norm and at most the sum by Minkowski; the other component norms are negligible in ratio. For alpha infinity, a unique minimizer similarly gives R^m_* max p_R->a_j K_j(infinity). When several components tie, their exact leading constant can depend on joint output intersections; the inequalities above remain valid, without assuming one may add all component collision probabilities or maxima. The exponent theorem describes a finite lower envelope of affine functions of alpha, and changes can occur only at pairwise crossings of these functions. In particular, near1 the surviving weights b_i=0 determine the minimum rank on the alpha>1 side and the maximum rank on the alpha<1 side, whereas Shannon uses their weighted average. This distinction agrees with the classical fixed-mixture intuition but also accounts for vanishing weights.

**Exact two-cell resource counterexample.** Take nonnegative integer coordinates (x1,x2,x3,x4,t) with geometric weight q^(x1+x2+x3+x4+t), and two disjoint supplied affine cells:
```
cell H: t=0,x4=0, x1+x2+x3>=N;
cell L: t=1,x1=x2=0, x3+x4>=N.
A=(x1,x2).
```
All fixed equalities can be removed exactly; remaining variables have ordinary independent geometric weights with the indicated extra q factor for cell L. Both cells have reference optimal value tau=1 at scale N, the high cell has face dimension2 and output tangent rank2, the low cell dimension1 and output rank0. Its output is always (0,0). With common scaling factor T=q^N/(1-q), integrate the final coordinate in H. Every pair x1,x2 with sum s<=N has weight T; pairs with s=N+k, k>=1, have weight T q^k. There are s+1 such pairs. Define
```
S_N=(N+1)(N+2)/2+(N+1)q/(1-q)+q/(1-q)^2,
B_N=q[(N+1)+q/(1-q)].
```
Then Z_H=T S_N and Z_L=T B_N, the latter from the ordinary two-variable geometric tail with the t=1 factor. Thus w_L~2q/N, while w_H->1. On the common output the relative weight at the origin is 1+B_N; elsewhere it is the high-cell weight only. For every real alpha>0 the exact power sum is
```
sum_p p_N(p)^alpha =
 [(N+1)(N+2)/2 - 1
  +(N+1)q^alpha/(1-q^alpha)+q^alpha/(1-q^alpha)^2
  +(1+B_N)^alpha] /(S_N+B_N)^alpha,
max_p p_N(p)=(1+B_N)/(S_N+B_N).
```
It follows that
```
0<alpha<2: sum p_N^alpha ~ 2^(alpha-1) N^(-2(alpha-1));
alpha=2:   sum p_N^2 ~ (2+4q^2)/N^2;
alpha>2:   sum p_N^alpha ~ (2q)^alpha N^-alpha;
max p_N ~ 2q/N.
```
In the tie case alpha=2 the cross at the origin is lower order; this is verified by the exact formula, not inferred from disjointness of outputs. As predicted the two lines are lambda_H=2(alpha-1) and lambda_L=alpha. The Shannon entropy grows like2 log N+O(1), while min-entropy grows like log N+O(1). Thus the rare cell, with mass tending to zero, changes the strongest concentration scale by an entire power of N. For fixed allowed missing mass, however, the optimal output list still has the high-cell scale N^2: total variation distance from the high-cell law is at most w_L, and its normalized triangular density2 on a region of area1/2 gives capture curve min(2s,1) for list size k/N^2->s. The example sharply separates typical list information from worst-case atom information in a supplied arithmetic-resource model.

**Exact count controls.** For p=2,3,5,7 and N=1,2,4,8,16,32, independently enumerate the low cell by summing the split counts at x3+x4=N+u for u=0,...,12 and append the exact arithmetic-geometric tail; all24 scaled normalizers agree with B_N. For alpha=1,2,3,4 enumerate each output pair x1,x2>=0 with x1+x2<=N+12, integrate x3 by its geometric lower-tail threshold, and add the independently obtained low-cell mass to the origin before raising to the power. Append the exact high-cell arithmetic-geometric tail beyond N+12 for each alpha. All96 rational power numerators match the displayed bracket; all24 maximum-weight checks agree with1+B_N, with exterior tail strictly decreasing. Total144 exact checks. These validate the explicit fixture, whereas the general order law follows from the exact cell asymptotics and finite-sum inequalities.

**Transfer boundary.** This applies to finite disjoint exact affine/congruence resource descriptions, even when their resource outputs overlap and individual cell dimensions differ. It provides a warning for pruning apparently rare phases using only total mass: such pruning can lose the dominant collision or worst-case output weight. It is not a claim of arbitrary formula reachability being Presburger, nor a new literal-one complexity bound.


## Exact tied-phase power constants by common output lattices and stratified overlap (24 December 2026)

**Overlap and literature audit at b607f8bb5649cdd89c614f38f3c7e53c7b179dc8.** Checked THEORY.md (7af143c284f13e647e7ced591140c6bb69e6f352), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (01270157f4cda186ad9f2a56674b20937ce6c024), especially the arbitrary-rank local law, full positive Rényi spectrum, and varying-mixture order theorem. The latter determines the power exponent and constant for a unique dominant cell but intentionally leaves tied output overlaps unresolved. This is a strict synthesis: exact leading constants at ties of any fixed finite positive Rényi order, with geometric rank/affine strata separated and coincident strata combined on a common refined lattice. Classical background [Śmieja–Tabor](https://ww2.ii.uj.edu.pl/~smieja/science/renyi.pdf) treats Rényi dimension of fixed mixtures, while [Baldoni et al.](https://arxiv.org/abs/1011.6002) and [Xu](https://arxiv.org/abs/0806.1127) supply lattice-slice and polytope-spline theory. We derive the constant for varying weighted arithmetic cells; no general priority claim for mixture dimension, polytope volumes or ordinary quantization is made.

**Setup.** Use the preceding finite disjoint union of supplied exact affine/congruence cells. Fix a viable common phase and alpha in (0,infinity), alpha!=1. Each minimum-exponential-cost component i has mixing weight w_i,R~a_i R^-b_i, b_i a nonnegative integer, projected optimal affine span S_i=aff(A F_i), tangent U_i, rank r_i=dim U_i, and exact image lattice L_i=A(Lambda_i) in U_i. Its individual mixed local density and exponential envelope are those of the prior projected local and entropy laws. Let lambda_*=min_i [alpha b_i+(alpha-1)r_i] among minimum-exponential-cost cells. Discard nondominant components for the leading coefficient: their scaled alpha-power sum vanishes by the preceding mixture theorem. Denote the finite tied set attaining lambda_* by T. Partition it into groups G according to equality of the **affine spans** S_i, not just equality of ranks or intersection of supports. Within any G all r_i=r_G, U_i=U_G, and b_i=b_G by the tie equation. Define the full-rank common lattice
```
L_G = intersection_(i in G) L_i,    m_i=[L_i:L_G].
```
All these lattices are rational in the same subspace, so the intersection has finite index in each, including rank zero. Choose a common rational point z_G in S_i, and use a fixed rational projection J onto U_G. Label an exact output modulo L_G after the common translation R z_G. Assume a fixed common arithmetic phase where the corresponding translated quotient class laws of all cells are defined on a fixed countable class set (a finite union of affine translates of a finitely generated abelian lattice quotient). For the rational fixed-affine models this can be arranged by refining the rational phase: transverse coordinates are fixed shifts of the local quotient offsets and residual translations in U_G/L_G are finite-order for rational lattice points. Equivalently the theorem can be applied separately on each such verified phase; no claim of a common constant across changing phases is made.

Let f_i be the projected face spline with respect to L_i-normalized measure and pi_i(c_i) its exact residual class probability modulo L_i using the common translation. Refine each coarse class into the m_i residue classes modulo L_G. The limiting refined class probability is pi_i(c_i)/m_i for each, and the spline density with respect to L_G-normalized measure is f_i^G=m_i f_i. Outside that cell's refined class cosets put mass zero. Define on the common mixed class/volume space (with t in U_G representing macro displacement from J z_G)
```
g_i^G(c,t)= pi_i^G(c) f_i^G(t),    G_G(c,t)=sum_(i in G) a_i g_i^G(c,t).
```
The shift of its macro density from the old J A reference is just translation by J z_G. The refined formula follows directly by pointwise local count: for any output in a particular coarse class its exact affine lattice fiber has the same leading count, and the L_G jitter cell has volume1/R^r in its own normalized measure; one sees g_i^G=pi_i(c_i)f_i on each of the m_i class copies. The original fixed-lattice uniform exponential envelope still holds on the finer class set, since refinement adds only a uniformly finite number of choices per class. Thus each g_i^G is normalized to integral/sum one.

**Exact tied-constant theorem.**
```
lim_(R->infinity) R^lambda_* sum_p p_R(p)^alpha
  = sum_G sum_c int_(U_G) [G_G(c,t)]^alpha dt,
```
with the sum over the distinct tied affine-span groups and point measure for rank zero. The right side is finite and positive. For a single cell this recovers the previous scalar constant; for different affine spans it is legitimate to add group contributions even if their supports touch or one projected face lies within the other's affine hull. For coincident spans the sum must be inside the power, and the common lattice class determines which terms contribute to a particular cell. In particular cell mass alone, rank alone, and independent coarse phase probabilities are not sufficient for the constant.

**Proof within a coincident group.** Spread each exact output atom on its class-specific fundamental cell of L_G/R as in the Shannon/Rényi theorem, after the common macro translation. For the i-th cell this density tends almost everywhere to g_i^G by its exact local law; class refinement and rigid affine translation preserve the integrable exponential envelope. For the partial mixture on G, multiply its weight by R^b_G before jittering. Its mixed density is the sum of that cell's jittered densities multiplied by R^b_G w_i,R, and tends to G_G. These multipliers are bounded and converge to a_i. Since lambda_*=alpha b_G+(alpha-1)r_G, the exact cell identity gives
```
R^lambda_* sum_p (sum_(i in G) w_i,R p_i,R(p))^alpha
 = sum_c int [sum_(i in G) R^b_G w_i,R g_i,R^G(c,t)]^alpha dt.
```
Dominated convergence using the exponential envelope proves the asserted leading constant for that group, including all ties in overlapping exact output classes. Nothing requires same face shape or equal projected support inside their common affine space.

**Proof across different affine strata.** Write u_i,R(p)=R^(lambda_*/alpha) w_i,R p_i,R(p). The preceding power law gives a uniformly bounded alpha-power norm, and the sharp maximal-atom law gives
```
sup_p u_i,R(p)=O(R^(-r_i/alpha)).
```
For a large fixed M, restrict cell i to a core of outputs with class norm <=M and bounded macro displacement norm <=M in its own class/lattice coordinates. The scaled alpha-power mass discarded tends uniformly to zero as M tends to infinity, by the individual mixed-density exponential tail bound. Each core has O_M(R^r_i) possible output positions: finitely many classes and a bounded macro region on each lattice grid. Moreover all its scaled output positions p/R lie within O_M(1/R) of S_i because the transverse output is fixed by the class. This geometry is valid regardless of whether the cell has rapidly vanishing weight; the normalization already absorbed that weight.

Order different affine-span groups by nondecreasing rank and make their cores disjoint by deleting the intersection with earlier cores from the later groups. If a group of rank r_j is later than a group of smaller rank r_i, its scaled alpha-power mass on the smaller-rank core is bounded by O_M(R^r_i) times O(R^-r_j), hence tends to zero. This uses the maximum-atom estimate, not the mere weak convergence of differently dimensional laws. If the ranks are equal but the affine spans differ, the overlap of the two bounded cores within S_j shrinks to a neighborhood of S_i intersect S_j. This intersection is either empty or a strictly lower-dimensional affine subset of S_j. In the fixed-rank grid/jitter coordinates the alpha-power density of each component of the later group converges almost everywhere to an integrable density on S_j, dominated by the earlier exponential bound. The indicator of this intersection neighborhood tends to zero almost everywhere, so the discarded alpha-power mass tends to zero. If ranks are zero and spans differ, the two bounded cores are eventually disjoint. Thus for fixed M, all deletions between groups are negligible in scaled alpha-power mass. Within each same-span group its combined core is simply a finite union of its components' cores and preserves their internal overlaps.

Remove nondominant cells as well (their individual scaled alpha-power mass tends to zero). For alpha>=1 use the triangle inequality for the ℓ_alpha norm and its continuity to compare the original sum with the disjoint-core approximation. For 0<alpha<1 use the pointwise inequality |x^alpha-y^alpha|<=|x-y|^alpha and subadditivity over finitely many deleted parts. Let R tend to infinity and then M tend to infinity. The disjoint cores make the power mass additive across groups; the within-group formula gives the claimed full limit. This argument proves the constant for every fixed finite order, but does not infer the order-infinity tie constant by exchanging limits. Exact intersections between different-rank cores may still affect a largest atom even when negligible for finite-order sums.

**Same-span parity/refinement fixture.** Let t be a disjoint selector, q=1/p, and take
```
cell 0: t=0, x+y>=N;
cell 1: t=1, x+y>=N, x-y congruent0 mod4.
A=x-y, N a multiple of4.
```
Weight q^(x+y+t). Both cells have the same optimal reference segment, rank1, and same leading dimension, but L_0=2Z and L_1=4Z. Common lattice 4Z gives normalized projected interval [-1,1] measure1/2; both refined macro densities equal2. In cell0 the coarse even/odd probabilities are pi_e=1/(1+q), pi_o=q/(1+q), split equally over 0,2 and1,3 respectively. Cell1 occupies only class0. Its limiting weight is a_1=q pi_e/(2+q pi_e), since its extra selector factor is q and the unconstrained probability of class0 tends to pi_e/2; a_0=1-a_1. Thus the full class vector in order0,1,2,3 is
```
(a_0 pi_e/2+a_1, a_0 pi_o/2, a_0 pi_e/2, a_0 pi_o/2).
```
The theorem gives coefficient 2^(alpha-1) times the sum of powers of these four class probabilities. Adding the two cell power constants separately would omit the overlap at class0 and is wrong when alpha!=1.

For an exact finite check, let m_j=|j|+2 max(0,ceil((N-|j|)/2)); summing the geometric tail in x,y shows that the relative output weight is q^(m_j-N)*(1+q [j congruent0 mod4]). For |j|<=N, there are N/2+1 class0, N/2 class2, and N odd positions. Outside this interval there are two tails j=±(N+k) with base q^k, k>=1, and multiplier1+q exactly when k is divisible by4. Hence the exact alpha power numerator is
```
B_alpha=(N/2+1)(1+q)^alpha+N/2+N q^alpha
        +2q^alpha/(1-q^alpha)
        +2[(1+q)^alpha-1]q^(4alpha)/(1-q^(4alpha)).
```
The normalized power sum is B_alpha/B_1^alpha and the maximum atom is (1+q)/B_1. Taking N large gives precisely the common-lattice group constant above. Notice that the class0 preference does not change the uniform macro law on the segment.

**Exact controls.** For p=2,3,5,7, N=4,8,12,20,32,64 and alpha=1,2,3,4, independently sum the relative weights raised to alpha over j=-N-12,...,N+12 using the smaller-valuation lower-bound formula, and append the exact two geometric tails plus every-fourth-index tail correction. All96 rational numerators agree with the displayed bracket. All24 maximum-weight tests give1+q. In total120 exact comparisons match. The mixed-rank part is also consistent with the preceding rare two-cell fixture at alpha=2, where ranks2 and0 yield a tie and constants add to2+4q² despite the exact origin overlap. The general cross-stratum argument, not these checks, establishes the tied limit.

**Transfer boundary.** This provides the previously missing leading coefficient for finite-order resource collisions/entropies under a verified common phase and exact supplied affine/congruence cells. It handles coincident arithmetic phases, distinct affine spans and nested rank strata without double-counting. It is not a proof that unrestricted arithmetic formula reachability is semilinear, or an intrinsic integer-complexity lower bound.


## Stratified Shannon constants and optimal mixed-rank resource lists (24 December 2026)

**Overlap and literature audit at c307854a70acf7eaea38d03af1b6780faa306cb2.** Checked THEORY.md (04bd76af5de8afac8f4eec0c07eb292cca7b1660), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a, 4402ce55a2b2423c89ae5041231e53142ad81d1c), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural-divisibility/reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and the canonical weighted proof (5be530dd5bf8e5826de7442a2f5d682cae8df2f5), specifically the individual entropy/list laws, varying-mixture rank theorem and immediately preceding tied-phase power theorem. The previous Shannon mixture theorem gives only a bounded remainder; the previous list theorem is for a single cell (or one overwhelmingly dominant cell). This is a strict synthesis giving the *exact* finite entropy correction and the entire mixed-rank list-capture staircase. Related primary literature: [Wu–Verdú, Rényi Information Dimension](https://www.stat.yale.edu/~yw562/reprints/renyidim.pdf) for mixture information dimension, and [Vigneaux, On the entropy of rectifiable and stratified measures](https://arxiv.org/abs/2306.00305) for entropy of geometric strata and the entropy chain rule. The discrete lattice-class corrections and varying arithmetic-model list law below are derived from our established local estimates, not claimed as priority over general information or stratification theory.

**Setup.** Retain the exact finite disjoint affine/congruence input cells and fixed common viable phase of the preceding theorem. Write p_R for the projected output distribution, I for the latent cell index, and w_i,R for its weight. Let D be the cells with positive limiting weight a_i; all others have exponentially small or O(1/R) weight and each H(p_i,R)=O(log R). The phasewise count gives w_i,R=a_i+O(1/R) for i in D. Partition D by identical projected optimal affine spans S_i, and let G denote a group, r_G its tangent rank, A_G=sum_(i in G) a_i. Refine the image lattices to their common intersection L_G, using the common translation and phase of the preceding tied-power theorem. Let g_i^G(c,t) be its normalized mixed class/spline density on the common refined class lattice and L_G-normalized volume space. Define the **unnormalized** density
```
G_G(c,t)=sum_(i in G) a_i g_i^G(c,t),    sum_c int G_G=A_G.
```
For all integrals below a rank-zero tangent is a singleton with measure one. Write S(G)=-sum_c int G log G, even for an unnormalized density, and define 0 log 0=0.

**Exact Shannon constant and latent information.**
```
H(p_R) = (sum_G A_G r_G) log R + sum_G S(G_G) + o(1).
I(I;Y_R) -> sum_G S(G_G) - sum_(i in D) a_i S(g_i^G).
```
The second expression equals H((A_G)_G) plus the weighted within-group Jensen–Shannon information of the refined class/spline mixtures. In particular the affine-span group can be decoded from one exact output with error tending to zero, but the original cell label within a coincident group need not be identifiable. Rare cells with vanishing weights contribute neither a rank coefficient nor a finite Shannon correction even when they dominate the min-entropy.

Proof. The finite label entropy identity bounds the change from dropping and renormalizing the vanishing-weight cells by their total weight times the individual O(log R) entropy bounds, plus O(epsilon log(1/epsilon)) for the binary selector, where epsilon=O(1/R). Both terms vanish. Inside a surviving group, jitter the normalized conditional output onto the common class-specific cells of L_G/R. Its density converges almost everywhere to G_G/A_G and is bounded by the integrable exponential envelope established in the individual and tied-power laws. The entropy integrand is dominated by a constant times the square root of that envelope. Hence
```
H(Y_R|G) = r_G log R + S(G_G/A_G)+o(1).
```
To decode G, take bounded macro/class cores for each group as in the preceding tied-power theorem. Restrict the cores to distinct sets by assigning every overlap to the smallest tangent rank (breaking equal-rank ties in a fixed order). For a larger-rank conditional law, a smaller-rank core has O_M(R^r_small) atoms with O(R^-r_large) mass each. The lost conditional mass tends to zero. For different equal-rank affine spans, the overlapping core in one span is contained in a shrinking neighborhood of a strictly lower-dimensional intersection, or is eventually empty. Dominated convergence using its jittered density makes that loss tend to zero too. Let the core bound M grow after R. The total decoding error tends to zero. Since the group label is finite, its conditional entropy given the output tends to zero (binary error entropy plus error probability times log(number of groups), by conditioning on the error indicator). The Shannon chain identity is therefore additive across the distinct groups, including the finite label entropy. Replacing the group weights by A_G changes the rank term by O(log R/R), and
```
H((A_G)_G)+sum_G A_G S(G_G/A_G)=sum_G S(G_G).
```
Finally subtract sum_i w_i,R H(p_i,R) from H(p_R). Refinement leaves an individual cell's entropy correction invariant: the m_i class copies increase discrete class entropy by log m_i, while the normalized volume density rescales by m_i and decreases differential entropy by log m_i. This establishes the stated information formula without equating a common-lattice class with a hidden original cell label.

**Mixed-rank optimal list theorem.** Let B_R(k)=max_{|E|<=k} Pr(Y_R in E). For any positive integer r, and k_R/R^r->s with 0<s<infinity, define the disjoint mixed-volume space Q_r as the union of the rank-r groups' class/volume spaces, equipped with their respective L_G-normalized measures. Write g_r on Q_r for G_G on each group, and M_r(s)=sup_{measure(E)<=s} int_E g_r (equivalently the integral of the decreasing rearrangement over [0,s]; zero if no such group). Then
```
lim B_R(k_R) = sum_(G:r_G<r) A_G + M_r(s).
```
Thus each rank threshold has its own capture curve; lower ranks consume o(R^r) list entries and higher ranks contribute vanishing mass. In particular the smallest rank with cumulative limiting mass strictly exceeding a desired capture fraction determines its list exponent, provided the fraction is strictly above the preceding cumulative mass. At boundary fractions the theorem alone does not determine a finer scaling; s=0, diverging s, and rank-zero discrete quantiles should not be inferred by substituting into this fixed-positive-s statement.

Proof. Removing cells of vanishing weight changes any list mass by o(1), uniformly over lists. For r_G>r, the individual maximum-atom bound gives O(k_R/R^r_G)=o(1), and the number of groups is finite. For smaller ranks collect the entire bounded cores, which cost O_M(R^(r-1)) entries and capture arbitrarily close to their total mass as M grows. For groups of the chosen rank, use the disjoint-core construction above: their overlap errors tend to zero in probability. On each group's jitter space every exact output atom has measure R^-r; its unnormalized jittered density is R^r times its probability, converges in L1 to G_G by dominated convergence, and has the stated exponential bound. The union density on the disjoint group spaces tends in L1 to g_r; deleting same-rank overlaps changes its total mass by o(1), after taking M large. Thus the resulting uniform list objective differs by at most the L1 error from the continuum density objective. For the upper bound every k_R-cell list has measure at most k_R/R^r. For the lower bound, the exact jittered density is constant on cells of equal measure, so taking the highest-density cells is optimal among all sets of measure floor(s R^r)/R^r (a partial final cell changes the value by O(R^-r)). The decreasing-rearrangement integral is continuous in positive s because g_r is integrable and bounded. Including the o(R^r) lower-rank entries does not alter s; let the core truncation mass tend to zero. This proves the formula, using exact lattice membership and not just weak convergence of scaled outputs.

**Sharp two-rank fixture with true overlap.** For nonnegative integer x,y,z,w and selector t define exact disjoint input cells (both dimension one):
```
t=0: x+y=N, z=w=0;
t=1: x=y=0, z+w=N.
```
Use weight q^(x+y+z+w+t), q=1/p, p prime, and output Y=x. Both cells have leading dimension one, equal exponential cost, weights a=1/(1+q), b=q/(1+q), projected ranks one and zero. The first conditional law is uniform on {0,...,N}, the second a point at zero. Exact output p_0=b+a/(N+1) and p_j=a/(N+1) for 1<=j<=N. Thus
```
H(Y)=a log(N+1)+H(a,b)-p_0 H(b/p_0,(a/(N+1))/p_0),
B_N(k)=b + a min(k,N+1)/(N+1),   k>=1.
```
In particular H(Y)-a log N->H(a,b) (both normalized group splines are constant one), I(t;Y)->H(a,b), and B_N(floor(sN))->b+a min(s,1) for s>0. The rank-one list has an atom-mass intercept b, even though the mean information dimension a is strictly between zero and one and the max atom stays bounded away from zero. For coincident affine groups, the immediately preceding parity example instead has a single rank with Shannon correction -log 2+H(class vector); the cell label is not decoded perfectly. These distinguish rank averaging, coarse geometric strata, and the exact residue class corrections.

**Controls.** For p=2,3,5,7 and N=4,8,16,32,64,128 independently enumerate every input state in the two-rank fixture with integer relative weights p and 1. For list lengths 1,2,3,floor(N/2),N,N+1,N+2, sort the exact output weights and verify the displayed list formula (168 integer comparisons). Compare output entropy from the enumerated distribution with the exact chain formula (24 numerical comparisons, maximum absolute difference 7.993605777301127e-15). All 192 matched. The general result follows from the preceding proved local bounds and the disjoint-core argument, not from these finite controls.

**Scope.** This is a resource-information and compression theorem for supplied exact finite affine/congruence state models with compact optimal faces, uniform local envelopes and a verified common phase. It does not assert that unrestricted arithmetic trees admit such models, that arbitrary integer complexity can be computed by a list of this size, or any polynomial algorithm for general integer complexity.



## Critical-order Rényi crossover and stratified information fluctuations (24 December 2026)

**Overlap and literature audit at 51e6b7dd203a0bb7fa07b859ed6f0b2b57fcd880.** Checked THEORY.md (b8296678e5e237ba22ecbc3d05bfbfae0f9af1a8), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a, 4402ce55a2b2423c89ae5041231e53142ad81d1c), general-tree state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural divisibility/reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (ff1cb172af53be3f5b6317c74da91c293bdcc6f3), particularly the arbitrary-rank local/entropy law, fixed-order Rényi spectrum, finite-mixture power transitions, common-lattice tied constants, and stratified Shannon/list theorem. Earlier results distinguish the Shannon rank average from the fixed-order Rényi extreme ranks but do not give a uniform moving-order transition or information-fluctuation law. This is a strict synthesis from the established local densities, their exponential envelopes and the affine-stratum decoder. Relevant primary work: [Wu–Verdú, Rényi Information Dimension](https://www.stat.yale.edu/~yw562/reprints/renyidim.pdf), [Vigneaux, On the entropy of rectifiable and stratified measures](https://arxiv.org/abs/2306.00305), and [Śmieja–Tabor, Weighted approach to Rényi entropy](https://ww2.ii.uj.edu.pl/~smieja/science/renyi.pdf). The rank averaging and mixed-measure interpretation are classical; the following explicit transition and finite corrections concern our varying exact arithmetic state distributions, not an assertion of priority over general information-spectrum theory.

**Assumptions and limiting marked law.** Use exactly the preceding finite disjoint affine/congruence input-cell model, a fixed common viable rational phase, compact optimal faces, and the previously established uniform local-density envelope. The weights of positive-limiting cells are a_i+O(1/R), and the remaining weights are O(1/R) or exponentially small. Group the positive-limiting cells by identical projected optimal affine spans, refining their image lattices as in the tied-power theorem. Let G denote such a group, r_G its tangent rank, and G_G(c,t) its unnormalized common-class spline density, of mass A_G>0. Thus sum_G A_G=1. Use counting measure on the common residual classes and the L_G-normalized tangent volume, point measure if the rank is zero.

Define a limiting random pair (D,K) by first sampling G and (c,t) with joint density G_G(c,t):
```
D = r_G,                K = -log G_G(c,t),
S_G = -sum_c int G_G log G_G,
E K = sum_G S_G .
```
A zero-density point has probability zero and its logarithm is irrelevant. The density is unnormalized within a group, so K includes the group-probability correction as well as the exact residual class and macro density. Logs are natural. For the actual finite-R output law p_R let I_R=-log p_R(Y_R) denote self-information. Attach to the sampled output its actual latent group label, grouping only the positive-limiting groups as above and treating each vanishing cell as its own additional finite label with its geometric rank. Use D_R for the rank of this latent label. Put L=log R.

**Information-fluctuation theorem.** Jointly,
```
(D_R, I_R - D_R L)  converges in distribution to (D,K),
```
with convergence of all finite absolute moments of the centered information and uniform exponential moments for it in some neighborhood of zero. In particular I_R/L converges in distribution and in every finite L^p moment to the finite rank law: Pr(D=r)=sum_(G:r_G=r) A_G (distributional moment convergence, not a claim of a fixed coupling). Distinct ranks give a genuinely nonconcentrated single-output self-information rate even though its expectation has a well-defined coefficient.

Proof. For a finite latent label G, let w_G,R be its true probability and p_G,R the normalized conditional output law. On the appropriate jittered lattice space, write g_G,R=R^{r_G} w_G,R p_G,R at the atom represented by that cell. For persistent groups this density converges almost everywhere to G_G, and for a vanishing cell it equals its weight times a normalized density satisfying the same fixed-cell envelope. All have an exponential envelope of the form C exp[-delta(||c||+||t||)], before multiplication by their group weights if normalized. This is the earlier local-law bound, not an assertion that p_R is a common-rank density across different strata.

Let C_R=-log(R^{D_R} w_G,R p_G,R(Y_R)), the conditional unnormalized jitter self-information. Sampling the jittered cell yields exactly C_R with the density just described. Dominated convergence of g_G,R phi(-log g_G,R) for bounded continuous phi gives the limiting marked law; at zeros, the product tends to zero. Likewise for each finite integer k, |x log^k x| on a uniformly bounded interval is dominated by a constant times sqrt(x). The class lattice has polynomial count growth and the exponential envelope is integrable, so all such moments converge. More strongly, for fixed 0<epsilon<1,
```
E exp(epsilon |C_R|) <= sum_G sum_c int [g_G,R^(1-epsilon)+g_G,R^(1+epsilon)]
```
is uniformly bounded. For vanishing labels their contribution to a smaller exponential moment goes to zero, because the two integrals are bounded by constants times w_G,R^(1-epsilon) and w_G,R^(1+epsilon). This also handles very small, exponentially vanishing weights without expanding their logarithms incorrectly.

The posterior q_R(G|Y)=w_G,R p_G,R(Y)/p_R(Y) is defined on the actually sampled label-output pair. The true centered information satisfies the exact identity
```
I_R-D_R L = C_R + log q_R(G|Y_R).
```
The preceding distinct-span decoder, assigning overlapping bounded cores to the smallest rank first, has error tending to zero for the persistent group labels, and all vanishing labels together have probability tending to zero. Thus H(G_R|Y_R)=E[-log q_R(G|Y_R)] tends to zero by the finite-label error entropy bound. Moreover for every 0<a<1,
```
E exp(a |log q_R(G|Y_R)|)
= E_Y sum_G q_R(G|Y)^(1-a) <= m^a,
```
where m is the finite number of labels (by concavity or Hölder). The posterior logarithm therefore tends to zero in every finite L^p, with uniform smaller exponential moments. Cauchy–Schwarz combining the two exponential bounds yields a uniform exponential moment of the true centered information J_R=I_R-D_R L for some epsilon'>0. It follows that adding the posterior log preserves the limiting joint law and convergence of moments. This also justifies later uniform Taylor estimates; merely having convergence of entropy alone would not justify them.

**Critical-order crossover.** For real theta in any fixed compact interval, set alpha_R=1+theta/L, positive for large R, including alpha_R=1 at theta=0. Define
```
Z(theta) = sum_G A_G exp(-theta r_G),
T(theta) = sum_G S_G exp(-theta r_G),
d(theta) = -log Z(theta)/theta     (theta!=0),
d(0) = sum_G A_G r_G .
```
Then, uniformly on that compact interval, the *exact two-term crossover* is
```
H_{1+theta/log R}(Y_R)
   = d(theta) log R + T(theta)/Z(theta) + o(1).
```
In particular it interpolates the positive-limiting minimum rank for theta tending to +infinity and maximum rank for theta tending to -infinity at the level of the limiting function d; this is not uniform in unbounded theta and does not claim that far-from-one fixed orders cannot be governed by rare phases. At theta=0 it recovers exactly the stratified Shannon constant. The finite correction is a rank-tilted weighted sum of the unnormalized group entropies, not the entropy of independent coordinate marginals.

Proof. Use the identity sum_y p_R(y)^{1+theta/L}=E exp(-theta I_R/L). With J_R=I_R-D_R L, expand the last exponential in J_R. By the uniform exponential moment,
```
E exp(-theta I_R/L)
 = sum_G exp(-theta r_G) [w_G,R - (theta/L) E(J_R 1_G)]
   + O(theta^2/L^2),
```
uniformly for bounded theta, where the sum temporarily includes vanishing labels. Indeed |e^{-x}-1+x|<=x^2 e^{|x|}/2, and ranks are bounded. The persistent expectations converge to S_G; the vanishing expectations converge to zero by the moment/envelope proof. Their total weighted error is o(|theta|/L). Also *all* weights differ from their limiting weights by O(1/R), and the differences sum to zero. Subtract 1 from each e^{-theta r} in the weight error, giving O(|theta|/R) uniformly, including theta arbitrarily close to zero. Consequently,
```
sum_y p_R(y)^{1+theta/L}
   = Z(theta) - theta T(theta)/L + o(|theta|/L).
```
On a bounded theta interval Z is bounded away from zero. Take the logarithm and multiply by -L/theta when theta!=0; the error remains o(1) uniformly even along nonzero theta_R tending to zero. At theta=0 use the already proved expectation expansion or the identically continuous Shannon limit. This proves the full statement without exchanging fixed-order and resolution limits. In particular d'(0)=-Var(D)/2 follows by the finite cumulant expansion of log Z; it detects the sharp strength of the rank-mixture effect.

**Varentropy and information quantiles.** The preceding joint moment law and O(1/R) rank-weight approximation imply
```
Var(I_R)= (log R)^2 Var(D)
           + 2 log R Cov(D,K) + o(log R).
```
Here Cov(D,K)=sum_G r_G S_G - (sum_G A_G r_G)(sum_G S_G). When all persistent groups have the same rank r, the stronger finite limit Var(I_R)->Var(K) holds: the rare ranks contribute O(log^2 R/R), and the mixed term tends to zero by Cauchy–Schwarz and the same bound. In particular the leading variance scale uses the actual distribution of ranks rather than the rank of any union of spans. For any fixed integer r and real z that is a continuity point of the conditional K laws at rank r, the threshold probability obeys
```
Pr(I_R <= r log R + z)
 -> Pr(D<r) + sum_(G:r_G=r) sum_c int_(K<=z) G_G(c,t) dt .
```
This follows from bounded-moment tightness of J_R and the diverging separation of the distinct rank levels. It is an information-spectrum complement to the optimal list-capture theorem: at a rank jump, the finite threshold correction depends on the same exact lattice-class density, not merely the rank.

**Fixtures and numerical controls.** In the preceding exact two-rank selector example let a=1/(1+q), b=q/(1+q). D is one with mass a and zero with mass b; K=-log a or -log b respectively. The critical-order rank is -log(b+a exp(-theta))/theta, with finite constant [-a exp(-theta) log a-b log b]/[b+a exp(-theta)]. The actual weight at zero is p0=b+a/(N+1), with N other atoms u=a/(N+1). The exact power sum is p0^alpha+N u^alpha, and exact varentropy p0(1-p0) log(p0/u)^2. The leading variance is ab log^2 N, the next term 2ab log(b/a) log N. The rank jump persists despite positive overlap at zero.

For a polynomially rare rank-zero phase take disjoint cells t=0, x+y+z=N, w=0, and t=1, x=y=0,z+w=N with weights q^(N+t), output (x,y). There are K0=(N+1)(N+2)/2 uniform heavy atoms, and the rare selector adds q(N+1) relative weight at the origin. Exact p0=(1+q(N+1))/(K0+q(N+1)), all K0-1 other atoms 1/(K0+q(N+1)). Only rank2 persists, normalized triangular density is2, so critical entropy is 2 log N-log2+o(1) for every bounded theta, even though high fixed Rényi orders can emphasize the rare atom.

Numerically compare the two exact power sums (or the exact Shannon formula at theta=0) to the two-term critical formulas for p=2,3,5,7, N=10^3,10^6,10^9,10^12, theta=-2,-1,-1/2,0,1/2,1,2; compute logs using expm1/log1p for small power perturbations. There are 224 comparisons. Maximum absolute discrepancy across theta and p, in order of increasing N, is 0.14476, 0.068438, 0.045657, 0.034250 for the persistent two-rank case, and 0.013388, 0.000035261, 5.7247e-8, 7.9389e-11 for the rare-phase case. No monotonicity of individual errors is required. Sixteen additional numerical checks of the exact two-rank varentropy give maximal |(Var(I_N)-ab log^2 N-2ab log(b/a) log N)/log N| at those N of 0.063550, 0.029986, 0.019985, 0.014989. These numerical convergence controls are not exact finite equalities; the uniform moment and Taylor proof establishes the limit. The variance and critical-order effects characterize the *actual* supplied state distribution, rather than an independent-coordinate surrogate.

**Transfer boundary.** The result requires the previously proved exact affine/congruence local law, uniform exponential envelopes, and finite fixed-common-phase mixture. It is not a theorem that unrestricted arithmetic-tree reachability has this structure, a shortcut to intrinsic literal-one complexity, or an unrestricted polynomial-time inference algorithm.



## All-order collision crossover and escort information spectrum (24 December 2026)

**Overlap and primary-literature audit at f614bbb09f2e4fc55d922dd00c9f3e443a4d13e7.** Checked THEORY.md (b65f60956c4317a07bd9fb62032cec3ed94d4945), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a, 4402ce55a2b2423c89ae5041231e53142ad81d1c), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (533d2eaf0982485a8dce8010679e6960b6f02717), particularly the rank-deficient local law, fixed-order positive Rényi/mixture exponent, tied common-lattice coefficients, and preceding shrinking Shannon window. The tied-constant theorem fixes alpha; the Shannon-window theorem treats alpha=1+theta/log R and persistent cells. The strict extension below resolves **every finite positive order** alpha0 (including rare-cell ties), with a uniform moving-order constant and exact power-tilted information-spectrum law.

Compact literature comparison:
- [Śmieja–Tabor, Weighted approach to Rényi entropy](https://arxiv.org/abs/1204.0075): bounds on Rényi entropy of fixed mixtures and their dimensions. Our input weights may vanish polynomially with resolution; the new statement concerns logarithmically shrinking windows at intersections of different probability-weight/rank scales and includes their exact tie coefficients.
- [Wu–Verdú, Rényi information dimension](https://www.stat.yale.edu/~yw562/reprints/renyidim.pdf): quantized information dimension and mixed sources. At order one our leading rank average specializes to the familiar mixture-dimension interpretation; the earlier Shannon section gives arithmetic class corrections.
- [Vigneaux, On the entropy of rectifiable and stratified measures](https://arxiv.org/abs/2306.00305) and [Typicality for stratified measures](https://arxiv.org/abs/2212.10809): geometric strata and entropy chain rules. Here the reference measures include exact residual lattice classes and normalized arithmetic face splines, not just geometric Hausdorff volume.
- [Bercher, Source coding with escort distributions and Rényi entropy bounds](https://www.sciencedirect.com/science/article/pii/S037596010900838X): escort probability (normalized powers) and entropy inequalities; escort distributions themselves are classical. We derive the limiting escort weights of varying exact arithmetic cells, including initially vanishing cells.

No priority claim is made for any general entropy dimension, escort measure, or statistical-mechanical finite-size scaling. The new deduction is relative to the previously verified arithmetic local-density and core-overlap hypotheses.

**Setup.** Use exactly the finite disjoint affine/congruence-state mixture, fixed viable common rational phase, compact optimal faces and uniform local-density envelopes of the tied-constant theorem. Minimum-exponential-cost cell i has probability weight w_i,R~a_i R^-b_i with a_i>0,b_i>=0, and rank r_i of its projected optimal face. Exponentially smaller cells have exponentially vanishing weights and their normalized local laws as before. Define d_i=b_i+r_i and lambda_i(alpha)=alpha d_i-r_i. For any fixed finite alpha0>0 put
```
lambda_* = min_i lambda_i(alpha0),
T = {i: lambda_i(alpha0)=lambda_*},    L=log R,
alpha_R = alpha0+theta/L .
```
Order windows use theta in a fixed compact real interval, hence alpha_R stays positive and bounded away from zero. Partition T by identical projected optimal affine spans as in the tied-constant theorem. Within a group G both rank and rarity agree (r_G,b_G), since equality of lambda_i(alpha0) at equal rank forces equal b. Refine its image lattices to L_G and use the joint mixed class/volume density g_i^G from that theorem. Write
```
G_G(c,t)=sum_(i in G) a_i g_i^G(c,t),
K_G=sum_c int G_G(c,t)^alpha0 dt,
K(theta)=sum_G K_G exp(-theta d_G),     d_G=b_G+r_G.
```
All K_G are finite and positive; sum/integral includes exact arithmetic residual classes, and a rank-zero tangent uses point measure. Distinct groups may overlap on the actual output lattice; they are not assumed to be disjoint output events.

**Uniform all-order crossover.**
```
R^lambda_* sum_y p_R(y)^alpha_R -> K(theta)
```
uniformly for theta in compact intervals. For alpha0!=1 the corresponding exact leading and finite Rényi terms are
```
H_(alpha_R)(p_R) =
  [lambda_* /(alpha0-1)] log R
  - log K(theta)/(alpha0-1)
  - theta lambda_*/(alpha0-1)^2
  + o(1).
```
This expression is not used at alpha0=1, where the preceding stronger Shannon-window expansion already gives the finite term. At fixed alpha0,theta=0 it recovers the tied-power theorem. If a single rarity/rank slope d occurs in all tied groups, there is only a common exponential tilt, not a genuine inter-group transition.

Proof. Choose a positive compact interval [alpha_-,alpha_+] containing all alpha_R for large R. The fixed-cell jitter densities satisfy the established integrable exponential envelope; for varying powers use the common bound g^alpha_R<=g^alpha_-+g^alpha_+. Since a_i,R=R^b_i w_i,R->a_i, the individual normalized jitter identity gives uniformly bounded scaled power norms and convergence of their power integrals; uniformity for bounded theta follows from dominated convergence along any sequence theta_R in that interval. Exponentially small cells contribute negligibly even after scaling. For a polynomially weighted non-tied cell, R^lambda_* sum(w_i,R p_i,R)^alpha_R is bounded by a constant times R^{lambda_*-lambda_i(alpha0)} exp(-theta d_i), and vanishes uniformly by its strict exponent gap.

For a tied group use the common refined lattice and class density. Let p_G,R be its unnormalized output component, and let G_G,R denote its jittered density multiplied by R^b_G (thus on each atom's jitter cell it equals R^{b_G+r_G}p_G,R). It converges almost everywhere to G_G with the same uniform integrable exponential envelope, up to a constant. Exactly,
```
R^lambda_* sum_y p_G,R(y)^alpha_R
  = exp(-theta d_G) sum_c int G_G,R(c,t)^alpha_R dt.
```
Dominated convergence gives exp(-theta d_G)K_G uniformly on bounded theta. Within the same span the densities must be combined before taking their power; differing exact classes remain separate as in the earlier theorem.

For distinct tied groups, repeat the disjoint-core argument from the fixed-order theorem, now uniformly in alpha_R. Set u_i,R=R^{lambda_*/alpha_R} w_i,R p_i,R. The maximum atom bound gives sup u_i,R=O(R^{-r_i/alpha_R}) on tied cells, uniformly, because the extra factor exp(-theta d_i/alpha_R) stays bounded. Bounded macro/class cores have O_M(R^{r_i}) atoms. A larger-rank group's scaled alpha_R-power mass on a smaller-rank core is O_M(R^{r_small-r_large}) and vanishes. Two different same-rank affine spans intersect only in lower-dimensional affine sets (or not at all); jitter indicators of their shrinking neighborhoods vanish almost everywhere, dominated by the same uniform power envelope. Thus deleting overlaps from the later groups in nondecreasing rank order loses vanishing scaled mass for fixed core bound M. The tails discarded individually tend uniformly to zero as M grows. For alpha_R>=1 Minkowski controls the effect of discarded components on the power norm; for alpha_R<=1 use |x^alpha_R-y^alpha_R|<=|x-y|^alpha_R and subadditivity. Norms and all constants remain bounded uniformly even across alpha_R=1. The disjoint cores add their limiting power masses. This proves the claimed uniform power sum. Taking logarithms and expanding the exact entropy denominator gives the displayed two-term expression when alpha0!=1; K is bounded away from zero on any compact theta interval.

**Exact escort information spectrum and curvature.** Define the normalized power or escort law
```
P_(R,theta)(y)=p_R(y)^alpha_R / sum_x p_R(x)^alpha_R,
I_R(y)=-log p_R(y).
```
Under this law, I_R/log R converges in distribution and in every finite absolute moment to a discrete variable D_theta with values d_G, weighted by
```
Pr_theta(G)=K_G exp(-theta d_G)/K(theta).
```
The weights add at repeated d_G. In fact for real t in any compact interval,
```
E_(R,theta) exp(t I_R/log R)
  = [sum p_R^(alpha0+(theta-t)/L)]/[sum p_R^(alpha0+theta/L)]
  -> K(theta-t)/K(theta)
```
uniformly for compact theta,t. This is the moment-generating function of the finite slope law. The ratio identity and uniform crossover supply bounded exponential moments in a neighborhood of zero and imply distributional convergence and convergence of all finite moments; no differentiation of an uncontrolled pointwise remainder is used. In particular
```
E_(R,theta) I_R / L -> - (log K)'(theta),
Var_(R,theta)(I_R) / L² -> (log K)''(theta)=Var_theta(D_theta).
```
The limiting log-power crossover is convex, strictly so when at least two unequal slopes have positive tied coefficients. This gives the actual finite-resolution fluctuation scale for the power-tilted law. A group of vanishing original probability can have nonzero escort weight in this critical window. This distinction cannot be inferred from the Shannon mean rank alone.

One can also retain the macro/class mark: truncate and make the tied cores disjoint as in the proof, then normalize their power mass. Within each group the jittered conditional density converges to G_G^alpha0/K_G. Removal of the overlap/nondominant mass changes the total normalized escort law by a quantity tending to zero (first R then core M); indeed the removed nonnegative contribution p-p' gives scaled sum p^alpha_R-(p')^alpha_R tending to zero by the preceding norm argument. On points where p'>0, the fraction with p/p'>1+epsilon is negligible under the full escort law, since the power difference there is at least [1-(1+epsilon)^(-alpha_-)]p^alpha_R. Thus using a sufficiently slowly increasing core in the decoder, the group, macro/class position, and centered information I_R-d_G L converge jointly under escort to the group weight above, conditional density G_G^alpha0/K_G, and centered information -log G_G(c,t). This is only a weak statement about the centered fluctuations; no centered moment convergence or higher-order expansion is asserted without additional rates. At alpha0=1 the preceding Shannon-centered moment theorem is stronger.

**Two exact affine selector fixtures, with rare phases above and below one.** Use q=1/p, K2=(N+1)(N+2)/2, K3=(N+1)(N+2)(N+3)/6 and distinct input selectors (all irrelevant coordinates fixed zero). For the upper-order example take a selector-zero simplex x+y+z=N with output (x,y), and selector-one segment z+w=N output zero; input weights q^(N+t). Then normalized probabilities are p0=(1+q(N+1))/(K2+q(N+1)) at the origin, and u=1/(K2+q(N+1)) on the other K2-1 atoms. The broad cell has (b,r)=(0,2), the rare origin cell (1,0), so alpha0=2, lambda_*=2 and
```
N² sum p^(2+theta/log N) -> 2 exp(-2theta)+4q² exp(-theta).
```
The rare origin's escort weight tends to 4q² exp(-theta) divided by that sum. Thus increasing theta tilts toward rare rank zero, even though unconditional probability of that origin tends to zero.

For the lower-order example take selector-zero 4-coordinate simplex a+b+c+d=N, all output zero, and selector-one 3-coordinate simplex x+y+z=N output (x,y), weight q^(N+t). The actual p0=(K3+q)/(K3+q K2), and the other K2-1 atoms have u=q/(K3+q K2). Now the persistent rank-zero cell has (b,r)=(0,0), and rare broad cell (b,r)=(1,2), because q K2/K3~3q/N and its triangular lattice-normalized density is2. The tie is alpha0=2/3, lambda_*=0, with
```
sum p^(2/3+theta/log N) -> 1 + (6q)^(2/3) exp(-3theta)/2.
```
The rare broad cell's escort weight tends to its second contribution divided by the sum; decreasing theta tilts toward broad rare outputs. These fixtures realize true overlap at the origin and demonstrate transitions on both sides of Shannon order.

**Controls.** For p=2,3,5,7 and N=2,4,8,16 independently enumerate both exact input simplex/segment models with integer relative selector weights p and1. For k=1,2,3,4 all128 integer power numerators agree with the origin-plus-tail formula. For N=10^3,10^6,10^9,10^12 and theta=-2,-1,0,1,2, evaluate the exact real-power expression p0^alpha_R+(K2-1)u^alpha_R and its escort origin probability and mean I/log N in both models. There are160 numerical convergence comparisons. The maximum relative power-sum errors for each N are 0.18050, 0.093859, 0.063646, 0.048144 (upper tie) and 0.27168, 0.14669, 0.10036, 0.076259 (lower tie). The corresponding maximum absolute escort-origin errors are 0.098822, 0.052587, 0.035488, 0.026770 and 0.0079004, 0.0038584, 0.0025416, 0.0018948; rate-mean errors are 0.10528, 0.052904, 0.035280, 0.026464 and 0.17194, 0.086385, 0.057569, 0.043169. These numerical checks illustrate the slow logarithmic crossover, not exact finite equalities. The rigorous uniform local-density/core proof supplies the limits.

**Scope and next dependency.** This establishes the moving-order transition and its exact escort spectrum for finite supplied arithmetic affine/congruence mixtures satisfying the previous local estimates. It does not give the maximum-atom tie coefficient at alpha=infinity or justify a limit with theta diverging; those require separate pointwise intersection estimates. It is not a theorem about unrestricted formula reachability or intrinsic integer-complexity lower bounds.



## Exact tied maximal atoms by affine-lattice intersection and a boundary criterion (24 December 2026)

**Overlap and literature audit at 6052cbc07a5018c1f6eda89b6460e7b1ba86655c.** Checked THEORY.md (637641c672bd25b3ea9b86909b6947e21a11d730), both topic indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a, 4402ce55a2b2423c89ae5041231e53142ad81d1c), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and canonical weighted proof (ac17887eb91522a171a0727dd55d9da20c85ea40), especially uniform interior and moving-boundary local laws, rank-deficient joint resource law, single-cell maximal atom, finite-mixture order exponent, tied finite-power group constants and critical escort laws. The fixed finite-order tied theorem expressly leaves max-atom interactions unresolved. This is a strict conditional synthesis: exact max-atom tie constants from rational affine/class-lattice intersections, a computable sufficient boundary condition, and a counterexample showing the condition cannot simply be omitted. Classical background [Xu, Multivariate Splines and Polytopes](https://arxiv.org/abs/0806.1127), [Baldoni et al., intermediate sums](https://arxiv.org/abs/1011.6002), and [Kannan–Bachem, polynomial Smith/Hermite normal form algorithms](https://epubs.siam.org/doi/10.1137/0208040) treats the underlying volume and lattice algorithms. No priority claim for spline maxima, Smith form or arbitrary quantization theory.

**Setting.** Use the finite supplied exact affine/congruence cell mixture and fixed viable phases of the preceding sections. Each polynomial-weight minimum-exponential-cost cell i has w_i,R~a_i R^-b_i, a_i>0,b_i>=0, compact optimizing face F_i of dimension d_i, projected affine span S_i=z_i+U_i with rational chosen anchor z_i and rank r_i=dim U_i. The class-specific output grid is a translate of the full tangent lattice L_i in U_i. On the common selected phase write this translate as
```
C_i(R,c_i) = R z_i + v_(i,c_i) + L_i
```
for fixed class representatives v_(i,c_i), as in the arbitrary-rank local law after refining the phase. The class set can be countably infinite, with local weight pi_(i,c_i); changing representatives by an L_i element does not change the grid. Define f_i(z) on S_i as the normalized projected probability density of the uniform optimizing face, with its *actual slice-volume value* at every boundary point (not an arbitrary almost-everywhere version):
```
f_i(z)=vol_(kernel lattice)(F_i intersect {A x=z})/vol_(tangent lattice)(F_i)
```
on the projected face, zero elsewhere on S_i. Use zero if the intersection has lower dimension than d_i-r_i. For rank zero use f_i(z_i)=1. The normalized image-lattice volume is the previous convention; using a denser ambient lattice here would change the coefficient. Write m=min_i(b_i+r_i), let T contain the polynomial-weight cells attaining this minimum, and disregard exponentially smaller cells. By the previous mixture maximal-atom theorem, this is the growth exponent of the maximal atom. Only the exact leading constant is new.

**Compatibility lemma (finite common refinement, even with infinitely many classes).** For a nonempty subset I of T and fixed tuple (c_i)_{i in I}, call it compatible on a refined phase if the intersection of those actual class cosets is nonempty for all sufficiently large integers R in that phase. There is a finite common phase refinement independent of the chosen tuple, on which every fixed tuple is eventually compatible or eventually incompatible.

Proof. Take a rational basis matrix B_i for each lattice L_i. Equality of all R z_i+v_i+B_i n_i, with n_i integral, is a fixed rational linear system in the stacked n_i, with right side R u+v. Clear the finitely many denominators of the matrix and u to obtain an integral matrix M; for a fixed tuple, if newly scaled v is not integral the system is never feasible, otherwise v is the fixed integer right-side offset. Equivalently one may choose a common denominator for all class representatives when all output grids lie in the finitely generated ambient rational output lattice, as in the supplied phase model. Smith form of M tests membership of R u+v in its integer image by divisibilities in the nonzero Smith rows and exact equalities in the zero rows. The divisibility tests are periodic in R with period dividing the least common multiple of the nonzero Smith invariant factors, independent of v. A zero-row equality with nonzero R coefficient can hold at most once for a fixed tuple, and otherwise it holds always or never. Take the common multiple of the periods for the finitely many subsets I and existing phases. This establishes eventual compatibility for each fixed tuple, not a uniform bound on its exceptional finite R over infinite tuples.

A compatible tuple has nonempty S_I=intersection_i S_i: divide the exact equations by R and take their zero-row equalities on the real affine spaces (equivalently membership in the real image of M for arbitrarily large R forces both u and v in it). For some fixed w, the intersection of the real translates R S_i+v_i equals R S_I+w: choose a real macro point z0 in S_I and subtract R z0 from any common affine solution at one viable R. The common exact lattice coset is a translate of L_I=intersection_i L_i. Because each L_i is rational and full in U_i, L_I spans the rational intersection U_I=intersection_i U_i. Therefore for every z in S_I and for every sufficiently large viable R, there is a common exact output p_R with p_R/R=z+O(1/R). Indeed Rz+w lies in the common real translate and one may subtract a bounded fundamental lattice displacement to reach the common lattice coset. Rank-zero intersection has a single exact point and the same statement holds. All constants may depend on the fixed tuple but not on R. This is exact arithmetic compatibility, not merely proximity to intersecting macroscopic spans.

**Maximal-atom sandwich and equality criterion.** For each nonempty compatible subset/tuple I,c and z in S_I put
```
V(I,c,z)=sum_(i in I) a_i pi_(i,c_i) f_i(z).
U_* = sup V(I,c,z) over all these choices.
L_* = sup V(I,c,z) over these choices restricted to
      z in relint A(F_i) for every i in I of positive rank
      (rank-zero projected points are allowed).
```
One may freely omit groups of zero contribution when evaluating either supremum. Both are finite, and the lower is positive by using a single tied cell and its interior density maximum approximation. Then
```
L_* <= liminf R^m max_y p_R(y)
    <= limsup R^m max_y p_R(y) <= U_* .
```
In particular if the two variational values coincide, the exact leading coefficient is their common value. A useful purely geometric sufficient condition is: for every positive-rank tied cell, all its boundary fibers of A(F_i) have dimension strictly less than d_i-r_i. Then its slice-volume boundary value is zero. At any upper candidate, remove cells of zero contribution; every remaining positive-rank cell has its point in the relative interior, so the same value is a lower candidate. Thus L_*=U_*, and the exact limit exists. More generally equality can be verified directly by these two variational problems even when some cells have nonzero boundary slices.

Proof of upper bound. By the single-cell maximal-atom scaling and the exponential local envelope all exponential-weight and polynomially non-tied cells contribute o(R^-m) uniformly in output. For tied cells truncate to a bounded class/volume core; the discarded *scaled maximal-atom* contribution is uniformly O(exp(-delta M)) as core size M grows. On a sequence of near-maximal scaled atoms, pass to a subsequence with the included cells and their bounded class tuple fixed. The bounded macro coordinates and transverse offsets allow p_R/R->z, and z lies in all selected projected affine spans. The class tuple is exactly compatible for each member of the subsequence, so on the refined phase it is eventually compatible. The earlier fiber-volume limsup proof for the one-cell maximal atom applies **at this particular limiting z and class**, giving limsup R^{r_i} p_i,R(p_R)<=pi_(i,c_i) f_i(z). To recall why the boundary is included: fixed-offset scaled fibers accumulate only in the limiting compact slice, the scaled lattice cells fit inside its shrinking neighborhood, the weighted summable domination permits summing over the offsets, and lower-dimensional slices have zero normalized fiber volume when the kernel dimension is positive. Multiplying by the limiting weight a_i and summing the finitely many included cells gives the upper candidate V. Let M tend to infinity. This step cannot replace f_i by an arbitrary a.e. version at a boundary.

For the lower bound fix a compatible tuple and its common interior macro point, allowing rank-zero cells. The compatibility lemma produces exact common grid outputs approaching that macro point at O(1/R). The uniform interior projected local law (and the rank-zero class law) gives R^{r_i}p_i,R(p_R)->pi_(i,c_i)f_i(z) for every participating cell. Their nonnegative sum gives a lower bound on the actual maximal atom. Taking the supremum proves the result. This proof explains why a maximum of the sum, not the sum of independent maxima or a limit alpha→infinity of the finite-power formula, is required.

**Finite approximation and arithmetic criterion.** On a fixed phase one may truncate class norms at M: their scaled pointwise contribution to any candidate value is bounded by the same O(exp(-delta M)) envelope. Enumerate the finitely many subsets and retained tuples, solve their simultaneous class-coset intersection with Smith form, and optimize the finite sum of normalized slice splines over the corresponding common macro affine set intersected with their supports (zero terms may be omitted). If the supplied spline/class constants are explicitly available algebraic numbers and the chamber polynomials are known, semialgebraic optimization gives an exact finite truncation or rational upper/lower bounds; the exponential tail supplies an error bound. This is not asserted to be polynomial in dimension, number of cells or accuracy, nor a polynomial algorithm for general integer complexity. For the guaranteed vanishing-boundary class the upper and lower constants agree without having to solve two different optimization problems.

**Exact fixtures (same macro point is insufficient without class compatibility).** Take integer N>=2, q=1/p. In the first input cell t=0 let x,y be integers in the diamond |x-N|+|y-N|<=N (x,y nonnegative), output x (or 2x for the parity version). In the second t=1 use a segment z=0,...,N with fixed scalar output a_N. Realize the output as a rational linear map of the common input coordinates by placing each cell in its own coordinate block and setting the unused block to zero; all displayed equalities/inequalities are supplied affine cells and input weight is q^t. The diamond count is K=1+2N(N+1), with 2(N-|x-N|)+1 states at x=0,...,2N. Thus b=0,r=1,density f(x/R)=1-|x/R-1| in lattice-normalized volume for output x (for output 2x the same triangular values in its 2Z-normalized volume). All boundary fibers are points and thus lower-dimensional. The segment is rare, b=1,r=0, with leading weight q/2. The common max exponent is m=1.

- If a_N=N and output x, the rare singleton is at the diamond center; the exact scaled maximum tends to 1+q/2, the simultaneous compatible maximum.
- If a_N=0 and output x, it is at the vanishing boundary, so the limit is max(1,q/2)=1.
- If diamond output is 2x and a_N=2N+1, the macro singleton equals the diamond center2, but the exact rare odd class cannot meet the even tangent lattice. The limit is again1, not 1+q/2. Changing only the singleton offset to 2N restores the simultaneous compatible maximum.

For p relative diamond weight and1 segment weight the exact total is pK+N+1. The maximum relative numerator in the center case is p(2N+1)+N+1; in the edge case max(p(2N+1),p+N+1); in the parity case max(p(2N+1),N+1). All 144 exact numerator/normalizer comparisons by input enumeration for p=2,3,5,7,N=2,4,8,16,32,64 agree (72 models, two integer comparisons each). The worst absolute error of N times the resulting probability relative to its limiting value across the models, for increasing N, is 0.35345, 0.19253, 0.099498, 0.050361, 0.025299, 0.012674.

**Boundary necessity and explicit counterexample to an unqualified intersection formula.** Replace the diamond by rectangle 0<=x,y<=N-1, t=0, output x, and use a rare segment of N points with t=1 and output N-1 or N. Weight q^t as before. The rectangle count N² and normalized rank-one uniform output have positive limiting boundary slice at macro x/N=1. The segment's rank0 and rarity1 give common exponent m=1 and weight coefficient q. In both models the singleton macro point is1 and the rectangle's full integer output class is compatible with the singleton. But for output N-1 the rare atom overlaps a rectangle boundary output exactly, so relative max=(p+1)N and the scaled limit is1+q. For output N it misses the rectangle entirely and relative max=pN, scaled limit1. Total relative count is pN²+N in both. All 48 exact maximum-numerator checks across the same p,N grid agree. The upper variational value uses the slice at1 and is1+q for both models; lower interior value is1 for both. Thus compatibility and macro geometry alone do not determine the maximum when a full-dimensional boundary fiber occurs. The finite offset in the boundary local law must then be retained, rather than invoking a false universal tie formula or exchanging alpha=infinity with the preceding finite-order limit.

**Transfer boundary.** All results concern supplied exact affine/congruence arithmetic resource cells and the previously proved geometric normalizers, exact phases and local envelopes. The new exact tie coefficient is unconditional inside the stated vanishing-boundary/equal-variational-value class. Outside it only the sandwich is asserted here. No general unrestricted reachability or intrinsic integer-complexity bound follows.



## Exact boundary-offset maximal atoms via polyhedral seed continuation (24 December 2026)

**Overlap and literature audit at 8828dd1752c3090aa05952515e722d29a72b2fa1.** Checked THEORY.md (2b43f89e640ad16baacbe640959073d3ae91a8fc), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural-divisibility and reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d), and canonical weighted proof (2b5662a62fd2f9251e177202247b068c240ac298), especially projected interior/boundary laws, rank-deficient exact resources, single-cell maximum, and the tied maximal-atom sandwich immediately above. The prior sandwich resolves the zero-boundary-fiber case but gives a counterexample with positive boundary fibers. This is a strict extension within the same supplied fixed affine/congruence model: resolve the actual full-dimensional boundary fiber with exact annihilator-row inequalities, then use a single finite phase refinement and a seed continuation theorem. Classical context [Xu, Multivariate Splines and Polytopes](https://arxiv.org/abs/0806.1127), [Woods, Presburger arithmetic, rational generating functions and quasi-polynomials](https://arxiv.org/abs/1211.0020), [Baldoni et al., intermediate sums](https://arxiv.org/abs/1011.6002). Our deduction uses fixed polyhedral and lattice data; no priority claim for splines, integer linear feasibility or classical semilinear sets.

**Setting.** Use the finite supplied mixture of geometric-weight cells of the preceding theorem, on a fixed viable original phase. For each tied cell i let B_i v>=R b_i+c_i with a fixed rational normal matrix, v in a_{i,R}+Gamma_i, compact optimizing face F_i of dimension d_i, tangent V_i, quotient offset w in its fixed viable transverse lattice K_i intersect Q_i, and normalized geometric mass pi_i(w). The local weight is q_i^ell_i(w), normalized by the given transverse sum. Let A_i be the rational output map to a common finite-dimensional rational vector space E, U_i=A_i(V_i), r_i=dim U_i, L_i=A_i(Gamma_i intersect V_i), N_i=V_i intersect ker A_i, and z_i=A_i f_i^0 for a rational anchor f_i^0 in relint F_i. Write S_i=z_i+U_i. Mixture weights satisfy a_i R^-b_i(1+o(1)), and tied cells attain m=min_i(b_i+r_i). Choose a fixed rational projection J_i:E->U_i equal to identity on U_i, and a rational linear quotient lift sigma_i of the input offset (the reference affine fiber is R f_i^0+sigma_i w+V_i). For a fixed w, the exact output class is the full coset
```
C_(i,w)(R)=R z_i+v_(i,w)+L_i
```
after the established finite initial phase refinement. The harmless class representative v_(i,w) does not depend on R there. This is the same exact residual class condition as in the rank-deficient theorem; the affine fiber also requires the quotient offset to be viable. Define g_i(z)=vol_(Gamma_i intersect N_i)(F_i intersect {A_i x=z})/vol_(Gamma_i intersect V_i)(F_i), with zero for empty or lower-dimensional slices and unit volume for a point when d_i=r_i. This is the actual boundary slice value, not an arbitrary a.e. density.

**1. Exact kernel-annihilator row test.** Let D_i be the set of rows j with B_(ij) vanishing on N_i. For each such row let Lambda_(ij) be the linear functional on U_i induced by B_(ij)|V_i, composed with J_i on E. It is well-defined because the kernel of A_i|V_i is N_i. Put
```
k_(ij)=b_(ij)-B_(ij) f_i^0+Lambda_(ij) z_i,
delta_(ij)(w)=c_(ij)-B_(ij) sigma_i w+Lambda_(ij) A_i sigma_i w.
```
The exact test for a given offset and output is
```
p in C_(i,w)(R),
Lambda_(ij) p >= R k_(ij)+delta_(ij)(w)   (all j in D_i).
```
Indeed every point of that affine output fiber has B_(ij) value R B_(ij) f_i^0+B_(ij) sigma_i w+Lambda_(ij)(p-R z_i-A_i sigma_i w). Thus a failing row rules out the entire fiber exactly. Class compatibility is independent of the chosen quotient lift or representative. Changing sigma_i by a V_i-vector cancels in the displayed delta for j in D_i.

**Fixed-offset local boundary law.** Suppose p_R/R->z, w is fixed, and the above test holds for all large R of a selected subsequence. Then
```
R^r_i Pr_i(A_i X_R=p_R, W_R=w) -> pi_i(w) g_i(z).
```
If any test fails, the corresponding exact numerator is zero. The convergence includes nonzero full-dimensional boundary fibers. To prove it, the affine exact fiber with class satisfied is a translate of Gamma_i intersect N_i. After scaling by R, use a linear correction of the lift in V_i to align A_i with p_R; its difference from the reference lift for z is o(1), because w is fixed and p_R/R->z. The upper fiber-volume and lattice-cell argument of the previous theorem bounds the scaled count by the actual slice volume (zero for a deficient slice). If the slice has full dimension d_i-r_i, every remaining original row j not in D_i is nonconstant along its affine span and has strictly positive slack on the relative interior of the slice: an inequality cannot be identically tight there unless its normal annihilates N_i. Consequently any compact shrunken relative-interior subset of that slice is eventually feasible in the translated actual fiber. Rows in D_i are already exactly satisfied by the test, including those tight throughout the boundary slice. Count lattice fundamental cells in the shrunken subset, then let it exhaust the slice, giving the matching lower volume. If d_i=r_i, all rows annihilate the zero kernel and the compatible affine fiber consists of one point; the test is exact. Divide by the cell's leading normalizer, including its geometric offset sum, giving the formula. This proof uses only p_R/R->z, not a bounded finite displacement from z: it also captures intermediate sublinear approaches to a boundary. Uniform scaled pointwise tails for large w follow from the earlier bound O((R+1+||w||)^(d_i-r_i)) on fiber counts, geometric domination and the original normalizer. In particular, summing over ||w||>M gives a uniform O(exp(-delta M)) bound on the scaled contribution of each tied cell.

**2. Finite phase refinement independent of the offset truncation.** Choose one rational compact box containing the projections of all tied optimizing faces in its interior. For a nonempty subset I of tied cells define the bounded rational polytope
```
P_I={z in box intersect all S_i (i in I):
           Lambda_(ij) z>=k_(ij) for i in I,j in D_i}.
```
It may include points outside A_i(F_i); those have g_i(z)=0. For any finite nonempty set of labeled offsets W={(i,w)}, let I be the set of its cell labels. The simultaneous test is to find exact p and integer R>=1 in a specified phase, p/R in the box, satisfying every displayed coset and row inequality for every (i,w) in W. Call such a pair a seed. An integer linear feasibility test decides seed existence: stack the lattice basis coordinates of each coset and the integer R phase progression, clear rational denominators, and impose the finitely many affine equalities and inequalities. There is no unknown product of variables. The homogeneous direction system is precisely P_I and is independent of the individual offsets or their number.

Choose H, a common multiple of the original phase period, such that for every nonempty P_I, every rational vertex z_v of P_I and every i in I,
```
H (z_v-z_i) in L_i .
```
Such positive H exists since z_v-z_i is a rational vector in U_i and L_i is rational full rank in U_i (also choose H clearing the finite relevant ambient denominators). There are only finitely many cell subsets and vertices, so H does not depend on offset classes or truncation M. Work on each refined phase modulo H.

If a seed (R0,p0) exists on a refined phase and P_I is nonempty, every z in P_I is the limit of exact feasible p_R/R on all sufficiently large R in that phase. Write z as a convex combination of its vertices. For R=R0+kH, round the k convex combination coefficients to nonnegative integers n_v with sum k and bounded rounding errors. Set p_R=p0+H sum_v n_v z_v. The chosen H preserves every offset-specific coset by subtraction of kH z_i. Each row residual is nondecreasing because its homogeneous increments satisfy Lambda_(ij) z_v>=k_(ij); the box inequalities are preserved too. The rounding error is O(1/R) in p_R/R. Conversely any sequence of simultaneous test solutions with R tending to infinity has, along a subsequence, an accumulation point in P_I (divide all inequalities by R and take the limits; finite fixed coset offsets vanish). The sequence contains a seed. This gives the exact seed-and-direction criterion, eliminating the possibility of irregular viability for fixed finite offset choices on the refined phase. One does not need a new modulus from every offset-dependent boundary intercept.

**3. Exact max-atom coefficient including positive boundary slices.** On a refined viable phase let
```
K_* = sup { sum_((i,w) in W) a_i pi_i(w) g_i(z):
             W finite nonempty subset of tied labeled offsets,
             simultaneous seed exists in this phase,
             z in P_I }.
```
Ignore empty P_I and incompatible sets. Then
```
R^m max_p Pr(Y_R=p) -> K_* .
```
The coefficient is positive and finite: a single tied cell at an interior point gives a positive candidate; bounded face-slice values and geometric offset weights give a finite upper bound.

For the upper bound all non-tied cells are uniformly o(R^-m), as before. Truncate the tied offsets by ||w||<=M; scaled discarded contributions are uniformly O(exp(-delta M)). Near-maximal outputs may be chosen with p_R/R in the box for large R, since bounded offsets give possible macro limits only in the face projections, and the exponential tail is negligible. Extract a subsequence where the finite set W of passing offset tests is fixed and the macro output tends to z. If W is empty the truncated contribution is zero; otherwise the simultaneous constraints have a seed and z in P_I. Apply the fixed-offset local boundary law to each passing offset; each failing offset has exactly zero mass. Thus the limsup is bounded by the candidate value plus the tail bound. Let M grow. For the lower bound take any finite viable W,z, generate p_R by the seed theorem and invoke the fixed-offset formula for all selected offsets. Other contributions are nonnegative; the liminf dominates that candidate. Supremize. This proves equality, not merely the previous upper and lower sandwich, inside the fixed rational affine cell model. In particular it resolves the full-dimensional boundary case of the prior rectangle example. The earlier vanishing-boundary criterion is a useful simpler sufficient condition and is recovered by omitting zero-volume offsets at boundaries; it remains valid.

**Finite-error computability statement.** Enumerate finite subsets of offsets in the bounded core, test seed feasibility via integral linear constraints, optimize the explicit finite sum of actual slice splines on P_I (including all active-boundary values), and maximize. The resulting truncated constant differs from K_* by at most the exponential tail bound. For explicit rational/algebraic/polyhedral model data one can use chamberwise polynomial volume and semialgebraic optimization with rational error bounds, including lower-dimensional chambers; geometric weights can be approximated with the uniform tail. No polynomial complexity guarantee in dimension, offset cutoff or number of cells is asserted. This proof concerns fixed affine lattice phases; arbitrary R-dependent row normals, oscillatory RHS beyond the specified linear model, and general unrestricted arithmetic-tree state reachability are not covered.

**Controls: positive boundary fiber and geometric offsets.** For integer N>=2, q=1/p, take a base cell with u>=0, 0<=x<=N+u-delta, 0<=y<=N-1, weight q^u and output x, where delta in {0,1,2}. Its optimum face is a rectangle, rank1. Add a rare singleton-output cell of LN input points (positive constant integer L), weight q, and output N+h. Such finite cells can be encoded in disjoint coordinate blocks, with an exact affine output map, as in the preceding example. At p_R=N+h the base boundary annihilator row is precisely u>=h+delta (if the right side is negative, every viable u>=0 passes). The direct exact base weight at any x is N q^max(0,x-N+delta)/(1-q). Total weight and the largest numerator are
```
Z=N[(N-delta+1)/(1-q)+q/(1-q)^2]+L N q,
M=N/(1-q) max(1, q^max(0,h+delta)+L q(1-q)).
```
The scaled maximal atom tends to max(1,q^max(0,h+delta)+L q(1-q)), exactly the augmented offset formula. The macro face, rank, coset compatibility and boundary slice are identical for all h; the actual passing geometric offset tail determines the constant. For p=2,L=3,delta=1 the limits at h=-1,0,1 are respectively1.75,1.25,1 (the last overlap candidate equals1). Independently enumerate u=0,...,12 and append the exact arithmetic-geometric normalization tail and simple geometric single-output tail. For p=2,3,5,7,N=2,4,8,16,32,delta0,1,2,h=-2,...,3,L=1,3,5 all1080 exact normalizers and max numerators match the formulas.

**Controls: phase-dependent boundary seed.** Let the first cell have integer x in [0,floor((N-delta)/2)] with relative weight p per point, and the second x in [ceil((N+epsilon)/2),N] with relative weight1. Both rank-one macro supports meet at1/2 with nonvanishing full-dimension-zero slices. For N>=4 and delta,epsilon in {-2,-1,0,1,2}, their overlap seed exists on a phase exactly if ceil((N+epsilon)/2)<=floor((N-delta)/2). This condition depends only on N mod2. The exact relative normalizer is p(floor((N-delta)/2)+1)+N-ceil((N+epsilon)/2)+1 (for the chosen bounds); the largest numerator is p+1 when an overlap seed exists, p otherwise. Hence the scaled atom limit is 2 on viable overlap phases and 2p/(p+1) otherwise. The common macro direction at both boundaries is 1/2, and H=2 supplies the seed increments (2,1). Enumerating all outputs independently for p=2,3,5,7,N=4,5,8,9,16,17,32,33 and all25 offset pairs gives800 exact normalizer and maximum comparisons. For delta=epsilon=0 the overlap is viable for even N only; the same macro reference geometry on odd N does not create overlap. These fixtures give in total3760 exact integer/rational comparisons of maximum numerators and normalizers, not a replacement of the general seed/local-limit proof.

**Transfer boundary.** This is an exact finite-phase, finite-error maximal-atom rule for the supplied affine/congruence geometric resource cells, including boundary cases unresolved in the preceding section. Its new information is the joint offset-dependent feasibility of rows constant along the projected fiber, not a further intrinsic lower bound on literal-one complexity or an unrestricted state-attainment claim.


## Logarithmically increasing Rényi order and the rank-amplitude competition (24 December 2026)

**Overlap and literature audit at e82da9632142e87a2a517b1514e694ef31d3eeef.** Checked THEORY.md (67db4b90435523d1dfc810eef30e5281ef426405), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d), and this canonical weighted proof (260b53e2112221378995df50654dfb2b59b17f07), especially local boundary/rank laws, finite-order rare-phase spectra, critical escort windows, tied max atoms and the preceding boundary-offset seed theorem. The earlier moving-order result treats order tending to a **finite** tie at logarithmic inverse speed, and the preceding result settles order infinity. Neither counts how many near-maximal atoms contribute at orders growing like log R. The strict synthesis here is the intermediate scaling at infinity, with a finite-dimensional competition between output multiplicity and simultaneous atom amplitude, respecting exact boundary and congruence constraints. Background [Rényi (1961)](https://projecteuclid.org/euclid.bsmsp/1200512181), [Kreitmeier–Linder](https://arxiv.org/abs/1108.1730) for fixed-order quantization entropy, and [Xu](https://arxiv.org/abs/0806.1127) for slice volumes. Our result concerns the supplied affine/congruence geometric mixtures, not arbitrary quantization or intrinsic integer complexity.

**Model and notation.** Retain the finite-cell hypotheses, optimum faces F_i, rational output maps A_i, ranks r_i, weights a_i R^-b_i(1+o(1)), m=min_i(b_i+r_i), tied cells T, actual slice values g_i, fixed transverse offsets w with probabilities pi_i(w), and exact coset/annihilator-row test of the preceding boundary-offset theorem. Define p_R(y)=Pr(Y_R=y) and h_R(y)=R^m p_R(y). For a finite nonempty labeled offset set W={(i,w)} with i in T let I denote the set of its cell indices. Let P_I be the compact homogeneous seed-direction polytope from the preceding theorem. Define the actual common projected support
```
Q_I=P_I intersect (intersection_(i in I) A_i(F_i)).
d_I=dim Q_I  (when nonempty).
V(W,z)=sum_(i,w) in W a_i pi_i(w) g_i(z).
```
Here d_I is the dimension of a *common output support*, not the sum of ranks or input face dimensions. A feasible W has a seed on the selected phase as defined previously, with Q_I nonempty. Further refine the common phase period H to include all rational vertices z_v of all nonempty Q_I, requiring H(z_v-z_i) in L_i for the participating cells. This is again independent of W's particular offset values or any chosen truncation radius, since there are finitely many cell subsets. It preserves the exact seed continuation proof with Q_I in place of P_I.

For positive theta put
```
L(theta)=sup{ d_I+theta log V(W,z):
   finite W with a simultaneous seed on the phase, z in Q_I,
   V(W,z)>0 }.
```
Zero terms can be dropped: doing so preserves the candidate value and only enlarges the common support dimension. Thus for the lower bound we can restrict to choices with every selected g_i(z)>0. For theta>0 the supremum is finite and attained arbitrarily closely by finite choices of W since the individual amplitudes are uniformly bounded; there is a positive choice from a single tied cell.

**Log-order theorem.** For any alpha_R>1 with alpha_R/log R->theta in (0,infinity), on the refined phase,
```
(log sum_y h_R(y)^alpha_R)/log R -> L(theta),
H_alpha_R(Y_R)-m log R -> [m-L(theta)]/theta .
```
All logs are natural. In particular define K_d as the supremal V among viable choices with d_I=d (omit impossible dimensions). Then L(theta)=max_d [d+theta log K_d], a finite upper envelope of at most dim E+1 affine functions. The dominant dimension is nonincreasing with theta away from ties: larger theta selects larger amplitude and can sacrifice the number of available outputs. If alpha_R/log R->infinity, the centered entropy instead converges to -log K_* (the exact max-atom constant of the preceding theorem), by H_infinity<=H_alpha<=alpha H_infinity/(alpha-1). Taking theta->infinity in our formula gives the same endpoint since sup_d K_d=K_* after omitting zero-contribution cells. No claim about a uniform finite-alpha expansion extending to this growing-order regime is needed.

**Geometric counting bound.** Fix a finite W. The outputs for which every selected offset has a nonzero actual fiber lie within bounded distance (depending on W) of R A_i(F_i) for each i, by the earlier uniform fixed-offset fiber dilation bound. They also satisfy the exact row and coset test. On the compact macro box their intersection is contained in an O(1) neighborhood of R Q_I, for all sufficiently large R; if Q_I is empty there are eventually no such outputs. One way to prove the uniform O(1) assertion is to express the projected support polytopes and box using fixed rational rows and to relax each row's right side by the fixed error from the bounded offsets. Combine with the fixed annihilator-row inequalities enlarged at most by the same O(1) constant. The combined bounded polyhedron has fixed row matrix and linear-in-R right side plus a bounded shift (affine equality rows can be inserted twice with opposite signs). Every vertex is obtained from independent active rows; for each of the finitely many possible row bases it equals R z+O(1). If it remains feasible for arbitrarily large R then its z satisfies the homogeneous intersection Q_I. All large-R vertices are thus within bounded distance of R Q_I, and so is their convex hull. This reasoning covers lower-dimensional intersections too. Counting points in a bounded-thickness neighborhood of a fixed rational d_I-dimensional polytope scaled by R gives O(R^d_I) in the ambient rational lattice, by integrating over coordinate boxes parallel and transverse to its rational affine span. Since the supplied grids are fixed rational lattices up to translates, a fixed common ambient lattice may be used for these finitely many cells. There is no artificial macroscopic thickness factor in the dimension of a mere boundary intersection.

**Proof of upper logarithmic power rate.** Every non-tied cell contributes o(1) to h_R uniformly; fixed bounded transverse cores of tied cells approximate h_R with uniform error epsilon_M tending to zero exponentially in their cutoff M, plus o(1). Choose a positive small cutoff delta. Since sum_y h_R(y)=R^m, points with h_R(y)<=delta have
```
sum_(h_R<=delta) h_R(y)^alpha_R <= R^m delta^(alpha_R-1),
```
giving log-rate <=m+theta log delta. Choose M large enough that epsilon_M<delta/2; all other outputs have a nonempty finite set W of actual nonzero fibers among the retained offsets. There are finitely many W at this cutoff. For an infinite occurrence of W along the phase, it has a seed, Q_I nonempty, and at most O(R^d_I) such points by the counting bound. Compactness, subsequence extraction and the fixed-offset boundary theorem show that the included scaled mass has limsup at most V_W=sup_(z in Q_I)V(W,z), uniformly over these points: an offending sequence would have a convergent macro subsequence, violating that boundary formula. Excluded offsets and non-tied cells add at most epsilon_M+o(1). Thus the log-rate of the high amplitude sum is bounded by the maximum over the finite W of d_I+theta log(V_W+epsilon_M), with arbitrarily small additional error (a class seen only at finitely many R does not matter). V_W is nonnegative and uniformly bounded. Let M grow: dimensions are bounded and the log is uniformly continuous away from zero, so these maxima have limsup <=L(theta); choices with V_W arbitrarily close to zero cannot push the maximum above a fixed positive-amplitude candidate. Finally delta can be chosen small enough that m+theta log delta is arbitrarily negative. This proves the upper rate. Notice why mere pointwise convergence of the normalized local density or replacing seed overlap by macroscopic intersections would not suffice here.

**Proof of lower logarithmic power rate.** Fix a viable W and z with V(W,z)>0; omit cells of zero slice contribution when maximizing the candidate. For any small eps>0, choose d_I+1 affinely independent rational points in Q_I arbitrarily close to z in the relative topology, in a compact small simplex. They can be chosen so that for all z' in that simplex,
```
g_i(z') >= (1-eps)^(d_i-r_i) g_i(z)    for i in I
```
up to an arbitrarily small relaxation of eps. Indeed mix z with points spanning a relative-open subset of Q_I from z by a small amount; each has a lift to every F_i. Convexity embeds a translated (1-eps)-dilate of the full-dimensional fiber at z in the mixed fiber, proving the bound. The resulting convex patch has full relative dimension d_I; rational points in a smaller simplex can be used. If d_I=0 use the singleton. 

The seed continuation argument gives not just one approximating output but Omega(R^d_I) distinct outputs with macro points in that patch. To see this from the fixed H refinement, triangulate Q_I into simplices using its rational vertices. In a full dimensional simplex whose closure contains or approaches z, choose barycentric mixtures in a small full-dimensional parameter sub-simplex near z (or use several simplices to choose one with z in its closure). Starting from a fixed seed, choose the nonnegative integer vertex multiplicities summing to k=(R-R0)/H in this sub-simplex. Their number is Theta(k^d_I) by elementary lattice counting, and the affine independence of the chosen vertices makes their outputs distinct. Restrict to a compact closed subpatch with the volume lower bound. Every offset test is preserved, and the fixed-offset boundary law is uniform for the lower amplitude bound on the patch: otherwise a macro subsequence converges to a point there, contradicting that law and the convex fiber-volume lower bound. Hence each constructed output has h_R>=V(W,z) times a factor approaching one as eps decreases, with arbitrary small additive asymptotic slack. Its contribution to the alpha_R power sum gives lower rate at least d_I+theta log V(W,z) on letting eps tend to zero. Supremizing proves the lower bound. The entropy relation follows by writing the original sum as R^(-m alpha_R) sum_y h_R^alpha_R and dividing the log by 1-alpha_R. This argument derives only the centered entropy limit, not the finer crossover rate or an escort distribution when several rank-amplitude lines tie.

**Examples and controls.** For N>=2 take a rectangle with N² inputs, output uniformly distributed over N scalar locations (base relative input weight p), plus a rare segment of LN inputs with a fixed output and relative weight one. Here m=1. If the singleton is at a base location, the limiting scaled overlap amplitude is K=1+L/p, of dimension0; the ordinary base amplitude is1, dimension1. If outside, K=L/p instead, with no addition. Thus
```
L(theta)=max(1,theta log K)
H_(theta log N)-log N -> (1-L(theta))/theta.
```
This can transition at theta=1/log K if K>1, unlike the fixed finite-order regime. Precisely, Z=pN²+LN, base atom A=pN/Z, rare B=LN/Z; the power sum is (N-1)A^alpha+(A+B)^alpha in overlap and N A^alpha+B^alpha when disjoint. The singleton may be at a macro boundary, so the correct seed rule distinguishes the two (same geometry, different finite offset).

For a genuine three-way example, take a uniform N×N output square with one unit-weight input per output and two rare rank-one cells with N inputs each, weight q, mapping to the two coordinate lines x=0 and y=0. All three attain m=2. The exact relative normalizer is Z=N²+2qN, and for any alpha>0 the power sum is
```
Z^-alpha [(N-1)^2 + 2(N-1)(1+q)^alpha + (1+2q)^alpha].
```
The rank-amplitude lines are 2, 1+theta log(1+q), and theta log(1+2q). For q=1/2 the two transition values are approximately2.4663 and3.4761; the high-order stratum thus moves from the two-dimensional bulk to one-dimensional lines to the zero-dimensional crossing. The actual K_* is1+2q, but at theta below the crossing the point alone does not control the centered entropy. For theta1,3,5 at N4096 and q1/2 the centered entropies are approximately -0.001590,-0.112888,-0.301372, compared with limiting 0,-0.072132,-0.293147. Slow convergence near a rank transition is expected and does not alter the limiting formula.

Independent direct log-sum evaluations of every output versus the closed grouped brackets: rectangle+singleton p=2,3,5,7,N=4..512 by doubling,L=1,3,5, overlapping or disjoint,theta=.5,1,2,4 (768 cases); square with lines p=2,3,5,7,N=4..64 by doubling,theta=.5,1,2,3,4,8 (120 cases). All888 numerical comparisons agree with maximum absolute log-power difference 4.2633e-13. They validate the exact displayed finite brackets numerically; the polyhedral counting and seed arguments prove the asymptotic general theorem.

**Transfer boundary.** This is a general resource-interface uncertainty law in the supplied finite exact affine/congruence geometric cell mixture. It does not deduce unrestricted arithmetic-expression reachability or intrinsic literal-one complexity from entropy. It separates arithmetic viability, geometric intersection dimension and maximal local mass in a regime not determined by fixed finite-order formulas.

## Log-order escort concentration, macro large deviations, and second-scale rank ties (24 December 2026)

**Overlap and literature audit at fa03ee5593e1f14c84ee5c29023d7e6c7bc4695f.** Checked THEORY.md (10427974328253e36e09c3c04c10fa2d54993ced), both topical indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this canonical weighted proof (165894ac0e913054bf1bdff5ca500233775deb25) especially local slice/boundary laws, finite-order escort and critical Rényi windows, exact boundary-offset maximal atoms and the preceding log-order rank-amplitude law, exact state/feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d), and ordinary forest synthesis (4298c78810d867ce792051456b20d7c95bfc1c56) for the distinction between geometric mixture counting and intrinsic formula reachability. Background [Rényi](https://projecteuclid.org/euclid.bsmsp/1200512181), [Dembo–Zeitouni](https://link.springer.com/book/10.1007/978-3-642-03311-7) on large deviations and exponential tilting, and [Xu](https://arxiv.org/abs/0806.1127) for slice geometry. Classical Laplace/tilt methods are not a novelty claim. The preceding log-order law gives a scalar upper envelope but no macro rate, amplitude concentration, escort entropy rank, or second-scale tie formula. The strict extension supplies these, with the fine logarithmic correction explicitly conditional on quantitative near-maximum counting.

**1. Macro rate function in the fixed affine/congruence mixture.** Retain exactly the preceding log-order model, notation h_R(y)=R^m p_R(y), feasible finite offset sets W and cell set I, Q_I compact rational common projected support, d_I=dim Q_I, and local amplitude V(W,z). Along the refined admissible phase take alpha_R/log R->theta>0. Define the escort probability law
```
E_R(y) = h_R(y)^alpha_R / Z_R(alpha_R),
Z_R(a)=sum_(y:p_R(y)>0) h_R(y)^a.
```
For any macro point z put
```
ell_theta(z)=sup_{W viable : z in Q_I, V(W,z)>0}
                      [d_I+theta log V(W,z)],
I_theta(z)=L(theta)-ell_theta(z).
```
An empty supremum is -infinity, so the rate is +infinity there. The dimension in this local rate is the full dimension d_I of the common support, not the dimension of a singleton z or of an exact lattice event. The function is upper semicontinuous and its effective domain lies in a finite union of compact tied-cell support polytopes.

To justify upper semicontinuity, each full-kernel fiber volume g_i on its projected face is upper semicontinuous: for z_n->z, use continuous affine representatives of the output and translate fibers into the fixed kernel. Compactness forces every limiting point into the fiber at z; the translated sections are contained in arbitrarily small neighborhoods of that compact section, whose full-kernel volume tends down to its volume. This covers lower-dimensional sections (volume zero). The fixed offset weights and finitely many cells then give this property for each V(W,z). Although there can be infinitely many W, by the preceding uniform exponential offset-tail bound the contribution from offsets outside a fixed cutoff is uniformly <=epsilon_M->0 even after taking macro limits. Along any sequence of finite-rate candidates with ell bounded below, amplitude is bounded uniformly away from zero since d_I is bounded. Drop those tail offsets; the subset of cells can only enlarge Q_I and increase its dimension, and log amplitude changes by at most o_M(1). The smaller offset subset is viable (the original seed suffices); from finitely many retained subsets choose a subsequence with constant subset, then pass to the compact support limit and use upper semicontinuity. Let the cutoff grow. This proves the desired assertion, also at points where ell=-infinity by contradiction with any finite lower bound.

**Macro large-deviation theorem.** Under E_R the macro output Y_R/R obeys a good large-deviation principle at speed log R and rate I_theta: for every closed C and open O in the ambient Euclidean output space,
```
limsup_R log Pr_E(Y_R/R in C)/log R <= -inf_C I_theta,
liminf_R log Pr_E(Y_R/R in O)/log R >= -inf_O I_theta.
```
In particular E_R concentrates on the compact nonempty maximizing set {z:ell_theta(z)=L(theta)}, with polynomially small mass outside any open neighborhood (there is a strictly positive rate gap on the closed complement). This makes no assumption that a maximizing set is a smooth manifold.

Proof: use the exact same finite-offset partition and high/low amplitude cutoff of the preceding proof, now restrict the high amplitude outputs to macro points in C. Every infinite occurrence of a nonempty offset subset W has a seed; the O(1)-thick neighborhood bound around RQ_I gives O(R^d_I) such outputs. Their compact macro subsequences in C have limits in C intersect Q_I. The uniform fiber upper bound thus uses sup_(z in C intersect Q_I)V(W,z), not the global maximum. If this intersection is empty no arbitrarily large R can have those outputs. Low amplitude outputs contribute at most R^m delta^(alpha_R-1) even if the restriction is unbounded, so choose delta arbitrarily small. The rest of the fixed-offset upper argument gives numerator log-rate <=sup_C ell_theta. For any viable W and z in O intersect Q_I, the small full-dimensional relative convex patch in the preceding seed lower proof may be chosen wholly inside O; relative openness is guaranteed even when z is on a boundary. It supplies Omega(R^d_I) outputs of amplitude arbitrarily close below V(W,z). Hence the numerator log-rate is at least the supremum over z in O and viable W. Divide by Z_R(alpha_R), whose rate is L(theta). Compactness and upper semicontinuity give a good rate function. This proof is direct and does not require a pre-existing smooth density LDP. In particular a rare singleton can have zero rate for its *neighborhood* because it shares the macro position of a bulk cell, even when the exact singleton atom is negligible under E_R.

**2. Amplitude selection and escort Shannon dimension.** For a sampled escort atom define A_R=log h_R(Y_R). For every fixed t> -theta (so that the new exponent is positive eventually), an exact moment identity gives
```
lim_R [log E_E exp(t log R A_R)]/log R
                = L(theta+t)-L(theta).
```
Indeed the expectation is the ratio Z_R(alpha_R+t log R)/Z_R(alpha_R); apply the log-order law at the two positive limits. Thus if L is differentiable at theta, A_R converges in probability to L'(theta), with polynomially small deviation probability at any fixed tolerance. At a tie, write s_-=L'_-(theta), s_+=L'_+(theta); A_R concentrates in arbitrarily small neighborhoods of the closed interval [s_-,s_+]. To prove this, choose a sufficiently small t>0 within the adjacent linear segment and use exponential Markov for A_R>s_++eps; the log probability rate is at most -t eps. Similarly choose negative t> -theta for the lower tail using s_-. Away from a tie the slopes coincide. The convex function is a finite maximum of lines, so these adjacent segments exist (or L is affine).

Expectations also obey the corresponding limits/interval bounds. There is a uniform deterministic upper bound on h_R from the max-atom theorem, and the negative log tail is uniformly integrable as R grows: fix t in (0,theta) and use the preceding moment identity with -t. For R sufficiently large, Pr_E(A_R< -M-u)<=R^(C-t(M+u)) with a finite C independent of u>=0. Integrating this bound on u makes the expected negative tail tend to zero as M grows. Thus the escort Shannon entropy satisfies
```
H(E_R)/log R = log Z_R(alpha_R)/log R
                   - (alpha_R/log R) E_E A_R.
```
At differentiability this tends to L(theta)-theta L'(theta), precisely the integer dimension of the dominant rank-amplitude line. At a tie every subsequential limit lies between L(theta)-theta s_+ and L(theta)-theta s_-, the minimum and maximum dimensions of the exposed maximizing lines. No unique tie mixture is asserted without second-scale data. This is an information-dimension result for the *escort*, distinct from the original p_R's Shannon rank and from the moving finite-order critical law.

**3. Conditional logarithmic prefactor and tie mixture.** Here impose additional quantitative assumptions, not automatic in the general fixed-cell model. Suppose the relevant atom set is disjointly partitioned into finitely many strata j of counts on scale R^d_j, with a positive amplitude function f_j(z) on their macro coordinates and supremum K_j>0. Assume uniformly h_R(y)=f_j(y/R)(1+o(1/log R)) on these strata (zero-amplitude or otherwise omitted atoms must have negligible power sum at the orders under consideration). Put deficit t_j(z)=log(K_j/f_j(z))>=0. Suppose their normalized counting distributions satisfy the uniform discrepancy
```
sup_(t>=0) | R^(-d_j) # {y in stratum j : t_j(y/R)<=t}
                                  - F_j(t) | = O(R^-eta)
```
for some eta>0, where F_j is bounded nondecreasing and as t decreases to zero,
```
F_j(t) ~ C_j t^kappa_j,   C_j>0, kappa_j>=0.
```
The case kappa=0 includes a plateau of positive measure or a singleton stratum. These hypotheses isolate the local near-maximal-volume behavior; no assertion of a specific power for arbitrary singular polyhedral mixtures is being made.

Uniform relative amplitude errors raised to alpha_R=O(log R) are 1+o(1). The Laplace-Stieltjes integral of exp(-alpha t) against the limiting deficit distribution equals alpha times the integral of exp(-alpha t) F_j(t) over t>=0, including any atom at0. The uniform discrepancy changes it by O(R^-eta) by the same integration-by-parts identity. By substituting u=alpha t, the latter limiting integral is asymptotic to C_j Gamma(kappa_j+1) alpha^-kappa_j. This follows by the near-zero power comparison on a fixed small interval and exponential suppression beyond it; dominated convergence on u with polynomial bounds proves the factor. The discrepancy error is negligible relative to any fixed power of 1/log R. We obtain the stratum power sum:
```
Z_{j,R}(alpha_R) ~ R^d_j K_j^alpha_R C_j Gamma(kappa_j+1) alpha_R^-kappa_j.
```

Now take alpha_R=theta log R+beta log log R+gamma+o(1). Let L=max_j[d_j+theta log K_j] and keep just the primary ties. Among those set M=max_j[beta log K_j-kappa_j]. Then the total power sum is asymptotic to
```
R^L (log R)^M sum_(primary and secondary ties)
       C_j Gamma(kappa_j+1) theta^-kappa_j K_j^gamma.
```
The escort probabilities of these surviving strata converge to weights proportional to the displayed positive constants, all others to zero. In particular at beta=0 a primary rank-amplitude tie can resolve entirely toward the stratum with the smaller near-maximal decay exponent. A flat stratum and a nonflat cusp maximum of the same primary exponent do not generally retain a positive mixture at fixed gamma. For finitely many flat amplitude classes, F_j(0)=C_j and kappa_j=0, so the formula reduces to the finite soft-max weights C_j K_j^gamma at a constant offset from theta log R.

For a smooth isolated nondegenerate interior maximum on a regular d_j-dimensional macro patch, ordinary local quadratic expansion and volume counting (if the stipulated uniform discrepancy holds) give kappa_j=d_j/2. A one-sided or nonsmooth linear cusp in one dimension instead has kappa=1. These examples do not assert the regularity needed at all cell boundaries. Arbitrarily slow o(1) amplitude errors, unquantified offset-tail interference, or changing phase weights can destroy the constant-prefactor law while leaving parts1–2 intact.

**4. Exact cusp-plus-singleton model and checks.** Let the ordinary cell have N^2 inputs from two independently uniform integers in {0,...,N-1}, output their sum. At x=N-1 its count is N, and at displacements +/-j for 1<=j<N the count is N-j. Give a rare cell with N inputs and fixed output at x=N-1 relative weight q>0. Put K=1+q and theta_c=1/log K. The shared normalizer N^2+qN cancels in the escort; the relevant unnormalized bracket is exactly
```
K^alpha + 2 sum_(j=1)^(N-1) (1-j/N)^alpha.
```
The macro bulk density has a triangular linear cusp, one-dimensional rank, with g(z)=1-|z-1| on [0,2]. Its near-max cumulative volume is 2(1-exp(-t))~2t, giving C=2,kappa=1; the point has C=1,kappa=0. Alternatively monotonicity yields the integral test
```
2 sum_(j=1)^(N-1) (1-j/N)^alpha = 2N/(alpha+1)+O(1),
```
uniformly for alpha>0. At alpha=theta_c log N+gamma the point wins despite the primary tie. At the shifted critical window
```
alpha=theta_c(log N-log log N)+gamma
```
the point mass under the escort converges to K^gamma/(K^gamma+2/theta_c), the nontrivial mixture. The conditional bulk variable (log N)(Y-(N-1))/N converges to the centered Laplace law of density theta_c/2 times exp(-theta_c |u|): for j log N/N in a bounded interval, (1-j/N)^alpha tends uniformly to exp(-theta_c |u|); Riemann sums and the integral tail bound give weak convergence. Thus the scaled macro fluctuation is a mixture of that bulk law and an atom at zero. This example is an allowed fixed affine-cell mixture, with the step N inputs and fixed rare output; no intrinsic numerical complexity is inferred. It proves that a universal unshifted tie-mixture formula without counting prefactors would be wrong.

For the preceding square-plus-lines example all three competing amplitude classes are flat: counts (N-1)^2,2(N-1),1; amplitudes 1,1+q,1+2q up to a shared normalizer 1+O(1/N). At the first rank tie of q=1/2, alpha=theta_c log N+gamma, bulk/line weights are proportional to 1 and 2(1+q)^gamma. At the second tie line/point weights are proportional to 2(1+q)^gamma and (1+2q)^gamma. Unlike the triangular example no loglog correction is needed for these flat classes.

**Controls.** For square-plus-lines N=4..64 by doubling, q=.25,.5,1,2 and theta=.5,1,2,3,5, direct log-sum over each atom matched the grouped power bracket in all100 cases (max absolute error3.6e-13). For triangular-cusp mixture N=1024..262144 by factors4, q=.5,1,2, gamma=-2,0,2, compute the exact finite bracket at shifted critical order. All45 comparisons to the integral estimate obey its O(1) error (max relative error <.00747); conditional bulk moments and point mixture approach their limits slowly, as expected with alpha proportional to log N. For q=1,gamma=0 the finite point weights at N=1024 and262144 are .372796 and .381005, with limit .419060, not an assertion of finite equality. The analytic integral and Riemann-sum arguments prove the respective limiting laws. No fixed numerical exponent solve, and no identification of a resource-cell entropy with intrinsic literal-one complexity.

## Rational near-maximum exponents, convex log-free volumes, and a third logarithmic crossover (24 December 2026)

**Overlap and literature audit at a34aa4dd4bc1a5495f1ca5d05d8d121b0d5dd57d.** Checked THEORY.md (fd8f74a136300a04bf45d0be9c9b76d330ea024d), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this canonical weighted proof (bdc92dfa5fe631e38759c9d6e9bc19c768ab8397) especially the local slice and rank-boundary laws, maximal atoms, log-order competition and immediately preceding conditional loglog prefactor, exact state and feasibility (959509a97cec8a9963960f4d73d6c201d4874a4a), structural reconstruction (655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d) and ordinary-scope separation (481d5507ca7e836f2f9f0bb62af37edb9dd71800). The preceding theorem requires a power asymptotic for near-maximal volumes and a quantitative discrepancy; it does not prove that this shape always holds. Primary literature: [Cluckers–Miller, Stability under integration](https://arxiv.org/abs/0911.4373), Thm1.3 (constructible parameter integrals), [one-variable globally subanalytic Puiseux expansion, Valette](https://guillaume-valette.u.matinf.uj.edu.pl/images/articles/subanalytic.pdf), §1.8, [Barroero–Widmer, Counting lattice points and o-minimal structures](https://arxiv.org/abs/1210.5943), Thm1.3 (uniform definable-family counting), [Xu, Multivariate Splines and Polytopes](https://arxiv.org/abs/0806.1127) for polytope slice densities, and classical John ellipsoid and Brunn–Minkowski theorems (see [Ball's convex geometry exposition](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Ball/ball.pdf) and [Gardner's Brunn–Minkowski survey](https://sites.stat.washington.edu/jaw/COURSES/520s/523/HO.523.20/Gardner.BullAMS.02.pdf)). The constructible volume and lattice-count results are established tools, not new theorems of the project. The strict synthesis is an exact rational exponent/log classification for supplied semialgebraic near-maximum strata, a direct log-free theorem for convex families via normalization, and an explicit weighted polyhedral mixture requiring a further logloglog shift. Scope is finite resource-cell geometry, not arbitrary intrinsic integer complexity.

**1. Near-maximum volume has a power-log leading law.** Work first on a fixed d-dimensional bounded semialgebraic macro stratum S, with constant lattice-volume normalization mu and a bounded nonnegative semialgebraic amplitude f. Let K>0 be its essential supremum relative to d-dimensional volume; maxima situated only on a lower-dimensional subspace with anomalous values must be treated as separate lower-dimensional strata, not used as an essential supremum here. For every sufficiently small t>0 define
```
F(t) = mu{z in S : f(z)>=K exp(-t)}.
```
This is positive for all t>0 by essential supremum. Then there exist C>0, rational kappa>=0 and an integer ell>=0 such that
```
F(t) ~ C t^kappa (log(1/t))^ell.
```
When kappa=0 necessarily ell=0. The constant C then equals the measure of the maximal-amplitude plateau up to null sets.

Justification: first use s=1-exp(-t) and the semialgebraic family {f>=K(1-s)} for s in (0,1). Its bounded indicator is globally subanalytic, so by Cluckers–Miller the volume function in s is constructible, i.e. a finite sum of products of globally subanalytic functions and logarithms of positive globally subanalytic functions. Near a one-dimensional endpoint each nonzero globally subanalytic function has a convergent Puiseux expansion, with common rational-powered parameter after refining a finite list. The logarithm of a positive such term g(s)=c s^r U(s^(1/M)), U analytic with U(0)=1, is log c+r log s+log U, with analytic last term. After expanding the finite products and sums, the volume function has the form of a finite polynomial in log s with convergent Laurent-Puiseux coefficients. Choose the smallest exponent with a nonzero coefficient polynomial after combining terms, and within it the leading log degree. Positivity gives a positive leading coefficient in log(1/s) notation. Boundedness implies kappa>=0 and if zero exponent then no positive log degree. There is no hidden exponential-scale term in a finite such representation. Finally s=t+O(t^2), so the leading law transfers unchanged. This argument relies on the cited real-subanalytic integration/preparation results; rationality is for semialgebraic amplitudes and domains, not arbitrary smooth functions. It supplies existence of the exponents, not a tractable universal algorithm for the constant.

**2. Convex near-maximum sets have no logarithmic multiplier.** There is a more direct elementary geometric rule whenever the superlevel sets form a convex family. Let K_s be a bounded semialgebraic family of full-dimensional convex bodies in a fixed d-dimensional affine space for 0<s<eps (take closures of relatively open convex sets, which do not change volume). For each s take the maximal inscribed ellipsoid c_s+A_s B_d, with A_s symmetric positive definite. The center and matrix can be chosen semialgebraically: express inclusion by a quantified real polynomial condition over the ball, maximize det A over positive definite A and centers, and use existence/uniqueness of the John ellipsoid and semialgebraic choice/quantifier elimination. John gives
```
B_d subset A_s^(-1)(K_s-c_s) subset d B_d.
```
The normalized sets K'_s are a bounded semialgebraic family. For each fixed x, membership in K'_s is eventually constant as s decreases to zero, because its parameter fiber is a one-variable semialgebraic set (a finite union of intervals and points). The eventual-membership set K'_0 is measurable, indeed semialgebraic by quantification, contains B_d and is contained in d B_d. Bounded convergence of the indicators shows vol(K'_s)->vol(K'_0)>0. The determinant det A_s is positive semialgebraic and bounded above; its one-variable Puiseux leading term is C_0 s^kappa with rational kappa>=0 and C_0>0. Consequently
```
vol(K_s) ~ C_0 vol(K'_0) s^kappa.
```
This proves the log-free result, including its precise coefficient as the limiting normalized convex volume. It does not merely estimate the exponent by a bounding box, and does not require constructible integration. The dimension-zero case is a constant count rather than a John ellipsoid.

For a single convex polyhedral slice density g(z), the positive-kernel-dimension root g^(1/k) is concave on its convex support by Brunn–Minkowski, applied to equal parallel kernel slices and their Minkowski combinations. (For zero kernel dimension the density is constant on its support.) Thus superlevel sets of g restricted to any full-dimensional convex semialgebraic macro patch in the relevant span are convex; if essential maximum is positive the small near-maximum sets have positive d-volume. Polyhedral slice densities are piecewise polynomial, so this is a semialgebraic convex family. Its near-maximum law must have ell=0. **A sum of different slice densities need not retain this property**, even if each arises from a convex polytope; part4 gives a strict separating example. This is why using the exponent of a smooth isolated peak indiscriminately for tied mixtures can miss a further log factor.

**3. Quantitative lattice counting and refined escort tie.** On a fixed rational d-span, suppose the relevant stratum is the set of output points y/R in S on a fixed translated full-rank lattice (or a fixed finite union of distinct affine classes, with the respective normalized covolume), and the normalized leading amplitude is f as above. Then the discrepancy for all superlevel thresholds is O(R^-1) after dividing counts by R^d. Indeed the threshold family {f>=u}, 0<=u<=K, is uniformly semialgebraic. Scaling by R and translating the lattice inclusion yields a single definable bounded-fiber family; the uniform Barroero–Widmer estimate bounds the error by a fixed constant times the sum of coordinate projection volumes in dimensions <d, hence O(R^(d-1)) on the dilated bounded box in fixed lattice coordinates. This argument works for relatively open sets too and is independent of how close u is to K. In particular thresholds approaching K at logarithmic rates cause no new lattice-count obstruction. If the actual stratum differs by O(R^(d-1)) atoms, this same discrepancy remains valid for the count; those atoms' contributions to a power sum must still obey the preceding amplitude/error assumptions or be separately bounded. Exact seed-reachable output congruence classes from earlier canonical theorems are *not* assumed to automatically have this fixed-grid stratification.

Assume the quantitative conditions in the preceding near-max prefactor theorem: disjoint finite relevant strata, amplitude h_R/f=1+o(1/log R) uniformly where needed, negligible omitted atoms, and a uniform normalized threshold discrepancy O(R^-eta), eta>0 (supplied by the preceding paragraph in the exact-grid setting). If each stratum's near-max distribution F_j satisfies the power-log law of part1, its contribution is now
```
Z_{j,R}(alpha) ~ R^d_j K_j^alpha
             C_j Gamma(kappa_j+1) alpha^(-kappa_j) (log alpha)^ell_j.
```
To prove this use the same Laplace-Stieltjes identity alpha times integral F_j(t) exp(-alpha t) dt. Substitute u=alpha t: the leading power-log asymptotic gives alpha^-kappa (log alpha)^ell C Gamma(kappa+1). On compact u>0 convergence is uniform; near zero use u^kappa times a fixed power of 1+|log u| for domination, integrable since kappa>=0. The tail beyond a fixed small t decays exponentially; the remaining large-u part is bounded by an integrable polynomial-log factor times exp(-u). Lattice discrepancy contributes O(R^-eta), negligible compared to fixed logarithmic powers when alpha~theta log R. The relative amplitude errors raised to alpha are 1+o(1). Thus the factor is exact under these assumptions.

In a primary rank-amplitude competition take
```
alpha_R = theta log R + beta log log R + delta log log log R + gamma + o(1).
L = max_j [d_j+theta log K_j].
M = max_(primary ties) [beta log K_j-kappa_j].
N = max_(primary+secondary ties) [delta log K_j+ell_j].
```
All logs are natural, on the large-R domain where defined. Then the full power sum is asymptotic to
```
R^L (log R)^M (log log R)^N
 * sum_(all three ties) C_j Gamma(kappa_j+1) theta^(-kappa_j) K_j^gamma.
```
Escort probabilities of remaining ties are proportional to these constants; all others tend to zero. Convex near-max strata have ell=0 and do not themselves generate a third logarithmic correction, but nonconvex mixtures can. This is not an unconditional asymptotic for arbitrary moving boundary offsets or weights with only 1+o(1) precision. The earlier coarse log-order LDP remains valid under its weaker hypotheses.

**4. Explicit nonconvex mixture requiring the third scale.** Let N be positive integer and output (i,j), 0<=i,j<N. Two equally priced convex affine source cells produce, respectively,
```
(i,j,u,v), 0<=u<N-i, 0<=v<N;
(i,j,u,v), 0<=u<i, 0<=v<N-j.
```
At each output their counts are N(N-i) and i(N-j), and hence sum to N^2-ij. The individual scaled slice amplitudes are proportional to 1-x and x(1-y) at x=i/N,y=j/N, each realized by a convex polyhedral box slice. Their mixture amplitude, apart from a common normalizer, is 1-xy on the unit square. The two-dimensional macro maximum is attained on the two axes. Although the original cell densities have convex superlevel sets, this sum does not. Its near-max set has xy<=s where s=1-exp(-t), with volume
```
F(t)= s+s log(1/s) ~ t log(1/t) .
```
This is exactly kappa=1,ell=1,C=1; there is no plateau of positive two-dimensional measure. The total normalizer of the two cells is N^4-[N(N-1)/2]^2; its normalized factor tends to3/4 at O(1/N). Add a rare fixed-output cell at (0,0) with N^2 inputs of relative weight q>0 (same fixed affine model); its output atom adds qN^2 to the count. After canceling the common normalizer the escort bracket is exactly
```
K^alpha + sum_((i,j)!=(0,0)) (1-ij/N^2)^alpha,  K=1+q.
```
The bulk sum satisfies
```
sum_((i,j)!=(0,0)) (1-ij/N^2)^alpha ~ N^2 (log alpha)/alpha
```
when alpha~theta log N. For a direct proof without any tame-geometry machinery, the two-dimensional monotone grid sum differs from N^2 times its square integral by O(N) uniformly in alpha>0. The product xy of uniform x,y on [0,1] has density -log u; substitution v=alpha u gives integral asymptotic log(alpha)/alpha by dominated convergence (the integrable -log v term contributes O(1/alpha)). Subtracting the origin one is negligible. The ordinary primary crossing with the singleton is theta_c=2/log K. The true mixture requires
```
alpha_N = [2 log N - log log N + log log log N]/log K + gamma,
point escort mass -> theta_c K^gamma / (1+theta_c K^gamma).
```
Indeed K^alpha=N^2 (log log N)/(log N) K^gamma, while bulk asymptotic is N^2(log log N)/(theta_c log N). At primary tie shifted only by -log log N/log K plus a bounded constant, the bulk still wins by log log N; at the full third-scale window the limit is nontrivial. All input and output models are fixed linear lattice cells with affine rows, not abstract invented densities. The construction genuinely separates convex-cell, mixed-cell, and singleton geometry.

**Controls.** For N=16..512 by doubling and s in {.0001,.001,.003,.01,.025,.05,.1,.2,.5,.75}, independently count grid entries ij/N²<=s via exact integer/rational row floors; compare to s+s log(1/s). All60 satisfy discrepancy<=2/N (maximum scaled discrepancy1.937), as required by monotonicity. At shifted third-order window for N=64..1024 by doubling, q=.5,1,2 and gamma=-1,0,1, compute45 direct power brackets. For q=1,gamma0 the point weights at N64 and1024 are .549307 and .599606, with asymptotic .742626; convergence is very slow due to log alpha, not a finite equality. The exact integral proves the prefactor; no extrapolation from these controls is used as proof. Existing weighted resource theorems preserve phase and positivity assumptions, and no implication to intrinsic literal-one complexity or fixed-exponent certification is asserted.


## Monomial deficit mixtures: exact power-log constants, Dirichlet escape and Gamma boundary law (24 December 2026)

**Overlap and primary-literature audit at 7b9789e202602c5df86f742a875b01d6f5e357f7.** Checked THEORY.md (33c4285301ef97572ef5a93e3a943430ec4520be), this weighted canonical file (549fb756f5e8c44a00b81b2ea8c77369c295ab17), both indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), state and reconstruction maps (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b) and profinite lifting (f4c4eb87676bea0e8bfa34704716542ef306c33d). The three preceding Rényi sections prove rank-amplitude competition, conditional Laplace prefactors and general semialgebraic power-log exponents, including the concrete mixed slice 1-xy and its third-logarithmic crossover. The new result solves an entire anisotropic monomial-deficit class, including its exact asymptotic constants, local *joint* scaled law and integer-grid realization. Compare [Cluckers–Miller, stability under integration](https://arxiv.org/abs/0911.4373) for the general power-log context, [Cluckers et al., power-constructible Fourier/Mellin transforms](https://arxiv.org/abs/2308.15958), and [Barroero–Widmer, definable lattice estimates](https://arxiv.org/abs/1210.5943) for uniform grid counting from the preceding section. The probability change of variables used below is elementary; no literature priority claim. The theorem concerns a declared positive source-fiber counting model, not unrestricted literal-one complexity or a fixed exponent.

**1. Exact anisotropic local amplitude and its threshold.** Let k>=1, a_i,b_i>0 be fixed real parameters, and use the product probability measure on x in (0,1)^k with marginal densities b_i x_i^(b_i-1). Set
```
P=product_i x_i^a_i, f=1-P,
lambda_i=b_i/a_i, lambda=min_i lambda_i,
I={i:lambda_i=lambda}, m=|I|, J=complement I,
A=lambda^m/(m-1)! * product_(j in J) lambda_j/(lambda_j-lambda).
```
For escort power alpha>0 use the probability law proportional to f^alpha against this reference measure and normalizer Z_alpha=E(f^alpha). Then as alpha grows,
```
Z_alpha ~ A Gamma(lambda) alpha^(-lambda) (log alpha)^(m-1).
```
Equivalently the unweighted-in-escort-power near-max threshold law in the preceding section is
```
Pr(-log f <= t) ~ (A/lambda) t^lambda (log(1/t))^(m-1), t down to0.
```
When a_i,b_i are rational, the exponent lambda is rational and log exponent m-1 integral, as expected from the semialgebraic theorem. Here both and the leading constant are explicit. The number of co-minimal exponent ratios, not the ambient dimension alone, determines the logarithmic correction.

Proof of the threshold: z_i=-a_i log x_i are independent exponential variables of rate lambda_i. Write U=sum_(i in I) z_i, V=sum_(j in J) z_j, so P=exp(-U-V), U has Gamma(m,rate lambda) density lambda^m u^(m-1) exp(-lambda u)/(m-1)!, and M_V(lambda)=product_(j in J) lambda_j/(lambda_j-lambda)<infinity. For large s, Pr(U+V>=s) ~ (A/lambda) s^(m-1) exp(-lambda s): apply the exact integer-shape Gamma tail e^(-lambda(s-v)) sum_(i=0)^(m-1)(lambda(s-v))^i/i! when v<=s, divide by s^(m-1)e^-lambda s, and use dominated convergence with dominating constant times exp(lambda V). The remaining v>s term is negligible by some finite exponential moment at lambda+epsilon (if J empty it is zero). The threshold -log f<=t is equivalent to U+V>=-log(1-e^-t)=log(1/t)+o(1), proving the CDF.

**2. Joint boundary law, not just radial concentration.** Under the escort, define
```
T_alpha=alpha P,  Z_J=(z_j:j in J),  W=(z_i/U:i in I).
```
Then jointly as alpha->infinity,
```
(T_alpha, Z_J, W)
 -> (Gamma(lambda,rate 1), independent Exponential(lambda_j-lambda) for j in J,
     independent Dirichlet(1,...,1) on the (m-1)-simplex).
```
All three blocks on the right are independent; when m=1 the simplex is a point. Convergence for this transformed joint density is in total variation. In particular U/log alpha->1 in probability, so (z_i/log alpha:i in I) converges to the same uniform-simplex direction vector, while fast coordinates z_j remain order one and have the tilted exponential laws above. The limiting escape in the original coordinates is therefore logarithmically anisotropic, e.g. -log x_i/log alpha tends to W_i/a_i for slow coordinates. This explicitly resolves the multi-axis tie that the macro concentration theorem leaves undecided.

For proof, the simplex direction W is independent of (U,Z_J) before tilting: write z_i=u w_i, whose independent equal-rate exponential density times Jacobian u^(m-1) factors into the Gamma density and constant simplex density. The escort weight depends only on U+V, so this independence is exact at every alpha. In the remaining density change variable t=alpha exp(-U-V), hence U=log alpha-log t-V. On 0<t<alpha exp(-V), after removing the positive scale alpha^-lambda (log alpha)^(m-1), the unnormalized density is
```
lambda^m/(m-1)! *
t^(lambda-1) (1-t/alpha)^alpha *
(1-(log t+V)/log alpha)^(m-1) *
product_(j in J) lambda_j exp(-(lambda_j-lambda) z_j).
```
For alpha>=e the bracket is nonnegative on its domain and is at most (1+|log t|)^(m-1), since V>=0. Use (1-t/alpha)^alpha<=e^-t. This gives an integrable dominating density on (0,infinity) times the positive Z_J orthant, and the pointwise limit is the stated product density before normalization. Dominated convergence proves the constant in part1 and total-variation convergence after normalization. Joint tightness of log T_alpha and V proves U/log alpha->1. This proof includes unequal lambda_i and coincident minima without requiring an isolated nondegenerate maximum.

For explicit integer-n moments (n is an escort order, not a fixed numerical complexity target), the unnormalized moments also have an exact arithmetic representation. Expand (1-P)^n and integrate exponentials:
```
Z_n=sum_(h=0)^n (-1)^h binom(n,h) product_i b_i/(b_i+a_i h).
E[P^q f^n]=sum_(h=0)^n (-1)^h binom(n,h) product_i b_i/(b_i+a_i(h+q)).
```
A factor z_j in the numerator multiplies its term by a_j/(b_j+a_j(h+q)); higher nonnegative integer moments insert the corresponding factorial and power. For rational a_i,b_i integer-order integrals and moments are exact rationals. The density proof, not these finite alternating sums, establishes the limits.

**3. Explicit fixed linear-lattice realization and discrete transfer.** Suppose now a_i,b_i are positive integers, R a positive integer, d=sum b_i and a=sum a_i. Make output states consist of i=(i_1,...,i_k) with 1<=i_i<=R and b_i-1 auxiliary output coordinates each in [1,i_i] for coordinate i. (When b_i=1 there are none.) For each output state attach a source cell of a auxiliary input coordinates in [1,R], grouped into a_i coordinates with forbidden box where all coordinates in group i are <=i_i. The allowed fiber is the complement of this box. It is a finite disjoint union of fixed linear lattice cells, according to the first offending coordinate in a fixed order. Its exact count is
```
R^a-product_i i_i^a_i = R^a f(i/R).
```
There are exactly product_i i_i^(b_i-1) output states above i; this produces the reference weights without inventing a continuous density outside the model. Give all allowed input/output pairs equal weight. On escorting the distribution of individual output states, and aggregating to i, the unnormalized weights are precisely product_i i_i^(b_i-1) f(i/R)^alpha (a common R^(a alpha) cancels). With the product base density normalizer, the continuous tilted law above is the scaling limit. Every count is positive/nonnegative and defined by fixed integer cells; zero counts are excluded.

For alpha=O(log R) tending to infinity, the weighted Riemann sum after R^-d scaling differs from the integral of product x_i^(b_i-1) f(x)^alpha by O((1+alpha)/R): the function is bounded, and each partial derivative on the closed box is bounded by a constant times 1+alpha (alpha>=1). This absolute error is o(Z_alpha) by part1. More precisely jitter each grid atom to its adjacent coordinate cube with independent uniform jitter; the piecewise constant unnormalized density differs in L1 by the same bound, so the normalized laws differ in total variation by o(1). Comparing logarithmic variables at the grid and jitter points poses no boundary problem: the probability that any coordinate is below R^-1/2 is O(R^-1/2/Z_alpha)=o(1) under the continuous tilted law, and the L1 coupling gives the same bound up to o(1) for jitter. On the complement the change in each log coordinate is O(R^-1/2), and in alpha P it is O(alpha/R), since the exponents are positive integers. It follows that the grid-escort transformed (T_alpha,Z_J,z_I/log alpha) converges jointly in distribution to the law in part2. This is stronger than just an asymptotic count of near-max grid points. No inference about intrinsic arithmetic formula cost is licensed by a supplied counting model.

**4. Full crossover with any anisotropic monomial bulk and a singleton.** Add a separate distinguishable output point with source count asymptotic to K R^a for a fixed K>1; for rational K this is realized by a box with one integer coordinate up to floor(KR) and a-1 coordinates up to R. Both bulk and singleton counts are normalized by the same total. Write
```
C0 = (product_i 1/b_i) * A Gamma(lambda),  theta=d/log K.
```
The bulk/point power ratio, with common R^(a alpha) removed, is the comparison of C0 R^d alpha^-lambda (log alpha)^(m-1) to K^alpha. Thus at
```
alpha_R = (d log R - lambda log log R + (m-1) log log log R)/log K + gamma
```
with fixed real gamma and R large, the limiting point weight in the escort is
```
pi = [K^gamma theta^lambda] / [C0 + K^gamma theta^lambda].
```
The log powers follow by direct substitution; floor rounding in the singleton fiber incurs relative O(1/R), negligible at logarithmic orders. Adding any divergent positive/negative shift to alpha_R that is o(log R) forces point/bulk domination respectively. Conditional on the bulk, the joint boundary law of part2 remains unchanged. For a_i=b_i=1 and k=2, lambda=1,m=2,C0=1, this specializes to the earlier 1-xy mixed-cell logloglog crossover, with the additional log-uniform escape direction and Gamma boundary fluctuation. When exactly one minimum exponent ratio occurs (m=1), no third logarithm is needed; when several minima occur, log order changes despite each individual cell being polyhedral.

**Controls.** Exact integer counting of the forbidden box complement via first-violating-coordinate disjoint cells for 556 output coordinate fixtures (four menus, R=2..5), and exact aggregate totals factorized over i via independent product sums, matched on all 16 grids. The finite n-order integrals and first moments were computed by exact rational alternating sums for four menus at n=16,64,256, including lambda=1,1/2,1/3,2 and m=1 or2; for the 1-xy case exact rational finite differences match H_(n+1)/(n+1) for n=0..50. As a numerical illustration rather than proof, at n256 the four means of n P are .83096,.32560,.30545,1.74174 heading toward the respective gamma means 1,.5,1/3,2; the anisotropic fast-coordinate limiting means follow the rate shifts above. Convergence in log factors is slow; no extrapolation used as a proof. All phase, resource and positivity hypotheses of this explicit model are kept separate from ordinary and stable literal-one complexity.



## Positive monomial-sum deficits: fractional cover, exact transverse constants and universal Gamma law (24 December 2026)

**Overlap and literature audit at 8d5909f54e39fc0a019ff4c84ff4ed144a58f4a8.** Checked THEORY.md (399b1c616809c51634ef319d28a4c269d0ab1683), both topical indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this canonical file (510e347f3ab352f8f8725b1dd38c1e6417588062), the literal-one canonical asymptotic proof (f2e90702a551fd82bdbfad1ce355c208097a6699), state/feasibility and reconstruction maps (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), and profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d). The earlier singular monomial-graph and transverse lattice-cone results treat hard simultaneous valuation constraints, with phase-dependent lattice sums; the previous monomial-deficit escort theorem handles a single row, with explicit Gamma and Dirichlet laws. The present strict synthesis uses **any finite positive sum of monomials**, with a soft nonlinear joint boundary, and proves a continuous transverse integral, independence, and an exact Gamma law. Compare [Lin et al., Newton polyhedra and real log canonical thresholds](https://arxiv.org/abs/1209.0285) and [Hoffman, linear inequality error bounds](https://nvlpubs.nist.gov/nistpubs/jres/049/4/V49.N04.A05.pdf); Newton-polyhedron leading power/log exponents and Hoffman's bound are established literature, not project discoveries. Here the contribution is the exact joint escort limit and its transfer to the declared integer-cell resource model. No intrinsic literal-one bound or numerical exponent certification is inferred.

**1. The exact normalizer and joint law.** Fix a finite matrix A with nonnegative real entries, k columns and nonzero rows a_l; c_l>0 with sum c_l<=1; b_i>0. On (0,1)^k use the product reference probability with density product b_i x_i^(b_i-1). Define
```
P(x)=sum_l c_l product_i x_i^(a_li),  f(x)=1-P(x),
Z_alpha=E(f^alpha),   y_i=-log x_i,   t=log alpha,
D={v>=0 : A v>=1}, lambda=min_(v in D) b·v,
F={v in D : b·v=lambda}, d=dim F,
T=span(F-F), W=T^perp, I={l:a_l·v=1 on all F},
J={i:v_i=0 on all F}, K={z in W:z_i>=0 for i in J},
H(z)=sum_(l in I)c_l exp(-a_l·z),
B=product_i b_i, Q=int_K exp(-b·z-H(z)) dz.
```
D is feasible, lambda>0, F is a nonempty compact polytope (b strictly positive); I is nonempty, since otherwise a relative interior point could be scaled down. Integrals use orthonormal Euclidean volume in the indicated affine space, point volume one. Then Q is finite and strictly positive and
```
Z_alpha ~ B Vol_d(F) Q alpha^(-lambda) (log alpha)^d.
```
Under the escort law f^alpha/Z_alpha, decompose y uniquely as t v+z, v in aff(F), z in W. Then (v,z) converges in total variation to the product of the uniform probability on F and the probability with density exp(-b·z-H(z))/Q on K. Thus y/t tends to uniform F, while all transverse deviations have a finite joint law. This generalizes the earlier one-row tied-minimum result; the arithmetic valuation cover and this continuous escort have the same LP and optimal face, but different transverse constants.

**Proof.** In y coordinates the reference density is B exp(-b·y) on y>=0. Orthogonal affine coordinates y=t v+z have Jacobian t^d, and b·v=lambda. Dividing the integral by B exp(-t lambda)t^d leaves
```
g_t(v,z)=1_(t v+z>=0) exp(-b·z)
         [1-sum_l c_l exp(-t a_l·v-a_l·z)]^(exp(t)).
```
For v in relint F only I and J remain tight. As t grows, the bracket to the power tends to exp(-H(z)), and the indicator tends to 1_K(z). For v outside F in aff F at least one defining inequality fails; a negative coordinate eventually kills the indicator, and a violated row makes the bracket power tend to zero faster than exponentially. Relative boundary of F is null in dimension d (and d=0 simply has no relative boundary).

For domination, put q=max(0,max_l(t-a_l·y)), on y>=0. Fix u>=0 with A u>=1. Then y'=y+q u lies in tD. Hoffman's error bound for the consistent system y'>=0, A y'>=t, b·y'<=t lambda gives dist(y',tF)<=L(b·y'-t lambda), with L fixed independently of t. Consequently for some kappa>0,C>=0,
```
b·z=b·y-t lambda >= kappa dist(y,tF)-C q.
```
For q>0, alpha P>=c_min exp(q) and f^alpha<=exp(-alpha P). The product exp(Cq-c_min exp(q)) is bounded uniformly; q=0 is bounded separately by one. Orthogonality gives dist(y,tF)^2=||z||^2+t^2 dist(v,F)^2. For t>=1 the entire integrand is bounded by a constant times exp(-kappa(||z||+dist(v,F))/sqrt(2)), integrable because F is compact. Dominated convergence proves the asymptotic and L1 convergence of normalized densities. K has positive W-volume: projecting an all-positive vector onto W preserves its coordinates in J (T has zero coordinates there). Therefore Q>0. This proof does not require integer exponents or genericity.

**2. Universal Gamma boundary law, not restricted to a single monomial.** Let f0=projection onto W of any point of F. It is independent of the chosen point, b·f0=lambda, a_l·f0=1 for l in I, and (f0)_i=0 for i in J. Hence translation along f0 preserves K and H(z+s f0)=exp(-s)H(z). Let nu(dz)=1_K exp(-b·z)dz and M=nu{H<=1}. Translation proves nu{H<=u}=M u^lambda for every u>0. The same domination as above (replace f^alpha by 1_(alpha P<=1); then q is bounded) proves finiteness, or directly use M<=e Q. Positivity follows from translating an interior point of K along f0. Consequently Q=M Gamma(lambda+1) and the near-maximum threshold satisfies
```
Pr(P<=epsilon) ~ B Vol_d(F) M epsilon^lambda (log(1/epsilon))^d.
```
For the limiting transverse law, H has Gamma(lambda,rate 1) distribution. More strongly, H is independent of the shape mark z+log(H(z))*f0 on H=1: for any measurable set of shape marks, the same translation gives the cumulative measure of {H<=u, mark in set} as u^lambda times its value at one. Multiplying by exp(-H) proves independence. In the original escort, alpha P converges in distribution to this Gamma law jointly and independently of the uniform tangential point, because the inactive monomials vanish pointwise in the scaled coordinates and the densities converge in L1. It is a universal radial law for positive sums; cancellation in signed sums is not covered.

**3. Exact constants for controls.**
* P=(x+y)/2, b=(1,1): lambda=2, F={(1,1)}, d=0, Q=4 by substituting exp(-z_i)/2. Exact Z_n=4(1-2^(-n-1))/((n+1)(n+2)).
* P=x(y+z)/2, b=(2,1,1): lambda=2, F={(s,1-s,1-s):0<=s<=1}, d=1. Its length is sqrt(3). The active linear coordinates z_x+z_y and z_x+z_z on W have Jacobian sqrt(3); b·z is their sum. Q=4/sqrt(3), B=2, so Z_alpha~8 alpha^-2 log alpha. The two active rows are jointly needed, and the tangential point is uniform along the whole segment.
* P=(xy+xz+yz)/3, b=(1,1,1): lambda=3/2, F={(1/2,1/2,1/2)}, d=0. The three active row coordinates have determinant of absolute value 2; b·z is half their sum. Thus Q=(3 pi)^(3/2)/2, with three independent Gamma(1/2,1) contributions to H. This fractional exponent agrees with the earlier triangle valuation cover, but continuous Q is not the prime-dependent lattice constant.
* P=(x+x^2)/2, b=1: lambda=1, F={1}, only the first row active; Q=2. The second row does not affect the leading constant.

Exact rational replay for the first two examples at integer n: put m_j=(4-2^(1-j))/((j+1)(j+2)), the jth moment of (y+z)/2 with independent uniform coordinates. The binomial sums sum_(j=0..n)(-1)^j binom(n,j)m_j and sum_(j=0..n)(-1)^j binom(n,j)m_j*2/(j+2) are the respective exact normalizers. At n=8,16,32,64,128,256 all six first sums matched the displayed formula by rational integer arithmetic; scaled n^2 Z_n in the first model were 2.83889,3.34638,3.65062,3.81911,3.90793,3.95355 and n^2 Z_n/log n in the second 4.22086,5.09051,5.75531,6.22266,6.54372,6.76726, consistent with 4 and 8 and slow logarithmic convergence. Finite numerical convergence is a control only; the proof above supplies the limit.

**4. Exact finite integer-cell realization.** For nonnegative integer a_li, positive integer b_i, rational c_l=m_l/L, use common source size L R^M, M=max_l sum_i a_li. At output u in {1,...,R}^k give each coordinate b_i-1 auxiliary independent variables in {1,...,u_i}, yielding multiplicity product_i u_i^(b_i-1). A selector in {1,...,L} has m_l slots for row l. In row l reject the box with a_li coordinates at most u_i for each i and the remaining M-sum_i a_li source coordinates unrestricted in {1,...,R}. Unassigned selector slots accept everything. Each rejection complement is a disjoint union of linear cells by its first failing inequality. The exact accepted fraction is 1-P(u/R) and thus realizes the given amplitude. Exhaustive enumeration of these cells versus the formula at R=2,3,4,5 in the four examples matched all 516 output-point counts. Replay: for each u, each selector slot and each source point in [1,R]^M, accept if the slot is unassigned or at least one of the corresponding constrained coordinates exceeds its u_i; compare the total to L R^M-sum_l m_l R^(M-sum_i a_li) product_i u_i^a_li.

Normalize the finite weights and jitter each u/R uniformly in its grid cube. The reference polynomial density and f^alpha are Lipschitz with integral grid error O((alpha+1)/R) for alpha>=1, since |(s^alpha)'|<=alpha on [0,1]. The normalized jittered density differs from the continuous escort by O((alpha+1)/(R Z_alpha)) in L1; for alpha=O(log R) tending to infinity this tends to zero. The positive-sum Gamma/face law therefore transfers to this exact integer-cell model. If a point mass of relative amplitude K0>1 competes with the bulk at total unnormalized power R^D Z_alpha (with an explicit fixed prefactor), the rank-amplitude crossover has the same second and third logarithmic shifts as in the preceding section, using lambda and d of the fractional cover. The general signed or cancellation-bearing case, and application to intrinsic arithmetic-tree optimum rather than this supplied cell grammar, remain open; no fixed-target calculation is used.



## Dual price moments, constrained Gamma laws and exact coefficient-curvature rank (24 December 2026)

**Overlap and primary-literature audit at efac13207a72ef45f3a2ecd477a6c3d8f36d1e74.** Checked THEORY.md (c084f02d31d1ffa9c2d54f2f47478c3064072f44), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this canonical weighted file (7bfb619096fc5e8e9fe59f1b198595061ce4d737), literal-one canonical proof (6ee108d039726902dab4ea1422e5cf0bb7b5a9b8), state and reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b) and profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d). Previous monomial-sum theorem gives Q, the optimal-face law and Gamma law for the sum of active terms, but not a general evaluation of Q, individual dual prices or curvature. We combine that law with [Prékopa's marginal theorem](https://acta.bibl.u-szeged.hu/14411/), [Brascamp–Lieb](https://doi.org/10.1016/0022-1236(76)90004-5), [Federer's account of coarea](https://www.math.stonybrook.edu/~bishop/classes/math638.F20/Federer_GMT_Survey.pdf), and [Khare–Zhou, Dirichlet-multinomial Gibbs eigenvalues](https://arxiv.org/abs/0906.4242) (related [Diaconis–Khare–Saloff-Coste](https://arxiv.org/abs/0808.3852)). Those analytic and polynomial spectral tools are prior. The new synthesis identifies optimal-cover dual prices with actual escort moments, represents the full dependent boundary law by a conditioned product of elementary variables, proves a universal coefficient covariance inequality, and computes its exact rank and spectrum for powers of positive linear forms. This is the declared positive resource-cell model, not an intrinsic literal-one complexity theorem.

**1. Canonical positive dual prices from the boundary law.** Keep the preceding monomial-sum notation: active monomial rows a_l, l in I, active zero coordinates J, optimal face F of dimension d, tangent T, normal W, K={z in W:z_j>=0 for j in J}, H=sum_(l in I) c_l exp(-a_l·z). The Gibbs density on K is g(z)/Q, g=exp(-b·z-H). Define X_l=c_l exp(-a_l·z). Then
```
lambda_l = E X_l >0,
mu_j = Q^(-1) int_(K intersect {z_j=0}) g(z) dvol_(dim W-1) >0,
b = sum_(l in I) lambda_l a_l + sum_(j in J) mu_j e_j,
sum_l lambda_l = lambda.
```
Indeed all a_l and e_j annihilate T, and b does too. Since e_j is a unit vector in W for each j in J, K is the orthant in these coordinate directions times the full subspace W0={w in W:w_j=0 for j in J}. In every w in W0, integrate the directional derivative of g along full straight lines to obtain b·w=sum E(X_l)a_l·w. In each e_j direction integrate on [0,infinity) to obtain b_j-sum a_lj E X_l=mu_j. The exponential bound proved in the preceding theorem holds on K (including its facets); all X_l moments times g are integrable by H^m exp(-H)<=C_m exp(-H/2) and the same finite integral with coefficients halved. This justifies the derivatives and boundary integrals. Each facet contains a relatively open subset with positive density (W includes all e_j independently), so mu_j>0. Dotting the identity with any f in F, for which a_l·f=1, f_j=0, gives the final sum. Therefore the escort means select a strictly positive dual-optimal fractional-cover solution even when other dual solutions are nonunique. No arbitrary choice of dual price is needed for that statement.

**2. General dependent laws reduce to precise linear conditioning of log-Gamma variables.** Form the row matrix M whose rows are the active a_l followed by the coordinate covectors e_j, restricted to W. Its rank is dim W: if w in the original ambient space annihilates all active rows, then a sufficiently small positive and negative perturbation of a relative interior point of F along w is feasible, hence both objective changes must be zero by optimality and w lies in T. Thus ker of the original row matrix is T. Write r=dim W, m=|I|+|J|, L=M(W) in R^m and J_M=sqrt(det(M^T M|_W)), in orthonormal normal coordinates. Let N:R^m→R^(m-r) have orthonormal rows spanning L^perp. Choose any strictly positive dual representation b=sum eta_l a_l+sum xi_j e_j, e.g. part 1. Construct independent G_l~Gamma(eta_l,rate1), E_j~Exp(xi_j), and define S in R^m by
```
S_l=log(c_l/G_l), S_j=E_j  (boundary coordinates),
C=product_l [Gamma(eta_l)c_l^(-eta_l)] * product_j (1/xi_j).
```
If p is the product density of S, let h_N(0)=int_L p(s) dvol_r(s), the density of N S at zero. Then
```
Q = C h_N(0)/J_M.
```
The law of M z under the Gibbs boundary is precisely the density p restricted to L and normalized by h_N(0). Equivalently it is the limit of the law of the orthogonal projection of S onto L given ||N S||<=epsilon, as epsilon goes to zero, in total variation on L. This describes exact dependence across monomial channels by the linear active-row relations and makes the continuum analog of the earlier lattice-cycle compatibility explicit.

Proof: the log-Gamma marginal density is c_l^eta_l exp(-eta_l s_l-c_l exp(-s_l))/Gamma(eta_l). Multiplying all marginals at s=M z and using the stated dual identity gives C^(-1)g(z) on K. Linear change of variables between W and L has Jacobian J_M, yielding the formula. Orthogonal Fubini gives the density of NS by integrating p(s+w) on L. For bounded transverse offsets w near zero, each marginal has a uniform exponential tail in |s_i|; the boundary exponential marginal is truncated at zero and may jump there. Each boundary coordinate is a nonzero linear functional on L because its row is e_j in W. Thus its jump set in L has r-volume zero. Dominated convergence gives continuity of the transverse density at zero and L1 convergence of the normalized tube-projected densities. Positive interior of K gives h_N(0)>0. If there are no dependent rows (m=r), take h_N(0)=1: the boundary law has *independent* elementary components X_l=G_l and z_j=E_j and the formula is an explicit product of Gamma constants divided by the row Gram determinant's square root. With redundant active rows, the linear conditional representation is needed. It is not valid to simply multiply Gamma constants or declare the individual monomial amplitudes independent.

**3. Coefficient sensitivity and a sharp matrix domination.** Treat c_l>0 as arbitrary in Q, irrespective of whether their sum is <=1 (a common rescaling to the preceding theorem changes Q only by the translation along the optimal face's normal f0). Set theta_l=log c_l. Then
```
partial_(theta_l) log Q = -E X_l,
Hessian_(theta) log Q = Cov(X)-diag(E X).
```
The differentiation is justified by the moment bound in part 1, uniform for c in compact positive coefficient boxes by comparison to a fixed smaller coefficient vector. Since 1_K exp(-b·z-sum exp(theta_l-a_l·z)) is jointly log-concave in theta,z, Prékopa's theorem gives concavity of log Q. Hence
```
Cov(X) <= diag(E X)  in positive-semidefinite matrix order.
```
Moreover for w in W0, translation z→z+w preserves K and changes Q(c_l exp(a_l·w)) by exp(-b·w). Thus the curvature matrix D=diag(E X)-Cov(X) annihilates every vector (a_l·w)_l. The all-ones vector is one of these gauges (take w=f0). Equivalently Cov(X,H)=E X and Var(H)=lambda; alternatively this follows from the prior independence of Gamma H and the H-normalized shape X/H. This is a general quantitative limitation on simultaneous resource-price fluctuations. We do not claim that the indicated gauge subspace is always the entire nullspace.

**4. Full evaluation and exact curvature spectrum for a dependent multichannel class.** For k>=2, positive d_i,b_i, integer n>=1 and (sum d_i)^n<=1, take the deficit
```
P(x)=(sum_i d_i x_i)^n = sum_(|a|=n) c_a x^a,
c_a=multinomial(n;a) product_i d_i^a_i, B0=sum_i b_i, lambda=B0/n.
```
All monomials are active at the unique optimal point (1/n,...,1/n), with no active zero coordinate, because the pure powers force all v_i>=1/n. In normal coordinates put u_i=d_i exp(-z_i), R=sum u_i, t_i=u_i/R. Then
```
Q = (product d_i^(-b_i)) * Gamma(B0/n)/n
    * (product Gamma(b_i))/Gamma(B0).
```
The change of variables has radial factor R^(B0-1), and it gives independent H=R^n~Gamma(lambda,1), t~Dirichlet(b). The individual active monomial amplitudes satisfy
```
X_a = H * multinomial(n;a) t^a.
```
Thus every mean and mixed moment is explicit from the ordinary rising factorial Dirichlet moments. The dependent row relations generally impose nonzero correlations; the earlier single-total Gamma statement is not sufficient to recover them.

There is also an exact spectral classification of D in part 3 for this class. Regard a coefficient perturbation vector v_a as a function of a random multinomial count A with n draws conditional on t. Its marginal is Dirichlet-multinomial with strictly positive masses, and let K0 v(t)=E[v(A)|t]. Then, using independence of H and t and E H^2=lambda(lambda+1),
```
v^T D v = lambda [Var(v(A))-(lambda+1) Var(K0 v(t))].
```
Decompose the centered discrete function v into orthogonal polynomial levels v_h, h=1,...,n, of exact degree h, using the marginal Dirichlet-multinomial inner product. The conditional-expectation Markov operator K0* K0 has eigenvalues
```
rho_h = n falling(h)/(B0+n) rising(h)
```
on these levels. This is the classical Dirichlet-multinomial Gibbs polynomial spectrum (Khare–Zhou); for completeness it follows without needing explicit Hahn polynomials. Conditional multinomial falling factorial monomials of degree h have leading coefficient n falling(h) times t^beta. Conditional on A the posterior of t is Dirichlet(b+A), so the corresponding t^beta expectation is a polynomial in A of degree h with leading monomial A^beta/(B0+n) rising(h). Hence the self-adjoint K0* K0 preserves the degree filtration and acts by rho_h on each degree quotient; orthogonality gives actual eigenvectors on each level. Degree<=n spans all functions on the count lattice because the degree-n products of binomial coefficients isolate each possible count. Consequently
```
v^T D v = lambda sum_(h=1..n) [1-(lambda+1)rho_h] ||v_h||^2.
```
The degree-one eigenvalue rho_1=n/(B0+n)=1/(lambda+1), and rho_h strictly decreases for h>=1. Constants and degree-one functions are exactly the kernel (all other nonzero levels give strict positive curvature). Equivalently the nullspace is the k-dimensional coefficient gauge {v_a=a·w}, since sum a_i=n absorbs constants. Thus rank D=binom(n+k-1,k-1)-k, and the displayed formula supplies its complete curvature spectrum relative to the marginal Dirichlet-multinomial inner product, rather than ordinary Euclidean eigenvalues. This gives a concrete criterion distinguishing genuine interactions from pure coefficient rescalings.

For example (x+y)^2/4 with b=(1,1) has lambda=1 and Q=2. Order channels x²,y²,xy. Their means are all1/3 and
```
Cov(X) = (1/45) [[13,-2,4],[-2,13,4],[4,4,7]],
D = (1/45) [[2,2,-4],[2,2,-4],[-4,-4,8]].
```
The nonzero curvature has rank one; the relation X_(1,1)^2=4 X_(2,0) X_(0,2) illustrates why independent Gamma channels would be erroneous. The coefficient gauge has two dimensions.

**Exact controls.** For k=2,3,4 and n=1,2,3,4 with b=(1,...,1) or (1,2,...,k), 24 rational fixtures were checked. Enumerate |a|=n; Dirichlet monomial moment M(a)=product (b_i) rising(a_i)/(B0) rising(|a|). Compute mean_a=lambda multinomial(n;a) M(a) and E X_a X_b=lambda(lambda+1) multinomial(n;a) multinomial(n;b) M(a+b). Exact reduced integer fractions verify sum means=lambda, sum a_i mean_a=b_i, each covariance row sum=mean_a, every D gauge matrix entry vanishes, and exact symmetric elimination with nonnegative pivots and zero-pivot row checks verifies PSD. All 1166 checks passed; ranks in the 24 fixtures equal binom(n+k-1,k-1)-k (up to 31). These are matched exact controls, not the proof of the spectral classification. For integer exponents and rational coefficients the preceding selector-cell construction transfers the entire boundary law to the corresponding finite arithmetic resource models. No fixed numeric exponent or intrinsic integer-complexity claim is made.



## Universal curvature rigidity and quantitative active-relation rank (24 December 2026)

**Overlap and literature audit at b148750a901963ad8ee5e84140eb2d0a2f62a848.** Checked THEORY.md (a5b782e54cfd8321366689e1f2d76490515193df), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this canonical weighted file (bfecf88dacc6b38ddb93fefe44445f7051041891), literal-one canonical proof (6ee108d039726902dab4ea1422e5cf0bb7b5a9b8), state and structural reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b) and profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d). The immediately preceding theorem proves covariance domination, identifies the coefficient-translation gauge, and identifies the exact nullspace for powers of positive linear forms only. We now resolve the exact curvature kernel for **every positive monomial-sum active configuration** (even dependent rows and active coordinate boundaries), with a quantitative bound on its quotient. The proof adapts the classical weighted Bochner/Reilly method: see [Brascamp–Lieb 1976](https://doi.org/10.1016/0022-1236(76)90004-5) and [Kolesnikov–Milman, boundary Brascamp–Lieb inequalities](https://arxiv.org/abs/1310.2526). Those inequalities are prior; the new deduction identifies the exact rank with active linear relations and gives a direct usable resource-price conditioning bound. No literal-one complexity or fixed-target inference.

**1. Universal rank theorem.** In the positive monomial-sum boundary model use the preceding notation W,T,K,J,I, b, Q, X_l=c_l exp(-a_l·z), H=sum X_l. Let A denote the matrix of active monomial rows restricted to W (rows a_l, l in I), W0={w in W:w_j=0 for j in J}, and let M stack A and the active coordinate rows. Put
```
D = diag(E X) - Cov(X),    V(z)=b·z+H(z),    g(z)=exp(-V(z)).
```
Here E is under g/Q on K. Then
```
ker D = A(W0),
rank D = |I|+|J|-dim W = |I|+|J|-rank M.
```
Thus the number of genuinely distinguishable coefficient directions is *exactly* the number of independent linear relations among all active rows (including the boundary coordinates), for arbitrary positive coefficients. This closes the exact-nullspace question left open by the preceding theorem. It is distinct from the earlier count of dimension of the optimal face. In particular D is zero exactly when the active rows are linearly independent, precisely the independent-channel case of the constrained Gamma representation.

There is an explicit positive lower bound. Use orthogonal coordinates on W=W0 plus span of the coordinate vectors e_j, j in J, and let
```
Omega = [-1,1]^(dim W0) × [0,1]^|J|,
g_min = min_(z in Omega) g(z)>0,
x_min = min_(z in Omega,l in I) X_l(z)>0,
kappa = vol(Omega) g_min / [Q (x_min^(-1/2)+||A||)^2],
```
where ||A|| is the Euclidean operator norm. Then for every real coefficient direction v in R^|I|,
```
v^T D v >= kappa dist(v,A(W0))^2.
```
In particular the normalized log-Q objective, after subtracting its known linear gauge drift, is strictly concave on the coefficient quotient with positive curvature at every point, uniformly on compact positive coefficient sets (the displayed quantities may be bounded uniformly there). The power-of-linear-form spectral formula remains the stronger explicit spectrum in that special case; this is a universal rank and lower bound.

**2. Exact finite-box energy identity.** Exhaust K by boxes Omega_R=[-R,R]^(dim W0) × [0,R]^|J|, R>=1, and normalize the smooth positive density g on each box by Q_R. Use E_R for this probability and D_R=diag(E_R X)-Cov_R(X). Fix a real v and f=v·X-E_R(v·X). The operator L=Delta-grad V·grad has a mean-zero Neumann solution u_R of -L u_R=f on the box. Here existence follows from the ordinary Poincare inequality and Lax–Milgram on mean-zero H1: on a fixed compact box the weight has a positive lower bound and finite upper bound. The weak equation with test psi/g gives the ordinary weak Neumann Laplacian equation -Delta u_R=f-grad V·grad u_R with L2 right-hand side. The standard cosine expansion on a rectangle now gives u_R in H2 with zero normal derivative traces. In particular one has H2-approximations by finite Neumann cosine sums. This avoids assuming a global spectral gap, strong convexity, or smoothness at the corners.

For a smooth Neumann function u on a rectangular box, integration by parts and the commutation of its coordinate derivatives with L give
```
E_R (L u)^2 =
 E_R ||Hess u||_F^2 + E_R grad u^T (Hess V) grad u.
```
Indeed (-grad u)·grad(Lu) integrates to the left side. Replace grad Lu by L grad u minus Hess V grad u. The boundary term from integration of each gradient coordinate vanishes on every flat facet: for the normal gradient coordinate the coordinate itself is zero, for a tangential coordinate its normal derivative is a tangential derivative of the zero Neumann trace. This holds directly for the smooth cosine approximations; the identity passes to the H2 solution since the coefficients and weight are bounded on the box. At the solution u_R, testing its weak equation with f also gives
```
Var_R(v·X)=E_R grad f·grad u_R
          =-E_R sum_l X_l v_l (A grad u_R)_l.
```
Since Hess V=A^T diag(X) A, substitute in the first identity and complete squares to obtain the exact nonnegative decomposition
```
v^T D_R v = E_R ||Hess u_R||_F^2
            + E_R sum_l X_l [v_l+(A grad u_R)_l]^2.
```
No invertibility of Hess V is required. This is the crucial stronger statement compared with just applying Prékopa or an inverse-Hessian variance bound. It also retains the effect of boundary coordinates in the Neumann condition.

**3. Quantitative passage to the full cone.** All first and second X moments are integrable by the earlier Gamma and exponential-tail bounds, so D_R→D. On the fixed Omega, Q_R<=Q implies density g/Q_R>=g_min/Q. Thus the energy identity yields
```
int_Omega ||Hess u_R||^2 <= (Q/g_min) v^T D_R v,
int_Omega ||v+A grad u_R||^2 <= (Q/(g_min x_min)) v^T D_R v.
```
Let w_R be the unweighted average of the W0 components of grad u_R on Omega, regarded as a vector in W0. For those components the ordinary rectangular Poincare bound is <=4/pi^2 times the squared derivative norm (largest side length two). For each boundary normal component partial_j u_R, its trace at z_j=0 is zero. The one-dimensional identity partial_j u_R(t)=int_0^t partial_jj u_R(s) ds, followed by Cauchy–Schwarz, gives its squared L2 norm on Omega bounded by one half the squared L2 norm of partial_jj u_R. Summing the componentwise inequalities, and using both constants <=1, gives
```
int_Omega ||grad u_R-w_R||^2 <= int_Omega ||Hess u_R||^2.
```
By the triangle inequality in L2(Omega),
```
sqrt(vol(Omega)) dist(v,A(W0))
 <= ||v+A w_R||_L2(Omega)
 <= (x_min^(-1/2)+||A||) sqrt((Q/g_min) v^T D_R v).
```
Pass to the limit, proving the claimed lower bound and kernel inclusion. The reverse inclusion follows from the exact coefficient gauge Q(c_l exp(a_l·w))=exp(-b·w)Q(c) for w in W0 proved previously. Finally M is injective on W and A is injective on W0 because the coordinate rows vanish there. Therefore dim A(W0)=dim W-|J|, giving the exact rank. All arguments are finite-box energy estimates, so no unexplained boundary equality case at infinity is used.

**4. Exact dependent-boundary controls beyond the full-simplex power family.** Consider
```
P(x,y)=x (d1+d2 y)^n,
b=(b1,b2), d1,d2>0, n>=1.
```
Scale both d's by a common factor to make the coefficient sum <=1 when realizing f=1-P. The common rescaling of all monomial coefficients does not affect X moments. All n+1 monomial rows (1,j), j=0..n, are active at F={(1,0)}, and J consists of the y coordinate. Consequently dim W=2, gauge consists of constant coefficient directions only, and D has exact rank n. For the Gibbs boundary, substitute u=exp(-z_y) and integrate out z_x. Then H~Gamma(b1,1) independent of u with density proportional to u^(b2-1)(d1+d2 u)^(-n b1) on (0,1), and
```
X_j/H = binom(n,j) d1^(n-j)d2^j u^j/(d1+d2 u)^n.
```
For integer b2>=1, b1>=b2+1 and integer d1,d2, all means and second moments reduce to exact rational integrals by t=d1+d2 u, expand (t-d1)^k, integrate negative integer powers with no logarithmic exception in the specified first and second moments. This is a genuinely boundary-active family, unlike the previous simplex-power examples; its coefficient gauge dimension is one rather than two, and the nonnegative slack price b2-sum j E X_j is strictly positive.

Exact rational replay at n=1..4, b2=1..3, b1=b2+1 or b2+2, d1,d2 in {1,2}: for each fixture let D_j=binom(n,j)d1^(n-j)d2^j and
```
I(k,p)=int_0^1 u^(b2+k-1)(d1+d2 u)^(-n(b1+p))du.
E X_j=b1 D_j I(j,1)/I(0,0),
E X_i X_j=b1(b1+1)D_i D_j I(i+j,2)/I(0,0).
```
All 96 fixtures passed: exact sum means=b1, positive boundary slack, zero curvature row sums, and exact symmetric elimination with nonnegative pivots/zero-pivot row checks giving rank n. This totals 624 matched rational controls, including rank four cases. Retain the earlier 1166 Dirichlet-multinomial power-family controls and full exact relative curvature spectrum. The proof here does not extend to signed polynomial cancellation or automatically price intrinsic complexity. Integer coefficients/exponents with the earlier positive selector-cell construction realize these boundary statistics in finite supplied arithmetic resource models.



## Global dual-price calibration and exact moving-coefficient face law (24 December 2026)

**Overlap and primary-literature audit at 7b81dc2efa83875e2e9cd5d2c4ddced0df2b7cde.** Checked THEORY.md (342b3f85b2bd6ecc8dac7a12dc339d3f41542770), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this weighted canonical proof (875e35d5f58797479788ba7241411878f44d1667), literal-one canonical proof (6ee108d039726902dab4ea1422e5cf0bb7b5a9b8), canonical state and reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b) and profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d). Prior weighted lattice precision chambers resolve moving *hard* constraints; earlier positive-sum normalizer considers one fixed coefficient vector; immediately preceding dual-price and curvature results give a local positive dual vector and exact gauge rank, but not the attainable global range of prices or a convergent calibration. Compare [Hoffman's linear-inequality error bound](https://nvlpubs.nist.gov/nistpubs/jres/049/4/V49.N04.A05.pdf), [Rockafellar's Legendre correspondence](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/conjugates-and-legendre-transforms-of-convex-functions/F9219E5217EF6A1BE90CFAF8B9D43694) and [Wainwright–Jordan, convex mean parameterization](https://people.eecs.berkeley.edu/~jordan/sail/readings/wainwright-jordan-fnt.pdf). The classical duality and general gradient-map principles are not new claims. The strict synthesis identifies the exact dual price polytope of the supplied positive monomial model, provides a uniform recession bound and a bijective calibration, and resolves every exposed price face with the correct soft-boundary constant. No unrestricted literal-one cost claim.

**1. Complete feasible price polytope.** Retain W, W0, I, J, A, K and b of the preceding two sections. Use a real vector theta in R^|I| for log positive coefficients, and define
```
Q(theta)=int_K exp(-b·z-sum_l exp(theta_l-a_l·z)) dz,
Phi(theta)=-log Q(theta),  p(theta)=grad Phi(theta)=E X,
Lambda={p>=0 : b=A^T p+sum_(j in J) mu_j e_j for some mu>=0}.
```
Let G=A(W0) be the coefficient translation gauge and U=G^perp. The previously proved positive dual representation (all p_l>0 and all mu_j>0) implies that Lambda has full relative interior in the affine space defined by (A^T p)|_W0=b|_W0, whose tangent is U. The mu variables are uniquely determined by p, namely mu_j=b_j-(A^T p)_j. Since a fixed f0 in W0 has A f0=all-ones and b·f0=lambda>0, all feasible p satisfy sum p_l=lambda; hence Lambda is a compact polytope. Its relative interior is exactly the solutions with every p_l and mu_j strictly positive: a positive simultaneous feasible point exists, so none of those inequalities is identically tight on the affine hull.

The moment map is a global smooth bijection
```
R^|I| / G   →   relint Lambda,   [theta] ↦ p(theta)
```
with smooth inverse. This identifies the exact feasible dual-price range, rather than merely giving sufficient lower or upper price constraints. Boundary prices cannot be attained by any finite log-coefficient vector; they are approachable, with explicit face laws below.

**2. Uniform recession support estimate.** For arbitrary v in R^|I| define the hard polyhedron P_v={z in K:A z>=v}, its minimum and optimal face
```
sigma(v)=min_(z in P_v) b·z = max_(p in Lambda) p·v,
F_v=argmin_(z in P_v) b·z.
```
Feasibility follows by translating along f0; recession vectors in K with A w>=0 have strictly positive b·w unless zero, by the positive dual representation and injectivity of the active matrix M. Thus the minimum is attained with compact face, and LP duality gives the displayed support function. Fix any positive dual prices p0,mu0. At any z in F_v, the identity b·z=p0·Az+mu0·z_J and the bounds Az>=v, z_J>=0 imply every Az and z_J component is bounded in absolute value by a constant times ||v||, because |sigma(v)|<=lambda||v||_infinity. Injectivity of M gives ||z||<=C||v||. This also covers v=0, for which F_0={0}.

Uniformly for all theta, with r=dim W and constants depending only on the fixed row geometry and b,
```
sigma(theta)-C-r log(1+||theta||) <= Phi(theta)
                                       <= sigma(theta)+C.
```
For the upper bound on Phi choose any z0 in F_theta and integrate over z0 plus a fixed compact full-dimensional subset of K. The nonnegative-coordinate constraint is preserved, b·w is bounded there and each theta_l-a_l·z0-a_l·w<=-a_l·w; hence Q>=c exp(-sigma(theta)) for fixed c>0.

For the opposite bound, for z in K let q=max(0,max_l(theta_l-a_l·z)); z'=z+q f0 belongs to P_theta and b·z'=b·z+lambda q. Hoffman's estimate with fixed inequality matrix on the system defining F_theta gives dist(z',F_theta)<=C0(b·z'-sigma(theta)), and the triangle inequality gives
```
b·z >= sigma(theta)+kappa dist(z,F_theta)-C1 q.
```
For q>0 the sum of exponentials in Q is >=exp(q), so exp(C1 q-exp q) is uniformly bounded; for q=0 use one. Thus the integrand is bounded by C exp(-sigma(theta)) exp(-kappa dist(z,F_theta)). Since F_theta lies in the ball of radius C||theta||, integration on W is at most a constant times (1+||theta||)^r. This proves the uniform estimate. It also proves the exact recession support law lim_(t→infty) Phi(t v)/t=sigma(v) for all v. No lattice discretization or signed cancellation is assumed.

**3. Calibration and rigorous optimization certificate.** By the previous universal curvature theorem the Hessian of Phi is positive definite on U, and the gauge identity is Phi(theta+A w)=Phi(theta)+b·w for w in W0. For a requested p* in relint Lambda, minimize
```
J_(p*)(theta)=Phi(theta)-p*·theta   over theta in U.
```
The function is gauge-invariant in the full coefficient space. There is an affine ball of some radius epsilon>0 centered at p* inside Lambda, so for theta in U, sigma(theta)-p*·theta>=epsilon||theta||. The uniform bound in part 2 implies J grows at least epsilon||theta||-C-r log(1+||theta||) and is coercive. It is strictly convex on U; a minimizer exists and is unique. Its projected derivative is zero, and p(theta)-p* lies in U, so this is exactly the moment equation p(theta)=p*. Conversely all finite theta have p(theta) in relint Lambda by the earlier positive dual theorem. Smooth local inverse follows from the positive definite Hessian on U. The degenerate zero-dimensional quotient has the single feasible price and requires no inversion.

Implementation-ready calibration is therefore:
```
1 test A^T p* on W0 equals b on W0;
  compute mu_j=b_j-(A^T p*)_j; test p*,mu strictly positive.
2 project theta to U (ordinary orthogonal nullspace computation).
3 choose a sublevel-containing ball from the coercive lower bound
  and the value J(0); compute Q and moments by integration over
  compact boxes, with exponential tail bounds from part 2.
4 solve the strictly convex problem on the ball (gradient or Newton
  steps with a descent line search and compact constraints).
5 report coefficient vector c_l=exp(theta_l) up to gauge.
```
The membership test is exact for rational inputs. The inversion is an analytic convex problem, not asserted to return symbolic algebraic coefficients. On any fixed containing ball the previous quantitative curvature bound gives a uniform kappa_*>0 on U; then a certified projected-gradient residual <=eta bounds the parameter error by eta/kappa_* via strong monotonicity. Moments can be evaluated to prescribed accuracy by bounded-box quadrature with certified tail control: polynomial factors in X are absorbed by replacing the sum of exponentials with half that sum, and the same distance bound applies uniformly to compact theta. Thus the procedure has a finite approximation check rather than a guessed local root. If normalization requires sum c<=1, shift all log coefficients by a common constant, a gauge since A f0=1; the calibrated prices are unchanged.

**4. Exact approach to every exposed dual face, including moving coefficient walls.** For any fixed direction v, consider theta=t v+delta with t→infty and delta in a fixed compact log-coefficient box. In W let T_v=span(F_v-F_v), W_v=T_v^perp (within W), d_v=dim F_v, I_v the inequalities a_l·u>=v_l tight throughout F_v, and J_v the original active-zero inequalities u_j>=0 tight throughout F_v. Put
```
K_v={w in W_v:w_j>=0 for j in J_v},
Q_v(delta)=int_(K_v) exp(-b·w-sum_(l in I_v) exp(delta_l-a_l·w)) dw.
```
Then the exact asymptotic, uniformly for delta in compact sets, is
```
Q(t v+delta) ~ exp(-t sigma(v)) t^d_v Vol(F_v) Q_v(delta).
```
In the orthogonal decomposition z=t u+w, u in aff F_v, w in W_v, the normalized law converges in TV to independent uniform u on F_v and density proportional to the displayed integrand on K_v. To prove this, write the integral in these coordinates with Jacobian t^d_v and b·u=sigma(v). At relative interior points exactly I_v,J_v remain tight, so all other exponentials vanish and other coordinate constraints disappear. Outside F_v in its affine hull a violated row or a negative coordinate drives the integrand to zero. Repeat part 2 with q=max(0,max_l(t v_l-a_l·z)), shift by q f0, and use Hoffman's estimate for tF_v; bounded delta replaces exp(q) by at least exp(min delta+q). Orthogonality expresses dist(z,tF_v)^2=||w||^2+t^2 dist(u,F_v)^2. The resulting integrable majorant, independent of t>=1 and bounded delta, proves the prefactor and TV law, as in the earlier fixed-coefficient theorem. Boundary of F_v has relative volume zero; the normal integral is positive because K_v has interior in W_v. This proof allows negative components of v and covers zero-dimensional faces and ties.

It follows by moment domination (absorb powers of the sum of exponentials into a halved sum) that p_l(t v+delta) tends to the corresponding boundary mean from Q_v for l in I_v and to zero otherwise. Boundary slack prices converge by the dual equality. The exposed dual face Lambda_v={p in Lambda:p·v=sigma(v)} is precisely the set of dual representations supported on I_v and J_v: complementary slackness against every point of F_v proves necessity, and conversely a supported representation has equality when tested at any such point. The projected f0 in W_v has all active monomial row values one and boundary coordinates zero, so the reduced system satisfies the same hypotheses, including positive dual prices via its Gibbs integration identity. Its feasible price polytope is exactly Lambda_v. Apply the calibration theorem to the reduced model, choosing delta on I_v and arbitrary finite values outside. This realizes every point of relint Lambda_v as the limit of p(t v+delta). Every face of a polytope is exposed, so this describes all boundary points by a ray plus a genuinely lower-dimensional calibrated correction. It supplies complete attainability of price states, with each phase's exact leading constant and the polynomial factor determined by the *primal* optimal-face dimension. There is no assertion that a price vector alone uniquely identifies any arbitrary original arithmetic tree.

**5. Matched exact controls and a wall family.** Take two active rows (1,0),(1,1), with y boundary coordinate and weights b=(b1,b2). Then Lambda is p1+p2=b1, 0<=p2<=min(b1,b2); mu=b2-p2. For coefficient ratio c1=1,c2=e^t,
```
Q=Gamma(b1) int_0^1 u^(b2-1) (1+e^t u)^(-b1) du.
```
Change r=e^t u. If b1>b2, Q~Gamma(b2)Gamma(b1-b2) exp(-b2 t); if b1<b2, Q~Gamma(b1)/(b2-b1) exp(-b1 t); if b1=b2, Q~Gamma(b1)t exp(-b1 t). The corresponding F_(0,1) is (0,1), (1,0), or the full joining segment, respectively. For the tie the volume sqrt(2) cancels the normal coordinate Jacobian 1/sqrt(2); the linear t factor is real. This is the soft moving-coefficient analog of the earlier two-scale hard precision wall.

Rational price replay for b2=1..4, b1=b2+1,b2+2,b2+3, c2/c1 in {1,2,3,4,8,16,32,64}, 96 fixtures. With I(k,p)=int_0^1 u^(b2+k-1)(1+c2 u)^(-b1-p)du, compute p2=b1 c2 I(1,1)/I(0,0), p1=b1-p2, mu=b2-p2. Substitute 1+c2 u and integrate the finite polynomial expansion over negative integer powers exactly. All p2 strictly increased along the ordered ratios, remained below b2, p1>0, and mu=(1+c2)^(-b1)/I(0,0) exactly by boundary flux; 384 checks passed. In addition, exact rational primal/dual vertex enumeration on general row sets (1,j) with j in {0,1}, {0,1,3}, {0,2,4}, {0,1,2,4}, b1=1..3, b2=1..4, all v components in {-1,0,1}, matched all 1728 support values. In the primal evaluate y=0 or nonnegative pairwise row intersections, x=max_j(v_j-j y); in the dual evaluate single-support p with sum b1 and feasible j-weight, or two-support vertices of j-weight=b2. 171 controls exhibited a nontrivial optimal segment. These are exact model controls; uniform phase law and global calibration are proved above. They do not resolve signed monomial cancellation or intrinsic literal-one complexity, and no fixed numerical target is run.



## Lexicographic coefficient-scale hierarchy and product face-band law (24 December 2026)

**Overlap and literature audit at 5adff41863da8f1192953e6bffd17756cda51349.** Checked THEORY.md (5c6d345e6d0473876184910956f59ba516310e22), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), weighted canonical proof (f1d7896f4d45acc0afb27da254d9a8241f36b625) especially the hard two-scale precision-wall law and global single-ray coefficient calibration, literal-one canonical proof (6ee108d039726902dab4ea1422e5cf0bb7b5a9b8), state/reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b) and profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d). Earlier hard-cone wall asymptotics treat moving lattice offsets; the preceding continuous theorem treats one diverging coefficient scale with a bounded correction. The present strict extension permits any fixed finite number of independently diverging, separated coefficient scales, possibly with different optimal-face dimensions at each scale, and gives a **relative** prefactor and joint limiting law. Classical prior ingredients: [Hoffman error bounds](https://nvlpubs.nist.gov/nistpubs/jres/049/4/V49.N04.A05.pdf) and [Sherali, equivalent weights for lexicographic multiobjective programs](https://www.sciencedirect.com/science/article/abs/pii/0377221782902028). We prove the nested polytope/probability limit directly and do not claim novelty of lexicographic scalarization itself. This is the declared positive resource model, not intrinsic integer complexity.

**1. Hierarchical normal-face state.** Keep the preceding coefficient model on W with monomial rows indexed by I, boundary coordinate constraints indexed by J, fixed b, f0 in W such that a_l·f0=1 for all l and (f0)_j=0 for j in J, and compact dual feasible price polytope Lambda. Write Q(theta)=int_K exp(-b·z-sum_l exp(theta_l-a_l·z)) dz. Fix k>=1 direction vectors v^1,...,v^k in R^I and real scales
```
t_1,...,t_k >0,   t_k→infinity,   t_(h+1)/t_h→0,
theta = sum_h t_h v^h + delta.
```
The correction delta is allowed to vary in a fixed compact set. Initialize E_0=W, I_0=I,J_0=J. For h=1,...,k, solve the reduced hard problem in E_(h-1)
```
P_h = {x in E_(h-1): x_j>=0 for j in J_(h-1),
       a_l·x>=v_l^h for l in I_(h-1)},
sigma_h=min b·x, F_h=argmin b·x, d_h=dim F_h,
V_h=span(F_h-F_h), E_h=E_(h-1) intersect V_h^perp,
I_h={l in I_(h-1): a_l·x=v_l^h throughout F_h},
J_h={j in J_(h-1): x_j=0 throughout F_h}.
```
Each problem has a nonempty compact optimal face: the projection of f0 to E_(h-1) has value one on every remaining monomial row and zero on remaining boundary coordinates, and the previous moving-coefficient/dual theorem supplies a strictly positive dual solution on those retained rows. In particular b annihilates each V_h. The decomposition W=V_1 direct-orthogonal-sum ... direct-orthogonal-sum V_k direct-orthogonal-sum E_k has dimension sum d_h+dim E_k. Repeated zero-dimensional faces are allowed.

Define the final normal constant
```
K_k={w in E_k:w_j>=0 for j in J_k},
Q_k(delta)=int_(K_k) exp(-b·w-sum_(l in I_k) exp(delta_l-a_l·w)) dw.
```
Then
```
Q(theta) ~ exp(-sum_h t_h sigma_h) *
           product_h [ t_h^d_h Vol_(d_h)(F_h) ] * Q_k(delta).
```
This is uniform in compact delta and requires *only* consecutive ratios tending to zero, not t_(h+1)^2/t_h→0 or any power-law separation. Volumes and Lebesgue integrations are Euclidean in their indicated subspaces, point volume one. Moreover decompose z uniquely as
```
z = sum_h t_h x_h + w,  x_h in aff F_h, w in E_k.
```
The corresponding normalized density converges in total variation (uniformly in delta, using the delta-dependent limiting density) to independent uniform points x_h in the faces F_h and a final Gibbs w with normalizer Q_k(delta). In particular price moments converge to the final retained face, with zero means on dropped monomial rows and slack determined by the dual identity.

**2. Exact lexicographic state and distortion bound.** Let Lambda_h successively maximize p·v^h on Lambda_(h-1), starting with Lambda_0=Lambda. By the preceding LP face equivalence, each Lambda_h is exactly the reduced dual feasible price set after eliminating inactive rows I_(h-1)\I_h and J_(h-1)\J_h, embedded by zero in the original coordinates. In particular its optimum at stage h is sigma_h. Since the original price polytope has finitely many vertices, sufficiently separated scales give exactly the lexicographic maximizing face Lambda_k for the objective sum_h t_h v^h. To see the finite criterion, compare the tuples (p·v^1,...,p·v^k) at each vertex to the lexicographic maximum tuple. If h is the first differing coordinate, its loss times t_h exceeds the sum of absolute possible gains at subsequent scales eventually. This argument also gives a direct finite certificate for any proposed positive weights by checking these vertex comparisons. Hence for the full hard problem
```
P(t)={z in K:A z>=sum_h t_h v^h},
min_(P(t)) b·z = sum_h t_h sigma_h
```
for all sufficiently large t. Write F(t) for its optimal face.

Crucially F(t) need not equal the Minkowski sum sum_h t_h F_h; inactive inequalities can trim or move endpoints. The following one-sided proximity estimate is sufficient and avoids assuming equality:
```
z' in F(t) with z'=sum_h t_h x'_h+w'
 => w'=0, x'_k in F_k, and
    dist(x'_h,F_h)<=C_h sum_(i>h) t_i/t_h  for h<k.
```
Proof by backward induction: for any h, each row in I_(h-1) has a_l·x'_i=v_l^i for all i<h, since it was retained at every earlier stage; boundary indices retained through h-1 have zero coordinates on every earlier affine face. Thus the residual z'-sum_(i<h)t_i x'_i in E_(h-1) satisfies the remaining hard inequalities with right-hand sides sum_(i>=h)t_i v_l^i. Its objective is sum_(i>=h)t_i sigma_i because b is constant at sigma_i on aff F_i. At h=k this residual belongs exactly to t_k F_k, so w'=0 and x'_k in F_k. If later x'_i are bounded (true by backward induction), the constraints on x'_h have violations bounded by C sum_(i>h) t_i/t_h; its objective equals sigma_h exactly. Hoffman's bound for the fixed system defining F_h gives the claimed distance estimate and therefore bounds x'_h as well. No assertion is made that a point in the product of faces necessarily belongs to F(t).

**3. Relative prefactor and TV proof.** After the stated orthogonal affine change of variables the Jacobian is product t_h^d_h, and b·z=sum t_h sigma_h+b·w. At x_h in the relative interiors of all F_h, a monomial row dropped at stage h has a strict slack at that scale; its negative exponential exponent at order t_h dominates all subsequent scales. Boundary coordinates dropped at any stage similarly become strictly positive. The remaining rows contribute exp(delta_l-a_l·w). Therefore the scaled density tends to the product of relative-face indicators and the final Gibbs density on K_k. If a given x_h is the first relative-interior coordinate outside its face, an inequality violated there dominates every subsequent scale, giving a zero limit. Relative boundaries of the faces have their own affine-volume measure zero, even for point faces.

For an integrable uniform majorant take z in K, set q=max(0,max_l(sum_h t_h v_l^h-a_l·z)), and shift q f0 into the full hard system P(t). Hoffman's bound with the objective inequality as in the preceding theorem gives
```
b·w >= kappa dist(z,F(t))-C q .
```
If q>0 the sum of exponentials in Q is at least exp(min delta+q); hence exp(C q-exp(min delta+q)) is bounded uniformly when delta stays compact. For q=0 use one. The backward proximity estimate and orthogonality imply
```
dist(z,F(t))^2 >= ||w||^2 +
 sum_h t_h^2 (dist(x_h,F_h)-epsilon_h(t))_+^2,
epsilon_h(t)=C_h sum_(i>h) t_i/t_h, epsilon_k=0.
```
All epsilon_h(t) are bounded and tend to zero. Since t_h>=1 eventually, the scaled density is dominated by an integrable constant times
```
exp(-kappa' ( ||w|| + sum_h (dist(x_h,F_h)-C')_+ )).
```
Every F_h is compact; thus this is integrable over all affine coordinates. Dominated convergence proves the exact prefactor, including relative rather than only additive error, and L1 convergence of normalized densities. For uniformity in compact delta use the same majorant and uniform pointwise convergence of the finitely many exponentials at relative-interior coordinates. For price moments, absorb any fixed power of the sum of exponentials into its halved exponential as before; the same uniform domination applies, giving convergence of p and boundary slack prices. The final model has compact dual price face Lambda_k, and the previous global calibration theorem applies to that exposed face. This resolves any finite nested series of price selections without assuming independence of elementary channels within the final normal geometry.

**4. Controls: separated walls, shared-resource walls, and exact lexicographic replay.** For two independent pairs (x1,y1),(x2,y2) with P composed of monomial rows x1,x1 y1,x2,x2 y2, reference weights all one, Q for theta=(0,t,0,s) factors exactly as
```
[e^-t log(1+e^t)] [e^-s log(1+e^s)] ~ t s e^(-t-s),
```
when s→infty, s/t→0. Here d1=d2=1. A product of k such blocks similarly yields product of the k requested scales, not a single power of the largest one. Coefficients can be normalized by a common gauge for the original positive-cell model.

For shared y instead, rows x1,x1 y,x2,x2 y with weights (1,1,b_y) and theta=(0,t,0,s), put A0=e^t,B0=e^s. Integrating the x normal variables gives Q=int_0^1 u^(b_y-1)/[(1+A0 u)(1+B0 u)] du. At b_y=1 it is exactly
```
[ log(1+A0)-log(1+B0) ]/(A0-B0) ~ t e^-t,
```
with d1=1,d2=0, sigma1=1,sigma2=0. At b_y=2 it is exactly
```
[ log(1+B0)/B0-log(1+A0)/A0 ]/(A0-B0) ~ s e^(-t-s),
```
with d1=0,d2=1, sigma1=1,sigma2=1. For the latter the primary optimum is the point y=0, x1=1,x2=0. Its secondary optimum is the segment in the normal coordinates with y ranging 0..1 and x2=1-y, x1=-y, so the smaller scale contributes the entire face power. These formulas demonstrate why simply using the power of the leading scale or multiplying independent-channel estimates is not valid in the shared-resource case.

Independent exact rational vertex replay of the lexicographic state used the four row sets {(1,j): j in {0,1}, {0,1,3}, {0,2,4}, {0,1,2,4}}, b1=1..3,b2=1..4, boundary y>=0. The dual vertices have either one nonzero price with sum b1 and j-weight<=b2, or two nonzero prices with sum b1 and j-weight=b2. At each of the 48 models generate 40 deterministic two-/three-direction tuples (alternate lengths 2,3; seed 1234567, unsigned 32-bit LCG state←1664525 state+1013904223, each component state mod5 minus2). Compare sequential face-restricted exact maxima and maximizing vertex sets to a single combined objective with weights (10000,1) or (100000000,10000,1). All 1920 exact vertex checks matched, including 64 final non-singleton faces; identical maximal values and vertex sets were required. These finite controls test lexicographic state bookkeeping; the continuous relative limit is the proof above, with no finite numerical convergence assumed. The same positive selector-cell construction and sufficiently fine grid discrepancy from earlier sections transfers the phase law when the varying coefficients and exponents admit that construction (the grid error must be little-o of the corresponding normalizer, not merely absolutely small). We do not assert a uniform integer-grid law without this condition, nor any intrinsic literal-one effect.


## Exhaustive subsequential coefficient scales, covariance spectrum and entropy of nested face bands (25 December 2026)

**Overlap and literature audit at 37a236046ed323f2f7d8008ac6bcbc58ed83ff86.** Checked THEORY.md (c5593e29f08eedbc7f1011e94f1ddf7fd8ba5939), both topical indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), this canonical weighted proof (32379f79456f956f1df301500a11161250286c79), especially the discrete boundary covariance/rank and Shannon/Rényi phase laws, one-scale global coefficient price map and immediately preceding continuous lexicographic hierarchy, state/reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d) and fixed-defect ranks (a946f416a68d1cc9d331c22075cde6c7ff7278c6). Primary inputs [Hoffman error bound](https://nvlpubs.nist.gov/nistpubs/jres/049/4/V49.N04.A05.pdf) and [Sherali equivalent lexicographic weights](https://www.sciencedirect.com/science/article/abs/pii/0377221782902028) are as in the preceding proof. Earlier sections address discrete phase covariance and entropy or continuous coefficient-price curvature; this strict extension classifies arbitrary subsequences of coefficient escape modulo gauge, and obtains all covariance eigenvalue scales, spectral subspaces and fixed-order continuous information asymptotics from the *same* nested face-band law. The observable is the resource coordinate z under the declared continuous model, not the price Hessian or intrinsic integer complexity.

**1. Exhaustion by finite orthogonal flags.** In the preceding continuous model let W0={u in W:u_j=0 for all j in J}, and let G=A W0 be the translation gauge in coefficient space R^I. For u in W0, K+u=K, Q(theta+A u)=exp(-b·u)Q(theta), and the corresponding normalized z distributions differ by translation u. Thus their centered covariance, differential entropies and relative entropy to the moment-matched Gaussian are gauge invariant.

Choose the orthogonal representative theta in G^perp for every coefficient vector. For any sequence of these representatives, extract a subsequence with either bounded (convergent after further extraction) theta, or with an exact decomposition
```
theta_n = t_(1,n) v^1 + ... + t_(k,n) v^k + delta_n,
t_(k,n)->infinity, t_(h+1,n)/t_(h,n)->0,
delta_n -> delta_*,
```
where the fixed v^h form an orthonormal family in G^perp, k<=dim G^perp, and all scales are eventually positive. Proof: on a subsequence with norm tending to infinity, normalize the vector and choose a limiting unit direction v^1. Take t1=theta·v^1 and remove its projection. The remaining vector is exactly orthogonal to v^1 and has norm o(t1). If bounded, extract a convergent remainder and stop; otherwise take a subsequence with its norm tending to infinity, repeat within the preceding orthogonal complement, and continue. Finite dimension guarantees termination. At each step earlier directions and scale ratios persist on subsequences. Thus the immediately preceding hierarchy covers every divergent coefficient sequence along further subsequences, not just vectors supplied with an a priori list of rates. This is a subsequential classification; a direction or phase limit need not exist for the original oscillating sequence. A bounded representative uses the original normal model without any divergent face.

**2. Full moments and spectral scales.** Keep the preceding exact hierarchical decomposition z=sum_h t_h x_h+w with x_h in aff F_h and w in E_k. Let d_h=dim V_h, V_h=span(F_h-F_h), and B_h be the covariance of normalized uniform volume on F_h, interpreted on V_h (ignore point faces). Let B_0(delta) be the covariance of the final normal Gibbs law on E_k. Every nonzero-dimensional block is positive definite: a nonzero linear functional cannot be constant almost everywhere on a convex body with relative interior, or on the support of a strictly positive density with positive Lebesgue volume. The preceding theorem supplies Q_k(delta)>0 and finite. The final block is continuous and uniformly positive definite for a compact set of delta by the same exponential envelope.

Use orthogonal coordinates centered in each affine span; means may differ but do not affect covariance. The joint density of (x_1,...,x_k,w) converges in TV to independent uniforms and the normal Gibbs law by the preceding theorem, with a uniform majorant C exp(-c times sum of coordinate distances) and all these distances measured from fixed compact faces or the origin. Multiplying this envelope by any fixed polynomial or a sufficiently small exponential of the coordinate norm is integrable. Hence all polynomial moments converge uniformly in compact delta, and the moment-generating functions of the scaled coordinates converge on a common neighborhood of zero. In particular their full covariance C_t converges in matrix norm to
```
C_*(delta)=diag(B_1,...,B_k,B_0(delta)).
```
Let D_t be the scaling operator diag(t_1 Id_V1,...,t_k Id_Vk,Id_Ek) on the orthogonal decomposition. Physical covariance is exactly Sigma_t=D_t C_t D_t. Uniform positive definiteness of C_* gives epsilon_t->0 with
```
(1-epsilon_t) D_t C_* D_t <= Sigma_t <= (1+epsilon_t) D_t C_* D_t
```
in the positive-semidefinite order. Therefore every *ordered* eigenvalue lies between the respective factors times the corresponding block-scale eigenvalue. Since nonzero scales are separated, the physical eigenvalues have d_h entries asymptotic to t_h^2 times the positive eigenvalues of B_h (ordered within that block), followed by dim E_k entries asymptotic to the eigenvalues of B_0(delta). In particular
```
det Sigma_t ~ product_h [t_h^(2 d_h) det B_h] det B_0(delta),
Tr Sigma_t ~ t_h0^2 Tr B_h0 for the first h0 with d_h0>0,
```
with the normal trace limit if no d_h>0, and empty determinants one. This refinement is relative even for the smallest eigenvalues; using an unscaled operator-norm error estimate on Sigma_t would not suffice.

The spectral subspaces themselves converge to the geometric flag. For a cutoff after stage h having positive total dimension, any unit eigenvector from a smaller scale has Rayleigh value O(t_next^2), where t_next is the next positive-dimensional scale (or one for the normal block). Its squared projection onto the sum of earlier V_i is O((t_next/t_h)^2) when V_h is the last included nonzero block, by the lower Loewner estimate and uniform eigenvalue bound. For the full lower eigenspace use an orthonormal eigenbasis and fixed dimension. Thus the lower subspace tends to the orthogonal complement of the earlier tangent sum, by dimension equality; subtract consecutive cumulative projectors to obtain convergence of each scale cluster to its corresponding V_h (and the normal cluster to E_k). Within-block eigenspaces can of course have degeneracies. No rate of the vanishing scaled covariance cross blocks is needed. This addresses arbitrary ratios t_(h+1)/t_h->0, including slowly separated scales.

**3. Entropy and non-Gaussian shape.** Densities are taken with respect to Euclidean Lebesgue measure on the corresponding affine spaces, with point entropy zero. Write h_alpha for differential Rényi entropy of order alpha>0 (Shannon at alpha=1). For each fixed alpha>0 the same exponential envelope dominates the alpha power of the rescaled normalized density. For alpha=1 use continuity of x log x at zero and the bound |x log x|<=C_eta x^(1-eta) on a bounded density range for any 0<eta<1. Thus the exact theorem's relative prefactor and density convergence give, uniformly in compact delta,
```
h_alpha(z) = sum_h d_h log t_h +
             sum_h log Vol_(d_h)(F_h) + h_alpha(w_delta) + o(1).
```
The coordinate change contributes log det D_t for every order; the limiting density is the exact product, so Rényi (including Shannon) entropies add. This does not assert convergence for alpha tending to zero or infinity, which would need additional uniform estimates. It is a continuous resource law; an arithmetic-grid version needs the local discretization/relative normalizer bounds of preceding sections.

Let Gamma_t be the Gaussian on W with mean and covariance of z. The exact identity D_KL(law(z)||Gamma_t)=h(Gamma_t)-h(z) holds (finite moments and entropy), since Gaussian log density is quadratic. Combine the determinant law with the Shannon law to obtain the scale-invariant limit
```
sum_h [ (1/2) log((2 pi e)^d_h det B_h) - log Vol(F_h) ]
+ (1/2) log((2 pi e)^dim(E_k) det B_0(delta)) - h(w_delta).
```
Every bracket is the nonnegative relative entropy of a limiting block to its moment-matched Gaussian, and a positive-dimensional face bracket is strictly positive because a bounded uniform body is not Gaussian. Thus diverging resources can have exact Gaussian covariance ellipsoid scales yet a persistent non-Gaussian discrepancy in distribution. The separate covariance and information limits cannot be replaced by a claim of concentration to a normal distribution. Gauge translations leave every expression invariant, so part1 applies to arbitrary coefficient escapes after gauge.

**4. Direct block controls.** For the preceding independent pair model x in R,y>=0, monomial rows x and x+y in logarithmic coordinates (physical selector x and xy), theta=(0,t), weights one, the y marginal is
```
f_t(y)=1/[(1+exp(y-t)) log(1+exp(t))],   y>=0,
x=log(1+exp(t-y))-log H,  H independent Exp(1).
```
This follows by substituting H=e^-x (1+exp(t-y)) in the x integral. In the limit y/t is uniform on [0,1]; x+y-t tends to -log H, independently. The uniform segment has length sqrt(2), tangent variance 1/6 and final orthogonal normal variance pi^2/12 since Var(log H)=pi^2/6. Its normal entropy is gamma+1-log sqrt(2) (gamma Euler's constant), obtained directly from the Gumbel density and the factor sqrt(2) in the normal coordinate. Hence h(x,y)=log t+gamma+1+o(1). With independent pairs at scales t and s, s/t->0, the four covariance eigenvalues are asymptotic to t^2/6, s^2/6, pi^2/12, pi^2/12, det ~pi^4 t^2 s^2/5184, and h=log t+log s+2(gamma+1)+o(1). The shared-resource, b_y=2 example of the preceding section instead has one primary point face and a secondary segment of length sqrt(3); its only divergent variance is asymptotic to s^2/4, not t^2. This is an exact geometrical distinction.

For a numerical sanity check only (not exact finite certification), integrate the displayed one-dimensional marginal by Simpson quadrature on [0,t+50] with step at most .01; use the conditional mean log(1+exp(t-y))+gamma and conditional variance pi^2/6. The integrated probability differs from one by less than 6e-14 at the five tested scales. The large eigenvalue divided by t^2/6, small eigenvalue divided by pi^2/12, and Shannon residual h-log t-gamma-1 are:
```
 t       large ratio    small ratio    entropy residual
 10      1.140033       1.129691       0.164493
 20      1.036059       1.068964       0.082247
 40      1.009137       1.035510       0.041123
 80      1.002299       1.018012       0.020562
160      1.000577       1.009070       0.010281
```
The ratio limits, entropy constants, subspace convergence and exhaustion all follow analytically above; the finite quadrature merely tests the separate scales and finite corrections in the explicit model. No unqualified arithmetic-integer or fixed-target inference is claimed.


## Projected multiscale resource observables and exact mutual-information flag law (25 December 2026)

**Overlap and primary-literature audit at a211f9b25936c9e638b6a53375489590b8d515e9.** Checked THEORY.md (00f5a6374e1dedec40374dbbd65d57d677bb420c), both topical indexes (b70933db8e5da7efa6a17394567de4e3cfd70a4a,4402ce55a2b2423c89ae5041231e53142ad81d1c), this canonical weighted proof (a2ad5b941e545ecc6889116b548126618fe7d6d9), especially discrete projected local-volume/spline and entropy laws, valuation-wall covariance ranks, and the two immediately preceding continuous coefficient-scale and unprojected covariance/entropy results; exact state/reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d) and fixed-defect ranks (a946f416a68d1cc9d331c22075cde6c7ff7278c6). Primary context [Xu, multivariate splines and polytopes](https://arxiv.org/abs/0806.1127) and [Wu–Verdú, Rényi information dimension](https://www.stat.yale.edu/~yw562/reprints/renyidim.pdf). The established discrete projection theory concerns lattice atoms and affine-cell faces; the preceding continuous theory concerns *full resource coordinates*. This is a strict extension to arbitrary fixed linear observations of the nested continuous phase bands, with relative spectra, projected entropy constants and a multi-rate mutual-information law determined by a rank flag. No novelty claim for coarea/spline volume or basic mutual information identities. This is the supplied continuous resource model, not an intrinsic integer-complexity theorem.

**1. Observable flag and independent limiting block laws.** Under the preceding lexicographic phase-band theorem let
```
z_t = sum_h t_h x_h + w,
W=V_1 direct-orthogonal-sum ... V_k direct-orthogonal-sum E_k,
t_(h+1)/t_h->0, t_k->infinity, t_(k+1)=1.
```
The scaled coordinates x_h in aff F_h and w in E_k have a joint density converging in TV and with a uniform exponential majorant to independent X_h uniform on F_h and W_delta in the final normal Gibbs law. Fix arbitrary deterministic x_h^0 in F_h and use centered affine coordinates xi_h=x_h-x_h^0 in V_h, xi_(k+1)=w; no expectation-centering is assumed. Let M:W->R_M be any fixed linear map with target its full image and Euclidean metric inherited from a declared observation space. Define S_h=V_1+...+V_h for h<=k, S_0=0, S_(k+1)=W, and the nested spaces
```
U_h=M S_h,    U_0=0,    U_(k+1)=R_M,
W_h^M=U_h intersect U_(h-1)^perp,
d_h^M=dim U_h-dim U_(h-1),  P_h^M orthogonal projection onto W_h^M.
```
These W_h^M form an orthogonal decomposition of R_M; skip zero-dimensional blocks. Form the scaled observed coordinates
```
Y_h,t = P_h^M M (z_t-sum_i t_i x_i^0)/t_h
      = sum_(i>=h) (t_i/t_h) P_h^M M xi_i.
```
Earlier scales i<h are annihilated exactly by the projected observable, even if M is highly noninjective. Thus the triangular linear map T_t from the fixed-dimensional product of xi spaces to direct sum W_h^M converges in operator norm to the block map
```
T_* xi = (P_1^M M xi_1,...,P_(k+1)^M M xi_(k+1)).
```
Each diagonal block is surjective onto W_h^M by the definition of U_h (including M E_k in the final block); hence the limit map is surjective. The limiting observed variables are independent,
```
Y_h = P_h^M M (X_h-x_h^0), h<=k,
Y_(k+1)=P_(k+1)^M M W_delta.
```
A face direction invisible to a projector is not counted. In particular later motions in an already occupied output direction do not create another large-scale eigenvalue or another logarithmic entropy term.

**2. TV, relative spectra and entropy under a varying projection.** Weak convergence alone would not justify entropy or smallest-eigenvalue asymptotics. Here it is possible to push the full density theorem through T_t. Let H be the orthogonal complement of ker T_* in the input xi space. Since T_*|H is an isomorphism onto the output, define an input automorphism A_t by
```
A_t(h+v)=(T_*|H)^(-1) T_t(h+v)+v, h in H,v in ker T_*.
```
It converges to the identity and satisfies T_* A_t=T_t; hence it is invertible eventually, with uniformly bounded inverse and determinant. The pushforward densities by A_t of the original scaled densities converge in L1 to the limiting input density. Indeed L1 contraction/isometry under a fixed coordinate change handles the existing L1 error, and near-identity transformations act continuously on L1 functions (approximate by compactly supported continuous functions). Uniformity for delta in a compact set follows from a finite net in the continuous L1 family of limiting Gibbs densities and the existing uniform convergence. The transformed densities have a common C exp(-c||xi||) majorant, by uniformly bounded singular values and the prior envelope.

Now push forward by the fixed surjective T_*. TV cannot increase, and the density of the fixed pushforward is given by integration along ker T_* divided by the constant normal Jacobian sqrt(det(T_* T_*^T)). Decompose the fiber using the minimal-norm right inverse: the product norm bound gives a uniform C' exp(-c'||y||) envelope for the output densities after integrating the exponential tail on the kernel. This proves joint TV, convergence of all polynomial moments (and mgfs near zero), Shannon and every fixed positive finite Rényi differential entropy of the *scaled* observable vector. The same x log x and power domination argument as in the preceding unprojected proof applies. There is no assumption of bounded support for the final Gibbs variable.

Let B_h^M be covariance of Y_h on W_h^M. Each positive-dimensional B_h^M is positive definite since the diagonal map is surjective from a full-relative-dimensional positive-density support. Its normal block remains uniformly SPD on compact delta. The independent block law implies block-diagonal covariance convergence. Apply the relative Loewner comparison of the preceding theorem with the new output dilation diag(t_h Id_Wh^M). The eigenvalues of Cov(Mz_t), intrinsically on R_M, are asymptotic at each nonempty stage to t_h^2 times the positive eigenvalues of B_h^M. The spectral flag converges to U_h, or equivalently the separated clusters to W_h^M. In particular
```
det_R_M Cov(M z_t) ~ product_h t_h^(2d_h^M) det_Wh^M(B_h^M).
```
All assertions about the final block use t_(k+1)=1; empty-dimensional blocks have determinant one and point entropy zero.

If h_alpha denotes differential Rényi entropy on the indicated relative affine span (Shannon at order one), then for every fixed 0<alpha<infinity,
```
h_alpha(M z_t) =
 sum_(h<=k) d_h^M log t_h + sum_(h<=k+1) h_alpha(Y_h) + o(1).
```
The image of a uniform face is **not in general uniform**: its density at y is the relative (d_h-d_h^M)-volume of the fiber in F_h under P_h^M M, divided by Vol(F_h) times the normal Jacobian of the restriction to V_h. This is the usual polytope slice-volume/spline profile; it is the exact coefficient in the entropy law. The final projected Gibbs block uses the analogous positive integral over its fiber. Replacing these densities by uniform distributions on the projected faces is wrong in general. The theorem proves both the leading rank scales and the entropy constants of linear observations; it does not assert discrete arithmetic projection convergence without the earlier relative local-limit and lattice hypotheses.

**3. Shared-information flag.** Let M,N be two linear observations (targets each their full range), and J=(M,N): W->R_M direct sum R_N. If rank J<rank M+rank N, their joint law is supported on a proper linear subspace of this product range whereas both marginals are absolutely continuous on their respective ranges. Hence I(Mz_t;Nz_t)=+infinity for every t in this continuous deterministic-observation case. Distinguish it from the finite mutual information of discrete modular observations.

Otherwise the joint observable has full output dimension. For each stage set
```
c_h = rank(M|S_h)+rank(N|S_h)-rank(J|S_h).
```
Equivalently c_h is the codimension of the joined image J(S_h) in its product-of-marginal-images space. In particular c_h>=0, c_0=c_(k+1)=0. These integers measure common information not by a count of shared individual coordinates but by overlap of the ranks *restricted to the entire earlier tangent flag*. By the entropy identity for full-rank joint densities and the preceding projected laws,
```
I(Mz_t;Nz_t) =
 sum_(h=1..k) c_h log(t_h/t_(h+1)) + C_delta + o(1),
C_delta = sum_(h=1..k+1) [ h(Y_h^M)+h(Y_h^N)-h(Y_h^J) ].
```
Indeed d_h^M+d_h^N-d_h^J=c_h-c_(h-1), and summation by parts gives the nonnegative scale-gap expression. Thus no cancellation of divergent positive terms between scales is needed. In particular:
- If any c_h>0, mutual information diverges at the sum of precisely these shared scale gaps, with the displayed finite correction.
- If all c_h=0, the information has a finite limit C_delta, uniformly when delta varies in a compact set in the previously stated sense. It may be strictly positive because independent *scale blocks* do not imply independent distinct projections within a nonspherical uniform face or the final normal Gibbs.
- If the coefficients oscillate rather than follow a fixed flag, the preceding subsequence extraction classifies all subsequential observations and information laws modulo gauge; no unique original-sequence limit need exist.

For several observations with full joint output rank, the identical entropy telescoping gives total correlation (sum of marginal entropies minus joint entropy) with c_h=sum_a rank(M_a|S_h)-rank((M_a)_a|S_h)>=0. For a joint rank deficiency the continuous relative entropy to the product of marginals is infinite. This is a reusable quantitative resource-observation invariant derived from the exact face law, not a generic assertion that independent tree branches stay independent after imposing shared resource conditions.

**4. Analytic controls and exact rank replay.** In the preceding pair model with one diverging coefficient t, the limiting tangent segment in (x,y) is from (1,0) to (0,1) after dividing by t; the eigenvalue law and full entropy were computed in the preceding section. Observe x and y separately. Both tangent ranks are one while their joined tangent rank is one, and their joined full rank is two. Thus c_1=1. Since both individual normalized limits are uniform on [0,1] and h(x,y)=log t+gamma+1+o(1), the exact information law is I(x;y)=log t-gamma-1+o(1), not a constant correlation approximation.

For two independent such pairs at separated t>>s>>1, observe M=x1+x2 and N=y1+x2. On the first tangent their ranks are one and one, joined rank one; on the two tangents combined their joined rank becomes two. Hence c_1=1,c_2=0. Each marginal entropy is log t+o(1), whereas the joint projected blocks are uniform segments of lengths sqrt(2) at scales t and s; the full image entropy is log t+log s+log2+o(1). Therefore I(M;N)=log(t/s)-log2+o(1). The slower scale masks the shared leading motion by its own independent dimension, so the divergence is a *ratio* rather than log t by itself.

A finite nonzero example with no shared flag rank: use one unconstrained log-coordinate x, two nonnegative log-coordinates y,z, monomial rows x and x+y+z, unit resource b, theta=(0,t). The hard optimal face is the triangle x,y,z>=0 and x+y+z=1. Observing y and z gives marginal ranks one and one, joined rank two on the face (full output rank two), so c_1=0. Their limiting joint normalized density is uniform with density2 on the planar triangle, marginal density 2(1-y) on [0,1]. Direct integration gives marginal entropy 1/2-log2 each and joint entropy -log2, hence I(y;z)->1-log2. This also verifies why uniform measure on an observed interval cannot replace the actual projected volume spline.

For independent exact rank bookkeeping, use deterministic integer observation matrices on dimensions3..7, random nested coordinate flags of up to n-1 stages and nonzero integer entries from [-2,2]. Retain matrices whose joined rank equals the sum of their marginal ranks; use exact integer Gaussian elimination on each column prefix. Of 1,200 generated matrix pairs, 1,185 were retained. All 2,689 nonnegative overlap-rank comparisons and the exact telescoping of scale exponents 2(k-h+1) matched; 692 pairs exhibited positive shared scale divergence according to the rank expression. These finite controls test the rank flag, while the continuous envelope and fiber integration prove the information laws for arbitrary admissible matrices and scales. No extrapolation to intrinsic literal-one complexity or numerical exponent checking follows without a separate arithmetic model.


## Uniform relative log-lattice transfer and arithmetic index in multiscale information (25 December 2026)

**Overlap and literature audit at 5351228efb859dee8384a31bfbee1262976a5fbc.** Checked THEORY.md (a302a11a059b501f3097e1afb975886d1c342b2f), both topical indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), this canonical weighted proof (4bd3868d9919291d2f68f9cba6019be3d39df779), especially its earlier Riemann-sum/jitter results for positive selector-cell weights, discrete affine-cell projection/entropy laws, and immediately preceding global gauge, hierarchical face bands and projected scale-rank information results; canonical state/reconstruction (959509a97cec8a9963960f4d73d6c201d4874a4a,655bf4ce0c512a835a984ef9d64d4792ea0050bd), critical precision (e87f9c8d7b83156fd0c6e5e7a175d75a81e5030b), profinite XXI (f4c4eb87676bea0e8bfa34704716542ef306c33d), support/tropical polytopes (f6dbc94979b9bcfb9648a1db7c0540e6a66e31b8). Prior grid comparisons require an absolute grid error to be small relative to a shrinking normalizer. The strict synthesis here uses the exact common coefficient gauge to prove a **uniform relative** log-grid comparison for arbitrary moving coefficients and any fixed lattice basis; this transfers the nested face and projected entropy laws with no rate restriction between mesh and coefficient scales. A lattice-image index changes discrete mutual information even when the continuous observation map is full rank. Primary context [Zamir–Feder, lattice quantization noise](https://www.eng.tau.ac.il/~zamir/papers/lqn.pdf), [Wu–Verdú, information dimension](https://www.stat.yale.edu/~yw562/reprints/renyidim.pdf), [Kreitmeier–Linder, Rényi quantization entropy](https://arxiv.org/abs/1108.1730). Uniform cell jitter and differential/discrete entropy identities are classical. The coefficient-gauge bound, joint-scale transfer and rank-plus-index law for this resource model are the new deductions. This is an explicitly declared **log-coordinate lattice** resource model, not a general assertion about linear integer grids in the original selector variables or intrinsic integer complexity.

**1. Geometry and uniform relative quadrature.** Keep the preceding W=W0 orthogonal plus span{e_j:j in J}, K={z in W:z_j>=0 for j in J}, rows A_l, weight b, and a common gauge f0 in W0 with A f0=1 and b·f0=lambda>0. Write
```
g_theta(z)=exp(-b·z-sum_l exp(theta_l-a_l·z)),   Q(theta)=int_K g_theta.
```
Here g is defined on all of W before restriction. The exact gauge Q(theta+c1)=e^(-lambda c)Q(theta) holds for every real c. Let Lambda0 be any fixed full-rank lattice of W, with a fixed half-open fundamental parallelepiped P0 based at zero. Sample the mesh eta Lambda0 intersect K, eta>0, giving volume-weighted normalizer
```
Q_eta(theta)=eta^r covol(Lambda0) sum_(x in eta Lambda0 intersect K) g_theta(x), r=dim W.
```
This samples the hard coordinate boundaries by lattice anchors; P0 need not align with K. Put c0=max_(p in closure P0)||p||, w_eta=c0 eta sum_(j in J)e_j, beta=max_(p in eta P0)|b·p| and alpha=max_(l,p in eta P0)|a_l·p|. The union U_eta of cells x+eta P0 anchored at permitted x satisfies, up to cell boundaries,
```
K+w_eta subset U_eta subset K-w_eta.
```
Indeed the anchor of any point in the inner translated orthant has all required coordinates nonnegative, and any permitted anchor's cell cannot step more than c0 eta outside any coordinate boundary. The assertion also covers J empty (w_eta=0). Let g_eta equal g_theta(x) on each such cell and zero elsewhere. Pointwise on W, both g_eta and 1_K g_theta lie between
```
g_minus=e^(-beta) 1_(K+w_eta) g_(theta+alpha1),
g_plus =e^( beta) 1_(K-w_eta) g_(theta-alpha1).
```
This follows directly by bounding row and linear-exponent differences within each cell and using monotonicity in each log coefficient. Translate the integration domain of each bound back to K. For any w, the translated integral of g_theta is exp(-b·w) Q(theta-Aw); use monotonicity plus the common gauge to sandwich the shifted coefficient vector between shifts of size ||Aw||_infty. Consequently, with
```
epsilon_eta = beta+|b·w_eta|+lambda(alpha+||A w_eta||_infty) = O(eta),
```
we have **uniformly for every theta**, without restricting its norm or the magnitude of Q(theta),
```
e^(-epsilon_eta) <= Q_eta(theta)/Q(theta) <= e^(epsilon_eta).
```
In particular Q_eta is finite and positive. Moreover int |g_eta-1_K g_theta| <= Q(theta) (e^epsilon_eta-e^(-epsilon_eta)). Normalizing both densities, total variation is at most min(1,2 sinh epsilon_eta) by the triangle inequality (rescale by Q first and account for normalization). This is a relative rather than additive quadrature bound. The common shift gauge is what removes dependence on exponentially small normalizers. Translations of the lattice, fixed choices of fundamental parallelepiped, and arbitrarily large coefficient escapes do not require a faster rate of mesh decrease, as long as the cell diameter times the fixed row/linear norms tends to zero. We do not claim this for arbitrary non-gauge models.

Equivalently define the discrete Gibbs law on permitted anchors Z_eta with probability proportional to g_theta(x). Add independent uniform jitter on eta P0; its density is exactly g_eta/Q_eta. In particular it approximates the continuous Gibbs law in TV uniformly in theta. If a geometric grid is used for logarithmic resource variables, eta is the log mesh, not the original uniform-integer cell spacing. A truncated or nonuniform grid needs coverage of the relevant probability region and the same cell-variation bound or an independent relative tail estimate.

**2. Joint hierarchy and moment transfer without a mesh/scale coupling.** Let theta=sum_h t_h v^h+delta follow the nested face theorem, delta in a compact set, t_h→infinity, consecutive ratios tend to zero; independently let eta→0 at any rate. In the affine orthogonal coordinates of the face theorem, physical jitter of size O(eta) changes every scaled block by O(eta) since all t_h>=1 eventually. To justify moments and entropies as well as TV, use the pointwise upper sandwich: translate z+w_eta into K and replace the log correction by delta-alpha1+A w_eta (the sign follows by writing z=(z+w_eta)-w_eta). This is still in one fixed compact correction set. The prior relative face-band normalizer and uniform exponential-coordinate majorant therefore also bound the scaled jittered densities (translations O(eta) in each scaled block preserve this envelope). The prior proof of moment and fixed-order entropy convergence applies without modification, using the uniform L1 estimate and the exponential majorant. The discrete Gibbs coordinates themselves have the same scaled polynomial moment limits and covariance asymptotics, since the independent physical jitter divided by each block scale tends to zero, with bounded moments. This conclusion is uniform in compact corrections. It also handles arbitrary coefficient subsequences after removing the continuous translation gauge; a physical translation of the scaling coordinates need not be a lattice translation. We are not replacing the continuous limiting distribution by a discrete one in TV without jitter, which would be false.

**3. Exact rational observation lattice and projected entropy.** Let M:W->R_M be a fixed linear map onto its image, such that Gamma_M=M Lambda0 is a lattice of rank s_M=dim R_M in that image (equivalently its kernel is rational with respect to Lambda0). A rational matrix in fixed lattice/output bases suffices. The homomorphism Lambda0->Gamma_M is surjective by definition, with free abelian kernel and free abelian quotient. Choose a basis of the image lattice, lift each basis element to Lambda0, and adjoin a basis of kernel lattice. This is a lattice basis: subtracting the integer combination of image-basis lifts from any lattice point leaves a kernel point, and independence follows by projecting. Choose P0 from this adapted basis. Its uniform jitter projects **uniformly** onto the image-lattice parallelepiped, independently of Z_eta; coordinates along the kernel integrate out exactly. The projected discrete atoms eta Gamma_M have disjoint translates of that image cell, each of volume eta^s_M covol(Gamma_M) using the intrinsic Euclidean metric of R_M. The entropy identity for every fixed positive finite order (Shannon at order one) is therefore exact:
```
h_alpha(M(Z_eta+jitter)) =
 H_alpha(M Z_eta) + s_M log eta + log covol(Gamma_M).
```
For rank zero use entropy zero and covolume one. This avoids assuming that a projection of an arbitrary **unadapted** cell would be uniform in an image fundamental domain. The discrete Gibbs distribution is independent of the choice of cell basis, so this construction can be used separately for each observation. The earlier projected hierarchy theorem applies to the adapted jittered densities by the same fixed-map/near-identity coarea argument; their scaled densities inherit L1 and the exponential envelope. Denote the earlier observable flag increments by d_h^M and limiting block laws by Y_h^M, including the final normal block. Hence
```
H_alpha(M Z_eta)= s_M log(1/eta)
 + sum_(h<=k) d_h^M log t_h
 + sum_(h<=k+1) h_alpha(Y_h^M)
 - log covol(Gamma_M) + o(1).
```
All covariance eigenvalue scales and spectral cluster subspaces from the previous projected theorem hold for M Z_eta as well: independent adapted jitter changes physical covariance by a matrix of norm O(eta²), hence changes the scaled blocks by o(1). This includes relative convergence of the small covariance eigenvalues. The entropy result is not asserted for an irrational dense image lattice. For example, M(x,y)=x+sqrt(2)y is injective on Z² although its continuous rank is one. Then H(M Z_eta)=H(Z_eta), and the fine-grid coefficient is two, not the continuous rank one. Rational-image status is a genuine condition.

**4. Shared information including the arithmetic index and deficient rank.** Let M,N be rational-lattice observations with the joint map J0=(M,N); its image lattice is a sublattice of the product lattice in its joint image. Write s_M,s_N,s_J for output dimensions and c_h=rank(M|S_h)+rank(N|S_h)-rank(J0|S_h) for the shared flag, with c_0=0, S_(k+1)=W. Pairwise ranks give c_h>=0; c_(k+1)=s_M+s_N-s_J may now be positive. Put t_(k+1)=1. Combining all three discrete entropy formulas yields
```
I(M Z_eta;N Z_eta) =
 (s_M+s_N-s_J) log(1/eta)
 + sum_(h=1..k) c_h log(t_h/t_(h+1))
 + sum_(h=1..k+1)[h(Y_h^M)+h(Y_h^N)-h(Y_h^J)]
 + log [covol(Gamma_J)/(covol(Gamma_M)covol(Gamma_N))]
 + o(1).
```
The telescoping of the scale terms holds even when c_(k+1)>0 because the final scale is one. Use intrinsic Euclidean measures on all images including the deficient joint image; metric effects cancel between entropy and the matching covolume. With full joint rank, the covolume ratio is the positive integer lattice index [Gamma_M direct sum Gamma_N : Gamma_J]; in particular a genuine arithmetic correction log(index) survives as eta→0. When continuous observations are rank deficient their mutual information is infinite, but the discrete one is finite at each eta and the formula resolves the divergence by exactly one fine-mesh logarithm per lost joint dimension plus the shared scale gaps. For several observations the identical entropy identity gives total correlation, coefficient sum ranks minus joined rank, and product of marginal covolumes. Neither continuous rank alone nor ordinary correlation records this lattice-index contribution.

As a concrete control, in the earlier pair Gibbs model with x in R,y>=0, theta=(0,t), lattice Z² and M=x,N=x+2y, both observations have rank one on the primary tangent from (1,0) to(0,1), combined tangent rank one, full joint rank two. The two normalized marginals tend to uniform intervals of length1; the full joint linear transform has determinant2 and continuous joint entropy log t+gamma+1+log2+o(1). Its image lattice has index2 (integer residues satisfying N-M even in mesh units). Thus the continuous information is log t-gamma-1-log2+o(1), but the **discrete** information is log t-gamma-1+o(1), with the exact log2 gap. For the deficient pair M=x,N=2x the discrete mutual information is H(x), and the formula gives log(1/eta)+log t+o(1): the joint intrinsic line covolume sqrt(5), marginal covolumes1,2 and continuous projected-volume constants cancel. These examples isolate the fine-grid and arithmetic terms.

**5. Controls and scope.** In the explicit pair model Q(t)=e^(-t) log(1+e^t), numerically sum its mesh Gibbs weights over x in [-24,t+40] and y in [0,t+40], evaluating e^t times weights for stability. The relative normalizer, full discrete entropy corrected by 2log eta-log t-gamma-1, and information for (x,x+2y) corrected by -log t+gamma+1, respectively, are:
```
t     eta     Q_eta/Q         entropy residual    index-info residual
10    .5      1.024999        .185173             .448119
10    .125    1.006250        .169702             .439140
40    .5      1.006250        .047098             .114079
40    .125    1.001562        .042620             .110317
160   .5      1.001563        .011826             .028650
160   .125    1.000391        .010667             .027611
```
These are finite numerical sanity checks, not exact tail-certified quadrature. Analytic sandwich and entropy proof provide the asserted uniform limits. Separately for random single-row integer observations on Z^d, d=2..7, 200 per dimension, entries in [-5,5], compute the marginal positive gcds and gcd of all two-row minors for the full rank joint image. All1,188 full-rank pairs give an integer index >=1;247 have nontrivial index, maximum34. This exact determinant/Smith arithmetic checks the lattice-index bookkeeping, not the limiting entropy by empirical convergence. No specific arithmetic-tree leaf menu or numerical exponent was evaluated. Integrating this log-grid result with a particular literal-one or integer-cell model would require establishing the corresponding positive logarithmic resource law and appropriate mesh coverage separately.



## Next research target

Make the finite template catalogue minimal under prime-aware equivalence and compute its size as a function of D0. Then use joint congruence and growth constraints to invert templates without enumerating all exponent vectors. In the ordinary case this should be compared to existing low-defect polynomial theory; the present result is a weighted structural bound on all near-efficient formulas, not a claim to supersede that literature.

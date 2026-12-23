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

## Next research target

Make the finite template catalogue minimal under prime-aware equivalence and compute its size as a function of D0. Then use joint congruence and growth constraints to invert templates without enumerating all exponent vectors. In the ordinary case this should be compared to existing low-defect polynomial theory; the present result is a weighted structural bound on all near-efficient formulas, not a claim to supersede that literature.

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

## Next research target

Make the finite template catalogue minimal under prime-aware equivalence and compute its size as a function of D0. Then use joint congruence and growth constraints to invert templates without enumerating all exponent vectors. In the ordinary case this should be compared to existing low-defect polynomial theory; the present result is a weighted structural bound on all near-efficient formulas, not a claim to supersede that literature.

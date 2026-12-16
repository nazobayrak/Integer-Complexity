# Chapter XXX — Link excess, bounded cores, and binary-ray stabilization
Integer Complexity — Research and Algorithms

## 0. Scope and audit
This continues `homological-complexity-binary-rigidity-XXIX.md`, the 13:40 CT `A joint defect budget for ternary links and nontrivial additions`, and the 13:50 CT asymptotic/ternary-digit synthesis (especially §8). It also compares the older `joint-prime-robustness-and-finite-core-audit-2026-12-12.md`. The new parameter below differs from robust prime slack and raw defect. The existing joint link budget is correct with its stated optimal-tree hypotheses. In particular, a zero-defect ternary tree must be a product of three-blocks. We distinguish literal 1 (defect 1), an omitted multiplicative unit (cost zero), and an actual zero-defect ternary block. Normalizing 4 changes both the link invariant and the count of additions ≥4, so all normalization-dependent results below explicitly say so. No large exponent certificate was replayed and no new certified exponent is asserted.

## 1. Definitions and sharp local gap
Let C(n) be integer complexity, T an optimal positive formula, L=C(n), and delta=L−3 log_3(n). Set epsilon=2−3 log_3(2), kappa=3/log_2(3), and

c=1−3 log_3(5/4)=0.390657959274963...; epsilon=0.107210739285628....

Let tau be the minimum size of a face of the cograph independence complex whose link has a power of three many facets, including one. A literal one has tau=0. Product nodes add tau; at a nonternary sum tau is the minimum of the children's minimum *nonempty* witness sizes. That minimum is max(1,tau(child)) for optimal trees: if tau=0, the child is a literal one or a ternary power, and an optimal ternary-power tree is a product of three-leaf blocks, so a one-vertex face suffices. A sum of output a power of three has tau=0; the only optimal additive-root ternary power is 3. The latter follows by the standard maximum-growth equality classification: at a product the nonnegative defects add, at an addition with both children >=2 the extra charge 3 log_3(ab/(a+b)) is nonnegative, with equality only at (2,2), whose child defects are positive; at 1+b the extra charge over the b-child is positive for b>=3. Hence the only zero-defect sum is 1+2.

Write B for the number of addition gates of output >=4, and q for the number of addition gates of output >=5, counted everywhere in the tree. Define E=delta−epsilon(tau+B). The next theorem proves the [earlier joint budget](../integer-complexity/arithmetic-structure-and-proofs-joint-link-and-addition-defect-budget.md) as a corollary, without using that inequality.

**Theorem 1 (unmodified optimal trees).** E >= (c−epsilon) q. The constant c−epsilon=0.283447219989335... is best possible. Zero excess for n>1 occurs exactly for optimal trees that are products of blocks of values 2, 3, or 4 (a 4 block can have any optimal shape).

Normalize every 4-subtree as (1+1)(1+1), replacing it with an equally costly expression; compress 2 and 3 subtrees as atoms. The normalized tree is still optimal. Now B=q. Write E_N=delta−epsilon(tau+q), where tau is recomputed after normalization.

**Theorem 2 (normalized sharp gap).** E_N >= c q, with equality at n=5 represented by 1+4 (normalized 4) or 2+3. Equivalently delta >= epsilon tau+(epsilon+c)q. This gives the stronger all-gate bound q<=delta/(epsilon+c), versus the earlier retained-gate bound delta/c. The coefficient c is sharp for the joint excess, not a claim that the resulting ratio bound on q/delta is sharp.

Proof of both. Product nodes add E (respectively E_N). A value-2 or value-3 atom has zero excess; any optimal 4 has tau+B=2, hence zero excess as well. A leaf has E=1, but handle literal-one children directly rather than demanding excess additivity at a sum. At a sum a+b>=5 with a,b>=2, the increment over child excesses is

  3 log_3(ab/(a+b)) + epsilon(tau_a+tau_b−tau_parent−1).

If both children have nonzero tau, the bracket is nonnegative, and the charge is at least 3 log_3(6/5)>c. If exactly one has zero tau, the parent has tau=1 and the bracket is at least −1, so the increment is at least 3 log_3(6/5)−epsilon=c. If both have zero tau, a,b>=3, the increment is at least 3 log_3(3/2)−2epsilon>=c. At a sum 1+b with b>=4, the increment over the b-child excess is 1−3 log_3(1+1/b)+epsilon(tau_b−2), since tau_parent=1. If b=4, tau_b>=1, giving c−epsilon; for normalized 4, tau_b=2 and the increment is c. If b>=5 and tau_b>=1, the increment is >=1−3 log_3(6/5)−epsilon>=c (equivalently (25/12)^3>=9). If tau_b=0 then b>=9, and the increment is >=1−3 log_3(10/9)−2epsilon>=c. These are all cases; induction proves both theorems. Sharpness before normalization: 1+(1+3) is optimal for 5, with tau=1,B=2,q=1. After normalization: 1+(2×2) or 2+3 yields tau=1,B=q=1. Since c−epsilon>0, E=0 implies q=0; after flattening outer products, all nonunit factors then have values <=4. The converse follows by additivity. The literal-one exception is necessary.

## 2. Bounded buried binary mass
In the normalized tree let u count *all* canonical binary atoms, including those in branches that the retained-tree process would discard. Let u_c count the binary atoms in the noncanonical factors after flattening outer products, i.e. those below an addition of output >=5. Exposed binary atoms are excluded from u_c.

**Theorem 3.** For an optimal normalized tree with n>1,

  E_N >= max(c q, (epsilon/2)u_c+(c−2epsilon)q).

In particular q<=E_N/c and u_c<=2 E_N/epsilon, irrespective of the number of exposed twos and threes.

**Exact normalized ledger.** For each noncanonical sum A+B=m define d_g=3 log_3(AB/m) when A,B>=2, and d_g=1−3 log_3(m/(m−1)) when one operand is 1. For a normalized optimal nonleaf tree,

  delta = epsilon u + sum_g d_g.

Indeed defects add at products; at sums the displayed increments are exact (absorb a literal-one child's cost in d_g). The terminal atoms 2 and 3 contribute epsilon and zero. No other literal leaf survives except as a unit summand, since optimal products have no unit factors. Each d_g>=c, so delta>=epsilon u+cq. For a literal-one tree use delta=1 separately. The link ledger in Theorem 2 is a different projection: tracking delta−epsilon tau instead of delta charges the same gate increment minus the change in tau (with the unit child omitted). In particular the two bounds combine by maximum, not by adding their right sides. The [value-sensitive ledger](../integer-complexity/arithmetic-structure-and-proofs-value-sensitive-defect-ledger.md) strengthens the link projection.

Proof of Theorem 3. Also tau<=u+q by induction, using tau_parent<=min(max(1,tau_a),max(1,tau_b))<=tau_a+tau_b+1. At an additive-root factor of value >=5, use the stronger

  tau_parent <= (tau_a+tau_b)/2+1 <= (u+q+1)/2.

Consequently E_N >= (epsilon/2)u+(c−3epsilon/2)q−epsilon/2 for that factor. Sum over the f noncanonical outer factors. Since f<=q, and exposed 2/3 atoms have zero excess, obtain the stated second bound. The first is Theorem 2. Note c−2epsilon>0. A unit is handled separately.

**Finite template consequence.** At fixed E_N<=D, after stripping exposed 2 and 3 blocks, the remaining formula has at most floor(D/c) noncanonical sums and floor(2D/epsilon) binary atoms. Flatten each multiplicative child of a noncanonical sum; absorb its ternary atoms into a single 3^j parameter. There are at most 2q such child slots, and the positions of binary atoms and noncanonical sums now range over a finite set of trees. Thus there is a finite family of positive read-once multilinear polynomial templates in at most 2 floor(D/c) powers of three, with fixed binary coefficients, for the residual core. The outer exposed factor 2^x3^y is unrestricted. Empty child products are the value one, with its literal cost restored when a summand. This is a cover, not an exact optimality classification; its defining bounded parameter E_N is different from ordinary low defect and can remain small when delta grows with exposed binary mass. Altman's bounded-defect cover is relevant background (https://arxiv.org/abs/1603.06122), not a dependency of this argument.

## 3. Actual finite core for every fixed prime support
A stronger conclusion, using a classical Diophantine theorem, requires no bound on binary atoms separately.

**Extraction lemma.** By the [common formal extraction theorem](../dyadic-theory/homological-complexity-binary-rigidity-xxix.md#3-binary-compression-and-tropical-extraction), the minimum exponents of both compressed variables X,Y are zero at every normalized optimal additive root of value >=5. This is formal divisibility, not arbitrary numerical or robust divisibility.

**Theorem 4 (fixed-prime-support core finiteness).** Fix a finite prime set P containing 2 and 3 and an integer q0. There exists a finite set F(P,q0) of positive integers such that every P-smooth integer admitting a normalized optimal tree with at most q0 noncanonical additions has a decomposition

  n=2^x3^y f,     C(n)=2x+3y+C_times(f),     f in F(P,q0),

where C_times(1)=0 and C_times(f)=C(f) otherwise. The exponents x,y correspond to actual exposed canonical atoms. Thus the theorem applies a fortiori at bounded E_N. Unlike the fixed-robust-slack finite-core theorem, this statement allows arbitrarily many internal ternary blocks a priori and uses only the number of large sums. It is valid for any fixed finite prime set, not just smooth {2,3} endpoints.

Proof. Remove all exposed binary and ternary atoms. The residual core is a product of noncanonical additive-root factors, and is represented optimally (otherwise a cheaper replacement would improve n). Its expanded monomial terms z_i are positive 2,3-smooth integers. With q<=q0 noncanonical sums the number r of terms is <=2^q (product multiplies counts; at a sum the two counts add, which is <=2^(q_a+q_b+1)). Both min_i v_2(z_i) and min_i v_3(z_i) are zero, by the extraction lemma on each factor and the product rule; for every other prime all valuations of z_i are zero. For nonempty residual f, divide by f to get positive rational P-units x_i=z_i/f satisfying sum x_i=1. The Evertse–Schlickewei–Schmidt finite-rank unit-equation theorem (Annals of Mathematics 155 (2002), 807–836, https://annals.math.princeton.edu/2002/155-3/p04) gives only finitely many such nondegenerate ordered tuples for each r: the group of rational P-units to the rth power has finite rank r|P|, and positivity excludes vanishing subsums. Moreover the tuple determines f uniquely, since for each p in P, v_p(f)=−min_i v_p(x_i). Taking the finite union over r<=2^q0, and adjoining the empty-core value 1, proves the theorem. This invocation establishes finiteness and, via the quantitative ESS bound, a cardinality bound, not an effective height cutoff or a practical enumeration algorithm. Fixed P is essential.

**Small layer.** For P={2,3}, no normalized optimal tree of a nonunit smooth value can have q=1. Such a core would be one sum of two 2,3-smooth monomials, with min binary exponent and min ternary exponent zero. If its output is odd, it is a power of three, which has no optimal additive root >=5. If even, both monomials must be odd by the minimum binary exponent, so their sum is 1+3^j. For j=0 it is 2; for j>=1 it is not divisible by three, and its binary valuation is 1 if j is even and 2 if j is odd, by reduction modulo 8. If a pure power of two it is therefore <=4, impossible. It follows that a normalized smooth optimum with E_N<2c has only canonical exposed atoms and hence canonical cost. This is a structural layer exclusion, not a new exponent certificate.

## 4. Stabilization equivalence on binary rays
Fix odd m>=1. For each sufficiently large a set J_m(a)=C(2^a m)−2a. This is an integer nonincreasing sequence. The following are equivalent (all bounded-tree conditions mean existence of optimal trees on an unbounded subsequence):

(i) J_m is eventually constant, or equivalently bounded below;
(ii) q is bounded;
(iii) E_N is bounded;
(iv) the total reduced rational Betti number beta is bounded;
(v) the residual numerical core f after stripping exposed 2 and 3 atoms takes finitely many values.

Use normalized optimal trees in (ii), (iii), (v); either normalized or arbitrary optimal trees in (iv), since normalizing 4 cannot increase beta. From (i), append exposed twos to a fixed normalized optimal tree at the onset of stabilization. This preserves q, E_N, beta and f, so all bounds hold simultaneously, eventually on the whole ray. Theorem 2 gives (iii) => (ii), and Theorem 4 gives (ii) => (v) with P={2,3} union the prime factors of m. In (v), J_m=3 v_3(m)+C_times(f)−2v_2(f)−3v_3(f) is bounded below along that subsequence. For (iv), the [outer-factor inequality](../dyadic-theory/homological-complexity-binary-rigidity-xxix.md#4-outer-factor-and-stabilization-theorems) gives a−e<=beta−1, where e counts exposed twos. Removing them leaves an optimal residual of value 2^(a−e)m, with adjusted cost J_m unchanged (omitted unit convention at 1). Bounded beta thus bounds J_m below on the subsequence. In both cases monotonicity and integrality give (i). The endpoint n=1 is excluded.

If any pure power 2^k saves leaves, multiplying copies of its saving formula forces J_m(a)→−infinity on every fixed odd-core ray. Hence the minima of q, E_N and beta over the respective optimal trees all diverge, as does the least residual core value; otherwise a bounded subsequence contradicts the equivalence. No rate of divergence or proof of the dyadic conjecture follows.

Quantitative link to the existing synthesis §8: its Matveev-based retained-addition lower bound (12), q_ret >= log(1+H)/log(1+K log(H+2)) for an optimal smooth additive root of height H=log_2 n, yields a corresponding lower bound on E_N after multiplying by c, since q>=q_ret. Equivalently the already derived effective height estimate is H<=2^{O(q_ret log(q_ret+2))}, hence H<=2^{O((E_N+1) log(E_N+2))} for each smooth noncanonical factor. This last quantitative statement depends on that previous argument and its uncomputed absolute constant; the S-unit proof of Theorem 4 is independent. For a least dyadic counterexample of exponent a and saving s>=1, the root is additive, so E_N=epsilon a−s−epsilon(tau+q) >=c q, or s+epsilon tau+(epsilon+c)q<=epsilon a. No linear lower bound on the left in a is available yet. Do not add independent nonsmooth discarded-operand budgets from the hierarchical-precision note without proving the joint charge.

## 5. Independent exact regression
`link_excess_check.py` computes C through 1200 by all additive splits and proper factors. It enumerates invariant states for *all* optimal root decompositions, once without normalizing 4 and once forcing its canonical product. Tuples are (tau,B,q,u,u_c,min formal binary exponent,min formal ternary exponent); the atom compression preserves the actual relevant statistics for 2 and 3. Comparisons are exact rational-power identities, not floating-point tests: m delta>=R epsilon+Q c iff 3^(m C−2R−Q) 2^(3R) (5/4)^(3Q)>=n^(3m). 21,400 unmodified states and 4,572 normalized states passed; no normalized smooth state with q=1; every normalized additive root >=5 had both formal minimum exponents zero. The tests verify the symbolic inequalities but are not the proof. See the log for exact counts. The sharp example 5 is independent of the numerical experiment.

## 6. Remaining research
The new reusable object is the excess after charging the ternary link and all large additions, not another redundant copy of delta. Its zero layer, strict per-gate gap, finite templates, and prime-support finite residual core can be used in searches that track exposed binary factors separately. The chief unresolved obstacle remains a lower bound on noncanonical additions or link size proportional to hidden binary mass (or a positive descent from an excess-budget violation). Next: exploit the bounded q term expansion together with residue/order certificates to compute exact low-excess core catalogues, beginning with q=2, and measure their pruning power against the existing DAG. The S-unit existence theorem alone is not an efficient enumeration. Publication priority for these new deductions has not been established; the audit was selective and prior large computation results were not independently replayed.

# Unified descent theory for least integer-complexity counterexamples

Scope: synthesis of the recent least-counterexample discussion, building on the project research dump. The symbolic results below are deductions, not a claim of literature priority or a proof of the conjecture. Finite claims are reproduced by the accompanying `verify_contextual_complexity.py`. The previously reported exponent-134 certificate is not replayed here.

## 1. Framework and standing hypotheses

Let $C(n)$ be the least number of literal ones in a positive expression using addition and multiplication, with no sharing of subexpressions. Write $C_0(0)=0$, $C_0(n)=C(n)$ for $n>0$. Let $T$ be an optimal tree of value $N=2^k$, where $k$ is the first failing exponent, and write $L=2k-e$, $e\ge1$. Every proper dyadic power $2^j$ with $1\le j<k$ has complexity $2j$. Every subtree of $T$ is optimal. The root cannot be a product, by minimality.

All logarithms below are binary unless indicated. Put $\kappa=3\log_3 2$, $\eta=2-\kappa$, and define the defect, continuous advantage, and dyadic advantage:

$$\delta(n)=C(n)-\kappa\log n,\quad b(n)=2\log n-C(n),\quad D(n)=2\lfloor\log n\rfloor-C(n).$$

These are related by $\delta=\eta\log n-b$ and $D=b-2\{\log n\}$. They contain no independent information once value and cost are fixed. At an optimal product, defect and advantage add. At an optimal sum,

$$\delta(x+y)=\delta(x)+\delta(y)+\kappa\log\frac{xy}{x+y},$$
$$b(x+y)=b(x)+b(y)-2\log\frac{xy}{x+y}.$$

The standard growth bound is $\delta\ge0$. For $N=A+B$, $A\le B$, define $\epsilon=\kappa\log(1+A/B)$. Then

$$C(A)+\delta(B)=\eta k-e+\epsilon.$$

In particular $\log A\le 1+(\eta/\kappa)k-e/\kappa$. The earlier project record reports exact results for $k\le134$, and savings at most two for $135\le k\le139$. Those are project-reported computational results, not independently verified in this note.

For any displayed edit to a value $Y\le 2^j$, saving $S$ original leaves, minimality gives the general descent inequality

$$S-C_0(2^j-Y)\le 2(k-j)-e.$$

The intended framework is to combine tree structure, arithmetic, and economical edit reachability, not to treat all derived scalar invariants as independent.

## 2. State, context, and backward constraints

A useful subtree state consists of value, displayed cost, prime-valuation vector, signed fourth moment, robust binary valuation, and an attainable-edit cost function. For independent random signs on the literal leaves, the signed evaluation has second moment equal to the ordinary value. Its fourth moment satisfies

$$M(x+y)=M(x)+M(y)+6xy,\qquad M(xy)=M(x)M(y).$$

These are properties of a displayed tree, not of its value alone. For example, the optimal four-leaf trees $(1+1)(1+1)$ and $1+1+1+1$ have respective fourth moments 64 and 40, robust valuations 2 and 1, and deletion value sets $\{0,1,2,4\}$ and $\{0,1,2,3,4\}$.

A single subtree replacement has context $F_v(x)=W_vx+R_v$, with $W_v>0$, $R_v\ge0$. Its relative sensitivity $p_v=W_vn_v/N$ is the same quantity as in the earlier affine-cut entropy identity. A replacement at this one site followed by a nonnegative repair can reach $N/2^h$ only if $p_v\ge 1-2^{-h}$. Positive multiplier credits in the earlier entropy ledger require $p_v>\kappa/2$. These are localization statements, not cost guarantees.

For any constructive upper bound $U$ on $C$, with $U(0)=0$, define the local anchor lower bound for $x>0$:

$$\Phi(x)=\max_{1\le j<k,\ x\le2^j}[2j-U(2^j-x)].$$

An empty maximum is $-\infty$. Then $C(x)\ge\Phi(x)$. Lower-bound functions propagate backward through a frozen sibling $m$ of cost $\ell_m$: $\Phi_v(mx)-\ell_m$ at a product, $\Phi_v(x+m)-\ell_m$ at a sum. One can take the supremum of these inherited bounds, the local anchor bound, and the growth bound. Intermediate repairs give further terms, e.g. $\Phi_v(m(x+t))-\ell_m-U(t)$ for $t\ge0$. These are valid lower bounds, not equalities for the true complexity.

Forward deletion reachability is computed by min-plus convolution over sums and products, simplifying zero branches and unit factors. If $K_v(x)$ is the cost of an attainable edited formula, $K_v(x)\ge\Phi_v(x)$ for all positive attainable values. A negative margin would disprove the assumed least-counterexample tree. The exact full feasibility model is a reformulation, not a proof; the challenge is a tractable sufficient relaxation.

## 3. Weighted structural division spectrum

Define $r(T)$ to be the minimum valuation of nonzero signed evaluations. For even trees it is also the packing number of terminal-disjoint halving routes: at an even product choose an even child, at an even-even sum follow both, and stop at odd-odd sums. At a product $r$ adds; at an even-even sum it is the minimum; at an odd-odd sum it equals one. Odd trees have $r=0$. This follows by induction using the fact that even trees admit a zero signing and odd trees admit signed values $\pm1$.

Define $H_T(q)$ as the best certified leaf saving for $q$ terminal-disjoint routes, charging unchanged siblings at their original cost and replacing stopped subtrees by optimal formulas for their halves. Set $H_T(0)=0$ and $H_T(q)=-\infty$ for $q>r(T)$. For an odd-odd terminal with value $n$, $H_T(1)=g(n)=C(n)-C(n/2)$. The exact recurrence within this restricted rewrite model is

$$H_{XY}(q)=\max_{i+j=q}[H_X(i)+H_Y(j)],$$
$$H_{X+Y}(q)=H_X(q)+H_Y(q)\quad(X,Y\text{ even}).$$

The certified bound is $C(n_T/2^q)\le\ell_T-H_T(q)$; simplification may improve it. All marginal gains $\mu_i=H_T(i)-H_T(i-1)$ are nonincreasing: products merge the two sorted marginal lists, and even-even sums add them coordinatewise up to the shorter length. This inductively proves discrete concavity and a nested realization with disjoint terminal subtrees.

For a least counterexample, $H_T(q)\le2q-e$ for $1\le q<k$ in its domain. Since $H_T(1)\le2-e$, concavity gives $H_T(q)\le q(2-e)\le2q-e$. Thus checking multiple divisions in this **restricted** model adds no new exclusion beyond checking the first. General arithmetic division gains are not concave: exact computation gives $C(2188)=22$, $C(1094)=22$, $C(547)=20$. The optimal tree $1+3^7$ has robust valuation one, but its ordinary valuation is two.

### Division-obstruction resource bounds

Exact recurrence through 10,000 verifies that the first even $n$ with $g(n)\le0$ is 1486 and the first with $g(n)<0$ is 2998. The minimum complexities in these classes are 22 and 24. No $g(n)\le-2$ occurs in the range; thus such an integer requires at least 26 leaves, since the maximum value on 25 leaves is 8748. The maximum on 23 leaves is 4374. These maxima follow from the standard optimal product of twos and threes. The global minimum-cost claims follow from these finite coverage bounds.

For an optimal odd-odd terminal $n=x+y$ with $g(n)\le0$, its defect is at least $c_0=1-3\log_3(1486/1485)$. If $g(n)<0$, use $c_-=1-3\log_3(2998/2997)$. Proof: a unit split costs $1+\delta(n-1)-\kappa\log(n/(n-1))$ in defect; a split with both odd inputs at least three has defect at least $\kappa\log(3/2)>1$. For a positive-gain terminal, $g\le2$ by doubling (and $g(2)=1$). It consumes at least $2g$ leaves and has defect at least $\eta g$: the cases 2 and 4 are direct; for a unit split of $n\ge6$, the defect lower bound $1-\kappa\log(6/5)>2\eta$ suffices; other odd splits use the preceding bound.

Let $P=\sum_{\mu_i>0}\mu_i$, $z_0=\#\{i:\mu_i\le0\}$, $z_-=\#\{i:\mu_i<0\}$. Each nonpositive route includes a nonpositive terminal and each negative route a negative terminal. Positive routes have positive-terminal gains totaling at least their net gain. Charge disjoint terminals; defect is additive at products and superadditive at even-even sums. Hence

$$\ell_T\ge2P+22z_0+2z_-,$$
$$\delta(n_T)\ge\eta P+c_0z_0+(c_--c_0)z_-.$$

For an even-even root $A+B=2^k$, one child $W$ has $g(W)\le0$, since $g(A)+g(B)\le2-e$. Every structural marginal of $W$ is nonpositive, while every terminal of the other child $V$ costs defect at least $\eta$ (including nonpositive terminals). Thus with $h=v_2(A)=v_2(B)$,

$$\kappa h+c_0r(W)+\eta r(V)\le\eta k-e+\epsilon.$$

In particular $(2+c_0)r(T)\le\eta k-e+\epsilon$, an asymptotic bound of about $0.03576k$. This is for the even-even root; the odd-odd root has $r=1$ and does not yield a contradiction from this bound.

Conditionally at $k=135$, the root defect budget is about 14.47345 minus $e$. The smaller side has fewer than 22 leaves, hence positive gain. The larger side is the obstruction, yielding $C(A)+c_0r(B)\le\eta k-e+\epsilon$. The root size estimate makes $\epsilon$ negligible here (in particular smaller than the gap to the relevant integer threshold). For $e=1$, $C(A)\le12$, $A\le81$; for $e=2$, $C(A)\le11$, $A\le54$. Among even integers of cost at most 12, only 2 and 46 have gain one; all others have gain two. Any even displayed product factor $V$ of the large branch satisfies $g(V)\le2-e-g(A)$ by reusing the other factors in a half-construction. In particular when $e=2$ and $A\ne2$, $g(V)\le-2$ and $C(V)\ge26$. These are screening restrictions, not a new exponent certificate.

## 4. Rounded division and weighted carry allocation

A complete affine frontier follows both children at additions and one at multiplications, freezing the other factor, and stops at disjoint subtrees $x_i$. Then

$$N=\sum_i w_ix_i,\qquad L=F+\sum_i C(x_i).$$

Here $F$ counts the frozen subtrees once each. For $q=2^h$, $1\le h<k$, write $x_i=qa_i+r_i$ and let $f_i=r_i/q$, $G_i^-=C(x_i)-C_0(a_i)$, $\beta_i=C_0(a_i+1)-C_0(a_i)\le1$, $G_i^+=G_i^--\beta_i$. Put $\bar G_i=G_i^--f_i\beta_i$. The total carry $c=\sum_i w_if_i$ is an integer. Round up a subset $I$ with $\sum_{i\in I}w_i\le c$, and repair $d=c-\sum_{i\in I}w_i$. The certified inequality is

$$\sum_i G_i^-\le2h-e+\min_I\left[\sum_{i\in I}\beta_i+C_0(d)\right].$$

The linear relaxation minimizes $\sum_i\beta_it_i$ subject to $\sum_i w_it_i=c$, $0\le t_i\le1$. One may fix the exactly divisible slots at zero when desired. An extreme optimum is integral except for at most one pivot $j$, with fraction $\theta$. Sorting the ratios $\beta_i/w_i$ gives such an optimum. Let $\Delta=\sum_i\beta_i(f_i-t_i^*)\ge0$. Rounding the pivot down leaves $d=\theta w_j\in\mathbb Z$, $0<d<w_j$. If the optimum is integral, there is no repair. Otherwise

$$\sum_i\bar G_i+\Delta\le2h-e+C_0(d)-\theta\beta_j.$$

Sensitivity bounds $w_j=Np_j/x_j$. For $q=2$, fix even slots at zero; odd slots have $f_i=1/2$. With pivot price $\lambda=\beta_j/w_j$, exact linear-program optimality yields

$$\Delta=\tfrac12\sum_{i\text{ odd}}|\beta_i-\lambda w_i|.$$

This is rounding dispersion. For an affine leaf cut, $x_i=1$, $\bar G_i=1/2$, $\beta_i=1$, so the gain and dispersion are entirely determined by the carrier weights. The original repair inequality is valid even if a zeroed branch permits additional simplifications. These may only reduce cost.

## 5. Contextual repair: reuse existing multipliers

Along the pivot path, let the frozen multipliers from bottom to top be $b_1,\ldots,b_t$, $W=\prod_i b_i$. To insert $d<W$ without duplicating any frozen factors, write

$$d=\sum_{i=1}^t a_i\prod_{j>i}b_j,\qquad 0\le a_i<b_i.$$

Insert $a_i$ immediately above multiplication by $b_i$. The contribution is scaled by the subsequent multipliers; other additive branches do not interfere. Thus the additional cost is at most $\sum_i C_0(a_i)$. An exact restricted insertion DP is $R_0(0)=0$, $R_0(d>0)=+\infty$ and

$$R_i(d)=\min_{0\le u\le\lfloor d/b_i\rfloor}[R_{i-1}(u)+C_0(d-b_i u)].$$

Then $R_t(d)\le C_0(d)$ and the master contextual inequality is

$$\sum_i\bar G_i+\Delta\le2h-e+R_t(d)-\theta\beta_j.$$

Example: for $W=3^4=81$, $41=(1112)_3$ has $C(41)=12$, but its contextual insertion costs 5. Across $0\le d<81$, 78 repairs improve, with maximum saving 9. For $d=(3^t-1)/2$ the contextual cost is at most $t$, while $C(d)\ge3t-3\log_3 2+3\log_3(1-3^{-t})$, showing an unbounded contextual improvement.

A unit-root application: if $2^k=1+3^tV$ is optimally displayed with $t\ge1$ exposed threes and $V>1$ odd, its half equals $3^t(V-1)/2+(3^t+1)/2$. The second term has contextual digits of total cost $t+1$, with the original exterior unit removed. Thus $C(V)-C((V-1)/2)\le t+2-e$. This inequality alone does not rule out the unit-root case.

## 6. Global contextual complexity and optimal-cut rigidity

This is the strongest abstraction of the recent discussion. For a fixed retained affine skeleton let $\mathcal W$ consist of the context weights of **all active nodes**, not merely the selected slots. In particular $1\in\mathcal W$. Define

$$J_{\mathcal W}(x)=\min_{a_w\ge0,\ \sum_{w\in\mathcal W}wa_w=x}\sum_{w\in\mathcal W}C_0(a_w).$$

The coefficients are integers. Each coefficient is an insertion at a representative active node of its weight. All such insertions lift simultaneously, because the frozen skeleton is linear in every inserted value; no frozen multiplier has to be copied. Thus $C(x)\le F+J(x)$ for $x>0$. Zero and unit simplifications are allowed; this is an upper bound. The function $J$ is subadditive by combining coefficients and using subadditivity of $C_0$.

**Rigidity theorem.** For an optimal affine leaf cut with $m$ weights $w_1,\ldots,w_m$, every indexed subset $I$ satisfies

$$J(s_I)=|I|,\qquad s_I=\sum_{i\in I}w_i.$$

Proof: keeping those leaves gives $J(s_I)\le|I|$. Any strict improvement combined with the complementary original leaves produces the original endpoint at cost less than $F+m$. Therefore no improvement is possible. In particular equal subset sums have equal cardinalities; identical weights occur at most five times (since $C(a)<a$ for $a\ge6$); a subset summing to a generator has cardinality one; a subset summing to $aw$ has cardinality at most $C(a)$, for $w\in\mathcal W$, $a>0$. If $s_I\ge s_J$, subadditivity gives $|I|-|J|\le J(s_I-s_J)$.

**Zero-sum obstruction.** For any generator $W$, the sequence of selected weights strictly less than $W$ is zero-sum-free modulo $W$. Indeed a nonempty subset summing to $aW$ has $a<|I|$, contradicting $J(aW)\le C(a)\le a$. A direct special case: $p$ copies of $p^j$ cannot occur if $p^{j+1}$ is available. This establishes a connection with finite cyclic zero-sum theory without assuming any deep zero-sum theorem.

The crucial simultaneous constraints for a least counterexample are

$$J(N)=m,\qquad J(N/2)\ge m+e-2,$$

and more generally $J(N/2^h)\ge m+e-2h$. This isolates the missing theorem as a weighted-complexity assertion on generator sets supplied by legal optimal affine skeletons. Arbitrary sets of integers are not interchangeable with these skeletons.

## 7. Complementary repair and the frontier–path bound

In a complete affine leaf cut, let an indexed retained set $I$ of cardinality $p$ have sum $S$, and let a pivot not in $I$ have weight $W$, with $S<H<S+W$, $H=N/2$. Write $d=H-S$. The complementary set excluding the pivot has sum $H-(W-d)$. The two separate constructions give

$$J(d)\ge m-p+e-2,\qquad J(W-d)\ge p+e-1.$$

Adding eliminates the retained cardinality:

$$J(d)+J(W-d)\ge m+2e-3.$$

For a pivot path with factors $b_1,\ldots,b_t$, the two mixed-radix expansions of $d$ and $W-d$ have complementary digits summing to $b_i-1$ above the least significant nonzero digit, summing to $b_i$ there, and vanishing below it. Since $C_0(a)\le a$, we have

$$J(d)+J(W-d)\le1+\sum_i(b_i-1).$$

Therefore every strict fractional crossing obeys

$$\boxed{m+2e-4\le\sum_i(b_i-1).}$$

A cut with an exact half and at least three leaves is impossible: retain the smaller of the two complementary subsets, saving at least two leaves. The established first-counterexample root structure ensures at least three leaves in every complete affine leaf cut (see research dump, section 03). For smooth paths of exposed twos and threes the bound becomes $m+2e-4\le t_2+2t_3$. This is a symbolic exclusion criterion, not a claim all cuts contain a pivot of that type.

### General rounding dispersion versus complementary repair

For halving a subtree frontier, fix even slots at their exact halves, and on odd slots use the optimal fractional allocation above. Let $G=\sum_i\bar G_i$, and let $\beta$ denote the pivot bias. Complement all integral choices on the odd slots, retaining the even slots' exact halves; the complementary fractional amount is $1-\theta$. Each candidate, rounded down at its pivot, admits a contextual repair via $J$. Thus

$$G+\Delta+\theta\beta-J(d)\le2-e,$$
$$G-\Delta+(1-\theta)\beta-J(W-d)\le2-e.$$

Equivalently, with $Z=2\Delta+(2\theta-1)\beta-[J(d)-J(W-d)]$,

$$2G+\beta+|Z|\le4-2e+J(d)+J(W-d).$$

Large rounding dispersion has to be offset by repair asymmetry or enough joint repair capacity. The mixed-radix bound constrains that capacity. There is no general guarantee that the dispersion exceeds the repair cost. The formulas here concern halving; a general divisor does not admit the same two-complement identity without modification.

## 8. Reproducible finite checks

The accompanying Python program computes $C(n)$ exactly by evaluating all positive additive partitions and multiplicative divisor pairs in increasing order, then solves $J$ by min-plus DP over generators. It was run through 10,000 on 12 December 2026. Results:

| Gain threshold | First even value | Minimum complexity established |
|---|---:|---:|
| $g\le0$ | 1486 | 22 |
| $g\le-1$ | 2998 | 24 |
| $g\le-2$ | none through 10,000 | at least 26 |

First obstructions include $(n,C(n),C(n/2))=(1486,22,22),(1702,22,22),(2188,22,22),(2446,24,24),(2878,26,26),(2998,24,25),(3646,24,25)$. The gain-one list at cost at most 12 is $[2,46]$.

For each path the generator set is all suffix products including 1; all positive complementary pairs $d,W-d$ are tested. Maximal independent and contextual costs are separate maxima, while improvement is the maximum of the pointwise differences.

| Path | $W$ | Max independent joint cost | Max contextual joint cost | Max pointwise improvement |
|---|---:|---:|---:|---:|
| 3,3,3,3 | 81 | 24 | 9 | 17 |
| 2,3,2,3 | 36 | 19 | 7 | 14 |
| 3,3,5 | 45 | 21 | 9 | 15 |

These calculations validate the examples and obstruction thresholds, not feasibility for arbitrarily large trees. No additional exponent range is certified by them.

## 9. Open research program

1. Derive recursive restrictions on the legal context generator sets. The generators form a tree of nested multiplication weights interspersed with sums; arbitrary cyclic zero-sum-free sets ignore this structure.
2. Bound $J(d)+J(W-d)$ using the whole skeleton, not just a single mixed-radix path. Investigate optimality constraints on coefficients, nearby sums, and joint repair capacity. A large nonsmooth multiplier makes the elementary $\sum(b_i-1)$ bound weak.
3. Combine generator rigidity with the entropy ledger $b(T)=2H(p)-m+\sum_X(2P_X\log X-\ell_X)$, where $p_i=w_i/N$ and $P_X$ is the reached probability of a frozen multiplier. Credits can be positive only for $P_X>\kappa/2$; on any fixed cut these form a chain. Seek a cut whose dominant chain creates useful generators but cannot protect both complementary repairs.
4. Keep the distinct cases E (some optimal even-even root), U (unit-root possibility without an even-even split), P (both odd nonunit products). The division-defect result strengthens E; contextual rigidity and complementary repair apply across all three, but do not yet close U or P.
5. Implement forward contextual DP with bounded budget, backward anchor bounds, and explicit reconstruction witnesses, using $J$ as a relaxation for whole affine cuts. Test the inequalities on existing candidate trees and integrate cheap exclusions into the divisor-DAG search. Do not equate a relaxation's feasibility with existence of a legal counterexample.

**Main unresolved implication:** prove that every hypothetical optimal saving tree at a first dyadic failure has some affine skeleton with $J(N/2^h)<m+e-2h$, or find another coupled transformation outside the affine grammar. A universal bound based only on unrestricted numerical division gains or only on low defect is not established. The exact constraint framework and the verified finite checks are the progress of this note.

## Source and audit notes

Based on the conversation developing the unified least-counterexample system (12 December 2026), and `Integer-complexity-research-dump(1).txt`, especially sections 02–03 (construction trees and first counterexample), 05–07 (affine chains, approximate division, disjoint routes), 09–11 (entropy and extraction), 14 (framework), 25 (guide), 28 (rounded division), and 46 (two-site edits). The source dump distinguishes reported computational conclusions from open arguments. This note gives direct proofs of its contextual statements and uses the attached verifier for finite claims. It corrects the interpretation of the backward propagation as lower bounds, distinguishes structural from unrestricted gains, and states the precise hypotheses for complementary rounding. It is a new standalone note rather than an overwrite or comprehensive replacement for the earlier research record.

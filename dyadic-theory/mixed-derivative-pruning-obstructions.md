# Nonlinear pruning and mixed-derivative cover obstructions

Research continuation, 2026-12-13. Companion to `central-gap-carrier-mass-continuation-2026-12-12.md` (reviewed in this iteration). That note already develops arbitrary pruning, repair DP, context accounting and affine-cut carrying; those are not claimed as new here. New material: the mixed-derivative hypergraph cover criterion on arbitrary deletion cubes, its exact parity refinement, a positive-floor antichain bound and linear-time recursion, and a reproducible comparison of affine and nonlinear pruning. No proof of the dyadic complexity conjecture is claimed.

## 1. Hypothetical least counterexample and arbitrary halving

Let T be a reduced positive read-once expression in ones, with V(T)=2^a, L(T)=2a-s, s>=1, and C(2^j)=2j for 1<=j<a. Its root must be additive. Write M=2^(a-1). Arbitrary pruning sets selected leaves to zero and simplifies zero factors/terms and unit factors. Any positive pruning to M deleting at least two leaves contradicts minimality. A one-leaf deletion to M also contradicts minimality: extend that leaf to a complete affine cut (choose its child at each product; combine cuts at sums). The carrier of the leaf is M, because the expression is affine in its variable. Retaining only this leaf in the cut gives M and deletes at least two cut leaves; every cut has >=3 marked leaves in a reduced additive-root tree of value >2. Hence no arbitrary pruning of a least counterexample attains M. This is a consequence of earlier cut and repair results; it is used as a hypothesis in the new algebra below.

## 2. Mixed-derivative cover theorem

Choose any antichain of marked subtrees Q_1,...,Q_n of T, not necessarily a complete cut and not restricted to an odd skeleton. Let t_i=1 mean delete Q_i; t_i=0 means retain it. The value F(t) is multilinear over the integers. Write

    F(t)-F(0)=sum_{I nonempty} c_I t_I.

For nonzero c_I, its magnitude is the mixed derivative in marker variables at full retention, times the product of marked subtree values; it is an integer and is divisible by that product. It vanishes when the marked subtrees cannot appear together in an expanded monomial. Choose r>=0 so every c_I is divisible by 2^r, and m>r. Define h=(F(t)-F(0))/2^r, K=2^(m-r)-1 and the Boolean congruence indicator

    chi(t)=binom(h(t)-1,K) mod 2.

It detects h=0 mod 2^(m-r) by Lucas's theorem, also for negative h (formal integer binomial series). In the Boolean algebra F_2[t_i]/(t_i^2-t_i), use

    chi=[x^K](1+x)^(-1) product_{I:c_I != 0} (1+t_I f_I(x)),
    f_I(x)=(1+x)^(c_I/2^r)-1.

The x-adic order of f_I is b_I=2^v2(c_I/2^r), including negative integer exponents: write c_I/2^r=2^e u with odd u and use Frobenius. Thus the coefficient of t_J in chi is zero unless there exists a collection of distinct nonempty I, all contained in J, whose union is J and whose total b_I is <=K. Define tau(J) as the minimum such total cost over covers of J, infinity for no cover, tau(empty)=0. Then

    [t_J] chi != 0 implies tau(J)<=2^(m-r)-1.

Exact refinement, not just an inequality:

    [t_J] chi=[x^K](1+x)^(-1) sum_{families F: union F=J} product_{I in F} f_I(x).

All coefficients calculated in characteristic two. This is a weighted set-cover obstruction that includes interactions between both children of a product. For any nonnegative weights w_i satisfying sum_{i in I} w_i<=b_I for every derivative support I, tau(J)>=sum_{i in J}w_i. Thus the earlier weighted degree bound is a relaxation of the cover condition.

## 3. Least-counterexample restrictions

Set m=a-1. Let Z(t) be the Boolean indicator F(t)=0. It is computed recursively: a marked subtree has Z=t_i; a fixed positive leaf/subtree has Z=0; addition gives Z_A Z_B; multiplication gives Z_A+Z_B+Z_A Z_B over F_2. Any nonempty deletion strictly decreases the value (all markers are relevant at full retention). Since a least counterexample has no half pruning and 0<=F<=2M, its congruence indicator is exactly

    chi(t)=Z(t)+prod_i(1+t_i).

Consequently every J with [t_J] Z=0 must have tau(J)<=2^(a-1-r)-1. More strongly, the exact cover parity formula equals 1+[t_J]Z for every J. This does not assume the entirely deleted expression is positive. If F(1,...,1)>0, Z=0 and every J, including the full marker set, must satisfy the cover inequality. A violation gives a proper half pruning, hence contradicts minimality. This is a certificate for exclusion, not a guarantee that a violating marker set always exists.

At the last one-bit window r=a-2, K=1. For a positive-floor cube, every nonempty J must itself be a nonzero derivative support with v2(c_J)=a-2, since a one-cost cover can only use one edge. Thus, for example, two marked subtrees in opposite branches of an addition cannot both have their full deletion polynomials divisible by 2^(a-2) on a positive-floor cube of a least counterexample.

## 4. Arbitrary even antichains

Suppose all selected marked subtrees have a_i=v2(V(Q_i))>=r>=1, r<a-1, and deleting all of them leaves a positive value. Every nonzero mixed coefficient c_I is divisible by 2^sum a_i. Therefore for each I

    2^(v2(c_I)-r)>=sum_{i in I}2^(a_i-r),

using |I|<=2^(|I|-1). Take w_i=2^(a_i-r) in Section 2. A least counterexample must satisfy

    sum_i 2^(a_i-r)<=2^(a-1-r)-1,
    equivalently sum_i 2^a_i <=2^(a-1)-2^r.

If any positive-floor marked subtree has a_i>=a-1, its deletion alone gives a half (or is impossible by positivity and strict decrease). Thus the r=1 bound applies to all disjoint even markers preserving a positive floor, without imposing any upper valuation restriction in advance. The earlier odd-skeleton bound is a special case; this extends to arbitrary even antichains in arbitrary additive-root trees.

Compute the maximum over such antichains in one tree traversal. For a threshold r let U(T) maximize sum of lowbits of pairwise disjoint marked subtrees with v2(V)>=r, with no positivity condition. Let P(T) maximize the same subject to a positive surviving value. At a literal one both are zero (r>=1). For any internal node of value N,

    U(T)=max(eligible_lowbit(N), U(A)+U(B)),
    P(A+B)=max(P(A)+U(B),U(A)+P(B)),
    P(AB)=P(A)+P(B),

where eligible_lowbit(N)=2^v2(N) if v2(N)>=r, otherwise 0. At a sum, at least one child must survive; at a product both must survive. Marking the entire node never preserves positivity. Thus P(T)<=2^(a-1)-2^r for a least counterexample. For r>=a-1 the condition is simply P(T)=0. Context-sensitive mixed-derivative costs can be stronger than this raw marker-lowbit bound; no claim of strict improvement over affine-cut tests on all trees is made.

## 5. Exact pruning computation and its limitations

`nonlinear_pruning_checks.py` computes C(n) by the usual addition/factorization dynamic programming up to 1024, selects one optimal display per n (deterministic tie-breaking), and forms all additive root splits x+(2^a-x) for 3<=a<=10 with those child displays. It computes the union of affine-cut subset sums and exact arbitrary pruning profiles, including removal of zero and unit factors. The earlier central-gap note already supplies these recursions; the experiment is new. The CSV contains all results. Independent full literal-mask enumeration agrees with the pruning profiles for 21 selected displays with <=15 leaves and a<=6. Across 1020 displays, 145 pass the strict dyadic carrier-mass threshold, 664 have an affine cut half, 999 have an arbitrary pruning half with at least two leaves saved, and 21 do not have an arbitrary pruning half. Coarsening the cuts to mark whole subtrees did not improve the strict mass threshold in this particular sample. This is a sample of one child display per value, not enumeration of all optimal expressions or all candidate counterexamples.

Example of strict gain in the class of legal modifications: 16=1+(1+1+1)(1+2*2) has no affine cut half. For the odd product 3*5, a cut sum is a multiple of 3 or 5; with root unit omitted or retained, 8 would require 8 or 7, neither divisible by 3 or 5. However arbitrary pruning deletes the root unit and one leaf in each factor to obtain 2*4=8 with six leaves, from the original nine. The prior note gives the opposite obstruction 64=1+7*9 (7=1+2*3,9=3*3), 13 leaves, where no arbitrary pruning attains 32. Thus the universal exact-half pruning claim is false even for small displayed trees, and proving a cost-sensitive repair or structural property for saving displays remains necessary.

## 6. Open targets

- Prove a lower bound on the mixed-derivative cover cost or an exact cover-parity contradiction from a saving leaf budget, rather than merely from a large marked set.
- Integrate the exact cover parity recurrence with the existing cost-sensitive repair objective; a failed exact-half certificate must not be interpreted as a potential counterexample.
- Search for compressed coefficient/cover recursions when high common valuation makes the window m-r small. Keep these as exact algebraic tests, not numerical Smith approximations.

Literature context: ordinary cross numbers of zero-sum sequences in cyclic prime-power groups are classical; this work uses read-once mixed derivatives rather than claiming the binary carrying bound as a new zero-sum theorem. Relevant background: Geroldinger's zero-sum survey and Altman's arXiv:1606.03635 on integer-complexity defect. No literature-priority claim for the new cover formulation.

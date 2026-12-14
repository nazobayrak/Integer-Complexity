# Chapter XXXIII — Leading-coefficient resource splitting and sharp core-ratio envelopes
13 December 2026. Continuation of XXXI–XXXII. Reviewed Drive's latest residual-skeleton, sparse-digit-chambers, and quadratic catalogue lookup notes, together with the previously read v29 residual audit. Existing correction-forest and antichain parameterizations, carry profiles, and sharp residual face envelope E are dependencies, not new claims. This chapter adds a leading-coefficient resource split, a sharp normalized evaluation envelope, an explicit optimization formula for that envelope, and a factorization-free interval sieve. No new historical exponent equality or unrestricted residual lower bound is established.

## 1. Leading backbone and disjoint resource split
Use C(n) for literal-one formula complexity, M(d) for the standard maximum with d leaves, M(0)=0 (omitted additive correction only). When an empty product is needed its value is 1 and cost 0. Fix a positive formula with a witnessed ternary core of J>0 blocks (XXXII). Compress these blocks into independent copies of x and write F(x)=sum f_i x^i, degree J, F(3)=n. The selected blocks are compatible: no sum has them in both children. Let a=f_J>0 be the leading coefficient. The remaining R=L-3J literal leaves partition as follows:

- At every sum with selected blocks in one child, discard the opposite, core-free child. These discarded subtrees are pairwise disjoint. Let D be their total leaf count.
- Delete those branches, contract sums and remove the selected x factors as multiplicative units. The leading backbone has r=R-D residual leaves. Its numerical value is exactly a, with the empty product convention if r=0.

The leading coefficient equality follows by induction: at core-bearing sums it is the coefficient from the marked child, at products leading coefficients multiply, and a core-free subtree contributes its value. No other residual leaves are removed. If S is the chosen link face of size s, it is a maximal independent set of the residual graph by XXXII, and no discarded subtree contains S. The leading backbone is the induced cograph on retained residual leaves, so S remains maximal. Therefore a<=E(r,s), where E is the sharp witness envelope from XXXII, and C(a)<=r for r>0. For r=s=0, a=1 with omitted cost. In particular this does NOT imply r>=2s: the leading backbone is not necessarily optimal. It also need not have cost C(a). The lower bound C(a)<=r remains safe. Independently F(1)<=E(R,s).

If all proper discarded subtrees are optimal, then each discarded subtree of value b and cost d has b>=d (construct b as a sum of ones). Every discarded subtree gives an additive increment to the difference F(1)-a. At products, (a1+u1)(a2+u2)-a1*a2>=u1+u2 for a_i>=1, u_i>=0. Thus

    F(1)-a >= D,
    n-a*3^J >= F(1)-a >= D.                                     (1)

The second inequality uses t=3 and nonnegative lower coefficients. If D=0, F(x)=a*x^J exactly. These claims hold also at an additive-root-specific optimum whose proper subtrees are optimal. For a general nonoptimal display, use the ratio bound below but not (1) with D equal to literal cost.

## 2. Sharp normalized core-ratio envelope
For real t>=1 and J>=1 define

    P_t(D,J) = max_{d_1+...+d_J=D, d_i>=0} product_i (t+M(d_i)).  (2)

**Theorem.** For every compatible set of J marked canonical triple blocks in an arbitrary positive formula, using a,D as above, there exists ONE partition d_i of D such that for EVERY real t>=1,

    F(t)/a <= product_i(t+M(d_i)) <= P_t(D,J).                   (3)

In particular the same discarded-leaf partition gives a simultaneous family of inequalities. The maximizers for different t may differ; using their separate maxima is a relaxation. The result is valid even when the compatible blocks do not admit a link witness. The witness is only used separately for a<=E(r,s) and F(1)<=E(R,s).

Proof: induct on the formula after compression. At a marked x the normalized polynomial is t, giving one part zero. At an unmarked subtree normalization gives 1. At products concatenate the partitions for marked children; core-free factors cancel exactly in F/a. At a marked sum, the retained marked child's polynomial has the same leading coefficient a, and the discarded branch contributes b/a<=b<=M(d) for its cost d. Absorb d into any existing part u of the retained partition. Superadditivity of the integer-break maximum gives M(u+d)-M(u)>=M(d), also for u=0. Every other factor t+M(v) is >=1. Thus the increase in the proposed product is at least M(d), paying for b/a. The choice of part does not depend on t. All discarded costs are accounted for once. This proves (3).

Sharpness: over arbitrary compatible-marker displays, for any specified partition, the expression A*product_i(x+B_i) (omit zero B_i and unit outer multiplier), with B_i a maximum-value formula on d_i leaves, has leading coefficient A and ratio exactly the product. Hence (2) is the exact envelope on that larger class for fixed J,D, and attainable with any realizable positive leading coefficient A at its own residual cost. These extremizers need not admit a witnessed core with the desired s or be optimal. No sharpness claim is made for the additional witness/optimality restrictions.

## 3. Explicit optimization theorem for P_t
The naive recurrence is P_t(D,J)=max_{0<=d<=D}(t+M(d))*P_t(D-d,J-1), with P_t(0,0)=1 and P_t(D,0)=0 for D>0. A sharper exact description is possible.

**Theorem.** For t>=1, every maximizing partition has at most one part >=4. For t=3, there is a maximizing partition with at most one part >=3. After choosing an exceptional part, all remaining parts can be taken balanced (difference at most one).

Proof of the first assertion: take two parts a0>=b0>=4, and set A=M(a0), B=M(b0). If b0>=5, transfer three leaves from the smaller part to the larger. The identities M(a0+3)=3A and M(b0-3)=B/3 hold for indices >=2 by the integer-break formula. The change in the product of their two factors is 2t(A-B/3)>0. If b0=4, transfer three leaves and use M(1)=1; the change is (2t-1)A-3t>=5t-4>0. Both contradict maximality. For t=3, if two parts have M>=3, merging the two parts and replacing the other by zero gives at least as large a product: 3(3+M(a0+b0)) >= 3(3+A*B) >= (3+A)(3+B) because (2/3)AB>=A+B for A,B>=3. The first inequality follows by multiplication of formulas. Repeated merges reduce the number of parts >=3, without reducing the maximum. Finally the remaining small parts have M(d)=d and pair balancing increases (t+d_i)(t+d_j) whenever their difference is at least two. QED.

Consequently take K=3 for t>=1, or K=2 for t=3. For J>1,

    P_t(D,J) = max_{max(0,D-K(J-1)) <= x <= D}
               (t+M(x))*(t+u)^(J-1-h)*(t+u+1)^h,               (4)
    where D-x=(J-1)u+h, 0<=h<J-1.

For J=1 the answer is t+M(D). Formula (4) uses O(D+1) candidates with no recursion in J. It is exact for all real t>=1 (the stronger K=2 variant is specifically t=3). At t=1 and J>=D, P_1(D,J)=2^D since 1+M(d)<=2^d with equality d=0,1. This last simple bound alone would miss the improved t=3 resource coupling. Numerical implementation is integer-only for t=1,2,3.

## 4. Leading-coefficient-constrained weighted carry bound
For integer j>=0 and real t in [1,3] define the weighted truncated ternary expression

    S_{j,t}(n) = floor(n/3^j)*t^j + sum_{i<j} digit_i(n)*t^i.

For any nonnegative integer coefficient polynomial of degree <=j evaluating to n at 3, its evaluation at t is at least S_{j,t}(n). Repeatedly carry 3 units at each level below j to one unit at the next level. Each carry changes the t-evaluation by t^i(t-3)<=0. The resulting truncated ternary polynomial attains the minimum. This is the weighted analogue of sigma_j from XXXII and is exact at fixed degree cap.

If the leading coefficient of F of degree J is fixed at a, apply the degree J-1 bound to F-a*x^J. The low ternary digits of n-a*3^J below J-1 equal those of n, and the quotient at 3^(J-1) drops by 3a. Therefore

    F(t) >= S_{J-1,t}(n) - (3-t)*a*t^(J-1),                   (5)
    a >= S_{J-1,t}(n)/(P_t(D,J)+(3-t)*t^(J-1)),                (6)

using (3). This requires 1<=t<=3, including endpoints, and is not a statement for t>3. In particular t=1 gives sigma_{J-1}(n)<=F(1)+2a; t=3 gives n<=a*P_3(D,J). The former and F(1)<=E(R,s) also give a>=ceil((sigma_{J-1}(n)-E(R,s))/2).

## 5. Complete necessary interval test
Given n,J,R,s and a particular D in [0,R-s], let r=R-D, h=3^J. For D=0 retain only the monomial possibility a=n/h integral, 1<=a<=E(R,s), with C(a)<=R (or empty unit). For D>0 form the exact integer interval

    lower = max(1, ceil(n/P_3(D,J)),
                   ceil(sigma_{J-1}(n)/(P_1(D,J)+2)),
                   ceil((sigma_{J-1}(n)-E(R,s))/2),
                   ceil(S_{J-1,2}(n)/(P_2(D,J)+2^(J-1))))
    upper = min(E(r,s), floor((n-D)/h), E(R,s)-D).               (7)

If lower>upper, reject that D. Otherwise a must be a positive integer in the interval satisfying C(a)<=r. Check exact small C where available; an unknown larger interval is retained. If all D fail, the witnessed resource state is impossible. This is factorization-free, and is stronger than imposing the size and coefficient envelopes separately. The interval tests are necessary, not sufficient for realizing a formula. They use multiple consequences of the SAME leaf resources and do not add overlapping defect charges. Formula (6) permits more rational t values with exact arithmetic; interior t=2 proved redundant on this particular test workload, see below. No general redundancy theorem is asserted.

For a leaf budget cap rather than exact L, any cheaper display has the same J and D but fewer retained residual leaves. Replacing its residual budget by the cap increases E(R,s), E(R-D,s) and the cost allowance, preserving all necessary inequalities. There is no assumption that padding to the cap is an optimal construction. For an additive exterior A with small exact C(A), apply (7) to n-A and R=L-C(A)-3J, provided all the selected triples must lie in this child. The latter is guaranteed by A<3^J. The witness S must be nonempty in that child because it must kill the other branch of the root sum; r>=s. The prior R>=2s for the full optimal child remains valid, but r>=2s would be false as a general assumption about its backbone.

## 6. Exact computational regression and frontier application
Executed `leading_core_check.py`. The integer-break M and E tables are exact. Independently compared formula (4) against recursive P_t tables for t=1,2,3, J=1..90, D=0..281: all 76,140 entries matched. Enumerated formal compatible-marker arithmetic expressions up to eight symbols (literal residual leaves and marked x symbols), including nonoptimal displays: all 2,077 positive-marker states passed normalized envelope and weighted-carry checks. Independently computed C through 3000 by all sums and proper factors, and enumerated normalized optimal witnessed states through 500, recording polynomial, J,s,r,D. All 5,021 positive-core states passed the full interval checks, including leading coefficient complexity and witness envelope. These are regression tests, not substitutes for proofs.

Reproduced exactly the previous XXXII additive-exterior growth/digit screen and applied (7) to ALL its surviving states at the disallowed leaf caps. As before, let N=2^141, Q=(N-1)/7. Caps for N,Q,Q-1,Q-2 are 281,274,273,272; inherited J lower bounds 12,20,24,29 from XXXI. The N additive-root reduction is conditional on earlier reported equality through 140. The screens for Q-1 and Q-2 only address additive roots; product roots remain separate. For every exterior A in the coarse growth domain, A<3^J_min. Exact small C table extends through 3000; if coefficient interval extends above 3000, the small table cannot reject it. This is the same coarse exterior domain as XXXII, NOT a rerun of the stronger DAG frontier certificate or the 79-of-81 split replay.

| Target | Coarse growth exteriors | Previous digit states | New survivors | Additional fully removed (A,J) pairs | Whole exteriors removed by new sieve |
|---|---:|---:|---:|---:|---:|
| N |114|303006|232342|2435|34|
| Q |60|132036|95033|976|16|
| Q-1 |44|81549|63736|798|14|
| Q-2 |30|52945|40534|364|7|
| Total |248|569536|431645|4573|71|

There are 137,891 additional resource-tuple rejections (~24.2% of the prior survivors), of which 44 needed the exact small-coefficient table beyond interval-only rejection. Adding the t=2 test did not remove any further states on these inputs; retain it as a valid theoretical inequality but do not present it as an observed speedup. In the high-core tail floor((n-A)/3^J)<=3000, the respective rejected states are 322 of 2956, 206 of 1788, 117 of 1267, 87 of 928. The full lists of eliminated exteriors are in the log. A=1 and A=2 were not excluded at any entire previously surviving J by this new filter. The 71 whole exterior removals are valid exclusions in this coarse structural domain (under the inherited premises), not necessarily new to the stronger v29 or v23 screens. No claim of 71 newly closed frontier obligations. In particular neither C(Q-1)>=274 nor C(Q-2)>=273 follows.

## 7. Next directions and audit
The lead-coefficient budget gives a new way to use exact small complexity as a constraint on a coefficient of a huge integer without constructing its full formula. The joint partition in (3) is stronger than independent P_t maxima; a future verifier can keep Pareto partitions of discarded costs and intersect several weighted carry inequalities on the same partition. A second direction is to retain the exact discarded values or their residues, then constrain leading and lower coefficients jointly. In the most difficult low-J and low-exterior regimes, this interval relaxation leaves many feasible states; the numerical value of the actual polynomial, not merely coefficient intervals, is needed. Integrate the resource-state screen only after documenting the maximal-core lower bound and root semantics, and compare against the actual remaining DAG splits rather than recounting old exclusions. No full historical certificate replay, new engine benchmark, or literature-priority determination was performed. Existing Drive files preserved.

Internal sources: residual-skeleton-XXXII-2026-12-13.md; ternary-link-core-XXXI-2026-12-13.md; normalized-link-budget-XXX-2026-12-13.md; DAG-v29-interval-and-residual-audit-2026-12-13.md; interval-carry-and-quotient-sieves-2026-12-13.md; sparse-digit-chambers-and-cube-rigidity-2026-12-13.md; Arithmetic Literature Review — quadratic catalogue lookup versus Altman's window. These are project provenance, not external publication priority claims.

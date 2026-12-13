# Chapter XXXI — Large ternary links and sharp deletion-defect geometry
Continuation of Chapter XXX and XXIX. Reviewed current Drive v29 residual audit, interval-carry and quotient sieves, and nonlinear pruning notes. V29 reports complete certified factorization of Q−1 and Q−2, Q=(2^141−1)/7, with 768 and 16 positive divisors respectively, but neither unrestricted lower-bound obligation is closed. The reported frontier remains equality through k=140. Those large certificates were not independently replayed here. This chapter develops a different structural invariant and checks it on small optimal trees; no new exponent certificate is claimed.

## 1. A stronger target than a ternary facet count
Use the cograph convention of XXIX–XXX: literal one is a vertex, + is graph join, × is disjoint union. Independent-set-complex links are induced graphs obtained by deleting the closed neighborhood of an independent face S. Normalize each value-4 subtree of an optimal formula as 2×2; use canonical 2 and 3; no product by one. Let L be the leaf count, lambda(n)=3 log_3 n, epsilon=2−lambda(2)=log_3(9/8), delta=L−lambda(n). Let B and B5 count all addition occurrences of value ≥5 and exactly 5. Put c=lambda(6/5), d=1−lambda(7/6).

Define J(T) to be the largest j such that some independent face (empty allowed) has a link graph consisting of exactly j disjoint K3 components. J+(T) is the corresponding maximum over nonempty faces. The empty graph is allowed (j=0); a maximal independent set always gives it. The requirement is an actual graph of canonical triple blocks, stronger than merely having 3^j maximal independent sets. Define R(T)=L−3J(T), the minimum number of vertices that must be removed by a closed-neighborhood link deletion to get such a graph. Let tau(T) be the previous minimum face size for any ternary-power facet count; these optimizations need not have the same witnesses.

Exact two-state recurrence. Leaf: (J,J+)=(0,0). Product: J=Ja+Jb, J+=max(Ja+Jb+,Ja++Jb). Sum: J+=max(Ja+,Jb+); J=J+ unless the entire sum graph is K3, in which case J=1. This holds because any nonempty face in a graph join lies in one child and kills the opposite child. The empty face works precisely when the full graph is a disjoint union of K3s; a nontrivial join can be such a union only when it is one K3. In particular J−J+ is 1 for a nonempty union of K3s and 0 otherwise. For optimal proper subtrees of value >1, such a union is equivalent to a positive power of 3 by the classical zero-defect equality characterization (reviewed in XXX). The literal-one graph is not a union of K3s.

For every reduced optimal tree of value >1, every independent face S satisfies |N[S]|≥2|S|. Induct: at products both children have value >1 and neighborhoods split; at sums S lies in one child and deletes the opposite child. If the chosen child is a literal, the opposite child supplies the second vertex; otherwise induction applies. Hence R≥2tau, since a maximal J face is also an admissible witness for tau. In the recursion, each retained triple can be chosen as an original canonical 3-subtree: the only new triple is at a canonical value-3 sum, and all other operations choose or concatenate previously retained triples.

## 2. Sharp deletion-defect theorem
For every normalized optimal formula T of value n>1,

    delta >= (epsilon/2) R + (c−3epsilon/2) B5 + c(B−B5).       (1)

In particular c−3epsilon/2 ≈0.3370526 is the largest universal per-counted-addition coefficient at the fixed R price epsilon/2. The non-5 coefficient c is separately sharp. The R coefficient is best possible (canonical 2).

Proof. Put P=delta−epsilon R/2. Products add P, B, B5 exactly. Canonical 2,3,4 have P=0. A literal has P=1−epsilon/2, but we treat unit additions separately to avoid double counting. For n=5, each optimal split has R=5 and P=c−3epsilon/2. No optimal additive root of value 6 exists: all sums cost at least 6, but 2×3 costs 5.

At a sum n=a+b≥7, a≤b, first assume a=1. Define q(n)=1−lambda(n/(n−1)). Following the b child and using a nonempty ternary-core face loses at most one extra canonical triple. Write s_b=J(b)−J+(b) in {0,1}. Then R(T)≤R(b)+1+3s_b, and

    P(T)−P(b) >= q(n)−epsilon(1+3s_b)/2.                    (2)

If b is not a ternary power, s_b=0 and the RHS is ≥q(7)−epsilon/2>c. If b is a ternary power, b≥9 and s_b=1; the RHS is ≥q(10)−2epsilon=c.

If a,b≥2, the exact additive defect increment is lambda(ab/n). From J(T)≥J+(b),

    R(T)−R(a)−R(b) <= 3(J(a)+s_b),
    P(T)−P(a)−P(b) >= lambda(ab/n)−(3epsilon/2)(J(a)+s_b). (3)

For a=2, J(a)=0, b≥5, so (3) is ≥lambda(10/7)−3epsilon/2>c. For a≥3 use 3J(a)≤lambda(a) (the link has at most as many maximal independent sets as the original graph), s_b≤1 and ab/n≥a/2. Then (3) is at least

    (1−epsilon/2)lambda(a)−lambda(2)−3epsilon/2 >= 1−2epsilon > c.

All numerical comparisons follow by taking powers of 3 and comparing positive rational numbers; the last equality uses lambda(a)≥3. This inductively pays every counted gate including those in discarded branches. The same argument applies to an additive-root-specific optimum of value ≥7, using its actual L and optimal proper subtrees; n=6 cannot occur as a proper additive subtree. This extension is relevant to C_+(Q), not a claim about unrestricted complexity.

Sharpness: 2 has R=2 and delta=epsilon. Both optimal displays of 5 have R=5 and delta=c+epsilon, so P=c−3epsilon/2. The optimal display 10=1+3^2 has J=1,R=4 and P=q(10)−2epsilon=c. Equality in the weaker uniform inequality delta=epsilon R/2+(c−3epsilon/2)B for n>1 forces all noncanonical additive gates to have value 5. Thus the tree is an outer product of canonical 2,3,5 blocks, as in XXX. Conversely such a block expression attains equality as a formula identity; optimality of every product is not asserted.

## 3. Combination with Chapter XXX and homological growth
The previous stratified lower bound is delta≥epsilon tau+c B5+d(B−B5). Take the maximum of the two full lower bounds, not their sum. With X=R−2tau−3B5, the deletion estimate improves the older estimate by

    (epsilon/2)X − (d−c)(B−B5).

For the unstratified version this gives the convenient combined inequality

    delta >= epsilon tau+cB + (epsilon/2) max(0,R−2tau−3B).

These are simultaneous necessary inequalities; their resource charges overlap.

Let beta(T) be the reduced rational total Betti number from XXIX. Its recursions are beta(1)=0, beta(sum)=beta(a)+beta(b)+1, beta(product)=beta(a)beta(b). For every reduced normalized optimal nonleaf formula, beta≥2^J: induction at products, and at sums choose the child attaining J+ (when J>0 it is nonleaf), or directly the canonical 3. If a noncanonical additive root has J>0, beta≥2^J+1. This is also valid at a root-specific optimum with optimal children. Put W=(c−3epsilon/2)B5+c(B−B5), or use stronger certified local charges. Rearranging (1) gives

    n <= 2^(L/2) (3/2^(3/2))^J 3^(−W/3).                  (4)

Thus the Chapter XXIX Betti growth inequality is recovered with a genuinely geometric substitute for log_2 beta and an additional strict penalty whenever B>0. For a pure saving tree L=2k−e,

    J log_2(3/2^(3/2)) >= e/2 + W log_2(3)/3.

For fixed defect, R≤2delta/epsilon, so all but at most this many vertices lie in one ternary-core link of the original expression. This is a sharp graph stability statement, not numerical divisibility by 3^J. Link count 3^J need not divide n. Also J is not the total count of canonical 3-blocks in the original tree. Since a link of the stated form extends to maximal independent sets of the original graph, some monomial of the original leaf-support polynomial contains one vertex of every selected canonical triple. Consequently no addition gate separates two selected triples into different branches. This permits compressing these J triple subtrees to copies of X, giving a positive polynomial of degree exactly J with evaluation at X=3 equal to n. It is a structural connection to the existing low-defect template methods, not a new complete catalogue or a bound on ordinary binary valuation.

## 4. Refined prices and the current k=141 frontier
For a large additive root of value n, (2) gives unit price q(n)−epsilon/2 if n−1 is not a ternary power (otherwise q(n)−2epsilon). At a=2, (3) gives lambda(2(n−2)/n)−3epsilon/2; at a=3, lambda(3(n−3)/n)−3epsilon; at a≥4, the estimate from (3) is at least 2−(9/2)epsilon (use lambda(a)≥lambda(4)=2lambda(2), and lambda(4)≤4). Take the minimum of these four valid prices. For both 2^141 and Q, the unit case is nonternary and gives the minimum. For Q−1 and Q−2, their values are not 2,3,5-smooth, so some normalized non-5 additive gate is necessary, providing at least c even without a root constraint. All these root prices replace, not add to, the corresponding general gate charge.

At a disallowed cost cap L0, solve the exact inequality 3^(2L0)/n^6 ≥ (9/8)^(L0−3J) 3^(2W0) for the smallest nonnegative integer J. Feasibility of this inequality becomes easier as L grows because 9/(9/8)=8>1, so the minimum J from L0 applies also to any cheaper optimal tree. All comparisons use integer rational powers, not approximate logarithms.

| Target | Disallowed leaf budget | Minimum retained triples J | Minimum retained vertices | Maximum removed vertices at cap |
|---|---:|---:|---:|---:|
| 2^141 (additive root) | 281 | 12 | 36 | 245 |
| Q (additive root) | 274 | 20 | 60 | 214 |
| Q−1 (any root) | 273 | 24 | 72 | 201 |
| Q−2 (any root) | 272 | 29 | 87 | 185 |

For the first row, the additive root follows from the reported earlier equalities. In particular any saving tree for 2^141 would have beta≥2^12+1=4097, strengthening the previous necessary homological lower bounds for this exponent. The remaining three rows do not depend on the pure-power anchors. They constrain cheap displays but do not exclude them. The v29 factorization information does not by itself imply any upper bound on J of these values, so it cannot close the residuals using this theorem alone.

## 5. Exact verification and next steps
Companion `ternary_link_core_check.py` computes exact integer complexity by exhaustive sum/factor dynamic programming through 4000, enumerates every attainable normalized optimal state (J,J+,tau,pi,B,B5), tracking the minimum beta per state (both beta operations monotone), and checks the two stratified lower bounds, equality implication, R≥2tau and beta estimates using integer/Fraction arithmetic. pi is the minimum nonempty ternary-link face size. 33,182 optimal transitions, 14,178 distinct states (maximum 27 at one value). The new stratified bound is strictly stronger than the old stratified bound on 26,130 transition checks (not distinct integers). Largest observed gain ~1.04452 leaves on the state for 2049=1+2048, C=23,J=0,R=23,tau=1,B=1,B5=0; this is a structural bound on that display, not a stronger universal C(2049) lower bound independent of its optimum. An independent explicit graph neighborhood and clique-component enumeration for one normalized optimal display at each n≤100 reproduced J and J+. The script also verifies the four target caps exactly. No large catalogue or frontier replay was performed.

Next use J,J+ as a two-state max-plus constraint on already-complete ternary template searches, in addition to the XXX tau and gate budgets. A verified template with a fixed maximum J below the required cap can be rejected wholesale; its completeness and representation-to-graph semantics must be proved before using this for a certificate. Investigate upper bounds on J for individual divisor classes via template/carry interaction. Do not infer a bound on J from v3(n), and do not count these inequalities as independent extra defect charges. The new concept was chosen to target size of a ternary link rather than minimum witness cardinality, because the latter loses almost all information about the surviving efficient core. Novelty relative to all published work and every older project file is not established; no external priority claim. Existing Drive files preserved.

Internal source pointers: normalized-link-budget-XXX-2026-12-13.md; homological-complexity-binary-rigidity-XXIX.md; DAG-v29-interval-and-residual-audit-2026-12-13.md; Extension through k = 140.md; interval-carry-and-quotient-sieves-2026-12-13.md; mixed-derivative-pruning-obstructions-2026-12-13.md; recursive-arithmetic-geometry-XVII-2026-12-12.md. The last three were reviewed for adjacent structural ideas and are not independently re-proved here.

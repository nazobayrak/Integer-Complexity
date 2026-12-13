# Chapter XXXIV — Maximal-core backbone rigidity and a leading-coefficient gap
Continuation of XXXI–XXXIII. Read the full XXXIII proof and the latest 14:30 odd-core audit (which reports v30 has already closed C(Q−2)>=273 and C_+(Q−1)>=274). The remaining Q−1 product-root work includes the full odd-core atom R0=(Q−1)/72, budget 261. This chapter corrects a conservative allowance in XXXIII, proves stronger leading-coefficient constraints by maximizing the link core, and tests the 17 currently reported modular-screen survivors for that atom. No new unrestricted complexity lower bound or exponent equality is claimed. Historical exponent certificates and the v30 large replay were not independently rerun.

## 1. Corrected backbone geometry
Use the prior notation: a reduced normalized optimal expression T (or root-specific optimum with optimal proper subtrees), J>0 compatible marked canonical triples from a link witness S, s=|S|, F(x) the marked polynomial, a its leading coefficient, R=L−3J=r+D the residual cost split. D counts the core-free branches discarded at every addition with marks in its other child, and r counts remaining literal leaves. Normalization replaces value-four subtrees by two twos and excludes multiplication by a literal one.

**Proposition 1.** For any such witnessed marking, the leading backbone is a product of *original*, nontrivial, maximal core-free retained subtrees U_i. No unit factor remains. If J>0 and r>0, each U_i is a proper subtree of T and therefore optimal. The face S intersects each U_i in a maximal independent face S_i, with s_i=|S_i|>=1, and

    r=sum_i L_i,  a=prod_i V_i,  s=sum_i s_i.

Proof. Follow paths from the marked part to the root. At each sum erase its unmarked child; at each product retain both children. All unmarked retained leaves belong to maximal original core-free subtrees attached at a product whose other branch contains marks. A retained subtree cannot attach at a core-bearing sum, since the opposite child is precisely what is discarded. Its value cannot be one: it was a factor of a product in the original reduced expression. Contract core-bearing sums, omit the marked factors, and reassociate products. The remaining formula is exactly the product of these subtrees, with no new arithmetic subtree required. The original witness is a maximal face in the projected residual graph by XXXII; it lies in the backbone and remains maximal in its induced graph. As the backbone is a disjoint union of the graphs of U_i, its intersection with every nonempty component U_i is a maximal independent face. This proves the assertions, also when the backbone is empty, in which case (r,s,a)=(0,0,1).

This resolves a qualification in XXXIII: the backbone need not be globally optimal, but in the **reduced witnessed setting** it is a product of original nontrivial optimal subtrees. Thus the prior decision to permit r<2s was an unnecessarily loose relaxation, not an actual obstruction. The following stronger bounds hold without claiming global backbone optimality:

    r>=2s,  a>=2^s,  a>=r.                                      (1)

For any reduced nonleaf formula and maximal independent face of size s, L>=2s and V>=2^s. At a product both children are nonleaf, and these inequalities add/multiply. At a sum the face lies in one child: if that child is a leaf the other supplies a second leaf and a positive summand; otherwise the inductive bounds suffice. Moreover L=2s is possible only for a product of two-leaf sums: a sum of size>2 is strict, and product equality requires equality in each child. For the U_i, optimality also gives V_i>=L_i>=2. A product of integers each at least two is at least their sum (if one factor, equality is trivial). This yields (1). For an at-most cost budget r_cap, use r_cap>=2s and a>=2^s; do not replace a>=r_actual by a>=r_cap.

## 2. Maximality eliminates hidden ternary efficiency in the backbone
Now require the selected J to be the largest ternary link core J(T), or the largest with nonempty witness J+(T). Both choices are available by the exact two-state recurrence of XXXI. For each U_i in Proposition 1,

    J+(U_i)=0.                                                 (2)

If not, replace S_i by a nonempty face in U_i whose link contains a positive number of disjoint canonical triples. Every ancestor core-bearing sum that relied on S_i still has a nonempty witness in the same child; all its opposite children are still killed. At products the link splits. Outside U_i the previously selected J triangles are unchanged, while inside U_i new triangles survive. This contradicts maximality, whether the original maximization allows or requires a nonempty witness. This is a statement about the same displayed tree, not an optimum selected across different trees.

By XXXI, J(U)−J+(U) is 1 precisely for a nonempty union of K3s, and 0 otherwise. Hence (2) implies every U_i either has J(U_i)=0, or is exactly one canonical K3. Let t count the latter exceptional factors. Certainly t<=s and r>=2s+t. There is also a private-addition constraint:

    t<=D                    for maximum J;
    t<=D+1_{s=1}            for maximum nonempty J+.             (3)

Proof. A K3 factor contributes exactly one witness vertex. Remove it from S. If every core-bearing sum still has a witness in its selected child, all former J blocks remain, and the freed K3 now survives as one more block. Thus in the unrestricted maximum, some core-bearing sum must have lost its last witness vertex. In the nonempty maximum the sole other possibility is that S becomes empty (s=1). A sum whose last witness is removed identifies a unique original witness vertex; it cannot be private to two distinct K3 factors. Each such sum contributes a disjoint discarded subtree of at least one leaf. Therefore the number of required private sums is at most D. This proves (3).

Put T0=min(s,r−2s,floor(r/3),D+1_{nonempty max and s=1}). Then t<=T0. All other backbone factors have J=0, so the XXXI deletion-defect theorem gives V_i<=2^(L_i/2). Exceptional factors have value 3 and leaf count 3. Multiplying gives the new coefficient upper bound

    a^2 <= 2^(r−3t) 9^t <= 2^(r−3T0) 9^T0.                     (4)

Together with a>=2^s, a<=E(r,s) and C(a)<=r, this is a strictly stronger interval in many resource states. It uses actual maximum-core witnesses; it is false to demand (2) for arbitrary marked cores. It does not require that a itself have a globally optimal product decomposition. The bound is monotone under replacing actual r by a larger cost cap, since 2^r and the allowed T0 are nondecreasing, and 9/8>1.

## 3. A discrete leading-coefficient gap
The upper bound is sharpened into a union of a finite smooth set and a lower interval. In the special case where every U_i with J=0 is a product of canonical twos, and the remaining t factors are K3, its maximal face chooses exactly one vertex per block. Thus u=s−t binary blocks and t ternary blocks give

    a=2^(s−t)3^t,  r=2s+t,  0<=t<=T0.                          (5)

In every other case, one J=0 backbone factor is not a product of binary blocks. In a normalized reduced optimal formula of J=0 it must have at least one noncanonical addition (of value>=5): otherwise only 2,3 and normalized 4 blocks occur in products, and any canonical three would give J>0. Its cost is >=5 and its maximal-face size gives L_i>=2s_i+1, by the equality case of (1). Therefore t<=r−2s−1 and 3t<=r−5. By the sharp XXXI stratified inequality with W>=c−3epsilon/2 on this factor, where c=3 log_3(6/5), epsilon=log_3(9/8), its squared value bound improves by the rational factor

    3^(−2(c−3epsilon/2)/3)=(5/6)^2*(9/8)=25/32.

Let T1=min(s,r−2s−1,floor((r−5)/3),D+1_{nonempty max and s=1}); if r<2s+1 or r<5 the nonspecial branch is empty. Multiplying bounds gives

    a^2 <= (25/32) 2^(r−3T1) 9^T1.                             (6)

Consequently all attainable leading coefficients belong to

    {2^(s−t)3^t : 0<=t<=T0}
       UNION [2^s, floor(sqrt((25/32)2^(r−3T1)9^T1))].           (7)

Use empty interval in the nonspecial branch when its resource bounds fail. This is an outer set, not an exact realizability claim. Under a cost cap r, the smooth branch only requires 2s+t<=r; for a specified exact cost one should impose equality in (5). The upper endpoint in the other branch is also monotone in the cap. The finite smooth set is sorted by t, so its intersection with an integer interval can be checked by binary search. All tests can be exact: compare integer squares or use integer square root of the integer floor of the rational upper bound. This yields a gap near the maximal permissible value unless a belongs to the small, explicit set in (5). The proof charges a noncanonical addition only inside a backbone factor; it does not add an independent defect charge to a previously paid bound on the full formula.

## 5. Regression and actual frontier workload
`core_backbone_check.py` independently computes exact C through 3000 (all sums and proper factor pairs) and enumerates normalized optimal witness states through 700. The state includes J,J+ of the SAME formula, witnessed j,s, r,D,a, number of exceptional factors and whether a backbone factor has positive J+. The check uses 19,740 distinct states, of which 2,249 are positive-core maximal or nonempty-maximal states; all assertions passed. In 571 of those states the new coefficient cap is strictly less than E(r,s). There were 9,870 nonmaximal witness states with a backbone factor having positive J+; they illustrate why maximality cannot be omitted. These are state counts, not different integers or proof obligations. The gap (7) passed all the maximal/nonempty-maximal states. The tests are regression evidence, not substitutes for the proofs.

First screen the hard exteriors A=1,2 for each historical target, using XXXIII's exact same coarse domain and inherited lower core sizes (12,20,24,29). Counts below compare XXXIII, (1)+(4), and (7). Q=(2^141−1)/7.

| Target | XXXIII | Base refinement | Gap refinement | Removed by both |
|---|---:|---:|---:|---:|
| 2^141 | 9892 | 9317 | 9284 | 608 |
| Q | 7527 | 7076 | 7038 | 489 |
| Q−1 | 6615 | 6177 | 6146 | 469 |
| Q−2 | 5585 | 5172 | 5139 | 446 |
| total | 29619 | 27742 | 27607 | 2012 |

In a separate complete rerun of the base refinement on all 30 coarse growth exteriors of Q−2, 40,534 previously surviving resource tuples fell to 20,614 (19,920 removed, 644 additional fully removed exterior/core-size pairs). No additional whole exterior eliminated. The full gap-refinement run on all Q−2 exteriors exceeded the execution limit; only its A=1,2 results above are claimed. These Q−2 tests are retrospective structural benchmarks: the 14:30 audit reports v30 already proved the needed unrestricted bound C(Q−2)>=273 and the additive-root bound C_+(Q−1)>=274. The remaining Q−1 product branch is the current unit-branch bottleneck. Do not present these historical resource reductions as new certificate closures.

### New application to the current full odd-core atom
Let R0=(Q−1)/72=5530938789318110898198342825557629341761. The 14:30 audit identifies C_+(R0)>=262 as one of eleven full-odd-support product-root demands, with disallowed leaf budget 261 and 17 remaining modular-screen exteriors {1,...,16,18}. An additive-root saving display has a noncanonical root; the XXXI W charge for its output is at least c. Thus for J the maximum core,

    36 R0^2 <= 25 * 2^(261−3J) * 9^J.

This exact comparison yields J>=22. All 17 listed exteriors are <3^22, so the nonempty child maximum applies. Run the new filter on all 17, not on unreported deeper v30 rows. Results:

| Domain | XXXIII | Base | Gap | Removed |
|---|---:|---:|---:|---:|
| 17 modular-surviving exteriors of R0 | 44694 | 24259 | 23697 | 20997 |

This is a 46.98% reduction relative to XXXIII in this specific resource-tuple workload, with 336 fully eliminated exterior/core-size pairs (330 base + 6 gap). No entire exterior eliminated. For A=1 the counts are 3140->2957->2944; for A=2 they are 3083->2847->2829. The exact new C_+(R0) target is not closed. This structural method is a factorization-free filter, not a certificate for all product-root paths of Q−1. The other ten full-core demands and split-odd-support cases remain outside this run.

Reproduction: `python core_backbone_check.py` tests the two smallest exteriors for the four historical targets; `--q2-only --all-q2 --base-only` reproduces the complete Q−2 base screen; `--odd-only` reproduces the 17 current odd-core tests. The companion log consolidates completed tool outputs; full Q−2 gap and full historical four-target runs timed out and are not reported as successes. All accepted integer arithmetic is exact. No timing comparison or DAG integration performed. No publication priority claim; internal novelty compared only with read/searchable project notes.

## 6. Conceptual consequence and next step
The leading backbone is not an unconstrained residual expression. Maximum-core selection forces it into a product of nontrivial optimal factors with no nonempty ternary links; the only exceptional efficient factors are isolated canonical threes, each requiring a private discarded branch (except the single-witness case). Near the numerical upper boundary the leading coefficient is forced into an explicit smooth sequence determined by the witness size. This is a connection between geometric maximality and arithmetic discreteness, stronger than merely bounding a by integer-break growth.

Next: classify the J=0 factors in increasing bands of the squared ratio V^2/2^L. The first band already separates products of twos from the sharp 25/32 penalty. Multiple noncanonical additions yield successive factors (25/32)^B, and the sharper non-five charge of XXXI yields an additional distinction. An exact catalogue of the first few bands would replace the large nonspecial interval (7) by a union of sparse coefficient families plus a lower residual interval. Need to prove catalogue completeness and count actual noncanonical gates, not count overlapping charges again. Also use actual v30 residual obligations rather than treating historical Q−2 resource states as unsolved targets.

Internal provenance: XXXI large ternary links and deletion-defect; XXXII residual skeleton; XXXIII leading coefficient resource splitting; 14:30 CT exponent-141 odd-core demands; v29 interval and residual audit. Prior notes preserved. The correction to the r>=2s condition applies under the reduced witnessed setting; arbitrary compatible-marking expressions with unit products may violate it.

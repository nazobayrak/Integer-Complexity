# Chapter XXXII — Exact residual skeletons and arithmetic core projection
Continuation of XXXI (large ternary links). Reviewed Drive's v29 frontier update and interval-carry and nonlinear pruning notes. The reported equality frontier remains 140; v29 reports certified factorizations of both Q−1 and Q−2 but not the required unrestricted complexity labels. Earlier S-unit and correction-forest work already establishes sparse positive expansions and antichain parameterizations; those are not claimed as new here. This chapter derives an exact inverse parameterization from *link witnesses*, a sharp residual coefficient envelope, and a digit-based upper-core sieve. No new exponent or whole exterior is excluded.

## 1. Exact projection onto a residual formula
Use the cograph convention: + is graph join, multiplication disjoint union, literal one a vertex. The numerical value equals the number of maximal independent sets (MIS). Fix an independent face S for which G−N[S] is exactly a disjoint union of J triangles K3. Put L=number of leaves, R=L−3J, s=|S|. We allow arbitrary positive read-once formulas in this structural theorem, not just optimal ones. If S is empty then R=0 and the formula is a product of triangles; handle this case separately. Otherwise R≥s≥1.

Each surviving triangle is a whole original value-three addition subtree: at a product the link splits, at a sum with nonempty S the link comes from only the selected child, and a sum with empty S that itself is a disjoint union of triangles is necessarily one triangle. Induction proves the assertion. Compress these J disjoint original subtrees to copies of a variable x, leaving all other literal ones as constants. The resulting polynomial F(x) has nonnegative integer coefficients, F(3)=n, degree exactly J (the witness S extends with one vertex of every surviving triangle).

**Projection theorem.** There is an ordinary residual formula H on exactly R literal leaves with S a maximal independent set, such that F(1)=V(H). In particular C(F(1))≤R when R>0. To construct H, replace every selected triangle by an omitted multiplicative unit and contract the resulting product edges. No sum loses an entire child unless it was itself a compressed triangle: at a sum visited by the S-conditioned restriction, a nonempty S in the sum lies in one child, which therefore retains at least one residual leaf, and the opposite child contains no selected triangles. Sums inside discarded branches are unchanged. At a product visited by the S-conditioned restriction, any child with no S must consist entirely of selected triangles, or there would be other surviving vertices in the link. Products inside discarded branches are unchanged. Thus deleting empty product factors is legal and no residual leaf is deleted. The graph of H is the induced graph on the residual vertices. Since G−N[S] consists only of selected triangles, S dominates every other residual vertex and is maximal in H. This proves the theorem, including the unit residual H=1. Empty H is reserved for R=0.

The original maximal independent sets restrict to maximal independent sets U of H: induction at sums uses the preserved two nonempty residual children, while at products the restriction of a pure triangle factor is empty. Conversely, for a maximal independent set U of H, one must choose one vertex of every selected triangle compatible with U, and none of the others. The selected triangles are pairwise nonadjacent and each has identical external neighbors for its three vertices. These choices give every original maximal independent set extending U. Define D(v) as the set of selected triangles adjacent to residual vertex v. Then

    F(x)= sum_{U in MIS(H)} x^{J−|union_{v in U} D(v)|}.              (1)

This is an exact coefficient-counting formula, not a numerical defect approximation. In particular F(1)=|MIS(H)|, and U=S contributes to degree J. Every coefficient counts a disjoint class of maximal independent sets of the residual graph. The nonempty D(v) sets form a laminar family: a residual leaf can be in the opposite child of at most one sum whose other child contains selected triangles. After the path to the root enters a subtree containing a selected triangle, no later sum on this path can have selected triangles in both children, since the selected triangles are mutually compatible. Therefore D(v) is the set of selected triangles in one subtree; subtree sets are disjoint or nested.

## 2. Exact inverse residual-skeleton catalogue
Fix an ordered binary residual formula H with R leaves and a specified maximal independent set S of cardinality s. Call a node active if its leaves intersect S. At a product both children are active whenever the product is active, since a maximal independent set in a disjoint union meets both nonempty components; at an active addition exactly one child is active. Delete edges out of addition gates and keep product-connected regions. Among regions meeting S, choose the root region and one region rooted at the active child of each active addition. There are exactly q+1 such regions, where q is the number of active additions. Their visit events on MIS(H) are the full root event and the event that U meets the leaf set of that active child. Along product edges the parent and child are visited together. Each active addition has a disjoint nonempty discarded subtree, disjoint from S. Hence q≤R−s.

Choose arbitrary nonnegative integers e_0,...,e_q, sum J. In each region insert a product factor 3^e at its root (omit e=0), using e separate canonical triangles. All inserted triangles are compatible with S: an addition on an insertion's ancestral path always has S in the same branch. Conditioning on S deletes all other residual vertices and leaves exactly these J triangles. Insertion uses exactly R+3J leaves. Conversely, the projection theorem shows that every formula with this link witness is obtained up to reassociation of products and the choice of placement within a product region: every removed triangle can be placed back along an active residual edge, or grouped into the root region. No triangle can lie in a discarded branch of an active sum. Grouping into region roots preserves every monomial's presence/absence pattern and the leaf count. This is a value- and resource-preserving representation, not a claim of unique recovery of the original binary tree.

Let I_i(U)=1 when U visits region i. Exact evaluation is

    n = sum_{U in MIS(H)} 3^{sum_i e_i I_i(U)}.                      (2)

There is a monomial visiting all regions (U=S), and another visiting only the root: recursively choose the opposite branch at every first active addition encountered and combine choices at products. Thus the smallest exponent of an expanded term is e_0 and the largest is J. For 3-free n, e_0=0 is necessary; it is not sufficient because of carries. Formula (2) has no optimality assumption. Conversely every such exponent assignment is constructive. In a lower-bound search it is still necessary to restrict to the correct cost, root and optimality hypotheses; using a superset is safe for rejection only.

Counting corollary: the number of distinct numerical values with fixed R,J,s and a link witness is at most

    Catalan(R−1) * 2^(R−1) * binom(R,s) * binom(J+R−s,R−s).

Indeed there are that many ordered residual tree shapes, gate labelings and potential witness sets before checking maximal independence; the exponent-vector count is bounded by weak compositions into R−s+1 regions. If J>0 and n is 3-free, the final binomial can be reduced to binom(J+R−s−1,R−s−1) when R>s (if R=s no such value). This gives an exact finite family of polynomial-in-J searches for fixed residual size, independent of the number of ternary blocks. It is an alternative geometric catalogue, not a faster replacement for Altman's proven low-defect catalogues or the existing DAG. R may be large. The original correction-forest parameterization is similar but uses retained value branches; the new catalogue is indexed by actual residual graph and a maximal face, and proves an inverse realization for every such region assignment.

## 3. Sharp coefficient-mass bound at fixed witness size
Let M(r) be the standard integer-break maximum for r≥1 leaves (M(1)=1,M(2)=2,M(3)=3,M(4)=4, thereafter the balanced 3/2/4 rule), and M(0)=0 for an omitted summand. Define E(0,0)=1, E(R,0)=0 for R>0, and for 1≤s≤R,

    E(R,s) = max_{r_1+...+r_s=R, r_i≥1} prod_i [1+M(r_i−1)].       (3)

**Sharp envelope theorem.** E(R,s) is the exact maximum number of maximal independent sets in an R-leaf arithmetic cograph having a specified maximal independent set of size s. Proof by induction. A product concatenates the partitions of its children (a maximal independent set intersects both nonempty components). At a sum the specified face lies in one child A. If its bound comes from parts r_i, absorb all r_B leaves of the other child into any one part r_i. The integer-break maximum satisfies M(u+v)≥M(u)+M(v) for u,v≥1 by addition, with the same inequality when u=0 by convention. The resulting product increases by at least M(r_B), since all remaining factors are ≥1. This bounds V(A)+V(B). The leaf is the base. For sharpness construct a product of s blocks, each a distinguished literal 1 plus a maximum-value formula on r_i−1 leaves, or a literal alone when r_i=1. The distinguished literals form a maximal face and the value equals (3). This is sharp over arbitrary displays, not necessarily optimal displays.

By projection,

    sum_j [x^j] F(x)=F(1) ≤ E(R,s) ≤ M(R)   (R>0).                 (4)

The coefficient bound is exact as an envelope: attach 3^J as an outer product to the extremizer for E, giving F(x)=E(R,s)x^J. Also for real t≥1, F(t)≤t^J E(R,s), sharp by the same example. For a constrained additive root with R>0, s≥1, every selected triangle lies in the witness-bearing child. If the other child uses r≥1 leaves, then

    n≤3^J E(R−r,s)+M(r),    1≤r≤R−s.                              (5)

Maximizing over r gives the exact sharp envelope for a root-additive display with a witnessed core of J triples: take a product of the triples and an extremizing residual formula on R−r leaves, and add a maximum formula on r leaves. Omit empty ternary products. This need not be a maximal core of that extremizer and no optimality is asserted. The recurrence E(R,s)=max_i (1+M(i−1))E(R−i,s−1) enables exact table construction in O(R^3) arithmetic operations for all s and R up to a cap. For an optimal nonleaf tree, XXXI also proves R≥2s for its witnessed core. Do not identify s with tau or assume a maximum-core witness minimizes the ternary-facet link size.

## 4. Arithmetic upper-core sieve from truncated ternary digits
For positive n let

    sigma_J(n)=floor(n/3^J)+s_3(n mod 3^J).

This is the exact minimum total coefficient mass of any nonnegative integral polynomial of degree at most J evaluated at 3 to give n. Carry each coefficient at levels <J into the next level until all those coefficients are in {0,1,2}; every carry reduces mass by 2. The final degree-J coefficient is the quotient. Conversely that truncated ternary representation attains the minimum. Consequently any witnessed core satisfies

    sigma_J(n) ≤ E(R,s).                                           (6)

Unlike n≤3^J E, (6) accounts for the cost of the lower ternary digits in coefficient mass. Parity also forces F(1)≡sigma_J(n)≡n mod 2. For an additive root of n with exterior A and exact cost C(A), if 3^J>A, all J selected triples must lie in the other child, with a nonempty witness. Then with actual L,

    sigma_J(n−A) ≤ E(L−C(A)−3J,s),    1≤s≤(L−C(A)−3J)/2,         (7)

where the witness bound uses optimality of that child. Its value >1 in the applications. This is an upper-core restriction, to combine with the XXXI lower bound on J. Monotonicity of E in R for fixed s makes testing at a cost cap sound for lower costs as well. For an unknown exterior of cost r, use min sigma_J(b) over b in [max(1,n−M(r)),n−1]. This minimum is inexpensive and exact: if both interval endpoints have the same quotient by 3^J, minimize digit sum over the remaining suffix interval; otherwise compare the minimum in the initial partial block to the next quotient with zero suffix. For suffix intervals, recursively strip common leading digits. If leading digits differ, compare the initial partial block to the next leading digit followed by zeros. All arithmetic is integer. Root constraints are still separate from unrestricted claims.

Example of strict gain: take n=17,J=2,R=2,s=1: 9 E(2,1)=18≥17, but sigma_2(17)=1+s_3(8)=5>2. Thus an upper core with those resources is ruled out even though the size envelope accepts it. This is a hypothetical resource state, not an optimal display of 17.

## 5. Fresh regression and finite-frontier application
`core_projection_check.py` was executed. Exact C through 300 by all positive sum and proper factor pairs. Enumerate every normalized optimal (J,s,coefficient polynomial) state for each n, not just maximum J or a single optimum. All 3359 nonleaf states and 1412 root transitions passed; E<M on 1978 states (strict coefficient-cap improvement, not distinct integers). Independently compute exact attainable maxima for all 171 pairs through 18 leaves by arbitrary formula recursion: every result equals E. Test the interval digit minimizer on 10000 seeded random intervals against direct enumeration. Check inverse residual skeleton by exhaustive original-formula DP including nonoptimal formulas, independently enumerating residual trees, their actual maximal independent sets, and exponent insertions. All 63 attainable-value sets at R≤6,J≤2,1≤s≤R matched, 63423 insertion assignments. Pure R=0 is handled separately by the theorem. These are regression tests, not substitutes for proofs.

Use the previously proved XXXI J lower caps (12,20,24,29) at disallowed budgets (281,274,273,272) for N=2^141,Q=(N−1)/7,Q−1,Q−2. The N additive-root premise is conditional on the reported equality through 140. The latter two labels remain unrestricted obligations; only their additive branches are screened in the next table. Generate growth exteriors by the exact integer-break width cap and exact small costs; these are intentionally weaker screens than v29, not its surviving proof obligations. For each exterior A, all selected core triples lie in the large side because A<3^J_min. Enumerate (A,J,s) at the exact cap, compare (5) for the fixed exterior with (7).

| Target | Growth exteriors | States after size envelope | After digit-mass envelope | (A,J) pairs completely removed |
|---|---:|---:|---:|---:|
| N |114|304506|303006|441|
| Q |60|133008|132036|257|
| Q−1 |44|82222|81549|192|
| Q−2 |30|53431|52945|126|

These are candidate resource tuples, not formulas, not independent proof obligations, and not the latest DAG survivors. No entire exterior was excluded. For Q with exterior 1 or 2, J=87 is ruled out; for Q−2 with exterior 2, J=86 and 87 are ruled out. Across four screens 3631 resource tuples and 1016 (A,J) pairs disappear. These reductions are modest and are most useful when a separate argument forces a large core. At present the lower J bounds remain too weak to contradict the upper ones. No large certificate replay or engine speed comparison was run. The tests do not close either remaining Q residual. The current v29 archive is not overwritten.

## 6. Research direction
Use the exact inverse catalogue for a high-core tail: enumerate residual H and witness S, then solve the regional exponent equation (2) using the existing interval-carry and inverse-quotient sieves. For targets coprime to 3, enforce e_0=0 and nonzero constant-term residue; merge equivalent region visit patterns, use budget on R and s before creating exponents. A complete search with correct root semantics in a small-R tail would prove a stronger upper bound on J without factoring large residuals. Need a separate proof if restricting H to optimal or reduced displays: the projection can introduce unit products and need not itself be optimal. Do not silently discard them. Worst-case residual size can be large and this is not a complete efficient general algorithm. No literature priority claim.

Internal pointers: ternary-link-core-XXXI-2026-12-13.md; normalized-link-budget-XXX-2026-12-13.md; DAG-v29-interval-and-residual-audit-2026-12-13.md; interval-carry-and-quotient-sieves-2026-12-13.md; mixed-derivative-pruning-obstructions-2026-12-13.md; earlier ternary-carry-width-and-stability and order–defect research. This update preserves previous files.

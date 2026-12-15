# Prime-resource geometry — consolidated research checkpoint
Integer Complexity — Research and Algorithms

This is the current reading guide and proof-scope audit for the prime-resource branch, extending `recursive-arithmetic-geometry-XVII-2026-12-12.md`. It supersedes redundant summaries and the earlier matching-transfer proof as a recommended route, not the original evidence. Historical proofs, programs and logs are retained. No new ordinary smooth-power lower bound or dyadic verification range is claimed.

## 1. Keep the optimization problems separate
For a read-once positive +/× formula T, L(T) is its supplied number of ones, V(T) its value, and c_T(I) the number of support monomials containing the selected leaf set I. Let

- U_p(T,w)=min_I [w(I)+v_p(c_T(I))], with v_p(0)=infinity; weights may be real and nonnegative.
- D_p(T,w)=min_{I:p∤c_T(I)} w(I), the homogeneous depth; U_p≤D_p.
- r_p(T)=U_p(T,1)=D_p(T,1), using the previously proved unit-weight depth recurrence.
- B_P={c≥0: sum c_p D_p(T,w)≤sum w_i for every T,w}; W_P={c≥0: sum c_p r_p(T)≤L(T) for every T}.
- M_R and M_Z minimize weighted expenditure subject to U≥x, for real and integral nonnegative leaf weights respectively. G_P(x) minimizes L subject to r≥x with free numerical endpoint. R_P(x) minimizes L subject to exact endpoint prod p^x_p and r=x. G and R have integer exponent domains. Use the formal empty product at x=0.
- m(Q)=min C(n) over positive multiples of b_Q=prod_{p in Q}p; m(empty)=0 for allocation only. C is ordinary integer complexity, with C(1)=1.

In general B_P⊆W_P, and for integral demands M_R≤M_Z≤G_P≤R_P. These inclusions are not asserted equal. Unit squarefree demand gives M_Z(1_Q)=G_P(1_Q)=m(Q): zero-cost conditioning preserves divisibility in every nonempty fiber, and a fiber has a positive expression using at most the number of positive-weight leaves. The bound also works for a general integral vector x as M_Z(x)≥min_{prod p^x_p|n} C(n), but equality need not follow. Use the [canonical robust recurrence](joint-prime-robustness-and-finite-core-audit.md#2-prime-adic-perturbation-theorem-proved).

## 2. Preferred general theorem: squarefree transfer
Let E(k) denote the exact maximum value from k ones, E(0)=0. For each nonempty Q⊆P use squarefree block cost m(Q). Let H_Z(x) be minimum integer covering allocation cost using these blocks, and H_R(x) the fractional relaxation. Exact allocation is equivalent to covering since m is monotone and surplus coordinates can be removed. H_Z(1_Q)=m(Q), by multiplying block witnesses for the lower bound and taking the Q block for the upper bound.

**Sufficient criterion (ST).** For every p∈P and nonempty Q⊆P\{p}, require at least one of

    m(Q) ≤ 2m({p}),  or  b_Q p² > 2 E(m(Q)−1).

Then G=H_Z on all integral demands, W_P={c≥0: sum_{p∈Q} c_p≤m(Q) for every nonempty Q}, and the homogenized uniform cost g=H_R. If C(b_Q)=m(Q) for every Q, R=G as well. This result does not require a small integrality gap. It is sufficient, not necessary, and does not prove B_P=W_P.

**Canonical proof.** See [Squarefree transfer, §2](prime-hypergraph-transfer.md#2-general-squarefree-transfer-theorem--no-lp-gap-hypothesis) for the minimal-violation induction, squarefree allocation equivalence, LP duality, and exact endpoint condition. Its crucial bound is that a violating additive block has both child costs at most m(Q)−1; (ST) rules out any inherited coordinate x_p≥2. The checkpoint's repeated derivation is [retained in the historical snapshot](https://github.com/nazobayrak/Integer-Complexity/blob/0225bc677a29e6a9ca98a00c72be33dd1b839c59/arithmetic-trees/prime-resource-checkpoint.md). The independent six-prime ST recheck and other verification details below are not subsumed by that proof.

[Born-subset catalogue, §1](prime-hypergraph-transfer.md#1-unconditional-finite-catalogue-improvement): each child costs ≤m(Q), the block ≤2m(Q), and b_Q prod p^x_p≤2E(m(Q)). Only free-endpoint optimal blocks are covered.

## 3. Exact systems (read in this order)

### A. Genuine three-prime interaction, {2,7,29}
[Proof and certificates](../arithmetic-trees/prime-compatibility-nonflag.md).
Every pair is fully compatible at individual costs (2,6,11), but 406=1+5·3^4 costs 18 rather than 19. The arbitrary-weight body B is the box cut by sum c≤18. Exact universal cost 2a+6b+11c−min(a,b,c) for real or integral demand in the corresponding domain, with R equal on integral demands. This disproves flag-complex compatibility; it is not a proof of unrestricted coalition sufficiency. Certificate source: [triple](https://drive.google.com/file/d/1i3LzhVfn0tPQT1xlNwMFKi7e17MDB1T4/view), [pair](https://drive.google.com/file/d/1mitvbcazhkWjlIF0y1TEdmHJwslwpRT6/view), [log](https://drive.google.com/file/d/1Q0ZzygT_iuBGiI_3WP5z6Sm4Pnq-n8Em/view).

### B. Fractional triangle, {2,23,41}
[Proof](../arithmetic-trees/prime-fractional-compatibility.md). Singleton costs (2,11,12); pair blocks 46,82,943 cost 12,13,22. Arbitrary-weight B is the box intersected with the three pair-sum bounds. Fractional maximal vertex (3,21,23)/2 certified with capacity-two witness packing. For S=a+b+c and H=max(a,b,c), baseline B0=2a+11b+12c, M_R=B0−min(S/2,S−H); M_Z=G=R=B0−min(floor(S/2),S−H) on integral demands. Exact gap 1/2 iff S odd and 2H<S. Unit coalition costs are not submodular. [Capacity verifier](https://drive.google.com/file/d/1nCwsAOpTERCV5cQGu5yHTozAbwnI4juG/view), [exact costs](https://drive.google.com/file/d/1Ws5Dnyy1uGnFUzT-6lZt1wgaPDbNHf2p/view), [log](https://drive.google.com/file/d/1jHBL64CHxHXRGC5NWmkXtAA7L0EJdBkg/view).

### C. Six-prime nonnormality and complete matching model, {5,7,11,31,103,443}
[Original hole](../arithmetic-trees/precision-nonnormality.md), [complete classification](../arithmetic-trees/six-prime-matching-normalization.md). N=544582115, C(N)=m(P)=62, six pair blocks cost 122 at N². Thus M_Z(1)=62, M_R(1)≤61, and h=(1,1,1,1,1,1,61) is missing but 2h attainable for uniform, exact fully robust, ordinary endpoint and integral weighted budget monoids. Only the uniform/fully robust monoids are fully classified below.

Singleton costs (5,6,8,11,15,20). Pairs (5,11),(5,443),(11,443),(7,31),(7,103),(31,103),(103,443) cost 12,23,26,16,20,25,34. All 63 m(Q)=C(b_Q) equal disjoint matching costs, established by prior 159 exclusions. **New integration check in this update:** all 186 ST cases pass (74 by first alternative, 112 by second, no failures), using exact integer E recurrence and the archived subset-cost table reconstructed by matching. Thus the new squarefree transfer theorem now directly proves G=R=integer matching cost here, superseding the older argument that required the ≤1 rounding gap and the 16 vertex growth checks. Those older checks remain independently useful for tight-block rigidity.

c*=(9,11,15,21,29,37)/2 supports the two separate triangle face. G(k1)=R(k1)=61k+[k odd]. For S={(x,L):G(x)≤L}, holes are exactly h+S0, where S0 is the free monoid on six triangle edge budget vectors (bridge excluded); equivalently both triangles balanced with odd totals, budget L=c*.x. Each hole has index two. The normalization is k[S][X^h], quotient is k[S0] shifted by h, conductor is the height-one monomial prime of strictly positive slack L−c*.x. The face polynomial ring itself is normal in its intrinsic fraction field; the holes are relative to the full ambient lattice. Budget-graded quotient series z^61 / prod_{e triangle edges}(1−z^{cost(e)}). No assertion that B_P=W_P or that M_Z(k1)=G(k1) for k>1; the equal-demand slope 61 is exact for g, not yet for arbitrary-weight M_R. [Matching check](https://drive.google.com/file/d/1wuiRQTkEFn_WX3NFZbTdpjbx3LFfsfWf/view), [independent exclusion](https://drive.google.com/file/d/1wMt5X7KSNpZCl2Vd6F_h0EbmKJQa4-Zt/view), [log](https://drive.google.com/file/d/13pMvIqEyqMgTgEqxdUAQbIl1A1_9UFMq/view).

### D. Denominator-three hypergraph, {5,11,29,47}
[Proof](../arithmetic-trees/prime-hypergraph-transfer.md). Singleton costs (5,8,11,13); pair blocks 55,145,235,517 costs 12,15,17,20; triple 14993 costs 30. All 15 m(Q)=C(b_Q) and all 28 ST cases verified. Let (a,b,c,d) be demands, Y=b+c+d, u=min(b,d), m=min(b,c,d). Exact G=R=5a+8b+11c+13d−K, with K=min(Y,a+u+m,floor((a+Y+m)/2),floor((a+2Y)/3)). The extra pair 11–47 is essential in the general formula; do not silently replace the system by a pure star. The fractional relaxation drops floors, yielding G=ceil(g) and normality. Vertex (14,22,31,37)/3 is genuinely fractional. G(k1)=R(k1)=ceil(104k/3), error (k mod 3)/3, and C(74965³)≤104<3C(74965)=105. No arbitrary-weight lower bound is established. [Python](https://drive.google.com/file/d/1Wy5Nzt4eACxfrEPcF3xFGlxS13VWaFXI/view), [C++](https://drive.google.com/file/d/1pPtg3tXB7RVcEdPGhPbQ78ELhcXz97sX/view), [log](https://drive.google.com/file/d/1VV30nRlUk6nWnHkhP8rddnzbE5OVvXUY/view).

## Common packing and valuation-price interfaces

The nonflag and fractional triangle certificates are instances of the same [shared-capacity witness induction](prime-fractional-compatibility.md#1-main-theorem-finite-computer-assisted-proof). Per-leaf capacity q=1 certifies integral simultaneous disjoint witnesses; q>1 certifies rational coefficients u/q after dividing the total leaf expenditure by q. A stationary downward-closed residue automaton is sufficient for universal validity, not claimed necessary. The nonflag example disproves pairwise-to-joint compatibility; the fractional example disproves generation of B_P by integral coefficients. Neither settles the general coalition body.

For fixed product menus, the [full-dimensional tight-cone theorem](general-two-prime-cost-cones/README.md#canonical-full-dimensional-tight-cone-theorem) gives a separate exact covering-price interface in arbitrary finite dimension k. If k independent menu atoms v_j are tight for a common nonnegative support λ, use the quotient Z^k/(sum Z v_j) with reduced lengths c−λ·d and formal negative-unit slack steps. Let L_r be shortest distance and z_r the signed displacement of a shortest path. Then H(q)>=λ·q+L_[q] everywhere, with equality on the shifted cones q−z_[q] in cone(v_1,...,v_k). This includes the one-prime threshold and two-prime result. Full rank is required for this finite-quotient argument; outside the certified domain, the bound need not be attainable.

Do not conflate this menu covering problem with the universal coefficient body B_P or W_P, or with the exact-equality catalogue for R_P. The [fully robust integer program](robustness-facets-and-fully-robust-complexity.md#4-fully-robust-smooth-complexity-finite-integer-program-without-a-slack-bound) requires A z=x, not A z>=x. Its LP dual can be signed; negative-unit slack would change the feasible set. Squarefree transfer is a separate sufficient theorem identifying G with a particular covering menu; only after verifying its hypotheses can menu prices be applied to unrestricted unit-weight robust trees.

Pruning: the nonflag certificate now invokes the general shared-capacity induction, and the one-prime residue proof invokes the full-dimensional cone theorem. Their finite replay counts, algorithmic bounds, and unique examples are retained. The generalized cone statement follows symbolically by the same shortest-path proof; no higher-dimensional numerical replay has been performed.

## 4. What to pursue next (no redundant branches)
1. Extend ST to weighted homogeneous depths or find an explicit separating example B_P≠W_P. Do not assume that integral uniform witness counts prove arbitrary real weighted bounds. Use capacity-q network certificates on small candidate faces, and look for a general rounding/transfer principle.
2. Find a true non-subset facet of W_P or B_P. Use bounded inherited signatures from the catalogue theorem when ST fails, then construct an actual violating formula; failure of a sufficient test is not a counterexample.
3. Seek genuinely higher saturation indices (≥3), not merely denominator-three dual vertices. The abstract star plus peripheral hyperedge model realizes arbitrary denominators but does not prove arithmetic realizability or nonnormality. For actual arithmetic systems, require an explicit missing integral point plus a multiple attainable, and exact exclusions.
4. Ordinary C remains a separate problem; precision lower bounds only control visible valuation. To apply these results to binary or mixed-power conjectures, a new bound on hidden valuation or an optimality theorem is necessary. Avoid rebranding precision equalities as ordinary complexity theorems.

## 5. Verification and corrections
Fresh execution in this update: `prime_hypergraph_certificate.py` passed 21 targeted exclusions, all 28 ST cases and 6561 allocation checks; `prime_fractional_gap_check.py` passed its seven minimum-multiple and 1331 allocation checks. `six_prime_ST_recheck.py` (new short integration script) passed 186 cases using the prior certified subset costs. The exact targeted feasibility recurrence was inspected: product roots use all proper factor pairs and feasible budget splits; sums use all budget splits up to symmetry and every value split allowed by E. Multiplication by one may be removed. Previous logs for the expensive six-prime exclusions and witness automata were read; those expensive runs were not independently repeated in this consolidation. The new ST replay is conditional on the already certified subset-cost table, not a fresh ordinary-complexity computation for all 63 subsets.

Historical notes are preserved as evidence, not duplicated here. Publication priority, formal proof-assistant checking, and unrelated research branches were not audited in this update.

# Digit-sensitive contextual averaging and exact cut optimization

**13 December 2026 — continuation of contextual descent.** Symbolic theorems with independent small-case reconstruction tests. No new exponent certificate, general power conjecture proof, or literature-priority claim.

## 1. Synchronization and nonredundancy

The Drive research-notes folder was reread. Its latest relevant items include `interval-carry-and-quotient-sieves-2026-12-13.md`, `central-gap-carrier-mass-continuation-2026-12-12.md`, and the three overlapping contextual-partition notes. The v28 consolidation records pure equality through 140 and an unresolved exponent 141, with the unit-branch residuals C(Q−1)≥274 and C(Q−2)≥273 for Q=(2^141−1)/7. These are archive-reported obligations; no historical large certificate was replayed here. The present note advances constructive descent, not the inverse-carry catalogue verifier. The latter concerns exponent specializations of low-defect templates and should not be conflated with these affine expression edits.

The previous cyclic averaging theorem charged every frozen context in each of q separate constructions. The central-gap note charges a context only when a retained carrier belongs to its support. Combining these already improves that theorem. The new observation below is stricter: even when a fragment belongs to a context's support, the fragment may be constructed entirely **above** that multiplier. Its actual use is determined by an exact radix threshold. This produces a closed formula for expected context expenditure, including carriers longer than the target, and a dynamic program optimizing all complete cuts of a fixed binary display. The three historical contextual notes remain intact. This is a targeted comparison, not an exhaustive audit of all Drive documents.

Source pointers (internal):
- Previous cyclic note: https://drive.google.com/file/d/1hO2Zeoop-95kZ-6J0ggOriWx394Cl4Zj/view
- Central gaps and carrier mass: https://drive.google.com/file/d/1S6mR5jN6C0BvfS9vx8Ez81yU-vdZKjF3/view
- Contextual carry/multipartition: https://drive.google.com/file/d/1iDWcsgx_MiZkYIdIw_w-pDieXnG5LzlF/view
- Consolidated v28 audit: https://drive.google.com/file/d/1IobZald_cW50GkiRsnlqrLe5Z37gwym3/view
- Interval carry and quotient sieves: https://drive.google.com/file/d/1m_X_Uo_P6BJ65buXUbZLxHKR0gk6NBgi/view

## 2. Setup and a constructive rule

C(n) is ordinary literal-one complexity, C_0(0)=0, C_0(n)=C(n) for n>0. Take a reduced positive read-once expression T of value N and displayed cost L. A complete affine leaf cut follows both children at sums and one child at products, freezing the other. Choose a depth-first order of active leaves. Their weights w_i are products of the frozen sibling values on their paths and sum to N. Freeze each subtree at its displayed cost, not a shared-subexpression cost. The frozen contexts are indexed by j. At a particular active product gate, write b_j≥2 for the frozen multiplier, τ_j for its leaf cost, u_j for the product of frozen multipliers strictly above that gate, and W_j=u_j b_j. Let S_j be the sum of carrier weights of active leaves descending through that gate, and m_j their number. Their intervals are consecutive, each w_i is a multiple of W_j, and S_j=u_j V(the whole product gate). Distinct gates, even with equal values, are distinct contexts.

Fix H|N, 1≤H<N, q=N/H. Place the carrier intervals consecutively on the integer circle of length N. For each integer phase s=0,...,H−1, split into q bins of length H. Treat two disconnected pieces of one leaf in the same cyclic bin separately. A fragment of length d=w_i retains the original marked leaf at cost 1. A proper positive fragment d<w_i is represented by the greedy mixed-radix expansion along that leaf's path. At context j on the path its digit is

    a_j(d) = floor(d/u_j) mod b_j,   0≤a_j(d)<b_j.

Insert an expression for a_j(d) immediately ABOVE the product gate j, omitting zero. Its contribution to the endpoint is u_j a_j(d). All such contributions add, since the active skeleton is linear. If multiple digits are inserted at the same gate, add them, paying their costs separately; optimization may later improve this. Set all unused marked leaves to zero. Delete zero branches and never charge a frozen multiplier when its active child has value zero. This is a valid positive expression for each bin after deleting zeros. Unit simplifications can only lower the displayed cost. Each bin independently pays the frozen subtrees it uses; no sharing between bins is assumed.

## 3. Theorem A: exact context activation threshold and occupancy law

**Activation lemma.** For context j and a given bin, the constructive rule uses its frozen multiplier if and only if some fragment of a descending leaf has length d≥W_j.

Proof. A full marked leaf of weight w_i≥W_j uses all its ancestors. For a proper fragment, all digits at or above gate j together represent d mod W_j. Digits strictly below j represent the remaining nonnegative multiple of W_j. At least one such digit is nonzero precisely when d≥W_j. All insertions are positive, so different fragments cannot cancel in the active child. This proves the equivalence, including a fragment for which every digit is above j. QED.

For fixed j define U(N,H,S,W,m) as the number of integer bin-start positions x mod N for which some fragment within that context's support has length at least W, with S=S_j,W=W_j,m=m_j. Then

    U = 0                                  if H<W;
        S + m(H−2W+1)                     if W≤H<2W−1;
        min(N,S+H−2W+1)                   if H≥2W−1.                 (A)

**Proof.** If H<W the threshold is impossible. Otherwise a leaf interval [a,a+w) with w≥W meets a bin [x,x+H) in a connected fragment of length at least W exactly when a+W−H≤x≤a+w−W, with integer endpoints. Its interval of possible starts has length w+H−2W+1. Lift the circle to the integer line. For consecutive leaves the next start interval begins 2W−H integers after the previous end. If H<2W−1 the start intervals are disjoint, including across the support complement; summing gives the middle case. Otherwise they overlap or touch, so their union for the consecutive context support is a single integer interval of length S+H−2W+1; modulo N its size is capped at N. The lifted interval argument counts a cyclic bin that overlaps the same leaf twice only if one connected fragment meets the threshold. QED.

Each possible bin start occurs exactly once over all H phases and q bins. Thus the expected number of bins actually using j is U/H. The support-only occupancy is U(N,H,S,1,m)/H=min(N,S+H−1)/H. Formula (A) is never larger; it can be zero even when every bin intersects the context. The new saving is genuine: the inserted digit is above the omitted product, not an illicit division of a frozen factor.

## 4. Theorem B: exact averaged displayed-cost bound, with no carrier restriction

Let f_j(d)=C_0(floor(d/u_j) mod b_j), a periodic function of period W_j, and define μ(b)=sum_{a=0}^{b−1} C_0(a)/b and P_j(H)=sum_{d=0}^{H−1} f_j(d). In the support of j let l_j be the number of leaves w_i>H and Z_j the sum of those long weights. Then the sum of digit costs at j over every phase and every bin is exactly

    D_j = 2(S_j−Z_j) μ(b_j)
          + 2 l_j P_j(H)
          + [Z_j−l_j(H−1)] f_j(H).                                  (B)

Apply the [canonical cyclic fragment-counting lemma](cyclic-contextual-partition-lemmas.md#3-lemma-a--exact-cyclic-multiway-averaging), with digit price f_j in place of R and intact occurrences charged separately (not as digits). For a short carrier w, the partial-piece digit charge is 2 sum_(d=1)^(w-1) f_j(d)=2w μ(b_j), since w is a multiple of W_j and f_j(0)=0. For a long carrier the charge is 2P_j(H)+(w-H+1)f_j(H). Summing over the support gives (B), including H=1; least-counterexample applications use H>=2. This is a specialization of the same fragment count, not an independent counting theorem.

The prefix cost can be computed without enumerating H integers. For H=t W_j+r and r=u_j a+v with 0≤v<u_j,

    P_j(H) = t u_j sum_{i=0}^{b_j−1} C_0(i)
              + u_j sum_{i=0}^{a−1} C_0(i) + v C_0(a).                (C)

Let A_H be the sum of the intact marked-leaf charges over all phases,

    A_H = sum_{i:w_i≤H}(H−w_i+1).

Then the total accounting cost of the qH actual constructions is exactly

    K_H = A_H + sum_j [D_j + τ_j U(N,H,S_j,W_j,m_j)].                 (D)

It is an upper bound on the sum of their optimized costs (we have not merged same-gate digit contributions or simplified redundant units). Therefore for every positive expression and H|N,

    N C(H) ≤ K_H.                                                   (E)

The factor N here equals qH, not q. In particular at a hypothetical least dyadic failure N=2^k with cost 2k−e, use C(H)=2(k−h) when H=N/2^h≥2. If K_H<2N(k−h), at least one phase and bin has a legal saving construction of H, a contradiction. This is a sufficient exclusion certificate and not a characterization of all possible edits.

### Short-carrier corollary and relation to previous averaging

If all w_i≤H, then l_j=Z_j=0, A_H=m(H+1)−N. Write ν_j=U_j/H. Dividing (E) by N and using L=m+sum_j τ_j=2k−e gives

    (1−1/q)m + e−2h + 1−m/N
    + sum_j τ_j(1−U_j/N)
       ≤ (2/N) sum_j S_j μ(b_j).                                   (F)

The right side is exactly the earlier carrier-probability-weighted digit charge. Replacing U_j by min(N,S_j+H−1) recovers the support-aware inequality from the preceding discussion. Replacing U_j by N recovers the original cyclic bound. Hence (F) subsumes both on short carriers, with explicit legal edits. Formula (D) is the long-carrier version; it remains valid without the condition w_i≤H. The same formulas hold for a least mixed-power failure whenever H is a smaller nonunit smooth divisor and the known anchor cost is 2a'+3b'.

## 5. Theorem C: optimize over cuts using three exact state coordinates

Fix the original binary display T, N, H. For subtree X at incoming multiplier u, a cut of X has global carrier sum S=uV(X), independent of the cut. Keep its state (m,l,Z), where m is the number of leaves selected in the cut, l counts those whose global weight exceeds H, and Z is the total of those long weights. Let B_X(u;m,l,Z) be the minimum of (D) restricted to the intact charges and contexts *inside* X, with global u used for digit positions. Missing states are +infinity.

At a leaf:

    state = (1, 1_{u>H}, u 1_{u>H});
    B_leaf = max(0,H−u+1).

At X=A+B, take the min-plus convolution over the three coordinates, at common incoming multiplier u. At X=AB, consider both active choices. If A is active, set b=V(B), τ=L(B), and take each state of B_A(ub). Its coordinates are unchanged and its cost increases by

    2(S−Z)μ(b) + 2l P(H;u,b) + [Z−l(H−1)] f(H;u,b)
       + τ U(N,H,S,ub,m).

The other choice exchanges A,B. Take the minimum for matching states. At the root the minimum over states of B_T(1) is precisely min_cut K_H.

Proof: all node-local costs in (D) are functions solely of S,u and the three cut statistics, and additive children have disjoint support intervals and disjoint descendant contexts. Every cut is generated by the recursion, and every generated state has a genuine cut witness. Thus induction gives exact optimization. In the short-carrier case discard all l>0 states and track m only; S is known. Backpointers recover the optimizing cut. The number of states may be large; Z and u are numerical magnitudes, not logarithmic parameters. No polynomial-time bound in log N or practical speedup is asserted. Exact small-radix complexity sums or proven upper bounds are needed to evaluate prices; using upper bounds yields a sound, possibly weaker, exclusion test, not exact minimization of the optimal prices.

## 6. Independent regression and reconstructed constructions

`verify_digit_context_averaging.py` builds the exact C table through 300 by all positive sums and nontrivial factor pairs, samples two optimal displays per n=2,...,180 (seed 20261213), and samples a legal cut of each. For every proper positive divisor H, it enumerates all phases, every fragment, and every bin. It reconstructs the active arithmetic skeleton with explicit digit insertions, verifies the endpoint H and displayed cost at least C(H), and compares actual context usages and costs to (A)–(D). It also compares Theorem C to exhaustive complete-cut enumeration for n≤65.

Executed results:
- 1,582 optimal-tree cut/target cases, including 1,224 with H≥2;
- 3,087 context-usage identities checked;
- 1,546 strict improvements over support-only accounting (1,196 with H≥2);
- 438 DP/exhaustive-minimum comparisons;
- all assertions passed. These counts concern sampled cuts, not all optimal expressions. The improvements are in the specified averaged displayed-cost bound, not actual complexity or certificate runtime.

Small example: 4=(1+1)(1+1), H=2. Charging every context or charging only support intersection gives total expected cost 7 across two bins (the frozen context has full support); digit-sensitive use gives 5. The true minimum total is 4, so the improvement still does not prove this bound universally sharp. With N=178, H=2, a cut with two weights 89 and a frozen factor of cost 15 gives expected accounting 1513 under support-only charging, and 178 with the digit-sensitive rule. This is an extreme many-bin example, not evidence that the method excludes the difficult large-H cases. (The actual original displayed total in this example is 17.)

## 7. Open next step and limitations

The unresolved mathematical statement is that some cut and H yield a strict violation of (E) for every hypothetical optimal saving tree. The construction above does not establish that existence theorem. The main next strengthening is to combine digits inserted at a common gate BEFORE counting their complexity, potentially carrying the combined coefficient into deeper active positions, and to exploit the exact laminar support deletions from the central-gap note. This requires a new joint state or explicit local rounding algorithm; treating individual fragment prices as independent lower bounds would be invalid. The phase average is also weaker than searching the cheapest phase/bin. No candidate tree from the unresolved k=141 obligations has been reconstructed or excluded in this iteration. The inverse-carry sieve and divisor-DAG residuals remain separate computational priorities. Preserve the current proof boundaries and do not count these tests as exponent certification.

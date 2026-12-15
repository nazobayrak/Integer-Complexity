# Affine activation averaging: frozen-factor reuse, exact interval counts, and optimal-cut DP

13 December 2026 — continuation of `contextual-carry-and-multipartition-audit-2026-12-12.md`.

## 0. Synchronization and scope

Reviewed the previous contextual carry note (Drive ID 1iDWcsgx_MiZkYIdIw_w-pDieXnG5LzlF), central-gap-carrier-mass-continuation (1S6mR5jN6C0BvfS9vx8Ez81yU-vdZKjF3), and the recent interval-carry, nonlinear-pruning, normalized-link-budget, and prime-compatibility updates. The current archive reports equality through k=140; exponent 141 remains unresolved in the recent DAG audit, in particular the two unit-branch residual lower bounds C(Q−1)≥274 and C(Q−2)≥273, Q=(2^141−1)/7. This pass did not replay those certificates. The older contextual note's frontier k=134 is historical, not current. No literature priority claim is made. This note concerns legal affine edits, not unrestricted division or robustness.

The previous circular inequality was valid but charged every frozen factor in every output formula, even if the bin never uses that factor. This is unnecessary. We now prove an exact activation count for a concrete simultaneous digit-insertion construction and derive a dynamic program selecting the best complete affine cut for its averaged cost. This does not solve the arbitrary nonlinear pruning problem or prove a productive cut always exists.

## 1. Setup

Let T be a positive read-once formula of value N and supplied cost L; assume no multiplication by 1. Let q≥2 divide N and H=N/q. In a complete affine cut follow both children at sums and one child at products, freezing the other. Its m active literal leaves have weights w_i>0 summing to N; frozen subtrees X have values b_X≥2 and supplied costs ell_X. Thus L=m+sum_X ell_X. At an active node its context weight t is the product of frozen sibling values at multiplication ancestors. Put the leaves in the recursive left-to-right order, each occupying a contiguous integer interval of length w_i on the circle of circumference N. Every active subtree's leaves occupy a contiguous interval.

Assume every w_i≤H. This is automatic for q=2 in a reduced formula with N≥2: every literal has a sum parent, at that parent it contributes at most half, and additions above can only decrease its relative incidence. For q>2 restrict to cuts satisfying the condition. For each integer start z mod H partition the circle into q bins of length H. A leaf intersects at most two bins in positive length. Each full leaf in a bin is retained at cost one. A partial piece x of a leaf with weight W is expanded in its path mixed radices, using available prefix-product weights. Insert the digits at their corresponding active nodes; within each bin insertions add linearly. Set unused slots to zero and delete zero products and sums. We count frozen factors only if used by a nonzero contribution, and may ignore further simplifications (e.g. multiplication by 1), so the resulting supplied-cost estimate is an upper bound on the actual positive formula cost.

## 2. Activation-count theorem

For a frozen factor X at an active product node of context weight t and active child A of value a, define B=t*b_X, M=B*a. Every leaf in the active child has weight a positive multiple of B; their contiguous region has length M. Let m_X be their number. For any bin, X is required by the chosen digit construction if and only if at least one leaf-piece in its active child has size ≥B. Indeed all digits below that product have weight a multiple of B, and the mixed-radix expansion of a piece contains a nonzero digit at weight ≥B exactly when the piece is ≥B. A full retained leaf always meets this threshold. Insertions at ancestors do not use X. No other leaf uses X. This counts an occurrence of X, not a distinct numerical value.

**Theorem 1.** The number of integer bin starts modulo N for which X is activated is

    A_X = min(N, M+H−2B+1),         if H−2B+1≥0;
    A_X = M+m_X(H−2B+1),           if H−2B+1<0.

Hence the expected number of bins using X, over the H equally likely circular offsets, is h_X=A_X/H.

This is the short-carrier specialization of the [general digit-sensitive activation law, Theorem A](../contextual-descent/digit-sensitive-contextual-averaging.md#3-theorem-a-exact-context-activation-threshold-and-occupancy-law). Substitute S=M, W=B, m=m_X; B<=H follows from feasibility of a nonempty support with each weight a multiple of B and at most H. The two nonzero cases of that theorem give the displayed count, including circular wraparound. The original interval-union proof is [preserved at the input snapshot](https://github.com/nazobayrak/Integer-Complexity/blob/eea89a3b6f3890dcb24831a1927b7f48281f5c47/integer-complexity/affine-activation-averaging.md). Retain the following short-carrier simplification: it removes the descendant-cut statistic entirely and enables a scalar linear-node-count optimizer, unlike the general long-carrier DP.

When H−2B+1<0, B>H/2 and all child leaf weights are multiples of B at most H. They must equal B. Thus m_X=M/B=a, independent of the choice of feasible descendant cut. Consequently h_X is a function only of N,H,t,b_X,a, not of the detailed cut. Also h_X≤q; in fact h_X≤min(q,1+(M−1)/H), the latter bound from merely intersecting the whole region. This establishes two distinct improvements: omit inactive regions, then omit factors not reached by the actual digit precision. The latter can be strong even when M=N.

Example N=64,H=32, one frozen product factor with B=32,M=64 and two leaf weights 32. Only two bin starts activate the factor, so h_X=2/32 rather than 2. Every other offset has two short pieces repairable using smaller prefix weights without this factor. This example does not imply an improved complexity bound for all offsets.

## 3. Exact averaged supplied-cost estimate

Write C0(0)=0, C0(x)=C(x) for x>0, and S_b=sum_{u=0}^{b−1}C0(u), mu(b)=S_b/b. Any constructive upper bound U with U(0)=0 can replace C0 in these digit prices. Use the earlier digit calculation: the average total cost of the pieces of leaf i across all bins is 1+(2*w_i*sum_path mu(b)−(w_i−1))/H. (At an interior split each nonzero complementary piece is inserted; summing over the w_i−1 interior offsets gives the displayed expression.) Summing, and using sum_i w_i=N, gives the following.

**Theorem 2.** For every feasible complete affine cut,

    q C(H) ≤ E_total := (1+1/H)m − q
                         + sum_X [ 2 M_X mu(b_X)/H + ell_X h_X ].       (1)

Here M_X is the mass of the active child region and h_X is exactly Theorem 1. The right side is the exact mean of our supplied-cost estimates, not the exact complexity of the resulting bins. At least one bin has cost at most floor(E_total/q). This does not require optimality of T. It counts the same frozen occurrence at most once in each bin, including when several inserted digits use it. It never shares a frozen factor between distinct final formulas.

If T is a least smooth counterexample N with canonical budget K and saving e, and H≥2 lies in the same smooth family, put d=K−canonical_budget(H). Then C(H)=K−d and L=K−e. Substitution in (1) gives the strengthened multipartition constraint

    (q−1−1/H)m + q(e−d+1) + sum_X ell_X(q−h_X)
       ≤ (2/H) sum_X M_X mu(b_X).                                    (2)

In particular q=2 for a dyadic least counterexample, with P_X=M_X/N:

    (1−2/N)m+2e−2 + sum_X ell_X(2−h_X) ≤ 4 sum_X P_X mu(b_X).         (3)

The previous averaged obstruction is recovered by setting all h_X=2. The new extra term is nonnegative. Even the weaker intersection-only charge yields extra sum_X ell_X*max(0,1−2P_X+2/N). The exact h_X captures also the digit threshold B_X. Any strict violation excludes the displayed tree under minimality; there is no conclusion if the inequality holds.

Entropy coupling: for the same cut let p_i=w_i/N and H_2(p) its Shannon entropy in bits. Then log2 N=H_2(p)+sum_X P_X log2 b_X and e=2H_2(p)−m+sum_X(2P_X log2 b_X−ell_X) in the dyadic case. Equations (2)–(3) and this identity use the SAME occurrence weights; they are not statistically independent. Do not add them as unrelated resource budgets. The new activation penalty is explicit in the same data plus context precision B_X.

## 4. Exact optimal-cut recurrence for the averaging functional

For a fixed supplied tree T and divisor q, define D(v) recursively with t(v) the context weight of v if it is active. This is fixed by its unique ancestor path in T: at sum children retain t; at product the child receives t times the sibling value. Let infinity denote no feasible cut. A leaf gives D(v)=1+1/H if t≤H, else infinity. At a sum D(v)=D(left)+D(right). At a product v with child A active, sibling X frozen, its candidate is

    D(A) + 2[t(v)*n(v)] mu(n(X))/H + ell_X*h_X,

where B=t(v)*n(X), M=t(v)*n(v), and h_X is Theorem 1, using m_X=M/B in the negative-gap case. Minimize over the two orientations whose active child has finite D. Because h_X is independent of the internal feasible cut, this recurrence is exact by induction. The minimum averaged estimate is D(root)−q. Store the minimizing choices to recover a legal cut. There are O(number of tree nodes) arithmetic operations assuming mean digit prices are supplied; bit complexity and computing S_b for huge b are separate costs. Use a constructive upper bound U for large radices instead of trying to tabulate C up to b. This optimizes the average, not the best individual offset or arbitrary leaf permutation; contiguity of regions is required. It is also not a search over all optimal formulas for N, only cuts of the supplied formula.

For a least counterexample the necessary condition is D(root)−q≥q(K−d). Thus a single scalar bottom-up calculation now tests the strongest averaged digit activation criterion for ALL feasible complete cuts of a fixed tree. This closes the specific recursive optimization task from the December 12 contextual carry note, but not the global existence of a contradicting cut.

## 5. Reproducible checks

`affine_activation_average_check.py` computes exact complexity through 1200 by all additive and multiplicative splits. It checks activation counts directly by enumerating integer starts for N≤24, contiguous sequences of up to three leaf blocks, q≥2 and w_i multiples of B≤H: 9618 checks passed. It reconstructs one optimal tree per n≤300, chooses the best cut for q in {2,3,4,5} when feasible, and independently replays every bin start using exact mixed-radix digits and factor activation: 250 cases passed, 248 gave a strictly smaller best averaged cost than charging every frozen factor in every bin. The program checks cost estimates against exact C(H), not full formula reconstruction. These are finite checks, not certificate frontier extensions.

Selected exact expected TOTAL costs across all bins (divide by q to compare with C(H)):

| N | q | old all-frozen average | new activation average | C(H) |
|---|---:|---:|---:|---:|
|16|2|73/4|53/4|6|
|64|2|481/16|389/16|10|
|128|2|1153/32|965/32|12|
|256|2|2689/64|2309/64|14|
|267|3|9678/89|5718/89|15|

The powers-of-two controls highlight limitations: even the improved *average* may exceed the true half complexity and fail to recover the simple aligned offset halving. Neither the mean nor its minimization is claimed universally sharp.

## 6. Next mathematical target and audit limitations

Derive an efficient offset-sensitive optimization that retains the factor activation events and digit-cost structure. An average can be loose at canonical dyadic controls; rare aligned offsets can be much cheaper. One possible approach is threshold intervals for frozen occurrences combined with mixed-radix digit periodicity, but their intersections may be too numerous in bit complexity. Another is a multiscale conditional average on starts in an arithmetic progression, and proving that the low-cost congruence classes of nested factors intersect. Any use of cross-cut entropy/activation must preserve the same skeleton. Extend to q>2 with leaves larger than H only by tracking multiple pieces, not by applying Theorem 1 without its hypothesis.

Targeted audit only: no full archive, certificate, or literature audit; no exponent-141 obligation closed. Existing notes unchanged. New theorem is proved for concrete legal digit constructions, not necessarily all contextual repairs.

# Smoothness and runtime on the supplied expression tree

## The two linear-time claims in the conversations

* **Fractional precision packing.** Give each admissible node its local arithmetic demand \(d_z\), with zero weight at other nodes. Impose total weight at most one on each root-to-leaf path. The maximum is a maximum-weight antichain. Its value is \(H(z)=\max(d_z,\sum H(\mathrm{child}))\). Giving the current node fractional weight \(t\) leaves capacity \(1-t\) in every child; the resulting objective is affine in \(t\) and attains a maximum at an endpoint. This is one bottom-up pass after the demands have been evaluated. [Derivation](</workspace/Chat transcripts.txt:5050>) · [Runtime statement](</workspace/Chat transcripts.txt:5222>)
* **Minimum nonsmooth mass across a frontier.** For a fixed finite prime set \(S\) containing 2 and 3, put \(r_S(z)=\log_2 z-\sum_{p\in S}v_p(z)\log_2p\). A frontier stops at a collection of boundary nodes. At a product one can descend into both children; at \(V=A+B\), \(A\le B\), one can descend into \(B\) only if \(\log_2(B/A)\ge g\). One may also stop and pay the boundary cost. Force the eligible smooth additive root to descend, since stopping at the root would give cost zero. The minimum sum of boundary costs takes one bottom-up pass **for fixed \(g\)**. The transcript observes that the optimum is a nondecreasing step function in \(g\). [Recurrence](</workspace/Chat transcripts.txt:10916>) · [Runtime and threshold claims](</workspace/Chat transcripts.txt:11099>)

Both counts use the size of a given tree and assume arithmetic labels are available. Neither optimizes over all formulas for an input integer. For fixed \(S\), the nonsmooth mass only needs valuations at the listed primes, obtainable by repeated division. Factoring the remaining cofactor is unnecessary. Exact arithmetic on large node values, ratios and costs still has a bit cost. The separate reference to “smoothness and unwanted-prime ideals” concerns a proposed mixed-power algebraic connection, with no runtime bound attached. [Original remark](</workspace/Chat transcripts.txt:19859>)

## One pass of heap operations for all thresholds

The following works for either nonsmooth mass or any nonnegative stopping cost \(c(z)\) with zero-cost terminal atoms. Use \(D_z(g)\) for the minimum frontier cost. At a product \(xy\), if stopping is allowed, use
$$
 D_{xy}(g)=\min(c(xy),D_x(g)+D_y(g)).
$$
For \(c=r_S\) the cap is redundant by additivity. For the directional cost \([T_z\log_2 3-\chi_S(z)]_+\) it can be essential, since a positive deficit can cancel at a product. At an addition with threshold \(t=\log_2(B/A)\), use \(\min(c(z),D_B(g))\) for \(g\le t\) and \(c(z)\) above \(t\). At the forced root return the retained child's profile only on the eligible domain. [Why the product cap matters](</workspace/Integer complexity framework.md>)

**Proposition.** With the arithmetic labels precomputed, the entire root profile can be obtained in \(O(n\log(n+1))\) comparisons and arithmetic operations and \(O(n)\) working storage for an \(n\)-node tree. A fixed threshold still costs \(O(n)\). The all-threshold bound returns the root profile; copying every intermediate node's full profile would be a different output requirement.

**Proof.** At \(g=0\) descend to the atoms to get cost zero. Represent a profile by positive jumps \((t,h)\) contributing \(h\) precisely when \(g>t\). Store the jumps in a meldable max-heap keyed by \(t\), and store their total height. The strict inequality preserves eligibility at a tie.

1. At products meld the two heaps. To impose a cap \(c\), remove excess height from the largest keys first, deleting whole jumps until at most one partial reduction remains. This implements pointwise truncation since all jumps are nonnegative.
2. At an addition discard child jumps with key at least \(t\). Cap the remaining profile at \(c(z)\). If its total height is less than \(c(z)\), insert the difference at \(t\). The result agrees with the child-or-stop rule up to \(t\) and equals the stopping cost above \(t\).
3. Extract the root jumps in order, aggregating equal keys. At a forced root use its child's heap restricted to the allowed range.

A leftist heap supports melding, insertion and deletion of a maximum in logarithmic time. Each addition introduces at most one new jump. Each whole jump can be removed once, and each cap partially trims at most one jump. The operations therefore total \(O(n)\) heap operations, including the final ordered extraction. Child heaps can be consumed once since the input is a tree. This proof does not assume distinct imbalance thresholds or integer-valued costs.

## What the profile can now prove about smooth sums

Fix \(S=\{2,3\}\). For each supplied subtree \(Z\), define a positive term count \(t(Z)\) for an explicit expansion of its value as a sum of smooth numbers. Stop with \(t=1\) whenever its value is smooth. Otherwise add child counts at a sum and multiply them at a product. This takes a bottom-up pass and gives a representation by exactly \(t(Z)\) terms. If \(w(Z)\) denotes the least such count over all representations, then \(w(Z)\le t(Z)\). Also \(t(Z)\le Z\), since every term is a positive integer.

The previous fourth-moment proof actually gives the stronger, tree-specific inequality
$$
 \sigma(Z)\ge \tfrac13\log_2 t(Z),
$$
where \(\sigma\) is displayed cost minus the calibrated fourth-moment lower bound. Indeed, after stopping at values at most four, let \(D\) count the leaves discarded at retained additions. At \(A+B\), \(t(A)+t(B)\le(1+A)t(B)\le2^{L(A)}t(B)\). A smooth stop only decreases the count, and multiplication multiplies counts. Thus \(\log_2 t(Z)\le D\le3\sigma(Z)\). [Fourth-moment accounting](</workspace/Fourth moment and smooth sum length.md:10>)

Use \(c(Z)=\log_2 t(Z)\) in the frontier algorithm. At a product this cost is additive: the product is smooth exactly when both factors are smooth. Thus optional product stopping and mandatory splitting give the same optimum for this cost. Denote the forced-root minimum by \(J_g\). For any frontier \(F\), its boundary product \(P_F\) has an explicit expansion of length at most \(\prod_{Z\in F}t(Z)\).

**Uniform frontier theorem.** Consider an unbounded family of additive-root formulas of smooth value \(N\), with \(K=\log_2 N\) and \(O(K)\) leaves. Fix \(0<\delta<1\). Throughout the eligible range \(g\ge\delta K\), the minimum \(J_g\) tends to infinity. In particular, on **every** such frontier,
$$
 \sum_{Z\in F}\sigma(Z)\ \ge\ J_g/3 .
$$
This is a statement on any nonempty eligible range. For a saving pure-power additive root the root-size bound guarantees eligibility at \(g=K/2\) for all sufficiently large endpoints.

**Proof.** For the region between the root and \(F\), multiply the ratios \((A_i+B_i)/B_i\) at pruned additions. The product equals \(N/P_F\) because multiplication is preserved. At least the root has been pruned. If \(q\) additions were pruned, then
$$
 0<(N-P_F)/N
   =1-\prod_i(1+A_i/B_i)^{-1}
   \le\sum_i A_i/B_i
   \le q\,2^{-g}.
$$
Since \(q=O(K)\), this is at most \(N^{-\delta/2}\) for sufficiently large \(N\). If the minimum \(J_g\) stayed bounded on any subsequence, select a minimizing frontier there. Its product would be a sum of boundedly many \(2,3\)-smooth integers. The positive difference between \(N\) and that sum has no vanishing subsum in the associated signed expression. Evertse's fixed-term inequality forces a gap at least \(cN^{1-\varepsilon}\) for each fixed \(\varepsilon>0\), contradicting the bound above with \(\varepsilon<\delta/2\). All constants for the contradiction depend on the proposed term-count bound and fixed parameters, independently of frontier shape. [Precise arithmetic input](</workspace/Fourth moment and smooth sum length.md:52>)

The earlier result placed a diverging term count inside the larger root branch. This version allows an adversary to choose an irregular frontier, descend through arbitrarily many eligible corrections, and minimize the remaining boundary cost. Even that minimum diverges. A large nonsmooth mass can occur in a number such as \(3^m+1\) with just two smooth terms; the new statement excludes every frontier whose entire product admits a bounded such expansion. The two measures give different information.

The runtime bound evaluates a known formula's profile, while the arithmetic theorem holds over all eligible frontiers of all formulas in the stated family. Evertse supplies no growth rate here that could turn divergence into a contradiction to a saving. Also the sum of slacks is a joint boundary statement; it need not concentrate in a single frontier factor.

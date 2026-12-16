# IC 05A — Gate-count stability under normalization

## Scope and inputs

Proof batch, 2026-12-13. Read main at commit a072832a960accd324474f3b35a3bc0070343da7. Inputs:
- [Unit-product correction](../../arithmetic-trees/general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md), blob d97902607a8c25a8df088f6d0dd3e18ad2376d04.
- [Coefficientwise block normalization](../../arithmetic-trees/general-arithmetic-theory-sharp-growth-by-gate-count.md), blob d23d44a3aeec6235ad992455536560152d937ae6.
- [Additive-root envelope](../../arithmetic-trees/general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md), blob 83863d7d34537461eb154a0010e459ab1f132f3b.

All trees below are positive read-once binary formulas with literal ones and +, ×, and no product having a child of value one. Write L for leaf count, p for one plus the number of products, V for value, L=pq+r (0≤r<p), and E=q^(p-r)(q+1)^r for the exact fixed-gate maximum. The lone leaf is trivial; otherwise q≥2. Logs are natural. No optimality assumption for the target integer is needed.

## Theorem (proved): quantitative stability

Apply the existing block normalization with **any** choices of blocks to merge, and write s_1,...,s_p for the final block sizes, P=∏s_i, M=max s_i. Define
    Δ=log(E/V),  Δ_N=log(P/V),  Δ_B=log(E/P).
These are nonnegative and Δ=Δ_N+Δ_B.

Call an addition bad if at least one multiplication lies below it (equivalently the subtree's p-count exceeds one). Define D(T) as the least number of discarded leaves under these operations:
- Keep every leaf of a pure addition subtree.
- At a multiplication retain both children and process them.
- At a bad addition retain exactly one child and discard the other, then process the retained child.

Thus the surviving tree is a product of sums, up to associativity. This is a specified leaf-pruning metric, not ordinary binary-tree edit distance.

Then
    D(T) ≤ M Δ_N / log(6/5).

Moreover, a balanced block extremizer on the same L labelled leaves and p blocks can be constructed by this pruning, reinserting the discarded D(T) leaves into their original normalization blocks (creating missing blocks as necessary), then transferring at most B leaves between blocks, where
    B ≤ Δ_B / log(1+1/M²).

For a bound in terms of the original resources and deficit alone, put n=q+1. Then
    M ≤ n[1+Δ+sqrt(Δ²+2Δ)].
In particular if Δ is bounded, D=O((q+1)Δ), B=O((q+1)²Δ), with absolute constants depending only on the bound on Δ. The unrounded displayed inequalities are valid for every Δ≥0. D and B are integers and can be rounded down.

There are also uniform rigidity gaps:
    T not a product of sums  ==>  V/E ≤ 1−1/[2(q+1)].
    V < E                    ==>  V/E ≤ 1−1/(q+1)².
In particular Δ < log((q+1)²/[q(q+2)]) forces an actual balanced block product (up to associativity and commutativity). A tree whose value is above the first threshold must already be a product of sums, even if its block sizes are unbalanced.

## Proof of the pruning estimate

Normalize bottom-up. Multiplication concatenates the child partitions. At addition merge one selected block of size a from the first child with one of size b from the second. For a nonunit subtree every normalized block has size ≥2: this follows inductively because the only singleton case is the literal one, which is necessarily merged at an addition, and never occurs as a product child. Sizes at all intermediate stages are ≤M since merges only increase sizes. For every subtree S with p_S blocks, L_S≤M p_S.

Fix c=log(6/5). We prove at every subtree S that V_S/P_S ≤ exp(−cD(S)/M), using the same global M. If p_S=1 there are no product gates, D=0 and V_S=P_S=L_S. At a product both D and log(P/V) add, proving the step.

For a bad addition with children A,B, write P_A=aX and P_B=bY, where X,Y are products of the unmerged blocks (empty product 1). Then P_S=(a+b)XY. Put w_A=a/(a+b), w_B=b/(a+b). The exact ratio is
    V_S/P_S = (w_A/Y)(V_A/P_A)+(w_B/X)(V_B/P_B).

The pruning recurrence is D(S)=min(D(A)+L_B,D(B)+L_A). Inserting the induction inequalities reduces the desired bound to
    w_A exp(cL_B/M)/Y + w_B exp(cL_A/M)/X ≤ 1.          (*)

If p_B≥2, then Y≥2^(p_B−1) and L_B≤Mp_B, so
    exp(cL_B/M)/Y ≤ (6/5)^p_B / 2^(p_B−1) ≤ 18/25.
The analogous statement holds for X when p_A≥2. If both p-counts are ≥2, (*) follows immediately.

Otherwise by symmetry let p_B=1, p_A≥2. Then Y=1, L_B=b≤M. Convexity on [0,1] gives (6/5)^(b/M)≤1+b/(5M). Hence the left side of (*) is at most
    w_A + w_A b/(5M) + (18/25)w_B
    = w_A + w_B a/(5M) + (18/25)w_B
    ≤ w_A + (23/25)w_B ≤ 1.
This proves the induction and the claimed deletion bound.

A minimum-deletion choice can retain at least two leaves in every retained nonunit subtree: at a pure sum this is immediate; at a multiplication retain both; at a bad sum with a literal child it is always better to keep the other child, which can retain at least two leaves by induction. Thus the resulting nontrivial product of sums is unit-free. Each retained block is a subset of a distinct block in the final normalization partition. Inductively this holds at products because partitions concatenate, and at bad additions because the chosen child loses the other child's leaves while the two chosen blocks merge in the full normalization. At a pure sum all its labels form the sole block. Reinsert missing labels in these prescribed blocks to recover the normalized product, preserving the final p count. This reconstruction is a leaf-level forest operation, not a count of associative rotations or a claim that each intermediate step has the original gate counts.

## Proof of the balancing and M estimates

If two blocks have sizes u,v with v−u≥2, replace them by u+1,v−1. The product improves by the factor
    1+(v−u−1)/(uv) ≥ 1+1/M².
All later sizes are still ≤M; the sum of squares decreases strictly, so repeated moves terminate at a balanced partition. Multiplying the improvements proves the bound on B, for any order of such moves.

Let λ=log((q+1)/q) and for positive integer s define
    g(s)=log q+(s−q)λ−log s.
Discrete concavity of log implies g(s)≥0, with equality exactly at q,q+1. Summing and using ∑s_i=L gives ∑g(s_i)=Δ_B. If M≥n=q+1, put t=(M−n)/n≥0. Then λ≥1/n, so
    Δ_B ≥ g(M) = (M−n)λ−log(M/n)
                ≥ t−log(1+t)
                = ∫_0^t x/(1+x) dx ≥ t²/[2(1+t)].
Solving t²≤2Δ(1+t) yields the displayed M bound. If M≤n it is immediate.

## Proof of uniform rigidity

Any tree not a product of sums has a bad addition reached from the root using only product edges (flatten the top product). At this addition p_A≥2 or p_B≥2. In the former case X≥2, and
    V_S/P_S ≤ w_A/Y + w_B/X ≤ 1−w_B/2 ≤ 1−1/(2M),
since b≥1 and a+b≤M. The other case is symmetric. Ratios multiply along the product edges, with all other factors ≤1. Hence V/P≤1−1/(2M) for the entire tree.

For M≤n this already implies V/E≤1−1/(2n). If M≥n, use Δ_B≥g(M) to obtain

```text
V/E ≤ (1−1/(2M)) exp(−g(M))
    = [(M−1/2)/n](q/n)^(M−n).
```

The right-hand side is decreasing for integer M≥n: the ratio between successive terms is [(M+1/2)/(M−1/2)]q/n≤1 because M−1/2≥q. Thus its maximum is 1−1/(2n).

For a nonbalanced normalized partition, some s lies outside {q,q+1}. By the monotonicity of g on integers away from this pair,
    Δ_B ≥ min(g(q−1),g(q+2))
         = g(q+2) = log((q+1)²/[q(q+2)])
where the q−1 option may be omitted if it is not permitted. The comparison follows from g(q−1)=log(q²/[(q−1)(q+1)]) and q≥2. Therefore P/E≤q(q+2)/(q+1)². For a nonblock tree use the uniform nonblock bound just proved, which is stronger since n≥3. If neither obstruction occurs the tree is a balanced product of sums and V=E. This proves both rigidity statements.

## Sharpness of the orders and a warning about metrics (proved)

For q≥2 and m≥2, let T=1+∏_{i=1}^m (sum of q ones). It has L=mq+1,p=m,D=1 and E=(q+1)q^(m−1). Its deficit is log((q+1)q^(m−1)/(1+q^m)), asymptotic to 1/q for q→∞ with fixed m. A product of k copies has D=k and exactly k times this deficit, because the normalized partition is balanced globally. Thus the O(qΔ) scale for deletion cannot be replaced by o(q)Δ uniformly. Also m−1 multiplications lie below one bad addition, so the number of buried multiplication gates cannot be controlled solely by Δ, even if Δ is arbitrarily small by choosing q large first.

For two blocks of sizes q−1,q+1 with q≥3, E=q² and V=q²−1; one leaf transfer is needed, Δ=−log(1−1/q²)~1/q². Thus the O(q²Δ) balancing scale is also necessary. The universal second gap is attained whenever a balanced profile has at least two blocks of size q+1: replace such a pair by q,q+2.

## Limited finite check (test data, not proof)

Run `python research-tracks/ic-05a/replay.py` from the repository root (Python 3, standard library only). Exhaustive enumeration of unit-free commutative binary tree shapes for L≤13, with all distinct block-size profiles from the allowed normalization choices, independently enumerates all admissible pruning outcomes. All comparisons of ratios use exact integers; no floating-point tolerance.

Observed: 15,955 tree shapes; 46,721 tree/profile pairs; 11,945 nonblock shapes. All passed the pruning estimate, stronger local gap, global gaps and transfer bound. This is not an exhaustive labelled-tree enumeration, a proof of the result by finite testing, or a benchmark of an integer-complexity solver.

## Open step and best next question

Can the pruning estimate be strengthened to preserve the original output's residue or valuation information, rather than just the leaf labels, so that near-extremal stability yields a new sound exclusion in a residue-conditioned integer-complexity search? Neither pruning nor reinsertion is value-preserving, and no pure-power certificate or runtime improvement follows from this proof alone.

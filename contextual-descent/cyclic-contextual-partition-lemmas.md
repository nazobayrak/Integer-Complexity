# Cyclic contextual partitions and multiway descent

**Status:** self-contained symbolic lemmas, with fresh finite tests. No new exponent certificate, proof of either conjecture, or literature-priority claim. This is a non-destructive update to the research notes.

## 1. Audit and relation to the existing work

I inspected the project guide and the research-notes directory, retrieved the 15 topical mathematical notes, screened their section structure and selected passages, and focused on the following: `unified-descent-and-contextual-complexity.md` §§3,5–7; `multifactor-descent-research-2026-12-12.md` §§2–3; `frontier-cyclotomic-modular-defect-2026-12-12.md` §§3–4; `General-tree-geometry-and-carrying.md` §§4,8; `arithmetic-thermodynamics-of-expression-trees.md` §§2–9; and the divisor-DAG summary. The existing complementary repair and weighted bin discrepancy results motivate the new argument. The other thematic notes were screened for overlap, not line-by-line proof-certified. The large dump, binary certificate archives, and paper proofs were not independently replayed or exhaustively audited. The project-reported pure k≤134 and mixed a≤77 scopes remain unchanged. In particular, a check of a graph potential alone does not certify its input edge weights.

Fresh independent dynamic programming through 10,000 (all additive splits up to symmetry, all nontrivial divisor splits) reproduces the following existing claims:

- ordered reduced expression counts for n=1,…,10: 1,1,2,6,16,52,160,536,1796,6216 (`Research guide.md` §1);
- first even n with C(n)−C(n/2)≤0: 1486; first with a negative difference: 2998;
- minimum leaf costs in those two classes over the scanned range: 22 and 24; no gain below −1 in the range;
- C(2188), C(1094), C(547) = 22,22,20, so unrestricted numerical halving gains need not be concave (`unified-descent` §3).

The global minimum-cost statements for the first two classes follow since the maximum value on 23 leaves is 4374; the exclusion of gain ≤−2 at costs ≤25 follows from maximum value 8748. These are not new large-exponent computations. No numerical discrepancy was found in this targeted audit. Do not infer that all the other claims in the archive have passed an independent audit.

## 2. General setup: contextual weights and legal insertion costs

Let T be any positive read-once expression of value N, supplied cost L. A complete affine leaf cut follows both children at every active addition and one child at every active multiplication, freezing the other child. Stop at literal leaves. Let F be the total cost of frozen subtrees and m the number of active leaves; L=F+m. The active leaf i has weight W_i=∏_{j=1}^{t_i} b_{ij}, where b_{ij} are its frozen sibling values listed bottom-to-top; N=Σ_i W_i. Remove multiplication by 1 in advance (or omit factors equal to one from this list). Let C_0(0)=0 and C_0(n)=C(n) for n>0.

For a single leaf of weight W with path radices b_1,…,b_t, define a certified insertion price R(d) for 0≤d≤W. Set R(0)=0 and R(W)=1 (keep the leaf). For 0<d<W, write d=Σ_j a_j∏_{l>j}b_l in its standard mixed-radix digits 0≤a_j<b_j and set R(d)=Σ_j C_0(a_j). Insert a_j just above the corresponding multiplication. Because the retained skeleton is affine, simultaneous insertions from different paths are legal even where their paths merge. If a site receives several contributions, separate additions can be used or combined at no greater cost. Zero branches and unit factors are simplified. Thus any allocation of fragments d_{i,r}∈[0,W_i] to bins r yields a separate formula for each bin of value Σ_i d_{i,r} at cost at most F+Σ_i R_i(d_{i,r}). No duplication of a frozen factor occurs inside one formula; different candidate formulas are independent. A stronger certified contextual price can replace R when it admits the same simultaneous insertion construction.

## 3. Lemma A — exact cyclic multiway averaging

Let q≥2 divide N and H=N/q. Lay the m leaf intervals, of integral lengths W_i, end-to-end around a circle of circumference N. Cut the circle into q arcs of length H, using boundaries at s+rH for r=0,…,q−1, where s ranges uniformly over 0,…,H−1. Every fragment belongs to a bin; keep multiple fragments of the same leaf separately if necessary. Every bin then has integer value H. This differs from the earlier whole-carrier block discrepancy theorem: pieces of carriers are now realized by legal contextual edits, not arbitrary fractional weights or an external repair.

For a leaf of length W, define the exact sum of its fragment prices over all H shifts:

    P_H(W,R) = H−W+1 + 2Σ_{d=1}^{W−1} R(d),             if W≤H;
             = (W−H+1)R(H) + 2Σ_{d=1}^{H−1} R(d),       if W≥H.

At W=H the two expressions agree. Proof: for W≤H there are H−W+1 shifts with no interior boundary, each costing R(W)=1; each interior boundary d=1,…,W−1 occurs in exactly one shift and produces d,W−d. For W≥H every possible complete interval of length H whose start is an integer between 0 and W−H occurs once across the shifts; each possible proper edge fragment of length d=1,…,H−1 occurs once at each end. This counts fragments with multiplicity, including when two pieces belong to the same bin. Translation of the leaf interval changes the phase but not the sum.

For every s, q C(H)≤qF+Σ_{all fragments}R_i(d). Averaging gives the unconditional necessary inequality

    q(C(H)−F) ≤ (1/H) Σ_i P_H(W_i,R_i).                 (A)

In fact at least one shift has total price at most its average, and at that shift one bin costs no more than F+floor((Σ_i P_H)/(qH)). This is an explicit positive-formula upper bound for C(H), not just a necessary real-valued relaxation. It is meaningful for any supplied tree; optimality is unnecessary.

### Least-counterexample consequence

Assume N=2^k is the first failing dyadic endpoint, L=C(N)=2k−e, e≥1. For q=2^h, 1≤h<k, minimality gives C(H)=2(k−h). Therefore every complete affine cut satisfies

    q(m+e−2h) ≤ (1/H) Σ_i P_H(W_i,R_i).                (A1)

For a numerically least mixed failure N=2^a3^b, the same argument works with q=2^h3^j>1, q<N, and 2h+3j replacing 2h, since the quotient is a smaller nonunit smooth integer. Strict violation of either inequality rules out the supplied hypothetical tree. This is a multiway generalization of complementary halving, not a claim that some violating cut must exist.

## 4. Lemma B — carry-controlled averaged path budget

Define B_i=Σ_j(b_{ij}−1). Suppose the W_i interval is cut into r_i positive fragments of total W_i. If r_i=1 the price is 1. If r_i≥2, write every fragment in mixed-radix digits. Let c_j be the carry from digit j into the next higher digit when these r_i integers are summed, with c_1=1, c_{t+1}=0. Then the sum of all digits at position j equals b_j c_j−c_{j+1}; hence total digit sum equals

    1 + Σ_j(b_j−1)c_j ≤ 1+(r_i−1)B_i,

since 0≤c_j≤r_i−1 by the usual carry recursion from the least significant digit. As C_0(a)≤a, this bounds the combined insertion price. The r_i−1 interior boundaries of this leaf, averaged over cyclic shifts, number exactly (W_i−1)/H: each of its W_i−1 integer interior points is a grid boundary in exactly one of the H shifts. Consequently

    (1/H)Σ_i P_H(W_i,R_i) ≤ m+(1/H)Σ_i(W_i−1)B_i.

Combining with (A1) and dividing by q gives

    (1−1/q)m+e−2h ≤ (1/N)Σ_i(W_i−1)B_i.               (B)

For q=2, the preceding result in `unified-descent` §7 requires a sufficiently expensive individual crossing path. The new inequality instead constrains the whole weight distribution and is independent of the ordering of the leaves. It also applies when a single weight exceeds H and is split at several grid boundaries. The mixed-power version uses e−2h−3j instead of e−2h. This coarse estimate can be very loose for large radices; use (A) where possible.

## 5. Lemma C — exact short-carrier average, and an amplified balanced-cut test

If all W_i≤H, each radix digit is uniform on 0,…,b_j−1 as d ranges over 0,…,W_i−1. Put

    u(b)=(1/b)Σ_{d=0}^{b−1} C_0(d),    D_i=2Σ_j u(b_{ij}).

Thus 2Σ_{d=1}^{W_i−1}R_i(d)=W_i D_i. The first case of Lemma A yields the exact simplified obstruction

    (1−1/q)m+e−2h ≤ A_T,
    A_T=(1/N)Σ_i [W_i(D_i−1)+1].                       (C)

Unlike the coarse B_i ledger, this includes the true complexity of every allowable radix digit. It also correctly charges an unsplittable unit carrier zero extra. For a path containing t_2 frozen twos and t_3 frozen threes, D_i=t_2+2t_3, since u(2)=1/2 and u(3)=1. Therefore if all paths are smooth with only these elementary radices and W_i≤H,

    A_T = E_{i~W_i/N}[t_2(i)+2t_3(i)]−1+m/N.

This is a value-weighted path budget, rather than a maximum or an unweighted average.

### Amplification beyond halving

Suppose m≥8 and max W_i≤4N/m. Let h=floor(log_2 m)−2 and q=2^h. Then m/8<q≤m/4, h≥1, and W_i≤H. For the nonunit quotient case h<k (automatic since m≤N and q≤m/4), (C) implies

    m+e−2log_2 m−4 < A_T.                              (C2)

Indeed m/q<8 and 2h≤2log_2 m−4. The exact version (C), with integer h, is sharper. Compare the q=2 test, which only forces m/2+e−2≤A_T. The multiway obstruction nearly doubles the leading cardinality coefficient on sufficiently balanced cuts. More generally optimize h among 1≤h<k with W_max≤N/2^h; increasing h by one improves the left side precisely when m/2^{h+1}>2. This gives a concrete search criterion, not a guarantee that a balanced cut exists in every optimal tree.

## 6. Computing the exact profile without enumerating shifts

For the long-carrier branch of (A), only R(H) and the prefix sum Σ_{d=0}^{H−1}R(d) are needed (H<W). For one digit of radix b and place value z=∏_{l>j}b_l, let M be the prefix endpoint (exclusive), write M=Qbz+r, r=az+t with 0≤a<b and 0≤t<z. The contribution to that prefix sum is

    Qz Σ_{j=0}^{b−1} C_0(j) + z Σ_{j=0}^{a−1} C_0(j) + t C_0(a).

Sum over positions. This takes a linear number of mixed-radix arithmetic operations with precomputed digit-cost prefix tables. For large radices these tables may be infeasible: use certified digit upper bounds, e.g. C_0(d)≤d, or a separate cost oracle. No claim of polynomial time in bit length for exact integer complexity or for optimizing over all affine cuts is made.

## 7. Fresh verification and integration

`cyclic_context_audit.py` implements an independent exact complexity table and verifies the circle formula by enumerating all integer offsets for sampled optimal trees. Seed 20261212, N=2,…,300, three random optimal trees/cuts per N, every divisor q≥2. Executed results:

- 4,401 cut/divisor instances, 87,477 shifts;
- exact fragment-price sum identity in every instance;
- every bin's supplied contextual cost ≥ exact C(H), as required;
- exact average no greater than the carry estimate in every instance; strict improvement in 4,350 instances;
- largest observed average-price improvement 44,104 (the coarse sum-of-radices estimate can be extremely loose; this is not a complexity saving at an endpoint).

The test checks numerical inequalities, not literal reconstructed expressions. Their legality follows from §2. It includes q=N for the general statement with quotient 1, not for the least-counterexample consequence. It is not evidence of a new exponent frontier.

Recommended next integration: compute A_T and W_max for cuts generated by the existing frontier/convex-hull search; optimize h for each cut before trying expensive contextual repairs. Track the pair (m,A_T) together with W_max. For long carriers use (A) and prefix sums; retain a violating phase and its bin as a reconstructible certificate if any appears. Compare against the frozen-multiplier obstruction in `multifactor-descent` §2: coarse B may be huge, but exact digit prices can reduce that barrier. The crucial remaining gap is an existence theorem for an excluding cut (or a different contradiction); neither the old pairwise theorem nor this averaged multiway result supplies it. No global conclusion about C(2^k) or C(2^a3^b) follows yet.

## 8. Project references

- Project root: https://drive.google.com/drive/folders/1qgDgyFODQ4NcQQDXAk6YFOgtj7KSjLGf
- Unified descent and contextual complexity: https://drive.google.com/file/d/1NuzhZRktW5QKRgEHirNCPM1QaskuZCRz/view
- Multifactor descent: https://drive.google.com/file/d/1KxnSvUcQiam1Ln6WAlXBNRALnjxZN0Y4/view
- Frontier geometry and modular defect: https://drive.google.com/file/d/1Ka0UjEkjWqtA-nFlgJFqKVdnolkV7tjN/view
- Research guide: https://drive.google.com/file/d/1Rj6AA2IeogREcdHPXKn9DFy7_-G25moI/view

New lemmas are proved directly here, building on these internal project definitions. Originality relative to all earlier chats or published literature has not been established.

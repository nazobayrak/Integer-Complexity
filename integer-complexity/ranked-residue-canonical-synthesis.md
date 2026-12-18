# Ranked-residue theory — canonical reading and proof consolidation

This replaces four separate active reading entries, not their historical files. Sources have independent computations and audits; those remain authoritative for their own evidence. No endpoint or certificate claim is updated here.

## I. Exact ranked closure and projection

The [monotone state composition theorem, Lemma 1](rank-residue-audit.md#2-the-ranked-residue-closure-theorem-proved) proves exact top-K truncation for positive increasing operations, invariant state keys and upward-closed eligibility. It includes residue coarsening and weighted exact-resource maxima (K=1). Lemma 2 gives triangular pruning i+j≤K+1. For a missing target, exclusion is exact if the list is short or the target exceeds its last entry. [Ranked algebra §§2–3](integer-complexity-ranked-residue-audit.md) gives the adaptive stopping rule and root-tail certificate. For independent positive operations with eligibility fixed by the keys, [two-sided truncation](../intersections/residue-face-envelope.md) also recovers narrow residue intervals. Arbitrary target-relative windows require a separate argument.

## II. Stronger concentration subsumes the earlier two-large-coordinate lemma

In a nonconstant residue cell, merge identical active incidence columns and treat inactive allocations as slack. The [quantitative concentration theorem, §2](ranked-envelope-concentration.md#2-quantitative-concentration-theorem-proved) gives rank ≥ 1+Q−max_i t_i for total budget Q and active totals t_i.

For any top-K value, unused budget plus all noncarrier active coordinates therefore total <=K-1. In particular no two groups can both have size >=K, including the inactive/slack group. This is strictly sharper than the weaker pairwise condition in [affine spectrum, §2](ranked-residue-affine-spectrum-and-rank-barrier.md) when three or more groups occur. With a constant template the active-column hypothesis fails and its constant value must be retained separately. If there are g active groups, the stronger bound gives at most g*binom(K+g-1,g) boundary candidates for any Q: for each carrier, assign nonnegative amounts to g-1 other groups and one slack variable with sum <=K-1; stars and bars gives the formula. Reject negative carrier totals. This replaces the looser g*h^(g-1) style enumeration with slack included explicitly and correct active-group notation.

## III. Eventual ranked affine spectra — one theorem, two foundations

Both December 13 notes establish for fixed modulus m, fixed rank K, root mode V/A/P, and fixed phase ell modulo D=3 ord_(m0)(3), m=3^v m0, that each rank j<=K is eventually alpha_j z^k+beta_j for budgets ell+Dk, z=3^(D/3), with positive rational slopes and nonnegative rational intercepts. Use [the canonical covering-parametrized proof, §4](ranked-envelope-concentration.md#4-ranked-eventual-affine-envelopes-proved). The common recurrence is X(L+2D)-(z+1)X(L+D)+z X(L)=0. Use the stronger concentration above. Retain [quantitative note §§3–4](ranked-envelope-concentration.md) for its elementary covering attempt and proof audit, and [affine spectrum §3](ranked-residue-affine-spectrum-and-rank-barrier.md) for its route via the stated effective bounded-defect covering theorem. They supply alternative covering inputs to the same theorem. Onsets are not uniform in rank/modulus; numerical fits are not onset proofs.

## IV. Exponential rank barrier — one theorem

Both notes use binary Horner words, costing 2 per appended zero and 3 per appended one, and the positive root lambda of lambda^3=lambda+1. The number of such distinct values available at budget R is at least a constant times lambda^R for sufficiently large R. A residue-specific translated construction q(3^t+m w+u), q=1 for unrestricted/additive or m+1 for nontrivial product, yields many distinct values in any residue above a target <=2^k, with t=ceil(k log_3 2) and overhead O(log(m+1)). Thus for budgets 2k-o(k), moduli m=2^o(k), the number of larger competitors is at least 2^((gamma-o(1))k), gamma=(2-3 log_3 2)log_2 lambda≈0.04349. This rules out direct top-K absence exclusion for sub-threshold rank growth, not target-relative windows or recursive divisor certificates. The two arguments differ in exact suffix-word bookkeeping, not the limiting obstruction. Cite [quantitative note §5](ranked-envelope-concentration.md) and [affine spectrum §4](ranked-residue-affine-spectrum-and-rank-barrier.md) together.

## Independent evidence

The linked source notes retain their exact experiments, verifier defects, and implementation-specific checks. The affine-spectrum note supplies an alternative covering input and independent replay; neither duplicates the canonical eventual-envelope theorem.

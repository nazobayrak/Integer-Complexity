# Ranked residue affine spectra and exponential rank barriers
Research continuation, 13 December 2026. New relative to the examined project records; no literature-priority claim. No new pure-power equality or unresolved residual lower bound is claimed.

## 1. Recovered state and scope

Read from Drive: Rank-four-residue-frontiers-and-audit-2026-12-12.md; rank-residue-audit-2026-12-12.md; residue_envelopes_and_concentration_2026-12-12.md; frontier-141-ranked-divisor-descent.md; DAG-v10-to-v28-consolidated-audit-and-speedup-roadmap-2026-12-13.md; the native order–defect synthesis and the 13:30 CT exponent-141 residual screen. The newer records report equality through 140 and an unresolved 141; the residual screen explicitly identifies Q=(2^141−1)/7 and the unrestricted obligations C(Q−1)>=274, C(Q−2)>=273. These historical certificates were not independently replayed here. The rank-four theorem and earlier rank-one eventual affine envelopes are adopted after checking their arguments. The present work joins the two, rather than duplicating either.

## 2. Ranked concentration lemma (elementary)

Let F be a nonzero multilinear polynomial in d variables with nonnegative coefficients. Restrict inputs to 3^e_i, e_i>=0; cost c+3 sum e_i. Write m=3^v*m0, gcd(3,m0)=1, p=ord_m0(3) (p=1 if m0=1), and z=3^p. Partition each exponent into fixed values 0,...,H−1, H=max(1,v), or e_i=b_i+p*t_i with H<=b_i<H+p, t_i>=0. A cell has constant output residue. Absorb the fixed inputs and the powers 3^b_i into coefficients; remaining coordinates are z^t_i. The remaining budget constraint is sum t_i<=J=floor((L−c−3 sum b_i)/(3p)). Add a slack coordinate t_0 to make the sum exactly J; it is absent from every monomial.

Group coordinates whose incidence columns in the monomial support are identical (including slack and inactive coordinates). The polynomial depends only on each group sum s_g, and after substituting z^s_g for the common product is again multilinear with nonnegative coefficients and distinct support columns. Every nonnegative integer group-sum vector summing to J is feasible by assigning a group total to a representative. This handles all flat directions exactly, without counting duplicate exponent tuples as different values.

**Concentration (superseded proof).** Use the stronger [quantitative concentration theorem, §2](ranked-envelope-concentration.md#2-quantitative-concentration-theorem-proved) and its [canonical synthesis](ranked-residue-canonical-synthesis.md#ii-stronger-concentration-subsumes-the-earlier-two-large-coordinate-lemma). For nonconstant cells the total off-carrier allocation including slack is at most h−1, hence in particular at most one group can have size >=h. The original weaker proof and candidate count remain in the [pinned historical note](https://github.com/nazobayrak/Integer-Complexity/blob/0225bc677a29e6a9ca98a00c72be33dd1b839c59/integer-complexity/ranked-residue-affine-spectrum-and-rank-barrier.md). Constant cells are retained separately. The weaker finite boundary enumeration used below remains valid for sufficiently large J; the stronger concentration permits a smaller enumeration.

## 3. Eventual affine theorem for every fixed rank

Define X_{h,j}(L,r) as the j-th largest distinct positive value attainable within L ones in residue r, with X one of unrestricted, additive-root or nontrivial product-root, 1<=j<=h. For fixed m>=1, h>=1, r, root mode and phase ell modulo D=3p, there are rational numbers alpha_j>0 and beta_j>=0 and an effective finite onset such that for all sufficiently large k,

    X_{h,j}(ell+D*k,r) = alpha_j (3^p)^k + beta_j.

Proof. Use the [canonical ranked eventual-envelope argument](ranked-envelope-concentration.md#4-ranked-eventual-affine-envelopes-proved) with the following alternative covering input in place of its Section 3: Altman's effective bounded-defect covering theorem (Integer Complexity: Representing Numbers of Bounded Defect, TCS 652 (2016), 64–85, https://arxiv.org/abs/1603.06122), using good coverings and efficient 3-representations. The augmented multilinear nonnegative templates have displayed costs c+3 sum e_i, attain the optimal cost for covered integers, and construct every specialization at that upper cost. Include the constant unit separately. The common proof bounds the defects of optimal children from the root-class defect, combines their templates on disjoint variables, rejects product cells with a unit child, and uses the residue-cell concentration bound to retain only one growing carrier and bounded slack/other groups. On a fixed phase these finitely many affine functions have effective eventual order by slope and intercept. The covering hypothesis changes; the argument after covering does not. This proves the stated effective onset without assuming either power conjecture.

**Corollaries.** All ranks up to h satisfy the same eventual second-order recurrence, phase by phase:

    X(L+2D) − (3^p+1)X(L+D) + 3^p X(L) = 0.

Their adjacent gaps eventually either are positive constants (equal slopes) or grow exponentially (different slopes). Normalized ranked spectra converge, along each phase, to a finite nonincreasing sequence of positive slopes; same-slope clusters retain distinct intercepts. The rational coefficients are effective via finite template computation, not merely curve fitting. No uniform-in-rank or uniform-in-modulus onset follows. This extends the earlier rank-one envelope; it also explains why apparent recurrence onset at a small test cap must not be certified from numerical fitting.

## 4. An exponential lower bound on rank needed to see the dyadic target

This duplicate proof is consolidated into [Quantitative concentration, §5](ranked-envelope-concentration.md#5-exponential-rank-barrier-proved) and [canonical synthesis, IV](ranked-residue-canonical-synthesis.md#iv-exponential-rank-barrier--one-theorem). Both use binary Horner words with suffix costs 2 and 3, giving the plastic-constant growth lower bound. For budgets 2k−o(k), moduli m=2^o(k), every residue and root mode has at least 2^((gamma−o(1))k) larger competitors for targets <=2^k, where gamma=(2−3log_3 2)log_2(lambda)≈0.04349. It is a limitation of direct top-rank exclusion, not of recursive divisor-specific or target-relative tests. The original cumulative word-count argument (W(s)=1+W(s−2)+W(s−3), negative indices zero) is preserved in the [pinned historical note](https://github.com/nazobayrak/Integer-Complexity/blob/0225bc677a29e6a9ca98a00c72be33dd1b839c59/integer-complexity/ranked-residue-affine-spectrum-and-rank-barrier.md).

## 5. Computational checks and frontier comparison

New C++ implementation rank.cpp combines exact distinct lists with monotone early exits: if destination is full and the largest value for a remaining row is <=its current minimum, skip that row and all later rows; within a row the same stopping criterion skips the rest. The destination threshold is nondecreasing. Strict positivity ensures order and the product-root restriction is preserved by replacing an operand by a larger one. Union carries all root modes forward under the at-most convention. The cap 300 keeps all candidate products below 3^100<2^159, safely inside uint256_t. Independent exhaustive sets through 19 leaves: 20,292 exact list comparisons, zero mismatches, all three root modes, ranks 1,4,16,64. This is not independent full-budget validation.

Rank-eight recurrence test: 249,984 scalar comparisons through budget 120 across m=1,...,15 (including failures before eventual onset). Further checks through 300 at m=5,7,10,11,13,14,15 are in the extended log. Last failure starting budgets for unrestricted/additive/product, respectively: m=5 (91,92,94); 7 (142,143,145); 10 (103,104,106); 11 (119,120,120); 13 (77,78,77); 14 (145,146,148); 15 (97,98,182). These are observed last failures, NOT verified global onset thresholds. Several would have been badly underestimated by the shorter test.

For the current Q=(2^141−1)/7 residuals, exact small-side growth widths reproduce 60/44/30 initial candidates for additive cost caps 274/273/272. For each a, compute exact C(a), test unrestricted rank list of n−a at budget cap−C(a). Same seven moduli as latest Drive verification note {5,7,11,13,17,19,31}: rank 1 leaves 42/29/22 (exact reproduction), rank 4 leaves 38/26/20, rank 16 and 64 leave 30/23/17. Across expanded modulus set {5,7,11,13,17,19,31,1,16,27,32,37,49,64,81}:

| rank | Q, cap 274 | Q−1, cap 273 | Q−2, cap 272 | total |
|---|---:|---:|---:|---:|
| 1 |35|26|17|78|
| 4 |29|22|15|66|
| 16 |26|19|11|56|
| 64 |26|18|11|55|

Rank 64 eliminates 23 extra splits (29.5%) versus rank one on identical moduli, and only one more than rank 16. This is a cheap-screen comparison, not additional exclusions against the stronger DAG v23 replay, not a proof of either residual. In particular both a=1 and a=2 survive Q. The unresolved full-budget product roots of the two residuals were not addressed. A broader run including 96,125,128 was stopped and those results are not used. The complete survivor lists are in target.log. The prior research audit's 60-rank-only exclusions versus the old stronger 24-modulus suite must not be combined with these new counts.

## 6. Next mathematical target

The theorem isolates where rank is structurally powerful: constant-defect regions and root-specific divisor edges. The exponential barrier explains why increasing a global fixed-modulus rank is not an asymptotic route to powers-of-two equality. The natural next direction is target-relative arithmetic windows: derive upper and lower operand thresholds from the fixed endpoint and combine exact local rank slices only where each dependency can affect a candidate; use growth bounds or verified support coverage on the discarded part. Do not assume a truncation around an arbitrary target commutes with sums/products (unlike upper-tail truncation). Also use the finite-template boundary rule to construct actual affine branches for selected small m and ranks, obtaining proven onsets rather than empirical recurrence extrapolation. Original Drive files are preserved.

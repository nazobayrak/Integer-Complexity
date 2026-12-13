# Paper audit and new structural lemmas — 2026-12-12

Status: independent symbolic review of the three PDFs in `02 Papers and LaTeX`; new deductions below are proved here, not claimed to be literature-first. The original PDFs are left unchanged. Certificate archives have NOT been replayed in this pass. The source files were read as extracted text, so exact typesetting, source-code alignment and external citations are not certified.

## 1. Paper-by-paper audit

### integer-complexity-certificates.pdf (20 pages)
- The finite reduction in §§1–3 is logically sound at the level of the stated mathematical inequalities: a numerically first failure has an additive root; the expansion charge bounds both term count and coefficients; the ordered carry argument bounds the ternary exponent. The root's level-zero term must not be divided by its hidden ternary factors.
- §4: the representative catalogue must retain arithmetic multiples of three which have no cost-preserving exposed three. Its completeness argument is conditional on enumerating every qualifying layer and on the exact cost/padding rules. A direct small-table comparison is a required regression test.
- §§5–6D: the low-defect factor lemma is valid because a fully refined optimal product has nonnegative additive defects. The batch remainder filter preserves divisors, even for noncoprime moduli. The coverage guard and fallback for new quotients are mathematically essential: a first-pass query set is not a proof. In §6D the residue 5 mod 6 argument uses exactly two remaining factors, both units mod 6; the product of residues is 5, forcing one 5. The special catalogue must include every such factor, not just a probable-prime subset.
- §§7–7B: the induction is on integer value, not file order. The mixed-radix divisor indexing works because the complement map has no borrow, and checking half the index range chooses one from each complementary pair. Verify the C++/Python boundary, all integer overflow paths, and the accepted lower-bound sources before treating the reported rows as externally validated. A hash establishes identity, not truth.
- §§8–10: first-failure screens are conditional, not unrestricted exclusion. The asymptotic odd-pair reduction is valid by Fekete and repunit recursion; it does not turn a finite height into a uniform bound.
- Reported, not independently reproduced here: pure equality through 134, mixed equality through a=77 uniformly in b; 277 ≤ C(2^140) ≤ 280. The unrestricted conjectures remain open. The benchmark is a single-machine implementation comparison, not a general asymptotic result.

### first-counterexample.pdf (14 pages)
- The E/U/P partition is a priority rule over all optimal displays, not a property of an arbitrary one. The root additive grouping and small exterior bound are valid; the minimal even obstruction need not be a power of two. Do not transport coprimality from the endpoint to that interior node.
- §§3–4: opposite roundings give the exceptional e=1 tie and weighted affine edits retain the original outside factors. The necessary correction budget is e-dependent, not simply an exact cancellation criterion.
- §§5–7: the dyadic-anchor coupled edit has the advertised numerical repair but no automatic cost saving. The diagonal regrouping exclusion uses optimality of each displayed factor; expanding both children can duplicate leaves. The ternary digit-sum example rules out the naive global nonnegative-halving-gain assumption.
- §§8–10: a positive point on a torus fiber is not a short formula. The large unchanged factor obstruction is valid for separate positive sums; the gcd constraint is for actual endpoint-preserving replacements. The floor-anchor identity requires the small-exterior hypothesis. The orbit extraction statement concerns syntactic symmetry, not arbitrary permutations of equal numerical values.
- §§11–13: prime-index classification is conditional on the dyadic exterior and at most four distinct primes. Do not apply it to general odd-product pairs. Zsigmondy's theorem is an external input, not reverified here. None of E/U/P is closed.

### powers-of-two.pdf (22 pages)
- §§1–4: retained losses telescope and the sign contact / robust valuation / stopping-route packing recurrences agree under the paper's conventions. The dimension and defect bounds refer to a single display; summing overlapping estimates as independent charges is invalid. The induced-sphere construction requires a reduced formula with nonunit product factors.
- §§5–6: the odd-pair amplification is asymptotic and independent of first-failure minimality. The affine-cut exclusion only concerns the prescribed outer product shape. Balanced sign spaces do not by themselves permit positive deletions.
- §§7–8: the entropy identity follows from partitioning the leaves into marked leaves and frozen siblings; a positive charge requires a heavy probability node. The fourth moment recurrence and slack proof are algebraic, not independent information about the unknown complexity rate. The Evertse and Mangerel applications are external dependencies requiring theorem-by-theorem verification against the original literature before submission.
- §§8a–11b: the frontier comparison is an equivalence to the original conjecture, not an independent bound. The whole-operand packing in §10 is the right obstruction to formal prime-price certificates. The weighted configuration inequalities below strengthen this obstruction. The cyclic indexing theorem below isolates a further limitation of cyclotomic vanishing as a proof strategy.

No fatal error was established in the selected symbolic arguments in this pass. This is not a comprehensive proof certification; in particular, the large finite computations, LaTeX ZIP, external theorem hypotheses, and all auxiliary research notes still need independent audit. The new lemmas below do not rely on those unverified numerical ranges or external theorem citations.

## 2. New lemma: cyclic monomial indexing (all expression trees)

Let T be a read-once formula in distinct leaf variables with + and multiplication. Let P_T be its polynomial, V=P_T(1,...,1), and M its set of monomials. There exist nonnegative integer weights w_l on the leaves such that the map

    M -> {0,...,V-1},   m -> sum_{l in m} w_l

is bijective. In particular

    P_T(z^{w_1},...,z^{w_L}) = 1+z+...+z^{V-1}.

Proof. First observe that every formula has a complete affine cut meeting every monomial exactly once: use its leaf at a leaf, both cuts at an addition, and one child cut at a multiplication. At a single leaf assign weight zero. At T=X+Y, use inductive weights in X and Y, then add V(X) to all weights on an affine cut of Y. The monomials of X occupy [0,V(X)-1], and those of Y occupy [V(X),V(X)+V(Y)-1]. At T=XY use the weights of X unchanged and multiply all weights in Y by V(X). Every product monomial then has index i+V(X)j with 0≤i<V(X), 0≤j<V(Y). This is the unique mixed-radix representation of all integers from 0 to V(X)V(Y)-1. QED.

Corollary A (exact cyclic histogram). For any modulus m≥1, reduce the labels modulo m. Every residue occurs either floor(V/m) or ceil(V/m) times. If m divides V, all residues occur exactly V/m times. Thus every expression of value divisible by m admits a cyclic character family of order m on which every nonidentity character evaluates to zero: use the leaf phases exp(2πi j w_l/m), j=0,...,m-1. The family is faithful because the monomial indices include 1 whenever V>1. For V=1 only m=1 divides V.

Corollary B (cyclotomic saturation). The specialized one-variable polynomial contains every cyclotomic factor Φ_d(z) for d|V, d>1, with multiplicity exactly one (over characteristic zero). This holds for every formula, optimal or not. Consequently existence of cyclic phase zeros of every order dividing a dyadic endpoint carries no cost information on its own. It is distinct from the balanced elementary-abelian sign-plane result: the cyclic order 2^k action generally uses complex phases, not independent binary signs. Passing from the mixed-radix labels to binary digits introduces carries; those carries, or a quantitative bound on allowed labels, are the additional structure one would have to exploit.

Corollary C (explicit Fourier spectrum). At any m, if V=qm+r with 0≤r<m, the character sum at j not congruent to zero is sum_{i=0}^{r-1} exp(2πi ji/m). It depends only on the endpoint, not the tree. Thus unrestricted optimization over cyclic labels can erase the very information needed for a complexity lower bound. A candidate invariant should constrain label weights (e.g. max label, support, or additive cut cost), rather than merely their existence.

## 3. New lemma: indivisible prime-flow configuration cuts

Use §10 of powers-of-two.pdf. A gate i records V_i=A_i+B_i, 1≤A_i≤B_i, V_i≥5, with a fixed positive formula for A_i. Fix a designated root r with V_r=2^k (first-failure setting). Every other gate must be assigned exactly once to a parent j such that the product of all outputs assigned to j divides B_j, with remaining quotient supported only on {2,3}. Strict increase V_i≤B_j<V_j automatically forbids cycles.

For each parent j let F_j be the family of subsets J of nonroot gate occurrences satisfying product_{i in J} V_i | B_j. (Distinct repeated occurrences are distinct items.) For arbitrary nonnegative real weights w_i, any realizable gate list obeys

    sum_{i != r} w_i <= sum_j max_{J in F_j} sum_{i in J} w_i.    (H)

Proof: in a legal tree the actual child sets J_j are pairwise disjoint and partition all nonroot gates, with J_j in F_j. Sum their weights and bound each by the local maximum. QED.

This is stronger than prime-by-prime conservation: each local knapsack uses complete integers, not separate prime tokens. It yields a simple exact-integer rejection certificate by specifying a weight vector and verifying each maximum by subset enumeration or integer packing. The necessary residual smoothness condition can strengthen each F_j; the weaker form is already safe for rejection.

Fractional interpretation. Let x_{j,J}≥0 be a distribution on F_j for each j. Its expected incidence vectors sum to y. The set K of possible y is the Minkowski sum of the convex hulls of the feasible incidence vectors. Each family is downward closed, hence K is downward closed in the nonnegative orthant (delete items at appropriate probabilities). If 1 is not in K, a separating hyperplane can be chosen nonnegative by replacing negative weights by zero: the maximum over a downward-closed set is unchanged by that replacement, while the objective at 1 can only increase. Conversely if 1 is in K, every inequality H holds. Therefore all H together are equivalent to feasibility of the fractional configuration relaxation. This is not a sufficiency theorem for an integral tree; integrality and exact residual smoothness remain separate. It gives a systematic separation oracle between the formal ledger and legal trees.

Explicit obstruction, even when the full ratio has only primes 2 and 3:

| gate | A | B | V |
|---|---:|---:|---:|
| 1 | 3 | 32 | 35 |
| 2 | 4 | 60 | 64 |
| 3 | 18 | 63 | 81 |
| root | 3008 | 5184 | 8192 |

All A≤B. Here 35=5·7, 60=2²·3·5, 63=3²·7, and 5184=64·81. Thus every prime outside {2,3} balances in the global ratio. But no B_j is divisible by 35: the 5 and 7 capacities occur in different parents. Set w_1=1, all other weights zero; the right side of H is zero, a decisive impossibility. This example is not a positive-saving ledger; it isolates the structural defect independently of cost. A formal Farkas ledger with positive savings still needs to pass H and integral feasibility.

New research direction: enumerate candidate positive-gain formal ledgers in increasing cost, test H by LP/configuration generation, and record sparse dual obstructions. The aim is to find a family of weights that rejects all positive-gain ledgers using the monotone value hierarchy, not a universal scalar prime price. No such universal family is established here.

## 4. New lemma: multiscale frozen-divisor obstruction

Let 2^k=A+B with 0<A<B, h=v_2(A), and R an odd divisor of B with R>A. For any integer j with h<j<k consider a proposed positive separate-sum construction

    2^{k-j}=Rw+u,   w,u >= 1.

Since 2^j is invertible modulo R, write 2^j u=A+tR for an integer t. The assumptions R>A and u>0 imply t≥0; j>h forces t≠0 and v_2(t)=h because v_2(A+tR)≥j. Thus t≥2^h and

    u >= R 2^{h-j},   Rw >= R > R 2^{h-j}.

Set κ=3/log_2(3), β=2/κ−1. If this separate sum costs at most 2(k-j)−s, with s≥1, growth and the fact that the larger summand is at least 2^{k-j-1} give

    log_2 min(Rw,u) <= 1 + β(k-j) − s/κ.

Therefore no such construction can achieve saving s whenever

    log_2 R + h − j > 1 + β(k-j) − s/κ,

or equivalently

    j < [log_2 R + h − βk − 1 + s/κ]/(1−β).     (D)

This is an elementary necessary obstruction, independent of minimality. For an odd first-failure exterior (h=0), choose the larger factor of the flattened large product, R≥sqrt(B)>2^{(k−1)/2}, so R>A. For s=1, (D) excludes every such repair at all scales j satisfying

    j < [(1/2−β)k − 3/2 + 1/κ]/(1−β).

The linear coefficient is about 0.470. Thus retaining one large odd factor obstructs not only halving, but nearly the first 47% of exponent reductions. At j≤h, the conclusion changes because t=0 is possible: this is the genuinely different even-exterior case. The lemma says nothing about refactoring across the final sum or an edit changing all large factors. It is not a conjecture proof.

Exact residue strengthening: t is the least nonnegative representative of −A R^{-1} mod 2^j; then every allowable u is congruent to (A+tR)/2^j mod R. Use that actual residue, rather than the universal lower bound R2^{h−j}, to screen frozen-factor repairs. If the target is too small for Rw+u, reject immediately.

## 5. Next actions and audit policy

1. Test the configuration cuts on the existing formal-gain and gate-ledger datasets, preserving occurrence multiplicities. Never treat a passing fractional LP as a legal formula.
2. Investigate minimum-weight cyclic indexing, e.g. the smallest maximum leaf label among all exact indexings. Derive lower bounds from leaf incidence / affine cuts; this is a possible genuinely tree-sensitive replacement for unrestricted phase existence.
3. Use (D) as a multiscale no-go screen for proposed descent edits; prioritize edits that necessarily alter every large odd factor rather than attempting repeated fixed-factor half repairs.
4. Independently replay the three certificate archives and audit numerical code separately. Verify external S-unit, rigidity and complexity-upper-bound theorem hypotheses directly before marking the symbolic paper submission-ready.

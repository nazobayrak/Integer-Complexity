# Cross-track synthesis — 2026-12-15

Snapshot: [0225bc6](https://github.com/nazobayrak/Integer-Complexity/commit/0225bc677a29e6a9ca98a00c72be33dd1b839c59). This is a mathematical reading map, not a claim that every note has been independently proof-checked. Preserve historical provenance, counterexamples, and replay input dependencies.

## Canonical modules and interfaces

| Module | Primary reading | Interface / caution |
|---|---|---|
| Read-once arithmetic trees | [Incidence and recursive geometry](../../arithmetic-trees/recursive-arithmetic-geometry-xvii.md), [gate/face envelope](../../intersections/residue-face-envelope.md) | Leaf variables are distinct; sum is join for the conflict cograph, product is disjoint union. A maximal independent set is not necessarily maximum. |
| Exact state and resource optimization | [Residue-face envelope](../../intersections/residue-face-envelope.md), [exact cost fiber](../../arithmetic-trees/general-prime-magnitude-exact-cost-fiber/README.md) | Full residue and exact resource vector preserve the recurrence; marginal projections need not preserve feasibility. |
| Integer resource geometry | [Squarefree transfer](../../arithmetic-trees/prime-hypergraph-transfer.md), [precision holes](../../arithmetic-trees/precision-nonnormality.md), [fractional price advantage](../../intersections/prime-depth-price.md), [residue graph](../../arithmetic-trees/general-prime-cost-residue-graph/README.md) | LP prices are lower bounds, not attainable tree costs; additive valuation profits in a fixed product-only grammar permit residue-graph eventual periodicity, not arbitrary addition trees. |
| Shared exponent constraints | [Exact winding counts](../../arithmetic-trees/general-prime-exact-winding-counts/README.md), [joint fiber](../../arithmetic-trees/general-prime-magnitude-exact-cost-fiber/README.md) | Shared variables must remain shared. Intersect CRT classes and exact integer intervals, then enforce coupled capacities. |
| Integral filtered topology | [Prime forcing persistence](../../arithmetic-trees/general-prime-forcing-integral-persistence/README.md), [Boolean incidence Smith layers](../../dyadic-theory/boolean-incidence-homology-and-higher-2-primary-smith-layers.md), [cycle spectrum](../../intersections/boolean-cycle-spectrum.md) | Nonforcing filtration is integral and length-one persistent; it is not the incidence operator's Smith filtration. A chain map respecting both filtrations is required for any transfer of torsion claims. |
| Cost-filtered tensors | [Ferrers cut ranks](../../arithmetic-trees/general-prime-budgeted-cut-ferrers-rank/README.md), [balanced diagonal rate](../../arithmetic-trees/general-prime-budget-balanced-diagonal-rate/README.md) | Independent local restriction is not a joint cost mask. Exact rank, rectangle covers, and asymptotic diagonal subrank are distinct. |
| Target-specific deductions | [Ternary loss](../../intersections/ternary-loss-at-dyadic-roots.md), [atom degree](../../intersections/atom-degree-betti.md), [first-failure Betti](../../intersections/dyadic-betti-degree.md), [mixed saving budget](../../intersections/mixed-saving-budget.md) | Only use under the literal-one normalization, saving and minimality hypotheses specified in each source. |
| Certificates | [Verification](../../verification.md), [pure powers](../../dyadic-certificates/README.md), [mixed powers](../../mixed-powers/README.md) | Certificate completeness and empirical replay are separate. Do not promote an open frontier to a theorem. |

## Unified exact state lemma (deduction from the envelope recurrence)

Fix a finite alphabet of positive integer leaf labels with declared nonnegative integral costs. Record exact leaf count (to ensure a finite recursion even at zero cost), exact total cost, gate counts, residue modulo M, and an actual maximal independent-set witness size in the conflict cograph. Costs are additive over children plus fixed nonnegative fees for each root operator. For a given state retain the largest attainable value.

At an addition root the residue adds, gate and cost counters update additively with their root increments, and the witness size is either child's size. At a multiplication root the residue multiplies and witness sizes add. Enumerate all ordered leaf-count splits. For either rule, substituting the maximizing representative of each child state preserves all keys and cannot decrease the output (positivity). By induction on leaf count, the recurrence computes the exact maximum and an attaining witness. In particular one may take M to be the lcm of every required prime power; capped valuations then follow from the full residue, not vice versa. A magnitude threshold within a fully specified state is decidable by comparison to the maximum. An exact numerical equality query is NOT decided by this maximum.

This extends the literal-one residue-face envelope to fixed weighted positive alphabets without identifying the declared cost with integer complexity. The fixed two-atom product fiber can be treated more efficiently by its affine interval/CRT theorem; the finite-state lemma is the general baseline, not an asserted speedup.

## Exact boundary of compression

- For existence under an upper cost cap alone, with fixed grammar and residue, minimum-cost representatives suffice if all parent transitions depend only on that residue and costs add. Do not discard exact cost levels when the query requires an exact budget or a coupled resource.
- For a magnitude threshold at fixed exact resource state, keep the maximum; for two distinct objectives with no monotone scalar ordering, keep nondominated attainable pairs or a proven sufficient state.
- For rank of a product phase relation with a joint additive cost cap, keep the distribution of right costs in each matching phase and the distinct positive prefix lengths. The Ferrers theorem proves this is sufficient; cheapest-only compression is not. Its example gives rank 2,4,2 as the cap increases.
- For shared variables, independent child state substitution is valid only when it preserves the assignment of every shared variable. Store the boundary assignment or an exact compatibility relation. Independent feasibility, even all pairwise feasibility, fails: the exact-cost fiber example A=12, B=5, W=10, costs (2,1) reduces three tests to x>=2, x<=2 and x odd.

## Proof consolidation candidates (not certified equivalent)

1. Rank/residue: compare [ranked residue certificate audit](../../integer-complexity/rank-residue-audit.md), [ranked residue algebra](../../integer-complexity/integer-complexity-ranked-residue-audit.md), [envelope concentration](../../integer-complexity/ranked-envelope-concentration.md), and [affine spectrum](../../integer-complexity/ranked-residue-affine-spectrum-and-rank-barrier.md). Extract definitions and common lemmas once; keep distinct counting, audit, and concentration statements.
2. Spectral: compare [unified update](../../dyadic-theory/spectral-sequences-and-integer-complexity-unified-proof-update.md), [counterexample duality](../../dyadic-theory/spectral-sequences-and-counterexample-duality.md), [recursive spectral theory](../../dyadic-theory/recursive-arithmetic-spectral-theory.md). Normalize chain objects, filtration, coefficient ring, and differential before merging.
3. Prime geometry: the [recursive checkpoint](../../arithmetic-trees/recursive-arithmetic-geometry-xvii.md) and [resource checkpoint](../../arithmetic-trees/prime-resource-checkpoint.md) are hubs; cross-reference later exact precision, flow, and semigroup results rather than repeating the foundations.
4. Exact winding and budgeted cut proofs are specialized refinements, not redundant with CRT feasibility or unrestricted Smith-image rank. Balanced budget diagonal-rate is not a restatement of unrestricted order-tensor diagonalization.

## Pruning protocol

The [exact-duplicate manifest](exact-duplicate-manifest.json) identifies 79 identical blob classes with 163 noncanonical path aliases. Canonical means reading representative; packages preserve relative paths and manifests. Git already stores identical contents as shared blobs. There were no exact duplicate Markdown proofs at this snapshot. No physical files are removed in this pass: deleting replay-local copies or notes with distinct hypotheses based only on their names would risk invalidating certificates and losing proofs. For a future physical removal, establish reverse-reference and replay-manifest closure, run the original checks, and record old path, replacement path, source commit and exact equivalence or retained delta. Preserve independent proof methods even when their statements coincide.

The accompanying [proof inventory](proof-inventory.md) is a mechanically generated path map of Markdown files in the snapshot; it is not a validation of their mathematics. This module map is the short reading path, rather than 79 duplicate groups or hundreds of untriaged notes.


## Second pass — proof-level pruning and canonical dependencies

Five redundant proof passages were replaced by canonical references, preserving the original paths, section structure, pinned source versions, and independent evidence.

| Canonical proof | Pruned repetition | Retained distinction |
|---|---|---|
| [Ranked closure](../../integer-complexity/rank-residue-audit.md) | [Ranked residue algebra](../../integer-complexity/integer-complexity-ranked-residue-audit.md), §1 | Projection, root-tail certificates, verifier audit |
| [Quantitative concentration and rank barrier](../../integer-complexity/ranked-envelope-concentration.md), §§2,5 | [Affine spectrum](../../integer-complexity/ranked-residue-affine-spectrum-and-rank-barrier.md), §§2,4 | Alternative covering-based affine proof, independent implementation |
| [Logarithmic linearization](../../dyadic-theory/spectral-sequences-and-counterexample-duality.md), §2 | [Recursive spectral theory](../../dyadic-theory/recursive-arithmetic-spectral-theory.md), Theorem 6.1 proof | Exact moments, recursive rank, gain and defect |
| [Squarefree transfer](../../arithmetic-trees/prime-hypergraph-transfer.md), §2 | [Prime-resource checkpoint](../../arithmetic-trees/prime-resource-checkpoint.md), §2 | Six-prime recheck, catalogue improvement, optimization-model distinctions |

The spectral dependency chain is now explicit: integral logarithmic linearization reduces the full operator, [quadratic covariance](../../dyadic-theory/spectral/10-quadratic-covariance-and-first-bockstein-rank.md) computes the unit layer, [divided powers](../../dyadic-theory/spectral/13-divided-powers-of-logarithmic-operators.md) compute initial layers of powers, and the [cycle formula](../../intersections/boolean-cycle-spectrum.md) evaluates their ranks when the residual vanishes. None of those operations alone recovers all higher Bockstein layers. The [flat endpoint profile](../../dyadic-theory/spectral/04-flat-odd-sums-rigidity-gap-and-full-endpoint-profile.md) now points to the [complete flat-sum Smith spectrum](../../dyadic-theory/spectral/09-subsequent-proof-round-complete-flat-sum-smith-spectrum.md), retiring the stale open claim. In the latter note the endpoint congruence requires divisibility by 2^(m−1), not exact valuation, since G=2(M−k)(M−k−1) ≡ 2k(k+1) mod 2^m.

Keep the ordinary-complexity, arbitrary-weight, uniform-depth, fully robust endpoint, and fractional-cover cost models distinct. The squarefree transfer theorem and the weighted witness-packing theorem do not subsume each other, and the six-prime normalization retains unique hole and conductor results.

No replay files were removed and no historical numerical checks were rerun in this pass. Physical pruning remains contingent on checking package manifests and reverse dependencies.

## Third pass — general-tree state and feasibility

[General-tree state, feasibility and obstruction synthesis](general-tree-state-and-feasibility.md) combines S51/S59/S64/S65/S57/S62/S67 and the corresponding general-tree theorems. Three proof passages were pruned: four-candidate winding (superseded by two candidates), separate-prime tail cutoff (subsumed by joint divisibility), and repeated Ferrers-rank proof (canonical citation). Retained all distinct results and replay evidence; no whole-file deletion or historical replay. Input snapshot 4b1b36d.

## Orbit/derivative/relative Smith consolidation pass

[Canonical orbit, derivative and relative Smith reading map](../../dyadic-theory/spectral/orbit-derivative-relative-canonical-synthesis.md) now groups the five formerly separate navigation entries for Sections 61–65. It normalizes I=FR, J (joint orbit), D (differences), S (saturation of I), K=S∩J, and distinguishes their elementary exponents. It records the common numerical threshold r: orbit conductor exponent, maximum joint elementary valuation, first full Boolean derivative ideal, minimum odd-link face size and intrinsic zero-set vanishing degree. This equivalence is for the read-once sign-algebra class, not arbitrary weighted arithmetic or a proof of dyadic rigidity. Section 64's stale next-step instruction was replaced by a link to the subsequent Section 65 result and later refinements.

Commits: [canonical synthesis](https://github.com/nazobayrak/Integer-Complexity/commit/79b091c09c6abd15645edfd4c88595cfc44b8d30), [navigation pruning](https://github.com/nazobayrak/Integer-Complexity/commit/f61e990094e553dc6a04b3f6c074bc5a0954c9a9), [stale frontier correction](https://github.com/nazobayrak/Integer-Complexity/commit/14db3eeb80ca41f34f7dff5d235c61d2d54629dc). Sections 22, 61–65, 75 and 81 were read for this pass; the finite-difference overlap between Sections 63 and 75 is not duplicate mathematics, because one identifies normalized mod-two layers and the other generates an integral ideal in the full-leaf ring. The other linked refinements are reading pointers, not a new proof audit of their contents. No proof or replay files deleted; historical computations were not rerun.


## Third pass — forcing filtration and product-cost proof families

The following two families were read together; their overlapping notation should be treated as a common interface, not as grounds for deleting their distinct proofs.

### Prime forcing: canonical dependency chain

1. [Forcing and packing, §§1–2](../../arithmetic-trees/general-prime-forcing-packing-topology/README.md): for independently variable positive leaves with lower valuation requirements, the exact guaranteed valuation is the minimum original monomial weight. Integral dual-support packing attains it, and its fractional relaxation has the same value. Exact prescribed valuations are a different problem.
2. [Integral persistence, §§1–3](../../arithmetic-trees/general-prime-forcing-integral-persistence/README.md): for unit selection weights, the sublevels of that same grade have a filtered unimodular splitting into length-zero and length-one pairs. The bivariate birth/degree polynomial is the canonical unweighted homology calculation.
3. [Wedges and weighted Morse, §§1–3](../../arithmetic-trees/general-prime-forcing-wedges-weighted-morse/README.md): the weighted interval calculus generalizes the square splitting, the unweighted sublevel wedge classification strengthens the homology result, and the discrete Morse matching is a separate combinatorial proof. For arbitrary selection weights the integral barcode is known, but the unweighted wedge theorem must not be imported without proof.

For a common convention use shifted augmented degree d=|S| and grade b=g_T(S), with sublevel K_T(b+1). The signed face-grade polynomial E(z) in the first note and the birth polynomial B(z,t) in the second are linked by E(z)=(1-z)B(z,-1): a positive pair with birth b and lower shifted degree d contributes (-1)^d z^b(1-z), and a zero-length pair cancels. This is a direct consequence of the existing filtered basis theorem, not a new independent replay. It explains why the earlier Euler-characteristic recurrence is redundant for computing unweighted Euler characteristics once B is available, but still provides an independent low-information check. The older grade-one sphere proof and the later wedge classification have distinct topological content; retain both. The earlier open questions about unweighted wedges and weighted integral persistence are answered in the third note; weighted wedge classification remains unclaimed.

### Product grammars: distinguish four exact optimization interfaces

| Query | Canonical source | Retain the distinction |
|---|---|---|
| Single-prime minimum covering cost | [Finite residual multiset](../../arithmetic-trees/general-prime-cost-periodicity/README.md) | Exact at every positive level; elementary exchange proof works with nonnegative real charges. |
| Single-prime tail cost | [Residue graph](../../arithmetic-trees/general-prime-cost-residue-graph/README.md) | Reduced-cost shortest paths give a witnessed tail threshold and O(1) arithmetic lookup thereafter, not necessarily the earliest threshold. |
| Largest attainable cost under a phase-cell cap | [Phase-budget semigroup](../../arithmetic-trees/exact-phase-budget-semigroup/README.md) | Ordinary nonnegative cost increments, residue minima, no signed valuation slack; exact only for freely available increments. |
| Fixed output residue, including nonunit factors, and multiple valuation thresholds along a monotone ray | [Nonunit periodic rays](../../arithmetic-trees/general-prime-nonunit-periodic-rays/README.md) | Finite preperiod/cycle branch reduction and Presburger eventual affine-periodicity for fixed positive integral charges; no effective small onset claimed. |

All four use fixed outer-product or phase-cell models; none implies general unrestricted arithmetic-tree or literal-one optimality. The two shortest-path constructions should not be conflated: one minimizes reduced charge on signed valuation residues, the other computes least representable cost on cost residues. Likewise the all-level finite residual proof is not superseded by a tail-only formula. No source file or replay in these families is certified physically redundant.

### Duplicate recheck

Recursive tree 11526cb4da09ed098ecfeb3f31530aea41fdd598 contained 2,001 blob paths, 79 identical-content groups and 163 additional aliases, with no identical Markdown, TeX or text proof files. Identical hashes alone do not establish interchangeable relative paths. The replay-local checksums, scripts, and JSON inputs remain intact. No physical removals or numerical reruns in this pass.


## Fourth pass — budget-cut rank and Smith torsion

The canonical one-resource nested-prefix argument is now the [Ferrers cut lemma](../../arithmetic-trees/general-prime-budgeted-cut-ferrers-rank/README.md). Its disjoint blocks may be indexed by matched phase or exact crossing tuple, but a phase must not replace an exact tuple if the original problem requires equality of shared assignments. The [scalar budget-gluing proof](../../arithmetic-trees/budget-gluing-cut-rank/README.md) now cites this lemma instead of repeating the unit-minor and rectangle-cover arguments; its binomial counting formula, boundary interpretation, error estimate and replay are retained. The historical source remains in Git.

| Scope | Exact invariant and canonical source |
|---|---|
| Full product residue universe, arbitrary composite modulus | [Product cut](../../arithmetic-trees/general-prime-product-cut-rank/README.md): local zero-threshold or unit-class blocks, CRT product, unit Smith factors. Restricted menus need not attain full-universe rank. |
| Exact disjoint phase blocks with one joint cost cap | [Ferrers cut](../../arithmetic-trees/general-prime-budgeted-cut-ferrers-rank/README.md): distinct nonzero prefix lengths, same rank over every field, matching Boolean rectangle number, total unimodularity. |
| Exact crossing tuples with private slot budgets | [Budget gluing](../../arithmetic-trees/budget-gluing-cut-rank/README.md): the same scalar lemma plus tuple-counting and explicit binomial dimensions. |
| Two budgets, one right-side Pareto antichain in each block | [Interval cut](../../arithmetic-trees/two-budget-interval-cut-rank/README.md): endpoint incidence graph, rank = vertices minus connected components, total unimodularity. Scalar prefixes are the star-graph case: each distinct positive prefix adds one edge from the common start to a distinct endpoint. |
| Two budgets, two dominance layers | [Dominance torsion](../../arithmetic-trees/two-budget-dominance-torsion/README.md): the block with I_m, two all-ones borders and corner 1 has Smith diagonal (1 repeated m times, m−1); arbitrary cyclic torsion is possible. Three resources are not needed for this obstruction. |
| Implementation with heterogeneous matched blocks | [Phase-keyed pilot](../../arithmetic-trees/phase-keyed-cut-rank-pilot/README.md): endpoint compression when the antichain check passes; otherwise its existing dense fallback is only F_37 rank, not certified rational rank. |

The pilot wording was corrected using the existing m=38 two-layer example: determinant −37, rational rank 39, rank 38 over F_37. No timing or replay results were altered. One-resource rectangle-cover equality does not automatically generalize to two-resource interval support, and field-independent rank does not imply that a cost mask is a local linear restriction. Preserve the separate error-transfer hypotheses, independent benchmarks, and full-residue CRT proof.

Pruning in this pass: one duplicate mathematical argument replaced by a canonical proof reference; one overly broad fallback description narrowed. No entire files removed; no numerical replays rerun.

## Structural divisibility and reconstruction pass

[Canonical structural divisibility, reconstruction and forcing interfaces](structural-divisibility-and-reconstruction.md) joins controlled divisibility-oracle reconstruction, weighted persistence, support polytopes, unconditioned density collisions, and the finite-difference coefficient principle. The degree-indexed sparse perturbation profile specializes to the two-state fixed-divisor gcd fold when support constraints are forgotten; the local multiplicity floor is a distinct tree-specific lower bound, with attainment supplied by the same finite-difference lemma. Two redundant passages in the one-prime reconstruction note were replaced with canonical references (cotree reconstruction and finite-difference attainment), retaining its unique results and replay. Concurrent cograph packing and transversal pruning is recorded separately. No whole files were deleted or historical replays rerun.

## Uniform robustness and finite-core proof pruning

Canonical source for the prime-adic perturbation definition, difference valuation d_p=max(1,r_p), recurrence, and coefficient formula is [joint-prime theorem, §2](../../arithmetic-trees/joint-prime-robustness-and-finite-core-audit.md#2-prime-adic-perturbation-theorem-proved). Removed duplicate recital from Chapters VIII and IX. [Chapter VIII, §§1,3](../../arithmetic-trees/prime-robustness-polytope.md) retains the finite polytope certification (L<2 sum C(p)) and common additive-root estimate L<=2Q_w+2 sum w. [Chapter IX, §3](../../arithmetic-trees/robustness-facets-and-fully-robust-complexity.md#3-real-weight-gap-cores-and-growth) is the canonical flattening/core proof, valid for arbitrary real feasible prices; Chapter VIII's rational core result follows using the explicit gap 1/M for a denominator M. The dependency is acyclic at theorem level: IX uses only VIII's additive-root estimate, and VIII invokes the subsequent flattening argument. Preserved the stronger specialized two-prime bound L<=2Q+6 and core cost <=8Q, four-prime 34q bound, all equality classifications, facet proof, endpoint monoid growth, fully robust integer program, and eventual periodic ray error. These are not redundant. The real-weight theorem concerns real prices on **uniform literal-one robustness**, not heterogeneous leaf weights or arbitrary weighted arithmetic trees. The free-endpoint G problem and fully robust smooth endpoint R remain distinct unless the hypotheses of squarefree transfer give equality.

Changed [VIII](https://github.com/nazobayrak/Integer-Complexity/commit/84cb89549abe92edf191c316bb6207eac881d1d7), [IX](https://github.com/nazobayrak/Integer-Complexity/commit/663f2e66e23a8c5ae2eacced8db83df2416bd403), and [arithmetic-tree guide](https://github.com/nazobayrak/Integer-Complexity/commit/c81ce4b0047482e81b2599a0f49325156a8e5fe1). No files or replay inputs removed; no numerical checks rerun.


## Fifth pass — growth normalization and residue-conditioned magnitude

Two repeated explanations of the positive-polynomial simplex maximum were replaced by references to their canonical dependencies. The reduction to a new polynomial inside each residue cell is explicit, and the repeated-slot statement now says that **a** maximizing vertex exists, not that every maximum or witness has at most one boosted slot.

### Canonical growth interfaces

| Query / hypothesis | Source and exact output |
|---|---|
| Literal ones, fixed leaf and gate counts | [Balanced block normalization](../../arithmetic-trees/general-arithmetic-theory-sharp-growth-by-gate-count.md): coefficientwise majorant after translating each distinct leaf by one; exact maximum E(L,p), where p is one plus the product-gate count. |
| Additive root, both children at least h | [Sharp additive-root envelope](../../arithmetic-trees/general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md): exact endpoint optimization over child gate counts, using discrete convexity and a logarithmic scan in h. |
| Same additive-root constraint, no multiplication by a unit | [Unit-free correction](../../arithmetic-trees/general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md): exact feasibility thresholds and equality with the unrestricted maximum on admissible profiles. Do not discard this feasibility result. |
| Actual maximal independent-set witness size as an extra key | [Joint gate/face normalization](../../arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md): exact product of witness pieces; distinct from intersecting marginal bounds. |
| Fixed residue in addition to gate/face keys | [Residue-face DP](../../intersections/residue-face-envelope.md): maximum at each full state, not target equality. Its gate counter g is p-1. At modulus one it gives the same unconstrained-residue joint maximum, by an independent recurrence. |
| Arbitrary positive alphabet with prices and fixed operator fees | [Weighted bounded-defect normal form](../../arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md): rotation-based value majorization at fixed multiset and gate counts, efficiency bound and finite near-efficient templates. Preserve its separate constructive proof and weighted defect accounting. |

For the literal-one state, the unconditional bound E(L,p) may replace a residue-conditioned entry only as an upper bound. Balanced-block normalization does not preserve value or residue; the full-state recurrence preserves the key. Similarly the weighted normal form's preliminary majorant is not an exact value equivalence, whereas its subsequent bounded-defect template representation does preserve value and shifted cost. The shared symbol E in various notes must be read with its local arguments: unrestricted integer-break growth is the maximum over p, not a fixed-gate envelope.

### One simplex lemma, distinct exact algorithms

- [Positive-polynomial vertex lemma](../../arithmetic-trees/tensor-geometry-overlap-and-positive-polynomial-envelope/README.md): positive coefficients, common base, nonnegative independent exponent increments, one integral simplex budget. A maximum occurs at a vertex; the multilinear derivative formula is an additional special case, not needed for repeated variables.
- [Residue-conditioned vertex envelope](../../arithmetic-trees/residue-conditioned-vertex-envelope/README.md): finite preperiod/cycle cells, freeze preperiod slots, substitute the free slots as b^(a_i)u_i, use base b^p and budget floor((B−sum a_i)/p). The proof now invokes the preceding canonical lemma instead of repeating its convexity argument. Retain the phase construction and all exact replay cases.
- [One repeated slot saturation](../../arithmetic-trees/shared-slot-budget-saturation/README.md): exact shared-phase synchronization, charged once in this model; apply the residue-cell lemma in distinct slots and split shared versus private boosts. The duplicate convexity explanation was replaced by its canonical reference.
- [Fused support join](../../arithmetic-trees/shared-slot-fused-budget-support/README.md): reuses the original channel-zero cost support and caps each shared-exponent bucket; it is a matched implementation improvement, not a new general maximum theorem.
- [Univariate weighted two-prime budget sweep](../../arithmetic-trees/general-prime-budget-magnitude-envelope/README.md): a different interface with arbitrary declared charges and finite right-option menus; monotonicity in a single numeric input, not common-period simplex geometry. Keep its exact joint congruence method and independent examples.

The phase-cell budget semigroup theorem from the third pass is relevant when costs/strides differ. It certifies attainable cost caps under free increments, but does not turn unequal-stride integer cells into common-period simplexes. None of the maximum-only reductions preserves every numerical witness, and the maximum above a proposed exact target does not certify its attainability.

Pruning: two redundant convexity explanations replaced by canonical references with explicit substitutions. No whole source files, independent proof arguments, or replay code removed. Numerical replays were not rerun.

## Exact gate and maximal-face growth consolidation

The [canonical growth-envelope reading order](../../arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md#canonical-growth-envelope-reading-order) groups four previously separate arithmetic-tree index entries and links the residue-conditioned extension. The old scalar maximal-face envelope in [Residual skeleton XXXII, §3](../../integer-complexity/residual-skeleton-xxxii.md#3-sharp-coefficient-mass-bound-at-fixed-witness-size) is exactly the marginal of the joint gate-and-face theorem: for fixed piece sizes r_i, maximize each inner balanced product over its independent free gate count k_i to get M(r_i−1), retaining the singleton value 1. The duplicate scalar absorption proof was replaced with this derivation and pinned to its verified historical source. The projection theorem, coefficient-mass and digit sieves, constrained additive-root formula, and independent finite checks remain unchanged. The unit-product correction's completed second-invariant research objective now links to the joint theorem, without implying that independent resource constraints or a solver speedup have been proved. The general residue DP is not interchangeable with coefficientwise normalization: the latter need not preserve residues or attainable output.

Commits: [marginal proof pruning](https://github.com/nazobayrak/Integer-Complexity/commit/4a77c04255d476b4e4adc27c7e66d347332cdeff), [frontier correction](https://github.com/nazobayrak/Integer-Complexity/commit/b1290ef5a1ea97f44b0d1832974dab852be0daa9), [reading map](https://github.com/nazobayrak/Integer-Complexity/commit/36f33f39c06b19e24b14f7d498a52b440e5a50ae), [index pruning](https://github.com/nazobayrak/Integer-Complexity/commit/28b6e5a58828557c791065d2941b39c1313fb018). No entire files deleted, no historical replays rerun. Scope is displayed literal-one trees, not heterogeneous labels or arbitrary charged grammars.

## Contextual descent consolidation

[Canonical contextual descent hierarchy](contextual-descent-canonical-map.md) integrates cyclic multiway fragment counting, complementary radix capacity, carrier mass and locality, digit-sensitive activation, signed increments, and adaptive all-cut fixed-window optimization. Two repeated counting passages were replaced by the canonical cyclic lemma; the signed-profile predecessor now points to the completed adaptive theorem. Unique accounting refinements, proof hypotheses, historical checks and cheaper screening algorithms remain. No whole-file deletion or historical replay.


## Sixth pass — prime-power fibers, weighted joins and residue interfaces

### Canonical fiber and optimization hierarchy

| Problem | Canonical source | Exact scope |
|---|---|---|
| Affine single-occurrence row modulo p^q | [Laminar cut](../../arithmetic-trees/general-prime-power-laminar-cut/README.md) | Empty or one residue class by gcd/unit inversion; laminar support implies total unimodularity on arbitrary menus. |
| Affine row at two primes | [Reversed-digit rectangle index](../../arithmetic-trees/general-prime-two-factor-rectangle-join/README.md) | One rectangle after separate local solves; static minimum declared charge with no other coupled constraints. |
| Quadratic repeated slot | [Quadratic fiber](../../arithmetic-trees/general-prime-quadratic-fiber-join/README.md) | At most two balls per prime, four rectangles jointly; direct discriminant proof including p=2 and singular roots is retained as an independent constructive specialization. |
| One common slot of degree d | [Degree-limited fiber](../../arithmetic-trees/general-prime-repeated-slot-degree-bound/README.md) | At most max(1,d) balls per prime; degree-budget proof handles content removal and singular branches. The ball count is known literature, not a priority claim. |
| Two independent slots with xy=t | [Product cut](../../arithmetic-trees/general-prime-product-cut-rank/README.md) | Full residue universe has exact rectangle number and rank given by CRT product; its zero-target q+1 obstruction is now the canonical proof cited by the degree-limited note. |
| Cheapest option with magnitude threshold | [Quadratic magnitude sweep](../../arithmetic-trees/general-prime-quadratic-magnitude-sweep/README.md) | Descending monotone numeric cutoff; insertion-only extension of the rectangle index. Duplicate index explanation is now delegated to the canonical static structure with initialization and update differences retained. |
| Fixed batch product target and magnitude threshold | [Product weighted sweep](../../arithmetic-trees/general-prime-product-weighted-sweep/README.md) | Normalized-unit equality keys plus capped valuation suffixes; lower-dimensional data structure rather than a general polynomial fiber solver. |
| Largest value under a budget and joint residues | [Budget magnitude envelope](../../arithmetic-trees/general-prime-budget-magnitude-envelope/README.md) | Ascending charge sweep with range maxima; not a minimum-charge query or exact equality witness enumeration. |

The full-universe CRT rank theorem does not contradict the laminar note's composite obstruction: the former is specifically xy=t on the complete product of residue universes, whereas the latter restricts (x+1)(y+1)=0 to correlated finite menus across prime coordinates. Restricting a matrix with unit nonzero Smith factors need not preserve that property; a rank upper bound is inherited, a unit maximal minor need not be. In particular the full product-cut proof does not assert total unimodularity for the composite full matrix. The weighted range index solves actual matching constraints rather than using rank as a proxy.

### Preserve two different linear residue reductions

[Prime-power row compression](../../arithmetic-trees/prime-power-residue-row-compression/README.md) keeps the same homogeneous kernel and bounds the number of equations by the number of slots; division of all active rows by p must also divide their active modulus. [Private-coordinate projection](../../arithmetic-trees/prime-power-interface-projection/README.md) instead existentially removes a free variable: pivot coefficient p^v leaves a divisibility constraint on its remaining affine term. Dropping that constraint would be unsound; fixing or bounding the private variable changes the projection problem. These two reductions are not redundant.

The [winding-count note](../../arithmetic-trees/general-prime-exact-winding-counts/README.md) already marks its older four-candidate bound as superseded by the [two-endpoint sign-class theorem](../../research-tracks/ic-s67/two-prime-winding-counts-dec15.md). Keep its historical four-candidate replay and uniform-capacity cut formulas rather than treating them as tests of the new algorithm.

Pruning: one repeated zero-target rectangle-cover proof and one repeated range-index description replaced by canonical references. The degree-bound, quadratic discriminant, CRT, weighted sweep, and projection proofs remain distinct. No whole files removed, no numerical replay rerun.

## Certificate-frontier wording and cleanup tally

Two historical notes now point explicitly to the canonical [pure](../../dyadic-certificates/README.md) and [mixed](../../mixed-powers/README.md) status pages rather than allowing older cutoffs (126, 134, 77) to be mistaken for the current reported frontier. The underlying historical arguments and their scope remain unchanged. As of this pass the status pages report pure equality through 140 and mixed through binary exponent 84 at all ternary heights, with their stated certificate dependencies. These are archive reports, not newly replayed certificates. Changes: [joint prime note](https://github.com/nazobayrak/Integer-Complexity/commit/eea89a3b6f3890dcb24831a1927b7f48281f5c47), [historical candidate analysis](https://github.com/nazobayrak/Integer-Complexity/commit/4f0ae010bba653eb9c5fc4d32772315f3b2bda8d).

The Git comparison of baseline 0225bc6 to 46c29f9 (before this pass) reported 59 commits, 33 modified files, 10 added files, zero deleted files, 92 removed/replaced original lines and 2,157 added lines. This is a net diff, not a count of false statements or all intermediate edits. The original duplicate manifest records 163 aliases in 79 groups, totaling 503,231 logical duplicate bytes, already shared as blobs by Git; all but one group are entirely in certificate/package directories. The remaining group is a certificate replay mirrored in code/. No physical deletion is certified by the manifest alone.


## Seventh pass — structural identifiability and prime-valuation laws

The [structural divisibility and reconstruction map](structural-divisibility-and-reconstruction.md) already covers the one-prime oracle, sparse perturbations, weighted persistence, Newton polytopes and density collisions. Read its §§1–3 together with the [disjoint-hole interaction rule](../../arithmetic-trees/general-prime-interaction-order/README.md). The remaining distributional interfaces are:

| Interface | Canonical result |
|---|---|
| Independent Haar inputs, global or conditional | [Local zeta laws](../../arithmetic-trees/general-prime-local-zeta-distributions/README.md): centered mixture recursion, exact capped laws, rational generating functions and structural leading pole order. |
| Unconditioned inverse laws | [Inverse zeta structure](../../arithmetic-trees/general-prime-zeta-inverse-structure/README.md): distributional reduction, root arity and flat sum-of-products reconstruction from all-prime densities within that class. Full reduced-tree injectivity remains open. |
| Controlled Haar scales | Same inverse-zeta note, §4: negative pair weights isolate monomial cooccurrence via the minimum support valuation; binomial(n,2) exact pair experiments. |

The ten-leaf reduced density collision is distinguished modulo 4; a first-level collision does not prove a full-zeta collision. Distinguish minimum valuation (multiplicity), leading pole order and the complete law at a fixed residue point. Distributional reduction is not AC flattening. Controlled experiments do not settle black-box divisibility query complexity and require the exact oracle specified in each proof, not random samples. The nonforcing filtration is not automatically the divisor-breaking perturbation complex.

The controlled-scale proof now cites the common Boolean coefficient argument while retaining its normalized polynomial and positive-measure attainment. Four stale or overly broad research directions were annotated; all recovery proofs and replays were retained. The [full historical pass](https://github.com/nazobayrak/Integer-Complexity/blob/a003e4e99256258733b476d340e818c4aada7e01/research-ops/consolidation-2026-12-15/README.md#seventh-pass--structural-identifiability-and-prime-valuation-laws) is pinned for provenance. No historical replays rerun or source files deleted.


## Correction, activation and extraction consolidation

[Canonical correction budgets, activation and extraction](correction-activation-and-extraction.md) unifies the retained-tree defect/gain ledgers, short- and long-carrier activation, budgeted congruence content and joint support certificates, and the distinction between exposed factors and numerical divisibility. Two repeated passages were centralized (activation interval proof and unbudgeted gcd fold), retaining the scalar short-carrier optimizer and arbitrary independent finite-domain extension. No whole-file deletion or historical replay.

## Asymptotic-rigidity synthesis pruning

In [the asymptotic synthesis](../../integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md), §16.4's direct-cost-ten theorem is subsumed by §17.6's direct-cost-eighteen theorem; retain the independent budget-nine screen and finite regressions, but defer the induction and local replacements to the stronger proof. §18.4's one- and two-saving leading constants follow from the general labelled-forest count in §19.3 (automorphism orders 2 and 1 respectively); retain the special-case constants and core list, and pin the older proofs in Git. Two stale research goals were updated. [Pruning commit](https://github.com/nazobayrak/Integer-Complexity/commit/bebab4595aeb0ee93a1a940bf45dfd49c99a42a9) reduces that note by 2,473 characters and 14 lines net. No source file deleted, no numerical replay rerun, no new mathematical range certified.


## Eighth pass — higher spectral cancellation

The [canonical orbit/derivative/relative synthesis](../../dyadic-theory/spectral/orbit-derivative-relative-canonical-synthesis.md) now includes the additive cancellation dependency chain from Sections 82–91. The [original diagonal-only family corollary](../../dyadic-theory/spectral/85-cancellation-vanishing-conjecture-disproved-diagonal-detection.md) delegates repeated flat-four binomial accounting to [Section 91](../../dyadic-theory/spectral/91-infinite-dyadic-family-and-exact-recovery-of-the-second-correction.md), where the stronger doubled bound is proved. The more general diagonal theorem and historical disproof remain intact.

The precise hierarchy is integral projection correction, structural depth threshold, diagonal detection, normalized binary intersection at the deepest layer, independent finite equality certificate, phase-separated integral moments, and marked tensor propagation. For A_k=(flat4)^k, the bound is Δ_i(A_k+A_k)≥2G_i(A_k); equality is known in the k=2, i=1 example (Δ₁=2, U₁=62, G₁=60), not for general k. The finite computation is retained independently of the symbolic bound. These are saturation spectra and nonoptimal displays, not ordinary multiplication Smith spectra or new minimal-complexity certificates.

One superseded family calculation consolidated, two reading maps updated. No source files or replay code deleted; no numerical checks rerun.

## Ternary digits, growth shells and sparse factors consolidation

[Canonical ternary digit, growth-shell and sparse-factor reading map](ternary-digits-growth-shells-and-sparse-factors.md) connects sharp digit-sum bounds, cutoff-dependent expansion ceilings, exact windows, asymptotic shell width, explicit shell grammars and stable sparse-factor cost. Three repeated passages were centralized (weaker digit induction, cutoff-seven charge proof and paired-ray joint-gap proof). The paired-ray note now identifies its wider all-scale successor; independent root-count methods, explicit thresholds, grammar exceptions and replays are retained. No entire file was deleted and no historical benchmark was rerun.

## Hierarchical precision: superseded fixed-width amplification bounds

In [hierarchical precision decomposition](../../arithmetic-trees/hierarchical-precision-decomposition-proof-and-nonsmooth-circulation-obstruction.md), the fixed-width sublinear-loss and strict linear-loss estimates in the older shielding sections follow from §13's width-uniform estimate log₂ b≤θ D_E+O(log₂(D_E+2)), θ=log₂(7/2)/2<1. For the older stated c_r, θ<1−c_r, so the logarithmic error is absorbed into the coefficient gap and an additive constant. Replaced the repeated fixed-width fast-run and actual-defect ledgers with these deductions; preserved the persistent-prime/leading-coefficient bounds and nonsmoothness-independent no-return comparison, including the independent primitive-divisor proof. The earlier complete proofs remain linked to [their pinned historical version](https://github.com/nazobayrak/Integer-Complexity/blob/5e074280d0a89b9b3961385cfe65eb576694e9a5/arithmetic-trees/hierarchical-precision-decomposition-proof-and-nonsmooth-circulation-obstruction.md). The stronger result still only applies to the specified unshifted depth-three shielding architecture. [Pruning commit](https://github.com/nazobayrak/Integer-Complexity/commit/7ef8cbe0bdce6ed9813f49d043eba4d4c77bd8f8) removes 3,479 characters and 8 lines net from the source document. No entire files removed, numerical replays rerun, or new certificate range asserted.


## Ninth pass — activation compression and deformation

The deformation results are now organized by invariant rather than repeating the same generalized-inverse or activation-coefficient argument for each family.

| Canonical source | Retained scope |
|---|---|
| [46](../../dyadic-theory/spectral/46-exact-weighted-activation-compression-for-binary-block-sums.md) | Integral filtered activation projection, exact compression of κ, μ_m and endpoint index j; anchor bound for arbitrary binary partitions. |
| [47](../../dyadic-theory/spectral/47-complete-precision-and-rigidity-for-sums-of-equal-binary-blocks.md) | Complete equal-depth precision profile, active-sector decomposition, degree-restricted generalized inverse and sharp rigidity for a power-of-two number of blocks. |
| [48](../../dyadic-theory/spectral/48-common-depth-deformation-and-an-unequal-rigid-family.md) | All-depth top-activation cancellation and conditional propagation of rigidity; unequal family (s,s,s+1) with independently checked integer Smith base. Its common-depth Smith bound is now explicitly the core-free case of 52.3. |
| [50](../../dyadic-theory/spectral/50-weighted-activation-compression-with-arbitrary-odd-cores.md) | Odd-core coordinates as spectators in the filtered projection; zero depths allowed in compression. |
| [51](../../dyadic-theory/spectral/51-universal-affine-deformation-laws-for-endpoint-degrees.md) | Eventual affine endpoint degrees, slopes t−1 and 1; finite precision constraints versus integral zero-avoidance lattice. The repeated all-depth top-activation proof now cites 48.2 with its spectator-variable justification. |
| [52](../../dyadic-theory/spectral/52-entire-active-sector-smith-deformation-with-odd-cores.md) | Positive-depth odd-core active sectors, exact affine minor valuations and eventual fixed-sector Smith laws, generalized-inverse bound. Use all nonempty active subsets after a positive depth increase, even ones absent at the base depth. |
| [53](../../dyadic-theory/spectral/53-two-unequal-depth-odd-core-families-and-finite-certificates.md) | Two additional exact unequal odd-core families, retaining the finite precision and modular Smith certificates with finite-rank checks. |
| [54–55](../../dyadic-theory/spectral/54-restriction-comparison-for-smith-depth.md) | Separate universal restriction comparison and [binomial witnesses / flat-heavy rigidity](../../dyadic-theory/spectral/55-universal-binomial-precision-witnesses-and-the-flat-heavy-class.md), including unscaled summands. Neither requires the common positive-depth hypothesis. |

For positive depths s_i and t≥2 with odd cores and a pure dyadic endpoint, the three eventual slopes under a common depth increase h are (t−1,1,t−1) for (μ,κ,λ_max). The intercept identities are not proved in general; fixed-sector Smith laws are not an ordering law for the entire growing spectrum. The all-depth upper bound on μ is not merely eventual. Compression with zero-depth blocks does not authorize use of the positive-depth active-sector formula in that case.

The earlier proposed odd-core extension in 48 is now marked as resolved by 50–52; the general anchor equality and intercept identities remain open. No new optimality-sensitive bound follows from the common positive-depth examples. Two duplicate proof passages consolidated, independent family certificates and replay details retained. No whole files removed and no numerical replays rerun.


## Tenth pass — general complexity defect and ternary digit bounds

The ordinary literal-one defect theory is consolidated by scope. Let δ(n)=C(n)−3log₃n and s₃(n) be the ternary digit sum.

| Canonical source | Result and role |
|---|---|
| [Canonical digit-sum and cutoff hierarchy](ternary-digits-growth-shells-and-sparse-factors.md#1-digit-sum-filters-and-exact-windows) | Sharp digit-sum bound also holds for stable defect; weaker integer screen and cutoff-seven benchmarks are historical. The [adaptive expansion theorem](../../integer-complexity/adaptive-digit-expansion-bound/README.md) gives C(3^k−2^k)≥3k+log₂k−O(log log log k). The obsolete k≥750,000 threshold is superseded; [cutoff-45 windows](../../integer-complexity/near-ternary-power-windows/README.md) give the explicit table below. |
| [Cutoff-sixteen forest](../../integer-complexity/cutoff-sixteen-odd-forest/README.md) and [cutoff-45 divisibility forest](../../integer-complexity/cutoff-45-divisibility-forest/README.md) | Separate exact target-specific certificates C(3^200−2^200)≥607 and ≥608, respectively. Retain the former as independent weaker verification and structural baseline; the latter uses additional joint divisibility and cofactor constraints. |
| [Residue/digit/defect additive sieve](../../integer-complexity/residue-digit-defect-additive-sieve/README.md) | Combines lower child magnitude, residue classes and digit caps at a specified additive root. A surviving allocation is not a witness; product roots are not covered. |
| [Joint link/addition budget](../../integer-complexity/arithmetic-structure-and-proofs-joint-link-and-addition-defect-budget.md) | δ≥ε(τ+B) for every optimal display, including additive fours; B counts additions of value at least four. |
| [Value-sensitive ledger](../../integer-complexity/arithmetic-structure-and-proofs-value-sensitive-defect-ledger.md) | Stronger per-gate charges after normalizing every four to 2×2. Not interchangeable with the all-display joint budget because normalization changes τ and the counted gates. |
| [Weighted correction hierarchy](../../integer-complexity/weighted-correction-budget-hierarchy.md) | Large-sum extraction bound on the total discarded smaller-branch cost, not simply the number of additions. Its exponent-141 atom exclusions are separately scoped and not a substitute for the unrestricted certificate frontier. |

For G_k=3^k−2^k, the current sufficient all-tail thresholds in the cutoff-45 table are:

| Lower bound | All k at least |
|---|---:|
| 3k+3 | 16 |
| 3k+4 | 23 |
| 3k+5 | 61 |
| 3k+6 | 119 |
| 3k+7 | 246 |

The stronger individual result C(G_200)≥608 is not a claim for all k≥200. The uniform digit-sum coefficient being sharp at n=2 does not make the asymptotic coefficient for near-ternary gaps sharp. None of these gap results is a bound of the form C(2^k)≥2k. Keep the precise cost conventions, normalizations and matched replay counts.

Pruning: removed the redundant conservative gap derivation in the original integer-screen note (historical version pinned), annotated the old cutoff-seven thresholds with their superseding results, and retained distinct defect ledgers and exact certificate replays. No numerical replays rerun and no whole files deleted.

## Inverse precision and finite-level recovery pruning

The weaker inverse-precision catalogue proof is now a corollary of the [born-subset theorem](../../arithmetic-trees/prime-hypergraph-transfer.md#1-unconditional-finite-catalogue-improvement); the ray slope criterion in Chapter XV cites the stronger [Chapter XVI theorem](../../arithmetic-trees/attainment-finite-generation-and-precision-barriers.md#1-ray-criterion-corrected). Original proofs: [XII](https://github.com/nazobayrak/Integer-Complexity/blob/0d08574a9a35622f45706ca02001fea0d51265ab/arithmetic-trees/inverse-precision-duality.md) and [XV](https://github.com/nazobayrak/Integer-Complexity/blob/0d08574a9a35622f45706ca02001fea0d51265ab/arithmetic-trees/critical-precision-and-uniform-stabilization.md). The cofactor note uses the canonical perturbation recurrence; the older hole example and inverse-precision note now link the complete uniform six-prime classification, without claiming the arbitrary-real-weight optimum or ordinary complexity classification. Net 730 characters removed across four source files, excluding this audit entry; no files created or deleted and no numerical replay. Independent checks and cofactor-specific catalogue proofs retained.


## Eleventh pass — growth shells and exact inverse membership

Use H_b(θ)={n:C(n)≤b, n>θE(b)}, where E is the usual exact-budget integer-break maximum. Exact-b attainability equals at-most-b attainability by padding with unit factors, but shell membership proves minimality only when the previous-budget maximum is below the shell. The strict inequality matters at transition thresholds.

| Canonical source | Scope |
|---|---|
| [Four-fifths shell](../../integer-complexity/four-fifths-growth-shell/README.md) | Exact bounded lists (two or three values for b≥9), ternary periodicity; predecessor dependency for several lower shells. |
| [Three-quarters shell](../../integer-complexity/three-quarters-growth-shell/README.md) | Finite prefix plus at most one large atom 3^j+1; exact complexity b and linear width along class b≡1 mod 3. |
| [Two-thirds shell](../../integer-complexity/two-thirds-growth-shell/README.md) | Large unit-additive predecessors from four-fifths lists, small cutoff eight; budget membership need not imply minimality. |
| [Five-eighths shell](../../integer-complexity/five-eighths-growth-shell/README.md) and [three-fifths shell](../../integer-complexity/three-fifths-growth-shell/README.md) | Cutoff eleven, one large unit atom; the lower threshold requires the additional atom 65 at cost 13. The shared nonunit root caps now have one proof reference. |
| [Above 9/16](../../integer-complexity/linear-shells-above-nine-sixteenths/README.md) | Earlier width range, superseded in scope by the half-transition theorem, but explicit seven-twelfths grammar and matched replay retained. |
| [Half-transition theorem](../../integer-complexity/half-growth-shell-width-transition/README.md) | General O_θ(b) exact candidate grammar for fixed θ>1/2; O(b²) at θ=1/2 with matching quadratic family along b≡2 mod 3. |
| [Leading coefficients](../../integer-complexity/linear-growth-shell-leading-coefficients/README.md) | Explicit slopes above 3/5, for distinct values not formula counts. |
| [Eventual affine residue counts](../../integer-complexity/eventual-affine-residue-shell-counts/README.md) | Exact eventual affine counts for θ>1/2 at each fixed modulus and period class; no universal explicit onset provided. |
| [Eight-fifteenths exact ledger](../../integer-complexity/exact-eight-fifteenths-shell/README.md) | Explicit disjoint membership compiler and counts 9K−6, 20K−45, 13K−11 at b=3K+s, K≥120; direct query avoids scanning the exponent interval. |

The general linear-width theorem supersedes the earlier 9/16 range, not its specific finite-prefix enumeration. The eventual affine theorem establishes the existence of constant scalar offsets (modulus one) but does not certify the numerical offsets of the earlier finite leading-coefficient replay. At 8/15 the explicit ledger supplies such a certified onset and offsets. At θ=1/2 the quadratic lower family is along a specific budget class, not a statement of quadratic growth in every class.

The old factor-5199 comparisons use a retired 14-ID control; their overlap with mod-8/27/32 maxima must not be mistaken for new frontier closures. The half-transition note's four extra allocations were relative to a different light eight-root baseline, not the strongest certificate. No new dyadic lower bound follows from these consolidation edits.

One duplicate root-cap derivation pruned and two supersession/precision annotations added; exact shell grammars, finite boundary exceptions, inverse ledgers and matched replay code preserved. No whole files removed and no numerical replays rerun.

## Squarefree transfer and fractional compatibility pruning

The older first-alternative-only coalition criterion in [fractional compatibility, §4](../../arithmetic-trees/prime-fractional-compatibility.md) is now a specialization of the stronger squarefree transfer theorem; the local necessary inherited-depth inequality J>m(p)r_p and all capacity-packing evidence are retained. [Prime-resource checkpoint](../../arithmetic-trees/prime-resource-checkpoint.md) delegates its repeated optimal-block catalogue derivation to the canonical born-subset theorem. [Precision nonnormality](../../arithmetic-trees/precision-nonnormality.md) replaces its historical ray upper bound by the subsequent exact uniform formula G(kx)=R(kx)=61k+[k odd]. No inference to arbitrary weighted or ordinary complexity is made. Original source snapshot d16d8a08d18c584d1228ba421b9bb0803d9c36e5; commits 3f03693, 993f4b6, 765539f. Net 724 characters removed across three mathematical files, excluding this audit. No entire files deleted or numerical checks rerun.

## Five-factor dependency consolidation

Expanded [the existing ternary digit and sparse-factor map, §5](ternary-digits-growth-shells-and-sparse-factors.md#5-five-factor-proof-dependency-and-current-scope). Centralized two repeated band lifts and the quartic nine-point forest classification; updated two superseded scope statements. The separated four-high theorem covers the equal-high case, but depends on its algebraic lemmas, so retain that proof. Comparable repeated-interior, distinct-slope and nine-point regimes retain their individual hypotheses. No whole files removed, no numerical cutoff or historical replay executed.


## Twelfth pass — least-counterexample descent and factor extraction

For a hypothetical least pure dyadic failure N=2^k, write C(N)=2k−s, s≥1. Pure minimality gives C(2^(k−j))=2(k−j) for 1≤j<k; do not assume the same for arbitrary proper even subtrees or mixed smooth integers. The quotient 1 costs one if used as a summand and may be omitted only as a multiplicative identity.

| Canonical source | Distinct proof obligation |
|---|---|
| [First counterexample](../../dyadic-theory/first-counterexample.md) | Additive-root necessity, dominant product, E/U/P classification, hard-halving descent and affine repair budget. |
| [Marked-factor extraction](../../integer-complexity/marked-faces-and-factor-extraction.md) | Minimum marked degree j certifies exposure of 2^j at cost 2j; signed coefficient divisibility and carry constraints on a surviving face. Numerical divisibility alone does not provide this operation. |
| [Root correction extraction](../../integer-complexity/extraction-and-the-cost-of-the-root-correction.md) | At N=d+B, a cost-preserving extraction from B imposes C(d/2^j)≥C(d)+s and hence 2q+c(w)−C(d)≥2j+s when d=2^q w and d/2^j>1. Keep the separate treatment of a literal unit. |
| [Even-root one-summand repair](../../integer-complexity/halving-an-even-root-by-keeping-one-summand.md) | Exact repairs with discrepancy D=U(y−x), conditional upper/lower-side correction costs, half-difference obstruction, and moving a multiple of a displayed factor before halving. Its repeated hard-node descent now invokes the first-counterexample proof. |
| [Disjoint halving routes](../../integer-complexity/disjoint-halving-routes.md) | Robust signed valuation r equals terminal-disjoint route packing number. Each route satisfies the paired rounding gain bound; the resulting conditional leaf budget is 9r≤2k−s. The disjointness proof is essential. |
| [Hard-halving defect](../../dyadic-theory/least-counterexample-hard-halving-defect.md) | Sharp global defect minima for hard even values (with exact small base check), low-defect necessary forms, and a valuation-sensitive envelope. This applies beyond dyadic endpoints, but does not imply that every such form is hard. |
| [Boolean restrictions](../../dyadic-theory/combinatorial-minimum-counterexamples.md) | General leaf-deletion spectrum excludes halving for a least counterexample; nonoptimal power-of-two displays need not admit any halving restriction. |
| [Sharp affine-pruning synthesis](../../dyadic-theory/synthesis-minimal-counterexample.md) | Complete-cut ratio bound M(d) and stronger conditional exponent-distance table, with d counting actual leaves saved after simplification. This is not the arbitrary-deletion bound and does not permit editing both multiplication children. |

The central cost test is that a rewrite from N to N/2 cannot save more than 2−s leaves. A route, a signed evaluation, a numerical factor, and a Boolean restriction are different operations; the proof of a rewrite with a cost bound must identify the actual tree construction. The sharp affine-pruning ratio is attained on reduced displays, not necessarily on optimal displays. No conclusion that a least counterexample exists or that its E/U/P cases are exhausted by any one sieve follows.

Pruning: the repeated minimal hard-node descent was removed from the even-root repair note in favor of its canonical proof; unique repair inequalities, the half-difference defect test and all other distinct results were retained. The root extraction note now explicitly links its formal hypothesis to the marked-factor lemma. Four stale workspace-local links in those two notes were replaced with repository-relative links. No full files or replay code removed; no numerical replays rerun.

## Division-premium and order–defect consolidation

The [division-premium hierarchy](../../arithmetic-trees/prime-division-premium-hierarchy-and-integer-phase-rigidity.md) now links the subsequent [exact closure of (2,61)](../../arithmetic-trees/division-hierarchy-finite-optimization-and-last-pair.md), tau=30−3log₃(23329), and distinguishes the complete 276-pair result from the earlier 275-pair replay. Its historical interval, modular witness and replay instructions remain. In the [order–defect synthesis](../../arithmetic-trees/integer-complexity-order-defect-theory-divisor-obstructions-and-current-frontier.md), repeated uniform forest enumeration, exceptional-order count and fractional packing obstruction proofs are delegated to the [canonical audit](../../arithmetic-trees/order-defect-theorem-audit.md), retaining their exact statements, prime-index consequences, rectangular mixed-lattice estimate and downstream arguments. The original arguments are pinned in the synthesis. Commits [division status](https://github.com/nazobayrak/Integer-Complexity/commit/26d0928fdff7216d7f8528100a16fde72d5445be) and [order proof pruning](https://github.com/nazobayrak/Integer-Complexity/commit/0156d637f1b9323d8f3e19942216e12ef70bacbb). Net 1,752 characters removed from two source notes, excluding this audit entry. No whole files deleted, no numerical replays rerun; asymptotic thresholds and density restrictions do not close finite certificates.


## Thirteenth pass — physical duplicate pruning

Routine migration and deletion details for the following retired copies are preserved in the [pre-condensation Git version](https://github.com/nazobayrak/Integer-Complexity/blob/46ec2361df4019d205c644d84488c3b0674579ae/research-ops/consolidation-2026-12-15/README.md). Current proof and replay paths are below; no new audit narrative is required.

Use [canonical R14 replay](../../dyadic-certificates/IC-141-R14-replay-2026-12-13.js); the removed code/ copy was identical. See [verification](../../verification.md).

## Source-package subset pruning and archive contents audit

The retired algorithms and residual-cone-141 directories are exact subsets of [DAG v11](../../packages/integer-complexity-dag-v11-targeted/) and [R3 editable sources](../../packages/integer-complexity-residual-cone-r3/), respectively. Original directory layouts remain in history.

## Fourteenth pass — verified archive extraction and pruning

Use the [complete k141 factor package](../../packages/k141-factor-certificate/); original ZIP and Drive provenance are linked from [sources](../../sources/README.md).

## Physical duplicate pruning: standalone affine replay

[Canonical affine replay](../../packages/supplementary-scripts/check_affine_chains.py): exact retained blob passed all gap cases below exponent 100 and 4,586 proper cuts through 2048, minimum excess zero.

## Fifteenth pass — complete forest-valuation archive migration

Use the [complete forest package](../../packages/forest-valuation-certificates/) and [height theorem](../../mixed-powers/exact-ternary-carry-height-and-joint-exterior-certificates.md). The timed-out full q3 experiment is not a completed replay.

## Physical duplicate pruning: exact prime-price replay

[Canonical price replay](../../packages/supplementary-scripts/check_prime_certificate.py): exact retained blob passed 637,790 reduced additions and the logarithmic envelope; maximum excess −31/128 at 736.

## Mixed-certificate source-directory deduplication

Use [canonical mixed source directory](../../packages/certificates-code/certificates/). mixed100.py still requires separate hashed first-pass data; the old source-only directory did not contain them either.

## Sixteenth pass — complete prime-division hierarchy archive migration

Use [complete extracted package](../../packages/prime-division-hierarchy-replay/); the [final 276-pair proof](../../arithmetic-trees/division-hierarchy-finite-optimization-and-last-pair.md) supersedes the earlier 275-pair checkpoint. Retain the distinct normalized final CSV and original logs.

## Density-one leader-shell chain — corrected historical inputs

The [integer-complexity index](../../integer-complexity/index.md) now has a single canonical density entry at [3.07968](../../integer-complexity/arithmetic-literature-review-density-307968-2026-12-14.md), with links to the global low-bin proof and the corrected census. The distinct 3.065 retuning, 3.0723 case-stratified budget, 3.074736 M2 improvement, 3.078 product split, 3.0792 actual-addend charge and 3.07968 shorter cutoff are successive proof dependencies, not interchangeable duplicates. Retain their standalone parameter replays. The [3.0723 note](../../integer-complexity/arithmetic-literature-review-density-30723-2026-12-14.md) had retained the superseded six counts 14,18,19,18,16,15; its live text and replay input now use 18,19,18,16,16,15, as proved by the successor recurrence. An independent evaluation of its short-shell upper-sum loop with the corrected inputs checked 2,428 cardinality cases and 37 exceptional cases, all passing, with maximum ratio exactly 3/5 at (4,8), rather than the old <.586. This is not a fresh rerun of the full 59049 complexity recurrence or the inherited analytic estimates. Original version pinned in the note; no source proof or executable removed. Commits [correction](https://github.com/nazobayrak/Integer-Complexity/commit/dc6906bd1cc56e459490a97b7cb372c4fdb06af5) and [index](https://github.com/nazobayrak/Integer-Complexity/commit/fd0e4e60029ab9c062164607af8c23a30d28bcf3). Natural density one does not imply pointwise lower bounds or dyadic frontier closure. No Drive changes or history rewrite.

## Targeted k135 package deduplication

Use [baseline.py](../../packages/first-counterexample-135-hybrid-optimization/attack135-opt/baseline.py) and [small.cpp](../../packages/first-counterexample-135-hybrid-optimization/attack135-opt/small.cpp), linked from the [two-path proof](../../dyadic-certificates/first-counterexample-135-two-paths.md).

## Mixed-84 archive: complete exact extraction and deletion

[Complete mixed-84 package](../../packages/mixed-optimized-84/) contains all 44 original members, including SHA256SUMS, checked by blob identity. Original archive provenance is in [sources](../../sources/README.md). Extraction verification is not a mathematical replay.

## Magnitude-budget cut and interval determinant pruning

The [budget plus magnitude obstruction](../../arithmetic-trees/general-prime-budget-growth-cut-torsion/README.md) now invokes the [canonical interval-cut determinant proof](../../arithmetic-trees/two-budget-interval-cut-rank/README.md#endpoint-formula-and-integral-minor) rather than repeating the adjacent-difference argument. A cost-ordered and value-ordered right menu gives intersecting prefix and suffix constraints, hence interval rows, unit minors and the endpoint-component rank. Pareto deletion preserves upper-cap/lower-magnitude feasibility, not the unpruned flattening rank. Keep the explicit positive two-leaf arithmetic realization of determinant 2 and its separate dimension-minimal proof; these are not redundant with the abstract two-resource example. The interval note now explicitly distinguishes the two-layer obstruction (arbitrary cyclic torsion with two resources) from the three-resource example with antichains on both sides. Commits [deduplication](https://github.com/nazobayrak/Integer-Complexity/commit/a5b4635d1b2bb244b99ea5465dd2ab85182f525e) and [scope clarification](https://github.com/nazobayrak/Integer-Complexity/commit/53196e19195122a5a77427dfc3384e772eefa245). The recursive input tree at 0c003b6eb70d3aa08164787dcb13648a4cba2f07 contained 1,957 blobs; SHA/mode containment found no complete redundant source-package subset among 33 package roots even allowing renamed paths. Two ZIPs remained; neither was removed without content/dependency verification. No full proof files removed or numerical replays rerun in this pass.

## Axis-completion and laminar assignment consolidation

[Axis-menu boundary theorem](../../arithmetic-trees/general-axis-menu-boundary-antichains/README.md#exact-dominance-of-completion-profiles) now contains the dimension-independent completion-profile dominance criterion: P dominates Q on every nonnegative threshold, including zero, exactly when P plus the cheapest axis completion covers V_Q at cost <=c_Q. The [two-diagonal proof](../../research-tracks/ic-s63/2026-12-15-two-diagonal-multiplicity-dominance.md) uses this canonical result; its rectangular order horizon, concrete separation, and replay remain. Do not confuse dominance with residue-boundary antichains or global necessity of every undominated profile.

The [single-cap parity flow](../../research-tracks/ic-s68/2026-12-15-asymmetric-balanced-parity-flow.md) now specializes the [nested-port flow](../../research-tracks/ic-s68/2026-12-15-two-cap-nested-parity-flow.md), preserving its monetary augmentation and optimization results. The [Hall subset proof](../../research-tracks/ic-s68/2026-12-15-laminar-parity-hall-cut-cost.md) has removed the abandoned infinite-membership-capacity cut argument in favor of the corrected unit-capacity fixed-D decomposition. The exact obstruction and replay remain. Commits a3a5995, b26df62, 008b239, 0c6d095. No numerical replays rerun or new files created. Remaining package duplicates have local dependencies (e.g. modular_forest.py imports prior_forests.py), so none of those checked paths is deleted in this pass. The mixed-84 and residual-cone-R3 ZIPs remain pending full member checks.

## Stable-density proof pruning

[Order–defect synthesis §42.2](../../arithmetic-trees/integer-complexity-order-defect-theory-divisor-obstructions-and-current-frontier.md) delegates its weaker stable-density deduction to §50 (coefficient 1.6823 instead of 1), retaining §41.2's independent truncation estimate, uniform interval counts and exponent-box transfer. Original proof pinned; [commit a5ae686](https://github.com/nazobayrak/Integer-Complexity/commit/a5ae68681ee308c1e6e4da0b12fba9b926dc9aa2), net 140 characters pruned from source. No numerical replay or new bound. Remaining duplicate packages have unique members or local dependency obligations; no further physical deletions certified by this pass.


## Seventeenth pass — independent mixed-84 cross-check and R3 archive inventory

**Retain the [R3 ZIP](../../certificates/residual-cone-r3.zip)**: its 436 files include 388 paths missing from the editable source subset, totaling 31,689,897 uncompressed bytes. These include proof inputs and witness records. See [R3 reproduction note](../../dyadic-certificates/residual-cone-r3-research-and-benchmark-update.md).

## Theorem equivalence: augmented incidence

[Canonical proof](../../arithmetic-trees/vector-cycle-lattice-quotient/README.md): L=W(ker B), coker[B;W]=Z^c ⊕ Z^d/L. Scalar CRT Smith, cut deletion and column repair are specializations; zero-charge incidence gives endpoint rank, not by itself total unimodularity. Three repeated derivations pruned; net 572 characters across four proof files. [Before](https://github.com/nazobayrak/Integer-Complexity/commit/9d2125bb1689564c91990caf09a15a13900f9c10), [after](https://github.com/nazobayrak/Integer-Complexity/commit/d778bb43fce66912aa695a0e2a0d505cc61fd131). Replays preserved, not rerun.

## Theorem equivalence: shared-order constraints

[XXI §3](../../arithmetic-trees/profinite-defect-lifting-xxi.md#3-bounded-shared-order-helly-theorem) now proves one equivalence between common exponent, pairwise CRT, shared-modulus projections, and (when all shared gcds divide B) intersection modulo B. The profinite version uses compactness, and invariant domains admit the equivalent orbit-intersection test. [XXII](../../arithmetic-trees/arithmetic-transparency-xxii.md) derives the two-coset character bound from its d-variable estimate and the transparency/Helly deductions from XXI. [XXIII](../../arithmetic-trees/arithmetic-order-graphs-xxiii.md) delegates common feasibility and projection to XXI, retaining independent anchor sparsification, orbit tree messages, cycle consistency and separator theorems. Source commits 036a4b9, 9ccc60c, 4ba55f5, 8fe122a. Net 357 characters removed from the three mathematical notes (620 added to the general lemma, 977 removed elsewhere), before this log. The common-orbit intersection requires invariant domains; edgewise orbit compatibility is still insufficient on arbitrary cyclic graphs. No numerical replay or whole-file deletion.

## Theorem-equivalence consolidation — coefficient ideals

At input 93577ca1ea21246f9714023013c8057354d225ed, the sparse perturbation theorem, fixed-divisor fold, budgeted congruence content and uniform robustness recurrence were compared as mathematical statements, not merely matching text. The [canonical multilinear content equivalence](../../arithmetic-trees/general-prime-structural-perturbation/README.md#minimum-attainable-prime-valuation-with-a-limited-number-of-changed-leaves) now proves equality of evaluation and eligible-coefficient ideals and equality of difference and eligible-nonconstant-coefficient ideals on arbitrary nonempty downward-closed domains with Y_i(0)=0,Y_i(1)=1. Both containments are explicit. Fixed divisor and sparse valuation floors are specializations; the budgeted common-residue theorem is the difference-ideal specialization. Prime valuation of the weighted gcd convolution gives min-plus degree convolution. At steps p the tree-specific formal multiplicity theorem supplies the extra equality with the residue-ball floor, and at all ones the uniform difference valuation equals max(1,r). Full reachable values, shared variable restrictions, nondownward-closed domains and ordinary complexity remain distinct. Replaced overlapping proofs in the budgeted sieve, joint robustness theorem and structural synthesis; existing fixed-divisor note already invokes the canonical identity. Commits 696365d, 24e2098, 9fc6aa7, d640264. Source-text net change across those four files +9 characters (canonical theorem expands the former sparse-only statement while removing repetitions elsewhere); this first theorem-level pass reduces independent proof obligations rather than claiming substantial byte savings. No new files, no full-file deletion or numerical replay.

## Theorem equivalence: weighted and unit nonforcing persistence

The [canonical integral four-generator splitting](../../arithmetic-trees/general-prime-forcing-integral-persistence/README.md#2-proof-by-a-four-generator-filtered-splitting) now proves the general weighted interval theorem directly, with real nonnegative weights allowed for the chain filtration. Unit-weight persistence and the bivariate Betti recurrence follow by specializing the same two interval operations: product gives two bars of minimum input length; addition gives their positive intersection in shifted degree one higher. The [weighted companion](../../arithmetic-trees/general-prime-forcing-wedges-weighted-morse/README.md#2-weighted-persistence-and-exact-interval-calculus) delegates the splitting proof while retaining the sharp maximum-length theorem, explicit acyclic Morse matching and independent unweighted wedge classification. Those topological conclusions do not follow from homology alone. Checked 1,458 finite endpoint-operation cases, including 72 unit and 576 degenerate-input controls; this checks the interval algebra, not a rerun of the historical tree-persistence or Morse replays. Net 1,712 characters removed across the two proof files before this log. Commits [general theorem](https://github.com/nazobayrak/Integer-Complexity/commit/d18c2d5df56601bc76d911382daa517a2c137bed) and [specialized companion](https://github.com/nazobayrak/Integer-Complexity/commit/d35c4c31fd377c77680fa52619aa0b2b56347bfd). No files deleted or replay scripts altered.

## Theorem equivalence: cyclotomic digit reduction and low-defect thresholds

[XX](../../arithmetic-trees/unbounded-arithmetic-interaction-xx.md#exact-minimum-ternary-digit-sum-of-multiples-of-the-odd-part) now states the common cyclic digit-minimization lemma for any integer base b>=2 and modulus Q dividing b^m−1: min_{n>0,Q|n}s_b(n)=min_{1<=j<=(b^m−1)/Q}s_b(jQ). Cyclic carrying proves one direction; inclusion proves the reverse. Both its binary-denominator orbit calculation and [XXIV's equal-block calculation](../../arithmetic-trees/cyclotomic-accumulation-six-prime-xxiv.md#2-cyclotomic-residue-lemma-general) are distinct applications. XX invokes the canonical sharp digit coefficient and XIX's finite stable-core lemma instead of repeating their proofs. XXIV derives its cyclotomic threshold lower bound from XIX's single-core equivalence below defect 2 and invokes XXI's exact defect-two classification in its independent six-prime certificate. The original independent optimal-tree argument is pinned in XXIV; this shorter route depends on the earlier partition/attainment theorem. XIX now distinguishes proved unboundedness across cutoffs from the still-open general fixed-D>=2 Helly bound. Commits 9066d9b, f259147, e881706. Net 1,872 characters removed from three mathematical sources, before this audit entry. All exact witnesses, replay counts, and separate orbit/digit calculations retained. No numerical reruns or whole-file deletions.

## Theorem equivalence — residue-path lifting and exact cost caps

[Canonical lemma](../../arithmetic-trees/general-two-prime-cost-cones/README.md#residue-path-lifting-lemma): a tight integral basis lifts shortest quotient paths in shifted cones. The one-prime graph uses formal slack; the phase-cost semigroup uses exact displacement without slack and minimum-displacement tie-breaking, giving membership iff t≥D_[t]. The all-level residual exchange proof is retained for targets outside certified cones. Three proof edits, net 802 characters removed before this log (2965c150, 6aaa0955, ccefcc1b). No replay or file removed; no replay rerun.


## Binary compression and Betti equivalence pass

[Canonical atom-degree interface](../../intersections/atom-degree-betti.md) identifies F(X)=P(X,1+X), equates the constant-token condition with zero formal binary order, combines three Betti screening inequalities, and proves an iff for relaxed token feasibility only. [Binary gate/token proof](../../intersections/dyadic-betti-degree.md) now cites the canonical homological recurrence rather than repeating it. Commits [3ad7b90](https://github.com/nazobayrak/Integer-Complexity/commit/3ad7b90668ea5e810541e46ed493e2ccd77020d8), [abb3258](https://github.com/nazobayrak/Integer-Complexity/commit/abb32582c8261baa7e0ce016eb1fc1060f8c34bc). No proof files deleted or historical replays run; finite-window assumptions and distinct proof methods retained.

## Theorem equivalence: finite-menu cost/envelope duality and ray periods

[Canonical finite-menu theorem](../../arithmetic-trees/general-prime-quadratic-magnitude-sweep/README.md) identifies H(N)<=B iff E(B)>=N using one fixed compatible option set, with empty extrema +infinity and -infinity. One activation-sweep invariant proves both orientations. [Budget envelope](../../arithmetic-trees/general-prime-budget-magnitude-envelope/README.md) and [product sweep](../../arithmetic-trees/general-prime-product-weighted-sweep/README.md) now specialize it, preserving their different residue solvers and range indexes. Checked 637,632 finite threshold equivalences, including 3,078 empty budget fibers (not the original benchmarks). [Nonunit ray periodicity](../../arithmetic-trees/general-prime-nonunit-periodic-rays/README.md) now invokes the stronger [LP pumping proof](../../arithmetic-trees/general-prime-ray-lp-pumping/README.md) for common slope and period, retaining the independent finite orbit reduction and Presburger literature context. The exact residual multiset theorem and explicit residue-graph onset remain distinct. Net 861 characters pruned across four mathematical sources before this log. Commits ccc9c74, 87d8eeb, 891fc37, b1ca879. No unique evidence deleted, no historical benchmark rerun.

## Theorem equivalence — antichain valuation minima

[Canonical antichain minimum principle](../../arithmetic-trees/general-prime-forcing-packing-topology/README.md#1-minimum-forcing-sets-and-exact-divisibility-floors): for a multilinear polynomial with antichain supports and positive p-unit coefficients, the minimum over independent scales x_i=p^{w_i}u_i, u_i in Z_p, equals min_A sum_{i in A}w_i. A minimizing support A is isolated by u_i=1 on A and p elsewhere; the resulting normalized unit persists on a positive-measure residue ball. This one argument covers both guaranteed floors with nonnegative integer weights and controlled Haar minima with arbitrary integer weights. The [controlled-scale inverse theorem](../../arithmetic-trees/general-prime-zeta-inverse-structure/README.md) and [repeated-variable nonforcing realization](../../arithmetic-trees/general-prime-weighted-reconstruction-repeated-variable-torsion/README.md) now cite it, rather than repeat attainment proofs. The latter uses the expanded squarefree antichain of complement supports, not the independent-occurrence hypothesis on the factored formula. [Tropical polytopes](../../arithmetic-trees/general-prime-density-collisions-tropical-polytopes/README.md) cites the same principle and removes its duplicate integral decomposition deduction. Distinct zero-slice, controlled persistence, initial-form probability, repeated-variable torsion and unconditioned zeta problems remain distinct. Independent exact check: all 19 nonempty antichain families on three coordinates, weights in {-1,0,1}^3, primes 2,3,5, coefficients 1+jp, all 8 Boolean extra-scale vectors; 1,539 cases and 12,312 evaluations, no failures. This checks the new lemma, not the historical tree or persistence replays. Commits 169d7c5, e44b7b5, 1e613da, 7590142. Net 451 characters removed from four proof notes before this log. No file deleted; no claim for prescribed exact valuations, arbitrary repeated-variable powers, or cost optimization.

## Theorem equivalence — weighted-degree slice ranks

[Canonical weighted-degree bound](../../arithmetic-trees/general-prime-copy-diagonal-gap/README.md#canonical-weighted-degree-slice-bound) subsumes single-digit and mixed-digit upper bounds. Prime-field evaluation and prime-power trace changes remain distinct; mixed-order Fourier needs the stated splitting field. Retain the sum-free lower bounds and balanced-cost lift. Three proof edits, net 315 characters removed before logging (4e299efc, 34adc9f8, 74b7c732). No replays rerun or files deleted.


## Radix and extraction pass

[Radix carry](../../intersections/dyadic-betti-degree.md#common-radix-carry-lemma) (efe83d2) unifies binary/ternary mass and valuation proofs; [formal extraction](../../dyadic-theory/homological-complexity-binary-rigidity-xxix.md) (5068f52) unifies atom division. Repeated passages pruned; no files deleted or replays run.

## Theorem specialization: prime-power root fibers and affine pivots

The [general univariate degree bound](../../arithmetic-trees/general-prime-repeated-slot-degree-bound/README.md) supplies the quadratic two-ball theorem (and hence four rectangles for two primes). The [quadratic note](../../arithmetic-trees/general-prime-quadratic-fiber-join/README.md) now cites that proof and retains its independent explicit square-congruence solver, including singular and 2-adic cases; the original proof is pinned. The [common pivot lemma](../../arithmetic-trees/prime-power-residue-row-compression/README.md#common-prime-power-pivot-lemma) now explicitly covers zero coefficients and supplies the affine row class for both the laminar cut and bounded one-slot lift. Independently enumerated 12,288 polynomial/precision cases (952,320 residue cells), counting maximal admissible balls, and 8,370 affine congruences; all agreed with the stated bounds and class sizes. These finite checks are not the historic benchmark replays. Net 280 characters removed from four mathematical files before this log (64d5f6a, c936fc8, cc63d92, 0f2b72e). No full-file deletion, no replay modifications. The multi-slot rectangle obstruction remains a distinct result.

## Theorem equivalence — local zeta poles and inverse root arity

[Canonical pole/minimum calculus](../../arithmetic-trees/general-prime-local-zeta-distributions/README.md#canonical-pole-and-minimum-calculus): independent minimum depths with leading poles p^(s_i) of orders d_i have leading pole p^(Σs_i) of order 1+Σ(d_i−1). Structural leading poles and inverse addition-root arity now use one proof; product constants follow by multiplying leading coefficients. Net 594 characters removed across two proof files before logging (dc770679, c91e2765). Full inverse injectivity remains open; no replay rerun or file deletion.

## Theorem equivalence — activation compression and Smith deformation

[46.1](../../dyadic-theory/spectral/46-exact-weighted-activation-compression-for-binary-block-sums.md) now proves the filtered integral activation projection with independent odd-core spectators directly; [50.1](../../dyadic-theory/spectral/50-weighted-activation-compression-with-arbitrary-odd-cores.md) is a specialization/interface, with depth-zero blocks explicitly allowed. The [47.3 generalized inverse](../../dyadic-theory/spectral/47-complete-precision-and-rigidity-for-sums-of-equal-binary-blocks.md) works for free activation algebras with independent coefficient algebra, and yields lambda_max(A(h))<=lambda_max(A(0))+(k-1)h. The equal-depth hypercube theorem is the depth-one base case; [52.3](../../dyadic-theory/spectral/52-entire-active-sector-smith-deformation-with-odd-cores.md) now invokes that same proof. The core-free decomposition 47.2 follows from 52.1, where the explicit unimodular rank-one basis is retained. The reference graph is acyclic at theorem level (47.2 uses 52.1, 52.3 uses 47.3). Keep 52.2's full minor-envelope deformation, the separate endpoint witnesses, and the inactive-sector multiplicity condition. Checked 40 exact integer Smith comparisons (k=1..3, depths 1 or 2, common increase 1 or 2, with or without a two-dimensional odd-core multiplication operator for k<=2); ranks agree and all maximum-depth bounds pass. Five local integral similarity checks for s=1..5 also pass. These are small algebraic regressions, not a rerun of historical endpoint certificates. Commits c8878f9, 4d7491c, ed652b6, 49dc263. Net 1,841 characters pruned across four mathematical files before logging. No entire files removed; no general rigidity or optimal-expression claim.


## Defect ledger consolidation

[XXX §§1–2](../../arithmetic-trees/link-excess-and-prime-supported-core-xxx.md) now gives the exact normalized identity delta=epsilon u+sum d_g and the canonical link recursion. The atom and link bounds are projections of one ledger, not additive budgets. The stronger value-sensitive charges and unnormalized gap remain distinct. Pruned repeated arguments in XXIX, q3-window, value-sensitive ledger and smooth rigidity; formal extraction now has one proof. Proof-file net reduction: 1304 characters (audit excluded). No files deleted or computational replays run.

## Theorem equivalence: axis exchange and diagonal prices

[Finite axis exchange](../../arithmetic-trees/general-axis-menu-boundary-antichains/README.md#model-and-theorem) now covers nonnegative charges, subgroup-order residual bounds and the equal-stride diagonal breakpoint formula in any dimension. [Single-prime periodicity](../../arithmetic-trees/general-prime-cost-periodicity/README.md), [pure interaction](../../arithmetic-trees/general-prime-pure-interaction-orders/README.md) and [S63's unequal-price diagonal](../../research-tracks/ic-s63/2026-12-15-general-d-axis-diagonal-surcharge.md) specialize it. Strict reduced charge is still required to exclude large multiplicities from every optimum, rather than merely exhibit a reduced optimum. Independent clipped-DP checks: 33,090 scalar cases (9,450 zero-price), 373,520 diagonal cases, all pass. Net 451 characters pruned from four mathematical notes; commits 1255fea, cfe7bd4, 34a5fda, 5e3a631. Historical replays intact, not rerun; no file deleted.

## Theorem equivalence — centered-slack phase exchange

[Canonical centered-slack theorem](../../arithmetic-trees/multi-resource-phase-injectivity/README.md#canonical-centered-slack-exchange-theorem) proves injectivity of the centered sub-sum box for a norm-maximal optimizer under any abelian-group resource homomorphism, finite feasible domain, and positive polynomial objective in fixed-phase powers. Uncapped one-budget sub-sums, pair conflicts and anchor thresholds are successive specializations; cyclic monomial resources use the finite-group component. Retain the anchor saturation argument, bitset and conflict algorithms, monomial residue conversion, and all separate replays. Nonlinear constraints and preserving every target witness are outside the theorem. Five proof files edited, net 1,358 characters removed before logging (c8a24aae, 474e09fa, 14cc03c8, bcefabed, 2d1da69c). No replay rerun or file deletion.

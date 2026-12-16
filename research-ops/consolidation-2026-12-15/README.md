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

The recursive tree at 98a0bacf4fcec946f28a1d3fd44c7763e975eb67 contained 2,007 blob paths (not truncated). The standalone R14 Node certificate was an exact duplicate in two directories, with Git blob 0e209a6c0866bd8eaec5b9f0ee9836b32e61d55e and size 4,164 bytes. The source was explicitly compared byte-for-byte and has no repository-local runtime dependencies (only the Node assertion module; prime certificates and targets are embedded).

- **Retained canonical copy:** [dyadic-certificates/IC-141-R14-replay-2026-12-13.js](../../dyadic-certificates/IC-141-R14-replay-2026-12-13.js), adjacent to the descendant proof and already linked in the Drive migration audit.
- **Removed duplicate:** code/IC-141-R14-replay-2026-12-13.js, in commit 3c2d8c9b633c9a30e4f1fe9808d12cf077cfd389. The [historical copy](https://github.com/nazobayrak/Integer-Complexity/blob/98a0bacf4fcec946f28a1d3fd44c7763e975eb67/code/IC-141-R14-replay-2026-12-13.js) remains in Git history if an old external command needs it.
- **Updated reference:** [verification.md](../../verification.md), commit ee8e6fb22f531495160a5803aec76d3b99c984ba. The documented replay command now uses the canonical certificate path. The proof and migration audit already used that path.

Repository code search returned incomplete results; therefore this audit does not certify that every possible historical or external reference has been found. The explicit proof, migration record, and general verification guide were inspected. No numerical replay was rerun; the retained executable has the identical original blob.

The five ZIPs under certificates/ have distinct blob hashes. Their extracted-content equivalence and complete manifest dependencies were not established, so none was removed. The repeated checksum lists, prior JSON inputs and package-local source files remain in place pending replay-dependency audits; byte identity alone does not justify breaking a self-contained package. No history rewrite, force push, visibility change or Drive modification.

## Source-package subset pruning and archive contents audit

Input commit [1e601123](https://github.com/nazobayrak/Integer-Complexity/commit/1e601123d71c2ae4b65394714dc334cfe8bc4633). Entire expanded package subsets were compared at the same relative paths, with exact Git blob SHA, mode and size. No unique source files occur in either deleted directory. Canonical paths retain all 46 original files, including their directory structure and local dependencies, plus newer code:

| Retired directory | Retained directory | Files | Logical bytes |
|---|---|---:|---:|
| packages/integer-complexity-algorithms | [DAG v11 targeted](../../packages/integer-complexity-dag-v11-targeted) | 32 | 103006 |
| packages/integer-complexity-residual-cone-141 | [Residual cone R3](../../packages/integer-complexity-residual-cone-r3) | 14 | 39068 |

The replay guide, verification guide, root and dyadic indexes, source index, migration audit and relevant residual-cone reports were checked for current package-path references; none was found to the retired directories. Repository search returned no matches but its coverage was incomplete, so external or dynamically assembled historical paths are not certified absent. To reproduce an old isolated package exactly rather than using the superset, check out the pinned input commit. No certificate computation is claimed rerun. The R14 standalone duplicate was concurrently removed from code/; references in its proof, migration README and replay map were reconciled to the surviving dyadic-certificates script (identical blob 0e209a6c0866bd8eaec5b9f0ee9836b32e61d55e). The original exact-duplicate manifest is historical, not a live path index.

ZIP central directories were inspected for k141-factor-certificate, forest-valuation-certificates and prime-division-hierarchy-replay. Their respective unpacked packages lack 1, 5 and 7 archive entries (logs and/or README); therefore the archives were retained, not falsely classified as duplicates. Mixed-optimized-84 is explicitly linked by the mixed-power status page; residual-cone-r3 was not exhaustively unpacked. All ZIPs remain. No Drive change, history rewrite or force push.


## Fourteenth pass — verified archive extraction and pruning

The factor-certificate ZIP was audited at blob 574e7dc3c895585ec1261cce0f9457574c5ab634 (3,066 bytes). Its central directory contained exactly three regular members. Each was decompressed, checked against its original uncompressed length and CRC-32, and compared byte-for-byte against the retained extracted package. The Python checker (3,011 bytes) and JSON data (3,172 bytes) were already identical. The missing original log (1,217 bytes) was added in commit de56d89a8a8c98c4c761648bda994b108bc28546 and fetched back for byte comparison. All 7,400 uncompressed bytes are preserved in [packages/k141-factor-certificate](../../packages/k141-factor-certificate/).

The source index now points to the complete package and the immutable [original ZIP in Git history](https://github.com/nazobayrak/Integer-Complexity/blob/1e601123d71c2ae4b65394714dc334cfe8bc4633/certificates/k141-factor-certificate.zip), as well as its existing Drive provenance. The checker reads the JSON beside its own file and does not require the archive. The ZIP was removed from main in commit a47eab67e4dbec69169ed5673dffde78f8a85d60. No replay was rerun; this was a content-preservation check, not a new computational proof. Known source and verification references were inspected; a complete search of all historical/external references was not established.

Three additional ZIP central directories were inspected. Forest-valuation (11 members) includes original README and logs absent from its extracted source directory. Prime-division hierarchy (19 members) includes original logs and README absent from its extracted package. Mixed-optimized-84 (44 members) includes proof/README, background PDF, logs and SHA256SUMS not fully represented in its editable package. These are not currently safe to delete. The large residual-cone-r3 ZIP remains uninspected at member level. Retain all four until complete content and replay dependencies are established; no Drive changes or history rewriting.

## Physical duplicate pruning: standalone affine replay

Deleted only `packages/certificates-code/certificates/check_affine_chains.py` in [3624b32](https://github.com/nazobayrak/Integer-Complexity/commit/3624b32521b32550bd05f93ca0e12d42072afa34). Its byte-identical retained [canonical replay](../../packages/supplementary-scripts/check_affine_chains.py) has Git blob b88059322357e70ccc0a93bd946895bed3fb64e0, 3,434 bytes. Both copies are standalone standard-library Python, without file inputs. Scanned all 37 other files in certificates-code and five other supplementary scripts for direct references and directory enumeration; no local dependency found. The known affine-chain and historical certificate notes already link the retained supplementary path. GitHub repository-wide code search was incomplete, so this is a local dependency and known-link audit, not a proof of absence of every possible external reference. The original extracted copy remains recoverable from commit history and the original archive is untouched. Replayed the exact retained blob locally (verified with git hash-object): rational log intervals and all gap cases below exponent 100, repeated and paired chains, and 4,586 proper cuts through 2048 all passed, minimum excess zero. The prime-price checker mirror remains pending: a local transcription passed 637,790 cases but its Git hash did not match the source, so it is not counted as an exact replay. No ZIP archives deleted. The previous R14 duplicate deletion was observed on main and its proof link was already corrected by another pass.


## Fifteenth pass — complete forest-valuation archive migration

The forest-valuation ZIP (22,262 bytes; blob 704beb41647e7ab213663ea2392e56876c58db9a) contained 11 regular members totaling 83,405 uncompressed bytes. Every member was decompressed with length and CRC-32 checks, then compared byte-for-byte against the extracted copy. Six existing source files matched. Five previously absent records were restored and fetched back for byte verification: forest_valuation_README.txt, forest_valuation_audit.log, q4_sparse_core_forest_audit.log, q5_sparse_core_forest_audit.log, and q3_core_prefix_bound.log. The current tree was checked against all 11 verified Git blob hashes before removal.

The [complete extracted forest package](../../packages/forest-valuation-certificates/) is now linked from the [source index](../../sources/README.md) and [height theorem](../../mixed-powers/exact-ternary-carry-height-and-joint-exterior-certificates.md). Original [replay instructions](../../packages/forest-valuation-certificates/forest_valuation_README.txt) and all completed logs are preserved. The [historical ZIP](https://github.com/nazobayrak/Integer-Complexity/blob/1f4e8219a97fe5d4967a4b157121614cf6f8575a/certificates/forest-valuation-certificates.zip) remains accessible in Git history. Removal commit: 56df0351e32bed1b06f822cd984870ee7e1df109. No executable source or unique proof was deleted.

This is a content-preservation audit, not a new replay. The underlying height theorem bounds the ternary exponent of a hypothetical least mixed counterexample in the specified range; it is not a new equality certificate. The original timed-out full q3 experiment is still not claimed as completed. Repository-wide historical/external reference coverage is not exhaustive; the relevant mixed-power proof notes and source index were inspected and the reproduction link updated. Three ZIPs remain: mixed-optimized-84, prime-division-hierarchy-replay, and residual-cone-r3. No Drive changes or history rewrite.

## Physical duplicate pruning: exact prime-price replay

Deleted `packages/certificates-code/certificates/check_prime_certificate.py` in [3a64059](https://github.com/nazobayrak/Integer-Complexity/commit/3a640598077ca553573eaca6d2d22472b8deabee). Its [canonical retained copy](../../packages/supplementary-scripts/check_prime_certificate.py) is the same 4,544-byte blob 0ebe65506bf66014d5f115bcb3a9be024112a78a. The prior local dependency audit covered all sibling programs, and the framework and certificate-bound notes link the retained supplementary path. Repository-wide code search was incomplete; no exhaustive external-reference guarantee is made. The exact retained script was reconstructed locally, checked by git hash-object against the repository blob, and executed successfully: all 637,790 reduced additions, the logarithmic price envelope and the three small reduced numerators passed; maximum excess −31/128 at 735+1=736. This resolves the previous transcription-hash blocker. The original archive and history are unchanged. No distinct proof, replay input or certificate removed.

## Mixed-certificate source-directory deduplication

At [the pre-deletion snapshot](https://github.com/nazobayrak/Integer-Complexity/tree/56df0351e32bed1b06f822cd984870ee7e1df109/packages/mixed-certificates/mixed), all nine files in packages/mixed-certificates/mixed had identical blob SHA, mode, size and relative filename in [certificates-code/certificates](../../packages/certificates-code/certificates/): batch.py, catalogue_rows.py, cross_mixed.py, extension.py, height.py, mixed.py, mixed100.py, mixed74.py and tables.py (36,199 logical bytes). All local module imports are retained; external data and working-directory assumptions remain unchanged as requirements (notably mixed100.py requires hashed first-pass data that were absent from the retired source-only directory as well). Known mixed-power and replay indexes contained no direct references; repository-wide code search coverage is incomplete. The source index now links the canonical directory and pinned historical layout, retaining its Drive provenance. After two non-force atomic ref updates failed during concurrent changes, the nine aliases were removed by individual SHA-checked commits, ending at [2c9c9d4](https://github.com/nazobayrak/Integer-Complexity/commit/2c9c9d48b3b4a67253a7bb795775c9a1f791ad5f). Final recursive tree verification confirmed all nine removed and every canonical blob unchanged. No unique proof/data or archive was removed by this batch; no mathematical replay was rerun. No force push or Drive change.


## Sixteenth pass — complete prime-division hierarchy archive migration

The prime-division-hierarchy ZIP (43,196 bytes; blob 9517197c54eee53222a54fe621456d614fa41a6a) contained 19 regular members totaling 181,991 uncompressed bytes. Every member was decompressed and checked for length and CRC-32. Twelve existing Python and CSV files were compared byte-for-byte. Six missing original logs and the original README were restored and fetched back for exact byte comparison. All 19 verified Git blob hashes were checked again in the current tree before deleting the archive. A concurrent Git conflict during restoration was resolved by refreshing the tree and retrying without overwriting other changes.

The [complete extracted package](../../packages/prime-division-hierarchy-replay/) is now linked from the [source index](../../sources/README.md) and [canonical prime-division theorem](../../arithmetic-trees/prime-division-premium-hierarchy-and-integer-phase-rigidity.md). The original [archive README](../../packages/prime-division-hierarchy-replay/prime_division_hierarchy_README.md) remains a historical proof and replay record, not a replacement for the updated theorem. The distinct normalized table in tables/prime-pair-thresholds-final-2026-12-13.csv is retained; it is not byte-identical to the archived CSV. The later exact last-pair closure remains canonical for the final 276/276 threshold result, whereas the historical CSVs and logs retain their original evidence level. The [historical ZIP](https://github.com/nazobayrak/Integer-Complexity/blob/3a640598077ca553573eaca6d2d22472b8deabee/certificates/prime-division-hierarchy-replay.zip) remains in Git history. Deletion commit: 944315b1973cc3b1218b7d0dc7d979ef6ac7741f.

No numerical replay was rerun, no proof claims upgraded, and no unique source, data or log discarded. The source index and main theorem were inspected and updated; historical/external reference coverage is not exhaustive. Two ZIPs remain, mixed-optimized-84 and residual-cone-r3. No history rewrite or Drive changes.

## Density-one leader-shell chain — corrected historical inputs

The [integer-complexity index](../../integer-complexity/index.md) now has a single canonical density entry at [3.07968](../../integer-complexity/arithmetic-literature-review-density-307968-2026-12-14.md), with links to the global low-bin proof and the corrected census. The distinct 3.065 retuning, 3.0723 case-stratified budget, 3.074736 M2 improvement, 3.078 product split, 3.0792 actual-addend charge and 3.07968 shorter cutoff are successive proof dependencies, not interchangeable duplicates. Retain their standalone parameter replays. The [3.0723 note](../../integer-complexity/arithmetic-literature-review-density-30723-2026-12-14.md) had retained the superseded six counts 14,18,19,18,16,15; its live text and replay input now use 18,19,18,16,16,15, as proved by the successor recurrence. An independent evaluation of its short-shell upper-sum loop with the corrected inputs checked 2,428 cardinality cases and 37 exceptional cases, all passing, with maximum ratio exactly 3/5 at (4,8), rather than the old <.586. This is not a fresh rerun of the full 59049 complexity recurrence or the inherited analytic estimates. Original version pinned in the note; no source proof or executable removed. Commits [correction](https://github.com/nazobayrak/Integer-Complexity/commit/dc6906bd1cc56e459490a97b7cb372c4fdb06af5) and [index](https://github.com/nazobayrak/Integer-Complexity/commit/fd0e4e60029ab9c062164607af8c23a30d28bcf3). Natural density one does not imply pointwise lower bounds or dyadic frontier closure. No Drive changes or history rewrite.

## Targeted k135 package deduplication

The complete two-file source package at [944315b](https://github.com/nazobayrak/Integer-Complexity/tree/944315b1973cc3b1218b7d0dc7d979ef6ac7741f/packages/first-counterexample-135-targeted) was an exact content subset of the hybrid-optimization package, despite the renamed Python file. The original replay.py (5,186 bytes, blob 3a6cea0f71f685a7d03f7a3536dfccf37356ee1a) is retained as [baseline.py](../../packages/first-counterexample-135-hybrid-optimization/attack135-opt/baseline.py); small.cpp (1,295 bytes, blob 9e452e0e3b45d58f1a8f1dc227e7a069769d2b8d) is retained as [small.cpp](../../packages/first-counterexample-135-hybrid-optimization/attack135-opt/small.cpp). Both are standalone; Python uses the standard library and embedded targets, C++ uses standard headers and embedded limits. The nine relevant k135 proof notes and known indexes were inspected. [Two-path proof](../../dyadic-certificates/first-counterexample-135-two-paths.md) and [source index](../../sources/README.md) now point to the retained programs. Historical log provenance and original Drive archive links are unchanged. Deleted both old paths in 63218638f045b409b1e77b05403e327b49fec5af and d325a6ae42f31f44847699512d383217ca2af565 (6,481 logical bytes); recursive tree verification confirmed the retired directory absent and both canonical blobs unchanged. No mathematical replay rerun or exhaustive external-reference guarantee.

## Mixed-84 archive: complete exact extraction and deletion

The original [mixed-84 ZIP](https://github.com/nazobayrak/Integer-Complexity/blob/254aade293d9e4b45fa59115400e7e058eff2a1a/certificates/mixed-optimized-84.zip) (454,054 bytes; blob 19a1e02e9c382ded92e407d1856c262feba7776e) was independently decoded, its archive Git hash verified, and all 44 regular members decompressed with exact length and CRC-32 checks. All 31 existing extracted member blobs matched; the 13 missing members, including the original proof, README, binary background PDF, SHA256SUMS, comparison CSV and logs, were restored by their verified Git blob hashes in [d0c472b](https://github.com/nazobayrak/Integer-Complexity/commit/d0c472b17154d1843e1eaf055fa76619c91ff39e). The [complete extracted package](../../packages/mixed-optimized-84/) contains all 841,685 original uncompressed bytes. The mixed-power status and source index were redirected to the complete extracted package and pinned archive. The replay reads SHA256SUMS and files relative to its own directory; it does not read the ZIP. Rechecked all 44 tree entries against the verified extraction before removing the ZIP in [ed159c5](https://github.com/nazobayrak/Integer-Complexity/commit/ed159c5d12ede3037675ecee18ac75ce4156c7d9). This restores the missing manifest dependency, not a new mathematical replay or claim of certificate verification. No full replay or external-reference census was conducted. The original archive is recoverable from Git history and Drive provenance; no history rewrite or Drive change.

Independent cross-check of the parallel prime-division archive deletion [944315b](https://github.com/nazobayrak/Integer-Complexity/commit/944315b1973cc3b1218b7d0dc7d979ef6ac7741f): independently decoded all 19 members, verified archive hash, lengths, CRC-32, and Git blob identity of all 181,991 retained uncompressed bytes at c0b49576f8c807f7b003e95c25b5a5d8b7cff3ea. All six replay scripts were inspected for archive dependencies; they use local extracted files and standard libraries, not ZIP access. No new arithmetic replay performed.

## Magnitude-budget cut and interval determinant pruning

The [budget plus magnitude obstruction](../../arithmetic-trees/general-prime-budget-growth-cut-torsion/README.md) now invokes the [canonical interval-cut determinant proof](../../arithmetic-trees/two-budget-interval-cut-rank/README.md#endpoint-formula-and-integral-minor) rather than repeating the adjacent-difference argument. A cost-ordered and value-ordered right menu gives intersecting prefix and suffix constraints, hence interval rows, unit minors and the endpoint-component rank. Pareto deletion preserves upper-cap/lower-magnitude feasibility, not the unpruned flattening rank. Keep the explicit positive two-leaf arithmetic realization of determinant 2 and its separate dimension-minimal proof; these are not redundant with the abstract two-resource example. The interval note now explicitly distinguishes the two-layer obstruction (arbitrary cyclic torsion with two resources) from the three-resource example with antichains on both sides. Commits [deduplication](https://github.com/nazobayrak/Integer-Complexity/commit/a5b4635d1b2bb244b99ea5465dd2ab85182f525e) and [scope clarification](https://github.com/nazobayrak/Integer-Complexity/commit/53196e19195122a5a77427dfc3384e772eefa245). The recursive input tree at 0c003b6eb70d3aa08164787dcb13648a4cba2f07 contained 1,957 blobs; SHA/mode containment found no complete redundant source-package subset among 33 package roots even allowing renamed paths. Two ZIPs remained; neither was removed without content/dependency verification. No full proof files removed or numerical replays rerun in this pass.

## Axis-completion and laminar assignment consolidation

[Axis-menu boundary theorem](../../arithmetic-trees/general-axis-menu-boundary-antichains/README.md#exact-dominance-of-completion-profiles) now contains the dimension-independent completion-profile dominance criterion: P dominates Q on every nonnegative threshold, including zero, exactly when P plus the cheapest axis completion covers V_Q at cost <=c_Q. The [two-diagonal proof](../../research-tracks/ic-s63/2026-12-15-two-diagonal-multiplicity-dominance.md) uses this canonical result; its rectangular order horizon, concrete separation, and replay remain. Do not confuse dominance with residue-boundary antichains or global necessity of every undominated profile.

The [single-cap parity flow](../../research-tracks/ic-s68/2026-12-15-asymmetric-balanced-parity-flow.md) now specializes the [nested-port flow](../../research-tracks/ic-s68/2026-12-15-two-cap-nested-parity-flow.md), preserving its monetary augmentation and optimization results. The [Hall subset proof](../../research-tracks/ic-s68/2026-12-15-laminar-parity-hall-cut-cost.md) has removed the abandoned infinite-membership-capacity cut argument in favor of the corrected unit-capacity fixed-D decomposition. The exact obstruction and replay remain. Commits a3a5995, b26df62, 008b239, 0c6d095. No numerical replays rerun or new files created. Remaining package duplicates have local dependencies (e.g. modular_forest.py imports prior_forests.py), so none of those checked paths is deleted in this pass. The mixed-84 and residual-cone-R3 ZIPs remain pending full member checks.

## Stable-density proof pruning

[Order–defect synthesis §42.2](../../arithmetic-trees/integer-complexity-order-defect-theory-divisor-obstructions-and-current-frontier.md) delegates its weaker stable-density deduction to §50 (coefficient 1.6823 instead of 1), retaining §41.2's independent truncation estimate, uniform interval counts and exponent-box transfer. Original proof pinned; [commit a5ae686](https://github.com/nazobayrak/Integer-Complexity/commit/a5ae68681ee308c1e6e4da0b12fba9b926dc9aa2), net 140 characters pruned from source. No numerical replay or new bound. Remaining duplicate packages have unique members or local dependency obligations; no further physical deletions certified by this pass.

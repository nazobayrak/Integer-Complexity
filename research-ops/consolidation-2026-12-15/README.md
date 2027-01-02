# Canonical theorem interfaces

Read by theorem, not by research pass. Proofs and reproducible evidence live with their canonical sources.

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

## Additional theorem families

- [General-tree state and feasibility, §§1–109](general-tree-state-and-feasibility.md) · [Continuation, §§110 onward](general-tree-state-and-feasibility-continuation.md), [structural divisibility and reconstruction](structural-divisibility-and-reconstruction.md).
  - [Conditional scalar observation on sparse modular fibers (§113)](general-tree-state-and-feasibility-continuation.md#113-exact-conditional-observable-cosets-without-filling-the-sparse-matrix-2-january-2027-utc): exact conditional coset, joint count, witness.
  - [Ordered joint observation filtration (§114)](general-tree-state-and-feasibility-continuation.md#114-ordered-joint-observation-filtration-without-dense-base-elimination-2-january-2027-utc): exact prefix images, joint witnesses, thin Howell-style generator operations.
- [Correction, activation and extraction](correction-activation-and-extraction.md), [contextual descent](contextual-descent-canonical-map.md).
- [Ternary digits, growth shells and sparse factors](ternary-digits-growth-shells-and-sparse-factors.md).
- [Orbit, derivative and relative Smith theory](../../dyadic-theory/spectral/orbit-derivative-relative-canonical-synthesis.md), [activation projection](../../dyadic-theory/spectral/46-exact-weighted-activation-compression-for-binary-block-sums.md), [Smith deformation](../../dyadic-theory/spectral/47-complete-precision-and-rigidity-for-sums-of-equal-binary-blocks.md).
- [Shared-order equivalence and finite lifting](../../arithmetic-trees/profinite-defect-lifting-xxi.md), [cyclotomic digit reduction](../../arithmetic-trees/unbounded-arithmetic-interaction-xx.md).
- [Coefficient content](../../arithmetic-trees/general-prime-structural-perturbation/README.md), [antichain valuation floor and packing](../../arithmetic-trees/general-prime-forcing-packing-topology/README.md), [weighted integral persistence](../../arithmetic-trees/general-prime-forcing-integral-persistence/README.md).
- [Prime-power root fibers](../../arithmetic-trees/general-prime-repeated-slot-degree-bound/README.md), [finite-menu cost/envelope duality](../../arithmetic-trees/general-prime-quadratic-magnitude-sweep/README.md), [residue-path lifting](../../arithmetic-trees/general-two-prime-cost-cones/README.md), [axis completion and exchange](../../arithmetic-trees/general-axis-menu-boundary-antichains/README.md).
- [Defect ledger](../../arithmetic-trees/link-excess-and-prime-supported-core-xxx.md), [augmented incidence](../../arithmetic-trees/vector-cycle-lattice-quotient/README.md), [weighted degree slice ranks](../../arithmetic-trees/general-prime-copy-diagonal-gap/README.md).

- [Degree content and fixed-divisor fold](../../arithmetic-trees/general-prime-structural-perturbation/README.md#recurrence-directly-on-tree-shape): valuation and positive-degree gcd projections commute; they do not reconstruct the full sparse profile. [Regression record](https://github.com/nazobayrak/Integer-Complexity/blob/184dba9e94b5db015400ccff753cdf4c58f8b0c3/research-ops/consolidation-2026-12-15/README.md#theorem-equivalence-integral-degree-content-and-compressed-folds).
- [Binary-ray stabilization equivalence](../../arithmetic-trees/link-excess-and-prime-supported-core-xxx.md#4-stabilization-equivalence-on-binary-rays).

## Evidence and repository maintenance

Use Git commits for routine consolidation records; do not append progress diaries, mechanical inventories or per-pass tallies here. Keep actual mathematical hypotheses, counterexamples, proof dependencies and necessary certificate/replay evidence with their canonical sources. Check local replay dependencies before deleting a duplicate.

The [previous full consolidation record](https://github.com/nazobayrak/Integer-Complexity/blob/fb172bf28131e802e2a6f048e8129be171aa97c3/research-ops/consolidation-2026-12-15/README.md) preserves historical proof equivalences, exact archive migration and replay checks, removed-path mappings and their pinned sources. The [original Markdown inventory](https://github.com/nazobayrak/Integer-Complexity/blob/fb172bf28131e802e2a6f048e8129be171aa97c3/research-ops/consolidation-2026-12-15/proof-inventory.md) and [historical duplicate manifest](https://github.com/nazobayrak/Integer-Complexity/blob/fb172bf28131e802e2a6f048e8129be171aa97c3/research-ops/consolidation-2026-12-15/exact-duplicate-manifest.json) describe old snapshots, not the current tree. 

Retain [the R3 archive](../../certificates/residual-cone-r3.zip) and its [reproduction note](../../dyadic-certificates/residual-cone-r3-research-and-benchmark-update.md): the archive contains unique proof and benchmark inputs absent from the editable subset. See the pinned consolidation record's archive inventory for the exact comparison. Do not delete computational logs merely because their names contain “audit”.

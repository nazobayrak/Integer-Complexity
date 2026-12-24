# Theory index

Start here for theorem statements, proof equivalences, current status, and replay evidence. This page routes to the source of record; it does not duplicate proofs or certify the results it links.

## Least-counterexample bounds

| Question | Start with |
|---|---|
| What is certified, and what is open? | [Pure dyadic status](dyadic-certificates/README.md) · [Mixed-power status at all ternary heights](mixed-powers/README.md) · [Replay coverage](verification.md) |
| What does minimality force? | [Root classification and repair threshold](dyadic-theory/first-counterexample.md) · [Boolean deletion obstructions](dyadic-theory/combinatorial-minimum-counterexamples.md) · [Hard-halving defect](dyadic-theory/least-counterexample-hard-halving-defect.md) |
| Which bounds apply to a saving candidate? | [Ternary valuation loss](intersections/ternary-loss-at-dyadic-roots.md) · [Mixed saving and atom budget](intersections/mixed-saving-budget.md) · [Atom degree and Betti obstructions](intersections/atom-degree-betti.md) · [Gate-sensitive Betti bound](intersections/dyadic-betti-degree.md) |
| Can a local repair contradict minimality? | [Canonical contextual descent map](research-ops/consolidation-2026-12-15/contextual-descent-canonical-map.md) · [Correction, activation, and extraction](research-ops/consolidation-2026-12-15/correction-activation-and-extraction.md) |
| Where do spectral or topological obstructions enter? | [Dyadic theory](dyadic-theory/index.md) · [Orbit, derivative, and relative Smith synthesis](dyadic-theory/spectral/orbit-derivative-relative-canonical-synthesis.md) · [Boolean cycle incidence](intersections/boolean-cycle-spectrum.md) |
| Where are the underlying certificates? | [Pure certificate index](dyadic-certificates/index.md) · [Mixed proof index](mixed-powers/index.md) · [Contextual proof index](contextual-descent/index.md) |

Pure least exponent and least numerical mixed counterexample are different quantifiers. A conditional obstruction or a surviving-branch update does not certify an exponent.

## General integer-complexity bounds

This lane uses positive literal-one formulas without reuse.

| Question | Start with |
|---|---|
| Pointwise growth and general arithmetic | [Framework](integer-complexity/integer-complexity-framework.md) · [Full proof index](integer-complexity/index.md) |
| Defect, digit sums, shell widths, and sparse factors | [Canonical digit and shell map](research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md) · [Fixed-defect ranks](integer-complexity/fixed-defect-rank-shells.md) |
| Exact residue screening or numerical equality | [Ranked-residue synthesis](integer-complexity/ranked-residue-canonical-synthesis.md) · [Budgeted congruence content](integer-complexity/budgeted-congruence-content-sieve.md) · [Joint support and activation](integer-complexity/joint-activation-dual-sieve.md) |
| Asymptotic polynomial intercepts and exact support | [Canonical polynomial proof](integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md), §§10–17.45: direct support recurrence, **38-term universal range** (§17.45), denominator-one rigidity through q=15, denominator-(2,5)/(2,6) replacements, and unbounded exact families. §§17.41–43 and 17.45 discharge every remaining budget-36 fractional split using exact token partitions, prime-sensitive early-support packing, and actual intermediate complementarity. Next: budget-37 screen. Uniform dilution hypotheses apply. |
| Exact free-support envelope and successor-grade loss | [Same canonical proof](integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md), §§17.21–25,31–35: token-conditioned support DP, joint token/constant/support stabilization, and sharp valuation-conditioned growth. Odd canonical digit mass tightens the exact coefficient grid; retain parity. §§17.36–38 classify both low auxiliary successor-defect bands, their exact onset, automatic stability below stable defect three, and exact binary census/order type. §§17.39–40 prove the sharp census rank for every defect cap, first decorated-forest threshold, generic stability off finite affine hyperplanes, and full ordinary/stable auxiliary defect order type. §17.44 proves effective auxiliary degree-one radial stability and exact stable-closure self-similarity (each derivative shifts by one). Auxiliary grade is not C(n). |
| Almost-all bounds | [Density-one proof and dependencies](integer-complexity/arithmetic-literature-review-density-307968-2026-12-14.md), not a pointwise bound |

## Arithmetic-tree bounds

Check which cost is declared, which variables are independent or tied, and whether the result concerns a supplied tree or an optimum over trees.

| Question | Start with |
|---|---|
| Structure, prime valuations, and reconstruction | [Arithmetic-tree overview](arithmetic-trees/README.md) · [Canonical divisibility and reconstruction map](research-ops/consolidation-2026-12-15/structural-divisibility-and-reconstruction.md) · [Cograph support and integral packing](dyadic-theory/graph-theory-incidence-and-matroid-framework.md#1-the-cotree-and-graph-packing-duality) |
| Growth, costs, and exact feasibility | [Weighted growth and near-efficient forms](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md) · [Exact state and feasibility](research-ops/consolidation-2026-12-15/general-tree-state-and-feasibility.md) · [Residue-face envelope](intersections/residue-face-envelope.md) |
| Exact-cost phase fibers, Smith saturation and finite resource cones | [Weighted normal form: exact-cost phase congruence](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#exact-cost-phase-congruence-fibers-and-the-failure-of-a-scalar-ball-under-phase-coupling-23-december-2026) · [Smith-saturated lifting](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#smith-saturated-phase-constraints-exact-lookahead-and-coupled-vector-lifting-23-december-2026) · [Facet erosion](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#finite-multi-resource-phase-saturation-via-facet-erosion-23-december-2026) |
| Joint singular phase images and exact local residue states | [Weighted normal form: joint monomial curves](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#joint-singular-monomial-curves-exact-residue-counts-and-fractional-growth-corrections-23-december-2026) · [All-prime divisor-indexed state](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#ramified-singular-vector-germs-divisor-indexed-finite-state-at-every-prime-23-december-2026). Sufficiently deep one-free-phase neighborhoods. [Common-center monomial overlap](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#exact-overlapping-joint-monomial-phase-patches-at-a-common-center-23-december-2026) · [Regular common-anchor analytic overlap](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#regular-joint-phase-patch-overlap-via-analytic-contact-orders-23-december-2026). [Singular-curve to regular-graph contact reduction](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#singular-curve-to-regular-graph-overlap-exact-contact-to-anchor-reduction-23-december-2026) handles ramified anchors and repeated centers. [Regular arbitrary-anchor](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#exact-regular-patch-intersections-without-a-prescribed-common-anchor-23-december-2026) · [Identical singular anchor](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#singular-curve-intersections-with-an-identical-ramified-anchor-finite-rotation-contacts-23-december-2026) · [Unequal-order singular anchors](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#unequal-order-singular-anchors-gcd-synchronization-and-bounded-coarse-shell-repair-23-december-2026): common center, gcd synchronization, bounded finite-precision repair. General unrelated centers, absent shared normalizable coordinate, and multifree-phase overlap remain open. |
| Weighted token-menu bounds and their limits | [Weighted bicriterion stabilization](arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md#weighted-token-menu-bicriterion-stabilization-and-unbounded-frontier-obstruction-23-december-2026): compatible declared menus stabilize; cheap high-token corrections can have unbounded trade-off frontiers. |
| Robustness and prime-resource prices | [Prime-resource checkpoint](arithmetic-trees/prime-resource-checkpoint.md) · [Exact fractional prime-depth advantage](intersections/prime-depth-price.md) |
| CRT, cut rank, Smith invariants, and shared slots | [Cross-track proof map](research-ops/consolidation-2026-12-15/README.md) · [Augmented incidence normal form](arithmetic-trees/vector-cycle-lattice-quotient/README.md) |
| Reuse rather than formula trees | [Shared-circuit proof index](shared-circuits/index.md) · [Full arithmetic-tree proof index](arithmetic-trees/index.md) |

Weighted cost, robustness, tensor rank, wire cost and literal-one complexity are not interchangeable without a stated transfer theorem.

## Evidence, archives, and work in progress

- **Verified outcomes:** [Verification commands and scope](verification.md) · [Replay map](sources/repo-organization/replay-map.md) · [Replay code](code/) · [Data and tables](tables/).
- **Preserved source material:** [Source register](sources/README.md) · [Extracted packages](packages/) · [Remaining archives](certificates/) · [Migration audit](sources/drive-migration/README.md) and [historical batch records](https://github.com/nazobayrak/Integer-Complexity/tree/880453b73450c919ad68649916ad7e9b046157d7/migration-audit) · [historical migration notes](https://github.com/nazobayrak/Integer-Complexity/tree/880453b73450c919ad68649916ad7e9b046157d7/migration).
- **Full discovery:** [Consolidation log and canonical dependencies](research-ops/consolidation-2026-12-15/README.md) · [Pinned historical proof inventory](research-ops/consolidation-2026-12-15/proof-inventory.md) · [Current cross-track work](research-tracks/) · [Cross-track deductions](intersections/) · [Proof queue](research-ops/README.md).

## How to add or consolidate work

Route each new or reclassified result through the matching guide or its linked topical index. Cite one canonical proof with exact hypotheses, and link independent replays or strengthening results separately. Record evidence level: proof, exact finite replay, experiment, or conjecture/open obligation. When two proofs overlap, verify both implications before calling them equivalent; if only one direction holds, call it a specialization. Replace a redundant derivation with the canonical reference, not a second proof. Keep unique evidence, pinned history, and replay-local dependencies where they are.

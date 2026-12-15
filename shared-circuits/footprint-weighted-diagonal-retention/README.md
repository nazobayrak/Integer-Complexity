# Footprint-weighted clean diagonal restrictions

The previous [syndrome-split bound](https://github.com/nazobayrak/Integer-Complexity/blob/9439312c729df5da34e0b1e83bcf301bb7888cff/shared-circuits/syndrome-split-turan-diagonal-retention/README.md) treats each nonzero-syndrome error as an arbitrary dirty pair. Keep its **full set of distinct diagonal labels** instead. This yields stronger sufficient bounds for the same integral modulus-37, n=9 graph tensor. It is motivated by the [primary Arithmetic tensor geometry manuscript](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) and the project's graph-translation model, not implied by the geometric wire theorem. It does not address fractional errors, literal-one complexity, or dyadic certificates.

## Weighted integral covering test

Each error entry in a translated m-label product box has footprint F consisting of the common labels appearing in its coordinates. Restriction to a k-subset U retains that entry iff F is a subset of U. Thus footprints of size beyond k cannot damage any k-subset. Diagonal errors are exactly the singleton footprints. Erase the d dirty singleton labels and discard all errors touching them; the remaining invalid k-subsets must be covered by footprints of size from two to k on the remaining m−d labels.

Assign nonnegative integer weights w_j to footprints of cardinality j. Let L(l,k) be the minimum total weight needed to cover all k-subsets of l labels with footprints of sizes 2 through k, or zero for l<k. Compute it exactly by finite set-cover DP: for each possible footprint, update the mask of covered k-subsets with or without using that footprint. Repeated errors of the same footprint do not help cover a new k-subset. If there is no clean k-subset, the total weight of all errors in the original box is at least
```
T = min_{0≤d≤m} [d w_1 + L(m−d,k)].
```
This consequence is structural, not a independence assumption on error locations.

By integrality, this weighted count is bounded by weighted squared error. For a box mixture of fixed size m, each syndrome σ contributes through the histogram weighted by actual footprint sizes. Use the graph-translation averaging calculation already proved for the unweighted case. The zero syndrome has coefficient m w_1. The maximum weighted coefficient M over all nonzero syndromes gives the second term, so **m w_1 ρ₀+Mρ₁<T** ensures a clean k-subset, where ρ₀ and ρ₁ are relative squared energies at zero and nonzero syndrome; both are normalized by q³. Individual p-integrality of the approximating summands remains a separate requirement for downstream modular wire estimates.

## Matched q=37 bounds

In the table, mixtures are on the original six five-label boxes, in the same lexicographic order. A zero entry beyond k indicates that errors of that footprint size cannot alter the trial subset. Each row uses its own mixture.

| Clean labels k | Footprint weights w₁,w₂,… | Box weights | Sufficient condition |
|---|---|---|---|
| 2 | 4,1,0,0,0 | 0,0,4,0,1,2 | 20ρ₀+(20/7)ρ₁ < 10 |
| 3 | 4,2,1,0,0 | 0,1,3,2,1,1 | 20ρ₀+(31/4)ρ₁ < 8 |
| 4 | 3,2,2,1,0 | 0,2,0,1,2,1 | 15ρ₀+(37/3)ρ₁ < 4 |

With exact support (ρ₀=0), the open bounds on ρ₁ become **7/2**, **32/31**, and **12/37**, respectively. The earlier dirty-pair-only sufficient bounds for these counts were 3/2, 44/81 and 22/81 in the same exact-support regime. These are still sufficient bounds, not sharp unrestricted approximation thresholds. The finite weight search does not claim unrestricted optimality over rational box mixtures or footprint weights. For m=4, the footprint analysis retains the same worst-case coefficient as the older inequalities; improved behavior is not automatic.

## Replay

    node replay.js | cmp - results.json

The replay counts all six-coordinate entries of the same boxes, certifies zero-syndrome entries are all singleton footprints, verifies the exact covering obstructions via 32,698 finite DP states, and checks all q³−1 nonzero columns when certifying each rational mixture payoff. The five-label all-errors union has 20,226 active nonzero columns. For k=2 only 540 can touch a pair in any of these boxes, and for k=3 only 9,324 can touch a triple. These reductions explain why weighted worst-case multiplicities can fall below the earlier generic pair estimates. There is no new dyadic closure or general circuit-size bound.

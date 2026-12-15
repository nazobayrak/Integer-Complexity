# Contextual descent — canonical theorem hierarchy

Input snapshot [d135030](https://github.com/nazobayrak/Integer-Complexity/commit/d135030db4208f21f105384094533c0d1191c273). Scope: supplied positive read-once literal-one displays, not unrestricted shared circuits. These are constructive upper prices for edited values and conditional exclusion tests for a least counterexample, not a proof that every counterexample has a cheap edit.

## Common interface

A complete affine cut follows both children at an addition and one child at a multiplication, freezing the other at its displayed cost. The active leaf weights sum to the original value N. A legal construction of a smaller nonunit smooth anchor H with cost below its known canonical cost contradicts leastness. For a first dyadic failure N=2^k, cost 2k-e, the general edit condition is S-C_0(2^j-Y)<=2(k-j)-e when a displayed edit saves S original leaves and produces Y<=2^j with 1<=j<k. See [unified descent](../../contextual-descent/unified-descent-and-contextual-complexity.md). Every constructed bin/window is a separate formula; frozen multipliers are never shared free of charge across separate outputs.

## Canonical optimization hierarchy

| Level | Primary theorem | What it preserves |
|---|---|---|
| Independent fragment prices | [Cyclic multiway averaging, Lemma A](../../contextual-descent/cyclic-contextual-partition-lemmas.md#3-lemma-a--exact-cyclic-multiway-averaging) | Exact count of fragment occurrences, including long carriers; pays the whole frozen skeleton per bin. |
| Complementary capacity | [Radix capacity and audit](../../contextual-descent/cyclic-contextual-descent-audit.md) | Exact maximum joint greedy-digit price of complementary residuals; bounded-carrier mean cut screen. Not exact unrestricted complexity. |
| Support and carrier mass | [Central gaps and hierarchical locality](../../contextual-descent/central-gap-carrier-mass-continuation.md) | Nested zero-sum partitions, mass ledger, context-replication counts and sealed supports. Arbitrary zero-sum maximization may conflict with sealing. |
| Digit-sensitive activation | [Digit-sensitive average and three-state cut optimizer](../../contextual-descent/digit-sensitive-contextual-averaging.md) | Exact activation and independent-digit accounting across all phases; state (m,l,Z) tracks width, number and mass of long carriers. |
| Merged signed increments | [Signed increment spectra](../../contextual-descent/signed-contextual-increment-spectra.md) | Fixed-cut finite-radius Bellman profiles, normalized sign-coherent radius bound, carry cascades. Arbitrary opposite-sign redistribution has no asserted radius-two saturation. |
| Adaptive all-cut signed profile | [All-cut fixed-window optimizer](../../contextual-descent/adaptive-affine-cut-optimization.md) | Intrinsic support intervals and at most two baseline types per node; O(L(R+1)^2) elementary operations plus price-oracle and bit costs. Fixed additive order, specified grammar and radius. |

For an integer cyclic window of length H, the common fragment count over all H phases when H|N is P_H(W,R). For W<=H it is H-W+1+2 sum_(d=1)^(W-1) R(d), and for W>=H it is (W-H+1) R(H)+2 sum_(d=1)^(H-1) R(d), using R(W)=1 for intact carriers. The audit's E_H is P_H/H. Digit-sensitive accounting uses the same counts, excluding intact occurrences from digit prices. The latter's short-carrier inequality reduces to the earlier bound by charging every frozen context at every construction. Thus the original count is proved once, and the subsequent activation law is a substantive strengthening, not a duplicate counting lemma.

Let F_{K,x}^R(0) be the fixed-cut signed cost for window x. The adaptive result computes F_T^*(0;x,H)=min_K F_{K,x}^R(0). Consequently C(H)<=min_x F_T^*(0;x,H)<=mean_x F_T^*(0;x,H)<=min_K mean_x F_{K,x}^R(0). The last inequality explains why the adaptive mean is valid without requiring one cut for every window. It is not equality in general: the source's 53-value witness gives sums 635 versus 689. The digit-sensitive mean DP and fixed-cut profiles remain valuable cheaper screens and independent comparator implementations.

## Additional lanes, not duplicate theorems

- [Affine cut width and ternary precision](../../contextual-descent/affine-cut-width-and-ternary-precision.md): fixed width-class exclusion and 3-adic locking. Width-class minimality must not be used as unrestricted minimality.
- [Rational-ray shift rigidity](../../contextual-descent/rational-ray-shift-rigidity.md) and [paired divisor obstruction](../../contextual-descent/first-layer-paired-divisor-obstruction.md): target- and grammar-specific arithmetic obstructions, not general cyclic window optimization.
- [Affine activation averaging](../../integer-complexity/affine-activation-averaging.md), [joint activation sieve](../../integer-complexity/joint-activation-dual-sieve.md), and inverse-carry template methods: reading pointers for a later comparison. They are not declared equivalent here.

## Remaining mathematical bottleneck

The adaptive theorem resolves the fixed-window cut-selection gap of the signed-increment predecessor. It does not resolve phase search, choice of original expression or additive ordering, nor prove existence of a cheap window for every hypothetical saving display. Do not count a stronger accounting method as an exponent certificate without a concrete exclusion. Historical frontier claims in older notes are source-specific snapshots; consult the current certificate index before using them.

## Pruning record

The cyclic audit's repeated fragment-count proof and digit-sensitive note's repeated fragment count were replaced with references to the canonical cyclic lemma, retaining the specialized formulas and original verification. The signed predecessor now links the completed adaptive fixed-window cut theorem. No entire file is certified redundant: each reviewed proof note has distinct hypotheses, refinements, or independent evidence. No historical computations were rerun. Original wording remains recoverable in Git.

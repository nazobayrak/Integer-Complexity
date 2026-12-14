# Exact spare-exponent envelope for normalized forests

For N=3^200−2^200 at trial cost 608, this pass excludes **all 30 labels** in the disjoint slice with exactly six atoms of value two, at most two other nonternary atoms, no nonunit residual additions, and at most eight unit additions. The global trial 608 is still open. This does not prove C(N)≥609 or give a new dyadic endpoint.

## General exact maximum in the independent-slot relaxation

Let b≥2. Each tree is normalized recursively to 1+c b^w times the product of its children, where the 1 is outside the multiplication. Coefficients are fixed positive integers and the exponent slots are independent. Impose an independent nonnegative lower bound on each slot and cap the sum of all exponents by U. Fix all slots at their lower bounds and let the resulting *top-block values* be L_i. Let E be the excess of U over the sum of the lower bounds. For E≥0, the largest achievable forest product is

    (product of the L_i) / M * (1 + (M−1)b^E),   M = max_i L_i.

An empty forest has value 1; a negative E is infeasible. The formula is implemented with exact integers.

First, moving one spare exponent from a nonroot vertex to the root of the same top block cannot decrease that block. Expand in nonnegative monomials: every nonconstant monomial has one occurrence of the root exponential. A monomial containing the child slot stays unchanged, and every other nonconstant monomial is multiplied by b. Thus all spare exponents can be put at top roots without loss. Now the effect of putting e units at a root of minimal value L is multiplication by (1−t)+t b^e, where t=1−1/L. For any pair of roots with fixed total e, the logarithm of the product of their two factors is convex as a function of the split, so its maximum occurs at an endpoint. (Equivalently, expansion leaves a positive combination of b^x and b^(e−x) plus constants.) Repeatedly merge allocations to obtain a single occupied root; the best such root is the one with largest L. Thus the bound is attained in the relaxed model.

For the application fix each singleton lower exponent by the exact cutoff 1+c·3^w>45, and use zero at nonleaf vertices. Nonleaf magnitude constraints may be omitted only as a relaxation. Apply the envelope after each exact outer factor and jointly consumed top singleton assignment, using the actual residual quotient Q and subtracting the exact spent exponents from the available budget. The theorem transfers to positive read-once weighted trees when these normalized hypotheses hold, and hence to ordinary integer-complexity targets with the same cutoff accounting. Shared exponent variables or circuit reuse invalidate the reallocation argument without additional state.

## Matched six-two replay

Based on the [pinned four-two predecessor](https://github.com/nazobayrak/Integer-Complexity/tree/176f2e43ecb2ec8ee35ff31b506767e5009e55d6/arithmetic-trees/608-four-two-joint-residue-and-exact-stars). The five-two track is separate.

| Stage | Placements |
|---|---:|
| Exact eligible placements across 159 shapes | 417,204 |
| Ternary digit ceiling | 23,140 |
| Joint top singleton divisibility | 15,810 |
| Cofactor digit ceiling | 7,986 |
| Nested valuation | 6,078 |
| Joint nested-child divisibility | 1,138 |
| Same five independent residue tables, ignoring new envelope | 64 |
| Exact spare-exponent envelope | **0** |

Every one of the 1,138 placements fails the new envelope for all of its allowed top assignments. In particular all 64 independent-residue survivors are excluded without interpreting any modular pass as a witness. The reported zero does not rely on mod 3456. The replay checks 193 exhaustive small maximum controls across nested single trees and two-tree forests, as well as 112 existing modular-table controls. It reports all exact independently surviving placement IDs.

    node replay.js | cmp - results.json

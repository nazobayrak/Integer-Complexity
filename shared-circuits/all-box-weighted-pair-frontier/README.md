# Complete two-label expectation frontier over clean boxes and weights

This extends the [dilation-orbit game](https://github.com/nazobayrak/Integer-Complexity/tree/d95ed6165ffe9dbaebef17c4770ab185ec7c876f/shared-circuits/dilation-orbit-footprint-game) for q=37, n=9. For two clean labels, optimize over **all clean boxes and arbitrary nonnegative singleton and pair weights**, not just the earlier seven boxes and fixed weights. It is exact for this normalized weighted expectation method, not for all integral-error clean-subset strategies.

## Universal reduction to weight totals

A two-label subset is damaged only by singleton or exact-pair footprints. Write W for total singleton weight and P for total pair weight in a clean m-label box. Removing any d singleton labels and taking every remaining pair is a cover of the m-choose-2 trials. The average weight of this cover over all d-subsets is
```
(d/m) W + [choose(m-d,2)/choose(m,2)] P.
```
Thus the minimum cover obstruction cannot exceed the minimum of these averages. Putting uniform weight on singletons and uniform weight on pairs achieves that minimum: once the singleton labels are fixed, each remaining pair has to be covered individually. The same obstruction applies when an error entry is weighted by its exact footprint, because repeated errors on a footprint do not cover extra trials.

For any distinct label pair (a,b), every exact-pair entry is one of the 62 nonconstant six-bit patterns, followed by the affine map x↦a+(b−a)x. The constant term cancels in the syndrome, and the scaling is invertible. The direct 62-pattern census has a maximal projective multiplicity of six at direction (1,−1,1). Averaging across the 36 syndrome columns in this one direction gives P/6 for every box, even with independent weight for every pair. It therefore gives a lower bound on the maximum normalized off-support coefficient of **any** mixture. Uniformly dilating each box distributes each projective direction's syndrome contributions evenly across its nonzero columns, so the maximum is exactly P/6. The diagonal coefficient is W. These coincide for the candidate uniformly weighted boxes, so mixing cannot improve the lower envelope of the lines (P/6+Wt)/T, where t=ρ₀/ρ₁ and T is the cover obstruction.

## Complete envelope

Every feasible label box of size at least two is affinely equivalent to one containing 0 and 1. The reverse syndrome equations uniquely solve the other three labels from the first three. The exact anchored enumeration checks 32,239 accepted or rejected sets, yields 126 size-seven clean boxes, and rules out size eight (cleanliness is hereditary). One size-seven box is {0,1,3,4,10,11,13}.

Set each pair weight to 1 and each singleton weight to w. For fixed size m, the denominator is the minimum of d·w+choose(m−d,2). It is positive only for w>0 and changes active formula only at integer w in [1,m−1]. On each piece the payoff ratio is linear-fractional and hence monotone or constant; beyond m−1 the denominator is constant, and on (0,1] the denominator is (m−1)w. Thus some optimal weight is an integer j between 1 and m−1. Its denominator is T=j(2m−j−1)/2. Exhaustive endpoint inequalities over all 21 choices certify that size seven suffices throughout. Use weights j=6,5,4,3,2,1 in order as t crosses 1/30,1/10,1/4,2/3,5/2. Adjacent choices agree at a breakpoint.

The sufficient inequality in the corresponding range is
```
(7/2) ρ₁ + 7j ρ₀ < j(13−j)/2.
```
In particular the exact-support threshold remains 6, but the pure diagonal threshold increases from 1/2 with the fixed-weight game to 6/7. Equality is not certified. The result does not address fractional errors, p-integrality of summands, three or more retained labels, literal-one costs, or a dyadic exponent.

    node replay.js | cmp - results.json

Replays the anchored enumeration, all 62 pair patterns, and 252 exact comparisons for the lower envelope.

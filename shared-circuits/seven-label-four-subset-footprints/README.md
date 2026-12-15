# Seven-label certificate for a clean four-subset

In the existing integral q=37, n=9 graph-tensor restriction model, a dilation of the clean seven-label box {0,1,3,7,8,18,27} admits a four-label subrestriction with no nonzero error entries if
```
70 ρ₀ + (175/6) ρ₁ < 21.
```
Here ρ₀ and ρ₁ are the same diagonal and off-support bad-entry counts normalized by q³ as in [the previous dilation-orbit certificate](https://github.com/nazobayrak/Integer-Complexity/tree/d95ed6165ffe9dbaebef17c4770ab185ec7c876f/shared-circuits/dilation-orbit-footprint-game). This raises the verified **exact-support sufficient threshold** from 441/863 to **18/25** (about 41%). It does not assert sharpness or uniform improvement for every ρ₀.

Weight an exact footprint by its number of distinct labels: use 10, 5, 2, 1 for sizes 1 through 4; larger footprints cannot contaminate a four-subset. If every four-subset is contaminated, the actual distinct footprints cover the four-subsets. With no singleton, the minimum weight for 4, 5, 6, 7 labels is 1, 5, 11, 21. The exact search branches on any uncovered four-subset, trying every included footprint of size 2–4, with a memoized budget and a safe disjoint-count bound (no footprint can cover more than twice its cost on at most seven labels). Multiple singleton labels reduce the cover to the complement; the resulting minimum is still 21. Conversely, the masks in results.json give covers of those weights.

Count the weighted six-coordinate patterns in each projective syndrome for the chosen box, using the same three-coordinate linear equations as the prior certificate. The maximum over 1,407 projective directions is 1,050 at (1,−1,1). Uniformly random nonzero dilation spreads each projective sum over 36 nonzero columns. The singleton column has total weight 70. Translation is the same three-dimensional translation action as in the prior model, so linearity of expectation yields the displayed bound; below 21 an actual restriction has an uncovered four-subset. Both the cover and count are exact. For replay:
```
node replay.js | cmp - results.json
```

## Scope of the tensor connection

[Arithmetic Tensor Geometry, planar two-error theorem](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) separates congruence and real norm errors and controls dyadic denominators. This packet instead assumes an integral graph tensor and counts actual bad entries after congruence filtering; a nonzero integer entry consumes at least one squared unit. No claim for arbitrary denominators, weighted wire cost, or the literal-one complexity of any integer, including 2^141. The next finite problem is simultaneous optimization of cover weights and projective column mixtures, not an application of the preprint's spectral theorem.

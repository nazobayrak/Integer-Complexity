# Dilation symmetrization improves the exact footprint game

This is an exact improvement for the project's finite integral graph-tensor restriction model (q=37, n=9), inspired by the modular/real split in [Arithmetic tensor geometry](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex). It is not a bound on Euclidean wire capacity or literal-one formula cost. Use the same cover obstructions, weighted footprints and energy normalization as the [seven-box mixture](https://github.com/nazobayrak/Integer-Complexity/blob/1edfe747336333af8795430321ffc3d92238d77c/shared-circuits/exact-footprint-mixture-frontier/README.md), but adjoin all 36 nonzero scalar dilates of each label box in F_37.

The six-coordinate syndrome map is linear, and multiplication of all labels by a nonzero scalar preserves equality of labels, footprint size, and whether the syndrome vanishes. Thus every dilate of a clean box stays clean, has the same covering obstruction and diagonal contribution, and permutes the nonzero syndrome columns. The placement/translation averaging is unchanged; no interval restriction on labels is needed once zero-syndrome cleanliness is checked in F_37. The feasible mixtures in the enlarged family are invariant under this action. Averaging a mixture over the action cannot increase its worst column, because each translate permutes the columns and the max is convex. Hence optimize using one row per orbit, computed by exact integer summation over the 36 columns in each syndrome orbit.

Let t=ρ₀/ρ₁, and let V(t) be the game value after dividing the orbit sums by 36, in the old normalization L (30, 8, 4 respectively). The sufficient clean-subset test is ρ₁ V(t)<L. At ρ₁=0 use the minimum diagonal coefficient.

| Labels | Old exact-support threshold | Dilation-orbit threshold | Exact V(t) |
|---|---:|---:|---|
| 2 | 7/2 | 6 | 5+60t |
| 3 | 408/385 | 3/2 | min(16/3+24t, 23/4+20t) |
| 4 | 1101/3308 | 441/863 | 3452/441+(2288/147)t for t≤8/3; 28/3+15t for t≥8/3 |

These open thresholds are exact for the enlarged game, not the true onset of integral errors that destroy all clean subsets. For two and three labels a single column dominates every row simultaneously; the three-label switch is t=5/48. For four labels, only two column types are undominated. For the two five-label orbit rows whose entries are (184,336), each is weakly worse than a row (170,336) with identical diagonal coefficient 15. With probability x of any of the latter rows in the obstruction-normalized mixture, the two-column maximum is
```
max((368−198x)/36, (240+96x)/36) + (16−x)t.
```
The two columns meet at x=64/147. Left of the crossing the active line decreases in x; to the right it increases for t<8/3, is constant at equality, and decreases for t>8/3. The other optimum is therefore x=1. This proves both optimal affine pieces and the sufficient threshold, without a floating LP. The coefficient threshold is compared in the same normalization as the earlier result; summand p-integrality remains separate for downstream claims.

    node replay.js | cmp - results.json

The exact replay recomputes all 151,956 nonzero syndrome columns and 32,720 covering states, checks all undominated column types, and recomputes the label-box histograms under three sample dilations as controls for the exact covariance proof. The 4-label threshold increases from approximately 0.3324 to 0.5110 on this fixed expanded family. No literal-one, signed-circuit gate count, or dyadic result follows.

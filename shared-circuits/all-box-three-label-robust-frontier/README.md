# Complete all-box robust three-label tensor frontier

We extend the [all-box exact-support threshold](https://github.com/nazobayrak/Integer-Complexity/tree/58837a2c723b2120dd82a914951ee9c883ddd384/shared-circuits/all-box-three-label-exact-support) to arbitrary mixtures of on-support and off-support squared error in the same integral q=37, n=9 graph model, motivated by the two-error separation of [Arithmetic tensor geometry](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex). This is the sharp expectation-test envelope over all clean boxes, all weights on each singleton/pair/triple, and all mixtures. It is not the unrestricted integral approximation threshold or a wire-cost result.

Let t=ρ₀/ρ₁ and use the certificate ρ₁ V(t)<1. The exact V(t) is the minimum of the following affine lines, with active intervals indicated. The weights are for the single box {0,1,3,7,8,18,27} averaged over all nonzero dilations. The three weights apply uniformly to the three footprint sizes, and are divided by the listed obstruction T.

| Starts at t | V(t) intercept | V(t) slope | Weights | T |
|---:|---:|---:|---|---:|
| 0 | 49/81 | 70/27 | 10,3,1 | 27 |
| 5/48 | 91/144 | 7/3 | 24,8,3 | 72 |
| 13/96 | 91/136 | 35/17 | 20,8,3 | 68 |
| 31/72 | 77/96 | 7/4 | 4,2,1 | 16 |
| 11/8 | 77/78 | 21/13 | 3,2,1 | 13 |
| 49/12 | 28/15 | 7/5 | 1,1,1 | 5 |

In particular the exact-support threshold is still 81/49. For pure diagonal error the threshold is 5/7, up from 2/5 in the earlier fixed-weight three-label game. These are strict inequalities, not equality guarantees.

## Why arbitrary weights and mixtures cannot beat it

Normalize each box to obstruction one, absorbing its original positive obstruction into the mixture weight. For given total weights W, P, Q, use the average of a uniform-optimal cover under label permutations: some nonuniform cover costs at most the uniform one with the same totals. Averaging all 36 columns in direction (1,−1,1) gives at least (P+Q)/6 (exact pair count six, triple count at least six), while the diagonal contribution is exactly W. That single common column distribution works across every box of size 3≤m≤7, so the minimum of uniform-weight objectives is a universal lower bound for any mixture.

For size m, minimize (choose(m,2)w₂+choose(m,3)w₃)/6 + t m w₁ over nonnegative w₁,w₂,w₃, with one constraint for each d,j:
```
d w₁ + j w₂ + t_min(m−d,j) w₃ ≥ 1 .
```
Here d singleton labels are discarded and j remaining pairs selected; the remaining undamaged-by-pairs triples are the triangles of the complement graph. For m−d<3 the only cover signature needed is j=0, triangle count zero. Exact graph enumeration gives t_min. The feasible polyhedron is pointed in the nonnegative orthant; a bounded linear objective with an attained minimum has an optimal vertex. At t=0 one may bound w₁ by one without removing any feasible pair of other weights, so attainment still holds. Exact three-constraint determinants find the 25 vertices. Endpoint and final-slope comparisons prove the six affine pieces. Each active choice attains the very same lower bound on an actual orbit row: check every one of the 1,407 projective directions to see that (1,−1,1) is maximal on that row. This establishes equality without assuming a plausible column is worst.

    node replay.js | cmp - results.json

The replay enumerates affine types and cover profiles, verifies 275 endpoint inequalities using integer rational arithmetic, and checks all projective directions for the selected weights. The applicability is restricted to integral errors and the unchanged finite graph model; no additional p-integrality, literal-one bound, or dyadic result follows.

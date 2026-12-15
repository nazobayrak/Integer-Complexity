# Five-label exact-support certificate from a two-orbit mixture

In the integral q=37, n=9 graph-tensor footprint model of the [four-label certificate](https://github.com/nazobayrak/Integer-Complexity/tree/ad1900932f9a19d52809fec176da1a38436e7d32/shared-circuits/seven-label-four-subset-footprints), a five-label restriction has no errors if
```
56 ρ₀ + (1692889/42804) ρ₁ < 14.
```
The normalization of diagonal and off-support errors is unchanged. In particular with exact target support the sufficient threshold is **599256/1692889 ≈ 0.353985**. This is about 18% higher than the best single-box dilation certificate with unweighted nonsingleton footprints (3/10), not a claim about all mixtures with arbitrary weights.

Use weights 6,3,2,1 for pair, triple, quadruple and quintuple footprints. The exact minimum cost T(m) to cover every five-subset of m labels is 1,6,14 for m=5,6,7. Branch on any uncovered five-subset, charging each contained footprint once; memoize by uncovered set. The replay verifies the cover optimum and a cover witness. With singleton weight 8, the minimum over d of 8d+T(7−d) remains 14. The diagonal weighted count for seven labels is 56.

For S0={0,1,3,7,8,18,27} and S1={0,1,3,4,10,11,13}, the exact Pareto skyline of the two weighted projective-column counts is (1429,1285) and (1386,2431). Uniform dilation of either box spreads each count over the 36 columns in its projective direction. If the probability of S1 is λ, the worst raw count is therefore max(1429−144λ,1386+1045λ). Its unique minimum over these **two** orbits is attained at λ=43/1189. This gives the coefficient displayed above after division by 36. An expectation below 14 ensures that some draw has an uncovered five-subset. The gain over the best single box at these fixed weights is small but strict. Across all 154 affine box classes of sizes 5–7, the replay verifies both single-box baselines (all 1,407 directions per class). It does not certify that these two orbits are globally optimal.

As in the [OpenAI primary preprint](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), an integral entry-count argument can separate divisible and small errors, but this auxiliary graph-tensor test has different hypotheses. It does not apply to arbitrary rational error entries, general wire price, or literal-one integer complexity.

    node replay.js | cmp - results.json

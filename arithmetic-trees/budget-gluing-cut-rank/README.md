# Exact cut rank when budget is shared but only some slots cross

The [budget-simplex diagonal](https://github.com/nazobayrak/Integer-Complexity/tree/68f8902192f67d50adfb4c6c827b31316dac31e7/arithmetic-trees/synchronized-budget-cut-diagonal) treated slots that appear on both sides of a cut. Here some slots appear only on the left or right. The result concerns the exact assignment support tensor, not a magnitude-tensor relaxation. It extends the [S62 triangular budget-mask control](https://github.com/nazobayrak/Integer-Complexity/blob/463c469513a20e07ddd137d7f0097ccb15f71802/research-tracks/ic-s62/README.md) and uses the cut flattening in [Arithmetic tensor geometry](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) as the comparison invariant. We do not identify a non-diagonal tensor's geometric price via this rank.

## Formula

In one fixed set of residue phases, consider a total upper budget K on exponent increments, with nonnegative integer weights, independent local caps and exact synchronized shared slots. Across a cut, fix the crossing tuple c with charge g(c). Rows and columns with distinct crossing tuples do not couple. After ignoring duplicate rows or columns of the same private cost within a c-block, the block entries are
```
1{a+b ≤ H},     H=K−g(c),    a in L, b in R,
```
where L,R are the distinct attainable private costs. Write R in increasing order. Each row is a prefix of ones; the nonzero prefix lengths are
```
k_c(a) = #{ b in R : b≤H−a }.
```
The exact rank over **any field** is the sum over c of the number of distinct positive k_c(a). Indeed rows with identical prefix length coincide. Pick one row for each positive length, in increasing order, and choose the last column of that prefix. The resulting square matrix is lower unit triangular. Taking their union across blocks gives an explicit unit-determinant minor of the full predicted size.

The same number is the minimum number of Boolean rectangles that cover exactly the valid pairs: one rectangle per nonzero row type gives the upper bound, while the diagonal cells of the chosen triangular blocks form a fooling set. An all-one rectangle cannot cover two such cells without including an invalid cross pair. Thus a target-independent Boolean or linear boundary matching this exact relation must preserve this many states or dimensions. This does not limit symbolic arithmetic tests or target-specific algorithms.

For k crossing slots with unit weights and no caps, private costs on a side with at least one private slot fill every integer up to H. If both sides have private slots, the rank is therefore sum_c(H+1)=**choose(K+k+1,k+1)**. If at least one side lacks private slots, each nonempty block contributes one and the rank is **choose(K+k,k)**. Hence even when k=0, the budget itself can require K+1 cut dimensions.

## Error bound on the selected minor

Clear a common denominator D coprime to ℓ in an approximation Z to the support tensor. Suppose G is zero modulo ℓ after clearing denominators and the remaining error is E. On the selected submatrix the exact tensor has invertible reduction modulo ℓ. A nonzero entry of the cleared E costs at least 1/D in absolute error. Thus rank_Q Z is at least the exact cut rank minus D²||E_minor||²_F. This counts error on the coordinate minor rather than transferring a relative norm measured on the full tensor. No fractional-unbounded, Euclidean wire-price, signed-circuit, literal-one, or dyadic bound follows.

    node replay.js | cmp - results.json

Independently constructed the full support flattening on 180 unit-budget and 384 heterogeneous weighted/capped cases (100,453 entries), verified ranks over multiple finite fields and the unit minors, and checked 768 bounded-denominator modular-error controls.

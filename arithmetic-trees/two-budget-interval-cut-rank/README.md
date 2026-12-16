# Exact two-budget cut rank on a Pareto antichain

Extend the [scalar-budget support cut](https://github.com/nazobayrak/Integer-Complexity/tree/45c3a250f892f020d3fb1f09f522ea14024814fc/arithmetic-trees/budget-gluing-cut-rank) to two additive resources. Crossing exponents are synchronized exactly; fix one crossing tuple and subtract its two charges from the caps to get H. For attainable listed private states a on the left and b on the right, the exact entry is 1{a+b≤H coordinatewise}. Assume that in this block the distinct right-hand profiles form one Pareto antichain. Duplicates of a profile have identical rows or columns for this support relation and do not affect rank. We do **not** assert that removing dominated profiles preserves an exact target witness if the profiles actually form several layers.

## Endpoint formula and integral minor

Order the m right profiles by strictly increasing first coordinate; their second coordinate strictly decreases. A left profile allows a prefix under constraint one and a suffix under constraint two. Their intersection is either empty or a consecutive interval [l,r]. Apply the injective integer difference map
```
(x_1,...,x_m) -> (x_1,x_2-x_1,...,x_m-x_(m-1),-x_m).
```
An interval row becomes e_l−e_(r+1), an oriented edge on the m+1 endpoints. Its row span over any field is the span of endpoint differences within each connected component: a spanning forest generates it by path sums and its rows are independent by leaf elimination. Thus the exact linear cut rank is **m+1 minus the number of components**, counting isolated endpoints. Sum over the independent crossing blocks. Union-find tracks it without constructing the dense matrix; given sorted profiles, the interval endpoints are found by two binary searches per left profile. With one resource the nonempty intervals are prefixes, recovering the old distinct-prefix-length formula.

**Two-antichain sweep.** If distinct left profiles also form a Pareto antichain, sort both sides by increasing first coordinate (decreasing second). Both interval endpoints move only left as the left profile advances: the first cap tightens and the second relaxes. Scan both from the right, each moving at most m times, retaining empty intervals when crossed. This costs O(number of distinct profiles) after sorting; union-find adds its usual almost-linear overhead. With provenance multiplicities, sum each left multiplicity times the right prefix-sum difference over its interval for exact labeled pair counts.

Every square submatrix of the original block retains consecutive ones in each row after selecting columns in order. Apply the square version of the difference map, omitting its last coordinate, which is a unimodular column operation. The resulting rows each have at most two nonzeros, of opposite signs when there are two. A nonsingular such square matrix has a row with one entry (otherwise the all-ones vector is in its kernel), and expansion along that row gives an inductive determinant of ±1. Hence a maximal nonzero square minor is a unit minor and every nonzero Smith invariant is 1. As in the scalar packet, this implies the local error bound rank_Q(Z)≥r−D²||E_minor||²_F if D is a common denominator prime to ℓ, Y=Z+G+E, and DG vanishes modulo ℓ. It is enough that errors are counted on the chosen minor, not that relative Frobenius error on the full tensor is equal to that of the minor.

## Beyond a single Pareto layer

The [two-layer dominance theorem](../two-budget-dominance-torsion/README.md) shows that already two resources suffice for arbitrary cyclic torsion if the antichain hypothesis is dropped. The following three-resource example isolates a different failure: even when both sides remain antichains, the interval representation can disappear.

Take H=(1,1,1) and both profile lists equal to {e₁,e₂,e₃}. The matrix is J₃−I₃, determinant 2, rank 2 in characteristic 2 and rank 3 over Q or odd characteristic. Both lists are antichains. Thus adding just one genuine resource can produce Smith torsion and destroy the unit-minor norm/modular transfer. This is a boundary example for positive budget states, not a grounded signed-circuit or dyadic claim.

[Arithmetic Tensor Geometry, rank under a norm error and a divisible error](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) uses disjoint identity blocks for products of shared indices; here the matrices need not be products of shared indices and the coordinate-minor guarantee is narrower. Nothing here identifies a geometric wire price or bounds the number of literal ones.

    node replay.js | cmp - results.json

The replay independently builds 119,527 compatibility entries across 1,600 heterogeneous controls, checks four field ranks plus explicit minor and duplicate-row controls, and reproduces the three-resource characteristic split.

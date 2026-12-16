# Two-resource dominance already permits arbitrary cyclic Smith torsion

The [interval-cut theorem](https://github.com/nazobayrak/Integer-Complexity/tree/08261670a005d2148d926160dbcf7acbf27bd7d9/arithmetic-trees/two-budget-interval-cut-rank) shows that a two-resource cut with one Pareto-antichain side has only unit nonzero Smith invariants. This is sharp as a layering hypothesis: **two layers already support any cyclic Smith torsion**, with no subtraction, sign-weighted formula, or third resource.

For m≥2, put right profiles r_i=(i,m+1−i), left profiles l_i=(m+1−i,i) for 1≤i≤m and include r_*=l_*=(0,0). Use the single cap vector H=(m+1,m+1). The indexed points on each side are pairwise incomparable, and * is a single lower layer. For indexed profiles l_i+r_j≤H in both coordinates iff j≤i and i≤j, hence iff i=j. The lower-layer row and column are all ones. The full square support matrix is
```
Y = [ I_m  1 ]
    [ 1ᵀ   1 ].
```
Subtract the sum of the first m rows from the last row, then subtract the sum of the first m columns from the last column. Both are unimodular operations; the result is diag(I_m,1−m). Thus cokernel torsion is Z/(m−1) and the rank over characteristic p drops exactly one when p divides m−1. Taking direct sums of such blocks can realize arbitrary finite abelian torsion in the blockwise support model. For m=3, this is already a 4×4 example modulo two.

## Exact obstruction to a unit-minor error transfer

Change only the corner 1 to m and call the result Z, of rank m over Q because its first m columns are independent and its Schur complement is zero. Then Y=Z+G with G=(1−m)e_* e_*ᵀ, no real error and no denominators. For any chosen prime p and q≥1, take m=p^q+1, so every entry of G is divisible by p^q, but rank_Q Z=rank_Q Y−1. Any rule deducing full rank from exact divisibility alone is false for these blocks. This is not a counterexample to [Arithmetic Tensor Geometry](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex): its shared-index product hypothesis supplies a different flattening structure. Likewise the example concerns a support matrix, not actual integer-complexity leaves or geometric wire length.

## Smallest torsion square in the two-resource model

Every 3×3 binary matrix with determinant of magnitude >1 must have exactly two ones in each row: rows of weight ≤1 give a minor of size ≤2, and a row of three ones permits subtraction of its first column from the other two, leaving a 2×2 minor whose rows each have constant weak sign. The three weight-two rows must be distinct. In planar dominance, excluding exactly one of three points requires that point to be strictly largest in some coordinate. At most two points can be such unique maxima, so the three weight-two rows cannot coexist. Thus every minor of size ≤3 is zero or a unit, independently of enumeration.

For any n right columns, sort by first resource, resolving ties arbitrarily. Independently sort by second resource and resolve its ties. Every original row is a prefix intersection in these two orders (equal-cost tied columns are selected together). Thus enumerating all permutations and all sets of n distinct nonzero prefix-intersection masks covers every possible nonzero determinant, including the ties; duplicate or zero rows have determinant zero. It is harmless that the enumeration also includes intermediate tie cuts, because these are themselves realizable after choosing distinct coordinate ranks. The exact replay finds no torsion determinant through n=3 and finds |det|=2 at n=4. Any matrix of rank≤3 has all maximal nonzero minors units by the same argument, so no nontrivial Smith torsion can arise at that rank. The 4×4 example is minimal in this sense.

    node replay.js | cmp - results.json

The replay exhausts 1,293 order/mask combinations at n≤4, checks the family through m=35, and checks five explicit high-divisibility controls. In the earlier [phase-keyed shortcut](https://github.com/nazobayrak/Integer-Complexity/tree/3922c19b98d0523a85778cc8f1a859c2943fc442/arithmetic-trees/phase-keyed-cut-rank-pilot), dense rank modulo 37 on a non-antichain fallback must be treated as rank **over F_37 only**: m=38 demonstrates why that fallback cannot be advertised as exact rational rank. The 28 antichain benchmarks are unaffected.

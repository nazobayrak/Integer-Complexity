# Separated collinear wire cost for modular relation tensors

This extends [S66's grouped two-site statement](https://github.com/nazobayrak/Integer-Complexity/blob/166ce3d262a114850ca75109a0576ffef1e06219/research-tracks/ic-s66/README.md) to a specified separated geometry. It uses the exact wire/restriction model discussed in [OpenAI's Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), but is a direct exact argument, not a consequence of its arithmetic approximation theorem. This does not bound the minimum number of literal ones.

## Arbitrary cut rank, over any field

For integer A and R=Z/qZ, let T(x,y) be 1 if y=Ax over R and 0 otherwise; the support G is the additive graph subgroup. A cut separates a set I of input indices and set J of output indices from their complements. Write H_L=G intersect (left coordinates times zero), and H_R=G intersect (zero times right coordinates). For one left assignment that has a nonempty right fiber, that fiber is a coset of H_R projected to the right. Different left assignments have identical fibers exactly when their difference is in H_L projected to the left; otherwise the fibers are disjoint. Thus the nonzero blocks are disjoint all-one rectangles, and rank is |G|/(|H_L||H_R|) over any coefficient field. In submatrix form:

    rank_cut(T) = |im A[J^c,I] mod q| * |im A[J,I^c] mod q|.

Indeed |H_L|=|R|^|I|/|im A[J^c,I]| and likewise for H_R. Empty submatrices have image size 1. The grouped cut recovers the S66 formula. Over prime powers each image size is computed from the corresponding *submatrix* Smith valuations, not merely the Smith factors of A.

## Exact wire cost on a line

Place N distinct ports in increasing order on one line, with consecutive gaps d_i>0 and prefix-cut ranks r_i. Consider exact restriction of a **single product of pair wires**, with arbitrary linear maps local to each port. Its minimum weighted wire cost is exactly

    sum_i d_i log2(r_i).

Every wire's geometric length is the sum of the gaps it crosses. A prefix-cut flattening of the wire product has rank equal to the product of crossing wire dimensions; local linear maps cannot increase it. Summing the resulting gap inequalities gives the lower bound. For attainment, use a chain connecting consecutive ports with wire dimensions r_i. For each prefix let U_i be the span of all its slices obtained by contracting against suffix covectors. Then dim U_i=r_i and U_i is contained in U_(i−1) tensor V_i, as seen by slicing again at the ith factor. Choose bases and write each basis of U_i in a basis of U_(i−1) tensor V_i. These transition tensors give local maps from the two adjacent wire labels to V_i; contracting the chain recovers T, taking U_N=span(T). This works over any field without singular value decomposition. Rank-one edges cost zero. Unrestricted sums of different wire products, norm/modular approximation, and non-collinear geometries are not covered by the equality.

## A separated order can hide torsion at every prime-power horizon

Use S66's grounded n=1 matrix W=[[1,1,1],[-2,-1,4],[2,-4,1]], with Smith form (1,1,35). Separate the six reduced input/output ports by unit distances. For q=5, the grouped order (x0,x1,x2,y0,y1,y2) gives prefix rank log base 5 vector (1,2,2,1,1), total cost 7 log2(5). The order (x0,y1,x2,y0,x1,y2) gives (1,2,3,2,1) and cost 9 log2(5). Those five cuts are maximal over F_5, and the same is true over F_7. Each submatrix in the cut formula therefore has a maximal minor that is a unit at the relevant prime; if either image rank failed to be maximal at p, the product would miss the maximal cut dimension. The ranks lift exactly to the maximal profile (k,2k,3k,2k,k) for all q=p^k with p=5 or 7. The same line order on the 3x3 identity relation has this profile, although its determinant torsion is trivial. The chosen separated line costs thus hide both torsion primes even across all horizons; observing every cut still recovers torsion via the grouped cut. This is a result about the specified reduced and placed tensor, not invariance under moving ports or changing the physical grounded circuit.

## Exact replay

The replay independently builds the adjacency rows from all x and verifies that unique nonzero supports are pairwise disjoint, then checks the image-product formula. It covers 465 nontrivial cut representatives (one per complementary pair), on W and the two S66 diagonal controls, for q in {2,4,5,7,25}. It also reports three collinear prefix spectra. Unit-minor lifting, not extrapolation, supplies the infinite prime-power statement.

    node replay.js | cmp - results.json

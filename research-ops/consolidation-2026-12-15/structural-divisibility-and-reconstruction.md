# Structural divisibility, reconstruction and forcing topology — canonical interfaces

Consolidation input: [73c77f37](https://github.com/nazobayrak/Integer-Complexity/commit/73c77f37e6e2f362e351fbe557c2e63b4b56fc47). Other concurrent consolidation commits have already pruned cograph packing and transversal proofs; this pass does not repeat those edits. The common model is a positive read-once +/* tree on independent named leaf occurrences, unless explicitly stated otherwise. These structural observations are not claims about ordinary integer complexity.

## 1. One symbolic object, several observation maps

The [canonical cograph theorem](../../dyadic-theory/graph-theory-incidence-and-matroid-framework.md#1-the-cotree-and-graph-packing-duality) identifies the monomial support with maximal cliques of the multiplicative-LCA cograph. The dual supports are maximal independent sets; every pair intersects exactly once. Flattened cotree reconstruction is the inverse from the known graph, not a new result each time an observation recovers that graph.

The following observations have different inputs and recover different data.

| Observation | Canonical result | Scope |
|---|---|---|
| Full one-prime divisibility oracle | [Zero-slice reconstruction](../../arithmetic-trees/general-prime-structural-reconstruction-multiplicity/README.md) | A multiplicative LCA can be isolated as xy, with 2p-1 zeros in a two-variable slice; additive LCA slices are affine. |
| Controlled weighted persistence | [Pair reconstruction](../../arithmetic-trees/general-prime-weighted-reconstruction-repeated-variable-torsion/README.md) | Give selected pair weight 1 and others 3; grade-one reduced Betti rank detects the edge. |
| Unconditioned level-one densities | [Universal collisions](../../arithmetic-trees/general-prime-density-collisions-tropical-polytopes/README.md) | Not faithful, even at every prime. These collisions do not refute controlled-oracle reconstruction or full zeta rigidity. |
| Full Newton polytope | [Exact support polytope](../../arithmetic-trees/general-prime-density-collisions-tropical-polytopes/README.md) | Its vertices are support indicators and identify the graph via co-occurrence. Integer decomposition concerns the support cone, not arbitrary cost semigroups. |

For clarity the first two reconstruction theorems are independent inverse-observation mechanisms; retain both, cite cotree reconstruction only once. The zero-slice proof does not supply a polynomial query bound; the weighted theorem requires exact controlled Betti measurements.

## 2. Common finite-difference principle and three levels of compression

Fix independent progression leaves x_i+d_i z_i with positive x_i,d_i and z_i nonnegative. Write the multilinear expansion F(z)=sum_S c_S z_S. Each nonzero coefficient c_S is the product of d_i over i in S times the product of values of inactive multiplicative siblings on the active ancestor subtree. It vanishes if an active addition branches into both children. This is the [structural perturbation theorem](../../arithmetic-trees/general-prime-structural-perturbation/README.md), whose constant-step formula extends directly by replacing p^(h|S|) with prod_(i in S) d_i in its leaf induction.

For s>=0 define A(j)=min_(|S|=j) v_p(c_S). Then the minimum root valuation when at most s leaves change is min_(0<=j<=s) A(j). Indeed every such evaluation is a sum of coefficients of degree <=s multiplied by integers. Conversely choose a minimum coefficient c_S of degree <=s and express it by Boolean finite differences as a signed sum of the evaluations supported on subsets of S. At least one realizes that minimum; all Boolean increments are legal. The exact same argument proves the gcd identity over integers. This is the common mechanism; heterogeneous progressions do not need a second interpolation theorem.

Three state resolutions:
1. **Full degree profile:** At a leaf A(0)=v_p(x_i), A(1)=v_p(d_i). At addition keep the actual value for the constant coefficient and take child minima for positive degrees; at multiplication min-plus convolve profiles. This preserves support-limited queries.
2. **Two-state gcd fold:** [Fixed divisor fold](../../arithmetic-trees/general-prime-fixed-divisor-fold/README.md) retains c=c_empty and g=gcd of all nonconstant coefficients, with v_p(g)=min_(j>=1) A(j). Its two child rules are the degree profile collapsed over all positive degrees, in the integer gcd semiring. The exact fixed divisor is gcd(c,g); the constructive increment witness does not need corner enumeration. This compression forgets the minimum number of changed leaves and cannot answer general support-limited queries.
3. **Local multiplicity:** [Residue-ball multiplicity](../../arithmetic-trees/general-prime-structural-reconstruction-multiplicity/README.md) is an additional tree-specific theorem: for d_i=p and fixed residue point a, the formal order m of the translated polynomial modulo p equals the attainable valuation floor. The lower bound uses the read-once recursion at sums and products; attainment follows from the degree-m coefficient and the common finite-difference principle. In fact a minimizing Boolean lift changes at most m leaves. This is not a generic theorem for arbitrary polynomials, repeated variables, or arbitrary higher precision residue balls.

When there is no support cap, independent local prime minimizers can be combined by CRT if all lifts are available; with a common cap on changed leaves, independent minimizers need not use the same support. Neither fixed-divisor gcd nor formal local multiplicity determines the full distribution of valuations.

## 3. Forcing and topology, distinct from numerical fixed-divisor profiles

With freely variable independent positive leaves subject only to lower valuation bounds w, the minimum root valuation is min_C sum_(i in C) w_i, exactly the dual-support packing number for integral w. See [forcing packing](../../arithmetic-trees/general-prime-forcing-packing-topology/README.md). This is a different input model than a fixed numerical residue ball; equality of prescribed valuations instead of lower bounds can change the floor (notably at 2). The [tropical clique polytope](../../arithmetic-trees/general-prime-density-collisions-tropical-polytopes/README.md) also identifies the minimum face by pruning nonminimal additive branches, and its unit probability controls attainment under Haar scales.

For selected-leaf weights the nonforcing sublevels of that floor have a [length-one integral barcode](../../arithmetic-trees/general-prime-forcing-integral-persistence/README.md) in the unit case, and an [exact weighted interval calculus](../../arithmetic-trees/general-prime-forcing-wedges-weighted-morse/README.md) for arbitrary nonnegative weights. The latter also proves unweighted wedges and a discrete Morse realization, not a general weighted wedge classification. The [repeated-variable realization](../../arithmetic-trees/general-prime-weighted-reconstruction-repeated-variable-torsion/README.md) realizes arbitrary proper simplicial complexes, including torsion: independent occurrences and tied named variables are not interchangeable. The ordinary cograph independence complex and the nonforcing complex must also remain distinct.

## 4. Pruning and evidence

The one-prime reconstruction note now refers to the canonical cotree proof and the sparse perturbation attainment proof, removing the repeated derivations while preserving its zero-slice test, mixed-rotation theorem, local multiplicity lower bound, lifting corollaries and original replay. The common progressions/profile statement above is a symbolic synthesis of the stated coefficient and finite-difference arguments, not a new benchmark. The earlier full wording remains at the pinned input commit. No files or certificate inputs are removed; no historical replays are claimed to have been rerun. The other consolidation passes have already centralized the complement-dual packing and exact-one transversal proofs.

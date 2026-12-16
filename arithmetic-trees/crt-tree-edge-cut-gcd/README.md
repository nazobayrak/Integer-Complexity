# Deleting a CRT tree edge without picking a replacement to compute its Smith torsion

This extends the [integral CRT cycle-gcd theorem](https://github.com/nazobayrak/Integer-Complexity/blob/193af4469299431289796fbb05c06c935d/arithmetic-trees/budgeted-crt-smith-cycle-gcd/README.md) and the fixed-forest deletion case in ordinary chat S68. The cyclic interval graph is an integer-weighted multigraph, so parallel edges and loops retain their column IDs. The result also applies to arbitrary integral edge weights in the graph formulation. It supplies the new Smith invariant for a deletion, not a dynamic data structure for maintaining an evolving forest.

## Cut summary

Let F be the old spanning forest and let φ(v)−φ(u)=w(e) on each tree edge e:u→v. Put d_e=w(e)+φ(u)−φ(v) on every nonforest edge. Delete tree edge f, and choose one side S of its cut *within the old component*. Take s_e=1 if e enters S, −1 if e leaves, and 0 otherwise. Other components and loops are noncrossing. Put h=gcd{d_e:s_e=0}, with the empty gcd zero. On the crossing list use signed values a_e=s_e d_e. For any one crossing value r, put k=gcd{a_e−r:s_e≠0}. If the crossing list is empty put k=0.

The new winding gcd is **gcd(h,k)**. In particular, **no replacement tree or replacement ID is needed** to compute it. An empty crossing list additionally increases the number of components by one; otherwise that count stays fixed. Apply the original Smith theorem: with p vertices and new component count c, there are p−c unit pivots and, if the new gcd is positive, one additional pivot equal to it. Across a CRT matrix keep this calculation blockwise.

Proof: specialize the [scalar one-cut equivalence](../vector-cycle-lattice-quotient/README.md#the-exact-invariant) to H=F−f. Noncrossing discrepancies become loop charges, crossing differences generate the parallel-edge lattice, and the reference graph has no cycles. The streaming summary needs one reference, two gcds and a crossing-present bit.

For (P,Q,N)=(3,4,7), deleting tree column 1 leaves normalized crossing values −2 and −1 and h=0. Their ordinary difference gives gcd 1; a reference-only rule would give 2. For (2,3,2), deleting tree column 0 leaves just one crossing edge: the graph remains connected, but g changes from 1 to 0. Thus the old component count and old winding gcd do not suffice.

## Replay and fidelity

    node replay.js | cmp - results.json

Enumerates complete CRT prefixes 1≤P,Q≤11, 0≤N≤lcm(P,Q), checks the exact cyclic interval order, and confirms the formula against a fresh forest for every nonbridge cut and against every individual feasible replacement. Across 3,469 matrices and 4,576 blocks: 15,109 forest cuts, 7,735 bridges, and 11,745 replacement controls, including 9,037 negative-orientation choices. The two independent controls use recomputed tree potentials rather than the cut update. The counts compare algorithmic coverage, not timings or an online amortized complexity guarantee. No geometric wire-price, scalar integer-complexity, or dyadic bound follows here.

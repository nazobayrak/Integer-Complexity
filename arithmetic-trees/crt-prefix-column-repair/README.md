# Exact CRT prefix column repair from a fixed cut summary

Combines the [integer CRT Smith invariant](https://github.com/nazobayrak/Integer-Complexity/blob/193af4469299431289796fbb05c06c935d/arithmetic-trees/budgeted-crt-smith-cycle-gcd/README.md) with the [tree-edge deletion summary](https://github.com/nazobayrak/Integer-Complexity/blob/6de86def88bc6398caa42dc97b6bbdee0ae3078e/arithmetic-trees/crt-tree-edge-cut-gcd/README.md). When a CRT prefix grows by one exponent, only one cyclic interval column changes; delete its old edge and insert its new edge, which may move an endpoint or create a loop. No assumption that the old forest remains valid.

## One preparation, any replacement

Let r be the forest rank (number of tree edges), not the tensor rank, and g the winding gcd after deletion. As in the deletion packet, old forest potentials φ satisfy φ(v)−φ(u)=w(e) on each tree edge. Put D(e)=w(e)+φ(u)−φ(v). If the removed edge was in the forest, let A and B denote the two pieces of its old tree, let s(e)=+1 on A→B, −1 on B→A and 0 otherwise, and keep the fixed-cut summary: h is the gcd of all unchanged noncrossing discrepancies, k is the gcd of differences of signed crossing discrepancies, and ref is any old signed crossing discrepancy, if present. Then g=gcd(h,k); r drops by one on deletion exactly when there is no old crossing edge. For a nonforest deletion (including deletion of an absent column), all old forest edges remain, there are no cut sides A,B, and g is the gcd of remaining nonforest discrepancies.

Let e' be the newly inserted edge. Use component IDs in the old forest *after removing the old edge if it was a tree edge*. There are three cases:

1. Both endpoints in the same old-forest component after removal: new state (r,gcd(g,D(e'))). Any subsequent repair connects different components and shifts potentials by constants on whole components, which leaves D(e') unchanged.
2. The endpoints lie in A,B on opposite sides and an old crossing edge exists: new state (r,gcd(g,ref−s(e')D(e'))). Choose an unchanged crossing edge that attains ref to repair the forest. The shift on B is precisely ref, so the new fundamental cycle discrepancy is D(e')−s(e')ref up to an overall sign. The earlier difference gcd makes this result independent of which crossing reference repaired the forest.
3. Otherwise the endpoints are in different components of the graph after deletion. The insertion is a bridge: new state (r+1,g). This includes a former bridge replaced by another bridge, plus insertion connecting an unrelated component.

Apply the existing CRT Smith theorem to the resulting (r,g). Thus once the fixed deletion summary and component labels are prepared, each proposed replacement requires at most one gcd with a new cycle discrepancy, no new forest. This is a fixed-cut query result, not an amortized online dynamic-forest bound; preparing the next cut may still require new state.

Concrete prefix change: (P,Q,N)=(3,4,8→9), column zero. In the canonical forest the old interval edge is 0→2 with weight zero. Deleting it leaves incidence rank 2 and g=2. Inserting the length-three interval (a loop on 0) keeps incidence rank 2 but changes g to 1. The loop is case 1. For a real crossing return (case 2), take (P,Q,N)=(5,6,18→19), column zero: incidence rank stays 4 but g falls from 3 after deletion to 1 after insertion, with h=0, k=3 and ref=−3.

## Replay and scope

    node replay.js | cmp - results.json

The replay checks all 2,127 consecutive prefixes for 1≤P,Q≤10, at most lcm(P,Q). It compares incidence rank and winding gcd against a freshly constructed forest, including 1,316 tree-column replacements. Across those tree cases, also checks 10,308 counterfactual possible cyclic interval lengths. The check stores a summary once per fixed cut: summary construction scans 2,255 old nonforest records, versus 63,804 fresh input edge records across all counterfactual rebuilds. These are operation counts at different stages, not wall-clock or end-to-end savings; old potentials, cut labels and original forests are not included. There is no scalar integer-complexity or dyadic inference.

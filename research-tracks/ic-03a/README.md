# IC 03A — Complete link spectrum of the first residual layer

Inputs on main: arithmetic-trees/link-excess-and-prime-supported-core-xxx.md (blob e3a4739dd2f3fe84bfcf67ddf2349ba11642a795), arithmetic-trees/IC-CORE-004/README.md (blob f93f8412e3e531ae6dd32461133e9fdcc7af111a).

## Proved

Use the IC-CORE-004 hypotheses: no unit products, nonempty witness of size s with J>0 triangle factors in its link, 3-free value, residual leaf count R=2s+1. Its forest classification gives the actual displayed formula, not merely its value: h=s-j exterior binary factors and one factor 1+(2^j 3^J), 1<=j<=s. Here powers denote products of canonical blocks. Associativity of sums/products does not affect the cograph. Write D_m for the discrete complex on m vertices (independence complex of K_m), * for join, and disjoint union on disjoint vertex sets. The independence complex is
K = D_2^{*h} * (D_1 disjoint union A), A=D_2^{*j}*D_3^{*J}.
Use {empty face} as the join identity, with reduced integral homology Z in degree -1. No purity assumption.

Every face F splits into an exterior selection of a vertices and a core selection. Put r=h-a. There are exactly three cases:
1. Core selection empty: link = D_2^{*r}*(D_1 disjoint union A). Its reduced homology is Z in degree r and Z^{2^J} in degree r+j+J-1, zero otherwise. These degrees are distinct since j,J>=1. Its facets have sizes r+1 and r+j+J; hence it is nonpure.
2. Core selection is the isolated vertex: link = D_2^{*r}. Its reduced homology is Z in degree r-1 only.
3. Core selection is nonempty in A, using b binary blocks and d ternary blocks: link = D_2^{*(r+j-b)}*D_3^{*(J-d)}. Its reduced homology is Z^{2^(J-d)} in degree r+j-b+J-d-1 only.

Proof: links commute with joins, and a nonempty face of a disjoint union lies in exactly one component, so its link is computed there. In a discrete block choosing a vertex leaves the join identity. The reduced homology of D_m is free of rank m-1 in degree zero. The augmented join chain complex is the suspended tensor product, so the integral Kunneth formula gives the displayed degrees and ranks, including the empty-face convention. A is connected since j+J>=2; adjoining an isolated point adds exactly one reduced H_0. Joining r copies of D_2 suspends r times. This proves all cases.

## New geometric restriction

Every link with a positive power of three facets (including 3^0) must select every exterior binary block. In case 1 the facet count is 2^r(1+2^j3^J), never a power of three: the parenthesized integer is >1 and congruent to 1 mod 3. In case 2 the count is 2^r, so r=0 and the link has one facet. In case 3 the count is 2^(r+j-b)3^(J-d), so r=0 and b=j.

Thus the minimum ternary witness size tau is h+1, and EVERY minimum witness is the isolated-vertex choice with all exterior blocks selected, except when j=1, when selecting the sole inner binary block also gives a minimum witness. In contrast, every witness with a positive-dimensional or nontrivial ternary remainder (here meaning at least one D_3 factor, even when its dimension is zero) has size >=h+j=s. Equality requires d=0. In particular the gap between the shortest ternary witness and the shortest witness retaining any triangles is exactly j-1. The shortest witnesses retaining triangles number exactly 2^s, and each has link D_3^{*J}. This follows by independent binary vertex choices. The restriction is intrinsic to the displayed complex, not a numerical claim about all formulas for n.

Further, every nonpure link has exactly two nonzero reduced Betti degrees, separated by j+J-1, with lower rank one and upper rank 2^J. All other links are pure. Consequently a nonpure link with adjacent nonzero Betti degrees forces j=J=1, and a nonpure link with upper rank 2 forces J=1. This excludes all other first-layer skeletons from any search requiring those geometric signatures. The empty face is allowed in this statement.

## Limited check

replay.py enumerates faces and links of small instances and checks facet-size distributions and ternary witness counts. It does not compute homology independently; the homology calculation above is a proof. No exponent certificate or optimality claim is made.

## Open step / best next question

For the comparable two-internal-vertex family at R=2s+2, can the degree/rank spectrum of all nonpure links distinguish the two nested ternary slots (including zero slots), and thereby give a necessary restriction on the shortest triangle-retaining witness beyond the existing arithmetic forest classification?

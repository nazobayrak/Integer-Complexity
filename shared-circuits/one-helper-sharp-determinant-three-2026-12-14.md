# Sharp determinant bound three for one reused one-gate helper

Arithmetic Circuits and Graphs | 2026-12-14 UTC. This is a shift/add/subtract circuit result, not an integer-complexity leaf bound. We use the fixed dyadic topology and path-difference model in [AC-MERSENNE-005](AC-MERSENNE-005/README.md). For classical circuit context see Voronenko and Püschel, [Multiplierless Multiple Constant Multiplication](https://spiral.ece.cmu.edu/pub-spiral/abstract.jsp?id=28), especially their adder-graph model; the following determinant argument concerns the project's separate modular lifting matrix.

**Theorem.** For one output with exactly one intermediate one-gate helper used twice and no other intermediate reuse, every square subdeterminant of the folded signed path-difference matrix has absolute value at most 3. In particular the bound applies to the smaller set of genuine cancellation-cluster rows. It is sharp, by the [existing actual determinant-three witness](../research-tracks/ic-04c/one-helper-network-matrix-audit.md).

## Proof: two equality rows, three potential components

Fix a square minor M of order d. If at most one of the two duplicated wire columns is selected, the [unfolded network-matrix bound](../research-tracks/ic-s01/README.md) gives absolute determinant at most 2. Assume both duplicated wire columns are selected and det M is nonzero. Keep both occurrences of each of the two helper input wires as separate variables, and keep the selected ordinary wires. Set the other homogeneous shift variables to zero; equivalently contract their edges in the unfolded tree. There are d+2 selected edges and d+3 vertices after contraction. The four kept helper edges have tails P1 and P2, the two copies of the helper gate. Denote their heads by U1,V1 and U2,V2 respectively. The two tail vertices might become equal after further contractions.

In addition to the d selected path-difference rows, append the two rows requiring equality between the two occurrences of the U shift and equality between the occurrences of the V shift. In each pair replace the second old coordinate by “shared coordinate plus difference” and the first by the shared coordinate. This is a unimodular change, and the two new equality rows give a signed identity block on the difference coordinates. The remaining d-by-d block on shared and ordinary coordinates is exactly M. Hence the expanded square matrix and M have determinants of the same absolute value.

Change from edge differences to vertex potentials with one reference vertex at zero. This is a unimodular change on a rooted tree. Each of the d path-difference rows is a signed difference of endpoint potentials; an affine fixed target contributes zero variable vector, so use the reference dummy root as its endpoint. These d rows are independent because the expanded square matrix is nonsingular. Their endpoint graph must therefore be a forest (a cycle of differences would be dependent), with exactly three components on d+3 vertices. Within each component use its forest-edge differences and one representative potential as coordinates; this is again unimodular. Eliminate the d difference rows. The remaining determinant is that of two equality rows on the three component potentials modulo constants, hence two free potential coordinates. We may choose the component of P1 as the reference by integral re-referencing.

The remaining two linear forms are respectively
`p(U1)−p(U2)+p(P2)−p(P1)` and `p(V1)−p(V2)+p(P2)−p(P1)`.
If the tails lie in the same component, each row is simply a difference of two of the three component potentials, and the determinant is at most 1 in absolute value. If the tails lie in different components, set the potentials at the P1 and P2 components to 0 and y, and the third to x. Each row equals y plus a difference of two elements of {0,y,x}. The complete list of coefficient rows in the order (y,x) is
`(0,0), (1,0), (2,0), (0,1), (1,1), (1,−1), (2,−1)`.
The largest absolute two-by-two determinant of rows from this list is 3, attained by (1,1) and (2,−1). This can be checked directly or with the short replay below. Therefore |det M|≤3. The cited realization in IC-04C establishes sharpness for actual cluster rows, not just for this final abstract row list.

~~~js
const assert=require('node:assert/strict');
const rows=[[0,0],[1,0],[2,0],[0,1],[1,1],[1,-1],[2,-1]];
assert.equal(Math.max(...rows.flatMap(([a,b])=>rows.map(([c,d])=>Math.abs(a*d-b*c)))),3);
assert.equal(Math.abs(1*(-1)-1*2),3);
~~~

## Scope and consequence

The modular lifting argument can use D=3 instead of 4 for this topology class. Its required multiple is lcm(1,2,3)=6 instead of lcm(1,2,3,4)=12, and its numerical inequality using D also improves. This changes neither a target's minimum adder count nor any unbounded-runtime claim, and says nothing about a reused helper of two or more gates. I recomputed the determinant-three witness from its explicit rows and checked the seven-row list; neither check substitutes for the contraction argument. Related Drive notes for earlier circuit claims are already Git pointers. No Drive changes. Next: eliminate the ordinary difference forest for a two-gate helper and bound the remaining four equality rows by exploiting shared parent terms.

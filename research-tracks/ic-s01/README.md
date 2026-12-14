# IC S01 — Reuse-sensitive determinant bound

Source: shared-circuits/AC-MERSENNE-005/README.md, blob caaed111468ee8e271db4ef48dde71c2526819e2.

## Theorem
Unfold every output into a separate expression tree, including its output shift edge. Let m_j be the number of copies of original wire j in this forest (discard unused wires). For every square minor A[I,J] of the cancellation-cluster path-difference matrix, |det A[I,J]| <= product_{j in J} m_j.

Proof: give each unfolded edge an independent variable. Each constraint is a difference of two root-to-leaf path incidence vectors in one output tree, a signed single path (target term has zero variable vector), or zero. Attach a dummy root above the output edge. With consistent edge orientations these are signed tree paths, so the transpose of the unfolded matrix is a network matrix (join forest roots by unused edges if desired), hence totally unimodular. Identifying original variables sums columns over their disjoint occurrence sets. Determinant multilinearity expands each minor into product m_j minors of the unfolded matrix, each 0 or ±1. Triangle inequality proves the bound.

For one output, exactly one intermediate helper used twice, all other intermediate signals used once, and a t-gate formula computing the helper, only its 2t input wires are duplicated, so D=4^t suffices. For no reuse D=1. For h duplicated wires each at most R times, D=R^h. These are class-specific bounds, not bounds for unrestricted circuits.

## Modular consequence
Replace D=d! by the class-uniform bound above throughout the determinant lifting proof. Choose r a multiple of lcm(1,...,D) strictly exceeding max(L(g+1),(d+1)DB), with other notation unchanged. This decides existence within the restricted class in the dyadic topology formulation; integer normalization can bypass zero gates, so exact syntactic reuse requirements should be interpreted as permitted topology classes closed under simplification, or as fixed dyadic topology feasibility. For one one-gate helper D=4, lcm=12; no reuse D=1. This does not establish practical runtime.

## Independent finite check
For H=1+1, output H+H, path rows are (1,0,1,0,1), (0,1,1,0,1), (1,0,0,1,1), (0,1,0,1,1), and zero for target terms. Form all pair differences (one orientation, deduplicate). Exact SymPy determinants over all row and column subsets give counts by order 1..5: 40,280,560,350,56; maxima 1,2,2,0,0. This is a check of the full candidate row universe, not a claim that every subset is a realizable cluster. In particular the natural total-unimodularity extension fails for this row universe. Reproduce with itertools.combinations and sympy.Matrix.det. No general computational benchmark was run.

Next: exploit the common helper's repeated path blocks to test whether D=2 suffices for a single one-gate helper, and distinguish arbitrary path-difference minors from realizable cluster matrices.

# The exact witness cut is a budget-simplex diagonal

This supplies a direct shared-index model for the [S67 exact synchronized witness boundary](https://github.com/nazobayrak/Integer-Complexity/blob/5088651cd57c3860b99a03ed1dc299cee57632ed/research-tracks/ic-s67/exact-witness-boundary.md), distinct from magnitude-only [shared-slot saturation](https://github.com/nazobayrak/Integer-Complexity/tree/1a45f28d273e0f47a3f747b57c1b5d5a86b9df48/arithmetic-trees/shared-slot-budget-saturation). It uses the definition of a shared-index tensor in [Arithmetic tensor geometry](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), not its asymptotic two-error theorem.

Suppose k shared exponent slots all cross a cut and, in one fixed residue cell, e_i=a_i+p t_i with common period p and t_i≥0. There are no local caps in this example. Each exponent is charged once globally, giving sum(t_i)≤K after subtracting representatives and dividing by p. The number of coherent tuples is N=choose(K+k,k). The exact two-sided boundary relation is equality on these N tuples, not equality on residues. It is the identity matrix after indexing its rows and columns by coherent tuples. With more than two sites requiring all the same slots it is the diagonal shared-index tensor D_I(N), so its geometric price in the preprint's definition is Δ(I) log₂ N. It is a local coordinate restriction of D_I((K+1)^k) when viewed as independent slots before imposing the budget. The decrease comes from removing impossible tuples, not conflating distinct feasible states.

## Realizability and the interface limit

There is a positive arithmetic context in which the boundary states are distinguishable by exact target queries. Choose A=b^(max e_i+1) using the maximum over this finite domain, let U(e)=sum_i A^i b^e_i (i=0,...,k−1), and use the rooted output U(e_left)+A^k U(e_right). The base-A blocks uniquely recover both labels since each U is less than A^k. For every off-diagonal pair the numeric target is distinct from every diagonal target, even though every slot can have identical residue on all allowed exponents. This uses arbitrary nonnegative coefficients as in the residue-template model and does not price them by literal ones.

Any fixed factorization of this target-independent equality relation through a d-dimensional linear boundary has d≥N by rank, over any field. For a Boolean nondeterministic boundary, any accepted monochromatic rectangle of equality has only one diagonal pair; again at least N states. Storing one state per feasible tuple attains the bound. This does **not** rule out a symbolic equality checker, exact target-specific branching, or direct digit parsing with fewer working states. It does not lower-bound arithmetic circuit gates or literal-one cost.

## Cut rank with real and modular errors

In the same bipartite basis, write I_N=Z+G+L with entries on a common denominator D coprime to a prime ℓ, and G≡0 mod ℓ after clearing D. Reducing the identity after clearing denominators gives an invertible scalar matrix; the rank loss of DZ modulo ℓ is at most the number of nonzero entries of DL modulo ℓ. Each costs at least 1/D in absolute error, so
```
rank_Q Z ≥ rank_Fℓ(DZ mod ℓ) ≥ N − D² ||L||_F².
```
The first inequality is the integer minor test. For D=1 this is sharp by erasing diagonal coordinates. When D is unbounded, no bound in terms of ||L||_F/sqrt(N) alone survives even if denominators are ℓ-integral: take D=ℓj+1, Z=0, G=(D−1)I/D, and L=I/D. This attains rank zero with relative error 1/D. This is a two-site cut statement and not a claim about the general Euclidean planar spectral theorem.

    node replay.js | cmp - results.json

Checked 84 residue/budget cells, including a nontrivial preperiod; recovered all 240,066 ordered pair encodings, of which 237,714 were off-diagonal despite matching every slot residue. Independently checked 528 modular rank instances and 288 equality cases for deleting diagonal entries, plus nine denominator counterexamples. No changes to either dyadic or mixed-power frontier.

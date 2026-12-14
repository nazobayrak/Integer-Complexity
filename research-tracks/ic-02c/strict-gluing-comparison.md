# Strict gluing comparison and obstruction

Sources read on main: cost-filtered-spectral-repair.md (blob d1cfb5439ce2e38cf3104d0d8748b4e5c48a14fc), spectral/27-local-gluing-controls-higher-pages.md (blob 5bac5aa96ec246d523c4bdcc95c798088e3e7e05).

## Theorem (proved)
Let f:A→B be a degreewise surjective cochain map of bounded complexes of finite 2-primary groups, with decreasing filtrations F^p=2^p. Let K=ker f carry the induced filtration K∩2^p A. If H^*(gr^p K)=0 for every p, then f induces isomorphisms on E_r for every r≥1 and on filtered cohomology. If 2^c B=0 termwise, all differentials on either sequence of length r≥c vanish (E_0 convention, c≥1).

Proof: f(2^p A)=2^p B, so the sequence with induced kernel filtration is exact on each associated graded. The long exact cohomology sequence gives E_1 isomorphism. Induct by taking homology of page differentials. Finite filtrations give convergence to associated graded cohomology; finite induction on filtration gives the filtered cohomology isomorphism. B has columns 0,...,c−1 only, so no differential of length ≥c can connect nonzero columns. Transfer by the page isomorphisms.

A sufficient check is a filtration-preserving contracting homotopy on K. Do not replace its induced filtration by intrinsic powers of 2 without proving K∩2^p A=2^p K.

## Checked failure of page surjectivity
A is Z/4→Z/4 in degrees 0,1 with differential multiplication by 2. B is Z/2→0 in the same degrees. f is reduction mod 2 in degree 0 and zero in degree 1. This is a strict degreewise surjective cochain map for the powers-of-two filtrations. On E_0 the differential is zero and the map is onto. E_1=E_0; d_1 sends the class of 1 in (filtration 0,total degree 0) to the class of 2 in (filtration 1,total degree 1), an isomorphism of one-dimensional F_2 spaces. Hence E_2^{0,0}(A)=0 but E_2^{0,0}(B)=F_2. The map on H^0 is zero because ker(2:Z/4→Z/4)={0,2}. This is an exact hand calculation, not a computational survey or an arithmetic-tree realization.

The kernel in degree 0 is 2Z/4, whose intrinsic F^1 is zero but induced F^1 is the whole kernel. Thus the distinction is essential even here.

## Application boundary
Chapter 27 already proves its geometric gluing page bound directly by termwise annihilation; the example does not refute it. The cost-pivot transform concerns F_2 residue spaces and does not supply a filtered cochain map to integral gluing complexes. To transport the bound, construct such a comparison and prove the graded kernel acyclic (or directly prove E_1 comparison). No arithmetic-tree realization or novelty claim is made.

Next step: construct the comparison on a two-level matched branch and compute the induced graded kernel before attempting any higher-page bound.

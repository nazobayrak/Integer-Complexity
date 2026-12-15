# All-page cancellation lifts and compatible split torsion — 2026-12-15

Sources: dyadic-theory/spectral Chapters 82, 85, 86 (blob 7487c2dd84c13b2631a7d63044b9fdf831ee836e), 90 (26af67b5c06a5fd63f9ae64d73822626d11b7a34), 91 (e61938876e41b3d97c9bfe05ee4ef87fd95849d6). Work over O=Z_2. Retain their definitions and hypotheses. No global complexity or literature-priority claim.

## 1. All-page normalized intersection

Let W be finite free, M a full-rank sublattice, pi:W -> P=pi(W) surjective onto the actual free projection lattice, D=P/pi(M). In a Smith basis of M in W, M is spanned by 2^a_j w_j; in a basis of P let B be the c-by-n matrix of pi. Put A=B diag(2^a_j). For h>=1, O_h=O/2^h, Q_h=direct sum_j 2^max(0,h-a_j) O_h in O_h^n. Then Hom(D/2^h D,O_h) is isomorphic to row_{O_h}(B) intersect Q_h.

Proof: a homomorphism P -> O_h is a row u in O_h^c; it kills pi(M) iff uB diag(2^a_j)=0 modulo 2^h. The injection u -> uB follows from an integral right inverse of B. Thus the intersection length L_h equals sum_j min(h,d_j), where d_j are the elementary exponents of D (including zeros). L_0=0 and L_h-L_(h-1)=#{j:d_j>=h}; subtract consecutive tails to obtain all cyclic multiplicities. Stabilization at h=max a_j follows from 2^h W subset M. The case h=1 recovers Chapter 86 even for nonelementary M, but is only the first tail.

Define K_h={u in O^c: u B_j divisible by 2^max(0,h-a_j) for all j}. Its mod-2 image V_h=(K_h+2O^c)/2O^c is a decreasing flag, dim V_h=#{j:d_j>=h}. Indeed Smith-diagonalize A; K_h in transformed coordinates is direct sum_j 2^max(0,h-d_j) O. Thus the full spectrum is a flag of liftable binary covectors, not raw evaluation ranks. Compute via modular linear equations or local Smith on A. In the simultaneous child bases of Chapter 90 use a_j=max(0,min(e_a,e_b)-i); the same normalized B works for all i. No polynomial-time claim.

Abstract obstruction: B=[1,2] or [1,4], weights (2,0). Same normalized binary matrix and first intersection dimension one; D=O/2 or O/4 respectively. Not asserted tree-realizable.

## 2. Diagonal splitting

For independent identical children F=P(x)+zP(y), let L_i=(J_P:2^i), A_i=S_P/(S_P intersect L_i), D_i=pi(W)/pi(M_i) as in Chapter 82. Chapter 85 gives d_i:D_i -> A_i by restricting x=y,z=-1. The map j_i([s])=[pi(s tensor 1)] is well-defined because s in S_P intersect L_i implies s tensor 1 in M_i. Then d_i j_i=id. Hence D_i=A_i direct sum ker d_i, without simultaneous-basis hypothesis. Representatives are independent of i, so splitting commutes with quotient maps i -> i+1.

## 3. Phase-separated quotient also splits

Under exactly the simultaneous-basis and flat-four marking hypotheses of Chapter 90, put B_i=direct sum over marked saturated directions s of O/2^max(0,e_s-i), omitting trivial summands. Choose the marked factor for each s once. Chapter 90 constructs Psi_i:ker d_i -> B_i from weighted evaluation functionals, and h_s=[pi((1+z)(s tensor 1))] in ker d_i with Psi_i(h_s) giving identity modulo two on active directions.

New step: h_s is killed by 2^max(0,e_s-i), since that multiple of s lies in S_P intersect L_i, so both phased tensors lie in M_i. Thus h_s defines O-linear H_i:B_i -> ker d_i. The endomorphism Psi_i H_i induces identity modulo two; Nakayama and finite length imply it is an automorphism. H_i(Psi_i H_i)^(-1) is a section. Consequently

D_i = A_i direct sum B_i direct sum E_i,

with E_i=ker d_i intersect ker Psi_i (Psi_i on ker d_i). The diagonal representatives, h_s and unreduced Chapter 90 functionals are independent of i, so endomorphisms and their inverses commute with quotient maps. The entire splitting is compatible and E_i surjects onto E_(i+1). For N_h(D)=#{cyclic factors of exponent >=h}, N_h(D_i)>=N_h(A_i)+N_h(B_i). If every positive saturated direction is marked, this doubles each tail, not merely total length. Equality requires E_i=0.

## 4. Repeated flat-four family

P=A_k=(4_flat)^k, F_k=A_k+A_k. Chapter 91 gives saturation polynomial (4+t)^k and every positive saturated direction marked. Hence a direct summand of D_i is

direct sum_{j=i+1}^k (O/2^(j-i))^(2 binom(k,j)4^(k-j)).

For k=3,i=1: (O/2)^24 direct sum (O/4)^2, length 28. For k=4,i=1: (O/2)^192 direct sum (O/4)^32 direct sum (O/8)^2, length 262. For k=2,i=1 the Chapter 87 exact length 2 gives E_i=0. Equality for k>=3 remains open; these are nonoptimal displayed families.

## 5. Executed replay

Exact Fraction Smith elimination versus exhaustive modular row enumeration on 300 random normalized full-row-rank projection matrices (1-3 rows, 2-6 columns, weights 0..3): all 900 threshold checks passed, both intersection cardinality and liftable binary flag size. Independently evaluated the five saturated flat-four basis vectors of Chapter 91 against the phase-separated functional on h_s: local values [3,-6,-2,-2,6] have the required selector modulo two. Tensor selector and cyclic tail counts checked for k=2..5 at every 1<=i<k. The section proof uses Chapter 90's existing divisibility theorem; no new full projection Smith computation for k>=3. Random abstract matrices are not claimed tree-realizable.

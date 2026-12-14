# Graded Betti rigidity (IC 03B)

Inputs on main: Chapter XXIX blob dbe34ba802e54b83182d9b726f0e9e0aa56cfd4e; dyadic-betti-degree blob 6a3d8d1d3df5411b75c434a355b2c3903b97f830.

For a nonempty formula let B(t)=sum_q dim reduced H_q(Ind(G);F) t^(q+1). Disjoint union of complexes at addition and join Kunneth at multiplication give B(1-leaf)=0, B(A+B)=B(A)+B(B)+t, B(AB)=B(A)B(B). All coefficients nonnegative.

Theorem. Suppose no multiplication has a value-one operand, and T has value >1. Then B is a nonzero monomial iff T is an outer product of addition-only blocks of sizes k_i>=2 (including one block). In that case B=prod(k_i-1)t^r, L=sum k_i, N=prod k_i. Proof: every nonleaf has nonzero B by induction; every product has minimum degree >=2. At an addition root monomiality forces degree one, hence every nonleaf child has degree one and no product can occur below that addition (induct down additive children). At a product root monomiality forces both factors monomial by nonnegative coefficients, and induction completes classification. Converse immediate. No purity assumption.

Corollary: if N=2^a and B is monomial then k_i=2^b_i with b_i>=1 and sum b_i=a. Thus L>=2a since 2^b>=2b, equality iff all b_i in {1,2}. For an optimal formula with N dyadic, monomiality therefore implies C(N)=2a. Any saving formula with no unit products has at least two distinct nonzero reduced homology degrees. This is a restriction, not a proof of the dyadic conjecture.

Independent direct F2 augmented boundary matrix rank checks (not proof): disjoint clique sizes (2,3), (2,2,2), (4,4), (3,3,2) yield reduced Betti vectors respectively (0,2), (0,0,1), (0,9), (0,0,4). Enumerate faces by choosing at most one vertex per clique; compute ranks of deletion boundary columns by XOR elimination, including augmentation to empty face. beta_q = number of q-faces minus ranks of adjacent boundaries.

Mixed example: T=1+(1+1)(1+1) has B=t+t^2, independence complex isolated point disjoint from a four-cycle, so both reduced H0 and H1 have rank one. This follows directly from graph geometry.

Next: quantify the minimum number of leaves in mixed-degree blocks needed for a dyadic saving, combining the graded recurrence with the degree-sensitive token obstruction. Novelty relative to the entire repository has not been audited.

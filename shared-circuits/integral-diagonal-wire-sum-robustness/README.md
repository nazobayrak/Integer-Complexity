# Sharp integral two-error robustness for diagonal wire sums

Combine the [exact diagonal sum tradeoff](https://github.com/nazobayrak/Integer-Complexity/blob/c17436ac8ef29fd487d4b19ca2958934ba22f43b/shared-circuits/diagonal-tree-wire-sum-tradeoff/README.md) with the two-error model of the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex). This result concerns an exact **weighted tree metric**, not Euclidean pricing.

Fix prime p, the d-way unit diagonal Y with d≥2 and q labels, and a weighted tree with total active length L>0. Suppose Y=Σ Z_j+G+H, with at most s summands, entries of every Z_j in Z_(p) (rationals with denominator prime to p), entries of G in p·Z_(p), and H an ordinary integer tensor with squared Frobenius norm ≤ρq, 0≤ρ<1. Wire realizations of each Z_j may have rational local maps. Set Q=q−⌊ρq⌋. Then:
- The minimum possible **largest** wire cost is L·log₂ ceil(Q/s).
- The minimum possible **total** wire cost is L·log₂ max(1,Q−s+1).
- Under nonnegative individual caps B_j, a realization exists iff Σ floor(2^(B_j/L))≥Q; unused slots are allowed.

## Proof

H has at most ⌊ρq⌋ nonzero entries. For each of them choose one label appearing in that entry and delete the union of those labels **from every port**. The resulting common support S has at least Q labels, and H restricts to zero even if the errors were all off the diagonal. Reduce the restricted identity modulo p. It is now a diagonal tensor on |S| labels expressed as the sum of the reductions of Z_j. This reduction does not require the individual local maps to have p-integral coefficients: it is the tensors Z_j that must be p-integral. For each cut, reducing their entries modulo p cannot increase flattening rank because vanishing rational minors still vanish over the residue field. Thus the original cost of each rational realization bounds the weighted cut-rank sum of its reduced restriction. By [Naslund's diagonal partition-rank lemma](https://arxiv.org/pdf/1701.04475), as used in the exact sum tradeoff, the sum of the smallest nontrivial cut ranks of the reduced terms is ≥|S|. Terms reducing to zero may be discarded. The cap and cost lower bounds follow exactly as in that tradeoff.

For equality, erase exactly ⌊ρq⌋ unit diagonal entries via H, put G=0, and use the balanced, concentrated, or individually capped chunk decomposition of the remaining diagonal. The erasures use exactly the permitted integer error count. All attaining summands here are integral.

## Checks and limit of transfer

Run `node replay.js`. It checks 5,951 finite sparse supports, 48,722 reduced tensor entries after the common restriction, and 56 tight chunk allocations (2,720 exact tensor entries). This validates the deletion and attainments; the lower bound for arbitrary summands uses the cited partition-rank theorem. It does not apply if only the *sum* of several p-denominator terms is p-integral with no proof of an individually integral decomposition. It does not give the same bound for a general nondiagonal relation: restricting a grounded K4 tensor to an induced diagonal can change the Frobenius error relative to its support; control of that transfer would require an additional argument. No approximation claim on the plane or consequence for literal-one complexity.

# IC 06C — Exact finite squarefree transfer criterion

Scope: uniform unit-weight robust valuations, not arbitrary weights or ordinary complexity. Based on prime-hypergraph-transfer.md (blob 6754c61e6e6a7c32ac53b528a53fcf165147aad6) and prime-compatibility-nonflag.md (blob c48f2c44432cd2661ea69e57ea6eb4378574a5ef).

## Theorem
For a nonempty finite prime set P, let H be the integer squarefree allocation cost defined in the transfer note, m(Q) its coalition costs, and M=max_Q m(Q). Construct exact sets A_j of pairs (n,r) realized by j-leaf positive read-once formulas, for 1<=j<=M-1. Initialize A_1={(1,0)}. For each split j=i+k combine child pairs by product (ab,u+v) and sum (a+b,w), where w_p=0 if p does not divide a+b, w_p=1 if p divides a+b but not a, and w_p=min(u_p,v_p) otherwise.

Then G=H on all nonnegative integral demands iff for every nonempty Q subset P, every 1<=i,k<m(Q), and every (a,u) in A_i, (b,v) in A_k with born set exactly Q, one has i+k>=H(w). It suffices to check w with a coordinate >=2. A failed test is an explicit counterexample when expression backpointers are retained.

Proof: The recurrences follow from incidence factorization at products and the disjoint supports of nonempty incidences at sums. In particular a born prime has a unit incidence of degree one in a child, since the child endpoint is a unit and the sum of its singleton incidences need not be a unit but a unit endpoint alone does not guarantee a unit singleton. Instead the degree-one assertion requires scrutiny: a child with unit endpoint can have all singleton incidences divisible by p (e.g. (1+1)*(1+1) at p=2 has nonunit endpoint, so not an example). For a unit endpoint, structural induction gives a unit singleton: at a product both endpoints are units and at a sum at least one child endpoint is a unit. Thus the recurrence holds.

Necessity follows because each tested sum is a realized formula. For sufficiency choose a least-leaf violating formula L<H(r). A leaf cannot violate; a product cannot violate by subadditivity. At a sum write r=x+1_Q, with x inherited. Both children supply x and by minimality each costs >=H(x). Since L<H(r)<=H(x)+m(Q), each child costs <=m(Q)-1. Q cannot be empty. If r is squarefree, L>=m(supp r)=H(r), impossible. Therefore the two child states occur in the finite test, which fails. Conversely a failure gives G(w)<=i+k<H(w). This proves equivalence.

## Exact compression
For each j replace n by n modulo B=product of P. The recurrences only use divisibility by p and addition/multiplication modulo B, so this is an exact quotient, not a relaxation. Inductively every quotient state has a realizing expression, and every expression maps to a quotient state. Store only one backpointer per state. Further, r_p<=floor(log_p E(j)), since robust valuation is bounded by ordinary valuation and n<=E(j). No floating point is needed to compute this bound. One can also retain only the minimum leaf cost per (residue,r) across budgets: any cheaper realization preserves all root transitions and cannot destroy a violation. This yields a finite decision procedure with explicit witnesses, not just a sufficient signature exclusion.

## Status
Symbolic proof; no new numerical prime-set replay and no claim of novelty relative to uninspected repository files. The finite catalogue in the source already suggests related searches; the contribution here is the exact residue-state equivalence and witness extraction. Next: run this test on the first prime set failing ST, retaining backpointers.

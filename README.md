# Integer complexity and arithmetic trees

$C(n)$ is the least number of literal ones in a positive formula for $n$ using addition and multiplication. Each occurrence has its own cost. Thus $C(1)=1$. For $a+b>0$, the product of $a$ twos and $b$ threes gives $C(2^a3^b)\le2a+3b$.

| Question | Proofs and data |
|---|---|
| How far is $C(2^k)=2k$ established? Which theoretical bounds control the next exponent? | [Pure powers, certificates and lower bounds](dyadic-certificates/README.md) |
| What does the structure of a putative dyadic counterexample force? | [Spectral, arithmetic, graph, categorical and thermodynamic methods](dyadic-theory/index.md) |
| How does one handle all ternary exponents for a fixed binary exponent? | [Mixed powers, carry models and lower bounds](mixed-powers/README.md) |
| Which bounds hold for arbitrary integers? | [Defect, residue envelopes and sparse representations](integer-complexity/index.md) |
| How do prime valuations, compatibility and tree structure constrain arithmetic? | [General arithmetic tree theory](arithmetic-trees/README.md) |
| When does a local repair produce a cheaper display? | [Contextual descent](contextual-descent/index.md) |
| How does signal reuse change the problem? | [Shared circuits](shared-circuits/index.md) |

## Deductions across proofs

- [Ternary valuation loss at even and odd roots](intersections/ternary-loss-at-dyadic-roots.md) forces a large loss at a specific addition in every saving mixed-power optimum and locates it inside the larger summand at exponent 141.
- [Atom budgets and binary degree](intersections/atom-degree-betti.md) sharpen the first-failure Betti bound in the finite structural window and give a token bound for general normalized additive roots.
- [First-failure Betti bound](intersections/dyadic-betti-degree.md) uses the binary degree and gate budget to force a large independence-complex Betti number at a least dyadic counterexample.
- [Boolean incidence homology on a cycle](intersections/boolean-cycle-spectrum.md) gives an exact Fourier formula for every inclusion degree and a lazy-walk formula for divided-power Smith multiplicities.

- [Prime depth prices](intersections/prime-depth-price.md) computes exactly how much fractional prime prices improve the strongest integral price at any three depths.
- [Residue and face envelope](intersections/residue-face-envelope.md) gives an exact dynamic program for attainable maxima at fixed leaf count, multiplication count, maximal independent set size and residue.
- [Mixed saving budget](intersections/mixed-saving-budget.md) shows that a saving optimum with $1\le a\le4096$ can contain at most $a-24$ normalized binary atoms.

[Verification commands and coverage](verification.md) · [Original proofs and certificate archives](sources/README.md)

[Drive migration audit and source hashes](sources/drive-migration/README.md)

[Cross-track synthesis, canonical proof map and duplicate audit](research-ops/consolidation-2026-12-15/README.md)

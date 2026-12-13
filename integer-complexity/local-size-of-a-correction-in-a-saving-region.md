# A small correction site in any region with positive additional saving

Use binary logarithms. Normalize the retained tree by stopping at values at most four. In a connected region let the boundary product be P and the root be N, both supported on 2 and 3. Write d=v₃(P)−v₃(N), h=v₂(N)−v₂(P), β=2 log 3−3 and κ=3/log 3. At a retained addition write A≤B for the discarded and retained values, ℓ for the actual leaves of A, and ρ=ℓ−2 log(1+A/B). Internal products have no loss. Assume the additional saving of the region is positive, with any savings inside the boundary already accounted for.

**Proposition.** There is at least one internal addition with
$$
 \log B\le (\beta/\kappa)d+O(\log(d+1)).
$$
The constant is absolute. The bound depends on the net number of threes lost, independently of the endpoint size, the branching and the supplied costs of the smooth inputs.

**Proof.** Multiplying ratios over the region gives N/P equal to the product of the factors 1+A/B. The regional benchmark gain less discarded leaves is exactly βd−Σρ, hence Σρ<βd. Every internal addition has ρ≥c for the positive absolute constant c=min(1−2 log(5/4),2−2 log(5/3),1). Indeed for ℓ=1 one has A=1 and B≥4, for ℓ=2 one has A≤2 and B≥3, and for ℓ≥3 the logarithm is at most one. Thus d>0, the number q of additions satisfies 1≤q<βd/c, and every discarded formula has ℓ<βd+2. The elementary integer-complexity growth bound A≤3^(ℓ/3) gives log A<(βd+2)/κ.

Set G=log(N/P)=h−d log 3. Then 0<G≤q and h=d log 3+O(d). The standard lower bound for a nonzero linear form in the logarithms of the two fixed algebraic numbers 2 and 3 (Baker–Wüstholz) gives G≥(d+1)^(−C) for some absolute C. This applies to h log_e 2−d log_e 3 after changing log base. Multiplicative independence ensures nonvanishing. At one addition log(1+A/B)≥G/q. From ln(1+x)≤x it follows that B≤q A/((ln 2)G). The bounds for q, G and A give the result. [Linear forms in logarithms, Baker and Wüstholz](https://doi.org/10.1515/crll.1993.442.19)

**Scope.** When every retained operand exceeds the stated threshold, the region cannot contribute positive saving. An unrestricted formula can lose d threes across many additions and contain a small operand at one of them. The proposition pays for one site. Iterating after cutting there would require control of the resulting boundary values, which may have primes other than 2 and 3. [Regional accounting](</workspace/Integer complexity framework.md:34>)

**One-addition corollary.** If the region contains exactly one addition, all other multipliers cancel from N/P=(A+B)/B. Consequently d=v₃(B)−v₃(A+B)≤log B/log 3. The proposition gives log B≤(β/3)log B+O(log(log B+2)). Since β/3<1, B is absolutely bounded, as is A≤B. This reduces every possible one-addition regional gain to finitely many operand pairs even with arbitrarily large smooth multipliers and arbitrary displayed formulas for A. The argument does not enumerate those pairs or rule out all small exceptions.

# Quadratic catalogue lookup versus Altman’s exponent window

What the literature already does

Altman, Integer Complexity: Algorithms and Computational Results, arXiv v2, Lemma 6.1 (pp. 22–23), bounds v₃(f(3^k)) by a constant depending only on f. Algorithm 7 (p. 24) uses this for shifts of the target; Appendix A (p. 32) confirms the implementation restricts exponent sums to a constant-width logarithmic window. This means last hour’s O((1+log N)^(d−1)) affine inversion is not an exponent improvement over the author’s implemented window combined with Lemma 6.1. It remains an alternative exact query. The public Haskell archive was located via the author’s site but was not source-inspected in this pass; code details beyond Appendix A are unverified.

An exact one-power saving over window enumeration

Fix a nonnegative multilinear degree-d template f with positive constant coefficient and positive full-degree monomial coefficient a, and a recorded base cost C. Let A=f(1,…,1). Given N, recover all costs for N=3^j f(3^k₁,…,3^k_d). By Lemma 6.1 the summand value has valuation at most V=Σ_{c>0} digits₃(c)−1 over the coefficients c of f. Thus max(0,v₃(N)−V)≤j≤v₃(N). For each such j set M=N/3^j and scan only W with a·3^W≤M≤A·3^W, where W=Σk_i. Both the number of j values and the width of the W window are bounded by constants of the fixed template. The same approach applies to Algorithm 7 by using j=0 and scanning only shifts allowed by its valuation bound.

For d≥2 fix the first d−2 exponents with sum w≤W. Evaluate the corresponding variables, leaving F(x,y)=a₀+a₁x+a₂y+a₃xy. Here a_i are the resulting exact coefficients, not the original leading coefficient a. Put S=W−w and K=M−a₀−a₃·3^S. Since xy=3^S, the remaining equation is a₁x²−Kx+a₂·3^S=0. If a₁>0, test the integral roots using the discriminant and exact square root. If a₁=0 and a₂>0, directly test y=K/a₂. Accept only powers of three with exponents between zero and S; derive the other exponent by subtraction and check the full identity. If a₁=a₂=0, all S+1 splits work exactly when K=0; they all have the same cost.

Every possible match belongs to one of these prefixes and is recovered. For cost lookup, the degenerate family is one result, not S+1 outputs: all successful matches in the same (j,W) cell have cost C+3(j+W). The method uses O_f((1+log N)^(d−2)) exact root tests with polynomial bit work per test; for d=2 this is a bounded number of tests, not constant bit time. Degree 0 needs a single power test; degree 1 can read the exponent straight from W. Enumerating every matching tuple rather than all costs can require output-sensitive extra work. No uniform theorem follows for growing defect thresholds or for constructing the catalogue. The known cost-labelled cover remains necessary for exact complexity rather than construction upper bounds.

Exact replay and its limits

Compared all exponent tuples, including degenerate families, in 2,720 deterministic template–target comparisons, of which 694 had matches. Full window enumeration visited 2,632,362 tuples; quadratic inversion visited 116,335 prefix cells (about 22.6× fewer counted visits) and encountered 61 successful degenerate prefixes. No match was lost or added. These are candidate counts, not a wall-clock speedup. The baseline and inversion shared the proved valuation and sum windows. This is a six-template stress test, not a benchmark on a full truncated catalogue.

Replay inputs: coefficient vectors indexed by monomial bitmask, least-significant bit first, were [1,0,1,1], [3,2,0,6], [1,1,1,1], [1,0,0,1], [1,0,0,0,1,0,1,1], [2,2,0,0,1,1,0,2]. They include both low-defect constructions and broader multilinear controls. For each f, take N=1,…,300 plus 3^(i mod 11)·f(3^e) and that value plus 3^(i mod 11), 0≤i<85; coordinate k starts at zero and e_k=(i(7+4k)+floor(i/7)(k+1)+k²) mod 27. Deduplicate N per template. Check all vectors per (j,W) in the baseline; check all compositions of sum ≤W into d−2 coordinates in the inversion. Compare the recovered (j,k-vector) sets exactly.

The current fixed-defect rank-shell note already exploits the bounded total exponent window to count a different object: all attainable near-maximal outputs at a fixed leaf budget. This query inverts an individual target, so its reduced exponent does not improve the shell enumeration result. Next: inspect the Haskell query routine directly and substitute the quadratic step into a small genuine catalogue, measuring time separately from catalogue construction and making no priority claim until the comparison is complete.

Altman, Lemma 6.1 and Algorithm 7

Altman, Appendix A exponent window

Author’s implementation archive

Prior lane note: affine inversion

Project note: fixed-defect rank shells

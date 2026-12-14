# Shared factor-budget and exact small-divisor sieve at exponent 135

12 December 2026 — research continuation. **Conditional on the least-counterexample hypothesis.** No new exponent is certified by this run.

## Context

Read START HERE, Research guide, first-counterexample.pdf, combinatorial-minimum-counterexamples.md, unified-descent-and-contextual-complexity.md and multifactor-descent-research-2026-12-12.md. The project reports C(2^k)=2k through k=134 and savings at most two for 135–139; these certificate runs were not replayed. The existing Library residue_growth_filter.cpp already implements residue-specific growth maxima and a product-root maximum. The contribution here is to preserve the *same cost split across all moduli*, and intersect this with exact divisor tests, including a halving-cost obstruction. This is an incremental extension, not a literature novelty claim.

## Lemma 1: common budget intersection

Let C be standard integer complexity. Suppose N=2^135 is the least failing power, C(N)<=270-s, s>=1. The flattened additive root has a dominant product B=N-A>2N/3, with A>0, and A and B both optimally constructed (otherwise improve the tree). This is the flattened-root result in first-counterexample.pdf. Group the top product into P,Q>1. Their costs obey C(P)+C(Q)<=t=270-s-C(A).

Let F_m(c,r) be the largest value of a positive formula costing at most c and congruent to r mod m, or zero if none. Compute it exactly by maximizing addition and multiplication over all child cost splits and residue pairs, together with F_m(c-1,r). At a product the values of both children may be required to exceed one without loss. Monotonicity of the operations makes a maximum representative for each residue sufficient. All products in the implementation are below 2^279, and the tighter classical growth bound gives less than 2^148 at cost 279, so uint256_t is ample.

For each modulus m define

    S_m(B,t) = { i in [2,floor(t/2)] : max_{xy=B mod m, F_m(i,x),F_m(t-i,y)>=2}
                    F_m(i,x) F_m(t-i,y) >= B }.

Every actual root grouping supplies a single i=min(C(P),C(Q)) in the intersection of all S_m(B,t). The earlier product maximum merely checks that each S_m is nonempty individually; it need not preserve a common witness i. This intersection is a stronger necessary condition and requires no factorization of B. It remains a relaxation, since residue and magnitude witnesses can be different integers.

## Lemma 2: exact small factor sieve

Let E(i)=max_r F_m(i,r), independent of m. Whenever E(i)<=10000, the common split i must have an actual divisor d of B in [2,10000], C(d)<=i and C(B/d)<=t-i. Exact C(d) comes from the elementary dynamic program; for B/d use the lower bound max_m min{c:F_m(c,(B/d) mod m)>=B/d}. This is safe, and no primality or incomplete factorization is used.

Additionally if A is even, any even factor X in {d,B/d} necessarily satisfies

    g(X)=C(X)-C(X/2) <= 2-s-g(A).

Indeed halving A and X constructs the smaller power at a cost no lower than 268 by minimality. The known exact cost of A and a lower bound for C(X) together with a constructive upper bound for C(X/2) therefore exclude a split whenever the resulting lower bound on g(X) exceeds the right-hand side. The upper bound uses exact C up to 10000 and otherwise Horner in bases 2 through 12 with exact digit costs. For odd A no such additional check is imposed. No assumption of multiplicativity of C is made except at a displayed optimal product, which is justified by optimal substructure.

## Experiment

Moduli: 16,27,32,49,64,81,60,96,125,128. Exact integer arithmetic throughout. Since B>2N/3, C(B) is at least the first c with E(c)>2N/3; thus E(270-s-c) bounds A. A uniform conservative bound 243 covers the scan. The executable computes F and product-root maxima for costs through 279. The Python script computes exact C through 10000, enumerates actual divisors up to 10000 by trial division, and retains shared budgets.

| Minimum saving s | Roots after separate modular product tests | Initial budget pairs for these roots | Shared modular budgets | After small-factor sieve | Roots still live |
|---|---:|---:|---:|---:|---:|
|1|37|4780|3652|3096|32|
|2|28|3616|2846|2443|24|

Roots additionally eliminated at s=1: A=29,38,42,48,54. At s=2: A=25,27,28,30. These comparisons are against the nine-modulus baseline of this run, not every pre-existing filter in the project. Remaining s=1 A values are 1 through 28, plus 30,32,35,36. Remaining s=2 values are 1 through 21, plus 24,26,32. In particular, this scan reduces the uniform root exterior ceiling for a putative first failure at 135 to A<=36 (saving >=1), conditional on the flattened-root theorem. This may already be implied by other project runs; no claim of a stronger frontier than all existing certificates is made.

For s=1, A in {7,12,16,24,25,27,30} forces both grouped factors to have complexity at least 26, since no smaller common cost budget survives; for s=2 the corresponding cases include A=7,12,16,19,21,24. For A=21 and s=2 the minimum common budget is 32. These are restrictions on *every* grouping of the original dominant product. Consequently each individual top factor has at least that cost, and there can be at most floor(t/i_min) such factors. This offers a bridge to the project's multifactor defect ledger.

## Reproduce

Unzip the companion archive and run from its directory:

    g++ -O3 root_residue_scan.cpp -o root_residue_scan
    for m in 16 27 32 49 64 81 60 96 125 128; do ./root_residue_scan $m > /tmp/mod$m.txt; done
    python shared_split_scan.py

The Python program writes CSVs to the working directory. Output tables in the archive are the completed run. The minimum-budget column is -1 if no split remains; otherwise all listed budgets are necessary possibilities, not realized formulas. Future strengthening: use a proof-producing factorization of B for the remaining roots, propagate exact split constraints jointly across multiple grouped factors, or intersect with the full divisor DAG. The preliminary bounded factorization experiment did not eliminate additional roots and is not used as evidence. Neither the full conjecture nor C(2^135)=270 is established here.

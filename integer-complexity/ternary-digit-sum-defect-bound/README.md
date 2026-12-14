# An exact ternary digit-sum screen for integer complexity

For every positive integer n, let s(n) be its base-three digit sum and C(n) its ordinary integer complexity. Then
**s(n)·n^18 ≤ 3^(6C(n)).**
In particular a trial budget b is impossible if the left side exceeds 3^(6b). This is an all-input exact filter using only a digit sum and integer arithmetic. It is not an upper bound on complexity; passing the filter does not give an expression. No literature priority is claimed.

## Proof

Put δ(n)=C(n)−3log_3 n. The equivalent inequality is s(n)≤3^(6δ(n)). Carrying can only decrease digit sums: s(x+y)≤s(x)+s(y) from digitwise sums, and s(xy)≤s(x)s(y) from the distributive digit products. Also s(n)≤C(n). Indeed n≤3^(C(n)/3), so for C(n)≥6 its at most floor(C(n)/3)+1 digits have sum at most C(n). For C(n)≤5 the exact ordinary maximum is 6, and checking the small integers 1..6 settles the claim.

Use induction on an optimal expression. A proper product n=xy has δ(n)=δ(x)+δ(y), so the two inductive bounds multiply. A multiplication by one cannot be optimal. The values n=1,2,3,4 are direct checks; for 2 the needed inequality is 2^19<3^12. At an optimal sum n=x+y with x≤y,
`δ(n)−δ(y)=C(x)−3log_3(1+x/y)`.
It suffices that 3^(6(δ(n)−δ(y)))≥1+s(x), since s(y)≥1. The cases:
- x=1, y≥3: the left side is at least 3^6(3/4)^18>2.
- x=2, y≥3: it is at least 3^12(3/5)^18>3.
- x≥3: with l=C(x)≥3 the charge exceeds l−2, and 3^(6(l−2))≥1+l≥1+s(x).

This exhausts optimal roots; no assumption about ternary stability or the cost of dyadic powers appears. Equality is attainable at powers of 3. The proof uses independent read-once occurrence costs; it is not a bound for shared-constant circuits.

## Exact comparison on matched budgets

Exhaustive integer complexity DP through 3500 labelled every (n,b) with 2≤n≤3500 and 1≤b<C(n). A separate exact three-residue magnitude recurrence through 35 supplies the modular baseline. Counts of excluded pairs: global integer-break maximum 67,162; modulus-3 maximum 69,493; digit-bound alone 67,803; union of modulus-3 and digit bounds 69,685. Thus there are 192 verified marginal exclusions beyond the three-residue maximum on these fixed inputs. The new filter rejected zero true optimum budgets. Example: n=75, b=12 has s=5 and is excluded by this inequality (exact C(75)=13), but not by the mod-3 maximum. A count comparison of two screens does not replace a matched solver timing. No k=141..200 dyadic trial budget 2k−1 was excluded by this filter alone; it does not advance the exact dyadic frontier.

## Larger gaps: the excess over 3k tends to infinity

Write G_k=3^k−2^k. With k ternary slots, G_k=(3^k−1)−(2^k−1), a digitwise complement with **no borrows**. Thus s(G_k)=2k−s(2^k−1). Since 2^11<3^7, the latter integer has at most ceil(7k/11) ternary digits. Hence s(G_k)≥8k/11−2 and
`C(G_k) ≥ 3k + 3log_3(1−(2/3)^k) + (1/6)log_3(8k/11−2)`
for k≥3. In particular the excess over 3k grows at least logarithmically. Subtraction appears only in the choice of target, not inside an allowed expression.

An explicit conservative consequence is C(G_k)≥3k+3 for k≥750,000: for k≥30, (2/3)^k<1/100000, so a trial budget 3k+2 would require s(G_k)<3^12·(100000/99999)^18<3^12·(1001/1000), whereas 8k/11−2 exceeds that ceiling at the stated cutoff. Each inequality is checked by exact integers. This does not improve the [checked 3k+2 bound](https://github.com/nazobayrak/Integer-Complexity/blob/f9376c7db67e758a35ea0dc7e85bd512710961ae/integer-complexity/triangular-rank-gap-sieve/README.md) in the working range 6≤k≤200: alone it excludes b=3k, but not b=3k+2 for any of the 195 sampled exponents. No unverified intermediate ranges or exact values are claimed.

Replay: `node replay.js | cmp - results.json`. These tests support the stated finite applicability comparison; the induction and digit-complement argument establish the unbounded statements independently.

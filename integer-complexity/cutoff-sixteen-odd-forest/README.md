# Cutoff-sixteen forest replay for the exponent-200 gap

**C(3^200−2^200)≥607.** This excludes trial budget 606, not 607. It gives no new bound on C(2^200) or certificate for a dyadic exponent. Subtraction specifies the target only; formula operations remain addition and multiplication.

Start from the [cutoff-nine / valuation screen](https://github.com/nazobayrak/Integer-Complexity/blob/15e1e7d234dc7218af83ca8e71c6fbb2a260f745/integer-complexity/odd-expansion-valuation-moments/README.md). Cutoff nine had 121 charge tuples before moment pruning, and 41 after. Here a different screen progressively raises the small-atom cutoff from 9 to 16. The resulting tuple alphabets differ, so the margins below are reported as full census sizes, not as claiming 121 identical individual labels shrink to 14. The timing comparison uses the same 14 cutoff-sixteen obligations and the same finite shape families.

## Exact reduction

Collapse maximal subtrees of value at most M at their verified ordinary costs. Through cutoff 16, every atom other than 1 factors into 2,3,5,7,11,13 with exactly the same cost after the factor substitution. This includes 10=2·5, 12=2²·3, 14=2·7, 15=3·5, and 16=2⁴; 11 and 13 are new atoms of cost 8. The accompanying unrestricted split DP independently checks all sixteen small costs.

For the remaining unit additions use charge (q_M=1-3\log_3((M+1)/M)); nonunit additions have charge at least (r_M=3\log_3(2(M-1)/(M+1))), as their sum exceeds M and both operands are at least 2. For cutoff M≥9 the unit charge exceeds 0.6 and the nonunit charge is larger. The exact trial defect at budget 606 is less than 6.01 (the replay uses the earlier exact k=16 bound and monotonicity). Hence the twelve-step upper cap used for the addition-loop search is conservative; actually at most ten residual additions can fit. The charge enumeration, including negative budget exponents by positive-power cross-multiplication, uses BigInt comparisons only. Across cutoffs 9,10,12,16 the surviving tuple counts after the crude term-count × maximum coefficient-digit-sum bound are **121,78,34,14**, respectively. At cutoff sixteen all 14 have only unit additions and at most one non-2/non-3 atom.

## Complete forest verification

Flatten only the top product. Its additive-root components are all odd because the target is odd, and no external factor 2 is allowed. In a component of e residual unit additions, at most (2^{e-1}+1) terms are possible: the outermost addition contributes a literal 1 and the rest has at most (2^{e-1}) terms. Each partition of the total addition count gives a product cap. Multiplying by the maximum coefficient digit sum rules out every partition with a part ≥4 on these particular 14 tuples, and often many smaller partitions. The checker refuses to go further if an unhandled shape survives.

Every component of size 1, 2 or 3 is one of the following, writing U,V,W for monomial atoms or products and ignoring powers of 3 only in the digit-sum calculation:
- Size 1: 1+U.
- Size 2: 1+U(1+V).
- Size 3: 1+U(1+V(1+W)), or 1+U(1+V)(1+W).

These exhaust the cases because removing the outer unit addition leaves a multiplicatively flattened child with total addition count e−1. Enumerate the amount of prime 2 in every coefficient and the placement of the possible one other odd prime (inside any coefficient or externally when its exact valuation allows). The term coefficient multisets preserve repeated terms and the parity of each component. Powers of 3 do not affect parity, and their shifts do not affect the sum of ternary digits within each term. Summing individual term digit sums is an upper bound even when shifts collide, since carrying only lowers the total. Ordered enumeration covers all allocations; canonical enumeration keeps only nondecreasing component fingerprints among equal-sized components, since permuting such components changes neither the multiset product nor admissibility.

The largest upper bound across all 14 tuples is **251**, below the target digit sum **291**. Thus none of the 14 is feasible. No observed term maximum is claimed attainable as an actual gap formula.

## Replay and performance

    node replay.js --ordered > ordered.json
    node replay.js > canonical.json
    cmp ordered.json canonical.json
    cmp canonical.json result.json

Both modes match every per-partition maximum. In two fresh Node 24.24 process runs per method, ordered allocation examines **27,003** complete allowed allocations and canonical **8,646**, a 68.0% reduction. Census setup measurements were 435–731 ms ordered and 362–548 ms canonical; shape replay 73–139 ms ordered and 30–135 ms canonical; RSS 96,256–96,760 KiB ordered and 94,864–95,328 KiB canonical. Shared-runner wall-clock ranges overlap, so no wall-clock speedup is claimed. The raw logs and full output SHA-256 are in benchmark.txt. Applicable beyond this target for odd all-unit shapes with explicitly covered sizes and exponent allocations; the verifier rejects rather than silently generalizing to other cases.

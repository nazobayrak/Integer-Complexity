# Exact residue maxima in the two-thirds shell

This combines the [two-thirds grammar](https://github.com/nazobayrak/Integer-Complexity/blob/8f9a88ed42055e129673e8ba5f1020754bf9a59c/integer-complexity/two-thirds-growth-shell/README.md) with the [75% modular maximum](https://github.com/nazobayrak/Integer-Complexity/blob/db081433a383bf2dd30a3646fac5a9d87598a290/integer-complexity/three-quarters-modular-maximum/README.md). It maximizes *only* over numbers above 2E(b)/3 attainable at b leaves, not all numbers in a residue.

## Use the larger threshold to compile the smaller one

For a large atom of cost a≥10, the four-fifths predecessor list supplies eight possible (coefficient c, cost offset h) families for c·3^j+1 at a=3j+h:
(8,7), (1,1), (10,8), (32,11), (4,5), (15,9), (16,9), (2,3).
These follow by substituting the three cases of the four-fifths list at a−1. Require a≥10 and j≥0. The independent cost-9 atom census remains a finite correction (one value in the replay).

At fixed (c,h), the local two-thirds condition is (9c−2E(h+3))·3^j+9>0 because E(3j+h)=3^(j−1)E(h+3) on this range. A nonnegative coefficient gives no additional bound. A negative integer coefficient forces j≤1, and the exact inequality decides the possible upper endpoint. Thus the permitted j form an integer interval.

For a fixed small prefix value u at cost d, budget b imposes j+r=K=(b−d−h)/3, with r≥0 the exterior ternary shift. The value is u·c·3^K+u·3^r. Solve one congruence in 3^r after cancelling gcd(u,m); its solution is an exact frozen representative or a progression of exponents. Intersect with the interval in r derived from the permitted j, choose its largest member, and apply the global two-thirds cutoff. This gives the exact best value in the target residue for that prefix and family. Shell values without a large atom, and the finite a=9 atom, are checked directly. As in the underlying grammar, small prefixes with normalized ratio ≤4/5 cannot accompany a large atom. All remaining candidates are true positive formulas.

## Replay

`node replay.js` compares the method against independently generated exact root-split shell sets: all **14,376** maxima match across 24 budgets through 232 and nine moduli. The eight-family atom list was also compared to the direct predecessor construction at every budget through 232. The test performed 634,940 congruence queries. In these specific compiled families no nonempty query needed a strictly positive lower endpoint for r; a separate exhaustive interval check covers 65,234 mixed-modulus, frozen, and periodic window queries. These are proof and matched coverage checks, not a runtime or full-solver claim. No new integer-complexity exclusion or dyadic endpoint.

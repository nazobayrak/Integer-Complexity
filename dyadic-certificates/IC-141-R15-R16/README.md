# IC-141-R15-R16 — Two more outer additive split exclusions

Integer Complexity Verification | 2026-12-14 UTC.

Put Q=(2^141−1)/7, R=(Q−1)/72, and U=(R−15)/2. The standalone exact replay proves C(U)≥252, C(R−15)≥254 and C(R−16)≥254. Since C(15)=C(16)=8, neither 15+(R−15) nor 16+(R−16) can be an additive root for R at budget 261.

Together with the [outer screen](../integer-complexity-verification-141-r-split-mod81-2026-12-14.md) and the certificates for [12 and 13](../IC-141-R13-R12/README.md), [14](../IC-141-R14-plus/README.md) and [18](../integer-complexity-verification-certified-descendant-r-minus-18.md), this leaves exactly the smaller summands **1 through 11 unresolved by this chain**. Other repository methods may supply additional restrictions. The whole R query, the other exterior obligations, and exponent 141 are not closed. No change to the reported equality endpoint 140.

## Proof and standalone replay

Compile without disabling assertions:

~~~sh
g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
./replay
~~~

[replay.cpp](./replay.cpp), Git blob `7cd77ca6d971ec283cfc240c84722e61a9744b1c`, SHA-256 `64b4436bd225596392f03c2d4e2114c4f413917e6896850ef6f5a73eeac36f3a`. Executed with g++ 14.2.0 and GMP, exit 0. GNU factor was used only for discovery; replay needs no factoring program, low-defect catalogue or preceding checker. It validates 53 primes including 2 via complete factorizations of p−1 and modular prime witnesses before using the complete target factorizations.

The exact unconditioned growth table caps every smaller additive operand by the inequality 2E(t−i)≥n, and the exact small-integer sum/proper-divisor recurrence then tests C(a)+growth_floor(n−a)≤t. This is a complete enumeration of potentially competitive additive pairs. Multiply through each certified prime factorization and enumerate all proper unordered factor pairs; unit products are not optimal. The replay computes the full (unpruned) at-most-budget maximum for each residue modulo 11,17,27,32,48,63,81,243. Replacing two positive child values by their same-residue maxima preserves parent residue and can only increase the parent; hence the recurrence certifies genuine lower bounds. These tables plus exact small costs rule out every listed candidate except that the product 2·U uses the preceding certified C(U)≥252. For that branch 2+252=254.

| Target | Budget excluded | Additive candidates | Sum of certified costs, additive floor | Proper unordered product pairs | Sum of certified costs, product floor |
|---|---:|---:|---:|---:|---:|
| U | 251 | 2 | 252 | 1 | 254 |
| R−15 | 253 | 2 | 254 | 3 | 254 |
| R−16 | 253 | 2 | 254 | 15 | 254 |

The final stdout line is `Verified outer splits 15 and 16 of R cannot use at most 261 leaves.` The earlier R−18 report already had additive-only lower bounds for R−15 and R−16. This replay verifies those again and discharges their unrestricted requirements, including products. A separate broader discovery screen left five proper products of R−11 at budget 253; this package makes no unrestricted R−11 claim. Checked the repository verification and migration records, the IC-08A benchmark synthesis and the canonical Drive evidence register. No Drive writes or removals.

Next: prove a restricted descendant bound for one of the five unresolved R−11 product pairs before attempting to combine this with sibling odd-core demand rows.

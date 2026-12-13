# Extension of the pure-power certificate

Write C(n) for the minimum number of literal ones in a formula for n with addition and multiplication. The target of this extension is C(2^k)=2k for 135 through 140. The background paper records the earlier state through 134 and the earlier partial bounds. Its catalogue proof and integer growth bounds are used here. This extension changes only the pure-power computation.

| k | Earlier lower bound | Upper bound from multiplying twos | Search pair requests for this stage |
|---:|---:|---:|---:|
| 135 | 268 | 270 | 890,694 |
| 136 | 270 | 272 | 1,350,322 |
| 137 | 272 | 274 | 1,839,786 |
| 138 | 274 | 276 | 2,425,724 |
| 139 | 276 | 278 | 1,672,747 |
| 140 | 277 | 280 | 4,660,372 |

The last column counts requests from the exact discovery lists, including repeated requests. It excludes the relaxed warm-up at 136. The checker independently generates its own list from the merged inequalities, so its counts differ.

## Induction and earlier data

Every factorization 2^k = xy with x,y>1 is a product of smaller powers of two. Once earlier exponents are established it costs at least 2k. Consequently an improvement would require an addition with cost at most 2k-1. The width test in checks.md covers every such split. To bound a residual we must check *both* operations unless an already proved bound suffices.

The previous partial proofs through 140 provide lower bounds for intermediate integers. Their validity relies only on equality through 134 and the earlier proofs. Reusing these rows to prove a stronger endpoint cannot assume the new conclusion. The four native input tables contain 9,990,095 distinct integers after merging. Each dependency uses the strongest applicable earlier lower bound, a checked new claim, the exact small table, or the defect-three catalogue bound. A later row may replace an older one, in which case the checker tests the replacement in full.

The search starts with those four tables and uses the mixed-radix sub-box traversal from DAG v10 inside recursive generation. At 135 the 287,403 expansions used 191,077 sub-box traversals and 82,420 fresh factorizations. Its recorded 207.72 CPU seconds include 176.74 seconds in factoring. These are discovery measurements, not a controlled comparison with the earlier version. No empirical timing enters the proof.

## Reading the result

In replay.log each zero in the final vector means the checker excludes a saving of even one leaf for that exponent, in order from 135. The upper-bound construction then gives equality. This is a finite computer-assisted argument. It does not establish the conjecture for unbounded k. The search is an adaptation of the project's prior algorithms, and no independent reproduction or priority claim is implied.

## Recorded result

The earlier stages passed a fresh replay. The extension then returned [0, 0, 0, 0, 0, 0]. Thus the local computation gives C(2^k)=2k for all 1 <= k <= 140. It checked 599,124 Lucas proofs, 1,770,848 native rows, 6,110,658 native additive pairs and 401,589,820 native product pairs. The large-integer side checked 23,098 additional rows with 6,917,523 products and 86,648 sums. The 6,890,616 cross-interface requests overlap those checks and should not be added to them as distinct splits.

A first counterexample to the pure conjecture would therefore have exponent at least 141, subject to the correctness of the mathematics and implementation. The mixed-power result for all ternary exponents remains unchanged.

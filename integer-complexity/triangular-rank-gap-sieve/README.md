# Triangular rank sieve and the gap 3^k−2^k for both parities

**For every integer k≥6, C(3^k−2^k)≥3k+2.** This extends the preceding even-only bound to odd k. It concerns ordinary integer complexity of the gap, not the complexity of 2^k. We use the strongest retrieved exact modulo-three maxima from the [preceding proof](https://github.com/nazobayrak/Integer-Complexity/blob/26939dfa4c2f58f8a00dcb3011665fc954bd75de/integer-complexity/mod-three-exact-residue-maxima/README.md), and implement the exact triangular recurrence from [S34](https://github.com/nazobayrak/Integer-Complexity/blob/e76b8379b96bb02106648a5ef796af7d4f517ff5/research-tracks/ic-s34/README.md). No novelty claim.

## A second-largest residue-one formula

For b=3k+1≥329, the largest and second-largest distinct attainable values in residue 1 modulo 3 are
- 3^k+1;
- 8·3^(k−2)+4.

The latter is also the largest value in that residue obtainable with a proper product root (both factors >1).

First, at budget 3k, k≥2, any value strictly below 3^k is at most 8·3^(k−2). To see this, flatten top multiplication into additive-root or literal blocks. Normalize each block by dividing by 3^(its budget/3). An additive block of cost ≥5 contributes at most 3^(−1/3)+3^(−5/3)<7/10+1/6<8/9, by the additive envelope from the preceding proof. A literal or a submaximal block of cost at most 4 also contributes less than 8/9 (replay or direct inspection); all remaining blocks are cost 2 of value 2, cost 3 of value 3, or cost 4 of value 4. Cost-2 and cost-4 maxima contribute u and u², where u=2/3^(2/3). If there are a blocks of cost 2 and d of cost 4, then a+2d is divisible by 3. If positive it is at least 3, giving penalty at most u³=8/9. Otherwise all blocks are threes and the value is 3^k. The second value is attained by 8·3^(k−2).

Now consider an additive root of a residue-1 expression at budget 3k+1. If its smaller-budget child has cost 1, the other child must have residue 0. Unless the value is the maximum 3^k+1, it is at most 8·3^(k−2)+1. If both child budgets are at least 2, discrete convexity of the integer-break sequence bounds the value by 2+E(3k−1)=2+2·3^(k−1), below 8·3^(k−2)+4.

For a proper product at that budget, the candidate 4(1+2·3^(k−2)) attains 8·3^(k−2)+4. Its normalized value exceeds the cutoff μ from the preceding structural proof. That proof therefore applies to any contender: there is exactly one large additive block of residue 1 and up to three small blocks. Here the small product p must be >1 and congruent to 1 modulo 3. The replay checks all 259 qualifying small pairs (cost j, value p) from the 525-pair finite list. Compare the candidate p(1+E(3k−j)) as a line in 3^(k−10) against 8·3^(k−2)+4, using the value at 3^99 and the nonnegative difference of slopes. The winning pair is realized by 4 at small cost 4, giving precisely the displayed product. The finite large-budget reduction and the paired exact recurrence thus distinguish the first and second distinct values, not two witnesses for the same value.

For odd k the gap is in residue 1 and is below the largest value but above the second if 3^(k−2)>2^k+4. This holds from k=6 onward. For even k use the previously proved R2 cap. The recurrence in this directory checks the proposed budget 3k+1 for *all* k=6..132 inclusive (127 cases), overlapping the analytic argument. No budget extrapolation is used, and nothing here asserts exact gap cost for k≥6.

## Matched implementation comparison

The square baseline keeps six distinct values for each child residue and crosses their whole Cartesian product. The triangular implementation only evaluates pairs of one-based ranks i,j with i+j≤7. Any omitted pair can be reached by a path with ≥6 strictly larger distinct outputs of the same destination residue. For the strict product-root table the domain both children >1 is upward-closed, so those larger witnesses are still proper products. Cumulative budget carry-forward preserves attainable values. We hash the entire normal and proper-product ranked tables including all ordered entries, not just a set of gap decisions. The two modes matched on both exact table workloads.

| modulus × horizon, r=6 | Square candidate operations | Triangular candidate operations | Square compute ms | Triangular compute ms | Square peak KiB | Triangular peak KiB |
|---|---:|---:|---:|---:|---:|---:|
| 3 × 399 | 24,444,981 | 14,400,540 | 1071–1419 | 683–686 | 54,236–56,616 | 55,264–57,120 |
| 7 × 120 | 9,693,310 | 5,893,271 | 290–437 | 174–222 | 57,292–62,224 | 56,972–58,340 |

Each case was run alternating order in fresh Node 24.24 processes (square, triangle, triangle, square). Setup was measured separately (0.27–1.93 ms across runs); serialization is separate; full outputs and hashes in benchmark.txt. The exact reduction is 41.1% and 39.2% in evaluated arithmetic operations, respectively, with no claim about RSS improvement, a different solver, or dyadic certificates. Those counts do not include candidate list comparisons or theorem checks.

    node rank.js 3 399 6 square > square.json
    node rank.js 3 399 6 tri > tri.json
    cmp square.json tri.json
    node rank.js 7 120 6 square > seven-square.json
    node rank.js 7 120 6 tri > seven-tri.json
    cmp seven-square.json seven-tri.json

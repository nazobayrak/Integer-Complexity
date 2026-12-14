# Exact modulo-3 growth maxima, with an even-exponent gap bound

This sharpens the coarse envelope in [IC S35](https://github.com/nazobayrak/Integer-Complexity/blob/12bdc4a03b6916a39a47733de2849d71c941bd49/research-tracks/ic-s35/README.md), rather than asserting priority for the formulas. For ordinary integer complexity write M_r(b) for the largest positive integer of residue r modulo 3 expressible with at most b ones. For every b≥23, put b=3t+s and X=3^(t−2):

| s | M_1(b) | M_2(b) |
|---:|---:|---:|
| 0 | 6X+1 | 6X+2 |
| 1 | 9X+1 | 8X+8 |
| 2 | 12X+4 | 12X+2 |

M_0(b) is the ordinary integer-break maximum E(b) in this range. As a consequence,
**C(3^k−2^k)≥3k+2 for every even k≥6.**
In fact C(3^4−2^4)=C(65)=13 using S35’s lower bound and the explicit 5·(1+4·3) formula. No bound on C(2^k) beyond existing work follows. Subtraction specifies the gap as a target; it is not used to build any expression.

## Structural proof at b≥329

Padding a formula with a multiplication by literal 1 allows exact budget b. Flatten the top product into independently charged literal or additive-root blocks. This also handles expressions whose root is additive (one block). If the value is nonzero modulo 3, so is each block. Put u=2/3^(2/3) and K=28/(27·3^(1/3)). Relative to 3^(h/3), every block at cost h has value at most u, and for h≥10 at most K. Details: for an additive root, E(h−1)+1 is the maximum by increasing first differences of the exact integer-break sequence (E), so the extreme sum split is 1 and h−1. For h≥10, the upper bound is at most 3^((h−1)/3)+1, giving K. For h=5..9 the additive bound is already below u after normalization; for h=1..4 check exactly from the small states (none exceeds the normalized value of 2 or 4). Products multiply these normalized bounds.

Here each of the six displayed candidates is attainable with normalized value at least μ=8/(9·3^(1/3))>3/5: take the residue-1 additive block 1+E(h−1), multiplied by a literal-product value 1, 2, 4 or 8 at respective costs 0, 2, 4 or 6, with h chosen to sum to b as in the exact replay. The value 1 at cost 0 denotes no multiplicative block, not a free literal. This means that a maximizer for either residue cannot have:
- no block of cost ≥10, since at least 37 small blocks give u^37<3/5;
- two blocks of cost ≥10, since K²<3/5;
- one block of cost ≥10 and four or more small blocks, since K·u^4=448/729<μ.

Each comparison is checked by exact integer powers in the replay. Thus there is exactly one big block and at most three small blocks. The big block has cost h≥b−27≥302. It must have residue 1: if an additive root of residue 2 splits as a literal 1 plus a child, that child must have residue 1. For budgets ≥301 S35 gives the bound 3^((h−2)/3)+1 on that child. If both summands use ≥2 ones, the sum is at most 3^((h−2)/3)+3 using convexity of powers of 3 on the allowed split interval. Either way the big block’s normalized value is below 3/5 (use 3^(-2/3)<1/2 and h≥302), excluding it from a maximizer. For self-contained transfer, the needed S35 estimate follows from the same block bounds: at budget ≥301 a product root with a large block and a second block has normalized value ≤K·u=56/81<3^(-1/3); with only small blocks it is ≤u^34<3^(-1/3). An additive root obeys the bound directly.

For residue 1 the big block’s exact maximum is 1+E(h−1), attained by an additive root; E(h−1) is divisible by 3. For each small block of cost 1–9 it suffices to keep the exact additive maximum in each nonzero residue, plus the literal. The finite product set of up to three such blocks comprises 525 distinct pairs (cost d, product p), including (0,1). For each b mod 3 the value of a candidate [p(1+E(b-d-1))] is linear in 3^(t−10), with nonnegative integer coefficients and intercept p. The replay compares slope and value at 3^99 (t≥109), enough to compare the lines at every allowed t. It verifies a matching attainable pair for each of the six winners. This exhausts all states at high b.

## Finite bridge and consequence for gaps

The accompanying exact three-residue DP (all positive budget splits, both operations, maxima from already completed rows) verifies the table for every b=23–399, overlapping the proof at b≥329. Neither residue formula is inferred from numerical stabilization. At b=3k+1 and even k, the gap has residue 2. For the large regime M_2(3k+1)=8·3^(k−2)+8, and the gap is larger precisely when 3^(k−2)>2^k+8. This holds at k=6 and persists by multiplying the left side by 3 and the main term on the right by 2. In the finite bridge, the same strict gap check passes for even k=6..132, including the small values not covered by the envelope formula at b≥23. The exception k=4 is not claimed.

This is an exact closed-form filter for all targets in a given budget/residue (not only powers or gaps); it can replace a modulo-3 magnitude row lookup in that regime. It does not widen the horizons of the other modulus tables, license subtraction, assume reuse in a tree, or improve the exact dyadic frontier without additional work.

Replay: `node replay.js | cmp - results.json`. The pair counts and equality checks measure exact coverage, not solver speed. The calculation uses only integer arithmetic. No Drive changes.

# R−1 product capacities: a strict 2.28-defect inverse

At trial 260 for R−1, an exact small-defect test removes **263 capacity pairs** from the 61,147 remaining after the six-modulus/digit matrix. All **14,335** proper product roots still survive, including the two above-255 cases. No additive-root, whole-child, or dyadic-exponent closure is implied.

## Exact general reduction

For a positive integer n>1 write C(n) for ordinary literal-one complexity, δ(n)=C(n)−3log₃n, and take an optimal formula. Flatten its top products into additive-root blocks. No block of value one can occur in an optimal nontrivial product. Costs and defects add exactly across this product, since every subexpression is optimal. An additive block F=x+y with x≤y has δ(F)≥3log₃(x/2): use the growth lower bound for both children and F≤2y. If δ(n)<2.28 then each block has δ<2.28 and therefore x≤4.

Call a block large if F>8192. If x≥3 in a large block, the defect increment over y is C(x)−3log₃(F/y)>2.28 (use C(3)=3, C(4)=4 and F/y≤8193/8189). Thus every large block is a unit or two addition. Relative to its larger child it charges more than .999, since its smallest possible cost jump is at a unit addition and 1−3log₃(8193/8192)>.999. All inequalities are checked with integer powers. There can be at most two large blocks.

* **No large blocks:** enumerate products of factors at most 8192 using exact ordinary costs from the small DP. Any such product gives a genuine expression; optimizing these product costs over the entire divisor DAG is complete for this branch.
* **One large block:** write n=W F and F=y+a, a∈{1,2}. Necessarily W=1 (empty product with cost zero), or δ(W)<1.281. Also δ(y)<1.281. Enumerate W among the complete divisors of n and invert the known low-defect catalogue on W and y, charging C(a)=a.
* **Two large blocks:** choose one large block F and put W=n/F. Now δ(F),δ(W)<1.281: each contains a large block charging more than .999, and the two grouped defects sum to δ(n). Check the two grouped operands directly by the same catalogue. The checker also allows this branch when W has no large block; the candidate is still a real expression.

The comparison 1.281 < 12δ(2) is checked as 2^36000 < 3^22719. Use the [Altman–Zelinsky catalogue, Theorem 5.1](https://arxiv.org/pdf/1207.4841#page=14) for that window, independently porting the finite coefficients and exact ternary inversion from the [strict 12δ(2) replay](https://github.com/nazobayrak/Integer-Complexity/tree/ade4b12463532161bacd288da32b5f0bca7262e6/integer-complexity/published-12-delta-inverse). Subtraction only inverts a candidate, never constructs a formula. A bound at trial t is usable only if 3^(25t−57)<n^75, with negative powers moved across. The minimum candidate cost is decisive at such a trial, not necessarily the unrestricted optimum when it exceeds that window. This reduction itself does not require n to be coprime to 3 or any stability assumption; its application needs complete divisor coverage and positive read-once unit cost.

A 1.9 control uses only one possible large block, necessarily a unit addition. The grouped costs need defect <.901; for the 3-free targets of this matrix those outside multipliers are a finite catalogue (one plus the exact listed small values). Within the additive catalogue family, ternary exponent j≥6 already has defect >.901, even before any extra binary defect. Do not use that finite list for 3-divisible targets.

## Matched application

The [pinned six-modulus/digit matrix](https://github.com/nazobayrak/Integer-Complexity/tree/4b744c125cd9be5d0086db0ef3d6e964dbbc196a/dyadic-certificates/IC-141-Rminus1-product-bound-matrix) supplies the exact starting IDs and its verified table horizon of 258 (unpruned prefix 25). Regenerate S47's prime-verified seed and the complete matrix as described there. Copy the matrix's pinned results to matrix.json alongside the generated frontier.json and survivors.json, then run:

    node replay.cjs | cmp - results.json

The replay matches the matrix survivor hash, covers all 28,672 divisors of R−1, and uses 107 eligible small divisors. An independent ordinary DP through 10,000 verifies exact optimal cost for all 798 positive coprime-to-3 controls inside 2.28 (76 above the small-block cutoff). Stage tests all apply to the same 61,147 capacity IDs:

| Defect window | Applicable pairs | Removed | Still open |
|---|---:|---:|---:|
| Published strict 12δ(2) | 18 | 0 | 61,147 |
| One-large-block control below 1.9 | 39 | 3 | 61,144 |
| General at most two large blocks, below 2.28 | 317 | 263 | 60,884 |

All three narrower exclusions are repeated by the wider screen. The wide screen removes 260 on the smaller child and three on the complement, with zero overlap here. For example, it certifies that the smaller child 77519 cannot be made at capacity 33; its minimum candidate cost 36 inside this restricted construction is not a claimed globally optimal cost. Capacities at root IDs 2 and 4 remain [2,8] and [4,10]. The standalone extended replay on the generated matrix took 2.94 s in one Node 24 x64 run, including the DP controls and excluding matrix generation. No speedup or full-solver timing is claimed.

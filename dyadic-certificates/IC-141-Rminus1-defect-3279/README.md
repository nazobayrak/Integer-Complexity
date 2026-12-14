# Strip-one-large-block inverse below defect 3.279

At budget 260 for R−1, the strict 3.279 screen reduces **60,884 → 50,911** surviving capacity allocations, eliminating **9,973** beyond the existing 2.28 screen. All **14,335** product roots remain. No work on additive roots of R−1 or claim about the completion of exponent 141.

## Exact reduction

Write C(n) for ordinary integer complexity and δ(n)=C(n)−3log₃ n. Flatten the root products of an optimal expression into additive-root blocks. Costs and the corresponding defects add because each subtree at an optimal root is optimal; the empty product costs zero, and an optimal product of a nontrivial integer never includes a factor of one. The all-small case (all blocks ≤8192) is exactly covered by the small-cost divisor DAG used previously.

Suppose an optimal formula of defect <3.279 contains a large additive block F=a+y>8192, a≤y. Write n=W F with W the remaining product (or 1 to indicate the empty product). The lower growth bound gives δ(F)≥3log₃(a/2) and thus a≤6. If a≥4 then C(a)≥4 and F/y≤8193/8187, yielding C(a)−3log₃(F/y)>3.279, a contradiction. Hence a∈{1,2,3}. For a=1 the defect increment over y is >.999 by 8193/8192; for a=2 or 3 the same bound follows from the larger literal cost and F/y≤8193/8190. All comparisons are exact integer-power inequalities. It follows that both δ(y) and the nonempty δ(W) are <2.28, since δ(n)=δ(W)+δ(y)+C(a)−3log₃(F/y) and both grouped defects are nonnegative.

Enumerate all W from the certified divisors of n with n/W>8192, test the three a values, and invert W and y=n/W−a with the [strict 2.28 no-full-factorization inverse](https://github.com/nazobayrak/Integer-Complexity/tree/bbdbe2b06749dc90a818e6aebf6395a1750706d3/integer-complexity/defect-228-inverse-without-full-factorization). Thus no factorization of y is needed; the top-level divisor coverage is still required. Every returned cost constructs a true positive formula. Conversely, any optimum in the trial window decomposes as above or is covered by the small-block DAG. A capacity t can be excluded only when its trial defect is strictly inside 3.279. This argument needs no stability assumption or congruence hypothesis, and does not apply unchanged to weighted or shared formulas.

For exact threshold comparisons in bulk, write t=3j+r and bracket the three constants 3^((den·r−num)/(3 den)) by adjacent rationals with denominator 10^9. Compare n to the appropriate bracket times 3^j; if the comparison lands inside the bracket, revert to the exact large integer powers. Both bracket inequalities are checked, so floating point is not used to decide any ID.

## Matched replay and limits

Regenerate the [six-modulus and digit matrix](https://github.com/nazobayrak/Integer-Complexity/tree/4b744c125cd9be5d0086db0ef3d6e964dbbc196a/dyadic-certificates/IC-141-Rminus1-product-bound-matrix) with its exact table horizon of 258 and unpruned prefix through 25. Then copy [the pinned 2.28 replay](https://github.com/nazobayrak/Integer-Complexity/tree/371a6c8878b5b69620cd7a8aeb6ed2bfe72c813c/dyadic-certificates/IC-141-Rminus1-defect-228) as previous.cjs and its results as previous.json. Run:

    node previous.cjs | cmp - previous.json
    node replay.cjs | cmp - results.json

The new replay recomputes the previous ordered interval hash, regenerates all divisors from the inherited prime list, and matches the original 2.28 implementation on all 299 affected inputs. It checks 6,319 exact DP controls through 10,000, including 992 above 8192 and 2,705 divisible by 3. Of 10,135 matched capacity pairs reaching the new window, it excludes 9,973: 6,451 by the smaller child and 3,522 by the complement, with zero overlap. The two exceptional table-capacity boundary intervals (roots 2 and 4) are unchanged. The new stage took 11.0 s in one Node 24 x64 run including validations, excluding matrix generation. This is not an end-to-end speedup claim.

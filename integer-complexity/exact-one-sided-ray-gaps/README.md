# Exact gaps at 12 normalized rays

The [eight-fifteenths finite shell ledger](https://github.com/nazobayrak/Integer-Complexity/tree/81c4d0f7329ae1080c759519f1534212ccb5ff8b/integer-complexity/exact-eight-fifteenths-shell) gives exact neighboring attainable values at 12 rays for K≥120. A direct consequence is
```
C(3^K - d) ≥ 3K + 2    for each integer 1 ≤ d < 3^(K−4).
```
In fact the largest integer below 3^K attainable within 3K+1 ones is exactly 80·3^(K−4), so this lower gap is sharp for this budget. The first attainable integer above 3^K at the same budget is 3^K+1. This is a general integer-complexity result about a descending neighborhood, not only an individual fixed-d ray.

## Exact neighbor calculation

Let t=K−120. The ledger writes the shell as finitely many monomials M·3^t and lines W·3^t+f·3^r with lo≤r≤K−30. For a fixed normalized ray Λ, choose the rational reference value Q=Λ·3^120. If W≥Q, the line has no below-ray value and its least above-ray value uses r=lo. If W<Q, compare f·3^r against (Q−W)·3^t. Both the upper exponent K−30 and that comparison shift by t, so each nearest strict neighbor occurs at an exponent r₀+t computed at t=0. The checks verify that any competing lower endpoint is already valid at t=0 and that a missing above-ray candidate cannot enter through the moving upper endpoint. Therefore all predecessor candidates scale as constants times 3^t. Successor candidates are of the form M·3^t+c with fixed c; select the least leading coefficient (then least c for equal leading coefficients), and check it also wins at t=0. Because the difference is affine in 3^t, it wins for every t≥0. For these rays every reported predecessor is inside the exact shell, so an integer below the shell cannot improve it. A missing successor means no bigger attainable number, not a gap outside the scope. Strict inequalities avoid any assumption about attainability of the ray itself.

| Budget | Ray, in units of 3^K | Predecessor, in units of 3^K | Successor |
|---|---:|---:|---|
| 3K | 2/3 | 160/243 | 2·3^(K−1)+1 |
| 3K | 3/4 | 20/27 | 7·3^(K−2) |
| 3K | 8/9 | 64/81 | 3^K |
| 3K | 1 | 8/9 | none |
| 3K+1 | 3/4 | 1640/2187 | 61·3^(K−4) |
| 3K+1 | 8/9 | 640/729 | 8·3^(K−2)+1 |
| 3K+1 | 1 | 80/81 | 3^K+1 |
| 3K+1 | 4/3 | 32/27 | none |
| 3K+2 | 4/3 | 320/243 | 4·3^(K−1)+1 |
| 3K+2 | 3/2 | 40/27 | 14·3^(K−2) |
| 3K+2 | 16/9 | 5/3 | 2·3^K |
| 3K+2 | 2 | 16/9 | none |

    node replay.js | cmp - results.json

Use the neighboring exact-eight-fifteenths-shell package from the pinned commit above. The 312 enumerated controls are independent of the symbolic comparison code but reuse the certified ledger; they are not a new full-root replay. No power of two certificate or general literal-one lower bound outside these intervals is implied.

# Exact four-label robust frontier with fixed nonsingleton weights

For the q=37, n=9 integral model and footprint weights (5,2,1) on pairs, triples and quadruples, the weighted expectation certificate succeeds if the minimum over the following left-hand sides is less than 1. This is optimal **within this fixed footprint ratio**, over arbitrary singleton weights and mixtures of all clean boxes. It does not claim optimality over other footprint ratios or actual error arrays.

| Range begins at ρ₀/ρ₁ | Best singleton weight | Normalized left-hand side |
|---:|---:|---|
| 0 | 10 | (70ρ₀ + (175/6)ρ₁)/21 |
| 25/66 | 6 | (42ρ₀ + (175/6)ρ₁)/17 |
| 5/3 | 4 | (28ρ₀ + (175/6)ρ₁)/13 |
| 25/2 | 1 | (7ρ₀ + (175/6)ρ₁)/4 |

The same box {0,1,3,7,8,18,27} attains each segment after uniform dilation by all nonzero field scalars. The exact-support threshold stays 18/25; for a purely diagonal error it is 4/7. At the matched nonzero ratio ρ₀=ρ₁ the normalized coefficient drops from 85/18 to 427/102, about 11%. The model counts integral bad entries and does not yield a lower bound on C(2^k).

## Why no other box or mixture improves it

Let T(m) be the exact minimum cost of covering every four-subset of m labels by pair, triple or quadruple footprints at weights 5,2,1; T(4..7)=1,5,11,21 and T(m)=0 for m<4. The replay branches on an uncovered four-subset, verifies these exact cover costs, and enumerates all affine classes of clean boxes (37,85,66,3 at m=4..7, none larger). For uniform singleton weight s the obstruction is H_m(s)=min_d (ds+T(m−d)). For arbitrary singleton weights of mean s, a uniform-optimal cover with d singleton labels can be relabelled uniformly. The average cover cost is unchanged, so some relabelling proves the obstruction is no larger than H_m(s). The diagonal expectation depends only on the total singleton weight ms. Thus uniform singleton weights lose nothing here.

Across every box of each size m, the same projective direction (1,−1,1) contains a weighted count at least 228,420,690,1050 respectively. Each size has a box where this count is the maximum over all 1,407 directions. A common uniform distribution on the 36 columns along this direction lower-bounds any normalized mixture, even prior to symmetrization. This proves that min over sizes and s of (msρ₀+K_mρ₁/36)/H_m(s) is both achievable and optimal in the stated scheme. On intervals between intersections of ds+T(m−d), the expression is linear-fractional in s, so endpoints suffice. At s→0 with off-support mass it diverges, and without off-support mass it equals the first nonzero candidate on the first interval; at s→∞ it is nondecreasing. Replay compares 47 rational candidates at every crossing and checks the asymptotic slope.

    node replay.js | cmp - results.json

Depends on the [seven-label four-subset certificate](https://github.com/nazobayrak/Integer-Complexity/tree/ad1900932f9a19d52809fec176da1a38436e7d32/shared-circuits/seven-label-four-subset-footprints) and adapts the common-projective-column method from the [three-label robust frontier](https://github.com/nazobayrak/Integer-Complexity/tree/93b9ac2fa0b959758bd172cb1c2a70578cef6e5d/shared-circuits/all-box-three-label-robust-frontier). This finite combinatorial result is separate from the preprint's multi-place bound with denominator control and from literal-one cost.

# Exact defect-window comparison on non-dyadic products

Compare the [published Altman–Zelinsky strict 12δ(2) catalogue, Theorem 5.1](https://arxiv.org/pdf/1207.4841#page=14), the project's strict 2.28 inverse, and the new strict 3.279 inverse on **21,164 matched budgets for 5,291 distinct non-dyadic targets**. The general existence of efficient finite covers is [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122); these explicit inverses and empirical coverage figures are not asserted to be the paper's catalogue or new asymptotic complexity results.

| Window | Decided trials | Yes | Excluded | Targets with exact ordinary cost in the window |
|---|---:|---:|---:|---:|
| Published strict 12δ(2) | 8,875 | 52 | 8,823 | 52 |
| Strict 2.28 | 14,166 | 250 | 13,916 | 198 |
| Strict 3.279 | 19,454 | 970 | 18,484 | 723 |

All decisions coincide on overlaps. The largest window adds **4,568 exclusions and 525 exact target costs** beyond 2.28; the lower window excludes 5,093 more trials than the published narrow window on this corpus. A trial outside a window is not marked no. An in-window positive decision is by an exact positive formula, not merely failure to disprove a candidate.

## Corpus, dependencies and controls

Three-factor targets use unordered products with repetition from 24 seeds a·3^k+d (a=1 or 2, d=1,2,5, k∈{8,10,12,14}), optionally multiplied by 3². Include factored linear shifted targets with a=2^i and base n≤10^8, and a certified grid of mixed two-factor targets; remove duplicate target values before any comparison. The four budgets begin at the exact integral logarithmic lower bound. Complete product factorizations are obtained by exact trial division of the bounded base factors only, followed by multiplication and grouped exponents. The 2.28 helper is independent of full factorization of any residual additive child. No trial assumes stability under ternary shifting.

The 3.279 method is the [pinned large-block reduction](https://github.com/nazobayrak/Integer-Complexity/tree/51c3ecbc01110344f308fc9a4eacb586e717580f/dyadic-certificates/IC-141-Rminus1-defect-3279): an optimal expression either uses only blocks ≤8192 or allows one large additive block to be peeled off, with its large child and outer multiplier individually in the 2.28 window. The older 2.28 recognition and the published families use their corresponding strict input thresholds without extrapolation. This benchmark imports their exact comparison and algorithm functions, not the R−1 corpus.

* **992** exact ordinary small-DP controls above 8192 through 10,000 agree with the 3.279 recognizer.
* **243** independently certified controls are from [S57's mixed product theorem](https://github.com/nazobayrak/Integer-Complexity/blob/a812259cc0996d3fd3837a1943a83e150507a582/research-tracks/ic-s57/README.md): all k,l=2 through 10 and r∈{0,2,4} have C(3^r(1+2·3^k)(1+4·3^l))=3(r+k+l)+8, and all 243 costs match.
* On the 40 pure three-linear sample placements and 120 linear sample placements the witnessed naive costs are exact. These finite checks neither rely on nor imply uniform stability. The published [Altman–Arias de Reyna stability theorem](https://arxiv.org/abs/2111.00671) distinguishes eventual stability from these fixed exponent checks.

Copy the [2.28 source](https://github.com/nazobayrak/Integer-Complexity/blob/371a6c8878b5b69620cd7a8aeb6ed2bfe72c813c/dyadic-certificates/IC-141-Rminus1-defect-228/replay.cjs) as defect228.cjs and the [3.279 source](https://github.com/nazobayrak/Integer-Complexity/blob/51c3ecbc01110344f308fc9a4eacb586e717580f/dyadic-certificates/IC-141-Rminus1-defect-3279/replay.cjs) as defect3279.cjs, then run:

    node replay.cjs | cmp - results.json

Result hashes are computed on exact target:capacity IDs. One complete Node 24 x64 run took 34.36 seconds including setup, reference controls and all windows. This is a coverage comparison, not a per-method or full-solver speed claim. At the dyadic trial 2k−1, the defect is kδ(2)−1 and this window directly covers only k≤39 (the exact inequality changes between 39 and 40); it can still screen low-defect descendants. No dyadic frontier claim is made here.

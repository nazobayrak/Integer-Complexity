# Exact charge thresholds for the formula census

The threshold cache preserved every label and decision of the [marked-atom screen](https://github.com/nazobayrak/Integer-Complexity/blob/9a76c179aef62876b33124208cbe488166306d18/arithmetic-trees/marked-atom-histogram-sieve/README.md) at trial budgets 607 and 608 for G=3^200−2^200. Median **census-only** elapsed time fell from 3.23 s to 2.33 s at 608 (1.38×); the proof thresholds and results did not change. No general solver or asymptotic speed claim.

## Exact transformation

Fix target N, trial budget B and cutoff M. An atom inventory has paid atom cost c and cubed product P. For counts a of unit and h of nonunit residual additions, the original affordability comparison is

    3^(B-c-a) P (M+1)^(3(a+h)) >= N^3 M^(3a) [2(M−1)]^(3h).

For negative exponent, move the power of 3 to the right. The resulting comparison is LP≥R with positive integers L,R depending on (c,a,h) but not on atom identity; this is equivalent to P≥ceil(R/L). Cache exact thresholds by that triple, scoped to a single (N,B,M) run. Exponent powers per atom also use a multiplication recurrence instead of new powers. This changes neither pruning direction nor enumeration order. A separate hoist evaluates the digit coefficient envelope once per full atom inventory, because that envelope is independent of (a,h). It reduced lookups but did not improve the median over threshold-only on this machine, so threshold-only is the preferred tested variant.

## Matched replay

Three sequential fresh Node v24.24.0 processes per mode and budget, reversing mode order for the second repetition; cloud AMD EPYC 9V74. setup excludes process startup. The census includes on-demand cache construction. Peak RSS is for the entire process, not isolated to the census phase. Raw runs are in metrics.jsonl; timings have host variability. The two corpora are trial-budget labels, not witnessed expressions: the known 607 exclusion is the earlier forest theorem, not a new conclusion of this pilot.

| Budget | Mode | Setup ms | Census ms | Oracle ms | Downstream screen ms | Peak RSS MiB |
|---|---|---:|---:|---:|---:|---:|
| 607 | Original | 2.30 | 1303.09 | 28.27 | 20.61 | 68.10 |
| 607 | Threshold | 1.70 | 989.80 | 33.99 | 27.54 | 68.39 |
| 607 | Threshold+hoist | 2.22 | 1088.76 | 37.12 | 15.61 | 68.62 |
| 608 | Original | 3.24 | 3227.89 | 24.66 | 992.56 | 137.46 |
| 608 | Threshold | 1.93 | 2332.03 | 22.67 | 981.86 | 138.51 |
| 608 | Threshold+hoist | 2.12 | 2552.86 | 25.32 | 1126.15 | 137.57 |

At 607 the cache has 1,640 misses over 1,223,514 charge comparisons; all three modes retain the same 80 labels after the old screen and the same 53 after the marked sieve. At 608 it has 2,227 misses over 2,989,186 comparisons; all modes retain the same 1,095 labels and the same 802 after the marked sieve. The original performs the full big-integer charge expression each time. Cache hits are integer comparisons, not fewer obligations. The hoist cuts coefficient lookups from 457,977 to 230,836 at 608. All hashes of complete initial, excluded and surviving label arrays match; the 608 output is also byte-identical to the pinned marked-atom artifact. Run `bash benchmark.sh && python summary.py`; only the timing columns and memory readings are naturally variable.

Threshold caching applies to any target using this charge inequality, but proof-preserving transfer does not imply a speedup when repeatedly changing targets in the dyadic divisor solver. A cache key or lifetime must include the target, budget, cutoff and charge rule. No new optimum, dyadic exponent, or external publication.

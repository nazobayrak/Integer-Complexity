# Projected and memoized residue-cost tables

The residue-cost screening stage for the 85 exact cofactor obligations in the [pinned three-two replay](https://github.com/nazobayrak/Integer-Complexity/blob/e9b855c093be4bdb504c55b90bac2c8558a88abe/arithmetic-trees/608-three-two-residue-cost/replay.js) at trial 608 for (N=3^{200}-2^{200}) keeps the same **five** surviving placements. This is a faster equivalent test for these obligations, not a new exclusion or a dyadic bound. The predecessor is on the ordinary literal-one positive formula model; there is no inference that (C(N)\ge609).

## Why the two changes preserve the test

Fix the assignment set (D) and output/cost functions (V(w),L(w)) for an independent weighted forest. Let (d_m(r)=\min\{L(w):w\in D,V(w)\equiv r\pmod m\}), with the empty minimum infinite. If (m\mid M), the fibers over (r\bmod m) partition into (M)-fibers, so (d_m(r)=\min_{R\equiv r\bmod m} d_M(R)). In particular, at any fixed target (Q) and available budget (B), passage modulo (M) implies passage modulo (m). Hence remove 27 in the presence of 243 and remove 64 in the presence of 128. Keep 125 even though it eliminates nothing on this corpus: it is not a divisor of either retained prime power. Different assignment domains (e.g. different cutoffs) invalidate the projection identity.

A subtree table is entirely determined by the base, coefficient at each node, independent exponent domain and leaf cutoff, plus the modulus. Its minimum costs do not depend on the target or on the budget queried later. The implementation fixes base 3, exponent horizon 202 inclusive and cutoff 45, and uses `modulus:coefficient(sorted-child-key,...)` as the memo key. Sorting is valid since the child operation is commutative multiplication; repetitions are retained as separate children and charged separately. No reuse of exponent variables is allowed. For a budget-truncated cache, the truncation must be included in the key or covered by its horizon. This transfers to an independent read-once residue screen with the same model, not directly to shared circuits or tables with differently restricted assignments.

## Replay

Retrieve the pinned `replay.js` above as `source.js`:
```sh
node capture.cjs source.js > obligations.json
for repeat in 1 2 3; do
  for m in $([ "$repeat" = 2 ] && echo 'memo project base' || echo 'base project memo'); do
    node --expose-gc bench.cjs obligations.json "$m" 21 || exit
  done
done
```
Capture runs the original census and observes each baseline modulus decision; the obligation ID includes the full placement tree, exact cofactor, spent exponent, and remaining room. On this slice there are 85 unique placements and 85 checks. Bench compares each retained modulus against the original decisions, compares all joint outcomes, and independently checks the entire projected arrays for both divisor pairs across all 85 obligations (170 identical arrays for each mode). Hashes of the matched obligations and the five survivors are in [results.json](results.json).

## Timing and memory

Node 24.24.0 x64, AMD EPYC 9V74 virtual host; three process medians, each from 21 repetitions with fresh maps and immediate reused-map replays. Setup is input decode and key construction. Peak RSS includes the common independent projection controls and runtime. Capture reruns the full census, which took 15.46 s once with instrumentation; it is deliberately outside the subroutine timings. No end-to-end speedup is claimed.

| Mode | Cold median ms | Warm median ms | Setup median ms | Peak process RSS range KiB | Queries | Convolutions |
|---|---:|---:|---:|---:|---:|---:|
| Five moduli | 80.04 | 76.21 | 1.79 | 61,288–61,960 | 425 | 3,070 |
| Project only | 73.00 | 69.33 | 4.87 | 54,564–54,924 | 255 | 1,842 |
| Project + memo | 35.80 | 12.85 | 1.64 | 64,544–64,916 | 255 | 1,002 |

Projection alone had variable timings and removes only 64,165 finite pair operations; together they reduce the operation count from 6,785,431 to 3,372,417. The memo retains 165 tables with 27,280 numeric slots; it has 837 hits in a cold corpus pass. The pilot is about 2.2× faster for this cold screen with higher process memory, but not a replacement for the surrounding census or proof verification.

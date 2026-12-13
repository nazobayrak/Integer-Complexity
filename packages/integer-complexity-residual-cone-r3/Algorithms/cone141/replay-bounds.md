# R3 power certificate replay

The complete defect-three catalogue theorem and regenerated K=282 tables
remain premises. R2 replay is unchanged.

* For every atom or heavy claim on n, the complementary proper factor
  costs at least two ones and has value at least two. Thus f ≤ floor(n/2).
  The smooth scanner needs only the union of these prefixes over all merged
  claims. The requested target alone need not dominate every row.
* For a proposed lower bound h and smaller summand a, a saving leaves
  r = h − 1 − C(a) ones. Reject that split immediately when r < 1 or
  M(r) < n − a. Equality still requires checking the complementary bound.
* Each residue maximum is nondecreasing in its budget. If budget b already
  allows n in that envelope, its inverse cannot improve b. Otherwise search
  from b + 1. Catalogue lookups use the first key of each 64-record block
  to select the only possible block, then compare the full key.

## Local measurements

Identical fresh certificates were accepted by the original R2 defect verifier
and both R3 smooth replays. Times include R3 loading and scanner setup,
excluding discovery and table preparation. The local residue generator
used GMP integers in the same recurrence because Boost headers were absent.

| k | unrestricted rows | original seconds | optimized seconds | atom checks | trials per version |
|---|---:|---:|---:|---:|---:|
| 80 | 1,771 | 2.41 | 1.17 | 8,178 | 3 (median) |
| 96 | 36,329 | 12.06 | 8.25 | 92,933 | 1 |

These are local timings, with no extrapolation to k=141. The temporary
atom file and sparse index add overhead when nearly all atoms are needed.

Run from this directory with Boost and GMP development headers installed.
Use a fresh repetition ID if the benchmark already exists.

```sh
make prepare-r3
python3 test_replay_bounds.py
for k in 80 96; do
    IC_R3_INDEX=defect python3 bench_r3.py r3heavy "$k" 1 --seconds 60 --states 300000 --replay defect
    stem=bench/r3heavy-$k-1
    python3 replay_r3.py "$stem.json" "$stem.lucas" "$(python3 -c "print(2**$k)")" "$((2*k))"
done
```

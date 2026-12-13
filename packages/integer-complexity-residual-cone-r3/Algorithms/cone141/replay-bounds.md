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

## Quotient descent in R3Heavy

Suppose the parent target is N with budget T. The scanner requires a
candidate (d,k) to satisfy d dividing N, 2d ≤ N, k ≤ T−2 and

    3^(2k) / d^6 ≤ 3^T / N^3.

After selecting the atom (f,c), write n = N/f and t = T−c. The growth
theorem gives f³ ≤ 3^c. Consequently

    3^t / n³ = (3^T / N³) (f³ / 3^c) ≤ 3^T / N³.

Every eligible child atom passes all four parent tests. Filtering the
complete parent list therefore gives the exact child list, including ties
and repeated factors. This argument applies along paid atom divisions.
Additive descent and general product splits start new scans. The proof
format is unchanged and replay still computes its own incidence lists.

## Heavy pairs

Under the existing defect-nine guard, once light atoms are excluded, a
surviving optimal proper product has exactly two heavy additive atoms.
Three would have total defect strictly above nine. Each heavy factor x
must cost at least floor(log₃(x³)) + 4. The strict inequality matters at
powers of three. A cheaper exact table entry rules out that factor, since
a subtree of an optimal expression is optimal.

For a pair (a,b) with current floors L and R, a saving requires
L + R ≤ h−1. The additive residue maximum for a at budget h−1−R must
reach a in every modulus, and likewise for b at budget h−1−L. Search
tests these endpoints directly. Replay independently raises the floors
by inverting the monotone residue tables, then checks unrestricted bounds
only if the interval remains nonempty. Conditional heavy floors never
become unconditional complexity claims.

Run `python3 test_quotient_bounds.py` after preparing the tables. It checks
2,773 quotient cases against complete small scans and 5,000 heavy pairs
against the original lower-bound rule.

### Search measurements

The K=282 fresh search used the defect scanner, 300,000 states, a
100-second solver limit and no inherited anchors. Counts exclude replay.

| k | Fresh scans | Reused scans | Heavy pairs screened / total |
|---|---:|---:|---:|
| 96 | 22,141 | 17,865 | 77,982 / 92,904 |
| 100 | 45,244 | 47,543 | 128,693 / 187,343 |

At k=96 the original search issued 40,006 scans. The proof JSON matched
the original byte for byte (SHA-256
`16570fe49bb82c9c03358fa907c77ac8b0e9da217e957bbd27ca541649bfc2d2`).
Local single-run search times were 14.89 s before and 7.20 s after.
Machine load varied and some verification work overlapped the runs.
Use the scan counts for a reproducible comparison.

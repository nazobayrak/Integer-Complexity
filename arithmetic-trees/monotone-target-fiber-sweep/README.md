# Two-pointer sweep for synchronized exact-target fibers

The [exact-target theorem](../exact-target-value-fiber-cut-rank/README.md) supplies both Pareto antichains by strict coordinatewise value growth. Apply the [canonical two-antichain sweep](../two-budget-interval-cut-rank/README.md#endpoint-formula-and-integral-minor) independently on each matching shared tuple and exact value pair. The interval and labeled-pair count are unchanged; ordered provenance is recoverable and the pilot's counts stay within JavaScript's safe integer range.

## Matched measurements

The 12 target queries from the [S67 fixture](https://github.com/nazobayrak/Integer-Complexity/tree/3d43491c4c335f9086e4c46ed057ad9dca445ad1/research-tracks/ic-s67) agree with direct enumeration. The 48 larger synthetic queries are exact positive expression fibers of 3^x·3^y and 2·3^x·3^y, with nonuniform state selection, shared exponent labels, differential caps, and some repeated provenance. Every interval, support rank and assignment count matches the binary-search baseline (2,610,772 assignments in all).

- Endpoint comparisons: **207,624 → 41,200**. Both versions use identical grouped profiles, rank bookkeeping and output.
- Maximum endpoint array length: 353 in either version, with one parent and one size cell per endpoint. Neither stores a dense compatibility matrix.
- Nine alternating order V8 measurements including grouping/sorting: **66 → 51 ms median**. Query-only medians **29 → 13 ms**; the setup dominates this corpus. This is not a benchmark of a low-defect solver or an inherited mixed-powers certificate.

    node replay.js | cmp - results.json
    node replay.js --timing

For a production query which lacks the antichain condition, use the exact generic fallback. The speed gain does not justify merging repeated-slot indices with the same residue, using only the maximum magnitude, or claiming a new dyadic exponent.

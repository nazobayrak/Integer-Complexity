# Two-pointer sweep for synchronized exact-target fibers

This pilot is an exact implementation refinement of the [fixed-value fiber theorem](https://github.com/nazobayrak/Integer-Complexity/tree/9e4e56609cd45d60073b090475f2c722fff043bd/arithmetic-trees/exact-target-value-fiber-cut-rank). Fix the exact shared tuple and local value on each side, not merely a congruence class. With private profiles strictly increasing in value under coordinatewise dominance, each exact-value fiber is a Pareto antichain. After sorting each fiber by increasing first coordinate, its second coordinate decreases.

For each successive left profile, the right compatibility interval is the intersection of a first-coordinate prefix and a second-coordinate suffix. The prefix's right endpoint can only move left because the left first coordinate rises. The suffix's left endpoint also can only move left because the left second coordinate falls. Walk both endpoints from the right, each moving at most the right fiber size, instead of binary searching twice per left row. Output exactly the old interval including an empty interval when its endpoints cross. Union-find still gives rank, and right-prefix multiplicities times left multiplicities give the number of labeled assignments. There is no state deletion; copies of the ordered provenance can be recovered from the intervals. Mathematically the sweep is linear in sorted profile counts, with almost-linear union-find; sorting and exact value grouping are separate. Counts in the pilot stay below JavaScript's safe integer range.

## Matched measurements

The 12 target queries from the [S67 fixture](https://github.com/nazobayrak/Integer-Complexity/tree/3d43491c4c335f9086e4c46ed057ad9dca445ad1/research-tracks/ic-s67) agree with direct enumeration. The 48 larger synthetic queries are exact positive expression fibers of 3^x·3^y and 2·3^x·3^y, with nonuniform state selection, shared exponent labels, differential caps, and some repeated provenance. Every interval, support rank and assignment count matches the binary-search baseline (2,610,772 assignments in all).

- Endpoint comparisons: **207,624 → 41,200**. Both versions use identical grouped profiles, rank bookkeeping and output.
- Maximum endpoint array length: 353 in either version, with one parent and one size cell per endpoint. Neither stores a dense compatibility matrix.
- Nine alternating order V8 measurements including grouping/sorting: **66 → 51 ms median**. Query-only medians **29 → 13 ms**; the setup dominates this corpus. This is not a benchmark of a low-defect solver or an inherited mixed-powers certificate.

    node replay.js | cmp - results.json
    node replay.js --timing

For a production query which lacks the antichain condition, use the exact generic fallback. The speed gain does not justify merging repeated-slot indices with the same residue, using only the maximum magnitude, or claiming a new dyadic exponent.

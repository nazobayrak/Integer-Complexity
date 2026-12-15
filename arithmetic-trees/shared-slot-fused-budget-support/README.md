# Reuse graded channel zero in the shared-exponent join

This is a matched optimization of the [one-shared-slot saturation replay](https://github.com/nazobayrak/Integer-Complexity/tree/1a45f28d273e0f47a3f747b57c1b5d5a86b9df48/arithmetic-trees/shared-slot-budget-saturation), not a witness-preserving quotient or a full solver improvement. It applies under exactly the earlier common-period, independent-private-slot and positive-template assumptions.

The old implementation first runs the two-channel private join at the least shared representative, then recomputes a separate channel-zero join to learn which private costs can coexist with the target residue when the shared slot gets the boost. Read those exact costs directly from channel zero of the first run instead. Channel-zero entries only have channel-zero children, so its possible cost/residue keys are identical to those from the independent no-boost run. For each resulting bucket of private costs sharing one maximal shared exponent e, any partial private cost above the maximum requested root cost is irrelevant because costs are nonnegative. Compile to that maximum, and check exact bucket-cost membership before computing a root product or sum. Keep the synchronized shared exponent fixed in each bucket and charge it once. The join still returns one attained maximum; other witnesses are not preserved.

## Matched benchmark and replay

    node replay.js | cmp - results.json
    node replay.js --timing

All 4,752 small and 16 larger synthetic queries matched both the prior algorithm and full allocation. The larger fixture uses the same moduli, target residues and budgets as the pinned saturation run. Across those 16 queries, pair visits fell from 394,101 to 342,911 and BigInt arithmetic updates from 76,563 to 67,200. The three nonempty mod-32 queries had the largest change: 205,542 to 157,575 pair visits. Empty-fiber queries were already skipped and showed no operation gain. Peak join map entries across slices stayed at 303; an extra root set stores at most one entry per exact allowed cost, and the prior independent support join is gone. That count describes logical tables, not process RSS.

Seven paired V8 blocks after warmup, five sweeps per block with alternating order: median end-to-end time including setup was 608 ms old and 528 ms fused. Median recorded setup was 15 ms old and 10 ms fused, at millisecond resolution. These timings cover fixed synthetic queries only; there is no claim about performance on the full arithmetic census or any new exclusion. This deterministic replay has no timing dependencies in its ordinary output. No transfer to literal-one or dyadic certificates is claimed.

# Put the exact spare-exponent envelope before residue tables

On the pinned six-two cohort, doing the [proved magnitude envelope](https://github.com/nazobayrak/Integer-Complexity/blob/81903f0084becbf5044e8105f340c4f57fdcd419/arithmetic-trees/608-six-two-exact-spare-exponent-envelope/README.md) before the more expensive residue tests preserved every outcome and reduced the matched scan median from **30.47 to 15.31 ms**. This is a scheduling comparison, not a new exclusion, dyadic endpoint, or full-solver timing.

The schedules have the same conditions and short-circuit only on failure: five independent moduli, the exact normalized envelope, and the two joint moduli applied to any remaining candidate. They differ only in whether the envelope comes before or after the five independent tests. It is safe to change order because all conditions are necessary on the same cofactor and the same remaining exponent budget. The envelope-first schedule evaluates it 1,162 times rather than 88, but takes **168** modulus queries instead of **2,168** and builds 322 rather than 893 memoized tree tables. If a future slice rarely fails the envelope, this measured improvement need not transfer.

Capture replays the pinned full census, verifying all 1,138 exact residual assignment IDs, the 30 labels, and 64 predecessor residue passes. The standalone timing includes 24 separately labelled positive controls made from the attained maximum of selected normalized forests. Both schedules reject every real row and accept all 24 controls; the full combined input and output IDs are hashed. These controls check the relaxed model, not an expression for the original target.

Copy the [pinned six-two replay](https://github.com/nazobayrak/Integer-Complexity/blob/81903f0084becbf5044e8105f340c4f57fdcd419/arithmetic-trees/608-six-two-exact-spare-exponent-envelope/replay.js) as source.js:

    node replay.cjs capture > obligations.json
    for j in 1 2 3; do node --expose-gc replay.cjs check; done

Node 24.24.0; three separate processes, median of 17 alternating timings per order in each process, with fresh evaluator/cache each time. The median separate input/setup time was 17.93 ms. Peak RSS for the combined comparison processes was 176,708–180,328 KiB; this is not an isolated estimate for either schedule. The scan timers exclude the full census and input setup, and include rebuilding the evaluator and its power table.

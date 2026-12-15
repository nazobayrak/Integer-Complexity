# Join exact prefix phases before carry and magnitude checks

This merges three existing tools: the [prefix carry fiber](https://github.com/nazobayrak/Integer-Complexity/blob/dfb4320808028bd9dda198892e6644d99cc9ff11/arithmetic-trees/ternary-prefix-carry-fiber/README.md), [S64 residue joins](https://github.com/nazobayrak/Integer-Complexity/blob/c0d4f529c694a530013cbe0a7666123e7d8fae58/research-tracks/ic-s64/README.md), and the [linear magnitude fold](https://github.com/nazobayrak/Integer-Complexity/blob/117ffc39fec95580844a23caadd4d0229f4e99e1/arithmetic-trees/linear-read-once-vertex-fold/README.md). It optimizes an exact fixed-scope screen, not the entire solver. No paper-to-runtime transfer or new exclusion is claimed.

## Exact equivalence

Partition each exponent slot into singleton values below H and an overflow interval beginning at max(H,lower_i). Representative exponents determine the actual residue mod m=3^H and give the least cost of the cell. For a binary top gate with disjoint slot sets, enumerate left and right phases individually and group the right records by exact residue. Check summed least cost before checking the concatenated phase ID. For sums the required right residue is t−a mod m. For products solve az=t mod m using g=gcd(a,m): none if g does not divide t, otherwise z=(a/g)^(-1)(t/g) mod (m/g), with the obvious all-residue interpretation when m/g=1. This enumerates the same admissible phase IDs as the full joint modulus test, including nonunits.

Run the existing exact low-prefix subtraction/digit-mass check on each joined phase. Within that phase the variables below H are frozen, and an overflow variable can absorb any spare exponent unit. The previous positive polynomial simplex theorem therefore computes the exact magnitude maximum within that phase. Use the linear fold for globally read-once shapes and ordinary vertex re-evaluation when a slot repeats within either side. A slot shared across the top decomposition is **not supported** by this join without a separate equality boundary. A passing upper bound is not an arithmetic expression.

## Matched results

- **Real:** 44 row/prefix pairs from all 11 pinned eight-two assignments, at H=3,4,5,6. Full enumeration visits 60,262 phase vectors. The join generates 3,720 local vectors and makes 459 bucket queries, testing the same four matching phase IDs. All four fail the carry test. No real record reaches the fold, so the real speed gain is from the join, not the fold.
- **Synthetic:** 240 row/prefix pairs, including nonunit factors, nonunit sums, repeated-slot fallbacks, and attainable controls. All 326 matching prefix IDs, 240 carry-surviving IDs with exact maxima, and 237 final still-possible IDs match. The joined method did 182 linear folds and 94 fallback vertex evaluations, versus 425 individual vertex evaluations on the raw path.
- **Timing:** Seven alternating-order local V8 blocks after warmup. For a real sweep the medians were 536 vs 11 ms; for six synthetic sweeps, 24 vs 22 ms. Shared experiment setup 14 ms, excluded from timing; constructing the right buckets and residue queries is included. Real peak stored right-phase records 21, synthetic 4, plus a map from observed left residues to lists of bucket references. The baseline streams the raw phase product and does not store separate bucket tables. No heap, full-census, or standalone modulus-81 speed claim. At H≥4 on these real controls the old residue screen already rejects every row.
 
    node replay.js | cmp - results.json

Measurements print on stderr; deterministic audit counts print on stdout. Every stage compares sorted full phase IDs, not only survivor counts.

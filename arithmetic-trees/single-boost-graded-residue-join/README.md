# Single-boost graded join for exact joint residue maxima

This improves the evaluation of fixed **read-once exponent templates**, not the global search over expression trees. It combines the [integral phase-cell vertex theorem](https://github.com/nazobayrak/Integer-Complexity/blob/d31f48c1ffb0a92c0602843fbcc14f7b085813fa/arithmetic-trees/residue-conditioned-vertex-envelope/README.md), the [read-once magnitude fold](https://github.com/nazobayrak/Integer-Complexity/blob/117ffc39fec95580844a23caadd4d0229f4e99e1/arithmetic-trees/linear-read-once-vertex-fold/README.md), and a graded residue join. It neither substitutes CRT projections for the joint residue nor invokes an arithmetic tensor geometry lower bound.

## Exact recurrence

A slot phase consists of a least allowed exponent and either no successors (preperiod) or successors spaced by the common orbit period. For every admissible phase tuple, nonnegative coefficients make the value convex on the integral common-period simplex; the maximum in that residue cell uses the minima in all slots except possibly one. We can therefore compute the exact maximum with just two channels at each node: (`0`) exactly zero slots above their phase minima, and (`1`) exactly one. At a leaf place the actual base powers with their exact exponent costs in channel 0 for minima and channel 1 for periodic successors. Constants have cost zero and only channel 0. Store the maximum attainable value for each **(actual exponent sum, joint residue, channel)**, including a separate missing-state marker. Join by the node operation, adding costs and channel flags; discard flag sum 2 and out-of-budget states. A fixed parent target allows filtering destinations at the root.

Both child states can be independently realized, since the slot sets are disjoint. The node operations are monotone on nonnegative integers, and the parent cost, residue and flag depend only on those state keys. Thus replacing each state by its maximum preserves the best at every parent key, by induction. The winning root entry across all allowed costs and both channels is attainable. The simplex argument says no unrestricted allocation in that residue is larger. No gain is claimed for enumerating all witnesses. For a repeated exponent, use the full synchronized vertex fallback: the checker rejects repeated slots. Independently restricted slot caps or differing phase periods are not covered by the simplex step.

## Matched replay

    node replay.js | cmp - results.json
    node replay.js --timing

The input includes all 11 final eight-two placement rows (in order, with their pinned tree, budget and placement metadata) from the read-once magnitude fold. For each, compare the **same target and joint modulus** under exhaustive budget-feasible phase tuples plus the old linear magnitude fold, vs. the two-channel join. All 33 exact maxima agree; 22 fibers are empty and all 33 rows exclude the target. These placements were already closed. Independently brute-force 1,246 small controls (including nonunit sums, periods with a preperiod, and mixed composite moduli), and reject a repeated-slot control.

| Joint modulus | Phase tuples visited | Join pairs visited | Enumeration median | Join median |
|---|---:|---:|---:|---:|
| 18 | 99 | 110,489 | <2 ms | 52 ms |
| 32 | 2,883,584 | 758,523 | 8,769 ms | 243 ms |
| 40 | 45,056 | 786,461 | 154 ms | 265 ms |

Three local V8 trials; order alternates within fixed rows and setup (0–2 ms for all 33 queries per trial) is shared. The join did 530,070 BigInt additions or multiplications; the baseline did 54,280 inside magnitude folds, plus modular tree evaluation even on nonmatching tuples. The **maximum live join-map footprint was 3,172 entries**, counting parent outputs before dropping child states and excluding immutable inputs and engine overhead; the enumeration instead streams tuples with O(slots + tree depth) working entries. Use the join when the phase product is large enough, not as a blanket replacement. These are scoped timings against exhaustive phase tuple enumeration, not against a specialized placement replay, all integer-complexity solvers, or the full census. No new exponent or lower bound.

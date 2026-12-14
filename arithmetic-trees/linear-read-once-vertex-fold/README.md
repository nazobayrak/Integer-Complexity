# Linear read-once magnitude fold for a fixed exponent cell

This benchmark optimizes **evaluation of an already admissible cell**, not S64's phase join and not the entire census. It also works for independent-slot positive trees with nonunit addition. No new arithmetic exclusion is claimed.

## Exact recurrence

At each node store (V,D): its base value and its largest increase when at most one eligible exponent slot in that subtree receives its prescribed boost. For a leaf use (base,boost) (zero boost when frozen), and for a constant use (constant,0). The binary recurrences are

- +: (V1+V2, max(D1,D2));
- ×: (V1 V2, max(D1 V2,V1 D2)).

The child slot sets must be disjoint. A single boost alters at most one child; all other children keep their baseline values. Nonnegative values make both recurrences monotone. By induction the exact best value is V+D. With common-period residue cells, the simplex vertex lemma supplies the boost x_i(b^(pT)-1) to any unfrozen slot, where T is the available number of periods, while frozen preperiod slots have boost zero. The same fold handles the unrestricted simplex (p=1). This replaces one full tree traversal per vertex by one postorder pass: O(tree size) arithmetic operations instead of O(tree size × eligible slots). It does not handle repeated occurrences of a shared slot, since that boost can affect both children. Use the exact phase-vertex fallback in that case.

## Matched benchmark

[Eight-two replay and scoped classification](https://github.com/nazobayrak/Integer-Complexity/tree/5ac99f7411c74cb6cda50ffe6310ddd68b911a55/arithmetic-trees/608-eight-two-envelope); [previous residue-conditioned vertex theorem](https://github.com/nazobayrak/Integer-Complexity/blob/d31f48c1ffb0a92c0602843fbcc14f7b085813fa/arithmetic-trees/residue-conditioned-vertex-envelope/README.md). Exact placement metadata (partition, nested shapes, atom placements, cofactor, spent budget) is embedded in replay.js. extract.js is the pinned eight-two replay instrumented to emit all 11 final obligation records. No records were skipped or selected by outcome.

| Inputs | Vertex reevaluation arithmetic ops | Fold ops | Vertex median | Fold median |
|---|---:|---:|---:|---:|
| 11 matched budget-608 assignments | 2310 | 737 | 160 ms | 60 ms |
| 200 synthetic read-once trees, including nonunit sums and frozen slots | 906536 | 64632 | 1848 ms | 162 ms |

All 211 exact maxima agreed; all 11 real maxima also matched the inherited closed-form maximum and stayed below their target. Operations count BigInt additions and multiplications inside evaluation, including identity folds; comparisons are not counted. Timings are local V8 medians of seven alternating-order blocks after warmup, 512 sweeps per real block and 16 per synthetic block, with shared compilation/boost setup 12 ms (excluded from both timed paths); no speed comparison against the specialized closed form. Both methods share O(tree size) immutable input and O(slot count) baseline/boost vectors. Vertex reevaluation mutates and restores one input slot per pass, using O(depth) live recursive scalar accumulators. The fold uses O(depth) live recursive pairs and no all-vertices array. Heap/GC measurements were not collected.

    node extract.js
    node replay.js

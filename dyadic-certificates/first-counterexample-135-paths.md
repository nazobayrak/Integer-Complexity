# Smallest pure counterexample: k=135, unit exterior, targeted path certificates
This is a continuation of DAG v10 and the Drive first-counterexample and divisor-DAG notes. The prior project reports C(2^k)=2k through k=134; these large anchor certificates were not replayed in this session. The new local bounds below are anchor-free, depending on the established complete defect-three catalogue theorem and the exact integer growth and additive-width recurrences.

## New verified local progress
Let B=2^135−1. If the first counterexample has a unit root, then C_times(B) must be at most 268. A flattened optimal product has additive-root atoms, each paid for separately. V10's proposal-only disjoint-group relaxation at goal 267 left two two-atom paths; the historical proposal bounds gave 266 for each. We targeted these paths directly with the v8 exact decision engine, then independently replayed the negative proof shard.

| Two-atom path (small factor, large factor) | Exact small C_+ | Verified large C_+ lower | Path lower |
|---|---:|---:|---:|
| 722641, 60273556255291525561533250606132687 |42|226|268|
| 348031, 125150181925978212640000315349110657 |40|229|269|

Both products equal B. Thus both exceptional paths are eliminated at goal 267 (and 268). The second is eliminated even at the true unit-root goal 269. The first remains open at 269: rejection of additive budget 226 for its large atom returned UNKNOWN, not a construction. The two statements are about the specified flattened atom partitions, not arbitrary multiplicative groupings. No improvement in the certified global product distance is claimed. The other v10 path/group proposals are not verified merely by these checks.

## Independent replay and provenance
`../dag8/search11.py` generated a 312-claim proof shard, including six heavy-graph claims; it did not use the archival proposal table or anchors. `../dag8/replay11.py` is the v8 independent replay with a separate standalone-target branch. It checks prime coverage, exact factor products, complete low-defect catalogue eligibility via a separate native linear scan, exact sum widths, and heavy factor pairs. Replay output: 53 Lucas proofs in the existing witness set, six primes required, 310 linear scan targets, 662 raw hits; 1,070 additive checks, 519 eligible atom checks, 498 heavy pair checks. All completed. `smallcheck11.py` regenerates the exact two-million-entry complexity table and checks every additive split of each small factor, plus the two target factorizations. The table algorithm starts with the unit-sum upper bound and all products of smaller integers, and enumerates all sums capable of improving the current upper bound using the exact maximum achievable value M(t). Induction proves exactness; both small factors have the same unrestricted and additive-root complexity.

## Reproduce
Python 3, GNU C++17, GNU factor, Boost, GMP development headers.
From Algorithms/dag11:
```
python ../dag8/replay11.py target11.json
python smallcheck11.py
# Optional regenerate (search returns UNKNOWN for some queries; results may depend on factoring timeout):
python ../dag8/search11.py target11-regenerated.json
```
The bundled earlier DAG v10 includes many prior scripts/logs; they are retained for dependency reproducibility, not independently re-audited here. No literature-priority claim is made.

## Next direction: overlapping-group integer cover
For a flattened path f_1,...,f_r let x_i be the actual atom costs and b_i their verified additive-root bounds. For every proper nonempty S, let L_S be a verified unrestricted bound on the product of f_i in S. Then x_i>=b_i and sum_{i in S}x_i>=L_S. Disjoint-group DP from v10 is a valid but not complete relaxation. For any nonnegative rational multipliers alpha_S with sum_{S containing i} alpha_S <= 1, one gets the overlapping certificate sum x_i >= sum b_i + ceil(sum alpha_S max(0,L_S-sum_{i in S}b_i)). This follows by charging the nonnegative excesses x_i-b_i at most once. For example three pair excess demands of 1 yield total excess at least 2 with multiplier 1/2 each, whereas disjoint packing gives only 1. For r>=3 this can strengthen group-cut planning; it cannot improve either two-atom path without new individual bounds. This is a proved elementary relaxation, but no new global product bound was computed using it here. For r<=10 exact integer feasibility under the remaining budget can also be checked by enumerating weak compositions of the slack, with pruning on all subset deficits.

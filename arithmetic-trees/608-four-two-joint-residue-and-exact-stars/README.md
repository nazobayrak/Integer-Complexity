# Joint residue tables and exact closure of the 608 four-two slice

For N=3^200−2^200 at trial cost 608, all **15** labels in this disjoint slice are excluded: exactly four atoms of value two, no nonunit residual additions, at most eight unit additions, and at most three other nonternary atoms. This proves nothing about the remaining 608 labels or C(2^k); the global lower bound C(N)≥608 is unchanged.

## A general joint residue test

Given independent exponent slots and their allowed domains, a subtree residue table stores its minimum exponent sum per residue. For coprime m₁,m₂, the single table modulo m₁m₂ stores the minimum cost of achieving the two residues **with one assignment**. The usual positive-tree min-plus convolution over residue multiplication, followed by rotation by +1 at an additive node, is exact for this relaxed model. This follows by induction: compatible child residues determine the output residue, and independent child exponents allow their minimum costs to be added. The CRT identifies the stored residue with the simultaneous residue pair. A shared exponent or circuit reuse invalidates the independence step unless it is represented in the state.

Two individually passing tests need not pass jointly. With F=1+3^w and w∈{0,1}, target 164 passes mod 32 via F=4 and mod 27 via F=2, but neither assignment has the target residue mod 864. No leaf cutoff is used in this small counterexample. If one modulus divides another, its residue-cost minimum is the projection of the latter table; in this test 864 divides 3456, so latter passage implies former passage. We test the smaller modulus first without claiming an unconditional speed increase. Positivity, the exact independent-slot domains, and the same exponent horizon are essential when transferring the screen to a normalized literal-one formula for any target including a power of two. It is a necessary filter for original expressions, not a positive witness or a dyadic exclusion here.

## Exact matched replay

Rerun the [pinned three-two source](https://github.com/nazobayrak/Integer-Complexity/tree/e9b855c093be4bdb504c55b90bac2c8558a88abe/arithmetic-trees/608-three-two-residue-cost): the earlier eight-label census matches 54,019 placements, 85 child-divisor passes, and five independent-residue survivors before the new slice. The separate [S52 result](https://github.com/nazobayrak/Integer-Complexity/tree/main/research-tracks/ic-s52) treats those three-two placements, not these. This replay adds 112 small brute-force residue-array controls across the seven moduli. Residue memoization keys are fixed-coefficient subtree signatures with multiplicity and modulus, independent of target and residual budget.

| Stage on the four-two slice | Placements |
|---|---:|
| Exact eligible placements across 178 shapes | 148,645 |
| Ternary digit bound | 3,285 |
| Joint top singleton divisibility | 2,741 |
| Cofactor digit bound | 1,548 |
| Nested valuation | 1,177 |
| Joint nested-child divisor relaxation | 276 |
| Existing five independent residue tests | 13 |
| Joint residue mod 864, then 3456 | 13 |
| Exact smaller-star factor inversion | **0** |

The independent residues leave one label; neither joint modulus gives a marginal exclusion on this corpus. For that one label the exact placement IDs give three [4,2,2], five [5,3], and five [6,2] shapes, each with residual exponent budget 197 and no external factor. Choose a forced smaller additive star of value 1+c·3^u∏(1+3^v), with the number of singleton children fixed. All singleton coefficients in the chosen stars are 1, so every v≥4 from cutoff 45, and equal-coefficient slots can be put in weakly increasing order. Giving one block the entire remaining budget is a safe relaxation. If a top factor has no exact divisor hit then the placement is impossible. When two identical block types each have only one candidate F, they require F²|N, not just F|N.

* The [4,2,2] cases require two (c=1, one-child) stars. Their 18,915-element list has exactly the one divisor 6565, and its square does not divide N.
* The [5,3] cases require a two-child star with c=4 or c=8. Each ordered-exponent search checks 585,200 possibilities and finds no divisor.
* The [6,2] cases require a one-child star with c=8. Its 18,915 candidates give no divisor.

No positive modular pass is used as a witness. The results record all 13 complete placement IDs both before and at exact exclusion. Run:

    node replay.js | cmp - results.json

# Nested valuation with one or two even atoms

This exact subset replay removes **nine** of sixteen tested resource labels for trial 608 of N=3^200−2^200. It starts from the 792 labels left by the [marked-spectrum and all-odd programs](https://github.com/nazobayrak/Integer-Complexity/blob/4af21aeb6c6b9130d9c7dae3af20123c0c8a3035/integer-complexity/608-all-odd-atom-lane/README.md). All untouched labels are retained. The union leaves 783, not an exclusion of budget 608. No result for C(2^k) is claimed.

## Structural rule

For a positive read-once formula representing an odd target N, flatten its top multiplication. Strip the external odd multiplier E, and divide off any singleton additive factors together; these are exact divisions of the same cofactor. Suppose one additive-root block is left, with value Q=1+Y. If B is the literal product at the top of Y, r is the number of its singleton additive factors, and t is an upper bound on the number of even literal occurrences available to those factors, then

    v2(Q−1) >= v2(B)+max(0,r−t).

An odd-plus-odd factor is even; a lost even factor must spend at least one of the t occurrence slots. Disjoint subtrees make these spends disjoint. Other factors contribute nonnegative valuation. Thus any complete known B and chosen factors must also divide the same residual child Y jointly. The replay uses only its power-of-two part B_2 and the necessary singleton divisibility conditions, so it conservatively retains rather than guessing unknown powers of three. The [S45 sharpness control](https://github.com/nazobayrak/Integer-Complexity/blob/38a0b0663d5d1e080e3f1e511e28391fb78970d7/research-tracks/ic-s45/README.md) shows that the loss of one per even occurrence is best possible in general. This is a structural rule for positive independent trees, not valid by mere substitution in circuits with repeated reused outputs. Transfer to an even dyadic target would require different top parity and valuation conditions; it is not made here.

Each normalized singleton is 1+c·3^j with c determined by its occurrence placement. Use the full allowed range 0≤j≤floor(608/3), since each pure ternary factor represented in the normalized formula has its exact cost 3j. Only singleton values >45 are eligible. At the top, product of all such factors must divide N/E. At the nested root they must divide (Q−1)/B_2 jointly; independent divisibility is not sufficient. We also apply the exact cofactor digit ceiling after dropping the associated terms of factors removed at the top, and after taking the right child of a unit root. If several nested factors remain, we use just the cofactor digit ceiling and do not apply a fictitious Q−1 subtraction.

## Checked scope and replay

Every stable resource label under test has one or two 2-atoms, no nonunit addition, at most seven unit additions, and at most three other nonternary atom occurrences. The selection is applied to the full input census, not a success-picked collection. Exhaust exact unit forests and inventory placements with simultaneous outside divisibility and top block parity. Of 101 shape choices and 16,969 eligible placements, 344 reach the target digit sum of 291, 329 pass the joint top-factor test, 157 pass the cofactor digit check, 94 pass the nested valuation when applicable, and 17 pass the final relaxed nested divisor test. All 17 concern the still-unseparated multiple-nested-factor route. Nine labels are entirely excluded; seven have surviving placements. Results retain exact input labels and sample surviving masks. Counts are per placement and stage, not a percentage of all possible formulas. No timings or proof priority claims.

    node replay.js | cmp - results.json

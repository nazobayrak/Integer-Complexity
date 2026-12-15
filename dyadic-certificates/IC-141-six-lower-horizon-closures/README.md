# Six lower-horizon R−2 product closures at exponent 141

At trial 259, the [exact census after six earlier closures](https://github.com/nazobayrak/Integer-Complexity/blob/3c53ab86210d4e900d8ca8b93b3473ece9a52d7a/dyadic-certificates/IC-141-fourteen-root-light-census/README.md) has 14 open products. This packet closes the six with the largest smaller factors. It recomputes the parent allocations from exact residue maxima, so it does not rely on the old complementary-budget caps. These are candidate allocations, not formula witnesses.

| Smaller product factor (root ID) | Complement | Parent allocations of smaller factor | Complement cap excluded | Exact rows |
|---:|---:|---|---:|---:|
| 4664509977443441 | 1185749160375801915617199 | 102, 103, 104, 105 | 157 | 73 |
| 13993529932330323 | 395249720125267305205733 | 105, 106, 107, 108 | 154 | 43 |
| 32651569842104087 | 169392737196543130802457 | 107, 108, 109, 110 | 152 | 109 |
| 97954709526312261 | 56464245732181043600819 | 110, 111, 112, 113 | 149 | 68 |
| 918908465556357877 | 6019031270943156932067 | 116, 117, 118, 119, 120 | 143 | 269 |
| 2756725396669073631 | 2006343756981052310689 | 119, 120, 121, 122, 123 | 140 | 170 |

For each row, the factor divides R−2 exactly. Any formula with a product at that split and at most 259 ones can allocate its available budget exactly to 259 using at-most child budgets. Every surviving allocation gives the complement at most the recorded cap. The replay rules out all complement root splits, using exact small complexity, the scalar maximum and nine exact residue-envelope maxima; the inclusive additive cap covers all possible smaller summands. It verifies all proper divisors from complete factorizations and recursive Lucas primality witnesses. It only uses earlier rows after independently replaying them in the listed order. No row imports from other packets. The existing census is used only to identify and count the outstanding parent roots.

Thus **8 of the 14 parent products remain**, with smaller factors 3, 7, 21, 197, 591, 1379, 1733, 12131. This is not a closure of R−2 or exponent 141. The verified dyadic prefix still ends at 140.

## Exact replay

Save the [pinned GMP builder](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp in this directory with replay.py and the six JSON packs. Run:

```sh
g++ -O3 bound.cpp -lgmpxx -lgmp -o bound
for m in 64 81 125 128 169 243 256 343 625; do ./bound "$m" 160 0 > "m$m"; done
sha256sum -c tables.sha256
for f in 4664509977443441 13993529932330323 32651569842104087 97954709526312261 918908465556357877 2756725396669073631; do
  python replay.py verify 64,81,125,128,169,243,256,343,625 "$f"
done
```

Mode 0 computes the unpruned exact recurrence. Table entries are maxima among formulas using at most the budget in a single residue class, with zero denoting an absent positive value. For parent capacities above the table horizon, the replay uses only scalar growth; it asserts that all survivors are within the table horizon on both sides. Verifier mode does no factor discovery. The local replay contains **732** exact closure rows across the six packs, counting a repeated row separately if it is proved independently in more than one pack.

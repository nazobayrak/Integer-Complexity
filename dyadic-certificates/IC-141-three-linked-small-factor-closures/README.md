# Three linked small-factor products closed at exponent 141

At $R-2$, where $R=((2^{141}-1)/7-1)/72$, the [latest exact packet](https://github.com/nazobayrak/Integer-Complexity/blob/8bf0e1b0b8cc186ce0caa4ca5fbc6474fa4891fe/dyadic-certificates/IC-141-six-lower-horizon-closures/README.md) left eight product roots at trial 259. This packet closes roots **197, 591, and 1379**, leaving **five: 3, 7, 21, 1733 and 12131**. Exponent 141 is still open; 140 remains the highest fully verified exponent.

| Divisor of R−2 naming the target | Complementary integer | Excluded trial budget | Verified lower bound | New local proof rows |
|---:|---:|---:|---:|---:|
| 1024203 | 5400236856675982103350940024153053 | 216 | 217 | 3 |
| 341401 | 16200710570027946310052820072459159 | 219 | 220 | 0 |
| 1379 | 4010833059694061565045933883653103221 | 236 | 237 | 47 |
| 591 | 9358610472619476985107179061857240849 | 239 | 240 | 115 |
| 197 | 28075831417858430955321537185571722547 | 242 | 243 | 84 |

For the three top-level products, recomputed parent allocations for the smaller factor are 17–20, 20–23, and 23–26, respectively. Their maximum complementary budgets are 242, 239 and 236. The new replay checks all complete proper-product factorizations using recursive Lucas certificates, all additive small IDs under the scalar cap, and all budget allocations with exact at-most residue maxima. The **249** new local proof rows replay before the final imported-bound checks. All nine mode-2 residue tables at horizon 258 were byte-identical to independent unpruned mode-0 generation.

## Exact dependency sequence

Replay the [six lower-horizon closure packs](https://github.com/nazobayrak/Integer-Complexity/tree/8bf0e1b0b8cc186ce0caa4ca5fbc6474fa4891fe/dyadic-certificates/IC-141-six-lower-horizon-closures/) and put the six pack JSONs under `old/`. This supplies their already checked target/budget rows. Additionally replay these exact imports:

- [Factor-2389807 proof](https://github.com/nazobayrak/Integer-Complexity/tree/bc27a696d70f00826dd52b9237797c43bb7f8e68/dyadic-certificates/IC-141-factor2389807-closed): $C(2314387224289706615721831438922737)\ge217$ and $C(771462408096568871907277146307579)\ge214$ (the latter specifically excludes budget 213).
- [Factor-4137 proof](https://github.com/nazobayrak/Integer-Complexity/blob/6d00a3a42ffefa7ce7b0ebe9242211ba02bdbaae/dyadic-certificates/IC-141-factor4137-closed/README.md): $C(1336944353231353855015311294551034407)\ge234$.

The new certificates use those imports in this order: target 1024203 first, then 341401, then 1379, 591, and 197. For example, the final product in target 1024203 has smaller factor 7 and child **exactly** the verified factor-7169421 complement; its demanded capacity is 210. The factor-341401 target then has only the products with smaller factors 3, 7, and 21, whose three children were proved in this replay or in the two older certificates. The final factor-197 target can in turn use the now-verified factor-1379 and factor-591 complements at their matched capacities. No cyclic lower-bound imports.

## Replay command

Save the [pinned GMP exact table builder](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp here. After checking the dependencies above, run the five targets in the listed order:

```sh
set -e
g++ -O3 bound.cpp -lgmpxx -lgmp -o bound
for m in 64 81 125 128 169 243 256 343 625; do ./bound "$m" 258 0 > "m$m"; done
sha256sum -c tables.sha256
for f in 1024203 341401 1379 591 197; do
  python verify.py verify-imports 64,81,125,128,169,243,256,343,625 "$f"
done
```

Verify mode performs no factor discovery. Its first local check reproduces each saved frontier with only the six lower-horizon packets, then separately applies the listed final imports. A supplied import is a lower bound on the exact matching integer, not an instruction to accept any matching residue or shape.

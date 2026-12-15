# Narrow the inner R−2 factor-3 and factor-21 frontiers

Let N=R−2=5530938789318110898198342825557629341759 with R=((2^141−1)/7−1)/72. The [five-parent frontier](https://github.com/nazobayrak/Integer-Complexity/blob/99acd0e25c2d51068f6f49527007407d740a39c8/dyadic-certificates/IC-141-three-linked-small-factor-closures/README.md) leaves parent product IDs 3,7,21,1733,12131 at budget 259. This work reduces the exact lists inside only the complementary children of 3 and 21. **All five parent IDs still remain open.** Exponent 140 is still the fully certified prefix endpoint.

| Parent divisor | Complement | Complement cap | Remaining smaller addend IDs | Remaining smaller factor IDs |
|---:|---:|---:|---|---|
| 3 | 1843646263106036966066114275185876447253 | 256 | 1, 2, 3, 4 | 7, 1733, 12131 |
| 21 | 263378037586576709438016325026553778179 | 250 | 1, 2, 3, 4 | 1733 |

For N/3 the nine-table matched starting lists were additive 1–10 and products 7,1733,12131,341401,8083595790909483253. Exact mod 729 independently rules out +8,+9,+10 at the complementary caps 250,250,249; mod 512 alone ruled out none of them. For example, +9 leaves residue 721 and its exact at-most-250 maximum in that residue is 1763973684368737356447083578594697791750, below (N/3)−9. A probe for mod 512 is therefore unnecessary for this whole saved certificate; removing it reproduced both lists and every closure row. No timing claim.

The 63 retained certificate rows for the N/3 child close +5,+6,+7 and products 341401 and 8083595790909483253. The latter products are closed by exact child lower bounds 219 at 5400236856675982103350940024153053 and 134 at 228072544792421988001. The N/21 child has one retained certificate row, excluding +6 by proving C(263378037586576709438016325026553778173)≥246. Surviving slots are candidates, not formulas. Unused exploratory rows are omitted, and no ordinary chat's independent N/7, N/1733 or N/12131 tasks were replaced.

## Calculation and dependencies

Rows include complete factorizations with recursive Lucas witnesses, inclusive additive caps, verified exact small costs through 1,000, and exact residue maxima for all possible cost allocations. Specific matching lower bounds are listed in imports3.json and imports21.json; the verifier checks the new rows relative to those earlier proofs. Source tags refer to the following pinned verified packets. The numerical targets and lower bounds, not names or residues, govern all transfers.

- Tags three-linked-* and pack197.json refer to the [three linked closures](https://github.com/nazobayrak/Integer-Complexity/tree/99acd0e25c2d51068f6f49527007407d740a39c8/dyadic-certificates/IC-141-three-linked-small-factor-closures).
- Tag packmore2_0.json refers to pack.json in the [factor-2389807 closure](https://github.com/nazobayrak/Integer-Complexity/tree/bc27a696d70f00826dd52b9237797c43bb7f8e68/dyadic-certificates/IC-141-factor2389807-closed).
- Tag packmore3_0.json refers to the embedded pack in the [factor-4137 closure](https://github.com/nazobayrak/Integer-Complexity/blob/6d00a3a42ffefa7ce7b0ebe9242211ba02bdbaae/dyadic-certificates/IC-141-factor4137-closed/README.md).
- Tags pack13993529932330323.json, pack32651569842104087.json and pack2756725396669073631.json refer to the [six lower-horizon closures](https://github.com/nazobayrak/Integer-Complexity/tree/8bf0e1b0b8cc186ce0caa4ca5fbc6474fa4891fe/dyadic-certificates/IC-141-six-lower-horizon-closures).
- Tag packmore1_0.json refers to the embedded pack165389807681234219.json in the [large sibling closures](https://github.com/nazobayrak/Integer-Complexity/blob/9adb7ffeabae4fd35a86de1e67d88c5db486ea03/dyadic-certificates/IC-141-large-prime-sibling-closures/README.md).
- Tag packmore0_4.json refers to the embedded pack169755511609099148313.json in the [six child-reuse closures](https://github.com/nazobayrak/Integer-Complexity/blob/07044548a9ecbdaa4d7ac2a1149ba22b58914a4a/dyadic-certificates/IC-141-six-child-reuse-closures/README.md).

Replay the imported bounds separately. Save the [exact table builder](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp beside the verifier. Mode 2 is the exact pruned recurrence (cut only when a strict update is impossible); mode 0 is available for a slower unpruned replay of the same table values.

```sh
set -e
g++ -O3 bound.cpp -lgmpxx -lgmp -o bound
for m in 64 81 125 128 169 243 256 343 625 729; do ./bound "$m" 258 2 > "m$m"; done
sha256sum -c tables.sha256
for f in 3 21; do python verify.py 64,81,125,128,169,243,256,343,625,729 "$f"; done
```

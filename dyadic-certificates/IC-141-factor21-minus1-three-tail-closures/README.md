# Three remaining factor-21 minus-one inner tests closed

Use the exact [factor-21 head regrouping](https://github.com/nazobayrak/Integer-Complexity/tree/be9b53b23c71c80de5c9d8d6455e1ca958094bab/dyadic-certificates/IC-141-factor21-minus1-additive-heads), the [earlier d=6 closure](https://github.com/nazobayrak/Integer-Complexity/tree/227257747538c27a1047b41e02317b59fa76b9c7/dyadic-certificates/IC-141-factor21-minus1-d6-closed), and the pinned ten exact modular maximum tables. Write T=263378037586576709438016325026553778178. This packet proves:

- C(T/2−3)>244: initial scores admit seven product IDs and no additive root. Each possible product of several additive-root atoms must have its small factors grouped into one divisor from that list by the [cubic-head criterion](https://github.com/nazobayrak/Integer-Complexity/tree/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/integer-complexity/cubic-head-criterion). Every corresponding large additive head is excluded. Product-list rows retained by the coarse screen are not live once this criterion applies.
- C(T/3−2)>244: first remove two possible root additions; five coarse product IDs then close by the same cubic-head criterion.
- C(T/489−2)>229: 24 initial product IDs removed by exact descendant bounds, none left. No additive root was initially admissible.

There are 39 new ordered proof rows with explicit factors and recursive Lucas witnesses. Prior proof rows are replayed before the new ones. All ten table hashes were checked; the verifier then ran with factor-search disabled. For each row, exact small operand complexity is enumerated, a growth cap bounds the additive scan, and the full certified divisor list plus the ten tables bound all product allocations. Child exclusions are monotone in budget.

Four of the seven previously open inner tests now remain: the d=2 +1,+2 trials at 246,245, d=3 +1 at 245, and d=489 +1 at 230. This does **not** close T, the outer factor-21 +1 case, or exponent 141. The certified endpoint remains k=140.

## Replay
From this directory, using the included pinned builder:
```
g++ -O3 -std=c++17 bound4.cpp -lgmpxx -lgmp -o bound4
for m in 64 81 125 128 169 243 256 343 625 729; do (./bound4 "$m" 258 4 >"m$m") & done
wait
sha256sum -c tables.sha256
python3 verify.py verify 64,81,125,128,169,243,256,343,625,729
```
`prior.json` is the exact import from the d=6 directory above. The builder is byte-for-byte the one at [46cf0a3](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/bound4.cpp). The `first` fields are search diagnostics; the verifier checks the final exclusions and their proof dependencies.

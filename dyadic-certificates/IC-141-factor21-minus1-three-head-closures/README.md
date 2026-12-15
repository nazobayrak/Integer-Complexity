# Three factor-21 +1 additive heads are excluded

The [eight-head reduction](https://github.com/nazobayrak/Integer-Complexity/tree/be9b53b23c71c80de5c9d8d6455e1ca958094bab/dyadic-certificates/IC-141-factor21-minus1-additive-heads) reduced T=(R−2)/21−1 at cost 249 to additive heads of T/d. This packet completely excludes **d=163,326,978**. It independently replays 123 ordered rows without importing numerical lower bounds from other branches.

| d | Additive child T/d−a | Trial | a |
|---:|---:|---:|---:|
| 163 | 1615816181512740548699486656604624405 | 233 | 1 |
| 163 | 1615816181512740548699486656604624404 | 232 | 2 |
| 326 | 807908090756370274349743328302312202 | 231 | 1 |
| 326 | 807908090756370274349743328302312201 | 230 | 2 |
| 326 | 807908090756370274349743328302312200 | 229 | 3 |
| 978 | 269302696918790091449914442767437400 | 228 | 1 |
| 978 | 269302696918790091449914442767437399 | 227 | 2 |
| 978 | 269302696918790091449914442767437398 | 226 | 3 |

Every displayed trial fails. Each replay verifies total-product factorizations and recursive Lucas witnesses, then regenerates the additive census and complete divisor/budget census. Some recorded rows still show potential product IDs in the raw arithmetic filter. These rows are closed by the [cubic-head criterion](https://github.com/nazobayrak/Integer-Complexity/tree/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/integer-complexity/cubic-head-criterion): for n>D³ with all surviving small divisors at most D, the large atom of any product has to be additive at its exact remaining cost, and the verifier checks every such additive list is empty. A nonempty raw product list is not a surviving formula if every such atom is excluded.

The factor-21 +1 inner list falls from **20 to 12 additive tests** across d=2,3,6,489,2234. The factor-21 +1 outer case still needs all twelve, and there are still eight open outer additive cases at exponent 141. **The verified dyadic endpoint remains 140.**

## Replay

Regenerate the same ten budget-258 residue tables from the [mode-4 builder](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/bound4.cpp), then check the pinned SHA-256 digest list here. For each of d163, d326, and d978, put the ten table files in that subdirectory (symlinks are sufficient) and run:
```
python3 verify.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - results.json
```
Verification runs no factorizer. It checks 39, 27, and 57 local rows respectively, with eight tested numeric/budget pairs matched against the prior head ledger.

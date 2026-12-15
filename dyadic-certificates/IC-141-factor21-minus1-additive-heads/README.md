# Factor 21: reduce the last +1 case to eight additive heads

Write W=(R−2)/21 as in the [outer scope](https://github.com/nazobayrak/Integer-Complexity/tree/72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation). The last factor-21 obligation is C(T)>249 for T=W−1=263378037586576709438016325026553778178. This packet **does not close it**. It excludes all direct additive roots and seven of fifteen screened product IDs, and replaces the remaining eight with eighteen exact additive tests.

## Verified dependencies

The separate +4 result [25f2706](https://github.com/nazobayrak/Integer-Complexity/tree/25f270630716ab0074b2f7425cf6cf14d6591018/dyadic-certificates/IC-141-factor21-minus4-closed) supplies C(W−4)≥247; [fadc15e](https://github.com/nazobayrak/Integer-Complexity/tree/fadc15e6041932ee01320755afaf3f564e645ced/dyadic-certificates/IC-141-factor21-minus3-factorization-free-closure) and its [equivalence packet](https://github.com/nazobayrak/Integer-Complexity/tree/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/dyadic-certificates/IC-141-factor21-minus2-merged) supply C(W−3)≥248 and C(W−2)≥249. The budgets match exactly: additive splits of T with small summands 1, 2, 3 use child budgets 248, 247, 246 respectively. The scalar cap rules out larger small summands.

The complete factorization of T is 2·3·163·1117·241094625710644665577362974724653. The local checker recursively verifies Lucas witnesses and checks divisors/budgets, rather than trusting an outside factorizer or probable-prime test. Twenty ordered exclusion rows remove 3351, 6702, 182071, 364142, 546213, and 1092426. The remaining possible smaller factors are bounded by D=2234. Since T>D³, flattening any top product tree forces exactly one atom of value >D: two such atoms would contradict the census, and if all were ≤D the first product exceeding D would be ≤D² and have complement >D. Thus all other atoms combine into one of the listed divisors d, and the large atom T/d must have an additive root with budget ≤249−C(d). Reassociation and exact small costs are what justify the latter budget. In particular d=1117 has an empty additive census; its inner product split cannot witness an atom. Nonempty screened lists are not witnesses.

The live d are 2,3,6,163,326,489,978,2234. Results give the exact additive IDs and budgets for each. For example d=489 with smaller summand 1 asks for C(538605393837580182899828885534874801)>230. S54's result at trial 228 is not strong enough for this row. There are still **eight outer additive cases at exponent 141**; its full verified endpoint remains **140**.

## Replay

First replay the imports above. Regenerate or check the ten budget-258 tables from [e5d8530](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier); the faster [mode-4 source](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/bound4.cpp) reproduces their checksums. In this directory, with the ten exact tables (m64 through m729):
```
sha256sum -c tables.sha256
python3 replay.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - results.json
```

# Factor-21 +1, d=6: three children closed, one reduced

Let T=263378037586576709438016325026553778178 and H=T/6=43896339597762784906336054171092296363. At trial 244 the [head ledger](https://github.com/nazobayrak/Integer-Complexity/tree/be9b53b23c71c80de5c9d8d6455e1ca958094bab/dyadic-certificates/IC-141-factor21-minus1-additive-heads) left H−a at trial 244−a for a=1,2,3,4. This packet verifies 59 ordered exclusions independent of the separate [d=163/326/978 packet](https://github.com/nazobayrak/Integer-Complexity/tree/0eafc129d7524d37fa1bc64baae61553267f6ac1/dyadic-certificates/IC-141-factor21-minus1-three-head-closures).

| a | Child trial | Status |
|---:|---:|---|
| 1 | 243 | No additive roots; the remaining smaller product IDs are 2,17,34 |
| 2 | 242 | Excluded |
| 3 | 241 | Excluded |
| 4 | 240 | Excluded |

The full factorization of H−3 is 2³·5·984094458572588669·1115145482615399461; the verifier recursively checks all primalities. As in the prior packet, raw residue-surviving product IDs at a certified child are excluded by proving every compatible large additive atom impossible using the cubic-head test. H−1 does not yet satisfy this final closure condition.

Correction to the preliminary ledger's prose: the eight heads held **20**, not 18, additive tests. The exact ID lists in all earlier replay artifacts were correct. Closing eight tests at d=163,326,978 and three more here leaves **nine**: d=2 (three), d=3 (two), d=6 (one), d=489 (two), d=2234 (one). No change to the eight outer exponent-141 cases or the completely verified endpoint 140.

Replay with the pinned ten budget-258 tables from the [previous ledger](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier), regenerated using the [same exact mode-4 builder](https://github.com/nazobayrak/Integer-Complexity/blob/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers/bound4.cpp):
```
sha256sum -c tables.sha256
python3 verify.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - results.json
```

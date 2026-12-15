# Reassociate the dyadic R−2 obstruction into five additive-root tests

Let N=R−2=5530938789318110898198342825557629341759, with R=((2^141−1)/7−1)/72. Work at cost at most 259 in the positive literal-one model. Import the [certified squarefree factorization and five-parent frontier](https://github.com/nazobayrak/Integer-Complexity/blob/99acd0e25c2d51068f6f49527007407d740a39c8/dyadic-certificates/IC-141-three-linked-small-factor-closures/README.md): all additive roots of N were already ruled out, and the only proper-product IDs not ruled out are 3,7,21,1733,12131. This packet uses their exact IDs, not an assumption that any surviving ID is realizable.

## Regrouping constraint

Take a hypothetical formula of cost at most 259. Discard value-one factors from its top multiplication tree; an optimal positive formula has none there. The additive-rooted atoms on the remaining maximal multiplication tree, each of value at least 2, give a partition of the six certified prime factors (N is squarefree). Any nonempty proper union of parts can be made a child of the top product by associativity and commutativity, without spending a single extra one. **Every** such grouping must therefore belong to the five allowed parent IDs after ordering the two factors. The effect is stronger than asking whether one parent split remains open.

Exactly seven partitions pass this test: five bipartitions and two tripartitions. The triples of values are (3,7,N/21) and (7,1733,N/12131). No four-part top product survives. In particular the apparent inner products with factor 1733 or 12131 under N/3, and with factor 1733 under N/21, do not need local proofs: regrouping would give the already-forbidden top IDs 5199 or 36393. An inner split 7 under N/3 is not a new search objective; it is the existing N/21 branch.

Let A(x) be the least cost of a last operation that is addition, whether or not a product is cheaper. Small exact recurrence gives A(3)=3, A(7)=6, A(21)=10, A(1733)=23, A(12131)=30. In particular A(21)>C(21)=9 and A(12131)>C(12131)=29. For each partition use A for small atoms to compute the complementary budget of the large atom. Merge obligations for the same large atom by taking the larger allowed budget. The triples deliberately restore budgets 250 and 230 for N/21 and N/12131; the bipartitions alone would give 249 and 229.

| Factor ID naming the complementary large atom | Large atom | Exclude an additive root at budget |
|---:|---:|---:|
| 3 | 1843646263106036966066114275185876447253 | 256 |
| 7 | 790134112759730128314048975079661334537 | 253 |
| 21 | 263378037586576709438016325026553778179 | 250 |
| 1733 | 3191539982295505423080405554274454323 | 236 |
| 12131 | 455934283185072203297200793467779189 | 230 |

**Equivalent residual goal at N.** Conditional on the imported exclusion of its original additive and product roots, there is a formula for N at cost at most 259 iff at least one of these five additive-root tests succeeds. Necessity is the partition analysis. Sufficiency is constructive: for each row one of the seven partitions has the displayed maximal cap, and the recurrence gives witnesses for all small atoms at their stated costs. This is a consolidation into additive tests; none is declared solved here. The verified prefix remains 140.

## Exact replay

    node replay.js | cmp - results.json

The enumeration checks 203 prime set partitions, including the one-part control, and 1,012 nontrivial complementary unions across the multi-part partitions. It uses BigInt for the six prime values. The small DP enumerates all sum and proper-product splits through 12,131; all table entries are exact. The payoff is organizational and mathematical: the next certification work can go directly to smaller summands of the displayed five atoms. No fresh search of their product branches is needed to settle N.

## Merged census: 13 exact remaining smaller summands

The following lists intersect the ten regenerated residue tables with the pinned exact child certificates, never using absence from an unmatched horizon as an exclusion. Each entry is (smaller summand, remaining budget for the other child).

| Complement named by divisor | Live entries |
|---:|---|
| 3 | (1,255), (2,254), (3,253), (4,252) |
| 7 | (1,252), (2,251), (3,250) |
| 21 | (1,249), (2,248), (3,247), (4,246) |
| 1733 | (1,235) |
| 12131 | (1,229) |

Treat the 13 entries as the authoritative consolidated additive frontier under these imports, not as formula witnesses. In particular the two single-addend lanes should only pursue Y−1 and W−1 at the exact listed capacities, and the factor-3 and factor-21 product descendants no longer need separate tasks.

For this merged replay, first verify the exact [factor-3 and factor-21 child packets](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier), whose files clean3.json and clean21.json should be copied as factor3-child.json and factor21-child.json. Verify the prior [factor-7 result](https://github.com/nazobayrak/Integer-Complexity/tree/fb687c6d1e68c283bb526a2f7ea1e1f0219c8691/dyadic-certificates/IC-141-Rminus2-factor7) and [factor-1733 result, including its W blocker](https://github.com/nazobayrak/Integer-Complexity/tree/238170bf91ec728618267092e7a99d1058966c5f/dyadic-certificates/IC-141-Rminus2-factor1733); copy their results.json files as factor7-prior.json and factor1733-prior.json. With the same verified ten tables from the factor-3 and factor-21 child packets, run:

```sh
for f in 3 7 21 1733 12131; do python additive.py 64,81,125,128,169,243,256,343,625,729 "$f"; done | cmp - additive-results.jsonl
```

This rechecks the scalar caps, exact small costs, matching numeric targets, trial budgets and intersection. It does not redo the imported proof rows. Keep any newly verified descendant bound attached to the exact summand ID, not just a numerical similarity between roots.

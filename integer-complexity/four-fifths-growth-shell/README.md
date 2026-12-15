# Exact four-fifths growth shell

Let E(b) be the largest integer attainable with exactly b literal ones, using positive addition and multiplication. Use the usual maximal product partition formula: E(1)=1; at b≥2, E(3m)=3^m, E(3m+1)=4·3^(m−1), E(3m+2)=2·3^m. Define S_b as all integers attainable at cost ≤b with 5n>4E(b). For b≥9 all these integers have complexity exactly b because E(b−1)≤3E(b)/4. For b≥9 the list never contains more than three values:

| b | S_b |
|---|---|
| 3m | {8·3^(m−2), 3^m} |
| 3m+1 | {10·3^(m−2), 32·3^(m−3), 4·3^(m−1)} |
| 3m+2 | {15·3^(m−2), 16·3^(m−2), 2·3^m} |

## Proof and finite base

For b≥9 an additive root with child costs a≤b−a cannot enter the shell. For a=1 the upper bound is 1+3E(b)/4≤4E(b)/5; for a=2 it is 2+(3/4)^2 E(b)≤4E(b)/5. For a≥3 use E(b−a)≤E(b)/3 and E(a)≤E(floor(b/2))≤(3/4)^5 E(b), smaller in total than 4E(b)/5. These bounds follow from the displayed growth formula: the ratios are ≤3/4 for steps with upper index ≥5 and E(b)≥27. If a product enters the shell, both children must exceed their own four-fifths threshold, since E(a)E(b−a)≤E(b). Conversely every retained product from those lists is attainable. Use exact formula sets through cost eight as bases. For low b, the shell is generated from exactly b rather than at most b; they coincide since E(b−1)≤4E(b)/5 for all b≥2, and b=1 is immediate.

The finite recurrence checks b=9 through 22. Induct thereafter: for b≥23 one child cost j is at least 12. Its value is divisible by 3, and division by 3 yields a shell value at j−3 by induction. The parent quotient exceeds the threshold at b−3 because E(b)=3E(b−3). Conversely multiplying a shell value at b−3 by 3 produces a shell value at b. Hence S_b=3S_(b−3), proving the lists. The replay independently checks the recurrence, addition cutoff, and periodicity through b=232.

## Matched transfer

Use the 14 exact factor IDs in the T−1 blocker at [6f7de7f](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json). For each inherited divisor, compare both children under all allocations of capacity 232, giving them at-most budgets. This does not establish completeness beyond the inherited ID list. Magnitude alone has 77 feasible allocations; the exact shell leaves 63. Exact maxima conditioned separately modulo 8, 27, 32 leave 48; adding the shell leaves those same 48. The residue recurrence takes the max value in each residue for every budget, carrying forward previous rows and applying monotone addition and multiplication to all residues of both children. No marginal exclusion here even with those small tables, and this is **not a replay of the original seven larger tables**. The shell is a safe small-table option on other instances, not evidence for a new dyadic endpoint or a measured full-solver speedup.

Run `node replay.js` for each exact ID and allocation decision; all arithmetic on target values is exact BigInt.

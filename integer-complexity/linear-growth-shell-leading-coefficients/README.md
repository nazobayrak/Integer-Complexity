# Leading coefficients of all strict growth shells above three-fifths

Write H_b(θ)={n:C(n)≤b, n>θE(b)}, with literal-one cost. For fixed θ>3/5 and b=3K+s, the following are the exact coefficients of K in |H_b(θ)|, with O_θ(1) errors.

| Threshold θ | s=0 | s=1 | s=2 |
|---|---:|---:|---:|
| 3/5<θ≤2/3 | 2 | 5 | 3 |
| 2/3<θ≤3/4 | 0 | 1 | 0 |
| 3/4<θ<1 | 0 | 0 | 0 |

This sharpens the [growth-shell width staircase](https://github.com/nazobayrak/Integer-Complexity/blob/38be02269b4b39578c37d470a38e16e17ab73537/integer-complexity/growth-shell-width-staircase/README.md) in this range. For example, the strict two-thirds shell grows asymptotically 2.5 times as fast in budget class 1 as in class 0. These are counts of distinct integers, not formulas.

## One removable addition fixes the leading value

Use the [above-half exact grammar](https://github.com/nazobayrak/Integer-Complexity/blob/cfadf4e071fe33be9cc7e7f30a451c8253e37d74/integer-complexity/half-growth-shell-width-transition/README.md). After a sufficiently large fixed cutoff L on the predecessor, there is at most one genuinely large addition x+1 and the sole marked site is outer (a bounded ancestor cannot contain an unbounded positive descendant). Bounded sites feed the finite coefficient/cost profiles. If there is no marked site the shell contains only O_θ(1) values from that branch, since the pure ternary scale is determined by the remaining budget. Pad to exact cost b if needed. With one marked addition, the formula evaluates to N=U(X+1), where U includes all the other top product factors and X≥L. Deleting the one leaves W=UX attainable at cost b−1 and N≤(1+1/L)W.

Since E(b−1)≤(3/4)E(b) and θ>3/5, choose L so that W>(4/5)E(b−1). The [exact four-fifths lists](https://github.com/nazobayrak/Integer-Complexity/blob/12f6596935accd6e52024194f05965b21319283c/integer-complexity/four-fifths-growth-shell/README.md) now apply. In a fixed budget residue class their candidate ratios W/E(b) form a finite set independent of K. Increase L so that every such ratio strictly below θ remains below θ even after multiplication by 1+1/L. The only surviving leading values are:

- s=0: 2·3^(K−1), ratio 2/3.
- s=1: 3^K, ratio 3/4, and 8·3^(K−2), ratio 2/3.
- s=2: 4·3^(K−1), ratio 2/3.

Any candidate with ratio exactly θ still contributes, because its positive unit correction puts N strictly above the cutoff.

## Count distinct integers

For each surviving W=c·3^t from the displayed list, c is a power of two. The external factor U divides W, so N=W+f·3^r, where f divides c and 0≤r≤t. For each f and 0≤r≤t−2, there is an explicit formula: build f·3^r and (c/f)·3^(t−r) from powers of 2 and 3, and add one to the latter before multiplying. Omit an external unit factor. The total cost is 2log₂(c)+3t+1=b in every displayed case. For fixed W, f and r are unique because f is prime to 3. For the only class with two W's, these restricted families are disjoint: even the largest correction with t−r≥2 at W=8·3^(K−2) gives at most (10/9)W=(80/81)3^K, below the other leading number. Leaving out the final two r's costs only O(1). The count is therefore the number of positive divisors of c times K, plus O(1) for that candidate, establishing the table. No conclusion at θ=3/5 is asserted by this argument.

## Exact replay

    node replay.js | cmp - results.json

Exact root dynamic programming checks 206 budgets per threshold through 232 at five fixed cutoffs, including both transition endpoints. It verifies every explicit family member, their disjointness, and the finite residual counts. The proof here establishes the slopes and bounded remainders. The later [eventual exact residue-count theorem](../eventual-affine-residue-shell-counts/README.md) proves that for modulus one the bounded remainder is eventually constant in each budget class. The specific affine offsets observed in this older finite window are still evidence only, since the general theorem does not certify the onset or the numerical constants of this replay. It does not change the dyadic or mixed-power frontier.

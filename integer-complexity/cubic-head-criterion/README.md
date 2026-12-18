# Additive heads from sparse product splits

This generalizes the regrouping used in the [factor-1733 closure](https://github.com/nazobayrak/Integer-Complexity/blob/3139e6cb98551378c399cf2e11c3b1a731dcaf62/dyadic-certificates/IC-141-factor1733-additive-case-closed/README.md) and earlier [prime-power cases](https://github.com/nazobayrak/Integer-Complexity/blob/85264b990731b3bb34803ac3e82a479e4f8a96c6/dyadic-certificates/IC-141-S54-S56-atom-regrouping-closures/README.md). Once the list covers every admissible root split, the second phase uses divisibility alone.

## Divisor-pair theorem

Let $N>1$ have no additive root at cost at most $B$. Suppose every feasible proper product split has its smaller factor in a nonempty set $S$ of divisors between 2 and $\sqrt N$. Put
$$
D=\max S,\qquad M=\max(\{1\}\cup\{ab:a,b\in S,\ ab\mid N\}).
$$
Allow $a=b$. If $N>DM$, a minimum-cost expression within budget has exactly one top multiplicative atom greater than $D$. With $C_+(x)$ the minimum cost subject to an additive root, this gives

$$
C(N)\le B \quad\Longleftrightarrow\quad
\exists d\in S:\ C(d)+C_+(N/d)\le B.
$$

**Proof.** Flatten the top products of an optimum. There are at least two atoms, each additive-rooted and greater than one. Every grouping of whole atoms is available at the same cost. If all atoms were at most $D$, take the first partial product exceeding $D$. Its preceding product $a$ and the newly included atom $b$ are each at most $D\le\sqrt N$, hence belong to $S$ by grouping each separately against its complement. Thus $ab\le M$ and $N/(ab)>D$. Both sides exceed $D$, contradicting the root list. So a large atom exists. Its complement must be at most $D$ by the same grouping argument, proving uniqueness and the forward cost inequality. Conversely multiply the two indicated expressions. Lower bounds alone for $C(d)$ suffice for exclusion, while constructing a witness requires attainable costs. ∎

**Cubic corollary.** Since $M\le D^2$, the original $N>D^3$ hypothesis suffices without any pair tests. The cubic cutoff is sharp if only D is known. At N=D³ the product with atoms D,D,D has all its top smaller-factor IDs at most D and no atom larger than D. This is a statement about regrouping, not an optimality claim for this example under the usual integer-complexity cost.

The [factor-21 descendant](../../dyadic-certificates/IC-141-additive-only-consolidation/README.md#reduction-to-three-residual-tests) illustrates the strict gain when the divisor list is sparse.

## Replay

    node replay.js | cmp - results.json

Through 4096 the control enumerates 40,890 sorted multiplicative partitions with at least two factors. It generates the smaller-factor set from every regrouping and checks uniqueness and the complement for all 23,628 partitions passing the pair test, including the 12,221 passing the cubic test. It also tests the equal-atom boundary for $2\le D\le64$.

# Eventual periodicity of the least prime-power cost in a weighted product grammar

Take any finite reusable menu of fixed positive arithmetic subtrees, possibly containing both operations and arbitrary positive leaf labels with declared nonnegative weights. Construct a tree only by multiplying chosen menu members, with no sharing of occurrences. Fix prime p. For each member let d_i be its p-valuation and c_i its declared cost plus the multiplication fee μ. A nonempty list of factors costs Σc_i−μ. For a positive target level q, discard all d_i=0: if any feasible list contains them, they can be removed without increasing cost. If no positive-valuation member remains, every positive level is infeasible. Write H(q) for the augmented cost before subtracting μ.

Choose (v,c) with minimum c_i/d_i, and call it the distinguished atom. For every q≥1,
```
H(q) = min [ W + c max(0, ceil((q−z)/v)) ],
```
where the minimum ranges over the finitely many residual multisets of at most v−1 other atoms (and the empty multiset), with residue-block valuation z and augmented cost W. Duplicates with the same z may retain only their cheapest W.

**Proof.** Apply the [finite axis exchange lemma, Theorem 1](../general-axis-menu-boundary-antichains/README.md#model-and-theorem) in dimension one, with axis stride v and price c/v. The reduced charges are nonnegative by the chosen ratio, including c=0; the finite minimum proves attainment. The replay also permits the distinguished atom in the residual enumeration, which cannot change the minimum.

**Exact bound and eventual law.** Every tree in this grammar reaching level q has cost at least cq/v−μ. For q≥max(1,(v−1)max_i d_i), the exact least cost rises by c under q→q+v because each candidate's nontruncated ceiling increases by one. Thus the slope c/v is sharp, but the offset can depend on q mod v. This also gives the exact high-order cost with a fixed finite table instead of building a table out to q. Example: let p=2 and use positive labeled leaves 8,4,2 with leaf weights 4,3,2 and μ=1. Minimum actual costs at q=1,…,6 are 2,3,4,7,8,9. The rise over any three levels is five, but the first three costs do not lie on one line.

Scope: valuations add only across the outer multiplication nodes. Additive cancellation in a menu member is included through its already evaluated d_i; the result does not apply across arbitrary additional additions, position-sensitive weights, or shared circuit nodes. The single-prime zero-sum reduction does not authorize independent optimization over several primes ([exact shared exponent obstruction](https://github.com/nazobayrak/Integer-Complexity/tree/caffe6350983181fe0f3c2b489ff6f0d2c86b93a/arithmetic-trees/general-weighted-prime-profile-crt)). This is independent of integer complexity and specialized families.

Replay: `node replay.js | cmp - results.json`. The generic cost recurrence H(q)=min_i(c_i+H(max(0,q−d_i))) with H(0)=0 checks the finite residual formula at every reported level. The special example is also checked. Integer charges were used for the replay; the exchange proof works with arbitrary exactly ordered nonnegative real charges.

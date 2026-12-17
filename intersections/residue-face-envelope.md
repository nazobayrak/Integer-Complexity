# Ranked residue envelopes with a prescribed maximal independent set

Fix a finite alphabet of positive integer labels with nonnegative integral costs. Leaf occurrences are independent, even for equal labels. Each binary sum or product pays a fixed nonnegative integral fee in addition to both child costs. Form the conflict cograph by join at a sum and disjoint union at a product. For modulus $m\ge1$ use the exact key

$$
(L,c,g,s,r)=(\text{leaves},\text{cost},\text{product gates},\text{witness size},\text{value}\bmod m).
$$

The witness is an **actual maximal** independent set. A single tree may contribute at multiple sizes. An empty key has no values. Leaf count keeps the recursion finite even when costs vanish.

## Two-sided ranked closure

**Theorem (deduction).** For $K\ge1$, retain the $K$ smallest and $K$ largest **distinct** attainable values at each key, or all if fewer. Seed each label $a$ of cost $c$ at $(1,c,0,1,a\bmod m)$ with value $a$. For every ordered leaf split combine retained values $A,B$ as follows, adding the two costs and the corresponding fee. Merge all contributions before truncating.

| Root | Multiplication gates | Allowed witness sizes | Residue | Value |
|---|---|---|---|---|
| Sum | $g_1+g_2$ | $s_1$ or $s_2$ | $(r_1+r_2)\bmod m$ | $A+B$ |
| Product | $g_1+g_2+1$ | $s_1+s_2$ | $r_1r_2\bmod m$ | $AB$ |

**Proof.** Every maximal independent set of a join lies in one child and is maximal there. Conversely any such child set is maximal in the join, since it is nonempty and every vertex of the other child is adjacent to every member. In a disjoint union, maximality is equivalent to maximality of both component sets. Every child graph admits a maximal independent set, including the child unused by a join witness. The table thus enumerates every possible final gate. At a fixed pair of keys every combination is legal. If a child value lies below the largest $K$, substituting the $K$ larger values gives $K$ distinct larger parent values at the same key by strict monotonicity. Hence no top-$K$ parent requires that child value. Reverse the order for the bottom $K$. Induction on leaves proves both claims, and every retained value has an attaining tree. This applies the [ranked composition lemma](../integer-complexity/rank-residue-audit.md#2-the-ranked-residue-closure-theorem-proved) in both orders. ∎

**Exact equality criterion.** For a nonempty key let $a,b$ be its minimum and maximum. If $b-a<2Km$, the union of the two lists decides every equality query. Indeed the progression from $a$ to $b$ has at most $2K$ slots. In general a missing target could be attainable only strictly between the $K$th smallest and the $K$th largest with both lists full, and only at the correct residue. The width condition is sharp for recovery from these lists alone. At one leaf give all labels $1+jm$ for $0\le j\le 2K$ equal cost. Removing label $1+Km$ preserves both lists but changes that membership answer.

For a joint residue take the least common multiple of the required moduli. Capped prime valuations then follow from the corresponding prime-power residues. A shared variable must be fixed in the key before substitution. Value-dependent eligibility (for example excluding unit factors) needs its own state or proof for the reversed order.

## Literal-one specialization

Set the only label and its cost to 1, both fees to zero, and $K=1$. Then $c=L$ and the upper entry is the original $M(L,g,s,r)$. A maximum suffices for a lower threshold on the attainable output.

**Pure and mixed targets.** For $n=2^a3^b>1$ a putative saving requires $L<2a+3b$. At fixed $(L,g,s)$ one modulus for which the entry at $n\bmod m$ is empty or less than $n$ excludes that profile. To prove a lower bound this way, every admissible profile below the budget needs an exclusion. Different profiles may use different moduli. Taking $m=1$ recovers the joint gate and maximal-face envelope. Maximizing over $g,s$ recovers the exact-leaf residue envelope. Multiple moduli can be evaluated on their least common multiple when a joint residue is required.

**Example.** For $L=4,g=1,s=2$, the unrestricted maximum is 4. Modulo 2 the odd entry is 3, attained by $1+(1\times(1+1))$. The even entry is attained by $(1+1)(1+1)$. The formula model here allows multiplication by a literal one.

[Gate and face normalization](../arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md) · [Residue certificate](../dyadic-certificates/ic-141-r14-proof.md)

[Finite check](check.py) compares both ends to independent graph enumeration with literal and weighted alphabets.

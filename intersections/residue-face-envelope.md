# Exact residue envelopes with a prescribed independent set size

Let a positive binary formula have distinct literal-one leaves. Form its cograph by taking the join at addition and disjoint union at multiplication. Fix a modulus $m\ge1$. For exactly $L$ leaves, exactly $g$ multiplication gates, and an **actual maximal** independent set of size $s$, let $M(L,g,s,r)$ be the largest attainable output congruent to $r$ modulo $m$. An empty state has no value.

**Theorem.** The following recursion computes every entry exactly. Seed the leaf with $(1,0,1,1\bmod m)\mapsto1$. For each ordered split of the leaves and every pair of nonempty child entries with values $A,B$, apply these rules and keep the largest value at each resulting key.

| Root | Multiplication gates | Allowed witness sizes | Residue | Value |
|---|---|---|---|---|
| Sum | $g_1+g_2$ | $s_1$ or $s_2$ | $(r_1+r_2)\bmod m$ | $A+B$ |
| Product | $g_1+g_2+1$ | $s_1+s_2$ | $r_1r_2\bmod m$ | $AB$ |

**Proof.** Every maximal independent set of a join lies in one child and is maximal there. Conversely any such child set is maximal in the join, since it is nonempty and every vertex of the other child is adjacent to every member. In a disjoint union, maximality is equivalent to maximality of both component sets. Every child graph admits a maximal independent set, including the child unused by a join witness. The table thus enumerates every possible final gate. Replacing either child by the maximizing witness at its key preserves the gate counts, the required witness size and the resulting residue. Both operations are increasing on positive integers. Induction proves the upper bound and the maximizing children give attaining trees. ∎

**Pure and mixed targets.** For $n=2^a3^b>1$ a putative saving requires $L<2a+3b$. At fixed $(L,g,s)$ one modulus for which the entry at $n\bmod m$ is empty or less than $n$ excludes that profile. To prove a lower bound this way, every admissible profile below the budget needs an exclusion. Different profiles may use different moduli. Taking $m=1$ recovers the joint gate and maximal-face envelope. Maximizing over $g,s$ recovers the exact-leaf residue envelope. Multiple moduli can be evaluated on their least common multiple when a joint residue is required.

**Example.** For $L=4,g=1,s=2$, the unrestricted maximum is 4. Modulo 2 the odd entry is 3, attained by $1+(1\times(1+1))$. The even entry is attained by $(1+1)(1+1)$. The formula model here allows multiplication by a literal one.

[Gate and face normalization](../arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md) · [Residue certificate](../dyadic-certificates/ic-141-r14-proof.md)

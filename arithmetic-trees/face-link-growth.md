# Exact growth at fixed gate count and face link

A face in a positive read-once arithmetic tree can have many extensions to a maximal face. Fixing its full link gives an exact growth envelope with just one balanced block allocation. When the link has a power of three many facets, optimality fixes the link's leaf and gate counts automatically. This connects the earlier maximal-face growth theorem to the ternary-link invariant used in the defect bounds. [Maximal-face growth](general-arithmetic-theory-joint-gate-and-maximal-face-growth.md) · [Ternary links and defect](link-excess-and-prime-supported-core-xxx.md)

## The link-preserving normalization

Label the leaves by distinct variables. Write $L$ for the leaf count and $p=1+\#\{\text{multiplication gates}\}$. Call a formula unit-free when every product has two operands of value greater than one at all leaves equal to one. Every optimal formula is unit-free.

Let $I$ be a nonempty face, meaning its $s$ leaves occur together in an expanded monomial. The link polynomial is $U=\partial_I T$, the derivative once in each variable of $I$. Its value $h=U(\mathbf1)$ is the number of maximal independent sets extending $I$ in the cograph with joins at sums and disjoint unions at products. The derivative has a read-once formula obtained recursively. At a sum, a nonempty mark set lies in exactly one child and the other child disappears. At a product, take both projected children, retaining an unmarked child as it is. A marked literal projects to an empty factor. Suppress empty factors at products, and assign the empty projection $L_U=p_U=0$ and value $h=1$.

**Normalization.** For a unit-free $T$ with $L>1$, there is a formula on the same labelled leaves of the form

$$N=U\prod_{v\in I}(x_v+Q_v)$$

with the original $L,p$ and the original link polynomial $\partial_I N=\partial_I T=U$. Every $Q_v$ is nonempty and unit-free. After substituting $x_w=1+y_w$ for every leaf, $N$ dominates $T$ coefficient by coefficient. In particular $N(\mathbf1)\ge T(\mathbf1)$. Each $Q_v$ can then be replaced by a product of balanced literal sums at its given leaf and gate counts. The link polynomial and domination are preserved. A single marked literal is the exceptional case $N=x_v$.

**Proof.** Temporarily allow a pending piece $x_v$ by itself at a marked leaf. At a product, concatenate marked pieces and multiply the two projections, omitting empty projections. An unmarked child goes into $U$ as it stands. At a sum $A+B$ with marks in $A$, keep the projection from $A$. Choose any piece belonging to $A$ and add $B$ inside that piece. If its correction is $Q_v$, replace it by $Q_v+B$. If the piece is pending, replace $x_v$ by $x_v+B$. The normalized value increases by $BM$, where $M$ is the product of all other pieces and the projection. After the substitution $x_w=1+y_w$, the coefficients of $M-1$ are nonnegative. Thus the new normalization dominates $A+B$. The step preserves $p$, since it changes $p_A$ by $p_B-1$, regardless of whether the piece was pending. Differentiating with respect to all marked leaves returns $U$ at every step.

Every marked literal of a nontrivial unit-free tree has a sum as its immediate parent, so its pending piece receives a correction at that parent at the latest. Each unmarked subtree entering $U$ was an operand of an original product and has value at least two. This proves that a nonempty $U$ and each completed piece have value at least two. The corrections use only original unit-free subtrees and sums, so the whole normalization is unit-free. The fixed-gate normalization applied inside each correction gives the balanced form. [Fixed-gate normalization](general-arithmetic-theory-sharp-growth-by-gate-count.md) · [Unit-free growth](general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md)

## The exact envelope

Fix a realizable projection tree $U$, along with $L,p,s$. Put

$$K=p-p_U,\qquad t=L-L_U-s.$$

Here $K$ counts the blocks in the corrections and $t$ counts their leaves. A nontrivial unit-free formula is feasible exactly when $K\ge s$ and one of the following holds.

- For $K=s$, require $t\ge K$.
- For $K>s$, put $r=K-s+1$ and require $t\ge K+r$.

In either case use $r=K-s+1$ and write $t=Kd+j$ with $0\le j<K$. The $K$ block sizes are $d$ and $d+1$, with $j$ of the larger size. Put the $r$ largest blocks under one marked piece and make each remaining block a separate marked piece. If $i=\min(j,r)$ and $u=j-i$, the exact maximum is

$$
H(L,p,I,U)=h\bigl(1+d^{r-i}(d+1)^i\bigr)(d+1)^{s-1-u}(d+2)^u.
$$

The same answer holds when only $L_U,p_U,h$ are fixed, as long as an admissible projection with those data exists. For an empty projection this includes the earlier maximal-face theorem. In a unit-free tree, a link has value one exactly when its projection is empty.

**Proof.** The normalization reduces the problem to $s$ nonempty groups of blocks. A one-block group may have size one. Every block in a group with at least two blocks has size at least two because multiplication by a unit is forbidden. Each group contributes one plus the product of its block sizes. All such allocations give legal attaining trees when combined with the fixed projection $U$.

If two groups have at least two blocks, take one with largest product $D$ among these groups and another with product $E$. Move a block of size $b$ from the second to the first. The product of the two group factors increases by

$$ (1+Db)(1+E/b)-(1+D)(1+E)=(b-1)(D-E/b)>0.$$

Hence all extra blocks are in one group in any maximizing allocation. If that group has at least two blocks, call it the large group. Swapping a large-group block $x$ with a singleton block $y>x$ increases the pair of factors by $(y-x)(P-1)>0$, where $P$ is the product of the other large-group blocks. So every large-group block is at least as large as every singleton block. Moving one leaf from a large-group block $x$ to a singleton block $y$ changes the pair of factors by $1+P(x-y-2)$, which is positive for $x\ge y+2$. That move is legal since then $x\ge3$. Thus with both kinds of groups present all block sizes differ by at most one. If all groups are singletons, balance the factors $1+x$ directly. If there is just one group, balance its block product directly. The concentrated allocation needs at least $K+r$ leaves when $K>s$, since its $r$ grouped blocks each need one extra leaf. The balanced allocation achieves every feasible total. This proves both the formula and its attainability.

## Ternary links and an additive-root bound

If $T$ is optimal and $h=3^b$, the projection uses exactly $L_U=3b$ and $p_U=b$. Indeed, $U$ is a product of original unmarked operands from product gates. Each such operand has value greater than one, divides $3^b$, and is itself optimal. An optimal tree for $3^e$ is a product of $e$ three-leaf sums by the zero-defect equality case. If $b=0$ the projection is empty. The exact growth formula therefore applies to any actual ternary-link witness using only $L,p,s,b$. Its attaining construction belongs to the class with the specified canonical projection. Whether that construction is an optimal formula for its numerical output is a separate question. [Zero-defect ternary equality](link-excess-and-prime-supported-core-xxx.md)

There is a stronger bound if $T=A+B$ and the marked face lies in $A$. Let $B_0=B(\mathbf1)$ and use the same envelope $H$ for $T$. Then

$$ T(\mathbf1)\le H-B_0\bigl(h2^{s-1}-1\bigr). $$

In the final sum step of the normalization, $M$ contains the full projection and the other $s-1$ marked pieces of $A$. Each of those pieces has value at least two. If $A$ is a literal, $s=h=1$ and the formula still holds. The normalization therefore increases the value by at least $B_0(h2^{s-1}-1)$ beyond the original sum. The same argument works at any marked sum node using that node's own witness and profile.

For example, at $L=11$, $p=4$, $s=2$ and ternary link $h=3$, the gate-only maximum is 54. The joint maximum is **45**, attained by $3(1+2\cdot2)(1+2)$ with the two displayed outer ones marked. If this profile has an additive root, even the weakest bound $B_0\ge1$ reduces the cap to **40**. A lower bound on the unmarked operand can reduce it further. This makes the test usable when a residual skeleton supplies a genuine face witness and gate restrictions. A target value alone supplies neither condition. The envelope is a numerical upper bound, so residue tests still use exact root recurrences. [Residue-conditioned recurrence](../intersections/residue-face-envelope.md)

## Replay

Run `python3 code/check_face_link_growth.py` from the repository root. The checker compares the closed form with all allocations through 24 residual leaves, then checks feasibility and maxima against a separate recurrence over original tree roots through 15 leaves. The run covered 2,600 allocation profiles, 2,817 marked tree profiles and 9,399 additive transitions. The last comparison includes 6,651 transitions with a positive additive-root gap. The proof applies at every size in the unit-free model. The check uses ordinary Python assertions. [Checker](../code/check_face_link_growth.py)

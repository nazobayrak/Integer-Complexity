# From normalized atom budgets to Betti obstructions

Let a positive optimal formula of cost $L$ be normalized by replacing every value-four subtree by a product of two twos. Stop at canonical atoms of values two and three, and let $U,V,Z$ be the numbers of two-atoms, three-atoms and remaining literal leaves. Then
$$L=2U+3V+Z.$$
Expand each three as $1+(1+1)$ and compress each literal pair to $X$. Let $d$ be the degree of the resulting polynomial $F(X)$. It has nonnegative integral coefficients and $F(2)=N$, the formula value.

**Atom-degree theorem.** Every such formula satisfies
$$d\le U+V\le\left\lfloor\frac{L+U}{3}\right\rfloor.$$
A monomial can select each two-atom at most once. Within a three-atom it can select either its literal or its binary pair. Hence it selects at most $U+V$ pairs. The second inequality follows from $3(U+V)=L+U-Z$.

This is stronger than the leaf-count bound $d\le L/2$ whenever the two-atom count is sufficiently restricted. It connects the normalized defect ledger to the graph homology via the binary polynomial. [Normalized budgets](../mixed-powers/q3-low-triple-locking-and-4096-window.md) · [Token and Betti bound](dyadic-betti-degree.md)

## A first dyadic failure in the finite structural window

Suppose $6\le a\le4096$ is the first exponent with $C(2^a)<2a$. Write $e=2a-C(2^a)\ge1$ and
$$D_e=\left\lceil\frac{e+4c}{\epsilon}\right\rceil,
\qquad \epsilon=2-3\log_3 2,\quad c=1-3\log_3(5/4).$$
The finite-window exclusion forces at least four noncanonical additions in every normalized optimum. The atom ledger therefore gives $U\le a-D_e$. Combining with the theorem yields
$$d\le a-J_e,\qquad J_e=\left\lceil\frac{e+D_e}{3}\right\rceil.$$
A least failure has an additive root. The binary extraction lemma forces its constant term to be positive. Thus the reserved-unit token bound gives
$$\boxed{\beta(T)\ge a+2^{J_e}-J_e.}$$
If $J_e>a$, no such optimal profile exists. These claims use the finite-window exclusion and its structural lemmas. [Atom budget proof](mixed-saving-budget.md)

The normalization at value four preserves cost and can only decrease $\beta$: an optimal four has Betti number either three (at an additive root) or one (the two-by-two product). The sum and product recurrences are monotone in child Betti numbers. The displayed bound consequently holds for the original optimum as well.

| Saving $e$ | Exact $D_e$ | $J_e$ | Betti lower bound | At $a=141$ |
|---:|---:|---:|---:|---:|
| 1 | 24 | 9 | $a+503$ | 644 |
| 2 | 34 | 12 | $a+4084$ | 4225 |
| 3 | 43 | 16 | $a+65520$ | 65661 |

For a three-leaf saving at 141, the pre-existing saving-only homology bound $β≥206367$ exceeds the unrestricted entry in this table. Take the maximum of both bounds. For one- and two-leaf savings the new bounds improve both the earlier degree floor and the saving-only floor.

The values of $D_e$ follow by checking
$$(9/8)^{D_e-1}<3^e(192/125)^4\le(9/8)^{D_e}.$$
Combine this with the root gate bound by taking the larger admissible degree deficit. For example, with two nonunit root summands and $e=1$, the root bound forces deficit eleven and gives $\beta\ge a+2037$. With $e=3$ it forces deficit eighteen, giving $\beta\ge a+262126$.

## General additive roots

For an optimal normalized noncanonical additive root with value $N$, cost $L$, and independently proved $U\le U_0$, put $D=\lfloor(L+U_0)/3\rfloor$. Write $N-1=h2^D+u$, $0\le u<2^D$. Then
$$\beta(T)\ge1+h+\operatorname{popcount}(u).$$
The extraction lemma supplies a constant token. Reserving it and carrying all other tokens up to degree $D$ proves the bound, even if the actual degree is smaller. This applies to mixed powers as soon as the chosen root and atom-budget hypotheses have been justified. It bounds the homology required of a supplied candidate; a large enough Betti number alone does not construct a formula.

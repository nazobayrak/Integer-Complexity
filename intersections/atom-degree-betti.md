# From normalized atom budgets to Betti obstructions

Let a positive optimal formula of cost $L$ be normalized by replacing every value-four subtree by a product of two twos. Stop at canonical atoms of values two and three, and let $U,V,Z$ be the numbers of two-atoms, three-atoms and remaining literal leaves. Then
$$L=2U+3V+Z.$$
Expand each three as $1+(1+1)$ and compress each literal pair to $X$. Let $d$ be the degree of the resulting polynomial $F(X)$. It has nonnegative integral coefficients and $F(2)=N$, the formula value.

**Atom-degree theorem.** Every such formula satisfies
$$d\le U+V\le\left\lfloor\frac{L+U}{3}\right\rfloor.$$
Let $P(X,Y)$ be the two-variable compressed polynomial (twos and threes respectively). The two representations are related exactly by $F(X)=P(X,1+X)$. Writing $S=\operatorname{supp}P$, positivity gives
$
\min\operatorname{supp} F=\min_{(i,j)\in S}i,\quad
d=\max_{(i,j)\in S}(i+j),\quad F(1)=P(1,2).
$
Each monomial contributes degrees $i$ through $i+j$ without cancellation. Read-once atoms imply $i\le U,j\le V$; also $3(U+V)=L+U-Z$. Thus the constant-token condition is **equivalent** to minimum formal binary exponent zero in the two-variable polynomial, as used in [formal extraction](../mixed-powers/q3-low-triple-locking-and-4096-window.md). The ternary extraction condition is distinct; numerical divisibility is not formal divisibility.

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

## Unified screening inequality

Let $h=1$ for a unit root summand and $h=2$ otherwise, and let $G$ be the least nonnegative integer with
$ (9/8)^G\ge(1-h/2^a)(3/2)^{e+h}.$
By the [gate-degree bound](dyadic-betti-degree.md), $a-d\ge G$. Set $J=\max(1,J_e,G)$; if the actual normalized gate count $p=1+\#\{\text{multiplications}\}$ is known, also include $a-p$. If $J>a$, the profile is impossible. Otherwise all three existing Betti tests are equivalent to the single necessary inequality
$
\beta(T)\ge\max\left\{a+2^J-J,\left\lceil 2^{e/(2\eta)}\right\rceil\right\},
\quad\eta=\log_2 3-3/2.
$
This uses monotonicity of $2^j-j$ and the independent [saving-only homological bound](../dyadic-theory/homological-complexity-binary-rigidity-xxix.md). It does not equate their proof methods or make the tests sufficient. For $e=3$ at 141 the saving-only floor is 206367; with two nonunit summands the gate floor is $a+2037$ for $e=1$ and $a+262126$ for $e=3$. The exact $D_e$ comparisons are $(9/8)^{D_e-1}<3^e(192/125)^4\le(9/8)^{D_e}$.

## General additive roots

For an optimal normalized noncanonical additive root with value $N$, cost $L$, and independently proved $U\le U_0$, put $D=\lfloor(L+U_0)/3\rfloor$. Write $N-1=h2^D+u$, $0\le u<2^D$. Then
$$\beta(T)\ge1+h+\operatorname{popcount}(u).$$
The [reserved-unit token theorem](dyadic-betti-degree.md) applies unchanged with a cap rather than the actual degree. One may tighten $D$ to the minimum of the atom bound and $p$. In the relaxed polynomial class, the inequality $B\ge1+h+\operatorname{popcount}(u)$ is **equivalent** to existence of a nonnegative integer polynomial $H$ with degree at most $D$, $H(0)>0$, $H(2)=N$, and $H(1)\le B$: necessity is the carrying theorem; sufficiency is the reserved unit, $h$ top-degree tokens, and the binary digits of $u$. This is not a realization theorem for optimal read-once trees. This applies to mixed powers as soon as the chosen root and atom-budget hypotheses have been justified. It bounds the homology required of a supplied candidate; a large enough Betti number alone does not construct a formula.

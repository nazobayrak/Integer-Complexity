# A degree-sensitive Betti obstruction at the first dyadic failure

Write $\beta(T)$ for the total reduced rational Betti number of the independence complex of a formula's cograph. Compress every literal $1+1$ subtree to $X$, keeping other leaves equal to one. Write $F(X)$ for the resulting polynomial, $d=\deg F$, and $N=F(2)$. The cograph join at a sum gives $\beta(A+B)=1+\beta(A)+\beta(B)$, while a product gives $\beta(AB)=\beta(A)\beta(B)$. Consequently $F(1)\le\beta(T)$ for every optimal nonleaf formula, including a compressed edge. A literal child uses the extra one in the sum formula. An optimal product has two nonunit operands.

**Token bound.** If $F(0)>0$, set $N-1=h2^d+u$, $0\le u<2^d$. Then
$$\beta(T)\ge F(1)\ge 1+h+\operatorname{popcount}(u).$$
Reserve one unit from the constant term. Repeatedly combine pairs of remaining equal tokens below $2^d$. Each merge reduces the count by one and preserves the value. At termination the low tokens are the binary digits of $u$, and exactly $h$ tokens have value $2^d$. This bound is sharp among positive token multisets with the given cap and a reserved unit.

**Least counterexample.** Suppose $a$ is the first positive exponent for which $C(2^a)<2a$, and let $T$ be an optimum of cost $L=2a-e$ with $e\ge1$. Its root is additive because a product root splits into two smaller powers of two and costs at least $2a$. The binary extraction lemma gives $F(0)>0$ at that root. The exceptional displays of 2 and 4 cannot save a leaf. Since $F(2)=2^a$, its nonnegative coefficients and reserved unit force $d<a$. Substitution in the token bound gives
$$\beta(T)\ge 2^{a-d}+d=a+2^j-j,\qquad j=a-d.$$
[Extraction lemma and cograph conventions](../dyadic-theory/homological-complexity-binary-rigidity-xxix.md)

**Gate count forces a degree deficit.** Set $p=1+\#\{\text{multiplication gates}\}$. A monomial selecting $d$ distinct binary atoms connects them through at least $d-1$ multiplication gates: at each sum it selects just one child. Thus $d\le p$. Set $h=2$ if both root summands are at least two, and otherwise set $h=1$. The sharp additive-root envelope gives $2^a\le h+E(L-h,p)$, with $E(t,p)$ the largest product of $p$ positive block sizes summing to $t$. Every block size $k\ge1$ satisfies $k\le 2(3/2)^{k-2}$: check $k=1,2,3$ and use $(k+1)/k\le3/2$ thereafter. Multiplying the block bounds yields
$$
(9/8)^j\ \ge\ (9/8)^{a-p}\ \ge\ (1-h/2^a)(3/2)^{e+h}.
$$
This rational inequality retains the actual saving and root type. [Fixed-gate additive-root theorem](../arithmetic-trees/general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md)

For $a\ge6$ and $e\ge1$ the right side for $h=1$ is at least $(63/64)(3/2)^2>(9/8)^6$, forcing $j\ge7$. For $h=2$ it is at least $(62/64)(3/2)^3>(9/8)^{10}$, forcing $j\ge11$. Since $2^j-j$ increases for integer $j\ge1$, we conclude
$$\boxed{\beta(T)\ge a+121,\quad
\beta(T)\ge a+2037\text{ when both summands exceed one}.}$$
For example, if 141 were the first failure, an optimum would require Betti number at least 262, or at least 2178 with two nonunit summands. A smaller Betti number can exclude a supplied candidate in the corresponding class. The proof does not resolve exponent 141.

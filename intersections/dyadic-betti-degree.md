# A degree-sensitive Betti obstruction at the first dyadic failure

Write $\beta(T)$ for the total reduced rational Betti number of the independence complex of a formula's cograph. Compress every literal $1+1$ subtree to $X$, keeping other leaves equal to one. Write $F(X)$ for the resulting polynomial, $d=\deg F$, and $N=F(2)$. Use the Betti recurrences and $F(1)\le\beta(T)$ proved in [Homological complexity, §§1,3](../dyadic-theory/homological-complexity-binary-rigidity-xxix.md).

**Token bound.** If $F(0)>0$, set $N-1=h2^d+u$, $0\le u<2^d$. Then
$$\beta(T)\ge F(1)\ge 1+h+\operatorname{popcount}(u).$$
This is the radix lemma below with base 2 and one reserved constant token.

## Common radix carry lemma

For integers $b\ge2,D\ge0,N\ge c\ge0$, define
$\sigma_{b,D}(n)=\lfloor n/b^D\rfloor+s_b(n\bmod b^D),$
where $s_b$ is the ordinary base-$b$ digit sum. Among nonnegative integral polynomials $H$ with degree at most $D$, $H(b)=N$ and $H(0)\ge c$, the possible masses $H(1)$ are exactly
$c+\sigma_{b,D}(N-c),\ c+\sigma_{b,D}(N-c)+(b-1),\ \ldots,\ N.$
For $N=0$ include the zero polynomial. Reserve $c$ constant tokens and carry $b$ equal tokens below degree $D$ into one at the next degree. This preserves value, subtracts $b-1$ from mass, and terminates at the truncated base-$b$ expansion. Reversing carries one at a time until all tokens are units realizes every listed mass, keeping the reserve untouched. Thus an upper mass cap is feasible iff it is at least the first listed mass; an exact mass additionally requires the residue class modulo $b-1$ and the upper bound $N$.

Without a degree cap, if $N>0$ and $m=\min\operatorname{supp}H$, then
$v_b(N)\le m+\left\lfloor\frac{H(1)-1}{b-1}\right\rfloor,$
where $v_b$ denotes the greatest power exponent of $b$ dividing $N$ (no primality needed). If $v_b(N)>m$, normalization must carry at least once at each level from $m$ through $v_b(N)-1$ to eliminate all lower tokens. At least one token survives. These are polynomial/token equivalences, not sufficient arithmetic-tree realization criteria.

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
For the finite window a≤4096, apply the [unified screening inequality](atom-degree-betti.md#unified-screening-inequality), which combines this gate proof, the atom deficit and the independent saving-only homology bound. The exact relaxed token-feasibility equivalence is recorded there as well.

# Boolean inclusion homology as a walk on a cycle

Let $R_r(n)$ be the rank of multiplication by the elementary symmetric polynomial $e_r$ on $\mathbf F_2[x_1,\ldots,x_n]/(x_i^2)$. Here $r\ge1$ and $n\ge0$. The map squares to zero, so the total homology dimension is $H_r(n)=2^n-2R_r(n)$.

**Theorem.** Set $M=2^{1+\lfloor\log_2 r\rfloor}$, $\rho=2^{-\operatorname{popcount}(r)}$, and $a(j)=1$ when the binary masks of $j\bmod M$ and $r$ are disjoint, zero otherwise. On the cycle of length $2M$ define
$$
K(r+2j)=\tfrac12(a(j)+a(j-1)),\qquad K(r+2j+1)=a(j).
$$
If $X_n$ is a simple symmetric walk from zero on this cycle, then
$$ R_r(n)=2^n\mathbb E[K(X_n)]. $$
In particular, for $n\ge1$,
$$
\left|R_r(n)/2^n-\rho\right|\le \sqrt{2M}\,\cos(\pi/M)^n.
$$
This gives exponential convergence for **every fixed degree**, including degrees with several set bits where the limiting homology fraction $1-2\rho$ is positive.

## From the Boolean lattice to the cycle

In degree $d$, multiplication by $e_r$ is the incidence map from $d$-sets to $(d+r)$-sets. Wilson's integral diagonal form, complement duality and Lucas parity give its rank as the sum of $w_i a(t-i)$ for $0\le i\le t$, with $w_i=\binom ni-\binom n{i-1}$ and $t=\min(d,n-d-r)$. This is the only external rank input. [Source and Smith-layer conventions](../dyadic-theory/boolean-incidence-homology-and-higher-2-primary-smith-layers.md)

Sum over $d$, collecting terms at $i$. For $l=n-2i\ge0$ the coefficient of $w_i$ is
$$ f(l)=\sum_{v=0}^{l-r} a(\min(v,l-r-v)), $$
where an empty sum is zero. Extend by $f(-1)=0$ and $f(-l-2)=-f(l)$. We claim $[f(l)-f(l-2)]/2=K(l)$. For $l\ge r$ pair the two ends of the sum. At $l-r=2j$ the difference is $a(j)+a(j-1)$, and at $l-r=2j+1$ it is $2a(j)$. These include the initial cases because $a(-1)=0$. At $0\le l<r$ all mask indices needed in $K(l)$ lie between $-M/2$ and $-1$ and share the top bit of $r$. Both sides vanish. For negative $l$ use evenness: the reflected difference is even by construction, and $a(-r-1-j)=a(j)$. Indeed the involution sends a mask disjoint from $r$ to the bitwise complement modulo $M$ of $r+j$, and $r+j$ then contains every bit of $r$. This proves the claim on all integers.

Under $i\mapsto n+1-i$ both $w_i$ and $f(n-2i)$ change sign. Pairing and shifting the second binomial coefficient gives
$$ R_r(n)=\tfrac12\sum_{i=0}^{n+1}w_i f(n-2i)
=\sum_{i=0}^n\binom ni K(n-2i). $$
The final sum counts walks. It also covers $r>n$.

## Fourier bound and Smith multiplicities

Each parity class of $K$ has mean $\rho$, by the mask count. The constant Fourier coefficient is $\rho$ and the alternating coefficient vanishes. The remaining characters have normalized walk eigenvalues $\cos(\pi j/M)$, all of absolute value at most $\cos(\pi/M)$. With Fourier coefficients normalized by $1/(2M)$, Parseval and Cauchy–Schwarz bound their absolute sum by $\sqrt{2M}$ since $0\le K\le1$. This proves the estimate despite the walk having period two.

For the **ordinary integral** inclusion operator $U_2$, the multiplicity of valuation $s$ is $R_{2^{s+2}-2}(n)$. Thus for fixed $s$ its fraction differs from $2^{-s-1}$ by at most $\sqrt{2^{s+3}}\cos(\pi/2^{s+2})^n$. For the **deformed** matrix $S_j$ the known layer identities give, with $n=j-1$, $m_2/2^n\to1/4$ and $m_3/2^n\to1/8$ exponentially. The latter uses the additional term $[j\equiv2\pmod4]2^{(j-2)/2}$. Higher deformed layers require their own extension data. These are ranks of operators on supplied expressions.

## A lazy walk for the first Smith layer of a power

Suppose the mod-two symbol of $U$ has the symplectic normal form $f=\sum_{i=1}^s u_iv_i$ with $z$ unused variables and zero residual term. Write $d=2s+z$. In the integral sign algebra of the [divided-power theorem](../dyadic-theory/spectral/13-divided-powers-of-logarithmic-operators.md), divide $U^r$ by $2^{r-\operatorname{popcount}(r)}$. Let $B$ count the unit Smith factors of the resulting multiplication operator. For $r\le s$ it is the first nonzero multiplicity of the original power at the indicated valuation.

**Corollary.** With $P$ the simple walk above and $P_{\rm lazy}=(I+P)/2$,
$$B/2^d=(P_{\rm lazy}^{\,s}K)(0),\qquad
|B/2^d-\rho|\le\sqrt{2M}\left(\frac{1+\cos(\pi/M)}2\right)^s.$$

Indeed each variable pair has one two-dimensional active sector and two inactive lines. With $b$ active pairs the normalized rank is $R_r(b)/2^b$. Under dimension weighting, $b$ has law $\mathrm{Bin}(s,1/2)$, and the unused variables multiply rank and dimension equally. Averaging $P^b$ gives the lazy walk. Fourier diagonalization gives the bound as above. Thus one cycle with $2M$ vertices computes the multiplicity without constructing a $2^d$-dimensional matrix. When the quadratic rank is obtained from the [tree covariance recursion](../dyadic-theory/spectral/16-linear-time-covariance-recursion-for-expression-trees.md), the hypothesis on the residual term still needs checking; it holds automatically in radical dimension at most two.

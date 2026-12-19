# An almost-all lower bound from a convergent series

For ordinary integer complexity $C(n)$, count literal ones in a formula using addition and multiplication, without reuse. Put $\delta(n)=C(n)-3\log_3 n$. Write $E_\gamma(x)$ for the number of $2\le n\le x$ with $C(n)\le\gamma\log_3 n$.

**Proposed theorem.** For every real $x\ge2$,

$$
E_{3.252}(x)\le 24x^{0.9999},\qquad
E_{3.25}(x)\le 24x^{0.995},\qquad
E_{3.2}(x)\le 24x^{0.848}.
$$

In particular $C(n)>3.252\log_3 n$ on a set of natural density one. The first exponent gives slow decay. A short version below proves the coefficient 3.22 with a table only through 27. The stronger result uses a [finite integer-arithmetic check](../code/check_atom_series.py) through one million. Neither result gives a lower bound at a particular power of two.

For context, [Konyagin and Oganesyan, Theorem 2](https://arxiv.org/abs/2603.20876) give the coefficient 3.06. The project's [leader-shell argument](leader-shell-density.md) gives 3.0797088 subject to its envelope. The proof here uses neither shell induction nor a low-defect catalogue. Independent review and literature priority remain open.

The same series gives [matching estimates for growing defect budgets](growing-defect-count.md) and the small-$\varepsilon$ growth rate of $E_{3+\varepsilon}$ without a finite census.

## 1. A convergence criterion

Take $b>1$, $0<a<3\log_3 b$, $s=3\log_3 b-a$, and set

$$
w(n)=n^a b^{-C(n)}=n^{-s}b^{-\delta(n)},\qquad
F(X)=1+\sum_{2\le n\le X}w(n).
$$

The initial 1 represents an empty product. In actual formulas $C(1)=1$. We use $C(n)\ge3\log_3 n$, so $w(n)\le n^{-s}<1$ for $n\ge2$. For a direct proof, bound the value at cost $j$ by $3^{j/3}$ inductively. Products preserve the bound. Sums with both values at least 2 are at most the product. For a sum $1+v$ with $v\ge3$ use $4/3<3^{1/3}$, and check values 2 and 3 directly.

Call $m\ge2$ an **atom** if no factorization $m=uv$ with $u,v\ge2$ attains $C(m)=C(u)+C(v)$. This includes composite values such as 46. Ties go to products. Splitting any efficient product recursively writes each integer as a multiset of atoms whose weights multiply to its weight. Distinct integers cannot give the same multiset, so

$$
F(X)\le\prod_{m\le X,\ m\text{ atom}}(1-w(m))^{-1}.
$$

Some multisets overcount. Only this upper bound is needed.

Fix $N\ge5$, and put $P_0=F(N-1)$ and $A=\prod_{m\le N,\ m\text{ atom}}(1-w(m))^{-1}$. Every atom $m>N$ has an optimal sum $m=v+i$ with $i\le v$. Choose the least possible smaller summand. Then $i=1$ or $i\ge5$, since 2, 3 and 4 all have optimal additive splits that would allow regrouping to a smaller summand. In particular,

$$
w(m)=w(v)(1+i/v)^a b^{-C(i)}.
$$

Take upper bounds $h\ge(1+1/N)^a/b$ and

$$
j\ge \sum_{i\ge5}\left(1+\frac{i}{\max(i,N+1-i)}\right)^a b^{-C(i)}.
$$

For $i=1$ the retained $v$ is at least $N$, so the prefix to subtract is $P_0$. For fixed $i$ every $v$ occurs at most once. Summing over the chosen splits of atoms up to $X>N$ gives

$$
\sum_{N<m\le X,\ m\text{ atom}}w(m)
\le h(F(X-1)-P_0)+jF(X-1).
$$

Also every such atom has weight at most $(h+j)(N/2)^{-s}$ because $v>N/2$. Let $\eta<1$ bound this last quantity.

**Criterion.** If $R\ge A$ and
$$
A\exp\!\left(\frac{h(R-P_0)+jR}{1-\eta}\right)\le R,
$$
then $F(\infty)\le R$. Indeed $F(N)\le A$ and $-\log(1-z)\le z/(1-\eta)$ for $0\le z\le\eta$. Apply the finite product bound and induct on integer $X$. No convergence assumption is used.

## 2. A short certificate

Take $a=10$, $b=85/2$, $N=27$, $R=29$. The costs from 2 through 27 in increasing order are

    2 3 4 5 5 6 6 6 7 8 7 8 8 8 8 9 8 9 9 9 10 11 9 10 10 9

Check each by minimizing over sum and proper product roots with earlier entries. The atoms here are $2,3,5,7,11,13,17,19,23$. The nine geometric factors give $A<12$ and the prefix gives $P_0>5$. Take
$$
h=0.034,\qquad j=0.00044,\qquad \eta=0.035.
$$
Indeed $(28/27)^{10}/b<h$, and $b^3>3^{10}$ gives $b^{-C(i)}\le i^{-10}$. Thus $j$ suffices by $2^{10}\int_4^\infty t^{-10}dt=2^{10}/(9\cdot4^9)$. The exponent in the criterion is below $0.86$, with $12\exp(0.86)<29$. Finally $b^{161}<3^{550}$ yields $3.22\log_3 b-10<1$.

## 3. A stronger certificate

Use $a=17/2$, $b=12381/500$, $N=10^6$ and $R=25$. Since $b^{12}>3^{35}$, we have $s>1/4$ and $b^{-C(i)}\le i^{-8}$. Outward bounds are

| Quantity | Bound used |
|---|---:|
| Atoms through $N$ | 186,464 |
| $A$ | $<15.963$ |
| $P_0$ | $>13.922$ |
| $h$ | $0.040385$ |
| $j$ | $0.0000025$ |
| $\eta$ | $0.0016$ |

Use $(1+1/N)^9/b<h$. For $5\le i\le27$ the cost is at least five. For $i>27$ use the integral as above. In total
$$
23\left(\frac{N+1}{N-26}\right)^9 b^{-5}
+\frac{512}{7\cdot27^7}<j.
$$
As $26^4<N/2$, the individual bound is at most $(h+j)/26<\eta$. Thus the exponent is below $0.4482$ and $15.963\exp(0.4482)<24.989946<25$.

**Finite verification.** Run `python3 code/check_atom_series.py` from the repository root. Generate all product candidates by propagating the cost of $n$ to $in$ for $2\le i\le n$ after finalizing $n$. For sums start at the better of the product and $1+(n-1)$. For a strict improvement let $B$ be one below that incumbent and let $t$ be the cheaper child's cost. If $M(k)$ is the maximum value at cost $k$, then $t\le B/2$ and $M(t)+M(B-t)\ge n$. The smaller value is at most $M(t)$ even if the cheaper child is larger. Scan to the cap from the largest eligible $t$, since $M$ is nondecreasing. The checker computes $M$ directly by the two root operations. The binary construction uses at most three ones per bit after the initial one.

At scale $Q=10^{15}$ compute $l=\lfloor Qw(n)\rfloor$ by an integer square root of the floored squared rational. Use $l/Q$ in the prefix. For an atom update the scaled product upper bound $U$ to $\lceil UQ/(Q-l-1)\rceil$, starting at $Q$. Both exponential checks use the Taylor sum through degree nine and a geometric bound starting at degree ten. No floating-point comparisons enter.

## 4. Transfer and scope

For $r=\gamma\log_3 b-a\ge0$, every counted $n\le x$ has $w(n)\ge n^{-r}\ge x^{-r}$. Thus $E_\gamma(x)\le(R-1)x^r$, and even $\sum_{C(n)\le\gamma\log_3 n,\ n\ge2}n^{-r}\le R-1$. The three displayed exponents follow by comparing integer powers of $b$ and 3 after clearing rational exponents. The endpoint $\gamma=(a+1)/\log_3 b$ also gives density one for the strict lower bound, since a set with convergent reciprocal sum has density zero by bounding its tail above any fixed cutoff.

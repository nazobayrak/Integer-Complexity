# Finite determination and reconstruction from prime divisibility

For an unknown read-once sum/product tree, how much of its output distribution must we observe? One probability gives a size bound. A finite histogram then determines the entire law at that prime. For sums of pure products there is a much shorter reconstruction, with exactly one kind of ambiguity at 2.

These are proposed deductions from the project's [Haar mixture](general-prime-local-zeta-distributions/README.md) and [root inverse theorem](general-prime-zeta-inverse-structure/README.md). [Section 4](#4-arbitrarily-long-agreement-at-every-prime) constructs pairs that agree for arbitrarily many levels at all primes. The proofs use exact probabilities, with no claim of statistical stability or literature priority.

## 1. One denominator counts multiplication gates

Give every leaf an independent uniform value modulo each $p^q$, equivalently a Haar value in $\mathbb Z_p$. Flatten adjacent like operations, forget order and absorb any sum with a leaf child into one leaf, bottom-up. This [distributional reduction](general-prime-zeta-inverse-structure/README.md#1-universal-invisibility-and-normal-reduction) preserves the output law. All counts below refer to the resulting tree.

Let $M=\sum_{\times}(r-1)$ over product vertices of arity $r$. Write $V$ for the valuation and $w=1-1/p$. The mixture gives $V=K+G$ in law with independent $G$ of mass $w p^{-j}$ at $j\ge0$. Depth $K$ starts at zero, takes the minimum at sums, and at an $r$-fold product adds the child depths and $r-1$ fresh independent copies of $G$.

**Theorem 1.** The denominator of $\Pr(V=0)$ in lowest terms is exactly $p^{M+1}$. If $M>0$, the reduced tree has at most $2M$ leaves. Equality is attainable.

**Proof.** As a polynomial in $w$, $B=\Pr(K=0)$ starts at 1, becomes $w^{r-1}\prod_i B_i$ at a product and $1-\prod_i(1-B_i)$ at a sum. Induction gives degree $M$ with leading coefficient $\pm1$. Every child of a sum is a product of positive degree, so the top term survives. Evaluating $wB$ at $(p-1)/p$ and clearing $p^{M+1}$ leaves only the top term nonzero modulo $p$.

If there are $b$ product vertices and $a$ sum vertices, all edges from sums point to distinct product vertices. For $a>0$ the sum of the excess arities at sums is at most $b-a\le M-1$. For $a=0$ it is zero. Add 1 and the excess arities at products to count leaves. A sum of $M$ disjoint binary products attains the bound (one product for $M=1$). For $M=0$ only the leaf remains. $\square$

## 2. How many levels determine the law?

**Theorem 2.** For $M\ge1$ the least common denominator, normalized at zero, of all depth generating functions $D(t)=\mathbb E[t^K]$ with this $M$ is

$$
Q_M(t)=\prod_{j=1}^M(1-t/p^j)^{M-j+1},\qquad L=\deg Q_M=M(M+1)/2.
$$

The histogram of $\min(V,H)$ with $H=\max(1,L-1)$ determines the entire output law at this prime. First use level one to learn $M$, with the leaf case already settled. No advance size bound is needed.

**Proof.** Every nonleaf $D$ is strictly proper, with poles only at $p^j$ of orders at most $M-j+1$ for $1\le j\le M$. At a product multiply the child functions and $(w/(1-t/p))^{r-1}$. This ensures properness even with leaf factors 1. Orders at $p$ sum to at most $M$. At $p^j$ for $j>1$, any contributing child uses at least $j-1$ of its gate count beyond its pole order, giving the stated bound.

At a sum all children are nonleaves. Partial fractions for a child give its mass at $q\ge0$ as a sum of terms $p^{-jq}P_j(q)$ with $\deg P_j\le M_i-j$. Summing from $q$ to infinity preserves these degree bounds by expanding $P_j(q+h)$ and summing the geometric moments in $h$. Multiply child tails to take the minimum. Exponents add to $j=\sum j_i$ and degrees to at most $\sum(M_i-j_i)=M-j$. Differencing consecutive tails gives the mass with the same bounds. Each polynomial times a geometric sequence has a strictly proper generating function with pole order at most one plus its degree, by expansion in binomial coefficients. This proves divisibility by $Q_M$.

Every factor is needed. For $j=1$ use one product of $M+1$ leaves. For $j\ge2$ partition $M$ into $j$ positive integers $e_i$ and sum products of $e_i+1$ leaves. Each child depth is a sum of $e_i$ geometrics, with mass $w^{e_i}\binom{q+e_i-1}{e_i-1}p^{-q}$. Its tail has the same degree $e_i-1$ with positive leading coefficient after removing $p^{-q}$. The root tail has just exponent $j$ and degree $M-j$. Differencing preserves that degree since $1-p^{-j}>0$. This realizes order $M-j+1$.

Finally $D=(1-t/p)\mathbb E[t^V]/w$. The histogram supplies its first $H$ coefficients and hence those of $N=Q_MD$. Since $\deg N<L$ and $N(1)=Q_M(1)$, at most one missing coefficient is determined by normalization. The mixture recovers the output law. Minimality of the common denominator does not imply minimality of $H$. $\square$

**Finite test across all primes.** Two trees with the same $M\ge1$ have identical laws at every prime if their histograms through $H$ agree at distinct primes whose product exceeds $2(2H+1)^{M+1}$. Indeed the capped output valuation is a deterministic function of $M+1$ independent geometrics capped at $H$. In $u=1/p$ the input masses are $(1-u)u^i$ for $i<H$ and $u^H$. The sum of their coefficient absolute sums is $2H+1$. Each histogram entry therefore has integer coefficients of absolute value at most $(2H+1)^{M+1}$. For a nonzero difference polynomial each tested prime would divide its leading coefficient, by clearing denominators. The product bound rules this out. Apply Theorem 2 at each prime. This decides equality of laws even if general tree injectivity remains open.

## 3. Recognizing and reconstructing a flat sum

Call a reduced tree **flat** here if it sums $k\ge2$ products of $d_i\ge2$ leaves each. Put $e_i=d_i-1$.

**Recognition without a promise.** Recover $D$ as above. For a nonleaf, a smallest pole at $p$ means a product. For a sum the [root inverse theorem](general-prime-zeta-inverse-structure/README.md#2-single-prime-inverse-theorem-for-the-root) gives smallest depth pole $p^k$ of order $s=1+\sum_i(r_i-2)$, where $r_i$ are its product children's arities. Thus

$$
M-(k+s-1)
$$

counts precisely the binary multiplications strictly below that first product layer. It vanishes exactly for a flat sum, because any deeper sum has product children.

**Theorem 3.** Within the flat class, the exact unit probability at any one odd prime recovers the unordered degrees without knowing $k$ or the leaf count. At 2 all unit-probability collisions are generated by a single exchange of degree multisets

$$
\{7,2\}\ \longleftrightarrow\ \{3,3,4\}.
$$

The histogram modulo 4 always suffices. If $k$ or the total leaf count is given, modulo 2 already suffices.

**Proof.** The observation gives both $M=\sum e_i$ and

$$
p^M\big(1-\Pr(V=0)/w\big)=\prod_i A_{e_i},\qquad A_e=p^e-(p-1)^e,
$$

by multiplying the child tails at 1. Use the classical Bang–Zsigmondy theorem (K. Zsigmondy, *Zur Theorie der Potenzreste*, 1892). For coprime $a>b>0$ and $e>1$, $a^e-b^e$ has a prime divisor absent at all earlier positive exponents, except when $e=2$ and $a+b$ is a power of two, or $(a,b,e)=(2,1,6)$. Here $2p-1$ is odd and greater than one. For odd $p$, after cancelling common factors indexed by equal exponents, a largest unmatched $e>1$ is impossible by its primitive divisor. Recover the number of invisible $A_1=1$ factors from $M$.

At 2 replace every exponent 6 by $2,2,3$ since $63=3^2\cdot7$. The same largest-exponent proof gives unique expanded multiplicities for exponents above 1. If one list has $h$ more sixes, it has $2h$ fewer twos and $h$ fewer threes. Equality of $M$ forces $h$ more ones. This is exactly $h$ exchanges, each changing the number of summands by one. Total leaves equal $M+k$.

Depth deconvolution from $\Pr(V=0),\Pr(V=1)$ also gives

$$
\Pr(K\ge2)=\prod_i\big(1-w^{e_i}(1+e_i/p)\big).
$$

At 2 the two sides of the exchange contribute $15/64$ and $11/64$. All other factors are positive, so no nonzero net exchange survives. The two displayed trees both have unit probability $65/256$, proving that one level can fail. $\square$

For general trees [even all level-one probabilities can collide](general-prime-density-collisions-tropical-polytopes/README.md). Recognition uses the longer histogram. None of the conclusions recovers labels lost to absorption, covers repeated variables, or assumes a literal-one cost model.

## 4. Arbitrarily long agreement at every prime

**Theorem 4.** For every $h\ge1$ there are two nonisomorphic distribution-reduced trees with equal leaf and gate counts, each with at most $17h^2-7$ leaves, whose **full output distributions** agree modulo $p^h$ and differ modulo $p^{h+1}$ for **every prime** $p$. The same pair works for all primes. Thus agreement holds modulo every integer whose prime exponents are at most $h$, by independent CRT coordinates at each uniform input.

Here are the first examples. The last column is the absolute difference in probabilities of zero modulo $2^{h+1}$.

| $h$ | Leaves per tree | Binary multiplications | Difference |
|---|---:|---:|---:|
| 1 | 10 | 7 | $2^{-9}$ |
| 2 | 44 | 33 | $2^{-23}$ |
| 3 | 112 | 85 | $2^{-38}$ |
| 4 | 180 | 137 | $2^{-53}$ |

**Proof.** Write $u=1/p$. Compare depths by the first nonzero term $D_A(t)-D_B(t)=\delta_h t^h+O(t^{h+1})$. The valuation series difference has first coefficient $w\delta_h$ in the same degree. The mixture is uniform within each valuation class modulo $p^q$, so this is precisely first separation at level $h+1$, with zero-residue probability difference $-w\delta_h$.

Start from the [ten-leaf density collision](general-prime-density-collisions-tropical-polytopes/README.md). Using juxtaposition for multiplication and $x$ for a fresh leaf at every occurrence, put $P=xx$ and $Q=xxx$. Then use

$$
A=x\big((P+P)xx+Q\big),\qquad B=(Q+P)(Q+P).
$$

Their constant coefficients agree and $\delta_1=u^4w^5(1+2u)>0$. For a direct calculation on pairs of depth masses $(a,b)$ and $(c,d)$ in degrees 0 and 1, a product gives $(wac,w(ad+bc+uac))$ and a sum gives $(1-(1-a)(1-c),(1-a)(1-c)-(1-a-b)(1-c-d))$. Start each leaf at $(1,0)$.

To combine any two such pairs $(A,B)$ and $(X,Y)$ of orders $i,j$, form $C(S,T)=ST+P$. Take the new pair

$$
C(A,X)C(B,Y),\qquad C(A,Y)C(B,X).
$$

The key identity comes from the binary product $P$ having depth tail $u^q$. Adding $P$ to any subtree of depth series $D$ multiplies its depth tail at $q$ by $u^q$. Using $\sum_{q\ge0}\Pr(K\ge q)t^q=(1-tD(t))/(1-t)$, the new series is

$$
\frac{w+u(1-t)D(ut)}{1-ut}.
$$

Apply this to $ST$, whose series is $wD_S(t)D_T(t)/(1-ut)$. Thus the four $C$ series are each a common constant in $S,T$ plus a common multiple of $D_S(ut)D_T(ut)$. Subtracting the two outer products cancels the constant and quartic terms. The exact new depth difference is

$$
\frac{w^3u(1-t)}{(1-ut)^3(1-u^2t)}
\big(D_A(ut)-D_B(ut)\big)\big(D_X(ut)-D_Y(ut)\big).
$$

Consequently $\delta_{i+j}=w^3u^{i+j+1}\delta_i\delta_j>0$. The new sums have only product children. Flattening adjacent products preserves binary gate counts and no absorption occurs. The laws differ, proving nonisomorphism.

For $h>1$ choose $i=\lfloor h/2\rfloor$ and $j=h-i$. The leaf counts obey $n_h=2(n_i+n_j)+4$, and multiplication counts obey $M_h=2(M_i+M_j)+5$. The leaf bound follows by induction using $2(i^2+j^2)\le h^2+1$. $\square$

Thus no fixed number of levels, even observed at every prime, determines arbitrary reduced laws. For trees with **at most** $M$ multiplications the worst required depth grows at least on the order of $\sqrt M$, while Theorem 2 gives a quadratic upper bound. Closing that gap and deciding whether two distinct reduced trees can agree at *every* level remain open here. [Branch reconstruction](branch-reconstruction.md) excludes collisions at all levels through 20 multiplications and in several unbounded classes.

[Exact finite checks](../code/check_prime_inversion.py) compare direct modular output counts, depth recurrences, reconstruction, flat collisions and the first separation of the constructed pairs.

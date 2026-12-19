# Counting integers when the defect budget grows

Write $C(n)$ for literal-one integer complexity and $\delta(n)=C(n)-3\log_3 n$. Use natural logarithms except where a base is shown. For positive integers $m,d$ put
$$
B(m,d)=\#\{2\le n\le3^m:\delta(n)\le d\}.
$$

**Proposed theorem.** Along every sequence with $d\to\infty$ and $d=o(m)$,
$$
\boxed{\log B(m,d)=(d+1)\log\frac{m}{d+1}+2d+o(d).}
$$

The $+1$ inside the first term matters when $d$ grows very slowly. This is a logarithmic estimate, with multiplicative uncertainty $\exp(o(d))$. It joins the [atom series](atom-series-density.md) to the project's [Cayley forest count](../dyadic-certificates/ranked-frontier-cayley-coefficients-and-affine-ray-descent.md). The fixed-budget results in [Altman and Zelinsky](https://arxiv.org/abs/1207.4841) and the [rank shell note](fixed-defect-rank-shells.md) concern a different limit. The proof here keeps track of the constants as the budget grows. Independent review remains open.

## 1. The upper bound

For $b>1$ and $c>0$ define
$$
Z_b(c)=1+\sum_{n\ge2} b^{-\delta(n)}\exp\left(-\frac{c\log_3 n}{b}\right).
$$
This uses the atom criterion with $s=c/(b\log 3)$ and $a=3\log_3 b-s$. For any fixed $c>\mathrm e$ we claim $Z_b(c)\le b$ for all sufficiently large $b$.

Use cutoff $N=\lceil(\log b)^2\rceil$. Among atoms, 3 has weight $\exp(-c/b)$. All other atoms have a uniform positive defect gap. Indeed 2 has positive defect, 4 has an efficient product, and an atom at least 5 has an optimal sum as in the criterion. A smaller summand of 1 costs at least $1-3\log_3(5/4)>0$ in added defect, and one of size at least 5 costs at least $5-3\log_3 2>0$. Thus all other small atoms together have weight $o(1)$, and their geometric product is $1+o(1)$. Including 3 gives $A\sim b/c$.

The unit increment charge is $h=(1+1/N)^a/b\sim1/b$. For the other increments take
$$
j=2^a\int_4^\infty t^{-a}dt=\frac{4\cdot 2^{-a}}{a-1}=o(1/b)
$$
since $3\log_3 2>1$. Use $\eta=h+j$. Even dropping the prefix subtraction, the criterion at $R=b$ has left side asymptotic to $b\mathrm e/c<b$. This proves the claim.

Set $L=m/(d+1)$, $b=cL$. Each integer counted contributes at least $b^{-d}\exp(-cm/b)$, so
$$
\log B(m,d)\le (d+1)(\log L+\log c+1).
$$
Take the limit superior after subtracting $(d+1)\log L$ and dividing by $d$, then let $c\downarrow\mathrm e$.

## 2. Decoding a product from a short ternary prefix

Give each vertex $v$ of a rooted forest a positive integer $a_v$. Form
$$
G_v=1+3^{a_v}\prod_{u\text{ child of }v}G_u,\qquad
A=\prod_{v\text{ root}}G_v .
$$
An empty product beside $3^{a_v}$ is omitted. Each component's total exponent is at most $H$. Require that $\sum_v c_v a_v=0$ for $c_v\in\{-2,-1,0,1,2\}$ implies every $c_v=0$.

**Prefix lemma.** $A$ is determined by $A\bmod 3^{2H+1}$ under these conditions, even when the full product is much larger.

Expansion gives a monomial for every ancestor-closed subset of the forest, including the empty set. The condition prevents equal exponents and hence ternary carries. Read the positive digit positions through $2H$ from the residue. A position is a sum of two positive positions precisely when its subset meets at least two components. In that case split it by components. Conversely, the relation condition forces a decomposition to be a disjoint union, and any two nonempty ancestor-closed sets inside one component share the root.

The indecomposable positions are therefore exactly the nonconstant terms from individual components. All are visible since they are at most $H$. Two such positions lie in different components precisely when their sum is visible. This partitions them by component. Restore the constant 1 in each component and multiply to recover $A$. $\square$

**Example.** For two single-vertex components with exponents 2 and 5, the positive positions are 2, 5 and 7. Splitting $7=2+5$ leaves the two factors. With many components the same test only needs positions through twice the maximum component exponent sum.

## 3. Counting choices for one block

Fix an integer $r\ge4$ for now. Each block uses $r$ rooted components of $r$ vertices each, so $K=r^2$. Give each component exponent sum at most $H=\lfloor(r-3)L\rfloor$. As $L\to\infty$ with $r$ fixed, the number of distinct admissible products $A$ is at least
$$
(1-o_r(1))\frac{1}{r!}
\left(\frac{r^{r-1}}{r!}\binom{H}{r}\right)^r .
$$
Here and below $o_r(1)$ tends to zero with $L$ at fixed $r$.

Indeed, temporarily order the components and label each tree. There are $r^{r-1}$ rooted trees per component by Cayley's formula, and $\binom{H}{r}$ positive tuples. Besides the prefix condition, impose the same absence of small relations on the descendant sums $w_v=\sum_{u\text{ below or equal to }v}a_u$. This change of coordinates is triangular with unit diagonal. Each excluded relation in either system costs $O_r(H^{K-1})$ tuples by fixing all but one coordinate. There are finitely many for fixed $r$.

For clarity, the [forest reconstruction](../dyadic-certificates/ranked-frontier-cayley-coefficients-and-affine-ray-descent.md#12-generic-numerical-reconstruction-from-antichain-gaps) uses gaps from the largest exponent. They are precisely sums of $w_v$ on antichains, since the omitted vertices are a disjoint union of descendant subtrees. The indecomposable positive gaps recover the singleton weights. Two weights are incomparable precisely when their sum is a gap. The relation condition on $w$ rules out spurious decompositions and pair sums. The greater of two comparable weights is the ancestor. Taking cover relations recovers the forest, then subtraction recovers each $a_v$. Thus a value costs at most $r!(r!)^r$ choices of labels and component ordering. The prefix lemma makes these distinct products distinguishable from their short residues as well.

## 4. Concatenating independently chosen blocks

Write $d=t(K+1)+h$ with $0\le h<K+1$. Build $t$ nested blocks from the inside out, starting at $Y=1$. At each step replace
$$
Y\longmapsto 1+3^z A Y,\qquad
2H+1\le z\le2H+\lfloor L\rfloor.
$$
Each block costs $K+1$ unit additions and $3$ times its exponent sum. The innermost factor 1 is omitted. Add $h$ outer steps of the form $Y\mapsto1+3^vY$ with $1\le v\le\lfloor L\rfloor$, then multiply by $3^{a_0}$ with $1\le a_0\le\lfloor L\rfloor$.

This encoding is injective in the chosen products and exponents. Strip the outer power by ternary valuation. For the $h$ outer steps, subtract one and strip the exact power of three. In each block $z$ is the valuation after subtracting one because both factors are units. Dividing by $3^z$ exposes $AY$. The inner $Y$ is 1 modulo $3^{2H+1}$ by construction. Recover $A$ by the prefix lemma, divide by it exactly and continue. Any losses from relabelling were already charged within a block.

Let $S$ be the exponent sum including $a_0$. The cost is at most $3S+d$ and the value lies between $3^S$ and $2^d3^S$, since each unit addition increases the value by a factor at most two. Thus the defect is at most $d$. Each block uses at most
$$
(r+2)H+L\le(K+1-r-6)L
$$
exponent units, and the other $h+1$ choices each use at most $L$. Hence $S\le m-t(r+6)L\le m-d$ eventually, as $t/d\to1/(K+1)$ and $L\to\infty$. The values are therefore within the required range.

Including the $z$ choice, the logarithm of the number of choices per block is at least
$$
(K+1)\log L + D_r + o_r(1),\qquad
D_r=r\left((r-1)\log r+r\log(r-3)-2\log(r!)\right)-\log(r!).
$$
The outer choices contribute $(h+1)\log L+o_r(1)$. Thus the limit inferior of $(\log B-(d+1)\log L)/d$ is at least $D_r/(K+1)$ for every fixed $r$. By Stirling's formula this tends to 2 as $r\to\infty$. This order of limits avoids any assumption of genericity for a forest with $d$ vertices at once. $\square$

## 5. The cost band and the series limit

**Cost band.** For $N_d(m)=\#\{n\ge3^m:C(n)\le3m+d\}$ the same regime gives
$$
\log N_d(m)=d\log(m/d)+2d+o(d).
$$
In the lower construction use $L=m/d$ and replace the free outer exponent with the unique nonnegative exponent making $S=m$. Omit the multiplier if zero. The inner product is a ternary unit, so stripping its outer power still recovers the data. This leaves $d$ free coordinates.

For the upper bound use $c>\mathrm e$ and $b=cm/d$. A chosen efficient factorization is a product of copies of 3 and a part $v$ represented by atoms other than 3. The sum of weights of multisets without 3 is $O(1)$ by the product estimate in Section 1, since removing the geometric factor multiplies the estimate by $1-\exp(-c/b)$. Include the empty multiset with weight one. Every band value lies in $[3^m,3^{m+d/3}]$. So each such multiset permits at most $1+\lfloor d/3\rfloor$ outer powers, and its weight is at least that of the represented band value, hence at least $b^{-d}\exp(-c(m+d/3)/b)$. Consequently
$$
\log N_d(m)\le d\log b+c(m+d/3)/b+O(\log(d+1)).
$$
This yields the result as $c\downarrow\mathrm e$. The argument does not take a fixed-$d$ error term to be uniform.

**Exceptional integers near the classical bound.** Let $E_\gamma$ count the exceptions in the [density theorem](atom-series-density.md). Both the limit inferior and limit superior in $m$ of
$$
m^{-1}\log E_{3+\varepsilon}(3^m)
$$
are $\varepsilon\log(1/\varepsilon)+2\varepsilon+o(\varepsilon)$ as $\varepsilon\downarrow0$. Indeed, with $k=\lfloor m/(1+\varepsilon/3)\rfloor$,
$$
N_{\lfloor\varepsilon k\rfloor}(k)
\le E_{3+\varepsilon}(3^m)
\le B(m,\lfloor\varepsilon m\rfloor).
$$
The lower inclusion uses $k\le\log_3 n\le k+\varepsilon k/3$. For any sequence $\varepsilon\to0$ choose $m$ large enough at each step to approximate the desired limit superior or inferior to $o(\varepsilon)$, with $\log m=o(\varepsilon m)$. The two joint estimates then give the stated expansion. The rounding and exterior exponent contribute $O(\log m/m)$, and the change from $m$ to $k$ costs $O(\varepsilon^2\log(1/\varepsilon))$.

**Series limit.** For fixed $c>\mathrm e$, let $y\in(0,1)$ be the solution of $y=\exp(y)/c$. Then $Z_b(c)/b\to y$. For the upper bound replace $R=b$ in Section 1 by $R=zb$ for any $y<z<1$. The ratio of the criterion's left side to $b$ tends to $\exp(z)/c<z$.

For the lower bound take any fixed $j\ge1$ and all generic forests with $j$ vertices, positive vertex exponents and a nonnegative outer exponent, of total exponent $l$. As in Section 3 impose both relation exclusions. Attach all components to a fixed additional root. Cayley's formula and reconstruction give
$$
\frac{(j+1)^{j-1}}{j!}\binom{l}{j}+O_j(l^{j-1})
$$
distinct values. Indeed there are $\binom{l}{j}$ exponent choices per labelled forest, each excluded hyperplane loses $O_j(l^{j-1})$ choices and every orbit has $j!$ labellings by distinct weights. These values are disjoint across $(l,j)$, since the highest occupied ternary position is $l$ and the number of indecomposable gaps is $j$. Include $j=0$ via powers of three with $l\ge1$.

Each such integer has defect at most $j$ and logarithm to base 3 at most $l+j$. Set $z=\exp(-c/b)$. Weight each by at least $b^{-j}z^{l+j}$, sum over $l$ and divide by $b$. Using $\sum_{l\ge j}\binom lj z^l=z^j/(1-z)^{j+1}$, the error vanishes for each fixed $j$. Summing first over finitely many $j$ and then increasing the cutoff gives
$$
\liminf_{b\to\infty} Z_b(c)/b
\ge\sum_{n\ge1}\frac{n^{n-1}}{n!c^n}=y.
$$
The last identity follows from Lagrange inversion for $T=x\exp(T)$, using the branch at zero and $x=1/c<1/\mathrm e$.

## 6. The critical scale

Let $c_*(b)=\inf\{c>0:Z_b(c)<\infty\}$. The proof also gives
$$
\lim_{b\to\infty} c_*(b)=\mathrm e .
$$
The upper bound is Section 1. For fixed $0<c<\mathrm e$, suppose $Z_b(c)$ were finite along a sequence $b\to\infty$. Choose integers $m$ so large that $m/b\to\infty$ and $\log Z_b(c)=o(m/b)$ along that sequence. Set $d=\lfloor\mathrm e m/b\rfloor$. Counting the same terms as in Section 1 and using the theorem gives
$$
\log Z_b(c)\ge\log B(m,d)-d\log b-cm/b
\ge (\mathrm e-c+o(1))m/b,
$$
a contradiction. This does not decide convergence at the boundary itself.

[Finite checks](../code/check_forest_prefix.py) exercise the decoding and construction. They are separate from the limiting argument.

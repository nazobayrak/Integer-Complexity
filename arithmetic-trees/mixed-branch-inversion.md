# Separating different branches of an arithmetic tree

Can two different reduced trees give identical output distributions at every prime power? Here are two reconstruction results with no size cap and a necessary condition on arbitrary sums. The unrestricted question remains open. These are proposed proofs for review.

Use independent uniform inputs on a [distribution-reduced tree](finite-prime-inversion.md#1-one-denominator-counts-multiplication-gates). Arity counts inputs after flattening adjacent equal operations. A pure product multiplies leaves. A flat sum adds pure products. All repeated subtrees use fresh inputs.

**Results.** The laws at all prime powers determine the reduced tree within each of these classes.

1. A product of any leaves and any flat sums, with unrelated arities and product sizes allowed.
2. A sum of products from class 1, provided that **within each product** the flat sums all have the same arity. Different products may use different arities. The product sizes inside the flat sums are unrestricted.

In particular the laws distinguish all trees of height at most three, counting edges from root to leaf. Section 2 also recovers information about each individual product below **any** sum, even with deeper descendants. Section 3 explains the remaining obstruction.

Write $u=1/p$, $w=1-u$, $D(t)=\mathbb E[t^K]$ and $S(q)=\Pr(K\ge q)$ for the [depth law](general-prime-local-zeta-distributions/README.md). Products of arity $e+1$ multiply child series and insert $g^e$, where $g=w/(1-ut)$. Sums multiply tails. We use the [root theorem](general-prime-zeta-inverse-structure/README.md#2-single-prime-inverse-theorem-for-the-root) to fix the root and its arity. Each finite-level probability is polynomial in $u$. Equality at infinitely many primes therefore gives a formal identity, allowing evaluation at complex numbers in the proofs. The [finite test](finite-prime-inversion.md#2-how-many-levels-determine-the-law) also applies.

## 1. Products of arbitrary flat sums

The problem is to identify each flat sum in a product of depth series. After cancelling the root's known power of $g$, each leaf contributes 1. We prove that there is no nontrivial multiplicative relation among the flat sum series over the integers.

### A polynomial that retains its degree under specialization

A flat sum with $k\ge2$ summands of sizes $n_i+2$ has tail

$$
S(q)=u^{kq}P(q,w),\qquad
P=\prod_{i=1}^k P_{n_i},\qquad
P_n(q,w)=\sum_{a=0}^n\binom{q+a-1}{a}w^a .
$$

Indeed $P_n$ comes from waiting for $n+1$ successes of probability $w$. To see at least $q$ failures before completion, the $q$-th failure must follow at most $n$ successes. At $q=0$ use polynomial continuation, giving 1.

**Lemma.** Put $d=\sum n_i$. For different multisets of the same $k,d$, the leading coefficient in $q$ of the difference of their two $P$ polynomials is a nonzero rational multiple of $w^d$.

**Proof.** Each leading coefficient is $w^d/\prod n_i!$. If these agree, normalize each factor by $w^n q^n/n!$ and expand in $x=1/q$. The normalized factor is

$$
\prod_{j=0}^{n-1}(1+jx)
\left(1+\sum_{b=1}^{n}
\frac{n^{\underline b}(x/w)^b}{\prod_{j=1}^b(1+(n-j)x)}\right),
$$

where $n^{\underline b}$ is a falling factorial. In its formal logarithm, the coefficient of $x^r$ from the first product is
$(-1)^{r+1}\sum_{j=0}^{n-1} j^r/r$, a polynomial in $n$ of degree $r+1$ with leading coefficient $(-1)^{r+1}/(r(r+1))$. The logarithm of the parenthesis contributes degree at most $r$ in $n$. Indeed at order $s$, the falling factorial contributes degree $b$ and the reciprocal product at most $s-b$. Terms with $b>n$ vanish automatically. Products in the logarithm preserve the degree bound.

The first unequal power sum of the $n_i$ therefore gives a first unequal log coefficient independent of $w$. Such a power sum occurs by order $d$ since the positive entries are at most $d$ in number and their first $d$ power sums determine them by Newton's identities, padding with zeros. The constant count $k$ and first power sum already agree. Exponentiating preserves the first difference. Reinstating the common leading coefficient proves the lemma. $\square$

**Example.** The product sizes $(3,3,3,6)$ and $(2,4,4,5)$ give $k=4$, $d=7$ and the same coefficient $w^7/24$ of $q^7$. Subtract the second tail polynomial from the first. The coefficient of $q^6$ is $-w^7/24$, which stays nonzero at every $w=1-\zeta$ for $\zeta\ne1$.

### A zero belonging to one summand type

Write $z=u^k t$ and
$J(z,w)=(1-z)^{d+1}\sum_{q\ge0}P(q,w)z^q$.
This is a polynomial with $J(1,w)=d![q^d]P$, by expansion in binomial coefficients. The tail identity gives

$$
tD(t)=1-(1-t)\frac{J(z,w)}{(1-z)^{d+1}}.
$$

Cancel identical branches on the two sides of a proposed relation. Take the largest remaining $k$, and let $\zeta$ be a primitive $k$-th root of unity. For $d\ge1$ the equation

$$
(1-u^k t)^{d+1}=(1-t)J(u^k t,1-u)
$$

has a unique analytic solution $t=T(u)$ near $(u,t)=(\zeta,1)$ with $T(\zeta)=1$. The derivative of left minus right in $t$ there is $J(1,1-\zeta)\ne0$. The equation first gives $1-T=O((u-\zeta)^{d+1})$, then $1-u^kT$ has a simple zero and $1-T$ has order exactly $d+1$. Thus along this curve the chosen series vanishes and no denominator in the relation vanishes identically.

If the chosen branch occurs on one side, some branch on the other side must vanish identically along its curve, since a finite product of nonzero analytic germs is nonzero. A smaller arity gives value 1 at $(\zeta,1)$. A branch of the same arity with $d=0$ gives $(1-u^k)/(1-u^kt)$, nonzero along the punctured curve. A second vanishing branch must have the same $k,d$ by the order just computed. But for different multisets the lemma gives a difference polynomial of some degree $b$ with leading coefficient nonzero at $w=1-\zeta$. Its tail generating function along the curve has a pole of order $b+1$, so the two tail functions cannot agree there. Two vanishing depth series would both give tail function $1/(1-T)$, a contradiction.

If the maximal arity has only $d=0$ factors, their pole at $t=u^{-k}$ cannot cancel. A smaller arity is regular and nonzero along that curve near $(\zeta,1)$. This excludes the last case and proves class 1. $\square$

## 2. What a general sum reveals about each product

For a product child of arity $e+1$, write $K=X+H$. Here $X$ sums $e$ fresh geometrics, and $H$ sums the independent depths of its sum children. When the product is nonpure let $k$ be the **least arity among those sums**. Define $C(q)$ by taking the coefficient of $u^{kq}$ in $\Pr(H=q)$.

**Theorem.** At any sum, the laws recover the multiset of triples $(e,k,C)$ for the nonpure products, together with the arities of all pure products. In particular the minimum arity in the next sum layer is associated with its own product, even when several products have identical arities.

For each sum child of minimal arity $k$, take the sequence $A(q)$ from the [immediate arity theorem](branch-reconstruction.md#1-all-arities-immediately-below-a-sum). Then $C$ is the ordinary convolution of those sequences, with $C(0)=1$ and $C(q)>0$ at nonnegative integers. This follows by distributing $q$ among the children. A positive allocation to a larger arity costs a higher power of $u$. In particular, when there is just one minimum-arity sum, $C$ recovers all its input arities.

### Two terms of a tail polynomial

Use the [exponential polynomial expansion](finite-prime-inversion.md#2-how-many-levels-determine-the-law) and write the product tail as $Y F(q,Y)$ evaluated at $Y=u^q$. The coefficients of $F$ are polynomials in $q$ over $\mathbb Q(u)$. This representation is unique. For fixed $0<u<1$, a polynomial identity on all $(q,u^q)$ follows by separating the lowest exponential rate and letting integer $q$ tend to infinity. Thus a sum law gives the product of the $F$ polynomials after removing the known power of $Y$.

For a nonpure product we have

$$
F(q,Y)=A(q,u)+\sum_{j\ge k}u^{e(j-1)}B_j(q,u)Y^{j-1},
$$

with finitely many terms, all regular at $u=0$, and

$$
A(q,0)=\binom{q+e-1}{e-1},\qquad B_k(q,0)=(-1)^e C(q+e).
$$

For a pure product $F=P_{e-1}(q,w)$.

**Derivation.** First expand depth masses as sums of $u^{jq}$ times polynomials in $q$. Passing to tails sums forward shifts with weights $u^{js}$ for $s\ge0$, preserving regularity and the value of each coefficient polynomial at $u=0$. Differencing reverses the operation. Sums multiply tails. In a convolution of equal rates the coefficient is a polynomial by finite power summation. For rates $i<j$, the convolution of $u^{iq}a(q)$ and $u^{jq}b(q)$ is

$$
u^{iq}\sum_{s\ge0}u^{(j-i)s}a(q-s)b(s)
-u^{jq}\sum_{s\ge1}u^{(j-i)s}a(-s)b(q+s).
$$

The infinite sums are rational in $u$ by geometric power summation and regular at zero. This proves regularity by induction. The least rate for $H$ is $k$, with coefficient at zero $C(q)$ by the allocation argument. Each convolution with a fresh geometric has $i=1$, $a=w$ in the formula. It contributes a factor $u^{j-1}$ at rate $j>1$ and replaces the leading coefficient there by its negative shifted forward one step. Repeating $e$ times gives $B_k$. The rate-one value follows by counting weak compositions of $q$ among the $e$ fresh geometrics. $\square$

### Reading the individual triples

**Products with $e\ge2$.** At $(u,Y)=(0,0)$, the polynomial $F$ has a simple root $q=-1$. Hence it has a unique analytic root $q=R(u,Y)$ there. These roots are observed as a multiset from the total product. Indeed substituting any such root into an equal product forces some factor on the other side to vanish identically, since power series form an integral domain. Cancel the common monic linear factor $q-R$ and repeat. Products with $e=1$ have no such root.

A pure branch gives a root independent of $Y$. Otherwise the first positive degree in $Y$ of $R$ is $k-1$ and its coefficient vanishes to order exactly $e(k-1)$ in $u$. This follows by implicit differentiation or coefficient comparison, since $B_k(-1,0)=(-1)^e C(e-1)\ne0$. Thus both $e$ and $k$ are visible. In $R(u,Z/u^e)$ take the coefficientwise limit at $u=0$. It exists because the rescaled equation for $F$ is regular and has a simple root at $(q,Z)=(-1,0)$. Its nonconstant solution $r(Z)$ satisfies

$$
\binom{r(Z)+e-1}{e-1}+(-1)^e C(r(Z)+e) Z^{k-1}=0 .
$$

This determines $C$ uniquely, since a nonzero polynomial cannot vanish on a nonconstant series.

**Products with $e=1$.** Substitute $Y=Z/u$ in the whole product and set $u=0$. All branches with $e>1$ now contribute only their known binomial constants in $Z$. A pure binary product contributes 1. What remains is a product of $1-C(q+1)Z^{k-1}$. This determines every pair $(k,C)$. For fixed nonnegative integer $q$, group the complex zeros by radius. Each factor gives a complete regular polygon with a positive real vertex. At a given radius the largest order of a root of unity among the normalized zeros gives the largest polygon size. Its primitive vertices give the multiplicity. Remove those polygons and repeat. The radii give $C(q+1)$ for each size. For each size the elementary symmetric functions of these values at infinitely many $q$ identify the polynomial multiset by interpolation and unique factorization.

Subtracting the recovered nonpure arities from [all product arities](branch-reconstruction.md#1-all-arities-immediately-below-a-sum) gives the pure counts. $\square$

## 3. Recognizing and reconstructing a sum with several different products

Class 2 is recognizable **among all reduced trees**. A hidden deeper branch cannot give the same laws. For example, let $P=xx$, $L=P+P$ and $N=P+P+P$ with fresh leaves throughout. At the sum $xL+LN$, the two product children both have $e=1$ and minimum sum arity 2. The test below gives $W=2+3=5$ against a lower bound of 4. At $xL+LL$ it gives equality, so that entire tree is identifiable.

### A degree test for hidden layers

Write $m(q)=\Pr(K=q)$ and let $M$ count binary multiplications. Define $W$ recursively as zero at a leaf, the maximum of 1 and the child values at a product, and the sum of the child values at a reduced sum. For every nonleaf,

$$
\deg_u m(q)=M+qW\quad(q\ge0).
$$

Moreover the leading coefficients have the same sign for every $q$ at a given tree. For a geometric draw the mass is $(1-u)u^q$. At a product, convolve the child masses and fresh geometric masses. The largest degree is attained by assigning all $q$ units to factors with maximal $W$. Tied terms have the same sign, and leaf masses only allow allocation zero. At a sum, each child tail $S_i(q+1)=1-\sum_{a=0}^q m_i(a)$ has leading term from $-m_i(q)$, since the children have positive $M_i,W_i$. Multiply these tails, then difference to get $m(q)$. The term from $-S(q+1)$ dominates, including at $q=0$. This proves the assertion by induction.

In particular $W$ is visible from just the first two masses as polynomials in $u$. For a sum root with $s$ product children, Section 2 supplies $k_i$ for each nonpure child. We have

$$
W\ \ge\ s+\sum_{i\ \mathrm{nonpure}}(k_i-1).
$$

Equality holds exactly in class 2. Indeed the width $W$ of any sum is at least its arity, with equality precisely for a flat sum, since each nonpure product has width at least two. A nonpure product's width is the maximum over its sum children. That maximum equals the minimum arity $k_i$ exactly when all those sums are flat and have arity $k_i$.

### Recovering the entire child laws in the equality case

For each nonpure product, the mass of $H$ has only rate $k$, since all its summands have that rate. The expansion in Section 2 reduces to

$$
F(q,Y)=A(q,u)+B(q,u)Y^{k-1},\qquad
B(q,u)=u^{e(k-1)}B_k(q,u).
$$

For $e\ge2$, the individual root $R$ from Section 2 now determines the rational function $B/A$. Two branches sharing the root and $k$ satisfy $(AB'-A'B)(R,u)=0$, where primes denote the second branch. Since $R$ is nonconstant in $Y$, the polynomial in $q$ must vanish identically. For $e=1$, first divide the total product by its value at $Y=0$ and cancel the already identified normalized factors for $e\ge2$. For every fixed integer $q\ge0$ and sufficiently small positive $u$, the remaining factors are $1-(-B/A)Y^{k-1}$ with $-B/A>0$ by Section 2. The same polygon argument recovers the ratios with multiplicities. Equality at all such $q,u$ gives equality of the polynomial in an auxiliary variable having those ratios as roots, separately for each $k$, hence the same multiset over $\mathbb Q(q,u)$.

To recover the missing scale, $A$ has degree at most $e-1$ in $q$, since the pole of $D=g^eD_H$ at $t=1/u$ has order $e$. Extend the exponential polynomial $S(q)$ to negative integers. Then

$$
S(-a)=1\qquad (0\le a\le e-1).
$$

Indeed $D_H$ is strictly proper, so $D(t)=O(t^{-e-1})$ at infinity. For a partial fraction $(1-ct)^{-b}$ the coefficient at $t^{-a}$ at infinity, for $a\ge1$, is the negative of the mass formula $\binom{q+b-1}{b-1}c^q$ continued to $q=-a$, by the binomial expansion. Thus the continued masses at $-1,\ldots,-e$ vanish. The identity $S(q)-S(q+1)=m(q)$ extends by uniqueness, giving the claim from $S(0)=1$.

At $q=-a$ we therefore have $u^q A+u^{kq}B=1$. This uniquely determines $A(-a,u)$ from $B/A$. If the ratio has a pole there then $A(-a,u)=0$, and simultaneous zeros are impossible. Interpolate $A$ at these $e$ points and recover $B$. The whole tail of each child is now known. Apply Section 1 separately to each recovered product. This proves class 2. $\square$

**A restriction at product roots.** Divide the root series by $g^e$ to obtain the series of $H$. If it is 1, the product is pure. Otherwise, the least exponent of $u$ in $\Pr(H=1)$ is the minimum sum arity $k$. The degree of $\Pr(H=1)$ minus that of $\Pr(H=0)$ is the maximum width of the sum children by the same convolution argument. If these two statistics coincide, every child sum is flat of arity $k$, and Section 1 recovers the product even without a class promise.

**Necessary conditions on a minimal collision.** Minimize the common multiplication count among pairs of nonisomorphic trees with equal laws. For a product root at least one side must contain a nonflat sum child, by Section 1. The maximum child width therefore exceeds the minimum child arity and is at least 3. For a sum root, both sides must have strict inequality in the degree test. Each must have at least two nonpure products. Otherwise Section 2 matches all pure children and cancelling their positive tails gives either identical trees or a smaller collision. Each nonpure child contributes at least two to the width and one must contribute at least three. Thus a minimal sum-rooted collision with $s$ children has $W\ge s+3\ge5$.

**Boundary.** A strict inequality in the degree test signals a product with deeper layers or different sum arities. Its polynomial can contain several positive powers of $Y$. A single root then need not specify all coefficient ratios by the argument above. Neither that case nor a general product of unrelated nonflat sums is settled here.

**Checks.** The [exact checker](../code/check_mixed_branches.py) expands flat tail polynomials over the integers and tests the leading difference. It independently interpolates product tails from depth samples, checks the shifted coefficient formula modulo 101, verifies negative levels over the rationals and compares the observed rates against the shape criterion. The proofs above do not depend on a finite search.

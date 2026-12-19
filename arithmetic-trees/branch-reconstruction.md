# Reconstructing branches from output distributions

Can nonisomorphic reduced trees have identical laws at every prime and precision? The general question is open here. The results below rule out such a pair for several infinite classes and through **20 binary multiplications** without shape restrictions. They are proposed deductions and computational certificates for review.

Use independent uniform inputs and the [distributional reduction and depth law](finite-prime-inversion.md#1-one-denominator-counts-multiplication-gates). Equal-looking subtrees always use disjoint inputs. Write $u=1/p$, $w=1-u$, $D_T(t)=\mathbb E[t^{K_T}]$, $S_T(q)=\Pr(K_T\ge q)$ and $B_T=\Pr(K_T=0)$. At a sum, multiply the tails. At a product of arity $r$, multiply the depth series and insert $(w/(1-ut))^{r-1}$. For fixed $q$, the tails are integer polynomials in $u$ by capping all geometric draws at $q$. Data at infinitely many primes identify these polynomials exactly.

## 1. All arities immediately below a sum

**Theorem.** For any reduced sum, the unconditioned laws at infinitely many primes determine the multiset of product-child arities, regardless of the subtrees below them.

Write $k$ for the number of products and $e_i=r_i-1$ for their excess arities. For each fixed integer $q\ge1$,

$$
S_T(q)=u^{kq}\left(A(q)+O(u)\right),\qquad
A(q)=\prod_{i=1}^k\binom{q+e_i-1}{e_i-1}.
$$

**Proof.** A product with excess $e$ has depth $X+H$, where $X$ sums $e$ fresh geometrics and $H$ sums depths of its sum children. Inductively every product tail at level $j$ is $O(u^j)$ and every sum tail is $O(u^{2j})$, since a reduced sum has at least two products. Thus $\Pr(H\ge j)=O(u^{2j})$ for $j\ge1$, by a union bound over weak compositions of $j$ among the children. In the event $X+H\ge q$, the contribution from $X<q$ is bounded by a sum of $O(u^{q-j+2j})$ for $1\le j\le q$. Meanwhile $\Pr(X\ge q)$ has leading coefficient $\binom{q+e-1}{e-1}$ at $u^q$, by counting weak compositions of $q$. These steps also prove the inductive bounds starting with $H=0$. Multiply the product tails to obtain the formula.

The order at $u=0$ for $q=1$ gives $k$. The multiplicity of the root $-a$ of $A$ equals the number of $e_i>a$ for each integer $a\ge1$. Taking successive differences and using $k$ recovers all arities. For example, $A(q)=(q+1)^2(q+2)/2$ and $k=3$ give arities $2,3,4$. Only finitely many levels are needed to interpolate $A$, since its degree is at most the [observable multiplication count](finite-prime-inversion.md#1-one-denominator-counts-multiplication-gates) and $A(0)=1$. $\square$

**Detecting deeper branches.** Call a product pure when all of its children are leaves. Compare the observed tail at 1 with the prediction from replacing every product by a pure product of the same arity,

$$
R(w)=\frac{1-B_T(w)}{\prod_i(1-w^{e_i})}.
$$

If there is a nonpure product, let $e$ be the least excess arity among nonpure products and $h$ their count at that excess. Then $R(w)=1+h w^e+O(w^{e+1})$ at $w=0$. Indeed every nonleaf has $B(0)=0$ by the depth recursion, so each nonpure product has $B_i(w)=O(w^{e_i+1})$. Each pure factor cancels exactly. This second expansion uses polynomial continuation to $w=0$, a different evaluation from the large-prime limit above.

## 2. Reconstruction with unbounded depth

**Theorem.** Within either of the following classes, the laws at infinitely many primes determine the whole reduced tree. Both classes allow arbitrary depth and arity. At every sum, allow arbitrary pure products and any number of identical copies of **one** nonpure product shape. At every product use the corresponding rule below.

1. At most one child is a sum.
2. All sum children, if present, are copies of one shape that includes a pure binary product as an immediate child.

**Proof.** The [root theorem](general-prime-zeta-inverse-structure/README.md#2-single-prime-inverse-theorem-for-the-root) identifies the operation and arity. At a sum, Section 1 gives all arities and then the excess and multiplicity of the sole nonpure type if it occurs. Cancel the known pure tails and take the unique positive $h$-th root at each level to recover that child's tail.

At a product, divide out the known geometric factors. The remaining series is 1 exactly when all children are leaves. In case 1 any remaining nontrivial series is the sole sum child's series. In case 2 it is $D_A^b$ for $b$ copies of a sum $A$. Its constant coefficient is $B_A(w)^b$. The presence of a pure binary product makes $B_A$ vanish to order exactly one at $w=0$, since the linear terms of the binary products add with positive coefficients. This gives $b$. The series root is unique with positive constant coefficient at each prime. In either case the arity supplies the remaining leaf count. Repeat on the recovered children. $\square$

The two rules are separate promises. For sums of several unrelated nonpure shapes, [mixed branch inversion](mixed-branch-inversion.md) identifies which children extend further and gives a separate reconstruction criterion.

**Finite version of Sections 1 and 2.** For a tree with $M\ge1$ multiplications put $H=\max(1,M-2)$. One exact histogram through level $H$ at any prime

$$
p>2(2H+1)^M
$$

suffices for both results. This bound trades a large prime for a linear number of levels.

Indeed the histogram gives the first $H$ depth masses by geometric deconvolution. For $q\le H$ the polynomial $S(q)$ has degree at most $qM$ and coefficient absolute values at most $(2q+1)^M$. Each of the $M$ geometric draws capped at $q$ has masses $(1-u)u^i$ for $i<q$ and $u^q$, with total coefficient absolute sum $2q+1$. Multiply and select the outcomes of the tail event. Thus the coefficients are the unique signed base-$p$ digits of $p^{qM} S(q)$ evaluated at $u=1/p$, recovered by taking centered residues successively. The denominator at level one already gives $M$.

At a product the leading term of $S(1)$ is $(r-1)u$, so even the product arity needs no poles in this version. At a sum, $\deg A=\sum_i(e_i-1)\le M-k\le M-2$. Together with $A(0)=1$ the known levels suffice. The cancellations and positive roots in Section 2 recover the same $H$ levels for each child. Every child has at most $M$ draws, so the digit argument applies recursively with the original bounds. The leaf has zero tail.

## 3. A finite branch test covering arbitrarily large trees

**Computer-assisted theorem.** At the single prime 2, the full law is injective within the following class. Impose the restriction **only on the children of the root**, with $M$ counting binary multiplications in each child separately.

| Root | Permitted children, with arbitrary multiplicities |
|---|---|
| Sum | Any product with $M\le13$, and pure products of any arity |
| Product | Leaves, any sum with $M\le13$, and sums of any number $j\ge2$ of pure binary products |

For example, the theorem allows a million copies of a 13-multiplication subtree. It controls the variety of branches, with no cap on their total size.

**Proof for a product root.** Remove the geometric factors using the known arity. A sum of $j$ pure binary products has depth series $g_j=(1-2^{-j})/(1-2^{-j}t)$. Each bounded child has depth series $N/Q_{13}$ with $\deg N<91$ by [finite determination](finite-prime-inversion.md#2-how-many-levels-determine-the-law).

First cancel equal factors $g_j$ with $j>13$ on both sides. Their multiplicities must agree. Indeed no bounded child has a pole or zero at $2^j$ for $j>13$. For a child with $m\le13$ gates, $D(0)$ has denominator exactly $2^m$ and odd numerator. The mass at $i$ has denominator dividing $2^{m(i+1)}$ by capping each of its $m$ independent geometrics at $i+1$. Coefficient $i$ of $Q_m$ has denominator dividing $2^{mi}$, so the same mass bound holds for coefficient $i$ of $Q_mD$. At $t=2^j$, after multiplying by $2^m$, the constant term is odd and all other terms are even for $j>m$.

Reduce the remaining rational identity modulo $998244353$. For each bounded sum other than the geometric cases, compute $N$ and strip all factors $1-2^{-j}t$ for $1\le j\le13$. Only these factors could come from denominators or geometric children. The factor test below forces equal multiplicities of every remaining shape. Cancel them over the rationals. The poles of $g_j$ now recover the remaining geometric multiplicities, and the root arity gives the number of leaves.

**Proof for a sum root.** For any bounded product write

$$
S(q)=F(q,2^{-q}),\qquad
F(q,Y)=\sum_{j=1}^{13}\sum_{a=0}^{13-j} c_{ja}q^aY^j.
$$

This is the tail expansion from [finite determination](finite-prime-inversion.md#2-how-many-levels-determine-the-law). Equality of products of these tails gives a polynomial identity in $q,Y$ even with unboundedly many factors. Indeed a nonzero lowest power of $Y$ would have a polynomial coefficient tending to zero along the positive integers after division by its exponential, which is impossible. Each product contributes a factor $Y$. A pure product of any arity leaves just a polynomial in $q$ after removing $Y$, by its negative binomial law.

Cancel the common $Y$ powers using the root arity. Substitute $q=2337$ while keeping $Y$ indeterminate. The pure factors become nonzero rational constants. To avoid any divisibility assumptions on these constants, cross-normalize the two products of nonpure factors by multiplying each by the other's constant term in $Y$. These terms are nonzero modulo the checking prime, as verified in the replay. The resulting identity reduces modulo $998244353$. The factor test forces all nonpure counts to agree. Cancel those tails in the original law. The [flat inverse theorem](finite-prime-inversion.md#3-recognizing-and-reconstructing-a-flat-sum) recovers the remaining pure products at 2. For a single remaining product its excess is determined by $B=2^{-e}$.

**Factor test.** Each irreducible factor appearing in only one remaining polynomial forces equality of that branch's multiplicity on the two sides. Remove every such branch and repeat. Multiplicities are compared as integers by unique factorization, even when they exceed the characteristic.

| Branch polynomials | Initial | After one pass | After two |
|---|---:|---:|---:|
| Sum child numerators with geometric factors removed | 49,328 | 7 | 0 |
| Nonpure product tails after specialization | 38,527 | 0 | 0 |

The [replay](../code/check_branch_factors.py) builds the 91 coefficients of each numerator by truncated multiplication. For tails it inverts the 91 by 91 evaluation matrix at levels 0 through 90 over the checking field. Invertibility there certifies that the rational interpolation has denominators prime to the field characteristic. It verifies the factorizations and removes branches until none remain. Only separation after specialization is used. A shared factor at one specialization would not certify a collision. $\square$

## 4. A sharp three-level result through 20 multiplications

**Exhaustive finite theorem.** Among all reduced trees with at most 20 binary multiplications, the exact distribution modulo 8 identifies the tree. Modulo 4 can fail with seven multiplications.

The [C++ replay](../code/check_mod8_trees.cpp) generates multisets of alternating children in nondecreasing order, with a leaf allowed only under a product. At each sum the child counts add to $M$. At a product the child counts plus one per child add to $M+1$. This exhausts the reduced grammar once per unordered shape. It checks all **157,647,407** nonleaves, including comparisons across the two operations at each size. The unit denominator separates different sizes and the leaf. The first three depth masses are equivalent to the valuation histogram through level 3 by geometric deconvolution. Their denominators are powers of two, so distinct triples after reduction modulo $1000000007$ certify distinct rational triples.

For the lower bound put $P=xx$, $Q=xxx$, $R=P+P+P$, with fresh leaves in every occurrence. Compare $RR$ and $x(P+Q+x(P+P))$. Both have probabilities $207/256$ and $583/1024$ of divisibility by 2 and 4 respectively. Their probabilities of divisibility by 8 are $24180/65536$ and $24179/65536$. The Haar mixture gives equal probabilities within each valuation class.

Consequently any pair agreeing at every prime and precision must have at least **21** multiplications per tree. At least one tree must also violate the branch condition of Section 3. The [arbitrarily long finite collisions](finite-prime-inversion.md#4-arbitrarily-long-agreement-at-every-prime) show why this computation alone cannot settle unrestricted injectivity.

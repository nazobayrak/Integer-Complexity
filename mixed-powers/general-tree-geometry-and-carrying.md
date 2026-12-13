# General expression-tree geometry, affine divisibility, and carrying

Research continuation • 12 December 2026 • Working note (audited compilation)

## Scope and status

This note consolidates the recent general-tree discussion, following `Research guide.md` and `Integer-complexity-research-dump.txt` in the Integer Complexity — Research and Algorithms project. The principal objects are the affine-section profile, robust binary valuation, normalized geometric deficit, bounded additive skeleton and compressed binary carry budget. These statements concern arbitrary positive expression trees unless optimality or minimality is explicitly specified. Neither unrestricted power conjecture is proved. The project records local computational equality for pure powers through 134 and mixed powers for binary exponent through 77 with unrestricted ternary exponent; those certificates were not rerun here.

**Audit convention.** Addition remains binary, with child swaps identified; multiplication is identified under associativity and commutativity. Multiplication by one is forbidden (except an empty product as bookkeeping). The preceding chat inconsistently merged additive parenthesizations. The reproducible corrected count through normalized deficit 32 is 62 nonbinary additive factors and 80 nontrivial cores, 22 of them optimal. The six absent levels are 4, 8, 16, 18, 20, 32. The earlier 41-core count is not the complete binary-tree classification. A fresh independent affine check on 59 reduced canonical trees with additive dimension at most five inspected 94,959 affine sections; all recurrences and gcd identities agreed. Earlier larger computational check totals were not independently reproduced. The attached Python script uses only the standard library and regenerates the tables and affine tests.

## 1. Intrinsic monomial geometry

Let $T$ be an expression with $L$ occurrences of 1, ordinary value $N$, and $d$ addition gates. Give each leaf its own variable and expand its multilinear polynomial $P_T$. Its support $S_T$ consists of distinct binary vectors, with coefficient one. At multiplication the support is a Cartesian product; at addition it is an affine join of the child supports embedded in separate coordinate blocks. Inductively $|S_T|=N$ and $\dim_{\rm aff} S_T=d$. For the join dimension, neither child support has zero in its affine hull: inductively there is a linear functional equal to one on every monomial (at a product use one child's functional; at a sum add the two child functionals). This ensures that the two child affine spaces are independent and their join has dimension $d_A+d_B+1$.

Define $M_T(k)=\max_{\dim F\le k}|F\cap S_T|$, over affine flats inside the intrinsic affine hull. Extend profiles constantly beyond their dimension. The exact recurrences are

$$M_1(k)=1,\qquad M_{AB}(k)=\max_{i+j\le k}M_A(i)M_B(j),$$
$$M_{A+B}(k)=\max\{M_A(k),M_B(k),\max_{i+j+1\le k}(M_A(i)+M_B(j))\}.$$

The product upper bound follows by projection onto one factor and bounding the dimensions of the fibers. Product flats attain the bound. For a join, if a flat meets both supports, the affine spans of the two intersections cost their dimensions plus one; conversely their affine join realizes the bound. If it meets only one, use that child's profile. For example, $1+3\cdot3$ has profile $(1,2,4,6,9,10)$.

A maximizing intersection size can therefore be realized by pruning the tree: at products retain both children; at additions retain both or only one. A pruning losing at least $r$ additive dimensions loses at least $r$ leaves (discarding a child with $j$ additions costs at least $j+1$ leaves). Thus

$$C(M_T(d-r))\le L-r.$$

Let $\delta=L-3\log_3N$. The classical maximum-value bound gives

$$M_T(d-r)/N\le\min(1,3^{(\delta-r)/3}).$$

## 2. Code hierarchy and Fourier concentration

Evaluate affine binary functions on $S_T$ to obtain a binary code of dimension $d+1$. Its generalized Hamming weights are

$$D_r=N-M_T(d-r)\quad(1\le r\le d),\qquad D_{d+1}=N.$$

Indeed a common zero set of $r$ independent affine functions is either empty or an affine flat of codimension $r$, and every such flat arises this way. Hence $D_r\ge N(1-3^{(\delta-r)/3})$.

Write $X(h)=\sum_{x\in S_T}(-1)^{h\cdot x}$ in intrinsic coordinates (translation changes only an overall sign). For an $r$-dimensional linear sign subspace $H$, projection onto $H^*$ partitions $S_T$ into fibers of sizes $n_\alpha$. Fourier inversion and Parseval give

$$2^r n_\alpha=\sum_{h\in H}(-1)^{\alpha(h)}X(h),\qquad
2^{-r}\sum_{h\in H}|X(h)|^2=\sum_\alpha n_\alpha^2.$$

Since each fiber has size at most $M_T(d-r)$,

$$\mathbb E_{h\in H}(|X(h)|/N)^2\le 3^{(\delta-r)/3},$$
$$\Pr_{h\in H}(|X(h)|\ge\theta N)\le\min(1,\theta^{-2}3^{(\delta-r)/3})\quad(0<\theta\le1).$$

For a saving expression of $N=2^a3^b$ with $L=2a+3b-s$, set $\eta=2-3\log_3 2$; then $\delta=\eta a-s$. The resulting bound is independent of $b$. For $N=2^a$, if all signed values on $H$ are divisible by $2^{a-1}$, nonzero values have magnitude at least $N/2$, so the zero fraction is at least $1-4\cdot3^{(\eta a-s-r)/3}$ (or zero if this lower bound is negative).

## 3. Robust valuation and odd-section certificates

Define $\rho(T)=\min_{X(h)\ne0}v_2(X(h))$. For any subset $I$ of leaves let $c_T(I)$ count monomials containing every leaf in $I$. Define $q_{\rm odd}(T)=\min\{|I|:c_T(I)\text{ odd}\}$. Do not confuse this with the nonbinary addition count $q$ below.

**Theorem.** $\rho=q_{\rm odd}$, with the exact recursive rules:

| Gate | Robust valuation |
|---|---|
| Unit | 0 |
| Product | $\rho_A+\rho_B$ |
| Sum, opposite parity | 0 |
| Sum, odd–odd | 1 |
| Sum, even–even | $\min(\rho_A,\rho_B)$ |

Proof: induction shows an odd expression admits a signed value of magnitude one, and an even expression admits signed zero. For a product, choose independently. For a sum of odd children choose signs to produce 0 or 2; for opposite parities use 0 and 1; for even children choose zero in each. This proves the robust valuation recurrence (in the even–even case zero one child and attain the other's minimum). For $q_{\rm odd}$, products require an odd count in both children; at a sum any nonempty certificate must be contained in just one child. An odd expression has a leaf with odd incidence, by induction: at a product both counts are odd, and at a sum one child is odd. Thus the certificate recurrence agrees. In particular the minimum odd section always exists and $\rho\le d$.

Every codeword weight is divisible by $2^{\rho-1}$ if $\rho\ge1$, since signed values are $N-2\operatorname{wt}(c)$. For any $r$-dimensional subcode, the sum of its weights is $2^{r-1}$ times its support size. Consequently $2^{\rho-r}\mid D_r$ for $1\le r\le\rho$. The extremal weights alone need not recover the robust valuation: the product of addition-only blocks of sizes 4 and 6 has $N=24$, $D_1=4$, $D_2=8$, and $\rho=2$, whereas the weight divisibility constraints allow 3.

## 4. Exact affine-divisibility hierarchy

For $1\le r\le d$, define $G_r=\gcd_{\operatorname{codim}F=r}|F\cap S_T|$, with zero sections allowed in the gcd.

**Theorem.** $G_r=2^{\max(\rho-r,0)}$.

To prove sharpness, expand signed evaluation in Boolean leaf variables $h_i$:

$$X_T(h)=\sum_I(-2)^{|I|}c_T(I)\prod_{i\in I}h_i.$$

Boolean Möbius inversion shows every coefficient is divisible by $2^\rho$. Thus $f_T=2^{-\rho}X_T\bmod 2$ has degree at most $\rho$, and the odd certificate of size $\rho$ gives a nonzero degree-$\rho$ coefficient. Passing to intrinsic coordinates preserves the degree: the global phase has no effect modulo two, and a surjective linear coordinate map has a linear right inverse.

Fourier inversion proves every codimension-$r$ section is divisible by $2^{\max(\rho-r,0)}$. For $r\le\rho$, a nonzero $r$-fold derivative of $f_T$ gives an affine $r$-flat on which its sum is odd. If this flat does not contain zero, take its linear span of dimension $r+1$. If its parallel linear $r$-flat has even sum, the full span has odd sum, and summing over all its linear hyperplanes (each point appears an odd number of times) shows one linear $r$-flat has odd sum. On that sign subspace every fiber has valuation precisely $\rho-r$, by Fourier inversion modulo two after division by $2^\rho$. For $r>\rho$, subdivide an odd section of codimension $\rho$; at least one finer section is odd. When $\rho=0$, start with the whole support. No odd prime divides every section: for every sign character choose an $r$-dimensional subspace containing it, express the Walsh coefficient using its fiber sizes, and invert the full Walsh transform over the field of odd characteristic. This would otherwise force the nonempty support indicator to vanish.

### Abundance of sharp projections

For $\rho=s\ge1$, the top-degree polarization $\Omega(h_1,\ldots,h_s)=\Delta_{h_1}\cdots\Delta_{h_s}f_T$ is a nonzero alternating multilinear form. A nonzero alternating $j$-form has radical of codimension at least $j$ (it descends to the quotient by its radical). Successive random contractions therefore remain nonzero with probability at least $\prod_{j=1}^s(1-2^{-j})$. Nonzero evaluations require independent vectors, so conditioning on independence can only improve this lower bound. A uniform $s$-subspace consequently has all its fibers odd with probability at least this product, which decreases to about 0.288788. If $v_2(N)>s$, such a projection cannot be balanced. This is a structural diagnostic, not a positive rewrite theorem.

## 5. Geometric density and normalized deficit

Set

$$p=N/2^d,\quad g=-\log_2p,\quad t=d-\rho,\quad R=2^t,\quad W=N/2^\rho,\quad \mathcal E=R-W.$$

Both $R,W$ multiply at product gates. Thus $\mathcal E(AB)=R_B\mathcal E_A+W_A\mathcal E_B=R_A\mathcal E_B+R_B\mathcal E_A-\mathcal E_A\mathcal E_B$.

Write $B=1+1$. A full-support reduced tree is a product of binary blocks (or the unit): the product preserves density one, and a sum achieves density one only with both operands equal to one. Every tree has a unique decomposition $B^kT_0$ up to the stated equivalence, extracting exposed binary blocks at the top product; the remaining $T_0$ is its geometric core. Multiplication by $B$ leaves $p,t,\mathcal E$ unchanged.

For $d>\rho$, an odd-fiber projection of rank $\rho$ has fibers of odd size in a space of size $2^{d-\rho}$, so $N+2^\rho\le2^d$. This also follows directly since $\mathcal E$ is a positive integer when the support is not full. Equality is classified below using high-density cores, avoiding an earlier incomplete argument based on complements.

### Finite-core theorem

Every nonbinary addition has density multiplier at most 3/4, as proved in §7. Hence for a nontrivial core of deficit at most $K$, $\mathcal E=2^t(1-p)\ge2^{t-2}$ and $t\le\lfloor\log_2(4K)\rfloor$. At a nonbinary additive root $d\ge2\rho+1$: for even–even operands each dimension is at least its valuation; for odd–odd, a nonbinary sum has $d\ge3$; for opposite parities $\rho=0$. Summing over the $m$ top-level additive factors of a core gives $\rho\le t-m$ and $d\le2\lfloor\log_2(4K)\rfloor-m$.

A reduced nonunit expression has $L\le2d$. One proof: a leaf has $d=0,L=1$; if the root is a product both children are nonunits and the bound adds; if a sum has one or two unit children the bound follows immediately from $d=d_A+d_B+1$, and otherwise it follows from both child bounds. Consequently $L(T_0)\le4\lfloor\log_2(4K)\rfloor-2$. For fixed $K$ there are finitely many nontrivial geometric cores; arbitrarily large bounded-deficit trees arise solely through exposed binary extensions.

### Exhaustive enumeration for $\mathcal E\le32$

If an additive root has child dimensions $i\le j$, then $\mathcal E(A+B)\ge(2^j-1)/2$. For odd–odd or opposite parity use $\rho\le1$ and $2^{i+j+1}-2^i-2^j\ge2^j-1$. For even–even use $\rho\le i$ and divide the same bound by $2^i$ before simplifying. Thus each child dimension is at most $\lfloor\log_2(2K+1)\rfloor$. Generate reduced trees by dimension using the binary sum recurrence and flattened products, form nonbinary additive factors, and enumerate their multisets; the product deficit law ensures monotonic pruning. For $K=32$, child dimensions 0–6 suffice. See the full corrected table in Appendix A.

## 6. High-density classification and exclusions

Every nontrivial core with $p\ge1/2$ is one of:

| Core | Density | Normalized deficit |
|---|---|---|
| $1+B^j$ ($j\ge1$) | $1/2+2^{-j-1}$ | $2^j-1$ |
| Addition-only four-leaf tree | $1/2$ | 2 |
| $(1+B)^2$ | $9/16$ | 7 |

Proof: three nonbinary factors already give density at most $(3/4)^3<1/2$. Two factors require each to have density at least 2/3, and only $1+B$ does (if both children are nonunits, the density is at most 1/2; otherwise the density is at most $1/2+2^{-d_V-1}$). With one additive factor, two nonunit children require both to be binary blocks for density at least 1/2. For $1+V$ the requirement is $N_V\ge2^{d_V}-1$. If $V$ is not full, $p_V\le3/4$, forcing $d_V\le2$ and $V=1+B$. This includes the other parenthesization of the four-leaf sum.

If $\mathcal E=1$, then $p=1-2^{-t}\ge1/2$, and the table forces $T=B^k(1+B)$; conversely it attains equality in $N+2^\rho=2^d$. More generally, if $\mathcal E=2^j$, positivity of $W$ gives $t\ge j+1$ and $p\ge1/2$. The table excludes every $j\ge2$.

For smooth values $2^a3^b$ the only nontrivial high-density core values are 3, 4, 9. In the infinite family $1+2^j$, smoothness implies $1+2^j=3^b$. For $j\ge2$, reduction modulo 4 forces even $b$, and $(3^{b/2}-1)(3^{b/2}+1)=2^j$ forces factors 2 and 4. Thus $j=1,3$ are the only possibilities. All high-density smooth cores have cost at least $2a+3b$; binary extensions preserve that property.

## 7. Global local-loss factorization and bounded skeleton

At multiplication $p(AB)=p(A)p(B)$; at addition

$$p(A+B)=p(A)p(B)\frac{A+B}{2AB}.$$

Hence

$$p(T)=\prod_{v\in\mathrm{Add}(T)}\left(\frac1{2A_v}+\frac1{2B_v}\right),\quad g(T)=\sum_{v\in\mathrm{Add}(T)}\log_2\frac{2A_vB_v}{A_v+B_v}.$$

The multiplier equals one exactly for a binary block. Every other addition costs at least $\log_2(4/3)$. If $q$ is the number of all nonbinary addition gates, at any depth, then

$$q\le\left\lfloor g/\log_2(4/3)\right\rfloor.$$

Collapse binary blocks and record exponents on product segments: bounded $g$ gives a finite set of architectures with unbounded binary exponents. For $p\ge2^{-k}$, at most $\lfloor k/\log_2(4/3)\rfloor$ nonbinary gates occur. This strengthens the top-factor count by controlling nested additions.

### Complete parametric classification for $p\ge1/4$

Here $q\le4$. Define $F_j=1+B^j$, $S=F_1$, $D=B+B$. Ignore arbitrary exposed binary factors throughout. For $q=0$, the core is the unit. For $q=1$, the cores are $F_j$, $B+B^j$ ($j\ge1$), and $B^2+B^2$, since $p(B^i+B^j)=(2^{-i}+2^{-j})/2$. For $q=2$, the independent-factor forms are $F_iF_j$, $DF_i$, $D^2$, $S(B+B^2)$; the nested forms are $1+B^kF_i$, $1+B^kD$, $B+S$, $B+BS$ ($i,j\ge1,k\ge0$). To see completeness for the nested case, one child has zero nonbinary gates and is $B^j$ ($j\ge0$); the other is $B^k$ times a one-gate factor from the preceding list. Substitute these into $(2^j+2^kN_U)/2^{j+k+d_U+1}\ge1/4$. For $j\ge2$ there is no solution; $j=1$ yields $S$ or $BS$, and $j=0$ yields the two indicated families. The independent-factor classification follows by multiplying their densities (each at most 3/4).

Call a gate large if its larger operand is at least seven. Its multiplier is at most 4/7. Two large gates and a third nonbinary gate give at most $12/49<1/4$; one large gate and three other gates give at most $27/112<1/4$. Thus three-gate cores contain at most one large gate and four-gate cores contain none. When all operands of nonbinary gates are at most six, exact enumeration gives 34 cores (including the unit), by $q=0,1,2,3,4$: 1, 5, 13, 11, 4. Appendix B lists them. The four-gate boundary consists of $S^4$, $S^3F_2$, $S^2(1+S)$, $(1+S)^2$ with densities $81/256,135/512,9/32,1/4$ respectively.

A three-gate core containing one large gate has that gate at the root of one top-level additive factor: any nonbinary additive ancestor would be another large gate. It therefore has form $V(B^iU+B^jW)$ with $U,V,W$ chosen from the finite small-operand core collection, $q(U)+q(V)+q(W)=2$. Its allowed exponents are exactly those with at least one operand at least seven and

$$p(U)p(V)p(W)\left(2^{-i}/N_U+2^{-j}/N_W\right)\ge1/2.$$

This is a finite parametric description, rather than a finite list of trees.

## 8. Carrying and the least-counterexample obstruction

Compress every binary block into a variable $x$; leave other unit atoms as 1. Write $P_T(x)=\sum_{i=1}^M x^{e_i}$ with terms counted with multiplicity, $P_T(2)=N$, $f=\min e_i$. At products $f$ adds and $M$ multiplies; at nonbinary sums $f$ takes the minimum and $M$ adds. Hence $M\le2^q$, and at an additive root with $q\ge1$,

$$M\le1+2^{q-1}.$$

**Carry theorem.** With $s_2$ the binary digit sum,

$$v_2(N)-f+s_2(N)\le M.$$

There are exactly $M-s_2(N)$ binary carries in reducing the expanded multiset of powers to the binary digits. Raising the least occupied level from $f$ to $v_2(N)$ requires a carry crossing every intermediate level. This proves the inequality.

**Extraction lemma.** For $0\le h\le f(T)$, a representation of $N/2^h$ has cost at most $L-2h$, counting a residual unit as an empty product of cost zero. For a nonunit residual this is an ordinary expression. Prove by induction: a binary block is immediate; at a product split $h$ into permissible child exponents and omit residual units; at a nonbinary sum with $h>0$, divide both children by $2^h$ (both minima are at least $h$), restoring at most two units to write their sum, so the cost is at most $L-4h+2\le L-2h$. For $h=0$ keep the original expression (or empty unit). This lemma does not claim an ordinary zero-leaf representation of 1.

For the numerically least mixed-power counterexample $N=2^a3^b$ with optimal $L=2a+3b-s$, $s\ge1$, every optimum opens by addition (a product would split into smaller smooth endpoints). Its formal $f$ must be zero, since extraction would otherwise give a smaller saving expression. The residual cannot be one: if $N=2^f$, then $L\ge2f$ because the original tree contains at least $f$ binary blocks. The same proof applies to the least pure binary counterexample separately.

Combining the lemmas yields

$$a+s_2(3^b)\le1+2^{q-1},\quad q\ge1+\lceil\log_2(a+s_2(3^b)-1)\rceil.$$

In the pure case $a\le2^{q-1}$. Since $p\ge1/4$ implies $q\le4$, it would imply $a\le8$. But the classical lower bound $C(N)\ge2a+3b-\eta a$, where $\eta\approx0.10721$, excludes any saving when $a\le9$. Therefore every least counterexample satisfies

$$p<1/4,\qquad d>\log_2N+2,$$

and more generally

$$g\ge\log_2(4/3)\left[1+\lceil\log_2(a+s_2(3^b)-1)\rceil\right].$$

These are structural restrictions, not an unrestricted proof; stronger specialized bounds already exist in the project archive. In particular, the logarithmic lower bound on $g$ does not conflict with its potentially linear growth.

## 9. Open continuation

The natural next step is a joint density–term-count–carry optimization, replacing $M\le2^q$ with architecture-sensitive estimates. Other targets: the complete affine-section enumerator $\sum_{\operatorname{codim}F=r}z^{|S_T\cap F|}$ (oblique sections at products remain a difficulty), interaction of the gcd hierarchy with integral Smith layers and balanced sign spaces, and criteria converting a spectral or geometric obstruction into a cheap positive arithmetic rewrite. The exact affine and geometric results above establish relationships among existing invariants; they do not supply that missing rewrite. Publication novelty has not been established.

## Appendix A. Corrected full deficit table

B denotes $(1+1)$; parentheses record binary additions; products are flattened. The enumeration below retains distinct addition parenthesizations, so e.g. $B+B$ and $(B+1)+1$ are both included.

| Deficit | Count | Cores |
|---:|---:|---|
| 1 | 1 | `(B+1)` |
| 2 | 2 | `((B+1)+1)`, `(B+B)` |
| 3 | 1 | `(B*B+1)` |
| 4 | 0 | None |
| 5 | 2 | `((B*B+1)+1)`, `(B*B+B)` |
| 6 | 1 | `(B*B+B*B)` |
| 7 | 2 | `(B*B*B+1)`, `(B+1)*(B+1)` |
| 8 | 0 | None |
| 9 | 1 | `((B+1)*B+1)` |
| 10 | 2 | `((B+1)+1)*(B+1)`, `(B+B)*(B+1)` |
| 11 | 6 | `(((B+1)+1)+1)`, `((B*B*B+1)+1)`, `((B+1)*(B+1)+1)`, `((B+1)+B)`, `((B+B)+1)`, `(B*B*B+B)` |
| 12 | 5 | `(((B+1)*B+1)+1)`, `((B+1)*B+B)`, `((B+1)+1)*((B+1)+1)`, `((B+1)+1)*(B+B)`, `(B+B)*(B+B)` |
| 13 | 7 | `((((B+1)+1)+1)+1)`, `(((B+1)+1)+B)`, `(((B+1)+B)+1)`, `(((B+B)+1)+1)`, `((B+1)+(B+1))`, `((B+B)+B)`, `(B*B+B*B*B)` |
| 14 | 1 | `(B*B*B+B*B*B)` |
| 15 | 1 | `(B*B*B*B+1)` |
| 16 | 0 | None |
| 17 | 1 | `(B*B+1)*(B+1)` |
| 18 | 0 | None |
| 19 | 1 | `((B+1)*B*B+1)` |
| 20 | 0 | None |
| 21 | 1 | `((B*B+1)*B+1)` |
| 22 | 2 | `(B*B+1)*((B+1)+1)`, `(B*B+1)*(B+B)` |
| 23 | 6 | `(((B+1)+1)*B+1)`, `((B*B*B*B+1)+1)`, `((B*B+1)+1)*(B+1)`, `((B+B)*B+1)`, `(B*B*B*B+B)`, `(B*B+B)*(B+1)` |
| 24 | 1 | `((B*B+1)*(B+1)+1)` |
| 25 | 6 | `(((B*B+1)+1)+1)`, `(((B+1)*B*B+1)+1)`, `((B*B+1)+B)`, `((B*B+B)+1)`, `((B+1)*B*B+B)`, `(B*B+(B+1))` |
| 26 | 7 | `(((B*B+1)*B+1)+1)`, `((B*B+1)*B+B)`, `((B*B+1)+1)*((B+1)+1)`, `((B*B+1)+1)*(B+B)`, `(B*B+B)*((B+1)+1)`, `(B*B+B)*(B+B)`, `(B*B+B*B)*(B+1)` |
| 27 | 6 | `((((B+1)+1)*B+1)+1)`, `(((B+1)+1)*B+B)`, `(((B+B)*B+1)+1)`, `((B+1)*B+B*B)`, `((B+B)*B+B)`, `(B*B+B*B*B*B)` |
| 28 | 12 | `((((B*B+1)+1)+1)+1)`, `(((B*B+1)+1)+B)`, `(((B*B+1)+B)+1)`, `(((B*B+B)+1)+1)`, `((B*B+(B+1))+1)`, `((B*B+1)+(B+1))`, `((B*B+B)+B)`, `((B+1)*B*B+B*B)`, `(B*B+((B+1)+1))`, `(B*B+(B+B))`, `(B*B+B*B)*((B+1)+1)`, `(B*B+B*B)*(B+B)` |
| 29 | 3 | `(((B+1)+1)*B+B*B)`, `((B+B)*B+B*B)`, `(B*B*B+B*B*B*B)` |
| 30 | 1 | `(B*B*B*B+B*B*B*B)` |
| 31 | 1 | `(B*B*B*B*B+1)` |
| 32 | 0 | None |

## Appendix B. Small-operand density cores

All operands of nonbinary additions at most six, $p\ge1/4$. Binary additions retain their shape.

| q | Core | Exact density |
|---:|---|---:|
| 0 | `1` | 1 |
| 1 | `(B*B+1)` | 5/8 |
| 1 | `(B*B+B)` | 3/8 |
| 1 | `(B*B+B*B)` | 1/4 |
| 1 | `(B+1)` | 3/4 |
| 1 | `(B+B)` | 1/2 |
| 2 | `((B*B+1)+1)` | 3/8 |
| 2 | `((B+1)*B+1)` | 7/16 |
| 2 | `((B+1)*B+B)` | 1/4 |
| 2 | `((B+1)+1)` | 1/2 |
| 2 | `((B+1)+B)` | 5/16 |
| 2 | `((B+B)+1)` | 5/16 |
| 2 | `(B*B+1)*(B*B+1)` | 25/64 |
| 2 | `(B*B+1)*(B+1)` | 15/32 |
| 2 | `(B*B+1)*(B+B)` | 5/16 |
| 2 | `(B*B+B)*(B+1)` | 9/32 |
| 2 | `(B+1)*(B+1)` | 9/16 |
| 2 | `(B+B)*(B+1)` | 3/8 |
| 2 | `(B+B)*(B+B)` | 1/4 |
| 3 | `(((B+1)+1)+1)` | 5/16 |
| 3 | `((B*B+1)+1)*(B+1)` | 9/32 |
| 3 | `((B+1)*B+1)*(B*B+1)` | 35/128 |
| 3 | `((B+1)*B+1)*(B+1)` | 21/64 |
| 3 | `((B+1)+1)*(B+1)` | 3/8 |
| 3 | `((B+1)+1)*(B+B)` | 1/4 |
| 3 | `(B*B+1)*((B+1)+1)` | 5/16 |
| 3 | `(B*B+1)*(B*B+1)*(B+1)` | 75/256 |
| 3 | `(B*B+1)*(B+1)*(B+1)` | 45/128 |
| 3 | `(B+1)*(B+1)*(B+1)` | 27/64 |
| 3 | `(B+B)*(B+1)*(B+1)` | 9/32 |
| 4 | `((B+1)+1)*((B+1)+1)` | 1/4 |
| 4 | `((B+1)+1)*(B+1)*(B+1)` | 9/32 |
| 4 | `(B*B+1)*(B+1)*(B+1)*(B+1)` | 135/512 |
| 4 | `(B+1)*(B+1)*(B+1)*(B+1)` | 81/256 |

## Reproduction

Run `python3 geometric_tree_verify.py` (Python 3.10+). It prints the dimension counts, both complete tables, optimal-core count using integer-complexity dynamic programming, and an independent affine-section/robust-valuation cross-check. The script is intentionally small and does not use the earlier certificate caches.

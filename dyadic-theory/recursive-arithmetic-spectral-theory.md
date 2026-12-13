# Recursive arithmetic and spectral theory of integer-complexity trees

**Research continuation · 12 December 2026**  
Companion to `powers-of-two.pdf` (Sections 1–11b). Consolidation of the subsequent theory-building discussion: moment hierarchies, frontier geometry, integral group algebras, Smith reductions, mod-eight arithmetic, and coupled homology.

**Status.** The propositions below are symbolic deductions with proofs or proof sketches, checked for internal consistency while compiling. They are not externally peer-reviewed or claims of literature priority. The conjecture $C(2^k)=2k$ remains open. The final section explicitly separates proven identities from prospective work. No computational certificate range is asserted by this note.

## 1. Setup and inherited framework

Let $T$ be a binary expression using distinct literal-one leaves and the operations $+$ and $\times$. Write $V=V(T)$ for its value and $\ell=\ell(T)$ for its leaf count. Integer complexity $C(V)$ is the minimum leaf count; every subtree of an optimal display is optimal. All real logarithms are base two unless stated otherwise. Define

$$\kappa=3/\log 3,\quad \eta=2-\kappa,\quad \gamma=2\log3-3,\qquad g(T)=2\log V-\ell,\quad \delta(T)=\ell-\kappa\log V.$$

The classical growth bound gives $\delta\ge0$, or $g\le\eta\log V$. The gain at a dyadic endpoint with $\ell=2k-e$ is exactly $e$.

For normalized optimal displays, remove products by one; replace subtrees of value 2, 3, 4 by canonical displays, with 4 represented as $2\times2$. In the retained-tree recursion, retain both children at products; at a sum of value at least five write $A+B$ with $A\le B$, discard $A$, and continue in $B$. Stop at canonical twos and threes. Let $u,t$ count these atoms, let $D=\sum_i\ell(A_i)$, and put

$$\rho_i=\ell(A_i)-2\log(1+A_i/B_i),\qquad R=\sum_i\rho_i.$$

Then $\ell=2u+3t+D$ and $g=\gamma t-R$. For a partial frontier the analogous exact equality is $g(T)=\sum_Z g(Z)-D_{\cal F}+2\log(V/P)$, where $P=\prod_ZV(Z)$ and $D_{\cal F}$ is its discarded cost. These are the accounting identities of the companion paper. They must not be counted as independent savings.

Give each leaf its own variable. The expanded polynomial is multilinear with distinct monomial incidence vectors $\mathcal M(T)\subset\mathbb F_2^\ell$, of cardinality $V$. No monomial is constant. Assign independent uniform signs to leaves, giving a symmetric signed evaluation $Y_T$. Orthogonality gives $\mathbb E Y_T^2=V$ and $|Y_T|\le V$. Let $a(T)$ denote the affine dimension of the monomial set. Disjoint coordinate sets give

$$a(XY)=a_X+a_Y,\qquad a(X+Y)=a_X+a_Y+1.$$

Thus $a$ counts addition nodes. For a reduced nonunit tree $\ell/2\le a\le\ell-1$: this follows by induction, since at a product both children are nonunit, and at a sum a literal unit adds one leaf and one addition. A unit has $a=0$. A cut choosing both children at sums and one at products meets each monomial once; in particular the affine hull does not contain zero.

## 2. Full even-moment hierarchy

For $m\ge2$ define $M_{2m}=\mathbb E Y_T^{2m}$, and also set $M_0=1$, $M_2=V$. Independence and symmetry imply

$$M_{2m}(XY)=M_{2m}(X)M_{2m}(Y),\quad M_{2m}(X+Y)=\sum_{j=0}^{m}{2m\choose2j}M_{2j}(X)M_{2m-2j}(Y).$$

In particular, writing $Q=M_4$ and $M=M_6$,

$$Q(X+Y)=Q_X+6AB+Q_Y,$$
$$M(X+Y)=M_X+15B Q_X+15A Q_Y+M_Y.$$

Define the moment deficit, calibration, and slack by

$$\Delta_{2m}=\log\frac{V^{2m-1}}{M_{2m}},\quad v_{2m}=\frac{\gamma}{\Delta_{2m}(3)},\quad S_{2m}=v_{2m}\Delta_{2m}-g.$$

Canonical twos have deficit zero, and canonical threes have

$$\Delta_{2m}(3)=\log\frac{4\,3^{2m-1}}{3^{2m}+3}.$$

Both atoms have zero calibrated slack. All deficits, slacks and gains are additive at products. The exact identity is

$$\boxed{g=\gamma t-R=v_{2m}\Delta_{2m}-S_{2m}.}$$

The companion paper proves $S_4\ge D/3$. The next theorem adds an independent candidate upper bound (not an independent additive charge).

### Theorem 2.1 — sixth-moment slack

For normalized optimal displays, $S_6\ge 2D/5$. Consequently $g\le v_6\Delta_6-2D/5$.

**Proof.** Set $u_6=2-5v_6$, with $v_6=0.4153501366\ldots<5/12$ and $u_6=-0.0767506832\ldots<-1/15$. Then $S_6=\ell-u_6\log V-v_6\log M_6$. At a retained sum let

$$x=1+A/B,\qquad z=1+\frac{M_6(A)+15B M_4(A)+15A M_4(B)}{M_6(B)}.$$

The increment over $B$ is $\ell_A-u_6\log x-v_6\log z$. The monomial-pair contributions give $M_4(B)\ge3B^2-2B$ and $M_6(B)\ge15B^3-30B^2+16B$; the latter counts one monomial six times, two monomials with multiplicities four and two, and three monomials each twice. All remaining contributing sextuples are nonnegative. Also $M_6(A)\le A^5$, $M_4(A)\le A^3$, and Cauchy–Schwarz gives $M_6(B)B\ge M_4(B)^2$. Hence

$$z\le 1+\frac{A^5+15A^3B}{15B^3-30B^2+16B}+\frac{15A}{3B-2}.$$

For $A=1,B\ge4$, this is at most $21/8$; for $A=2,B=3$, at most $15/2$; and for $A=2,B\ge4$, at most 5. These bounds follow by monotonic decrease in $B$ of each rational term. Direct substitution, retaining the negative $u_6\log(5/3)$ in the second case, gives $u_6\log x+v_6\log z\le 3\ell_A/5$. If $B\ge A\ge3$, the denominator is at least $6B^3$, so $z\le1+A^2/6+(5/2)A+45/7\le2A^2$. The classical growth bound yields

$$u_6\log x+v_6\log z\le(5/12)(1+2\log A)\le(5/12)(1+2\ell_A\log3/3)\le3\ell_A/5,$$

where $\ell_A\ge3$. Each discarded branch thus contributes at least $2\ell_A/5$ to slack. Products add and canonical atoms have zero slack. Sum the increments. ∎

### Theorem 2.2 — affine limit and curvature

The probability of an extremal signing is $\Pr(|Y|=V)=2^{-a}$: precisely the characters vanishing on all differences of monomial vectors give a common sign on every monomial. Therefore

$$0=\Delta_2\le\Delta_4\le\Delta_6\le\cdots\uparrow\Delta_\infty=a-\log V.$$

The differences of successive deficits are nonincreasing by log-convexity of moments. The curvature

$$K=2\Delta_4-\Delta_6=\log\frac{VM_6}{M_4^2}\ge0$$

is product-additive, and vanishes precisely when all nonzero absolute signed evaluations agree (Cauchy–Schwarz equality). In particular, $g\le2v_6\Delta_4-v_6K-2D/5$.

### Theorem 2.3 — sharp infinite-order slack

Let $v_\infty=\gamma/(2-\log3)=0.4094208397\ldots$. Then

$$S_\infty=v_\infty(a-\log V)-g\ge c_\infty D,$$
$$c_\infty=\frac{2+2v_\infty-(2+v_\infty)\log(5/3)}2=0.5215907093\ldots.$$

**Proof.** The retained-sum increment is $\ell_A+v_\infty(a_A+1)-(2+v_\infty)\log(1+A/B)$. For $A=1$ use $B\ge4$ to get at least 0.63376058 per discarded leaf. For $A=2$ use $B\ge3$ and $a_A=1$, giving $c_\infty$. For $A\ge3$, use $a_A\ge\ell_A/2$, $A/B\le1$, and $\ell_A\ge3$, giving at least $1+v_\infty/2-2/3=0.53804375\ldots$. The sum $2+3$ is optimal and attains equality. ∎

**Interpretation.** The sharp limiting slack coefficient exceeds the certified fourth- and sixth-order coefficients, but the calibrated deficits also change, so these are not uniformly ordered upper bounds on gain. One should take their minimum on each subtree. The general sharp finite-order constants are open.

## 3. Frontier geometry, probability, and entropy

Choose any partial retained-tree frontier, splitting products and following only the larger child at selected sums. Let $Z_j$ be its boundary pieces, $P=\prod_jV(Z_j)$, $L=\log(V/P)$, $\epsilon=1-P/V$, and

$$r_{\cal F}=\sum_i(a(A_i)+1),\qquad D_{\cal F}=\sum_i\ell(A_i).$$

Here $r_{\cal F}$ is discarded affine rank, not robust valuation. Dimension recursion gives $a(T)=\sum_j a(Z_j)+r_{\cal F}$, and for normalized reduced trees $D_{\cal F}/2\le r_{\cal F}\le D_{\cal F}$.

Define the moment–geometry gap

$$J_m=\Delta_\infty-\Delta_{2m}=\log\left(2^a\mathbb E|Y/V|^{2m}\right).$$

It is nonnegative, product-additive, and decreases to zero.

### Theorem 3.1 — frontier stability

$$r_{\cal F}-2mL\le J_m(T)-\sum_jJ_m(Z_j)\le r_{\cal F}-2mL+2m\log(1+\delta_m),$$

where

$$\delta_m=2^{\Delta_{2m}(P)/(2m)}((V-P)/P)^{1-1/(2m)}.$$

In particular $D_{\cal F}\le2(J_m(T)-\sum_jJ_m(Z_j)+2mL)$.

**Proof.** Write $Y_T=Y_P+W$. The retained monomials are a subset of the original monomials; each removed monomial uses a discarded variable. Conditional expectation on the retained variables gives $\mathbb E[Y_T\mid\mathrm{retained}]=Y_P$. Jensen yields $M_{2m}(T)\ge M_{2m}(P)$, while orthogonality gives $\mathbb E W^2=V-P$ and $|W|\le V-P$. Thus $\|W\|_{2m}\le(V-P)^{1-1/(2m)}$. Minkowski bounds the ratio $\|Y_T\|_{2m}/\|Y_P\|_{2m}$ between 1 and $1+\delta_m$. Substitute into the definition of $J_m$ and the rank identity. ∎

### Theorem 3.2 — random walk and slow modes

Choose a monomial origin $b$ and let $H_T=\operatorname{span}\{u-b:u\in\mathcal M(T)\}\cong\mathbb F_2^a$. Consider the convolution walk on $H_T$ whose increment is uniform on $\mathcal M(T)-b$, with transition operator $K_T$. Character orthogonality proves

$$\Pr(W_{2m}=0)=M_{2m}/V^{2m},\qquad J_m=\log\operatorname{Tr}(K_T^{2m}).$$

Choose $b$ retained by a frontier. Its retained affine difference space $H_P$ is a subspace of $H_T$ with quotient dimension $r_{\cal F}$. There are $2^{r_{\cal F}}$ characters trivial on $H_P$. Their eigenvalues are at least $1-2\epsilon$, since the retained increments have total mass $1-\epsilon$ and all evaluate to +1. For $\epsilon\le1/2$ this implies

$$J_m\ge\log(1+(2^{r_{\cal F}}-1)(1-2\epsilon)^{2m}).$$

The projection of a random monomial to $H_T/H_P$ has entropy at most $H_2(\epsilon)+\epsilon r_{\cal F}$: it is zero with probability at least $1-\epsilon$, and conditioning on whether the monomial was retained gives this bound for all $\epsilon$. (The quotient can equivalently be realized on discarded leaf coordinates by the disjoint-branch decomposition.) Rank can thus be linear while Shannon entropy tends to zero. Exponentially many slow modes retain that hidden rank.

### Application to amplified odd operands

The companion paper establishes $\alpha=\lim C(2^n)/n$, $M_p=2^p-1$, $L_p=(2^p+1)/3$, and $C(M_p),C(L_p)=\alpha p+o(p)$ along odd primes. A single dyadic counterexample implies $\sigma=2-\alpha>0$. A frontier with $\log(B/A)\ge\theta p$ at each pruned sum satisfies $(V-P)/P=O(p2^{-\theta p})$, and $\Delta_{2m}(P)\le a(P)-\log P\le p+o(p)$ by the cost upper bound and the frontier size estimate. Therefore if $(2m-1)\theta>1$, the error in Theorem 3.1 is exponentially small and uniformly

$$\Delta_{2m}(T)=\sum_Z\Delta_{2m}(Z)+o(1),\qquad J_m(T)=\sum_ZJ_m(Z)+r_{\cal F}+o(1).$$

For orders 4, 6, 8, 10 the sufficient thresholds are respectively $1/3,1/5,1/7,1/9$. This compares fixed finite moments to the boundary even when discarded rank is large. It does not bound boundary gain by discarded cost.

## 4. Integral monomial group algebra

In $\mathbb Z[H_T]$ let

$$F_T=\sum_{u\in\mathcal M(T)}[u-b],\qquad A_T=m_{F_T}.$$

Here $m_F$ means the matrix of multiplication by $F$ in the group basis. The Fourier eigenvalues $E_T(\chi)=\chi(F_T)$ are integral; their absolute values have the same distribution as $|Y_T|$. The choice of origin multiplies $F_T$ by a group unit, preserving Smith factors and even moments.

At products $H_{XY}=H_X\oplus H_Y$ and $A_{XY}=A_X\otimes A_Y$. At sums $H_{X+Y}=H_X\oplus H_Y\oplus\mathbb F_2$, with a new group generator $v$ and $F_{X+Y}=F_X+vF_Y$ for compatible centers. Thus, with $B=A_X\otimes I_Y,C=I_X\otimes A_Y$,

$$A_{X+Y}=\begin{pmatrix}B&C\\ C&B\end{pmatrix}.$$

One object now encodes augmentation $V$, affine dimension $a$, moments via normalized traces, and the binary divisibility distribution.

### Theorem 4.1 — augmentation order equals robust valuation

Let $r=\min_{E\ne0}v_2(E)$, with $v_2(0)=\infty$. The ring $R=\mathbb F_2[H_T]$ is $\mathbb F_2[x_1,\ldots,x_a]/(x_i^2)$, where $x_i=[h_i]-1$. Write $I=(x_1,\ldots,x_a)$. Then

$$r=\max\{j:\overline F_T\in I^j\}.$$

**Proof.** Augmentation order adds at products in disjoint variables. At sums $\bar F=\bar F_X+(1+z)\bar F_Y$: odd–even gives order zero, odd–odd gives order one because of the new variable $z$, even–even gives the minimum of the orders since nonconstant leading terms in disjoint variables cannot cancel. These coincide with robust valuation recursion: even trees admit a zero signing and odd trees admit signings of both +1 and −1, by induction using products and sums. At even–even sums zero one operand; at odd–odd sums attain 2. Products add robust valuations. ∎

The companion paper also identifies $r$ with maximum sign contact and maximum disjoint halving-route packing. Thus four models share the same numerical invariant.

### Theorem 4.2 — Boolean leading digit

Expand in the integral augmentation basis $F=\sum_Sc_S\prod_{i\in S}([h_i]-1)$, with $c_S\in\mathbb Z$. Parametrize characters by $z_i\in\{0,1\}$. Then $E(z)=\sum_Sc_S(-2)^{|S|}\prod_{i\in S}z_i$. Boolean Möbius inversion gives

$$r=\min_S(|S|+v_2(c_S)),\qquad f_T(z)=2^{-r}E(z)\bmod2,$$

and $f_T$ has degree exactly $r$ by Theorem 4.1. Its top homogeneous form is the degree-$r$ initial form of $\bar F$ under the chosen augmentation coordinates. Its Hamming density $p(T)=\Pr(v_2(Y)=r)$ satisfies $p\ge2^{-r}$ by the binary Reed–Muller minimum-distance bound. The following exact recursion also proves this bound directly:

| Operation | $r$ | $p$ |
|---|---|---|
| Product | $r_X+r_Y$ | $p_Xp_Y$ |
| Odd–even sum | 0 | 1 |
| Odd–odd sum | 1 | 1/2 |
| Even–even, $r_X<r_Y$ | $r_X$ | $p_X$ |
| Even–even, $r_X=r_Y$ | $r_X$ | $p_X+p_Y-2p_Xp_Y$ |

For odd–odd sums the independent relative sign yields one valuation-one result out of two. In the last case, independent leading bits XOR. Hence $2^{-r}\le p\le1/2$ for even trees, and $r=1$ implies $p=1/2$.

## 5. Modular rank and homology

Define $q(T)=\operatorname{rank}_{\mathbb F_2}(\bar A_T)/2^a$. Over $\mathbb F_2[H]$, $F^2=\operatorname{aug}(F)1$; odd elements are units and even elements square to zero. For even trees, multiplication by $\bar F$ is a differential with normalized homology dimension $1-2q$.

### Theorem 5.1 — rank recursion

$$q(XY)=q_Xq_Y,$$
$$q(X+Y)=\begin{cases}1&\text{odd sum},\\1/2&\text{odd–odd},\\q_X+q_Y-2q_Xq_Y&\text{even–even}.\end{cases}$$

For odd–odd, reduce the block elimination modulo two; $B^2=C^2=I$, leaving half the rank. For even–even, let $d_X,d_Y$ be the two square-zero multiplication maps. The differential is $d_X+v d_Y$; decompose the first factor into homology blocks and contractible pairs. On contractible pairs the sum remains contractible, and on homology blocks it is $v d_Y$ with unchanged rank since $v$ is invertible. Hence homology dimensions multiply (normalized), giving $1-2q(X+Y)=(1-2q_X)(1-2q_Y)$. This is a Künneth-type identity.

The recursions imply $2^{-r}\le p\le q$. Unequal-valuation even sums discard the higher child from $p$, but $q$ still records both. For canonical displays of $4+8$, $r=2$, $p=1/4$, $q=5/16$; this is not asserted to be an optimal expression of 12.

### Theorem 5.2 — joint rank/valuation inequality

Reduction modulo two cannot increase rational matrix rank; thus $q\le\Pr(Y\ne0)$. The minimum-valuation eigenvalues have square at least $4^r$ and remaining nonzero ones at least $4^{r+1}$. Consequently

$$V\ge4^r(4q-3p)\ge4^r q.$$

Let $\mathcal E=\log(2^rq)\ge0$ (product-additive). Then $\log V\ge r+\mathcal E$. At $V=2^k$ the stronger bound is $k-r\ge\log(2^r(4q-3p))$. More generally, with $p_j=\Pr(v_2(Y)=j)$,

$$V\ge\sum_{j=r}^{J}4^jp_j+4^{J+1}\max\left(q-\sum_{j=r}^{J}p_j,0\right).$$

These bounds use second moments only, and additional moments can also be combined with the same valuation layers.

## 6. The 2-adic Smith problem and logarithmic linearization

Work over $\mathbb Z_2$. Smith factors are understood up to unit multiples, with a zero factor assigned infinite valuation. Odd trees have invertible convolution operators. At an additive root with an odd child, $B$ is invertible; block row and column operations give

$$A_{X+Y}\sim_{\mathbb Z_2} I\oplus(B^2-C^2).$$

Indeed the Schur complement is $B-CB^{-1}C=B^{-1}(B^2-C^2)$, since $B,C$ commute. In a mixed-parity sum the residual is invertible. For two odd children it is divisible by two.

For an odd tree put $D_X=(A_X^2-I)/2$. This is integral, since $\bar F_X^2=1$. Its augmentation is $(V(X)^2-1)/2$, divisible by four, and hence $\bar D_X^2=0$ in characteristic two. Define $q_2(X)=\operatorname{rank}(\bar D_X)/2^{a(X)}$ and $h_O(X)=1-2q_2(X)$.

At odd products,

$$D_{XY}=D_X\otimes I+I\otimes D_Y+2D_X\otimes D_Y,$$

so the mod-two Künneth formula gives $h_O(XY)=h_O(X)h_O(Y)$.

For an odd–odd addition the residual is $2(D_X\otimes I-I\otimes D_Y)$. If $s_0=q_2(X)+q_2(Y)-2q_2(X)q_2(Y)$, exactly half the Smith factors have valuation zero, a proportion $s_0/2$ have valuation one, and a proportion $(1-s_0)/2$ have valuation at least two (including zero factors). In particular the latter proportion is at least one quarter.

### Theorem 6.1 — all-layer operator reduction

For every odd tree define the integral 2-adic logarithm

$$L_X=\tfrac12\log(A_X^2)=D_X-D_X^2+\tfrac43D_X^3-2D_X^4+\cdots.$$

The series converges because the coefficient of $D_X^n$ has valuation $n-1-v_2(n)\to\infty$. Moreover $L_X=D_XU_X$ for a unit $U_X$: the quotient series reduces to $I-\bar D_X$ modulo two, which is invertible since $\bar D_X^2=0$. Thus $D_X$ and $L_X$ have the same integral Smith factors.

Commuting logarithms add (the scalar 2-adic logarithm identity extends to these commuting matrices by its convergent series). Hence

$$L_{XY}=L_X\otimes I+I\otimes L_Y$$

for odd products. Applying the same unit-factor argument to $B^2C^{-2}$, whose half-difference from identity again has even augmentation, yields

$$\boxed{A_{X+Y}\sim_{\mathbb Z_2} I\oplus2(L_X\otimes I-I\otimes L_Y)}$$

for odd–odd sums, at every Smith layer, including zero factors. This is an exact operator-level reduction, **not** a scalar recursion on Smith factor lists: Kronecker differences need more data than the factors of their operands alone.

For the canonical three, $\bar D_3=(1+h_1)(1+h_2)$, so $q_2(3)=1/4$. For $T_p=1+3M_pL_p$, the first-layer rank satisfies

$$1-2q_2(3M_pL_p)=\tfrac12 h_O(M_p)h_O(L_p).$$

Thus Smith valuation zero has proportion $1/2$, valuation one lies between $1/8$ and $1/4$, and valuation at least two between $1/4$ and $3/8$. Later bounds improve these intervals for prime indices.

## 7. Exact mod-eight spectral bias

For odd integers let $\chi_8(y)=(-1)^{(y^2-1)/8}$, the quadratic character of odd residue classes modulo eight. For odd trees define $b(T)=\mathbb E\chi_8(Y_T)$. For even trees define $c(T)=\mathbb E\cos(\pi Y_T/4)=1-p_1-2p_2$, where $p_j=\Pr(v_2(Y)=j)$. On odd trees the cosine expectation is $b/\sqrt2$.

### Theorem 7.1 — dyadic bias rigidity

There exists a nonnegative integer $s(T)$ such that

$$\boxed{\mathbb E\cos(\pi Y_T/4)=2^{-s(T)-\frac12\mathbf1_{V\ \mathrm{odd}}}.}$$

The recursion is exact:

| Operation | $s(T)$ |
|---|---|
| Leaf | 0 |
| Odd + odd | $s_X+s_Y+1$ |
| Other additions | $s_X+s_Y$ |
| Odd × odd | $s_X+s_Y$ |
| Odd × even | $s_{\rm even}$ |
| Even × even, $r_X=r_Y=1$ | 1 |
| Other even × even | 0 |

**Proof.** Symmetry and independence make cosine expectations multiply at sums. The odd quadratic character is multiplicative at odd products; multiplication by an odd integer leaves the cosine class of an even integer unchanged. At even products the cosine is −1 exactly for valuation two and +1 otherwise; this occurs with probability $p_1(X)p_1(Y)$, with each factor either $1/2$ or zero by Theorem 4.2. Therefore the cosine expectation is either $1/2$ or 1. ∎

**Corollary.** For an even tree,

$$p_2(T)=\begin{cases}1/4-2^{-s-1}&r=1,\\1/2-2^{-s-1}&r=2,\\0&r\ge3.\end{cases}$$

The second valuation layer belongs to a discrete family. When $r=1$, $p_1=1/2$; if $r\ge3$ then $s=0$. For odd $T$, $b(T)=2^{-s(T)}>0$. The all-positive evaluation is one of the signings, so $V\equiv\pm3\pmod8$ forces $s\ge1$.

## 8. Coupled modular homology and hidden arithmetic

The mod-eight bias ignores some higher-valuation subtrees. The integral operator yields a second, compatible invariant.

For odd $X$ use $h_O(X)$ as above. For even $Y$, introduce a new independent binary group generator $g$ and let

$$J_Y=\overline{F_Y^2/2}+g\overline F_Y,\qquad h_E(Y)=\frac{\dim H(m_{J_Y})}{2^{a(Y)+1}}.$$

The augmentation of $J_Y$ is zero since $V(Y)$ is even, so its square vanishes. Here $H(d)=\ker d/\operatorname{im}d$ for a square-zero linear map.

### Theorem 8.1 — coupled homology recursion

| Operation | Normalized homology of result |
|---|---|
| Odd × odd | $h_O(X)h_O(Y)$ |
| Odd × even | $h_E(Y)$ |
| Even × even | $1-2q_Xq_Y$ |
| Odd + odd | $h_O(X)h_O(Y)/2$ |
| Odd + even | $h_O(X)h_E(Y)$ |
| Even + even | $h_E(X)h_E(Y)$ |

**Proof.** All following algebra is reduced modulo two after taking the indicated integral half-squares. Write $F_X,F_Y$ for reductions in the cross terms. The odd product follows from Section 6. In a mixed product the odd square reduces to 1 and the odd factor multiplying the even term can be absorbed into the independent group generator $g$; this change is invertible because the odd factor squares to 1. At an even product the half-square vanishes modulo two, leaving $gF_XF_Y$ with normalized rank $q_Xq_Y$.

For an odd–even sum, $(F_T^2-1)/2$ reduces to $D_X+\overline{F_Y^2/2}+vF_XF_Y$. Absorb $F_X$ into the independent variable $v$, then use Künneth. For an odd–odd sum the even differential becomes $D_X+D_Y+1+vF_XF_Y+gF_X+gvF_Y$. The independent involutions $G=gF_X$ and $W=gvF_Y$ turn the last four terms into $(1+G)(1+W)$. Multiplication by this element on a four-dimensional algebra has rank one and normalized homology $1/2$; tensor-product homology gives the formula.

For an even–even sum, set $w=gv$. The differential is

$$\overline{F_X^2/2}+\overline{F_Y^2/2}+gwF_XF_Y+gF_X+wF_Y.$$

Change $g$ to $g'=g(1+wF_Y)$. This is an involutive algebra automorphism fixing the remaining variables because $(1+wF_Y)^2=1$. The differential is now $J_X(g')+J_Y(w)$ on disjoint tensor factors. Künneth gives the remaining formula. ∎

All normalized homology dimensions in this recursion are positive, starting with $h_O(1)=1$ and using $q\le1/2$ for even trees. Define

$$s^*(T)=-\log h_{O/E}(T),\qquad \Omega(T)=s^*(T)-s(T).$$

Comparing Theorem 8.1 and Theorem 7.1 gives $\Omega\ge0$. At sums, and odd products, the excess adds; at odd–even products only the even excess survives. At even–even products it is reset to

$$\Omega(XY)=\begin{cases}0&r_X=r_Y=1,\\-\log(1-2q_Xq_Y)&r_X+r_Y\ge3.\end{cases}$$

This difference is a concrete measurement of hidden arithmetic structure: the modular differential can detect higher-valuation products that are invisible to the ordinary mod-eight bias. The resetting at even products is essential; counting all nested sites would overcount.

## 9. Hidden arithmetic versus the leaf budget

### Lemma 9.1 — robust valuation costs defect

Every displayed tree satisfies $\delta(T)\ge\eta r(T)$.

**Proof.** Products add both quantities. Even–even sums satisfy $AB\ge A+B$ and thus $\delta(A+B)\ge\delta(A)+\delta(B)$, while robust valuation is their minimum. Odd–odd sums have $r=1$. If both values exceed one, $AB/(A+B)\ge3/2$ gives a defect increment at least $\kappa\log(3/2)>\eta$. If one is a unit and the other is at least three, the increment over the other subtree is at least $1-\kappa\log(4/3)>\eta$; the remaining case $1+1$ is equality. Odd endpoints use the growth bound. ∎

### Theorem 9.2 — hidden arithmetic costs defect

$$\boxed{\delta(T)\ge3\eta\Omega(T),\qquad g(T)\le\eta(\log V-3\Omega(T)).}$$

**Proof.** Expand the recursion for $\Omega$: follow both children at sums and odd products, follow the even child at mixed products, and stop at even–even products. The contributing stops $XY$ with $r_X+r_Y\ge3$ are disjoint, and their contributions are $-\log(1-2q_Xq_Y)\le1$. By Lemma 9.1 each has defect at least $3\eta$. Their defects can be summed upward: products add defects, sums of nonunit values have nonnegative defect increment over the sum of child defects, and a unit addition along a branch containing one of the stops cannot decrease that branch's defect because its value is at least eight. Hence $\delta(T)\ge3\eta$ times the number of contributing stops, which is at least $3\eta\Omega(T)$. ∎

At a dyadic endpoint $V=2^k,\ell=2k-e$,

$$\boxed{e+3\eta\Omega(T)\le\eta k.}$$

Substitute $e=\gamma t-R$ for a normalized display. The new bound uses the same leaf budget as prior bounds; combine by maximum lower bound on defect or minimum upper bound on gain, not by adding penalties unless a disjoint-resource argument is supplied.

## 10. Amplified odd-pair consequences and the masking obstruction

For odd primes $p\ge3$, $M_p=2^p-1\equiv7\pmod8$ and $L_p=(2^p+1)/3\equiv3\pmod8$. With $B=3M_pL_p$, the prescribed amplified tree is $T_p=1+B=2^{2p}$. The companion paper establishes that its gain is $2\sigma p+o(p)$ if the conjecture fails, where $\sigma=2-\alpha>0$; its odd factors can be individually optimal, but the complete amplified display need not be exactly optimal.

Since $s(3)=1$ and $s(L_p)\ge1$, $s(B)\ge2$ and $s(T_p)=1+s(B)\ge3$. Therefore

$$\Pr(v_2(Y_{T_p})=1)=1/2,\qquad 3/16\le\Pr(v_2(Y_{T_p})=2)<1/4.$$

The proportion of integral Smith factors of valuation one is $(1-h_O(B))/4$, while the proportion of spectral values of valuation two is $(1-b(B))/4$. Thus their exact difference is

$$\boxed{\frac{b(B)}4(1-2^{-\Omega(B)})\ge0.}$$

In particular the Smith valuation-one proportion is at least $3/16$ and at most $1/4$; the valuation-at-least-two proportion, including zero factors, is between $1/4$ and $5/16$. The upper bound $1/4$ on valuation one is not attained in any finite tree because $h_O(B)>0$. These refine the earlier coarse Smith interval.

### Masking obstruction: fixed precision cannot detect all gain

Consider the displayed family $X_m=1+8\cdot3^m$, using canonical products. Its cost is $7+3m$ and

$$g(X_m)=\gamma m-1+2\log(1+1/(8\cdot3^m))=\gamma m-1+o(1).$$

Yet $s(X_m)=0$ and $\Omega(X_m)=\log(4/3)$: the canonical eight has $q=1/8$ and, viewed as $2\times4$, its even homology is $1-2(1/2)(1/4)=3/4$. Odd multiplication does not change this even invariant, and the outer odd–even sum with a literal unit preserves it. The gain is unbounded but these arithmetic invariants stay bounded. This is a displayed construction, not a statement about optimality or a dyadic counterexample. It rules out any general implication that linear gain forces linear growth of either $s$ or $\Omega$ at this fixed precision.

More generally, a factor $2^j$ makes the even signed evaluations invisible modulo $2^j$ regardless of the odd operand. A higher-precision framework must account for such masked factors rather than only the root distribution. This is a limitation of the approach, not a disproof of the conjecture.

## 12. Unified theorem map and open program

| Object | Information recovered | Structural rule |
|---|---|---|
| Retained tree | $g=\gamma t-R$ | Multiplicative conservation |
| Signed even moments | $g=v_{2m}\Delta_{2m}-S_{2m}$ | Binomial sum / product recursion |
| Affine dimension | $\Delta_\infty=a-\log V$ | Add one at sums |
| Random-walk trace | $J_m=\log\operatorname{Tr}K^{2m}$ | Tensor product; frontier slow modes |
| Augmentation ideal | $r=\omega$ | Initial homogeneous degree |
| Boolean leading digit | $\deg f=r$, density $p$ | XOR recursion |
| Mod-two rank | $q\ge p$, $V\ge4^r(4q-3p)$ | Tensor rank / Künneth |
| Integral odd logarithm | $A_{X+Y}\sim I\oplus2(L_X-L_Y)$ | Kronecker sum/difference |
| Mod-eight bias | $s$, exact $p_2$ | Dyadic scalar recursion |
| Coupled homology | $s^*=s+\Omega$ | Two parity-sensitive recursions |
| Classical defect | $\delta\ge3\eta\Omega$ | Disjoint resource charges |

**Open directions, in dependency order.**

1. Derive sharp finite-order slack constants $c_m$ and their limiting behavior; do not assume the coefficient monotonicity from three established cases.
2. Build higher-precision characters of $(\mathbb Z/2^j\mathbb Z)^\times/\{\pm1\}$ and exact residue-distribution recursions. Retain information at masked multiplication sites, not merely the root residue law.
3. Develop a higher Smith-layer module recursion. The all-layer logarithmic identity is exact, but Smith lists alone are insufficient to compute a Kronecker difference. Identify sufficient filtered-module data and a practical representation.
4. Find joint defect bounds that charge genuinely disjoint resources among robust valuation, higher homology, ternary gain and discarded branches. The fixed-precision masking example is a required stress test.
5. Apply such bounds on the same frontier of both odd operands, taking pointwise minima of independent upper bounds and avoiding double counting.
6. Seek an actual sublinear boundary-gain-minus-correction-cost bound or a legal descent of a least counterexample. These are the remaining proof obligations, not consequences already established here.

**Audit notes.** The finite-order and infinite-order constants were recalculated numerically for this compilation; the proofs above give their exact expressions. The sixth-moment large-$A$ rational bound has been made explicit, the entropy statement uses conditioning (not a monotonicity assumption on binary entropy), and the sharper amplified Smith interval is stated separately from the coarse interval. All symbolic proofs require further independent review, and novelty relative to the existing literature has not been determined. This note supplements rather than replaces the existing proof audit and computational archive.

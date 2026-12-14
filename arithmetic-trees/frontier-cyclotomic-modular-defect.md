# Frontier geometry, cyclotomic rigidity, and modular defect

**Integer Complexity — Research and Algorithms**  
Research continuation, 12 December 2026 · Symbolic derivations and numerical audit

## Abstract and scope

This note consolidates the four research continuations following `02 Papers and LaTeX/powers-of-two.pdf`. It develops a multi-site descent inequality, an exact convex-hull search for a fixed expression tree, arithmetic rigidity of displayed dyadic binomials, and increasingly strong residue-sensitive defect bounds. The minimum-counterexample hypothesis and the asymptotic amplification hypothesis are kept distinct. The powers-of-two conjecture remains open in this analysis; no new exponent certificate is claimed. The existing `03 Powers of two — certificates/pure-rows.csv` reports equality through exponent 134 and bounds through 140; those certificates were not rerun here. Novelty in the literature has not been established.

## 1. Notation and minimum-counterexample setup

Let $C(n)$ be the minimum number of leaves labelled 1 in an expression using only addition and multiplication. Use $C(1)=1$; an omitted multiplicative unit costs zero, denoted $C_\times(1)=0$ and $C_\times(n)=C(n)$ for $n>1$. Write $\ell(T)$ and $V(T)$ for supplied leaf cost and value. All logarithms are base two unless explicitly indicated. Set

$$\kappa=3/\log_2 3,\quad \eta=2-\kappa=0.1072107393\ldots,\quad \gamma=2\log_2 3-3=0.1699250014\ldots.$$

Define $\delta(n)=C(n)-\kappa\log n$ and $g(T)=2\log V(T)-\ell(T)$. In an optimum $g(n)=\eta\log n-\delta(n)$. The classical growth bound is $C(n)\ge\kappa\log n$; an elementary binary construction gives $C(n)\le2\lfloor\log n\rfloor+w_2(n)-1\le3\lfloor\log n\rfloor$ for $n\ge2$, with $w_2$ the popcount. Treat $n=1$ separately or use $C(n)\le1+3\log n$ for all $n\ge1$.

Assume $k$ is the least counterexample and $N=2^k$, $C(N)=2k-e$ with integer $e\ge1$. Every subtree is optimal; a nontrivial product root is impossible by minimality. Flatten the root sum and isolate the unique large product $B>2N/3$, so $N=A+B$. The prior proof audit yields

$$C(A)+\sum_i\delta(F_i)=\eta k-e+\varepsilon_k,\qquad \varepsilon_k=\kappa\log(N/B),$$

where $B=\prod_i F_i$ is the flattened product. In particular, $\log A\le (\eta k-e)/\kappa+O(1)$, with $\eta/\kappa=0.0566416671\ldots$. The retained-tree identity is $g(T)=\gamma t-R$, where $t$ counts retained ternary atoms and $R$ is the sum of the discarded-addition losses. See the prior proof audit, sections 1–4, 6–8 and 10–11, for the sign-contact, packing, entropy, and amplification context.

## 2. General frontier normalization (proved)

A frontier is formed by stopping at arbitrary nodes, splitting both children of a product, and retaining one child at an addition while discarding the other. The larger child need not be retained for the basic inequality. Let the stopped values be $x_1,\ldots,x_m$, $P=\prod_i x_i$, and let $D$ be the total original cost of discarded branches. Set $E=N-P$ and assume $E>0$. Then

$$\sum_i C(x_i)=2k-e-D.$$

Choose integers $0\le j_i\le v_2(x_i)$ with $d=\sum_i j_i$ satisfying $1\le d<k$. Suppose the product of quotients is nonunit. Define

$$r_i(j_i)=2j_i+C_\times(x_i/2^{j_i})-C(x_i),\qquad S=\sum_i[C(x_i)-C_\times(x_i/2^{j_i})].$$

Since $2^d\mid E$, we construct $2^{k-d}=\prod_i(x_i/2^{j_i})+E/2^d$. Minimality gives the **general frontier inequality**

$$\boxed{C(E/2^d)+\sum_i r_i(j_i)\ge D+e.}$$

Equivalently, $C(E/2^d)\ge D+e+S-2d$. Any verified quotient construction of cost $U_i$ can replace the exact quotient complexity in this test, with possibly weaker exclusion. When only explicitly displayed proper dyadic blocks are extracted, their costs are exactly $2d$. If no other units are omitted, $S=2d$ and $\sum_i r_i=0$; omitting additional unit boundary nodes only strengthens the bound. Thus

$$\boxed{C(E/2^d)\ge D+e.}$$

This extends the prior root division and affine one-site context inequalities to simultaneous pruning across the tree. In the explicit case a quotient correction of one immediately contradicts minimality because $D+e\ge2$. The general hidden-division case uses the displayed inequality directly, including for correction one. If the retained quotient product is one, use its actual additive cost of one rather than omitting it; all statements below explicitly require a nonunit quotient product unless stated otherwise.

### 2.1 Imbalance, popcount, and correction budget

At the $q$ pruned additions, write the discarded/retained original child values as $a_i,b_i$. The ratio telescopes exactly:

$$P/N=\prod_{i=1}^{q}(1+a_i/b_i)^{-1},\qquad E/N\le\sum_{i=1}^q a_i/b_i.$$

If every ratio is at most $2^{-h}$, then $E\le q2^{k-h}$. For explicit extraction, the elementary upper bound, treating quotient one separately, gives

$$h+d+(D+e)/3\le k+\log q.$$

The sharper upper bound quoted in the prior audit, $C(n)\le c\log n+K$ with $c=3.237\ln2$, gives the conditional refinement $h+d+(D+e)/c\le k+\log q+K/c$. The absolute constant cannot be dropped in finite tests. The elementary popcount certificate yields

$$2d+D+e\le2\lfloor\log E\rfloor+w_2(E)-1$$

when $E/2^d\ge2$. For the root exterior $A$ plus $q$ internal corrections with ratio at most $2^{-h}$ and internal discarded cost $D_{\rm int}$, one has $E\le A+q2^{k-h}$. Under $q2^{k-h}\le A$, the stronger general upper bound gives

$$D_{\rm int}+cd\le(c-\kappa)\log A-e+O(1)\le0.0199k-1.185e+O(1).$$

Thus internal correction cost and extractable binary mass share the same budget. This also applies to odd-odd roots: pruning an odd summand can expose a dyadic block inside an odd factor. It does not guarantee a productive frontier.

### 2.2 Potential and a local increment

For explicit extraction set $\Phi=D+cd-c\log E$. Every admissible frontier satisfies $\Phi\le K-e$. Pruning one additional stopped sum $a+b$ of boundary multiplicative weight $W$ changes $E$ to $E+Wa$. If the extractable exponent changes by $\Delta d$, the exact potential increment is

$$\Delta\Phi=C(a)+c\Delta d-c\log(1+Wa/E).$$

Positive increments identify productive local pruning choices, not a guaranteed global ascent to contradiction. A sufficient global statement would be the existence of a frontier with $d>0$ and $C(E/2^d)\le D$. This **frontier descent conjecture** is unproved.

## 3. Convex geometry and exact search (proved)

For explicit extraction use the point $(x,w)=(\log P,D+3d)$ and $\Psi=w-3\log(N-2^x)$, defined for $x<\log N$. A certificate with $E/2^d\ge2$ is $\Psi>-e$. Alternatively use the universally valid bound $1+3\log n$, so $\Psi>1-e$ certifies descent even for correction one. For explicit extraction the case correction one can be tested exactly and is independently impossible. The potential is convex, since

$$\partial_x\Psi=3\,2^x/(N-2^x),\qquad \partial_x^2\Psi=3N(\ln2)2^x/(N-2^x)^2>0.$$

For any finite eligible frontier set, its maximum is attained at a vertex of its convex hull: a convex combination cannot exceed the largest vertex value. Ineligible points must be removed *before* the hull is taken; otherwise they can obscure eligible vertices. The universal version is valid on all eligible points, avoiding a discontinuity from excluding correction one.

### 3.1 Recursive polygon algebra

Let $S_v$ be the set of stopping points for node $v$ and $K_v$ the hull of its frontier points. Stopping without extraction gives $(\log V_v,0)$; stopping at a proper dyadic block of value $2^r$ with extraction gives $(r,3r)$. Products and sums obey

$$K_{ab}=\operatorname{conv}(S_v\cup(K_a+K_b)),$$

$$K_{a+b}=\operatorname{conv}(S_v\cup(K_a+(0,C(b)))\cup(K_b+(0,C(a)))).$$

Here $+$ between hulls is Minkowski sum. This follows from additivity of the two coordinates at products and the discarded-cost translation at sums. The same rules work with one retained-child choice if desired. A planar Minkowski sum has at most the sum of the input vertex counts, and taking a convex hull of a union cannot increase that count. Hence with at most two stop points per node, a hull has $O(L)$ vertices for a tree with $L$ leaves.

For explicit full-block extraction, enforce eligibility by fixing an extracted proper dyadic boundary node and a distinct retained nonunit boundary node, and forbidding ancestors from stopping or discarding the forced nodes. There are $O(L^2)$ choices. Every eligible frontier is covered by at least one pair. The root is additive and must be pruned to reach the forced nodes, so $E>0$; the retained nonunit ensures $d<k$. Each forced-pair hull still has $O(L)$ vertices. This establishes a polynomial-size representation and polynomial-time exact search for this *particular certificate on a supplied tree*. It does not solve the search across all possible expression trees.

### 3.2 Exact integer implementation

Store each hull point as $(P,w)$, with integer $P$ rather than its logarithm. The basic logarithmic violation test is $2^{w+e}>E^3$; the universal bound uses $2^{w+e-1}>E^3$. For orientation of three points, compare

$$(P_2/P_1)^{w_3-w_1}\quad\text{and}\quad(P_3/P_1)^{w_2-w_1},$$

clearing denominators and handling negative exponents as rational inverses. This yields exact orientations without floating point. The integer weights and log-values are $O(L)$ for explicit extraction; the relevant powers have polynomial bit length. Keep backpointers to the pruning choices, so a reported vertex is a reconstructible certificate. A full implementation and runtime benchmark are still pending.

### 3.3 Supporting parameter and forced pruning

If $(x_*,w_*)$ globally maximizes $\Psi$ on an eligible set, then it also maximizes the linear functional $w+\lambda_*x$, where $\lambda_*=3P_*/E_*$. Indeed the convex tangent inequality implies any strictly better linear value would strictly improve $\Psi$. The support function $H_v(\lambda)$ obeys

$$H_{ab}=\max(H_{\rm stop},H_a+H_b),\quad H_{a+b}=\max(H_{\rm stop},H_a+C(b),H_b+C(a)).$$

For a fixed $\lambda$ this is a linear number of node evaluations (apart from arithmetic cost), respecting the forced choices. An unforced stopped sum $a+b$ that can legally be pruned at the maximizing frontier with newly exposed exponent $\Delta d$ must satisfy

$$C(a)+3\Delta d\le\lambda_*\log(1+a/b).$$

In particular leaving a canonical $1+2^r$ unpruned requires $E_*/P_*\le3\log(1+2^{-r})/(1+3r)=O(2^{-r}/r)$. The inequality applies only if the proposed pruning remains eligible and preserves forced choices.

### 3.4 Hidden-divisibility geometry

With certified quotient constructions, put $w=D+S+d$. Then $C(E/2^d)\ge D+e+S-2d$ implies $w+e\le3\log E$ for correction at least two (or $w+e\le1+3\log E$ universally). For a stop at value $x$ with quotient upper bound $U_j$, insert $(\log x,C(x)-U_j+j)$ for each $0\le j\le v_2(x)$, using zero cost for an omitted unit. The geometric recurrences still hold. Eligibility can be enforced by fixing an extraction witness and a remaining nonunit quotient witness, potentially the same node for partial extraction. Fixing those stop choices gives a polynomial number of cases; each subtree contributes at most $O(L)$ stop points, so the total vertex bound in this generalized scheme is polynomial (the earlier linear bound is specific to at most two stop points per node). Exact quotient costs are not needed for a sound exclusion; verified upper bounds suffice.

## 4. Localization of the logarithmic certificate

Write $P=2^dR$ with explicit extraction, $m=k-d$ and $Q=2^m-R=E/2^d$. The supplied cost of the nonunit product $R$ is $L_R=2m-e-D$. The logarithmic descent test is $L_R+3\log Q<2m$ for $Q\ge2$. Since $L_R\ge\kappa\log R$, a necessary condition for success is $\kappa\log R+3\log Q<2m$. If $R\le2^{m-1}$, then $Q\ge2^{m-1}$ and $L_R+3\log Q\ge2+3(m-1)\ge2m$ (here $m\ge2$). Thus $R>2^{m-1}$. It follows that

$$\boxed{E/N<2^{\kappa/3}2^{-(1-\eta/3)m}.}$$

The exponent $1-\eta/3=0.9642630869\ldots$. Corrected numerical thresholds:

| $m$ | Maximum relative correction for this test |
|---:|---:|
| 10 | 1.93735e-3 |
| 50 | 4.74595e-15 |
| 100 | 1.45451e-29 |
| 135 | 1.00738e-39 |

This restricts a *sufficient logarithmic test*, not every possible exact complexity descent. The case $Q=1$ is separate and contradicts minimality directly in the explicit case.

## 5. Arithmetic rigidity of displayed dyadic binomials

Assume the odd-odd root branch $N=A+B$, and the flattened large product contains a factor $F=2^r+1$ displayed as a canonical dyadic block plus a unit, so its supplied cost is $2r+1$. The canonical block is proper, so minimality makes that cost exact. Let $B=W(2^r+1)$.

### 5.1 Size and exponent rigidity

If $A\le2^{r-1}$, write $k=qr+s$, $0\le s<r$. The congruence $A\equiv 2^k\equiv(-1)^q2^s\pmod{2^r+1}$ excludes odd $q$ (the positive residue is at least $2^{r-1}+1$). Even $q$ forces $A=2^s$; oddness forces $A=1$, $s=0$. Thus $2r\mid k$. If $k=2r$, then $W=2^r-1$ and $C(W)\ge2r-1$ by minimality at exponent $r$. The original tree costs at least $1+(2r+1)+(2r-1)=4r+1$, a contradiction. Thus

$$\boxed{A\le2^{r-1}\Longrightarrow A=1,\quad 2r\mid k,\quad r\le k/4.}$$

For $A>1$ every such factor has $r<1+\log A\le0.056642k-e/\kappa+O(1)$. For $A=1$ and odd $k$, none can occur. If a factor $2^r+1$ instead has an arbitrary optimal construction and $k=2r$, minimality only forces $C(2^r+1)\le2r-e$; this is not a proof of nonoccurrence.

### 5.2 Repetition and overlap budgets

In the $A=1$ branch, $B=2^k-1$. If $t$ copies of $2^r+1$ occur, lifting the exponent at each odd prime divisor $q$ yields

$$v_q(2^k-1)=v_q(2^r+1)+v_q(k/(2r)),$$

so $(2^r+1)^{t-1}\mid k/(2r)$. In particular a factor greater than $k/(2r)$ cannot repeat.

If $r_1,\ldots,r_t$ have equal binary valuation, put $g=\gcd(r_1,\ldots,r_t)$ and $l=\operatorname{lcm}(r_1,\ldots,r_t)$. Each $r_i/g$ is odd. Every prime $q$ dividing $2^g+1$ satisfies $v_q(2^{r_i}+1)=v_q(2^g+1)+v_q(r_i/g)$. Compare the sum of these valuations with $v_q(2^k-1)=v_q(2^g+1)+v_q(k/(2g))$. Since $\sum_i v_q(r_i/g)\ge v_q(l/g)$, it follows that

$$\boxed{(2^g+1)^{t-1}\mid k/(2l).}$$

In particular for two such factors, $g<\log k$. This is an arithmetic shared budget for distinct multiplicative factors.

## 6. Cyclotomic localization of the complicated part

Still assume $A=1$. Let $H$ be the product of exposed factors *not displayed* as canonical binomials $2^r+1$ (an empty product would be one). For $k>6$, Zsigmondy's theorem gives a prime divisor of $2^k-1$ having order exactly $k$. Every such prime lies in $H$: a displayed binomial would require $k\mid2r$, contrary to $r\le k/4$.

More quantitatively, $2^k-1=\prod_{j\mid k}\Phi_j(2)$. Möbius inversion gives

$$\log\Phi_k(2)=\varphi(k)+\sum_{j\mid k}\mu(k/j)\log(1-2^{-j})>\varphi(k)-2.$$

For the error bound, the sum of absolute logarithms over all $j\ge1$ is less than two (bound the tail by $-\ln(1-x)\le x/(1-x)$, for example after the first four terms). For an odd prime $q$ with order $h=\operatorname{ord}_q(2)$, its cyclotomic divisibility indices are $h$ and $hq^a$ for $a\ge1$, with valuation one at the latter indices, by lifting the exponent and Möbius inversion. A nonprimitive prime in $\Phi_k(2)$ must therefore be the largest prime divisor of $k$, since $h\mid q-1$. Thus

$$\boxed{\log H>\varphi(k)-\log P_{\max}(k)-2.}$$

If $k=2^su$ with $u$ odd and $s\ge1$, every prime divisor of $2^u-1$ has odd order and divides no dyadic binomial. This factor is coprime to the primitive portion of $\Phi_k(2)$. For $u>1$ its logarithm exceeds $u-1$, hence $\log H>u+\varphi(k)-\log P_{\max}(k)-3$. For $u=1$ the same stated bound follows from the original estimate because $\log(2^1-1)=0$.

### 6.1 Gain localization

A displayed canonical binomial has gain $2\log(1+2^{-r})-1$. Only $r=1$ gives positive gain $\gamma$. For $r\ge2$ its gain is at most $2\log(5/4)-1=-0.3561438102\ldots$. Let $t_3$ count displayed ternary factors and $b$ count other canonical binomials. Then $t_3=0$ for odd $k$, and $t_3\le1+v_3(k)$ for even $k$. Since the root is $1+B$, additivity of gain under products yields

$$\boxed{g(H)\ge e+1-\gamma t_3+(1-2\log(5/4))b+2\log(1-2^{-k}).}$$

Here the supplied cost of $H$ is the sum of the retained factor costs; if nonunit it is optimal by regrouping and minimality of the original expression. The complex region must carry both primitive prime order and the residual gain. "Complex" describes the displayed construction, not just its numerical value.

## 7. Modular defect for prime-order factors

Let $p\ge5$ be prime and $F>1$ divide $2^{p^s}-1$. Every prime divisor $q$ of $F$ has $\operatorname{ord}_q(2)=p^j$ with $1\le j\le s$, so $q\equiv1\pmod{2p}$ and $F\equiv1\pmod{2p}$. Thus $F\ge2p+1$. The same residue condition holds for all divisors greater than one of $M_p=2^p-1$ and $L_p=(2^p+1)/3$ for odd primes $p>3$: the orders in the second sequence are $2p$, since $v_3(2^p+1)=1$.

### 7.1 Basic additive toll

At an optimal additive root $F=a+b$, $1\le a\le b$, the defect is

$$\delta(F)=C(a)+\delta(b)+\kappa\log(1-a/F).$$

For $F\ge5$, if $a=1$ this gives $\delta(F)\ge1+\kappa\log(1-1/F)$. If $a\ge2$, then

$$\delta(F)\ge2+\kappa\log(1-2/F).$$

To verify the second inequality, cost two means $a=2$; cost three means $a=3$ and the extra unit of cost exceeds the logarithmic difference for $F\ge6$. Cost at least four yields $4-\kappa>2$. In particular the first lower bound applies to either case. If a prime $p\ge5$ divides $X$, some exposed additive factor $G\ge p$ of an optimal flattened product of $X$ contains it. Therefore $\delta(X)\ge1+\kappa\log(1-1/p)$.

If $F\equiv1\pmod{2p}$ and $F=a+b$ is an optimal additive factor, the unit case has $p\mid b$, and the nonunit case has the preceding two-unit toll. Since $1-2/F\ge(1-1/F)(1-1/p)$, both imply

$$\boxed{\delta(F)\ge2+\kappa\log[(1-1/F)(1-1/p)].}$$

At a unit-summand first failure $k=p^s$, this yields the factor-count restriction

$$m[2+\kappa\log((2p/(2p+1))(1-1/p))]\le\eta k-e-1+\varepsilon_k.$$

### 7.2 A residue-class surcharge

Define $H_p=\langle3\rangle\subseteq\mathbb F_p^\times$ and

$$a_p=\min\{a\ge0:-2^{-a}\in H_p\},\qquad \beta_p=\min\{\delta(5),\eta a_p\},$$

with $a_p=\infty$ if the set is empty. Here $\delta(5)=5-3\log_3 5=0.6050794378\ldots$.

**Modular defect lemma.** If $X\equiv-1\pmod p$, then $\delta(X)\ge\beta_p$. Indeed every integer of defect strictly below $\delta(5)$ has an optimal display made of twos and threes. To see this, flatten products, normalize values up to four, and apply the additive toll to any other exposed factor. At 5 and 7 the exact complexities are 5 and 6; an additive display of 6 is not optimal; at $G\ge8$ the toll $1+\kappa\log(7/8)>\delta(5)$. The remaining case $X=1$ is not congruent to $-1$ for odd $p$. Consequently a low-defect $X$ has the form $2^a3^b$ with supplied defect $\eta a$ and $a\ge a_p$.

For $p\ge11$, a factor $G\ge p$ divisible by $p$ with a unit-root display $1+X$ now pays $1+\beta_p+\kappa\log(1-1/G)$. For a nonunit-root display the bound in 7.1 is at least this much: $1-\delta(5)+\kappa\log((p-2)/(p-1))>0$ at $p\ge11$. Therefore $p\mid Y$ implies $\delta(Y)\ge1+\beta_p+\kappa\log(1-1/p)$.

Apply this to the unit-root case of $F\equiv1\pmod{2p}$. If the small operand is 2 instead, the other operand is $-1\pmod p$ and pays $\beta_p$. If the small operand has cost 3 or 4, its value is at most 3 or 4 respectively, and direct substitution into the additive toll at $F\ge2p+1\ge23$ suffices. If the cost is at least 5, the bound $5-\kappa>3$ suffices. These cases give

$$\boxed{\delta(F)\ge2+\beta_p+L_p(F),\qquad L_p(F)=\kappa\log[(1-1/F)(1-1/p)].}$$

The use of $L_p(F)$ for this logarithmic correction is local to this section; it is not the sequence $L_p=(2^p+1)/3$.

### 7.3 Classification below the next defect threshold and parity

Suppose $F\equiv1\pmod{2p}$, $p\ge11$, and the optimal additive factor satisfies $\delta(F)<2+\delta(5)+L_p(F)$. The preceding cost-3-or-more checks exclude larger small operands. If the small operand is 2, the remaining odd operand has defect below $\delta(5)$, so it is a pure power of 3. If it is 1, flatten the larger operand and find an exposed factor $G$ divisible by $p$. The preceding nonunit-root estimate shows $G$ must have a unit summand; the combined defect of its other operand and all exterior factors must be less than $\delta(5)$. Each of these has a display of binary and ternary atoms, with total binary count at most five since $6\eta>\delta(5)$. Thus the two possible displays are

$$F=2+3^b,\qquad F=1+2^u3^v(1+2^a3^b),\quad u+a\le5,$$

with $2^a3^b\equiv-1\pmod p$ in the second case. These are necessary shapes below the threshold, not assertions that every value of either shape is optimal or meets the residue condition.

In the second shape, oddness of $F$ implies $a>0\Rightarrow u\ge1$. In the first shape the congruence requires $a_p=0$. Thus the extra binary atom in the second shape improves the surcharge to

$$\widehat\beta_p=\begin{cases}0&a_p=0,\\ \min\{\delta(5),(a_p+1)\eta\}&a_p>0.\end{cases}$$

Using the classification below the threshold, and the threshold itself outside that regime, gives

$$\boxed{\delta(F)\ge2+\widehat\beta_p+L_p(F).}$$

### 7.4 Recomputed finite table

The order of 3 and $a_p$ were computed by enumerating the subgroup and testing $0\le a<p-1$. This is an exact finite-field computation. The per-factor charge $b_p$ in the table uses the uniform lower bound $2+\widehat\beta_p+\kappa\log[(2p/(2p+1))(1-1/p)]$. The factor-count cap is the floor of $(\eta p-2+\kappa\log(2^p/(2^p-1)))/b_p$, for a hypothetical unit-summand first failure at $k=p$, $e\ge1$. The numerical floor evaluations are far from integer ambiguity. These are conditional restrictions, not new integer-complexity certificates.

| p | ord_p(3) | a_p | beta_p | beta_hat_p | uniform charge | factor-count cap |
|---:|---:|---:|---:|---:|---:|---:|
|137|136|0|0|0|1.970047|6|
|139|138|0|0|0|1.970478|6|
|149|148|0|0|0|1.972463|7|
|167|83|infinity|0.605079|0.605079|2.580515|6|
|179|89|1|0.107211|0.214421|2.191506|7|
|181|45|2|0.214421|0.321632|2.298971|7|
|191|95|infinity|0.605079|0.605079|2.583606|7|
|227|113|1|0.107211|0.214421|2.196357|10|
|229|57|2|0.214421|0.321632|2.303726|9|
|239|119|infinity|0.605079|0.605079|2.587923|9|

## 8. A defect charge approaching three on selected prime sequences

For a cutoff $L\ge3$, choose primes $p\equiv-1\pmod{8\prod_{3\le q\le L,\ q\text{ prime}}q}$, with $p>L$ and $p\ge11$. Quadratic reciprocity gives $(q/p)=1$ for every prime $q\le L$, including 2, while $(-1/p)=-1$. If $X\equiv-1\pmod p$, it must contain a prime greater than $L$, hence by the additive-factor toll

$$\delta(X)\ge b_L=1+\kappa\log(1-1/L).$$

For a factor $G\ge p$ divisible by $p$, the unit root case therefore gives $\delta(G)\ge1+b_L+\kappa\log(1-1/G)$. The nonunit case gives $\delta(G)\ge2+\kappa\log(1-2/G)\ge1+b_L+\kappa\log(1-2/p)$; the latter weaker bound holds in both cases. Thus $p\mid Y$ implies the same lower bound for $Y$. For $F\equiv1\pmod{2p}$ with optimal additive root, the unit case now has defect at least $2+b_L+\kappa\log[(1-1/F)(1-2/p)]$. The cost-2 case has $b\equiv-1\pmod p$ and pays at least $2+b_L+\kappa\log(1-2/F)$, which is no weaker. For cost 3 use $a=3$ and $1-3/F\ge(1-1/F)(1-2/p)$; for cost 4 use $a\le4$, $F\ge23$, so $4+\kappa\log(1-4/F)>3$; for cost at least 5 use $5-\kappa>3$. Hence

$$\boxed{\delta(F)\ge3+\kappa\log[(1-1/L)(1-1/F)(1-2/p)].}$$

Dirichlet's theorem gives unbounded primes in each such progression. Letting $L$ tend to infinity along a selected increasing prime sequence gives a uniform charge $\delta(F)\ge3-o(1)$ for exposed additive factors of both $M_p$ and $L_p=(2^p+1)/3$. The limiting threshold for positive binary gain is $\log F\ge3/\eta-o(1)$, or about $2^{3/\eta}=265,156,958$. This is not a fixed finite lower bound independent of the error term.

## 9. Integration with the amplification strategy and remaining gap

The prior proof audit uses $\alpha=\lim_n C(2^n)/n=\inf_n C(2^n)/n$. A single counterexample forces $\sigma=2-\alpha>0$. For odd prime $p$, both odd families $M_p=2^p-1$ and $L_p=(2^p+1)/3$ have complexity $\alpha p+o(p)$, and $3L_p-M_p=2$. Thus on optimal flattened factorizations of either family the total gain is $\sigma p+o(p)$. All exposed factors meet the residue condition of section 7, and the selected-prime construction in section 8 works on both families simultaneously.

The arithmetic charge bounds the count and structure of factors, but the number of exposed factors is already $O(p/\log p)$ because each is at least $2p+1$. A bounded defect charge per factor is therefore insufficient by itself to force an additional *linear* defect. The hard case is gain concentrated inside one or a few large additive factors. The next target is a residue-sensitive lower-bound theory propagating through internal additions and products without counting the same leaf cost twice. A finite-state candidate is the function of residue class and value scale recording minimum achievable defect. The congruence constraints on a product are global; a congruence of the product does not force each arbitrary internal factor to inherit it unless the appropriate prime support is known. Any recursion must preserve that distinction.

**Two logically sufficient paths remain:** (i) prove a productive admissible frontier exists in every first-failure tree; (ii) bound the total gain in either amplified odd family by $o(p)$ on an unbounded prime subsequence. Neither path is completed here. The convex geometry is a search tool and necessary condition, not a proof of existence. The modular and cyclotomic results are arithmetic localization theorems, not a new certification of the conjecture.

## 10. Audit, provenance, and next experiments

- The note consolidates the frontier descent, convex support, binomial/cyclotomic, and modular-defect investigations in the current conversation, building on the existing `powers-of-two.pdf`, especially sections 1, 4, 6a, 8a, 10 and 11a–b.
- The reported finite verified range is taken from `pure-rows.csv`, not independently reproduced. The arithmetic table in section 7.4 and the numerical thresholds in section 4 were recomputed in Python. The earlier rough table and stronger generalized hull-size claim have been corrected; correction quotient one is treated explicitly. The general hidden-extraction search has a polynomial vertex bound rather than the two-stop linear bound.
- External mathematical ingredients used by name are the classical growth bound, lifting the exponent, Möbius inversion for cyclotomic polynomials, Zsigmondy's theorem, quadratic reciprocity, Dirichlet's theorem, and Fekete's lemma. The sharper general complexity upper bound is quoted from the preceding proof audit (Konyagin–Oganesyan preprint); no independent literature audit or novelty claim is made in this continuation.
- Suggested computational next step: implement exact hull orientations and reconstructible frontier certificates, test against exhaustive frontier enumeration on small trees, then compare with the existing divisor-DAG and contextual-complexity checks. Separately test modular lower bounds on exact small complexity tables and investigate whether residue-sensitive costs at disjoint nested additive factors can accumulate linearly.

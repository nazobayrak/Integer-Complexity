# Integer complexity of powers of two

What the construction tree forces, and where the proof stops

Write $C(n)$ for the minimum number of ones in a formula for $n$ using only addition and multiplication. Each copy costs separately. The conjecture is $C(2^k)=2k$ for all $k\ge1$. A product of $k$ copies of $1+1$ gives the upper bound. The remaining inequality is open in this analysis.

<div style="background-color: pale">

**Main reduction.** For odd primes $p$, put $M_p=2^p-1$ and $L_p=(2^p+1)/3$. A single failure forces *each* of these odd numbers to have complexity $(2-\varepsilon)p+o(p)$ for the same fixed $\varepsilon>0$. Conversely, a lower bound $2p-o(p)$ for either one on an unbounded subsequence proves the conjecture. The two numbers satisfy $3L_p-M_p=2$.

</div>

**First failure.** Assume $k$ is the least failing exponent. Every optimal tree has an additive root and a unique large product after flattening that root. A cheap division would contradict minimality. Formal extraction, sign contact and disjoint halving routes measure different aspects of the same division problem. Sections 1–4 derive bounds valid on that one tree.

**Amplification.** Start with *any* failure. Subadditivity and exact factorizations produce trees of value $2^{2p}$ and length below $4p$ by a linear amount, with the prescribed shape $$1+3\,M_p L_p.$$ Their two large operands can be chosen independently optimal. Their whole tree need only be asymptotically optimal. Sections 5–8 show why that distinction matters for cuts, entropy, prime support and moments.

The sign contact order is exactly the robust valuation and the number of disjoint halving routes. A recent upper bound for ordinary complexity improves the exposed-factor restriction. The prescribed trees force a balanced plane, yet every affine cut misses every proper power of two greater than one. A separate rigidity theorem rules out extending completely additive local prices to all unit increments.

Sections 8a and 11a give a second exact test. After removing very small relative corrections from either odd operand, compare their discarded cost with the total gain on the boundary pieces whose values are not powers of two. One successful comparison on an unbounded subsequence suffices. All arguments here are symbolic. The literature audit distinguishes prior results and candidate deductions. Priority has not been established.

[1 Accounting](#1-accounting) · [5 Odd operands](#5-odd-operands) · [8a Frontiers](#8a-frontiers) · [11a Equivalence](#11a-equivalence)

## 1 Accounting

Write $V(T)$ for the value and $\ell(T)$ for the leaf count. All unmarked logarithms below are base two. Set $$\kappa=\frac{3}{\log 3},\qquad \eta=2-\kappa,\qquad
 \gamma=2\log 3-3,\qquad g(T)=2\log V(T)-\ell(T).$$ The classical growth bound is $\ell(T)\ge\kappa\log V(T)$ <span style="color: accent"><span class="sans-serif">\[1\]</span></span>. One proof rotates $XY+Z$ to $X(Y+Z)$, weakly increasing value until all products are above all sums. Each resulting block of $m$ ones satisfies $m\le3^{m/3}$. Hence $g(T)\le\eta\log V(T)$. At $2^k$, $g(T)$ is the integer saving $e$.

Remove redundant products by one. Use the canonical optimal formulas at values up to four, writing four as two twos. This normalization is free in an optimum. At a product retain both children. At an addition of value at least five, write $A_i+B_i$ with $A_i\le B_i$, charge the entire cost $\ell_i$ of $A_i$ and retain $B_i$. The stopped factors are twos and threes. Let $u,t$ be their counts, and put $$D=\sum_i\ell_i,\qquad \rho_i=\ell_i-2\log(1+A_i/B_i),\qquad R=\sum_i\rho_i.$$ The retained atoms and discarded trees partition the leaves. Taking logarithms along this same recursion gives $$\ell=2u+3t+D,\qquad
 \log V=u+t\log3+\sum_i\log(1+A_i/B_i),\qquad
 \boxed{g=\gamma t-R.}$$ Each $\rho_i$ is positive. For $\ell_i=1$ use $B_i\ge4$, for $\ell_i=2$ use $A_i\le2$ and $B_i\ge3$, and otherwise use $\log(1+A_i/B_i)\le1$. In particular $\rho_i\ge \ell_i/4$ and $\rho_i\ge 1-2\log(5/4)>2\gamma$. These inequalities follow by raising the rational comparisons to integer powers. Thus $e>0$ requires $t>2q+e/\gamma$, where $q$ counts retained additions. In particular $t$ is linear under a linear saving.

For a completely additive function $f$ with $f(2)=2,\ f(3)=3$, extend $f$ to positive rationals by subtraction. At $V=2^k$ telescoping gives $$e=\sum_i\bigl(f(A_i+B_i)-f(B_i)-\ell_i\bigr).$$ The same calculation with $f=v_2$ gives $k-u$ as the sum of the binary valuation changes, and $f=v_3$ gives $-t$. Every other prime has total change zero. A large carry and a positive price increment can describe the same node. Adding them as independent savings would double count.

Let $N=2^k$ be the least failing power, $C(N)=2k-e$, $e\ge1$. The growth bound gives $k\ge10$. Every subtree of an optimum is optimal. A nontrivial product root would split $N$ into smaller powers of two, with costs adding to $2k$. The root is a sum.

Join two leaves by an edge when they occur together in an expanded monomial. Addition is graph disjoint union and multiplication is graph join. The clique complex therefore follows disjoint union and simplicial join, and its facets are precisely the monomials. Write $d$ for the largest monomial size. For a reduced tree of value greater than one, the complex has an induced sphere retract $S^{d-1}$, so $\ell\ge2d$.

Indeed, if $d=1$ choose two isolated vertices. At a sum with $d>1$ use a largest child’s retract and map the other components to a vertex of it. At a product join the two retracts. The resulting sphere uses $d$ pairs of vertices. In positive degrees Mayer–Vietoris for the disjoint union just gives the direct sum of the component homologies. The top class lives in a component of maximal dimension. A component of maximal *value* is identified separately by cost.

Flatten the root sum. Every partition of its summands into values $X,Y>0$ gives $XY\le 3^{(2k-e)/3}$ by the growth bound on both groups. If every summand were at most $2N/3$, a group in $[N/3,2N/3]$ could be chosen directly or accumulated until it first reached $N/3$. Then $XY\ge2N^2/9>3^{(2k-1)/3}$ for $k\ge10$. Thus there is a unique component $B>2N/3$, necessarily a product. Write $$N=A+B,\qquad B=\prod_i F_i,\qquad
 \delta(X)=C(X)-\kappa\log X,\qquad \epsilon_k=\kappa\log(N/B).$$ The $F_i$ are the maximal factors after flattening products. Regrouping preserves optimality, so $$\boxed{C(A)+\sum_i\delta(F_i)=\eta k-e+\epsilon_k.}                 \tag{1}$$ Using $\epsilon_k\le\kappa\log(3/2)$ and then substituting back gives $$\log A\le(\eta/\kappa)k-e/\kappa+O(1),\qquad
 \epsilon_k=O(2^{-(1-\eta/\kappa)k}).$$ For a single hypothetical witness the exact term in (1) matters.

**Parity.** $h=v_2(A)=v_2(B)$ since $0<A<N$. Odd and even roots correspond to $h=0$ and $h>0$. Both are possible branches at either parity of $k$. For the first witness fix an optimal display with all proper dyadic subtrees in canonical product form, allowed by minimality. Display-dependent invariants below refer to this choice.

The dimension calculation and (1) identify the *same* large component. Here are bounds that avoid classifying exponents individually. For a reduced formula with value $V>1$, leaf count $l$ and largest monomial size $d$, put $$W_1=2^d(3/2)^{l-2d},\qquad W_2=(4/3)^l(81/64)^d.$$ Then $V\le\min(W_1,W_2)$. Products preserve both bounds, since $l,d$ add. At $d=1$, $V=l$ and the two elementary inequalities touch at $l=2,3$ and $l=3,4$, respectively. For larger integer $l$ the exponential bounds grow at least as fast as the linear term.

At a sum with $d\ge2$, choose a child $X$ of maximum monomial size and let the other be $Y$, with $b$ leaves. Then $l_X\ge2d$ and $X\ge2^d$ by the sphere construction, since its facets have maximum size. For $W_1$, if $Y=1$ the ratio is at most $(2/3)(1+2^{-d})$. Otherwise $Y\le3^{b/3}\le(3/2)^b$ gives ratio at most $(2/3)^b+2^{-d}$. For $W_2$ a unit gives ratio at most $(3/4)(1+2^{-d})$. For $b\ge2$ the two contributions sum to at most $(3/4)^b+(3/4)^{2d}$. All four upper bounds are below one.

At $N=2^k$ these imply $$(9/8)^{k-d}\ge(3/2)^e,\qquad
 (9/8)^{2d-k}\ge(4/3)^e .$$ In particular $d>k/2$, whereas (1) gives $C(A)\le\eta k-e+\kappa\log(3/2)<k/2$ for $k\ge10$. Every exterior component has fewer than $d$ leaves. Hence all the top homology comes from $B$.

An additive factor $F\ge5$ satisfies $\delta(F)\ge 1+3\log_3(1-1/F)$. A unit split gives the inequality directly. For a nonunit split $x+y=F$ one has $xy\ge2(F-2)\ge(3/2)(F-1)$, and $3\log_3(3/2)>1$. Summing over the factors in (1) is valid because they are disjoint. Multiple prime divisors hidden in one factor yield just one such charge.

This connects the leaf and sphere bounds with the earlier prime-support tests. For example $\delta(F)<1+3\log_3(4/5)$ forces $F$ to be supported on two and three, since any prime outside that set would lie in a displayed additive factor of value at least five. This argument applies to any optimum after flattening its top product.

Give each original leaf a distinct variable. Let $P_T$ be the resulting multilinear polynomial. Define $$r(T)=\min_{P_T(z)\ne0}v_2(P_T(z)),\qquad
 \mu(T)=\max_z \operatorname{ord}_z P_T,\qquad z\in\{1,-1\}^{\ell(T)}.$$ The order is the first nonzero total degree in $P_T(z+w)$, including degree zero. Define a halving route on an even tree by choosing one even child at a product, following both children at an even–even sum and stopping at an odd–odd sum. A packing may share upper nodes but must have disjoint sets of stopping nodes. Put its maximum size equal to zero at an odd tree.

<div style="background-color: pale">

**Identification.** The robust binary valuation $r$, maximum sign contact $\mu$, and maximum packing size coincide. This identifies the cost-bearing part of the sign geometry without any choice of coordinates on the sign space.

</div>

Every even tree admits a zero signing and every odd tree admits signings of values $1,-1$. Induct using independent assignments at products, opposite ones at an odd–odd sum, and zeros on even inputs at sums. Parity at every signing is fixed. Consequently at an odd–odd sum $r=1$, since $2$ is attainable. At an even–even sum $r$ is the minimum of the child values since either child can be set to zero. Products add valuations.

At any nonzero evaluation some first derivative is nonzero. Mark leaves by following both children at each sum and one at each product. Every monomial meets this cut once, so scaling its variables by a common scalar scales $P_T$ by that scalar. Differentiate at one. Thus cancellation of two nonzero values in disjoint variable sets gives a simple zero. When both vanish the lowest positive-degree parts in disjoint variables cannot cancel, giving the minimum order. Products add orders. Finally, packs combine at products and are paired at even–even sums, giving precisely the same recursion.

In the normalized tree replace the twos by $x$ and threes by $y$. Write $f_2$ for the smallest $x$-degree, leaving other atoms constant. It adds at products and takes the minimum at sums. One has $$f_2(T)\ \le\ r(T)=\mu(T)\ \le\ v_2(V(T)).$$ For the first inequality use the recursion, or observe that every signed value of a two is divisible by two. For the second use the all-positive signing. A formal two permits division saving two leaves when the quotient exceeds one. Induct at products, omitting a unit factor. At sums divide both children, each saving at least one leaf including a unit quotient. Hence an optimum has no common formal two at a sum except $2+2$, normalized away above. In particular $f_2$ now counts exposed twos and $f_2(N)=0$ at a first failure. A valuation created at an odd–odd root can be $k$ while $r=1$.

Let $r_0=r(T)$ for the whole first witness. Complete any one halving route. At its stopping sums of two odd inputs, round one input up and the other down when halving. At an odd sum pass the rounding direction to the odd child and halve the even child. Start a fresh independent pair of rounding choices at every new odd–odd sum. Stop the odd requests at literal ones or odd products. Even requests always use the original route rules.

Each opposite pair ends in two odd terminals $u,v$. Set $C_0(0)=0$, $C_0(n)=C(n)$ for $n>0$, and define $$G(u,v)=C(u)+C(v)-\min_{\varepsilon=\pm1}
 \left(C_0\left(\frac{u+\varepsilon}{2}\right)
       +C_0\left(\frac{v-\varepsilon}{2}\right)\right).$$ Opposite signs are chosen independently for each pair. Keeping the frozen siblings and omitting zero terms constructs half the endpoint. Thus every completed route satisfies $\sum G(u,v)\le2-e$.

Each pair of ones saves one. A route consisting solely of such pairs has at least two pairs, since the root is additive and a lone pair with no further even requests would make the root two. Hence some pair other than $(1,1)$ has $G\le1$. Two odd product terminals cost at least twelve leaves together. A product paired with one either equals nine, which gives $G(9,1)\ge7-C(5)=2$, or has value at least fifteen and costs at least eight leaves. Therefore every route has an obstruction using at least nine leaves.

Choose one such pair on each of the $r_0$ routes packed in Section 3. Their original stopping subtrees are disjoint. Each is an odd–odd sum of value at least sixteen, since it contains both terminal subtrees below the original stop and every intervening operation preserves or increases the relevant sum. In particular $9r_0\le 2k-e$.

If the stopping sum lies on the retained tree of Section 1, its own loss is at least $c_0=1-2\log(16/15)$ at a unit split, or at least one at any other odd split. If it lies in a discarded tree, charge the ancestor that discarded that tree. Disjoint stops inside the same discarded tree need nine leaves each, and the ancestor pays at least a quarter of the discarded cost. A charged ancestor which is itself a selected stop cannot contain another selected stop. Therefore $$\boxed{\quad \gamma t=e+R\ \ge\ e+c_0 r_0,\qquad u+t\le d.\quad}$$ The last inequality follows by selecting the retained monomial. This ties the order of a single sign fiber to the number of ternary blocks and to the dimension of the top sphere. At an odd–odd root $r_0=1$, so this particular charge can remain bounded.

Let $a$ count *all* additions before compression, $j=a-k$, $b=\ell-a$, and $\lambda=\log(4/3)/\log(9/8)$. The affine dimension of the monomial vectors over $\mathbb F_2$ is $a$. At a product the supports form a Cartesian product. At a sum the two supports lie in disjoint coordinate spaces, each in a hyperplane with cut sum one. The affine dimension therefore increases by one beyond the sum of the dimensions. The linear span has dimension $a+1$, also the dimension of the code of sign words on monomials.

Rotate $XY+Z$ to $X(Y+Z)$ until the formula is a product of $b$ sums of sizes $n_i\ge2$. This preserves $a,\ell$ and increases the value weakly. It also increases $r$ weakly. Indeed the valuation recursion is $r(X+Y)=\max(\min(r(X),r(Y)),{\bf1}_{X,Y\ {\rm odd}})$. For $r(X)>0$ the result follows from $r(X)+\min(r(Y),r(Z))\ge\min(r(X)+r(Y),r(Z))$ and $r(X)\ge1$. For $r(X)=0$ the recursion is unchanged. Thus at least $r_0$ block sizes are even.

For $n\ge2$ use the two single-block bounds of Section 2a. The second has a factor $9/8$ of slack at two. If $z$ counts blocks of size two, multiplying these bounds yields $$j\ge\lceil\lambda e\rceil,\qquad z\le 2b-k-\lceil\lambda e\rceil .$$ Every even block other than two adds at least one to the excess over size three. Thus $r_0\le 2z+\ell-3b$, giving $$k-r_0\ge j+2e+2\lceil\lambda e\rceil .$$ At least eleven valuation units must be absent from $r_0$ when $e\ge1$. They need not be created at distinct nodes.

In the original retained tree let $a_i$ count additions in the discarded $A_i$. Then $$j=(2-\log3)t+\sum_i(1+a_i-\log(1+A_i/B_i)).$$ For $A_i>1$, rotation within that tree gives $a_i\ge\ell_i/2$. For a unit $a_i=0$. Hence each summand is at least $(\rho_i+1)/2$. Using $(2-\log3)=\lambda\gamma$ gives $$\boxed{j\ge\lambda e+(\lambda+1/2)R+q/2
           \ \ge\ \lambda e+(\lambda+1/2)c_0 r_0+q/2 .}$$ Here $q$ counts retained additions. This prices the sign dimension using the very same losses that pay for the disjoint routes. Also $d\le b$ by induction, so this lower bound for $j$ restricts the top sphere via $d\le k-e-j$.

Use the split in (1). Write $f=f_2(B)$ and $r=r(B)$. For $1\le j\le h$ define the division discount $$d_B(j)=2j+C(B/2^j)-C(B).$$ The smaller target has complexity $2(k-j)$. Adding the two quotients proves $$C(A/2^j)\ge C(A)+e-d_B(j).                                       \tag{2}$$ In particular $d_B(f)=0$ if $f>0$. If $A=2^h$ and $j<h$, the smaller side saves exactly $2j$ leaves, so $C(B/2^j)\ge C(B)+e$. Reusing the other factors proves the same inequality for *every* exposed factor divisible by $2^j$. The unit quotient at $j=h$ loses one leaf of this saving.

Konyagin and Oganesyan <span style="color: accent"><span class="sans-serif">\[7\]</span></span>, Theorem 1, imply $C(x)\le c\log x+O(1)$ for all $x\ge1$ with $c=3.237\ln2$. Here $\ln$ is natural logarithm. Set $\beta=1-\kappa/c$ and $\theta=\beta\eta/\kappa$. With $d=d_B(j)$, growth at $B/2^j$ gives $C(A)\le\eta(k-j)-e+d+\epsilon_k$. Equation (2) gives $j\le\beta\log A-(e-d)/c+O(1)$. Substituting yields $$\boxed{(1+\theta)j\le\theta k-(e-d_B(j))/\kappa+O(1).}           \tag{3}$$ In particular $f\le\theta k/(1+\theta)+O(1)$ with coefficient below $0.009$. The elementary upper bound $3\log x$ for $x\ge2$ gave about $0.0205$. The additive constant in (3) matters for a single finite witness.

Let $c_* = 1+3\log_3(9/10)>\eta$. For each subtree $T$ of the normalized witness, $$\delta(V(T))\ \ge\ \eta f_2(T)+c_* \bigl(r(T)-f_2(T)\bigr).       \tag{4}$$ Products add all terms. Odd trees have $r=f_2=0$, and two gives equality. At an even–even sum, $f_2=0$, and at least one child has $f_2=0$ and robust valuation at least the parent’s. Defect dominates that child’s defect since both values are at least two. At an odd–odd sum other than two the value $m$ is at least ten. Four and eight were normalized. A sum producing six costs at least six leaves, while $2\cdot3$ costs five. Thus the additive bound in Section 2a gives defect at least $1+3\log_3(1-1/m)\ge c_*$. This proves (4).

Since $r\le h\le\log A$, (1) and (4) give the simultaneous constraint $$(\kappa+c_*)r-(c_*-\eta)f\le\eta k-e+\epsilon_k .$$ Thus the contact directions left over after extraction also use the very budget limiting $A$.

## 5 Odd operands

Let $a_n=C(2^n)$. Subadditivity and Fekete’s lemma give $$\alpha=\lim_{n\to\infty}a_n/n=\inf_{n\ge1}a_n/n,\qquad
 \kappa\le\alpha\le2 .$$ This principle appears for general powers in <span style="color: accent"><span class="sans-serif">\[3\]</span></span>, Proposition 3. In particular a saving $s$ at $k$ gives $2n-a_n\ge s\lfloor n/k\rfloor$ by multiplication and padding. Equality at every exponent is equivalent to $\alpha=2$. Even and odd exponents cannot sustain different rates.

Write $M_n=2^n-1$ and $D_m=(4^m-1)/3$. Both rates follow from the same recursion. $$C(M_n)=\alpha n+o(n),\qquad C(D_m)=2\alpha m+o(m).$$ Indeed for $x=2,4$ put $R_m=(x^m-1)/(x-1)$. Then $R_1=1$, $$R_{2m}=R_m(1+x^m),\quad R_{2m+1}=xR_{2m}+1,\quad
 x^m=(x-1)R_m+1.$$ The last equality gives the lower bound within a constant. The other two give an upper bound $\sum_{j\ge1} C(x^{\lfloor m/2^j\rfloor})+O(\log m)$, omitting zero exponents. The exponents sum to $m-O(\log m)$. For any fixed tolerance use the limiting rate above a fixed exponent and bound the remaining finite tail separately. This proves the claimed limits.

For an odd prime $p>3$ set $D=D_{(p-1)/2}$. The three linked odd values satisfy $$M_p=6D+1,\qquad L_p=(2^p+1)/3=2D+1,\qquad 3L_p-M_p=2 .$$ Thus $C(L_p)\le\alpha p+o(p)$. Conversely $2^{2p}=1+3M_pL_p$ implies $C(L_p)\ge a_{2p}-4-C(M_p)=\alpha p-o(p)$.

<div style="background-color: pale">

**Consequence.** Choose any optimal trees for $M_p,L_p$ and use a literal outer one and a canonical three. The resulting tree has $4+C(M_p)+C(L_p)=2\alpha p+o(p)$ leaves. It differs from the true optimum by $o(p)$ regardless of the truth of the conjecture. If $\alpha<2$, both independently optimal odd sides have positive saving density relative to $2\log$ of their own values.

</div>

Every prime factor of $M_p$ has order $p$ for base two. Those of $L_p$ have order $2p$, since $v_3(2^p+1)=1$ for $p>3$ prime by reduction modulo nine. All are $1\bmod 2p$. The two sides are coprime. This recovers the prime-index restrictions without bounding the number of prime factors or assuming either side prime.

Fix the exact display $T_p=1+3M_pL_p$ of Section 5 with the three kept separate. Each leaf appears as its own variable. A sign space is balanced when the tree evaluates to zero at every nonidentity signing in that space. Equivalently, monomial labels in the dual space occur equally often, by Fourier inversion on the binary cube.

Label leaves in $\mathbb F_2^2$ and add labels in each monomial. For a tree of value $4a+j$, one can give each of the four labels $a$ occurrences, with one extra at any prescribed $j$ labels. All permutations of the four labels are affine. Apply a linear part to all leaves and translate on a cut meeting each monomial once. This lets us reposition the extras.

At a leaf the assertion holds. At addition make the two surplus sets overlap as little as possible. At products the histograms convolve. Uniform parts contribute constants. A singleton translates, a three-element set gives a constant minus a translate, and two sets of size two can be put on lines of different directions, giving uniform convolution. This proves the assertion. At $j=0$ a nonzero character in the parameter plane cannot give the identity signing since its evaluation is zero.

For $T_p$ the rank is *exactly two*. In a three-dimensional space the two sign differences of the exposed three share a nonzero kernel vector. There the three has magnitude three. Both other factors have odd signed values and cannot vanish. The outer unit cannot cancel the product. Also $\mu(T_p)=1$ since the root is odd–odd.

Follow both children at sums and one at products down to leaves. The numerical weight of a selected leaf is the product of frozen siblings. The weights sum to $2^{2p}$. Keeping a subset and pruning zeros is a legal construction whenever the value is positive.

<div style="background-color: pale">

**No exact quotient.** In $T_p$ every such cut misses $2^i$ for every $1\le i<2p$, regardless of the two internal trees.

</div>

Indeed the subset value is $z+Dw$, $z\in\{0,1\}$, with $D$ the product of the two frozen top factors, $w\ge0$ an integer. Here $D$ is odd and $D>2^p$ for each choice, since the smallest pair product is $3L_p=2^p+1$. Thus $z=1$ would be necessary. Then $D$ divides both $2^{2p}-1$ and $2^i-1$, whose gcd is $2^{\gcd(2p,i)}-1\le2^p-1$. This is impossible.

**Even a one-factor repair can be too expensive.** Keep any $D\in\{M_p,L_p\}$ and try $2^{2p-1}=Dw+r$ with $w\ge1$ and $r\ge0$. Then $2r\equiv1\bmod D$, so $r\ge(D+1)/2$. The smaller summand is at least $2^p/6$, and the larger is at least $2^{2p-2}$. Separate construction costs at least $\kappa(3p-2-\log 6)>4p-2$ for large $p$. This excludes that form of repair, even allowing arbitrary regrouping within each summand.

Return to the minimal witness of Section 2. Use a cut as in Section 6, with weights $w_1,\dots,w_n$. Here $n\ge3$ because the cut meets $A$ and must reach at least two leaves in $B>1$. For any subset $I$ of the cut and $1\le j<k$ with $s_I=\sum_{i\in I}w_i\le 2^{k-j}$, deletion followed by addition of the missing value gives $$\boxed{C_0(2^{k-j}-s_I)\ge n-|I|+e-2j.}$$ Indeed deletion costs at most $2k-e-n+|I|$ and the smaller power has cost $2(k-j)$. The empty subset also works with zero construction cost. An exact half would allow taking the smaller of $I$ and its complement, forcing $0\ge\lceil n/2\rceil+e-2>0$.

Call a subtree mixed under a signing if its monomials take both signs. If a signing has no product with two mixed children, its monomial signs can be realized on a single affine cut. At sums combine the two cuts. At products follow the mixed child, or either child if neither is mixed. Multiply all marked signs on that cut by the frozen child’s constant monomial sign. Induction gives the assertion.

Consequently every zero signing at a first failure has a product with two mixed children. Such a signing necessarily exists. Even a whole plane exists by Section 6. The missing operation is to turn these interacting sign changes into a positive construction at the required cost.

Order the weights decreasingly. Let $m$ be the largest prefix length whose sum is less than $N/2$. Since a half is impossible, $m\le\lfloor n/2\rfloor$ and the next weight exceeds the remaining gap $r=N/2-\sum_{i\le m}w_i>0$. The cost inequality forces $$C(r)\ge J=n-m+e-2 .$$ The elementary binary construction gives $C(r)\le3\log r$ for $r\ge2$. If $r=1$ use $J\le1$ and $w_{m+1}\ge2$. Thus $w_{m+1}>2^{J/3}$. With the stronger bound in Section 4 we also have $\log w_{m+1}\ge J/c-O(1)$.

<div style="background-color: pale">

**Link to entropy.** More than half the probability of every cut is on weights above $2^{(\lceil n/2\rceil+e-2)/3}$. Each such weight is the product of the frozen siblings along its path. The next section prices those very siblings, with their actual leaf costs.

</div>

This argument uses minimality at the smaller target. In Section 6 the obstruction to exact deletion was arithmetic and held without that assumption.

Fix a complete affine cut in any tree of value $V$. Its $n$ marked leaves have weights $w_i$ and probabilities $p_i=w_i/V$. For each frozen multiplication sibling $X$ write $P_X$ for the total probability below its multiplication. The marked leaves and frozen siblings partition the original leaves. Averaging $\log w_i$ over the cut gives $$g(T)=2H_2(p)-n+\sum_X(2P_X\log X-\ell_X).                       \tag{5}$$ Here $H_2(p)=-\sum p_i\log p_i$. In particular $2H_2(p)-n\le\gamma$ by maximizing $2\log n-n$ over integers. The sets below the multiplications are nested or disjoint. Positive summands require $P_X>\tau=\kappa/2$, by the growth bound. Thus they form a chain on a *fixed cut*. Different cuts may have different chains.

At a node $v$, let $p_v$ be its value times the product of multiplication siblings above it, divided by $V$. It splits at additions and is copied at multiplications. Follow the unique child still above $\tau$ at additions, and choose either child at products. Stop when no continuation is possible. This route extends to an affine cut, and every positive contribution in (5) is on it. Hence on every route the sum of positive parts is at least $E=g(T)-\gamma$.

Suppose $E>0$, put $l=\ell(T)$, $a=E/(2(l-1))$, $b=E/(2\log l)$ and use the potential $\Phi(s)=as+b\log s$. There is a multiplication $v=XY$ where, in both orders, $$2p_v\log X-\ell_X\ \ge\
       a\ell_X+b\log\frac{\ell_X+\ell_Y}{\ell_Y}.                  \tag{6}$$ Otherwise choose a direction earning strictly less than the potential drop at every visited product. At sums the potential decreases for free. Total credit is then strictly less than $\Phi(l)-\Phi(1)=E$. A route with no products earns zero. This contradicts (5). For the larger operand in leaves the last logarithm is at least one. Since $2p_v\log X-\ell_X\le(\gamma/3)\ell_X$, it uses at least $3E/(2\gamma\log l)$ leaves.

If $\alpha<2$, apply (6) *inside each* of the optimal odd trees in Section 5. Both have $g=(2-\alpha)p+o(p)$ and $\ell=\alpha p+o(p)$. Each therefore has a multiplication whose two operands beat the binary benchmark by a fixed fraction of their own leaf counts, with one using $\Omega(p/\log p)$ leaves. These two witnesses are disjoint. The probabilities in (6) are measured in the respective odd trees. A claim that all useful products in the entire expression lie on one universal path would lose this distinction.

For independent uniform leaf signs write $Y$ for the signed value and $Q=\mathbb E Y^4$. Symmetry and independence give $\mathbb E Y^2=V$ and $$Q(XY)=Q(X)Q(Y),\qquad Q(X+Y)=Q(X)+6XY+Q(Y).$$ With $v=\log(9/8)/\log(9/7)$ and $u_4=2-3v$, define $$\Delta=\log(V^3/Q),\qquad S=\ell-u_4\log V-v\log Q .$$ Here $Q\le V^3$ since $|Y|\le V$. The exact connection with Section 1 is $$\boxed{\gamma t-R=g(T)=v\Delta-S,\qquad S\ge D/3\ge(\log w(V))/3,} \tag{7}$$ where $w(V)$ is the minimum number of positive $2^i3^j$ summands representing $V$.

**Proof of the slack bound.** Products add $S$, and canonical twos and threes have $S=0$. At a retained sum $A+B$ write $x=1+A/B$, $z=1+(6AB+Q(A))/Q(B)$, and $l=\ell(A)$. The increment over $S(B)$ is $l-u_4\log x-v\log z$. The lower bound $Q(B)\ge3B^2-2B$ follows by induction. The function $h(n)=3n^2-2n$ obeys the sum recurrence and $h(a)h(b)-h(ab)=6ab(a-1)(b-1)\ge0$.

Since $1/3<v<1/2$, $u_4\log x+v\log z$ is bounded by the larger of $\log x+\frac13\log z$ and $\frac12\log(xz)$. Using $Q(A)\le A^3$ and the preceding lower bound gives $(x,z)\le(5/4,13/8)$ when $A=1$ and $(x,z)\le(5/3,65/21)$ when $A=2$. Substitution gives at most $2l/3$ in both cases. For $A\ge3$ use $x\le2$ and $z\le(25+3A)/7\le 2^l$ since $A\le2^{l-1}$ and $l\ge3$. Both endpoints are then at most $2l/3$. This proves $S\ge D/3$. Finally $w$ is submultiplicative, and $w(A+B)\le w(B)+A\le2^l w(B)$, proving the rest.

Evertse’s inequality <span style="color: accent"><span class="sans-serif">\[8\]</span></span> implies that a fixed number of signed integers supported on $\{2,3\}$ with no zero subsum have sum of magnitude $\gg_\varepsilon(\max |x_i|)^{1-\varepsilon}$ for any $\varepsilon>0$. Apply it to $2^p$ minus the summands of $M_p$, or to three times the summands of $L_p$ minus $2^p$. Both sums have magnitude one. The first has no zero subsum by positivity and size, and the second by divisibility by three. Thus $w(M_p),w(L_p)\to\infty$.

Both slacks in (7) diverge. A failure would force *both* moment deficits $\Delta$ to be linear. Divergence of $S$ alone gives no linear comparison with $\Delta$.

## 8a Frontiers

Take *any* optimal display of $X=M_p$ or $L_p$. Put $\sigma=2-\alpha$ and $\xi_p=C(X)-\alpha\log X=o(p)$ by Section 5. A frontier stops at some nodes, splits products into both children, and may pass from a retained sum $A+B$ to $B$ only when $\log(B/A)\ge h$. Take $0<h\le p$. Allow stopping at the root. The boundary subtrees $Z$ have product $P$. Let $m$ be the number of pruned sums, $R_H$ their total loss, and $H=\sum_{Z\ {\rm not\ dyadic}}\log V(Z)$.

<div style="background-color: pale">

**Uniform persistence.** On every such frontier, simultaneously, $$H\ge h-O(\log p),\qquad
 \sum_{Z\ {\rm not\ dyadic}}g(Z)\ \ge\ \sigma H+R_H-\xi_p .$$ If the conjecture fails and $h=\theta p$ with fixed $0<\theta\le 1$, these boundary subtrees carry at least $\sigma\theta p-o(p)$ of gain on *each* odd tree. The bound uses no assumption of minimality at smaller powers.

</div>

**Size.** Write $a=1$ for $M_p$ and $a=3$ for $L_p$. Multiplication cancels along the frontier, giving $$X/P=\prod_i(1+A_i/B_i),\qquad 0\le X-P\le Xm2^{-h}.$$ The integer $2^p-aP$ cannot vanish. For $M_p$ use $P<2^p$, and for $L_p$ use divisibility by three. Its magnitude is at most $1+(2^p+1)m2^{-h}$. Since $m=O(p)$, $P<2^p$ and $a$ is odd, $$v_2(P)=v_2(2^p-aP)\le p-h+O(\log p).$$ If $h\ge 2\log p$, then $\log P=\log X-O(p2^{-h})=p-O(1)$, and the logarithmic size of dyadic boundary values is at most $v_2(P)$. Smaller $h$ is covered by the error term.

**Cost.** By the retained-tree identity $\sum_Zg(Z)=g(X)+R_H$. Every dyadic value $2^n$ costs at least $\alpha n$ by the infimum defining $\alpha$. Thus its gain is at most $\sigma n$. Subtract these contributions and use $\log X\ge\log P$ to obtain the second inequality. The only rate error is $\xi_p$, independent of the cut.

**Localization.** For $0<\epsilon<\sigma$, the nondyadic pieces with $g(Z)\ge\epsilon\log V(Z)$ have total logarithmic size at least $$\frac{(\sigma-\epsilon)H+R_H-\xi_p}{\eta-\epsilon}.$$ This follows by bounding all other gains by $\epsilon\log V(Z)$ and the selected gains by $\eta\log V(Z)$. A nondyadic piece may still be a power of three. The next estimate distinguishes that case.

Keep the preceding notation, with $h\ge\theta p$ for fixed $\theta>0$. Fix a finite prime set $\mathcal P$ containing two and three. Let $\chi(n)$ be the log of the part supported on $\mathcal P$, and $r_{\mathcal P}(n)=\log n-\chi(n)$. The same boundary product satisfies $$r_{\mathcal P}(P)\ge h-o(p).$$ Indeed apply Evertse <span style="color: accent"><span class="sans-serif">\[8\]</span></span> to the two integers $2^p,-aP$ with places $\{\infty\}\cup\mathcal P$ and the sum measured at infinity. The product of their absolute values over these places is $2^{r_{\mathcal P}(P)}$. For any fixed $\epsilon>0$ the theorem gives $$2^{r_{\mathcal P}(P)}|2^p-aP|\gg_{\epsilon,\mathcal P}2^{(1-\epsilon)p}.$$ Insert the gap estimate of Section 8a. This is uniform over frontiers. It gives no explicit rate in the $o(p)$.

Let $\mathcal U$ consist of boundary subtrees with some prime divisor outside $\mathcal P$. The other pieces have total log size at most $p-h+o(p)$ and gain at most $\eta$ times that size. Hence $$\boxed{\sum_{Z\in\mathcal U}(v\Delta_Z-S_Z)
       \ \ge\ \sigma p+R_H-\eta(p-h)-o(p).}$$ Whenever $\sigma>0$ and $h/p>1-\sigma/\eta$ by a fixed amount, linear gain and linear fourth-moment deficit must occur on the pieces with primes outside the chosen set. Section 8a applies at every positive fraction of $p$ for the weaker exclusion of dyadic pieces.

There is a separate uniform restriction $\sum_Z S_Z\to\infty$. Otherwise (7) would give a bounded number of smooth terms for $P$. If $aP<2^p$, subtract those terms multiplied by $a$ from $2^p$. There is no zero subsum. For $aP>2^p$ necessarily $a=3$, and no subsum can equal $2^p$ modulo three. Evertse as in Section 8 contradicts the exponential proximity. These arguments use the same frontier but measure different quantities.

For $Y=2^k$ and $m=2^j$, the exact identity $$Y^m=1+(Y-1)\prod_{i<j}(1+Y^{2^i})$$ exhibits $j$ factors with at most two smooth terms each. Substituting a seed of cost $2k-s$ in each copy of $Y$ changes the cost by $(m-1)s$ compared with the canonical seed. The outer factor values and these term counts are unchanged. A test stopping at a smooth value must retain the cost of its construction. Section 8a does so even for dyadic pieces, where zero gain would assume the conjecture.

Section 1 suggested looking for a completely additive price $f$ with $f(2)=2$, $f(3)=3$ and $f(A+B)-f(B)\le C(A)$ at every retained addition. The following deduction from a recent preprint rules out even the unit part of that strategy.

<div style="background-color: pale">

**No bounded unit charge.** If $f:\mathbb N\to\mathbb R$ is completely additive and $f(n+1)-f(n)$ is eventually bounded above, then $f(n)=c\log n$ for some $c$. Hence a price with the two prescribed values has arbitrarily large upward jumps.

</div>

**Proof.** Put $F(n)=2^{f(n)}$. If the jumps are at most $H$, choose $\omega>\max(1,2^H)$. Only finitely many $n$ can satisfy $F(n)>\omega\max(F(n-1),F(n+1))$. Theorem 1.8 of Mangerel <span style="color: accent"><span class="sans-serif">\[9\]</span></span> then implies that after dividing $F$ by a real power of $n$, at most one prime has unbounded absolute logarithm on its powers. Complete multiplicativity gives $$f(n)=c\log n+d\,v_q(n)$$ for at most one exceptional prime $q$. If $d>0$, approach $q^j$ from the left. If $d<0$, leave $q^j$ to the right. Both give unbounded upward jumps. Thus $d=0$, proving the assertion. The two prices would require both $c=2$ and $c\log3=3$, impossible.

**Why enlarging finite price tables must eventually stop.** Suppose for every cutoff one could choose prices satisfying the two normalizations and all $+1$ inequalities from $n=4$ up to that cutoff. For each fixed prime $q$ the price $f(q)$ is bounded above by summing increments from $4$ and bounded below by summing up to the next power of two. These bounds hold once the cutoff is large enough. A diagonal convergent subsequence on the primes would satisfy every inequality, contradicting the theorem.

Suppose a scalar function $P$ has bounded upward unit jumps, $P(2^k)=2k+o(k)$, $P(3^k)\le3k+o(k)$, and $|P(xy)-P(x)-P(y)|\le H$ uniformly. Then $\bar P(x)=\lim_m P(x^m)/m$ exists by applying subadditivity to $P(x^m)+H$ and using the linear lower bound from the opposite inequality. Iteration gives $|\bar P-P|\le H$. Taking powers in the product inequality shows that $\bar P$ is completely additive. It retains bounded upward jumps, $\bar P(2)=2$ and $\bar P(3)\le3$, another contradiction.

This obstruction concerns scalar functions with the stated hypotheses. A proof may use unbounded product discounts, restrictions on which adjacent values occur together, or information about how factors are grouped. In particular the obstruction says nothing against the conjectured value of $C(2^k)$.

Record a finite list of additions $V_i=A_i+B_i\ge5$, $1\le A_i\le B_i$, with actual formulas of cost $l_i$ for the smaller sides. Allow repetitions. The following condition characterizes whether these data can occur together as the retained additions of a construction with a power-of-two value, with canonical stopped factors.

Assign each output $V_i$ either to one parent $j$ or to the final product. For each parent require $$B_j=2^{u_j}3^{t_j}\prod_{i\ \mathrm{assigned\ to}\ j}V_i,
                   \qquad u_j,t_j\ge0.$$ Every output assigned to the final product must be dyadic. Extra terminal twos may be included there. Each output is used whole and exactly once.

Necessity follows by flattening the multiplications between consecutive retained additions. For sufficiency, child outputs are strictly smaller than their parents since $V_i\le B_j<V_j$. Build in order of increasing value using the prescribed smaller sides, twos and threes. The resulting forest, multiplied at the top, is the required tree. Empty products of factors are omitted. Each $B_j\ge3$ has a genuine construction.

Put $U=\sum u_j$, $T=\sum t_j$, and let $2^k$ be the product of the final outputs before any extra twos. Cancellation gives $$\prod_i\frac{V_i}{B_i}=\frac{2^{k-U}}{3^T},
 \qquad e=2(k-U)-3T-\sum_i l_i.$$ This is a necessary and sufficient test for a positive saving in that data set. A first failure can be chosen with a single final output, and all proper dyadic subtrees can be normalized away.

The rigidity theorem forces a finite infeasible system of unit-price inequalities. By the finite Farkas lemma <span style="color: accent"><span class="sans-serif">\[10\]</span></span>, eliminating the free primes from that system gives nonnegative rational multiplicities, then integers after scaling, for which $$\prod_i\frac{n_i+1}{n_i}=2^h3^b,\qquad 2h+3b>\#\{i\},
                      \quad n_i\ge4 .$$ Indeed the multiplier vector cancels every prime column other than two and three and makes the sum of right sides negative after substituting their prices. Since $2\log(1+1/n_i)<1$, the strict inequality requires $b<0$, hence $h>0$. The arithmetic relaxation therefore admits a positive saving *on paper*. Realizing it would also require the parent assignment above. A prime-by-prime flow can split a composite child between unrelated parents, a move unavailable in a read-once tree. This explains why the original conservation law needs a structural constraint.

Compress occurrences of two and three and use two copies of two at four. Count *all* remaining additions by $q_{\rm all}$, including those inside discarded branches. Expand into $m\le 2^{q_{\rm all}}$ positive smooth terms $u_i$, with repeats. This bound follows from the sum and product recursions. The incidence vectors recording the atoms selected by a term have affine dimension at most $q_{\rm all}$ over $\mathbb Q$, by the same Cartesian product and union proof as in Section 3b. In particular the column span including the constant column has dimension at most $q_{\rm all}+1$.

For $l=2,3$ the vector $(v_l(u_i/N))_i$ lies in that span. Its integral points form a lattice of rank at most $q_{\rm all}+1$. Thus for a fixed pattern the normalized tuples lie in a multiplicative group of rank at most $2(q_{\rm all}+1)$. This recovers the low-rank observation from the chats.

Suppose $N=\sum u_i$ has prime support in $\{2,3\}$. Divide through by $D_0=\gcd_i u_i$ to get terms $x_i$ of gcd one and sum $Y=N/D_0$. Apply Evertse <span style="color: accent"><span class="sans-serif">\[8\]</span></span> at places $\{\infty,2,3\}$, measuring the sum at *both finite places*. Every term has product of absolute values one. The maximum absolute value at each finite place is one by primitivity. Thus for fixed $m$, $$Y^{-1}=|Y|_2|Y|_3\gg_m(\max_i x_i)^{-1/2}\ge Y^{-1/2}.$$ Consequently $Y$ is bounded for bounded $q_{\rm all}$. At the first pure failure $D_0=1$ by formal extraction. This bound gives no uniform exclusion when the number of additions grows.

For prime $l$, a selection keeps both children at products and one at sums. At a sum $v$ let $c_l(v)=v_l(A+B)-\min(v_l(A),v_l(B))$. If $a_l(J)$ counts selected $l$-atoms, induction gives $$v_l(D_0)=\min_J a_l(J),\qquad
 v_l(N)=\min_J\left(a_l(J)+\sum_{v\ {\rm visited\ sum}}c_l(v)\right).$$ The recursion for the second minimum adds the carry after taking the cheaper child. For $l=2$ replacing $c_2$ by the indicator of an odd–odd sum gives exactly $r_0$ by Section 3b. Thus on every minimizing selection for this last rule, the excess carry is at least $k-r_0$ at a pure endpoint. This is the precise sense in which the geometric bound charges *every* cheapest selection. An affine deletion cut chooses the opposite branches and answers a different question.

For $X=M_p$ or $L_p$, flatten the top product of any optimum into factors $F$ opening by addition, allowing the single factor $X$. All have $F\equiv1\bmod 2p$, so there are at most $\log X/\log(2p+1)=o(p)$ factors. Define $$G(F)=\gamma t_F-R_F=v\Delta_F-S_F .$$ The counts and slacks are taken on the *same* displayed factors. Equation (7) and additivity at products give an exact limit, independent of the choice of optimum, $$\lim_{\substack{p\to\infty\\p\ {\rm prime}}}
       \frac{1}{p}\sum_{F\ {\rm in}\ X}G(F)=2-\alpha .$$ Thus a sublinear upper bound on the *signed* sum for either sequence on any unbounded subsequence is necessary and sufficient for the full conjecture. This equivalence names the gap. It supplies no independent estimate of the sum.

For fixed $\epsilon>0$ take the factors with $G(F)\ge\epsilon\log F$ and write $W_\epsilon$ for their total logarithmic size. Since $G(F)\le\eta\log F$, $$2\log X-C(X)\le\epsilon\log X+(\eta-\epsilon)W_\epsilon .$$ If $\Delta_0=2-\alpha>0$, both odd families must satisfy, for $0<\epsilon<\Delta_0$, $$W_\epsilon\ge
   \left(\frac{\Delta_0-\epsilon}{\eta-\epsilon}-o(1)\right)p .$$ The same conclusion applies to any optimum. Each factor counted here has $t_F\ge\epsilon\log F/\gamma$. Its own smaller summand $x$ obeys $\log x\le(\eta-\epsilon)\log F/\kappa+1$ by applying growth to the larger summand. Thus a positive fraction of the total logarithmic size must lie in *odd, arithmetically restricted, highly unbalanced additive factors*. They could consist of one large factor.

<div style="background-color: pale">

**A sufficient bridge.** For one of the two sequences, show that for every fixed $0<\epsilon<\eta$ there exist arbitrarily large prime indices with an optimal factorization satisfying $W_\epsilon=o(p)$ along those indices. This would force $\Delta_0=0$. This unsigned condition is stronger than the signed criterion.

</div>

The first-failure descent provides a separate way to finish. It needs one legal construction of $2^{k-j}$ costing less than $2(k-j)$ from that witness. Section 6 explains why one cannot transfer such a descent to every amplified display. The signed criterion isolates a logically sufficient and necessary statement. Its difficulty is still unknown.

## 11a Equivalence

To state the test without an unknown constant, fix any $0<\theta<1$, for example $1/2$. On either odd family use the frontier rule of Section 8a with $h=\theta p$. One may even impose a definite rule, such as splitting every product and following every eligible sum until reaching an ineligible sum or a terminal atom. For a frontier $\mathcal F$ write $D_{\mathcal F}$ for the total leaf cost of the smaller sides discarded *above* it. Costs inside the boundary pieces are separate.

<div style="background-color: pale">

**Equivalence.** The full conjecture holds if and only if, along some unbounded sequence of odd prime indices, there are optimal displays of either odd family and admissible frontiers satisfying $$\sum_{\substack{Z\in\mathcal F\\ V(Z)\ {\rm not\ a\ power\ of\ two}}}
      \left(v\Delta_Z-S_Z\right)
       \ \le\ D_{\mathcal F}+o(p).$$ The summand can equally be written $\gamma t_Z-R_Z$. If the conjecture holds, equality up to $o(p)$ holds for both families, on every such frontier.

</div>

**Proof.** The difference $D_{\mathcal F}-R_H=2\log(X/P)$ is $O(p2^{-\theta p})$ by summing the pruned log ratios. If there is one failure, Section 8a bounds the left side minus $D_{\mathcal F}$ below by $\sigma\theta p-o(p)$, where $\sigma>0$. Conversely, under the conjecture every dyadic boundary subtree has gain zero by optimality. Thus the left side is precisely $g(X)+R_H$. Section 5 gives $g(X)=o(p)$. Both implications are uniform in the frontier.

The inequality is a comparison between two charges on disjoint sets of leaves. It permits a linear contribution on the left if the small corrections have already cost enough. Merely proving divergence of a moment deficit, a smooth-term count, or an arithmetic rank does not compare those charges.

There is a useful upper bound for the correction cost itself. If $P<X$, multiply the boundary pieces and add $X-P$. Optimality gives $$D_{\mathcal F}\le C(X-P)\le c(p-h)+O(\log p)$$ by Sections 4 and 8a. If $P=X$, no sums were pruned. In particular when $h=p-o(p)$, the total correction cost is $o(p)$ and the entire signed sum outside any fixed prime set is $\sigma p+o(p)$. For this last assertion use Section 8b and bound the absolute gain on the remaining, smooth pieces by $O(1)$ times their total log size using optimality and the binary construction. Terminal units can be omitted, since a retained sum has larger child at least three.

Each summand equals $2\log V(Z)-C(V(Z))$. A proof of the comparison needs information beyond the bookkeeping identities.

For each nondyadic boundary subtree $Z$ let $x=V(Z)$, $a_Z$ be its monomial affine dimension, $d_Z$ its maximum monomial size, and $B_4(Z)$ the number of four-element sets of distinct monomials whose vectors sum to zero over $\mathbb F_2$. Then $$Q(Z)=3x^2-2x+24B_4(Z).$$ Indeed the sign average of a product of four monomials is one precisely when each leaf occurs an even number of times. Equal pairs give $x+6\binom{x}{2}$ ordered quadruples. Four distinct terms contribute $24$ per set. No other multiplicity pattern works.

The following upper bound for the gain can be formed without using $C(x)$ or $\ell(Z)$ in its definition. Put $$\begin{aligned}
 U(Z)=\min\bigg\{&\eta\log x,\quad 2\log x-a_Z-d_Z,\\
 &v\log\!\frac{x^3}{3x^2-2x+24B_4(Z)}-\tfrac13\log w(x),\\
 &\gamma\,t_Z-\bigl(1-2\log(5/4)\bigr)q_Z\bigg\}.
\end{aligned}$$ Here $q_Z$ counts the retained sums inside $Z$. Each entry separately bounds $g(Z)$ from above, by growth, $a_Z+d_Z\le\ell(Z)$, the slack bound (7), and the loss per sum. One may strengthen the third entry by replacing $w$ with the explicit term count obtained by stopping at every smooth value and otherwise adding or multiplying child counts. That count is at most the value and its logarithm is at most $D$ by the proof of (7).

<div style="background-color: pale">

**A sufficient inequality with no boundary complexities.** On one family of frontiers as in Section 11a it suffices to prove $$\sum_{Z\ {\rm not\ dyadic}}U(Z)
          \le\kappa\sum_{i\ {\rm pruned}}\log A_i+o(p).$$ The right side is at most $D_{\mathcal F}+o(p)$. A unit correction can be charged one instead of zero. The minimum on the left allows a different bound to be sharp on each piece.

</div>

This last comparison is a proposed sufficient condition. There is no proof here that it holds. Its failure would leave the exact test intact. A linear saving would force a linear violation of it at every admissible frontier. This is where the fourth moment, topology, and arithmetic can be tested against the same correction costs without summing overlapping lower bounds.

**Scope.** This synthesis uses the consolidated chat transcript, its research guide, the follow-up pastes and the notes on retained trees, affine cuts, signed moments, disjoint routes, prime supports and amplification. It omits enumeration of small exponents and the separate mixed-power search. The statements about two large odd operands, affine cuts, sign contact and price rigidity are proved above. The historical derivations and the literature have different roles.

**Established results.** The defect framework, stabilization by threes, the power-rate limit, the lower bound and the restricted-prime inequality have precedents below. The reported $a\le42$ in the pastes is contained in Altman’s published $a\le48$ result for all $b$ <span style="color: accent"><span class="sans-serif">\[4\]</span></span>. A later unrefereed report gives $a\le52$ <span style="color: accent"><span class="sans-serif">\[11\]</span></span>. He reports the pure range through 126 in Appendix A.1 <span style="color: accent"><span class="sans-serif">\[6\]</span></span>. None of those computations is used in the symbolic argument.

**Potential contributions.** I found no matching statement for the simultaneous odd-pair display with the all-cuts exclusion, the contact/packing identification applied to leaf costs, or the obstruction to local prices via <span style="color: accent"><span class="sans-serif">\[9\]</span></span>. These and the frontier test are candidate deductions. The search covered arXiv, OpenAlex, Crossref and Zenodo using integer complexity, stability, powers, ternary digits and rigidity of additive functions. It cannot certify priority.

<span style="color: accent"><span class="sans-serif">\[1\]</span></span> R. K. Guy, [*Unsolved Problems in Number Theory*](https://doi.org/10.1007/978-0-387-26677-0), 3rd ed., F26. Classical context. The growth bound is also proved in Section 1.

<span style="color: accent"><span class="sans-serif">\[2\]</span></span> H. Altman and J. Zelinsky, [*Numbers with Integer Complexity Close to the Lower Bound*](https://arxiv.org/abs/1207.4841), Integers 12 (2012), Theorems 1.5–1.7. Defect, stability and mixed powers.

<span style="color: accent"><span class="sans-serif">\[3\]</span></span> J. Čerņenoks et al., [*Integer Complexity: Experimental and Analytical Results II*](https://arxiv.org/abs/1409.0446), Proposition 3. The limit of complexity along powers.

<span style="color: accent"><span class="sans-serif">\[4\]</span></span> H. Altman, [*Integer Complexity: Algorithms and Computational Results*](https://arxiv.org/abs/1606.03635v2), Integers 18 (2018), A45. Theorems 1.5–1.6 and Lemma 6.1 in arXiv v2.

<span style="color: accent"><span class="sans-serif">\[5\]</span></span> H. Altman, [*Integer Complexity: Representing Numbers of Bounded Defect*](https://arxiv.org/abs/1603.06122), Theorem 4.9. H. Altman and J. Arias de Reyna, [*Integer Complexity: Stability and Self-Similarity*](https://arxiv.org/abs/2111.00671), Theorem 1.18. Low-defect covers and degree-one stability.

<span style="color: accent"><span class="sans-serif">\[6\]</span></span> Q. He, [*Improved Algorithms for Integer Complexity*](https://arxiv.org/abs/2308.10301v2), SOSA 2024. See the arXiv appendix.

<span style="color: accent"><span class="sans-serif">\[7\]</span></span> S. Konyagin and K. Oganesyan, [*Upper and lower estimates for integer complexity*](https://arxiv.org/abs/2603.20876v2), 2026 preprint, Theorem 1. Theorem 2 concerns almost all integers and cannot be specialized directly to powers.

<span style="color: accent"><span class="sans-serif">\[8\]</span></span> J.-H. Evertse, *On sums of $S$-units and linear recurrences*, Compositio Math. 53 (1984), Theorem 2, as stated in C. Fuchs and S. Heintze, [*On the growth of multi-recurrences*](https://arxiv.org/abs/2202.03298), Theorem 5. Use $\mathbb Q$, places $\{\infty,2,3\}$ and the real place for the sum.

<span style="color: accent"><span class="sans-serif">\[9\]</span></span> A. P. Mangerel, [*On Sárközy’s Local Extrema Conjectures*](https://arxiv.org/abs/2610.08424v2), October 2026 preprint, Theorem 1.8. The price obstruction relies on that theorem.

<span style="color: accent"><span class="sans-serif">\[10\]</span></span> A. Schrijver, *Theory of Linear and Integer Programming*, Wiley, 1986, chapter 7. Farkas’ lemma for rational linear inequalities.

<span style="color: accent"><span class="sans-serif">\[11\]</span></span> T. Correia, [*Integer complexity of $2^a3^b$ through $a=52$*](https://doi.org/10.5281/zenodo.24842952), Zenodo, 4 December 2026. Author-reported computer verification, cited for context.

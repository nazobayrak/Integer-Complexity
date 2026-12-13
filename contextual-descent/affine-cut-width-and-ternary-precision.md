# Integer complexity: affine cut width, structural rigidity, and ternary precision

**Research continuation — 12 December 2026**  
**Status:** working mathematical note; symbolic arguments and reproducible small modular checks, not a peer-reviewed proof of either general conjecture.

## 0. Scope and conventions

This consolidates the theory developed in the present conversation following `Integer-complexity-research-dump.txt` (12 December 2026), especially its Sections 01–04, 06–07, 12, 21, 25–27 and 46. It retains the main developments, proof sketches, corrected quantifiers, numerical examples and remaining research targets. It is an addition to the earlier research record, not a replacement for it. The computational certificates in that record were not replayed here. The recorded frontier is equality for pure exponents through 134 and mixed binary exponents through 77 with unrestricted ternary exponent.

Let $C(n)$ be the minimum number of ones in a positive read-once formula with operations $+$ and $\times$. Write $V(E)$ for the value, $L(E)$ for the displayed leaf count, and $C_0(0)=0$, $C_0(n)=C(n)$ otherwise. Different occurrences of the same expression are paid for separately. All logarithms are base two unless explicitly denoted $\ln$ or $\log_3$. Define

$$\kappa=3/\log 3,\qquad \eta=2-\kappa,\qquad \gamma=2\log 3-3.$$

Numerically $\eta\approx0.1072107393$, $\gamma\approx0.1699250014$, and $\Lambda=2\log 3/\gamma\approx18.6548475771$. Growth gives $L\ge\kappa\log V$. Defect is $\delta(E)=L(E)-\kappa\log V(E)$, and binary gain is $g(E)=2\log V(E)-L(E)$. For $N=2^a3^b>1$, saving $e=2a+3b-L(E)$ implies $g(E)=e+\gamma b$. Neither $C(2^k)=2k$ nor $C(2^a3^b)=2a+3b$ in general has been established. References to least counterexamples below specify whether leastness is unrestricted or within a width class.

### Main results at a glance

- Directional moment estimates for arbitrary displayed smooth formulas fail even with macroscopic ternary resources; this obstruction is already implicit in dump Section 04. A positive-saving-only estimate remains open.
- Quadratic character selection gives an additive-factor defect penalty near 3 on a prime subsequence, with further unbounded penalties for width-five constructions.
- Binary-core stability gives a puncturing onto a first-order Reed–Muller code and a quantitative exceptional kernel; affine cuts turn certain discrepancies into actual positive division formulas.
- All smooth formulas of affine cut width at most four obey the canonical cost. A least width-five failure must have a unit root. Many width-five exponent families are excluded.
- Values at every fixed cut width have subexponential counting growth in binary height. For almost all prime indices, bounded-width divisors of the prime-index odd families are very large.
- A width-six odd–odd split forces substantial hidden ternary expenditure, an exponentially large 3-adic locking modulus, and logarithmically many distinct small corrections at each fixed endpoint. The mixed case imposes a narrow slope constraint on $b/a$.
- Width-three modular divisibility admits an exact price; shifted dyadic factors have a discrete logarithm isometry in the 3-adic metric.

## 1. Directional transport: limits of a universal estimate

The proposed bound in the earlier record is $M_W(E)\le c w R+o(K^2)$, where $K=\log N$, $w=(T-b)\log 3$, $T$ is the retained number of threes, and $R$ is the total loss from pruned corrections. Normalize small blocks to twos and threes, retain both children at products and the larger child at sums above four. The exact ledger is $R=\gamma(T-b)-e$. The directional size-frontier cost sums $[T_Z\log3-\chi(Z)]_+$ over the boundary, with endpoint allowance $b\log3$ subtracted as appropriate, where $\chi(Z)=v_2(Z)+v_3(Z)\log3$. Its integral in height is $M_W$.

For any fixed $k\ge4$, use the nine-leaf seed $16=1+3(4+1)$ padded by $k-4$ twos, yielding $X=2^k$ with $2k+1$ leaves and one retained three. For $m=2^j$, display

$$X^m=1+(X-1)\prod_{i=0}^{j-1}(1+X^{2^i}).$$

Use separate copies of the seed, and any fixed formula for $X-1$. Then $K=km$, $T=m+O_k(1)$, $w=m\log3+O_k(1)$ and $R=(1+\gamma)m+O_k(\log m)$. For $i\ge1$, the factors $1+X^{2^i}$ are coprime to 6. Their retained threes count $2^i$ each. The completed factors' combined smooth mass is bounded (or $O(\log K)$ by LTE in general), so the frontier cost persists. The crude half-height integration gives $M_W\ge Kw/2-O_k(K)$; the stronger argument already in dump Section 04 gives $M_W\ge(2/3)Kw-O_E(K\log K)$. Indeed sum the contributions $2^i(K-\log(1+X^{2^i}))$ and use the geometric sums of $2^i$ and $4^i$.

Thus $\liminf M_W/(wR)\ge k/[2(1+\gamma)]$, which is unbounded as the fixed seed exponent $k$ varies. The error $o(K^2)$ cannot save a universal estimate on all these families. This is not a positive-saving witness; it does not refute the restriction to saving expressions. The earlier argument already recognized a padding obstruction; this is a recovery of that result, not a priority claim. A successful transport bound must account for efficiency and cannot charge merely persistent resource circulation. Optimized imbalance frontiers must also respect cancellation of signed deficits across factors (dump Section 25).

## 2. Prime-index odd families and defect

The earlier reduction uses $\alpha=\lim C(2^k)/k=\inf C(2^k)/k$. For odd primes $p>3$, set $M_p=2^p-1$ and $L_p=(2^p+1)/3$. Both have complexity $\alpha p+o(p)$, by the repunit construction and the identity $2^{2p}=1+3M_pL_p$. Hence a lower bound $2p-o(p)$ for either along an unbounded prime subsequence would prove the pure conjecture. All prime factors of $M_p$ have order $p$ for base 2; all prime factors of $L_p$ have order $2p$, since $v_3(2^p+1)=1$. Every divisor $F>1$ of either is odd and $F\equiv1\pmod{2p}$.

**Proposition 2.1 (quadratic-residue defect screen).** For each $\varepsilon>0$ there are infinitely many primes $p$ such that every nontrivial divisor $F$ of either family with an optimal additive-root formula has $\delta(F)\ge3-\varepsilon$.

Choose a fixed large cutoff $H$, and primes $p>H$ congruent to $-1$ modulo $8\prod_{\ell\le H,\ell\text{ odd prime}}\ell$. Dirichlet and quadratic reciprocity make all positive integers at most $H$ nonzero squares mod $p$, with $-1$ a nonsquare. Retain larger summands at additions above $H$, both factors at products, and stop at $H$. The defect ledger is a sum of terminal defects and charges $C(A)-\kappa\log(1+A/B)$. Under defect $<3-\varepsilon$, smaller operands have bounded cost by the usual growth/defect bound $C(A)\le\delta(F)+\kappa$ on the retained tree (defect is nondecreasing along retained edges for this cutoff). Choosing $H$ large, each charge is within arbitrarily small error of its positive integer cost; the total discarded cost is at most two. For example choose error per charge below $\min(\varepsilon/3,1/4)$, so three or more charges are impossible and a total cost of three also impossible. The additive root lies above the cutoff because $F>p$.

The only cases are a single +1, a single +2, or two +1 gates including the root. With a single +1 the retained branch is a product of nonzero squares and cannot vanish; with +2 it cannot equal $-1$. With two +1 gates the internal correction adds 1 to a square, which is nonzero, so the branch at the outer +1 is still nonzero. These contradict $F\equiv1\pmod p$. Thus for a displayed optimal multiplicative atom decomposition of either odd family into $r$ additive factors, the bound adds: $C(V)\ge\kappa\log V+(3-\varepsilon)r$. It does not yield linear defect when $r=o(p)$.

The earlier frontier gain minimum $U(Z)$ combines growth, affine dimensions, fourth moments and smooth-sum estimates; its proposed global comparison remains unproved. For qualifying boundary factors the new bound $g(F)\le\eta\log F-3+\varepsilon$ can be inserted into that minimum; the boundary hypotheses cannot be dropped.

## 3. Binary-core stability and positive cuts

Normalize a formula by replacing subformulas of values 2, 3, 4 with canonical formulas (4 as two twos); remove multiplication by one. Work with this normalized display. Retain both product children and the larger child at additions above four. For $V>1$ the retained terminals are binary/ternary atoms. Let $u,t$ be their counts, $D$ the discarded leaf total, and $d$ the number of addition nodes of the normalized formula. Let $J=d-\log V\ge0$ (the geometric excess, from the extreme-sign probability or the monomial-support affine dimension bound). If discarded subtree $A_i$ has $a_i$ additions, then

$$J=(2-\log3)t+\sum_i(1+a_i-\log(1+A_i/B_i)).$$

The inequality used in the earlier conversation, that each summand is at least half the entire discarded leaf count, needs care: a large discarded product can have few additions relative to its leaf count. It is valid for normalized reduced formulas in which every multiplication has both values greater than one: by induction $a_i\ge (L(A_i)-1)/2$ (equivalently the number of additions exceeds or equals the number of multiplications; multiplication nodes have two nonunit branches). However the naive bound from this alone is $(L(A_i)-1)/2$, not $L(A_i)/2$. A safe uniform bound is $D/3$ for $L(A_i)\ge3$ by $1+a_i-\log(1+A_i/B_i)\ge a_i\ge (L(A_i)+0)/3$ for $L(A_i)\ge3$ (integer rounding); for cost 2 the charge is at least 1, and for a literal unit above four it exceeds $1/2$. The sharper $D/2$ is in fact available because in a reduced formula $a_i\ge L(A_i)/2$ for every nonunit: at the lowest sum there are two leaves, and induction on a sum or product proves it (at a sum with one leaf the new addition covers the extra half leaf; at a product both children are nonunit). Thus the originally stated $D/2$ bound follows from the stronger elementary induction, not from the weak counting inequality alone.

Deleting discarded subtrees and one leaf from each ternary atom produces a product of $m=u+t$ twos, retaining an affine Boolean cube in the original monomial support. Hence

$$D+t\le J/(2-\log3),\qquad 2^m\ge V\,2^{-cJ},\quad c=(\log3-1)/(2-\log3)\approx1.40942.$$

For the second inequality, compare $\log V-m=t(\log3-1)+\sum_i\log(1+A_i/B_i)$ to $J$ term by term. Each retained sum's growth is at most its charge (if $A_i$ is nonunit, $a_i\ge1$; if a unit, $A_i/B_i\le1/4$). The puncturing of the affine evaluation code $\mathcal C(E)$ on the cube is $RM(1,m)$, with exact sequence $0\to K\to\mathcal C(E)\to RM(1,m)\to0$. Because affine dimension is $d$ (addition joins the two disjoint supports, products form Cartesian products), $\dim K=d-m\le D+t$. All codewords of weight below $2^{m-1}$ belong to $K$, by the minimum distance of $RM(1,m)$ (for $m\ge1$). This is useful for $J=o(\log V)$, but a saving formula need not have sublinear $J$. A large cube does not imply a wide affine cut: the canonical product of twos has cube dimension $k$ but cut width two.

**Positive deletion and gap test.** A complete affine cut meets each expanded monomial once; recursively follow both children at sums and one at products. Its marked leaves have positive carrier weights $w_1,\ldots,w_n$ with sum $N$. Keeping a subset realizes its carrier sum without copying any retained subtree. For even $N$, sort the weights, padding with a zero when $n$ is odd, then pair adjacent entries. Let $G$ be the largest pair gap. Greedily choose the signs of the gaps to oppose the partial sum. The final absolute discrepancy is at most $G$. Use the smaller complementary selection, which realizes $N/2-\Delta$ with $0\le\Delta\le G/2$ and deletes at least $\lfloor n/2\rfloor$ leaves. Zero selections can be omitted. Replacing by the correction yields a positive formula at cost at most $L-\lfloor n/2\rfloor+C_0(\Delta)$, even if the selection is empty.

At an unrestricted least pure failure $L=2k-e$ this forces

$$C_0(\Delta)\ge\lfloor n/2\rfloor+e-2.$$

Binary Horner gives $C(x)\le3\lfloor\log x\rfloor+1$ for $x>0$. When the right side above is positive, $G\ge 2^{1+(\lfloor n/2\rfloor+e-3)/3}$. Adjacent pairing minimizes the maximum gap, because every matching crosses each gap at an odd prefix. This is a version of the prior multi-bin discrepancy test in dump Section 06, not a new independent conjecture. It prices a correction rather than assuming that exact signed cancellation produces a cheap positive lift.

## 4. Affine cut width: exact filtration

Define $W(E)$ as the maximum cardinality of a complete affine cut. Then

$$W(1)=1,\qquad W(A+B)=W(A)+W(B),\qquad W(AB)=\max(W(A),W(B)).$$

These identities follow from the cut recursion. In a reduced display, width one is a unit; width two gives products of twos (and units); width three gives products of twos and shifted dyadic factors $1+2^j$ for $j\ge1$. A width-four additive root splits as $1+3$ or $2+2$ in width budgets. Flattening multiplications always preserves the width bound.

**Theorem 4.1 (width-four smooth exclusion).** For every smooth $N=2^a3^b>1$ and formula $E$ of width at most four, $L(E)\ge2a+3b$.

Choose the least smooth violating endpoint within this class; products split into smaller smooth values and cannot violate. At a $2+2$ additive split, $N=2^i+2^j$, allowing units. If $i=j$ the bound is immediate; otherwise the odd factor $1+2^{|i-j|}$ must be a power of three. The only cases are 3 and 9, since for exponent at least three, reduction mod 8 forces an even ternary exponent and $(3^{b/2}-1)(3^{b/2}+1)$ is a power of two; the factors must be 2 and 4. The costs do not save leaves, even with a literal unit counted. At a $1+3$ split write $N=1+B$. All shifted dyadic factors except the literal three have nonpositive binary gain, since $2j+1>2\log(1+2^j)$ for $j\ge2$. Thus $L(B)\ge2\log B-\gamma v_3(B)$. For $b>0$, $3\nmid B$ and $1+2\log(N-1)>2\log N$ for $N\ge4$ (3 separately). For $b=0$, each odd prime factor of $B=2^k-1$ has even order for 2 since it divides a shifted dyadic. An odd divisor $d>1$ of $k$ would produce a prime dividing $2^d-1$ with odd order. Thus $k$ is a power of two, so for $k\ge2$, $v_3(2^k-1)=1$; $1+2\log(2^k-1)-\gamma\ge2k$. The small endpoint 2 is immediate.

**Width five.** A least smooth violating endpoint of width at most five has root $1+B$ with $W(B)=4$. The other new split is $2+3$. A saving smooth endpoint must be even (pure threes obey growth); if the width-two operand is nonunit it is even, so the width-three operand is even and has an exposed two. Divide both by two, saving at least one leaf per operand (a quotient unit costs one). Width does not increase, and minimality contradicts a saving at the smaller smooth endpoint. Cases with a unit revert to the unit-root case.

At a width-five unit root, $B$ is odd. Each additive factor of its flattened product is $F=1+G$, $G$ even of width at most three. If $t_F$ counts literal ternary factors of $G$, then $g(F)\le\gamma t_F-1+2\log(1+1/G)$, with $G\ge2\cdot3^{t_F}$. For $F>3$, $g(F)>0$ implies $t_F\ge6$, hence $F\equiv1\pmod{729}$. For $t_F=0$ use $G\ge4$ since $F>3$; for $1\le t_F\le5$ evaluate the upper bound. If there are $r$ profitable factors other than three and their total hidden ternary count is $T$, put $c_6=1-2\log(1+1/1458)$. Then

$$\gamma(T+v_3(N-1))\ge e+\gamma b+1+c_6r-2\log(N/(N-1)).$$

This follows by ignoring nonprofitable factors and bounding the number of exposed threes by the valuation. For sufficiently large odd pure exponents and $e\ge1$, one profitable factor requires at least 18 hidden threes and two require at least 24. For mixed endpoints with $b>0$, the valuation term vanishes and the required gain increases.

## 5. Multiplicative orders and quadratic nonresidues

For primes $p\equiv7\pmod8$, 2 is a square and its order divides the odd number $(p-1)/2$. No width-three value is divisible by $p$, because no $2^j$ is $-1$ mod $p$. For any nontrivial divisor $F$ of $M_p$ or $L_p$, an odd additive-root formula of width at most four would have form $1+G$, $W(G)\le3$ (a sum of two nonunit dyadics is even). Then $p\mid G$, impossible. Flattening products gives $W(E_F)\ge5$ for all formulas for $F$. Consequently no unit-root formula for $2^p$ has width at most five on this prime subsequence, irrespective of cost.

**Width-five nonresidue penalty.** Let $q_p$ be the least positive quadratic nonresidue mod $p$, and assume $p\equiv7\pmod8$, $q_p\ge5$. A width-five additive-root expression for such a divisor $F$ contains a displayed dyadic subtree $2^j$ with $j\ge\lceil\log(q_p-1)\rceil$.

If $F=1+G$ with $W(G)\le4$, some additive factor $H$ of $G$ is divisible by $p$. It cannot be the sum of two dyadics, since both are squares and $-1$ is not. Thus $H=1+Y$, $W(Y)\le3$, and $Y=-1$ mod $p$. Some shifted dyadic factor of $Y$ is a nonsquare, hence $1+2^j\ge q_p$. If $F=2^u+Y$ with $W(Y)\le3$, $Y\equiv-(2^u-1)$ mod $p$. Either $2^u-1$ is a nonresidue (and $2^u-1\ge q_p$), or $Y$ is a nonresidue, giving the same factor bound; zero is impossible for $Y$. The dyadic subtree has value at least four. Its defect propagates to the root because at additions of nonunit values $AB\ge A+B$, and unit additions to values at least four increase defect. Hence $\delta(F)\ge\eta\lceil\log(q_p-1)\rceil$. This adds over the displayed factors. Choosing the progression in Proposition 2.1 for growing $H$ yields a subsequence $q_p\to\infty$, so the defect penalty grows without bound for each qualifying additive factor. It remains far from a uniform linear penalty in $p$.

## 6. Counting bounded-width values

Let $\mathcal V_w(H)$ be the integers at most $2^H$ representable with width at most $w$ (unbounded leaf count). Let $\mathcal A_w$ be values with a width-$w$ additive-root representation. Flattening products shows that every nonunit bounded-width value is a product of such atoms. For integer heights $h(a)=\lceil\log a\rceil\ge1$ the sum of heights of a product $\le2^H$ is at most $2H$. Additive children have width at most $w-1$, hence $|\mathcal A_w\cap[1,2^H]|\le|\mathcal V_{w-1}(H)|^2$.

Inductively the atom count is $\exp(o(H))$. For each fixed $t>0$, the Euler product $Z_w(t)=\prod_{a\in\mathcal A_w}(1-e^{-t h(a)})^{-1}$ converges, since its log is bounded by a convergent exponential-weighted series. The number of multisets of total height at most $2H$ is at most $Z_w(t)e^{2tH}$. Let $t\downarrow0$ after $H\to\infty$. Thus $\ln|\mathcal V_w(H)|=o(H)$ for every fixed $w$.

Quantitatively, width-three values are products $2^u\prod_i(1+2^{j_i})$, with $u+\sum_i j_i\le H$. The partition bound gives $|\mathcal V_3(H)|\le(H+1)^2\exp(\pi\sqrt{2H/3})$. From this obtain $\ln|\mathcal V_4(H)|=O(H/\ln H)$ and for fixed $w\ge4$, $O(H/\ln^{(w-3)}H)$. For a rigorous encoding of the large atoms, first encode their ordered positive integer heights (or a multiset of heights) with total at most $2H$. For heights $>R$, there are at most $2H/R$ factors; the number of such height sequences is at most $\sum_{r\le2H/R}\binom{\lfloor2H\rfloor}{r}$, with log $O(H\log R/R)$ for growing $R=o(H)$. For width four, choose $R=c(\ln H)^2$ small enough that the small atom types number $O(\sqrt H)$; encoding their multiplicities takes $O(\sqrt H\ln H)$ bits. Large atom choices cost $O(\sum\sqrt h)=O(H/\sqrt R)$. At later widths take $R=\sqrt{\ln H}$; the small type count is $\exp(O(R))=H^{o(1)}$ and the large choices cost $O(H/\ln^{(w-4)}R)=O(H/\ln^{(w-3)}H)$. These are upper bounds, not matching asymptotics.

**Density-one divisor size.** For fixed $w,D>0$, for almost all primes $p$, every nontrivial divisor of $M_p$ or $L_p$ representable at width at most $w$ exceeds $p^D$. For $p\in[X,2X]$, such a candidate $F\le(2X)^D$ belongs to $X^{o(1)}$ possible values. Each $F-1$ has at most $O(D)$ prime divisors exceeding $X$, and $p\mid F-1$. Divide the exception bound by the prime count in the dyadic interval. The dyadic estimates imply density one among primes by summing intervals.

Refinements use an additive factor of $F$ (which itself is 1 mod $p$), and the two root types at width five. Either $F'=1+G$ where a width-four additive factor of $G$ is divisible by $p$, or $F'=2^u+Y$ with $W(Y)\le3$. Possible positive witnesses divisible by $p$ of height $H$ number at most $\operatorname{poly}(H)\exp(\pi\sqrt{2H/3})$, using the width-three partition count for $1+Y$, $2^u+Y-1$, and sums of dyadics. Each witness has at most $O(H/\ln X)$ large prime divisors. For $H=c(\ln X)^2$, $c<3/(2\pi^2)$, exceptions are negligible. Thus $\log F=\Omega((\ln p)^2)$ for width-five divisors on a density-one set. For width four, use shifted dyadic factors in $F'-1$: the product of $1+2^j$ for $j\le H$ has log $O(H^2)$, yielding $\log F>p^{1/2-\varepsilon}$ on a density-one set, for each fixed $\varepsilon>0$ (use any slightly larger exponent below 1/2 in the dyadic cutoff to absorb constants). At widths six and seven the witness count is controlled by the square of the width-$w-2$ value count (a unit root descends to an additive factor divisible by $p$; otherwise both children have width at most $w-2$). This gives $\Omega(\ln p\ln\ln p)$ and $\Omega(\ln p\ln\ln\ln p)$ respectively, by choosing a sufficiently small constant in the cutoff.

For an odd-family width-five formula flattened into $r$ additive factors, $r=O(p/(\ln p)^2)$. A linear total binary gain forces some individual factor's gain $\Omega((\ln p)^2)$. This does not by itself preclude large profitable factors.

## 7. Exact modular prices and width-five exponent exclusions

**Exact divisibility price.** For odd prime $p$ with $\operatorname{ord}_p(2)=2h$, put $v=v_p(2^h+1)$. The minimum displayed leaf cost among width-three formulas with $p^s\mid V$ ($s\ge1$) is

$$D_3(p,s)=(2h+1)\lceil s/v\rceil.$$

A shifted factor contributing to the valuation has exponent $hm$, $m$ odd, with valuation $v+v_p(m)$ by LTE. If $r=v_p(m)$, then $m\ge p^r\ge2r+1$, so $2hm+1\ge(2h+1)\lceil(v+r)/v\rceil$. Summing over factors proves the lower bound; repeating $1+2^h$ realizes equality. If the order is odd the class is empty. The minimum cost of an odd additive-root width-four formula $F>1$ with $F\equiv1\pmod{p^s}$ is $3+D_3(p,s)$, paying an outer unit and an exposed factor of two in $F-1$.

At a least width-five pure failure $2^k=1+B$, $W(B)\le4$. If $k=p^r$ for odd prime $p$ with odd order of 2 modulo $p$, each odd prime divisor of $B$ has order $p^i$ and is 1 mod $p$. Every additive factor of $B$ is then $1+G$ with $p\mid G$, impossible. In particular exclude $p\equiv7\pmod8$. If $k=p$ prime with 2 primitive mod $p$, $h=(p-1)/2$ and each additive factor of $B$ exceeds $2^{(p+1)/2}$ by the modular price structure; two factors cannot fit. With just one, $B=1+G$, $G=2(2^{p-1}-1)$ has width at most three, forcing $p-1$ to be a power of two by the order argument. Then $v_3(G)=1$ and $2+2\log G-\gamma\ge2p$ for $p\ge3$. No saving. This is conditional on the specified prime property, not a proof that infinitely many primes have 2 as a primitive root.

## 8. Width six: ternary concentration and locking

The possible additive-root width splits are $1+5$, $2+4$, $3+3$ (as upper width budgets). In a least smooth failure at width at most six, a $3+3$ even–even root is impossible because both width-three operands expose twos; dividing by two preserves width and saves at least two leaves. For the remaining odd–odd nonunit branch write $N=A+B=2^a3^b$, $1<A\le B$, both of width at most three. Assume $e\ge1$ and $t$ literal threes occur in $B$.

The root defect identity bounds $\log A\le1+(2/\kappa-1)a-e/\kappa$, since $C(A)\le\eta a-e+\kappa$. Growth forces $a\ge10$ and hence $A/N<1/256$; put $\epsilon=2\log(N/B)<2\log(256/255)<0.01132$. Consequently

$$\gamma(t-b)\ge L(A)+e-\epsilon.$$

This follows from the width-three cost $L(B)\ge2\log B-\gamma t$. In particular $t>b$, hence $v_3(A)=b$. In a least width-six mixed failure $A$ has no literal ternary factor: if both sides expose a three, extract it, retaining width at most six in the quotient; its cost saves at least three leaves overall (even if a quotient unit must be supplied), contradiction. Thus $L(A)\ge2\log A$. In the pure case this holds even without leastness because $3\nmid A$.

### 8.1 Pure endpoints

Here $b=0$ and $A=\prod_i(1+4^{j_i})$, $j_i\ge1$, because every shifted dyadic factor with odd exponent is divisible by three. Thus $A\equiv1\pmod4$ and $B\equiv3\pmod4$. Only literal ternary factors among the width-three odd factors are 3 mod 4; all other shifted factors are 1 mod 4. Therefore $t$ is odd. With $A\ge5$, $L(A)\ge5$, the concentration bound forces $t\ge37$. Necessary locking is

$$2^k\equiv A\pmod{3^t}.$$

The units modulo $3^t$ are cyclic generated by 2; the exponents lie in a single class modulo $2\cdot3^{t-1}$. A large modulus alone is not a lower bound on its least positive representative; compute that representative if fixing $A,t$.

| A | Displayed cost | Minimal necessary odd t | Least positive exponent in class |
|---:|---:|---:|---:|
| 5 | 5 | 37 | 155408215288215929 |
| 17 | 9 | 59 | 2037797292243978166652028375 |
| 25 | 10 | 65 | 1816210378314988822396319111902 |
| 65 | 13 | 83 | 57726846742157136636978707567079983059 |

These are congruence thresholds for the specified architecture, not constructions or proofs of unrestricted exponents. They were independently recomputed during compilation using exact modular lifting (appendix).

### 8.2 Precision separation at a fixed endpoint

$A\le2^{(\gamma t-e+\epsilon)/2}<3^t$. For two distinct surviving corrections $A_1,A_2$ with $t_1\le t_2$, $A_2\equiv A_1\pmod{3^{t_1}}$, so $A_2\ge A_1+3^{t_1}>3^{t_1}$. The second cost inequality gives

$$t_2>\Lambda t_1,\quad \Lambda=2\log3/\gamma\approx18.65484758.$$

Since $t<k/\log3$, the number of distinct corrections is at most $1+\lfloor\log_\Lambda(k/(37\log3))\rfloor$ whenever any candidates exist, and zero when $k/(37\log3)<1$. This is an $O(\log k)$ bound on distinct corrections, not on formulas or computational complexity of finding them. In ternary notation the residue below position $t$ equals $A$: if $h=1+\lfloor\log_3 A\rfloor$, then digits $h$ through $t-1$ vanish. Moreover $t\ge\Lambda\log_3 A+(e-\epsilon)/\gamma$. For $A=5$ this demands 35 zero digits above the suffix $12_3$ modulo $3^{37}$.

### 8.3 Mixed endpoints

Set $u=A/3^b$ and $d=t-b$. At a least width-six mixed failure, the absence of literal threes in $A$ gives

$$2^a\equiv u\pmod{3^d},\qquad \gamma d\ge2\log u+2b\log3+e-\epsilon.$$

For distinct normalized corrections at the same endpoint sorted by $d$, the preceding argument gives $d_2>\Lambda(d_1+b)$. Also $3^t\le B<N$ implies $d<a/\log3$, so $\eta a>2b\log3+e-\epsilon$, in particular $b<0.03383a$. The modulus grows at least as a constant times $A^{\Lambda}$. This excludes the part of the mixed exponent plane above that slope for this branch only; other architectures remain.

## 9. Uniform density for small corrections and 3-adic isometry

For pure endpoints a smaller correction architecture is a multiset of positive $j_i$, with cost $c=\sum(4j_i+1)$. Let $x=3^{-1/\gamma}\approx0.00155655925$ and take $\epsilon_0=0.01132$. Each architecture has a necessary class with modulus $2\cdot3^{\lceil(c+1-\epsilon_0)/\gamma\rceil-1}$, strengthened by odd $t$. Its density is at most $(3/2)x^{c+1-\epsilon_0}$. The architecture generating function is $P(x)=\prod_{j\ge1}(1-x^{4j+1})^{-1}$. The class for $A=5$ has modulus $300189270593998242$, with density about $3.33124\cdot10^{-18}$. For all other architectures, sum the geometric product bound $(3/2)x^{1-\epsilon_0}(P(x)-1-x^5)$, about $1.3\cdot10^{-28}$. This is a sum of individual densities, not automatically a bound for an infinite union.

For exponents $k\le X$, restrict the displayed correction cost to $c\le(\ln X)^2/2$. There are at most $X^{\pi/\sqrt{12}+o(1)}=o(X)$ such architectures (partition count with $\sum j_i\le c/4$). Summing class counts gives the density bound above plus $o(1)$ because the per-class rounding error is at most one. If the minimum permitted correction cost tends to infinity within this cutoff, the density tends to zero. Arbitrarily large corrections are not covered. Even a global density-zero result could not alone rule out the least exception.

**3-adic isometry.** Define $\lambda_t(j)=\log_2(1+4^j)$ as the discrete logarithm modulo $2\cdot3^{t-1}$; this is an odd class. LTE gives $v_3(4^j-4^{j'})=1+v_3(j-j')$. Applying LTE to the powers of two representing the discrete logs (their exponents differ by an even number), for $0\le r\le t-1$ obtain

$$\lambda_t(j)\equiv\lambda_t(j')\pmod{3^r}\quad\Longleftrightarrow\quad j\equiv j'\pmod{3^r}.$$

The map is a 3-adic isometry on parameters modulo $3^{t-1}$, and the locked exponent satisfies $k\equiv\sum_i\lambda_t(j_i)$ modulo $2\cdot3^{t-1}$. Modulo 27 direct expansion (or checking the nine input residues, justified by the isometry) gives $\lambda_t(j)\equiv1+j+3j^2\pmod9$ for $t\ge3$. Put $S_1=\sum_i j_i$, $S_2=\sum_i j_i^2$ and $r$ the number of factors. Then $k\equiv r\pmod2$, $k\equiv r+S_1\pmod3$, $k\equiv r+S_1+3S_2\pmod9$, and $L(A)=4S_1+r$. With all but one parameter fixed, the remaining parameter is uniquely determined modulo $3^{t-1}$ and hence within a budget smaller than that modulus. Higher expansions and possible multi-parameter rigidity are research directions, not yet theorems.

## 10. A partial width-six even-root exclusion

Suppose $2^k=2+B$, $W(B)\le4$ and $k-1=p^r$ for odd prime $p$ with odd order of 2 mod $p$. Then $B=2(2^{p^r}-1)$. All its odd prime divisors are 1 mod $p$. Any odd additive factor in a flattened display of $B$ would be $F=1+G$ with $W(G)\le3$ and $p\mid G$, impossible. As $v_2(B)=1$, only one nontrivial additive factor remains: $B$ itself. For $k\ge4$ its binary expansion is not a sum of two powers of two, hence $B=1+G$, $W(G)\le3$. Here $G=2^k-3$ is coprime to three, so $L(E)\ge3+2\log(2^k-3)>2k$. The architecture is excluded (in particular $p\equiv7\pmod8$). This does not cover all $2+4$ splits or the $1+5$ split.

## 11. Open problems and suggested order

1. Repair directional transport with a condition specific to genuinely saving displays. The universal size-frontier inequality fails; a positive-saving-only bound and the optimized imbalance-frontier estimate are still open. Audit any Diophantine error uniformity before using it.
2. Prove a global frontier comparison in the odd families with a linear defect penalty. The prime-subsequence character screens and width-counting results are sublinear in general; neither supplies the required $2p-o(p)$ lower bound.
3. Strengthen expression-code stability to control actual cheap arithmetic edits, rather than only a large cube. The cube does not force a wide complete cut; use local carrier multiplicities, shared multipliers, and simultaneous edits.
4. Extend the precise modular cost to width four/five and handle the width-six $1+5$ and general $2+4$ branches. For the odd–odd branch, bound the 3-adic precision uniformly over arbitrary growing correction partitions, possibly using effective Diophantine estimates or simultaneous congruences at other primes. A large modulus or sparse density is not a contradiction by itself.
5. Generalize the ternary resource measure to arbitrary-width subtrees. Literal threes provide a clean positive price at width three, whereas hidden arithmetic threes at larger width do not automatically provide a cheap division. The precision-gap mechanism requires a proven gain-to-valuation bound on the actual larger operand.
6. Maintain the distinction between numerical leastness within width $w$ and unrestricted leastness. An edit must preserve width if invoking the former; arbitrary positive correction formulas need not do so. The general conjectures remain open.

## Appendix: reproducible modular lifting

Python 3 (standard library only). The following computes the least nonnegative discrete logarithm modulo $2\cdot3^{t-1}$; replace zero by the period if the least positive exponent is requested.

```python
def dlog2_3power(a, t):
    assert t >= 1 and a % 3 != 0
    k = 0 if a % 3 == 1 else 1
    period, modulus = 2, 3
    for _ in range(2, t + 1):
        modulus *= 3
        k = next(k + j * period for j in range(3)
                 if pow(2, k + j * period, modulus) == a % modulus)
        period *= 3
    assert pow(2, k, modulus) == a % modulus
    return k, period

for a, t in [(5, 37), (17, 59), (25, 65), (65, 83)]:
    print(a, t, *dlog2_3power(a, t))
for j in range(9):
    k, _ = dlog2_3power(1 + 4**j, 3)
    assert k % 9 == (1 + j + 3*j*j) % 9
```

## Source and review status

Primary source: `Integer-complexity-research-dump.txt`, dated 12 December 2026, and the subsequent theory-development conversation of the same date. In particular Sections 04 (amplification), 06 (approximate division), 07 (disjoint routes), 21 (prime exponents and moments), 25 (research guide) and 46 (folds and carrier weights) supply background. Classical ingredients include quadratic reciprocity, Dirichlet's theorem on primes in arithmetic progressions, the elementary LTE identities, the prime number theorem, and the standard integer partition upper bound. No external literature novelty search or independent formal proof verification was performed. The modular examples were recomputed; the document includes proof arguments for other claims rather than treating prior conversational assertions as certificates.

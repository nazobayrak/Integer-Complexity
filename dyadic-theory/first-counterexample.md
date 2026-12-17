# The minimality argument

**If $C(2^k)=2k$ has a counterexample**

Three root cases, two local shapes, and the missing implication

Let $C(n)$ count the fewest ones in a formula using only addition, multiplication and parentheses. Each copy of a subtree costs separately. Suppose $k$ is the least failing exponent. Write $N=2^k$, $H=N/2$ and $C(N)=2k-e$, with $e\ge1$. Then $C(H)=2k-2$. The entire argument aims to construct $H$ with at most $2k-3$ leaves.

<div style="background-color: pale">

**The exact threshold.** A rewrite of an optimal $N$-tree into a positive formula for $H$ must save at most $2-e$ leaves. A net saving of $3-e$ leaves would contradict minimality. At $e=1$, saving one leaf merely ties the known cost. Saving two finishes the proof.

</div>

Look at *all* optimal formulas and apply the following tests in order. This convention counts an integer once, even if different optimal formulas admit different root splits.

**E An even–even split exists.** Choose one. A proper even subtree must be at least as expensive to construct after halving. Descending to a smallest such subtree forces an odd–odd sum of one of the two shapes below. This subtree need not be a power of two.

**U Otherwise, a unit split exists.** Choose the root $1+Y$, with $Y=2^k-1$. Every optimal formula for $Y$ starts with a product. Its prime divisors include at least two distinct primes greater than three.

**P Otherwise, two odd products.** Every optimal root is $X+Y$ with $1<X<Y$ odd, coprime, and each forced to start with a product. Neither side can be prime. The smaller one is exponentially smaller than the endpoint.

There are two local shapes, $1+\text{odd product}$ and $\text{odd product}+\text{odd product}$. They are unbounded families. Page 4 shows that either an odd product has an unusually expensive lower half, or the saving is exactly one and both sides satisfy rigid equalities. Page 5 shows exactly what has to be paid to use such a node in its original tree.

**Main caution.** The new two-factor edit can make the numerical repair zero. The cost of the two replacement factors can still exhaust the entire budget. Pages 6–8 isolate this obstruction and rule out a different proposed two-factor repair by size alone.

[Odd fibers](#odd-fibers) · [Endpoint restrictions](#endpoint-restrictions) · [Prime indices](#prime-indices) · [Final classification](#final-classification)

All logarithms are base two. Put $$\kappa=3/\log 3,\qquad \eta=2-\kappa,\qquad
 \delta(n)=C(n)-\kappa\log n,\qquad C_0(0)=0,\quad C_0(n)=C(n)\ (n>0).$$ The zero convention omits an empty sum. A factor equal to one may be omitted in a product. A one used as a summand costs one.

A tree with $L$ leaves has value at most $3^{L/3}$. Rotate $XY+Z$ to $X(Y+Z)$, weakly increasing the value until a product of sums remains. Each block with $m$ leaves satisfies $m\le3^{m/3}$. Thus $C(n)\ge\kappa\log n$ and $e\le\eta k$, implying $k\ge10$ since $3^{17}<2^{27}$.

Every subtree in an optimum is optimal. A product root would split $N$ into smaller powers of two, whose costs sum to $2k$. Thus every optimal root is additive. More generally, any separate construction of $2^n=S+T$ costing at most $2n-s$ with $s\ge1$ satisfies $$\boxed{\log\min(S,T)\le 1+(2/\kappa-1)n-s/\kappa<n/15+1/2.} \tag{1}$$ Indeed the larger side is at least $2^{n-1}$. Use growth on both sides and $3^5<2^8$. This test applies at the original root and to a proposed cheaper sum at $H$.

Flatten the sums touching the root. Every partition of the summands into two groups is an equally cheap display. There is exactly one summand $B>2N/3$. Otherwise one can select a group in $[N/3,2N/3]$, either directly or by accumulating smaller summands. This violates (1). The large summand is a product. Group everything else as $A$ and write $$N=A+B=A+PQ,\qquad
 C(A)+\delta(P)+\delta(Q)=\eta k-e+\kappa\log(N/B).                 \tag{2}$$ Any grouping of the displayed product factors into two nonempty parts works. In particular $\log A\le 1+(2/\kappa-1)k-e/\kappa$ where $2/\kappa-1<0.05665$. This controls the *distance* between $B$ and the power of two.

**Why the three cases exhaust all roots.** If there is no even–even split, no even top summand can occur. Four or more odd summands would permit two to be grouped against the rest. Hence exactly two odd summands occur. If either admitted an optimal additive display it would give at least three summands and an even split. This proves the product assertions on page 1. Coprimality follows since the common divisor is odd and divides $2^k$.

For even $V$ put $g(V)=C(V)-C(V/2)$. Positive $g$ means halving saves leaves. At the first failure $g(N)=2-e$. For an optimal even–even split $N=D+E$, $$g(D)+g(E)\le 2-e\le1.                          \tag{3}$$ The two halves add to $H$. Since the gains are integers, at least one is nonpositive. This particular split need not be the flattened split of page 2.

Choose the least value $V$ among the even proper subtrees with $g(V)\le0$ in all optimal displays. At a product $V=UV'$ with $V'$ even, halving $V'$ while keeping $U$ gives $g(V)\ge g(V')$. At an even–even sum, $g(V)$ dominates the sum of the two gains. Either decomposition would force a smaller nonpositive gain. An alternative optimal subtree can always be substituted. $$\boxed{V=x+y,\qquad x<y\ \text{odd},\qquad C(V/2)\ge C(V).}        \tag{4}$$ Every optimum for $V$ has just two top summands, by the same regrouping argument as on page 2. Each is a unit or an odd product in every optimum. Equal summands have positive gain. This proves the transfer to two local shapes. The crucial lost hypothesis is $V=2^k$. In particular $x,y$ here need not be coprime.

In (2) suppose $A=2^h$ with $h\ge1$. For any grouping $B=FU$ of displayed factors, and $2^j\mid F$ with $1\le j\le h$, keep $U$ and divide $F$ and $A$ by $2^j$. Minimality at $2^{k-j}$ gives $$C(F/2^j)-C(F)\ge e-{\bf1}_{j=h}.                               \tag{5}$$ The loss of one at $j=h$ is the cost of a literal unit. In particular an exposed two is impossible, even for $h=1$. A displayed pure binary power could be rewritten with an exposed two. Thus every factor in the large product contains an odd prime.

**The Mersenne restriction, including case U.** Put $m=k-h$ and include $h=0$ for U. Then $B=2^h(2^m-1)$, and $m\ge 8$ by (1) and $k\ge10$. The odd part must be composite because $B$ has at least two displayed factors containing odd primes. A proper power $z^s=2^m-1$ is impossible. Even $s$ fails modulo four and odd $s>1$ makes $(z^s+1)/(z+1)$ an odd divisor greater than one of a power of two. Therefore the odd part has at least two distinct primes. Page 4 excludes the possibility that just one of these exceeds three.

If $m$ is odd, $3\nmid 2^m-1$. If $m=2l$ with $l\ge4$, the coprime factors $2^l-1$ and $2^l+1$ would force one to be a power of three if there were only one prime above three. The minus factor is seven modulo eight. The plus factor is one modulo eight, so it would be $3^{2a}$. Then $3^a-1,3^a+1$ are powers of two differing by two, hence two and four, forcing $l=3$. This proves the restriction on page 1. In P, $X$ and $Y$ cannot both be $d$th powers for any $d>1$. Even $d$ fails modulo four, and an odd prime divisor of $d$ yields a nontrivial odd factor of their sum by factoring the sum of odd powers.

Use $V=x+y$ from (4) in E, and $V=N$ in U or P. Write $g=g(V)$. For an odd $z$ put $$b(z)=C(z)-C_0((z-1)/2),\qquad a(z)=C(z)-C((z+1)/2).$$ We have $a(z)\ge b(z)-1$ by adding a unit. Rounding the two sides in opposite directions constructs $V/2$, so $$b(x)+a(y)\le g,\qquad a(x)+b(y)\le g,\qquad b(x)+b(y)\le g+1 .$$

<div style="background-color: pale">

**Exhaustive alternative.** Either some odd product $Y$ among the two sides satisfies $C((Y-1)/2)\ge C(Y)$, or we are at the original root with $e=1$ and $$b(x)=b(y)=1,\qquad a(x)=a(y)=0 .$$ In this second case both opposite roundings construct optimal formulas for $H$.

</div>

Indeed $g\le1$ and $b(1)=1$. If both lower gains are positive they must both be one, so $g=1$ and the upper gains are forced to be zero. In E we chose $g\le0$, excluding this exception.

For the product $Y$ put $t=(Y-1)/2>1$. Then $$\delta(t)-\delta(Y)=\kappa\log(Y/t)-b(Y)>\kappa-b(Y).$$ If $t=2^i3^j$, construction gives $\delta(t)\le\eta i$. Thus $i\ge18$ in the first alternative and $i\ge9$ in the second, using $3^{17}<2^{27}$. The same argument for $t=(y-x)/2$ gives $\delta(t)-\delta(y)>\kappa-g$ since $V/2=x+t$. The first alternative actually occurs away from the endpoint. Page 8 gives an infinite family. Excluding it requires using the surrounding equation.

The smaller node in E retains information about the power of two through its context. The following construction keeps that information. In a fixed optimal display start at $N$. At an even product choose one even factor to continue into and freeze the other. At an even–even sum follow both children. Stop at odd–odd sums $V_i=x_i+y_i$. One may include the literal two. Denote the product of the frozen siblings above stop $i$ by $R_i$, with the empty product equal to one.

Replacing the stops by any nonnegative integers $z_i$ gives value $\sum_i R_i z_i$. The outside factors remain in the tree, each paid for once. This follows by induction since no multiplication has two edited children. An omitted zero may allow further pruning. Write $D=H-\sum_iR_i z_i$. Whenever $D\ge0$, minimality forces $$\boxed{\sum_i\big(C(V_i)-C_0(z_i)\big)-C_0(D)\le2-e .}          \tag{6}$$ Putting $z_i=V_i/2$ recovers the halving-gain test. For a different choice keep exactly one of $x_i,y_i$ at each stop, with $x_i\le y_i$. Write $\epsilon_i=1$ when keeping $x_i$, and $-1$ otherwise. The omitted sides have costs $l_i$. Then $$D=\tfrac12\sum_i\epsilon_i R_i(y_i-x_i),\qquad
 C_0(D)\ge\sum_i l_i+e-2\quad(D\ge0).$$ Reversing all signs changes the sign of the error. With at least two stops, exact cancellation is impossible. A small error helps only if its positive formula fits the saved cost.

Alternatively follow both children at *every* sum and one child at each product, down to individual leaves. The $n$ resulting carrier weights sum to $N$. Keeping a subset deletes at least one leaf per discarded weight. For any retained sum $S\le H$ from $a$ leaves, (6) becomes $C_0(H-S)\ge n-a+e-2$.

Every such cut has $n\ge3$, by the large product and the exterior in (2). An exact half would allow keeping the smaller subset or its complement and deleting at least two leaves. Thus all weights cannot pair into equal copies. If just two weights $u<v$ remain after pairing, keep one per pair and $u$. Necessarily $$C((v-u)/2)\ge n/2+e-2.$$ The same reasoning works for equal-weight groups with actual deletion counts. Neither symmetry nor a zero sign by itself supplies the needed cheap positive formula.

Use the large product $N=A+PQ$ of (2). Suppose replacements $x,y>0$ cost $l_x,l_y$, and put $s=C(P)+C(Q)-l_x-l_y$. The full correction after dropping $A$ is $J=H-xy$. For $J\ge0$, comparison with $C(H)$ gives $$C_0(J)\ge C(A)+s+e-2 .                           \tag{7}$$ If $J=A+D$ with $D\ge0$, keeping $A$ instead gives $C_0(D)\ge s+e-2$. Either version can be used. Combining $A$ and $D$ before paying for them may be cheaper.

Write $H=cM^2$ with $M=2^r$, $r=\lfloor(k-1)/2\rfloor$, $c\in\{1,2\}$. Set $$j=\lceil\sqrt{A/c}\rceil,\quad x=a(M+j),\quad y=b(M-j),\quad ab=c .$$ Here $a,b$ are positive integers. Both orientations are allowed. Since $A<N/3$ and $M\ge16$, we have $j<M$. The linear terms cancel, so $$xy=H-cj^2,\qquad J=cj^2,\qquad 0\le D<2\sqrt{cA}+c.$$ For $A=2^h$ the repair $D$ vanishes precisely when $h\equiv k-1\pmod 2$. In general both movement and repair are $O(\sqrt A)$. This is much smaller than the generic fourth-root repair. These are displacements from the anchors, with no assertion that $P,Q$ are close to the anchors.

Even granting optimal replacements, the cheaper-than-standard construction would require $C(x)+C(y)+C(J)\le2k-3$. But $y+bj=bM$ is a smaller power of two. Hence $C(y)\ge C(bM)-C(bj)$ and $C(aM)+C(bM)=2k-2$. Therefore a successful edit would require $$\boxed{ C(aM)-C(a(M+j))\ge 1+C(cj^2)-C(bj). }                  \tag{8}$$ For $j=1$ the right side is at least one. For $j\ge2$ the cost difference on the right is at least $(2\kappa-3)\log j-\eta\log c>0$. Indeed use growth at $cj^2$ and $C(bj)\le2\log b+3\log j$ by the binary construction. Thus the *larger* replacement must cost strictly less than its own smaller dyadic anchor, by at least two leaves if $j\ge2$. An arithmetic match alone cannot guarantee this.

**Odd and even exponents.** For $k=2r+1$, $H=M^2$ and $c=1$. At a unit root the exact target pair is $(M+1,M-1)$. The lower partner costs at least $2r-1$, so success requires $C(M+1)\le2r-1$. For $k=2r+2$, $H=2M^2$ and $c=2$. A unit root leaves $D=1$. These statements concern the parity of the exponent. The odd–odd and even–even splits concern the summands and are a separate distinction.

Suppose $A=2^h=cj^2$ and $h\ge2$. In the displayed edit $j$ is even and both replacements $x,y$ are even. Suppose the new tree for $H=A+xy$ would save $s'\ge1$ below $2(k-1)$ using optimal components. Halve $A$ and just one factor. Every smaller power has standard cost, and halving $A$ saves two. Therefore $$C(x/2)\ge C(x)+s',\qquad C(y/2)\ge C(y)+s'.$$ In particular the proposed pair cannot work if *either* replacement has a cost-neutral or cheaper half. Even the exact match inherits the even-root obstruction twice. This test does not apply to $A=1$ or $2$ in this form.

There is a related operation that reuses four old subtrees. Suppose (2) displays $$B=U(x_1+y_1)(x_2+y_2),\qquad x_i\le y_i,\qquad d_i=y_i-x_i>0 ,$$ with $U=1$ allowed. Put $Z=Ud_1d_2$. The two diagonal sums are $(B+Z)/2$ and $(B-Z)/2$. Write $S=U(x_1y_2+y_1x_2)=(B-Z)/2$. Then $$\boxed{Z>A,\qquad H=S+(A+Z)/2\ \text{cannot save a leaf as a separate sum}.}$$ **Proof.** For each $F=x+y$ in this display, optimality and $F=2x+d$ imply $C(y)\le2+C(d)$. If $d=1$, then $y\le3$ so $F\le5$. Otherwise binary Horner gives $C(d)\le3\log d$ by starting with the leading binary digit pair or by doubling and adding a unit. Hence $F\le 2\cdot 3^{2/3}d^{\log 3}\le 5d^{\log 3}$. Multiplying gives $B\le25 Z^{\log 3}$. As $B>2^{k-1}$ and $\log3<8/5$, $$\log(Z/2)>5(k-6)/8-1>k/15+1/2\qquad(k\ge10).$$ By (1), $Z>A$, so the other diagonal exceeds $H$. Also $S\ge U\max(y_1,y_2)\ge\sqrt B/2$. Thus both $S$ and $(A+Z)/2$ exceed the small-side ceiling (1) at $n=k-1$. This proves the claim.

If $d_i=0$, optimality of $x_i+x_i$ gives $C(x_i)\le2$, so that factor can be written with an exposed two. The exclusion covers the stated diagonal construction. It leaves open edits changing the factors themselves or sharing factors across the final addition.

For $Y=3^m$ an optimal display is a product of threes, with $C(Y)=3m$. Write $s_3(n)$ for the sum of the ternary digits. The elementary estimate $$s_3(n)\le 2^{\delta(n)/\eta}$$ follows by induction. It holds directly up to four. A product uses submultiplicativity of digit sum and additivity of defect for an optimal displayed product. For $1+B$, $B\ge4$, the defect increase is at least $1-\kappa\log(5/4)>\eta$, and the digit sum at most doubles. For $2\le A\le B$, $A+B\ge5$, the defect exceeds the sum of child defects by at least $\kappa\log(6/5)>\eta$. Twice the product of the two digit-sum bounds covers their sum.

Now $(3^m-1)/2$ has $m$ ternary ones. Consequently $$C((3^m-1)/2)-C(3^m)\ \ge\
 \eta\log m-\kappa+\kappa\log(1-3^{-m})\ \longrightarrow\ +\infty .$$ Likewise $(3^m+1)/2$ has digit sum $m+1$, while $C(1+3^m)=3m+1$ by growth and integrality. Thus even an optimal sum with a unit can be arbitrarily more expensive to halve. These examples do not meet the endpoint hypothesis. They explain why the local obstruction on page 4 cannot be contradicted just by inspecting one odd product.

**E.** Use the actual weights linking the hard subtrees to $2^k$. An assignment on page 5 with total savings minus correction cost at least $3-e$ suffices. Finding one expensive inner node supplies no such assignment.

**U and P.** A cheap simultaneous rounding, a repair using a factor of the large product, or an edit on page 6 would suffice. On the exceptional one-leaf branch both simple roundings are already optimal for $H$. A further leaf must be saved.

<div style="background-color: pale">

**Assessment.** We can classify the root, identify two kinds of terminal sum, and give a precise threshold for contradiction. We have no covering theorem that makes one of the successful rewrites inevitable. The three classes are exhaustive under the stated priority rule. Their number gives no estimate of the number of exponents, trees, or independent inequalities still to resolve.

</div>

This note draws on the supplied arguments on minimality, even-root descent, sign fibers, coupled edits, symmetry and coordinate deletion. Pages 9–13 revisit the odd case and the prime-index restrictions. No finite search or mixed-power assumption is used.

**Correction.** The earlier claim that odd roots were settled is unsupported. I could recover the fixed-multiplier and sign-fiber arguments, but could not locate the exact earlier passage about the torus. Here are the implications one can prove from the available material, including a stronger obstruction from the endpoint.

## Odd fibers

At an odd root write $N=A+B=Mx+Ry$ with all four entries odd. We may take $M=1$. The multipliers are coprime since $\gcd(A,B)=1$. The level set $Mu+Rv=H$ in the complex torus $(\mathbb C^\times)^2$ is parameterized by $u\ne0,H/M$ and $v=(H-Mu)/R$. Its *positive integral* points are exactly $$u=(x+Rt)/2,\qquad v=(y-Mt)/2,\qquad
          t\ \text{odd},\quad -x/R<t<y/M .$$ Indeed $M(2u-x)=-R(2v-y)$. Coprimality gives $t$ and parity selects the odd residue class. With $2^j$ in place of two, the same proof selects one class modulo $2^j$. A positive point gives a formula for the smaller power. To contradict minimality the formula still needs the required cost.

Take $R$ to be the larger of two grouped factors of $B$ in (2), so $R\ge\sqrt B>2^{(k-1)/2}>A$. Then $y=B/R\ge3$ and $M\le A$. For $M=1$, $t=1$ is always a positive solution. But *any* separate sum $H=Rv+V$ with $v,V>0$ has $$2V\equiv A\pmod R,\qquad 2V=A+tR,\qquad t\ge1\ {\rm odd}.$$ The final assertion uses $A<R$ and odd parity. Both summands exceed $R/2$ and the larger is at least $2^{k-2}$. Thus even separate optimal constructions cost more than $$\kappa(3k-7)/2>2(k-1)\quad (k\ge10).$$ This excludes every direct saving that keeps the large multiplier in one summand. Refactoring across the final addition is outside this bound.

In fact put $W=2^{1+(2/\kappa-1)(k-1)-1/\kappa}$. For *any* divisor $R$ of $B$ with $R>\max(A,2W)$ the same congruence puts both summands above $W$, contrary to (1) for a saving at $H$. This bound can exclude multipliers far below $\sqrt B$.

**Sign fibers have a related limitation.** A zero signing partitions the expanded monomials into two sets of size $H$. At a product, its positive part is $X_+Y_++X_-Y_-$. Expanding these parts recursively may duplicate lower subtrees. Knowing the fiber size supplies no upper bound of $2k-3$ on the cost. The next page treats the special fibers obtained by actual deletion.

## Endpoint restrictions

Use $N=A+B$ from (2). Replace the small side by $A'$ with $0\le A'\le A$ and the large product by $B'$ so that $A'+B'=H$. This includes all coordinate deletions reaching half. Then $$\gcd(B,B')\mid B-2B'=2A'-A .$$

<div style="background-color: pale">

**Odd endpoint restriction.** When $A$ is odd, $\gcd(B,B')\le A$. Consequently the *product* of all factors of $B$ left unchanged as factors of $B'$ is at most $A$. If $A'=0$ or $A'=A$, coprimality gives $\gcd(B,B')=1$. In case U every factor has to change, even if the unit is kept.

</div>

At an even split $A'=A/2$ makes the difference vanish. It permits $B'=B/2$, exactly the case controlled by the division penalties. More generally at $2^{k-j}$ the divisor divides $2^j A'-A$. Thus a common factor exceeding the absolute difference forces $2^j A'=A$.

For $B=PQ$ let $r=\lfloor\log P\rfloor$ and $s=\lfloor\log Q\rfloor$. Then $$\boxed{r+s=k-1,\qquad
 (2r-C(P))+(2s-C(Q))=C(A)+e-2 .}                               \tag{9}$$ Since $PQ<N$, $r+s\le k-1$. Since $PQ>N/2$ and $PQ<2^{r+s+2}$, the only alternative is $r+s=k-2$. But then $$PQ\le(2^{r+1}-1)(2^{s+1}-1)\le N-2\sqrt N+1,$$ contradicting (1). The cost identity follows from optimality. No comparability hypothesis on $P,Q$ is used.

A deletion with $A'=0$ and $0<P'\le P$, $0<Q'\le Q$, $P'Q'=H$ must have $P'=2^r$, $Q'=2^s$ by (9). At an odd split neither original factor is a power of two. At least one has nonnegative deficit $d=2r-C(P)\ge0$ after exchanging factors. This factor cannot reach its anchor by deleting even one leaf.

More generally a deletion losing $l$ leaves that takes this factor to $2^r-u>0$ forces $C_0(u)\ge d+l$ by filling the gap to $2^r$. At the next higher anchor, $C(2^{r+1}-P)\ge d+2$ by the same argument. Here $r+1<k$ since $Q\ge2$.

**A stronger consequence in P.** The small product $A$ contains at least two odd factors greater than one, so $C(A)\ge6$. In every grouping of $B$, (9) forces at least one factor to cost *three or more leaves less* than the largest power of two below it. The factor can depend on the grouping.

Label the leaves separately and let $P$ denote the multilinear polynomial. Its monomials have coefficient one. Flatten consecutive equal operations and permute identical child trees. Let $h(T)$ be the minimum binary valuation of a monomial orbit size.

For representatives $T_i$ with multiplicities $m_i$ at a sum or product, respectively, $$h(\mathrm{sum})=\min_i(v_2(m_i)+h(T_i)),\qquad
 h(\mathrm{product})=\sum_i m_i h(T_i).$$ At a sum the choice of copy multiplies the orbit size by $m_i$. At a product, the product of the child orbit sizes acquires a multinomial factor. Choosing the same minimum orbit in all identical copies attains the lower bound.

Repeated summands can be folded into $m_iT_i$ for no extra leaves, since $m+l\le ml$ for $m,l\ge2$, and unit factors can be omitted. Write $m=2^a t$ with $t$ odd. Exposing those $a$ twos costs at most $m$ by repeated doubling of the unary $t$, omitting the multiplier one. After folding, formal multiplicity of two adds at products and takes minima at sums. A formal two can be extracted at a product by dividing one factor, omitting a unit quotient. At a sum divide both children, saving at least one leaf per child. Iteration gives $$C(V(T)/2^j)\le L(T)-2j\quad (j\le h(T),\ V(T)/2^j>1).$$ Thus the even subtree in (4) must have $h=0$. The same holds for every exposed even factor in (5), with a literal two excluded separately. An even value with $h=0$ has at least two odd-sized orbits. At a root with two unequal odd summands this last condition holds *automatically*. The summands cannot be interchanged and each has odd cardinality. This explains why the test leaves U and P open.

If setting a subset of leaves to zero gives $2^{k-j}>1$ and pruning removes $l$ leaves, then $l\le2j-e$ by minimality. At $H$ this forbids every deletion of at least two leaves. It also forbids a single leaf. Extend that leaf to a complete cut as on page 5. If it deletes weight $H$, retaining only that leaf of the cut also gives $H$ and deletes at least two others. Thus *no coordinate deletion can give half*.

In particular, with derivatives at the all-ones input, $P_x+P_y-P_{xy}\ne H$ for distinct leaves. This counts the union of their monomials. For leaves in opposite summands with $P_x=tP_y$, $t$ a positive integer, setting $x=0$ and $y=1+t$ preserves the value. If pruning with $y$ kept as a variable saves $p_x$ leaves, optimality forces $p_x\le C(1+t)-1$. This test requires a suitable derivative ratio.

## Prime indices

In (2) take $A=2^h$, including $h=0$ for case U. Here write $n=k-h$, so $B=2^hW$ with $W=2^n-1$. Pages 3–4 show that $W$ has two distinct prime divisors above three.

At $h=0$ the unit costs one. At $h>0$ the small power costs $2h$ by minimality. Growth at $B$ gives $$\eta n\ge e+\max(1,\kappa h)+\kappa\log(1-2^{-n}).$$ Since $n\ge8$, this implies $n\ge19$. Indeed $18\eta<2+\kappa\log(1-2^{-8})$ by the integer inequality $3^{34}<(2^{18}(1-2^{-8}))^3$. No search over expressions is involved.

Write $\omega$ for the number of distinct prime factors and $\tau$ for the divisor count. Zsigmondy’s primitive divisor theorem supplies a prime of order $d$ for each $d\mid n$, $d>1$, except $d=6$. Different orders mean distinct primes, giving $$\omega(W)\ge\tau(n)-1-{\bf1}_{6\mid n}.$$ If $\omega(W)\le4$, the following list is exhaustive.

- For **odd** $n$, $\tau(n)\le5$, so $n=p,p^2,p^3,p^4$ or $pq$ for distinct odd primes $p,q$. At prime $n$, every prime factor of $W$ is $1\bmod 2n$ by its order.

- For **even** $n=2m$, write $m=2^j r$ with $r$ odd. Then $(j+2)\tau(r)\le5+{\bf1}_{3\mid r}$. If $j=0$, $r$ must be one, prime, or nine. For $j\ge1$, $r=1$ gives $j\le3$, and $r>1$ forces $j=1,r=3$. Since $n\ge19$, only **odd prime $m$** remains.

The bound on $\omega$ is a hypothesis. Large prime support remains possible. These index reductions apply to a dyadic small child. They do not classify a general coprime odd product pair.

**Reference.** K. Zsigmondy, *Zur Theorie der Potenzreste*, Monatshefte für Mathematik und Physik 3 (1892), 265–284, applied to $2^d-1$. The additional exceptional case at $d=2$ does not arise since $2+1$ is not a power of two.

Suppose $n=2m$ with $m\ge5$ prime. Put $$P_m=2^m-1,\qquad L_m=(2^m+1)/3,\qquad W=3P_m L_m .$$ The three blocks are coprime. Indeed $2^m$ is $2$ or $5$ modulo nine because $m\equiv\pm1\bmod6$. The primes in $P_m$ have order $m$, those in $L_m$ have order $2m$, and all are $1\bmod 2m$.

- With at most **three** distinct primes, $P_m$ is prime and $L_m=\ell^s$ for an odd prime $\ell$ and odd $s$. A proper power for $P_m$ was excluded on page 3, and $L_m\equiv3\bmod8$ excludes even $s$.

- With at most **four**, $P_m$ is prime or $L_m$ is a prime power, possibly both. If $s>1$ in a prime-power $L_m$, then $s\ge3$ and $v_\ell(2^{\ell-1}-1)=s$. To see this, the geometric quotient by $2^{2m}-1$ is congruent to $(\ell-1)/(2m)\not\equiv0\bmod\ell$.

In U with $k=2m$, if $P_m$ and $3L_m$ are displayed separately, $P_m+1=2^m$ gives $C(P_m)\ge2m-1$. Thus $C(3L_m)\le2m-e$. If the three is also exposed, $C(L_m)\le2m-3-e$. Write $D=(2^{m-1}-1)/3$. Then $L_m=2D+1$ and $3D+1=2^{m-1}$, so $C(D)\ge2m-6$. A displayed $2D+1$ costs at least $2m-3$ and is excluded. Other constructions of $L_m$ and other groupings of the factors remain open. In E the twos can also be distributed inside factors.

If $k$ is divisible by $d>1$ and the odd smaller child is $X^d$, the other child cannot be a prime power in U or P. To see this, take a prime $l\mid d$ and write $B=U^l-V^l$ with $U=2^{k/l}$ and $V=X^{d/l}$. If $U-V=1$, then $V=U-1$ and $X^d=(U-1)^l\ge\sqrt N$ for $U\ge4$, contrary to (1). For $U=2$ we get $A=1$ and page 3 applies. If $U-V>1$ and $B=p^s$, both factors in the difference of powers are powers of the odd prime $p$. Reducing the geometric factor modulo $p$ forces $l=p$. Its expansion modulo $p^2$ is $pV^{p-1}$, so it must equal $p$, impossible since its $p$ positive terms sum to more than $p$.

## Final classification

**Common requirements.** In every optimal display, flatten the top additions. There is a unique product $B>2N/3$ with exterior $A=N-B$, and $\log A\le 1+(2/\kappa-1)k-e/\kappa$. For every grouping $B=PQ$ the two floor powers multiply to $H$ and their cost deficits sum to $C(A)+e-2$. No deletion of any set of leaves gives $H$. At all smaller powers the standard costs hold.

<div style="background-color: pale">

**E Some optimal root is even–even.** An internal even value $V$ has $C(V/2)\ge C(V)$. In its minimal form $V$ is a unit plus an odd product, or two odd products. One odd product $Y$ has $C((Y-1)/2)\ge C(Y)$. The two odd sides need not be coprime here. The global weights in (6) are essential.

</div>

If the flattened exterior is $2^h$, $h\ge1$, every displayed even factor passes (5) and has at least two odd-sized orbits. The index is $n=k-h$. For other even splits one cannot assume that the large child in that split is the unique flattened product.

<div style="background-color: pale">

**U No optimal even split, and a unit split exists.** Here $N=1+B$, $B=2^k-1$ is a compulsory product with at least two distinct prime divisors greater than three. A half obtained by pruning would have to change every factor. At a prime half-index, the displayed binary tail on page 13 is excluded under its stated factorization.

</div>

<div style="background-color: pale">

**P Neither preceding condition holds.** Each optimal root consists of two coprime odd products $1<A<B$. Both must resist all additive regroupings. They cannot be simultaneous perfect powers of a common degree. Every half-pruning would leave unchanged factors of $B$ with total product at most $A$.

</div>

In U and P either an odd product has the expensive lower half described in E, or $e=1$ and both opposite roundings tie the standard cost. Keeping a factor $R\ge\sqrt B$ in one summand of a separate halving formula cannot succeed.

**Index restriction for a dyadic exterior only.** Set $n=k-h$ with $h=0$ in U. If $2^n-1$ has at most four distinct prime factors, then $n\ge19$ and $n=2m$ for an odd prime $m$, or $n$ is one of $p,p^2,p^3,p^4,pq$ for odd primes $p,q$. With more primes the list does not apply.

These three cases exhaust the possibilities under the stated priority rule. No general contradiction for any one of the full classes has been proved here. A successful descent needs an additional link between the costs of the available edits and the endpoint. In particular, a fiber of the right size or a zero numerical repair does not settle the leaf inequality.

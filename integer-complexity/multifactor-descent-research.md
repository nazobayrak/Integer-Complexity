# Integer complexity: weighted cuts and multifactor descent

**Research continuation — 12 December 2026**  
Companion to *first-counterexample.pdf* and *powers-of-two.pdf* in the Integer Complexity — Research and Algorithms project. Consolidated and proof-audited from the successive research turns on weighted cuts, arithmetic overlap, quadratic rigidity, multifactor edits and modular obstructions.

**Status.** Conditional structural theorems about hypothetical least counterexamples and prospective descent constructions. No proof of the powers-of-two conjecture is claimed. Novelty relative to the literature and the entire prior transcript is not established.

## 1. Setting and previous results

Let $C(n)$ be the minimum number of ones in a formula using addition and multiplication, with separate copies charged separately; set $C_0(0)=0$ and $C_0(n)=C(n)$ for $n>0$. All logarithms are base two. Write

$$\kappa=3/\log 3,\quad \eta=2-\kappa,\quad \beta=2/\kappa-1=0.056641667\ldots,\quad \delta(n)=C(n)-\kappa\log n.$$

Use the classical growth bound $C(n)\ge\kappa\log n$ and elementary upper bound $C(n)\le3\log n$ for $n\ge2$. Assume a least failing exponent $k$, with $N=2^k$ and $C(N)=2k-e$, $e\ge1$. Then $C(2^n)=2n$ for $1\le n<k$. Every subtree in an optimal formula is optimal, and a least failure cannot have a nontrivial product root. The existing first-counterexample paper gives the E (even–even), U (unit plus odd product), and P (two coprime odd products) classification. Flattening the root addition isolates a dominant product $B>2N/3$ and exterior $A=N-B$; writing $B=\prod F_i$ gives

$$C(A)+\sum_i\delta(F_i)=\eta k-e+\kappa\log(N/B).$$

The Drive certificate table `03 Powers of two — certificates/pure-rows.csv` records equality through exponent 134, a maximum saving of two for 135–139, and three for 140. These recorded bounds were not independently rerun in this work. The earlier theoretical papers supply the retained-tree accounting, sign-contact/route packing, and affine cut obstruction; our purpose is to connect edits to arithmetic and actual leaf costs rather than introduce unrelated invariants.

## 2. Cost-weighted affine frontiers

At a sum follow both children; at a product follow one child and freeze the other. Stop at a collection of disjoint reached subtrees $T_i$. Set $x_i=V(T_i)$, $c_i=C(x_i)$, and let $R_i$ be the product of frozen siblings on the path to $T_i$. The carrier weights $w_i=R_ix_i$ sum to $N$. The value is linear in the editable subtree values. Deleting a collection of subtrees removes at least their total leaf cost; pruning zero branches can save more.

**Frontier inequality.** For $1\le j<k$ and any subset $I$ with $s_I=\sum_{i\in I}w_i\le2^{k-j}$,

$$C_0(2^{k-j}-s_I)\ge \sum_{i\notin I}c_i+e-2j.\tag{1}$$

Proof: the retained formula plus a correction uses at most $2k-e-\sum_{i\notin I}c_i+C_0(2^{k-j}-s_I)$ leaves. Minimality yields (1). If no subtrees are kept, omit the zero formula and use the repair alone.

**Paired discrepancy theorem.** Pad with a zero carrier if necessary, pair carriers, and put

$$M=\max_{(i,l)}|w_i-w_l|,\qquad S=\sum_{(i,l)}\min(c_i,c_l).$$

Then $\max_{0\le d\le\lfloor M/2\rfloor}C_0(d)\ge S+e-2$. To see this, sign pair differences greedily opposite the accumulated sum to obtain absolute discrepancy at most $M$. Orient the choices so the selected half lies below $N/2$. Each pair loses at least its smaller cost; apply (1). In particular, if $S+e-2\ge2$,

$$M\ge 2^{1+(S+e-2)/3}.\tag{2}$$

**Dyadic block generalization.** For $q=2^j$, group into blocks of size $q$ (zero padding allowed). Define $M_q$ to be the largest within-block weight spread, and $S_q$ the sum over blocks of the total cost less its maximum cost. Assign one entry per block to each of $q$ bins, matching increasing current bin totals with decreasing incoming weights. Pairwise differences after this operation are bounded by the larger of the previous spread and incoming spread. At the end the minimum bin is below its mean $N/q$ by at most $(1-1/q)M_q$. Keep it and apply (1):

$$\max_{0\le d\le\lfloor(1-1/q)M_q\rfloor}C_0(d)\ge S_q+e-2j.$$

When the right side is at least two, $M_q\ge[q/(q-1)]2^{(S_q+e-2j)/3}$. Thus for halving a polynomially small maximum pair discrepancy allows only logarithmic matched cost. Linear matched cost with subexponential maximum discrepancy would contradict minimality.

### An obstruction to finding such a frontier

Suppose $B=Rb$ with $b$ odd and all carriers in $B$ divisible by $R$. Every retained value is $S=a+Rw$, $0\le a\le A$. Hence

$$|N/2-S|=|A-2a+R(b-2w)|/2\ge(R-A)/2.$$

No pairing can improve past this arithmetic barrier. In the amplified family $2^{2p}=1+3M_pL_p$, $M_p=2^p-1$, $L_p=(2^p+1)/3$ for odd primes $p>3$, a frontier respecting the displayed top product either stops at the product or follows a single factor, freezing the others. In the latter case $R\ge3L_p=2^p+1$. Consequently every paired frontier has $M\ge2^p$; stopping at the product also satisfies this inequality. This does not depend on the internal trees of the odd factors. An unconditional affine-frontier existence claim based merely on efficient growth is therefore unjustified.

## 3. Sharp small-summand bound and prime-overlap theorem

For a sum $2^n=X+Y$ constructed with at most $2n-s$ leaves, $s\ge1$, $X,Y>0$, growth gives $XY\le 2^{(2n-s)/\kappa}$. For $n\ge10$ (the growth bound precludes a saving at smaller positive exponents), define

$$D_n(s)=\frac{2^n-\sqrt{2^{2n}-4\,2^{(2n-s)/\kappa}}}{2}.$$

Then $\min(X,Y)\le D_n(s)$; for fixed $s$, $D_n(s)=2^{\beta n-s/\kappa}(1+o(1))$. The uniform upper bound $D_n(s)\le2\,2^{\beta n-s/\kappa}$ follows directly by rationalizing. A zero summand is allowed separately. This improves the earlier rough ceiling, rather than replacing the growth theorem.

Consider a prospective descent $N=A+B$, $N/q=J+B'$, $q=2^j$, $B'>0$, $J\ge0$, where the second formula is assumed to cost at most $2(k-j)-1$. Put $R=\gcd(B,B')$. Then

$$qJ-A=B-qB',\qquad qJ\equiv A\pmod R.$$

**Arithmetic overlap dichotomy.** Either $B'=B/q$ and $J=A/q$, or $R\le qD_{k-j}(1)$ (where a saving is possible by the growth test, so $k-j\ge10$).

Proof: if $R\le A$, use $A\le D_k(e)\le qD_{k-j}(1)$; the second inequality follows since $D_n(1)/2^n$ decreases with $n$. Otherwise $qJ=A+tR$ for an integer $t\ge0$. If $t=0$, this is exact division. If $t\ge1$, then $J\ge R/q$ and $B'\ge R$, so the small-summand inequality gives $R\le qD_{k-j}(1)$.

Let the destroyed logarithmic prime mass be

$$\mathcal L(B,B')=\log\frac{B}{\gcd(B,B')}=\sum_\ell\max(v_\ell(B)-v_\ell(B'),0)\log\ell.$$

Outside exact division, $\mathcal L\ge(1-\beta)(k-j)-O(1)$. At fixed $j$, asymptotically at least 94.3358% of the original logarithmic prime mass must disappear. If $B=\prod F_i$, $B'=\prod G_i$, then $\prod_i\gcd(F_i,G_i)$ divides $\gcd(B,B')$, so

$$\sum_i\log(F_i/\gcd(F_i,G_i))\ge(1-\beta)(k-j)-O(1).$$

In particular the edited original factors must carry at least that much logarithmic size. For a product-dominant replacement and fixed $j$, $\mathcal V=\sum_i\log(F_i/G_i)=j+o(1)$. The introduced mass in this factorwise accounting is $\mathcal I=\sum_i\log(G_i/\gcd(F_i,G_i))=\mathcal L_{\rm pair}-\mathcal V$, where $\mathcal L_{\rm pair}$ is the sum over the matched factors, not necessarily the global destroyed mass. There is no universal leaf-cost bound in terms of prime-mass change: consecutive integers are coprime and a unit addition costs at most one.

## 4. Two-factor norm equations and rigidity

For $N=A+UV$, a proposed halving $N/2=J+(U+t)(V-d)/2$ with $t,d>0$, positive integral replacement factors, set $P=td$, $E=A-2J$ and $W=dU+tV$. Direct expansion gives

$$tV-dU=P+E,\qquad W^2-4P2^k=(P+A-2J)^2-4PA.\tag{3}$$

Assume $A,J=O(2^{\beta k})$ (the repair must be the small summand). If $P2^k$ is a square and $P\le2^{\rho k}$ for a fixed $\rho<1/3$, the right side of (3) is $o(\sqrt{P2^k})$. Indeed, dividing its three size bounds by the square spacing yields exponents at most $3\rho/2-1/2$, $2\beta-1/2$, and $\rho/2+\beta-1/2$. For sufficiently large $k$ adjacent squares cannot accommodate a nonzero error. Therefore $W=2\sqrt{P2^k}$ and $(P+A-2J)^2=4PA$.

**Bounded-squareclass extension (uses Ridout).** Suppose $P=2^{o(k)}$ and its squarefree part lies in a fixed finite set. Write $P=Du^2$, $k=2r+\epsilon$, $\epsilon\in\{0,1\}$. If $D2^\epsilon$ is nonsquare, (3) gives

$$\left|\frac{W}{2^{r+1}u}-\sqrt{D2^\epsilon}\right|\le2^{-(1-2\beta)k+o(k)}.$$

The denominator has logarithmic size $k/2+o(k)$ and its odd part has logarithmic size $o(k)$. Ridout's $S$-adic extension of Roth (take $S=\{2\}$) excludes infinitely many such approximations: after cancellation the odd denominator part remains $2^{o(k)}$, the reduced denominator grows (otherwise the irrational target cannot be approached), and the approximation error times its 2-adic denominator weight violates the exponent $2+\varepsilon$ inequality for a small fixed $\varepsilon>0$. Equivalently, apply the integer-pair form of Ridout directly to the displayed numerator and denominator. Thus the square case must eventually hold. The threshold is ineffective in this argument; unbounded squareclasses are not covered.

For odd $A$, parity forces $P$ odd, then $k$ even and $P=s^2$. The exact equation forces $A=a^2$ and $J=(s\pm a)^2/2=2m^2$. With $M=2^{k/2}$ the factors satisfy

$$dU=s(M\mp a),\quad tV=s(M\pm a),\quad (U+t)/2=\frac{s}{2d}(M\mp a+s),\quad V-d=\frac{s}{t}(M\pm a-s),$$

with matched signs. In U ($A=1$), zero repair forces $s=t=d=1$ and the surviving replacement is a product of two powers of two, so cannot save at a smaller dyadic target. Unit repair is excluded in the classified regime. The proof is only for the stated two-factor edit form, not all odd-root witnesses.

Reference: D. Ridout, *The p-adic generalization of the Thue–Siegel–Roth theorem*, Mathematika 5 (1958), 40–48, https://doi.org/10.1112/S0025579300001339. See also the standard theorem in the form with $\prod_{\ell\in S}|pq|_\ell$ multiplying the real error, as reproduced in quantitative Subspace Theorem surveys.

## 5. General multifactor equation and scale rigidity

Write $B=R\prod_{i=1}^mF_i$, with $R$ the unchanged multiplier (not necessarily the full gcd). Set $G_i=(F_i+a_i)/2^{j_i}$, $j_i\ge0$, $\sum j_i=j$, and require positive integral $G_i$. Put $E=A-qJ$. Then

$$R\left(\prod_i(F_i+a_i)-\prod_i F_i\right)=E,\qquad \prod_i(1+a_i/F_i)=1+E/B.\tag{4}$$

All orders of the expanded product are part of the same cancellation; they must not be counted as independent savings. Let $T=\max|a_i|\ge1$, $X=B/R$, $F_1\le\cdots\le F_m$, $U_r=\prod_{i\le r}F_i$, $U'_r=\prod_{i\le r}(F_i+a_i)$.

**Scale-gap theorem.** If $|E|<\sqrt B/4$ and $F_{r+1}>8mTU_r$, then $U'_r=U_r$.

Proof: for the remaining product $V$, $V'/V$ differs from 1 by at most $2mT/F_{r+1}<1/(4U_r)$ (expand or use the exponential bound). Also $U_r<\sqrt B$, so $|E|/B<1/(4U_r)$. Equation (4) gives $|U'_r/U_r-1|<(1/(2U_r))/(1-1/(4U_r))<1/U_r$. Integrality proves the result.

**Neutral-group removal for odd originals.** If a subset preserves its unscaled product and the original factors are odd, all its $j_i$ are zero. The original grouping is optimal, so its edited complexity cannot be less than the sum of the original costs. Revert it, absorbing the group into $R$, without increasing cost. Repeat until no proper nonempty group has zero displacement. In odd-root cases exact overall unscaled conservation is impossible, since $E=A-qJ$ is odd. Call the surviving edit irreducible.

With $L=8mT$, irreducibility gives $F_{r+1}\le L U_r$, and hence

$$F_{\min}\ge X^{1/2^{m-1}}L^{-(1-1/2^{m-1})},\quad F_{\max}\le\sqrt{LX}.$$

For fixed $m$ and $\log T=o(\log X)$, limiting logarithmic sizes $x_i=\log F_i/\log X$ obey $\sum x_i=1$, $x_1=x_2$, $x_{r+1}\le\sum_{i\le r}x_i$, and $2^{1-m}\le x_i\le1/2$. For three factors the full necessary ordered limiting region is $(a,a,1-2a)$ with $1/4\le a\le1/3$. These are necessary conditions only.

## 6. Hierarchical norm system and sign cancellation

For any group $I$ define $P_I=\prod_{i\in I}F_i$ and $\Delta_I=\prod_{i\in I}(F_i+a_i)-P_I$. For disjoint groups,

$$\Delta_{I\cup J}=P_J\Delta_I+P_I\Delta_J+\Delta_I\Delta_J,$$
$$ (P_J\Delta_I-P_I\Delta_J)^2=(\Delta_{I\cup J}-\Delta_I\Delta_J)^2-4P_IP_J\Delta_I\Delta_J.\tag{5}$$

Every binary grouping yields linked quadratic equations. These are algebraic identities, not independent constraints unless integrality, known bounds or divisibility are added.

**Opposite-sign theorem.** Under irreducibility and $|E|<\sqrt B/4$, every nontrivial bipartition has $\Delta_I\Delta_{I^c}<0$. If both groups increase, the absolute total change is at least $\max(P_I,P_{I^c})$; the same is true if both decrease (positive integer edited products). But $|\Delta_{\rm all}|=|E|/R<\sqrt X/4$. This contradicts $\max(P_I,P_{I^c})\ge\sqrt X$.

For three factors, use $U\mapsto U+t$, $V\mapsto V-d$ and $W\mapsto W+c$, with $t,d>0$. Let $D=tV-dU-td$. Then

$$ (dU+tV)^2=(D+td)^2+4tdUV,$$
$$D(W+c)+cUV=E/R,$$
$$ RDW^2+(RDc-E)W+c(2^k-A)=0.$$

In particular $(RDc-E)^2-4RDc(2^k-A)$ is a square (in the nondegenerate quadratic case, and also by the identity when degenerate). If sizes are $(a,a,1-2a)$ with $1/4<a<1/3$, $c\ne0$, shifts are subexponential in $X$, and $|E|/R=o(|cUV|)$, then

$$|D|=X^{4a-1+o(1)},\qquad |V/U-d/t|\le X^{-(1-3a)+o(1)}.$$

The small-error assumption is essential and follows here from the scale-gap theorem's error hypothesis, since $|E|/R<\sqrt X/4$ and $2a>1/2$. Thus the smaller factors must cancel their first-order changes with exponential relative precision before the remaining factor cancels their effective displacement. No independent cost inequality for this nested cancellation is yet proved.

## 7. Modular conservation and prime-index unit shifts

If all edited $F_i\equiv1\pmod d$, (4) gives

$$qJ\equiv A+R(1-H)\pmod d,\qquad H=\prod_i(1+a_i).\tag{6}$$

For odd original factors, if $r$ shifts are odd and $r\le k$, then $2^r\mid qJ$, so $2^{\max(r-j,0)}\mid J$. This follows from divisibility of the unscaled edited product and the endpoint; it is not a complexity lower bound by itself.

In class U at an odd prime exponent $p$, every divisor of $2^p-1$ is $1\pmod{2p}$ (each prime divisor has multiplicative order $p$). Hence $qJ+H\equiv2\pmod{2p}$. If at least two shifts are odd and $k=p$, then $4\mid qJ+H$; its congruence forces $qJ+|H|\ge2p-2$. Fixed shifts and fixed $j$ thus require unbounded, at least linear-in-$p$ repair.

**Unit-shift CRT bound.** Let $a_i=\pm1$, $m\ge2$, $m\le p$. At least one negative shift is required: all positive shifts increase the unscaled product by more than the unit exterior. Thus $H=0$. For halving, $J\equiv1\pmod p$ and $2^{m-1}\mid J$. If $\tau_m(p)$ is the least positive integer satisfying $p\tau\equiv-1\pmod{2^{m-1}}$, then

$$J\ge1+p\tau_m(p),\qquad C(J)\ge\kappa\log(1+p\tau_m(p)).\tag{7}$$

This is the smallest nonnegative integer satisfying these two congruences, not a claim that an edit attains it. Further, with $n_-$ negative shifts, each negative factor $F_i-1$ is divisible by $p$, so $p^{n_-}\mid2^{p-j}-J$. That congruence may improve (7).

**Leaf budget.** In an optimal U-root formula let $S=\sum_i(C(F_i)-C(G_i))$ be gross factor savings. A proposed construction saving a leaf at $2^{k-j}$ requires $S\ge2j-e+C_0(J)$, by comparing old cost $1+C(R)+\sum C(F_i)$ and new cost (omit $R=1$). For negative shifts, $C(F_i)-C(G_i)\le2j_i+1$; for positive shifts it is at most $2j_i+K(F_i)$, where $K(F)=C(F)-C(F+1)$. Therefore

$$\sum_{a_i=+1}K(F_i)\ge C_0(J)-e-n_-.$$

For prime-index halving, insert (7). Fixed $m$ and bounded $e$ require an upward complexity drop of order at least $\log p$ in some positively shifted factor, unless the edit is already impossible because there are no such factors. This conclusion does not extend to arbitrary growing $e$ or $m$ without quantitative control.

### Dyadic repair

Let $J=2^b$, $0\le b<p-j$. Then $p^{n_-}\mid2^{p-j-b}-1$. Put $d_p=\operatorname{ord}_p(2)$ and $w_p=v_p(2^{p-1}-1)$. Since the exponent lies strictly between 0 and $p$, lifting the exponent gives $d_p\mid j+b-1$ and $n_-\le w_p$. A non-Wieferich prime therefore allows at most one negative shift. For halving with $m\ge2$, CRT excludes $b=0$, so $b\ge d_p$. If the repair is the small summand of a putatively cheaper construction, $b\le\beta(p-1)+1-1/\kappa$. Hence $d_p\le0.056642p+O(1)$. In particular, sufficiently large prime indices with $d_p\ge(p-1)/17$ cannot support a product-dominant unit-shift halving descent with a dyadic repair. This is conditional on the edit form and on product dominance.

## 8. Amplified odd-pair family

For prime $p>3$, $N=2^{2p}=1+3M_pL_p$ and every divisor of $M_pL_p$ is $1\pmod{2p}$. Keep the exposed three unchanged and make $m\ge2$ unit shifts among the other factors. Then $R\equiv3\pmod{2p}$, $H=0$, so halving forces $J\equiv2\pmod p$ and $2^{m-1}\mid J$ (assuming $m\le2p$). For $m\ge3$, $J=2$ is impossible. For $m=2$, if $J=2$, (4) forces $R\mid-3$, hence $R=3$, and $(F_1+a_1)(F_2+a_2)=F_1F_2-1$. Two negative shifts would require $F_1+F_2=2$; opposite shifts would require equality of the factors. The latter is impossible because $F_1F_2=(2^{2p}-1)/3\equiv5\pmod8$. Both positive shifts cannot work. Thus $J\ge2p+2$ for every such edit. This is an unconditional arithmetic exclusion on the displayed family; leaf-budget inequalities relying on minimality cannot automatically be transferred to its merely asymptotically optimal expressions.

## 9. Remaining research program and audit

- **Established within this note:** weighted frontier and dyadic block discrepancy inequalities; frozen-multiplier obstruction; sharp small-summand bound; prime-overlap dichotomy; two-factor square-gap theorem and conditional Ridout extension; multifactor scale-gap and neutral-group removal; hierarchical quadratic identities and opposite-sign theorem; modular/CRT and order restrictions; restricted leaf-budget inequality.
- **Conjectural bridge A:** for prime $p$, bound upward complexity drops among factors of $2^p-1$, e.g. $\max_{F\mid 2^p-1}K(F)=o(\log p)$. This is unproved and must be tested before relying on it. Even a bound on the sum for admissible positive shifts would help; it would exclude fixed-factor, bounded-saving edits, not prove the conjecture.
- **Conjectural bridge B:** charge the nested cancellation hierarchy or squareclass escape to actual disjoint subtree costs. Numerical closeness and prime-mass destruction are insufficient alone.
- **Conjectural bridge C:** prove existence of a cost-saving legal transformation or derive an independent contradiction from its nonexistence. No result in this note supplies such a covering theorem for E, U, P.
- **Corrections to conversational versions:** distinguish global gcd mass from factorwise gcd mass; require product dominance for small repair estimates; restrict sharp quadratic bound to exponents where savings pass growth; retain explicit error hypotheses for scale and norm arguments; distinguish prospective descent restrictions from counterexample exclusions; treat the amplified family independently of least-counterexample minimality. No claim of an explicit effective threshold for Ridout. The prior approximate-symmetry existence proposal is obstructed by frozen multipliers; it is not an established theorem.

The Drive papers and the certificate table were consulted, but certificates were not rerun and the full research transcript was not exhaustively checked for priority. Existing project files are intended to remain unchanged; this is a separate continuation note.

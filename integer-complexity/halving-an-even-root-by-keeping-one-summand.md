# Halving an even root by keeping one summand

Let \(C(n)\) be integer complexity, with \(C(1)=1\), and write \(C_0(0)=0,\ C_0(n)=C(n)\) for \(n>0\). Assume \(2^k=d+B\) is an optimal even–even root of a least counterexample, of length \(L=2k-s,\ s\ge1\). Then \(C(2^{k-1})=L+s-2\). Use a displayed factorization \(B=UF,\ F=x+y\) with \(F\) even and \(1\le x\le y\). Such a choice exists for the canonical larger product: flatten its top multiplications and choose an even factor, which has an additive root. A missing cofactor \(U=1\) is omitted at zero cost throughout. Optimality makes the displayed leaf counts of \(d,U,x,y\) their optimal costs, with this omission convention.

## Two exact constructions for the preceding power

Write \(D=U(y-x)\). Since \(x,y\) have the same parity, \(D\) is even. We have
\[
 2^{k-1}=Ux+(d+D)/2=Uy+(d-D)/2 .
\]
The first construction is always positive. The second is available when \(D\le d\), with a zero correction omitted. The construction keeping \(Ux\) drops the whole old expressions for \(d,y\). The one keeping \(Uy\) drops \(d,x\). Comparing the new leaf counts with minimality yields
\[
 C((d+D)/2)\ge C(d)+C(y)+s-2,\qquad
 C_0((d-D)/2)\ge C(d)+C(x)+s-2\quad(D\le d).
\]
These inequalities remain necessary if some extra multiplicative unit can also be omitted.

* If \(D=d\), the second inequality is impossible. If \(D=d-2e\) with \(e>0\), it forces \(C(e)\ge C(d)\), because \(s,C(x)\ge1\). Thus every positive \(e\le d/2\) known to cost less than \(d\) excludes the display.
* If \(D=d+2e\) with \(e>0\), the first correction is \(d+e\). Building it by addition forces \(C(e)\ge C(y)+s-2\). Here \(y>x\) and the equal parity of \(x,y\) gives \(y\ge3\). In particular \(e=1\) is impossible.

This excludes \(D=d-2,d,d+2\) for all even roots in the stated setting. More generally write \(\delta(n)=C(n)-3\log_3 n\) and \(\lambda=3\log_3 2\). A surviving lower-side gap \(e=(d-D)/2>0\) satisfies
\[
 \delta(e)\ge\delta(d)+3\log_3(d/e)+C(x)+s-2\ge\lambda.
\]
Here we used \(C(n)\ge3\log_3 n\). For \(e=2^a3^b>1\) the explicit product gives \(\delta(e)\le(2-\lambda)a\). Since \(17(2-\lambda)<\lambda\) (equivalently \(3^{17}<2^{27}\)), **all lower-side gaps \(e=2^a3^b\) with \(0\le a\le17\), for every \(b\ge0\), are excluded**. The singleton \(e=1\) follows directly from \(d\ge2\). For example, every displayed factor must avoid \(U(y-x)=d-2\cdot3^b\) whenever the right side is nonnegative. On the upper side the relevant comparison is with \(C(y)\); the lower-side smoothness exclusion does not transfer automatically.

## A compulsory obstruction inside one of the two children

For even \(E\) put \(g(E)=C(E)-C(E/2)\). Separate halving gives \(g(d)+g(B)\le2-s\). Consequently one child has \(g\le0\). At an optimal product \(E=HK\) with \(H\) even, \(g(E)\ge g(H)\), by keeping \(K\) and using \(H/2\). At an optimal even–even sum \(E=H+K\), \(g(E)\ge g(H)+g(K)\). A nonpositive gain therefore descends to a proper even child at either kind of node, until it reaches an odd–odd sum. A literal \(2\) has gain one and cannot terminate this descent.

The terminal obstruction \(E=x+y\) may be chosen minimal in numerical value among the nonpositive even subexpressions in all optimal displays of the two original children. Replacing any subtree by an alternative optimum preserves the original leaf count. Every optimal display of this \(E\) has an additive root and admits no even–even top partition by the preceding descent. Flatten the top additions. An even summand would give an even–even partition. Four or more odd summands would give one by grouping two together. Thus there are exactly two odd top summands, each either one or a product with no optimal additive display.

For **every** such optimal split, with \(x\le y\) and \(t=(y-x)/2\), halving costs at most \(C(x)+C_0(t)\), since \(E/2=x+t\). The case \(t=0\) gives positive gain. Otherwise
\[
 g(E)\ge C(y)-C(t),\qquad
 C(t)\ge C(y),\qquad
 \boxed{\delta(t)-\delta(y)\ge 3\log_3(y/t)>3\log_3 2.}
\]
So every even-root first counterexample needs a specific odd–odd node where the positive half-difference costs at least as much as the larger operand. That half-difference must exceed \(\lambda\) in defect, even if the endpoint correction from the first section is unavailable. This also excludes \(t=2^a3^b\) with \(a\le17\) at the obstruction. It excludes \(t=3^b(3^m+1)\) for all \(b\ge0,m\ge1\), since its displayed defect is less than one. The requirement concerns a node inside an optimal child. Its existence alone would not imply a counterexample at a power of two.

## Moving a multiple of a factor before halving

There is also a test at the original endpoint for **any** proper displayed cofactor \(U>1\) of \(B=UV\). For \(m\ge1\) with \(mU\le d\), write \(r=d-mU\). Then \(2^k=r+U(V+m)\). Building \(V+m\) by addition and comparing with the optimal display forces
\[
 C_0(r)+C(m)\ge C(d).
\]
In particular \(d=U+1\) is impossible for \(U>1\) because \(C(d)\ge3\). If \(U,m\) are odd, \(d\) and \(V\) are even, so this rewrite has two odd summands. Whenever \(C(r)+C(m)<C(d)+s\), it gives a saving expression at the same exponent in the odd–odd family. A strict inequality against \(C(d)\) already contradicts optimality of the original display.

The factor tests hold for every permitted optimal regrouping. An outstanding case has expensive lower-side corrections or a discrepancy \(D\) above \(d\) whose correction passes the upper-side cost bound, as well as the internal nonpositive-gain obstruction. [Earlier extraction test](</workspace/Extraction and the cost of the root correction.md>) · [Earlier halving routes](</workspace/Disjoint halving routes.md>)

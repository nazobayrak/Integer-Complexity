# Where a saving formula must lose powers of three

Write $C(n)$ for integer complexity and $v(n)=v_3(n)$. Normalize optimal subtrees of value four to $2\cdot2$. At a product retain both children. At a sum $x+y\ge5$, order the values $x\le y$, record the gate, and continue into $y$. Stop at two or three. Either choice at a tie works. A recorded gate loses $d=v(y)-v(x+y)$ powers of three. If $d>0$, then $v(x)=v(x+y)$ and $3^{d+v(x)}\mid y$.

**Theorem.** If $C(2^a3^b)=2a+3b-e$ with $a+b>0$ and $e\ge1$, every normalized optimum has a recorded addition with $d\ge6$. If $a\le408$, it has one with $d\ge7$, at every ternary height $b$. These are restrictions on individual formulas and hold for either parity of $a$.

## A local test for arbitrary integers

Put $\gamma=\log_2(9/8)$ and set
$$G(n)=2\log_2 n-C(n)-\gamma v(n).$$
It vanishes at two and three and adds at an optimal product. At a recorded sum its change from the retained child is
$$G(x+y)-G(y)=\log_2 W,\qquad
W=(9/8)^d(1+x/y)^2/2^{C(x)}.$$
Summing over the retained tree gives $G(n)=\sum\log_2 W$. In particular $G(2^a3^b)=e$. This identity specializes the [retained-tree accounting](../dyadic-theory/powers-of-two.md) to a price that vanishes on both terminal atoms.

Call a gate positive when $W>1$. Its smaller operand restricts the loss it must incur.

| Smaller operand $x$ | Necessary loss $d$ at a positive gate |
|---|---:|
| $1$ | $\ge6$ |
| $2$ | $\ge12$ |
| $3$ or larger | $\ge18$ |

To prove the table, first take $d\le0$. For $x=1$ use $y\ge4$, for $x=2$ use $y\ge3$, and for $x\ge3$ use $C(x)\ge3$ and $1+x/y\le2$. Each gives $W\le1$. For $d>0$ bound the numerator of $W$ by
$$f_x(d)=(9/8)^d(1+x\,3^{-v(x)-d})^2.$$
This is a sum of three positive exponentials in $d$, hence convex. For $(x,D)=(1,5),(2,11),(3,17),(4,17)$, both $f_x(1)$ and $f_x(D)$ are at most $2^{C(x)}$, using $C(x)=x$ there. For $x\ge5$ and $d\le17$ use $4(9/8)^{17}<32\le2^{C(x)}$. This proves the table. Since $e>0$, some gate must be positive. A positive even–even root must lose at least twelve powers of three. A positive odd–odd root whose summands both exceed one must lose at least eighteen.

## Six lost powers require at least 43 distinct additions

If every positive gate has $d\le6$, the table forces $x=1$, $d=6$, $y\ge729$ at each of them. Its contribution is at most
$$P_6=\log_2\!\left((9/8)^6(730/729)^2/2\right)<1/42.$$
Thus at least $\lceil e/P_6\rceil$ such gate occurrences are required, at least 43 for a single leaf saved. The occurrences can be nested.

The ordinary defect $\delta(n)=C(n)-3\log_3 n$ gives a second count on the same tree. Its increment over $y$ is $C(x)-3\log_3(1+x/y)$. This is positive at every recorded sum by the same three small-operand cases, and terminal defects are nonnegative. Each of the specified unit gates costs at least $H=1-3\log_3(730/729)$ of defect. Writing $\epsilon=2-3\log_3 2$, we obtain
$$a\epsilon-e\ge H\lceil e/P_6\rceil.$$
In particular $a\ge409$, since $408\epsilon<1+43H$. This proves the second assertion of the theorem. Both thresholds use only integer-power comparisons. No finite equality window enters the argument.

## Locating the gate below an even or odd root

Let $N=2^k=A+B$ be an optimal additive root, $A\le B$, with saving $e\ge1$. This includes every optimum at a least failing exponent because a nontrivial product would split into two smaller powers of two. The adjusted gain that must already occur inside $B$ is exactly
$$G(B)=e+C(A)+2\log_2(B/N)-\gamma v(B).$$
Whenever this is positive, some gate inside $B$ meets the table. If $B$ is a product, at least one of its displayed factors has positive adjusted gain. This locates the required addition inside that factor. For instance, if $A\ge2$ and $A\not\equiv(-1)^k\pmod3$, then $v(B)=0$ and $B/N\ge1/2$ gives $G(B)\ge e+C(A)-2>0$. This applies to odd and even $A$.

For a dyadic exterior $A=2^h$ (including $h=0$), put $t=k-h$. Then $v(B)=0$ for odd $t$, and $v(B)=1+v_3(t/2)$ for even $t$. Indeed $B=2^h(2^t-1)$, and for even $t$ one can factor $4^{t/2}-1$. Removing a factor of three from the exponent removes one power of three because $v_3(z^2+z+1)=1$ for $z\equiv1\pmod3$. For the remaining exponent $u$ prime to three, $(4^u-1)/(4-1)\equiv u\pmod3$. For $t\ge3$, $2\log_2(1-2^{-t})>-1$. Thus odd $t\ge3$ forces a positive gate strictly inside $B$. For even $t$, absence of a positive gate inside $B$ would require
$$(9/8)^{1+v_3(t/2)}\ge 2^{e+C(A)}(1-2^{-t})^2.$$
For example, when $t\ge9$, a unit exterior would then require $2\cdot3^{11}\mid k$. Exterior two would require $2\cdot3^{17}\mid(k-1)$. The comparisons use $(1-2^{-t})^2\ge(511/512)^2$ and the exact costs one and two. Outside these congruence classes the large child must contain a positive gate.

## Consequence at exponent 141 from the inequalities alone

If 141 is the first failure, **each** normalized optimal root $A+B=2^{141}$, $A\le B$, contains a positive addition strictly inside $B$ with the following loss. The same conclusion applies to any saving optimal additive root at 141.

| Smaller root summand | Loss inside $B$ |
|---|---:|
| $A=1$ (odd–odd) | $d\ge7$ |
| $A=2$ (even–even) | $d\ge8$ |
| $A\ge3$ (either parity) | $d\ge9$ |
| $C(A)\ge7$ (either parity) | $d\ge12$ |
| $A$ an odd composite (in particular, two odd product summands) | $d\ge12$ |

Indeed $B\ge2^{140}$ and the greatest value with 265 leaves is $4\cdot3^{87}<2^{140}$ by integer break. Hence $C(A)\le15$ and $A\le243$. Now $2^{141}\equiv341\pmod{729}$, so $v(B)\le5$ and the root cannot be positive. The $a\le408$ theorem gives the first row inside $B$.

For the other rows let $c=C(A)$ and $q$ count the positive gates inside $B$, supposing each loses at most $D$ powers, with $D=7,8$ or $11$. Every such gate has $x=1$, by the local table. Its defect increment is at least $H>0.99$ and its gain at most $P_D=\log_2((9/8)^D(1+3^{-D})^2/2)$. Indeed convexity on $[6,D]$ bounds the gain by $\max(P_6,P_D)=P_D$. Since $B/N\ge1-243/2^{141}$,
$$\delta(B)=141\epsilon-e-c+3\log_3(N/B)<14.25-c,\qquad
G(B)>1+c-0.01-0.17v(B).$$
Hence $0.99q<14.25-c$, and $G(B)\le qP_D$.

* For $A=2$, $v(B)=1$, $q\le12$ and $G(B)>2.82>12P_7$.
* For $A=3$, $v(B)=0$, $q\le11$ and $G(B)>3.99>11P_8$.
* For $c\ge4$, $v(B)\le5$, $q\le10$ and $G(B)>4.14>10P_8$.
* For $c\ge7$, $q\le7$ and $G(B)>7.14>7P_{11}$.
* The smallest odd composite is $9$. Here $c=6$, $v(B)=0$, $q\le8$ and $G(B)>6.99>8P_{11}$. Every other odd composite is at least 15, above the seven-leaf maximum 12, so the preceding case applies.

Each contradicts the assumed cap on the losses. In the two-odd-products branch, the gate therefore lies in an odd factor of $B$ and its larger input is divisible by $3^{12}=531441$. The conditions leave both root parities open. [Exact comparisons](check_ternary_loss.py)

# Even complements and the cost of a division cut

Suppose \(N=2^a3^b=A+B\) is a least failing endpoint of the binary or mixed conjecture, with \(2\le A\le B\) even and saving \(e=2a+3b-C(N)>0\). For the binary conjecture take \(b=0\). Fix a common divisor \(q=2^r3^s>1\) with \(N/q>1\). Write \(x=A/q,\ y=B/q,\ T=N/q=x+y,\ w=2r+3s\), and \(C_0(0)=0,\ C_0(n)=C(n)\) for \(n>0\).

## Comparing a necessary lower bound with a constructive upper bound

The division discount is \(d_B=w+C(y)-C(B)\). Leastness at \(T\) gives \(d_B\ge e+C(A)-C(x)\). The pasted depth bound, for \(x>1\), is also valid. With \(\beta=\log_2(3)/3,\ \alpha=2\beta-1,\ \gamma=1-\log_3(2)\), it reads
\[
 d_B\ge e+[(1+\gamma\alpha)r+s\log_2 3-\gamma-\gamma\alpha a]/\beta .
\]
Indeed \(C(B)=w+C(y)-d_B\), \(B\ge N/2\), and \(C(y)\ge3\log_3 y\) give \(\log_2 A\le1+\alpha(a-r)-\beta(e-d_B)\). The preceding leastness inequality and \(C(x)\le3\log_2 x\) give \(\log_2 q\le\gamma\log_2 A-(e-d_B)/3\). Combining uses \(\gamma\beta+1/3=\beta\). The case \(x=1\) uses the first lower bound directly. The assertion \(C(A/q)=C(A)-w\) for smooth \(A\) and \(x>1\) follows if both have standard complexity. For minimality under divisibility it suffices that \(A\mid N\); smoothness alone does not ensure that hypothesis.

In an optimal tree for \(B\), form a cut by descending both children at sums and choosing one child at products. Each selected leaf has weight equal to the product of the frozen siblings along its path. The weights sum to \(B\). Retaining a subset of the selected leaves, setting the rest to zero and pruning, constructs its total weight, saving at least one leaf for each deleted selected leaf. For an empty subset omit its zero term. This follows directly by induction on the cut. [Earlier cut construction](</workspace/Spectral lifts and the cost of rounded division.md>)

Suppose disjoint groups of cut leaves have been placed in \(q\) bins of loads \(S_i\le y\). Allow \(k\) leaves to be left out. Write \(m\) for the number of selected leaves, \(n_i\) for the number in bin \(i\), and \(R_i=y-S_i\). Construct \(y\) by retaining bin \(i\) and inserting \(R_i\). Comparing with the original \(B\) gives the upper bound
\[
 d_B\le w-\max_i\{m-n_i-C_0(R_i)\}
 \le w-\frac{(q-1)m+k-\sum_i C_0(R_i)}q .
\]
Both inequalities hold for each placement. The residuals sum to the weight of the left-out leaves. Thus an exact packing, or one whose missing weights have inexpensive formulas, gives a numerical upper bound to compare with either lower bound. No divisibility of individual weights is needed.

## Using the small child to absorb the imbalance

Allow the higher capacity \(T=y+x\), and put every selected leaf in a bin. Now the corrections \(D_i=T-S_i\ge0\) satisfy \(\sum D_i=A\). Retaining just bin \(i\) in \(B\), dropping the entire \(A\) tree, and adding \(D_i\) constructs \(T\). Leastness therefore forces
\[
 C(A)+m-n_i-C_0(D_i)\le w-e\qquad\text{for every bin}.
\]
In particular
\[
 (1-1/q)m+C(A)\le w-e+\frac1q\sum_i C_0(D_i)
 \le w-e+3\log_2(1+A/q).
\]
For the last estimate use \(C_0(z)\le3\log_2(1+z)\) including \(z=0,1\), then concavity. For exact numerical exclusions use the individual inequalities and any explicit constructions of the corrections. The capacity and their total use the actual complement \(B=N-A\).

A sufficient condition to find a placement is available from the weights. Order them \(v_1\ge\cdots\ge v_m\). Place each in a currently least loaded bin. Before inserting \(v_j\), that bin has at most \(\lfloor(B-v_j-\sum_{l>j}v_l)/q\rfloor\) weight. All final loads are at most \(T\) if
\[
 (q-1)v_j-\sum_{l>j}v_l\le A+q-1\quad\text{for every }j .
\]
One may first distribute any \(q\) disjoint packets of equal total weight, one per bin, repeating as desired. This preserves equality of the initial loads, and the same condition on the remaining weights suffices. It allows very large matched weights. Failure of the sufficient condition leaves other placements available.

## A halving exclusion allowing unequal bin weights

At \(q=2\), partition a cut into a heavier group and a lighter group with weight difference \(D\le A\). It is even by parity. The repairs are \((A-D)/2\) and \((A+D)/2\). If \(h,l\) count the selected leaves of the heavy and light groups respectively, both
\[
 C_0((A-D)/2)\ge C(A)+l+e-2,\qquad
 C((A+D)/2)\ge C(A)+h+e-2
\]
are necessary. In particular an imbalance \(D=A-2t\), \(0\le t\le A/2\), is impossible if \(C_0(t)<C(A)+l+e-2\).

Here is a family with a single exceptional weight. Pair the other cut weights into \(j\) pairs of equal weight, put one of each in each group, and let the unpaired weight be \(v\le A\). Then \(l=j,\ h=j+1,\ D=v\). At \(v=A\) every such cut is excluded. At \(v=A-2>0\) the same holds, since \(A\ge4,\ C(A)\ge4,\ e\ge1\) and the heavy-bin repair costs only one. More generally, for \(t=(A-v)/2>0\), the smaller repair alone excludes the display whenever \(C(t)\le C(A)+j-2\), even at saving one. These exclusions require no displayed factor two in \(B\). The paired weights may also be replaced by equal-weight packets, with the actual deletion counts substituted.

If the heavy-bin repair \(t=(A-D)/2>0\) is smooth, write \(t=2^u3^v\) and \(\eta=2-3\log_3 2\). The displayed smooth formula gives \(C(t)\le3\log_3 t+\eta u\) for \(t>1\). Together with \(C(A)\ge3\log_3 A\), the first halving inequality forces
\[
 \eta u\ge 3\log_3(A/t)+l+e-2 .
\]
Thus whenever the lighter group contains at least one selected leaf, **every repair \(t>1\) with \(u\le17\) is excluded, regardless of its ternary exponent**. Indeed \(A/t\ge2,\ e\ge1\), and \(17\eta<3\log_3 2\) (equivalently \(3^{34}<2^{54}\)). Each additional deleted leaf raises the required lower bound on \(u\) by \(1/\eta\). The cases \(t=0,1\) follow from their actual prices. This test uses an upper bound from a positive formula for \(t\), so it does not assume the mixed conjecture even when the endpoint is pure.

The missing implication is existence of an affordable cut or a different affordable division route in every optimal tree. The lower profile bound alone supplies no such placement.

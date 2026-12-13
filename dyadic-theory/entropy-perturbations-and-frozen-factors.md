# Entropy perturbations toward a smaller power of two

Let \(C(n)\) be the least number of ones in a positive expression using addition and multiplication. The tool takes an expression tree, an exact target \(T=2^h\), a total leaf budget, and a per-replacement leaf cap. Stability here measures the change in the probability distribution on the part of the construction that survives a replacement.

## The entropy of the part that survives

Mark two disjoint subtrees and treat their values \(x,y\) as variables. In the expanded expression, each occurrence of a monomial has probability proportional to its positive numerical value. Group occurrences by which of the two marked sites they visit. The fixed context is read-once in both variables, so its value and its four unnormalized group masses are
\[
 F(x,y)=a+bx+cy+exy,\qquad (a,bx,cy,exy).
\]
All coefficients are nonnegative integers. Within each nonempty group every occurrence is reweighted by the same factor during a replacement. Thus the KL divergence on the four groups is **exactly** the KL divergence on the expanded context. Internal choices of the two replaced subtrees are integrated out. Taking logarithms to base two, this also gives
\[
 D(P\Vert P')=\log_2(T/N)-p_x\log_2(x'/x)-p_y\log_2(y'/y),
\]
where \(N=F(x,y)\), \(T=F(x',y')\), and \(p_x=x(b+ey)/N,\ p_y=y(c+ex)/N\) are the original probabilities of visiting each site.

Set \(m=b+ey,\ n=c+ex\). For changes \(u=x'-x,\ v=y'-y\), the exact endpoint test is
\[
 T-N=mu+nv+euv.
\]
When the lowest common ancestor of the sites is an addition, \(e=0\). For a product ancestor of value \(S\), let \(M\) be the multiplier from that ancestor to the root with all siblings fixed. Then \(e=mn/(MS)\). Indeed, writing \(S=LR\), the two linear coefficients are \(MR\) and \(ML\) times the derivatives within their respective children. The mixed coefficient is \(M\) times the product of those two inner derivatives. This proves the formula.

For a fixed first replacement the second change is uniquely prescribed by \((T-N-mu)/(n+eu)\). The denominator is \(c+ex'>0\). The tool checks integer divisibility and leaf costs before ranking any move. In two-site mode its weight on a legal, site-labelled move is \(p_xp_y\,2^{-D(P\Vert P')-\beta L'}\), normalized over the reported moves. Here \(L'\) is the new leaf count. The factor \(p_xp_y\) samples visits in two independent draws, which gives pairs on opposite sides of an addition positive weight. The arithmetic and the leaf counts are exact. Divergences and ranking weights are evaluated in floating point.

## Stable descent with a frozen factor

Consider \(N=d+UV\) and retain \(U\). Positive replacements reaching \(T\) satisfy
\[
 d'+Uw=T,\qquad 1\le w\le\lfloor(T-1)/U\rfloor .
\]
The old probability of taking the small branch is \(p=d/N\), and the new one is \(p'=d'/T\). The context divergence is the binary KL divergence \(D_2(p\Vert p')\). Its derivative in \(p'\) is \((p'-p)/(p'(1-p')\ln 2)\). It decreases up to \(p\) and increases thereafter. Therefore the best possible divergence is attained among the floor and ceiling of \(TV/N\) for \(w\), clipped to the positive feasible interval. This assertion precedes the cost filter. A more distant candidate can have a cheaper expression.

For \(T=N/q\), \(q=2^j\le V\), put \(V=qW+r,\ 0\le r<q\). Rounding down gives the explicit integer move
\[
 w=W,\qquad d'=(d+Ur)/q .
\]
It shifts probability mass by \(p'-p=Ur/N\). The large branch keeps the fraction \((1-p')/(1-p)=1-r/V\) of its original probability. In the binary divergence the small-branch term \(p\log_2(p/p')\) is nonpositive. Hence
\[
 D_2(p\Vert p')\le (1-p)\log_2\!\bigl(1/(1-r/V)\bigr).
\]
In particular, at halving this divergence tends to zero uniformly as the retained factor's partner \(V\) grows. One may choose \(V\) to be the larger of two factors, ensuring \(V\ge\sqrt{UV}\). This establishes that a stable arithmetic descent always exists under the displayed hypotheses. Its leaf cost is the additional condition needed for a minimality contradiction.

## An entire family excluded by the cost of the repair

Suppose \(2^k=d+UV\) is a first counterexample with optimal leaf count \(2k-s,\ s\ge1\). Take \(q=2^j\) with \(1\le j<k\). Suppose some optimal display of \(V=qW+r\) realizes the cost \(2j+C(W)+C(r)\), with \(W\ge1\) and \(1\le r<q\). If \(Ur=(q-1)d+qe\) for a positive integer \(e\), then
\[
 \boxed{C(e)\ge C(r)+s.}
\]
Indeed the prescribed correction is \(d'=d+e\). The smaller power has the expression \(2^{k-j}=UW+(d+e)\), whose cost is at most \(C(U)+C(W)+C(d)+C(e)\). The original optimal tree costs \(C(d)+C(U)+2j+C(W)+C(r)=2k-s\). Minimality at \(2^{k-j}\) gives the boxed inequality by subtraction.

There is a quantitative version when the factor hides the division. Keep \(V=qW+r\) as an arithmetic identity and set
\[
 \delta_V=2j+C(W)+C(r)-C(V),\qquad
 \delta_d=C(d)+C(e)-C(d+e).
\]
These nonnegative integers measure the extra cost of displaying the rounded factor and the saving from simplifying the new correction. Comparing \(C(U)+C(W)+C(d+e)\) with the original optimal cost \(C(U)+C(V)+C(d)\) gives the stronger necessary condition
\[
 \delta_V\ \ge\ s+C(r)-C(e)+\delta_d.
\]
In particular, if \(e=r\) the rounded display must cost at least \(s+\delta_d\) extra leaves at \(V\). This bound quantifies exactly how much hidden division would be needed to defeat this particular descent.

For halving, with \(V=2W+1\) at the displayed cost, \(U=d+2e\) requires \(C(e)\ge1+s\). In particular \(U=d+2\) is impossible for every saving \(s\ge1\). More generally \(r=e=1\) excludes \(U=(2^j-1)d+2^j\) for every eligible scale under the same display hypothesis. Being numerically equal to \(qW+r\) does not establish that hypothesis. For surviving trees the unknown quantity is the cost of the rounded factor and the new correction together. [Earlier factor-reuse bound](</workspace/Necessary conditions at the least binary counterexample.md>)

## Running the tool

    python3 entropy_perturb.py '1+3*(2*2+1)' 3 --freeze-factor left --patch-leaves 2 --budget 7

This retains \(3\) and takes \(16=1+3\cdot5\) to \(8=2+3\cdot2\). The context divergence is approximately \(0.176808\) bits, and the new expression uses seven ones. The canonical expression for \(8\) uses six. The example exercises the repair with a relaxed budget.

Use \(\texttt{--sites 2}\) without fixing a factor to check every disjoint pair of sites. The default budget for target \(2^h\) is \(2h-1\). The patch cap applies separately at each site. For every achievable pair of replacement values under the caps, the search keeps one minimum-cost representative at each site. A site may retain its value. The fixed context is literal, so operations such as multiplication by an unchanged or replacement factor of one still charge the leaves displayed in the result. A negative result exhausts only that bounded repair class. [Implementation](../packages/supplementary-scripts/entropy_perturb.py)

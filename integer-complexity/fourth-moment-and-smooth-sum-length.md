# A joint leaf-cost bound for signed moments and positive smooth sums

Let \(N(E)\) and \(L(E)\) be the value and number of leaves of a formula. Let \(T(E)\) be the fourth moment when its leaves are independently replaced by uniform signs. All logarithms below are binary. Use the weights from the earlier fourth-moment bound,
$$
 v=\frac{\log(9/8)}{\log(9/7)},\qquad u=2-3v,\qquad
 \sigma(E)=L(E)-u\log N(E)-v\log T(E).
$$
The earlier theorem gives \(\sigma\ge0\), with equality for canonical products of twos and threes. The question here is how much strict inequality is forced by the actual construction. [Fourth-moment bound](</workspace/Prime exponents and fourth moments.md:29>)

## 1. Discarded subtrees consume fourth-moment slack

Stop at values at most four. At a multiplication retain both children. At an addition \(A+B\), retain the larger operand \(B\) and charge all \(\ell=L(A)\) leaves of the smaller operand \(A\). Let \(D(E)\) be the sum of these charges. The discarded subtrees are disjoint.

**Theorem.** Every formula satisfies \(\sigma(E)\ge D(E)/3\).

The slack adds exactly at products. At a retained addition put \(x=1+A/B\) and \(z=1+(6AB+T(A))/T(B)\), using letters for both operands and their values. The exact slack increase above the retained operand is
$$
 \sigma(A+B)-\sigma(B)=\ell-u\log x-v\log z .
$$
It suffices to bound \(u\log x+v\log z\le2\ell/3\). The signed law gives
$$
 3B^2-2B\le T(B),\qquad T(A)\le A^3 .
$$
The upper estimate follows from \(|Y_A|\le A\) and \(\mathbb E Y_A^2=A\). For the lower estimate use induction. The polynomial \(g(n)=3n^2-2n\) satisfies \(g(a+b)=g(a)+6ab+g(b)\) and \(g(a)g(b)-g(ab)=6ab(a-1)(b-1)\ge0\). These are exactly the comparisons for the fourth-moment recurrences.

Since \(1/3<v<1/2\), the gain \(2\log x+v\log(z/x^3)\) is bounded by the larger endpoint of this affine function on \([1/3,1/2]\). The two endpoints are \(\log x+\frac13\log z\) and \(\frac12\log(xz)\).

* For \(A=1\) we have \(B\ge4,\ x\le5/4,\ z\le13/8\). Substitute these two upper bounds before evaluating the affine function. Since \(13/8<(5/4)^3\), the gain is at most \(2\log(5/4)<2/3\).
* For \(A=2\) we have \(B\ge3,\ x\le5/3,\ z\le65/21\). These bounds for \(z\) in the first two cases follow from \(z\le1+(A^3/B^2+6A/B)/(3-2/B)\), whose right side decreases in \(B\). Since \(65/21<(5/3)^3\), the gain is at most \(\log(5/3)+\frac13\log(65/21)<4/3\), using \((5/3)^3(65/21)<16\). Here \(\ell\ge2\).
* For \(A\ge3\), \(\ell\ge3\), \(x\le2\), and \(z\le(25+3A)/7\) by \(B\ge A\). Also \(A\le2^{\ell-1}\), by induction on sums and products of positive formulas. Thus \(z\le2^\ell\) since \(25+3\cdot2^{\ell-1}\le7\cdot2^\ell\). The gains at the two endpoints are at most \(1+\ell/3\) and \((1+\ell)/2\), both at most \(2\ell/3\).

In fact the local gain is nonnegative since both ratios are at least one. Thus the slack increase lies between one third and all of the discarded cost. Writing Z for the stopped blocks, telescoping gives the two-sided comparison
$$
 D(E)/3\ \le\ \sigma(E)-\sum_Z\sigma(Z)\ \le\ D(E).
$$
Nonnegativity on the stopped blocks proves the theorem. When every stopped block is canonical of value 2, 3, or 4, the sum over blocks vanishes. For an arbitrary displayed formula the block term is retained. The factor \(1/3\) is a proved uniform charge; optimality of this constant is not needed.

## 2. A numerical term in the same inequality

Define \(w(n)\) as the least number of **positive** terms \(2^i3^j\), \(i,j\ge0\), whose sum is \(n\). Repetitions are allowed. This is a property of the integer. For every displayed formula,
$$
 \log w(N(E))\le D(E).
$$
Indeed each stopped value is a single smooth term. At a multiplication, multiply the two expansions. At a retained addition, an expansion of the retained branch with \(t\ge1\) terms can be enlarged to at most \(t+A\le t(1+A)\) terms by appending \(A\) ones. Since \(1+A\le2^\ell\), induction proves the claim. This argument keeps the prime set fixed even if a discarded operand has arbitrarily large prime divisors.

Combining the two inequalities gives
$$
 \boxed{\ L(E)\ge u\log N(E)+v\log T(E)+\tfrac13\log w(N(E)).\ }
$$
All canonical products still attain equality. For a displayed product \(B=\prod B_i\), the same argument charges \(\frac13\sum_i\log w(B_i)\) rather than only \(\frac13\log w(B)\), by exact additivity of slack. In particular, every displayed multiplicative factor with a prime divisor greater than 3 contributes at least \(1/3\) in addition to its calibrated moment cost. This joint bound follows from the disjoint-leaf accounting; adding two independent lower bounds on the same cost would not justify it.

## 3. The arithmetic charge diverges on the larger root branch

For a fixed finite prime set \(S\), fixed number of terms \(t\), and \(\varepsilon>0\), Evertse's inequality for nondegenerate sums of \(S\)-units implies
$$
 |x_0+\cdots+x_t|\ \ge\ c_{S,t,\varepsilon}\,
       (\max_i |x_i|)^{1-\varepsilon}
$$
for nonzero rational integers supported on \(S\) with no vanishing nonempty subsum. In the usual valuation formulation, include the real place with \(S\) and take the real place alone for the estimate on the sum. The product of each summand's absolute values over the enlarged set is 1, and the field is \(\mathbb Q\). This is the fixed-parameter number-theoretic input. [Evertse's inequality as stated in Fuchs and Heintze, Theorem 5, “On the growth of multi-recurrences”](https://doi.org/10.1007/s00013-022-01775-5)

Consequently, if \(N\) is \(2,3\)-smooth, \(N\to\infty\), \(B<N\), and \(N-B\le N^{1-\delta}\) for fixed \(\delta>0\), then \(w(B)\to\infty\). Otherwise pass to a subsequence of fixed length and use \(x_0=N\) and the negatives of the smooth terms of \(B\). Positivity and \(B<N\) exclude every zero subsum. Choosing \(\varepsilon<\delta\) contradicts the gap. This is a divergence statement with no uniform rate claimed.

Now let \(N=2^k=A+B\) have an additive-root formula saving \(s=2k-L(E)>0\), with \(A\le B\). The growth estimate at the root gives \(A\le 2^{\alpha k+O(1)}\), \(\alpha=2\log_2(3)/3-1<1\). Hence \(w(B)\to\infty\) along any such unbounded family. For \(\Delta_4(B)=\log(B^3/T(B))\), the exact leaf identity is
$$
 v\Delta_4(B)=s+L(A)-2\log(N/B)+\sigma(B).
$$
In particular the joint bound yields
$$
 v\Delta_4(B)\ \ge\ s+L(A)-2\log(N/B)+\tfrac13\log w(B).
$$
The last term diverges. In the earlier notation this strengthens a constant-factor suppression to
$$
 \frac{T(B)}{B^3}=o\!\left(2^{-(s+L(A))/v}\right).
$$
The proportional error comparing the root and branch normalized fourth moments tends to zero because \(A^2\le B\) eventually and \(A/B\to0\). Thus, for example, on a growing family of saving additive roots the ratio of nonzero-sign probabilities to the canonical \(1/N\) must tend to infinity, by Cauchy–Schwarz. For a single finite counterexample only the finite inequalities apply directly. The previous additive-root amplification supplies a growing family if any pure counterexample exists. [Moment localization](</workspace/Prime exponents and fourth moments.md:62>) · [Amplification](</workspace/Additive-root amplification.md>)

## 4. How fast can slack grow without a saving?

Take \(k=2^j\) and display \(B=2^k-1=\prod_{i<j}(1+2^{2^i})\), using ordinary binary products inside the factors. It has \(2(k-1)+j\) leaves. Since \(T(B)\le B^3\) and \(u+3v=2\), its slack is at least \(j-2\). Conversely \(B\ge2^{k-1}\), and the moment of each factor is at least the moment of its binary product, namely \(2^{3\cdot 2^i}\). Hence \(T(B)\ge2^{3(k-1)}\), giving \(\sigma(B)\le j\). The branch is exactly one below a binary power, and its slack grows as \(\log_2 k+O(1)\). This precludes a general linear lower bound on slack from proximity to a binary power alone. Also \(w(B)\le k\) by the binary expansion, so the numerical charge \(\log w(B)\) itself cannot yield a linear cost at this scale.

The theorem closes one specific gap: a single formula must pay for its arithmetic sum length and signed moment in the same leaf budget. To reach the conjecture through this bound one would still need an upper bound on allowable moment suppression for a saving construction, or a stronger charge exploiting the placement of the smooth terms in the actual tree. The Fermat-product example shows why a divergent charge can coexist with a formula only logarithmically above the binary benchmark.

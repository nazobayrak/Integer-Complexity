# Rank two at even roots and the price of halving

Use the uncompressed read-once tree with one distinct variable for each occurrence of 1. A monomial is chosen at a sum from one child and at a product from both. Its occurrences are counted with multiplicity. An assignment of two-bit labels to leaves gives a monomial the sum of its labels in \(G=\mathbb F_2^2\). For \(h\in G^*\), the signed evaluation is the Fourier coefficient of this histogram at \(h\). Uniformity gives a balanced plane whenever the ordinary value is positive and divisible by four.

## Four nearly equal fibres for every tree

If a tree has value \(n=4a+r,\ 0\le r<4\), there is a leaf labelling giving fibre size \(a+1\) on exactly \(r\) labels and \(a\) elsewhere. Furthermore the \(r\) labels may be prescribed arbitrarily.

Every affine permutation of \(G\) can be applied to a subtree's monomial labels. A linear map acts on its leaves. For a translation, mark leaves by descending through both children of a sum and one child of a product. Every monomial meets the resulting cut exactly once. Add the translation vector at every marked leaf. Since \(\mathrm{AGL}(2,2)\) acts as all 24 permutations of the four labels, any surplus set of the right cardinality can be sent to any other.

The result holds at a leaf. At a sum choose the child surplus sets to overlap minimally. They are either disjoint or cover all four labels, and their combined counts differ by at most one. At a product the histograms convolve. Uniform parts contribute a constant, so it suffices to convolve two surplus indicators. An empty set gives zero. A singleton translates the other indicator. A three-element set gives a constant minus a translate of the other indicator. In the remaining case both sets have size two. Choose them to be lines of different directions. Each group element is then the sum of exactly one ordered pair from the two sets. This completes the induction.

Thus **every read-once expression whose value is divisible by four has a balanced plane**, including even–even roots. The two sign directions really are independent: a nonzero parameter giving the identity signing would evaluate to \(n>0\), whereas uniformity forces zero. For an even value congruent to two modulo four the same construction gives signed magnitudes \(0,0,2\) at the three nonidentity parameters.

## Exactly rank two can coexist with expensive halving

Take the displayed tree
\[
 E_m=1+\prod_{i=1}^m(1+1+1)=1+3^m,\qquad m\ \text{odd}.
\]
It is optimal: the growth bound \(C(n)\ge3\log_3 n\) forces \(C(3^m+1)\ge3m+1\), which the tree attains. Its binary valuation is exactly two since \(3^m\equiv3\bmod8\). Its maximum balanced rank is exactly two. A balanced rank of three would force each ternary block to have signed magnitude one at every nonidentity point, because the product cancels a single signed leaf there. On any three-dimensional sign subspace, the two sign differences between three leaves have a common nonzero kernel vector. At that vector the block has magnitude three and all other blocks have odd nonzero magnitude, a contradiction.

Here is an elementary cost estimate. Put \(\eta=2-3\log_3 2>0,\ \delta(n)=C(n)-3\log_3 n\), and let \(\sigma(n)\) denote ternary digit sum. Then
\[
 \sigma(n)\le 2^{\delta(n)/\eta}.
\]
For a proof induct on an optimal tree. Values \(1,2,3,4\) satisfy the inequality directly. At a product use submultiplicativity of digit sum and additivity of defect for an optimal displayed product. At a sum \(1+b\) with \(b\ge3\), defect exceeds that of \(b\) by at least \(1-3\log_3(4/3)=2\eta\), while digit sum increases by at most one. At a sum \(a+b\) with \(2\le a\le b,\ b\ge3\), defect exceeds \(\delta(a)+\delta(b)\) by \(3\log_3(ab/(a+b))\ge3\log_3(6/5)>\eta\). The right side therefore covers twice the product of the two child bounds, hence their sum, which bounds the digit sum of \(a+b\).

The ternary digits of \(H_m=(3^m+1)/2\) are \(m-1\) ones followed by a two. Hence
\[
 C(H_m)-C(E_m)
 \ \ge\ \eta\log_2(m+1)-1-3\log_3 2+3\log_3(1+3^{-m}).
\]
The increase is unbounded as odd \(m\) grows. The internal half-difference \(J_m=(3^m-1)/2\) consists of \(m\) ternary ones. The same estimate gives
\[
 C(J_m)-C(3^m)\ge\eta\log_2 m-3\log_3 2+3\log_3(1-3^{-m})\longrightarrow+\infty.
\]
So the compulsory expensive half-difference from the even-root descent really occurs at optimal nodes where rank two is automatic. If \(E_m\) is a displayed factor of the larger child \(U E_m\) of an even root, it also imposes \(v_2(d)=v_2(U)+2\) on the smaller summand \(d\). In particular the layer \(v_2(d)=1\) cannot contain this displayed factor for odd \(m\). For \(m>1\) these \(E_m\) are not powers of two.

## A higher-rank test when the smaller child is three

Let \(H\) be a balanced rank-three space at \(3+\prod_{i=1}^{m}F_i\), with the three represented by its optimal ternary block and each displayed factor odd and larger than one. Let \(\rho\) be the rank on \(H\) of the two sign differences of the ternary block. The small child has magnitude three at \(2^{3-\rho}-1\) nonzero points and magnitude one at all other nonzero points. At each of those exceptional points exactly one factor has magnitude three. All the other factors have magnitude one. Thus the factors partition the exceptional points among themselves.

For a factor of ordinary value \(F\), let \(j\) count its assigned points. If \(n_z\) are its eight fibre counts, Parseval gives
\[
 7+8j=\sum_{h\ne0}F(h)^2=8\sum_z n_z^2-F^2.
\]
Since \(\sum n_z^2\equiv F\bmod2\), reduction modulo 16 shows that \(j\) is odd precisely for \(F\equiv3,5\bmod8\). There are therefore at most \(2^{3-\rho}-1\) such factors.

When \(\rho=2\), **exactly one** factor is \(3\) or \(5\bmod8\), and all others are \(\pm1\bmod8\). In fact every factor has eight fibre counts differing by at most one. To see this, for \(u=F\bmod8\) the minimum possible value of \(8\sum n_z^2-F^2\) is \(u(8-u)\), attained precisely at the nearly uniform allocation. This is \(15\) for the exceptional factor and \(7\) for every other factor, agreeing with their actual energies above. At a power of two \(3+B=2^k\), \(3\) cannot divide \(B\), so the exceptional factor is at least five and every other factor at least seven. The displayed tree consequently costs at least \(3+5+6(m-1)=6m+2\) leaves by the growth bound and integrality. This restriction uses full rank of the small child's difference map; smaller \(\rho\) retains the weaker count above.

## A necessary condition on each direction of the automatic plane

Fix one sign direction on the leaves. A child is *mixed* in this direction if its monomials take both signs. Suppose no product node has two mixed children. Then the sign of each monomial is represented by the sign of its unique leaf on a single division cut. At sums combine the two child cuts. At a product freeze a sign-constant child, take a cut in the other child, and multiply its cut signs by the common sign of the frozen child. This reconstructs the original sign of every monomial. Conversely, on a product with two mixed children no cut can freeze either one and still represent that sign for all choices of monomials. The two children vary independently.

At an optimal even–even root, every division cut has at least four leaves. Both children exceed one, and in a tree without redundant multiplications by one each such child's cut must encounter an addition and reach at least two leaves. If a cut-representable direction evaluates to zero, the two sign classes have equal total value. Keep the class with fewer cut leaves and prune the other. This builds half of the endpoint and deletes at least two ones. At the first saving power that would give a saving at the preceding exponent. Consequently **each of the three nonzero directions of every balanced plane must have a product with two mixed children**.

This condition can be checked from two-bit labels. At each product let \(V_L,V_R\le G\) be the linear spans of monomial label differences in the two children. The directions witnessed by the product are precisely those outside \(V_L^\perp\cup V_R^\perp\). Their union over the products must cover the three nonzero directions. Different directions may be witnessed by the same product. A proof for the full even family still needs the complementary endpoint constraint or a cost estimate for these mixed products. [Earlier even-root descent](</workspace/Halving an even root by keeping one summand.md>) · [Earlier division-cut accounting](</workspace/Approximate division by weighted cuts.md>)

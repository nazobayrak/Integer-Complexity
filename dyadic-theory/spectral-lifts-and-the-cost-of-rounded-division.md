# Spectral lifts and the cost of rounded division

Let \(C(n)\) count the minimum ones in a positive expression. Suppose \(2^k=d+UV\) has an optimal expression of cost \(2k-s\), \(s\ge1\), at the least failing exponent. This note treats odd \(d,U,V\). The spectral results about a cut also apply to an odd factor \(V\) independently of any counterexample.

## A zero sign that pays for a repair

In a displayed tree for \(V\), descend through both children at a sum and exactly one child at a product. Freeze the other multiplicative child. Continue to individual leaves of value one. The tree is a homogeneous linear form in those selected leaves. Each has a positive integer weight, the product of its frozen siblings along its path. Setting a selected leaf to zero amounts to deleting it and pruning zero branches. A nonempty retained set gives a positive expression for the sum of its weights, at a cost reduced by at least the number of selected leaves deleted. This follows inductively through both operations. [Division cuts](</workspace/Approximate division by weighted cuts.md>)

Suppose a cut has \(2h+1\) selected leaves, \(h\ge1\). Set aside one of weight \(w\). Pair the other weights as \(a_i\le b_i\), and put \(g_i=b_i-a_i\). Consider the signed discrepancy
\[
 D(\epsilon)=\sum_{i=1}^h\epsilon_i g_i,\qquad \epsilon_i\in\{-1,1\}.
\]
Picking one member of every pair and leaving its partner on the other side gives exactly this difference of sums, up to choice of orientation. A zero sign therefore gives equal sums \(W=(V-w)/2>0\). Discarding the anchor and one member of each pair produces \(W\) and deletes \(h+1\) leaves. In the optimal display of \(V\),
\[
 C(W)\le C(V)-h-1.
\]
Since \(V=2W+w\) has a positive expression of cost at most \(2+C(W)+C(w)\), this already forces \(h\le C(w)+1\) for **any optimal odd factor** with such a zero. For \(w=1,\ h=2\), both bounds coincide and prove \(C(V)=3+C((V-1)/2)\). Thus this cut certifies the exact cost of displaying the division even when the tree at \(V\) has a different outermost operation.

For the first-counterexample application the same witness constructs
\[
 2^{k-1}=UW+c,\qquad c=(d+Uw)/2.
\]
The zero implies \(V-w\) is even, so \(w\) and \(c\) have the required parity and integrality, respectively. Keeping \(U\) and using the pruned expression for \(W\) costs at most \(2k-s-h-1-C(d)+C(c)\). Minimality at the preceding power forces
\[
 C(c)-C(d)\ge h+s-1.
\]
In particular, if \(Uw=d+2e,\ e\ge1\), then \(c=d+e\) and
\[
 \boxed{C(e)\ge h+s-1.}
\]
Consequently \(Uw=d+2\) and \(h\ge2\) exclude the whole candidate as soon as one such zero exists. This handles any eligible anchor weight, including cases where displaying \(V=2W+w\) costs extra. For \(h=2\), a zero exists exactly when the two pair differences are equal. Thus a cut with weights \(w,a,a+g,b,b+g\) meets the test for any \(g\ge0\). For three pairs a zero exists exactly when the largest difference is the sum of the other two. With \(w=1\), that configuration already contradicts optimality of \(V\).

## A tree bound on the support of a lift

With the anchor signed positively and the two leaves in each pair signed oppositely, the signed evaluation of \(V\) is \(w+D\). Apply the augmentation lift to the **shifted** operator \(D\) on these independent sign coordinates. This specifies which signs give a positive repair. Write \(p\) for the number of strictly positive \(g_i\). Zero differences give free coordinates. In bit coordinates \(x_i=(1-\epsilon_i)/2\), the zero signs satisfy
\[
 \sum_{i:x_i=1}g_i=\tfrac12\sum_i g_i.
\]
On the \(p\) effective coordinates this level set is an antichain. Strict inclusion strictly increases the sum.

**Permanent degree bound.** Every nonzero Boolean polynomial supported on these zero signs has degree at least \(\lceil p/2\rceil\). To prove it, take a support point and hold the free coordinates at their values there. Let \(S\) be its set of ones among the effective coordinates. On the subcube of subsets of \(S\), that point is the only support point. Its indicator there has degree \(|S|\). On the subcube of supersets of \(S\), its indicator has degree \(p-|S|\). Restriction cannot raise degree, which proves the bound. The same proof works for any prescribed level of a positive weighted sum.

Here is the connection to integral lifts. In \(R=\mathbb Z_2[(\mathbb Z/2)^h]\) let \(A\ne0\), and set \(q=\min_\epsilon v_2(A(\epsilon))\). The sign evaluations are injective after extension to \(\mathbb Q_2\), so \(q\) is finite. The leading bit function \(f(x)=2^{-q}A(1-2x)\bmod 2\) is nonzero and has Boolean degree at most \(q\). In the multilinear expansion after the substitution, a coefficient of degree \(j\) is divisible by \(2^j\). All coefficients are also divisible by \(2^q\) by Boolean Möbius inversion on the evaluation values. This proves the degree claim. If \(DA=0\), then \(f\) is supported on the zero signs and \(q\ge\lceil p/2\rceil\).

The bound is sharp for even \(p=2r\). Take strictly positive gaps equal in pairs \(g_{2i-1}=g_{2i}\). On the affine flat \(\epsilon_{2i-1}=-\epsilon_{2i}\), all terms cancel in pairs. The integral group-ring element \(\prod_i(1-X_{2i-1}X_{2i})\) evaluates to \(2^r\) on that flat and to zero elsewhere. It annihilates \(D\) and has leading degree \(r\).

**Finite-page rejection.** If a lift requires every \(D(\epsilon)A(\epsilon)\) to be divisible by \(2^{q+t}\), its leading bit is supported on \(D\equiv0\bmod 2^t\). For \(t\ge1\), suppose \(2q+1\) positive gaps can be chosen such that the sum of the largest \(q+1\) of them is strictly less than \(2^{t-1}\). At any eligible point, at least \(q+1\) of those coordinates have the same sign. Flipping any nonempty subset of those \(q+1\) changes \(D\) by a nonzero amount of magnitude less than \(2^t\). The eligible point is isolated on this subcube. Its indicator needs degree \(q+1\), so a degree-\(q\) leading bit vanishes there. This rejects the whole lift. One can use the \(2q+1\) smallest positive gaps. The argument uses the required sign congruences and is independent of how the pages are indexed.

## Which affine flats supply an integral class?

Discard zero gaps for this paragraph. On an affine flat \(x_0+H\), group indices according to the restriction to \(H\) of the coordinate character. Within each group sum the \(g_i\) with the signs at \(x_0\). The restriction of \(D\) is the Fourier expansion with exactly these signed sums as coefficients, including the constant coefficient. The flat is contained in the zero locus if and only if **each group balances separately**. This follows by character independence over \(\mathbb Q_2\).

For a flat of dimension \(r\), at least \(r\) distinct nontrivial restricted characters occur, since the coordinate restrictions span \(H^*\). Each such group requires at least two positive gaps, or at least three when all positive gaps are distinct. Thus \(p\ge2r\), strengthened to \(p\ge3r\) for pairwise distinct gaps. For a dimension measured after projection away from free coordinates this gives \(C(e)\ge2r+s-1\), respectively \(C(e)\ge3r+s-1\), under \(Uw=d+2e\). Conversely any set of disjoint balanced groups can be flipped independently, after signing the remainder to sum to zero. This constructs the affine flat directly from a partition of the actual pair differences.

An affine flat cut out by independent sign equations \(X^{u_i}=\sigma_i\) gives the integral annihilator \(\prod_i(1+\sigma_i X^{u_i})\) whenever the flat lies in the zero signs. Its character values are \(2^{\mathrm{codim}}\) on the flat and zero elsewhere. Conversely, absence of zero signs makes multiplication by \(D\) injective, by evaluation over \(\mathbb Q_2\). Thus, for example, an optimal \(V\) with anchor \(w=1\) and \(h\ge3\) has no permanent source on this cut. Large permanent classes elsewhere in the full tree can involve signs that give no such deletion.

**A Smith calculation with a leaf-cost consequence.** For two pairs with equal positive gaps, \(D=g(X+Y)\), the zero signs are \((+,-)\) and \((-,+)\). On these signs the character matrix has an odd entry, every two-row minor is even, and one minor is \(2\) up to sign. Its Smith valuations are \(0,1\). The two permanent generators in degrees \(1,2\) can be seen directly. In the basis \(1,X,Y,XY\), multiplication by \(X+Y\) has kernel with basis \(1-XY,\ X-Y\) over the 2-adic integers. Replacing the second vector by their sum gives the adapted basis
\[
 1-XY,\qquad (1+X)(1-Y).
\]
Their evaluations on the zero signs are \((2,2)\) and \((4,0)\), respectively, and they vanish off those signs. This realizes the degrees and supplies the two complementary choices of leaves. If the two gaps are unequal, the kernel has rank zero. If both are zero, its rank is four. With anchor \(w=1\), either nonzero-kernel case forces the exact cost \(C(V)=3+C((V-1)/2)\) proved above.

## A constructive way to force a zero

One can sometimes produce the lift's zero sign without any rank calculation. Divide all nonzero gaps by their gcd, obtaining positive integers \(b_i\). If all gaps are zero, any signing works. Otherwise suppose \(\sum b_i\) is even and one can mark a gap at each binary valuation \(0,1,\ldots,r-1\), \(r\ge1\). Let \(M\) be the sum of the marked gaps and \(B\) the largest unmarked gap, or zero when none remain. If
\[
 M+B<2^{r+1},
\]
there is a sign with \(D=0\). First assign each unmarked gap the sign that reduces the absolute running sum. The resulting magnitude is at most \(B\). Starting with the marked gaps positive, choose which to negate. After division by two this is a subset-sum congruence modulo \(2^r\). The initial signed total is even. A gap of valuation \(i\) toggles bit \(i\) of the subset sum while preserving its lower bits, so the marked choices solve the congruence one bit at a time. The final signed total is divisible by \(2^{r+1}\) and has magnitude at most \(M+B\). It must vanish. This supplies the actual deletion witness. For example, gaps \(g,2g,3g\) qualify for every \(g>0\).

The construction-tree question left open is whether every surviving optimal \(d+UV\) supplies a cut and an anchor for which the discrepancy vanishes **and** the resulting correction \(c=(d+Uw)/2\) is cheap. The tests above give separate ways to prove, price, or rule out that event on a specified cut. [Earlier entropy repair](</workspace/Entropy perturbations and frozen factors.md>) · [Split Bockstein construction in the transcript](</workspace/Chat transcripts.txt:14068>)

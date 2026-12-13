# Prime exponents and the fourth moment at a smooth endpoint

Three questions arose in the odd-product argument. Can a large summand be a power times a fixed factor? Can the integral prime data of the amplified product identify a saving? Can a signed geometric invariant distinguish constructions with the same integral data? The following deductions answer parts of all three. No enumeration is used.

## 1. A restriction on the exponents inside a close product

Let \(N\) run through integers supported on a fixed finite set of primes, with \(N\to\infty\). Fix an integer \(d\ge2\), a finite prime set \(S\), and \(\epsilon>0\). Suppose \(B<N\) and
$$
 0<N-B\le N^{1-1/d-\epsilon}.
$$
For all sufficiently large such \(N\), some prime \(p\notin S\) has \(v_p(B)\) **not divisible by \(d\)**. Thus prime mass outside \(S\) cannot all be supplied by perfect \(d\)-th powers. This is an asymptotic consequence of Ridout's theorem on rational approximation with restricted denominators. Its threshold is ineffective here.

**Proof.** Otherwise \(B=D y^d\), with the exponents of \(D\) between 0 and \(d-1\) and supported on \(S\). Similarly write \(N=F q^d\), with \(q\) supported on the endpoint prime set. Pass to a subsequence with \(D,F\) fixed. Then \(y/q\) approaches \(\theta=(F/D)^{1/d}\) from below, and factoring the difference of \(d\)-th powers gives
$$
 0<\theta-y/q\ll_{F,D,d}(N-B)/q^d\ll q^{-1-d\epsilon}.
$$
If \(\theta\) is rational, separation of distinct rationals gives a lower bound of order \(1/q\). If it is irrational, the restricted-denominator corollary of Ridout's theorem permits only finitely many reduced fractions with error below denominator to the power \(-1-d\epsilon/2\). Reduction preserves the permitted prime support and can only decrease the denominator. Bounded reduced denominators cannot converge strictly to \(\theta\). Both cases give a contradiction. The external theorem used here is D. Ridout, “The p-adic generalization of the Thue–Siegel–Roth theorem,” *Mathematika* 5 (1958), 40–48.

**Application to formula trees.** In a saving additive-root formula \(A+B=N=2^k,\ A\le B\), the growth bound gives \(\log_2 A\le\alpha k+O(1)\), with \(\alpha=2\log_2(3)/3-1<1/2\). Indeed \(B\ge N/2\), \(L(B)\ge3\log_3 B\), and \(L(A)\le2k-1-L(B)\). Thus the theorem applies for each fixed \(d\ge2\) along any unbounded family of such formulas. For \(d=2\), the largest prime in the squarefree part of \(B\) must escape every fixed bound. This strengthens a statement about prime mass to one about exponents modulo two. For a connected retained region the same deduction applies when the upper endpoint is smooth and the difference between it and the boundary product satisfies the displayed size hypothesis. The odd products at the ends of arbitrary halving routes need not be that close to a smooth endpoint, so that application requires separate evidence. [Root bound](</workspace/Research guide.md>) · [Halving routes](</workspace/Disjoint halving routes.md>)

## 2. Exact integral structure of the amplified factors

Fix \(X=2^k\), and write \(F_i=1+X^{2^i}\). Distinct \(F_i\) are coprime: modulo \(F_i\), every later factor is 2, and \(F_i\) is odd. For \(i\ge1\) the exponent \(k2^i\) is even, so \(F_i\) lies strictly between consecutive squares. It cannot be a perfect power with odd prime exponent either: if \(F_i=z^\ell\) for odd prime \(\ell\), the odd number \(1+z+\cdots+z^{\ell-1}>1\) would divide \(z^\ell-1=2^{k2^i}\). Hence \(F_i\) is no proper power.

Write \(\nu(n)=(v_p(n))_p\). Each such column \(\nu(F_i)\) has entries of gcd one. The columns have disjoint supports. Consequently any finite collection generates a **direct summand** of the integral prime-exponent lattice: choose Bézout coefficients on each support giving 1 on its own column and 0 on all others. The resulting map is an integral left inverse. Removing any fixed finite prime set eliminates at most finitely many of the factors from this conclusion.

At the final \(+1\) of the amplifier the prime factors of the retained product disappear together. All these independent integer coordinates can be erased by the same addition. This explains why the rank of the prime-current group or a count of independent disappearing primes cannot, by itself, charge one leaf per coordinate. The conclusion holds for an ordinary binary seed too. Everything in this paragraph depends on the numerical value of \(X\) and is identical for two different formulas of that value. The integral quotient of a specified polynomial realization in the cyclotomic chat is a different lattice and can contain torsion. [Amplifier construction](</workspace/Additive-root amplification.md>) · [Cyclotomic quotient](</workspace/Chat transcripts.txt:22840>)

## 3. A sharp fourth-moment bound on leaf cost

Replace each leaf by an independent random sign. Let \(Y_E\) be the signed value, \(N\) the positive value, \(L\) the leaf count, and \(T(E)=\mathbb E Y_E^4\). The laws are symmetric, \(\mathbb E Y_E^2=N\), and
$$
 T(AB)=T(A)T(B),\qquad T(A+B)=T(A)+6N_A N_B+T(B).
$$
These follow by independence and vanishing of odd moments. Set
$$
 v=\frac{\log(9/8)}{\log(9/7)},\qquad u=2-3v .
$$
Both are positive (in particular \((9/8)^3<(9/7)^2\)). Then every formula satisfies
$$
 \boxed{L\ \ge\ u\log_2 N+v\log_2 T(E).}
$$

**Proof.** Rotate \(AB+C\) into \(A(B+C)\). This preserves the leaf count and increases the value by \((N_A-1)N_C\). The increase in the fourth moment is
$$
 (T(A)-1)T(C)+6N_BN_C(T(A)-N_A)\ge0.
$$
Here \(T(A)\ge N_A^2\) by the second-moment identity. By commuting operands when necessary and repeating, all multiplications move above all additions. Termination follows by counting pairs consisting of an addition above a multiplication. The result is a product of sums of ones. Both terms on the right of the proposed bound increase weakly, and they are additive across products.

A sum of \(n\) leaves has fourth moment \(3n^2-2n\), obtained by retaining the even multiplicities in the fourth-power expansion. It remains to prove
$$
 (u+v)\log_2 n+v\log_2(3n-2)\le n .
$$
The left side is strictly concave on \(n\ge1\). It equals the right side at 2 and 3 by the definitions of \(u,v\). Strict concavity puts its graph below that secant line outside \([2,3]\), and there is no integer strictly between the contact points. This proves the bound. Products of binary and ternary sums attain equality. Conversely, in a formula with redundant factors of 1 removed, a rotation involving a genuine product strictly increases the positive value. Equality therefore requires a product of sums with all block sizes 2 or 3, allowing associativity and commutativity. [Rotation argument in the chats](</workspace/Chat transcripts.txt:12331>) · [Fourth moment and weight-four relations](</workspace/Chat transcripts.txt:16767>)

**Meaning for the mixed-power conjecture.** For \(N=2^a3^b\) and displayed saving \(s=2a+3b-L\), the equivalent form is
$$
 \log_2\!\frac{N^3}{T(E)}\ \ge\ b\log_2(9/7)+s/v .
$$
The first term accounts exactly for ordinary ternary atoms. In the pure case one saved leaf forces \(T(E)/N^3\le2^{-1/v}<1/4\), since \(9/7>(9/8)^2\). Cauchy–Schwarz gives \(\Pr(Y_E\ne0)\ge N^2/T(E)>4/N\), whereas the canonical binary product has nonzero probability \(1/N\). The canonical pure formula attains \(T=N^3\). The expression-code identity \(T=3N^2-2N+24B_4\) translates the same result into an upper bound on the number \(B_4\) of weight-four dual words allowed in a saving expression. The direction matters: this is an upper bound on the fourth moment of a cheap formula; it supplies no matching lower bound for a hypothetical witness.

**The geometric deficit is already inside the larger root branch.** For an additive root with \(A\le B\), let \(\Delta_4(Z)=\log_2(N_Z^3/T(Z))\). The exact identity is
$$
 \Delta_4(E)-\Delta_4(B)
 =3\log_2(1+A/B)-\log_2\left(1+\frac{T(A)+6AB}{T(B)}\right).
$$
Here \(A,B\) denote both branches and their positive values as appropriate. By the second-moment bound \(T(B)\ge B^2\), and \(T(A)\le A^3\) since every signed value has magnitude at most \(A\). If \(A^2\le B\), the second log lies between zero and \(\log_2(1+7A/B)\). Consequently \(\Delta_4(E)=\Delta_4(B)+O(A/B)\). In a growing family of saving binary additive roots the small-summand estimate in section 1 ensures this hypothesis and an exponentially small error in \(k\).

Flatten the top product of branch \(B\) into displayed factors \(B_i\) (a single factor is allowed). Then simultaneously
$$
 \sum_i\Delta_4(B_i)\ge s/v-O(A/B),\qquad
 \sum_i v_p(B_i)\not\equiv0\pmod d
 \quad\text{for some }p\notin S
$$
for sufficiently large endpoints and each fixed \(S,d\) as above. The two assertions now concern the same branch of the same formula. They do not imply that the same individual factor supplies both contributions.

## 4. What the amplifier preserves about the seed

Choose a fixed formula \(D\) for \(X-1\) and use independent copies of a seed formula \(E\) for \(X>1\) in the displayed amplifier \(\mathcal A_j=1+D\prod_{i<j}(1+E^{2^i})\), with \(m=2^j\). The positive value is \(X^m\). The recurrence for \(T\) gives the exact identity
$$
 T(\mathcal A_j)
 =1+6(X^m-1)+T(D)\prod_{i<j}\bigl(1+6X^{2^i}+T(E)^{2^i}\bigr).
$$
For every \(j\ge1\) the right side is strictly increasing in \(T(E)\) for fixed \(X,D\). Moreover
$$
 \lim_{j\to\infty}\frac{\log_2 T(\mathcal A_j)}{2^j}=\log_2 T(E).
$$
Indeed the product equals \(T(E)^{m-1}\) times a factor bounded above and below by positive constants independent of \(j\): its additional log terms are summable since \(T(E)\ge X^2>X\). The root term of order \(X^m\) has smaller exponential rate.

Thus the outer prime-exponent data are identical for two seeds of the same value, while their fourth-moment difference, if present, survives at linear scale in the log moment. The sharp leaf bound on the amplifier, divided by \(m\) and passed to the limit, gives exactly the original leaf bound on the seed. Amplification alone produces no stronger fourth-moment inequality. Any improvement has to exploit information lost in one of the two projections, for instance which attainable signed codewords arise in the particular odd subexpressions that must bear the rounding costs. [Earlier directional-moment reduction](</workspace/Additive-root amplification.md:38>)

## Remaining proof obligation

The odd-root case has particularly low robust binary valuation even when its endpoint is a large power of two. The fourth moment can distinguish signed laws with the same robust valuation and has an exact leaf price at both canonical atoms. To use it for descent one needs a complementary estimate for the two odd branches, conditional on their two half-sums both being expensive. The exact root identity \(T(U+V)=T(U)+T(V)+6UV\) specifies which quantities such a lemma must control. The prime-exponent result restricts candidates when one branch is close to the target, but currently gives no bound on its signed fourth moment. The full conjectures remain open.

# Affine chains in the integer-complexity problem

The previous framework asks whether a connected part of a formula can pay for the gain at its root. This note answers that question for two families of chains and shows why the value entering a chain matters. Here “smooth” means supported on the primes 2 and 3, including 1. A displayed cost counts all copies of 1 in a formula. For a smooth product the canonical benchmark is \(f(2^u3^v)=2u+3v\). The accounting convention \(f(1)=0\) allows a redundant multiplicative identity to be omitted. A literal 1 still costs a leaf.

## 1. A fixed number of generations cannot settle an open region

Let a chain have \(q\ge1\) steps \(x\mapsto 3x+1\), starting at a positive integer \(X\) and ending at \(N\). Its retained boundary product and accumulated additive remainder are
$$
 P=3^qX,\qquad D_q=(3^q-1)/2,\qquad N=P+D_q .
$$
Use weights from the previous certificate, or any completely additive \(f\) with \(f(2)=2,\ f(3)=3,\ f(p)\le2\log_2p\) for every prime. The regional excess is \(f(N)-f(P)-q\). It charges every new 1 and every factor 3, and leaves the cost of building \(X\) at the boundary.

**Boundary obstruction.** For every fixed \(q\), this regional excess is unbounded above even with \(N\) a pure power of two. To see this, choose any \(k\ge1\). Since \(D_q\equiv1\bmod3\) and 2 generates the units modulo \(3^{q+k}\), there are arbitrarily large exponents \(a\) satisfying
$$
 2^a\equiv D_q\pmod{3^{q+k}} .
$$
Then \(X=(2^a-D_q)/3^q\) is positive and divisible by \(3^k\). The generator assertion follows from \(v_3(4^j-1)=1+v_3(j)\), so the order of 2 modulo \(3^s\) is \(2\cdot3^{s-1}\). Put \(\beta=2\log_2 3-3>0\). Each ternary factor lowers \(f(P)\) by at least \(\beta\) relative to \(2\log_2P\). Consequently
$$
 f(N)-f(P)-q
 \ \ge\ 2\log_2(N/P)+\beta(q+k)-q.
$$
Letting \(k\) grow proves the claim. This disproves the proposed nonpositive regional inequality for unrestricted input boundaries, for every fixed window length and every weight assignment in the stated envelope. The cost or structure of the input must enter a proof. The construction supplies no saving formula for that input. [Earlier regional identity](</workspace/Integer complexity framework.md>)

## 2. A gap that closes regions with smooth inputs

**Gap lemma.** If \(a\ge9\) and \(1\le H\le2a+2\), then \(2^a-H\) is not smooth. The threshold is sharp since \(2^8-13=243\). This compares numerical values, so it can be used without assumptions about the optimality of the formulas that build them.

**Proof.** Suppose \(2^a-H=2^u3^t>0\) and set \(d=a-u\). Then \(1\le d\le a,\ 0\le t\le a\) and
$$
 3^t2^{-d}=1-H/2^a.
$$
The proof uses three ranges.

1. **For \(a\ge10^{14}\)**, Matveev's real logarithmic-form estimate gives
   \(\ln|3^t2^{-d}-1|>-10^{10}(1+\ln a)\) when \(t>0\). In the two-rational-number specialization the constant before \(1+\ln a\) is at most \(1.4\cdot30^5\cdot2^{4.5}\ln2\ln3<10^9\). The linear form is nonzero by unique factorization. But \(\ln(H/2^a)\le\ln(2a+2)-a\ln2<-0.4a<-10^{10}(1+\ln a)\) throughout this range. For \(t=0\) the relative gap is already at least \(1/2\). [Matveev's paper](https://doi.org/10.1070/IM2000v064n06ABEH000314) · [Bravo and Luca, Lemma 2, equation (11)](https://doi.org/10.5486/pmd.2013.5390)
2. **For \(100\le a<10^{14}\)**, use the reduced fraction \(p/q=9881527843552324/6234549927241963\) approximating \(\theta=\log_2 3\). The checker proves \(q>10^{14}\) and \(10^{14}|\theta-p/q|<1/(2q)\) with rational intervals for \(\ln2,\ln3\). For \(0<t<10^{14}\), the integer \(dq-tp\) is nonzero, so \(|d-t\theta|>1/(2q)\). This bound also holds for \(t=0\). The relative gap instead gives \(0<d-t\theta=-\log_2(1-H/2^a)\le 4H/2^a\le8(a+1)/2^a<1/(2q)\). The last inequality holds at 100 by integer comparison and strengthens thereafter.
3. **For \(1\le a<100\)**, test each eligible \(H\) by dividing \(2^a-H>0\) by all its factors 2 and 3. The last exponent admitting a smooth value is 8. The verifier also checks the rational approximation by summing 100 terms of the positive series for \(2\operatorname{atanh}((x-1)/(x+1))\) with a geometric upper bound on the tail. [Exact verifier](../packages/supplementary-scripts/check_affine_chains.py)

## 3. A complete result for repeated ternary increments

**Theorem.** Start from smooth \(X\ge1\), take \(q\ge1\) steps \(x\mapsto3x+1\), and require a smooth endpoint. The only possibilities are
$$
 1\longrightarrow4,\qquad
 9\longrightarrow28\longrightarrow85\longrightarrow256 .
$$

Every endpoint is \(1\bmod3\), so a smooth endpoint is \(2^a\) with \(a\) even. Unrolling gives \(2^{a+1}+1=3^q(2X+1)\). For odd \(a+1\), lifting the exponent gives \(v_3(2^{a+1}+1)=1+v_3(a+1)\). Hence \(3^q\le3(a+1)\) and \(D_q\le2a+2\). The gap lemma applied to the smooth number \(3^qX=2^a-D_q\) forces \(a\le8\). Undo the last step while the current value is 1 modulo 3, and test each predecessor for smoothness. The two displayed chains exhaust the cases. The second uses \(6+3\cdot(3+1)=18\) leaves with canonical input, against the ordinary 16-leaf product for 256. The first gives the ordinary four-leaf construction after omitting multiplication by 1.

This solves the regional repayment question for repeated ternary increments with smooth input at every length. In contrast, section 1 constructs arbitrarily large positive regional excesses at the same length with unrestricted inputs.

## 4. Two increments with an arbitrary smooth multiplier

Write the chain as \(P\to P+1\to M(P+1)+1=N\), where \(P,M\) are smooth positive integers. Any smooth multiplier before the first increment has been absorbed into \(P\). The regional statement below assumes \(P+1\ge5\), the cutoff in the framework.

* If \(M\) is even, a smooth \(N\) is odd and must be a power of 3. Let \(\kappa=3/\log_2 3\). Then \(f(N)=\kappa\log_2N\), \(f(MP)\ge\kappa\log_2(MP)\), and each of the two unit additions multiplies its retained operand by at most \(5/4\). Thus \(f(N)-f(MP)\le2\kappa\log_2(5/4)<2\). The two charged leaves cover the increase.
* If \(M=3^j,\ j\ge1\), the smooth endpoint is \(2^a\) and \(M\mid 2^a-1\), so \(a\) is even and \(M\le3a/2\) by \(v_3(2^a-1)=1+v_3(a/2)\). The smooth number \(MP=2^a-(M+1)\) lies in the interval of the gap lemma. Checking \(a\le8\) gives exactly \((P,M,N)=(4,3,16),(6,9,64)\). Each costs one leaf more than the binary benchmark with canonical inputs.
* If \(M=1\), then \(N=P+2\). If the ternary exponent does not decrease, \(f(N)-f(P)\le2\log_2(N/P)<2\) for \(P\ge4\). If it decreases, divide \(N,P\) by their gcd. The resulting coprime smooth numerator and denominator must be \(2^d,3^t\), with \(d,t\ge1\). Their difference divides 2 and is odd, hence is 1. Since \(3^t+1\) is 2 or 4 modulo 8, the only possibility is \(4/3\), with weight change 1.

In all three cases the two unit corrections cover the regional weight increase. The bound is \(f(N)-f(MP)-2\le0\). This is a statement about canonical boundary weights. A region fed by a cheaper-than-canonical input requires accounting for that saving separately.

## 5. What changes when the multipliers vary freely?

With multipliers \(3^r\) and corrections drawn from the ternary digits 1 and 2, the same question becomes a digit-sum problem. This is an exact test for the displayed constructions. Write \(\sigma_3(n)\) for the ternary digit sum. For \(a\ge2\) let \(m=\lfloor\log_3(2^a)\rfloor\) and \(c\in\{1,2\}\) be the leading digit. Reading the ternary digits of \(2^a\) from the left gives a legal formula of cost
$$
 L_{\rm ternary}=3m+\sigma_3(2^a)-\mathbf1_{c=1}.
$$
A shift costs three leaves, and appending 1 or 2 costs one or two leaves respectively. When the leading digit is 1, the first shift can start with 3 directly. Thus the pure conjecture would imply the explicit lower bound
$$
 \sigma_3(2^a)\ \ge\ 2a-3\lfloor a\log_3 2\rfloor+\mathbf1_{c=1}
 \ \ge\ (2-3\log_3 2)a .
$$
The last coefficient is about 0.10721. A violation of the first inequality would immediately give an explicit counterexample to the conjecture. A proof of that inequality alone would exclude the ordinary ternary construction.

**Stronger test with a smooth prefix.** Choose a proper cut after any \(d\ge1\) low-order positions, writing \(2^a=3^dQ+R\), \(0\le R<3^d\), \(Q=2^u3^v\ge1\). Start with the canonical prefix and append those positions. Its cost is exactly \(2u+3v+3d+\sigma_3(R)\), including \(Q=1\) with the same first-shift convention. This construction saves a leaf exactly when
$$
 \sigma_3(R)<2(a-u)-3(v+d).
$$
This criterion allows every zero run to be compressed into multiplication by a power of three. It does not model regrouping several nonzero digits into a separately factored coefficient.

The exact search tested every such cut for \(1\le a\le2048\), **4,586 admissible cuts** in total. None saved a leaf. The only tie among proper cuts was \(4=3+1\). These tests also cover every \(2^a3^b\) in this grammar for those \(a\) and arbitrary \(b\). A cut through the appended \(b\) zero digits yields the canonical benchmark. A cut reaching beyond them is exactly a pure-power cut with \(3b\) extra leaves. [Search and verifier](../packages/supplementary-scripts/check_affine_chains.py)

## 6. An exact test on the nonsmooth boundary of a least counterexample

Suppose a least pure counterexample \(2^a\) had an optimal formula ending in at least two consecutive steps \(x\mapsto3x+1\). Let \(Y\) be the input to its last two steps. Then
$$
 2^a=9Y+4=4(9z+1),\qquad Y=4z,\qquad z=(2^{a-2}-1)/9 .
$$
Here \(a>2\), and integrality forces \(a\equiv2\bmod6\) because the order of 2 modulo 9 is 6. The original suffix costs \(C(4z)+8\). The refactored expression costs at most \(C(z)+11\), counting four leaves for the factor 4, six for the factor 9, and one for the final increment. Any formula for a least counterexample with a nontrivial multiplicative root costs at least \(2a\). Thus the refactored display must cost strictly more than the optimal additive-root formula. This forces
$$
 C(4z)-C(z)\le2 .
$$
By writing this as the sum of the two successive doubling differences, at least one of \(C(2z)-C(z)\) and \(C(4z)-C(2z)\) is at most 1. This strengthens the search specification for the open-boundary case: the starting integer belongs to an explicit arithmetic sequence, and at least one of two specified doublings must cost at most one extra leaf. It is an exclusion test for an optimal suffix. It does not assume complexity increases monotonically under doubling.

More generally, for a given even \(a\) there are only \(1\le q\le1+v_3(a+1)\) possible lengths of a repeated ternary suffix, even with unrestricted inputs. Each specifies exactly one candidate \(X=(2^a-D_q)/3^q\) when it is positive. This follows from the valuation used in section 3. The infinitely many apparent gains in section 1 must still satisfy these tests before they could participate in a least counterexample.

## Where the next proof has to improve

The smooth-boundary condition closes specific regions rigorously. Fixed-depth tracing without control of the input fails even on the simplest affine chain. For a nonsmooth input \(X\), a sufficient next estimate would compare its actual displayed cost minus \(f(X)\) to the positive regional excess of the chain it feeds. This comparison would charge the cost of producing its denominator at the place where that cost was incurred.

For variable ternary shifts with smooth inputs, the suffix inequality above is a separate, directly falsifiable target. The repeated-step classification handles a restricted digit pattern, and the computation exhausts finite exponents in the specified grammar. Neither provides the required uniform digit bound or controls unrestricted expression trees. No assertion of publication priority is made.

# What the finite evidence adds to the first-counterexample proof

**Historical certificate analysis, not the current frontier.** The cited unrestricted search through exponent 126 leaves 127 as its first candidate. The [canonical pure-power status](../dyadic-certificates/README.md) records the later extensions and remaining obligations; use that page for the current repository frontier. The analysis below retains its original cutoff for reproducibility and uses the archived records and symbolic deductions. No search was rerun.

## Three different ranges

| Record | Scope | What can be carried into the proof |
|---|---|---|
| [Old recursive run](https://drive.google.com/file/d/1pe3vrVd2fU5DNMjrFpB2d93cITdX6nEI/view?usp=drivesdk) | All pure exponents 1 through 70 | The chat reports 349,475 cached decision states. I found the description but no matching state archive or original verifier for that run. |
| [Qizheng He, *Improved Algorithms for Integer Complexity*, Appendix A.1](https://arxiv.org/abs/2308.10301v2) | All pure exponents through 126, and a separate search of \(2^i+1\) through \(i=121\) | Taking the reported results as input, the first failure has \(k\ge127\). The second search excludes a displayed product family below. |
| [Ternary prefix checker](../packages/supplementary-scripts/check_affine_chains.py) | Exponents through 2,048 within a particular grammar | The [notes](affine-chains-and-ternary-digits.md) report 4,586 admissible cuts. Start with a canonical \(2^u3^v\) prefix and append the remaining ternary digits. No saving was found. General formula trees are outside this test. |

The proposed extension through binary exponent 70 **uniformly in the ternary exponent** was a different claim. The old pure-power run does not establish it.

## What a replayable negative certificate would contain

For each query \((n,L)\) the claim is \(C(n)>L\). A verifier can discharge it if the maximum value with \(L\) leaves is below \(n\), or by checking every feasible last operation. For each sum or nontrivial product \(n=x\circ y\) and each budget split \(i,L-i\), at least one of \((x,i),(y,L-i)\) must have a negative certificate. Treat \(n=1\) and nonpositive budgets directly. Multiplication by one is redundant. Induction on the budget proves soundness. An archive can share repeated subclaims, but needs verifiable coverage of the divisors and additive ranges. A count of cached states does not give that coverage.

For a first failure the product root is excluded by induction. Thus after establishing the previous exponents it suffices to certify
\[
C(2^k-A)>2k-1-C(A)
\]
for all admissible smaller summands \(A\), with their own costs justified. This is the link between a finite certificate and the minimality proof.

## A second, unrelated cutoff of 2,048

The [prime price verifier](../packages/supplementary-scripts/check_prime_certificate.py) uses integer prices scaled by 128. At a retained addition \(V=A+B\), \(A\le B\), reduce \(V/B=u/y\) to lowest terms. The checker covers 637,790 coprime cases for \(5\le u\le2048\) and handles the three smaller reduced numerators separately for actual output at least five. Its largest excess is \(-31/128\) at \(735+1\).

With the [retained-tree conventions](integer-complexity-framework.md), each such addition contributes at most \(-31/128\) to the telescoping saving. If \(h\) retained additions are covered and the endpoint saves \(e\), those outside the cutoff must contribute at least \(e+31h/128\). This works for arbitrarily large exponents. At the root of a pure power the reduced numerator is already \(2^{k-v_2(A)}\). The important constraint is the total charge the other gates impose, not merely the presence of one large numerator.

The [prime-index residue checker](../packages/supplementary-scripts/prime_index_residue_certificate.py) tests a different parameter again. Its loop concerns prime divisors from 11 through 997 of a proposed repeated exponent in \((2^m+1)/3=\ell^s\). It starts with residue classes 0, 1 and 2 already removed under additional hypotheses. It cannot by itself certify every exponent up to 997.

## Consequences for the surviving classes

**The historical first candidate exponent.** Suppose \(k=127\) and \(2^{127}=A+B\) is an optimal additive split with \(A\le B\). The size bound gives \(\log_2 A<127/15+1/2<9\). Hence \(B>2^{127}-512>3^{80}\), and \(C(B)\ge241\). Since the total budget is at most 253, \(C(A)\le12\) and \(A\le3^4=81\). This applies to every optimal additive split.

The [known Mersenne prime](https://www.mersenne.org/primes/) \(2^{127}-1\) cannot be the compulsory product of class U. If there is an optimal unit split, the prime must open by addition. Its two children have opposite parity, and grouping the outer one with the odd child gives class E. Thus at 127 the priority classification leaves E with an even smaller side at most 80, or P with two odd products and \(9\le A\le81\). This argument does not certify the exponent 127.

**A family reaching 242.** Let \(k=2m\) with \(127\le k\le242\). If the root actually displays
\[
 1+(2^m-1)(2^m+1),
\]
then minimality at \(2^m\) gives \(C(2^m-1)\ge2m-1\). He's second search gives \(C(2^m+1)=2m+1\) here. The display costs at least \(1+(2m-1)+(2m+1)=4m+1\), above the standard \(4m\). This excludes the displayed split for every such \(m\), even composite \(m\). An optimal tree for the same numerical product can hide that split.

**Geometric conditions.** The [old dimension argument](https://drive.google.com/file/d/1pe3vrVd2fU5DNMjrFpB2d93cITdX6nEI/view?usp=drivesdk) targets an additive-root tree at \(k\ge127\) and claims monomial affine dimension at least \(k+7\). Its four intermediate configurations concern a low-dimensional subcase. They are not four remaining classes of first counterexamples. This addendum does not rely on that dimension claim.

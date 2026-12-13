# Repairing the quantifiers in the pure-power argument

## One witness produces additive roots at arbitrarily large scales

Let \(E\) be a formula of value \(X=2^k\) and length \(L=2k-s\), with \(s>0\). Normalize small subformulas to their canonical costs, resolving 4 as \(2\cdot2\), and remove identity factors. Use the normalized \(L,s\). Fix any formula for \(X-1\), of cost \(D\); even a sum of ones works. For \(m=2^j\), build
$$
 N_j=X^m=1+(X-1)\prod_{i=0}^{j-1}(1+X^{2^i}).
$$
Each \(X^{2^i}\) uses \(2^i\) separate copies of \(E\). The symbol \(X-1\) denotes a fixed positive integer built in the allowed grammar. The displayed length is \(1+D+(m-1)L+j\). At binary exponent \(K_j=km\) the saving is consequently
$$
 s_j=ms+L-D-1-j,\qquad s_j/K_j\longrightarrow s/k>0.
$$
In particular, a sublinear upper bound on savings for all displayed formulas of the form \(1+B=2^K\) suffices for the exact pure-power conjecture. Equivalently it suffices to show \(\liminf_{K\to\infty} C(2^K-1)/K\ge2\). Indeed, the retained product constructs \(2^{K_j}-1\) one leaf more cheaply than the displayed root, and the converse follows from \(C(2^K)\le C(2^K-1)+1\). The amplified formulas need no optimality hypothesis. A theorem restricted to optimal trees or numerically least counterexamples requires its own reduction. [Earlier Fermat construction](</workspace/Chat transcripts.txt:9052>)

## Why the directional surplus is on the required scale

For a normalized tree retain both children at a product and the larger operand \(B\) at \(A+B\). Stop at canonical binary and ternary atoms, with 4 counted as two binary atoms. Let \(U,T\) count the two kinds of retained atoms. At each retained addition put \(\rho_i=\ell_i-2\log_2(1+A_i/B_i)\), where \(\ell_i\) counts discarded leaves. Then \(K=U+T\log_2 3+\sum_i\log_2(1+A_i/B_i)\) and \(L=2U+3T+\sum_i\ell_i\). Subtraction gives
$$
 R=\sum_i\rho_i=\beta T-s,\qquad \beta=2\log_2 3-3.
$$
Each loss is nonnegative. Above the cutoff a one-leaf operand has \(B\ge4\); otherwise the cost is at least two and the logarithmic gain is at most one. Consequently \(s\log_2 3/\beta\le w=T\log_2 3\le K\). Positive saving density forces positive surplus density. In the constructed family \(w_j=(m-1)w_0+O(1)\), with \(w_0\) the seed's ternary height, because every copy of the seed is retained down to its own root. Thus a seed counterexample necessarily yields a family with \(w_j=\Theta(K_j)\). A separate small-surplus proof is unnecessary for an estimate valid on all these displayed families. [Retained loss ledger](</workspace/Chat transcripts.txt:7471>)

## A direct lower bound for the directional moment

Take the smooth prime set \(\{2,3\}\). Write \(\chi(Z)=v_2(Z)+v_3(Z)\log_2 3\). At height \(t\), stop descending a retained branch when \(\log_2 Z\le t\) or it reaches an atom. Sum \([T_Z\log_2 3-\chi(Z)]_+\) over this frontier to obtain \(Q(t)\). Here the endpoint has ternary exponent zero. Write \(M=\int_0^K Q(t)\,dt\).

The factor \(F_i=1+X^{2^i}\) contains \(2^i\) retained copies of the seed. Once \(t\ge h_i=\log_2 F_i\), it lies inside a stopped frontier node, either the factor itself or an ancestor product below the final addition. For \(t<K\) that final addition has been pruned. The distinct nodes covering these completed factors have product dividing \(N_j-1\). Their total smooth mass is at most \(\chi(2^K-1)=O(\log K)\): the number is odd, and its 3-adic valuation is zero for odd \(K\), or \(1+v_3(K/2)\) for even \(K\), by lifting the exponent. Disjoint completed factors contribute their seed atoms once each. Therefore
$$
 Q(t)\ge w_0\sum_{h_i\le t}2^i-O(\log K).
$$
Integrating and using \(k2^i\le h_i\le k2^i+1\) gives
$$
 M\ge w_0\sum_{i<j}2^i(K-h_i)-O(K\log K)
   \ge \tfrac23 w_jK-O_E(K\log K).
$$
The coefficient follows from \(\sum_{i<j}2^i=m-1\) and \(\sum_{i<j}4^i=(m^2-1)/3\). This argument needs neither a general frontier theorem nor a Diophantine error estimate. It works for any fixed normalized binary-power seed of value at least 8, including seeds with a leaf deficit instead of a saving. [Directional frontier definition](</workspace/Chat transcripts.txt:10005>)

## What is sufficient, and which extension fails?

The transcript proposed \(M\le c\,wR+o(K^2)\) for saving expressions. On a positive-saving family \(R\le\varepsilon w\), with \(\varepsilon=\beta/\log_2 3\). The preceding lower bound already gives a contradiction for \(c<2/(3\varepsilon)\), since \(w\le K\) and \(w=\Theta(K)\).

There is a stronger quantifier repair. Multiply the seed by \(r\) canonical binary atoms. Its exponent grows from \(k\) to \(k+r\), while its saving \(s\), ternary height \(w_0\), and total loss \(R_0=\beta T_0-s\) stay fixed. Amplify **after** choosing \(r\), and hold that seed fixed as \(j\to\infty\). Now \(R_j=mR_0+O_E(j+1)\) by the ledger. Dividing a proposed upper bound and the proved lower bound by \(m^2\) would force
$$
 \tfrac23 w_0(k+r)\le c\,w_0 R_0 .
$$
As \(w_0>0\), choosing \(r\) large contradicts this for **any finite universal \(c\)**. The little-oh need only hold along each fixed padded family. Its rate may depend on that family. The coefficient \(c\) must stay bounded independently of padding. Thus even this weakened upper-bound assertion on amplified positive-saving formulas would suffice for the pure conjecture.

A sign-blind version fails. Start with \(16=1+3(1+4)\), using nine leaves. It has one retained ternary atom and costs one leaf above benchmark. Pad it with canonical twos and use the same amplifier. For each fixed padding the identical argument forces the impossible inequality above as padding varies, if the upper bound is assumed for these nonsaving seeds as well. Their limiting relative overhead is \(1/(k+r)\), arbitrarily small but fixed before amplification. The directional invariant avoids the original binary-only Fermat example, yet a single ternary atom in a seed suffices to defeat an upper bound based only on proximity to benchmark. This example does not falsify the positive-saving assertion.

The unresolved part is an inequality that uses a *strict saving* or another structural property guaranteed by that saving. Proving it for the explicit test families above would suffice. The argument establishes an equivalence in difficulty, not independent evidence that such an inequality is easier than the original conjecture.

# IC 02A — filtered higher-page branch bound

## Proved
Use the exact branch recursion of spectral/12 (blob e94a5b31944ee46273b94ead6d0b66f1f628b70e). Write M=m_H0, U=m_K (unit), q=2^t, n=rank of base lattice, P=M(M+qU). For any integral matrix X let F_h(X) count finite Smith valuations strictly below h, with F_h=0 for h<=0. Infinite valuations are excluded. These cumulative Smith counts specify the higher Bockstein layers without a page-index convention.

For every integer h>=1,
|F_h(P)-F_h(M²)| <= F_(h-t)(M).
Consequently the full branch B satisfies
|F_h(B)-[(q-2)F_h(M)+n+F_h(M²)]| <= F_(h-t)(M).
This strengthens early-page stability: if the smallest finite valuation of M is s, stability extends through h<=t+s. For M=0 it holds at every h. Individual multiplicities e_j=F_(j+1)-F_j differ from the unperturbed prediction by at most F_(j+1-t)(M)+F_(j-t)(M).

Proof: over R=Z/2^h, F_h(X) is the minimum number of generators of im X, equal to the F_2 dimension of its 2-torsion. Submodules cannot require more generators than their ambient module (inclusion of 2-torsion); sums require at most the sum of generator numbers. Thus |F_h(X+Y)-F_h(X)|<=F_h(Y), using both image inclusions. Here Y=qMU; since U is invertible, its Smith valuations are precisely those of M shifted by t, including infinity. Apply the exact direct sum recursion. No nonsingularity required.

Connection to spectral/54 (blob 9f879ad8517efe2b79f0a6f708b38aeb5c9e81ad): if M is a codimension-c restriction of an ambient multiplication operator A, then its nonzero Smith depth is at most lambda_max(A)+c, and likewise M² has depth at most lambda_max(A²)+c. Thus the unperturbed prediction is constant for h>max(lambda_max(A),lambda_max(A²))+c, ignoring zero operators. This does NOT bound the depth of P: cancellation in M+qU can create arbitrarily deep factors. Example n=1, M=-q+2^L, U=1, L>t, gives valuation(P)=t+L.

## Convergence (proved conditional)
Normalize by full branch rank qn. The cumulative discrepancy from the unperturbed prediction is <= F_(h-t)(M)/(qn)<=1/q uniformly in h. Along any sequence of such branches with t tending to infinity, the normalized full Smith distribution and base distribution differ in cumulative counts by at most 2/q: the two active blocks together have size 2n. Therefore if normalized base distributions converge weakly on the compact space of nonnegative integers plus infinity (equivalently all fixed finite cumulative counts converge), full branch distributions have the same limit. For a chain of recursive branches the cumulative discrepancy is bounded by the sum of 2/2^t over the chain, by telescoping normalized counts; a vanishing sum suffices for equal limits. Neither weak convergence nor this uniform count bound proves convergence of means. Uniform integrability of finite valuation tails, with infinite factors separately tracked, is an additional sufficient hypothesis for finite-valuation mean convergence (assign infinity factors zero for that statistic). No claim that actual least counterexamples satisfy these hypotheses.

## Limited finite check
Independent modular odd-pivot elimination on 2x2 sign-algebra multiplication matrices M=[[a,b],[b,a]], U=[[c,d],[d,c]], a,b=-4..4, c=1,3, d=0,2, t=2,3,4, h=1..8: 7776 comparisons, 92 positive-bound equalities, no failures. This tests the active-sector inequality, not the full branch decomposition or restriction theorem. Replay: replay.js (Node, no dependencies).

## Open step
Can actual logarithmic branch units prevent the cancellation example, by bounding the high Smith tail of M(M+2^t U) in terms of the base expression's valuation profile? This is needed to move from cumulative counts to torsion means.

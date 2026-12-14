# IC 07C — Witness-reset ledger

Source: integer-complexity/arithmetic-structure-and-proofs-value-sensitive-defect-ledger.md, blob 82a953eb8cbd8003e7eddddef598b992b6c00fc9. Use its normalized optimal formula, tau, epsilon, g, and witness recurrences.

Theorem (proved relative to the source witness recurrences). For every normalized optimal formula T, let U be the occurrences of sums 1+S with output >=7. Define R(T)=sum over U of max(0,tau(S)-1). Then
delta(n) >= epsilon*(tau(T)+R(T)) + sum_{additions of output >=5} g(m).
In particular each such gate whose nonunit child has a product decomposition into r nonternary factors contributes at least max(0,r-1) to R. Occurrences, not distinct values, are counted.

Proof. Every subtree is optimal by replacement. Put F=delta-epsilon*tau. Products add F; stop at canonical 2,3 and literal 1 as in source. For a gate 1+S in U, write x=value(S), t=tau(S). The parent is nonternary because an optimal ternary power has only canonical ternary factors (source). Its tau is 1 by the sum recurrence. The exact increment over F(S) is 1-3log_3((x+1)/x)+epsilon*(t-1). By source, t=0 iff x is a ternary power. Consequently this increment is exactly g(x+1)+epsilon*max(0,t-1). At all other sums use the original ledger local inequalities, with no additional reset charge. Induction proves the result. Product additivity and tau>=1 for nonternary factors prove the last assertion. No double counting: each increment belongs to one gate.

Sharp example: T=1+3*(2*2), n=13, eight leaves. Maximum values with k=1,...,7 leaves are 1,2,3,4,6,9,12 by recurrence E(k)=max_{1<=i<k}{E(i)+E(k-i),E(i)E(k-i)}. Thus T is optimal. tau(S)=2, tau(T)=1, R=1, only large sum output 13. delta(13)=8-3log_3(13)=2epsilon+g(13). Original bound is smaller by epsilon. Exact exponentiated check: 3^8/13^3=(9/8)^2*3*(12/13)^3.

Compositional distinction: optimal formulas for 10 include 1+3*3 (tau=1) and 2*(2+3) (tau=2), both seven leaves, since E(6)=9. Thus at a gate 1+10 the reset term depends on the chosen child, not its value. Both resulting formulas for 11 are optimal: every split of prime 11 has sum of child complexities >=8, as verified by the recurrence C(n)=min of additive and nontrivial multiplicative splits. C(1..10)=1,2,3,4,5,5,6,6,6,7. This is not a claim that no stronger value-only global bound exists.

Scope: no exhaustive regression, no literature priority claim, no independent audit of the source's topological witness recurrence. Next: carry R as an integer budget in the q=3 smooth-core sieve and test whether forced product supports exclude architectures.

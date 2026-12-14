# Literature audit: the ternary budget band and its provenance

2026-12-14 UTC. C(n) counts literal ones in positive +/* formulas, not gates in a shared circuit.

**Finding.** A short consequence of Harry Altman's [The Integer Defect, Theorem 5.1, pp. 213–214](https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-p.pdf) recovers the project's exact mod-3 envelope for K≥6 and both exact families below. Thus the formulas and the envelope should not be pitched as new numerical results without mentioning this published implication. This is a derivation from published classification, not a claim the paper explicitly states these formulas. The project's independent residue-envelope proof provides a different, elementary route.

## Deduction and exact small-band exceptions

Write E(t) for the ordinary largest value at budget t, L(n) for the largest t with E(t)≤n, and D(n)=C(n)−L(n). For every K≥1, if n>3^K=E(3K), 3 does not divide n, and C(n)≤3K+1, then L(n)≥3K and D(n)≤1. Theorem 5.1 lists only the following relevant possibilities after eliminating multiples of 3: a pure 2-power 2^s with 1≤s≤10 and exact cost 2s; or 2^a(2^b3^j+1) with t=a+b≤2 and exact cost 2t+3j+1 (a,b,j nonnegative; b,j not both zero). The separate n=1 case is below the band. Some listed parameter choices yield multiples of 3 and are simply irrelevant.

* The t=0 case has j≤K, giving n≤3^K+1.
* If t=1, then j≤K−1 and n≤2·3^(K−1)+2≤3^K for K≥2; at K=1 it is at most 4.
* If t=2, then j≤K−2; this case is absent for K=1 and otherwise n≤4·3^(K−2)+4≤3^K.
* For pure powers, use s≤min(10, floor((3K+1)/2)). At K=1,…,6 the corresponding maxima are 4,8,32,64,256,512. At K≥7 they are at most 1024<3^K. The only powers strictly above 3^K+1 at the eligible budgets are 32 at K=3 and 256 at K=5; both really attain the bound by multiplying two-one sums.

Hence the **set** of integers n>3^K not divisible by 3 that can be made with at most 3K+1 ones is {3^K+1}, augmented by 32 for K=3 or 256 for K=5. The construction for 3^K+1 witnesses inclusion. This yields the exact largest n in the nonzero residue union for all K, and the project's residue-1 formula for K≥6.

## Two consequences, with immediate stability

1. For every k≥1, C(3^k+2)=3k+2. The number exceeds 3^k+1 and differs from both relevant exceptional powers at k=3 or 5. The construction adds two literal ones.
2. For every a,b≥2, C((1+3^a)(1+3^b))=3(a+b)+2. The target is 1 modulo 3 and exceeds 3^(a+b)+1. K=a+b≥4, and the only exception in that range is 256 for K=5; the K=5 target is 10·28=280. The product construction costs 3K+2.

In both families L(n)≥3K and C(n)=3K+2 (take K=k in case 1). Therefore D(n)≤2, and [Altman, Corollary 5.3](https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-p.pdf#page=24) then implies C(3^r n)=C(n)+3r for every r≥0, not merely eventually. The proof uses the published integer-defect cutoff; numerical equality alone does not imply stability.

Independent finite check: an exact positive-root residue-max recurrence through budget 31 yielded combined maxima at K=1,…,10 of 4,10,32,82,256,730,2188,6562,19684,59050. The exact integer sum/proper-divisor dynamic program to 280 gave C(29)=11, C(100)=14, C(245)=17, C(280)=17. These are sanity checks, not the source of the all-K claim. To replay, use the recurrence in the [project's ternary shift note](general-arithmetic-theory-ternary-shift-optimality-2026-12-14.md), maximizing over residues 1 and 2 for each budget; change the exact-integer loop bound from 29 to 280.

## Scope and adjacent literature

- [Altman–Zelinsky, Numbers with Integer Complexity Close to the Lower Bound, Theorem 1.7](https://arxiv.org/pdf/1207.4841) proves exact costs for 2^a3^j with a≤21. That mixed-power statement is distinct from the Theorem 5.1 classification used above; the latter draws on their small-real-defect classification.
- [Altman–Arias de Reyna, Stability and Self-Similarity, Corollary 5.4](https://arxiv.org/pdf/2111.00671) addresses eventually optimal degree-one shifts of the form a3^j+1 and multiplications by powers of 3. It is not, as stated, an all-exponent +2 shift or independent two-variable product theorem.
- [He, Improved Algorithms for Integer Complexity, Appendix A.1](https://arxiv.org/pdf/2308.10301) is an exact-computation benchmark for powers of two and 2^i+1 (and bounded mixed powers), not the provenance of either ternary family.
- Checked the recent [IC-09C working proof](../research-tracks/ic-09c/symbolic-envelope-IC-20B.md), the shift proof and the canonical Drive evidence register. The register is not a duplicate of these formulas; the bounded folder search did not identify an eligible source to retire. No Drive edits or removals.

Next: for three parallel ternary binomials, translate the competing lower budget into D≤2 and inspect only the part of the published low-real-defect classification needed to distinguish the structured target. The D≤1 deduction above does not establish a degree-three result.

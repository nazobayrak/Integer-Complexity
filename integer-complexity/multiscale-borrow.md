# Signed ternary borrow law with independent gaps

Fix m≥1 and coefficient bound M≥1. Let 0≤e_0<…<e_m, gaps g_i=e_{i+1}−e_i satisfying 3^{g_i}>2(M+1), and integers |a_i|≤M, a_m≥1. Let N=Σ a_i 3^{e_i}. Define b_0=0 and b_{i+1}=1 if a_i−b_i<0, otherwise 0, for i<m. Let B=Σ_{i<m} b_{i+1}g_i (total borrowed exponent length). Then

    w_3(N) = 2B + w_3(a_m−b_m)
        + Σ_{i<m, b_{i+1}=0} w_3(a_i−b_i)
        − Σ_{i<m, b_{i+1}=1} w_3(b_i−a_i−1).

Here w_3(0)=0. In particular w_3(N)=2B+O_{m,M}(1), uniformly in the gaps.

Proof. Factor out 3^{e_0}, which does not change digit sum. The mixed-radix blocks are d_i=a_i−b_i+b_{i+1}3^{g_i}, lying in [0,3^{g_i}−1]; the leading digit block a_m−b_m is nonnegative and bounded. Telescoping shows the blocks represent N/3^{e_0}. They do not overlap in ternary. A borrowed block 3^{g_i}−c has digit sum 2g_i−w_3(c−1); an unborrowed block has a bounded fixed digit sum. Summing proves the identity. The leading coefficient dominates the entire lower tail by the gap bound, so N>0 and log_3 N=e_m+O_M(1). More explicitly, with G=min g_i, lower-tail magnitude is at most M·3^{e_m}/(3^G−1)<3^{e_m}/2. Thus this estimate is uniform even when the leading block after borrow is zero. QED.

Corollary (new bounded-defect criterion for sparse multiscale sequences). For fixed m,M and the above gap condition, a family has bounded ordinary complexity defect δ(N)=C(N)−3log_3 N if and only if B is uniformly bounded. The lower bound is δ(N)≥log_2(1+B)−O_{m,M}(1), using the audited digit-sum theorem from the synthesis and the exact identity. For the upper implication, build the nonzero digit blocks in Horner order, with the intervening powers of three costing at most 3e_m in total including e_0. If B stays bounded, every borrowed block has bounded length; unborrowed and leading blocks are already bounded. There are at most m+1 blocks, so their costs are uniformly bounded. This yields C(N)≤3e_m+O(1) and hence bounded defect. More generally the same construction gives δ(N)≤O_{m,M}(1+B) by the elementary ternary Horner upper bound for each borrowed block. No logarithmic upper bound for arbitrary independently varying gaps is claimed. The lower bound also holds for stable defect, since multiplication by 3 preserves digit sum. If stable defect stays bounded then B stays bounded and ordinary defect stays bounded as well in this sparse class.

Consequence for low-defect representations: along any sequence with fixed coefficients and all gaps tending to infinity, the presence of any negative coefficient forces defect to diverge at least logarithmically in the shortest borrowed gap. More generally bounded gaps can absorb local signed coefficients into finite nonnegative blocks; only the genuinely long borrowed intervals are forbidden under bounded defect. This identifies which scales cause the obstruction, whereas fixed-polynomial degree alone does not.

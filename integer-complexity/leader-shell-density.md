# Density-one bounds from the leader-shell envelope

For a separate proof with a stronger almost-all coefficient, see the [atom series](atom-series-density.md). The shell estimates below retain their joint dependence on size and defect.

For literal-one complexity, set $\delta(n)=C(n)-3\log_3 n$. A leader has no efficient factor of three to strip. Use bins $[(k-1)\sigma,k\sigma)$, shells $(3^{m-1},3^m]$, and $\sigma=12/25$. Below, plain $C=124$ is an envelope parameter. Write $\lambda=80/31$, $\tau=11/3$ and $U_B(k,m)$ for the number of leaders in the indicated bin and shell.

**Scope.** The existing induction gives $C(n)>3.07968\log_3 n$ on a set of natural density one under the cited decomposition and estimates. The following transfer gives a stronger **conditional deduction** from the same envelope. The deduction has not had independent mathematical review. Powers of three preclude a pointwise reading.

## Transfer theorem including the critical exponent

Suppose the first two bins have finitely many leaders, and for $k\ge3$ we have
$$
U_B(k,m)\le \lambda H_k(m),\qquad H_k(m)=(Cm)^{k-2}/k^{k+1}.
$$
Off support $k-1>\tau m$ the count is zero. Let $0<\beta<1$ be fixed, $\rho=\beta\log_3(C/\beta)$. For the parameters above,
$$
\#\{2\le n\le x:C(n)\le(3+\sigma\beta)\log_3 n\}
=O_\beta(x^\rho/(\log x)^3).
$$

**Proof.** In shell $m$ an exception belongs to a bin at most $K=\lfloor\beta m\rfloor+1$. Stripping efficient threes preserves defect. Each leader in a shell $s\le m$ supplies at most one representative in shell $m$ because the shell is open on the left. The integer 1, outside these shells, can be counted separately at cost at most one extra representative. For $k\ge3$,
$$
\sum_{s=1}^m H_k(s)\le H_k(m)\left(1+\frac m{k-1}\right)
$$
by integrating the increasing power up to $m$ and keeping its last sample. For $4\le k\le K$ consecutive right sides have earlier/later ratio at most
$$
\frac32\frac{k}{Cm}\left(\frac{k}{k-1}\right)^k
\le \frac{3}{2C}(4/3)^4 < 1
$$
since $K\le m$. Thus for sufficiently large $m$ the bin sum is $O_\beta(H_K(m))$, as $m/(K-1)$ is bounded. Now
$$
H_K(m)=K^{-3}(Cm/K)^{K-2}\le K^{-3}(C/\beta)^{\beta m}.
$$
This also absorbs the constant low-bin contribution. Summing through $M=\lceil\log_3 x\rceil$ costs $O_\beta(3^{\rho M}/M^3)$ by geometric growth (split at $M/2$). This counts equality among exceptions. ∎

The function $\rho$ increases from 0 to $\log_3 C$ on $(0,1]$ by differentiation. Thus the unique $\beta_*$ with $\rho=1$ is itself admissible for density one, with $O(x/(\log x)^3)$ exceptions. Exact integer comparisons give
$16606/100000<\beta_*<16607/100000$. In particular the same inputs give **$C(n)>3.0797088\log_3 n$ almost everywhere** by taking the lower rational endpoint. The earlier $\beta=83/500$ still gives a smaller power of $x$ in its exception bound.

## Inputs to the envelope

Use [Altman–Zelinsky, Theorem 4.4](https://arxiv.org/pdf/1207.4841#page=11) and the decomposition in [Konyagin–Oganesyan v2, §3](https://arxiv.org/html/2603.20876v2#S3). The [global anchor proof](arithmetic-literature-review-density-leader-dependencies-2026-12-14.md) gives 17 low-bin leaders and at most 15 bin-three leaders for $m\ge11$. The [corrected census and M2 proof](arithmetic-literature-review-density-30747-2026-12-14.md) supplies the small shells. The replay regenerates them through $3^{10}$ and checks the base $k=3$. For the induction on $k$, retain the [case split and short-shell sums](arithmetic-literature-review-density-30723-2026-12-14.md) and [audited estimates](../research-tracks/ic-s09/density-3065-independent-audit-2026-12-14.md) with the following changes. These analytic inputs are separate from the finite replay.

## Long-shell budget at m≥(23/4)(k−2)

Write c=11264/(729C), θ=3c/2, E=6/5, H_p(m)=(Cm)^(p−2)/p^(p+1). The original proof replaces (1+1/m)^(k−2) by a bound uniform in the long regime. The new condition still gives (1+1/m)^(k−2)≤exp(4/23)<6/5. The replay verifies the last inequality by bounding the Taylor tail starting at degree four by a geometric series of ratio (4/23)/5. Also k/m≤1/3 for all k≥4 in the integer long regime (m≥12 for k=4; use (23/4)(k−2)≥3k for k≥5). The adjacent support bound c<1/8 and the cost-stratified small-addend bound are unchanged, as is the use of E in P1, P2 and M1.

Write $T_k=k/(k-2)\cdot(k/(k-1))^k$, decreasing in $k$. In units of $\lambda H_k$, use the inherited P1 allowance $20ET_k/((2-3c)C)$ and, for $k\ge6$, M1 allowance $13072Ec/((1-c)C^2)$.

### Product term P2

P2 counts products of two leaders, both bins p,q≥3, p≥q, with p+q∈{k,k+1} and shells s,t where s+t is m or m+1. It is empty at k=4. Work in the long regime m≥23(k−2)/4. Keep both bin sums separately for k=5,…,15. For each pair p,q, put d=p+q−4. Drop the support for an upper bound and replace the two shell sums by twice the m+1 sum, using monotonicity in the second shell. For f(x)=x^(p−2)(m+1−x)^(q−2), the sum on integer interior samples is ≤ integral plus maximum: shift the unit intervals toward the maximum on the increasing and decreasing parts, leaving at most one sample uncovered. The exact beta integral factor is I=(p−2)!(q−2)!/(d+1)! in units of (m+1)^(d+1); the maximum factor is J=(p−2)^(p−2)(q−2)^(q−2)/d^d in units of (m+1)^d. Normalize by λH_k. With E=6/5 (larger than exp(4/23)), the resulting per-pair allowance is bounded by

    (2 E λ k^(k+1) / (C p^(p+1) q^(q+1))) · (I + J/[23(k−2)/4])

for p+q=k+1, and by that same expression divided by C·[23(k−2)/4] for p+q=k. The bound follows by replacing every remaining negative power of m by its value at 23(k−2)/4 and (1+1/m)^(d+1) by E. No finite samples in m substitute for this uniform estimate.

For k≥16 use the previously audited Beta-plus-maximum bound 26 E λ/C, but improve its factor four in the estimate after the first P2 sum of the published §3. The contribution with lower q−1 never exceeds r_* times the higher raw envelope, including the case where the higher index falls just outside support. In fact a supported lower bin implies t≥(q−2)/τ and q≥4, so

    H_(q−1)(t)/H_q(t) = (q/(Ct))(q/(q−1))^q
                      ≤ r_* := 2τ(4/3)^4/C.

Extending the larger raw branch to all ordered p in [3,k−2], and similarly bounding both shell sums, replaces four by 2(1+r_*). The previously audited convolution constants .52 and .31 bounding the sums in source (25) and (26) are inherited here. The sole rescaling gives the tail allowance 13(1+r_*)Eλ/C. This extension uses no induction hypothesis at an unsupported point. The exact local treatment and the sharpened tail bound are both on the same P2 overcount in disjoint index ranges.

The uniform estimate uses $k/m\le1/3$ in source (26).

### Small addends and constant terms

In the long regime k≥4, m≥23(k−2)/4 (hence m≥12), the L₂ term in §3 is the part with 1≤b≤27 and the larger addend a in defect bin p≥3. As in the source, b is solid and there are at most fourteen b choices: one is 1. The exact small-complexity values 2, 3 and 4 all have optimal additive splits, so every other choice of solid b has complexity at least five.

For n=(a+b)v in the m-th shell, v≤16 and a>3^(m−1)/16−27. Therefore 3log₃(1+b/a)<1/25, since 3^11/(3^11−432) raised to the 75th power is <3. The efficient-sum defect identity and nonnegative multiplier defect give δ(a)<kσ−C(b)+1/25. This implies p≤k−2 for b=1 and p≤k−10 for every other b, including possible bin endpoints. The latter uses 5−1/25>10σ.

For a fixed v,b, the open-left, closed-right interval for a has endpoint ratio <9 (in fact <4 by the same magnitude bound). Each leader generates at most two representatives by efficient powers of three in that interval, and the leaders themselves lie in shells ≤m. Thus for each allowed p there are at most twice the cumulative leader bound, at most
`2 λ E H_p(m) m/(p−1)`.
Indeed the power sum through m is at most (m+1)^(p−1)/(p−1), and (1+1/m)^(p−1)≤exp(4/23)<E. This applies directly to both ternary-divisible and other solid addends without assuming the larger addend itself is a leader. The term at p−1 relative to p in H_p(m)/(p−1) is at most θ for p≥4 by the prior adjacent-envelope bound, with all comparison indices on support in the long regime. Summing below k−2 or k−10 costs at most θ or θ^9 times the geometric sum from k−1, respectively. Multiplying by five v choices and the relevant counts of b yields the normalized allowance
`20 E T_k θ (1+13 θ^8) / ((2−3c) C)`.
The offset from k−1 to k−10 is nine. After factoring the θ of the b=1 branch its exponent is eight. At k=4 there is no L₂ term, and other empty p ranges cost zero.

For k=4,5, the solid child b must be 1 because C(b)<kσ+3log₃2<5, and 2,3,4 all have optimal sums. Thus L1≤5·2·17=170 by the shifted shell ratio <9, as in source (28), and Q_k≤9 still, so the constant allowance at k=4 uses 179 rather than 1309. At k=5 multiply it by max H4/H5=5^6/(18·4^5 C) using m≥18. For k≥6 use the earlier coarse absolute charge (286749/(λ C²) in units of λH4), but attenuate it by H4/H6≤6^7/(23²·4^5 C²), then H6≤H_k by the on-support adjacent ratio.

In M2, let G_l be the term in the [pinned normalization](arithmetic-literature-review-density-30747-2026-12-14.md). Writing s=24/23, the bound of 4/(9C³) for G_(l+1)/G_l is enlarged by s³: the same derivation uses 96(k−3)³/(Cm)³ and m≥23(k−2)/4. The initial term G_4/H_k ≤162/C³ is enlarged by s² because it uses m^(−2). The exact revised normalized allowance is
`7290 E s² / ((2−3c) C³ (1−4s³/(9C³)))`.
No numerical samples in m replace these inequalities.

The base shell constants at k=4 and k=5 retain m≥12 and m≥18 respectively; the k≥6 attenuation H4/H6 now uses m≥23 instead of 24. The resulting long budgets are <.797 for k=4,…,15, and <.988 for every k≥16 by evaluating the decreasing indexed factors at 16 and using the uniform P2 estimate. Exact rational arithmetic verifies all margins.

## Short shells

For supported m below the new long cutoff and k≥80, the inner factor (Cm/k)3^(−m/(k−2)) exceeds 6/5 at both endpoints. At the left endpoint m=(k−1)/(11/3), use Cm/k>6 and m/(k−2)<1. At the right endpoint m=23(k−2)/4, the fourth-power comparison
`(23 C (80−2)·5)^4 > (4·80·6)^4 · 3^23`
suffices for all k≥80. Log concavity in m supplies the interval; λ(6/5)^78>80³ and (81/80)^3<6/5 propagate the whole-shell estimate. No floating comparison is used. Below k=80 the previous exact short-shell sum applies unchanged, including the cost-specific additive caps and exact beta bound for larger finite k. The replay checks 16,237 whole-shell cases and 179 exceptions, with 2,056 beta pair estimates. The largest exceptional upper sum is <.976 of its envelope at (4,8). The base counts are independently regenerated.

For clarity, in those exceptional sums use $a>3^{m-1}/16-b_{\max}$. When this ensures $3\log_3(1+b/a)<1/25$, group by exact cost $\ell=C(b)$ and cap the bin of $a$ at $\lceil(24k+2-50\ell)/24\rceil$ by the defect identity. Skip nonpositive caps and charge at most the Selfridge maximum $E(\ell)$ choices of $b$. Otherwise charge all $b\le b_{\max}$ at bin cap $k-1$. For $k\ge24$ and both product bins at least three, use the beta integral and maximum above at the actual shell $m$, rounding up each pair bound. Other products use the direct shell sums. These are upper counts of representations.

## Exact replay

Run [the Node checker](../code/leader-shell-density.js) from the repository root.

    node code/leader-shell-density.js

For $p/b$ the endpoint test compares $(Cb)^p$ with $3^b p^p$. This script checks arithmetic, the corrected census and finite induction sums. The earlier parameter runs remain available at [3.078 with the product split](https://github.com/nazobayrak/Integer-Complexity/blob/e5b780701282174ed71924991573b629bddc17d2/integer-complexity/arithmetic-literature-review-density-3078-2026-12-14.md) and [3.0792 with cost-specific addends](https://github.com/nazobayrak/Integer-Complexity/blob/e5b780701282174ed71924991573b629bddc17d2/integer-complexity/arithmetic-literature-review-density-30792-2026-12-14.md).

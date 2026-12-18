# Four-copy Smith exponents on grounded K4

One tree helper with $t$ gates is used four times. Its cancellation equations form a subdivision of $K_4$ with the complementary ports below, one internal ground for the two target digits, positive effective lengths, and fresh independent literals completing singletons. The objective is the largest Smith factor of the full system among genuinely separated modular realizations. This gives lower bounds for unrestricted four-copy constructions. The upper bounds apply only to this topology. [Adder cost](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf) and literal-one complexity have different objectives.

## Theorem and scope

Write $t=6n+S-3$. The maximum is $D=16n^3+8Sn^2+Bn+C$ in each row. The period $r$ refers to the modulus $2^r-1$. Coprime means $\gcd(r,\det W)=1$ for the candidate's cycle matrix.

| $S$ | $t$ | $n$ | Periods allowed | $(B,C)$ | Effective offsets in path order | Ground path | Sign bits |
|---|---|---|---|---|---|---|---|
| 0 | $6n-3$ | even ≥2 | coprime | (−5,1) | −1,0,0,1,1,−1 | 02 | 0010 |
| 0 | $6n-3$ | odd ≥3 | all | (−3,0) | −1,0,0,0,1,0 | 02 | 1010 |
| 1 | $6n-2$ | ≥2 | all | (−2,−1) | −1,0,1,1,0,0 | 02 | 1000 |
| 2 | $6n-1$ | odd ≥1 | all | (3,0) | 0,0,0,0,1,1 | 01 | 1100 |
| 3 | $6n$ | ≥1 | all | (10,1) | 0,0,1,1,0,1 | 02 | 0010 |
| 5 | $6n+2$ | ≥1 | all | (30,7) | 0,1,1,1,2,0 | 01 | 1000 |

The determinant upper bound for the second row applies also to even $n\ge2$ with arbitrary periods. At $n=4$ the [21-gate construction](four-copy-n4-noninvertible-exact-extremum-2026-12-14.md) attains 1012, exceeding the coprime maximum 1005. For $S=2$ the upper bound holds for **all** $n\ge1$, so the [separate even witness at $n=2$](../research-tracks/ic-s30/even-n2-witness.md) also proves the exact unrestricted-period value 198 in this model. No general attainment for even $n$ in that row or formula for $S=4$ is inferred.

## Cycle matrix and attainment

Direct paths 01,02,03,12,13,23 from smaller to larger vertex. Use respective ports $(a,b)=(2,3),(3,1),(1,2),(0,3),(2,0),(0,1)$. Put $w_e=n+A_e$ for the displayed offsets. The ground path $g$ has one extra edge and the witness grounds its first internal vertex. The subdivision has $t+4$ edges and $t+2$ vertices, leaving $t+1$ helper leaves. Each core uses three distinct ports and each ordinary internal vertex uses two distinct ports.

Let $F$ have rows $01+12-02,01+13-03,02+23-03$ in path coordinates. Let $R$ have rows $e_a-e_b$ in port coordinates. Fresh singleton variables pivot out with coefficients ±1. In the remaining connected incidence equations, eliminate leaf potentials by the unit pivots of a spanning tree rooted at ground. Summing the path differences and fixing the common shift gauge $H_3=0$ leaves precisely

$$
W=(F\,\mathrm{diag}(w)R)_{:,0..2},\qquad
W(H_0,H_1,H_2)^T=-D F_{:,g}.
$$

Indeed the rows of $F$ are the negatives or positives of the port incidence columns for vertices 3,2,1 respectively. Replacing the omitted Laplacian row by minus the sum of the others, permuting and changing signs are unimodular. Thus $W$ has the Smith factors of the reduced **dual** Laplacian, with weight $w_e$ on edge $ab$. In this orientation $\det W=D$ for the table. For deletion minors $m_1,\ldots,m_9$ in row-major order without cofactor signs, the following expressions equal 1 in row order.

$$
-2m_3+m_7+m_8,\quad -m_6-m_8,\quad -2m_5-3m_9,\quad
m_1-(8n+6)m_9,\quad 2m_5+m_9,\quad 2m_9-m_5.
$$

These identities follow by substitution (the replay interpolates the determinant and checks the minors, with $m_9=n$ in row four). Hence the residual Smith factors are $1,1,D$. Cramer's rule gives integer numerators $H_i$. For example row three gives $(4n^2+n,8n^2+3n,4n^2+4n+1,0)$, improving the [earlier family](four-copy-sharp-full-smith-constant-2026-12-14.md) in exponent by $2n$.

For step $d=H_a-H_b$ set $P_v-P_u=w_e d+D[e=g]$. Translate so $P_{u_g}+H_{a_g}=0$. Ordinary internal vertex $j$ uses $P_u+jd$, with correction $D-d$ after ground on $g$. Port $i$ adds $H_i$. Thus the target numerators are 0 and $D$. With sign bits $s_i$ (1 negative), path parity is
$(w_e+[e=g])(1+s_a+s_b)+[e=g](s_a+s_b)$ modulo two. Substitution gives zero on the three cycles in every stated parity. Propagate signs from a negative virtual ground for the subtracted digits. Both target partners are positive. Complete every singleton with a fresh opposite-sign literal in the outer sum/difference tree.

## Separation certificate

Keep one representative per intended pair by deleting incoming ports and including the outgoing target. There are 11 points and 18 progression tracks $p(n)+jd(n)$ with cubic bases and quadratic steps at most. The four shifts are pairwise distinct for $n\ge2$ by the coefficient signs of their differences in $n-2$. The direct check includes all required $n=1$ cases.

For two tracks let $e$ be their base difference and $a,b$ their signed steps, with subscripts indexing coefficients in ascending order. Equality implies two integer carries by successive reduction modulo $n$.

$$
a_0 j+b_0 k=nc_0-e_0,\quad
a_1 j+b_1 k=nc_1-e_1-c_0,\quad
a_2 j+b_2 k=-ne_3-e_2-c_1.
$$

For $S=1,3$ the indices are at most $n$, otherwise at most $n+1$. Use $h=1$ or $2$ respectively. The absolute carry bounds are $M_0=h(|a_0|+|b_0|)+|e_0|+1$ and $M_1=h(|a_1|+|b_1|)+|e_1|+M_0+1$. Equal steps use $j-k$ with its exact moving interval. The remaining nonzero columns are independent, checked by minors. Cross multiplication gives affine index numerators with constant positive denominator. Nonidentity residual equations fail beyond the absolute constant/slope ratio. Every identically consistent solution violates a moving bound beyond the reported cutoff (inclusive). Point differences use leading-term domination. The direct prefix overlaps the certified tail.

| Row | Carry choices | Identities | Tail starts | Direct $n$ | Bound on absolute numerator divided by $n^3$ for $n\ge2$ |
|---|---:|---:|---:|---|---:|
| 1 | 76625 | 187 | 17 | even 2–200 | 36.625 |
| 2 | 41913 | 387 | 14 | odd 3–201 | 35.5 |
| 3 | 39957 | 341 | 13 | 2–100 | 36.75 |
| 4 | 101697 | 467 | 20 | odd 1–199 | 51 |
| 5 | 133761 | 248 | 37 | 1–100 | 53.875 |
| 6 | 1437705 | 502 | 124 | 1–160 | 82.5 |

The last column sums absolute coefficient bounds using $1/n\le1/2$. Set $L=1000D+1$, $r=10000DL+1$. Map numerator $p$ to the nonnegative residue of $LD^{-1}p\bmod r$. A circular displacement $|s|<L$ gives $Ds-L(p-q)\equiv0\bmod r$. The displayed bounds and $D\ge 11n^3$ make its absolute value smaller than $r$. Thus $L\mid s$, forcing $s=0$ and $p=q$, already excluded. The gap dominates all $6t+4$ signed terms, including targets and completion. This realizes $1+2^L$ modulo $2^r-1$.

## A variance bound for competitive determinants

**General lemma (deduction pending independent review).** Let a connected positively weighted graph on $d+1$ vertices, $d\ge2$, have Laplacian $Q$, nonzero eigenvalues of mean $m$, and spanning-tree sum $T$. Put $U=m^d/(d+1)$ and let $P$ project off the constant vector. If $T\ge D>0$, then

$$
\|Q-mP\|_F^2 \le d(d-1)m^2\left[1-(D/U)^{2/d}\right].
$$

**Proof.** Write $V=\sum_i(\lambda_i-m)^2=\|Q-mP\|_F^2$. The arithmetic mean of the pair products $\lambda_i\lambda_j$ for $i<j$ is $m^2-V/[d(d-1)]$ by expanding the square of the eigenvalue sum. Their geometric mean is $(\prod_i\lambda_i)^{2/d}=m^2(T/U)^{2/d}$ by the matrix-tree theorem. Apply AM–GM and rearrange. ∎

Here $d=3$, $m=4n+2S/3$. Since $x^{2/3}\ge x$ on $[0,1]$, $V\le24(U-D)/m$. The two off-diagonal entries of edge $ab$ give $2(A_e-S/6)^2\le V$. This halves the former squared Frobenius allowance. For $S=0$ use the smaller even threshold for both parities. The bounds below follow by expanding $U-D$ and comparing linear polynomials for the indicated $n$.

| $S$ | $(U-D)/m$ at most | Integer offsets | Vectors of sum $S$ | Exceptions before Smith test |
|---|---:|---|---:|---|
| 0 | 5/4 | −3…3 | 9331 | all zero |
| 1 | 1 | −3…3 | 9156 | one 1, five zeros |
| 2 | 7/12 | −2…2 | 1506 | two opposite 1s, four zeros |
| 3 | 1/2 | −1…2 | 580 | none |
| 5 | 5/6 | −2…3 | 3906 | five 1s, one zero |

For each vector expand over the 16 dual spanning trees to obtain $T=16n^3+8Sn^2+B'n+C'$. The replay checks $B'\le B$ and $(B'-B)n_0+C'-C\le0$ at $n_0=2$ for $S=0,1$ and 1 otherwise, using the odd comparison for $S=0$. These imply $T\le D$ throughout except for the displayed shapes. The exponent is $T/\Delta_2$, where $\Delta_2$ is the gcd of second minors.

- At $S=0$ equal weights give $\Delta_2\ge n^2$, hence exponent at most $16n$.
- At $S=1,5$ a single edge update gives rank at most one modulo $n,n+1$ respectively. Divide $16n^3+8n^2$ by $n$, or $16n^3+40n^2+32n+8$ by $n+1$, to get bounds strictly below the corresponding $D$.
- At $S=2$ every second minor vanishes at $n=-1/2$, so the primitive factor $2n+1$ divides each over the integers. The exponent is at most $4n(2n+1)<D$.

## Even parity obstruction for S = 0

For even n, after removing the all-equal row, discard all profiles satisfying B≤−5 and 2(B+5)+C−1≤0. The remaining 36 profiles exceed the desired determinant comparison potentially and must be checked geometrically. For each, test all six possible ground paths and sixteen sign vectors; path parity is independent of ground position along that path, because each traversed edge contributes its endpoint occurrence bits and the two occurrences at ground are absent. Exactly 96 profile/ground choices admit signs at even n. Each such choice has a verified unintended collision among the **core or non-ground-path** representative tracks. This check avoids any assumption that the ground is adjacent to a core vertex: moving it along the same path only translates all core and non-ground-path coordinates together, as the two core differences still use the effective path length and the same inhomogeneous ground term. The witness equality uses fixed track indices valid for all n≥4, and is a polynomial of degree ≤3, established by exact equality at four distinct n. The start and end indices are monotone, so validity propagates. At n=2 the code separately checks each positive-weight profile and its feasible grounds. The zero-period and negative-period directions are not needed; reversing the two distinct target labels changes the nonzero spacing by sign, which leaves these coincidence equalities unchanged.

To transfer this obstruction to modular occurrences, compare the rational solution via the integer Cramer numerators. When gcd(r,det W)=1 the unique solution modulo r is exactly the corresponding numerator times the target spacing divided by det W, up to translation. A numerator equality between two distinct intended clusters remains a collision modulo r at any target spacing. No such implication is assumed in a singular system modulo r. This establishes the even upper bound in the asserted coprime-period model.

## Replay

Run [the shared checker](../code/grounded-k4.js) with Node 22+ from the repository root.

    node code/grounded-k4.js
    node code/grounded-k4.js --legacy

Both modes check the six constructions, carry certificates and determinant comparisons. The second uses the wider boxes from the [five original notes](https://github.com/nazobayrak/Integer-Complexity/tree/e5b780701282174ed71924991573b629bddc17d2/shared-circuits). Each expansion is checked against the cycle determinant at 0 and 1 to distinguish the dual edges from the primal paths. See also the [restricted next-order audit](../research-tracks/ic-s10/restricted-quadratic-bound-2026-12-14.md).

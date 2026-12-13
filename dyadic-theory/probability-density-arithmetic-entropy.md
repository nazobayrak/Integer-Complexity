# Probability, density, and arithmetic entropy in integer complexity

**Scope:** powers of two and mixed powers; fixed-budget exponent templates, conditional arithmetic precision, tree visibility, and least-counterexample restrictions.

## 0. Status and conventions

Let \(C(n)\) denote the minimum number of ones in an expression using addition and multiplication. The conjectures are \(C(2^a)=2a\) and \(C(2^a3^b)=2a+3b\), for nontrivial nonnegative exponent pairs. The project guide reports local checks through binary exponent 134 and mixed binary exponent 77 for all ternary exponents; these reports are not independently replicated here. Neither general conjecture is proved.

This note collects the probability developments from the current conversation, with proof conditions made explicit. It is a symbolic research note, not a claim of publication novelty. Earlier conversational claims of test counts were not independently substantiated and are not included as evidence. A fresh reproducible check is appended below.

Three probability spaces must not be confused:

1. Uniform allocations in a finite integer simplex, at fixed construction cost.
2. Haar-uniform arithmetic targets in \(\mathbb Z_3^\times\), equivalently limits of uniformly sampled binary exponents in growing intervals at fixed modulus.
3. The monomial law inside a single expression, used for log-value derivatives.

An event of small density in any of these spaces need not be empty. In particular, an actual first counterexample is not a random target.

## 1. Exponent templates and fixed budgets

Consider

\[
P(x_1,\ldots,x_q)=\sum_{I\subseteq[q]}c_I\prod_{i\in I}x_i,\quad c_I\in\mathbb Z_{\ge0},\qquad F(e)=P(3^{e_1},\ldots,3^{e_q}).
\]

The main retained-tree templates have positive constant and full-monomial coefficients. A fixed outer power of 3 may be treated separately; in what follows \(T\) is the target after removing any such fixed factor. Set

\[
\Omega_{S,q}=\{e\in\mathbb Z_{\ge0}^q:\sum_i e_i=S\},\qquad |\Omega_{S,q}|=\binom{S+q-1}{q-1}.
\]

If the fixed part of the expression costs \(A\) ones, every legally realized allocation has supplied cost \(A+3S\). The algebraic simplex can include allocations that are not legal at that cost (e.g. a zero exponent requiring a new singleton). Counting the entire simplex still gives an upper bound on the number of legal candidates; normalized probabilities refer to the full simplex unless explicitly specified otherwise. A target \(T=2^a3^b\) with \(A+3S<2a+3b\) is a saving witness only when its allocation is legal.

## 2. Fixed-budget transfers and finite anti-concentration

**Proposition 2.1 (quadratic transfer).** Freeze all variables except two and constrain their exponent sum to \(H\). Write the resulting polynomial as \(A_0+Bx+Cy+Dxy\). Then

\[
F(e)=K+B3^e+C3^{H-e},\quad K=A_0+D3^H.
\]

Because \(3^e\) is odd,

\[
2^a\mid F(e)\iff B3^{2e}+K3^e+C3^H\equiv0\pmod{2^a}.
\]

Exact equality to \(T\) is equivalent to the quadratic equation \(Bx^2+(K-T)x+C3^H=0\) at \(x=3^e\). If two regions are nested, one exclusive coefficient vanishes by ancestry. In the nonconstant nested case the original evaluation has a single exponential term, so the exact target and congruence can be treated by a linear polynomial, reversing \(e\) if necessary. If both exclusive coefficients vanish, the transfer is constant and no nonconstant concentration claim applies.

**Lemma 2.2 (finite polynomial congruence bound).** Let \(f\in\mathbb Z[x]\) have degree \(d\ge1\), leading coefficient of binary valuation \(\nu\), and let \(a>\nu\). Set \(m=\lceil(a-\nu)/d\rceil\). The roots of \(f(x)\equiv0\pmod{2^a}\) occupy at most \(d\) residue classes modulo \(2^m\).

*Proof.* If there were \(d+1\) such roots pairwise distinct modulo \(2^m\), Lagrange interpolation gives the leading coefficient as \(\sum_i f(x_i)/\prod_{j\ne i}(x_i-x_j)\). Each summand has valuation at least \(a-d(m-1)>\nu\), a contradiction. The argument also works over \(\mathbb Z_p\) with the corresponding valuation. □

Since the order of 3 modulo \(2^m\) is \(2^{m-2}\) for \(m\ge3\) (and is 1, 2 for \(m=1,2\)), an interval of \(L\) consecutive nonnegative exponents satisfies

\[
\Pr[2^a\mid f(3^E)]\le\min\left(1,\frac{d}{L}\left\lceil\frac{L}{\operatorname{ord}_{2^m}(3)}\right\rceil\right).
\]

**Corollary 2.3 (two candidates for long binary fibers).** Suppose \(B,C>0\), \(H\ge12\), and at least one allocation evaluates to \(2^a\). Reverse the transfer if necessary to take \(\nu=\min(v_2(B),v_2(C))\) as the leading valuation. Then

\[
2^a\ge2^\nu(3^e+3^{H-e})\ge2^{\nu+1}3^{H/2}.
\]

Thus \(a-\nu\ge1+(H/2)\log_2 3\). The resulting modulus period \(2^{\lceil(a-\nu)/2\rceil-2}\) exceeds \(H\) for \(H\ge12\). To check the inequality, the cases 12 through 15 follow by rounding; for \(H\ge16\) the continuous lower bound \(2^{-3/2}3^{H/4}\) exceeds \(H\) and its ratio to \(H\) increases. Hence at most two allocations in \([0,H]\) satisfy binary divisibility. This is conditional on the existence of an exact binary endpoint in the fiber; it is not an independent exclusion of the entire fiber.

**Proposition 2.4 (ternary cancellation points).** Assume \(K,B,C>0\). Put \(\kappa=v_3(K),\beta=v_3(B),\gamma=v_3(C)\). The valuation of \(F(e)\) equals the minimum of \(\kappa,\beta+e,\gamma+H-e\) whenever that minimum is unique. If \(3^b\mid F(e)\), either all three valuations are at least \(b\), or the minimum is repeated. The first case is the interval \(b-\beta\le e\le H+\gamma-b\), requiring \(\kappa\ge b\). There are at most two lower-envelope tie points. If the interval is empty, at most two integer allocations survive. Zero terms can be omitted, with valuation infinity. Intersect the ternary and binary restrictions directly; their independence is not assumed.

More generally, for an integral direction \(u\) with \(\sum u_i=0\), \(F(e+tu)\) is a Laurent polynomial in \(3^t\) of width \(\max_{c_I>0}\sum_{i\in I}u_i-\min_{c_I>0}\sum_{i\in I}u_i\). Shift exponents to obtain an ordinary polynomial and apply Lemma 2.2. Use a nonnegative parameter origin in the legal interval or clear any fixed ternary denominators (units modulo powers of 2).

## 3. Geometry and finite simplex density

Define \(\mu_e(I)=c_I3^{\sum_{i\in I}e_i}/F(e)\). Then

\[
\nabla\log F=(\ln3)\mathbb E_{\mu_e}[\mathbf1_I],\qquad
\nabla^2\log F=(\ln3)^2\operatorname{Cov}_{\mu_e}(\mathbf1_I).
\]

For a retained forest, the full monomial is present, as is the monomial obtained by choosing a correction at each individual region and retaining all other large branches that are still accessible. The difference from the full support is the indicator vector of that region's descendant subtree. These vectors form a triangular basis in ancestry order. Thus the support affinely spans \(\mathbb R^q\) and the Hessian is positive definite. This assumption must be checked for any other template. Freezing variables preserves strict convexity in the remaining directions.

**Theorem 3.1.** For \(q\ge2\) and affinely spanning support, every line in the simplex meets the exact level set at most twice. Freezing \(q-2\) coordinates partitions the simplex into \(\binom{S+q-2}{q-2}\) fibers. Consequently

\[
\Pr_{\Omega_{S,q}}[F(E)=T]\le\min\left(1,\frac{2(q-1)}{S+q-1}\right).
\]

**Theorem 3.2 (arithmetic boundary).** Let \(K_S=c_\varnothing+c_{[q]}3^S\), and suppose there is a positive proper nonempty monomial. If \(T\le K_S\) then equality is impossible. Otherwise set \(h=v_3(T-K_S)\). Every exact endpoint satisfies \(\min_i e_i\le h\), since every proper nonempty monomial would otherwise be divisible by \(3^{h+1}\).

The boundary layer has exact uniform probability

\[
1-\frac{\binom{S-q(h+1)+q-1}{q-1}}{\binom{S+q-1}{q-1}},
\]

with an infeasible binomial interpreted as zero. Freezing one coordinate \(e_i=j\le h\) and applying Theorem 3.1 to the rest gives, for \(q\ge3\),

\[
\#\{F(e)=T\}\le2q\sum_{j=0}^{\min(h,S)}\binom{S-j+q-3}{q-3},
\]

\[
\Pr[F(E)=T]\le\frac{2q(h+1)(q-1)(q-2)}{(S+q-1)(S+q-2)}.
\]

Cap by 1 and the preceding bound. This is \(O(S^{-2})\) for bounded \(q,h\). Recursively freeze small coordinates and recompute the constant and full terms. If the successive \(h_1,\ldots,h_{q-2}\) are uniform upper bounds across feasible branches, the number of solutions is at most \(q!\prod_j(h_j+1)\). Uniform control of these valuations is an open task, not a consequence of independence.

## 4. Target distribution and conditional arithmetic precision

The element 2 generates the units modulo \(3^m\) for every \(m\ge1\). Thus uniformly sampled exponents over expanding integer intervals induce Haar-uniform units \(U\in\mathbb Z_3^\times\) at each fixed modulus. For fixed integer \(K\) prime to 3,

\[
\Pr[v_3(U-K)\ge k]=\frac1{2\cdot3^{k-1}},\quad k\ge1,
\qquad \mathbb E[v_3(U-K)]=3/4.
\]

If 3 divides \(K\), the valuation is zero. For a finite interval of length \(L\), the same tail is bounded by \(1/(2\cdot3^{k-1})+1/L\). In particular the expectation of \(1+\min(h,S)\) is at most \(7/4+S/L\); set the truncated value to \(S\) when \(T=K\).

For a fixed template, potential saving binary exponents lie between \(\lceil(A+3S+1)/2\rceil\) and \(\lfloor S\log_2 3+\log_2P(\boldsymbol1)\rfloor\). If this interval has \(L>0\) integers, summing the truncated boundary estimates yields

\[
\Pr_{\Omega_{S,q}}[\text{any saving binary endpoint}]
\le\frac{2q(q-1)(q-2)(7L/4+S)}{(S+q-1)(S+q-2)}.
\]

Here \(q\ge3\), the support is affinely spanning, and \(L=O_P(S)\). This bound is \(O_P(S^{-1})\); if the interval is empty the probability is zero.

**Theorem 4.1 (nested congruences).** Order a fixed allocation as \(e_{i_1}\le\cdots\le e_{i_q}\). Define \(K_r\) as the sum of monomials supported entirely on the first \(r\) coordinates. Necessarily

\[
T\equiv K_r\pmod{3^{e_{i_{r+1}}}},\qquad K_{r+1}\equiv K_r\pmod{3^{e_{i_{r+1}}}}.
\]

Both follow from divisibility of every newly involved monomial. Set \(j_r=e_{i_r}\), \(\mathcal A_r=\{U\equiv K_{r-1}\pmod{3^{j_r}}\}\). For compatible unit classes with \(j_{r+1}\ge j_r\ge1\),

\[
\Pr(\mathcal A_{r+1}\mid\mathcal A_r)=3^{-(j_{r+1}-j_r)}.
\]

If the first precision is zero, its event is trivial and the first positive precision has probability \(1/(2\cdot3^{j-1})\). An incompatible or nonunit class has probability zero. Only the maximum precision is new information: multiplying unconditional probabilities at successive steps is invalid.

**Theorem 4.2 (adaptive revelation).** Let \(\mathcal F_m=\sigma(U\bmod3^m)\), \(m\ge1\). For any \(\mathcal F_m\)-measurable integer or 3-adic constant \(K\),

\[
\Pr[v_3(U-K)\ge m+k\mid\mathcal F_m]
=\mathbf1_{U\equiv K\;(3^m)}3^{-k}\quad(k\ge0).
\]

Each digit beyond the revealed ones is uniform independently of the past. The same holds at an almost surely finite stopping time \(m\ge1\) by partitioning into events specifying the stopping time and observed digits. The target-dependent choice must not look at unrevealed digits.

**Local valuation transitions.** For fixed constants \(K,K'\), write \(H=v_3(U-K)\), \(D=v_3(K'-K)\). If \(H\ne D\), then \(v_3(U-K')=\min(H,D)\). If \(H=D=h\ge1\), conditioning only on \(H=h\), the extra precision \(J=v_3(U-K')-h\) satisfies \(\Pr[J\ge k]=1/(2\cdot3^{k-1})\) for \(k\ge1\). Indeed, one of the two equally likely nonzero leading digits cancels; all later digits are uniform. Hence mean \(3/4\), variance \(15/16\). Additional conditioning can change this law and must be handled through Theorem 4.2.

## 5. Exponential target concentration and deterministic endpoint counting

**Theorem 5.1.** For fixed \(S>0,q\), each allocation requires the congruence from Theorem 4.1 at precision \(J=\max_i e_i\). Let \(Z_S\) count allocations whose congruence is satisfied by Haar target \(U\). Then

\[
\Pr[Z_S\ge1]\le\mathbb E Z_S\le\frac32\sum_{e\in\Omega_{S,q}}3^{-\max e_i}\le C_q3^{-\lceil S/q\rceil}.
\]

To prove the last bound put \(J_0=\lceil S/q\rceil\). For \(J=J_0+t\), deficits \(J-e_i\) sum to \(qJ-S\le qt+q-1\). The number of such allocations is bounded by \(\binom{qt+2q-2}{q-1}\). Therefore one may take \(C_q=(3/2)\sum_{t\ge0}\binom{qt+2q-2}{q-1}3^{-t}\), finite for fixed \(q\). No independence between allocations is required. On a finite binary-exponent interval, an extra union-bound term of at most \(|\Omega_{S,q}|/L\) arises from counting each residue class. Haar concentration cannot be used as an exclusion in a short interval without such a correction.

**Theorem 5.2 (deterministic attainable endpoints).** Let \(B_P(X)\) count distinct positive integers \(a\le X\) with \(F(e)=2^a\) for some nonnegative allocation, without fixing the budget. At cutoff \(M\ge1\), classify each coordinate as small (one of \(0,\ldots,M-1\)) or large. Every monomial involving a large coordinate vanishes modulo \(3^M\). The patterns having at least one large coordinate number \((M+1)^q-M^q\), each contributing at most one unit exponent class modulo \(2\cdot3^{M-1}\). All-small allocations have value at most \(3^{q(M-1)}P(\boldsymbol1)\). Consequently

\[
B_P(X)\le q(M-1)\log_2 3+\log_2P(\boldsymbol1)
+((M+1)^q-M^q)\left\lceil\frac{X}{2\cdot3^{M-1}}\right\rceil.
\]

For \(M=1+\lceil\log_3 X\rceil\), this is \(O_P((\log X)^{q-1})\) for fixed \(q\ge2\). For growing \(q\), the density still goes to zero for \(q\le(1-\epsilon)\log X/\log\log X\), if \(\log P(\boldsymbol1)=o(X)\). This is a per-template result, not a union bound over all possible template shapes and coefficients.

## 6. Tree-sensitive arithmetic entropy

Use a rooted forest with a local expression at each region

\[
P_v=d_v+c_v3^{e_v}\prod_{w\in\mathrm{child}(v)}P_w,\qquad c_v,d_v>0.
\]

The forest output is the product of its root values times a fixed coefficient. A fixed outer ternary factor can be removed from the endpoint or included in this coefficient. Every monomial containing a region variable contains its ancestral variables. This form is a model of the retained correction regions, not a claim about arbitrary multiaffine polynomials.

**Theorem 6.1 (ancestral saturation).** Put \(L_v=\sum_{u\preceq v}e_u\), \(T_v=\min(M,L_v)\). The residue modulo \(3^M\) depends only on the truncated labels \(T_v\). Every monomial using a saturated region has total exponent at least \(M\) and vanishes. For all remaining variables, their original exponent is the difference of the label and its parent's label (imaginary root parent has label zero). □

Thus the residue support is no larger than the number \(\Omega_{\mathcal T}(M)\) of order-preserving labelings with values from 0 through \(M\). In particular, for any chain partition of lengths \(q_i\),

\[
|\mathcal R_M(P)|\le\Omega_{\mathcal T}(M)\le\prod_i\binom{M+q_i}{q_i}.
\]

For an antichain the labeling count is \((M+1)^q\); for a chain it is \(\binom{M+q}{q}\). Define arithmetic support entropy \(H_M(P)=\log|\mathcal R_M(P)|\). This is Hartley entropy (log support size), not Shannon entropy. Haar target density is bounded by \(\exp(H_M(P))/(2\cdot3^{M-1})\), capped at 1.

**Exact residue recursion.** Let \(\mathcal R_v(m)\) be all subtree residues modulo \(3^m\) with unrestricted nonnegative exponents. Write \(\lambda_v=v_3(c_v)\). Then

\[
\mathcal R_v(m)=\{d_v\bmod3^m\}\cup\bigcup_{0\le e<m-\lambda_v}
\left\{d_v+c_v3^e\prod_w r_w\bmod3^m:r_w\in\mathcal R_w(m-e-\lambda_v)\right\}.
\]

The saturated contribution is represented by sufficiently large \(e\). All child variables are disjoint, so every listed combination is attainable. At the forest roots multiply residue sets at precision \(m\). This is an exact dynamic program for unrestricted budgets and can be refined by storing exponent-cost states. Its cardinality is bounded by replacing the union with the sum of child-set products plus 1.

**Chain threshold.** For \(q=cM+o(M)\) with fixed \(c>0\), Stirling gives

\[
\log\binom{M+q}{q}=M[(1+c)\ln(1+c)-c\ln c]+o(M).
\]

The equation \((1+c)\ln(1+c)-c\ln c=\ln3\) has the unique positive root \(c_*=0.6417941207724239\). Below this threshold the Haar target density is exponentially small in \(M\). A finite deterministic analogue follows by counting residue classes of targets in \([1,X]\): for \(M=1+\lceil\log_3 X\rceil\), each class contains at most one positive exponent, so \(B_P(X)/X\le\Omega_{\mathcal T}(M)/X\). Chain templates with \(q\le(c_*-\epsilon)\log_3 X\) have vanishing density even when coefficients vary. This improves the unrestricted pattern-count dimension regime for such narrow trees; it is not yet a theorem that optimal expressions have narrow retained forests.

## 7. Exact fixed-budget visibility distribution

For a truncated labeling \(T\), let

\[
W(T)=\sum_v(T_v-T_{\mathrm{parent}(v)}),\quad k(T)=\#\{v:T_v=M\},\quad u(T)=q-k(T).
\]

**Theorem 7.1 (fiber multiplicity).** If \(k\ge1\) and \(S\ge W\),

\[
\#\{e\in\Omega_{S,q}:T(e)=T\}=\binom{S-W+k-1}{k-1}.
\]

For \(k=0\), the count is 1 if \(S=W\), otherwise 0; for \(S<W\) it is zero. Indeed every unsaturated exponent is uniquely forced. At a first saturated node the minimum exponent is \(M-T_{\rm parent}\); descendants of saturated nodes have minimum zero. Every extra unit can be distributed freely among the saturated nodes without changing any label. Stars and bars proves the count. This also gives the exact residue probability by summing the multiplicities over compatible labelings and dividing by \(\binom{S+q-1}{q-1}\).

For fixed \(q,M\) and fixed \(T\) with \(k\ge1\),

\[
\Pr[T(E)=T]\sim\frac{(q-1)!}{(k-1)!}S^{-u}.
\]

**Definition (arithmetic visibility depth).** For fixed template, target residue \(r\), and precision \(M\), let

\[
\chi_M(P,r)=\min_{T:\,P(T)\equiv r\;(3^M),\ k(T)\ge1}u(T),
\]

where \(P(T)\) denotes the residue obtained from any exponent realization of the labels, not direct substitution of labels for variables. The minimum of the empty set is infinity. Excluding all-visible states here is important: those states cannot occur once \(S\) is large. This slightly refines the definition in the conversation.

**Theorem 7.2 (visibility asymptotics).** If \(\chi=\chi_M(P,r)<\infty\), and \(n_*\) is the number of compatible labelings with \(u=\chi\) and \(k\ge1\), then

\[
\Pr[F(E)\equiv r\pmod{3^M}]\sim n_*\frac{(q-1)!}{(q-\chi-1)!}S^{-\chi}.
\]

If \(\chi=\infty\), the event is eventually empty. The finite sum over labelings and Theorem 7.1 prove this directly. In particular the conditional distribution on compatible states converges to uniform on the \(n_*\) minimum-visibility states, and

\[
\Pr[u(T(E))\ge\chi+j\mid F(E)\equiv r\;(3^M)]=O(S^{-j})\quad(j\ge1).
\]

These are fixed-precision, fixed-template limits, not uniform in growing \(q,M\). They quantify typical allocation behavior conditioned on residues, not optimality of individual allocations.

**Further exact consequence: probability generating polynomial.** The total count of allocations at residue \(r\), as a function of budget \(S\), has generating function

\[
\sum_{S\ge0}\#\{e\in\Omega_{S,q}:F(e)\equiv r\;(3^M)\}z^S
=\sum_{T:\,P(T)=r\;(3^M)}\frac{z^{W(T)}}{(1-z)^{k(T)}}.
\]

This follows by summing the exact multiplicities. Thus for sufficiently large \(S\) the count is an exact polynomial of degree \(q-\chi-1\) if any saturated compatible state exists, with leading coefficient \(n_* /(q-\chi-1)!\). Otherwise it is eventually zero. This gives a compact representation of the whole conditional budget distribution without sampling.

## 9. Project provenance

Google Drive folder: Integer Complexity — Research and Algorithms / 05 Research notes and transcripts. Existing sources consulted earlier in this thread: `START HERE.txt`, `Research guide.md`, and the larger `Integer-complexity-research-dump.txt` (targeted searches). Companion research-library notes: `exponent-templates-and-prime-precision.md`, `conservation-and-entropy-in-expression-trees.md`, `entropy-perturbations-and-dyadic-descent.md`, `arithmetic-residue-laws-for-weighted-expression-tails.md`, `subcritical-weighted-value-tail.md`, `carry-cuts-and-division-routes.md`, `arithmetic-bounds-on-even-residuals.md`, and `diagonal-joint-robust-divisibility.md`. The current note develops their probability direction. It does not re-audit the full archives or claim independent verification of the project's computational frontier.

## Appendix A. Executed finite checks

A new deterministic Python script, `check_probability_density.py` (seed 12122026), was executed while compiling this note. It enumerates budgets 0–7 on 60 randomly generated forests of 2–5 regions, with coefficients from 1 to 6 and precisions 1–3, and separately tests random integer polynomials of degree 1–4 at binary precisions 2–9. Assertions all passed:

| Check | Number |
|---|---:|
| Ancestral saturation identity | 64,818 |
| Exact fiber multiplicity | 91,320 |
| Entire residue histograms | 1,440 |
| Exact simplex target-count bound | 60,396 |
| Finite polynomial congruence bound | 949 |

These counts refer to individual assertions or histogram comparisons as indicated; repeated comparisons across precision levels are not independent trials. The script does not test all the theorems, search for new minimum counterexamples, or validate the archived certificate frontier. Proofs, rather than these finite checks, establish the stated general lemmas.

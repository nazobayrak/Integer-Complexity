# Three-addition smooth-core rigidity and effective link-excess catalogues
Continuation of `two-addition-core-global-exclusion-XXXI.md`

## Scope and integration
Read the previous two-addition exclusion, normalized-link-budget XXX, the recent sparse-digit chambers and residual-skeleton XXXII files. Current Drive research reports unrestricted equality through binary exponent 140; the large certificates and exponent-141 residuals were not independently replayed in this round. This note extends the q=3 structural layer. It proves two all-exponent arithmetic exclusions with explicit Matveev bounds and completed exact modular calculations, and a general effective numerical-core finiteness theorem. It does NOT prove the full q=3 exclusion, nor unrestricted power equality. Publication priority is unverified. The two-addition digit sieve was freshly rerun (`q2_replay_for_q3.log`); the eight surviving exponents were reproduced. The earlier project files are preserved.

## 1. Structural reduction for three additions
Use ordinary integer complexity C(n). Normalize every 4 as 2*2 and compress canonical 2 and 3 blocks into atoms X,Y. Let q count ALL remaining addition occurrences (output >=5), u_T count all binary atoms, and tau be the ternary-link invariant of the normalized optimal expression. Write epsilon=2-3 log_3 2, c=1-3 log_3(5/4), delta=C(n)-3 log_3 n. Prior proved ledgers (Chapter XXX) give

    delta >= epsilon*tau + (epsilon+c)*q,
    delta >= epsilon*u_T + c*q.                       (1)

For smooth n=2^a3^b, delta<=epsilon*a. Any normalized optimal smooth noncanonical expression has even endpoint: powers of three have only canonical optimal trees. Its tau>=1. Therefore q=3 implies a>=15, since 10 epsilon < 3c (equivalently (9/8)^10 < [3(4/5)^3]^3). This is an exact rational comparison.

Strip exposed canonical blocks. By the previous q=1,2 exclusions, an optimum with q=3 has exactly one remaining noncanonical additive-root factor F, which is smooth, optimal, and still has q=3. From now on a,b denote the exponents of F itself. The formal extraction lemma of Chapter XXX forces the minimum exponent of each of X,Y among its expanded monomials to be zero: extraction of any common p=2 or 3 saves leaves at a noncanonical additive root, the sole value-four exception having been normalized away.

An additive-root core with q=3 has exactly four or five expanded monomials counted with multiplicity. For a subtree with one noncanonical addition the count is two, and for a subtree with two such additions it is three (if nested) or four (if the two additions are multiplied). If the root children contain one noncanonical addition each, their counts are two and two. Otherwise their counts are one and either three or four. Products of smooth monomials do not affect these counts. The five-term case necessarily has the shape A+B U V, with A,B smooth monomials, B possibly an omitted unit, and U,V noncanonical additive roots each having q=1. Each of U,V is a sum of two smooth monomials with minimum X and minimum Y exponents zero.

Since F is even and its formal binary minimum is zero, the number of odd expanded monomials is positive and even. Thus either two or four terms are odd. If all four terms of the four-term case are odd, F is a sum of four powers of three, so w_3(2^a)=w_3(F)<=4. Chapter XXXI (replayed here) gives a<=8, contradicting a>=15. Four-term survivors therefore have precisely two odd terms.

## 2. Global elimination of the five-term, four-odd architecture
In F=A+B U V, the formal minima of U,V imply gcd(A,B)=1 (both A,B smooth monomials). If B is even, F even would force A even, contradicting this gcd. Thus B is odd. If A is odd, U,V are both odd, each with exactly one odd expanded term; F then has just two odd terms. If A is even, the four-odd case requires both U,V even. Because the formal binary minima of each are zero, both of their summands are odd. The formal ternary minima then give

    U=1+3^d, V=1+3^e, d,e>=2.                          (2)

Exponents zero or one would yield values 2 or 4, not noncanonical additive gates. Without loss d<=e. For a>=15, the valuations of A and BUV must agree (BUV has binary valuation at most four). Reduction modulo 8 gives v_2(1+3^d)=1+[d odd], including all d>=2. Thus

    F=2^u 3^x + 3^v(1+3^d)(1+3^e),
    u=2+(d mod 2)+(e mod 2), min(x,v)=0.               (3)

If b=v_3(F)>0, then x=v=0, because one of x,v is zero and each binomial is a 3-adic unit. Reduction mod 3 forces u odd, hence u=3. Consequently

    F/9=1+3^(d-2)+3^(e-2)+3^(d+e-2).

This is integral, and w_3(2^a)=w_3(F/9)<=4. Again a<=8, impossible.

For b=0, the following pure equation has NO solutions, even in the relaxed arithmetic domain a>=5:

    2^a=2^u 3^x + 3^v(1+3^d)(1+3^e),
    d,e>=2, d<=e, min(x,v)=0,
    u=2+(d mod 2)+(e mod 2).                           (4)

The proof is the explicit height bound in §4 and the completed calculation in §5. No optimality assumption is used in the numerical equation. Therefore every optimal q=3 smooth core has exactly TWO odd monomials. In particular the five-term shape must contain an odd noncanonical binomial. This is a global exclusion of an entire architecture, not an unrestricted exponent certificate.

## 3. Four-term coefficient classification
With precisely two odd terms, the four-term equation is

    F=2^a3^b=3^i+3^j+2^u3^k+2^h3^l,
    1<=u<=h, min(i,j,k,l)=0.                           (5)

The odd pair has binary valuation 1 or 2, depending on equality or inequality of the parities of i,j. Since a>=15, the even pair must have the same valuation. In particular u<=2; if h>u then u is exactly that odd-pair valuation. We can now completely exclude h<=4 globally. The exact relaxed arithmetic classification in §5 proves that all solutions to (5) with 1<=u<=2 and u<=h<=4 have a<=10, incompatible with (1). No need to determine whether these small arithmetic representations are themselves optimal.

Thus every four-term q=3 optimal smooth core has

    u in {1,2}, h>=5,
    u = 1+[i,j have opposite parity], a >= h+11.      (6)

For the last bound, u_T>=h since one expanded monomial contains h distinct binary atoms; (1) yields a>=h+3c/epsilon, and 10<3c/epsilon<11 by exact comparisons of (9/8)^10 and (9/8)^11 with [3(4/5)^3]^3. If the core saves s>=1 leaves, then a>=h+ceil((s+3c)/epsilon), and in particular a>=h+21. These are constraints on actual normalized optimal trees, not on every arithmetic representation in (5).

## 4. Explicit Diophantine bounds; effective core finiteness
Use the real multiplicative form of Matveev's theorem, in the rational specialization D=1: for gamma_i positive rational, nonzero Gamma=prod gamma_i^b_i - 1, B>=max |b_i|, A_i>=max(h(gamma_i), |ln gamma_i|, 0.16),

    ln |Gamma| > -1.4*30^(t+3)*t^4.5*(1+ln B)*prod A_i.

Source: Matveev, *An explicit lower bound for a homogeneous rational linear form in the logarithms of algebraic numbers. II*, Izv. Math. 64 (2000), 1217–1269; precise multiplicative version independently checked in Theorem 2.3 of *On a problem of Pillai involving S-units and Lucas numbers*, Periodica Mathematica Hungarica, https://link.springer.com/article/10.1007/s10998-025-00649-x . All constants below are deliberately generous; no weighted-height refinement or independence hypothesis is imposed.

### 4.1 Bounds for the two computations
For an equation 2^a3^b=sum_{i=1}^r c_i3^{k_i}, sort k_1>=...>=k_r=0, allowing duplicate exponents, and keep the positive integer coefficients separate. Let M0=sum c_i. In (4), r=5, M0<=20, b=0. In (5) with h<=4, r=4, M0<=22. For (5), expand each c_i into canonical ternary digits. Total initial token count W=sum w_3(c_i)<=8, and at least one token is at exponent zero because the minimum k_i is zero and every c_i is coprime to 3. Each ternary carry decreases token count by two, and raising the minimum occupied exponent to b requires at least b carries crossing consecutive levels. Hence b<=floor((W-1)/2)<=3. For (4) b is zero by its pure endpoint.

For j<r write D_j=k_1-k_j, Q_j=sum_{i<=j} c_i3^{k_i-k_j}, and Gamma_j=2^a3^{b-k_j}/Q_j-1. This is strictly positive since at least one positive term remains. The prefix is at least 3^{k_1}, so Gamma_j<=22*3^{-D_{j+1}}. Use bases 2,3,Q_j with exponents a,b-k_j,-1, omitting trivial bases/exponents. Set B=a+3 (or a in the pure case): k_j<=a+b since every term is <=2^a3^b, and b<=3. Take A_2=1, A_3=2, A_Q=max(1,ln Q_j)<=4(D_j+1) since ln22<4, ln3<2. The prefactor times A_2 A_3 is less than 10^12 (use 3^4.5<243). With X=1+ln B, and ln3>1, this gives

    D_{j+1}+1 <= 10^13 X (D_j+1).

Iterate from D_1=0, k_r=0. The value estimate 2^a<=22*3^{k_1}, ln2>1/2, ln3<2 gives a<8(k_1+1). For (4), a<10^53(1+ln a)^4, hence a<10^64. For (5), a<10^40(1+ln(a+3))^3, hence a<10^50. The elementary monotonicity of a/(1+ln(a+3))^j (and its a rather than a+3 variant) beyond these thresholds verifies the implications, using ln10<3 and ln2<1. a=0 is already below either cap. Thus neither program rests on a guessed exponent bound.

### 4.2 Effective numerical cores at bounded link excess, for arbitrary fixed prime support
The method applies more widely. Fix a finite prime set P containing 2,3 and integers r>=1,M>=1. Every P-smooth positive integer f of the form

    f = sum_{i=1}^j c_i 3^{k_i},  j<=r,
    c_i positive integers, sum c_i<=M, min k_i=0

has an effective upper bound depending ONLY on (P,r,M). For f>1 put H=ln f, B=ceil(2H)+1. Write f=prod_{p in P}p^{a_p}; sort k_1>=...>=k_j=0. The same prefix Gamma has bases all primes in P and Q, with exponent a_3-k_l at base 3, a_p at other primes, and -1 at Q. Every exponent has absolute value <=B because a_p<=H/ln p and k_l<=H/ln3. With t=|P|+1, take

    K_P=1.4*30^(t+3)*t^4.5*prod_{p in P}max(1,ln p).

Dropping any trivial factors can only improve this conservative constant. Since Q<=M*3^D, A_Q<= (1+ln M+ln3)(D+1). Comparing the positive prefix gap upper bound M*3^{-D_next} with Matveev gives, for any integer K>=2+ln M+K_P(1+ln M+ln3),

    D_next+1 <= K (1+ln B) (D+1).

Consequently

    H <= (ln M+2) [K(1+ln(2H+2))]^(r-1).             (7)

When j=1 the single exponent is zero, f<=M directly. For r>=2, the ratio H/(1+ln(2H+2))^(r-1) eventually increases to infinity, e.g. it is increasing for H>=exp(r). An explicit upper bound H0 can therefore be obtained by doubling beyond exp(r) until the right-hand side of (7) is strictly smaller than H0; use safe rational estimates if implementing a certified bound. Then f<exp(H0). This is an effective HEIGHT bound, not merely a number-of-solutions bound.

Apply to the Chapter XXX bounded link-excess result. Let E_N=delta-epsilon(tau+q) and suppose E_N<=D. The earlier proof gives q<=D/c and buried binary count u_c<=2D/epsilon. Strip exposed 2,3 atoms. If residual core f>1, its monomial expansion has j<=2^q terms, each coefficient is a power of two <=2^u_c, and min ternary exponent zero by formal extraction. Hence take r=2^floor(D/c), M=2^(floor(D/c)+floor(2D/epsilon)). Because f divides the original P-smooth endpoint, it is P-smooth. Formula (7) supplies an effective, if enormous, bound on every possible numerical core. In principle enumerate all P-smooth integers up to this bound and their optimal normalized expressions (finite exact DP) to produce a complete core catalogue. The catalogue can be trimmed to those satisfying the desired excess cap and without exposed canonical factors; an optimal representation of a core is optimal as a standalone formula, and the excess is preserved on removing exposed blocks. The resulting candidate catalogue covers all bounded-E optimal expressions; multiplying by arbitrary canonical factors need NOT preserve optimality, so it is not an automatic exact complexity formula for every such product.

This upgrades the S-unit finiteness of Chapter XXX to effective height bounds under the stronger bounded-excess hypothesis for arbitrary fixed P. It is not an effective height bound for the earlier q-only theorem where buried binary atom counts are unbounded. For smooth endpoints a different effective q-only height bound already appears in the asymptotic synthesis, based on optimal imbalance and sequential pruning; that is not claimed as new. The direct fixed-coefficient proof here does not require optimality except in obtaining the bounded-excess expansion. Practical enumeration needs better arithmetic sieves; exp(H0) is not a feasible loop bound.

## 5. Parameter-aware 3-adic lifting: avoid enumerating digit patterns
The key algorithmic distinction from XXXI is to exploit the number of independent exponent PARAMETERS rather than the full ternary digit mass. Fix a polynomial F in d parameters 3^{e_i} with nonnegative integer coefficients, all variables occurring. For suffix precision m, each e_i is either assigned an exact nonnegative value <m, or marked unknown (>=m). Evaluate F with unknown powers set to zero, which is exact modulo 3^m. At the next level each unknown exponent either becomes m or remains >=m+1. Fixed assignments stay fixed. Extra constraints (ordering, parity, minimum exponent) must only reject impossible partial assignments. Once all parameters are fixed, evaluate the actual small integer F and test the smooth endpoint directly; no further suffix lifting is necessary for that assignment.

For pure targets, reject zero mod 3 and let a be the unique exponent seed modulo O_m=2*3^(m-1), since ord_{3^m}(2)=O_m by LTE. Retain only seeds below the analytic bound A. Store z=2^a modulo a sufficiently high final power of three. If the next partial F is congruent to the old value mod 3^m, write S=2^O_m=1+t*3^m mod 3^(m+1), t in {1,2}. Then the unique lift a+jO_m with j in {0,1,2} is determined by

    j = [(F-z)/3^m] * t^{-1} * z^{-1} mod 3.

Inverses of units modulo 3 equal the units themselves. Update z to z*S^j modulo the chosen final modulus. No repeated discrete logarithm search is needed. At precision M with O_M>=A, each remaining seed is the exact a of any solution below A. Extend the PARAMETER assignments only, checking F mod higher 3-powers against that fixed 2^a. Unknown parameters >=m imply F>=3^m when all variables occur, so a<=m is impossible in a pure endpoint. At every completed assignment exact equality is checked, and if the frontier of partial assignments is empty, the exhaustion is complete. If it is not empty, the code reports UNKNOWN rather than claiming exclusion. The method need not terminate at a prespecified extra depth on other instances.

For mixed targets the same scheme determines b when the first nonzero ternary digit of F appears. Before that, reject precision exceeding the proved b cap with zero suffix. After b is known, divide the partial value and compare 2^a modulo 3^(m-b); use order O_(m-b). When this order reaches A, a is exact. A partial exponent >=m with m-b>=a and a>0 is impossible by size; a=0 is similarly impossible if m>b. Every child partial tuple extends precisely the assigned values and high-exponent ranges of its parent. Thus induction proves that every solution follows a surviving path until it is either exactly verified or the frontier ends. Fully assigned tests may include a legitimate solution even if reached from a seed no longer needed: each such test evaluates the entire original equation, and only records values within the bound. This cannot create an invalid solution or omit a valid one.

Complexity observation: each incomplete d-parameter tuple has at least one unknown coordinate, so there are O_d((m+1)^(d-1)) possibilities at depth m; each tuple determines its suffix and hence at most one exponent residue (or all-zero suffix before b is known). This is an upper bound on stored partial tuples, not a bound on the bit complexity or eventual depth. Previously the generic digit-sum lift at weight W could require O(m^(W-1)) suffixes. Here d=3 even for the five-term product shape, and the early exact tests and fixed-seed phase make the computation feasible. The exact transition arithmetic uses Python integers throughout.

### 5.1 Pure five-term run
`q3_double_even_core_sieve.py` implements (4). Split into x=0,v=t>=0 and v=0,x=t>=1, and fix u=2,3,4. The parameters are d,e,t. Respect d,e>=2, d<=e, and u=2+(d mod2)+(e mod2); the partial parity screen retains all possible completions. Stage one runs to M=135, where 2*3^134>=10^64; stage two permits precision through 290. Every remaining seed is fixed, and every branch ends. The recorded totals are:

| kind (0: x=0; 1: v=0) | u | peak partial states | exact full-assignment tests | partial states at M | unresolved |
|---|---:|---:|---:|---:|---:|
|0|2|11256|309530|7965|0|
|0|3|22178|600637|15726|0|
|0|4|11256|304006|7282|0|
|1|2|11189|309248|6666|0|
|1|3|22178|604531|13208|0|
|1|4|11189|304189|6569|0|

Total exact complete-assignment tests 2,432,141 (not distinct numerical values). No solutions with a>=5. A separate exhaustive direct scan with a<80 agrees (all d,e,t individually <80, and d+e<80 necessarily for pure equality). The full program completed; see log. This proves (4) with the height bound, not just below 80.

### 5.2 Four-term mixed run
`q3_four_term_bounded_coeff_sieve.py` implements (5) with u<=2,h<=4. Choose one exponent equal to zero for each DISTINCT coefficient among (1,1,2^u,2^h), leaving three free exponents; sorting equal-coefficient free exponents loses no assignments. Duplicates across choices are allowed. The b cap is 3. First unit precision M=106 has 2*3^105>=10^50; maximum overall precision is 235. b is inferred from the suffix, not guessed. All incomplete branches ended. Exact results:

| (u,h) | peak partial states in any template | exact full-assignment tests | largest a in any solution | unresolved |
|---|---:|---:|---:|---:|
|(1,1)|16801|1223189|8|0|
|(1,2)|33391|2435231|8|0|
|(1,3)|33391|2435677|9|0|
|(1,4)|33391|2435296|9|0|
|(2,2)|16801|1222883|2|0|
|(2,3)|33391|2435799|10|0|
|(2,4)|33391|2434581|10|0|

Total exact full-assignment tests 14,622,656 (not distinct values). Complete (a,b) lists are in the log. Independent direct enumeration for a<20 agrees, using e_i<23 by the elementary size bound and b<=3. Therefore all a<=10, globally within the stated bounded-coefficient layer. The enumeration is an arithmetic superset of actual q=3 formula architectures, so rejecting it is sound for those architectures.

Both calculations are reproducible exact integer programs, not proof-assistant formalizations. Their final depth caps are empirical choices; emptiness at the end is the verified certificate, not an assumed termination theorem. No direct construction of 2^a at astronomical a is performed: complete assigned parameters are small, and large seeds are only used as modular exponents. No new unrestricted complexity certificate is asserted.

## 6. Remaining cases and direct next steps
Every q=3 smooth optimal noncanonical core must be in one of these three explicit families (a>=15):

1. Four monomials, equation (5), with h>=5 and u=1 or 2; a>=h+11, and a>=h+21 if saving at least one leaf.
2. Five monomials, one even inner binomial and one odd inner binomial:
   F=2^u3^x+3^v(1+3^d)(3^r+2^h3^s), where d>=2, u=1+[d odd], h>=1, min(x,v)=min(r,s)=0. The supplied number of binary atoms is u+h. The formula follows from the formal minima of inner bins, parity and equality of the two root operand binary valuations for a>=15.
3. Five monomials, both inner binomials odd:
   F=3^x+3^v(3^{r1}+2^{h1}3^{s1})(3^{r2}+2^{h2}3^{s2}), with min(x,v)=min(r_i,s_i)=0, h_i>=1. The supplied binary count is h1+h2. Both inner values must actually be >=5 and the original formula must be optimal, restrictions not imposed by a relaxed arithmetic search.

In families 2 and 3, fixing the remaining binary exponents leaves at most three independent ternary exponent parameters after splitting each min-zero choice. The effective bound and parameter sieve generalize directly (with mixed b valuation determined by ternary coefficient token mass). This suggests a complete low-buried-binary catalogue, rather than a high-weight generic digit lift. These families are NOT yet excluded, and the unconditional q>=3 result from XXXI remains the correct global minimum. The principal mathematical obstacle is to control the possibly unbounded binary exponents without enumerating them one by one. In particular, the explicit height bound for bounded link excess does not imply bounded excess or q for all least counterexamples.

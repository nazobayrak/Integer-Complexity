# Asymptotic complexity and ternary digit rigidity

Research synthesis and proof audit | 12 December 2026

Scope. This note consolidates the recent order-free division, polynomial and cyclotomic amplification, exponent-cone geometry, effective skeleton growth, and ternary digit-sum arguments. It adds a second-order classification for rational polynomial evaluations at powers of three, including an exact digit-slope formula for signed integer polynomials. Results are derived from the stated hypotheses; no unrestricted pure or mixed power conjecture, new finite exponent certificate, or publication-priority claim is made. Earlier notes remain intact.

Related hierarchical precision checkpoint (13 December 2026). The companion Hierarchical precision decomposition document now consolidates visible-prime extraction, hidden collision accounting, integral heterogeneous perturbation budgets, and constructive residue pruning. Its latest section proves E≥(4/5)a² for saving reduced additive-root dyadic expressions and finite exact penalized block catalogues at every λ>0, with dyadic cutoff 5η/(4λ) and mixed height cutoff max(16,10η/λ). These are auxiliary-penalty results, not new ordinary complexity lower bounds; the penalized homogeneous slopes converge to ordinary slopes from above, with finite right derivative at zero equivalent to finite attainment on the corresponding ray. For the full statements, proof audit, regression counts, and open upper-bound problem, see https://docs.google.com/document/d/1rENu-VyjVTLyMMVMDm6Q-mLzHpanpQZFe3NnWlRckhM/edit under “Current research checkpoint” and “Heterogeneous precision prices.”

1. Conventions and core defect ledger

C(n) is the least number of literal ones in a positive arithmetic formula for n. Use C(1)=1, and omit zero additive corrections and unit factors when they are identities rather than literal values. All unqualified logarithms are base two. Set κ=3/log₂3, η=2−κ, δ(n)=C(n)−κ log n, and w₃(n)=sum of ternary digits. The classical lower and elementary binary upper bounds are κ log n≤C(n)≤3 log n for n≥2. Defect zero occurs precisely at positive powers of three. Normalize optimal trees by suppressing unit products, using canonical twos and threes and expressing four as two twos. At a product retain both operands. At a noncanonical addition F=A+B≥5 with A≤B, retain B and record A. The exact identity is δ(N)=ηu+Σ[C(A)−κ log(1+A/B)], where u counts retained twos. Each additive toll is at least c₀=1−κ log(5/4)>0; for A=1 use B≥4, for A≥2 use C(A)−κ≥2−κ (for A=2 use B≥3, giving >c₀; for A≥3 use 3−κ). Thus the number q of retained additions is at most δ/c₀. Every non-power of three has defect at least η, including the literal one. This ledger underlies all subsequent arguments.

2. Order-free division and asymptotic stability

For fixed B≥2 define α(B)=inf_{k≥1} C(B^k)/k=lim C(B^k)/k by subadditivity. The following constructive theorem generalizes the dyadic result: whenever M_n≥1, c_n∈ℤ, M_n divides B^n+c_n, the quotient is positive, and log M_n+log(1+|c_n|)=o(n), then

C((B^n+c_n)/M_n)=α(B)n+o(n).                                      (1)

Proof. Split n=2h+ε with ε=0 or 1. Choose the least positive r≡B^h (mod M) with r≥√|c|. Then r<M+√|c|+1. Use

(B^n+c)/M = ((B^h−r)/M)(B^{h+ε}+B^εr) + (B^εr²+c)/M.              (2)

Both quotients are integral. The final correction is nonnegative. Continue with exponent h and offset −r. Put D=⌈log(M+|c|+2)⌉+⌈log B⌉+4. All recursively chosen offsets have size at most 2^D: the bound r<M+√|c|+1 preserves this bound. Stop before h log B≤D, so all preceding recursive quotients are positive, and the terminal quotient has logarithmic size O(D). Each step adds one undivided power B^{h+ε} and O(D) auxiliary leaf cost; omit zero corrections. With L=n log B there are O(1+log(1+L/D)) steps. The introduced exponents sum to at most n. For each ε'>0, subadditivity gives C(B^j)≤(α(B)+ε')j+O_{B,ε'}(1), uniformly in j. Thus

C((B^n+c)/M) ≤ α(B)n + o_B(n) + O(D[1+log(1+L/D)]).                 (3)

The o_B(n) term is uniform in admissible M,c: there are O(log(n+2)) introduced powers, and for each fixed ε' their error sum is ≤ε'n+O_{B,ε'}(log(n+2)). This supplies the claimed error by taking ε' arbitrarily small. For D=o(n), the additional term is o(n). Apply the upper bound also to B^n−c with modulus one. The identity B^{2n}=c²+M((B^n+c)/M)(B^n−c), with c=0 handled by omitting its square, and C(B^{2n})≥2α(B)n prove the lower bound in (1). The result does not require M coprime to B or small multiplicative order. For a fixed small offset and modulus with B=3, C(3^j)=3j gives the stronger upper bound 3n+O(log n).

Corollaries. For any sublinear B_n≥0, the complexity of every integer in [B^n−2^{B_n},B^n+2^{B_n}] is α(B)n+o(n) uniformly (use a distinct symbol B_n for the offset scale). More generally, choose any residue class modulo Q_n and divisor scale M_n with log M_n+log Q_n=o(n); an integer in that class nearest B^n/M_n lies at distance ≤Q_n and has the same leading rate. This explains why finitely many modular tests or sublinear trailing-digit constraints cannot by themselves exclude the hypothetical improved rate.

3. Polynomial, cyclotomic and algebraic amplification

For fixed P∈ℤ[X] of degree d≥1 and positive leading coefficient, choose K so all coefficients of P(Y+K) are nonnegative integers. Horner evaluation at Y=B^n−K uses exactly d copies of Y and bounded coefficient cost. Thus C(P(B^n))≤dα(B)n+o(n). If P is a factor of X^m−a over ℤ[X], with a fixed positive integer and a complementary polynomial Q of positive leading coefficient, the identity B^{mn}=a+P(B^n)Q(B^n) saturates the two upper bounds and gives equality asymptotically for each factor. In particular

C(Φ_m(B^n))=φ(m)α(B)n+o(n).                                          (4)

If D_n divides P(B^n) and log D_n=o(n), choose r_n≡B^n mod D_n with r_n≥K and r_n<K+D_n. Set Z_n=(B^n−r_n)/D_n. The polynomial P(D_nZ+r_n)/D_n has nonnegative integer coefficients (the constant is divisible by D_n), degree d, and coefficient log sizes o(n). Evaluate it using (1), and obtain the lower bound by multiplying the quotient back by D_n. Thus every such subexponential divisor quotient of an algebraic factor above has complexity dα(B)n+o(n).

For fixed m and primes p∤m, Φ_m(B^p)=Φ_m(B)Φ_{mp}(B). Hence C(Φ_{mp}(B))=φ(m)α(B)p+o(p), and, outside finitely many exceptional p, all its prime divisors have order mp for base B. The standard nonprimitive exception for cyclotomic values has prime divisor q dividing the index mp with mp/ord_q(B) a positive q-power (with the usual q=2 case); for fixed m and large p, q|m is impossible since the order is bounded by q−1, and q=p would require p|B^m−1. Therefore all nontrivial divisors are ≡1 mod mp.

Uniform growing-index variant, with explicitly stated restriction. Let m=o(p), d=φ(m)=Ω(m), and p≡1 mod m. Put M=Φ_m(B), Y=B^p−B. Then M divides Y because M divides B^m−1. Shift Φ_m(X) by B: Φ_m(B+Y)=M+YS(Y), with nonnegative integer coefficients (each conjugate pair of unit-circle roots yields a quadratic with nonnegative coefficients after shifting by B≥2). The coefficient sum is ≤(B+2)^d, so their total cost is O_B(d²). Construct Φ_{mp}(B)=1+(Y/M)S(Y) with one quotient and d−1 unscaled copies of Y. Equation (3) gives upper bound α(B)dp+o(dp). The complementary polynomial (X^m−1)/Φ_m(X) also has unit-circle roots; the same shift gives cost α(B)(m−d)p+o(mp)+O_B(m²). Comparing to B^{mp} yields the lower bound α(B)dp−o(dp). This growing-index result is conditional on the stated index and prime restrictions; it is not uniform over all m,p.

4. Convex asymptotic complexity cone

Fix a finite set of primes p₁,…,p_r and define N(v)=∏p_i^{v_i} for nonnegative integral v. Set F(v)=lim_{k→∞}C(N(v)^k)/k, with F(0)=0. Extend to rational nonnegative vectors by positive homogeneity; subadditivity follows from multiplication and F is convex. Let H(v)=Σv_i log p_i. Then κH(v)≤F(v)≤Σv_i C(p_i).

Boundary continuity is not automatic from convexity, but (3) supplies it. For rational 0≤w≤v coordinatewise, let d=H(v−w) and L=H(v). Clear denominators, apply (3) to powers of N(v) divided by powers of N(v−w), then divide by the scaling parameter and pass to infinity. With an absolute constant K,

F(w) ≤ F(v)+K d[1+log(1+L/d)]     (d>0).                              (5)

The reverse one-sided difference is at most Σ(v_i−w_i)C(p_i). For incomparable vectors, compare both with their coordinatewise minimum. This proves the O(d log(1/d)) modulus on bounded sets and a unique continuous homogeneous convex extension to the closed real cone. For arbitrary nonnegative integral vectors a_n with a_n/n→v, one has C(N(a_n))/n→F(v). Lower bound: C≥F and continuity. Upper bound: approximate v from below by a rational vector w with strict inequalities in positive coordinates, pack repeated copies of an asymptotically efficient integral multiple of w, fill the remaining exponents canonically, and let w→v. Zero coordinates need no packing. If v=0 use the canonical bound.

The multivariate analogue of (1) also holds: if a_n/n→v≠0 and log M_n+log(1+|c_n|)=o(n), then C((N(a_n)+c_n)/M_n)=nF(v)+o(n) for positive integral quotients. Split each exponent by two, N(a)=QY² with Q a bounded product of the fixed primes. Identity (2) becomes (QY²+c)/M=((Y−r)/M)Q(Y+r)+(Qr²+c)/M. For any fixed number of initial recursion steps, directional convergence evaluates the cost of the undivided factors at 2^{-j}v; the remaining geometrically small tail is controlled by the elementary log bound. The cumulative auxiliary overhead is o(n) by (3)'s argument. Complementary-offset multiplication proves the lower bound.

For primes 2 and 3, G(x,y)=2x+3y−F(x,y) is nonnegative, concave, homogeneous, superadditive, and ≤ηx. The section s(t)=G(1,t) is continuous, nondecreasing, concave, and bounded. If C(2^a3^b)=2a+3b−e with e>0 and a,b>0, then G(x,y)≥e min(x/a,y/b) for x,y>0. A pure counterexample propagates by binary scaling. Therefore the entire mixed conjecture is equivalent to the canonical asymptotic rate along any one positive rational interior ray, in particular C(6^n)=5n−o(n). More generally any admissible small-offset quotient of 6^n has leading rate F(1,1). This reduction is rigorous but does not prove that the rate is 5.

Stable rate. Define C_st(N)=min_{b≥0}(C(3^bN)−3b) and α_st=inf_{a≥1}C_st(2^a)/a. The minimum exists by integrality and the classical growth lower bound. Then α_st=lim_{t→∞}(F(1,t)−3t). One direction follows from C(2^a3^b)≥α_st a+3b; the other uses repetition of a nearly minimizing pair and appending powers of three. If b=o(a), directional continuity gives C(2^a3^b)=α(2)a+o(a); (5) quantitatively bounds the saving by (2−α(2))a+O(b[1+log(1+a/b)]) for 1≤b≤a. Continuity and concavity alone do not imply that the pure and mixed conjectures are equivalent.

5. Universal ternary digit-sum bound

Theorem (audited). There is an absolute constant K such that for every positive integer n,

w₃(n) ≤ K·2^{δ(n)}, or equivalently C(n) ≥ 3 log₃n+log₂w₃(n)−log₂K.    (6)

This improves the earlier polynomial-prefactor estimate. The proof uses optimal-addition imbalance and induction with bounded accumulated error. If F=A+B is an optimal additive node with A≤B, κ(log A+log B)≤C(F)≤3 log F and B≥F/2 imply A/F≤2F^{−λ}, λ=2−log₂3>0. Set Δ=δ(n), and choose a cutoff K_Δ=(128(Δ+1)^3)^{1/λ}. Retain both branches at products and the larger branch at sums above K_Δ; stop at values ≤K_Δ. Let D be summed discarded cost, T be summed terminal defect, q the number of retained additions. Then

Δ=D+T−ε,    ε=κΣ log(1+A_i/B_i),    0≤ε≤1/[4(Δ+1)²].                (7)

Indeed q≤Δ/c₀ and A_i/F_i≤2/[128(Δ+1)^3]. For x=A/F≤1/2, −log₂(1−x)≤2x/ln2. Hence ε≤(4κ/(128c₀ ln2))Δ/(Δ+1)^3 <1/[4(Δ+1)²]. The bound on q follows by continuing the normalized retained-tree process through the stopped nodes; terminal defects and all charges are nonnegative.

Expand the truncated expression formally; every term is a product of some stopped terminal values and some distinct discarded A_i. Each chosen subset of discarded operands appears at most once: at each retained sum, choosing A_i determines that branch, and no retained descendants are selected there; choices at products are independent. The selected terminal factors have combined defect ≤T. For a nonempty product H of such factors, δ(H)≤T; handle the empty product separately with w₃(1)=1. Digit sums are subadditive under + and submultiplicative under × by ordinary ternary carrying. Also 1+w₃(A_i)≤2^{C(A_i)}. Thus the sum of weights ∏_{i selected}w₃(A_i) of formal terms is ≤2^D.

Let g(x)=1−1/(1+x). Prove the stronger bound w₃(n)≤K₀·2^{Δ+g(Δ)} by induction on intervals of defect of length 3/4. If q>0 then D≥1 and T≤Δ−3/4. Induction on the terminal products gives w₃(n)≤K₀2^{T+g(T)+D}; the empty product satisfies the same upper bound since K₀≥1. Since g(Δ)−g(T)=(Δ−T)/[(1+Δ)(1+T)]≥3/[4(Δ+1)²]≥ε, the inductive step follows from (7). If q=0, the tree is a product of stopped factors, each ≤K_Δ. Non-power-of-three factors each contribute ≥η defect, so at most Δ/η of them occur. Removing all powers of three does not change digit sum; the remaining product has digit sum O(1+Δ log(Δ+2)). This is ≤K₀2^Δ for a sufficiently large absolute K₀ uniformly in Δ. This base-case estimate applies whenever q=0, and closes induction. Finally g<1, so K=2K₀ works. The use of a decreasing defect, rather than numerical size, avoids any issue with terminal products approaching the original value.

Sharpness. Choose positive superincreasing exponents a_i, so all subset sums are distinct, and put V_t=∏_{i=1}^t(1+3^{a_i}). Its ternary expansion has exactly 2^t digits equal to one, without carries. The displayed formula has defect ≤t, while (6) implies defect ≥t−O(1). Thus the coefficient one of log₂w₃ is best possible. The same inequality applies to stable defect δ_st because w₃(3^j n)=w₃(n).

6. New second-order theorem: signed polynomial evaluations

Let P(X)=Σ_{i=0}^d a_i X^i∈ℤ[X], d≥1, a_d>0. For all large n put X=3^n. Define borrow flags e₀=0 and e_{i+1}=1 if a_i−e_i<0, otherwise 0. Define b_i=a_i−e_i+e_{i+1}X. For X larger than every fixed coefficient magnitude plus two, these are integers in [0,X−1], e_{d+1}=0, and Σ b_i X^i=P(X) by telescoping. This is the base-X expansion, including possible leading zero. If e_{i+1}=0, b_i is a fixed nonnegative integer. If e_{i+1}=1, b_i=X−c_i for a fixed positive integer c_i. Its ternary digit sum is exactly 2n−w₃(c_i−1) (use w₃(0)=0), because X−c_i=(X−1)−(c_i−1) and X−1 has n digits all equal to two. There are no carries between base-X blocks.

Consequently, with ℓ(P)=Σ_{i=0}^{d}e_{i+1}, the exact eventual formula is

w₃(P(3^n)) = 2ℓ(P)n + O_P(1).                                         (8)

The bounded term is actually constant for all sufficiently large n. ℓ(P)=0 if and only if every coefficient is nonnegative. If ℓ(P)=0, ordinary Horner evaluation at 3^n gives C(P(3^n))≤3dn+O_P(1), and the growth lower bound gives equality up to O(1). Otherwise (6) and (8) give C(P(3^n))≥3dn+log n−O_P(1). For the upper bound, shift P by a sufficiently large fixed K to make all coefficients nonnegative and evaluate at 3^n−K. Equation (3) for B=3 and fixed modulus and offset gives C(3^n−K)≤3n+O(log n). Hence

C(P(3^n)) = 3dn+O_P(1) if P has nonnegative coefficients; otherwise C(P(3^n)) = 3dn+Θ_P(log n).                                          (9)

This characterizes the bounded versus logarithmic defect regimes of fixed signed integer polynomial evaluations. It links the asymptotic polynomial upper-bound method to a sharp arithmetic obstruction, not merely to the degree of a low-defect polynomial.

6.1 Rational-coefficient extension

The classification extends to fixed P∈ℚ[X] with positive leading coefficient and infinitely many n for which P(3^n) is a positive integer. Write 3^sP=Q with all coefficient denominators coprime to three, using a common denominator M. Ternary digit sums of the integral values are unchanged by this scaling. Restrict n to one admissible residue class of 3^n modulo M (there are finitely many). For X=3^n define Q_i(X)=Σ_{j≥i} a_j X^{j−i} with a_j the coefficients of Q. The fractional part of Q_i(X) is fixed on this class. The omitted tail Q(X)/X^i−Q_i(X) tends to zero, with eventually constant sign. Thus for all large n in the class, floor(Q(X)/X^i)=Q_i(X)−θ_i for some fixed rational θ_i∈[0,1] with denominator dividing M. If the fractional part is nonzero it equals θ_i; if zero, θ_i=1 for a negative tail, else zero. Here θ₀=θ_{d+1}=0. Base-X digits are b_i=a_i+Xθ_{i+1}−θ_i.

If all θ_i vanish, all a_i are nonnegative integers. Otherwise a block with θ_{i+1}>0 has ternary digit sum Ω(n). For θ=1, it is X−c for fixed c≥1. For 0<θ<1 with denominator coprime to three, the ternary expansion of θ is purely periodic with nonzero digit sum and not identically two. The length-n prefix of that expansion is floor(θ3^n); its digit sum grows linearly. Adding a bounded integer changes only O(1) digits: choose a fixed suffix length large enough to contain the addition magnitude, and propagation beyond it encounters a nonzero digit (borrow) or a digit less than two (carry) within one period. This proves the Ω(n) claim; O(n) follows from block length. Finitely many residue classes make the bounds uniform. Therefore w₃(P(3^n)) is bounded if every coefficient of P is a nonnegative element of ℤ[1/3], and otherwise is Θ_P(n).

For nonnegative ℤ[1/3] coefficients, clear powers of three with 3^s. The constant numerator coefficient is divisible by 3^s when P(3^n) is integral for large n. Horner evaluation through the X¹ coefficient uses d−1 copies of X, then multiply by 3^{n−s} and add the constant coefficient of P; hence complexity ≤3dn+O_P(1). For arbitrary rational P write P=R/M' with R∈ℤ[X]. Choose r_n≡3^n mod M' above a fixed positivity-shift threshold and bounded independently of n; because P(3^n) is integral, M' divides R(r_n). Then R(M'Z+r_n)/M' is a nonnegative integer polynomial in Z=(3^n−r_n)/M'. By (3), C(Z)≤3n+O_P(log n). This proves the same dichotomy (9), now with the criterion of nonnegative coefficients in ℤ[1/3]. In particular, an integral-valued evaluation with a non-ternary denominator obstruction must pay logarithmic defect. Degree zero is excluded; it is a separate constant case.

6.2 Repunits and sharp periodic subsequences

For R_n=(3^n−1)/2, w₃(R_n)=n, so C(R_n)≥3n+log n−O(1). The recursions R_{2j}=R_j(1+3^j), R_{2j+1}=3R_{2j}+1 give C(R_n)≤3n+⌊log n⌋+w₂(n)+O(1). For n=2^t the product ∏_{i<t}(1+3^{2^i}) has cost 3(2^t−1)+t. Hence C(R_{2^t})=3·2^t+t+O(1). More generally, let M>1 be fixed and coprime to three and c fixed. On an admissible progression n=r+hj, h=ord_M(3), choose fixed large r so 0≤(3^r+c)/M<3^r. Then (3^n+c)/M=3^r((3^h−1)/M)(1+3^h+⋯+3^{h(j−1)})+(3^r+c)/M. This is a periodic ternary block of positive weight, plus a bounded suffix. For j=2^t the block repunit factors into t binomials and has leading cost 3n+log n+O_{M,c}(1); (6) supplies the matching lower bound. For other j the recursion gives 3n+Θ(log n).

7. Near-extremal tree rigidity and cyclotomic charges

Assume Δ−log₂w₃(n)=O(1) and Δ→∞. Use the adaptive cutoff of Section 5. For each discarded operand, 1+w₃(A)≤2^{C(A)−(C(A)−1)/4}. At cost one this is equality; for cost c≥2 it follows from 1+3^{c/3}≤2^{(3c+1)/4} (check c=2 and monotonicity of the ratio). Let q_nested count retained additions with another retained addition in their retained child. Weighted expansion count W satisfies W(A+B)=w₃(A)+W(B); W≥1, and at a nested addition W(B)≥2. Hence (w₃(A)+W(B))/(W(B)(1+w₃(A)))≤3/4. Induct on the truncated tree to multiply these penalties, including multiplication nodes. Applying (6) to terminal products and (7) yields

log₂w₃(n) ≤ Δ−(D−q)/4−q_nested log₂(4/3)+O(1).                       (10)

Therefore D−q and q_nested are bounded. Each expanded term's coefficient after stripping powers of three has logarithmic size O(1+(D−q)+T log(Δ+2)): there are at most T/η nonternary stopped factors and each is ≤K_Δ; unit discarded operands add no coefficient size. The at most 2^q terms thus contribute w₃(n)≤O(2^q[1+T log(Δ+2)]). Since Δ=q+T+O(1), near extremality implies 2^T≤O(1+T log(Δ+2)), hence T=O(log log(Δ+3)), and q=Δ+O(log log(Δ+3)). Almost all retained additions are independent unit additions, and terminal defect is very small.

Parity consequence for odd near-extremal values. Except for O(1) nonunit additions, O(1) nested additions, and O(T/η) bottom additions with an even terminal factor, the bottom retained additions are 1+B with B odd and hence even. Their values cannot remain exposed factors of an odd endpoint. Each must be absorbed in the retained child of its nearest retained additive ancestor; these ancestors are among the bounded number of nested additions. One such node therefore has v₂(B)=Ω(Δ), with C(A)=O(1). This is a necessary concentration of binary divisibility, not a contradiction.

Cyclotomic modular charge. For a positive multiple x of 3^h−1, cyclic ternary carrying reduces exponents modulo h and replaces three copies at a position with one at the next cyclic position. Each carry lowers weight by two and never produces the empty representation. At termination all h digits lie in {0,1,2}; the only positive multiple represented is 3^h−1. Thus w₃(x)≥2h. For a nontrivial divisor F of Φ_{(3^h−1)p}(2) with the primitive order property, F≡1 mod 3^h−1 and 3∤F. Subtraction of one does not borrow, so w₃(F)≥2h+1. By (6), δ(F) and δ_st(F) are at least log₂(2h+1)−O(1), with an absolute constant. This gives arbitrarily large fixed-prime-order defect floors as h grows. It remains sublinear in the cyclotomic value's logarithmic height; congruence alone cannot prove a linear defect floor. The known example h=2^t, F=1+2(3^h−1), has defect ≤log₂h+O(1) and satisfies the congruence, showing the logarithmic scale is sharp without the full prime-support condition.

8. Diophantine skeleton growth: audited scope

Optimal addition imbalance from Section 5 rules out macroscopic logarithmically balanced additions. This supersedes the earlier seven-addition survivor analysis. Fix a bound on the number q of retained additions in optimal additive-root expressions for N=2^a3^b with H=log₂N→∞. Pass to a subsequence of fixed shape and converging normalized node log sizes. Prune every macroscopic retained addition and stop at microscopic boundary nodes. The result P<N is 2^u3^vZ with log Z=o(H), while 0<N−P≤2^{(1−c)H+o(H)} for some c>0. This contradicts the p-adic Subspace Theorem smooth-part separation bound log P_{2,3}≤log(N−P)+o(H): at the real place use X−Y,Y; at 2 and 3 use coordinate forms; evaluate on (P,N). If separation fails by εH, the product of local forms is ≤2^{−εH} and the norm is comparable to 2^H. The theorem puts the vectors on finitely many rational lines, incompatible with P/N→1 and P≠N. Thus q cannot remain bounded.

An effective argument only needs the standard (unweighted) Matveev bound. For P<N write P=2^u3^vZ with gcd(Z,6)=1, and R(P)=log Z. Apply the multiplicative version to P/N−1=2^{u−a}3^{v−b}Z−1, omitting zero exponents and any base equal to one. Exponents have size O(H), and product of logarithmic heights is O(1+R(P)). Hence there is an effective absolute K with

log(N/(N−P)) ≤ K(1+R(P)) log(H+2).                                    (11)

Sort retained noncanonical additions by decreasing original logarithmic values s₁≥⋯≥s_q. A proper ancestor has strictly larger value, so pruning the first j is legal. Flatten products and let P_j be the frontier product. Since each removed relative disturbance is ≤2·2^{−λs_i}, telescoping the retained product gives (N−P_j)/N≤2j·2^{−λs_j}. Also R(P_j)≤Σ_{i>j}s_i, because all remaining nonsmooth factors are unprocessed additive boundaries. As q≤2H, combining with (11) and absorbing constants yields 1+Σ_{i≥j}s_i≤(1+K₁log(H+2))(1+Σ_{i>j}s_i). Iterate from j=q; s₁=H at an additive root. Consequently

q ≥ log(1+H)/log(1+K₁log(H+2)) = (1−o(1))log H/log log H.             (12)

The same estimate with harmless constant factors applies to M_p=2^p−1 and L_p=(2^p+1)/3 by comparing P_j and 3P_j respectively with 2^p after the first strict pruning. These are coprime to six for odd primes p>3, so their exposed additive factors have combined log size p+O(1); sum of retained log sizes is at least this, allowing iteration even when the root is multiplicative. In the L_p case 3P_j≤2^p−2 since pruning lowers the integer value by at least one. In both comparisons the original offset one is absorbed in the relative-error estimate (the value drop is a positive integer). Therefore (12) holds with H≈p. Combining with q≤δ/c₀ gives the logarithmic-over-logarithmic defect floor.

For smooth endpoints, q≤ηa/c₀, so (12) implies H≤2^{O(a log(a+2))} with effective absolute constants for optimal additive-root noncanonical factors. Flatten a normalized optimal tree for 2^a3^b into additive factors. Pure ternary factors can be taken canonical by the growth bound; the noncanonical factors each contain at least one binary exponent and satisfy the size bound. There are at most a of them. Hence for b above a·2^{O(a log(a+2))} an exposed three can be removed from an optimal normalized formula, proving eventual stabilization C(2^a3^b)=C(2^a3^{b−1})+3. This provides a sufficient theoretical growth class, not a new record or an optimal threshold. The sharper weighted height form discussed in the preceding chat is not required for these conclusions and is deliberately not asserted here.

9. Integration with the existing research folder and remaining bottleneck

The hierarchical precision note already establishes exact signed telescoping n−u=ΣP_v and the necessary weighted internal nonsmooth circulation Q_on≥(1−bβ)(n−u)+be/κ−E (b is half the term cap rounded down, β=η/κ). It also gives a Fermat-product obstruction to simply deleting Q_on. The new near-extremal digit theorem independently forces precision concentration in a few nested additions; the interface term is therefore mathematically meaningful, not an accounting nuisance. See the existing native document https://docs.google.com/document/d/1rENu-VyjVTLyMMVMDm6Q-mLzHpanpQZFe3NnWlRckhM/edit.

The order–defect audit in the research folder proves uniform counting of bounded-defect correction forests, density-one order restrictions, and a sublinear ceiling for high-order fractional packing (https://drive.google.com/file/d/19pQIuxkqZF5tgiAUzxjsmPnyJat2avp6/view). The present results complement that method: arbitrary fixed congruence moduli can be imposed through amplification, and digit sums now give a direct stable-defect lower bound, but their per-factor prices remain logarithmic. The next substantive target is a non-replicating charge for internal nonsmooth interface mass, using the full primitive prime-support condition rather than the residue of the endpoint alone. A second target is an independent lower bound on a deformation of one interior exponent ray, which by Section 4 would settle the full mixed conjecture.

Proof audit and limitations. Bounded-skeleton exclusion replaces the earlier hypothetical seven-addition configuration. The uniform digit theorem uses induction on a strictly smaller defect and a separate empty-product convention. The rational polynomial classification explicitly permits denominators that are powers of three. No claimed proof of the global block-existence condition or linear defect lower bound is included. Existing numerical certificate tables and reported search counts were not rerun in this consolidation. The new second-order classification and related deductions are candidate contributions, not certified literature novelty.

Selected literature and related project notes

Altman and Zelinsky, Numbers with Integer Complexity Close to the Lower Bound, Integers 12 (2012), https://arxiv.org/abs/1207.4841. Established defect framework.

Altman, Integer Complexity: Representing Numbers of Bounded Defect, Theoretical Computer Science 652 (2016), 64–85, https://arxiv.org/abs/1603.06122. Finite low-defect polynomial representations and truncation; these precede the present work.

Altman and Arias de Reyna, Integer Complexity: Stability and Self-Similarity, https://arxiv.org/abs/2111.00671. Established stability and polynomial background.

J.-H. Evertse, Diophantine approximation lecture notes, Chapter 9, The p-adic Subspace Theorem, https://pub.math.leidenuniv.nl/~evertsejh/dio17-9.pdf#page=2; Chapter 5, Linear forms in logarithms, Theorem 5.4, https://pub.math.leidenuniv.nl/~evertsejh/dio17-5.pdf#page=4. External Diophantine inputs.

For a standard explicit multiplicative Matveev statement see INTEGERS 18 (2018), A84, https://math.colgate.edu/~integers/s84/s84.pdf#page=3; use the theorem itself, not any application-specific claim. Preliminary search of integer-complexity literature did not establish priority for the order-free quotient or digit-sum inequalities; a systematic search and independent proof review remain necessary.

10. Intrinsic asymptotic polynomial complexity and exact affine recurrence (13 December 2026)

Convention. Let S consist of nonzero polynomials with nonnegative coefficients in Z[1/3], with integral constant term. For P in S of degree d≥1 define G(P) as the minimum normalized weight of a formula using positive integer constants c (weight C(c)), monomials 3^s X^a for a≥1, s∈Z (weight 3s), multiplication (sum of weights), and addition of a positive integer constant (add its complexity). A unit multiplier may be omitted. Constant subexpressions can be replaced by their optimal numerical formulas. Horner's rule after clearing ternary denominators gives a formula for every P. Substitution X=3^k realizes any fixed formula with cost at most 3dk+weight for all sufficiently large k. Degree is additive under multiplication and unchanged by adding a constant to a nonconstant expression. The logarithmic lower bound implies weight≥3 log₃(lc P), so the nonempty integer minimum exists.

Theorem. For every P∈S with d≥1, C(P(3^k))=3dk+G(P) for all sufficiently large k. Moreover C(3^jP(3^k))=3dk+3j+q_P(j) simultaneously for all j≥0 and sufficiently large k, where q_P is integer, nonincreasing, and eventually constant.

Proof. Use a finite efficient augmented low-defect cover at a defect bound supplied by the above Horner formula; see Altman 2016 and Altman–Arias de Reyna, Stability and Self-Similarity, §2.2–2.3, especially Definitions 2.30–2.32 and Theorem 2.26 (https://arxiv.org/html/2111.00671v6). A cover element is 3^{e₀}f(3^{e₁},…,3^{e_r}) with cost B_f+3Σe_i. Expand both target and template into bounded multisets of ternary powers, expanding each fixed coefficient (or clearing ternary denominator shifts in the target). A carry replaces three equal exponents by one exponent increased by one, so the number of carries and displacement of any original term to its final digit are bounded by the initial term count. Each template monomial exponent is thus within a bounded integer of a target exponent j+ik+offset. The constant monomial of f gives e₀; for each variable x_i two monomials of f have exponent vectors differing exactly in coordinate i. This property follows by induction from disjoint multiplication and f x+c, using the constant term for the new variable. Subtracting these monomial exponents gives e_i. Hence finitely many candidate assignments e₀=j+a₀k+b₀, e_i=a_i k+b_i for i>0 exhaust efficient representations. Here a₀≥0, since it comes from a target exponent; negative internal slopes eventually become infeasible. For all large k, any feasible candidate satisfying the evaluation equality satisfies the polynomial identity P=3^{b₀}X^{a₀} f(3^{b₁}X^{a₁},…,3^{b_r}X^{a_r}), since finitely many nonidentical polynomials have finitely many roots. Positivity and the full monomial imply Σa_i=d. The normalized cost is B_f+3Σb_i. Internal feasibility becomes permanent; outer feasibility becomes either automatic (a₀>0) or j≥max(0,−b₀). Taking the minimum of the feasible candidate costs proves uniform stabilization, with q_P nonincreasing also by C(3n)≤C(n)+3. For j=0 each surviving candidate substituted into the low-defect construction yields an intrinsic formula of the same weight (omit 3^0 factors), proving the minimum is exact. This argument covers ternary-denominator coefficients and supplies an effective finite catalogue procedure, not a practical runtime bound.

Exact affine DP. For a≥1 coprime to 3, b≥0 let T(a,b)=G(aX+b), setting C_st(1)=0. Then T(a,0)=C_st(a) by the definition of stable complexity. For b≥1,

T(a,b)=min{ min_{1≤c≤b}[T(a,b−c)+C(c)], min_{m≥2, m|b, m/3^{v₃(m)}|a}[T(a/(m/3^{v₃(m)}),b/m)+C(m)−3v₃(m)] }.

An empty second minimum is +∞. The proof is root decomposition of an optimal degree-one intrinsic formula: either add c, or multiply the degree-one child by a positive integer m. If m=3^r d, its child has leading coefficient (a/d)3^{−r}; the shift X→3^{−r}X changes normalized complexity by −3r. Conversely each candidate gives a construction. All calls decrease b. Thus for a=3^s a₀, C(a3^k+b)=3k+3s+T(a₀,b) eventually. The DP uses integer complexities only up to b, and stable complexities of divisors of a₀. For a₀=1 the recurrence solves exactly to T(1,b)=w₃(b), since C(c)≥w₃(c), ternary digit sum is subadditive and unchanged by multiplication by 3, and ternary Horner attains the bound. The digit inequality C(c)≥w₃(c) follows for c≥9 from w₃(c)≤2(log₃ c+1)≤3 log₃ c and by direct checks below 9. In particular C(3^k+b)=3k+w₃(b) eventually for any fixed b≥0. For b=1 the DP recovers the known off-by-one stable-complexity formula T(a,1)=C_st(a)+1.

Monic support rigidity. Let P∈S be monic of degree d≥1 and its support E be Sidon in the sense that u+v=w+z with u,v,w,z∈E implies equality of unordered pairs (repetitions allowed). Extend w₃ to nonnegative ternary rationals by multiplying by a sufficiently large power of 3. Then G(P)=Σ_{i<d}w₃([X^i]P), and for all sufficiently large k and every j≥0, C(3^jP(3^k))=3dk+3j+Σ_{i<d}w₃([X^i]P). Proof: any subexpression support occurs up to translation in the final support, by positivity. Multiplying two factors each with at least two monomials produces a forbidden additive rectangle, including the case of equal middle sums. Hence all nonconstant additions lie on a single spine. In an intrinsic formula for 3^jP, all factors on the leading skeleton have coefficients powers of 3: their product is 3^j and their denominators are powers of 3. Their total weight is at least 3j. Each addition c contributes to one lower coefficient, scaled by a power of 3; summing digit weights and using C(c)≥w₃(c) gives the lower bound. Ternary Horner gives the upper bound; the uniform theorem eliminates dependence of the threshold on j. Example: P=X^7+10X^3+8 gives eventual stable complexity 21k+6 at X=3^k. For arbitrary monic P, even without Sidon support, writing W(P)=Σ_i w₃([X^i]P) yields W(P)≤2^{G(P)} by submultiplicativity and the rule W(Q+c)≤W(Q)(1+w₃(c))≤W(Q)2^{C(c)}, since leading-skeleton weights cancel. Thus if P=∏_{i=1}^r(1+X^{a_i}) with distinct subset sums, G(P)=r exactly, uniformly stable for large k. This is a symbolic exact analogue of the digit-defect bound in §5.

Audit. The main new ingredients are coordinate recovery from bounded carries, the intrinsic weighted formula characterization, affine dynamic programming, and Sidon-support rigidity. They depend on the established finite efficient cover; no novelty claim for that cover or for the known b=1 specialization. The stronger universal digit-sum estimate already in §5 is not replaced by the weaker epsilon-exponent estimate from the chat. No numerical tables were rerun, and no global mixed-power conjecture is proved. Priority of the general affine DP and support theorem remains unverified.

11. Exact support recursion, orientation asymmetry and near-cube obstruction (13 December 2026)

Dependency: §10 (intrinsic polynomial complexity), itself using Altman's finite efficient low-defect covering theorem (https://arxiv.org/abs/1603.06122) and stability literature (https://arxiv.org/abs/2111.00671). This section proves a support-only exact rule in a larger class than the Sidon case; it does not claim priority for the underlying cover.

Let S be a nonempty finite set of nonnegative integer exponents, P_S=Σ_{s∈S}X^s, and normalize sets by subtracting their minimum. Define R_weak and R_direct, invariant under translation, by R({0})=0. For a normalized S of size >1 take the minimum of 1+R(normalize(S\{0})) and R(A)+R(B) over A,B containing zero, each of size ≥2, with A+B=S. In R_direct additionally require the sum map A×B→S to be injective. Both recursions terminate since |A+B|≥|A|+|B|−1. The singleton convention is for a monomial's reduced cost, not a free literal one.

Theorem. If max S>0, R_weak(S)≤G(P_S)≤R_direct(S). If S is free of nontrivial three-term arithmetic progressions, then equality holds throughout; consequently C(P_S(3^k))=3k max S+R_direct(S) for all sufficiently large k. The same equality after multiplication by 3^j holds uniformly in j≥0, by §10 and the shift-invariant lower-bound argument. More explicitly the lower bound on G of 3^j P_S is 3j+R_weak(S), and the upper construction multiplies by 3^j.

Proof. In an intrinsic formula, weight is at least 3log₃ of the leading coefficient plus the number q of additions of a positive integer constant to a positive-degree subexpression. This follows by induction: constant leaves satisfy the growth bound, primitive monomials have exact leading-coefficient weight, multiplication adds the two bounds, and a constant addition leaves the leading coefficient unchanged while costing ≥1. For a formula of P_S, the leading coefficient is 1. Support changes under multiplication by Minkowski sum, by monomial multiplication through translation, and by constant addition through adjoining zero if absent (otherwise unchanged). Thus q≥R_weak(S). For the upper bound, each direct sum gives a factorization into unit-coefficient polynomials; deleting the minimum and translating implements a constant 1 addition after a monomial shift. Singleton positive-degree monomials have reduced weight zero and unit multipliers may be omitted. Hence R_direct is achievable.

Any support of a subformula embeds, after a translation, in the final support: at a product fix one exponent from the other factor, and at an addition take the inclusion. If a product has a collision a+b=a'+b'=z from distinct pairs, the two cross sums are z±(a−a'), a nontrivial three-term progression in its support. Thus if S has no such progression, every product is direct. Alternatively every subset encountered by the weak recursion is progression-free, so all its Minkowski sums are direct and the two recursions agree. This condition is strictly weaker than Sidon, permitting genuine parallelograms. For the uniform j statement, §10's stable profile can be bounded below by applying its intrinsic characterization to each fixed coefficient 3^j and comparing the eventual profile; the support bound holds for any j and the construction attains it.

Algorithm. For any normalized target U, each direct factor A containing zero is a subset of U. For each such A, the complementary B is forced if it exists: repeatedly take the least uncovered element b and remove the translate b+A, rejecting if it is not contained in the uncovered set. In a genuine direct sum the least uncovered element is the least remaining b, since min A=0. Memoize normalized subsets of the original S. All recursive factor sets are translates of subsets, including the complement after deleting the minimum. There are ≤2^m states for m=|S|; the total candidate subsets across these states is bounded by Σ_{V⊂S}2^|V|=3^m. With straightforward set arithmetic, the bound is O(3^m poly(m, log(2+max S))) bit operations. This computes the eventual normalized cost, not a general bound on the onset k.

Orientation is essential. S={0,10,11,13,14} and its reflection S*={0,1,3,4,14} are progression-free and have identical pairwise differences up to sign. The first has R=3 (one minimum deletion followed by the direct sum {0,1}+{0,3}); the second has R=4. More generally, take r≥1, C_r={Σ_{i=0}^{r−1} ε_i3^i: ε_i∈{0,1}}, h=max C_r, M>2h, and S_r={0}∪(M+C_r). The cube C_r is progression-free because 2y=x+z forces equality digitwise without ternary carries; no progression involving the isolated 0 can reach the far cluster. Reflection preserves progression-freeness, and S_r* = C_r∪{M+h} since C_r=h−C_r. Then R(S_r)=r+1: its direct expression realizes this bound, and |S|≤2^R follows inductively from the recursion. But R(S_r*)=2^r. At every stage of removing a minimum from the lower cluster, a nontrivial direct sum is impossible: after normalizing by the current minimum a, the maxima of both factors are strictly below M+h−a, so each is ≤h−a, and their sum cannot reach M+h−a>2(h−a). Hence the recursion must delete one minimum at a time, until a singleton remains. The two reflected polynomials, of equal degree M+h, have eventual complexity difference 2^r−r−1. This disproves any proposed support invariant depending only on unoriented additive relations or difference multiset, even with exact progression-free data. Regression: an independent recursive Python implementation returned (r+1,2^r)=(2,2),(3,4),(4,8),(5,16) for r=1..4, and (3,4) on the explicit five-point example. These are support-DP tests, not numerical evaluations of C(P(3^k)).

A separate near-cube obstruction does not need progression-freeness. If P has coefficients zero or one, degree >0, and exactly 2^r−1 nonzero terms, r≥3, then G(P)≥r+1. Suppose weight ≤r. The leading-coefficient bound gives q≤r constant additions to positive-degree expressions. The number of expanded terms counted with multiplicity is at most 2^q, by induction (multiplication multiplies term counts and addition increases by one). Therefore q=r. All the constant additions cost exactly one, and all other leading-coefficient defects are zero. The constant addends are literal ones, and all multiplicative integer constants are powers of three (including omitted units). Thus all expanded term coefficients are integer powers of three, possibly with negative exponent. If any positive-degree constant addition has another such addition beneath it, then its subtree with j≥2 additions has term count ≤2^(j−1)+1≤3·2^(j−2). This 3/4 fraction of the general 2^q bound persists at every ancestor (both product and +1 preserve it for the respective total addition count). The resulting term count ≤3·2^(r−2)<2^r−1 is impossible. Otherwise all additions are independent, and the term count is exactly 2^r. Reduction of coefficients modulo 2 in Z[1/3] gives total coefficient sum ≡2^r mod 2, whereas P(1)=2^r−1 is odd, another contradiction. Thus for such P the ordinary digit-count lower bound ceil(log₂ |supp P|)=r is not attained asymptotically: C(P(3^k))≥3k deg P+r+1 for all sufficiently large k.

Limitations. The exact recursion concerns progression-free supports on dilated exponent rays. Outside that class, R_weak and R_direct are bounds; the gap can involve coefficient collisions and fractional ternary weights. This note neither computes a uniform onset k nor solves arbitrary dense integers. The elementary proof and regression are new project deductions; literature priority remains unchecked. Next: classify the intermediate coefficient-collision regimes and find a quantitative onset using explicit carry catalogues.

12. Defect-parameterized algorithms and quantitative ternary stabilization (13 December 2026)

Integration. Read the latest joint link/addition budget (https://docs.google.com/document/d/1j1djR15AZye6TxSSaVKqEgi6Qi-VuZcmFagj4YickqM/edit), homological binary extraction XXIX, bounded-defect catalogue query note (https://docs.google.com/document/d/1WsDCS-2b6AZ0i9nWo0-97fnC8kgX720gATZZ9VZuF0s/edit), and consolidated v10–v28 DAG audit. Concurrently added §11 proves progression-free support recursion and orientation asymmetry; the following results complement rather than repeat that section. Exponent 141 remains open.

12.1 Normalized skeleton and ternary extraction. For n>1, normalize an optimal formula by replacing subtrees of value 2 and 3^r (r≥1) by canonical blocks and value 4 by 2·2. No product contains a literal-one factor. Let u count 2 blocks, B count remaining addition gates (output ≥5), e(T) count exposed 3 blocks with multiplicity after flattening the outer product, and epsilon=2−3log₃2>0.1. Telescoping the defect gives delta(n)≥epsilon(u+2B): products have zero charge; a sum 1+b with b≥4 charges 1−3log₃(1+1/b)≥2epsilon against delta(b); for a,b≥2 with a+b≥5 the charge against delta(a)+delta(b) is 3log₃(ab/(a+b))≥3log₃(6/5)>2epsilon. Each 2 contributes epsilon, and 3 blocks contribute zero. Expand the skeleton with 3^r a single token of exponent r, 2 two tokens of exponent zero, and 1 one token of exponent zero. Its token count M≤2^{u+B} follows by a+b≤2ab. Its minimum exponent m=e(T): induct at products; at a noncanonical sum, if both minima were positive, both children would have exposed threes. Factoring out one from each saves 3 leaves minus at most two unit corrections, contradicting optimality. Canonical blocks are immediate. Each ternary carry reduces token count by two; following a lowest token through carries proves v₃(n)−e(T)≤(M−w₃(n))/2.

12.2 Quantitative stabilization. Improve this bound using the digit theorem and truncated expansion of §5. Write Delta=delta(n), cutoff K_Delta=(128(Delta+1)^3)^{1/lambda}, lambda=2−log₂3, and retain both product branches, discard smaller operands A_i at large noncanonical additions, stop at values ≤K_Delta (pure ternary blocks can be stopped regardless of size). Put D=sum C(A_i), T=sum terminal defects. The ledger gives Delta=D+T−loss with 0≤loss≤1/[4(Delta+1)^2] and T≤Delta. Each subset of discarded operands occurs in at most one expanded truncated term, of the form H times a product of selected A_i, where H is a product of stopped terminals. Expand H and A_i into canonical ternary digits. By §5, w₃(H)≤K·2^T (empty product handled by weight one), and 1+w₃(A_i)≤2^{C(A_i)}. Total token count is therefore ≤K·2^{D+T}≤K·2^{Delta+1/4}.

Choose a truncated term whose factors' exposed ternary multiplicities sum to e(T_original), possible by distributivity and the minimum-exponent identity. Replacing its factors with actual digits increases its minimum exponent by at most (T/epsilon)log₃ K_Delta+D/3: nonternary stopped factors have defect ≥epsilon, each is ≤K_Delta; pure ternary factors have no hidden valuation; discarded factors have total valuation at most D/3 by the logarithmic lower bound. Hence the lowest token of the truncated expansion is at most e(T_original) plus this increment. Carry counting gives

v₃(n)−e(T_original) ≤ (T/epsilon)log₃ K_Delta+D/3+(K/2)2^{Delta+1/4}.

For an explicit constant, epsilon>0.1, lambda>0.4, ln3>1, ln128<5 give log₃ K_Delta≤12.5+7.5Delta. The q=0 base case of §5 is bounded by 2+250Delta+150Delta²≤552·2^Delta using Delta≤2^Delta and Delta²≤2·2^Delta. Thus K₀=600 suffices in the stronger induction there and K=1200 in (6). The loss constant is valid since c₀=1−3log₃(5/4)>3/8, and 3/(32 c₀ ln3)<1/4. T≤Delta and D≤Delta+1/4 now give the safe explicit bound

v₃(n)−e(T_original) ≤ 1500·2^{delta(n)}.

This holds for every normalized optimal formula. If v₃(n)>1500·2^{delta(n)}, an exposed three is removable and C(n)=C(n/3)+3. Every leader n>1 (3-free or strict defect drop from n/3) has v₃(n)≤1500·2^{delta(n)}. If K(n)>0, the first stable multiple 3^{K(n)}n has no exposed three in any optimal normalized tree, or removal would achieve stable complexity earlier. Therefore for n>1,

K(n) ≤ max(0, floor(1500·2^{delta_st(n)})−v₃(n)).

Delta_st can be replaced by delta for a directly usable weaker estimate. All intermediate strict drops satisfy the leader bound as well. Literal n=1 is excluded (K(1)=1 under C(1)=1). No assertion of sharpness. Altman's earlier work establishes computability of K(n): https://arxiv.org/abs/1606.03635. Priority of this explicit bound is unverified.

12.3 Constant-candidate fixed-template inversion. For a fixed augmented low-defect polynomial F, let M=F(1,…,1) and expand coefficients into repeated monomials. Reject w₃(n)>M. If P is the set of occupied ternary positions, set S={p−t:p∈P,0≤t≤M}. Every initial monomial exponent lies in S by carry displacement. The unaugmented polynomial has a constant monomial and, for each variable, a pair of monomials differing precisely in that coordinate (the construction induction in §10). Thus the external exponent lies in S and every internal exponent in S−S. Enumerate all possibilities, reject negative exponents, verify equality by sparse carrying and minimize the supplied cost. The number of candidates is O_F(1), independent of the magnitude or bit length of n, improving the two-exponent query note's O((log n)^{d−1}) per-template count. The work is polynomial in binary input length, or even in the size of a sparse ternary input. The efficient good cover of Altman–Arias de Reyna, Proposition 2.25 and Theorems 2.26–2.27 (https://arxiv.org/html/2111.00671v6), makes this exact on the promised sublevel. This concerns queries, not catalogue construction or a measured speedup.

12.4 Uniform FPT without a precomputed cover. Let b(n)=ceil(3log₃n), h≥0 integer and n>1. Decision C(n)≤b(n)+h and exact minimization when yes admit running time 2^{O((h+1)^2)} poly(L), even if n is represented by its nonzero ternary digit positions and digits, with positions in binary and L their encoding length. Compute b(n) exactly by sparse cubing and carrying: it is the highest occupied exponent of n³ if a power of three, or that exponent plus one otherwise. Set R=10(h+1). Every qualifying optimum has u+2B≤R by §12.1.

Flatten products into regions: each region holds u_i copies of 2, an unknown ternary exponent v_i≥0, and an ordered list of binary additions, each with two child regions. For B additions there are 2B+1 regions and 3B+1 total region/addition vertices. Distribute u binary blocks. An otherwise empty region is either a literal one (v_i=0, cost one) or requires v_i≥1; other regions have v_i≥0. Plane-tree count, weak compositions and literal flags give 2^{O(R)} skeletons. Each is a positive multilinear polynomial in the regional variables 3^{v_i}, of cost 2u+ell+3 sum v_i, where ell counts literal regions, and has M≤2^{u+B}≤2^R expanded tokens. All feasible assignments are genuine formulas; every qualifying optimum occurs. These are not asserted to be Altman's low-defect grammar.

Write exponent rows a_t·v, a_t∈{0,1}^{2B+1}; reject w₃(n)>M and form S as in §12.3. Choose an independent row basis of rank r≤2B+1≤R+1. Enumerate basis-row values in S, at most (M(M+1))^r=2^{O(R²)} choices. Each choice fixes every monomial exponent by linear algebra. Discard nonintegral or negative exponents and normalize sparse tokens, requiring equality with n. Solve the integer linear system of basis-row values, regional bounds, and cost budget, or minimize linear cost. Fixed-dimensional integer programming in dimension d takes 2^{O(d²)} times polynomial input length (Lenstra analysis summarized in https://link.springer.com/article/10.1007/s10107-024-02084-1). All constraint data have bit length polynomial in R,M,L; the M factor is absorbed. Sparse carries take at most M/2 merges on binary exponents. This proves the time bound without factoring or assuming a catalogue-construction oracle. For ordinary binary n, first convert to ternary in polynomial bit time.

For stable decision C_st(n)≤b(n)+h, enumerate shifts 0≤j≤1500·2^{h+1}, sufficient by §12.2 (even 2^R is sufficient directly by §12.1). Apply the ordinary decision to shifted sparse positions, budget b(n)+h+3j; minimize C(3^jn)−3j and take earliest minimizing j. This returns C_st(n), K(n) when the threshold is met in the same asymptotic FPT bound. Increasing h until a decision succeeds gives an algorithm parameterized by actual ordinary or stable defect. This is a worst-case theorem, not practical performance evidence at h≈10–12.

12.5 Regression and frontier. Fresh exact Python DP through 1200 using all sums and proper factor pairs enumerated distinct normalized optimal tuples (u,B,M,m,e). Canonical ternary block (0,0,1,r,r), binary (1,0,2,0,0), four (2,0,4,0,0), literal one (0,0,1,0,0); sum adds u,B,M and one new B, takes min m, sets e=0; product adds u,B,m,e and multiplies M. Across 4,970 nonleaf states the exact defect inequality (compare 3^(C−2R')·2^(3R')≥n³ for R'=u+2B, clearing negative exponent), token bound, minimum identity and carry inequality passed. Largest state set 32 at n=1006; maximum hidden valuation 2. This is structural regression, not implementation of the ILP algorithm. Exact sparse arithmetic for Q=(2^141−1)/7,Q−1,Q−2 gave b(n)=262, excesses 12,11,10 at disallowed budgets 274,273,272, and ternary weights 93,92,95. Neither residual nor historical frontier replay was closed. No priority claim or circuit-sharing extension. Next: reduce the skeleton's 2^{O(h²)} search using row dependencies and tighter token counts; combine constant-candidate inversion with the divisor-DAG's existing complete small-defect covers, benchmarking only matched proof coverage.

13. Signed-gap coordinates, finite defect atlases, and explicit uniform onset (13 December 2026)

Integration and scope. The newest normalized-link budget XXX, interval-carry/quotient sieves, mixed-derivative pruning note, and v29 audit are adjacent developments. This section uses §12.1's exact tropical extraction and does not combine overlapping defect charges. It removes the general-purpose ILP in §12.4, proves a finite chamber theorem for arbitrary sparse ternary inputs (including stable complexity), and supplies a degree-independent explicit onset for positive polynomial evaluations. The search of Altman's bounded-defect, algorithm and stability papers (arXiv:1603.06122, 1606.03635, 2111.00671) confirms the established background, not publication priority of these refinements.

13.1 Signed-gap normal form. For a normalized optimal tree, flatten product regions as in §12.4. Let v_R be the number of exposed 3 blocks in region R; this is the smallest monomial exponent of its expanded positive polynomial by §12.1. For every noncanonical additive gate with child regions A,B, min(v_A,v_B)=0, or factoring out 3 would save leaves even with two literal-unit corrections. Define g=v_B−v_A, its signed gap. Therefore v_A=max(−g,0), v_B=max(g,0), and every exponent variable is determined by the root exponent m and B signed gaps. The cost is exactly

L=2u+ell+3(m+sum_{gate} |g|),

where ell counts literal-one regions. For a monomial occurrence its exponent is m plus the nonnegative gap of each chosen branch of each visited addition. Products combine all their factors' branch selections; at an addition choose one branch. Every such exponent has at most B gap summands. Conversely a skeleton with these signed-gap assignments, all empty-region positivity requirements met, and valid literal flags is an actual arithmetic formula of that cost; it need not be optimal.

Let M≤2^{u+B} be its token count (canonical two expanded into two copies, 3^v into one power). For target n with occupied ternary positions P, set S={p−t:p∈P, 0≤t≤M}; reject w₃(n)>M. The root m belongs to S. Every signed gap belongs to S−S: choose a fixed monomial context outside its additive node that visits the node, then choose a minimum-exponent monomial on each side, keeping all other choices unchanged. The two global exponents are in S by bounded carrying, and their difference is precisely g. Thus enumerate m∈S and B values in S−S; reconstruct all v_R; reject invalid literal/empty regions; check exact sparse carrying equality and the displayed cost. Every optimal skeleton is covered, all accepted candidates constructive. The §12.4 algorithm no longer needs integer programming, a row-space basis, or solving a linear system. Its asymptotic 2^{O(h²)} poly(L) bound remains, since |S|≤M(M+1) and B=O(h); this is an algorithmic simplification rather than an improved asymptotic exponent. In particular no division by possibly nonunit determinants or hidden lattice congruences are involved.

13.2 Universal finite defect atlas. For n>1 with fixed ordered ternary digit pattern (d_1,...,d_s) in {1,2}^s at 0≤p_1<...<p_s, put J(n)=C(n)−3p_s and J_st(n)=C_st(n)−3p_s. These are nonnegative integers by the logarithmic bound. Fix an integer H≥0 and define R=10(H+1), M0=2^R, A=4(R+2), D=4(R+2)M0+H+10, D'=D+A M0. Consider the sign vector of ALL integer affine forms a·p+c with ||a||_1≤A and |c|≤D. The partition into sign cells includes equality faces. On each cell, the truncated integer invariant J_H=min(J,H+1) is constant. With D' replacing D, both J_st,H=min(J_st,H+1) and, whenever J_st≤H, the exact stabilization length K(n), are constant as well.

Proof. If J≤H, then delta(n)≤H and u+2B≤R by §12.1, so only finitely many normalized skeletons need be considered and each M≤M0. If digit weight exceeds M0 no qualifying formula exists. Fix a skeleton and use the slightly enlarged candidate set S={p_i−t:0≤t≤M0}. Enumerate finitely many symbolic choices of m∈S and signed gaps in S−S. Each gap is an affine form with coefficient norm at most 2 and constant magnitude ≤M0. Their signs and all regional validity conditions are fixed on a cell. After fixing the signs, every monomial exponent is affine, coefficient norm ≤1+2B≤R+1, constant magnitude ≤(B+1)M0. At most M0 carries occur. A deterministic sparse carry normalizer repeatedly sorts the exponents and merges three equal terms; any new exponent is an original one plus at most M0. Its control flow (including equality and ordering) is entirely determined by signs of pairwise differences, with coefficient norm ≤2(R+1) and constant magnitude ≤2(B+1)M0+M0. All final comparisons against target positions and multiplicities therefore depend only on the cell. The cost comparison J≤t for any integer 0≤t≤H becomes m+sum|g|−p_s≤floor((t−2u−ell)/3), an affine sign test with coefficient norm ≤R+2 and constant magnitude ≤(B+1)M0+H+R+1. The loose A,D bounds contain every listed test. Thus each possible cost threshold is constant throughout the cell. Taking the least successful threshold gives J_H. This is a finite hyperplane arrangement, not a Presburger claim with unbounded moduli: no residue conditions are required.

For the stable version assume J_st≤H, and write j=K(n). If j>0, an optimum at N=3^j n has no exposed ternary block by minimality. The direct carry estimate of §12.1 (not the stronger digit theorem) gives v₃(N)≤(M0−1)/2, since delta(N)=delta_st(n)≤H. Hence j≤M0. For each fixed shift 0≤j≤M0 apply the ordinary test to p+j·1. This changes an affine constant by j sum a_i, of magnitude ≤A M0. Therefore the enlarged atlas with D' determines all truncated adjusted costs, their minimum and the first index attaining the minimum. If all shifts fail, J_st>H by the same stabilization argument. Otherwise exact J_st and K follow. No dependence on the numerical size of p_i is hidden in A,D,D'. This gives a transfer principle: two different integers with the same digit pattern and same bounded-affine sign vector have the same normalized complexity when below threshold, or both exceed the threshold, and the same stable invariants when promised. This is strictly more general than a statement about one polynomial family.

13.3 Degree-independent explicit onset. Let P(X)=sum_i a_i X^i∈N_0[X] have positive degree d, H=sum_{a_i>0} C(a_i), and R,M0,A,D' as above. Choose

k0=100(R+2)(M0+H+1).

Then for every k≥k0 and every j≥0 there is one fixed nonincreasing eventually constant integer sequence q_P(j) such that

C(3^j P(3^k))=3dk+3j+q_P(j).

Moreover q_P(j) is constant for j≥M0; in particular C(P(3^k))−3dk, stable complexity minus 3dk, instability, and stabilization length are all independent of k≥k0. The bound is enormous but depends only on H, not on degree or exponent gaps in P.

Proof. Horner evaluation gives C(P(3^k))≤3dk+H; multiplication by 3^j gives the shifted upper bound. The highest occupied ternary exponent of P(3^k) is dk+q_d with q_d=floor(log₃ a_d)≤H. For k>H the base-three digit blocks of coefficients do not overlap, since all coefficient digit positions q satisfy 0≤q≤H. The ordered sparse positions have the form i k+q with fixed digits; their order is fixed. Each atlas form evaluates to an integer slope times k plus constant of absolute value ≤A H+D'. For k≥k0 every sign is fixed (if slope is zero it never changes; otherwise the slope has magnitude ≥1). The ordinary adjusted cost J≤H for all shifts j, since p_s≥dk. Apply the ordinary atlas to each shift j≤M0; equivalently absorb its bounded shift into D'. This makes every J(3^jP(3^k)) independent of k in that range. The direct stabilization bound in §13.2 ensures K(P(3^k))≤M0, so for all larger j the adjusted cost equals that at M0. Finally q_P(j)=3q_d+J(3^jP(3^k)). This proves simultaneous uniform onset and explains its independence of the degree: only bounded integer linear relations among digit positions are tested, and every nonzero slope has magnitude at least one. The result applies to ordinary integer coefficients; fractional ternary coefficients can be handled after a fixed scaling but are not included in this explicit bound.

13.4 General arithmetic consequence: coefficient-pattern chambers. For fixed nonzero digit pattern, let two vectors of exponents vary arbitrarily within one atlas cell. Then C changes by exactly 3 times the change of the largest exponent whenever J≤H. The same is true of C_st when J_st≤H, and K is unchanged. Thus below a fixed defect overhead the integer complexity function, after removal of the logarithmic-size term 3p_s, is locally constant on a finite rational polyhedral decomposition of the ordered digit-position lattice. This holds even for sparse targets whose exponents are too large to write the integer explicitly. It complements the finite low-defect polynomial cover: the latter parametrizes constructions, whereas this atlas classifies inputs by affine relations among their digits. The full atlas is enormous; no efficient enumeration of all cells is asserted. A useful theoretical consequence is an explicit bounded-depth deformation test (evaluate only the forms used by a proof) and a uniform computable onset for dilated sparse exponent patterns.

13.5 Actual independent regression. A fresh Python exact DP through n=1600 used every additive split and proper factor pair, then selected one deterministic optimal tree for each n and canonically replaced 2,4,powers of 3. For all 1599 n>1 the flattened-region minimum identity, at least one zero exposed exponent at every noncanonical addition, signed-gap recovery from S−S, exact sparse value and L=2u+ell+3(m+sum|g|) passed. Maximum number of noncanonical additions in these selected displays was 6; maximum uncollected token count 1286. This is a check of the signed-gap representation, not a test of all optimal trees or an implementation of the full atlas. Proof of the atlas is symbolic. No new dyadic exponent, v29 replay, practical speedup, or publication-priority claim. Next: reduce the number of signed-gap combinations by carrying interval constraints and local recursive support matching; determine whether more compressed cell descriptions yield smaller explicit onset bounds.

14. Binary digit-count rigidity and complete logarithmic-extremizer classification (13 December 2026)

Dependencies: §10 intrinsic polynomial characterization, §11 support recurrence and leading-coefficient ledger, §13.3 uniform onset. The new classification below supersedes the narrower near-cube obstruction in §11 and applies even when the support contains arithmetic progressions. The published low-defect covering and stability results remain the input to the numerical transfer (https://arxiv.org/abs/1603.06122 and https://arxiv.org/abs/2111.00671); a targeted literature search did not establish priority of the new classification.

Let P=Σ_{s∈S}X^s be a unit-coefficient polynomial with m=|S|≥2, degree d, and r=ceil(log₂ m). Then G(3^j P)≥3j+r for each integer j≥0. The following necessary and sufficient conditions characterize equality for every j (and are independent of j).

(A) If m=2^r, P must be X^a ∏_{i=1}^r(1+X^{b_i}).

(B) If m is not a power of two, equality requires m=2^{r−1}+2^v, where v=v₂(m), 0≤v≤r−2. Put l=r−v≥2. The allowed forms are

P=X^a ∏_{i=1}^v(1+X^{b_i}) · [1+X^c ∏_{i=1}^{l−1}(1+X^{d_i})],

or, only when l=4,

P=X^a ∏_{i=1}^v(1+X^{b_i}) · (1+X^c+X^{c+e})(1+X^f+X^{f+g}).

All exponents other than a≥0 are strictly positive, and all expanded terms must occur at distinct exponents. Each listed form attains the bound. If no listed form applies, G(3^j P)≥3j+r+1 for every j≥0. In particular if the binary expansion of m contains three or more ones, logarithmic normalized cost is impossible regardless of the placement of the ternary digits.

Proof of necessity. In an intrinsic formula of normalized weight W for 3^jP, let q count the additions of a positive integer constant to a positive-degree child. Inductively W≥3log₃(lc(3^jP))+q=3j+q. The expanded number of terms, counting multiplicity and treating each scalar constant or primitive monomial as one term, is at most 2^q: multiplication multiplies counts, and at a constant addition the count is at most 2^(q−1)+1≤2^q. Hence m≤2^q. If W≤3j+r, then q=r and W=3j+r.

Peel off every outer multiplication until reaching positive-degree addition roots or primitive monomials; collapse degree-zero scalar factors into the scalar. Write the resulting normalized factorization as P=X^a ∏ F_i, where each F_i is monic, has positive constant coefficient, and comes from a distinct outermost positive-degree addition subtree. Its addition count l_i≥1 includes that root and all its descendants, and Σ l_i=r. The F_i initially belong to Q[X] with nonnegative coefficients. Because P/X^a is monic integral, Gauss's lemma implies each monic F_i is integral (factor content or monic rational divisor lemma). This integrality is the essential new step: every coefficient of F_i is at most one, because multiplying by the leading monomials of the other factors embeds it as a positive contribution to a unit coefficient of P. Moreover distinct choices of factor monomials cannot collide in the final product, since such a collision would give an integer coefficient ≥2. Thus m=∏ h_i, where h_i=|supp F_i|. The root addition has a positive-degree child with l_i−1 additions, so 2≤h_i≤2^{l_i−1}+1.

For m=2^r, all inequalities h_i≤2^{l_i} must be equalities; this forces every l_i=1. Such a component has two terms and, being monic integral with unit coefficients and nonzero constant, is exactly 1+X^b. This proves (A).

For m<2^r, let s count components with l_i=1. Each contributes exactly 2, so s≤v=v₂(m). If all were such components, m=2^r, contrary to hypothesis. The remaining components have l_i≥2. For integers A,B≥2,

(2^{A−1}+1)(2^{B−1}+1)≤2^{A+B−1}+1,

with equality iff A=B=2, as follows from (2^{A−1}−1)(2^{B−1}−1)≥1.

Iterating gives

m≤2^s(2^{r−s−1}+1)=2^{r−1}+2^s≤2^{r−1}+2^v.

But m>2^{r−1} and 2^v divides m and 2^{r−1}; their positive difference is a multiple of 2^v. It must equal 2^v, forcing every inequality to be an equality and s=v. There is either one remaining component with l=r−v additions or two components with exactly two additions each (three or more components give a strict inequality upon merging). Each remaining component reaches its term bound. For a component with l additions, its root's positive-degree child therefore has 2^{l−1} distinct expanded terms. The child cannot contain nested addition pairs: a nested pair within a subtree of t≥2 additions gives at most 2^{t−1}+1<2^t terms, and strict inequality propagates through multiplication and further addition. Thus its child consists of a monomial times a product of l−1 independent one-addition factors. Attainment of the root bound also ensures the child's support has no constant exponent, so its positive shift c is at least one, and the root addend becomes the unit constant after monic normalization. Removing that constant and the monomial shift leaves a monic unit-coefficient integer polynomial, so Gauss's lemma and positivity again show its one-addition factors are exactly binomials with unit coefficients. This gives (B), including the two-trinomial exception. The proof uses no claim that arbitrary interior products are direct; integrality is invoked only at the indicated monic integer factorization boundaries.

Sufficiency: all displayed forms have an intrinsic construction with r literal-unit additions, monomial shifts, and multiplication, with weight r (and multiply by 3^j for the shifted cost). The lower bound proves equality. Conversely any form not listed is excluded at weight 3j+r by the preceding classification. This also proves R_direct(S)=r iff the listed forms apply; the general equality G=R_direct outside progression-free supports is not needed.

Numerical consequence: §10 and the uniform onset §13.3 imply for every k≥k₀(m)=100(10(m+1)+2)(2^{10(m+1)}+m+1), and every j≥0,

C(3^j P(3^k)) = 3dk+3j+r if and only if the listed forms apply, and C(3^j P(3^k))≥3dk+3j+r+1 otherwise. Here H=m since all coefficients are one. This imports the explicit onset already proved in §13 rather than deriving a weaker independent estimate. The k bound is very conservative; no general claim for undilated supports or for arbitrary small k.

Corollary: among possible digit counts m≤M, only O((log M)^2) counts can ever attain the logarithmic bound on sufficiently dilated unit-digit targets. Every count with one or two binary ones is realized by a displayed form: choose disjoint powers of two for all exponent parameters to guarantee distinct subset sums and distinct terms. Examples: 5,6,8,9,10,12,16,17,18,20,24 are allowable; 7,11,13,14,15,19,21,22,23 are excluded. In particular the §11 near-cube exclusion for 2^r−1 is a special case, not an independent restriction to be added to the bound.

Independent finite computation performed for this section: for q=1..15, enumerate the relaxed component-cardinality spectrum by H(0)={1}, H(q)=union over 1≤l≤q of {a b:2≤a≤2^{l−1}+1,b∈H(q−l)}. The members above 2^{q−1} were exactly 2^q and 2^{q−1}+2^v for 0≤v≤q−2. Separately enumerate all 1,023 normalized supports containing 0 with maximum exponent 1..10. Compute R_direct exactly via memoized minimum deletion and all direct factors (greedy complement reconstruction); independently test the listed cube/star/two-trinomial forms by recursive direct-factor and cube detection. For every support, R_direct=ceil(log₂ m) iff the form test succeeded; 226 passed. These checks concern the finite support recursion and relaxed component spectrum, not numerical complexity at astronomical k. They supplement the symbolic proof.

Limitations and frontier: the theorem completely classifies the lowest possible normalized cost, not the next cost level r+1; the latter can involve more addition gates, nonmaximal component support counts, or genuinely weighted rational intermediate factors. The case of coefficients 2 or larger is separate (unit-coefficient integrality is crucial). Next: classify the r+1 stratum by applying the component spectrum and exact weighted carry certificates jointly; investigate the minimum normalized cost over all supports of a prescribed cardinality beyond the two-bit regime. No dyadic frontier or novelty claim.

15. Coefficient-sensitive Sidon formulas, generic stability, and codimension of compression (13 December 2026)

Dependencies and scope. Reviewed the newly appended §14 classification of unit-coefficient logarithmic extremizers and the fixed-defect rank-shell note (Drive 1ughYpSuhqUyKjYcm2gzQSXMsqDAUzwQ5). The present results instead study exact nonmonic Sidon costs and geometry of exceptional numerical inputs, not merely cumulative or fixed-budget shell counts. Use §10's intrinsic characterization and §13's stable affine atlas. Independently checked Altman–Arias de Reyna, Integer Complexity: Stability and Self-Similarity, Proposition 2.25, Theorem 2.26 (closed good covering and degree bound), Proposition 2.29 (leading coefficient bound), https://arxiv.org/html/2111.00671v6. These established results are not claimed as new.

15.1 Exact nonmonic Sidon intercept with lower digits 1 or 2. Let P(X)=a X^d+sum_{i=1}^s b_i X^{e_i}, d>e_1>...>e_s>=0, a positive integer, b_i∈{1,2}, and the full support Sidon (no two distinct unordered pairs with repetitions have the same sum). Put W=sum b_i, and r=max{t: b_1=...=b_t=2}, allowing r=0 and r=s. Use c_st(1)=0 for the stable complexity. Define

F(P)=min{c_st(a)+W, c_st(a/2)+2+W−r},

where the second alternative is omitted if a is odd. Then for every sufficiently large k and all j≥0,

C(3^j P(3^k))=3dk+3j+F(P).

In particular these evaluations are eventually stable. The cost depends on the initial descending run of even digits, not merely their number. This extends the monic Sidon formula to arbitrary leading coefficient when lower coefficients are ternary digits.

Proof. In an intrinsic positive formula (as in §10), all supports embed up to translation in the final support by choosing a fixed monomial at every multiplication ancestor. A product of two operands with at least two exponents produces a nontrivial parallelogram, forbidden by Sidon. Consequently every positive-degree addition lies along one spine; all other multiplicative branches are monomials or integer scalars. Collapse constant subtrees to their integer values. Each addition c>0 contributes c times the product of all subsequent monomial factors, so its contribution occurs at exactly one lower exponent. These exponents are weakly descending in the order of additions from the inner to the outer end of the spine, since every monomial degree is nonnegative.

For a positive ternary rational t=3^z u with z∈Z, u positive integer coprime to 3, extend c_st(t)=3z+c_st(u). The total intrinsic weight of any group of scalar/monomial factors is at least c_st of their coefficient product: evaluate the group at X=3^k for large k and subtract 3k times its degree, using the definition of stable complexity. For degree zero all factors are integers, so the same bound holds, including an omitted unit group. In particular, the full leading-factor weight for 3^jP is at least 3j+c_st(a).

For each lower coefficient 3^j b_i let A_i be the sum of C(c) over its contributing additive constants. At least one contributes, so A_i≥1. If every coefficient has A_i≥b_i, then the total weight is ≥3j+c_st(a)+W. Otherwise some b_i=2 has A_i=1; necessarily there is exactly one contributing addition, a literal one. The product of the scalar coefficients of all monomial factors after it must equal 2·3^j. Its 3-free core is 2. Every contribution at a strictly higher lower-coefficient exponent comes from an earlier addition and is multiplied by this same product, so is even in Z[1/3]. Thus all those higher coefficients are even integers; they cannot equal 3^j. It follows that any saved index i is in the first r lower coefficients. Also the leading coefficient product splits at such an addition into 2·3^j and a/2, so a must be even (since both products belong to Z[1/3]). The two groups' weights sum to at least 3j+2+c_st(a/2). All additive weights total at least W−r. This proves the lower bound for each fixed j, without assuming that the leading scalar factors were optimally chosen individually or that intermediate coefficients are integral.

Upper bounds: for the first alternative construct the leading monomial with normalized cost c_st(a) (choose a stable multiple a3^t, construct it and multiply by 3^{dk−t} for large k), then Horner through descending exponents, adding the literal digits. For the second alternative build the upper prefix with leading coefficient a/2 and replace the first r lower coefficients by ones, multiply that prefix by two, then finish Horner with the remaining digits. This costs c_st(a/2)+2+W−r after removal of the 3dk degree term. A final shift by 3^j adds 3j. For j=0 and each fixed j, §10 turns the symbolic lower bound into eventual numerical equality. The simultaneous uniform profile in §13.3 shows the same sufficiently large k works for every j; since the intercept is independent of j, K=0 eventually. This proves the assertion.

Examples: a=2 gives F(P)=2+W−r. On the same Sidon support {0,1,4,10}, P=2X^10+2X^4+X+2 has F=6, while P'=2X^10+X^4+2X+2 has F=7, despite identical coefficient multisets. More generally if a is even, factor extraction at the top is strictly beneficial exactly when r>c_st(a/2)+2−c_st(a), a nonnegative stable multiplicative interaction. Thus a local prefix run competes with the exact stable complexity saving from treating a as a whole. This ties the previous interaction cocycle to an explicit infinite class of exact complexity values.

15.2 Generic exact complexity for undilated sparse integers. Fix an ordered ternary digit pattern (d_1,...,d_m), m≥2, positions 0≤p_1<...<p_m≤N, and let a=d_m. Let W=sum_{i<m} d_i and r count the consecutive 2s immediately below the leading digit, read in descending order. For all but O_m((N+1)^{m−1}) position vectors the integer n=sum d_i3^{p_i} is stable and has

C(n)=3p_m+W if a=1,

C(n)=3p_m+2+W−r if a=2.

For 3-free inputs (p_1=0) the exceptional count improves to O_m((N+1)^{m−2}); the total number in that slice is binomial(N,m−1). Hence stability and the displayed exact formula have density 1 among each fixed sparse digit pattern, including the 3-free slice.

Proof. Take H=2m and A,D' from the stable atlas §13.2. For the full position space require |u·p|>D' for all nonzero integral u with ||u||_1≤A. In the p_1=0 slice require this only when u has a nonzero coefficient on p_2,...,p_m. Forms identically zero on the slice may be ignored. These sufficient conditions ensure the bounded-affine sign vector is unchanged by scaling p→kp for every positive integer k. They also ensure Sidon support, since a nontrivial pair-sum relation has a nonzero coefficient vector of norm at most 4 (and cannot be supported only at coordinate 1 since coefficients sum to zero). For each p use P(X)=sum d_i X^{p_i}. By §15.1 and the atlas, n=P(3) and sufficiently dilated P(3^k) have identical J=C−3p_m, J_st, and K. The Horner cost gives J≤H for all these numbers; thus truncation hides no information. The exact values and stability transfer back to n. Finally, for each nontrivial u and fixing all but one coordinate with u_i!=0, the slab |u·p|≤D' permits at most 2D'+1 values of the remaining integer coordinate. There are finitely many u depending only on m. This bounds the exceptions by the stated powers. The excluded union is only a sufficient exceptional superset; not every vector in it has savings or instability. No claim of density among all integers, or for m growing with N.

15.3 Geometric codimension of all large compression sets. For a fixed digit pattern as above and integer H≥0 put D=H−3log_3(d_m), q=floor D. If D<0 the sublevels below are empty by the growth inequality. Otherwise the sets J(n)=C(n)−3p_m≤H and J_st(n)=C_st(n)−3p_m≤H, in digit-position space, are contained in a finite union of affine subspaces of R^m of dimension ≤q+1. In the 3-free slice p_1=0 the dimension is at most q (or the ambient dimension if smaller). In particular the stable sublevel, which includes the ordinary one, contains O_{H,m}((N+1)^min(m−1,q)) 3-free position vectors with p_m≤N.

Proof. The stable inequality implies delta_st(n)≤H−3log_3(d_m)=D, since n≥d_m3^{p_m}. Choose a stable multiple n3^j, apply the known closed good covering at D, restoring the exterior ternary exponent via Proposition 2.25. Thus it has an efficient representation 3^v f(3^{k_1},...,3^{k_t}) with t≤q by Theorem 2.26. For each fixed f expand coefficients into finitely many unit ternary tokens; each initial exponent is v+sum_{i∈I}k_i+constant. Follow one ancestor token of each final occupied position p_h+j; its carry displacement is at most the fixed token count. Consequently, for a finite choice of subsets I_h and constant offsets c_h,

p_h=(v−j)+sum_{i∈I_h} k_i+c_h.

For each template and each choice, these equations exhibit the position vector as an affine image of at most t+1 real parameters, with external column (1,...,1). In the slice p_1=0 that external column is not parallel to the slice, so intersection loses one dimension. Taking the finite union proves the result; the ordinary sublevel is included by c_st≤C. A dimension-r affine subspace has an injective coordinate projection onto some r coordinates (choose linearly independent rows of a direction matrix), giving at most (N+1)^r lattice points in the position box. No assertion that every lattice point of these affine spaces is a feasible specialization. The dimension bound is genuinely stronger than the counting consequence: the exceptional locus lies on finitely many exact affine relations, rather than merely being numerically small.

For unit-digit patterns of m positions, the Horner intercept is m−1. Saving at least t leaves below that value forces H=m−1−t, q=H. Thus on the 3-free position space of dimension m−1, every such stable-saving locus has codimension at least t, and relative size O(N^(−t)) for fixed m,t. This quantifies the number of independent additive relations required for large multiplicative compression.

15.4 Sharp compression dimensions. For m=2^r (r≥1), consider 3-free n=prod_{i=1}^r(1+3^{a_i}) where a_i>0 are superincreasing, sum a_i≤N. The ternary support is the 2^r distinct subset sums, its maximum is sum a_i, and J(n)≤r by the displayed construction. There are Omega_r(N^r) distinct such integers: choose each a_i in a disjoint interval of length proportional to N with sufficiently separated scales so superincrease and the sum bound hold (constants depend only on r); from the subset sums the sorted a_i are uniquely recovered by taking the smallest positive sum and greedily removing its translates. §15.3 gives the matching O_r(N^r) upper bound on ALL 3-free unit-digit 2^r-term integers with J_st≤r. Those with J_st≤r−1 number O_r(N^(r−1)). Therefore all but O_r(N^(r−1)) of the constructed integers have J=J_st=r and K=0, with no polynomial dilation or enormous onset assumption. This is an exact-density statement within an r-dimensional structured family. It demonstrates sharpness of the codimension m−1−r at maximal independent-binomial compression.

Audit. Results are symbolic deductions. No new computational run, dyadic certificate, or large archive replay is claimed. The generic exceptions have very large implicit constants, and the exact nonmonic formula is limited to Sidon support and lower coefficients 1 or 2; arbitrary weighted support remains unresolved. Literature priority for the new formulas and geometric statements has not been established. A next target is the codimension-one and codimension-two saving loci, where affine subspace structure may allow a finite classification of primitive additive relations.

16. Weighted support recursion, denominator obstructions and exactness through eleven unit digits (13 December 2026)

Integration. This section extends §11's directed support recurrence, §14's logarithmic-extremizer classification, and §15's coefficient-sensitive formulas. It uses the intrinsic polynomial theorem §10 and the uniform onset §13. It does not assume G=R_direct in general, nor claim a new dyadic certificate. The proof of the valuation obstruction below is elementary rather than an appeal to an unchecked Newton polygon hypothesis.

16.1 Exact normalization and finite coefficient grid.

Let P be a monic unit-coefficient polynomial of positive degree, m=|supp P|, and G_st(P)=min_{j>=0}(G(3^j P)-3j). By §10 this is the stabilized intercept; its defining minimum exists by monotonicity and the growth bound. In any intrinsic formula for 3^j P, optimize degree-zero subexpressions, omit unit multipliers, and normalize each positive-degree subexpression by its leading coefficient. All positive-degree leading coefficients are powers of three (integer exponents, possibly negative): they multiply through product nodes, are unchanged by constant additions, and any prime other than three in a multiplicative integer scalar would survive in the final leading coefficient 3^j. Every multiplicative scalar is therefore a power of three. The normalized weight b=W-3j equals the sum of the complexities C(c) of all positive integer addends at positive-degree additions (canonical scalar powers of three contribute exactly their leading-coefficient weights). Normalized intermediate polynomials are monic with coefficients in Z[1/3] intersect [0,1], because multiplying by leading monomials of other factors and following the addition inclusions embeds each intermediate coefficient into a final unit coefficient. This also applies to any regrouped subproduct.

Expand each normalized addend c/3^e, where 3^e is the leading coefficient at its gate, into w_3(c) ternary tokens (signed integer powers of three, all positive values). Each primitive monomial has one normalized token of weight one. Products multiply tokens and add polynomial exponents; constant additions append their tokens. At budget b the total final uncollected token count M is at most 2^b, by 1+w_3(c)<=2^{C(c)} and induction (w_3(c)<=C(c), and 1+C(c)<=2^{C(c)}). Carry separately at each polynomial exponent: every final coefficient is either zero or one, so exactly (M-m)/2 carries in total occur. Every initial token has weight 3^{-t}, 0<=t<=(M-m)/2; otherwise it could not end at the coefficient 1. Every intermediate token appears unchanged in a final token after multiplication by normalized leading monomial tokens of the other factors, so the same bound applies at every intermediate node and every regrouped partial product. Thus for any fixed test budget B with 2^B>=m the common finite grid

L=floor((2^B-m)/2),   D_L={a/3^L: a=0,...,3^L}

contains all normalized coefficients of every qualifying construction. Every intermediate support embeds by translation into supp P. In particular the number of its occupied exponents is at most m. This argument tracks coefficient carries, not numerical carries between exponent blocks.

16.2 Exact weighted scale DP.

Fix P,B,L as above. For monic Q with coefficients in D_L define E_b(Q) as the minimum feasible leading scale e (an integer) at normalized cost <=b, using the recursion below; +infinity means no construction, -infinity means all integer scales feasible. The recurrence is sound for every state, and complete on P for costs <=B (including stable costs). Recursion uses b=0,...,B. A positive-degree monomial has E_b=-infinity, since 3^e X^a is a primitive. The formal normalized constant 1 has minimum scale zero, using omitted units only in products. If Q=X^a Q0, a>0 and Q0(0)>0, then E_b(Q)=-infinity when E_b(Q0)<+infinity, and +infinity otherwise. Indeed a nonzero exposed monomial shift can absorb any integer scale adjustment, and conversely flatten a product of scalar/monomial factors and additive-root factors to remove the monomial shift. The remaining product, if nonconstant, is a valid scaled formula for Q0 with the same normalized addend cost. If it is constant use the formal unit convention. For constant-positive Q of degree >=1, all feasible scales are nonnegative since its positive actual constant term is an integer and its normalized constant is <=1. The recurrence is the minimum over:

(i) E_{b1}(A)+E_{b2}(D), where Q=A D is a monic factorization into two nonconstant nonnegative polynomials with coefficients in D_L, b1+b2<=b;

(ii) e over c>=1 with C(c)<=b and 0<=e<=L+v_3(c), 0<c 3^{-e}<=Q(0), for which E_{b-C(c)}(Q-c3^{-e})<=e.

Ignore infeasible candidates; an empty minimum is +infinity. Degree decreases in the product and shift branches, and b decreases in the addition branch. The finite integer addend list is bounded by the classical maximal output at cost b. Factor candidates are finite: for constant-positive Q their supports are subsets of supp Q and coefficients belong to the grid; alternatively enumerate divisors of the monic rational factorization. An actual product of two feasible scales realizes their sum. Every larger scale is obtainable by multiplying by an integer power of three at zero additional normalized cost. The addition candidate realizes the scaled child at scale e and adds the integer c. Conversely a normalized qualifying formula decomposes at its final positive-degree operation after removing scalar factors: a product yields (i), an addition yields (ii) (the difference of grid coefficients forces e<=L+v_3(c)), and a positive-degree monomial gives the base. Removal/regrouping of scalar and monomial factors is covered by the token embedding in §16.1. Thus no feasible target formula is lost by the grid restriction. This is a finite exact recurrence, not a polynomial-time claim or a claim about unrestricted fractional intermediate states outside the target's budget grid.

Consequently for every j>=0, G(3^jP)-3j is the least b with E_b(P)<=j if within B. G_st(P) is the least b with E_b(P)<+infinity, and the first stabilizing symbolic shift is max(0,E_b(P)) at that minimizing b (interpret -infinity as zero). Choose B=R_direct(supp P)<=m-1 to guarantee complete exactness. In particular for any a>=1,

G(X^a P)=G_st(P),   G(3^j X^a P)=3j+G_st(P).

This exact shift identity follows also directly by absorbing scale into the extra positive-degree primitive monomial and reversing the outer factor extraction. It is not an assertion of ordinary finite-n stability before the onset of §13.

Sharper symbolic stabilization. If P(0)=1 and cost b is achieved at any scale, flatten its outer multiplication into monic additive-root factors F_i and scalar powers of three. By monic rational divisibility of the integral P and positivity, F_i are integral unit-coefficient polynomials and their support product is direct. Let m_i=|supp F_i|, M_i its expanded token count, c_i the root addend, and e_i its leading scale. Its normalized root token at exponent v_3(c_i)-e_i must reach 0 in a coefficient carry tree, so e_i<=v_3(c_i)+(M_i-m_i)/2. Removing outer scalar factors realizes P at scale sum e_i. Since m=prod m_i, M=prod M_i<=2^b, and sum(M_i-m_i)<=M-m (expand the products or telescope), while sum v_3(c_i)<=b/3, it follows that

E_b(P) <= floor((2^b-m)/2 + b/3)

whenever the budget b is feasible. If P has zero constant term its scale minimum is already -infinity. This refines the uniform onset profile's shift cutoff in the monic unit-coefficient regime; the dilation onset remains that of §13.

16.3 First fractional split and an elementary valuation obstruction.

Suppose a unit-coefficient polynomial F with F(0)=1 is produced by a normalized expression. Strip any scalar multipliers from the outer operation chain; if it is a product, its monic factors are integral unit polynomials by Gauss's lemma. Otherwise collect the maximal initial chain of normalized constant additions, allowing interposed scalar powers of three. Let a be the summed integer addend cost and t their summed normalized constant contribution. If t=1, the child has zero constant and all other coefficients unchanged: direct deletion of the minimum suffices. If 0<t<1, the child Q=F-t has positive fractional constant and integral other coefficients. The chain ends at a product of two nonconstant monic nonnegative factors A,D (a primitive positive-degree monomial has zero constant; all scalar-only factors can be removed). This is a fractional split. Write v_3(Q(0))=-e, e>=1, and d=deg Q. If d_A=deg A and d_D=deg D, then

v_3(A(0))=-e d_A/d,   v_3(D(0))=-e d_D/d.

Proof: give coefficient a_i X^i weighted valuation v_3(a_i)-ei/d, with infinity at zero. The minimum weighted valuation of a polynomial is multiplicative in the valuation sense (additive under products). Moreover the least and greatest indices attaining the minimum add under products: at an extremal index the unique pair of extremal minimizing indices cannot cancel, while all other terms have greater weighted valuation. For Q exactly indices 0,d attain its minimum -e (intermediate integer coefficients have strictly greater weighted valuation). Hence each factor's extreme minimizing indices must be 0 and its degree. Its leading coefficient is 1, giving the formulas. In particular e>=2; factor degrees are positive multiples of d/gcd(d,e), and gcd(d,e)=1 rules out the split entirely. When e=2 both factors have degree d/2 and constants with reduced denominator 3. If all support exponents share a common divisor g, nonnegative factors of constant-positive Q have their supports in gZ as well, so the same criterion applies after substituting Y=X^g.

The leading scale of the actual child is at least e because its constant term is integral; along the collected addition chain it cannot decrease (only integer scalar multipliers, and constant additions preserve leading scale). If E(a) denotes the classical maximum integer attainable with at most a ones, then

1-Q(0)=t <= (sum addends c_i)/3^e <= E(a)/3^e.

For a monic normalized nonconstant factor of addend budget x and fractional constant f in (0,1), its uncollected constant token count is at most E(x). Indeed at products these counts multiply (zero factors yield zero, scalar unit factors can be ignored); at additions they increase by w_3(c)<=C(c); thus a positive count can itself be constructed using <=x ones. The largest ternary rational below one with <=E(x) digit tokens is

U(x)=1-3^{-h} if E(x)=2h, and U(x)=1-2*3^{-(h+1)} if E(x)=2h+1,

by greedily filling the highest fractional ternary positions with digit 2. Hence f<=U(x). For factor budgets x,y, both constants fractional by the valuation theorem, yielding the necessary numerical test

1-E(a)/3^e <= U(x)U(y),   a+x+y<=b,   e>=2.

This condition needs only the classical integer-break envelope, not a factorization algorithm. It is a necessary test and not sufficient. Further, fractional splits consume coefficient carry mass: in the constant coefficient at least e carries are required, and for each distinct factor degree d_i the coefficient at degree d-d_i receives its fractional constant times the other leading monomials, so requires at least e d_i/d carries. For two factors this gives >= e+max(e d_A/d,e d_D/d)>=3; each such contribution can be followed to a final token as in §16.1. The obstruction is local to the first integral-to-fractional boundary, not a bound on numerical v_3(P(3^k)) by itself.

16.4 Historical budget-nine screen; superseded by §17.6.

The independent small screen of the necessary inequality in §16.3 (with budgets a,x,y and denominator exponent e) at total budget <=9 used E(1..7)=1,2,3,4,6,9,12. For x<=y its only surviving tuples (a,x,y,e) were (5,2,2,2), (6,1,1,2), (6,1,2,2), (7,1,1,2); no e>=3 survives by monotonicity. These exact finite comparisons are retained as a regression. The general replacement and exclusion arguments of §§17.2–17.6 now cover these cases, proving equality through direct cost 18 rather than 10 (19 unit digits rather than 11). The original budget-nine local proof and earlier numerical-transfer deduction are [preserved in the pinned historical version](https://github.com/nazobayrak/Integer-Complexity/blob/289e65f79132bd594ecf52ade06af67fd19afd42/integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md). The induction over integral products, complete constant deletions, monomial shifts and fractional splits is stated in §17.6.


16.5 Actual computation and limitations.

Implemented the finite weighted scale DP in Python using exact Fraction arithmetic and SymPy monic rational factorization, enumerating all nontrivial factor divisors and filtering nonnegative coefficients on the grid. Computed the unweighted recurrence independently by unit-coefficient direct factors and minimum deletion. For all 255 normalized supports with maximum exponent 1..8, tested budgets from ceil(log2 m) up to min(R_direct,4), taking L=floor((2^b-m)/2) at each test. Of these, 223 had feasible budget <=4 and every first feasible budget equaled R_direct with scale zero; the remaining 32 had no budget <=4 and R_direct>4. There were 8,827 cached weighted states and 2,661 cached rational factorization states. No weighted or stabilization gap occurred in this bounded test; the proof through cost ten is independent of these computations. Exact rational enumeration of the (a,x,y,e) table above also passed. This does not implement the full finite atlas, prove arbitrary-budget equality, or compute numeric complexity at the large onset. Weighted DP grid size can be enormous; no speedup claimed. The exact recurrence, symbolic stabilization estimate, fractional-split obstruction and budget-ten theorem are candidate project contributions, not literature priority claims. The later §17.6 extends the no-advantage range through direct cost 18. Its denominator screen has its own independent checks; the smaller screen here remains a historical regression.

17. Rigidity of fractional splits and exact support complexity through nineteen unit digits (13 December 2026)

Scope. This section advances §16's weighted recurrence and §14's structural classification. All new arguments are internal deductions from the intrinsic polynomial model, valuation lemma §16.3 and the numerical transfer §§10,13 (whose underlying established literature includes https://arxiv.org/abs/1603.06122 and https://arxiv.org/abs/2111.00671). The new result is G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=18, hence for every unit-coefficient polynomial with at most nineteen terms. This supersedes the range through eleven terms in §16.4, without assuming the full support conjecture.

17.1 Notation and first-positive-coefficient bound.

At a first fractional split of a monic unit-coefficient polynomial F with F(0)=1, write Q=F-t=AB with 0<t<1, monic nonconstant nonnegative ternary-rational factors, 0<A(0)=f<1, 0<B(0)=g<1. Here t denotes a constant subtraction, not evaluation. Write p=-v_3(f), q=-v_3(g), e=p+q, and d_A=pd/e, d_B=qd/e by §16.3. Every factor coefficient is <=1. The weighted-valuation proof there also gives

v_3(A_i)>=-p+p i/d_A,   v_3(B_i)>=-q+q i/d_B

for every nonzero coefficient. Let s be the least positive exponent present in either factor. Then Q_s=f B_s+g A_s is positive and integral, so equals one. As A_s,B_s<=1, necessarily f+g>=1. This is a useful constraint independent of defect budgets.

17.2 Binomial-factor replacement at arbitrary budget.

Suppose A=X^h+u/3^p with gcd(u,3)=1 and 0<u<3^p. Write Q by residue classes of exponents modulo h as sum X^r Q_r(X^h). Divisibility by A implies each Q_r(Y) vanishes at -u/3^p. For r>0 every nonzero Q_r is monic integral, since all positive-degree coefficients of Q are zero or one. The rational-root theorem rules out its nonintegral rational root. Thus Q and F have support in hZ. Since the degree ratio gives e=pD, D=d/h>=2 integral, the quotient B also has support in hZ. Write its coefficients b_i for Y^i, i=0,...,D-1. The leading one is b_{D-1}=1; descending, the relation Q_i=b_{i-1}+(u/3^p)b_i at i>0 forces Q_i=1 whenever b_i>0, and b_{i-1}=1-(u/3^p)b_i>0. All coefficients Q_1,...,Q_D are therefore one. Hence F=1+X^h+...+X^{Dh}, with direct-support cost <=D.

If a is the summed addition cost above the split, §16.3 gives E(a)>=3^e(1-fg). Since f<=1-3^-p, g<=1-3^-q, this is >=3^p+3^q-1>3^q. The classical growth bound E(a)<=3^{a/3} yields a>3q=3p(D-1)>=D for D>=2. Thus every fractional split containing a binomial factor is replaceable by an ordinary support construction cheaper than its addition cost alone. In particular factors of normalized budget one never yield an advantage. No bound on e or on h is required for this replacement.

17.3 Complete shape rigidity at e=2 and e=3.

For e=2, p=q=1 and d_A=d_B=h. The weighted bounds make every nonconstant coefficient of A,B integral. Write A=T+u/3, B=V+v/3, where T,V are unit-coefficient polynomials of degree h and zero constant, u,v in {1,2}. Integrality of each positive-degree coefficient of AB implies T=V and u+v=3, by inspecting (uV+vT)/3. Then Q=T^2+T+uv/9. If T has two distinct monomials, its square has a coefficient at least two, impossible. Hence F=1+X^h+X^{2h}. Its direct-support cost is two, irrespective of the original budget.

For e=3 reorder factors to p=1,q=2, degrees h,2h. Write A=T+u/3 with T as above. Write B=V+W/3+v/9, where V has unit coefficients including leading X^{2h}, W has coefficients 0,1,2, disjoint positive-degree support from V and degree <=h, and v in {1,2,4,5,7,8}. Multiplying positive-degree coefficients of Q by 9 and reducing mod 3 gives u W+v T=0 mod 3. Therefore W=wT for one w in {1,2}. The product is

Q=TV+(w/3)T^2+((v+uw)/9)T+(u/3)V+uv/27.

At degree 2h the fractional contribution is (w+u)/3, so w+u=3. If T has second-largest exponent h'<h, the coefficient of T^2 at h+h' is exactly two. This index is above h. For w=2 its contribution exceeds one; for w=1, u=2 and the fractional sum (2+2V_{h+h'})/3 is either nonintegral or exceeds one. Both impossible. Thus T=X^h. Away from h,2h, integrality now forces V_i=0 (the only fractional term there would be (u/3)V_i). At h the numerator v+uw must equal 9, so v=7. Consequently F=1+X^h+X^{2h}+X^{3h}, with direct-support cost two by (1+X^h)(1+X^{2h}). This handles the entire e=3 regime at arbitrary budget, rather than only a finite cost range.

17.4 Equal denominator rigidity at e=4.

If p=q=2, degrees are both h. Write A=T+U/3+u/9, B=V+W/3+v/9, with T,V unit-coefficient positive-degree polynomials of degree h, U,W with coefficients in {0,1,2}, degree <h, no constant, and disjoint support from T,V respectively. Integers u,v are in {1,2,4,5,7,8}. Multiplying nonconstant coefficients by 81 and reducing mod 9 gives uW+vU=0 mod3, so U,W have the same support. Suppose it is nonempty and let z be its largest exponent. At h+z the fractional contribution is (U_z+W_z)/3, hence U_z+W_z=3. The congruence gives u=v mod3. If 2z>h, the coefficient at 2z has a denominator-nine contribution U_z W_z/9=2/9 that cannot be canceled by integer or denominator-three contributions, impossible. Thus 2z<=h. At h the denominator-nine numerator is u+v plus 2 if 2z=h, and no further term with denominator nine or higher (since z<h). If 2z<h then u+v=0 mod3, contradicting u=v mod3 and their being units. So 2z=h, u+v+2=0 mod3, and positivity plus Q_h<=1 gives u+v+2<=9. But then f+g=(u+v)/9<=7/9, contradicting §17.1. Therefore U=W=0. Integrality of (uV+vT)/9 implies T=V and u+v=9. As in e=2, T must be a monomial because otherwise T^2 has a coefficient >=2. Thus F=1+X^h+X^{2h}. Every equal-denominator e=4 split is replaceable at cost two, regardless of budget.

Combining §§17.2–4: any potentially advantageous fractional split must have neither factor binomial, and either (p,q)=(1,3) or (3,1), or e>=5.

17.5 Exact-denominator token maxima and budget screen.

Let x,y be the normalized addend budgets in A,B. A nonbinomial factor has budget >=2. For a nonbinomial factor with positive constant, budget two gives at most one uncollected ternary token in its normalized constant, and budget three gives at most two. Proof: after omitting scalar factors, the outer positive-degree operation is either product or addition. At a product with positive constant both nonconstant children have positive constant and require budgets >=1. For budgets 2 and 3 the splits are (1,1) or (1,2), giving respectively <=1 or <=2 constant tokens, using the general E(b) constant-token bound of §16.3 for the children. At addition, if the child has zero constant and is nonmonomial, at least one unit of budget belongs to that child and the addend has complexity <=b-1 (at b=2 this is one, at b=3 at most two). If the child is a monomial the resulting support is binomial. If the child already has positive constant, the support is unchanged by addition and must be nonbinomial; at b=2 the child budget is too small, and at b=3 it has budget two and contributes one token, while the addend contributes one. This inductive proof includes outer scalar multiplication, which leaves normalized tokens unchanged. For budgets >=4 retain the earlier E(x) bound.

Define T(2)=1,T(3)=2,T(x)=E(x) for x>=4. A positive ternary rational f<1 of exact denominator 3^p has a nonzero digit at position -p, and no lower digits. If its canonical digit sum is <=T(x), its maximum is obtained by reserving one token at -p and distributing the remaining T(x)-1 tokens greedily from -1 through -p, with capacity two at each position except capacity one at -p. Let U_p(x) denote this exact finite maximum. Carrying cannot increase token count, so the normalized constant f is <=U_p(x).

Necessary conditions on a,x,y,p,q are now

U_p(x)+U_q(y)>=1,

1-E(a)/3^(p+q)<=U_p(x)U_q(y).

Also E(a)>=3^p+3^q-1>3^max(p,q) implies a>3 max(p,q), so p+q<2a/3. These inequalities are exact rational tests. Require a>=1,x>=2,y>=x (swapping factors as needed), p,q>=1, e=p+q>=4, (p,q)!=(2,2).

For a+x+y<=17 no tuple satisfies both tests. For <=18 exactly five survive, all with total 18:

(a,x,y,p,q)=(10,3,5,1,3),(11,3,4,1,3),(12,2,4,1,3),(12,3,3,1,3),(12,3,3,3,1).

These are survivors of necessary inequalities, not realizable factor pairs. The screen is reproducible in Python using Fraction; E(1..4)=1,2,3,4; E(i)=3E(i-3) for i>=5. For each bound B, loop a=1..B-4, x=2..floor((B-a)/2), y=x..B-a-x, e=4..B, p=1..e-1, q=e-p; discard (2,2); construct U as above and compare the two inequalities exactly. The e range is safe by the proved a bound. The computations returned zero at B=17 and five at B=18. No stronger conclusion about the five survivors is asserted.

17.6 Exact support theorem at cost eighteen.

Induct on the normalized positive-degree operations. At an integral product, monic Gauss divisibility gives unit integral factors and hence a direct sum. At a full constant removal use minimum deletion, and at a monomial shift use translation. At a fractional split of total normalized budget <=17, §§17.2–4 either give a replacement of cost at most that split's budget or §17.5 excludes the split. Consequently every feasible budget b<=17 implies R_direct<=b. If R_direct<=18, any strict improvement by G_st would have integer budget <=17, impossible. Therefore

G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=18.

In particular EVERY arrangement of <=19 unit coefficients satisfies equality; by §§10,13 the same support recurrence determines C(3^jP(3^k))-3k deg P-3j for all sufficiently large k, simultaneously for all j>=0, and these evaluations are stable. The uniform dilation onset remains that of §13, with H=|supp P|; it is not a claim about small k or all undilated integers. A strict weighted advantage now requires R_direct>=19, G_st>=18 and >=20 unit coefficients.

17.7 Actual computations and remaining frontier.

In addition to the exact tuple enumeration, independently enumerated monic factor pairs using the full coefficient grids allowed by the valuation slopes and coefficient bound. For (p,q)=(1,1), h=1..5, checked 1,364 pairs, of which 10 gave integral unit nonconstant product coefficients, all with the predicted shape. For (1,2), degrees h,2h, h=1..3, checked 13,104 pairs; six passed, all predicted. For (2,2), equal degrees h=1..2, checked 37,440 pairs; twelve passed and none had fractional interior coefficients. These checks use integer numerator convolution and are not proofs for larger degrees. A broader first attempted enumeration timed out; only the completed bounded runs are reported. The proofs above are symbolic except for the small exact-rational budget screen, which is fully specified. Next: resolve the five denominator-(1,3) tuples at budget 18, or derive a general theorem for unequal denominators using residue-class factorization and higher coefficient constraints. No new computational frontier for powers of two, unrestricted support theorem, or literature priority claimed.


17.8. Support-conditioned denominator screen and a recursive lower bound (23 December 2026)

**Overlap check (main at e5b780701282174ed71924991573b629bddc17d2).** This is a deduction from the existing intrinsic expression model in §10, direct-support recurrence in §11, elementary valuation obstruction and addition-cost inequality in §16.3, and fractional-split replacement results in §§17.2–4. The ordinary Newton-polygon degree lemma, direct-support upper bound, and existing exact-cost-18 theorem are not new and are not restated as discoveries. Also checked THEORY.md, integer-complexity/index.md and sparse-digit-chambers-and-cube-rigidity.md; the latter gives ordinary digit chambers/separated-cube rigidity, not this support-conditioned fractional-split lower recurrence. Repository text search returned no hits for the new terminology; this is not a proof that no alternative result exists elsewhere.

Let S be a normalized unit support, d=max S>0, and let R_direct(S) be the direct recurrence of §11. Write H and H_st for its ordinary and stable intrinsic intercepts. A genuinely fractional split P_S−1+β=UV with 0<β<1 in Z[1/3] and nonconstant monic nonnegative factors has complementary degrees j,d−j both in S: each appears by multiplying one leading term by the other's positive constant. By §16.3, if g=gcd(d,j), the positive denominator exponents p,q have the form (p,q)=k(j/g,(d−j)/g), k≥1. The same section gives E(a)≥3^(p+q)(1−U(0)V(0))≥3^p+3^q−1 for the accumulated constant-addition budget a; thus a≥3 max(p,q)+1 by E(a)≤3^(a/3). By §§17.2–4, a split capable of improving on direct support cannot contain a binomial factor, have p+q=2 or 3, or have p=q=2. Both factors therefore need normalized cost ≥2.

For each complementary pair j,d−j define k_min as the smallest k≥1 with k(d/g)>3 and (kj/g,k(d−j)/g)≠(2,2). Define F(S) as the minimum, over such pairs, of 5+3 k_min max(j/g,(d−j)/g), or +infinity if no complementary pair exists. This is a lower bound on the normalized cost of any fractional split not already replaceable by the earlier direct constructions. An optional sharper integer screen replaces 5+3 max(p,q) by 4+min{a:E(a)≥3^p+3^q−1}. These are necessary tests, not sufficiency for a split.

**Proposition.** Define L({0})=0; for larger normalized S let

    L(S)=min(1+L(normalize(S without 0)),
             min_{A+B=S direct, |A|,|B|>=2} [L(A)+L(B)],
             F(S)).

Then L(S)≤H_st(S)≤H(S)≤R_direct(S). In particular matching the lower and upper recurrences certifies the exact stable and ordinary intercept, without computing a coefficient grid. Proof: apply the normalized root decomposition of §§16.3,17.6 to an optimal stable formula. Integral monic products are direct by Gauss divisibility and positivity, and each smaller factor satisfies the inductive lower bound. Complete removal of the constant costs ≥1 before normalizing the remaining support. A fractional split in one of the existing replacement cases has cost at least R_direct(S)≥L(S); any other fractional split has cost at least F(S)≥L(S). Finite support cardinality makes the recurrence well-founded; L≤R_direct follows by induction on that same recurrence. The upper bound is §11. Equality of intercepts gives eventual actual numerical stability via §10. This proof inherits the explicitly cited replacement results, not a general conjecture that every fractional split is replaceable.

**Infinite family beyond the universal R_direct≤18 range.** Put U_0={0,1,2}, U_(i+1)={0}∪(M_i+U_i), with M_i=2 max U_i+1. Every new root has no complementary degrees, hence no positive-degree product (integral or fractional), yielding exact cost |U_i|−1 by induction. For even i let D=max U_i and S_i={0,1}∪(D+2+U_i), d=2D+2. Only 1,d−1 are complementary; a direct split would require a two-term degree-one factor, impossible since |S_i|=i+5 is odd. For this pair F(S_i)≥5+3(d−1)>|S_i|−1 (and any prior replaceable split costs no less than the direct recurrence). After deleting 0 and normalizing, all positive exponents exceed half the remaining degree; deletion once more returns U_i. Thus H_st(S_i)=H(S_i)=R_direct(S_i)=i+4. Each contains a three-term arithmetic progression; for i=20 and 30 the intercepts are 24 and 34 respectively, with 25 and 35 terms. This is a selected infinite structural family beyond the earlier uniform proven regime, not a proof of unrestricted support equality or a numerical fixed-target certificate.

Independent small-control replay on 16,383 normalized supports of degree 1–14 returned matching L and R_direct; seven instances of the displayed family (5–35 terms) also matched. The small supports lie inside the existing theorem range, and the infinite-family claim is proved rather than extrapolated. No old proof or replay removed.


17.9. Closing normalized budget nineteen: two leading-coefficient tests and a finite ratio check (23 December 2026).

**Existing-idea audit at 4d39471224fd779fd7974bf2dfaf1a85c7b8df3e.** Reviewed THEORY.md, integer-complexity/index.md, this file §§10–11,16.3,17.1–8, sparse-digit-chambers-and-cube-rigidity.md and saturated-forest-and-near-cube-gap.md. §17.5 explicitly left five necessary survivors at budget18; §17.8 gives a support-dependent recursive lower bound, not a universal test at these budgets. The refinement here resolves the remaining cases through normalized budget19 by extra coefficient and exact addend constraints; it reuses the earlier replacement and valuation proofs and does not repeat them as new. No fixed-exponent certificate or priority claim.

**New exact tests when one denominator exponent equals one.** If p=1 and q>=3, write d_A=h, d_B=qh, A=T+u/3 with T a zero-constant unit-coefficient polynomial of degree h and u in {1,2}. Indeed the valuation bound in §17.1 forces all positive-degree coefficients of A integral; they are <=1. Put B=C/3^q, with C integral, leading coefficient 3^q and constant v, 3 not dividing v. All coefficients of C lie in [0,3^q]. The scaled product is
```
 (u+3T)C = uv + 3^(q+1) times a zero-constant unit-coefficient polynomial.
```
Modulo 3^(q+1), u+3T is a unit, so
```
 C = v sum_{i=0}^q (-3/u)^i T^i  (mod 3^(q+1)).
```
The coefficient at degree qh on the right comes only from T^q and the left leading coefficient is 3^q. Therefore v=(-u)^q mod3, a necessary test (valid after swapping factors).

Let s be the smallest positive exponent in A or B. As in §17.1 the product coefficient at s is one, forcing both A_s and B_s positive, hence A_s=1 and B_s=(1-g)/f where f=u/3, g=v/3^q. At degree 2s the positive contribution A_s B_s forces coefficient one; as no positive exponent below s exists, this is f B_(2s)+B_s+g A_(2s). If A_(2s)=1, the expression demands B_(2s)=(1-g-B_s)/f<0. Thus A_(2s)=0 and B_(2s)=(1-B_s)/f. Both B_s and B_(2s) must belong to Z[1/3] intersect [0,1]. The second test gives B_s>=1-f; equivalently g<=1-f+f^2=7/9. It can also impose an extra numerator congruence when u=2.

**Exact addend-chain test.** With p,q>0, constants u/3^p,v/3^q, and summed addend budget a before the first split, let N=3^(p+q)-uv. Then N=sum_i c_i 3^(-j_i), j_i>=0, where c_i are integral addends: their actual scales were at least p+q by §16.3. If N>max_{1<=b<a}(E(b)+E(a-b)), the chain has only one addend. Otherwise partition its at least two addends into two nonempty groups with total budgets b,a-b; their unscaled sums have complexity at most those budgets, so their scaled sum is <=E(b)+E(a-b). In the one-addend case, if also 3N>E(a), j_i>0 is impossible, so the addend is N itself and C(N)<=a is necessary. Treat the empty max as 0. This uses only finite exact ordinary costs of small constant numerators, not the cost of the large polynomial evaluation.

**Integer screen through budget19.** As in §17.5 require x,y>=2, x<=y, a+x+y=b, p,q>=1, p+q>=4, (p,q) not (2,2), and 3p,3q<a. Take E(1..4)=1,2,3,4 and E(j)=3E(j-3) for j>=5. Enumerate 1<=u<3^p, 1<=v<3^q, both units mod3, and require their digit sums <=T(x),T(y) from §17.5 (normalized constant token bounds). Require u*3^q+v*3^p>=3^(p+q) (§17.1), N<=E(a) (§16.3). If p=1 or q=1, orient p=1 (swap x,y,u,v,p,q as needed), impose v=(-u)^q mod3, and the exact first two coefficient constraints just proved. Finally impose the addend-chain test. The exact bounded loops yield the following numbers of surviving (a,x,y,p,q,u,v), with total budget fixed:

| total budget | after original constants/budgets | after p=1 leading congruence | after first-two-coefficient tests | after exact addend test |
|---|---:|---:|---:|---:|
|18|13|7|1|0|

The sole remaining numerator before exact addend test at budget18 is u=1,v=20,p=1,q=3,a=12,x=2,y=4, N=61. E(12)=81, the maximum two-group sum is E(11)+1=55 (check b=1..11), and 3N>81; an exact additive/factor-pair DP gives C(61)=13>a. Through budget17 the existing screen had no tuples. The new screen at total budget19 leaves exactly the two following oriented tuples:
```
 (a,x,y,p,q,u,v)=(12,3,4,1,3,2,13), (13,2,4,1,3,1,20).
```
For reproducibility, check the first coefficient by forming n1=3(3^q-v), d1=u*3^q and require 0<n1<=d1, u divides n1. Check the next by n2=3(d1-n1), d2=u*d1; require 0<=n2<=d2, u^2 divides n2. The denominators' remaining factors are powers of three. For exact C(N) in the chain test compute C(1)=1 and minimize all positive sums and proper products up to E(15)=243, since a<=15 when total<=19. All loops are finite integers. The counts classify necessary candidates, not realizability.

**Both budget19 survivors impossible.** For either survivor A=T+u/3 is irreducible over Q by the very same valuation-degree argument in §16.3, applied to A itself (its constant denominator exponent is 1). Thus its normalized outer operation is not a nonconstant product. With x=2, u=1, a nontrivial product of two nonmonomial children under this outer addition would require at least 3 units of normalized addend budget. Hence T has exactly two monomials (the constant consumes at least one unit; A is nonbinomial). With x=3, u=2, the only possible nontrivial product of two nonmonomial children under an outer addition has budget 1 in each child and 1 in that outer addend, with no other paid additions. If that product has zero constant, the unit addend contributes a single power of three, not 2/3. If the product has positive constant, its two binomial children have constants powers of three <=1. The root addend is one power of three and these constants' product another; their sum 2/3 forces both contributions equal 1/3. Thus one child constant is 1 and the other 1/3. Distinct degrees yield a nonintegral positive-degree coefficient, equal degrees yield coefficient 4/3>1, and the outer constant add cannot repair either. (Monomial factors and scalar powers only shift/normalize; a nonzero monomial shift before the last single addend would have made the lower constant zero.) Therefore no such product occurs. On the remaining single positive-degree spine, the constant 2/3 has ternary digit mass two and consumes at least two units of addend cost (digit subadditivity under power-of-three scaling), leaving at most one nonleading positive monomial. Nonbinomial A again requires T=X^h+X^s with 0<s<h.

Now q=3 in both survivors. The congruence above determines every coefficient of C uniquely in [0,27] from
```
 C = v sum_{i=0}^3 (-3/u)^i (X^s+X^h)^i mod81.
```
All other positions have residue zero and coefficient zero. To test feasibility, form this C (take residues 0..80; reject any >27), and compute (u+3T)C; reject any nonconstant coefficient not 0 or 81. All exponents in C and product are i h+j s for i,j>=0, i+j<=4. Coincidences between different pairs occur only when h/s=2,3,3/2,4,4/3 (derive by equating two such forms with h>s). For other ratios all distinct forms stay distinct, so one representative h=10,s=1 suffices. Exact modular convolution gives:

| h/s | u=2,v=13 | u=1,v=20 |
|---|---|---|
| 2 | residue 30>27 | 39>27 |
| 3 | 48>27 | 48>27 |
| 3/2 | 36>27 | 36>27 |
| 4 | product coefficient 162 | 36>27 |
| 4/3 | product coefficient 162 | 36>27 |
| generic | product coefficient 162 | 36>27 |

Each entry supplies a forbidden coefficient; all checks use integer arithmetic and the ratio partition exhausts every h>s. Thus neither necessary survivor is realizable. This is a finite symbolic ratio classification, not bounded testing of h,s or extrapolation from small degrees.

**Corollary (universal exact support range increases from 18 to 20).** Every normalized expression of cost at most 19 can have no non-replaceable fractional split at any recursion boundary: §§17.2–4 replace the excluded denominator shapes, §17.5 excludes ≤17, and the new tests exclude costs 18 and 19. The existing induction in §17.6 then gives R_direct<=its cost. Consequently
```
 G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=20 .
```
In particular all monic 0/1 polynomials with at most 21 terms have exact ordinary and stable asymptotic intercept by the direct support recursion. A strict weighted advantage now needs R_direct>=21, G_st>=20 and at least 22 unit coefficients. The existing cost-18 theorem is a special case, and the prior five budget-18 survivors are resolved rather than retained as an active open obligation. At total budget20 the new necessary screen still has eight surviving tuples (not claimed realizable); the universal unrestricted support equality remains open. No ordinary numerical exponent test or claim about undilated values was made.


17.10. General two-coefficient obstruction; exact direct cost twenty-two (23 December 2026).

**Existing-idea audit at 1d614c82d7bff9c70bc6fbcf74b92f5acf300c79.** Checked THEORY.md, integer-complexity/index.md, this file §§16.3,17.1–9, and sparse-digit-chambers-and-cube-rigidity.md. §17.9 treated p=1 at its first two positive coefficients and closed budgets18–19; the valuation inequality in §17.1 and budget envelope in §17.5 are prior inputs. The extension here makes the coefficient test simultaneous for all p,q, eliminates the entire (1,3) and (1,4) nonbinomial shapes, and closes budgets20–21 without the previous budget-specific support-size classification.

**Two-coefficient necessary test, arbitrary denominators.** Put P=3^p, Q=3^q, f=u/P, g=v/Q. The valuation slopes in §17.1 imply every positive-degree coefficient of A is in (1/(P/3)) Z and every positive-degree coefficient of B is in (1/(Q/3)) Z. At the least positive support exponent s both coefficients are positive and the resulting coefficient equals one. Write A_s=i/(P/3), B_s=j/(Q/3) with 1<=i<=P/3, 1<=j<=Q/3. Then necessarily
```
 v i + u j = P Q/3.
```
At 2s, write A_(2s)=I/(P/3), B_(2s)=J/(Q/3) with 0<=I<=P/3, 0<=J<=Q/3 (zero if beyond degree). The positive cross term forces this coefficient to be one as well; since there are no smaller positive exponents than s, no other pair contributes. Hence
```
 v I + u J = P Q/3 - 3 i j .
```
Both are finite exact bounded linear integer equations. In particular even u and v cannot solve the first. These tests strictly improve the earlier first-coefficient condition f+g>=1.

**Budget-independent p=1, q=3 exclusion for nonbinomial A.** The leading congruence of §17.9 and the simultaneous equations above leave precisely (u,v)=(2,13) and (1,20) as a direct integer check over u=1,2 and v=1..26 coprime to 3. Use the inverse congruence C=v sum_{i=0}^3(-3/u)^i T^i mod81 from §17.9. For (2,13) the coefficient residues of powers T^0,T^1,T^2,T^3 are 13,21,9,27; for (1,20) they are 20,21,18,27. If T has two or more monomials, let s<r be its first two exponents. At s the residue is 21. At r the residue is 30 or 39 when r=2s, and 48 when r=3s, all >27 and impossible. Otherwise only the linear T term can contribute at r, giving residue 21. Thus the coefficient of (u+3T)C at s+r contains 3*21+3*21=126>81, impossible by positivity. This argument has no restriction on the number of terms of T or its budget. All (1,3) splits are therefore either impossible or binomial, and the latter are replaceable by §17.2. It subsumes the earlier two-monomial ratio test at these constants, whose independent controls remain useful.

**Finite second-support test for any p=1, q.** More generally, let s<r be the first two positive exponents of T. To compute the three coefficients of C at s,r,s+r from
```
 C = v sum_{k=0}^q (-3/u)^k T^k mod 3^(q+1),
```
it suffices to take T=X^s+X^r+eps X^(s+r), eps=0 or 1. Any other exponent t>r and t<s+r cannot occur in a nonlinear monomial of degree <=s+r, because adding the smallest positive exponent s gives >s+r; it also is not itself one of the three requested exponents. Reduce each coefficient to its residue in [0,3^(q+1)-1], and require all three <=3^q. The coefficient at s+r of (u+3T)C must be exactly 3^(q+1), namely
```
 u C_(s+r) + 3(C_s+C_r+eps*v) = 3^(q+1).
```
There is no contribution from omitted t, as C_i=0 for 0<i<s. Positive cross terms ensure this coefficient is present. All coincidence patterns for these three selected coefficients are covered by taking s=1 and r=2,3,...,q, q+1 (the last is generic): a sum involving r and positive s has exponent >=r+s, and a pure sum of s terms can hit r or r+s only at the listed integer ratios. Thus this is a finite symbolic test independent of degree and of the support beyond its first two elements. For q=4, u=1,2 and v=1..80 units mod3, the previous leading congruence and first two linear coefficient equations leave 6 pairs; none pass this finite second-support test. Therefore all (1,4) denominators are also impossible or binomial, without a cost bound. An independent exact integer check found 2 candidates before and 0 after for q=3, 6 and 0 for q=4; q=5 and 6 have respectively 3 and 4 pairs surviving this *necessary* test. No claim those pairs are realizable.

**Universal budget screen.** Repeat the integer enumeration of §17.9, now excluding the replacement shapes (1,3),(1,4) as well as their exchanges, with both general bounded coefficient equations imposed for every remaining (p,q). In pseudocode, for each allowable (a,x,y,p,q,u,v) after the constant digit-token, first-component, growth and addend-chain tests:

```
 rhs = 3^(p+q-1)
 feasible = false
 for i in 1..3^(p-1):
    j = (rhs-v*i)/u
    if j integral and 1<=j<=3^(q-1):
       for I in 0..3^(p-1):
          J = (rhs-3*i*j-v*I)/u
          if J integral and 0<=J<=3^(q-1): feasible = true
 retain iff feasible
```

For p=1 or q=1 additionally impose the leading congruence from §17.9. Exact enumeration yields zero survivors at each total budget18,19,20,21 even if (1,4) is NOT excluded. At total22 it retains nine tuples before excluding (1,4), six after, up to exchanging the two factors under their budget ordering. Hence every expression of normalized cost<=21 has only replaceable fractional splits. The induction in §17.6 proves

```
 G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=22 .
```

In particular all monic unit-coefficient polynomials with at most 23 terms have the exact ordinary and stable asymptotic intercept given by the direct support recurrence. Strict weighted advantage now requires R_direct>=23, G_st>=22 and at least 24 terms. This is a universal extension of §17.9, not an empirical trend and not unrestricted support equality. The exact DP for small constant costs and finite enumeration are general symbolic-budget tests only.

For the next boundary, after the (1,4) replacement the six budget-22 tuples, with exchanges identified, reduce to the four constant/budget sets (a,x,y,p,q,u,v)=(13,4,5,2,3,7,23),(13,4,5,2,3,7,25),(14,4,4,2,3,7,20),(14,4,4,2,3,8,19). They are necessary survivors, not certified realizations. This gives an explicitly bounded next proof obligation.


17.11. Constant-token saturation closes normalized budget twenty-two (23 December 2026).

**Existing-idea audit at 1c1a5bfd1c645b7e40a32b8310c4e95266df89ea.** Checked THEORY.md, both topical indexes, this file §§10–11,16.3,17.1–10, sparse-digit-chambers-and-cube-rigidity.md, saturated-forest-and-near-cube-gap.md, and the weighted normal-form README. The latter's weighted support bound has different cost hypotheses. This is a strict extension of §17.10, not a new independent proof of the previously established support recurrence, valuation lemma, or budget-21 screen. It resolves precisely the four remaining oriented budget-22 cases, using §17.5's low-budget constant-token bounds and an exact addend-chain refinement.

**Four-budget factor lemma.** Let A be monic, positive-degree, with nonnegative ternary-rational coefficients at most one, obtained by the normalized expression grammar of §10 with addend budget <=4.

(a) If A(0)=8/9, then A is binomial. Its constant requires canonical ternary digit mass four. After stripping scalar factors, a nonbinomial A ending in addition cannot have four constant tokens: if the child has zero constant, at least one budget unit is needed for its nonmonomial support and at most three can contribute constant tokens; if its constant is positive, the nonbinomial child costs at least two, so §17.5 bounds its constant tokens by one or two at costs two or three, and the outer addend gives at most the remaining two or one. A binomial positive-constant child stays binomial under constant addition. At a product both positive-degree factors have positive constants and budgets at least one. Split 1+3 produces <=3 tokens (E(1)E(3)=3). Split 2+2 requires two tokens in each factor, so both are binomial by §17.5. Their normalized constants have denominators whose exponents sum to two (each constant <=1 and has reduced numerator prime to three). If both denominators are 3, each constant is <=2/3, hence their product <=4/9. If one denominator exponent is zero its constant is one and the other must be 8/9, impossible with two tokens. Nonzero monomial shifts cannot leave a positive constant. This covers all cases.

(b) If A(0)=7/9 and its coefficients at s and 2s, where s is its least positive support exponent, are 1/3 and 2/3 in either order, both strictly below one, no such A exists. The constant has digit mass three and both of these coefficients precede the monic leading term. If a product is the outer operation, after scalar normalization its two positive-degree factors have positive constants and are nonmonomial. The reduced numerators of these constants multiply to seven; one must be seven, requiring denominator exponent at least two because constants <=1, hence the constants are 7/9 and 1. The former requires at least three budget units and the latter at least one. Both factors must be binomial (§17.5 for the cost-three factor). If the binomial exponents are distinct, a positive coefficient 7/9 occurs; if equal their combined coefficient exceeds one. Neither is possible here in the applications, where every positive coefficient of A belongs to (1/3)Z by §17.1. Thus part (b) uses the additional hypothesis that all positive-degree coefficients lie in (1/3)Z.

If the positive-degree skeleton has no branching product of two nonmonomial children, only one spine remains after scalar factors and monomial shifts. The constant uses at least three units of addend budget, since each constant contribution uses at most as many ternary digit tokens as its integer addend costs. Only one further addend is available, and at most one nonleading positive monomial can appear. But A has at least two nonleading positive coefficients. Therefore a branching product occurs beneath the initial chain of additions/monomial shifts. The chain consumes a>=1 budget units and the branch consumes >=2, so a=1 or 2. A nonzero monomial shift above the branch, or a zero constant at the branch, would force all three constant tokens to originate in the chain, impossible. Thus the branch has positive constant, and after normalization the outer chain only adds constants.

If a=2, the two branch factors have budgets one and one, hence are binomial, each with a power-of-three constant. If a=1, their budgets can be at most one and two. The product constant has at most two uncollected tokens, and the outer chain contributes at most one. Since 7/9 has exactly three canonical tokens, equality must hold; there can be no carry, so the product constant is either 2/3 or 4/9 (the single outer token is respectively 1/9 or 1/3). The cost-two factor has two constant tokens and is binomial by §17.5. Thus in both cases the branch is the product of two binomials; equal exponents give only one nonleading positive coefficient and are excluded. Distinct exponents give exactly two nonleading positive coefficients, equal to the two opposite constants. Their product must be 2/9. For a=2 each is a power of three, so neither equals 2/3. For a=1 the required product contradicts 2/3 or 4/9 above. This proves (b) under its stated lattice hypothesis. The argument permits interposed scalar multipliers, which cancel on normalization, and does not assume independent positive exponents or a particular degree.

**Closing the budget-22 screen.** Replicating the integer enumeration of §§17.9–10 gives precisely six oriented rows at total budget 22, four up to exchange:
- (a,x,y,p,q,u,v)=(13,4,5,2,3,7,23) and (13,4,5,2,3,7,25). The two coefficient equations of §17.10 have unique solutions (i,j,I,J)=(2,5,1,4) and (1,8,2,1), respectively. Hence A has constant 7/9 and coefficients at s and 2s equal to 2/3,1/3 or 1/3,2/3. The valuation bound forces all its positive coefficients into (1/3)Z. Part (b) excludes both.
- (14,4,4,2,3,8,19) is excluded by part (a) and binomial replacement.
- (14,4,4,2,3,7,20) has addend numerator N=243-140=103. If a chain with total budget 14 has multiple addends and any partition into two nonempty groups of budgets b,14-b with 2<=b<=12, its value is at most E(b)+E(14-b)<=83. Such a chain cannot produce 103. The only other multiaddend chain partitions are two addends of budgets 13 and 1 (with three or more addends a group of budget 2..12 always exists: use one intermediate-size addend or two budget-one addends). The budget-13 addend must have scale j=0 in the representation N=sum c_i 3^(-j_i) of §17.9, since E(13)/3+1=37. Integrality then forces the budget-one addend also to have j=0; consequently the large addend is 102, whose exact complexity is 14>13. For a single addend, 3N>E(14)=162 forbids positive j, and C(103)=15>14. Thus this case is excluded as well.

Exact replay: construct E(1..4)=1,2,3,4 and E(t)=3E(t-3) thereafter; compute C(1)=1 and C(n)=min of all positive sum costs and all proper factor-pair costs up to n=162. This gives C(102)=14, C(103)=15, max_{2<=b<=12}(E(b)+E(14-b))=83. The integer equations and finite enumeration of §17.10 independently returned survivor counts 0,0,0,0,6,29 for budgets 18 through 23, excluding the already replaceable (1,3),(1,4) and (2,2) shapes. The 29 at cost 23 are before applying the new factor and chain exclusions; they are only necessary candidates. These small exact checks verify arithmetic and the bounded screen; the factor classification is symbolic and unrestricted in degree.

**Corollary.** The induction of §17.6 now excludes all strictly improving fractional splits of budget <=22. Hence
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=23.
```
Every monic unit-coefficient polynomial with at most 24 terms therefore has the exact ordinary and stable asymptotic intercept given by the direct recurrence; by §13 this transfers to all sufficiently dilated evaluations with exterior powers of three. A strict advantage requires R_direct>=24, G_st>=23 and at least 25 terms. This is not unrestricted support equality, an undilated integer-complexity formula, or a fixed-exponent certificate. Next: use constant-token saturation and the refined chain test to reduce the cost-23 survivors.


17.12. High-addend bands and Newton-line saturation (23 December 2026).

**Overlap audit at 169c5c4b5684d820f624fec89f299f77bcb3c58b.** Checked THEORY.md, both topical indexes, this file §§10–11,16.3,17.1–11, fixed-defect-rank-shells.md, the canonical ternary digit/growth map and the weighted normal-form README. This is a strict extension of §§17.9,17.11; the existing shell counts and weighted growth theorem do not classify scaled-addend chains or intermediate factors. No new exact support threshold is asserted yet.

**High-addend band.** For an integer a>=4 put M(a)=max_{2<=b<=a-2}(E(b)+E(a-b)). If a positive integer N satisfies
```
N>max(M(a), E(a)/3, E(a-1)/3+1),
```
then N=sum c_i 3^(-j_i), j_i>=0, c_i positive integers, sum C(c_i)<=a, is feasible if and only if C(N)<=a.

Proof. The reverse is a one-addend construction. For the forward direction, a single addend must have j=0 by the E(a)/3 bound. For multiple addends assign integral budgets summing to a, allocating unused allowance arbitrarily; no partition into two groups of budgets b,a-b with 2<=b<=a-2 is possible by N>M(a). Three or more addends would yield such a group (one intermediate-size addend or two budget-one addends; budget a-1 leaves room for only one other). Thus there are exactly two of budgets a-1,1. The large addend must be unscaled since N>E(a-1)/3+1. Integrality forces the unit addend to be unscaled too. Ordinary addition then constructs N in cost <=a. This generalizes the N=103 argument.

**Newton-line factor test.** Suppose A has degree d, A(0)=u/9 with u prime to 3 and 0<u<9, monic nonnegative ternary-rational coefficients <=1, and v_3(A_i)>=-2+2i/d as in §17.1. If A is the product of two normalized nonconstant monic factors, both constants must have denominator 3. The extremal minimizing indices for the weighted valuation v_3(c_i)-2i/d are 0,d even if intermediate indices also minimize. The extremal-index argument of §16.3 applies to both factors, so v_3 of each constant equals -2d_i/d, a negative integer; both equal -1. Both constants are <=1 by positivity and A's coefficient bound. Their numerators are at most 2, so u is in {1,2,4}. Hence u=5,7,8 forbids an outer product at any budget. Further, if A has positive coefficients at s,2s, with s its minimum positive support exponent, and the coefficient at 2s is strictly fractional, A cannot be a constant modification of a product of two binomials: distinct binomial exponents must be s,2s, and d=3s gives v_3(A_(2s))>=-2+4/3, hence integrality. Equal exponents have only one nonleading term, whereas both specified positions are nonleading.

**Low-budget consequence.** Under these slope and two specified positive-coefficient hypotheses, the following cases are impossible: u=5,7 with budget <=4; u=8 with budget <=5; u=1 with budget <=2. For u=5,7,8 their constant digit masses are respectively 3,3,4. An unbranched normalized spine spends at least this many units on constant terms and requires two more for the two positive nonleading terms. The Newton-line test rules out an outer product. Peel a maximal outer chain of budget a'>=1 to the first branching product; a'<= total budget minus two. A monomial shift zeroing the branch constant, or zero branch constant, would require the entire constant digit mass from the chain, impossible. Thus the branch has positive constant and the chain only adds normalized constants (scalar multipliers disappear under normalization).

For u=5,7, a'=1 or 2. At a'=2 the children have budgets 1+1, both binomial. At a'=1 the split is at most 1+2; the branch must supply at least two uncollected constant tokens, so a cost-two child is binomial by §17.5's one-token bound for a nonbinomial factor. Both possibilities are excluded by the binomial-product Newton-line test.

For u=8 at budget five, a'=3 gives children 1+1, and a'=2 gives at most 1+2 and requires at least two branch tokens, so both are binomial again. If a'=1, the branch budget is <=4; at most four tokens come from the branch product and one from the chain. Canonical digit mass four forces exactly four uncollected tokens (carrying decreases the count by two). Thus the branch has exactly three tokens, which cannot be a product of token counts in {1,2} from budgets 2+2. In a 1+3 split the cost-three factor must have three constant tokens, hence is binomial by §17.5. The shape test excludes this case. Lower budgets are included by the same upper bounds.

For u=1 at budget two the unbranched spine needs one constant token and two more units, impossible. A branching product needs at least two units, so it must be an outer product of two budget-one binomials, also forbidden by the slope at 2s. All arguments use the normalized expression grammar, not unrestricted rational arithmetic circuits.

**Exact budget-23 screen.** Reproduce §§17.9–10's finite loops at budget 23, orient p<=q with corresponding exchanges of budgets and deduplicate. The 29 budget-oriented rows are 20 distinct rows, all (p,q)=(2,3). The high-band test excludes (a,N)=(14,103),(14,107),(15,151),(15,131),(15,155),(16,167) with C(N)=15,16,16,16,16,17 respectively. Compute C by exact positive-sum/proper-factor DP through E(16)=324; M(14..16)=83,110,164; all inequalities are strict as required. Each other eliminated row meets the low-budget factor hypotheses. Only
```
(a,x,y,p,q,u,v)=(13,5,5,2,3,7,23),
                 (13,5,5,2,3,7,25)
```
remains, with A_s,A_(2s)=(2/3,1/3) or (1/3,2/3), respectively. This reduction does not bound degree, does not assert realizability, and does not alter the current exact theorem R_direct<=23. The remaining proof obligation is a five-budget factor of constant digit mass three with these two early coefficients.


17.13. Interval-convolution obstruction eliminates the entire denominator-(2,3) class and closes budget twenty-five (23 December 2026).

**Existing-idea and literature audit at d19164ae06a4d0a2cbef78654f7917f126a3b7fe.** Checked THEORY.md, integer-complexity/index.md, this file §§10–11,16.3,17.1–12, fixed-defect-rank-shells.md, sparse-digit-chambers-and-cube-rigidity.md, the canonical ternary digit map and weighted normal-form README. §17.10 tests s and 2s, §17.12 handles small-budget cases; the interval argument below is a strict extension, degree- and budget-independent for its specified denominator class. Published input: Altman–Arias de Reyna, [Integer complexity: Stability and self-similarity](https://arxiv.org/html/2111.00671v6), Prop. 2.25 and Thms. 2.26–27 (closed good coverings and effective construction), Prop. 2.29 (leading-coefficient lower bound), and Thm. 1.18 (degree-one stable complexity). These justify the finite-cover and stability background in §§10,13,18, but not the interval-convolution obstruction or exact 27-term support theorem proved here. No publication priority is claimed. The ordinary weighted model and its arbitrary-menu extensions are kept distinct.

**General four-interval necessary test.** At a fractional split let A(0)=u/P, B(0)=v/Q, with P=3^p,Q=3^q and positive numerators coprime to 3, as in §17.10. Write positive-index coefficients A_t=a_t/(P/3), B_t=b_t/(Q/3), with 0<=a_t<=P/3, 0<=b_t<=Q/3. Put R=PQ/3. At any t>0 the product coefficient is zero or one, so
```
v a_t+u b_t+3 sum_{r+w=t,r,w>0} a_r b_w = 0 or R.
```
Let L(z) be the set of bounded nonnegative integer pairs (a,b) solving v a+u b=z; let s be the smallest positive support exponent. Assume L(R) consists of a single pair (i,j), necessarily both positive, and L(R-3ij) consists of a single pair (I,J). The hypotheses are finite arithmetic tests; if multiple pairs occur, skip this particular screen rather than infer impossibility.

For s<=t<2s there is no positive-index convolution, so the state is either (0,0) or (i,j). At 2s the state is (I,J). At 3s the cross contribution, before the factor 3, is
```
i J + j I + m i j
```
for a nonnegative integer m (number of ordered contributing pairs both strictly between s and 2s). Hence its possible states are contained in the finite set H obtained by taking L(R-3*(iJ+jI+mij)) for all nonnegative m with nonnegative right side. Include (0,0) if iJ+jI=0. This accounts for arbitrary intervening exponents, not just multiples of s.

For 2s<t<3s every contributing positive-index pair has both indices in [s,2s); thus the state is zero or belongs to the union of L(R-3mij) over allowable m>=0. Each such state (c,d) can contribute i*d+j*c to the cross sum at 4s through the unique complementary exponent in (s,2s) with state (i,j). Let K be the finite set of these nonzero possible increments. Consequently the 4s cross contribution lies in
```
i b + j a + I J + <K>_N,   (a,b) in H,
```
where <K>_N is the additive nonnegative integer monoid generated by K. It may overcount because positions and intermediate states are correlated; overcounting only weakens a necessary exclusion test. Every cross term has been included: (s,3s), (3s,s), (2s,2s), and the open complementary intervals. If for all these candidates neither the coefficient equation with right side R nor the all-zero case can hold, the split is impossible. Truncate the monoid to k<=R/3 and compute it by an exact Boolean addition recurrence. No degree bound or arithmetic-tree cost assumption is needed.

**Complete denominator-(2,3) obstruction.** After the first two equations, enumerate u in 1..8 and v in 1..26, coprime to 3, with u/9+v/27>=1. The 16 possible pairs all have unique first and second states. The four-interval screen excludes the following at 3s:
```
(1,25),(1,26),(2,23),(4,19),(4,23),
(7,13),(7,16),(7,20),(7,25),(8,11),(8,19).
```
The remaining five are excluded at 4s:
```
(2,25),(5,17),(5,22),(7,23),(8,17).
```
For example (u,v)=(7,23) has (i,j)=(2,5),(I,J)=(1,4). The only 3s state is (0,6) with m=0. Intermediate states for 2s<t<3s have nonzero increments K={20,13,6}. The 4s base cross sum is 16, so only monoid increments <=11 matter; these are 0,6. Neither residual 81-3*(16+k)=33 or15 admits a bounded solution to 23a+7b=residual. For (7,25), states (1,8),(2,1) give base cross 17 at 3s, additional 8m, and residuals 30 or6, neither of which admits 25a+7b=residual. This eliminates the two outstanding cases of §17.12 even with arbitrarily large budgets. For (p,q)=(2,4) the same screen removes four of twelve first-two survivors, leaving eight (necessary, not realizable): (1,73),(2,67),(4,61),(5,61),(5,74),(7,67),(7,68),(8,73).

**Budget-five refinement for u=8,v=73,p=2,q=4.** The first two equations give uniquely A_s=1,B_s=1/9,A_(2s)=0,B_(2s)=1. If A has constant 8/9 and normalized budget <=5, a product at its root is excluded by §17.12's Newton line. Its constant digit mass is four. On an unbranched normalized spine it has at most one nonleading positive term; since A_s=1, every positive coefficient is integral. If there is a branching product, the initial chain's budget is 1,2 or 3, too small to generate the constant by itself, so the branch has positive constant. The same token counts as in §17.12 for u=8 force the two branch factors to be binomials (the token argument did not require A_(2s)>0). If their leading exponents coincide, they give a leading coefficient at 2s=1, impossible because A_(2s)=0. If distinct, the smaller exponent is s, and its coefficient is the opposite constant, hence that constant equals one. The other nonleading coefficient lies at the larger exponent r>s, with d=r+s and r>d/2. The valuation slope forces it to be integral, hence also one; both constants are now one. Their product is one before the positive outer additions, contradicting A(0)=8/9. Thus only the unbranched integral-positive-coefficient case remains.

Write A=8/9+T where T is a zero-constant unit polynomial, and C=81B with nonnegative integral coefficients <=81. Since (8+9T)C has constant 8*73 and all other coefficients multiples of 729,
```
C = 73 * (1 - (9/8)T + (9/8)^2 T^2) mod 729
  = 73 + 9 T + 81 T^2 mod 729.
```
The inverse of 8 modulo 729 is 638; the series terminates at the quadratic term. If T has two or more monomials, the sum of the first two distinct exponents receives at least 162 in the cross term. In this budget-five case there can be at most two monomials (the leading term and one nonleading term), so that cross coefficient is exactly 162, not in [0,81]. Thus T can only be a monomial, so A is binomial and §17.2 replaces it. The argument also covers budget four by §17.11(a).

**Exact replay and support theorem.** Use the tuple loops in §§17.9–10, the high-band check of §17.12 and the interval screen above. Implementation pseudocode for the interval screen:
```
F=L(R); if |F|!=1: keep unless F empty
(i,j)=the unique F; G=L(R-3ij); if |G|!=1: keep unless G empty
(I,J)=the unique G
H = union L(R-3*(iJ+jI+mij)) for m>=0 with residual>=0
if iJ+jI=0: add (0,0) to H
K = {i*d+j*c>0 : (c,d) in L(R-3mij), m>=0 with residual>=0}
reach[0]=true; reach[k]=any(reach[k-h] for h in K, h<=k)
keep iff some (a,b) in H has base=i*b+j*a+IJ equal zero
   or some reachable k<=R/3 has L(R-3*(base+k)) nonempty.
```
Here base=0 allows the all-zero cross case, so retaining such a row is safe. Test both factor orientations if necessary; the replay used the budget-ordered orientation. All numbers fit exact integers at these budgets. Counts before the high-band/interval filters are 6,29,67,128,226 at budgets 22..26. (The 29 at 23 give 21 rather than 20 distinct denominator-oriented rows; §17.12's necessary two-row conclusion is unchanged.) Afterwards, with factors oriented by increasing denominator, the survivors at 22 and 23 are empty. At 24 there is only (a,x,y,p,q,u,v)=(15,4,5,2,4,8,73); at 25 only (15,4,6,2,4,8,73),(15,5,5,2,4,8,73),(16,4,5,2,4,8,73). The budget-five refinement replaces all four. Thus every normalized expression of budget <=25 admits no strictly improving fractional split. Applying the existing induction in §17.6 gives
```
G_st(P)=G(P)=R_direct(supp P) for R_direct<=26.
```
In particular every monic unit-coefficient polynomial with at most 27 terms has its exact ordinary and stable asymptotic complexity intercept determined by the support recurrence, including the eventual uniformly dilated evaluations of §13. Strict improvement requires R_direct>=27, G_st>=26 and at least 28 terms. This is not unrestricted support equality or a new fixed-exponent certificate. At budget 26 the interval, high-band and budget-five tests leave six necessary rows, not known realizations. The method is a general symbolic convolution obstruction, with no extrapolation from bounded polynomial degrees.


17.14. Integral-prefix rigidity and a sixth-budget boundary (23 December 2026).

**Overlap audit at 70d32d6903a6f2af8563cc0946ca0d574b1b3b96.** Read THEORY.md, integer-complexity/index.md, §§10–11,16.3,17.1–13 here, fixed-defect-rank-shells.md, sparse-digit-chambers-and-cube-rigidity.md, ranked-residue-window-counting.md and the canonical digit map. The previous interval obstruction excluded (2,3); this strict extension eliminates six of the eight surviving (2,4) constant pairs at every budget, and uses the prior grammar and finite modular test to resolve budget 26. It does not duplicate the existing recurrence or make a claim about undilated numerical complexity.

**Integral-prefix rigidity for denominator (2,4).** Write A=(u+3U)/9, C=81B, with U zero constant, coefficients in {0,1,2,3}, and C integer with all coefficients in [0,81]. The inverse modulo 729 gives C=v sum_{k=0}^5(-3/u)^k U^k. Define c1=(-3v/u) mod729, cI=(3c1) mod729, c2=(81v/u²) mod729, where inverses are modular and residues are least nonnegative. For the following six pairs the exact constants are
```
 u,v      c1   cI   c2
 1,73     510  72   81
 2,67     264  63   81
 4,61     501  45   81
 5,61     255  36   81
 7,67     492  18   81
 8,73     246   9   81
```
For each, the unique first state of §17.10 has a_s=3, so the first positive A-coefficient is integral. Suppose r is the first strictly fractional positive coefficient, U_r in {1,2}. Let T be the unit support of integral positive A-coefficients before r. Until r, C's coefficients are prescribed by v+cI T+c2 T² modulo 729 (all higher powers of 9 vanish). If there are at least two prior integral exponents s<t, the first two, then r cannot exceed s+t: otherwise at s+t the quadratic term has exactly two contributions (no other pair of positive exponents can sum to s+t), and the residue is 162 or 162+cI, both above 81. Consequently at r the number m of ordered pairs of earlier integral exponents summing to r is at most two: prior to s+t only the pair (s,s) at 2s is possible; at s+t only (s,t),(t,s) are possible. This bound also holds if there is only one earlier positive exponent. The coefficient at r therefore has residue c1 U_r+81m mod729. For each row and U_r=1,2, m=0,1,2, all six possible residues exceed 81 (direct integer check), contradiction. Thus all positive A-coefficients are integral. If at least two exist, take its two largest exponents d>e. In T² the coefficient at d+e is exactly two, and T has degree d<d+e, so C has residue 162 there. This is impossible. Hence A is binomial and §17.2 replaces it. The proof has no cost or degree restriction and strictly strengthens §17.13's budget-five result for (8,73). Of the eight prior necessary (2,4) pairs only (5,74),(7,68) remain as potentially nonbinomial.

**Budget four at (2,4;7,68).** A has constant 7/9, with digit mass three, and A_s=1/3, A_(2s)=0. The Newton line excludes an outer product. An unbranched normalized spine has at most one nonleading positive term, so A=X^r+X^s/3+7/9 with r>s (or a replaceable binomial). A branched expression has initial chain budget 1 or 2 and positive branch constant; the token argument in §17.12 forces two binomial children. Equal exponents would give a leading coefficient at 2s, forbidden. Distinct leading exponents s<r give nonleading coefficients equal to the opposite constants, so the first is 1/3 and the second, at r>(s+r)/2, must be integral by the Newton line, hence 1. Therefore A=X^(r+s)+X^r+X^s/3+7/9. In both shapes the scaled polynomial has 7+3U, U_s=1,U_r=3, no other positive exponent below r. The inverse coefficients v(-3/u)^k mod729 for k=0..5 are (68,75,72,594,162,243). At r the coefficient of C is 225 plus the k-th entry if r=ks for 2<=k<=5, reduced mod729; no other term can contribute. The possible residues are 297,90,387,468 or 225 if r/s is not such an integer. All exceed 81. Thus this candidate is impossible at cost four.

**Large constant-token mass at small budget.** For p=3, A(0)=26/27 has digit mass six. At budget <=5 a split into two nonconstant monic factors would, by the same extremal Newton-line argument as §17.12, have positive integer denominator exponents summing to three, namely (1,2). Their reduced numerators multiply to 26 but are at most 2 and 8, impossible. If instead there is an initial constant-addition chain of budget a>=1, the rest costs at most 5-a<=4, hence contributes at most E(5-a)<=5-a tokens; the chain contributes <=a. The constant requires six, contradiction (the unbranched case has the same bound). This excludes (3,4;26,79) at x<=5, independently of B.

**One-third first factor and the second-support test.** For p=1,u=2,x<=3, A is irreducible over the normalized ternary-rational positive-factor grammar by its denominator-one Newton line. As proved in §17.9 for this same A shape, a nonbinomial A of budget <=3 must have exactly two positive monomials (constant mass two and at least one nonleading term). The proof there excludes the only potential branch of two budget-one children under one outer addition, independently of q and v. For q=5,v=121 use §17.10's exact second-support ratio screen: the only passing possibility r/s=3 with no additional s+r term yields T=X^s+X^(3s). The inverse coefficients mod729 are (121,183,90,594,567,243); the coefficient of C at 5s is 567>243. Thus this case cannot occur. Note the related v=181 at x<=3 has the same unique ratio and forbidden coefficient at 5s equal to 324. For p=1,u=1,x<=2, the nonbinomial shape must also have exactly two positive monomials (constant token one, root Newton obstruction, branch beneath one outer addition needs budget3). The v=170 second-support screen gives unique ratio 3, and the forbidden coefficient at 5s equals 324. For u=1,v=182 or188 no second-support ratio passes at all. These arithmetic checks simply instantiate the existing §17.10 finite ratio procedure; no new arbitrary-q theorem is being claimed for those cases.

**Equal complement.** For any fractional split with f=A(0),g=B(0) in (0,1), if f+g=1 both first positive coefficients equal one, since the coefficient of the product there is one and each is <=1. If there is a next positive support exponent r>s in the union of the two factors, it cannot equal 2s because the existing cross term at 2s already equals one. At r!=2s the cross term is zero, hence both coefficients at r must also equal one. The cross coefficient at s+r is then at least two, impossible. Thus both factors are binomial, regardless of denominator exponent. In particular the surviving (3,3) complementary constants u+v=27 are replaceable at arbitrary budget.

**Exact screen and consequence.** At budget 26 §17.13's six necessary rows are
```
(15,5,6,3,4,26,79), (15,6,5,2,4,8,73),
(17,4,5,2,4,7,67), (17,4,5,2,4,7,68),
(18,3,5,1,5,2,121), (19,2,5,2,4,1,73).
```
The integral-prefix theorem replaces the second, third and sixth; the budget-four argument excludes the fourth; the token-mass argument excludes the first; the ratio test excludes the fifth. Exact replay: 226 raw budget-oriented rows before the high-band and interval screens, all six after prior filters eliminated by these proofs; check the modular residues using repeated multiplication, not floating powers. Therefore the recurrence induction of §17.6 gives
```
G_st(P)=G(P)=R_direct(supp P) when R_direct<=27.
```
Every monic unit polynomial of at most 28 terms now has the exact ordinary and stable asymptotic intercept, with the existing uniform dilation conditions of §13. At budget 27, applying all the new screens to the 399 raw rows leaves exactly three still necessary, up to exchange: (15,6,6,3,4,26,79), (17,5,5,2,4,7,68), (18,4,5,1,5,2,121). In particular no assertion that those rows are realizable, or that unrestricted support equality holds, is made. No fixed-target numerical search is used.


17.15. Two complete denominator subclasses and the 29-term asymptotic support theorem (23 December 2026).

**Overlap audit at 4dd58ebb55ec5533f74eab66bda0ef127b6ea31e.** Checked THEORY.md, both topical indexes, this file §§10–11,16.3,17.1–14, fixed-defect rank shells, sparse-digit chambers and the weighted normal-form README. §17.14 already handled several of these pairs only at small budgets. The following replaces those partial restrictions by budget-independent coefficient obstructions, and extends the existing exact support threshold by one. Weighted cost transfer is only via the declared literal-one specialization; no fixed-target computation.

**Complete denominator-(1,5) replacement.** Reproduce the finite second-support test of §17.10 with q=5, including the leading congruence v=(-u)^5 mod3. Across u=1,2 and v=1..242 coprime to three, after the first two coefficient tests, exactly three constant pairs pass the second-support test for nonbinomial A: (1,170),(2,121),(2,181). For each the only ratio is r/s=3 with no monomial at s+r=4s, where r is the second positive exponent of T in A=T+u/3. All coefficients of T are 0 or 1. Thus T has terms at s,3s, not at 2s,4s; additional terms can be at any exponents strictly above 3s subject to this exclusion.

Let C=243B. Its coefficients are uniquely determined mod729 by v sum_{k=0}^5(-3/u)^k T^k. At 5s any added monomial strictly between 3s and 5s cannot contribute through a nonlinear term: combining with positive s or its repeated powers would require the exponent 4s or 3s, respectively, and the first is absent and the second accounted for. Two exponents >3s cannot sum to 5s. Therefore only the possible linear term T_(5s) can alter the coefficient computed from s,3s. Exact residues without or with that linear term are:
```
(u,v)      C5s if absent    C5s if present
(1,170)          324              543
(2,181)          324              417
(2,121)          567               21
```
The first two rows are impossible as C coefficients must be in [0,243]. In the third row T_(5s)=1 is forced. At 6s the only additional possible linear term is T_(6s): a new exponent strictly between 3s and 6s can participate in a sum to 6s only if it is an integer multiple of s (the possibilities 4s,5s were fixed), and two strictly greater than 3s sum to >6s. The residues from the terms s,3s,5s are 351 or 534 depending on the absence or presence of the 6s term. Both exceed 243. This contradiction eliminates the entire (1,5) denominator class except binomials, which are replaceable by §17.2, without cost or degree bounds. The calculation only uses the bounded second-support test and modular inverse, not a restriction to three monomials.

**Budget-independent obstruction for (2,4;7,68).** In the notation A=(7+3U)/9, C=81B, U has positive-index coefficients in {0,1,2,3}, and the inverse coefficients mod729 are (68,75,72,594,162,243). From the first two tests U_s=1, U_(2s)=0. Let r be the next positive U exponent, which exists unless A has no leading coefficient one (U_s=1 is strictly below its required leading 3). If s<r<2s, the first equation forces U_r=1. At s+r, no other quadratic pair contributes (s,r are the first two support positions), and higher products require at least 3s>s+r. Thus C_(s+r) has residue 2*72+75 U_(s+r), lying in {144,219,294,369}, all >81. So r>2s. At 3s the residue is 594+75 U_(3s) mod729; the only admissible coefficient is 2, yielding 15. This also excludes r other than 3s: if 2s<r<3s, r is the first after s, its inverse coefficient is 75 U_r, so U_r=1; it cannot affect C_(3s) since r+s>3s. In that case, at s+r in (3s,4s), the inverse contributions from s,r give 144, and no pure s-power coincides, nor can any later exponent plus positive s equal s+r, nor can any ≥2r pair. Again 144+75 U_(s+r)>81. Therefore r=3s, U_r=2. At 4s the residue from these fixed terms is 162+4*72+75 U_(4s)=450+75 U_(4s), exceeding 81 for all four possibilities and never wrapping modulo729. Any extra exponent strictly between 3s and4s cannot occur in a nonlinear term at 4s. This proves impossibility for arbitrary budget. Together with §17.14, only (5,74) remains potentially nonbinomial in denominator (2,4).

**Six-token constant at budget six.** For A(0)=26/27 in (3,4;26,79) the outer product is impossible at every budget by the denominator-(1,2) Newton split argument of §17.14. Its first two specified positive coefficients are A_s=1/9 and A_(2s)=4/9; both nonleading, by the equations of §17.10. Constant digit mass six already consumes six budget units on an unbranched spine, so such a spine is impossible at budget <=6. For a branch under an initial chain of budget b, 1<=b<=4, the branch must have positive constant (a zero constant or a monomial shift above it would require all six tokens from b). The chain contributes at most b uncollected constant tokens and at least one. The product branch contributes the product of its children's token counts. Total token count is at least six and congruent to six modulo two, since carrying decreases the count by two.
- b=4 leaves child budgets at most 1+1, product token count at most one: impossible. b=3 leaves at most 1+2, product count at most two: impossible.
- b=2 leaves at most 1+3 or 2+2. To reach six requires product count four, hence exactly two tokens in each cost-two factor; both are binomial by §17.5. Distinct exponents must be s,2s, making degree 3s. But the Newton slope v3(A_(2s))>=-3+3*2/3=-1 contradicts v3(4/9)=-2. Equal exponents also cannot give the specified two nonleading positions.
- b=1 leaves at most 1+4 or 2+3. The product token count must be five: at most six are available from the branch, plus one from the chain, and total must be even and >=6. The first split produces <=4, and in the second the two counts are positive integers at most 2,3, with no product five. Thus impossible.
This extends the previous constant-mass exclusion to x<=6, with no assumptions about degree or location of other support exponents.

**Exact replay and consequence.** Use the budget loops §§17.9–10, the high-addend inequality §17.12, general interval screen §17.13, §17.14's integral-prefix/equal-complement test, and the three exclusions above. At budget 27 the 399 raw rows reduce after all previous filters to the three rows listed in §17.14, each now excluded. At budget 28, the 643 raw rows reduce to only (15,7,6,3,4,26,79): the (2,4;5,74) row with x=4 obeys §17.12's low-budget slope rule, and the (2,5;8,235) row with x=4 is binomial by §17.11(a). At budget 29, the same filters leave eight rows (necessary only); no claim those are realizable. Applying the already established induction of §17.6 yields
```
G_st(P)=G(P)=R_direct(supp P) for R_direct<=28.
```
Thus every monic unit-coefficient polynomial with at most 29 terms has its exact ordinary and stable asymptotic intercept, under the uniform dilation conditions in §13. Strict advantage requires R_direct>=29,G_st>=28 and at least 30 terms. This is structural polynomial theory, not a solution of arbitrary undilated integer complexity. The sole remaining next-boundary proof obligation is the constant 26/27 at budget seven with the specified early coefficients.


17.16. Early-support overlap and repeated-triple obstruction; the 31-term exact support theorem (23 December 2026).

**Overlap audit at b1bbbaf993908881edcf9f8f0eb7408dedc6da3d.** Checked THEORY.md, both topical indexes, this file §§10–11,16.3,17.1–15, fixed-defect rank shells, the canonical ternary digit map and weighted normal-form README. The interval test in §17.13 admits arbitrary counts of local pair states at 4s; the new inequalities impose genuine compatibility between those states rather than duplicate the old monoid test. They eliminate the final budget-28 case independently of cost and degree, and close the next budget as well. Ordinary literal-one cost and declared-cost variants are not conflated.

**Early-support overlap bound.** Use §17.13's coefficient lattice, R=PQ/3, and suppose L(R)={(i,j)}, L(R-3ij)={(I,J)}. Suppose the union of positive supports contains a next exponent r with s<r<2s. Its state must equal (i,j), since no positive-index convolution is present. At s+r the only contributing positive-index pairs are (s,r) and (r,s): any other positive index exceeds r (it is the second smallest support exponent), so no further pair sums to s+r. Therefore its state (a,b) belongs to L(R-6ij). At 2s+r the pairs (s,s+r),(s+r,s),(r,2s),(2s,r) are four distinct ordered pairs. Positivity gives the necessary overlap inequality
```
3*(i*b+j*a+i*J+j*I) <= R.
```
If no (a,b) in L(R-6ij) satisfies it, there is *no* extra exponent in (s,2s). Then at 3s the only cross contribution is iJ+jI; at 4s it is i*b3+j*a3+IJ for the selected 3s state, since no open-interval pair can occur. Test these equations, allowing the all-zero coefficient when the total cross sum vanishes. This strengthened screen is valid for arbitrary degrees and all budgets whenever the required first two states are unique.

For the following constant pairs (with p,q as indicated), the overlap calculation is:
```
 p,q;u,v       (i,j)   (I,J)   (a,b)   cross sum at 2s+r    R/3
 3,4;26,79     (1,25)  (4,13)  (7,1)          289           243
 2,5;8,235     (3,3)   (2,29)  (1,55)         261           243
 2,5;7,229     (3,6)   (2,31)  (1,56)         279           243
```
All three force an empty open interval (s,2s). For the first row the 3s state is uniquely (0,15), so at 4s the required equation is 79a+26b=729-3*(15+4*13)=528, with no bounded solution. In the second and third rows the 3s equation already has no bounded solution. Thus these three constant pairs are impossible at arbitrary cost, including the outstanding budget-seven case (3,4;26,79). This also explains why the earlier budget-six constant-token proof was sufficient but not the strongest possible.

**Final denominator-(2,4) pair (u,v)=(5,74).** Here R=243 and the unique first and second states are (2,19),(1,11). The nonzero states on the open interval (s,2s) all equal (2,19). At 3s the cross contribution is 41+38m, where m counts ordered pairs of strictly intermediate support exponents summing to 3s. The equation 74a+5b=243-3(41+38m) has only the state (0,24) at m=0: at m=1 its residual is 6, and m>=2 is too large. Consequently no two strictly intermediate exponents, including a repeated one, sum to 3s.

For r in (2s,3s), any positive-index contributing pair lies in [s,2s). Its state is zero or belongs to L(243-114m), m=0,1,2, giving respectively (2,19),(1,11),(0,3). A nonzero cross contribution at 4s from an intermediate t in (s,2s) and its complement 4s-t in (2s,3s) therefore contributes 76,41 or 6, before multiplication by three. The fixed endpoint contribution at 4s is 2*24+1*11=59; the available additional amount is at most 22, so only increments 6 are possible. The equation 74a+5b=66-3k has no solution for k in {0,6,18}, and the only solution at k=12 is (0,6). Therefore exactly two distinct intermediate exponents t produce nonzero complements of the third state (0,3). For each such t, its complement 4s-t is a sum of two distinct early exponents x,y in [s,2s), with exactly two ordered representations (m=2).

Choose one resulting triple t+x+y=4s. Neither x nor y can equal s, since then t plus the other would sum to 3s, forbidden. If t,x,y are all distinct, each of their complements has at least two ordered representations from the other two exponents. It cannot have more than two; hence each creates an increment 6 at 4s, contradicting exactly two increments. Otherwise one of x,y equals t (they are distinct from each other). Say x=t. Then the complement of y is 2t in (2s,3s); it has the diagonal ordered representation (t,t). Any other representation would add at least two ordered pairs, impossible since m<=2. Thus its state is (1,11), yielding the forbidden increment 41. Both cases contradict. This eliminates the final potentially nonbinomial denominator-(2,4) pair; together with §§17.13–15, that entire denominator class is now replaceable, without a budget restriction.

**Remaining budget-29 low-factor costs.** At (2,5;7,239) the first and second A-coefficients are both 1/3, so the cost-four test of §17.12 applies. At (2,5;7,221), R=729, first state (2,41), second (0,69); L(R-6ij) is empty, so the second positive support position cannot lie in (s,2s). The 3s state is (0,45) and the 4s state is (1,34). Thus A_s=2/3 and A_(4s)=1/3 are both strictly fractional and nonleading. A has constant 7/9 with digit mass three, and at budget <=4 no unbranched spine can have the two nonleading terms. Its outer product is excluded by the p=2 Newton-line argument of §17.12. An outer chain of one or two units leaves a branching product of at most three or two units, positive constant, and the same saturation argument as §17.12 forces both children binomial. Equal exponents cannot give two nonleading positions; distinct exponents require the two nonleading positions s,4s. The coefficient at the larger exponent 4s lies above half the degree 5s and hence must be integral by the Newton line, contradicting A_(4s)=1/3. This removes the last budget-four row.

**Replay and consequence.** Repeat §§17.9–10's exact budget loop and the subsequent high-band and interval tests. Add the above early-support overlap check, the complete (2,4) exclusion, and the two low-factor cost exclusions. The raw oriented row counts 643 at budget28 and 1030 at budget29 reduce to zero nonreplaceable survivors. At budget30 the same tests leave twelve necessary rows from 1604 raw rows; no realizability assertion. All new cross-sum and residual calculations are finite integer equations that do not depend on polynomial degrees or on the sizes of the positive exponents. By the existing §17.6 induction:
```
G_st(P)=G(P)=R_direct(supp P) when R_direct<=30.
```
Thus the exact ordinary and stable asymptotic intercept of **every monic unit-coefficient polynomial with at most 31 terms** is determined by the direct support recurrence, with the uniform sufficiently-dilated evaluation conditions from §13. Strict weighted advantage requires R_direct>=31, G_st>=30 and at least 32 terms. This does not give a universal undilated C(n) formula or any fixed numerical exponent certificate.


17.17. Denominator-(1,6) rigidity via lattice support and exact prefix recursion (23 December 2026).

**Overlap audit at 5707d0019ec2ff579a97ff7212c18368da37233c.** Checked THEORY.md, both topical indexes, §§10–11,16.3,17.1–16 of this canonical proof, fixed-defect-rank-shells.md, sparse-digit-chambers-and-cube-rigidity.md, saturated-forest-and-near-cube-gap.md, the canonical ternary digit map, and the weighted normal-form README. The second-support screen in §17.10 explicitly leaves four (1,6) constant pairs; the argument below eliminates all four without imposing a cost or degree bound. This is a strict extension, not a repeat of the finite binomial ratio tests. The literature input remains Altman's bounded-defect polynomial covers ([1603.06122](https://arxiv.org/abs/1603.06122)) and Altman–Arias de Reyna's stability framework ([2111.00671](https://arxiv.org/html/2111.00671v6), in particular Proposition 2.29 on polynomial complexity). Neither cited result supplies the following denominator obstruction; no priority assertion is made.

**Theorem.** Under the hypotheses of §§17.1,17.9, every fractional split with denominator exponents (1,6) is replaceable by the binomial rule of §17.2 or impossible. This holds in the ordinary normalized literal-one grammar; no general weighted transfer is asserted.

Proof. Write A=T+u/3, B=C/729, with T zero-constant unit-coefficient and C integer with coefficients in [0,729]. Both factors are monic. Set M=2187. The scaled product (u+3T)C has constant uv and all nonconstant coefficients 0 or M. By §17.9,
```
C = v sum_{k=0}^6 (-3/u)^k T^k (mod M).
```
Here u=1 or 2, v in [1,728], v=1 mod3 by the leading coefficient congruence. For a nonbinomial A, let s<r be the first two positive support exponents. The simultaneous first-two equations of §17.10 give 54 pairs before its second-support test: enumerate j=(729-v)/u in [1,243] integral and J=(729-3j)/u in [0,243] integral. Apply the exact second-support test with normalized s=1, r=2,...,7 (7 generic) and eps=0,1. The only surviving rows, with (r/s,eps) and C coefficients at s,r,s+r, are
```
u,v       r/s,eps     C_s,C_r,C_(s+r)
1,505     4,0         672,24,99
1,562     4,0         501,96,396
2,379     3,0         525,66,207
2,379     4,0         525,120,126
2,559     3,0         255,282,288
```
These are necessary tests only.

**Lattice-support lemma.** More generally, for any such scaled product with Q=3^q, M=3Q, if C_s>Q/2, every exponent of T belongs to s times the positive integers. Indeed if t were its first exponent not divisible by s, all earlier positive exponents would be multiples of s. No sum of two or more positive support exponents can equal t: it would either use t itself or only earlier multiples of s. Therefore the inverse congruence gives C_t=C_s, since both are least nonnegative residues at most Q<M. At s+t the two product contributions 3 T_s C_t and 3 T_t C_s sum to 6 C_s>M, contradiction. This lemma applies to the first three constant pairs, where C_s=672,501,525.

With support in sZ, put e_n=T_(ns) in {0,1}, c_n=C_(ns). For n>=1 let
```
h_n=3 e_n v + 3 sum_{i=1}^{n-1} e_i c_(n-i)
c_n=(-h_n/u) mod M, least nonnegative residue.
```
The prefix is feasible only if c_n<=729 and u*c_n+h_n in {0,M}. Enumerate e_1=1, and each subsequent e_n in {0,1}. The following table gives the unique feasible prefix and the two rejected final choices (c_n, product coefficient):
```
u,v       feasible e prefix    feasible c prefix     next e=0          next e=1
1,505     101                 672,171,159           1881,4374         366,4374
1,562     10010               501,684,135,96,396     1134,4374         1635,6561
2,379     10100               525,306,66,207,324     1602,4374         2127,6561
```
All paths terminate by n=6, including any choice to end the positive support earlier (all subsequent e_n=0). For the last pair (2,559) the second-support test requires r=3s, so there is no other exponent below 3s; the prefix at s,2s has c=255,711. At 3s, e_3=1 requires c_3=282 and gives scaled product coefficient 4374, not 2187. Larger exponents cannot repair it. Thus every nonbinomial case is impossible, irrespective of degrees and cost. The binomial rule handles remaining cases.

**Exact replay.** The first table is obtained from §17.10's modular coefficient calculation over 54 constant pairs and 12 choices of (r,eps) per pair. Expand powers truncated at r+1, reduce coefficients modulo M, test the three bounded residues and the exact product coefficient at r+1. In the second table compute the two branches at each successive n by the displayed recurrence; modular inverses modulo M are 1 and 1094. No floating point or bound on actual support exponents is used.

**Budget consequence.** Applying this whole-class exclusion to the twelve necessary oriented budget-30 rows of §17.16 removes seven, including (u,v)=(1,547),(1,562),(1,565),(2,379),(2,415),(1,541),(1,544). The five remaining rows (necessary, not realizable) are
```
(a,x,y,p,q,u,v)
(19,5,6,2,5,7,221)
(19,5,6,2,5,7,239)
(21,4,5,3,4,19,62)
(22,3,5,2,5,4,167)
(23,2,5,2,5,1,218)
```
The 31-term exact theorem is unchanged until these are excluded. The lattice-support lemma is independent of q and may reduce higher denominator classes to finite prefix obstructions where its threshold holds.


17.18. Two-factor lattice-support rigidity and the 32-term exact support theorem (23 December 2026).

**Overlap audit at 0ab43bff36fcc3dcee0e7b4a20db8f511bc627ca.** Checked THEORY.md, both topical indexes, the canonical asymptotic proof §§6,10–17.17, sparse-digit-chambers-and-cube-rigidity.md, fixed-defect-rank-shells.md, ranked-residue-window-counting.md and the canonical ternary digit map. §17.17 proved a lattice-support lemma for a unit-coefficient first factor and a large initial inverse coefficient. The new lemma applies to two arbitrary ternary-rational factors with uniquely determined initial coefficient state. The additional compatibility obstruction and budget-four argument below eliminate the five remaining budget-30 rows; this is a strict extension of §§17.16–17.17. No weighted-cost or undilated numerical extrapolation.

**General lattice criterion.** Use the state lattice L(z) of §17.13, with R=3^(p+q-1). Suppose L(R)={(i,j)}, with both entries positive. If s is the first positive exponent in the union of supports, and L(R-6ij) is empty, every exponent of either factor is a multiple of s. Indeed, suppose t is the least exponent in the union which is not such a multiple. At t, there is no contribution from two positive indices: a pair of smaller indices would sum to a multiple of s. Thus the state at t is (i,j). At s+t, two positive indices can contribute only as (s,t),(t,s): two pre-t indices sum to a multiple of s; both indices >=t have sum >=2t>s+t; an index larger than t leaves a complement less than s. Consequently the coefficient at s+t must be one, with state in L(R-6ij), impossible.

Once all exponents lie in sZ, the entire state prefix can be computed independently of the value of s. For each n>=1, define z_n=sum_{k=1}^{n-1} i_k j_(n-k). If z_n>0, the allowed states are precisely L(R-3 z_n). If z_n=0, (0,0) is also allowed. At n=1 choose the stipulated nonzero state. This is an exact necessary coefficient recurrence; no degree bound is introduced.

Three surviving rows satisfy this criterion; their unique prefixes and impossible next residuals are
```
p,q;u,v       unique prefix states                          next residual
2,5;7,221     (2,41),(0,69),(0,45),(1,34)                    402
2,5;4,167     (3,57),(0,54),(1,19),(1,55)                    -99
2,5;1,218     (3,75),(0,54),(1,25),(1,61)                    -207
```
In each case no state in L(next residual) exists (for the first, 221i+7j=402 has no bounded solution). Positive cross contributions prevent a zero product coefficient. This excludes all three constant pairs without a cost bound.

**Stronger lattice obstruction for (2,5;7,239).** Here R=729, L(R)={(1,70)}, L(519)={(1,40)}, L(309)={(1,10)}, and L(99) is empty. The least nonmultiple t, if it exists, must have state (1,70) and s+t state (1,10) by the same argument. The 2s state is (1,40): only (s,s) contributes there. The four ordered pairs involving the endpoints s,t+s and 2s,t contribute 190 at 2s+t (before multiplication by three), leaving at most 243-190=53 for other cross contributions.

If t>2s, no other ordered pair can contribute: two multiples of s cannot sum to the nonmultiple 2s+t; two nonmultiples are at least 2t>2s+t; one nonmultiple at least t leaves a multiple at most 2s, so only s or 2s. Thus the required state would lie in L(159), empty. If s<t<2s, any extra positive-index pair has one index strictly between s and 2s (two indices >=2s already exceed 2s+t) and its other index strictly between s and 3s. Every nonzero state in [s,2s) equals (1,70), since the positive cross sum is zero there. A state in (2s,3s) comes entirely from ordered positive pairs with indices in [s,2s); these each contribute 70. Its permitted nonzero states are therefore (1,70),(1,40),(1,10) by the displayed L-values; four or more cross pairs exceed R/3. At 2s itself the state is already (1,40). An extra diagonal pair hence contributes at least 70, or an extra distinct unordered pair at least 70+10=80. Either exceeds 53. Thus no extra pair can contribute, and L(159) again is empty. This rules out a nonmultiple t (equality t=2s would not be a nonmultiple).

The lattice prefix is uniquely (1,70),(1,40),(0,57), then L(438) empty at 4s. Hence this pair is impossible at all costs as well.

**Final row (3,4;19,62), A budget four.** Here the first two simultaneous states are (9,9),(6,6), so A_s=1, A_(2s)=2/3. Both precede its leading term: the latter is nonintegral and occurs at a larger index. Its constant 19/27 has ternary digit mass three. Apply the weighted valuation extremal-index argument of §17.12 to A itself: an outer nonconstant product would have two positive denominator exponents summing to three, hence 1,2, with numerator product 19. This is impossible because the reduced numerators are at most 2 and 8 and 19 is prime. An unbranched normalized spine requires at least three units for the constant plus two for the two nonleading positive terms. If branching occurs beneath an outer chain, the chain consumes one or two units, and the branch must have positive constant (otherwise the chain contributes all three constant tokens). Since primitive scalar factors disappear under normalization, no nonzero monomial shift can appear above this positive branch constant. As in §17.12, the two branch children are binomial: for outer budget two both have budget one; for outer budget one a cost-two child, if present, must contribute two constant tokens to obtain the three required in total, hence is binomial by §17.5. Equal exponents give only one positive nonleading term. Distinct exponents must be s,2s, so the branch product, after the outer chain modifies its constant, gives
```
A=X^(3s)+(2/3)X^(2s)+X^s+19/27.
```
All A exponents are multiples of s. All B exponents must be too: if t were the first positive nonmultiple in B, every previously appearing exponent in either factor is a multiple of s. No positive cross pair can sum to t, so its nonzero state must equal (9,9), contradicting A_t=0. But with the stated first two states, the 3s state must solve L(729-3*(9*6+9*6))=L(405)={(5,5)}. This gives A_(3s)=5/9 rather than 1, contradiction. This eliminates the last budget-four case, not the entire denominator-(3,4) class.

**Replay and implication.** To reproduce the five state calculations, enumerate L(z) by looping i=0,...,3^(p-1), setting j=(z-v*i)/u, and retaining integral j in [0,3^(q-1)]. Iterate the prefix recurrence allowing the all-zero state only when the cross contribution vanishes. The first-pair lattice check was empty for 7,221; 4,167; 1,218. The 7,239 cross-overlap check gives L(159)=empty. For 19,62 the same prefix gives (9,9),(6,6),(5,5). All computations are exact bounded linear equations; the exclusion of nonlattice support is symbolic, not extrapolation from bounded degrees.

Together with the prior raw enumeration of 1604 budget-30 rows and the seven eliminations of §17.17, all twelve necessary survivors at normalized cost 30 are excluded. The induction of §17.6 therefore advances the unconditional exact ordinary and stable asymptotic intercept theorem to
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=31.
```
In particular every monic unit-coefficient polynomial with at most **32 terms** has exact ordinary and stable asymptotic intercept from the direct support recurrence, and the evaluation conclusion holds for sufficiently dilated arguments under §13. Any strict advantage requires R_direct>=32, G_st>=31 and at least 33 terms. The proof supplies no fixed-exponent certificate and does not establish unrestricted support equality.


17.19. Infinite support cascade and the 33-term exact support theorem (23 December 2026).

**Overlap audit at c8c22b3e2da00b57498b78c5985b3c153d733fb4.** Checked THEORY.md, both topical indexes, canonical asymptotic §§10–11,16.3,17.1–18, fixed-defect rank shells, the canonical ternary digit map and weighted normal-form README. The new budget-31 enumeration uses the existing coefficient, high-addend, interval and lattice tests without claiming them as new. The new support cascade eliminates the previously budget-limited (3,4;19,62) case at all costs, and two small-budget token tests plus a high-mass obstruction close the next universal boundary. No weighted-menu or numerical fixed-exponent transfer.

**An infinite-support obstruction for (3,4;19,62).** In the notation of §§17.13,17.18 let R=729, first state at s be (9,9), second at 2s be (6,6). Every nonzero state strictly between s and 2s is (9,9). For t strictly between 2s and 3s the linear row is L(729-243m), where m counts ordered positive-support representations of t with both indices in [s,2s). The possible states for m=0,1,2,3 are respectively (9,9),(6,6),(3,3),(0,0). At m=0 the all-zero state is also possible; m>=4 is impossible.

At 3s the endpoint cross sum is 108. Intermediate pairs add 81m, so m=0 or 1; the resulting state is respectively (5,5) or (2,2), since L(405)={(5,5)}, L(162)={(2,2)}. At 4s, the endpoint cross sums are then 126 or 72 respectively. Every extra nonzero contribution from the complementary intervals (s,2s) and (2s,3s) adds 162,108 or 54. The exact residual equations show:
```
base 126: none of L(729-3*(126+54k)) nonempty for k>=0;
base 72: only k=0 is possible, with state (0,27).
```
Check k only up to the nonnegative residual bound. Thus the 3s state must be (2,2), with exactly one intermediate ordered representation of 3s. A distinct pair would count twice, so there is a support exponent t_0=3s/2. Also every complementary position 4s-t, for t in the open interval (s,2s) belonging to the support, must have zero state: otherwise it contributes a forbidden positive increment at 4s.

The zero state at 4s-t_0=5s/2 has at least the two ordered representations (s,t_0),(t_0,s). Its product coefficient is positive, hence one, so there must be exactly three ordered representations (each contributes 81 before the factor three). The third must be a diagonal; hence t_1=(4s-t_0)/2=5s/4 is also an intermediate support exponent. Inductively if t_n=(4s-t_(n-1))/2 is already in the open interval, the complement 4s-t_n equals t_(n-1)+t_n. The two distinct ordered representations force a third, diagonal one, so t_(n+1)=(4s-t_n)/2 is also in the support. Starting at 3s/2, these exponents stay in (s,2s), are pairwise distinct (the affine map is a strict contraction with fixed point 4s/3, and the initial point is not fixed), and never reach the fixed point. This contradicts finite polynomial support, even allowing rational exponents. Thus (3,4;19,62) is impossible at arbitrary budgets. This cascade is stronger than the budget-four Newton argument of §17.18.

**Fresh exact budget-31 enumeration.** Use the same raw budget-ordered loops of §§17.9–10 (including the exact chain test), which return 1604 at 30 as a regression and 2479 at 31. Apply the high-band test of §17.12, orient by increasing denominator and remove duplicates: 1674 rows at 31. For reproducibility remove the previously excluded denominator classes (1,q<=6),(2,q<=4), complementary f+g=1; the already excluded pairs (2,5;7,221),(2,5;7,239),(2,5;4,167),(2,5;1,218),(2,5;8,235),(2,5;7,229); (3,4;26,79); and (3,4;19,62) only at x<=4 initially. This leaves 231 rows. Apply the interval monoid test of §17.13 and early-support overlap test of §17.16, yielding seven necessary rows:
```
(a,x,y,p,q,u,v)
(19,6,6,4,5,80,241)
(21,4,6,2,5,8,155)
(21,5,5,3,4,19,62)
(22,4,5,3,4,13,68)
(22,4,5,3,4,13,76)
(22,4,5,3,4,22,35)
(23,2,6,3,4,1,80)
```
Apply the general lattice criterion of §17.18 to three of them, where each L(R-6ij) is empty. Their exact uniquely forced lattice prefixes and failing next residuals are:
```
p,q;u,v        prefix                                 failing next residual
2,5;8,155      (3,33),(0,54),(1,11),(1,47)             45
3,4;13,76      (6,21),(0,27),(2,7),(2,25)               -9
3,4;22,35      (7,22),(7,1),(2,8),(6,9)                -30
```
The next state equation is empty in each case, with positive cross sum. These exclusions are independent of budget. The cascade above removes the 19,62 row, leaving three.

**High token mass, (4,5;80,241), x=6.** A(0)=80/81 has ternary digit mass eight. An outer monic nonconstant product is impossible by the same Newton-line extremal-index argument as §17.12: denominator exponents sum to four and both are positive, so their numerators multiply to 80 but are at most 2*26=52 for exponents 1,3, or 8*8=64 for exponents 2,2. An unbranched spine contributes at most six constant tokens. If a branching product occurs beneath a nonempty outer chain of budget b, 1<=b<=4, it must have positive constant (a zeroed branch constant would require the chain to supply all eight tokens). The maximum uncollected constant-token counts from the branch and chain combined are, for b=1,2,3,4, respectively 7,6,5,5: use the maximal E(c)E(6-b-c) over positive child budgets and add b. None reaches eight. This excludes the row.

**Two remaining small-budget cases.** Both (3,4;13,68) and (3,4;1,80) have unique first two states (9,9),(6,6), forcing A_s=1,A_(2s)=2/3, and both are nonleading. For 13/27 at budget four, its constant has three tokens, and the outer product is excluded by the prime numerator 13 with denominator exponents 1,2. The same token/branch argument as §17.18 for 19/27 forces a product of two binomials beneath an initial positive constant chain. Their distinct exponents are s,2s, with opposite constants 1 and 2/3. Their product constant is 2/3 already greater than 13/27, so cannot be increased to the latter. For 1/27 at budget two an unbranched spine needs three units (one constant and two nonleading monomials). A branch must be an outer product of two budget-one binomials, since any additional outer chain would exceed budget. Equal exponents have only one nonleading term; distinct exponents force one binomial constant 2/3, impossible at budget one (a power of three). Thus both rows are excluded.

**Replay and exact theorem.** The raw enumeration loops over a,x,y,p,q,u,v with a+x+y=B, x<=y, x>=2, 3p,3q<a, p+q>=5 and excluding p=1 or q=1 with the other <=4, using exact ternary digit token bounds T(2)=1,T(3)=2,T(b)=E(b) otherwise. Require u,v units, u/P+v/Q>=1, N=PQ-uv<=E(a), the leading congruence for denominator one, the two bounded coefficient equations, and the chain check §§17.9–10. Compute C(N) by the usual exact sum/product recurrence up to E(27)=19683; this is a general constant-budget screen, not a numerical exponent certificate. Then replay the filters and small equations specified above. All 2479 raw oriented possibilities at budget31 reduce to zero, with the budget30 regression also reducing to zero. Every normalized expression of cost <=31 therefore has only replaceable fractional splits. The §17.6 induction now proves
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=32.
```
In particular all monic unit-coefficient polynomials with at most **33 terms** have exact ordinary and stable asymptotic intercept, with the uniform sufficiently-dilated evaluation conditions in §13. Strict advantage requires R_direct>=33, G_st>=32, and at least 34 terms. The support cascade does not by itself imply unrestricted support equality.


17.20. Symmetric-state saturation at the fifth coefficient and exact support through 34 terms (23 December 2026).

**Overlap and literature audit at 46e34fdc9cc3398abc6e9f6c822ff44b067afd9f.** Checked THEORY.md, both topical indexes, this proof §§10–11,16.3,17.1–19, fixed-defect ranks, the canonical ternary digit map, sparse-digit chambers and W's weighted normal form. The published low-defect covering and stabilization framework is Altman, [1603.06122](https://arxiv.org/abs/1603.06122), and Altman–Arias de Reyna, [2111.00671](https://arxiv.org/html/2111.00671v6), Theorems 1.18 and 1.20 on degree-one stable families. These concern prescribed substantial or nearly substantial polynomial representations; they do not provide the following arbitrary-support denominator obstruction. The prior infinite-support proof §17.19 handles a single symmetric constant pair. The new fifth-coefficient argument covers the full symmetric denominator subclass, and the budget-32 screen gives a strict extension. No priority, general weighted transfer or fixed numerical target claim.

**The entire (3,4), u+v=81 subclass is impossible.** Here R=729, 1<=u<=26, v=81-u, both units modulo three. In the coefficient lattice
```
v i+u j=81i+u(j-i),  0<=i<=9, 0<=j<=27.
```
When the right side is divisible by 81, the congruence forces j=i because gcd(u,81)=1 and -9<=j-i<=27. Hence the first two states are (9,9),(6,6); all nonzero intermediate states in (s,2s) are (9,9). Exactly as in §17.19, possible 3s states are (5,5),(2,2), as the endpoint cross sum 108 plus 81m gives m=0 or1. For every t in (2s,3s), either the state is zero, or its equation has right side 729-243m, so the state is one of (9,9),(6,6),(3,3),(0,0). At 4s the endpoint cross sum is 126 or 72 and all extra contributions come in multiples of 54. Thus the required residual is 729-3*(126+54k) or 729-3*(72+54k), always 27 modulo81. The linear equation requires u(j-i)=27 mod81. If u=2 mod3 no solution exists in the allowed difference interval (the residue would be -27); if u=1 mod3, the only possible difference is 27, forcing (i,j)=(0,27).

In that remaining case the cross sum at 5s is already greater than R/3=243: the pair (s,4s) contributes 9*27=243, and the pairs (2s,3s),(3s,2s) contribute strictly positively (the 3s state has both entries positive). No additional coefficients can reduce this positive sum. Thus the product cannot be unit-coefficient away from zero, regardless of budget or support degree. This excludes all 18 admissible symmetric numerator pairs. The single-pair cascade of §17.19 is retained as a different, more generalizable positivity argument, but this simpler fifth-coefficient proof already handles that pair.

**Exact budget-32 screen.** Apply §17.19's raw loops at total 32, now evaluating exact small constant costs up to E(28)=26244. Raw budget-oriented survivors: 3701; after high-band test, denominator orientation and deduplication: 2515. Apply the prior class exclusions of §17.19, adding the previously eliminated (2,5;8,155),(3,4;13,76),(3,4;22,35),(3,4;19,62) globally, (3,4;13,68) for x<=4, (3,4;1,80) for x<=2, and (4,5;80,241) for x<=6. This yields 490 rows. The interval and overlap tests retain nine:
```
(a,x,y,p,q,u,v)
(19,7,6,4,5,80,241)
(21,5,6,3,4,17,79)
(22,4,6,2,5,5,158)
(22,4,6,2,5,5,197)
(22,4,6,2,5,7,152)
(22,5,5,3,4,13,68)
(23,3,6,2,5,2,197)
(23,3,6,3,4,1,80)
(23,4,5,3,4,7,74)
```
Five satisfy the global lattice criterion L(R-6ij)=empty, and the recurrence of §17.18 gives these unique prefixes and impossible next residuals:
```
p,q;u,v       prefix                                  failing residual
3,4;17,79     (6,15),(0,27),(2,5),(2,23)               63
2,5;5,158     (3,51),(0,54),(1,17),(1,53)              -63
2,5;5,197     (2,67),(1,26),(1,35),(0,48)              258
2,5;7,152     (3,39),(0,54),(1,13),(1,49)              9
2,5;2,197     (3,69),(0,54),(1,23),(1,59)              -171
```
All five are eliminated at arbitrary budget. The symmetric-state proof removes 13,68; 1,80; and 7,74 (and all other u+v=81 pairs), leaving only 80/81 at budget seven.

**Eight-token constant at budget seven.** A(0)=80/81 in (4,5;80,241), first positive coefficients 1/27 and 4/27 at s,2s, has the same forbidden outer product and mass-eight constant as §17.19. Both specified fractional positive coefficients are nonleading. An unbranched spine would already need eight constant tokens. If an outer chain of budget b>=1 precedes a branching product, it has b<=5 and cannot supply the eight tokens alone, so the branch constant is positive. Parity of uncollected token mass is preserved under ternary carrying.
- For b>=3 the maxima b+max E(i)E(7-b-i) over positive child budgets are <=7 (for b=3,4,5 they are 7,6,6). Impossible.
- For b=2 the branch has at most budget five and contributes at most six tokens. Total mass must be at least eight, so both the two outer tokens and six product tokens are required. Only the child split 2+3 with token counts 2,3 works; both children are binomial by §17.5.
- For b=1 the split 1+5 supplies at most six tokens before the chain. The split 2+4 supplies at most eight, with product of counts in [1,2] and [1,4]; the required odd product >=7 is impossible. The split 3+3 supplies at most nine; the only odd product >=7 is 9, requiring three tokens in each child, so both are binomial.
Thus a possible branch consists of two binomials of positive constants. Equal exponents cannot give two nonleading positions; distinct exponents must be s,2s and give degree 3s. The Newton slope v_3(A_(2s))>=-4+8/3=-4/3 contradicts v_3(4/27)=-3. This excludes the last row. Integer token mass and the degree/valuation slope are the only assumptions beyond the normalized grammar.

**Conclusion.** All 3701 raw budget-32 symbolic possibilities reduce to zero; the coefficient calculations are bounded integer lattice equations and the budget loop uses general constant-cost DP, not large argument evaluation. The §17.6 induction proves
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=33.
```
Every monic 0/1 polynomial with at most **34 terms** therefore has exact ordinary and stable asymptotic intercept through the direct support recurrence, including the sufficiently dilated evaluations of §13. A strict improvement requires R_direct>=34, G_st>=33 and at least 35 terms. The result is not unrestricted unit-support equality or an undilated formula for C(n).


17.21. Constant-token-conditioned support bounds and exact support through 35 terms (23 December 2026).

**Overlap audit at d55e42f44914ffdaae6562bcf089dfdd98a73df5.** Checked THEORY.md, both topical indexes, canonical asymptotic §§10–20, sparse-digit-chambers-and-cube-rigidity.md, fixed-defect rank shells, ranked residue windows and canonical digit map. The known total token bound 2^b (§16.1), low-budget constant token bounds (§17.5), and Newton-line restrictions are reused. The new two-parameter support envelope conditions on exact uncollected constant-token count; it supplies a genuinely stronger high-mass support restriction at budget eight. The budget-33 screen below closes the next exact range. No weighted-menu transfer or fixed numeric target.

**Token-conditioned support envelope.** For any normalized positive-degree expression of addend budget at most b, let t be the uncollected number of ternary tokens at exponent zero after expanding integer addends and distributing products as in §16.1. Let M(b,t) upper-bound the number of its distinct support exponents, with value zero for impossible states. Set M(b,0)=2^b, build the other entries for t=1,...,2^b in increasing b, and take the maximum of the following (empty maximum zero):
```
M(b-1,t)                                    if b>=1
M(b-q,t-q)+[t=q]                            1<=q<=min(b,t), M(b-q,t-q)>0
M(x,u) M(b-x,v)                             1<=x<b, u,v>=1, uv=t
```
Use out-of-range entries zero. This is an upper envelope, not an exact attainability claim. Proof: normalized scalar factors disappear; a nonzero monomial shift zeroes the constant and is covered by M(b,0). An addend contributing q positive constant tokens costs at least q and increases the support size by at most one if the previous constant is zero, otherwise not at all. A positive-constant product has two positive-constant nonconstant factors after scalar removal, multiplying token counts and with support size at most the product of support sizes. Each factor requires at least one addend-budget unit. The monotone budget term allows unused capacity. This proves the bound by induction, using the total 2^b token envelope to make the recurrence finite. If the canonical digit mass of the constant is k, then t>=k and t=k mod2, because carrying three tokens into one lowers their count by two. Therefore this recurrence can be tightened further for a specified constant or structural coefficient target without testing support degrees.

**Eight-token constant at budget eight, (4,5;80,241).** The constant 80/81 has canonical mass eight, and the same Newton-line test as §17.19 excludes an outer product. An unbranched spine has no budget to create a nonleading positive term after paying the constant mass eight. For a branch under a positive outer chain of budget b, 1<=b<=6, its constant must be positive and the chain only adds constants (otherwise the chain supplies all eight mass). Its two child budgets x+y<=8-b, counts u,v>=1 and chain count k∈[1,b] must satisfy uv+k>=8 and uv+k even. Compute the maximum of M(x,u)M(y,v) on this finite list. The exact upper bounds for b=1,2,3,4,5,6 are 8,8,4,4,0,0. This follows by the displayed recurrence through b=8; no optimization over exponents is required. The chain does not change the positive-constant branch support.

On the other hand the first two states are (1,79),(4,67), R=6561. At 3s the endpoint cross sum is 383 and each ordered pair of strictly intermediate exponents contributes 79. The equation L(6561-3*(383+79m)) has a solution only for m=10,11,12, respectively states (2,32),(5,20),(8,8). Thus there must be at least ten distinct intermediate exponents: an exponent has at most one complement that sums to 3s, and every such exponent has positive A coefficient 1/27 (all states in (s,2s) equal the first state). Hence A has more than eight support terms. This contradicts the token-conditioned bound, excluding this row at x<=8. Earlier mass/valuation proofs remain valid for smaller budgets; this supplies the first support-count proof at eight.

**Exact budget-33 replay.** The raw loops of §17.19, now with C(n) computed up to E(29)=39366, give 5546 budget-oriented rows. The high-band filter, denominator orientation and deduplication leave 3695. Apply the old replaceable pairs/classes and §17.20 exclusions, globally excluding (3,4;u,v) with u+v=81 and the five lattice-prefix rows, and the 80,241 row for x<=7. This yields 859 rows. The interval and overlap filters retain eleven:
```
(a,x,y,p,q,u,v)
(19,8,6,4,5,80,241)
(21,6,6,4,5,79,239)
(22,5,6,3,6,26,703)
(23,4,6,2,6,7,626)
(23,4,6,3,4,5,71)
(23,4,6,3,5,19,238)
(23,4,6,3,5,20,223)
(23,5,5,3,5,26,191)
(24,4,5,3,5,19,200)
(25,3,5,1,7,2,1621)
(26,2,5,1,7,1,1622)
```
Five more pairs have empty L(R-6ij), thus §17.18 forces lattice support. Their unique prefix recurrence and impossible next residual are
```
p,q;u,v         unique prefix                                            residual
2,6;7,626       (1,223),(2,38),(0,105),(2,56)                             51
3,4;5,71        (9,18),(3,6),(5,10),(0,27)                               -180
3,5;19,200      (4,73),(0,69),(1,61),(2,44)                              1014
1,7;2,1621      (1,283),(0,669),(0,90),(1,148),(0,447)                    -1161
1,7;1,1622      (1,565),(0,492),(0,711),(0,54),(1,403)                    -717
```
All five are excluded at arbitrary cost, independently of degree. Another lattice pair (3,6;26,703) has first state (9,9), second (0,243), and zero state at 3s. If any further positive state existed, at its least index t>=4s the cross sum would be zero (the only earlier nonzero support indices are s,2s), so the state is (9,9). At s+t the two ordered pairs s,t contribute 162; no other earlier pair can sum to s+t, since a pair using 2s would require t-s>=3s below t, where the support is absent. No later index gives a positive contribution as its complement is less than s. Thus the equation is L(R-486), empty. There is no such t, so A is binomial and §17.2 replaces the split at arbitrary budget.

**Remaining small-budget rows.**
- (4,5;79,239), x=6: canonical mass seven, numerator 79 exceeds the maximum denominator-split numerator product 64. An unbranched spine is impossible. Only the outer chain budget one with a 2+3 branch can reach seven uncollected tokens, requiring child counts 2,3; both are binomial. Here A_s=2/27,A_(2s)=8/27, both nonleading. Distinct exponents give degree 3s, where the Newton slope requires valuation >=-4/3 at 2s instead of -3. Equal exponents give only one nonleading term. Hence impossible.
- (3,5;19,238), x=4: constant 19/27 mass three, prime numerator forbids outer product, unbranched spine cannot pay two nonleading terms. Exactly as in §17.18 a positive-constant branch beneath outer budget one/two has two binomial children, with distinct exponents s,2s and degree 3s. Here A_(2s)=2/9 contradicts the Newton slope >=-1 at 2s. Equal exponents are impossible.
- (3,5;20,223), x=4: numerator 20 exceeds the maximal product 2*8=16 for positive denominator exponents summing to three. Mass four excludes unbranched support with two nonleading terms (1 and 8/9 at s,2s). Every branch beneath an outer chain has token count at most three (outer budget one leaves 1+2 children; two leaves 1+1). Impossible.
- (3,5;26,191), x=5: mass six, prime-to-three numerator 26 exceeds 16, and a positive branch beneath an outer chain at budget five supplies at most five constant tokens including the chain. An unbranched spine supplies at most five as well. Impossible. This is the same constant-mass obstruction previously used for 26/27 independent of the other factor denominator.

The final 80,241 row is excluded by the new envelope. Thus all eleven necessary boundary rows, and consequently all 5546 raw oriented candidates at normalized cost 33, are excluded or replaceable. The prior induction of §17.6 now proves
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=34.
```
Every monic unit-coefficient polynomial with at most **35 terms** has its exact ordinary and stable asymptotic intercept given by the direct support recurrence, including uniformly sufficiently dilated evaluations under §13. Strict advantage requires R_direct>=35,G_st>=34 and at least 36 terms. These remain general symbolic polynomial bounds, not a numerical exponent certificate.


17.22. Exact token-conditioned support envelope and multiplicative successor grade (23 December 2026).

**Overlap audit at 6c30f6f33946565c6874b08e5f8efad6f0c2dc9a.** Checked THEORY.md, both indexes, canonical asymptotic §§10,16,17.5,17.21, sparse-digit chambers, fixed-defect rank shells, ranked-residue windows and weighted normal-form README's joint support/constant-digit price cone. §17.21 used an upper envelope M(b,t) at fixed uncollected constant tokens; the weighted two-statistic inequality gives M*t<=2^b in the ordinary specialization. The following strengthens the first to an exact *attainable* envelope over supplied normalized polynomials with free exponents and gives a sharp integer-valued loss and stabilization threshold. It is not a claim about a prescribed support or coefficient pattern, nor a new numerical endpoint.

**Exactness of M.** Work in the ordinary normalized positive-degree grammar of §16.1 with addend budget b, and uncollected constant-token count t. Permit monomial exponents to be chosen freely among positive integers, and all supplied normalized coefficients to be in [0,1]. In fact every nonleading nonzero coefficient may be made strictly below one. The upper envelope M(b,t) of §17.21 is exactly the maximum support cardinality in this grammar (zero for no feasible state).

The upper proof was already given. To attain it, a zero-constant state of size 2^b is a product of b binomials, each costing one unit, with direct support sums, then a monomial shift; for b=0 use a monomial. Choose each binomial's normalized constant strictly between zero and one, by an efficient ternary leading scale. For the constant insertion transition with q tokens, implement q consecutive unit additions. Before each, increase the leading scale by an arbitrary nonnegative integer power of three, at zero normalized cost, so the new normalized constant stays strictly below one. The first addition inserts zero if absent; subsequent additions preserve support. Token mass before carrying grows by exactly q. For a product transition, dilate one child's exponents by an integer larger than the degree of the other; this preserves its constant-token mass and normalized cost and makes all pair sums distinct. The normalized leading coefficient remains one and every other nonzero coefficient is strictly below one, since at least one child monomial in a nonleading product is nonleading. The product has exactly the product of child support cardinalities. Every maximizing DP transition is therefore realizable with suitable scales and exponents. This explains why a recurrence for a maximally free envelope can be exact even though applying it to a fixed polynomial would be only a necessary screen.

**A smaller arithmetic recurrence identifies the exact support loss.** For positive integer t consider abstract formulas starting from 1, with successor x->x+1 and multiplication. Let j be the number of successor operations, l the number of literal ones (independent leaves), and normalized base budget b0=j+l. For b>=0 define
```
ell_b(t)=min {j : such an expression has value t and j+l<=b}.
```
Use infinity if no formula exists. Then
```
M(b,t)=2^(b-ell_b(t))    (t>=1),
```
with 2^(-infinity)=0. In particular each nonzero maximum is an integral power of two, despite the apparent odd-valued addition option in the original support recurrence.

Proof of lower bound: replace each literal 1 in the abstract formula by a cost-one positive-constant binomial. Its uncollected count is one and it has two monomials. Each successor becomes one unit constant addition to its positive-constant child and does not change support. Multiplication uses dilation for direct sum of supports, as above. The resulting normalized polynomial has count t, exactly 2^l monomials, and cost j+l. Append b-b0 separated one-token binomials at cost one each. This gives 2^(b-j) monomials and count t. For the upper bound induct through §17.21's DP: an addition of q tokens to a positive-constant state corresponds to q successors, increasing the required budget and the loss by q; a product combines two abstract formulas and adds both losses and budgets. The only other case is adding q=t tokens to a zero-constant state. Its support is at most 2^(b-t)+1, which is <=2^(b-t+1) for b>=t. The abstract t obtained by t-1 successors from one has base budget t and loss t-1, so this bound too is subsumed. Monotone budget steps merely append unused binomial capacity. This proves equality.

The integer loss is not ordinary C(t)-1: addition in this auxiliary arithmetic is restricted to successors, and its cost counts only successors while its constraint also counts literal leaves. For example t=16 has loss four with four successor gates and four leaves; t=17 has loss five, first attaining budget nine. The finite-budget loss is computed by
```
ell_b(1)=0 if b>=1, else infinity
ell_b(t)=min(1+ell_(b-1)(t-1),
             ell_x(u)+ell_(b-x)(v) over uv=t,u,v>=2,1<=x<b)
```
with impossible budget states infinity. Products with a factor of value one can only waste base budget and need not be retained. This recurrence operates on the constant-token count, not on polynomial exponent supports or coefficient grids.

**Exact eventual loss and first stabilization.** Define ell(t)=min_b ell_b(t), and k(t) the least budget attaining this minimum. Compute the pair lexicographically:
```
(ell(1),k(1))=(0,1)
(ell(t),k(t))=min_lex(
  (ell(t-1)+1,k(t-1)+1),
  (ell(u)+ell(v),k(u)+k(v)) over uv=t,u,v>=2 ).
```
Every child of an optimal successor or proper-product expression must minimize its successor count and, among ties, its base budget. Conversely these constructions attain the pair. Thus for every b>=k(t),
```
M(b,t)=2^(b-ell(t)),
```
and for every b<k(t) it is strictly smaller. This is a computable sharp onset, not merely eventual asymptotic growth. For example t=8 gives (3,6), t=9 gives (4,6), t=16 gives (4,8), t=23 gives (7,11). In particular ell(t)>=ceil(log_2 t), which recovers the weighted-price specialization M t<=2^b; the integer successor recurrence often gives a stronger rounded loss. There is no degree bound in these constructions, and no assertion of the same extremal support with prescribed degree, coefficient values or a fixed polynomial.

**Restricted weighted generalization.** In the common-radix normalized monomial/correction grammar with freely adjustable efficient radix scales, let an actual allowed constant correction of digit mass q have minimal positive charge a_q, and let tau be the cheapest such charge. Do not include nonradix scalar factors unless their separate state and price are accounted for. The exact freely chosen support envelope now has zero-token entry 2^floor(b/tau): each positive-degree correction can at most double support and a cheapest correction on a monomial attains doubling; disjoint product sums and a monomial shift attain the bound. For t>0 replace the addition transition in M by M(b-a_q,t-q)+[t=q] over admissible q; retain the product and unused-budget transitions. Each addition transition is realizable by the fixed integer c of mass q, since multiplying the prior expression by a sufficiently large efficient radix exponent makes its normalized contribution small enough to keep the constant strictly below one. Such exponents are unbounded in the efficient phase semigroup. Products again separate exponents. Thus the same state is exact in this restricted weighted grammar, with finite correction list at a fixed budget from the growth bound. The simple successor-loss reduction is particular to freely available unit insertions of charge one; weighted arbitrary scalar factors or phase constraints require their own additional state. This is not a claim about all weighted intrinsic minima.

**Exact replay.** Independently evaluated the original M recurrence for b<=10 and every 1<=t<=2^b, then compared with the lexicographic successor-loss pair. All 2047 comparisons satisfied the eventual upper bound and its exact equality criterion b>=k(t) (106 equalities). The first 24 onset pairs in order t=1,...,24 were
```
(0,1),(1,2),(2,3),(2,4),(3,5),(3,5),(4,6),(3,6),
(4,6),(4,7),(5,8),(4,7),(5,8),(5,8),(5,8),(4,8),
(5,9),(5,8),(6,9),(5,9),(6,9),(6,10),(7,11),(5,9).
```
Reconstructed maximizing ordinary successor/product witnesses for t=1,...,64 and budgets k(t),k(t)+1,k(t)+2. Use exact rational normalized coefficients with ternary denominators, choose sufficiently high scales before unit additions and direct products by exponent dilation. All 192 witnesses had the prescribed budget, constant-token count and support size; all 8190 normalized coefficient and scale-integrality checks matched (maximum support 256). These constructions verify the envelope arithmetic, not an unrestricted integer-complexity claim; the exact 35-term support intercept theorem of §17.21 remains unchanged.


17.23. Sharp binary defect of the successor grade and complete near-maximum support rays (23 December 2026).

**Overlap audit at 8c055129fa000d692908016a4574946485af389f.** Checked THEORY.md, both topical indexes, this proof §17.22's exact successor-grade envelope, fixed-defect rank shells, ordinary ternary-digit-sum-defect/README.md and the weighted normal-form README's sharp digit-defect and bounded catalogue sections. The ordinary digit-defect and finite-core approaches are established; the following is their explicit specialization to the auxiliary successor/multiplication loss from the exact free-support envelope. The auxiliary model is not ordinary integer complexity or a reuse-enabled addition chain.

For an expression in literal ones, successor x->x+1 and multiplication, let j be its number of successors (leaves and products have zero loss price). As in §17.22, ell(t) is its minimal j for value t. Put
```
d(t)=ell(t)-log_2 t,       c=log_2(4/3)>0.
```
For a supplied expression of value t define its supplied defect with j instead of ell(t). At a product supplied defects add; a successor applied to x contributes exactly 1-log_2(1+1/x). This contribution is zero for x=1 and at least c when x>=2, with equality just at x=2. Call the latter successors positive-charge successors. Every unit leaf has zero defect, so this is a nonnegative exact ledger, even when an expression is not optimal.

**Binary digit-defect bound.** If Q is the number of positive-charge successors in an optimal expression then d(t)>=c Q. Let s_2(t) denote binary digit sum. A zero-charge successor leaves digit sum one, a positive-charge successor increases it by at most one, hence by a factor at most two, and multiplication is digit-submultiplicative by positive binary convolution and carrying. Consequently s_2(t)<=2^Q and
```
ell(t)>=log_2 t+c log_2 s_2(t).
```
The coefficient c is sharp, since t=3 has ell=2 and s_2=2. Moreover equality holds precisely for t=2^k or t=3*2^k (k>=0). For positive-defect equality every positive-charge successor in an optimal expression must have operand 2 and the digit multiplication must have no carries. Flattening the product and contracting zero-charge 1->2 nodes leaves Q copies of 3 and a power of two. Two factors of 3 already yield a carry in binary convolution; with Q>=2 the digit count of their product is strictly less than 2^Q. Hence Q=1 in the positive case, while Q=0 yields powers of two. These stated families attain equality by the explicit successor construction and the universal lower bound. Applying §17.22 gives the support ceiling M(b,t)<=2^b/(t*s_2(t)^c), with the sharper exact successor recurrence available at finite budget.

**Complete first defect band.** The following are equivalent:
```
d(t)<1;
ell(t)=ceil(log_2 t);
t=2^k or t=2^k*(2^a+1), with k>=0,a>=1.
```
The first equivalence is integrality of ell and its growth lower bound. For an optimal expression with d<1 there are at most two positive-charge successors because 3c>1. If there are none, t is a power of two. If there is one, its operand is a power of two >=2, and all remaining factors contribute powers of two, yielding the stated form. With two successors, if they are nested then the operand of the second is >=3. Their combined charge is at least c+1-log_2(4/3)=1, impossible. If disjoint, both operands are powers of two >=2. Should either be >=4 their combined charge is at least c+1-log_2(5/4)>1. Thus each operand is 2, giving t=9*2^k=2^k*(2^3+1), already in the family. Conversely the displayed representations use exactly ceil(log_2 t) successors, hence are optimal. This classifies all token counts for which the eventual support growth M(b,t)=2^(b-ell(t)) reaches the elementary rounded bound 2^(b-ceil(log_2 t)); the exact first attainment budget remains k(t) from §17.22.

**Finite bounded-defect catalogue.** For every defect cap D>=0 an optimal expression of defect <=D has at most floor(D/c) positive-charge successors. Contract multiplications into product regions; every region has a zero-defect power of two and the corrected child regions, each with one positive-charge successor above it. There are at most floor(D/c)+1 regions, with finitely many rooted forest shapes and at most that many independent power-of-two exponent slots. Thus all such values are represented by a finite catalogue of positive read-once polynomial templates
```
E_v=2^(e_v) product_(w child of v)(E_w+1)
```
with nonnegative integral exponents e_v and each corrected operand E_w>=2; the supplied successor count is sum e_v plus the number of corrected edges. The count follows by assigning every zero-charge successor to exactly one product region. Conversely each template gives a genuine supplied expression with that count; the operand constraint ensures the reported positive-charge budget is exact. The catalogue with the additional test d_supplied<=D covers exactly the low-defect sublevel of the optimum, though not every supplied representation is necessarily optimal. This is an auxiliary successor-grade finite-core theorem with base two, not a finite catalogue assertion for unrestricted literal-one complexity. It gives a finite phase interface for stronger support-loss analysis using the already established residue and phase machinery after stating the new cost row.

**Exact replay.** For t=2,...,100000 compute ell(t) by successor/proper-factor DP and Q(t) as the minimum count of positive-charge successors among ell-optimal expressions (lexicographic refinement). Compare first-band membership via the integer inequality t>2^(ell-1) with odd part either one or one plus a power of two. Also check the exact integer inequalities 2^ell*3^Q>=t*4^Q and s_2(t)<=2^Q. All 99,999 cases match, with 152 first-band values and 16 positive cases attaining both ledger and digit lower bounds; all of the latter have odd part three. t=1 separately satisfies both classifications. These finite controls are not the proof. The exact ordinary asymptotic 35-term support theorem remains unchanged; the new result concerns the exact freely chosen envelope of §17.22.


17.24. Intermediate-support bound, gap rigidity and the 36-term exact support theorem (23 December 2026).

**Overlap audit at 08c8270cdd0c1ae8ae34159d379990850faebe3d.** Checked THEORY.md, both topical indexes, canonical asymptotic §§10–17.23, fixed-defect shells, canonical digit map and weighted normal form. The exact token-conditioned support envelope of §§17.21–22 is prior. This extension strengthens its use for early support in a branch, generalizes the earlier binomial gap obstruction, and closes the next symbolic budget. No fixed-exponent or unrestricted weighted-cost claim.

**Intermediate support from child cardinalities.** In a positive-constant branch A0=A1 A2 with both factors positive-constant and positive-degree, write s for the first positive exponent of A0. Neither child may have any smaller positive exponent, since it would survive multiplication by the other constant. Every term strictly between s and 2s therefore comes from a positive term of exactly one child times the other constant. Hence the number of intermediate support positions is at most (|supp A1|-1)+(|supp A2|-1). The same conclusion holds for A formed by an outer constant-addition chain above this branch. If the product of the two child support sizes is at most H and both sizes are >=2, their sum is at most 2+floor(H/2) (the convex maximum on the interval [2,H/2] is at an endpoint). Thus there are at most floor(H/2) intermediate positions. This uses the actual multiplicative branch bound, not the final cardinality of A; the support-size product itself may overcount collisions.

For (4,5;79,239), A(0)=79/81 has mass seven, its numerator precludes an outer product, and the first two nonleading coefficients are 2/27,8/27. At x<=7 the unbranched spine cannot supply them. Reuse M(b,t) of §17.21; if outer chain budget b precedes the positive branch, enumerate child budgets h+k<=7-b, token counts u,v, and positive outer count z<=b with uv+z>=7 odd. The maxima of M(h,u)M(k,v) for b=1..5 are 8,4,4,0,0. But the 3s equation L(6561-3*(722+154m)) has a solution only for m=9 (state (0,3)); each of the m intermediate ordered representations uses a distinct first exponent with positive A coefficient. The intermediate support bound gives at most four, impossible. This improves the prior x<=6 exclusion.

For (4,5;80,241), A(0)=80/81 has mass eight, forbids outer product as before, and the first two nonleading coefficients 1/27,4/27 preclude an unbranched spine at x<=9. Enumerate the same branch bounds at x=9, uv+z>=8 even: for b=1..7 the maxima are 16,16,8,8,4,4,4. Therefore there are at most eight intermediate A positions, whereas the 3s state requires m=10,11,12 by §17.21. This extends the exclusion to x<=9 without increasing the maximum-support envelope itself.

**General binomial gap rigidity.** Suppose a fractional pair is lattice-supported by §17.18, and its unique prefix state at s has A_s=1. If until index k s (k>=3) every intermediate state above s has A coefficient zero, the k-th state is zero, and the earlier B support ends by (k-1)s, then A is binomial whenever L(R-6ij) is empty, with (i,j) the first state. Indeed any first later support exponent t>ks must have first state (i,j), because all earlier positive cross pairs sum to at most ks (only A_s is nonzero above its constant). At s+t the two pairs s,t are the only possible positive contributions; a later exponent leaves a complement <s, two exponents >=t are too large, and earlier pairs already end at ks. The new coefficient is positive, requiring a state in L(R-6ij), impossible. Thus no later support exists; replace the binomial by §17.2. Gap states do not by themselves imply the conclusion without the specified earlier support and empty row.

**Fresh exact budget-34 screen.** The raw loops of §17.19, with C(n) up to E(30)=59049, yield 8259 oriented rows at budget 34. The DP may stop minimizing a constant's cost once the proven growth-envelope lower bound min{b:E(b)>=n} is achieved. High-band filtering, denominator orientation and deduplication leave 5458. Apply the previous class/pair exclusions, including §17.21's five global lattice cases, (3,6;26,703) replacement and five low-cost bounds. This leaves 1695, and the interval and early-overlap screens leave 45 rows. Of these 37 satisfy the lattice criterion. The following 33 have uniquely forced prefixes that fail at the indicated n and residual R-3 cross sum:
```
p,q,u,v      n   residual
2,6,7,530   5   708
2,6,8,475   5   741
1,7,1,1691   8   -414
1,7,1,1697   5   -429
1,7,1,1700   5   -654
1,7,2,1105   8   -1464
1,7,2,1117   6   -537
1,7,2,1153   5   459
1,7,2,1165   5   1620
1,7,2,1309   5   891
1,7,2,1357   6   1215
1,7,2,1405   5   405
1,7,2,1525   6   -1242
1,7,2,1573   5   993
1,7,2,1669   5   795
2,6,4,605   5   237
2,6,5,526   5   366
2,6,8,275   6   -1179
3,5,11,184   5   897
3,5,16,173   5   468
3,5,19,176   8   795
3,5,23,100   5   -324
1,7,1,1526   5   1404
1,7,1,1529   5   1080
1,7,1,1625   8   -1647
1,7,1,1628   5   1539
1,7,1,1631   5   1296
1,7,1,1634   5   1053
1,7,1,1637   5   810
1,7,1,1643   6   1215
1,7,1,1685   6   -1269
2,6,1,680   6   -339
2,6,4,497   6   -921
```
To reproduce every table entry use the prefix recurrence §17.18 with initial L(R), allowing zero state only when the cross sum vanishes; each row is a single path until its empty L. No bound on actual degrees is used. Four other lattice cases satisfy the binomial gap rule:
```
p,q;u,v        first state    subsequent nonzero B-only states   first absent index k
1,7;2,1261     (1,463)       399,495,351,567,243,729              8
1,7;1,1640     (1,547)       546,549,540,567,486,729              8
2,6;1,656      (3,219)       216,243                              4
2,6;2,595      (3,201)       189,243                              4
```
Here B-only states are the scaled b_i values (a_i=0); first A_s=1 and the listed kth state is forced zero in every case. These four are replaceable at all costs.

The eight remaining nonlattice necessary rows are
```
(a,x,y,p,q,u,v)
(19,9,6,4,5,80,241)
(21,7,6,4,5,79,239)
(23,5,6,3,5,19,238)
(23,5,6,3,5,20,223)
(23,5,6,3,5,26,185)
(23,6,5,3,5,26,191)
(25,3,6,3,5,10,233)
(25,4,5,2,6,8,331)
```
The first two are excluded by the intermediate-support bound above.

**Stronger lattice criterion for (3,5;19,238).** R=2187, first two states (4,65),(2,49). If t is the least nonmultiple, its state is (4,65) and s+t has state (0,33), the unique L(R-6ij). At t+2s the four endpoint ordered pairs contribute 458; the extra allowance is 729-458=271. If t>2s, no extra pair is possible by the proof of §17.18 (two nonmultiples exceed t+2s; a smaller multiple must be s or 2s). If s<t<2s, an additional pair has one index in (s,2s), the other in (s,3s). Every early nonzero state is (4,65), and states in (2s,3s) are zero or (4,65),(2,49),(0,33), from L(2187-780m). Extra distinct unordered pairs contribute 520,326 or132, and an extra diagonal contributes 260. With allowance 271 only 0,132,260,264 can be added in total. The residual equations L(813),L(417),L(33),L(21) are all empty. Hence t cannot exist. The lattice prefix (4,65),(2,49),(5,1) then fails at 4s with L(906) empty. This pair is impossible at arbitrary budget, a strict extension of §17.21's low-cost argument.

**Remaining token/shape exclusions.**
- (3,5;20,223), x<=5: mass four, numerator 20 precludes an outer product and first two nonleading coefficients are 1,8/9. The spine needs six units. A branch beneath outer budget one may reach at most five total tokens, so by parity and mass it needs four, i.e. product count three; only split 1+3, child counts 1,3 can do this. Outer budget two needs four tokens, requiring split 1+2, both full counts. Outer budget three needs two child ones plus three outer budget, with child product count one and chain count three. In all allowed cases both children are binomial. Distinct exponents give opposite constants 1,8/9, product constant 8/9 already larger than 20/27; equal exponents contradict two positive nonleading positions.
- (3,5;26,185), x<=5: mass six, numerator 26 precludes an outer product; spine has at most five tokens and every positive branch under a chain has at most five (§17.21's 26/27 argument, independent of B).
- (3,5;26,191), x<=6: the same mass-six constant and two strictly fractional nonleading-coefficient argument of §17.15 applies with first coefficients 1,7/9 (the first is nonleading as the larger positive coefficient 7/9 lies after it). For clarity: a spine would need eight units. Outer chain b=1 leaves child budgets 1+4 or 2+3; total tokens even and >=6 would require product count five, impossible. b=2 needs product four, only 2+2 full token counts, hence binomial children. b>=3 cannot reach six. Distinct exponents s,2s give degree 3s and valuation at 2s >=-1, contradicting 7/9; equal exponents impossible.
- (3,5;10,233), x<=3: constant 10/27 has mass two and A_s=1,A_(2s)=8/9. Outer product would have denominator exponents 1,2 and numerators 2,5, the only feasible factorization of 10 in their ranges. Those constants have canonical masses two and three, respectively, which exceed total budget three (if a child cost one its maximum count is one; a cost-two child maximum count two). Spine requires four units. Branch under positive outer chain leaves only two budget-one binomials; distinct exponents must give opposite constants 1,8/9, impossible at cost one and their product already exceeds 10/27. Equal exponents again impossible.
- (2,6;8,331), x<=4: first two A coefficients are both 1/3, and §17.12's Newton-line/token consequence for constant 8/9 applies up to budget five independently of the other factor denominator.

All 45 final symbolic rows are now excluded or replaceable. Consequently all 8259 raw normalized budget-34 candidates fail to yield strict improvement. By §17.6,
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=35.
```
Every monic unit-coefficient polynomial with at most **36 terms** has its exact ordinary and stable asymptotic intercept given by the direct support recurrence, with the sufficiently-dilated numerical evaluation conditions in §13. Strict advantage requires R_direct>=36,G_st>=35, and at least 37 terms. No undilated complexity claim, arbitrary weighted transfer or numerical exponent certificate.


17.25. Genuine instability and effective uniform binary stabilization of the successor grade (23 December 2026).

**Overlap and literature audit at fd00274b589e07d48947e68a7a89a88352636e67.** Checked THEORY.md, both indexes, this canonical proof §§17.22–24, fixed-defect rank shells, critical-precision-and-uniform-stabilization.md and weighted normal-form README's uniform radix stabilization sections. The ordinary stabilization theorem of Altman–Arias de Reyna [2111.00671](https://arxiv.org/html/2111.00671v6), Theorem 1.13, and the algorithm in Altman [1606.03635](https://arxiv.org/abs/1606.03635) concern literal-one complexity under powers of three. The present grade charges successor operations only and uses powers of two; the earlier binary defect catalogue §17.23 did not determine its radial stability. The following strict synthesis gives a separate effective cutoff, confirms genuine instability and proves the exact normalization of that auxiliary model. No new claim for the classical stabilization theorem or dyadic complexity conjecture.

Use the successor grade ell(n) of §17.22 and defect d(n)=ell(n)-log_2 n, c=log_2(4/3). Define
```
ell_st(n)=min_{j>=0}(ell(2^j n)-j).
```
This minimum is attained since the sequence is integer, nonincreasing (multiply by 2 at one successor), and bounded below by log_2 n. Thus eventual linearity holds, but this alone supplies no computable onset. In fact the grade is genuinely unstable: ell(347)=13 and ell(694)=13, not 14. The proper-factor/successor recurrence through 694 proves both equalities; 694=(3*7*33)+1 supplies the matching upper witness with successor cost 2+4+6+1=13. Hence ell_st(347)<=12, without asserting its exact value from this one drop.

**Effective uniform cutoff.** For any cap D>=0 set Q=floor(D/c), and let U(Q)=0 for Q<=1, U(Q)=2^(Q-1) for Q>=2. For every n with d(n)<=D its first stabilizing shift J satisfies
```
J <= max(0,U(Q)-v_2(n)).
```
In particular when v_2(n)>=U(Q) the grade is already stable. The bound can be computed from d(n) without inaccurate logarithm comparisons: for integer q>=0, q c<=d(n) iff 4^q*n<=3^q*2^ell(n). Search successive q until the inequality fails. The stable grade and exact first stabilizing shift are then obtained by checking the explicitly bounded range.

Proof. As in §17.23 every optimum with defect <=D has at most Q positive-charge successors and is a product-region binary template. Consider a first stable shift 2^J n with J>0. In an optimal template its top exterior binary exponent must be zero: otherwise decrement it by one, retaining a genuine expression for 2^(J-1)n with successor count reduced by one. This would attain the very same minimum earlier, a contradiction.

With the exterior exponent zero, the value is a product of corrected factors E_i+1. Let q_i be the number of positive-charge successor nodes in that factor, including the top correction, so sum q_i<=Q. If E_i is even, its factor contributes zero binary valuation. If E_i is odd, the correction must have E_i>=3 because it is a positive-charge successor, and q_i>=2 (an operand with zero positive-charge successors would be a power of two, odd only if one). For h=v_2(E_i+1), the low h binary digits of E_i are all one: h<=s_2(E_i)<=2^(q_i-1) by the digit ledger of §17.23. Hence
```
v_2(product_i(E_i+1)) <= sum_{i:q_i>=2} 2^(q_i-1) <= U(Q).
```
The last inequality follows by merging positive q_i parts using 2^(a-1)+2^(b-1)<=2^(a+b-1); if Q<=1 there are no parts >=2. This yields v_2(n)+J<=U(Q), proving the claim. The argument bounds the **first** successful shift, not merely a sufficient gap after an observed improvement.

The no-exterior valuation envelope is sharp for supplied templates with Q>=2: take the corrected value (product_(i=0)^(Q-2) (2^(2^i)+1))+1 = 2^(2^(Q-1)). Each of the Q-1 binomial factors is one positive-charge successor, as is the final correction. There is no exterior binary factor in this supplied tree. This witness need not be optimal (indeed the output is a pure power of two); sharpness of U for first stable shifts is not claimed.

**Exact stable computation by the same finite catalogue.** The elementary algorithm is to compute ell at the finitely many inputs 2^j n for j up to the cutoff and select the first minimum ell(2^j n)-j. A template-based alternative avoids scanning every integer below the largest shift. Enumerate the rooted product-region shapes with at most Q positive-charge successors from §17.23, with nonnegative phase exponents and corrected operands >=2. Expand a shape into at most 2^Q binary monomial tokens. In a representation of a prescribed 2^j n each token eventually contributes to one final binary digit, and carries move it upwards at most 2^Q-1 positions (every carry decreases total token count). The phase of the root has a constant-path monomial of exactly that exponent; the phase of a child is the difference of the monomial along its root-to-child path and the monomial along its parent's path. Both are present by the positive product/correction recursion. Hence all phase exponents are recovered from finitely many target digit positions and bounded offsets by a triangular subtraction. Iterate these finite candidates, check the polynomial identity at the input and the corrected-operand constraints, and compare supplied successor costs. Every optimum at each tested j is covered by the defect cap D, so this gives an exact algorithm, not a complexity-class speed guarantee. The support-envelope onset k(t) of §17.22 and binary radial stability J here are different notions; neither automatically determines the other.

**Exact controls.** Compute ell through 200000 with the successor/proper-factor recurrence; the first failure of ell(2n)=ell(n)+1 occurs at n=347, with 1853 observed failures in n<=100000. This is a statement about the auxiliary grade, not ordinary integer complexity. Among n for which the proven cutoff remained inside the DP range, 862 complete finite shift windows were available; all 5761 comparisons of their grades to the cutoff minimum agreed. Independently enumerate product-region templates with q<=5 positive-charge successors, parent labels ordered before children, fixed root exponent zero and each nonroot phase in 0..3; discard corrected operands below two. Exact counts per q=0,...,5 are 1,3,21,219,3045,52923, with maximal v_2 values 0,0,2,4,6,9 respectively, all below or equal to the theorem's bound. This is verification of the valuation mechanism; unrestricted optimal sharpness is not inferred from these finite tests.


17.26. Complete denominator-one rigidity through opposing exponent fifteen (23 December 2026).

**Overlap audit at 3c370732ddec1faaebdd3a1cd89b94b15a3136ef.** Checked THEORY.md, both topical indexes, canonical asymptotic §§17.1–25, fixed-defect ranks, sparse-digit chambers, ranked-residue windows, and canonical digit map. §§17.9–10,17.15,17.17 already resolve (1,q) for q<=6 and §17.24 excludes selected q=7 pairs. The new deduction closes nine whole opposing-denominator classes q=7,...,15 using an exact symbolic modular test and the existing lattice-support criterion. It is independent of normalized cost or polynomial degree. No assertion for q>=16, the unrestricted support conjecture, or fixed numeric exponents.

**Closed coefficient formula for the second-support test.** Let p=1, q>=3, Q=3^q, M=3Q. As in §17.9 write A=T+u/3, 0<u<3, T unit-coefficient and zero-constant, B=C/Q with integral C coefficients in [0,Q] and constant v in [1,Q-1] prime to three. If A is nonbinomial, T has first two positive exponents s<r. Write
```
c_k = v(-3/u)^k mod M (least nonnegative residue), k=0,...,q;
c_k=0 for k>q.
```
The inverse congruence of §17.9 determines C. The three coefficients in the §17.10 second-support test have the following especially simple form, after choosing a ratio representative h:
```
C_s=c_1;
C_r=(c_1+c_h) mod M;
C_(s+r)=(epsilon*c_1+2*c_2+c_(h+1)) mod M.
```
Here h=2,...,q for r/s equal to that integer, and h=q+1 for every other ratio; epsilon is 1 if T contains s+r and 0 otherwise. Proof: at r a nonlinear monomial contributing from the earlier support can only be a pure power of X^s; at s+r the only terms beyond the possible linear term are the two ordered s,r terms and a pure power of X^s. Any additional exponent strictly past r cannot enter a nonlinear contribution up to s+r, since adding even s is too large. Hence all rational ratios are covered by the stated finite representatives, without presuming integer support. Retain only if these three residues are <=Q and the exact product equation u C_(s+r)+3(C_s+C_r+epsilon*v)=M holds. This is algebraically equivalent to the earlier truncated convolution, but needs only O(q) modular checks per pair.

**Exact exhaustive result.** For every 7<=q<=15, the finite numerator screen below leaves only pairs whose lattice L(Q-6j) is empty, where j=(Q-v)/u is the first scaled B coefficient. The general lemma of §17.18 then forces the entire positive support of both factors into sZ. Every such pair has a unique forced prefix in the lattice recurrence until an empty state equation at index at most 17; therefore no nonbinomial factor A is possible. In particular all these denominator classes are replaceable by §17.2 at any cost. The counts are
```
q      after first-two and leading       after second-support      max failing prefix index
7             162                               22                      8
8             486                               93                     12
9            1458                              342                     10
10           4374                             1184                     13
11          13122                             4025                     12
12          39366                            13425                     15
13         118098                            43971                     14
14         354294                           141942                     17
15        1062882                           454036                     17
```
All 659040 retained constant pairs have the empty L(Q-6j) and fail their lattice-prefix equation. The initial 1594242 pairs arise from the first-two test over these nine q values. These are exact algebraic constant-pair exclusions, not tests of polynomial degrees or numeric target exponents.

**Reproducible finite certificate algorithm.** The following pseudocode specifies every check; use exact integers and modular inverses.
```
for q=7,...,15:
 Q=3^q; M=3*Q
 for u in {1,2}, v=1,...,Q-1:
   if v mod 3 != (-u)^q mod 3: continue
   j=(Q-v)/u; J=(Q-3*j)/u
   if j not integral in [1,Q/3] or J not integral in [0,Q/3]: continue
   c=[v]; for k=1,...,q: c[k]=(-3*inv_mod(u,M)*c[k-1]) mod M
   c[k]=0 for k>q
   pass=false
   for h=2,...,q+1, eps in {0,1}:
     a=c[1]; b=(a+c[h]) mod M
     d=(eps*a+2*c[2]+c[h+1]) mod M
     if max(a,b,d)<=Q and u*d+3*(a+b+eps*v)==M: pass=true
   if not pass: continue
   L(z)={(i,(z-v*i)/u): i in {0,1}, (z-v*i)/u integral in [0,Q/3]}
   assert L(Q-6*j)==empty
   states=[(1,j)]
   for n=2,...,17:
     cross=sum(states[k-1].first*states[n-k-1].second for k=1,...,n-1)
     opts=L(Q-3*cross)
     if cross==0: opts=opts union {(0,0)}
     if opts empty: record exclusion; break
     assert len(opts)==1
     append sole state
   assert exclusion recorded
```
The first-two row is unique here because i=1. The leading congruence ensures v is a unit; the bounds on j and J encode the general first-two state equations. In the last loop an empty state is a degree-independent contradiction, and the zero state is allowed only when cross is zero, so no possibly valid prefix is lost. For these q the largest modular multiplication magnitude is bounded by 3*M*(M+1)/2<2^53, so the direct replay can use exact integer-valued binary64 arithmetic (or arbitrary-precision integers). The direct convolution method was separately matched at q=7 (22 pairs and all excluded), and the algebraic derivation justifies the faster formula at all q.

This result closes denominator-one fractional splits against any opposing exponent through fifteen, independent of token or addition budget. The universal 36-term theorem of §17.24 is not automatically advanced: a fresh complete next-budget screen must also handle pairs with both denominator exponents >=2. No conjecture for all q is inferred from the finite table. The finite prefix certificate provides a precise reusable exclusion algorithm for extending the denominator range if needed.


17.27. Shifted support compatibility and an unbounded exact family with a small complementary-degree ratio (23 December 2026).

**Overlap audit at ef02ed491a1acafe1acef59469ffa9e05ec3e417.** Checked THEORY.md, both topical indexes, this canonical proof §§16.2–3,17.8 and §§17.18–26, sparse-digit chambers, fixed-defect ranks, weighted normal-form README and canonical structural-divisibility map. The complementary-degree lower recurrence and an earlier unbounded family with ratio 1:(d-1) are already in §17.8. The following is a strict support-only strengthening: mandatory shifted exponents and propagation eliminate candidates even when the complementary degree ratio is 1:1. The finite support compatibility step applies to positive product interfaces in general; the intrinsic complexity consequence uses the ordinary normalized grammar only.

**Mandatory shifted support.** Let S be the support of a monic positive nonconstant unit polynomial, normalized to minimum zero, with maximum d and least positive exponent s. In a nonreplaceable fractional split its positive-constant product has the same support S and both factors have degrees j,d-j. By the first coefficient equation (§17.1), both factors have a positive coefficient at s. Thus
```
2s, s+j, s+(d-j) all belong to S
```
as well as j,d-j. More generally the possible supports of the two factors are contained in
```
Amax={a in S : 0<=a<=j, a+(d-j) in S, a+s in S}
Bmax={b in S : 0<=b<=d-j, b+j in S, b+s in S}.
```
The inclusions follow from multiplying each positive coefficient by the other constant, leading term and s-term. The mandatory sets are A0={0,s,j}, B0={0,s,d-j}, with duplicate entries removed. In particular S must be contained in Amax+Bmax (coverage), and every pair from actual factor supports must sum to S (no cancellation). This is a support-level condition, independent of rational coefficients. For an arbitrary positive product the same reasoning applies whenever the stated constant, leading and shared-s terms are present; weighted costs need not be compared.

**Finite compatibility propagation.** Start with possible sets A=Amax,B=Bmax and mandatory subsets U=A0,V=B0. Reject if a mandatory index is absent. Repeat until no change:
1. Remove a from A if a+v lies outside S for some v in V, and remove b from B if u+b lies outside S for some u in U. Reject if this removes a mandatory index.
2. For every t in S form P_t={(a,b) in A times B:a+b=t}. Reject if any P_t is empty; if P_t is a singleton, mark its two entries mandatory.
Every step is sound by positivity or the necessity of covering t. Finite sets only shrink and mandatory sets only grow, so it terminates. If a stronger exact support test is desired, branch on inclusion/exclusion of undecided indices and repeat; a full assignment is accepted iff the two chosen supports sum exactly to S. Equivalently this is a finite Boolean feasibility problem, not a coefficient-factorization claim. Surviving support assignments are not proved realizable by coefficients. They may be passed to the exact coefficient lattice of §17.13 or the finite factor grid of §16.2.

Replace F(S) in §17.8 by F_new(S), the minimum of
```
max(35,5+3 max(p,q))
```
over candidate complementary j,d-j that survive the support propagation, with p,q=k*(j/g,(d-j)/g), k>=1 and g=gcd(d,j). Discard the globally replaceable or impossible denominator classes from §§17.2–26; one can add their constant-pair exclusions by the finite coefficient screen as well. Empty minimum is infinity. The growth/axis bound is inherited from §17.8; the floor 35 uses §17.24's exclusion or replacement of all fractional splits of normalized cost <=34. A putative beneficial nonreplaceable split must satisfy every retained condition, so F_new is a valid stronger lower bound for that case. The identical recursive induction from §17.8 shows L_new<=G_st<=G<=R_direct, with equality whenever the new lower and direct recurrences match. Do not interpret the floor as a bound on an arbitrary replaceable factorization.

**Infinite exact family invisible to the degree-ratio bound.** Let U_0={0,2}, U_(i+1)={0} union (M_i+U_i), M_i=2 max U_i+1. Every U_i has least positive exponent >=2, omits max U_i-1, and all positive exponents exceed half its degree (for i=0 the single exponent does too). These properties persist because M_i>max U_i, and the top gap is preserved. Hence no complementary degrees occur in U_i and repeated constant deletion gives exact ordinary and stable intercept |U_i|-1=i+1. Write D=max U_i (take i>=1) and set
```
S_i={0,1} union (D+U_i),   degree 2D,   |S_i|=|U_i|+2.
```
The only complementary pair of positive degrees in S_i is (D,D): the complement of 1 is 2D-1, absent since U_i omits D-1, and every other exponent above D has complement strictly below D distinct from 1. An integral monic direct product of degrees D,D is impossible since the two leading terms times opposite constants both contribute one to the same exponent D. A fractional product of degrees D,D is also impossible: s=1, but D+1 is absent, violating mandatory shifted support. Thus the root must delete its constant rather than multiply. After deleting 0 and shifting the minimum 1 to zero, the support is {0} union (D-1+U_i). Its degree is 2D-1; the complement of its least positive index D-1 is D, absent because 1 is absent from U_i. All other positive indices exceed D and their complements lie below D-1. So the second root also must delete its constant, leaving U_i after normalization. This proves
```
G_st(P_(S_i))=G(P_(S_i))=R_direct(S_i)=2+(|U_i|-1)=i+3.
```
For i>=40 the exact family lies beyond the universal 36-term range. Unlike the old 1:(d-1) family, the sole complementary degree ratio is 1:1 and the simple degree-ratio cost bound of §17.8 stays bounded. The new shifted support contradiction is responsible for exactness.

**Exact support controls.** Enumerate all normalized supports of degree 2..14, i.e. 16382 sets. Of 51883 oriented complementary degree pairs, 14727 pass the mandatory shift test, 5502 pass coverage by Amax+Bmax, and 5403 survive mandatory-index propagation. For 12332 sets with an old complementary pair, no fractional-root support candidate remains after propagation. Separately enumerate all pairs of normalized positive supports of degrees 1..7 with the same least positive s and form their Minkowski sum; all 5461 products satisfy the mandatory shifts. These checks characterize the support filters, not rational coefficient realizability. The universal 36-term theorem remains unchanged; the new family provides exact intercepts for unbounded support under a different structural condition.


17.28. Exact constant-token partition screen and the 37-term support theorem (23 December 2026).

**Overlap audit at 98aac6e99b773ecda754310ae2c41db538e2e9fd.** Checked THEORY.md, both topical indexes, canonical §§17.21–27, fixed-defect shells, ternary digit map and weighted normal form. The exact support envelope M, intermediate-support bound and global denominator-one screen are prior inputs. This section strengthens the early-support budget bound by conditioning on the first positive interval and adds an exact constant-token factor/chain partition screen. The new tools close the next symbolic budget, without claiming unrestricted weighted transfer or any numerical target.

**Early support envelope.** Let s be a positive-degree polynomial's least positive exponent when the constant is positive. Define H(b,t) to upper-bound the number of its positive exponents in [s,2s) at budget b and uncollected constant-token count t. Use H(b,0)=2^b as an upper bound for zero-constant subtree support, and for positive t:
```
H(b,t)=max(H(b-1,t),
           H(b-q,t-q) for 1<=q<=min(t,b),
           H(x,u)+H(b-x,v) for 1<=x<b,uv=t,u,v>=1).
```
Omit impossible states (value zero); the product requires both child states nonzero. This is an upper bound, not an exact attainment claim. A constant addition preserves the first positive interval if the child has positive constant; for a zero-constant child use its whole support. At a positive-constant product, every positive exponent below 2s comes from just one positive child exponent, and the child's own first positive s_i>=s means that exponent lies below 2s_i. Thus the early counts add. Scalar factors and allowed shifts obey the same zero-constant and normalization treatment as §17.21. For a positive branch beneath a chain of budget b, enumerate child budgets x+y<=B-b, counts u,v>=1 and outer tokens 1<=k<=b with uv+k>=mass and equality of parity. The upper bounds for H(x,u)+H(y,v), by increasing b, are
```
B,mass     maxima
8,7        5,3,3,2,2,2
10,8       9,9,5,5,3,3,3,2
6,4        3,3,3,2
7,6        3,3,2,2,2
```
For (4,5;79,239) at x<=8 the 3s equation requires nine intermediate indices, yet the first positive interval contains at most five even including s. Outer product is Newton-impossible, the spine cannot pay mass seven plus two nonleading terms, and a zero branch would require chain budget at least seven with two units still needed below it. For (4,5;80,241) at x<=10 the same argument requires ten intermediate positions but at most nine including s. Here the unbranched spine cannot pay ten intermediate indices; a zero branch constant requires at least eight chain units, leaving support at most four below it. Thus both high-mass pairs are excluded at their new budgets.

**Fresh exact budget-35 screen.** The raw loops of §17.19, with exact C up to E(31)=78732, give 12060 oriented rows. Apply the high-band test, denominator orientation and deduplication: 8025. Apply all previous global classes/pairs and low-cost exclusions, now including p=1,q<=15, §17.24's 37 lattice exclusions/replacements and arbitrary-cost (3,5;19,238); the low-budget (2,6;8,331) exclusion holds through x=5. There are 2612 remaining rows. The interval/overlap tests retain 32. Twelve have empty L(R-6ij) and the unique-prefix recurrence of §17.18 ends with the following empty equations:
```
p,q,u,v        n    residual
2,6,5,584      5    324
2,6,5,601      5    216
2,6,7,320      6    618
2,6,7,376      5    888
2,6,7,449      5    570
2,6,8,449      5    798
3,5,14,233     6    246
2,6,2,617      5    624
2,6,2,629      5    1068
3,5,14,145     5    1539
3,5,22,89      6    231
2,7,8,1459     5    3285
```
Four other lattice pairs meet the binomial-gap condition §17.24:
```
p,q;u,v       first state    B-only positive prefix after s   zero index
3,6;25,679    (9,18)        243                              3
2,6;5,424     (3,183)       108,243                          4
2,6;7,260     (3,201)       54,243                           4
2,6;8,145     (3,219)       27,243                           4
```
These 16 rows are thus eliminated or replaceable at arbitrary cost. The remaining 16 are
```
(a,x,y,p,q,u,v)
(19,10,6,4,5,80,241)
(21,8,6,4,5,79,239)
(23,7,5,3,5,26,191)
(23,6,6,3,5,20,223)
(23,6,6,3,5,26,185)
(24,5,6,3,5,23,151)
(25,4,6,2,7,8,1987)
(25,4,6,2,7,8,2017)
(25,4,6,3,5,10,233)
(25,4,6,3,5,11,232)
(25,4,6,3,5,14,187)
(25,4,6,3,5,22,155)
(26,2,7,3,5,1,242)
(26,3,6,3,5,2,241)
(26,3,6,3,5,4,235)
(26,5,4,4,5,76,163)
```
The first two were handled above. The following simpler exclusions use the previous Newton/token principles.
- (3,5;26,185) at x<=6: constant 26/27 and first two coefficients 1/9,2/9, so the exact six-token obstruction of §17.15 applies.
- (3,5;23,151) at x<=5: mass five, numerator >16 forbids outer product; first two nonleading coefficients 1,5/9. Only an outer chain of one with two cost-two children of two tokens each can reach five constant tokens under a branch. Both binomial, distinct exponents s,2s give degree 3s and violate the valuation slope at 5/9. Equal exponents cannot supply the two positions.
- (2,7;8,1987),(2,7;8,2017) at x<=4: mass four, numerator eight forbids outer product, at most three tokens under a branch, and the spine cannot pay even one additional nonleading term.
- (3,5;10,233) at x<=4: mass two, outer product needs constant numerators 2,5 in denominators 3,9, requiring at least five constant tokens in total across children and hence cost five. A spine at cost four has only its two nonleading terms s,2s, but the 3s equation permits only m=4 or5 strictly intermediate ordered pairs. A positive branch beneath a chain has child budgets at most 1+2 or 1+1, support sizes at most 2,4, hence at most four positive early positions including s, fewer than the required four strictly intermediate positions. If its branch constant vanishes, the outer chain needs at least two tokens, leaving support <=4 below it; s,2s, leading and an intermediate exponent exhaust that support before a fourth distinct intermediate position can appear. Impossible.
- (3,5;11,232) at x<=4: mass three, prime numerator precludes outer product; both nonleading coefficients 1,8/9. A branch under outer budget one/two must have two binomial children by the three-token argument. Distinct exponents give branch constant 8/9>11/27, contradiction.
- (3,5;14,187) at x<=4: mass four; outer product numerators 2,7 require child token masses at least two and three, too large. (3,5;22,155) at x<=4: mass four, outer numerator >16. Both spines require additional nonleading terms, and any branch under a chain has at most three tokens.
- (3,5;1,242) at x<=2, (3,5;2,241) and (3,5;4,235) at x<=3: if outer product, denominator exponents 1,2 imply constants with numerator products 1,2,4, respectively, whose sums are bounded above by 4/9,7/9,8/9. The first A coefficient is 1 and impossible as the product's first coefficient is at most that sum. A spine needs the constant plus two nonleading terms (the second fractional). In the budget-three cases a positive branch under a chain has two budget-one binomials; distinct exponents would give the second nonleading coefficient 8/9 or 7/9, impossible at cost one. A zeroed branch needs both mass-two tokens from the chain, leaving insufficient budget.
- (4,5;76,163) at x<=5: ternary mass six, outer numerator exceeds 64 and all spine or chain/branch token counts are <=5.

**Last two rows: exact token partitions.** Both (3,5;20,223) at x<=6 and (3,5;26,191) at x<=7 have A_s=1, A_2s=8/9 or 7/9, respectively. The first states are (9,9) or (9,18), with v+u=243 or v+2u=243. In a positive branch under a chain, the early-envelope table above gives at most three positive exponents in [s,2s), including s; thus the 3s intermediate ordered count m<=2. For 20,223 the possible A_3s are (5-m)/9 for m=0,1,2; for 26,191 the only m allowed are 0,1 giving 1/3,1/9 respectively. All are positive nonleading. The 4s interval equations of §17.13 give A_4s<=2/9 for these allowed m (compute the finite H,K monoid exactly). An unbranched spine cannot supply mass four/six plus three nonleading terms; if it had additional intermediate exponents the budget is only larger. The outer product is Newton-impossible in both. The following enumerates all possible positive branches with those facts.

A(0) has canonical token exponents -1,-1,-3,-3 in the first case, and -1,-1,-2,-2,-3,-3 in the second. All uncollected multisets representing that same constant are obtained by replacing a token 3^-j by three tokens 3^(-j-1) until the desired count is reached; reversing ternary carrying proves completeness. Enumerate the multisets up to mass seven (20/27) or ten (26/27), the maximum permitted by the branch cost and E. For each choose a nonempty outer-token submultiset of size k<=outer budget b, and leave its complement as product-token multiset P. For every child budget split x+y<=B-b, test count u*v=|P| with u<=E(x),v<=E(y). Enumerate nondecreasing lists of u,v nonnegative denominator exponents bounded by the largest index in P and reject unless their pair-sum multiset is P exactly (all tokens <=1 and positive). Also require both factor constants <=1 and their sum>=1, since A_s=1 is their product's first positive coefficient. Use M(x,u) and M(y,v); the total support must have at least five positions (constant, s,2s,3s,leading). There are three distinct total-token multisets for 20/27 and eleven for 26/27; the finite enumeration after these upper-envelope filters has the following possibilities, disregarding orientation except to put a factor of support-size bound two first. The other factor has support-size bound four. If both had bound two their product could not reach five.
```
constant     first binomial constant gamma    other constant eta
20/27        1                              11/27,2/27,19/27,10/27,1/27,2/3,1/3
20/27        same seven values              1
26/27        1                              17/27,8/27,23/27,14/27,20/27,25/27,16/27,22/27,8/9
26/27        1/3                            8/9
26/27        2/3                            4/9
26/27        4/9                            2/3
```
For gamma=1, eta=2/3 in the 20/27 row, the second factor's budget is at most three and its uncollected constant count is two; retain this additional state detail. This is a necessary table generated by finite integer multisets, not an assertion the branches exist.

Write the branch as (X^r+gamma)H with H(0)=eta, support size <=4. Outer chain changes only the constant. If 20/27 and eta=1,gamma<1, then A_s=1 forces r=s and H_s=0. Indeed if r>s, A_s<=gamma<1; if r=s and H_s>0, the coefficient exceeds one. But then A_(2s)<=gamma<8/9, contradiction. For 26/27 with both constants below one, r=s is necessary. Then H_s=(1-eta)/gamma. The pairs (2/3,4/9),(4/9,2/3) require 5/6 or 3/4, not ternary rationals. The pair (1/3,8/9) requires H_s=1/3 and then H_(2s)=(7/9-1/3)/(1/3)=4/3, impossible. Only gamma=1 remains.

For gamma=1, if r>s then H_s=1. If s<r<2s, the product coefficient at s+r is at least H_s=1. But write v+ku=243 with k=1 or2. At every t in (2s,3s) the residual is a multiple of 243, so 243i+u(j-ki) forces j=ki (bounded difference, gcd(u,243)=1). The two ordered earlier cross pairs from s,r force i<9, hence A_(s+r)<1, contradiction. If r=2s then A_(3s)>=H_s=1, impossible. If 2s<r<3s or r>3s, H inherits the three positive terms at s,2s,3s, and thus H_(3s)<1 cannot be its leading coefficient given support size <=4. If r=3s, A_(4s)>=H_s=1 contradicts the evaluated 4s bound. Thus r=s.

Now H_s=1-eta, H_(2s)=A_(2s)-1+eta. None of the listed eta equals 1-A_(2s); if the latter coefficient were negative reject, otherwise both are strictly positive, strictly below one. If H_(3s)>0 it must be the leading coefficient because H has at most four support positions, but H_(3s)<=A_(3s)<1. Thus H_(3s)=0, and eta must equal 1-A_(2s)+A_(3s). For 26/27 the possible values are 5/9,1/3, neither listed. For 20/27 the candidates are 2/3,5/9,4/9, of which only 2/3 is listed. It gives H_s=1/3,H_(2s)=5/9 and H has budget three/count two. A spine for H needs two constant tokens plus two nonleading terms. Its outer product would use budget-one and budget-two factors; to obtain two tokens the latter must be binomial, and opposite constants must have product 2/3, forcing constants 1 and 2/3 (budget-one constant is a power of three). This cannot give the stated nonleading coefficients. A branch under an outer chain can only have two budget-one binomial children; distinct exponents give opposite constants that are powers of three, not 5/9; equal exponents give only one nonleading term. A chain with zero branch constant needs two outer tokens and would leave insufficient budget for branching. Thus this last positive branch fails.

For completeness, a zero branch constant in 26/27 requires at least six outer units, leaving fewer than two to branch, impossible. In 20/27 it requires at least four, leaving at most two below a monomial shift. Such a zero-constant child has at most four support terms. The positive part of A has mandatory s,2s and leading index d_A>2s; if any intermediate exponent in (s,2s) occurred, a positive nonleading 3s term would be a fifth exponent (m<=1 by the size cap, so A_3s>0). Hence m=0, A_3s=5/9, and the four positive positions are exactly s,2s,3s,d_A. A size-four expression at budget two must be a shifted direct product of two binomials (two consecutive additions alone create at most three terms). Its four support positions form a parallelogram, requiring d_A=4s. The slope at 3s for valuation -2 requires d_A>=9s, contradiction. Spines and zero-constant cases are thereby covered as well.

**Conclusion.** All 32 necessary rows at normalized budget35 are excluded or replaceable. The integer table/recurrence checks above and symbolic shape exclusions complete the §17.6 induction:
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=36.
```
Every monic unit-coefficient polynomial with at most **37 terms** has exact ordinary and stable asymptotic intercept, under the sufficiently dilated evaluation conditions of §13. Strict advantage requires R_direct>=37,G_st>=36 and at least 38 terms. No numeric exponent certificate or universal undilated formula is asserted.


17.29. General first-nonmultiple overlap monoid and complete denominator-(2,5),(2,6) rigidity (23 December 2026).

**Overlap audit at e9658e166dbb94c2b59c1b9b929a789665708445.** Checked THEORY.md, both topical indexes, canonical §§17.13,17.16–18,17.24,17.26–28, fixed-defect ranks, canonical digit map and weighted normal-form README. The earlier interval monoid and least-nonmultiple arguments were used for individual numerator pairs (notably 7,239 and 19,238). The new general overlap monoid makes that second test reusable for arbitrary denominators and closes two entire opposing-denominator classes. No assertion of completeness for higher classes and no new universal term threshold without a fresh full budget screen.

**General nonmultiple exclusion.** Under the usual notation R=PQ/3, suppose L(R)={(i,j)} and L(R-3ij)={(I,J)}, first state positive. Put Z=iJ+jI, and
```
K={ij} union {i*d+j*c>0 : (c,d) in L(R-3mij), m>=0}.
```
Let t be a first positive support exponent that is not a multiple of s. The proof of §17.18 forces state (i,j) at t and a state (a,b) in L(R-6ij) at s+t. At 2s+t the four forced ordered pairs involving s,t+s and 2s,t contribute cross sum C=i*b+j*a+Z. If t>2s, there is no other positive pair: two earlier lattice indices cannot sum to this nonmultiple, two nonmultiples are too large, and a nonmultiple at least t leaves a lattice index <=2s, necessarily s or 2s. If s<t<2s, any extra pair has an index strictly in (s,2s) and the other in (s,3s), excluding the already counted endpoint pairs. A diagonal contributes ij; a distinct unordered pair contributes i*d+j*c for the other nonzero state (c,d). Every state in (2s,3s) belongs to one of the displayed L(R-3mij) (or zero), by the §17.13 interval argument. Thus in either case the excess over C belongs to the nonnegative monoid generated by K (zero is included). The full coefficient sum is positive since C>0. If for every (a,b) in L(R-6ij) and every reachable k>=0 with C+k<=R/3 the state equation
```
L(R-3*(C+k))
```
is empty, no nonmultiple t exists, so use the exact lattice recurrence of §17.18. This criterion overcounts possible extra pair patterns but only weakens a necessary exclusion. In particular it applies even if L(R-6ij) is nonempty. The diagonal increment ij must be included; deleting it would be unjustified in general.

**Two complete denominator classes.** Enumerate p=2, 1<=u<=8, q as below, 1<=v<Q, both units, with u/9+v/Q>=1. Retain only rows satisfying the first two coefficient equations. For each apply the §17.13 interval monoid and §17.16 early-overlap test, then the generalized nonmultiple criterion just proved, and finally the lattice recurrence. All retained first and second states are unique for these q. The exact results are:
```
q    first-two rows   interval excluded   early overlap excluded   lattice failures   binomial gaps   unresolved
5          56              42                   5                         9                  0              0
6         177             139                  14                        18                  6              0
7         519             409                  32                        73                  0              5
8        1552            1292                  87                       158                  6              9
9        4664            3814                 284                       536                  0             30
```
The six binomial gaps at q=6 are all of the exact §17.24 type (first A_s=1, B-only prefix, then zero state, and empty L(R-6ij)):
```
u,v       first state   B-only values after s   first zero index
1,656     (3,219)      216,243                  4
2,595     (3,201)      189,243                  4
4,485     (3,183)      135,243                  4
5,424     (3,183)      108,243                  4
7,260     (3,201)      54,243                   4
8,145     (3,219)      27,243                   4
```
(The six gaps at q=8 have the same binomial property, with first A state 3 and zero index five; they too are replaceable.) Consequently the whole denominator-(2,5) and -(2,6) classes are impossible or replaceable at arbitrary normalized cost, regardless of degrees. This strengthens all previous pairwise low-budget exclusions for these classes.

The two q=6 survivors of the old nonmultiple test illustrate the strengthening. For (u,v)=(5,644), C=792>R/3=729, so every nonmultiple is impossible already by positivity. For (8,331), C=667 leaves 62; every nonzero increment in K exceeds 62, and L(186) is empty. Their lattice prefixes fail at n=6 and n=4 respectively. The same reasoning handles many higher q pairs but the unresolved rows in the last three lines are not asserted impossible.

**Reproduction pseudocode.**
```
for q in 5..9:
 P=9; Q=3^q; R=P*Q/3
 for u in 1..8, v in 1..Q-1, both units:
   if u*Q+v*P < P*Q: continue
   L(z) = bounded integer row v*a+u*b=z,
          0<=a<=P/3,0<=b<=Q/3
   F=L(R); retain only if some positive (i,j) has L(R-3ij) nonempty
   require unique F, G=L(R-3ij) for these tests
   apply §17.13 interval and §17.16 early overlap
   H=L(R-6ij); K as above
   possible=false
   for (a,b) in H:
      C=i*b+j*a+i*J+j*I
      if C<=R/3:
         compute additive monoid K truncated at R/3-C (Boolean DP)
         if any reachable k has L(R-3*(C+k)) nonempty: possible=true
   if possible: retain as unresolved
   else iterate exact lattice prefix (allow zero only when cross=0)
        until empty equation or first branching prefix
        classify the listed gap prefixes by §17.24
```
The reproduced lattice failure indices for q=5 are four (one row), five (eight); q=6 are four (one), five (twelve), six (five). For q=7..9 the table records only necessary survivors. The entire computation uses exact bounded integer arithmetic on normalized coefficient states. It does not enumerate actual polynomial support exponent sizes, and the two full-class conclusions follow from the symbolic necessity and gap certificates. The 37-term universal asymptotic result remains unchanged until a new complete budget screen is closed.


17.30. Universal uniqueness of coefficient states and deterministic sparse fractional factorization (23 December 2026).

**Overlap audit at 27ef7498bff68d57a3d21f403ee47ca20d11356e.** Checked THEORY.md, both topical indexes, this proof §§16.1–3,17.1,17.10,17.13,17.18,17.27 and 17.29, fixed-defect ranks, W's weighted support and exact phase-state interfaces, and canonical structural-divisibility/reconstruction map. The earlier lattice screens explicitly tested singleton rows and skipped potentially multiple states. §16.2 enumerated candidate monic divisors or coefficient grids. The following proves that every viable ordinary fractional split already has unique states, and gives an exact sparse reconstruction algorithm per constant pair, rather than another necessary interval approximation. This is a strict synthesis of the existing positivity, Newton-line and congruence arguments.

**Universal coefficient-row uniqueness.** At a fractional split of §17.1 let P=3^p,Q=3^q,R=PQ/3, constants u/P,v/Q with 0<u<P,0<v<Q units. Necessarily u/P+v/Q>=1. For positive exponent t, scaled coefficients a_t,b_t lie in 0<=a_t<=P/3 and 0<=b_t<=Q/3. The first positive exponent has coefficient one, so there is a solution of v a+u b=R. As gcd(u,v) divides the power of three R but both integers are coprime to three, this implies gcd(u,v)=1. Moreover u>P/3 or v>Q/3: if both reverse inequalities held then u/P+v/Q<=2/3. Any two integer solutions of v a+u b=z differ by (u l,-v l) for some integer l. Since at least one of u,v strictly exceeds the respective allowed interval length, no nonzero l can keep both solutions in the rectangle. Hence
```
|L(z)|<=1 for every integer z.
```
This holds for every admissible p,q and numerator pair, not only the finite classes previously checked. In particular no valid first or second state can ever be ambiguous. The optional zero state in the lattice-prefix recurrence remains when a product coefficient is allowed to be absent; that ambiguity is instead resolved by a *prescribed* target support. This does not assert a unique factorization across different constant or denominator pairs.

**Deterministic reconstruction for fixed constants.** Let S contain zero and be the supplied nonconstant unit polynomial support, d=max S. Fix p,q,u,v as above, and require degrees d_A=p*d/(p+q),d_B=q*d/(p+q) to be positive integers by the Newton-line criterion. The target product has constant uv/(PQ), and coefficient one at every positive t in S, zero elsewhere. Because both factor constants are positive, their supports are subsets of S. Then the candidate pair of factors is unique if it exists, and can be found or rejected without enumerating coefficient grids or possible exponents outside S.

Process the positive support indices in increasing order. Maintain a sparse table of previously accumulated cross contributions n_t (including factor 3). At index t compute
```
z=R-n_t.
(a_t,b_t)=the unique solution of v a+u b=z
          in [0,P/3] x [0,Q/3].
```
A missing solution, negative residual, nonzero coefficient beyond a factor degree, or failure of its monic leading coefficient rejects the pair. Assign the new state. For each earlier positive index w add 3(a_t b_w+a_w b_t) to the pending entry at t+w, and add 3 a_t b_t at 2t. Ignore zero contributions; reject a positive contribution outside S or an accumulated value exceeding R. The constant and full set of nonconstant equations then hold exactly if the pass succeeds. Proof by induction: at each t all pairs of positive indices summing to t have smaller indices and hence have already contributed; the remaining linear equation is necessary and unique. Conversely the complete pass includes every ordered pair, satisfies all coefficients in S and no outside coefficient, and checks degrees and monicity. Returned factors are rational polynomials with precisely the specified constants. The budget or normalized leading scale of each factor is still a separate question, not determined by this local factorization algorithm.

Compute each lattice state by extended Euclid rather than looping over its rectangle: with gcd(u,v)=1 find a0 modulo u satisfying v a0=z mod u (a0=0 if u=1), set b0=(z-v a0)/u and intersect the bounds on l in (a,b)=(a0+u l,b0-v l). Degree or monicity constraints can be intersected as well. The interval contains at most one integer by the uniqueness theorem. Thus for m=|S| the reconstruction uses O(m^2) dictionary/state operations, integer arithmetic on coefficients of bit length O(p+q+log m), and exponent operations on the input exponent bit lengths. It has no dependence on the polynomial's degree as a numerical array dimension. The §17.27 support propagation may first reject some pairs cheaply; after reconstruction it is no longer necessary to overcount cross states. At a fixed normalized budget B, §17.5 bounds p,q and the positive numerator list is finite, so one can apply this exact per-pair test before invoking the existing weighted scale DP for the factor costs. This strengthens the lower recurrence by eliminating all unrealizable pairs, not merely those failing the first four coefficients. It does not make the complete intrinsic cost problem polynomial time in B.

**Conditional general positive-grid transfer.** For a supplied product of two positive-constant polynomial factors with prescribed nonnegative coefficient grids, clearing denominators yields a linear coefficient row v a+u b=z. If the primitive step (u/g,-v/g), g=gcd(u,v), exceeds the width of either admitted coefficient interval, every state is unique. Positivity implies both supports lie in the prescribed product support. The identical sparse convolution then decides the exact factorization in these grids, even for a non-unit product (use its actual target coefficient at each t). This is a general arithmetic-tree product-interface theorem if its grids and constants are independently justified. Intrinsic weighted formula costs do not follow from it; the universal uniqueness in the ordinary case uses the special ternary Newton grid and the unit first coefficient.

**Matched exact replay.** For denominator pairs and degree ratios (p,q,h)=(1,1,1),(1,1,2),(1,1,3),(1,2,1),(1,2,2),(1,3,1),(2,2,1),(2,3,1),(3,3,1), degrees p h and q h, enumerate unit numerators satisfying u/P+v/Q>=1 and gcd(u,v)=1. Independently enumerate every pair of monic factor coefficient grids with those degrees; multiply exactly and collect all unit nonconstant products. Compare with the deterministic coefficient algorithm for every possible support of the prescribed total degree, including rejected cases. Across 192 constant pairs, 1,176,394 brute products and 4724 candidate target supports, there were 36 valid products and no disagreement or repeated valid factorization for the same constants and support. This is finite matched verification, not a degree bound on the proof. The exact universal 37-term result and arbitrary-cost denominator class results are unchanged; the new theorem simplifies their state checks and provides a direct method for arbitrary supplied supports.


17.31. Exact joint total/constant-token support state and stronger factor-cost screen (23 December 2026).

**Overlap audit at 651726b3b5dcc8e94d270d57d475da4431d77771.** Checked THEORY.md, both indexes, ordinary §§16.1–2,17.21–22,17.28,17.30, fixed-defect ranks, sparse-digit chambers, ranked-residue windows and weighted joint support/constant-digit price theorem. The existing support envelope retains only the constant-token count; the finite coefficient grid retains a total-token cap. The following is a strict joint-state refinement, exact for freely chosen exponents, and supplies a necessary test for reconstructed rational factors that separate univariate bounds miss. No prescribed-polynomial exactness is claimed from the envelope alone.

**Exact joint support envelope.** In the ordinary normalized positive-degree grammar, after expanding constant addends into ternary tokens and distributing products, let D be the total uncollected token count and t the constant-token count. Let J_b(D,t) be the largest distinct support cardinality possible with at most b normalized addend units, zero for unattainable states. As before all supplied coefficients are <=1, and the exponent positions are free. The following finite transitions give exactly J_b:
```
initial state b=0: (D,t,M)=(1,0,1)
unused budget: retain earlier states
addition of q tokens at charge q>=1:
   (D,t,M) -> (D+q,t+q,M+[t=0])
product of states at positive budgets b1,b2:
   (D1,t1,M1),(D2,t2,M2) -> (D1*D2,t1*t2,M1*M2)
positive monomial shift:
   (D,t,M) -> (D,0,M)
```
For each budget and coordinate pair D,t keep only the largest M; all D<=2^b, 0<=t<=D. The shift may be applied once after the addition/product and unused-budget updates at that budget, since it is idempotent on the stored coordinates and changes neither cost nor support size. Multiplication by a cost-zero positive-degree monomial is just a shift plus radix rescaling and need not be repeated in the product loop. These operations have monotone support bounds and exact token transformations; induction proves they upper-bound every normalized expression. For attainability of each maximizing transition, start with a primitive monomial. Implement q tokens by q successive unit additions at a sufficiently high leading ternary scale, so a nonleading constant remains strictly below one. At a product dilate the second factor's exponents beyond the first degree to make every pair sum distinct, preserving both token counts and cost. Products of normalized monic factors then keep all nonleading coefficients strictly below one. Positive monomial shifts preserve total tokens. Thus each maximizing state has a genuine witness with exactly the stored D and t and exactly the displayed support size. As in §17.22, free exponent positions are crucial; this is not exact attainability for a specified support or coefficient vector.

**Independent carries in the constant and positive slices.** Let P be any supplied nonnegative monic ternary-rational polynomial with positive degree and normalized coefficients <=1, m=|supp P|. Write w0 for the canonical ternary digit mass of its constant (zero if absent) and w+ for the sum of canonical digit masses of its positive-degree coefficients. A necessary condition for normalized budget <=b is that there exists a joint state J_b(D,t)>=m satisfying
```
t>=w0,            t=w0 mod 2,
D-t>=w+,          D-t=w+ mod 2.
```
If the constant is zero require t=0 exactly by positivity. Carrying within a coefficient reduces its token count by two and never moves tokens between distinct formal polynomial exponents. Therefore the constant mass and nonconstant mass must meet the two parity/size requirements simultaneously. They are stronger than separately optimizing total capacity and constant capacity, or even requiring total-token parity and the earlier M(b,t) support envelope. This is a useful exact finite rejection step for the rational factors returned by §17.30's deterministic reconstruction. Passing the step does not certify the factor cost, since it allows arbitrary support positions and coefficient values.

For a concrete strict example at b=3 take P=X^2+(25/27)X+2/3. Here m=3,w0=2,w+=6 (middle coefficient digit mass five and leading mass one). Total mass eight meets the growth cap 2^3. The previous exact constant-token envelope M(3,2)=4 meets the support requirement, and the total mass eight is attainable at that budget with at least three support positions. But these achievements belong to different states. In the joint table no (D,t) with t>=2 even has both D-t>=6 even and J_3(D,t)>=3. Thus budget three is ruled out without factoring or considering any large evaluation argument.

**Exact state and match counts.** The DP for b=0,...,6 has respectively 1,3,8,18,39,83,170 nonempty (D,t) states. For b=1,...,6 enumerate abstract canonical signatures (m,w0,w0+w+) with 2<=m<=2^b, w0>=1, w0+w+<=2^b and w+>=m-1; if m=2 require w+=1 (only the monic leading term). Compare the old independent tests (a state with sufficient support and total-token parity/mass, possibly different from the state satisfying the constant-token parity/mass and support) to the new joint test. Counts passing old versus new are
```
b   old   joint
1     1      1
2     5      5
3    26     24
4   153    120
5   815    587
6  4129   2735
```
Every abstract signature admitted for m>=3 can be realized as the canonical masses of some positive ternary-rational coefficient vector below one except its leading term (assign the extra mass to a nonleading coefficient with sufficiently deep distinct ternary places); this is not an assertion of its small-budget realizability. In addition, reconstruct a maximizing normalized polynomial for every stored state at b=0,...,6 using the witness transitions in the proof. All 322 state/budget witnesses and 3678 exact rational coefficient/scale-integrality checks matched. This independently verifies the attained envelope, rather than just its rejection direction. The new sieve is an exact finite state computation over general normalized formula structures, not a fixed-target solver. The universal 37-term intercept theorem is unchanged until the next complete budget screen.


17.32. Sharp joint token price and exact total-token stabilization at fixed constant count (23 December 2026).

**Overlap audit at b14d5a34e4eb00abf9ae6f287e030410c996cd97.** Checked THEORY.md, both indexes, canonical §§16.1,17.21–23,17.31, fixed-defect ranks, ordinary ternary-digit-defect proof and weighted joint support/constant-digit price section. The previous exact joint state retains total and constant tokens with support cardinality; the support projection has sharp successor-grade loss. The new theorem solves the *total-token* projection at fixed constant count and its eventual dyadic stabilization, and provides a different sharp joint inequality. It concerns supplied normalized expressions, not the asymptotic intercept of all fixed polynomials.

**Sharp token price.** Let D be total uncollected tokens and t constant tokens in a normalized ordinary expression at addend budget b. Put gamma=log_2(4/3). Then
```
D * max(1,t)^gamma <= 2^b.
```
For t>=1 and equality, necessarily t is a power of two. The bound is attained at every t=2^r and b>=2r with b>=1 if r=0; the witnesses below also prove optimality of gamma.

Proof. The base monomial has D=1,t=0. A radix-power rescaling preserves both counts; a positive monomial shift sets t to zero and cannot increase the potential. At a product both D and t multiply, so the potential is submultiplicative (including a zero-constant factor). An addend of q tokens at charge at least q can be treated as q single-token count increments. If t=0 then (D,0)->(D+1,1) increases potential by at most two, equality only when D=1. If t>=1, positivity of the degree gives D>=t+1; one increment increases potential by at most
```
(1+1/D) (1+1/t)^gamma <= (3/2)*2^gamma=2.
```
Equality here requires D=2,t=1. Thus the only equality-producing positive-token increment creates t=1 from a monomial, or t=2 from D=2,t=1. Equality everywhere under multiplication and additions forces positive t to be a power of two; a shift cannot introduce any different positive count. For t=2^r, take a direct product of r binomials each with two constant tokens (one positive-degree monomial, two unit constant insertions), then b-2r one-token binomials. This has D=3^r*2^(b-2r), t=2^r and exact budget b, yielding equality. For t=1 use b one-token binomials. A two-token binomial at b=2 shows a larger gamma cannot hold. The leading-scale/dilation construction is the same as §17.22. This is different from the prior M*t<=2^b bound (M is support cardinality, which can be much smaller than D). For a fixed polynomial the canonical digit mass w and constant digit mass w0 cannot exceed D,t respectively, giving the cheap necessary condition w*max(1,w0)^gamma<=2^b, independent of support arrangement.

**Exact total-token projection and computable sharp onset.** For t>=0 define D_b(t)=max total tokens attainable with constant count t and addend budget at most b, zero when infeasible. Dropping support cardinality from the exact state of §17.31 gives D_b(0)=2^b and D_0(t)=0 for t>0. For t=1, D_b(1)=2^b for b>=1, attained by one-token binomials. For t>=2 use the exact recurrence
```
D_b(t)=max( 2 D_(b-1)(t) if feasible,
            D_(b-q)(t-q)+q for 1<=q<=min(b,t) if feasible,
            D_x(u)*D_(b-x)(v) over uv=t,u,v>=2,1<=x<b ).
```
The doubling term incorporates multiplying by an optimal t=1 factor and all unused-budget possibilities. A product with one such child cannot improve upon spending its budget on one-token binomial doubling; the other product cases are proper divisors. Unit additions and collision-free products attain the listed token counts with normalized coefficients <=1, using §17.31's construction. Consequently the recurrence is exact and independent of actual polynomial exponents.

Write A(t)=sup_b D_b(t)/2^b, and K(t) the least budget attaining it. Then A(t) is attained and dyadic rational, K(t)<=t, and
```
D_b(t)=A(t)*2^b for every b>=K(t),
D_b(t)<A(t)*2^b for b<K(t).
```
For t=0 take K=0,A=1; for t=1 take K=1,A=1. For t>=2 compute the finite recurrence only up to budget t and take the maximum normalized ratio, earliest maximizing index. This is already the global maximum. Proof by induction on t: by the preceding smaller-t plateaus, the addition candidate with q tokens has normalized value
```
2^(-q) [D_(b-q)(t-q)/2^(b-q) + q/2^(b-q)].
```
Once b-q>=K(t-q), it decreases with b; all earlier budgets are <=q+K(t-q)<=t. Every proper product's normalized ratio is at most A(u)A(v), which is attained at budget K(u)+K(v)<=u+v<=uv=t. Thus for b>t no new maximum can arise from addition or proper product, and the doubling step preserves but cannot raise the previous maximum. Induction on b proves the bound, and repeated doubling after the earliest maximum attains it forever. This gives an exact finite constant-token optimal-efficiency calculation, not a convergence claim inferred from experiments. It complements the separate successor-grade support stabilization of §17.22: maximizing total tokens and distinct support need not be the same joint state. To use both together, retain J_b(D,t) from §17.31.

**Example and matched controls.** Write a plateau as (numerator D_(K(t))(t),K(t)) so A(t) is its numerator divided by 2^K(t). The first 16 pairs, t=1,...,16, are
```
(2,1),(3,2),(4,3),(9,4),(10,5),(12,5),(13,6),(27,6),
(16,6),(30,7),(31,8),(36,7),(37,8),(39,8),(40,8),(81,8).
```
In particular t=4 is more efficient than t=3 in total-token ratio, so one must not assume monotonicity in t when replacing a parity-constrained constant count by its canonical lower bound. Independently enumerate all attainable pairs (D,t) without support maxima for b<=8 using the joint token-state transitions, and compute the sharp plateau recurrence for t<=80. All 296 comparisons for t<=min(80,2^b) match exactly. The proof itself establishes the cutoff for every t. For weighted restricted monomial/correction grammars different token charges can change the exponent and stabilization argument; no such transfer is claimed without deriving the corresponding transitions. The universal 37-term polynomial theorem remains unchanged.


17.33. Exact budget-36 screen and six remaining symbolic obligations (23 December 2026).

**Overlap audit at 923e008b6ab0d5984f82a96b3952bb5cac170911.** Checked THEORY.md, both indexes, canonical §§17.21–32, fixed-defect ranks, canonical digit map and weighted normal-form README. This is a partial refinement, not an advance of the proven 37-term range. The earlier denominator class exclusions, universal singleton-state proof and early support/token tests simplify the next screen; the new small-budget exclusions below are strict extensions of previously budget-limited pairs.

**Faster exact constant-cost replay.** Compute C(n) up to E(32)=118098 by the usual exact sum/product recurrence. If the current upper bound is b, any strictly improving sum with smaller numerical summand k<=n/2 must have C(k)<=b-1-lb(ceil(n/2)), where lb(z)=min{a:E(a)>=z}. Thus only k<=min(floor(n/2), E(b-1-lb(ceil(n/2)))) need be checked, interpreting negative budgets as no candidates. Reaching lb(n) permits early termination. This is justified by the growth bound, not empirical runtime pruning. It reproduces the same recurrence and only computes the finite constant numerators used in the symbolic screen.

**Residual enumeration with completed denominator classes omitted.** At total budget36 orient p<=q before enumeration (for p=q require x<=y), omit p=1 and p=2,q<=6 by §§17.26,29. The bound 3max(p,q)<a ensures the omitted p=1 range is within the proved q<=15 range. Iterate remaining bounded numerators and previous cost/coefficient tests exactly; 5413 rows meet the raw screen, and 3521 remain after the high-addend test. These counts intentionally exclude the prior completed classes and are not directly the same raw count convention as §17.28. Remove known low-cost and arbitrary-pair exclusions, including all (3,4) symmetric pairs and the low-cost rows closed in §17.28; 2474 rows remain. The interval monoid eliminates 2200, early-overlap eliminates 101, and the generalized nonmultiple criterion of §17.29 admits lattice support for the remaining candidates except 17. For the lattice candidates the forced exact prefix excludes 141 and gives 15 binomial-gap replacements (several are repeated constant pairs at distinct budgets). Those gap rows have A_s=1, only B states above s until a forced zero state and no L(R-6ij), so §17.24 applies. This leaves the following 17 necessary rows (not realizable witnesses):
```
(a,x,y,p,q,u,v)
(19,11,6,4,5,80,241)
(22,7,7,5,6,242,727)
(23,7,6,3,5,20,223)
(23,8,5,3,5,26,191)
(24,6,6,3,5,23,151)
(25,5,6,3,5,10,233)
(25,5,6,3,5,11,232)
(25,5,6,3,5,14,187)
(25,5,6,3,5,17,209)
(25,5,6,3,5,22,155)
(25,5,6,3,7,26,2107)
(26,3,7,3,5,1,242)
(26,4,6,3,5,2,241)
(26,4,6,3,5,4,235)
(26,4,6,3,5,5,223)
(26,4,6,3,5,8,227)
(26,6,4,4,5,80,163)
```

**Eleven further shape exclusions.** Use the token envelope M, early interval envelope H and Newton-line test of §§17.21,17.24,17.28. An outer product's denominator exponents must be positive and sum to p, so its reduced numerator is a product of numerators below the corresponding powers of three. A positive branch under a constant chain preserves its positive support, and a zeroed branch spends at least the canonical mass on the outer chain.

- (5,6;242,727), x=7: constant 242/243 has mass ten; outer numerator 242 exceeds the maximum 8*26=208 (other split 2*80=160). Spine impossible. Only outer budget one with two cost-three children, each having three tokens, can reach ten. Both are binomial. The two nonleading coefficients 1/81,4/81 at s,2s force distinct exponents with degree 3s, contradicting the p=5 Newton slope at the fractional coefficient 4/81.
- (3,5;14,187), x=5: mass four, outer numerator pair only 2,7, whose digit masses 2,3 require full budget five and force two binomial children. The first three A-coefficients at s,2s,3s are 1,5/9,1/3 (3s state unique by the interval equation), all nonleading, so support must be at least five. The branch-support envelope for mass four at budget five is at most four terms (outer b=1,2,3 all give <=4); a spine or zeroed branch is also impossible. Thus no product shape of sufficient size exists.
- (3,5;17,209), x=5: mass five and numerator >16 preclude outer product. Branch envelope gives at most two first-interval positive exponents including s and at most four total support positions, with only outer budget one feasible. At 3s the possible A coefficients for m=0,1 are 4/9,2/9 (the m=2 state would be zero, but two distinct intermediate positions are unavailable). Hence three nonleading terms and a constant/leading require five support positions, contradiction. Spine and zeroed branch fail mass.
- (3,5;22,155), x=5: mass four, numerator >16 precludes outer product. First coefficients 1,5/9,7/9 at s,2s,3s (the third state unique) demand at least five support positions, while every positive branch under the chain has at most four (same envelope as 14/27); spine and zeroed branch cannot provide them.
- (3,7;26,2107), x=5: mass six, outer numerator >16, no positive branch or spine can supply the constant mass.
- (4,5;80,163), x=6: mass eight, outer numerator >64, no positive branch or spine can supply the constant.
- (3,5;5,223), x=4: mass three, possible numerator split 1,5 gives constants 1/3,5/9, sum <1 and hence cannot give first positive coefficient one. Positive branch envelope <=4 support and <=2 positive indices in [s,2s). If the intermediate pair count m=0 the 3s state gives A_3s=4/9 (nonleading), requiring five support positions. If m=1 there is an additional strictly intermediate exponent, again requiring five positions including s,2s and leading; m>=2 unavailable. Spine needs additional terms beyond its three constant tokens. Zeroed branch leaves at most one unit.
- (3,5;8,227), x=4: mass four, outer numerator split 1,8 costs at least 1+4 tokens, exceeding budget; split 2,4 needs two tokens each, forcing binomial children. The two distinct nonleading coefficients 1,7/9 would require constants 1,7/9, but both child constants in such an outer split are fractional. Equal exponents cannot give the two positions. All positive branch masses under a chain fall short of four; spine impossible.

**Three small symmetric-state cases.** For (3,5;1,242), x=3; (3,5;2,241), x=4; and (3,5;4,235), x=4, the first A coefficient is one and the second is respectively 8/9,8/9,7/9. Outer numerator splits for 1,2,4 give sums of child constants at most 4/9,7/9,8/9 respectively (denominator exponents 1,2); no outer product can have first coefficient one. The possible third A coefficients, by intermediate ordered count m, are respectively (7-m)/9, (7-m)/9, (5-2m)/9. The spines have at most two nonleading positions after paying constant mass, thus no intermediate positions, m=0, and the positive third fractional coefficient is a contradiction.

If a branch constant vanishes, the outer chain needs at least the canonical constant mass (one,two,two respectively), leaving at most two units below. Its positive support has at most four positions. It already has s,2s and leading degree d_A>2s. More than one intermediate exponent is impossible by cardinality, and exactly one yields m<=1 and a further positive fractional 3s term, exceeding four. Thus m=0, and the four positions are exactly s,2s,3s,d_A. A zeroed size-four expression at budget two is a shifted direct product of two binomials, hence a parallelogram with d_A=4s. But A_3s has valuation -2, giving d_A>=9s by the Newton slope. Contradiction.

In the positive-branch case for constant 1/27, budget three leaves only outer budget one and two cost-one children. Their product has one uncollected constant token, chain contributes one, total two has the wrong parity for canonical mass one. For constants 2/27 and 4/27 at budget four, outer budget two leaves two binomials; support <=4 whereas with at most two early indices m<=1 gives a positive fractional third coefficient and requires five positions. Outer budget one leaves 1+2 children, and canonical mass two forces product constant token count one (total two rather than odd three), so both constants are powers of three. Their sum must be >=1, requiring one constant 1, the other eta. Token partition without carrying forces eta<=1/9 (for 2/27, eta=1/27; for 4/27, eta is 1/9 or 1/27). One factor is binomial of budget one, the other support <=4. If the binomial constant gamma=eta<1 and other constant=1, A_s=1 requires its exponent r=s and the other s-coefficient zero; then A_2s<=gamma, impossible. Otherwise gamma=1 and H constant eta. Write branch (X^r+1)H. If r=s, H_s=1-eta>=8/9; for constant 4/27 this already exceeds 7/9, and for 2/27 it is 26/27>8/9. If r>s then H_s=1. An exponent r strictly between s and 2s would force A_(s+r)>=1, contradicting the symmetric state equation there: with v+k u=243, k=1 or2, residual 2187-243k m forces b=k a, a=9-km<9 for the two ordered contributions. r=2s similarly forces A_3s>=1. If r=3s, A_4s>=1 contradicts the earlier exact 4s interval equations (for 2,241 with m<=2 the A state at 4s is <=4/9, and for 4,235 it is at most 1/9). All other r>s force H to contain s,2s,3s, the latter fractional and nonleading, impossible with support <=4 including the constant. Thus these three rows are excluded.

**Outstanding obligations only.** After the eleven exclusions, the six necessary rows left at budget 36 are
```
(19,11,6,4,5,80,241)
(23,7,6,3,5,20,223)
(23,8,5,3,5,26,191)
(24,6,6,3,5,23,151)
(25,5,6,3,5,10,233)
(25,5,6,3,5,11,232)
```
These are not known factorizations. The universal 37-term theorem remains the proven endpoint; no 38-term claim. The next obligation is to extend the joint token-partition screen of §17.28 or derive a stronger coefficient obstruction for these six. All computations above were exact structural budget and coefficient tests, not fixed numerical exponent solving.


17.34. Finite bicriterion token/support frontier and its exact stabilization (23 December 2026).

**Overlap audit at 563ff584128e8cb3e8998b12cc9037a701884c03.** Checked THEORY.md, both topical indexes, this file §§16.1,17.21–23,17.28,17.31–33, fixed-defect-rank-shells.md, sparse-digit-chambers-and-cube-rigidity.md, ranked-residue-window-counting.md, the canonical ternary digit/shell map and weighted normal-form README's joint price theorem. §§17.22 and 17.32 solve the two separate projections, while §17.31 keeps all exact token states (including parity). The following strict synthesis compresses simultaneous monotone thresholds and proves a uniform finite stabilization for the complete bicriterion Pareto frontier. It does not replace the parity-sensitive exact state. The underlying low-defect grammar is related to Altman's finite covers (https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna's stability theory (https://arxiv.org/abs/2111.00671); the finite frontier below is derived directly from the repository's normalized count grammar, not a claimed consequence or priority result of those papers.

**Theorem.** Use the free-exponent normalized grammar and exact count transitions of §17.31. For fixed constant-token count t and at-most addend budget b let F_b(t) be the coordinatewise nondominated pairs (D,M), with D total uncollected tokens and M distinct support cardinality. Infeasible states have empty frontier. For each t>=0 and b>=t,
```
F_b(t)= 2^(b-t) F_t(t).
```
In particular the entire normalized Pareto frontier is finite and stationary beyond budget t, not just the two scalar maxima. For any independent nondecreasing objective of the two normalized coordinates, an optimum at all b>=t occurs at a common finite list of cores of budget at most t. This does not say that the maximal D and maximal M necessarily occur at the same pair.

**Proof and effective core construction.** Monomial shift supplies t=0 with (D,M)=(2^b,2^b), dominating all others; t=1 has the same pair for b>=1, via collision-free products of one-token binomials. Thus the normalized maximal pair in these cases has core budget 0 or 1. Padding any positive-constant expression at budget c by b-c independent one-token binomial factors preserves t and multiplies both D and M by 2^(b-c). Zero-constant expressions can be padded identically, or use the shifted product witness directly. We show every attainable pair at b is dominated after normalization by some attainable pair at c<=min(b,t). Proceed by induction on t, then on b for fixed t; the cases 0 and 1 were proved.

An unused-budget step only decreases normalized values, so recurse to its prior budget. A positive shift cannot yield t>0. For addition of q>=1 (charge q in the count grammar), the child has t'=t-q and budget b'=b-q. By induction there is a core with c'<=min(b',t') whose count pair (D',M') dominates the child's normalized pair. Adding q tokens to this core yields budget c=c'+q<=min(b,t), and produces normalized pair
```
2^(-q) (D'/2^c' + q/2^c', M'/2^c' + [t'=0]/2^c').
```
Since c'<=b', both extra nonnegative terms are at least the corresponding terms for the original child. The new normalized pair dominates the old one. As in §17.31 the exact support addition bound is attained with free exponents. For a product with t=uv and u,v>=2, replace each child by its inductively obtained core. Coordinatewise normalization multiplies; the combined core budget is at most min(b,u+v)<=min(b,uv), and independent exponent dilation makes its support product exact. If u=1, its normalized pair is dominated by (1,1), and apply the fixed-t induction on the smaller budget of the other child; use that child's core directly. This proves the domination claim. Padding a dominating core to t and then to b proves one inclusion of coordinatewise downsets; padding every frontier pair at t proves the reverse. Taking maximal pairs gives the stated equality. All comparisons use at-most budgets, so unused capacity and normalizing radix scales are already permitted.

**Finite implementation.** For t bounded by T, store only nondominated pairs per (b,t) while evaluating the exact transitions of §17.31, using b<=T to compute the limiting frontiers. The recurrence is safe because addition and multiplication are monotone in (D,M) at fixed constant token count; b=0 and t=0 use the stated bases. A pair only needs integer comparisons at a given budget (no floating point). A query with b>=t scales F_t(t) by 2^(b-t), so no new high-budget table is needed for the joint monotone thresholds. For a prescribed polynomial with canonical masses w0,w+, each possible uncollected t>=w0 of the right parity can be screened by asking whether some frontier pair has D>=t+w+ and M>=|supp P|. This is a necessary screen only: it relaxes D-t congruent to w+ modulo two. For full parity constraints, retain the exact table §17.31 or at least two separate dominance classes by D mod 2 (addition changes parity by q, multiplication multiplies parity). Unrestricted dominance cannot preserve exact parity. Example at b=3,t=2: (6,4) dominates the attainable (5,4), but the latter is odd and the former even. Keeping separate parity classes gives a correct finite recurrence; no common stationary scaling for the odd class is asserted.

**Exact finite controls.** Independent complete (D,t)->max M table through b=10 has state counts 1,3,8,18,39,83,170,350,712,1471,3011. Across all 117 feasible (b,t) rows the separate D and M maxima happen to coincide in one witness, including the parity counterexample above. A second exact integer Pareto recurrence through b=40,t<=350 found no multi-point frontier; all 820 comparisons for 1<=t<=b<=40 and the trivial t=0 rows agree with the scaling theorem. This finite coincidence is an observation, not a universal simultaneous-maxima theorem. Replay pseudocode: for each increasing b set frontier[b,0]={(2^b,2^b)}; for each t>0 form the union of the previous budget frontier, {(D+q,M+[t=q]) from frontier[b-q,t-q]}, and pairwise coordinate products from frontier[i,u] and frontier[b-i,t/u] for every divisor u of t and 1<=i<b. Sort pairs by descending D, keep successively strictly increasing M. Compare to the scaled row at budget t. This is general symbolic arithmetic-tree count validation only; no fixed-exponent calculation or new 38-term intercept range is claimed. Next: prove or disprove universal coincident maxima and obtain a parity-aware finite-core formula.


17.35. Sharp valuation-conditioned token growth and odd-support coefficient-grid reduction (23 December 2026).

**Overlap audit at 95e9dd777d5895e59d8936b8196d5675c4421d8a.** Checked THEORY.md, both topical indexes, this proof §§16.1–2,17.21–25,17.28,17.31–34, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, the canonical digit/shell map and weighted joint token/support menu theorem. The established 2^b token cap and exact carry parity of §16.1, and auxiliary successor grade of §§17.22–25, are prior work. The new result gives a sharp closed growth maximum at every binary valuation of the *total uncollected token count*, and tightens the actual finite coefficient grid for odd unit-support polynomials. This is not an assertion about v_2 of the integer represented by a polynomial. Low-defect polynomial context comes from Altman (https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna (https://arxiv.org/abs/2111.00671); the count argument is derived here from the normalized repository grammar.

**Theorem (valuation-conditioned token envelope).** In the ordinary normalized free-exponent grammar let D>=1 be total uncollected ternary tokens and b an at-most normalized addend budget. For each integer s>=0 the exact maximum of D subject to v_2(D)=s is
```
infeasible                 if s>b,
2^b                        if s=b,
2^(b-1)                    if s=b-1 (b>=1),
2^(b-1)+2^s                if 0<=s<=b-2.
```
Every maximum is attained with distinct support size equal to D, and can be achieved with all formal polynomial coefficients one (constant-token count is unrestricted). In particular any non-power-of-two D satisfies D-2^v_2(D)<=2^(b-1), not just D<=2^b.

Proof. Every token count is obtained from primitive 1 by increments q at charge at least q and multiplication at additive budgets. Conversely q successive unit insertions realize the count at charge q. Ignore exponent shifts and normalize away radix powers, which do not change D. The earlier unrestricted cap 2^b already treats s>=b-1: there is no positive integer <=2^b of valuation greater than b, the only one of valuation b is 2^b, and the only one of valuation b-1 is 2^(b-1). Prove the remaining claimed inequality for every non-power D by induction on budget, with unused budget allowed.

At a correction of charge at least q>=1, the child has D0<=2^(b-q), so
```
D<=2^(b-q)+q <= 2^(b-1)+1 <= 2^(b-1)+2^s.
```
The middle inequality holds because 2^(b-q)(2^(q-1)-1)>=q-1 for b>=q. At a product D=D1 D2, let s_i=v_2(D_i), b_i child budgets, and b1+b2<=b. If one child D1 is a power of two, then D1=2^s1<=2^b1; if the other is a nonpower use its induction bound to obtain D<=2^(b-1)+2^(s1+s2). The case of both powers gives a power. If both are nonpowers, b_i>=s_i+2, so x=2^(b1-s1-1), y=2^(b2-s2-1) are at least two. By induction,
```
D<=2^(s1+s2)(x+1)(y+1)
 <=2^(s1+s2)(2xy+1)
 <=2^(b-1)+2^s,
```
where x+y<=xy for x,y>=2. A zero-charge monomial product acts as a shift and can be removed; unused budget only increases the upper bound. This proves the inequality.

For s<=b-2 first construct 2^(b-s-1) distinct monomials by multiplying b-s-1 unit-coefficient binomials at charge one each, separating exponent sums by dilation. Shift to strictly positive exponents, add the constant one at charge one, and multiply s further independent one-token binomials at charge s. This attains D=M=(2^(b-s-1)+1)2^s with every collected coefficient one and budget b. The power cases are shifted binomial products, using at-most budgets. Thus sharpness is joint and constructive. More generally the achievable total-token sets are exactly those of the auxiliary successor/multiplication grade ell(D)<=b of §17.22 with the leaf count discarded, since any successor can first shift to remove the constant and insert a new distinct monomial; collision-free products then keep D=M. This does not identify the grade with ordinary integer complexity.

**Necessary extremal structure (nonpower).** Discard zero-charge shifts and unused product units. Equality at D=2^(b-1)+2^s forces every retained nonpower correction node that attains the inequality to have s=0 and either q=1 with maximal child or the special case b=q=2 (a two-token correction on a monomial). This follows from equality in the middle inequality above; if q=1 and b>=2 the child must have D0=2^(b-1). At a product with a power child acting as multiplier, the full power budget b_i=s_i is necessary and the other child must itself be extremal. In the two-nonpower case the equality condition x+y=xy forces x=y=2, so the two child odd parts are both three, their budget deficits b_i-s_i both two, and the combined deficit b-s is exactly four. The full extremal count architecture is therefore a single odd correction core and efficient power factors, or the exceptional two three-token odd cores with efficient power factors. This classification concerns the token count ledger; coefficients and numerical values may still differ, and it does not assert uniqueness of a normalized polynomial.

**Odd canonical digit mass and stronger exact coefficient grid.** Ternary carrying reduces the total token count by two and never changes the formal polynomial exponent. Thus if the final canonical coefficient digit mass w is odd and w>=3, D is odd and nonpower, and any attainable normalized budget satisfies
```
w <= D <= 2^(b-1)+1,
b >= 1+ceil(log_2(w-1)).
```
Apply this directly in the monic ternary-leading normalized theory when all scalar and correction hypotheses of §16.1 are met. In particular for a monic unit-coefficient polynomial with odd support size m>=3, its actual normalized addend intercept and stable intercept obey that bound with w=m. The old log_2(m) bound can be strictly smaller: for m=7 it gives 3 while the new bound gives 4, regardless of exponent separation. The maximum odd unit support at every b>=2 is exactly 2^(b-1)+1 by the constructive s=0 witness above.

For testing an odd-support polynomial at budget B>=2, first reject if m>2^(B-1)+1. Otherwise replace the L in the existing exact grid §16.1–2 by
```
L_odd = floor((2^(B-1)+1-m)/2).
```
The proof of the grid is unchanged: total carries (D-m)/2 can be no larger than L_odd, every token depth is bounded by this number, and every intermediate token persists in a final token via the leading factors. Therefore all valid intermediate coefficient states and regrouped subproducts remain in the smaller finite grid {a/3^L_odd: 0<=a<=3^L_odd}. No valid factorization or scale-DP witness is removed. For example at B=6,m=17 the cap on L drops from 23 to 8, shrinking the per-coefficient grid from 3^23+1 to 3^8+1. This is a general exact screening improvement, not a runtime or certified-endpoint claim. When m is even use the original grid unless additional token state is known. Higher binary valuation of w is NOT generally preserved under ternary carries, so the full valuation bound applies only to the uncollected count D; using v_2(w) beyond parity would be unsound.

**Exact finite controls.** Independently enumerated sets of attainable total tokens by budget b=0,...,15 with base {1}, prior states, one-unit successors, and pairwise products from every positive budget split. Sizes are 1,2,4,7,12,21,35,60,100,174,296,511,868,1500,2577,4451. All 136 exact (b,s) maximal-value comparisons and all 10,619 reachable budget/count states satisfy the theorem. The distinct-support extremal constructions above establish sharpness for arbitrary budget and are not inferred from finite enumeration. The 37-term universal intercept result and six residual budget-36 symbolic obligations are unchanged. Next: combine this refined parity bound with fixed-t exact envelopes and the token-partition shape screen, preserving the same distinction between uncollected and canonical masses.


17.36. Complete second defect band of the successor grade and exact first-band onset (23 December 2026).

**Overlap and literature audit at 0329cb1d0291cd2f75a77e82fc63bc2cfaff376e.** Checked THEORY.md, both indexes, §§17.21–25,17.31–35, fixed-defect-rank-shells.md, canonical ternary digit/shell map, sparse-digit-chambers-and-cube-rigidity.md. The first defect band and finite bounded-charge catalogue of §17.23 are prior; the complete second band below replaces a generic finite-template search for these two bands by explicit families. Literature scope matrix: Altman's Integer defect (https://arxiv.org/abs/1804.07446) classifies small defect in ordinary literal-one complexity and compares addition chains, not the present successor-only price; his bounded-defect catalogue (https://arxiv.org/abs/1603.06122) concerns the base-three literal-one model. Dogra's Minimal Representations of Natural Numbers Under a Set of Operators (https://arxiv.org/abs/1801.01360) studies the same 1/successor/multiplication grammar but charges *all symbols*. For a tree with j successors and l leaves, its all-symbol price is j+2l-1, since there are l-1 products. That optimum is not our ell(t)=min j, nor the secondary minimum of j+l among ell-optimal trees. The following proof is an explicit repository extension; no priority claim is made for the wider subject.

Use ell(t), d(t)=ell(t)-log_2 t, and c=log_2(4/3) from §17.23. Every successor with operand x>=2 costs positive defect 1-log_2(1+1/x)>=c, and every successor on 1 costs zero defect. For d(t)<2 an optimal expression has at most four positive-charge successors, because 5c>2. Every subtree is itself ell-optimal (otherwise replace it), a restriction that will remove certain numerical operand patterns.

**Complete second-band theorem.** The following list, allowing multiplication of every listed value by an arbitrary nonnegative power of two, gives exactly the t>=1 with d(t)<2:
```
1;
2^a+1                                     (a>=1);
(2^a+1)(2^b+1)                             (a,b>=1);
2^r(2^a+1)+1                               (a>=1,r>=0);
3^(2-j)(2^a*3^j+1)                         (j=0,1,2; a>=0; require a>=1 if j=0);
135.
```
Families may overlap; no claim they give unique expressions. Combined with the first-band theorem, this determines ell(t) exactly whenever d(t)<2: powers of two have ell=log_2 t; other first-band values have ell=ceil(log_2 t), and the remaining values in the displayed union have ell=ceil(log_2 t)+1. If t is outside the union, ell(t)>=ceil(log_2 t)+2 (t is necessarily not a power of two). Via M(B,t)=2^(B-ell_B(t)) and ell_B>=ell, this gives exact eventual support loss for the full second band and a strictly lower universal constant-token support ceiling outside it.

Proof. Every pattern with at most two positive-charge successors has supplied defect <2, and after flattening zero-charge product regions is exactly one of the first four families (two successors can be independent or nested). Each member of the fifth family has a supplied expression with two independent successors on 2 making two copies of 3, of which j feed a further successor on 2^a*3^j and the rest multiply the output. Its supplied defect is at most 2c plus a quantity less than 1, hence <2. Finally 135=3^3*5 has a supplied representation with four charged successors on 2,2,2,4, respectively. Their defect is below two since (3/2)^3*(5/4)=135/32>4.

For necessity, take an ell-optimal expression and let Q count its positive-charge successors. The cases Q<=2 are already done. Operand 3 is impossible in an optimum: ell(3)=2 but ell(4)=2, so that correction would waste one successor. Operand 5 is also impossible: ell(5)=3 and ell(6)=3, the latter by 3*2. For Q=3 let x<=y<=z be the three operands. The defect criterion is
```
(1+1/x)(1+1/y)(1+1/z)>2.
```
If x>=4 the product is at most (5/4)^3<2; therefore x=2 (3 is excluded). If y>=7 the product is at most (3/2)*(8/7)^2<2. Excluding 3 and 5, y is 2,4 or 6.

- For x=y=2, their two corrected subtrees are disjoint since a corrected value is >=3. The third correction can contain j=0,1,2 of them and an arbitrary power of two, with all other copies of 3 and remaining powers outside; hence exactly the fifth family.
- For x=2,y=4, the inequality implies z<15. The corrections on 2 and 4 cannot nest (3 does not divide 4, and a larger corrected value cannot occur within 2). They produce 3 and 5. The third operand is 2^a times a subset-product of 3 and 5; since z>=4 and z<=14, the possibilities are 4,5,6,8,10,12. Operand 5 is excluded by optimality. For z=4 or 8 neither small factor is inside, and the odd output core is respectively 75 or 135. For z=6 or 12 it consumes the copy of 3, so the core is 35 or 65. For z=10 it consumes the copy of 5, so the core is 33. All these are already in the list: 75=3*(3*2^3+1), 35=2*(2^4+1)+1, 65=2^6+1, 33=2^5+1, and the exceptional 135.
- For x=2,y=6, the inequality forces z<7, hence z=6. Both operands 6 must include a charged correction producing 3, as the other available factors are powers of two. They cannot share a subtree in a formula, and cannot nest (a correction at 6 produces 7). Only one correction on 2 is available. This is impossible.

For Q=4 the product of the four factors exceeds four. Each is <=3/2, so the largest operand z satisfies 1+1/z>4/(3/2)^3=32/27, forcing z<=5. Excluding 3 and 5, every operand is 2 or 4. At most one can be 4, since (3/2)^2*(5/4)^2<4. The four correction subtrees are disjoint (a 3 output cannot be part of an operand 4). Their outputs are either four copies of 3 or three copies of 3 and one of 5, giving odd core 81 or 135 times powers of two. The former equals (2^3+1)^2, already listed. This exhausts Q=3,4, proves necessity, and completes the theorem. The grade formulas then follow from integrality and the existing first-band theorem.

**Exact onset in the first band.** In the notation of §17.22, k(t) is the minimum base budget j+l among ell-optimal expressions. For t>1 remove products by one from an optimum; each remaining literal leaf must be immediately used by a zero-defect successor (otherwise its parent is a product by one), and every such successor has a literal one child after this reduction. Thus l=j-Q, and
```
k(t)=2 ell(t)-max Q over ell-optimal reduced expressions.
```
This gives the following closed first-band onset:
```
k(1)=1;
k(2^kappa)=2*kappa                         (kappa>=1);
k(2^kappa*(2^a+1))=2*(kappa+a)+1           (a>=1,a!=3);
k(2^kappa*9)=2*kappa+6.
```
Indeed for powers Q=0; for nonpower first-band values Q=1 except the possible two disjoint corrected 2's making 9, as classified in §17.23. For 9 both corrections maximize Q=2 and save one leaf relative to the single-correction representation. Thus the eventual support maximum at those constant-token counts is attained from the displayed exact budget, not merely at the coarser upper bound t. The theorem does not assert earlier budgets are infeasible; earlier ell_B may be greater than ell. For the full second band the k(t) DP of §17.22 remains the general exact onset procedure, because the simplified output families need not preserve the earliest base budget.

**Exact independent controls.** Computed ell recursively for all t<=250000 using successor and exhaustive proper divisors from a smallest-prime-factor table. Compared d(t)<2 via exact integer criterion t>2^(ell(t)-2) with exhaustive bounded generation of the displayed formula families and power-of-two shifts; 1,461 values satisfied the criterion and the family set matched exactly on all 250,000 inputs. Separately computed the lexicographic pair (ell,l) by the same recurrence to t<=100000; all 152 positive first-band values above 1 matched the stated closed onset (t=1 separately). These are finite confirmations of the proof, not ordinary-integer-complexity computations or fixed target solving. The 37-term intercept theorem and six budget-36 symbolic obligations are unchanged. Next: turn the unsimplified Q=3,4 structural patterns into a closed second-band onset formula and investigate the third defect band using the operand-cost exclusion ledger.


17.37. Exact second-band support onset and binary stability below stable defect three (23 December 2026).

**Overlap and literature audit at 56968782ec9fcd9e1202464f3b33d2146c42685f.** Checked THEORY.md, both indexes, §§17.22–25 and 17.35–36, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, sparse-digit-chambers-and-cube-rigidity.md, and critical-precision-and-uniform-stabilization.md. §17.25 proved eventual binary stability in the auxiliary successor grade with a finite cutoff and demonstrated actual instability; §17.36 classified the second band and gave exact first-band support onset. The following strict deductions give the remaining second-band onset and prove an interval of automatic radial stability extending *beyond* the classified bands. Altman–Arias de Reyna's ordinary stability theorem (https://arxiv.org/html/2111.00671v6, Definition 1.12 and Theorem 1.13) is for literal-one complexity and ternary scaling. The result below concerns only the successor/multiplication grade and binary scaling in the exact constant-token support ledger, not the ordinary theorem; publication priority is not asserted.

**Exact second-band onset.** For 1<=d(t)<2 let u be the odd part of t, and define q(u) by the following ordered test:
```
4 if u=81 or 135;
3 if u=35, or if u belongs to any of
    9*(2^a+1), 3*(3*2^a+1), 9*2^a+1     (a>=1);
2 otherwise.
```
Then the exact first attaining budget for the eventual token-conditioned support maximum is
```
k(t)=2 ell(t)-q(u),
M(B,t)=2^(B-ell(t)) iff B>=k(t).
```
For B<k(t) the exact table of §17.22 is still needed; there can be feasible, less efficient expressions. This is the onset of maximum efficiency, not the first feasible budget.

Proof. The identity k(t)=2 ell(t)-max Q over reduced ell-optimal expressions was proved in §17.36. In the actual second band every supplied expression with defect <2 is optimal: a nonoptimal one costs at least one extra successor and would have defect >=2. Each unsimplified three- or four-correction pattern from the necessity proof of §17.36 is therefore an optimal witness when its value lies in the second band. Four corrections give precisely odd core 81 or 135. Three corrections with two operands 2 give the three indicated families: the a=0 cases of the latter two have odd core 3 or 5 and are first-band cases, so can be discarded here. Three corrections of the other allowed type have cores 75,135,35,65,33. The first is already in the three-correction family, the second has four corrections, 65 and 33 are first-band cores, and 35 supplies the additional three-correction case. These exhaust Q>=3; the remaining second-band values must have two corrections, since one correction or none is first-band. Multiplying any witness by an economical power of two does not add a positive-charge correction. This proves the ordered test and exact onset formula. It makes the second-band eventual support loss and its finite first attainment computable without a numerical DP over all smaller integers: use §17.36's family membership, then test the at most logarithmically many exponents in the two-binomial family (factor candidates 2^a+1 can be enumerated directly), and the closed ordered test above. No unrestricted optimum at larger defect is inferred.

**Radial stability theorem (stronger threshold).** Define ell_st(t)=min_{j>=0}(ell(2^j t)-j) as in §17.25 and d_st(t)=ell_st(t)-log_2 t. Then
```
d_st(t)<3  =>  ell(t)=ell_st(t)
            =>  ell(2^j t)=ell(t)+j for every j>=0.
```
Equivalently every unstable number in this auxiliary successor grade has stable defect at least three; a failure ell(2t)<ell(t)+1 has d(2t)>=3. In particular the complete first and second bands classify not only ordinary auxiliary defects below two but *all stable* auxiliary defects below two; no currently larger-defect number can later enter either band. The new theorem is not a proof of ordinary C(2^k)=2k.

First establish a useful odd-half lemma: if x is positive odd and d(x)<2 then ell((x+1)/2)<=ell(x). For x=1 this is immediate. If x is in the first band, x=2^a+1 and the half is 2^(a-1)+1 (for a=1, the value is 2), with grade at most the original. Otherwise x is in the second band and every supplied witness from §17.36 with defect <2 has its optimal grade. Use binary Horner evaluation, which gives ell(y)<=floor(log_2 y)+s_2(y)-1: start at its top binary digit, multiply by two at one successor per position, and insert one for each other set bit.

- For x=(2^a+1)(2^b+1) the half equals 2^(a+b-1)+2^(a-1)+2^(b-1)+1. It has at most four binary digits equal to one and highest occupied position at most a+b-1, except (a,b)=(1,1),(1,2),(2,1) whose half values are 5 or 8 and satisfy the claim directly. Thus ell(half)<=a+b+2, exactly the supplied witness cost of x. Carries only lower digit count.
- For x=2^r(2^a+1)+1, oddness forces r>=1. The half is 2^(r-1)(2^a+1)+1, supplied at one fewer successor than the original.
- For x=3^(2-i)(2^a*3^i+1), i=0,1,2, oddness requires a>=1. The three half values are 9*2^(a-1)+5, 9*2^(a-1)+2, and 9*2^(a-1)+1. Their highest bit is at most a+2 and their digit sums are at most 4,3,3 respectively. Horner gives grade <=a+5, which is precisely the supplied successor count of x in these patterns (two charged copies of 3 with total grade four, outer 2^a and one successor).
- For x=135 the half is 68=4*17 with grade at most seven, below the supplied nine.

The list covers all odd x in the second band; even base values of §17.36 do not matter since x is odd. This proves the lemma.

Now prove by induction on even t with d(t)<3 that ell(t/2)=ell(t)-1. The reverse inequality ell(t/2)>=ell(t)-1 always holds by multiplying by two. At an optimal product root, at least one proper factor a is even; its defect is nonnegative and no greater than d(t) by exact defect additivity for optimal products. Apply induction to a and retain the other factor, giving the desired upper bound for t/2. A product by one may be discarded. At an optimal successor root t=x+1 with odd x, put j=ell(x). Since ell(t)=j+1 and d(t)<3, x+1>2^(j-2). For j>=3 that threshold is an even integer, so the even integer x+1 is at least two larger, giving x>2^(j-2) and d(x)<2. For j<=2 the same last inequality holds directly (x=1 or 3). The odd-half lemma yields ell(t/2)<=j=ell(t)-1. This closes the induction.

Finally assume d_st(t)<3. Some finite radial shift 2^j t attains the stable minimum by §17.25, hence has d<3. Repeatedly halve along the proved even theorem: each step preserves defect exactly and reduces grade by one. It follows that d(t)=d_st(t). The nonincreasing integer sequence ell(2^j t)-j, already equal at j=0 to its stable minimum, must be constant. This proves the strong statement, including possible future entry into the sublevel. No finite enumeration is used in the stability proof.

**Independent exact controls.** Through 500000 general auxiliary inputs, computed ell and minimum leaves among ell-optimal expressions by exhaustive proper-divisor/successor recurrence. All 1,530 second-band cases match the explicit onset formula, all 10,295 even cases with d<3 satisfy exact halving, all 258 odd cases with d<2 above 1 satisfy the odd-half lemma, and all 13,010 cases with d<3 have grade equal to the grade of their odd part plus the binary valuation (using exact integer sublevel comparisons). This finite replay tests all small inputs, not fixed-exponent targets, and does not give the universal proof by itself. Open: the first possible unstable stable-defect value at or above three, and explicit third-band families; observed failures are not a proof of a sharp threshold. The ordinary 37-term theorem remains unchanged.


17.38. Disjoint binary classification, exact census, and order type of the first two successor-defect bands (23 December 2026).

**Overlap audit at 6a0ecd66dd8132663199ad54792f854814013c2c.** Checked THEORY.md, both topical indexes, this proof §§17.22–25,17.35–37, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, the canonical ternary digit/shell map, and weighted normal-form README. The overlapping second-band expression families and radial stability below three are already established. The following strict synthesis converts those families into a disjoint exact binary-support classification, calculates both the value census and the distinct-defect census, and determines the accumulation layers. The ordinary base-three defect order type and closure are established in Altman (https://arxiv.org/abs/1310.2894) and Altman–Arias de Reyna (https://arxiv.org/html/2111.00671v6). These results are the analogous *first two bands only* for the distinct successor-only grade; they do not extend the ordinary paper's results or claim priority outside this repository.

**Disjoint support classifier.** Write t=2^k u with u odd and use positions numbered from zero in the binary expansion of u. Then d(t)<2 if and only if the support of u is one of the following disjoint types:
```
{0};
{0,a}                                      a>=1;
{0,r,s}                                    1<=r<s;
{0,a,b,a+b}                                1<=a<b;
{0,1,a,a+3}                                a>=2;
{0,1,2,7}.                                 (u=135)
```
In particular every integer with at most three binary ones belongs to the first two bands. Precisely the first two displayed types have d<1 (including d=0 for powers of two); in all the other types the grade is floor(log_2 t)+2. Any integer outside these types has d>=2. The support-loss theorem of §17.37 additionally determines the first budget attaining the eventual support maximum.

Proof. Strip exterior powers of two using §17.37. In the overlapping list of §17.36, (2^a+1)(2^b+1) with a<b has four distinct bits at 0,a,b,a+b; equality a=b gives at most three bits after binary carrying. A nested expression 2^r(2^a+1)+1 with r>=1 gives exactly the three-bit family; r=0 reduces after stripping powers of two to a first-band core. Conversely every three-bit core is such a nested expression. Of the three-correction family, 9(2^a+1) is already a product of two binomials, and 9*2^a+1 for a>=1 already has three bits. The remaining 3(3*2^a+1)=9*2^a+3 has the four bits 0,1,a,a+3 when a>=2, has three bits when a=1, and reduces to a first-band core when a=0. These four bits never form a product rectangle, since a+3 is not 1+a. The a=0 case for 9*2^a+1 is also first-band. Finally 135 has support 0,1,2,7, separate from the rectangles and the a+3 family. Thus removing overlaps gives exactly the displayed types. First-band and grade statements follow from §§17.23,36.

**Exact census in binary-length cutoff.** For integer N>=0 let
```
A(N)=#{t<=2^N : d(t)<2},
B(N)=#{odd u<=2^N : d(u)<2}.
```
Since all such values are radially stable by §17.37, B(N) is also the number of distinct defects in this set whose odd representative is at most 2^N. Indeed two defects coincide only if the two integer values have ratio an integral power of two, by exponentiating the equality of their grade-minus-log values. Conversely scaling any one of these values by powers of two preserves defect.

Use binom(n,k)=0 when n<k and write [P] for an indicator. The exact formulas are
```
A(N)=N+1 + binom(N,2)
      + (3 binom(N,3) - floor((N-1)^2/4))/2
      + binom(max(N-4,0),2) + max(N-7,0)       (N>=0),

B(0)=1;
B(N)=N + (3 binom(N-1,2) - floor((N-1)/2))/2
       + max(N-5,0) + [N>=8]                 (N>=1).
```
To see the count by type, a nontrivial odd core with largest occupied bit h is in (2^h,2^(h+1)), so it admits exactly N-h nonnegative shifts for t<=2^N when h<N, and none otherwise. Powers of two contribute N+1. Two-bit cores have one at each h>=1, giving binom(N,2) shifted values; three-bit cores have h-1 at each h>=2, giving binom(N,3). Rectangles have floor((h-1)/2) distinct choices of a<b, a+b=h. To sum their shifted count, first count ordered a,b>=1 with a+b+k<=N-1, giving binom(N,3), then remove the diagonals. Their number is sum_{a>=1,2a<N}(N-2a)=floor((N-1)^2/4), also valid as zero for N=0. Halve to account for symmetry. The fourth-digit extra family contributes one core at each h>=5, hence shifted count binom(max(N-4,0),2). The exceptional 135 has h=7. The odd core formula follows by counting without exterior shifts: there are binom(N-1,2) ordered pairs a,b in the rectangle count, floor((N-1)/2) diagonal pairs, and binom(N-1,2) three-bit cores. All types are disjoint, so there is no multiplicity correction beyond the rectangle symmetry. In fact for h>=1 the number of odd cores with largest bit exactly h is simply h+floor((h-1)/2)+[h>=5]+[h=7].

Consequently at arbitrary real X>=2,
```
#{t<=X:d(t)<2} = (1/4)(log_2 X)^3 + O((log X)^2),
#{odd u<=X:d(u)<2} = (3/4)(log_2 X)^2 + O(log X).
```
Monotonicity sandwiches X between consecutive binary cutoff powers, whose counts differ by the displayed lower-order quantities. These are counts of auxiliary successor-cost values, not the cardinality of an ordinary fixed-defect shell. In the constant-token support interpretation they quantify exactly the prevalence of rounded losses of at most one extra successor beyond the logarithmic ceiling. No distribution claim is made for arbitrary optimal integer formulas.

**Complete accumulation layers and order type.** Let E={d(t):d(t)<2}. Define d_a=1-log_2(1+2^(-a)), a>=1, the positive first-band values. The disjoint binary classification writes E as the union of {0}, these first-band values, the two two-parameter second-band families
```
2-log_2(1+2^(-g)+2^(-s))       (1<=g<s; g=s-r),
2-log_2(1+2^(-a))-log_2(1+2^(-b))  (1<=a<b),
```
the extra one-parameter family 2-log_2(9/8+3*2^(-a-3)) (a>=2), and the isolated value 9-log_2 135. Consequently, using prime for topological derived set in R,
```
E' = {1,2} union {1+d_a:a>=1},
E'' = {2},
E''' = empty.
```
Proof. Each first-band sequence increases to 1. In either two-parameter family, keep the smaller gap/exponent fixed while the other tends to infinity; the limit is 2-log_2(1+2^(-a))=1+d_a, approached from below. If both parameters tend to infinity, the limit is 2. Any infinite sequence of distinct members has a subsequence in one of the finitely many displayed families, and its integer parameters either stabilize or go to infinity along a further subsequence; both fixed would contradict distinctness. This proves there are no other limits. The extra family has limit 2-log_2(9/8)=1+d_3, already accounted for. The sequence 1+d_a increases to 2, proving the remaining derived-set identities.

Moreover E is well-ordered with exact order type omega^2. Here are explicit bounds independent of any general ordinal theorem. For any R<2, the portion E intersect (-infinity,R] in each two-parameter family comprises finitely many increasing sequences: if the smaller parameter is large, both exponents tend to infinity and the entire tail lies above R. For each fixed smaller parameter the other parameter runs over a strictly increasing sequence of defect values. Add the finite set of other one-parameter sequences and isolated points. A finite union of increasing omega-sequences and finite points is well-ordered and has order type below omega^2 (one may cut at their finitely many supremal limits; within each interval either finitely many terms or a finite merge increasing toward its upper endpoint). Hence every bounded initial segment of E below 2 has type <omega^2 and E has type at most omega^2 by exhausting it with such segments. Conversely the distinct accumulating limits 1+d_a below 2 form an increasing omega-sequence. In each disjoint interval between consecutive such limits, the sequence approaching the upper limit from below contributes an omega tail, after dropping its finite initial segment. Thus E contains ordered copies of omega times every finite positive integer, giving type at least omega^2. This also shows that the closure of E has order type omega^2+1 when including the terminal point 2: insertion of the intermediate accumulation points adds no additional omega block. The auxiliary full defect spectrum beyond these bands is not classified by this result.

**Exact replay.** Independent successor/proper-divisor DP through 2^19=524288; every value agrees with the disjoint support classifier. All twenty binary cutoff counts N=0,...,19 agree with both closed census formulas. A(N) for N=0,...,19 is 1,2,4,8,16,29,50,80,122,176,244,327,427,545,683,842,1024,1230,1462,1721. B(N) is 1,1,2,4,8,13,21,30,42,54,68,83,100,118,138,159,182,206,232,259. These finite checks establish neither ordinal classification nor future growth on their own; the exact combinatorics and limits above do. The ordinary 37-term endpoint and six budget-36 obligations are unchanged. Next: classify the third-band fixed-defect binary support patterns, where the two-band disjoint description no longer suffices.


17.39. Sharp rank census at every auxiliary successor defect and first decorated-forest threshold (23 December 2026).

**Overlap audit at e9d610dab77ce90e040f1325ed4d89f978815504.** Checked THEORY.md, integer-complexity/index.md, this proof §§17.22–25,17.35–38 and §§18–19 (ordinary ternary forest strata), fixed-defect-rank-shells.md, ranked-residue-window-counting.md, canonical ternary digit/growth map and weighted normal-form README. §17.23 supplies the auxiliary binary finite core but with up to floor(D/c) potentially free corrected slots; §17.38 counts only its first two bands. The ordinary low-defect catalogue/rank theory is established by Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671); §18 derives a separate forest rigidity for ordinary ternary support. Here we prove the exact logarithmic growth rank and a sharp leading-dimensional forest threshold for the auxiliary successor grade used in §17.22's support envelope. The result is a specialization of the general rank idea but a strict extension of the auxiliary finite-core and first-two-band census, not a new ordinary-complexity asymptotic.

Use ell(n), the minimum number of successors in an expression with ones, successor x->x+1 and multiplication, d(n)=ell(n)-log_2 n, c=log_2(4/3), and the stable grade and defect of §17.25, ell_st(n), d_st(n). Fix a real cap D>=0 and r=floor(D). For N>=1 let B_D(N) be the number of positive odd n<=2^N with d(n)<=D, and A_D(N) the count of all positive n<=2^N satisfying the same condition. Define their stable counterparts by replacing d with d_st. Then
```
B_D(N), B_D^st(N) = Theta_D((N+1)^r),
A_D(N), A_D^st(N) = Theta_D((N+1)^(r+1)).
```
For a strict cap d<D or d_st<D the same statements hold at every D>0, even integral D; the strict cap zero is empty. At D=0 the non-strict counts are exactly 1 and N+1. The number of *distinct* ordinary defect values <=D realized by inputs n<=2^N, and of distinct stable defect values under the same restrictions, is also Theta_D((N+1)^r).

**Proof of the sharp upper rank.** Write a supplied optimal expression of defect <=D in the product-region form from §17.23 with q<=Q=floor(D/c) corrected edges and a top exterior exponent e_0. Each internal region with exponent e_v is an operand E_v>=2^e_v of its own positive-charge successor. The ledger is the sum of q charges 1-log_2(1+1/E_v), each at least c. Fix an integer T>=1 so that
```
(r+1)*(1-log_2(1+2^(-T))) > D.
```
This exists because D<r+1. There can be at most r internal exponents e_v>=T: otherwise their own r+1 distinct corrections already exceed the budget. This is a sharp improvement over treating all Q internal slots as independent unbounded exponents. For each of finitely many shapes (q<=Q), mark the long slots; all remaining slots have only T choices.

For an odd core n with d_st(n)<=D choose a stabilizing multiple 2^j n and an optimum of defect <=D. Strip its top exterior binary factor. As in §17.25 the remaining product-region value M has v_2(M)<=U(Q) (zero if Q<=1, else 2^(Q-1)), because each corrected factor with an odd operand has binary valuation bounded by the digit count of the operand. This argument does not require that the stripped expression remain optimal. Its odd part is n, so M<=2^(N+U(Q)). Also M>=2^(sum_(v internal)e_v) by the positive polynomial expression. Therefore each long exponent is at most N+U(Q). The entire stable odd sublevel has at most O_D((N+1)^r) values by finite shape/short-slot enumeration. The ordinary odd sublevel is contained in this stable one. Every positive integer is an odd core times a power of two and d_st is unchanged by this multiplication, giving the all-integer upper bound. Identical arguments apply with strict cap. This does not assume stabilization at the original odd core.

For distinct ordinary defect values with d<=D, at most U(Q)+1 values occur on the radial orbit of any odd core under this cap: any multiple of valuation greater than U(Q) with such an optimal expression must have positive exterior exponent, which can be decremented until valuation U(Q). Thus its defect is at least the defect at the latter point, while multiplying by two gives the reverse inequality. Ordinary defect is invariant on that tail whenever the cap is met. There are only U(Q) earlier valuation positions. Stable defect is already invariant on the orbit. This yields the same upper count for distinct defect values.

**Lower bound and exact narrow-band structure.** For r>=1 take the odd products
```
n=product_(i=1)^r (2^a_i+1)
```
with positive exponents a_i in disjoint intervals of length proportional to N chosen so that each a_i exceeds the sum of all earlier a_j and sum a_i<=N/2. Such intervals exist by fixed r and geometric spacing with sufficiently small starting fraction. The supplied successor count is sum a_i+r and defect is r-sum_i log_2(1+2^(-a_i))<r. All subset sums are distinct, and the sorted exponents are recoverable from the binary support of n: the least positive support is the first weight, then the least support value not in the already generated subset sums is the next weight. Hence there are Omega_r((N+1)^r) distinct odd cores, for both ordinary and stable caps D>=r, also strict. The remaining half binary-length budget supplies Omega(N+1) distinct exterior shifts for every core, preserving the upper defect even when actual complexity could improve. Different odd cores cannot have equal defects in either grade: equality would imply log_2(n/n') is an integer, hence odd n=n'. This proves the claimed distinct-defect lower counts as well. For r=0 powers of two provide all required orders of growth.

Now assume r>=1 and r<=D<r+c. Choose T larger, if needed, so that
```
r*(1-log_2(1+2^(-T)))+c>D.
```
If a shape has r long internal slots, then it cannot have any additional corrected edge: its r large charges plus that single extra charge c would exceed D. Consequently all but O_D((N+1)^(r-1)) odd cores in the stable sublevel are represented by exactly r corrected regions and all r internal exponents >=T. The same is true of the ordinary sublevel. Conversely *every* such r-region shape with no exterior exponent and all exponents >=T represents an odd core of supplied defect <r, hence belongs to both sublevels (as long as it meets the size cutoff). This follows because every corrected operand is even and each correction charge is strictly less than one. The shapes are exactly the binary forest-ideal polynomials of §18.1 with radix two: flatten an exterior product into a forest, and at each vertex replace its subtree by 1+2^a times the product of corrected children. On expansion the monomials correspond to downward-closed subsets of the ancestry poset. The bounded exponents with a total size cutoff lie in an O(N)-box. Two distinct ideals give distinct zero-one coefficient vectors, so a collision of their exponent sums lies on a nontrivial hyperplane, and the union of the finitely many such hyperplanes has O_r((N+1)^(r-1)) lattice points. Hence the full-dimensional population in this narrow band has binary support exactly a forest's ideal-sum set. All but O_D((N+1)^(r-1)) of these odd cores satisfy ell_st(n)=ell(n)=sum a_v+r in their forest representation: if either grade were cheaper by at least one, its defect would be <r-1, whose stable odd count is O((N+1)^(r-1)) by the rank theorem just proved (empty for r=1). This conclusion does not need uniqueness of the forest parametrization. Exterior shifts give the analogous exceptional all-integer count O((N+1)^r).

**Sharp first departure from undecorated forests.** The threshold D=r+c for r>=1 is sharp, not a byproduct of the upper proof. Take
```
n=3*product_(i=1)^r(2^a_i+1),
```
with separated a_i and each a_i>=2 chosen so that all subset sums differ by at least two. As before there are Omega((N+1)^r) distinct odd values (division by three recovers the previous product), with supplied defect c+r-sum_i log_2(1+2^(-a_i))<r+c. Their binary digit sum is exactly 2^(r+1), because multiplying by 3 produces the disjoint original support and its translate by one. Any r-correction shape has digit sum at most 2^r by §17.23, regardless of its weights or carries. Thus none of these full-dimensional values has any r-correction representation, even with exterior multiplication by two. The pure forest description really fails already at this exact threshold, for both ordinary and stable caps. At r=0, the analogous first departure is n=3 at the non-strict cap c. Beyond r+c the rank bound still holds, but the leading shapes can include bounded-cost decorations. No classification of all such decorations is asserted here.

**Exact controls.** Independent smallest-prime-factor and proper-divisor/successor DP through 2^19=524288. Strict integral bands r=1,2,3 at N=19 yielded odd counts 19,259,2716 and total counts 191,1721,13019; the first two agree with §17.38. Strict caps r+c gave odd counts 52,774,7502 by the exact inequality n>3*2^(ell(n)-r-2). For a structural check, enumerate parent-before-child forest shapes with r=1..4, exponents at least 2,3,4,4 respectively, total at most 18, value <=2^19. All 1063 supplied expression bounds and oddness checks match the DP; 992 attain exactly their supplied ordinary grade and every cheaper case lies in the lower defect sublevel. Independently 64 separated decorated products with r>=1, sum exponents<=17 and value<=2^19 meet the strict r+c boundary and have exactly 2^(r+1) binary digits. These controls are finite and do not prove the asymptotic count. This grade is not the standard literal-one complexity; the relevance is the sharper loss/cap census for the exact support envelope in §17.22.




17.40. Generic binary-forest stability off finitely many hyperplanes, and the full successor-defect well-order (23 December 2026).

**Overlap and primary-literature audit at 475dd559e756e79bf4e7808d7874c3100fdf02ea.** Read THEORY.md, integer-complexity/index.md, §§17.23,25,36–39 and ordinary §§15,18–19, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, canonical ternary digit map and the weighted normal-form README. Harry Altman's [Integer Complexity and Well-Ordering](https://arxiv.org/abs/1310.2894), Theorems 6.6 and 7.4, already proves the order types omega^k and omega^omega for ordinary and stable literal-one complexity (with the ordinary integer-defect-one exception for a closed cutoff); his bounded-polynomial method and Altman–Arias de Reyna's [Stability and self-similarity](https://arxiv.org/abs/2111.00671), Theorem 1.18 and associated substantial-polynomial results, concern the ternary model. The present auxiliary successor grade instead has zero-cost products/leaves and cost-one successor, and exact support-envelope relevance via §17.22. This is an analogue, not a new proof of those published literal-one theorems. §17.38 proves this auxiliary result only below two; §17.39 proves all numerical census ranks and a counting exception bound, not the ordinal or finite-affine-exception refinement below.

**Finite affine exception theorem.** Fix a rooted forest F with r>=1 vertices. For positive integer vertex weights a=(a_v), let
```
n_F(a)=sum_(I downward-closed in F) 2^(sum_(v in I) a_v).
```
There is a finite, effectively describable union H_F of proper affine hyperplanes in R^r such that outside it,
```
ell_st(n_F(a))=ell(n_F(a))=sum a_v+r,
```
and the binary support is exactly the ideal sums, without carries. In particular, outside H_F the supplied grade reaches the stable grade on every radial shift, not just on most tuples in a box.

Proof. Include in H_F all equal-ideal-sum hyperplanes, which are proper because different ideals have distinct zero-one incidence vectors. For any remaining weights the binary support consists of precisely these sums and contains zero, so n_F(a) is odd. Recursively each forest vertex performs one positive-charge successor after multiplying its children's corrected values by 2^a_v; the r charges in the supplied defect are each strictly less than one. Its supplied grade is J=sum a_v+r. If the stable grade is cheaper than J, then d_st(n_F(a))<r-1. Use the finite long-slot construction in §17.39 with cap r-1, including Q=floor((r-1)/c), c=log_2(4/3). A stable multiple has some optimal product-region template whose top exterior exponent can be stripped. Its remaining value M=2^h n_F(a), h<=U(Q), has at most Q corrected nodes, at most r-1 long slots (with the threshold there), and all other slots range over a finite set. Expand this template without collecting carries. There are at most 2^Q monomial tokens, each exponent a zero-one linear combination of its internal phase slots: a phase is used at most once in each expanded monomial. After fixing short slots, each token exponent is an affine integer function of at most r-1 long slots.

When a positive binary token sum is carried, each final surviving token originates from at least one initial token at a position at most 2^Q-1 lower: every binary carry replaces two tokens by one shifted one place and strictly lowers the total token count. Thus every final binary digit position of n_F(a) is one of a finite list of affine functions of the long slots plus a constant carry displacement minus h. For every vertex v, its weight a_v is the difference between the ideal-sum position of its ancestor path inclusive and the position of the path with v omitted (empty if v is a root). Both are distinct visible binary digit positions by the collision exclusion. Consequently the vector a itself is the image under one of finitely many affine maps from R^j, j<=r-1, determined by the bounded choices of shapes, short slots, token ancestors and displacements. Each image lies in a proper affine hyperplane, which can be obtained by integer/rational linear algebra on its coefficient vectors. Add these hyperplanes to H_F. This covers *all* cheaper stable representations, independently of the size of the long slots. Everywhere else the supplied grade is stable-optimal. The construction is effective from r, F and the finite threshold, albeit not claimed fast. This strictly refines §17.39's exception count from a bound on number of values to a finite geometric exceptional set in the supplied parameter space.

**Ordinal upper bound.** Let E={d(n):n>=1}, E_st={d_st(n):n>=1}; E_st is a subset of E since stabilization is attained. For any finite cap D>=0 with r=floor(D), E intersect [0,D] is well-ordered and has order type less than omega^(r+1). To see this, every optimal defect comes from the finite templates in §17.23 after ignoring the exterior phase, and at most r long slots by §17.39. Fix the shape and each short slot. Its supplied defect as a function of the long slots on the full Cartesian tail is bounded above by the number of corrected edges, and strictly increasing in each slot: the operand of its own positive correction increases strictly, and no other operand or charge decreases. A supplied polynomial even with a short-slot degeneracy has nonnegative charge and this monotonicity in any genuine long slot; restricting to valid templates or actual optima only takes a subset.

For completeness, a bounded strictly coordinate-increasing function on a Cartesian tail of N^j has real image well-ordered with order type <=omega^j. For j=0 this is a singleton. If S is its supremum, for each x<S choose a diagonal input L whose function value exceeds x, using monotonicity and the definition of supremum. The portion of the image <=x is therefore covered by finitely many slices with one coordinate fixed below L. Apply induction to each slice; their finite union is well-ordered of type <omega^j, since the natural ordinal sum of finitely many ordinals <=omega^(j-1) is <omega^j (the same finite-union bound as Altman, §5). No infinite descending chain could exist: its first element would lie in a covered proper initial segment, since the supremum is never attained when j>=1. Taking the supremum of all these initial segment types gives <=omega^j. Applying the finite-union bound once more to the finitely many fixed templates of dimension at most r proves the stated bound for E. Hence for every integer k>=1, E intersect [0,k) has order type <=omega^k by exhausting it through caps D<k. The same holds for E_st.

**Exact lower bound by a stable construction.** Use the antichain forest with k vertices. Outside its finite hyperplanes the values
```
d_st(product_(i=1)^k (1+2^a_i))
 = d(product_(i=1)^k (1+2^a_i))
 = sum_(i=1)^k b(a_i),     b(a)=1-log_2(1+2^(-a)),
```
are genuine defects, and b(a) increases strictly to 1. Every prefix of coordinates that avoids the hyperplanes involving only those coordinates can be extended by arbitrarily large next coordinates while continuing to avoid all hyperplanes involving only the extended prefix: a hyperplane whose last nonzero coefficient is the new coordinate forbids at most one value. Proceeding recursively proves that for each such fixed prefix of length j, the available sums of the remaining k-j coordinates have a suborder of type omega^(k-j), with supremum equal to the prefix sum plus k-j. The induction starts with a single completed tuple for j=k. For the induction step choose infinitely many increasing allowed next weights; the corresponding block suprema are strictly increasing to the desired supremum. In each block use only values above the preceding block's supremum. This is possible while retaining its full suborder: in the construction for the remaining variables all selected weights can be required to exceed any prescribed bound, and then all their b(a) are arbitrarily close to one. The resulting ordered sum of omega many blocks of type omega^(k-j-1) has type omega^(k-j). This construction avoids equality across blocks and does not infer ordinal type from a polynomial counting law. At the empty prefix, it gives a subset of actual stable defects <k of type omega^k. Combined with the upper bound it proves
```
ot(E intersect [0,k)) = ot(E_st intersect [0,k)) = omega^k (k>=1),
ot(E)=ot(E_st)=omega^omega.
```
There is no positive integer auxiliary defect in either set: integer d(n) forces log_2 n to be integral, so n is a power of two and its grade is exactly log_2 n. Thus closed integer cutoffs within E or E_st have the same type as strict ones. The order-theoretic closure lemma in Altman §5.5 applies to these well-ordered real subsets: the closure of each integer-bounded initial segment, with supremum k, has order type omega^k+1, and k is its last element. This is consistent with the exact two-band derivative computation in §17.38. It is not a claim that the *entire* ordinary/stable auxiliary closures are translates under differentiation; that stronger self-similarity requires an additional argument about all limiting defects.

**Exact controls and scope.** Independent expansion of every parent-before-child forest with 0..4 corrected edges, internal exponents in 0..3, and valid corrected operands (>=2), yields 3289 normalized product-region fixtures. Expand into raw powers-of-two tokens, strip the actual binary valuation, and compare every final occupied position to some original token position shifted by at most 2^q-1. All 16101 digit positions match; largest necessary displacement in these fixtures was two. The independent 524288-input successor DP and 1063 forest expression comparisons in §17.39 supply the cost controls (992 exactly attain their supplied cost; all cheaper ones admitted by the lower band). These check the ledger and bounded-carry mechanisms, not the infinite ordinal conclusion. The analytic monotonicity and finite-exception construction establish that conclusion. The model remains the auxiliary support-envelope loss, not standard integer complexity or an addition-chain cost.




17.41. Budget-six five-token branch obstruction: one fewer budget-36 obligation (23 December 2026).

**Overlap audit at ada91d602476f43719bf9b8a3bb72a90a2b72261.** Checked THEORY.md, integer-complexity/index.md, this proof §§17.13,17.21,17.28,17.31,17.33 and the subsequent auxiliary successor sections, sparse-digit-chambers-and-cube-rigidity.md, saturated-forest-and-near-cube-gap.md, fixed-defect-rank-shells.md, ranked-residue-window-counting.md and the canonical ternary digit map. §17.28 excludes the pair (3,5;23,151) only at x<=5; it remains one of six explicit obligations in §17.33 at x=6. Below we close that row by exact token partitions and its forced four early coefficients. This is a strict extension of the small-budget exclusion, not the next universal term theorem. Published low-defect catalogue background remains Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671), cited precisely in §17.13.

Let A,B be a normalized fractional split with A(0)=23/27, B(0)=151/243, and A budget <=6. The first positive index is s. The coefficient state equation of §17.13 has R=2187, u=23, v=151, i in 0..9, j in 0..81. The exact first two states are (9,36),(5,20). The 3s equation admits only m=0 and state (2,35); the four-interval monoid has increments 648,360,72 and admits only state (1,25), with zero increment from that monoid. Thus
```
A_s=1, A_2s=5/9, A_3s=2/9, A_4s=1/9.
```
These are four nonleading coefficients: in particular the positive fractional last coefficient implies leading degree greater than 4s. Including the constant and leading term gives support size at least six.

The constant has exact canonical ternary mass five and tokens with denominator exponents (1,1,2,3,3). An outer product is excluded by the positive denominator split p=1+2, whose reduced numerator is at most 2*8=16<23. An unbranched spine needs at least five constant tokens and four nonleading positive additions, beyond six. A chain with a zero-constant branch needs at least five outer units, leaving at most one unit and hence at most two branch terms; again impossible. Consider therefore a positive-constant product beneath a positive outer chain whose additions affect only the constant. Let b be the chain budget, x,y child budgets and k in 1..b the outer token count, u',v' positive child constant-token counts. Require x+y<=6-b, u'v'+k>=5 odd, M(x,u')M(y,v')>=6, where M is the exact upper envelope of §17.21. Enumerating these small integers gives, up to orientation, only
```
b,k,x,y,u',v', M(x,u')M(y,v')
1,1,1,4,1,4,8
1,1,2,3,2,2,8.
```
In both total constant-token count is exactly five, so no ternary carry is possible in that coefficient; the multiset of pairwise sums of denominator exponents plus the one outer exponent must be exactly (1,1,2,3,3). The following pseudocode is a complete finite partition calculation:
```
for each of the two budget/count rows:
  for nondecreasing L1 of u' entries, L2 of v' entries in {0,1,2,3}:
    P = multiset {a+b : a in L1,b in L2}
    retain if P submultiset of (1,1,2,3,3)
    gamma=sum(3^(-a) for a in L1), eta=sum(3^(-b) for b in L2)
    retain if gamma<=1, eta<=1, gamma+eta>=1
```
The last condition follows from A_s=1: the first positive coefficient of a positive-constant product is at most the sum of its constants, since every supplied coefficient is <=1. Denominator indices need not exceed three because all pair sums are nonnegative and do not exceed three. The second budget/count row gives no partition passing these filters. The first gives exactly (gamma,eta)=(1,22/27),(1,20/27),(1,14/27), where gamma is the binomial constant (budget one), and the other factor H has support <=4 (budget four/count four). Interchanging which child is assigned to H in the algebra below is harmless; we also check the reversed constants explicitly.

Write A's nonconstant part as that of (X^r+gamma) H with H(0)=eta. If eta=1 and gamma<1, the first coefficient one forces r=s and H_s=0: r>s would give A_s<=gamma<1, and r=s with H_s>0 would exceed one. Then H_2s=A_2s/gamma is 15/22,3/4, or 15/14, none a ternary rational. Thus only gamma=1 remains (indeed the actual budget-one binomial orientation already forces gamma=1).

If r>s, then H_s=1. For s<r<2s, both the indices s and r have positive first-interval state (9,36), so the two ordered cross terms force residual at s+r at most 2187-6*9*36=243. Hence A_(s+r)<=1/9 from the state equation, whereas the branch factor contributes H_s=1 there, impossible. For r=2s the coefficient A_3s would be >=1; for r=3s the coefficient A_4s would be >=1, both contradictions. If 2s<r<3s or r>3s, the shifted branch contributes nothing at s,2s,3s (any prospective shifted positive index at 3s lies below s). Therefore H has nonzero coefficients at all three indices, with H_3s=2/9<1; together with its positive constant and a later monic leading term this exceeds the support bound four. These cases exhaust r>s.

If r=s, the first three equations instead give
```
H_s=1-eta, H_2s=eta-4/9, H_3s=2/3-eta.
```
For eta=22/27 or20/27 the third is negative. For eta=14/27 all three are positive and H_3s=4/27 is nonleading, again requiring at least five support positions. Hence no positive branch survives.

**Exact controls and endpoint.** Independent bounded-pair enumeration returns precisely the first, second, third and fourth states displayed above; the 3s admissible m list is {0} and the reachable four-interval monoid test leaves only (1,25). Independent integer loops over all outer/child budgets and counts with five-token parity return the two necessary rows, including the support bound eight; exact denominator multiset enumeration leaves the three constants listed, all ruled out by the symbolic coefficient argument. No arbitrary exponent truncation is used. Thus (24,6,6,3,5,23,151) is excluded from the budget-36 screen. The remaining five necessary rows are
```
(19,11,6,4,5,80,241)
(23,7,6,3,5,20,223)
(23,8,5,3,5,26,191)
(25,5,6,3,5,10,233)
(25,5,6,3,5,11,232)
```
They remain theoretical obligations, not counterexamples. The proven endpoint is still the universal 37-term result of §17.28. No ordinary fixed-exponent calculation has been performed.




17.42. Saturated early-interval support and two further budget-five fractional exclusions (24 December 2026).

**Overlap audit at b8aebc5f50dd2ace7a92e41b2cfbe07acaabefe4.** Checked THEORY.md, integer-complexity index, this proof §§17.13,17.21,17.28,17.31,17.33,17.41, fixed-defect rank shells, ranked-residue windows, sparse-digit-chambers-and-cube-rigidity and canonical ternary digit map. §17.28 excludes the pairs (3,5;10,233),(3,5;11,232) at budget four, but both were retained at budget five in §17.41. The new proof tightens the positive-branch early-support test at saturation and uses the exact constant-token partitions, a strict extension of these earlier exclusions. The ordinary low-defect background remains as cited from Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671) in §17.13. It does not assert weighted transfer or a fixed numerical certificate.

**Saturated early-interval lemma.** In the normalized positive-constant branch P=A_1 A_2 below an outer chain which changes only the constant, let s be the first positive support exponent of P, and suppose each occupied coefficient with index in [s,2s) equals one. Every such exponent arises from the nonconstant support of one or both children in that interval, with no positive-positive convolution. For child budgets x,y and constant-token counts u,v, their early exponent counts are at most H(x,u),H(y,v) by §17.28. If the branch has exactly H(x,u)+H(y,v) distinct occupied early indices and both bounds are positive, then both children attain their bound and their early supports are disjoint. At an exponent exclusive to one child the branch coefficient is that child's coefficient times the opposite constant. Both factors are positive and <=1 by the normalized grammar and coefficient bounds, so the opposite constant must be one. Each child has an exclusive exponent, hence both constants are one. This is impossible if the original constant is less than one, since the outer chain only adds nonnegative constant terms. Thus at least one early-support unit is lost at saturation in this setting. The same proof works whenever all occupied early coefficients are one, not only for these denominator pairs.

**Case (3,5;10,233), budget <=5.** The first and second states (9,9),(8,8) give A_s=1,A_2s=8/9. The 3s states are (5-m,59-m), m=0..5, where m counts ordered contributing pairs of strictly intermediate indices in (s,2s). The four-interval monoid has increments {18,36,54,72,90,108,126,144,162}; the only surviving triples (m,increment,4s state) are (4,0,(1,25)) and (5,18,(1,25)). Thus A_4s=1/9, and at least four distinct strictly intermediate indices are necessary. At every occupied early index the coefficient of A is one, since the unique first-state A component is 9. All these positive early positions are nonleading because A_4s is fractional and positive.

Constant 10/27 has mass two. The outer product denominator split 1+2 must have numerator factors 2,5 (the alternative 1,10 exceeds the second numerator cap eight), giving constants 2/3,5/9 with masses two and three. These exhaust the whole budget and force both factors to be binomial (M(2,2)=M(3,3)=2). They cannot have five early positive indices. A spine pays two constant tokens and at least five early nonleading terms, impossible. A zero-constant branch beneath a chain consumes at least two units for the constant, leaving at most eight positive support terms. But m=4 requires s, four intermediates, 2s,3s (A_3s=1/9),4s and the leading term of degree >4s, nine terms. With m=5, s, five intermediates,2s,4s and the leading term again give nine. Both are impossible.

For a positive branch beneath a chain, let b be chain budget, k outer constant-token count, x,y child budgets and u,v child uncollected constant-token counts. Necessarily b>=1,1<=k<=b,x+y<=5-b, u v+k>=2 even. Require H(x,u)+H(y,v)>=5. Exact enumeration with H from §17.28 (impossible states excluded) leaves only
```
(b,k,x,y,u,v,H(x,u),H(y,v))=(1,1,1,3,1,1,1,4)
```
and orientation reversal. Hence m=5 is impossible by cardinality (six early positions would be required); m=4 forces all five early positions and saturates the sum of child bounds. The saturated early-interval lemma excludes this because A(0)=10/27<1. No additional token partition is necessary. Thus this entire budget-five row is impossible.

**Case (3,5;11,232), budget <=5.** First and second states are again (9,9),(8,8). At 3s states are (6-m,33-m) for m=0..6. A_3s=(6-m)/9; when m<=2, the same four-interval monoid test shows A_4s<=2/9 (including potential zero). Constant mass three, and the reduced prime numerator eleven cannot be an outer product of numerators of positive denominator split 1+2 (1*11 exceeds cap eight). The spine can pay at most two nonleading terms after constant mass, so A_s,A_2s exhaust these, no intermediate term occurs, m=0, and A_3s=2/3 would require the third nonleading term. Impossible.

A zero branch constant leaves at most two units below and hence at most four positive support terms. There are s,2s and a strictly later leading term since A_2s=8/9. If two or more intermediate indices occur, there would already be at least five positions. With exactly one, m<=1 and A_3s>0 fractional adds a further nonleading position, again five. Thus m=0 and A_3s=2/3; the four positive positions are s,2s,3s and leading. At budget two the unique support-size-four shape is a shifted product of two binomials, whose four positions form a parallelogram. Its degree must be 4s. But the Newton-line slope from §17.1 is v_3(A_t)>=-3+3t/d_A; at t=3s and d_A=4s the lower bound is -3/4 whereas v_3(2/3)=-1. Contradiction.

For a positive branch beneath the chain, the H test alone gives at most three early indices (and hence m<=2). A_s,A_2s,A_3s are now three positive nonleading terms, so total support size at least five. The exact loops over b,k,x,y,u,v with u v+k>=3 odd and M(x,u)M(y,v)>=5 give only, up to orientation,
```
b,k,x,y,u,v,child support bounds
1,1,1,3,1,2,2,4
1,1,2,2,2,1,2,4
2,2,1,2,1,1,2,4.
```
All have exactly three uncollected constant tokens, so the denominator exponent multiset is exactly (1,3,3). Independently enumerate nondecreasing exponent lists of lengths u,v with entries 0..3; their pair-sum multiset must be a submultiset of (1,3,3) with complement size k. Require factor constants <=1 and their sum>=1 from A_s=1. The complete possibilities in the binomial orientation (support bound two first) are
```
(gamma,eta) = (1,10/27),(1,2/27),
              (10/27,1),(2/27,1),
              (1,1/3),(1,1/27),(1/3,1),(1/27,1).
```
There are 16 actual budget-oriented multiset rows before deduplicating constants. Write the nonconstant branch as (X^r+gamma)H, H(0)=eta, |supp H|<=4. If gamma<1,eta=1 then r=s and H_s=0 necessarily, for otherwise A_s would be smaller or larger than one. This implies A_2s<=gamma<8/9, impossible.

For gamma=1, if r>s then H_s=1. If s<r<2s, both s,r are occupied early states (9,9); the two ordered cross terms force residual at s+r <=2187-6*81=1701 and hence its A component strictly below 9, contradicting A_(s+r)>=H_s=1. If r=2s then A_3s>=1, impossible. If r=3s then A_4s>=1, contradicting the m<=2 monoid bound. For 2s<r<3s or r>3s the three positive nonleading coefficients at s,2s,3s must all lie in H (shifted terms at these positions vanish), and H_3s<1, requiring five support terms with constant and later leading. Thus r=s. The first three positive equations give
```
H_s=1-eta, H_2s=eta-1/9, H_3s=(6-m)/9-H_2s.
```
For eta=2/27 or1/27 the second is negative. For eta=10/27 or1/3 the first two are positive and the third is strictly between zero and one for m<=2 (its lower bound is 4/9-7/27=5/27). All three are nonleading, giving five support terms including H's constant and leading; contradiction. This closes the second budget-five row.

**Replay and updated endpoint.** Independently enumerated bounded L states and the monoid for both pairs, H and M tables through budget five, child budget/token rows, and the exact three-token partitions; they return the lists above. No finite bound on polynomial exponents was used. The now-remaining three obligations from §17.33 are
```
(19,11,6,4,5,80,241)
(23,7,6,3,5,20,223)
(23,8,5,3,5,26,191).
```
These are only necessary rows, not counterexamples. The existing 37-term theorem remains the proven universal endpoint; 38 terms require resolving all three.




17.43. Prime-sensitive early-support packing and the budget-eleven eight-token obstruction (24 December 2026).

**Overlap audit at b87ceae114a292214123824dd8ce6bb62d2083b0.** Checked THEORY.md, integer-complexity/index.md, canonical §§17.13,17.21,17.28,17.31,17.33,17.41–42, sparse-digit-chambers-and-cube-rigidity, fixed-defect rank shells, ranked-residue-window-counting, canonical digit map and weighted normal form. §17.42's saturation lemma applies to coefficient one; we now condition on divisibility in the actual coefficient ring and derive the general early-support packing bound. The former 80/81 branch obstruction reaches budget ten in §17.28; the strict strengthening below closes budget eleven. Low-defect catalogue background is as in §17.13 and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). This is not a new universal term endpoint yet.

**Coefficient-sensitive early-support lemma.** For a product of positive-constant nonnegative polynomials in R[X] where R=Z[1/radix], let s be its least positive support exponent and assume every occupied coefficient at an index t in [s,2s) equals lambda>0. Let child j have positive constant c_j, nonleading and leading coefficients at most U_j, and an upper bound h_j on the number of its positive support indices in [s,2s). No positive-positive convolution can occur in this interval: every positive child exponent is at least s by positivity. Hence the coefficient at t is
```
lambda=sum_(j in S_t) C_j a_(j,t),
C_j=product_(i!=j)c_i,
S_t={j:a_(j,t)>0},    a_(j,t) in R intersect (0,U_j].
```
Call a nonempty subset S admissible if this linear equality has a solution in its indicated positive coefficient sets. Then the number of occupied early indices is bounded by
```
max sum_S x_S
subject to x_S nonnegative integers, x_S=0 for inadmissible S,
           sum_(S containing j) x_S <= h_j for every j.
```
Proof: take x_S to count actual indices with mask S. This is exact for free incidence arrays with independent coefficient choices and given capacities, not an assertion that arbitrary such arrays have small formula cost. It also gives a useful weaker linear-program or fractional price certificate; do not infer integrality of its relaxation. For example, three factors with equal C_j=1/4, caps U_j=1, target lambda=1/2 and all h_j=1 have feasible two-child masks (and possibly a three-child mask) but no singleton. The integer bound is one, whereas half a unit on each of the three pair masks gives 3/2.

For two children put E_1=[lambda/c_2 belongs to R intersect (0,U_1]], E_2=[lambda/c_1 belongs to R intersect (0,U_2]]. The resulting necessary bound is
```
both E_1,E_2 true: h_1+h_2
only E_1 true:     h_1
only E_2 true:     h_2
neither true:     min(h_1,h_2).
```
This follows because a forbidden exclusive mask forces every occupied exponent to lie in the other child (or both if both are forbidden). It refines §17.28's unconditional sum envelope and §17.42's saturation lemma. The division test uses reduced prime supports exactly: remove factors supported on radix primes from a positive rational's numerator and denominator. If both coefficients are in R, division by c is in R iff the outside-radix numerator of c divides that of lambda. In particular for radix three and lambda=3^(-h), a singleton contribution is only possible when the opposite constant is a pure integral power of three. This restriction is independent of coefficient caps and can be stronger even for very small lambda, unlike the cap-one argument. The packing lemma applies to arbitrary declared weighted arithmetic-tree polynomial models only when the stated coefficient ring, positivity, bounds and early interval are available; it does not transfer ordinary complexity costs to them.

**Case (4,5;80,241), budget <=11.** From §17.21 exact initial states are (1,79),(4,67), R=6561. The 3s state has residual L(6561-3*(383+79m)) and admits only m=10,11,12 with states (2,32),(5,20),(8,8). Therefore there are at least eleven distinct early exponents including s, all A coefficients equal to 1/27. Indeed each of the m intermediate ordered cross terms uses a distinct exponent in (s,2s), since any exponent has a unique complement to 3s; each such state is (1,79). Positivity gives A_2s and subsequent positive terms independent of this bound.

The constant 80/81 has canonical mass eight, with token denominator multiset (1,1,2,2,3,3,4,4). An outer product has positive denominator exponents adding to four and reduced numerator at most max(2*26,8*8)=64<80, impossible by the Newton-line extremal argument. A spine has to spend eight units on constant mass and at least eleven early nonleading units (all early coefficients are fractional, hence not leading). A zeroed branch beneath a chain spends at least eight outer units, leaving at most three for the zero-constant subtree, whose total support is <=8. Both cases are impossible.

For a positive branch beneath a chain, let b,k,x,y,u,v be as in §17.28 with x+y<=11-b, 1<=k<=b, u v+k>=8 even. The necessary early bound of that section initially requires H(x,u)+H(y,v)>=11. Exact H-table enumeration through budget eleven yields, up to orientation, exactly these three possibilities:
```
b,k,x,y,u,v,H(x,u),H(y,v),total constant tokens
1,1,3,7,3,3,1,16,10
2,2,2,7,2,3,1,16,8
2,2,3,6,3,2,1,16,8
```
For reference, the replay iterates b=1..9, x=1..10-b, y=x..11-b-x, all positive u<=2^x,v<=2^y with attainable H states, and k=1..b; discard nonmatching total count/parity and early bound. The computed states are exactly those displayed, with child support bounds 2 and32 respectively. This includes slack budgets.

We prove that neither factor constant in any of these rows is a pure power of three. With two uncollected tokens the parity of canonical digit mass is even, so it cannot be a power of three. With three uncollected tokens, a pure power of three requires all three tokens to have identical denominator exponents: reducing the mass from three to one requires exactly one ternary carry. In the total-eight-token rows there are no carries in the entire constant, so each exponent occurs precisely twice in the canonical multiset. A triple of equal exponents in either child would make some exponent of their product-token multiset occur at least three times (one triple for every opposite token); the product multiset is part of the entire constant before adding the k chain tokens, contradiction.

In the total-ten-token row the complete constant multiset is obtained from the canonical eight-token list by one inverse ternary carry. Each exponent has multiplicity at most five, and at most one exponent has multiplicity at least three: splitting one token replaces it by three at the next larger denominator exponent. If a child with three tokens were a pure power of three, its product multiset with the other three-token child would either contain an exponent of multiplicity at least six (if that opposite list contains a repetition), or contain three distinct exponents each with multiplicity at least three (if the opposite exponents are distinct). Neither can fit into the full ten-token multiset, even before retaining the outer token. This proves the claim for every possible token partition, rather than just some sample constants.

Now use lambda=1/27 in the coefficient-sensitive early-support lemma. Because neither constant is a pure power of three, neither child can supply an exclusive early term: dividing 1/27 by the opposite constant would leave a non-three prime in the denominator. Every occupied early exponent must occur in both children, so their shared cardinality is at most min(1,16)=1, contradicting the necessary at least eleven. This closes the remaining high-mass row at budget eleven and shows why even a large unconditional H envelope is insufficient without tracking prime divisibility at individual coefficients.

**Matched controls and scope.** Independent exact bounded-state enumeration confirms the first/second/third states above and the three budget/token rows from the H recurrence. Separately test the two-child mask upper bound using coefficients/positive constants in (1/27)Z intersect [0,1], eight independent early slots and 6,561 deterministic fixtures over all 27 choices of each positive constant and nine coefficient patterns. Group occupied output slots by their exact coefficient (denominator 729); compare each count to the exclusive-mask bound, computing localized division via reduced denominators. All 51,663 coefficient-group checks satisfy the bound, and 49,178 give a sharper bound than the unconditional sum of child capacities. These checks establish consistency only; the general divisibility/packing and eight-token multiplicity arguments prove the exclusion without restricting exponents. The remaining TWO necessary rows at budget36 are
```
(23,7,6,3,5,20,223)
(23,8,5,3,5,26,191).
```
The 37-term universal endpoint remains unchanged until both are closed. No fixed-exponent test.




17.44. Effective degree-one auxiliary stability and full defect-closure self-similarity (24 December 2026).

**Overlap and primary-literature audit at 65a425be543e9296f94a74307e58e53d977f2e79.** Checked THEORY.md, integer-complexity index, canonical §§17.22–25,36–40, ordinary §§13,15,18–19, fixed-defect rank shells, ranked-residue-window-counting, canonical digit map and weighted normal form. The existing auxiliary §17.40 proves the full well-order but explicitly leaves closure self-similarity open. Altman [1310.2894](https://arxiv.org/abs/1310.2894) proves ordinary defect well-ordering; Altman–Arias de Reyna [2111.00671v6](https://arxiv.org/html/2111.00671v6), Theorems 1.8, 1.11, 1.15 and 1.18, establish ordinary ternary self-similarity, expression closure, stable closure and degree-one stability. Those results are published for ordinary literal-one complexity. The following is a separately proved binary analogue for the auxiliary successor/multiplication grade used in our exact support envelope. It yields a direct effective cutoff and the complete closure shift identity, not another proof of the published ordinary results or of a dyadic complexity conjecture.

Use ell(n) charging one per successor and zero per product/one, ell_st(n)=min_j(ell(2^j n)-j), d_st(n)=ell_st(n)-log_2 n, c=log_2(4/3). Radial stability is attained with effective cutoff by §17.25; ell_st(2^j n)=ell_st(n)+j for j>=0, and stable grades add subadditively under multiplication by taking stabilizing shifts independently.

**Effective degree-one lower bound.** For every pair of positive integers a,b there is a computable K such that for all k>=K,
```
ell_st(ab)+k+1 <= ell_st(b(a*2^k+1)) <= ell_st(a)+ell_st(b)+k+1.
```
In particular when ell_st(ab)=ell_st(a)+ell_st(b) these bounds coincide exactly. This includes a=1 and arbitrary b, so
```
ell_st(b(2^k+1))=ell_st(b)+k+1
```
for all sufficiently large k, with no stability assumption on the initial b. If a and b are already stable and the stable product cost is additive, then the equality holds for the ordinary grade too and for every radial shift of the resulting number.

The upper inequality holds as soon as k reaches a's stabilizing shift: construct a*2^k+1 by one successor from its stable optimum, multiply by a stabilizing multiple of b, then subtract that exterior shift in the stable grade. For the lower bound, strip exterior factors from b: b=2^r b_0 with b_0 odd, and work with n=b_0(a*2^k+1), which is odd for k>=1. Stable costs and all claims change by exactly r upon restoring b. Set
```
D=d_st(a)+d_st(b)+1,
Q=floor(D/c), U=U(Q) as in §17.25,
C_0=2^Q-1,
B_0=floor(log_2 b_0), A_0=floor(log_2(a b_0)),
E_0=U+B_0, C_1=U+A_0+C_0+E_0.
```
For example a valid k cutoff is the maximum of 1, the stabilizing shift of a, and
```
1+max(B_0, Q E_0+C_0, C_0+E_0+max(C_1+Q,U+B_0+1)).
```
This intentionally conservative cutoff is only a theorem of the auxiliary grade. The constants Q and the stabilizing shifts can be computed with the exact integer comparisons of §17.25. No claims of practical optimality for this cutoff are made.

**Proof by a separated binary block and one dominant slot.** Choose a stable-optimal representation of some radial multiple of n; its defect is <=D by the upper inequality, since log_2 n = log_2(a b_0)+k+log_2(1+1/(a 2^k)). Express it as a product-region forest of at most Q corrected nodes by §17.23. Strip its top exterior binary power as in §17.25, giving M=2^h n with h<=U, and a supplied grade J_M whose defect is exactly d_st(n). In particular J_M-h=ell_st(n). The remaining forest has nonnegative phase exponents e_v and expands into at most 2^Q raw binary tokens, including the full-ideal token at S=sum e_v. Every ancestor-path ideal is also present. Every initial token is an ancestor of a final binary digit (carrying merges two tokens into one), at most C_0 positions higher: each carry decreases the total token count.

At k>B_0 the two blocks 2^h b_0 and 2^(h+k) a b_0 in M have disjoint binary supports. Every raw token exponent must therefore either be at most E_0 (if it becomes a low digit) or at least k-C_0 (if it becomes a high one). In particular every path-ideal token has this dichotomy. If all path tokens were low, each e_v<=E_0 and the full-ideal token S<=Q E_0; all raw tokens are no higher than it. But at least one final high token has position >=k and hence an ancestor raw token >=k-C_0, contradicting k>Q E_0+C_0. Thus there is a high path token. Choose the first vertex v on such a path for which the path becomes high; the preceding path sum is low (or zero). Its exponent e satisfies
```
e>=k-C_0-E_0,     sum_(w!=v)e_w <= C_1,
```
since S is no larger than the highest actual bit position h+k+A_0. This is a single dominant slot, with all other phase exponents bounded independently of k; no probabilistic separation hypothesis is used.

The raw forest expression is multiaffine in 2^e and may be written
```
M=2^e A+B,      A,B positive integers.
```
All raw tokens not using e have exponent <=C_1, so B<=2^(Q+C_1). Also the low block 2^h b_0 is <2^(U+B_0+1). The cutoff guarantees min(e,k)>max(Q+C_1,U+B_0+1). Compare the two expressions for M modulo 2^min(e,k); both lower terms lie in its nonnegative residue interval, hence
```
B=2^h b_0,      A=2^(h+k-e) a b_0.
```
The second identity follows by subtraction. The exponent h+k-e may be negative but the displayed A is a positive integer; A and a b_0 belong to the same radial binary orbit, so ell_st(A)=ell_st(a b_0)+h+k-e.

Let L be the number of vertices on the ancestor path to v, including v. The coefficient A of 2^e in the forest ideal expansion has a supplied expression with exactly J_M-e-L successors: force the inclusion of every vertex on that path, dropping its corrected +1, retain every other subtree/correction and every other binary phase, and remove the variable factor 2^e itself. In arithmetic expression language this replaces the L path corrections by their leading operands and leaves a product forest of all off-path corrected subtrees times the fixed binary powers on the path. Every off-path corrected operand is unchanged, as the selected vertices are an ancestor-closed ideal. Consequently
```
J_M >= e+L+ell_st(A) = ell_st(a b_0)+h+k+L.
```
As L>=1, subtracting h proves the stable lower bound for n. Restore b's exterior power 2^r to get the claimed bound for b. When the upper and lower costs agree and a,b are stable, the same upper expression costs exactly the stable grade without any initial shift of b; ordinary complexity equals that grade. Stability of the product then gives all further radial shifts. This proof uses the exact forest and bounded-carry state already established, not a transfer from the ordinary ternary degree-one theorem.

**Exact stable closure and derivative identity.** Let E={d(n):n>=1} and E_st={d_st(n):n>=1}. The following complete analogue of the ordinary stable closure theorem holds:
```
closure(E)=closure(E_st)=E_st+Z_(>=0)=E+Z_(>=0),
(closure(E))'=closure(E)+1,
(closure(E))^(j)=closure(E)+j     for every finite j>=0.
```
Here prime denotes the topological derived set in R, not a number-theoretic prime. Moreover the common closure is precisely the set of supplied expression defects.

First prove the upper containment and the stronger shift restriction on accumulation points. For any convergent sequence of distinct actual auxiliary defects in a bounded cap, choose optimal normalized product-region shapes, q<=Q fixed after subselection, ignore the exterior binary phase (it does not change the defect), and take each internal exponent along a further subsequence either fixed or tending to infinity. There are finitely many shapes and slots. At least one internal exponent diverges, because otherwise the supplied defect would be eventually constant. Its corrected operand and every corrected ancestor's operand diverge, so each corresponding charge 1-log_2(1+1/E_v) tends to one. Let L>=1 count this ancestor-closed set of divergent-operand vertices, not just the vertices with divergent exponents. Every remaining corrected vertex has a completely fixed subtree. The sum of its charges over all remaining vertices is the supplied defect of the product of the remaining maximal corrected subtrees: their descendants are included exactly once and their fixed operands and costs are unchanged. If no remaining vertices, take the unit expression of cost zero. Thus the limit is L plus the supplied defect of a finite expression. Every supplied defect equals a stable defect plus a nonnegative integer, since its supplied successor count minus the attained stable grade is a nonnegative integer. The same is true of every actual defect. Therefore
```
closure(E) subset E_st+Z_(>=0),
(closure(E))' subset E_st+Z_(>=1).
```
For the derivative, one may use a sequence of distinct points of E approaching any accumulation point of its closure, since E is dense there. The argument for a closure point which is already in E requires only the actual-to-stable integer difference.

Conversely fix any stable defect d_st(b). The effective degree-one result with a=1 constructs, for all sufficiently large k, actual stable defects
```
d_st(b(2^k+1))=d_st(b)+1-log_2(1+2^(-k)).
```
They are distinct and increase to d_st(b)+1. Hence E_st+1 is contained in the derived set of its closure. A derived set is closed, so closure(E_st)+1 is contained there as well, in particular in closure(E_st). Induction gives E_st+Z_(>=0) subset closure(E_st), and E_st subset E because every stable value is attained at a radial multiple. Combining the containments yields equality of closures and the exact first derivative shift. Translation commutes with taking derived sets, so all finite derivative layers follow. Also E_st subset E subset E_st+Z_(>=0) gives the claimed equality with E+Z_(>=0). Finally every supplied defect is a stable defect plus a nonnegative integer, and conversely choose a stable-optimal expression at an attained radial multiple of b and multiply it by any number of copies of the supplied expression for four with three successors. Each copy contributes defect 3-log_2(4)=1. Thus every stable defect plus arbitrary nonnegative integer is itself a supplied expression defect. This gives the expression-closure equality. It also recovers the two-band derivative computation in §17.38 without its explicit classification, and explains the exact integer rank cuts in §17.40.

**Finite controls.** Independent proper-divisor/successor DP through 524288. For 1<=a,b<=64 with d(ab)<2 and ell(ab)=ell(a)+ell(b), test every k>=1 for which b(a*2^k+1) is within that range. All 12,053 outputs satisfy the claimed upper bound and have ordinary defect <3, hence are stable by §17.37. 11,809 already attain the eventual exact formula on these small k; the 244 exceptions are all at k<=5 (one at a=1,b=35,k=5, n=1155, grade12 vs supplied13). Separately for b<=2048 with d(b)<2 and a=1, all 3,336 controls are stable and 3,300 already attain the eventual formula. These early exceptions are retained: no finite empirical cutoff is asserted. The rigorous effective cutoff above, which is intentionally much more conservative, proves eventual exactness; the shift proof establishes the entire auxiliary closure. The stated quantities are not intrinsic ordinary C(n) or reuse-enabled addition-chain lengths.




17.45. First-interval multiplicity forces the universal 38-term support theorem (24 December 2026).

**Overlap audit at ece2b7b4313a5dc2189189eebaedb48045ca97d3.** Checked THEORY.md, integer-complexity/index.md, arithmetic-trees/index.md, this file §§17.6,17.13,17.21,17.28,17.31,17.33,17.41–43, sparse-digit-chambers-and-cube-rigidity.md, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md and arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md. The monoid test and H,M envelopes are prior results; the new strict extension is to constrain the *actual* complementary intermediate positions and combine the resulting lower support bound with the coefficient-sensitive packing lemma. The two remaining necessary rows of §17.43 are now excluded. Background on ordinary low-defect covers and stable complexity is as in Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671); the finite symbolic exclusion below is separate from that published result. No fixed-target computation or unrestricted weighted transfer.

**Exact interval state tables.** For (p,q;u,v)=(3,5;20,223) or (3,5;26,191), use §17.13's notation R=2187, A_t=a_t/9,B_t=b_t/81 and s the first positive exponent. At s the unique states are (9,9),(9,18), respectively; at 2s they are (8,8),(7,14). Let E be the occupied strictly intermediate exponents in (s,2s), e=|E|. They all have the first state. Let m count ordered pairs of E summing to 3s; m<=e. For any t in (2s,3s), n ordered contributing pairs from {s} union E give residual state L(R-3 n i j). Exact bounded linear equation enumeration gives respectively (9-n,9-n) for 0<=n<=9 and (9-2n,18-4n) for 0<=n<=4. For a nonzero cross contribution with n in those ranges the state is forced, with zero possible only at n=9 in the first pair. A zero-cross index may alternatively be absent. In particular s+r for r in E has n>=2.

At 3s the states are (5-m,32-m) for m=0..5, and (3-2m,33-4m) for m=0,1. Write k for the cross contribution at 4s from ordered pairs linking (s,2s) to (2s,3s), before multiplication by 3 in the coefficient equation. Each r in E contributes i*b_(4s-r)+j*a_(4s-r), where a zero state contributes zero. The fourth-interval necessary states for the ranges needed below are:
```
u=20, m=0..3:
 k=90+18m  -> (2,14)
 k=72+18m  -> (0,39)
 k=252+18m -> (0,12)
u=26, m=0:
 k=144 -> (2,1)
 k=72  -> (0,24)
u=26, m=1:
 k=216 -> (2,1)
 k=144 -> (0,24).
```
The all-zero 4s state is impossible in these ranges; equivalently 729-(i b_3s+j a_3s+I J) is not in the respective monoid of nonzero increments (multiples of 18 or 36). In particular A_4s<=2/9, and k must be positive.

**Two-intermediate lemma for these pairs (no budget condition).** Necessarily e>=2. If e=0, m=k=0 contradicts the fourth table. If E={r}, then m=1 exactly when r=3s/2. Its complementary index 4s-r then equals s+r and there are exactly two earlier cross terms there, so k=126 for u=20 or180 for u=26; neither is in the m=1 fourth table. If m=0, the complement 4s-r cannot equal s+r. The only remaining possible positive cross at this index is 2r=4s-r, which occurs at r=4s/3 and has n=1. Hence k is either zero, the first-state increment (162 or324 in the respective cases, if that zero-cross state is occupied), or the n=1 increment (144 or252). None is in the m=0 fourth table. This proves the lemma using actual index complementarity, whereas the unrestricted monoid can overcount.

**Outer product, spine and zeroed branch.** The reduced numerators 20,26 exceed the maximum 2*8=16 for a positive denominator split 1+2 summing to three, so the Newton-line outer-product exclusion of §17.28 applies. A spine pays constant mass four or six and has at most three or two remaining units at budget seven or eight. It needs s,2s and at least two intermediate nonleading terms, already four, impossible. (All early coefficients are one, but 2s is fractional, and hence all earlier positions are nonleading.)

A zero-constant branch below a chain spends at least the constant mass outside the branch, leaving positive support at most eight for u=20 and four for u=26. In the second case, s,2s,two intermediate positions and a later leading position already require five. For u=20, s,2s,E and the leading index first imply e<=5. Then at s+r for each r in E the contributing count is between 2 and e+1<=6, so every one of the e distinct indices s+r in (2s,3s) has a positive fractional A coefficient. These indices are disjoint from the first interval, 2s and the leading index. Thus 2e+3<=8, which forces e=2 by the two-intermediate lemma. Now m<=2, A_3s=(5-m)/9>0 is fractional, and the eight positive support positions are exhausted by s, the two intermediate indices r,t, 2s, s+r,s+t,3s, and a strictly later leading index. There is no further A coefficient in (2s,3s), and every occupied state there has positive A (the cross count is at most three). Also A_4s=0, since a positive fourth-state coefficient would be fractional and would add a ninth position.

If m=0, neither r nor t is the midpoint and r+t!=3s, so neither complement 4s-r nor 4s-t belongs to {s+r,s+t}. Hence k=0, impossible. If m=1, just one of r,t is the midpoint and r+t!=3s; only the midpoint has an occupied complementary index. Its second-interval cross count is two or three, giving k=126 or108. For A_4s=0 the fourth table requires k=90 or270, contradiction. If m=2, r+t=3s, and the two complements are s+t,s+r. Both cross counts are two or three; thus 216<=k<=252, but zero A_4s requires k=108 or288. This excludes the zero-constant branch as well.

**Positive branch: joint early-support and total-support filtering.** Let b be the outer chain budget, k0 its token count, x,y child budgets and h,l their constant-token counts. As in §17.28, b>=1, 1<=k0<=b, 1<=x<=y, x+y<=budget-b, h,l>=1, and h*l+k0>=mass, with the same parity as mass. The branch constant is less than one since A(0)<1. Its two normalized factors have coefficients <=1 and constants <=1, at least one constant strictly less than one. By §17.43 at least one exclusive early mask is forbidden for lambda=1. Therefore the occupied early count is at most max(H(x,h),H(y,l)), not their sum. Exact enumeration using the recurrences of §§17.21,17.28 yields 40 budget/token rows in each case with positive M states, and the maximum of this early bound is four in both. Consequently 2<=e<=3. Now s,2s and 3s all have positive A coefficient, and the e distinct indices s+r have a forced positive fractional A coefficient (2<=n<=e+1<=4). The leading index is strictly later than 3s. Including the constant gives at least 2e+5>=9 support positions. Require M(x,h) M(y,l)>=9 and max(H(x,h),H(y,l))>=3. The complete necessary lists are, with the last four entries the child M,M,H,H bounds:
```
budget7/mass4: b,k0,x,y,h,l,M1,M2,H1,H2
1,1,1,5,1,3,2,8,1,4
1,1,3,3,1,3,8,2,4,1
1,1,3,3,3,1,2,8,1,4
2,2,1,4,1,2,2,8,1,4
2,2,2,3,2,1,2,8,1,4
3,3,1,3,1,1,2,8,1,4
budget8/mass6:
1,1,1,6,1,5,2,8,1,3
2,2,1,5,1,4,2,8,1,3
2,2,2,4,2,2,2,8,1,4
```
Every branch thus equals (X^r+gamma)H with H(0)=eta>0 and |supp H|<=8. Here r is the binomial exponent, not a necessarily intermediate exponent. Since the binomial has only one positive support index, at least one of the >=3 early positions is exclusive to H, so gamma=1 by the cap-one test. In particular eta<1. The graph of the first-interval support forces the following contradictions independently of the actual token partition.

- r=s: for any z in E, H_z=A_z=1 since z-s<s. Then A_(s+z)>=H_z=1, contrary to the forced second-interval state with n>=2.
- s<r<2s: H_s=1, and r is an occupied intermediate state by positivity. Then A_(s+r)>=1, same contradiction.
- r=2s or3s: H_s=1, forcing A_3s>=1 or A_4s>=1, contradicting the third/fourth table.
- r=s+z for z in E: H_s=1 also forces A_(2s+z)>=1. But at w=2s+z the two ordered cross terms from 2s,z alone contribute I*j+J*i=144 (u=20) or252 (u=26). For A_w=1 we would need a_w=9, yet v*9+3*(I*j+J*i)>2187 in both cases, since 223*9+432=2439 and 191*9+756=2475. As all other terms are nonnegative, the coefficient equation is impossible.
- In the remaining cases r>2s and r is none of 2s,3s,s+z. The shifted positive terms of X^r H have index >3s. The binomial constant shift at r is not one of the mandatory positions. Hence H inherits all the positive coefficients at s,2s,3s,E and s+E; these are at least seven distinct indices. The fractional coefficient H_3s is not the monic leading term. Counting H's constant and its leading position gives at least nine terms, contradicting |supp H|<=8.

These cases include every binomial r>=s, since a positive r<s would contradict the first positive support exponent of A. This excludes both positive branches. Neither an exponent-degree truncation nor a hypothesized realizability of the envelope is needed.

**Exact replay and conclusion.** For reproducibility, iterate n=0..floor(729/(i*j)), a=0..9 and b=0..81 to obtain the second-interval state table, form the increments i*b+j*a and their Boolean-sum closure up to729, then apply the fourth-state equation with m=0..3 (u=20) or0..1 (u=26). The enumerated fourth table and absence of the zero-state cases match the displayed values. Build M,H in increasing b=0..8 with zero states initialized as in §§17.21,17.28, and loop over the ordered budgets and all positive token counts up to2^x,2^y, keeping the parity and mass constraints; the two 40-row sets, max early bounds and the six/three support-filtered rows above are exact. The complement argument closes all of those necessary cases with no computational search over exponents. This discharges the final two rows of §17.43 and thus all budget-36 fractional splits in the §17.33 screen. The induction of §17.6, with the previous budget-35 proof of §17.28, now gives

```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=37.
```

In particular **every monic unit-coefficient polynomial with at most 38 terms** has its exact ordinary and stable asymptotic complexity intercept determined by the support recurrence under the sufficiently dilated evaluation hypotheses of §13. Any strict improvement requires R_direct>=38, G_st>=37 and at least 39 terms. This is a universal symbolic statement for that support-size range, not a new numerical endpoint or an assertion of unrestricted support equality. The next open step is the budget-37 fractional-split screen.



17.46. Exact low-cardinality interval arrangement screen and joint partial-support prices (24 December 2026).

**Overlap audit at ba37fae338a8ea43e6b047d93484a2bab0b91728.** Checked THEORY.md, integer-complexity/index.md, canonical §§17.13,17.21,17.28,17.31,17.33,17.41–45, sparse-digit-chambers-and-cube-rigidity.md, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, the canonical ternary digit map and weighted normal form. §17.13 uses an unrestricted additive monoid for the fourth-interval cross sum; §17.45 improves it by actual complementarity in the final two budget-36 cases, and §17.31 gives an exact joint token/support envelope. The new result turns these into a uniform, finite *exact interval geometry* screen at any specified early cardinality cap, with a stronger partial support/digit-mass bound. It does not purport to complete the next budget screen or to decide full polynomial realizability. Hyperplane arrangement methods are standard (Stanley, [Introduction to Hyperplane Arrangements](https://sites.math.duke.edu/~ezra/PCMI2004/stanley.jcp.pdf)); the affine forms, complement screen and partial coefficient-state interface below are the specific independently derived synthesis.

**Scale-free input.** Use the notation of §17.13: A(0)=u/P,B(0)=v/Q, P=3^p,Q=3^q,R=PQ/3, positive coefficient states (a_t,b_t) with 0<=a_t<=P/3,0<=b_t<=Q/3, and L(z) the bounded nonnegative integer solutions to v*a+u*b=z. Assume L(R)={(i,j)} with i,j>0 and L(R-3ij)={(I,J)}. All occupied indices in [s,2s) share the first state. Fix the number e of strictly intermediate occupied indices. Normalize by s and order these indices as
```
x_0=1 < x_1 < ... < x_e <2.
```
For a real number y put n(y)=number of ordered pairs (a,b) with 0<=a,b<=e and x_a+x_b=y. Define three data:
```
m=n(3)
n_i=n(4-x_i), i=1..e
O=multiset of n(y) for distinct y in (2,3) of the form x_a+x_b
  not equal to any 4-x_i.
```
All n_i may be zero, whereas O contains positive integers only. The tuple (m,(n_i),O) will be called the interval incidence signature. Equal complements are impossible because the x_i are distinct. The pair count is ordered: diagonal terms count once and off-diagonal twice. In particular m<=e, but the full signature retains strictly more information than m.

**Finite arrangement theorem.** Take all affine forms x_a+x_b (0<=a<=b<=e), 4-x_i (1<=i<=e), and constants 2,3. Form their pairwise equality hyperplanes with nonzero normal, together with x_i=1, x_i=2 and x_i=x_(i-1) where distinct as affine equations. Restrict to the closed ordered simplex 1<=x_1<=...<=x_e<=2, retaining only points satisfying the strict input order. On each relatively open face of this finite arrangement, all pair-sum coincidences, counts, complements and their membership in (2,3) are fixed. Thus the interval incidence signature is constant. This includes lower-dimensional faces giving exact arithmetic coincidences; sampling full-dimensional generic chambers alone would be incorrect.

There is a direct finite **integer** replay without a polynomial degree cutoff. Normalize each hyperplane to a primitive integer equation by dividing the gcd of all coefficients including its constant, and optionally identify opposite signs. For e>=1 let D0 be the least common multiple of the absolute nonzero determinants of e-by-e matrices of hyperplane normals. Include the boundary hyperplanes so all vertices of the closed simplex subdivision are intersections of e independent hyperplanes. By Cramer's rule every vertex has coordinates in (1/D0)Z. Every nonempty face of dimension d (0<=d<=e) has d+1 affinely independent vertices in its closure, whose barycenter is in its relative interior: a proper supporting hyperplane containing their barycenter would contain all of them, contradicting their affine span. Therefore at least one sample for each face lies in (1/D)Z^e, where
```
D=D0*lcm(1,2,...,e+1).
```
Enumerate 1<x_1<...<x_e<2 on this grid and deduplicate signatures; e=0 uses the single empty list. This is complete and exact for the arrangement data. It is *not* a restriction on the possible original exponents: any original real or integer exponent pattern has a signature from the grid, and conversely every grid signature has a positive integral exponent witness after common multiplication by D. Instead of the grid one can use rational face enumeration with barycenters. The finite grid may become large with e; no polynomial complexity in e is claimed.

**Exact four-interval screening with a cardinality cap.** At a given signature, each y in (2,3) has state in
```
S_n=L(R-3n*i*j)                         if n>0,
S_0={(0,0)} union L(R)                  if n=0.
```
This follows because every contributing positive pair below 3s occurs in [s,2s). Negative residuals have empty L. For each entry of O, require S_n nonempty; these forced-interior positions do not contribute to the fourth interval. For each complement i choose one state (c_i,d_i) in S_(n_i). At 3s the cross sum is i*J+j*I+m*i*j, so choose (a,b) in L(R-3*cross), also allowing the zero state iff cross=0. At 4s the cross sum is
```
i*b+j*a+I*J+sum_(r=1)^e (i*d_r+j*c_r).
```
Require a corresponding state in L(R-3*cross4), or zero if cross4=0. Each first-interval complement occurs once in this sum, and its chosen coefficient uses its actual pair multiplicity, unlike an arbitrary monoid increment. The two endpoints, the 2s diagonal and every other complementary pair have all been accounted for. No remaining positive pair at 4s can have smaller member outside (s,2s) unless it is one of the endpoints or the diagonal. Entries of O and complement states are at distinct indices, so no coefficient is counted twice.

If no signature for e<=Emax passes these finite linear equations, no realization with at most Emax intermediate occupied exponents is possible, with no bound on the polynomial degree or actual exponent gaps. Conversely passing means only that this restricted interval system is compatible with an actual first-interval pattern and a choice of states at the specified indices. We have not tested 5s, arbitrary later sums, outer-product geometry or a formula cost. If the initial rows are not unique or either initial component vanishes, this screen does not apply without generalizing its signature states. It is safe to skip such rows.

Implementation:
```
for e=0..Emax:
  for signature (m,n_list,O) in precomputed(e):
    if any L(R-3*n*i*j) empty for n in O: continue
    K={0}
    for n in n_list:
      K={k+i*d+j*c for k in K and (c,d) in S_n}
      discard k>R/3  # nonnegative remaining cross contributions
    for (a,b) in third_states(m):
      for k in K:
        if fourth_states(i*b+j*a+I*J+k) nonempty: keep
reject if no keep
```
This is a bounded exact replacement for the fourth-interval monoid test when a structural early-count cap is available. Without such a cap, it supplies a lower bound on the necessary first-interval cardinality rather than an unconditional exclusion.

**Partial support and digit-mass frontier.** To combine with §§17.21,17.28,17.31, keep the full selected state choices at the complement and O positions (or Pareto-compress their contributions). Together with e+1 copies of (i,j), the state (I,J), the selected 3s state and selected 4s state, these are all at distinct known positive indices. Count A and B nonzero coefficients separately and sum their independent canonical ternary digit masses (mass of numerator state a or b equals that of its coefficient because the denominators are pure ternary powers). Include the positive constant as one support position, but track its canonical mass separately. If A's 4s coefficient is nonzero and fractional, or it is zero and A's 3s coefficient is nonzero and fractional, then A must have a strictly later monic leading coefficient not counted in the selected states; add one support position and one positive digit token. The same holds for B. Also add such a position/token if all known positive coefficients of the corresponding polynomial are fractional (its leading coefficient cannot be any of them). This last condition is used only when at least one known coefficient is nonzero. Otherwise do not increment on the basis of unknown ordering.

Thus for each passing state choice retain lower bounds (M_A,M_B,w_A,w_B) on total support cardinalities and positive digit masses. A necessary budget test is that for each factor some J_b(D,t) from §17.31 has J_b(D,t)>=M_factor and t>=w0 with correct constant parity, and D-t>=w_factor. Do **not** enforce parity against w_factor, since more positive coefficients unknown to the interval can increase the canonical mass. One may keep jointly nondominated lower-bound vectors across all passing signature choices and test both child budgets against the same choice. This strengthens separate minimized support/mass tests: different choices may minimize different coordinates. Passing is again only a necessary budget condition; we do not claim that free coefficient-token envelopes attain a prescribed exponent pattern.

**Exact e<=2 replay.** The primitive arrangement generator above yields:
```
e   hyperplanes   grid D   ordered strict samples   signatures
0       0             1                1                 1
1       4            12               11                 4
2      15          1080           581581                22
```
For e=2 the signature triples (m,n_list,O), with O sorted, are
```
0 00 1223     0 00 11222     0 01 1222     1 02 122
0 00 1222     0 21 22        2 22 1        0 12 122
0 00 122      0 01 223       0 12 23       1 23 2
0 21 122      0 00 223       0 10 1222     1 12 22
0 10 122      2 32 (empty)   0 10 22       0 00 23
1 20 2        0 00 22
```
Here a string of digits lists individual multiplicities; e=1 has (0,0,12),(0,1,2),(1,2,empty),(0,0,2), and e=0 has m=0 and empty lists. To reproduce the grid loop, include all unordered pair-sum forms and complements plus constants 2,3, generate all distinct signed primitive equality normals including simplex boundaries, take the least common multiple of the nonzero e-minors and multiply by 2 or6. At each integer tuple D<x_1<...<x_e<2D, build a histogram of x_a+x_b including x_0=D, read the count at 3D, counts at 4D-x_i and sorted positive other counts in (2D,3D). This exact enumeration is a finite replay of the arrangement theorem rather than extrapolation from small exponent examples.

In all denominator pairs 2<=p<=4,p<=q<=5 with u,v positive below their powers, coprime to three and u/P+v/Q>=1, compare all rows whose first and second states are unique and first state has two positive components. There are 826 such oriented rows. The previous unrestricted fourth monoid with m<=2 retains 264; the exact e<=2 signature screen retains 244. Counts by denominator pair (base,old,new):
```
2,2:6,6,6    2,3:16,0,0    2,4:12,8,6    2,5:56,13,9
3,3:20,18,18 3,4:68,9,6    3,5:189,24,16
4,4:126,56,56              4,5:333,130,127
```
The 20 strict new rejects have no realization with e<=2, not necessarily no realization at all. Some were already excluded by stronger pair-specific arguments, but the new uniform criterion applies without those arguments.

For the earlier two actual residual pairs in §17.45, the screen shows (3,5;26,191) needs e>=3, sharpening that section's general e>=2 necessity; (3,5;20,223) with e<=2 has exactly one possible selected state pattern, with signature m=1,n_list=(1,2),O=(2,2). It forces A_3s=4/9,A_4s=0, while B_4s is positive and fractional. Counting partial coefficients as above yields M_A>=11,M_B>=12,w_A>=23,w_B>=26. In particular the old cap-eight zeroed-branch case is ruled out by a direct state-count lower bound, and the structural budget proof of §17.45 remains valid also for e=3. For (3,5;10,233) the e<=2 screen is empty, as expected, while (3,5;11,232) retains possible early patterns but every retained choice requires at least eight A support positions. These are complementary exact tests for future larger-budget screens. The universal **38-term** theorem remains the proved endpoint; the full budget-37 screen is still open. No fixed-target computation or unconditional weighted transfer.




17.47. Exact auxiliary polynomial-ray intercepts, uniform radial profiles, and support lower bounds (24 December 2026).

**Overlap and primary-literature audit at d9e73e73b9b87e607f97bfeb3e006efb254ff6bb.** Checked THEORY.md, both topical indexes, §§10–15 (ordinary ternary polynomial model, weak/direct support and signed rays), §§17.22–25,36–40,44 (auxiliary forest, stabilization, rank and degree-one theorem), fixed-defect rank shells, ranked-residue windows, sparse-digit chambers, canonical ternary digit map, and weighted normal-form README's weighted polynomial-ray geometry. Ordinary low-defect polynomial and stability theorems are established in Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671); our ordinary polynomial atlas and the weighted declared-menu version are prior repository results. For the auxiliary successor/multiplication grade, §17.44 proves an effective degree-one result and closure self-similarity, but does not identify the intercept on every fixed nonnegative polynomial ray and its entire radial profile. The new theorem is that exact binary auxiliary analogue, with an explicit finite symbolic catalogue and a support-sensitive lower bound linked to the existing weak support recurrence. This is not an ordinary C(n) theorem under powers of two.

**Theorem.** Use the same auxiliary grade ell(n), stable grade ell_st(n) and c=log_2(4/3). For every nonnegative integer-coefficient polynomial P(X)=sum_{i=0}^d a_i X^i, d>=1, a_d>0 and a_0>0, there is a computable integer K and a finite table of integer intercepts gamma_h (or infinity for absent states) such that, for every k>=K and every j>=0,
```
ell(2^j P(2^k)) = d*k+j+min_(0<=h<=min(U,j+r)) gamma_h,
ell_st(P(2^k)) = d*k+min_(0<=h<=U) gamma_h,
r=v_2(a_0).
```
Here U is the bound in §17.25 for a defect cap determined from P as below. In particular the first radial stabilization shift of P(2^k) is **eventually constant in k**, equal to max(0,min{h:gamma_h=min gamma}-r). If P has a factor X^s, first remove it and restore the radial multiplier 2^(sk); the formula gives the corresponding eventual exact intercept (indeed the radial threshold is then reached for large k when s>0). Constant polynomials reduce to the existing radial stability theorem. All these statements are for positive numerical evaluations and a fixed input polynomial, not arbitrary varying coefficient/exponent sequences.

**Finite bounds and normal form.** Choose an integer B for which the supplied grade at P(2^k) is at most d*k+B uniformly in k>=1. For instance B=ell(a_d)+sum_{i<d} a_i via Horner evaluation using multiplication by 2^k and repeated successors, with zero coefficients skipped. Any proved cheaper uniform expression may replace this B. For every radial shift j, the ordinary optimum then has defect at most B-log_2(a_d), by P(2^k)>=a_d*2^(dk). Let
```
Q=floor((B-log_2 a_d)/c),
U=U(Q) from §17.25,
C0=2^Q-1,
A=max_(a_i>0) floor(log_2 a_i),
E=r+C0+U+A.
```
Q can be computed without floating point: the admissible nonnegative q satisfy 4^q*a_d<=3^q*2^B. The finite bounds may be very large; the theorem does not promise efficient enumeration.

Take an optimal expression of 2^j P(2^k). By §17.23 it has a product-region forest with q<=Q corrected vertices (positive-charge successors), a nonnegative exterior phase and nonnegative internal phase exponents e_v. Strip its exterior binary factor, leaving value M with v_2(M)=h<=U by §17.25. For k>r the valuation of P(2^k) is exactly r, so
```
M=2^(h-r) P(2^k),     exterior phase=j+r-h>=0.
```
The remaining supplied grade is sum_v e_v+q. There is one raw token for each ancestor-closed ideal of the forest, with binary exponent sum_(v in ideal) e_v; at least the empty ideal, every ancestor path, and the full ideal occur. The token count is <=2^Q and every raw token moves upward at most C0 positions in binary carrying, since each merge reduces the total count by one and leaves no token unaccounted for.

For k>A+r+1 the binary digit blocks of the a_i*2^(ik+h-r) are disjoint (the lowest block is integral, and others start at nonnegative exponents); each final digit lies within some interval [i*k-r,i*k+U+A] for i in supp P. Thus each path-ideal raw exponent is i*k+beta for some i in supp P and -r-C0<=beta<=U+A. The empty path uses i=0,beta=0. Subtracting the parent path from the child path shows
```
e_v=lambda_v*k+c_v,   lambda_v integer in [-d,d], |c_v|<=E.
```
For k>E, nonnegative e_v forces lambda_v>=0, and if lambda_v=0 then c_v>=0. This is a uniform finite list of possible affine phases, independent of the radial shift j and of the size of k. It derives from actual binary carries, not a conjectured polynomial formula.

**Exact symbolic table and cutoff.** Enumerate all rooted forests of q<=Q corrected vertices, and all assignments
```
0<=lambda_v<=d, -E<=c_v<=E,
c_v>=0 when lambda_v=0.
```
Represent its normalized expression as the dyadic-rational polynomial
```
F(X)=sum_(I ancestor-closed) 2^(sum_(v in I)c_v) X^(sum_(v in I)lambda_v).
```
For each h=0..U test the exact polynomial identity F(X)=2^(h-r)P(X). Nonmatching templates cannot evaluate equally for all sufficiently large k: clear a common denominator in each nonzero difference and use the elementary polynomial root bound |x|<=1+max(abs(nonleading coefficient))/abs(leading coefficient). The maximum of these finitely many bounds gives a computable K (also require 2^K above all of them and K>max(E,A+r+1)). Equivalently take a larger bound 1+max absolute integer coefficient after denominator clearing. In an identity the full ideal has maximal degree=sum lambda_v because coefficients are positive, so necessarily sum lambda_v=d. Use the full finite assignment list to compute the nonidentity root cutoff; for computing the table itself only total lambda=d can match. For a matching identity store
```
gamma_h = min (sum c_v+q+r-h)
```
over all such forests/assignments. If desired require actual corrected operands>=2; even allowing operand=1 is safe for the upper bound because the supplied grade still charges its successor exactly once, and all true optima are retained. Every phase e_v is nonnegative for k>E.

For a matching h with h<=j+r the expression evaluated at 2^k supplies M, and multiplying by 2^(j+r-h) supplies the target with grade d*k+j+(sum c_v+q+r-h). Conversely every optimum for k>=K and every j has the proved affine phases and one of the polynomial identities, because nonidentities no longer evaluate equally. Its intercept is therefore in the indicated minimum. This proves the exact ordinary formula uniformly in all j, not just after a separate limiting argument for each j. Taking the attained stable minimum over j gives the stable formula; the smallest h attaining that minimum yields the claimed shift threshold. In particular the profile of grade drops over j is a finite prefix-minimum function with no dependence on k beyond the effective cutoff. This extends §17.44 beyond two blocks even when the stable product cost is not additive.

**Leading-coefficient and support lower bound.** Use R_weak(S) and R_direct(S) of §11, for normalized support sets S containing zero: the weak recurrence permits all Minkowski-sum factorizations, the direct recurrence only injective sums. Equivalently R_weak is the smallest number of vertices of a positive-integer-weighted forest whose ancestor-ideal weight sums have support S without imposing distinctness; R_direct additionally requires distinct ideal sums. To prove equivalence, a single root gives {0} union (lambda+support of its children forest) and a forest product gives the Minkowski sum. Minimize these operations recursively; conversely each recurrence step builds the corresponding forest, with the singleton as empty forest. All nonempty shifts are positive because the support is normalized and finite. In particular R_weak>=ceil(log_2 |S|).

In any matching catalogue identity let Lset be the ancestor closure of vertices with lambda_v>0, and let t=|Lset|. The degree support is the ideal-sum support on the induced forest of positive-lambda vertices, assigning a vertex its nearest positive-lambda ancestor when present. Indeed the restriction of every original ideal is an ideal there; every ideal there extends to the original by adjoining its ancestors, with the same degree. Therefore t>=number of positive-lambda vertices>=R_weak(supp P). To obtain the leading coefficient force every vertex of Lset to be included. All remaining vertices have lambda=0, form fixed off-path corrected subtrees, and their expression gives a positive integer Z of supplied grade sum_(v outside Lset)c_v+q-t, since those c_v are nonnegative. Comparing leading coefficients gives
```
2^(sum_(v in Lset)c_v)*Z = 2^(h-r)*a_d.
```
Even if the displayed scaling has negative exponent, Z and a_d are positive integers on the same radial binary orbit; stable grades differ by precisely the integer power relating them. Thus
```
ell_st(a_d)+h-r-sum_(v in Lset)c_v
 =ell_st(Z) <= sum_(v outside Lset)c_v+q-t.
```
Rearrange to obtain the promised sharp structural lower bound
```
gamma_h >= ell_st(a_d)+t >= ell_st(a_d)+R_weak(supp P).
```
The cutoff formula therefore yields, uniformly in j>=0,
```
ell(2^j P(2^k)) >= d*k+j+ell_st(a_d)+R_weak(supp P)
                                      (k sufficiently large).
```
This uses the actual long-slot support and the leading coefficient's stable grade, not just the digit count or real growth estimate. In particular for P=a*P_S with unit-coefficient polynomial P_S and scalar a>=1, the direct forest construction gives the stable upper bound ell_st(a)+d*k+R_direct(S). If R_weak(S)=R_direct(S) (e.g. the progression-free class of §11), the bounds coincide; if a is stable, the ordinary grade and all radial shifts coincide as well. For a=1 this reproduces the weak/direct support sandwich in the *auxiliary* binary-ray setting. No inference of ordinary literal-one complexity from this auxiliary grade is intended.

**Signed boundary.** If a fixed integer polynomial has positive leading coefficient but any negative coefficient, the auxiliary stable defect along P(2^k) tends to infinity at least logarithmically in k. To see this take base B0=2^k larger than twice the maximum absolute coefficient plus two; normalize the signed coefficient digits by processing from low to high, with incoming carry always 0 or -1. At any negative coefficient a_i the adjusted integer is negative, leading to a base-B0 digit B0+a_i+carry=B0-c_i where 1<=c_i<=|a_i|+1. Its binary block has at least k-O_P(1) ones (use B0-c_i=(B0-1)-(c_i-1)). The positive leading coefficient ensures no negative terminal carry, for large k. Thus s_2(P(2^k))>=k-O_P(1). The inequality d(n)>=c log_2 s_2(n) of §17.23 passes to stable defects because every binary shift has the same digit sum. This proves the lower divergence c log_2(k-O_P(1)) and rules out a bounded auxiliary affine intercept for signed inputs. The argument is an auxiliary counterpart to the existing ordinary signed polynomial bounds, not a claim of a matching upper rate.

**Exact controls.** Independently computed ell through 524288 by the successor/proper-factor DP. For nine small polynomials enumerate the matching dyadic-coefficient identities using q<=Q, |c_v|<=E, parent-before-child forests and sum lambda=d (safe for the identity catalogue); keep the minimum intercept by h. Here a list gives coefficients in increasing degree, infinity shown as "-":
```
coefficients  B Q   gamma by h=0..U
1,1           1 2   1,1,-
1,0,1         1 2   1,1,-
1,2           2 2   2,2,-
1,4           3 2   3,3,-
1,3           3 3   3,3,4,-,-
3,3           3 3   3,3,-,-,-
3,0,3         3 3   3,3,-,-,-
2,2           2 2   2,2,-
4,0,4         3 2   3,3,-
```
The cheaper B values for common scalar factors use a supplied binomial product rather than the naive Horner bound. For each available k>=1 and radial shift j<=U+1 with value within the DP range, compare the exact numeric grade with the table. All 524 tests matched, including small k well below the deliberately conservative proved cutoff. The table enumeration counts 5,5,5,5,11,21,21,5,5 matching forests/phase assignments respectively, including all parent-before-child labelings and harmless operand-one corrections. These finite controls test the actual symbolic identity and radial minimum calculation; no empirical small-k cutoff is asserted. The general proof covers higher degrees and arbitrary positive integer coefficient patterns, not just these binomials. The auxiliary intercept is relevant to the precise support-envelope loss in §17.22; the ordinary 38-term theorem in §17.45 remains unchanged.





17.48. Quantifier-free auxiliary parameter atlas and exact bounded-defect quasi-polynomial censuses (24 December 2026).

**Overlap and primary-literature audit at 72bc63cafab73d866550ad71c1b98b0f6c529b27.** Checked THEORY.md, both topical indexes, §§12–13 (ordinary ternary token inversion and fixed-overhead chambers), §§17.22–25,39–40,44,47 (auxiliary rank, stabilization and univariate exact ray atlas), fixed-defect-rank-shells.md, ranked-residue-window-counting.md, sparse-digit-chambers-and-cube-rigidity.md, canonical ternary digit map and weighted normal form. The existing ordinary chambers and counting results are not new. Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671) supply the established ordinary ternary low-defect cover and stability framework. Kevin Woods, [Presburger arithmetic, rational generating functions, and quasi-polynomials](https://arxiv.org/abs/1211.0020), proves the general Presburger counting/quasi-polynomial theorem used below. The new result is an exact finite rational-polyhedral atlas for the **auxiliary** successor grade on all parameters of every fixed nonnegative multivariate polynomial evaluation, without a separated-gap condition, and a distinct-value (not parameter-multiplicity) eventual quasi-polynomial census of its entire bounded-defect sublevels. This strictly extends the auxiliary Theta estimates of §17.39 and the univariate eventual atlas of §17.47. No claim of new ordinary Presburger counting theory or dyadic C(n) theorem is made.

**Finite carry programs on affine token exponents.** Suppose a sum of finitely many powers of two is presented as a list of T integer-affine exponent forms L_i(k) in integer parameters k. Allow negative exponents, so the value can be a positive dyadic rational; ordinary nonnegative integer sums are special cases. Each binary carry chooses an equal pair of current exponent forms at the given parameter point and replaces it with one form L+1 (use either form of the pair after imposing their equality). A carry reduces the list size by one. Consequently all possible carry sequences have length at most T-1 and form a finite branching tree depending only on the original list of affine forms. For each terminal sequence impose the affine equalities it used and pairwise distinctness of surviving exponents. Split distinctness by integer strict inequalities and order the terminal exponents by affine comparisons. Every parameter has at least one such terminal path, since repeated binary carrying terminates, and all terminal paths which admit that parameter give the same ordered list of canonical binary digit exponents by uniqueness of the finite binary expansion. This is valid for negative exponents as well, by an overall common power-of-two translation. Thus a finite union of rational polyhedral cells gives the **exact canonical digit exponent list** by affine forms at every integer parameter. It also gives the smallest exponent (binary valuation), largest exponent, comparison with any specified power of two, and equality or ordering between two such sums (compare their ordered lists lexicographically, longer matching-prefix list is larger). This is an elementary, explicit quantifier-free Presburger interface. There is no need to take a limit away from collision hyperplanes or to guess a maximum degree. The same bounded-carry mechanism underlies the earlier ordinary atlas, but here we will use it with the auxiliary forest cost and its uniform valuation bound.

**Auxiliary atlas for arbitrary multivariate evaluations.** Fix a nonzero nonnegative integer polynomial P(X_1,...,X_s) with finite exponent support S in Z_{>=0}^s. Encode a coefficient a_alpha by that many repeated powers, so T=sum_alpha a_alpha is a fixed finite raw token count. (Using its binary digits instead is a harmless optimization.) For k in Z_{>=0}^s write
```
n(k)=P(2^k_1,...,2^k_s),  m(k)=min_(alpha in S) alpha.k,
n0(k)=2^(-m(k))*n(k).
```
Choose a minimum alpha_0 on each of finitely many linear comparison cells. The raw exponents of n0 are alpha.k-alpha_0.k, all nonnegative with some zero. Put M(k)=max of these exponents. Ordered Horner evaluation, multiplying by the successive powers-of-two gaps and inserting the positive integer coefficients by successors, gives a supplied grade <=M(k)+B with B=T-1. Because n0>=2^M, the defect of this expression is <=B, as is the optimal defect for every exterior binary multiple of n0. Thus Q=floor(B/c), U=U(Q) from §17.25 are fixed constants independent of the entire parameter vector. A smaller valid uniform B may be used. The valuation r(k)=v_2(n0(k)) is between zero and T-1: one raw zero-exponent token ends at a surviving exponent at most T-1, so the smallest surviving exponent is at most that. The finite carry programs give r exactly on a finite polyhedral refinement.

Take an ordinary optimum for 2^j n(k), j>=0. As in §17.25 strip the exterior binary phase, leaving a normalized forest of q<=Q corrected vertices with internal root-region exponents e_v>=0 and residual value
```
Z=2^(h-r(k))*n0(k),   0<=h<=U,
outside phase=j+m(k)+r(k)-h>=0.
```
Its supplied grade is sum e_v+q, ignoring the outside phase. Each ancestor-path monomial in the forest expansion is a raw binary token of Z. It contributes to some final digit at displacement between zero and 2^Q-1. That same final digit originates in some original token of 2^(h-r)n0 at displacement between zero and T-1. Consequently every path-sum exponent is
```
(alpha-alpha_0).k + beta,  alpha in S,
-(T-1)-(2^Q-1)<=beta<=U+T-1.
```
For the empty path use alpha=alpha_0,beta=0. Subtract consecutive path sums. Every internal exponent is among the finite affine forms
```
e_v=(alpha-alpha').k+b,  alpha,alpha' in S,
|b|<=D0=U+2*(T-1)+2^Q-1.
```
The bound uses actual token origins and does not require a unique monomial order or any long-gap assumption.

Enumerate every forest q<=Q, every assignment of those affine forms at its vertices, and each residual h=0..U. On each of the r/m cells impose e_v>=0 and the equality
```
sum_(I ancestor-closed) 2^(sum_(v in I)e_v)
 = sum_(alpha in S) a_alpha*2^((alpha-alpha_0).k+h-r).
```
By the carry-program lemma this equality is a finite union of rational polyhedral conditions in k, including exact coincidence faces; no variable appears as a coefficient of another variable. Each matching template supplies a true successor/product expression of the normalized target, whether or not every correction is positive-charge (permitting an operand-one correction does not undercharge its successor). The candidate ordinary grade is the affine function
```
j+m(k)+r(k)-h+q+sum e_v
```
when j+m+r>=h. The candidate stable grade at n(k) itself is m+r-h+q+sum e_v, without the exterior feasibility condition because an arbitrarily large radial shift is permitted. Minimize over matching candidates. Every optimum occurs in the finite list by the path-origin argument, and every admitted candidate supplies an expression (or a valid stable upper bound). The minima are therefore exact. A further refinement by affine comparisons of candidate costs makes the ordinary grade a single affine function on each cell in (k,j), and the stable grade a single affine function on each cell in k. The first stabilizing shift at n(k) is
```
max(0, min{h of a candidate attaining the stable minimum}-m(k)-r(k)),
```
which is likewise piecewise affine after the same finite refinement. This is a **quantifier-free finite rational-polyhedral atlas on the whole nonnegative integer parameter domain**, not merely a generic or sufficiently large region. The list can be very large; the theorem supplies explicit finiteness and exactness, not a practical complexity bound for constructing the full atlas. If all variables except one follow a fixed affine ray, these cell comparisons eventually stabilize, recovering §17.47 and extending it to arbitrary fixed affine parameter rays. It also accounts for monomial factors whose minimum exponent m changes by chamber, instead of assuming a constant valuation offset.

**Distinct-value counting via the literature theorem.** Remove unused variables (each retained coordinate occurs positively in some support monomial). For values n(k)<=2^N, every retained k_i<=N. Exact equality n(k)=n(k') is a quantifier-free polyhedral relation by the carry-program lemma applied to the two original token lists. Consequently the lexicographically first tuple representing a value in a given finite grade/valuation/size filtered family is definable in Presburger arithmetic: require the tuple to pass the predicates and that no smaller passing tuple with the same value exist. For a finite union of fixed polynomial families include a finite type index in the lexicographic order; pad unused coordinates with zero if necessary. Radial shifts can be included as an extra exponent parameter, also bounded by N. No injectivity of polynomial evaluation, and no equivalence of a parameter count with a distinct value count, is used. All predicates of the atlas are Presburger. Woods' theorem on finite fibers gives piecewise quasi-polynomial counting and a rational generating function, hence eventual quasi-polynomial in a single size/grade parameter N. This is an application of his theorem, not a new counting-theory result. The same holds for joint counts with any finitely many grade or shift thresholds as parameters (piecewise quasi-polynomial in the threshold variables on their appropriate regions). Ordinary and stable grade comparisons are affine predicates on the atlas.

**Exact defect comparison by finitely many threshold bits.** The real threshold d(n)<=D is equivalent to n/2^ell(n)>=2^(-D), and the stable version uses ell_st. For a fixed raw-token list the normalized candidate on the left is at most one and has at most T nonzero binary digits. Choose the terminating binary expansion for a dyadic threshold theta=2^(-D); for a nondyadic use its unique nonterminating expansion. If it has at least T+1 nonzero digits, retain its first T+1 occupied positions; otherwise retain all its digits and the fact that it terminates. Comparing the descending candidate bit positions to this finite threshold list decides the inequality **exactly**, not by a numerical truncation: at the first unequal position the larger exponent wins; if the shorter candidate matches every earlier digit, it is smaller than a threshold with a further one. If the threshold terminates and the candidate extends it, the candidate is larger. Full equality is possible only if both complete lists match. The candidate bit exponents minus the grade are affine on the atlas. Thus <= and strict defect caps are both Presburger predicates with finitely many fixed threshold-bit positions. For a rational defect cap D the threshold is a positive algebraic number and this required finite bit data can be computed by exact comparisons (it is dyadic only for integral D). For an arbitrary specified real cap the existence of the finite predicate holds; effectiveness requires giving enough exact threshold-bit/termination information rather than trusting a floating approximation.

**Full auxiliary sublevel census (stronger than just a fixed polynomial).** Fix D>=0 and Q_D=floor(D/c). For ordinary defect <=D the finite forest catalogue §17.23 with q<=Q_D and an exterior phase generates every qualifying n. These are finitely many fixed nonnegative polynomials in the binary phase variables. Their outputs may also include nonqualifying n; filter by the exact grade atlas and threshold predicate. For n<=2^N every exponent variable of such a forest, including the exterior phase, is <=N because the full-ideal monomial is present and positive. Enumerate distinct qualifying values using the lexicographic canonical representative across this finite union. The preceding Presburger argument proves their count is eventually quasi-polynomial in N with rational generating function.

For stable defect <=D, take an attained stable multiple and strip its outer phase to obtain M from a normalized q<=Q_D forest. Its valuation h is at most U(Q_D), and the odd part of the original n is M/2^h. Thus every qualifying n is generated by a finite-type family
```
n=2^(t-h) M,   t>=0,  h=v_2(M)<=U(Q_D).
```
Conversely filter all such candidates by the stable cap, using d_st(n)=d_st(M) and ell_st(n)=ell_st(M)+t-h. Here the grade atlas is only needed for the integral forest value M. Its canonical bits shifted by t-h give the actual target bits exactly, with all resulting exponents nonnegative. The valuation predicate selects h from a fixed finite set. In a fiber n<=2^N, the exterior t<=N and all internal phase variables of M are <=N+U(Q_D), again by its full-ideal term. Equality of the actual target values (including the bounded negative exponent translation) is handled by the same carry programs. Therefore distinct stable qualifying values also have eventually quasi-polynomial counts. Fixing t=0 gives the odd-core counts; for the ordinary count simply require valuation zero. Strict D>0 uses the strict comparison predicate; the strict D=0 count is zero.

Finally one can count distinct actual or stable **defect values** realized by inputs <=2^N, not only distinct n. On the same bounded parameter domain replace numerical equality in the lex representative test by equality of n*2^(-ell(n)) or n*2^(-ell_st(n)), respectively. These are finite binary sums with grade-subtracted affine exponents, so equality is again a quantifier-free carry predicate. Every representative is selected only among qualifying inputs within the size bound (not across unbounded radial orbits). No double counting arises from different n with the same defect.

Apply the already proved sharp Theta ranks of §17.39: for r=floor D, each odd-core count and each distinct-defect count has eventual quasi-polynomial degree exactly r on every residue class, and each all-integer count has degree r+1 there, because the matching upper and lower power bounds hold for all large N, not merely on a subsequence. This includes strict positive integral caps, whose rank is the integer cap, not one less. At D=0 the nonstrict counts are exactly 1 for cores/defects and N+1 for all integers. Thus the earlier growth laws now have an exact structural counting refinement. We do not supply the periods or individual coefficients for arbitrary D here; the proof gives a finite Presburger construction from the explicit atlas and threshold bits, not a claim that their denominators are uniformly small.

**Exact controls and a collision-counting example.** Tested 6,000 bounded signed-exponent token lists (positive dyadic rational values, including negative exponents) by reducing equal pairs, comparing exact integer-scaled values and canonical uniqueness; every result agreed. For six supplied two-parameter polynomials X+Y, 1+X+Y, XY+X, 1+X+X^2, 2X+Y, (1+X)(1+Y), use 0<=k1,k2<=4 and radial shifts 0..3. Run the exact finite affine phase candidate set at each point, compressing its evaluated forests into states (corrected count, integer value, least supplied grade), using products and a root successor per tree. Minimize the predicted grade over all h<=min(U,j+m+r). Independent numerical successor/proper-factor DP through 65536 agrees on all 600 comparisons (71,737 evaluated forest states). This is a replay of the affine-candidate bound and radial minimization, not full materialization of every polyhedral cell. For exact threshold comparisons, 5,000 deterministic bounded token lists with seven rational thresholds 1,1/2,3/4,1/3,3/8,7/19,9/10 gave all 35,000 correct comparisons of normalized binary prefixes to exact rational arithmetic, including both terminating and repeating thresholds. For P=X+Y, with k_i>=0, distinct outputs of grade <=N are exactly the powers 2^a for 1<=a<=N and the two-bit values 2^a+2^b with 0<=a<b<=N-1: the growth lower bound and explicit power product give grade max(a,b)+1, including a=b. Hence the count is N(N+1)/2, not the N^2 possible parameter pairs. All 18 finite distinct-value census checks for N=1..18 matched. General quasi-polynomial degrees and distinct-defect selection follow from the mathematical argument and the cited Woods theorem, not from extrapolating small counts. No new ordinary C(n) endpoint or fixed exponent computation is asserted.





17.49. Budget-37 symbolic screen: generic shape sieve and seven residual numerator pairs (24 December 2026).

**Overlap audit at 012896bf56d1463a623a04167b05e05896ffca85.** Checked THEORY.md, integer-complexity/index.md, canonical §§17.5,9–13,16,18,21,24,28–29,33,41–46, fixed-defect rank shells, ranked-residue windows, sparse-digit/cube rigidity, canonical ternary digit map and weighted normal form. The ordinary low-defect background is Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671); the following finite symbolic numerator/shape exclusions extend our internal §17.45 proof and §17.46's exact interval signature screen. This is **partial progress** toward 39 terms, not a proof of that endpoint. No dyadic numerical target or protected prior certificate is involved.

**Raw replay.** Use the exact constant-cost DP of §17.33 up to E(33)=177147. Include the factor relaxations from already-computed smaller factors, the successor sum and exact other sum splits until the growth lower bound is attained. The bounded sum pruning of §17.33 used 668827 additional pair tests; C(E(33))=33. Orient p<=q, and if p=q use x<=y, require a+x+y=B with x,y>=2, 3p,3q<a, and omit p=1 and p=2,q<=6 by the completed classes. For each u,v prime to three, use the digit-token bounds T(x),T(y) of §17.19, u*3^q+v*3^p>=3^(p+q), N=3^(p+q)-uv<=E(a), the two bounded coefficient equations and chain test of §§17.9–10. Apply the high-addend band of §17.12. This reproduces the §17.33 budget-36 raw/high counts 5413/3521 and gives 8688/5591 for budget37.

For a conservative replay do not apply the older individual low-budget factor exclusions yet. Remove equal complementary constants f+g=1 (binomial replacement in §17.15) and p=3,q=4,u+v=81 (global exclusion §17.20). Then run the interval monoid, early overlap and generalized least-nonmultiple criteria §§17.13,16,29. For lattice rows use the forced prefix through 64, rejecting only an actual empty equation or a certified §17.24 binomial-gap prefix; retain any branch or unclosed prefix. In these two budgets no unclosed lattice rows survive after the two initial global class removals. The counts are:
```
B   raw   high   equal complements   symmetric 3,4   after classes   after interval/lattice   distinct constant pairs
36  5413  3521          572                 398            2551                  74                       17
37  8688  5591          747                 526            4318                 145                       34
```
The 17 pairs at budget36 have exactly the maximum A-child budgets already addressed by §§17.33,41–45; conservative retention of duplicates at smaller budgets explains the difference from that section's filtered row count. At budget37 group surviving rows by (p,q,u,v) and retain the largest x=A budget. Any valid exclusion proved at this budget holds for all smaller x in the group, without needing to assume a monotonic relation between the two factor degrees. The list below supplies all 34 maxima and their outcomes.

**A uniform shape sieve.** For these pairs the first two states are unique with positive A_s and positive fractional A_2s. Let e count the occupied strictly intermediate indices between s and 2s. All e+1 occupied positions in [s,2s) are nonleading. For e<=2 take the exact §17.46 passing signatures and their partial support lower bounds. For e>=3 use a bounded version of the fourth-interval monoid: consider m<=e ordered intermediate pairs at 3s, and allow at most e complement increments at 4s (include zero). Every second-interval contributing count n is <=e+1, since each of the e+1 possible first indices has at most one complement. Thus the increment set is only
```
K_e={0} union {i*d+j*c : (c,d) in L(R-3*n*i*j), 0<=n<=e+1}.
```
Compute its e-fold sumset truncated at R/3. For each possible third state (a,b) from L(R-3*(iJ+jI+mij)) and each k in that sumset test the fourth state (c,d) from L(R-3*(i*b+j*a+IJ+k)), allowing a zero state when the corresponding cross sum vanishes. This is a necessary overcount for e>=3, not exact interval geometry.

For each passing choice take lower support bound
```
e+4
 + e*[every attainable state L(R-3*n*i*j), 2<=n<=e+1,
       has strictly positive fractional A component]
 + [A_3s strictly positive fractional]
 + [A_4s strictly positive fractional].
```
Here "every" ranges over actual states of all nonempty listed rows. The base counts the constant, e+1 early terms, fractional 2s and a later leading term. For each intermediate z, the exponent s+z lies in (2s,3s), distinct for each z; its ordered cross count is between 2 and e+1 so the indicated test forces an additional fractional nonleading A term there. The third/fourth fractional terms likewise are distinct and cannot be the monic leading term. If a selected coefficient is one, we conservatively do not add it. Minimize the lower bound over passing choices; if there are no choices assign infinity. Call the resulting necessary bound S_A(e). Lower support bounds for e<=2 use the exact state choices instead, including their later leading-term rule. All calculations are finite bounded integer rows and require no upper bound on actual exponent gaps.

Let w=s_3(u), the canonical constant mass of A. Apply these bounds to each structural mode at budget x:
- Spine: positive nonleading positions cost at least one each beyond the w constant tokens. Thus support <=x-w+2 and e<=x-w-2 (because s,2s are nonleading).
- Zeroed branch under an outer chain: it spends at least w units supplying the constant after the zeroing shift. The remaining positive support is <=2^(x-w); hence total support <=1+2^(x-w). Such a nontrivial branch requires x-w>=2; a nonbranch spine is already covered.
- Positive branch under a chain: enumerate b>=1, 1<=k0<=b, child budgets x1<=x2 with x1+x2<=x-b, positive token counts h,l with h*l+k0>=w of the same parity as w. Use M,H recurrences of §§17.21–28. Support cap M(x1,h)*M(x2,l). Early cap e<=H(x1,h)+H(x2,l)-1. If A_s=1, at least one exclusive mask is forbidden by §17.43 since branch constant is <1 and each child coefficient is <=1; improve e cap to max(H(x1,h),H(x2,l))-1.
- Outer nonconstant product: the Newton-line test requires both denominator exponents p1,p2>=1 with p1+p2=p, and reduced numerators u1*u2=u with 0<u_i<3^p_i. Enumerate these finite splits and child budgets x1+x2<=x, count h>=s_3(u1), l>=s_3(u2) of corresponding parities. Omit any impossible M states. Require child constant sum >= A_s. Bound early support by the exact two-child mask formula of §17.43, because these constants are now known: exclusive admission for one child iff (A_s)/(opposite constant) is a ternary rational in (0,1]. Equivalently test divisibility by the opposite reduced numerator (prime to three) and the coefficient cap. Again compare S_A(e) with M1*M2.
For each mode keep only if some 0<=e<=early cap and e<=support cap-4 satisfies S_A(e)<=support cap. All retained A_s, A_2s meet the positive/fractional hypotheses above. The recurrences and constant constraints deliberately overcount realizability; rejecting a mode is safe, and passing is never a witness.

**Full table of grouped maxima.** Use S=spine, Z=zeroed branch, P=positive branch beneath chain, O=outer product. No S mode survives; dash means the uniform sieve excludes every mode. Counts in the last column are the retained positive-branch budget/token rows before exact constant partitions (ignore O rows in this count):
```
p,q;u,v       max x   modes   P rows
4,5;80,241       12     P       37
5,6;242,727       8     -        0
3,5;20,223        8     ZP      26
3,5;26,191        9     P       17
3,5;23,151        7     P       19
5,6;241,725       6     -        0
3,5;10,233        6     ZP       1
3,5;11,232        6     ZP      15
3,5;14,187        6     -        0
3,5;22,155        6     P        6
3,5;17,209        6     P        2
3,7;26,2107       6     -        0
3,5;1,242         4     -        0
3,5;2,241         5     ZP       4
3,5;4,235         5     P        1
3,5;5,223         5     P        4
3,5;8,227         5     O        0
4,5;80,163        7     -        0
2,7;7,1667        4     -        0
2,7;7,1669        4     -        0
4,5;64,179        4     -        0
4,5;61,182        5     -        0
4,5;62,181        5     -        0
4,5;65,178        5     -        0
4,5;67,176        5     -        0
4,5;68,175        5     -        0
4,5;70,173        5     -        0
4,5;73,170        5     -        0
4,5;74,169        5     -        0
4,5;76,167        5     -        0
4,5;71,172        6     -        0
4,5;77,166        6     -        0
4,5;79,164        6     -        0
2,7;7,1471        4     -        0
```
The generic sieve thereby excludes 22 of the 34 distinct peak-budget groups. As easy regression examples: (5,6;242,727) at x=8 has mass10, outer numerator >208, no spine or zeroed branch, and positive branch early sum H<=3, so e<=2. Every exact signature is empty. (5,6;241,725) has mass9 at x=6 and cannot pay it. For the p4,q5 pairs u+v=243, first/second states (27,27),(18,18), third A components 15 or6 and fourth 13,7,1 or19 (all strictly fractional), requiring at least six support positions. The masses at the displayed budgets give positive branch envelopes <=4 or no states; the outer numerator is forbidden except u<=64, and u=61,62 cannot split in denominator caps, while u=64 only splits as 8*8 at minimum mass eight >4. These checks illustrate strict new exclusions, not assumptions about arbitrary u+v=243.

**One-binomial early support obstruction (uniform form of §17.45).** Suppose A_s=1, at least one intermediate exponent z, and every A_(s+z) is strictly between zero and one; A_2s strictly fractional, and A_3s,A_4s<1 (zero allowed). Suppose also iJ+jI>(R-v*(P/3))/3. If the positive branch below a constant addition is (X^r+gamma)H, with H positive constant and gamma<=1, all occupied early indices have coefficient one. Since at least two early indices occur and the binomial has only one, at least one is exclusive to H, so gamma=1. Its degree r>=s. If r=s then H_z=1 for every intermediate z and A_(s+z)>=1, contradiction. If s<r<2s, H_s=1, r is intermediate and A_(s+r)>=1, contradiction. If r=2s or3s, H_s=1 forces A_3s or A_4s>=1. If r=s+z, then A_(2s+z)>=1, but the cross contribution from 2s,z already exceeds the capacity for A coefficient one by the displayed inequality. For every remaining r>2s, H inherits s, all e intermediate indices, 2s and their e shifted indices s+z: its other shifted positive terms start at r+s>3s and r itself is none of these indices. Including its positive constant, H needs at least 2e+3 support positions. In particular H support<=4 is impossible for e>=1, and H support<=8 is impossible for e>=3. This restriction is independent of the constant-token partition.

Use this to close three groups:
- (3,5;17,209), x<=6: the two retained P rows have child support bounds 2,4, early cap e<=1. Exact signatures require e=1,m=1 with A3=2/9,A4=0. At s+z the forced A component is 5/9; the cross capacity is 102 versus iJ+jI=252. Thus the binomial lemma applies and excludes both rows.
- (3,5;5,223), x<=5: all four P rows again have bounds 2,4 and cap e<=1; exact signatures require e=1,m=1, A3=0,A4=4/9. At s+z the component is 1/9; capacity 60 versus cross 360. Same exclusion.
- (3,5;4,235), x<=5: a single P row with child support bounds 2,8, e<=3. The e<=2 exact screen is empty, so e=3. In each s+z ordered count n is in 2..4 and A numerator 9-2n is positive fractional. Third numerator 5-2m gives m<=2 and fourth A<=1/9 as in §17.33. Capacity 24 versus cross252. The binomial lemma excludes this row as well.

**Two more exclusions at budget six and five.** For (3,5;22,155) at x<=6, all six P rows have child support bounds 2,4 and e<=1. The one-binomial lemma excludes e=1 (second-interval numerator at s+z is 1, third 7, fourth 4, capacity264 versus cross360). For e=0 the exact constant partitions in these six rows yield binomial/H constant pairs (gamma,eta) in the following list or its reversal:
```
gamma=1; eta in {7/9,19/27,13/27,2/3,4/9,10/27,4/27,1/3,1/9,1/27}.
```
To reproduce: the constant 22/27 has canonical denominator token multiset (1,1,2,3). Enumerate inverse-carry refinements to the required count h*l+k0 (here all exactly four), enumerate nondecreasing denominator lists of lengths h,l with entries at most the largest token index, require their pair-sum multiset to be a submultiset, with complement size k0. Require child constants <=1 and sum>=1. These are exactly the displayed possibilities up to reversal. If gamma<1 and eta=1, then r=s (otherwise A_s<1) and H_s=0, so H_2s=(5/9)/gamma. Only gamma in {7/9,19/27,2/3} reaches 5/9, producing 5/7,15/19,5/6 respectively, not ternary rationals. If gamma=1, r>s implies H_s=1. There are no occupied intermediate exponents, r=2s forces A3>=1 and r=3s forces A4>=1; otherwise r>2s with r!=3s implies H inherits s,2s,3s and H3=7/9 fractional, giving at least five support positions with constant and leading. Thus r=s. The successive equations give H_s=1-eta, H2=eta-4/9, H3=11/9-eta, H4=eta-7/9. Nonnegative H4 forces eta=7/9, its maximum in the list; then all first three are positive fractional, impossible with constant, leading and support<=4. This excludes (22,155).

For (3,5;8,227) x<=5 the only surviving mode is an outer product with numerator splits 1*8 or2*4, denominators1,2. A child of budget<=2 must be binomial in the 2*4 case because its mass is two (§17.5); in the 1*8 case the budget-one child is binomial (and the budget-four 8/9 child is also binomial by §17.11). The branch is (X^r+gamma)H with (gamma,eta) equal to (1/3,8/9),(8/9,1/3),(2/3,4/9),(4/9,2/3). Both constants <1 force r=s to attain A_s=1. Then H_s=(1-eta)/gamma gives respectively 1/3,3/4,5/6,3/4. The last three are not ternary rationals; in the first case H2=(7/9-1/3)/(1/3)=4/3 exceeds one. This closes the last outer-product-only group.

**Current residual list and scope.** After the uniform sieve and these five exclusions, the only numerator pairs still needing a budget-37 proof, written as an actual peak-budget row in each group, are:
```
(a,x,y,p,q,u,v)
(19,12,6,4,5,80,241)
(23,8,6,3,5,20,223)
(23,9,5,3,5,26,191)
(24,7,6,3,5,23,151)
(25,6,6,3,5,10,233)
(25,6,6,3,5,11,232)
(26,5,6,3,5,2,241)
```
These seven groups are necessary symbolic obligations, not known realizations or counterexamples. All smaller budgets of the same pair are covered when its maximum is excluded. For 80/241 the remaining positive-chain candidate rows have total uncollected constant token count eight or ten, but budget12 now admits a one-token factor or larger-support child and the old budget-eleven partition obstruction alone cannot discard all of them. The concrete next steps are joint partial digit-mass screening in the zero/positive modes via §17.31 and exact constant partitions/early masks, or extending the interval arrangement to e=3 or higher. The universal **38-term** theorem remains the proved endpoint. This is an exact structural screen on finite coefficient states and budget recurrences, not a numerical frontier computation.




17.50. Joint partial token sieve and maximal-product early obstruction (24 December 2026).

**Overlap audit at 3386e70a651946ac39ef0c7500fa948b1310efbe.** Checked THEORY.md, both topical indexes, canonical §§17.21–23,31,42–46,49, fixed-defect rank shells, ranked-residue windows, sparse-digit/cube rigidity, canonical ternary digit map and weighted normal form. The support-only budget-37 sieve of §17.49, exact joint free-support envelope of §17.31 and partial token states of §17.46 are prior inputs. Here we combine the latter two in the remaining budget modes and derive a new early coefficient obstruction for saturated products of one-token binomials. The ordinary low-defect cover and stability results of Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671) remain background. This is a strict extension of the partial budget-37 screen, not a complete next-term theorem or a weighted intrinsic cost assertion.

**Joint partial lower-bound states.** For e<=2 use every exact passing signature/coefficient choice from §17.46, with its lower pair (S,w+) of total support (including constant) and positive-degree canonical token mass. For e>=3 use the bounded monoid of §17.49; its lower support S is as stated there. For each allowed third/fourth choice also keep the lower positive token bound
```
w+ = (e+1)*s3(i)+s3(I)
     + e*m2 + s3(a3)+s3(a4) + L,
```
where m2 is the minimum s3(a) over all actual bounded coefficient states L(R-3*n*i*j), 2<=n<=e+1. If there are none, no e>=1 arrangement is possible, since each index s+z has such a state. The increment L=1 if the last positive among the specified 4s and 3s coefficients is fractional, zero otherwise. Every one of the e distinct shifted positions s+z is in (2s,3s) and contributes at least m2 canonical A tokens, even if the minimum is zero. The first interval, 2s, 3s and 4s are disjoint from these positions. If L=1 the leading monic coefficient is necessarily at a later index than all the positions counted. Thus each pair is a valid simultaneous lower bound; both its coordinates may be weak for e>=3. Remove coordinatewise dominated *larger* lower pairs for a conservative rejection test. Do not take separate coordinate minima and pretend they occur in one passing signature.

**Exact joint budget screening.** Let J_b(D,t) be the exact maximum support at given total and constant token counts as in §17.31. For each child budget x and constant token count h, retain the Pareto-maximal pairs (D1,S1) with S1=J_x(D1,h); increasing either coordinate only improves the necessary bounds. In a positive branch with second child state (D2,S2), constant-only outer correction and child constant counts h,l, the branch has D1*D2 total uncollected tokens, h*l constant tokens. Thus the actual A support and positive canonical mass must satisfy
```
S_A<=S1*S2,     w+_A<=D1*D2-h*l,
e<=min(previous H/mask cap, S1+S2-3).
```
The last bound follows because positive early support comes from one child's positive indices and there are at most (S1-1)+(S2-1) of them, including s. Outer constant additions do not affect positive-degree coefficients or add positive support. At a zeroed branch beneath an outer chain, peeling the chain back to zero constant shows the entire positive polynomial uses at most x-w0 budget after paying for the canonical constant mass w0. Hence D_positive<=2^(x-w0) and S_A<=1+2^(x-w0). To reject, test a common passing lower pair (S,w+) within both upper capacities, with the e cap; if no pair passes, discard the mode or child budget/token row. No parity condition is enforced on the partial w+ because unlisted positive terms can change the canonical mass. A child t may be a noncanonical uncollected count, so the constant parity constraints of §17.49 are retained separately.

Replay the exact joint recurrence through b=12; the number of nonempty (D,t) states for b=0..12 is
```
1,3,8,18,39,83,170,350,712,1471,3011,6174,12626.
```
For each of the seven peak pairs of §17.49, apply the partial-lower pairs above to the previously retained modes and rows. The old/new positive-branch row counts and surviving zero mode are
```
p,q;u,v      old P   new P   zero mode after joint screen
4,5;80,241     37      37       no
3,5;20,223     26      24       yes
3,5;26,191     17      17       no
3,5;23,151     19      18       no
3,5;10,233      1       1       yes
3,5;11,232     15       5       no
3,5;2,241       4       2       no
```
In particular the zero branches for 11/27 and 2/27 at budgets six and five respectively have positive token cap eight. The e<=2 exact passing choices have w+ minima 15,18 for the former at e=1,2, and 14,17 for the latter; e=0 is empty in both. For e=3,4,5 the bounded monoid lower mass minima paired with admissible support are at least 16,19,17 (former) and 17,19,17 (latter). Larger e already exceeds the total support cap nine. Thus both zeroed branches are impossible. The numbers are lower bounds, not exact realized masses. For reproduction use the §17.49 truncated e-fold increment sumset, loop over third/fourth rows, retain the simultaneous support/mass frontier, and compare all joint child state pairs as above. This does not require enumeration of numerical polynomial exponents.

**Small-product coefficient obstruction.** Let a positive-constant branch be a product of at most five positive-degree one-token binomials (X^a+c), each c=3^(-g) with g>=0, and total constant eta=3^(-h)<1. Let s be its earliest positive exponent. If there are two or more occupied exponents in [s,2s) whose coefficients equal one, their index groups involve disjoint subsets of the binomial factors: at such an exponent only the corresponding single positive term from one factor can contribute, since two positive degrees sum to >=2s. Each contribution is the product of all opposite constants, itself a power of three no larger than one. A group of size two cannot sum to one (if either term equals one the sum is greater; otherwise both <=1/3). Any nonsingleton group that sums to one hence has size >=3. With at most five factors, two disjoint groups cannot both have size >=3. A singleton group summing to one requires every other constant equal one, so this singleton factor has constant eta. All contributions to any other group are then eta, and even using all other factors gives at most 4*eta. Therefore if eta<1/4, two occupied early unit coefficients are impossible. With at most four factors the same proof only needs eta<1/3. This is a prime-sensitive obstruction for maximal support factors; it is purely about supplied positive polynomials and does not assume a formula of prescribed exponents is cost-optimal.

**Closing (3,5;2,241), x<=5.** The joint sieve leaves just two positive-branch rows, with outer chain b=k0=1, children (budget,constant count) either (1,1),(3,1) or (2,1),(2,1). The canonical two-token constant 2/27 has denominator indices (3,3), so both branch product and outer addend have constant 1/27. The children have one constant token each, thus their constants are pure powers of three. The exact e=0 signature screen is empty, hence there are at least two early coefficients equal one.

In the 2+2 case the joint mass inequality requires D1*D2>=15 (minimum known positive mass14, plus the single product constant token), since e=1 by the H/mask bound. Both D_i<=4 by their budgets, so D1=D2=4. At budget two, raw token count four with positive constant requires the product of two one-token binomials: a constant addition to a budget-one child reaches at most three tokens, and shifts/scalar factors do not create more tokens. The branch is thus a product of four one-token binomials of total constant 1/27, excluded by the small-product lemma.

In the 1+3 case write (X^r+gamma)H with |supp H|<=8. The early unit coefficients force gamma=1 by the §17.49 binomial lemma, so H has constant 1/27. The e cap is three. For all e<=3 the two endpoint states of A are 1,8/9, the third A numerator is 7-m with m<=e, and the fourth A numerator is <=4 (enumerate the increments of 18 at fourth; even m=3 has this bound). At s+z for intermediate z the count is 2..4 and the state is (9-n,9-n), hence positive fractional. The cross capacity for A=1 at 2s+z is 6, whereas iJ+jI=144. The binomial-position exclusions from §17.49 apply: r cannot lie in [s,2s], equal 3s or any s+z, so H inherits the mandatory positive indices up through 3s, including A3=(7-m)/9>0 fractional, plus its constant and a later leading term. This forces H support >=2e+5. If e>=2 it exceeds eight. If e=1 it is at least seven. A budget-three normalized polynomial of positive constant with at least seven support terms must be a product of three budget-one binomials: an outer addition to a budget-two child gives at most five support terms, and a nonconstant product split 1+2 must have a four-term budget-two factor (which itself must be a product of two binomials). The constant token count one implies each binomial contributes one. Hence H is a product of three one-token binomials of total constant 1/27. Its two inherited early unit coefficients are impossible by the same lemma. This exhausts both remaining modes of the pair.

**Updated obligations.** Only six necessary peak rows remain at normalized budget37:
```
(19,12,6,4,5,80,241)
(23,8,6,3,5,20,223)
(23,9,5,3,5,26,191)
(24,7,6,3,5,23,151)
(25,6,6,3,5,10,233)
(25,6,6,3,5,11,232)
```
The first two of these need budget12/8 refinements; the others use the reduced branch-row counts above. Only the rows 20/223 and10/233 still have a zeroed-branch mode. The universal 38-term result remains unchanged; no 39-term result until all six are excluded or replaceable. All proofs are symbolic in exponent positions and use exact finite structural budget states, not numerical target solving.




17.51. Three-dimensional exact interval signatures and nonsaturated token ceiling (24 December 2026).

**Overlap audit at 213e782b7e8ad24c26f357e73301b70dc5bb6abf.** Checked THEORY.md, integer-complexity/index.md, canonical §§17.21–22,31,42–46,49–50, sparse-digit/cube rigidity, fixed-defect ranks, ranked residue windows, canonical ternary digit map and weighted normal form. The finite e<=2 arrangement screen and its partial token prices in §17.46 are prior, as are the unrestricted and bounded interval monoids, free-support/token joint envelope and the one-binomial and small-product exclusions. This section replaces the large rational grid by a finite vertex-barycenter replay for three intermediate positions, proves a sharp *second* total-token ceiling and uses both to close another budget-37 pair and tighten two others. General rational hyperplane arrangements are standard (Stanley [lecture notes](https://math.mit.edu/~rstan/arrangements/arr.html)); the ordinary cost background remains Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). The specific incidence signature and budget constraints here are strict extensions of our previous symbolic screen. No ordinary 39-term theorem or numerical exponent certificate yet.

**Exact e=3 signatures without a denominator-grid scan.** Use the full arrangement of §17.46, including simplex boundaries, ordered 1<x1<x2<x3<2. Every face closure is a compact convex polytope. If its dimension is d in {0,1,2,3}, it contains d+1 affinely independent vertices; their barycenter is in its relative interior because a proper supporting hyperplane containing their barycenter would contain every chosen vertex. Thus enumerate all intersections of three independent primitive integer hyperplanes within the *closed* simplex, retaining their exact rational coordinates as vertices. Take the barycenters of every combination of one through four distinct vertices of this global list, rather than determining which belong to each face: the set is finite, contains a sample of every feasible face, and any extra barycenter that satisfies strict order is itself an actual admissible normalized exponent tuple. Dependent combinations can be included harmlessly. For each strict sample compute the §17.46 signature of its ordered first-interval pair histogram. Hence the replay is exhaustive even on singular collision faces, contains no fictitious signatures and introduces no degree bound.

Exact Cramer's-rule enumeration produces 40 distinct primitive hyperplanes, 71 distinct vertices in the closed simplex, with reduced coordinate denominator list {1,2,3,4,5,6,7,8,9,10,11,12,15}. Use their common denominator 27720 to add coordinates as integers; a barycenter of m vertices then has denominator 27720*m. The counts:
```
m chosen vertices        combinations      satisfying strict order
1                             71                    33
2                           2485                  2128
3                          57155                 55527
4                         971635                966818
```
The resulting samples have exactly 178 distinct incidence signatures. Reproduction pseudocode:
```
forms={x_a+x_b:0<=a<=b<=3} union {4-x_i:1<=i<=3} union {2,3}; x0=1
planes=primitive nonconstant pairwise equalities of forms
        plus simplex boundary planes
vertices=unique rational solutions of every independent triple of planes,
         retaining 1<=x1<=x2<=x3<=2
for m=1..4 for m-element subset of vertices:
  y=mean(subset); if 1<y1<y2<y3<2:
    histogram of all ordered pair sums of (1,y1,y2,y3)
    collect (count at3, counts at4-y_i, sorted counts at other distinct sums in (2,3))
```
This is the same mathematical certificate as §17.46's arrangement argument but an exact replay of dimension three that avoids the much larger uniform denominator grid. The resulting signature table applies universally to the bounded coefficient rows of that section.

For the residual budget-37 pairs, use each of these signatures to enumerate allowed second-interval, third and fourth states, and the associated joint partial (support,positive canonical token mass) vector. The exact passing-choice counts and nondominated lower vectors at e=3 are:
```
p,q;u,v      choices       nondominated (S,w+)
4,5;80,241      0            none
3,5;20,223      6            (12,24)
3,5;26,191      0            none
3,5;23,151      8            (12,14)
3,5;10,233      0            none
3,5;11,232     70            (11,18)
```
In particular (26,191) requires at least four intermediate exponents. Replacing only e=3 in the §17.50 joint sieve by the exact table (retain the relaxed monoid for larger e) drops positive-branch budget/token rows for (20,223) from24 to20 and for (26,191) from17 to3; the other row counts are unchanged. The three for 26/191 are, in order b,k0,x1,x2,h,l,M1,M2,eCap:
```
1,1,1,7,1,5,2,16,4
2,2,1,6,1,4,2,16,4
2,2,2,5,2,2,2,16,7
```
In the last row the support-two child is binomial and has two uncollected constant tokens, of even canonical mass parity. At least five early unit coefficients are required, so one is exclusive to its opposite factor, forcing the binomial constant to be one. That has odd mass, impossible. Thus only the first two rows remain. These are not yet excluded.

**Sharp nonsaturated total-token ceiling.** In the positive normalized addition/product grammar of §§17.21,31, at budget b>=2 the total uncollected token count D either attains 2^b or obeys
```
D<=3*2^(b-2).
```
Proof by induction. At budget zero the only reduced expression is a monomial with one token; at budget one the token count is at most two (the nonmaximal case at most one). Monomial shifts and efficient scalar normalization preserve counts. If a terminal or maximal outer addition supplies q>=1 tokens costing at least q then
```
D<=2^(b-q)+q <= 2^(b-1)+1 <= 3*2^(b-2)
```
for b>=2. The middle inequality follows, for instance, by decreasing differences in q or comparing all integers 1<=q<=b. If the root is a product with positive child budgets x,y summing to <=b, unused budget gives D<=2^(b-1); else a nonsaturated child of budget>=2 and the induction bound give the stated bound after multiplication by the other child's 2^budget. If a nonsaturated child has budget one, its count<=1 gives D<=2^(b-1) as well. Budget-zero products are just monomial scalings. The only remaining case is that all branches saturate their budgets in products, down to budget-one binomials. Thus equality D=2^b requires a product of b budget-one binomials, up to monomial shifts/scalar normalization. The nonsaturated ceiling is sharp as a *free supplied count*: a two-addition spine with three tokens multiplied by b-2 independently chosen one-token binomials has exactly 3*2^(b-2) raw tokens.

If the normalized polynomial has constant exactly one and some nonintegral coefficient, the saturated case is impossible: positive constant eliminates overall monomial shift and forces every binomial factor to retain a positive constant. Each child's normalized constant <=1, since normalization makes its leading coefficient one and that constant occurs along with the other leading coefficients among nonnegative terms of the final product. More explicitly, positivity and the common weighted leading normalization imply every supplied child coefficient <=1 by the global normalized cap. Their constants multiply to one, hence all equal one. Then every coefficient is integral. We may therefore use D<=3*2^(b-2) instead of 2^b in this case. In zero-constant branch applications below we shift the positive polynomial by its first exponent to obtain normalized constant one, which preserves its budget and raw token count. This is a sharp-gap bound on supplied positive formulas under the stated normalization, not on general arithmetic circuits or arbitrary weighted fees.

**Both residual zeroed-branch modes fail.** For (3,5;20,223) at x<=8, constant 20/27 has digit mass four. For (3,5;10,233) at x<=6, constant 10/27 has mass two. In each zeroed mode the remaining positive polynomial uses budget <=4. Its coefficient at s is one, whereas at 2s it is 8/9 strictly fractional. Shift by s; the resulting normalized polynomial has constant one and a fractional coefficient. By the nonsaturation theorem it has at most 12 total raw tokens, so its canonical mass across the original positive coefficients is also at most 12 and its positive support at most 12 (we conservatively keep the old total support cap17 below).

For these pairs, evaluate the exact e<=2 signatures and the §17.50 lower partial mass formula with bounded monoid for e>=3, requiring simultaneous support S<=17. The minimal positive mass over remaining passing choices (infinity for no compatible lower state):
```
e       0  1  2   3   4   5   6   7   8   9  10  11  12  13
20,223  -  -  23  16  19  15  17  -   13  14  15  16  17  18
10,233  -  -  -   -   20  18  -   -   15  16  17  18  19  -
```
The table uses the relaxed e=3 row for conservatism. Larger e violate S>=e+4. Every finite lower mass is greater than12. To reproduce each e>=3 entry take the e-fold increment set of §17.49, iterate m<=e and all third/fourth row choices, compute the support lower bound of that section and mass lower bound of §17.50 for the same choice, retain S<=17 and minimize mass. Thus the old support-only zero-branch modes are rigorously eliminated. No assumption about exact cancellation or attaining a joint envelope is used.

**Closing (3,5;10,233), x<=6.** Its only retained positive-chain row in §§17.49–50 has b=k0=1, child budgets 1+4, both constant-token counts one, M bounds2,16 and early cap e<=7. The exact e<=3 signature screens are empty, so 4<=e<=7. Write branch (X^r+gamma)H, H budget<=4. The early unit coefficients force gamma=1 as in §17.49. (The canonical two-token constant 10/27 forces H constant 1/3 or1/27, but only positivity is needed.) For each intermediate z the second-interval ordered count at s+z is 2..e+1<=8, and the A numerator there is 9-n in [1,7], strictly fractional. The third A numerator (5-m) and all possible fourth A states are strictly below9; the unrestricted fourth-interval test in §17.42 in fact forces fourth A=1/9. Also the cross sum at 2s+z from 2s,z alone is144>30=(2187-9*233)/3. Apply the binomial-position obstruction of §17.49: r cannot be in [s,2s], at3s or at any s+z. Hence H inherits all e+1 early coefficients one, the 2s coefficient 8/9, and all e positive fractional s+z coefficients. Their canonical token masses alone total at least (e+1)+4+e=2e+5>=13, and its positive constant adds at least one more. Therefore H has at least14 raw total tokens. By the nonsaturation ceiling at budget4, its count must be16, and H is a product of four budget-one binomials of positive constants. Since H inherits the least positive exponent s, none of these binomial degrees is smaller than s; there are at most four distinct occupied indices in [s,2s), all from individual binomials, since sums of two degrees are >=2s. But H has e+1>=5 such occupied indices. Contradiction. This closes the sole positive-branch mode, and the preceding proof closed the zeroed mode. The 10/233 group is entirely excluded through x=6.

**Two further saturated rows removed for (3,5;11,232), x<=6.** Among its five retained positive-branch rows after §17.50, consider outer b=k0=2 with child counts h=l=1, budgets either1+3 or2+2. The constant product is a single power of three eta, and two outer tokens complete the canonical mass three of 11/27. There is no carry, so eta is 1/3 or1/27. The actual e=0 screen is empty, and e<=3 by the early cap. Positive raw count at most15: product total count<=16, constant count1. The exact e=1 lower mass is15, e=2 min18, e=3 min18. Thus e=1, moreover the exact joint capacity forces full saturation D1*D2=16. Both factors are products of one-token binomials by the preceding theorem, so the whole branch is a product of four. If eta=1/27 it is excluded by §17.50's small-product obstruction. If eta=1/3, two early coefficients one still require a singleton group since two powers of three cannot sum to one and two disjoint nonsingleton groups would require at least six factors. That singleton has its opposite constants all one; its own constant is eta=1/3. To achieve the second coefficient one the three remaining binomials must all have their degree equal to the second occupied early index. The sole exact e=1 signature passing for this pair has m=1, so its two early indices are s,z=3s/2. If the singleton has degree s and the triple degree z, no term can appear at 2s. If the singleton has degree z and the triple degree s, the coefficient of 2s is 3*eta=1. Neither equals A_2s=8/9. This eliminates both two-token-outer rows. The other three positive-chain budget/token rows for this pair are not settled by this proof.

**Current endpoint and next obligations.** Only five distinct peak rows remain at budget37:
```
(19,12,6,4,5,80,241)
(23,8,6,3,5,20,223)
(23,9,5,3,5,26,191)
(24,7,6,3,5,23,151)
(25,6,6,3,5,11,232)
```
All are now **positive-branch modes beneath an outer constant-addition chain**; no remaining spine, outer product or zeroed branch. Their retained positive-branch row counts after the current screens are 37,20,2,18,3 respectively (prior to any further exact token partition filtration). The 38-term theorem remains the universally proved endpoint. The 178 exact three-dimensional signatures, stronger free-token ceiling and reduced mode list are general symbolic advances and do not settle the full next budget. No ordinary fixed numerical exponent was evaluated.





17.52. Strict early-unit envelope for subunit constants and the fourth remaining numerator-group screen (24 December 2026).

**Overlap audit at 7800f3e5819689149fbc2e38fa0cee9749596dfc.** Checked THEORY.md, both topical indexes, canonical §§17.21,28,31,42–43,46,49–51, the canonical ternary digit map, fixed-defect rank shells, ranked residue windows, sparse-digit chambers and the weighted normal form. The ordinary H(b,t) early-support envelope and the two-child exclusive-mask test are prior results. The following is their strict recursive synthesis: retain the strict constant inequality through every outer addition, and propagate the unit-coefficient obstruction to the *interior* child, rather than throwing it away after a single root. The low-defect framework of Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671) is background; the specific normalized early-unit bound below is independently derived within the existing grammar. It does not assert a weighted intrinsic-cost transfer.

**Recursive unit-coefficient envelope.** In the normalized supplied grammar of §§17.21,28, all coefficients are nonnegative and <=1. For a nonconstant polynomial F with constant strictly between zero and one, let s be its first positive exponent and let U(b,t) bound the number of indices in [s,2s) with coefficient exactly one at budget <=b and uncollected constant-token count t. This need not count *all* occupied early indices. For t=0 use U(b,0)=2^b as a conservative bound on all support of a zero-constant child. For t>0 define by increasing budget, with value zero for impossible/out-of-range states:
```
U(b,t)=max(
  U(b-1,t),
  U(b-q,t-q)                  (1<=q<=min(b,t)),
  max(H(x,h),H(b-x,l))        (1<=x<b, h,l>=1, hl=t,
                                both H states positive)
).
```
The H transition and monomial conventions are exactly those of §17.28. To prove the added bound, a positive constant addition has no effect on positive exponents or their coefficients; if its child constant is positive it too is strictly less than one, and if it is zero use total support. At a nonconstant product F=G K with positive constants g,k, gk<1 forces at least one strictly subunit constant, say g<1. For every index r in [s,2s), the coefficient is g K_r+k G_r (there are no positive-positive products). If G_r=0 then this coefficient is <1. Thus every early unit coefficient lies in the early support of the child G, and its count is at most H(x,h). If instead k<1 use the other child. If both are subunit, either bound applies. This proves the conservative maximum in the recurrence by induction; unused budget and scalar removal are as in H. In particular, an outer chain does not reset the refined early price back to H while the constant remains subunit. No exact attainment claim for U is necessary.

For a direct finite control, building H and U through budget7 gives the following:
```
(b,t)     H    U   H at unused budget    addition H-values by q=1,...,t
(6,4)     5    4       3                4,4,4,4
(7,5)     5    4       3                5,4,4,4,4
```
For (6,4), the only unordered product attaining H=5 has child budgets 2,4 and counts 2,2, with H values 1,4. All product maxima of individual H values are <=4. For (7,5), all product *sums* are <=4, and its only potentially too-large addition is q=1 with child (6,4), now bounded by U=4. These are exact finite recurrence evaluations, not exponent searches. Equivalently one can verify these two bounds using just the displayed H rows and §17.42's disjoint early support saturation lemma.

**Excluding (3,5;26,191) at x<=9.** By §17.51 only the two positive-chain rows survive, in its notation b,k0,x1,x2,h,l,M1,M2,eCap:
```
1,1,1,7,1,5,2,16,4
2,2,1,6,1,4,2,16,4
```
All e<=3 exact interval signatures fail (the e=3 replay is §17.51), hence e=4. The first and second bounded coefficient states are (i,j)=(9,18),(I,J)=(7,14), so A_s=1, A_2s=7/9. Every one of the four intermediate positions z has A_z=1. At s+z the ordered pair count n is between two and five; L(R-3nij) has unique states (5,10),(3,6),(1,2) respectively at n=2,3,4 and is empty with negative residual at n=5. Thus each A_(s+z) is strictly between zero and one.

The budget-one binomial child yields positive branch (X^r+gamma)H. Since there are five early unit indices and a binomial has just one positive index, at least one early unit is exclusive to H, forcing gamma=1. If r=s then H_z=1 at every intermediate z and A_(s+z)>=1. If s<r<2s, H_s=1 and z=r is an occupied intermediate, giving A_(s+r)>=1. Both contradict the second-interval fractions. Since r>=s by positivity, r>=2s is necessary. Therefore H inherits every one of the five early unit coefficients, with the same first positive exponent s. Its constant is positive and strictly less than one because the branch constant gamma*H(0) plus the outer positive addend is 26/27<1. But the two retained rows give H budget/count (7,5) or (6,4), and either has U<=4. Contradiction. This removes both rows, including all smaller x in the same peak group. No assumptions about actual gaps or the fourth-interval geometry are needed for this last step.

**Endpoint.** Four distinct peak groups remain:
```
(a,x,y,p,q,u,v)
(19,12,6,4,5,80,241)
(23,8,6,3,5,20,223)
(24,7,6,3,5,23,151)
(25,6,6,3,5,11,232)
```
All are positive-branch modes only, with pre-further-screen row counts 37,20,18,3. The universal 38-term theorem of §17.45 remains the established endpoint. This is general symbolic theory building, not a 39-term claim or any fixed numerical exponent certificate.



17.53. Early-unit overlap digit price and a near-saturated constant-two obstruction (24 December 2026).

**Overlap audit at 0766c0c0daed161bdce93b353fda2301a259e144.** Checked THEORY.md, both topical indexes, canonical §§17.21,28,31,42–43,49–52, fixed-defect rank shells, ranked-residue windows, sparse-digit chambers, canonical ternary digit map and the weighted normal form. The constant-token-conditioned joint count, first-interval exclusive masks, binomial position lemma, strict early-unit envelope and saturated raw-count rigidity are prior. This is a strict joint refinement: an overlap can be allowed by an early support mask yet cost more digits than the *entire opposite factor* can supply. We also classify the near-saturated budget-three constant-two unit state. Background is Altman's low-defect cover [1603.06122](https://arxiv.org/abs/1603.06122) and stability with Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671); no external priority claim for the internal normalized-token screen.

**Overlap price.** For an ordinary normalized product F H with F(0)=1, H(0)=eta=v/3^d in (0,1), v integral prime to three, an early unit coefficient at r in [s,2s) satisfies H_r=1-eta F_r. If F_r=3^{-j}, j>=0, then the exact canonical ternary mass of H_r is
```
s3(3^(d+j)-v)=s3(3^d-v)+2j.
```
Indeed 3^(d+j)-v=(3^j-1)3^d+(3^d-v) is a disjoint high block of j twos followed by the d-digit complement. Thus if this mass plus the canonical constant mass of H already exceeds its raw-token cap, this particular overlap is impossible, even when the exclusive-mask test alone permits overlap. The argument is only about the early linear convolution; for a later interval positive-positive products must be included and the formula is not valid without modification.

**A budget-three constant-two near-saturation obstruction.** Let H have supplied budget <=3, raw constant count two and normalized constant strictly between zero and one. If two distinct early coefficients equal one, then its raw total count D<=4. In fact J_3(D,2) from §17.31 has maximum D=6. To prove the claimed refinement, suppose D>=5. A product root must split budgets 1+2, and counts 1*2, because budget one has at most one constant token when the polynomial has positive degree. The early support counts from H(1,1)=H(2,2)=1 sum to two. Both distinct unit coefficients then require disjoint supports at saturation, forcing both constants one by §17.42, contradiction. An outer addition of q=2 tokens gives D<=2+2=4, and q=1 has a positive child of budget two, constant count one, D>=4, hence D=4. The child is a product of two one-token binomials by §17.51's saturation theorem, and its constant remains positive subunit. Both early unit coefficients are unchanged and require saturation of the two separate early supports, again impossible. Unused budget <=2 has D<=3 at constant count two by §17.31. These exhaust the nonconstant reduced grammar. The bound is sharp as a supplied state, e.g. positive constant 2/3 plus X^s+X^z for s<z<2s, with two outer constant tokens and a shifted unit binomial, uses three addend units.

**Closing (3,5;11,232) at x<=6.** The three residual positive-chain rows from §17.51 are
```
b,k0,x1,x2,h,l,M1,M2,eCap
1,1,1,4,1,2,2,8,3
1,1,2,3,1,2,4,4,1
1,1,2,3,2,1,2,8,3
```
The first interval is unit at occupied indices; the e=0 screen is empty. A_2s=8/9, each A_(s+z)=(9-n)/9 for 2<=n<=e+1, and A_3s=(6-m)/9 with m<=e. The exact e<=3 states have A_4s<1 (also the cross capacity for A_4s=1 is 33, already exceeded by the contribution from the first/third interval). The cross iJ+jI=144>33. For the two support-two child rows apply the one-binomial lemma §17.49: at least two early unit indices imply binomial gamma=1, and H inherits all e+1 early unit positions, 2s, every s+z and 3s. The last inheritance holds because r>2s, r!=3s, so the shifted positive terms cannot reach 3s. A_3s is positive fractional for every e<=3. This requires at least 2e+5 distinct terms in H including constant and later leading unit. If e>=2 the cap8 fails. If e=1 the unique signature m=1 has A_s=A_z=1, A_2s=8/9, A_(s+z)=7/9, A_3s=5/9. Their positive masses sum to 1+1+4+3+3=12, plus the necessarily later leading token. This already exceeds D<=12 for budget4,count2 and D<=8 for budget3,count1 (the latter row also cannot have binomial constant one of even raw-token parity). Thus both support-two rows fail.

For the middle row only e=1 is permitted, and that exact partial state requires positive canonical mass at least15. The constant product before the outer one-token addition has exactly two raw tokens. Total raw constant count is three, equal to the canonical mass of 11/27; hence there is no carry, and the product constant eta is either 10/27 or2/27. Denote F the budget-two count-one child and H the budget-three count-two child. Since the single token F(0) is a power of three, F(0)H(0)=eta and each constant <=1, enumerate possible F(0). For eta=10/27 only F(0)=1 is possible. For eta=2/27, F(0)=1,1/3,1/9 are possible; the last two have constant sums 5/9,7/9, too small for unit early coefficient. Thus F(0)=1, H(0)=eta in every surviving partition. The joint count table gives D_F<=4,D_H<=6, while D_F D_H>=15+2=17, since the product contains the same positive coefficients as A and two raw constant tokens. Hence D_F>=3 and D_H>=5. If D_F=4 saturation and constant one imply F has all integral coefficients, which must be one on its support. If D_F=3 the single raw constant token and two positive tokens include the monic leading term, necessarily from a single unit token (two ternary powers cannot sum to one); all other positive coefficients are single ternary powers. Thus every nonzero early F coefficient has the form 3^{-j}.

For eta=10/27 or2/27 the complementary canonical mass s3(27-27eta) equals five (17 and25, respectively). The overlap price above rules out every early F contribution at a unit index because H would then need at least five positive tokens plus its two constant tokens, exceeding D_H<=6. Therefore both unit positions are exclusive to H, with H_s=H_z=1 and its first positive index s. By the near-saturation obstruction H has D_H<=4, contradiction. All three rows are now excluded at the peak budget, which covers lower budgets as well.

**New state of the ordinary symbolic bound.** Three grouped peak rows remain:
```
(a,x,y,p,q,u,v)
(19,12,6,4,5,80,241)
(23,8,6,3,5,20,223)
(24,7,6,3,5,23,151)
```
Positive-chain row counts before further filtration are 37,20,18. The exact J table checks used here are Dmax(2,1)=4, Dmax(3,1)=8, Dmax(3,2)=6, Dmax(4,2)=12; these follow from §17.31's finite recurrence (and the small proof above). The complement formula is exact for every nonnegative j and can be used for arbitrary ternary constant fractions in the same grammar. Neither the remaining groups nor the universal 39-term statement are settled; the 38-term endpoint remains unchanged. No fixed numerical targets, weighted fees or sharing models are implied.



17.54. Two-token constant-factor obstruction and complete peak group (3,5;23,151) (24 December 2026).

**Overlap audit at ee35488c564e0c8fa65647bb4b3db9ae3d6c84d5.** Checked THEORY.md, both topical indexes, canonical §§17.21,28,31,42–43,46,49–53, fixed-defect rank shells, ranked-residue windows, sparse-digit/cube rigidity, canonical ternary digit map and weighted normal form. Exact inverse-carry constant enumeration, support/token envelopes, the binomial-position restriction and saturated total counts are prior; the new ingredient is a numerator/denominator obstruction to *internal* factorization at raw constant count four, combined with exact constant partitions and the first four coefficient equations. This is a strict extension of the symbolic budget-37 screen. Literature background: Altman [1603.06122](https://arxiv.org/abs/1603.06122), Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). No priority claim, numerical target or weighted intrinsic cost statement.

**Raw two-token factor test.** In the normalized grammar a positive constant consisting of exactly two raw ternary tokens has the reduced form (1+3^j)/3^d, j>=0, d>=j+1 (j=0 yields numerator 2). Both tokens have nonpositive ternary powers because each coefficient is <=1; the numerator is prime to three, and the constant bound gives d>=j+1. Thus a constant eta=u/3^d in reduced form, which is a product of two such constants and any one-token factors, each <=1, must satisfy for some j,k>=0
```
u=(1+3^j)(1+3^k),   d>=j+k+2.
```
The one-token factors only increase the denominator. This criterion is also sufficient for the constant-token pattern itself: choose the two minimal denominators and assign the remaining nonnegative denominator increment to a factor. In particular 22/27,20/27,14/27 are impossible: the positive numerator factorizations into factors of the indicated type do not exist for 22 or14, and for20 the only one is 2*10, requiring denominator exponent >=4, not3.

A useful joint consequence for such an excluded eta (or any eta failing the displayed test): every supplied normalized polynomial of constant eta and raw constant count four at budget<=4 has total raw count D<=5; at budget<=5 it has D<=10. For the first bound, unused budget and additions contributing q=1,2,3,4 new constant tokens have ceilings respectively D<=5,5,5,5 by the exact J table of §17.31 (use total cap for the zero-constant child). The only nonconstant positive-constant product at budget<=4 and count four splits both budgets 2+2 and both token counts 2*2, impossible by the test. For budget<=5 the outer-addition ceilings are 9,8,7,6, since Dmax(4,3)=8,Dmax(3,2)=6,Dmax(2,1)=4,Dmax(1,0)=2. A product either has counts 2*2, impossible, or counts 1*4. The latter has a budget-one child and a budget-four count-four child (no positive-degree count-four state at budget three), so if the latter child has D>5 it itself requires a 2*2 positive-constant product. This would make eta a product of two two-token constants and one one-token constant, also impossible. Otherwise the product has D<=2*5=10. The conservative general bound is D<=10 at budget five. The bound D<=5 at budget four applies directly when its constant fails the test. In the 1*4 product argument, if eta fails the two-token test even with extra one-token factors (as our three values do), then the child must also fail it: a qualifying child constant would give a qualifying eta. This supplies the stated D<=10 bound. For all applications below D<=10 suffices.

**Exact constant partition replay for the peak group.** Use the 18 rows remaining after §17.50–51 in the listed order, and enumerate all unordered token-denominator multisets of lengths h,l and product multiset plus k0 tokens expanding the actual constant 23/27. Its canonical denominator multiset is (1,1,2,3,3). At each inverse carry replace one denominator e by three copies of e+1, deduplicate sorted multisets, and stop at h*l+k0 tokens. For every resulting multiset U, enumerate nondecreasing h- and l-tuples of denominators between zero and max(U). Require their multiset of h*l pairwise sums be a submultiset of U, with the remaining k0 denominators supplied by the outer chain. Require the two constants each <=1 and their sum >=1 (necessary for an early unit coefficient). All tests are on exact integer numerators at the common denominator 3^max(U). Deduplicate rational pairs; this procedure covers every possible positive branch, without any assumption about exponents or about actual attaining formulas. It gives 44 distinct row/constant-pair combinations in 13 nonempty rows:
```
label  b,k0,x1,x2,h,l,M1,M2,eCap        constants (ordered)
1     1,1,1,4,1,4,2,4,1              (1,E)
2     1,1,1,5,1,4,2,8,2              (1,E)
3     1,1,1,5,1,6,2,4,1              (1,E union {68/81})
4     1,1,2,3,2,2,2,4,1              none
5     1,1,2,4,1,4,4,4,1              (1,E)
6     1,1,2,4,2,2,2,8,3              none
7     1,1,2,4,2,3,2,4,1              (2/3,7/9)
8     1,1,2,4,2,4,2,4,1              none
9     1,1,3,3,2,2,4,4,1              none
10    1,1,3,3,2,3,4,2,1              (2/3,7/9)
11    1,1,3,3,3,2,2,4,1              (7/9,2/3)
12    2,1,1,4,1,4,2,4,1              (1,E)
13    2,1,2,3,2,2,2,4,1              none
14    2,2,1,4,1,3,2,4,1              (1,G)
15    2,2,2,3,1,3,4,2,1              (1,G)
16    3,3,1,3,1,2,2,4,1              (1,J)
17    3,3,2,2,1,2,4,2,1              (1,J)
18    3,3,2,2,2,1,2,4,1              (J,1)
E={22/27,20/27,14/27}
G={7/9,19/27,13/27,11/27,5/27}
J={2/3,4/9,10/27,4/27,2/27}
```
For every row except 5, one of the children has total support two, hence is a monic binomial X^r+gamma. For row5 its count-four budget-four child has E constant; the new two-token test gives D<=5, of which four are constant tokens. Therefore this child is also binomial and its leading positive token is one. The other child then has constant one. This reasoning does not require the exact attainable support envelope, just its necessary upper bound.

**First four coefficient equations.** The unique first and second coefficient states for (3,5;23,151) are (9,36),(5,20): A_s=1,A_2s=5/9. The third state has m=0, yielding A_3s=2/9, and the fourth coefficient has A_4s=1/9 in every exact e<=2 signature; for e=3 the same is true in the exact §17.51 table. Every s+z for occupied intermediate z has ordered count n=2 (larger permitted values have empty state), giving A_(s+z)=1/9. The cross iJ+jI=360>276 required by §17.49's binomial position lemma. Only e<=2 remain in the nonempty constant rows.

In any binomial case with gamma<1, two early unit coefficients are impossible: at least one would be exclusive to the other child and thus have coefficient strictly less than one. So e=0 and r=s, because otherwise A_s<=gamma<1. Put eta=H(0), where the other child is H. Then H_s=(1-eta)/gamma,H_2s=(5/9-H_s)/gamma. If eta=1, H_s=0 and H2=(5/9)/gamma. The listed gamma in E,G,J either is <5/9 or gives one of 15/22,3/4,5/7,15/19,5/6, none in Z[1/3]. If gamma=2/3,eta=7/9 then H_s=1/3,H_2s=1/3,H_3s=(2/9-1/3)/(2/3)<0; the opposite orientation gamma=7/9,eta=2/3 gives H_s=3/7 not ternary rational. This exhausts all subunit binomial constants, including row5.

Now take gamma=1. When e=0 and r=s, coefficient matching through the fourth index forces
```
H_s=1-eta, H_2s=eta-4/9, H_3s=2/3-eta, H_4s=eta-5/9.
```
Nonnegativity requires 5/9<=eta<=2/3. Only eta=2/3 from J lies in that interval; its H contains the constant, H_s=1/3,H_2s=2/9,H_4s=1/9 and a later leading unit, exceeding cap4. If r>s and e=0, r>=2s; r=2s or3s would force A3 or A4>=1. Thus H inherits s,2s,3s, whose final coefficient 2/9 is fractional and nonleading. Along with constant and leading, this needs at least five support terms, impossible when H cap4. In the e>=1 case apply the binomial-position lemma §17.49. As in §17.53, H also inherits positive fractional A3 since r>2s,r!=3s; so H needs at least 2e+5 terms. This again excludes every cap4 row and excludes e>=2 at cap8.

Only row2, with H budget5,count4,const eta in E and cap8, could remain at e=0 or1. Its D<=10 by the new two-token factor bound. At e=0 r=s is impossible by the interval for eta above. For r>s, H inherits s,2s,3s; also r=4s is impossible since eta>1/9, and H inherits 4s: for 2s<r<4s with r!=3s the shifted index 4s-r is below2s and is neither s nor an occupied intermediate, and for r>4s there is no shifted contribution. These coefficients' total positive canonical mass is 1+3+2+1=7, plus a later leading token, plus the raw constant count four, so D>=12. At e=1 the binomial lemma gives H_s=H_z=1, H_2s=5/9,H_(s+z)=1/9,H_3s=2/9. These require at least 2+3+1+2=8 positive tokens plus a later leading and four constant tokens, so D>=13. Both contradict D<=10. All 18 budget/token rows for this peak group are excluded. Exact partition and J-state evaluations are finite symbolic grammar checks, not a numerical instance search.

**Endpoint.** Only two peak groups remain at budget37:
```
(a,x,y,p,q,u,v)
(19,12,6,4,5,80,241)
(23,8,6,3,5,20,223)
```
They still have 37 and20 positive-chain budget/token rows respectively before further screens. The 38-term universal theorem remains proved; 39 terms remain open. The new two-token product test, especially the bound of ten when a larger budget cannot afford compatible internal constants, applies to arbitrary ternary constants in the same positive normalized grammar.



17.55. Early-unit group packing and the four residual rows for (3,5;20,223) (24 December 2026).

**Overlap audit at f992159b0f58f31d9e79858d80277e14ec4125b4.** Checked THEORY.md, both indexes, canonical §§17.21,28,31,42–43,46,49–54, ternary digit map, fixed-defect ranks, ranked residue windows, sparse-digit chambers and weighted normal form. The two-unit small-product obstruction in §17.50 and nonsaturation in §17.51 are prior; here the token-group argument is generalized to any number of early unit coefficients and to a nearly saturated factor with two positive raw tokens. Combined with exact constant partitions it removes sixteen of the twenty remaining rows in this numerator group. Ordinary low-defect context remains Altman [1603.06122](https://arxiv.org/abs/1603.06122), Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). This is partial progress on the ordinary 39-term obstruction, not an endpoint or weighted intrinsic bound.

**Early group packing with single-token constants.** Suppose a supplied normalized product has positive constant less than one and every factor's constant is a single raw ternary token, hence a power of three <=1. Let W be the sum of all factors' positive raw token counts. If s is the first positive exponent of the product (constant positive), each occupied exponent in [s,2s) receives contributions only from individual factors, never two positive exponents. The contributing raw tokens are powers of three, after multiplying by the opposite constants. Distinct early exponents use disjoint groups of tokens. A coefficient one requires either one token or at least three tokens since two powers of three cannot sum to one. A singleton requires its token and every opposite constant to equal one; consequently every singleton must belong to the unique strictly subunit factor, if one exists. If L is the number of its unit positive tokens (or zero when there are multiple subunit factors), U distinct early unit coefficients require
```
W >= 3U-2 min(U,L).
```
This is a necessary bound; factors with multiple constant tokens do not automatically obey the single-token group argument. In the saturated case of b one-token binomials, W=b,L<=1, so U<=floor((b+2)/3). If a singleton exists, all other factors have constant one; their token contributions for other early indices equal the subunit factor constant eta. This supplies an additional group-size constraint exactly as in §17.50.

**Row and exact constant table.** For (3,5;20,223), §17.51 has twenty retained positive-chain rows after the exact e=3 replacement. Replay: retain the §17.50 rows with cap>=4 (their relaxed upper screens were already passed), or for cap<=3 use the joint §17.31 test with lower vectors (11,23) at e=2 and (12,24) at e=3; e=0,1 have no compatible signatures. This reproduces twenty rows. Apply §17.54's exact inverse-carry enumeration with the canonical multiset (1,1,3,3) of 20/27; again test individual constants <=1 and their sum>=1. There are 59 distinct normalized row/pair entries. The full table:
```
label b,k0,x1,x2,h,l,M1,M2,eCap       possible ordered constants
1   1,1,1,5,1,3,2,8,3               (1,E)
2   1,1,1,6,1,3,2,16,7              (1,E)
3   1,1,1,6,1,5,2,8,2               (1,G)
4   1,1,2,5,1,3,4,8,3               (1,E)
5   1,1,3,3,1,3,8,2,3               (1,E)
6   1,1,3,3,3,1,2,8,3               (E,1)
7   1,1,3,4,1,3,8,4,3               (1,E)
8   1,1,3,4,3,1,2,16,7              (E,1)
9   2,1,1,5,1,3,2,8,3               (1,E)
10  2,1,3,3,1,3,8,2,3               (1,E)
11  2,1,3,3,3,1,2,8,3               (E,1)
12  2,2,1,5,1,2,2,16,7              (1,J)
13  2,2,1,5,1,4,2,8,2               (1,K),(1/3,8/9)
14  2,2,2,4,1,2,4,8,3               (1,J)
15  2,2,2,4,2,1,2,16,7              (J,1)
16  2,2,2,4,2,2,2,8,3               (2/3,4/9),(4/9,2/3)
17  2,2,3,3,1,2,8,4,3               (1,J)
18  2,2,3,3,2,1,4,8,3               (J,1)
19  3,3,1,4,1,1,2,16,7              (1,L),(L,1)
20  3,3,2,3,1,1,4,8,3               (1,L),(L,1)
E={19/27,11/27}
G={19/27,17/27,11/27,59/81}
J={2/3,10/27,2/27}
K={2/3,16/27,14/27,10/27,8/27,58/81,56/81,32/81,2/27}
L={1/3,1/27}
```
Row13 includes one pair with both constants strictly subunit; the table preserves its orientation.

For every passing signature e>=2, s and every intermediate index are unit, A2=8/9, and at s+z the coefficient is (9-n)/9 with 2<=n<=e+1<=8, strictly positive fractional. Third numerator is 5-m>=0, fourth strictly below one because the third-to-first cross and second-to-second term are at least 9*27+64>60, the capacity for fourth A coefficient one. Also iJ+jI=144>60. In the exact e=2 and e=3 signatures m=1, so A3=4/9 positive fractional.

Every support-two child is a binomial. If its constant is subunit, at least one of the three or more early unit coefficients would be exclusive to the other factor, contradicting the subunit multiplier. This eliminates rows 5,6,8,10,11,15,16 and the subunit-binomial orientation in 19 and the subunit pair in 13. For binomial constant one the §17.49 restriction applies, and H inherits all e+1 early units, 2s and all e shifted s+z indices, with a later leading term besides. For e=2 or3, H also inherits 3s (r>2s,r!=3s, no other shifted positive term reaches it), positive fractional. Thus H needs >=2e+5 terms, exceeding cap8. This removes rows 1,3,9,13. For nonbinomial rows 7,17,18 the fractional-constant child has H upper bound 2 (budget4/count3 or budget3/count2). The exact first-interval product support argument forces all at least three early unit indices into that same child. These rows fail. In row20's orientation with fractional constant on the budget-two count-one child the same H bound two excludes it.

**Remove row19 (unit binomial and budget4 count-one child).** For e=2 the inherited H coefficients have positive mass at least 3+4+2*2+2+1, plus one constant token; hence D>=15. At e=3 the corresponding bound is 4+4+3*2+2+1+1=18. For e>=4 the inherited shifted terms each have at least one token, and 2s mass four, so D>=2e+7>=15, including constant and later leading unit. Every possible D is >12 (and if >16 immediately impossible). The sharp nonsaturation ceiling of §17.51 forces D=16 at budget4, a product of four one-token binomials. Its strict subunit constant in L would allow at most floor((4+2)/3)=2 early units by the new group inequality, yet e+1>=3. Contradiction.

**Remove row20 (unit-constant budget-two factor and subunit budget-three factor).** Denote the children F,H respectively, both raw constant count one, F(0)=1,H(0)=eta in L. Joint token count gives D_F D_H >=24 since minimal positive mass is23 and the product constant count one. D_F<=4,D_H<=8, so D_F>=3,D_H>=6. At budget two and count one, D_F=3 means one constant plus two positive tokens (monic leading and one more); D_F=4 means two one-token binomials by saturation. At budget three and count one a D_H>=6 polynomial must be a nonconstant product with budgets 1+2, both count one: an outer addition gives at most 5 and unused budget at most4. Thus D_H=6 or8, respectively a one-token binomial times a factor with one constant and two positive tokens, or three one-token binomials. If D_H=6, D_F=4 is necessary; if D_H=8 either D_F=3 or4 is allowed. In all cases the product has a factorization into single-token-constant factors of total positive token count W<=5. If D_F=3,D_H=8, the only factor with two positive tokens has constant one, so L<=1 in the group inequality. If D_F=4,D_H=8, all five factors are binomials, again L<=1. Both cannot attain three early units with W<=5.

If D_F=4,D_H=6, three factors are binomials and one factor T has one constant and two positive tokens. For three early unit coefficients with W=5 the only possible packing is two singletons, necessarily both in T, and a triple from the three binomials. This forces T(0)=eta=1/3, all three binomials' constants one, both of T's positive coefficients one, and their exponents distinct from each other and from the common degree r of the three binomials. The product is therefore
```
(1/3+X^a+X^b)(1+X^r)^3
```
with a,b,r distinct in [s,2s) and s=min(a,b,r). If s=a or b, no term can occur at2s: the two positive exponents of T are already strictly below2s and every convolution uses r>s. If r=s, the coefficient at2s is exactly 3*(1/3)=1 (the two T positive positions are >s). Both contradict A2=8/9, ruling out row20 completely.

**Residual obligations.** Only row labels 2,4,12,14 in the table remain, with possible constants
```
1,1,1,6,1,3,2,16,7       (1,E)
1,1,2,5,1,3,4,8,3        (1,E)
2,2,1,5,1,2,2,16,7       (1,J)
2,2,2,4,1,2,4,8,3        (1,J)
```
They still represent conservative necessary screens, not realizable polynomials. The other remaining numerator group 80/241 has 37 branch rows pending. The 38-term endpoint remains proved; the 39-term extension remains open. No fixed numerical exponent was evaluated.



17.56. Full second-interval inheritance and nested unit-overlap sieve: closing (3,5;20,223) (24 December 2026).

**Overlap audit at b26d536a9ef3ce60f3054b9a22b9d79bb117eca4.** Checked THEORY.md, both topical indexes, canonical §§17.21,28,31,42–43,46,49–55, canonical ternary digit map, fixed-defect rank shells, ranked residue windows, sparse-digit/cube rigidity and weighted normal form. §17.49 excluded a binomial degree from s+z and the interval endpoints; §17.53 gave the digit price of external early overlap and §17.55 generalized early-unit packing. The new proof extends binomial inheritance to *every forced second-interval pair sum* in small early cardinalities, combines the strict-unit envelope with a nested raw-count cap, and uses rational numerator divisibility at exclusive positions inside a factor. This closes the four last rows of 20/223. Background is Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). No external priority claim or fixed numerical exponent test.

The four last rows (b,k0,x1,x2,h,l,M1,M2,eCap) are exactly
```
1,1,1,6,1,3,2,16,7       (1,E)
1,1,2,5,1,3,4,8,3        (1,E)
2,2,1,5,1,2,2,16,7       (1,J)
2,2,2,4,1,2,4,8,3        (1,J)
E={19/27,11/27}, J={2/3,10/27,2/27}.
```
Retain the notation of §17.55: A_s=1, all intermediate A_z=1, A_2s=8/9, A_(s+z)=(9-n)/9 with 2<=n<=e+1<=8, A_3s=(5-m)/9, A_4s<1, cross capacity 60 for an A coefficient one, and i= j=9. Only e>=2 is possible. At e=2,3 every passing exact signature has m=1 and hence A3=4/9; the only e=2 signature and the six e=3 choices are §17.51's exact tables.

**Full second-interval inheritance at e<=3.** For a unit-constant binomial factor (X^r+1) of the positive branch (beneath an outer chain changing only the constant), §17.49 already gives r>2s, r not equal to 3s or any s+z. Let y=z_i+z_j in (2s,3s) be any other occupied first-interval pair sum, with both z_i,z_j strictly intermediate. Suppose r=y. The cross at s+y between z_i and s+z_j alone includes the two directed terms of value 18(9-n(s+z_j)), because their bounded states are (9,9) and (9-n,9-n). For e<=3 this is at least 18*5=90>60. But H_s=1 in the opposite factor and r=y would force A_(s+y)>=1, impossible by the bounded coefficient equation. Thus r is none of the forced positive pair sums in (2s,3s). The binomial's other positive shifted terms start at r+s>3s. The opposite factor inherits all forced first/second-interval coefficients and 3s, which is fractional and nonleading. More generally the cross comparison can use any witnessed decompositions y=z_i+z_j whose directed increment exceeds the coefficient capacity; no global fourth-interval approximation is needed.

For e=2 the positive canonical mass of these inherited terms plus later leading is at least 23 (3 early units, A2 mass4, A3 mass2, leading1, and pair-counts 1,2,2,2 with masses4,3,3,3). For e=3 the six exact choices have inherited lower masses 24,27,30,32,37,37, respectively: sum 4 early units, A2 mass4,A3 mass2, leading1, and masses s3(9-n) for every nonzero complement count and other pair-count. No complementary n=0 optional state or A4 mass is used. These totals follow directly from the exact e=2 and e=3 signatures of §§17.46,51 and are a lower bound on the *opposite factor*, not merely on A. If two unit-constant binomials occur, apply the same position exclusion to each individually with the rest as opposite factor; their own shifted positive terms and the combined shifted constant cannot reach these inherited indices. This also follows directly for the earlier inherited subset s,E,2s,s+E,3s since both degrees are >2s and neither is any counted index.

**A nested unit-token bound.** For a polynomial of positive strict subunit constant, budget<=5 and raw constant count two, if it has at least five early unit coefficients then D<=17. Indeed for a product split 1*2 the maximum individual H early support capacities over the possible positive child budgets summing to <=5 are <=4 (for splits 1+4,2+3,3+2 the capacities are max(1,4),max(2,2),max(4,1)); no unit coefficient can lie outside the early support of a strict subunit child, as in §17.52, so a product root cannot attain five units. An outer addition with q1 leaves budget4,t1 and D<=16+1=17; q2 leaves budget3,t0 and D<=8+2=10. Unused budget<=4 has D<=12. This is a joint shape/token cap, not a free-form weighted cost claim.

**Eliminate the two budget-one outer binomial rows.** In the third row H has budget5,count2, constant in J. If e=2 or3 the full inherited mass gives D_H>=23+2=25 or>=24+2=26, contradicting J(5,2)'s Dmax24. If e>=4 H inherits at least e+1 early unit coefficients; at e=4 its shifted positions s+z have canonical mass >=2 each because 2<=n<=5. Thus D_H>=5+4+8+1+2=20 (early,2s,shifted,later leading,constant). At e>=5 D_H>=2e+8>=18, using only one token per shifted position. Both contradict the nested bound17.

In the first row H has budget6,count3, constant eta in E. For e>=4 its inherited mass gives D>=21 when e=4 and D>=2e+9>=19 when e>=5. A product count split1*3 has all individual early capacities <=4 at positive budgets summing to <=6, so cannot supply >=5 early units at strict subunit constant. Unused budget<=5 has D<=16, and an outer chain with q>=2 has D<=18 (q2 from b4,t1 plus two tokens) or <=11. Hence q1 is necessary, leaving a budget5,count2 child with strictly subunit constant, the same first positive indices and at least five early units. By the nested cap its D<=17, so original H D<=18, contradiction. For e=2,3 the inherited mass forces D_H>=26 or27. An addition root has D<=25 (q1 from b5,t2 Dmax24), so H must be a product with counts1*3. Its count-one constant is one since eta>1/3 and the other constant <=1. All unit early indices must lie in the other count-three child. Its H(b,3) capacity is <=2 for b<=4; hence budget split1+5 is necessary and the count-one child is a unit-constant binomial. Now the A branch is a product of two such binomials with K of budget5,count3. Apply the position restriction to both binomials. K inherits s, E,2s,s+E,3s, constant and later leading as just proved, so needs at least 2e+5>=9 support terms, exceeding M(5,3)=8. First and third rows are entirely excluded.

**Exclusive-position numerator rule.** Consider an early interval of a product F H with F(0)=1 and H(0)=eta, so a unit coefficient satisfies H_r+eta F_r=1. If H=G K with positive constants alpha,beta and r occurs exclusively in G's early support, the equation becomes
```
beta*(G_r+alpha F_r)=1.
```
If beta is a positive ternary rational with reduced numerator >1, this has no ternary-rational solution, since beta cannot divide one in Z[1/3]. In particular an opposite constant supplied by an even number of ternary tokens has even canonical mass and cannot be a single power of three. This is a ternary numerator obstruction to a nested exclusive position, even if external F can overlap. The general rule applies to the same normalized early convolution in any factor chain.

**The two budget-two unit-constant outer-factor rows.** Denote the branch F H with F budget2,count1, constant one; H constant eta in E or J. Here e=2 or3. If F has total D=2 then it is a unit binomial. If D=4, saturation makes it a product of two unit binomials. Either situation forces H to inherit at least 2e+5>=9 terms by the binomial exclusion and double-factor inheritance above; its M cap8 fails. Thus D_F=3 necessarily, so F=1+lambda X^a+X^b with 0<a<b and lambda a single ternary power <=1 (the two positive raw tokens must include a single leading unit; they cannot merge to one). Every early unit coefficient of A lies in the early support of H since eta<1. The three or four unit positions therefore require at least three distinct early positive H indices. The joint partial mass gives D_H>=ceil((23+t)/3)=9 for t=2 or3.

For the fourth row (budget4,t2,eta in J) a product root of H would split counts1*2, say G has one token and K has two. The exclusive-position numerator rule forces every early A unit position to belong to K's support. But its budget <=3 has H(b,2)<=2, contradiction. The only outer addition with D_H>=9 is q1 at budget4, leaving K of budget3,t1 with D>=8, hence saturated product of three one-token binomials. Its constant alpha is a strict subunit power of three. All three or more early A unit indices lie in K, whose at most three early positions arise from the three individual binomial degrees. Thus e=2 and all degrees are distinct within [s,2s). At least one of these positions has F coefficient zero (F has only two positive terms), so K's coefficient there equals one. Its corresponding binomial is the unique subunit-constant binomial, and the other two have constants one. The other K early coefficients are both alpha, strictly below one. At these two indices the two positive coefficients of F must respectively equal lambda and one. The two equations alpha+eta*lambda=1 and alpha+eta=1 force lambda=1,alpha=1-eta. Furthermore eta=alpha+delta for an outer single token delta. Thus 2alpha+delta=1 with positive ternary powers, forcing alpha=delta=1/3 (alpha<=1/9 would require delta strictly between 2/3 and1). The branch is then
```
(1+X^a+X^b)*[(X^c+1/3)(1+X^a)(1+X^b)+1/3]
```
with a,b,c distinct in [s,2s). If s=c there is no term at2s (no repeated minimal degree); if s=a or b the only contribution at2s is from F_s times the opposite early coefficient 1/3. Neither 0 nor1/3 equals A2=8/9. This closes the fourth row.

For the second row H budget5,t3,eta in E, a product split1*3 is also impossible by the numerator rule: the count-three child constant is eta because the count-one constant must be one (eta>1/3). Its reduced numerator 19 or11 forbids exclusive count-one child positions, and its H(cap,3)<=2 at budget<=4. Thus all at least three unit positions cannot be supplied. Only outer q1 or q2 can have D_H>=9, since q3 leaves b2 zero constant, D<=7 and unused b4,t3 max8 also fails. If q2 leaves K budget3,t1 D>=7, nonsaturation ceiling6 forces D=8, product of three one-token binomials. As in the previous paragraph, three distinct early degrees, an F-absent index and two F-overlaps force alpha=1-eta. But the two possibilities 8/27,16/27 are not powers of three. This also excludes any nested outer q1 leaving K budget4,t2 which itself has a constant addition q1 with D>=8 (the inner budget3,t1 child then has D>=7, hence saturated). An addition with q2 into that K would have D<=6 and unused b3,t2 has D<=6. The only remaining case is q1 followed by a product: H=G K + delta, with raw counts1*2 in G,K, delta one ternary token and G budget 1 or2, K budget 3 or2, sum <=4. The positive product must have at least three early support positions, and its early support cap H(x,1)+H(y,2)<=3 is saturated, with the supports disjoint and both nonempty. Thus e=2. Denote alpha=G(0) one token and beta=K(0) two tokens. At least one of the three unit indices is not in F, forcing the corresponding product coefficient one. This index cannot be exclusive to G because beta<1 (two-token parity); if exclusive to K it forces alpha=1. All G-exclusive positions now require beta*G_r+eta*F_r=1, with F_r a single ternary power.

There is no carry in the representation of eta with three tokens: choosing delta from its actual canonical digits yields
```
eta=19/27: beta=10/27 or2/3
eta=11/27: beta=2/27 or10/27.
```
For eta=11/27 both beta+eta<1, impossible. For eta=19/27, even the larger beta gives beta+eta/3<1, so at a G-exclusive early index F_r must be one. If beta=10/27 the required G_r=(1-eta)/beta=4/5 is not ternary. If beta=2/3 it is 4/9, canonical mass two. But G has budget<=2,count1,constant one: at D=4 it is saturated and integral, and at D<=3 any positive coefficient must be a single ternary power (one leading token and at most one other positive token). Neither permits 4/9. The nonempty G-exclusive support gives the contradiction. This exhausts the second row.

**Current ordinary endpoint.** All four rows in §17.55 for (3,5;20,223) fail, including every smaller x covered by that peak. Only the (a,x,y,p,q,u,v)=(19,12,6,4,5,80,241) group remains for the symbolic budget-37 proof, with 37 preliminary branch rows, not necessarily realizable. The universal 38-term result remains unchanged. A 39-term theorem requires complete elimination or replacement of this final group. The nested inheritance, unit-token cap and exclusive-position numerator rule are general necessary conditions in the stated ordinary normalized grammar; no fixed numerical exponent, weighted intrinsic cost or unrestricted sharing claim is made.



17.57. Internal pure-power multiplier obstruction and the universal 39-term support theorem (24 December 2026).

**Overlap and proof-chain audit at 45cc763be6b592179cf6a425a68064e7a691867e.** Checked THEORY.md, both topical indexes, canonical §§10–13,16.3,17.6,17.21,28,31,42–45,49–56, the canonical ternary digit map, fixed-defect rank shells, ranked-residue windows, sparse-digit/cube rigidity and weighted normal form. The ordinary 38-term theorem (§17.45), first-interval mask, inverse-carry partition and H/M recurrences are prior. The new strict synthesis uses *internal* support-root decomposition at the three surviving high-count states and the fact that an exclusive coefficient with unit reduced numerator imposes a pure-radix multiplier regardless of how small that coefficient is. This closes the final budget-37 group of §17.56. The ordinary low-defect and stabilization background remains Altman [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). The particular finite symbolic support theorem here is internal work; no unrestricted support or literature-priority claim, no fixed numerical target.

**Last group and exact constants.** For (p,q;u,v)=(4,5;80,241), the peak row (a,x,y)=(19,12,6) is the only remaining budget-37 group by §§17.49–56. The first state (i,j)=(1,79), second (I,J)=(4,67) and R=6561 are obtained by the bounded linear equations of §17.13. The third-state equation L(R-3*(383+79m)) has solutions only at m=10,11,12, giving (2,32),(5,20),(8,8) respectively. Since m<=e, the first positive interval [s,2s) contains at least eleven distinct occupied indices, each with A coefficient lambda=1/27. This is independent of the structural budget. From §17.50 the last numerator group has 37 positive-chain budget/token rows, before the full constant filtration.

For each row b,k0,x1,x2,h,l,M1,M2,eCap enumerate exact constant-token partitions using the initial multiset (1,1,2,2,3,3,4,4) for 80/81. Inverse-carry refinement replaces one denominator d by three d+1, deduplicates sorted lists, and stops at h*l+k0 tokens. For each multiset enumerate all nondecreasing h- and l-tuples of nonnegative denominators no larger than the largest entry. Keep them if their cross pair-sum multiset is contained in the refined list, leaving k0 outer tokens; require child constants c1,c2<=1 and c1+c2>=lambda (the coefficient cap). Deduplicate rational pairs at a common denominator. Exact arithmetic gives 148 distinct row/constant pairs across the following 37 rows. The table records prior rows, number of exact constant pairs, and number after the early mask.
```
b,k0,x1,x2,h,l,M1,M2,eCap         pairs  kept
1,1,1,10,1,7,2,64,17               4     4
1,1,1,10,1,9,2,64,17               5     5
1,1,2,9,1,7,4,32,10                4     0
1,1,2,9,1,9,4,32,10                5     0
1,1,3,7,3,3,2,32,16                0     0
1,1,3,8,3,3,2,64,32                0     0
1,1,4,7,1,7,16,8,10                4     0
1,1,4,7,1,9,16,8,10                5     0
1,1,4,7,3,3,4,32,17                0     0
1,1,5,6,1,7,32,4,17                4     0
1,1,5,6,1,9,32,4,17                5     0
1,1,5,6,3,3,8,16,11                0     0
2,1,3,7,3,3,2,32,16                0     0
2,2,1,9,1,6,2,64,17               11    11
2,2,1,9,1,8,2,64,10               16     0
2,2,2,7,2,3,2,32,16                1     0
2,2,2,8,1,6,4,32,10               11     0
2,2,2,8,2,3,2,64,32                1     0
2,2,2,8,2,4,2,64,17                1     0
2,2,3,6,3,2,2,32,16                1     0
2,2,3,7,2,3,4,32,17                1     0
2,2,3,7,2,4,4,32,10                1     0
2,2,3,7,3,2,2,64,32                1     0
2,2,4,6,1,6,16,8,10               11     0
2,2,4,6,1,8,16,8,10               16     0
2,2,4,6,2,3,8,16,11                1     0
2,2,4,6,3,2,4,32,17                1     0
2,2,4,6,4,2,4,32,17                1     0
2,2,5,5,1,6,32,4,17               11     0
2,2,5,5,2,3,16,8,11                1     0
2,2,5,5,2,4,16,8,10                1     0
2,2,5,5,3,2,8,16,11                1     0
2,2,5,5,4,2,8,16,10                1     0
2,2,5,5,6,1,4,32,17               11     0
3,2,2,7,2,3,2,32,16                1     0
3,2,3,6,3,2,2,32,16                1     0
4,4,2,6,2,2,2,32,16                9     0
```
For the early mask, the exclusive support of child 1 is permitted only if lambda/c2 is a ternary rational <=1, equivalently the reduced numerator of c2 is one and c2>=lambda. The analogous test holds for child 2. When both exclusive masks are permitted, the first-interval count is <=H1+H2; if only one is permitted it is <=the corresponding child's H; if neither, it is <=min(H1,H2). Keep only capacity >=11. These are necessary upper bounds on the actual union of occupied early indices. They use no assertion about simultaneous attainment of coefficient values. The mask leaves three row types with twenty distinct constant pairs:
```
b,k0,x1,x2,h,l   c1          c2
1,1,1,10,1,7    1           {79,77,71,53}/81
1,1,1,10,1,9    1           {79,77,71,53}/81 or 239/243
2,2,1,9,1,6     1           {78,76,74,70,68,62,52,50,44,26}/81
2,2,1,9,1,6     1/3         26/27
```
The third line contains 78/81=26/27. The raw constant count of the second child is 7,9,6 respectively; its canonical mass is seven in the first line, seven or nine in the second, six in the last two. Thus no surviving constant has canonical mass <=3.

For exact reproduction the partition loop is the same as §17.54:
```
for U in refinements(canonical80, h*l+k0):
  for sorted I length h, sorted J length l with entries 0..max(U):
     V=multiset(i+j for i in I for j in J)
     if V is not contained in U: continue
     c1=sum 3^(-i); c2=sum 3^(-j)
     if c1>1 or c2>1 or c1+c2<1/27: continue
     retain reduced pair
for each reduced pair:
  a = (reduced numerator c2 ==1 and 27*c2>=1)
  b = (reduced numerator c1 ==1 and 27*c1>=1)
  Hcap=H1+H2 if a and b else H1 if a else H2 if b else min(H1,H2)
  retain if Hcap>=11
```
All arithmetic is bounded integer arithmetic at common powers of three, and every supplied raw token has nonnegative denominator exponent since the corresponding normalized coefficient is <=1.

**General internal binomial multiplier test.** Suppose a positive normalized polynomial P has a first interval [s,2s) containing at least two occupied indices with the same coefficient lambda=3^{-k} (other indices in that interval may be absent). If P=(X^r+delta)K with positive constants and K nonconstant, at least one such occupied coefficient is exclusive to K's positive support because the binomial child has only one positive index. For t in [s,2s) the term X^r K_t cannot combine two positive exponents since each is >=s. At the exclusive index, lambda=delta K_t. Because K_t is a ternary rational, the reduced numerator of delta must divide one, hence delta is a power of three. Consequently
```
s3(P(0))=s3(K(0)) <= t_K
```
where t_K is the supplied raw constant-token count of K. This useful condition depends on the reduced numerator, not on lambda being exactly one. It applies equally after an outer constant addition (to its positive child) or an overall power-of-three rescaling of the relevant coefficient. It does not say that every fractional coefficient must have a pure-power opposite multiplier, only the stated exclusive unit-numerator position.

**Internal high-cardinality root sieve.** In each of the three surviving types, the count-one budget-one factor is binomial (X^r+gamma). Write H for its opposite factor, with constant eta from the table. Since eta>1/27 and r>=s by positivity, r cannot occur in [s,2s): there it would itself contribute eta, larger than the required A coefficient 1/27. Hence r>=2s. The first interval of H is exactly the same occupied set as A, and each coefficient there is 1/(27*gamma), a reciprocal power of three for both gamma=1 and gamma=1/3. Thus H has at least eleven early coefficients of the same pure reciprocal-power value; its constant is strictly positive. The possible high-cardinality root modes of H are completely determined by the existing H recurrence. Evaluate the addition, product and unused terms of §17.28 keeping only upper early count >=11:
```
budget,count     unused H   permitted additions (q,child b,t)   permitted products (b1,b2,t1,t2)
9,6                  9     none                                  (2,7,2,3),(3,6,3,2)
10,7                 9     (1,9,6)                               none
10,9                 9     none                                  (3,7,3,3)
```
Product orientations are unordered. For reproducibility loop q=1..min(b,t), require H(b-q,t-q)>=11; for products loop 1<=x<b, positive h|t, require both H states positive and H(x,h)+H(b-x,t/h)>=11. Using full b in the product split covers unused child budget by monotonicity. The single allowed additions and four allowed product shapes above follow without factor-value searches. The small factors in every product have support bound M(2,2)=2 or M(3,3)=2, so each is a normalized monic binomial. Opposite constant-token count is at most three.

For state (9,6) every allowed product therefore gives a pure-power binomial constant by the internal multiplier test; the constant of the entire product has canonical mass <=3. But the actual constant eta in this state has canonical mass6. Contradiction. For state (10,7) the sole outer addition supplies one raw token leaving a positive-constant child with budget9,count6. Its first interval remains unchanged, and since eta has canonical mass7, that child has mass6: subadditivity of canonical digit mass under the outer one-token addition gives a lower bound six while raw count gives the upper bound. Thus the already excluded state (9,6) applies to this child. Finally for state (10,9) the only possible product has small binomial count3 and opposite child count3. The same multiplier test forces canonical constant mass <=3, contrary to its actual mass seven or nine. This eliminates every one of the twenty last row/pair possibilities. No use of approximate early coefficient positions, max-degree cutoff or unsupported realization assumption is made.

**Universal theorem through 39 terms.** The exact symbolic replay in §17.49 begins with 8,688 raw budget-37 tuples, 5,591 in the required high-addend band; removing globally treated classes gives 4,318, and interval/lattice filtering gives 145 rows in 34 distinct numerator groups. The succeeding general shape, joint support/token, exact interval signature, constant partition, and nested coefficient arguments of §§17.49–57 either replace or exclude every group at its peak factor budget, hence also at smaller budgets of that pair. In particular the sole final group 80/241 is now excluded as above. All lower budgets were covered by §17.45 and earlier. Applying the same induction over integral products, full constant deletions, shifts and fractional splits as §17.6 to budget<=37 therefore gives
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=38.
```
In particular **every monic unit-coefficient polynomial with at most 39 terms** satisfies the support recurrence. By §§10,13 the corresponding ordinary and stable asymptotic formula is
```
C(3^j P(3^k)) = 3*k*deg(P) + 3*j + R_direct(supp P)
```
for all sufficiently large k under the stated uniform dilation hypotheses (for nonconstant P), simultaneously for j>=0. These evaluations are stable. The same proof does not assert equality at small k, for nonunit coefficients, or arbitrary positive integers. A strict improvement requires R_direct>=39, G_st>=38 and at least 40 unit coefficients. Next open symbolic budget is 38. The row enumeration is exact and finite in supplied budgets and coefficient constraints; actual exponent gaps are never enumerated. The pure-power multiplier test and high-cardinality root sieve are useful independently of this endpoint.



17.58. Budget-38 exact joint screen and a uniform four-coefficient binomial obstruction (24 December 2026).

**Overlap audit at 4699728ae4717cd56f03eedf2dde3c857f0a8acd.** Checked THEORY.md, both topical indexes, canonical §§10–13,16.3,17.21,28–29,31,33,45–57, fixed-defect rank shells, ranked residue windows, sparse-digit/cube rigidity, canonical ternary digit map and weighted normal form. The universal 39-term theorem in §17.57 is prior. This extends the exact symbolic enumeration one budget further and combines the earlier shape/interval/positive-mass filters *before* the former per-pair exclusions. A new four-coefficient obstruction uses the Newton valuation slope to prevent a possible fourth-index leading coefficient, eliminating eight groups uniformly without enumerating their constants. Literature background: Altman [1603.06122](https://arxiv.org/abs/1603.06122), Altman–Arias de Reyna [2111.00671](https://arxiv.org/abs/2111.00671). The 40-term theorem is **not** proved here; no fixed-target or arbitrary weighted-cost assertion.

**Exact budget replay and regression.** Extend the exact ordinary constant-cost DP of §17.33 from E(33)=177147 to E(34)=236196, checking divisors up to sqrt(n), the successor, and only 2<=k<=n/2 with k<=E(b-1-lb(ceil(n/2))) for any improving sum, stopping at lb(n). Here b is the current best cost, updated on finding a smaller one. The extension uses 282154 non-successor sum tests and 336080 divisor-pair relaxations before early termination; C(236196)=34. All previous constants unchanged. Use the §17.49 raw enumeration exactly, with a+x+y=B, x,y>=2, 3p,3q<a, p<=q, x<=y if p=q, omitting p=1 and p=2,q<=6 (their complete proofs already apply throughout this bounded denominator range). Use T(2)=1,T(3)=2,T(x)=E(x) otherwise; enforce digit mass, sum-of-constants, growth, exact two coefficient states and chain test, then the high-addend band. Restrict numerator loop lower bounds to
```
u>=max(1,ceil((P Q-E(a))/(Q-1))),
v>=max(1,ceil((P Q-E(a))/u),ceil((P Q-u Q)/P)),
```
with u<P,v<Q and units mod3. These follow from N=P Q-uv<=E(a) and uQ+vP>=PQ; they are lossless. Bounded linear equations can be checked by extended Euclid: with g=gcd(u,v), solve a0≡(z/g)*(v/g)^(-1) mod (u/g) when g divides z; restrict to ceil((z-u Q/3)/v)<=a<=floor(z/v), 0<=a<=P/3. This finds all states, and avoids scanning the whole larger denominator for every equation.

For each distinct remaining constant pair, apply the §17.13 Boolean monoid screen (first two states unique), early-overlap and nonmultiple test of §§17.16,29, and exact lattice prefix through 64; reject only an empty state equation or the §17.24 certified binomial-gap condition (A_s=1, zero A above until zero prefix state and L(R-6ij) empty). Stop on any branch or unclosed prefix, conservatively retain it. The full counts, including regression:
```
B raw   high  equal complements  symmetric 3,4  after classes  interval/lattice residual  peak groups
37 8688 5591        747             526           4318           145                       34
38 13588 8914       992             672           7250           277                       61
```
At B=38 the staged rejection counts are 4108 at the third equation,1922 at the fourth via unrestricted interval monoid,883 by an empty exact lattice equation,60 by the binomial-gap replacement,277 nonlattice necessary rows. No unclosed lattice branch or nonunique first/second state occurs in these candidates. Group by (p,q,u,v) and take largest A-budget x as before. This does not imply any residual row is realizable.

**Joint partial-mass screen (reusable implementation).** Use the exact signature lists of §§17.46,51 for e<=3 and enumerate actual complement and O states for each signature, including absent zero-multiplicity positions. Keep simultaneous lower support S and positive canonical token mass w of A, as in §17.46; where a leading position is justified add it. For e>=4 retain the bounded monoid of §17.49 and simultaneous lower vectors of §17.50, with e-fold sumset (including zero increments), third/fourth equations and minimum possible A digit mass over second-interval counts 2..e+1. These are conservative bounds in the relaxed cases. Do not independently combine minima from different passing signatures. Pareto-delete dominated larger lower vectors. Use the following common terminal check:
```
pass(eCap, Smax, Dplus):
  for e=0..min(eCap,Smax-4):
    if any (S,w) in lower_vectors(e) with S<=Smax and w<=Dplus:
      return true
  return false
```
All peak pairs here have positive A_s and strictly fractional positive A_2s, so the e+4 minimum support and the later-leading rule apply. Test each of the four possible normalized shapes:
- Spine with constant mass w0: eCap=x-w0-2, Smax=x-w0+2, Dplus=x-w0+1 (sum nonleading positive raw tokens plus leading).
- Zeroed branch: x-w0>=2 is necessary for a genuine branch, use Smax=1+2^(x-w0), eCap=2^(x-w0)-2 conservatively, Dplus=2^(x-w0).
- Positive branch under a constant chain: enumerate b>=1, 1<=k0<=b, child budgets x1<=x2, x1+x2<=x-b, positive raw counts h,l satisfying hl+k0>=w0 with parity equality. As in §17.49 use eCap=H1+H2-1, or max(H1,H2)-1 if A_s=1. For every pair of nondominated joint upper states (D1,S1) from J_(x1)(D1,h) and (D2,S2) similarly, test pass(eCap,S1*S2,D1*D2-h*l). A single successful simultaneous comparison retains the row. J is the exact free-position support envelope of §17.31; it remains a necessary capacity test for prescribed positions, not an attainment theorem.
- Outer nonconstant product: enumerate p1+p2=p, u1*u2=u, 0<u_i<3^p_i, child budgets summing <=x and raw counts >=canonical respective masses, with parity. Require constant sum>=A_s; use exact exclusive masks based on divisibility of the reduced numerator of A_s by the opposite numerator and coefficient quotient <=1 (if only one permitted use the corresponding H, if neither use min). Apply identical joint state capacity test.

One may memoize lower_vectors(e) per numerator pair. The support recurrence and token state dominate the old unconditioned shape bound; no degree truncation is added. At B=37, prior to pair-specific exclusions this replay retains eleven groups, including 80/241 with its previous 37 positive rows and the exact e<=3 refinement of the 20/223 and 26/191 row counts; later §§17.52–57 are not reapplied automatically to the new budgets. At B=38 it reduces 61 peak groups to the following 24 (Z zeroed, P positive-chain, O outer product; column P is the surviving budget/token rows):
```
(a,x,y,p,q,u,v)               modes     P     O
19,13,6,4,5,80,241              P       162    0
22,9,7,5,6,242,727              P         7    0
23,9,6,3,5,20,223              ZP        70    0
23,10,5,3,5,26,191             ZP        27    0
24,8,6,3,5,23,151              ZP        62    0
25,7,6,3,5,10,233              ZP         4    0
25,7,6,3,5,11,232              ZP        26    0
25,7,6,3,5,17,209               P        15    0
25,7,6,3,5,22,155               P        22    0
25,7,6,3,7,26,2107              P         3    0
26,5,7,3,5,1,242                Z         0    0
26,6,6,3,5,2,241               ZP         6    0
26,6,6,3,5,4,235               ZP         1    0
26,6,6,3,5,5,223                P        13    0
26,6,6,3,5,8,227               PO         5   22
26,8,4,4,5,80,163               P         8    0
27,5,6,2,7,7,1667               P         4    0
27,6,5,4,5,61,182               P         2    0
27,6,5,4,5,65,178               P         2    0
27,6,5,4,5,67,176               P         2    0
27,7,4,4,5,71,172               P         5    0
27,6,5,4,5,73,170               P         2    0
27,7,4,4,5,77,166               P         5    0
27,7,4,4,5,79,164               P         5    0
```
All other groups are excluded by this joint necessary screen. No spine survives. These row counts are capacities, not examples of compression.

**Uniform binomial-cap-four exclusion for symmetric (4,5) pairs.** For the eight displayed pairs with p=4,q=5 and u+v=243, each retained positive row has one child with support cap two, the other cap four, and early cap e<=1. This is directly checked by the recurrence above: for u=61,65,67,73 the two rows are
```
1,1,1,4,1,4,2,4,1
1,1,2,3,2,2,2,4,1
```
for u=71,77,79 the five rows are
```
1,1,1,5,1,6,2,4,1
1,1,2,4,2,3,2,4,1
1,1,2,4,2,4,2,4,1
1,1,3,3,2,3,4,2,1
1,1,3,3,3,2,2,4,1
```
and for u=80,v=163 the eight rows are
```
1,1,1,6,1,7,2,4,1
1,1,1,6,1,9,2,4,1
1,1,3,4,3,3,2,4,1
2,2,1,5,1,6,2,4,1
2,2,2,4,2,3,2,4,1
2,2,2,4,2,4,2,4,1
2,2,3,3,2,3,4,2,1
2,2,3,3,3,2,2,4,1
```
In every row the branch is (X^r+gamma)H with H positive constant eta and support <=4. The state lattice gives (i,j)=(27,27),(I,J)=(18,18), so A_s=1,A2=2/3. For e=0, m=0, the third and fourth states are (15,15),(13,13), giving A3=5/9,A4=13/27. For e=1, A_(s+z)=1/3 from n=2, third state is (15,15) or (6,6) according as m=0 or1. The fourth A coefficient cannot be one: at m=0 the endpoint cross is 1134>9u (9u is the capacity for A4=1), and at m=1 the single intermediate is z=3s/2, so its complement is s+z, adding 486 to the endpoint base648, again >9u. The binomial lemma §17.49 therefore applies at e=1: A3,A4<1, 2s/z cross972>9u, and s+z fractional. H needs at least 2e+3=5 support terms, impossible.

For e=0 with r>s, gamma must equal one since A_s=gamma H_s=1. By positivity r>=2s; r=2s or3s forces A3 or A4>=1, impossible. Thus H inherits s,2s,3s (shifted positive terms start above3s and r is not3s). The last is fractional, so including H constant and later leading requires >=5 support. For r=s put H_n=H_(ns). The four coefficient equations are
```
gamma H1+eta=1
gamma H2+H1=2/3
gamma H3+H2=5/9
gamma H4+H3=13/27 .
```
If eta=1, H1=0 and H2=2/(3 gamma)>=2/3>5/9, contradiction to nonnegative H3. Otherwise H1>0. If H2=0, then H3=5/(9 gamma)>=5/9>13/27, contradiction to nonnegative H4. Hence H1,H2 are both positive. At least one of H3,H4 is positive by the last equation. Now the outer factor A has v_3(A4)=-3 with Newton slope from §17.1, hence -3>=-4+4*(4s)/deg(A), equivalently deg(A)>=16s. Since r=s, deg(H)=deg(A)-s>=15s: none of H1,H2,H3,H4 can be its leading coefficient even if equal to one. H thus has at least three positive nonleading terms, constant and separate leading, more than four. This excludes every possible constant pair, including subunit gamma and eta, without a partition scan. The mechanism generalizes: a declining positive four-coefficient prefix can force the first two quotient coefficients nonzero and one of the next two nonzero, while a valuation slope rules out folding any into the leading position.

**Current budget38 obligations.** Exactly sixteen of the above 24 peak groups remain in this conservative screen after removing the eight symmetric groups, with preliminary row counts as displayed. The generalized theorem is still at 39 terms (§17.57); none of these sixteen is claimed realizable, nor is the 40-term extension proved. The uniform first-four-equation obstruction and joint state pipeline are reusable for larger budgets, independent of numeric exponent gaps.


17.59. High-constant early exclusion and exact constant partitions at budget 38 (24 December 2026; replay corrected).

**Overlap audit at 44bd23fd7c9c6c6c4b8a119c5656ce6de1549ddb.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–58, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, ternary digit map and weighted normal form. Exact inverse-carry partitions and H support envelopes are prior; the new step is coefficient domination by the opposite constant, combined with exact partitions at this budget. Strict extension, not a 40-term theorem. Background: [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/abs/2111.00671). The initial §17.59 replay had an erroneous multiset restoration in backtracking; the exhaustive table below corrects it and explicitly excludes all additional cases. The result of the two group exclusions is unchanged.

**Early domination.** If the positive branch is F H under a chain altering only the constant, and H(0)=eta>0, then A_r>=eta F_r for every positive r. In particular no positive unit coefficient of F is possible at any position where A_r<eta. Do not extend this statement to arbitrary fractional coefficients of F. At an early pure reciprocal coefficient lambda, an exclusive positive term is possible only if the opposite reduced numerator is one, since all coefficients belong to Z[1/3].

**Reproducible constant partition procedure.** In the following rows the total raw constant count equals the canonical digit mass, so no inverse carries. Enumerate nondecreasing exponent lists a of length h and b of length l, each in [0,max(U)], where U is the multiset of canonical reciprocal-power exponents. Test that the multiset of all a_i+b_j is contained in U, with k0 entries left over. Retain pairs whose constants are each <=1. An efficient equivalent method chooses each b_j in turn while subtracting one occurrence of every a_i+b_j; after each candidate (even a failed one), restore those **same a_i+b_j** entries. Never restore a_i alone. Deduplicate actual rational constants. This fixes the earlier replay undercount.

For (5,6;242,727), U=(1,1,2,2,3,3,4,4,5,5); exact row counts in §17.58 order are 5,5,0,0,16,3,3. Rows1–2 have F(0)=1 and H(0)=(242-3^j)/243, j=0,...,4. Row5 has F(0)=1 and H(0)=(242-3^j-3^k)/243, 0<=j<=k<=4 (15 possibilities), or F(0)=1/3,H(0)=80/81. Rows6–7 have the identical three pairs (2/3,40/81),(4/9,20/27),(10/27,8/9). All others empty. The first/second states are (1,241),(4,229). Exact signatures for e<=2 fail, while every occupied coefficient in [s,2s) is 1/81, so at least four such indices are required. In rows1 and5 F is a monic binomial and all possible eta>1/81; no early position can occur in F, irrespective of gamma. H can supply at most H(7,9)=3 or H(6,8)=3 respectively. In row2 H(6,9)=2. F has budget two with constant one and one raw constant token; it has at most one early fractional positive term when D<=3, since one positive token must be its leading unit. If D=4 then by §17.51 it is a product of unit-constant binomials, hence integral; any unit term is prohibited in this interval by eta>1/81. Thus the total is at most three. For rows6–7, both reduced constant numerators exceed one; therefore all four early reciprocal coefficients must occur in both supports. H(2,2)=1 and H(3,2)=2 respectively for F, contradiction. All seven rows fail.

For (3,7;26,2107), U=(1,1,2,2,3,3); exact counts 3,7,2. Row1 gives (1,(26-3^j)/27) j=0,1,2. Row2 gives (1,(26-3^j-3^k)/27), 0<=j<=k<=2, or (1/3,8/9). Row3 gives (2/3,4/9),(4/9,2/3). Every row has a binomial F (support cap two) and H support cap four. The first/second states are (1,676),(1,598) in L(z)={(i,j):2107i+26j=z,0<=i<=9,0<=j<=729}. For e<=2 all second-interval states are (1,676-78n), n=0,1,2,3, and third states (1,529-78m), m=0,1,2. The bound n<=e+1 follows from unique complementary partners among first-interval positions; m<=e since s has no partner summing to 3s in the strict interval. Thus every occupied coefficient in [s,3s] is 1/9, including s,2s,3s. Every eta>1/9, so r>3s. H inherits all three fractional coefficients divided by gamma. In rows1–2 gamma=1 or1/3, giving 1/9 or1/3, respectively; H's constant and separate leading term give at least five support terms, contradiction. In row3 gamma=2/3 or4/9, the quotient 1/6 or1/4 is not ternary rational. All rows fail.

17.60. Zero second-interval coefficient obstruction at (2,7;7,1667).

**Overlap audit at 44bd23fd7c9c6c6c4b8a119c5656ce6de1549ddb.** Same-pair budget-37 coverage, §17.58 shape screen, §17.49 binomial position rule, §17.54 constant partition algorithm, and the above coefficient domination are prior. New ingredient: an absent s+z forces a binomial shift to avoid the entire early interval, even where both constants are subunit and direct early coefficient bounds would allow overlap.

The canonical constant 7/9 uses U=(1,1,2). All four surviving shape rows use exactly three raw tokens. The exact partition counts are 2,2,2,5, with pairs in row order
```
(1,2/3),(1,4/9)
(1,2/3),(1,4/9)
(2/3,1),(4/9,1)
(1,1/3),(1,1/9),(1/3,1),(1/3,1/3),(1/9,1)
```
The bounded states for s,2s are (2,461),(1,304). At any s+z for intermediate z the ordered pair count is at least two: L(R-3*n*2*461) gives (0,147) for n=2 and is empty for n>=3. Consequently A_(s+z)=0 whenever such z exists. Third states are (1,241),(0,84) for m=0,1; m>=2 is empty. Thus A_3s<=1/3. Exact e=0 replay is empty and e<=2 in every shape row. There is at least one intermediate z with A_z=A_s=2/3.

Whenever a binomial (X^r+gamma) occurs with opposite factor H(0)=eta, r>=s by positivity. If r=s then for any intermediate z, A_z=gamma H_z, since z-s<s and H has no positive exponent below s. Thus H_z>0 and A_(s+z)>0, impossible. If r=z for any intermediate z, H_s>0 (r>s), and the same contradiction follows. Since all positive indices in (s,2s) have coefficient 2/3 and are listed among the intermediates, r>=2s. This argument is valid for every gamma,eta>0 here.

Row1 has binomial constant gamma=1 and eta>=4/9. Then r=2s is impossible by A_2s=1/3<eta, and r>2s forces H to inherit s,z,2s, all fractional, plus its constant and distinct later unit leading term, contradicting cap four. Rows2–3 have the binomial with gamma=2/3 or4/9 (support cap two on that child), eta=1; again r>2s, but H_2s=(1/3)/gamma is 1/2 or3/4, impossible in Z[1/3]. In row4 the budget-one child is binomial. For gamma<1 we have gamma<=1/3 and r>=2s forces A_s=gamma H_s<=1/3, impossible. For gamma=1, r>2s fails the same support cap four as row1. At r=2s, shifted H_s=2/3 forces A_3s>=2/3, contradiction. This closes every row.

**Endpoint.** Thirteen of the original sixteen groups from §17.58 remain. The proved universal range stays at 39 terms. The corrected constant replay and absent-index obstruction are generic normalized grammar tests, not numeric exponent searches.



17.61. Shifted constant-one mass and low-budget unit packing: three further budget-38 groups (24 December 2026).

**Overlap audit at f2c2e949f56e0cfa86a61efc1235381295bbdca9.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–60, sparse-digit rigidity, fixed-defect rank shells, ranked residue windows, canonical ternary digit map and weighted normal form. §17.51's nonsaturation bound, §17.53's overlap price, §17.55's early unit packing and §17.56's binomial inheritance are prior. The present strict extension combines these with small-constant overlap and three specific remaining peak groups, obtaining degree-independent exclusions rather than new numerical tests. Background: [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/abs/2111.00671).

**Small-constant saturated packing lemma.** In the ordinary normalized positive grammar, suppose H has budget b<=4, constant eta=3^-d with d>=2, and at least two early unit coefficients (in [s,2s) measured from its first positive exponent). Then its total raw count is <=3*2^(b-2) if b>=2. Otherwise saturation D=2^b by §17.51 implies a product of b positive-constant unit-leading binomials, each constant a reciprocal power of three. Each raw early contribution uses just one positive binomial term with every other factor constant; its coefficient is eta divided by that factor's constant. An early unit sum either uses one contribution of coefficient one or at least three pure reciprocal powers (two such powers cannot sum to one). Without a singleton, two distinct early units need at least six factors. With a singleton, all other constants equal one and the sole subunit constant is eta. The remaining at most three raw early contributions each equal eta, whose sum <=3/9<1. Both cases contradict two distinct early unit coefficients. This provides a reusable sharp exclusion of saturation in the low-budget small-constant regime; no weighted arbitrary-fee assertion.

**Zeroed peak (3,5;1,242).** At x=5, the canonical constant 1/27 consumes at least one addend unit, leaving at most four for the positive-degree shifted child. §17.58 retains only this zeroed mode, and its exact e<=3 signatures fail. The first two states are (9,9),(8,8). Each first-interval occupied index has A coefficient one, A_(2s)=8/9. For e=4,5,6 every s+z for the e intermediate indices has count 2<=n<=e+1<=7 and state (9-n,9-n), strictly fractional positive. The positive canonical mass is >=(e+1)+4+e+1=2e+6 (early,2s,shifted s+z, separate later leading). For e>=7 just the early positions,2s and later leading give >=e+6>=13. The normalized child after removing its first-exponent shift has constant one and a fractional coefficient, hence by §17.51 D<=12 at budget four. Every possible e contradicts this bound. No relaxed fourth-interval enumeration is needed.

**Peak (3,5;4,235).** At x=6 the only surviving modes are zeroed and the positive-chain row (1,1,1,4,1,1,2,16,7) in §17.58's notation. Exact e<=3 signatures fail. The first states are (9,18),(7,14), with A_s=1, A_2s=7/9 of mass3. The bounded second-interval states are (9-2n,18-4n), n=0,...,4; n>=5 is impossible. In particular every s+z has count n>=2 and strictly fractional positive A coefficient. Therefore the positive canonical mass >=(e+1)+3+e+1=2e+5>=13. The zeroed child has budget <=4 (constant mass of 4/27 is two) and shifted constant one with fractional coefficient, impossible by D<=12.

In the positive row write A above its constant as (X^r+gamma)H. Since at least five early unit indices are needed and the binomial has only one positive exponent, at least one unit is exclusive to H and forces gamma=1. H(0)<1. Positivity gives r>=s; exactly as in §17.52, r in [s,2s) is impossible, since r=s or r=z would force A_(s+z)>=1 while these coefficients are fractional. The third states are (5-2m,64-4m), m=0,1,2, otherwise empty, so A_3s<1 excludes r=2s. For r=s+z the forced convolution at 2s+z includes the cross iJ+jI=252>24=(R-9v)/3; an A coefficient one there is impossible. Thus no r is any of the s+z indices, and all shifted positive terms start above 3s. H inherits the e+1 early units, 2s, and s+z, plus a distinct later leading term. Its positive mass >=2e+5 and constant mass >=1; D>=14. At budget four this requires saturation, but a product of four binomials has at most four distinct early positive positions, fewer than e+1>=5. Both modes fail independently of the particular constant partition.

**Peak (3,5;2,241).** At x=6 the first/second states are (9,9),(8,8), A_s=1 and A_2s=8/9. At s+z the state is (9-n,9-n), n=2,...,8 (n<=e+1 for e<=7). Third states are (7-m,34-m), m=0,...,7, otherwise empty. The coefficient-one cross capacity is 6. Exact e=0 fails. For the zeroed mode the remaining budget <=4 follows from the constant mass two; shifted constant one with fractional coefficient again gives D<=12. At e>=3 and <=6 the early/second-interval mass alone with separate leading is >=2e+6, and at e=3 use the stronger fact n<=4 gives each shifted mass >=2, making >=15. For e>=7 early+2s+leading gives >=13 without using shifted positions. At e=2 the two shifted masses are each >=2, and A3 has mass >=2 (m<=2); total >=3+4+4+2+1=14. At e=1, n=2 gives shifted mass3. If z<3s/2, the distinct position 2z in (2s,3s) has count one and contributes A coefficient 8/9 of mass4. If z>3s/2, m=0 and the fourth cross base is i*b3+j*a3+IJ=433. The complement 4s-z has n=0, so its state is absent or (9,9), adding 0 or162 to the cross. L(2187-3*433)=L(888) and L(2187-3*595)=L(402) are both empty (241a+2b with 0<=a<=9,0<=b<=81). If z=3s/2, m=1 gives third (6,33), the fourth cross is 351+64+126=541, state L(564)=(2,41), so A4 has mass2. Early,2s,s+z,3s,4s and later leading then give >=2+4+3+2+2+1=14. All zeroed modes fail.

The positive-chain rows remaining in §17.58 are
```
1,1,1,3,1,1,2,8,3
1,1,1,4,1,1,2,16,7
1,1,2,2,1,1,4,4,1
1,1,2,3,1,1,4,8,3
2,1,1,3,1,1,2,8,3
2,1,2,2,1,1,4,4,1
```
Each uses exactly two raw constant tokens (one outer, one product), so both are 1/27 and the branch constant is 1/27. Its two constants are reciprocal powers with product 1/27. To produce an early unit their sum must be >=1; if both subunit they are at most 1/3 each. Thus, in some orientation F(0)=1,H(0)=1/27. There are >=2 early unit positions.

First suppose H budget<=3, including either orientation of all rows except row2. At an early unit, H_r+(1/27) F_r=1; if F_r>0 then H_r lies in [26/27,1), of canonical mass >=6 (all first three ternary digits are twos). Together with another early positive H coefficient and the constant token this needs D_H>=8. H budget<=2 is impossible. At budget3 it requires saturation, a product of three binomials. Its early coefficients have at most three raw reciprocal powers, because only one factor may contribute a positive exponent at an early position; a fractional number in [26/27,1) cannot have that few tokens. Hence F has no early exponents. H inherits all early units, and A_2s=H_2s+(1/27)F_2s (no positive-positive cross). Thus H_2s is in [23/27,8/9], positive fractional of mass >=4 (three reciprocal powers summing below one give at most 7/9). Counting its at least two early unit positions, this fractional coefficient, constant and separate later leading gives D_H>=8. Again saturation is required, now excluded by the small-constant saturated packing lemma. This covers all rows with both budgets <=3. If row2 has subunit constant on its budget-one binomial, it cannot supply two early units (one would be exclusive to the other child, giving a coefficient <=1/27). So row2 necessarily has F=X^r+1 and H budget4, constant 1/27.

For row2 the same binomial position argument applies: r>=2s by the fractional s+z positions; r=2s would force A_3s>=1; r=3s would force A_4s>=1 but IJ=64>6; r=s+z would force A_(2s+z)>=1 but iJ+jI=144>6. All are impossible. Consequently H inherits s,E,2s,s+E,3s (the last whenever positive). If e=1, A3 positive with mass >=2 and shifted s+z mass3, so D>=2+4+3+2+1+1=13. At e=2, shifted masses >=2 each, D>=3+4+4+1+1=13. At e=3 the same estimate is stronger. At e>=4, using one token per shifted position, D>=2e+7>=15. In each case nonsaturation ceiling12 fails, while saturation is excluded by the small-constant packing lemma. This discharges every positive row.

**Endpoint.** All modes of the three peak groups (1,242), (4,235), (2,241) at (p,q)=(3,5) are excluded. Ten of the thirteen groups after §17.60 remain. The universal 39-term theorem remains the established result; the 40-term extension is not proved. The low-budget small-subunit constant packing lemma and overlap interval mass test are generic structural lower-bound tools.



17.62. Complete above-half raw-token normal form at constant one and digit-mass-dependent gap (24 December 2026).

**Overlap audit at ec569e7aaa2e71298ffbe80a2bc5fc1f85ae25c8.** Checked THEORY.md, both topical indexes, canonical §§16.1,17.21,28–31,46,49–61, sparse-digit chambers/cube rigidity, fixed-defect rank shells, ranked residue windows, canonical ternary digit map and weighted normal form. Prior §17.51 proves the sharp nonsaturated ceiling 3*2^(b-2) and saturation factorization; §§17.53,55,61 give conditional unit packing. The new theorem classifies *all* counts strictly above half the maximum at normalized constant one and gives a hierarchy of upper caps conditioned on the mass of a single fractional coefficient. It strictly strengthens the old nonsaturation bound, and is distinct from the fixed-defect rank theory. Background: [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/abs/2111.00671). No weighted arbitrary-fee transfer.

**Complete high-count normal form.** Let Q be a supplied normalized positive-degree expression of budget <=b, with constant exactly one and all coefficients <=1, and let D be the uncollected ternary-token count of §17.31. If D>2^(b-1), it has one of the following forms, up to budget-zero scalar/monomial normalizations already removed. The displayed positive degrees may collide only when the final coefficient bound permits it.
1. A product of b unit binomials (1+X^r), with D=2^b.
2. One block K_k=(1+X^r product_(j=1)^(k-1)(X^(a_j)+gamma_j)), r,a_j>0, gamma_j positive reciprocal powers of three <=1, for some 2<=k<=b, times b-k unit binomials. Its D=(2^(k-1)+1)2^(b-k), relative count 1/2+2^-k.
3. Two blocks K_2, times b-4 unit binomials (b>=4). Its D=9*2^(b-4), relative count 9/16.
For b=1 only the first is possible. The count values in these alternatives are attainable for freely chosen exponents (choose successive dilations to avoid any new support collisions); the theorem is a necessary statement on the structure of a supplied formula, not an attainment criterion for prescribed exponents.

Proof. Strip constant-one product roots until each surviving positive-degree factor has budget one or a root addition. At a positive constant product every child is positive constant and must have constant one since both are <=1; a positive monomial shift cannot be an outer operation at constant one. Budget-zero nonconstant factors are monomials and cannot have positive constant; scalar normalization is already removed. No unused budget is possible in a high-count expression because a single unused unit would give D<=2^(b-1). Moreover every product factor must have relative count >1/2, since the others have relative count <=1.

For an addition-root factor of budget k, supplying q constant tokens costs at least q and yields D<=2^(k-q)+q. For k>=3 and q>=2 this is <=2^(k-1), as follows by the decreasing differences of 2^(k-q)+q or by checking endpoints q=2,k. At k=2, q=2 with a monomial child would give two raw constant tokens, which cannot sum to one; its positive degree forbids a constant monomial child. Hence q=1. If the child is nonsaturated, by §17.51 its D<=3*2^(k-3), so adding one gives D<=2^(k-1) for k>=3; for k=2 an unsaturated budget-one child has <=1 token, yielding the same inequality. Thus the child must be saturated at its budget k-1. After extracting any monomial shift from each factor, its positive-constant binomial product has constant a reciprocal power of three. If it had positive constant after the overall shift, that constant plus the single additional reciprocal-power token could not equal one: two positive reciprocal powers never sum to one. The child is therefore zero constant, the added token is one, and it has the indicated shifted saturated form with r>0. Any constituent shift may be included in r. At budget one, the only positive-degree expression with constant one is the unit binomial.

Each K_k has relative count <=3/4, and K_k for k>=3 at most5/8. Three nontrivial blocks give <=(3/4)^3<1/2; two give >1/2 only if both have k=2, since (3/4)(5/8)<1/2. A single block, two K_2, or no block exhaust the possibilities. This proves the high-count normal form by induction through all product and addition nodes.

**Fractional coefficient mass cap.** Let w be the largest canonical ternary digit mass of any coefficient strictly between zero and one of Q (if none, set w=0). In case1 all coefficients are integral. In case2 write the outside unit-binomial product B. Its coefficients are one on its support, because its constant-one multiplication by K_k preserves them as nonnegative contributions to the final coefficients <=1. The k-1 internal binomials of K_k have 2^(k-1) raw tokens, one of which is the leading unit. Its outer leading and constant terms cannot contribute to a fractional final coefficient. For every other internal raw token, the fixed shifted exponent can match at most one term of B at any prescribed output exponent. Consequently a fractional coefficient uses at most 2^(k-1)-1 raw tokens, hence w<=2^(k-1)-1. The same argument does not assume the internal binomial-support sums are collision-free: label the individual raw tokens before combining.

In case3 write the two trinomials K_2=1+alpha X^a+X^b and L_2=1+beta X^c+X^d. Their integer-part product with B, (1+X^b)(1+X^d)B, has all coefficients <=1 by positivity. Its subproducts (1+X^b)B and (1+X^d)B also have unit coefficients. At a fractional output coefficient the only possible contributions are alpha times one such term, beta times one such term, and alpha*beta times one term of B. Thus w<=3 (even if alpha or beta equals one, which only removes fractional possibilities).

In particular for w>=4 put k0=1+ceil(log2(w+1)). Then for b>=k0 the sharp high-count necessary cap is
```
D <= 2^(b-1)+2^(b-k0);
```
for b<k0, D<=2^(b-1). The old 3/4 maximum is replaced by at most 9/16 when a coefficient has mass four through seven, by 17/32 for mass eight through fifteen, and so on. This is an upper bound, not a claim that every w attains it. At constant one, D>half can now be screened by a finite list of block shapes plus the exact maximal fractional mass, without enumerating exponent positions. An exact integer recurrence for the free total counts (ignoring coefficient/constant conditions) is V_0={1}, V_b=V_(b-1) union all (D+q) from V_(b-q) and all (D E) from V_x,V_(b-x), positive child budgets. Through b=12 the four largest counts for b>=4 are 2^b,3*2^(b-2),5*2^(b-3),9*2^(b-4); the full above-half lists in fact match the normalized ratios {1,1/2+2^-k:2<=k<=b} plus 9/16 when b>=4. This finite control checks the numerical gap pattern; the shape/coefficients proof is independent of it.

**Applications to remaining zeroed modes of budget38.** A zeroed A branch after extraction of its first positive exponent has constant A_s=1 and fractional A_2s. For 26/191 at x=10 the constant mass is six, so remaining budget <=4 and D<=12 by §17.51. Exact e<=3 signatures fail. First/second states (9,18),(7,14) and second-interval (9-2n,18-4n) force each s+z positive fractional (n=2,3,4). Thus e>=4 gives positive mass >=(e+1)+3+e+1>=13. Zeroed mode fails.

For 23/151 at x=8, constant mass five leaves budget<=3 and D<=6 by §17.51. The early coefficient is one, A_2s=5/9 mass3. For e=0 the third state is (2,35), giving A_3s=2/9 of mass2, so total including leading >=1+3+2+1=7. If e>=1 every s+z must have state (1,4), because n=2 gives that state and n>=3 is impossible; hence total mass >=(e+1)+3+e+1>=7. Zeroed mode fails.

For 11/232 at x=7, constant mass three leaves budget<=4. Here A_2s=8/9 of mass4, so this section gives D<=9. Exact e=0 fails, and for 1<=e<=6 each s+z has state (9-n,9-n) with n<=7, strictly between zero and one. At e=1 its mass is 3, yielding >=2+4+3+1=10. At e>=2 the bound 2e+6>=10 suffices; at e>=7 early+2s+leading >=e+6>=13 without the shifted terms. Zeroed mode fails.

For 20/223 at x=9 and 10/233 at x=7, remaining budget <=5 and A_2s=8/9 both imply D<=18 rather than24. The exact e<=3 signatures of 10/233 fail, and those of 20/223 require e>=2 and at least 23 or24 positive raw tokens at e=2,3 (§17.51). At e=4 each s+z has n=2..5 and digit mass >=2 (s3(7),s3(6),s3(5),s3(4) are 3,2,3,2). Also A_3s=(5-m)/9 with m<=4 is positive fractional. Thus both groups have positive mass >=5+4+8+1+1=19, excluding e=4. The zeroed modes now require e>=5 and D<=18. If D=18 the two K_2 alternative is impossible since w>=4, so only the single K_4 block with one outside unit binomial remains at that count. We do not yet exclude all lower raw counts or all higher e.

**Endpoint.** No new universal term threshold is claimed: ten peak groups remain after §17.61, but three lose their zeroed modes and two have substantially stronger raw mass and shape screens. The 39-term theorem remains proved. The above-half shape theorem is independent of these specific groups and applies to arbitrary normalized constant-one supplied formulas.



17.63. Exact above-half raw-token spectrum for every positive ternary constant (24 December 2026).

**Overlap and literature audit at 3d398878bdaacefbe403d3a8416ca34ab6a493a7.** Checked THEORY.md, both topical indexes, canonical §§16.1,17.21,28–31,54,55,61–62, sparse-digit rigidity, fixed-defect ranks, ranked residue windows, canonical ternary digit map and weighted normal form. Primary source comparison: Altman–Arias de Reyna [Stability and self-similarity, Defs 2.30–2.34 and Prop 2.35](https://arxiv.org/html/2111.00671v6) uses positive integer constant expressions, disjoint-variable products and adjoining one fresh variable followed by a constant; the cost is the sum of integer complexities of constant labels. Altman [The integer defect, Props 2.10–2.11](https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-p.pdf) supplies multilinearity and the substitution cost upper bound. Those results concern low-defect expressions and their efficient integer evaluations. The normalized raw reciprocal-power token grammar in this repository instead retains uncollected tokens after univariate specialization and normalization. Its budget is not automatically the absolute base complexity of the original low-defect polynomial. §17.54 already proves the two-token numerator compatibility condition and low-budget bounds; §17.62 classifies above-half counts at constant one. The following strict extension yields the exact above-half attainable count set for every specified positive constant, without a table of token lists or a degree cap. The free-position attainment does not assert that an arbitrary prescribed polynomial with the same constant has that cost, nor that a numerical integer evaluation does.

**Definitions.** Let c=u/3^d in (0,1], in reduced form with u positive and prime to three, d>=0. Define three explicit types (not mutually exclusive):
```
Type I:     u=1
Type II:    u=1+3^j for j>=0, d>=j+1
Type III:   u=(1+3^j)(1+3^l), j,l>=0, d>=j+l+2
```
Type II says c is a sum of two positive reciprocal powers (each <=1). Type III says c is a product of two such sums, each <=1, possibly multiplied by a reciprocal power; as in §17.54 that extra power can be absorbed in one denominator. These tests are sufficient as well as necessary: for II choose exponents d and d-j; for III choose denominators at least j+1,l+1 summing to d.

**Theorem.** In the positive normalized monic grammar of §17.31, fix c as above and budget <=b, b>=1. The exact set of uncollected total counts D strictly greater than 2^(b-1) which can be attained by *some* supplied formula of positive degree with constant c and normalized coefficients <=1 is the union of:
```
{2^b}                                if Type I;
{2^(b-1)+2^(b-k): 2<=k<=b}            if Type I or II;
{9*2^(b-4)}                           if b>=4 and Type I, II or III.
```
If no condition holds, the set is empty. In particular a canonical constant digit mass of three, or greater than four, rules out the entire above-half band. A constant of mass four can attain a high count only at 9/16 of the full count, and only if Type III holds. The previous J_b(D,t) is still required for exact whole-polynomial feasibility below this band; this new result resolves high counts directly from the actual constant, not only the uncollected count t.

**Proof of necessity: high relative-count shapes at any positive constant.** In the proof of §17.62 the reduction to product factors and high-count addition-root blocks depended only on the raw-count inequality and positivity of the product constants, except where constant one forced unit binomials and a zeroed addition child. Retain the same relative-count argument, but do not impose constant one. Strip positive-constant product roots: all children have positive constants and coefficients <=1, because each supplied child coefficient occurs times the other monic leading terms among nonnegative output contributions. Each factor of a high-count product must be high relative-count at its assigned budget and no unused unit is permitted. Budget-one factors are monic binomials with positive constant a reciprocal power. An addition-root factor of budget k>=3, if high, must add one raw token to a saturated child of budget k-1 by the identical inequality 2^(k-q)+q and §17.51. At k=2, the additional possibility of two raw tokens over a monomial has the same shape as adding one constant to a degree-positive binomial. Thus every high nontrivial block has count 2^(k-1)+1 and one of the two forms:
```
shifted:    gamma+X^r product_(j=1)^(k-1)(X^(a_j)+gamma_j), r>0;
unshifted:  gamma+product_(j=1)^(k-1)(X^(a_j)+gamma_j).
```
All gamma,gamma_j are single reciprocal powers; all a_j>0. The shifted block has constant a single reciprocal power (Type I). The unshifted block has constant gamma+product gamma_j, a sum of two such powers (Type II), and it is admissible only when that sum <=1. The budget-two double-token root is already included in the unshifted form. Any monomial shifts within a saturated child are collected into r. The outside binomials can multiply the constant only by reciprocal powers, preserving which numerator tests apply.

The numerical product-ratio argument from §17.62 now applies unchanged: no nontrivial blocks gives D=2^b, one block has ratio 1/2+2^-k, two blocks can exceed one half only when both have k=2, yielding 9/16, and three or more cannot. In the one-block case the constant is Type I or II. In the two-block case both shifted gives Type I, one shifted and one unshifted gives Type II, and both unshifted gives Type III. This proves the complete necessary list. Type I has digit mass one, Type II two (no carry of two powers), Type III has four raw tokens so canonical mass two or four by parity and positivity. Thus odd mass greater than one and all mass greater than four are excluded.

**Proof of sufficiency (freely chosen exponents).** For Type I full saturation take b binomials, give one constant c and the others one, with all positive exponent subset sums distinct. For any k=2,...,b use the shifted block above with outer gamma=c and all other binomial constants one, placing its shifted product above its constant and choosing all positive subset sums distinct. Multiply by b-k unit binomials using sufficiently large independent dilations. Every coefficient remains <=1 and the raw count is exactly asserted. For Type II split c into two reciprocal powers, place one as the added gamma, and the other as the product of the internal binomial constants (assign the entire required exponent to one factor). Use the unshifted block and outside unit binomials. Its constant is c; no other coefficient exceeds one since all nonconstant supports of the internal product can be separated by subset-sum exponents. For two-block counts when b>=4, Type I uses two shifted K_2 blocks of constants c and one; Type II uses an unshifted K_2 of constant c and a shifted K_2 of constant one; Type III uses two unshifted K_2 blocks of the two admissible factors in its type definition. Outside unit binomials fill the remaining budget. Independent positional dilations make all products of distinct support positions distinct, so there are no new positive coefficient mergers. These constructions also show that above-half spectrum is exact within the normalized supplied grammar, even when the constant is not one and the positive digits are otherwise unconstrained.

**Direct algorithm and independent controls.** Reduce the rational constant to u,d and compute Type I,II,III by checking j,l in [0,d-1] (or testing whether u-1 is a power of three for II and divisors of u for III). Return the three finite count families above, deduplicated. No need to enumerate inverse carries, formula shapes or degree positions in this band. As a separate exact control, restrict all raw reciprocal coefficients to denominator dividing 81, and store (D,C) where C is the constant numerator on that grid. Start at (1,0); allow additive q-token sums (q tokens from 1,3,9,27,81) with C+sum<=81, unit cost per token, product of positive child budgets using C'=C1*C2/81 when integral, monomial shift C'=0, unused budget. This independent finite grid recurrence tests actual constants without imposing the theorem's shapes. For b=1,...,7 the state counts were 7,29,93,260,647,1398,2821. For each b and each 1<=u<=27 compare the constant u/27 above-half counts with the exact type formula after reduction. All 189 comparisons matched. The restricted grid could in principle discard expressions with larger intermediate denominators, but it supplies genuine realized free-position states and independently matches the theorem on this test; completeness of the unrestricted result follows from the shape proof and constructions, not the grid.

**Application and boundary.** In a candidate fractional split whose child constant is known, a proposed token state D above half its budget cap can immediately be tested with this spectrum. For example, c=22/27 is not Type I or II; its numerator22 cannot be a product of two (1+3^j) factors, so no high state exists at any budget. Likewise c=20/27, although 20=2*10, fails Type III at d=3 because j=0,l=2 requires d>=4. The earlier §17.54 excluded particular t=4 high states at b=4,5; here these constants are excluded from the entire high band at every budget regardless of t. The difference from integer complexity in the cited literature matters: this supplies a reusable normalized-grammar lower-bound test, to be applied only after the supplied expression or low-defect reduction hypotheses have been established. The 40-term universal extension remains open with ten remaining peak groups after §§17.61–62.



17.64. Exact constant-conditioned row screen and the (3,5;5,223) exclusion (24 December 2026).

**Overlap audit at c2400f5788331d1d835ca96bbbd7ad0af5531e87.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–63, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. Exact constant partitions, joint J state, early-mask sieve, small-constant unit packing and high-count constant spectrum are prior. This is a strict synthesis applying actual constant-conditioned high counts to every retained joint state without incorrectly deleting smaller dominated states; then one additional peak group is completely eliminated. Background: [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6). No fixed numerical target.

**Reproducible conservative refinement.** For each row (b,k0,x1,x2,h,l,M1,M2,eCap) of §17.58, generate all partitions by inverse carrying from the canonical denominator multiset U to exactly hl+k0 entries, and enumerate both nondecreasing child denominator lists whose pair-sum multiset is contained in U, restoring the same pair-sums during backtracking as corrected §17.59. Deduplicate reduced rational constant pairs c1,c2, retaining only each <=1 and c1+c2>=lambda=A_s. For each joint upper state (D,S) from the existing J at budget x and raw count t, replace D by the largest number <=D in the conservative union of all integers <=2^(x-1) and the high spectrum of §17.63 with these additional token constraints:
```
2^x                 requires Type I, t=1
half+2^(x-k)        requires (Type I,t=1) or (Type II,t=2)
9*2^(x-4)           requires (Type I,t=1), (Type II,t=2), or (Type III,t=4)
```
These follow from the block shapes. Replace S by min(S,D-t+1) with the new D, since there must be t raw constant tokens. This is a conservative cap of a Pareto upper state, not a deletion of the state if its original D is forbidden. The latter could incorrectly discard some smaller D that was dominated. For reduced lambda, a child1-exclusive early term is permitted only if the reduced numerator of c2 divides that of lambda and c2>=lambda; symmetrically for child2. Bound the number e+1 of early positions by H1+H2 if both permitted, H1 or H2 if only the corresponding one permitted, min(H1,H2) if neither. Intersect eCap with that bound minus one. Apply existing simultaneous partial support/mass lower vectors from §17.58, using the trivial lower vector (e+4,e+3) conservatively for any e not already computed by its prior short-circuit replay. For every allowed e, the upper comparison is S<=S1*S2, w<=D1*D2-h*l. This procedure depends only on raw counts and rational constants, not on numerical exponent gaps.

The exact partition and conservative row-filter counts at the indicated eight groups:
```
(u,v)    original rows   all constant-pair combos   retained rows/combos
20,223       70                    385                    41/175
26,191       27                    137                    14/71
23,151       62                    241                    48/193
11,232       26                    125                    20/54
17,209       15                     49                     7/24
22,155       22                    104                    22/86
5,223        13                     68                     7/17
8,227         5                     29                     5/18
```
The 8/227 outer-product modes have not been re-filtered. This table is a necessary screen only, and is deliberately conservative at uncached e.

**Close 5/223 at x<=6.** Its seven remaining rows (same notation) and constant pairs are
```
1,1,1,3,1,2,2,4,1       (1,E)
1,1,1,4,1,2,2,8,3       (1,E)
1,1,1,4,1,4,2,4,1       (1,E union {14/81})
1,1,2,3,1,2,4,4,1       (1,E)
2,1,1,3,1,2,2,4,1       (1,E)
2,2,1,3,1,1,2,8,3       (1,J)
2,2,2,2,1,1,4,4,1       (1,J), (J,1)
E={4/27,2/27}; J={1/9,1/27}.
```
There is no zeroed or outer-product mode in §17.58. Exact e=0 fails, and the first states are (9,36),(5,20), giving A_s=1,A_2s=5/9 (mass3). Every s+z must have n=2 and state (1,4), coefficient1/9. Third states are (4,43) at m=0 or (0,27) at m=1, otherwise empty. The coefficient-one cross capacity is60, while iJ+jI=360 and IJ=100.

For rows1,2,3,5,6 write the branch (X^r+1)H, since its binomial constant is one. The binomial-position argument of §§17.49,56 excludes r in [s,2s), r=2s (A_3s<1), r=3s (A_4s<1 from IJ>60), and r=s+z (360>60 at 2s+z). Therefore H inherits the e+1 early units, A_2s, each s+z, and a separate later leading term; its positive mass is at least 2e+5. For row1 and5 H budget3,count2, D<=6 from J, while the positive mass plus two constant tokens gives >=9. Row3 H budget4,count4, constant in E union {14/81}. §17.63 gives D<=9 (even for 4/27, the only Type III candidate), versus >=11 required. Row6 H budget3,count1 with small constant in J. At e=1 D>=8, requiring saturation, prohibited by §17.61 two early unit lemma; e>=2 gives D>=10>8.

For row4 F(0)=1,H(0) in E, budget3,count2. At an early unit any positive F contribution forces H_r=1-eta F_r in [23/27,1), with mass >=4. Along with another early H unit-position contribution and the two constant tokens, this requires D_H>=7, exceeding J's cap6. Thus F is absent at every early position. H inherits the early units and at 2s has coefficient between 5/9-4/27=11/27 and5/9 inclusive, fractional mass>=2, since there is no earlier positive F exponent. Counting at least two early units, this coefficient, later leading and two constant tokens gives >=7 again. For row7 orient H as strict-subunit constant in J, F(0)=1, both budget<=2. Any early overlap forces H_r>=8/9 below one, mass>=4, exceeding D_H<=4 with even one further positive or constant token. H inherits early units, and H_2s in [4/9,5/9] has mass>=2, hence D_H>=2+2+1+1=6>4.

Only row2 is left (H budget4,count2, constant in E). By §17.63 its high-count options with t=2 are 9,10,12; if D=12 it must be an **unshifted** K_2 block (a positive-constant binomial with one added constant token, hence one positive exponent) times two reciprocal-constant binomials. Every early unit must occur in that K_2 block's positive support because the block constant has reduced numerator >1 (outside-only early terms are multiples of that constant); the block has just one such position. At least two early units are required, so D=12 is impossible. We now force D>=11 in all cases. For e>=2 the inherited lower mass plus its constant is already 2e+7>=11.

For e=1 put the intermediate exponent z. If z<3s/2, the distinct pair sum 2z in (2s,3s) has n=1, A coefficient5/9, mass3. It must also be inherited: r=2z would force A_(s+2z)>=1, while the directed cross between z and s+z contributes i*4+j*1=72>60. For these z, m=0 and A_3s=4/9 is inherited as well; total D>=2+3+1+3+2+1+2=14. If z>3s/2, m=0 and fourth base i*b3+j*a3+IJ=631; L(R-3*631)=L(294) empty. Complement 4s-z has n=0, whose optional first state adds648, yielding negative residual. Thus impossible. At z=3s/2, m=1, third=(0,27), fourth cross243+100+72=415, L(942)=(4,10), so A_4s=4/9. H_4s is either4/9 or4/9-eta: the only possible shifted terms at 4s would require r=4s (constant), r=3s (excluded), r=4s-z=s+z (excluded), or r=2s (excluded); other positive H indices below2s do not exist. In either case H_4s is positive fractional mass>=2 (eta=4/27 or2/27), implying a separate later leading. Total D>=2+3+1+2+1+2=11. Thus it exceeds 10 with 12 prohibited, closing row2. All seven rows fail.

**Endpoint.** Nine peak groups remain after eliminating (3,5;5,223). The universal result stays at 39 terms; 40 terms remain open. The exact constant-aware high-count cap and row sieve are generic, and the small third-factor high-count shape exclusion can be reused without numerical instance solving.



17.65. Near-unit overlap in both fractional factors and exclusion of (3,5;17,209) (24 December 2026).

**Overlap audit at b9f00bc3775cc7a3f4e58bd4c414718dbab0e6a2.** Checked THEORY.md, both indexes, canonical §§17.21,28–31,46,49–64, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. §17.54 two-token numerator test, §17.56 nested exclusive numerator rule, §17.63 above-half constant spectrum and §17.64 exact constant-aware state screen are prior. The new proof combines a cheap exact joint raw-count slice, internal factor exclusivity and simultaneous near-unit coefficient requirements when neither outer constant is one. Strict extension excluding a whole remaining peak group. Literature background [Altman 1603.06122](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6); no fixed numerical exponent check.

The seven conservative rows of §17.64 and their exact retained pairs are
```
1,1,1,4,1,4,2,4,1         (1,E)
1,1,1,5,1,4,2,8,2         (1,E)
1,1,1,5,1,6,2,4,1         (1,E union {50/81})
1,1,2,4,1,4,4,4,1         (1,E), (1/3,8/9)
1,1,3,3,2,2,4,4,1         (2/3,4/9),(4/9,2/3)
2,1,1,4,1,4,2,4,1         (1,E)
2,2,1,4,1,3,2,4,1         (1,J)
E={16/27,14/27,8/27}; J={5/9,13/27,11/27,7/27,5/27}.
```
No zeroed/outer mode survives §17.58. Exact e=0 fails. The first states are (9,18),(7,14) (A_s=1, A_2s=7/9 mass3). For second-interval counts n=0,..,4 the state is (9-2n,18-4n), otherwise empty. Every s+z has n>=2 and positive fractional coefficient. Third states are (4-2m,35-4m) for m=0,1,2; all A3<1. The coefficient-one cross capacity is102, iJ+jI=252>102, and i*b3+j*a3+IJ is at least 9*27+98=341>102. Thus A4<1 irrespective of optional extra crosses.

**Binomial rows.** Whenever a unit-constant binomial occurs, the same position test as §17.64 gives r>2s, r!=3s, r!=s+z, because the s+z and third/fourth coefficients are fractional or absent and the last cross comparison forces A_(2s+z)<1. Its opposite H therefore inherits s,E,2s,s+E,3s when positive, and a separate monic later leading coefficient. Here E denotes the intermediate exponent set in this inheritance statement. For e=1, A_(s+z)=5/9 mass3 and A3=4/9 or2/9 mass>=2; positive total mass >=2+3+3+2+1=11. For e=2, the two s+z counts are 2 or3, mass>=1 each, hence positive mass >=3+3+2+1=9 even without A3. Rows1,3,6,7 have e=1, giving D_H>=11+t. The exact J slice high counts at budget4,t4 are only D=9 or5, budget5,t6 only D=12, budget4,t3 max8. All these rows fail.

Row2 has H budget5,t4, eta in E, e=1 or2, requiring D>=13 (and >=15 for e=1). Recompute the *undominated and dominated* J states from §17.31, not just the Pareto maximum. At (5,4) the complete count list is 18,15,12,10,9,8,7,6,5. Both D=15 and18 require a product of two positive-constant raw-count-two factors, plus possibly a reciprocal-constant binomial. To justify this structural refinement directly, an outer addition q=1,2,3,4 has respective caps 9,8,7,6, using the exact J child maxima. An outer product must split constant count 1*4 or2*2. The first split with D>=13 can only use budget1+4 and child counts2*9=18 (no positive-degree t4 child at budget3). Its budget4 count-four child with D=9 must be product2+2 with counts2*2, D3*3, since outer addition caps are only5. A split2*2 at total budget5 requires budgets2+3, with the b2 count-two child a binomial of D3. This proves the requisite two two-token factors, one of budget2. By §17.54, eta16/27 and14/27 cannot be such a constant: 16=4*4 needs denominator exponent>=4, and14 has no compatible factorization. For eta8/27 the two factors have constants necessarily 2/3 and4/9 (numerators2*4, minimum denominators already sum to3), with any additional one-token factor constant equal one. Now the external unit-constant binomial of A and any unit-constant extra binomial in H do not change the nested numerator rule (§17.56): at an early position exclusive to one of the t2 factors, its opposite reduced numerator divides the whole early coefficient, even including contributions of the external unit-constant factors. Since both reduced numerators exceed one, every early unit must lie in both t2 positive supports. The b2 count-two factor has H(2,2)=1, contradicting e+1>=2. This closes row2.

**Row4.** First take F(0)=1,H(0) in E, H budget4,t4. Its D is either5 or9; D9 as just proved requires a product of two b2 count-two factors with nonunit reduced numerators and eta8/27. The nested exclusive rule forces both supports at every early unit, while H(2,2)=1. D5 gives only one positive raw token, so H itself is binomial. At most one early unit could overlap H, and any F-exclusive term is <=eta<1; therefore two early units impossible. For the other constant pair F(0)=1/3,H(0)=8/9, the count-four budget4 H cannot have D9: numerator8=2*4 needs denominator exponent>=3 rather than2. So H is binomial. Both constants are strictly subunit; an early unit must overlap both, again impossible with H's single positive position.

**Simultaneous near-unit overlap lemma and row5.** In a product with positive constants alpha,beta<=1, an early unit implies beta F_r+alpha H_r=1, hence F_r>=(1-alpha)/beta and H_r>=(1-beta)/alpha. This simple inequality is stronger than a mere support intersection when both constants are significantly subunit. Here orient alpha=2/3,beta=4/9. Both early positions must appear in both factors, and coefficients satisfy F_r>=3/4 and H_r>=5/6 (strictly >2/3 in both cases).

Each budget3,count2 factor has possible D=3,4,5,6 by the exact J recurrence. At D6, only product1+2 with counts1*2 is possible: an outer addition has D<=5. The count-one binomial must have constant one, since the total constant 2/3 or4/9 exceeds 1/3. The budget2,count2 child is binomial. To supply two distinct early positions their degrees must both occur; one position has coefficient equal to the count-two constant, at most2/3, contradicting the required lower bound for both positions. At D5 the only possible root is q1 addition over a saturated budget2,count1 child (product split would be even or <=4, q>=2 gives <=4). The saturated child has two binomials, constant product a reciprocal power. The product constant plus one raw token is the actual constant of the factor; for 2/3 those two tokens are1/3,1/3, for4/9 they are1/3,1/9. In either case the saturated product's constant is subunit. To provide two distinct early positions, the two binomial degrees must both lie there (their sum cannot if both are at least the first positive exponent). At least one of the two constants is <=1/3, hence one early coefficient <=1/3. The outer addition does not modify positive coefficients, contradiction. Thus both factors must have D<=4. Two raw constant tokens and two occupied positive positions leave exactly one raw positive token for each position, each a reciprocal power <=1. The near-unit lower bounds >2/3 force both factors' positive coefficients to equal one at both early positions. Then the product's early coefficient would equal alpha+beta=10/9>1, impossible. This resolves both orientations.

**Exact controls.** The full finite J recurrence of §17.31, retaining all (D,t) pairs, independently gives the slices (5,4): {18,15,12,10,9,8,7,6,5}; (4,4):{9,5}; (3,2):{6,5,4,3}; (4,3):{8,7,6,5,4}; (5,6):{12}. The two-token factor necessity and near-unit proof use these counts only as structural shape restrictions, not attainment for the specified coefficients.

**Endpoint.** All seven surviving row/constant classes of 17/209 are excluded. Eight peak groups remain, while the proved universal endpoint is still 39 terms. The simultaneous near-unit lemma applies to arbitrary early normalized products and is independent of numeric exponent gaps.



17.66. Fractional first-coefficient obstruction and all modes of (3,5;8,227) (24 December 2026).

**Overlap audit at d3f7d717047b0380c075b24df319166cbf066c8c.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–65, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. Prior §17.65 simultaneous near-unit overlap considered two early occupied indices. New here is the analogous obstruction at a single first positive coefficient and a zero fourth coefficient quotient test, including all outer-product modes of this peak. Background [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6). This is a strict extension of the degree-independent symbolic split screen, not numerical exponent verification.

The first/second states are (9,18),(7,14), A_s=1,A_2s=7/9. Second-interval states (9-2n,18-4n) n=0,...,4 and third states (5-2m,37-4m) m=0,1,2, are unique when nonempty. For e=0 the third is (5,37), and the fourth state L(R-3*(9*37+18*5+7*14))=L(624)=(0,78): A_4s=0. The coefficient-one cross capacity is48, less than iJ+jI=252 and IJ=98.

**Positive-chain modes.** The conservative constant screen in §17.64 retains the five rows and pairs
```
1,1,1,4,1,3,2,4,1        (1,7/27),(1,5/27),(1/3,7/9)
1,1,2,3,1,3,4,2,1        (1,7/27),(1,5/27),(1/3,7/9)
2,2,1,3,1,2,2,4,1        (1,2/9),(1,4/27),(1,2/27),(1/3,2/3)
2,2,2,2,1,2,4,2,1        (1,2/9),(1,4/27),(1,2/27),(1/3,2/3)
2,2,2,2,2,1,2,4,1        reversed pairs of preceding row
```
Each has one child of support cap2, i.e. monic binomial X^r+gamma; H is its opposite child, constant eta>0, support cap <=4. At e=1 there are two early units, so at least one is exclusive to H and forces gamma=1. Every s+z has state (5,10), hence A_(s+z)=5/9. The position test of §§17.49,65 excludes r in [s,2s), at2s or at3s, and at s+z (cross252>48). Thus H inherits s,z,2s,s+z, all positive with the latter two fractional, plus its constant and separate later leading, exceeding cap4. For e=0, gamma=1 and r>s, positivity and absence of other early indices imply r>=2s. At r=2s, A3>=1 is impossible; at r=3s, A4>=1 is impossible. Thus H inherits s,2s,3s, the last fractional, and needs at least five terms. At gamma=1,r=s, write H_j=H_(js). Coefficient matching gives H_1=1-eta, H_2=eta-2/9, H_3=7/9-eta. But eta<=8/27<7/9 and A4=0 forces H_3=0, impossible.

For any gamma<1, r=s is necessary when A_s=1 because r>s forces A_s<=gamma<1. The four exact coefficient equations at e=0 are
```
gamma H_1+eta=1
gamma H_2+H_1=7/9
gamma H_3+H_2=5/9
gamma H_4+H_3=0
```
Nonnegativity gives H_3=H_4=0, H_2=5/9, H_1=7/9-5gamma/9, so eta=1-7gamma/9+5gamma^2/9 is necessary. Orient each of the above pairs so gamma is the support-two child's constant; for gamma<1 the distinct pairs (gamma,eta) are
```
(1/3,7/9),(7/27,1),(5/27,1),(7/9,1/3),
(1/3,2/3),(2/9,1),(4/27,1),(2/27,1),(2/3,1/3).
```
None satisfies the displayed quadratic identity (direct rational substitution); hence all positive-chain modes fail.

**Outer-product modes.** These are genuinely different from the positive-chain proof. The 22 outer rows of §17.58 have constants in either orientation (1/3,8/9) or (2/3,4/9). To reproduce the possibilities, split p=3 into positive denominators p1,p2, split u=8 into positive numerator factors prime to3, require each constant <1, sum>=A_s=1, then use the joint screen. In the first case the child of constant1/3 has budget <=2 and t=1; in the second both child budgets <=4 summing <=6, their canonical masses two and raw counts even. These facts follow directly from the outer row enumeration; a superset allowing every such budget and parity suffices below.

For (1/3,8/9), write F constant1/3, H constant8/9. The first-coefficient equation (8/9)F_s+(1/3)H_s=1 requires F_s>=3/4. At F budget<=2,t1, D<=4. If binomial, its positive exponent must be s (otherwise F_s=0), then F_s=1,H_s=1/3; the second coefficient would be A_2s=H_s+(1/3)H_2s<=2/3<7/9. If D=3, F has one additional pure reciprocal positive coefficient and its separate leading term; the first coefficient must be one because it is >=3/4. The only remaining positive exponent, at the leading term, either is2s or is not. At2s it makes A_2s>=8/9>7/9. Otherwise F_2s=0, forcing H_2s=4/3 as before. If D=4, saturation forces F=(1+X^r)(1/3+X^d) (constants product1/3). To have F_s>=3/4, d=s and r>s, since r=s=d would give coefficient4/3 and r<d gives 1/3. Then F_s=1,H_s=1/3. If r!=2s, F_2s=0, again impossible. If r=2s, the whole outer product A is divisible by unit binomial 1+X^(2s) in the positive grammar; its opposite factor has coefficient one at s, forcing A_3s>=1, contrary to all third states. Thus the first constant pair is impossible.

For (2/3,4/9) the first coefficient inequalities of §17.65 give F_s>=3/4,H_s>=5/6. If either factor has budget<=2, its raw count two is necessary (higher even counts leave no positive degree), and it is a binomial. If F_s=1 then H_s=5/6, not in Z[1/3]; if H_s=1 then F_s=3/4, not in Z[1/3]. The only other budget possibility is 3+3. Both have raw constant count2 (count4 positive degree impossible at b3 in J). Their possible raw total counts are 3,4,5,6, as §17.65. With D<=4, a fractional first positive coefficient can use at most one raw token, since a separate monic leading token is needed; hence any first coefficient >2/3 is one. At D=5 the only root is one-token addition over a saturated budget2,t1 child. The first positive coefficient of the two-binomial product is one reciprocal power, or when their degrees tie a sum of two reciprocal powers, still <=1. A strictly fractional sum of at most two reciprocal powers is <=2/3, so again the required first coefficient >2/3 is one. At D=6 the only root is product of a unit-constant binomial and a budget2,count2 binomial (the one-token constant must be one as actual factor constant is >1/3). The first coefficient is either one, the two-token constant <=2/3, or the inadmissible sum one plus that constant. Thus at least one (indeed each) first coefficient is one, forcing the opposite to be 5/6 or3/4, impossible in the ternary rationals. Both outer pairs fail, including all raw-budget orientations.

**Endpoint.** The 8/227 peak is completely excluded, including both remaining modes. Seven peak groups remain: 80/241,20/223,26/191,23/151,10/233,11/232,22/155. The 39-term theorem is the established result; 40 terms remain open. First-coefficient near-unit obstruction now handles a single early occupied position and is not limited to multiple early units.



17.67. High-count early-unit price and a fifth-index gap for (3,5;22,155) (24 December 2026).

**Overlap audit at 47961191538142959d385efb5810d3f134c056db.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–66, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. §17.63 gives the entire above-half constant spectrum; §§17.55,56,61,65 give packing and nested numerator restrictions. Here the exact high-count block parameter itself gives a new early-unit count price, valid in an enclosing multiplicative context; combine with precise b5,t3 slices and a fifth-index absence in the still-open 22/155 group. Strict extension. Background [Altman 1603.06122](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6). No numerical exponent check.

**High-count nested early-unit bound.** Let H be a normalized positive-degree supplied formula with budget b, positive constant and raw constant count exactly two, appearing multiplicatively as a factor of a normalized positive branch A=F H; allow an outer chain that changes only the constant of A. Suppose A has l>=2 distinct unit coefficients in its first positive interval [s,2s). If D_H>2^(b-1), then by §17.63 its high shape is a single unshifted block of size k, times reciprocal-constant binomials, or two size-two blocks with exactly one unshifted (raw constant count two). An unshifted block C has constant a sum of two reciprocal powers, hence nonunit reduced numerator in Z[1/3]. At every early index r with A_r=1, C_r must be positive: otherwise the coefficient of A at r is a multiple of C(0) in Z[1/3], because no positive-positive products occur in [s,2s). This cannot equal one. This argument also applies with any number of exterior positive-constant factors. For an unshifted size-k block, each early positive index comes from exactly one positive exponent among its k-1 internal binomials (their minimum degrees are each >=s by positivity of all other constants). Thus it contributes at most k-1 early positions. If there are two size-two blocks the unshifted one contributes at most one and l>=2 is impossible. It follows that k>=l+1, yielding the general bound
```
D_H <= 2^(b-1)+2^(b-l-1)   when b>=l+1;
D_H <= 2^(b-1)             when b<l+1.
```
Integer flooring is implicit when needed, but the displayed denominator is integral in the first case. This is a bound on any supplied normalized expression of raw constant count two with these outer unit requirements, not an assertion of attainability. For raw constant count exactly four and D_H>half, both size-two blocks must be unshifted. Each has a nonunit reduced numerator and only one positive exponent, so two early units in any enclosing branch are impossible. Thus raw count four with l>=2 forces D_H<=half. The theorem strengthens the independent H(b,t) count bound by tying it to the high raw count ratio and remains applicable even when H's own early coefficients are not unit (the enclosing branch unit constraint suffices).

**Application to positive-chain binomial modes for 22/155, e>=1.** Its first/second states (9,36),(5,20) yield A_s=1 and A_2s=5/9 mass3. Second-interval states n=0,1,2 are (9,36),(5,20),(1,4), all higher n impossible; hence A_(s+z)=1/9 for every intermediate z. Third state exists only for m=0, (7,1), so A_3s=7/9 mass3. The fourth cross base i*b3+j*a3+IJ=361 exceeds the coefficient-one capacity264, so A4<1 regardless of additional crosses. Also iJ+jI=360>264. For e>=1 a binomial factor (X^r+gamma) must have gamma=1, since one of at least two early unit positions is exclusive to its opposite factor. The same positional argument as §§17.49,65 excludes r in [s,2s), r=2s,3s and s+z. Thus the opposite H inherits the e+1 early units, 2s, all s+z,3s, and a separate monic leading. Its positive mass is >=(e+1)+3+e+3+1=2e+8.

This eliminates e>=1 in every binomial-cap-four opposite factor immediately, and any binomial with opposite factor at smaller budget/count than this mass requires. The only larger opposite-factor rows in §17.64's 22/155 retained table with a support-two child and eCap>=1 are the 1+5 count1*3, 1+4 count1*2, and 1+3 count1*1 rows (plus any orientation with a subunit binomial, which already fails e>=1). These correspond to row2,11,21 in the original §17.58 ordering. For H budget4,t2, D>=2e+10: at e=1 D>=12, but the new early-unit bound with l=e+1>=2 gives <=10, contradiction. For b3,t1 the total budget cap8 fails the lower bound >=11. For b5,t3, eta in {7/9,19/27,13/27}, D>=2e+11>=13, while J gives max16. The exact J recurrence (all states, not just Pareto maxima) has counts {4,5,6,7,8,9,10,11,12,13,14,16} at b5,t3. Any D>=13 must arise either from a one-token addition to child b4,t2,D12 (q>=2 caps <=10), or from positive product counts1*3. In the addition case, the child's positive coefficients are precisely H's, including its at least two early units. The new high-count t2 bound rules out D12 at b4. In the product case the one-token child must have constant one because eta>1/3 and the other factor <=1. The high D requirement forces either a budget-one binomial times a budget-four t3 child, or a budget-two count-one saturated child of D4 times a budget-three t3 child of D4. Indeed count-three needs budget at least3; b2 count-one D<=4, b3 t3 Dmax4, b4 t3 Dmax8, and a nonsaturated b2 child D<=3 yields product <=12. Hence H includes one or two extra unit binomials, and its residual K has budget<=4,t3. Apply the above binomial-position test independently to each of these factors in the full A: each exterior unit binomial has constant one and the same A first/second/third/fourth state restrictions. Their positive shifts have degree >2s and avoid 3s and s+z, and cannot combine (their sum >4s) to affect any of the inherited indices through3s. Thus K inherits the e+1 units,2s,s+z,3s and later leading, so D_K>=2e+8+3>=13, contradicting J(4,3) max8. This excludes all e>=1 cases having a support-two child in this group. Nonbinomial rows are not claimed closed.

**A forced fifth-index gap at e=0.** The lattice prefix in this case has A1=1,A2=5/9,A3=7/9,A4=4/9, states (9,36),(5,20),(7,1),(4,22). No nonlattice exponent lies in (s,2s); at nonlattice indices in (2s,3s), any occupied state must be (9,36), since all positive-positive contributions below3s consist only of 2s or would require a pre-2s intermediate. In the fifth coefficient equation at5s the lattice cross base is
```
9*22 + 5*1 + 7*20 + 4*36 = 487.
```
Any additional pair at5s must be two nonlattice indices in (2s,3s); it contributes at least324, exceeding residual cross slack 729-487=242. Thus there are no such contributing pairs, and the unique state is L(2187-3*487)=L(726)=(0,33). In particular A_5s=0. This is degree-independent and does not assume absence of nonlattice indices above2s.

For a binomial gamma=1 and r=s, the e0 quotient recursion forces H_s=1-eta, H_2s=eta-4/9, H_3s=11/9-eta, H_4s=eta-7/9. The fifth equation with A5=0 forces H_4s=H_5s=0, hence eta=7/9 exactly. All binomial r=s,e0 rows with unit binomial constant and eta!=7/9 are excluded (including cases where the fourth inequality alone permitted eta slightly larger). Among the constants listed in the 22/155 table, the exact boundary value is present, so this is not a complete exclusion. If r>s, r=4s is also impossible, since H_s=1 and A5=0; r=5s impossible by A5 itself. If a unit binomial r>s is present whose opposite factor constant eta>4/9, then the inherited s,2s,3s,4s coefficients have positive mass >=1+3+3+2+1=10 including separate leading. For the b5,t3 row this forces D>=13 even at e0; the product-root D>=13 possibilities can be further restricted. If eta!=7/9, the just-proved fifth-index gap rules out r=s for *every* additional exterior unit binomial as well. All exterior unit binomials then avoid 2s,3s,4s by A3<1,A4<1,A5=0; their shifted positive terms begin after r+s, and the only positive index below2s is s. No shift of a positive term can affect 4s unless r=3s, which is excluded. The residual b4,t3 or b3,t3 child then inherits through4s and fails D>=13. For eta=7/9 an additional exterior binomial may have r=s; we do not make this inheritance claim in that case. The addition-root D13 boundary and product-root boundary with a unit binomial at s and eta=7/9 remain to audit.

**Endpoint.** Seven peak groups remain after §17.66. This section narrows the 22/155 binomial modes and proves a general high-state early-unit price applicable to all residual groups. No 40-term universal claim is made.



17.68. Exact reciprocal-token early packing and removal of 11/232 binomial modes (24 December 2026).

**Overlap audit at aa09406d9bd919d6d75520b555a56ba1c9837f01.** Checked THEORY.md, both indexes, canonical §§17.21,28–31,46,49–67, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. §17.55 early-unit packing and §17.67 high-count nested unit price are prior; here the actual two-token constant fixes the entire first-level coefficient-weight menu of the above-half unshifted block, allowing a finite exact set-packing test independent of exponents. Strict extension with an application eliminating a large class of rows for 11/232. Background [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6). No fixed numerical target.

**Exact weight menu and necessary packing for a high-count raw-two-constant block.** Consider the sole above-half shape with t=2 and at least two early unit coefficients in the supplied polynomial itself, by §17.67: one unshifted block of budget k>=2 in total budget b, times b-k reciprocal-constant binomials. Write
```
H=(delta+product_(j=1)^(k-1)(X^(a_j)+gamma_j))
     *product_(j=1)^(b-k)(X^(r_j)+beta_j)
```
with all constants positive reciprocal powers. Let B0=product beta_j and theta=B0 product gamma_j. Then the given constant eta=theta+B0*delta has exactly two raw reciprocal tokens, so their exponents are the two canonical denominator exponents of eta, in either order (no carries with two tokens). Put theta=3^-t0, B0*delta=3^-t1. Write gamma_j=3^-d_j,beta_j=3^-f_j. The complete constant assignments satisfy
```
d_j,f_j >=0 integers,
sum f_j <= min(t0,t1),
sum d_j = t0-sum f_j,
delta=3^(-(t1-sum f_j)).
```
For a first-interval index only a single positive binomial exponent can occur (every positive exponent is >=s by positivity), so its coefficient is the sum of the weights of those binomials at that index, with weights
```
interior j: theta*3^d_j
exterior j: eta*3^f_j .
```
Even an exterior weight includes two uncollected tokens; in this exact coefficient calculation it is treated as a single labeled summand that cannot split between different exponent indices. A unit coefficient requires a subset of these labeled weights summing exactly to one, and distinct first-interval unit positions require pairwise disjoint such subsets. Thus, for each assignment, enumerate all subsets summing to one and solve a tiny exact disjoint-subset packing problem. Maximizing over the finite assignments is an explicit upper bound on the number of early unit positions. It may be unattainable when later convolution creates coefficients exceeding one, so use it only as necessary bound, not formula construction.

**Exact controls at eta=10/27 and2/27, b=5.** For each order of the two canonical exponents, every integer total f in [0,min(t0,t1)], and all labeled compositions f_j and d_j realizing their displayed sums, enumerate the 2^(b-1)-1 nonempty weight subsets; use units of 1/27 and recursively pack disjoint subsets. Keep repeated assignments for equal t0,t1 in the reported counts. Results:
```
eta      k=2 assignments/max     k=3        k=4        k=5
10/27             8/1           14/1       20/1       24/2
 2/27            40/1           40/1       40/1       40/1
```
The four assignments reaching two units for 10/27,k=5 have theta=1/3, delta=1/27, no exterior binomial, and the internal exponents (0,0,0,1) in any permutation. The raw first-level weights are (9,9,9,27) in units of 1/27. Its positive part is a product of three unit binomials and a single binomial of constant1/3. The unit-binomial product has coefficients <=1 because its shifted copy with the subunit binomial's leading term occurs positively in the final polynomial. Its coefficients are therefore exactly one on the support. Every nonintegral positive coefficient of the product is consequently a single 1/3, since fractional and integral contributions cannot overlap without exceeding one, and no two shifted fractional terms can collide. It cannot contain a positive coefficient 8/9. This explicit later-coefficient test shows why packing alone can retain unrealizable cases.

**Application to 11/232.** The first/second states are (9,9),(8,8), A_s=1,A_2s=8/9. Second-interval states are (9-n,9-n), n=0,...,9 (last zero), third states (6-m,33-m), m=0,...,6. The coefficient-one cross capacity is33. Exact e=0 fails by §17.58. At every retained row with a support-two child, since e>=1 its binomial must have gamma=1. For e<=7, all s+z coefficients are positive fractional because 2<=n<=e+1<=8. The prior position test excludes r in [s,2s), r=2s or3s (A3<1 and A4<1 from IJ=64>33), and r=s+z (cross iJ+jI=144>33). Thus H inherits s,E,2s,s+E,3s when positive, and a separate monic leading. At e<=3 it inherits every positive first-interval pair sum in (2s,3s), not only s+z: if r=z_i+z_j for two intermediate positions, the directed cross at s+r from z_i and s+z_j alone is at least 18*(9-n)>=90>33 since n<=4. That prohibits A_(s+r)>=1.

For e=1 the exact signatures require m=1 and z=3s/2, state A3=5/9,A4=2/9 (only complement n=2 yields nonempty fourth equation). There is no alternative passing signature. All retained binomial opposite constants are in {10/27,2/27,8/27,32/81,98/243,1/3,1/27}; r=4s either makes A4>=eta or subtracts eta at that coefficient in H. If eta>2/9 it is impossible, if eta=2/27 or1/27 then H_4s=2/9-eta has mass2 or3 (eta=1/9 is not in the list). If r!=4s, shifted positive terms cannot affect 4s: the only occupied H indices below2s are s,z, requiring r=3s or r=s+z, both excluded. With H_4s positive fractional mass>=2, the inherited positive canonical mass is at least 2+4+3+3+2+1=15 (early,2s,s+z,3s,4s,leading). No counted coefficient can be the later leading unit.

For e=2,3 use the exact signature procedure from §§17.46,51, with complement count n states (9-n,9-n) and n0 optional absent/first; other pair counts similarly; test third and fourth states. There are respectively 8 and70 passing (signature,complement,state) choices. Take inherited mass excluding all n0 optional positions and excluding A4 altogether:
```
e+1 + 4 + s3(6-m) + 1
   + sum_(n_i>0) s3(9-n_i) + sum_(n in O) s3(9-n).
```
The minima are17 and18, respectively. All pair-sum states in this formula are justified by the previous cross test; the leading token is distinct from the last fractional inherited position. This is an exact enumeration of incidence signatures, not sampled exponent values. At e=4, shifted s+z masses are >=2 (n<=5), so the early,2s,shifted and leading alone give >=5+4+8+1=18; at e=5..7 using just one token per shifted index gives >=2e+6>=16.

These lower masses rule out every binomial row with H budget<=4 except possibly budget4,raw constant count one at e=1: then D>=16, requiring saturation. For eta=1/27 the two early units prohibit saturation by §17.61, and eta=1/3 forces exactly one subunit binomial of constant1/3 in the saturated product, hence no fractional coefficient other than1/3 as proved above. Both contradict A_2s=8/9. For e>=2 the mass lower bound plus any positive constant exceeds16. The H budget5,t4,6 rows have e<=2 and lower mass plus constant >18 or12, respectively, exceeding J's respective cap. Hence only H budget5,t2, eta=10/27 or2/27 could remain among binomial modes. For e=1 the mass gives D>=17; e=2,3 gives >=19,20; e>=4 gives >=18. Every one of these exceeds half =16. By the exact packing menu above, eta2/27 cannot provide two early units in a high shape, and eta10/27 can do so only at k=5 with the three unit-binomials/one 1/3-binomial structure, which cannot contain the inherited8/9 coefficient. Thus every support-two child mode of 11/232 is excluded. The surviving rows have two nonbinomial children; they need separate analysis. No claim that the whole group fails.

**Endpoint.** Seven peak groups remain, but 11/232 now has no surviving binomial mode. This section's exact constant-conditioned early weight menu applies generically to any above-half t2 block, across all exponent choices, and is stricter than the uniform k-1 bound of §17.67. The universal endpoint remains 39 terms.



17.69. Two-token overlap price and complete exclusion of (3,5;11,232) (24 December 2026).

**Overlap audit at b2b612fe54b756c1c6d8a5f155fffb5da0445fa5.** Checked THEORY.md, both indexes, canonical §§17.21,28–31,46,49–68, digit/defect/residue maps and weighted normal form. Prior §17.53 prices a single reciprocal-token overlap, §§17.62–63 give high-count shapes, §17.65 simultaneous near-unit tests and §17.68 exact packing excludes all support-two-child modes of this group. The following strict extension handles two-token overlapping coefficients and the small shifted-block equality cases, closing all nonbinomial rows. Background [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6). No numerical exponent check.

**Two-token complement lemma.** For eta=u/27, u in {2,10}, if 0<lambda<=1 has canonical mass <=2, then 1-eta*lambda has ternary mass >=5. For lambda=3^-j, the numerator is 3^(3+j)-u, of mass 2(3+j)-s3(u-1)=5+2j. Otherwise lambda=3^-j+3^-k with 1<=j<=k. The numerator 3^(3+k)-u(3^(k-j)+1) has mass 2(3+k)-s3(u(3^(k-j)+1)-1). The subtrahend is a sum of four reciprocal-token-derived integer powers and is prime to3 for both u; subtracting one decreases its digit mass by one, so s3(subtrahend-1)<=3. Thus the mass is >=3+2k>=5. This argument is symbolic for all j,k, not a depth truncation. Also any fractional coefficient of a constant-one supplied formula of budget<=3 has canonical mass<=2: for D<=4 reserve its constant and distinct leading token; for D>4 use §17.62, either saturation (integral), a shifted K2 times unit binomial (one fractional token per coefficient), or K3 without outside factor (two internal bins, with at most two fractional tokens at a single positive exponent). These facts extend the overlap obstruction to a budget-three unit-constant factor.

**Remaining rows.** After §17.68 the ten nonbinomial rows of the §17.64 screen are the following; use E={10/27,2/27}, J={1/3,1/27}:
```
1,1,2,3,1,2,4,4,1      (1,E)
1,1,2,4,1,2,4,8,3      (1,E)
1,1,2,4,1,4,4,4,1      (1,E union {8/27,32/81}), (1/3,8/9)
1,1,3,3,1,2,8,4,3      (1,E)
1,1,3,3,2,1,4,8,3      (E,1)
1,1,3,3,2,2,4,4,1      (2/3,4/9),(4/9,2/3)
2,1,2,3,1,2,4,4,1      (1,E)
2,2,2,2,1,1,4,4,1      (1,J),(J,1)
2,2,2,3,1,1,4,8,3      (1,J),(J,1)
3,2,2,2,1,1,4,4,1      (1,J),(J,1)
```
The notation is the retained table's orientation, and swapping factors changes nothing. The full polynomial A has A_s=1, A_2s=8/9, e>=1, and for e=1 exact signatures require z=3s/2 (§17.68). Every early coefficient is one. If F(0)=1,H(0)=eta<1, then H_r=1-eta F_r at every early position; thus H must supply all e+1 positions. When F is absent at all early positive indices, H_2s lies in [8/9-eta,8/9], strictly fractional, and a distinct later monic leading term is necessary. The same statements hold in the swapped orientation.

**Rows with E, budget<=3 on H.** In rows1,4,5,7 orient F constant1 with budget<=3 and H constant in E,budget3,t2. J gives D_H<=6. Any early overlap by F has coefficient mass<=2 by the preceding lemma, forcing H_r mass>=5 plus another early contribution and t2 constant tokens, so D_H>=8, impossible. With F absent early, H_2s>=14/27 and <=8/9, fractional mass>=2 (no positive pure reciprocal exceeds1/3 and is <1). Thus D_H>=2+2+2+1=7, still impossible.

**Row2, E and H budget4,t2.** If F has D=2 or4, it is one or two unit binomials, and §17.68's inheritance argument applies to each: H inherits the stated first/second-interval masses, and for e=1 also the positive 3s,4s (any two binomial shifts combine only above4s, both confined as in §17.68). Thus D_H>=17 at e=1, and >=19 at e=2 or3, impossible at b4. So F is a D3 trinomial with one reciprocal-power middle coefficient. If D_H>8 then §17.67's nested high-count price (two early units of A) permits only one unshifted block with k=3 or4; a shifted+unshifted pair of K2 or k=2 cannot admit two early units. For local H first-interval raw contributions there are at most (k-1)+2(4-k)<=4 tokens (one per interior binomial, two per exterior). Even when H itself has no unit at that index this bound holds because H has no positive exponent below s. An early overlap forcing H_r mass>=5 is impossible. If D_H<=8 and e>=2, overlap gives at least5+e+2>=9. For e=1 overlap would require exactly eight raw tokens, five at overlapping position, one at other early unit, two constant; only two positive positions s,z are available, so z=3s/2 must be the leading unit and s the overlapping position. Then F=1+lambda X^s+X^b with b>z, lambda reciprocal power, H_s=1-eta lambda,H_z=1. The second coefficient is lambda(1-eta lambda)+[b=2s]eta. For lambda<=1/3 this is <=1/3+10/27=19/27<8/9; for lambda=1 it is 1-eta or1, neither equals8/9. Thus overlap fails also in the low state.

Once early overlaps are excluded, H inherits at least two early units. The b4 exact packing replay of §17.68's menu for eta10/27 gives assignment counts 6,10,13 at k=2,3,4, and for eta2/27 gives 20 each; maximal disjoint unit groups one in every case. Thus D_H<=8. If F has a term at 2s it cannot be a unit because A3=5/9 or other value <1 and H_s=1, so F_2s<=1/3 (one fractional reciprocal). Hence H_2s in [8/9-10/81,8/9]=[62/81,8/9]. The only number in this interval of canonical mass<=3 is7/9: sums of three reciprocal powers below one are at most7/9, with next largest <=19/27. Attaining7/9 would require eta F_2s=1/9, impossible since eta has reduced numerator 10 or2 and F_2s a reciprocal power. So H_2s has mass>=4. Two early, this coefficient, const2 and separate leading give D>=9>8. Row2 fails.

**Row3.** For F const1,H const in E union {8/27,32/81}, H budget4,t4. The new §17.67 early-unit price in the enclosing A requires D_H<=8; J(4,4) only permits5 or9. Thus H has a single positive raw token and is binomial, at most one early unit can involve its only positive index, while F-exclusive coefficients <=eta<1. For the other pair F(0)=1/3,H(0)=8/9, the high D9 t4 requires TypeIII; 8=2*4 needs denominator exponent>=3, not2. So H binomial by the same D5 slice. Both constants subunit require every early unit to overlap both, impossible.

**Row6.** Both b3,t2 with constants2/3 and4/9. The simultaneous near-unit proof of §17.65 row5 applies unchanged at each of the two required early positions: F_r>=3/4,H_r>=5/6, D6 product and D5 addition shapes each give an early coefficient too small when supplying two distinct positions, D<=4 forces both positive coefficients one and their combined coefficient10/9. Thus it fails.

**Rows8,10 and the reversed smaller strict-subunit orientation of row9.** Orient H as the budget-two,t1 subunit factor with eta in J. It must have at least two early positive positions. If eta=1/27 then H_r>=26/27 and any overlap would require mass>=6, impossible. If eta=1/3, an overlap gives H_r in [2/3,1), mass>=2; together with another early and constant this requires saturation D4. A saturated b2 with this constant is product of one unit binomial and one 1/3-constant binomial, whose only fractional coefficients are1/3 by distinct supports from the integer shifted copy. Thus overlap impossible. With no overlaps, H_2s>=5/9 (or23/27), positive fractional mass>=2; D>=2+2+1+1=6>4.

**Last orientation of row9: F budget2 constant one, H budget3,t1, eta in J.** F with D2 or4 is one or two unit binomials, excluded by the same inheritance bound from §17.68. Hence F=1+lambda X^a+X^b with one positive reciprocal-power lambda and b>a. If eta=1/27, overlap costs H_r mass>=6. With D<=6 it cannot also supply another early coefficient and constant; if D=8 saturated, any early coefficient uses at most three raw tokens, so overlap impossible. No overlap then H_2s>=23/27 of mass>=4; e>=1 needs D>=8, requiring saturation, but two early units at eta=1/27 are prohibited by §17.61.

Take eta=1/3. If D_H=8, saturation has exactly one subunit binomial of constant1/3; its only fractional coefficients are1/3. All early H coeffs >=2/3 must thus equal one, so there is no overlap; but then H_2s>=5/9 fractional, contradiction. At D=5 the high-count shape is shifted K3 with constant1/3; its first positive coefficient is the product of its two interior reciprocal constants, a pure reciprocal. Because it must be >=2/3, it is one and both internal constants must be one. All positive coefficients are integral, so there is no overlap and fractional H_2s impossible. At D<=4, an overlap costs at least two raw tokens, plus another early position and constant, forcing D=4, exactly two early positive positions, overlap at s (nonleading), z monic leading, e=1. If lambda<=1/3 the overlap mass is >=4 by §17.53, impossible; hence lambda=1, H_s=2/3. Then A2s=2/3+[b=2s]/3, neither 8/9. Without overlap H_2s>=5/9 gives D>=6>4.

Finally D_H=6 is the single shifted K2 times one reciprocal-constant binomial, since its relative count is 3/4, its t=1, and b=3. Write H=(gamma+X^r(X^d+alpha))(beta+X^q), gamma beta=1/3. The early first-level weights are beta*alpha,beta,gamma, contributed respectively at r,r+d,q if in the first interval. If beta=1/3,gamma=1 the weights are alpha/3,1/3,1, so at most one early unit or near-unit position >=2/3 can use the first two (only if alpha=1 and r=r+d, impossible); the singleton one cannot combine with another positive weight. Thus two early positions each >=2/3 are impossible. If beta=1,gamma=1/3, weights are alpha,1,1/3. To have at least two early positions >=2/3, one must be the singleton one at r+d. The other must either be a singleton alpha=1, or group alpha+1/3 with alpha=1/3 (giving 2/3); alpha<=1/9 fails. In the first case the positive part of shifted K2 is integral and the outside binomial unit, hence all fractional positive coefficients of H can only be 1/3, with both early positions unit; H_2s>=5/9 fractional fails. In the grouped case r=q=s and r+d=z>s (the first shifted-product position precedes its leading). Then H_s=2/3, H_z=1, and H_2s contains 1/3 from the cross at r+q; the early A equation forces F_s=1. Consequently A_2s>=H_2s+F_s H_s>=1, contradiction. Three early positions are impossible from this same weight menu unless all three weights >=2/3, which they are not. This closes the last orientation and all ten rows.

**Endpoint.** All nonbinomial and binomial modes of 11/232 are excluded. Six peak groups remain: 80/241,20/223,26/191,23/151,10/233,22/155. Universal 39-term theorem unchanged; 40-term extension still open. The two-token overlap lemma and exact small shifted-block analysis are general normalized-grammar tools.



17.70. Ordered complement-count price, both remaining zeroed modes and complete 10/233 exclusion (24 December 2026).

**Overlap audit at a676ed65a9617592805ae96748835d3ec27344fa.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–69, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. Prior §17.49 bounds each interval count by e+1, §§17.51,62 give shifted-constant digit caps, §§17.55,61,63,68 give high-count packing/shape restrictions. New here is the ordered, index-specific rather than uniform pair-count cap, with a resulting stronger digit-mass sum; the high-count shape argument and near-unit residual close 10/233 at budget38 and both outstanding zeroed modes. Strict extension, not numerical exponent verification. Background [Altman 1603.06122](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6).

**Ordered count bound.** List first-interval occupied positions s<z_1<...<z_e<2s, together with s. At second-interval position s+z_j, any ordered two-positive pair uses only s,z_1,...,z_j, because both positions >=s and each <=z_j. Each has at most one complementary partner. In particular
```
2 <= n_j <= j+1,
```
rather than the common bound e+1. The two directed endpoint pairs ensure the lower bound. For (3,5;10,233) and (3,5;20,223), first/second states are (9,9),(8,8), and second-interval state (9-n,9-n) for n=0,...,9 (the last zero), otherwise empty. Consequently the first min(e,7) positions s+z_j necessarily carry fractional positive A coefficients. Their successive canonical digit masses have lower list
```
j=1,2,3,4,5,6,7:   3,2,2,2,1,1,1.
```
Indeed minimize s3(9-n) over 2<=n<=j+1. These lower masses are unconditional even if later shifted positions are absent, and they apply to any opposite factor forced to inherit these coefficients. Together with e+1 early units, A_2s=8/9 mass4 and separate later leading token, the positive mass is at least e+6 plus the sum of the first min(e,7) entries.

**Close both remaining zeroed modes.** By §17.62 the zeroed children for 20/223 at x=9 and 10/233 at x=7 have budget <=5, shifted constant one and a coefficient8/9 of digit mass4, so D<=18. That section already forces e>=5. The new ordered lower mass is at least 5+6+10=21 at e=5, and increases with e, contradicting18. These are the last outstanding zeroed modes among the six remaining peak groups. No relaxed fourth-interval mass search is needed.

**Complete 10/233 positive branch.** The four rows from §17.58 are
```
1,1,1,4,1,1,2,16,7
1,1,1,5,1,1,2,32,15
1,1,2,4,1,1,4,16,7
2,1,1,4,1,1,2,16,7
```
Exactly two raw constant tokens (one branch, one outer) represent 10/27=1/3+1/27. The branch has two reciprocal-power constants, product either1/3 or1/27. Exact e<=3 signatures are empty, requiring e>=4. To attain an early unit their sum must be >=1, so one is one. The other eta is 1/3 or1/27.

In a binomial row the binomial has unit constant, since among at least five early unit indices one must be exclusive to its opposite factor. The third A states are (5-m,59-m), m=0,...,5 (otherwise empty), so A3<1; the fourth has A4<1 since IJ=64>30 the coefficient-one cross capacity. By the ordered bound even the smallest s+z has positive fractional coefficient, so a binomial exponent r=s or r=z is impossible whenever z has fractional or absent s+z coefficient, which holds for all z (n>=2 and any feasible n<=9). Thus r>=2s; r=2s,3s impossible from A3,A4. The cross at2s+z alone from z and2s is144>30, hence r cannot equal s+z for any intermediate. The opposite factor H inherits s,E,2s and at least the first min(e,7) shifted s+z positions (and separately the leading term). Its total raw count including its own constant satisfies
```
D_H >= e+7+sum_(j<=min(e,7)) lower_mass(j).
```
At e=4 this is20; it increases thereafter. This excludes H budget4 immediately. For H budget5, D>=20 and t=1. The above-half spectrum §17.63 restricts relative count to saturation, K2 (D24) or K3 (D20), with any K shifted (one constant token), plus outside binomials. The early contributions have respectively at most 5, 2+3=5, or 4+2=6 raw reciprocal-power terms: a shifted block can contribute at most its entire positive raw support, each exterior binomial at most one term. To form five distinct unit coefficients from <=6 reciprocal-power terms each must be a singleton (any nonsingleton unit sum needs >=3). A singleton unit requires every other product factor to have constant one. Since H has strict subunit constant, the only possible source of such singletons is the unique subunit factor, if unique. Its available raw positive terms are at most4 (K3),2 (K2), or1 (binomial). Thus five unit singletons impossible. This excludes every binomial row, including e beyond seven.

For the remaining row F budget2,t1 and H budget4,t1, if F is strict subunit then every early unit of A needs F's positive support, whose cap at budget2 is four total (at most three positive positions), contradiction. Therefore F(0)=1,H(0)=eta in {1/3,1/27}. If D_F=2 or4 it is one or two unit binomials; apply the same inheritance test independently to each. Their shifted terms begin after3s and their combined shift >4s, so H inherits the same lower mass20, contradiction. Hence F has D3 and is 1+lambda X^a+X^b, a<b, lambda a positive reciprocal power.

All e+1>=5 early coefficients of H must satisfy H_r=1-eta F_r>=2/3. Consider D_H>8. By §17.63 its high shapes at b4,t1 are saturation16, K2-times-two-binomial D12, K3-times-one-binomial D10, K4 D9 or two shifted K2 D9. Saturation has only four first-interval contributions; the K2 and two K2 shapes have at most4; all impossible. K3 plus one binomial gives at most5 early raw terms, so five early positions of coefficient >=2/3 must be singleton terms equal to one, impossible because the strict-subunit factor can supply at most4 singleton units. The K4 shape is a shifted product of three reciprocal-constant binomials plus eta. If one internal constant is subunit, the other two unit factors have collision-free unit support (their product occurs times the subunit factor leading term), giving at most four integral-unit terms, and all fractional terms are the single reciprocal subunit <=1/3. If two internal constants are subunit, of the eight raw positive terms at most two are units, and at least two have both subunit constants, hence <=1/9. Five distinct coefficients >=2/3 would require at least two singleton units and three groups of two terms, using all eight; each two-term group must consist of two weights1/3 to reach2/3, impossible with the two weights <=1/9. With three subunit constants there is at most one unit and five such positions require >=1+4*2=9 terms. Finally if all internal constants are one, every positive H coefficient is integral; every early coefficient is then one and F absent early. At 2s the coefficient H2 either one (exceeds A2=8/9) or zero (leaving eta F2<=1/3), both impossible. Hence D_H<=8.

For the remaining low states D_H<=8, an early overlap for eta1/27 requires mass >=6 in H_r, plus four other early contributions and one constant, impossible. For eta1/3 an overlapping middle coefficient lambda<1 costs >=4 by §17.53, again impossible with four other early positions and a constant token. Thus any overlap uses F positive coefficient one and H_r=2/3, requiring two raw tokens. If no overlap, H inherits at least five early units and H_2s>=5/9, fractional mass>=2; with its constant and separate later leading, D>=9. If both F positive positions overlap, H requires >=2+2+3+1=8 raw tokens, forcing all H positive support inside [s,2s), while F also has degree <2s. Then deg(A)<4s, contradiction to the Newton-line restriction §17.1: v3(A_2s)=-2 and v3(A0)=-3 with monic leading give deg(A)>=6s. If exactly one overlap, H has used at least seven raw tokens (five early with one mass2 plus constant), leaving at most one for later coefficients. This F overlap must be its middle term lambda=1: an overlap at the leading term would put its earlier positive term inside [s,2s) and hence give a second overlap. If the overlap is at s, H_s=2/3, cross at2s contributes2/3; F_2s is zero or one. In the latter case A2>=1; in the former H2=2/9 needs two raw tokens, too many. If overlap is at z>s, F has no positive term at s, and H_2s equals8/9 or5/9 according as the later monic term is not or is at2s. Both masses exceed the remaining one-token allowance. This closes the final row.

**Endpoint.** 10/233 is entirely excluded, as is the zeroed mode of 20/223. Five peak groups remain: 80/241,20/223,26/191,23/151,22/155. All remaining groups are now positive-chain modes. The established universal theorem remains 39 terms; the 40-term extension remains open. The ordered pair-count lower digit-mass price is generic whenever the second-interval coefficient states and first-interval ordering are known.



17.71. Seventh-index nonlattice multiplicity obstruction and complete 22/155 exclusion (24 December 2026).

**Overlap audit at 370454a008ca408501da39692f64e84901b29a39.** Checked THEORY.md, both topical indexes, canonical §§17.21,28–31,46,49–70, fixed-defect ranks, ranked residue windows, sparse-digit rigidity, canonical ternary digit map and weighted normal form. §17.67's fifth-index zero, §17.69's near-unit overlap and §17.70's ordered pair bounds are prior; the new lattice-prefix argument detects the forced *multiplicity* of nonlattice coefficients from the seventh cross residual, rather than testing only absence/presence or a bounded gap. It excludes every e=0 row of 22/155 in one step; then a tiny second-interval cross price finishes its remaining nonbinomial e=1 modes. Background [Altman 1603.06122](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna 2111.00671](https://arxiv.org/html/2111.00671v6). Strict general symbolic extension, no numerical exponent evaluation.

**Generic prefix/multiplicity method.** At a nonlattice exponent between two small lattice levels, first enumerate exactly the possible bounded states from earlier interval states and the directed pair contributions. At a subsequent integral lattice exponent, compute the known lattice cross base. The residual equation restricts the sum of nonlattice pair increments; if the required sum is small, large pair types are forbidden and its congruence can force many repetitions of a small specific pair type. Each such pair requires distinct supporting exponents (except the unique possible midpoint), and tracing each state to a predecessor can give a much larger total mass than the prefix alone. This method does not declare the entire support lattice just because its initial coefficients are lattice; it explicitly accounts for off-lattice pairs.

**22/155, e=0.** Put L(z)={(a,b):155a+22b=z,0<=a<=9,0<=b<=81}, R=2187. The first four lattice states at ns are (9,36),(5,20),(7,1),(4,22). For clarity use interval units s=1, without assuming integral exponents. There are no occupied positions in (1,2). At a noninteger position in (2,3) the only possible nonzero state is (9,36) (no earlier pair can contribute there). At a noninteger in (3,4), possible states are (9,36) (no earlier pair) or (1,4) from the two directed pairs 1+(position-1), provided the preceding noninteger in (2,3) is occupied. Two positive noninteger positions >=2 cannot yet sum below4. Whenever we describe a possible nonzero state, the position may instead be absent if its equation permits; this only weakens our necessary tests.

At the fifth coefficient the lattice base487 leaves slack242 below the maximum cross729. Any extra noninteger pair must lie in (2,3) on both sides; it contributes at least 324, even at a self-pair. Hence no such pair occurs at5, and the state is (0,33), in particular A5=0, as in §17.67.

At the sixth lattice coefficient the known base is 494. Any additional nonlattice pair has one position in (2,3) and the other in (3,4), because their sum is6. Their directed combined contribution is either 648 (both first states) or72 (first and small state); the available slack235 excludes648 and bounds the count of72 increments to three. The exact L equations for total extra 0,72,144,216 give respectively (1,25), empty, empty, empty. Hence sixth state (1,25), A6=1/9. This conclusion uses the nonlattice-state restrictions just proved, not a hypothetical continued lattice support.

At a noninteger position in (4,5), possible prior crosses are a=0,72,648 from the pair with 1; b=0,360 from the pair with 2; and 324c from ordered pairs of noninteger positions in (2,3), with c=0,1,2 since higher cross yields negative residual. The full possible nonempty states are obtained by
```
(a,b,c)      L(R-3*(a+b+324c))
(0,0,0)      (9,36)
(0,0,1)      (5,20)
(0,0,2)      (1,4)
(0,360,0)    (7,1)
(648,0,0)    (1,4)
```
All other listed combinations are empty. This local table allows any incidence even if incompatible globally; that is conservative.

Now at7 the lattice base is584 (using all six states above). Iterate integer extra cross C=0,...,145 and retain exactly the values with L(R-3*(584+C)) nonempty:
```
5,13,20,27,35,42,57,64,79,86,101,123,145.
```
An extra noninteger pair is either one position in (2,3) with its complement in (4,5), or two positions in (3,4). Using the state tables, a directed combined cross of the first kind is 648,360,72 or261; it must be72 or is forbidden by slack145. In the second kind, first/first gives648, first/small gives72, and small/small gives8. The only possible self-pair is at position 7/2 in (3,4). Its first state produces324>145; its small state (1,4) requires the predecessor5/2 in (2,3). But that predecessor would have a forbidden self-pair at5, contribution324>242. Thus no self-pair can occur at7.

Every allowed extra cross is now a multiple of eight (72 or8), so the residual list permits only64. In particular there is no 72 increment and there must be **eight distinct unordered small/small pairs**, using sixteen distinct positions in (3,4), because each position has a unique complement. Each of these small states has A coefficient1/9 and requires its distinct predecessor exactly one unit earlier in (2,3) with first state A=1. This gives 32 distinct additional positive coefficient tokens, none at a lattice position. The lattice coefficients 1,5/9,7/9,4/9,1/9 at1,2,3,4,6 have mass 1+3+3+2+1=10, and the last is fractional, giving a separate later leading term. Total positive canonical mass >=43. But the maximum raw positive count over the 22 positive-chain rows of §17.58 is29: direct J table evaluation max(D1*D2-h*l), or read the row list in §17.64 and the J recurrence. Thus no e=0 formula is possible, regardless of either branch's shape.

**Remaining e>=1 modes.** Section 17.67 already excludes all binomial-cap-two rows at e>=1. The only other retained rows in §17.64 with eCap>=1 are, in its 22/155 order, rows5,15,22, with eCap=1:
```
1,1,2,4,1,3,4,4,1     (1,E), E={7/9,19/27,13/27}
2,2,2,3,1,2,4,4,1     (1,J), J={2/3,4/9,10/27,4/27}
3,3,2,2,1,1,4,4,1     (1,U) or reversed, U={1/3,1/9,1/27}.
```
Orient unit-constant factor F of budget2,t1; H has strict subunit constant eta. If F D=2 or4 it consists of unit binomial(s), already covered by the §17.67 inheritance argument (apply it to each binomial, as their degrees >2s cannot combine below4s). In particular H would need the early,2s,s+z,3s and leading mass, exceeding caps8,6,4 respectively. Thus F D=3 is 1+lambda X^a+X^b with a<b, reciprocal power lambda. There is one intermediate z and A_(s+z)=1/9. H_s,H_z>=1-eta>1/9 (all eta<=7/9). If F has both positive positions in the early interval, its leading unit at one forces a cross with the opposite H early coefficient at the other >1/9, impossible at s+z. If F has exactly one early position, it must be the middle term, and the H coefficient at the other early position is one. Then the cross at s+z includes lambda, forcing lambda<=1/9, i.e. its denominator exponent j>=2.

By §17.53 the overlapping H coefficient then has canonical mass s3(1-eta)+2j. For E this is >=2+4=6, plus the other early unit and three constant tokens gives >=10>J(4,3) max8. For J the price is >=1+4=5, plus the other unit and two constant tokens gives >=8>J(3,2) max6. For U the price is >=2+4=6, above budget2's total cap4 alone. Thus no early overlap is possible in any of these rows. H inherits both s,z as units.

For row5, eta in E, H2s and H_(s+z) are both positive fractional: with F absent early there is no positive-positive cross at these positions, and neither eta F_2s=5/9 nor eta F_(s+z)=1/9 can hold since the reduced numerator of eta is 7,19 or13, not dividing 5 or1. If F_2s is zero, H2s=5/9 of mass3. If it is one, then eta>5/9 impossible, or eta=13/27 gives H2s=2/27 mass2. If fractional reciprocal, F_2s<=1/3 gives H2s in [8/27,5/9], so the only potential single-token coefficient is1/3. That would require eta F_2s=2/9, excluded by the same numerator divisibility. Thus H2s mass>=2, and H requires two early units, positive mass>=2+1 at the two shifted indices, its three constant tokens and distinct later leading: D>=9>8. For row15 the numerators 2,4,10,4 similarly cannot divide5 or1. H2s and H_(s+z) positive fractional, hence D>=2+1+1+2+1=7>6. For row22 eta in U is at most1/3, so H2s=A2s-eta F2s is positive fractional, requiring two early units, one constant, this later coefficient and distinct later leading: D>=5>4. All remaining modes fail.

**Endpoint.** 22/155 completely excluded. Four peak groups remain: 80/241,20/223,26/191,23/151 (all positive-chain only). Universal 39-term theorem remains the proved endpoint; 40 terms still open. The high-multiplicity lattice residual method is independent of degree and can be reused to screen any rational factor with bounded coefficient equations.


17.72. Constant-specific joint first-interval coefficient mass and the two remaining 26/191 states (24 December 2026).

**Overlap audit at 52f6ec68910bd6e652cf2274471cacfa747a8bb0.** Checked THEORY.md, integer-complexity/index.md, canonical §§17.21,28,31,52,54–56,63–71, sparse-digit-chambers-and-cube-rigidity.md, fixed-defect-rank-shells.md and ranked-residue-window-counting.md. The joint raw-token states J, inverse-carry constant partitions, early-support bound H, strict early-unit envelope U, and exact high-count one-block packing are prior. Here the actual rational constant and total raw count are retained simultaneously with a bound on the **sum of first-interval coefficients**, rather than just their number. This is a strict joint-state refinement. Low-defect context: [Altman](https://arxiv.org/abs/1603.06122), [Altman–Arias de Reyna](https://arxiv.org/html/2111.00671v6). No fixed numerical target or weighted intrinsic-cost transfer.

**General coefficient-mass envelope.** In the normalized nonnegative monic grammar of §17.31, with coefficients <=1, let a positive constant c in Z[1/3], exact raw count D, raw constant count t and budget <=b be specified. Define E(b,D,t,c) as an upper bound on the sum of coefficients at indices in [s,2s), where s is the least positive exponent. Impossible states are omitted. Require a feasible J state and an expansion of c as exactly t reciprocal ternary powers with nonnegative denominator exponents. At c=0,t=0 use E=D as a bound on the entire coefficient sum, even if a positive monomial shift has been applied. No other c=0 state is possible. For c>0 take the maximum of:
```
E(b-1,D,t,c)
E(b-q,D-q,t-q,c')              1<=q<=min(b,t), c=c'+delta
c2 E(x,D1,h,c1)+c1 E(b-x,D2,l,c2)
   1<=x<b, D1*D2=D, h*l=t, c1*c2=c, 0<c1,c2<=1
```
In the additive case c' and delta are respectively sums of t-q and q raw reciprocal tokens; in the product case c1,c2 are sums of h and l such tokens. Cap the maximum by min(H(b,t),D-t). For the product, positivity means every child's least positive exponent is >=s. There is no positive-positive contribution below 2s, and the child's indices in the parent's first interval belong to its own first interval. Thus multiply each child's coefficient-mass bound by the opposite constant, rather than adding unweighted support bounds. Constant additions leave positive terms unchanged; a zero-constant child is covered by its whole coefficient mass. The caps follow from coefficients <=1 and each raw nonconstant token <=1. This proves necessity inductively, including unused budget; no attainability is asserted.

The recursion is finite even with arbitrary rational ternary scales. Enumerate all inverse carries of the canonical expansion of c to length t; an additive split chooses a submultiset of length t-q. At a product enumerate all sorted multisets A,B of nonnegative denominator exponents of lengths h,l whose multiset of sums is exactly one such expansion. One finite enumeration normalizes min A=0, enumerates remaining exponents up to max(sum multiset), then constructs B in nondecreasing order by removing the required multiset A+j for each candidate j. Restore exactly the tokens removed, even after a failed candidate. Finally distribute any integer shift z=0,...,min B from B to A, rejecting c1>1 or c2>1. This is exhaustive because any admissible raw expansion can be normalized this way. All arithmetic can be exact rational using numerator and ternary denominator exponent. A unit coefficient count l requires E>=l. This screen is strictly stronger than H or U alone, and can be combined with any previously established total positive mass and support bounds.

**Application to (3,5;26,191), x<=10.** Use §17.64's exact constant-pair filter and the lower interval states from §17.52. There are 14 nonempty rows and 71 row/constant combinations before this new test. Every passing exact or relaxed signature has e>=4. A_s=A_z=1 at the e intermediate positions; A_2s=7/9 has digit mass3; each A_(s+z)=(9-2n)/9, with n=2,3,4, is positive fractional. The least intermediate z has n=2 because any sum of two intermediate indices exceeds s+z: its mass is3, with the others at least1. A_3s=(3-2m)/9, m=0,1, is positive fractional, and a separate leading monic token is required. Hence A's positive mass is >=2e+8.

All retained constants of the first child F are one; the opposite H has strict subunit constant eta. In a binomial case F=X^r+1, the position restriction is r>2s, r!=3s,s+z. Indeed an early shift contradicts the fractional second-interval coefficients; r=2s gives A_3s>=1 and r=3s gives A_4s>=1. The latter is forbidden since at 3s the bounded states are (3,33) or (1,29), and the fourth cross i*b3+j*a3+IJ exceeds the coefficient-one capacity156. At r=s+z, the shift at 2s+z would give a unit, while the pair (z,2s) has directed cross iJ+jI=252>156. Thus H inherits the entire displayed mass lower bound and all e+1 early units. A saturated budget-two count-one D=4 first child with constant one is a product of two unit binomials; the same restriction applies independently to both factors. Their combined shift exceeds 4s, so inheritance still holds.

For each retained row, each exact constant pair, each integer e=4,...,eCap, and each admissible J state of both children, impose D_F D_H-h*l>=2e+8 and the following additional tests. If F is a binomial or the just-described saturated product, impose D_H-l>=2e+8 and E_H>=e+1. Otherwise impose eta E_F+E_H>=e+1. The complete surviving combinations (budgets x,y; raw constant counts h,l; eta; e,D_F,D_H) are:
```
1,8;1,5;17/27         4,2,31
2,7;1,5;25/27,23/27,17/27  4,3,9
1,7;1,4;8/27          4,2,30
2,6;1,4;8/9,22/27,20/27,16/27,14/27  4,3,8
```
In both D_F=3 rows, H has exactly four positive raw tokens, and so at most four occupied positive indices. But at *every* early unit of A, H must be positive, since F's opposite constant eta<1 and F's coefficients are <=1. Five early units are required. These two rows are impossible. The two remaining binomial states have H envelopes E=52/9 in each case: (b,D,t,c)=(8,31,5,17/27) or (7,30,4,8/27). They have not yet been excluded. All other constant/row combinations for this peak are eliminated.

**Exact replay.** Build all J (D,t) states at budgets 0..8; cardinalities 1,3,8,18,39,83,170,350,712. Memoize the E recursion, with exact BigInt numerators and nonnegative denominator exponents, and enumerate inverse carries and pair-sum partitions as above. The 71 input combinations yield the ten surviving row/pair entries displayed, eight of which fail the final positive-support test. No exponent enumeration was used. The overall proven universal support endpoint remains 39 terms; the four remaining numerator groups persist, with this one reduced to two precise joint states.


17.73. Backtracking the coefficient-mass envelope: complete 26/191 exclusion (24 December 2026).

**Overlap audit at 1f85b3e75c564e12c1bc0b32872aa12cac7f2d60.** Checked THEORY.md, both topical indexes, canonical §§17.31,52,54–56,63–72, sparse-digit/cube rigidity, fixed-defect ranks, ranked-residue counting and the general weighted normal form. §17.72 supplies the exact constant-conditioned recursion and leaves two states. The strict subunit-support obstruction is prior (§17.52); the new synthesis preserves the feasible root *transitions* of the joint recursion rather than only its scalar maximum. This is a strict extension of the budget-38 exclusion, not a numerical exponent check.

**General transition backtracking.** If a positive-constant supplied expression is required to have L early unit coefficients, then any chosen root transition in E(b,D,t,c) must have uncapped coefficient-mass upper bound at least L. Retain every such transition, not merely an optimizing one. A constant addition passes the same unit requirement to its child if that child has positive constant. A product with a strictly subunit constant on one or both sides requires that every early unit position be in the support of each strictly subunit child: otherwise the coefficient is its constant times the opposite coefficient, strictly less than one. In particular if either such child has D_i-t_i<L, the transition is impossible. This gives an exact necessary-state backtracking procedure with no exponent enumeration, complementing the unconditioned U bound and mass bound. It is not an attainment criterion.

**Final two states.** In §17.72 both states require five early units of H, since e=4. Reuse its exact enumeration of raw constant partitions and J states, now recording each root transition whose uncapped E value is >=5. The complete deduplicated list is:
```
(b,D,t,c)=(8,31,5,17/27):
    addition q=1, child (7,30,4,8/27), upper E=52/9.
(b,D,t,c)=(7,30,4,8/27):
    product (2,3,2,2/3) * (5,10,2,4/9),
    or swapped, upper E=(4/9)*1+(2/3)*8=52/9.
```
There is no feasible unused-budget transition at either state with bound >=5. In the first state the positive-constant child inherits the five units, exactly the second state. In the second state the child of constant 2/3 has just D_i-t_i=1 positive raw token; it must be present at every early unit. As both constants are positive and strictly less than one, this contradicts the five distinct early positions. Therefore both states are impossible.

**Exact control and endpoint.** The root-transition list was generated by the full J recurrence through budget 9 and exact rational E recurrence of §17.72, retaining all qualifying additive partitions and all factorizations D1*D2=D, h*l=t, and both orientations. Results are one additive and two ordered product transitions after deduplication. This proves the entire peak (p,q;u,v)=(3,5;26,191), x<=10 excluded. Three peak groups remain at symbolic budget38:
```
(a,x,y,p,q,u,v)
(19,13,6,4,5,80,241)
(23,9,6,3,5,20,223)
(24,8,6,3,5,23,151)
```
The universal 39-term statement of §17.57 remains the proved endpoint. The 40-term statement awaits these three groups; do not interpret the reduced symbolic list as a numerical complexity certificate.


17.74. Sixth-index nonlattice obstruction and joint-mass reduction of 23/151 (24 December 2026).

**Overlap audit at 7fe9d46d74b42119d573e0ccbe656fcde4d76ba4.** Checked THEORY.md, both topical indexes, canonical §§17.28,31,46,49–74 (through 73 before this addition), especially §17.54's smaller-budget version of this peak, §17.71's nonlattice method for a different numerator pair, and §§17.72–73's constant-specific mass recursion; checked sparse-digit rigidity, ranked-residue counting, general weighted form and the two canonical structural state maps. This is a strict synthesis: the sixth lattice residual is incompatible with every possible nonlattice increment, independently of tree budget, and the joint E-state screen then applies to the positive-intermediate modes. No numerical exponent evaluation.

**No zero-intermediate mode at any budget.** For (p,q;u,v)=(3,5;23,151), use L(z)={(a,b):151a+23b=z,0<=a<=9,0<=b<=81}, R=2187, and scale exponents by the first positive exponent s. If e=0 there is no occupied index in (1,2). The first four lattice states (from base crosses 0,324,360,487) are (9,36),(5,20),(2,35),(1,25). At a nonlattice position in (2,3) the only possible nonzero state is (9,36); in (3,4) the state is either (9,36) or (1,4), the latter arising from the two directed terms 1+(position-1), with cross648. At lattice index5 the known cross is476, leaving slack253. Additional nonlattice pairs must lie in (2,3) on both sides; their contribution is at least324 even for a self-pair. Thus none occurs, and the fifth state is (0,33). At index6 the lattice cross is512, leaving slack217. Every extra nonlattice pair must have one index in (2,3), the other in (3,4). Its directed contribution is either648 or72. The former is impossible, and the only total extra candidates are 0,72,144,216. But
```
L(651-3j)=empty for j=0,72,144,216.
```
Contradiction. This rules out e=0 at arbitrary normalized budget, without ever declaring the whole support lattice.

**All intermediate-count modes.** Any e>=1 has first/second states (9,36),(5,20), all e intermediate states (9,36), and the only third state is (2,35) at complement count m=0. Every s+z from an intermediate z has exactly two ordered contributing first-interval pairs: larger counts are impossible by L(R-3*324*n), whose only nonempty values are n=0,1,2 with states (9,36),(5,20),(1,4). The same list exhausts all nonzero states in (2s,3s). At 4s the lattice cross is487; extra nonlattice pairs couple an intermediate first-state index with one in (2s,3s). Their cross is648,360 or72. With slack242 only totals 0,72,144,216 need checking. L(726-3j) has only the state (1,25) at j=0, so all four lattice coefficients are forced for arbitrary e. A has positive canonical mass at least 2e+8: e+1 early units, mass3 at 2s, e shifted coefficients of mass1, mass2 at 3s, mass1 at 4s, and a separate leading unit. This count does not assume there are no further support positions.

For a monic binomial factor in the positive branch, its constant must be one because there are at least two early units (one would otherwise be exclusive to the opposite child). It obeys the previous positional obstruction r>2s, r!=3s,s+z: the early-unit overlaps and fractional A2/A3/A4 forbid r<=2s or r=3s, and r=s+z gives A_(2s+z)>=1, contradicted by the directed (z,2s) cross360>276. Hence the opposite child inherits all e+1 early units and positive mass at least 2e+7, omitting A4. A saturated budget-two count-one D=4 factor with constant one is two unit binomials and satisfies the same inheritance argument. Any factor with strictly subunit constant must have positive support at every early unit of A, giving D_i-t_i>=e+1.

**Exact joint screen.** Start with §17.64's 48 nonempty constant-filtered rows (193 row/constant pairs) for this peak at x<=8. For each retained pair, e=1,...,eCap, and both exact J(D,t) states, require D_F D_H-h*l>=2e+8 and the preceding subunit-support test. When either factor is a binomial (D=t+1) or the specified saturated unit-constant D4 factor, require the opposite child's positive mass >=2e+7 and E>=e+1. Otherwise require beta E_F+alpha E_H>=e+1, using the actual constants alpha,beta in §17.72. These are conservative tests, not joint realizability assertions. The complete retained list, after all e=0 cases are removed, is:
```
b,k0,x,y,h,l,M1,M2,eCap      ordered constants
1,1,1,6,1,4,2,16,4        (1,22/27),(1,20/27),(1,14/27)
1,1,1,6,1,6,2,8,2         (1,14/27)
1,1,2,5,1,4,4,8,2         (1,22/27),(1,20/27),(1,14/27)
1,1,2,5,1,6,4,4,1         (1,14/27)
1,1,3,4,2,3,4,4,1         (2/3,7/9)
2,2,1,5,1,3,2,8,3         (1,7/9),(1,19/27)
2,2,2,4,1,3,4,4,1         (1,7/9),(1,19/27),(1,13/27),(1,11/27),(1,5/27)
3,3,1,4,1,2,2,8,3         (1,2/3)
3,3,2,3,1,2,4,4,1         (1,2/3),(1,4/9),(1,10/27),(1,4/27),(1,2/27)
4,4,2,2,1,1,4,4,1         (1,1/3),(1/3,1)
```
The numbers of retained (e,D_F,D_H) states per constant pair, in the displayed row order, are (7,7,3),(2),(8,8,5),(1),(11),(4,4),(4,4,4,4,1),(1),(3,3,3,1,1),(1,1); total91. Only the third row's first two constants retain e=2; all other retained states have e=1. These counts were generated with exact rational inverse-carry and factor partitions of §17.72, and full J states, no exponent truncation. The row count is ten and constant-pair count24. Thus this peak is reduced but remains open, with the original three total peak groups still outstanding. The universal 39-term theorem remains the endpoint.


17.75. Two-early-unit cross price, trinomial exclusion and complete 23/151 group (24 December 2026).

**Overlap audit at ac50a4a12077f7e8f6204418afa897216f9ac015.** Checked THEORY.md, both topical indexes, canonical §§17.54,55,56,65,67,69–74, fixed-defect ranks, sparse-digit/cube rigidity, ranked residue counting and weighted normal form. Earlier near-unit overlap bounds (§17.65) and low-budget shifted-block examples (§17.69) did not combine the two early coefficient equations with their actual fractional sum-index coefficient in a general product. The cross price below is a direct strict synthesis; the trinomial case and exact E-transition backtracking close the residual §17.74 states, not a numerical target.

**Two-early-unit cross price.** Let a normalized positive-coefficient branch be F H, with positive constants alpha,beta<=1, and least positive exponent s. If two distinct early positions s,z in [s,2s) have coefficient one, then for r=s,z
```
beta F_r+alpha H_r=1,
F_r >= (1-alpha)/beta,   H_r >= (1-beta)/alpha.
```
There are no positive-positive contributions to these early coefficients. At s+z the two distinct products F_s H_z+F_z H_s therefore give the universal lower bound
```
(F H)_(s+z) >= 2(1-alpha)(1-beta)/(alpha beta).
```
An outer constant addition does not alter it. For the residual 23/151 group we have alpha=2/3,beta=7/9 in the only both-subunit row; the bound 2/7 exceeds the required 1/9. This excludes the entire fifth row of §17.74. The same inequality can be used at a nested product after removing constant additions and unit-constant binomials, provided the necessary early and sum-index coefficients have been inherited.

**Trinomial obstruction.** Use the full §17.74 coefficient requirements, in particular e>=1, A_s=A_z=1, A_2s=5/9,A_(s+z)=1/9,A_3s=2/9,A_4s=1/9, and A_(2s+z)<1 (the directed (z,2s) cross360>276). Suppose one factor F has constant one, D=3,t=1. Its two positive raw tokens occur at distinct positions r1<r2: the leading coefficient one cannot be the sum of two reciprocal powers of three. Write F=1+lambda X^r1+X^r2 with lambda a reciprocal ternary power, 0<lambda<=1. The other factor H has constant eta in (0,22/27]. Assume every positive contributing index lies in the ordinary normalized grammar, so both r_j>=s. We claim H needs **at least seven positive raw tokens**.

If the leading r2 is early, it cannot equal s (r1 precedes it). If r1 is not s, H_s=1 forces A_(s+r2)>=1, contrary to A_(s+r2)=1/9. If r1=s and r2 is an intermediate z, the early equations give H_s=1-eta*lambda and H_z=1-eta, and the cross at s+z is at least 1+lambda(1-2eta). This is bounded below by min(1,2(1-eta))>=10/27>1/9. So the leading r2 cannot be early.

If r1 is early and r2 is not, choose another early position from s and an intermediate z (including r1 if it is not s). H has coefficient one there, while H_r1=1-eta*lambda. Their cross at s+z forces lambda<=1/9. Thus H_r1>8/9 and <1, so its canonical ternary digit mass is at least five (the first two digits are 2,2, with a nonzero later digit). The other early unit has mass one. Also r2 cannot equal 2s, since this would give A_3s>=H_s>8/9. At 2s the only possible shifted contribution from F is lambda H_s if r1=s, of size <=1/9. Hence H_2s lies in [4/9,5/9], with mass at least two. This already requires at least eight positive raw tokens.

Otherwise r1>=2s, so H inherits all early units. The unit leading r2 cannot be 2s, s+z or 3s because of A3, A_(2s+z), A4, respectively. If r1=2s, the coefficient at 3s gives lambda<=2/9, hence lambda<=1/9; H2 is in [4/9,5/9] and H3 in [1/9,2/9]. H_(s+z)=1/9 unchanged. Two early units, these three fractional coefficients of combined mass at least four, and a separate monic leading term require at least seven tokens. If r1=3s, H2 and H_(s+z) are unchanged, with masses3 and1; again two early units and the separate leading term require at least seven. If r1=s+z, H2 and H3 are unchanged, with masses3 and2, already giving at least eight including early units and separate leading. In the remaining case H2,H_(s+z),H3 are all unchanged: no r1>2s can combine with an occupied index >=s to reach 3s, and the other direct shifts are excluded by the cases. These give an even larger mass. In all cases where a separate leading token is counted, the last counted positive fractional coefficient is distinct from it. This proof applies also if there are further intermediates; use any one z as required, and A_(s+z)=1/9 for each. It uses no arbitrary bound on exponent gaps.

All remaining nonbinomial rows of §17.74 except the both-subunit row have a D=3,t=1 unit-constant child (possibly after swapping). The opposite positive raw counts in the recorded joint states are <=6: for the third/fourth rows <=6, seventh <=5, ninth <=4, final row <=3. The preceding lemma excludes them all, including the only e=2 states. We are left solely with binomial modes at e=1.

**Binomial inheritance and exact terminal states.** Use H for the factor opposite the unit binomial, with eta among retained E={22/27,20/27,14/27}, or 7/9,19/27,2/3; in particular eta>1/9. Section 17.74 already excluded binomial degrees r<=2s, r=3s and r=s+z. In addition r=4s gives A4>=eta>1/9; r=4s-z gives A4>=H_z=1. No other positive shifted term can contribute at 4s, since for r>2s such a contribution requires an occupied positive index <2s, namely s or z. Thus H also inherits A4=1/9. Its positive mass is at least ten: two early units, masses3,1,2,1 at 2s,s+z,3s,4s, and a separate leading token. Apply D_H-t_H>=10 to the §17.74 binomial states. The remaining complete list, in (b,D,t,c) notation, is:
```
b=6,t=4,c=22/27 or20/27   D=14,15,16,17,18,20
b=6,t=4,c=14/27            D=15,18,20
b=6,t=6,c=14/27            D=16
b=5,t=3,c=7/9 or19/27      D=13,14,16
b=4,t=2,c=2/3              D=12
```
These 23 states are closed under all surviving addition/unused transitions with raw E>=2 (here no unused transition survives). Run the exact §17.73 root backtracking with threshold two early units, retaining every qualifying uncapped bound. There are thirteen additive transitions and twenty-five distinct ordered product transitions (duplicates from raw partitions removed, symmetric child orientations generated in the same normalized h<=l convention; for equal counts both orientations may occur). Every additive transition goes to another listed state; positive coefficients remain unchanged. The product transitions are exhaustively summarized as follows:
- At b6,t4,D18,14,16,20 where a product is allowed, the first child can be a unit-constant budget-one binomial; the other has budget5,t4 and D equal to half the parent count. Its positive raw mass <=6. At D15 the allowed product uses a b2,D3,t1 unit-constant trinomial and a b4,D5,t4 child (only one positive token). At D20 a further product uses a saturated b2,D4,t1 unit-constant factor and the same b4,D5,t4 child. Constants of that smaller opposite child are the parent constants.
- At b6,t6,D16,c14/27 the sole retained product is (3,4,2,2/3)*(3,4,3,7/9).
- At b5,t3,D14 or16 the allowed products are a unit binomial with a b4,t3 child of D7 or8; at D16 there is also the saturated b2,D4,t1 product with a b3,D4,t3 child. At D13 there is only an additive transition.
- At b4,t2,D12,c2/3 the products are a unit binomial with b3,D6,t2 child, or two unit binomials (saturated b2,D4,t1) with b2,D3,t2 child. There are no other product forms in the recorded list.

Every qualifying root with a strictly subunit child of just one positive token contradicts the two inherited early units. The strict two-subunit product is excluded by the cross price above. For the unit-binomial and two-unit-binomial products, apply the same positional restriction inside the residual H, including A4: at each positive index the residual polynomial has coefficient <=A, since only positive constant additions were removed and all exterior binomials have constant one. Its two early unit and four fractional coefficients remain the same. Thus the forbidden degree arguments still use the global A upper restrictions, and the opposite child must inherit all ten positive tokens; for two unit binomials apply the argument successively (their shared shift cannot affect these inherited indices). Every listed residual child has positive raw mass <=6. This is impossible. By decreasing-budget induction over the additive transitions all 23 states fail.

**Endpoint.** Exact J/E backtracking generated the 23 nodes and 13+25 transitions from the §17.74 row table, using the same inverse-carry constants and exact rational arithmetic as §17.72. The inequalities above prove their exclusion without exponent enumeration. The entire 23/151 peak at x<=8 is closed. Only two positive-chain groups remain at symbolic budget38:
```
(a,x,y,p,q,u,v)
(19,13,6,4,5,80,241)
(23,9,6,3,5,20,223)
```
The universal 39-term result remains established; 40 terms await these two groups. No new fixed numerical result or priority claim.


17.76. Joint early-support/unit envelope and a strict first-pair growth obstruction (24 December 2026).

**Overlap audit at 5d19b695ce74b4a709236a809d134a66f13aa089.** Checked THEORY.md, both topical indexes, canonical §§17.28,31,52,55–56,67,70,72–75, fixed-defect rank shells, sparse-digit rigidity, ranked residue counting and weighted normal form. The H/U envelopes discard the actual raw total count/constant; §17.72's E retains those but counts coefficient mass, not the number of truly unit positions. The following recursion is a strict joint-state refinement and includes the full high-intermediate range of the still-open 20/223 peak. The first-pair growth obstruction adapts §17.75's trinomial proof to coefficients that need not be as small as 1/9. No numerical exponent tests.

**Joint support/unit state.** For every feasible E-state (b,D,t,c) of §17.72, retain two more upper bounds S and U for the number of occupied positions and the number of exact unit coefficients in its own first positive interval. At c=t=0 take S=U=D (whole support). At c>0 use all feasible root transitions of E. At unused-budget or constant addition use the child's S,U. At a positive product with child constants a,d and bounds S_F,U_F,S_H,U_H, set S'=S_F+S_H. For U' use
```
a=d=1:             S_F+S_H
a=1, d<1:          min(S_H,U_H+S_F)
a<1, d=1:          min(S_F,U_F+S_H)
a<1, d<1:          min(S_F,S_H).
```
Cap S' by H(b,t) and D-t, and U' by S' and the integer floor of the *same transition's* uncapped E upper bound. Take maxima separately over all feasible root transitions; impossible states omitted. This is a finite exact rational **necessary envelope**, not a joint assertion of attainability. Proof: every first-interval coefficient of a product is d F_r+a H_r; both child indices are in their own first intervals when occupied. If a=d=1 the union bounds all units. If a=1,d<1 each unit requires H_r>0, and any such unit exclusive to H must be a unit of H itself; others require distinct F positions. This proves the second line, and symmetrically the third. If both constants are subunit, every unit requires both positions. The remaining caps are coefficient positivity, raw-token counting and the coefficient-mass inequality. This maintains the strict subunit obstruction under nested root transitions at specified constants and D, rather than resetting to a free-support bound.

**20/223 full initial screen, including high e.** Start from §17.64's 41 nonempty rows and 175 constant pairs, with eCap up to 15. The bounded states are (9,9) at every early position, (8,8) at 2s, (9-n,9-n) at s+z for ordered count n in [2,9], and (5-m,32-m) at 3s (m<=5). The third state is fractional or zero on A. For a positive first-interval pair sum (including a self-pair), its cross is at least81, exceeding the coefficient-one capacity60 (R=2187, v=223, max a=9). Thus **every sum of two early occupied positions has A coefficient strictly less than one**, even if its bounded state is zero. This also excludes an early shift of any unit binomial whose opposite factor has another early unit. The other binomial position tests r>2s,r!=3s,s+z follow from the fractional/zero A3,A4 and cross144>60, as in §§17.55–56. The fourth-state capacity is exceeded by the third-to-first and second-to-second cross even when the third A coefficient vanishes.

For e=2,3, the exact earlier signatures give positive mass at least 23,24 respectively, both for A and for a binomial's opposite factor by §17.56. For e>=4 use an ordered z_j list: n(s+z_j)<=j+1, so the canonical masses of the first seven shifted coefficients are bounded below, in order, by 3,2,2,2,1,1,1. For j>=8 use zero lower bound, since n=9 may give an absent state. Set W(e)=e+1+4+1+ the sum of the first min(e,7) entries of that list, plus one when e=4 (m<=4 then leaves 3s positive fractional). This lower bound uses only the early units, 2s, the specified shifted positions and a later monic leading; at e=4 also 3s. It is valid for A and for the opposing factor after a unit binomial, or two unit binomials, are peeled. No e>7 is discarded by assuming shifted positivity.

For each actual constant/row, exact J state of both factors and all e=2,...,eCap, require D_F D_H-h*l>=W(e). For each strictly subunit child require min(H(b,t),D-t)>=e+1. Apply E>=e+1 and positive-mass W(e) to the opposite factor if there is a monic binomial (D=t+1), or the saturated b2,D4,t1 constant-one factor; a subunit binomial cannot satisfy the early-unit count. Otherwise apply d E_F+a E_H>=e+1. The exact §17.72 recurrence retains 17 rows,36 constant pairs and553 (e,D_F,D_H) states, **none with e>=8**: this is a consequence of the bound and actual constants, not a truncation. Now use the new U recursion on the opposite factor for binomial cases and the four-line product U on the two factors otherwise. This gives 16 rows,30 constant pairs and460 joint states.

**Trinomial first-pair price.** Suppose F=1+lambda X^r1+X^r2 has D3,t1, 0<lambda<=1 a reciprocal ternary power. Suppose H has eta=u/3^d strictly subunit, reduced, and eta<=19/27 (all surviving constants to which the following test is applied meet this bound). There are e+1>=3 early units of A. The leading r2 cannot be early: F's two positive positions leave at least one other early unit exclusive to H. Its product with the leading token forces a unit at the sum of two early indices, contrary to the strict first-pair bound. If r1 is early, the same argument forces lambda<1 and hence lambda<=1/3. At that index H_r1=1-eta*lambda, and every other early unit is exclusive to H. The canonical mass of this complemented coefficient is at least
```
M(eta)=2(d+1)-s_3(u-1).
```
Indeed if lambda=3^-j, j>=1, then s3(3^(d+j)-u)=2(d+j)-s3(u-1), increasing with j. Also r2 cannot be 2s: H_s>=1-eta/3>5/9 would give A3>5/9. At 2s the only possible contribution from lambda is lambda H_s (when r1=s), so H2 lies between 5/9 and8/9 with mass at least two. It requires a separate later monic leading token. The positive raw mass of H is at least e+M(eta)+3.

If r1 is not early either, all e+1 early units are inherited. Now r2!=2s,3s,s+z by the same fractional and cross tests as above, because H inherits H_s=1. If r1=2s, A3<=5/9 implies lambda<=1/3, hence H2 has mass>=2 and every s+z is inherited (all are below 3s). Otherwise H2 is unchanged with mass4 and at most one of the s+z coefficients is affected by a direct lambda shift; positive-positive shifts cannot reach these indices. Since e<=7 by the preceding exact screen, all e shifted positions are positive. Let R_e be the sum of the ordered mass lower bounds [3,2,2,2,1,1,1] through e; omitting one position reduces this **lower bound** by at most three. The lower mass in the no-overlap case is therefore
```
e+2+min(2+R_e,4+R_e-3).
```
The extra one counts a separate leading token because H2 is fractional and positive. Both cases yield a single necessary lower bound using their minimum. The proof concerns positive raw mass, never assumes a specified degree gap, and does not require H2 to be an exact attained minimum.

Apply this test to every unit-constant D3,t1 child of the current joint-state list, swapping orientation when appropriate. For each row the number of retained constant pairs and states is:
```
b,k0,x,y,h,l,M1,M2,eCap      pairs  states
1,1,1,6,1,3,2,16,7            1      3
1,1,1,7,1,3,2,32,15           2     46
1,1,2,5,1,3,4,8,3             1      3
1,1,2,6,1,3,4,16,7            2     47
1,1,2,6,1,5,4,8,2             1      1
1,1,3,5,1,3,8,8,3             2     83
2,1,1,6,1,3,2,16,7            1      3
2,1,2,5,1,3,4,8,3             1      3
2,2,1,6,1,2,2,32,15           2     16
2,2,2,4,1,2,4,8,3             1      2
2,2,2,5,1,2,4,16,7            3     27
2,2,3,4,1,2,8,8,3             3     60
3,2,2,4,1,2,4,8,3             1      2
3,3,1,5,1,1,2,32,15           1      1
3,3,2,4,1,1,4,16,7            1      2
3,3,3,3,1,1,8,8,3             4     42
```
Totals 16 rows,27 pairs,341 states. Only e=2,3,4 survive in this final list. Replay uses exact J through budget7, exact E as in §17.72, and the new transition S/U caps above; all counts are symbolic resource-state enumerations. These remaining states are not claimed feasible. Two peak groups remain; universal 39 terms is still the established endpoint.


17.77. Full pair-sum trinomial price, recursive binomial closure and exact three-token coefficient sieve (24 December 2026).

**Overlap audit at 15f2365d10ba6ea6a7d24f0bb51c159ae23760e2.** Checked THEORY.md, both indexes, canonical §§17.31,46,51,54–56,62–63,69–76, fixed-defect ranks, sparse-digit/cube rigidity, ranked-residue counting and weighted normal form. Section 17.56 supplies the small-cardinality full pair-sum inheritance and §17.76 the joint E/S/U and weaker trinomial price; neither used all pair-sum coefficients in a trinomial residual, or exact positive-coefficient raw partition bounds for its two/three nonleading tokens. The following strict synthesis reduces 20/223 to two rows and eighteen exact joint states. No endpoint or fixed numerical exponent claim.

**Full pair-sum trinomial price.** Retain §17.76's 20/223 notation, e=2,3,4, and a unit-constant trinomial F with other constant eta=u/3^d<=19/27. In these ranges every forced ordered first-interval pair sum y in [2s,3s) has n(y)<=e+1<=5, hence A_y=(9-n)/9>=4/9. At any early position x, the directed cross at x+y from (x,y) is 18(9-n)>=72>60. Therefore A_(x+y)<1. The leading token of F cannot be at any of these y: it would combine with an early unit exclusive to H (at least one exists because F's other positive support contains at most one index once the leading is not early). Section 17.76 already excludes the leading at an early position and bounds any other early coefficient lambda by 1/3.

If the small token is not early, every early unit is inherited and at most one forced pair-sum coefficient is altered directly; no shifted term starting >=2s can contribute below3s. If the small token is early, H's early mass is >=e+M(eta) as in §17.76, and the only possibly altered forced pair sums are its sums with the e+1 early positions. Each diminishes by at most1/3, remains positive fractional, and loses at most two canonical digits: for n=1,2,3,4,5 use A_y=8/9,7/9,6/9,5/9,4/9 with lower bounds after subtraction 5/9,4/9,1/3,2/9,1/9, respectively. The respective loss caps are 2,1,1,2,1, using the minimum digit mass in each interval up to A_y. At e=2 the exact signature has five forced pair positions with n=1 twice, n=2 three times; their total mass is17, and the top three losses sum to five. At e=3 the prior six exact signatures have total forced-pair mass >=17, with at most four altered positions (loss<=8). At e=4 use only 2s and the four s+z positions, combined mass>=13 and combined mass after arbitrary subtraction <=1/3 at each position at least 2+4=6. Counting a later leading token of H distinct from its retained fractional pair coefficient gives the necessary positive raw mass:
```
e=2: min(17,15+M(eta))
e=3: min(18,13+M(eta))
e=4: min(15,11+M(eta)).
```
This proof uses the actual pair-state bounds even in a nested branch: removing constant additions and unit binomials leaves a nonnegative polynomial with these inherited coefficients and coefficientwise positive part <=A.

**All binomial modes now excluded.** Apply root backtracking to every §17.76 surviving binomial-opposite state. At each (b,D,t,c,e) require D-t>=W(e), U>=e+1 and E>=e+1. At additive/unused transitions preserve the same requirement, allowing zero-constant states conservatively with D>=W(e). At a product apply the joint unit envelope, and for two strictly subunit constants impose the exact cross price of §17.75 <=7/9. If a factor is a monic binomial or saturated all-unit-binomial product, reject a subunit binomial; peel the unit factor(s) as in §§17.56,75, passing the complete inherited requirement to the opposite child. The small-e forced-pair inheritance follows from the cross 18(9-n)>60 just proved. For a unit-constant trinomial child impose the new full pair-sum price on the opposite. Other product transitions may be retained without further claims. Budget decreases at every recursive step. Exact J/E/S/U and rational comparisons give 157 memoized states, none with an admissible surviving root among the required binomial-opposite states. For clarity, using the preceding weaker trinomial price leaves seven intermediate states, built only from unit-constant trinomial products of b6,D30 or36,t2,c2/3 or b7,D39,42,48,t3,c19/27 and their two one-token parents. All their opposite children have insufficient positive mass for the strengthened price. Thus every top-level binomial is eliminated.

Applying the new price also at nonbinomial top branches reduces the §17.76 341 states to 156 in five rows/twelve constant pairs. All have one unit-constant factor F with raw count D=3,4,5,6,8 and budget <=3; after orienting F first, the opposite constant eta<=19/27. A D6,t1 budget-three unit-constant factor must be a product of a unit binomial and D3,t1 unit-constant trinomial (outer addition D<=5; the positive products must split 2*3 and constants multiply to one). Peel its binomial then use the stronger trinomial price: the opposite raw mass is <=13 in those rows, so it fails. D8 saturation was already covered by binomial peeling. This leaves D3,4,5.

**Exact e=2 pair-state fixture and finite raw-token sieve.** Here the only signature passing the fourth-state screen is m=1, complement counts (1,2), other counts (2,2), third state (4,31), fourth (0,12). In units of s, the intermediate indices are exactly z1=4/3,z2=3/2: the self-pair at 3 requires z2=3/2, and the single pair at 4-z1 requires 2z1=4-z1. The five distinct forced pair positions below3 are 2s,2z1,s+z1,s+z2,z1+z2, with A coefficients 8/9,8/9,7/9,7/9,7/9. Also A3=4/9,A4=0.

For unit-constant F of D4 (at most three positive raw tokens), a leading token at an early position is impossible unless all three early positions are in F, each with one token. The lead is at z2. The cross of the lead with each other early position gives 1+lambda(1-2eta)<=7/9; if eta<=1/2 this fails, and for eta19/27 or2/3 the reciprocal lambda must be one (the required lower threshold exceeds1/3). Thus all three coefficients of F are one. H has three early coefficients 1-eta. At eta19/27 they contribute mass12 and H2=8/9-(1-eta)=16/27 contributes mass4, exceeding its raw cap13. At eta2/3 the two doubled positions 2s,2z1 have H mass3 each, and all three distinct pair positions H mass1 each, in addition to early mass3, exceeding its raw cap10. All other retained eta<=1/2. For D5,t1 at budget3 the only root is a unit addition over the saturated D4 budget-two zeroed child; hence F=1+X^r(X^a+alpha)(X^b+beta) with positive exponents a,b and reciprocal alpha,beta. A leading position early requires all three early positions covered and a=b to merge the four terms to three; the middle collision would give 2z1=s+z2, impossible. If its leading is late yet all three early positions were covered, they would be the three nonleading exponents s,z1,z2 and the leading exponent z1+z2-s<2s, contradiction. D4 with leading late covers at most two early positions. It follows that an early H unit is exclusive to H and no leading term of F lies in the five forced pair positions by the full-pair cross test above. A leading term at3s is impossible by A4=0 and H_s>0. For D3 the earlier proof gives these same conclusions. Thus all contributions from F below/at3s outside its constant use at most k=D-2 raw nonleading tokens, each a reciprocal power.

The following exact sieve uses **only necessary coefficients**. For cap C on the other factor's positive raw mass, enumerate distributions of at most k raw F tokens among the three early indices with sums f0,f1,f2. Put h_i=1-eta f_i, require 0<h_i<=1 and f_i<=1. If eta has canonical mass m and reduced denominator exponent d, all denominators j of these early raw tokens can be bounded by floor((C+k*m-1)/2)-d. Proof: eta f_i+h_i=1 is a positive sum of at most C+k*m reciprocal tokens (expand eta canonically). Every expansion of one of that length is obtained by inverse ternary carries and has deepest denominator <=floor((C+k*m-1)/2). One raw product uses eta's deepest canonical digit, giving the bound on j.

For the five forced pair positions define the rational bases B_y by subtracting the appropriate early cross from A_y: for a diagonal subtract f_i h_i; for a distinct pair subtract f_i h_j+f_j h_i. The coefficient of H there equals B_y-eta F_y, with F_y itself an optional sum of remaining raw tokens. At any y let B_y be positive with reduced denominator exponent d_y, mass w_y. For a choice of at most t additional tokens its exact expansion B_y=H_y+eta F_y gives each added token denominator j<=d_y+floor((C+t*m-w_y)/2)-d by the same inverse-carry argument. If B_y=0 no added token is allowed; reject negative coefficients. This establishes finiteness without bounding exponents or approximating rational comparisons. Enumerate pair choices at 2s first. Denote the selected F,H coefficients there by F2,H2. Then
```
H3=4/9-f0 H2-f2 h2-F2 h0
```
where subscripts 0,1,2 on f,h refer to the three early indices, and H3 to coefficient at 3s. There are no other contributions: F3=0 from A4=0, all earlier support below2s is known, and above2s only index2s can combine with a positive index >=s to reach3s. A4=0 further imposes:
```
F2 H2=0,  f0 H3=0,
F_(2z1)=F_(s+z2)=0,
f1 H_(2z1)=f2 H_(s+z2)=0.
```
The last equalities are necessary because 2z1+z1=4s and (s+z2)+z2=4s. At the forced pair choices track total additional nonleading tokens <=k minus those already used; dynamic programming stores least H canonical mass for each used count and flag for a positive fractional pair/third coefficient. Include all early h_i and H3 masses; if the flag is set require a separate monic leading token. Raw H mass must dominate this sum. Unassigned F tokens may go to any other possible exponent, so passing is still necessary only.

**Exact finite controls.** Use BigInt rational numerator/ternary denominator, deduplicated token denominator assignments in sorted order, and the above finite maxima. At e2 the D4/5 residual rows give the following (eta,k,C) maximal-cap fixtures, all rejected:
```
19/27 and 11/27   k=2,3  C=13
2/3              k=2,3  C=10
10/27            k=2 C=6, k=3 C=10
2/27             k=3 C=4
1/3              k=2 C=5, k=3 C=7
1/27             k=3 C=4
```
The numbers of admissible early assignments with early mass <=C, in this order splitting the paired constants and k choices, are 70,206,70,206,70,261,1,37,1,10,44,1; none gives even the restricted nonnegative coefficient/mass state. For D3 (k=1), the complete same sieve at eta19/27,11/27 with C=29 requires H mass >=22, and at eta2/3,C=22 requires >=21. This improves the full pair-sum price but remains only a necessary partial reconstruction.

For e3 D4/5 residuals the opposite raw cap is <=4 except eta1/3 or1/27 with cap<=5. If the leading of F is early, all four early positions must be in F, hence D5 with each a single token. Every distinct early-pair coefficient is <=7/9 (directed cross>=162 and bounded L), so as in the e2 argument all F coefficients must be one for eta19/27 or2/3; eta<=1/2 is impossible. Eta19/27 gives early H mass16; eta2/3 gives four early units but H2=5/9, exceeding cap4. If the leading is late, F has at most three nonleading tokens, leaving an exclusive H unit, so no F coefficient can be one at an early position. Any overlap forces H_r=1-eta F_r to be a positive fractional coefficient with mass>=2: for eta<=2/3 it exceeds1/3; for eta19/27 the only possible positive single reciprocal power would be1/3, requiring F_r=18/19, not ternary rational. Thus cap4 forces no overlap, and then H2>=8/9-eta>0 in addition to the four early units. For eta1/3 or1/27 an overlap forces H_r>2/3 with mass>=3, exceeding cap5, and with no overlap H2>=5/9 is positive fractional of mass>=2 requiring a later leading. These eliminate all e3 D4/5 states. No such e4 states remain after the previous joint sieve.

**Remaining states.** Only the following two row classes remain (ordered F first, constant one and D_F=3,t_F=1):
```
b,k0,x,y,h,l,M1,M2,eCap  eta        e : D_H
1,1,2,6,1,3,4,16,7      19/27     2 : 25,26,28,32
                                   3 : 21,22,24,25,26,28,32
                                   4 : 20
                         11/27     2 : 28,32
2,2,2,5,1,2,4,16,7       2/3      2 : 24
                                   3 : 18,20,24
```
These are eighteen states, not realized examples. The full 20/223 peak remains open, but the binomial, D4, D5, D6 and D8 top modes are now excluded. Two peak groups remain toward the universal 40-term statement; the universal 39-term theorem is unchanged.


17.78. Complemented early-mass lower bound and complete 20/223 exclusion (24 December 2026).

**Overlap audit at c2bae657b3d0982eb033bfa5b8f3212fd37d8d55.** Checked THEORY.md and both indexes, canonical §§17.31,46,51,55–56,67,72–77, fixed-defect rank shells, sparse-digit rigidity, ranked-residue counting and weighted normal form. Section 17.76's E is an upper bound on a child's early coefficient mass; §§17.75–77 use early overlap counts, canonical digit masses and inherited support. The new lower bound on the *actual rational sum* of the trinomial's opposite early coefficients, together with the retained witnesses of §17.77's exact partial sieve and recursive binomial peeling, closes the remaining eighteen joint states. No numerical target.

**Actual complemented mass.** Let F=1+lambda X^r+X^R be the unit-constant D3,t1 factor in the 20/223 branch, and H(0)=eta. The strict first-pair bound already proved that its unit leading position cannot be early (there are e+1>=3 early units). If its little token is early, lambda<=1/3, and exactly one of the e+1 early coefficients of H is 1-eta lambda while the others equal one. If no overlap they all equal one. In particular
```
E_H >= e+1-eta/3
```
is necessary. This inequality is on the child's coefficient mass, not its canonical raw token count; unlike simply requiring at least e unaltered units it detects a large fractional coefficient. The conclusion also holds for any analogous two-positive-token factor where an independent strict-pair bound excludes the unit token from the first interval.

For the e>=3 states of §17.77 the exact E upper values (in listed D order) are:
```
b6,t3,eta19/27, e=3:
D=21,22,24,25,26,28,32
E=83/27,73/27,28/9,3,82/27,83/27,28/9
b5,t2,eta2/3,e=3:
D=18,20,24
E=3,8/3,3
b6,t3,eta19/27,e=4: D=20, E=103/27.
```
All are strictly below e+1-eta/3, so every such state is impossible. This is a direct exact rational test without a further arrangement enumeration.

**The e=2 partial coefficient witnesses.** Reuse exactly the raw-token denominator and the five-pair DP of §17.77 with k=1. In addition to the minimum mass, record which early-token assignment passes the cap. At eta19/27 and11/27 use C=29; at eta2/3 use C=22, covering all surviving states. Every passing assignment has all f0,f1,f2 equal zero, and F2=0. The deduplicated assignment/count states are two for each of 19/27 and11/27 (no counted pair token, or one counted noncomplementary pair token, minimal masses23 and22), and one for 2/3 (one such pair token, minimum21). There is **no passing early overlap**; this is exhaustive by the inverse-carry bounds and actual coefficient equations of §17.77, not a heuristic assertion that the cheapest overlap is absent. Hence H inherits all three early units, H2=8/9,H3=4/9 and H4=0, along with all its five necessary pair coefficients (at most one is reduced by a direct lambda term). Its counted positive mass is >=22 for eta19/27 or11/27, >=21 for eta2/3, and these lower bounds are entirely in the specified coefficients and a distinct later monic leading token.

For eta11/27 the two remaining b6,t3 states D28,32 have E=59/27,20/9, both <3, impossible. For eta19/27 and2/3 root backtracking with the now exact three-unit requirement yields precisely:
```
(b,D,t,c)=(6,25,3,19/27): add one token, child (5,24,2,2/3).
(6,26,3,19/27): unit binomial * (5,13,3,19/27).
(6,28,3,19/27): unit binomial * (5,14,3,19/27),
                or two unit binomials * (4,7,3,19/27).
(6,32,3,19/27): unit binomial * (5,16,3,19/27),
                or two unit binomials * (4,8,3,19/27),
                or three unit binomials * (3,4,3,19/27).
(5,24,2,2/3): unit binomial * (4,12,2,2/3),
              or two unit binomials * (3,6,2,2/3),
              or three unit binomials * (2,3,2,2/3).
```
These are the nine distinct qualifying product transitions and the single additive transition of the exact §17.72 E backtracking, after discarding uncapped mass bounds <3. Every displayed saturated count-one first child of constant one is the indicated product of unit binomials. The sole additive transition preserves all positive coefficients; no unused state or zeroed child survives.

Peel each such unit binomial successively. The residual polynomial is coefficientwise <=A at positive indices because only constant additions or unit-constant binomial factors have been removed. Any early binomial degree would pair with another one of the three inherited early units and create a forbidden unit at their sum. Its degree cannot equal 3s (A4=0), nor any forced pair position y in [2s,3s): pairing with s gives a unit at s+y, contradicted by the directed cross of the original A,B states 18(9-n(y))>=126>60. Thus the binomial degree is above2s and avoids every counted pair position and3s. Its shifted terms cannot affect any counted positive coefficient below/at3s (smallest positive residual exponent >=s). The opposite factor inherits the three early units and all five counted H pair coefficients and H3, plus a later monic leading (the inherited H2,H3 are fractional). The exact partial raw-mass lower bound of 22 or21 therefore remains valid, even if an earlier outer addition changes its constant. Yet every terminal child displayed above has D-t<=13 (for the 2/3 states <=10). All product transitions are impossible, and the additive parent fails by its impossible child.

**Endpoint.** This closes all eighteen residual states, hence the complete 20/223 peak at x<=9. Only one positive-chain group remains at symbolic budget38:
```
(a,x,y,p,q,u,v)=(19,13,6,4,5,80,241).
```
The universal 39-term support theorem remains established; the proposed 40-term theorem requires this final group. The complemented early-mass inequality is useful for any constant-conditioned E sieve with only a small finite number of possible nonunit early tokens.


17.79. Exact pure-reciprocal first-interval backtracking and the universal 40-term theorem (24 December 2026).

**Overlap and proof-chain audit at 1f2da8ef2d51cb3a918a435d0a79bf1b31f6da77.** Checked THEORY.md, both topical indexes, canonical §§10–13,16.3,17.6,17.21,28,31,42–46,49–78, especially §17.57's smaller-budget version of the last 80/241 group, the actual constant/high-count screens of §§17.63–64, and §§17.72–73,76's E/early-count backtracking. Checked sparse-digit/cube rigidity, fixed-defect ranks, ranked residue counting, and general weighted normal form. The early mask for a pure reciprocal coefficient is prior (§17.57); the new recursion retains its exact coefficient target and actual rational constant recursively through every root (including nonunit pure denominators), and uses a finite root-transition proof rather than treating a large free-support envelope as attainable. Ordinary low-defect background remains [Altman](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna](https://arxiv.org/html/2111.00671v6). It closes the final symbolic budget-38 group, not a numerical exponent target or an unrestricted complexity formula.

**Exact constant-conditioned support and pure-coefficient envelope.** In the normalized nonnegative monic grammar, let S(b,t,c) bound the number of occupied positive indices of the first positive interval [s,2s), at supplied budget<=b, raw constant count t and actual constant c. Let P_k(b,t,c) bound the number of those indices with coefficient exactly 3^-k, where k is a nonnegative integer. Impossible states have bound zero. For a zero-constant child use S=P_k=2^b when t=0 (whole support), and for k<0 use P_k=0 since coefficients are <=1. For a positive constant require at least one raw expansion of c into t reciprocal ternary tokens and a possible positive-degree H(b,t) state. Use exact inverse-carry partitions of c and the exact pair-sum factor decomposition of §17.72. Thus all transitions below use actual constants, not arbitrary rational choices.

Unused budget and a constant addition of q raw tokens propagate the child's S and P_k, with the same positive positions and coefficients, using the child constant c' given by the raw partition. For a product with child constants a,d>0, let S_F,S_H be their support envelopes. Its S upper bound is S_F+S_H. For P_k, let lambda=3^-k, and define masks X=(d is a reciprocal power >=lambda), Y=(a is a reciprocal power >=lambda). An exclusive F coefficient of value lambda requires d to divide lambda in Z[1/3] and lambda/d<=1, exactly X. The symmetric condition is Y. In any first-interval coefficient the only possible contributions are d F_r+a H_r, since positive-positive products begin at 2s; occupied child positions there are within that child's own first interval. The complete conservative product bound is
```
X and Y:  S_F+S_H
X only:   min(S_F, P_(k-log_3(1/d))(F) + S_H)
Y only:   min(S_H, P_(k-log_3(1/a))(H) + S_F)
neither:  min(S_F,S_H).
```
In the second line every target index must be in F, and an exclusive one requires coefficient lambda/d in F. Other such positions are bounded by the occupied positions of H. The third line is symmetric; neither mask requires both. Cap S by H(b,t), and P_k by S. Take maxima over all exact root choices. All steps decrease supplied budget. This proves the bounds inductively and gives a finite rational recursion; no claim of simultaneous free-support attainment is made. An early coefficient target count L can be backtracked retaining every root transition with bound >=L, not merely one maximizer. Because constant additions preserve all positive coefficients, a forced chain ending at c'=t'=0 and budget b' proves that the entire positive part has at most 2^b' raw tokens and hence at most that many occupied positive positions. This last deduction is stronger than a cap on the first interval alone.

**Final peak constants and root filtration.** The sole remaining group is (a,x,y,p,q,u,v)=(19,13,6,4,5,80,241). From §§17.57–58,64,78 it has 162 positive-chain budget/token rows, all other modes excluded. Initial bounded states are (1,79),(4,67); the third equation forces m=10,11,12 as previously shown. Therefore e>=10 and at least eleven distinct occupied first-interval coefficients of A are all 1/27. The relevant exact second-interval states are
```
n=0,1,2,3,4,5,6:
(a,b)=(1,79),(4,67),(7,55),(10,43),(13,31),(16,19),(19,7);
n>=7: impossible.
```
Every s+z for an intermediate z has ordered count at least2, so A_(s+z) is positive and >=7/27; rescaling by any reciprocal power preserves positivity. There are at least ten distinct such shifted positions strictly between 2s and3s.

Use §17.57's exact outer constant partition on each of 162 rows. From canonical 80/81, the counts of distinct inverse-carry expansions of lengths 8,10,12,14,16,18 are 1,4,11,22,43,83. For each sorted expansion and each (h,l,k0) from a row, enumerate the two factor-denominator multisets whose pair sums are contained in the expansion leaving exactly k0 outer tokens. Normalize the first multiset minimum to zero, construct the second one exponent at a time subtracting all corresponding pair sums from the available multiset, restoring exactly the removed tokens after each candidate; shift any common nonnegative denominator from the second to first, restoring all orientations. This is exact exhaustive enumeration by the same normalization argument as §17.72. Require each constant <=1, sum >=1/27. Deduplicate rational constants and apply §17.57's first-interval mask using H capacity at least eleven. There are 1,028 row/constant pairs before the mask and 199 after, in eighteen rows. The complete retained row/pair counts are:
```
b,k0,x,y,h,l,M1,M2,eCap     pair count
1,1,1,10,1,7,2,64,17          4
1,1,1,10,1,9,2,64,17          5
1,1,1,11,1,7,2,128,33         4
1,1,1,11,1,9,2,128,33         5
1,1,2,10,1,7,4,64,18          4
1,1,2,10,1,9,4,64,18          5
2,1,1,10,1,7,2,64,17          4
2,1,1,10,1,9,2,64,17          5
2,2,1,9,1,6,2,64,17          11
2,2,1,10,1,6,2,128,33        11
2,2,1,10,1,8,2,128,18        16
2,2,2,9,1,6,4,64,18          11
3,2,1,9,1,6,2,64,17          11
3,3,1,9,1,5,2,64,17          19
4,4,1,8,1,4,2,64,17          26
5,5,1,7,1,3,2,32,16          25
6,6,1,6,1,2,2,32,16          20
7,7,1,5,1,1,2,32,16          13
```
All first-child constants gamma are reciprocal powers >=1/27. For x=1 the first child is a monic binomial X^r+gamma; its opposite H has constant eta. If eta>1/27 no early shift r is possible because its single leading token itself contributes eta>1/27. Hence H must have at least eleven first-interval coefficients equal to 1/(27 gamma)=3^-(3-log_3(1/gamma)). If eta<=1/27 at most one early position can overlap or be exclusive to the small child, so at least ten such coefficients of H are necessary. For x=2 the supplied count-one child is either a binomial, a trinomial with only one nonleading positive raw token, or a saturated product of two positive-constant budget-one binomials. Its eta>1/27, in fact eta*gamma>1/27 for all three retained x2 row types. The leading term of any binomial or trinomial cannot be early; at most one position of a trinomial can overlap. In the saturated product the two factor constants are reciprocal powers >=gamma, and each factor's opposite constant in A exceeds 1/27; neither binomial can shift early. Thus ten pure coefficients of H are necessary in all x2 cases. All these positions in the parent interval lie inside H's own first interval, even if its first index is later.

For each retained ordered pair now compute P_(3-log_3(1/gamma))(y,l,eta) and apply this threshold of eleven or ten. The recursion keeps just 118 pairs in seven rows, each with x=1:
```
b,k0,x,y,h,l,M1,M2,eCap     pair count
1,1,1,11,1,7,2,128,33         4
2,2,1,10,1,6,2,128,33        11
3,3,1,9,1,5,2,64,17          19
4,4,1,8,1,4,2,64,17          26
5,5,1,7,1,3,2,32,16          25
6,6,1,6,1,2,2,32,16          20
7,7,1,5,1,1,2,32,16          13
```
Every upper bound in these rows equals16. Next backtrack each of these exact states with its required threshold (retaining the original threshold at each constant addition or unused state). The full deduplicated walk over (b,t,c,k,L) has 128 states: 1,362 qualifying additive/unused edges counted with source and deduplicated transition, **zero qualifying product edges**, and six terminal states with the sole shape (b=4,t=0,c=0) (varying k,L). Thus in every retained case H is a constant chain above a zeroed child of supplied budget at most four. In particular H has at most sixteen occupied positive indices. The backtracking is finite because b decreases; it uses neither arbitrary exponent truncation nor a conjectural support realization. This is also a useful termination certificate in general normalized formula theory: the high pure-coefficient count can force a root mode even when the numerical values of the coefficients are small.

**Contradiction from inherited shifted positions.** In every remaining ordered pair F=X^r+gamma with positive constant eta of H. If r>=2s, all eleven or more early positive positions belong to H. For any y=s+z<3s, no shifted *positive* H term from X^r can contribute, since every positive H position is >=s. The only possible shift contribution is eta at y=r. Therefore H contains the positive coefficient at all but at most one of the e>=10 shifted positions, independently of any collisions at other sums. There are at least eleven+9=20 distinct positive H positions, contradicting the cap16.

If r<2s, positivity requires eta<=1/27. In the seven retained rows precisely these ordered pairs are possible under that necessary condition:
```
(gamma,eta)=(1,2/81),(1,1/27),(1,1/81),(1/3,1/27).
```
In particular gamma>=1/3. At every early positive H index, its coefficient is <=1/(27 gamma)<=1/9 because the product has nonnegative coefficients and constant gamma at F. There are at least ten such H indices, since the binomial can contribute its constant-shift to at most one early position. For y=s+z in (2s,3s), r>=s and r<2s, so y-r<2s and may be absent or an early H index (it cannot be zero since y>2s). Thus the contribution H_(y-r) is <=1/9. But A_y>=7/27>1/9. The coefficient gamma*H_y must be positive, so H contains every one of the ten or more shifted positions. Again at least twenty positive positions are required, contradiction. This covers every surviving constant/shape pair and finishes the final 80/241 group without any degree cutoff.

**Universal ordinary and stable theorem through 40 terms.** The budget-38 complete symbolic replay in §17.58 started from 13,588 raw tuples, 8,914 high-band tuples, 7,250 after the general classes, 277 necessary residual rows in 61 peak groups. Its shape and symmetric exclusions and §§17.59–79 eliminate/replace every one of the groups at its largest factor budget. All smaller symbolic budgets were proved in §17.57. Therefore the exact same induction over integral products, full constant deletions, shifts and fractional splits of §17.6 now gives
```
G_st(P)=G(P)=R_direct(supp P) whenever R_direct<=39.
```
In particular **every monic unit-coefficient polynomial with at most 40 terms** satisfies the direct support recurrence. Together with §§10,13, for nonconstant such P,
```
C(3^j P(3^k))=3*k*deg(P)+3*j+R_direct(supp P)
```
for all sufficiently large k under the uniform dilation hypotheses, simultaneously for j>=0; these evaluations are stable. This establishes a new universal finite *symbolic* support range, not a classification of small-k evaluations, nonunit coefficients or general integer complexity beyond those hypotheses. No dyadic certificate or priority claim. The first remaining budget is now 39. The raw partition replay, exact pure-coefficient root recurrence and the final two-interval occupancy argument above are standalone tools for any further symbolic range.


17.80. Opening symbolic budget39: exact constant/interval replay and conservative joint shape sieve (24 December 2026).

**Overlap audit at a3a5a63c0d849ad9fabe2c79457a426f45f264d5.** Checked THEORY.md, both topical indexes, canonical §§17.9–13,16,19,21,24,28–29,31,33,46,49,51,58,72–79, fixed-defect ranks, sparse-digit rigidity, ranked residue counting and weighted normal form. §17.79 is the established 40-term universal theorem. This is the next symbolic budget enumeration and a reproducible conservative shape screen, not a 41-term claim. Existing general constraints are applied rather than re-proved; the raw parameter range and remaining-group census are a strict extension. All computations are on bounded symbolic constants and resource states, not fixed numerical exponent targets.

**Exact raw recurrence.** Extend C through E(35)=354294 from E(34)=236196, using the exact improving-sum bound of §17.33, successor and every relevant divisor pair; stop at the ordinary growth lower bound. The extension uses 585,880 tested non-successor sum candidates and 692,905 proper divisor-pair relaxations; C(354294)=35. Use §17.58's raw loops and numerator lower bounds: orient p<=q, x<=y when p=q, a+x+y=B, x,y>=2, 3p,3q<a, omit p=1 and p=2,q<=6 by the completed classes (p=1 here remains within proved opposing range). For numerators coprime to three, apply T(2)=1,T(3)=2,T(x)=E(x) otherwise, the digit-mass and growth conditions, first positive and second coefficient equations, exact addend-chain test and high band. In the high band, C(N)<=a is necessary; outside it do not infer a chain impossibility from C(N)>a. Fresh replay at B=38 reproduces 13,588 raw and 8,914 high-band rows. At B=39:
```
raw                         21016
after high band             13873
equal complement removals    1239
symmetric (3,4) removals      836
after classes               11798
third-state failures         6700
fourth-state monoid failures 2941
early overlap failures        492
lattice prefix failures      1066
binomial-gap replacements     109
nonlattice residual rows      490
distinct peak pairs            81
```
Use exact L rows, monoid sums bounded by R/3, and §17.29's first-nonmultiple monoid including the diagonal ij; if forced lattice, iterate the unique exact prefix until actual failure, binomial gap or index64. No nonunique or unclosed lattice prefix was encountered. Stage order differs from the prior aggregate lattice label: at B=38 this replay produces 4,108 third failures, 1,922 fourth failures, 294 early overlap plus 589 lattice failures, 60 binomial gaps, 277 residual rows and exactly the prior 61 groups. All early/second A states at the new peak pairs are positive, A2 fractional, and their B2 states are positive, as verified by direct L tests, so zero fourth total cross is not an omitted case.

**Conservative joint shape replay.** Extend nondominated joint upper (D,S) states J_b(t) to budgets13,14 from the prior exact transitions of §17.31. The numbers of nonempty constant-count slices at b=0..14 are 1,2,3,4,5,7,10,12,18,24,31,45,61,81,115. Extend H with its earlier count-conditioned early-support recurrence. For each of the 81 peak pairs, and each e requested by the structural capacity, compute lower vectors as follows. Base lower (support,positive mass) is (e+4,(e+1)s3(i)+s3(I)+1), counting constant, early positions, fractional second coefficient and a later leading token. At e<=3 use the exact arrangement signatures of §§17.46,51. Include positive fractional A states at O positions and complement positions, third/fourth if fractional. For O positions (which do not enter the fourth cross) taking separate minima of support and mass over an ambiguous coefficient state is conservative. For complement choices retain the fourth cross and both lower counts jointly. At e>=4 use the bounded e-fold monoid of §17.49, and add e shifted fractional terms only when every nonempty L(R-3n ij), 2<=n<=e+1, has strictly positive fractional A component; use its minimum mass. Include fractional third/fourth states from the actual compatible monoid choice. Ignore additional unit coefficients unless the counted leading requires one. Pareto-delete dominated larger lower vectors. All these bounds deliberately overcount possible realization.

Apply the four modes of §17.58: spine, zeroed branch, positive-chain branch and outer product. For positive chain enumerate b,k0, child budgets a<=f, a+f<=x-b, counts h,l with hl+k0>=s3(u) and matching parity; test the same upper J state's support product and raw positive mass D_F D_H-hl against a single lower vector. At initial A_s=1 use max child H rather than sum. For outer products enumerate actual denominator/numerator factors, admissible child count mass/parity and reciprocal divisibility masks; unused budget may be assigned to either child since upper states are monotone. No exact constant-pair partition has yet been run at this budget. This is a conservative sieve; surviving shapes are **necessary possibilities**, not actual formula realizations.

Exactly 45 of the 81 peak groups survive this replay (36 rejected). The following is the complete surviving list, with grouped max x, modes S/Z/P/O, count of positive-chain rows and count of outer-product rows:
```
4,5;80,241  14  ZP  504  0
5,6;242,727  10  P  41  0
3,5;20,223  10  ZP  194  0
3,5;26,191  11  ZP  102  0
3,5;23,151  9  ZP  172  0
3,5;10,233  8  ZP  15  0
3,5;11,232  8  ZP  81  0
3,5;14,187  8  ZP  5  0
3,5;17,209  8  P  56  0
3,5;22,155  8  ZP  69  0
3,7;26,2107  8  ZP  26  0
3,5;1,242  6  Z  0  0
3,5;2,241  7  ZP  25  0
3,5;4,235  7  ZP  4  0
3,5;5,223  7  ZP  44  0
3,5;8,227  7  ZPO  22  34
4,5;80,163  9  P  37  0
2,7;7,1667  6  ZP  15  0
2,7;7,1669  6  Z  0  0
4,5;61,182  7  P  18  0
4,5;62,181  7  P  3  0
4,5;64,179  6  P  5  0
4,5;65,178  7  P  18  0
4,5;67,176  7  P  18  0
4,5;68,175  7  P  3  0
4,5;70,173  7  P  3  0
4,5;71,172  8  P  24  0
4,5;73,170  7  P  18  0
4,5;74,169  7  P  3  0
4,5;76,167  7  P  3  0
4,5;77,166  8  P  24  0
4,5;79,164  8  P  24  0
2,7;7,1471  6  P  3  0
2,7;7,1520  5  P  4  0
4,5;31,212  5  P  3  0
4,5;35,208  6  P  2  0
4,5;37,206  5  P  3  0
4,5;41,202  6  P  2  0
4,5;43,200  6  P  2  0
4,5;44,199  6  O  0  2
4,5;47,196  6  P  2  0
4,5;49,194  6  P  2  0
4,5;53,190  7  P  5  0
4,5;55,188  5  P  3  0
4,5;59,184  6  P  2  0
```
No spine survives. The remaining 36 fail all four mode tests. In particular the new budget is not merely the old pair list with one more unit; new p,q groups and previously lower-budget exclusions return at increased factor budgets. Exact constant partitions, pure-coefficient state bounds of §17.79, and new near-unit and Newton-binomial exclusions are the next tests. The universal 40-term endpoint remains the proved result; symbolic budget39 is open.


17.81. General rational-target early envelope and complete symmetric (4,5) peak family at budget39 (24 December 2026).

**Overlap and literature audit at 2a1591059f7ccaaf0ffa225cd6131086c351182a.** Checked THEORY.md, both topical indexes, canonical §§17.21,28,31,51,54,58,63,65,72–80, fixed-defect ranks, sparse-digit rigidity, ranked residue counting and weighted normal form. The reciprocal target recursion §17.79, prior symmetric four-coefficient proof §17.58, and constant-specific joint E-state recurrence §17.72 are prior. Here the target is an arbitrary positive ternary rational, and the full exact quotient prefix and opposite-factor mass bound are combined with a sharp first-coefficient product inequality to close the new symmetric budget-39 family. No new universal endpoint or fixed numerical target; this is the next general symbolic screen.

**General rational-target recursion.** In §17.79 replace 3^-k by any lambda in Z[1/3] intersect (0,1]. At positive product F H with constants a,d, define masks X=(lambda/d is a ternary rational <=1), Y=(lambda/a is a ternary rational <=1). Division is exact: in reduced numerator/ternary-denominator representation the opposite numerator must divide lambda's numerator, and the quotient must satisfy its coefficient bound. Replace P_(k-log_3(1/d))(F) by P_(lambda/d)(F), and likewise the other quotient. The proof of the four product cases is unchanged: exclusively occupied target indices of F carry precisely lambda/d, and overlap requires an additional occupied H index. Constant additions propagate the same target, zero-constant children use their entire support bound. Thus arbitrary rational leading-prefix targets are handled by the exact same finite constant-state DAG, with no unrestricted denominator enumeration (targets at recursive nodes arise only by these divisions in finite budget). S is still the actual-constant-conditioned early-support envelope. This is a strict generalization of the reciprocal numerator-one test and retains recursive exclusive-position information lost by the old H mask.

**Exact constant partitions on the small/medium positive-chain groups.** Apply this recursion to every positive-chain shape group of §17.80 except the largest 80/241 group (the full length-28 constant partition was not yet completed). This covers 41 groups and 1,105 raw shape rows. For each group, inverse-carry refine the actual constant numerator to h*l+k0 tokens, then enumerate cross pair-sum subsets as in §17.79, leaving k0 outer tokens. Require both constants<=1 and sum>=actual first target lambda. All comparisons are exact integer arithmetic at a common ternary denominator. This gives 4,774 row/constant pairs. The exclusive mask and the minimum early count obtained from the §17.80 partial vectors retain 755 rows/3,503 pairs; the new rational-target P recursion further retains 716 rows/2,663 pairs in 40 groups. The peak (5,6;242,727) at x=10 loses every positive-chain mode and has no other mode in §17.80, hence is fully excluded. No other group is declared impossible from the scalar P result alone. The omitted 80/241 is retained unchanged.

For the zeroed modes apply J_b conditioning to the shifted positive polynomial with constant A_s. Its raw constant count must be at least s3(i) and have that parity. When A_s=1 and A2 is fractional, §17.51 forbids saturation, so additionally cap D by 3*2^(b-2) for b=x-s3(u)>=2. Compare the resulting D and support cap, and D-t against the nonconstant portion of each lower vector (subtract the digit mass of the shifted constant), enumerating all potentially feasible e. This removes the zeroed modes of (3,5;14,187), (3,5;8,227), and (2,7;7,1669), of which the last had only a zeroed mode and is fully excluded. The first two retain other possible modes. These are actual joint raw/support inequalities, not a change of normalized grammar.

**Uniform symmetric prefix.** In all 25 retained groups at (p,q)=(4,5), u+v=243, the first two states are (27,27),(18,18), hence A_s=1,A2=2/3. In e=0 the next two are (15,15),(13,13), giving A3=5/9,A4=13/27. The exact interval signatures with e=1,2 (no surviving positive-chain row has greater eCap after the rational-target mask) all give A3 in {5/9,2/9}, A4 in {13/27,1/27}. This is verified directly by all bounded L rows and complement choices for each retained numerator: no exceptional third/fourth state occurs. In particular A3,A4<1, the first shifted coefficient A_(s+z) is1/3 (its ordered count is2); any subsequent such coefficient is at most1/3, possibly zero at ordered count3. The cross iJ+jI=972 exceeds the capacity 9u for a unit at the next index.

**Exact binomial quotient price.** When a child support cap is two, regard it as a monic binomial X^r+gamma, with H opposite constant eta. For e=0 and r=s solve the four exact coefficient equations of §17.58:
```
H1=(1-eta)/gamma,
H2=(2/3-H1)/gamma,
H3=(5/9-H2)/gamma,
H4=(13/27-H3)/gamma.
```
Reject if any is not a ternary rational in [0,1], and otherwise use required H support 2+#positive H1..4 and positive raw mass 1+sum s3(Hj). The distinct later leading token is justified by deg(A)>=16s from A4=13/27 and the Newton slope, so deg(H)>=15s. This is the actual digit mass of the quotient prefix, not merely its cardinality. For e=0 and r>s, gamma=1, r>2s,r!=3s. H inherits s,2s,3s; at 4s it inherits A4 except possibly r=4s, when H4=13/27-eta>=0. There is no other positive shift contribution since the only H index below2s is s. Include both possible partial vectors with H4, still adding later leading because H3 is fractional. If e>=1, gamma=1 and the same binomial degree restrictions as §17.49 hold: r cannot be early (the other early unit forces a shifted unit at a fractional/zero s+z), nor 2s,3s,s+z. Thus H inherits e+1 early units, A2=2/3, the least shifted coefficient1/3, and A3 positive fractional. Counting constant and a separate monic leading gives support at least e+6 and positive raw mass at least e+7. No assumption of positivity of all other shifted coefficients is needed.

For each surviving actual constant pair in the 24 symmetric groups having positive-chain modes, inspect every e up to its mask cap. If a support-two factor exists, impose the above corresponding partial H vector against its actual J upper support and raw positive count D-t. Leave nonbinomial rows conservative. This eliminates every row in eighteen groups, leaving:
```
u      remaining row/constant pairs
80             4
61             3
65             3
67             4
71             1
73             3
```
All eighteen eliminated groups have no other modes. The other symmetric group u44,v199 has only the two outer-product orientations (p1,p2;u1,u2;b1,b2;h,l)=(1,3;2,22;2,4;2,4) and its swap. The p1 child is support-two binomial and opposite cap4, so the same symmetric prefix proof §17.58 (or the above partial mass/support test) excludes it, regardless of an outer constant chain. No zeroed mode occurs in these 25 symmetric groups.

The remaining five smaller symmetric groups u61,65,67,71,73 now also have a binomial: their opposite candidates include a budget-four count-four child of actual constants among
```
20/27,58/81,34/81,64/81,56/81,38/81,
22/27,40/81,8/9,46/81.
```
None satisfies the two-token factor constant test §17.54, i.e. reduced numerator (1+3^j)(1+3^k) with denominator exponent >=j+k+2. The only near possibilities 20=2*10,56=2*28,40=4*10,8=2*4 require larger denominator exponents than displayed; the others have no such numerator splitting. Hence every such child has D<=5, with four raw at its constant, so only one positive token. Each is a binomial with opposite cap4. The uniform prefix proof excludes all five groups; in particular this uses actual constants rather than erroneously classifying every count-four child as binomial.

**Sharp simultaneous cross bound for the last symmetric group.** If A_s=1 in F H with constants alpha,beta>0, then beta F_s+alpha H_s=1, 0<=F_s,H_s<=1. Feasibility requires alpha+beta>=1. The product F_s H_s, as a function of F_s on [(1-alpha)/beta,1], is a concave quadratic, so its minimum is the smaller endpoint value:
```
A_2s >= F_s H_s >= min((1-alpha)/beta,(1-beta)/alpha).
```
This strengthens the product of independent coefficient lower bounds, and applies with or without additional first-interval positions because the cross F_s H_s is always present at 2s. For the remaining u80 row alpha=2/3,beta=13/27, the minimum is 9/13>2/3, contradiction. The other both-subunit row has beta22/27 and a budget-four raw count-four child; its D<=5 by the two-token test so the binomial prefix proof applies.

Two u80 rows remain with unit-constant budget-two F and H=(b,t,c) respectively (6,7,53/81) or (5,6,26/81). The full exact constant-conditioned E-state recursion (ignore its coefficient-mass upper value, require only a possible state) gives D_H=13 or12 respectively, so H has at most six positive raw tokens. These are the only surviving D values at the specified budgets and constants. The following proof excludes both using the prefix above; all their early caps are <=1.

- If F is a binomial, its opposite cap4 already fails. If F is saturated D4, it is two unit binomials. For e=1, peel them successively by the preceding position restrictions: H inherits the two early units and the displayed 2s, shifted and third fractional coefficients and later leading, requiring at least8 positive tokens. For e=0 neither two shifts at s (would give H_s=1-2eta, negative for eta53/81, or A2>=2-3eta>2/3 for eta26/81) nor an early nonlattice shift is possible. If neither shift is s, peel both and H inherits s,2s,3s and later leading of mass >=7. Otherwise exactly one at s and the other >s; after peeling the latter the residual K=(1+X^s)H inherits A1,A2,A3 (the other shift cannot be 2s or3s since K_s=1 and A3,A4<1). Thus H1=1-eta, H2=eta-1/3. At eta26/81 this is negative; at53/81 H1=28/81,H2=26/81 have total mass8>6.
- If F is D3,t1 it is 1+lambda X^r+X^R with one little reciprocal token, r<R. For e=1 the lead cannot be early: if r=s,R=z the cross at s+z is >=min(1,2(1-eta))>1/3; if r is not s then H_s=1 and the lead would create a forbidden unit. An early little token has lambda<=1/3 from its cross with the other early unit, so its H complement has mass >=2(d+1)-s3(u-1) for eta=u/3^d, as in §17.76; this is at least4 for the two values. The other H early unit, H2 positive fractional (the leading cannot be 2s since H_s>=1-eta/3>5/9), and subsequent monic leading require >=7 positive raw tokens. If neither F exponent is early, H inherits both early units. The unit lead avoids2s,3s,s+z by the binomial pair argument. If r=2s then lambda<=A3<=5/9 so lambda<=1/3, H2 has mass>=2, H3=A3-lambda is positive fractional (A3 is not a reciprocal power), and H_(s+z)=1/3 unchanged. If r=s+z, H2 and H3 have masses>=2 each. If r=3s, H2 and H_(s+z) have masses2 and1, and H3=A3-eta*lambda cannot be zero since reduced eta numerator (53 or26) cannot divide the numerator of either A3. In each case two early units, the stated inherited mass and later leading require >=7; other r leave even more coefficients unchanged.
- For e=0 the lead R cannot be s since r<R. If r=s, R=2s would force A3>=H_s=1-eta lambda, so only lambda=1,eta=53/81 could even meet A3<=5/9; then A2>=H_s+eta=1, contradiction. Thus R!=2s. With lambda=1 the previous H1,H2 negative/eight-mass obstruction applies. With lambda<=1/3, H_s complement mass is at least4, H2=2/3-lambda H_s positive fractional, R!=3s since H_s>13/27, and H3=5/9-lambda H2 positive fractional. A distinct later leading again gives >=7.
- Finally e=0,r>s: both shifts >=2s, the lead avoids2s,3s. If r=2s then lambda<=5/9 hence <=1/3; H2=2/3-eta lambda and H3=5/9-lambda both have digit mass>=2. If H4=0, its equation would be 13/27=lambda H2 + eta*[R=4s]. For eta53/81 the extra constant at4s is impossible and lambda H2<=2/9<13/27. For eta26/81 and R=4s the required lambda H2=13/81 fails: lambda=1/3 gives136/729>13/81, whereas lambda<=1/9 gives<=2/27<13/81. Thus H4 positive. If r=3s, H2 has mass2, H3=5/9-eta lambda, when feasible, has mass>=2 (lambda=1 for eta53 is impossible; for eta26 would also violate A4>=lambda; smaller reciprocal lambda gives H3>1/3). The H4 formula is 13/27-lambda-eta*[R=4s], never zero in a feasible case: subtraction of eta53 at4s is too large, for eta26 it would require lambda=13/81, and without it lambda cannot equal13/27. Again H4 positive. For any other r, H2,H3 both inherited. Each alternative needs at least1+2+2+1+1=7 (or 1+2+3+1=7 if H2,H3 inherited), counting H_s and a distinct later leading. This contradicts the six-token cap.

This finishes u80 as well. The proof uses only the normalized grammar, fractional prefix coefficients and exact finite constant-state D spectra; no assumption about exponents outside the counted prefix is needed.

**Endpoint.** All 25 symmetric (4,5),u+v=243 groups at budget39 are excluded. With the additionally excluded (5,6;242,727) and (2,7;7,1669) there are now 18 groups among the original 45 provisional shape survivors. The large 80/241 peak (different v=241) has not been included in the new constant partition, and remains one of these 18. Universal 40 terms is still the established range; budget39 is open.


17.82. Absent-sum concentration and two complete denominator-(2,7) groups (24 December 2026).

**Overlap audit at daa98abd1b05436eaa8ca0b53eaa0ce3b055e9b0.** Checked THEORY.md, both indexes, canonical §§17.28,31,46,51,60,63,64,72–73,76,79–81, fixed-defect ranks, sparse-digit rigidity, ranked residue counting and weighted normal form. §17.60 introduced absent shifted coefficients for a binomial factor; §17.81's rational-target recurrence permits two-child overlap in general. The strict refinement below forces the entire first interval into a single child when every s+z is absent, and reuses the exact quotient and high-count shapes to close two budget-39 denominator-(2,7) peaks. No numerical exponent target.

**Absent-sum concentration.** Let a positive-constant branch F H have positive occupied first-interval positions s<z_1<...<z_e<2s together with s, e>=1, each of coefficient lambda>0. Suppose every coefficient at s+z_j is zero. Positivity implies neither child can have a positive position below s, and the branch's first interval is the union of the children's. If s lies in both children, any z_j in either gives a forbidden positive cross term. Hence s lies in exactly one child; every z_j must lie in that same child, since an opposite location also gives a forbidden cross. Thus **all first-interval support lies in one child**. The other constant must divide lambda in Z[1/3] with quotient <=1; the receiving child has all e+1 early coefficients equal to that quotient and itself has every s+z_j absent (positive constant of the opposite child would otherwise preserve a positive coefficient). This is stronger than bounding the first-interval union, and holds regardless of gaps or constant size.

Define Abs(b,t,c,lambda) by the exact rational-target P recursion of §17.81, except replace its product transition by the maximum of the two possible receiving child's Abs values at the appropriate quotient lambda/opposite constant, including a candidate only when that quotient is a positive ternary rational <=1. Ignore the opposite child's no-early-support condition to keep a necessary upper bound. Use the same exact actual-constant partitions and require both candidate child S-states nonzero, since both are nonconstant. Constant additions propagate the property, zeroed child gives whole support bound 2^b. Cap by S as before. This is finite and correct inductively under e>=1. At subproblems with only one target position the concentration argument is not asserted; the recursion is still a valid test for the original requirement of at least two since that same requirement propagates to the receiving child.

**Peak (2,7;7,1471), x<=6.** The first/second states are (2,517),(1,284); the second-interval states for ordered counts n=0,1,2 are (2,517),(1,284),(0,51), none for n>=3. Thus every A_(s+z)=0. The §17.80/81 exact lower-vector and actual constant masks leave exactly two positive-chain rows, with requisite e>=4:
```
1,1,1,4,1,2,2,8,4      (1,2/3)
1,1,2,3,2,1,2,8,4      (2/3,1).
```
There is no spine, zeroed or outer-product mode. In both rows the support-two child is binomial. The absent-sum rule forces r>=2s, because every early support location must lie in the receiving child and a binomial cannot supply >=2 positions. At r=2s the constant shift eta>A2=1/3 forbids it. Thus H inherits the >=5 early 2/3 divided by gamma coefficients and H2=(1/3)/gamma. If gamma=2/3, H2=1/2 impossible in Z[1/3]. If gamma=1, H positive mass >=5*2+1+1=12, including fractional H2 and a later unit leading. Its budget4, raw constant count2, actual constant2/3 gives D<=12 (the saturated count-one case impossible) and positive raw <=10. Contradiction. This is a complete exclusion of the group.

**Peak (2,7;7,1520), x<=5.** First/second states (2,503),(1,289), second-interval count-two state (0,75), no higher count; A_s=2/3,A2=1/3, A3=0 for every passing signature because the unique third state has A component zero. At e=0, A4=1/3 from state (1,190). The only retained modes after the exact rational-target mask are positive-chain:
```
1,1,1,3,1,2,2,4,2       (1,2/3),(1,4/9)
1,1,2,2,1,2,4,2,2       (1,2/3),(1,4/9)
1,1,2,2,2,1,2,4,2       (2/3,1),(4/9,1)
2,2,1,2,1,1,2,4,2       (1,1/3),(1/3,1),(1,1/9),(1/3,1/3),(1/9,1).
```
Always at least one binomial; treat its actual orientation. For e>=1 the absent rule forces r>=2s; r=2s would give A3>=H_s>0. Therefore r>2s and H inherits its early positions and H2. For e=0, the same is true whenever r>s since it cannot be strictly intermediate. If gamma<=1/3, H_s=(2/3)/gamma>1; gamma2/3 or4/9 gives H2=1/2 or3/4 nonternary; only gamma1 remains. At e>=1 at least two early positive fractional H coefficients, H2=1/3, its constant and distinct later leading require support>=5, but the opposite cap is four. At e=0,r>s,gamma1, r!=3s by A3=0 and eta>0. H4 is inherited as 1/3 unless r=4s, because the only occupied early index is s and r=3s is forbidden; at r=4s it equals 1/3-eta>=0. For the eta2/3,4/9 pairs r=4s is impossible, giving support>=5 with H_s,H2,H4 and distinct later leading. In the remaining eta<=1/3 cases the opposite budget is at most2 and raw count>=1; H_s mass2,H2 mass1 and later unit leading need four positive raw tokens, more than the maximum three.

Now e=0,r=s. A3=0 forces H2=H3=0 by positivity. Coefficient matching at2s, s and4s gives
```
H1=1/3, eta=2/3-gamma/3, H4=1/(3 gamma).
```
The listed gamma2/3,4/9 give nonternary H4, gamma1/9 gives H4>1, and gamma1/3 would require eta5/9, absent from the exact list. Only gamma1,eta1/3 survives the prefix, with H budget2,count1, H1=H4=1/3. The Newton slope v3(A4)=-1>=-2+8s/deg(A) forces deg(A)>=8s, so H1 and H4 are nonleading. Four total tokens including the constant and separate leading are required, hence H saturates and is a product of two binomials. Their constants multiply to1/3, so one equals1 and the other1/3. The unit-constant factor gives a positive unit coefficient at the other binomial's exponent. The two specified distinct nonleading positions and leading exhaust the positive support of the four-token formula, but neither specified coefficient is one; a collision cannot fix this because it would exceed one. Contradiction. This closes the entire 7/1520 group.

**Zeroed mode of (2,7;7,1667), x<=6.** In the remaining peak of this denominator, A_s=2/3,A2=1/3, e>=1, and all A_(s+z)=0. A zeroed branch spends at least three outer constant tokens for 7/9, leaving at most three units of budget. Shift its first positive exponent to zero and call the normalized child Q, whose constant is2/3. The early coefficients have at least four canonical raw tokens altogether, A2 mass1 and a distinct later leading mass1. Thus Q has D>=6 and constant raw count even >=2. From J at b<=3 the only possible D is6,t=2 (for t>=4 the count/support state is absent, and saturation D8 has t1). By §17.63 the only constant2/3 raw count6 shape at budget3 is the unshifted two-token block of size2 times one reciprocal-constant binomial: after normalization (X^a+c)(X^b+d), with c,d<=1 positive and c d=2/3. Of the two, the single-token constant must be one since any other reciprocal power is <=1/3. Hence c,d=2/3,1 in some order. Its positive coefficients are among1,2/3 (collisions exceeding one are invalid); it cannot contain the required1/3. The zeroed mode fails. The positive-chain modes remain.

Applying the Abs recurrence to the 7/1667 actual constant pairs removes one row and several orientations, retaining fourteen rows with thresholds eCap<=3 (the initial actual-mask rows numbered fifteen and eCap up to4). Their complete positive-chain exclusion is not asserted here. The two groups 7/1471 and7/1520 are completely eliminated, reducing the budget39 peak list from18 to16; 7/1667 is still counted. The universal 40-term theorem remains unchanged.


17.83. Absent triple-index rigidity forces constant-addition payment (24 December 2026).

**Overlap audit at d2423ce1aaa75e56518455018c89e8e7f7444e1f.** Checked THEORY.md, both topical indexes, canonical §§17.21,28,31,46,51,60,63,72,79–82, fixed-defect ranks, sparse-digit rigidity, ranked residue counting and weighted normal form. The absent-sum concentration theorem of §17.82, one-binomial shift test and exact constant J/E counts are prior. The new argument uses the absence at 3s and a rational divisibility condition at 2s to force every late factor to be unit-constant, regardless of its shape; it reduces a whole product tree to a zeroed positive branch with a provable additive charge. This closes the remaining denominator-(2,7) group (7,1667) at its peak budget. No numerical dyadic target.

**General absent-sum, absent-triple payment theorem.** Let Q be a normalized positive formula with positive constant c and supplied addend budget b. Its e+1>=2 occupied positions in the first interval [s,2s) all have coefficient lambda>0. Suppose Q_(s+z)=0 for every intermediate z, Q_2s=mu>0 and Q_3s=0. Assume
```
d divides both lambda and mu in Z[1/3],  max(lambda,mu)<=d<=1
   implies d=1
```
for positive ternary-rational d (the bound follows from normalized coefficients). In particular this holds if mu is a reciprocal power of three and lambda>1/3: then the reduced numerator of d divides one and d>=lambda forces d=1. Then Q has a positive-part subexpression after peeling product branches and outer constant additions, with zero constant, budget at most b-s3(c), and **the same first-interval occupied positions and their coefficients, the same positive coefficient at 2s, and absence at 3s and every s+z**. Other coefficients need not agree. This is a supplied-expression structural bound, not an unrestricted arithmetic-circuit statement.

Proof by descent. At a product root with both positive constants, the absence at s+z forces all early positive positions into one receiving factor H as in §17.82; the late factor F has no occupied positive index below2s. Write d=F(0). The presence of H_s>0 and absence of Q3 force F_2s=0, otherwise the product F_2s H_s is positive. Therefore Q_2s=d H_2s, and every occupied early coefficient equals d times its receiving coefficient. By ternary rationality and the normalized cap both divisibilities and d>=max(lambda,mu) hold, hence d=1. Remove F; H inherits exactly the specified early and second coefficients. Every zero coefficient remains zero by positivity. Its constant is the same c because the removed factor has constant one. This removes at least one unit of structural budget for a genuine nonconstant positive-degree product (budget-zero monomial/scalar normalization is already removed by the grammar).

At an outer constant addition, peel the supplied normalized constant token(s); all positive coefficients are unchanged. Every such peeling pays at least the number of its raw reciprocal tokens. Continue until a zero-constant child is encountered. A positive-constant budget-zero expression is impossible with the specified positive support, so the decreasing budget ensures the descent reaches a zeroed child. The removed product factors never altered the constant, hence the sum of the removed positive constant addends is the original c. By subadditivity of canonical ternary digit mass, at least s3(c) raw reciprocal tokens (and at least this much budget) are spent on these peeled additions. This proves the claimed remaining budget. Shifting the first occupied exponent of the zeroed child to zero makes it monic with constant lambda, still representing the specified positive coefficients and absences at the shifted indices, and incurs no additive cost. Thus all ordinary shifted-constant token/shape bounds are available on the resulting child. The descent is deliberately only a partial-profile statement: removing a late product may alter coefficients at higher exponents; it does not assert equality of the full positive polynomial.

**Complete 7/1667 at x<=6.** Section 17.82 excluded its zeroed mode and left only the positive-chain modes under the absence-conditioned early count, with 14 retained rows and e<=3. For completeness check the exact signatures at e=1,2,3 using first/second states (2,461),(1,304), R=6561, and all possible complement states. The only passing choices have m=1 and fourth A component zero; their signatures (m;n_i;O) are
```
1;(2);()
1;(0,2);(1,2,2)
1;(2,0);(2)
1;(0,0,2);(1,1,2,2,2,2,2)
1;(0,2,0);(1,2,2,2,2)
1;(0,2,0);(1,2,2,2)
1;(2,0,0);(2,2).
```
All have A3=0 by the third-state equation, and every A_(s+z)=0 by the count-two state (0,147) and impossibility of higher counts. There are no e=0 passing signatures. Thus the payment theorem applies to the entire normalized A expression with lambda=2/3,mu=1/3,c=7/9. Its positive part reduces to a zeroed child of budget at most 6-s3(7)=3. Shift first exponent to zero: constant2/3, at least one additional early coefficient2/3, fractional nonleading coefficient1/3 at shifted 2s, and a separate leading unit. Its total raw token count must be >=2+2+1+1=6. As in §17.82 the only possible state at budget3 is D6,t2; the high-count normal form with constant2/3 necessarily gives a product of two binomials of constants2/3 and1 (a subunit reciprocal constant <=1/3 could not multiply to2/3 with the other <=1). That product has no coefficient1/3: positive coefficients are 2/3,1 or collisions which violate the cap. Contradiction. This excludes every possible positive-chain shape without enumerating its realization; the earlier zeroed mode proof is now a direct special case of the payment theorem.

**Exact controls and endpoint.** Replay the standard L equations at e=1..3 using the 4/22/178 signature lists respectively; the seven displayed choices exhaust all survivors and produce A3=A4=0. The argument eliminates the final positive-chain modes of 7/1667 at this budget. Fifteen peak groups remain toward symbolic budget39; universal 40 terms remains proved. The general payment theorem supplies a reusable way to charge the constant on a constrained prefix even when the original formula is not an additive spine.



17.84. Fractional digit-pattern exclusion strengthens the above-half shape test (24 December 2026).

**Overlap audit at 1c6b8ce04b6726fde692d33e77f6b835e158d2d6.** Read THEORY.md (a9314a94), both topic indexes (4402ce55, b70933db), canonical §§17.31,49,51,62,71,74,80–83, sparse-digit chambers (747a2dcc) and saturated-forest/near-cube gap (b11bbbeb). The high-count shape classification and maximum fractional digit mass are prior §17.62; the new strict refinement checks the *digit pattern*, not only its mass. The interval proof is an extension of the already established symbolic screens, not a numerical exponent test. The low-defect formula background remains Altman 1603.06122 and Altman–Arias de Reyna 2111.00671.

**General fractional pattern obstruction.** In the one-block alternative of §17.62 with k=3, a fractional coefficient is a sum of a subset of the three labeled tokens gamma, delta, gamma delta, where gamma and delta are reciprocal powers of three. This follows from the exact shape K_3=1+X^r(X^a+gamma)(X^b+delta): its other two tokens are units, and each of the three displayed tokens matches at most one outside unit-binomial-product term at a fixed exponent. Any coefficient with canonical ternary digit mass three must use all three tokens, with no carry (a carry decreases mass by two). Therefore its three digit exponents, counted with multiplicity, must be {h,j,h+j} for nonnegative integers h,j, and in fact h,j>0 for a strictly fractional coefficient. In particular 5/9 has multiset {1,2,2}, which cannot have that form. This test is independent of collisions among the internal exponents or the number of outside unit binomials.

**Budget-four corollary.** A normalized constant-one formula of budget <=4 containing fractional coefficient 5/9 must have raw count <=9. Indeed the only above-half raw counts are 16,12,10,9. Count16 is all unit binomials. Count12 is a single K_2 times two unit binomials and cannot have a fractional mass-three coefficient. Count10 is K_3 times one unit binomial, just excluded by the digit pattern. We do not exclude 9 in general. Thus this sharp necessary screen is stronger than the previous mass-three bound 12. More generally for any b>=3, with a mass-three coefficient whose digit exponents are not {h,j,h+j}, the single K_3 block is impossible; the next allowable count is at most 9*2^(b-4) for b>=4, and at most 2^(b-1) for b=3. A mass-three coefficient excludes K_2; the two-K_2 shape is not removed merely by this argument.

**Three budget39 applications.** The original modes and exact e<=3 signature tests are fixed by §17.80. In a zeroed mode remove the paid constant, then normalize the remaining child by shifting its first positive exponent s to zero. The child has constant A_s=1 in the following three cases. Write e for the number of extra occupied indices z in (s,2s). Canonical mass of distinct coefficients lower-bounds its raw count. The leading coefficient is a separate unit whenever the largest explicitly counted occupied coefficient is fractional.

* (3,5;1,242), x<=6: only zeroed mode survives §17.80; no e<=3 signature survives. The paid constant 1/27 costs at least one token; shifted budget <=5. L(2187-243n)={(9-n,9-n)} for n=0,...,9, empty for higher n, so A_s=1,A2s=8/9. Its mass four implies D<=18 by §17.62. In increasing order z_j, the number of ordered first-interval pairs at s+z_j is between 2 and j+1: every summand must be <=z_j since the least occupied positive index is s, and there are exactly j+1 possible positions up to z_j; each has a unique complement. For the first four z_j the minimal A_(s+z_j) digit masses over that n range are 3,2,2,2 respectively, all strictly fractional. Thus for every e>=4 the early e+1 units, A2s mass4, these four shifted masses >=9, and a separate later leading unit give D>=e+15>=19. This closes the entire group irrespective of larger e, including possible zero coefficients at later shifted indices.
* (3,5;23,151), x<=9: paid constant 23/27 mass5 leaves shifted budget <=4. Section 17.74 excludes e=0 at any budget, and for all e>=1 forces positive canonical mass >=2e+8, with A2s=5/9. The budget-four corollary gives D<=9, but 2e+8>=10. Thus its zeroed mode is closed at the enlarged budget; positive-chain modes remain.
* (3,5;22,155), x<=8: paid constant22/27 mass4 leaves shifted budget<=4. Section 17.71's degree-independent nonlattice multiplicity proof requires mass>=43 at e=0, impossible. For e>=1 the first, second and count-two L states are (9,36),(5,20),(1,4), all higher ordered counts impossible. At 3s the only state arises from complement count m=0 and is (7,1); therefore e+1 early ones, A2s=5/9 of mass3, each s+z of mass1, A3s=7/9 of mass3, and a distinct later leading term require at least 2e+8>=10 tokens. The new corollary again gives at most9. Thus its zeroed mode is also closed, independently of positive-chain realization.

**Exact controls.** Replayed L over all bounded numerator states and the first four interval-order bounds: digit masses of (9-n)/9 for n=2..5 are 3,2,3,2. The three-exponent multiset {1,2,2} fails all possible ordered assignments of its first two elements. At the two mass-three peaks the exact second and count-two states agree, count-three is empty, and the third-state equation for 22/155 accepts only m=0. These finite controls support the necessary arguments; the proof does not extrapolate numerical exponent values.

Fourteen peak groups remain, with 23/151 and 22/155 now positive-chain only. Established universal 40 terms (§17.79) is unchanged. 


17.85. Prefix purity in high-count shapes and two further zeroed-mode exclusions (24 December 2026).

**Overlap audit at dbf27cce1b86f5f6ad3211d816cad38d5245f005.** Checked THEORY.md, both topic indexes, canonical §§17.31,51,53,55,61–64,68,80,84 and sparse-digit/near-cube proofs (747a2dcc, b11bbbeb). The above-half shapes, digit patterns and ordered interval signatures are prior. This strict extension extracts an exact first-fractional-position restriction from the shapes, and applies it to the enlarged-budget zeroed modes. No numerical exponent search.

**Prefix purity theorem.** In a normalized constant-one formula Q of budget b and raw count D>2^(b-1), let S be its least fractional coefficient exponent (if none, the theorem is vacuous). Every nonintegral K-block in the complete above-half classification (§17.62) has its shift r>=S. To see this, consider the least shift r among nonintegral K-blocks. Their first positive coefficients are the positive products of their internal reciprocal constants, strictly below one, and all outside binomials and integral blocks have integer coefficients. At r, fractional contributions come only from the blocks attaining the least shift: each is a single reciprocal power, and there are at most two blocks. An additional positive integral contribution would exceed one; one or two positive strictly subunit reciprocal powers cannot sum to one. Thus Q_r is fractional. All earlier coefficients are supplied solely by the integral factors. Therefore r=S for the first nonintegral block and all others have r>=S. In particular, if a single K_k is nonintegral and the remaining factors are the b-k unit binomials, there are at most 2^(b-k) occupied unit positions in [0,S), including zero. If no outside binomial exists, the first positive coefficient of a nonintegral single block is fractional. These bounds count support, not the number of available exponent positions; collisions cannot increase support.

**Two-block fractional pattern.** The two-K_2 case of §17.62 also obeys the exact three-token pattern of §17.84: after writing the fractional terms alpha X^a and beta X^c, the possible labeled fractional contributions at a prescribed exponent are alpha, beta, alpha beta, each at most once. This follows from the coefficient-one subproducts in the proof of §17.62, even if the two internal degrees coincide. A coefficient of digit mass three requires all three tokens without carry. Hence 5/9 excludes the two-K_2 case too. Together with §17.84, any above-half Q containing 5/9 must be a single K_k with k>=4. The same conclusion holds with any coefficient of mass>=4 by §17.62. As a result such a Q cannot have more than 2^(b-4) occupied unit positions before its first fractional coefficient. The type of high-count formula is a necessary condition only.

**Complete zeroed mode (3,7;26,2107), x<=8.** Its paid constant 26/27 has canonical mass6, leaving shifted child budget <=2 and raw count<=4. The first and second numerator states are (1,676),(1,598); every occupied first-interval A coefficient and A2s equals1/9. If e>=2, those e+1 distinct first-interval positions, 2s and a separate later leading unit already give at least five terms. If e=1, the third states for complement count m=0,1 are (1,529),(1,451), giving A3s=1/9, so again >=5 terms. At e=0 the first, second, third coefficients all equal1/9, and a separate later leading unit gives exactly four required terms. The shifted child would saturate budget2, hence be a product of two monic reciprocal-constant binomials. Distinct four terms force no collisions, and its two middle coefficients are precisely its two reciprocal constants. Both would have to be1/9, giving constant1/81 instead of the specified1/9. Thus all zeroed modes fail. Positive-chain modes are not excluded.

**Complete zeroed mode (3,5;5,223), x<=7.** The paid constant mass3 leaves child budget<=4. First/second states (9,36),(5,20) force A_s=1,A2s=5/9; every s+z has count2 and coefficient1/9. By §17.80 no e=0 signature survives. At e>=3, early e+1 units, mass3 at 2s, e shifted masses and leading give >=2e+5>=11; at e=2 the joint exact signature screen of §17.80 gives mass>=11. Both exceed the cap9 from §17.84. At e=1 use the exact signature calculation of §17.64 (its lattice equations do not depend on the branch budget). If z<3s/2, 2z gives mass3 and A3s=4/9 gives mass2; total >=2+3+1+3+2+1=12. If z>3s/2 the fourth equation is empty: base631, residual294; optional extra648 is already too large. If z=3s/2, A3s=0 and fourth state (4,10) gives A4s=4/9. The total specified mass is >=2+3+1+2+1=9. The only possible D=9 shape is K_4 without any outside binomial, because the two-K_2 shape is excluded by the pattern 5/9 just proved. But after shifting s to zero the child has the unit coefficient at z-s=s/2 before its fractional coefficient at s. Prefix purity rules this out since a nonintegral single K_4 has no positive occupied unit before its first fractional coefficient. Thus the zeroed mode fails at all e.

**Reduction (3,5;4,235) and (3,5;26,191).** Both zeroed modes leave shifted budget<=5 (paid constant masses2 and6 respectively); first/second states (9,18),(7,14), and no e<=3 signatures survive. Thus e>=4. At the first shifted position s+z_1 only two ordered pairs are possible, giving A coefficient5/9, so any D>16 would have a single nonintegral K_k with k>=4. Yet its e+1 early unit positions precede the first fractional coefficient in the shifted child, exceeding 2^(5-4)=2. Therefore D<=16. All s+z have fractional positive coefficients (count n=2,3,4 only), and A3s remains positive fractional: numerators 5-2m, m=0,1,2 for4/235; 3-2m, m=0,1 for26/191. Hence mass >=(e+1)+3+(3+e-1)+1+1=2e+8. It excludes e>=5; e=4 remains possible only with D=16 and equality in every mass bound. This is a reduction, not a claimed closure.

**Controls and endpoint.** Exact L comparisons at the two denominator classes reproduced all states displayed above; the e=1 midpoint test gives L(942)=(4,10). The earlier joint screen lower mass at e=2 is11 in 5/223. These are bounded coefficient equations, not numerical dyadic checks. All fourteen peak groups remain in the global list, with two additional zeroed modes excluded and two narrowed to one exact count. The universal 40-term theorem is unchanged.


17.86. Truncated-additive prefix rigidity removes two equality modes (24 December 2026).

**Overlap audit at 06fab4322736051f796e835a1c0d929c1a487d8d.** Checked THEORY.md, both topic indexes, canonical §§17.46,49,51,61,62,68,80,84–85, fixed-defect rank shells (a946f416), sparse-digit chambers (747a2dcc) and canonical ternary digit map (0f94c679). The exact equality-state screen in §17.85 is prior. The new strict refinement uses additive closure of the occupied truncated prefix, not another relaxation of the token count. It also extends the high-count prefix bound to the two larger 8/9 zeroed peaks. No numerical exponent solving.

**Truncated-additive prefix lemma.** Let E be a finite subset of [0,T) in an ordered additive subgroup of the reals, with zero and at least one positive element, and let a be its least positive element. Assume (E+E) intersect [0,T) is contained in E. Assume also every element x>a in E is a sum of two strictly positive elements of E. Then E={0,a,2a,...,ha} for some h, and the ordered pair count at ha is h+1. Indeed induction on the sorted elements shows each element is a nonnegative integral multiple of a: both summands of a decomposable element are smaller. Truncated closure generates every multiple of a up to the largest element (indeed every multiple strictly below T). At ha, each pair (ia,(h-i)a) for i=0,...,h is present, and these are all possible pairs. In particular if the ordered sum count at every occupied element is at most M, then E has at most M elements. This lemma applies equally to rational or arbitrary real exponents in the finite arrangement equations; no lattice assumption was made in advance.

**Equality-mode application.** For (3,5;4,235), x<=7, and (3,5;26,191), x<=11, §17.85 reduced zeroed modes to e=4 with total raw count16 and equality in
```
(e+1) + 3 + (3+e-1) + 1 + 1 = 16.
```
This counts the five early units, A2s=7/9 of mass3, the four s+z_j terms (first coefficient5/9 of mass3, remaining masses one), A3s of mass one, and a later leading unit. The child is the positive part shifted by s; no other positive coefficient can be present, as the indicated disjoint positions already exhaust raw count16. Normalize E={0,z_1-s,...,z_4-s} in [0,s). For any pair sum x of E in [0,s), the corresponding A coefficient at 2s+x receives exactly n ordered early pairs (every positive contributing exponent is at least s and less than 2s). The L equation has the state (9-2n,18-4n) for n=1,2,3,4, with positive fractional A coefficient; n>=5 gives no state. Thus every such pair sum must occur at the existing positions 2s or s+z_j, so E is truncated-additively closed. At z_j with j>=2 the shifted coefficient mass one forces n=3 or4, because n=2 gives 5/9 of mass3 and n>4 is impossible. In addition to the two ordered pairs using zero, there is at least one positive-positive pair. Therefore every element except zero and the least positive element decomposes into two smaller positives. The lemma forces E to be the five-element progression, whose top has five ordered pairs, contradiction. This closes both remaining zeroed equality modes, without assuming any restrictions on their positive-chain modes.

**Strengthened 8/9 modes.** For (3,5;11,232), x<=8 and (3,5;2,241), x<=7, the shifted zeroed budget is <=5, A_s=1 and A2s=8/9 (digit mass4). For e>=4 the first four s+z_j have mass at least 3,2,2,2 as in §17.84; the total >=e+15>=19 contradicts the §17.62 cap18. This works regardless of later zero coefficients or very large e. For e=2,3 the high-count prefix theorem (§17.85) gives D<=16: any above-half shape containing mass4 must have one fractional K_k with k>=4, with at most two occupied units before its first fractional coefficient, whereas e+1>=3. Exact joint signature lower masses from §17.80 are 17,18 for 11/232, and 16,19 for 2/241. Therefore 11/232 zeroed mode can now have only e=1, and 2/241 only e=1 or e=2 with D=16 at e=2. The e=0 modes already failed. These are necessary residual states, not conclusions about their positive-chain modes.

**Endpoint.** Fourteen symbolic peak groups remain (the latest exclusions concern zeroed branches within existing groups). The 40-term universal theorem remains proved. The truncated-additive lemma is a reusable exact way to enforce the equality case of coefficient-mass lower bounds: a completely occupied mandatory list cannot silently omit extra pair sums.


17.87. High-count small-constant prefix packing closes 4/235 at budget39 (24 December 2026).

**Overlap audit at ef76dbfabdc3866f98878ff14765f562a647e49a.** Checked THEORY.md, both indexes, canonical §§17.49,51,53,55,61–64,68,79–81,85–86, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416) and ranked residue windows (1432b8b7). Prior small-constant saturation and high-count shapes are established; the strict synthesis below handles every high-count shape at budget five under a five-unit prefix, then excludes the remaining actual constant-conditioned rows by early overlap pricing. No fixed numerical exponent evaluation.

**High-count small-constant lemma.** Let H be a supplied normalized positive formula of budget<=5, constant eta=3^-d, d>=2, with at least five distinct unit coefficients at occupied positions in its first positive interval [s,2s), including its first positive coefficient H_s=1. If its raw count D>16, H has no strictly fractional positive coefficient other than eta (in particular none equal to7/9).

By §17.63 all high-count addition blocks are shifted: unshifted would require two raw constant tokens and a numerator greater than one, whereas the constant is a single reciprocal power; equivalently a two-token block cannot be part of a product with pure reciprocal constant. Thus high shapes are products of reciprocal-constant monic binomials and zero, one, or two shifted K blocks. At a first-interval index only one positive factor position can contribute. For a product with all constants positive and at least one subunit, if the required early units exhaust the sum of the factors' positive support capacities, they must use disjoint exclusive positions and exhaust each factor's capacity. An exclusive unit in one factor forces every other factor's constant to be one. If there are at least two such factors, this implies all constants one, contradiction. This observation excludes:
* D32: five binomials, early capacity5.
* D24: one shifted K_2 plus three binomials, capacity2+3=5.
* D18 in the two-K_2 alternative: two shifted K_2 plus one binomial, capacity2+2+1=5.

At D20 the shape is one shifted K_3 times two binomials. The block has at most four positive positions. Among at least five early units there is a unit with no contribution from the block, hence from one or both outside binomials only. Those two contributions (opposite constants) are each single reciprocal powers, and two strictly positive reciprocal powers cannot sum to one. Therefore that unit must be contributed by just one binomial with every opposite constant one. All the subunit constant eta is in that binomial. At any other early position it contributes nothing, and the shifted block and other binomial together contribute at most 2 eta<=2/9, contradicting five early units.

At D18 in the remaining alternative write H=(gamma+X^r F)(beta+X^a), F a saturated product of three monic reciprocal-constant binomials. Since there are at least five early units, at least one has no contribution from the outside binomial's sole positive exponent; it forces beta=1 and gamma=eta. The coefficient at the first positive exponent is the first block contribution t=F(0) if r<a, eta if a<r, or t+eta if r=a. The latter cannot equal one (both reciprocal powers), and eta<1. Thus r<a and t=1. Every constant in F is one, so all coefficients of its product with (1+X^a) are nonnegative integers. The strict coefficient cap at one prohibits collision of the fractional eta contribution with a positive integer term. Hence the only possible strictly fractional positive coefficient is eta, at a. Finally at D17 the sole shifted K_5 block has constant eta and positive part X^r F with four saturated binomials. Its first coefficient one forces F(0)=1 and all F coefficients integral. These cases exhaust the above-half count list (17,18,20,24,32); the lemma follows. This is stronger than just bounding the count of early unit positions.

**Exact row inventory.** Section 17.80 has only zeroed and four positive-chain rows for (3,5;4,235), max x=7; §17.86 closed the zeroed mode. Replaying the full constant multiset partitions and rational-target mask of §17.81 leaves precisely these four ordered rows, each with F(0)=1, H(0)=eta in {1/9,1/27}:
```
b,k0,x1,x2,h,l,M1,M2,eCap
1,1,1,4,1,1,2,16,7
1,1,1,5,1,1,2,32,15
1,1,2,4,1,1,4,16,7
2,1,1,4,1,1,2,16,7
```
Thus the root above the constant is F H, the two child raw constants have count one, and F budget<=2, H budget<=5. Exact e<=3 signatures are empty. For e>=4, as in §§17.61,85, all first interval e+1 coefficients are one, A2s=7/9, all s+z strictly fractional with first5/9, and A3s has numerator 5-2m, m=0,1,2. Also A4s<1 because IJ=98 exceeds the coefficient-one cross capacity (R-v*9)/3=24 (R=2187,v=235); furthermore iJ+jI=252>24, ruling out a coefficient one at 2s+z. These are the necessary bounded-coefficient equations, not a claim that every retained shape is realizable.

**Binomial or saturated F.** If F is a unit binomial, its shift is not early: a shift at s or an intermediate z would force A_(s+z)>=1 via the other early unit of the opposite factor. It cannot be 2s or3s (A3,A4<1), or any s+z (a unit at 2s+z is forbidden by the stated directed cross). Therefore H inherits the early units, A2s, all s+z and A3s, and has a distinct later leading unit. If F has budget2 and D4, it is two unit binomials; apply the same restriction to each factor in the total product. After removing the first, the residual product inherits the same specified coefficients, and any unit at a forbidden higher position would also be a unit or larger in A by positivity. Thus both can be removed without changing the counted coefficients. In either case H's positive mass is at least
```
(e+1)+3+(3+e-1)+1+1=2e+8>=16.
```
Including its actual constant gives D_H>=17. Budget4 cannot supply this, and budget5 contradicts the high-count small-constant lemma with H2s=7/9, not eta. All binomial cases and saturated budget-two F are closed.

**Remaining budget-two D3 case.** Write F=1+lambda X^r+X^R, 0<r<R, lambda a reciprocal power. The opposite H has budget4. At every early unit H's coefficient is at least1-eta>=8/9, so H has at least five early positive positions. At above-half count16 H is four binomials, early support<=4; at12 it has shifted K_2 and two binomials, also early support<=4. The exact count list §17.63 therefore gives D_H<=10. The lead of F cannot occur early: its directed cross with the opposite H's first or intermediate unit-position coefficient is at least8/9>5/9, contradicting the corresponding A_(s+z). The same forbids lambda=1 at an early index. If the little token occurs early, lambda<=1/3, and the overlapping H_r=1-eta lambda has canonical mass at least six (it is at least26/27 and less than one), plus at least four other early positive coefficients and the constant token. This requires D_H>=11, impossible.

Consequently F has no early position and H inherits all five or more early units. If D_H=10, its shape is shifted K_3 times one binomial, positive first-interval support capacity at most4+1=5. Exactly five early units would require disjoint exclusive positions in both factors, forcing both constants one; this contradicts eta<1. Hence D_H<=9. But H2s=A2s-eta F2s is positive fractional in [2/3,7/9], of canonical mass at least two; similarly H_(s+z_1)=5/9-eta F_(s+z_1)>0 is fractional, since F has no exponent before2s and any positive-positive cross reaches at least3s. Counting five early units, these two masses, a separate later leading unit and constant gives D_H>=5+2+1+1+1=10. Contradiction. This exhausts the budget-two F possibilities (unused/budget-one/binomial, D3 or saturated D4).

**Controls and endpoint.** Exact J and constant partitions give the four specified rows and eight row/constant pairs. As an independent necessary-state control, recursively retain actual D,t,c in the S/P support/matching recurrence of §17.81 (additions subtract raw q from both D and t; products multiply both counts; zero constant uses S<=D). For each eta=1/9,1/27 at budget4,t=1 the ordered D,S,P_unit values are
```
(2,1,1),(3,2,2),(4,3,3),(5,4,4),(6,5,5),(7,6,6),
(8,4,3),(9,8,8),(10,5,4),(12,4,3),(16,4,3).
```
This independent finite bound confirms the high-count support exclusions; no assertion of joint shape attainment. The algebraic proof closes every 4/235 mode, reducing the budget39 list from fourteen to thirteen groups. Universal 40 terms remains proved.


17.88. Raw-count-conditioned prefix state synthesis and complete 14/187 exclusion (24 December 2026).

**Overlap audit at e272c1f04dc851968666e15b47291bb23a7badfd.** Checked THEORY.md, both indexes, canonical §§17.31,46,49,51,54,58,63,72–79,80–81,85–87, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416) and ranked residue windows (1432b8b7). The joint J state, exact E(b,D,t,c) first-interval mass, and arbitrary rational-target S/P recursion without D are prior. Here their exact raw-count states are synchronized rather than maximizing each separately. The result is a strictly stronger necessary screen: actual count states can be discarded while still retaining every smaller state. It closes one full enlarged-budget peak. No numerical exponent search.

**Exact-count S/P state recursion.** Fix supplied budget b, uncollected total count D, raw constant count t, actual rational constant c and target coefficient lambda in Z[1/3] intersect (0,1]. Let S(b,D,t,c) upper-bound the number of positive first-interval positions, and P(b,D,t,c;lambda) upper-bound the number of these whose coefficient is lambda. These are computable necessary bounds, not assertions of realizability. Set both to zero (no positive-degree state) when D<=t, (D,t) not in exact J_b, the constant is invalid, or b<0. For t=0 require c=0 and use S=P=D (all D raw tokens may be in the shifted interval). For positive constant, enumerate precisely the finite raw reciprocal-token partitions of c with t entries using inverse carries, as in §§17.72,79. Apply the following root recursion:
```
unused:         (b-1,D,t,c)
constant add:   (b-q,D-q,t-q,c'), q>=1, c' from retained tokens
product:        (x,D1,h,a), (b-x,D2,l,d), x=1..b-1,
                D1 D2=D, h l=t, a d=c,
                both children nonconstant, both constants positive.
```
For products enumerate exact constant factor token lists from the full raw multiset, using the corrected pair-removal/restoration of §17.59. Both orientations are enumerated (h<=l and x varies, all nontrivial factor D1 from2..D/2; ordered actual constants retained). Take the maximum over unused/addition/product roots, capping S by min(H_b(t),D-t), and P by S. At a product let f=S(child1),g=S(child2), both positive. The candidate S is f+g. The candidate P is the exact-rational quotient mask bound of §17.81:
```
both quotients valid:           f+g
only lambda/d valid:            min(f, P(child1;lambda/d)+g)
only lambda/a valid:            min(g, P(child2;lambda/a)+f)
neither valid:                  min(f,g).
```
A quotient is valid when it is ternary-rational and <=1. The proof is exactly the first-interval exclusive-position argument, except that every root now preserves D as well as t. Raw count never decreases upon collecting polynomial coefficients because the retained tokens are uncollected; at genuine product nodes it multiplies, at constant addition it increases by the number of supplied tokens. This is why D cannot be replaced by a separately maximized count. The earlier §17.72 recursion E with exact D measures the total positive coefficient mass in the first interval, not digit mass; keep both S/P and E.

**Synchronized shape replay.** Start with every row/constant pair after the actual-constant rational-target mask of §17.81. For each actual raw count D1,D2 from the exact J states with the specified t1,t2, compute S,P and E on both actual child states. Reject absent states. For each allowed e in the prior cap range require all of:
```
e+1 <= product P bound on the same child states at target lambda,
lambda*(e+1) <= c2 E1+c1 E2,
some lower vector (S0,w0) of §17.80 satisfies
    S0 <= min(M1,D1-t1+1) min(M2,D2-t2+1),
    w0 <= D1 D2-t1 t2.
```
Here M1,M2 retain the original row's support caps. Use all e from the earliest compatible lower signature through min(old cap,P-1). This keeps all exact possibilities, even if the separately maximal S/P and mass values are attained by different expressions (so passing is still only necessary). Reproduced the following complete positive-chain census at the twelve remaining small/medium peaks; the 80/241 large partition is not included. Counts are rows, actual constant pairs, and ordered (e,D1,D2) states:
```
20,223      95  255 10994
26,191      21  101  2608
23,151     129  568  6179
10,233      10   24   963
11,232      51  115  1490
14,187       3   10    34
17,209      20   56   280
22,155      68  308  2502
26,2107     24   96   443
2,241       13   22   246
5,223       14   34   212
8,227       22   76   305
```
The replay deliberately does not apply independent subsequent nonlattice exclusions to these counts (e.g. §17.74), and does not alter outer-product modes. They are conservative inventories of exact-count necessary states using the earlier row data and the new joint budgets, not counts of formulas.

**Complete 14/187 at x<=8.** Section 17.81 removed its zeroed mode. There is no spine or outer-product mode. The exact lower signatures forbid e<=3; the three retained positive-chain rows are:
```
(b,k0,x,y,h,l,M1,M2,eCap)  actual constants (1,eta), common (e,D_H) list per eta
1,1,1,6,1,3,2,16,7      eta=13/27,11/27,5/27: (4,9),(4,11),(5,11),(6,11)
2,2,1,5,1,2,2,16,7      eta=4/9,10/27,4/27,2/27: (4,8),(4,10),(5,10),(6,10)
3,3,1,4,1,1,2,16,7      eta=1/3,1/9,1/27: (4,9),(5,9)
```
The 34 states follow directly from the preceding recurrence (F always raw count2 and unit constant). In fact their positive raw caps D_H-l are <=8 in every row, so a weaker lower bound than the complete inherited profile already suffices. At e>=4, a unit binomial (1+X^r) times H must inherit all e+1 early units because r cannot be in [s,2s): a shift at any early position forces a unit at a shifted early pair sum. To spell out the equations, first/second states are (9,36),(5,20); every s+z has ordered count2 and state(1,4), so A_(s+z)=1/9. All higher ordered counts impossible. Third state is (3,39), possible only for complement count m=0, giving A3s=1/3. The capacity for A coefficient one is168, less than iJ+jI=360, and the fourth lattice base i*39+j*3+5*20=559>168. Thus r=2s or3s (would force a unit at 3s or4s) and r=s+z (forces a unit at 2s+z) all fail. H inherits 2s (mass3), every s+z (mass1), 3s (mass1), and a distinct later leading unit. Consequently its positive raw count must be at least (e+1)+3+e+1+1=2e+6>=14, contradicting every actual count even without the remaining fourth-interval mass. This closes the entire group.

**Endpoint.** Twelve peak groups remain in budget39 after the strict raw-count-conditioned state refinement. Universal 40 terms remains proved, 41 terms open. The count-conditioned quotient recursion is reusable for any actual rational early target and positive formula root; no transfer to arbitrary weighted grammar without corresponding raw-state axioms.


17.89. First-fractional coefficient rigidity below the half-count threshold (24 December 2026).

**Overlap audit at cfe21b83baf486bc5083e9b372f73e789cfe069b.** Checked THEORY.md, both topical indexes, canonical §§17.31,51,62–63,68,72,80,84–88, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked residue windows (1432b8b7). Section 17.85 identified the first fractional exponent of above-half constant-one shapes; the strict new result bounds the digit mass at that exponent and extends the classification below half count at budget five. It closes two enlarged-budget zeroed modes without exponent enumeration. No fixed numerical target.

**First fractional coefficient.** For a normalized constant-one positive formula with a nonintegral coefficient, call its least positive fractional exponent S. Multiplying a polynomial H of constant one by integral unit binomials (or an integral constant-one polynomial) preserves the first fractional coefficient exactly: at the first fractional position of H all other contributions involve integral earlier coefficients and hence are nonnegative integers. A positive integer contribution would violate the coefficient bound<=1, so none occurs. No earlier fractional contribution is possible. This applies to any product whose final coefficients satisfy the cap.

For a constant-one above-half formula, every fractional first coefficient has canonical ternary mass at most two, at any budget. Indeed by §17.85 the earliest nonintegral shifted block start is the first fractional position. Its contribution is a reciprocal power, or the sum of two reciprocal powers if both K_2 blocks begin there, since no earlier fractional contribution exists. Nonnegative integral contributions cannot coexist there with the fractional sum; that sum cannot equal one since two strictly subunit reciprocal powers are <=2/3. Thus its mass is <=2. In particular both 5/9 and 8/9 are impossible as the **first** fractional coefficient of an above-half constant-one formula. This is stronger than controlling the largest mass at arbitrary positions.

**Budget-five theorem.** For a normalized constant-one formula with supplied budget<=5 whose first fractional coefficient has canonical mass at least four, D<=13. The above-half result excludes D>=17. It remains to examine D=14,15,16. Apply the exact raw counts J and actual reciprocal constant partitions of §§17.31,72,88; the only potentially nonzero positive-degree (D,t) states in this range are (14,1),(14,3),(15,1),(16,1),(16,3). The following exhaustive root inventory is sufficient (product child order ignored, entries are b,D,t,c):
```
(5,14,1,1): unit binomial times (4,7,1,1)
(5,14,3,1): unit binomial times (4,7,3,1)
(5,15,1,1): (2,3,1,1) times (3,5,1,1)
(5,16,1,1): unused (4,16,1,1); or
            (1,2,1,1)*(4,8,1,1);
            (2,2,1,1)*(3,8,1,1);
            (2,4,1,1)*(3,4,1,1).
(5,16,3,1): (1,2,1,1)*(4,8,3,1);
            (2,4,1,1)*(3,4,3,1).
```
The root inventory is obtained by the exact partition recursion, not by treating every integer below 2^b as an available raw count. For the first two states, the child at b4,D7 has only an addition of one reciprocal token to a b3,D6 child (t=0 or t=2,c=2/3 respectively). Every b3,D6 normalized expression, irrespective of its constant after monomial extraction, has a product root of budget-one D2 and budget-two D3: no unused or additive transition can reach six. The D2 factor has two distinct token positions, because two reciprocal tokens cannot sum to its monic leading unit. At any prescribed product exponent, they match at most two distinct positions of the three-token other factor, so its coefficient has at most three raw tokens. Hence every positive coefficient of the b4,D7 expression has mass<=3, constant addition leaving the positive part unchanged. Multiplying by the outside unit binomial preserves its first fractional coefficient, so it cannot have first fractional mass four.

At D15 both children are single shifted K-blocks of budgets2 and3, by their above-half counts. The first fractional contribution of each nonintegral block is one reciprocal power, so at the earliest such exponent their aggregate cannot become integral and has mass<=2 (same argument as above). At D16,t1 every saturated child in the inventory is all integral (product of unit binomials). The only nonsaturated possibilities reduce to (3,4,1,1): its root is unused (2,4,1,1) saturated, product of two unit binomials, or adding one token to b2,D3,t0. In the addition case its three positive raw tokens give canonical mass<=3 at every positive position. Multiplication by the unit-binomial factors preserves first fractional coefficient exactly. To verify the subsidiary reduction (4,8,1,1), its only possibilities are unused (3,8,1,1) saturated, or unit binomial times (3,4,1,1), or a budget-two binomial times a saturated budget-two D4. At D16,t3 the (3,4,3,1) child has only one positive raw token, hence is an integral unit binomial; the (4,8,3,1) child is a unit binomial times (3,4,3,1). All these cases are integral or have first fractional mass at most three. This completes the exact count theorem.

**Budget39 applications.** In both (3,5;11,232), x<=8, and (3,5;2,241), x<=7, the shifted zeroed child has constant one, budget<=5, and its first fractional coefficient is 8/9 at shifted exponent s (since the original first interval contains only unit coefficients or zeros). Its mass four therefore forces D<=13. Yet §17.86 narrowed 11/232 to e=1 with exact lower mass15, and 2/241 to e=1 or2 with exact lower masses14 or16. All exceed 13, closing both zeroed modes. The positive-chain modes are not eliminated by this argument. The same first-fractional rule strengthens the two shifted-budget-six zeroed cases 20/223 and10/233 from the prior cap36 to D<=32, independently of early cardinality.

**Exact controls.** Enumerated every J-supported D=14,15,16 and actual constant-one count t at b5 using the §17.72 exact constant-state recurrence, keeping all root traces (not just maximizing traces); the only five states and their root inventories are displayed above. Replayed every listed subsidiary state, including both orientations of product splits and all constant additions. The normalized D6 child coefficient bound is algebraic and independent of the exponent positions. No finite search over actual polynomial exponents is used.

**Endpoint.** Twelve peak groups remain, with two more zeroed modes closed and two others tightened. The 40-term theorem remains proved; universal 41 terms is not claimed.


17.90. Common-numerator ideal screen and short nonlattice prefix close 26/2107 (24 December 2026).

**Overlap audit at e8bf2917e423572f13c7616d201830a6253b145d.** Checked THEORY.md, both indexes, canonical §§17.28–31,49,58,71,74,79–82,85–89, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7), structural-divisibility map (655bf4ce). The earlier exclusive quotient masks and nonlattice prefix tests are prior. The strict refinement is the simultaneous-overlap ideal test at every recursive product, combined with a small-target constant-divisibility prefix that forces support inheritance even in the presence of a trinomial. Exact short lattice equations then close the remaining budget39 denominator-(3,7) peak. No fixed numerical exponent target.

**Common-numerator necessary ideal.** In the normalized grammar write F(0)=a=A/3^p, H(0)=d=B/3^q, with reduced numerators A,B prime to three. At any occupied exponent in the first positive interval of F H, the coefficient is a H_r+d F_r (there is no positive-positive contribution below twice the first exponent). It belongs to the ideal (a,d) in Z[1/3], namely (gcd(A,B)) since three is a unit. Thus a target lambda=L/3^k is impossible unless gcd(A,B) divides L, including when *both* exclusive masks fail and a simultaneous overlap was formerly allowed. This is a linear ideal obstruction, not a sufficient nonnegative feasibility test. In the exact-count target recursion §17.88 add the gcd check at every product node before any of the four quotient mask cases. All old upper bounds remain sound; the modified P is no larger.

**Replayed count-conditioned screen.** Start with §17.88's exact states, omit already closed 14/187, and re-evaluate the product P bound recursively with the new common-numerator ideal test. The complete resulting positive-chain inventory (rows, actual constant pairs, ordered e,D1,D2 states) is:
```
20,223      94  253 10945
26,191      21  101  2608
23,151     124  555  6060
10,233      10   24   963
11,232      46  107  1448
17,209      16   47   231
22,155      64  304  2461
26,2107     19   87   353
2,241       13   22   246
5,223       14   34   212
8,227       21   74   299
```
These counts remain conservative: independent prior nonlattice and binomial restrictions are not silently folded into the census. Outer-product modes and 80/241 are not included.

**Small-target prefix of (3,7;26,2107).** Put R=19683, L(z)={(i,j):2107i+26j=z, 0<=i<=9,0<=j<=729}. First state (1,676). At any occupied index in [2s,3s), earlier terms give exactly n ordered first-interval pairs, and L(R-2028n)={(1,676-78n)} for n=0,...,8, empty for n>=9. Thus every positive A coefficient below 3s is 1/9 and each corresponding B numerator is divisible by26; at absent product indices both coefficients are zero by positivity. At an exponent below4s all cross terms use indices below3s (least positive index s). Their B numerators are divisible by26; hence for any occupied index the L equation modulo26 gives i=1 since 2107=26*81+1 and R=1 mod26, 0<=i<=9. Therefore throughout [s,4s) every occupied A coefficient is exactly lambda=1/9 and no nonzero B coefficient can occur without it. In particular the A prefix includes the three sets E, s+E, 2s+E, where E consists of the e+1 occupied early exponents in [s,2s), because each shifted position has a positive cross term. These disjoint sets supply 3(e+1) specified coefficients.

**No e=0 at any budget.** If E={s}, the first four lattice states at ns are (1,676),(1,598),(1,529),(0,549). The fourth equation has no nonlattice cross (there is no positive index in (s,2s), and two indices in (2s,3s) cannot sum to4s). At5s the lattice base1676 can have extra nonlattice crosses only from (2s,3s) on both sides, whose occupied states are both (1,676), with each ordered contribution676. Thus extra cross is 676n with 0<=n<=7, since R/3=6561. Direct L(R-3(1676+676n)) is empty for all eight values. The contradiction is degree-independent and does not assume lattice support. Removing e=0 from the earlier §17.88 counts leaves at most14 rows/48 constant pairs/139 states; the recursively augmented gcd test removes more (including the both-subunit 2/3,4/9 pairs whose reduced numerators share 2).

**Full-prefix transfer.** In a binomial product (X^r+gamma)H with H(0)=eta>lambda, positivity forces r>=4s: an earlier positive exponent r would contribute eta>lambda to the small-target prefix. Thus H inherits all 3(e+1) specified coefficients as lambda/gamma, and gamma>=lambda is necessary. When gamma>lambda they are fractional and require a separate later monic leading. Counting H's constant, the necessary support is >=3(e+1)+2 and its positive raw count >=3(e+1)+1 in this case (omit the last unit when gamma=lambda). If e=1 and the intermediate z is not3s/2, the pair sum2z supplies one additional distinct positive coefficient below4s, not in the three specified shifted sets. Hence any H of support cap8 with gamma>lambda, e=1, eta>lambda must have z=3s/2 and *exactly* the six indicated positive nonleading prefix positions, one constant and its later leading term.

For the retained nonbinomial unit-constant budget-two F (D3 or4), the opposite eta>lambda has reduced numerator>1 and H support cap4. If F is saturated D4, it is two unit binomials and any positive exponent in F below4s would contribute at least eta, impossible. If it is D3, write F=1+alpha X^r+X^R with alpha a reciprocal. The unit lead of F cannot be below4s. If the middle token is there, alpha<1; at r its exclusive contribution eta alpha cannot equal lambda (numerator divisibility), and at any other index its shifted H contribution is strictly less than lambda because H's earlier coefficient is <=lambda. Thus every occupied A index below4s requires a positive H coefficient, including all 3(e+1)>=6 positions. The cap4 fails. This proof uses the constant-one F condition; the remaining both-subunit cases are removed instead by the ideal test.

The retained binomial cases with eta<=lambda are only the budget1+2 single-constant rows and the eta=2/27 unit-binomial case with H support cap4. In the latter, at s,z,2s the H coefficients must all be positive fractional: for r=s, H_s=lambda-eta>0,H_z=lambda,H_2s=eta>0; for r>s, the first two inherit except a possible subtraction eta at z, and H_2s=lambda unless r=2s when it is lambda-eta. No other shifted positive term reaches these indices. Together with constant and later leading the support exceeds4. In the budget1+2 rows, the exact remaining H count is4,t1 (saturated two binomials) and F is a single binomial. The product of three reciprocal-constant binomials has at most eight raw terms. Six specified positive fractional prefix coefficients, a positive constant and a later leading unit require all eight terms at distinct positions. Thus the six nontrivial proper subset coefficients of the three constants must all equal1/9, impossible: the three singleton constant products would be1/9 but their pairwise products would be1/81.

**Remaining six states, final contradiction.** Apply these explicit tests to the gcd-filtered count rows; exactly two rows/4 actual constant pairs/6 ordered states remain:
```
1,1,1,6,1,5,2,8,3:
  (1,25/27): (e,D_F,D_H)=(1,2,12)
  (1,23/27): (1,2,12)
  (1,17/27): (1,2,12),(1,2,19),(1,2,20)
2,2,1,5,1,4,2,8,3:
  (1,8/27): (1,2,18).
```
All have eta>lambda, gamma=1, H support<=8. Full-prefix transfer forces z=3s/2 and H positive prefix exactly at 2t,3t,4t,5t,6t,7t where t=s/2. The leading cannot be below4s, since all such A coefficients are smaller than one. No other occupied A or B coefficient below4s is possible. The exact lattice recurrence from k=2 through8 gives:
```
k     cross     (i,j)
2       0       (1,676)
3       0       (1,676)
4     676       (1,598)
5    1352       (1,520)
6    1950       (1,451)
7    2470       (1,391)
8    2921       (0,420)
```
At9t every contributing pair has exponents between2t and7t, where all occupied positions have been pinned; nonlattice positions at >=8t cannot contribute. The cross is3312 and L(R-3*3312) is empty. This contradicts the full normalized coefficient equations for every remaining row.

**Endpoint and replay.** All arithmetic was bounded numerator equations, exact raw-count state filters, and finite coefficient-case proofs. The zeroed mode was already closed in §17.85 and there are no other modes in §17.80. Hence 26/2107 is completely excluded, reducing the symbolic budget39 list from twelve to eleven peak groups. The ordinary universal 40-term theorem stands; 41 terms is not yet proved. The common-numerator ideal condition is independently valid for every target in the positive first interval of any supplied normalized product.


17.91. Exact simultaneous coefficient digit-price automaton (24 December 2026).

**Overlap audit at 7455a0b974209f157e95cf835f78def466bf808c.** Checked THEORY.md, both indexes, canonical §§17.31,42,49,53,65,72–76,81,88–90, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). The earlier overlap-complement mass formula, exclusive quotient masks, common-numerator ideal, and single-index concave cross bound are prior. The strict new synthesis is a finite exact simultaneous digit-price algorithm for arbitrary rational first-interval coefficient pairs, with joint positive/support costs, and a two-index cross lower bound over the same linear constraint. It shrinks exact-count candidate states without assuming the pair costs are independently attainable by formula trees. No fixed numerical exponent evaluation.

**Finite automaton for two positive-constant factors.** Let F(0)=a,H(0)=b, with 0<a,b<=1 ternary rationals. At an early target lambda, their coefficients x,y in Z[1/3] intersect [0,1] obey bx+ay=lambda. Clear a common ternary denominator and write Ux+Vy=W with fixed positive integers U,V and W>=0. To compute all Pareto-minimal possible canonical digit-mass pairs of x,y, with their positivity flags and whether each equals one, use this automaton. Choose integer digits i,j in {0,1}; if i=1 (respectively j=1) forbid any positive subsequent digits of that variable. Start at remainder r0=W-Ui-Vj, rejecting if negative or >U(1-i)+V(1-j). Read paired ternary fractional digits alpha,beta in {0,1,2} most-significant first, update
```
r' = 3r-U alpha-V beta;
0 <= r' <= U(1-i)+V(1-j);
cost increment = (alpha,beta).
```
Track positivity flags p1,p2 (initialized to i,j and set whenever a positive digit is read). Accept on r=0 with no further nonzero digits. Start cost (i,j). The remainder simply equals the still-unfilled multiple of the target after the read prefix, scaled to the current digit position. A valid finite ternary pair has this bounded remainder at every step, and every accepting word yields a valid pair, including x=0 or1. The flags distinguish these endpoint cases exactly; finite digit expansions with integer part zero cannot equal one.

At each state (r,p1,p2) for a fixed i,j keep nondominated cost vectors, discarding componentwise larger costs (including duplicates). Given any fixed allowed raw positive token caps C1,C2, terminate the traversal when no new nondominated vector within the caps exists. This is a finite bounded graph (number of remainder states <=U+V+1, four positivity flags, finite cost rectangle); all possible coefficient costs below the caps are dominated by an accepted minimal cost with the same endpoint/positivity flags. Without pre-specified caps the Pareto minima are also finitely computable: cycles returning to the same complete state can be deleted without increasing either cost, so every minimal vector has a witness by a simple path. This resolves arbitrarily large denominators without choosing a fractional denominator cutoff. The common-numerator ideal is a cheap necessary prefilter but not a substitute for this nonnegative coefficient test.

**Joint repeated-target bound.** For e+1 occupied first-interval positions at target lambda, take e+1 independent copies of the accepted six-coordinate record (digit masses m1,m2, positivity p1,p2, unit flags i,j). Sum the masses and positivity counts; OR the unit flags. Retain componentwise minimal mass pairs for each fixed (positive counts, unit flags); this is a finite Minkowski-type dynamic program. Compare the final masses to the two exact raw *positive* counts D_F-t_F,D_H-t_H. If a child's unit flag is zero, reserve an extra raw token and an extra distinct support position for its monic leading term, since it is not among the counted coefficients. Also add one support for each positive constant. Compare these simultaneous support counts against the original row caps M1,M2. If no record fits, the state is impossible. The proof counts disjoint coefficient positions and uses only necessary independent pair feasibility; it does not assert that accepted vectors arise jointly from a formula.

**Two-position cross bound.** Under the same equation with x,y in [0,1], feasible x ranges over I=[max(0,(lambda-a)/b),min(1,lambda/b)] and y=(lambda-bx)/a. At the doubled exponent the forced cross xy is a concave quadratic in x, so its smallest possible value is the minimum at the two endpoints of I (recovering the earlier unit case). At a pair of distinct early target positions, the directed cross is x1 y2+x2 y1. It is separately affine in each free x, so its minimum is attained at one of the four endpoint pairs of I times I. For the first shifted coefficient s+z1, the only ordered early pairs are exactly two; compare this necessary cross minimum against its exact L-state coefficient. In particular, for two early units and constants a=2/3,b=7/9, the minimum is 2/3, strictly exceeding 5/9. This rejects the simultaneous near-unit shape without individual digit enumeration. More generally this bound works for arbitrary rational lambda, includes both exclusive endpoints when available, and is independent of unknown later cross contributions by positivity.

**Matched controls.** For every ordered pair of constants a,b from {1,1/3,1/9,2/3,2/9,4/9,5/9,7/9,8/9}, and lambda from {1,1/3,2/3,5/9}, compute the exact automaton options under masses<=8. Independently enumerate x on the 3^-7 grid in [0,1], solve y exactly on that grid by the cleared integer equation, and Pareto-delete within the same four flags. All 324 resulting option lists agree. This is a finite independent control, not the proof of denominator-unrestricted completeness. For example a=1,b=16/27,lambda=1, the Pareto pairs by endpoint/positivity flags are (0,1;0,1;0,1), (1,3;1,1;1,0), (1,5;1,1;0,0), (3,3;1,1;0,0). At a=2/3,b=4/9,lambda=1 the option list is empty, as the common-numerator ideal predicts.

**Budget39 state replay.** Start from §17.90's gcd-filtered exact count states, omit its closed 26/2107 group. For each actual constant pair, digit-automaton caps are the largest D1-t1,D2-t2 in its existing state list; compute the repeated-target DP through the largest allowed e+1. Apply the diagonal cross inequality at A2s and, whenever e>=1, the two-position cross at A_(s+z1) using the exact count-two L state. Compare the early raw costs and support including leading reserve as above against each original ordered state. The following positive-chain inventory gives rows, pairs, remaining (e,D1,D2) states:
```
20,223      94  253 10945
26,191      21  101  2608
23,151     115  528  5810
10,233      10   24   963
11,232      46  105  1440
17,209      15   44   211
22,155      64  294  2440
2,241       13   22   246
5,223       14   34   212
8,227       21   61   249
```
The screen does not apply independent later lattice or binomial exclusions to these counts; 80/241 and outer-product states remain separate. It removes 349 ordered states in these ten peaks, counting differences from the §17.90 table. No full peak exclusion is asserted from the new digit DP alone. Eleven groups remain, universal 40 terms is proved, 41 terms remains open. The finite digit-pair automaton is reusable in any declared positive coefficient grammar with exact base-three tokens; other radices admit the analogous remainder rule but the ordinary complexity interpretation must be proved separately.


17.92. Flattened constant-prime obstruction and inherited-profile root descent close 17/209 (24 December 2026).

**Overlap audit at 58adb873265158873e776ed495cd3fc50ae178e6.** Checked THEORY.md, both topical indexes, canonical §§17.31,49,53,54,56,61,63,65,72–79,81,85–91, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7), structural-divisibility map (655bf4ce). Prior work contains nested exclusive numerator masks, exact two-token factor conditions, count-specific backtracking, first-fractional rigidity and paired digit-price/cross tests. The strict new synthesis is the ideal of all constant co-products in a flattened product (even when all supports overlap), together with a profile-preserving root descent using the enlarged-budget exact-count inventory. It closes the entire 17/209 peak at x<=8. No fixed numerical exponent solving.

**Flattened constant-numerator ideal.** Let Q=product_(i=1)^m F_i with positive normalized constants c_i=A_i/3^d_i and no positive exponents below s. At a coefficient in [s,2s),
```
Q_r = sum_i (product_(j!=i) c_j) (F_i)_r.
```
Hence the reduced numerator of Q_r is divisible by G=gcd_i(product_(j!=i) A_j). Equivalently for every prime p!=3,
```
v_p(G)=sum_i v_p(A_i) - max_i v_p(A_i).
```
This follows in Z[1/3] from the ideal generated by the co-products; unlike the earlier exclusive rule it needs no assumption that any positive position is exclusive to one factor. In particular, if two factors anywhere in a flattened product have even reduced constant numerators, no early coefficient can equal one, regardless of the other factors. The same applies to any prime shared by at least two factors. It is the exact common-divisor obstruction generated by the linear coefficient equation, not a sufficiency claim for nonnegative realization. In a root trace it applies to genuine product descendants even if some other product factors have small constants or arbitrary internal structure; it does not flatten across constant-addition nodes without preserving the actual polynomial.

**Inherited-profile recursion.** For the present peak the first states are (9,18),(7,14). Every early A coefficient is one, A2s=7/9, first shifted coefficient5/9, every s+z positive fractional, A3s=(4-2m)/9 for m=0,1,2 and A4s<1 (as in §17.65, the coefficient-one cross cap is102, iJ+jI=252 and the lattice fourth base exceeds102). The exact first-interval signatures and §17.91 screen have only e=1 or2 (15 rows,44 pairs,211 ordered count states). For e=1 the required positive profile has at least 11 raw tokens (two early units, A2 mass3, shifted mass3, A3 mass>=2, and a separate later leading); for e=2 use the conservative lower mass9 (three early units, A2 mass3, two shifted terms, leading). These same profiles, including the fractional/absent A3,A4 and upper bound at 2s+z, are preserved by removing a unit binomial factor: its shift cannot be early, 2s, 3s or s+z by the prior binomial position lemma, so all counted coefficients are inherited, and a forbidden unit at an omitted high position would also occur positively in A. A saturated unit-constant child is a product of unit binomials and can be removed successively. Outer constant addition preserves the positive profile too.

Implement the following necessary recursive test on a normalized positive-degree child state (b,D,t,c) carrying this inherited profile and e=1 or2. Reject if D-t below the inherited mass w=11 or9. At positive c, require §17.90's exact-count P(b,D,t,c;1)>=e+1 and a possible exact E-state. Enumerate **all** its compatible unused, addition and product root traces, not just maximizing traces. For unused/addition call the same test on the retained child (subtracting count and budget exactly). At c=0 shift first exponent to zero; constant one and first fractional mass3 at 2s invoke §17.89's above-half obstruction. Thus if b<=4 require D<=2^(b-1) (larger b left conservatively allowed). At a product check the joint P bound for e+1 units, the paired coefficient digit automaton with leading reserve, and the diagonal and distinct-index cross minima against 7/9 and5/9. Reject any binomial of strictly subunit constant, since one of at least two early units lies outside its sole positive position and cannot be supplied by the opposite factor times that subunit constant. For a unit binomial or saturated unit-constant child peel it and apply the inherited-profile test to the other. Leave all other product cases conservative. Budget decreases in each recursive call; the coefficient constraints above justify every exclusion independently of the unknown actual exponents. In the initial A-positive-chain rows apply the same peeling test to actual unit-binomial or saturated unit-constant factors (leave nonbinomial cases conservative).

The resulting exhaustive necessary census has seven rows, 15 actual constant pairs and 38 ordered states; all have e=1. The full row and count inventory is:
```
1,1,1,6,1,4,2,16,4   (1,8/27): D_F,D_H=(2,27)
1,1,2,5,1,4,4,8,2    (1,16/27),(1,14/27): (3,D), D=6,7,8,9,10
                     (1,8/27): (3,D), D=6,12,18
1,1,2,5,1,6,4,4,1    (1,14/27): (3,12)
1,1,3,4,1,4,8,4,3    (1,8/27): (D,9), D=4,5,6
2,2,2,4,1,3,4,4,1    (1,5/9),(1,13/27),(1,11/27): (3,D), D=5,6,7,8
                     (1,7/27),(1,5/27): (3,5)
3,3,2,3,1,2,4,4,1    (1,4/9),(1,10/27): (3,5),(3,6)
4,4,2,2,1,1,4,4,1    (1,1/3): (3,4); (1/3,1): (4,3).
```
Replaying this recursion visited 161 distinct inherited-profile states. This is a necessary count-state screen, not a statement of feasibility for any row.

**Flattened-prime eliminations.** The exact count/constant root partitions show that (b,D,t,c)=(4,9,4,8/27) must be a product of two budget2, raw-count2 binomials of actual constants2/3 and4/9 in either order. Thus the fourth row fails by the flattened even-numerator rule even with its other child of constant one. Similarly for c=8/27,t4:
* (5,12) splits into (2,3,2,c1)*(3,4,2,c2), c1,c2=2/3,4/9 in either order;
* (5,18) splits into unit binomial times the preceding (4,9) state, or (2,3,2,c1)*(3,6,2,c2);
* (6,27) splits into a constant-one (2,3,1) child times (4,9,4,8/27), or (2,3,2,c1)*(4,9,2,c2).
All product children are nonconstant. These are all roots (verify exact J and inverse-carry constant partitions; no compatible addition/unused root except those already specified for subsidiary states). Every such root exposes two factors with even numerator in the full A-positive product. Thus the first row and those count12,18 states of the second row fail as well. This conclusion is stronger than merely requiring two simultaneous positive supports.

**Trinomial mass exclusion for every other row.** Orient the unit-constant budget-two raw-count3 child as F=1+alpha X^r+X^R, alpha a reciprocal power and r<R; H has eta in (0,16/27] in all remaining cases. Its positive raw cap D_H-t_H is <=6. (The residue eta8/27,D_H=6 has cap2; the larger counts were eliminated above.) There are two early units at s,z. If the leading unit of F is early, it can only be at z. If r=s, then H_s=1-eta alpha,H_z=1-eta and their directed contribution at s+z is 1+alpha(1-2eta)>=min(1,2-2eta)>=22/27>5/9. If r is not s then H_s=1, also impossible. If the little token is early, it therefore has alpha<1, and indeed its cross with the other early H unit implies alpha<=1/3. At that position H=1-eta alpha. For every listed eta the exact complement formula of §17.53 gives canonical mass >=4 (use denominator exponent of alpha at least one; all listed numerator complements have ternary mass>=2). At the other early position H has a unit. The leading exponent R cannot be2s, since that would put coefficient at least H_s>=1-(16/27)/3=65/81 at3s, larger than A3<=4/9. Hence H_2s=A2s-alpha H_(2s-r) is in [4/9,7/9], fractional mass>=2, with its separate later monic leading. Total positive H raw mass >=4+1+2+1=8>6.

If F has no early positive index H inherits the two early units. Its leading cannot be2s or s+z: either would force a unit at 3s or2s+z, respectively, already forbidden. At 2s and s+z, therefore, the only possible contribution from F other than H's coefficient is eta times the little token. If that token has coefficient one the same position prohibition applies, so its contribution is at most eta/3. H_2s>=7/9-16/81=47/81, H_(s+z)>=5/9-16/81=29/81. Both lie strictly between1/3 and1, so each canonical mass is at least two. Along with the two inherited unit positions and distinct later leading, H needs >=2+2+2+1=7 positive raw tokens, again exceeding6. This also covers the final reversed constant orientation in the list. No remaining row is feasible.

**Endpoint.** The zeroed and outer-product modes of 17/209 were already absent. All its enlarged-budget positive-chain modes are now closed, reducing the symbolic budget39 list from eleven to ten peak groups. The universal 40-term theorem remains established, 41 terms open. The co-product ideal rule is a general prime-resource obstruction for normalized arithmetic products and may be used beyond the three-token examples; no transfer to arbitrary weighted expression costs without corresponding hypotheses is asserted.


17.93. Zero-fourth inherited-profile descent closes 8/227, including outer modes (24 December 2026).

**Overlap audit at 23d4dd7ddf891cbd50f69a44371a2dbc5ce11469.** Checked THEORY.md, both indexes, canonical §§17.31,49,53,54,58,63,65–67,72–79,81,85–92, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked residue windows (1432b8b7). Prior §17.66 proves the smaller budget's binomial and outer-product exclusions, and §17.92 establishes the general inherited-profile descent with two early units. The strict refinement extends the root descent to the single-early-unit case using an exact zero fourth coefficient, and handles the new budget-two nonbinomial states and newly available outer split. This closes the entire enlarged-budget group. No fixed numerical exponent solving.

**Single-unit profile with a zero fourth coefficient.** For (3,5;8,227), first/second states (9,18),(7,14) give A_s=1,A2s=7/9. At e=0, A3s=5/9,A4s=0 by §17.66; the absence of off-lattice terms in (s,2s) makes these lattice equations exact through4s. The positive profile then needs raw mass >=1+3+3+1=8 (including distinct later leading). For e=1 use w=10: two early units, A2 mass3, shifted A_(s+z)=5/9 mass3, A3 at least1/3 or5/9 of mass>=1, and later leading. Exact residual §17.91 states have only e=0,1. All positive-chain actual constant products are <=8/27.

The inherited-profile recursion of §17.92 applies with two changes. At e=0 use only the diagonal cross bound, not a distinct early-pair minimum, and treat a subunit binomial X^r+gamma by its exact quotient rather than rejecting it for two early units. In the e=0 case gamma<1 forces r=s, and A4=0 forces H3=H4=0 in the lattice quotient. As §17.66 derives, its opposite constant eta must satisfy
```
eta = 1-7 gamma/9+5 gamma^2/9.
```
Require this exact identity and otherwise reject; if it holds leave the case conservative. A unit binomial at r=s would require eta=7/9 by matching H1,H2,H3 and using A4=0, impossible because the actual constant of the positive-chain product is <=8/27. At r>s the shift is at least2s; r=2s or3s would force a unit at3s or4s, impossible. Thus H inherits s,2s,3s exactly and also has A4=0 by positivity. This justifies peeling every unit binomial, including the factors of a saturated unit-constant child. Constant additions decrease the actual constant, preserving all positive coefficients and the upper bound8/27, so all these arguments remain valid through recursive root descent. For e=1 the earlier two-unit binomial restrictions preserve the counted positive profile and A4<1. A zeroed child after shifting has constant1 and first fractional coefficient7/9 (mass3), so at b<=4 impose D<=2^(b-1) by §17.89. Use w=8 or10, exact P/E states, repeated-target digit-price/support with leading reserve, and all compatible root traces as in §17.92; leave other root shapes conservative. In the single-unit case the exact quadratic binomial condition is tested at all recursive and initial product nodes.

**Exact residual positive-chain inventory.** Starting with §17.91's 21 rows/61 constant pairs/249 ordered states, the above recursion visits 91 inherited-profile memo states and leaves only:
```
row b,k0,x,y,h,l,M1,M2,eCap   constants (a,b) and (e,D_F,D_H)
1,1,2,4,1,3,4,4,1:
 (1,7/27),(1,5/27)   (0,3,5),(1,3,5),(0,3,6),(0,3,7),(0,3,8)
 (1/3,7/9)          (0,D,B), D=3,4; B=6,7,8
2,2,2,3,1,2,4,4,1:
 (1,2/9),(1,4/27),(1,2/27)  (0,3,B), B=4,5,6
3,3,2,2,1,1,4,4,1:
 (1,1/9),(1,1/27)   (0,3,3),(0,3,4)
 reversed constants  (0,3,3),(0,4,3).
```
These are 3 rows,10 actual pairs,33 ordered states; inherited-profile pruning alone does not claim realizability.

**Unit-constant trinomial obstruction.** Except for (a,b)=(1/3,7/9), orient the residual unit-constant b2,D3 factor as F=1+alpha X^r+X^R with alpha reciprocal, r<R, and H(0)=eta<=7/27, support<=4. At e=1 the actual H raw positive cap is only2. Both early units require positive H coefficients >=1-eta>=20/27; with only one raw token available per occupied position, both H coefficients must equal one. Therefore F is absent at every early position and H has no additional positive coefficient. A2s can then be at most eta F2s<=eta<7/9, contradiction.

Now e=0. If r>s, no intermediate occupied positions imply r>=2s, and H_s=1. For r=2s, A4=0 forces H2s=0 via the positive cross alpha H2s. Then A2s<=eta alpha<=eta (R>r), contradiction. For r>2s, H2s=7/9. No F positive exponent can be3s because its cross with H_s would violate A4=0. Thus H3s=5/9 too. Three positive positions including the fractional last one and a distinct later leading, together with H's positive constant, exceed support4.

If r=s then H_s=1-eta alpha>=20/27 and A4=0 implies H3s=0. The lead R cannot be2s (A3 would be >=H_s>5/9) or3s (A4 would be positive). So A3s=alpha H2s=5/9. Because H2s<=1, alpha>=5/9 forces alpha=1. Then H2s=5/9,H_s=1-eta, and A2s=14/9-eta>7/9. This is a contradiction. The proof uses only the fixed prefix and small opposite constant, not any inner H shape.

**Remaining (1/3,7/9) pair.** Its e=0 states have F of budget2,const1/3,t1,D3 or4 and H const7/9. The first coefficient equation gives F_s>=6/7. At D3 a strictly fractional F_s must be a single reciprocal token (a distinct leading unit is required), hence F_s=1. At D4 the saturated form is two binomials with constants1 and1/3; the first coefficient can be1,1/3, or an inadmissible collision above one. Thus again F_s=1 and H_s=2/3. Matching A2s gives remaining amount1/9=(7/9)F2s+(1/3)H2s. At D3 any positive F2s is a unit since the first positive coefficient equals one and its only other term is the lead. At D4 possible positive coefficients are at least1/3; any would contribute >1/9. Thus F2s=0,H2s=1/3. Now A4=0 forces H3s=F3s=0 by the positive first coefficients of the other factor. Consequently A3s=F_s H2s+F2s H_s=1/3 instead of5/9. All 33 residual positive-chain states are excluded.

**Outer product at enlarged budget7.** The original §17.80 outer enumeration has 34 ordered rows, with constant pairs (1/3,8/9) or (2/3,4/9) and their swaps. The latter has shared even numerators and is immediately excluded by §17.90's ideal condition on the first unit, regardless of larger child budgets. For (1/3,8/9), the constant1/3 child has budget<=3; when its budget<=2, §17.66's proof needs no upper bound on the other child and still applies. The only new case has budgets3+4 and second constant8/9 raw count4 (verify the two listed outer rows and swaps; first t=1 or3). The budget4, raw-constant4, actual-constant8/9 child has raw D<=5: D9 requires Type III constant numerator8=2*4, whose minimum denominator exponent is3, not2 (recall §17.63 and complete J slice {5,9}). Hence it is a binomial. At the first occupied exponent s this child's coefficient is zero or one. In the first case the coefficient-one equation forces the opposite coefficient9/8, exceeding one; in the second it forces3/4, not a ternary rational. Thus every outer-product orientation fails.

**Endpoint.** The zeroed mode was already excluded in §17.81. The positive-chain and outer-product arguments above close the whole (3,5;8,227) group at x<=7. Nine peak groups remain toward symbolic budget39. The universal 40-term theorem stands, 41 terms open. The zero-fourth profile and the small-opposite-constant trinomial test are reusable positive-coefficient root obstructions that do not rely on numerical exponent sampling.


17.94. Small shifted-coefficient inheritance closes 5/223 at budget39 (24 December 2026).

**Overlap audit at bb63f47aaa09f7cd9822c0b932af863ae87991a8.** Checked THEORY.md, both indexes, canonical §§17.31,49,53–56,61,63–64,68,72–79,81,85–93, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). The smaller-budget 5/223 proof (§17.64), exact inherited-profile root descent (§17.92), paired digit-price automaton and first-fractional obstruction are prior. This is a strict extension using the very small shifted coefficient 1/9 to forbid every early term of a low-budget unit-constant factor, and the fractional mass of its inherited second/third coefficients to close the remaining nested product states. No fixed exponent numerical solving.

**Required positive profile.** First/second L states (9,36),(5,20) give unit coefficients at s and every intermediate z, A2s=5/9 and every s+z has ordered count2, state(1,4), coefficient1/9. Higher counts fail. Third states are (4,43) when m=0 or(0,27) when m=1, hence A3s in {4/9,0}. A4s<1 because the second self-cross IJ=100 exceeds the coefficient-one cap60; A_(2s+z)<1 because the directed cross iJ+jI=360 exceeds60. This is true regardless of whether additional nonlattice terms occur. There are only e>=1 passing signatures. The minimum positive mass counting the early units, 2s, every s+z, and later monic leading is w=2e+5. Unit binomial removal preserves these coefficients, and A3s exactly (its shift cannot be early,2s,3s or s+z). It preserves the strict upper bounds at4s and2s+z by positivity. Outer constant additions also preserve these facts. Thus the inherited-profile recursion §17.92 applies with mass w, diagonal cross cap5/9, distinct-early cross cap1/9 instead of7/9,5/9. Use the same exact count-conditioned P/E, paired coefficient digit-price and leading-reserve test, and all actual root traces. The zeroed child shifted to constant one has a first fractional coefficient5/9 of mass3; at b<=4 require D<=2^(b-1) by §17.89. This is the earlier first-fractional obstruction used as a necessary terminal screen, not a claim of realization.

**Exact residual census.** From §17.91's 14 positive-chain rows,34 actual pairs and212 ordered states, the inherited-profile recursion visits 131 memo states and leaves eight rows,18 actual pairs,66 states. The following lists the full necessary residual inventory, with every listed pair using the displayed (e,D_F,D_H) states:
```
1,1,1,5,1,2,2,16,7  (1,4/27),(1,2/27):
 (1,2,10),(1,2,12),(1,2,13),(1,2,15)
1,1,2,3,1,2,4,4,1   (1,4/27),(1,2/27): (1,3,4)
1,1,2,4,1,2,4,8,3   (1,4/27),(1,2/27):
 (1,3,4),(1,3,5),(2,3,5),(1,3,6),(2,3,6),(3,3,6),(1,3,7),(1,3,8)
1,1,3,3,1,2,8,4,3   (1,4/27),(1,2/27): (1,D,4), D=3,4,5,6
1,1,3,3,2,1,4,8,3   reversed pairs and counts of preceding row
2,1,2,3,1,2,4,4,1   (1,4/27),(1,2/27): (1,3,4)
2,2,1,4,1,1,2,16,7  (1,1/9),(1,1/27): (1,2,9),(1,2,12)
2,2,2,3,1,1,4,8,3   (1,1/9),(1,1/27):
 (1,3,4),(2,3,4),(1,3,5),(2,3,5),(3,3,5),(1,3,6);
 reversed constants (1/9,1),(1/27,1): (1,3,4),(1,3,5),(1,3,6).
```
The row tuples are b,k0,x,y,h,l,M1,M2,eCap. No new numerical exponent evaluation or support-gap search was used.

**General small shifted-coefficient trinomial lemma.** Suppose a supplied positive normalized product with the required profile above factors as F H with F=1+alpha X^r+X^R, alpha reciprocal, r<R, and H(0)=eta in {4/27,2/27,1/9,1/27}. Then H needs at least seven positive raw tokens. At any early unit H's coefficient is >=1-eta>2/3. The unit lead of F cannot be early, since its cross with another early H coefficient at s+z would exceed1/9: if R=s then r<s impossible, and if R=z, it crosses with H_s; for any later z the same argument holds at the corresponding s+z. If its little token is early, the other early H unit has F contribution zero (leading term already excluded). Its directed cross forces alpha<=1/9, using H_s or H_z=1 at a distinct early position. The overlapping H coefficient 1-eta alpha has canonical mass at least eight by §17.53 (for eta1/9, complementary mass4 plus 2*2=4; all other listed values have larger complementary mass, and deeper alpha only increases it). This alone exceeds a cap6, and already proves the stated bound.

Otherwise F has no early positive index; H inherits all e+1>=2 units. The unit lead of F cannot be2s or any s+z because it would force a unit at3s or2s+z; it also cannot be3s because A4<1. Consequently H2s>=5/9-eta/3>1/3 (if the little term at2s equals one it too is prohibited), and H_(s+z1)>=1/9-eta/3>0, both fractional. No positive-positive cross can occur at those indices since F has no index below2s. If r!=2s, H2s=5/9 of mass3, so including the early units, at least one shifted token and a separate later leading gives mass>=2+3+1+1=7. If r=2s, A3s>=alpha H_s=alpha>0 forces A3s=4/9 and alpha<=1/3. H3s=4/9-alpha is strictly positive fractional (lead at3s prohibited), with mass>=1. H2s has mass>=2 since it is strictly between1/3 and1. The first shifted H term inherits1/9. Thus mass>=2+2+1+1+1=7 again. This lemma depends only on the partial profile, so it applies inside the inherited-profile root descent as well as at the top.

A companion easy bound applies when F is any unit-constant child and H has the same small eta and positive raw cap2. Every early unit needs H coefficient>2/3, hence at least two positive positions; with at most two raw positive tokens each coefficient must be one, and F is absent early. Then H has no other positive term and A2s<=eta, contradiction. This excludes the two symmetric unit-budget-three rows and all reversed orientations in the last row. Every other nonbinomial row has unit F of budget-two D3, opposite H positive cap<=6, and so is excluded by the small shifted-coefficient trinomial lemma.

**The two remaining binomial row families.** Peel the external unit binomial, preserving the profile. For H b5,t2,eta in {4/27,2/27}, its exact remaining counts D=10,12,13,15 are e=1 only. The inherited-profile traces give:
```
D10 -> one-token constant addition over (4,9,1,c')
D13 -> one-token constant addition over (4,12,1,c')
D12 -> (2,3,1,1) * (3,4,2,eta)
D15 -> (2,3,1,1) * (3,5,2,eta)
```
where c'=1/9 or1/27 for eta4/27, and only1/27 for eta2/27. The two product routes contain a unit budget-two D3 trinomial and opposite positive raw cap2 or3, so fail by the same lemma. The additions reduce to the other binomial row family's retained states b4,t1,D9 or12 with constant1/9 or1/27. Their complete retained root traces are D9=(2,3,1,1)*(2,3,1,c') and D12=(2,3,1,1)*(2,4,1,c') in either order. Once more the unit-count3 trinomial has opposite positive cap2 or3 and is impossible by the lemma. This exhausts the actual root transitions that passed the recursive profile test. The test recomputes both orientations and all inverse-carry partitions exactly; nothing relies on an upper-only raw-count list.

**Endpoint.** The zeroed mode was closed by §17.85; no outer or spine survives §17.80. The positive-chain case now closes at x<=7, reducing budget39 from nine to eight peak groups. Universal 40 terms remains established and 41 terms remains open. The small shifted-coefficient mass lemma is valid for every supplied normalized profile satisfying its explicit hypotheses.


17.95. Reciprocal-smallness and first-fractional rigidity close 2/241 at budget39 (24 December 2026).

**Overlap audit at c9295572000186b985701b6aaa1153afdf343caa.** Checked THEORY.md, both indexes, canonical §§17.31,49,53,55,61–64,68,72–79,81,85–94, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). Section 17.61 supplies the earlier reciprocal-smallness saturation lemma, §17.89 first-fractional count bound, §§17.92–94 inherited-profile descent and small shifted-coefficient unit-trinomial arguments. The strict refinement here combines them with a new constant-1/27 high-count two-unit obstruction at budget four, giving a complete enlarged-budget exclusion. No fixed numerical exponent solving.

**Inherited positive profile.** The first and second states (9,9),(8,8) give all early occupied coefficients one and A2s=8/9. The state at any s+z_j has ordered count n between2 and j+1, coefficient (9-n)/9 for n<=9 (zero at9), no state above9. Third states are (7-m,34-m), m<=7. The coefficient-one cross capacity6 is smaller than iJ+jI=144 and IJ=64. Thus A3,A4 and every s+z are strictly below one, and A_(2s+z)<1. Unit-binomial peeling preserves the early units, 2s, all s+z and 3s by the earlier position obstruction: the shift cannot be an early position, 2s, 3s, or s+z, since each would create a forbidden unit in the original prefix. The upper bounds at later positions pass to the positive factor by positivity. Constant addition removal preserves the positive profile too.

Exact e=0 fails. For 1<=e<=3, count e+1 early unit tokens, A2 mass4, first shifted coefficient7/9 mass3 and each further shifted coefficient mass>=2 (n<=4), A3 mass>=2 (m<=e<=3), and distinct later leading unit. The total is >=3e+9. For e>=4 the first four shifted positions have mass at least3,2,2,2, so early units, A2, those shifts and a distinct leading token give >=e+15, regardless of later zero coefficients. Apply the inherited-profile recursion of §17.92 with these w(e), diagonal cross cap8/9 and first distinct-index cross cap7/9, exact count-conditioned P/E and paired digit-cost/leading reserve. At a zeroed child shifted to constant one the first fractional coefficient is8/9 of mass4: for b<=4 use D<=2^(b-1), and for b=5 use D<=13 by §17.89. Leave larger terminal budgets conservative. As before reject strictly subunit binomials at two early units and peel unit binomial or saturated unit-constant factors. This gives an exhaustive necessary profile screen, not a joint realizability claim.

**Census and trace reduction.** Starting from §17.91's 13 rows/22 constants/246 ordered states, this recursive screen visits 124 memo states and retains six rows,10 actual constant pairs,87 ordered states. The row tuple is b,k0,x,y,h,l,M1,M2,eCap:
```
1,1,1,5,1,1,2,32,15    (1,1/27)
1,1,2,3,1,1,4,8,3      (1,1/27),(1/27,1)
1,1,2,4,1,1,4,16,7     (1,1/27),(1/27,1)
1,1,2,4,1,3,4,4,1      (1/27,1)
1,1,3,3,1,1,8,8,3      (1,1/27),(1/27,1)
2,1,2,3,1,1,4,8,3      (1,1/27),(1/27,1)
```
For every row other than the first, one of the following descriptions holds in every retained ordered count state: either the subunit child has budget<=3, or the unit child is a budget-two trinomial D3 and the subunit child has budget4,t1,D<=12. To verify the latter, in row3's (1,1/27) orientation only F D3 remains paired with subunit budget4; its largest opposite count12 occurs at e=1. The reversed orientation has subunit budget2. Row4 has subunit budget2, and rows2,5,6 have subunit budget<=3. The first row consists only of a unit binomial times H of budget5,t1,c=1/27, with (e,D_H)=(1,15),(1,16),(1,18),(2,18),(1,20),(1,24). After peeling, all surviving exact root traces of H separate a constant-one factor and a 1/27 factor of budget2 or3:
```
D15: budgets2+3, counts3*5;
D16: budgets3(unit)+2(subunit), counts4*4;
D18: budgets2+3, counts3*6 (e2 only unit budget2);
D20: budgets3(unit)+2(subunit), counts5*4;
D24: budgets2+3, counts3*8 or counts4*6 with small-constant side budget<=3.
```
Both compatible constant orientations in each root are retained; unused/addition and peelable root traces with impossible inherited profiles are already removed by the exact descent, not by a raw upper-count guess.

**Small-constant child of budget at most three.** For any product F H with F(0)=1,H(0)=1/27, prescribed early units and A2s=8/9, suppose H budget<=3. At each early index H_r=1-(1/27)F_r>=26/27. If there is overlap, H_r<1 and its canonical mass is at least six; another early H position and a constant token require D_H>=8. The only possible such count at budget3 is saturation, a product of three reciprocal-constant binomials. At a first-interval coefficient their at most three labeled positive contributions cannot supply canonical mass six. Hence no early overlap. H then inherits at least two early units, and H2s=8/9-(1/27)F2s>=23/27 is fractional of mass at least four (a strictly fractional ternary coefficient with mass<=3 is at most7/9). A separate later leading and the constant give total D_H>=2+4+1+1=8, again saturation. But a saturated small-constant formula at budget3 cannot have two distinct early units by §17.61 (early unit packing). This contradiction handles arbitrary unit-constant F, not only binomials, and applies inside the first row's product traces. It therefore closes all first-row states and every remaining row with small-constant child budget<=3.

**Bounded high-count subunit block with two early units (new lemma).** Let H of budget4, raw count12, actual constant eta=1/27, have first positive coefficient one and at least two distinct early units. By §17.63 it consists of one shifted K_2 block gamma+X^r(X^d+delta) and two ordinary reciprocal-constant binomials, all constants powers of three and product eta. At an early coefficient only one factor's positive positions may contribute.
* If at least two factor constants are strictly subunit, each early factor contribution is at most1/3 (product of opposite constants times a coefficient<=1). Reaching one requires all three factors in that position; the two ordinary binomials cannot each occupy two distinct early positions.
* If the only subunit constant is on an ordinary binomial, at any other early position that binomial is absent and the other two contributions total at most2 eta<1. Again two units are impossible.
* Hence the subunit constant is gamma=eta on the shifted block, outside binomials unit. The earliest positive coefficient can be one only when r is strictly before either outside degree and delta=1. If an outside degree precedes r, its earliest contributions are eta or2eta, too small; at a tie with r, delta<1 gives at most1/3+2eta<1, while delta=1 gives a forbidden excess. Thus the entire positive shifted block product is integral. The outside unit-binomial product has coefficients<=1, because its shifted monic copy occurs in H with positive weights. Every strictly fractional positive coefficient of H must therefore be exactly eta; collisions with integral positive terms would exceed one.
This is a strict extension of the saturation-only bound for small constants; it controls fractional coefficient values in the high count12 shape. It depends on two early units and the first coefficient being a unit, not every polynomial of the same cost.

**Final trinomial states.** In the remaining row let F=1+alpha X^r+X^R with alpha reciprocal, H(0)=eta=1/27, H budget4,t1,D<=12. Every early H coefficient is >=26/27. The unit lead of F cannot be early: a directed cross with another early H coefficient would exceed every shifted A_(s+z) (at most7/9). If its little token is early, alpha<1 and hence <=1/3. Its overlap forces H_r>=80/81 and <1, mass at least eight. At least one other early H coefficient is a unit (the lead is not early and F only has the one such term). The lead R cannot be2s since then A3>=H_s>=80/81>7/9, whereas A3<=7/9. Thus H2s=8/9-alpha H_(2s-r)>=5/9 is fractional mass>=2. Along with a separate later leading, H requires >=8+1+2+1=12 positive raw tokens, exceeding cap11. So no early overlap occurs.

Then H inherits all early units. The unit lead of F cannot be at2s or any s+z by the same positive cross restriction, so at 2s and the first shifted index the only possible additional coefficient is eta times the little token, at most eta/3 (alpha=1 at these positions would be the same prohibited unit). H2s>=8/9-1/81>7/9, fractional mass>=4. H_(s+z1)>=7/9-1/81>2/3, fractional mass>=3. No positive-positive contribution from F reaches them since F is absent below2s. At e>=2 the second shifted coefficient is positive with A value>=6/9, so H inherits a positive fractional coefficient there too (subtract at most eta/3). The raw positive total then is at least3+4+3+1+1=12, impossible. For e=1 it is at least2+4+3+1=10, requiring D_H>=11. The exact retained states have D_H<=12, and budget4 positive constant1/27 has no D11 by the above-half spectrum. Thus D_H=12. It has two early units including the first positive coefficient one, and the new high-count lemma says that every fractional positive coefficient of H equals1/27. Its required H2s>7/9 contradicts this. This exhausts every residual count state.

**Endpoint.** The zeroed mode of 2/241 was already closed by §17.89, and no outer or spine mode survived. All 87 exact residual states are eliminated, reducing budget39 to seven peak groups. Universal 40 terms remains established; 41 terms open. The reciprocal-smallness lemma covers arbitrary positive normalized unit-constant partners in its declared budget/constant setting, a useful prime/cost interface without any fixed-exponent test.


17.96. Budget-six first-fractional cap and enlarged 10/233 positive-chain exclusion (24 December 2026).

**Overlap audit at 1a8ba5ee7287ede9cde9850ab02bd2e0c12f565f.** Checked THEORY.md, both indexes, canonical §§17.31,49,53,61–65,68,72–81,85–95, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). Prior §17.89 gives budget-five first-fractional rigidity; §17.87 gives small-constant high-count packing; §§17.92–95 prove inherited-profile descent and bounded trinomial obstructions. This strict extension improves the first-fractional count at budget six and excludes all enlarged 10/233 positive chains, leaving a smaller exact zeroed family. No fixed numerical exponent solving.

**Budget-six first-fractional theorem.** For normalized constant-one formula budget<=6 whose earliest fractional coefficient has canonical ternary mass>=4, D<=24, and D cannot be22. Above-half counts fail by §17.89. The complete potentially compatible exact raw-constant states (D,t) for 25<=D<=32 are
```
(25,1),(25,3),(26,1),(26,3),(27,1),(28,1),(28,3),(30,1),(32,1),(32,3).
```
All are excluded by the following finite root classification (retain all exact compatible raw counts and actual constant partitions, as in §17.88). Multiplication by an integral constant-one polynomial preserves the earliest fractional coefficient by §17.89.

* D28 or32 in either constant-count state: the exact roots either peel unit binomials/saturated integral factors leaving a constant-one b5,D14 or16 state (or the corresponding already-classified subsidiary b4,D7 or8 and b3,D4), or are unused saturated integral factors. They have first fractional mass<=3 by §17.89's full inventory. In D32,t1 the b3,D4 with b3,D8 product is included here since the D8 factor is integral.
* D30,t1: either peel unit binomial leaving b5,D15, or products b2,D3 with b4,D10, or b3,D5 with b3,D6. These are a K_2 and a K_3 with unit binomial factors; the earliest nonintegral block coefficients are single reciprocal powers, whose sum, at most two, cannot reach one. First fractional mass<=2.
* D27,t1: b2,D3 times b4,D9 is K_2 times K_4 or three K_2 blocks. The only way three earliest nonintegral block starts can be hidden by a carry to one is if all three start at the same r and each little coefficient is1/3. Before2r all subsequent contributions, if any, are integral leading block terms (integer collisions above one invalid). At2r the three pairs of little terms contribute1/3; an integral leading contribution there would exceed one and is impossible. Thus the first fractional coefficient in this hidden case is1/3, otherwise it has mass<=3 at the first nonintegral block start. The two-block case has mass<=2.
* D25,t1: either adding the unit constant to a shifted b5,D24 child or a product of two K_3 blocks. In the addition case the shifted child's positive constant is either one (then its first fractional mass<=2) or a Type I/II constant of mass<=2 by §17.63 at count24. D26,t1 peels a unit binomial over b5,D13,t1 constant-one, which adds its constant to a shifted b4,D12; exactly the same reasoning applies. D22,t1 similarly peels unit binomial over b5,D11,t1, addition over shifted b4,D10.
* For D25,t3 the only root adds one reciprocal token to b5,D24,t2,c=2/3. D26,t3 peels a unit binomial over b5,D13,t3, which adds one token to b4,D12,t2,c=2/3. At D24,b5 or D12,b4 that subunit child must be an unshifted K_2 times unit binomials; its positive coefficients are integral or2/3, since any external subunit constant would be <=1/3 and make its product constant too small. A single added constant changes none of these positive coefficients. At D22,t3 the analogous child is b4,D10,t2,c=2/3 (unshifted K_3 times unit binomial). Its two constant tokens are both1/3; its internal saturated binomials have constant product1/3, exactly one constant1/3 and the others one. Every positive fractional coefficient is a sum of at most two 1/3 contributions: one from the internal fractional layer and one from the added constant times outside binomial product. Each integral-binomial subproduct has coefficients<=1 by its monic shifted occurrence. Thus every positive fractional mass<=2. Multiplication by the outer integral unit binomial preserves the first such coefficient.

This exhaustive count classification excludes D>=25 and22. No assumption about first-interval cardinality was needed.

**Inherited 10/233 profile.** At x<=8 its first/second states are (9,9),(8,8). Exact e<=3 signatures fail; every early A coefficient is one, first shifted s+z1 has coefficient7/9, first four shifted masses >=3,2,2,2, and A3s<=5/9 (third numerator5-m). The coefficient-one cap30 is below IJ=64 and iJ+jI=144. More strongly any coefficient at 2s+z_j is strictly below8/9, because a numerator8 alone plus the forced cross would give 8*233+3*144=2296>2187. The necessary positive raw mass is w=e+15>=19, using first four shifts and separate leading. The preceding unit-binomial peeling argument preserves these counted positions and 3s; the bounds at4s and2s+z pass to smaller positive factors by positivity.

Apply the §17.95 inherited-profile recursion with this w, diagonal cross cap8/9 and first shifted cross cap7/9. Its exact count inventory after §17.91 (10 rows,24 pairs,963 states) reduces to five rows,10 pairs,196 ordered states. For reproducibility, the residual row tuple b,k0,x,y,h,l,M1,M2,eCap and counts by ordered constants (1,1/3) and (1,1/27) are:
```
1,1,1,6,1,1,2,64,31    7,6 states (e=4..7)
1,1,2,4,1,1,4,16,7     7,6 states (e=4..7)
1,1,2,5,1,1,4,32,15   52,47 states (e=4..15)
1,1,3,4,1,1,8,16,7    31,27 states (e=4..7)
2,1,2,4,1,1,4,16,7     7,6 states (e=4..7)
```
In second,third,fifth rows F has raw D3 (unit trinomial) and opposite H budget<=5,t1, D<=20 (<=10 for b4). In fourth row F budget3,D<=6,t1, H budget4,t1,D<=10. In first row peel the external binomial; the exact surviving H b6,t1 roots all split as unit b2,D3 trinomial times small-constant b4 child: D_H=21,27,30 with opposite counts7,9,10 respectively (30 only at eta1/3). This follows from the exact root traces, retaining both orientations, with the same inherited profile. It therefore also reduces to a unit-trinomial root. These row counts were generated with the prior profile recursion (without applying the new b6 terminal cap); they are conservative.

**Small-constant unit-trinomial elimination.** In a required inherited profile product F H, F=1+alpha X^r+X^R, H(0)=eta in {1/3,1/27}, e>=4. H's every early coefficient is >=1-eta. The lead of F cannot be early: at z it crosses with H_s; if F_s=0 this contributes one, and if r=s with little alpha the directed pair is 1+alpha(1-2eta)>=1, impossible. A lead at s would require an earlier r, also impossible. If the little token is early then alpha<=1/3: choose s or any other early position where F is absent, so a unit little term would force a forbidden unit at their shifted pair. The overlap H_r=1-eta alpha has mass at least four, and at least eight for eta1/27. Every other early H coefficient is a unit. H_s>=8/9, so the lead cannot be2s or s+z_j (it would violate the upper bound at3s or2s+z_j). Therefore H2s>=8/9-alpha, and the first four shifted H coefficients are each at least A_(s+z_j)-alpha; they are all positive fractional since their lower bounds are4/9,1/3,2/9,1/9. Their combined mass is at least5. If eta1/27, positive raw mass is >=e+8+2+5+1>=20, exceeding H's cap19. If eta1/3 and alpha<=1/9, the overlapping mass is at least6, H2 mass>=3, shifted four masses at least2,2,2,1, and later leading1, again exceeding19. The sole remaining overlap is eta=1/3,alpha=1/3. Here H_overlap=8/9 mass4, H2 equals16/27 if r=s or8/9 otherwise, both mass4. Thus H positive mass>=e+4+4+5+1>=18, requiring D>=19, and the exact raw count inventory allows only budget5,D20. Its above-half shape is one shifted K_3 with two reciprocal binomials. The single factor with subunit constant1/3 must be the K block: if it were an outside binomial, any other early unit would have at most two contributions of size1/3, impossible (there are at least four H early units). The outside binomials are unit and have distinct degrees since their product has coefficients<=1 by the monic shifted occurrence. If the overlap is at s, its coefficient8/9 is impossible as the first positive coefficient of this shape: that coefficient is either one reciprocal contribution or a sum of the internal constant product and one outside eta token (mass<=2). If the overlap is later, H_s=1 forces the K shift strictly before outside degrees and its internal constant product one (two positive reciprocal powers cannot sum to one). Then all fractional positive coefficients equal1/3, impossible at the overlap8/9. This omits no compatible overlap state.

If F is absent early, H inherits >=5 early units including its first coefficient at s. H2s>=8/9-eta/3>=7/9, since the lead cannot be2s. At the first four shifted positions, the lead cannot be there by the strengthened bound at2s+z; only a little-term subtraction at most eta/3 occurs. There is no positive-positive cross below3s. Their masses are at least2,2,2,1, and H2 mass>=3. Hence H needs >=(e+1)+3+7+1=e+12>=16 positive raw tokens; D>=17, so budget4 fails. At budget5 the high-count small-constant lemma of §17.87 applies also to eta=1/3, since its proof used only 2eta<1 in the D20 outside-only argument, and in D18 K4+one binomial a sum of two reciprocal powers cannot equal one. Thus any H of this high count with first unit and five early units has only fractional positive coefficient eta (or none). Required H2>=7/9 contradicts this. All unit-trinomial roots fail.

**Unit budget-three factor.** For the fourth row orient F constant1,b3,D<=6, H eta<=1/3,b4,D<=10, with H positive raw cap<=9. Every early H coefficient is >=2/3. A unit F_s or F_z would make the directed pair at s+z at least 1+F_other(1-2eta)>=1, forbidden, so every nonzero early F coefficient is strictly fractional and its overlapping H coefficient is >2/3 of mass>=3. At the first positive index s, F_s<=2/3 if fractional. To verify this small statement, D5 and6 at budget3 are above-half K3 or K2 times unit binomial, with first fractional contribution at the earliest positive index a reciprocal or a forbidden integral overlap; D4,t1 is integral or an addition over three positive raw tokens, hence at most two tokens in a strictly fractional positive coefficient leaving one leading; D3 or2 have even fewer. Equality F_s=2/3 can only occur at D4 with two 1/3 tokens there and one later leading unit.

The product's second coefficient implies H2s=8/9-F_s(1-eta F_s)-eta F2s>=8/9-[2/3+eta*(5/9)]>=1/27, fractional. This uses the increasing quadratic in F_s on [0,2/3] and F2s<=1. If at least two early overlaps occur, early H mass>=5+4=9, additional H2 and separate lead exceed cap9. If no overlap, H early mass>=5 and H2 and first four shifted coefficients are positive fractional (even subtracting eta<=1/3 directly), with H2 mass>=2, hence positive mass>=5+2+4+1>9. With exactly one overlap not at s, F_s=0, H2>=5/9 mass>=2, giving e other units + overlapping mass>=3 + H2 mass2 + leading >=10. With the one overlap at s, H_s>=7/9. If strictly above7/9 it has mass>=4; plus e other units,H2 and later leading needs>=10. Equality requires eta=1/3,F_s=2/3. By the small raw-count classification just proved, F then has only its later unit coefficient besides the coefficient2/3 at s. At the first shifted s+z1 that unit term is impossible, since F_s H_z=2/3 and its constant contribution eta would give one>7/9. Thus H_(s+z1)=7/9-2/3=1/9, providing an extra positive token distinct from H2,s,z and the lead. Again positive mass>=e+3+1+1+1>=10. Every fourth-row state fails.

**Zeroed remainder and endpoint.** All enlarged 10/233 positive-chain states are now excluded, but its zeroed mode remains. Paid constant10/27 of mass2 leaves shifted budget6, constant one, first fractional8/9. The new cap gives D<=24 and D!=22. The first seven shifted masses have minima3,2,2,2,1,1,1; for e>=7 the early e+1 units, A2 mass4, those seven terms and separate leading need >=e+18>=25. Thus only e=4,5,6 remain. Their lower masses ignoring A3 and other positions are19,21,23 respectively, by the first 4/5/6 order bounds. Exact J states in the cap range yield necessary D in {19,20,21,24} at e4, {21,24} at e5 and {24} at e6. These are not realizability claims. Seven peak groups still remain, universal40 terms proven, 41 terms open. This pass strengthens both shifted-budget-six zeroed branches, for 20/223 as well, without a numerical exponent target.


17.97. Hidden first-fractional carries close 10/233 and the remaining 20/223 zeroed branch (24 December 2026).

**Overlap audit at 91bc041f95fa47c2bc8f7c48bf27bdffa3c431fd.** Checked THEORY.md, both indexes, canonical §§17.31,51,62–63,80,84–86,89,92–96, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). Prior §17.96 reduces the budget-six constant-one first-fractional mass-four count to D<=24 excluding22, and closes all 10/233 positive chains. The strict new result resolves the exact remaining raw-count roots at coefficient8/9, including the hidden carry when first fractional contributions sum to one; it controls how many unit positions can precede the first fraction. This is a complete symbolic zeroed-mode proof, not numerical exponent verification.

**Definitions.** Work in the supplied positive normalized monic grammar with constant one, all coefficients<=1, budget<=6, and earliest fractional coefficient 8/9. Call the number of occupied unit positions strictly before the first fractional exponent the unit-prefix count (includes the constant position). Multiplying by integral constant-one factors preserves the first fractional coefficient exactly by §17.89; for a prefix-count restriction we only use that fact when the fractional value is excluded entirely. The complete candidate exact raw counts in the range19..24 after §17.96 are D=19,20,21,24, with raw constant t=1 or3. The unit-prefix count restriction below will eliminate 19 and21, and 20 and24 will be excluded irrespective of prefix length.

**Small building blocks and hidden carry test.** A unit-constant budget-two D3 child is a shifted K_2=1+beta X^r+X^R, beta reciprocal and r<R. A constant-one b3,D4,t1 is integral or one constant addition over a shifted three-token positive child. Its earliest fractional coefficient has mass<=2: if a fractional coefficient used all three positive raw tokens, none would remain for the separate leading unit. If that coefficient is 2/3, it exhausts two tokens and the whole polynomial equals 1+(2/3)X^r+X^R with r<R. A b3,D4,t3 child is an integral unit binomial. A b3,D3,t1 is just the same K_2 shape (possibly with unused budget). The b3,D5/t1 (K_3) and b3,D6/t1 (K_2 times unit binomial) above-half forms are prior.

For a product of the small b3,D4,t1 shape and a K_2 or K_3, the earliest fractional contribution is at most two tokens from the former plus one reciprocal token from the latter. Their sum cannot be8/9 of digit mass4, unless an earlier fractional sum has been hidden by equaling one. The only way to hide such a two-factor earliest sum is 2/3+1/3: a finite sum of at most two reciprocal powers below one can complement a reciprocal to one only in this case (the canonical digit mass of 1-3^-j is2j). The b3,D4 shape must then be 1+(2/3)X^r+X^R, and the K_2/K_3 has its first little coefficient1/3 at the same r. For K_2, at2r the cross2/9 is positive fractional; any other contribution there is integral and would violate the cap. Between r and2r the only possible terms are integral leading terms. Thus no first fractional8/9. For K_3 its shifted saturated two-binomial part has constant1/3, exactly one internal reciprocal constant1/3 and the other one. Its only additional fractional term is1/3 at r+b, with b>0, and two unit terms. If r+b<2r that fractional term appears before the fractional cross2/9, without any positive fractional term from multiplication (all positive degrees at least r), giving first fraction1/3. Otherwise at2r the coefficient is2/9 or2/9+1/3, both digit mass<=3. Integral contributions are forbidden at these fractional positions. Thus combining these two small building blocks never produces a first fractional8/9, even with their hidden first sum. This argument also applies after stripping any integral factors.

**D20 and D24 completely excluded.** Here are the exact constant-one root inventories from J and the actual constant-count partitions (cf. §17.96; both orientations implicit):
```
D20,t1: unused (5,20,1), or
 (1,2,1)*(5,10,1), (2,2,1)*(4,10,1),
 (2,4,1)*(4,5,1), (3,4,1)*(3,5,1).
D20,t3: (1,2,1)*(5,10,3), (2,4,1)*(4,5,3),
         (3,5,1)*(3,4,3).
D24,t1: unused (5,24,1), or
 (1,2,1)*(5,12,1), (2,2,1)*(4,12,1),
 (2,3,1)*(4,8,1), (2,4,1)*(4,6,1),
 (3,3,1)*(3,8,1), (3,4,1)*(3,6,1).
D24,t3: (1,2,1)*(5,12,3), (2,3,1)*(4,8,3),
         (2,4,1)*(4,6,3), (3,6,1)*(3,4,3).
```
Triples are (budget,total raw count,raw constant count) with actual constant one; full compatible child traces checked, not just maximum D. Unit binomial and saturated unit factors can be peeled. The unused above-half shapes and b4,D10 or12 above-half shapes exclude first fractional mass4. The nontrivial pair (3,4,1)*(3,5,1) is the hidden-carry K_3 argument above. The b4,D8,t1 is integral or unit binomial times b3,D4,t1 (or unused/saturated smaller states), so (2,3,1)*(4,8,1) and (3,4,1)*(3,6,1) reduce to the hidden-carry K_2 argument. The b4,D8,t3 is integral by §17.89. The b3,D5 times b3,D4,t3 and b3,D6 times b3,D4,t3 peel the latter integral binomial.

For completeness the following subsidiary checks exhaust the singleton nonintegral factors left after peeling integral factors:
* b4,D5,t1: unused b3,D5 or addition over shifted b3,D4,t0. The child has only four raw tokens, so a fractional coefficient can use at most three (leading separate). Hence no fractional8/9. b4,D5,t3 has only two positive raw tokens.
* b5,D10,t1: unused b4,D10, or unit binomial product of b4,D5 or b3,D5, or constant addition over shifted b4,D9,t0. In the last case, if the shifted child's constant is one, above-half first fractional mass<=2. Otherwise its first coefficient is itself the earliest fractional of the parent. The high-count actual constant list §17.63 cannot contain8/9: Type I or II has mass<=2, Type III numerator8=2*4 requires denominator exponent>=3 instead of2. Thus this addition also fails for the specified first fractional value.
* b5,D10,t3: unit binomial times b4,D5,t3, or add two constant tokens over b3,D8,t1,c=1/3 (saturated, fractional coefficients only1/3), or add one token over b4,D9,t2,c=2/3. At the latter high count the shape is one unshifted K_4 (inner constant product1/3, added constant1/3), or one unshifted K_2 times a shifted K_2. In the single-block case all fractional positive coefficients are1/3; in the two-block case write T=(2/3+X^a)(1+beta X^b+X^d), b<d. At min(a,b), if a<b there is a unit, next earliest fractional at b is(2/3)beta (unless an integer overlap violating the cap); if b<a the first positive is already that fraction, and if tied the sum exceeds one. In all cases the first fractional positive coefficient has mass<=2. The added constant only changes T(0).
* b4,D6,t1: unused b3,D6, integral factor products with b2 or b3,D3, or addition over shifted b3,D5,t0. In the shifted case first positive fractional constant is Type I/II mass<=2, or when the shifted constant is one its own first fractional mass<=2. b4,D6,t3: add one over b3,D5,t2,c=2/3 (unshifted K_3, inner constant product1/3, positive fraction only1/3), or add two over b2,D4,t1,c=1/3 saturated. Neither has first fraction8/9.
* b5,D12,t1: unused b4,D12, peel unit factor over b4,D6 or b3,D6 or b3,D3, or K_2 times b3,D4,t1. All already excluded by the preceding checks or hidden-carry argument. b5,D12,t3: unit binomial times b4,D6,t3 or K_2 times integral b3,D4,t3. This completes D20,24, independent of unit-prefix length.

**D19 and21 with many preceding unit positions.** At D19,t1 the only root adds the constant one over shifted b5,D18,t0. If that child's constant is one then its first fractional mass<=2 by the high-count theorem. Otherwise the first positive coefficient of the parent is fractional, so the unit-prefix count is just one. At D19,t3 the only root adds one constant token to b5,D18,t2,c=2/3. At that high count the only shapes are an unshifted K_4 times one unit binomial, or unshifted K_2 times shifted K_2 times one unit binomial. For the first, the inner constant product and added raw constant are each1/3; exactly one inner binomial constant is1/3, the others one. Each fractional positive coefficient is a sum of at most two 1/3 contributions (the inner fractional layer and outside multiplied added constant), since the unit products have coefficients<=1 by the monic shifted occurrence. First fractional mass<=2. For the second, write T=(2/3+X^a)(1+beta X^b+X^d)(1+X^c), b<d. At the earlier of b,c there is a strictly fractional contribution, with a possible additional fractional contribution if b=c. If the unit X^a ties it the coefficient exceeds one. Before min(b,c) the only possible positive unit term is X^a, since all other positive exponents are larger. The outer constant addition changes no positive coefficient, so even if its first fraction is8/9, the unit-prefix count is at most two. Therefore D19 cannot have first fractional8/9 with at least five prefix units.

At D21,t1 an addition over shifted b5,D20,t0 either starts with a fractional first positive coefficient (prefix count one) or with unit constant in the shifted child, above-half first frac mass<=2. At D21,t3 an addition over b5,D20,t2,c=2/3 is the single unshifted K_3 times two unit binomials, fractional positive mass<=2 by the same inner fractional-layer argument. The other root cases, for both t1 and t3, are a K_2 times b4,D7,t where the latter is an addition over b3,D6, of constant zero or2/3 respectively (§17.89). It suffices to examine the possible hidden sum of their earliest fractions. If the shifted b3,D6 child has constant one, its own first fraction is a reciprocal by the K_2 times unit-binomial high shape. If its constant is subunit it has mass<=2 by §17.63, hence the larger polynomial's first positive fraction has mass<=2. For the b4,D7,t3 case the child has constant2/3 and is an unshifted K_2 times unit binomial, also with first frac mass<=2. Thus the only hidden case of the product with K_2 is earliest 2/3+1/3.
* In t1 hidden case the second factor is 1+X^r(2/3+X^a)(1+X^c), and external K_2 is 1+(1/3)X^r+X^R (R>r). The equality of first fractional shifts r is necessary for the hidden sum. If c<r, the term at r+c<2r has fraction2/3 and no positive-positive cross; integral overlap forbidden, so first frac differs from8/9. If c>=r, before2r the only possible unit positions are 0,r (hidden), r+a, and R, since r+a+c>2r. At2r the obligatory cross2/9 remains, perhaps with additional 2/3 if c=r. Any integral contribution is inadmissible. Even if the resulting first fraction is8/9, it has at most four preceding occupied unit positions.
* In t3 hidden case the second factor is 1/3+(2/3+X^a)(1+X^r)=1+X^a+(2/3)X^r+X^(a+r), again multiplying external K_2=1+(1/3)X^r+X^R. If a<r the coefficient at a+r has a unit plus the external positive cross1/3, impossible. If a=r the standalone factor already violates the coefficient cap. Thus a>r; before2r the only possible unit positions are 0,r,a,R. The cross2/9 at2r makes the coefficient fractional (integral additional terms invalid), or any earlier fraction already prevents a longer unit prefix. In particular no five-unit prefix is possible.

This exhausts the inverse-carry and product-count roots for D19 and21. All exclusions are statements about raw shape and exact earliest fractional pattern; hidden carries have been accounted for rather than assuming the first fractional contributions automatically survive.

**Complete zeroed-mode consequences.** In the zeroed branch of 10/233 the shifted child has budget6, constant one, first fractional coefficient8/9, and e+1>=5 unit-prefix positions. Section 17.96 reduces it to e=4,5,6 with D in {19,20,21,24}. Counts20,24 are impossible independently of unit-prefix length, and19,21 are impossible with five prior unit positions, so the entire zeroed remainder fails. The same conclusion applies to 20/223 whenever e>=4. Its only other compatible e are2 or3, whose full exact interval signature lower masses are23 and24 (§17.80), so §17.96's cap forces D24, just excluded independently of prefix count. Therefore all 20/223 zeroed modes fail too. Its positive-chain states remain.

**Endpoint and replay.** Exact actual constant-count roots for all D19,20,21,24 and every referenced subsidiary state were enumerated by the full §17.72 count/constant recursion, retaining dominated count states and all compatible orientations. The algebraic hidden-carry analysis does not rely on any sampled exponent length. All 10/233 positive-chain states were closed in §17.96, hence this peak is now completely excluded. Six peak groups remain: 80/241,20/223,26/191,23/151,11/232,22/155. Only 80/241 retains a possible zeroed mode; the other five have positive-chain modes only. Universal 40 terms remains proved, 41 terms remains open.


17.98. Nonlattice support price and nested count-profile synthesis for 22/155 and23/151 (24 December 2026).

**Overlap audit at fe9db8ede571fe8bd40932d8d449e4d97b7093e6.** Checked THEORY.md, both indexes, canonical §§17.31,49,62–67,69–75,81,84–92,94–97, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). The earlier seventh-index nonlattice multiplicity proof (§17.71) gave digit mass43 and the earlier high-count nested unit bound (§17.67) applies to multiple supplied factors. The strict synthesis combines the *support* consequence of that multiplicity proof with exact-count inherited-profile root traces and the nested high-count unit bound at every node. This removes all enlarged-budget zero-intermediate modes and gives a substantially smaller exact count inventory for two remaining groups. No fixed numerical target.

**Nonlattice multiplicity gives joint support and mass.** In §17.71 the fifth, sixth and seventh lattice states of 22/155 with e=0 force exactly eight unordered distinct small/small nonlattice pairs summing to7s. The pair endpoints in (3s,4s) are sixteen distinct positions with coefficient1/9, and their predecessors one s earlier in (2s,3s) are sixteen distinct occupied unit positions. That proof gives 32 distinct nonlattice positive positions, not merely 32 raw tokens which might collide. The compulsory lattice positive positions s,2s,3s,4s,6s have coefficients 1,5/9,7/9,4/9,1/9; they are distinct from each preceding nonlattice position and from the necessarily later monic leading. Thus A has at least 38 positive occupied positions and its positive constant gives total support>=39; positive canonical mass>=43 as already proved.

At the enlarged x<=8, retain the e=0 ordered states of §17.91 (after the exact pair-cost screen). Those meeting D1 D2-t1 t2>=43 number 68. For each, both actual factors are positive-constant and their support <=min(M_i,D_i-t_i+1), where M_i is the original row's support cap. The maximum product of these actual upper caps is32 (even using M1 M2 alone gives32). Multiplication can produce at most the product of the two support cardinalities; collisions only decrease it. Thus support39 is impossible for every retained e=0 state, without any further root-shape or exponent restriction. This is stronger than checking only the raw mass, which may now exceed43 at the enlarged budget. It is an instance of a general useful rule: when a coefficient-equation obstruction forces distinct sum endpoints and predecessor indices, both distinct support and raw digit-mass bounds must be carried to the joint state rather than discarded in favor of one scalar count. For 23/151 the e=0 case was already degree-independently impossible by §17.74.

**Profiles for positive intermediate cardinalities.** Both peaks have first/second states (9,36),(5,20), target early unit, A2s=5/9, every s+z exactly1/9 (ordered count two), all higher ordered counts impossible. At 22/155 third state is (7,1) with A3s=7/9; at 23/151 third state (2,35) with A3s=2/9. The fourth coefficient is strictly less than one: at22/155 its lattice base361 exceeds coefficient-one capacity264, and at23/151 §17.74 forces A4=1/9. The directed cross at2s+z is at least360, exceeding the respective coefficient-one caps. Therefore exterior unit binomials cannot shift at early,2s,3s or s+z indices, and peeling preserves all coefficients counted here; high-position forbidden units cannot be introduced in a positive factor. The inherited positive mass lower bound is 2e+8 for22/155 (e+1,3,e,3,1) and 2e+7 for23/151 (e+1,3,e,2,1), deliberately not using the latter A4. For a zeroed retained child after shifting, its constant is one and first fractional coefficient5/9 has mass3, hence D<=2^(b-1) at b<=4 by §17.89 (higher terminal budgets left conservative).

**Nested count constraint propagated to every product root.** At each exact-count inherited-profile state (b,D,t,c) carrying l=e+1>=2 early units, apply §17.67's high-count necessity to that state and to each positive-constant product child before all other pair tests:
```
t=2:  D <= 2^(b-1) + [b>=l+1] 2^(b-l-1)
t=4:  D <= 2^(b-1).
```
Indeed in a high shape with two raw constant tokens its unique unshifted block has nonunit reduced numerator and must contribute at every unit early index in the full product. It has at most k-1 such indices (size k), so k>=l+1. A two-K2 shape with an unshifted K2 cannot contribute at two early unit indices; with t4 both are unshifted, likewise impossible. These statements hold without requiring the individual child's *own* early coefficients to be units. Thus they remain necessary even in an enclosing product with overlapping positive factors. Recursively strip unused budget, constant additions and unit integral factors as in §17.92, using the same profile where preservation has been justified. At each surviving genuine product also retain the exact-count P/E and common-numerator ideal checks, paired digit-price/leading-reserve and the diagonal/pair cross caps5/9 and1/9 from §17.91. If target profile cannot be transferred exactly across a product, do not recurse into it as if preserved; keep the root conservative after the stated necessary child tests.

**Exact count replay.** Use §17.91's complete actual-count states as input. After eliminating e=0 (including the support contradiction above), and applying inherited-profile peeling without the new nested count test, the 23/151 inventory is 27 rows/94 pairs/685 ordered states; 22/155 is 17 or fewer original rows, 324 ordered positive-intermediate states (the unfiltered inherited inventory also had 68 e=0 states). With the nested count check propagated at every root, the exact surviving inventories are:
```
peak          rows  actual pairs  ordered (e,D1,D2)
23/151          26       93            639
22/155          14       48            282
```
The shared recursion visits 1698 memoized inherited-profile states. These are reproducible conservative state counts: exact J and raw constant partition traces are kept; target P is the gcd-refined exact-count recursion; digit-price paths and early leading reserve are checked without denominator cutoff; nested count upper bound is applied before every product candidate. No non-binomial residual shape is asserted feasible. Relative to §17.91's 5810 and2440 states, the combination is a large reduction, but the endpoint remains open. In particular no e=0 state survives either group at these budgets.

**Endpoint.** Six numerator peaks remain: 80/241,20/223,26/191,23/151,11/232,22/155. Universal40 terms remains established, 41 terms open. The new support-vs-mass selection and nested count-conditioned recursion are general deterministic tools for the remaining profile audit.


17.99. Separated unit-factor amplification and sharpened inherited-profile terminal states (24 December 2026).

**Overlap audit at 85f91240b3f03d72849cbd3ee1e1d9f48a21f384.** Checked THEORY.md, both indexes, canonical §§17.31,51,62–63,68–69,76–79,85–98, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). Prior results use unit-binomial multiplication to preserve the first fractional coefficient and prove budget-six count exclusions at 8/9. The strict synthesis below amplifies every smaller-budget state to a higher-budget forbidden count, preserving both fractional pattern and unit prefix. This gives strengthened terminal screens without repeating a smaller-budget root classification, combined with the exact complemented-mass price already proved in §17.78. No fixed numerical exponent test.

**Separated unit-factor amplification theorem.** Let Q be any supplied normalized monic constant-one expression of budget b, total uncollected count D and raw constant t. Let its least fractional coefficient be c and let U be the number of occupied unit positions strictly before that exponent (including zero). For any integer k>=0 one may build a normalized expression of budget b+k from the same grammar having
```
D'=2^k D,  t'=t,  first fractional coefficient c'=c,
unit-prefix count U'=2^k U.
```
Indeed dilate all positive exponents of Q by an integer M>2^k (or sufficiently large M for its finite exponent gap), then multiply by B=product_(j=0)^(k-1)(1+X^(2^j)). The integral factor B has exactly one unit at each exponent 0,..,2^k-1. The dilation makes the translated support intervals disjoint; every coefficient of Q is repeated exactly 2^k times with unchanged value, and no two distinct original coefficient positions collide. The degree remains monic, constant remains one and raw constant multiset unchanged. Scaling the exponents of the supplied normalized grammar does not change additive-token budget; every unit binomial costs one additional unit. Thus both the raw count and unit prefix multiply exactly. This is a construction in the symbolic normalized coefficient grammar, not an assertion that a fixed numerical evaluation has the same intrinsic integer complexity. It allows any higher-budget forbidden configuration of (D,t,c,U) to propagate downward via these exact multiples. In particular one need not re-enumerate all smaller-budget shapes once a stronger budget-six theorem has been established.

**First fractional coefficient8/9, smaller-budget sharpening.** Sections 17.96–97 exclude at b<=6 every count D>=25 and D=20,22,24 for first fractional coefficient8/9 regardless of unit-prefix length. If b<=5 and D>=10, amplify to budget6 by one unit factor (or treat smaller b as budget5). Its total 2D is 20,22,24 or >=26; every such even count is forbidden. Hence b<=5 forces D<=9, strictly improving the previous cap13. For b<=4 amplify by two factors: if D>=5 then 4D>=20 is either20,24 or above24, all forbidden. Yet a normalized polynomial with fractional coefficient8/9 needs at least four raw tokens there plus its positive constant and distinct monic leading (at least six tokens). Thus **no such expression of budget<=4 exists**. This improves the previous bound by contradiction, not merely a lower bound of four leaves. At b<=6 the preceding root classification also gives D<=21,D!=20 (there is no J state D23, and D24/22 are excluded); if U>=5 then D19 and21 fail too and D<=18. These facts provide strictly stronger terminal states for any shifted zeroed child with first fractional coefficient8/9.

**Inherited-profile replay for 11/232 and20/223.** Both have first/second states (9,9),(8,8), all early unit coefficients, first shifted coefficient7/9, and every sum of two early occupied positions has A coefficient<1: its cross is at least81, exceeding the respective unit capacities33,60. For e<=3, the earlier full pair-sum inheritance (§§17.56,68,76) identifies the positive coefficients below3s that must be inherited after a unit binomial is removed; these are not just the s+z terms. At 11/232 use w(1)=13 (omit possibly altered A4, retain early2, A2 mass4, shifted mass3, A3 mass3, leading), w(2)=17,w(3)=18 as the exact §17.68 inherited mass excluding A4. At 20/223 e=0,1 fail and use the exact previously verified §17.76 inherited masses23,24 for e=2,3. At e>=4 the first four s+z masses give w=e+15 for both groups, conservatively omitting any other positives; in every peeled factor the counted coefficients and later leading are inherited. At a shifted zeroed child, the first fractional coefficient is8/9: use the new terminal cap/no-state rules above (b<=4 impossible; b5 D<=9; b6 D<=21 excluding20 and D<=18 when e>=4).

Use the exact product-conditioned P/E, repeated digit-price reserve, diagonal8/9 and pair7/9 cross cap, high nested bound for raw constant counts2 or4 (as in §17.98), and complete inherited-profile root traces. First apply these to the original §17.91 count inventories. For 11/232 the remaining list is 21 rows/54 actual constant pairs/472 ordered (e,D1,D2) states; for20/223 it is 51 rows/128 pairs/3553 ordered states. This replay visits 5722 memoized inherited states. These counts replace earlier conservative experiments with the correct separately justified small-e mass bounds; no first-pair positivity beyond the first seven positions is assumed.

**Actual rational mass and trinomial transition test.** At a unit-constant D3,t1 child F=1+lambda X^r+X^R, if there are at least three required early units, the lead cannot be early (another unit is exclusive to H, giving a forbidden unit at a pair sum). This also holds for two early units whenever the opposite eta<=1/2: if both are in F the directed cross from little and leading terms is 1+lambda(1-2eta)>=1, and otherwise one is exclusive. In either of these cases any early middle term has lambda<=1/3. Therefore the actual sum of the opposite H's first-interval coefficients is at least e+1-eta/3, using §17.78. Require the *exact specified-state E upper bound* of H to reach this lower rational value, not just separate digit/support bounds. This applies even at nested product nodes whose profile was inherited unchanged.

For eta<=19/27 use also the conservative §17.76 trinomial mass bound at that node. Let eta=u/3^d in reduced form, M=2(d+1)-s3(u-1), and R_e the sum of the first min(e,7) entries of [3,2,2,2,1,1,1]. If the little token is early, H mass>=e+M+3 from e other unit positions, actual complemented coefficient, positive fractional 2s of mass>=2 (the lead cannot be2s since H_s>=1-eta/3>2/3 or5/9 as relevant), and later leading. If no overlap, all early units are inherited, the lead cannot be2s,3s,s+z; the little token can affect at most one of the counted shifted indices or2s directly. The lower mass is e+2+min(2+R_e,4+R_e-3), omitting at most three from that lower-bound sum. Count only the first seven shifted positions, which are necessarily positive, so large e is not improperly truncated. For two units and eta>1/2 do not apply these tests unless an independently stronger leading exclusion is known. Apply both the exact rational and when applicable digit-mass tests at each product transition having a trinomial factor, whether at the original top-level row or inside the inherited-profile root tree; leave other nontransferable products conservative.

Replaying the same exact existing states with these additions retains 11/232 at 16 rows/35 pairs/302 states, and20/223 at 31 rows/76 pairs/2166 states. This second pass memoizes 1371 distinct inherited-profile states. The counts are necessary states, not solutions; the pruning does not claim closure of either group. It is substantially stronger than maximization over unconditioned budgets and preserves the true positive raw and support requirements at each root.

**Endpoint.** Six groups remain. Universal 40 terms stands; 41 terms open. The amplification construction and its downward-propagating forbidden-pattern test are reusable for any normalized coefficient pattern, not just8/9, and may avoid much redundant raw-count classification in subsequent symbolic bounds.


17.100. Exact midpoint lattice quotient and low-cap overlap pruning close 11/232 (24 December 2026).

**Overlap audit at e9bec97bc44d6541c292acf1fa82da233cfe27e1.** Checked THEORY.md, both indexes, canonical §§17.31,49,53,61–69,72–79,85–99, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). Prior §17.69 proves the smaller budget and two-token complement price, §17.68 the exact high-count weight menu, §17.77 the inverse-carry finite coefficient sieve, and §§17.92–99 the enlarged inherited-profile recursion. The strict extension below combines enlarged-budget raw caps with a complete small lattice coefficient quotient at the forced midpoint; the denominator bound is exact, so no bounded-exponent sampling. No fixed numerical target.

**Profile and unit-child overlap facts.** For 11/232, A_s=1,A2s=8/9, A_(s+z1)=7/9, A3s<=2/3, and every sum of two early indices has A coefficient<1 (cross>=81>33). The coefficient at2s+z is strictly below8/9 since a numerator8 plus the forced cross would violate L: 8*232+3*144>2187. For e=1 the exact signature §17.68 is z=3s/2, A3s=5/9,A4s=2/9. These restrictions remain upper restrictions in the inherited positive child after removing unit binomials, even when a later coefficient A4 may decrease.

Let F be unit-constant of budget<=3, H have eta<=10/27. No early coefficient of F can equal one: at any early index paired with another early unit the directed cross is at least1+F_other(1-2eta)>=1 if one F coefficient equals1, contradiction. Every fractional F coefficient has mass<=2 by §17.69, and in particular F_s<=2/3 (or zero). Hence at the second position
```
H2s=8/9-F_s(1-eta F_s)-eta F2s
    >=8/9-[2/3+5 eta/9]>0,
```
since eta<=10/27. It is fractional, so H requires a distinct later leading unit.

**New low-cap exclusions.** For eta in E={10/27,2/27}, with H positive raw cap C<=8, any early overlap has H_r mass>=5 by §17.69. Two overlaps fail immediately; with exactly one, at least one other early unit, H2 positive and separate monic leading require exactly the boundary mass5 for the overlap, e=1, and no excess raw budget. A pure reciprocal F_r has complement mass5+2j, j>=1, so cannot attain5; a sum of two reciprocal powers has lower bound3+2k where k is their maximum denominator exponent, forcing k=1 and F_r=2/3. For eta2/27 its actual complement77/81 has mass7, so only eta10/27 gives the mass-five complement61/81. If the overlap is at z, then F_s=0 and H2s>=8/9-eta>1/3, requiring mass>=2 instead of the single allowed token. If overlap is at s, F_s=2/3,H_s=61/81, and a unit F2s is impossible (would give A3>=H_s>2/3). Thus F2s<=2/3 and H2s=94/243-(10/27)F2s. The only possible one-token H2s in this range is1/3 or at most1/9; the former forces F2s=13/90 nonternary, the latter forces F2s>=67/90>2/3. Thus no overlap.

With no overlaps H2s=8/9-eta F2s >=52/81, because F2s cannot be unit from A3<1, so <=2/3. The only fractional ternary numbers in [52/81,8/9] of canonical mass<=3 are2/3 or2/3+3^-j (j>=2). For the former eta F2s=2/9 forces a nonternary F2s at eta10/27, or F2s=3 at eta2/27. For the latter the reduced numerator of 2/9-3^-j is odd and cannot be a multiple of the even reduced numerator of eta, so again impossible. Hence H2 mass>=4. The first shifted H coefficient is >=7/9-eta>=11/27>1/3 and fractional (no positive-positive cross with F absent early), requiring mass>=2. Two early units, these masses and distinct later leading require H positive mass>=9. This excludes every unit F budget<=3 paired with eta in E and H positive cap<=8, extending §17.69's earlier low-budget range.

We also use the following small reciprocal cases, checked on full profiles. If H eta1/27 has budget<=3 the §17.95 small-constant lemma applies unchanged (A2 still8/9). At eta1/3 and H positive cap<=5, early overlap H_r strictly exceeds2/3 (since F_r<1), mass>=3, and the other early position,H2 and later monic leading require>=6; no overlap needs two early, H2>=5/9 of mass>=2, first shifted>=4/9 of mass>=2, and leading, requiring>=7. If H eta1/3 is saturated, its product has exactly one subunit binomial1/3 and the rest unit; every fractional coefficient is1/3 by the distinct integral shifted-copy argument. The early required H>=2/3 must then be units, so no overlap and H2>=5/9 fractional is impossible. Finally for F unit trinomial and H b4,eta1/3,D10 or12: an early little overlap has alpha<=1/3 (the lead is not early). At alpha1/3, the overlapping H mass4, H2 mass4 (16/27 when r=s,8/9 otherwise), first shifted >=4/9 mass>=2, other early unit and lead give>=12 positive tokens, above cap11; alpha<=1/9 gives overlap mass>=6, H2 mass>=3 and shifted mass>=2, again>=13. The F lead cannot be2s or s+z by the profile bounds, since H_s>=8/9. In the no-overlap case H has >=2 early units including its first coefficient one. D10 or12 is a sole shifted K_3 or K_2 block with outside reciprocal binomials, respectively. All eta must be on the block (otherwise at most two contributions each scaled eta can be made at an early index outside the single subunit binomial, giving<=2/3, impossible for two unit positions). The unit outside binomial product has distinct first-level positions because its shifted monic copy occurs positively. At first occupied H index, at most one outside eta contribution can tie the internal reciprocal product; their sum cannot be one. Thus the block begins first, its internal constant product is one, and all fractional H positive coefficients are eta or none. Required H2>=7/9 contradicts it. This explicitly covers eta1/3, not just eta<=1/9.

Propagate these necessary small-cap/shape tests at every product node of the exact §17.99 recursion carrying this inherited profile. A unit budget-three D6 child is a unit binomial times a unit trinomial, so peel its integral factor and apply the same trinomial tests where justified. The source input is §17.99's 16 rows/35 pairs/302 states. This further replay (46 memoized root states) leaves six rows:
```
1,1,2,5,1,2,4,16,7:  (1,10/27) 10 states, (1,2/27) 7 states
1,1,2,5,1,4,4,8,2:   (1/3,8/9) 4 states
1,1,3,4,2,1,4,16,7:  (10/27,1) 15 states, (2/27,1) 7 states
1,1,3,4,2,3,4,4,1:   (10/27,1) 5 states, (2/27,1) 3 states
2,2,2,4,1,1,4,16,7:  (1,1/3) 2 states, (1/3,1) 14 states,
                      (1,1/27) 4 states, (1/27,1) 6 states
2,2,2,4,1,3,4,4,1:   (1/3,1) 5 states, (1/27,1) 3 states.
```
Only e=1,2 survive. This list is conservative; it does not require a remaining compatible polynomial.

**Eliminate small subunit orientations.** In the second row, F constant1/3 budget2,D3, H const8/9; each early unit needs F>=3/4. With only two positive tokens, both early F coefficients must be one, hence both H early coefficients1/3; F2s=0 and A2s<=H_s+(1/3)H2s<=2/3<8/9. In third/fourth rows the subunit eta in E child has only2 or3 positive tokens. At each required early H>=17/27, a nonunit of mass<=2 could only equal2/3 (the next smaller sums of two powers are <=4/9 or1/3); eta F=1/3 would require the even reduced numerator of eta to divide one, impossible. Thus an overlap costs mass>=3 and another early position exceeds cap3, so F is absent early. H then has two early units and positive fractional H2, already exceeding cap3 with a separate leading. In the reversed subunit eta1/3 or1/27 budget2 orientations of the fifth and sixth rows, eta1/27 fails §17.95. At eta1/3 either saturation D4 (already excluded) or at most2 positive tokens, which must occupy the two early positions with unit values (single pure reciprocal >=2/3 is one). H then lacks a positive H2 despite A2>=8/9 and eta F2<=1/3. This is impossible.

**Exact midpoint lattice quotient for e=1 trinomial.** In the remaining orientations F is unit D3, H eta in {10/27,2/27,1/3,1/27}; at e=1 the exact profile forces z=3s/2. Write s=2t and indices 2,3,4,5,6,8 in units of t. The known positive coefficients of A there are 1,1,8/9,7/9,5/9,2/9. Every positive support below2s consists only of 2t,3t, and above2s two nonlattice positions cannot contribute to any listed target through8t (two strictly above4t sum>8t, and their lattice early complements are known). Thus for each listed index j the exact quotient recursion is
```
H_j=A_j-eta F_j-sum_(i<j) F_i H_(j-i),
```
where only the six listed indices are included (missing coefficient contributions at these target sums are zero as just justified). The lead R of F cannot be early, at2s, s+z, or3s: early overlap little has alpha<=1/3 so H_s>=1-eta/3>7/9, and the upper profile restrictions at3s,2s+z,4s exclude these lead shifts. Thus allow its unit token at index8 or outside the counted list. Allow the little token alpha=3^-j at any one of the six indices or outside them (conservative ordering, require R>r when both counted; early alpha=1 excluded). An outside index cannot affect any listed coefficient by multiplication, since every feasible complement through8t is either a known early position or exactly4t at the doubled second index. For a counted alpha at index y, before that earliest F positive token we have A_y=H_y+eta alpha. Given total H positive raw cap C, eta mass m and denominator exponent d, the exact inverse-carry argument of §17.77 bounds its denominator exponent by
```
j <= d(A_y)+floor((C+m-mass(A_y))/2)-d.
```
This follows by expanding both terms canonically, giving at most C+m raw reciprocal contributions to A_y; inverse carries bound their deepest exponent and eta's deepest digit contributes d+j. Enumerate j>=0 through this bound, require each computed H coefficient in [0,1], sum their canonical masses and reserve a later leading unit if the last counted positive coefficient is fractional. This is a finite exact necessary reconstruction independent of the unknown exponents beyond the six indices.

At cap C=30, the exact minima among all partial candidates are15 for eta10/27,2/27,1/27 and14 for1/3, with no candidate <=14 for the first three or <=13 for the last. For transparency, minima15 at eta10/27 and1/27 occur with neither F token among the counted indices (H inherits the six coefficients, mass14 plus leading). At eta2/27 also a token at8 may give H8=4/27 with the same total mass. At eta1/3 the minimum14 is attained by a little token1/3 at8 and no counted lead, H8=1/9. These are necessary partial coefficient witnesses, not full polynomials. Replay with actual caps14 for eta E and11 for the reciprocal cases gives zero passing assignments. Thus all remaining reciprocal eta1/3,1/27 states fail, and all eta E states with H D<=16,t2 fail at e1.

**High eta E states and e=2.** For the first row's H b5,t2,D>16, the nested high-count rule gives only one unshifted K_k, k>=3, times reciprocal binomials. Its early H coefficients can use at most (k-1)+2(5-k)=9-k<=6 raw tokens (one per interior and two per outside first-level term). An overlap with the little alpha<=1/3 forces H mass>=7 by the complement formula, so is impossible. With no overlap H has >=2 early units. The exact weight-menu packing of §17.68 at eta2/27 gives at most one for every k; at eta10/27 at most one for k<=4, and k5's only two-unit assignments give all positive fractional H coefficients1/3 (explicit internal constants one1/3 and three units). But H2>=8/9-eta/3>7/9 or at least>1/3 and fractional (the unit lead cannot be2s), impossible. This excludes all high D at e1 or2.

Finally all remaining e2 states are in the first row, H D12,t2 cap10. The eight exact signatures of §17.68 have full forced first-pair positions in [2s,3s) of total A canonical mass>=10; replay their ordered count lists n=1 plus the positive complement and other counts, and s3(9-n) sums (minimum10 at m=1, complement(2,0), other count2). Every forced position has A coefficient>=6/9, and combining it with any early unit gives a forbidden unit in A (directed cross at least108>33), so F's lead cannot be at those positions. If F has no early term, at most one such position changes by direct eta alpha (alpha<=1/3), stays >1/3 and fractional with mass>=2, losing at most two tokens from the original pair mass. Hence H needs >=3+10-2+1=12 positive tokens, impossible. If its little term is early, alpha<=1/3 forces H overlap mass>=7 and two other unit positions. All forced pair-sum coefficients remain positive after subtraction of at most1/3 (each originally>=6/9); there are at least three distinct positions, plus later leading. Thus H needs >=7+2+3+1=13>10. All e2 states fail.

**Endpoint.** The prior zeroed-mode exclusion stands, no outer or spine mode remains, and every positive-chain state is now impossible. This closes 11/232 at x<=8, reducing budget39 from six groups to five: 80/241,20/223,26/191,23/151,22/155. Universal 40 terms is still proved, 41 terms open. The low-cap complement and exact midpoint lattice quotient are general reusable finite tests with explicit denominator and support hypotheses.


17.101. Off-midpoint lattice quotient and ninth-fraction complemented mass sieve (24 December 2026).

**Overlap audit at 67ec9fc6baede07b1ae0c6ce6a7946a97c551dd2.** Checked THEORY.md, both indexes, canonical §§17.31,49,53,67,71,74–78,81,90–100, sparse-digit chambers (747a2dcc), fixed-defect shells (a946f416), ranked-residue windows (1432b8b7). Section 17.100 gives the exact midpoint lattice quotient; §§17.74,75,78 give earlier small-target overlap and actual rational mass tests. This strict synthesis treats the two off-midpoint position regimes and uses the specifically smaller first shifted coefficient1/9 to force a stronger rational mass and raw-count bound at every retained trinomial root. It shrinks the two largest remaining nonlattice positive-chain inventories but does not claim their closure. No fixed numerical target.

**Shared profiles and exact e=1 geometry.** The peaks 22/155 and23/151 have all first-interval occupied coefficients one, A2=5/9, and A_(s+z)=1/9 for every intermediate z (exactly two ordered pairs). At 22/155 A3=7/9 and at23/151 A3=2/9. The fourth coefficients are strictly below one, and the directed cross360 at2s+z implies A_(2s+z)<=7/9 (the coefficient-one capacities are264 and276; for numerator8 the capacities are also <360). These properties pass as equalities for the inherited coefficients and as upper inequalities for the omitted positions under the unit-factor root descent.

For e=1 replay the four exact arrangement signatures and complement states of §§17.46,51. In both groups the only passing choices have m=0, complement count zero and the complement 4s-z *absent* (both A and B zero); the other pair counts are either (1,2) or (2). Thus z!=3s/2, and z!=4s/3 (otherwise 4s-z=2z would have a forced self-pair state). Exact lattice A4 is4/9 for22/155,1/9 for23/151. For z<3s/2 there is a distinct forced coefficient A_(2z)=5/9 in (2s,3s), from one ordered diagonal pair. For z>3s/2 omit this coefficient from the finite sieve rather than assume its value.

**Trinomial leading and ninth-fraction price.** Let F=1+alpha X^r+X^R, reciprocal alpha, H(0)=eta<=22/27. For any e>=1, if the lead is early at z, its directed cross with the required position s is at least min(1,2-2eta)>=10/27>1/9, using H_s=1-eta F_s and H_z=1-eta. The lead cannot be at s because r precedes it. Thus this argument handles every e>=1 without assumptions about other pair sums above3s. If the little token is early, its coefficient <=1/9 by pairing with the other early unit at s or some z (the lead is already late). Consequently H has at least e+1 positive early positions, all but at most one units, and its actual first-interval coefficient sum satisfies
```
E_H >= e+1-eta/9.
```
In case of overlap the complemented coefficient has canonical mass >=M=2(d+2)-s3(u0-1), for eta=u0/3^d reduced, by §17.53 and alpha<=1/9. H_s>=1-eta/9>8/9, so the lead cannot be2s,3s or s+z, as it would violate A3,A4 or A_(2s+z)<=7/9. In the overlap case H2>=5/9-1/9=4/9, fractional mass>=2; H3>=A3-1/9 is positive fractional mass>=1 for23/151 and>=2 for22/155. A separate later leading is required. Total H positive raw mass bound is e+M+4 or e+M+5 respectively.

Without overlap F has no early positive index, H inherits all e+1 early units. The lead again avoids2s,3s,s+z. If r=2s, all shifted terms are inherited; for23/151 alpha<=1/9 from A3=2/9, so H2 mass>=2 and H3=A3-alpha positive mass>=1; for22/155 alpha<=1/3, H2 is positive fractional (at least one token) and H3>=4/9 mass>=2. If r=3s, H2 mass3, all shifted terms inherited, and H3 nonnegative (for22/155 actually mass>=2). If r is one of the shifted s+z, only that one direct term can reduce or erase a shifted coefficient and H2,H3 are inherited; otherwise those coefficients and all s+z are inherited. In every case the total with distinct later leading is >=2e+5. Therefore use the minimum of this and the overlap price, as well as the exact E lower rational sum above, at any original or inherited-profile root with unit D3 child. These are conservative necessary bounds and remain valid when A4 has decreased by peeling a factor, hence unlike the exact lattice test below they can propagate through the full positive-prefix root recursion.

**Exact off-midpoint lattice test for the original positive product.** At e=1, consider separately z<3s/2 and z>3s/2. Required positions are s,z,2s,s+z,3s,4s, and in the first case also2z; their exact A coefficients were given above. The ordered decompositions contributing at these positions are:
```
2s : (s,s)
s+z: (s,z),(z,s)
2z (if below3s): (z,z)
3s : (s,2s),(2s,s)
4s : (s,3s),(3s,s),(2s,2s).
```
The omitted complementary pair z+(4s-z) is absent by exact signature; any other earlier nonlattice in (s,2s) is absent, and two terms strictly above2s cannot sum to4s. The two special coincidences z=3s/2,4s/3 were excluded. Hence the deterministic quotient equations H_y=A_y-eta F_y-sum F_i H_(y-i) over precisely these pairs are exact at the listed positions. A lead at forced2z in the first regime is also impossible: its cross with H_s>8/9 would make A_(s+2z)>8/9, while the directed A,B contribution360 from (s,2z) bounds that coefficient<=7/9. Thus the lead is allowed only at4s or outside the listed positions; the little token may be at any one of them or outside. If a little token is outside the list it gives no direct or cross term in the displayed equations; their exact pair enumeration proves this (rather than assuming absence of all nonlattice support). For a counted token at y, its denominator exponent j is bounded by
```
j <= d(A_y)+floor((C+s3(eta)-s3(A_y))/2)-d(eta),
```
where C is opposite positive raw cap, by the earlier inverse-carry proof: at that earliest F positive index the equation is A_y=H_y+eta alpha. At counted early indices require j>=2. Enumerate each allowed r,j and lead choice (when both counted respect r<R), reject negative or >1 H coefficients, and add their canonical masses plus one leading reserve if the last counted positive H coefficient is fractional. Use exact ternary rational arithmetic. This allows other F or H positions outside the list, so is a necessary sieve.

**Replay and controls.** Start with §17.98's 23/151 26 rows/93 pairs/639 states and22/155 14 rows/48 pairs/282 states. Applying the exact e1 lattice test to original ordered unit-trinomial states only decreases the lists to:
```
23/151   15 rows 56 pairs 392 ordered states (136 distinct constant/cap tests)
22/155    9 rows 34 pairs 174 ordered states (62 distinct constant/cap tests).
```
Recompute the inherited-profile root descent with the new ninth-fraction rational and raw-price rule at all unit-trinomial product nodes (keep the existing nested count t2/t4, exact P/E, pair-price, and integral-factor peeling). Intersect with the above original e1 quotient states; no exact 4s test is applied to a peeled factor whose fourth coefficient may have changed. The resulting inventories are
```
23/151    9 rows 29 actual pairs 185 ordered states; 273 memoized inherited states
22/155    6 rows 18 actual pairs  91 ordered states; 109 memoized inherited states.
```
For independent partial-sieve control, use both peaks, eta in {7/9,19/27,13/27,2/3,4/9,10/27,1/3,1/9,1/27,22/27}, C in {5,8,11,14,17,20}, and compare the exact denominator-bound output of passing coefficient choices to direct enumeration j=0..20. All120 exact comparisons agree. Finiteness for unrestricted denominators follows from the inverse-carry proof, not the numerical cutoff in the control.

**Endpoint.** Five numerator peaks remain: 80/241,20/223,26/191,23/151,22/155. The two latter positive-chain inventories have been substantially reduced, but the remaining count states are still only necessary possibilities. Universal40 terms remains established; 41 terms open.


17.102. Exact finite prefix division with arbitrary token multiplicities and complete 23/151, 22/155 exclusion (24 December 2026).

**Overlap audit at 3ab3deb3745eb1aea8796e5b67df3b2619c5cfff.** Checked THEORY.md (9f2b40d4b02a53dda9457754aa1c628163256905), both topic indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), canonical prior §§17.31,49,53,67,71,74–78,88,90–101 (d73959ba69f3584ddabfad2224658124a36e8ed7), sparse-digit chambers (747a2dcc149d5f6aaa4e33cd4bad576564f04ec1), fixed-defect shells (a946f416a68d1cc9d331c22075cde6c7ff7278c6), and ranked-residue windows (1432b8b7ea4df15b918179b1df49deea418edafa). The old exact midpoint and off-midpoint tests use a single reciprocal nonleading token of a unit trinomial. Constant-conditioned E traces and first-interval exact pair automata are prior; they do not test all coupled subsequent positive coefficients on a fixed nonlattice arrangement at every actual product node. This is a strict synthesis, extending the coefficient test to arbitrary positive raw multiplicities and recursively enforcing the entire exact known prefix at each positive-constant child. It closes two enlarged-budget symbolic peak groups, not a numerical target. The established low-defect polynomial context remains [Altman](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna](https://arxiv.org/html/2111.00671v6); no external priority claim is made.

**General exact prefix division lemma.** Let a normalized positive product A=FH have constants alpha=F(0)>0 and beta=H(0)>0, each <=1. All coefficients are nonnegative ternary rationals <=1, all raw tokens reciprocal ternary powers. Suppose a finite ordered set I of positive exponent positions has known A coefficients and, for each y in I, every possible positive-positive decomposition i+j=y with both positions occupied in A is included in the supplied ordered pair list P_y, with i,j in I preceding y. Because constants are positive, every occupied positive position of either factor is occupied in A. Therefore these pair lists are sufficient for the exact restricted convolution in any positive factor of A, not just in the original product. Missing positive positions outside I are allowed but cannot affect these equations. Given earlier local F_i,H_j, put
```
B_y=A_y-sum_((i,j) in P_y) F_i H_j.
beta F_y+alpha H_y=B_y.
```
Discard B_y<0; for B_y=0 force both zero. For positive B_y, let f,h be remaining positive raw-token caps of F,H and write d(t),s3(t) for reduced ternary denominator exponent and canonical digit mass, including d(0)=s3(0)=0. A nonzero canonical F_y with denominator exponent j has d(beta F_y)=d(beta)+j. If this exceeds d(B_y), then the two summands must share that deepest fractional place. Addition produces a carry across every column from that place to the last occupied column of B_y. Each carry decreases mass by two. Using s3(beta F_y)<=s3(beta) f and s3(alpha H_y)<=s3(alpha) h gives
```
j <= d(B_y)-d(beta)
   + floor((f*s3(beta)+h*s3(alpha)-s3(B_y))/2).
```
When d(beta)+j<=d(B_y) use that simpler bound instead. Hence in all cases it suffices to enumerate canonical F_y with denominator exponents at most
```
J=max(0,d(B_y)-d(beta),
        d(B_y)-d(beta)+floor((f*s3(beta)+h*s3(alpha)-s3(B_y))/2)).
```
Enumerate F_y=0,1 or ternary fractions with digits 0,1,2 at exponents -1,...,-J, mass<=f and beta F_y<=B_y. Solve exactly H_y=(B_y-beta F_y)/alpha; reject negative/nonternary values, H_y>1 or mass>h. For reduced alpha=u/3^d with u coprime to3, the division is ternary iff the reduced numerator of the residual is divisible by u (multiplying by a power of three cannot create divisibility by u). Deduct canonical masses from f,h; retaining extra unused raw tokens relaxes the genuine count, not strengthens it. At the end of I, if a factor has no counted positive coefficient or its last counted positive coefficient is not one, reserve at least one still available positive raw token for its monic leading term. This necessity holds with unbounded degrees and denominators. It gives a finite exact *necessary* prefix sieve; it does not demand that every passing prefix extends to a polynomial.

**Recursive root sieve.** For a candidate raw state S=(b,D,t,c) and exact vector a=(a_y)_(y in I) of positive coefficients, use the actual constant-conditioned E trace of §§17.72,88,92 (record all feasible root alternatives, not only maximizing alternatives). Start by checking
```
sum_y s3(a_y)+leading_reserve <= D-t.
```
For t=0 retain the node conservatively after this test (the zeroed/shifted child may require a different arrangement); this cannot cause false exclusion. Otherwise require a feasible E(S) and the corresponding early sum bound on s,z. Each positive descendant is supported within the original A and hence has no earlier positive index below s; its sum over [s,2s) is bounded by the E envelope applied at its own first positive index, even when that index is later. For an unused-budget or constant-addition trace edge, keep exactly the same positive vector and recurse on its recorded child. For an actual product trace with child states S1,S2, orient the smaller positive cap as F and use the exact prefix division lemma, then recursively test *both* resulting child vectors in their own recorded states. Store a memo key containing the state and every exact coefficient in the ordered vector (including zeros and the arrangement's optional position). A node survives iff at least one edge has a passing pair of recursively compatible necessary vectors. Each recursive edge reduces budget. The root trace is exhaustive for the normalized grammar by the existing inverse-carry actual constant-partition proof; the new recursion never assumes that an arbitrary fractional profile is inherited unchanged through a product. Induction on supplied budget proves all exclusions sound. In particular the conservative zeroed terminal is not required to be realizable.

**Application to both off-midpoint peaks.** Sections 17.98–101 leave only e=1 in the inventories of 185 and91 ordered states, respectively. With s<z<2s, z!=3s/2,4s/3 and 4s-z absent, use the exact geometry of §17.101:
```
I=(s,z,2s,s+z,[2z if z<3s/2],3s,4s).
P_s=P_z=empty
P_2s={(s,s)}
P_(s+z)={(s,z),(z,s)}
P_2z={(z,z)} if listed
P_3s={(s,2s),(2s,s)}
P_4s={(s,3s),(3s,s),(2s,2s)}.
```
These lists are complete on the known positions even for descendant factors because originally absent supporting positions stay absent. On I the A coefficients are respectively 1,1,5/9,1/9,[5/9],2/9,1/9 for23/151, and 1,1,5/9,1/9,[5/9],7/9,4/9 for22/155. Both arrangements are tested, with no unneeded restriction on the shape of F's positive terms. Orient the unit-constant child first and apply arbitrary-token prefix division at the original positive product; the supplied D_F,D_H and t_F,t_H give its caps. The resulting state inventory shrinks to:
```
peak       rows pairs ordered states   distinct (eta,Fcap,Hcap) tests
23/151       3    7      26                       158
22/155       2    4       4                        70
```
All residual unit-constant children are D_F=3,t_F=1. In the standard row order (outer budget, outer constant count, b_F,b_H,t_F,t_H,M_F,M_H,eCap), the complete residual inventory, with e=1 fixed, is:
```
23/151
1,1,2,6,1,4,4,16,4: eta22/27 or20/27, D_H=14,15,16,17,18,20;
                       eta14/27, D_H=15,16,17,18,20
1,1,2,6,1,6,4,8,2: eta14/27, D_H=16,24
2,2,2,5,1,3,4,8,3: eta7/9 or19/27, D_H=13,14,16;
                      eta13/27, D_H=16
22/155
1,1,2,5,1,3,4,8,3: eta7/9,19/27,13/27, D_H=16
2,2,2,4,1,2,4,8,3: eta2/3, D_H=10.
```
For every passing original exact prefix division, recursively test the resulting H vector at its actual state. No assumption on F beyond the preceding necessary sieve is needed for this last exclusion. There are 177 passing prefix choices (counted with repeated states and both arrangements) in the 23/151 inventory, and ten in the 22/155 inventory. Across these tests the exact H recursion visits 227 memoized state/vector keys and 291 deduplicated root alternatives after mass/E checks (217 keys/274 alternatives for the first group). None of their product-root coefficient divisions survives to two complete child prefix vectors, and no accepted zeroed terminal is reached. Thus all 187 remaining original prefix choices fail. The result closes the two peak groups at the enlarged symbolic budget without a bound on exponent gaps.

**Replay pseudocode.**
```
PrefixPairs(a,alpha,beta,f,h):
    visit y in I in order:
        B=a[y]-sum(F[i]*H[j] for (i,j) in P[y])
        if B<0: return
        if B==0: candidates={(0,0)}
        else:
            J=bound above
            candidates=all canonical F with <=f digits, denom<=J,
                       0<=F<=1 and beta*F<=B
            H=(B-beta*F)/alpha; retain ternary 0<=H<=1, mass(H)<=h
        recurse with residual caps reduced by each canonical mass
    yield exact (F,H) only when final leading reserves fit

Test(S,a):
    memoize by S, arrangement, and vector
    reject if mass/reserve bound fails
    if t=0: retain conservatively (mass/reserve only)
    reject if E early-sum bound fails
    for all distinct feasible constant-conditioned root trace edges:
         unused/addition: if Test(child,a) retain
         product: for all PrefixPairs(a,alpha,beta,D1-t1,D2-t2):
                      if Test(S1,F) and Test(S2,H) retain
    reject
```
For the original application use the §17.101 list and actual supplied root states, not just independent maximal D values. As in the earlier traces, raw positive cap is D-t, and exact ternary rational arithmetic is used throughout.

**Independent controls.** For alpha in {1,1/3,2/3,7/9}, beta in {1,1/3,2/3,5/9}, B in {1,1/3,5/9,1/9,2/9}, f=1,2,3 and h=2,4, compare the coupled canonical exponent-bound choices restricted to both denominators <=5 with direct numerator enumeration on the denominator 3^5 grid and exact division. All 480 sets match. For the recursive sieve, s=4,z=5 or7, independently form (3^-d1+X^r1)(3^-d2+X^r2) with d1,d2=0,1,2 and r1,r2 in {4,z,8,4+z,12,16,19}. Discard products with coefficient>1 or occupied 4s-z. Compute exact known coefficient vectors by positive convolution. All 812 retained products are accepted in their actual (2,4,1,3^-(d1+d2)) states. These controls check the linear division enumeration and known feasible prefixes; the finite-denominator bound and budget induction, not these finite tests, justify general exclusion.

**Endpoint.** The only remaining budget39 peak groups are (a,x,y,p,q,u,v)=(19,14,6,4,5,80,241), (23,10,6,3,5,20,223), (23,11,5,3,5,26,191). Both 23/151 and22/155 are fully closed in this symbolic screen; the universal40-term theorem remains the proved endpoint and universal41 terms remains open. The generic finite prefix-division recursion is reusable for any exact finite arrangement with a complete positive convolution list, even without an integral-lattice support hypothesis.


17.103. Full two-intermediate prefix, zero-complement propagation and an exact shifted terminal screen for 20/223 (24 December 2026).

**Overlap audit at d92cda3c3632b08464fd918c33453c25e243c5dc.** Checked THEORY.md (db89d89cf7370e7603ba34d90c49d8e92e9aa867), both indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), canonical §§17.31,46,51,76–79,89,96–102 (6bf05947b582584fa7f118808e340352dbc849db), sparse-digit chambers (747a2dcc149d5f6aaa4e33cd4bad576564f04ec1), fixed-defect shells (a946f416a68d1cc9d331c22075cde6c7ff7278c6), ranked-residue windows (1432b8b7ea4df15b918179b1df49deea418edafa). Sections 17.76–78 give the exact two-intermediate arrangement at a smaller budget and §17.99 gives strengthened zeroed terminal caps. Section 17.102 supplies arbitrary-token exact prefix division including recursive positive-constant factors. This strict synthesis uses the zero fourth coefficient to propagate exact cross incompatibilities down every positive factor before enumerating the actual coefficient choices, and applies the first-fractional bound to robustly identified shifted terminal profiles. It materially narrows the enlarged 20/223 group; it does not close it. No numerical exponent target.

**Complete finite prefix when e=2.** By the earlier exact §17.77 arrangement the only possible indices are z1=4s/3,z2=3s/2. Scale to s=12 without assuming that degree supports are integral multiples of any fixed small unit. All early support is at 12,16,18. The following vector is exact:
```
index    12 16 18 24   28   30   32   34   36   48
A coeff   1  1  1 8/9  7/9  7/9  8/9  7/9  4/9  0
```
The exact ordered decompositions are generated by pairs of listed strictly positive indices adding to the target. Up to 36 this is complete because every occupied summand is >=12, all support in [12,24) is known, and the only remaining lower summand needed at36 is24. At48, either both summands are24, or one is in [12,24) with complement 36,32,30 respectively; all are in the list. Thus missing support at other real or integral positions cannot influence any displayed equation. In particular at48 the seven directed pairs are (12,36),(36,12),(16,32),(32,16),(18,30),(30,18),(24,24). Because A4=0, every such cross is zero.

**Forward zero restrictions for arbitrary prefix division.** Given any known exact nonnegative vector a on a complete ordered prefix I and a positive-constant product F H, every position y with a_y=0 has F_y=H_y=0 and F_i H_j=0 for every ordered pair (i,j) in P_y. When selecting a new index i in §17.102's division recursion, set the candidate F_i mass cap to zero if any earlier selected H_j>0 has (i,j) in one of these zero lists; symmetrically force H_i=0 when an earlier F_j>0 has (j,i) in such a list. Reject simultaneous F_i,H_i>0 if (i,i) occurs. Keep the real residual caps unchanged except for the actual selected digit masses: the zero restriction is local to i. These tests are exact consequences of nonnegativity, so the carry denominator bound and exact coefficient enumeration from §17.102 are unchanged. At each recursive positive factor product regenerate the zero lists from its actual vector (which can acquire additional zeros); never infer a nonzero coefficient from a zero constraint. All product-root traces, additive/unused descent and leading reserves remain as before. The optimization avoids many branches which would otherwise fail much later at index48.

**Shifted terminal test.** At any zero-constant terminal with known vector as above, if a_12=1, every a_16,a_18 is zero or one, and a_24=8/9, then the least occupied index is12 and, after removing that monomial, the normalized constant is one and its first fractional coefficient is8/9. No other index <24 can be occupied because the terminal descends through positive factors (support containment) and constant-only additions. Hence apply §17.99's established shifted bound: impossible at b<=4, D<=9 at b5, D<=21 and D!=20 at b6. This does not require a hypothesis on the terminal's shifted raw constant count, and does not reset its supplied budget. If this specific profile is not established, retain the zeroed terminal conservatively after its mass/leading-reserve check as in §17.102. This is a necessary exclusion only.

**Bounded exact replay, no timeout-as-exclusion.** Start from the complete §17.99 20/223 inventory (31 rows,76 constant pairs,2166 ordered states) after the conservative inherited-profile recursion. Its e distribution is 1369,484,154,74,42,38,2,2,1 at e=2,...,10. Retain every e>=3 unchanged; no assumption about their arrangements is made. For each e2 state use its actual ordered factor constants and exact J counts, the vector and pair lists above, and the positive-prefix root recursion. Orient the factor with smaller positive raw cap first. Memoize by exact state and complete coefficient vector, and cache canonical choice sets by the residual, both constants and both remaining caps. For deterministic resource bounding count invocations of the ternary digit enumeration recursion, prefix position recursion, and state test (one unit each); if a distinct top-level ordered state-pair computation exceeds300,000 such units retain it as unresolved, never as false. Cache only completed exact results; retain the budget-exhausted top-level pair separately. Process the supplied input in prior stored row and state order. This bounded run without the new shifted-terminal test gives:
```
e2 ordered states examined                 1369
distinct unordered factor-state pairs     1105
proved excluded                           1316
passing necessary prefix test                 9
budget-exhausted                             44
```
The recursive table visits 4298 state/vector visits not yet memoized (including tests revisited after an interrupted computation), 14169 root alternatives, 17880 completed prefix-pair paths and 312 conservative zeroed terminal visits. Counts of internal visits are replay diagnostics, not claims of distinct mathematical states.

The nine passing necessary prefix states all have F=(b,D,t,c)=(1,2,1,1). Their H states are exactly:
```
(8,27,3,19/27),(8,35,3,19/27),(8,27,3,11/27),(8,35,3,11/27),
(7,26,2,2/3),(7,26,2,10/27),(7,26,2,2/27),
(6,25,1,1/3),(6,25,1,1/27).
```
Re-evaluate these nine with the shifted-terminal test enabled, using the same exact coefficient and trace recursion and deterministic cap. Each computation completes with false. No other previous false result can become true under this stronger necessary condition. Exactly 44 e2 ordered states remain unresolved from the bounded replay; these are *not* passing necessary prefix witnesses. The complete unresolved factor states, first given as F=(b,D,t,c), with H's budget and t fixed per row, are:
```
F=(3,6,1,1); H=(6,D,3,eta), eta in {19/27,11/27}, D in {25,26,28,32}.
F=(4,8,1,1); H=(5,16,3,eta), eta in {19/27,11/27}.
F=(4,9,1,1); H=(5,D,3,eta), eta in {19/27,11/27}, D in {11,12,13,14,16}.
F=(4,10,1,1) or (4,12,1,1); H=(5,D,3,eta), eta in {19/27,11/27}, D in {10,11,12,13,14,16}.
```
There are 8+2+10+24=44. Every other e2 state in the actual input is rigorously excluded, not merely untested. Together with the 797 unchanged higher-cardinality states the current 20/223 residual inventory is 841 ordered states, versus2166 previously. The unresolved e2 group has a concise exact count interface suitable for specialized factor-shape recursion, while e3+ requires its own arrangement/profile audit.

**Controls.** Independently form (3^-d1+X^r1)(3^-d2+X^r2) with d1,d2=0,1,2 and r1,r2 in {12,16,18,24,28,30,32,34,36,48,60}. Discard products with any coefficient >1; compute actual coefficients in the ten-position vector by direct positive convolution. All1034 retained product prefixes pass the strengthened product sieve in their actual two budget-one constant-count states; 792 have a zero at48. The controls exercise zero propagation and exact coupled coefficient division without false exclusions. The general proof rests on support inheritance, nonnegative cross products, the finite carry bound, and the earlier shifted-terminal theorem.

**Endpoint.** Three symbolic peak groups remain, 80/241,20/223,26/191. The universal40-term endpoint remains proved; 41 terms open. This result narrows 20/223's e2 part from1369 to44 unresolved actual count states, with no false elimination due to computational limits.


17.104. Exact coefficient-path transducer and associative rejection certificates: complete e=2 closure for 20/223 (24 December 2026).

**Overlap audit at 3499369613fcfc1227ad0f7b7d8e1323070ca17a.** Checked THEORY.md (ed4c09e486e8759c1eec7455536d4762884aec40), both topic indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), canonical §§17.31,72,77–79,91,92,99,102–103 (8bf6fb57626ad4e3ebee6e3699a23a6afec82f65), sparse-digit chambers (747a2dcc149d5f6aaa4e33cd4bad576564f04ec1), fixed-defect shells (a946f416a68d1cc9d331c22075cde6c7ff7278c6), ranked-residue windows (1432b8b7ea4df15b918179b1df49deea418edafa). Section 17.91 uses a finite remainder automaton for Pareto digit-mass prices, not complete rational coefficient reconstruction. Section 17.102 reconstructs all actual coefficients but enumerates bounded digit vectors before checking the opposite coefficient. Section 17.103 retains resource-exhausted states without treating them as false. The strict synthesis here is to recover every accepting labeled value path with a joint finite-horizon automaton, and then handle the last incomplete computations by a distinct exact reassociation witness into already rejected states. This is a general finite-state theory and closes a bounded symbolic arrangement; no fixed numerical exponent.

**Finite coefficient-path theorem.** For positive constants a,b<=1, target B>=0 and canonical positive mass caps f,h, consider b F+a H=B, 0<=F,H<=1, ternary rational F,H. For B=0 only F=H=0 is possible. For B>0 use §17.102's carry bound for the deepest denominator of either coefficient. Define
```
L0=floor((f*s3(b)+h*s3(a)-s3(B))/2)
J_F=max(0,d(B)-d(b),d(B)-d(b)+L0)
J_H=max(0,d(B)-d(a),d(B)-d(a)+L0)
L=max(J_F,J_H).
```
Clear the denominators of a,b,B with D=max(d(a),d(b),d(B)), setting U=3^D b,V=3^D a,W=3^D B, positive integers U,V and nonnegative integer W. Use canonical integer flags i,j in {0,1}, consuming i,j units of the caps. If i=1 then every fractional F digit is zero, and if j=1 the same for H. Otherwise digits are in {0,1,2}. The initial residual is r_0=W-U i-V j. After choosing fractional digits x_k,y_k at position k, update
```
r_k=3 r_(k-1)-U x_k-V y_k,
remaining budgets (f',h')=(f'-x_k,h'-y_k).
```
Forbid x_k>0 at k>J_F and y_k>0 at k>J_H. Require r_k>=0 and no greater than U+V, dropping the corresponding coefficient from the bound if its integer flag is one, its denominator limit is exhausted, or its remaining mass is zero. These bounds follow from the remaining fractional tail of each number being in [0,1); permitting equality is conservative for intermediate states. Accept as soon as r_k=0; positivity ensures that every subsequent digit must then be zero. After k=L reject every nonzero residual.

This is exactly equivalent to the coupled coefficient equation: by prefix expansion r_k is the remaining weighted fractional tail rescaled by 3^k. Every canonical solution gives a valid path satisfying the denominator bounds, and every accepted path telescopes to bF+aH=B. Distinct accepted digit paths (with trailing zeros truncated at acceptance) reconstruct distinct rational pairs, including integer flags. There is no Pareto deletion of values: if their masses match but coefficients differ, later convolutions can distinguish them and both are retained. The previous mass-only automaton is recovered by projecting these paths and Pareto-minimizing (where that weaker output is sufficient).

**Constructive algorithm and bounds.** For fixed integer flags, memoize Boolean viability by (k,r,f',h'), reject over-budget or out-of-horizon states, and evaluate the at most nine digit transitions. Then traverse only viable edges, carrying digit-prefix numerators to reconstruct actual coefficient choices. This is a finite DAG. Per integer-flag pair it has at most (L+1)(U+V+1)(f+1)(h+1) states. The bound is pseudopolynomial in cleared integer constants, not a bit-polynomial guarantee; the number of output pairs can also be large. Once viability is known, enumeration visits at most O(L) labeled prefixes per emitted pair (plus constant work per considered branch). All integer arithmetic can use arbitrary precision. In the outer prefix recursion of §17.102 preserve the actual pair of reconstructed coefficients and its two masses; no unproven quotienting across histories is used.

The two exact tests therefore agree on the full set, not merely the best digit price:
```
Direct: enumerate canonical F of denominator <= J_F, set H=(B-bF)/a,
        test ternary divisibility, unit bound and both mass caps.
Transducer: use the two flags and bounded residual digit paths above,
             output every accepted rational (F,H) with canonical masses.
```
The transducer integrates the joint equation before each digit choice, can share precisely equivalent suffix computations even when prefixes differ, and still preserves those distinct prefixes for actual later coefficients.

**General reassociation rejection certificate.** Suppose a normalized positive product F H with declared budgets b_F,b_H, exact raw states of both factors, and a fixed required whole-polynomial prefix could exist. If an exhaustive constant-conditioned root classification says F is a product F1 F2 of positive-constant factors, then both parenthesizations F1(F2 H) and F2(F1 H) have exactly the same product polynomial. The new budget bound is the sum of the regrouped budgets; raw total and raw constant counts multiply, actual constants multiply, and no digit-collision assumption enters because the raw counts are before composition/carries. All new positive factors obey the coefficient cap <=1: e.g. every coefficient of F2 H appears shifted by the monic leading term of F1 in their product, so positivity forces it <=1. Thus an exact rejection certificate for either regrouped state at the same whole-polynomial prefix also rejects the original possibility. If every alternative of the exhaustive F root trace admits such a rejected regrouping, the original state is impossible, regardless of any bounded computation that failed to finish on that state. This is a strict extension of merely peeling a unit binomial when inherited coefficients remain fixed: it reuses the *same whole product* prefix, not a guessed child prefix, so it needs no additional inheritance assumption. It also does not rely on the absence of a state from an incomplete inventory: use an actual proved rejection of each regrouped state.

**20/223 e2 replay.** Retain §17.103's exact complete ten-position prefix, zero-complement forward restrictions, exact root traces and safely identified shifted-terminal bound. Among the 44 resource-exhausted states listed there, replace only the inner exact coefficient enumeration by the transducer. Evaluate each with a cap of two million recursive work units (digit viability and reconstruction calls, prefix walk and state tests); completed Boolean memo/cache results are reusable, while an interrupted top-level pair remains unresolved. Of the44, forty computations complete with false and four hit the cap. There are no completed true states. The four incomplete pairs are:
```
F=(3,6,1,1),  H=(6,32,3,eta), eta=19/27 or11/27
F=(4,12,1,1), H=(5,16,3,eta), eta=19/27 or11/27.
```
No exclusion is inferred from the cap. At F=(3,6,1,1) the only exact root is the product of a unit binomial of state (1,2,1,1) and state (2,3,1,1) (both orientations). At F=(4,12,1,1) the only roots are (1,2,1,1)*(3,6,1,1) or (2,3,1,1)*(2,4,1,1), both orientations. The latter budget-two D4,t1 constant-one factor is saturated, hence a product of two unit binomials by §17.51. These lists follow from the complete exact J/E constant-conditioned trace; neither unused nor constant-addition roots attain the indicated counts. Therefore every one of the four possibilities admits a unit-binomial reassociation with factor states
```
(1,2,1,1) * (8,96,3,eta), eta=19/27 or11/27.
```
Indeed the opposite raw count is (6/2)*32=96 or (12/2)*16=96, its budget is 3+6-1=8 or4+5-1=8, and its constant data stay t=3,c=eta. These two exact pairs already appear and were fully rejected (not cutoff) in §17.103's first row (1,1,1,8,1,3,2,64,31). Independently rerun both exact regrouped pairs with the new transducer and two-million-unit cap; both complete with false. By the reassociation certificate all four incomplete original pairs are excluded. This closes every e=2 state at 20/223, including the enlarged x<=10 budget. The remaining higher-cardinality inventory, unchanged by this replay, is 797 ordered states: e3=484,e4=154,e5=74,e6=42,e7=38,e8=2,e9=2,e10=1.

**Independent exact controls.** For a in {1,1/3,2/3,7/9}, b in {1,1/3,2/3,5/9,19/27}, B in {1,1/3,5/9,1/9,2/9,8/9}, f=1,2,3,4 and h=2,4,6, compare the full sets of canonical rational coefficient pairs and both masses from direct denominator-bounded enumeration and the labeled transducer. All1440 match exactly; no bounded comparison is used to justify the general horizon, which follows from the carry theorem. Recheck §17.103's independently constructed binomial product prefixes on the complete ten-position geometry; all1034 known feasible product controls are accepted, including792 with fourth coefficient zero. These are distinct exact equation and recursive fixture controls, not tests of an exponent frontier.

**Endpoint.** Three symbolic peak groups 80/241,20/223,26/191 remain. The 20/223 e2 arrangement is fully closed, leaving only e>=3 in that group. The universal40-term theorem is established; 41 terms remains open. The complete digit-path transducer and associative rejection certificate are reusable exact structural algorithms for general positive normalized arithmetic trees satisfying the stated raw-token and convolution hypotheses.


17.105. Complete enlarged 26/191 exclusion by nested unit counts, exact trinomial overlap and reassociation (24 December 2026).

**Overlap audit at 4b924c1ff07143d03d23de6c40a957535cca502e.** Checked THEORY.md (adf0784d782053ceedd0543d650bddb0782e73d6), both topic indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), canonical §§17.31,52–53,62,67,72–73,85,89,90–92,98–104 (d62519695f4cf7f099ac6bc7cef39cb33c260ef1), sparse-digit chambers (747a2dcc149d5f6aaa4e33cd4bad576564f04ec1), fixed-defect shells (a946f416a68d1cc9d331c22075cde6c7ff7278c6), ranked-residue windows (1432b8b7ea4df15b918179b1df49deea418edafa). Earlier §§17.72–73 close this peak at x<=10, not the enlarged x<=11. Previous nested count/actual-mass screens treat other first fractional and shifted-state values. The new strict synthesis uses the actual 26/191 directed cross caps and an exact common little-token coefficient equation, then reassociates its only remaining saturated high shape into a proved impossible profile. No exponent target.

**Inherited profile and stronger cross cap.** In the 26/191 peak, the first/second states are (9,18),(7,14), so A_s=1,A_2s=7/9. As in §§17.72,85 every passing signature has e>=4, every early occupied coefficient is one, every shifted s+z has state (9-2n,18-4n) for n=2,3,4 and hence coefficient5/9,1/3,1/9 respectively. The first shifted coefficient is5/9. The third states are (3,33) or (1,29), so A3s<=1/3 and is positive fractional. At every sum of two early occupied positions, even the self-pair's cross162 exceeds the coefficient-one capacity156, so its A coefficient is strictly less than one. At2s+z the directed pair (2s,z) contributes252, and the distinct directed pair (s,s+z) contributes at least36 because the latter state has numerator>=1 and companion numerator twice that. Their sum>=288 implies A_(2s+z)<=6/9=2/3 (a numerator7 would already cost 7*191+3*288>2187). At4s the lattice cross from (s,3s) in both orders and (2s,2s) is at least 9*29+18+7*14=377, hence A4s<=5/9. Extra nonlattice crosses can only lower these upper bounds.

Any unit binomial in a positive product carrying this profile has degree strictly above2s and unequal to every s+z and3s. Indeed an early shift would produce a unit at a sum with another inherited early unit; at2s it would produce a unit at3s, at s+z it would do so at2s+z, and at3s at4s. The specific upper bounds above forbid all. The opposite factor inherits the early positions,2s,all shifted s+z and3s (shifted positive terms from a degree>2s cannot reach <=3s); its positive coefficients are <=A. This also permits successive removal of saturated unit-binomial products. Counting mass e+1 at the early positions,3 at2s, at least e+2 from the shifted positions,1 at3s, plus a later monic leading gives w=2e+8. On a zeroed child carrying this profile, monomial extraction gives constant one, all earlier occupied coefficients integral, and first fractional coefficient7/9 of mass3. The any-budget above-half prefix theorem (§17.89) excludes D>2^(b-1), not just for small budgets. Use this necessary cap at every such terminal.

**Unit-trinomial coarse price.** Let F=1+lambda X^r+X^R, lambda reciprocal, H(0)=eta. At least e+1>=5 early units, so one early location exclusive to H exists even if both positive F positions are early. The lead cannot be early because pairing with another exclusive H unit would yield coefficient>=1 at a forbidden early pair sum. If r is early, lambda<=1/3 by the same argument with the small term, H_r=1-eta lambda, and all other early H coefficients equal one. Thus the exact early sum is >=e+1-eta/3 and the positive raw count before any later position is >=e+M, where M=2(d+1)-s3(u-1) for eta=u/3^d in reduced form; §17.53 supplies the formula. In the overlap case R cannot be2s because H_s>=1-eta/3>=2/3>A3s, and H2s>=4/9, mass>=2. A later leading unit gives H positive mass >=e+M+3. Without overlap all early units are inherited, the lead is excluded from2s, all shifted s+z and3s. If r=2s then lambda<=1/3 from A3s and all shifted coefficients are inherited; otherwise H2s is unchanged and at most one shifted coefficient loses mass (drop that coefficient's lower bound entirely, losing at most three from the mass lower bound e+2, whose first summand is3 and all others1). Including the later lead yields at least2e+4. Therefore impose the minimum of the two mass bounds and the exact rational early-sum lower bound, even when the profile is inherited after a positive constant addition or integral factor removal. The lead-at2s argument in the overlap case does not require ruling out all other lead positions yet.

**Actual recursive replay.** Start from §17.91's 26/191 ordered inventory of21 rows,101 actual constant pairs,2608 ordered (e,D1,D2) states, with e=4,...,14. Retain the exact actual raw/count J/E/P trace and the paired digit-price/leading-reserve automaton for repeated early units, with diagonal/pair caps7/9,5/9. At every root apply the nested t2,t4 count bounds of §17.98 (for l=e+1 early units, D<=2^(b-1)+[b>=l+1]2^(b-l-1) at t2, D<=2^(b-1) at t4), plus the preceding trinomial price in either orientation. Recurse on the same inherited profile at unused/constant-addition steps and after removing a unit binomial or saturated unit-binomial product; use w=2e+8 and the any-budget zeroed cap. Do not recurse as if the full profile were preserved across an arbitrary nonintegral product; retain it conservatively if all pair tests pass.

The result is2230 memoized inherited-profile states, with exactly four top rows, eight actual row/constant pairs, and sixteen ordered states, all e=4. Orient F with constant one first; the complete inventory, in row notation of §17.98, is:
```
b,k0,x,y,h,l,M1,M2,eCap  eta        (D_F,D_H)
1,1,2,8,1,5,4,32,8      25/27      (3,16),(3,17),(3,18),(3,30)
                         23/27      (3,16),(3,17),(3,18)
                         17/27      (3,31)
1,1,3,7,1,5,8,16,4      17/27      (4,19),(5,19),(6,19)
2,2,2,7,1,4,4,32,8      8/9        (3,15),(3,16)
                         22/27      (3,16)
                         8/27       (3,30)
3,3,2,6,1,3,4,16,7      7/9        (3,14).
```

**All thirteen trinomial states fail.** In a unit trinomial H must have at least four early units, even when its little token overlaps. Compute the exact actual-count pure-unit envelope P(H;1) of §17.91: it equals three at the three high-count opposite states (8,30,5,25/27),(8,31,5,17/27),(7,30,4,8/27), so these fail immediately. In every other listed trinomial state it equals four, so there must be exactly one early overlap; the case of five exclusive H units is impossible. Write lambda=3^-j,j>=1. Now eta<1 implies H_s>2/3. The *stronger* directed cap established above forbids the lead at every s+z, and the fourth cap forbids it at3s. In particular neither the lead nor a second little token can alter the following two exact equations:
```
H2s = 7/9 - [r=s] lambda (1-eta lambda),
H_(s+z1) = 5/9 - [r=s or r=z1] lambda.
```
For the first shifted sum there is no earlier intermediate pair: the known ordered pair is (s,z1) and its reversal, and if F_r occurs there the opposite early index is exclusive to H, hence has coefficient one. Both displayed H coefficients remain positive fractional. Let C=D_H-t_H, E=E(H) its actual early mass envelope, and c=1-eta lambda. Enumerate j=1,...,C (s3(c)>=2j, so this includes every allowed denominator). Require e+s3(c)<=C and e+c<=E. For each of r=s,z1,later intermediate, the following is a necessary raw mass:
```
e+s3(c)+s3(H2s)+s3(H_(s+z1))+1+[j>=3](e-1).
```
The extra unit counts the later monic leading term, since H2s and the first shifted coefficient are fractional. At j>=3 every other shifted coefficient remains positive after subtracting at most lambda<=1/27 (all A_(s+z)>=1/9 and the lead is excluded), which justifies the final term. At j=1,2 omit all these additional coefficients conservatively. This is an unbounded-denominator proof, not an approximate token test.

Using the exact E values from the root traces gives the following per-group minimum under the early tests (a smaller possible mass is not inferred from an unrealizable coefficient arrangement):
```
eta      b_H,t_H   D_H           caps C       minimum necessary mass
25/27      8,5     16,17,18      11,12,13           14,14,14
23/27      8,5     16,17,18      11,12,13           14,14,14
8/9        7,4     15,16         11,12              13,13
22/27      7,4     16            12                 15
7/9        6,3     14            11                 14
```
Every one exceeds the corresponding cap. As an independent exact arithmetic replay, clear denominators directly: c=(3^(d+j)-u)/3^(d+j); for r=s use numerator 7*3^(d+2j-2)-(3^(d+j)-u) at denominator 3^(d+2j), and for r=s,z1 subtract 3^-j from 5/9; otherwise use the unchanged coefficient. Exact integer scaling of the early E inequality and canonical digit extraction agree on all33 admissible location/token test cases with the rational computation. No empirical cutoff is needed.

**The remaining three states.** They share opposite state H=(7,19,5,17/27), cap14, whose actual P(H;1)=2. For F with D_F=4 or5,t_F=1 there are at most three or four positive raw tokens, so among five early units at least one is exclusive to H. The lead cannot be early (it would pair with another exclusive unit), leaving at most two or three nonleading tokens. With D_F=4 there must be at least three exclusive H early units, contradiction. With D_F=5 exactly three distinct early F overlaps are required, all three nonleading tokens occurring singly there. Each is <=1/3 by pairing with an exclusive H unit; its matching H coefficient has canonical mass >=2*(3+1)-s3(16)=4. The two remaining H units plus these three fractional coefficients consume at least14 positive raw tokens. The single F lead cannot be2s because H_s>=1-17/81>2/3 while A3s<=1/3. Thus H2s>=7/9-1/3=4/9 is a further distinct positive coefficient, contradiction.

For D_F=6 and b_F=3 the exact constant-one state is a unit binomial times a b2,D3,t1 unit trinomial (complete root trace; see §17.104). Reassociate without changing the required whole prefix via the general associative rejection theorem, yielding
```
(1,2,1,1) * (9,57,5,17/27).
```
This exact pair is present at e=4 in the original row (1,1,1,9,1,5,2,64,16). Its opposite P(H;1)=4<5, but the unit-binomial degree restriction forces inheritance of all five early units. The regrouped profile is therefore impossible (independently its recursive profile test returns false). This excludes the last state.

**Endpoint.** The complete 26/191 group at x<=11 is closed, as are its already established zeroed modes. Every higher e was included in the actual-count replay, not removed by assuming small gaps. Only two budget39 peak groups remain: (19,14,6,4,5,80,241) and (23,10,6,3,5,20,223). Universal40 terms remains proved; universal41 terms is open until both symbolic groups close. The new directed-cross-plus-common-overlap pricing and exact inherited raw-count recursion are reusable in general normalized polynomial formulas, with no numerical exponent computation.


17.106. Strict pair-unit allocation and complete three-intermediate exclusion of 20/223 (24 December 2026).

**Overlap audit at 000c0a614a8476dbd865caf78edfdb3b26a25ef5.** Checked THEORY.md (8c3b23ce5162e7f325327dc63f5f52ce26998b17), both topic indexes (4402ce55a2b2423c89ae5041231e53142ad81d1c,b70933db8e5da7efa6a17394567de4e3cfd70a4a), canonical §§17.31,46,51,56,72,76–78,91–92,98–105 (a4c542a8ead485b8e20d1b9d3f94a304899d802e), sparse-digit chambers (747a2dcc149d5f6aaa4e33cd4bad576564f04ec1), fixed-defect shells (a946f416a68d1cc9d331c22075cde6c7ff7278c6), ranked-residue windows (1432b8b7ea4df15b918179b1df49deea418edafa). Earlier §17.91's digit-price automaton only remembers an OR flag for a unit coefficient in each factor, and its independent maximum support tests do not force simultaneous unit multiplicities. Sections 17.51,56 give six exact e3 signatures; they forget pair identities and do not run complete recursive prefix division on the ten full arrangements at enlarged budget. The strict synthesis here joins a unit allocation automaton, the exact pair-identities arrangement, the coefficient-path transducer, and a small-shape rational mass exclusion. It closes the enlarged e3 slice and tightens larger e without exponent enumeration.

**Strict-pair unit allocation lemma.** Let A=F H have positive constants and a set E of n occupied early coefficients all equal to one; suppose A_(x+y)<1 for every x,y in E, including x=y, as in 20/223. Then the two factors cannot *both* contain any coefficient one at positions in E. Indeed if F_x=1,H_y=1, their product alone supplies a unit at x+y, contrary to strictness, irrespective of x=y or other positive contributions. Thus in the repeated linear coefficient-pair options of §17.91 retain the counts u_F,u_H of exact unit coefficients, not just Boolean flags. Each has an exact-count pure-unit upper bound P(F;1),P(H;1) from §17.90. Increment the two counts with the integer flags of each accepted pair; reject as soon as their product is positive or either exceeds its own bound. Track the two cumulative canonical masses and the usual later-leading reserve if the respective unit count is zero. For each fixed (u_F,u_H) Pareto-minimize the two masses, because these are the only remaining coordinates used in this particular necessary screen. This is an exact finite feasibility test for the retained statistics, not an assertion that passing coefficients and their pair sums are jointly realizable. The rule propagates through any inherited profile where all original early occupied units survive and all corresponding pair-sum upper bounds remain strict.

For a unit-constant trinomial F in any such profile with n>=3, the leading term of F cannot be early: among n positions some unit is exclusive to H, and the lead would pair with it. At most one early position overlaps, so P(H;1)>=n-1 and E_H>=n-eta/3 are necessary (the little token in an overlap is <=1/3). Propagate these exact count requirements and §17.77's stronger full pair-sum price for e3/e4 at every retained trinomial root. Reuse the exact inherited-profile recursion of §17.99 with w(3)=24 and w(e)=e+15 for e>=4, using the same nested high-count tests, positive branch coefficient-one bound, actual constant partitions and zeroed first-fractional terminal caps.

Start from the 797 e>=3 ordered states of §17.104. The new allocation and trinomial tests, applied at original and inherited-profile product nodes, leave22 rows/59 actual pairs/726 ordered states (131 memoized inherited states), with cardinality distribution
```
e     3   4  5  6  7  8  9  10
old 484 154 74 42 38  2  2   1
new 432 136 73 42 38  2  2   1.
```
As an independent check of the new unit-count Pareto DP, use a in {1,2/3,1/3}, b in {1,2/3,19/27,1/27}, n=2,3,4, equal mass caps2,4,6, and unit-count bounds (0,n),(n,0),(1,2),(n,n). Generate the exact §17.91 local options and directly enumerate ordered combinations with full masses and counts. All432 Boolean feasibility results agree with the unit-count DP.

**Complete e3 arrangements.** Normalize s=1, with three intermediate z1<z2<z3 in (1,2). Reuse exactly the arrangement method and vertices of §17.51, but store the ordered pair identities within each distinct sum below3, including whether a sum equals a complement 4-z_j, instead of discarding them after the signature. Replay all intersections of three of the40 primitive hyperplanes within the closed simplex, giving71 vertices at common scale27720. Barycenters of all combinations of one through four vertices, with strict order, number33,2128,55527,966818 respectively; there are178 original signatures. By the interval coincidence argument every admissible real arrangement is represented, since each face has a barycenter of an affinely independent set of its vertices. Among the six passing signatures, every one has m=1 at3s (a unique self-pair at an early midpoint), and its three complement ordered counts are a permutation of (1,2,0). At4s, the known base cross is 9*(4+31)+8*8=379; nonzero complement counts1 and2 add 18*8+18*7=270. The complement with n=0 must be absent: a nonzero (9,9) state there adds162, exceeding the remaining cross allowance729-649=80. Thus A4=0 (state (0,12) for total cross649).

Store each arrangement as an ordered list of groups of unordered early pair identities with a common sum in [2,3), their ordered multiplicities and complement identity. Exactly ten distinct patterns survive, whose normalized representatives (z1,z2,z3;s) in replay order are:
```
(36960,41580,50820;27720)
(36960,39270,41580;27720)
(60060,73920,83160;55440)
(73920,83160,97020;55440)
(73920,83160,106260;55440)
(73920,83160,87780;55440)
(71610,73920,83160;55440)
(73920,76230,83160;55440)
(66990,73920,83160;55440)
(73920,80850,83160;55440).
```
These representatives are merely labels for finite incidence patterns, not an assumed denominator or degree cutoff. The known coefficient vector includes early units, all forced pair sums below3s with coefficient (9-n(y))/9, the absent complement coordinate with value zero, A3=4/9 and A4=0. The ordered positive pair list at each known position is obtained from the listed indices summing to it. Completeness holds for positions below3s since all contributing smaller indices are in the first interval; at3s add the (s,2s) pair and the unique intermediate self-pair. At4s the only possibilities are (s,3s), (2s,2s) and first-interval complements (in both directions for distinct positions). No unknown supporting position outside the list can contribute to these equations. The ten positive canonical mass lower bounds including leading reserve are24,32,37,27,27,30,37,37,37,37.

**Exact prefix replay with bounded work.** For the432 ordered e3 states (375 distinct unordered factor-state pairs) after the new allocation test, apply §17.104's full-value digit transducer, zero-complement propagation and recursive child vector checks to each of the ten patterns. At a zeroed terminal, if first coefficient at s is one, all intermediate occupied coefficients are units and coefficient2s is8/9, apply §17.99's shifted bound as in §17.103; otherwise retain the terminal conservatively. The known zero complement is included as an actual zero at descendant factors. Use deterministic cap100,000 recursive work units for each top pair/pattern, retaining any resource-exhausted result, never rejecting it; a state fails only if all patterns fail. For each of the ten arrangements 416 ordered states are fully rejected, no computation completes true, and the same16 states hit the cap. Here is their complete oriented raw state inventory, with F(0)=1 and e=3:
```
F=(2,3,1,1): H=(7,D,3,19/27), D=56,64
F=(3,4,1,1): H=(6,32,3,19/27)
F=(3,5,1,1): H=(6,D,3,19/27), D=25,26,28,32
F=(3,6,1,1): H=(6,D,3,19/27), D=21,22,24,25,26,28,32
               H=(6,20,3,11/27) or H=(5,17,2,2/3).
```
We next close them using specialized exact mathematical constraints, not the resource cap.

**Fourteen non-trinomial states.** For F=(3,6,1,1) its only root is a unit binomial times a b2,D3,t1 constant-one trinomial. Reassociate the full product to remove the unit binomial. The remaining product inherits the complete early/pair profile by §17.56, and hence must satisfy the actual complemented early-sum requirement E_H>=4-eta/3 for the trinomial opposite H. The seven eta19/27 states have exact E values in D order21,22,24,25,26,28,32 equal83/27,73/27,28/9,3,82/27,83/27,28/9; eta11/27 has E=76/27, eta2/3 has E=2. Each is strictly below the required sum; all nine fail.

For D_F=4 the lead cannot be early because there are four early units and only three positive raw tokens, so some other unit is exclusive to H. With the lead late, any early F raw token must be strictly subunit (else it pairs with an exclusive H unit, violating strictness), hence <=1/3. There are at most two such tokens. The exact H early coefficient sum is at least4-2 eta/3, above the actual E_H=28/9 for eta19/27,D_H=32.

For D_F=5,b_F=3,t=1, the complete root is a unit addition over a shifted saturated budget-two child, so F=1+X^r(X^a+alpha)(X^b+beta) with reciprocal alpha,beta and a,b>0. If the lead is early, every early index must be occupied by F (otherwise it pairs with an exclusive H unit). There are four positive raw tokens, so they occupy four distinct early positions. For any other early F coefficient lambda, its directed cross with the lead is 1+lambda(1-2eta) and must be <=7/9, because the two distinct ordered early pairs contribute cross>=162, exceeding even the numerator8 capacity for 20/223. At eta19/27 this forces lambda>=6/11>1/3; a single reciprocal token must be one. Thus all four positive F coefficients equal one, and all four H early coefficients equal8/27. But the shifted two-binomial positive exponents form a parallelogram: s+z3=z1+z2. At this sum their four directed products contribute32/27>1, impossible. This also covers the possibility of equal internal shifts, since equal shifts would give fewer than four distinct early positions. Hence the lead is late. Then at most three nonleading tokens are early, leaving an exclusive H unit, so all those tokens are <=1/3. H early sum>=4-eta=89/27. The actual E_H for D_H=25,26,28,32 is3,82/27,83/27,28/9, all strictly smaller. This excludes the four D5 states, and completes the fourteen non-trinomial rejections.

**Two high-count trinomial states.** H=(7,56 or64,3,19/27) with exact E_H=34/9 or103/27 respectively, both below4. Therefore the trinomial little token overlaps exactly one of the four early units, since its lead cannot be early. If lambda is its reciprocal coefficient, E_H>=4-eta lambda gives lambda>=6/19 or5/19 respectively; the strict first-pair condition gives lambda<=1/3, so lambda=1/3 in both. At the overlapped position r the H coefficient is62/81 and all other early H coefficients equal one. The lead cannot be any forced pair-sum position y below3s: choose an early unit x exclusive to H; the original pair (x,y) contributes directed cross18(9-n(y))>=90>60, forbidding a unit at x+y, while a lead at y would supply one. Its degree cannot be3s (A4=0), a zero complement or4s. Hence it is outside the exact counted prefix and cannot contribute to any of the listed equations, by the complete pair lists. The entire H vector at those positions is exactly forced by F_s, F_z and the little term:
```
F_y=[y=r]/3 at listed positive positions,
H_y=A_y-(19/27) F_y-sum_((i,j) in P_y) F_i H_j.
```
Test all four choices r in each of the ten patterns. Nonnegativity and A4=0 leave exactly one r per pattern, the intermediate whose opposite complement is the absent one, with required positive H masses including reserve respectively28,36,41,31,31,33,41,41,41,41. For each of these ten exact H vectors run the full recursive root prefix test of §17.104 at both actual states (7,56,3,19/27),(7,64,3,19/27), with the same zero constraints and general coefficient transducer. All twenty computations finish with false (cap one million calls, none reached it). This follows from exact J/E root traces and exact coefficient division, not the incomplete initial whole-root computation. The original two states therefore fail for every arrangement.

**Endpoint.** All484 e3 states of enlarged 20/223, as well as the earlier1369 e2 states, are closed. The surviving positive-chain inventory now consists of294 ordered higher-cardinality states e4=136,e5=73,e6=42,e7=38,e8=2,e9=2,e10=1 (not claimed feasible). Only 80/241 and20/223 overall remain toward the universal41-term theorem; universal40 terms is still the established endpoint. The strict-pair allocation lemma and exact finite arrangement refinement are general necessary tools for normalized positive products and require no numerical exponent solving.

18. Forest rigidity of maximal-dimensional compression strata (13 December 2026)

Scope. This is complementary to the concurrently added §17 on fractional-split obstructions. It develops §15's affine dimension bound into an exact classification of the maximal-dimensional part of each compression stratum. External input checked directly: Altman–Arias de Reyna, Integer Complexity: Stability and Self-Similarity, Definition 2.14, Propositions 2.25, 2.29, 2.35–2.36, Theorem 2.26 (https://arxiv.org/html/2111.00671v6). Low-defect trees and substantial polynomials are established; the new deductions below concern numerical support strata and their counts.

18.1 Forest ideal polynomials. A rooted forest F on H vertices has a partial order by ancestry, ancestors preceding descendants. Let I(F) be its downward-closed subsets, including empty. Assign each vertex v a positive integer weight a_v and define P_F(X)=sum_{I in I(F)} X^(sum_{v in I}a_v). Disjoint union gives multiplication; adding a root of weight a gives 1+X^a P_child(X). At X=3 this is a genuine construction costing at most 3A+H where A=sum a_v: each power occurs once, each vertex contributes one literal addend, and the empty-product unit is omitted. If ideal sums are distinct, its ternary digits are all 1 and p_max=A, with p_min=0.

18.2 Maximal-dimensional classification. Fix m>=2, 1<=H<=m−1. U_{m,H}(N) denotes 3-free integers having m unit ternary digits, largest position <=N, and stable intercept J_st=C_st(n)−3p_max<=H. V_{m,H}(N) consists of P_F(3) with F any H-vertex rooted forest having exactly m ideals, distinct ideal sums and positive weights totaling <=N. Then V subset U and |U minus V|=O_{m,H}((N+1)^(H−1)). All but O((N+1)^(H−1)) members of U have ordinary and stable complexity 3p_max+H. The same leading-dimensional description holds with the ordinary sublevel. If some H-vertex forest has m ideals, |U|=Theta_{m,H}(N^H); otherwise |U|=O((N+1)^(H−1)).

Proof. Take a stable multiple of n; defect <=H. A fixed closed good covering represents it efficiently by 3^v f(3^{k_1},...,3^{k_d}) of degree d<=H and base defect c−3log_3(lc f)<=H. Recover n by stripping all threes. For each template sum k_i<=N+O_f(1): the full monomial gives a largest position at least v+sum k_i, while the constant-term token and bounded carry displacement bound the smallest position by v+O_f(1). Templates of d<H therefore contribute only O((N+1)^(H−1)) tuples, regardless of exterior shift. At d=H the leading coefficient bound forces equality c=3log_3(lc f)+H. A minimal low-defect expression has exactly H extensions f x + c', each costing at least one for c', and remaining constants whose product is the leading coefficient. The logarithmic bound on their total cost forces every addend to be 1 and every multiplicative constant to have zero defect, hence to be a power of three. Recursively absorb scalar powers into vertex weights: constant 3^s gives scalar 3^s and empty forest; disjoint multiplication adds scalar exponents and unions forests; extension 3^s P_child x+1 creates a root of weight k+s and resets exterior scalar to one. The resulting value is an exterior power of three times P_F(3), with H weights a_i=k_i+t_i (fixed nonnegative offsets t_i). If some weight is zero or two ideal sums collide, parameters lie on finitely many nontrivial affine hyperplanes, contributing O((N+1)^(H−1)) tuples. Otherwise the stripped value is in V and has m ideals. Conversely every V has the displayed ordinary construction. By §15.3 or the degree-H−1 covering argument, the lower stable sublevel has only O((N+1)^(H−1)) values. Thus apart from the stated exceptions all U members are stable with exact intercept H. If a suitable forest exists, choose its H weights independently in sufficiently separated intervals of length proportional to N, so their sum is <=N and all subset sums are distinct. The image has bounded multiplicity: the weight of each vertex is the difference of the weights of its path ideal and its parent's path ideal (use empty for roots), so each of H weights belongs to the m^2 differences of the observed support. This yields Omega(N^H) distinct values. The upper bound follows from the finite templates. The exceptional set also lies on finitely many affine spaces of dimension <=H−1 by the bounded-carry coordinate argument of §15.3. This is a leading-dimensional classification, not a classification of every point.

18.3 Finite branching core. Let t=m−1−H be the saving over Horner. Ideals correspond bijectively to antichains via maximal elements; hence t counts antichains of size >=2. Strip a unary stem: while the forest has one root remove it, replacing the forest by its children. Each removed vertex is comparable to all others and adds exactly one ideal, preserving t. When t>0 the remaining core has at least two root components. If it has h vertices, one component of size a and the rest of size h−a yield at least a(h−a)>=h−1 incomparable pairs. Thus h<=t+1. For every fixed saving t the maximal-dimensional strata of all digit counts m are generated by attaching a unary stem of length H−h to one of finitely many rooted forests with h<=t+1 and exactly h+1+t ideals. The t=0 case is the chain. This gives a finite core classification in the saving parameter rather than the digit count.

18.4 One- and two-saving leading constants (specializations of §§19.1–19.4, generic forest identifiability).

For t=1, H=m−2, the core is two singleton roots with automorphism order 2; for m>=4 the exact leading term is N^(m−2)/(2(m−2)!). For t=2, H=m−3, the core is a singleton plus a two-vertex chain with automorphism order 1; for m>=6 the exact leading term is N^(m−3)/(m−3)!. In both cases the error is O_m((N+1)^(H−1)), and the same constants hold for exact ordinary and stable intercept H with stability. These follow directly from the general forest-count formula in §19.3. The explicit special-case support recovery arguments are [preserved in the pinned historical version](https://github.com/nazobayrak/Integer-Complexity/blob/289e65f79132bd594ecf52ade06af67fd19afd42/integer-complexity/asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md).

For smaller m with H>=1 no suitable core fits, giving O(N^(H−1)), not necessarily zero. The t=3 core is singleton plus a three-vertex chain; the t=4 cores are singleton plus four-vertex chain, two two-vertex chains, or three singletons. General leading constants and overlap are resolved in §§19.1–19.4.


18.5 Marked forests for non-unit digits. Fix an ordered nonzero ternary pattern with leading digit d_m in {1,2}, threshold H and q=floor(H−3log_3 d_m), 1<=q<=m−1. In the 3-free stable sublevel, all but O_{H,m}((N+1)^(q−1)) values are obtained from q-vertex forests with positive weights and distinct ideal sums, as follows. For d_m=1 every coefficient is 1, so if any lower digit is 2 the whole sublevel has the improved O(N^(q−1)) bound. For d_m=2, q=H−2, mark a vertex or mark the external root. The coefficient attached to ideal I is 2 if it contains the marked vertex and 1 otherwise; an external mark makes all coefficients 2. Retain precisely weights producing the prescribed ordered digit pattern. Every such construction has ordinary cost <=3p_max+q+2=3p_max+H. Apart from O(N^(q−1)) values the ordinary and stable intercepts both equal H.

Proof. Apply the good covering at D=H−3log_3 d_m. Degree below q and coincident ideal sums give the same lower-dimensional exception. For d_m=2, D=q+epsilon, epsilon=2−3log_3 2. At degree q the sum of scalar defects and excess extension costs is <=epsilon. All addends must be 1; by the standard minimum-positive-defect theorem (also obtainable from §12.1), each nonternary scalar has defect >=epsilon, with equality only for 2*3^s by equality of defect modulo integers. Thus at most one multiplicative constant contains a nonternary core and that core is 2. Absorb ternary powers into weights as above. With distinct ideal sums, leading digit 2 requires precisely one such factor. Its position in the forest grammar is either exterior (all coefficients doubled), or in the product selected upon inclusion of a vertex, so exactly ideals containing that vertex acquire coefficient 2. This also directly gives the constructive upper bound. The lower stable sublevel H−1 has allowable degree q−1, proving the exact/stable generic claim. For leading digit 1 the unmarked argument applies. No arbitrary coefficient placement or uniform statement as m grows is asserted.

18.6 Regression and limitations. Fresh independent Python enumeration generated all unlabeled rooted forests of sizes 1 through 9 via recursive multisets of rooted trees: counts 1,2,4,9,20,48,115,286,719 (1204 total). Every positive-surplus forest obeyed core size <=surplus+1; the surplus 1,2,3 counts stabilized at one, and surplus 4 at three for size >=5. This regression tests the combinatorial core bound, not numerical complexity. Literature priority of the new classification is unverified. No general support equality, exact low-dimensional classification, numerical C(n) computation, or dyadic frontier closure is claimed. Next: determine leading constants for arbitrary fixed t by resolving overlap between cores and classify the lower-dimensional collision and marked-coefficient strata.

19. Consolidated research checkpoint and independent audit — 13 December 2026

Purpose. Synchronize the synthesis with the most recent research records, preserve earlier proofs and historical certificate states, and independently replay the small structural computations in §§12, 13 and 18. This checkpoint supersedes older statements that both exponent-141 residuals remain wholly open. It is not a proof of the next dyadic endpoint.

Current exponent-141 frontier. Let Q=(2^141−1)/7. The v30 report records an independent IC18 reference replay of C(Q−2)≥273 (both root types) and C_+(Q−1)≥274 (additive root only), using the defect-13/4 catalogue. It reports two target queries, zero UNKNOWN and 920 checked divisor cones. These results are recorded as reported verified finite lower bounds, conditional on catalogue completeness; the large replay and catalogue were not rerun in this checkpoint. The remaining product-root claim C_times(Q−1)≥274 and remaining exterior branches at exponent 141 must not be counted as solved. The reported historical pure-power equality frontier remains 140. Source: DAG v30 residual closure, https://docs.google.com/document/d/1GJ9cJo-PUTdx7kKefQa4p7uApFfxUv6_/edit.

The 14:30 odd-core audit gives the factorization Q−1=72R, R=47·139·178481·2796203·168749965921·10052678938039=5530938789318110898198342825557629341761. In this checkpoint exact BigInt arithmetic independently checked both displayed factor-product identities for Q−1 and Q−2. Primality certificates were not rerun; the odd-core note records its own primality replay. The full-odd-core product paths at cost ≤273 require at least one of 11 additive-root atoms dR, where d is a proper divisor of 72, with ceiling 273−C(72/d). A fresh exact sum/factor DP through 72 verified the 11 ceilings: (d,b)=(1,261),(2,263),(3,264),(4,265),(6,266),(8,267),(9,267),(12,268),(18,269),(24,270),(36,271). All such demands and split-odd-support paths still need proof coverage. The 14:30 modular screens retained 223 of 442 exact-growth candidates across the 11 demands, not 223 proven exclusions. Source: https://docs.google.com/document/d/13htlaiLym-Qy_-S4GVnmls3Ze6nIKcHQfNfNzo9pizI/edit.

Structural research synchronization. §§10–15 give intrinsic weighted-polynomial complexity, finite signed-gap/affine chambers, and geometric dimension bounds. §§16–17 record the subsequent weighted support and fractional-split work, extending the claimed exact direct-support regime through 19 unit digits; its full denominator sieve is not independently replayed in this checkpoint. §18 describes maximal-dimensional forest strata, a finite branching core and marked forests. The related saturated-forest note additionally treats separated unit-digit equality cases, including carried ideal-weight collisions; its separation hypothesis must not be dropped. It complements §18 rather than being a second proof of its full-dimensional counting theorem. Source: https://docs.google.com/document/d/1fHxmjVIO_dqZy1ptpJath68-r0qLkj5h/edit.

Independent small regressions completed in this checkpoint. A fresh JavaScript exact ordinary-complexity DP through 1600 tried every additive split and proper factor pair. Through 1200, all distinct normalized optimal tuples (u,B,M,m,e) were enumerated, exactly reproducing 4,970 nonleaf states, maximum 32 states at n=1006, and maximum hidden ternary valuation 2. The defect-budget comparison was checked using integer powers after clearing negative exponents. The token bound, minimum-exponent identity, and carry inequality all passed. For a selected optimal tree at each n=2,...,1600 (sum splits first, then proper factor pairs, retaining the first minimizer), all 1,599 signed-gap identities, value reconstructions, cost checks and gap-recovery tests passed. The maximum normalized addition count was 6 and maximum uncollected token count 1,286. Thus the numerical results in §§12.5 and 13.5 are now independently reproduced; this is not an end-to-end implementation of the FPT solver or atlas.

A separate recursive enumeration of unordered rooted forests using canonical parenthesized tree encodings generated 1,2,4,9,20,48,115,286,719 forests at sizes 1,...,9 (1,204 total). Ideal counts were computed as products across forest components and 1 plus the child-forest count at a root. Removing single-root stems reproduced the branching-core inequality h_core≤t+1 in every positive-surplus case. Surplus 1 has the two-singleton core; surplus 2 has singleton plus chain of size two; surplus 3 has singleton plus chain of size three; surplus 4 has the three cores listed in §18.4. This independently reproduces §18.6; it does not verify numerical complexities of all forest evaluations.

Published dependency audit. Altman–Arias de Reyna, Integer Complexity: Stability and Self-Similarity, Proposition 2.25 and Theorems 2.26–2.27, explicitly cover the closed defect sublevel of leaders and preserve the cost when restoring exterior threes. Theorem 2.26 bounds the polynomial defect as well as degree. Proposition 2.29 supplies the leading-coefficient lower bound. These facts were checked in the HTML version at https://arxiv.org/html/2111.00671v6. They justify the finite-cover dependency of §§10, 15, 18; they do not establish publication priority for the project's new deductions. In particular §18 uses saturation at maximal degree, not the weaker statement that a cover happens to have bounded degree.

Cross-lane integration. The value-sensitive defect ledger charges all counted addition occurrences together with the link witness; its coefficient is stronger than the uniform normalized skeleton budget, but the two overlapping charges must not simply be summed. Source: https://docs.google.com/document/d/1YYNp67h6093IesEAMY6x9YjeFRdAPNU-T_xgi3rv-m0/edit. The newest gate-signature result removes infeasible profiles containing unit products without improving a positive unrestricted maximum on feasible profiles; a separate structural constraint is required before it can strengthen root pruning. Source: https://docs.google.com/document/d/1uMW7NVs7RPQuSSke1hw_ZNlWF6aKSveVPnLp4ow_jA4/edit. Keep read-once formula cost distinct from shared-circuit or divisor-DAG implementation cost.

Research priorities. (1) Close the Q−1 product obligation using certified complementary demands; preserve root-mode distinctions and dependency manifests. (2) Reduce the weighted-support denominator obstruction gap beyond the current §17 threshold. (3) The subsequent generic forest identifiability theorem resolves leading constants and generic overlap for arbitrary surplus; classify codimension-one collision strata next. (4) Benchmark the signed-gap and bounded-carry inversion against the existing reference solver at identical proof coverage. No new dyadic equality, general C(n) formula, or measured algorithmic speedup is claimed by this checkpoint. Earlier versioned files and concurrently added sections remain intact.

19. Generic forest identifiability and exact leading constants for all compression strata (13 December 2026)

Scope. Resolves the generic parametrization overlap problem left open in §18.4. The argument uses the numerical maximal-dimensional classification of §18.2 (based on established low-defect polynomial theory, https://arxiv.org/abs/1603.06122 and https://arxiv.org/abs/2111.00671), the integral path basis, and unique factorization in a Laurent polynomial ring. A literature search located the established nesting-order and low-defect tree framework, but did not establish priority for the new counting and reconstruction statements. No reliance on the conjectural unrestricted weighted-support equality.

19.1 Lattice rigidity. For a rooted forest F on H vertices, let I_F be the set of indicator vectors of its ancestor-closed ideals in Z^H, including zero, and write L_F(x)=sum_{u in I_F} x^u. The ideal indicators generate Z^H: the difference between the indicator of the path from a root to vertex v and its parent's path is e_v (use zero for a root). Let F,G have H vertices, with positive linear functionals a,b, and suppose W in GL_H(Z) maps I_G bijectively onto I_F and a·W=b. Then W is a permutation matrix induced by a rooted-forest isomorphism.

Proof. In Q[x_1^±1,...,x_H^±1], factor L_F as a product over its root components. Each component polynomial is 1+x_r L_children, irreducible: over the Laurent ring in the other variables it is primitive, linear in x_r with unit constant, hence irreducible by Gauss's lemma and remains so after inverting x_r. Distinct roots have distinct irreducible factors up to associates. W induces a Laurent-ring automorphism, and maps L_G to L_F. Unique factorization matches root components up to Laurent monomial units. In each matched factor the unique monomial of smallest a-weight is the constant 1: for the transformed G polynomial use b>0. Thus the associating unit must be 1 (its monomial exponent must be zero, not merely have weight zero). Subtract 1 from the matched factors. Their remaining unique lowest-weight monomials are x_r and x^(W e_s), because all descendant weights are positive. Consequently W e_s=e_r for the matched roots. Divide out this monomial, equating the two child-forest polynomials. Repeat recursively in the same ambient Laurent ring, which remains a UFD. Every vertex basis vector is matched, preserving its parent. This proves the claim. The empty forest is the product 1. No assertion of rigidity for arbitrary weight signs is needed.

19.2 Explicit generic uniqueness for numerical supports. Call a positive integer vector a of length H generic if a·z!=0 for every nonzero z in Z^H with ||z||_infty<=H+1. In the simplex a_i>=1, sum a_i<=N, only O_H((N+1)^(H-1)) vectors fail this condition: there are at most (2H+3)^H-1 possible z, and each nonzero relation fixes one coordinate given the others. For H=1 the condition always holds. In particular all ideal sums, and all individual vertex weights, are distinct when required by distinct indicator vectors or basis vectors.

Suppose a generic F(a) and another H-vertex forest G(b), b positive with distinct ideal sums, have identical numerical support. For every vertex j of G, its weight b_j is the difference of two support points (its path ideal and parent path ideal), so b_j=a·w_j for some w_j in {-1,0,1}^H. Form integer W with these columns. For every ideal vector u of G, the equality of supports supplies an ideal vector v of F with a·(Wu-v)=0. Each coordinate of Wu-v has magnitude <=H+1. Genericity forces Wu=v. Distinct sums make this a bijection between the two ideal sets. Their integral spans are both full by the path basis, so W(Z^H)=Z^H, hence W in GL_H(Z). The preceding lemma shows F and G are isomorphic and the weights match under an isomorphism. This proves generic identifiability even against nongeneric competing weight vectors. For fixed F, the only matching parameter vectors are its Aut(F)-orbit; the action is free on generic weights since all coordinates are distinct. The proof does not assume that factorization of the univariate specialization is irreducible; the factorization is performed before specialization in the Laurent group ring, and bounded relations justify lifting back to it.

19.3 Exact leading constant. Let U_{m,H}(N) be the set of 3-free integers with exactly m unit ternary digits, highest position <=N, and stable intercept <=H as in §18.2. For 1<=H<=m-1, let F(H,m) denote the number of rooted forests on H distinct labels with exactly m order ideals. Then

|U_{m,H}(N)| = F(H,m)/(H!)^2 * N^H + O_{m,H}((N+1)^(H-1)).

The same formula holds for the ordinary sublevel and for its stable members having ordinary and stable intercept exactly H. Proof: §18.2 reduces the count to the union over H-vertex forest types with m ideals and distinct ideal sums, up to O(N^(H-1)) error. Nongeneric weight vectors contribute at most that error per type. There are binom(N,H) positive H-tuples of total <=N, and a given generic support of type F has exactly |Aut(F)| representations in its chosen labelled coordinates, with no overlap between distinct types. Thus the leading coefficient is (1/H!) sum_{types F} 1/|Aut(F)|. Each type has H!/|Aut(F)| labellings, giving the formula. The lower stable sublevel contributes O(N^(H-1)) by §18.2 or §15.3; nonstable points with exact stable intercept H are confined to the same exceptional set because the generic forest construction attains H. If no forest has m ideals the leading coefficient is zero and no sharper lower-order claim is made.

There is also a total-shell version, summing over all m: the number of 3-free unit-digit integers with stable intercept <=H and highest position <=N is

(H+1)^(H-1)/(H!)^2 * N^H + O_H((N+1)^(H-1)).

For fixed H the closed finite cover and bounded carries bound the number of occupied positions independently of N; alternatively apply §18.2's degree argument without first fixing m. Terms with m<=H have at most O(N^(H-1)) configurations. Finally the number of labelled rooted forests is (H+1)^(H-1), by adjoining a new labelled vertex 0 and connecting it to all roots, a bijection with labelled trees on H+1 vertices (Cayley's formula). The same total leading constant holds on the exact stable ordinary shell, with the same lower-order qualifications.

19.4 A finite arithmetic recurrence for the leading constants. Put F(0,1)=1 and F(0,m)=0 otherwise. A rooted tree on k labels with i ideals is obtained by choosing a root (k choices) and a forest of k-1 vertices with i-1 ideals; the extra ideal is the empty one. In a forest on H labels, isolate the tree component containing label 1. Choosing its remaining k-1 labels and using multiplicativity of ideal count under disjoint union proves

F(H,m)=sum_{k=1}^H binom(H-1,k-1) k * sum_{i*j=m, i>=2,j>=1} F(k-1,i-1) F(H-k,j).

This is exact, and does not enumerate numerical integer-complexity values. It computes the entire maximal-dimensional leading spectrum. For H=4 the nonzero (m,F) pairs are (5,24),(6,12),(7,24),(8,24),(9,16),(10,12),(12,12),(16,1). Thus for instance nine-digit stable intercept-four targets have count N^4/36+O(N^3), and the coefficient for sixteen digits is 1/576. For m=11 and H=4 the leading coefficient vanishes. The count at H=3,m=7 likewise has zero leading coefficient.

For fixed saving t=m-1-H, §18.3 gives a finite branching core for t>0. Removing the unary stem does not change the automorphism group. Consequently lambda_t=F(H,H+1+t)/H! is independent of H once H>=t+1 (also lambda_0=1 for H>=1). The leading coefficient in this regime is exactly lambda_t/H!. The recurrence gives lambda_0 through lambda_15 as 1, 1/2, 1, 1, 5/3, 3/2, 5/2, 2, 7/2, 7/2, 4, 97/24, 37/6, 17/3, 89/12, 43/6. This extends the one- and two-saving constants in §18.4 to arbitrary fixed savings, and includes the previously unresolved overlaps between cores. The constants need not be monotonic.

19.5 Marked forests and rational chamber volumes. For leading digit 2, use §18.5's q=H-2 marked-forest classification, with q>=1 and fixed ordered digit pattern d=(d_1,...,d_m), d_m=2. A marked type (F,v) has v a vertex or an external mark. For positive real weights a with sum<=1 and distinct ideal sums, order the ideals by a-weight; its digit is 2 exactly when it contains v, or always 2 for an external mark. Let D_{F,v,d} be the portion of the positive unit simplex giving exactly d. This is a finite union of open rational polyhedral chambers, apart from simplex boundary faces; write vol_q for ordinary coordinate Lebesgue volume. The exact leading coefficient for the 3-free stable sublevel is

sum_{marked types (F,v) with m ideals} vol_q(D_{F,v,d})/|Aut(F,v)|,

multiplying N^q with O_{H,m}((N+1)^(q-1)) error. The same holds for the ordinary and exact stable shells. Proof: on generic weights the unmarked shape and weights are uniquely recovered by §19.2. Distinct marks give different coefficient assignments: for two different vertices choose a path ideal containing one but not the other; the external mark is distinguished by the empty ideal. Thus matched marked supports differ only by a marked-forest isomorphism. Count lattice points in the finitely many rational chambers via volume with O(N^(q-1)) boundary error; divide by the free marked automorphism action. All leading constants are rational and computable by rational polytope triangulation. A fixed pattern can have coefficient zero even when the unmarked cardinality is realizable. If only the number of twos is prescribed, independent of order, the mark's number of containing ideals is independent of the weights, and each qualifying type contributes 1/(q! |Aut(F,v)|). For example, with H=4, q=2 and four occupied positions, the unmarked forest is two singleton roots. Marking one root gives digit patterns (1,2,1,2) or (1,1,2,2), depending on the strict order of its weight and the other weight. Each pattern has leading coefficient 1/4 in N^2, since the marked automorphism group is trivial and each chamber has area 1/4. An exterior mark gives (2,2,2,2) with coefficient 1/4 from full simplex area 1/2 and automorphism group order two. These are asymptotic counts, not pointwise complexity formulas.

19.6 Actual regression and limitations. Ran exact BigInt dynamic programming for F(H,m) through H=16; all sixteen total counts agree with (H+1)^(H-1). The listed rows and lambda_t were computed from this recurrence. Independently generated all rooted forest types for H=1..4 (1,2,4,9 types), using canonical subtree encodings and rejecting parent cycles. For each type F chose a_i=(H+3)^(i-1), satisfying the bounded-relation condition; for every competing type with the same ideal count, exhaustively assigned distinct positive observed path sums to all its vertices and retained only assignments whose derived vertex weights were positive. Tested respectively 1,7,249,39604 assignments, a total of 39861 over 18 ordered type pairs. Every equal-support match was an automorphism: the respective totals of matches were 1,3,10,41, exactly the sums of automorphism orders. The regression is not the proof and does not exhaust numerical complexity values. The result is conditional only on the previously proved maximal-dimensional classification §18, not on the unresolved fractional-factorization conjecture. Lower-dimensional strata, quantitative sharp constants for the exceptional hyperplanes, and the denominator-(1,3) fractional split remain open. No publication priority or new powers-of-two certificate asserted. Next: classify the codimension-one collision strata via primitive integer relations in the ideal lattice, and compute their contributions to the next asymptotic coefficient.

19. Width-uniform shielding amplification: consolidated stabilization status (13 December 2026)

Canonical detailed proof: Hierarchical precision decomposition — proof and nonsmooth circulation obstruction, §13, https://docs.google.com/document/d/1rENu-VyjVTLyMMVMDm6Q-mLzHpanpQZFe3NnWlRckhM/edit . Its §§10–11 on persistent coefficients and no-return rigidity are intermediate results; §13 supersedes their weaker shielding bounds. This entry records the conclusion and its connection to the general ternary stabilization theory without duplicating the full proof.

Theorem (restricted architecture, arbitrary width). Let F=1+∏_{i=1}^r(1+P_i)=2^a3^b, where r≥3 is odd and each P_i is a nonempty product of factors 1+3^g with positive integer g. Let D_E be the supplied expression defect, using canonical powers of three. With absolute effective constants K,C and θ=(log₂(7/2))/2=0.9036774610288021,

b ≤ C(D_E+2)^K 2^(θD_E).

No fixed-width, distinct-exponent, or terminal-order hypothesis is required. If the supplied expression is optimal, D_E=δ(F)≤εa, ε=2−3log₃2, so b≤C'(a+2)^K 2^(θεa), with θε=0.09688392867265723. The general bound for unrestricted trees remains O(2^D), as in the preceding stabilization sections.

Proof dependencies and audit checkpoints. The width-uniform theorem uses (i) the two complementary identities for a chronological singleton update of F=A+Bp with g=v₃(F), giving a precision reset even when p is small; (ii) pairing a large nonexact singleton with the next exponent group, whose combined height growth is at most (7/2)^((s+1)/2) for a following group of s factors; (iii) persistence of the nonsmooth numerator in the rational leading coefficient after a large exact run, and ordinary Matveev to bound its length; (iv) global no-switch rigidity, including initially empty partial bundles, and elementary normalized-product rigidity within the active bundle; (v) a defect-adjusted ledger, summing the bounded singleton discounts and charging repeated small-exponent groups separately. The proof gives only O(log(k+2)) large exact singleton steps in total, with k the number of bottom factors. Arbitrarily large exponents g≥b are omitted only from the ternary precision ledger, not from the smooth endpoint or its leading-coefficient comparison. Their supplied defect is still charged. The odd-r and nonempty-final-bundle hypotheses are essential to the stated nonsmooth-coefficient and defect arguments. The Jacobi-symbol argument establishes nonsmoothness of the complementary coefficient for r≥3, not for r=1. All logarithmic-form input is the ordinary bound cited in the detailed proof; no additional external result is needed for this integration.

Multiplicative closure (immediate corollary). Suppose an optimal expression for N=2^a3^b flattens into exposed canonical 3 blocks, canonical twos, and smooth factors admitting the above shielding architecture with optimal supplied expressions. Let b_hidden count the ternary valuation of those shielding factors, excluding the exposed 3 blocks, and let D=δ(N). If their defects are D_i, then ΣD_i≤D by exact multiplicative additivity and nonnegative defects. Each such factor has at least three bottom factors; the bottom toll 1−3log₃(1+3^(−g))≥2ε shows D_i≥6ε, so their number is at most D/(6ε). Summing the width-uniform bounds gives b_hidden≤C''(D+2)^(K+1)2^(θD), including the empty-factor case. Thus the same exponential rate is preserved under arbitrary outer multiplication of these restricted components. If N is the first stable representative of a ternary-free core m>1 and admits such an optimal expression, no exposed canonical 3 is possible, since its removal would give an earlier representative with the same stable defect. In that conditional situation the least stabilization exponent itself obeys this improved bound with D=δ_st(m). In particular the coefficient θε is a sufficient asymptotic exponent for such first stable representatives of 2^a, not a universal stabilization cutoff.

Open frontier. Extend two-sided resets and global no-switch to shifted shields 1+3^u P, then to nonunit coefficients and arbitrary nested read-once low-defect polynomials. The present argument does not imply every optimal smooth expression has the restricted architecture. Do not promote the restricted coefficient to a general theorem, or interpret it as a proof of C(2^a)=2a or C(2^a3^b)=2a+3b. No numerical exponent certificate or publication-priority claim is added here.

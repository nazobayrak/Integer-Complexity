# Ranked frontiers V: modular forest transfer, orbit compression, and the large-degree residue law
Research continuation

**Status.** New exact coefficient algorithm, a general limiting residue-distribution theorem in the iterated limit, a closed formula for prime moduli with 3 primitive, and a proof of nonuniform arithmetic bias. This builds on the Cayley coefficient/reconstruction theorem of the preceding note, not on an assumption that residues are uniformly distributed. No new exponent-141 closure; the full second-band residual 24k−73 remains conjectural. No literature-priority claim.

## 1. Inputs and normalization
Let C(n) denote integer complexity and N_d(k) the set of distinct n≥3^k with C(n)≤3k+d. Use the previous Cayley leading-coefficient theorem, which gives |N_d(k)|=c_d k^d+O_d(k^(d−1)), c_d=(d+1)^(d−1)/(d!)². The previous proof used efficient low-defect covers (Altman, arXiv:1603.06122) and reconstruction of generic weighted unit-correction forests. This iteration audits the modular part directly: in a leading-order forest on d labelled vertices, exponents e_v≥1 have sum ≤k, the remaining outer exponent e_0=k−Σ e_v, and the value is 3^e_0∏G_root, where G_v=1+3^e_v∏G_child. Non-generic and lower-dimensional families give O_d(k^(d−1)) values. The previous residue coefficient formula counts labelled forests and exponent classes modulo the order of 3, then divides by p^d(d!)². The following results make that finite count substantially more efficient and reveal its asymptotic structure as d grows.

Take q≥2 coprime to 3, H=<3> in (Z/qZ)^×, p=|H|. Define s_v=Σ_{w descendant of v} e_w (including v). Then the transformation from e modulo p to s modulo p is an invertible integer triangular map: e_v=s_v−Σ_child s_w. Set U_v=3^(−s_v)G_v modulo q. Direct substitution gives

    U_v = h_v + ∏_child U_w,    h_v=3^(−s_v)∈H.
    n·3^(−k) = ∏_root U_v (mod q).                           (1)

Thus the s_v, equivalently h_v, are independent uniform choices when enumerating exponent residue vectors. This eliminates all exponent-sum state variables and the budget-phase constraint: phase k simply multiplies the normalized residue by 3^k. The empty forest has product 1, as usual. For m=3^v q, all leading coefficients for residues not divisible by 3^v vanish; for the others apply (1) modulo q. q=1 is trivial.

## 2. Exact finite modular transfer
Let T_n(r) count labelled rooted trees on n vertices, marked at each vertex by one h∈H, with normalized root value r. Let F_n(r) count marked labelled forests on n vertices with product of root values r. Define multiplicative convolution (a*b)(r)=Σ_{xy=r mod q} a(x)b(y) and linear shift K a(r)=Σ_{h∈H}a(r−h). No divisions by nonunits are used. Then

    F_0=δ_1, T_0=0;
    T_n=n K F_(n−1);
    F_n=Σ_{s=1}^n binom(n−1,s−1) (T_s * F_(n−s)).            (2)

Proof: choose the root label and marked root correction for the first identity. For the second, choose the tree component containing a fixed distinguished label, select its other s−1 labels, and multiply the two component values. The decomposition is unique; hence there are no multiplicity issues. As an independent invariant, Σ_r F_n(r)=p^n(n+1)^(n−1) by Cayley's theorem. The leading coefficient of H_d(k;r,q) along any fixed phase is exactly

    F_d(r·3^(−k))/(p^d(d!)²).                                (3)

The normalized limiting distribution for fixed d as k→∞ is F_d divided by its total. Equation (2) takes O(d² q² + d q p) arithmetic operations and O(d q) stored big integers, versus enumeration of p^d(d+1)^(d−1) marked forests. This is an arithmetic-operation bound, not a unit-cost bit bound: counts need O(d log(d+1)+d log p) bits.

### Orbit compression
Let H act on Z/qZ by multiplication. For two orbits A,B, the orbit of xy is independent of x∈A,y∈B because H is a subgroup of units and multiplication commutes. The number K_(A,B)=#{h∈H:x+h∈B} is independent of x∈A (multiply x,h by the same element of H). Consequently (2) descends exactly to orbit counts; it does NOT in general determine individual residue counts within an orbit. For prime q there are 1+(q−1)/p orbits, including zero. For prime q with 3 primitive, only two states are needed, zero and nonzero. For composite q, the same statement holds for all orbits, including nonunits. CRT does not imply independent residue probabilities: the same forest and marking can correlate the components.

## 3. Generating functions and exact closed prime formula
Work in the finite-dimensional commutative algebra of real vectors on the residue monoid with convolution *. Define the exponential generating functions using probability-weighted marks:

    t(z)=Σ_(n≥1) T_n z^n/(p^n n!),
    f(z)=Σ_(n≥0) F_n z^n/(p^n n!),
    f=exp_* t,   t=z A f,   A=K/p.                            (4)

Summation of components is an algebra homomorphism. Thus total t is τ(z)=z exp(τ(z)), and total f=exp(τ)=τ/z. Equation (4) follows by the labelled SET construction, or by (2) and differentiation of the exponential series.

Suppose q is prime and 3 generates its full unit group. Write a=q−1. An input product x=0 cannot give root zero after adding a nonzero h. For any x≠0 there is exactly one of the a choices giving zero. Therefore, with t0 the zero-tree series,

    t0 = (z/a) exp(τ−t0) = (τ/a) exp(−t0),
    t0 = W(τ/a),
    f_nonzero = exp(τ−t0) = a W(τ/a)/z.                      (5)

W is the power-series branch of Lambert's W satisfying W(x)e^W(x)=x and W(0)=0. For d≥1 put N=d+1. By Lagrange inversion for τ=z e^τ, the exact proportion of nonzero normalized residues in degree d is

    P_d(nonzero) = Σ_(j=0)^d (−1)^j (j+1)^j binom(d,j) / (a(d+1))^j.   (6)

Indeed [z^d]f_nonzero=a[z^(d+1)]W(τ/a) and [z^d]f_total=[z^(d+1)]τ; use W'(x)=Σ_(j≥0)(−1)^j(j+1)^j x^j/j!. This is a finite rational expression; alternating cancellation is a reason to use exact arithmetic. q=2 recovers the parity coefficients from the preceding note. In particular odd proportion at degree 2 is 2/3, at degree 3 is 3/16.

## 4. General large-degree residue law
The order of limits is essential: first k→∞ in a fixed band d (along any residue phase, with normalization by 3^k), then d→∞ at fixed q. This is not a theorem for d=d(k). Define ρ=1/e, t*=t(ρ), f*=f(ρ), P=f*/e. Since τ(ρ)=1, t* and P are probability vectors. All these series converge absolutely at ρ (componentwise nonnegative, with finite total). Define the stochastic matrix J on residue states by

    J x = A(P * x).                                         (7)

Equivalently from state r choose H-mark h uniformly and an independent random residue Y with law P, and replace r by h+rY mod q. P is the law of the product of a Poisson(1) number of independent random tree values with law t*. These random variables are an exact combinatorial Boltzmann construction, not a statistical model imposed on general integers.

**Reset lemma.** P(0)>0 for every q≥2 coprime to 3. A chain of q−1 vertices with every h=1 has value q=0 mod q, by induction starting at leaf value 2. That tree is a positive-weight term in t*. A forest consisting of it has positive weight in f*. Therefore each column of J contains the common contribution P(0) times the uniform law on H. This gives a total-variation contraction factor at most 1−P(0). In particular J has a unique stationary probability vector π, even if some states are transient, and 1 is a simple eigenvalue with I−J invertible on the zero-sum subspace. This argument does not require irreducibility or a guessed mixing hypothesis.

**Theorem.** For fixed q as above,

    F_d / Σ_r F_d(r)  →  L_q := P * π.                     (8)

This identifies the large-degree limiting law by two finite-dimensional equations (4) at ρ and (7). Here is a proof of the coefficient asymptotics, including the necessary complex-analytic uniqueness of the dominant singularity.

The scalar tree function τ is analytic for |z|<ρ, extends to a dented neighbourhood of ρ (a Δ-domain), and has expansion τ(z)=1−√(2(1−z/ρ))+O(1−z/ρ). These standard facts follow by inversion of z=τ e^(−τ) near its quadratic critical point τ=1, together with the aperiodic positive tree coefficients. At |z|=ρ the vector t series is continuous by absolute convergence. For z on this circle other than ρ, |f_0(z)|<f_0(ρ), since f_0 contains positive coefficients in consecutive degrees: take the zero chain above and append arbitrary numbers of one-vertex trees. Equality in the triangle inequality would force z/ρ=1. For the complex Jacobian of z A exp_* t, namely z A(f*·), each column's absolute sum is bounded by |z|Σ_r|f_r(z)|<ρe=1. Hence the analytic implicit function theorem extends t across every such point. There are no other singularities on the convergence circle.

Near z=ρ use τ itself as parameter. Solve t=τe^(−τ) A exp_* t subject to Σ t=τ. The residual sums to zero on this affine constraint, and its derivative on zero-sum vectors at τ=1 is I−J, invertible by the reset lemma. The analytic implicit function theorem gives a unique analytic branch t(τ) locally, agreeing with the actual power series for real τ<1 sufficiently close to 1 by continuity. Differentiating at τ=1, the prefactor derivative vanishes, so t'(1)=J t'(1), Σ t'(1)=1. Consequently t'(1)=π. We have

    t(z)=t*−π√(2(1−z/ρ))+O(1−z/ρ),
    f(z)=f*−(f* * π)√(2(1−z/ρ))+O(1−z/ρ).

The analytic expansions in τ yield convergent Puiseux series, and the continuations just proved yield a Δ-domain. The standard square-root coefficient transfer (or the binomial asymptotic applied to these Puiseux expansions) gives [z^d]f_r ∼ (f* * π)_r ρ^(−d)/(√(2π)d^(3/2)) when the coefficient is positive, and o(ρ^(−d)d^(−3/2)) otherwise. Divide by the same expansion for exp(τ), whose square-root coefficient is −e√2. This proves (8). Use of transfer is standard analytic combinatorics, not an unproved residue equidistribution assumption.

**Computability.** Iterate t_(j+1)=ρ A exp_* t_j from zero, obtaining the contribution of trees of height at most j (with indexing shift as needed). This increases componentwise to t*. Its missing mass is exactly 1−τ_j, where τ_0=0, τ_(j+1)=ρ exp(τ_j). Thus even though the critical scalar convergence is slow, there is an explicit error bound. Normalizing t_j gives a distribution whose total-variation distance from t* is at most 1−τ_j; coupling the Poisson(1) component products gives the same upper bound for the corresponding P_j. Stationary probabilities may be bounded via the reset contraction: if P_j(0)>0, then TV(π_j,π)≤TV(P_j,P)/P_j(0), using the stationary equations and contraction for J_j. Finally TV(P_j*π_j,P*π)≤TV(P_j,P)+TV(π_j,π). These are rigorous bounds for exact iterates; the bundled floating-point estimates are not interval-certified.

## 5. Closed limiting law for primitive-root primes
For q prime and a=q−1 as in §3, apply the same square-root expansion directly to (5), obtaining

    L_q(nonzero)= W'(1/a)= a W(1/a)/(1+W(1/a)),
    L_q(0)=1−a W(1/a)/(1+W(1/a)).                           (9)

For q=2 this is the limiting odd proportion W(1)/(1+W(1))≈0.361896, so the limiting even proportion is ≈0.638104. It is NOT 1/2. For large primitive-root primes (only along such primes, without assuming infinitude), expansion at zero gives L_q(0)=2/(q−1)−9/[2(q−1)²]+O(q^(−3)). Thus zero-residue weight is asymptotically twice the uniform-residue prediction in this iterated limit. This does not assert a distribution for unrestricted integers or for bands of linearly growing defect.

## 6. Audit and experiments
The prior labelled-tree enumeration was independently used at d=2,3 and 8 moduli, with up to two phases, to test (3): 236 residue-coefficient comparisons passed. The new transfer checked Cayley totals for all d≤80 for 12 moduli; (6) agreed exactly in 480 cases (six primitive-root primes). Sample divisibility probabilities at d=80 (exact rational counts, shown rounded): q=2 0.63714374; q=5 0.32085430; q=7 0.24186025; q=17 0.10863418; q=19 0.09786357; q=31 0.06136744. Composite q and primes with smaller order of 3 also work (e.g. 4,8,10,11,13,25). The archive contains exact count numerators and denominators plus non-certified numerical estimates of the limiting law. The script uses arbitrary-precision integers for exact counts and fractions for formula checks. The prior generic-reconstruction/low-defect-cover premise is retained; this iteration does not independently recertify the complete prior catalogue proof or all historical code. No full second-band lower-order coefficient has been proved here. No power conjecture or additional exponent certificate is claimed.

## 7. Next targets
(1) Calculate certified limiting distributions by orbit-compressed interval arithmetic and the explicit reset error bound; (2) exploit the marked-forest transfer to calculate residue-specific leading coefficients for additive-root bands by the unit-root relation; (3) count codimension-one collision hyperplanes and bounded exponents to resolve the second-band residual and general next coefficients; (4) obtain uniform bounds on the lower-dimensional error as d grows, without confusing the iterated limit with a joint dyadic regime. The last is necessary for an eventual application to powers of two. The new theorem controls an entire arithmetic probability vector, not a new global lower bound on C(2^k).

References: preceding Drive note Ranked-frontier-Cayley-coefficients-and-affine-ray-descent-2026-12-13.md; Harry Altman, Integer Complexity: Representing Numbers of Bounded Defect, arXiv:1603.06122 (2016); standard Lagrange inversion and analytic-combinatorics square-root transfer (Flajolet–Sedgewick, Analytic Combinatorics). The modular normalization, transfer equations, orbit reduction and reset-based limit are the deductions here; novelty relative to all literature has not been checked.

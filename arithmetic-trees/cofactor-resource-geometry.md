# Structural Integer Complexity XIII — Cofactor complexity and arithmetic resource geometry

Research continuation, 12 December 2026 (local date). This is a new additive checkpoint following the inverse-precision note, not a replacement of earlier research. The results below are symbolic deductions from the project's robust valuation recurrence and classical logarithmic/binary complexity bounds. The prime-1499 example has a fresh exact finite replay. No publication-priority claim or unrestricted power conjecture is asserted.

## 1. Setup and conventions

Fix a finite nonempty set P of primes. Put n_x = product p^{x_p}, c_p = C(p), ell_p = 3 log_3 p, S = sum c_p and theta = max c_p/ell_p < 2 (by the elementary binary construction bound, checking p=2 directly). Use the formal empty product of cost zero for zero demand. The robust valuation r_p(T) is the minimum valuation after independent perturbations of all literal leaves by multiples of p; it satisfies r_p<=v_p(V(T)), is additive at products, and at sums is zero when the parent is a p-unit, one when p is born (both children p-units and parent divisible), and min of child robustness when both children are divisible. See joint-prime-robustness-and-finite-core-audit-2026-12-12.md and inverse-precision-duality-2026-12-12.md.

Define G_P(x;M) = min L(T) over r_P(T)>=x and V(T)=m n_x with 1<=m<=M. The cofactor m is relative to the assigned demand, not necessarily coprime to P. M=1 gives fully robust exact-endpoint complexity R_P(x); unbounded M gives inverse precision G_P(x). Allow real M>=1, or equivalently its integer floor. Define penalized cofactor cost J_lambda(x) = min [L(T)+lambda log_2 m] for lambda>=0, over all robust realizations. This penalty differs from the earlier hidden-valuation penalty at a fixed endpoint.

## 2. Universal catalogue

Theorem. One finite catalogue of additive-root blocks with assigned nonzero demand u<=r(B), depending only on P, suffices for all x, M and lambda>=0, for either bounded-cofactor or penalized-cofactor optimization. Each block has L<=2S/(2-theta).

Proof. Suppress multiplicative unit factors, flatten outer multiplication, and assign demand among blocks coordinatewise, summing exactly to x. The assigned cofactors m_j=V(B_j)/n_{u_j} multiply to m. Remove zero-demand blocks; they cannot improve either objective. At an additive root let I=sum_{p inherited} ell_p u_p. Both children have robust valuation at least u_p on inherited primes, hence each has logarithmic complexity at least I. Thus L>=2I. Each born-prime demand is at most one. A product of canonical prime constructions realizes exactly u at cost c.u<=theta I+S and cofactor one (an optimal prime formula has a prime-born root). Replacing this block never increases the cofactor, and strictly improves either objective if L>c.u. Hence in an optimum L<=c.u<=theta L/2+S. Rearrange. Existence is immediate from canonical feasibility, nonnegative penalty and finite trees at bounded cost. QED.

Record each catalogue column (a_j,l_j,m_j) and b_j=log_2 m_j; A has columns a_j. Include canonical prime columns, even if a redundant catalogue representation could replace them. Exact formulas:

G_P(x;M)=min{l.z: A z=x, b.z<=log_2 M, z nonnegative integral}.
J_lambda(x)=min{(l+lambda b).z: A z=x, z nonnegative integral}.

All cofactor primes in some optimum belong to the finite union of prime supports of the catalogue cofactors. The finite catalogue also works for any admissible set of cofactors closed downward under divisibility, since replacements divide the old cofactor. The bound does NOT apply to a prescribed exact cofactor m>1, since replacing by one could violate equality. An exact m version has a separate bound 2(S+C(m))/(2-theta) by keeping each block's cofactor in its canonical replacement. For m=1 omit the unit, so the original bound applies. No effective large-P catalogue enumeration is attempted here.

## 3. Repair bound and asymptotic obstruction

For any expression T with demanded precision x, cofactor m, and cost L, assign demands among the outer additive blocks. Keep blocks of cofactor one; they are fully robust for their assigned exact endpoint. Replace the others by exact prime products. For each exceptional block the cost increase is <= c.u-L <= S+(theta-2)I <= S. There are at most Omega(m) such blocks. Unit factors can be dropped. Thus

R_P(x)-L <= S Omega(m) <= S log_2 m.

Consequently R_P(x)-S log_2 M <= G_P(x;M)<=R_P(x). If log M_k=o(k), then G_P(kx;M_k)/k tends to H_P(x), the fully robust homogenization. Positive asymptotic savings require exponentially large cofactors. This is distinct from the earlier hidden-valuation mass obstruction at a fixed endpoint.

For fixed M and integral x, the error G_P(kx;M)-kH_P(x) is eventually periodic: choose D clearing denominators of an optimal fully robust LP solution at x, so R_P(Dx)=D H_P(x). Multiplication by this exact-endpoint block product preserves cofactor. Hence errors are nonincreasing along residues modulo D, bounded below by -S log_2 M, and change by integers, so stabilize.

## 4. Continuous resource body

For x>=0 and h>=0 define Phi(x,h)=min{l.z:Az=x,b.z<=h,z>=0 real}. This is finite and attained by canonical prime feasibility. It is convex, positively homogeneous, nonincreasing in h and piecewise linear (not necessarily rational in h because b contains logarithms). By LP duality,

Phi(x,h)=max{w.x-t h : t>=0, w real unrestricted, A^T w<= l+t b}.

For integral x and real h>=0, rounding an optimal z down preserves the cofactor bound and leaves a nonnegative integral residual y=x-A floor(z). Fill y with canonical prime columns of cofactor one. The excess cost is at most K=sum_j c.a_j, independent of x,h. Thus 0<=G_P(x;2^h)-Phi(x,h)<=K. In particular G_P(kx;2^{kh})/k tends to Phi(x,h) for each integral x. The endpoint h=0 is H_P(x); large h reaches the inverse precision slope g_P(x). Fixed h per unit demand can produce a nonperiodic bounded error (example below), unlike fixed absolute M.

## 5. Exact cofactor price thresholds and real-cost periodicity

J_lambda is computed by the same finite catalogue for ALL lambda>=0, with no sufficient-positive-penalty restriction. For fixed x it is nondecreasing, concave, and piecewise affine in lambda. Its homogenized cost j_lambda(x)=min{(l+lambda b).z:Az=x,z>=0} is convex piecewise-linear in x and a concave piecewise-affine function of lambda for fixed x. Uniform rounding gap <=K by the same argument. It interpolates from inverse precision at lambda=0 to fully robust cost at large lambda.

Define lambda_exact=max(0,max_{j:b_j>0} (R_P(a_j)-l_j)/b_j), taking zero when there are no positive-cofactor columns. Then J_lambda(x)=R_P(x) for ALL integral demands x iff lambda>=lambda_exact. Sufficiency: each block's penalized cost is at least R_P(a_j), and subadditivity of R_P implies total cost >=R_P(x). Necessity: a violating block improves its own assigned demand. Cofactor-one columns cannot violate. The repair bound shows lambda_exact<=S. Likewise lambda_asym=max(0,max_{j:b_j>0}(H_P(a_j)-l_j)/b_j) is the exact all-directions asymptotic saturation threshold; use subadditivity/homogeneity of H_P for sufficiency and repeat a violating block for necessity. Thus lambda_asym<=lambda_exact. Whether strict inequality occurs in this arithmetic model is open here.

Real-cost ray periodicity: fixed lambda (even irrational) and integral x. Choose an optimal rational LP basic solution at x (the constraint matrix is integral even though costs are real), clear denominators by D. Let w be an optimal LP dual vector, and rho_j=l_j+lambda b_j-w.a_j>=0. For any integer optimum at kx, its error e(k)=J_lambda(kx)-k j_lambda(x)=sum rho_j z_j lies between 0 and K by rounding. All positive reduced-cost coordinates z_j are bounded by K/rho_j, so e(k) ranges over a FINITE set of real numbers. Also e(k+D)<=e(k) by repeating the exact optimum at Dx. Thus along each residue modulo D the errors eventually stabilize. This repairs the discreteness caveat from the earlier penalized hidden-valuation note for finite catalogues with equality demand constraints and canonical residual columns. It also applies to that earlier finite-catalogue regime. No rational-cost assumption is needed. This does not establish periodicity with a growing real cofactor budget, whose constraint matrix includes log cofactors.

## 6. Singleton classification and exact example

For P={p}, any assigned demand u>=2 in an additive block is inherited (a born exponent is at most one). Both children then have values >=p^u, so L>=2u ell_p>u C(p); replacement by canonical primes improves cost and reduces cofactor. The same argument excludes u=1 inherited. Thus each optimum splits into one-demand prime-born blocks. This establishes

J_lambda(a)=a min_{m>=1}[C(pm)+lambda log_2 m],
G_{p}(a;M)=min_{m_1...m_a<=M} sum_{i=1}^a C(p m_i).

Why ordinary C(pm) is allowed here: from any expression for a multiple of p descend to a child divisible by p while one exists. The terminal p-divisible subtree has an additive root with p-unit children (a product would have a p-divisible child); it guarantees r_p=1, has no larger value or cost, and a cofactor dividing no requirement other than the numerical bound. Replacing each arbitrary multiple by this subtree does not increase the product of cofactors or the penalty. For an arbitrary divisibility-downward restriction this descent alone need not preserve divisibility, but the universal catalogue proof above still applies directly to genuinely robust expressions.

Fresh exact complexity recurrence through 6561: C(1499)=25, C(2998)=24, C(4497)=27, C(5996)=26. The maximum value at 23 leaves is 4374, and at 24 leaves is 6561. All multiples of 1499 within the 24-leaf maximum are listed. Thus m(1499)=24, and 2998 is the smallest cofactor yielding a saving; all other potential choices are dominated by either 1499 or 2998. The latter has construction 1+3^4(1+4*9), cost 24, prime-born at 1499. Therefore

G_{1499}(a;M)=25a-min(a,floor(log_2 M)),
J_lambda(a)=a min(25,24+lambda).

Exact and asymptotic saturation thresholds are both one in this example. Also Phi(1,h)=25-min(1,h). For irrational 0<h<1, G_{1499}(k;2^{kh})=25k-floor(kh), so its bounded error over k Phi(1,h) is the fractional part {kh}, nonperiodic. This is a precise distinction between a fixed absolute cofactor allowance, a growing cofactor allowance, and a cofactor penalty.

Reproduction: cofactor_check.py and cofactor_check.log implement the full addition and divisor recurrence, budget maximum recurrence, trial primality, and 6144 elementary allocation checks. Those finite checks support the prime example, not the general symbolic proofs. No robust-state catalogue was enumerated for prime 1499; the birth argument avoids that need.

## 7. Literature and limitations

Classical fixed-matrix parametric integer programming and affine semigroup methods are established (e.g. Shen, Parametrizing an Integer Linear Program by an Integer, https://arxiv.org/abs/1510.01343; Eisenbrand and Shmonin, Parametric Integer Programming in Fixed Dimension, https://doi.org/10.1287/moor.1080.0320). The arithmetic-specific content here is the uniform catalogue for all cofactor budgets/prices, the repair bound, the exact saturation tests and the singleton examples. The literature search was preliminary; originality and independent proof review remain open. None of these results bounds the cost of producing a required valuation WITHOUT guaranteeing robust precision; the gap D_P versus G_P remains open. No new exponent certificate or claim about ordinary complexity of arbitrary smooth integers is made.

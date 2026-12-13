# Joint activation prices and dual congruence sieves

Symbolic research continuation of the budgeted congruence-content and interval-carry sieves. No direct complexity search, endpoint extension, benchmark, or literature-priority claim.

## 1. Source and scope

Read the full `budgeted-congruence-content-sieve-2026-12-13.md` (Drive id 1z-VAgifTIKFRrFs1LopZi1dhQIN13WOJ), and searched Drive for related sieve notes. The earlier current-status audit (1I-eREa3pmNN_-UnGNTOv0L-Ob0eknj-k) reports pure equality through 140, complete certified root factorizations of Q−1 and Q−2 for Q=(2^141−1)/7, and open complexity obligations C(Q−1)>=274 and C(Q−2)>=273. These are inherited records, not replayed or newly checked here. The current work addresses symbolic template rejection, independent of the precise frontier. A complete cost-preserving cover remains necessary before a rejection of template families implies an unrestricted complexity lower bound.

The previous theorem is sound for multilinear templates with nonnegative resource weights and downward-closed domains: the common congruence of a feasible family is the gcd of all affordable nonconstant coefficients in its Boolean-shift expansion. Its simple coefficient convolution requires a disjoint-variable (read-once) formula, which is the case for the stated low-defect grammar. The new issue is that gcd over the *union* of all affordable supports can combine incompatible ways of spending resources. This note retains common support information and supplies dual certificates for it.

## 2. Joint support obstruction theorem

Let F be a multilinear integer polynomial, e_i=r_i+h_i t_i with t_i nonnegative integers, h_i positive integers, t_i<=U_i, and sum_i h_i t_i<=S. Substitute A_i=3^r_i, D_i=A_i(3^h_i−1), Y_i(t_i)=(3^(h_i t_i)−1)/(3^h_i−1). Write

    P(Y)=F(A+D Y)=P0+sum_{I nonempty} a_I product_{i in I} Y_i.

Remove variables with U_i=0. For an actual exponent vector let V={i:t_i>0}. Set w(V)=sum_{i in V} h_i and g(V)=gcd{a_I: empty != I subset V}. Empty gcd is zero, with 0|z meaning z=0. Define Delta=N−P0. A necessary condition for equality is

    w(V)<=S,  g(V)|Delta.                                      (1)

Proof: each nonzero term in P(Y)−P0 has I subset V; and each activated variable consumes at least h_i units. QED.

Define the support-activation price

    J(Delta)=min{w(V): g(V)|Delta},                           (2)

with infinity for an empty feasible set. Every equality specialization has additional exponent cost >=J(Delta). This is a relaxation: coefficients are combined by arbitrary integer divisibility, not actual nonnegative geometric progression values. If Delta=0 the empty support suffices; positivity may supply further restrictions. The former price based on G_S=gcd{a_I:w(I)<=S} is no greater than J: if w(V)<=S, G_S divides g(V). The converse can fail.

**Strict example.** F=(4+x)(6+y), x=3^t, y=3^u. This is a valid product of low-defect grammar templates. P=35+14Y+10Z+4YZ. Let N=47, Delta=12, and S=1. The ordinary budgeted gcd is gcd(14,10)=2, which divides 12. The target also lies within the feasible magnitude range [35,49]. But empty support has gcd 0, support {x} has gcd 14, support {y} has gcd 10; none divides 12. Thus J(12)=2, and a single extra exponent unit cannot suffice. This is a symbolic separation, not an endpoint result or a claim about exact modular reachability. At support {x,y}, g=gcd(14,10,4)=2, so the relaxation accepts that support even though equality may still be impossible.

## 3. Joint modular witness theorem and dual allocation

For any integer modulus m>=2 with m not dividing Delta, equality requires an activated nonempty monomial support I with m not dividing a_I. Otherwise every term in Delta is divisible by m. Define the witness family

    W_m={I nonempty: m does not divide a_I}.

Zero coefficients never qualify. A witness I may be required to be affordable under S, but need not be for the following lower bound. If W_m is empty, no equality exists. For several moduli m_1,...,m_q, equality requires one witness support from each family, all contained in a single activation set V. Thus the minimum weight of a union of witnesses is a lower bound on J and on actual exponent expenditure. No assertion that independently chosen witnesses can share resources is needed.

**Theorem (fractional allocation dual).** For each obstruction j choose rational nonnegative prices lambda_{j,i} satisfying

    sum_j lambda_{j,i} <= h_i   for every variable i.

Define

    b_j=min_{I in W_{m_j}} sum_{i in I} lambda_{j,i}.

Then any equality requires

    sum_i h_i t_i >= ceil(sum_j b_j).                         (3)

Proof: for each j choose a witness I_j subset V supplied by the hypothetical equality. Then b_j<=sum_{i in I_j}lambda_{j,i}<=sum_{i in V}lambda_{j,i}. Sum over j and use the capacity inequality at each i. Integrality gives the ceiling. QED.

Equivalently certify any rational lower prices B_j<=b_j, and reject if sum_j B_j>S. A checker can clear denominators and use integers only. The moduli can be composite, need not be coprime, and need not be factored; the capacity condition, not independence, prevents double-counting. The moduli must each fail to divide the actual Delta. This theorem does not imply adding ordinary independent congruence or carry prices without a common capacity proof.

For the example of Section 2 choose m_1=5 and m_2=7. Neither divides Delta=12. Every coefficient nonzero modulo 5 includes x, every coefficient nonzero modulo 7 includes y. Set lambda_{1,x}=lambda_{2,y}=1 and other prices zero. Both b_j=1. Equation (3) forces at least two units, closing the entire budget-one box. Note that these are coefficient-obstruction witnesses, not an assumption that 47 is separately attainable modulo 5 or 7.

**LP interpretation.** With variables z_{j,I}>=0 and sum_{I in W_j}z_{j,I}=1 for each j, choose fractional witness distributions, and let x_i>=sum_{I containing i}z_{j,I} for every j. Minimize sum_i h_i x_i. Every integral witness selection gives a feasible point (x is the indicator of its union), so the LP optimum is a lower bound on the integral union cost. The displayed allocation system with variables lambda>=0 and free b_j satisfying b_j<=sum_{i in I}lambda_{j,i} is exactly its dual (take x>=0). Standard finite LP duality gives equality of their optima when all W_j nonempty. Thus an optimized dual is strongest for this particular fractional relaxation, not necessarily for the true activation problem. The LP may have exponentially many columns/constraints; the next section supplies a separation oracle for read-once templates. No solver has been run.

## 4. Exact symbolic witness pricing without support enumeration

For a fixed proposed modulus m, the previous weighted coefficient convolution can verify b_j with integer price weights after clearing rational denominators. To check whether every support of price <B has its coefficient divisible by m, compute gcd labels for exact prices 0 through ceil(B)-1 in the scaled units. Include zero-price variables carefully: a nonconstant support may now have price zero, so distinguish the constant coefficient from nonconstant gcd at price zero. This is necessary; the earlier positive-weight array cannot be copied unchanged.

For each subtree store its constant a and a vector g[k] of gcds of NONCONSTANT coefficients at price k, including k=0. For disjoint-variable children with constants a,b and arrays g,h, addition gives a+b and gcd(g[k],h[k]); multiplication gives ab and

    G[k]=gcd(b*g[k], a*h[k], gcd_{i+j=k}(g[i]*h[j])).         (4)

A substituted variable has constant A_i and D_i in its nonconstant bin lambda_i; a fixed variable has no nonconstant bin. This recurrence follows from the unique split of each nonconstant monomial support into the two operands: either left-only, right-only, or both nonempty. To verify modulus m, keep gcd labels clipped to divisors of m and constant coefficients modulo m. No gcd larger than m is needed; absent coefficients use label m in the clipped representation. Positive products and sums preserve exactness of the content recurrence. If all retained g[k]=m, no witness of price <B exists, proving b>=B. For B<=0 no test is needed. Complexity is pseudo-polynomial in the scaled price threshold; no bound on useful denominator size is asserted.

For a prime-power modulus p^a a cheaper oracle uses truncated valuations. At each subtree retain for every price the least valuation of a nonconstant coefficient, truncated at a. Formula (4) becomes min-plus with shifts by constant valuations. Alternatively store for each valuation below a the minimum price, using convolution over valuation rather than price. Coefficients have nonnegative valuations and valuations of products add, so one can discard states reaching a. The latter uses O(a^2) operations per multiplication and avoids dependence on large rational denominators except arithmetic bit cost. For a fixed modulus p^a, exact separation of a candidate dual is possible: if any coefficient with valuation <a has price below its proposed b_j, the corresponding monomial support can be reconstructed from backpointers. This is a symbolic cutting-plane plan, not a tested solver. Zero coefficients have infinite valuation; constants are evaluated at the original basepoint, not the shifted active corner.

## 5. Exact joint support-state DP (alternative to the fractional dual)

Choose any modulus M>=2. For a subtree P, let a=P(0), and for each subset V of its free variables let g_P(V)=gcd of nonconstant coefficients after setting Y_i=0 for i outside V. Keep a map from divisors d|M to the minimum activation price among subsets with gcd(M,g_P(V))=d. Use infinity for missing states. For a variable, the inactive state d=M has cost 0; active state d=gcd(M,D_i) has cost h_i if allowed. Constants have only inactive state. For disjoint-variable subtrees, addition combines states d,e by d'=gcd(d,e); multiplication by

    d'=gcd(M,b*d,a*e,d*e),                                   (5)

where a,b are the fixed constants of the two subtrees. Add the two activation prices and retain the least cost for each output state. Equation (5) follows from the unbudgeted content identity and clipping to M; each state's exact gcd may be replaced by its gcd with M in any calculation modulo M. Induction on the read-once tree proves the resulting map exactly minimizes activation cost over subsets for each clipped gcd. At the root retain only states d|Delta. Their minimum price is a necessary equality cost. This is exact for the clipped support-content relaxation, not for actual equality or reachable residues. If M is a multiple of every possible nonzero support gcd, it gives J exactly, though such M may be expensive. The gcd-state algorithm does not need to factor M; states are generated by gcds. Its worst-case size is at most the number of divisors of M, but that number can be large.

**Joint magnitude refinement.** In the same DP keep minimum shifted value F at the support corner t=1_V for each (d, exact activation price<=S). At a variable this is A_i or A_i+D_i; for addition/product combine the minimum values using the same gate. Monotonicity of positive arithmetic and independence of subtrees make each minimum exact for that state. Any real specialization with support V has value >= its corner value. Reject a state if its minimum exceeds N, or exceeds the maximum allowed candidate factor size. Use the exact-price dimension to preserve the shared resource constraint; keeping a single minimum value and a single minimum cost separately can fabricate an unrealizable pair. This extends to Pareto sets of (price, minimum value) per d; a pair dominated in both quantities can be discarded. Further dominance is possible: state d1 dividing d2 with no larger cost and value dominates d2 for this rejection relaxation, since gcd of products in (5) preserves divisibility. A smaller gcd weakens a divisibility restriction, so keeping it is safe for a lower bound but not for exact reachable-state reporting.

For a chosen support that survives, shift its active coordinates to t_i>=1 and fix inactive coordinates at 0. The earlier exact budgeted gcd theorem may then be reapplied to the new basepoint with slack S−w(V), yielding a stronger affine congruence on that cell. This is a refinement, not a requirement to enumerate every support. The dual/DP can close many support families before such branching. Combine any surviving cells with existing interval-carry tests, magnitude bounds, and inverse-quotient tests; these retain their own proofs. No additive combination of carry and congruence charges has been proved here.

## 6. General finite-difference lattice certificate (beyond multilinearity)

Let D be any finite downward-closed subset of nonnegative integer vectors containing zero. Let V(t) be ANY integer vector-valued function on D, including multiple polynomial observations of exponential specializations. For multi-index alpha in D define the forward difference vector

    v_alpha=sum_{beta<=alpha} (-1)^(|alpha−beta|) product_i binom(alpha_i,beta_i) V(beta).

For alpha nonzero, the coefficients sum to zero. The Newton identity is

    V(t)=sum_{alpha<=t} product_i binom(t_i,alpha_i) v_alpha.

It follows by binomial inversion independently in each coordinate; D contains all indices in these sums. Therefore the integer lattice generated by all V(t)−V(0), t in D, is EXACTLY the lattice generated by v_alpha for nonzero alpha in D. Proof: every difference is an integer combination of the v_alpha by Newton inversion, and each v_alpha is an integer combination of differences by its definition. QED.

Consequently V(0)+that lattice is the smallest affine integer lattice containing all feasible observations. Any integer linear functional u and modulus m such that u dot v_alpha=0 mod m for all nonzero eligible alpha yields a simultaneous congruence u dot V(t)=u dot V(0) mod m. Hermite/Smith normal forms can describe all such linear modular restrictions; membership is only necessary for actual reachability. This generalizes the earlier scalar gcd theorem to nonmultilinear polynomials and joint outputs. For a polynomial F=sum c_gamma X^gamma and V(t)=F(A_i q_i^t_i), q_i=3^h_i, the differences have explicit coefficients

    v_alpha=sum_gamma c_gamma product_i [A_i^gamma_i (q_i^gamma_i−1)^alpha_i],

with 0^0=1. The formula follows from repeated forward differences of each exponential monomial. For multilinear F, higher differences for a fixed support are integer multiples of its Boolean-shift coefficient, recovering the previous gcd theorem. Unlike scalar gcd, a joint lattice can retain correlations between several observations. For instance V(t,u)=(3^t,3^u,3^(t+u)) with t+u<=1 has V0=(1,1,1), differences (2,0,2) and (0,2,2). The third coordinate must equal the sum of the first two minus one in that budget region, a relation invisible to independent gcds of the three coordinates. This example is purely symbolic. For products of two templates, outputs (F,H,FH) can be combined with certified factor/cofactor intervals or residues, but a lattice passing test does not prove existence of a factor pair. A finite general Newton table can be exponential; compact read-once or low-dimensional observational constructions are open. For non-downward-closed domains use a covering downward-closed set only for necessary constraints; exact minimality is then lost on the original domain.

# Budgeted congruence-content sieves for low-defect templates

13 December 2026. Symbolic research increment; no direct complexity or exponent search. This develops the adaptive precision question from the earlier interval-carry and inverse-quotient note. No new endpoint complexity bound, benchmark, or literature-priority claim.

## 1. Current evidence and relation to earlier work

Read the latest Drive `Current-status-and-audit-2026-12-13.md` and `interval-carry-and-quotient-sieves-2026-12-13.md`, and inspected the prefix-related search results. The first note reports prior equality through pure exponent 140 (not independently replayed here). The two open unrestricted unit-branch obligations at 141 remain C(Q−1)≥274 and C(Q−2)≥273, where Q=(2^141−1)/7. Importantly, the new audit reports complete prime factorizations with recursive Lucas witnesses for both residuals, superseding the earlier statement that their root cofactors were unresolved. The recorded factorizations are:

- Q−1 = 2^3·3^2·47·139·178481·2796203·168749965921·10052678938039.
- Q−2 = 17·1100591·39529547999·538436660154627448799047.

The 383 and 7 proper unordered factor pairs respectively remain open after the cheap screens in that audit. Descendants may still require factorization. Neither these factorizations nor their complexity bounds were independently replayed in this symbolic round. The mixed-through-84 archive is reported in the current audit, but was not replayed; do not present it as an independent result here.

Sources: https://drive.google.com/file/d/1I-eREa3pmNN_-UnGNTOv0L-Ob0eknj-k/view ; https://drive.google.com/file/d/1m_X_Uo_P6BJ65buXUbZLxHKR0gk6NBgi/view ; https://drive.google.com/file/d/1QbrGphabhXkhMXMTqbTahDcdrwDIBXoO/view ; https://drive.google.com/file/d/1lLtsv1uSKWSxTWoGLrT54kKvibGmaYbF/view . This is not a full literature or project-wide duplicate audit.

## 2. Exact content of a multilinear exponent box

Let F be an integer multilinear polynomial (positive coefficients for low-defect applications), and restrict exponents to

    e_i = r_i + h_i t_i,  0 ≤ t_i ≤ U_i,
    r_i ≥ 0, h_i ≥ 1,
    Σ h_i t_i ≤ S.

All variables and bounds are integral. A fixed variable U_i=0 is substituted at its base value. If S<0 the box is empty. Infinite U_i can be replaced by floor(S/h_i) when S is finite. Define A_i=3^{r_i}, D_i=A_i(3^{h_i}−1). Then

    3^{e_i}= A_i + D_i Y_i(t_i),
    Y_i(t)= (3^{h_i t}−1)/(3^{h_i}−1).

Here Y_i is an integer, Y_i(0)=0 and Y_i(1)=1. Let P(Y)=F(A+D Y)=Σ_{I⊆[d]} a_I ∏_{i∈I}Y_i, with constant a_empty=F(A)=P0. For each I define w(I)=Σ_{i∈I}h_i. Terms involving fixed variables Y_i=0 are dropped. Define

    G_S = gcd { a_I : I nonempty, w(I)≤S, U_i≥1 for every i∈I }.

Zero coefficients do not affect gcd; an empty gcd is zero. Use nonnegative gcds, with 0|x meaning x=0.

**Theorem 1 (exact budgeted congruence content).** G_S is precisely the gcd of all differences F(3^e)−P0 over the budget-feasible exponent box. Hence for every positive integer modulus m, all feasible values have a common residue mod m if and only if m divides G_S. That residue is P0 mod m. If G_S=0 all feasible values equal P0; otherwise G_S is the greatest positive modulus with this property. In particular, a target N is impossible whenever G_S does not divide N−P0.

Proof. A nonzero product ∏Y_i(t_i) requires t_i≥1 for all i in its support. Therefore its support has weight at most S and consists of active variables. Every value difference is an integer combination of the eligible coefficients a_I, so G_S divides it. Conversely for each eligible I, every subset J⊆I is feasible at the Boolean corner t_i=1 for i∈J and zero elsewhere. At these corners Y_i=t_i. Multilinear Möbius inversion gives

    a_I = Σ_{J⊆I} (−1)^{|I|−|J|} P(1_J).

Because I is nonempty, the signs sum to zero, so P(1_J) can be replaced by P(1_J)−P0. Thus the gcd of feasible differences divides every eligible coefficient. Both gcds agree, including the all-zero case. The common-residue characterization follows because the all-zero corner is feasible. QED.

This is an exact maximality result for a SINGLE common residue over the domain. It does not characterize the set of reachable residues when values occupy multiple classes, and passing the divisibility test does not certify equality. Multilinearity matters in the converse: Boolean finite differences do not isolate ordinary power coefficients in a nonmultilinear polynomial. The theorem works in any integer base b≥2 with the obvious replacement of 3; complexity budgets below use the ternary cost convention.

**Downward-closed extension.** Replace the weighted budget by any feasible set of nonnegative integer vectors t containing zero such that whenever t is feasible, all coordinatewise smaller nonnegative vectors are feasible. The same theorem holds with eligibility defined by 1_I feasible. Indeed a contributing support has 1_I≤t; the Boolean subsets of an eligible support are feasible. This includes multiple nonnegative weighted budgets and independent caps. Arbitrary non-downward-closed constraints do not have the converse automatically; use a downward-closed overapproximation if needed, which still yields a sound necessary congruence.

## 3. Tree-recursive content: no monomial expansion

The standard low-defect grammar admits a syntactically read-once positive polynomial formula: products of disjoint-variable polynomials, fresh-variable multiplication, and addition of positive constants. After the substitutions A_i+D_iY_i it remains a read-once formula with disjoint free variables at binary gates. For each node P define g_P[j] as the gcd of all coefficients of monomials of exact weight j (0≤j≤S). Absent coefficients have gcd zero. In particular g_P[0]=constant coefficient, since all h_i>0. The coefficients are nonnegative here. Fixed variables are evaluated as constants.

- Constant c: g[0]=c; all other entries zero.
- Active substituted variable A_i+D_iY_i: g[0]=A_i, g[h_i]=D_i if h_i≤S; other entries zero.
- Addition P+R on disjoint free variables: g[0]=g_P[0]+g_R[0]; for j>0, g[j]=gcd(g_P[j],g_R[j]).
- Multiplication P R on disjoint free variables:

    g[j] = gcd_{u+v=j} (g_P[u] g_R[v]).

Proof of addition: no nonconstant support occurs in both disjoint-variable operands; their constants alone combine. Proof of multiplication: a monomial support splits uniquely into its intersections with the two operand variable sets. Its coefficient is the product of the two coefficients. For fixed weights u,v the gcd of all pairwise products of two finite coefficient families is the product of their gcds (by prime valuations or Bezout). Empty families contribute zero. Taking the gcd over weight allocations proves the rule. Higher weights can be discarded at every step because weights are nonnegative. QED.

At the root P=F(A+DY), the answer is G_S=gcd(g[1],...,g[S]). Compute the entire filtration G_0=0, G_j=gcd(G_{j−1},g[j]) in one pass. Each node needs only S+1 entries and a naive product requires O(S²) integer multiplications and gcd operations. Thus for a formula of n nodes the operation count is O(n S²) (bit lengths matter separately). This is pseudo-polynomial in the numerical slack S, not an exponential monomial enumeration. No prime factorization or enumeration of exponent tuples is needed. The read-once hypothesis is indispensable to the simple recurrence; for general multilinear sums with overlapping variables, coefficients of the same support may combine and the displayed gcd recurrence need not be exact.

There is a faster unbudgeted special case: retain the base value a and gcd g of differences over each independent domain. Use the [canonical two-state fixed-divisor fold](../arithmetic-trees/general-prime-fixed-divisor-fold/README.md), (a,g)+(b,h)=(a+b,gcd(g,h)) and (a,g)*(b,h)=(ab,gcd(bg,ah,gh)). For arbitrary independent finite domains the same rule follows from the mixed difference (x-a)(y-b)=xy-bx-ay+ab using the legal basepoint combinations, even without progression parametrization. Singleton domains use g=0. For a variable restricted to an arbitrary nonempty finite set of exponents E, let r=min E and d=gcd{e−r:e∈E}; its pair is (3^r,3^r(3^d−1)) when d>0, and (3^r,0) when E is a singleton. The exponent gcd identity follows from the Euclidean algorithm on 3^u−1. This exact two-number recursion applies to independent domains, not a shared budget. The weighted-array recursion recovers the stronger budgeted result.

## 4. A new complexity price: the divisibility filtration

For a cost-preserving ternary template of displayed base cost c, the cost is c+3Σ e_i. The available slack at leaf cap L is S=floor((L−c)/3)−Σ r_i. Reject S<0. For fixed box and target N define

    s*(N) = min {s≥0 : G_s | (N−P0)}

within the available computed range; no such s means the box is excluded. The divisibility condition is monotone in s because G_{s+1}|G_s, using the zero convention. Every equality specialization requires

    Σ h_i t_i ≥ s*(N).

Thus the template's displayed cost is at least c+3Σ r_i+3s*(N). This is a lower bound on the cost of the covering specialization, not an unconditional bound on C(N) unless the complete cost-preserving catalogue and all other cases are accounted for. For a particular prime p and threshold a≥1,

    v_p(G_s)=min_{I nonempty, w(I)≤s} v_p(a_I),

with infinity for zero/empty entries. Consequently the first s at which G_s ceases to be divisible by p^a is precisely the smallest weight of a support whose coefficient is not divisible by p^a. The array DP can equivalently be run using min-plus p-adic valuations for selected primes. The gcd version needs no factoring and combines all primes automatically. Independent prime prices cannot be added without a separate joint-resource proof.

**Strict budget example, by hand.** Take F=(1+x)(1+y), x=3^{1+t}, y=3^{1+u}, t,u≥0. After substitution x=3+6Y, y=3+6Z,

    P=16+24Y+24Z+36YZ.

The independent-box gcd is gcd(24,36)=12. If t+u≤1, the cross coefficient is unavailable, giving G_1=24. Target 28 lies between the attainable endpoint extrema 16 and 40 and passes the unbudgeted congruence (28≡16 mod 12), but fails the exact budgeted congruence (28−16=12 is not divisible by 24). This is strict improvement over using the strongest common residue of the independent box, not over an exhaustive reachable-residue table. The example is a symbolic check, not a frontier complexity computation.

A family: use step h odd, r_x=r_y=1 and slack S=h. With D=3(3^h−1), the polynomial is 16+4D(Y+Z)+D²YZ. The budgeted gcd is 4D; independent-box gcd is 2D because v_2(D)=1. In particular the target 16+2D passes the unbudgeted congruence but fails the budgeted one. Its magnitude is within the feasible endpoint extremes. This separates the two congruence methods for arbitrarily large moduli.

## 5. Factorization-free quotient coupling and joint template certificates

Apply Theorem 1 to a candidate nonunit factor f of n. Every feasible factor satisfies f≡P0 mod G_S. For G_S>0 set d=gcd(P0,G_S). Necessarily d divides n if f divides n. In fact d is the exact gcd of all feasible factor values, by gcd(P0, all differences). If d|n, then for d<G_S any cofactor g satisfies

    g ≡ (P0/d)^{-1}(n/d) mod (G_S/d).

When d=G_S only the divisibility condition remains. When G_S=0 the factor value is exactly P0, so direct division suffices. This is the earlier inverse-quotient rule with a NEW, automatically determined, budget-sensitive modulus. Intersect the cofactor congruence with the rigorously available interval [max(2,ceil(n/U)), floor(n/L)] for 2≤L≤f≤U, and any independent cofactor growth cap. A fixed surviving cofactor gives a specific factor target and therefore the equality sieve of §4 and the prior interval-carry sieve. No primality claim follows from this rule.

In the odd-step family above, every factor feasible at slack h is divisible by gcd(16,4D)=8, while gcd(16,2D)=4 on the independent box. A candidate integer n≡4 mod 8 is rejected for every such factor, without any factorization. This is a strict gain even at the level of universal factor divisibility.

For two proposed factor templates F and H with disjoint variables, the combined product F H is itself read-once and the weight budget is shared. Apply Theorem 1 directly to F H. One may also apply it to F+H for additive root coverage. The joint filtration excludes cases where independent congruences for the two operands are each feasible but not simultaneously compatible with the total exponent budget. This is an architecture for complete certificates only when every admissible template pair is covered, with correct base costs and root restrictions. No conclusion about the actual number of pairs or speed follows yet.

## 6. Residual carrying after partial evaluation: audit and improvement in representation

A natural complementary rule is to subtract the fixed part of a template before applying carry tests. Fix any subset of exponents and set the remaining variables to zero to obtain the constant part A of the resulting polynomial; write F=A+R(X). If N<A reject by positivity. If R is nonzero and N=A reject, because all actual specialized variables are positive and coefficients nonnegative. Otherwise use the target N−A for the positive residual polynomial R (which may have zero constant coefficient). This removes known terms and allows the previous inverse carry constraints to use the residual digit positions rather than those of N.

Token accounting must be consistent. Suppose the formula's fixed token convention has W0 tokens in A and W1 in R. The new carry budget is T1=(W1−s_3(N−A))/2. The old budget T=(W0+W1−s_3(N))/2 satisfies

    T−T1 = (W0−s_3(A))/2 + (s_3(A)+s_3(N−A)−s_3(N))/2 ≥0.

Both terms are actual carry counts. In fact the prior global minimum-carry completion with just the fixed tokens already forces exactly T−T1 carries at minimum: the cheapest additional free token completion is the canonical digit expansion of N−A, since any expansion of this residual uses at least s_3(N−A) tokens. Thus the residual digit-mass test is NOT a strictly stronger mathematical condition than the prior exact selected-token completion. Its value is representing the remaining constraints and reducing the target used for subsequent interval or basis sieves, without repeatedly counting fixed tokens.

The split can be computed recursively on endpoint histograms in the previous note: maintain a pair (known, active), with product (K,A)(L,B)=(KL, KB+AL+AB) and componentwise addition. Fixed leaves are known; unfixed variable leaves active; constants known. This counts all labeled tokens of the chosen tokenization, with no subtraction of polynomials or expansion of monomial supports. A new normalization of coefficients may improve carry budgets further, but then W1 and every token histogram must use that same new convention. The budgeted congruence sieve in §§2–5 does not depend on the choice of carry tokenization.

## 7. Proposed independent proof-record format

A negative certificate for a symbolic region should store:

1. A complete template/cover provenance and root type, with constructive base cost and any exact-cost coverage theorem; all anchor dependencies explicit.
2. The exponent arithmetic progressions, lower offsets, upper caps, and shared leaf slack S. The verifier checks box coverage at every split. Splits may refine progressions (e.g. parity) or increase lower endpoints; no feasible exponent may be omitted.
3. The root base value P0 and gcd filtration G_s, recomputed by the exact read-once recurrence. If only a proposed common divisor M is stored, the verifier can alternatively prove M divides every eligible nonconstant coefficient; maximality is not required for soundness.
4. A rejection reason: G_S∤(N−P0); target or factor magnitude contradiction; cofactor interval/congruence empty; or subsequent validated residual carry/other existing proof. At unresolved leaves, return UNKNOWN.

For a cheap modulo-only checker at a chosen M, the weighted gcd recurrence may be evaluated modulo M with gcds including M: set each label to gcd(M, actual label), except that the exact or modular constant coefficient at weight zero is needed for addition. Truncated convolution products can be reduced modulo M before gcd, since gcd(M,ab)=gcd(M,gcd(M,a)gcd(M,b)); this follows by prime valuations. The root nonconstant coefficient test is then exact for divisibility by M, without carrying arbitrarily large coefficients. This verifies any proposed modulus cheaply and needs no factorization. Exact full gcd computation is useful for discovery and gives maximal modulus. Do not use modular labels to claim the actual numeric gcd or exact factor value.

No direct exponent or complexity search, benchmark, or independent endpoint replay was performed. The main new results are the exact budgeted common-congruence theorem, its read-once gcd convolution, and the divisibility-filtration price. The residual-carry argument explicitly records its equivalence to an earlier exact completion test to avoid redundant claims. The principal open issue remains a manageable complete template/region cover for the actual high-defect obligations; soundness alone does not give a short or fast certificate. Keep prior certificate records intact.

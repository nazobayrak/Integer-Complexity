# Rational-ray rigidity for coordinated factor shifts

Integer Complexity Research. New exact arithmetic compression of bounded opposite-sign edits, with an independently checked factorization and finite obstruction at exponent 141. This is **not** a new lower bound on C(2^141), nor an exclusion of its unit-exterior root. The general conjectures remain open. No literature-priority claim.

## 1. Synchronization and audit

Read the preceding `proportional-quotient-and-exterior-absorption-2026-12-13.md`, the norm and scale-gap sections of `multifactor-descent-research-2026-12-12.md`, the first-layer paired-divisor note, the k=141 low-defect closure note, and the new DAG v30 report. Searched the Drive notes for continued-fraction/direction-based overlap. The earlier norm identity, bounded-squareclass rigidity, prime-index CRT restrictions, and exterior absorption identities are retained; they are not claimed again as new. Here the new ingredient is a rational-direction uniqueness theorem that needs **neither a squareclass restriction nor an ineffective threshold**. It compresses all numerically admissible opposite shifts into one primitive ray, with exact quadratic/CRT filtering of its multiples. This is a targeted comparison, not an exhaustive novelty review.

Current scope correction: the v30 report now records a joint reference replay proving C(Q−2)≥273 and C_+(Q−1)≥274 (conditional on the project's catalogue completeness), for Q=(2^141−1)/7. Product-root closure C_times(Q−1)≥274 and other exterior work remain outstanding in that report. This supersedes the older statement that both residual labels were completely open. The reported pure equality through 140 has not been independently replayed here. The present numerical experiment is independent of those complexity labels.

One minor counting clarification: 2^141−1 has six distinct prime factors. It has 31 nontrivial unordered **two-block** partitions, and Bell(6)−1=202 nontrivial set partitions into any number of blocks. The low-defect closure note's count 202 is consistent with flattened partitions, not the count of binary splits. We verify the factorization afresh below.

## 2. Precise edit model and arithmetic displacement

Let N=A+ab, with A,a,b positive integers, and q=ef≥2 a divisor of N. Consider the legal positive replacement

    H=N/q = ((a+t)/e) ((b−d)/f) + J,                         (1)

where t,d are positive integers, t≤T, d≤D<b, e divides a+t, f divides b−d, and J is a nonnegative integral repair. Take D=min(D_original,b−1) if necessary. The opposite orientation (decrease a, increase b) is handled by exchanging a,b. All formula occurrences remain separately paid. A zero repair is an omitted additive term, and unit factors can be omitted. No numerical subtraction is used as an operation inside the new formula: a+t and b−d are independently constructed positive integers.

Define E=A−qJ. Expansion of (1) gives

    t b − d a − t d = E.                                    (2)

For a repair cap 0≤J≤Jmax, put E0=max(A, |A−qJmax|). This cap need not come from any complexity conjecture. In particular (2) is equivalent to numerical conservation once the positivity and divisibility conditions hold.

## 3. Theorem I: exact uniqueness of the primitive shift direction

Assume a≥b. For any two admissible shift pairs (t_i,d_i), (2) gives

    a(d_1 t_2 − d_2 t_1)
      = t_1 t_2(d_2−d_1) + t_1 E_2 − t_2 E_1.

Its absolute right-hand side is at most T²(D−1)+2T E0. Hence if

    a > T²(D−1)+2T E0,                                     (3)

then the determinant is zero and every admissible pair has the same reduced ratio d/t. There is at most one primitive positive integer pair (t0,d0) such that all admissible shifts have the form

    (t,d)=lambda (t0,d0),  lambda a positive integer.       (4)

Proof: the determinant is integral, and any nonzero value would have absolute left-hand side at least a. Proportional positive integer pairs are integral multiples of their unique relatively prime representative. QED.

For b≥a the symmetric sufficient condition is b>D²(T−1)+2D E0, obtained by eliminating a instead. This theorem applies even before imposing q divisibility and therefore also after imposing it. It is a restriction on admissible edit geometry, not a guarantee that any edit exists. There is no restriction on the squarefree parts of td, N or A.

### Continued-fraction recovery (slightly stronger precision hypothesis)

If a≥b and

    a > 2T(TD+E0),                                         (5)

then (2) implies

    |d/t − b/a| = |td+E|/(at) < 1/(2t²).

After reducing d/t to d0/t0, the bound is still strictly below 1/(2t0²). By the classical elementary continued-fraction criterion of Legendre, d0/t0 must be a convergent of b/a. When b>a use b>2D(TD+E0) and the convergents t0/d0 of a/b. Condition (5) implies (3).

For completeness the needed strict Legendre criterion follows from the two finite simple continued-fraction expansions of a reduced fraction p/r. If r>1, its canonical predecessor p'/r' has 0<r'<r and determinant of absolute value one. The intervals on the two sides of p/r in which the corresponding expansions are prefixes extend to the mediants (p+p')/(r+r') and (2p−p')/(2r−r'). Their distances from p/r are 1/[r(r+r')] and 1/[r(2r−r')], each >1/(2r²). Every point within the latter strict radius therefore has p/r as a convergent. This prefix fact follows by writing the next complete quotient as z>1 and the value as (zp+p')/(zr+r'); the alternate expansion uses predecessor (p−p')/(r−r'). For r=1, a positive integer p is a convergent of every nonnegative number within 1/2, by its integer part or the next partial quotient 1. At exact equality x=p/r the fraction is itself the final convergent. For rational x strictly inside these intervals, the canonical expansion contains the prefix; if the next complete quotient were exactly 1 it would be at the excluded mediant boundary. Thus the ordinary Euclidean algorithm suffices for the strict criterion, including rational targets.

We use (5) for the computational compression and report UNKNOWN when it fails. It is not valid to use the convergent-only search outside this hypothesis. The weaker determinant theorem (3) still proves uniqueness in some of those cases, but no search rule for them is claimed here.

## 4. Theorem II: exact quadratic and congruence compression

For a candidate primitive ray (t0,d0), let P=t0 d0>0, W=t0 b−d0 a and L=min(floor(T/t0),floor(D/d0)). Then (2) becomes the single integer quadratic

    E(lambda)=lambda W−P lambda²,   1≤lambda≤L.             (6)

The required repair range is precisely

    A−qJmax ≤ E(lambda) ≤ A.                               (7)

The quadratic is concave and integer-unimodal. Its maximum over [1,L] occurs at the nearest integer to W/(2P), clamped to the interval; ties can be assigned to either side. On each monotone branch the inverse image of (7) is an integer interval (possibly empty), whose endpoints are found by exact binary search. Thus at most two intervals describe the full pre-congruence numerical set for a primitive ray.

Divisibility is exactly the two linear congruences

    t0 lambda ≡ −a (mod e),  d0 lambda ≡ b (mod f).         (8)

Solve each by dividing by its coefficient gcd if the residue is divisible by that gcd; otherwise reject. Generalized CRT combines them into one residue class modulo M or declares inconsistency. Intersect the class with the at most two intervals. Because q=ef divides N and divides the shifted product by (8), q divides A−E(lambda); no additional repair integrality check is needed. Conversely every integer in the resulting progressions gives a legal positive decomposition (1) with repair J=(A−E)/q. This is exact, not a relaxation.

Under (5), enumerate the O(log max(a,b)) convergents, keep the positive pairs with bounded coordinates and a nonempty interval (7), and apply (8). By Theorem I at most one primitive ray remains even before (8). The result has at most two arithmetic progressions per ordered scale allocation. Euclidean arithmetic, modular inverses, and monotone integer bisection run in polynomial bit time in the supplied numerical inputs. The intervals can be enormous; the compressed set need not contain polynomially many individual edits. Computing true integer complexity of the surviving factors/repairs is a separate problem, and is not solved by this theorem. For q=2^h there are h+1 ordered allocations; for q=2^h3^j there are (h+1)(j+1).

### Curvature bound on the number of surviving shifts

Suppose the combined congruence step is M, and K distinct multipliers on the same ray survive. For three ordered multipliers x<y<z, the quadratic satisfies the exact chord identity

    E(y) − [(z−y)E(x)+(y−x)E(z)]/(z−x)
       = P(y−x)(z−y).

If all three lie in the strip (7) of width qJmax, the left side is at most qJmax. Select the smallest, largest and middle of the K multipliers. Their spacings are at least M, giving

    P M² floor((K−1)²/4) ≤ q Jmax                           (9)

for K≥3, and the inequality is automatic for K=1,2. In particular K≤2 floor(sqrt(qJmax/(PM²)))+2. If PM²>qJmax, at most one point can survive on each side of the real vertex: on a monotone half-line, two distinct points separated by at least M have quadratic difference at least PM². This refinement includes equality of values on opposite sides.

For odd a,b and q=2^h, a nontrivial power-of-two scale e forces t0 and lambda odd, and similarly f forces d0 and lambda odd. Any consistent congruence class then has M=max(e,f)≥sqrt(q), so (9) implies K≤2 floor(sqrt(Jmax/P))+2. When all scale is assigned to one factor, M=q and the stronger bound is K≤2 floor(sqrt(Jmax/(qP)))+2. These bounds do not assume complexity is monotone under unit shifts.

For unit exterior A=1, (6) also gives lambda | (1−qJ), so lambda is coprime to q. If J=0 then lambda=1 and the shifted unscaled product equals N. When N is a power of two, the quotient is already a product of powers of two, which cannot save in a least-failure argument at a smaller known exponent. For positive J, the divisibility yields a separate arithmetic test; e.g. if lambda>1 then qJ≥lambda+1. It does not imply a uniform complexity comparison for J.

## 5. Cost-sensitive localization and asymptotic scale of the theorem

Let M(l) denote the exact maximum integer achievable with at most l literal ones, M(1)=1 and the standard integer-break rule for l≥2 (product of twos and threes). For a positive target H and a proposed leaf cap B, define the necessary additive width

    U(H,B)=max { min(M(i),floor(H/2)) :
                  1≤i<B, 2 M(B−i)≥H, M(i)+M(B−i)≥H },

with empty maximum zero. This is a certified upper bound for the smaller summand of any positive additive-root construction of cost ≤B: take i to be its supplied small-child cost, allow the remaining budget to the other child, and apply the maximum-value bound. It need not be the actual largest achievable smaller summand.

For (1) the product P_shift=((a+t)/e)((b−d)/f) is at least (a+1)(b−D)/q. If this lower bound exceeds U(H,B), any putatively saving construction with J>0 must have J≤U(H,B), because the product cannot be the small summand. Set Jmax=U(H,B); the zero-repair case is included as well. If this product-dominance hypothesis fails, the method with this cap does not reject the edit. A more general analysis would also need to cover the repair-dominant case. For a first dyadic failure use B=2(k−h)−1 at H=2^(k−h), and the analogous canonical cost minus one for smooth mixed anchors. This filters possible saving *edits*, not the original root display. In fact the finite arithmetic result below proves absence even before computing any shifted-factor costs.

**Uniform asymptotic regime.** Put kappa=3/log2(3), beta=2/kappa−1≈0.05664167. For a saving additive-root construction at 2^m, the small summand is O(2^(beta m)), by the growth inequality (product of summand values)^kappa ≤2^(2m−1) and the larger summand ≥2^(m−1). The same estimate is valid for U(2^m,2m−1): apply M(i)≤2^(i/kappa) to its defining inequalities, or bound the putative smaller child by M(i) with M(B−i)≥2^(m−1). In a hypothetical optimal first-failure display with A small and dominant ab, A=O(2^(beta k)) and max(a,b)≥sqrt(2^k−A).

Allow both orientations, t,d≤S=2^(rho k), and quotient exponent h≤sigma k+O(1). Suppose

    0≤rho<1/6,   rho+beta+(1−beta)sigma<1/2.                (10)

For large k, the larger factor dominates S, so after decreasing it by at most S (if it is the decreased factor) it is still at least half its original value. The shifted product divided by q is therefore at least max(a,b)/(2q), and exceeds U(H,B) because 1/2−sigma>beta(1−sigma). Hence the repair cap is applicable. Moreover E0=O(2^[(beta+(1−beta)sigma)k]), so 2S(S²+E0)=o(2^(k/2)). Consequently (5) holds uniformly in this whole regime. All admissible bounded opposite-sign saving edits in every fixed factor pair and scale collapse to at most one primitive ray and two progressions per scale allocation. For example rho=0.16 and sigma=0.29 satisfy (10); the admissible shifts and quotient scales can therefore grow exponentially with k. This is a compression theorem, **not** a proof that the progressions are empty for arbitrary k. No Roth/Ridout theorem is needed here, unlike the separate fixed-squareclass argument.

## 6. Exact finite obstruction at the current exponent 141

Use N=2^141 and A=1. The six distinct primes

    7, 2351, 4513, 13264529, 4375578271, 646675035253258729

have product N−1. The accompanying standard-library checker verifies recursive Lucas primality certificates (28 distinct certified primes including 2). For each p>2, the exact prime factorization of p−1 is verified recursively; the witness g satisfies g^(p−1)=1 mod p and gcd(g^((p−1)/r)−1,p)=1 for every prime r|p−1. Its order modulo every prime divisor of p must therefore be p−1, forcing that prime divisor to be at least p. This establishes primality without assuming probabilistic tests. SymPy proposed the certificate factors during discovery only; no third-party library is used in replay. The complete factorization ensures precisely 31 unordered nontrivial binary factor pairs, covering all two-block groupings of flattened factors.

**Finite theorem.** For every oriented proper factor pair a,b of 2^141−1, for every 1≤h≤40, and every ordered factor allocation ef=2^h, there is no positive decomposition (1) with 1≤t,d≤2^23, b>d, and a possible saving at the quotient, as measured by the necessary additive-width cap at B=2(141−h)−1. More precisely the checker proves that the product-dominance condition holds, the continued-fraction precision test succeeds, and the numerically admissible repair interval and divisibility constraints have **empty intersection** for all such pairs and scales. This rules out this grammar of edits, not the entire unit-root case, and does not assume the conjecture at any exponent to establish the arithmetic emptiness.

There are 31×2×40=2480 oriented-pair/scale instances. Exactly 2479 have no primitive ray even before congruences. The one remaining pre-congruence candidate is

    a=1520333007880411271879,
    b=1833541161947592700169,
    h=40, U(H,B)=27,
    t=6233737, d=7517967, lambda=1.

It has E=−18077470001119, so 1−E=18077470001120 has remainder 485283956704 modulo 2^40. Equivalently v2(a+t)=4 and v2(b−d)=1, insufficient for any allocation of 40 binary divisions. It cannot yield an integral repair. The script checks all 41 ordered allocations for this candidate.

**Adaptive extension.** For every oriented pair and h, choose the largest symmetric shift radius S for which both the sufficient CF precision condition and the product-dominance condition hold, with effective D=min(S,b−1). Both are monotone in S, so bisection finds this radius. Across the same 2480 instances these radii range from 8,699,970 to 182,169,242,013,871,994,325. Again the same sole pre-congruence candidate appears and is rejected, with no precision failures. The enormous upper radius is a per-instance value (mostly from unbalanced factorizations); it is **not** a uniform radius for every pair. The uniform result is the stated 2^23 radius, or the minimum adaptive radius if desired.

A positive control prevents vacuous testing: for even k=80, a=2^40+1, b=2^40−1, q=2^h (1≤h≤10), t=d=q−1, e=q, f=1, we have J=q. The algorithm retains this candidate at every scale. This is simply the familiar canonical-pair algebra; it is not a saving certificate.

## 7. Verification and research consequences

Run `python3 shift_ray_audit.py` without -O. Fresh results: 20,000 quadratic interval tests; 17,618 complete CF/CRT comparisons against exhaustive shift enumeration on generated small-radius instances, 8,619 nonempty cases, 8,619 curvature checks, zero precision skips among accepted regression inputs and zero failed assertions. Generated regression inputs not satisfying the stated domain are skipped before comparison. The executed log is included. The two finite exponent scans use integer arithmetic only, with verified complete factorization; the regression generator's small floating rounding only proposes examples, never decides admissibility. These checks are not substitutes for the proofs.

The previous exterior absorption lemma always gives a numerical ceil/decrement repair. The present result explains why that existence alone cannot solve the conjecture: in the stated large two-factor edit domain at 141, every repair is either too large for a saving construction, fails the divisibility conditions, or is outside the grammar. Unlike brute force over shifts, the proof uses one-dimensional rational reconstruction and exact integer quadratic geometry. It may be used to narrow future searches, not to count these failures as new root exclusions. Existing one-factor shifts, same-sign shifts, more than two independently edited factors, repairs outside the small-summand regime, h>40, and other exterior values have not been exhaustively treated here. The project-reported exponent certificate frontier is unchanged by this work; the new v30 residual results were read but not independently replayed.

Next target: extend the determinant argument from a single rational slope to a bounded-rank integer lattice of simultaneous factor shifts. The challenge is that higher products introduce polynomial cross-terms and may allow independent directions. The already established scale-gap and hierarchical norm identities constrain these terms, but do not establish a universal low-rank parametrization. A second concrete target is to test exact small-repair arithmetic along other fully certified exteriors while accounting for exact shift costs rather than treating numerical feasibility as proof of a saving.

Internal sources:
- Exterior absorption: https://drive.google.com/file/d/1Url7fZV3JVLMz7F1OivfKAAxJ1z5iiK9/view
- Multifactor descent: https://drive.google.com/file/d/1KxnSvUcQiam1Ln6WAlXBNRALnjxZN0Y4/view
- First-layer paired-divisor obstruction: https://drive.google.com/file/d/1Sw6mezhIO0sAFfq9tEEt6YJB3k7sf8y2/view
- k141 low-defect closure: https://drive.google.com/file/d/1DDFQvQcS1mdawTyC6T_w_erL76m_YeFk/view
- Latest reviewed DAG v30 residual report: https://drive.google.com/file/d/1GJ9cJo-PUTdx7kKefQa4p7uApFfxUv6_/view

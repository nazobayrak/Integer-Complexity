# Hierarchical precision decomposition

Exact telescoping, nonsmooth defect budgets, and the obstruction to a global descent proof | 12 December 2026

Research continuation for Integer Complexity — Research and Algorithms. Status: proved conditional structural theorems, one finite computer-assisted lemma with reproducible verification, and an explicit obstruction. The unrestricted powers-of-two and mixed-power conjectures remain open. This note does not certify additional exponents.

Current research checkpoint — 13 December 2026

Consolidated guide to the proved hierarchical results. The original sections remain the proof record, including concurrent additions; use the descriptive headings rather than the historical numbering alone, since independently appended sections share a number.

Defect and interface accounting: retained-tree defect telescoping and anchored smooth-precision estimates (§§1–7); nonsmooth star packing, multi-frontier separation and residual defect (§8). The Fermat-product example shows why nonsmooth interface charges cannot generally be discarded.

Digit and stabilization machinery: explicit ternary digit bound w₃(n)≤600·2^{δ(n)} and sufficient stabilization threshold J*(D)=ceil[300(2^D−1)+2820D] (§9). Later shielding-amplification improvements apply only to their stated architectures. Bounded-carry digit recovery, fixed-template inversion, and exact prime-transfer lattices appear under “Digit-recovery rank, local entropy, and exact hierarchical prime transport.” Cross-reference: https://docs.google.com/document/d/1UDnnyqkBsJNeB2VzsHgr0Kl1L9BrF3Pdmk1LVpQw-hU/edit.

Visible versus hidden prime resources: “Joint prime extraction and boundary compression credits” (§12) proves the exact extraction saving Σ_i u_{i,p}−I_p=Σ_add μ_{v,p}, the joint visible overlap budget (37), and the signed hidden collision ledger (39). Boundary compression credits and new additive literal units must be retained in the cost comparison. The exact example 734=2+732 demonstrates their necessity.

Latest primary advance: “Heterogeneous precision prices, residue pruning, and finite positive-penalty catalogues” (§14). Independent leaf perturbation levels give an integral covering polyhedron, a convex marginal-price recursion (43–44), and a constructive residue-pruning lemma (47). A saving reduced additive-root dyadic expression of exponent a has excess full-protection expenditure E=H₂−L≥(4/5)a² (49). Here H_p is the minimum total leaf protection at demand v_p(V); E is not ordinary defect. For every λ>0 an exact finite dyadic block catalogue suffices, with possible saving-block exponents a≤5η/(4λ). The mixed penalty Π=H₂+H₃−(2a+3b) yields a finite catalogue with log₂V≤max(16,10η/λ). Ordinary homogeneous attainment is equivalent to a finite right derivative of the penalized homogeneous value at λ=0; for the dyadic ray it is also equivalent to an initial affine phase.

Proof-status audit: (i) the pure dyadic quadratic estimate uses equal root child valuations, the growth bound on the smaller child, and positive collision prunings; (ii) the mixed estimate uses separate 2- and 3-protection budgets, not a simultaneous perturbation allocation, and (iii) additivity of the penalties follows from the valuation-prefix merge at products, with reduced pure/smooth formulas as specified. Catalogue cutoffs are sufficient, not claims of a new verification frontier. At λ=0.001 the cutoff 134 makes the all-exponent penalized conclusion conditional on the archived ordinary equality through exponent 134; the historical certificates were not rerun. The finite catalogues approximate ordinary homogeneous complexity from ABOVE; the cutoff bound diverges as λ tends to zero, which does not establish that actual catalogue sizes diverge. The new regressions and their scope are recorded at the end of §14. No unrestricted pure or mixed conjecture has been proved.

Priority: derive a nonreplicating ordinary-defect upper bound on excess protection for optimal saving additive blocks, or an independent lower approximation to ordinary homogeneous complexity. Preserve the distinction between visible overlap, hidden collision gain, nonsmooth interface circulation, and auxiliary protection cost; none may be silently substituted for another.

1. Notation and the retained tree

Let C(x) be the minimum number of literal ones in a positive arithmetic expression. Write V(T) and L(T) for its value and supplied leaf count. All logarithms are binary. Set κ = 3/log₂3 = 1.8927892607…, η = 2 − κ = 0.1072107393…, β = η/κ = 0.0566416671…. The classical growth bound is C(x) ≥ κ log₂x. Define δ(T) = L(T) − κ log₂V(T). For x ≥ 1, put R(x) = log₂(x/(2^{v₂(x)}3^{v₃(x)})); R measures nonsmooth logarithmic mass.

Normalize an optimal tree by removing multiplications by one and using canonical twos, threes, and four as two twos. At products retain both children; at every remaining sum A+B ≥ 5, A ≤ B, discard A and retain B. Denote the discarded operands by A_i, and the numbers of retained two and three atoms by u and t. Every subtree is optimal. The exact defect ledger is

δ(T) = ηu + Σ_i τ_i,    τ_i = C(A_i) − κ log₂(1+A_i/B_i).     (1)

Each τ_i is nonnegative: for A_i=1 use B_i≥4; for A_i≥2 use C(A_i)≥2 and A_i/B_i≤1. For a pure dyadic endpoint N=2^n with L=2n−e, (1) gives Σ_i τ_i = η(n−u)−e. For N=2^a3^b and L=2a+3b−e, the corresponding sum is η(a−u)−e.

2. Anchored Subspace Theorem bound (proof audit)

Lemma. Fix a finite prime set S, a term bound r and ε>0. There exists K(r,S,ε) such that for positive integers z_1,…,z_j, j≤r, with Z=Σz_i and H=max z_i, every anchor z_l satisfies

Σ_{p∈S} max(0,v_p(Z)−v_p(z_l)) log₂p ≤ Σ_i log₂(z_i/(z_i)_S) + ε log₂H + K.     (2)

Here (x)_S is the largest divisor of x supported on S. The same asymptotic inequality, with o(log H) in place of ε log H+K, holds if Z is a positive rational linear combination with fixed positive coefficients and valuations are extended to rationals.

Proof. Suppose a sequence violates the asymptotic statement by a fixed positive multiple of log H. Pass to a subsequence with fixed dimension and anchor, and a fixed set of primes at which the valuation increases. At the real place and the other primes use coordinate forms. At each increasing prime replace the anchor coordinate by the linear form for Z, retaining the other coordinates. The coefficient of the anchor is positive, so these forms are linearly independent. The product of their absolute values is the product of the nonsmooth parts of the coordinates multiplied by the reciprocal of the valuation-increase factor. It is ≤H^{−ε} after decreasing ε if necessary. The p-adic Subspace Theorem (Evertse, Chapter 9, Theorem 9.2, p. 152) puts the integer vectors into finitely many proper rational subspaces. See https://pub.math.leidenuniv.nl/~evertsejh/dio17-9.pdf#page=2.

Pass to a fixed rational dependence λ·z=0. All coordinates are positive, so λ has both signs. Orient λ so λ_l≥0. Add a positive multiple of λ to the fixed positive coefficient vector of Z until the first negative-direction coefficient reaches zero. All remaining coefficients stay positive and the anchor stays present. Drop the zero coefficients. The nonsmooth mass on the right cannot increase; the remaining maximum coordinate is comparable to H since Z is unchanged and all fixed coefficients are positive. Thus the assumed violation persists in lower dimension. Iterate. At dimension one, Z is a fixed positive rational multiple of the anchor and its valuation increase is bounded. Contradiction. Uniformity for each r,S,ε follows by taking a finite maximum over the remaining bounded tuples. ∎

In particular for S={2,3}, the signed binary increment v₂(Z)−v₂(z_l) is bounded above by ΣR(z_i)+ε log₂H+K. It need not be nonnegative, and no minimum-valuation assumption on the anchor is required.

3. Stronger discarded-operand budget

Theorem A (nonsmooth discarded toll). At an optimal additive node A+B ≥5 with A≤B, if A has a prime factor greater than three, then

C(A) − κ log₂(1+A/B) ≥ κ log₂ A ≥ κ R(A).     (3)

If A is 2,3-smooth, R(A)=0 and the weaker last inequality holds by nonnegativity of the retained toll. Thus every normalized optimal tree satisfies

κ Σ_i R(A_i) ≤ δ(T)−ηu.     (4)

For a dyadic saving tree, Σ_i R(A_i) ≤ β(n−u)−e/κ. This estimate has no restriction on the number of additions. It removes the previous O(q) loss when only nonsmooth coefficient mass is being charged.

Proof. First show δ(A) ≥ δ(5)=5−κ log₂5≈0.6050794 for every nonsmooth A. Flatten an optimal product into additive factors. At least one factor G has a prime greater than three. For G=5 or 7, use C(5)=5, C(7)=6. For G≥8, an additive root with smaller operand one costs defect ≥1+κ log₂(7/8)>δ(5); with smaller operand two it costs defect ≥2+κ log₂(3/4)>δ(5); with smaller operand at least three it costs defect ≥3−κ>δ(5). The other factors have nonnegative defect. This proves the claim.

For A≥128, optimality and the elementary binary complexity upper bound C(A+B)≤3 log₂(A+B) give κ(log₂ A+log₂ B)≤3(log₂ B+1). Hence log₂(B/A)≥((2κ−3)log₂ A−3)/(3−κ)≥log₂(4.78018…). Therefore κ log₂(1+A/B)<δ(5)≤δ(A). Rearranging proves (3). For A<128 and B≥5A, κ log₂(1+A/B)≤κ log₂(6/5)<δ(5), giving the same result. The remaining finite region is A<128, A≤B<5A, with A nonsmooth.

Finite verification. Exact dynamic programming through 762 evaluates C(x) by every additive split and every proper factor pair. There are 29,734 pairs if the endpoint B=5A is included; none has C(A+B)=C(A)+C(B). Thus no pair in the remaining region can be an optimal sum. The following standalone Python code reproduces the check using integers only. The analytical large-A and large-B cases above complete the proof. ∎

C = [0, 1]

for n in range(2, 763):

    c = min(C[j] + C[n-j] for j in range(1, n//2 + 1))

    for j in range(2, n):

        if j*j > n: break

        if n % j == 0:

            c = min(c, C[j] + C[n//j])

    C.append(c)

pairs = optimal = 0

for a in range(5, 128):

    x = a

    while x % 2 == 0: x //= 2

    while x % 3 == 0: x //= 3

    if x == 1: continue

    for b in range(a, 5*a + 1):

        pairs += 1

        if C[a+b] == C[a] + C[b]:

            optimal += 1

            assert 3**C[a] * b**3 >= (a*(a+b))**3

assert (pairs, optimal) == (29734, 0)

4. Hierarchical block decomposition

Partition the retained skeleton into connected blocks by cutting retained edges. Treat each cut child value as a boundary atom, and each discarded A_i as an opaque constant. A block represents its root value V_v as a positive sum of products of boundary atoms, discarded constants and canonical terminals. Keep expansion terms separate even if equal. Assume each block has at most r terms, for a fixed r. The anchor is the term obtained by choosing the retained child at every included addition and keeping both children of every multiplication. It contains all retained boundary atoms exactly once.

Let B_v be the retained child blocks on the boundary of block v; let u_v count the canonical twos inside that block that occur in its anchor. Define the signed local precision

P_v = v₂(V_v) − u_v − Σ_{w∈B_v} v₂(V_w).     (5)

Theorem B (exact telescoping). For any such partition of the retained skeleton, Σ_v P_v = v₂(N)−u. Every internal retained-boundary valuation occurs once positively and once negatively, and all canonical twos are counted once. This proves the identity. For a pure dyadic endpoint the sum is n−u. Negative local increments are essential; replacing P_v by its positive part generally overcounts precision.

For any boundary atom or discarded constant x, write μ_v(x) for the number of terms of the block expansion containing it. By the product rule for R, the sum of nonsmooth masses of the expansion terms equals Σ_x μ_v(x)R(x). Canonical twos and threes contribute zero. The anchored inequality (2) therefore bounds P_v above by this quantity plus an error term ε log₂V_v+K. All expansion terms are positive and ≤V_v, so this replacement of log H is valid.

Multiplicity lemma. For a discarded A_i within a block of r_v terms, μ_v(A_i)≤⌊r_v/2⌋. Pair every term containing A_i with a term obtained by replacing the choice of A_i at its sum by one fixed term of the retained child. Product choices outside the sum are unchanged. Terms are counted by their formal expansion choices; the resulting map is injective into terms not containing A_i. This proves the lemma even for nested sums.

Define Q_off = Σ_i μ(A_i)R(A_i), where each discarded subtree is charged only in its own block; define Q_on = Σ_v Σ_{w∈B_v} μ_v(V_w)R(V_w), the weighted nonsmooth mass of retained internal block interfaces. With m blocks, define E=ε Σ_v log₂V_v + Km.

Theorem C (hierarchical precision inequality). For a normalized optimal expression of 2^n using 2n−e leaves, put b=⌊r/2⌋. Then

n−u ≤ Q_off + Q_on + E ≤ b[β(n−u)−e/κ] + Q_on + E.     (6)

Consequently

Q_on ≥ (1−bβ)(n−u) + be/κ − E.     (7)

Proof. Sum the anchored bounds over all blocks and use Theorem B. The discarded subtrees are pairwise disjoint, the multiplicity lemma bounds their coefficients by b, and Theorem A gives their nonsmooth budget. Retained boundary values remain explicitly in Q_on; there is no assumption that their leaf costs are disjoint. ∎

The identical proof at N=2^a3^b gives (6) and (7) with n replaced by a, retaining the same η, β and e. The simultaneous-prime anchored inequality can also charge a joint positive valuation increase; signed binary telescoping is used here because it has an exact global sum.

5. Conditional global exclusion and the error budget

Let r≤35, so b≤17 and bβ≤17β<1. Consider a sequence of optimal dyadic saving trees and block partitions with n−u→∞, Σ_v log₂V_v=O(n−u), m=o(n−u), and Q_on=o(n−u). For fixed ε, E/(n−u) is at most a constant times ε plus o(1). Taking ε sufficiently small contradicts (7), since 1−17β≈0.03709. Thus no such sequence exists. If a block contains no addition, it may be treated exactly by multiplicativity instead of charging a Subspace Theorem error.

This is a global obstruction even when the entire skeleton grows, but it is conditional on the interface and error bounds. The Subspace Theorem does not make its error uniform in an unbounded number of terms. Also, m=o(n−u) cannot be assumed in a tree with linearly many small additive blocks. A bounded total logarithmic volume of blocks alone is not enough to ensure small error.

6. A rigorous obstruction to discarding the interface term

Take n=2^t and use the Fermat-product identity

2^n = 1 + ∏_{i=0}^{t−1}(1+2^{2^i}).     (8)

With canonical dyadic blocks this has cost 2n+t−1, so it is asymptotically canonical in cost. Regard the dyadic blocks as opaque smooth atoms. Every proper factor or product of factors above these atoms is odd; the binary precision of a positive expansion anchored at an odd term is zero. The large binary precision is concentrated at the outer unit sum.

Consider any partial expansion of the product in (8), even allowing different factors to be expanded in different terms, provided that each term results from distributing the displayed factors and stopping at unexpanded factors. Each term has form 2^a ∏_{i∈U}(1+2^{2^i}), where U indexes the unexpanded factors. Its full expansion is a Boolean subcube of the t-dimensional cube, of size 2^{|U|}. These cubes partition the n product monomials. If the partial expansion has s product terms, Σ_j 2^{|U_j|}=n.

For each cube, Σ_{i∈U}2^i≥2^{|U|}−1, since the smallest possible sum of that many distinct powers of two is the sum of the initial powers. For i≥1 the factor 1+2^{2^i} is odd and not divisible by three, and has R≥2^i. The i=0 factor equals 3 and has R=0. Thus the nonsmooth mass of that term is at least 2^{|U|}−2. Sum over all cubes:

Σ_j R(z_j) ≥ n−2s.     (9)

With any fixed total term bound r, the outer expansion including the root unit has s≤r−1, so its nonsmooth price is n−O(r). The anchored precision is n. Hence a bounded-dimensional expansion of the displayed outer skeleton cannot furnish a strict linear gap between precision and coefficient price. This is an unconditional example at cost 2n+o(n), not a counterexample to the powers-of-two conjecture.

Stronger conditional version: let α=inf_k C(2^k)/k. Replace the opaque dyadic blocks in (8) by optimal formulas. Subadditivity and the limit C(2^k)/k→α give total cost 1+t+Σ_{i<t}C(2^{2^i})=αn+o(n) (split off finitely many small exponents, and sum the geometric weights). If α<2, these are saving expressions for large t. The same outer arithmetic obstruction (9) persists. These displayed trees need not be optimal or least failures; expanding inside their optimal dyadic blocks is not covered by (9). This demonstrates why a proof using only the outer opaque smooth blocks, or mere positive saving, cannot assume the desired interface bound.

7. Exact local optimization and next target

For a supplied tree, define F_v(j) as the minimum summed nonsmooth mass of a j-term partial distributive expansion of subtree v, where stopping at an entire node is allowed. Set F_v(1)≤R(V_v). At a sum use F_{A+B}(j)≤min_{i+l=j}(F_A(i)+F_B(l)); at a product use F_{AB}(j)≤min_{il=j}(l F_A(i)+i F_B(l)). Include stopping and take the minimum over exactly the legal transitions. These recurrences are exact for the recursive uniform expansion model, with separate formal terms; adaptive expansions per duplicate are a larger model. The product rule follows because every left term is copied l times and every right term i times. This gives a finite dynamic program for each term cap.

For a root N=2^n=A+B, keep A as anchor and expand B with ≤r−1 terms. By (2), n ≤ log₂A−v₃(A)log₂3 + min_{1≤j≤r−1}F_B(j) + o(n). A strict normalized violation excludes the tree along an unbounded sequence. Exact arithmetic comparisons of products of nonsmooth parts can be used in the DP.

The genuinely missing lemma is now explicit: derive, from least-counterexample optimality or a stronger spectral/arithmetic invariant, a block partition with small Q_on and controlled errors, or replace Q_on by a non-circulating charge. Equation (7) gives a quantitative target for that effort; (9) explains why a general partition-existence assertion based only on near-canonical cost is false for the outer skeleton. No proof of the unrestricted global decomposition or full conjecture is claimed.

Sources and status

External ingredient: J.-H. Evertse, Chapter 9, The p-adic Subspace Theorem, Theorem 9.2, p. 152, https://pub.math.leidenuniv.nl/~evertsejh/dio17-9.pdf#page=2. The retained-tree defect and amplification framework is inherited from the project’s powers-of-two paper and previous frontier, spectral, and arithmetic-thermodynamics notes. The specific new deductions in this note are the optimal nonsmooth toll (with finite DP check), the exact block telescoping and circulation inequality, and the partial Fermat-expansion obstruction. Publication priority is not asserted. No existing Drive research file was overwritten.

8. Hierarchical nonsmooth star packing and residual-defect separation (13 December 2026)

Status: three symbolic extensions of the hierarchical ledger. The asymptotic synthesis note's §8 already excludes bounded retained skeletons using optimal-addition imbalance; the earlier seven-addition balanced survivor is superseded. The results below concern unbounded trees, not new finite-exponent certificates.

8.1. Two-sided local charge with gcd cancellation

For fixed ε>0 there is Kε such that every positive integer sum F=A+B, with g=gcd(A,B), satisfies

R(A)+R(B)+R(F)−3R(g) ≥ (1−ε)log₂(F/g)−Kε.    (10)

Proof: put a=A/g, b=B/g, f=a+b. The three integers are pairwise coprime. In the two-variable p-adic Subspace Theorem use a,b at infinity; at each p=2,3 choose the linear form among a,b,a+b divisible by p (if any) and a second independent unit-valued form. There are finitely many form systems. Their local product equals ab/(abf)_{2,3}=2^{R(a)+R(b)+R(f)−log₂ f}. A violation with exponent ε forces the primitive vector (a,b) into finitely many rational lines, each containing at most one positive primitive point. Absorb the finite exceptions in Kε. Undo the common divisor. In particular,

R(F)+R(B) ≥ log₂(F/A)−ε log₂ F−Kε.    (11)

Indeed log₂g+R(A)−3R(g) ≤ log₂ A: writing s(x)=log₂x−R(x), the difference on the left is s(g)+R(A)−2R(g)≤s(A)+R(A).

This is distinct from the anchored precision inequality: it forces nonsmooth mass at either side of every highly imbalanced addition, even if that addition produces no binary precision.

8.2. Nonreplicating interface-star packing

Compress the retained skeleton into a forest of noncanonical additive nodes, suppressing multiplication vertices; the children of i are the exposed additive factors of its retained operand B_i. All other exposed factors are smooth canonical atoms. Put s_i=log₂ F_i, r_i=R(F_i), h_i=log₂(F_i/A_i). Then R(B_i)=Σ_{j child of i}r_j exactly. For a smooth endpoint, every top additive factor is smooth and hence its r_i is zero. Formula (11) becomes

r_i+Σ_{j child of i}r_j ≥ h_i−εs_i−Kε.

For any weights w_i≥0 with w_i≤1 and w_i+w_parent(i)≤1 on forest edges (zero parent weight at roots),

Σ_i r_i ≥ Σ_i w_i(h_i−εs_i−Kε).    (12)

This follows by summing the local inequalities: the coefficient of r_i is w_i+w_parent(i), so no nonsmooth interface is charged more than once. In particular one may maximize over independent vertex sets by the exact tree recurrence IN_i=t_i+Σ OUT_j, OUT_i=Σ max(IN_j,OUT_j), with t_i=h_i−εs_i−Kε. For the partition with one retained noncanonical addition per block and multiplicative regions flattened, Σ r_i is exactly the internal nonsmooth interface charge (top values smooth). This is a nonreplicating lower bound on interface mass, NOT an upper bound by disjoint leaf costs.

Optimality gives A_i/F_i ≤2F_i^(−λ), λ=2−log₂3>0, from κ(log₂ A_i+log₂ B_i)≤3 log₂ F_i and B_i≥F_i/2. Thus h_i≥λs_i−1. The heavier of the two bipartition classes gives

2Σ_i r_i ≥ (λ−ε)Σ_i s_i−(1+Kε)q.    (13)

If average additive height Σs_i/q tends to infinity, liminf Σr_i/Σs_i ≥ λ/2. This rigorously rules out eliminating circulation by a single-addition partition whenever its height volume is sufficiently large. The Fermat product in §6 illustrates why an interface charge of linear size can coexist with near-canonical cost.

8.3. Multi-frontier rank inequality

Fix m. Consider sequences P_0>P_1>…>P_m>0, H=log₂ P_0→∞ and D_i=P_{i−1}−P_i. Suppose log₂(P_0/D_i)/H→ρ_i where all ρ_i are positive and pairwise distinct. With G=gcd(P_0,…,P_m),

Σ_{i=0}^m R(P_i)−(m+1)R(G) ≥ Σ_{i=1}^m log₂(P_i/D_i)−o(H).    (14)

Proof: divide the vector by G. At infinity use the independent forms P_0,D_1,…,D_m, and at 2,3 use coordinate forms P_i. Their product equals 2^{ΣR(P_i)−(m+1)R(G)}∏(D_i/P_i). Any linear-scale violation yields a fixed proper rational subspace on an infinite subsequence. Transform its dependence into a rational linear relation among P_0 and the D_i. Their distinct limiting logarithmic scales mean that the largest nonzero term dominates all smaller terms; impossible. Dividing by G preserves all relative sizes and linear relations. Thus (14) follows. For m=1 it reduces to a two-frontier separation bound; the genuinely new point is that distinct gap scales permit a joint charge without applying pair inequalities repeatedly. For a local window of cuts, every common factor is canceled exactly through G. Repeated or coincident gap scales cannot simply be treated as independent.

8.4. Effective residual defect at all polynomially large precision scales

Let N=2^a3^b, H=log₂N≥2, and 1≤P<N. Define d=log₂(N/(N−P)). For any fixed 0<α≤1, uniformly when d≥c H^α for a fixed c>0,

δ(P) ≥ (α−o(1)) log₂ H / log₂ log₂ H.    (15)

This strengthens the coefficient in the previous effective skeleton-growth argument and applies to arbitrary lower neighbors of a smooth integer, not only a root-pruning of N.

Proof. Matveev's multiplicative logarithm bound applied to Q/N=2^{u−a}3^{v−b}Z for any 1≤Q<N, Z coprime to six, implies

log₂(N/(N−Q))≤K(1+R(Q))log₂(H+2).

The number of logarithms is at most three, rational heights of 2 and 3 are fixed, the height of Z is O(1+R(Q)), and all exponents have size O(H). Terms with zero exponent or base one are omitted. See Matveev's theorem in https://pmc.ncbi.nlm.nih.gov/articles/PMC7319295/ §3, Theorem 2.

Normalize an optimal expression of P, with q retained noncanonical additions, and sort original log heights s_1≥…≥s_q. Ancestors precede descendants. Pruning the first j sums gives Q_j, a product of original frontier values. Set Q_0=P. Multiplying the original relative retention factors gives 1−Q_j/N≤2^{−d}+Σ_{i≤j}2·2^{−λs_i}, and R(Q_j)≤Σ_{i>j}s_i. Let j_0 be the number of s_i>d/λ. For j=j_0 the first inequality bounds the relative gap by (1+2q)2^{−d}; for j>j_0 it bounds it by (1+2q)2^{−λs_j}. Since q≤3H, a sufficiently large effective constant K' gives, with L=K' log₂(H+2),

d≤L(1+Σ_{i>j_0}s_i), and s_j≤L(1+Σ_{i>j}s_i) for j>j_0.

In particular d≤(1+L)^{q−j_0+1}. To sharpen the defect coefficient, take T=log₂(H+2), and let k count the indices j>j_0 with s_j≥T. The remaining tail has summed height at most qT. Iterate only the k inequalities for the large heights to obtain

d≤L(1+L)^k(1+qT).    (16)

If δ(P)≥2 log₂H/log₂log₂H, (15) already holds. Otherwise the uniform positive toll c₀ for every retained noncanonical addition gives q≤δ(P)/c₀=O(log H/log log H), so log₂(1+qT)=O(log log H). Since log₂d≥α log₂H+O(1), (16) implies k≥(α−o(1))log₂H/log₂log₂H. Each such gate pays C(A_i)−κlog₂(1+A_i/B_i)≥1−O(2^{−λT}), by optimal imbalance. The exact nonnegative defect ledger then gives (15). No assumption that the original expression for P is a subtree of N is needed.

Hierarchical consequence. For any optimal tree for a smooth N, prune all retained additions with s_i>h=H^α, or any ancestor-closed collection whose minimum height is at least h. Require at least one actual pruning. The resulting P<N satisfies d≥λh−log₂(2q), with q≤3H. If D is the sum of the costs of the removed discarded operands, the supplied frontier formula costs C(N)−D, and

D ≤ δ(N)−δ(P)+κlog₂(N/P).

Therefore every such cut satisfies

D ≤ δ(N)−(α−o(1))log₂H/log₂log₂H.    (17)

The negligible log₂(N/P) term is absorbed. The residual defect is the intrinsic defect of P, even if the supplied frontier formula is not optimal. For an optimal additive-root expression N=A+B with smooth N and H→∞, take the single root pruning: optimal imbalance gives d≥λH−1 and D=C(A), hence C(A)≤δ(N)−(1−o(1))log₂H/log₂log₂H. For N=2^n this replaces the elementary upper budget ηn−e+o(1) by ηn−e−(1−o(1))log₂n/log₂log₂n. More importantly, (17) applies simultaneously at every fixed polynomially large height threshold, not only the root.

Audit and limitations. The two-dimensional Subspace Theorem input is Evertse, Chapter 9, Theorem 9.2 (https://pub.math.leidenuniv.nl/~evertsejh/dio17-9.pdf#page=2); primitive gcd normalization is essential for (10). The fixed-dimensional rank argument uses distinct relative gap rates. The effective near-neighbor result uses the unweighted Matveev theorem, not an unverified weighted height variant. Its asymptotic defect floor is sublinear, so it does not solve the unrestricted power conjecture. Equation (12) solves nonreplication only for interface mass, not for disjoint leaf resources; the missing step remains an upper bound on that mass specific to least counterexamples. The coefficient-one improvement comes from charging only large gates, whose toll tends to at least one, rather than using the uniform c₀ for all gates. No numerical certificates were rerun; novelty relative to all published literature remains unverified.

9. Common-core rigidity, effective separation, and exponential ternary stabilization (13 December 2026)

Status. New deductions from the retained-tree ledger and the universal digit-sum estimate in Asymptotic complexity and ternary digit rigidity, §5 (https://docs.google.com/document/d/1UDnnyqkBsJNeB2VzsHgr0Kl1L9BrF3Pdmk1LVpQw-hU/edit). The exponential stabilization bound improves the earlier coarse J(D) in critical-precision-and-uniform-stabilization.md (https://drive.google.com/file/d/12nnzM7QR6GSzlt-G1AySvPXkwxiAPrab/view). The common-core theorem is elementary and applies to arbitrary nearby integers, not just smooth endpoints.

9.1. Explicit digit constant and ternary precision budget

Let w₃(x) denote ternary digit sum, with w₃(0)=0. The existing universal digit theorem admits the explicit constant w₃(x) ≤ 600·2^{δ(x)}. Here is a constant audit of its proof, not a new claim for the theorem itself. In the retained-tree cutoff proof at Δ=δ(x), choose K_Δ=(128(Δ+1)^3)^{1/λ}, λ=2−log₂3, and g(Δ)=1−1/(1+Δ). The sum of removed logarithmic corrections (in defect units) is ≤ [4κ/(128 c₀ ln 2)] Δ/(Δ+1)^3 < 1/[4(Δ+1)^2], with c₀=1−κlog₂(5/4). The inductive bound is w₃(x)≤300·2^{Δ+g(Δ)}: when at least one gate is pruned, the terminal defect T≤Δ−3/4 and the difference g(Δ)−g(T) pays for the correction. Expanded terms involve distinct subsets of discarded operands; Σ over those subsets of products of digit sums is at most 2^{summed discarded cost}. Terminal products have defect at most T; the empty product has digit sum one. When no gate is pruned, remove power-of-three factors, leaving at most Δ/η factors of size ≤K_Δ. The base estimate is w₃≤2+2(Δ/η)log₃K_Δ≤2+201Δ+125Δ². Since max_{t≥0} t/2^t=1/(e ln2) and max t²/2^t=4/(e²(ln2)²), this is <300·2^Δ. Thus the inductive proof closes and g<1 gives 600.

For any N divisible by 3^b, let 0<P<N and A=N−P. If A<3^b then

w₃(P)=w₃(N/3^b−1)+2b−w₃(A−1).

This is the exact complement-digit identity, since P=(N/3^b−1)3^b+(3^b−A). Since w₃(A−1)≤2log₃A+2, and the case A≥3^b is automatic, every such pair satisfies

b ≤ log₃ A+1+300·2^{δ(P)}.    (18)

For N=2^a3^b, d=log₂(N/A), this becomes

d ≤ a+log₂3·(1+300·2^{δ(P)}).

In particular, whenever d>a+log₂3,

δ(P) ≥ log₂((d−a−log₂3)/(300 log₂3)).    (19)

This is logarithmic in excess precision d−a, rather than logarithmic-over-logarithmic. It complements, rather than replaces, §8.4: it is useful specifically when d substantially exceeds the binary exponent a. The dyadic endpoint alone has d≤a, so (19) does not attack pure dyadic powers directly.

9.2. Exponential uniform ternary stabilization

For an optimal additive-root F=A+B≥4 with A≤B and defect D_F, the defect toll is nonnegative, even at F=4. Thus δ(B)≤D_F, C(A)≤D_F+κ, and log₃A≤(D_F+κ)/3. By (18),

v₃(F)≤(D_F+κ)/3+1+300·2^{D_F}.    (20)

Flatten an optimal expression for x>1 into exposed additive-root factors, taking every factor 3 as a canonical 3. Other factors are nonternary (optimal pure powers 3^j, j≥2, necessarily have multiplicative roots by zero-defect rigidity). Their defects D_i≥η add to D=δ(x); the count r≤D/η. The elementary product inequality Σ(2^{D_i}−1)≤2^D−1 yields

Σ_{nonternary factors F_i} v₃(F_i) ≤ 300(2^D−1)+2820D.

Indeed (20) gives D/3+(κ/3+1)r+300(2^D−1+r), and (301+κ/3)/η+1/3<2820. The empty collection is harmless. Set J_*(D)=ceil[300(2^D−1)+2820D].

If v₃(x)>J_*(δ(x)), every optimal expression, after normalizing pure 3 blocks, has an exposed canonical 3, and C(x)=C(x/3)+3. For any ternary-free core m>1, let j₀ be its least stable exponent (standard ternary stabilization). At its least stable representative 3^{j₀}m no exposed 3 is possible, since removal would give an earlier stable representative. Therefore

j₀≤J_*(δ_st(m)), and K(x)≤max(0,J_*(δ_st(x))−v₃(x)) for x>1.

For pure ternary x>1 stability is immediate; the ordinary literal-one convention gives K(1)=1 separately. This replaces a bound exponential in D/η by a bound exponential in D, with an explicit universal constant. For a≥1, δ_st(2^a)≤ηa, hence

C(2^a3^b)=C(2^a3^{b−1})+3 whenever b>J_*(ηa).

The sufficient b threshold grows as O(2^{0.10721074 a}), not 2^{O(a log a)}. This is stabilization, not proof of the canonical mixed-power value. Likewise every optimal formula of defect D has full ternary level-k robustness for k≥max(1,J_*(D)), by the fixed-divisor recursion in Chapter XIV: each exposed additive block has v₃≤k and multiplication adds robustness. This improves the ternary precision cutoff without assuming a bound on binary valuations.

9.3. Common-core rigidity for arbitrary nearby low-defect integers

Take a finite cluster of at least two distinct integers x_l>1 with normalized optimal formulas. Let M=max x_l, d=log₂(M/(max x_l−min x_l)), Δ=Σ_l δ(x_l), q=total retained noncanonical additions, U=total retained twos. Then q≤Δ/c₀ and U≤Δ/η. Sort all retained addition heights s_j=log₂ F_j nonincreasingly, breaking ties arbitrarily; strict ancestor heights are larger, so prune in this order across the entire cluster. Write X_{l,j} for the resulting frontier products, S_j=Σ_{i>j}s_i, and

T=Δ/κ+1+log₂(16(q+1)), B=3+Δ/η+Δ/κ+log₂(2q+1).

For any threshold t≥T, let q_t count heights ≥t. If no common numerical frontier exists among stages 0,…,q_t (that is, the X_{l,j} are never all equal), then

d≤max{t, 2^{Δ+1}(B+qt)}.    (21)

Consequently sufficiently close integers of bounded total defect must possess a common positive pruning, even with pruning restricted to large gates. This is stronger than a statement about closeness to a smooth endpoint.

Proof. Every discarded operand has log₂ A≤Δ/κ+1 by the exact toll ledger. At each stage 1≤j≤q_t, the relative loss of any frontier compared to its initial value is ≤q·2^{Δ/κ+1−s_j}≤1/16, by the product retention identity. Assume d≥max(t,2); otherwise the stated bound is automatic (T≥5). All frontier products are ≥M/2. Write X_{l,j}=3^{e_l}W_l, where e_l counts exposed canonical threes and W_l is the product of exposed twos and unprocessed additive factors (not necessarily ternary-free). Thus log₂W_l≤U+S_j. If some pair is unequal, its difference is divisible by 3^{min(e_l,e_m)} and nonzero. Taking the member with smaller exposed exponent, the relative difference divided by M is at least 2^{−1−U−S_j}. The diameter of the frontiers divided by M is at most 2^{−d}+2q·2^{Δ/κ+1−s_j}. Hence min(d,s_j)≤B+S_j. At stage zero the same argument gives d≤1+U+S_0. Let j₀ be the number of heights strictly greater than d. Since d≥t, j₀≤q_t. The inequality at j₀ (or stage zero) gives d≤B+S_{j₀}. For subsequent stages through q_t, s_j≤B+S_j, so B+S_{j−1}≤2(B+S_j). The toll at each gate of height ≥t is at least 1−κlog₂(1/(1−1/(16(q+1)))); their summed correction is <1. Therefore q_t≤Δ+1. Since S_{q_t}≤qt, iterate to obtain (21). This proof uses no Diophantine approximation and permits any finite number of cluster members. The common numerical value need not have identical supplied expression trees or remain common under further pruning.

At t=T, the right side of (21) is O((Δ+1)^2 2^Δ). Thus, absent a common frontier among these high cuts, Δ≥log₂ d−2log₂(log₂ d+1)−O(1). This separates genuinely distinct low-defect cores from small perturbations of a common core. Example: 3^m+1 and 3^m+2 have very small combined defect and exponentially tiny relative gap, but common pruning 3^m. A collection containing a smooth canonical endpoint above every other member cannot have a common frontier, as the endpoint is unchanged and all other prunings decrease.

9.4. Effective gcd-corrected weighted Diophantine separation

The weighted coefficient parameter previously left unverified is available in Matveev (2000), equation (1.3) and Corollary 2.3, original text https://www.mathnet.ru/links/11696330cc866d273c92c771a63da235/im314_eng.pdf; also Heintze–Ziegler (2024), Theorem 16, https://link.springer.com/article/10.1007/s40993-024-00534-5. Let X≠Y be positive integers, g=gcd(X,Y). Write X/Y=2^{u}3^{v}Z, where Z=z_X/z_Y is reduced positive rational and both z_X,z_Y are coprime to six. Set M_*=log₂ max(z_X,z_Y), E=max(|u|,|v|), d=log₂(max(X,Y)/|X−Y|). There is an effective absolute K such that

d≤K(1+M_*) log₂(2+E/(1+M_*)).    (22)

For Z≠1 apply Matveev to u ln2+v ln3+ln Z, taking the last algebraic number Z with coefficient 1 and logarithmic height parameter A_last proportional to 1+M_*. The other height parameters are absolute constants. The weighted coefficient bound B=max(1,max |b_j|A_j/A_last) is O(1+E/(1+M_*)); use the stated corollary for positive rational arguments of degree one. Omit zero terms if desired, or use elementary rational separation if u=v=0. For Z=1 use the ordinary two-logarithm bound (or elementary one-term separation). Near equality makes the nonzero linear form at most twice the relative gap; non-near equality is absorbed by K. This verifies the weight rather than assuming a strengthened version of the unweighted multiplicative theorem.

Since E≤log₂(max(X,Y)/g) and M_*≤R(X)+R(Y)−2R(g), (22) makes the gcd-corrected mass bottleneck effective. In particular if d≥c log₂(max(X,Y)/g) for fixed c>0, then 1+M_* is at least a positive effective c-dependent fraction of the reduced logarithmic height, by x log₂(2+1/x)→0 as x→0. Apply to an optimal retained gate F=A+B with X=F,Y=B, g=gcd(A,B), d≥λlog₂F−1, to force macroscopic nonsmooth mass remaining after gcd cancellation. This is an effective alternative to the asymptotically sharper Subspace Theorem bound of §8.1; numerical constants from Matveev are enormous. The new feature of (22) is its dependence on the ratio of exponent difference to nonsmooth height, with common primes canceled before forming the height.

Audit. The digit theorem's explicit constant uses the previously proved retained-cut induction, not a finite computation. Formula (18) does not assume that A is coprime to 3. Formula (21) uses exposed ternary exponents, not actual valuations; its nonzero difference argument requires only divisibility by the common exposed power. The threshold and combined defect depend on all trees, so it does not directly apply with a uniformly small Δ to arbitrary pure binary counterexamples. Formula (22) follows from the weighted theorem's verified hypotheses; the original PDF text was accessible, although its screenshot endpoint redirected. No publication-priority claim or new finite-exponent certificate. Remaining bottleneck: find a non-replicating upper bound on interface mass or a binary analogue of the coefficient-one ternary digit theorem (the latter would be especially powerful but is not established).

10. Digit-recovery rank, local entropy, and exact hierarchical prime transport (13 December 2026)

Status: symbolic theorems plus finite integer regressions. This section connects the preceding ternary rigidity to the affine-cut and bounded-defect catalogue research. It establishes constant-candidate inversion for a fixed low-defect template, sharp local counting, and an exact integer-lattice/optimization theorem for a fixed read-once context. No new unrestricted dyadic exponent certificate is claimed.

10.1. Bounded carry recovery and constant-candidate inversion

Use the established good covering of each fixed defect sublevel δ(n)≤D by augmented cost-labelled low-defect polynomials 3^{k₀}f(3^{k₁},…,3^{k_r}) with r≤floor(D). The supplied costs are B_f+3Σk_i, and every sublevel integer has an efficient representation. See Altman and Arias de Reyna, Integer complexity: Stability and self-similarity, Theorem 2.26 and Proposition 2.21, https://arxiv.org/html/2111.00671v6. Handle literal 1 separately if required. The catalogue and its size are fixed for fixed D; they are not assumed uniform in D.

For any fixed positive-coefficient polynomial P in nonnegative exponent variables, expand its coefficients into individual powers of three. Let M be the sum of their ternary digit sums, and J=floor((M−1)/2). A value N=P(3^{k₁},…) is initially a sum of M ternary powers. Ordinary carrying replaces three copies at an exponent by one copy at the next exponent. There are at most J carries in the entire normalization. Every initial term can be followed to a final nonzero digit position t, and its starting exponent lies in [t−J,t]. Thus w₃(N)≤M and every initial exponent belongs to

E_N={t−j≥0: digit t of N is nonzero, 0≤j≤J}.

The cardinality is at most M(J+1), independent of N. For a coefficient c_S on a monomial with exponent linear form ℓ_S(k), select any nonzero ternary digit position d_S of c_S. Then ℓ_S(k)+d_S∈E_N. This yields a bounded list of candidates for each monomial's exponent.

For augmented low-defect f of degree r, the monomial exponent rows (1,1_S) span rank r+1. Proof: the constant term of f gives the outer row (1,0,…,0), and for each variable two monomials differ only in that coordinate. The latter property follows inductively from disjoint multiplication and the low-defect construction f x+c: multiply existing pairs by x, and compare the new constant with x times the old constant. Their differences give all coordinate vectors. Choose r+1 independent rows, enumerate their candidate right sides, solve the fixed rational linear system, keep nonnegative integral solutions, and verify the exact polynomial evaluation. There are at most [M(J+1)]^{r+1} candidates per fixed template. Hence exact inversion uses O_f(1) candidate exponent tuples, not O((log N)^{r−1}). Ternary conversion and verification still cost polynomial bit time in log N. Minimizing the supplied cost over the finite catalogue gives exact C(N) on its defect sublevel, and decides membership by checking existence of a representation. Proposition 2.21 guarantees that every represented value lies in the sublevel. No practical bound for growing D follows. This improves the earlier two-exponent query shortcut in Arithmetic Literature Review — bounded-defect catalogue query cost (https://docs.google.com/document/d/1WsDCS-2b6AZ0i9nWo0-97fnC8kgX720gATZZ9VZuF0s/edit).

10.2. Local entropy and arbitrary ternary digit masks

Fix D≥0 and a ternary length L (leading digit nonzero). Prescribe any subset of the L digits, leaving w positions free. For a given template, if more than M prescribed positions are nonzero, discard it. Otherwise an initial term exponent must lie within J positions below either a prescribed nonzero position or a free position. There are at most (M+w)(J+1) choices. Additionally, because the full monomial is present and all exponents nonnegative,

lc(f)·3^{Σk_i}≤N≤f(1,…,1)·3^{Σk_i}.

Fixed length L confines the total Σk_i to O_f(1) consecutive integers. Include its row in a basis, enumerate the other r rows, and solve. Consequently the number of sublevel integers matching ANY such digit mask of fixed length is

O_D((1+w)^{floor D}).    (23)

The bound depends on the number of free positions, not the total length or where those positions are located.

More precisely, assign each formal monomial's coefficient-digit summands to their final digit positions in a carrying realization. For each row with at least one such summand reaching a prescribed nonzero digit, its exponent has O_f(1) choices; call these rows constrained. For the remaining rows there are O_f(1+w) choices. If the constrained rows together with the full-monomial row have rank ρ, this pattern has at most O_f((1+w)^{r+1−ρ}) solutions. There are only finitely many patterns of constrained rows. This rank refinement is a local, hierarchical information measure, not an estimate on the rank of arbitrary nonlinear arithmetic relations.

For an interval [X,X+Y] with integers X≥Y≥1, choose h=ceil(log₃(Y+1)). The high prefix floor(N/3^h) takes at most two possible values, and ternary length varies by at most one. Apply (23) with at most h free suffix digits:

#{N∈[X,X+Y]:δ(N)≤D}=O_D((1+log Y)^{floor D}).    (24)

With an additional prescribed residue modulo 3^k, the free positions number at most max(0,h−k); for k≥h there is at most one integer per residue. The resulting bound is O_D((1+max(0,log₃(Y/3^k)))^{floor D}). It is uniform in X and k. The exponent floor D in (24) is sharp: put r=floor D, choose r distinct exponents from {0,…,h−1}, and take N=3^K+Σ_i3^{e_i}, K≥h. Ternary Horner evaluation costs at most 3K+r, hence δ(N)<r for r>0. All these binomial(h,r) distinct numbers lie in [3^K,3^K+3^h]; K may be arbitrarily large. For r=0 use just 3^K. The estimate is therefore a genuine local entropy exponent, rather than the usual global counting exponent r+1.

10.3. Fixed read-once contexts and the exact transfer lattice

Let F be a fixed read-once positive arithmetic context with k distinct leaves x_i, a addition gates and m multiplication gates, a+m=k−1. At each leaf insert a bounded-defect value n_i=3^{u_i}f_i(3^{e_{i,1}},…), from a fixed cost-labelled catalogue. For a given endpoint N=F(n₁,…,n_k), expand the resulting polynomial formally and use §10.1. The number of ternary power terms M depends only on context and templates. For each expanded monomial choose its exponent from a list of O(M²) possibilities; verify the exact sum with coefficients. There are only constantly many candidate full exponent profiles for fixed context and templates, independent of N.

Every internal e_{i,j} is recovered uniquely from a difference between two expanded monomial exponents that differ only in that template coordinate (choose a context monomial containing leaf i and use the low-defect pair-of-monomials property). The remaining outer exponents satisfy A_F u=h, where A_F is the zero-one incidence matrix of context monomial supports and h is their prescribed sum profile, obtained by choosing constant monomials of the f_i. Check consistency of all expanded monomial exponents. The integer kernel of A_F is exactly a free lattice of rank m, with a natural basis indexed by multiplication gates.

Proof of the lattice claim. A complete affine cut of a context meets every expanded monomial once: at a sum take both child cuts, at a product choose one child cut. At each product gate v choose one cut from each child, and form the integer vector +1 on the left cut, −1 on the right cut, zero elsewhere. Each context monomial containing v sees net shift zero; all others see zero. Thus these are kernel vectors. At a sum root, any kernel vector restricts to a kernel vector in both children. At a product root, the sums over every left monomial must equal a constant c, and over every right monomial −c, since all pairs occur. Subtract c times the root's chosen transfer vector; the two restrictions now lie in their child kernels. Induction, starting with the leaf kernel zero, gives an integer basis, not just a rational spanning set. In particular rank(A_F)=k−m=a+1. The outer solutions therefore form an integer affine lattice coset intersected with the nonnegative orthant. For fixed N the intersection is finite, since each leaf appears in a monomial and all exponents are nonnegative. There are O((1+log N)^m) assignments, but only O(1) cosets/profile choices for fixed templates.

For an additive split (m=0), the number of ordered splits into factors of fixed individual defect thresholds is bounded independently of N. For a product of k low-defect factors the only unbounded parameter freedom, per profile, is the redistribution of powers of three between factors; there are O(1) classes modulo these transfers. These statements concern fixed thresholds and fixed contexts. A globally optimal sum N=A+B≥4 with both operands ≥2 has δ(A)+δ(B)≤δ(N), because AB≥A+B; at a unit sum the smaller operand is fixed. Thus the bounded-defect optimal additive split set has uniformly bounded cardinality. Optimal product factors likewise each have defect ≤δ(N). The lattice description generalizes this root analysis to nested contexts.

10.4. Exact tropical prime transport and nonreplicating cost savings

The following result is independent of low-defect theory. In any fixed read-once context F let each leaf carry a nonnegative integer exponent u_i of a chosen base p≥2. Freeze all monomial exponent sums h_M=Σ_{i∈M}u_i. Write c_v for the minimum complete-cut size of the subtree v, and μ_v for the minimum monomial exponent sum in that subtree under u. Then

c_leaf=1, μ_leaf=u_i;

c_sum=c_L+c_R, μ_sum=min(μ_L,μ_R);

c_product=min(c_L,c_R), μ_product=μ_L+μ_R.

Let I_F(h)=min{Σu_i': u'≥0 integral, A_F u'=h}. The exact nonreplicating slack formula is

Σ_i u_i−I_F(h)=Σ_{v product}[(c_L−c_v)μ_L+(c_R−c_v)μ_R].    (25)

Thus all avoidable exponent expenditure is accounted for by local product transfers.

Proof and stronger feasibility statement. For any subtree normalize its prescribed monomial profile by subtracting its minimum. Given a realizable normalized profile, every nonnegative baseline t is realizable, and the minimum sum of exponents is b_v+c_v t. Leaf: b=0,c=1. Sum: the two restricted profiles have offsets d_L,d_R≥0, min(d_L,d_R)=0. They receive baselines t+d_L,t+d_R. Therefore b_v=b_L+b_R+c_Ld_L+c_Rd_R, c_v=c_L+c_R. Product: the normalized profile on pairs is the sum of child normalized profiles (test this condition for an arbitrary input). The child baselines are arbitrary nonnegative integers t_L+t_R=t. Minimizing b_L+b_R+c_Lt_L+c_Rt_R puts all t on a child of smaller c, with arbitrary allocation if equal. Thus b_v=b_L+b_R and c_v=min(c_L,c_R). This induction also proves feasibility of every baseline, and gives a direct exact algorithm, with no enumeration over the magnitude of t. Subtracting the minimizing costs from the supplied exponent sums gives zero new slack at a sum, and the two displayed local terms at a product. Summation proves (25).

Example: F=(x₁+x₂)x₃ with exponents (5,7,2). Monomial exponents are (7,9). Original sum is 14. Transfer to (0,2,7), with sum 9, preserving every monomial value after fixed leaf cores are included. The exact slack is (2−1)·5=5. At p=3 this saves 15 leaves if all original powers were explicit and paid at 3 leaves per exponent.

Consequences for actual expression optimality. If leaf blocks have fixed cores with explicit p-power costs C(p)u_i and supplied core costs, redistributing exponents as above preserves every monomial value, hence the endpoint, and saves C(p) times (25). Apply independently for several primes, since each monomial's exponent for every prime is preserved. With formal unit multipliers omitted, all reconstructed formulas cost at most the computed supplied cost. Therefore any globally optimal displayed tree admits zero slack in each such prime ledger: at every multiplication with unequal child cut widths, the more expensive child must have μ=0. Also if any additive-root subcontext has μ>0, normalize its monomial profile to baseline zero and multiply by an external p^μ. This preserves value and saves at least (c_v−1)C(p)μ>0, plus any internal product slack. In an optimal expression, the minimum visible monomial p-exponent at every addition must therefore be zero. These are exact constraints on visible explicit prime resources, not on ordinary valuation, which may be generated by cancellation/carrying. In particular they cannot simply upper-bound the nonsmooth interface mass of §§4–9.

10.5. Fixed-context exact optimization and regression

Combine §§10.1,10.3,10.4: enumerate the constant number of exponent profiles for each fixed tuple of templates; recover internal exponents, test consistency and nonnegativity; minimize the outer exponent sum by the baseline recurrence. The cost is Σ B_i+3Σ e_{i,j}+3I_F(h). Reject infeasible profiles, verify the exact endpoint, and minimize over catalogue tuples. Every allowed leaf value has defect within its prescribed bound by the good-cover property, and every allowed decomposition has an efficient representation of every leaf, so this computes the exact minimum sum of leaf complexities subject to that context and defect restrictions. The number of exponent-profile candidates is bounded independently of N for fixed data; arithmetic and ternary conversion are polynomial in its bit length. Enumerating all assignments rather than optimizing one requires the additional transfer-lattice dimension. This supplies an exact compressed local search and a prime-transport cost invariant.

Independent integer regressions in the current session: 5,500 bounded-carry recovery tests over three explicit templates of degrees 2,3,3, every exponent 0..4, and four digit masks (none free, every third free, every second free, all free) passed. Separately six contexts with three or four leaves were exhaustively checked over exponent assignments 0..5 whose maximum monomial exponent was at most 5; 1,421 assignments and 326 distinct profiles. The tropical baseline minimum matched the exhaustive minimum for every profile, and (25) matched the slack for every assignment. The cutoff is exhaustive for those profiles because each leaf occurs in a monomial. These are regressions, not independent tests of all low-defect catalogues.

Audit and limitations. The only literature inputs are the established finite good cover, multilinearity and positive construction of low-defect polynomials. Bounded carry ancestry is proved above and does not assume no carries. The rank count uses the full leading monomial and fixed length. The transfer basis uses read-once disjoint variables; repeated variables or arbitrary circuit sharing require different rank and cost arguments. The new constant-candidate theorem concerns fixed D and fixed context; catalogue construction and its growth in D are not controlled. No new power-of-two certificate, no global upper bound for nonsmooth circulation, and no publication-priority claim. Earlier single-template query bounds can be retained as simpler practical algorithms, since the constant in the new carry search may be enormous.

10. Persistent leading-coefficient obstruction and sublinear amplification gap (13 December 2026)

Theorem. Fix odd r≥3. Let F=1+∏(1+P_i)=2^a3^b with each final bundle P_i a nonempty product of factors 1+3^g (g≥1), and let k be their total number, D_E the supplied expression defect. There are effective c_r,C_r>0 with log₂ b≤D_E−c_r D_E/log₂(D_E+2)+C_r. This is not restricted to singleton exponents or to a long terminal run. No optimality assumption. All ln below are natural.

Leading approximation and upper bound for a. Process factors in increasing exponent groups. At any cut let p_i be partial products (possibly 1), R_i remaining products, E_i their exponent sums, E=ΣE_i, G their minimum exponent, and M=∏_{E_i>0}p_i∏_{E_i=0}(1+p_i). For a nonempty tail, 0<ln(F/(M3^E))≤(2k+1)3^(−G), by normalizing each updated shield by p_i3^E_i and bounding ln(1+x)≤x. Also ln M≤ln F_prefix. The nonzero form a ln2+(b−E)ln3−ln M has log absolute value ≥−K(1+ln M)ln(2+a+ln M+k), by Matveev; |b−E| is bounded by O(a+ln M+k+1) from the form itself. Reference: V. Ziegler (2022), On a variant of Pillai’s problem involving S-units and Fibonacci numbers, Lemma 2, p.9, https://doi.org/10.1007/s40590-022-00450-7. Use the ordinary, not weighted, parameter bound.

Let H=1+log₃F_prefix, H₀=1+log₃(1+2^r). For each group g<b the prefix is divisible by 3^g, so g≤H−1 and a group of size s increases H by ≤s+1≤2^s. After m such factors H≤H₀2^m. For t=k−m remaining factors process individually: with S=1+ln F_prefix, until S≥a ln2 the comparison of logarithmic bounds yields G≤K S ln(2+a+k); restoration gives S'≤K' S ln(2+a+k). Final S≥a ln2. Hence a≤K H₀2^m [K ln(2+a+k)]^t and ln(2+a)=O_r((k+1)ln(k+2)), by solving X≤O_r(k+1)+k ln X for X=ln(2+a) (a≤k+2 is trivial). No assumption bounding individual tail exponents.

Persistent prime and exact-run length. At a prefix put B=∏_{j≠i}(1+p_j), A=1+B. A≡2 mod3. If a complementary bundle is empty, A is odd >1. Otherwise, all complementary shields Q_j are odd with residues 1,3,5 mod8. If A=2^d then d odd, and each prime dividing B=2^d−1 has 2 as a quadratic residue. Consequently (2/Q_j)=1 forces Q_j≡1 mod8, since residue 7 is impossible. Thus A≡2 mod8, d=1 and B=1, contradiction. A always has a prime outside {2,3}. At an exact state F_prefix=A3^v, p_i=(A/B)(3^v−1). After a run of exact updates, every future g≥v/2. Let J be the complementary bundles with a future update; then the full leading coefficient is M=A∏_{j∈J}p_j/(1+p_j), E=v+Σ_future g. The normalized active shield equals (1−3^(−v))∏(1+3^(−g))+(B/A)3^(−v−Σ_active future g); normalize other shields as above. Therefore |ln(F/(M3^E))|≤K(k+1)3^(−v/2). The denominator of M divides B, coprime to A, so the nonsmooth prime of A persists in M, not necessarily in F. Also h(M)≤2 ln A. Matveev applies to the nonzero form a ln2+(b−E)ln3−ln M, giving v≤K(1+ln A)ln(2+a+ln A+k). In a run of L fast exact steps, A stays fixed and v=2^L v₀, with v₀≥c(1+ln A) by fastness at the first step. The bound on a and H≤H₀2^k imply 2^L≤C_r(k+1)ln(k+2); hence L=O_r(log₂(k+2)).

Fast-run ledger. Set η₀=2^(−r−12). Call a singleton fast when H≥10/η₀ and H'>(2−η₀)H. Its exponent g≥(1−2η₀)H equals v₃(F_prefix), since the increment coefficient is a ternary unit and later groups have larger exponents. Put L_i=log₃p_i. If L_i≥8η₀H, then F_prefix=3^g Q and F'=3^g(Q−A_i+Q3^g) with Q,A_i<3^g, using log₃ A_i≤H−1+log₃2−L_i. Unless Q=A_i, v₃(F')≤max(H−1,g+(1−8η₀)H)≤H'−3η₀H', since H'≥H+g−1 and H'≤2H. This forces the next group to be nonfast. An exact fast update requires L_i≥g+log₃(1−3^(−g))>0.9H and leaves its bundle with >0.9 of new height, so consecutive exact fast updates stay in one bundle and double exponents. A stale fast update (L_i<8η₀H) leaves all relative masses <0.6, precluding a following fast exact step. A just-updated stale bundle has mass >H/2, so cannot be stale again within r steps (height grows by ≤2^r, and 2^(−r−1)>8η₀). Hence at most r consecutive stale updates. Every fast run is one exact chain, at most r stale steps, and at most one reset step. By the preceding paragraph its length is O_r(log₂(k+2)). If N_bad counts omitted factors g≥b, all repeated-group factors, and all nonfast singletons, k≤N_bad+(N_bad+1)O_r(log₂(k+2)), so N_bad≥c_r k/log₂(k+2)−O_r(1).

Actual defect charge. Each bottom toll λ_g=1−3log₃(1+3^(−g))≥2ε₂, ε₂=2−3log₃2. Outer and shield tolls are nonnegative since final bundles nonempty, and Σλ_g≤D_E≤k+r+1. The unadjusted loss s−log₂(H'/H)≥0, at least c_*s for repeated groups (c_*=1−log₂3/2), and at least 1−log₂(2−η₀) for high nonfast singletons. Low-height singletons number O_r(1) because F increases at least twofold per update. Singleton discounts Σ(1−λ_g) are bounded by the full convergent series over distinct g. For repeated groups above a fixed cutoff choose 1−λ_g≤c_*/2. For smaller repeated groups use λ_g s−log₂(H'/H)≥2ε₂s−log₂(s+1)≥ε₂s−C; there are only finitely many such exponent groups. Omitted factors pay ≥2ε₂ each. Telescoping gives D_E−log₂(b/H₀)≥c'_r N_bad−O_r(1), as the last relevant prefix still has v₃≥b. Hence log₂ b≤D_E−c''_r k/log₂(k+2)+O_r(1)≤D_E−c'''_r D_E/log₂(D_E+2)+O_r(1).

For optimal expressions D_E=δ(F)≤ε₂a, so b≤C_r 2^(ε₂ a−c_r a/log₂(a+2)), splitting D_E≤ε₂a/2 from D_E>ε₂a/2. This applies to stabilization only where a first stable representative admits the stated fixed-r architecture.

Audit: proof uses ordinary Matveev and elementary congruences, not earlier singleton-only shadow dynamics, digit-sum constants, or seed classification. Arbitrarily large irrelevant exponents and repeated groups are included. Sublinear loss does not establish a strict improvement of the asymptotic exponential coefficient, nor a theorem for unrestricted trees. No new finite-exponent certificates or publication-priority claim.

11. No-return rigidity and strict exponential-rate reduction (13 December 2026)

Theorem (supersedes the sublinear loss in Section 10, within its same fixed-width architecture). Fix odd r≥3, all final bundles nonempty, F=1+∏(1+P_i)=2^a3^b, P_i=∏(1+3^g), g≥1, k total bottom factors, D_E canonical supplied defect. There exist effective constants c_r>0, C_r such that log₂ b≤(1−c_r)D_E+C_r. One conservative choice is c_r=2^(−r−15)/(r+2). Optimal instances consequently satisfy b≤2^(C_r)2^((1−c_r)ε₂a), where ε₂=2−3log₃2. This is a strict reduction of the asymptotic exponential coefficient for fixed r, not for unrestricted expression trees.

No-return lemma (does not need smoothness). Order all bottom factors by increasing exponent groups. Put T=max{6,2log₃(10(k+1))}. Suppose a fast exact singleton in bundle i has just produced F_prefix=A3^v, with v≥T, B=∏_{j≠i}(1+p_j), A=1+B. Then B<3^(v/4): before the update, g=v/2 and H=1+g+log₃A; H'=H+g, and fastness H'>(2−η₀)H with η₀=2^(−r−12) implies log₃A<η₀g/(1−η₀). At any later prefix permitting another fast exact singleton in the same bundle, write its exact state as F_later=A'3^w, B'=A'−1, p_i'=(1+1/B')(3^w−1). The intervening factors in i are R=∏(1+3^g), E=Σg. Every intervening g and the next singleton exponent w are at least v/2. Write α=1+1/B and α'=1+1/B'. Comparing p_i'=p_iR gives

3^(w−v−E)=(α/α')(1−3^(−v))∏(1+3^(−g))/(1−3^(−w)).

Here 1≤α/α'≤2, k3^(−v/2)≤1/10, and v≥6. The right side lies strictly between 1/3 and 3; since the left side is an integral power of three it equals one. Thus w=v+E and α'(1−3^(−w))=α(1−3^(−v))∏(1+3^(−g)). Positivity gives α−α'≤α3^(−v)≤2·3^(−v). If any complementary bundle has been updated, B'≥2B (a shield increases by a factor ≥1+3^g/2), hence α−α'≥1/(2B)>2·3^(−v), contradiction. Therefore B'=B and no complementary bundle has changed.

No-return within one unchanged bundle. With B'=B, the equality reduces to (3^v−1)R=3^w−1, w=v+E. If E>0, the Bang–Zsigmondy theorem gives a primitive divisor p of 3^w−1 since w≥v≥6. It has order w for base 3 and cannot divide 3^v−1. Thus it divides some 1+3^g with g<w. The order forces w even and g=w/2. Cancel that binomial, replace w by w/2, and repeat until w=v. Every intermediate endpoint exponent is ≥v, since it equals v plus the sum of remaining exponents. The intervening multiset is exactly v,2v,…,w/2, each once, and chronological order forces these exact singleton continuations. They are all fast because with A fixed the exact growth ratio 1+g/(1+g+log₃A) increases as g doubles. Therefore a given bundle can have at most one fast exact run containing a post-update precision v≥T. This lemma is independent of smoothness; it is an arithmetic non-recurrence result, not merely a statistical run bound. Reference for the primitive divisor input: Bang–Zsigmondy theorem, https://mathworld.wolfram.com/ZsigmondyTheorem.html (for 3^w−1 all w>2 have a primitive prime divisor).

Global exact-update count. Fast exact updates with post-update v<T have H'=1+v+log₃A≤2T. Since H is increasing and every such update increases it by more than 2−η₀, their total number is O(log(T+2))=O(log log(k+3)). Each bundle has at most one remaining fast exact run, by no-return. Section 10's persistent coefficient and ordinary Matveev bound give each run length O_r(log₂(k+2)), even with repeated or irrelevant factors in its future. Thus the total E_fast of all fast exact factors is O_r(log₂(k+2)), rather than a separate logarithmic allowance for every run. The external logarithmic form theorem used in Section 10 is verified in V. Ziegler, On a variant of Pillai’s problem involving S-units and Fibonacci numbers (2022), Lemma 2, https://pmc.ncbi.nlm.nih.gov/articles/PMC9287265/.

Linear loss. Preserve the fast/stale/reset classification of Section 10. A maximal fast run contains at most r+1 nonexact steps (at most r stale, then at most one reset). If N_bad counts omitted factors g≥b, repeated-group factors, and nonfast singletons, there are at most N_bad+1 maximal fast runs. Consequently k≤(r+2)N_bad+(r+1)+E_fast, giving N_bad≥k/(r+2)−O_r(log₂(k+2)). The actual defect ledger of Section 10 gives D_E−log₂(b/H₀)≥γ_r N_bad−O_r(1), where γ_r=η₀/4 is conservative: a high nonfast singleton has unadjusted loss ≥1−log₂(2−η₀)≥η₀/(2 ln2); all singleton discounts together have bounded sum. Repeated groups above a fixed cutoff lose ≥(1−log₂3/2)s/2, the finitely many small groups lose ≥ε₂s−O(1) each, and omitted factors pay ≥2ε₂. Low-height singletons number O_r(1). Hence D_E−log₂ b≥γ_r k/(r+2)−O_r(log₂(k+2)). Since 2ε₂k≤D_E≤k+r+1, absorbing the logarithmic term and bounded k proves the theorem with c_r=γ_r/(2(r+2)). No extra exponent-growth, terminal-order, or singleton-only assumptions.

Audit. The new no-return lemma compares exact states of the same bundle, not necessarily adjacent states, and crucially uses chronology to bound all intervening exponent corrections. The primitive-divisor induction uses w>2 throughout. Section 10's nonvanishing leading coefficient and uniform bound on a remain essential to cap the length of the finitely many surviving runs. The linear loss is new relative to the sublinear theorem in this document; publication novelty has not been verified. Constants deteriorate with r. Width growing with defect, arbitrary shifts in shielding factors, and arbitrary correction trees remain open. No new finite-exponent certificate and no proof of Selfridge’s conjecture are claimed.

12. Joint prime extraction and boundary compression credits — exact hierarchical budget (13 December 2026)

This section extends the digit-recovery and explicit transport results to actual optimal boundary subtrees. The new budget charges overlapping visible prime resources only once, even if the original boundary formulas do not display their prime factors.

Prime extraction theorem. Let F be a fixed read-once context with positive boundary values n_i=a_i∏_{p∈P}p^{u_{i,p}}, where a_i is P-free, and fix every formal monomial exponent profile. At each node v let μ_{v,p} be the minimum monomial p-exponent, obtained by min at sums and addition at products, with μ=u at boundary leaves. Permit canonical prime multipliers at every node, not just the boundary. The minimum total number I_p of exponent units preserving the full profile is

I_p=μ_{root,p}+Σ_{v sum}|μ_{L,p}−μ_{R,p}|,

Σ_i u_{i,p}−I_p=Σ_{v sum} μ_{v,p}. (35)

Proof: normalize each subtree profile by subtracting its minimum. Given a baseline t≥0, its minimum exponent expenditure is b_v+t. A leaf has b=0; a product splits t between its children and an optional external multiplier, so b=b_L+b_R. At a sum with offsets d_j=μ_j−μ_v, keep shared baseline z∈[0,t] inside both children and put t−z outside. Total expenditure is b_L+b_R+d_L+d_R+t+z, minimized at z=0. Thus b=b_L+b_R+d_L+d_R. Telescoping μ_L+μ_R−μ_v over all gates proves the second identity. All primes can be treated independently and simultaneously, preserving each monomial's coefficient product and value.

Actual boundary compression. Write C*(1)=0 for a formal omitted multiplier, C*(n)=C(n) otherwise; literal additive units still cost one. Let c_p=C(p) and D_P(n_i)=C*(a_i)+Σ_p c_p u_{i,p}−C*(n_i)≥0, the actual boundary compression credit relative to prime products. Suppose the supplied context with its boundary formulas is globally optimal and reduced (no products by one), of value N>1. Put g_v=∏p^{μ_{v,p}}. Let U count additive child incidences at which the original child value equals g_v of its parent sum, and ℓ count original boundary values equal to one. Then

Σ_{v sum} Σ_p c_p μ_{v,p} ≤ Σ_i D_P(n_i)+U−ℓ. (36)

Proof: construct the fully extracted normalized subtree of value V_v/g_v. At products multiply normalized children. At sums multiply each normalized child by g_child/g_v, then add. A child becomes a literal unit exactly when its original value equals g_v; count one leaf then, otherwise omit unit factors. Finally multiply by g_root. The supplied cost is at most Σ C*(a_i)+Σ c_p I_p+U. The original optimum costs Σ C*(n_i)+ℓ. Comparing and using (35) proves (36). Every old literal one occurs at a sum and is counted in U with g_v=1; conversely any counted child at g_v=1 was an old literal one, by reducedness. So U−ℓ counts just the newly created units. Replacing the canonical costs of the extracted multipliers g_root and g_child/g_v by actual optimal costs strengthens (36) by adding their canonical savings to the left.

Joint binary–ternary theorem. Normalize exposed 4 to 2×2, so no context addition has value 4. At each sum put a=μ_{v,2}, b=μ_{v,3}, j=new unit count. Then 2a+3b−j≥a+b: for a+b>0, j≤2, and the only exception would be a=1,b=0,j=2, i.e. the excluded 2+2. Hence

Σ_{v sum}(μ_{v,2}+μ_{v,3}) ≤ Σ_i D_{2,3}(n_i). (37)

For general P the analogous weight is μ_2+Σ_{p≥3}(C(p)−2)μ_p, omitting 2 if absent. The difference from canonical weight covers two new units except for 2+2. For a smooth boundary n_i=2^{a_i}3^{b_i}, D_{2,3}(n_i)=e_i=2a_i+3b_i−C*(n_i). Growth implies

Σ_sum(μ_{v,2}+μ_{v,3})≤Σ_i e_i≤ηΣ_i a_i. (38)

This is nonreplicating: boundary credits are disjoint. At a least numerical mixed-power failure take maximal proper smooth subtrees as boundary; all credits vanish, so both visible minima vanish at every context addition. At a least pure dyadic failure take P={2} and maximal proper dyadic subtrees instead, avoiding any mixed-power assumption. The additive root therefore has wholly hidden divisibility at the relevant primes. These statements concern monomial minima, not ordinary gcds.

Sharp example. Exact ordinary complexity DP through 12000 found 40 optimal additive splits of outputs ≥5 with both children divisible by 2 or both by 3 (unordered splits). First: 734=2+732, C(734)=21, C(2)=2, C(732)=19, C(61)=13. Since 732=2²·3·61, its joint credit is 13+4+3−19=1. At the sum μ₂=1, μ₃=0 and exactly one new unit. Thus (36) is equality 2=1+1, and (37) is equality 1=1. Boundary compression cannot generally be ignored.

Hidden-precision ledger. For one prime define w_v=v_p(V_v), h_v=w_v−μ_v≥0; h_i=0 at the chosen boundary. Products add h. At a sum orient μ_L≤μ_R and let d=μ_R−μ_L, γ_v=w_v−min(w_L,w_R)≥0. Then

h_v=min(h_L,d+h_R)+γ_v,

h_root=Σ_sum γ_v−Σ_sum max(h_R,h_L−d). (39)

Proof: substitute w_j=μ_j+h_j in the actual valuation identity and telescope. Positive γ requires equal ordinary child valuations, hence h_L=d+h_R: the low-visible branch must already carry at least d hidden units for a collision. At collision the hidden-loss term is h_R. A first collision with no inherited hidden mass requires d=0, and under (38) with zero credits both visible exponents are zero. Retaining the lower-visible child at sums and both children at products gives h_root≤Σ_retained γ_v, since h_v≤h_L+γ_v. This is a prime-specific precision skeleton, distinct from retaining the larger numerical operand for the defect ledger. Hidden mass and losses depend on the chosen boundary. The remaining problem is to price collision gains by disjoint defect resources.

Actual stable-cost optimization. Fix one prime 3, fixed relative monomial profiles and ternary-free boundary cores a_i. Permit actual costs C*(a_i3^t) at leaves and canonical external multipliers at every internal node. Let F_v(t) minimize cost in this restricted model with baseline t≥0 and G_v(t)=F_v(t)−3t; W_v denotes its normalized numerical value. At a leaf G_i(t)=C*(a_i3^t)−3t, integer nonincreasing and eventually constant by ordinary ternary stabilization (identically zero for a_i=1). At a product,

G_v(t)=min_{x+y=t}(G_L(x)+G_R(y)). (40)

Any external power can be pushed to a child without increasing cost, since each child permits such a multiplier or its leaf cost satisfies C*(a3^{t+1})≤C*(a3^t)+3. At a sum, d_j=μ_j−μ_v are fixed offsets, min d_j=0. Define q_j(z)=1_{W_j=1 and z+d_j=0} for a literal unit. Then

G_v(t)=3(d_L+d_R)+min_{0≤z≤t}[3z+G_L(z+d_L)+G_R(z+d_R)+q_L(z)+q_R(z)]. (41)

This follows by choosing shared baseline z in the children and t−z outside. Both recurrences are exact for this model: every feasible allocation restricts to the stated child profiles and conversely each chosen split realizes it.

Let T_i be the leaf stabilization index, zero for core one. Put T_product=T_L+T_R and T_sum=max(0,T_L−d_L,T_R−d_R,1_{W_L=1,d_L=0},1_{W_R=1,d_R=0}). By induction G_v is nonincreasing and constant for all t≥T_v. At products both plateaus can be attained jointly for t≥T_L+T_R; at sums the z objective is strictly increasing beyond T_sum. Thus finite tables to these cutoffs compute the entire infinite baseline family, independent of requested t. Large offsets are evaluated using plateau values. Comparing a minimizing z to z=0 also proves the synchronization-credit bound

3z≤G_L(d_L)−G_L(∞)+G_R(d_R)−G_R(∞)+q_L(0)+q_R(0). (42)

When both children have reached their plateaus at the offsets, z=0 is the unique minimum, since two literal units cannot pay for a duplicated ternary exponent. The same recursion works on bounded exponent ranges for any p using C(p) instead of 3, without assuming binary stabilization. This is a fixed-context optimizer, not ordinary global complexity.

Regression. Seven read-once contexts with 3–4 leaves, boundary values from {1,2,3,4,5,6,8,9,12}, endpoint ≤4000: 34263 supplied assignments, 943 reduced optimal assignments, all extraction and hidden ledger checks and optimal budget inequalities passed; 239 optima had positive hidden 2/3 valuation. Separate full complexity DP through 12000 supplied the 734 example. Five contexts with synthetic monotone integer stabilization penalties: exhaustive node multiplier and leaf exponent assignments with maximum monomial exponent four, 2879 assignments, 185 profiles and 308 plateau checks; recurrences matched exhaustive minima. Synthetic tests validate the optimization algebra, not ordinary stabilization indices. All theorems above are symbolic. No new finite dyadic exponent certificate, global hidden collision price, nonsmooth circulation upper bound, or publication priority is claimed.

13. Global no-switch rigidity and a width-uniform amplification exponent (13 December 2026)

Theorem. Let F=1+∏_{i=1}^r(1+P_i)=2^a3^b, where r≥3 is odd, P_i are nonempty products of 1+3^g, g≥1, and k is the total number of bottom factors. Write D_E for the supplied canonical expression defect. The number of bundles may now grow arbitrarily (r≤k). Set θ=(log₂(7/2))/2=0.903677461… . Then, with absolute effective constants,

log₂ b ≤ θ D_E + O(log₂(D_E+2)).

Thus b≤K(D_E+2)^K 2^(θD_E), and optimal instances satisfy b≤K(a+2)^K 2^(θε₂a), ε₂=2−3log₃2. This supersedes the width-dependent coefficient of Section 11 for this unshifted depth-three architecture. It does not cover arbitrary correction forests.

1. Two-sided local reset, with no stale-bundle exception.

Process factors by increasing exponent groups, keeping only g<b for precision tracking. Put H=2+log₃F_prefix, H₀=2+log₃(1+2^r), and let p=P_i be the current active bundle, B=∏_{j≠i}(1+P_j), A=1+B. Before each relevant group, g≤v₃(F_prefix)≤H−2. The height increment per factor is ≤g+log₃(1+3^(−g))<g+1/2. Thus a group of s factors gives H'≤(s+1)H. For a singleton, g=v₃(F_prefix), since Bp is a 3-adic unit and later exponents are strictly greater than g. Write F_prefix=3^g Q. Both identities hold:

F'=3^g(Q−A+Q3^g);

(1+p)F'/3^g=Q(1+p)−p+pQ3^g.

The denominator 1+p is a 3-adic unit. Call a singleton large if H≥20 and g>0.8H; call it exact if Q=A. For a large nonexact singleton, let L=log₃p. When L≤g/2, T=Q(1+p)−p is positive and log₃T≤H−2−g/2+log₃2<g. Use the second identity. When L>g/2, log₃A≤H−2−L+log₃2 and log₃Q=H−2−g, so the nonzero |Q−A| has log₃|Q−A|≤H−2−g/2+log₃2<g. Use the first identity. In both cases

v₃(F')≤H+g/2−1.

If the next relevant group has s≥1 factors, its exponent is at most this valuation. Consequently H''≤H+g+1/2+s(H+g/2−1/2)≤(2+1.5s)H≤(7/2)^((s+1)/2)H. The last inequality holds at s=1 with equality, then by induction since successive ratios are at most 5/3.5<sqrt(7/2). An unpaired terminal large nonexact singleton costs at most one extra bit. This pairs every such step with the following whole group, eliminating the width-dependent stale-run bound.

2. Global no-switch lemma.

Suppose a large exact singleton has just produced F_prefix=A3^v, v=2g. Since g>0.8(2+g+log₃A), A<3^(v/8). Take v≥T_k=max(32,16log₃(100(k+1))). All subsequent exponents are at least v/2. At any later cut, write E=v+Σ_future_processed g and M=A∏_{j∈J}p_j/(1+p_j), with J the complementary bundles updated between these cuts, p_j their values at the first cut. The proof of Section 10 gives |ln(F_later/(M3^E))|≤5(k+1)3^(−v/2): the active normalized shield is (1−3^(−v))∏(1+3^(−g))+(B/A)3^(−v−E_i); other updated shields normalize to ∏(1+3^(−g))+1/(p_j3^E_j), and the outer unit contributes ≤3^(−v). Here 1<M≤A, the reduced denominator divides B=A−1, and its numerator retains every prime of A (coprime to B). Since A≡2 mod3, M is not an integral or rational power of three. In particular NO later chronological prefix is a pure power of three: if F_later=3^u, then 3^(u−E) is close to M>1, hence is an integer; if distinct, its relative gap from M is ≥1/(AB)>3^(−v/4), contrary to the approximation bound and threshold. This includes cuts inside repeated groups.

Now suppose a different bundle j is in a later exact state immediately before a relevant singleton at w. Let q be its value at the first cut and R=3^S W its intervening product, 1≤W≤exp(k3^(−v/2)). At the later state p_j'=qR=(1+1/B_j')(3^w−1), where B_j'≥1+p_i≥3^v and w≥v/2. Therefore |ln(3^(w−S)/q)|≤(k+3)3^(−v/2). If q>1, then q≥4, q≡1 mod3, q<3^(v/8), and the close power 3^(w−S) is an integer distinct from q, with relative gap ≥1/q>3^(−v/8). Contradiction. If q=1, closeness forces w=S. Then W=(1+1/B_j')(1−3^(−w)), and the first new exponent h in bundle j satisfies 1+3^(−h)≤W<1+1/B_j', so B_j'<3^h. Such an exponent exists since an exact state at w≥1 cannot have p_j'=1. At its first activation the bundle is still 1; the complementary product B_0≤B_j'<3^h. The prefix 1+2B_0 is odd, positive, strictly less than 2·3^h and divisible by 3^h (h≤w<b by chronology and relevance). Hence it equals 3^h, contradicting the pure-ternary exclusion just proved. Thus no other bundle can return to, or enter, a relevant exact singleton state after the first large high-precision exact update.

For the same bundle, the comparison in Section 11 forces w=v+S and B'=B: the ratio of the normalized leading coefficients is between 1/3 and 3, and changing B would cause displacement ≥1/(2B)>2·3^(−v). No primitive-divisor theorem is needed to finish. If (3^v−1)∏(1+3^h)=3^w−1, w=v+Σh>v, the least h cannot be <v because (1−3^(−v))(1+3^(−h))>1, nor >v by reduction modulo 3^(v+1). Thus h=v. Cancel 1+3^v and repeat with v replaced by 2v. All intervening factors are exact dyadic continuations in chronological order. The large condition persists with fixed A as g doubles. Hence, globally, all large exact singleton updates with post-update precision v≥T_k lie in one uninterrupted chain, even if r grows. The count below T_k is O(log(T_k+2)) because these steps grow H by >1.8 and their post-update H<2T_k.

3. Uniform cap on the length of the one surviving exact chain.

The prior leading-coefficient argument has absolute constants, not r-dependent ones. For clarity, at any chronological cut let p_i be the current partial bundles and E_i the sum of future exponents in each bundle. With M_0=∏_{E_i>0}p_i∏_{E_i=0}(1+p_i), E=ΣE_i and G the next exponent, one has 0<ln(F/(M_0 3^E))≤(2k+1)3^(−G) and ln M_0≤ln F_prefix. Apply ordinary Matveev to the nonzero form a ln2+(b−E)ln3−ln M_0, with rational height ≤ln F_prefix. The theorem is stated with its height and coefficient parameters in V. Ziegler (2022), Lemma 2, https://pmc.ncbi.nlm.nih.gov/articles/PMC9287265/ (use the ordinary coefficient parameter B*). Before S=1+ln F_prefix reaches a ln2, |b−E|=O(a+S+k+1), so G≤K S ln(2+a+k), and one restoration gives S'≤K' S ln(2+a+k). Starting at S₀=O(r+1)=O(k+1), and processing all k factors if necessary, gives a≤K(k+1)[K ln(2+a+k)]^k. Therefore ln(2+a)=O((k+1)ln(k+2)), uniformly in width and all exponents.

At the last exact state of the surviving run use M from part 2 for the full final endpoint. A has a prime outside {2,3}: if any complementary bundle is empty, A is odd >1 and A≡2 mod3. Otherwise, if A=2^t, t must be odd. Every odd prime dividing B=2^t−1 has 2 as a square modulo it, forcing the Jacobi symbol (2/(1+p_j))=1 for every complementary shield. Such a shield is odd and has residue only 1,3,5 modulo 8, so it must be 1 modulo 8. This forces A≡2 mod8, t=1 and B=1, impossible for r≥3. The nonsmooth prime persists in M. Thus a ln2+(b−E)ln3−ln M is nonzero, with rational height ≤2 ln A, and Matveev implies v≤K(1+ln A)ln(2+a+ln A+k). At a large exact start g₀≥c(1+ln A), A stays fixed, and v=2^L g₀ after L updates. For relevant chronological prefixes H≤H₀2^k, hence ln(2+a+ln A+k)=O((k+1)ln(k+2)). Therefore L=O(log₂(k+2)), with an absolute constant. Combined with part 2, the total number E_exact of large exact singleton updates is O(log₂(k+2)), uniformly for all r≤k.

4. Actual-defect ledger and improved coefficient.

Partition the relevant groups greedily: standalone repeated groups, standalone small singletons, standalone large exact singletons, and large nonexact singletons paired with the next group (or a terminal exception). Let λ_g=1−3log₃(1+3^(−g))≥2ε₂. Standalone repeated groups of s≥2 have growth log₂(s+1)≤s log₂3/2. For g≥6, λ_g≥0.99 and this growth is ≤θsλ_g; the finitely many smaller exponent groups have log₂(s+1)≤θsλ_g+O(1), since λ_g≥2ε₂. A small singleton with H≥20 and g≤0.8H grows height by ≤1.825<sqrt(7/2); low-height singletons are O(1) since F increases by at least twofold per update. A large nonexact pair with next group s=1 pays at most 2θ; for s≥2, log₂(2+1.5s)≤θ(1+0.99s) (verify at s=2 and compare successive increments), and its next exponent is >16 so λ≥0.99. All singleton discounts Σ(1−λ_g) are bounded absolutely, since exponents of singleton groups are distinct and the geometric series converges. Exact singleton growth costs ≤1=θ+(1−θ), so the extra price is ≤(1−θ)E_exact. Telescoping, using final relevant H≥b and omitted factors contributing no height but nonnegative defect, gives

log₂ b≤log₂ H₀+θΣ_all λ_g+(1−θ)E_exact+O(1).

The outer and shield additions have nonnegative tolls since all final bundles are nonempty. Thus Σλ_g≤D_E, 2ε₂k≤D_E≤k+r+1≤2k+1, and H₀=O(k+1). The stated width-uniform bound follows.

Audit: this new proof uses a second update identity to eliminate stale steps; its global no-switch argument must distinguish initially empty bundles, for which a later exact state forces a prohibited pure-ternary prefix. It also replaces the same-bundle primitive-divisor proof by elementary normalized-product rigidity. Only the checked ordinary Matveev estimate is external; no new computational certificates, unrestricted stabilization bound, or publication-priority claim. Fixed-width is no longer required, but arbitrary ternary shifts, nonunit corrections, and greater depth are not covered.

Binary-deficit–localized pruning and effective primitive-core bound (13 December 2026)

Status: proved below using elementary integer separation, with an optional ordinary Matveev refinement. This complements §8.4 and §9.2, which already contain the general near-neighbor and exponential ternary stabilization results; those are not duplicated here. No new numerical verification row is claimed.

Notation. All heights are binary logarithms. Let N=2^a3^b>1, K=log₂ N, κ=3/log₂3, η=2−κ. Normalize an optimal expression as in §1. Write U for its retained twos, and τ_i=C(A_i)−κ log₂(1+A_i/B_i) for its retained addition tolls. Define D=a−U and δ=Σ_i τ_i=ηD−s, where s=2a+3b−C(N). In this section assume D≥0, in particular this holds for every saving expression. Do not confuse δ with the intrinsic defect δ(N)=ηU+δ elsewhere in this document.

Theorem (elementary primitive-core height bound). There is an absolute effective constant C such that, after stripping exposed canonical 2 and 3 factors from the normalized expression, the product G of its remaining maximal additive-root factors satisfies

log₂ G ≤ C [D+(δ+1)log₂(δ+2)] 2^δ.

For an additive-root expression G=N. Thus every positive-saving additive-root expression satisfies

K ≤ C (D+1)log₂(D+2) 2^(ηD−s).                         (A)

The bound charges the missing retained binary resource D, not the full binary exponent a.

Proof. The local toll satisfies τ_i≥C(A_i)/4, by separately considering A_i=1 (B_i≥4), A_i=2 (B_i≥3), and A_i≥3 (C(A_i)≥3). Hence q≤4δ for the number q of retained additions. Also H_A=max_i log₂ A_i≤δ/κ+1, because C(A_i)≤τ_i+κ and log₂ A_i≤C(A_i)/κ. Set H_A=0 if q=0. For an optimal expression of V≥2, binary Horner evaluation gives C(V)≤3 log₂ V: start from the first two binary digits (2 or 3) and charge at most three ones for each remaining digit. At an optimal sum V=A+B with A≤B, κ(log₂ A+log₂ B)≤C(V) and B≥V/2. Thus A/B≤4·2^(−λ log₂ V), where λ=2−log₂3>0.

Choose T=λ^(-1)log₂(100(q+1)). Call a retained addition large when its original height t_i=log₂ V_i exceeds T. The total κ log₂(1+A_i/B_i) over the large gates is <1, by log₂(1+x)≤x/ln 2 and the preceding imbalance bound. Consequently their number m≤δ+1. Restore every small gate and then the large gates in increasing original height, t₁≤…≤t_m. The restored set is descendant-closed in the retained tree. At stage j the integer P_j is the product of actual restored addition-frontier values and all exposed atoms:

P_j=2^u_j 3^v_j G_j.

The exposed twos satisfy u_j≤U; moreover U−u_j≤log₂ G_j, since the retained twos swallowed by restored subtrees have product at most G_j. Define H₀=2+H_A+log₂(2q+2)+Σ_small t_i and H_j=H₀+Σ_{k≤j}t_k. Then H₀≤C₀(δ+1)log₂(δ+2), and log₂ G_j≤H_j−2−H_A−log₂(2q+2).

For j<m, P_j<N strictly. The exact regional retention identity holds because the restored set is descendant-closed: N/P_j is the product of the original factors 1+A_i/B_i at the unprocessed gates. Consequently 1−P_j/N≤2q·2^(H_A−t_{j+1}). Write R_j=log₂[N/(N−P_j)]; then t_{j+1}≤R_j+H_A+log₂(2q). The case q=0 is trivial and needs no division by q.

Now divide both N and P_j by their common exposed 2^u_j and by 3^min(b,v_j). If v_j≤b, the two reduced integers are 2^(a−u_j)3^(b−v_j) and G_j; if P_j≥N/2 their positive difference is ≥1 and R_j≤log₂ G_j+1. If v_j>b, the reduced endpoint is 2^(a−u_j), so R_j≤a−u_j≤D+log₂ G_j. If P_j<N/2, simply R_j<1. In every case R_j≤D+log₂ G_j+1. Therefore t_{j+1}≤D+H_j, so H_{j+1}≤2H_j+D. Iterating gives H_m+D≤2^m(H₀+D). The terminal G_m=G and log₂ G≤H_m. This proves the claimed bound using m≤δ+1. For s>0, δ≤ηD and D>0, yielding (A). No Diophantine theorem is required.

Corollary (mandatory unretained binary exponent). In an additive-root saving sequence K→∞,

η(a−U) ≥ s+log₂ K−log₂(D+1)−log₂ log₂(D+2)−O(1).

In particular D≥η^(-1)[log₂ K−O(log₂ log₂ K)]. To justify inversion, if D≥2η^(-1)log₂ K the weaker claim is immediate; otherwise the two logarithmic deductions are O(log₂ log₂ K). Thus simply retaining a−o(log K) binary atoms cannot yield a positive-saving additive root, even if arbitrarily many ternary atoms are present. This is an obstruction on the actual retained realization, not just its intrinsic defect.

Optional effective residual Matveev refinement. At every incomplete stage with H_j<D and P_j≥N/2, a−u_j=D+(U−u_j)≤D+H_j, and the identity for P_j/N shows |b−v_j|log₂3≤D+2H_j+1. Apply ordinary rational Matveev to the nonzero multiplicative form 2^(u_j−a)3^(v_j−b)G_j−1, omitting bases equal to one and zero exponents. Its three height parameters are O(1), O(1), O(H_j); its maximum coefficient is O(D+1). Hence R_j≤C₁ H_j log₂(D+2), also trivially if P_j<N/2. Combining with the restoration bound gives H_{j+1}≤C₂ H_j log₂(D+2) until the first H_j≥D. Such a crossing must occur because log₂ G_m≥a−u_m≥D. If H₀≥D the resulting inequality is immediate. Otherwise iteration through at most m≤δ+1 gates gives

D≤C₃(δ+1)log₂(δ+2)[C₃ log₂(D+2)]^(δ+1).               (B)

Inverting (B) for D→∞ yields δ≥(1−o(1)) ln D/ln ln D, uniformly in U and b. This refines the full-exponent defect floor by removing the already-paid ηU: η(a−U)−s must itself finance the necessary restoration scales. It does not imply linearity. Source for the only non-elementary input: Languasco et al., Sequences of integers generated by two fixed primes, Theorem 2.1, https://link.springer.com/article/10.1007/s12188-025-00293-9 . The ordinary maximum-coefficient form suffices; no weighted-coefficient variant is used.

Audit and next step. The exact pruning product identity requires descendant-closed restoration (or ancestor-closed pruning); arbitrary subsets of internal gates need not preserve original ratios. The bound above applies to optimal trees, since the local imbalance estimate uses optimal subexpressions. The terminal primitive-core factor product need not be the intrinsic odd core, and the proof does not establish a bound for non-optimal supplied formulas. The earlier scalar-current moment upper-bound strategy is invalid by the Fermat-product example in this document. No originality claim relative to all literature; no numerical certificate was rerun. Next target: combine (A) with the local ternary-digit bound and binary divisibility of the additive-root primitive core to improve the missing-binary resource from logarithmic to linear, or prove an effective obstruction in a larger intermediate regime.

14. Heterogeneous precision prices, residue pruning, and finite positive-penalty catalogues (13 December 2026)

Scope. Extends the earlier multiscale fixed-divisor hierarchy and the hidden collision ledger. The new key result is a quadratic cost of independently protecting prime-power collision precision. It yields finite additive-block catalogues at EVERY positive penalty, not just sufficiently large penalties. All mathematical claims in this section are symbolic; small exact regressions are recorded separately. No conjecture proof or new pure-power verification frontier is asserted.

A. Independent perturbation levels and an integral covering polyhedron

Let T be a read-once +/* expression on L literal ones, with leaf polynomial P_T(x), endpoint V=P_T(1,...,1), ordinary valuation w=v_p(V). Assign each leaf a separate integer level k_i≥0, allowing zero (arbitrary nonnegative integral perturbation). Define d_T(k) as the least valuation of a nonzero difference from the baseline on the grid x_i=1+p^{k_i}t_i, t_i≥0 integral. The least valuation of a grid value is min(w,d_T). Write c_I=[z_I]P_T(1+z), where z_I=∏_{i∈I}z_i. Multilinearity and Boolean inclusion-exclusion show

d_T(k)=min_{∅≠I,c_I≠0}(v_p(c_I)+Σ_{i∈I}k_i).

Indeed all difference evaluations are integral combinations of these scaled coefficients, and each nonconstant coefficient is an integral linear combination of differences at Boolean grid points. Use this same minimum as a formal real-valued extension when k_i≥0 are real. The exact gate laws are

d_leaf=k_i; d_sum=min(d_L,d_R);

d_product=min(d_L+d_R, d_L+w_R, d_R+w_L). (43)

At a product this follows by separating nonempty subsets of leaves according to which children they meet; empty factors contribute their baseline valuation.

For any positive real leaf prices b_i, set

B_T(q)=min{Σ b_i k_i: k_i≥0 integral, d_T(k)≥q}, q∈Z_{≥0}.

The function is integer-valued when prices are integral. Let m_T(j)=B_T(j)−B_T(j−1), j≥1. The real relaxation has the piecewise-linear interpolation of these same values and an integral optimum at every integral demand. In fact every marginal sequence is nonnegative and nondecreasing, and has the exact recursion:

• Leaf: m_i(j)=b_i.

• Sum: m_v(j)=m_L(j)+m_R(j).

• Product: the first w_L+w_R prices are the sorted merge of the first w_L prices of L and first w_R prices of R; after those, m_v(j)=m_L(j−w_R)+m_R(j−w_L). (44)

Empty prefixes are allowed. To prove this for real as well as integer optimization, at a product demand q the child demands x,y must satisfy x+y≥q, x≥(q−w_R)_+, y≥(q−w_L)_+. For q≤w_L+w_R monotonicity permits restricting to x+y=q, x≤w_L, y≤w_R. The cheapest allocation takes the q smallest available slope segments, with fractional last segment allowed for real q. For q≥w_L+w_R the coordinatewise minimum feasible demands are x=q−w_R, y=q−w_L. At their transition the next slope is the sum of the next child slopes, at least every slope in the merged prefix. Induction gives convex piecewise-linear curves with integer breakpoints, the stated marginal recursion, and integer realizability. A fixed tie-breaking rule preserving order within each child sequence constructs nested optimal level vectors k(q), with every leaf increasing by either zero or one at each demand step. At sums increase both child demands; at products increase the next chosen child in the prefix, and both children in the tail.

Consequently the actual Taylor covering polyhedron {k≥0: Σ_{i∈I}k_i≥q−v_p(c_I) for all nonzero nonconstant coefficients} is integral at every integer q, although its 0–1 coefficient matrix need not be totally unimodular. Every vertex is the unique optimum of a positive price vector: sum a spanning set of its linearly independent active nonnegative constraint normals. The preceding real relaxation has an integral optimum for that price, proving the claim. This gives an exact polyhedral result for read-once arithmetic, not arbitrary multilinear polynomials.

B. Exact high-precision threshold and derivative carriers

Let D_i=∂P_T/∂x_i evaluated at all ones (the usual carrier), and t_i=v_p(D_i). The singleton constraints force k_i≥q−t_i. Define Q_leaf=0, Q_sum=max(Q_L,Q_R), and

Q_product=max(w_L+w_R,Q_L+w_R,Q_R+w_L).

Then the untruncated singleton vector k_i=q−t_i is nonnegative and feasible iff q≥Q_T. In that regime it is the unique optimum for every strictly positive price vector, and

B_T(q)=Σ_i b_i(q−t_i). (45)

Proof: at a sum the derivative vectors restrict unchanged. At a product the candidate restricts to singleton vectors at child demands q−w_R and q−w_L. If the candidate is feasible, each child d equals its demanded value (the singleton bounds give ≤ and the product constraints give ≥), hence d_L+d_R≥q implies q≥w_L+w_R. Child feasibility requires the other two threshold conditions. Conversely those conditions suffice by (43). This proves the recursion and uniqueness by the coordinatewise singleton lower bounds. Also Q_T≤log_p V by induction. Equivalently Q_T is the largest valuation of a product-node contribution V_v∏_{product ancestors of v}V_sibling, or zero if there are no product nodes. Leaf carrier valuations are automatically covered by the nearest product contribution.

For V=p^a, full precision has q=a≥Q_T. Thus its optimal protection vector is exactly k_i=a−v_p(D_i). Uniform full-precision saturation is max_i k_i; no additional higher-derivative constraint is needed at this pure endpoint. In a reduced nonunit tree every leaf has an additive ancestor, so D_i<V and k_i≥1. If the root is additive, Q_T≤a−1, so the final marginal price is the full leaf price sum. With unit prices H_p(T):=B_T(v_p(V)) and V=p^a, there is the nonnegative decomposition

H_p(T)=Σ_{v sum}[L_L log_p(V_v/V_L)+L_R log_p(V_v/V_R)]

+Σ_{v product}[L_L(log_p V_R−w_R)+L_R(log_p V_L−w_L)]. (46)

This is (45), telescoping log value minus log carrier along each leaf path and adding the losses of p-free logarithmic mass along multiplicative sibling paths. It separates numerical branching from arithmetic loss, without signed cancellation. At an odd-odd dyadic root each odd child has an odd carrier (induct on any p-unit subtree, choosing a p-unit child at sums and noting both children are p-units at products); the uniform saturation level is then the entire endpoint exponent.

At a least dyadic counterexample of exponent a, no proper subtree contribution W_v=V_v∏_{prod ancestors}V_sibling equals 2^{a−1}. If V_v>1, zeroing that subtree subtracts W_v and saves at least two leaves. If V_v=1, reducedness makes it a literal leaf; its contribution is a product of sibling contexts, omitting the leaf and at least one additive sibling (the root is additive), hence also costs at most L−2. Either contradicts minimality. Every proper contribution is <2^a, so Q_T≤a−2 and the final TWO marginal prices equal L. This reformulates the half-pruning obstruction as a saturation statement; the half-pruning idea itself predates this section.

C. Constructive residue-pruning theorem: the price of a collision

For integer q≥0 define a canonical positive pruning R_T(q) (allow the formal zero). If q≤w_T, return zero. Otherwise at a leaf return 1, at a sum recurse on both children with q, and at a product recurse with demands q−w_R and q−w_L respectively. Simplify zeros and unit multipliers as appropriate. Induction gives R_T(q)≡V_T mod p^q and 0≤R_T(q)≤V_T. For q>w_T the result is positive and has a displayed cost at most m_T(q) for unit prices (or total retained leaf price at most m_T(q) for arbitrary prices). At sums discard the zero children; the price bound follows from addition of marginal prices. At products q>w_T=w_L+w_R, both demands exceed the corresponding child valuations, so both pruned values are positive and preserve their ordinary child valuations. Their product is congruent to V_L V_R modulo p^q by the product difference identity. The tail recursion (44) pays their costs. The sets of retained literal leaves can be chosen nested as q increases, because all child demands increase monotonically after their parent activates.

At an additive collision V=A+B with m=v_p(A)=v_p(B)<w=v_p(V), override the zero rule at the root and take R_A(q)+R_B(q) for m<q≤w. This is a positive pruning divisible by p^q, of value ≤V and cost ≤m_T(q). Consequently with unit prices

m_T(q) ≥ min_{1≤z≤V,p^q|z} C(z) ≥ ceil(κ log₂(p)·q),   m<q≤w. (47)

The first inequality is constructive, not just a growth estimate. It supplies nested positive prunings across all newly created collision levels.

Global collision spectrum. Retain both branches at products and a child of smaller ORDINARY valuation at additions (different from the smaller-visible-valuation skeleton). Let γ_v=w_v−min(w_L,w_R). Then w_root=Σ_retained γ_v. Each collision contributes γ_v labels κ log₂(p)(m_v+j), j=1,...,γ_v, where m_v=min(w_L,w_R). The increasing list of the first w_root marginal prices dominates the sorted list of all such labels coordinatewise. At products use sorted merge; at sums the first m_v entries dominate the retained child's corresponding entries, and the new entries satisfy (47). Induction proves the matching. In particular

H_p(T) ≥ κ log₂(p) Σ_retained [m_vγ_v+γ_v(γ_v+1)/2]. (48)

This is a nonreplicating lower bound on the priced precision resource, not on ordinary leaf count. It prices concentration quadratically. The same argument with min positive multiple complexity m(p) at each birth gives every valuation-prefix marginal price ≥m(p). For p=2,3 these minima are 2,3 by the growth bound and explicit constructions.

D. Quadratic full-protection cost for a saving dyadic additive block

Let T be any reduced additive-root formula for 2^a with L≤2a−1 (a positive saving e=2a−L). The children A≤B obey v₂(A)=v₂(B)=m<a. Growth gives log₂ A≤β a−e/κ+1, since B≥2^{a−1}; in particular m≤βa+1. As 0<η<1/9, a≥10 and 9e≤a−1. Sum (47) over q=m+1,...,a:

H₂(T)≥κ[a(a+1)−m(m+1)]/2.

Define the excess protection E(T)=H₂(T)−L, nonnegative for every reduced pure dyadic formula by (45). Using m≤βa+1 yields

E(T)≥[κ(1−β²)/2]a²−[2−κ(1−3β)/2]a−κ+e. (49)

The leading coefficient is 0.9433583328... . In particular E≥(4/5)a² for a≥10: κ>1.89, β<0.057, e≥1 imply the right-hand side divided by a² is at least 0.81027. This establishes a genuinely quadratic obstruction for every saving additive-root block, independently of the number of retained additions. Ordinary complexity alone is still only known to be ≥κa. The excess protection budget is a new statistic, not a leaf-cost lower bound.

E. Finite catalogue for every positive penalty, and phase/attainment criteria

For a reduced formula T for 2^a let F_λ(a)=min_T [L(T)+λE(T)], λ≥0 (formal unit cost zero at a=0). The canonical product of twos has E=0 and costs 2a. Flatten any product into additive-root dyadic blocks. The valuation prefix merge in (44) implies H₂, hence E and the penalized cost, add exactly across those blocks. In an optimal penalized expression each block can be replaced independently by canonical twos, so its penalized cost is ≤2 times its exponent. For a block of exponent a≥2, E>0 since its final price equals L and preceding prices are strictly positive. Thus for λ>0 any such useful block must have e≥1. Formula (49) gives

λ(4/5)a²≤e≤ηa, hence a≤5η/(4λ). (50)

Therefore for EVERY λ>0 there is an exact finite unbounded-knapsack catalogue: include the two block, and all reduced additive-root trees with 10≤a≤floor(5η/(4λ)), L≤2a−1, endpoint 2^a. Evaluate their E by (44) or (45); no unknown ordinary complexities are used to define the finite enumeration. This is theoretical finiteness, not a practical complexity estimate. For λ≥1/80 the canonical solution follows even without a precomputed frontier: (4/5)a²≥80(a−1)/9≥80e for a≥10. Also at λ=1/1000, (50) bounds candidate exponents by 134. Conditional on the archive's equality through exponent 134 (not independently replayed here), the penalized canonical value then holds at EVERY exponent.

Write α=inf_a C(2^a)/a and h(λ)=lim_a F_λ(a)/a. For λ>0, h is the minimum of the finitely relevant block lines L/a+λE/a, is nondecreasing, concave, locally piecewise affine, and for rational λ takes rational values. h(0)=α and h(λ)↓α as λ↓0: choose any fixed near-optimal ordinary block to bound the limit above, and use E≥0 below. If α is attained at a finite exponent, some additive block attains it by flattening. Among those blocks take minimum b*=E/a, which exists since saving block slopes grow at least (4/5)a. Only finitely many blocks have slope smaller than b*. Their intercepts exceed α, hence for all sufficiently small λ≥0 none beats α+λb*. All other lines are already above it. Thus h is exactly affine adjacent to zero. Conversely, if α is not attained, the sizes of ALL minimizing blocks tend to infinity as λ↓0 (otherwise a bounded subsequence comes from a finite set and attains α). Therefore (h(λ)−α)/λ≥E/a→∞. Attainment is equivalent to a finite right derivative at zero, and to an exact initial affine phase. This is a stronger phase criterion than merely pointwise convergence of the prior robust hierarchy. These are upper approximations to α; no effective ordinary lower approximation is asserted.

Let λ*=sup_{saving additive blocks} e/E, with supremum of the empty set zero. The conjecture is equivalent to λ*=0. If a counterexample exists, λ*>0 is rational and achieved by a finite block, since (50)'s ratio bound tends to zero as a→∞. The penalized canonical value holds for all exponents exactly when λ≥λ*. If a₀ is the least failure exponent, then 1/[(a₀−1)(2a₀−1)]≤λ*≤5η/(4a₀): the upper bound follows from (49); the lower follows from the optimal additive tree at a₀ and k_i≤a₀, hence E≤(a₀−1)L. This describes the first penalty phase transition, not the location of an actual failure.

The same finite-catalogue conclusion holds for any single fixed prime p, replacing 2a by C(p)a and E by H_p−L. The prime formula itself has H_p(1)=C(p) when optimal, by (47) and the fact that the only positive multiple of p not exceeding p is p. For an eligible additive block L≤C(p)a, growth and B≥p^a/2 give m≤(C(p)/(κ log₂ p)−1)a+log_p 2. The coefficient is strictly <1 by the elementary upper bound C(p)≤3log₂ p. Thus (47) gives E≥c_p a²−O_p(a), c_p>0. Eligibility at any fixed positive penalty bounds a. The same slope and attainment arguments apply; constants need not be uniform in p.

F. Joint 2–3 protection penalty and a finite mixed-power catalogue

Let N=2^a3^b, H=log₂N, ℓ=log₂3, and define Π(T)=H₂(T)+H₃(T)−(2a+3b). This is nonnegative for ALL reduced smooth formulas by the valuation-prefix lower bounds 2 and 3 in C. It vanishes for the canonical formula and adds exactly at products. Minimize L+λΠ at fixed (a,b). Every eligible additive block has L≤2a+3b. For its smaller operand A, growth gives log₂ A≤βa+1. For p=2,3 let x_p=v_p(N), y_p=min(x_p,v_p(A)), z_p=x_p−y_p. Every q=y_p+1,...,x_p is a collision level: both child valuations equal v_p(A)<q. Hence by (47) and Cauchy–Schwarz

H₂+H₃≥(κ/2)(z₂²+ℓ z₃²)≥κ(z₂+ℓ z₃)²/[2(1+ℓ)],

and z₂+ℓ z₃≥(1−β)H−1. For H≥16 this is at least (7/8)H; κ>1.8 and 1+ℓ<3 give Π≥H²/10 after subtracting 2a+3b≤2H. The eligibility inequality λΠ≤2a+3b−L≤ηa≤ηH therefore yields H≤max(16,10η/λ). This is a finite bound for every λ>0, uniformly over mixed exponent rays. Include all eligible smooth additive blocks within that height and canonical blocks 2,3. Their leaf counts are ≤2a+3b, so enumeration is finite. Exact mixed penalized complexity is the corresponding two-row integer covering with equality of exponent demands. Its homogeneous function is the finite fractional LP (clear denominators at a rational basic optimum and round with canonical blocks for other multiples). It decreases to the ordinary homogeneous mixed complexity as λ↓0 by exchanging infima over multiples and positive λ.

A useful general attainment criterion also follows. Fix a nonzero integral mixed exponent vector x. If the ordinary homogeneous value h₀(x) is attained at a finite multiple, then h_λ(x)≤h₀(x)+λ times its finite per-multiple penalty, so the right derivative is finite. Conversely, assume the right derivative is finite. Choose optimal fractional block allocations at λ↓0. Their total penalty stays bounded, since ordinary intercept cost ≥h₀(x). Discard blocks with L>canonical (never eligible). Normalize each allocated block's mass by its logarithmic height divided by H(x). This gives probability distributions on a countable set of blocks, with uniformly bounded mean Π/H and bounded normalized exponent and cost coordinates. Since Π/H≥H/10 for eligible blocks of height≥16, these distributions are tight: total mass on blocks with height>M is O(1/M), and each height-bounded set is finite. Pass to a pointwise convergent subsequence; mass one and the bounded coordinate expectations are preserved. The limit barycenter has exponent direction x/H(x) and cost coordinate h₀(x)/H(x). In finite-dimensional space the barycenter of a probability distribution with bounded support values lies in the convex hull of its positive-mass support: if on a relative boundary supporting hyperplane, the mean equality forces every positive-mass point onto that hyperplane, contradicting its affine hull; relative interiors of a convex hull and its closure agree. Thus a finite block allocation achieves the exact ordinary value. Its finite LP with integer exponent matrix and cost vector has a rational optimal basic solution; clearing denominators gives a finite multiple attaining h₀(x). This proves equivalence of ordinary mixed-ray attainment and finite right derivative. No initial affine phase is asserted for mixed rays without further proof.

G. Regression, scope and outstanding problem

Exact independent checks used all ordered +/* trees through five leaves, primes 2,3, independent levels 0..3 and positive cyclic leaf prices 1,2,3: 480328 assignments, 1650 exact optimum/marginal convexity comparisons, 5190 Boolean-grid checks, and 550 closed-form high-demand checks. A second exhaustive regression through seven leaves (10067 ordered trees in total), primes 2,3,5, checked 181206 residue-pruning instances and 181206 exact saturation-threshold instances; 6461 collision-pruning checks passed. The checks include nonreduced trees for the general recurrence. A separate cheap-slot classification attempt failed for product-by-one trees and was restricted to reduced expressions; that classification is not needed for (47)–(50). None of these small trees is a saving dyadic additive block of exponent ≥10, so the quadratic theorem is supported by its symbolic proof, not a numerical test of an actual counterexample. No historical large certificate was replayed. The sufficient catalogue size bounds diverge as the penalty tends to zero; there is no proved uniform finite cutoff for ordinary complexity. Actual necessary catalogue sizes need not diverge (for example, if the dyadic conjecture holds). The central open task remains bounding these precision prices above by a function of ordinary defect sufficiently small to contradict (49), or finding an independent lower approximation to h₀. No literature-priority claim is made.

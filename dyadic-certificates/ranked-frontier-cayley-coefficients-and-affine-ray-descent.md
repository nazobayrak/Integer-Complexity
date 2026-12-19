# Ranked frontiers IV: Cayley leading coefficients, exact local windows, and affine-ray descent
continuation of Ranked-residue-window-counting-2026-12-13.md and sparse-digit-chambers-and-cube-rigidity-2026-12-13.md.

**Status:** proved the leading coefficient in every fixed integer growth band, including a residue-sensitive formula and a valuation law; derived an exact band DP not requiring construction of low-defect covers; derived a finite recurrence for the eventual complexity of A·3^k+b. The conjectured complete second-band quasipolynomial is explicitly distinguished from the proved leading coefficient. No new exponent-141 closure. No literature-priority claim. The earlier Drive notes are preserved.

For a joint limit with the budget growing, see [the cost band and the series limit](../integer-complexity/growing-defect-count.md#5-the-cost-band-and-the-series-limit).

## 1. The principal coefficient is a Cayley tree count
Let C(n) be ordinary integer complexity, δ(n)=C(n)−3 log_3(n), and

    N_d(k) = #{n≥3^k : C(n)≤3k+d}.

For every fixed integer d≥1,

    N_d(k) = c_d k^d + O_d(k^(d−1)),
    c_d = (d+1)^(d−1)/(d!)².                                  (1)

For d=0, N_0(k)=1 for k≥1. Thus the leading coefficient of every eventual quasipolynomial phase from the prior window-counting theorem is the same. The new result is the explicit coefficient, not simply the previously proved order Θ(k^d).

### 1.1 Top-degree templates must be unit forests
Use Altman's good-cover theorem for strict defect threshold d (Theorem 4.9, 2016). Its finite cost-labelled low-defect pairs (f,c) have degree t≤d and polynomial defect c−3 log_3 a≤d, where a is the leading coefficient of f. Every n in the strict sublevel has an efficient augmented representation 3^j f(3^e). All n>3^k in our band belong to that sublevel; n=3^k is handled separately. For t≤d−1 the exponent sum j+Σe is k+O_d(1), because f is positive multilinear, f(3^e)≤f(1)3^Σe, and the represented cost is c+3(j+Σe)≤3k+d. Consequently all such templates together contribute O_d(k^(d−1)) distinct integers.

For t=d, the low-defect tree associated with f has d edges and a product of positive vertex labels equal to a. Altman's Proposition 3.23 gives its base cost as the sum of edge-label complexities and vertex-label complexities (unit internal labels cost zero, but unit leaf labels cost one). Every edge costs at least one. Each vertex label M>1 costs at least 3 log_3 M. It follows that c≥d+3 log_3 a. Equality is forced by the polynomial defect bound. Hence all edge labels are 1, all nonunit vertex labels are powers of 3 with exact growth cost, and no leaf label is 1. This also follows by applying the equality condition directly to the minimum-cost reduced tree. Absorb each vertex's ternary power into the exponent of its incoming variable, with the root label absorbed into the outer exponent. Removing the original root gives a rooted forest F on d vertices and the representation

    V_F(e0,e)=3^e0 ∏_{v root of F} G_v,
    G_v=1+3^e_v ∏_{u child of v} G_u.

Here e0≥0 and e_v≥0 (leaves are positive); S=e0+Σ_v e_v≤k by the equality of base costs. A forest specialization with all e_v≥1 and sum S=k is always a valid expression of cost at most 3k+d, with exactly one unit correction per vertex; e0=0 means no outer multiplication.

The polynomial expansion has at most 2^d monomials and leading term 3^S. It follows that S≥k−O_d(1) for any band value. If S<k and every e_v≥M, where (2^d−1)3^(−M)<2, then V_F<3·3^S≤3^k, impossible. Thus S<k forces at least one coordinate e_v<M. For each of the boundedly many S, these exceptional tuples number O_d(k^(d−1)). Tuples with some e_v=0 are also of that order. Therefore the band differs from the union of unit forest values with S=k, all e_v≥1, by at most O_d(k^(d−1)) values. This is a symmetric-difference estimate; the unit forest union itself is contained in the band.

### 1.2 Generic numerical reconstruction from antichain gaps
For a rooted forest F with positive vertex exponents e_v, let w_v=Σ_{u descendant of v, including v} e_u. The leading exponent of V_F is k. Its expansion has one term for each ancestor-closed vertex set I, at exponent e0+Σ_{v∈I}e_v. The complement of I is a disjoint union of full descendant subtrees rooted at an antichain. Consequently the gaps from the leading exponent are precisely

    S_F(w)={Σ_{v∈A}w_v : A an antichain of F},

including the empty sum 0. The map e↦w is triangular unimodular (recover e_v=w_v−Σ_children w_u). Define generic tuples by excluding every relation Σ_v a_v w_v=0 with a_v∈{−2,−1,0,1,2}, not all zero. Each forbidden relation defines a proper hyperplane in the d free coordinates e_v, with e0=k−Σe. Their union contains O_d(k^(d−1)) tuples. For a generic tuple all antichain sums are distinct and there is no ternary carry, so the actual digit support recovers S_F(w).

**Reconstruction algorithm.** From the positive gap set S=S_F(w)\{0}, recover the weights w_v as those elements not expressible as a sum of two positive members of S. A singleton cannot be such a sum by nonresonance; a larger antichain sum can be split into two nonempty antichains. For distinct recovered weights a,b, a+b is in S if and only if their vertices are incomparable: the reverse implication uses the same nonresonance condition to exclude accidental equality with another antichain sum. In a comparable pair the larger weight is the ancestor, since all vertex exponents are strictly positive. This recovers the ancestor partial order, hence the forest by taking its cover relations. Then recover e_v by the triangular difference formula and e0=k−Σe. Thus a generic value uniquely determines its weighted forest up to relabelling. Non-generic tuples are not claimed to be identifiable; they contribute only to the error term.

### 1.3 Counting and proof of (1)
Attach all forest roots to vertex 0, obtaining a tree on the labelled vertex set {0,1,...,d} rooted at the prescribed 0. Cayley's formula gives (d+1)^(d−1) such trees. For each one the number of tuples e_v≥1, e0≥0, e0+Σe_v=k is binomial(k,d). The generic tuples have all weights distinct. Numerical reconstruction therefore gives exactly d! labelled preimages per generic value across this labelled catalogue, with no stabilizers. Removing O_d(k^(d−1)) exceptional tuples and adding the lower-dimensional template values proves (1).

The first coefficients (d=1,2,3,4,5) are 1, 3/4, 4/9, 125/576, 9/100. In particular the leading term for d=2 is not merely the chain contribution k²/2; independent unit corrections account for another k²/4. For d=3 the four unlabeled shapes have contributions 1/6 (chain), 1/6 (chain plus singleton), 1/12 (one root with two children), and 1/36 (three singleton roots). The sum is 4/9.

Previous root-count bounds imply P_d(k)=c_d k^d+O_d(k^(d−1)) for nontrivial product roots. For additive roots, A_d(k)=c_(d−1)k^(d−1)+O_d(k^(d−2)) when d≥2 (take c_0=1 for the separate eventual A_1(k)=1 result below). Likewise almost all band values have exact complexity 3k+d since the smaller budget band has only O(k^(d−1)) elements.

## 2. Residue coefficients and valuation geometry
Fix m=3^v q, gcd(q,3)=1. Set p=ord_q(3), with p=1 when q=1, and fix k≡ℓ mod p. Let H_d(k;r,m) be N_d restricted to n≡r mod m. For each labelled forest F and vector t∈(Z/pZ)^d set t0≡ℓ−Σt_v mod p. Evaluate its unit-forest expression modulo q at these exponents; denote the resulting class R(F,t;ℓ). Define M_{d,m,r,ℓ} to be the number of these labelled pairs with R=r mod q, and put it equal to zero if r≠0 mod 3^v. Then

    H_d(k;r,m) = [M_{d,m,r,ℓ}/(p^d(d!)²)] k^d + O_{d,m}(k^(d−1)).  (2)

Proof: discard e0<v, only O(k^(d−1)) tuples. The remaining integers are divisible by 3^v; their residue modulo q depends only on the exponent classes. Each fixed vector t corresponds to k^d/(p^d d!)+O(k^(d−1)) compositions: select the smallest positive representative for each e_v, then the remaining nonnegative multiples of p satisfy a single simplex inequality. The residue of e0 is automatic. Divide labelled multiplicity by d! using generic reconstruction. The exceptional and lower-dimensional contributions are already bounded. Summing (2) over residues recovers (1). This is an explicit finite algorithm for the leading coefficients of every residue and phase, not a uniform-distribution assumption.

Example d=2,m=2: even leading coefficient 1/4, odd 1/2. The two-independent-root shape is always even, while the chain has three unit terms and is odd. At d=3,m=2: even 13/36, odd 1/12. Modulo 5 at d=2,k≡0 mod4 the five coefficients (r=0,...,4) are 13/64,11/64,1/8,1/8,1/8. These follow by finite enumeration in forests.py. Modulo a power of 3, the entire leading coefficient lies in residue zero; other classes are lower dimensional.

**Valuation law.** For any fixed 0≤t≤1, among N_d(k) values the proportion with v_3(n)≥tk converges to (1−t)^d. In fact for generic forests the least digit exponent is e0, because the internal forest value is 1 mod3 when all e_v≥1. Counting tuples with e0≥ceil(tk) gives binomial(k−ceil(tk),d) with the usual zero convention. The O(k^(d−1)) exceptional and lower-degree values do not affect the limit. Thus v_3(n)/k converges in distribution to the Beta(1,d) law. In particular almost every member has a growing removable exterior ternary power (in the sense of a representation at the band budget, not a claim that every such value is stable).

A refinement: for fixed integer j≥0 and d≥2, #{n in band:v_3(n)=j}=d c_d k^(d−1)+O_{d,j}(k^(d−2)). Fix e0=j, count compositions of k−j into d positive parts, and divide labelled preimages by d!. A nonzero homogeneous relation on e restricts this positive-sum hyperplane by one further dimension unless proportional to the sum functional, in which case it has no solutions. Lower-degree and bounded-coordinate exceptions must have outer exponent e0≤j and total exponent sum k+O(1); their count is now O(k^(d−2)). The same argument handles any top template with a zero coordinate or S<k. This is stronger than the earlier fixed-height/valuation order upper bound, which had no explicit coefficient.

## 3. Exact bounded-defect dynamic programming, no template generation
For integer D≥0 let

    B_L(D)={n≥1:C(n)≤L and n³≥3^(L−D)}.

For negative L−D use 3^0 as the threshold on n³, which is equivalent for positive integers. Put T_L=ceil cube root(3^max(0,L−D)). Let S_i be the unrestricted set reachable with at most i ones. For all L≥1, form the following sets:

    A_L={2,3 that are ≥T_L and ≤L}
        ∪ {x+y≥T_L : 1≤i≤min(D+1,L−1), x∈S_i,
                         y∈B_(L−i)(D), x≤y},
    P_L={xy≥T_L : 1≤i≤L/2, x∈B_i(D), y∈B_(L−i)(D), x,y>1},
    B_L=A_L∪P_L∪{1 if T_L=1}.

These are exact, including the two separate root types. The recurrence stores only bounded-defect bands and the finitely many unrestricted small sets S_i with i≤D+1. It does NOT assume that arbitrary interval truncation commutes with addition or multiplication.

Proof: any positive product at budget L can be split into assigned positive child budgets i,j summing to L, padding the allowed budgets if its construction is shorter. By growth y≤3^(j/3), so xy≥3^((L−D)/3) implies x≥3^((i−D)/3), and similarly for y. Unit multiplication can be omitted for unrestricted values and is not a nontrivial product root. For an additive split x≤y, assign x its actual complexity i and the remaining budget L−i to y. The inequalities x+y≤2y≤2·3^((L−i)/3) force i≤D+3 log_3 2<D+2. For i≥2, 1+x/y≤2<3^(i/3); for i=1, x=1 and y≥3 implies 1+1/y≤4/3<3^(1/3). Hence in all these cases y≥(x+y)/3^(i/3)≥3^((L−i−D)/3). The exceptions y≤2 when i=1 give n=2 or 3, inserted explicitly. Conversely every listed expression is a legitimate construction with the stated budget and threshold. Induction on L proves exactness. The code sorts the retained band values and uses binary search for product and addition threshold pruning, with exact arbitrary-precision integer arithmetic.

Fixed D complexity: the good-cover degree bound yields |B_L(D)|=O_D((1+L)^D) by the same exponent strip as before; this does not require rationality of the endpoint 3^((L−D)/3). The D=0 band is at most one integer. Naive all-pairs recursion to budget B uses O_D(B^(2D+2)) candidate pair operations, up to sorting and logarithmic/big-integer costs, and O_D(B^(D+1)) stored integers of O(B) bits. The dependence on D is not polynomial uniformly in D; no direct solution of the dyadic target follows.

### 3.1 Second-band experiments and a lower-order conjecture
The unit forest contribution at d=2 can be counted exactly. The chain values 3^j(1+3^a(1+3^b)) with a,b≥1,j+a+b=k yield binomial(k,2) different integers, identifiable by the three distinct ternary digits. The independent-root values 3^j(1+3^a)(1+3^b) yield floor(k²/4) different integers: unordered pairs a,b≥1 with a+b≤k. If a=b the central digit is 2; otherwise there are four distinct unit digits. This proves injectivity up to swapping and disjointness from the chain values. Thus the exact unit-forest union size is binomial(k,2)+floor(k²/4). The remaining count is O(k) by (1) and its proof.

The exact band DP computed N_2(k) for every 1≤k≤60 (budgets through 182) and N_3(k) for every 1≤k≤29 (budgets through 90). The second-band data satisfy, for EVERY 10≤k≤60,

    N_2(k) = floor((3k²+94k)/4)−73
           = binomial(k,2)+floor(k²/4)+24k−73.                 (3, conjecture beyond tested range)

The k=9 result is 198 rather than the formula's 199. This is strong evidence for an eventual period-two law with an affine residual, not a proof of the onset or the linear coefficient 24. Unlike the leading coefficient 3/4, the latter is not yet theoretically established. The previously proved quasipolynomial theorem guarantees some period and onset but cannot justify extrapolating these data. At k=60, exact N_2=4037,A_2=63,P_2=3974. At k=29, exact N_3=55822,A_3=1239,P_3=54631. Root-specific sets may overlap; never subtract A from N to infer P without proving disjointness.

## 4. Exact affine-ray descent: compute the eventual complexity offset
This section gives actual offsets rather than just the previously proved eventual constancy/periodicity of affine rays. Let A≥1,b≥0 be fixed integers and C_st(A)=lim_{k→∞}(C(A3^k)−3k), which exists since this integer sequence is nonincreasing and bounded below by growth. In particular C_st(1)=0. Then

    C(A3^k+b)=3k+g_A(b) for all sufficiently large k,           (4)

where the coefficients are determined recursively:

    g_A(0)=C_st(A),
    g_A(b)=min { C(x)+g_A(b−x) : 1≤x≤b;
                 C(a)−3s+g_(A/u)(b/a) : a>1,a|b,
                         a=3^s u,gcd(u,3)=1,u|A }            (5)

for b>0. The second set is optional if empty. This is finite by induction on b; for general A it uses stable complexities of divisors of A as boundary data. For A=1 no stable-complexity oracle is required. Because a can only be a power of 3, the recurrence simplifies to

    g(0)=0,
    g(b)=min( min_{1≤x≤b}(C(x)+g(b−x)), g(b/3) if 3|b ).

The costs C(x) of bounded constants are computable by ordinary exact DP. Higher powers of 3 need not be tested separately. The resulting g(b) can also be viewed as the minimum total complexity of a finite additive decomposition b=Σ x_i3^(t_i), with the ternary shifts uncharged. The upper construction is a Horner traversal from the high term 3^k down to the intercept's positions. This coin-type description follows directly by expanding the two recurrence moves. For instance g(1)=1,g(2)=2,g(3)=1,g(5)=3,g(6)=2,g(8)=4,g(26)=6,g(27)=1. These describe eventual complexity, not necessarily the first few k.

### 4.1 Why both factors cannot grow in an optimal affine ray
The fixed upper construction gives C(A3^k+b)≤3k+constant; hence every optimal child in a product root has bounded ordinary defect, since defects add exactly for products and are nonnegative. A standard consequence of a fixed good cover is bounded ternary digit mass: expand the finitely many polynomial coefficient tokens, and carrying can only reduce their number. For b>0 and k>v_3(b), v_3(A3^k+b)=v_3(b), so both factors have bounded ternary valuation. Suppose along an unbounded subsequence x,y→∞ with xy=A3^k+b. Their highest digit exponents h_x,h_y→∞, and h_x+h_y=k+O(1) by comparing each number with its leading ternary power. In the raw product token expansion, a token occurs at position h_x+v_3(y). This tends to infinity and is below k by a quantity tending to infinity. There are boundedly many total tokens (product of the bounded child digit masses). Carrying moves each input token's contribution upward through a tree of bounded depth: every triple merge reduces token count by two. Hence that token must end in a canonical digit within a bounded upward distance. But A3^k+b has no digits in the central gap between the bounded intercept positions and the high block at k. Contradiction. Therefore every infinite family of optimal product roots has a subsequence on which one factor is a fixed integer a>1 (equivalently the smaller factor is uniformly bounded eventually). This is not a claim that affine integers have no large factors arithmetically; it concerns bounded-defect expression costs.

### 4.2 Proof of (4)–(5)
Prove simultaneously for every A by induction on b. The case b=0 is the stable-complexity boundary. For b>0, every candidate in (5) yields a legitimate upper construction for large k using the induction hypothesis; the product uses A3^k+b=a[(A/u)3^(k−s)+b/a]. If the eventual lower bound failed infinitely often, take optimal roots on that subsequence. At an additive root with smaller summand x, the defect identity gives C(x)+δ(y)≤constant+3 log_3 2, so x is bounded. Pass to a fixed x. Then y=A3^k+(b−x) has bounded defect. The earlier affine-ray rigidity lemma (or the elementary long ternary complement of a fixed negative intercept and bounded digit mass) rules out x>b. Thus x≤b and induction gives the first family of costs in (5), contradicting failure. At a product root, §4.1 gives a fixed factor a on a subsequence; its cofactor (A/a)3^k+b/a has bounded defect. Affine-ray rigidity forces A/a to be a terminating ternary rational and b/a a nonnegative integer: to recall, normalized bounded-digit numbers have a subsequential limit that is a finite sum of powers of 3, then integrality forces the intercept to be integral, while a negative intercept forces unbounded borrow chains. Writing a=3^s u with gcd(u,3)=1 gives u|A and a|b. Now induction gives the second family of offsets, again a contradiction. This exhausts the roots. All thresholds are finite, but no explicit onset is claimed from this proof. It strengthens the earlier affine-ray result even where the sparse-digit chamber theorem already proves period one, because (5) evaluates the offset without enumerating a good cover for the ray.

For b=1, this yields g_A(1)=C_st(A)+1, consistent with established stability/self-similarity results. Related literature: Altman and Arias de Reyna, *Integer complexity: Stability and self-similarity*, arXiv:2111.00671. We make no priority claim over the published literature.

## 5. Improved additive-layer relation
For sufficiently large k (depending on fixed d), every additive root in the N_d band has smaller summand x with C(x)≤d. Indeed §3 or the defect identity bounds x by a fixed finite set, and if C(x)≥d+1 then y≤3^(k−1/3), too small for y+x≥3^k. A fixed number below 3^k, i.e. 3^k−j with j≥1 fixed, cannot have bounded defect by the ternary complement argument. Thus the unit-root contribution is EXACTLY 1+N_(d−1)'s value set eventually (where notation means adding 1 to each value, not adding 1 to the count). For any x≥2 with C(x−1)≤C(x)−1, the entire x-root contribution is already in that set: n−1=(x−1)+y has allowed budget 3k+d−1, and n−1≥3^k except for the excluded negative-intercept boundary. For C(x)≤4, x≤4 and all such predecessors are cheap. The first possible obstruction is x=6 of cost 5, whose predecessor has cost 5. For d=5 it requires C(y)≤3k and y≥3^k−6, which eventually forces y=3^k. But g(5)=3 gives C(3^k+5)≤3k+3 (in fact the explicit construction 3(3^(k−1)+1)+2 suffices). Hence x=6 adds no new value beyond the unit branch for d=5 either. All other x of cost≤5 have cheap predecessors (C(5)=5).

Therefore A_d(k)=N_(d−1)(k) eventually for 1≤d≤5, and for d≥6

    A_d(k)=N_(d−1)(k)+O_d(k^(d−5)).

The error bound follows because all new roots have smaller summand cost at least 5; count the boundedly many resulting y-windows using the prior polynomial strip estimate. The more refined generic forest argument can lower this error further: for the unique cost-5 obstruction x=6 and d≥6, almost all y at cost≤3k+d−5 and y≥3^k−6 have a unit forest representation with an outer factor 3 (by §1, with bounded offset negative-boundary values absent eventually). Write y=3z with C(z)≤3k+d−8. Then y+5=3(z+1)+2 costs ≤3k+d−2, in the unit-root budget. The exceptional y are O_d(k^(d−6)), and all x of cost ≥6 contribute at most this order. Thus the strengthened general error is O_d(k^(d−6)) for d≥6. In particular the prior additive leading coefficient is verified independently of numerical counts.

## 6. Verification, scope and next tasks
The accompanying band.py computes exact sets, with root flags recovered from separate sets. verify.py compared 110 full window/root set triples against independent untruncated DP at 1..22 leaves and D=0..4, plus all 65 earlier C++ count rows through 36 leaves. It checked the two disjoint degree-two forest families at k=2..80. forests.py reconstructed all labelled forests of degrees 1..5 under explicit nonresonant assignments, 1+3+16+125+1296=1441 examples, and enumerated sample residue coefficients. Exact finite integer DP through 3^8+60 compared the predicted eventual affine-ray coefficients at b=0..60 for k=4..8: 41/61 already match at k=8, and the 20 remaining finite values were cheaper than the eventual prediction. These are not counterexamples to (4), and no onset is inferred from the checks. The algorithm and tests use arbitrary-precision integers. Previous C++ counts are packaged as comparison data. No historical large certificate was replayed in this continuation.

Next: prove the affine residual 24k−73 in (3) by enumerating/canonicalizing the degree-one and zero template exceptions (and degenerate degree-two families); calculate residue-specific lower-order coefficients; use the exact local-window DP where a divisor-DAG subproblem has bounded defect. The exponential rank barrier for the full dyadic endpoint still applies; the fixed-D methods and Cayley coefficient theorem do not resolve it. The useful new interface is exact local windows plus computable ray offsets, not unbounded top-rank escalation.

## References and source map
- Harry Altman, *Integer Complexity: Representing Numbers of Bounded Defect*, TCS 652 (2016), 64–85, https://arxiv.org/abs/1603.06122, Theorem 4.9 and Propositions 3.14, 3.23, 3.24 (good cover, tree monomials and cost). The tree formalism is imported; the generic numerical reconstruction and thin-shell coefficient are the deductions here.
- Harry Altman and Juan Arias de Reyna, *Integer complexity: Stability and self-similarity*, https://arxiv.org/abs/2111.00671 (related stability results).
- Prior Drive notes: Ranked-residue-window-counting-2026-12-13.md (1hudhR3Nq7jJxq2Zu0fwKw6WXV-VIYLUl); Ranked-residue-affine-spectrum-and-rank-barrier-2026-12-13.md; sparse-digit-chambers-and-cube-rigidity-2026-12-13.md (1r4VT1NTypZcML8dwHpx2ECuD94GAvT7F). Prior results on finite templates, bounded digit mass, canonical digit code, affine-ray rigidity, and quasipolynomial counts are used, not relabelled as new.

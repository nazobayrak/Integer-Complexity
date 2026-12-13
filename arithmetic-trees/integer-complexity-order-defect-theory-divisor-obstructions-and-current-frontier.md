# Integer complexity: order–defect theory and the divisor frontier

Research synthesis and proof audit | 12 December 2026 | Working manuscript

1. Executive research position

The objective is to understand structural constraints on optimal positive arithmetic expressions, with the pure-power conjecture C(2^k)=2k and mixed-power conjecture C(2^a3^b)=2a+3b as test problems. This manuscript integrates the order–defect counting argument, divisor-lattice inequalities, analytic case work, and the most recent recorded certificate results. It is not a proof of either unbounded conjecture or a claim of publication priority.

Current frontier: the recorded extension through k=140 reports a completed replay, so the first possible pure-power failure is k=141, conditional on the established certificate chain. The latest DAG v14 checkpoint reports 273≤C(2^141)≤282 (inherited whole-exponent bound), C₊(Q)≥271 for Q=(2^141−1)/7, and C×(2^141−1)≥277 after merging earlier and newly replayed labels. Thus the unit exterior costs at least 278, still short of 282. The general theoretical results below do not depend on these finite computations.

Sources: Extension through k = 140; DAG v14 research update; order–defect theorem audit; analytic case work I and II. The full historical computational chain was not independently rerun for this synthesis.

2. Foundations: complexity, defect and optimal divisors

Let C(n) be the least number of literal ones in a formula using addition and multiplication; C(1)=1. No shared-subexpression discount is allowed. Use c(1)=0 only for an omitted multiplicative unit, and c(n)=C(n) for n>1. Let h(n)=log₂ n, κ=3/log₂3, ε=2−κ≈0.1072107, and δ(n)=C(n)−κh(n). The growth bound δ(n)≥0 follows from integer-break maximal growth.

For an optimal product n=∏Fᵢ with Fᵢ>1, each grouped subproduct F_I=∏ᵢ∈I Fᵢ is optimal: regroup by associativity and replace any nonoptimal subproduct. Therefore δ(F_I)=Σᵢ∈I δ(Fᵢ). In particular, the optimal-divisor relation a≼b means a|b and c(b)=c(a)+c(b/a); its intervals and chains encode cost-preserving factorizations.

A least pure counterexample N=2^k with saving e≥1 has an additive optimal root, since any nontrivial product has smaller dyadic factors. A dominant-product normalization N=A+B, B=∏Fᵢ, follows when a sufficiently small additive-width bound forces the largest flattened summand to be a product. This is distinct from an arbitrary expression for N.

3. Uniform correction-forest theorem

3.1 Exact charge decomposition

Fix an integer T≥6. In an optimal expression retain both children of a multiplication, retain the larger child Y of each addition d+Y>T with d≤Y, and stop at retained values t≤T. The exact defect identity is

δ(F)=Σᵢ [C(dᵢ)−3 log₃(1+dᵢ/Yᵢ)] + Σⱼ δ(tⱼ).

Every recorded correction has charge at least γ_T=1−3log₃(1+1/T)>0. If d=1 then Y≥T; if d=2 then Y≥T−1 and the charge is ≥1 for T≥6; otherwise C(d)≥3 and d≤Y gives a charge ≥3−3log₃2>1. Hence a defect ceiling D implies q≤D/γ_T and Σ C(dᵢ)≤D+3q log₃2.

The zero-defect stops are exactly powers 3^j with j≥1, since n³=3^{C(n)}. Among the remaining finitely many stops t≤T, let α_T be their minimum positive defect. At most D/α_T positive-defect stops occur. All zero-defect stops can be aggregated into powers of three in their multiplicative regions.

3.2 Uniform forest enumeration

Collapse maximal retained multiplicative regions. Each correction vertex i carries a discarded value dᵢ, a bounded-resource coefficient Bᵢ and a ternary exponent vᵢ; its value is Vᵢ=dᵢ+Bᵢ3^{vᵢ}∏_{j child of i}Vⱼ. The external region has F=B₀3^{v₀}∏_{i root}Vᵢ. Empty products are one. The shape may be treated as a plane forest with q correction vertices and one virtual external root.

The number of shapes is at most 4^{q+1}. With m positive-defect stops, ordered region assignments are bounded by binom(m+q,q)≤2^{m+q}, and stop labels by T^m. The total correction cost M is O_T(D); ordered positive cost lists have at most 2^{⌊M⌋+1} possibilities, and the correction values for a list (cᵢ) have at most ∏3^{cᵢ/3}≤3^{M/3} choices. Summing over q,m proves that the number of coefficient-labelled forest shapes is at most exp(K_T(D+1)), uniformly in D.

This is the essential uniformity improvement over simply invoking finiteness for fixed defect. All remaining unbounded parameters are q regional ternary exponents and one external exponent. For h(F)≤H, each internal exponent is at most H. If F is odd and d=ord_F(2)≤2X, then F|2^d−1; LTE gives v₃(F)=0 for odd d and v₃(F)≤1+v₃(d) otherwise. Thus v₀ has O(1+ln X) possibilities. If gcd(F,6)=1, v₀=0.

Uniform counting theorem. For X≥2, H≥1 and D≥0, the number of odd F>1 with δ(F)≤D, h(F)≤H and ord_F(2)≤2X is at most O_T(1+ln X) exp(K_T(D+1))(1+H)^{D/γ_T}. For integers coprime to six, the analogous height-defect count omits the logarithmic factor.

4. Sparse exceptional orders and simultaneous Mersenne divisors

Fix 0<η<1. Call F bad if δ(F)ln(2+h(F))<(1−η)ln ord_F(2). For X≤d≤2X, d≤F<2^d implies log₂X≤h(F)≤2X. On each dyadic height bin H/2<h≤H, bad integers have δ≤D_H=(1−η)ln(2X)/ln(2+H/2). Uniformly D_H=O(ln X/ln ln X) and ln(1+H)/ln(2+H/2)=1+O(1/ln ln X).

For any 0<ρ<η, choose a fixed cutoff T sufficiently large that (1−η)/γ_T<1−η+ρ/2. The logarithm of the count in each bin is then ≤(1−η+ρ/2+o(1))ln X, and there are O(ln X) bins. Consequently

# {bad F : X≤ord_F(2)≤2X}=O_{η,ρ}(X^{1−η+ρ}).

This counts integers, not only distinct orders. If E denotes the set of bad orders, dyadic summation gives Σ_{d∈E,d≥Y}1/d=O_{η,ρ}(Y^{−η+ρ}). The number of k≤X divisible by any such order is at most Σ⌊X/d⌋. Hence except for a proportion O(Y^{−η+ρ}), every divisor F>1 of 2^k−1 whose order is at least Y obeys

C(F)≥3log₃ F+(1−η)ln ord_F(2)/ln(2+h(F)).

A threshold Y(X)→∞ produces density one on initial intervals. A nondecreasing intrinsic threshold g(k)→∞ gives the same result by ignoring k<√X and using g(√X). A fixed threshold only bounds exceptional upper density; it need not give density zero. No density-one theorem is a finite certificate at k=141.

4.1 Prime indices

If p is prime, every nontrivial divisor of 2^p−1 has order p. The bad-prime count through X is O(X^{1−η+ρ})=o(π(X)), so the bound is simultaneous for a density-one set of primes. A divisor with δ(F)≤D must satisfy h(F)≥p^{(1−η)/D}−2 for fixed D>0. In a product partition of 2^p−1, the number of such factors is O(p^{1−(1−η)/D}); for D<1−η no such factors exist eventually. The bound is relative to primes, not an assertion about every prime.

5. Mixed relation lattices

For gcd(F,6)=1, let Λ_F={(u,v)∈ℤ²:2^u3^v≡1 mod F}. The exact sequence 0→Λ_F→ℤ²→⟨2,3⟩_F→0 identifies J(F)=[ℤ²:Λ_F] with the size of the generated subgroup. Define ℓ(F) as the minimum u+v of a nonzero relation with u,v≥0. Then ℓ≤ord_F(2)≤J≤F and F<3^ℓ, by applying the divisibility condition to a shortest relation.

The same dyadic-height argument applies to the mixed-bad condition δ(F)ln(2+h(F))<(1−η)lnℓ(F), with v₀=0 and h≤2Xlog₂3 when X≤ℓ≤2X. It gives O_{η,ρ}(X^{1−η+ρ}) mixed-bad integers per dyadic relation interval, and Σ_{mixed-bad F,ℓ≥Y}1/J(F)=O(Y^{−η+ρ}).

A triangular basis (r,0),(t,s) for Λ_F satisfies rs=J(F). For each second coordinate in [1,X] divisible by s there are at most X/r+1 first coordinates in its prescribed residue class. Thus |Λ_F∩[1,X]²|≤X²/J+2X+1. Every F>1 dividing 2^a3^b−1 for 1≤a,b≤X has ℓ≤2X. Summing the lattice-point bound over mixed-bad integers yields

# exceptional pairs = O_{η,ρ}(X²Y^{−η+ρ}+X^{2−η+ρ}).

For growing thresholds this proves the mixed simultaneous relation–defect inequality on a density-one subset of the exponent plane. It is box density, not uniformity along a fixed ray or row. The same proof works with a rectangle [1,A]×[1,B] and error O((A+B+1)(A+B)^{1−η+ρ}); divide by AB to determine when this error vanishes. This rectangular version is a direct corollary, useful for investigating anisotropic regimes.

6. Optimal partition constraints and their limitation

For a unit-exterior saving construction 2^k=1+∏Fᵢ, optimality gives total defect B_k=εk−e−1−3log₃(1−2^{−k}). For mixed N=2^a3^b, replace εk by εa and 2^{−k} by N^{−1}. All eligible group cuts have Σᵢ∈Iδ(Fᵢ)≥w(I), where w(I)=(1−η)ln o(F_I)/ln(2+h(F_I)), or use ℓ in the mixed case.

Fractional packing: maximize Σ_I λ_Iw(I) subject to λ_I≥0 and Σ_{I∋i}λ_I≤1 for each atom. By LP duality this equals min Σᵢxᵢ over xᵢ≥0 with Σᵢ∈I xᵢ≥w(I). A packing exceeding B_k excludes the partition. The dual captures exactly the strength of the selected inequalities and nonnegativity, not integer feasibility or actual formula realizability.

If all atoms are eligible and pairwise coprime, ord(F_I)=lcmᵢ∈I ord(Fᵢ), so w(I)≤Σᵢ∈I w({i}); singleton cuts suffice. At prime indices the same holds even without coprimality, because all orders equal p. Repeated prime powers and eligibility changes can still make groups useful.

6.1 Fundamental sublinear obstruction

For every eligible group, ord(F_I)≤F_I and h(F_I)≥log₂Y. Thus w(I)≤[(1−η)ln2/ln(2+log₂Y)]h(F_I). Binary height is additive on all products; fractional capacity implies Σ_I λ_I h(F_I)≤Σᵢh(Fᵢ). Therefore the optimized high-order packing L satisfies

L≤[(1−η)ln2/ln(2+log₂Y)] k = o(k) as Y→∞.

This is a rigorous limitation of the present price function, not simply a missing proof: it cannot force a linear defect penalty in pure powers, even with overlapping cuts. The corresponding mixed upper bound uses a+b log₂3 in place of k. It is sublinear in a when a and b are comparable, but does not exclude the regime b≫a. A stronger obstruction must charge regional arithmetic structure, combine independent defect floors, or use additional nonadditive information.

7. Connections to the structural theory

The correction forest is a common representation for defect counting, inverse ternary carrying, and local additive charge. In the structural complexity framework, c defines a filtration of the multiplicative monoid algebra; its associated graded product is nonzero precisely on cost-preserving products. This provides the algebraic setting for simultaneous group cuts. The previous structural overview also develops optimal-divisor complexes, stability under multiplying by three, and bounded-defect algebras; those broader claims are retained as separate research directions rather than all being independently audited here.

A complementary descent method uses affine cuts meeting each expanded monomial once, with carrier weights given by multiplicative sibling products. Selecting carriers yields positive prunings, and the repair lemma says that a modification to 2^m−D saving b leaves in a least counterexample of saving e must satisfy C₀(D)≥b+e−2(k−m), where C₀(0)=0. This connects local context replication, central gaps, and arithmetic repair costs. Exact halving is not universally available; the example 64=1+3·3·7 with 7=1+2·3 has no Boolean pruning to 32. Thus the repair problem, rather than unconditional halving, is the sound target.

Inverse-carry certificates constrain each positive digit token to lie within a bounded number of carries of a target digit. The recent DAG implementation uses such constraints for parametric low-defect templates, with explicit proof checks. These can complement order–defect counting: the former addresses individual regional parameters while the latter bounds the prevalence of cheap divisor architectures.

8. Current finite frontier and analytic cases

The previously recorded k=141 screen retained 38 possible small exterior values for a one-leaf saving. They are survivors of that particular screen, not 38 actual formulas or counterexamples. The subsequent DAG v14 update improves the unit branch; it does not establish that all remaining exteriors were eliminated.

Set Q=(2^141−1)/7=398227592830903984670280683440149312606793. The analytic case-work notes consider a hypothetical additive construction of Q with at most 269 leaves. They report the growth exclusion of smaller summands ≥13, structural exclusions of 5–12, and an analytic exclusion of 4 via the two-large-atom configuration of Q−4. The proof uses 23|Q−4 and the fact that 2 and 3 are quadratic residues modulo 23 but −1 and −2 are not. The notes leave the 1,2,3 cases open at that analytic budget; the fourth-summand exclusion relies on prior low-defect classifications. These detailed modular derivations are linked below rather than independently re-proved in this synthesis.

For Q−3 at budget 266, the smaller-power anchor gives 2^140=11+7(Q−3)/2 and C((Q−3)/2)≥266. Hence any even displayed factor E must have c(E/2)≥C(E). The case-work note further excludes four large additive atoms, leaving at most three, with a unique even atom and an optional small factor 5. This is conditional on the reported anchor and earlier small-defect lemmas.

The newer DAG v14 computational result supersedes the earlier numerical goal C₊(Q)≥270: it reports independently replayed root-specific bounds ≥270 and ≥271, the latter using the inherited verified factorization of Q−1 and the defect-13/4 catalogue. The unit branch has 202 unordered nontrivial prime partitions. After 59 checked label upgrades, all partitions have lower price ≥277, and exactly one remains below 278: 7·Q with labels 6+271. The next local target is C₊(Q)≥272; that would raise the unit product threshold only to 278, still below the required 281.

Keep the evidence levels distinct: a finite certificate is conditional on its catalogue and replay prerequisites; an analytic exclusion applies only within its specified budget and structural assumptions; a density-one theorem gives an asymptotic restriction, not a finite exclusion. No new complexity enumeration is undertaken in this synthesis.

9. Amplification and research priorities

If C(2^{k₀})≤2k₀−e, then C(2^k)≤2k−e⌊k/k₀⌋ for every k≥k₀ by multiplying copies and a canonical dyadic remainder. Thus infinitely many unbounded equality exponents would prove the entire pure conjecture. Mixed failure at (a₀,b₀) similarly propagates to the upper quadrant. This explains why density-one equality would suffice, but density-one divisor restrictions do not suffice.

Priority A — Regional obstruction: relate orders of divisors to individual correction vertices, their discarded costs and the ternary exponents. A mere reweighting of the present global order price cannot overcome the sublinear upper bound. A plausible target is an amortized arithmetic charge linear in binary exponent or in destroyed carrier mass; it is open.

Priority B — Analytic finite cases: continue the Q−3 one-, two- and three-atom classifications and analyze Q−2 and Q−1 independently, at explicitly stated budgets. Revisit these at the stronger budget 271 rather than extrapolating exclusions proved at 269. The numerical target C₊(Q)≥272 and eventual unit-root threshold remain distinct.

Priority C — Mixed anisotropic regimes: use the rectangular lattice count and compare the order penalty with εa when b is much larger than a. Prove a relation-length or region-count lower bound for all eligible partitions, not only individual factors. A density-one statement in boxes alone is insufficient for particular thin regions.

Priority D — Audit: preserve reproducible certificates and exact root semantics; verify all lower labels independently of the search heuristic. Keep theorem proofs, experimental observations, conditional deductions, and conjectural next steps separate.

10. Research references and provenance

Published background: Integer Complexity: Representing Numbers of Bounded Defect (arXiv:1603.06122); Integer complexity: Stability and self-similarity (arXiv:2111.00671). The direct uniform forest proof in this manuscript uses the classical growth bound and does not need the published covering theorem. The arithmetic order application has not been checked for publication priority.

Internal source map: order–defect theorem audit; Extension through k = 140; DAG v14 research update; k141 low-defect closure; analytic case work I; analytic case work II; structural integer complexity overview; central gaps and carrier mass. Existing project notes and archives remain unchanged.

11. Continuation: quantitative hidden ternary valuation and stability

The companion manuscript Asymptotic complexity and ternary digit rigidity, §5, establishes an absolute K with s₃(n)≤K·2^{δ(n)}. The following deductions use that proved inequality as a premise; its elementary proof is given there. No new numerical search is used. Define κ=3/log₂3, ε=2−κ as above.

11.1 Hidden valuation at an additive atom

Theorem. There is an absolute M such that, in every optimal formula for n>1, if t is the number of value-three atoms obtained by flattening its outer product, then v₃(n)−t≤M(2^{δ(n)}−1). Here an atom means a displayed additive-root factor, not necessarily an irreducible in the optimal divisor order. Remove redundant unit factors before flattening.

Proof. For an optimal additive-root F=A+B, 1≤A≤B, write D=δ(F), j=v₃(F). The defect identity implies C(A)≤D+κ and δ(B)≤D+κ−1. If A<3^j, the lowest j ternary digits of B represent 3^j−A, whose digit sum is 2j−s₃(A−1), with s₃(0)=0. Hence 2j≤K·2^{D+κ−1}+s₃(A−1). Also A≤3^{(D+κ)/3}; thus s₃(A−1)≤2(D+κ)/3+2. If A≥3^j, simply use j≤log₃ A≤(D+κ)/3. Consequently j≤(K/2)2^{D+κ−1}+(D+κ)/3+1.

Every non-three optimal additive-root atom has δ≥ε. For completeness, the gap follows by induction: products add defect; at sums n≥4, the case A=1 gives an increment ≥1−3log₃(4/3)=2ε, and A≥2 gives increment ≥2−κ=ε over the larger child. Values 1,2,3 are direct. Therefore the previous upper bound is ≤M(2^D−1) for some absolute M, since D≥ε. The only zero-defect additive-root atom is three. At optimal products valuations and defects add. For nonnegative D_i, Σ(2^{D_i}−1)≤2^{ΣD_i}−1 by expanding the product of 1+(2^{D_i}−1). Summing gives the claimed theorem.

Corollary. If v₃(n)>M(2^{δ(n)}−1), every optimal formula (after product flattening) contains a canonical three. Removing it proves C(n)=C(n/3)+3 for n/3>1. In fact the number of exposed threes is at least v₃(n)−M(2^{δ(n)}−1). The exceptional case n=3 itself is handled by omitting the unit multiplicative quotient.

11.2 Universal stability bound

For a ternary-free m>1 define C_st(m)=min_{j≥0}(C(3^jm)−3j), δ_st(m)=C_st(m)−3log₃m and let j_*(m) be the least attaining index. The minimum exists because the sequence is nonincreasing, integer-valued and bounded below. If j_*>0 and an optimal formula at j_* contained an exposed three, deleting it would attain the minimum at j_*−1. Thus the hidden valuation theorem proves

j_*(m)≤M(2^{δ_st(m)}−1)≤M(2^{δ(m)}−1).

More generally every strict drop of C(3^j m)−3j must occur at j≤M(2^{δ(3^j m)}−1). This is a uniform bound in the post-drop defect. It applies to arbitrary ternary-free cores, regardless of prime support or their numerical magnitude. The absolute constant is effective in principle from the cited digit inequality but was not evaluated here.

11.3 Mixed-power counterexample region

For a≥1, canonical upper pricing gives δ(2^a3^b)≤εa. Thus C(2^a3^b)=C(2^a3^{b−1})+3 whenever b>M(2^{εa}−1). This improves the previously recorded sufficient growth class 2^{O(a log(a+2))} to O(2^{εa}) with ε≈0.1072107. It does not prove that stable binary complexity is canonical.

If for fixed a the first ternary exponent with saving at least e>0 is b₀>0, an optimal tree there has no exposed three, by minimality in b. Therefore b₀≤M(2^{εa−e}−1). The same inequality is automatic if b₀=0, because δ≥0. This bounds where a mixed failure of a specified saving can first arise. Above the threshold, savings may persist via exposed threes; it would be incorrect to claim equality there solely from stabilization.

12. Affine-ray transfer of the mixed order–defect theorem

The earlier mixed density-one theorem was a box-density statement, insufficient by itself for any fixed ray. Here is an independent ray transfer using the same exceptional counting theorem. Fix η,ρ with 0<ρ<η<1 and c=η−ρ. Let B denote the set of mixed-bad F, gcd(F,6)=1, defined in §5. Then #{F∈B:ℓ(F)≤Z}=O(Z^{1−c}) and Σ_{F∈B,ℓ(F)≥Y}1/ℓ(F)=O(Y^{−c}) by dyadic summation.

Take nonnegative integral offsets (a₀,b₀) and a nonzero nonnegative integral direction (u,v). Write S=a₀+b₀, L=u+v>0, and examine (a,b)=(a₀+un,b₀+vn) for 1≤n≤X. Only divisors F coprime to six are considered; when both endpoint exponents are positive this includes every divisor.

For any F occurring on the ray, set t_F=ord_F(2^u3^v). The occurrence condition is (2^u3^v)^n≡2^{−a₀}3^{−b₀} mod F. It is either unsolvable or is one residue class modulo t_F. A positive representative n₀≤t_F gives a nonzero nonnegative lattice relation (a₀+un₀,b₀+vn₀), so ℓ(F)≤S+Lt_F. If ℓ≥Y>2S then t_F≥ℓ/(2L). Every such F occurring for n≤X also has ℓ≤S+LX.

Union bound. Each F contributes at most X/t_F+1 occurrences. Summing over mixed-bad integers with Y≤ℓ≤S+LX gives

# exceptional n≤X = O_{η,ρ}(LX Y^{−c} + (S+LX)^{1−c}).

For fixed offset and direction, any growing threshold Y(X)→∞ makes the exceptional fraction vanish. As before, a nondecreasing intrinsic threshold g(n)→∞ works by omitting n<√X and using g(√X). Thus on every fixed nonnegative affine ray, for a relative density-one set of parameters n, all sufficiently high-relation-length divisors simultaneously obey δ(F)≥(1−η)lnℓ(F)/ln(2+h(F)). This is stronger in scope than box density, not a uniform statement for every parameter.

For a homogeneous ray S=0, occurrences require t_F|n. The additive +1 error can be dropped by using floor(X/t_F)≤X/t_F; ℓ≤Lt_F also follows directly. The exceptional fraction is O(LY^{−c}), even for variable L under this bound. In particular the argument applies to powers of six along (u,v)=(1,1) and any fixed translated row or column with positive endpoints. It does not establish equality on those rays.

13. Revised research targets

The hidden-valuation theorem separates exposed ternary mass from the bounded-defect core, and the ray theorem removes a quantifier obstacle in applying the simultaneous divisor obstruction to asymptotic rays. Neither supplies the missing linear binary-defect charge. Next targets: bound hidden binary valuation by an analogous invariant sensitive to ternary carrying; quantify K and M independently; and test whether regional relation lengths plus the exact ternary-core reduction can constrain asymptotic binary savings. Literature priority for the new deductions remains unverified.

14. Binary valuation: sharp defect threshold and classification

Unlike the ternary direction, there is no bound on numerical binary valuation in terms of defect alone, even after excluding exposed canonical twos. This section establishes the exact asymptotic threshold for unbounded binary valuation at bounded ordinary or stable defect. It uses only elementary complexity bounds, congruences and optimal product flattening.

14.1 A sharp infinite family

Put d₅=5−3log₃5, d₇=6−3log₃7, θ=1+d₅=6−3log₃5≈1.60508 and ε=2−3log₃2. C(5)=5 and C(7)=6 by integer-break growth and matching constructions. The displayed formula F_v=1+5·3^v gives δ(F_v)≤θ−3log₃(1+1/(5·3^v))<θ. For j≥3, the powers of 3 modulo 2^j form the subgroup of units congruent to 1 or 3 modulo 8: containment is immediate, and LTE gives order 2^{j−2}, equal to the size of that subgroup. Since −5⁻¹≡3 mod8, a unique residue class v modulo 2^{j−2} solves 5·3^v+1≡0 mod 2^j. At the next precision exactly one of its two lifts is a solution. Thus exact valuations j occur for arbitrarily large v, for each j≥3. Binary valuation is unbounded on a fixed bounded-defect family.

14.2 Odd-atom gap

Lemma. For an odd integer Y>1, if δ(Y)<min(d₇,2d₅), then Y=3^v or 5·3^v, with canonical complexity in either case.

Proof. Flatten an optimal formula into additive-root atoms. Every atom is odd. Any such atom G≥7 has defect ≥d₇. In its optimal sum A+B=G, A≤B, if A=1 then B is even and ≥6, so δ(B)≥ε and δ(G)≥ε+1−3log₃(7/6)=d₇. If A=2 then B≥5, and δ(G)≥2−3log₃(7/5)>d₇. If A≥3 then C(A)≥3 and δ(G)≥3−3log₃2>d₇. The only smaller odd atoms are 3 and 5, with defects zero and d₅. Since defects add, at most one 5 and no atom ≥7 is allowed. The displayed optimum therefore has the claimed form and cost.

14.3 Classification at the threshold

Theorem. If n>1, δ(n)≤θ and v₂(n)≥76, then n=3^t(1+5·3^v) for some integers t≥0 and v≥1. Every optimal formula, after removing redundant units and flattening its outer product, consists of one non-three additive-root atom 1+5·3^v and t canonical threes. Moreover C(n)=3t+3v+6.

Proof. Every non-three atom has defect ≥ε. Since θ<16ε, there are at most 15 such atoms. If each had binary valuation at most 5, then v₂(n)≤75. Hence one atom F has v₂(F)≥6 and F≥64. Write its optimal sum F=A+B with A≤B. Since δ(F)≤θ, C(A)≤θ+3log₃2<4, hence A≤3. If A≥2 then δ(F)≥2−3log₃(64/61)>θ, impossible. Therefore F=1+Y with Y odd and Y≥63.

Write τ=3log₃(64/63). Then δ(Y)≤d₅+τ<min(d₇,2d₅). The odd-atom lemma gives Y=3^v or 5·3^v. The first is impossible since v₂(3^v+1)≤2 (reduce mod8). The second yields F=1+5·3^v and exact additive cost 6+3v. Its defect is θ−3log₃(1+1/(5·3^v))≥θ−τ. Since τ<ε, there cannot be a second positive-defect atom. All remaining atoms are canonical threes. This proves the classification. The constants used here are simple strict logarithmic inequalities; 76 is a sufficient, not optimized, valuation threshold.

Conversely, for any n=3^t(1+5·3^v) with v₂(n)≥76, the displayed formula supplies δ(n)<θ; the classification applied to an optimum forces the same ternary-free atom and same ternary multiplier, since 1+5·3^v is coprime to 3. Thus the displayed cost is exact for every such v and t. In particular the family is already ternary-stable at these valuations.

Corollary (sharp threshold). Let m(j)=inf{δ(n):v₂(n)≥j}. For j≥76 either δ(n)>θ or the classification applies and n has its unique nonternary atom F≥2^j. Consequently θ−3log₃(2^j/(2^j−1))≤m(j)≤θ. Hence lim_{j→∞}m(j)=θ. The same result holds with stable defect: multiply by a sufficiently large power of three to attain it, which preserves binary valuation. The low-defect family also has no exposed twos at high valuation; its optimal nonternary atom has odd summands, so its robust binary valuation is one under the project's earlier robustness recurrence. This distinguishes the ternary theorem from its false binary analogue even in the robust sense.

Smooth corollary. No 2^a3^b with a≥76 has defect ≤θ. Otherwise the classification forces 2^a=1+5·3^v. Modulo 5 gives 4|a; factoring 2^a−1=(2^{a/2}−1)(2^{a/2}+1)=5·3^v gives coprime odd factors, both greater than 5. One is coprime to 3 and therefore divides 5, a contradiction. This is a uniform but constant defect floor, not the linear floor needed for the conjecture.

15. Uniform valuation sieve for arbitrary defect

A bound depending only on defect fails for binary valuation, but high valuation imposes sparsity in the free ternary exponent of a correction forest. The following theorem works without a smooth endpoint or a known prime factorization.

Fix T≥6, use γ_T and K_T from §3, put κ=3log₃2, and take D≥0, H≥1. Let Q=⌊D/γ_T⌋ and U=⌊(D+κ)/κ⌋. For j>max(log₂T,U+2), consider the integers F admitting an optimal additive-root expression, δ(F)≤D, log₂ F≤H, and 2^j|F. If Q=0 the set is empty. Otherwise its cardinality is at most

exp(O_T(D+1)) (1+H)^{Q−1} (1+H·2^{U+2−j}).

Proof. Since F≥2^j>T, the correction forest starts at the additive root, with no external multiplier. The root has F=d+R3^v, where R=B_root∏child V_child is independent of its own regional exponent v. Here C(d)≤D+κ, so v₂(d)≤log₂d≤(D+κ)/κ and is at most U. Freeze the forest labels and all other regional exponents, of which there are q−1. If j>v₂(d) and 2^j|F, necessarily v₂(R)=v₂(d)=u. Otherwise the valuation of their sum is the smaller valuation. Dividing by 2^u, both coefficients are odd and the condition is a single congruence 3^v≡−(d/2^u)(R/2^u)⁻¹ mod 2^{j−u}. If soluble it is exactly one residue class modulo 2^{j−u−2}, by LTE. For 0≤v≤H, at most 1+H·2^{u+2−j} exponents work. The other exponent tuples number at most (1+H)^{q−1}; summing the exponential-in-D forest count and using q≤Q proves the theorem. Counting parameter tuples overcounts values and is valid for an upper bound; it is not a claim of equidistribution of distinct low-defect integers.

For fixed T,D and j≥log₂H+U+2, this gives O_{T,D}((1+H)^{Q−1}) rather than the original degree-Q bound. At fixed labels and frozen exponents the upper relative frequency in a root exponent interval of length H is at most 2^{U+2−j}+O(1/H). Thus high binary precision eliminates one free dimension once it reaches the logarithmic scale. It cannot eliminate all solutions because the family in §14 realizes arbitrarily high precision.

Prime extension. For a fixed odd prime p≠3, replace U by U_p=⌊(D+κ)/(3log₃p)⌋, use the root equality v_p(R)=v_p(d)=u, and write r=ord_p(3), e=v_p(3^r−1). LTE gives ord_{p^m}(3)=r p^{max(0,m−e)}. For j>max(log_p T,U_p+e), the same proof gives exp(O_T(D+1))(1+H)^{Q−1}(1+H p^{U_p+e−j}), with the harmless factor 1/r dropped. These are uniform arithmetic incidence bounds for one additive atom. They do not yet constrain all correlations between nested correction vertices.

16. Consequence for the global research program

The new sharp threshold shows why a binary hidden-valuation theorem cannot mirror ternary stabilization. Any future binary bound must use an extra resource, such as logarithmic height, cofactor, smoothness or the distribution of ternary parameters. The valuation sieve identifies a specific mechanism: one root exponent must satisfy a periodic condition of exponentially large modulus. The next problem is to couple these periodic conditions across nested forest vertices and to bound the cofactor when binary valuation is a substantial fraction of height. No unbounded conjecture or additional finite exponent is certified. The proofs are elementary; no expression-tree or complexity-table computation was performed, and publication priority is not established.

17. Local defect thresholds and prime interactions

This section generalizes the sharp binary threshold of §14 to any finite set of primes excluding 3. It also establishes exponential convergence to the limiting threshold. All arguments are symbolic; no complexity table or factorization search is used.

17.1 Finite congruence data for simultaneous lifting

Let P be a finite nonempty set of primes p≠3. For odd p put r_p=ord_p(3), e_p=v_p(3^{r_p}−1); for p=2 put r₂=2,e₂=3. For m≥e_p, LTE gives ord_{p^m}(3)=r_p p^{m−e_p}. The subgroup generated by 3 modulo p^m is exactly the inverse image of the subgroup generated by 3 modulo p^{e_p}, since the two groups have the same size r_p p^{m−e_p}.

Set E_p=e_p+max(0,max_{q∈P,q≠p}v_p(r_q)−v_p(r_p)), with empty maxima treated as zero before taking the outer maximum. Put M_P=∏_{p∈P}p^{E_p}. For all m_p≥E_p the pairwise gcds of the orders ord_{p^{m_p}}(3) equal the corresponding gcds at m_p=E_p. Indeed only the p-primary part of the p-order can grow, and at E_p it already dominates the p-primary parts of every other prime's order. For a compatible collection of p-adic unit targets, simultaneous power-of-three congruences at all higher precisions are therefore soluble iff their reductions modulo M_P are soluble. Proof: each local target lifts by the subgroup inverse-image identity, yielding an exponent class modulo the local order; its reduction agrees with the lower-precision class. The generalized CRT requires agreement modulo each pairwise gcd, which is unchanged. The resulting joint congruence class has arbitrarily large nonnegative representatives.

17.2 Additive local threshold

For d,y positive integers, with 3∤y, call (d,y) P-compatible if for each p∈P, v_p(d)=v_p(y)=u_p, and the congruences 3^v≡−(d/p^{u_p})(y/p^{u_p})⁻¹ mod p^{E_p} are simultaneously soluble in v. Write δ_st(y)=inf_{s≥0}δ(3^s y), allowing δ_st(1)=0. Define A(P)=inf_{P-compatible (d,y)}[C(d)+δ_st(y)]. This infimum is finite: choose y=1 and d=M_P−1. It is at least one.

Theorem. Let δ₊(n)=C₊(n)−3log₃n, where C₊ requires an additive root. Then lim_{j→∞} inf{δ₊(n): p^j|n for all p∈P}=A(P). Moreover, for bounded δ₊≤D and sufficiently large j, δ₊(n)≥A(P)−O_{D,P}(2^{−j}).

Upper bound: fix a compatible pair (d,y) and choose v arbitrarily large in the joint solution class at precisions j−u_p (use greater precision if needed). Then F=d+y3^v is divisible by all p^j. Choose v large enough that δ(y3^v)=δ_st(y). The displayed additive construction gives δ₊(F)≤C(d)+δ_st(y)−3log₃(1+d/(y3^v))≤C(d)+δ_st(y). Taking the infimum proves the upper bound at every j.

Lower bound: choose an optimal additive-root expression F=d+B, d≤B, with δ₊≤D. Put κ=3log₃2. Its exact charge identity gives C(d)≤D+κ, hence d≤3^{(D+κ)/3}. Write B=3^v y with 3∤y. For j sufficiently large compared with this bound and E_p, p^j|F forces v_p(d)=v_p(y)=u_p and the congruences at precision j−u_p. Thus (d,y) is P-compatible. Since δ(B)≥δ_st(y), the charge identity gives δ₊(F)≥A(P)−3log₃(1+d/B). As F≥2^j and B≥F/2, the last term is O_{D,P}(2^{−j}). Bounded near-minimizers suffice for taking the limit because of the finite upper bound. This proves the theorem.

17.3 Global local threshold: partition principle

Define m_P(j)=inf{δ(n):n>1, p^j|n for all p∈P}. This is nondecreasing and has a finite upper bound by §17.2. Let Θ(P)=lim_j m_P(j). Then the exact variational formula is

Θ(P)=min_{π partition of P} Σ_{S∈π} A(S).

Proof of upper bound: for each block S use the additive-root upper-bound construction with simultaneous precision j and defect arbitrarily close to A(S); multiply the resulting numbers. Ordinary complexity is subadditive at products, so the defect of the product is at most the sum of its displayed defects. Minimize over partitions.

Proof of lower bound: take a bounded-defect near-minimizer n, with δ(n)≤D for a fixed D>Θ(P). Flatten an optimal product into additive-root atoms. There are at most N=max(1,⌊D/ε⌋) non-three atoms, using the defect gap ε=2−3log₃2. For each p∈P select an atom attaining at least j/N p-adic valuation; threes contribute none. Group primes by their chosen atom to form a partition π. Each selected atom has defect at least A(S)−O_{D,P}(2^{−j/N}), by §17.2 with precision ⌈j/N⌉; unselected atoms have nonnegative defect. Add across the optimal product. This gives the lower bound and, after taking near-minimizers, the quantitative estimate Θ(P)−O_{D,P}(2^{−j/N})≤m_P(j)≤Θ(P) for sufficiently large j.

The same infima and limits hold with stable defect instead of ordinary defect: multiplying any n by a sufficiently large power of 3 attains its stable defect and leaves all valuations at primes in P unchanged. The partition minimum is a genuine interaction law, not an assumption that prime costs are additive. A block means that its assigned primes achieve large precision in the same additive atom; different blocks use different atoms.

17.4 Exact example: primes 5 and 7

For p=5 and 7, the orders of 3 are 4 and 6 respectively, with e₅=e₇=1. Each singleton additive threshold equals one: choose d=y=1 and a power of 3 congruent to −1, then lift. For the joint block, d=y=1 would require v≡2 mod4 and v≡3 mod6, impossible by parity. Any compatible pair with cost below 1+ε would have d=1 and δ_st(y)<ε, hence y=1 by the defect gap and ternary-free normalization. Therefore A({5,7})≥1+ε.

Conversely, choose d=1,y=2. The equations 3^v≡−2⁻¹ mod5 and mod7 become v≡3 mod4 and v≡1 mod6, compatible (v=7 is one solution). Since δ_st(2)=ε, lifting gives A({5,7})≤1+ε. The partition principle now yields Θ({5,7})=1+ε=3−3log₃2, strictly between the individual threshold 1 and the sum 2. The family 1+2·3^v realizes arbitrarily high joint divisibility at this limiting defect. This example demonstrates a nontrivial interaction even in the limiting regime.

18. Simultaneous valuation constraints on nested correction forests

Fix cutoff T, defect ceiling D and height H. In a coefficient-labelled correction forest from §3, let q be its number of correction vertices. At every vertex i write V_i=d_i+R_i3^{v_i}, where R_i is determined by descendants and the fixed region coefficient. Let U_p=⌊(D+κ)/(3log₃p)⌋; the total charge ledger bounds C(d_i)≤D+κ, hence v_p(d_i)≤U_p. Mark s distinct vertices, and for each marked vertex i prescribe a nonempty finite set P_i of primes other than 3 with thresholds j_{ip}>U_p+e_p. Require p^{j_{ip}}|V_i.

Theorem. The number of regional exponent assignments 0≤v_i≤H satisfying all marked constraints is at most

(1+H)^{q−s} ∏_{i marked}(1+H∏_{p∈P_i}p^{U_p+e_p−j_{ip}}).

Proof. Choose parameters in postorder, descendants before ancestors. At a marked vertex all R_i data are fixed. If v_p(R_i) differs from v_p(d_i), the desired high precision is impossible. Otherwise division by the common power gives a congruence on 3^{v_i}, whose exponent solution set, if nonempty, is a single class modulo ord_{p^{j_{ip}−u_p}}(3). Intersecting these exponent classes gives either no solution or one residue class modulo their lcm. The lcm is divisible by ∏_{p∈P_i}p^{j_{ip}−U_p−e_p}, since the relevant p-powers for different p are coprime. Thus at most the displayed number of choices remain at vertex i. Multiply the conditional bounds over the postorder traversal, including unmarked vertices with at most 1+H choices. No statistical independence of nested nodes is assumed.

Consequently each marked vertex for which ∏p^{j_{ip}−U_p−e_p}≥H removes one dimension from the count: its factor is at most 2. For a fixed forest with s such vertices, the exponent-tuple count is ≤2^s(1+H)^{q−s}. Summing over coefficient-labelled forests and a fixed number of marked vertices incurs only exp(O_{T,P}(D+1)) overhead for a fixed finite prime set P, by the previous forest count and at most 2^q choices of marked vertices (or (2^{|P|})^q for prime assignments). An external ternary exponent, when allowed, contributes its separate factor; the stated inequality counts regional exponents only.

Shielding lemma. Two adjacent correction vertices cannot both carry precision >U_p for the same prime p≠3: if a child has valuation >U_p, the parent's retained product R_i3^{v_i} does too, whereas the discarded correction d_i has valuation ≤U_p. Their sum therefore has exactly v_p(d_i)≤U_p. Thus high-precision vertices for a fixed prime form an independent set in the correction-forest adjacency graph. This does not rule out high vertices separated by one or more low vertices.

19. Implications and limits

Local defect thresholds quantify the bounded-defect cost of arbitrary divisibility, but they impose only constant penalties per fixed prime set, not a linear binary-exponent bound. The simultaneous sieve removes parameters when sufficiently many distinct vertices have high precision, and shielding limits how such vertices can be adjacent. The remaining obstacle is to prove that a hypothetical smooth saving construction must have enough independent expensive arithmetic constraints, rather than concentrating very high valuations at a few exceptional atoms. The variational infima A(P) are not generally evaluated, and no publication novelty, additional finite exponent certificate or conjecture resolution is asserted.

20. Finite residue minimization and effective local thresholds

The earlier variational description of A(P) involved an infimum over all positive integers. We now replace this by a finite minimum using exponent compression. This is an existence theorem and a finite reduction, not an executed search.

20.1 Compression theorem

Let M≥2 be coprime to 3 and R=ord_M(3). For every D≥0 and every n with δ(n)≤D, there is a positive integer n′≡n mod M with δ(n′)≤δ(n) and C(n′)≤L(D,R), where, using cutoff T=6, γ=1−3log₃(7/6), κ=3log₃2 and ε=2−κ, we may take Q=⌊D/γ⌋ and

L(D,R)=ceil(D+κQ+6D/ε+3R(Q+1)).

Proof. Start with an optimal correction forest as in §3. The total cost of discarded corrections is at most D+κq; the at most D/ε positive-defect stopped factors have cost at most 6 each. Group all zero-defect stops (powers of 3) into regional exponents v_i, including the external region, so the displayed cost is c+3Σv_i with c≤D+κq+6D/ε. The forest expression defines a polynomial f(x₀,…,x_q) with nonnegative integer coefficients and degree at most one in each variable, since each regional power appears once and the formula has no sharing. It is evaluated at x_i=3^{v_i}. Replace each zero exponent by zero and each positive exponent by its representative in {1,…,R} modulo R. This does not increase any exponent, preserves the value modulo M, and preserves the presence of every nonempty original factor. The resulting forest is a legal positive formula (empty multiplicative factors are omitted).

The displayed defect is c−3log₃[f(3^{v_i})/∏3^{v_i}]. Each normalized monomial is a positive constant times a product of inverse variables, so decreasing exponents can only increase the normalized polynomial and cannot increase displayed defect. The new formula may be nonoptimal, which only decreases actual defect further. Its leaf cost is ≤c+3R(q+1)≤L(D,R). This proves the theorem, including pure powers of three and n=1 (the latter is retained with literal cost one).

Corollary. Each residue class modulo M has an attained minimum ordinary defect at a bounded positive representative. Choose any positive representative n₀≤M and a certified upper defect ceiling D≥δ(n₀). All possible improvements can be compressed into C≤L(D,R), hence n≤3^{L(D,R)/3}. This is a uniform finite search domain for all classes if D is chosen using a common upper complexity bound on [1,M]. For example the elementary binary construction supplies such a ceiling. The finite minimum does not assert the smallest representative is the minimizer.

20.2 Effective attainment of the local threshold

Use E_p and M_P from §17. Choose a positive integer D₀≥C(M_P−1), an upper bound for A(P) using d=M_P−1,y=1. Put U_p=⌊D₀/(3log₃p)⌋ and M=∏_{p∈P}p^{E_p+U_p}; let R=ord_M(3). Then A(P) equals the finite minimum of C(d)+δ(B) over positive d,B with C(d)≤D₀, C(B)≤L(D₀,R), and d+3^v B≡0 mod M for some 0≤v<R.

Proof. Any such pair has v_p(d)≤U_p, so the congruence forces v_p(B)=v_p(d). After dividing their common p-power it certifies the finite compatibility conditions of §17.1; stripping all powers of three from B changes only the exponent class. Therefore C(d)+δ(B)≥A(P). Conversely, take any compatible (d,y) with C(d)+δ_st(y)≤D₀ (a nonempty sublevel set because of the explicit upper construction). Choose B=3^s y attaining stable defect, with B>1 if y=1. Compatibility provides the required congruence modulo M, by lifting local conditions; subtract s from the original exponent class. Apply compression to B at defect ceiling D₀. The new B′ has the same residue and no larger defect, and C(B′)≤L. Thus every competing cost in the sublevel set can be matched or improved in the finite domain. Taking infima proves equality, including attainment. Values above D₀ cannot lower the infimum.

Consequently A(P) and Θ(P) are effective finite optimization invariants, with exact minima, and the prior partition theorem gives an explicit reduction to finitely many residue-defect minimizations. The bound may be extremely large. Exact arithmetic comparison of two costs c−3log₃x can be made by comparing rational powers, equivalently 3^c/x³. No claim of practical computation or new evaluated large thresholds is made.

21. The first local-defect rungs

Put c₀=1−3log₃(5/4). Then 3ε<c₀<4ε. If a ternary-free y has stable defect below c₀, it is necessarily y=2^r with 0≤r≤3, and δ_st(y)=rε. Proof: take a stable optimal representative 3^s y (a positive power of three when y=1). Every optimal additive-root atom F≥5 has defect at least c₀: a unit smaller summand yields that bound, a smaller summand 2 gives at least 2−3log₃(5/3)>c₀, and a smaller summand ≥3 gives at least 3−κ. Thus the flattened product consists only of 2,3,4; their costs are canonical. The defect budget bounds the binary exponent as stated.

For a nonempty prime set P, if A(P)<1+c₀, then the minimizing discarded d must be 1, and the preceding classification of the stable core forces y=2^r with r∈{0,1,2,3}. Conversely every compatible such pair realizes the corresponding threshold upper bound. Therefore A(P)=1+rε for the least r in this range such that −2^{−r} belongs to the simultaneous subgroup of powers of 3 at the fixed precision M_P, provided all p∈P are coprime to 2^r. If none works, A(P)≥1+c₀. Since a partition with two or more blocks costs at least 2, the same classification holds for Θ(P) below 1+c₀.

Exact criterion at threshold one. For a prime set of odd primes excluding 3, A(P)=Θ(P)=1 iff all ord_p(3) are even and have the same positive 2-adic valuation. Indeed the simultaneous equations 3^v=−1 require v≡ord_p(3)/2 mod ord_p(3). For any pair these exponent classes agree modulo the gcd of the two orders exactly when their orders have equal 2-adic valuation: all odd common factors divide both halves, and the 2-primary compatibility is exactly equality of valuations. Odd-prime lifting preserves the valuation of the order, so this is sufficient at every precision. Necessity follows from attainment, the defect gap, and d=y=1. Including 2 always excludes threshold one because −1 is not a power of 3 mod 8.

Two more exact singleton examples follow without enumerating formula trees. For p=11, ord₁₁(3)=5 and e₁₁=1; −1 does not belong to the subgroup, but −2⁻¹≡5≡3³ mod11. Thus Θ({11})=1+ε. For p=13, ord₁₃(3)=3 and e₁₃=1. Neither −1 nor −2⁻¹≡6 belongs to {1,3,9}, but −4⁻¹≡3 does. Thus Θ({13})=1+2ε. These are limiting thresholds rather than finite valuation complexity equalities.

22. Unbounded joint thresholds and cyclotomic growth

Let P_m be the prime support of 3^m−1 (which never contains 3). Use the sharp digit theorem s₃(n)≤K2^{δ(n)} established in the companion manuscript and used in §11. For every positive multiple n of 3^m−1, s₃(n)≥2m. To prove this, view its ternary digits as tokens of weight 3^j; reduce positions modulo m, preserving residue and token count. Whenever a cyclic position contains at least three tokens, replace three by one at the next cyclic position. Each operation decreases token count by two and never leaves zero tokens. Termination yields digits in {0,1,2} at positions 0,…,m−1, giving a positive multiple of 3^m−1 of size at most 3^m−1. It must equal that modulus, with all digits two. Thus the initial token count was at least 2m.

For sufficiently large j, the constraints p^j|n for every p∈P_m imply 3^m−1|n. The digit theorem now gives

Θ(P_m)≥log₂(2m/K).

Theorem (sharp scale). For t≥1 let P_t be the prime support of 3^{2^t}−1 (this use of subscript t refers to the dyadic family). The sets are nested because the moduli divide one another. Then

t+1−log₂K ≤ Θ(P_t) ≤ t−1+θ,  where θ=6−3log₃5.

Proof of upper bound. Factor 3^{2^t}−1=2∏_{i=0}^{t−1}(3^{2^i}+1). The i=0 factor is 4, and all later factors have odd prime divisors. Every odd prime divisor of 3^{2^i}+1 has order 2^{i+1} for base 3: the order divides 2^{i+1} but does not divide 2^i. Such primes lie in disjoint groups indexed by i=1,…,t−1. Within each group the criterion of §21 gives threshold one. The prime 2 contributes θ by §14. The partition theorem (or multiplication of the group constructions) gives the upper bound. The lower bound is the cyclic digit theorem with m=2^t. Therefore Θ(P_t)=t+O(1), with asymptotic coefficient exactly one.

In particular the supremum of Θ(P) over finite sets of primes excluding 3 is infinite. This is a family of unbounded joint defect obstructions, not a linear lower bound for pure powers of two: their endpoint support stays {2}. The result depends on the earlier universal digit-sum bound for its sharp lower coefficient. The upper bound, attainment theorem, and first-rung classifications are elementary independently of that bound. No new computation or publication novelty check was performed.

23. Research direction

The next problem is to derive comparably growing arithmetic constraints from the interior of an optimal smooth-endpoint correction forest, where the endpoint itself has fixed prime support. The local threshold and residue compression theories now give exact finite invariants for any specified joint congruence obstruction; the missing link is to force growing families of such constraints in hypothetical saving constructions. The existing sublinear order-packing obstruction still applies, and no unrestricted power conjecture is resolved.

24. Private-prime rigidity and sharper threshold convergence

Fix a finite nonempty set P of primes excluding 3. Write Θ=Θ(P), ε=2−3log₃2, and let precision demands j_p be positive integers. Define m_P(j⃗)=inf{δ(n):n>1, p^{j_p}|n for every p∈P}. This extends the diagonal function m_P(j) of §17. The earlier partition theorem and compression/attainment result are used below. All new arguments are analytic.

24.1 Private-prime theorem

Theorem. There exist J=J(P), j₀ and η₀>0 such that if min_p j_p≥j₀ and δ(n)≤Θ+η₀ with the required divisibilities, every non-three additive-root atom in every flattened optimal expression has a private prime p∈P: its valuation at p is at least J, and every other atom has valuation strictly below J. In particular the number s of non-three atoms is ≤|P|.

Proof. Put D=Θ+1 and N=max(1,⌊D/ε⌋). The defect gap and optimal product additivity bound the number of non-three atoms by N. By the additive threshold theorem (§17.2), for every nonempty S⊆P an additive-root atom with δ≤D and valuations ≥J at all primes of S satisfies δ(F)≥A(S)−ε/(4|P|) once J is sufficiently large. The same J can ensure the finite compatibility condition for the smaller summand and ternary-free larger-summand core. Take the maximum over the finitely many S.

Make a bipartite incidence graph between P and the non-three atoms F_i, placing an edge if v_p(F_i)≥J. Each p has an incident atom for j_p>N(J−1), since v_p(n)=Σ_i v_p(F_i) and the three atoms contribute zero. Suppose an atom has no private prime. Every p then has an incident atom other than that atom. Assign every p to one such other atom; the nonempty assigned sets form a partition π of P. Summing the local lower bounds over chosen atoms gives at least Σ_{S∈π}A(S)−ε/4≥Θ−ε/4. The omitted atom contributes ≥ε, so δ(n)≥Θ+3ε/4, a contradiction if η₀≤ε/4. Hence every atom has a private prime. Different atoms have different private primes. This proves the theorem, including the claim for every optimal tree.

24.2 Anisotropic exponential convergence

For each atom F_i choose one private prime p_i. Since all other s−1 atoms have valuations ≤J−1 at p_i, we have v_{p_i}(F_i)≥j_{p_i}−(s−1)(J−1). In particular F_i≥p_i^{j_{p_i}−(s−1)(J−1)}. This recovers the full demanded precision up to a fixed additive loss, rather than the j/N precision from the original partition proof.

Write F_i=d_i+B_i with 1≤d_i≤B_i and put B_i=y_i3^{v_i}, 3∤y_i. Let κ=3log₃2. The defect identity bounds C(d_i)≤D+κ and d_i≤3^{(D+κ)/3}. Define E_i=3log₃(1+d_i/B_i). Since B_i≥F_i/2, E_i≤6d_i/(F_i ln3). Consequently E=Σ_i E_i≤K_P Σ_{p∈P}p^{−j_p}, for a fixed finite K_P, using the distinct private primes and the preceding lower size bounds.

Assign each p to a high-precision atom, necessarily assigning the private prime of each atom to that atom; the result is a partition (S_i). Each (d_i,y_i) is S_i-compatible by the choice of J. Thus C(d_i)+δ(B_i)≥A(S_i), and the exact defect identity yields δ(n)≥Θ−E. This holds for near-threshold n; numbers with δ(n)>Θ+η₀ satisfy the lower bound trivially. The earlier compatible-pair constructions give m_P(j⃗)≤Θ (in fact strictly below Θ). Taking the infimum proves

0<Θ(P)−m_P(j⃗)≤K_P Σ_{p∈P}p^{−j_p}  (min_p j_p sufficiently large).

For equal demands j_p=j this is O_P(p_min^{−j}), where p_min=min P. In particular it improves O_P(2^{−j/N}) to O_P(2^{−j}) when 2∈P, and is stronger for all-odd P. The strict inequality follows by choosing an attained minimizing partition and compatible pairs, then choosing large stable exponents with all assigned divisibilities: every unit or nonunit correction has strictly positive E_i. The product has displayed defect <Θ. The infimum at finite precision is attained by the compression theorem of §20, or by the well-order argument below.

25. Near-threshold normal form and a fixed ternary core

25.1 Well-ordering directly from forests

The realized ordinary defect set is well ordered in its usual real order. For completeness, if there were a strictly decreasing sequence, its defects would be bounded above by D. The uniform forest count gives finitely many coefficient-labelled forests, including their fixed displayed costs c. Pass to an infinite subsequence of the same forest f, c. Each defect is c−3log₃(f(3^{v⃗})/3^{Σv_i}), nondecreasing in every parameter v_i by multilinearity and nonnegative coefficients. Any infinite sequence of vectors in a fixed finite-dimensional nonnegative integer lattice has an infinite coordinatewise nondecreasing subsequence: apply the one-dimensional fact (a bounded sequence repeats a value infinitely often, or an unbounded sequence has an increasing subsequence) successively to each coordinate. This contradicts strict decrease. It follows that every nonempty subset of realized defects has a least element, since absence of one permits recursively choosing a decreasing sequence.

The stable defect set is contained in the ordinary defect set, with δ_st(1)=0 realized at 3. Finite sums of stable defects and nonnegative integers form well-ordered sets when the number of summands is bounded: extract successive nondecreasing subsequences of the summands from any supposed strictly decreasing sum sequence. Equivalently any well-ordered subset of the reals has the infinite nondecreasing subsequence property by selecting successive tail minima. This proof uses the uniform forest description rather than a new assumption about the defect spectrum. Well-ordering itself is established in the integer-complexity literature; novelty is not claimed for it.

25.2 Gap above the threshold

Let W be the well-ordered set of sums of at most |P| terms C(d)+δ_st(y) with d,y≥1 and 3∤y. The set includes Θ because the additive minima and the partition minimum are attained. There exists g_P>0 such that W∩(Θ,Θ+g_P)=∅; if no larger element exists take any positive g_P. Choose η>0 smaller than η₀, g_P/4 and 1/4. Increase j₀ so K_PΣp^{−j_p}<min(g_P/4,1/4) whenever all demands exceed j₀.

Theorem. For such demands and any n with the required divisibilities and δ(n)≤Θ+η, every flattened optimal formula has, apart from canonical threes, a finite binomial-product form with an optimal prime partition. Specifically, assign high primes to atoms as above, obtaining partition π=(S_i). Put L=Σ_i[C(d_i)+δ_st(y_i)]∈W. By compatibility L≥Σ_i A(S_i)≥Θ. Each I_i=δ(B_i)−δ_st(y_i) is a nonnegative integer, including the case y_i=1. Thus δ(n)=L+Σ_i I_i−E. By the private-prime theorem and the error bound, L+Σ I_i≤Θ+η+E<Θ+min(g_P,1). This forces L=Θ and every I_i=0. Hence π minimizes the partition cost, every pair attains A(S_i), and every larger child is already ternary-stable.

In particular δ(n)=Θ−Σ_i E_i<Θ. There are no integers with the required sufficiently high divisibilities and defect in the entire interval [Θ,Θ+η]. The interval is a one-sided high-precision defect gap; it does not say that the unrestricted defect spectrum has a gap at Θ.

25.3 Unique cores and finite optimal templates

For each nonempty S⊆P write the attained A(S)=L_S−3log₃ y_S, with integer L_S and 3∤y_S. These two values are unique: equality of two such representations implies (y_S/y′_S)^3=3^{L_S−L′_S}, and unique prime factorization with both integers coprime to 3 forces equality of both. Thus all minimizing compatible pairs have the same ternary-free larger-child core y_S, and C(d)=L_S−C_st(y_S). There are only finitely many such d, by classical growth. Use C_st(1)=0 with the representative 3^v for v≥1.

The normal form is therefore n=3^t∏_{S∈π}(d_S+y_S3^{v_S}), where π is an optimal partition, each d_S is in a finite list of minimizing compatible corrections, and each exponent v_S has reached stabilization of y_S. In every flattened optimum C(n)=3(t+Σ_S v_S)+Σ_S L_S. The free parameters are only these ternary exponents. The finite lists are theoretical; they are not enumerated here.

Furthermore, for all optimal partitions the product Y_P=∏_{S∈π}y_S and the sum L_P=Σ_{S∈π}L_S are the SAME, since Θ=L_P−3log₃Y_P and all cores are coprime to 3. Thus, putting m=t+Σ v_S, every high-precision near-minimizer has C(n)=L_P+3m and

n/(Y_P3^m)=3^{E/3}=1+O_P(Σ_{p∈P}p^{−j_p}), with n>Y_P3^m.

This identifies a single asymptotic ternary ray shared by every near-optimal architecture, regardless of how the primes are partitioned. It is substantially stronger than a mere defect lower bound.

26. Exact finite-precision reduction and automatic optimality

For sufficiently large demands, m_P(j⃗) is attained by the finite binomial-product templates of §25. For a fixed optimal partition and its minimizing d_S values, impose v_S≥v_min(S,d_S), where this lower cutoff ensures both stabilization and y_S3^{v_S}≥d_S. Set M=∏p^{j_p}, R=ord_M(3). The product must be zero modulo M. Replacing any v_S by the least representative ≥v_min in its class modulo R preserves this product congruence, preserves the stable displayed cost formula and weakly lowers displayed defect. Thus for computing m_P(j⃗) it suffices to consider v_min≤v_S<v_min+R.

The exact expression is m_P(j⃗)=Θ−max Σ_{S∈π}3log₃(1+d_S/(y_S3^{v_S})), where the maximum is over the finite minimizing partitions, minimizing compatible corrections, and exponent intervals with the product congruence. Proof: an actual minimizer supplies such a template and can be compressed without raising defect. Conversely every candidate is a positive displayed formula with the specified divisibility and displayed defect Θ−E, so actual complexity cannot exceed it. These two comparisons give equality. Candidates exist by the compatibility lifting theorem.

In fact any legal display of a number with the required high precisions and displayed defect at most Θ+η is optimal, once η<1/4 and the lower bound error K_PΣp^{−j_p}<1/4. Its cost minus the actual complexity is an integer in [0,η+K_PΣp^{−j_p}), which is strictly below one. This certifies automatic optimality without a factorization or separate complexity search. In particular all feasible finite templates above are optimal.

26.1 Exact binary and {5,7} examples

For P={2}, the earlier exact threshold is θ=6−3log₃5, so L_P=6 and y_P=5. The growth bound and canonical construction show C_st(5)=5. Thus the only minimizing d is 1. At sufficiently high j, let v_j be the least nonnegative solution of 3^v≡−5⁻¹ mod 2^j; it is a unique class modulo 2^{j−2}, with an odd representative. The exact finite-precision infimum is m_{ {2} }(j)=θ−3log₃(1+1/(5·3^{v_j})). Every minimizing value is 3^t(1+5·3^{v_j}), t≥0, with exact cost 3t+3v_j+6. This agrees with the earlier explicit classification for j≥76; the general theorem does not improve that explicit onset.

For P={5,7}, Θ=1+ε=3−3log₃2<2, so the only optimal partition is the joint block. Uniqueness gives y=2, L=3, and C_st(2)=2; thus d=1. Let v_j be the least nonnegative joint solution of 3^v≡−2⁻¹ modulo 5^j and 7^j. It exists by lifting and is a single class modulo 12·5^{j−1}·7^{j−1}, with v_j≡7 mod12. For all sufficiently large equal precisions j, m_{ {5,7} }(j)=1+ε−3log₃(1+1/(2·3^{v_j})), and all minimizers are 3^t(1+2·3^{v_j}), with exact cost 3t+3v_j+3. This is an exact structural and finite-precision result, not an enumeration of the exponent solutions.

27. Research implications

The joint threshold theory now gives exact limiting values in principle, a full-rate convergence bound, private-prime minimal covers, a uniform one-sided gap, a finite normal form and a single asymptotic ternary core. It also yields exact finite-precision optimization within a bounded set of binomial templates and automatic optimality. These results constrain the low-defect, high-divisibility regime. The smooth-power conjecture needs control when defect itself grows linearly in the binary exponent; all constants here depend on the fixed prime set and the finite limiting threshold, so the rigidity theorem cannot be extrapolated to that growing-defect regime without further work. No complexity search was run, no additional pure-power exponent is certified, and publication priority remains unverified.

28. Smooth-part separation for bounded defect

Let P be fixed, finite and disjoint from {3}; write n_P=∏_{p∈P}p^{v_p(n)} and n°=n/3^{v₃(n)}. Theorem: for fixed D≥0 and every σ>0, all sufficiently large n° with δ(n)≤D satisfy n_P<(n°)^σ. Equivalently ln n_P=o(ln n°), uniformly at fixed P,D. The result also holds for δ_st(n°)≤D by choosing a stable representative. It uses the classical p-adic Subspace Theorem; no effective height cutoff is supplied.

Proof of the sparse-positive-sum lemma. Fix positive integer coefficients c₁,…,c_r, and consider F=Σ_i c_i3^{a_i}, where a_i≥0 and min a_i=0. For any σ>0 only finitely many such tuples can satisfy F_P≥F^σ. Proceed by induction on r (the case r=1 has a₁=0). Assume infinitely many with unbounded H=max_i 3^{a_i}. Use the primitive integer vector x=(3^{a_i}) and the places S={∞,3}∪P in the Schmidt–Schlickewei Subspace Theorem. At ∞ and 3 use the coordinate forms. At each p∈P replace the first coordinate form by Σ_i c_iX_i, retaining the others. These are independent since c₁≠0. Coordinate products at ∞ and 3 cancel exactly; the coordinates are units at p∈P. Hence the product of local forms is ∏_{p∈P}|F|_p=1/F_P≤F^{−σ}≤H^{−σ}. The primitive-vector version of the theorem places these vectors in finitely many proper rational subspaces (one may decrease σ to ensure strict inequality).

On an infinite subsequence in one such subspace, choose a fixed nonzero rational relation Σ_i b_i3^{a_i}=0. At least two coefficients participate. For an index with largest participating exponent, cancellation implies another participating exponent is within a fixed bounded distance: otherwise the largest absolute term exceeds the sum of all others, using the fixed max/min nonzero coefficient magnitudes. Pass to a subsequence fixing the pair of indices and the exponent difference k≥0. Merge their two positive summands in F into (c_i3^k+c_j)3^{a_j}, retaining the smaller exponent a_j. This preserves F and the minimum exponent zero and reduces the number of summands. The induction hypothesis rules out infinitely many such tuples (the fixed difference permits recovering the original tuple), a contradiction.

For application to complexity, the digit bound s₃(n)≤K2^{δ(n)} from the companion manuscript gives a uniform bound B on the number of powers of three in the expansion of n°. Each tuple has minimum exponent zero and coefficients all one, and there are only finitely many possible term counts ≤B. The lemma yields the theorem. Alternatively bounded-defect correction forests give finitely many fixed positive coefficient lists; after expanding and normalizing, the same argument applies with a bounded extra ternary valuation. The digit proof is simpler.

Cofactor corollary. If n=3^b n_P m with gcd(m,3∏P)=1 and δ(n)≤D, then ln m=(1−o(1))ln n° as n°→∞. In particular for n=2^a3^b m with gcd(m,6)=1, bounded defect and a→∞ imply ln m/a→∞. The bounded-defect high-valuation families are overwhelmingly nonsmooth in logarithmic mass. This strengthens the earlier fixed-support finiteness statement to arbitrary nonsmooth cofactors, but is qualitative and fixed-D only.

External input: Schmidt–Schlickewei p-adic Subspace Theorem, e.g. Bombieri and Gubler, Heights in Diophantine Geometry, chapter 7; see the theorem and S-unit application in Towards a Schinzel–Wójcik theorem for number fields, European Journal of Mathematics (2025), https://link.springer.com/article/10.1007/s40879-025-00819-8. The elementary induction above is provided to address all possible degenerate subspaces explicitly.

29. Quantitative precision bounds near a local threshold

Use the finite normal form of §25 at a fixed P. We strengthen the bound of §24 by applying Yu's p-adic logarithmic-form theorem to its fixed binomial coefficients. The necessary external consequence is: for fixed p≠3 and fixed positive integers d,y, there is a constant B_{p,d,y} such that v_p(d+y3^v)≤B_{p,d,y} ln(v+2) for all integers v≥0. Proof: unequal valuations of d and y give a constant valuation; otherwise divide by p^u and apply Yu to α₁=3, α₂=−(y/p^u)/(d/p^u), with exponents v and 1, both bases p-adic units. The multiplicative form α₁^vα₂−1 never vanishes because the rational number α₁^vα₂ is negative. Its valuation differs from v_p(d+y3^v) by u. The logarithmic upper bound follows since all coefficient heights are fixed. The case v=0 is harmless. A published statement of the needed bound is Lemma 3.1 in Additive Diophantine Equations with Binary Recurrences, S-Units and Several Factorials, Results in Mathematics (2023), https://link.springer.com/article/10.1007/s00025-023-01871-0. No explicit constants are evaluated.

29.1 Double-logarithmic valuation cap

For sufficiently high precisions and δ(n)≤Θ(P)+η_P, write the normal form n=3^t∏_{i=1}^s(d_i+y_i3^{v_i}), s≤|P|, where all coefficient pairs belong to a fixed finite set. Uniformize the preceding logarithmic bound over those pairs and primes. The ternary valuation of each binomial is bounded independently of v_i: for v_i>v₃(d_i) it is exactly v₃(d_i), since 3∤y_i; the remaining finitely many exponents have a finite maximum. Thus ln n°≥v_i ln3−O_P(1) for each i (all stripped factors are positive integers), and

v_p(n)≤B_P ln(2+ln n°) for all p∈P.

In particular, for j=min_p j_p, ln n°≥exp(c_P j)−2, and n°≥exp(exp(c_P j)−2), after reducing c_P if necessary. Also n_P≤(2+ln n°)^{B'_P}; the smooth part is only polylogarithmic in the ternary-free core, rather than merely subpower as in §28. The quantitative bound requires the near-threshold finite normal form, not just arbitrary bounded defect.

29.2 Doubly exponential threshold convergence

Every atom in the normal form has a private prime p_i, with v_{p_i}(F_i)≥j_{p_i}−(|P|−1)(J−1). The logarithmic-form estimate forces v_i+2≥exp(c_P j_{p_i}) after shrinking c_P and taking all demands large enough. Its defect correction E_i=3log₃(1+d_i/(y_i3^{v_i})) is O_P(3^{−v_i}), hence ≤K_P exp(−c'_P exp(c_P j_{p_i})). Summation over distinct private primes gives

0<Θ(P)−m_P(j⃗)≤K_P Σ_{p∈P} exp(−c'_P exp(c_P j_p)).

The reverse scale bound along equal demands j follows constructively. Choose one minimizing partition and a minimizing compatible pair per block. By simultaneous lifting for each block S, its exponent can be chosen in an interval of length ord_{∏_{p∈S}p^j}(3)≤∏_{p∈S}p^j above a fixed stabilization cutoff. Thus each chosen exponent is O_P(exp(j Σ_{p∈P}ln p)). The displayed correction of at least one binomial is at least c exp(−C exp(j Σ_{p∈P}ln p)) (use ln(1+x)≥x/2 for sufficiently small x, adjusting constants for finite exceptions). The product is feasible, so m_P(j)≤its displayed defect. Therefore

ln ln[1/(Θ(P)−m_P(j))]=Θ_P(j) as j→∞.

This identifies the correct double-exponential scale, though not its exact coefficient or all possible oscillations. The lower scale bound is elementary; the upper scale bound uses the cited p-adic logarithm theorem and the earlier finite normal-form theorem. Constants are uniform for fixed P and the asymptotic region, not for growing P.

29.3 Exact upper accumulation slope for unique binomial families

In the two previously evaluated examples P={2} and P={5,7}, all near-threshold minimizers have the single binomial 1+y3^v, with y=5 or 2 respectively. Let v_j be the least nonnegative exponent satisfying the joint congruence at precision j. For j large, the solution class has modulus R_j=2^{j−2} or 12·35^{j−1}, respectively, and R_{j+1}=bR_j, where b=2 or35. The classes are nested, so v_{j+1}=v_j+k_j R_j with k_j∈{0,…,b−1}. The sequence v_j cannot stabilize: a fixed positive integer 1+y3^v cannot be divisible by arbitrarily large prime powers. Therefore k_j≥1 infinitely often, so v_{j+1}≥R_j infinitely often; always v_j<R_j. Consequently limsup_j ln(v_j+2)/j=ln b. The exact finite-precision formula from §26.1 gives −ln(Θ−m_P(j))=v_j ln3+O(1), and hence

limsup_{j→∞} [ln ln(1/(Θ(P)−m_P(j)))]/j = ln2 for P={2}, and ln35 for P={5,7}.

Yu's estimate gives a strictly positive lower accumulation slope, but determining the exact liminf is a separate arithmetic question about the digits of these compatible p-adic exponents. No equidistribution claim is made.

30. Defect surplus and redundant arithmetic atoms

The private-prime theorem can be weakened to a useful bound valid at any fixed ceiling D≥Θ(P), not just near the threshold. Let n satisfy δ(n)≤D and p^{j_p}|n. Flatten an optimal formula, with s≤N=max(1,⌊D/ε⌋) non-three atoms. Assign every p to an atom with valuation at least j_p/N; for all demands sufficiently large, the assigned atoms meet the finite compatibility criterion. Let I be the set of selected atoms and S_i their nonempty assigned prime sets. Then |I|≤|P| and the correction errors of the selected atoms sum to at most K_{P,D}Σ_{p∈P}p^{−j_p/N}. This follows from bounded discarded summand size and the lower bound on each selected atom's height from any prime assigned to it.

Add the local threshold inequalities over I: Σ_{i∈I}δ(F_i)≥Σ_{i∈I}A(S_i)−E≥Θ(P)−E. By defect additivity, the remaining non-three atoms satisfy

Σ_{i∉I}δ(F_i)≤δ(n)−Θ(P)+K_{P,D}Σ_{p∈P}p^{−j_p/N}.

Since each redundant atom costs at least ε, we obtain s≤|P|+floor((δ(n)−Θ(P)+E)/ε). More precisely, with an upper ceiling D, s≤|P|+floor((D−Θ(P)+E)/ε). This is a surplus law: additional nonternary factors not used to carry high arithmetic demands must be paid for by excess defect above the local threshold. It is valid for any fixed D, with constants and onset depending on D, and does not assume independent congruence conditions. Near the threshold it recovers the atom-count bound, while the stronger private-prime theorem gives the full precision rate.

31. Remaining frontier

The new results reveal three regimes: arbitrary high valuation alone has a finite defect threshold; fixed bounded defect forces subpower smooth mass; near the minimal threshold the stronger finite templates force polylogarithmic smooth mass and doubly exponential convergence. The surplus law tracks the additional atoms outside the minimum cover. The missing step for the pure/mixed conjectures is an effective uniform bound when D increases proportionately with the exponent. The Subspace Theorem proof at fixed term count is not uniform enough to provide that. Publication priority for these applications remains unverified; no new complexity tables or finite exponent certificates were computed.

32. Uniform binary-valuation charges in nested correction forests

This continuation addresses the growing-defect obstacle from §31. Unlike the fixed-D normal-form and Subspace Theorem arguments, the following inequalities are uniform in total defect. They use the exact correction-forest ledger of §3, the elementary odd-atom lemma of §14, and the local charge γ_T. No new complexity searches are used.

32.1 Nested binary charge theorem

Fix an integer cutoff T≥16, integer j≥6 with 2^j>T, and an optimal expression for n. Let S be the correction vertices F with v₂(F)≥j. These are vertices of the retained correction forest, not every addition in the discarded operands. At a correction F=d+Y, d≤Y, let λ(F)=C(d)−3log₃(1+d/Y). Put θ=6−3log₃5, d₅=θ−1, d₇=6−3log₃7, τ_j=3log₃(2^j/(2^j−1)), and τ′_j=3log₃(2^j/(2^j−2)).

Theorem. Let s=|S|. Let b count marked unit corrections (d=1) having no marked descendants, u count marked unit corrections having marked descendants, and r count all marked nonunit corrections. Then s=b+u+r, and

δ(n) ≥ (θ−τ_j)b+(1+γ_T−τ_j)u+(2−τ′_j)r.

In particular δ(n)≥(θ−τ_j)s, since γ_T>d₅ and 2−τ′_j>θ−τ_j for T≥16 and j≥6. This holds without a defect ceiling and includes arbitrarily nested marked vertices.

Proof, unit corrections. For d=1 at a marked F, λ(F)≥1−τ_j. The retained child Y is odd and Y≡−1 mod 8. No power of 3 is −1 mod 8. The odd-atom lemma from §14, or its proof by flattening, therefore gives δ(Y)≥d₅. For a marked unit vertex with no marked descendants, charge its entire retained subtree together with its root: δ(F)≥θ−τ_j. Such subtrees are pairwise disjoint in the correction forest.

For a marked unit vertex having a marked descendant, choose an immediate correction child on a path to such a descendant. Because Y is the product of its region factors and immediate correction children, all these children have odd values. The chosen child is therefore unmarked. Charge the parent root λ(F) and the chosen child root λ≥γ_T, without charging the chosen child's entire subtree. Chosen shielding vertices are distinct (each has one immediate parent); none is marked, and none lies inside a terminal marked subtree, since each lies above a marked descendant. Hence these extra charges never double count terminal subtrees or marked roots.

For any marked nonunit correction, if C(d)=2 then d=2 and λ(F)≥2−τ′_j. If C(d)=3 then d=3 and λ(F)≥3−3log₃(2^j/(2^j−3))>2−τ′_j. If C(d)≥4 then λ(F)≥4−3log₃2>2. Charge only its root. This is disjoint from the preceding terminal subtrees and shields. All remaining charges and stopped defects are nonnegative. Summing the selected charges in the exact ledger proves the result.

32.2 Uniform stability of near-saturation

Let b_bad count terminal marked unit vertices not of the form F=1+5·3^v. Their retained odd Y cannot be a power of three; if it is not 5·3^v, the odd-atom lemma gives δ(Y)≥d₇ (as d₇<2d₅). For such vertices the terminal charge improves by d₇−d₅. Consequently

δ(n)−(θ−τ_j)s ≥ (γ_T−d₅)u + (2−τ′_j−θ+τ_j)r + (d₇−d₅)b_bad.

All three coefficients on the right are bounded below by fixed positive constants for T≥16 and j≥6. Therefore for a sequence of optimal forests with j→∞ and s>0, if δ(n)/s→θ then u+r+b_bad=o(s). Almost every marked vertex is a terminal unit correction 1+5·3^v (terminal here means no marked descendants, not no correction descendants). This is a uniform rigidity theorem with no assumption that δ(n) is bounded. By §29, these good vertices require v≥exp(cj) for an absolute c>0 at large j; their values are highly nonsmooth in logarithmic mass. They need not be outer divisors of n, so this does not directly contradict a smooth endpoint.

32.3 Smooth outer atoms pay a higher charge

A strengthened elementary odd-core lemma is useful. If Y>1 is odd and δ(Y)<1, then Y=q3^v with q∈{1,5,7,13,19}, at canonical product cost. To prove this, flatten an optimal product. An odd additive-root atom G≥27 has defect >1: for d=1 use δ(G−1)≥ε and 1+ε−3log₃(27/26)>1; for d=2 use 2−3log₃(27/25)>1; for C(d)≥3 use 3−3log₃2>1. Below 27, the integer-break growth bound gives the following maximum admissible costs at defect <1: G=3,5,7,9,11,13,15,17,19,21,23,25 have caps 3,5,6,6,7,8,8,8,9,9,9,9 respectively. The maximum additive-root values at costs 6,7,8,9 are respectively 7,10,13,19, by the elementary integer-break maxima of the two children. These exclude 9,11,15,17,21,23,25. The remaining 3,5,7,13,19 have matching constructions and growth lower bounds. Each non-three odd atom costs at least d₅ in defect and 2d₅>1, so at most one occurs. This establishes the lemma.

Theorem. If F=2^a3^b admits an ordinary optimal additive-root expression and a≥j≥10, then δ(F)≥2−τ′_j. If its smaller summand d≥2, the root charge alone proves this by §32.1. If d=1 and δ(F)<2−τ′_j, then the odd child Y=F−1 has δ(Y)<1 because λ(F)≥1−τ_j and τ′_j>τ_j. The odd-core lemma gives Y=q3^v with q∈{1,5,7,13,19}. Since F≥2^10, v≥1, so 3∤F and b=0. Modulo 3 now forces a even. The coprime odd factors 2^{a/2}−1 and 2^{a/2}+1 have product q3^v; at least one is coprime to 3 and hence divides q. Both exceed 19 for a≥10, impossible. Thus the bound holds. In fact for unit roots δ(F)≥2−τ_j. This explicit bound strengthens the θ charge when the marked atom itself is 2,3-smooth.

For an optimal product for 2^a3^b, every outer additive-root atom is 2,3-smooth. Therefore each outer atom carrying at least j≥10 binary valuation costs ≥2−τ′_j; their charges are disjoint and can be combined with the ordinary defect floors on other atoms. This is an explicit restriction on the number of high-valuation outer factors, not a bound on their maximum binary valuation.

33. General nested prime-set charge law

Fix a finite nonempty P disjoint from {3}, cutoff T≥16, and sufficiently high common precision j. Put M=∏_{p∈P}p^j>T. Mark correction vertices F with M|F. Let l be the number of marked vertices having no marked descendants (regardless of their smaller summand), u the number of nonterminal marked unit vertices, and r the number of nonterminal marked nonunit vertices. Then, for a constant K_P depending only on P,

δ(n)≥(A(P)−K_P/M)l + (1+γ_T−3log₃(M/(M−1)))u + (2−3log₃(M/(M−2)))r.

Proof. For a terminal marked vertex the additive threshold bound of §17.2 can be made uniform over all defects: if δ(F)>A(P)+1 the inequality is immediate; otherwise the smaller summand is bounded solely in terms of P and the finite compatibility test holds for large j. The correction error is O_P(1/F)=O_P(1/M), proving δ(F)≥A(P)−K_P/M. For each nonterminal unit vertex the retained product F−1 is a unit at every p∈P, so an immediate correction child leading to a marked descendant cannot itself be marked. Use this shield's root charge γ_T and the unit root's charge ≥1−3log₃(M/(M−1)). Nonunit root charges are ≥2−3log₃(M/(M−2)) for M≥64, as before. The terminal subtrees, marked internal roots and shielding roots are disjoint charge resources by the same argument. Thus the displayed inequality is uniform in total defect. For fixed P the constants do not grow with n or D, but need not be uniform over growing prime sets.

A variant valid without the high-precision onset replaces the terminal A(P) bound with any independently certified lower bound on δ(F), for instance log₂(2m/K) whenever 3^m−1|F by the cyclic digit theorem. With fixed T and M=3^m−1 sufficiently large, this gives a terminal charge growing as log₂ m, while every internal marked vertex still pays a positive root-plus-shield charge. Large jointly constrained terminal subtrees can therefore be charged simultaneously even when the total defect grows.

34. Laminar arithmetic-cut envelope

There is an exact general way to combine local arithmetic lower bounds with the forest ledger, avoiding overlap even for different prime sets at different vertices. At each correction vertex i let b_i be any certified nonnegative lower bound for δ(V_i), λ_i^−≤λ_i a nonnegative charge lower bound, and σ_i the sum of ordinary defects of positive stopped factors in its retained multiplicative region. The actual defect obeys δ(V_i)=λ_i+σ_i+Σ_{j child of i}δ(V_j). Define bottom-up

L_i=max{b_i, λ_i^−+σ_i+Σ_{j child of i}L_j}.

Then δ(n)≥σ₀+Σ_{i root}L_i, where σ₀ is the external stopped defect. Moreover this is exactly the strongest lower bound implied by the listed local lower bounds, the charge floors and the additive ledger alone. To see this, assign abstract nonnegative subtree defects equal to L_i; for each node choose its abstract root charge as L_i−σ_i−Σ_child L_j≥λ_i^−. All inequalities and equalities are then satisfied, so no larger lower bound is implied by this relaxation. Actual root charges can have additional upper or arithmetic constraints, which this relaxation deliberately does not encode.

Equivalently, the lower bound is the maximum over antichains A of correction vertices of σ₀+Σ_{i∈A} b_i+Σ_{j not in ∪_{i∈A} subtree(i)}(λ_j^−+σ_j). This follows by recursively choosing either the local subtree bound or the sum of its children's bounds and its own charge. The empty antichain uses all baseline charges. This formulation is a laminar cut optimization rather than the earlier arbitrary overlapping divisor-group packing; no local bound is counted twice. It can use prime-dependent thresholds, digit constraints, and independently established subtree complexity lower bounds in a single coherent certificate.

35. Remaining obstacle and next target

The new nested charge bounds and near-saturation classification genuinely hold for growing defect. They do not force the number of high-precision retained vertices to grow linearly with the binary exponent; one large binary valuation could still be concentrated in a small number of subtrees. Also high-valuation subexpressions need not divide the endpoint. The next target is a lower bound on the number of expensive retained vertices, or a charge on the size of their hidden nonsmooth cofactors that survives subsequent additions. All results here are analytic and no additional pure-power exponent is certified. Publication priority remains unverified.

36. Congruence obstruction for prime-index Mersenne divisors

This continuation replaces a search over divisor pairs by a uniform residue obstruction. It uses the elementary growth bound, correction-forest ledger, defect gap, quadratic reciprocity and Dirichlet's theorem. No finite complexity search is performed.

36.1 A deterministic defect floor for congruence-one atoms

Write ε=2−3log₃2, κ=3log₃2 and E_p=3log₃(p/(p−4)) for primes p>4. If an integer F>1 is congruent to 1 mod p, then F≥p+1. The additive-root defect δ₊(F)=C₊(F)−3log₃F satisfies δ₊(F)≥2−2E_p. This is uniform in F and p.

Proof. If δ₊(F)≥2 there is nothing to prove. Otherwise the optimal additive-root split F=d+Y, d≤Y, has C(d)≤δ₊(F)+κ<4, so d≤3. Its correction charge is at least C(d)−E_p. For d≥2 this suffices. If d=1 then p|Y. Flatten an ordinary optimal expression for Y into additive-root atoms and choose an atom G divisible by p. It is at least p. If δ(G)≥1 the conclusion follows; otherwise its smaller summand has cost at most 1+κ<3, hence value at most 2. Its correction charge is at least 1−E_p. In either case δ(Y)≥1−E_p by product additivity. The outer root supplies another 1−E_p. QED.

For an odd prime index p and any F>1 dividing 2^p−1, all prime divisors q of F have ord_q(2)=p and hence q≡1 mod 2p. Thus F is odd and F≡1 mod p. The preceding lower bound applies to every divisor without factoring the Mersenne number. In an optimal product partition with r additive-root factors, defects add and the total is ≥(2−2E_p)r. This is a root-specific floor, not a lower bound of twice the number of factors in an arbitrary nonoptimal display.

36.2 Residue separation below the first additive limit

Fix 0<ξ<ε and choose an integer T≥16 with γ_T=1−3log₃(1+1/T)>1−ξ. If δ(n)<1−ξ, then n has prime support ≤T: an optimal correction above T would already cost ≥γ_T, so the retained expression is a product of stopped values ≤T.

Odd refinement: if n is odd and δ(n)<1+ε−ξ, then its prime support is again ≤T. Flatten an optimal formula into odd additive-root atoms. For any such atom G>T, a unit correction has an even retained child costing at least ε, so δ(G)≥γ_T+ε. A smaller summand 2 gives charge at least 2−3log₃((T+1)/(T−1))>1+ε for T≥16; a smaller summand of cost at least 3 gives ≥3−κ=1+ε. All these bounds exceed the assumed ceiling. Hence all outer atoms are ≤T.

Choose L=8∏_{q≤T, q odd prime}q and consider primes p≡−1 mod L, p>T. Quadratic reciprocity and its supplements imply that every prime q≤T is a quadratic residue modulo p: for odd q, (q/p)=(p/q)(−1)^{(q−1)/2}=1, and p≡7 mod8 gives (2/p)=1. Meanwhile (−1/p)=−1. Dirichlet's theorem supplies infinitely many primes in this reduced class. Therefore any nonzero quadratic nonresidue Y mod p satisfies δ(Y)≥1−ξ, and if Y is odd it satisfies δ(Y)≥1+ε−ξ. Neither conclusion assumes any bound on Y.

36.3 Parity-sensitive multiple charge

For these primes p, any even positive integer Y divisible by p satisfies δ(Y)≥2+ε−ξ−E_p. To prove this, choose an additive-root atom G divisible by p in an ordinary optimal product for Y. If δ(G)≥2+ε, the required lower bound follows immediately. Otherwise its optimal smaller summand d has C(d)≤δ(G)+κ<4, so d≤3, and its root charge is ≥C(d)−E_p. Since d<p and d is a quadratic residue, the larger child Z≡−d mod p is a nonresidue. If G is even and d=1, then Z is odd, yielding δ(G)≥1−E_p+(1+ε−ξ)=2+ε−ξ−E_p. If G is even and d=2, then Z is even and δ(G)≥2−E_p+1−ξ, which is stronger. If d=3 the root alone costs ≥3−E_p. Thus the claimed bound holds when G is even.

When G is odd, the same cases give δ(G)≥2−ξ−E_p: d=1 uses the general nonresidue floor on Z, while d≥2 uses the root cost and nonnegative remaining defect. Since Y is even, some other additive-root atom is even and contributes at least ε. This proves the stated even-multiple bound in all cases. The argument also shows every positive multiple of p has δ≥2−ξ−E_p (whether even or odd).

36.4 Improved uniform prime-index divisor charge

Theorem. For odd F>1 with F≡1 mod p and p in the selected progression, δ₊(F)≥3+ε−ξ−2E_p. In particular, for any η>0, an explicitly specified reduced prime progression gives δ₊(F)≥3+ε−η for every such F and every sufficiently large p in the progression. Choose ξ<min(ε,η/2) and p sufficiently large that 2E_p<η−ξ.

Proof. If δ₊(F)≥3+ε the inequality is automatic. Otherwise C(d)≤δ₊(F)+κ<5 in an optimal additive-root split F=d+Y, so d≤4 and the root charge is ≥C(d)−E_p. If d=1, Y is even and p|Y; §36.3 yields the required bound after adding the root charge. If d=2, then Y is odd and Y≡−1 mod p; its nonresidue floor is 1+ε−ξ, so the sum is at least 3+ε−ξ−E_p. If d=3, the larger child is even and pays at least ε, giving 3+ε−E_p. If d=4, the root alone pays at least 4−E_p. This exhausts all cases. QED.

Apply this to every divisor of 2^p−1 simultaneously. In a unit-root saving construction 2^p=1+∏F_i with additive-root atoms F_i, the necessary budget inequality is (3+ε−η)r≤εp−e−1−3log₃(1−2^{−p}) for sufficiently large selected p. This does not establish a contradiction for all partitions: a large factor may carry nearly all height at a constant cost, and the elementary minimum factor size 2p+1 already bounds the atom count by p/log₂(2p+1). The new information is the per-atom defect floor and its factorization-free derivation, not a claimed improvement to that asymptotic count.

37. Composite indices: the full-order prime sector

Let k be any positive integer, p an odd prime divisor of k, and ν=v_p(k). Suppose F>1 divides 2^k−1 and gcd(F,2^{k/p}−1)=1. For every prime q|F, its base-two order divides k but does not divide k/p. Hence v_p(ord_q(2))=ν and q≡1 mod p^ν. Every nontrivial divisor G of F is therefore odd and congruent to 1 mod p^ν (in particular mod p). The bounds of §36 apply throughout this entire divisor sector, including all outer additive atoms of its optimal constructions. The sector membership condition is checked by one gcd and needs no prime factorization. It is not a statement about all divisors of a composite-index Mersenne number. In particular one must not assume that every cyclotomic divisor is primitive without checking nonprimitive prime factors.

Correction-forest consequence. If an additive-root divisor G in this sector has a unit correction G=1+Y, then p|Y. For a fixed forest cutoff T<p, the retained child Y cannot be a product solely of stopped factors ≤T. At least one further correction must occur in its retained subtree; indeed a p-divisible additive-root atom occurs among the outer factors of Y. The stronger quadratic-residue result charges that subtree as well as the parity constraint. This is a forced regional witness, rather than a lower bound inferred from the endpoint's order alone.

38. General residue-class defect geometry

38.1 An exact asymptotic invariant for every residue

For a fixed modulus M≥2 coprime to 3 and residue r∈Z/MZ, define μ_M(r)=min{δ(n):n≥1, n≡r mod M}. The compression theorem in §20 proves this minimum is attained and gives a finite search domain. With R=ord_M(3), multiplication of a minimizing n>1 by 3^{Rt} preserves its residue and cannot increase defect, so the defect stays exactly μ_M(r). The case n=1 cannot be a minimizer for its residue, since 3^R is in that residue with defect zero. Thus every minimizing representative is already ternary-stable, since a strict drop at any intermediate ternary exponent would persist through the next multiple of R. Also liminf_{n→∞, n≡r mod M}δ(n)=μ_M(r).

Define the additive asymptotic residue cost

A_M(r)=min_{d≥1}[C(d)+μ_M(r−d)].

This minimum is finite and attained: use d=1 as an upper bound and note C(d) is bounded for any competing d by μ≥0, so only finitely many d compete. It is a finite min-plus convolution on the residue ring, if one first minimizes C(d) in each residue class (a finite minimum of positive integers).

Theorem. liminf_{F→∞, F≡r mod M}δ₊(F)=A_M(r). More precisely δ₊(F)≥A_M(r)−K_M/F for sufficiently large F in that class. For the lower bound, restrict to δ₊(F)≤A_M(r)+1 (otherwise trivial). In an optimal additive split F=d+B, the smaller d has bounded cost and value depending only on M,r. Its exact defect is C(d)+δ(B)−3log₃(1+d/B), with B≥F/2 and B≡r−d mod M, so the first two terms sum to at least A_M(r) and the correction is O_M(1/F). For the upper bound choose minimizing d and B for the convolution, then form F_t=d+B3^{Rt}. The residue is fixed, the child defect equals μ_M(r−d), and the displayed additive defect is A_M(r)−3log₃(1+d/(B3^{Rt})), strictly below A_M(r). This proves the assertion.

The prime-index bounds in §36 concern a growing modulus, and thus are not a consequence of this fixed-M error bound. Rather they give uniform explicit lower bounds for its residue-one sector. For odd F one may equivalently use modulus 2M when M is odd. In that case A_{2p}(1)≥3+ε−ξ−2E_p on the selected progression.

38.2 Rigidity and finite binomial normal form

There is a positive gap above A_M(r) among competing costs C(d)+δ(B): the ordinary defect set is well ordered by the argument in §25.1, and within any bounded cost interval only finitely many integer C(d) values occur. A finite union of their translates is well ordered. As A_M(r) is attained, choose a gap g>0 to the next larger competing cost (or any positive gap if none exists). For sufficiently large F in the residue with δ₊(F)≤A_M(r)+min(g/3,1/3), the bounded smaller operand gives a correction error <min(g/3,1/3). Thus every optimal additive-root split satisfies C(d)+δ(B)=A_M(r), not merely an approximation.

By the minimum defining A_M(r), equality forces δ(B)=μ_M(r−d). As shown in §38.1, B is stable. Write B=y3^v, with 3∤y. Then A_M(r)=L−3log₃y with the integer L=C(d)+C_st(y), using C_st(1)=0. This pair (L,y) is unique by unique prime factorization: equality of two such expressions implies (y/y′)^3=3^{L−L′}. Therefore every sufficiently large near-threshold optimal additive-root split has the form

F=d+y3^v,   C₊(F)=L+3v,

with one fixed ternary-free y, a finite list of d having C(d)=L−C_st(y), and v in the allowed congruence classes y3^v≡r−d mod M and beyond stabilization. These exponent classes are periodic with period dividing R (possibly no class for a given d). Conversely each such sufficiently large stable display is additive-root optimal: its displayed defect is A_M(r)−O(1/F), the universal lower bound is A_M(r)−K_M/F, and the difference in costs is a nonnegative integer smaller than one. This does not automatically certify ordinary C(F) when a cheaper multiplicative root exists.

Hence a general fixed-modulus residue class admits an exact asymptotic additive-root cost and a finite binomial description near that cost, analogous to the previous high-precision local threshold theory but with arbitrary residue targets. No explicit table of residues was computed.

39. Outlook and dependencies

The strongest new elementary conclusion is the uniform charge 3+ε−η for every additive-root Mersenne divisor at all sufficiently large primes in a specified reduced progression. It exploits both a forced nonsquare residue and parity. Its direct limitation is that it pays a constant per factor and does not force the number of additive atoms to be linear in the index; it does not settle the conjecture. A future direction is to combine the residue-class invariants with multiscale constraints on retained child sizes and nested correction depths. The new fixed-modulus normal form relies on the earlier uniform forest count, compression and well-order proof; the growing-prime bounds need only the elementary ledger and the classical quadratic reciprocity and Dirichlet theorems. No publication priority, fresh complexity enumeration or new finite dyadic exponent certificate is claimed.

Classical references: Jorge Morales, Topics in Number Theory, chapter 1, §§1.5 and related prime results, Cambridge University Press, DOI 10.1017/9781009760508.003; Jürgen Elstrodt, The Life and Work of Gustav Lejeune Dirichlet, discussion of Dirichlet's theorem, https://cims.nyu.edu/~tschinke/books/gauss-dirichlet/elstrodt-new.pdf.

40. Uniform exponent-simplex counting

This continuation strengthens the growing-defect forest enumeration and derives density-one lower bounds along fixed-base powers. It uses the exact retained correction forest of §3 and, for stable defect only, the uniform stabilization estimate of §11. No new complexity enumeration or numerical certificate is used. Literature priority for these deductions is not asserted.

40.1 The full-degree monomial and stars-and-bars estimate

For n≥1 with δ(n)≤D, use a fixed cutoff T≥6 and put γ=γ_T, Q=⌊D/γ⌋, H=⌊log₃ X⌋. The coefficient-labelled forest count of §3 is at most exp(K_T(D+1)), with q≤Q correction vertices and one external region. Every associated forest polynomial has a positive full-degree monomial: at every correction choose its retained product, recursively choose the full-degree monomials of the children, and include the external power. Its integer coefficient is at least one. Hence n≥3^{Σ_{i=0}^q v_i}, so Σ v_i≤H whenever n≤X.

The number of nonnegative integral exponent tuples in this simplex is binom(H+q+1,q+1), by stars and bars. It is at most binom(H+Q+1,Q+1), padding with zeros. Therefore

N(D,X):=#{n≤X:δ(n)≤D} ≤ exp(K_T(D+1)) binom(H+Q+1,Q+1).

This improves the cube count (1+H)^{D/γ+1}, especially when D grows with H. Counting displayed representations rather than distinct values is a valid upper bound.

40.2 Generic linear defect

For any fixed β>0 there exists c_β>0 such that N(c_β ln X,X)=O_β(X^β). Indeed write D=c ln X with c>0 fixed. The standard estimate binom(H+k,k)≤[e(H+k)/k]^k, k=Q+1, gives

limsup_{X→∞} ln N(c ln X,X)/ln X ≤ K_T c+(c/γ) ln[e(1/ln3+c/γ)/(c/γ)].

The right side tends to zero with c↓0. Choosing c sufficiently small proves the assertion. Thus there is an absolute c>0 for which δ(n)≥c ln n on a density-one set of positive integers. This is a genuinely linear lower bound in logarithmic height, though it does not control the sparse sequence of powers of two.

One explicit conservative bound: take T=6, γ>1/2, ε>1/10. The forest count proof gives q≤2D, m≤10D positive-defect stops, and summed correction cost M≤5D (since 3log₃2<2). The choices for fixed q,m are bounded by 4^{q+1} 2^{m+q} 6^m 2^{⌊M⌋+1} 3^{M/3}; summing over q,m introduces at most (2D+1)(10D+1) possibilities. Taking logs, the coefficient of D before this final factor is at most 2ln4+12ln2+10ln6+5ln2+(5/3)ln3<35. Using ln(1+x)≤x for the remaining factor yields the safe uniform K_6=50 in exp(K_6(D+1)). At c=1/100 the preceding entropy upper bound is less than 0.7, using γ>1/2. Hence N((ln X)/100,X)=O(X^{0.7}) and δ(n)≥(ln n)/100 for a density-one set. The constant is not optimized.

41. Residue compression modulo powers of three

Previous compression (§20) used moduli coprime to three and exponent reduction modulo the order. For moduli 3^m, we instead use saturation of exponents: 3^v≡0 mod 3^m whenever v≥m. Thus replacing v by min(v,m) preserves the residue of the forest polynomial, regardless of the other exponents. It also never increases displayed defect by multilinearity, although that extra property is not needed for the counting bounds below.

41.1 Ordinary defect residue entropy

Let R_D(m)={n mod 3^m: n≥1, 3∤n, δ(n)≤D}, with m≥1. For every such n its correction forest has external ternary exponent zero, since that power divides n. Truncate each of the q internal exponents at m. The residue is determined by its labelled forest and the resulting q-tuple, each coordinate in {0,…,m}. Therefore

|R_D(m)| ≤ exp(K_T(D+1))(m+1)^{D/γ_T}.

This bound is independent of the numerical height of the original n. Unlike §40, it uses a cube, because the original n can be arbitrarily large. Its utility is that it compresses an unbounded height range into finitely many arithmetic residues.

41.2 Stable defect residue entropy

Write R_D^st(m)={y mod 3^m: y≥1, 3∤y, δ_st(y)≤D}. By §11 there is a universal M₀ such that the least stabilization exponent j_*(y)≤M₀(2^{δ_st(y)}−1) for y>1. Put J=ceil(M₀(2^D−1)). The core y=1 has δ_st(1)=0 and can be included separately, contributing at most one extra residue.

For y>1 choose n=y3^j at its least stabilization exponent j≤J, so δ(n)=δ_st(y)≤D. In the labelled optimal forest for n strip its external power 3^{v₀}; the resulting value W has ternary valuation t=j−v₀≤J and ternary-free core y. Truncate all internal exponents at m+J. This determines W mod 3^{m+J}. Since t≤J<m+J, that residue is nonzero, its valuation is exactly t, and division by 3^t determines y mod 3^m. Thus no separate enumeration of the stabilization exponent or of t is required. We obtain

|R_D^st(m)| ≤ 1+exp(K_T(D+1))(m+J+1)^{D/γ_T}.

The logarithm is O_T(D+1)+(D/γ_T)ln(m+J+1), with J=O(2^D). This count is uniform in both m and D. It relies on the sharp digit-sum bound through the stabilization theorem, whereas the ordinary residue count is elementary independently of that result.

42. Density-one defect bounds on exponential sequences

Fix a positive integer base B>1 coprime to three. Let A≥1 be any integer coprime to three. Put r=ord₃(B)∈{1,2} and e=v₃(B^r−1). By LTE, for m≥e, ord_{3^m}(B)=r·3^{m−e}. Hence the residues A B^a modulo 3^m are injective as a varies over one full period of length R_m=r·3^{m−e}; this is a fixed positive proportion (depending on B) of all residues modulo 3^m.

For any interval of X consecutive nonnegative exponents and any set of residues U, the number of a in that interval with A B^a mod 3^m in U is at most (X/R_m+1)|U|. This bound is uniform in A and the starting exponent of the interval. Take m=⌊ln X/ln3⌋, so R_m is comparable to X with constants depending only on B. It suffices to bound the residue counts by X^{1−c}.

42.1 Ordinary complexity along powers

Fix 0<η<1, choose a fixed large T with γ_T>1−η, and put D_X=(1−η)ln X/ln ln X. The ordinary residue count yields

ln |R_{D_X}(m)| ≤ [(1−η)/γ_T+o(1)] ln X.

Since the leading coefficient is strictly less than one, there exists c_η>0 such that the number of a≤X with δ(A B^a)≤D_X is O_{B,η}(X^{1−c_η}), uniformly in A coprime to 3. The same count holds in every interval of length X for this threshold D_X. In particular for each fixed A,B, outside a density-zero set of positive exponents,

δ(A B^a) ≥ (1−η) ln a/ln ln a.

The threshold as a function of a is increasing for sufficiently large a; ignore finitely many small exponents when transferring the X-threshold to the intrinsic threshold. This does not assert a single exceptional set uniform over all A simultaneously. For B=2,A=1 the result strengthens our earlier qualitative fixed-defect finiteness along dyadic powers to a growing lower bound for almost every exponent.

42.2 Stable complexity and simultaneous mixed powers

Fix 0<η<1, now choose a fixed large T with γ_T>(1−η)^2. Put D_X=(1−η)√(ln X/ln2). For this ceiling, J=O(2^{D_X}), so ln(m+J+1)≤D_X ln2+O(1) for large X. The stable residue count gives

ln |R^st_{D_X}(m)| ≤ [(1−η)^2/γ_T+o(1)] ln X.

The leading coefficient is again less than one. The number of a≤X with δ_st(A B^a)≤D_X is O_{B,η}(X^{1−c'_η}) for some c'_η>0, uniformly in A coprime to three. The same bound holds in any interval of X consecutive nonnegative exponents with the X-dependent threshold. Therefore for fixed A,B, on a density-one set of a,

δ_st(A B^a) ≥ (1−η)√(log₂ a).

Since δ(A B^a3^b)≥δ_st(A B^a) for every b≥0, this is simultaneous over all ternary exponents. In particular, for all but O_η(X^{1−c'_η}) binary exponents a≤X, every b≥0 satisfies C(2^a3^b)≥3log₃(2^a3^b)+(1−η)√(log₂ a), with the finite small-a exceptions absorbed into the constant. This is a density-one growing lower bound for stable mixed-power defect, not a proof of canonical pricing.

The same argument extends to exponent boxes for several fixed bases coprime to three. Freeze all but one coordinate, absorb their product into A, and use the uniform count in that coordinate; summing gives a relative exceptional proportion O(X^{−c}) in [1,X]^r. Any additional ternary exponent is arbitrary in the stable version. No independence of exponent coordinates is needed.

43. Implications and limitations

The new entropy estimates operate with defect ceilings growing in height or in exponent. For arbitrary integers the exponent simplex yields a linear generic defect lower bound. For fixed-base exponential sequences, modular truncation yields ordinary defect at least order ln a/ln ln a for a density-one set, and stable defect at least order √(log₂ a), uniformly across all ternary multiples. These are distinct from the earlier order–defect theorem on divisors: here the lower bound concerns the endpoint itself. They remain sublinear in the binary exponent, and hence do not settle the pure or mixed conjectures. Improving the stable residue count is a natural next problem: the loss from D log m to D² comes from the bound J=O(2^D) on hidden ternary valuation, and a sharper method of counting normalized ternary-free residues could remove that loss. No numerical complexity searches, new finite power certificates or publication-priority claims are made.

44. Exact 3-adic topology of bounded-defect cores

This continuation investigates the topology of integer values rather than the real defect spectrum. Write δ°(1)=δ_st(1)=0 for the formal multiplicative unit, and δ°(n)=δ(n) for n>1. Ordinary literal-one complexity remains C(1)=1. For D≥0 put U_D={n≥1:3∤n, δ°(n)≤D} and S_D={n≥1:3∤n, δ_st(n)≤D}, viewed as subsets of the 3-adic unit group. For negative D both sets are empty.

Theorem. U_D and S_D are compact, countable subsets of Z₃^×, and their topological derived sets satisfy U_D′=U_{D−1} and S_D′=S_{D−1}. In particular the k-th derived sets equal U_{D−k} and S_{D−k} for every nonnegative integer k. This is a statement about the arithmetic integers with their 3-adic topology, not about the known real-valued defect spectrum. The proof uses the earlier elementary correction forests, not the Subspace Theorem or the stabilization-index estimate.

44.1 Pruning at an escaping regional exponent

Fix a coefficient-labelled correction forest for a sequence of ordinary optimal representations. By passing to a subsequence in each of finitely many regional coordinates, assume that each exponent is eventually constant or tends to infinity. First omit the external ternary multiplier. Write V_i=d_i+B_i3^{v_i}∏child V_j for each correction vertex, with B_i a fixed product of stopped positive-defect factors (possibly the empty product). All discarded d_i and stopped factors remain fixed. Setting 3^{v_i}=0 at every escaping coordinate gives the 3-adic limit W̄ of the remaining forest. This limit is a positive ordinary integer: at each correction the summand d_i≥1 survives, and the external coefficient is positive.

Claim. At each correction vertex with r_i escaping regional exponents in its subtree, liminf δ(V_i)≥δ°(V̄_i)+r_i. For a nonescaping subtree its value eventually equals its limit. Otherwise its original real value tends to infinity, since every variable appears in a positive full-degree monomial. Write V_i=d_i+Y_i. The exact optimal defect ledger is δ(V_i)=C(d_i)−3log₃(1+d_i/Y_i)+δ(Y_i), and δ(Y_i) is the sum of the ordinary defects of its retained stopped factors and child correction values; the explicit power of three contributes zero. If Y_i has any escaping regional exponent, it tends to infinity in the usual real sense, so the logarithmic subtraction tends to zero.

If v_i escapes, then V̄_i=d_i and the induction on the children provides at least the number of escaping descendant parameters. Since C(d_i)−δ°(d_i)≥1 (equal to one for the formal unit, equal to 3log₃ d_i for d_i≥2), the additional unit of defect accounts for v_i. If v_i stays finite but some descendant escapes, the limit retained product Ȳ_i is positive. By subadditivity and deletion of multiplicative units, δ°(Ȳ_i) is at most the sum of stopped defects and δ°(V̄_j) over its children. Also δ°(d_i+Ȳ_i)≤C(d_i)+δ°(Ȳ_i). For Ȳ_i>1 this follows from the additive construction and its negative logarithmic term; for Ȳ_i=1 use C(d_i+1)≤C(d_i)+1 and 3log₃(d_i+1)>1. Thus the descendant charges survive in this case as well. The remaining case is constant. Induction proves the claim.

At the outer product, the same inequality follows by defect additivity of the original optimal product and subadditivity for the limit product, using the formal unit. Hence if r internal coordinates escape, liminf δ(W)≥δ°(W̄)+r. This holds for any subsequence of original optimal labelled forests with external exponent omitted, and does not claim that arbitrary pruned displays are optimal.

44.2 Compactness and the ordinary derivative

For a sequence of distinct integers in U_D, omit the isolated possible formal unit from the sequence. The external power is absent because the values are ternary-free. Choose a fixed forest along an infinite subsequence by the uniform forest count. In each coordinate extract a subsequence with constant finite value or tending to infinity. The resulting 3-adic limit W̄ is a positive integer and is a unit since all sequence values are units. At least one coordinate escapes because otherwise the sequence values eventually agree. The pruning claim gives δ°(W̄)≤D−1. This proves that every accumulation point in Z₃^× belongs to U_{D−1}. In particular U_D is closed and compact. The proof for a general convergent sequence with a repeated value is immediate.

Conversely if n∈U_{D−1}, the distinct integers n(1+3^v), v≥1, are units and converge 3-adically to n. Their defects are bounded by δ°(n)+1−3log₃(1+3^{−v})<D. When n=1 simply omit the unit from the multiplication. This proves the reverse inclusion and the ordinary derivative formula.

44.3 Stable derivative without a stabilization-index bound

For distinct n∈S_D with n>1 choose any ordinary optimal stabilized representative N=3^j n with δ(N)=δ_st(n), whose existence follows from the integer-valued nonincreasing ternary cost sequence. In its optimal forest strip the external regional power 3^{v₀}. The remaining W is an ordinary optimal product of value >1 with δ(W)=δ(N), by optimal-subexpression replacement; its ternary-free core is n. Equivalently the stripped displayed expression is optimal, since any saving in W would improve N. This stripping does not require a bound on j.

Pass to a fixed labelled stripped forest and a subsequence of constant or escaping coordinates. Its positive integer limit W̄ is nonzero in Q₃. Thus v₃(W) is eventually the fixed finite value t=v₃(W̄). The cores converge to y=W̄/3^t, a positive ternary-free integer. The pruning claim and ternary stabilization imply liminf δ_st(n)=liminf δ(W)≥δ°(W̄)+r≥δ_st(y)+r. Here r≥1 if the cores are distinct. Therefore every accumulation point belongs to S_{D−1}, which proves closedness and compactness as well. Conversely multiply a stable representative by 1+3^v, or use δ_st(xz)≤δ_st(x)+δ°(z) for positive cores with the formal unit convention. This produces the same convergent sequence at cost δ_st(n)+1−3log₃(1+3^{−v}). Hence S_D′=S_{D−1}.

This proof requires neither a uniform bound on hidden ternary valuation nor quantitative Diophantine results. Its compactness mechanism is positivity of the limit of the stripped correction forest. The existence of a bounded valuation over each individual fixed forest also follows by compactness, but this alone gives no improved uniform estimate as the defect ceiling grows.

45. Exact local Cantor–Bendixson ranks and residue entropy

For either defect function d=δ° or d=δ_st on positive ternary-free cores, write E_D for the corresponding compact set. Iterating §44 gives E_D^{(k)}=E_{D−k}, so each y∈E_D has exact Cantor–Bendixson rank floor(D−d(y)) (rank zero means isolated in E_D). The entire space has largest point rank floor(D), attained at the formal unit; its next derivative is empty. The last nonempty derivative is the finite set E_{D−floor(D)}. These are exact arithmetic ranks, independent of the representation selected.

45.1 Global entropy exponent at fixed defect

Theorem. For fixed D≥0, the number of distinct residues of E_D modulo 3^m is Θ_D(m^{floor(D)}) as m→∞, for both ordinary and stable defect. Upper bound: choose fixed T sufficiently large that floor(D/γ_T)=floor(D) (possible since γ_T→1 and D is fixed). The ordinary truncation estimate of §41 then gives O_D((m+1)^{floor(D)}). For stable cores one may use §41 with its D-dependent constant J, or use compactness directly: the finitely many stripped forest polynomials, extended to the compact parameter product (N₀∪{∞})^q, have positive integer limits everywhere. Hence their ternary valuations are bounded by some J_D. Truncating each parameter at m+J_D determines the normalized residue. This gives the same bound. The argument handles the formal unit separately.

Lower bound. Let k=floor(D). For k=0 the unit supplies a residue. For k≥1 choose k distinct positive exponents in the integer interval (m/(2k),m/k), and form ∏_{i=1}^k(1+3^{v_i}). The displayed defect is <k≤D. In the ternary digit positions in that interval, the only contributing terms are the distinct singleton exponents; all terms using two or more exponents occur above the interval, and the constant term is one. Carries at higher positions cannot alter lower digits. Thus distinct k-element subsets give distinct residues modulo 3^m, and there are Ω_k(m^k) of them. Ordinary defect bounds stable defect, so this lower bound works for both.

45.2 Local entropy exponent at every core

Stronger theorem. Fix y∈E_D and put k=floor(D−d(y)). There exists a 3-adic clopen neighborhood V of y such that the number of residues modulo 3^m represented by E_D∩V is Θ_{D,y}(m^k). Thus the exact local residue-count exponent equals the Cantor–Bendixson rank of the point.

Proof of upper bound. For each of the finitely many stripped labelled forests take the closure K of its parameter tuples actually arising from the relevant optimal representations (ordinary, or stabilized). K is compact in (N₀∪{∞})^q. Map it continuously to Z₃^× by evaluating the positive limiting integer, and in the stable case dividing out its ternary valuation. For ordinary cores all original values are units, so the limits are units. For stable cores, every positive limit is nonzero and valuation is locally constant, ensuring continuity of the normalization. Include the unit as a separate one-point domain. Section 44 shows that each image lies in E_D and for every parameter point mapping to y, at most k coordinates can be infinite (take convergent original tuples, use the pruning inequality). The finite compact union of these domains covers E_D.

Around each preimage of y take an open neighborhood fixing every finite coordinate exactly; there are at most k remaining free coordinates. For stable normalization also restrict this neighborhood so the valuation of the evaluated polynomial is a fixed integer t. A finite subcover covers the compact fiber. The complement of the union of those neighborhoods in the compact domain has compact image avoiding y. Choose a clopen ball V around y disjoint from that image. Every point of E_D∩V therefore comes from one of the finitely many selected neighborhoods. Truncating the free coordinates at m for ordinary evaluation, or m+t for stable evaluation, gives O((m+1)^k) residues per neighborhood. All bounds depend on the fixed D,y and chosen finite cover.

For the lower bound, multiply y by the same products of k distinct unit corrections used in §45.1; their exponents tend to infinity with m, so all such products eventually lie in V. Subadditivity bounds the resulting ordinary or stable defect by d(y)+k≤D. Since y is a unit modulo 3^m, multiplying by it preserves the distinctness of the residues. The case k=0 uses y itself. This completes the exact local entropy theorem.

46. Modular lower certificates and the next-defect gap

For any 3-adic unit x, define b_m(x)=min{d(n): n positive ternary-free, n≡x mod 3^m}, using either ordinary formal-unit defect or stable defect. The minimum exists by the established real well-ordering of realized defects (with the unit included); there is always a positive representative. As m increases the sequence is nondecreasing.

If x is a positive integer, then b_m(x)=d(x) for all sufficiently large m. Indeed x is isolated in E_{d(x)} by the exact derivative theorem. Thus some ball around x contains no distinct integer with defect ≤d(x), while x itself is feasible at every precision. In particular the eventual minimizing representative is uniquely x. If x is not a positive integer, then b_m(x)→∞: otherwise a fixed compact E_D would meet every shrinking ball around x and hence contain x, contrary to its definition. This gives an exact arithmetic characterization of those 3-adic targets admitting uniformly low-defect approximations.

There is also an exact gap for the next representative: for a positive ternary-free y, let b_m^*(y)=inf{d(n): n≠y positive ternary-free, n≡y mod3^m}. Then lim_{m→∞}b_m^*(y)=d(y)+1. The upper bound follows from the products y(1+3^v), v≥m. If the lower limit were less than d(y)+1, a fixed D<d(y)+1 would contain infinitely many distinct approximants converging to y, forcing y∈E_{D−1}, a contradiction. This is the exact one-unit asymptotic separation between a core and its distinct increasingly precise approximants.

The modular bounds are theoretical: the topology does not itself supply the effective precision where equality first holds. For fixed defect and fixed modulus, earlier finite forest truncation supplies the finite residue computation in the ordinary case and bounded valuation supplies one in the stable case.

47. Exponent-space interpretation and remaining uniformity problem

The map (a mod2,a in Z₃)↦2^a is a topological group isomorphism from Z/2Z×Z₃ to Z₃^×, understood as the inverse limit of the bijections Z/(2·3^{m−1})Z→(Z/3^mZ)^× given by powers of 2. Pulling back the compact sets U_D,S_D gives countable compact subsets of the 3-adic exponent space with exactly the same derived-set hierarchy and local entropy exponents. This concerns allowable residues of all low-defect cores; it does not assert that all points of this pulled-back set are ordinary integer exponents or actual powers of two.

The established literature concerns real defect well-ordering and low-defect polynomial coverings, e.g. Harry Altman, Integer Complexity: Representing Numbers of Bounded Defect, https://arxiv.org/abs/1603.06122, and Altman–Arias de Reyna, Integer complexity: Stability and self-similarity, https://arxiv.org/abs/2111.00671. The 3-adic derivative proof above is self-contained from the earlier elementary forest ledger. Publication priority for this particular 3-adic formulation is not established.

Research limitation. Exact local and global entropy exponents here hold for fixed D. The finite covering multiplicities, neighborhood radii and hidden valuation constants may grow rapidly with D. Thus the theorem does not yet eliminate the D² term in the growing-defect stable residue count of §41 or improve the √log a density-one stable bound to ln a/ln ln a. A natural next target is quantitative control of the finite preimage covers and of the normalization map near its high-valuation strata. No numerical searches, new finite power certificates, or resolution of the pure/mixed conjectures are claimed.

48. Valuation-jump normalization for positive correction forests

This continuation improves the growing-defect stable residue bound of §41.2 without using the stabilization-index estimate of §11. It isolates exact equality constraints when a partial evaluation gains ternary valuation. Ordinary low-defect polynomial representations are established in the literature (Altman, Integer Complexity: Representing Numbers of Bounded Defect, arXiv:1603.06122); the following normalization argument is a deduction from the uniform elementary forest count in §3. Publication priority for the new deductions is not established.

48.1 Forced valuation increases and prefix truncation

Let f(x₁,…,x_q) be a polynomial of a fixed coefficient-labelled correction forest after omitting the external ternary multiplier. It is multilinear, has nonnegative integer coefficients, and has strictly positive constant term. Put L=max(1,ceil(log₃ f(1,…,1))). For an exponent tuple v⃗≥0 choose a permutation of the variables so that v₁≤⋯≤v_q (ties arbitrary). Define W_i=f(3^{v₁},…,3^{v_i},0,…,0), t_i=v₃(W_i), and S_i=L+Σ_{h≤i}v_h. All W_i are positive, and W_i≤f(1,…,1)3^{Σ_{h≤i}v_h}≤3^{S_i}; consequently t_i≤S_i.

By multilinearity W_i=W_{i−1}+B_i3^{v_i}, where B_i is a nonnegative integer determined by previously inserted variables. If B_i=0 then no valuation increase occurs. If t_i>t_{i−1}, the two summands must have equal valuation, hence v_i=t_{i−1}−v₃(B_i). Thus each strict valuation increase, called a jump, admits at most one exponent choice for a given preceding tuple. This is an exact equality constraint, not an assumption that valuations are independent.

For target residue precision m≥1, stop immediately before the first index i with v_i≥m+t_{i−1}, or evaluate all q parameters if no such index exists. Every monomial omitted from W_{i−1} contains at least one of the remaining variables; by sorted order its evaluation is divisible by 3^{m+t_{i−1}}. Hence W_q≡W_{i−1} mod 3^{m+t_{i−1}}, with exactly the same valuation t_{i−1}, and the ternary-free cores agree modulo 3^m. The retained prefix, its variable order and its values therefore suffice to determine the normalized residue. No upper bound on the actual stabilization exponent is needed. If v_i>t_{i−1}, the same argument at precision one shows no later insertion can change that valuation at all.

48.2 Refined stabilization bound from the number of jumps

Suppose the full sorted tuple has k strict valuation increases. If k=0 its final valuation is at most L. Otherwise let g₀,…,g_{k−1} count the non-increase steps preceding the successive jumps. Before the final jump all parameters satisfy v_i≤t_{i−1}, since any violation permanently freezes the valuation. In a block of g non-increase steps followed by a jump, every inserted parameter is at most the valuation at the beginning of the block, hence at most the starting S. The potential S=L+Σv therefore increases by at most a factor g+2. Applying this over the k blocks bounds the valuation at the final jump; subsequent non-increase steps cannot raise it. Since Σ(g_i+1)≤q, the arithmetic-geometric mean inequality gives

v₃(W_q)≤L∏_{i=0}^{k−1}(g_i+2)≤L(1+q/k)^k  (k≥1).

For k=0 interpret the factor as one. In particular this is ≤L·2^q, and for a fixed k is polynomial in q. In a labelled forest at defect ceiling D and fixed T, q≤Q=⌊D/γ_T⌋ and L=O_T(D+1). To justify the coefficient height bound, evaluate the forest at all variables equal to 1. A displayed expression then costs at most the sum of discarded correction costs, the cost of the nonzero-defect stops, and at most q+1 literal units to fill otherwise empty products. These are O_T(D+1) by §3; the growth bound controls f(1,…,1).

For a ternary-free y>1 at its first stabilization exponent j_*(y), every optimal representation of 3^{j_*}y has no external explicit power of three, since deleting one would attain stabilization earlier. Consequently its first stabilization index is the valuation of a stripped forest as above. In particular, a first stabilized representation with k jumps satisfies j_*(y)≤O_T(D+1)(1+Q/k)^k. This does not uniformly bound k by a constant. At growing D, if j_*≥exp(cD) for a fixed c>0 along a family, this inequality forces k=Ω_{T,c}(D): for k=o(D), k ln(1+Q/k)=o(D), contradicting the exponential size. Thus exponential hidden ternary valuation requires a positive proportion of exact parameter equalities.

49. Improved uniform stable residue entropy

We now count normalized residues directly by the prefix procedure. Set c=log₂(3/2) and α=1/[4(1−c/2)]≈0.35335. The principal result is the following uniform estimate for m≥1, D≥0 and fixed T≥6:

|R_D^st(m)| ≤ 1+ exp(O_T((D+1)ln(D+2))) (m+O_T(D+1))^Q · 2^{αQ²},    Q=⌊D/γ_T⌋.

More precisely the O_T term in the base can be replaced by a fixed positive multiple of D+1. This improves the coefficient of the quadratic loss in the earlier stable residue count; it does not remove that loss.

49.1 Counting a fixed labelled forest

Fix one sorted variable order and one retained prefix of length s≤q. Suppose it contains k jump steps, and g₀,…,g_k non-increase steps in the consecutive blocks before, between and after the jumps. Write F=Σg_i=s−k and A=m+L+1. At the start of a block let M=m+S+1. Throughout its non-increase steps t is at most its starting value, which is ≤S at the start. Every retained non-increase exponent is strictly below m+t before insertion by the stopping rule; therefore each has at most M possibilities. The jump step, if present, is forced and its exponent is at most that starting valuation. After a block of g non-increase steps followed by a jump, the new M is at most (g+2) times the old M, since the sum of its inserted exponents is at most (g+1)M.

It follows that for this jump pattern, the number of possible normalized residues is at most A^F ∏_{i=0}^k [∏_{h<i}(g_h+2)]^{g_i}. For i=k this counts the final non-increase block without charging a nonexistent jump. This is an upper bound even when a chosen prefix is not actually optimal or violates the prescribed jump pattern, since counting extra possibilities can only enlarge the bound.

Taking binary logarithms of the product factor, use log₂(g+2)≤1+c g for every integer g≥0 (concavity gives the decreasing successive increments, with equality at g=0,1). Therefore the exponent is bounded by Σ_i i g_i+cΣ_{h<i}g_hg_i ≤ kF+cF²/2 = sF−(1−c/2)F² ≤ αs² ≤ αq². The last step maximizes a quadratic over F≥0. Hence each fixed pattern contributes at most A^q2^{αq²}.

There are at most q! variable orders, at most q+1 prefix lengths, and at most 2^q jump patterns. Counting over these choices, then over the exp(K_T(D+1)) coefficient-labelled forests of §3, gives the stated bound because q≤Q and L=O_T(D+1). The extra unit residue covers the formal core y=1. Every stable core has an optimal stabilized representative; omitting its external ternary factor leaves the same core and a forest of defect ≤D. This proves coverage without invoking a quantitative bound on stabilization time.

49.2 Bounded-jump strata recover larger defect scales

For any fixed nonnegative integer k, restrict to stable cores admitting a defect-efficient forest with at most k jumps in a sorted full evaluation. By §48.2 its valuation after stripping the external factor is O_{T,k}((D+1)^{k+1}). Ordinary truncation of each internal exponent at m plus this valuation bound determines its normalized residue modulo 3^m. There is no need to enumerate sorted orders or jump patterns for this truncation. Thus this restricted set of residues has size at most

1+exp(K_T(D+1))(m+O_{T,k}((D+1)^{k+1}))^Q.

In particular the zero-jump stratum has the same leading D ln m entropy as ordinary ternary-free values for D=o(m). More generally for D proportional to ln X/ln ln X and m comparable to ln X, the leading upper bound on log residue count is at most (k+1)D ln ln X/γ_T+o(ln X). This yields a conditional density-one bound on stable cores admitting bounded-jump optimal stabilized representations; it is not an unconditional bound on all stable defect.

50. Quantitative consequence for mixed-power endpoints

Let B>1 and A≥1 be integers coprime to 3. As in §42, ord_{3^m}(B) is comparable to 3^m with a constant depending on B, by LTE. Set m=floor(log₃ X). Then for a≤X the number of exponents whose residue A B^a belongs to a given residue set modulo 3^m is bounded by a constant depending only on B times the cardinality of that set (uniformly in A and the starting point of any length-X exponent interval).

Fix 0<η<1. Put D_X=(1−η)α^{−1/2}√(log₂ X) and choose fixed T with γ_T>1−η. In §49 the log of the subexponential prefactor and the term Q ln(m+O_T(D+1)) are o(ln X). The leading quadratic term satisfies αQ² ln2 ≤ ((1−η)/γ_T)² ln X, with coefficient strictly below one. Consequently there exists c_η>0 such that

#{a≤X: δ_st(A B^a)≤(1−η)α^{−1/2}√(log₂ X)}=O_{B,η}(X^{1−c_η}).

This implies on a density-one set of a for fixed A,B, δ_st(A B^a)≥(1−η)α^{−1/2}√(log₂ a), with α^{−1/2}=√(4−2log₂(3/2))≈1.6823. In particular for B=2,A=1 it gives the simultaneous bound for every b≥0:

C(2^a3^b) ≥ 3log₃(2^a3^b)+(1−η)α^{−1/2}√(log₂ a).

This improves the leading constant one from §42.2 to approximately 1.6823. It leaves the asymptotic growth class unchanged. The improvement follows from forced valuation increases, not a new numerical complexity computation.

For the bounded-jump stratum of §49.2, take instead D_X=(1−η)ln X/[(k+1)ln ln X] and γ_T>1−η. The same residue argument shows that the number of a≤X with δ_st(A B^a)≤D_X and an optimal stabilized forest having at most k jumps is O_{B,k,η}(X^{1−c}). In particular, outside a density-zero set, a low-stable-defect core at that larger scale cannot admit such a bounded-jump optimum. The theorem does not imply that every low-defect core has a bounded-jump forest.

51. Research limits and next questions

The new mechanism turns an increase of ternary precision into an exact forced exponent, with an explicit bound on the hidden valuation in terms of how many such constraints occur. It improves the uniform stable residue entropy coefficient and the density-one mixed-power lower bound, and recovers the ordinary entropy scale for the zero-jump stratum. To remove the full quadratic loss one needs an additional restriction on the many non-increase steps between successive jumps, or on the existence of high-jump optimal forests. The present combinatorial estimate does not establish that restriction. The powers-of-two and mixed-power conjectures remain open; no new finite exponent certificate, search over expression trees, or publication-priority claim is made.

# Gram geometry of read-once expression trees

**Status:** symbolic results with reproducible finite checks; global power conjectures remain open.

## 1. Conventions and prior context

An expression tree T has L leaves labelled 1 and binary internal gates + or ×. Its supplied cost is L and its numerical value is N. C(N) is minimum supplied cost. An expression is reduced when neither factor of any multiplication has value 1; all optimal expressions are reduced. Replace leaves with distinct indeterminates to obtain the read-once multilinear polynomial F_T. Its monomial support has cardinality N, with all coefficients 1. Let d be the number of addition gates. Define

$$r(T)=\min_{\epsilon\in\{\pm1\}^L:F_T(\epsilon)\ne0}v_2(F_T(\epsilon)),\qquad \delta(T)=L-3\log_3 N.$$

Valuation of zero is infinity. The usual growth bound $N\le 3^{L/3}$ gives $\delta\ge0$. We write A,B for child values as well as child trees when clear.

Project antecedents: `05 Research notes and transcripts/Research guide.md`, `Integer-complexity-research-dump.txt` (cograph observation and signed evaluation theory), and the separate notes `conservation-and-entropy-in-expression-trees.md`, `integral-smith-layers-of-expression-trees.md`, `balanced-subspace-rank-bounds.md`, and `centered-phase-gluing-for-minimal-counterexamples.md`. The new Gram matrix is distinct from the earlier multiplication operator on the integral sign group algebra. The project index reports local verification through binary exponent 134 and mixed binary exponent 77 for arbitrary ternary exponent, with scope and independent-replication limitations as in the index. Those certificates are not re-audited here.

## 2. Cograph and intrinsic monomial coordinates

Connect two leaf vertices when some monomial contains them both. At addition the graph is disjoint union; at multiplication it is graph join. Thus it is a cograph. Monomials are exactly its maximal cliques by induction. Conversely each cograph arises recursively this way. Connected components recover flattened additive operands; complement components recover flattened multiplicative operands. The alternating cotree is uniquely determined up to associativity and commutativity. Therefore

$$ C(n)=\min\{|V(G)|:G\text{ a cograph with exactly }n\text{ maximal cliques}\}.$$

Sample a monomial by visiting both children at a product and choosing one at a sum. Let R_v be visitation of node v and Z_v the indicator of selecting its right branch, for each additive gate. At the root R=1; at a product both child visitation indicators equal R_v; at addition they are R_v-Z_v and Z_v. Hence every monomial is uniquely represented by a binary vector Z of length d, with inequalities 0≤Z_v≤R_v. Each R_v is integral affine in earlier Z coordinates. The leaf incidence coordinates are integral affine functions of Z. Conversely, for any subtree one can choose a set of leaves meeting every local monomial exactly once (at products choose one child, at additions take both such sets). Use this on the right subtree of gate v to realize Z_v as the sum of the corresponding leaf-incidence coordinates. The two coordinate models are integrally affinely equivalent on their affine spans. The first-order basis constructed below proves affine dimension d.

## 3. Covariance factorization and first-order Gram determinant

Use the uniform law on monomials. At an additive gate let q_v=Pr(R_v=1), p_v=B_v/(A_v+B_v). Then Y_v=Z_v-p_vR_v has mean zero and variance q_v p_v(1-p_v). Distinct Y variables are uncorrelated: for an ancestor and descendant condition on the decisions before the descendant; for distinct branches use conditional independence at products or mutual exclusion at additions. The transformation from Z to Y has triangular linear part with determinant one. Consequently

$$\det\operatorname{Cov}(Z)=\prod_{v\text{ add}}q_vp_v(1-p_v).$$

This complements the existing entropy formula $\log N=\sum_v q_v h(p_v)$, where h is binary entropy with natural logs.

Let M have rows (1,Z) and K=M^t M. Put D=det K. Schur complementation gives

$$ D(T)=N^{d+1}\det\operatorname{Cov}(Z).$$

All q,p,1-p are positive, so K is positive definite, and D is a positive integer. At a leaf D=1. At an addition, change the intercept and root-choice columns to the left and right block indicators; the remaining columns already vanish on the opposite block. This is an integral unimodular change of columns, giving $K_{A+B}\cong K_A\oplus K_B$ and

$$D(A+B)=D(A)D(B).$$

At multiplication the child Z vectors are independent, so the covariance matrix splits. With child additive dimensions d_A,d_B,

$$D(AB)=A^{d_B}B^{d_A}D(A)D(B).$$

For every prime p the valuation ledger is therefore

$$J_p(T):=v_p(D(T))=\sum_{v\text{ mult}}[d_{B_v}v_p(A_v)+d_{A_v}v_p(B_v)].$$

This is computable without expanding the polynomial.

## 4. Robust binary divisibility and Gram slack

The signed evaluation characters of Z are also leaf sign characters by the integral coordinate realization above. In particular N is divisible by 2^r, the first moments s_i=ΣZ_i by 2^{r-1} for r≥1, and second moments Q_ij=ΣZ_iZ_j by 2^{r-2} for r≥2. Expand character sums or use finite differences. Factoring powers of 2 from rows and columns gives

$$J_2(T)\ge (d+1)r-2d,\qquad r\le\left\lfloor\frac{J_2+2d}{d+1}\right\rfloor.$$

For r≥2, factor 2^{r-2} from each row, then 2 from the intercept row and column. For r=0,1 the bound is automatic (the d=0 case is r=0).

Write J=J_2 and define σ=J+2d-(d+1)r≥0. A canonical product of k binary atoms has d=r=k, J=k(k-1), σ=0.

**Robust valuation recursion.** r(AB)=r_A+r_B and r(A+B)=1 if A,B are odd, otherwise min(r_A,r_B). For an even-valued tree there is a signed evaluation divisible by 2^{r+1}, possibly zero. Prove this simultaneous assertion by induction: products use a high-divisibility choice in an even factor; an odd-odd sum admits both a value 2 mod 4 and a value 0 mod 4 by independently reversing one operand's sign. Every expression admits sign reversal by flipping a set of leaves meeting each monomial exactly once. For an even-even sum with unequal minima choose a minimum from the lower child to attain the minimum, and its higher-divisibility choice to exceed it. For equal minima choose one minimum and one higher-divisibility value to attain it, and both higher values to exceed it. An odd-even sum is always odd. The recursion also gives r≤L/2 by induction.

With a=v_2(A), b=v_2(B), substitution yields exact identities:

$$\sigma(AB)=\sigma_A+\sigma_B+d_B(a-r_A)+d_A(b-r_B).$$

$$\sigma(A+B)=\sigma_A+\sigma_B+2+(d_A+1)(r_A-r)+(d_B+1)(r_B-r).$$

At odd-odd sums the latter reduces to J_A+J_B+d_A+d_B. At all other sums it increases by at least two over the sum of child slacks.

**Rigidity.** In a reduced tree σ=0 exactly for the singleton or products of binary atoms 1+1. Products must have both children of zero slack; odd-odd sums with zero slack have both d_A=d_B=0, which forces singleton children in the reduced model; every other sum has positive slack. The converse follows from the product formula.

**Stability.** Let e count additive gates other than direct binary atoms, and g count direct binary atoms. Then e≤σ: at multiplication apply induction; at a non-odd-odd addition the slack increases by at least two; at an exceptional odd-odd addition, at least one child is nontrivial and contains at least one binary atom, so e≤d_A+d_B≤σ. For reduced trees with N>1, every leaf not in a binary atom attaches to an exceptional sum, and each such gate has at most one leaf child. Hence L−2g≤e≤σ, or g≥ceil((L−σ)/2). The singleton is excluded from this leaf bound. Near-zero slack forces most leaves into binary atoms, not necessarily exposed factors.

## 5. First-order rank and local Smith spectra

Write $K_A=\begin{pmatrix}A&s_A^t\\s_A&Q_A\end{pmatrix}$. The product is

$$K_{AB}=\begin{pmatrix}AB&Bs_A^t&As_B^t\\ Bs_A&BQ_A&s_As_B^t\\ As_B&s_Bs_A^t&AQ_B\end{pmatrix}.$$

At addition the p-adic Smith spectra concatenate and ranks add. If B is a p-adic unit, center B's coordinate columns by subtracting (s_B/B) times the intercept. This is a congruence over Z_p to

$$BK_A\oplus A(Q_B-s_Bs_B^t/B).$$

If the spectra of A,B are (α_0,…,α_dA) and (0,β_1,…,β_dB), the product's valuation list is the multiset union of the α's and v_p(A)+β_i. This includes the case of two units. If both A and B are divisible by p, only the cross block s_A s_B^t and its transpose survive mod p: rank two when both vectors are nonzero, zero otherwise. Thus the rank recursion is complete: both units give ρ_A+ρ_B−1, just B unit gives ρ_A, just A unit gives ρ_B, both nonunits give 0 or 2. Full Smith factors in the both-nonunit case remain open.

## 6. Full integral basis, degree filtration, and higher determinants

Define a family B_T of subsets of additive gates. At a leaf B={∅}. At a product take all unions of a child basis subset from each child. At an addition with new gate v, take B_A∪B_B∪{{v}}, identifying the empty set. Evaluate basis monomials Z_S=∏_{i∈S} Z_i on the monomial support. Their evaluation matrix is square unimodular: at products it is a Kronecker product; at sums the intercept/root-choice column change splits the two child matrices. This proves an integral basis for all integer-valued functions on the support, |B_T|=N. Every arbitrary coordinate monomial is zero or reduces to a basis monomial of at most its original degree: at addition mixed child subsets vanish and the root coordinate is zero on the left and one on the right; use induction, and at multiplication combine the child reductions.

The basis-degree polynomial H_T(t)=Σ_{S∈B_T}t^{|S|} obeys

$$H_1=1,\quad H_{A+B}=H_A+H_B-1+t,\quad H_{AB}=H_AH_B.$$

H(1)=N and [t]H=d. Canonical mixed powers give (1+t)^a(1+2t)^b. This polynomial describes the filtered function-space dimensions; it is not the Ehrhart polynomial.

Let K^(q) be the Gram submatrix for degrees ≤q; D(q)=det K^(q), D(−1)=1, Δ(q)=D(q)/D(q−1), h_i=[t^i]H. Then D(0)=N and the full determinant equals 1. For q≥1 the sum rule is D_{A+B}(q)=D_A(q)D_B(q). At multiplication, perform graded Gram–Schmidt in the children. Tensor products of orthogonal vectors are orthogonal, their squared norms multiply, and the basis changes respect the degree filtration with determinant one. Hence

$$D_{AB}(q)=\prod_{i+j\le q}\Delta_A(i)^{h_B(j)}\Delta_B(j)^{h_A(i)}.$$

The determinant ratios are positive rational numbers, not necessarily integers.

For m(S)=ΣZ_S, Walsh expansion is F(h)=Σ_{S⊆supp h} (−2)^{|S|}m(S), up to an irrelevant global sign when using leaf rather than intrinsic characters. Conversely finite differences recover (−2)^|S|m(S). All leaf characters restrict to intrinsic affine characters because leaf incidence is affine in Z. Therefore

$$r=\min_{S\in B_T}(|S|+v_2(m(S))).$$

For n_q=Σ_{i≤q}h_i and w_q=Σ_{i≤q}i h_i, entries of K^(q) have valuation at least r−|S|−|U|. The Leibniz formula gives

$$r\le\left\lfloor\frac{v_2(D(q))+2w_q}{n_q}\right\rfloor.$$

At full degree, r≤2H'(1)/H(1). These are generalizations, not proved numerical improvements; finite checks below find none stricter than first order through seven leaves.

## 7. Lattice polytopes

P_T=conv{Z} is an integral product at multiplication, and an integral join at addition (the root coordinate is the join parameter and the two blocks have disjoint coordinate supports). For the Ehrhart counting function E_T(k)=|kP_T∩Z^d|,

$$E_{AB}(k)=E_A(k)E_B(k),\qquad E_{A+B}(k)=\sum_{j=0}^k E_A(j)E_B(k-j).$$

Indeed the integral root-coordinate slice j has independent child dilations j and k−j. By induction every lattice point in kP_T decomposes into k monomial vectors: combine child decompositions at a product, and concatenate the two lists at a sum. This proves the integer decomposition property.

## 8. Sharp coupling of Gram slack and classical defect

Let t(T) count binary atoms exposed as factors in the flattened maximal multiplicative region of the root; a binary atom itself counts as one. At other sums t=0. At products t adds. Define

$$\eta=2-3\log_3 2,\quad \alpha=2-\eta,\quad \lambda=\frac{2}{2+\eta},\quad c=1-\lambda\eta.$$

Thus η≈0.10721074, λ≈0.94912197, c≈0.89824393, and δ°=δ−ηt≥0. Here δ° is the remaining defect after factor extraction, zero if all factors removed.

**Theorem.** Every reduced expression, including a singleton, satisfies

$$\frac{L-2t}{2}\le \sigma+\lambda(\delta-\eta t).$$

Equivalently $t\ge\max(0,\lceil(L/2-\sigma-\lambda\delta)/c\rceil)$. The constant λ is sharp among all reduced trees when the coefficient of σ is one.

**Proof.** Set P=σ+λδ°+t−L/2. At a singleton P=λ−1/2>0, and at a binary atom P=0. At a product P is superadditive by the slack recursion and the additivity of all other terms. At an exceptional odd-odd sum, σ=J_A+J_B+d_A+d_B≥L/2: for nontrivial reduced children every leaf is attached to an addition, and an odd-valued nontrivial child cannot have every leaf paired in binary atoms (a tree built entirely from even binary atoms has even value). Thus such a child has L_i≤2d_i−1, accommodating a singleton odd sibling. δ≥0 finishes this case.

For any remaining sum order A≤B, and put u=r_B−r≥0. Then σ_T−σ_B≥2+(d_B+1)u, δ_T−δ_B=L_A−α log_2(1+A/B), and t_B≤r_B≤r_A+u≤L_A/2+u. Therefore

$$P_T-P_B\ge2+(d_B+1)u+(\lambda-1/2)L_A-ct_B-\lambda\alpha\log_2(1+A/B).$$

Since λ−1/2=c/2 and log_2(1+A/B)≤1, the right-hand side is at least 2−λα+(d_B+λη)u>0. Induction completes the proof.

**Sharpness.** For T_m=2^m+2^m with canonical children, L=4m, t=0, σ=2, δ=(2+η)m−α. Then (L/2−σ)/δ→λ. These are nonoptimal, leaving room for an optimal-tree improvement.

## 9. Descent and counterexample implications

If an optimal tree for N>2 satisfies σ+λδ<L/2, the coupling theorem forces an exposed binary factor. Removing it and using optimality gives C(N)=2+C(N/2). For a least counterexample to C(2^k)=2k, write s=2k−C(2^k)>0. Its root is additive (a multiplicative root would split into smaller powers), L=2k−s, δ=ηk−s, t=0. Hence

$$\sigma\ge ck+(\lambda-1/2)s.$$

Likewise for a least numerical mixed-power counterexample to C(2^a3^b)=2a+3b, with positive saving s,

$$\sigma\ge ca+\tfrac32b+(\lambda-1/2)s.$$

At an optimal additive root 2^k=A+B>4 with A≤B, the two children cannot both expose binary factors: factoring the common 2 saves at least one leaf (allowing a factor 1 to be replaced by a singleton when necessary). Since v_2(A)=v_2(B)≤log_2 A, this implies t_A+t_B≤log_2 A. Also δ_A+δ_B=δ_T−α log_2 A+α log_2(1+A/B). Applying the coupled theorem separately and using λα=2c yields

$$\sigma_A+\sigma_B\ge c(k+\log_2 A)+(\lambda-1/2)s-2c\log_2(1+A/B).$$

Thus the children already carry substantial slack before the root adds its own contribution. These are necessary restrictions, not a contradiction. A useful *upper* bound for σ on the remaining counterexample families is not established.

## 10. Reproducible computational evidence

Two accompanying dependency-free Python 3 scripts were executed on 12 December 2026. These replace earlier unsupported descriptions of computations with actual reproducible results.

- `gram-matrix-check.py`: all 10,067 ordered binary expression trees through seven leaves, including multiplication by 1; explicit monomial coordinate matrices and signed leaf evaluations. 30,201 rank tests (primes 2,3,5); 5,039 cases where the rounded first-order bound equals robust valuation; no violations of determinant/rank recursions, exact moment formula, full unimodularity determinant, or higher-degree inequalities. No strictly improved higher-degree numerical bound observed. Counts include the singleton. The first-order sharp count refers to the integer-rounded inequality, not necessarily zero slack. The earlier conversational rank count 30,198 omitted the singleton's three tests.
- `gram-tree-check.py`: exact multiplicity enumeration of reduced ordered trees by invariant state; 403,758 trees through twelve leaves, 65 equality cases in the coupled inequality. Through eighteen leaves, 33,745 cost-indexed distinct states, including 1,923 nonleaf optimal states. The classical defect checks use floating logarithms with tolerance 10^−8; the symbolic proof does not depend on numerical tolerance. Robust valuation for this larger search is calculated from the proved recurrence, not by expanding every signed evaluation. Optimality of a state is determined by the first supplied cost at which its value appears, which is exhaustive in this cost range.

## 11. Open problems and next research targets

**Conjecture (optimal-tree defect-free coupling).** For every optimal expression with N>1, $L-2t\le2\sigma$. No violations in the 1,923 optimal states above. This remains unproved. If true, σ<L/2 forces exposed-factor descent for N>2, and a least pure-power counterexample requires σ≥k−s/2. The principal difficulty is a balanced even-even additive gate: hiding many binary factors may add very little slack. Optimality forbids the elementary sharpness family but has not been shown to exclude all such hidden configurations.

Further directions:

1. Complete the p-adic Smith composition rule when both product operands are p-divisible, perhaps by recording a marked intercept vector and its position in the Smith filtration, not merely the invariant factors.
2. Couple the new Gram valuations to the previously developed prime-current and carry-cut theory. Look for bounds on σ rather than only more lower bounds.
3. Analyze the degree-filtered Smith spectra (not just determinants), and determine whether they detect obstructions absent from first-order geometry. The explicit unimodular full basis supplies a natural endpoint.
4. Seek normal forms of optimal additive roots and rewrite rules that exclude the low-slack hiding mechanisms. In particular, investigate the defect-free coupling conjecture and stronger conditional versions restricted to equal-valuation root operands.
5. Determine the relation to known cograph, read-once polynomial, lattice-polytope and integer-complexity literature before making any novelty or publication claim.

## Scope and audit notes

This is a compilation of the general-tree, full-Gram, and coupling discussion, with proofs and a reproducible check. The previously displayed stability claim L−2g≤σ needs the explicit non-singleton condition, and the earlier count of modular-rank tests was corrected. No global power-of-two or mixed-power conjecture is claimed proved. No external literature novelty search or independent audit of the Drive certificate archives has been completed. The original archive is unchanged.

# Smooth phase cohomology and integral Smith obstructions for integer complexity

**Scope:** Consolidation and audit of the smooth-phase / cohomological research thread.  
**Status:** Exact structural identities and necessary conditions; neither the powers-of-two nor the mixed-power conjecture is proved.

## 1. Context and conventions

Write C(n) for integer complexity, using only ones, addition, multiplication and parentheses. For a particular expression tree T, write N=N(T), L=L(T), d=d(T), where d counts addition gates. Leaves have value 1. A cost-optimal expression contains no multiplication by a value-one factor; the identities in this note also allow such redundant factors unless stated otherwise. A mixed-power counterexample means N=2^a 3^b with C(N)=2a+3b-s, s a positive integer. Choose the least counterexample under an ordering for which proper nontrivial smooth factors precede the endpoint. Every optimal tree for it has an additive root N=A+B with optimal children; otherwise minimality contradicts the saving. The pure power-of-two case is b=0.

The earlier project documents establish the intrinsic sign quotient, signed moment and geometric gap invariants, partial Smith splitting, augmentation and integral Mayer–Vietoris constructions. This note uses their notation where convenient. In particular, let η=2−3 log_3 2≈0.107211 and r_B^{rob} denote the minimum binary valuation among nonzero signed evaluations of B. Using the prior robust growth bound C(B)≥3 log_3 B+η r_B^{rob}, one obtains, for A≤B,

$$C(A)\le \eta(a-r_B^{rob})-s+3\log_3(N/B).$$

The robust growth theorem is an imported premise from the previous research, not reproved here. The weaker bound with r_B^{rob}=0 follows directly from the classical maximum-value inequality. This note uses r without a superscript only for **binary curvature half-rank**, a different invariant.

## 2. Intrinsic phase torus and critical points

Associate a distinct phase variable to each addition node. Recursively set

$$P_1=1,\qquad P_{AB}=P_AP_B,\qquad P_{A+B}=P_A+zP_B,$$

with disjoint child variables and a new z at addition. The polynomial is multiaffine with distinct unit-coefficient monomials, and has N monomials. Each variable is on S¹. Thus M_T=(S¹)^d, with integral cohomology Λ*(Z^d). Restriction to z_i=±1 gives the intrinsic sign evaluations. At the all-positive phase P_T=N. This is the unique phase attaining magnitude N: inductively, equality in the triangle inequality requires child maxima and alignment at each addition.

Set h_T=log|P_T| on its nonzero locus. A phase is *tree-regular* if every subtree is nonzero there. At a product, h=h_A+h_B and Hessians split. At a sum, use the local relative angle ψ=arg z+arg P_B−arg P_A, which is a smooth change of coordinates when both children are nonzero. Then

$$|P_T|^2=r_A^2+r_B^2+2r_Ar_B\cos\psi,\qquad r_A=|P_A|,\ r_B=|P_B|.$$

At a tree-regular critical point ψ=0 or π. Put u=r_A, v=±r_B according to the alignment, and w_A=u/(u+v), w_B=v/(u+v). Since P_T≠0, the denominator is nonzero. Differentiation forces both child gradients to vanish; in the local coordinates the Hessian is congruent to

$$H_T\sim w_AH_A\oplus w_BH_B\oplus[-w_Aw_B].\tag{2.1}$$

**Theorem 2.1.** Every tree-regular critical point of h_T is an intrinsic sign point and is nondegenerate. Conversely, every tree-regular sign point is critical.

Proof: induct using (2.1) and the product decomposition. At an addition the relative sign forces the new phase to be ±1 when child evaluations are real. All weights and their product are nonzero, so nondegeneracy propagates. Conversely, at a sign point conjugation symmetry makes the gradient vanish. The leaf is a zero-dimensional base case. Critical points with zero subtrees are not included.

At the destructive root with all internal phases constructive and A<B, the magnitude is B−A=N−2A. The Hessian has d_B negative and d_A+1 positive eigenvalues. Thus the superlevel handle has index d_A+1 (the Morse index of −h), and

$$d_A+1\le C(A)\le\eta(a-r_B^{rob})-s+3\log_3(N/B).\tag{2.2}$$

For A=1 the handle index is one. This is local; simultaneous critical points can interact, so one must not infer global Betti changes solely from an index count.

## 3. Exact initial superlevel filtration

For an addition gate v with ordinary child values A_v,B_v, define c_v as the product of the ordinary values of sibling branches at every multiplicative ancestor of v. Set q_v=c_v min(A_v,B_v) and m_T=min_v q_v, provided d>0. These are positive integers. Define

$$X_t(T)=\{\theta\in M_T:|P_T(e^{i\theta})|\ge t\}.$$

**Theorem 3.1.** The largest magnitude at a nonconstructive intrinsic sign point is N−2m_T. For N−2m_T<t<N, X_t(T) is diffeomorphic to a closed d-ball. At t=N−2m_T, H¹(X_t;Z) is nonzero.

Proof: the signed gap propagates at a product by multiplying the child gap by the other ordinary value and at a sum by taking the minimum of the two child gaps and twice the smaller ordinary operand. The upper bound follows from the triangle inequality when a child is nonmaximal, and from |A−B| when both child magnitudes are maximal but alignment is destructive. Flipping a single gate attains the resulting minimum gap (the phase may be assigned to either child by changing the phase convention; equivalently propagate alignment after taking magnitudes). For a gate realizing the global minimum, its loss does not exceed its contribution in the full expression; explicit one-coordinate calculation below gives the same result. If a subtree U vanishes, the magnitude of the entire expression is ≤N−c_U N(U), where c_U is the analogous context weight. Any vanishing subtree contains an addition gate v with 2q_v≤c_U N(U), by positivity of the surrounding expression. Thus no subtree vanishes above N−2m_T. Theorem 2.1 and the signed gap imply that there is no other critical point above this level. The Morse lemma near the maximum and gradient flow through the compact critical-point-free bands prove the ball statement.

For the final assertion, a phase circle at a gate v attaining m_T can be chosen to rotate the smaller operand, with all other relative alignments adjusted constructively as necessary. In the global expression polynomial, fixing the other variables gives an affine polynomial with coefficient weights; if the chosen gate's phase is on its larger child, use the alternative phase convention at that gate. The smaller-child convention is obtained by an integral torus coordinate change: rephase the subtree by the gate variable and compensate at each additive ancestor's relative phase (and propagate through multiplicative ancestors). With this convention the full polynomial on the circle is N−q_v+q_v e^{iθ}. The circle has minimum magnitude N−2q_v and maps to a primitive nonzero class in H_1(M_T;Z). Consequently the restricted ambient H¹ is nonzero at the threshold. This argument also applies at t=0, when X_0=M_T. □

**Simultaneous persistence.** Choose the smaller-child phase convention at every gate from the beginning. The coordinate loops are independent in ambient H_1; the coordinate loop at v lies in X_t whenever 2q_v≤N−t. Therefore

$$b_1(X_t)\ge\#\{v:2q_v\le N-t\}.\tag{3.1}$$

For N=1+B the root contribution is 1 and hence the first nontrivial threshold is N−2. The entire cohomology ring at later levels can carry information not present in (3.1).

## 4. Singleton-root Mayer–Vietoris and the cup-product ring

Take P_T=1+zP_B and t>1. All points in X_t have P_B≠0. Change the circle coordinate to e^{iψ}=zP_B/|P_B|. Put Y_+=X_{t−1}(B) and Y_−=X_{t+1}(B), with inclusion i:Y_−→Y_+. Fibers of X_t→Y_+ are closed arcs centered at ψ=0, expanding to the whole circle exactly over Y_−. Below Y_+ the fiber is empty.

**Theorem 4.1.** If t+1 is a regular value of |P_B| on its nonzero locus (including the case where its inverse image is empty), then there is a split graded integral group isomorphism

$$H^k(X_t(T))\cong H^k(Y_+)\oplus H^{k-1}(Y_-).\tag{4.1}$$

The cohomology ring is the square-zero extension of H*(Y_+) by its restriction module H*(Y_−) shifted in degree by one. Write its elements as α+uβ, where |u|=1 is a formal shift. With consistent orientation of the shift,

$$\alpha\smile(u\beta)=(-1)^{|\alpha|}u(i^*\alpha\smile\beta),\qquad (u\beta)\smile(u\gamma)=0.\tag{4.2}$$

Proof: cover by the complement of the destructive phase and a small open neighborhood of the destructive phase. The former retracts onto Y_+ by contracting arcs. The latter retracts onto Y_−, using a collar gradient flow at the regular level t+1 to increase |P_B| where necessary (and then contract the short interval about π). Their overlap retracts onto two disjoint copies of Y_−. The restriction-difference map is (α,β)↦(i*α−β,i*α−β). Its kernel is H*(Y_+) and its cokernel is H*(Y_−). The projection and constructive section split the long exact sequence. Compatibility of the connecting morphism with cup products gives the module structure. Products of connecting classes vanish: each such class lifts to relative cohomology with respect to either open set, and their product lifts to the relative group for the union, which is zero. □

Thus b_k(X_t)=b_k(Y_+)+b_{k−1}(Y_−). The global relative circle class has product with a child class precisely when the child class restricts nontrivially to Y_−. If m_B>1 and N−2m_B<t<N−2, both child sets are balls and the cohomology is Z in degrees zero and one only. (When a claimed level equals an endpoint or critical value, use the regular-level statement, not an unqualified collar argument.) For an optimal product of at least two nontrivial odd factors, m_B≥3. This yields a genuine isolated root-phase interval but not a contradiction to optimality.

## 5. Local cohomology of cancellations

At a root sum P_A+zP_B where the children are nonzero, the zero locus Z is the graph of z=−P_A/P_B over |P_A|=|P_B|. At a signed cancellation for which every child subtree is nonzero, g=h_A−h_B has critical value zero and Hessian H_A⊕(−H_B). If its inertia is (p,q), the local cancellation model is the quadratic cone ||x||²=||y||², with x∈R^p,y∈R^q. For p,q>0 its link is S^{p−1}×S^{q−1} and

$$H^j(Z,Z\setminus\{x_0\};\mathbb Z)\cong\widetilde H^{j-1}(S^{p-1}\times S^{q-1};\mathbb Z).$$

For a definite Hessian the cancellation is locally isolated. Points involving zero children need a separate singularity stratification. The local cone information has not yet been converted into a global bound on the arithmetic cancellation lattice.

## 6. Curvature, integral Gram matrices, and binary rank

Let S⊂{0,1}^d be the exponent support of P, s=Σ_{α∈S}α, Q=Σ_{α∈S}ααᵗ, and

$$G_T=\begin{pmatrix}N&s^t\\s&Q\end{pmatrix}.$$

At the maximum, −H_T=Q/N−ssᵗ/N² is the covariance matrix of the uniform monomial distribution. By Schur complementation,

$$\det G_T=N^{d+1}\det(-H_T).$$

The Hessian recursion at constructive phases gives

$$\det G_{A+B}=\det G_A\det G_B,\qquad \det G_{AB}=A^{d_B}B^{d_A}\det G_A\det G_B.$$

Here A,B denote ordinary child values. The leaf determinant is one. In particular, for any prime p,

$$v_p(\det G_T)=\sum_{v\ \mathrm{product}}(d_{B_v}v_p(A_v)+d_{A_v}v_p(B_v)).$$

For odd N reduce the covariance over Z_2 modulo 2 to obtain the alternating form K=Q+ssᵗ mod 2. Define r(T)=rank(K)/2. In the sign algebra R=F₂[x_i]/(x_i²−1)=F₂[y_i]/(y_i²), with y_i=x_i−1, center the odd polynomial by its parity centroid c=s mod 2. Then g_P=x^c P−1 has no degree-one part; its quadratic part is Σ_{i<j}K_ij y_i y_j. This is the exact bridge from smooth curvature to the augmentation filtration.

For completeness the rank R_T=rank_F₂(G_T mod 2) has the following laws: leaf 1; sum R_A+R_B; odd×odd R_A+R_B−1; even×odd R_even; even×even rank 2 when both first-moment vectors are nonzero, otherwise 0. For odd T, R_T=1+2r(T). These follow from the augmented affine-support direct sum at addition, and the tensor moment blocks at multiplication (center the odd operand to eliminate its first moment). The rank detects exposed odd product structure but can hide ternary factors behind an even multiplier. For example r(1+2·3^k)=1 for the indicated tree even as k increases.

## 7. Characteristic-two splitting lemma

For an augmentation-zero f in R, f²=0. Define

$$h(f)=\dim_{\mathbb F_2}(\ker m_f/\operatorname{im}m_f)/2^d=1-2\operatorname{rank}(m_f)/2^d.$$

If f has no linear part and its quadratic coefficient matrix has rank 2r, a linear change of generators puts the quadratic part into r hyperbolic pairs. A nonlinear change eliminates all higher-order interactions with those pairs. For a pair x,y write f=xya+xb+yc+e over the other variables, with a a unit. Set x'=x+c/a and y'=ay+b. These are valid square-zero generators, with invertible linear part. Direct expansion gives f=x'y'+e+bc/a. After choosing a symplectic basis initially, b,c have degree≥2, so the remaining quadratic part is unchanged. Iteration gives

$$f=\sum_{i=1}^r x'_iy'_i+f_{rad},$$

with radical term in d−2r variables of order≥3. Tensor-sum homology multiplies (decompose each square-zero map into homology blocks and contractible two-dimensional blocks). A quadratic pair has normalized homology 1/2. Hence

$$h(f)=2^{-r}h(f_{rad})\le2^{-r}.$$

At full quadratic rank this is equality. Higher-order radical terms can be detected by h even when quadratic rank vanishes.

## 8. Closed recursion for the full augmentation homology

Use reduction modulo two throughout this section. For odd P define H(P)=h(x^{c(P)}P−1), where c(P) is the XOR of its support. For even Q define H(Q)=h(Q), ε(Q)=1 if its first moment s_Q is nonzero, otherwise 0, and J(Q)=h(Q mod (x^{s_Q}−1)) if ε=1; if ε=0 put J(Q)=H(Q). The quotient is the group algebra after killing the first-moment character. In particular ε=1 implies H(Q)=0, since a square-zero differential with a nonzero linear part can serve as a coordinate and is acyclic. For a leaf H=1.

**Theorem 8.1 (complete recursion).** The following table computes the invariants from child data with constant-many rational operations per node. Parities refer to ordinary values. Odd/even rows may exchange the operands.

| Operation | H of result | ε of even result | J of even result |
|---|---|---|---|
| odd × odd | H(P)H(Q) | — | — |
| even × odd | H(even) | ε(even) | J(even) |
| even × even | 1−(1−H(P))(1−H(Q))/2 | 0 | H(result) |
| odd + odd | 0 | 1 | H(P)H(Q) |
| even + even | H(P)H(Q) | ε(P) OR ε(Q) | J(P)J(Q)/2 if both ε=1, else J(P)J(Q) |
| odd + even | H(odd)·[J(even)/2 if ε=1, else H(even)] | — | — |

Proof of H for products: for two even factors multiplication is a tensor product and ranks multiply; with exactly one odd factor the odd multiplication is invertible. For two odd factors the centered unit product has augmentation-free part u+v+uv on disjoint coordinate sets, where u,v are the respective centered differentials. Decompose each square-zero map into trivial and contractible two-dimensional blocks; on a tensor product of two contractible blocks the map u+v+uv has rank two. Normalized homology therefore multiplies. The first moments propagate by s_{PQ}=B s_P⊕A s_Q mod 2, proving the product rows for ε,J.

For even+even, the differential P+zQ is a tensor sum (z is included in the second factor); multiplication by the unit z does not change ranks. For odd+odd, both operands are units and an automorphism in the new phase coordinate turns the differential into a unit times 1+z, hence H=0. The first-moment direction includes z; its quotient eliminates z and turns P+zQ, up to a unit, into the sum of the two centered augmentation differentials. This gives J=H(P)H(Q).

For even+even with just one nonzero first moment, the quotient acts on that child alone, so Künneth gives J(P)J(Q). If both are nonzero, quotient by their combined first-moment direction identifies two independent first-moment coordinates into one shared y. Write P=a+yb, Q=c+yd with b,d units, over disjoint other variables. Set z=1+w. The root differential becomes a+c+wc+y(b+d)+ywd. The splitting lemma eliminates the pair y,w leaving a+bc/d. After unit multiplication this is a/b+c/d, a sum on disjoint child coordinates; its normalized homology is J(P)J(Q). The eliminated quadratic pair contributes 1/2. Here the pair change is valid because b+d has zero constant term, so all shifted variables have zero constant term and the linear coordinate map is invertible.

For odd P plus even Q, center at c(P)+s_Q and absorb the unit P into z by a valid group-algebra automorphism z↦zP (units of augmentation one square to one). The centered unit becomes a product of the child's centered odd unit and x^{s_Q}(1+zQ). For ε=0 the second augmentation differential is zQ, with homology H(Q). For ε=1 write y=x^{s_Q}−1, Q=a+yb, with b a unit, and z=1+w. Expanding gives a+wa+y(1+a+b)+yw(a+b). The coefficient a+b of yw is a unit; pair splitting leaves a plus a(1+a+b)/(a+b)=a/(a+b), a unit multiple of a. Its homology is J(Q), and the pair contributes 1/2. The product homology rule completes the proof. If the even operand occurs first in the original sum, multiply by z and invert the phase; centering cancels the monomial factor. □

Example: Q_k=2^k in its canonical binary-block product. For k≥2, H(Q_k)=1−2^{1−k}, ε=0, hence H(1+Q_k)=1−2^{1−k}. For k≥3 its binary curvature rank is zero. Full homology distinguishes these trees even when quadratic curvature does not. The recurrence uses exact dyadic rationals; constant-many arithmetic operations per node does not imply constant bit complexity.

## 9. Squared arithmetic channel: exact equality of homology

Over the integral sign algebra Z[x_i]/(x_i²−1), for a unit-coefficient expression polynomial P of value A define

$$\Theta(P)=(P^2-A^2)/2\pmod2.$$

The numerator is even by the characteristic-two Frobenius identity. The result has augmentation zero. It is invariant under monomial rephasing, since x^{2c}=1. Expansion over disjoint child variables gives

$$\Theta(PQ)=B^2\Theta(P)+A^2\Theta(Q)\pmod2,$$
$$\Theta(P+zQ)=\Theta(P)+\Theta(Q)+zPQ-AB\pmod2.$$

Define K_s(Q)=h(Θ(Q)+zQ) for an even Q and fresh phase z (this K_s is unrelated to the binary curvature matrix K). The recursions are

| Even Q | K_s(Q) |
|---|---|
| even × odd | K_s(even) |
| even × even | H(Q) |
| odd + odd | h(Θ(P))h(Θ(R))/2 |
| even + even | K_s(P)K_s(R) |

For even×odd absorb the odd unit into z, using Θ(product)=Θ(even). For even×even Θ=0. For odd+odd Q=P+uR, with P,R units, let u'=uPR and z'=zP. The differential becomes Θ(P)+Θ(R)+(1+u')(1+z'), so a quadratic pair separates. For even+even, Q=P+uR, replace (z,zu) with independent phases z,v. Then Θ(Q)+zQ=Θ(P)+Θ(R)+zP+vR+zvPR. Change z to z(1+vR), a valid square-one unit substitution, separating the tensor sum. These substitutions are invertible (explicit inverses, or triangular changes with unit coefficients).

For odd×odd, Θ(product) is a tensor sum, so its homology multiplies. For odd+even, Θ(sum)=Θ(P)+Θ(Q)+zPQ, and absorb the odd P into z, obtaining h(Θ(P))K_s(Q). By simultaneous induction using the table in §8,

$$\boxed{h(\Theta(P))=H(P)\quad(P\ \mathrm{odd}),\qquad K_s(Q)=\begin{cases}H(Q)&\epsilon=0,\\J(Q)/2&\epsilon=1.\end{cases}}$$

For odd N, Θ(P) has zero constant and linear augmentation parts and quadratic part equal to the binary curvature form. One way to check the latter is to express Θ as the sum of all unordered monomial pairs plus the constant (N−N²)/2 modulo two. In the quadratic coefficient, the sum over pairs of the individual quadratic terms vanishes because N−1 is even, leaving the cross first-moment contribution Q+ssᵗ. The homology theorem is stronger: higher terms are included, without claiming an isomorphism of filtered complexes.

## 10. Exact Smith multiplicities and the integral gluing connection

Assume A,B odd and N=A+B divisible by 4, as in the odd–odd branch of a hypothetical first counterexample 2^a3^b with a≥2. Let P,Q be their centered sign polynomials on disjoint intrinsic coordinates. Write R'=Z_2[(Z/2)^{d_A+d_B}], D=2^{d_A+d_B}, F=P+xQ. Since P,Q are odd units in the 2-adic sign ring, an integral unit pivot in the matrix [[m_P,m_Q],[m_Q,m_P]] separates D unit factors and leaves multiplication by P²−Q², up to units. Set W=(P²−Q²)/2. This is integral, has ordinary augmentation (A²−B²)/2, and v₂(W(1))=a because v₂(A−B)=1. Modulo two W=Θ(P)+Θ(Q), since the ordinary constant (A²−B²)/2 is even. Thus

$$h(\bar W)=\mathfrak h:=H(P)H(Q).$$

Centering ensures every signed evaluation of P is A modulo 4, and likewise Q is B modulo 4 (multiply the original sign by its parity centroid character). Consequently P−Q has valuation exactly one on every sign, and all signed zeros of W occur in P+Q. Let z_0 be their number. Over Q_2, the Walsh transform diagonalizes multiplication, so the free rank of m_W is z_0.

**Theorem 10.1.** For the multiplication matrix of F on its intrinsic full sign ring the numbers of Smith factors, counted with multiplicity, are:

| Binary valuation | Multiplicity |
|---|---:|
| 0 (unit) | D |
| 1 | D(1−𝔥)/2 |
| finite ≥2 | D(1+𝔥)/2−z_0 |
| infinite (zero diagonal / free cokernel) | z_0 |

Proof: the pivot separates D units. The remaining matrix is 2m_W; its factors with valuation one are exactly rank_F₂(m_{bar W})=D(1−𝔥)/2. The other finite factors are the remaining D−z_0−rank. □

By §7, with r=r(A)+r(B), 0≤𝔥≤2^{-r}. Thus D(1−2^{-r})/2≤n_1≤D/2, and D/2−z_0≤n_{≥2}≤D(1+2^{-r})/2−z_0. At full quadratic rank 𝔥=D^{-1/2}.

**Integral Mayer–Vietoris.** The image of the phase split R→R'⊕R' consists of pairs agreeing mod 2; its quotient is R'/2. Apply the multiplication complexes for F,F_+=P+Q,F_−=P−Q and the overlap \bar P+\bar Q. The integral connecting map yields the gluing group 𝒢=ker(coker m_F→coker m_{F_+}⊕coker m_{F_−}). It is killed by two. The minus kernel is zero; the plus kernel is saturated of rank z_0 and hence reduces injectively modulo two. Therefore

$$\dim_{\mathbb F_2}\mathcal G=\dim\ker(m_{\bar P+\bar Q})-z_0=\frac D2(1+\mathfrak h)-z_0.$$

Here the last equality follows directly by Künneth on the centered augmentation differentials. This gives a numerical equality with n_{≥2}, not a claimed canonical module identification. See the previous integral gluing note for the connecting map and its examples. Raw gluing rank can be large in optimal low-defect expressions such as 1+3^t; it does not alone exclude a counterexample.

## 11. Exact aggregate higher Smith layers through a cancellation-lattice discriminant

Use the ordinary integral ring for this calculation. For W as above, let Z be the subset of sign characters on which W vanishes, |Z|=z_0. Write H_Z for the z_0×D Walsh matrix restricted to these rows. Define the positive integer I_Z=[Z^{z_0}:H_Z Z^D], with I_Z=1 for the empty zero set. The row lattice of H_Z lies in its saturation K=ker(m_W)∩Z^D and has index I_Z (the gcd of maximal minors). The Walsh rows are orthogonal of squared length D, so

$$\operatorname{disc}(K)=D^{z_0}/I_Z^2.$$

Here disc is the determinant of the Gram matrix of an integral basis (squared covolume). For a symmetric integral linear map M on a unimodular lattice Λ=Z^D, put S=K^⊥∩Λ. The orthogonal projection of Λ onto K^⊥ is S*; this follows from primitivity of S and unimodularity of Λ. The map M|_{K^⊥} sends S* into S, and torsion size in coker M is [S:M S*]. Since disc S=disc K by unimodularity, that index is the absolute nonzero eigenvalue product divided by disc K. This also treats the zero map with the empty-product convention.

Multiplication by W in the group basis is symmetric (every group element is its own inverse); the Walsh eigenvalues are W(χ). Thus its finite binary torsion length is exactly

$$\boxed{\ell_2(M_W)=\sum_{\chi\notin Z}v_2(W(\chi))-z_0\log_2 D+2v_2(I_Z).}$$

Let λ_i be the finite Smith valuations of the original root operator and define the excess above the second layer as E₂=Σ_i max(λ_i−2,0). The unit pivot and Theorem 10.1 imply E₂=ℓ₂(M_W)−n_{≥2}, hence

$$\boxed{E_2=\sum_{\chi\notin Z}v_2(W(\chi))-z_0\log_2 D+2v_2(I_Z)-\frac D2(1+\mathfrak h)+z_0.}$$

This formula decomposes all remaining finite torsion in aggregate. It does not determine the individual Smith exponents. In particular a lower bound on the largest exponent from augmentation does not imply a strong bound on the average without further analysis.

## 12. Independent finite verification and reproducibility

The companion Python checker `verify_phase_homology.py` uses only the standard library. It generates every ordered full binary tree with n leaves and independently chooses + or × at each internal node. It retains redundant multiplication by 1. It constructs multiaffine support masks, forms group-ring multiplication columns, and computes exact ranks via binary Gaussian elimination. It checks every H, J and ε prediction applicable to the tree and independently computes Θ for every odd-valued tree by unordered pairs of monomials. It does not use the recurrence to obtain its matrix ranks.

| Leaves | Trees |
|---|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 8 |
| 4 | 40 |
| 5 | 224 |
| 6 | 1,344 |
| 7 | 8,448 |
| **Total** | **10,067** |

Fresh run: 4,559 odd-valued trees and 5,508 even-valued trees; all assertions passed. This corrects the inconsistent earlier conversational total of 10,267. The count also follows from 2^{n−1} Catalan(n−1). Finite verification corroborates §§8–9, not all the topological or discriminant assertions, and is not a proof of the integer-complexity conjectures.

## 13. Research agenda and limits

The natural next problem is to bound the cancellation-lattice index I_Z in terms of the tree and the available saving. It is a restriction-lattice invariant, not simply a count of cancellation signs. The earlier balanced-subspace theory may supply affine subspace certificates. The smooth cone model may distinguish strata of signed zeros, but a theorem connecting those local types to the integral lattice index is still missing. The exact aggregate torsion identity makes these missing links explicit.

Other targets: (i) study the full image ring H*(M_T)→H*(X_t(T)), especially cup products of small-contribution gates; (ii) extend singleton-root gluing to arbitrary A+B, with magnitude-matching walls and zero-child strata; (iii) refine the centered homology recursion to filtered modules or higher Smith layers; (iv) connect signed valuation distributions and I_Z to the minimum-counterexample saving s. The current results do not prove any one of these connections sufficient to exclude a counterexample. Even–even additive roots also require a separate Smith treatment; the odd pivot does not apply to them.

## 14. Source map within the project

- Google Drive / Integer Complexity — Research and Algorithms / 05 Research notes and transcripts / Research guide.md and Chat transcripts.txt: overall framework, distinctions among proofs, conditional inequalities and computational certificates.
- Earlier research notes: `quotient-spaces-and-balanced-automorphisms.md` (intrinsic sign coordinates and balanced subspaces); `smith-minimum-counterexample-reduction.md` (small summand, partial Smith splitting, odd pivot); `de-rham-and-mayer-vietoris-for-sign-lattices.md` (arithmetic overlap and integral connecting map); `centered-phase-gluing-for-minimal-counterexamples.md` (parity centering and gluing counts); `augmentation-spectral-sequence-for-expression-algebras.md` (augmentation filtration).
- This note consolidates the current smooth-phase/cohomology conversation, with a new independent rerun of the finite checker. It is a working research note, not a publication-priority claim or a full audit of all project materials.

# Spectral sequences and counterexample duality in integer complexity

**Scope:** odd-odd additive roots, logarithmic operators, ternary tensor factors, integral sign lattices and endpoint witnesses.  
**Status:** proved lemmas and conditional reductions, finite computational evidence, and open conjectures. No proof of the power-of-two or mixed-power conjecture is claimed.

## 1. Sign algebra and the two spectral filtrations

Let R=Z₂[(C₂)^d], the group algebra over the 2-adic integers, with generators x_i²=1. Here d is the intrinsic sign dimension of the polynomial after removing its overall sign monomial. For a read-once tree it equals its number of addition gates; at a product dimensions add, at a sum they add with one additional relative-phase direction. One can prove this directly by induction on the affine span of the monomial support in F₂^n. The child variables of an intrinsic root are independent.

Write Ω=F₂^d and evaluate x_i at (-1)^b_i. Put y_i=x_i−1 and m=(2,y_1,…,y_d). Since y_i²=−2y_i, the filtration is

$$\mathfrak m^q=\bigoplus_{J\subseteq[d]}2^{\max(q-|J|,0)}\mathbb Z_2 y_J.$$

The associated graded algebra is F₂[τ,Y_i]/(Y_i²−τY_i). In degree q its normalized evaluation is the Boolean polynomials of degree ≤q. More generally, a normalized lift h of degree q (meaning that 2^q h belongs to ev(R) and has all values divisible by 2^q) has multilinear Boolean interpolation coefficients c_J satisfying

$$v_2(c_J)\ge\max(|J|-q,0).$$

The conductor gives ev(m^q)=ev(R)∩2^q Z₂^Ω, and equality with 2^q Z₂^Ω for q≥d. This follows either from Boolean finite differences or the inverse character matrix.

For a nonzero operator H, set ν=min_b v₂(H(b)), with v₂(0)=∞. In the augmentation spectral sequence of R→R by multiplication by H, filter the source by m^q and the target by m^{q+ν}. A source leading class survives to page r iff it has an integral lift h with

$$2^{\max(0,\nu+r-v_2(H(b)))}\mid h(b)\quad(b\in\Omega).$$

Use absolute precision m=ν+r throughout this note; this avoids confusing page index with absolute binary valuation. Define μ_m as the least q admitting such a lift with h(0) odd, when v₂(H(0))≥m. In degree q the first page is a Boolean annihilator of the lowest valuation locus. Subsequent pages impose mixed-modulus interpolation constraints. The ordinary 2-adic Bockstein spectral sequence is a distinct filtration; its finite differential lengths are the positive Smith valuations of m_H. The two filtrations are connected below, not assumed identical.

## 2. Integral logarithmic linearization (proved)

For any unit U∈R (equivalently odd augmentation), define

$$\mathcal L(U)=\tfrac12\log(U^2).$$

Since U²≡1 mod 2, set V=(U²−1)/2. Its augmentation is even, since odd scalar squares are 1 mod 8. Thus V²≡0 mod 2. The convergent expansion

$$\mathcal L(U)=V-V^2+\tfrac43V^3-2V^4+\cdots$$

is integral: the nth coefficient is (−1)^{n+1}2^{n−1}/n, with nonnegative valuation tending to infinity. Its quotient by V, interpreted as a convergent power series, is a unit because its reduction modulo 2 is 1+V. Therefore m_{L(U)} is Smith-equivalent to m_V, including free factors. The commutative logarithm identity yields L(UW)=L(U)+L(W), L(U^{-1})=−L(U); sign monomials disappear.

For odd operands of an additive root, write F=P+xQ after removing the common phase. P and Q are units in the child algebra R. In the two phase directions, the multiplication matrix is [[m_P,m_Q],[m_Q,m_P]]. Pivot on the unit m_Q to obtain

$$m_F\sim I\oplus m_{P^2-Q^2}\sim I\oplus 2m_H,\qquad H=\mathcal L(P)-\mathcal L(Q).$$

Here ∼ is integral row/column equivalence. In particular, the normalized squared operator G=(P²−Q²)/2 differs from H by an integral unit. It has identical Smith spectrum, zero set, signed valuations, and augmentation source witness conditions. This permits exact integer computations without evaluating a logarithmic series.

If P=∏P_i and Q=∏Q_j are top product decompositions, H=Σ L(P_i)−Σ L(Q_j). These are tensor-sum operators on independent sign variables. This identity is exact; no Fourier approximation is involved.

For any odd integers p,q, v₂(H(b))=v₂(p−q)+v₂(p+q)−1 when p²≠q². If A+B=2^a3^b with a≥2, independently center each child by a sign monomial so all its evaluations are congruent to its augmentation modulo 4. Indeed for odd support size the parity centroid is the XOR of its support, and multiplication by the corresponding character eliminates the mod-4 variation. Hence v₂(p−q)=1, and v₂(H(b))=v₂(p+q). At the positive endpoint its valuation is a. Centering leaves G and H unchanged.

## 3. Ternary tensor operator (proved)

For a canonical ternary block T=1+x+y, the four intrinsic magnitudes are 3,1,1,1. Let c=(log 9)/2, so v₂(c)=2. Fourier evaluation gives

$$\mathcal L(T)=\tfrac c4(1+x)(1+y).$$

The operator m_{(1+x)(1+y)} on rank four has rank one and is integrally similar to J⊕0⊕0, where J=[[4,1],[0,0]]. To see this, use the primitive vector w=(1,1,1,1), choose a vector v of coordinate sum 1 with w,v extendible to an integral basis, and complete using two sum-zero vectors. Multiplication sends w to 4w, v to w, and the two extra vectors to zero. Multiplying by c/4 just scales the active block by a unit.

With t exposed ternary factors on one side, and remainder operator M, the entire tensor sum decomposes into t+1 types

$$K_j=M\otimes I+u\sum_{i=1}^j J_i,\qquad \text{multiplicity }\binom tj2^{t-j},\quad 0\le j\le t.$$

Here u=±c/4, J_i acts in the ith active direction, and the largest reduced block has rank 2^t rank(M) rather than 4^t rank(M). This is still exponential, but substantially smaller. An active direction has block matrix [[M+4uI,uI],[0,M]], which pivots exactly to I⊕M(M+4uI). For a polynomial p, the upper-right block of p(K) is [p(M+4uI)−p(M)]/4, by polynomial divided differences. Higher differentials can thus be studied by polynomial finite differences and Smith elimination.

## 4. Exact ternary witness profile (proved)

Fix all nonternary signs at their endpoint. Let e_i∈{0,1} indicate that ternary factor i has magnitude 1 instead of 3; e_i=u_i+v_i−u_iv_i has Boolean degree 2. Write k=Σe_i. Up to the sign of c, the operator is δ+ck, with v₂(δ)=a and v₂(c)=2. For 2≤m≤a, divisibility by 2^m is equivalent to k≡0 mod 2^{m−2}.

**Theorem.** The minimum witness degree on this restricted slice is

$$\mu_m^{(t)}=2\min(t,2^{m-2}-1).$$

Proof: put ℓ=min(t,2^{m−2}−1). Freeze all but ℓ blocks. Then the required divisibility locus on that cube consists solely of the endpoint. A leading function detecting it is a delta function, of degree 2ℓ. For the upper bound when ℓ=2^{m−2}−1, choose

$$h(k)=(-1)^\ell\binom{k-1}{\ell},\qquad k\binom{k-1}{\ell}=2^{m-2}\binom{k}{2^{m-2}}.$$

This is an integer-valued polynomial represented in the Boolean indicators by the expansion binom(k−1,ℓ)=Σ_{j=0}^ℓ(−1)^{ℓ−j}binom(k,j), with binom(k,j)=Σ_{|I|=j}∏_{i∈I}e_i. Thus h has integral Boolean coefficients and degree ≤2ℓ, h(0)=1, and Hh is divisible by 2^m. If t<2^{m−2}−1 use the endpoint indicator ∏(1−e_i). This proves equality on the slice and a lower bound on any full-tree witness degree. It saturates at 2t once 2^{m−2}>t.

More generally, for independent blocks H=δ+ΣD_i(z_i), D_i(0)=0, with v₂(δ)≥m, call I independent at precision m if Σ_{i∈I}D_i(z_i)=0 mod 2^m forces every z_i=0. Restricting to I gives μ_m≥max_I Σ_{i∈I}d_i. This is a zero-sum-combinatorics formulation of the witness problem.

## 5. Largest Smith valuation of the active tensor operators (proved)

Let S_t=Σ J_i on 2^t active coordinates. In the transposed convention, the matrix acts on subsets U⊂[t] by (S_tv)_U=4|U|v_U+Σ_{i∈U}v_{U\{i}}. Transposition preserves Smith factors.

**Unshifted theorem (t≥1).**

$$\lambda_{\max}(S_t)=\max\left(2(t-1)+v_2(t),\ \max_{1\le k<t}(2k+v_2(k))\right).$$

Proof: the empty row is zero, all other diagonal entries are nonzero, and the kernel is generated by v_U=(−1)^{|U|}4^{t−|U|}, with a unit at the full subset. Delete the empty row and the full column. This presents the finite cokernel on its saturated image; subtracting multiples of the primitive kernel sets the deleted source coordinate to zero. For row U of size k<t and right-hand side at V of size ℓ≥1, triangular inversion and enforcing v_[t]=0 gives, up to a common sign, the difference

$$4^{-(k-\ell+1)}\left(\frac{\mathbf1_{V\subseteq U}}{\ell\binom{k}{\ell}}-\frac1{\ell\binom t\ell}\right),$$

with the first term understood as zero if V is not contained in U. This follows by solving the diagonal recursion with initial value v_∅, then solving for that value from the full-subset equation. The largest Smith valuation is the largest denominator valuation of this inverse.

For integers n≥ℓ≥1, v₂(ℓ binom(n,ℓ))≤max_{n−ℓ+1≤i≤n}v₂(i). Indeed ℓ binom(n,ℓ)=n(n−1)…(n−ℓ+1)/(ℓ−1)!, and at every binary level the interval contains at most one more multiple than the initial interval of length ℓ−1. This bounds each inverse denominator by the displayed maximum. For equality, choose ℓ=1 and k=t−1 with V not contained in U, attaining 2(t−1)+v₂(t) (also valid for t=1). If a term 2k+v₂(k) is strictly larger, then v₂(k)>v₂(t), and choose V⊂U; the first inverse term has strictly larger denominator and cannot cancel. Thus the formula holds.

**Shifted theorem.** Let K_t=δI+uS_t with u a unit, a=v₂(δ)>2+floor(log₂ t). Then

$$\lambda_{\max}(K_t)=a+2t.$$

The inverse entry between comparable subsets with sizes k and k+ℓ is, up to sign, u^ℓ ℓ! / ∏_{i=k}^{k+ℓ}(δ+4ui). For i>0 the denominator term has valuation 2+v₂(i). An interval starting at zero yields denominator valuation a+2ℓ, with equality at ℓ=t. For k≥1 the interval estimate above bounds the denominator by 2(ℓ+1)+floor(log₂ t)<a+2t. Thus no larger denominator occurs. In particular, in this family at m=a, λ_max−a=μ_a^{(t)}=2t. The equality is slice-specific; it is not a general theorem for arbitrary expression roots.

With d₀ remaining intrinsic variables, partially splitting those directions gives the all-positive channel, which contains the shifted active block: on each active direction replace J by 4I−J, integrally similar to J (both are cyclic rank-two operators with characteristic polynomial X(X−4)), and shift the scalar to the all-positive eigenvalue δ. Fourier comparison between lattices with conductor 2^{d₀} bounds each ordered finite Smith exponent difference by d₀ (by the inclusion/composite argument from the earlier Smith note). Consequently λ_max(m_F)≥a+2t−d₀+1. For the pure dyadic case all nonzero signed logarithmic valuations are ≤a, and full splitting loses at most d₀+2t, giving the matching upper bound λ_max(m_F)≤a+2t+d₀+1. The lower bound assumes the high-precision condition and exposed ternary blocks; the upper bound uses pure dyadic magnitude, not mixed endpoints.

## 6. Self-dual sign lattice and inverse-pairing theorem (proved)

Let L=ev(R)⊂Z₂^Ω. Under the pairing

$$\langle x,y\rangle=2^{-d}\sum_bx_by_b$$

character orthogonality shows L is self-dual. Put T={b:H(b)≠0}, Z=Ω\T, and S_T=L∩Q₂^T (zero extended outside T). The finite torsion of coker(m_H) is S_T/HL. By saturation and extension of integral functionals, π_T(L)=S_T^∨ for the normalized pairing. Therefore HL=H S_T^∨.

**Inverse-pairing theorem.** Define

$$B_H(x,y)=2^{-d}\sum_{b\in T}x_by_b/H(b),\quad x,y\in S_T.$$

Then the negative Smith exponents of its matrix in an integral basis of S_T give all finite Smith valuations of m_H, including zeros. In particular,

$$\lambda_{\max}(m_H)=\min\{r\ge0:2^r B_H(S_T,S_T)\subseteq\mathbb Z_2\}.$$

Indeed 2^r S_T⊂HL iff 2^r H^{-1}S_T⊂S_T^∨. In a basis and its dual the pairing is the inverse presentation matrix. This exactly recovers finite Bockstein differential lengths even in the presence of zero signed evaluations.

For each b∈T define j_b=min_{x∈S_T}v₂(x_b), D_b=d+v₂(H(b))−2j_b, D=max D_b. Then λ_max≤D. If a unique b attains D, choose x attaining j_b there; in B_H(x,x) the corresponding summand has a unique smallest valuation, proving equality. If tied, write ℓ_b(x)=2^{−j_b}x_b mod 2 on S_T/2S_T. The normalized pairing modulo 2 is

$$\mathcal Q_D=\sum_{D_b=D}\ell_b\otimes\ell_b.$$

If nonzero, λ_max=D, and for D>0 its rank is the multiplicity of the deepest Smith valuation. If zero, the pairing has higher divisibility and the deepest layer cancels. This explicitly distinguishes depth coming from arithmetic and from integral geometry.

## 7. Pure dyadic endpoint and complementary witnesses (proved inequalities)

Suppose A+B=2^a with odd operands, a≥2. The centered child sum has |P(b)+Q(b)|≤2^a. Equality of absolute magnitude in each child forces its intrinsic sign to be the endpoint: the support differences span its intrinsic cube. Thus the endpoint is the unique finite sign with v₂(H)=a; all other nonzero H(b) have strictly smaller valuation. This uniqueness is special to the pure dyadic endpoint. Odd read-once expressions admit signed magnitude 1, and even ones signed value 0, by simultaneous induction (sums choose phases and products multiply). Hence Z is nonempty at any such odd-odd root.

Define κ as the minimum q admitting x∈S_T with all coordinates divisible by 2^q and v₂(x_0)=q; equivalently an integral normalized degree-q lift vanishing on Z and odd at the endpoint. Then

$$\boxed{\mu_a+\kappa\ge d},\qquad\boxed{\lambda_{\max}(m_H)\ge a+d-2\kappa}.$$

For the first, pair a degree-κ zero-avoidance vector x with a degree-μ precision-a witness y (in unnormalized coordinates). The endpoint term has valuation κ+μ, every other nonzero coordinate contributes higher valuation, and x vanishes on Z. Self-duality forces 2^d to divide their dot product. For the second, take B_H(x,x); its endpoint term has valuation 2κ−a−d, strictly smaller than every other term because x is uniformly divisible by 2^κ. The claimed inequalities follow. They do not require j_0=κ; in general j_0 may be smaller.

**Factor selection.** If B=∏B_i is the exposed odd factorization and ∏_{i∈I}B_i>A, force those factors' intrinsic signs to their endpoints. All remaining signed magnitudes are ≥1, so the entire affine subspace avoids Z. Its indicator has an integral lift of degree Σ_{i∈I}d_i. Thus κ≤K_A(B)=min_{I:∏B_i>A}Σd_i. For pure dyadic roots this yields μ_a≥d−K_A(B) and λ_max(m_F)≥a+d+1−2K_A(B). If B has at least floor(log₃ A)+1 exposed ternary blocks then K_A(B)≤2(floor(log₃ A)+1). This is a useful restriction, but is not by itself a contradiction to the leaf budget.

## 8. Exact dual lifting criterion (proved)

For m≤v₂(H(0)) put e_b=max(0,m−v₂(H(b))) and e_b=0 at zeros. Let q<d, p=d−q−1. A degree-q endpoint witness fails to exist iff there is x∈L with

$$x_0\equiv2^p\pmod{2^{p+1}},\qquad x_b\equiv0\pmod{2^{\max(0,p+1-e_b)}}\quad(b\ne0).$$

Proof: the normalized witness lattice is M_q∩D_m where M_q=2^{-q}L∩Z₂^Ω and D_m=⊕2^{e_b}Z₂. Failure means the ordinary-dot-product functional e_0/2 is integral on this intersection. Dualizing intersections into sums of dual lattices yields (M_q∩D_m)^*=2^{q-d}L+D_m^*, since D_m^* contains Z₂^Ω. Multiply by 2^{d−q} and rearrange. This criterion certifies absence of lifts without testing all candidates.

## 9. Cartesian decomposition of zero avoidance (proved)

For a set Z not containing its endpoint, write κ(Z) for its integral zero-avoidance degree. Adopt κ(∅)=0. For product sets with endpoints outside each factor set,

$$\kappa(Z_1\times\cdots\times Z_t)=\min_i\kappa(Z_i).$$

Upper bound: a witness on one factor vanishes on the product. For the lower bound choose q<min κ(Z_i). Let M_q^{(i)} be its normalized interpolation lattice. On the kernel of restriction to Z_i, endpoint evaluation is even. Hence there exist rational 2-adic weights α_{i,z} on Z_i reproducing endpoint evaluation mod 2 on M_q^{(i)}: the mod-2 functional descends to the free restriction image; lift it to an integral linear functional and extend rationally to the ambient coordinate space. Testing the constant and scaled Boolean monomials shows Σα≡1 mod 2, and for J≠∅,

$$v_2\left(\sum_z\alpha_{i,z}z_J\right)\ge1-\max(|J|-q,0).$$

Tensor the weights. For a nonempty global monomial, the sum of these lower bounds is at least 1−max(Σ|J_i|−q,0), since Σ max(|J_i|−q,0)≤max(Σ|J_i|−q,0). Thus the product weights reproduce the endpoint modulo 2 on M_q, ruling out a zero-avoiding witness. This proves equality, including all integral lifting constraints.

In the 1+B branch, if B=∏B_i is an odd product with factors >1, its zero set for H is exactly the product of local unit-magnitude loci U_i={|B_i(z)|=1}. Therefore κ(1+B)=min_i κ(U_i). This exact decomposition applies even when affine indicators are not optimal.

## 10. Affine spanning and local odd-sum formula (proved)

For an odd read-once P, U(P)={|P|=1} affinely spans its intrinsic cube. Simultaneously, for even Q, V(Q)={|Q|∈{0,2}} affinely spans. Proof by tree induction: odd products use Cartesian unit loci; even×odd uses low-magnitude × unit loci; even×even has a zero in each factor, and the two slices fixing those zeros span the product. Odd+odd uses unit loci and both relative phases; even+even uses zero in one child and low magnitude in the other, with both phases. Odd+even projects onto U×V because a relative phase always yields magnitude 1, and the even child's zero makes both phases admissible, supplying the remaining independent phase. The same induction establishes existence of zero for even expressions and magnitude 1 for odd expressions. Base leaf is immediate.

Consequently κ(U(P))≥2 if P(0)>1: a degree-0 or degree-1 Boolean leading function cannot vanish on an affinely spanning set while detecting the endpoint. A canonical ternary block achieves degree 2, so κ(1+B)=2 whenever B exposes a canonical ternary factor. For pure dyadic such roots, μ_a≥d−2 and λ_max(m_F)≥a+d−3.

For P a sum of 2r+1 distinct leaves, r≥1, its intrinsic dimension is 2r and the exact local degree is

$$\kappa(U(P))=L=2^{v_2(r(r+1))}.$$

Proof: temporarily use full sign coordinates, where U consists of weights r and r+1. Let m be the even integer among r,r+1 and D=m+L−1≤2r+1. Average modulo 2 over weight-m vectors on a fixed D-coordinate subset (remaining bits zero). Lucas's theorem gives binom(D,m) odd, while the average of each nonconstant monomial of degree j<L is zero: binom(D−j,m−j) is even if the monomial is supported inside the subset, and otherwise the monomial vanishes. The low binary digits of m−j are L−j, larger than the corresponding digits L−1−j of D−j; this verifies the Lucas obstruction. Endpoint detection thus requires degree≥L. For the upper bound choose h(k)=1+αk+β binom(k,L) with α,β∈Z₂ solving h(r)=h(r+1)=0. The 2×2 coefficient determinant is odd by Lucas (the even member has its L-bit set, the odd member has odd first coefficient). Restrict the last sign to positive to get an intrinsic normalized lift of degree≤L. The lower bound holds intrinsically as well, since any intrinsic lift extends to the full cube by relative sign coordinates; substitution of XOR for each relative bit preserves Boolean degree modulo 2, which is all the averaging proof requires.

Examples: sizes 3,5,7,9,15,17,31 have respective κ values 2,2,4,4,8,8,16. This gives a direct arithmetic relation between local geometric degree and binary carries.

## 11. Open equalities and explicit failure outside read-once class

For pure dyadic odd roots, conjecture

$$\mu_a+\kappa=d,\qquad \lambda_{\max}(m_H)=a+d-2\kappa=a+\mu_a-\kappa.$$

Only the inequalities in §7 have a general proof. The conjectures must use read-once structure: the corresponding assertions are false for arbitrary integral sign-algebra elements, even with a unique deepest finite endpoint.

*Example for depth:* take d=5, H(0)=64, H(b)=32 on b₁=1, H=0 elsewhere. It is integral by the conductor. The independent calculation gives κ=4, λ_max=5, and μ_a=1, versus predicted depth 3.

*Example for lifting:* take d=6, e_i=b_{2i−1}b_{2i} for i=1,2,3 and k=Σe_i. Let T={k even}, Z={k odd}. The degree-two leading function 1+k mod 2 detects the endpoint and vanishes on Z. Any degree-two leading function with this support and endpoint value is uniquely 1+k: fix one block at 11 and vary the other two over {00,01,10}. Mixed differences force every cross-block coefficient between the other two blocks to vanish. Cycling the fixed block eliminates all cross-block coefficients; varying single bits then eliminates all linear coefficients. The constant is 1 and each within-block coefficient must be 1. In an integral degree-two lift, the correction at the next bit has Boolean degree≤3. Starting with 1−k, the correction on Z must be zero except at k=3 (one point). Multiplying the correction by the odd-k indicator (degree 2) yields a Boolean polynomial of degree≤5 with odd total sum, impossible on the six-dimensional cube. Thus κ≥3. The lift 1−k+(2/3)binom(k,2) proves κ=3 because the degree-four coefficients are divisible by 2. Assign H a unique deep endpoint and nonzero shallower values on the rest of T, all divisible by 2^6 to ensure integrality. Any precision-a witness must vanish modulo 2 on T\{0}. Pair its leading polynomial with 1+k modulo 2. The product has odd total sum, so the witness degree is at least 4. Hence μ_a+κ≥7>6. The lifting obstruction illustrates the need for tree-specific structure.

## 12. General odd roots as matching-magnitude geometry

For A=∏A_i and B=∏B_j, Z is a union of Cartesian boxes indexed by matching magnitude patterns ∏|P_i|=∏|Q_j|. Each local magnitude locus has its own zero-avoidance degree. Any box gives a lower bound via §9; products of local witnesses that eliminate all matching patterns give upper bounds. If a local magnitude locus contains its endpoint, its individual κ for endpoint detection is infinite, and boxes containing the full endpoint are excluded by A≠B. This is a weighted covering problem over prime-exponent patterns, not merely a scalar valuation histogram.

## 13. Computational appendix and research priorities

The companion `spectral_checks.py` uses exact integer Walsh transforms, modular Smith elimination with rank checked against the number of nonzero signs, and mixed-modulus image membership to determine unrestricted integral κ and μ_a. For κ, vanishing mod 2^{max(1,d−q)} suffices: the conductor permits an exact correction on the zero coordinates without changing the endpoint. The finite search enumerates commutative binary trees without multiplication by 1, through 13 leaves, restricting intrinsic child dimension to ≤8, selecting odd-odd roots with dyadic endpoint, and deduplicating by the ordered normalized squared signed spectrum. It is not a search over unbounded exponents or an exhaustive complexity certificate. CSV records contain the full individual test results.

Independent rerun for this compilation: 96 distinct spectra, maximum d=8, maximum endpoint 64, no failures of either conjectured equality. The earlier discussion reported 105 checks but supplied no reproducible run; the present data supersede that count for verification purposes. Active unshifted t=1,…,8 produced [0,3,5,8,10,11,13,17]; shifted δ=256 produced [10,12,14,16,18,20,22,24]. Both lists agree with §5. The artificial depth and lifting examples were also independently checked: (κ, μ_a, λ_max)=(4,1,5) and (3,4,7), respectively. No claim of novelty relative to the published literature is made.

Highest-priority next steps:

1. Derive a tree-specific restriction on the zero set that forces equality in the complementary filtration inequality, or find a genuine read-once counterexample.
2. Analyze the inverse pairing on the saturated image lattice, including the cancellation forms Q_D and their higher binary lifts, to test the depth equality beyond d=8.
3. Compute local magnitude-locus degrees for general odd factors, not merely flat sums, and solve the matching-box covering problem.
4. Combine these with the small-summand and robust-divisibility defect budgets. Seek an independent upper bound on λ_max or μ_a in terms of leaf cost that contradicts the lower bounds. The current bounds alone are compatible with nonoptimal representations of powers of two.
5. Extend to the even-even root and mixed endpoints. In the mixed case several signed coordinates can have the deepest valuation, so the unique-endpoint arguments need replacement by the pairing/cancellation approach.

**Conclusion:** logarithmic linearization, the explicit ternary spectral profile, tensor Smith formulas, self-dual inverse pairing, dual lifting test, Cartesian product rule, and local odd-sum degree formula provide a unified toolkit. The two conjectured depth/geometry equalities remain open; neither the global dyadic conjecture nor the mixed-power conjecture is established here.

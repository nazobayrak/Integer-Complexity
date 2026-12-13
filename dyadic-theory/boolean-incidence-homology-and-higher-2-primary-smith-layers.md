# Boolean incidence homology and higher 2-primary Smith layers

Theoretical continuation

Source: Integral 2-primary ternary compression and Smith multiplicities, https://docs.google.com/document/d/1_UhJJ4ueXxKBcswDfgCNkE6DnJTAToYxK0q5Cv2Hu1s/edit. All matrices here refer to supplied expressions; no conjecture resolution or priority claim.

1. Full divided-power homology

Let A_n=F_2[x_1,...,x_n]/(x_i^2), e_r the r-th elementary symmetric polynomial, and R_r(n)=rank(m_e_r). Set R_r(n)=0 for r>n. For every r>=1 multiplication by e_r has square zero. Write H_r(n)=dim ker(m_e_r)/im(m_e_r)=2^n-2R_r(n).

Wilson's established integral diagonal form for subset inclusion matrices, in the range t<=k<=n-t, has entries binom(k-i,t-i) with multiplicity w_i=binom(n,i)-binom(n,i-1), 0<=i<=t. Reference: R. M. Wilson, A diagonal form for the incidence matrices of t-subsets vs. k-subsets, European J. Combin. 11 (1990); see also P. Frankl, Intersection theorems and mod p rank of inclusion matrices, https://doi.org/10.1016/0097-3165(90)90007-J; Ghorbani et al., Inclusion matrices and chains, https://arxiv.org/abs/0709.3144. The diagonal form is by unimodular equivalence, not necessarily an ordered Smith form.

On degree d to d+r, multiplication by e_r is the inclusion matrix. Complement and transpose give the smaller index t=min(d,n-d-r). Lucas' theorem gives the exact rank

R_r(n)=sum_{d=0}^{n-r} sum_{i=0}^{min(d,n-d-r)} w_i [((min(d,n-d-r)-i) AND r)=0].

Thus the homology of every divided-power differential is explicitly computable by finite binomial sums. For fixed r, let rho=2^(-popcount(r)). Then R_r(n)=rho*2^n+O_r(2^n/sqrt(n)). Proof: group the sum by i. Put l=n-2i. The coefficient of w_i is F_r(l-r), where F_r(m)=0 for m<0 and, otherwise, F_r(m)=2 sum_{0<=x<=floor(m/2)}[x AND r=0]-[m even and (m/2) AND r=0]. The bitmask indicator is periodic with mean rho, so F_r(l-r)=rho(l+1)+O_r(1) uniformly l>=0. The identities sum w_i(l+1)=2^n and sum w_i=binom(n,floor(n/2)), over i<=floor(n/2), finish the proof. In particular powers of two are exactly the degrees r whose normalized homology tends to zero.

2. Exponential homology decay for binary powers

For r a power of two, define the 4r-periodic even function g_r(l) to be 1 if distance(l,4r Z)<r, 0 at distance r, and -1 otherwise. Then

H_r(n)=sum_{i=0}^n binom(n,i) g_r(n-2i).

Proof: in the previous grouped sum set h(l)=l+1-2F_r(l-r). For l>=0 it is periodic of period 4r, since the bitmask indicator is one on the first r residues modulo 2r and zero on the next r. On residues 0,...,4r-1 the sequence is 1,2,...,r,r-1,...,0,-1,-2,...,-r,-r+1,...,0. It satisfies h(-l-2)=-h(l), and (h(l)-h(l-2))/2=g_r(l). Pair w_i with w_(n-i+1)=-w_i in the weighted sum, extend to all i=0,...,n+1, then telescope against binom(n,i). This proves the formula, including n<r.

The Fourier coefficients of g on Z/(4r) vanish at even frequencies because g(l+2r)=-g(l). For odd j they equal a_j=(-1)^((j-1)/2) cot(pi*j/(4r))/(2r), by a geometric-series sum over the central interval. Hence H_r(n)=sum_{j odd, 1<=j<4r} a_j (2 cos(pi*j/(2r)))^n. For fixed r>=2 a power of two, with alpha=pi/(4r), the four extreme frequencies give

H_r(n)=[(cot(alpha)-(-1)^n tan(alpha))/r]*(2 cos(2alpha))^n + O_r(lambda_r^n),

where lambda_r is the largest remaining absolute frequency eigenvalue, strictly smaller than 2 cos(2alpha); if there are no remaining frequencies the error is zero. Thus normalized homology decays exponentially at every fixed binary-power degree. For r=1 homology vanishes for n>=1. For r=2 the formula reduces to 2^ceil(n/2).

These homologies are not automatically the higher Smith layers of a deformed operator.

3. Exact ordinary inclusion Smith profile and deformation

Let U_2 be multiplication by e_2 in the integral square-zero algebra Z_2[x_i]/(x_i^2), and let a_s be its number of Smith factors of valuation s>=0. Wilson's integral diagonal form yields

a_s=R_(2^(s+2)-2)(n).

Proof: on a degree block indexed by t=min(d,n-d-2), put k=t-i. The valuation of binom(k+2,2) is s exactly when k is congruent to 2^(s+1)-2 or 2^(s+1)-1 modulo 2^(s+2). Subtract c=2^(s+1)-2 from t and k. The new effective step is 2+2c=2^(s+2)-2; the surviving residues of k-c are 0,1 modulo 2^(s+2), precisely the Lucas mask condition for that step. Complementary degree pairs and the middle degree are preserved by shifting d to d-c. Terms with k<c never contribute. This proves the identity, including ranks of all nonzero factors.

For S_j of the preceding note, put n=j-1. Integral block elimination gives S_j equivalent to I_(2^n) direct sum 2T_n, where T_n=e_2(J)+4S_n, J^2=4J. A cyclic basis for each J identifies this with multiplication by e_2(x)+4e_1(x) in Z_2[x_i]/(x_i^2-4x_i). Modulo 4 it equals U_2 on the same subset basis. Therefore the first three Smith multiplicities of S_j are exactly

m_0=2^(j-1), m_1=R_2(j-1), m_2=R_6(j-1).

The next layer sees the deformation, which cannot be recovered by simply treating x_i as square-zero integrally.

4. Exact fourth Smith layer

Modulo 8 the deformed T_n is U_2+4E, where on input degree d, E=(d+1)U_1 modulo 2. Indeed a product by e_2 adds two distinct new variables with coefficient one; a pair overlapping the input in exactly one variable contributes 4d times the one-variable insertion, and the explicit 4e_1 contributes another 4. All two-overlap or diagonal terms are multiples of 16.

We claim

m_3(S_j)=R_14(j-1)+[j congruent 2 mod 4] 2^((j-2)/2).

Proof: first diagonalize U_2 integrally separately by degree. Since the perturbation is 4E, eliminating pivots of valuation <2 changes the residual perturbation only by terms divisible by 8: both off-diagonal pivot corrections are multiples of 4, and their product divided by a pivot of valuation at most one is divisible by 8. At valuation two of T_n, the remaining matrix modulo 2 is D+E', where D consists of the valuation-two U_2 pivots (rank R_14(n)) and E' is the projected E on high Smith directions. It maps only even input degrees to odd output degrees; D preserves parity. For a matrix [[D_even,0],[E',D_odd]], rank equals rank D_even+rank D_odd+rank of the induced map ker D_even to coker D_odd. In each even degree d, this extra map is the pairing of U_1 between K_d and K_(n-d-1), using the complement pairing. Here K_d is the reduction of the vectors admitting a lift killed by U_2 modulo 8 on degree d, equivalently the span of Smith directions with exponent >=3 (including zero). The complement identifies the left kernel at output d+1 with K_(n-d-1), since the transpose of U_2 is the complementary inclusion matrix. Different d have different output degrees, so their extra ranks add. This reduces the correction to an explicit homology calculation.

Modulo 2, K_d is contained in the e_2-cycle space. The pairing (x,y)->top coefficient of x e_1 y vanishes if either argument is an e_2-boundary, because the other is a cycle. It therefore factors through e_2 homology. In the symplectic normal form e_2=sum u_i v_i, each two-variable factor has homology in degree one, of dimension two; tensoring shows that for n=2m the homology is only in degree m, and for n=2m+1 only in degrees m,m+1, each dimension 2^m. Consequently the correction vanishes for even n, and for odd n can occur only at d=m, which must be even for E to be nonzero. For n odd e_1 induces an isomorphism between the two homology degrees: explicitly split the first three variables by u=x1+x2, v=x2+x3, q=x1+x2+x3. Then e_2=uv+e_2(q,x4,...,xn), e_1=q+x4+...+xn. Induct to one variable. The top-degree multiplication pairing on homology is perfect by self-adjointness of e_2 under the original perfect pairing.

It remains to justify that the high integral kernels project onto this middle homology, rather than assume a lift exists. In odd dimension n=2m+1, H in degree m is spanned by products of m disjoint pair sums (with one variable unmatched). Proof by the same triple split: representatives are u or v times a representative in q,x4,...,xn. If q is paired with x_j then u(q+x_j)=u(x3+x_j), or v(q+x_j)=v(x1+x_j), in the square-zero algebra over F_2. If q is unmatched the extra pair leaves the third variable unmatched. This proves spanning inductively. Every such representative lifts to an exact integral U_2-cycle by replacing each pair sum with the pair difference. Indeed multiplication by its pair sum or pair product kills the difference product in the integral square-zero algebra; e_2 consists of within-pair products, cross-pair sums and terms involving the unmatched variable. Thus all these classes have lifts in K_m at every precision. The middle induced pairing has full rank 2^m. This proves the formula. This correction is a genuine integral extension term: using just the e_14 rank would miss it.

5. High Smith tail without a full Boolean matrix

Let M_j be the largest finite valuation of S_j proved in the previous note. For input subset T of size t>=1 and output subset U of size u<=j-1, the saturated inverse entry is

(-1)^(u-t) 4^(t-u-1)/t * ([T subset U]/binom(u,t) - 1/binom(j,t)),

with first term zero when t>u. Scale this inverse by 2^M_j. Its Smith exponents are M_j-lambda for finite exponents lambda of S_j. To determine the top h levels of S_j, reduce the scaled inverse modulo 2^h, retaining only exponents <h.

The reciprocal-binomial bound of the preceding note gives each denominator valuation at most 2(u-t+1)+floor(log2 j). Since M_j>=2(j-1), an entry can survive only when t+(j-1-u)<(h+floor(log2 j)+2)/2. Thus retain rows of sizes <=K and columns with complement sizes <=K, where K=min(j,floor((h+floor(log2 j)+1)/2)). Every omitted row or column is zero modulo 2^h. The remaining matrix has at most sum_{t=1}^K binom(j,t) rows and columns. For fixed h this is j^O(log j) rather than 2^j. Its entries depend only on the two sizes and the disjointness of T and the complement of U; signs may be removed by row and column units. The rank and Smith valuations modulo 2^h of this small matrix recover exactly the requested high layers.

For j=2^a (a>=0), the maximum inverse denominator M_j=2(j-1)+a comes only from the second term with t=1,u=j-1; first terms have lower valuation. The surviving block is all ones modulo 2, hence the largest Smith valuation has multiplicity one. For j=2^a+1 (a>=1), M_j=2(j-1)+a comes only from first terms at t=1,u=j-1; all other terms are strictly smaller. The normalized block is the all-ones matrix minus the identity on j coordinates, whose rank over F_2 is j-1 since j is odd. Thus the maximum multiplicity is j-1 in this case. The uniqueness assertion follows by the bound with the largest-valuation integer q among the t consecutive denominators: equality for a first term requires q=u-t+1 and 2q+v2(q)=M_j; for the second term equality at M_j requires q=j,t=1,u=j-1. These formulas are also independent of a full matrix computation.

6. Actual regression tests and limits

Direct bitset Gaussian elimination on each graded inclusion matrix checked the Wilson rank sum for all 90 pairs 1<=n<=12, 1<=r<=n+1. Every binary-power case in this range also matched the periodic binomial formula in Section 2.

Exact modular Smith elimination on S_j (odd pivot, clear row and column over Z/(2^h), divide even residual by 2 and repeat) recovered full finite spectra through j=9 with modulus 2^(M_j+1); the residual dimension was one, and all torsion-length and largest-height checks from the preceding note passed. Additional modular checks to precision 3 and 4 verified m_2 and m_3 through j=11. For j=2,...,11 the observed m_3 list was 1,0,0,0,4,0,0,0,16,0; R_14 is zero in this range. The top-window method was independently compared against the full spectra for j=1,...,9 at every h=1,...,min(5,M_j+1); all 40 comparisons passed. The exact top multiplicity method also produced j=10,...,18 results (M,m_M): (19,18),(21,10),(24,1),(26,12),(27,1),(29,14),(34,1),(36,16),(36,34). No full high-dimensional Smith calculation at those larger j is claimed. No floating point is needed in these replays.

The full Smith spectrum of S_j still lacks a closed multiplicity formula. The fourth-layer proof explicitly separates the homogeneous incidence contribution and an integral extension term; this suggests studying subsequent liftable-cycle spaces and their pairings. None of these results is yet an optimality-sensitive inequality for arbitrary integer-complexity expressions. The pure/mixed-power conjectures remain open. The use of Wilson's theorem is attributed; novelty of these applications and formulas is not established.

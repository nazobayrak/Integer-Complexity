# Integral 2-primary ternary compression and Smith multiplicities

Research continuation and proof audit

Scope. This supplements the unified spectral-sequence manuscript (https://docs.google.com/document/d/1mWp_CqNjt32nYnN7agonuhf0HmW3vvNXibVS5Qq5Kjo/edit) and the preceding dominant-forest compression. The statements below concern the regular multiplication matrix of a supplied read-once expression in its independent-sign group algebra over Z_2. Unit Smith factors are counted with valuation zero, zero Smith factors with valuation infinity. No optimality of the supplied 3^k+1 expression, general power conjecture, new exponent certificate, or publication priority is asserted.

1. Integral ternary module compression

For k>=1 ternary triples, change the three generators in triple i to s_i,u_i,v_i, with original generators s_i,s_i u_i,s_i v_i. The group product X of the triples equals s U, where s=prod s_i and U=prod(1+u_i+v_i); k-1 other sign coordinates are unused. On the regular sign basis the operator m_X has matrix [[0,U],[U,0]], where U denotes multiplication by the unit U on Z_2[(C_2)^(2k)]. The change of basis diag(I,U) gives [[0,U^2],[I,0]]. Each triple square equals 1+2(1+u_i)(1+v_i). Multiplication by (1+u_i)(1+v_i) is the all-ones 4x4 matrix J_4. It is integrally similar over Z_2 to J=[[0,1],[0,4]] direct sum two zero blocks. Indeed write J_4=e f, with e the all-ones column and f the coordinate sum; choose w with f(w)=1, and extend e-4w (primitive in ker f) to a basis of ker f. Then J_4(w)=e-4w+4w and J_4 kills the kernel basis.

Set B=I+2J=[[1,2],[0,9]]. The exact integral similarity decomposition of m_X has, for each j=0,...,k, a block D_j=[[0,B^(tensor j)],[I,0]] of dimension 2^(j+1), with multiplicity 2^(k-1) binom(k,j) 2^(k-j). The empty tensor is the scalar 1. Dimensions sum to 2^(3k). For a compressed polynomial on independent ternary groups and b exceptional leaves, perform these changes of basis on disjoint tensor factors. Every polynomial multiplication operator consequently splits into blocks indexed by j_i=0,...,k_i, with the stated multiplicities multiplied, and exceptional leaves represented on their ordinary regular 2^b-dimensional space. The maximum block dimension is 2^(b+q+sum k_i), rather than 2^(b+3sum k_i). An exposed external ternary product is a unit at 2 and only repeats the other Smith factors by its sign-space dimension. This is an integral, not merely signed-eigenvalue, reduction. It is still exponential in the internal ternary multiplicities.

2. A rank-one tensor-sum model for the binomial

For the supplied expression F=1+3^k (one literal leaf plus k independent ternary triples), absorb the literal sign into s and remove its common unit factor. The reduced blocks have multiplicity M(k,j)=2^k binom(k,j)2^(k-j). Each block is Smith equivalent to I_(2^j) direct sum (B^(tensor j)-I), by eliminating the identity diagonal block. Put S_j=sum_{i=1}^j J_i, with J_i acting on tensor coordinate i; S_0=0 on a one-dimensional space. Then B^(tensor j)-I is Smith equivalent over Z_2 to 2S_j.

Proof: write T=B^(tensor j)=I+2V. Modulo 2, V=sum J_i and V^2=0, since J_i^2=4J_i and the factors commute. The convergent logarithm log T=2V W has W congruent to I-V modulo 2 (higher terms 2^(m-1)/m for m>=3 are even), hence W is a unit. Commutativity gives log T=sum log(I+2J_i)=(log 9)/4 S_j. The scalar has 2-adic valuation one because v_2(log 9)=3. Thus T-I and 2S_j differ by invertible factors. This argument does not confuse rational diagonalization with integral Smith equivalence.

3. First Smith multiplicities

For j>=1, writing A=S_(j-1) gives S_j=[[A,I],[0,A+4I]], equivalent to I direct sum A(A+4I) by block elimination. The product is 8A+2 sum_{i<l}J_i J_l, so the number of unit factors of S_j is 2^(j-1). Its valuation-one multiplicity is the rank modulo two of multiplication by e_2=sum_{i<l}x_i x_l in F_2[x_1,...,x_r]/(x_i^2), r=j-1. The alternating form of this quadratic has rank 2 floor(r/2): its matrix has all off-diagonal entries one and diagonal entries zero. A linear change of variables in the square-zero algebra puts it into a sum of floor(r/2) independent pair products. Multiplication by a pair product is a square-zero differential of rank one on a four-dimensional space, with homology dimension two. Tensor products of these complexes have homology dimension 2^ceil(r/2), including the unused one-dimensional variable factor of vector-space dimension two when r is odd. Since rank=(dimension-homology dimension)/2, the valuation-one multiplicity of S_j is (2^r-2^ceil(r/2))/2.

Therefore the full regular matrix of F has m_0=8^k, m_1=2^(2k-1)(2^k-1), m_2=sum_{j=1}^k M(k,j)(2^(j-1)-2^ceil((j-1)/2))/2, and m_infinity=6^k. The last equality follows because each S_j has exactly one zero eigenvalue. All remaining finite exponents are >=3.

4. Exact total torsion length

For S_j, j>=1, the nonzero eigenvalues are 4s with multiplicity binom(j,s), s=1,...,j. The primitive right null vector is e_empty; the primitive left null vector has coordinates l_U=(-1)^|U| 4^(j-|U|), indexed by subsets U of [j]. Their pairing is 4^j. The adjugate is a scalar multiple of their outer product; its trace is the product of nonzero eigenvalues, and primitive vectors make the scalar's valuation equal the minimum valuation of maximal minors. Thus the sum of finite Smith exponents of S_j is 2(2^j-1-j)+sum_{s=1}^j binom(j,s)v_2(s). This is zero for j=0 by direct convention. After shifting each nonzero factor by one in 2S_j and summing over blocks, the total finite torsion length of F is

2^k [3(4^k-3^k)-2k 3^(k-1)+sum_{s=1}^k binom(k,s)3^(k-s)v_2(s)].

This is a length of the torsion submodule of the cokernel, not its dimension or free rank.

5. Exact largest finite Smith valuation

For j>=1 define

M_j=max(2(j-1)+v_2(j), max_{1<=u<j}(2u+v_2(u))),

where the empty maximum is omitted. The largest finite Smith valuation of S_j is exactly M_j. Hence the largest finite Smith valuation of the supplied F=1+3^k is 1+M_k, since M_j is nondecreasing. In particular it is 2k+O(log(k+1)).

Proof: S_j in the subset basis maps e_T to 4|T|e_T+sum_{i in T}e_(T minus i). Remove the empty input coordinate (primitive kernel) and the full output coordinate (the left null vector has unit full coordinate, so this identifies the saturated image with Z_2^(2^j-1)). The remaining square matrix is nonsingular. For an output y in that saturation, solve by descending subset size. For t=|T|>=1,

x_T=sum_{U containing T} (-1)^(|U|-t) y_U / [4^(|U|-t+1) t binom(|U|,t)].

Indeed chains from U to T contribute (|U|-t)! and the diagonal factors multiply to 4^(|U|-t+1)|U|!/(t-1)!. Substitute y_full=-sum_{U proper}(-1)^(j-|U|)4^(j-|U|) y_U. For u=|U|<j the resulting inverse coefficient is

(-1)^(u-t) 4^(t-u-1)/t * (1_{T subset U}/binom(u,t) - 1/binom(j,t)),

where the first term is zero when T is not a subset.

For any t<=v, v_2(t binom(v,t))<=max_{0<=i<t} v_2(v-i): choose a maximal-valuation term in the product of t consecutive integers v,...,v-t+1. The valuations of all other terms are at most the valuations of their distances to that term. Their sum is at most v_2((t-1)!), which is the denominator valuation. Consequently the first inverse contribution has denominator valuation at most max_{q<=u}(2q+v_2(q)), because q>=u-t+1. The second has denominator valuation at most max_{q<=j}(2(q-1)+v_2(q)), since q>=j-t+1 and u<=j-1. Both are <=M_j. To attain the first term of M_j take t=1 and U the complement of T (u=j-1), giving denominator 4^(j-1)j. If 2u+v_2(u) exceeds that bound, necessarily v_2(u)>v_2(j); choose t=1 and U containing T of size u. Then 1/u-1/j has valuation -v_2(u), realizing the second bound. The maximum denominator valuation of an inverse is precisely the largest Smith valuation. This also covers j=1, for which the inverse is integral. Monotonicity of M_j follows because the next maximum includes 2j+v_2(j) and every previous candidate.

6. Verification and limits

Exact SymPy integer Smith forms checked S_j for j=0,...,5. Finite valuation multiplicities were: j1 {0:1}; j2 {0:2,3:1}; j3 {0:4,1:1,5:2}; j4 {0:8,1:2,4:2,6:2,8:1}; j5 {0:16,1:6,5:4,6:1,10:4}; each has one zero Smith factor. The j=6 generic exact Smith computation was stopped at its time limit; no result claimed for that test. Independent exact Smith comparisons of 2S_j and B^(tensor j)-I passed j=0,...,4. These are small regression tests, not exhaustive checks or evidence for the pure-power conjecture. The proof of the largest-exponent formula above is symbolic and agrees with the listed small spectra. A full multiplicity formula for intermediate valuations remains open here. The compressed general matrix still has exponential dimension, and no optimality-sensitive inequality between this spectrum and hidden binary valuation has been proved. A natural next task is to exploit the subset incidence model to compute higher Smith multiplicities or use smaller polynomial/differential modules. No earlier Drive document has been overwritten.

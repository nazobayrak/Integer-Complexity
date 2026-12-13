# Six-prime precision: exact matching, all holes, and normalization
Recursive Arithmetic Geometry | Continuation of precision_nonnormality.md

## 1. Scope and statements
Let P=(5,7,11,31,103,443). For a positive read-once formula T let L(T) count literal ones and r_p(T) denote full precision with every leaf weight one, equivalently the least degree of a p-unit incidence count. Thus r_p<=v_p(V(T)); at products r_p adds, at sums it is zero if p does not divide the output, one if p divides the output but neither operand (birth), and min of the child depths if both operands are divisible (inheritance). Define G(x)=min L over formulas with r>=x, and R(x)=min L over exact smooth endpoint prod p^x_p and r=x. Use the formal empty product at x=0. These are the **uniform** inverse and exact-endpoint fully robust costs, not the arbitrary-weight costs M_Z and M_R. Ordinary C is also not asserted equal to G or R at general exponents.

We determine G=R for every nonnegative integral six-vector, the complete uniform coefficient polytope W, the homogenized cost, all holes of the common affine budget monoid S={(x,L):G(x)<=L}, its normalization and conductor. The results use elementary symbolic arguments and exact finite checks. The previous hole example at h=(1,1,1,1,1,1,61) is not isolated: the complete hole set is a translate of a free rank-six face monoid. No exact arbitrary-real-weight lower bound, ordinary unrestricted power conjecture, or priority claim is made.

## 2. Arithmetic matching graph and squarefree certificates
The vertex costs in P order are s=(5,6,8,11,15,20). The seven pair blocks are:

| Pair | Value | Supplied cost | Saving over singleton costs |
|---|---:|---:|---:|
|5,11|55|12|1|
|5,443|2215|23|2|
|11,443|4873|26|2|
|7,31|217|16|1|
|7,103|721|20|1|
|31,103|3193|25|1|
|103,443|45629|34|1|

The two triangles are A={5,11,443}, B={7,31,103}, with a bridge between 443 and 103. All blocks are squarefree, so each supplies unit robustness at exactly its listed primes. The six pair formulas were given in the preceding note. New bridge formula 45629=1+11*17*(1+3^5), with 11=2+3^2, 17=1+2^4, costs 1+8+9+16=34. Singleton 443=1+2*13*17 costs 20, using 13=1+2*2*3. Other singleton formulas are checked explicitly in the script. Constants 2,3,4,5 denote flat sums of ones.

For subset Q of P, let H(1_Q) be the minimum total cost of disjoint pair blocks and singleton blocks partitioning Q. The independent exact computations establish

    m(prod_(p in Q) p)=C(prod_(p in Q) p)=H(1_Q).

For each of 63 nonempty subsets, calculate the matching cost h, then exclude all multiples of the product at budget h-1 using the exhaustive +/× recurrence of precision_nonnormality.md. The maximum E(h-1) bounds the search. In total 159 multiples are excluded. Upper bounds are the explicit block products at the exact endpoint. Python and C++ use different base DP limits (1500 and 5000) and memoization strategies. Python checks the block values and supplied costs, and the C++ replay independently excludes all 159 multiples. The cost table is included in the log. This is a finite computer-assisted input to the global theorem, not a complexity assumption for higher powers.

## 3. General growth certificate for uniform coefficients
For any finite prime set P put ell(p)=3 log_3 p, and let c>=0 be proposed coefficients. Write p_min=min P. Suppose

    ell(2)+sum_(p in P) max(0,c_p-ell(p)) < 2 ell(p_min),       (1)
    sum_(p in Q)c_p <= m(prod_(p in Q)p) for all nonempty Q.    (2)

Then every formula satisfies L>=c.r. Moreover any additive-root equality formula has squarefree robustness (all r_p<=1).

Proof by structural induction. Leaf trivial; product additive. At an additive root A+B, assume L<=c.r (this treats both potential violations and equality). Let I=sum_inherited c_p r_p and J=sum_born c_p. The children each have cost >=I by induction and nonnegative coefficients. Since the total is <=I+J, each costs <=J. Let d=prod_inherited p^r_p and b=prod_born p. The output is divisible by db. The classical value bound V<=3^(L/3) on each child yields db<=V<=2*3^(J/3). Hence

    ell(d) <= ell(2)+sum_born(c_p-ell(p)) <= ell(2)+sum_p(c_p-ell(p))_+.

A repeated robustness coordinate r_p>=2 would be inherited, forcing ell(d)>=2ell(p_min), contrary to (1). This reasoning includes zero coefficient coordinates. Thus r is a squarefree vector 1_Q. If Q is empty, L<=0 impossible. Otherwise L>=m(prod Q)>=c.r by (2). Induction closes, and the same argument classifies the possible signatures of tight additive roots. No bound on ordinary hidden p-adic valuation is deduced.

For the six primes, take W0={c>=0: c_p<=s_p, c_p+c_q<=l_pq for the seven edges}. Every c in W0 satisfies (2) by the squarefree matching result, since each disjoint block bounds its covered coefficient sum. Verify (1) on the larger product of the two isolated triangle polytopes (ignore bridge constraint). Their coordinatewise maximal vertices, in A and B order, are respectively

    A: (3,6,20),(4,8,18),(9/2,15/2,37/2),(5,7,18);
    B: (5,10,15),(5,11,14),(11/2,21/2,29/2),(6,10,14).

The positive-part expression is convex and coordinatewise nondecreasing, so checking the 16 maximal product vertices suffices. These vertices are enumerated by exact rational Gaussian elimination of all 3-row intersections of the nine triangle halfspaces. Inequality (1) is checked without logarithms: for doubled integer coefficients d_p=2c_p and J_+={p:3^d_p>p^6}, verify 64*3^(sum_{J_+} d_p)<25^6*prod_{J_+}p^6. All 16 pass. Thus W0 is universally admissible for uniform r. Necessity follows from the 13 explicit squarefree blocks, proving W=W0 exactly. All coalition inequalities follow from these 13. This establishes the coalition conjecture for uniform weights on this P; it does not certify the homogeneous arbitrary-weight compatibility body B_P=W.

## 4. Exact matching formula for all demands
For integral x>=0 put B=s.x. On the seven-edge graph let t_e>=0 be multiplicities with sum_(e incident p)t_e<=x_p. Define H_Z(x)=B-max sum_e saving_e*t_e with integer t_e, and H_R(x) with real t_e. These are exact singleton/pair allocation costs with leftover singleton vertices. Covering demands instead of exact demands gives the same optimum: remove surplus singleton assignments, or replace a surplus endpoint of a pair by a singleton for its other endpoint; all pair costs exceed both singleton costs. This works fractionally by removing portions. The covering LP dual is max c.x over W=W0. Thus H_R<=G<=R<=H_Z.

Half-integrality and rounding: at a vertex of the real matching polytope consider the subgraph of nonintegral edges. For each connected component with m edges, t tight vertex constraints and u other vertices, independence of the edge columns restricted to tight rows is necessary for extremality, so m<=t. Each tight vertex has >=2 nonintegral incident edges (its integral capacity cannot leave exactly one fractional term), each other vertex >=1. Hence 2m>=2t+u, forcing u=0 and all degrees 2. A component is a cycle; even cycles allow an alternating perturbation, so it is odd. The two fractional parts at each vertex sum to 1; around an odd cycle all are 1/2. On this graph the only odd cycles are the two triangles. Round down their edges, and on each fractional triangle add 1 to its largest-saving edge. This is feasible and loses exactly 1/2 in saving per fractional triangle (A weights 1,2,2 and B weights 1,1,1). Thus 0<=H_Z-H_R<=1.

If G<H_Z, integrality of G implies G<=H_Z-1<=H_R, hence G=H_R and the matching gap is one. Choose an optimizing dual c in W. Any G-optimal formula has L=c.x and r>=x, so L=c.r by the universal inequality and c>=0. Flatten its outer multiplication. Every block is tight; no positive-cost literal-one block can be tight. By (1), every additive block has squarefree r=1_Q and its cost equals c(Q). By (2) and the minimum-multiple lower bound, its cost is exactly m(prod Q)=H_Z(1_Q). Replace it by the corresponding integer singleton/pair matching allocation. Together these supply r at cost L. Trim excess to x, proving H_Z(x)<=L, a contradiction. Therefore

    G(x)=R(x)=H_Z(x) for all integral x>=0.                   (3)

Its asymptotic cost is H_R, since half-integrality gives H_Z(2x)=2H_R(x), or equivalently LP rounding gives error <=1. Formula (3) is an exact reduction of a universal arithmetic optimization over arbitrary-size formulas to a fixed graph's capacitated matching problem. The proof also gives a general matching transfer criterion: squarefree coalition costs equal graph allocations, all tight additive roots squarefree for every admissible dual coefficient, and a real-to-integer allocation gap <=1 imply exact integer allocation cost. The special graph and arithmetic checks supply these hypotheses here.

## 5. Complete classification of the rounding gap and holes
A hole of S lies at an integral L with H_R(x)<=L<H_Z(x). Half-integrality and the gap <=1 force H_R integral, L=H_R, H_Z=H_R+1. For this gap every real optimal vertex must have both triangles fractional (otherwise rounding loses at most 1/2). The bridge multiplicity t is integral. If t>=1, reduce it by one. In each triangle increase the two edges incident to the bridge endpoint by 1/2 and reduce the opposite edge by 1/2. These changes fit the newly released endpoint capacity and preserve all other vertex totals; the opposite fractional edge was at least 1/2. The savings increase by 3/2 in A and 1/2 in B while the bridge saving falls by 1, a strict improvement. Thus t=0. All six vertex constraints are tight, and each triangle has odd demand sum and is balanced (largest coordinate <=sum/2).

Conversely define c0=(9,11,15,21,29,37)/2 in P order. It is in W; all six triangle edges have zero slack, the bridge has slack 1, all singletons strictly positive slack. If each triangle's demand vector is balanced, its unique perfect fractional allocation is t_ij=(x_i+x_j-x_k)/2>=0, attaining c0.x. If the triangle sum is even, its allocation is integral. If odd, it is strictly half-integral on each edge and all three demands positive. Remove one unit at a vertex of singleton slack 1/2 (choose 5 or 11 in A, any in B); the remaining balanced vector has even sum. Thus for all x balanced in both triangles,

    H_Z(x)=c0.x + (parity(sum_A x)+parity(sum_B x))/2.

For one odd triangle the lower bound is ceiling; for both odd, an integer cost equal to c0.x would force use of only tight triangle edges, impossible by parity, proving lower bound +1. In particular G(k*1)=R(k*1)=61k+[k odd]. This is exact for all k>=0, and lim G(k*1)/k=61. No lower bound of 61 for arbitrary real weighted precision is claimed.

All holes of S, without restriction to a ray, are precisely balanced x with both triangle sums odd, at L=c0.x. Equivalently write h=(1,1,1,1,1,1,61) and S0 generated by six triangle pair budget vectors z_e=(e_p+e_q,l_e). The half-integral allocation of a balanced odd triple has each edge multiplicity a nonnegative integer +1/2; subtract the six halves. Hence

    saturation(S) minus S = h+S0,                            (4)
    2h=sum_(six triangle edges)e_budget.

Saturation uses the full ambient group Z^7 (singletons and slack generate it), and equals integral points L>=H_R(x), by clearing rational LP denominators. Every hole has index exactly two. The tight face S0 is freely generated by the six edges (two invertible 3x3 triangle incidence matrices). It is normal in its own group; the new holes arise from the larger ambient lattice, not a claim of nonnormality of its polynomial ring in its intrinsic fraction field.

## 6. Normalization and conductor, exactly
Let A=k[S], B=k[saturation(S)] and U=X^h. Since (3) holds, S is generated by the six singleton vectors, seven pair vectors and (0,1). Equation (4) proves

    B=A[U]=A direct_sum U*k[S0] as k-vector spaces,
    U^2=product_(six triangle edges) Z_e,                     (5)
    B/A is k[S0] with degree shift h as an A-module.

The last module assertion uses that any s off the tight face has positive slack L-c0.x; adding it to a hole gives a saturated point off the face, hence in S by (4). Adding s in S0 preserves the hole. Therefore the conductor (A:B) is exactly the monomial prime ideal of all positive-slack monomials. It is generated by the singleton blocks, bridge block, and slack generator (0,1). Its quotient is k[S0], a polynomial ring in six variables; A has dimension 7, so the conductor has height one. For arbitrary polynomials the monomial characterization follows by multiplying by U and using independence of distinct monomials. These proofs apply to every field, including characteristic two.

Budget-graded Hilbert series of the normalization quotient is

    z^61 / [(1-z^12)(1-z^23)(1-z^26)(1-z^16)(1-z^20)(1-z^25)].

In particular the number of holes of budget <=K grows as K^6/(6!*12*23*26*16*20*25)+O(K^5), by counting lattice points in the fixed weighted simplex. This is a complete description of the defect of normality of this arithmetic affine monoid, including its conductor and all persistent holes.

## 7. Reproduction and prior art
Run python six_prime_matching_check.py, then compile g++ -O3 -std=c++17 six_prime_matching_independent.cpp -o check and run ./check. Log: 159 exact exclusions over 63 subsets in both implementations; exact vertex and exponential-growth comparisons for all 16 maximal product vertices; 4096 demand profiles (each coordinate 0..3), 121 holes, all predicted patterns match. The last regression uses the proven half-integrality H_R(x)=H_Z(2x)/2. It is not an enumeration of unbounded arithmetic formulas. The symbolic arguments establish the reduction and hole classification for all demands, using only the finite exact inputs of sections 2 and 3.

Classical related literature: Ohsugi & Hibi, Normal Polytopes Arising from Finite Graphs, Journal of Algebra 207 (1998), 409–426, DOI 10.1006/jabr.1998.7476, https://www.sciencedirect.com/science/article/pii/S0021869398974762 . Odd cycle obstructions in graph edge rings are established mathematics; here the arithmetic cost grading places the bridge off the tight face and the ambient precision lattice produces the hole. The arithmetic matching reduction, exact certificate and conductor calculation are project deductions, not asserted as publication novelty. Further work: compare homogeneous arbitrary-weight body B_P to the exactly known uniform W, and use the growth criterion to search for other exact graph/hypergraph allocation reductions. The proof does not show normality or a matching formula for ordinary integer complexity, nor classify the arbitrary-weight precision monoid beyond the unit-demand hole previously proved. No Lean verification. Existing research notes remain intact.

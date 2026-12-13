# Recursive Arithmetic Geometry — squarefree transfer and a denominator-three hypergraph
Continuation of `six_prime_matching_normalization.md`. New general symbolic theorem and independently replayed four-prime example. The uniform inverse-precision problem and fully robust exact-endpoint problem are distinguished from arbitrary-weight precision and ordinary complexity throughout.

## 1. Unconditional finite catalogue improvement
Let P be a finite prime set. For a positive read-once +/× formula T, L counts ones and r_p is the uniform unit-weight robust valuation, equal to the least degree of a p-unit incidence count. At a sum, a prime dividing the output is either born (both children units at p, r_p=1) or inherited (both children divisible, r_p=min of child depths). At a product, r_p adds. Always r_p≤v_p(V). Define G(x)=min L over r≥x; use the formal empty product for x=0. Let m(Q)=min C(n) over positive multiples of b_Q=prod_(p in Q)p, and m(empty)=0. Let E(k) be the maximum value of a k-leaf formula, E(0)=0; E(k) is strictly increasing for positive k and is computed exactly by the standard sum/product recurrence. A minimum-multiple formula supplies r_p≥1 for every p in Q, since its value is divisible by p.

Flatten a G-optimal reduced formula into outer additive-root blocks. Each block A+B is individually optimal for its own robustness vector (otherwise replace it to reduce total cost). Write r=x+1_Q, with x the inherited vector and Q the disjoint set of born primes. Each child supplies x. Replace the block with the cheaper child times an m(Q)-cost witness (empty factor if Q is empty). Therefore each nontrivial optimal additive block satisfies

    L(A+B) ≤ 2m(Q),  max(L(A),L(B)) ≤ m(Q),
    b_Q prod_p p^(x_p) ≤ V(A+B) ≤ 2 E(m(Q)).

The second inequality follows more strongly from L(A+B)=G(r)≤G(x)+m(Q), and both children cost at least G(x). A nontrivial optimal block must have Q nonempty; otherwise its inherited vector is already supplied by a cheaper child (or the formal empty product when r=0). This improves the archived generic 2 sum m(p) leaf bound to 2m(Q) for each born subset, and bounds its inherited signature independently of tree shape. A finite exact catalogue can be generated from these restrictions. They do not bound all supplied expressions, only optimal free-endpoint robustness blocks.

## 2. General squarefree transfer theorem — no LP gap hypothesis
Let H_Z(x) be the minimum cost of a multiset of nonempty squarefree coalition blocks Q with costs m(Q), covering demand x. It is equivalent to exact allocation: remove surplus incidences from blocks, use monotonicity of m, discard empty blocks. Thus H_Z is monotone and subadditive, H_Z(1_Q)=m(Q) (one block suffices, while multiplying any covering blocks gives a multiple), and H_Z(x)≥m({p})x_p for every p. The construction gives G≤H_Z.

Theorem. Suppose for every p∈P and every nonempty Q⊆P\{p}, at least one of

    m(Q) ≤ 2 m({p}),     or     b_Q p² > 2 E(m(Q)−1)           (ST)

holds. Then G(x)=H_Z(x) for every integral x≥0. Consequently the full uniform coefficient polytope is exactly W={c≥0 : sum_(p∈Q)c_p≤m(Q) for all Q}. If additionally C(b_Q)=m(Q) for all Q, the exact-endpoint fully robust cost R(x) also equals H_Z(x).

Proof. If G<H_Z, choose a smallest-leaf formula violating L≥H_Z(r). A leaf cannot violate; a product cannot violate because child robustness vectors add and H_Z is subadditive. At an additive root write r=x+1_Q with x inherited and Q born. Each child has r_child≥x and cost≥H_Z(x) by minimality and monotonicity. Since L<H_Z(r)≤H_Z(x)+m(Q), each child costs at most m(Q)−1. Thus Q is nonempty, and output is divisible by b_Q prod p^(x_p) while value is at most 2E(m(Q)−1). If some x_p≥2, H_Z(x)≥2m({p}), so m(Q)>2m({p}), and the divisibility/size bound contradicts the second alternative of (ST). Hence r is squarefree. But L≥m(supp r)=H_Z(r), contradiction. Therefore every formula obeys the H_Z bound, and G=H_Z. For c≥0, the squarefree constraints are necessary by minimum-multiple witnesses and sufficient since every allocation costs≥c.x. The covering LP dual is W, and by rounding up optimal fractional allocations or clearing rational denominators, g(x)=lim G(kx)/k equals the fractional allocation cost. If all minimum multiples occur at the exact squarefree endpoint, exact allocations yield R≤H_Z; G≤R proves equality. No assumption on the fractional/integer allocation gap is needed. This replaces the more restrictive matching transfer argument in the preceding six-prime note.

The criterion is sufficient, not claimed necessary. A stronger finite search for potential violations can enumerate disjoint Q and inherited x with max x_p≥2, H_Z(x)≤m(Q)−1, b_Q prod p^(x_p)≤2E(m(Q)−1), and H_Z(x+1_Q)>2H_Z(x). Any minimal violation must have such a signature. More sharply, enumerate child budgets j,k≥H_Z(x), j+k≤H_Z(x+1_Q)−1, and require that b_Q prod p^(x_p)≤E(j)+E(k). If all fail, squarefree transfer holds. These tests are purely integer arithmetic and may be far cheaper than enumerating all formulas. If a candidate survives, it is not a counterexample until a realizing expression is exhibited.

## 3. A four-prime exact hypergraph system
P=(5,11,29,47), N=74965. The following irreducible allocation blocks suffice. Constants n mean any indicated n-leaf flat sum unless an explicit cheaper construction is given: 7=1+2*3 costs 6; 11=2+9 costs 8; 13=1+3*4 costs 8; 29=1+4*7 costs 11; 47=2+9*5 costs 13; 43=1+2*3*7 costs 12; 9=3*3 costs 6; 16=4*4 costs 8.

| Q | Value | Cost | Saving over singleton costs |
|---|---:|---:|---:|
| 5 | 5 | 5 | 0 |
| 11 | 11 | 8 | 0 |
| 29 | 29 | 11 | 0 |
| 47 | 47 | 13 | 0 |
| 5,11 | 55=1+2*3*9 | 12 | 1 |
| 5,29 | 145=1+16*9 | 15 | 1 |
| 5,47 | 235=1+2*9*13 | 17 | 1 |
| 11,47 | 517=1+3*4*43 | 20 | 1 |
| 11,29,47 | 14993=1+16*(1+2*4*9*13) | 30 | 2 |

The triple cannot be replaced by singleton and pair blocks: its singleton baseline is 32, and only one pair among its vertices saves a leaf, so any such partition costs at least 31. All 15 squarefree m(Q)=C(b_Q), in bitmask order with P as above, are

    5,8,12,11,15,19,23,13,17,20,25,24,28,30,35.

The displayed blocks generate the table by disjoint allocation. The exact C++ DP through 250000 tests every possible cheaper multiple using E(cost−1) and passes 21 exclusions. Independent Python target recursion with base DP through 1200 passes the same 21. It also verifies the 28 cases of (ST), of which 10 require its second alternative. For instance, at p=5, Q={11,29,47}, m(Q)=30, b_Q p²=374825>2E(29)=78732. Thus the theorem determines G=R for all four-dimensional exponent vectors. Full W is defined by singleton and the five nontrivial coalition constraints of the table; all other constraints follow by block partition. No arbitrary-weight homogeneous certificate is claimed.

## 4. Exact integer hypergraph allocation formula
Let x=(a,b,c,d) denote precision demands at 5,11,29,47. Baseline B=5a+8b+11c+13d. Let Y=b+c+d, u=min(b,d), m=min(b,c,d). A triple allocation of t blocks, 0≤t≤m, saves 2t. Residual pair graph consists of a star centered at 5 with leaf capacities b−t,c−t,d−t, plus edge (11,47). Write v for number of these extra edges. For fixed t, the best pair saving is

    max_(0≤v≤u−t) [v+min(a,Y−3t−2v)]
      = min(Y−3t, a+u−t, floor((a+Y−3t)/2)).

Indeed the two affine branches a+v and Y−3t−v meet at the midpoint; taking the nearest feasible integer gives the expression. Thus savings k feasible with t iff

    max(0,k−a−u,2k−a−Y) ≤ t ≤ min(m,Y−k).

All quantities are integral, so comparing lower and upper endpoints gives the exact maximum

    K_Z=min(Y, a+u+m, floor((a+Y+m)/2), floor((a+2Y)/3)).

The additional bound floor((a+u+Y)/2) is redundant since m≤u. Therefore

    G(x)=R(x)=B−K_Z.                                         (F)

For real allocation replace floors by their arguments, producing K_R and g=B−K_R. For integral x, K_Z=floor K_R; hence G(x)=ceil g(x). The integer precision epigraph monoid is normal: its saturation is the integral points of the fractional epigraph (clear denominators), and these coincide by (F). The group completion is the full lattice via singleton and budget-slack generators. This is a normal system despite thirds in the dual body, in contrast to the previous nonnormal six-prime example.

Independent allocation DP agrees with (F) at all 6561 demands 0≤a,b,c,d≤8. This is a regression of the symbolic formula, not its proof.

## 5. A genuinely denominator-three vertex
The vector

    c*=(14,22,31,37)/3

satisfies every squarefree constraint and is tight exactly on the three star edges and the triple {11,29,47}. Their four incidence columns have determinant of absolute value 3, hence c* is a vertex. At equal demand k, fractional allocation gives k/3 copies of each of 55,145,235 and 2k/3 copies of 14993. It costs 104k/3, matching c*. Equation (F) yields for all k≥0

    G(k1)=R(k1)=ceil(104k/3),  g(k1)=104k/3.

Exact error is 0,1/3,2/3 for k congruent to 0,1,2 mod 3, respectively. This gives a certified arithmetic precision regime of least period three, whereas the earlier triangle gave period two. The 104-leaf product of one copy of each star edge and two of the triple has endpoint N³, and has robustness 3 at each prime. It follows also that C(N)=35 and C(N³)≤104<105; no ordinary-complexity lower bound on higher powers follows from (F). With all 104 leaf weights 1/3 the product supplies one unit of real weighted precision per prime (each squarefree block provides 1/3). Therefore M_R(1)≤104/3, M_Z(1)=35 by the unit-demand localization theorem; equality of M_R with g is not proved.

## 6. General abstract higher-denominator model
Consider r≥2 peripheral vertices, one center, singleton baselines, r star edges of saving one and a peripheral r-hyperedge of saving r−1; assume no other saving blocks. For center demand a and peripheral capacities b_i, put Y=sum b_i and m=min b_i. For t hyperedges, savings = min(a+(r−1)t,Y−t), 0≤t≤m. Comparing interval endpoints gives exact integer saving

    min(Y, a+(r−1)m, floor((a+(r−1)Y)/r)).

Continuous formula drops the floor, so normality again holds. Equal unit demands use fractional star multiplicities 1/r and hyperedge (r−1)/r and have savings r−1+1/r. The star-plus-hyperedge incidence determinant has absolute value r. This abstract allocation family exhibits arbitrary denominators and rounding periods. Arithmetic realization for r>3 is an open construction problem here; the four-prime example includes an extra saving edge but retains the same denominator-three regime. Do not assert arbitrary denominator arithmetic realization from this model alone.

## 7. Verification, scope, and next steps
`prime_hypergraph_scan.cpp` gives an independent exact all-splits and all-divisor-pairs DP through 250000. `prime_hypergraph_certificate.py` uses a small base DP and separate target feasibility recurrence, checks explicit formulas and all minimum-multiple exclusions, the transfer condition, the dual vertex, and allocation regression. The actual completed output is `prime_hypergraph_replay.log`. The exploratory search used floating LP to identify a candidate after a smaller-range search found none; all proof-critical comparisons are exact integer/rational operations. Prior archive's six-prime matching and hole classification are consistent with the new general transfer mechanism, but this turn does not replay all their certificates. The new theorem pertains only to uniform robust valuations, not arbitrary weighted depths. General coalition sufficiency, arbitrary-weight equality, unrestricted ordinary complexity, formal proof-assistant checking and publication priority remain open/unverified. Next: search for larger incidence determinants and genuinely higher saturation indices using exact squarefree transfer rather than large residue-state automata; examine the surviving inherited signatures where (ST) fails.

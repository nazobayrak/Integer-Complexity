# Explicit sparse ternary chambers and a rank obstruction to cheap trees

2026-12-15. Continues [arithmetic carry chambers](arithmetic-carry-chambers.md), [digit-path inversion](digit-path-inversion.md), and the existing [complete defect-two cover](../../integer-complexity/arithmetic-literature-review-complete-defect-two-cover-benchmark.md). The explicit small cases use ordinary integer complexity; the rank obstruction extends to the fixed weighted grammar. No claim of literature priority. No new dyadic certificate.

## 1. Exact three-unit-digit formula

For t>u>v>=0, C(3^t+3^u+3^v)=3t+2. Horner evaluation attains the upper bound, omitting the leading unit before the first ternary power. A putatively cheaper optimum has defect <1, since its cost <=3t+1 and n>3^t.

Use the defect-two cover's proof: stop at values <=10; retain the larger child at every remaining addition. Each +1 charges strictly more than 2/3, +2 strictly more than 4/3, and +3 impossible. Terminal products of 2,3,5,7 are cost-exact. Thus at defect <1 there are at most one retained +1 and no other retained additions.

With no retained addition the odd target has no binary factor, and the total defect of nonternary factors is <1. The defects of 5 and 7 are respectively 5-3log_3 5 and 6-3log_3 7, each >1/2, so the nonternary factor is 1,5 or 7, none with three distinct unit digits. With one retained addition the shape is A*3^x*(B*3^y+1), where the combined constant factor defect is <1/3. The defects of 5 and 7 exceed 1/3, and 4 times the defect of 2 exceeds 1/3. Thus A,B are powers of 2 with total exponent <=3. Oddness forces A=1. For y=0 the possibilities B+1 are 2,3,5,9, none with the required digit pattern after a ternary shift. For y>=1 the shifted ternary digits of B and the low unit are disjoint. B in {1,2,4,8}, of which only 4 gives two unit digits. The resulting display costs 3x+3y+4+1=3t+2, contrary to the cheaper cost. All cited numerical inequalities follow by raising to powers of 3 (4*(2-3log_3 2)>1/3 iff 3^23>2^36).

The simpler two-unit-digit formula C(3^t+3^u)=3t+1 follows from the growth lower bound and the Horner upper bound. C(3^t)=3t for t>=1; C(1)=1.

## 2. Exact four-unit-digit chambers with gaps >=16

For a<b<c<d, let n=3^a+3^b+3^c+3^d. Assume all three gaps >=16. Then
C(n)=3d+2 if a+d=b+c, and 3d+3 otherwise.
The general upper bound is 3d+3; in the equality chamber use 3^a(3^(b-a)+1)(3^(c-a)+1) for 3d+2.

For a possible optimum of cost <=3d+2 the defect is <2; apply the complete defect-two cover. Write A,B,D for products of atoms 2,5,7 with exact charged costs, and permit external ternary shifts. The shape menus and maximum combined nonternary defect are: constant A (2); one correction A(BX+1) (4/3); one correction A(BX+2) (2/3); nested A(B(DX+1)Y+1) (2/3); product A(BX+1)(DY+1) (2/3). As usual X,Y are powers of 3, and empty units have to be realized in actual summand contexts. For our necessary screen we may even omit nonempty restrictions.

Expand each shape in formal monomials; let S be total ternary coefficient digit sum, J=(S-4)/2. If J is negative or nonintegral, reject. Otherwise for every coefficient c_i, every final token descended from its digits must lie in the interval
[L_i+min_digit_offset(c_i), L_i+max_digit_offset(c_i)+J].
By the carry-forest theorem this interval has width at most max_offset-min_offset+J, and includes all its descendant positions. The exact finite certificate in explicit-sparse-chambers-replay.js enumerates the whole atom catalogue and computes the maxima below. It uses only BigInt powers and digits: for total atom counts (u,v,w), L=2u+5v+6w, M=2^u*5^v*7^w, the cap H/3 is exactly 3^(3L-H)<=M^9 (automatic for nonpositive exponent). Bounds u<=18,v<=3,w<=2 follow from individual defects and the defect-two cap, and are checked by the first excluded powers. Defects of atoms are positive, so this bounds every total. All allocations to A,B,D are enumerated. Counts before deduplication and widths after the J test:

| Shape | Count | Maximum width |
|---|---:|---:|
| Constant | 71 | 15 |
| One +1 | 216 | 15 |
| One +2 | 30 | 7 |
| Nested | 87 | 7 |
| Product | 87 | 9 |

Thus every coefficient supplies tokens to at most one distinct target digit position when all gaps >=16. Every one of the four target positions must receive at least one coefficient. Only the product shape has four formal monomials, so it must supply exactly one coefficient per position. Positivity implies each whole coefficient times its exponent power equals exactly one ternary power. All coefficients A,AB,AD,ABD are coprime to 3 and therefore all equal 1. The four positions must be x,x+y,x+z,x+y+z in sorted order, with y,z positive distinct; hence a+d=b+c. The corresponding charged cost is 3(x+y+z)+2=3d+2. This rules out a cheaper display in the equality chamber and any cost <=3d+2 outside it. Notice this is a sufficient uniform gap bound, not the smallest possible threshold. In particular 256=3^5+3^2+3+1 has C=16 by the ordinary upper bound 2*8 and growth lower bound; the rectangle condition fails and small gaps can save two leaves.

## 3. General rank obstruction from digit independence

Return to the weighted grammar and efficient base g, shifted efficient cost lambda, multiplication fee mu. Let w0>=1 be the minimum integer leaf cost. Fix an integer D>=0 and consider any representation with defect <=D. Use the finite-core extraction and semigroup-normalized region catalogue. For each recorded correction u with value s_u, charge t_u=W(S_u)+alpha>=1 and retained child value P_u, its exact defect contribution is
t_u-lambda log_g(1+s_u/P_u).
Every correction charge is nonnegative by the large-addition threshold of extraction (at least t_u/2), and the bad terminal defects are nonnegative. There are q<=2D/w0 correction edges. In the original extracted tree and normalized region template the retained values P_u are identical, so the ledger survives the normalization.

Choose an integer E>=1 large enough that for every correction constant s in the finite catalogue,
lambda log_g(1+s/g^E)<1/(D+1).
This is effective via (g^E+s)^(lambda*(D+1)) < g*(g^E)^(lambda*(D+1)). If the region exponent e_u>=E, then P_u>=g^E, so its charge >D/(D+1). There can be at most D nonroot slots with e_u>=E: D+1 such contributions would exceed D. D=0 gives no corrections directly. The external exponent is not subject to this restriction.

For each template let hmax be its largest coefficient digit offset, S its initial coefficient digit mass, and q its nonroot slot count. Define B as the maximum of q*(E-1)+hmax+S across the catalogue (or zero for a vacuous catalogue). By the carry-forest identity each target digit position t_j descends from some initial token and hence is
t_j=e_root + sum_{v active} a_jv e_v + eta_j,
where active means nonroot e_v>=E, each a_jv in {0,1}, and 0<=eta_j<=B (bounded slots and carry depths absorbed). Consequently all digit differences from any one fixed position t_0 have the form
t_j-t_0 = sum_{v active} (a_jv-a_0v)e_v + z_j, |z_j|<=B.
The matrix of any D+1 selected differences has at most D columns, entries in {-1,0,1}, so there is a nonzero integral left-kernel vector u with l1 norm <=(D+1)!. Proof: choose h independent rows, where h is its rank, select h independent columns for them, append one further row, and take the signed h-by-h minors; these coefficients give a dependency on every column, have magnitude <=h! by the determinant expansion, and at least one is nonzero. If h=0 use a coordinate vector.

Theorem. For any integer of defect <=D, any D+1 selected digit differences from a common reference digit satisfy a nonzero bounded integer relation
|sum_j u_j(t_j-t_0)| <= B*(D+1)!,
0<||u||_1<=(D+1)!.
The relation is approximate with a uniform finite error depending only on grammar and D, not on the digit gaps. This is an explicit arithmetic-tree rank obstruction and does not confuse residue rank with attainable exponents.

For ordinary complexity a target with m unit ternary digits has upper bound 3t+m-1. Put D=m-2 (m>=2). If all nonzero integer combinations of its m-1 gaps relative to its first digit with l1 norm <=(m-1)! have absolute value >B*(m-1)!, then C=3t+m-1. Indeed cheaper cost implies defect <=D. This is a genericity condition, much stronger than just large gaps. Examples exist by choosing successive gaps as increasing powers of a sufficiently large integer and scaling: the largest nonzero term dominates every smaller term for bounded coefficients. It is not a necessary criterion.

For n=product_{i=1}^r (3^a_i+1), a_i>=1 and all subset sums distinct (so every expanded digit is a unit), the analogous test with D=r-1 on the r individual exponents a_i (reference 0) proves C=3 sum_i a_i+r whenever no bounded relation passes. Upper bound follows from multiplying the r cost-exact factors. For r=1 the previous two-digit result suffices. This is an infinite family of exact multiplication-shaped chambers of arbitrary rank, not a statement that all subset-sum patterns have that cost.

The constants can be computed from the finite catalogue, but have not been optimized or evaluated here for general D. The argument only forces enough active corrections to explain independent gaps; it cannot imply a general unrestricted complexity formula.

## 4. Replay and limits

Run node explicit-sparse-chambers-replay.js. 491 undeduplicated templates reproduce the finite width bound 15. Independent ordinary integer-complexity DP through 10,000 checks all 84 three-unit-digit targets and all 34 rectangle patterns among 126 four-unit-digit targets; these rectangle cases happen to have intercept 2 in that finite range, but only the separated case is universally proved here. Four-digit intercept counts: 4 at 1, 42 at 2, 80 at 3. The replay lists the nonrectangle savings explicitly. It does not test the large-gap target numbers by exhaustive ordinary DP; the complete finite-catalogue screen and carry theorem prove that result. The new rank obstruction is symbolic, not computationally benchmarked. Existing files and shared indexes remain unchanged.

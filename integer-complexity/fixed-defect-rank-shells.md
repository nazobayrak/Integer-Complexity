# Fixed-defect rank shells: sharp rank growth, ternary valuation, and exact tail DP

Research continuation — 13 December 2026. Builds on `integer-complexity-ranked-residue-audit-2026-12-12.md` (Drive 1Ok0TVSADgxf17A5h4Iy6h8exAagxIASg), today's bounded-defect catalogue query note (1WsDCS-2b6AZ0i9nWo0-97fnC8kgX720gATZZ9VZuF0s), and the exponent-141 residual screens (1NmjT5AubIxQvVTl0M1mIiKhaOnR9bXHEoHeoYetiy7U). No new power-of-two endpoint closure is asserted. All lemmas below have proofs; publication priority for the shell recurrence and rank refinements is not established. Original files are unchanged.

## 1. Definitions and known input

C(n) is integer complexity with C(1)=1. Selfridge's growth inequality is C(n) >= 3 log_3 n. Write budget defect b_l(n)=l-3 log_3 n, and intrinsic defect delta(n)=C(n)-3 log_3 n. For real D>=0 define the closed budget tail

    H_l(D) = {n>=1 : C(n)<=l, b_l(n)<=D}.

Define R_{l,m}(n)=#{x>n : C(x)<=l, x=n (mod m)}. If n>=3^((l-D)/3), every larger attainable x lies in H_l(D). Distinct values, not formulas, are counted. For root-specific tails, add the requirement that the formula has an additive root or a proper product root (both values >1), respectively. Root cost need not be globally minimal.

Known input: Altman, *Integer Complexity: Representing numbers of bounded defect* (2016), Theorem 4.9 and Theorem 1.5, https://arxiv.org/html/1603.06122 . For any s>0 there are finitely many cost-labelled pairs (f,c), with f a nonnegative integral multilinear polynomial of degree d<=floor(s), having positive constant and full-monomial coefficients. Every n with delta(n)<s admits an efficient augmented representation

    n=3^j f(3^k1,...,3^kd),  C(n)=c+3(j+sum k_i), j,k_i>=0.

The efficient statement follows by applying Theorem 4.9 to the leader of n and restoring the powers of three at unchanged defect. The source's theorem is about leaders, not an arbitrary cover of all integers; using the leader step is essential. Altman–Zelinsky, *Numbers with Integer Complexity Close to the Lower Bound* (2012), Theorem 6.6, https://arxiv.org/html/1207.4841 , proves cumulative bounded-defect counts of order (log x)^(floor(s)+1). The following is a fixed-budget shell refinement, not a claim to have originated bounded-defect counting.

## 2. Shell counting theorem (proved from known input)

For fixed real D>=0, put q=floor(D). Then

    |H_l(D)|=O_D((1+l)^q),
    R_{l,m}(n)=O_D((1+l)^q) if b_l(n)<=D,

uniformly in the modulus. The same upper bounds hold for the two root-specific classes.

Proof. Choose D<s<q+1, so that every n in the shell is efficiently represented by one of the finite pairs of degree d<=q. Put W=j+sum k_i and A=f(1,...,1)>0. Multilinearity and positivity imply n<=A 3^W. The budget and shell impose

    (l-D)/3 - log_3 A <= W <= (l-c)/3.

This interval has width bounded independently of l. For each possible integer W, there are binomial(W+d,d) nonnegative assignments to j,k1,...,kd, and hence O_D((1+l)^d) outputs. Sum over the fixed finite catalogue. This argument uses the efficient cost labels; a bare low-defect cover would not justify the upper bound on W. D=0 is included by taking 0<s<1. A catalogue may have very large constants; the bound is not uniform in D.

## 3. A valuation-rank theorem (proved)

For any fixed low-defect polynomial f, let a0 be its positive constant coefficient and let W_f be the sum of the ternary digit sums of all coefficients. Then, uniformly for all nonnegative exponent assignments,

    v_3(f(3^k1,...,3^kd)) <= B_f := v_3(a0)+floor((W_f-1)/2).

Proof. Expand each coefficient in base three, and hence f(3^k) into W_f unit powers of three, allowing repetitions. The least exponent u in this multiset is at most v_3(a0). If the final valuation is v, for each level u,...,v-1 at least one ordinary ternary carry must occur: at u there is a positive population with final digit zero, and each carry supplies a positive population to the next level. Each carry reduces the total population by two. At least one final digit unit survives, so v-u<=(W_f-1)/2. No cancellation or floating point is involved. The same proof works at base p with division by p-1.

Consequently for fixed D and any t>=0,

    #{n in H_l(D): v_3(n)=t} = O_D((1+l-3t)^max(q-1,0))

when l>=3t (otherwise the set is empty). This bound is uniform in t. In an efficient representation of valuation t, the exterior exponent j lies in [max(0,t-B_f),t]. There are O_D(1) choices of j and W, then only d internal exponents of prescribed sum W-j <= (l-3t)/3 + B_f. For d>=1, stars-and-bars gives O_D((1+l-3t)^(d-1)); for d=0 there are O_D(1) values. Sum over the catalogue.

For any modulus m divisible by 3^h, a residue r with v_3(r)=t<h fixes the valuation of every integer in that class, so its rank bound loses one power of the leaf budget. Here v_3(r) is computed from any representative not divisible by 3^h. If r=0 mod 3^h, this improvement does not follow, and is generally false. This is a direct bridge between the ranked-residue framework and the project's ternary-precision work.

## 4. Sharpness, including holes rather than just attainable targets (proved)

Fix an integer q>=1 and let l=3S+q. For any q distinct exponents 0<=e1<...<eq<S, the integer

    n=3^S+sum_{i=1}^q 3^ei

has a formula with at most 3S+q ones: use Horner evaluation in base 3 with the displayed gaps, followed by the final exterior power of three. Omit a unit multiplier when a gap is zero. Its ternary digits identify the exponent set uniquely. Thus |H_l(q)| >= binomial(S,q), which proves the sharp shell exponent q along these budgets. Requiring all e_i>=h gives binomial(S-h,q) distinct values in the zero class modulo 3^h. Requiring e1=t<h, all other exponents>=h, gives binomial(S-h,q-1) distinct values in residue 3^t modulo 3^h. This proves sharpness of the fixed-valuation upper exponent along this sequence (for q=1, the inclusive count is bounded but nonzero). The sparse ternary construction is a shell specialization of the family used by Altman–Zelinsky in their cumulative lower bound.

Stronger worst-case rank statement: fix h and take candidate targets in [3^S, 3^S+3^floor(S/2)] in the zero residue modulo 3^h. There are exponentially many such targets but only O(S^q) attainable ones by Section 2. Choose an unattainable target n. Restrict all q additional digit positions to >ceil(S/2); every resulting formula value is strictly larger than n, in its residue, and there are Omega(S^q) of them. Hence R_{l,3^h}(n)=Theta(S^q) for some holes. For a nonzero residue 3^t, t<h, fix the digit at t and choose q-1 additional positions above ceil(S/2); for q>=2 the identical argument gives holes of rank Theta(S^(q-1)). For a general fixed modulus m=3^h u, gcd(u,3)=1, restrict the high positions e to e=S mod ord_u(3) (use period 1 when u=1). This still leaves Theta(S) choices and forces all constructed values to one residue mod u. CRT gives a suitable combined residue, and the same holes argument works. These are existence statements for some residue, not uniform lower bounds in every residue. For q=1 and nonzero fixed valuation, the O(1) upper bound suffices.

Thus worst-case completeness of the pure top-K membership test really requires polynomial growth in K, even at fixed budget defect and a fixed modulus. This is a mathematical limitation, not just an implementation issue. Conversely K=1+|H_l(D)| suffices for all high-tail targets, and the rank bound of Section 3 gives the sharper sufficient K when the residue fixes valuation. Other certificates may of course exclude such holes at smaller K.

## 5. Catalogue-free exact shell recurrence (proved)

For integer D>=0 let h_l=ceil(3^((l-D)/3)) (take h_l=1 if l<=D), and F_i={a:C(a)<=i}. Compute F_i only through i=D+1. The following recurrence computes all of H_l(D), using only earlier shells of the SAME D:

    additive row A_l = {2,3} intersect [h_l,l]
                      union {a+b>=h_l : 1<=i<=min(D+1,l-1),
                             a in F_i, b in H_{l-i}(D), a<=b};
    proper product row P_l = {ab>=h_l : 1<=i<l,
                             a in H_i(D), b in H_{l-i}(D), a,b>1};
    H_l(D)=A_l union P_l union ({1} if h_l=1 else empty).

The seeds {2,3} are included whenever their actual costs and tail bound permit. Products by one are removed, and the standalone 1 is treated separately. Every generated integer has the required root formula and budget, and passes the parent bound. To prove completeness, use any root representation of cost <=l and replace child formulas by optimal ones. Allocate unused leaves to one child to get exact budget sum l. For a product root, nonnegative child budget defects add to the parent defect; both therefore lie in their corresponding H(D).

For an additive root n=a+b>=4, a<=b, take i=C(a), j=l-i. Then j>=C(b)>=3 log_3 b, b>=n/2, so

    i <= D+3 log_3 2 < D+2, hence i<=D+1.

Moreover b_j(b)=b_l(n)-i+3 log_3(1+a/b)<=D, because for a>=2, i>=2>3 log_3 2, while for a=1, b>=3 gives 3 log_3(4/3)<1=i. Thus b lies in H_j(D). Values 2 and 3 were seeded. This argument is valid for a root-specific representation even when another root achieves a lower global cost. Induction establishes exactness. No catalogue, floating logs, prime factorization, or heuristic truncation is used by the recurrence. All threshold comparisons can be made using integer cubes and powers of three.

This is directly implementable as a complete replacement for ranked residue generation in the high-value region. For a target n and a disallowed budget l, take any small integer D with n^3>=3^(l-D); check its exact shell membership (or appropriate root row). The absence certifies C(n)>l. Filter by congruence only after computing the shell. In particular an omitted low-value child cannot create a falsely excluded high-tail target.

## 6. A sharper bound on the recurrence's work (proved)

Naive product cross-products give O_D(L^(2D+2)) arithmetic operations through budget L. Sorted rows with a lower-bound binary search for the partner improve this. For one split i+j=l, only pairs with b_i(a)+b_j(b)<=D are visited after the cutoff. Round each child budget defect UP to the nearest half-integer E1,E2. Then E1+E2<=D+1/2: the strict rounding error is <1, and the endpoints lie in (1/2)Z. Consequently floor(E1)+floor(E2)<=D. For a fixed pair of rounded values, Section 2 bounds the two child rows by O_D(L^floor(E1)) and O_D(L^floor(E2)); their product is O_D(L^D). There are only O_D(1) rounded pairs. Hence the actual successful product pairs in each split are O_D(L^D), uniformly. Scanning the first sorted child and doing binary search in the second costs O_D(L^D log(2+L)); inserting distinct results in a balanced tree or sorting them adds at most the same log factor. Additive splits use only bounded small-side sets, so they do not worsen the bound. Over O(L^2) product budget splits, the total is

    O_D(L^(D+2) log(2+L)) arithmetic/comparison operations,
    O_D(L^(D+1)) stored O(L)-bit integers.

Use a polynomial-in-L bit cost per big-integer operation. The Python implementation uses hash sets (expected dictionary performance), and the bound is for fixed D only. It is not an improvement over every fixed-catalogue query algorithm: today's literature note gives a smaller exponent for queries when the fixed catalogue is already available. The merit is that exact tails are generated from scratch and can be verified independently. The same rounding proof for k fixed proper factors uses mesh 1/k and gives O_{D,k}(L^D) admissible product tuples for a single allocation of leaf budgets. The rounded sum is <D+1, so the sum of floors is <=D. This may help multifactor search; not yet benchmarked there.

## 7. An explicit infinite rank-hole family, audited against literature

Altman–Zelinsky (2012), Theorem 6.2, classifies defect <1. Filtering its finite constant families and the (3^a+1)3^b family by budget 3S+1 and threshold 3^S gives the exact identity, for S>=1,

    H_{3S+1}(1) = {3^S} union {3^S+3^i:0<=i<S}
                 union {32*3^(S-3) if S>=3}
                 union {256*3^(S-5) if S>=5}.

Details: every strictly larger attainable n has delta(n)<1. For any constant family v*3^k with cost c+3k, the maximum k is S-ceil((c-1)/3). Any lower k yields n<3^S by the growth bound. Checking the finite families in Theorem 6.2 leaves primitive constants 4,10,28,32,256 (with respective costs 4,7,10,10,16); the first three are already in the binomial family. The latter family forces a+b=S. The threshold 3^S is attainable, so the identity follows. At S=0 the separate row is {1}. This is an explicit consequence of the existing classification, not a new classification claim.

For S>t>=0, the integer n=3^S+2*3^t is not in the shell: its correction is neither a single power of three nor 5*3^(S-3) nor 13*3^(S-5). On the other hand, 3^t(3^(S-t)+2) gives cost <=3S+2, hence C(n)=3S+2. In particular, for S>=7, n=3^S+18 is a hole in residue 0 mod 9 with exactly S-1 larger attainable values at budget 3S+1 (S-3 binomials and two exceptional values). A top-K test with K<=S-1 alone cannot resolve this hole. The true complexity statement is a consequence of known defect classification, but the exact rank obstruction is the relevant new application.

## 8. Independent finite checks and practical status

Companion `fixed_defect_tail.py` (pure Python, exact integers, explicit no-optimized-mode check) and `fixed_defect_tail.log` implement Section 5, with optional additive and proper-product rows. Compared to independent full attainable-set recursion through 22 leaves for each D=0,...,6: 462 all/add/product row comparisons passed. The closed formula of Section 7 matched all 47 rows 3S+1<=141. Rank-hole examples S=20,40,46 give exact ranks 19,39,45 mod 9. Sparse digit lower-bound counts were checked for every displayed feasible sample in the log.

Final row sizes (D,L): (0,141): 1; (1,141): 7; (2,141): 1345; (3,72): 31597; (4,30): 6177. At the budget 122=3*40+2 there are exactly 2066 values strictly above 3^40, of which 780 are in the sparse family. In the class 3 mod 9 at threshold 3^40+3 there are 68 values at or above threshold, including all 38 sparse values of that class. The all-row D=2,L=141 run used 106702 stored values and about 4.76 million qualifying product pair visits. Larger D grows rapidly: an earlier exploratory D=4,L=72 run did not finish within the time limit, so the final reproducible benchmark caps it at L=30. The reported timings are local, not a benchmark against the latest C++ DAG.

The Q=(2^141-1)/7 residual at disallowed budget 274 has budget defect about 12.43 (not in D<=4). Therefore this implementation is not a practical full-tail method for that residual yet. The actual next step is to integrate the exact D<=2 or D<=3 shell checks at low-slack descendants of frontier root splits, reusing caches; compare against current v28+ prefix and modular screens, count genuinely new exclusions, and then explore compact template-based shell queries for larger D. This iteration does not re-audit the historical archives or independently close 140/141 or mixed endpoints. No theorem here requires the reported endpoints. No deletion or overwrite was made.


## 9. Moving ternary-prefix rank loss from separated digit anchors (30 December 2026)

**Existing-idea audit.** At main `a1a5846eb3049ac0eeb7ab3ef0b1bd65293ba317` checked THEORY.md, integer-complexity/index.md, this proof §§2–4, the canonical [digit map](../research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md), [sparse digit chambers](sparse-digit-chambers-and-cube-rigidity.md) §§2–5, [ranked residue windows](ranked-residue-window-counting.md) §§1–2, [ranked concentration](ranked-envelope-concentration.md), the canonical asymptotic polynomial proof and weighted normal-form README. Fixed-valuation rank loss and finite carry traces are existing results. The following is a strict joint refinement to arbitrary separated low digit anchors with moving precision: it bounds the dimension of a joint prefix fiber rather than counting all exponent tuples in a fixed window. Primary inputs are Altman's efficient low-defect cover [1603.06122](https://arxiv.org/abs/1603.06122) and Altman–Zelinsky's cumulative count theorem [1207.4841](https://arxiv.org/abs/1207.4841); the latter does not give this prefix-wise shell refinement. No literature-priority claim.

**Theorem.** Fix real D>=0 and q=floor(D). There are effective constants G_D,L_D (nonnegative integers) and K_D such that for every leaf budget b and precision h satisfying

    1 <= h <= floor((b-D)/3)-L_D,

and every residue r modulo 3^h, select k>=1 nonzero ternary digit positions of its canonical representative in [0,h-1] whose consecutive gaps exceed G_D. Set s=ceil(log_2(k+1)). If s>q, no element of H_b(D) has residue r. Otherwise

    |{n in H_b(D): n ≡ r mod 3^h}| <= K_D (1+b)^(q-s).

The constants are independent of b, h, r and the selected positions. In particular, one anchor loses at least one power, two or three separated anchors lose at least two, four through seven lose at least three, etc. A rank bound at a high-tail target in this residue follows by counting larger attainable integers in the same fiber. It applies as an upper bound also to the two root-specific classes. This bound is complementary to the refined dependence on b-3v_3(n) in §3; take the minimum wherever both are applicable. It does not assert improvement for the zero residue or for a prefix with too little separation.

**Proof.** Take a finite efficient cover as in §1 with strict defect threshold between D and q+1. For one pair (f,c) of degree d<=q, augment by exterior variable e_0=j. Each monomial exponent in 3^j f(3^e) is a dot product of the (d+1)-tuple e with a binary incidence row alpha whose first coordinate is 1. The full monomial row is all ones. Let W=sum e_i. As in §2, W ranges over a bounded number of integers and W>=(b-D)/3-log_3 f(1,...,1). Choose L_D at least the largest ceiling of this logarithm over the cover so that h<=W for every represented integer in the shell. The standalone 1, if needed, is handled separately (when h>=1 and this bound holds for the cover, b is bounded if n=1; enlarge L_D to exclude that case).

Expand all coefficients in base 3 into T unit tokens, with initial positions alpha dot e+o, where 0<=o<=J is a coefficient digit offset. Exactly as in the sparse digit chamber proof, at most floor((T-1)/2) ternary carries transform the multiset into the canonical digit code. Each observed digit unit has at least one original ancestor token. Its position is alpha dot e+o+depth, with 0<=depth<=floor((T-1)/2). Choose G_D=max(J+floor((T-1)/2)) over templates. Thus two selected positions with gap>G_D cannot use the same incidence row, since their offsets plus depths both lie in [0,G_D]. No selected position can use the full row: its initial position would be >=W>=h, and carries only increase positions. We obtain k distinct low rows plus a distinct full binary row, each with first coordinate 1.

A collection of binary rows with affine span of dimension t contains at most 2^t distinct rows: project onto t coordinate columns giving an injective affine map on that span, whose image lies in the t-dimensional Boolean cube. Since all rows have first coordinate 1, their linear rank R is one more than their affine dimension. Hence

    R >= 1+ceil(log_2(k+1)).

For any chosen W and fixed anchor positions, choose rows, coefficient digit offsets and carry depths in finitely many ways independent of b (k itself is bounded by the finite number of coefficient tokens). They impose the k affine equations alpha_i dot e=p_i-o_i-depth_i and the full row equation sum e_i=W. The rank is at least 1+s. If s>d there is no such assignment. Otherwise a system of rank R on d+1 variables in a box of side O(1+b) has O((1+b)^(d+1-R)) integral points: fix the free coordinates and solve for the pivot coordinates, with at most one solution. The bound is uniform in the right-hand sides. Sum over W, finitely many row/offset patterns and the cover. Counting assignments overcounts distinct integers, which is harmless for an upper bound. QED.

**Sharpness on powers-of-two anchor counts.** For each integer q>=1 and 0<=t<=q-1 put k=2^t, so s=t+1. Fix t small positive superincreasing binomial exponents a_i, chosen to be multiples of G_q+1 with distinct subset sums (powers of two times G_q+1 suffice), and P=prod(1+3^a_i) (P=1 for t=0). Choose a fixed h strictly above their total A=sum a_i so the prefix r=P has exactly k nonzero positions separated by >G_q. For integer S growing, let u_1,...,u_(q-t) be superincreasing positive integers, each >h+A, with sum S-A. There are Omega(S^(q-t-1)) choices: pick separated fixed positive fractions of S for the first q-t-1 exponents in sufficiently small intervals, with the last determined by the sum; use fractions with strict superincreasing inequalities (e.g. normalized increasing powers of three), so these inequalities survive the small intervals and the fixed offset A. For q-t=1 there is a single choice. Then

    n=P prod_j(1+3^u_j),   C(n)<=3S+q,   n>3^S,   n≡P mod 3^h.

Hence n lies in H_(3S+q)(q). Distinct tuples give distinct integers: divide by the fixed P, observe the unique ternary support of the product (superincreasing weights give distinct subset sums), and reconstruct the ordered weights by greedily removing the subset sums of weights already recovered. The h restriction holds for all sufficiently large S. Thus this residue fiber has order Theta(S^(q-t-1)), attaining the upper exponent for k=2^t. This is sharpness for those anchor counts, not a claim of equality for every residue or every k.

**Exact finite controls.** Executed: 32,907 subsets of binary incidence rows containing the full row, in dimensions d=0..4, checked |rows|<=2^(rank-1) with exact integer elimination. For five nonnegative multilinear coefficient menus with full and constant terms nonzero, d=1..4, enumerate all exponent tuples with W=1..17 (34,765 fixtures). Expand coefficients in digit units, perform carries while retaining an ancestor incidence row on each resulting unit, choose a separated subset of occupied positions p<W with gap exceeding J+floor((T-1)/2), and verify distinct rows including the full row and the stated exact rank bound: 98,525 selected/full row checks. Finally, for t=0..3, fixed low weights 3*2^i, two superincreasing high weights with prescribed total S=50,60,70, verify 171 exact distinct values and prefix congruences. These are finite structural controls, not a computation of the entire effective low-defect cover, the constants G_D,L_D, or any fixed-target complexity.

**Algorithmic consequence.** For a high-tail rank query, enumerate anchor-associated coefficient/carry-depth states and solve the linear constraints first, then enumerate only integral free coordinates. The candidate count falls at least as in the theorem, before full prefix checks and deduplication. The proof does not require deciding whether a residue can be achieved by a cheaper unconstrained tree outside H_b(D).


## 10. Generic linear prefix-codimension and exceptional relation stratification (30 December 2026)

**Overlap and literature audit.** At main `95ec40db8f5eb08a7dc74f06056767bebbd9f140`, checked THEORY.md, integer-complexity/index, this proof §§2–4 and §9, the canonical digit map, sparse-digit chambers §§2–4, ranked residue windows §1, and the canonical asymptotic theorem's coefficient/profile reconstruction sections. The finite carry trace and generic full sparse-value savings codimension are known from the sparse-digit chambers; §9 gives uniform logarithmic loss for separated observed digits. The following strictly refines that result for joint relative-position relations of a *partial* digit prefix, yielding a linear loss for generic prefixes of any fixed size and quantitative exceptional strata. The primary input is [Altman 2016, Theorems 4.8–4.9](https://arxiv.org/html/1603.06122), checked the efficient leader-cover and degree bound, with exterior powers restored at efficient cost as in §1. No new literature-priority claim. This proof does not extrapolate the separate universal polynomial-support theorem.

**Set-up and theorem.** Fix D>=0, q=floor(D), and the cover of §9. Put W0=floor(b/3). By §2 there is an effective integer B_D such that |W-W0|<=B_D for every efficient shell specialization. Let G_D,L_D be the constants of §9, A=(q+1)!, and M_D=(q+2) A max(G_D,B_D,1). Fix k>=1, and a residue modulo 3^h (h in the range of §9) with selected distinct occupied digit positions p_1<...<p_k<h. Unlike §9, no separation assumption is required. Define the finite relation set

    U(p,W0) = {lambda in Z^(k+1):
        lambda != 0, sum lambda_i=0,
        ||lambda||_infinity <= A, |support(lambda)|<=q+2,
        |sum_(i<=k) lambda_i p_i + lambda_(k+1) W0|<=M_D }.

Write rho for the rational rank of these relation vectors. This is an effective function of the observed prefix and budget, not of the unknown template. Then a shell specialization is impossible if k-rho>q. Otherwise

    count{n in H_b(D) : n = residue mod 3^h}
        <= O_(D,k)((1+b)^(q-k+rho)).

For separately G_D-separated positions combine with §9, taking the tighter exponent (and rejecting if either necessary rank is impossible). In particular **if there are no bounded affine near-relations, every fixed observed digit costs a full exponent of shell rank**. The rank test is sufficient for a bound, not for membership or attainment.

**Proof.** As in §9, for an efficient representation every selected position has an ancestor coefficient token. Its incidence vector alpha_i is binary with first coordinate 1 and

    alpha_i dot e = p_i-delta_i, 0<=delta_i<=G_D.

Append alpha_(k+1)=all ones, with alpha_(k+1) dot e=W. These rows need not be distinct. Let their rational row rank be R<=d+1<=q+1. Choose R independent rows and R columns giving a nonsingular integral R-by-R minor of determinant Delta. For each of the other k+1-R rows, Cramer's rule writes Delta times that row as an integral combination of the chosen basis rows, with coefficients obtained by replacing one row in the minor. Every determinant has absolute value <=R!<=A by expansion into permutation products of binary entries. Thus each relation has support<=R+1<=q+2 and coefficients <=A, and these relations are independent because each has its own nonbasis coordinate of coefficient Delta!=0. The common first coordinate 1 forces the sum of coefficients to be zero. Applying each relation to the exponent vector and substituting p_i and W0, the residual is bounded in absolute value by (q+2) A max(G_D,B_D), including the possible final W0-W offset. Each relation belongs to U. Therefore rho>=k+1-R, or R>=k+1-rho. Since d+1>=R, no representation exists for k-rho>q. Otherwise fix the finitely many template and ancestor offsets and W choices and solve the R independent affine equations as in §9. At most O((1+b)^(d+1-R)) integral solutions remain, bounded by the exponent claimed. The finite pattern constant may depend on k; it is independent of b,h,positions and residue digits.

**Quantitative exceptional strata.** Uniformly in W0 and h>=1, the number of choices of ordered k distinct positions in [0,h-1] for which rho>=t is

    O_(D,k)((1+h)^(k-t)),       0<=t<=k.

Proof: choose t independent near-relation vectors from the fixed finite candidate set. Their first k coordinates remain independent, since the last coordinate is minus the sum of the first k. The near-equalities impose t linear forms in the p_i each belonging to an interval of 2M_D+1 possible integer values after translating by the constant coefficient times W0. Fix the t right-hand side values and k-t free coordinates of p; pivot inversion gives at most one solution. Sum over the bounded choices. This yields the counting statement even when W0 varies with b or lies close to h. In particular except for O(h^(k-1)) position tuples, rho=0. For k>q, potentially feasible prefixes are in the more restrictive exceptional set rho>=k-q, of cardinality O(h^q). For k<=q, among generic prefixes each conditional tail rank is O(b^(q-k)). The theorem also gives a stratified bound for larger fibers: any fiber exceeding the bound for rho<t must lie in the locus rho>=t, whose codimension is at least t. This is unlike the fixed full-digit-position savings count in sparse-digit chambers because unobserved high digit positions and entire output values vary inside a fiber.

**Generic sharpness in an actual shell.** Fix integers q>=1, 1<=k<=q and let b=3S+q, D=q, h=floor(eta S) for fixed 0<eta<1. For all sufficiently large S the precision hypothesis holds. Take *any* k distinct low positions p_i<h and set the corresponding k digits to one with all other low digits zero. For every choice of q-k distinct high positions in [h,S-1], the integer

    3^S + sum_(i<=k) 3^p_i + sum_(chosen j) 3^j

has a valid Horner formula of cost <=3S+q, is >3^S, and has the specified prefix. There are binomial(S-h,q-k)=Theta(S^(q-k)) distinct integers in that fiber (one if k=q). Of the binomial(h,k) possible low position sets, all but O(h^(k-1)) have rho=0 by the preceding theorem. Consequently **a density-one set of unit-digit prefixes attains exactly the rank-growth exponent q-k** in this band, not merely an upper estimate. For nonunit digits this lower construction need not preserve the cost. For some exceptional prefixes §9's logarithmic bound is sharp, so linear loss cannot hold uniformly without the relation hypothesis.

**Finite check.** Executed 3,600 exact binary incidence fixtures, q=0..5, six hundred each, selecting 1..9 arbitrary low rows (allowing repetition) plus the full row. Use exact integer minor expansion to pick independent rows, Cramer's rule to generate one integral relation per nonbasis row, random nonnegative exponents, offsets in [0,7] and W0-W in [-5,5]. All 10,990 constructed kernel relations had coordinate sum zero, coefficient size <=(q+1)!, and the predicted residual band; 2,014 involved at least three nonzero coefficients. This checks the algebraic mechanism, not the full effective defect catalogue or a fixed-target solver. The density-one and exponent conclusions are proved above independently of these finite controls.


## 11. Short-prefix full-row independence and sharp rank collision moments (30 December 2026)

**Overlap audit at `fe0aa5bd361344a3c52712a00202ed7e35890618`.** Checked THEORY.md, integer-complexity/index.md, this proof §§2–4,9–10, the canonical ternary digit map, sparse-digit-chambers-and-cube-rigidity.md, ranked-envelope-concentration.md, and ranked-residue-window-counting.md. The efficient finite cover, separated-anchor bound, and generic near-relation stratification are established there. This is a strict strengthening of §9 when the prefix is short relative to the full exponent, and gives sharp joint fiber moments over all prefixes with at least k separated nonzero anchors. The proof reuses the existing carry-ancestor and binary-row projection lemmas; no new low-defect classification or literature-priority claim is made.

**Independent full row from a small sum of anchor positions.** Fix D>=0, q=floor D, and all notation and hypotheses of §9. Select k>=1 G_D-separated occupied digit positions p_i<h. Let P be the sum of the largest min(k,q+1) selected positions. With the same L_D as §9 (or any larger one), assume

    P < (b-D)/3 - L_D.                                      (A)

In particular this holds when (q+1)h <= (b-D)/3-L_D since p_i<h. Put s=1+ceil(log_2 k), including s=1 for k=1. Then

    |{n in H_b(D): n≡r mod 3^h}| <= O_D((1+b)^(q-s))  if s<=q,

and the fiber is empty if s>q. The bound is uniform in the selected positions, r and h; as in §9, k cannot exceed the fixed bound on token count. Compared with §9's ceil(log_2(k+1)) loss, this improves the exponent by one whenever k is not a power of two. It also improves emptiness detection, e.g. for q=2 and k=3 in the indicated band.

Proof. For each efficient specialization, choose the distinct low incidence rows alpha_i as in §9, with alpha_i dot e = p_i-delta_i <=p_i and e>=0. Let R be their rank; R>=1+ceil(log_2 k) by cube projection. If the full row 1 belonged to their linear span, choose R basis rows. Their union of supports must contain every coordinate of the full row, since otherwise the same coordinate vanishes for every linear combination. Therefore nonnegativity of e gives

    W=1 dot e <= sum_(basis i) alpha_i dot e <= sum_(basis i) p_i <= P.

The bound W>=(b-D)/3-L_D from §9 contradicts (A). Thus the full row increases rank by one, even when the selected low rows have affine dependencies. Fix the finitely many row/carry-offset choices and W values. Exactly as in §9, the independent system has rank at least R+1>=2+ceil(log_2 k), in d+1 variables where d<=q is template degree. It has O((1+b)^(q-s)) integral solutions, or none if s>q. This is an additional purely combinatorial support-coverage test, not a claim of generic independence for all prefix lengths. It can be combined with the existing near-relation rank estimator (§10).

**Sharp aggregate collision moments.** For fixed integer k>=1 and precision h satisfying the stronger band (q+1)h <= (b-D)/3-L_D, let R_k be the residues modulo 3^h having at least k G_D-separated nonzero digit positions. Let N_r be their actual shell-fiber sizes and let p>=1 be any fixed real moment order. If s>q all N_r vanish. If s<=q then

    sum_(r in R_k) N_r^p = O_(D,k,p)((1+b)^(s+p(q-s))).

Indeed max N_r=O_D((1+b)^(q-s)) by the theorem and sum N_r<=|H_b(D)|=O_D((1+b)^q) by §2. Multiply the latter bound by (max N_r)^(p-1). Thus for p=2 the number of ordered equal-prefix shell pairs with this observed anchor condition is O(b^(2q-s)). Counting all residues, including zero or prefixes with fewer separated anchors, is a different problem.

Every exponent here is sharp for each integer q>=1 and k with s<=q, on a fixed sufficiently small linear precision h=floor(eta S), b=3S+q, D=q, with eta>0 chosen depending only on q. Here is the construction, including non-power-of-two k. Set t=ceil(log_2 k)=s-1 and r0=q-t>=1. Choose an exterior exponent j and t ordered superincreasing low weights a_i, each from an interval of width epsilon*S about a distinct positive fraction of S, with j+sum a_i<h. Choose the centers and widths so superincreasing gaps and j>0 hold with linear slack (for t=0 only j varies). The low weights may use arbitrarily small fixed geometric fractions; all gaps between distinct subset sums then exceed G_q for large S. Independently choose r0-1 high weights u_i from narrow intervals about fixed positive fractions of S, and determine u_(r0)=S-j-sum a_i-sum_(i<r0)u_i. Choose the high fractions in strict superincreasing order summing to one before the small low-weight perturbation, for example normalized powers of three. Take eta and the interval widths sufficiently small relative to those strict inequalities and the smallest high fraction. Then all u_i>h and remain superincreasing, including the determined last variable. When r0=1 there is just the determined high term. Every such choice gives

    n=3^j prod_i(1+3^a_i) prod_l(1+3^u_l),
    C(n)<=3S+q, n>3^S, n mod 3^h = 3^j prod_i(1+3^a_i).

The cost uses the displayed product expression on literal ones, with the exterior power omitted if j=0. The prefix contains 2^t>=k separated unit digits. The least occupied position identifies j; subtraction of that shift and greedy subset-sum reconstruction identifies the ordered low weights. Consequently the low tuple gives Theta(S^(t+1)) distinct prefixes. For each prefix, division by its fixed integer representative and the same subset-sum reconstruction on the high factors gives Theta(S^(r0-1)) distinct whole integers, all in the shell. The upper bound just proved gives the matching moment exponent (t+1)+p(r0-1)=s+p(q-s); it also proves sharp maximum-fiber growth. Taking eta sufficiently small ensures the stated band as S grows. The construction uses **at least** k anchors, not exactly k or a prescribed arbitrary digit pattern. This distinction matters when k is not a power of two. No asymptotic complexity equality of each constructed integer is assumed: the shell requires only the displayed upper cost and lower growth threshold.

**Executed controls.** Random deterministic-seed exact binary row fixtures in q=1..6, with nonnegative integral exponent tuples, low-row selection and full-row rank by integer elimination: 9,884 nonempty fixtures; all 4,672 satisfying the small-sum condition verified rank(full plus low)=rank(low)+1 and the new bound. Of these, 370 had non-power-of-two k, for which the rank-loss improvement is strict. Separately 31 exact positive-integer product examples (q=1..5, all admissible k up to 2^(q-1)) verified the indicated prefix and strict shell growth construction. These controls test the algebraic mechanism and lower family, not the complete low-defect catalogue. Neither a fixed-target computation nor a new intrinsic complexity formula is claimed.


## 12. Sharp two-scale prefix-fiber moments at moving fixed valuation (30 December 2026)

**Overlap audit at `2d044e305064a334ee6c9c09e55417b98f09df00`.** Checked THEORY.md, integer-complexity/index.md, this proof §§2–4,9–11, ranked-residue-window-counting.md §6, sparse-digit-chambers-and-cube-rigidity.md, and the canonical ternary digit map. The valuation-layer bound §3, finite carry ancestors, generic near-relation ranks §10 and short-prefix collision moments §11 are upstream. The following is a strict joint refinement in two *independently moving* scales: the residual budget after the fixed ternary valuation and the remaining short prefix length. It counts collisions at each fixed valuation, not merely over all prefixes, and includes a matching two-scale lower family. No new stabilization hypothesis is assumed.

**Theorem.** Fix real D>=0, q=floor(D), and use the effective G_D separation and finite cover of §9. Let budget b and valuation t>=0 satisfy b>=3t; set B=1+b-3t. For precision h>t write H=h-t. Fix K>=1 and moment order p>=1. Consider residues r mod 3^h of valuation exactly t with at least K nonzero digit positions separated by gaps >G_D, and let N_r=|{n in H_b(D):n≡r mod 3^h}|. There exist constants eta_D>0 and B_D' such that whenever B>=B_D' and 1<=H<=eta_D B, putting ell=ceil(log_2 K), one has:

    If ell>=q, all these fibers are empty.
    Otherwise  max_r N_r = O_(D,K)(B^(q-ell-1)),
               sum_r N_r^p = O_(D,K,p)((1+H)^ell B^(p(q-ell-1))).          (3)

If q=0 the empty conclusion applies throughout this large-B regime. The constants are uniform in t, b, h in the stated band. The nonzero-prefix and fixed-valuation conditions are essential; summing over t or including the zero residue gives a different exponent. Comparing §11's short-prefix moment at one overall scale, (3) loses the degree for the fixed valuation and tracks the actual low-prefix scale instead of the whole budget.

**Proof by low-coordinate support.** Take an efficient cover instance n=3^j f(3^e) of degree d<=q with W=j+sum e_i. By §3, j is within a fixed bounded interval [t-B_f,t]; W is among a bounded number of choices by §2. Thus all remaining exponent mass W-j=B/3+O_D(1). Fix the template, j,W, the number of occupied prefix positions, the digit multiplicities at those positions, and one ancestor incidence row and carry/offset choice for each prefix digit position, as in §9. The total number of these possible patterns is bounded in terms of D, because the total number of unit coefficient tokens is bounded in the finite cover. Write the low equations on the d internal variables as

    beta_i dot e = p_i-j-delta_i,    beta_i in {0,1}^d, 0<=delta_i<=G_D,

where t<=p_i<h. All RHS are nonnegative and O_D(1+H). Let I be the union of the supports of these rows, m=|I|, and a their rational row rank. Every variable in I is O_D(1+H), by nonnegativity. If I contained all d variables, sum e_i=W-j would be at most the sum of these bounded RHS, since each variable belongs to at least one row. Choosing eta_D sufficiently small and then B_D' sufficiently large (using the uniform finite token bound and the O_D(1) constants) contradicts W-j=B/3+O_D(1). Hence m<=d-1. The full mass equation is independent of the low rows, and at least one variable remains outside I.

A separated set of K occupied positions may be chosen to contain t: replace its first position by the least occupied position t, which only increases the next gap. For the other K-1 positions, p_i-t>G_D and their ancestor rows are nonzero, since j<=t and delta_i<=G_D. Their rows are distinct by the separated-gap argument of §9. A linear subspace of rank a contains at most 2^a binary rows, including zero (projection onto a independent coordinate columns is injective). Therefore a>=ceil(log_2 K)=ell. As a<=m<=d-1, there are no such representations if ell>=q.

Now fix an admissible pattern of ancestor rows and offsets, allowing the actual prefix positions to vary. Their vector is determined by a independent row evaluations (all others are rational linear combinations), each integer in a range O_D(1+H). Consequently the number of distinct prefixes of this pattern is O_D((1+H)^a). For any one prefix, solve the rank-a system on the m small variables in I: free coordinates have O_D(1+H) choices, giving O_D((1+H)^(m-a)) solutions. The d-m variables outside I have one exact nonnegative sum, leaving O_D(B^(d-m-1)) choices by stars-and-bars. This gives the sharper *pattern-wise* count

    N_(r,pattern) = O_D((1+H)^(m-a) B^(d-m-1)).

It bounds distinct outputs even if several assignments coincide. Taking the pth power and summing across prefixes of that pattern yields

    O_D((1+H)^a B^(p(d-a-1)) ((1+H)/B)^(p(m-a))).

For B sufficiently large and eta_D<1/2, this is at most O_D((1+H)^ell B^(p(q-ell-1))) since a>=ell, d<=q and (1+H)/B<=1. The analogous maximum-fiber estimate follows without the prefix count factor. A finite union of patterns preserves these bounds: for moment p>=1 use (sum_j x_j)^p<=Q^(p-1)sum_j x_j^p with the fixed pattern count Q. All outputs are covered, and overlaps only enlarge the upper bounds. This proves (3). The explicit pair (m,a) bound also supplies an implementation-ready screening rule for each candidate carry pattern: solve for small coordinates before enumerating the possibly much larger residual free coordinates.

**Uniform matching lower families for integer defect.** Let D=q>=1 be integer, b=3S+q, and let any t with R=S-t tending to infinity be supplied (so B=3R+q+1). Fix K with ell=ceil(log_2 K)<=q-1. For H=h-t in a band H0<=H<=eta R with sufficiently large fixed H0 and sufficiently small fixed eta>0 depending on q, choose ell positive superincreasing low weights a_i from narrow intervals of widths proportional to H about small increasing fractions of H, with sum a_i<H. Coefficients may be chosen with strict superincreasing margins so all subset-sum gaps exceed G_q; for ell=0 use the empty list. Choose q-ell high weights u_i all >H in narrow intervals about strict superincreasing positive fractions of R, determining the last from sum u_i=R-sum a_i. Taking eta small ensures the remaining high weights and the strict margins persist. There are Theta((1+H)^ell) low tuples and, uniformly for each, Theta(R^(q-ell-1)) high tuples (with the sole determined high weight if q-ell=1). Consider

    n=3^t prod_i(1+3^a_i) prod_j(1+3^u_j).

Its displayed expression has cost <=3S+q, n>3^S and exact valuation t since all binomials equal 1 mod 3. The prefix is 3^t prod_i(1+3^a_i), with 2^ell>=K separated occupied digits. Uniqueness of the subset sums for superincreasing weights and greedy recovery of those weights identify each distinct low prefix; after division by the fixed prefix the same argument identifies each ordered high tuple. Therefore Theta((1+H)^ell) different residue fibers each contain Theta(B^(q-ell-1)) whole shell elements. This proves both exponents of (3) are simultaneously sharp throughout this two-scale band, including fixed sufficiently large H, sublinear H, and linear H; no assumption that t is a fixed fraction of b or itself bounded is needed. This lower family shows why replacing H by the full residual budget would lose potentially many powers in collision moments. It concerns at least K anchors, not exactly K or arbitrary preassigned digit patterns.

**Exact finite controls.** Deterministic-seed exact binary incidence examples in dimensions 1..6 with nonnegative exponents, low rows selected at precision H<=max(1,floor(total/(d+1))). Across 6,924 nonempty fixtures all low-row support unions omitted at least one variable, all full-row ranks exceeded the low rank by exactly one, and all cube-cardinality bounds held. There were 162 fixtures with m>a and 3,499 small-coordinate bound checks. Separately 1,100 exact integer product constructions with moving short prefix, exterior valuation 3 or 4, q=2..5, ell=0..q-1 checked the prefix, exact valuation and strict shell-growth threshold, spanning 244 distinct prefixes (counted within each fixture family). These tests exercise the support and product algebra, not the large-B onset of the full cover or a finite-target complexity computation. The theorem follows from the rank and counting proof above.

# Fixed-defect rank shells: sharp rank growth, ternary valuation, and exact tail DP

Research continuation — 13 December 2026. Builds on `integer-complexity-ranked-residue-audit-2026-12-12.md` (Drive 1Ok0TVSADgxf17A5h4Iy6h8exAagxIASg), today's bounded-defect catalogue query note (1WsDCS-2b6AZ0i9nWo0-97fnC8kgX720gATZZ9VZuF0s), and the exponent-141 residual screens (1NmjT5AubIxQvVTl0M1mIiKhaOnR9bXHEoHeoYetiy7U). No new power-of-two endpoint closure is asserted. All lemmas below have proofs; publication priority for the shell recurrence and rank refinements is not established. Original files are unchanged.

A [separate joint limit](growing-defect-count.md) treats growing sublinear defects without assuming uniformity in the fixed-budget constants.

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

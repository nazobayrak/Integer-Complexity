# Saturated forest normal form and the near-cube gap

Research continuation — 13 December 2026. Direct continuation of sparse-digit-chambers-and-cube-rigidity-2026-12-13.md (Drive 1r4VT1NTypZcML8dwHpx2ECuD94GAvT7F). The earlier result uses separated unit ternary digits and gives exact cube rigidity at cardinality 2^r. This note strengthens the structural statement to every cardinality between 2^(r-1) and 2^r, and derives a growing forbidden band immediately below 2^r. The full historical frontier certificates were not replayed and no new power-of-two endpoint or literature priority is claimed. Existing files preserved.

## 1. Known input and audit

Let C(n) be integer complexity, C(1)=1; delta(n)=C(n)-3 log_3 n. The established good-cover theorem of Harry Altman, *Integer Complexity: Representing Numbers of Bounded Defect* (2016), https://arxiv.org/html/1603.06122 , Theorem 4.9 and Proposition 2.17, gives a finite collection of cost-labelled pairs (f,c) for the strict sublevel delta(n)<r; every such n is efficiently represented after augmentation by an exterior power of three. Importantly, the theorem ensures **polynomial defect** c-3 log_3 A<=r, not merely a degree bound, where A is the leading coefficient. Corollary 3.25 gives c-3 log_3 A>=degree(f). Propositions 3.14, 3.23 give the exact rooted-tree monomial formula and reduced tree cost. This is why the saturation argument below is valid. The finite catalogue itself has not been generated. Tree nesting and coefficient formulas are known; the new claims are the equality normal form, sparse inverse, and collision-gap consequences.

Use a rooted tree with a virtual root and r non-root vertices. Each non-root vertex corresponds to a variable, and the monomial supports are exactly the subsets closed under taking non-root ancestors (called ideals here, with ancestors ordered before descendants). The coefficient of a monomial is the product of the included vertex labels (including the virtual root) and the edge labels along the boundary. The leading coefficient A is the product of all vertex labels. The reduced tree cost is the sum of the complexities of all edge labels and all vertex labels, except non-leaf vertex labels equal to 1, which cost zero. Leaf labels equal to 1 are NOT free; this distinction is essential for the equality theorem.

The prior cube theorem's separation bound may be obtained by taking the maximum of J+K over the finite good cover at strict threshold r (J maximum ternary digit position within a coefficient; K total coefficient digit sum). Indeed, a representation of a k-unit target by a template uses K tokens and exactly T=(K-k)/2 ordinary ternary carries; each token exponent is at most T below the exponent of its target root. Two tokens from one monomial differ by at most J in exponent, so their target roots differ by at most J+T. If gaps exceed J+K, each monomial feeds only one target root. In particular, the template has at least k monomials. This rederives the degree obstruction for the new regime; the lower-bound proof uses the same argument with the cover at r-1. All coefficient token counts and comparisons here are exact integers; no logarithm computation is needed for an instantiated proof.

## 2. Saturated forest theorem (proved)

Fix integer r>=1 and a unit ternary target N=sum_{p in P}3^p, where P is a finite set of nonnegative integers, k=|P|, h=max P, and 2^(r-1)<k<=2^r. There is an effective G_r such that when consecutive positions differ by more than G_r,

    C(N)>=3h+r.

Moreover equality holds if and only if there are a rooted forest F on r vertices, nonnegative integer weights a_v (strictly positive at each leaf), and an exterior shift j>=0 with j+sum_v a_v=h, such that

    N = sum_{I in J(F)} 3^(j+sum_{v in I} a_v),                  (1)

where J(F) denotes the ancestor-closed subsets of F. Repeated exponents in the right-hand side are allowed and ordinary ternary carries are included in the equality. The characterization is catalogue-free once the separation promise is given. It is not a general characterization without that promise.

Proof. Assume C(N)<=3h+r. Since k>=2, N>3^h, so delta(N)<r. Choose the efficient augmented representation from the good cover at r. The separation argument above forces at least k monomials. Since any degree d multilinear polynomial has at most 2^d monomials and the degree is <=r, the cardinality hypothesis forces d=r. Consequently its polynomial defect equals r exactly, because it lies between d and r.

Take any reduced rooted tree for that pair of cost <=c (existence follows from the definition of the pair and the reduction formulas). If its vertex labels are b_v and edge labels are d_e, the cost inequality and Selfridge give

    c >= sum_e C(d_e) + sum_{v: b_v>1} C(b_v) + #{leaf v:b_v=1}
      >= r + 3 log_3 A,

with A=product b_v. Equality holds throughout. Each edge label must be 1 (only integer of complexity one), no leaf label is 1, and each nonunit vertex label must be a positive power of three (zero defect). The latter follows also from the classical maximum-growth theorem; for completeness, equality in Selfridge requires that n^3=3^C(n), so n is a power of three. Thus all vertex labels are powers 3^s_v, with s_v>=0 and s_v>=1 at leaves. Edge labels are all 1. The known coefficient formula now says that each monomial has exactly one ternary token, with coefficient 3^(sum of included vertex s_v). Absorb the exponent of each vertex label into its associated substitution exponent; absorb the virtual root label into the exterior exponent j. This yields (1), with a_v>=0 and positive at leaves. Also efficiency and polynomial defect equality give C(N)=r+3(j+sum a_v). The full ideal yields a token at exponent j+sum a_v, so this exponent is at most h (positivity). Since C(N)>=3h and integer budget, a priori j+sum a_v could be below h by up to floor(r/3). To settle it, observe that the full token is a largest source token (all a_v>=0), and if any carry raises the maximal source exponent to h, then C(N)=r+3(j+sum a_v)<=3h+r-3. This would still be represented by degree r in the threshold-r cover but contradicts the following independent lower-bound step: apply the good cover at strict threshold r-1 to N (when C(N)<=3h+r-1); the same separation argument with that cover yields degree<=r-1 and at least k>2^(r-1) monomials, impossible. For r=1 use Selfridge and N>3^h directly. Enlarge G_r to cover both finite catalogues at r and r-1 (if r>1). Thus C(N)=3h+r, and j+sum a_v=h. This explicitly avoids inferring that degree r alone forces equality of the budget offset.

Conversely define for each vertex v the positive expression E_v=1+3^a_v product_{u child of v} E_u. At a leaf a_v>=1, hence 3^a_v is a nonunit and costs exactly 3a_v. At a non-leaf with a_v=0 omit the unit multiplier; all other multipliers cost 3a_v. Then 3^j product_{roots v} E_v (omit exterior factor if j=0) has value (1) by expansion and uses exactly 3(j+sum a_v)+r=3h+r ones. The lower bound gives equality under separation. No arbitrary low-defect pair with a unit leaf of cost zero has been used. QED.

## 3. Exact sparse inverse using only forest shapes

Put M=|J(F)|. In (1) the initial token count is M. Thus M>=k and M-k is even. There are exactly T=(M-k)/2 carries. Each source token exponent x belongs to D={p-d:p in P,0<=d<=T,p>=d}. The empty ideal gives j in D. For every vertex v the ideal consisting of its path from its forest root through v gives a token t_v=j+sum_{u on path}a_u in D. Then a_v=t_v-t_parent, with virtual parent level j. Enumerate j and the r path levels in D, reject negative weights or zero leaf weights, require j+sum a_v=h, and compute the ordinary ternary carry of the M ideal-token exponents using a sparse map. Accept exactly when the resulting canonical code is P with all digits one. This is an exact inverse for the saturated forest family, even if the input is not separated; its negative answer is a complexity lower bound only in the theorem's domain.

Every unlabeled r-vertex rooted forest has a labeling with parents earlier than children, and there are exactly r! parent arrays of this type. There are at most k(T+1) choices for each path or exterior level, T<= (2^r-k)/2. Consequently this search has a bound depending only on r on its number of arithmetic/comparison operations, using O(log(2+h))-bit exponents, not the integer N itself. In particular O_r(log(2+h)) bit operations for fixed r under the separation promise, with no need to compile the actual good-cover catalogue to decide equality. The theorem does not give a numerical G_r without the finite cover. Positive witnesses are valid constructive upper bounds without knowing G_r; negative results alone are not general certificates without a checked separation promise. Unlike the prior full sparse chamber theorem this decides only the optimal offset r in the cardinality band, not every possible complexity offset.

## 4. Monomial count and near-antichain structure (proved)

A nontrivial ancestor comparison u<v excludes the quarter of all subsets containing v but not u. Thus for a forest on r vertices, either it is an antichain with M=2^r, or M<=3*2^(r-2). Equality in the latter case is possible only for one comparable pair; two distinct comparisons each forbid a quarter and their forbidden sets intersect in at most 1/8 of the Boolean cube (if disjoint coordinates, 1/16; opposite role on a shared coordinate, zero). Therefore at least two comparisons imply M<=5*2^(r-3). The maximum with one comparison is realized by one two-vertex chain and r-2 isolated vertices. More generally if the comparability graph has m vertex-disjoint edges, the independent pair constraints imply M<=2^r (3/4)^m. A maximal matching supplies a vertex cover of that graph, so removing at most 2m vertices leaves an antichain. This is a structural restriction on any saturated forest: since M>=k, a high digit fraction constrains m<=log(2^r/k)/log(4/3), independent of the weights.

## 5. New near-cube collision gap (proved)

Consider the antichain case of (1), so M=2^r and source tokens are indexed by subsets S of [r], at x_S=j+sum_{i in S}a_i. Suppose its canonical ternary expansion has k unit digits, separated by more than 2T where T=(2^r-k)/2. In addition to the earlier full-cube case T=0, suppose T>0. Then

    2^r-k ≡ 0 (mod 4),
    2^r-k >= 2^(ceil(r/3)+1).                                  (2)

Proof. Ordinary carries supply a partition of the 2^r labelled tokens into groups, one per final digit. Each group has odd size, because a full ternary tree with t internal nodes has 1+2t leaves. All its source exponents belong to [p-T,p] for its target p. These intervals are disjoint. If two source exponents differ by at most T then they must belong to the same group: otherwise the associated target positions differ by at most 2T, contrary to separation. This statement applies even when labels are different but exponent values coincide.

Complement involution S->S^c maps x_S to B-x_S with B=2j+sum a_i. For two labels in one group their complements also differ in exponent by at most T, so all complements lie in a single group. By involutivity this gives a permutation of groups of order two preserving group size. A fixed group would consist of complement pairs, and hence have even size, impossible. The groups are therefore paired, and total excess E=2^r-k=sum_groups(|group|-1) is a multiple of 4. This also proves that k is even. If a pair of complementary groups are singletons, their target exponents sum exactly to B. More generally their targets sum in [B,B+2T]. Thus all but at most T positions belong to exact reflected singleton pairs, and in a dilation by t>2T all reflected pair sums are identical since all p are multiples of t. (The latter statement concerns a target whose positions are all multiples of t, not arbitrary shifted positions.)

For the quantitative gap, take any group of size at least three, guaranteed since E>0. Pick three distinct subsets within it. Their three pairwise Hamming distances sum to at most 2r (each coordinate contributes either zero or two). Thus one pair S,U has distance d<=floor(2r/3). Its exponent difference is <=T. Let D be their symmetric difference. Vary their common coordinates outside D in all 2^(r-d) ways, keeping the patterns on D fixed. This yields 2^(r-d) disjoint pairs of distinct subset labels, all with exactly the original exponent difference. Each pair must lie entirely inside some group by the preceding separation observation. A group of odd size g can accommodate at most (g-1)/2 such disjoint pairs, so the total number of pairs is <=sum(g-1)/2=E/2. Therefore E>=2^(r-d+1)>=2^(ceil(r/3)+1), proving (2).

More generally, for any group of odd size g>=3, the average Hamming distance among its pairs is at most r*(g+1)/(2g): at each coordinate the number of differing pairs is at most (g^2-1)/4. Applying the same translated matching argument to a pair of minimum distance gives E>=2^(r-floor(r*(g+1)/(2g))+1). These are necessary bounds, not a classification of all possible collision losses. The main bound is already unbounded with r.

## 6. Arithmetic consequences (proved)

Choose G_r also >=2^r (a conservative bound ensuring gaps >2T). For k in (2^(r-1),2^r], if k>3*2^(r-2) and k<2^r, attaining C=3h+r forces an antichain. Hence if E=2^r-k is not divisible by four or is smaller than 2^(ceil(r/3)+1), then

    C(N)>=3h+r+1.

For example the entire ranges k=7 (r=3), k=13..15 (r=4), k=25..31 (r=5), k=57..63 (r=6), k=113..127 (r=7) are forbidden at the offset r for all sufficiently separated unit digits. The forbidden interval length immediately below 2^r is at least min(2^(r-2), 2^(ceil(r/3)+1))-1 for r>=2 (when r=2 this is zero). Do not interpret this as an improved bound on powers of two; the parameter k here counts unit ternary digits, not an exponent of two. The gap bound may not be sharp.

Small-cardinality exact classifications, all under the corresponding separation promise:

* k=5, r=3. Forest ideal counts are 4 (chain), 5 (root with two children), 6 (one comparison plus isolated), 8 (antichain). Only M=5 has M>=5 and correct parity. There are no carries. Thus offset 3 is equivalent to P=j+{0,a,a+b,a+c,a+b+c}, with positive a,b,c and distinct positions. In ordered positions p1<...<p5 this means p2+p5=p3+p4. If false, the lower bound is offset 4 and Horner supplies offset 4, so this is a complete exact five-digit classification.
* k=6, r=3. M=8 would have E=2, forbidden by (2). Thus M=6, no carries, one comparison and one isolated. Offset 3 holds iff P=j+{0,a,a+b}+{0,c}, all six distinct, a,b,c>0 (Minkowski sum). Otherwise C>=3h+4; Horner gives <=3h+5, and this note does not distinguish the latter two cases.
* k=7, r=3. Offset 3 impossible. Offset 4 is achievable for some sufficiently separated patterns, e.g. 1+3^a(1+3^b+3^(b+c))(1+3^d), with positive gaps chosen so all seven expanded positions are distinct and sufficiently separated. The upper construction pays four additions, and the lower bound gives exact offset 4 for those patterns. No general offset-4 classification here.
* k=12, r=4. M=16 would have E=4<8, impossible. M=12 forces exactly one comparison and two isolated vertices, with no carries. Thus offset 4 holds iff P=j+{0,a,a+b}+{0,c}+{0,d}, all twelve distinct, a,b,c,d>0. This generalizes the rectangle and six-digit conditions. For r>=5 the present argument does not completely classify the 3/4-cardinality boundary.

The weighted forest theorem allows collisions, not just injective sums. Carries can occur even in separated outputs: (1+3^a)^3 = 1+3^(a+1)+3^(2a+1)+3^(3a), whose four positions are far apart when a is large. This example is outside the strict cardinality band for r=3, but verifies that eliminating carries in arbitrary forest evaluations is unsafe. The collision-gap proof is designed to accommodate them.

## 7. Computation and scope

Companion saturated_forest_inverse.py uses integer exponents and an exact heap-based sparse ternary normalizer. It tests every unit pattern of height 1..7 for each r=1..3 against independent brute force over all forest weights and direct integer evaluation. All 762 membership decisions matched; 244 positive witnesses were re-evaluated. Enumerated all parent-before-child forests through r=8 (46,233 arrays in total) and checked both monomial count bounds by enumerating ancestor-closed subsets. The distinct M counts are logged. A further fixed-seed experiment tested 17,500 antichain weight vectors with random slopes and small offsets, sometimes forcing additive relations. Of these 7,790 were separated unit outputs satisfying the checked height and gap conditions; six had nontrivial carries. All passed the multiple-of-four, quantitative gap, and complement checks. These are regression tests, not an exhaustive classification of weights. A five-digit example with highest position 10^9 was recognized with weights (17,71,999999912), without constructing N. The test addresses the forest family only, not all bounded-defect pairs.

Audit decisions: the earlier good-cover source was checked at Theorem 4.9, Proposition 2.17, and Propositions 3.14, 3.23–3.24, Corollary 3.25. Preserve the degree-r-1 covering in the lower-bound proof; the equality normal form alone does not justify the exact exponent budget h. Explicit G_r has not been computed and the code is not a complete general integer-complexity solver. The historical 140/141 results were not independently replayed in this continuation. Novelty relative to literature is not established. Next: determine the least possible collision loss for an antichain under unit-digit separation (the new lower bound need not be sharp), classify larger M values near the second forest maximum, and investigate how this saturation mechanism interacts with the project's carry-height and modular certificates. Preserve non-unit digits and small-gap counterexamples as separate cases.


## 8. Collision-rank obstruction and the first mixed-digit forest stratum (31 December 2026)

**Overlap audit at `b5124d2c55240d0d6c5248eedb82087f405675f6`.** Checked THEORY.md, integer-complexity/index.md, this note §§1–6, canonical asymptotic polynomial proof §§18.2,19.1–6 (including the explicitly open codimension-one collision stratum), sparse-digit-chambers-and-cube-rigidity §§4–8, fixed-defect-rank-shells §§9–12, ranked-residue-window-counting and the canonical digit map. Rechecked [Altman 2016 Theorem 4.9 and Corollary 3.25](https://arxiv.org/html/1603.06122): the efficient augmented cover at integral defect r has polynomial defect <=r and degree <=r. The existing saturated forest normal form and generic identifiability are upstream. The new assertion is a rank-two obstruction for **any actual ternary carry** in the top-degree forest, and an exact rank-one mixed-digit profile with a matching intrinsic complexity dimension. No separation hypothesis is required for the rank obstruction.

**Collision span.** Let F be a rooted forest on r vertices with ideal indicators I_F subset {0,1}^r. For nonnegative integer weights a and exterior shift j, let x_u=j+u dot a for u in I_F be the expanded unit tokens of its normalized ternary value. Define V(a) over Q as the span of all (u-v) for distinct ideal indicators with x_u=x_v. This is the span of *actual* zero collision differences, not the entire rational kernel of a (the latter would usually have dimension r-1 for integer a). Write d=dim V(a).

Each multiplicity class of raw token positions lies inside a translate of V(a), so contains at most 2^d binary indicator vectors: choose d coordinate projections injective on V(a). In particular an initial carry in radix B requires a raw multiplicity at least B and hence

    d >= ceil(log_2 B).

This does not require all raw positions distinct, and is about the first carry; any subsequent sequence of carries requires such a first step. In the ternary forest case d<=1 implies no carry at all. If the output digits are all ones and two distinct raw tokens coincide, then normalization has to include some carry (otherwise there is a digit >=2), so d>=2.

**Quantitative dimension loss in the top-degree part.** By the finite set of possible nonzero collision differences in {-1,0,1}^r, the weights with d>=s lie in a finite union of homogeneous linear subspaces of codimension at least s. Counting a in the box of height H gives O_r((1+H)^(r-s)) normalized forest inputs, and allowing exterior j adds one power. With normalized height minus valuation R fixed, the token sum and exterior shift obey sum a_i=R+O_r(1), j=t+O_r(1) (largest raw term and bounded carry displacements, including the constant term). On any chosen s independent zero collision rows the total-sum row is independent whenever sum a_i>0: a lies in their kernel, yet the sum row evaluates positively on a. Thus s>=2 gives O_r(R^(r-3)) fixed-R outputs of the rank-two region when r>=3; if r<=2 a positive total sum and rank>=2 cannot both hold. The constants are uniform in exterior valuation. These estimates apply to ordinary or stable top-degree representations (normalizing removes the exterior powers).

In particular at unit-digit intercept r, after taking the efficient cover at strict defect r, every degree-r template is a normalized pure forest by the polynomial defect equality (as in §2 and canonical §18.2), regardless of small gaps. If its number of raw monomials does not equal the observed number of unit digits, some carry is required: the raw mass minus digit mass is twice the carry count. Therefore every such top-degree *nontrivial carry* contributes at most a codimension-two family on the 3-free position space, and cannot contribute to the first codimension-one term in a unit-digit compression count. If k is outside the exact support spectrum S_r of sparse-digit §7, all degree-r witnesses fall in this smaller exceptional set; any first codimension-one contribution must come from templates of degree r-1. This does not discard degree r-1 templates, which can have nonunit coefficients and their own carries; the full secondary coefficient still requires classifying them.

**Rank-one structure and actual intrinsic examples.** Fix a forest F and a primitive difference z=u-v in {-1,0,1}^r with mixed signs, so that the positive orthant intersects z dot a=0. For generic positive integral weights on this hyperplane, outside the finitely many intersections with other nonparallel collision hyperplanes, the actual collision span equals Qz. Each multiplicity class consists of at most two terms, with its two endpoints differing by exactly z or -z (a nonzero larger multiple cannot be a binary difference). Let

    nu_F(z)=#{u in I_F : u+z in I_F}.

There are exactly nu_F(z) disjoint pairs of colliding ideals and no other collisions. No carry occurs in base three, so the canonical output has exactly nu_F(z) digits equal to two and |I_F|-nu_F(z) occupied positions, all other digits one. The empty and full ideals are unique extreme positions because a_i>0; both endpoints of the ternary pattern are ones. Total digit sum equals |I_F|. For an antichain, nu_F(z)=2^(r-|supp z|), since every nonzero sign position is forced and the remaining coordinates are arbitrary. This classifies the generic one-relation near-cube profile by the support size of its primitive relation, without requiring genericity of the full positive-weight space.

The positive simplex patch in the relation hyperplane contains Theta(H^(r-1)) integral vectors with total <=H and excluding the other collision rows. Each output arises from only boundedly many vectors (for fixed r,F): the exact raw multiset is recovered directly from its digits one/two without carries, and each weight is a difference of two occupied positions, by the root-to-vertex path basis. Thus the resulting distinct 3-free integers have Theta(H^(r-1)) count. They satisfy ordinary intercept C(n)-3h<=r by the positive forest construction. Every one has a nonunit digit but leading digit one, so the lower intercept r-1 has only O(H^(r-2)) such 3-free values: use the same efficient cover at r-1; its degree r-1 case is a pure forest and any output with a digit two has a nonzero collision relation (either initially or after a first carry, which also requires a raw collision), while lower degree has at most r-2 free internal variables. The same argument applies after stabilization and removing its exterior factor. Therefore **all but O(H^(r-2)) of the constructed rank-one values have both ordinary and stable intercept exactly r**, rather than merely a forest-witness cost. When r=2 the lower intercept mixed-digit values form a bounded set; the construction remains valid.

At fixed weight sum R the same argument gives Theta(R^(r-2)) distinct values in compatible phases, with the generic lower-intercept exceptions O(R^(r-3)) for r>=3 (and eventually none at r=2). The required lattice phases are explicit: if z has a zero coordinate, the sum on the integral kernel ranges over all integers; if every coordinate is +/-1, the positive and negative sums must agree, so R must be even, and every sufficiently large even R supports the simplex patch. These assertions follow by the lattice basis for the two rows and lattice-point counting in the positive relative interior; the phase index is respectively 1 or 2. For r=2 the relation forces equal weights and there is exactly one candidate per positive even R. Exterior multiplication shifts height and valuation while retaining the same dimension and intercept bounds.

These rank-one families are not claimed to exhaust all mixed-digit first-codimension strata: in particular degree r-1 templates can contribute the same order. The result isolates precisely the pure saturated forest contribution, and proves that actual carries cannot contribute at that order in the unit-digit case.

**Exact controls.** Independently generated the read-once binary support sets of degrees 1..6, then 40 deterministic positive integer weight vectors per support. Grouped raw monomial exponent sums, computed the rank of their equal-position row differences by integer elimination, and tested the cube multiplicity bound and rank-one pair formula. All 7,840 fixtures matched, including 2,472 rank-one pair profiles and 464 initial-carry configurations (all of rank at least two). Replay by forming the groups of equal weighted binary rows, taking differences from one representative of each group, and comparing group cardinalities to 2^rank; at rank one count all ordered u,u+z members and compare to lost occupied positions. These finite controls test the structural proof, not a fixed-exponent verification. All previous certificates preserved.


## 9. Complete separated rank-two antichain carry stratum and its exact intrinsic census (31 December 2026)

**Overlap and literature audit at `e77a09a25a20a5371ae71f68b8fb9fd5421f1f78`.** Checked THEORY.md, both topical indexes, this note §§2–8, sparse-digit-chambers-and-cube-rigidity §§5,7–9, canonical asymptotic polynomial proof §§17.130–135,18–19, fixed-defect-rank-shells §§9–12, ranked-residue-window-counting and the canonical ternary digit map. [Melo–Winter 2019](https://arxiv.org/abs/1712.01763) gives the classical cube-section gap; canonical §17.132 already establishes the full-fiber disjoint-block kernel and supplies the three-equal-weight example, while §17.131 handles rank one. The new work is the **complete multiplicity histogram for a rank-two antichain kernel containing a triple**, the resulting necessity of three equal singleton weights for isolated all-unit carries, and the exact intrinsic complexity and leading census of this entire separated stratum. It does not classify arbitrary forest kernels of rank two or carries interacting across nearby raw exponents.

### Triple-fiber dichotomy and exact histogram

Let w in Z_(>0)^r be weights of an antichain of r vertices, i.e. raw unit terms indexed by the full cube {0,1}^r at exponents w dot u. Suppose the actual collision span V of §8 has dimension two, and some fiber has three distinct vertices x,y,z. Their two differences are independent because an affine line has at most two cube vertices. Thus V=span_Q(y-x,z-x). Partition the coordinate positions where x,y,z do not all agree into A,B,C according to whether x,y,z respectively is the odd binary entry. Write their cardinalities a,b,c and s=a+b+c; the remaining r-s coordinates are fixed by every difference in V. At least two groups are nonempty. Complement individual binary coordinates so that on each group its odd vertex has all ones, the other two all zeros. Coordinate complements are just a cube symmetry; they serve to identify the quotient, and do not change the number of fibers.

**Three-group case.** If all A,B,C are nonempty, the row patterns of the two difference vectors after complementation are (-1,-1), (1,0), (0,1) respectively. Hence the only nonzero possible binary differences in V change two entire groups by opposite unit increments. On any group, there are two special assignments, all zero or all one in the complemented coordinates; every other assignment is fixed under all feasible nonzero increments on that group. With all three groups special the quotient reduces to the sum of the three special bits; its multiplicities are 1,3,3,1. With exactly two groups special, the two special bits reduce to their sum (multiplicities 1,2,1), with all assignments on the third group fixed. With at most one group special every fiber is singleton. Outside these groups assignments are arbitrary and never change. This proves, with F=2^(r-s) and n_j the number of fibers of size j,

    n_3=2F,
    n_2=F[(2^a-2)+(2^b-2)+(2^c-2)],
    n_1=2^r-2n_2-3n_3,   n_4=0.                       (1)

No additional collisions can merge the described quotient classes because V is the span of **all actual** collision differences; conversely any cube difference in V has dot product zero with w, so the classes coincide exactly with the fibers.

**Two-group case.** If one group is empty, after permuting x,y,z the two remaining directions are disjointly supported signed unit vectors. On each block there is one two-choice class and all other assignments are singleton, so the classes are Cartesian products. This is the dimension-two case of canonical §17.132's full-kernel law, here with exact histogram. For block sizes a,b>0,

    n_4=2^(r-a-b),  n_3=0,
    n_2=n_4[(2^a-2)+(2^b-2)],
    n_1=n_4(2^a-2)(2^b-2).                            (2)

The actual positive weight constraint forces each of the two supported relation vectors to have both signs in the original coordinates: thus a,b>=2. In particular n_2>0.

### A complete all-unit classification when distinct raw positions are separated

Assume in addition that distinct raw exponents differ by at least two. By the rank capacity bound all multiplicities are <=4. Ternary normalization acts separately at each exponent: multiplicity 1 contributes one digit, 2 contributes a digit two, 3 contributes a single digit at the next position, and 4 contributes two adjacent unit digits. Hence every canonical digit is one if and only if there are no multiplicity-two classes.

Since rank is two there is a genuine collision. If no class has three or more elements then a double occurs. Otherwise apply (1) or (2). Equation (2) always contains doubles by positivity. In (1) there are no doubles exactly when a=b=c=1. On those three singleton coordinates, the signed original weights must be equal, as the three odd vertices have the same positive weight sum. Positivity makes their signs agree, so the original three weights are identical, say u. All other independent cube choices have distinct exponents in the quotient; any additional equality would increase the collision span or belong to the same three-coordinate relation plane. Conversely three equal weights with collision span exactly their plane and the stated raw gap give no doubles by (1).

Consequently the only separated all-unit rank-two antichain evaluations, up to permutation of the weights, are

    N=3^j (1+3^u)^3 product_(i=1)^m (1+3^(b_i)),   m=r-3,
    Q(X)=(1+X^(u+1)+X^(2u+1)+X^(3u)) product_(i=1)^m (1+X^(b_i)),

with u,b_i>0, u>=2 from the gap assumption, and j>=0. Here N=3^j Q(3) and Q has exactly 4*2^m=2^(r-1) distinct unit-coefficient terms. This is a classification of the stated antichain stratum only. In particular **no rank-two antichain with separated raw exponents produces an all-unit cardinality strictly between 2^(r-1) and 2^r**. This strengthens the quantitative near-cube restriction on that stratum, but does not rule out other ranks or small raw gaps.

### Exact ordinary and stable complexity in the large-gap part

Let R=3u+sum b_i, and suppose the final canonical gaps also exceed the effective separated-cube threshold G_(2^(r-1)) of sparse-digit §5. Then for every j>=0,

    C(3^j Q(3))=3(R+j)+r,      C_st(Q(3))=3R+r.        (3)

The upper bound is the displayed product construction. To prove the lower bound use [Altman's good-cover theorem](https://arxiv.org/abs/1603.06122) as in sparse-digit §5: with 2^(r-1) separated digits the intercept is at least r-1 and equality would require a translated subset-sum cube with r-1 independent generators in the sense of distinct subset sums. Its support would be centrally symmetric about its midpoint. But the 4-term factor Q_u(X)=1+X^(u+1)+X^(2u+1)+X^(3u) is not palindromic for u>=2, whereas each other factor is palindromic. The reciprocal polynomial difference factors as (Q_u-Q_u^*) times the nonzero palindromic product; it cannot vanish. Since Q has min exponent zero and max R, its support is not centrally symmetric. Thus the intercept is at least r, proving ordinary equality for every shift. The same uniform equality under all exterior shifts proves the stable statement. No claim follows for an unseparated final output.

### Identifiability and intrinsic census of this stratum

The parameter u and the multiset of b_i are identifiable from Q itself, without a generic-uniqueness hypothesis. Compare the coefficients of Q and its reciprocal X^R Q(1/X). Their first nonzero difference is at exponent u-1, with coefficient -1: Q_u-Q_u^* has that first nonzero coefficient, and multiplication by the palindromic product with constant term one preserves it. Thus obtain u exactly and divide out Q_u. In the remaining product of binomials, its smallest positive exponent is the smallest b_i and its coefficient is the multiplicity of that b_i. Divide out those binomials and repeat; positivity of b_i makes the reconstruction unique. This proves injectivity on (u, unordered multiset of b_i). It avoids any reliance on the saturated full-dimensional identifiability result in canonical §19, which concerns the absence of collisions.

For fixed r>=3, consider all such 3-free values with largest position <=H, requiring the exact rank-two span and raw gap, plus the final separation threshold in (3). There are precisely

    H^(r-2)/(3 (r-2)! (r-3)!) + O_r((1+H)^(r-3))       (4)

distinct values, each of ordinary and stable intercept r. To see this first count ordered positive (u,b_1,...,b_m) with 3u+sum b_i<=H. The weighted simplex has dimension m+1=r-2 and volume 1/(3 (m+1)!), giving that leading coefficient by rational lattice-point counting. The only excluded extra collisions or smaller gaps arise from finitely many nonzero bounded integer linear forms in these parameters taking bounded integer values: raw exponents are i u+sum of a subset of b_i for i=0,1,2,3. All distinct forms are distinct on the whole parameter space. Excluding these finitely many affine hyperplanes removes O(H^m) points. Taking raw gaps greater than G+1 suffices for the final gaps after carries; this stronger condition also excludes only O(H^m). Repeated b_i fall in the same error. Unique identification then permits division by m! in the leading coefficient. Conversely every member counted is one of this parameter family, establishing the sharp result rather than only a lower bound.

At fixed R, for r>=4 the count is

    R^(r-3)/(3 ((r-3)!)^2) + O_r((1+R)^(r-4)).         (5)

Indeed the ordered count is sum_(u>=1) binom(R-3u-1,m-1), interpreting out-of-range terms as zero. Its leading term is R^m/(3 m!) by summation of the degree-(m-1) polynomial over steps of three (also valid for m=1 by direct counting). Every excluded nonzero bounded affine hyperplane intersects 3u+sum b_i=R in dimension <=m-1 unless its linear row is proportional to the height row. In that latter case it is empty for all sufficiently large R. Therefore the same error and division by m! apply. For r=3 there is instead one candidate exactly at sufficiently large multiples R=3u, and none at other R. Multiplication by any fixed exterior power 3^j does not change these censuses. A general fixed-R count of *all* possible rank-two forest witnesses, including non-antichains, remains open.

**Exact controls.** Enumerated all weight tuples in [1,5]^r for r=3..6 and 1,500 additional deterministic tuples (unsigned 32-bit LCG seed 314159, update 1664525s+1013904223 mod 2^32, r=3+s mod5, each weight=1+next_s mod200). All 21,000 tested cubes were grouped by weighted sum; exact integer row elimination on within-fiber differences found 706 rank-two cases. Of these 358 were three-group, 50 two-group and 298 had no triple; both histograms agreed in every applicable case, including all 213 no-double cases (exactly one triple of equal weights). Separately checked all synthetic complemented block menus with a,b in 1..4, c in 0..4 and r=a+b+c+outside<=12, outside=0..2: all 235 exact class histograms matched. For replay, enumerate the 2^r cube masks, group by the weight sum, compute the rank of the differences from each group representative; select any triple in a nontrivial fiber, group coordinates by its odd member and compare the observed counts with (1),(2). Synthetic quotient classes keep the full pattern on every nonspecial block, the outer coordinates, and the sum of special bits in the three-block case; in the two-block case the special bits vary independently. The intrinsic complexity and asymptotic counts in (3)–(5) follow from the prior separated-cube theorem, reciprocal polynomial identification and lattice count, not from fitting finite numerical complexity data.


## 10. Gap-free rank-two antichain classification by reciprocal carry states (31 December 2026)

**Cross-lane overlap audit at `ea3ba19e7396fbbcd98ce75e5099bcd1a78c983a`.** All 19 ordinary project chats and one Work chat were enumerated; none supported a direct send, so this synthesis was carried out independently. Checked THEORY.md, both indexes, this note §§8–9, sparse-digit-chambers-and-cube-rigidity §5, canonical polynomial proof §§17.130–135,18–19, the ternary digit map and general-arithmetic-theory-sharp-growth-by-gate-count.md §§17,19,23–25. Section 9's histogram is retained; its all-unit classification assumed separated raw positions. Gate §23's local carry equations and §25's exact transfer distinguish local carry state from global multiplicity. Combining them with the common-kernel histogram removes the raw-gap assumption completely for rank-two antichains. The cube-section capacity and disjoint-block law remain the previously established results (see [Melo–Winter](https://arxiv.org/abs/1712.01763), canonical §17.132); the reciprocity obstruction below is the new transfer.

### A necessary and sufficient reversible carry language

Let w_i>0 be the integer weights of an antichain, with actual collision span of dimension two. Its raw exponent polynomial A(X)=product_i(1+X^(w_i)) has coefficients m_e in {0,1,2,3,4}, by §8, and is reciprocal: m_e=m_(R-e), where R=sum w_i. Consider ordinary ternary carrying from the bottom. For incoming carry k=0 or1 and raw multiplicity m<=4, the output digit is (m+k) mod3 and outgoing carry floor((m+k)/3). No other carry states are possible by induction from zero. Requiring only digits zero or one gives this exact transition table (dash means forbidden):

| raw m | incoming 0 | incoming 1 |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 0 | — |
| 2 | — | 1 |
| 3 | 1 | 1 |
| 4 | 1 | — |

Entries are outgoing states, not digits. A zero raw position resets the state and gives an allowed digit, so every maximal consecutive nonzero block is read starting at state zero. A block has all-unit output iff its word in {1,2,3,4} is either a string of ones or a string of initial ones followed by a single 3/4 and then a string of twos/threes. The carry left over after the block is lawful at the next raw zero position (include one trailing zero). By reciprocity the reverse of every block is also some block and must pass the same language. Intersecting the language with its reversal gives the exact **reciprocal** block language:

    1^+   OR   3   OR   4   OR   3 {2,3}* 3.             (1)

Indeed a nontrivial block with a carry cannot contain initial ones, since the reversed word would have prohibited final ones after a carry; if its length is at least two its two ends must be 3. Thus every four is isolated, and every consecutive run of twos must have a three directly before it and another after it. This automaton is exact, with no separation, for any reciprocal raw polynomial of coefficients <=4. It uses the same carry conservation as the mixed-radix resource transfer but adds the canonical output alphabet constraint. It is not a general formula-cost lower bound by itself.

### No doubles are possible in a rank-two all-unit antichain

A genuine collision has at least one double, triple or four. If no fiber has three or four members, there is a double, but no raw 3 to surround it as required by (1). If a four occurs, the disjoint two-block case of §9 applies: every nonempty fiber is of size 1,2,4 and (2) there shows that there are some doubles, since the signed supports each have at least two coordinates for positive weights. Again (1) excludes it. Therefore any accepted rank-two case has the three-group structure of §9, with both independent differences represented by a triple and all three odd-member groups nonempty.

Write the two special assignments of group i=A,B,C as complementary bit strings. The difference in their actual weighted sums is the same signed integer lambda for every group: equality of the three original vertices (the odd assignments in one group and even assignments in the others) gives the same difference. It is nonzero; otherwise independently changing the special assignment in each of the three disjoint nonempty groups would give three independent zero collision differences in the full cube, contradicting rank two. Exchange the two special labels in all groups if necessary to make lambda>0. Now their two weighted sums are L_i and L_i+lambda. Fix any outside assignment.

A triple fiber has all three groups special and either one high or two high; increasing or decreasing its level by one high group changes its exponent by +lambda or -lambda and reaches the other triple. A double fiber has two groups special with exactly one high, and fixes an inactive (nonspecial) assignment on the remaining group. Increasing or decreasing its level by lambda reaches a singleton fiber (two highs or zero highs among its two special groups). The outside assignment and the inactive group stay fixed. All these multiplicities are exact globally, not merely inside a subcube, because the actual collision span is precisely the quotient plane.

Suppose there is any double in an accepted raw polynomial. From (1) the beginning of its maximal consecutive run of doubles has a triple immediately before it, so there exist exponents b,b+1 of raw multiplicity 3,2. If the triple is at the lower of its two triple levels, shift both exponents by +lambda. If it is at the upper level, shift both by -lambda. In either case the first exponent is another triple and the second is a singleton. Their difference remains one. Both are actual nonnegative exponents; they come from the lawful changed group choices just described. But a triple immediately followed by a singleton violates the carry table, since a triple always produces outgoing carry one, and a singleton with incoming one gives digit two. This contradiction rules out all double fibers.

By the histogram (1) of §9 the absence of doubles forces all three groups to be single coordinates. Positivity then forces their weights to be the same u>0 in the original coordinates: the three signed differences agree, with positive scalar magnitude. This proves the **necessity of three equal weights without any gap assumption**. In particular every accepted rank-two antichain has exactly 2^(r-1) final nonzero digits, regardless of the spacing, since each triple ultimately contributes one canonical digit and no other collisions occur after normalization. Thus rank two alone cannot realize any all-unit cardinality strictly between 2^(r-1) and 2^r, a strict improvement over §9's separated-cardinality conclusion.

### Complete sparse arithmetic test, all scales

Remove the three copies of u from the weight multiset and let S be the subset sums of the remaining m=r-3 weights. The input has exactly the three-coordinate collision plane iff all 2^m subset sums in S are distinct and

    (S-S) intersect {u,2u,3u} = empty.                   (2)

Indeed the raw classes occur at the disjoint translates S, u+S, 2u+S, 3u+S; the middle two have multiplicity 3, the two outer ones multiplicity 1. Any equality across these levels or within S enlarges the actual collision span, and conversely (2) leaves exactly the relations of the triple. By the carry equation a multiplicity-three term can be replaced by a single token one position higher. Consequently the final four unit translates of S are at offsets 0,u+1,2u+1,3u. There is no need to simulate carries further if they are disjoint. The only possible new collisions are between an outer and a shifted inner translate, since the two middle translates remain separated as sets by (2). Thus the complete extra condition is

    (S-S) intersect {u-1,u+1,2u-1,2u+1} = empty.         (3)

Here 0 is always in S-S, so (3) excludes u=1. If a collision does occur, a shifted triple hits a raw singleton; the incoming carry then produces a digit two by the table. Adjacent triple positions are harmless if not followed by a singleton. This proves that (2)–(3) and distinctness of S are necessary and sufficient **for the entire rank-two, positive, ternary all-unit antichain class**. It also gives an exact sparse representation without constructing the enormous integer. On this entire class the reciprocal-polynomial parameter identification of §9 continues to hold because u>=2 and the four final translates are disjoint. The ordinary/stable complexity formula (3) in §9 still requires final output separation; the present structural test alone does not prove the complexity intercept in small-gap cases.

For any radix B>=4 the same rank-two capacity <=4 implies that no genuinely colliding positive antichain in this stratum has all nonzero digits one. For B>=5 there cannot be a first carry; for B=4 with no four there likewise cannot be a first carry. If a four exists, §9's disjoint-block histogram forces doubles and no triples. Base-4 normalizing can have only incoming 0 or1, so a double gives digit 2 or3, never 0 or1. The binary case B=2 is different (all nonzero binary digits are automatically one); it is not covered by this exclusion.

**Exact finite controls.** Enumerated nondecreasing weight tuples from 1..18 for r=3..6 and 1,000 additional unrestricted ordered tuples (unsigned 32-bit LCG seed 1234567; s=1664525s+1013904223 mod 2^32; r=3+s mod5, each weight=1+next_s mod180). Among 135,406 tested tuples, grouped cube masks by exponent and computed rank exactly from differences: 25,296 had rank two. Compared direct positional normalization in base3 with both (1) and the signed-difference test (2)–(3), including every case with no triple of equal weights. All 25,296 decisions matched (1,581 positive). Base4 and base5 independently gave zero positive all-unit cases on all 50,592 normalization tests; B>=5 follows uniformly from the first-carry argument. There were 5,374 rank-two cases with a triple of equal weights before imposing (3). Replay: enumerate masks and rank the within-fiber differences by integer elimination, compute the raw exponent multiplicity table, perform the base-B recurrence, and for the ternary prediction extract any weight occurring exactly three times, compute the remaining subset sums and reject repeated sums or the seven forbidden differences. The exact proof is the translation of triple/double fibers above, not the enumerative controls. No fixed-target search or ordinary intrinsic small-gap complexity claim.


## 11. First-collision disjointness and a linear-in-radix rank barrier for all-unit antichains (31 December 2026)

**Cross-lane overlap audit at `9c7f6fe3b3ba36dcbb1ba70a35f8574d89215cb8`.** Checked all 20 existing project chats (19 ordinary, one Work; no direct sends supported) and source-pinned THEORY.md, both topical indexes, this note §§8–10, sparse-digit-chambers-and-cube-rigidity §§5,7–9, canonical asymptotic polynomial proof §§17.130–135,18–19, general-arithmetic-theory-sharp-growth-by-gate-count §§17,20,23–27 and the ternary digit map. The classical cube-section capacity bound, near-full gap of [Melo–Winter](https://arxiv.org/abs/1712.01763), and canonical §17.132's simultaneous disjoint-block kernel are upstream. Sections 9–10 completely classify rank-two antichains in base three and exclude that rank at larger bases. This strict extension gives a gap-free **linear** collision-rank bound for every radix, by using the earliest collision rather than the largest fiber. It applies to positive weights and a full antichain unit-token expansion, not to arbitrary forest ideals, arbitrary coefficient menus, or intrinsic ordinary formula cost without further hypotheses.

### First collision disjointness in any positive full cube

Fix positive integer weights w_1,...,w_r and consider the uncollected polynomial A(X)=product_i(1+X^(w_i)), with unit tokens indexed by subsets of [r]. Let V=span_Q of every difference of actual equal-exponent indicator vectors, d=dim V. Suppose d>0. Let u be the *least* exponent with raw multiplicity m_u>=2, and let A_1,...,A_m be the distinct subsets of weight u, m=m_u.

**Disjointness lemma.** These subsets are nonempty and pairwise disjoint. If two shared a nonempty intersection J, positivity would give equal-weight distinct subsets A_i minus J, A_j minus J at weight u-w(J)<u. This contradicts the minimality of u. Removing J is legitimate precisely because the support is the full subset cube; do not apply this step to an arbitrary ancestor-closed ideal family, where the remainders need not be ideals.

Thus the m indicator vectors v_i=1_(A_i) are linearly independent, and their differences v_i-v_m for i<m are independent vectors in V. In particular

    m <= d+1.                                             (1)

This bounds the very first repeated coefficient by a linear function of the actual collision rank, rather than the exponential worst-case fiber cap from §8.

Now evaluate A(B) in radix B>=3. If its canonical digits are all zero or one, no carry is present at any position <u, because there every raw multiplicity is at most one. At u the digit is m mod B. Since m>=2, all-unit output requires m>=B. Consequently every genuinely colliding all-unit antichain satisfies d>=B-1. This is already stronger than the logarithmic cube-capacity bound for B>=5.

### Equality structure of the first-collision rank bound

If m=d+1, then V is exactly the span of the differences of the m disjoint indicator vectors. Call the corresponding disjoint groups A_1,...,A_m, each of total weight u. A binary indicator can switch any one group only if its restriction to that group is all zeros or all ones. Call these two patterns special. In every quotient fiber the other (nonspecial) patterns within groups and all bits outside the groups are fixed. Its only remaining freedom is to choose the same number k of full groups among the s groups that are special. This follows because every direction in V has constant entries on each A_i, zero off their union, and the sum of its m group coefficients is zero. Conversely every such change belongs to V and preserves actual weighted sum. Hence the complete simultaneous fiber description is

    raw position = mu + k u,    raw multiplicity = binom(s,k),     (2)

where mu is the sum of fixed nonspecial group weights and fixed outside weights, 0<=k<=s<=m. Distinct projected classes cannot coincide in exponent, because V is the actual collision span. In particular the m+1 all-special classes with empty outside choices occur exactly at k u and have multiplicities binom(m,k). The complete histogram is explicit: for each active-set choice S of special groups, take product_(i notin S)(2^|A_i|-2) choices of inactive patterns and 2^(r-sum_i |A_i|) choices of outside bits; for each k=0..|S| add that many fibers of size binom(|S|,k). This describes all fibers, not just the first one. The rank-two three-group histogram of §9 is its m=3 case when the first collision is a triple. Equation (2) also supplies an exact coefficient atlas for the first-collision equality case independently of any radix evaluation.

### Gap-free strict improvement for every radix B>=4

We now exclude equality d=B-1 in the all-unit problem for every B>=4. Assume equality; the previous paragraph forces m=B and exactly the B-group quotient structure (2). All exponents are nonnegative, so every raw multiplicity at a position e<2u is at most B: in (2) k can be only zero or one there. Starting at carry zero, the outgoing carry remains at most one up through e=2u-1 since floor((B+1)/B)=1. At e=u the raw coefficient is B, with incoming zero, so the outgoing carry is exactly one. At e=2u the unique quotient class has raw coefficient binom(B,2).

* **Even B>=4:** binom(B,2) has remainder B/2 modulo B. Adding the possible incoming zero or one leaves remainder in [B/2,B/2+1], contained in [2,B-1]. Thus the digit at 2u is already forbidden. No raw-gap assumption enters.

* **Odd B>=5:** binom(B,2)=B c with c=(B-1)/2>=2, and the incoming at 2u is zero or one. Its outgoing carry is therefore exactly c. Inspect the next position e=2u+1.

If u=1, e=3 is an all-special class of multiplicity binom(B,3). If 3 does not divide B, this binomial is divisible by B and the incoming c gives a digit c>=2. If 3 divides B, write B=3t. Since (B-1)(B-2)/2 is congruent to one modulo three, binom(B,3) has remainder B/3. Adding c gives (5B-3)/6, which is an integer in [2,B-1]. Again the digit is forbidden.

If u>=2, a raw class at 2u+1 must have k<=2 in (2). If there is no raw term or its k=0, the total with incoming c is c or c+1, a forbidden digit. For k=1, its fixed offset is mu=u+1. The same quotient block with k=0 has multiplicity one at u+1; that singleton follows the carry source at u and gives forbidden digit two. For k=2, its fixed offset is mu=1. In that same block the class k=1 occurs at u+1 with raw multiplicity s, the number of its special groups. Since the incoming there is exactly one, all-unit output requires s+1 congruent to zero or one mod B. With 2<=s<=B this forces s=B-1 or s=B. At 2u+1, the corresponding raw multiplicity is binom(s,2); for odd B it is congruent to one modulo B if s=B-1 and to zero if s=B. Adding the incoming c again gives digit c+1 or c, both forbidden. This exhausts every possible raw class at that position without assuming a gap between neighboring raw positions. Hence equality is impossible.

Combining with (1) gives the exact structural **necessary** bound

    genuinely colliding all-unit positive antichain:
       d >= B-1  for B=3,
       d >= B    for every B>=4.                           (3)

The B=3 threshold is attained and its complete equality structure is §10. Sharpness at B>=4 is not asserted. As all positive weights give a nonzero real linear functional annihilating V, d<=r-1; in particular a colliding all-unit antichain with at most B vertices is impossible in every radix B>=4. This is a strong cross-lane structural screening rule even when the raw positions are adjacent. The proof uses canonical carry propagation (the same state as §25), but does not attach this rank to arbitrary weighted coefficients automatically. No statement of (3) for B=2 is needed because binary nonzero digits are already units.

**Exact controls.** Enumerated nondecreasing weight tuples from 1..7 for r=2..7, and 600 generated equal-group menus (B=3..8, 100 each; unsigned LCG seed 50531, update 1664525s+1013904223 mod 2^32, u=1+rnd(50), begin B copies of u, every third fixture split one copy into a,u-a with a=1+rnd(u-1) when u>=2, every even fixture append 1+rnd(200)). Across 4,024 tested cubes, 3,976 had a collision: all 18,486 pairwise first-fiber disjointness comparisons matched. Exact integer elimination gave the collision rank, and all 1,069 equality-case quotient decompositions matched the entire set of raw fibers. For each colliding cube normalized independently in bases 3 through min(12,r+1), performing 20,714 base evaluations. All 106 all-unit outcomes respected (3); there were 944 tested first-collision equal-rank cases with m=B including 302 odd-B>=5 and 439 even-B>=4 cases, with no counterexample. Replay by grouping all cube masks by their weight, taking the least non-singleton group, computing rank from within-fiber differences, and when equality holds binning quotient classes by fixed inactive patterns, outside bits and number of full special groups. Normalize with ordinary carry division at each coordinate. These controls support the universal proof, which is independent of the numerical test sizes.


## 12. Gap-free loss bounds from forced collision components and carry-price duals (31 December 2026)

**Overlap correction and audit at `39531554d17a7c471bc527ed981325c9015b064a`.** Checked THEORY.md, both indexes, this note §§4–11, [cube-first-collision-and-reflection](cube-first-collision-and-reflection.md) §§1–5, canonical asymptotic proof §§17.130–135, fixed-defect-rank-shells, sparse-digit-chambers, gate §§17,20,23–27, canonical digit map and weighted normal form. The pairwise disjointness of first-collision subsets was already proved for the separated ternary problem in cube-first-collision §1; the forced equal-block Hamming-layer component structure and parity count were proved in its §2. Thus those portions of §11 should be read as rederivations/general-radix specializations, not wholly new discoveries. Its exact actual-fiber equality classification under minimal rank, gap-free linear rank consequence and strict exclusion of rank B-1 for B>=4 are the additional parts. The new contribution here is a **gap-free** loss certificate using the carry state, not the odd-component assumption from the earlier separated theorem. In particular forced equal-exponent groups can split between final digits when adjacent positions interact; that is precisely why the old separated parity proof cannot simply be applied without its hypotheses.

### Local additive prices valid under arbitrary extra collisions

Fix B>=3 and a positive antichain unit-token expansion as in §11, whose final canonical digits are all zero or one. Let raw size be M=2^r, final digit count K, total carries T, and E=M-K=(B-1)T. At exponent e let n_e be the total raw multiplicity and q_e the outgoing carry, so n_e+q_(e-1)=d_e+B q_e with d_e in {0,1} and q_(e-1)>=0. This immediately gives

    n_e <= B q_e+1.                                      (1)

Suppose an arbitrary collection of **forced** equal-exponent components partitions the raw tokens; each component lies entirely at one actual exponent. Distinct forced components may have identical exponents. Let their sizes be g_1,...,g_L. The following two prices give valid additive lower bounds on total carries despite any further coincidences or adjacent carries:

    p_B(g) = floor(g/B) + (g mod B)/(B+1) if g mod B>=2,
             floor(g/B) otherwise;
    m_B(g) = floor(g/2)/floor((B+1)/2).

More precisely,

    T >= sum_i p_B(g_i),       T >= sum_i m_B(g_i).       (2)

For the first inequality, work at one fixed exponent. Write n_e=B F+R, where F is the sum of the individual floor quotients floor(g_i/B) and R the sum of indiviual remainders over forced components at that exponent. These are not necessarily the quotient and remainder of n_e itself. By (1),

    q_e >= F + ceil((R-1)/B).

If R<=1, the residual price is zero. Otherwise t=ceil((R-1)/B)>=1, and R<=B t+1<=(B+1)t. Therefore t is at least the sum of all individual remainders >=2 divided by B+1; discarding remainder-one groups only decreases the price. This proves the first bound locally. For the second, pair disjoint tokens within each forced component: total pairs at this exponent <=floor(n_e/2). When q_e=0 this is zero. When q_e>=1, (1) gives floor(n_e/2)<=q_e floor((B+1)/2): for even B use floor((Bq_e+1)/2)=Bq_e/2, and for odd B use (Bq_e+1)/2<=(B+1)q_e/2. Sum over positions to obtain (2). The prices describe actual carry work, not literal-one complexity. Taking the ceiling of either total price is lawful because T is integral. No hypothesis of separated digits, independence of additional collisions, or isolated carry trees is needed.

### Apply the prices to the disjoint first-collision blocks

Let the first-collision subsets of §11 have m>=B members (as required by the first nonunit coefficient), choose any l<=m of them with sizes n_1,...,n_l and c=r-sum n_i unused coordinates. They are disjoint and have equal positive weight. By the forced swap mechanism of cube-first-collision §2, for each active subset A of these groups the forced components of the corresponding cube are their Hamming layers: sizes binom(|A|,j), for j=0..|A|. There are 2^c product_(i notin A)(2^n_i-2) copies, keeping all inactive-group patterns and unused bits fixed. This is a partition into forced components, not necessarily the actual equal-exponent fibers. Thus for either price f=p_B or m_B, (2) gives

    E >= (B-1) ceil( 2^c sum_(A subset [l])
                   product_(i notin A)(2^n_i-2)
                   sum_(j=0)^|A| f(binom(|A|,j)) ).        (3)

The formula remains true with extra actual equalities, because (2) was proved directly at a merged position. It is independent of numerical exponents and sizes of their gaps. This is the exact forced-component dual certificate, not an assertion that the loss is attained; the earlier separated parity certificate can still be stronger on its own domain.

For a **ternary** all-unit output choose three first blocks, l=3. Components of size 1 contribute zero p_3, size 2 contribute 1/2, and size 3 contribute 1. The number of forced triples is 2*2^c, and forced pairs are 2^c sum_i(2^n_i-2). Hence

    E >= 2^c (2^n1+2^n2+2^n3-2).                        (4)

The proof does not say that a pair itself must end at a single final digit. Two independent pair components can share a carry; the half-price exactly accommodates that possibility. For fixed r, the minimum of (4) uses all coordinates (moving an unused coordinate into a block cannot increase the expression because the other two powers sum to at least four), and balances the three sizes (moving one from a block at least two larger reduces the sum). Writing r=3a+b, 0<=b<3, gives the explicit gap-free bound

    E >= 2^a(3+b)-2                                      (5)

whenever there is any collision. For r=3 the value four is sharp; more generally sharpness is not established. One can retain the actual first-block sizes for the stronger instance-specific structural certificate (4), or use all first blocks in (3). The separated bound from cube-first-collision §2 is larger in general and remains valid under its own separation assumption. When some two weights equal (not necessarily belonging to the first collision), apply the second price to their 2^(r-2) disjoint pairs; then E>=2^(r-2) in ternary without separation. The existing half-cube result from that note requires its stated separation; do not infer it for arbitrary adjacent carries.

For **all radices B>=3**, choose the two smallest among m>=B disjoint first-collision subsets, sizes n_i+n_j<=floor(2r/m)<=floor(2r/B). They force 2^(r-n_i-n_j) disjoint pairs by swapping those two full/empty groups, freezing all other coordinates. Thus

    E >= (B-1) ceil( 2^(r-floor(2r/m)) / floor((B+1)/2) )
      >= (B-1) ceil( 2^(r-floor(2r/B)) / floor((B+1)/2) ). (6)

For fixed B>=4 this gives an exponential-in-r forbidden near-full-cardinality band of order 2^(r(1-2/B)), **without a raw or final gap assumption**, complementing §11's gap-free minimum relation-rank requirement. The lower bound increases if the earliest collision is larger than B. More detailed forced-component prices (3), known rank information, or universal carry budgets can be imposed jointly by taking the maximum of these valid lower bounds. In the common literal-one ternary model, whenever the separated saturation theorem guarantees an antichain witness, all these certificates are additional necessary conditions on that witness; without that structural hypothesis they are not lower bounds on arbitrary integer complexity.

**Exact controls.** Initial random fixture set: unsigned 32-bit LCG seed 51031, update 1664525s+1013904223 mod 2^32, rnd(b)=s mod b, 2,000 draws r=3+rnd(6), weights 1+rnd(20), every third draw setting weights 2 and 3 equal to the first. Direct normalization across bases 3..min(8,r) gave 282 colliding all-unit outcomes (1,509 cubes had any collision); every dual bound, triple bound, and two-group bound passed, with 5,640 forced-layer terms checked. To broaden the control, use the same LCG update with independent seed 987654321, rnd(b)=floor(s*b/2^32), 600 draws of r=3+rnd(6), weights 1+rnd(50), every other draw beginning with an equal triple. Also include spaced equal-triple products with a=2..8, r=3..8, append remaining weights by iterating w=2+current total; and for r>=6 use two equal triples of weights a,3a+2 then append the same way. The 2,098 base test evaluations gave 215 further colliding all-unit outcomes, all bounds matched. Finally tested the local residue/matching inequalities directly for B=3..15, with 0..8 components of size 2,3,B+2 respectively and incoming carry 0..5. Of 56,862 exact local states, 15,899 had an allowed digit; all satisfied both prices. These last tests include mixed residual charges even where no all-unit binomial product of that radix was found. The inequalities themselves are the proof for arbitrary sizes and any radix, not extrapolations from the tested ordinary examples.


## 13. Exact local carry-price cone as a finite cyclic-group relaxation (31 December 2026)

**Overlap and primary-literature audit at `63e157b4a0176405b9f756122fd344eda87258ef`.** Checked THEORY.md, both topical indexes, this note §§10–12, cube-first-collision-and-reflection §§1–5, canonical polynomial proof §§17.131–135, gate §§17,23–27, general-tree-state-and-feasibility and weighted normal form. Section 12 supplies two universally valid component prices under local capacity n<=Bq+1. The new contribution is to characterize *all* additive prices justified by that local capacity, including arbitrary component sizes and more general canonical digit caps, with a finite exact LP. The cyclic-group blocker and subadditive shortest-path structure are classical linear/integer programming, not a new group polyhedron discovery.

| Primary reference | Exact relationship |
| --- | --- |
| [Fekete and Schepers, New classes of fast lower bounds for bin packing problems (2001)](https://www.ibr.cs.tu-bs.de/users/fekete/hp/publications/PDF/2001-New_Classes_of_Fast_Lower_Bounds_for_Bin_Packing_Problems.pdf) | Their dual-feasible functions justify aggregate packing cuts via additive prices. Here the capacity is B q+L with varying integer paid q; the following exact characterization uses the residue of raw mass rather than a single normalized bin capacity. |
| [Gomory and Johnson, Some continuous functions related to corner polyhedra II, Math. Programming 3 (1972), 359–389](https://people.stern.nyu.edu/rgomory/academic_papers/40_Continuous.pdf) | For L=1 the deficit inequalities below are exactly the nonnegative valid-function inequalities for the finite cyclic group problem with target residue 1. The correspondence to carry prices and optimization for arbitrary component histograms is the arithmetic application; no novelty is claimed for the master group blocker itself. |

### Characterize every universally valid additive local price

Fix B>=2 and a canonical digit cap L in [1,B-1] (L=1 is the all-unit setting). A raw position with outgoing carry q and incoming nonnegative count has raw mass n<=Bq+L. Define a **local capacity price** p(g)>=0 for the positive-integer forced-component sizes g to mean that for every finite multiset of allowed sizes g_i, every q>=0 with sum g_i<=Bq+L implies sum p(g_i)<=q. We include size one among the allowed sizes, even if absent from the observed histogram; unused singletons must be legal. We do not assume the components have distinct exponents. A price satisfying this local condition can be summed over actual raw positions exactly as in §12.

For an allowed size g define its deficit

    delta_g = g-B p(g).

Necessarily delta_g>=0: repeat this size n times and take the least admissible q; as n grows, q/n tends to g/B. Nonnegativity of price also means delta_g<=g, and the singleton condition forces delta_1=1. The following is necessary and sufficient in addition to these inequalities:

    every multiset with sum g_i congruent to s mod B,
    1<=s<=L, satisfies sum delta_(g_i)>=s.                (1)

Indeed for M=sum g_i, the least admissible q is ceil((M-L)/B), nonnegative for positive M and also for M=0. The proposed price sum is (M-sum delta)/B. Writing M=B a+s, 0<=s<B, the condition price<=q is exactly sum delta>=s if s<=L and >=s-B if s>L. The s=0 case and all s>L follow from nonnegative deficits. This proves both directions. For L=1, (1) is precisely the classical cyclic-group valid inequality for right-hand side 1, applied to integer counts of components by their residues; for general L it is a simultaneous family of group inequalities scaled by s. The result characterizes the local-capacity price model only: additional information about actual incoming or outgoing carries could give further non-additive constraints.

### Finite residue polytope and dominance over arbitrary size-dependent prices

There is no loss in choosing the deficit to depend only on the residue r=g mod B, with 0<=delta_r<=r. In a finite catalogue, for every present residue take the minimum deficit of all its sizes, and also cap it by r; for an absent residue choose delta_r=r. In particular delta_0=0. This modification preserves (1): any path using a lowered deficit that came from a size attaining the minimum can use the same size in the original catalogue, since only residues matter in (1). A residue edge whose new deficit is r can instead be replaced by r singleton steps, each of cost delta_1=1; for residue zero use the empty sequence. This constructs a sequence of the same total residue and same total deficit using original allowed sizes. Hence any violation after modification would violate the original constraint. Each modified deficit is no larger than that of any real size of that residue, so the new price (g-delta_(g mod B))/B dominates all original prices size by size. For an infinite size domain, the same conclusion follows using infima instead of minima: any strict violation using the infimum can be approximated by a finite list of actual sizes with a still strictly violating sum. This also proves that restricting to residues in the following optimization is exact even when a histogram contains only finitely many large component sizes.

Now form the directed Cayley graph on Z/B with an arc x -> x+r of length delta_r for each residue r. Condition (1) is precisely that each shortest-path distance from zero to s is at least s for 1<=s<=L. The singleton path of length s shows equality for these targets. Nonnegative edge lengths allow cycles to be discarded, so a failed price certificate has a violating simple path with at most B-1 steps. In particular the infinitely many local capacity constraints reduce to a finite residue problem.

An equivalent linear description uses potential variables z_x:

    0<=delta_r<=r,       delta_0=0, delta_1=1,
    z_0=0, 0<=z_x<=L,   z_s>=s (1<=s<=L),
    z_(x+r mod B)<=z_x+delta_r    (all x,r mod B).         (2)

A feasible potential implies (1) by telescoping along every path. Conversely choose z_x=min(L,shortest_distance(0,x)); all shortest distances are finite via residue-one steps. Truncation preserves the edge inequalities because delta_r>=0 and the target distances equal s. These potentials prove exactness of (2), not merely a sufficient relaxation.

For a forced-component histogram with total M raw tokens and C_r components whose sizes have residue r, the optimal additive local price lower bound on total carries is therefore

    T >= ceil((M-min_(delta,z) sum_r C_r delta_r)/B).      (3)

The minimum is the rational LP (2) with B deficit variables, B potentials and O(B^2) inequalities. It dominates every universally valid additive local capacity price on the given histogram, including both §12's prices; ceil preserves this comparison. It is polynomial in numerical B and input bit lengths, not a polynomial-in-log B assertion. Further actual geometry, congruence classes of exponents, or finite total constraints may be stronger than (3). For B-ary arithmetic-tree normalization with prescribed final digit cap, this LP is the exact local-state dual; it does not assign intrinsic ones-cost to a general declared model.

### Sharp single-residue prices and coupled examples

In the all-unit case L=1, fix a residue r. If gcd(r,B)>1, repeated r cannot reach residue 1; choose delta_r=0 and all other deficits equal to their residue representatives, giving the largest possible price g/B for sizes of that residue. If gcd(r,B)=1, let j in 1..B-1 be its multiplicative inverse mod B. Then j repetitions give target 1, so delta_r>=1/j. This cost is sufficient when every other residue has its full representative deficit (zero residue free, singleton cost one): any path using another nonzero residue costs at least one, and any path using only r needs at least j steps. Thus the sharp **individual** price is

    p_max(g)=(g-1/j)/B  if g mod B is invertible, 
             g/B        otherwise.                       (4)

These individual optima need not be jointly feasible; (2) accounts for exactly that coupling. For example when B=4 the individual optima delta_2=0 and delta_3=1/3 violate 2+3 congruent to 1. The complete relevant constraints for these two residues are delta_2+delta_3>=1, 3 delta_3>=1, and nonnegativity. The shortest simple-path check suffices: paths involving residue one already cost at least one, and the only simple paths using 2,3 alone to residue one have multiset {2,3} or {3,3,3}. Thus with nonnegative counts C_2,C_3 the optimal total deficit is

    C_1+min(C_3,(2 C_2+C_3)/3).

This obtains the exact strongest additive local price formula for radix four, a genuine coupling improvement over optimizing a single residual family in isolation. For B=3, 2+2 congruent to 1 forces delta_2>=1/2, and equality is feasible, proving §12's ternary prices p(3k)=k, p(3k+1)=k, p(3k+2)=k+1/2 are jointly optimal in this universal local model. Hence any further improvement of that particular gap-free ternary certificate must use more than independent component sizes and outgoing carry capacity. When L=B-1, every nonzero residue has a direct target inequality delta_r>=r, so the optimal price reduces to floor(g/B), as expected for unrestricted canonical digits.

**Exact controls.** Exhaustively enumerated half-integral deficit vectors 0<=delta_r<=r for B=3..5, all caps 1<=L<B, fixing delta_1=1. Additional 1,000 deterministic fixtures: unsigned LCG seed 52031, update 1664525s+1013904223 mod 2^32, rnd(b)=floor(s*b/2^32); B=6+rnd(12), L=1+rnd(B-1), denominator=1+rnd(10), each deficit numerator rnd(1+r*denominator) with the singleton fixed. For single-residue sharpness tested each residue for B=3..40, setting the other deficits to their representatives and the chosen deficit to zero or the reciprocal of its inverse multiplier, as in (4). All 3,192 shortest-path fixtures agreed with an independently computed minimum deficit for every exact positive residue-representative sum up to (B-1)^2 (every offending simple path fits that range), across 774,540 capacity checks. The 1,180 valid fixtures also passed every inequality for the clipped-distance potential (688,895 exact edge tests); all 817 individual-optimal-price fixtures were valid. Replay in scaled integers by initializing distance zero at residue 0, relaxing every arc for B-1 passes, and separately using a one-dimensional minimum-deficit recurrence by exact mass. The proof, literature equivalence and optimization formulation do not depend on the finite-grid tests.

## 14. First-fiber unimodularity for arbitrary forests and the active-zero rank bound (31 December 2026)

**Overlap and primary-source audit at `b005aef7f0b626b27a9df6f9b348eef7061b5f4d`.** Checked THEORY.md, integer-complexity/index.md, arithmetic-trees/index.md, this note §§1–13, cube-first-collision-and-reflection §§1–5, sparse-digit-chambers-and-cube-rigidity §§5,7–9, fixed-defect-rank-shells, ranked-residue-window-counting, the canonical ternary digit map, general-tree-state-and-feasibility, and canonical asymptotic proof §§17.130–135,17.138–148,18–19. Section 8 already gives the binary-fiber bound 2^d; cube-first-collision §1 and §11 here prove disjointness in the positive full cube, not in arbitrary forests. The fractional normalized polynomial zero-shift reductions in the canonical proof are about reciprocal-weight terms, not the unit raw token model below. [Altman, 2016, Propositions 3.14 and 3.23](https://arxiv.org/abs/1603.06122) supplies low-defect tree expansion; [Stanley, Two poset polytopes (1986)](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf) supplies the order-polytope viewpoint. Neither is cited for the first-fiber claim. The following is a strict extension of the first-collision rank argument to all finite posets, including zero weights, with a primitive-lattice certificate and an additional restriction for separated saturated ternary witnesses.

### Positive projected first fibers

Let P be any finite poset on r elements, and J(P) its lower ideals. Assign nonnegative integral weights a_v. Write x(I)=sum_(v in I)a_v, Z={v:a_v=0}, z=|Z|, and P+ the induced poset of positive-weight elements. The projection I -> I \ Z is onto J(P+): to lift a positive ideal take its downward closure in P. Define the actual collision lattice L in Z^r generated by all pairs 1_I-1_J with equal x; let d be its rational rank. Every e_v for v in Z belongs to L, using the principal ideal of v and that ideal with v removed. Projecting L onto positive coordinates gives exactly the analogous positive collision lattice L+ (lift any colliding positive ideals). Hence, as embedded lattices,

    L = Z^Z direct_sum L+,       d=z+rank L+.                       (1)

This identity holds over integers, not just rational vector spaces, and also after reduction modulo every prime. No claim that the entire L+ is primitive is required.

For strictly positive weights, suppose t is the least repeated ideal weight, with fiber I_1,...,I_m. Distinct members cannot share a maximal element: removing it from both yields a smaller repeated weight. Pick a maximal element of their union. It is maximal in each ideal containing it and therefore occurs in exactly one member. Remove that member from the list and repeat. The selected m columns, in the deletion order of their corresponding rows, form an integral triangular submatrix with diagonal entries one. Thus the first-fiber indicator rows have a unimodular maximal minor, and their m-1 difference rows have a primitive lattice span in Z^r: project onto the chosen m columns, whose row matrix is unimodular, and use the primitive standard differences e_i-e_1 there. In particular the m-1 rows remain independent modulo EVERY prime, and the equal-weight equations impose m-1 independent congruences modulo EVERY integer modulus Q>=2, with exactly Q^(r-m+1) solutions before other restrictions. Ordinary pairwise disjointness is false for posets: two different children of a common root can have equal weights, and the first collision ideals share that root.

### Exact active-zero decomposition at the first raw collision

Return to nonnegative weights and let t be the least weight with at least two raw ideals. Let P_1,...,P_m denote the distinct positive projections at t; no smaller weight has repeated positive projections. For a zero vertex v write b_v=x(downarrow v), its principal-ideal weight. The two ideals downarrow v and (downarrow v)\{v} already collide, so b_v>=t for EVERY zero vertex. Define h=|{v in Z:b_v=t}| and the disjoint active zero groups

    A_i={v in Z:b_v=t, (downarrow v)\Z = P_i},    h=sum_i |A_i|.

Any zero vertex included in an ideal at t has b_v<=t and must belong to its projection's A_i, since its positive principal ideal already has weight t. Conversely P_i contains no positive descendant of an active zero vertex (that descendant would strictly increase its weight beyond t). Nor can it have any zero ancestor of smaller principal weight. Consequently no active zero is forced by P_i. Every zero ancestor of a vertex in A_i is in A_i, because its principal weight cannot be smaller than t. The possible extensions of P_i at t are exactly P_i union K for K in J(A_i), where A_i has the induced partial order. In particular the first raw multiplicity n_t obeys the exact formula and envelope

    n_t = sum_i |J(A_i)| <= sum_i 2^|A_i| <= m-1+2^h.               (2)

The last inequality follows by repeatedly using 2^u+2^v<=1+2^(u+v). For m>=2 the positive projections form precisely the first repeated positive fiber; the preceding triangular-minor proof applies. For m=1 the assertion about differences is vacuous. By (1),

    d >= z+m-1 >= z+max(0,n_t-2^h).                                (3)

The first inequality is also certified by a primitive sublattice of that rank: take the zero coordinate basis and the first-projection differences, subtracting zero coordinates from lifted differences. In modular pruning, the equality conditions consisting of those zero coordinates and independent projected differences have exactly Q^(r-z-m+1) solutions modulo any Q, with no rank drop at bad primes. Actual positive bounds and other collision constraints can only reduce this count.

The combinatorial envelope in (2)–(3) is attained simultaneously for arbitrary m>=2 and z=h>=0 by a rooted forest of m positive roots of common weight u, z zero children of the first root, and one positive child of each zero vertex. Choose the last z weights U*2^i, U>m*u. The first fiber at u has m-1 singleton projections and 2^z lifts of the first root. Distinct subsets of the last z positive coordinates have sums separated by U, so every positive collision is confined to redistributing the m equal root weights. Thus d=z+m-1. This proves sharpness of the raw-collision rank/count law, NOT all-unit digit realizability at that rank.

### Radix and intrinsic consequences

Suppose normalizing the raw unit tokens in radix B>=3 gives only digits zero or one. If there is a repeated raw position, all prior coefficients are zero or one and cannot send a carry. Thus n_t>=B, and (3) gives

    d >= max(ceil(log_2 B), z+max(0,B-2^h)).                         (4)

The first term is the general §8 bound. With positive weights (z=0), d>=B-1 for ALL finite posets; this improves the logarithmic bound even for non-antichain forests. With no active zero at the first repeated weight, h=0 and d>=B-1+z. With one zero, d>=B-1 whether or not that zero is active. The strict extra +1 for positive antichains in B>=4 from §11 does not follow for arbitrary posets by this proof.

If final occupied positions have gaps >T, where T=(|J(P)|-k)/(B-1) is total carries and k is final unit digit count, then additionally B divides n_t: otherwise its remainder must be one, so a token remains at t while at least one carry from t reaches another occupied position at distance at most T. This contradicts separation. (A remainder >=2 is already forbidden.)

For a saturated ternary forest (the precise ordinary/stable complexity extraction is §2, plus §8 for lower-degree exceptions), consider a nontrivial separated carry witness of actual rank d=2. Equations (1)–(4) show:
* z=0: the first raw fiber has exactly three rows, with primitive difference lattice of rank two, even in arbitrary branching shapes.
* z=1: h=1, m=2, first multiplicity exactly 3, with precisely one of the two projected ideals activating the zero vertex. A zero that is activated only after the first repeated weight cannot appear in the rank-two stratum.
* z=2: d+=0, so all positive projected sums are injective and m=1. Necessarily h=2 and n_t=3 (the only positive multiple of three between 2 and 4). The two active zero vertices belong to the same group and must be comparable, because their induced order has three ideals, not four. In a rooted forest they are adjacent: a strictly positive intermediate vertex would increase their principal weights and there is no third zero vertex.
* z>=3 is impossible by (1).

This is a new **necessary** rank-two branching-stratum classification, not sufficiency or a complete census. It removes the separated rank-two two-zero sibling case outright. For instance a zero chain of length two over a leaf of weight a>=2 gives 3+3^a, illustrating that the rank condition itself is not optimality; lower-degree representations must still be excluded before asserting exact complexity. For a general radix this is a supplied unit-token poset model, not an intrinsic literal-one complexity bound unless the extraction hypotheses have been verified.

At fixed r these independent relations also bound the corresponding forest parameter strata by O_r(H^(r-z-m+1)) internal weight vectors at total weight <=H (fixed total gives one fewer power whenever the total is positive). This follows by taking the finite union over possible zero sets and projected first-fiber row choices, with rank supplied by the primitive sublattice. Specializing to the positive non-antichain forest improves the generic codimension bound for large radices B; in ternary it refines rather than replaces §8's codimension-two result.

**Exact replay and limitations.** Enumerate parent-before-child arrays up to r=5; for each use weights 0..3 with leaves positive. Add 15,000 generated arrays r=6..9, LCG seed 294518, s <- 1664525s+1013904223 mod 2^32, rnd(n)=s mod n, parent(i)=rnd(i+1)-1, weights rnd(9) at nonleaves or 1+rnd(8) at leaves. Enumerate all lower-ideal masks; group by weighted sum, compare full difference rank with z+projected rank, and check (2)–(3) and first-projection differences modulo 2,3,5,7. All 71,211 forests matched (69,796 with repeated weights; 1,321 colliding unit ternary outputs). Independent arbitrary-poset controls: LCG seed 53100, rnd(n)=(s>>>8) mod n after each update. Generate 12,000 r=2+rnd(8), each earlier j selected as predecessor with probability 1/4 (rnd(4)==0), take transitive closure, weight rnd(8). At the first repeated weight independently enumerate each A_i's lower ideals and compare the entire set of projected extensions; test projected difference independence modulo 2,3,5,7,11,101; normalize in B=3..7 and test the separated divisibility consequence. Add 16 sharp family cases m=2..5,z=0..3,u=2,U=10 (here the possible difference of root contributions after a nonempty required positive child is strictly less than U). All 12,016 posets including the sharp family matched, 10,910 first-fiber exact profiles, 65,460 modular rank checks, 274 separated-carry divisibility cases. These are non-target-specific controls of the proof, not empirical claims about all integer complexity. Follow-up: use complete rank-two positive projected quotient geometry with the poset feasibility restrictions to obtain actual separated forest census.

## 15. Tensorized convex-block collision certificates and separated carry dual (31 December 2026)

**Cross-lane overlap audit at `d2715d105caee38d2803b5270940d1f0c259b32f`.** All 20 project chats were checked (19 ordinary, one Work; zero supported direct sends); this proof is independent work. Checked THEORY.md, both topical indexes, this note §§5,8–14, cube-first-collision-and-reflection §§1–5, sparse-digit-chambers-and-cube-rigidity, canonical asymptotic proof §§17.130–132,18–19 (especially §17.131(3), which ALREADY gives the exact induced-poset context count for a single rank-one pair), gate-count §§17,20,23–27, general-tree-state-and-feasibility, and the canonical ternary digit map. The single-pair context count, disjoint antichain swaps and cyclic-group price cone are existing results; the strict extension is their synthesis for **arbitrary simultaneous convex blocks**, using a multiplicative residue histogram rather than enumerating full forest tokens, and the exact separated terminal-capacity transfer. The elementary ideal-interval product is not claimed as new distributive-lattice theory; see [Stanley 1986](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf). The additive price viewpoint is the classical [Fekete–Schepers](https://www.ibr.cs.tu-bs.de/users/fekete/hp/publications/PDF/2001-New_Classes_of_Fast_Lower_Bounds_for_Bin_Packing_Problems.pdf) / cyclic-group valid inequality comparison already documented in §13.

### Exact simultaneous context factorization

Let P be a finite poset with nonnegative integer vertex weights a. Its raw token polynomial is Q_P(X)=sum_(I in J(P)) X^a(I). Choose any nonempty order-convex subset D: if x,z in D and x<=y<=z, then y in D. Partition outside D into

    L=down(D)\D,   H=up(D)\D,   R=P\(D union L union H).

Convexity implies L and H are disjoint; L is a lower ideal and H an upper ideal. Every vertex of R is incomparable to D. Consequently the interval of lower ideals satisfying L subset I subset P\H is exactly

    I = L union A union K,     A in J(D), K in J(R).                 (1)

Indeed all lower predecessors of D are in D or L, and lower predecessors of R are in R or L; outside vertices in H cannot precede an element retained in D union R. Conversely every ideal in the interval restricts to ideals of D and R. The associated raw subpolynomial (labelled subset of terms, not necessarily a disjoint support in exponent space) is X^a(L) Q_D(X) Q_R(X).

For any specified family of ideal patterns I_i, take D=(union I_i)\(intersection I_i). It is a difference of nested ideals and hence convex. The allowed common outside assignments that simultaneously realize every pattern I_i intersect D are EXACTLY L union K, K in J(R): each varying coordinate is included in one pattern and excluded in some other, so every proper outside predecessor must be included, and every proper outside successor excluded. This extends the pair-context equality in canonical §17.131(3) to arbitrary families, with NO restriction on actual collision rank. If the original family consists of equal-weight distinct ideals, each of the |J(R)| assignments yields a disjoint forced equal-position component of cardinality |family|. The disjointness concerns labels, even if some different contexts happen to give identical exponents.

More generally partition D into convex blocks D_1,...,D_s that are mutually incomparable across blocks (e.g. its comparability-connected components). Then J(D) is the Cartesian product of J(D_i). For block i, enumerate its local weighted-sum fibers with cardinalities g, and write h_i(g) for the number of distinct local sums with fiber size g. A choice of one fiber in EACH block and one fixed ideal K in J(R) yields a set of

    g = product_i g_i

distinct ideal tokens at exactly one raw exponent. All these forced components partition the interval (1). Other raw ideal labels can safely be included as singleton components. This tensorizes all local collision patterns simultaneously, rather than retaining only pair swaps or one first-collision group. Different components can still have accidental equal positions; the price application is designed to remain valid under such further merges.

### Compute only the product-residue histogram

For a modulus m>=2 define c_i(r)=sum_(g congruent r mod m) h_i(g). Initialize C(1)=1 and C(r)=0 otherwise, then for each block update by multiplication convolution on the finite residue monoid Z/m:

    C_new(t) = sum_(uv congruent t mod m) C(u)c_i(v).

Multiply all final counts by |J(R)|; add |J(P)|-|J(D)||J(R)| singleton components to C(1). The total mass is M=|J(P)|. This exactly reproduces the residue histogram of the forced components in (1), even when their actual exponents merge. No global coefficient sums, integer powers B^a, or full product-degree enumerations are needed.

For a rooted forest, induced subposets D_i and R are again rooted forests (parents become nearest retained ancestors); the number of ideals is computed from the bottom upward by N_v=1+product_child N_child and multiplication over roots. For a supplied block limit b=max |D_i|, local enumeration takes O(s 2^b poly(b,log(2+sum a))) bit operations up to dictionary/sorting overhead. Using exact integer counts the convolution takes O(s m^2) arithmetic operations on O(r)-bit counts. The total mass and free-context counts also have O(r) bits. All costs are independent of the largest exponent as an integer magnitude. This is a block-size parameterized certificate, NOT polynomial in unrestricted b or log m, and general posets need not admit the forest ideal-count algorithm.

### Two different exact local carry duals

Let B>=3, and normalize Q_P(B) to base B with final digit cap L_digit, where 1<=L_digit<=B-2. For arbitrary gaps apply §13 at modulus m=B to the raw components, with cap L_digit. Thus the optimal additive local lower bound from the component histogram is

    T >= ceil((M-min sum_r C(r) delta_r)/B),                     (2)

with the finite potential LP (2) of §13. This is the gap-free capacity n<=B q+L_digit at a raw position. No assumptions about distinct context sums are required.

Now assume any two different occupied final positions have distance >T, where T is the total number of ordinary B-to-1 carries. Follow labelled tokens in an actual normalization forest. Each source at exponent e can end only at e,...,e+T. Therefore a forced raw equal-position component cannot finish at two different output positions. At a fixed occupied final position e, group all its d_e<=L_digit final tokens into one bin. If t_e carries lie in their B-ary normalization trees, its source mass is EXACTLY

    n_e=(B-1)t_e+d_e <= (B-1)t_e+L_digit.

These are terminal rather than raw-position bins. Apply §13's SAME cone using modulus m=B-1 and cap L_digit, recomputing the product histogram modulo B-1. It yields a second, exact optimal additive price for this terminal-capacity relaxation:

    T >= ceil((M-min sum_r C_(B-1)(r) delta_r)/(B-1)).           (3)

This is optimal among universal additive prices for those local capacity inequalities, not necessarily optimal for actual positional arithmetic. In particular one must not change B to B-1 in the gap-free bound (2). For a unit-digit separated target with base three, m=2, delta_0=0, delta_1=1, so (3) reduces to the transparent parity certificate

    T >= sum_components floor(g/2),
    M-k >= 2 sum_components floor(g/2),
    k <= # components of odd cardinality.                       (4)

This generalizes the separated pair parity and Hamming-layer bounds of §§5,12, including arbitrary mixtures of components and incomparable branching blocks. For any B>=3, with prescribed multiplicity g in every one of c disjoint equal-position components, the sharp individual-price computation of §13 now uses gcd(g,B-1) and its inverse modulo B-1, not modulo B. Multiple residues can interact, so use the joint LP rather than summing incompatible individual optima.

In intrinsic ternary complexity, for a saturated forest supplied by the efficient-cover extraction under §2, the final gap promise can be ensured by the same effective fixed-r separation threshold (T<=2^r/2). Then every candidate of that degree and cost must satisfy k<=odd component count. This is a general **necessary** structural digit-count bound; a failed candidate does not by itself exclude unrelated lower-degree templates. For declared arbitrary radices the result is about raw unit-token normalization only.

### Strict example and exact replay

Take two rooted stars, each with three leaves of a common positive weight in its own star (root weights 100 and 10000, leaf weights 200 and 20000). Their individual raw polynomials are 1+X^a(1+X^u)^3. In each star the five raw fibers have cardinalities 1,1,3,3,1 (nine labels). The two block product histogram consists of nine components of mass 1, twelve of mass 3 and four of mass 9. Thus (4) forces T>=12+4*4=28, whereas the floor(g/3) gap-free certificate gives only 24. Taking just one pair of equal leaves and its maximum translated contexts yields 2*9=18 forced pairs, so only T>=18 in the separated parity test (both stars symmetric). The full raw mass is 81. The actual ternary normalization gives 25 occupied unit digits with successive gaps >28; T=28 exactly. This verifies strict improvement and attainment for a non-antichain example. The point is not the specific values: choosing independent sufficiently separated exponent scales ensures the five-by-five translated positions and their bounded carry shifts remain distinct.

Replay: 10,000 arbitrary posets with r=2..9, LCG seed 53537, update s=1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Each earlier vertex is chosen as predecessor with rnd(4)==0, close transitively; weights rnd(8). Choose one initial ideal and 1..4 further randomly selected ideals to generate D (loop bound re-sampled at each iteration). Independently enumerate the entire ideal lattice, compare interval (1) to the full D/R product, and check all permissible common outside contexts for the specified patterns. Split D using comparability-connected components; enumerate every component and compare its partition and exponent equality, then compare the explicit size residues to multiplication convolution in B=3,4,5. For all-unit outputs check the raw floor-price bound; if output gaps exceed T check terminal floor-price with B-1. Include the two-star example. All 10,001 interval factorizations, 10,000 arbitrary-family context equalities, 180,172 labelled components, 30,003 histogram checks and 6,325 separated carry controls matched. Exact tests are checks of the proved identities, not fixed-target solves. Follow-up: optimize disjoint interval selection for bounded forest blocks, then combine with §14's first-fiber rank/zero classification for sharp separated counts.

## 16. Boundary-signature collision partitions and monotone multiscale certificates (31 December 2026)

**Overlap and primary-source audit at `556ebbc84e7f838468e5f44677dad690bde7ad01`.** Checked THEORY.md, both topical indexes, this note §§8–15, cube-first-collision-and-reflection §§1–5, canonical asymptotic proof §§17.130–132,18–19, gate §§20,23–28, general-tree-state-and-feasibility, structural-divisibility-and-reconstruction and weighted normal-form. Section 15 gives a tensor of local collisions on the SINGLE ideal interval with frozen exterior ancestors and descendants; it does not partition the entire lattice while allowing every choice of activated subtree. Section 13 provides the valid additive cyclic deficit cone with potentials, but not the subadditive-dominance normal form below or its refinement theorem. The tree expansion is existing [Altman 2016](https://arxiv.org/abs/1603.06122); order-ideal geometry is classical [Stanley 1986](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf). The cyclic valid-function method is the [Gomory–Johnson](https://people.stern.nyu.edu/rgomory/academic_papers/40_Continuous.pdf) connection already recorded in §13. The strict extension is a whole-forest boundary-labelled collision certificate, a smaller canonical LP for the price, and monotonic improvement under admissible block merges. No claim of novelty for generic tree dynamic programming or subadditive group valid functions.

### Whole-forest partitions with activation signatures

Take a rooted forest F on r vertices, with nonnegative integral shifts a_v and raw unit tokens indexed by its lower ideals. A **root-bundle partition** splits the vertices into nonempty blocks such that every root of a block (vertex whose parent is outside that block) has the SAME outside parent vertex, or all are forest roots (virtual parent). The induced block can have several sibling-rooted components; this permits grouping isolated roots or sibling subtrees even though they are disconnected. All intervening ancestors between a block root and its included descendants must belong to that block, by the root-bundle definition. The block quotient is a rooted forest. A child block C has a single attachment vertex v in its parent block J. J is active when its common outside parent is included (root blocks always active); if inactive, its whole block-subtree is excluded and contributes one empty ideal.

For an active block J, enumerate its local lower ideals A in J(J). Record the pair

    (a(A), sigma(A)),   sigma(A)=A intersect boundary(J),

where boundary(J) consists of the attachment vertices of all its child blocks. Group local ideals by this pair. For a group g let n_g be the number of local ideals, and sigma_g their common signature. Exactly the child blocks attached to vertices in sigma_g are active; all others are inactive. In particular local equality of weights alone is NOT sufficient to merge two subsets if they activate different child blocks.

Recursively partition each active child-block subtree into forced equal-weight components. For an active local group g and a choice of one component from each activated child block, take every combination of its local ideals and those child ideals. This is a component of cardinality n_g times the product of child component sizes, at one exact raw weight. Unactivated children contribute their unique empty choice. All the choices partition the full ideal set: each ideal determines precisely its local group and choices in every active child, and conversely their concatenation is an ideal by the parent rule. At forest roots multiply components in the same way. Components from different group choices may also have equal total weight, but these additional collisions are deliberately not assumed. This partitions ALL labels, including contexts where a chosen subtree is omitted; it is not only an interval of labels.

### Exact histogram DP and complexity

For modulus m>=2 write H_J(t) for the number of components of cardinality congruent to t modulo m in the active block-subtree. The inactive histogram is e_1 (one component of size 1). Let star denote multiplication convolution on Z/m, so (C star D)(t)=sum_(uv=t mod m) C(u)D(v). For each boundary vertex v precompute K_v as the convolution of H_C for all child blocks C attached to v. For each local signature S let K(S)=star_(v in S) K_v, with empty product e_1. Each local group g contributes to H_J by mapping every residue t of K(sigma_g) to n_g*t mod m, with its exact count. Sum all such histograms. All roots then convolve independently. In pseudocode:

    for blocks J in postorder:
        K[v] = multiply_convolve(hist[child] for child attached at v)
        enumerate local ideals and count groups by (weight, boundary mask)
        precompute K[mask] by subset convolution recurrence
        hist[J] = zero array of length m
        for (weight, mask), count in local groups:
            for t=0..m-1: hist[J][count*t mod m] += K[mask][t]
    hist = multiply_convolve(hist[root] for every root block)

All counts are nonnegative integers with O(r) bits; the raw mass M=|J(F)| is available independently by the usual subtree ideal-count product. With chosen block cap b, enumeration costs O(sum_J 2^|J| poly(b,log(2+sum a))) bit operations up to dictionary/sorting overhead. Grouping child histograms and constructing all possible boundary-mask convolutions use O((r+sum_J 2^|J|) m^2) arithmetic operations on O(r)-bit counts. No integer B^a or global exponent map is constructed. At fixed b and numerical m this is polynomial in tree size and input bit lengths. The model tracks a certified partition, not necessarily the full equal-weight quotient; when the entire forest is one block, all activations are trivial and the histogram IS the full raw fiber histogram.

Apply §13 with m=B, digit cap L, to obtain a gap-free bound. Under §15's separation promise (distinct occupied final positions differ by more than total carries T), apply its terminal-component transfer with m=B-1, L<=B-2. In either case

    T >= ceil((M-min_delta sum_t H(t) delta_t)/m).                (1)

Under the saturated ternary complexity extraction hypotheses this provides a necessary forest screening certificate; in arbitrary radices/declared models it remains a unit-token normalization certificate only.

### Subadditive deficit normal form and refinement monotonicity

A universally valid deficit vector delta from §13 obeys delta_0=0, delta_1=1 and 0<=delta_t<=t for residue representatives t in [0,m-1], with each residue s=1,...,L reached only at cost >=s. Replace delta_t by D_t, the shortest-path distance from zero to t in the residue Cayley graph with arc cost delta_r. Then D_t<=delta_t. Concatenating a shortest path to x with the translate of a shortest path to y gives

    D_(x+y mod m) <= D_x+D_y.                                    (2)

Also D_0=0, D_s=s for 1<=s<=L (the singleton path has length s and no cheaper path is permitted), and 0<=D_t<=t. The triangle condition implies every sequence of residue steps with sum s has total D-cost >=D_s. Thus D is itself a valid deficit vector. It **dominates** the original delta in the price optimization, since all histogram counts are nonnegative. Conversely any subadditive D satisfying these representative bounds and D_s=s for s<=L is valid. Consequently the optimal price LP in (1) has the exact simpler equivalent normal form on m variables alone:

    minimize sum_t H(t) D_t,
    D_0=0, 0<=D_t<=t, D_s=s (1<=s<=L),
    D_(x+y mod m)<=D_x+D_y for all x,y in Z/m.                   (3)

This is a dominance normal form for the optimum, not the assertion that every valid deficit is already subadditive. There is no loss from restricting to it. In contrast to generic non-subadditive residue prices, the associated component price p_D(g)=(g-D_(g mod m))/m is superadditive:

    p_D(g+h)>=p_D(g)+p_D(h),

by (2). Thus any actual coarsening of the labelled component partition can only strengthen the optimal aggregate bound in (1): choose an optimal subadditive deficit for the fine partition and apply the same price to the coarse partition. A coarse component is a disjoint union of fine ones, and superadditivity gives the required comparison. Optimizing again and taking the ceiling cannot hurt.

Our root-bundle partition permits two elementary coarsenings: merge a block with its parent block, or merge two sibling blocks that attach to exactly the same parent vertex (including two virtual-root blocks). Both preserve the root-bundle property. Every component of the old partition lies inside a component of the new partition: in the merged block, the old local patterns/choices have identical total local weight, and their attachments to all remaining child blocks also agree. If a former child was inactive, it contributes the fixed empty choice; for merged siblings the common outside vertex activates both or neither. All unaffected child component choices stay identical. This proves the required refinement relation independently of any exponent coincidences between different old components. Thus each admissible merge monotonically improves or preserves the LP certificate at either modulus; one can use a block-size cap to trade computation for certificate strength and stop at any intermediate partition with a rigorous lower bound. Even the two-term floor price is automatically monotone, but (3) proves the same for the full optimal additive price. There is no claim that arbitrary merge order is globally optimal under a block-size cap.

### Strict example and replay

Use the two rooted stars from §15, each with a root and three equal-weight leaves. With cap b=3, choose the two root singleton blocks and a sibling bundle of three leaves under each. For each star the recursive partition has three components of mass one (omitted root, and the empty/full choice of all leaves when included), and two of mass three. Convolution yields nine components of mass one, twelve of mass three and four of mass nine. In ternary with separation, (1) equals 28, the exact carry count; the gap-free bound is 24. The single interval of §15 fixing both roots and allowing both leaf bundles sees only 64 of the 81 labels, giving terminal bound 24; the recursive partition includes the omitted-root contexts as well and improves to 28 at the SAME leaf-block cap. This example shows a genuine gain over that interval, not a claim of optimality among all possible interval packings.

Exact controls: seed 55050, unsigned LCG update 1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 4,000 forests r=2+rnd(8), parent(i)=rnd(i+1)-1, weights rnd(9) (all nonnegative). Start from singletons and choose random valid parent-child or common-attachment sibling merges until coarsest or r steps. For each partition independently enumerate all ideal masks and group by the explicit complete vector of local (weight, activation mask), using an inactive marker where appropriate; test exact histogram DP modulo m=2..7, equal weights within each component, and containment under each merge. Include the two-star fixture starting at its stated four blocks. All 4,001 forests, 21,908 partitions, 951,624 ideal-label checks, 131,448 residue histograms, 17,907 coarsenings and 107,442 floor-bound comparisons matched. At B=3..5 explicit integer normalization passed 2,578 all-unit floor-price checks and 2,516 separated cases. Independently sample residue deficits on denominator 6 for m=2..12 (1,000 vectors per m, 1<=L<m random, delta_r= rnd(6r+1)/6 except delta_1=1); filter by the §13 shortest-path tests at the target residues, then verify shortest-closure dominance and (2). All 2,587 valid sampled vectors and 70,174 subadditivity comparisons matched. The exact arguments prove the general claims; finite controls do not validate unrelated fixed-exponent certificates.

## 17. Optimal block-collision certificates: a sharp two-versus-three block complexity threshold (31 December 2026)

**Overlap and primary-source audit at `2afe2083ddb866572d0ba818fca4504c6c09acc5`.** All 20 ordinary/Work project chats checked (19 ordinary, zero supported sends); this is independent research. Checked THEORY.md, both topical indexes, this note §§13–16, cube-first-collision-and-reflection §§1–5, canonical asymptotic proof §§17.130–132,18–19, gate §§23–28, general-tree-state-and-feasibility, structural-divisibility-and-reconstruction and weighted normal-form. §16 proves monotonicity under merges but explicitly does not optimize the partition under a block cap. The strict extension here is an exact globally optimized prime-residue certificate, polynomial time for cap 2 even at unbounded degree, and NP-completeness at cap 3 even for distinct positive weights on an antichain. Primary classical inputs: [Edmonds, Maximum matching and a polyhedron with 0,1-vertices (1965)](https://www.math.u-szeged.hu/~hajnal/courses/MSc_Optimalizalas/Edmonds.pdf), polynomial weighted matching; [Hulett, Will and Woeginger (2008), Corollary 8](https://doi.org/10.1016/j.orl.2008.05.004) ([full paper](https://cedric.cnam.fr/~bentzc/INITREC/Files/CP7.pdf)), strong hardness of distinct Numerical Matching with Target Sums. The collision partition reduction and recursion below are independent; no hardness claim for intrinsic integer complexity or for actual existence of an all-unit carry profile follows.

### A scalar prime-residue objective

Fix a prime p. For a complete boundary-signature partition from §16 let K_p be the number of components whose size is NOT divisible by p. For any local cap modulus m divisible by p and unit output cap L=1, the deficit D_r=1 if p does not divide r, and zero otherwise, is valid in §16(3): it is subadditive (a nonzero sum modulo p needs a nonzero summand) and D_1=1. Thus

    T >= ceil((M-K_p)/m).                                      (1)

For gap-free raw modulus m=B this is a valid prime-specific certificate; for separated terminal modulus m=B-1 the §15 promise is required. In particular in separated ternary m=p=2 it is EXACTLY the optimal additive local certificate from §15(4). Optimizing K_2 over the chosen block class therefore optimizes that full additive carry bound. For other m, this prime-specific bound need not equal the full residue LP optimum.

Crucially a product of component sizes is nonzero modulo a prime iff EVERY factor is nonzero modulo that prime. Hence K_p **multiplies** under independent component products. For a local group of multiplicity g and activation signature S, its contribution is zero if p divides g, otherwise the product of the K_p counts of all activated child blocks. All such products are then added. This scalar semiring factorization makes the global block optimization tractable in bounded local degree, unlike an arbitrary residue histogram objective.

### Exact optimal partition recursion

Let b be the maximum size of a root-bundle block, and C(v) the children of v (virtual root included). For any subset S of C(v), define F(v,S) to be the minimum K_p over all root-bundle partitions of the union of full rooted subtrees with roots in S, with the incoming parent included. Put F(v,empty)=1. For a proposed connected-or-sibling bundle J of size<=b rooted at a nonempty set R subset S, each vertex u in J has an external child set E_J(u)=C(u)\J. Enumerate local lower ideals of J and group them by weight and signature as in §16. Define the exact optimized value for using J as one top block by

    f(J)=sum_(g: p does not divide n_g)
                       product_(u in sigma_g) F(u,E_J(u)).       (2)

Here n_g is the group cardinality. The external child forests at distinct vertices u are disjoint, and any partition of each is permitted independently. All factors/contributions are nonnegative; hence using a minimum F in every external forest simultaneously minimizes the expression. This works even when the same child forest is activated by several local groups: all of those groups benefit from the same smaller K_p. It is the essential reason no Pareto vector of histogram counts is needed for this objective.

Choose a fixed first root x in S. Any legal partition has one top block J containing x. Its root bundle R=J intersect S must contain x; descendants added to J have their parent in J. The remaining root forests are independent. Therefore the exact recurrence is

    F(v,S)=min_(J as above, x in R) f(J)*F(v,S\R).              (3)

Induct on subtree depth, then on |S|. The external states in (2) are strictly deeper than v and the second factor of (3) has fewer roots. Every partition admits this decomposition, and every term constructs a legal partition; this proves both directions and yields a witness by retaining minimizing choices. The desired optimum is F(virtual root,C(virtual root)).

If maximum outdegree including the virtual root is Delta, there are O(r 2^Delta) states. Starting with x, a candidate J is grown by choosing another permitted root in S or a child of an included vertex; until size b the frontier has at most (b+1)Delta choices. There are at most sum_(j=0)^(b-1)((b+1)Delta)^j candidate constructions (duplicate sets may be discarded). Local group enumeration costs at most 2^b patterns with exact local sums and attachment masks; evaluating (2) and (3) uses O(r)-bit counts. Thus this is fixed-parameter tractable in (b,Delta), with polynomial dependence on forest size and weight bit lengths. It optimizes the partition, not merely a greedy merge sequence. The dependence on Delta includes the number of forest roots; the hardness below shows why unbounded root degree matters.

### Cap two is polynomial even at unbounded degree

For b=2 a top block either has one root u (singleton or {u,w} where w is a child), or two sibling roots {u,u'}. Let c_u be the minimum f for the one-root choices, and c_uu' be f({u,u'}), using already optimized deeper states in (2). Partitioning S is now exactly a matching with multiplicative cost

    product_(unmatched u) c_u * product_(matched {u,u'}) c_uu'.

If any cost is zero, a partition giving zero exists by selecting that block and using arbitrary legal singleton choices elsewhere; return it. Otherwise costs are positive integers. Divide by the singleton product: minimize product over selected edges c_uu'/(c_u c_u'), equivalently maximize sum log(c_u c_u'/c_uu'). This is general-graph maximum weight matching.

This reduction is exact in polynomial binary time, not an assumption of exact transcendental arithmetic. Every complete product cost is an integer in [1,2^r]. Distinct such costs have log difference >=log(1+2^-r)>=2^(-r-1). Approximate each log edge weight with absolute error <2^(-r-5)/(r+1), round to rational weights of a common denominator, and solve rational weighted matching by the classical Edmonds algorithm. At most r/2 edges occur in a matching; the approximation cannot reverse any strict product comparison. Equal products may be tied arbitrarily. Polynomial-bit log approximation can be obtained by writing each integer as 2^k times a rational in [1,2), then using log x=2 sum_(j>=0) ((x-1)/(x+1))^(2j+1)/(2j+1); the ratio is at most 1/3 and O(r+log r) terms suffice with exact rational arithmetic. Re-evaluate the chosen product in integers.

At b=2, external states needed from each vertex are only its full child set and the child set minus one child (when that child was absorbed into a two-vertex block). There are O(r) such states over the forest, each solved by a polynomial-size matching instance. Thus arbitrary-degree cap two optimization and witness generation are in P. Cap one is trivial.

### Strong hardness already at cap three

For any fixed prime p consider an antichain of r=3n roots with positive pairwise distinct shifts, cap b=3. The root-bundle blocks are simply arbitrary disjoint subsets of size at most three. A one- or two-vertex block has all distinct subset sums. A three-vertex block of distinct positive shifts has exactly one collision (two raw subsets, all other sums distinct) iff its largest shift is the sum of the smaller two. This follows by deleting common coordinates from any equality: disjoint nonempty sets can only equate a singleton with a pair, and positivity forces the largest singleton. Such a good triple has K_2=6, and K_p=7 for p odd; a bad triple has K_p=8 for every p. Thus, writing lambda_p=6 for p=2 and 7 otherwise and g for the number of good triples in the partition,

    K_p = 2^r (lambda_p/8)^g.                                   (4)

Minimizing K_p is precisely maximizing a packing of pairwise disjoint good triples.

Reduce from distinct positive Numerical Matching with Target Sums: disjoint classes a_i,b_j,c_k, each of size n, and require disjoint triples a_i+b_j=c_k covering all elements. Hulett–Will–Woeginger Corollary 8 proves strong NP-hardness when all 3n numbers are distinct. Choose M>2 max input and tag the shifts as M+a_i, 4M+b_j, 5M+c_k. They remain positive and pairwise distinct. In any equality of one shift with the sum of two, the low parts cannot carry across M; the only possible high-tag equation among {1,4,5} is 1+4=5. Therefore every good triple selects one element from each input class and encodes exactly a source equality. Conversely every source equality gives a good triple. A partition attains K_p<=lambda_p^n iff it uses n disjoint good triples iff the source instance has a perfect numerical matching. Membership in NP at cap three follows by checking the partition and multiplying the constant-size group counts, with O(r)-bit integers. This proves NP-completeness for cap three even with unary-bounded shifts (the threshold lambda_p^(r/3) is derived from r, not a separately unary-encoded large numeric input). No corresponding hardness claimed for larger block caps, where extra grouping may change the optimum.

Thus the cap-two versus cap-three boundary is genuinely sharp for this global certificate-design objective, including the full optimal separated ternary additive-price objective. It does NOT say that the arithmetic normalization or integer complexity of the resulting forest is NP-hard: the reduction concerns optimizing its bounded-block collision abstraction, and does not require its eventual digits to be all units. The computational obstacle explains why arbitrary greedy merges in §16 cannot in general be certified globally optimal. As a simple fallback for distinct-root cap-three instances, enumerate good triples in polynomial time and take any maximal disjoint packing. Every optimal packing triple intersects at least one selected triple, and each selected triple intersects at most three optimal ones, so the logarithmic compression gain log(2^r/K_p) is at least one third of the optimum. This is not a multiplicative approximation of K_p itself.

**Exact controls.** Seed 60502, unsigned LCG update 1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 130 forests r=2+rnd(6), parent(i)=rnd(i+1)-1, weights rnd(8). Independently enumerate every legal root-bundle partition of cap<=4, form full boundary-signature keys from all ideal masks, and independently optimize K_p for p=2,3,5. Compare against recurrences (2)–(3) for every b=1..4, and cap-two exact product matching (subset enumeration on these tiny graphs rather than invoking a blossom implementation). All 3,906 legal partitions, 1,560 optimum comparisons and 390 product-matching comparisons matched. For the reduction test 250 instances n=1..4: alternate random distinct inputs from 1..40 with planted A_i=i+1, B_i=30+20i, C_i=A_i+B_i; M=2max+1. All 19,579 candidate triples matched source equality and predicted parity/nonzero count, and all 250 maximum-packing-vs-perfect-matching decisions matched (126 positive). These tests are general combinatorial fixtures, not fixed-target solver work. The proof gives exact structural complexity and the stated conditional carry consequences.

## 18. Residue-resolved carry budgets and the least cyclic carry closure (31 December 2026)

**Overlap and primary-source audit at `97965fa8a08a536eddb0b49a24fe88cb845fe267`.** Checked THEORY.md, both topical indexes, this note §§12–17, fixed-defect-rank-shells, ranked-residue-window-counting, canonical ternary digit map, gate §§16–28, weighted normal form, general-tree-state-and-feasibility and canonical asymptotic proof §§17,18–19 (including its earlier cyclotomic modular charge for multiples of 3^h−1). End-around carrying modulo B^m−1 is classical; see the 1950 technical account [High-Speed Computing Devices, p. 89](https://bitsavers.trailing-edge.com/pdf/era/High_Speed_Computing_Devices_1950.pdf#page=102). The new contribution is to retain **total actual carries in every residue class**, combine them with the independent forced-component price cones and the boundary-signature DP, and compute the least cyclic aggregate closure when the target is not specified. The old congruence and digit-sum bounds alone do not capture these constraints. This is initially a unit-token normalization theorem; intrinsic ternary complexity transfer uses §2's saturated extraction conditions.

### Exact cyclic carry flow from a prescribed target

Let B>=2 and raw finite multiset a_e>=0 of radix-B unit tokens; its normalized digits are d_e and its actual outgoing carries q_e, so a_e-d_e=Bq_e-q_(e-1), with initial and final zeros. Fix a positive integer exponent modulus m and aggregate, for each residue j mod m,

    R_j=sum_(e congruent j) a_e, D_j=sum_(e congruent j) d_e,
    Q_j=sum_(e congruent j) q_e.

Then the exact conservation equations are R_j-D_j=B Q_j-Q_(j-1 mod m). The coefficient matrix B I minus the cyclic shift is invertible over Q, with inverse explicitly

    Q_j = [sum_(k=0)^(m-1) B^(m-1-k)(R_(j-k)-D_(j-k))]
                      /(B^m-1).                               (1)

Hence these residue carry counts are **uniquely recoverable**, without tracing individual normalizations or constructing B^e. They must be nonnegative integers. Summation recovers total carries T=(sum R-sum D)/(B-1). The integer checks in (1) are equivalent to raw/target congruence modulo B^m−1: the j=m−1 numerator is exactly sum_(i=0)^(m-1) B^i(R_i-D_i), and consecutive rotated numerators differ modulo B^m−1 by multiplication by B, a unit. However nonnegativity is additional, as are the local constraints below. This is a necessary aggregate check, not sufficiency for exact integer equality or exact positional carry realizability. O(m^2) arithmetic operations suffice directly, with O(m log B+log(2+sum R+sum D))-bit integers.

### Residue-resolved component price and mixed tensor DP

Any forced component of g equally weighted raw labels has all exponents identical, so it belongs entirely to a single residue j. Retain H_j(r), the number of such components at exponent residue j with cardinality residue r mod B. Components partition the raw labels (use singletons for all others). Under a prescribed canonical digit cap L in [1,B−1], apply §13/16's raw-position local capacity dual independently within every residue class. Its exact optimal additive bound is

    ell_j = ceil((R_j-min_(delta) sum_r H_j(r) delta_r)/B),
    Q_j >= ell_j,                                               (2)

where delta ranges over the subadditive deficit LP of §16(3) with modulus B and cap L. Every per-position price is valid, so summing only over positions in that residue is valid. The different residues may use different optimal price vectors. The sum of these rounded local bounds is at least the rounded global additive bound using the same components: one may use a common globally optimal delta in every residue, and independent minimization can only improve it. Check the **individual** Q_j of (1), not just their total.

The histograms can be computed in the boundary-signature root-bundle algorithm of §16 without global exponents: at a local group key (weight e, activation signature) retain its exactly grouped multiplicity g; tensor its activated children using convolution on the finite product monoid

    (j,r)*(j',r')=(j+j' mod m, r*r' mod B).

After multiplication by (e mod m,g mod B), add the resulting two-index counts for all groups. Inactive children contribute delta_(0,1); all root histograms convolve. Equality is still tested with FULL local weights and activation signatures; merely equal exponent residues must never be merged as if raw equality held. The exponent residue counts R_j are computed independently by the ordinary ideal polynomial recursion in Z[X]/(X^m−1), using cyclic addition of exponents; or equivalently by tracking weighted component mass rather than component count. This is exact for the supplied partition. Naive convolution costs O((r+sum_J 2^|J|) m^2 B^2) arithmetic operations in its tree/block input, with O(r)-bit counts, plus the unchanged local enumeration. It does not require B^a in a tree of huge shifts.

The following strict example concerns the supplied raw model. Take an antichain of five roots with weights (100,100,100,701,1401). The three equal even positions give two triple fibers in each fixed context of the last two roots. Those roots have distinct subset sums separated from differences in the first-block range, and each parity occurs in two contexts. Thus M=32, R=(16,16) for m=2, and each parity has four size-three components and four singletons. In ternary the raw price p(3)=1, p(1)=0, so ell=(4,4); the global bound is T>=8. A hypothetical separated unit target with 12 even positions and four odd positions (e.g. even positions 0,20,...,200 and 2402; odd 221,241,261,281; extremal height and valuation match the raw endpoints) has D=(12,4), T=8. It passes raw/target congruence mod 8, the global carry price, and nonnegative integer cyclic flow Q=(3,5) from (1), but fails Q_0>=4. This isolates the additional joint residue obstruction, not a claim that all other independent tests would accept it.

### Exact least aggregate closure without a target

Keep only the raw residues R_j, local lower bounds ell_j>=0 and nonnegative unknown final counts D_j>=0. By cyclic conservation the relaxation reduces to

    Q_j>=ell_j,  Q_(j-1)>=B Q_j-R_j.                            (3)

There is an exact smallest feasible integral vector in componentwise order, or the system is inconsistent. To compute it, propagate each source bound ell_j backwards around the cycle:

    V_(j,0)=ell_j,
    V_(j,k+1)=B V_(j,k)-R_(j-k mod m),   0<=k<m.

If ANY V_(j,m)>ell_j, the system is impossible: the full cycle is an affine map of slope B^m>1, so iterating it from that bound tends to infinity, contradicting a finite feasible Q. Otherwise set

    Q*_i = max { V_(j,k): 0<=k<m, j-k congruent i mod m }.      (4)

This is nonnegative because it includes ell_i. Any feasible Q dominates every propagated path bound. Conversely applying another backward step to the maximizer in (4) generates a bound of length <=m; if length=m, it is <=ell_j by the no-growth test and therefore already dominated by (4). Since the backward map is increasing, (4) satisfies every inequality of (3). Thus it is the least feasible vector, with no iterative convergence or numerical-T loop. O(m^2) operations and bit lengths as for (1) suffice.

The corresponding maximum possible total final digit mass in this *aggregate relaxation* is exactly

    k_aggregate_max = M-(B-1)sum_i Q*_i.                        (5)

Any actual normalization with the same raw labels and digit cap satisfies the bound, and the relaxation attains it by D_i=R_i+Q*_(i-1)-B Q*_i. For all-unit digits this is a necessary bound on the number of occupied positions, complementary to §15's separated terminal bound. A prescribed T below sum Q* is impossible. This is not an interval characterization of all aggregate carry totals: for B=3, m=2, R=(2,2), ell=(0,0), the only possibilities are Q=(0,0),(1,1); total one is absent.

Equivalently the maximal allowable real Q is the cyclic inverse (1) with D=0, and its coordinatewise floor U is itself feasible for D>=0, since B floor(x_j)<=floor(R_j+x_(j-1)). Every allowance ell<=U then admits a feasible point U; the cycle check detects precisely an ell coordinate exceeding U. Formula (4) is still needed to get the greatest possible digit count, not merely feasibility. The bound may strictly exceed the sum of independent residue lower bounds because an outgoing carry in a nearly empty residue requires sufficient incoming mass. For example the general nonnegative-weight forest parents (-1,0,-1,0,1,1,0) and shifts (5,0,2,0,0,4,0) has raw histogram {0:1,2:1,5:12,7:12,9:8,11:8}. In ternary modulo 5, R=(13,8,13,0,8), the exact local prices from §13 (delta_2=1/2) give ell=(4,3,4,0,3). The closure is (4,3,4,1,3), because residue 4 needs incoming mass from empty raw residue 3. The actual canonical digits 10000111000101 in radix three are all units and have six occupied positions; (5) gives k<=12 rather than the independent bound k<=14. This example uses zero leaf weights, so it illustrates the declared nonnegative forest model rather than asserting a saturated intrinsic representation.

### Exact checks and replay

Seed 61001, LCG state update 1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 5,000 forests r=2+rnd(7), parent(i)=rnd(i+1)-1, weights rnd(12), radix B=3+rnd(4), exponent modulus m=1+rnd(7). Enumerate ideals, normalize the full small raw coefficient array independently, aggregate actual carries, compare (1), and on all-unit outputs check (2) using the valid floor price and (4). All 5,000 normalizations, 20,029 residue flow equations, 1,490 unit outputs with 6,010 local price comparisons matched. Continue seed for 3,000 synthetic cyclic systems m=1..4, B=2..5, R_i=rnd(7), ell_i=rnd(5); enumerate all nonnegative Q>=ell with total <=floor(sum R/(B−1)), compare emptiness and componentwise minimum with (4). All 3,000 decisions and 1,318 least-vector coordinates on 735 feasible systems matched. Seed 61511 with 30,000 small ternary forests r=2..8, random parents and shifts0..6, test valid ternary unit outputs with local prices delta_2=1/2, m=2..8: 6,438 matched including 1 strict propagation example above. Independently seed 61601 for 1,500 forests r=2..8, weights0..9, random root-bundle merges, m=1..6,B=3..6. Compare explicit full boundary-signature label groups' joint residues to the double-monoid DP. All 1,500 histograms and 23,167 entries matched. These are general model checks, not fixed-target certification; all conclusions follow from the flow, price and cyclic-closure proofs.

## 19. Periodic mixed-radix cyclic flows: the unique terminal hole and polynomial-bit witnesses (31 December 2026)

**Overlap and primary-source audit at `b348843e14850577c0edaa27c4827e6c7af03d21`.** Checked THEORY.md, integer-complexity/index.md, arithmetic-trees/index.md, this note §§13–18, gate §§23–28, general-tree-state-and-feasibility, weighted normal-form, canonical ternary digit map and canonical asymptotic polynomial proof §§17–19 (the earlier cyclotomic digit-mass charge). Section 18 already proves constant-radix aggregate flow inversion, least closure and an example of a missing total. Gate §§23,28 prove interval and exchange results on a *path*, with terminal zero rather than a genuine cycle. The strict extension here is arbitrary periodic radix conservation and a complete characterization of feasible integer carry totals on the cycle, including its only possible missing interval and a polynomial-bit witness. Reference comparison:

| Primary literature / canonical result | Relation |
| --- | --- |
| [Żmija 2024, High order congruences for M-ary partitions](https://doi.org/10.1007/s10998-024-00579-0) | Same prefix-product part alphabet as the mixed-radix free-token model; his theorem concerns partition-count congruences, not cyclic aggregate resource feasibility. |
| [Végh, Concave generalized flows and applications](https://www.laszlovegh.eu/papers/vegh-concave-genflow.pdf) | Multiplicative gains and gain cycles are established generalized-flow concepts; the result here concerns integral counts on this particular single cyclic inequality system. No general integer generalized-flow theorem is claimed. |
| [High-Speed Computing Devices (1950), p. 89](https://bitsavers.trailing-edge.com/pdf/era/High_Speed_Computing_Devices_1950.pdf#page=102) | Classical constant-radix end-around carry; §18 uses the same modulus. The present invariant retains the full vector of carry counts and handles periodic mixed bases. |
| Canonical cyclotomic charge; §18 | The old positive-multiple digit-mass lower bound is recovered as a specialization. The exact interval-minus-terminal-hole law and witness algorithm below are additional. |

### Periodic conservation and both extremal vectors

Consider any period m>=1 of radices B_j>=2, with B_(e mod m) at raw position e. Place values are prefix products of the radices. For raw and normalized multisets, define R_j,D_j,Q_j by aggregation modulo m as in §18. Then

    R_j-D_j=B_j Q_j-Q_(j-1),    P=product_j B_j,
    Q_j = [sum_(k=0)^(m-1) (R_(j-k)-D_(j-k))
                          product_(t=k+1)^(m-1) B_(j-t)]/(P-1).  (1)

The inverse follows by substituting Q_j=(R_j-D_j+Q_(j-1))/B_j around the period. All indices are cyclic, empty products one. At j=m-1 the numerator is the ordinary prefix-product value of the residue difference. Integer Q_j are equivalent to congruence modulo P-1: one integer coordinate forces its predecessor integer by conservation, and hence all. Nonnegativity remains a separate necessary condition. This is an aggregate relaxation, not exact equality of unaggregated represented integers.

For an unknown target keep the nonnegative integer lower bounds ell_j (for example from the §18 component price cone in local radix B_j) and enforce

    Q_j>=ell_j,  D_j=R_j+Q_(j-1)-B_j Q_j>=0.                     (2)

The least feasible vector is the closure of §18 with each backward step now V_(j,k+1)=B_(j-k) V_(j,k)-R_(j-k). A full cycle increases a starting ell_j iff there can be no finite solution, because the full-cycle affine map has slope P>1. Otherwise take the maximum of all backwards propagated bounds of lengths 0,...,m-1 ending at each index. The proof of §18 carries over verbatim: applying an extra step either yields another such bound or a full cycle dominated by its starting ell. Denote this least vector L*. It is integral and obtained in O(m^2) big-integer operations.

For the greatest vector, let x be the real solution of (1) with D=0, and U_j=floor x_j. The inverse in (1) has positive coefficients, so any feasible Q satisfies Q<=x and hence Q<=U. Moreover

    B_j U_j <= R_j+U_(j-1),

because the left side is integral and <=R_j+x_(j-1). Therefore U itself is feasible whenever U>=ell; this is equivalent to nonemptiness and to the absence of a growing full-cycle lower bound. The extremal residual vector D(U) has 0<=D_j(U)<B_j: writing f_j=x_j-U_j gives D_j(U)=B_j f_j-f_(j-1), an integer less than B_j. It is the canonical representative of the prefix-product residue modulo P-1, zero in the congruent-zero case. Least and greatest are exact componentwise, not only total extrema.

### The only possible missing totals are one terminal hole

Assume (2) is feasible. Write T_min=sum L*, T_max=sum U. If D(U) is not the zero vector, every integer T in [T_min,T_max] is realizable in (2). If D(U)=0, the exact feasible set is

    {T_max} union ([T_min, T_max-m] intersect Z).                (3)

The interval may be empty. For m=1 this has no hole and follows directly from (B_0-1)Q_0<=R_0. For m>=2 the proof is as follows.

From any feasible Q not equal U, try to increment a deficit coordinate j (one with Q_j<U_j). This is allowed exactly when D_j(Q)>=B_j; the other neighboring constraint is relaxed. If no deficit admits an increment, then the predecessor of each deficit must also be a deficit, because otherwise U's own feasibility would permit that increment with the predecessor already at U. Thus ALL m coordinates are deficits. Put v=U-Q>0 and choose a coordinate of maximum v_j=k. Feasibility at U and the blocked increments imply

    B_j k <= D_j(Q)+v_(j-1) <= B_j-1+k.

Since B_j>=2, k<=1. Thus v is the all-one vector, and every D_j(Q)=B_j-1 because U is feasible; consequently D(U)=0. The only stalled point short of U is U-1, and simultaneous increments of all coordinates reach U. Starting anywhere feasible and repeatedly incrementing gives every intermediate total, except possibly the final jump of size m.

Conversely if D(U)=0, for any feasible Q<U the deficiencies v=U-Q satisfy B_j v_j>=v_(j-1) (this is exactly D_j(Q)>=0). If some v_j=0 all preceding coordinates cyclically vanish, so every nonzero deficiency vector has every coordinate >=1. Hence no feasible total lies strictly between T_max-m and T_max. If L*<U it lies at or below U-1, which itself is feasible and dominates all proper profiles, and the increment argument attains all lower totals. This proves (3), including the claimed uniqueness of the hole.

Thus the earlier B=3,R=(2,2) missing-one example is not an isolated anomaly: it is the exact terminal-hole structure. For actual normalization of nonempty positive raw tokens, a zero output is impossible. If D(U)=0, discard the isolated top T_max, leaving a genuine interval of allowed aggregate carry totals. In the same congruent-zero case every nonempty feasible residual has total digit mass

    sum_j D_j(Q)=sum_j (B_j-1)v_j >= sum_j (B_j-1),

with equality precisely at Q=U-1 if the lower bounds permit it. This recovers the classical cyclotomic digit-mass charge (constant B gives m(B-1)) and supplies the periodic mixed-radix version, together with a complete carry-total refinement. It is a bound on the corresponding radix digit count, not on ordinary ones cost unless the extraction hypothesis holds.

### Polynomial-bit witness for any feasible total

The preceding increment proof need not be implemented by a loop of numerical length T. First check T against the exact interval/hole test. Starting with L*, visit the m coordinates once. At coordinate i, binary-search the largest z between the current lower bound and U_i such that raising that lower bound to z and taking closure gives an existing vector with sum<=T. Closure is monotone in its lower bounds. For an allowed T this test is equivalent to existence of some feasible profile of total T with the new bounds, by the just-proved interval theorem: U and its terminal hole depend only on R and B, not on the lower bounds. Retain the maximizing closure and continue. Previous coordinates cannot increase past their chosen maxima, since later lower bounds only shrink the feasible set under sum<=T. At the end the total is T: otherwise there exists a feasible extension of total T (interval theorem), increasing some coordinate beyond its previously maximal value, contradiction. Thus no approximation, numerical-T loop, or search over complete profiles is required.

Each binary search uses O(log(2+max U_i)) calls to the O(m^2) closure, with polynomial bit lengths (products over the period have sum log B_j bits). All feasible totals, including the isolated top when it is permitted, therefore have polynomial-bit witnesses in the aggregate model. A realizing residual D is recovered directly from (2). For constant radix this also exactly decides attainable aggregate final digit mass given local lower prices; for mixed radix the raw-mass decrease is a second, weighted resource, so only the total-carry slice is claimed here.

### Fixed-total exchange and LP interpolation on the cycle

At a fixed attainable T arbitrary feasible endpoints are connected by coordinate-directed exchanges. For a deficit i relative to the target profile, if its increment is illegal then its predecessor is also a deficit; follow backwards to a legal one. For a surplus j, if its decrement is illegal at the next constraint, then its successor is also a surplus; follow forwards. Neither search can wind around the whole cycle (both a deficit and a surplus exist at equal total). The simultaneous increment/decrement are compatible even if the decremented coordinate is the predecessor of the incremented coordinate, by the target's inequality exactly as in gate §28. Other shared constraints are loosened. Thus the L1 distance to the target decreases by two each time. With two possible carry-charge values B_j-1, the fixed-total attainable weighted counts form the full common-congruence progression between the true extrema, although their unrestricted-order endpoint optimization is not solved here.

There is also a determinant-free rounding in the reverse direction of gate §28. Floor each feasible rational cyclic profile of attainable integer total T; the lower bounds are integral, and B_j floor(x_j)<=floor(R_j+x_(j-1)). Then at most m-1 units are missing. Increment legally until T (take U directly when T=T_max); existence is guaranteed by the interval/hole theorem, and there is no premature stall for a permitted non-top total. This yields an exact-T integer vector at L1 distance <2m from the rational vector. Consequently the same bracketing-by-bisection argument of gate §28 applies to the cyclic aggregate model: for given endpoint prices, polynomial-bit interpolation produces a crossing pair with gap at most the price range, and a zero-one class price can be interpolated EXACTLY. LP extrema furthermore bound the true discrete range to additive O(m) times the linear price range. This does not resolve the remaining small LP fringes for arbitrary weighted price constraints, and none of these aggregate witnesses alone certify an actual digit profile.

### Exact replay

Seed 62011, LCG update 1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 4,500 mixed cycles m=1+rnd(5), B_j=2+rnd(5), R_j=rnd(8), ell_j=rnd(4), exhaustively enumerate integral vectors within the computed cap and test their inequalities. Compare closure feasibility and complete total set against (3), reconstruct every feasible total by binary searches, and check arbitrary-endpoint exchanges. All 4,500 systems, 880 nonempty, 286 with zero top residual, 3,255 feasible profiles, 5,813 total comparisons, 2,438 witnesses and 885 exchanges matched. Continue seed for 3,500 periodic mixed-radix raw arrays with m=1..6, B_j=2..6, 2..21 positions and multiplicities0..11; normalize explicitly and compare (1), all 12,279 coordinates matched. Independent seed 62222, 1,800 small cycles m=2..6, radices2..5, raw counts0..8, interpolate random feasible endpoints at denominator100 and floor/augment: 12,241 rounded profiles and 7,457 augmentations matched. Large-integer control with B=(2,3,7,2,5,3,2,11), R_i=(i+2)10^100+i^2+1, ell_i=10^99 at odd indices and zero otherwise, T=floor((sum L*+sum U)/2): 2,662 closure calls give a verified 101-digit carry total, no numerical loops. These are general exact state checks; the arguments prove the theorem and do not certify fixed dyadic or intrinsic integer-complexity instances.

## 20. Terminal raw-fiber rigidity and complete separated rank-two zero-chain classification (31 December 2026)

**Overlap and primary-source audit at `5848830dc0df3a41df82f106eb1964feb85e2ba4`.** Checked THEORY.md, both topical indexes, this note §§1–19, cube-first-collision-and-reflection §§1–5, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, ranked-residue-window-counting, canonical ternary digit map and canonical asymptotic proof §§17.130–135,17.138–148,18–19. §14 already proves that a separated ternary rank-two forest with two zero shifts has adjacent comparable zero vertices and no positive-projection relations. It does not exclude positive side branches at the upper zero or classify realizable outputs. The canonical fractional zero-shift reductions concern reciprocal coefficients; this note analyzes actual numerical raw unit tokens and their ordinary base-B normalization. [Altman 2016, Propositions 3.14, 3.23 and Theorem 4.9](https://arxiv.org/html/1603.06122) are the existing low-defect expansion/extraction inputs as in §2. The strict extension is a terminal-fiber theorem in the zero-only relation model and a gap-free RAW-position classification for the separated ternary rank-two two-zero stratum (final gaps are essential). No new intrinsic fixed-exponent claim.

### Last repeated raw position in the zero-only quotient

Let F be a rooted forest with nonnegative integer weights a_v, every leaf strictly positive, and Z the nonempty set of z zero vertices. Assume the **positive projection is injective on weights**: distinct lower ideals of the induced positive-weight poset F+ have distinct weighted sums. By §14(1) this is equivalent to actual collision rank d=z. Every positive ideal has a lift into F; the only possible coincidences are its zero extensions. Write H=sum a_v. For each zero vertex v let

    s_v=sum_(positive descendants u of v) a_u>0,
    s=min_(v in Z) s_v.

A zero v can be optional only if no positive descendant of v occurs in the projected ideal. Any fiber with such an option has weight <=H-s_v. Conversely take the complement in F+ of all positive descendants of a minimizing v. It is an ideal; v's positive ancestors are included and no positive descendant is included, so it has extensions both with and without v. The largest repeated raw exponent is therefore H-s (ignoring exterior shift).

All minimizing vertices v must have exactly the same set of positive descendants: their complement ideals have equal weight H-s and projection is injective. They cannot be incomparable, because positive descendant sets in different forest branches are disjoint and nonempty. Thus they form a single chain of c zero vertices. Every intervening vertex on this chain is zero and every upper member has no side subtree: a positive intermediate or any side subtree would add a strictly positive descendant mass, since all leaves are positive. So the minimizing chain is adjacent and unary except possibly at its bottom. At the unique projection of weight H-s, every other zero vertex has a positive descendant in the projected ideal (its positive descendant mass is larger than s), hence is forced included. The c minimizing vertices are optional, and their allowed choices are precisely the c+1 initial segments of their chain. Consequently:

    largest repeated raw exponent = H-s,
    its multiplicity = c+1 <= z+1.                              (1)

This is a **terminal** fiber description and does not rely on a lower bound on first-fiber multiplicity. In particular if distinct raw exponents have gaps greater than total carries T, and the canonical base-B output is all-unit, every repeated raw coefficient must be >=B: if it were between 2 and B-1 it could not send a carry and no earlier raw exponent could send it any carry over that gap. Apply this at the terminal fiber in (1). It follows that z>=B-1. At equality z=B-1 all zero vertices form a single contiguous chain unary except at its bottom. This is an exact necessary rank bound for the zero-only model under raw separation, sharp for a chain of B-1 zeros over a positive leaf of sufficiently large weight (raw constant B and one high unit token). It extends the linear-in-radix obstruction outside the positive full cube, under the explicit additional hypotheses. It is not a rank bound for arbitrary small raw gaps.

### A small-coefficient lemma with only final separation

Suppose B=3, every raw coefficient is in {0,1,2,3}, the output is all-unit, and distinct final occupied positions differ by more than 2T. Every ordinary outgoing carry count is then zero or one (induct from initial zero; 3+1<6). A coefficient 2 requires incoming one and continues the carry chain; coefficient 1 requires incoming zero and stays as a final token. A coefficient 3 starts a carry chain if incoming zero. If it had incoming one, there would be a final token at this position AND an outgoing carry that must eventually reach a later final position at distance at most T, contradicting separation. A coefficient 0 with incoming one ends a chain in a final token. Therefore the nonzero carries consist exactly of disjoint consecutive runs: each starts at a raw coefficient 3, continues through zero or more raw coefficients 2, and stops at the next coefficient 0. There are no other repeated positions. All raw coefficient-one tokens survive unchanged. Each run's terminal displacement from its start is at most T, hence the starts of distinct runs differ by MORE than T by final separation. This is an exact positional characterization of the bounded-coefficient case, not merely a parity count.

### Rank two, two zeros: unary rigidity without raw separation

Specialize to saturated numerical ternary forests with d=z=2, positive leaves and final gaps >2T. Section 14 already implies the two zeros v,w are adjacent, v the parent of w. Let S be the forest of positive side subtrees of v other than w, and G the forest of children of w. All their vertices have positive weights. G is nonempty because leaves are positive. Use the polynomial notation Q_S,Q_G for their raw unit expansions, with constant coefficient 1. Put A=supp Q_S, U=supp Q_G (each contains zero). Positive-projection injectivity ensures every local positive ideal has distinct weight; it also ensures distinct combined projected outer/side/bottom choices have distinct weights.

For each fixed outer projected ideal in which the zero chain is active, let its weight be x. The local polynomial is exactly

    X^x [1+Q_S(X)(1+Q_G(X))].

Thus raw positions x have coefficient 3, positions x+s with s in A\{0} have coefficient 2, and positions x+s+u for s in A,u in U\{0} have coefficient 1. All are distinct as projected weight choices, including across different active outer ideals; inactive outer ideals contribute singleton raw terms. The number of such active outer contexts is positive. Therefore the small-coefficient chain lemma applies. Let Xset be the set of run starts (precisely the active outer weights x); every two starts differ by >T. At the largest x_max, every x_max+s for s>0 in A MUST belong to the run started at x_max: it has coefficient 2, later starts do not exist, and earlier starts cannot reach x_max (each run uses at most T carries with starts mutually farther than T). In particular max A<=T. Then, for every x in Xset, all its translated A positions are within T of x and cannot belong to another run. The run from x_max therefore has no extra coefficient-two positions from other starts either. The chain's consecutive structure forces

    A = {0,1,...,|A|-1}.                                        (2)

If |A|>=2, choose any nonzero u in U (exists since G is nonempty). The raw coefficient-one positions x+u and x+u+1 then both survive in the normalized target, in violation of final separation. Hence A={0}; since all shifts in S are positive, S is empty. The upper zero vertex is genuinely UNARY, not just adjacent to the lower zero. This removes an entire branch class in §14 without imposing raw exponent gaps.

There is now a complete exact description *within this stratum*: let Pset be the projected weight support, and Xset the active outer weights of the unary zero chain with all its bottom positive subtrees omitted. Every raw coefficient is either 1 or 3, the latter precisely at Xset. The candidate normalizes to a separated all-unit profile iff

    (Xset+1) intersect Pset = empty,
    P_final=(Pset\Xset) union (Xset+1) has the prescribed gaps >2|Xset|.

Necessity follows from the chain lemma (all runs have length one, since no coefficient-two positions remain). Sufficiency follows by carrying each triple once into an unoccupied raw position; translated starts are distinct, so no additional carries occur. Its exact final digit count and carry count are

    k=|J(F+)| <=2^(r-2),       T=|Xset|.

Largest projected total H is a singleton because positive leaves force the whole ideal at the maximum; the shift of a triple cannot collide with or exceed H in the accepted profiles. This is not a claim that r is their minimal complexity intercept.

For B>=4 there is in fact NO all-unit forest with d=z=2 and positive leaves, even without a separation promise. If B>=5, every raw coefficient <=4 so no first carry is possible. If B=4 and zeros comparable, optional zero choices form a chain and all coefficients <=3, again no first carry. If they are incomparable, choose a positive projected ideal that includes all positive ancestors of one zero and a positive descendant of the other (plus its positive ancestors), but no descendant of the first. Forest branches are disjoint, so this is possible. The first zero is optional and the other forced, giving a raw coefficient exactly 2. All raw coefficients <=4, so outgoing carries <=1 by induction. Such a coefficient becomes digit 2 or 3, contradicting all-unit normalization. This gives the complete exclusion of rank-two zero-only forests in every base B>=4.

### Intrinsic consequences and represented-family dimension

For ternary saturated extraction, §2 gives the literal-one construction with cost 3H+r (plus 3 times exterior shift when present). If the lower zero has exactly one positive child of shift a and child-subtree product P(3), the local value is 3+3^a P(3). The accepted profile condition forces a>=2, since a=1 would put a singleton at the carry destination. The identity

    3+3^a P(3) = 3(1+3^(a-1) P(3))

then saves TWO ones in that subtree: original cost 3a+3+cost(P), replacement 3a+1+cost(P). The same value can be inserted back into the full expression, hence the saturated witness of offset r is not minimal. A rank-two two-zero optimal witness in the stated separated model must therefore have upper zero unary and lower zero with at least TWO positive children. This is a necessary structural obstruction to intrinsic optimality. It does not prove sufficiency for multiple lower children or exclude unrelated lower-degree templates.

For each fixed admissible unary-chain shape, the normalized represented profiles (without asserting optimality) have exact dimension r-2 in a height box: choose all positive shifts from a generic open simplex patch where every nonzero difference of projected ideal sums is bounded away from zero after scaling by H. Such a patch exists by avoiding finitely many proper hyperplanes; for large height the raw gaps exceed any fixed separation threshold, so every triple carries once into a vacant position and final positions stay separated. There are Theta(H^(r-2)) integral positive weight tuples of total <=H in this patch. Each resulting digit support reconstructs a raw projected support from finitely many choices of which digits to subtract one from, and then reconstructs every positive shift as a difference of two projected path-ideal weights. The number of tuples realizing a given output is therefore bounded in terms of the fixed shape. Conversely the r-2 positive integer weights bound the number of profiles by O(H^(r-2)). At fixed exact height R the same simplex argument gives Theta(R^(r-3)) for all sufficiently large R (for r=3 this says one profile per height). This census concerns representability, not intrinsic optimality, and does not duplicate §9's exact-intercept antichain census.

**Exact controls.** Seed 63001, LCG s=1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 30,000 forests r=3..10 with parent(i)=rnd(i+1)-1, weight rnd(11) at nonleaves or 1+rnd(10) at leaves; skip absent zero sets and noninjective positive projections. Add 400 generated contiguous zero chains of lengths1..5 with 1..4 positive terminal children, superincreasing weights 50*2^j, and when z=2 and at least two children also generate a side branch at the upper zero. For each retained fixture explicitly enumerate all ideal labels and compare highest repeated raw position and multiplicity against (1), normalize in bases3..7, check the raw-gap necessary rank and chain condition, the B>=4 rank-two exclusion, and the exact separated ternary two-zero criterion. All 1,492 injective-projection terminal profiles, 581 all-unit radix outputs and 568 raw-separated checks matched. All 104 separated ternary rank-two two-zero cases passed unary rigidity and the exact profile formula. These are general structural controls, not intrinsic endpoint certifications; the preceding proofs supply the exact assertions.

## 21. One-zero rank-two exclusion by oriented collision contexts (31 December 2026)

**Cross-lane overlap and primary-source audit at `25f3229e0489a0d051b1bf84f9415e969e66389b`.** Checked the 20 project chats (19 ordinary, one Work, zero supported direct sends), THEORY.md, both topical indexes, this note §§8–10,14–20, sparse-digit-chambers-and-cube-rigidity, cube-first-collision-and-reflection, canonical asymptotic proof §§17.130–132,17.138–148,18–19, canonical digit map and gate §§23–28. Canonical §17.131(3) already gives the exact translated pair-context count on a positive rank-one quotient; §14 here classifies the first raw collision in rank two and allows one zero; §20 gives a complete classification when there are two zeros but not one. The new result is an exact orientation count for optional-zero pair contexts and the exclusion of ALL one-zero actual rank-two ternary forests under final separation alone. This uses the ordinary carry-chain and forest-context synthesis, not the earlier fractional reciprocal-coefficient zero-shift classification. [Altman's low-defect tree expansion](https://arxiv.org/html/1603.06122) supplies the intrinsic upstream model as in §2. The result below is independently proved in that unit-token model.

### Exact orientation and counts

Let F be a rooted forest of nonnegative integer weights, positive at every leaf, with exactly one zero vertex v. Assume actual raw collision rank d=2 in the sense of §8. Delete v, retaining the induced positive ancestor poset F+. By §14(1) its positive collision span has rank one. Fix a primitive actual relation z=1_(T_+)-1_(T_-), the difference of distinct projected ideals. Both sign sets T_+,T_- are nonempty by positivity, mutually incomparable across signs by ideal closure. Every positive weight fiber has size either one or two; in a double fiber the difference is exactly z up to sign. Put T=T_+ union T_-, L=proper ancestors of T outside T, H=proper descendants outside T and W=F+\(T union L union H). The existing canonical §17.131(3) gives all double fibers bijectively by

    I_+(J)=L union J union T_+,
    I_-(J)=L union J union T_-,
    J in J(W).

Let A be the positive ancestors of v and D its positive descendants. A positive ideal I has two lifts (v optional) iff A subset I and I intersect D=empty; otherwise precisely one lift. Indeed including a descendant forces v, while omission of a required ancestor prohibits v. These conditions also describe the optional interval [A,F+\D].

For sign sigma, put F_sigma=L union T_sigma. Its orientation can have an optional zero iff

    A subset F_sigma union W,   D intersect F_sigma=empty.       (1)

If (1) holds, the actual optional contexts are EXACTLY all J in J(W) containing A intersect W and avoiding D intersect W. These outside restrictions are the SAME for both orientations. Because A is a lower ideal and D an upper ideal in F+, the optional context count (when allowed) is exactly |J(W\(A union D))|. Thus there are no incompatible outside contexts in which the optional orientation switches: if both signs can ever be optional, then BOTH are optional in every such context and some raw multiplicity is four. If exactly one sign can be optional, all the doubled-to-triple fibers share that orientation. These counts of induced forest ideals are computable by the usual linear-size ideal-count product without enumerating exponent sums.

Write M_+=|J(F+)|, P2=|J(W)|, O=|J(F+\(A union D))|, and P3 for the number of double fibers with exactly one optional orientation. If both-orientation optional cases are excluded, the full raw multiplicity histogram is

    n_3=P3,
    n_2=P2+O-2 P3,
    n_1=M_+-2 P2-O+P3,                                          (2)

where P3 is zero if neither sign allowed, and otherwise |J(W\(A union D))|. Indeed nonoptional double fibers contribute n2, and optional singleton projections contribute n2; the other singleton projections contribute n1. Raw total is M=M_++O. This is an exact structural count, independent of numerical carries.

### Exclude all separated one-zero rank-two witnesses

Suppose the raw terms normalize in ternary to an all-unit target whose distinct occupied positions differ by MORE than the total number T_c of carries. (This is weaker than the >2 T_c promise used in §20's full two-zero classification.) Every raw coefficient is at most four, as it is a positive projected singleton/double with at most two lifts each. All outgoing carry counts are <=1 by induction. A raw coefficient four with incoming one would give digit two; with incoming zero it would give both a surviving token and an outgoing carry eventually reaching a later occupied position within T_c. Both contradict the hypothesis. Thus no four can occur and (2) applies. Exactly the same reasoning excludes a coefficient-three position with incoming one. Coefficient two now requires incoming one, coefficient one requires incoming zero, and zero ends a carry run if incoming one. Consequently every carry run starts at a distinct raw coefficient three, continues through zero or more raw coefficient-two positions and ends at the next raw coefficient zero (§20's bounded-coefficient lemma, now with just >T_c separation for these local statements). At least one triple is required, since the zero coordinate creates a repetition and no coefficient two starts a carry. Thus P3>0 and exactly ONE orientation is optional. Orient z so this is the plus orientation.

If the other orientation fails (1), then one of the following must hold:
* Ancestor type: A intersects T_+;
* Descendant type: D intersects T_-.

Indeed the only difference between F_+ and F_- is the exchanged sign sets; the outside conditions are identical. Plus feasibility excludes A intersect T_- and D intersect T_+. The two displayed alternatives are mutually exclusive: every ancestor in A precedes every descendant in D, while sign sets T_+,T_- are incomparable across signs. In ancestor type D is disjoint from T entirely; in descendant type A is disjoint from T entirely. Let u=sum_(i in T_+) a_i=sum_(i in T_-) a_i>0.

**Descendant type is impossible.** Choose the earliest triple, with projected pair I_+,I_- at weight x. Their intersection I_c is an ideal of weight x-u. It has all required ancestors (A disjoint T) and no positive descendant (it is contained in the optional I_+). Also it is a *singleton* projected fiber: its coordinates on T are all zero so neither adding z nor subtracting z yields a binary vector; no other nonzero collision difference is possible in rank one. Thus I_c gives raw coefficient two at x-u, earlier than EVERY triple. It cannot begin a carry run, contradiction.

**Ancestor type is impossible.** Choose the latest triple, at x with optional projected ideal I_+ and nonoptional I_-. Their union I_u is an ideal of weight x+u. It still contains A and avoids D (D disjoint T); its projection is singleton because all T coordinates are one, so it yields raw coefficient two. Since x is the latest triple, this coefficient-two position must belong to the run starting at x: any earlier run would have to encounter and continue through the triple at x, which is forbidden, and no later run can start. Hence u<=T_c.

Choose a positive child d of the zero vertex v; such a child exists since v is the only zero and all leaves are positive. Neither I_+ nor I_u contains d; all its positive ancestors A are included in both. Therefore I_+ union {d} and I_u union {d} are projected ideals, at weights x+a_d and x+u+a_d. In both the zero is forced. Each is a singleton: the second contains all of T, and the only potential alternative for the first is I_- union {d}, impossible because I_- omits a required ancestor in A intersect T_+. (The child d is outside T.) Both raw coefficients are consequently one, and both survive unchanged under all-unit normalization. Their difference u<=T_c contradicts final separation. This completes the exclusion without assuming any raw exponent gaps.

### Consequences for separated saturated forests

A positive-leaf ternary unit-output forest with exactly one zero shift and final gaps >T_c must either have no such witness or have **actual collision rank at least three**: rank one is excluded by §8, rank two by the theorem above, and rank zero cannot contain a zero vertex. In particular for the final-gap promise >2T_c of §20, the entire zero-containing rank-two stratum consists exclusively of the unary upper zero and adjacent lower zero classified there (two zero shifts, no positive-projection collisions). Three or more zeros exceed rank two immediately. The lower zero must have at least two positive children if the witness is intrinsically optimal, by §20's two-one saving when it has only one child. This closes the missing one-zero case in the full rank-two forest classification; it does not classify positive rank-two branching forests or certify optimality of the remaining two-zero witnesses. The ordinary/stable intrinsic implications remain restricted to the saturated extraction and lower-degree caveats in §§2,8,20.

The count formula (2) also gives a useful positional consistency check on nonseparated profiles: if none of the pair orientations is optional simultaneously, for a separated unit target the carry run count would be P3 and T_c=n2+n3=P2+O-P3, hence k=M_+-2P2-O+2P3. The theorem establishes that no actual one-zero rank-two positive-leaf forest realizes that separated count. Raw counts alone, including the full histogram, are therefore not sufficient; orientation and position matter.

**Exact replay.** Seed 63501, LCG state update 1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 40,000 forests r=3..9, parent(i)=rnd(i+1)-1, choose one random nonleaf as the zero, and assign all other weights 1..12. Also for 1<=a,b<=10 test parents (-1,-1,0,2) with weights (a,a,0,b) and (a,b,0,b). For each retain exactly one zero at nonleaf and require projected collision rank one (all repeated pairs same mixed-sign difference up to sign, no larger fibers). Explicitly enumerate positive ideals and their lifts, compare pair/optional counts to the three induced-forest counts and orientation condition (1). All 7,278 retained rank-two fixtures matched; 827 had both valid orientations, 459 ancestor-type, 3,735 descendant-type, 2,257 neither. All 6,451 single/no-orientation histograms matched (2). Normalize explicitly in ternary; 13 outputs were all-unit, NONE had final separation >T_c. For example parents (-1,-1,0,2), weights (1,1,0,11), gives occupied positions 0,3,12,13 and two carries, illustrating why the separation assumption cannot simply be dropped. The exact proofs, not the finite scan, establish the exclusion. No fixed-target or ordinary dyadic certificate modified.

## 22. Linear terminal-fiber rank and a doubled logarithmic radix barrier (31 December 2026)

**Overlap and primary-source audit at `10277f145ae53b8a0fd94b29b1d0a7276dba41fd`.** Checked THEORY.md, both topical indexes, this note §§8–14,20–21, cube-first-collision-and-reflection, gate §§16–28, canonical asymptotic proof §§17.130–132,17.138–148,18–19, weighted normal form, general-tree-state-and-feasibility and structural-divisibility-and-reconstruction. Section 14 proves first-fiber primitive rank and the active-zero count; §20 proves the terminal repeated chain when the positive quotient is injective (d=z); §11 proves strong rank for positive antichains. Their exact conclusions do not cover a last raw fiber with simultaneous positive-projection collisions and zero vertices. [Melo–Winter, Intersection patterns of linear subspaces with the hypercube (2019)](https://arxiv.org/abs/1712.01763) is the classical full-cube affine section bound underlying the old logarithmic barrier of §8; [Stanley, Two poset polytopes (1986)](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf) is the order-ideal geometry; [Altman 2016](https://arxiv.org/abs/1603.06122) is the canonical low-defect extraction source. This is a strict extension in the rooted unit-token forest model, not a claim about an arbitrary declared scalar cost or non-forest poset.

### Terminal-fiber bound with arbitrary zero and positive collision rank

Let F be a rooted forest with nonnegative integral shifts, strictly positive at every leaf, raw terms indexed by lower ideals. Let z be the number of zero vertices Z, F+ the positive induced forest, d the actual rational collision rank, and d_+ the projected rank, so d=z+d_+ exactly by §14(1). Assume a nontrivial raw collision, let t be the LARGEST repeated raw exponent, and H the sum of all weights. For a zero vertex v write s_v for the total shift in its positive descendant subtree; s_v>0. Ignoring the exterior shift, the ideal of all positive vertices outside those descendants has weight H-s_v and permits v to be optional. It has at least two lifts, even when other positive ideals have the same weight. Therefore t>=H-s_v for every zero vertex.

Consider a positive projection I at t. If a zero vertex lacks an included positive descendant, its full positive descendant set is contained in F+\I, so s_v<=H-t; combined with the preceding inequality it follows s_v=H-t and its positive descendant set equals F+\I. All its positive ancestors are then included, so it is optional. Every other zero vertex is forced included by a positive descendant. Thus the optional zero set for I consists EXACTLY of zero vertices with the same nonempty positive descendant set F+\I. Such vertices are comparable in a rooted forest (incomparable subtrees would have disjoint nonempty positive descendants). They form an adjacent chain unary above its bottom, since positive intermediate or side subtree mass would make descendant sums unequal. All allowed zero extensions of I are precisely the c_I+1 initial segments of that chain, where c_I is the number of its optional zeros (zero if none).

Let m be the number of distinct positive projections at t and c=sum_I c_I<=z; different projections cannot use the same optional zero. The exact last raw multiplicity is

    n_t=sum_I (1+c_I)=m+c.                                       (1)

If m>=2, then t is the last repeated positive projection weight as well (any later positive repetition lifts to a raw repetition). Complement the positive ideals to filters and order F+ oppositely; their weights are at the *first* repeated complementary weight. Thus §14's first-fiber primitive-minor proof applies: the m-1 projected difference rows generate a primitive lattice of rank m-1. For m=1 use rank zero. Consequently

    d>=z+m-1,      n_t=m+c<=m+z<=d+1.                            (2)

No gap or digit-cap hypothesis is required here. This is stronger than the global binary-fiber bound 2^d for the last raw collision, even though the first raw fiber may have exponentially many zero extensions.

**Equality structure.** If n_t=d+1 then c=z and d_+=m-1. Every zero is optional at a terminal projection, all zero vertices have the same positive descendant MASS H-t, and are partitioned into disjoint comparable unary chains of identical positive descendant SET. Distinct such chains are incomparable. The primitive sublattice generated by the zero coordinate axes and the terminal projected differences has full rank d in the actual collision span. By primitivity, it contains every integer row in that rational span, so is exactly the actual collision lattice. In particular the full actual collision lattice is saturated in Z^r and its rank remains d modulo EVERY prime. This is a new arithmetic-lattice certificate at the terminal equality boundary.

The raw bound is sharp for every z>=0,m>=1 with z+m>=2: take m disjoint positive leaves of equal shift u, placing any total of z zero vertices in unary chains above those leaves. The positive quotient is the m-root equal-shift antichain; its rank is m-1, including m=1. At the last repeated position (m-1)u the m projections omit exactly one leaf, allowing all initial segments of its own zero chain. Their multiplicity is m+z=d+1 (for m=1, z>0 this is the constant position). This demonstrates sharpness of (2), not all-unit realizability for arbitrary m,z.

The rooted-forest qualification is essential. In a general poset with two incomparable zero elements both below one positive element of shift a, the raw polynomial is 4+X^a, collision rank two and last repeated coefficient four, violating n_t<=d+1. In base four it even normalizes to two separated unit digits when a is large. Such a poset is not the ancestor poset of a rooted forest.

### Gap-free strengthened radix rank barrier

Normalize any such raw forest in integer radix B>=3 to digits only 0 or 1, with at least one repeated raw position. Section 8 already gives every raw multiplicity <=2^d. Put

    C_d=floor((2^d-1)/(B-1)).

Starting at zero, every ordinary outgoing carry count is <=C_d. Indeed 2^d<=(B-1)(C_d+1), so for incoming <=C_d the next count is at most floor((2^d+C_d)/B)<=C_d. At the last raw repeated position the incoming carry can be no larger than C_d. Its combined mass is at least two and must give remainder zero or one in radix B, hence must be at least B. By (2) we obtain the **gap-free necessary rank inequality**

    B <= d+1+floor((2^d-1)/(B-1)),
    equivalently if B>d+1:
    2^d >= (B-d-1)(B-1)+1.                                     (3)

Unlike the first-fiber positive-antichain barrier, (3) handles arbitrary branching and zero shifts (positive leaves). It needs no final or raw separation. For B tending to infinity this gives d>=2 log_2 B-o(1): if d>=3 log_2 B the conclusion is immediate; otherwise the right side in (3) is B^2-O(B log B), and taking logarithms gives the assertion. Thus the general gap-free logarithmic rank lower bound of §8, ceil(log_2 B), is asymptotically DOUBLED for this forest model. This is not yet a gap-free linear-in-B lower bound for every zero-containing forest.

If different raw exponents have gap greater than total carries T, no earlier raw position can send a carry to the last repeat. Its multiplicity itself must be >=B, so the sharper linear bound d>=B-1 follows directly from (2), including all zero shifts. At equality d=B-1 the primitive terminal lattice and chains above are forced. Thus the linear obstruction of §20 (zero-only rank) extends to arbitrary projected rank under raw separation.

### Low-rank exact improvements without separation

We can sharpen (3) in two small radices. For any forest with a collision and all-unit normalized digits, actual rank two is impossible in B>=4, and rank three is impossible in B>=5 (positive leaves). The steps use the exact first- and last-fiber structure, not a numerical search.

For B=4,d=2, (3) permits only n_t=3 with incoming one. At the FIRST repetition there is no incoming carry, so raw multiplicity must be >=4. Section 14 gives first multiplicity <= d-z+2^z; for z=0 or1 this is at most three. Therefore z=2,d_+=0. The terminal equality n_t=d+1 forces all zeros in a single unary comparable chain, so every raw projected fiber has at most three zero extensions. No first carry can occur, contradiction. For B>=5,d=2 the cube bound already prohibits a first carry.

For d=3,B>=6, C_d<=1 and (2) immediately forbids a last repeated coefficient (its combined mass is at most five). It remains to exclude B=5,d=3. Then C_d=1 and terminal n_t=4,d+1. First multiplicity >=5 forces z>=2 by §14. If z=3, terminal equality gives a unary comparable chain of all three zeros, so every raw coefficient<=4, prohibiting a first carry. If z=2, positive rank is one. At the first repeated position §14 gives m<=2,h<=2 and n<=m-1+2^h<=5. Equality requires two positive projections, one with both zeros optional and incomparable (four lifts) and the other singleton. At the terminal equality n_t=4, the two incomparable zeros must each be optional at DIFFERENT positive projections, whose complements are precisely their respective nonempty positive descendant sets D_1,D_2 of equal mass. Therefore the one-dimensional positive collision span is generated by 1_(D_1)-1_(D_2) (these sets are disjoint in a forest). The first positive projection with BOTH zeros optional contains neither D_1 nor D_2. It cannot differ from any other ideal by either sign of that generator: one sign would require negative coordinates on an absent block. In a binary rank-one collision exactly those two signs are the only possible nonzero differences. This contradicts the first projected double fiber. Thus rank three is impossible already for B=5. Combined with the lower ranks, in particular d>=B-1 in all bases B=3,4,5, irrespective of raw/final gaps. No analogous full linear claim for B>=6 is made.

For intrinsic ordinary/stable ternary complexity, this is a structural statement for the unit-token forest after the §2 saturated extraction, not a new general lower bound on C(n) for arbitrary templates. For general declared mixed-radix or weighted menus the argument applies to any supplied constant-radix unit-token forest with the stated weight/leaf conditions, independent of the declared prices; nonunit coefficients require a separate normalization proof.

**Exact controls.** Seed 64001, LCG update 1664525s+1013904223 mod 2^32, rnd(n)=(s>>>8) mod n. Generate 12,000 forests r=2..9, parent(i)=rnd(i+1)-1, shifts rnd(8) at nonleaves and 1+rnd(8) at leaves. Add 23 sharp terminal families m=1..4,z=0..5,m+z>=2, equal positive shift20, z zeros distributed in unary chains. Enumerate all ideals and their projected fibers; compare last multiplicity to (1)–(2), total/projected rank decomposition, and modular ranks at equality (p=2,3,5,7,11). With r<=9 the rational rank is certified by a modulus 1000003 larger than the Hadamard upper bound on absolute nonzero minors for these {-1,0,1} difference rows. All 12,023 forests, 9,302 repeated profiles, 2,069 equality cases and 10,345 modular rank checks matched, including all 23 sharp families. Normalize the repeated fixtures explicitly in B=3..10; 74,416 radix cases included 61 all-unit outputs and 12 raw-separated ones, all satisfying (3), the stated low-rank exclusions, and the linear bound in their raw-separated regime. Finite checks supplement the terminal-fiber and invariant carry-cap proofs; no fixed exponent computation.

## 23. Exact bounded-residue carry state by nested modular intervals (31 December 2026)

**Overlap and literature audit at `b9d5a17d1db49b8e82e1226156a1fb9027ae90cc`.** Checked THEORY.md, both topical indexes, this note §§16–22, gate §§17,23–28, general-tree-state-and-feasibility, structural-divisibility-and-reconstruction, canonical digit map and weighted normal-form. Section 18 solves exact prescribed aggregate D and least closure with D>=0; §19 characterizes the total slice with only lower carry bounds and D>=0, but not bounded or individually unknown digit counts. The following gives an exact binary-polynomial projected decision/count/witness for ARBITRARY lower and upper residue digit counts, and optimizes every nonnegative linear price in that extended relaxation. The related [Woods, Presburger arithmetic, rational generating functions, and quasi-polynomials (2015)](https://arxiv.org/abs/1211.0020) gives general counting descriptions; [Verdoolaege–Woods, Counting with rational generating functions (2008)](https://arxiv.org/abs/math/0504059) addresses polynomial transformations under fixed-degree/fixed-variable hypotheses. The special nested-modulus recurrence below is a direct algorithm with variable period length and binary radices, not a general Presburger complexity theorem. Periodic mixed-radix conservation and component price bounds are inherited from §§18–19.

### Exact carry box and one-coordinate projection

In a mixed-radix cyclic aggregate system of period m, let B_j>=2 and raw counts R_j>=0, and let

    alpha_j <= Q_j <= beta_j,     l_j <= D_j <= u_j,
    D_j=R_j+Q_(j-1)-B_j Q_j,    Q_(-1)=Q_(m-1),                 (1)

where all bounds are finite integers and 0<=alpha_j<=beta_j, 0<=l_j<=u_j. For example alpha comes from residue-resolved component prices (§18), beta from the physical maximal aggregate vector U (§19), and the output bounds may come from target residue counts, height or digit separation. The decision here concerns EXACT aggregate feasibility, not unaggregated numerical equality.

Fix the initial boundary s=Q_(m-1). Starting with I_(-1)=[s,s], the set of reachable integral carry counts after each prefix is either empty or a full integer interval I_j=[a_j,b_j]. This is exact: if incoming k ranges through every integer of I_(j-1), a proposed outgoing x admits some such k iff [B_j x-R_j+l_j, B_j x-R_j+u_j] intersects I_(j-1). Therefore

    a_j=max(alpha_j, ceil((R_j+a_(j-1)-u_j)/B_j)),
    b_j=min(beta_j, floor((R_j+b_(j-1)-l_j)/B_j)).               (2)

Both sides use only integer roundings. A permitted s must have nonempty intervals at EVERY prefix and s in I_(m-1).

### Eliminate every prefix state into nested residue intervals

Set P_(-1)=1,C_(-1)=E_(-1)=0, and for j=0,...,m-1 put

    P_j=P_(j-1) B_j,
    C_j=C_(j-1)+P_(j-1)(R_j-u_j),
    E_j=E_(j-1)+P_(j-1)(R_j-l_j).
    A_0=alpha_0, Z_0=beta_0,
    A_j=max(alpha_j,ceil((R_j+A_(j-1)-u_j)/B_j))  (j>=1),
    Z_j=min(beta_j,floor((R_j+Z_(j-1)-l_j)/B_j))  (j>=1).

Using the nested ceiling identity ceil((ceil(x/P)+c)/B)=ceil((x+Pc)/(PB)) for integral x,c,P,B (P,B>0), and its floor counterpart, (2) takes the exact formal form

    a_j(s)=max(A_j,ceil((s+C_j)/P_j)),
    b_j(s)=min(Z_j,floor((s+E_j)/P_j)).                         (3)

These formulas can be evaluated even after an empty prefix; that prefix must still be checked and cannot be recovered by a later nonempty formal interval.

The prefix test a_j<=b_j is precisely four conditions:
* A_j<=Z_j (a constant failure certificate);
* s>=P_j A_j-E_j;
* s<=P_j Z_j-C_j;
* the integer interval [s+C_j,s+E_j] contains a multiple of P_j.

Since W_j=E_j-C_j>=0, the last condition is either vacuous if W_j>=P_j-1, or a SINGLE cyclic residue interval for s modulo P_j: the residues of [-E_j,-C_j] (length W_j+1). Represent it by at most two disjoint ordinary intervals in [0,P_j-1]. Closure s in I_(m-1) contributes exactly

    s>=A_(m-1), s<=Z_(m-1),
    (P_(m-1)-1)s>=C_(m-1),
    (P_(m-1)-1)s<=E_(m-1).

Including alpha_(m-1)<=s<=beta_(m-1), all nonmodular restrictions therefore intersect to a single explicit integral interval [L,U]; failure may be immediate if some A_j>Z_j or L>U. The remaining conditions are at most one cyclic interval per modulus

    P_0 divides P_1 divides ... divides P_(m-1).

The crucial exact data reduction is to this NESTED divisibility chain, not unrelated congruences or an enlarged table indexed by a numerical carry budget. When every output interval has width u_j-l_j>=B_j-1, all W_j>=P_j-1 and there are no modular restrictions: the permissible initial counts then form a literal interval. Narrower digit boxes can cause very large periodic holes.

### Exact rank/unrank in polynomial bit time

Let V_j be the union of at most two permitted intervals of residues mod P_j, or the full range when no modular restriction. Let F_j(x) count residues 0<=r<=x<P_j satisfying all restrictions through j, N_j=F_j(P_j-1). The base period P_(-1)=1 has N_(-1)=1 with its one residue allowed. For a nonnegative integer t write

    G_j(t)=floor(t/P_j) N_j + F_j(t mod P_j);
    G_j(t)=0 for t<0.

This is the exact periodic prefix count for the lower-level admissible residues up to t (inclusive); G_(-1)(t)=max(0,t+1). For each of the at most two disjoint allowed intervals [a,b] at level j, precompute G_(j-1)(a-1), G_(j-1)(b), and their difference, by the earlier-level query algorithm. Then F_j(x) sums those precomputed differences over fully included intervals, and if x lies in one allowed interval [a,b], adds the single partial term

    G_(j-1)(x)-G_(j-1)(a-1).

Since the allowed intervals are disjoint there is at most ONE query-dependent recursive evaluation at each level. Consequently a prefix query costs O(m) integer operations, and preprocessing all endpoints costs O(m^2). N_j is obtained directly by summing full-interval differences. The exact number of feasible initial values s in [L,U] is

    G_(m-1)(U)-G_(m-1)(L-1).                                    (4)

A count of zero is a complete failure certificate for (1). The same prefix function counts in any subinterval; binary search on it gives the k-th feasible initial value, including minimum and maximum, in O(m log(2+U)) further operations. Each number involved has bit length polynomial in sum log B_j and the input bound bit lengths; the product P_j is stored in binary, not expanded. This is exact counting of **distinct feasible initial carries**, NOT counting all feasible vectors, which may have multiple witnesses with the same s.

Once s is chosen, compute the actual prefix intervals (3). Backtrack from Q_(m-1)=s. Given Q_j, choose any Q_(j-1) in

    I_(j-1) intersect [B_j Q_j-R_j+l_j, B_j Q_j-R_j+u_j].

By construction the intersection is nonempty. At j=0 the predecessor interval is [s,s], so the reconstructed vector closes exactly. This yields a polynomial-bit witness for every ranked initial value. The algorithm requires neither pseudo-polynomial carry counts nor enumeration of residues across the product radix period.

**Strict large-hole example.** Take two radix-two residues, R=(0,2M), digit bounds D_0=0 and 0<=D_1<=2M, carry bounds alpha=(0,0), beta=(M,2M). Then Q_0=s/2 and D_1=2M-3s/2. Exactly the even s with 0<=s<=floor(4M/3) are feasible. The count is floor(2M/3)+1, with exponentially many missing singleton values in terms of log M. Thus the old interval-minus-terminal-hole characterization of TOTAL carries for only nonnegative D cannot serve as a one-coordinate projection theorem for arbitrary digit boxes. The current algorithm handles this without enumerating the holes.

### Simultaneous extrema and carry-price bounds

The feasible set (1) is a finite sublattice under coordinatewise min and max. In fact every constraint can be written Q_j<=f_j(Q_(j-1)) or Q_j>=g_j(Q_(j-1)) with nondecreasing integer functions f_j,g_j (plus coordinate intervals). Both min and max preserve each monotone two-coordinate inequality: for upper inequalities the coordinatewise minimum satisfies the bound at the smaller predecessor and the maximum at the larger predecessor, with the lower case reversed. This holds at the closing cyclic edge as well.

Consequently the componentwise minima of all nonempty feasible vectors are simultaneously attainable, as are their maxima. To obtain them exactly in polynomial time, ROTATE the cyclic indexing to make each chosen coordinate the initial s, and run the preceding rank/unrank algorithm for its minimum and maximum. Taking these coordinate extrema yields the least and greatest feasible vectors (finite sublattice property), so no incompatible per-coordinate optimum is asserted. Thus every linear objective with all nonnegative coefficients, including total carries and total raw excess sum(B_j-1)Q_j, has exact polynomial-bit minimum at the least vector and maximum at the greatest. Nonpositive prices reverse the roles. Fixed intermediate carry total or mixed-sign linear price feasibility is NOT solved by this extrema theorem; gaps may remain.

For all-unit normalized forest targets of height at most H_0 and minimum final gap g+1, the j residue can have at most

    u_j= max(0,1+floor((H_0-j)/(m ceil((g+1)/m)))),

where the max with zero handles residues above H_0. This is just the maximum number of arithmetic-progression positions in that residue obeying the required separation. Cross-residue spacing can only impose more restrictions. Known final positions similarly impose digit lower counts l_j. With component carry prices as alpha and physical beta, an empty box by (4) disproves that candidate. The exact least feasible aggregate carries bound the maximal digit count M-sum(B_j-1)Q_j. This is a stronger implementable screening mechanism than checking only total carries, without claiming sufficient conditions for actual digit support equality. All of these are unit-token mixed-radix statements; when embedded in the saturated ternary extraction of §2 they yield necessary intrinsic screening tests, not an unrelated integer-complexity solver.

**Exact controls.** Seed 65001, update 1664525s+1013904223 modulo 2^32, rnd(n)=(s>>>8) mod n. Generate 8,500 independent cycles with m=1+rnd(5), B_j=2+rnd(5), R_j=rnd(12), l_j=rnd(5), u_j=l_j+rnd(10), alpha_j=rnd(3), beta_j=alpha_j+rnd(7). Enumerate every integral carry vector in the full carry box, test every digit inequality and collect distinct s. Compare the exact count and every ranked s with (4), reconstruct its witness and compare extrema. All 8,500 counts matched, including 1,691 nonempty systems and 8 with multiple initial-value runs; all 2,615 ranked values and witnesses and 3,382 initial extrema matched. For binary-magnitude replay choose M=10^100 in the even-s example above: exact counting gives floor(2M/3)+1 feasible values, the largest is 2 floor(2M/3), and its witness verifies with no numerical-M loop. These checks are purely general aggregate systems and the proof gives the polynomial complexity claim.


## 24. Exact collision histograms in fixed rank by pivot-conditioned ideal moments (31 December 2026)

**Cross-lane overlap audit at `223b1255c212c205b4cb9e334dbeb2b436117d39`.** All 20 project chats were inspected (19 ordinary and one Work; zero eligible direct sends). Independently checked THEORY.md, both topical indexes, this note §§8–23, cube-first-collision-and-reflection, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, ranked-residue-window-counting, canonical ternary digit map, general-tree-state-and-feasibility, structural-divisibility-and-reconstruction, gate-count proof, and canonical asymptotic polynomial proof §17.131 (especially parts 1–3), §17.132 and §§18–19. The affine cube bound and single-pair ideal-context count are **already proved** in §17.131; §9 gives the rank-two antichain histogram; §§15–18 here give block-size-parameterized partial-component histograms and residue prices. The strict extension is an exact **collision-subspace-rank** algorithm, not a block-size algorithm, for arbitrary rooted forests, arbitrary supplied rational relation subspaces and every multiplicity and residue simultaneously. Classical background: [Stanley, Two poset polytopes (1986)](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf), [Melo–Winter, Intersection patterns of linear subspaces with the hypercube (2019)](https://arxiv.org/abs/1712.01763). The following proof is an independent combination of coordinate projection, forced ideal constraints and binomial inversion, not a claim that these elementary tools are novel.

### The exact rank-parameter theorem

Let F be a rooted forest of r vertices, J(F) its ancestor-closed ideals (binary indicators x), and w in Z^r a declared weight vector. For the arithmetic-tree application w>=0 gives raw unit-token exponents. Supply a rational linear subspace V of Q^r of dimension d with w dot V=0. Partition J(F) by x~y iff y-x belongs to V. Each class has constant weight. Define H_(s,j) to be the number of classes with exactly s labels and weight congruent to j mod m, for m>=1. All classes have size at most 2^d. There is an exact algorithm computing every H_(s,j) in

```
2^d * 2^(2^d-1) * poly(r,d,m,L)
```

bit time, where L is total binary input length (in particular polynomial in w's bit lengths and basis entries, and polynomial in numerical m). Thus rank d alone is a fixed parameter for unweighted multiplicities (m=1); for residue-resolved multiplicities the modulus is a numerical parameter. This does not require bounded vertex degree, block size, weight magnitude or total number of ideals. A general finite poset admits the same reduction to forced-ideal counting, but the polynomial counting routine below is specific to forests. The theorem does NOT discover the actual collision span from weights; if V is the span of all actual equal-weight differences as in §8, its classes are exactly the raw weight fibers. Any supplied subspace of the weight kernel gives a forced-component refinement, not necessarily all raw fibers.

**Proof, step 1: coordinate-conditioned difference catalogue.** Choose d pivot coordinates P on which projection V->Q^d is bijective. Compute the rational inverse by Gaussian elimination. Every class contains at most one ideal of each pivot assignment b in {0,1}^d. For a fixed pivot assignment b and a distinct c in {0,1}^d, there is exactly one candidate difference z with projection c-b. Discard it unless all coordinates are in {-1,0,1}. Thus at most D=2^d-1 moves need to be tested for ideals with pivot b; this is sharper than enumerating all 3^d possible pivot differences at once. All these moves have weight zero.

**Step 2: each move is a forced-bit predicate.** The predicate x+z in J(F) is evaluated on x in J(F) with pivot b. A coordinate with z_i=1 forces x_i=0, and z_i=-1 forces x_i=1. For a parent p and child i, the shifted constraint x_i+z_i<=x_p+z_p has the following exact cases.

- Both moves zero: the original ideal condition already holds.
- Both nonzero: the two shifted bits are fixed, so reject if the child shifts to 1 and the parent to 0.
- Only the parent moves: if the parent shifts to 0 force the unchanged child to 0; otherwise nothing.
- Only the child moves: if the child shifts to 1 force the unchanged parent to 1; otherwise nothing.

These are all the inequalities defining order ideals, so the predicate is a conjunction of forced bits, or impossible. Any collection of moves gives the union of those forced-bit assignments with the pivot assignment, rejecting inconsistent bits. This works for arbitrary signed weights too, because the predicate itself is purely combinatorial.

**Step 3: count simultaneous predicates on a forest.** For fixed forced bits, count ideals with weight modulo m using vectors in Z[X]/(X^m-1). At a vertex v the included branch, when v is not forced out, contributes X^(w_v mod m) times the product of child polynomials. The excluded branch contributes 1 iff no vertex in that subtree is forced in. Sum these branches and multiply over roots. Subtree forced-in flags are computed bottom-up. Coefficients count all admissible ideals with the indicated residue; inconsistent assignments give zero. Naive cyclic convolution takes O(r m^2) arithmetic operations. For m=1 the recurrence is just the ordinary ideal-count recurrence. Each coefficient has O(r) bits. This also counts the induced free ideal interval after ancestor and descendant closures, recovering the single-pair context theorem in §17.131.

**Step 4: exact moment inversion.** For each b, enumerate subsets A of its retained nonzero moves. If the joint forced assignment is consistent compute the residue-count vector C_(b,A) by step 3. Put

```
S_(k,j) = sum over b and |A|=k of C_(b,A)[j].
E_(t,j) = number of ideal labels of residue j with exactly t valid nonzero moves.
S_(k,j) = sum_(t>=k) binom(t,k) E_(t,j).
```

The last equality is double counting: each ideal with t valid moves contributes exactly binom(t,k) subsets. The triangular inverse is E_(t,j)=S_(t,j)-sum_(u>t) binom(u,t) E_(u,j), computed downward from D; equivalently signed binomial inversion. Every label in a class of size s has exactly s-1 moves to the other labels, because the pivot projection is injective. Therefore the exact histogram is

```
H_(s,j) = E_(s-1,j)/s,  1<=s<=2^d.
```

All divisions are exact. If d=0, the empty pivot/move catalogue simply counts ideals and H_(1,j) is the raw residue count. The work is bounded by 2^d pivot assignments, each with at most 2^D subsets, polynomial-time forced-constraint construction and residue DP. Intermediate moment entries use O(r+2^d) bits, since an ideal is counted at most 2^D times; rational linear algebra has polynomial bit complexity in the input. The final histogram takes O(m 2^d (r+1)) bits. This proves the stated bound.

### Direct carry and structural consequences

For actual V, the complete collision-size multiset is known even if 2^r ideal labels cannot be listed. Thus the number of distinct raw exponents is sum_(s,j) H_(s,j); raw token mass in residue j is sum_s s H_(s,j); pair-collision count is sum_(s,j) binom(s,2) H_(s,j); the maximum actual multiplicity and every attainable size follow immediately. Under the appropriate hypotheses of §§13,15,18 the same table supplies the exact component-size residues and counts: reduce s modulo the carry-price modulus, retain j as exponent residue, then apply the existing LP or local additive carry certificate. For incomplete V those bounds use the forced-component partition: the components still share individual raw weights, and further merging may strengthen the price (§16). This replaces block decomposition with a rank-conditioned whole-forest partition even when relation support extends through the entire forest. No assumption of raw separation is needed for computing H; separated terminal capacity prices still require their stated separation hypothesis. Histograms alone do not determine exact carry positions or ordinary integer complexity.

As an illustration with exponentially many labels and a single long relation, take k>=2 independent roots of weights 2^0,2^1,...,2^(k-1) and an additional root of weight 2^k-1. The first k roots give every weight in [0,2^k-1] uniquely and the shifted copy meets it only at 2^k-1. Hence d=1, one class of size two, and 2^(k+1)-2 singleton classes. The pivot algorithm handles this without enumerating 2^(k+1) labels; its general rank-d extension is distinct from the already known rank-one formula.

**Exact controls.** Exhausted every parent-before-child rooted forest encoding for r=1..4 and every weight tuple in {0,1,2}^r; added 2,200 deterministic forests on 4..9 vertices with weights in [0,23]. Retained 3,620 cases of actual rank <=3 (rank counts 598,835,1280,907), skipped 707 higher ranks by the declared test cap. For m=1,3,5, compared every output entry to exhaustive raw-weight grouping: 164,376 exact entries matched. Also checked 480 proper supplied subspaces against brute rational quotient grouping, not raw-weight grouping. All checks included zero weights. These are finite implementation controls, not the proof. Replay below uses BigInt row elimination and exact moment counts; only the brute small-weight control keys use ordinary integers. The computed basis is explicitly supplied to fast(), and is not part of the claimed FPT routine.

```javascript
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function basis(rows,n){let A=[],P=[];function norm(v,p){let g=0n;for(let a of v)g=gcd(g,a);if(g===0n)return v;v=v.map(a=>a/g);if(v[p]<0n)v=v.map(a=>-a);return v}
for(let row of rows){let v=row.map(BigInt);for(let k=0;k<P.length;k++){let p=P[k],a=A[k];if(v[p])v=norm(v.map((x,i)=>x*a[p]-a[i]*v[p]),p)}
let p=v.findIndex(x=>x!==0n);if(p<0)continue;v=norm(v,p);for(let k=0;k<P.length;k++){let a=A[k];if(a[p])A[k]=norm(a.map((x,i)=>x*v[p]-a[p]*v[i]),P[k])}P.push(p);A.push(v)}
return {A,P}}
function ideals(p){let r=p.length, ret=[];for(let x=0;x<1<<r;x++){if(p.every((v,i)=>v<0||!(x>>i&1)||(x>>v&1)))ret.push(x)}return ret}
function brute(p,w){let xs=ideals(p),G=new Map();for(let x of xs){let t=w.reduce((s,a,i)=>s+((x>>i&1)?a:0),0);if(!G.has(t))G.set(t,[]);G.get(t).push(x)}let rows=[];for(let L of G.values())for(let x of L.slice(1))rows.push(p.map((_,i)=>(x>>i&1)-(L[0]>>i&1)));return {xs,G,...basis(rows,p.length)}}
function count(p,w,req,m){let r=p.length;const ch=Array.from({length:r+1},()=>[]);p.forEach((v,i)=>ch[v<0?r:v].push(i));let zero=()=>Array(m).fill(0n);let unit=()=>{let a=zero();a[0]=1n;return a};function conv(a,b){let c=zero();for(let i=0;i<m;i++)for(let j=0;j<m;j++)c[(i+j)%m]+=a[i]*b[j];return c}
let forced=Array(r).fill(false);for(let i=r-1;i>=0;i--)forced[i]=req[i]===1||ch[i].some(j=>forced[j]);
function f(i){let out=zero();if(req[i]!==0){out=unit();for(let j of ch[i])out=conv(out,f(j));let s=((w[i]%m)+m)%m;out=out.map((_,k)=>out[(k-s+m)%m])}if(!forced[i])out[0]+=1n;return out}
let out=unit();for(let j of ch[r])out=conv(out,f(j));return out}
function fast(p,w,A,P,m){let r=p.length,d=P.length,D=1<<d, den=A.reduce((a,v,k)=>a*v[P[k]],1n);let H=Array.from({length:D+1},()=>Array(m).fill(0n)), S=Array.from({length:D},()=>Array(m).fill(0n));
function force(req,i,v){if(req[i]!==-1&&req[i]!==v)return false;req[i]=v;return true}
for(let b=0;b<D;b++){let base=Array(r).fill(-1);P.forEach((p,k)=>base[p]=b>>k&1);let moves=[];
for(let c=0;c<D;c++){if(c===b)continue;let z=Array(r).fill(0n);A.forEach((row,k)=>{let s=BigInt((c>>k&1)-(b>>k&1))*den/row[P[k]];for(let i=0;i<r;i++)z[i]+=s*row[i]});if(z.some(a=>a%den!==0n||a>den||a<-den))continue;z=z.map(a=>Number(a/den));let req=base.slice(),ok=true;for(let i=0;i<r;i++)if(z[i])ok=force(req,i,z[i]===1?0:1)&&ok;
for(let i=0;i<r;i++){let j=p[i];if(j<0)continue;let a=z[j],q=z[i];if(a&&q){if(q===1&&a===-1)ok=false}else if(a){if(a===-1)ok=force(req,i,0)&&ok}else if(q){if(q===1)ok=force(req,j,1)&&ok}}
if(ok)moves.push(req)}
function visit(i,req,k){if(i===moves.length){let v=count(p,w,req,m);for(let j=0;j<m;j++)S[k][j]+=v[j];return}visit(i+1,req,k);let next=req.slice(),ok=true;for(let j=0;j<r;j++)if(moves[i][j]!==-1)ok=force(next,j,moves[i][j])&&ok;if(ok)visit(i+1,next,k+1)}
visit(0,base,0)}
function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
let E=Array.from({length:D},()=>Array(m).fill(0n));for(let k=D-1;k>=0;k--)for(let j=0;j<m;j++){let a=S[k][j];for(let t=k+1;t<D;t++)a-=choose(t,k)*E[t][j];E[k][j]=a;if(a<0n||a%BigInt(k+1))throw Error("bad inversion");H[k+1][j]=a/BigInt(k+1)}return H}
function expected(G,d,m){let H=Array.from({length:(1<<d)+1},()=>Array(m).fill(0n));for(let [t,L] of G){H[L.length][(t%m+m)%m]++}return H}
function eq(a,b){return a.every((r,i)=>r.every((v,j)=>v===b[i][j]))}
let state=17388,rand=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
let ct=0,skip=0,rank=[0,0,0,0],partial=0,reschecks=0;
function test(p,w,partialCheck){let B=brute(p,w),d=B.P.length;if(d>3){skip++;return}ct++;rank[d]++;for(let m of [1,3,5]){let a=fast(p,w,B.A,B.P,m),e=expected(B.G,d,m);if(!eq(a,e))throw Error(JSON.stringify({p,w,m,d}));reschecks+=m*((1<<d)+1)}
if(partialCheck&&d){let A=B.A.slice(0,d-1),P=B.P.slice(0,d-1),den=A.reduce((a,v,k)=>a*v[P[k]],1n), groups=new Map();
for(let x of B.xs){let R=p.map((_,i)=>BigInt(x>>i&1)*den);A.forEach((v,k)=>{let s=BigInt(x>>P[k]&1)*den/v[P[k]];for(let i=0;i<p.length;i++)R[i]-=s*v[i]});let key=R.join(","),t=w.reduce((s,a,i)=>s+((x>>i&1)?a:0),0);if(!groups.has(key))groups.set(key,{t,L:[]});groups.get(key).L.push(x)}
let m=5,H=Array.from({length:(1<<P.length)+1},()=>Array(m).fill(0n));groups.forEach(({t,L})=>H[L.length][t%m]++);if(!eq(fast(p,w,A,P,m),H))throw Error("partial");partial++}
}
for(let n=1;n<=4;n++){function fp(p){if(p.length===n){for(let k=0;k<3**n;k++){let w=Array.from({length:n},(_,i)=>Math.floor(k/3**i)%3);test(p,w,k%11===0)}return}for(let i=-1;i<p.length;i++)fp([...p,i])}fp([])}
for(let k=0;k<2200;k++){let n=4+rand(6),p=Array.from({length:n},(_,i)=>rand(i+1)-1),w=Array.from({length:n},()=>rand(24));test(p,w,k%3===0)}
return {ct,skip,rank,partial,reschecks};
})());
```

**Open dependency.** Finding or certifying the true collision span from arbitrary binary weights is not supplied by this algorithm. Neither the residue histogram nor its total-mass moments recover the order of collision positions along the exponent axis. The algorithm can nevertheless classify every collision-size obstruction on a source-pinned symbolic relation chamber, generalizing the rank-one and rank-two cases and avoiding the independent-block approximation.


## 25. Positive rank-two forest half-mass barrier and equality classification (31 December 2026)

**Bounds synthesis and overlap audit at `7e6101f23834a724095e7ddfc5e39af056763889`.** Checked THEORY.md, both topical indexes, this note §§8–24, cube-first-collision-and-reflection, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, canonical ternary digit map, weighted normal form, gate-count theory and canonical asymptotic polynomial proof §§17.131–132,18–19. Section 9 already establishes the two/three-group classification and the exact half-mass result in the **full cube/antichain**. Section 10 treats gap-free antichains; §§20–21 classify the zero-containing rank-two separated forest, and §24 computes arbitrary fixed-rank multiplicities without classifying their extremizers. The strict extension below is a universal multiplicity inequality for **all positive posets** of actual collision rank two, plus the sharp half-mass barrier and complete equality structure in the no-double/no-quadruple stratum of arbitrary forests. The two/three-group reduction is reused, not a new cube-section theorem. Primary mathematical background: [Melo–Winter (2019)](https://arxiv.org/abs/1712.01763) for affine cube sections and [Stanley (1986)](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf) for order ideals. Neither reference is asserted to contain the following positive-poset inequality.

### A sharp histogram inequality

Let P be any finite poset with strictly positive integer weights w. Let J(P) be its ideals and V be the rational span of actual equal-weight differences of their binary indicators. Assume dim V=2. Write N_s for the number of weight fibers of cardinality s (1<=s<=4 by §8). Then

```
N_1 >= N_3 + 2 N_4.                                      (1)
```

In particular if every nontrivial fiber has size three (N_2=N_4=0), raw mass M=N_1+3N_3 satisfies 4N_3<=M. If these fibers are normalized to one distinct unit ternary digit each, the final support satisfies

```
k = N_1+N_3 = M-2N_3 >= M/2.                             (2)
```

This is a bound on the supplied unit-token order-ideal model, not an unrestricted bound on intrinsic integer complexity.

**Proof of (1).** If there is no fiber with >=3 elements, the assertion is immediate. Otherwise select any three distinct indicators x,y,z in such a fiber. Their differences are independent by the binary line bound, so they span V. Let D be their varying coordinates. All vectors of V are supported in D, hence all members of every actual fiber agree outside D. Split by the fixed outside indicator K; every fiber lies entirely within one such context.

After coordinate complements and a permutation of x,y,z, the active coordinates split into the two- or three-group form of §9: in three groups A,B,C, V has coefficient patterns (-1,-1),(1,0),(0,1), respectively. Any nonzero move changes exactly two entire groups between their two complementary special assignments, transferring a high bit between groups. When fewer than three groups are special, a class has at most two labels. If all three are special there are just eight binary configurations, with potential fibers the layers of high-bit count 0,1,2,3 of sizes 1,3,3,1. Restricting to the actual ideal lattice can delete labels but cannot enlarge or merge these potential fibers (every actual equal-weight difference belongs to V). Thus for a fixed K there are at most two triple fibers and no four.

In the two-group form the two independent directions have disjoint supports. Potential nontrivial classes are products of the two-choice special patterns in the two groups. A class of size >=3 is necessarily the unique four-corner potential class where both groups are special; after restriction to ideals it can have three or four labels, and no other large fiber exists for that K.

Now if a context K has any triple or quadruple fiber, take three distinct members. Their differences span V, so every coordinate of D varies among them (otherwise it would be identically zero on V). Their intersection I_- and union I_+ are actual ideals, have the same outside indicator K, and have, respectively, all zeros and all ones on D. Each has a singleton weight fiber: every move in V is supported on D, so any move from I_- to another binary indicator is nonnegative on every coordinate. Strict positivity of w and w dot V=0 force that move to be zero. Likewise moves from I_+ are nonpositive, hence zero. These two singleton fibers are distinct because D is nonempty and positive. They lie in the same context as the large fiber. In the three-group case two singletons pay for up to two triples; in the two-group case they pay for at most one triple or one quadruple at price two. Contexts without large fibers require no payment. Summing gives (1). No gap or forest hypothesis was used.

### Equality in the pure triple stratum

Assume N_2=N_4=0 and rank two (so N_3>0). Equality N_1=N_3 holds **if and only if** D consists of three isolated elements of P with a common weight u>0, and the actual collision span is precisely their zero-sum plane. The latter condition is already guaranteed by rank two once three isolated equal-weight elements exist. Here isolated means incomparable with every other element, including all elements outside D. Thus in a rooted forest they are three isolated roots, not merely three equal-weight children of a common parent.

To prove necessity, each nonempty context has no doubles or quadruples, so if it has no triple, it contributes a positive singleton surplus. In any context containing triples, the per-context inequality of (1) has equality only if there are exactly two triples and exactly two singleton fibers, i.e. eight labels. This forces the three-group form. Every nonempty context must therefore consist of six special layer configurations of high-bit counts one/two, along with the all-zero and all-one configurations on D.

Fix such a context. Because both extremal indicators on D are legal with exterior K, every ideal of the induced poset on D extends with this exterior (the original interval property of §15). In the six layer configurations, any pair of distinct groups realizes every combination of high/low bits. Even undoing the coordinate complements, any two vertices from different groups can occur in either containment orientation, so they must be incomparable. The induced poset on D is a disjoint union of its three group posets. Consequently its number of ideals is the product of their ideal counts. This product is eight; each factor is at least two, forcing each factor to be exactly two. Any finite poset on q elements has at least q+1 ideals by prefixes of a linear extension. Each group is therefore a singleton. Its three weights are equal, since the original three signed singleton increments must agree and positivity forces their signs to agree.

Finally, take the exterior context of the empty ideal and that of the full ideal. Equality implies all eight active assignments are legal in each. If an exterior vertex were below an active element, the empty exterior context could not include all D; if an exterior vertex were above an active element, the full exterior context could not exclude all D. Thus D has no order relations with the exterior, proving isolation. Conversely, three isolated equal-weight elements produce the binomial multiplicities 1,3,3,1 over every ideal of the remaining poset. Rank two ensures no different exterior contexts can collide, so N_1=N_3=2|J(P\D)| and equality holds.

**Separated ternary consequence.** For a positive unit-token forest of rank two, assume raw distinct exponents and final unit-digit exponents each have successive gaps >T, where T is the total number of elementary ternary carries, and there is a collision. The carry clusters cannot mix under this raw-gap hypothesis (§15): each carry advances by one and there are only T of them. Raw multiplicities at most four must therefore be pure powers of three: a two gives digit two, a four gives adjacent unit digits (excluded by final gap >T since T>=1). Thus N_2=N_4=0 and every triple shifts to the next exponent, giving (2). The sharp equality configuration is exactly three isolated equal-weight roots plus a collision-injective exterior whose shifts satisfy the given separation. This extends §9's half-cube result from arbitrary antichains to arbitrary positive forests, now in terms of raw ideal mass rather than 2^r. In the saturated low-defect extraction it restricts how much support a rank-two positive template can lose; it makes no claim that every normalized integer has such a template. For other declared weight/price menus the result holds only for the supplied positive unit-token model.

The equality classification is strictly narrower than the no-double structure: for example two disjoint length-two chains, with root weights a,b and child weights b,a respectively, give raw polynomial (1+X^a+X^(a+b))(1+X^b+X^(a+b)). For example choose a=100,b=307, where the only repeated position is a+b, occurring three times. Its actual rank is two (the two independent swaps at weight a+b), raw mass nine and final unit support seven, with gaps >1, strictly above M/2. This example also shows why a full antichain classification cannot simply be applied to branching or chained forests.

**Exact controls.** Exhausted parent-before-child forests of r=1..5 with weights in {1,2,3}; added 8,000 deterministic forests of 3..9 vertices with weights in [1,60] and 100 additional isolated-triple and chain fixtures. Of 39,387 tests, 8,070 had actual rank two, 2,497 contained triple fibers, 160 contained quadruple fibers (categories may overlap), 608 had triples and no double/quadruple. All rank-two histograms satisfied (1); all 89 equality cases in the pure triple stratum had exactly the stated isolated triple, and every isolated triple in that stratum gave equality. The additional 103 raw-gap controls gave distinct shifted final positions and support >=M/2. For r<=9 the modulus 1000003 exceeds the Hadamard bound for all nonzero {-1,0,1} minors, so the rank calculation is exact. The code below replays the finite controls; the independent proof above establishes the general claims.

```javascript
console.log((()=>{
let s=9176101;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
function rank(rows,n){let a=[], piv=[],p=1000003;for(let x of rows){let v=x.map(t=>(t+p)%p);for(let i=0;i<a.length;i++){let k=piv[i],u=v[k],c=a[i][k];if(!u)continue;v=v.map((t,j)=>(t*c-u*a[i][j]+p*p)%p)}let k=v.findIndex(t=>t!==0);if(k>=0){piv.push(k);a.push(v)}}return a.length}
let checked=0, r2=0,triple=0,four=0,nodouble=0,equality=0,sep=0;
function test(p,w){let n=w.length, g=new Map(),M=0;for(let x=0;x<1<<n;x++){if(!p.every((v,i)=>v<0||!(x>>i&1)||x>>v&1))continue;M++;let t=w.reduce((v,a,i)=>v+(x>>i&1)*a,0);if(!g.has(t))g.set(t,[]);g.get(t).push(x)}
let rows=[];for(let a of g.values())for(let b of a.slice(1))rows.push(w.map((_,i)=>(b>>i&1)-(a[0]>>i&1)));checked++;if(rank(rows,n)!==2)return;r2++;let N=[0,0,0,0,0],D=0;for(let a of g.values()){N[a.length]++;if(a.length>=3)for(let b of a)D|=b^a[0]}if(N[3])triple++;if(N[4])four++;if(N[1]<N[3]+2*N[4])throw Error("bound");if(N[2]||N[4]||!N[3])return;nodouble++;let active=w.map((_,i)=>i).filter(i=>D>>i&1),isolated=active.length===3&&active.every(i=>p[i]===-1&&!p.includes(i)&&w[i]===w[active[0]]);
if((N[1]===N[3])!==isolated)throw Error("equality "+JSON.stringify({p,w,N,active}));if(isolated)equality++;
let t=N[3],positions=[...g.keys()].sort((a,b)=>a-b),gap=positions.every((v,i)=>i===0||v-positions[i-1]>t);if(gap){let ds=positions.map(x=>g.get(x).length===3?x+1:x);if(new Set(ds).size!==ds.length||ds.length<M/2)throw Error("separation");sep++}}
for(let n=1;n<=5;n++){function rec(p){if(p.length===n){for(let i=0;i<3**n;i++)test(p,Array.from({length:n},(_,j)=>1+Math.floor(i/3**j)%3));return}for(let j=-1;j<p.length;j++)rec([...p,j])}rec([])}
for(let k=0;k<8000;k++){let n=3+rnd(7),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=Array.from({length:n},()=>1+rnd(60));test(p,w)}
for(let k=0;k<50;k++){let n=3+rnd(6),p=[-1,-1,-1],w=[100,100,100];for(let i=3;i<n;i++){let u=rnd(i-2)-1;p.push(u<0?-1:u+3);w.push(1000*2**(i-3))}test(p,w);test([-1,-1,0,1],[100,200,200,100])}
return {checked,r2,triple,four,nodouble,equality,sep}
})());
```


## 26. Three-quarter fiber rigidity: one exceptional block and the global multiplicity spectrum (31 December 2026)

**Literature and overlap audit at `80778e7188c11a50c695d2ac84f3d5a81fe77d2b`.** Checked THEORY.md, both topical indexes, this note §§8–25, cube-first-collision-and-reflection, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, canonical digit map, weighted normal form, gate-count theory, general-tree-state-and-feasibility, and canonical asymptotic polynomial proof §§17.131–133,18–19. The three-quarter cap itself and full-fiber block rigidity are already in §17.132; §17.133 embeds order constraints by slack coordinates and imports the general large-cardinality spectrum. Section 25 treats actual rank two and the positive histogram inequality. The strict extension below concerns **attainment of the SECOND largest cube-section cardinality** and its simultaneous implications for EVERY parallel fiber; it is not a new proof or claim of the published numerical cube spectrum.

| Primary source | Used here | Status |
|---|---|---|
| [Melo–Winter, Theorem 3.1](https://arxiv.org/pdf/1712.01763) | Second largest section cardinality is 3 times 2^(d-2). | Existing, also in §17.132. |
| [Groenland–Johnston, large-section classification, especially the row-support analysis](https://arxiv.org/html/1810.02729) | Large affine cube sections have powerful restrictions on row supports; a single row with two/three nonzero unit slopes can attain three quarters. | Published combinatorics; §17.133 already imports the dimension-only spectrum. |
| [Stanley, Two poset polytopes](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf) | Order-ideal indicator geometry. | Classical; §17.133 supplies the exact binary slack lift. |

The new deduction is a sharp two/three-coordinate exceptional component in the shared **direction space**, all remaining components independent binary blocks, the common all-fiber spectrum, and a positive-poset binomial histogram lower bound in the full-fiber branch. The local scalar-row calculation below is included to make the inference self-contained.

### Exact three-quarter threshold: one exceptional sum

Let P be a finite poset on r vertices, and let A:Q^r->Q^q be any rational map with kernel dimension d>=2. Consider the ideals of P in any affine fiber Ax=y. Suppose some fiber has exactly 3*2^(d-2) ideals. Then for EVERY nonempty fiber, its cardinality is

```
2^k   or   3*2^k       for an integer k>=0,                 (1)
```

with the uniform cap 3*2^(d-2) in this branch. More precisely there is a fixed set J of two or three pivot coordinates such that the ideal fiber factors into independent one/two-choice parameters outside J and one exceptional sum constraint on J. There is no fiber with an odd prime factor >=5 in its cardinality. In particular the published general possible sizes 5, 35, and their power-of-two multiples cannot coexist in the same quotient map with a three-quarter fiber.

**Proof.** Use the injective slack map of §17.133: append one coordinate x_a-x_b for each cover relation a<b. Binary original and slack coordinates exactly encode order ideals. Choose d ORIGINAL pivot coordinates giving a bijective affine parametrization of each nonempty rational affine space Ax=y. Denote their values by t in Q^d. Every original or slack coordinate is an affine form in t; every slope row is identical across all parallel fibers (only intercepts vary). At the given three-quarter fiber exactly 3*2^(d-2) binary pivot assignments pass all forms.

A constant or one-variable form is either Boolean-valued on the entire binary cube or admits at most half of its vertices. All constant and unary rows in the given fiber must therefore be Boolean-valued everywhere. Some form must depend on at least two coordinates since otherwise all 2^d pivot assignments would pass.

Fix any two nonzero slopes of such a form. For fixed remaining bits, at most three of the four assignments to the selected pair can give a binary value. Since the common fiber attains three quarters, every such two-bit square has exactly three admissible assignments and the form's forbidden set must equal the common forbidden set. The three admitted corners contain two independent adjacent edges; their nonzero value differences are necessarily +1 or -1. Complement the selected bits as needed to make the two slopes +1. The four values in a square are then c,c+1,c+1,c+2; exactly three belong to {0,1} iff c=-1 or0. As the remaining bits vary, c is affine taking values only in {-1,0}. An affine function of binary bits with range in these two values has at most one nonzero slope (otherwise selecting maximizing and minimizing bits gives range at least two); that nonzero slope is +1 or -1. This proves that the form depends on exactly two or three bits with unit slopes. After pivot complements:
- Two bits: precisely one specified two-bit corner is forbidden.
- Three bits: precisely the two opposite three-bit corners 000 and 111 are forbidden.

Each description is independent of all other bits. The set of variables on which the forbidden predicate actually depends is therefore exactly this support J. Every other form with multiple nonzero slopes has the SAME forbidden set, by the same three-quarter argument. Thus its support is J too; for two bits the forbidden corner determines the slope signs up to simultaneous negation, and for three bits the opposite corner pair determines the signs up to simultaneous negation. Equivalently, after the same pivot complements every such form has slope +sum_(j in J)t_j or -sum_(j in J)t_j. All other forms have constant or unit unary slope. This includes all order slack rows, so there are no hidden cross-component order constraints.

Now pass to any other fiber of A. Pivot complements remain fixed. Its slope rows have not changed. Constants may reject the fiber, unary rows either fix a single pivot bit, leave it free, or reject. Every multi-variable row requires the exceptional sum h=sum_(j in J)t_j to lie in a set of two consecutive integers (or rejects for nonintegral offset); intersecting all such constraints gives at most two consecutive admissible values. Consequently the permitted assignments factor into:
- a free or fixed binary choice on each coordinate outside J;
- assignments on J with some coordinates fixed and with the sum of remaining free coordinates in a prescribed singleton or adjacent pair of integer levels.

If n<=|J|<=3 coordinates in J remain free, the latter count is the sum of at most two adjacent binomial coefficients of order n, with out-of-range terms zero. The possible positive counts over n=0,1,2,3 are 1,2,3,4,6; for a two-coordinate exception the cap is three. Multiplying by a power of two proves (1) and the uniform three-quarter cap (at most three or six exceptional choices, respectively). This is an exact factorization for the supplied map, not merely a bound. It also provides a cheap all-fiber counting routine after the slope pattern is identified: given y, solve for offsets, intersect unary and sum restrictions and use the binomial formula, without enumerating 2^d assignments.

The geometric structure is sharp in both cases: in free binary bits a supplementary row t1+t2 (two-variable) or t1+t2+t3-1 (three-variable) gives precisely three quarters. Complement doubling as in §17.133 realizes positive-weight arithmetic antichains for such rational affine sections; the statements concern supplied quotient maps, and actual numerical collision fibers require the full collision span or the genericity conditions of §17.131. If a normalized odd-radix coefficient has an odd raw count, this shared direction structure forces that count to be 1 or3; for odd B>=5 no nontrivial unit reciprocal coefficient can be assembled within such a fiber. At B=3 a unit coefficient made from three reciprocal tokens must use exactly three copies of 1/3, since none can be 1 and each is <=1/3. In a whole unit-coefficient profile of dimension d>=3 the three-quarter witness itself has even count and is already excluded by the old parity test; the new joint restriction is most useful for mixed coefficients and structural count data or supplied raw numerical exponents. Numerical carries between different exponents must not be treated as within-coefficient carries.

### Full-fiber positive histogram reinforcement

There is a complementary sharp result in the full-fiber case already characterized qualitatively by §17.132. Let V=ker A lie in the kernel of a strictly positive weight vector w. Denote by N_s the count of nonempty ideal quotient fibers of size s. If a full 2^d fiber exists (d>=1), then all nonempty sizes are powers of two by the existing result, and

```
N_(2^k) >= binom(d,k) * 2^(d-k) * N_(2^d),     0<=k<=d.   (2)
```

This strengthens §25's rank-two large-fiber singleton payment in the full-fiber branch, e.g. N_1>=2^d N_(2^d), N_(2^(d-1))>=2d N_(2^d). The inequalities hold for arbitrary finite posets.

To prove it, use the signed independent kernel blocks B_i of §17.132, with active support D their union. Strict positivity implies each signed block contains both signs, because its generator is annihilated by w. The full fiber exhibits all binary choices of its block states. Thus there are no order comparisons between different blocks or between opposite signs of a block (an independently selectable forbidden assignment would otherwise be present). This conclusion is global for the poset, not just the exhibited context. A fiber lies in one exterior indicator context on P outside D. For any context containing a full fiber, the meet and join of that fiber have all active coordinates respectively zero and one. Therefore all ideals on D extend to the chosen exterior context. The induced poset is the disjoint union of the d signed pairs of subposets. On block i denote the total count of its independent ideal assignments by t_i=|J(B_i^+)| |J(B_i^-)|>=4. Exactly the two complementary special assignments form one doubled quotient component on that block (their difference is its signed generator); every other assignment is singleton. The full context's exact size histogram, using Z to mark log2 of size, is hence

```
prod_(i=1)^d ((t_i-2) + Z).
```

In particular exactly one full fiber occurs in this context and its coefficient of Z^k is at least binom(d,k)2^(d-k). Distinct exterior contexts are disjoint fiber families. Summing over the contexts with full fibers and dropping all other nonnegative contributions proves (2). This is sharp simultaneously in all k: take d isolated pairs of equal weights, distinct pairs having sufficiently separated weights so the only actual collisions are swaps within each pair; each t_i=4, with only the active context (or independent exterior factors). For example take pair weights 3^0,...,3^(d-1) so the pair multiplicity digits 0,1,2 determine the exponent uniquely. This sharpness concerns quotient/weight fibers, not normalization of the raw polynomial.

**Exact controls.** Tested 4,000 supplied rational quotient maps, using pivot rows of identity, random extra integral rows, and parent-before-child forests (3,300), explicit two/three-coordinate extremal forms (300), and separate signed-pair fixtures (400). There were 499 models attaining the three-quarter boundary (377 two-coordinate and 122 three-coordinate), and every multi-slope row including all order slacks was parallel as proved. All 4,364 nonempty fiber counts in these models satisfied (1). Of the 146 full-fiber models, 101 were signed-pair models with explicitly positive conserved weights; all 453 coefficientwise inequalities (2) matched. Finite tests use exact small integers and group by the complete quotient output, not by hash or an assumed scalar weight. The proofs above are independent of this finite range.

```javascript
console.log((()=>{
let s=1450321;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
let models=0,found=0,counts=0,type2=0,type3=0,full=0,positive=0,poschecks=0;
function check(d,L,p,w=null){let n=d+L.length,G=new Map();for(let x=0;x<1<<n;x++){if(!p.every((v,i)=>v<0||!(x>>i&1)||x>>v&1))continue;let k=L.map((r,i)=>(x>>(i+d)&1)-r.reduce((a,b,j)=>a+b*(x>>j&1),0)).join(",");if(!G.has(k))G.set(k,[]);G.get(k).push(x)}
models++;let K=3*(1<<(d-2));let edge=[...G.values()].find(a=>a.length===K);if(edge){found++;let rows=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j))).concat(L);let all=rows.concat(p.flatMap((v,i)=>v<0?[]:[rows[v].map((a,j)=>a-rows[i][j])]));let multi=all.filter(r=>r.filter(Boolean).length>=2),a=multi[0];if(!a)throw Error("no exceptional row");let J=a.map((u,i)=>i).filter(i=>a[i]);if(J.length===2)type2++;else if(J.length===3)type3++;else throw Error("support");for(let row of multi){if(!row.every((v,j)=>v===a[j])&&!row.every((v,j)=>v===-a[j]))throw Error("different support")}
for(let f of G.values()){let z=f.length;while(z%2===0)z/=2;if(z!==1&&z!==3)throw Error("spectrum");counts++}}
if([...G.values()].some(a=>a.length===(1<<d))){full++;if(w){positive++;let N=Array(d+1).fill(0);for(let f of G.values()){let k=Math.log2(f.length);if(!Number.isInteger(k))throw Error("full");N[k]++}let choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};for(let k=0;k<=d;k++){if(N[k]<choose(d,k)*2**(d-k)*N[d])throw Error("hist");poschecks++}}}}
for(let k=0;k<3300;k++){let d=2+rnd(4),l=1+rnd(5),L=Array.from({length:l},()=>Array.from({length:d},()=>rnd(3)-1)),p=Array.from({length:d+l},(_,i)=>rnd(i+1)-1);check(d,L,p)}
for(let d=2;d<=6;d++)for(let k=0;k<60;k++){let j=d>=3&&k%2===0?3:2,a=Array.from({length:d},(_,i)=>i<j?1:0),L=[a];if(k%3===0)L.push(a.map(x=>-x));if(k%3===1)L.push(Array.from({length:d},(_,i)=>+(i===d-1)));check(d,L,Array(d+L.length).fill(-1))}
for(let d=2;d<=5;d++)for(let k=0;k<100;k++){let L=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?-1:0)),p=Array.from({length:2*d},(_,i)=>k%4===0?-1:rnd(i+1)-1);check(d,L,p,Array(2*d).fill(1))}
return {models,found,counts,type2,type3,full,positive,poschecks}
})());
```

**Scope and remaining dependency.** The common-direction condition is essential: unrelated maps with individual fibers in the published spectrum may have different structures. The result does not classify smaller boundary sizes (e.g. the 5/8 section), discover the actual collision span, or assign an intrinsic cost to arbitrary declared-weight trees. It supplies a joint necessary filter in the existing quotient-rank machinery and exact positive histogram bounds in the full-cube branch.


## 27. Sharp common odd-numerator catalogue on the three-quarter coefficient wall (31 December 2026)

**Literal-one synthesis and overlap audit at `76da3e7620221b8c4d2bd321ae84b0b91573eee4`.** Checked THEORY.md, integer-complexity/index.md, arithmetic-trees/index.md, this note §§24–26, cube-first-collision-and-reflection, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, ranked-residue-window-counting, canonical ternary digit map, weighted normal form, and canonical asymptotic polynomial proof §§6,10–19, especially §§17.130–133. Section 17.132 already gives the common kernel and binomial numerator factor law in the FULL fiber branch; §17.133 already deduces the order-slack cube spectrum and odd-count bounds in individual fibers. Section 26 establishes the second-largest (three-quarter) fiber direction structure, but neither derives the common reciprocal-denominator slope catalogue nor the cross-coefficient obstruction below. This is a strict extension to the three-quarter branch, using one shared coefficient grammar rather than per-coefficient isolated raw counts. The primary published cardinality spectrum is [Groenland–Johnston, Theorem 1](https://arxiv.org/html/1810.02729); the literal-one normalization interface and limits of transfer are adapted from the previous canonical proof and [Altman–Arias de Reyna, Integer complexity: Stability and self-similarity](https://arxiv.org/abs/2111.00671). No new general cube spectrum or unconditional intrinsic formula is claimed.

### Joint coefficient factorization

Use the normalized reciprocal ternary forest of §§17.130–133. Each ideal indicator x has raw coefficient 3^(-j(x)), where

```
j(x)=sum_(roots v) j_v(1-x_v)+sum_(other v) j_v(x_parent(v)-x_v),
j_v nonnegative integers.
```

Let A be the supplied quotient map with kernel dimension d>=2, and assume at least one ideal fiber contains exactly 3*2^(d-2) terms. All coefficients here are the collected reciprocal sums on these fibers; they are numeric exponent fibers if the evaluation is injective on quotient images, as in §17.131. Apply §26 with the common pivot orientation and two- or three-coordinate exceptional set J. In these coordinates -j(x) is an affine function C_y+sum_i lambda_i t_i, with the SAME integer slopes lambda_i for every fiber y (since all original and slack slope rows are integral at this wall). The constant C_y depends on y; forced bit values may be absorbed into it.

Write a_i=3^(lambda_i), possibly reciprocal powers. For each y, let I_y be the independent free binary coordinates outside J, U_y the exceptional free coordinates, and L_y the permitted levels of the count of ones among U_y, a singleton or pair of adjacent integers. The exact coefficient is

```
c_y = 3^(C'_y) * prod_(i in I_y)(1+a_i) *
          sum_(ell in L_y) e_ell((a_j)_(j in U_y)),           (1)
```

where e_ell denotes the elementary symmetric polynomial with e_0=1 and out-of-range levels zero. This follows by summing the affine reciprocal weights over the product of permitted assignments from §26. No separate denominator choices per coefficient are allowed: the same slope vector is used globally. For any positive element c of Z[1/3] let nu(c) be its 3-free positive integer numerator after extracting an integral power of 3; this agrees with the reduced numerator for c<=1. In particular each independent factor in (1) has even numerator 1+3^|lambda_i|. Since powers of three are odd, parity of nu(c) equals parity of the number of raw powers in its sum.

### Eight odd numerators, sharply

If nu(c_y) is odd, I_y must be empty. The number of exceptional terms that remains is odd and, by §26, equals one or three. Count one gives only nu(c_y)=1. In the count-three case, list all possible exceptional shapes explicitly:
- Two free exceptional bits i,j: the permitted levels must be 0,1 or 1,2, giving the three powers with exponent multisets {0,lambda_i,lambda_j} or its negative, up to a common shift.
- Three free exceptional bits: the permitted level is exactly 1 or 2, giving exponent multisets {lambda_1,lambda_2,lambda_3} or its negative, again up to a common shift.
There are no other three-term cases. For a multiset E of three integral exponents define

```
R(E) = nu(sum_(e in E) 3^e).
```

All distinct odd numerators >1 in the ENTIRE polynomial consequently belong to the fixed catalogue

```
{ R({0,+lambda_i,+lambda_j}), R({0,-lambda_i,-lambda_j}) : i<j in J }
union { R({+lambda_1,+lambda_2,+lambda_3}),
        R({-lambda_1,-lambda_2,-lambda_3}) }   (last pair only if |J|=3).
```

The maximum number of distinct odd numerators >1 is thus two in the two-coordinate exceptional branch and eight in the three-coordinate branch, independent of d, number of polynomial coefficients, tree size, or the sizes of weights and denominator exponents. Every odd numerator >1 has ternary digit sum exactly three: a sum of three powers has either all equal exponents, giving numerator 1 after carrying, or no triple carry and precisely three digits counted with multiplicity. This gives a restriction stronger than the individual size spectrum or the per-fiber odd-mass cap.

A useful inexpensive invariant is the unordered multiset of the three mutual exponent distances of its ternary mass-three multiset. Reflection and translation preserve that invariant. There can be at most ONE distinct such signature in the two-coordinate branch and at most FOUR in the three-coordinate branch. For instance the five odd numerators 1+3+3^k for k=2,3,4,5,6 cannot coexist in this branch: the multisets {1,k-1,k} are all distinct even though each numerator individually has raw mass three.

There is also an exact, finite catalogue consistency test on the observed odd numerators. Ignore 1, require the ternary digit sum to be three, and read the three exponents with multiplicity from the canonical ternary expansion. For each distinct numerator, choose one possible template in the displayed catalogue and one matching of its three exponents to that template (including signs). Allow a common translation for each matching; eliminate it by subtracting the first of its three equations. This yields two integer equations in the shared lambda variables. They are only fixed-value or pairwise-difference equations (changing the template sign reverses the right-hand sides), so joint feasibility is equivalent to consistency of anchored differences in a graph, tested by additive potentials, or by exact Smith reduction. Try every matching; there are at most eight numerators and a fixed finite choice set per numerator. If none works the three-quarter branch is impossible. If one works it gives a consistent common odd-numerator catalogue, NOT necessarily an actual common normalized forest. The test is polynomial in the input coefficient bit lengths, because the number of variables, matching attempts and exponent differences per attempt is bounded by absolute constants.

### Sharpness in positive normalized arithmetic antichains

The constants two and eight are attained within the supplied positive normalized reciprocal grammar, not merely theoretical upper bounds from counting shapes. For d=2 or3 use original coordinates consisting of d pivot bits t_i, d duplicate coordinates with slope t_i, and two copies of the row sum_i t_i. Complement-double every coordinate as in §17.133. The rational direction then has dimension d and positive conserved weight vector (all ones). Residual output rows for duplicate and sum coordinates record coordinate minus the designated slope; pair-sum output rows for every original/complement pair record their sum. These rows have kernel precisely the doubled graph direction. Their complete quotient outputs are injectively encoded by a single positive scalar weight vector: order the d+2 residual rows first and the 2d+2 pair-sum rows afterward, and take their linear combination with coefficients 32^j for j=0,...,3d+3. In binary output differences each coordinate has absolute value at most d+1<=4. The largest differing position dominates the sum of all lower contributions, proving injectivity; the high pair-sum contribution at each original or complement coordinate dominates all negative low residual contributions, proving weight positivity. All d directions are witnessed by differences of binary vertices: for the i-th pivot direction choose the original graph indicator at the zero pivot and one at the i-th unit pivot (all duplicate/sum rows then binary), with complements 1-x. Thus the actual scalar collision rank equals d.

On the affine contexts with pair sums one, the duplicate offsets can independently leave pivot bits free (offset 0), fix them to 0 (offset +1) or to 1 (offset -1). The two sum-row offsets can enforce a single level h (take offsets 1-h and -h) or adjacent levels h,h+1 (both offsets -h). This gives every catalogue template, and in particular the full three-quarter witness (d=2 levels 0,1; d=3 levels 1,2). Assign reciprocal exponents j_v=4 on every vertex, plus lambda_i on the original pivot vertices, where lambda=(1,4) or (1,4,10). Their complement partners remain at 4. Then -j(x) has slopes lambda_i on the doubled direction. Every nonleading raw term omits at least one vertex so its coefficient is <=3^-4; each collected coefficient has at most 2^d terms, hence <=1. The unique leading raw term is 1 by strict positivity. The two-dimensional example gives odd nonunit numerators 85 and 109; the three-dimensional example gives exactly

```
85, 109, 19711, 20413, 59053, 59131, 59779, 78733.
```

Thus all eight can genuinely occur in one normalized profile with a three-quarter fiber. This is not a claim that the displayed presentations are intrinsic minimum-complexity ones.

### Stronger global token cap for the literal-one normalized reduction

A normalized coefficient with odd numerator >1 excludes the full-fiber branch by the already established §17.132 binomial factorization. If there are more than eight distinct odd nonunit numerators, more than four distinct exponent-distance signatures, an odd canonical digit mass >=5, or any failure of the exact catalogue consistency test, the exceptional three-quarter branch above is also excluded. For d>=6, the order-slack embedding and published large-cardinality spectrum of Groenland–Johnston (as applied in §17.133) then yield the strictly smaller **uniform** bound

```
n_y <= 5 * 2^(d-3)    for EVERY coefficient y.                (2)
```

Indeed the common forbidden values 2^d and 3*2^(d-2) are the top two entries, and the next entry is 2^(d-1)+2^(d-3); the exceptional 35*2^(d-6) is smaller. Thus even coefficients with large canonical ternary digit mass obey this improved cap whenever the odd coefficients trigger the global obstruction. This is not merely the old per-coefficient odd-count cutoff. For candidate normalized literal-one extraction with quotient rank r and added-vertex budget q (kernel dimension d=q-r), subject to the support-lifting hypotheses in §17.131, if this obstruction holds and d>=6, the maximum observed canonical coefficient digit mass W satisfies W<=5*2^(q-r-3). Consequently q>=r+ceil(log2(8W/5)), in addition to the inherited bounds and the separate finite smaller-d checks. The reduction from q to intrinsic asymptotic intercept must use the canonical extraction; no claim of a universal numerical C(n) lower bound is made without those hypotheses. In the all-unit polynomial setting the odd-nonunit trigger is absent, so this particular mixed-coefficient improvement is not asserted there.

**Exact controls.** Tested every integer exceptional slope tuple in [-5,5]^2 and [-5,5]^3, every fixed/free exceptional mask and every singleton/adjacent level interval from -1 through d+1. All 184,404 nonempty coefficient states and all 155,848 odd-count catalogue tests matched; all computations used exact arbitrary integers. Independently built the two sharp complement-doubled antichains above: 4,096 and 65,536 raw terms, respectively, giving 4,050 and 64,125 raw exponent fibers with exact maximal sizes three and six. Every collected coefficient was normalized and the odd numerator sets were exactly the predicted catalogues (including 1). These are finite replay controls; the factorization, common-slope and sharpness proofs are general.

```javascript
console.log((()=>{
function primitive(n){while(n%3n===0n)n/=3n;return n}
function triple(exps){let m=Math.min(...exps);return primitive(exps.reduce((s,x)=>s+3n**BigInt(x-m),0n))}
function catalogue(L){let G=new Set(["1"]);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){G.add(String(triple([0,L[i],L[j]])));G.add(String(triple([0,-L[i],-L[j]])))}if(L.length===3){G.add(String(triple(L)));G.add(String(triple(L.map(x=>-x))))}return G}
let tests=0,odd=0;for(let d=2;d<=3;d++)for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=(d===2?0:-5);c<=(d===2?0:5);c++){let L=[a,b,c].slice(0,d),G=catalogue(L);let all=1<<d;for(let free=0;free<all;free++)for(let fix=0;fix<all;fix++){if(fix&free)continue;for(let lo=-1;lo<=d;lo++)for(let hi=lo;hi<=lo+1;hi++){let exps=[];for(let x=0;x<all;x++)if((x&~free)===fix){let h=0,v=0;for(let j=0;j<d;j++)if(x>>j&1){h++;v+=L[j]}if(h>=lo&&h<=hi)exps.push(v)}if(!exps.length)continue;tests++;if(exps.length%2===0)continue;odd++;if(!G.has(String(triple(exps))))throw Error("catalogue")}}}
function build(L){let d=L.length,m=2*d+2,r=2*m,rows=[];for(let i=0;i<d;i++){let v=Array(r).fill(0);v[d+i]=1;v[i]=-1;rows.push(v)}for(let j=0;j<2;j++){let v=Array(r).fill(0);v[2*d+j]=1;for(let i=0;i<d;i++)v[i]=-1;rows.push(v)}for(let i=0;i<m;i++){let v=Array(r).fill(0);v[i]=v[i+m]=1;rows.push(v)}
let w=Array.from({length:r},(_,i)=>rows.reduce((n,v,j)=>n+BigInt(v[i])*32n**BigInt(j),0n));if(w.some(x=>x<=0n))throw Error("weight");let j=Array(r).fill(4);L.forEach((a,i)=>j[i]+=a);if(j.some(x=>x<3))throw Error("den");let J=j.reduce((a,b)=>a+b,0),P=3n**BigInt(J);let G=new Map();for(let x=0;x<1<<r;x++){let t=0n,e=0;for(let i=0;i<r;i++)if(x>>i&1){t+=w[i];e+=j[i]}let n=3n**BigInt(e),o=G.get(t)||[0,0n];o[0]++;o[1]+=n;G.set(t,o)}
let O=new Set(),max=0;for(let [k,[s,n]] of G){max=Math.max(max,s);if(n>P)throw Error("normalized");let a=primitive(n);if(a%2n===1n)O.add(String(a))}let target=catalogue(L);if(max!==3*(1<<(d-2))||O.size!==target.size||[...O].some(a=>!target.has(a)))throw Error("sharp");return {d,r,terms:1<<r,fibers:G.size,max,oddNumerators:[...O].filter(a=>a!=="1").sort((a,b)=>Number(a)-Number(b))}}
return {tests,odd,sharp:[build([1,4]),build([1,4,10])]}
})());
```


## 28. Five-eighths fiber wall: bounded exceptional support and common odd-part spectrum (31 December 2026)

**Swarm overlap and literature audit at `fcf0cbc897f5a9eb8e55fe4dfa46a327f07b8da2`.** All 20 project chats were inspected (19 ordinary and one Work; zero supported direct sends). Independently checked THEORY.md, both indexes, this note §§24–27, sparse-digit-chambers-and-cube-rigidity, cube-first-collision-and-reflection, fixed-defect-rank-shells, canonical digit map, weighted normal form, general-tree-state-and-feasibility, and canonical asymptotic polynomial proof §§17.130–133,18–19. The ordinary affine-section value 5/8 is published, not new; [Groenland–Johnston, Lemma 7, Corollary 8 and Theorems 1/9](https://arxiv.org/html/1810.02729) count large sections by signed row support and include the two-row overlap example of size ten out of sixteen. Section 17.133 imports the dimension-only spectrum to order-ideal fibers, while §26 classifies the three-quarter wall jointly across parallel fibers, and §27 gives a coefficient application. The strict extension here is the analogous **shared direction space** restriction at the five-eighths wall, plus the exact small exceptional-state enumeration yielding a global restriction on odd parts of multiplicities. The primary cardinality result alone does not give this inference to all parallel fibers.

### Exceptional support at most five

Let P be any finite poset, A a rational quotient map, d=dim ker A>=3. Suppose a nonempty ideal fiber contains exactly 5*2^(d-3) indicators. Apply the order-slack embedding of §17.133, using d original pivot coordinates as in §26. Every original or slack coordinate is affine in the pivots; its slope is shared across all parallel fibers. Then all nonlinear (at least two-coordinate) slope rows are supported on a SINGLE exceptional set J of at most five pivot bits. Outside J every row is constant or unary. The two alternatives are:

1. **Single-sum family.** |J|=4 or5; all nonlinear rows are proportional up to simultaneous sign, with unit slopes on J. After complements the exception has at most two adjacent allowed Hamming levels, with unary fixed bits.
2. **Two-row family.** |J|=3 or4, and at least two distinct nonlinear directions are required. Each has two or three signed unit slopes. Every other nonlinear direction is confined to J; its admissibility predicate at the witnessed fiber contains the intersection of the two selected rows.

In either family all parallel ideal fibers factor into independent one/two-choice bits outside J and a finite exceptional bit system on J. This yields exact small-state fiber counting independent of d when the map and witness are supplied.

**Proof.** A coordinate with a slope not in {-1,0,1} permits at most half the pivot vertices (fix the other bits and compare the two options). The common fiber exceeds half, so every slope is integral and in {-1,0,1}. A constant or unary form must be Boolean on the entire cube. A row with k>=2 nonzero slopes, after complements, admits at most the two largest adjacent binomial levels; the maximum fraction is binom(k+1,floor((k+1)/2))/2^k. For k=2,3 this maximum is 3/4; for k=4,5 it is 5/8; for k>=6 at most 35/64<5/8 by the central binomial ratio monotonicity (also [Groenland–Johnston, Corollary 8](https://arxiv.org/html/1810.02729)). To admit >=5/8, the row must attain its maximum in each of these four cases; the next smaller adjacent-level choices for k=2,3,4,5 are all <=1/2 (or smaller). Consequently each nonlinear row has a forbidden set of measure 1/4 (supports 2,3) or 3/8 (supports 4,5). The common forbidden set has measure 3/8.

First suppose a four/five-coordinate row occurs. Its forbidden set equals the common forbidden set, and all other such large-support rows have identical forbidden sets. Their essential variables (variables on which that predicate depends) must be the same J, since each central adjacent-level condition depends on every bit of its support. After complementing pivots the allowed set is layers 1,2 or2,3 for four bits and layers 2,3 for five. Any other high-support row with the same allowed set has slopes equal or opposite: in the four-bit case every coordinate has one-bit marginal 4/10 or6/10 according to its sign, determining the signs up to layer reflection; in the five-bit case two bits agree on 8 of the 20 central-layer assignments when they have the same sign orientation and on 12 when their orientations are opposite. The pairwise agreement counts determine the sign vector up to simultaneous negation.

A small-support forbidden set cannot depend on bits outside J: projecting its one forbidden two-bit corner or its two opposite forbidden three-bit corners onto J would have measure at least 1/2 if any of its support were outside J, whereas the common forbidden set has measure 3/8. Nor can a small forbidden set entirely on J be contained in the common forbidden set. Every specified two-bit corner extends to a central allowed layer. For five bits every specified three-bit corner extends as well; for four bits at least one of any pair of opposite three-bit corners extends to the central adjacent layers (check the partial Hamming count 0,1,2,3). Hence there are no small nonlinear rows in this branch. This proves alternative 1.

Otherwise every nonlinear forbidden set is a single prescribed two-bit corner or an antipodal pair on three bits, of measure 1/4. At least two distinct such sets F,G exist, since otherwise the union would have measure 1/4. Distinct sets of these kinds have intersection measure at most 1/8. To check this, two two-bit corners must share one compatible coordinate to attain 1/8; disjoint supports give 1/16, same support distinct corners disjoint. A two-bit corner and an antipodal triple must share both corner coordinates compatibly to attain 1/8, with at most 1/16 otherwise. Two different antipodal triples attain 1/8 only if they share two coordinates and their signs on these agree up to joint reflection; smaller overlaps yield at most 1/16, and distinct antipodal pairs on identical support are disjoint. Because measure(F union G)<=3/8, equality intersection 1/8 is forced. Thus J=supp F union supp G has size 3 or4 and F union G is the entire forbidden set. Each other forbidden predicate must be contained in this union, hence again cannot use any additional bit by the projection measure >=1/2 argument. This proves alternative 2. These arguments use the original and slack rows together, including edge constraints; no hidden coupling to outside bits remains. Across all parallel fibers the slope supports are fixed, so the exceptional product decomposition follows.

### All-fiber spectrum

In alternative 1 the exceptional count is a sum of one or two adjacent binomial coefficients of order n<=|J|<=5 after fixing unary bits. Its nonzero possible values are contained in {1,2,3,4,5,6,10,15,20}. In alternative 2 the exact finite outer enumeration below gives the possible exceptional counts:
- |J|=3: {1,2,3,4,5}.
- |J|=4: {1,2,3,4,5,6,10}.

For the finite enumeration, normalize every multi-row sign vector in {-1,0,1}^J by requiring its first nonzero entry positive. For each row direction store masks M(a,I) of assignments a dot t in I for nonempty singleton or consecutive two-integer level sets I. Enumerate pairs of high masks of size 3*2^(|J|-2) having intersection H of size 5*2^(|J|-3) and support union all J. There are 48 unordered pairs for each dimension 3 and 4. A further direction can occur only if at least one of its masks contains H. Keep the two selected directions mandatory; all other compatible directions optional (an outer relaxation of the actual fixed set). For a new parallel fiber, each mandatory direction requires one of its masks; optional directions either impose nothing or one of their masks. Multiple rows of a direction impose an intersection of adjacent levels, still empty, singleton or adjacent. Starting with the full mask, intersect with these choices successively, deduplicating masks. Finally intersect with every unary partial assignment (3^|J| choices). Exact popcounts over nonempty masks give the displayed table. The included exhaustive bitmask code is a complete finite proof of this outer table, not random sampling. It is legitimate that some masks could not arise from the same affine output; allowing extra masks cannot remove a truly possible count.

Multiplication by binary choices outside J proves the joint constraint

```
n_y = 2^k * m,    m in {1,3,5,15},   k>=0,    n_y<=5*2^(d-3).      (1)
```

In the two-row branch m=15 is additionally impossible. The uniform five-eighths cap follows also from the mandatory row pair: if either row in a new fiber admits <=half, so does their intersection; otherwise each again admits 3/4 and distinct supports ensure intersection admits at most 5/8 (intersection of forbidden sets at most 1/8). The single-sum case inherits the cap from its large-support row. In particular raw counts with odd part 7,9,11,13, or greater than 15 are impossible in any parallel fiber. This is a joint theorem, not a proposed replacement for the known unconstrained cube-section spectrum.

**Reciprocal coefficient consequence.** In the normalized ternary grammar, odd numerator implies odd raw count, as in §27. On a five-eighths wall that raw count must be one of 1,3,5,15. Hence any odd canonical coefficient digit mass >15 excludes this wall. It also excludes the full and three-quarter walls by §§17.132 and 27. In dimension d>=6, Theorem 1 of Groenland–Johnston and §17.133 then lower the global raw count cap further to 9*2^(d-4) (the next published large-section size, larger than 35*2^(d-6)). This implication also applies whenever actual raw count data exclude all three branches by their joint spectra. The transfer to normalized literal-one addition budget requires the support quotient assumptions of §17.131; it says nothing about arbitrary numerical integer complexity without that extraction. No target-exponent computation.

**Reproducible finite table.** The complete table calculation for |J|=3,4 follows. Its finite masks account for possible repeated same-direction rows by singleton levels as well as adjacent pairs. It is independent of the random test below.

```javascript
console.log((()=>{
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function dir(n){let R=[];for(let i=0;i<3**n;i++){let a=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3-1);if(a.filter(Boolean).length<2||a.find(Boolean)<0)continue;R.push(a)}return R}
function masks(a,single=false){let n=a.length,vals=Array.from({length:1<<n},(_,x)=>a.reduce((s,u,i)=>s+u*(x>>i&1),0)),ret=new Set();for(let k=-n-1;k<=n;k++){let m=0;vals.forEach((v,x)=>{if(v===k||v===k+1)m|=1<<x});if(m)ret.add(m);if(single){m=0;vals.forEach((v,x)=>{if(v===k)m|=1<<x});if(m)ret.add(m)}}return [...ret]}
let out={};for(let n=3;n<=4;n++){let F=(1<<(1<<n))-1,R=dir(n),all=R.map(a=>({a,M:masks(a,true)})),good=all.flatMap(({a,M},i)=>M.filter(x=>pop(x)===3*(1<<(n-2))).map(x=>({i,a,x})));let target=5*(1<<(n-3)),maxSet=new Set(),cases=0,signature=new Map();for(let i=0;i<good.length;i++)for(let j=i+1;j<good.length;j++){let a=good[i],b=good[j],G=a.x&b.x;if(pop(G)!==target)continue;if(a.a.some((x,k)=>x||b.a[k])===false||a.a.some((x,k)=>!x&&!b.a[k]))continue;cases++;let available=all.filter(r=>r.M.some(m=>(m&G)===G));let mandatory=new Set([a.i,b.i]);let set=new Set([F]);for(let r of available){let idx=all.indexOf(r),next=new Set();for(let x of set){if(!mandatory.has(idx))next.add(x);for(let m of r.M)next.add(x&m)}set=next}for(let x of set)for(let i=0;i<3**n;i++){let m=F;for(let j=0;j<n;j++){let q=Math.floor(i/3**j)%3;if(q)for(let z=0;z<1<<n;z++)if((z>>j&1)!==q-1)m&=~(1<<z)}let k=pop(x&m);if(k)maxSet.add(k)}
let key=available.map(r=>r.a.join("")).join(",");signature.set(key,1)}out[n]={cases,spectrum:[...maxSet].sort((a,b)=>a-b),classes:signature.size}}return out
})());
```

**Exact controls.** In addition to the exhaustive finite table, tested 2,800 rational quotient/forest models (2,500 deterministic random, 300 structured high-row/two-row examples). Of 339 five-eighths models, 114 were single-sum and 225 two-row; all slope-support classifications and all 5,180 nonempty parallel fiber counts matched (1). Odd parts 1,3,5,15 all occurred. Tests use exact complete linear quotient keys.

```javascript
console.log((()=>{
let s=917991;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
let models=0,found=0,high=0,pair=0,entries=0,sizes=new Set(),supports=[0,0,0,0,0,0];
function check(d,L,p){let n=d+L.length,G=new Map();for(let x=0;x<1<<n;x++){if(!p.every((v,i)=>v<0||!(x>>i&1)||x>>v&1))continue;let k=L.map((r,i)=>(x>>(i+d)&1)-r.reduce((a,b,j)=>a+b*(x>>j&1),0)).join(",");let a=G.get(k)||[];a.push(x);G.set(k,a)}
models++;let K=5*(1<<(d-3));if(![...G.values()].some(a=>a.length===K))return;found++;let rows=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j))).concat(L);let all=rows.concat(p.flatMap((v,i)=>v<0?[]:[rows[v].map((a,j)=>a-rows[i][j])]));let multi=all.filter(r=>r.filter(Boolean).length>=2),big=multi.find(r=>r.filter(Boolean).length>=4),W=new Set(multi.flatMap(r=>r.map((a,j)=>a?j:-1).filter(j=>j>=0)));supports[W.size]++;if(big){high++;if(W.size<4||W.size>5||multi.some(r=>!r.every((v,j)=>v===big[j])&&!r.every((v,j)=>v===-big[j])))throw Error("high")}else{pair++;if(W.size<3||W.size>4)throw Error("pair")}
for(let f of G.values()){let z=f.length;if(z>K)throw Error("global cap");while(z%2===0)z/=2;if(![1,3,5,15].includes(z))throw Error("odd spectrum");if(!big&&z===15)throw Error("pair spectrum");sizes.add(z);entries++}}
for(let k=0;k<2500;k++){let d=3+rnd(4),l=1+rnd(5),L=Array.from({length:l},()=>Array.from({length:d},()=>rnd(3)-1)),p=Array.from({length:d+l},(_,i)=>rnd(i+1)-1);check(d,L,p)}
for(let d=3;d<=6;d++){for(let k=0;k<75;k++){let L=[];if(d>=4&&k%2===0){let j=d>=5&&k%4===0?5:4;L=[Array.from({length:d},(_,i)=>i<j?1:0)]}else L=[Array.from({length:d},(_,i)=>i===0||i===1?1:0),Array.from({length:d},(_,i)=>i===0||i===2?1:0)];if(k%3===0)L.push(L[0].map(a=>-a));check(d,L,Array(d+L.length).fill(-1))}}
return {models,found,high,pair,entries,oddParts:[...sizes].sort((a,b)=>a-b),supports}
})());
```

Open direction: use the common <=5-dimensional exceptional coefficient block to derive an analogue of §27's sharp common numerator catalogue; a weaker finite catalogue follows immediately from the affine denominator vector, but the exact sharp size and sufficient recognition constraints are not claimed here.


## 29. Weighted odd-prime unit-group coefficient catalogue at the five-eighths wall (31 December 2026)

**Weighted synthesis and duplicate audit at `c7a370d2dd3c0d47b6d4dd2ebdd9e58e4f059498`.** Checked THEORY.md, both topical indexes, this note §§24–28, weighted normal-form README (including mixed radix-supported/unit-prime fiber and common scalar phase results), structural-divisibility-and-reconstruction, general-tree-state-and-feasibility, gate-count theory, sparse-digit chambers, canonical digit map and literal-one asymptotic proof §§17.130–133. Section 27 proves the two/eight odd-numerator bound for the three-quarter wall; §28 proves a five-eighths exceptional-support bound and raw cardinality spectrum but leaves its coefficient catalogue open. The strict extension is the exact **54** common orbit catalogue for the five-eighths wall with one or many odd unit primes, sharper subsidiary bounds, and sharp realizations in each branch. The affine-section dependencies are inherited from [Groenland–Johnston](https://arxiv.org/html/1810.02729), [Melo–Winter](https://arxiv.org/abs/1712.01763) and the existing order-slack lift (§17.133); their published cardinality results are not coefficient orbit statements.

### General odd-prime monomial token model

Fix a nonempty finite set S of odd primes. Let U_S be the multiplicative group of positive rational S-units (products of integral powers of primes in S). Suppose the raw tokens of a supplied order-ideal formula have weights

```
w(x)=prod_(p in S) p^(ell_p(x)),
```

where every ell_p is an integer affine function of the original and/or order-slack indicator coordinates. Coefficients c_y are sums of these positive token weights over ideal fibers of a single rational quotient A of deficiency d>=3. This allows arbitrary declared operation/leaf costs in the supplied model, but their values do not enter the coefficient theorem; to apply it to a general weighted formula one must first establish this affine monomial token representation. Define N_S(c) as the unique positive integer prime to every p in S obtained from c by multiplying by an S-unit, for c in positive Z[S^-1]. It is the numerator stripped of all S-prime factors, equivalently the representative of its U_S orbit. Oddness of N_S(c) is exactly ordinary numerator parity because every prime in S is odd.

Assume some ideal fiber has 5*2^(d-3) labels. Apply the common exceptional support J of §28. Under its fixed pivot orientation the raw token is u_y prod_i a_i^t_i for a fixed a_i in U_S (the common prime-slope vector); u_y is an S-unit depending on the affine offset of the fiber. Every coefficient is

```
c_y=u'_y * prod_(i in I_y)(1+a_i) *
             sum_(t in M_y) prod_(j in J) a_j^t_j,             (1)
```

where I_y comprises the free independent bits outside J, all fixed bits can be absorbed into u'_y, and M_y is the exact exceptional bit-mask of the fiber, including unary fixed bits. This follows by factorization of the sum over the product of the independent pivot choices. The factor 1+a_i has even numerator (a_i has odd numerator and denominator), and extraction of S factors preserves evenness. Therefore whenever N_S(c_y) is odd, I_y must be empty, and the mask M_y must have odd cardinality; conversely odd cardinality with I_y empty implies odd representative. Cardinality one gives N_S(c_y)=1. The possible remaining odd cardinalities from §28 are 3,5,15.

A translation of all bit vectors in a mask by one common vector multiplies its weighted sum by an S-unit. Thus the canonical mask normalization that subtracts the componentwise minima preserves N_S(c_y). The minima are binary; a coordinate with minimum one was fixed in that mask, so subtracting it merely resets that fixed bit to zero. Count the distinct normalized masks of odd cardinality >1. This gives an upper bound on the number of distinct odd nonunit coefficient orbit representatives for the entire profile, with common a_i, irrespective of the number of coefficients and the declared cost dimension.

### Exact sharp catalogue sizes

The bounds in the four structural cases of §28 are

| Common exceptional block | size-three masks | size-five masks | size-fifteen masks | maximum distinct odd nonunit representatives |
|---|---:|---:|---:|---:|
| Two-row, 3 bits | 8 | 2 | 0 | 10 |
| Two-row, 4 bits | 24 | 12 | 0 | 36 |
| Single-sum, 4 bits | 20 | 2 | 0 | 22 |
| Single-sum, 5 bits | 40 | 12 | 2 | 54 |

The single-sum entries have a direct count. For n exceptional free coordinates choose their subset of J. Fixed coordinate values disappear under mask normalization; intersecting one or two adjacent Hamming levels with forced unary bits leaves one or two adjacent levels on the free coordinates. The only odd cardinality >1 for n=2 comes from the two reflected adjacent pairs of levels of size three; n=3 gives the two single levels 1 and2 of size three; n=4 gives the two endpoint adjacent pairs of size five; n=5 gives single levels 1 and4 of size five and adjacent levels (1,2),(3,4) of size fifteen. Each such mask varies exactly its n free coordinates, and different level choices and free subsets give distinct normalized masks. Hence for four coordinates the counts are 2 binom(4,2)+2 binom(4,3)=20 and 2 binom(4,4)=2. For five coordinates they are 2 binom(5,2)+2 binom(5,3)=40, 2 binom(5,4)+2 binom(5,5)=12, and 2 binom(5,5)=2.

For the two-row entries use the complete finite masks from §28, now **fixing the direction family** rather than taking the union of alternative families for each coefficient. For every pair of three-quarter high masks with five-eighths intersection H and support union J, gather every additional signed direction whose level mask contains H. Any direction family containing the selected pair and a subset of the compatible directions is an outer possibility. Normalize sign vectors up to a global sign, and deduplicate the resulting direction families. For each direction family, enumerate all simultaneous intersections of one singleton/adjacent level mask per direction (multiple parallel rows can impose a singleton), and all unary partial assignments. For every resulting odd non-singleton mask reset fixed-one coordinates to zero, and count the distinct normalized masks according to cardinality. This exact finite enumeration yields 24 direction families on three bits, each with catalogue size 10 (8 masks of size3, 2 of size5), and 48 direction families on four bits, each with catalogue size36 (24 masks of size3, 12 of size5); no larger family is possible. The standalone code below exhausts all signed directions supported on 2/3 bits in dimensions3/4, every integer level mask, and every partial assignment, so the finite classification is reproducible. It does not assume that an arbitrary affine output independently realizes the offsets; allowing all choices is an upper bound, and sharpness below realizes these choices in a constructed map.

**Sharpness for every nonempty finite odd-prime set S.** Write B=prod_(p in S)p, take a_i=B^(4^i) on the exceptional pivot bits (indices 0,...,|J|-1). Distinct bit vectors have distinct exponent sums. After subtracting the least exponent, their sum has ternary-like base-B expansion with distinct unit digits and constant digit one; it is coprime to every p in S, so is already the orbit representative. If two masks have equal such representatives, uniqueness of base-B expansion gives equality of their exponent lists up to one scalar translation. The powers 4^i distinguish every integer difference vector with entries in [-1,1], since the difference of two such vectors has coordinates in [-2,2] and the largest differing term dominates all smaller ones. Thus equality of exponent lists up to translation implies equality of the masks up to vector translation, and their canonical masks coincide. Every distinct normalized mask in the catalogue therefore gives a different odd nonunit representative. This proves numerical injectivity of the catalogue for these a_i.

Each table case can realize all its masks simultaneously by a single supplied map. Use an antichain of graph coordinates: the exceptional pivots, a duplicate unary coordinate for each pivot, and TWO copies of each allowed nonlinear signed direction in a maximizing family (one direction for the single-sum case), treating every graph coordinate's offset as an independent quotient output. Choose the unary offsets to fix any desired binary bits; the two copies allow precisely any adjacent pair or single admissible level of each signed direction (offsets -k and -k for a pair k,k+1, or -k and 1-k for a singleton k). Select witness offsets using the five-eighths mask H (the central two levels in the single-sum case). Complement-double each graph coordinate and add pair-sum quotient outputs as in §27. The graph residual and pair-sum rows have exactly the doubled graph as their kernel, with dimension |J|. Taking pair sums one does not restrict the choice of original graph coordinates. Encode all quotient outputs injectively by one strictly positive scalar weight vector via separated base 32 place weights with residual rows before pair-sum rows, exactly as in §27 (coordinate differences are bounded by |J|+1<=6; each high positive pair-sum contribution dominates the negative residual contributions). Each signed graph pivot direction has binary differences in {-1,0,1}; it is realized by some two binary vectors by setting its negative coordinates initially to one and positive coordinates to zero. Since these are antichain ideals with equal quotient, the actual scalar collision span is the whole graph kernel, not a larger unexplained rank.

Finally realize the desired slope weights via reciprocal product factors on this antichain: choose primitive reciprocal exponents C on each original/complement coordinate and C+4^i on each original pivot, with B^C>=2^|J|. A raw coefficient is B^(-sum_(excluded vertices)j_v), and along the doubled pivot its slope is 4^i, giving precisely a_i. The unique leading coefficient is one, and every other coefficient is <=2^|J| B^-C<=1. All masks in the maximizing catalogue therefore occur in the SAME positive normalized supplied arithmetic antichain. This proves simultaneous sharpness of all four table totals for the weighted model, including any nonempty finite S as stated. It does not assert an intrinsic optimum for these presented polynomials.

### Transfer and limitations

In particular, more than 54 different odd nonunit S-free representatives in one coefficient profile excludes the five-eighths, three-quarter (at most eight by the same §27 proof) and full (none by §17.132's product law) walls. In dimension d>=6 the published cube spectrum then yields the uniform raw coefficient mass cap 9*2^(d-4) as in §28. Individual terms at the five-eighths wall can have odd raw counts only 1,3,5,15; the common coefficient catalogue can exclude it without requiring any coefficient to have huge digit mass. For S={3}, this yields the literal-one ternary mixed-coefficient bound under the existing quotient-lifting/extraction hypotheses; for arbitrary declared-cost trees it only applies with the affine odd-S-unit grammar above.

The odd-prime hypothesis is essential: if prime 2 is allowed, 1+2^a has odd numerator, so free independent bits no longer force evenness, and stripping powers of two from a representative would make its parity uninformative. No bound of 54 on arbitrary menus including even leaf factors is asserted. Similarly independent choice of the prime exponents in each coefficient rather than a common affine slope would invalidate the common catalogue.

**Complete finite enumeration.** The following code computes the direction-family table and normalized masks, including single-sum families. The bitwise representation for five bits uses the signed 32-bit all-ones mask -1, so assignment number31 is retained.

```javascript
console.log((()=>{
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function dirs(n){let R=[];for(let i=0;i<3**n;i++){let a=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3-1);if(a.filter(Boolean).length<2||a.filter(Boolean).length>3||a.find(Boolean)<0)continue;R.push(a)}return R}
function masks(a){let n=a.length,vals=Array.from({length:1<<n},(_,x)=>a.reduce((s,u,i)=>s+u*(x>>i&1),0)),ret=new Set();for(let k=-n-1;k<=n;k++)for(let e=0;e<=1;e++){let m=0;vals.forEach((v,x)=>{if(v===k||e&&v===k+1)m|=1<<x});if(m)ret.add(m)}return [...ret]}
function normal(m,n){let t=(1<<n)-1;for(let x=0;x<1<<n;x++)if(m>>x&1)t&=x;let z=0;for(let x=0;x<1<<n;x++)if(m>>x&1)z|=1<<(x^t);return z}
function catalogue(n,rows){let F=n===5?-1:(1<<(1<<n))-1,S=new Set([F]);for(let r of rows){let T=new Set();for(let m of S)for(let v of masks(r))if(m&v)T.add(m&v);S=T}let C=new Set();for(let m of S)for(let i=0;i<3**n;i++){let z=m;for(let j=0;j<n;j++){let b=Math.floor(i/3**j)%3;if(b)for(let x=0;x<1<<n;x++)if((x>>j&1)!==b-1)z&=~(1<<x)}let k=pop(z);if(k>1&&k%2)C.add(normal(z,n))}return C}
let answer=[];for(let n=3;n<=4;n++){let R=dirs(n),F=(1<<(1<<n))-1,all=R.map(a=>({a,M:masks(a)})),good=all.flatMap(({a,M},i)=>M.filter(x=>pop(x)===3*(1<<(n-2))).map(x=>({i,a,x}))),target=5*(1<<(n-3)),visited=new Set(),max=-1,example=null,hist={},bands={};for(let i=0;i<good.length;i++)for(let j=i+1;j<good.length;j++){let a=good[i],b=good[j],H=a.x&b.x;if(pop(H)!==target||a.i===b.i||a.a.some((x,k)=>!x&&!b.a[k]))continue;let available=all.map((r,i)=>({r,i})).filter(({r})=>r.M.some(m=>(m&H)===H)).map(x=>x.i),opt=available.filter(i=>i!==a.i&&i!==b.i);for(let k=0;k<1<<opt.length;k++){let ix=[a.i,b.i,...opt.filter((_,i)=>k>>i&1)].sort((a,b)=>a-b),key=ix.join(",");if(visited.has(key))continue;visited.add(key);let rows=ix.map(i=>R[i]),C=catalogue(n,rows);hist[C.size]=(hist[C.size]||0)+1;let band={};for(let m of C)band[pop(m)]=(band[pop(m)]||0)+1;let keyband=JSON.stringify(band);bands[keyband]=(bands[keyband]||0)+1;if(C.size>max){max=C.size;example={rows,mask:H,templates:[...C].sort((a,b)=>a-b)}}}}answer.push({n,families:visited.size,max,hist,bands,example})}for(let n of [4,5]){let rows=[Array(n).fill(1)],C=catalogue(n,rows);answer.push({n,single:true,max:C.size,templates:[...C]})}return answer
})());
```

**Exact weighted controls.** For the four representative mask catalogues, used S={3},{5},{3,5},{3,5,7}, each with 120 deterministic mixed prime-slope vectors having entries in [-4,4]. All 58,560 exact rational S-free representative evaluations had the required odd parity and stayed within their catalogue size. With the separated slope vectors 4^i on each prime, all 16 sharp cardinality controls achieved exactly the table counts, including 54 distinct odd nonunit representatives in each of the four prime menus in the five-coordinate branch. This corroborates the symbolic sharpness proof without needing to expand the exponentially large full graph antichain.

```javascript
console.log((()=>{
let s=904773;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
function val(mask,n,L,S){let E=[];for(let x=0;x<1<<n;x++)if(mask>>x&1)E.push(S.map((p,k)=>L[k].reduce((a,v,i)=>a+v*(x>>i&1),0)));if(!E.length)throw Error("empty");let min=S.map((_,k)=>Math.min(...E.map(e=>e[k])));let u=E.reduce((a,e)=>a+e.reduce((q,v,k)=>q*BigInt(S[k])**BigInt(v-min[k]),1n),0n);for(let p of S)while(u%BigInt(p)===0n)u/=BigInt(p);return u}
let cases=[{"n":3,"max":10,"templates":[11,13,21,35,41,49,84,148,173,181]},{"n":4,"max":36,"templates":[35,49,69,81,131,133,143,161,193,241,273,515,545,769,817,1029,1089,1281,1361,2051,2053,2063,2177,2561,2721,3073,3265,3841,4368,8464,9008,16656,17744,33040,33584,34128]},{"n":4,"max":22,"templates":[279,273,261,259,21,19,7,276,274,262,22,4368,1284,770,84,50,14,5184,4640,1544,104,59520]},{"n":5,"max":54,"templates":[65813,65811,65799,65793,65559,65553,65541,65539,279,273,261,259,21,19,7,65814,65808,65796,65794,65556,65554,65542,276,274,262,22,18290558,16843008,1114128,327684,196610,4368,1284,770,84,50,14,17829888,17040384,16908800,1310784,1179680,393224,5184,4640,1544,104,2129193088,1413496832,840966144,235407360,15204480,59520,1753251840]}];
let checks=0,distinct=[];for(let {n,max,templates} of cases){for(let S of [[3],[5],[3,5],[3,5,7]]){let L=S.map(()=>Array.from({length:n},(_,i)=>4**i));let C=new Set(templates.map(m=>String(val(m,n,L,S))));if(C.size!==max||C.has("1"))throw Error("sharp");distinct.push({n,max,S:S.join(","),count:C.size});for(let k=0;k<120;k++){let R=S.map(()=>Array.from({length:n},()=>rnd(9)-4));let T=new Set();for(let m of templates){let x=val(m,n,R,S);if(x%2n===0n)throw Error("odd");T.add(String(x));checks++}if(T.size>max)throw Error("bound")}}}return {checks,distinct}
})());
```


## 30. Inverse-excess support bound and polynomial high-fiber parallel counting (31 December 2026)

**Exact-state synthesis and overlap audit at `cd876d6d3acfdfda780834a1cf381f5306f96888`.** Checked THEORY.md, both indexes, this note §§24–29, general-tree-state-and-feasibility, gate-count theory, weighted normal form, structural-divisibility-and-reconstruction, sparse-digit chambers and canonical asymptotic polynomial proof §§17.130–133,18–19. Section 24 counts all ideal quotient fibers jointly by supplied collision rank; §§26,28 obtain exceptional supports of size at most three/five at particular large-fiber walls. Canonical §17.133 imports the published affine cube spectrum using order slacks; it does not give a parallel-fiber counting algorithm parameterized by the excess over half. Reviewed [Groenland–Johnston, Corollary 8 and Lemmas 10–11](https://arxiv.org/html/1810.02729): the row-width restriction and a classification of minimal large linear-map shapes (stars) underlie their published cardinality spectrum. This is not a claim that bounded supports of large sections were previously unknown. The extension here is an elementary explicit inverse-excess bound on the union of ALL nonlinear row supports, including order slacks, together with the resulting exact residue-counting and weighted symbolic factorization algorithm for EVERY parallel ideal fiber. It generalizes the special-wall algorithms without requiring a classification of the remaining shapes.

### Uniform support theorem above half

Let A be a rational linear map on binary ideal indicators of any finite poset, with d-dimensional kernel. Fix a set of d original pivot coordinates giving an injective parameterization of all parallel affine fibers. Include every order-slack row x_parent-x_child as in §17.133 (one row per cover for a general poset). In this affine pivot parameterization let J be the union of supports of all slope rows involving at least two distinct pivot coordinates. These slope rows are independent of the affine output y. If some ideal fiber has density

```
rho = |{ideals x: Ax=y}| / 2^d = 1/2 + epsilon,    epsilon>0,
```

then every row slope belongs to {-1,0,1}; every nonlinear row has width at most seven; and

```
epsilon * 2^|J| <= 6.                                      (1)
```

In particular at a dyadic density 1/2+2^-l, |J|<=l+2 (l is an integer). At the exceptional published density 35/64, |J|<=7. At 5/8 the bound recovers |J|<=5; at 9/16 it gives <=6. At 3/4 the stepwise proof below recovers the sharper |J|<=3 because the first row must have width <=3 and no further support-expanding step could preserve that density. At the next dyadic walls it continues logarithmically. Bound (1) is sharp: a single seven-bit sum row admitting the two central Hamming levels has 70/128=35/64 good assignments, J of size seven, and epsilon*2^|J|=6. Extra independent pivots preserve density and J. The dyadic bound is sharp at l=3 (one five-bit central-sum row) and l=4 (two independent three-bit central-sum rows, density (3/4)^2=9/16 and J of size six).

**Proof.** For the given above-half witness any slope outside {-1,0,1} would exclude at least one option on every corresponding pivot-bit edge and cap the density at half. A unary row is therefore either Boolean on the whole parameter cube or would cap density at half; the latter cannot occur. Every nonlinear row has all nonzero slopes +/-1. Complement its negatively signed bits when considering its individual admissibility. On k nonzero variables the admitted fraction is at most

```
f(k) = binom(k+1,floor((k+1)/2))/2^k.
```

This is the maximal sum of two adjacent Hamming layers. It is 3/4 for k=2,3; 5/8 for k=4,5; 35/64 for k=6,7; and below half for k>=8 (see elementary central-binomial monotonicity, also Groenland–Johnston Corollary 8). Thus every nonlinear row has width 2..7.

If there are no nonlinear rows, J is empty and the inequality is immediate. Otherwise greedily select rows that introduce at least one previously unused pivot coordinate, until their support union is exactly J. This selection can ignore rows supported in the current union: omitting them only enlarges the surviving set, and the chosen rows still have final density at least rho. Let p_old be the density of accepted assignments on the current support union; adding a row that introduces s new coordinates has the following exact upper bounds.

- If s>=2, condition on all previously used bits. The constraint on the new bits is one affine sum with s nonzero unit slopes, accepting fraction at most f(s)<=3/4. Hence p_new<=f(s)*p_old.
- If s=1, at least one old coordinate occurs in this nonlinear row. Both values of the new bit are accepted only if the old signed sum equals one particular value. Over ALL old assignments that equality has density at most 1/2 (fix all but one old bit). On each of the other old assignments at most one new-bit value passes. Therefore total accepted density p_new<=p_old/2+(1/2)min(p_old,1/2). Since even the enlarged chosen-row model remains above half, this is p_new<=1/2+(p_old-1/2)/2. Thus each one-new step at least halves the excess over half, at the same time as it increases the support size by exactly one.

The first selected row introduces k=2..7 coordinates with initial density <=f(k). If no later multi-new step occurs (s>=2), the quantity 2^support*(p_old-1/2) never increases over subsequent one-new steps. Its initial maximum over k=2..7 is six, attained at k=7. If a second multi-new step occurs, it must be directly after the first: if a one-new step intervenes, density drops to at most 5/8 and a later multi-new step gives at most 15/32<1/2. Likewise the first multi-new step must introduce only two or three bits, since f(k)<=5/8 for k>=4; the second must also introduce at most three bits or f(s)<=5/8 gives density below half even after an initial 3/4. With two such steps support size is at most six and density at most 9/16, so 2^support*(p_old-1/2)<=4. A third multi-new step would bring density below half. All remaining steps then only halve the excess as they add one bit. Thus at final chosen support J we have the quantity <=6. The true fiber may obey extra ignored rows, hence rho no greater than the chosen-row density. This proves (1). For dyadic epsilon=2^-l, the left quantity is a power of two, at most six and therefore at most four, so |J|<=l+2. For epsilon=3/64 it gives 2^|J|<=128. The examples above attain the stated constants (they can be complement-doubled to positive antichain scalar fibers by the established construction in §§27,29).

### Polynomial algorithm for every parallel fiber and residue query

For a supplied quotient A the slope rows and J can be computed once by rational linear algebra, without knowing a big fiber or enumerating ideals. In particular if some slope is outside {-1,0,1} or some nonlinear row has width>=8, NO ideal fiber can exceed half. Otherwise all fibers exceeding half satisfy rho<=1/2+6/2^|J|; if |J| is too large for a proposed threshold, this is a direct failure certificate. This is a necessary high-density condition, not a sufficient existence test for a big fiber.

Given a promise of a fiber with excess at least epsilon>0, every other affine output y' has an exact counting algorithm as follows.

1. Reject inconsistent Ax=y' by linear algebra; express all original and slack coordinates as affine forms of the fixed pivots. If any intercept cannot yield a binary value, reject. Inspect constant/unary rows; constants either pass or reject and each unary row fixes a bit, leaves it free, or rejects. Retain the combined restrictions.
2. Enumerate at most 2^|J|<=6/epsilon exceptional bit assignments. Keep those satisfying every nonlinear and unary restriction on J. All nonlinear rows are entirely supported in J. Outside J every bit is independent and forced to zero/one or free.
3. If a=number of kept exceptional assignments and f=number of free outside bits, the exact fiber cardinality is a*2^f. Witnesses follow by joining any kept assignment and outside choices. To rank/unrank in pivot order, count the completions of each prefix by filtering the stored exceptional assignments and multiplying the number of remaining free outside choices. Binary prefix decisions give exact rank/unrank in polynomial time in d and 2^|J|, including exponentially large counts.

For one or several additional integer linear resource observations, ask for their residues in a finite product G of residue groups (numerical group size M). Each observation becomes an affine function on pivots, with integer slopes in the high-density setting. The intercept is integral for a nonempty fiber: all original rows have integral slopes, so one admitted binary assignment forces their offsets integral. If offsets are nonintegral reject as in step1. Tabulate the residue of each kept exceptional assignment, with fixed outside bits and the common offset absorbed as a shift. For each free outside bit with residue increment a, replace the current vector h by h+h shifted by a. This is exact because that bit chooses precisely one of the two independent resources increments. Complexity is O(2^|J| poly(input length)+d M poly(bitlength)) using direct circular shifts, counts of O(d) bits, and explicit residue vectors. The general alternative of §24 depends on collision rank via double-exponential moment tables; this above-half structural promise yields a SINGLE-exponential bound in |J|, equivalently polynomial in numerical 1/epsilon, independent of d except polynomial input size. Neither algorithm discovers the actual numerical collision span from arbitrary weights.

Likewise an affine monomial token weight (as in §29) has a representation as a shared-offset monomial times a product of independent binomials times a sum of <=6/epsilon exceptional monomials. This is a compact factored symbolic coefficient representation; evaluating enormous integer powers still requires output-size work, and arbitrary declared weighted trees require a separate affine-token normalization. For actual numerical carry constraints, this algorithm computes exact supplied quotient fibers, not necessarily positions of the carries after collecting and shifting.

**Exact controls.** Tested 2,379 affine-form models on 2..12 pivots, including arbitrary integer rows, single central-sum extremizers, one/two-center stars and two disjoint three-bit sums. In 160 above-half cases all slope/width and support bounds matched; six cases attained the constant six. For each high-density model tested six parallel offsets, with deterministic integer resource weights and moduli 1..13. All 960 parallel counts and all 6,744 residue-vector entries from the exceptional enumeration plus shift recurrence matched full cube enumeration. The controls enumerate affine-row predicates rather than requiring a forest, and thus also test the order-slack formulation as a special case.

```javascript
console.log((()=>{
let s=201143;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
function count(d,R,C){let M=[];for(let x=0;x<1<<d;x++){let ok=true;for(let k=0;k<R.length;k++){let t=C[k]+R[k].reduce((v,a,i)=>v+a*(x>>i&1),0);if(t!==0&&t!==1){ok=false;break}}if(ok)M.push(x)}return M}
function shape(d,R){let W=new Set(),bad=false;for(let a of R){if(a.some(x=>x!==0&&x!==1&&x!==-1))bad=true;let v=a.map((x,i)=>x?i:-1).filter(x=>x>=0);if(v.length>=8)bad=true;if(v.length>=2)v.forEach(i=>W.add(i))}return {W:[...W],bad}}
function fast(d,R,C,W,w,m){let bit=Array(d).fill(-1),multi=[],out=Array(m).fill(0);for(let k=0;k<R.length;k++){let row=R[k],ix=row.map((v,i)=>v?i:-1).filter(i=>i>=0);if(ix.length===0){if(![0,1].includes(C[k]))return out}else if(ix.length===1){let i=ix[0],allowed=[0,1].filter(b=>[0,1].includes(C[k]+row[i]*b));if(!allowed.length)return out;if(allowed.length===1){if(bit[i]!==-1&&bit[i]!==allowed[0])return out;bit[i]=allowed[0]}}else multi.push(k)}
for(let x=0;x<1<<W.length;x++){let v=Array(d).fill(0);W.forEach((j,k)=>v[j]=x>>k&1);if(W.some(j=>bit[j]>=0&&bit[j]!==v[j]))continue;if(multi.some(k=>![0,1].includes(C[k]+R[k].reduce((a,b,i)=>a+b*v[i],0))))continue;let t=W.reduce((a,i)=>a+w[i]*v[i],0);out[(t%m+m)%m]++}
for(let i=0;i<d;i++)if(!W.includes(i)){let z=((w[i]%m)+m)%m;let q=out.map((_,j)=>out[(j-z+m)%m]);if(bit[i]===1)out=q;else if(bit[i]===-1)out=out.map((x,j)=>x+q[j])}return out}
let tested=0,hi=0,parallel=0,sharp=0,maxprod=0,entries=0;
function test(d,R,C){let M=count(d,R,C),D=1<<d;tested++;if(M.length*2<=D)return;hi++;let {W,bad}=shape(d,R);let k=W.length,prod=(1<<k)*(2*M.length-D);if(bad||prod>12*D)throw Error("bound");if(prod===12*D)sharp++;maxprod=Math.max(maxprod,prod/(2*D));for(let j=0;j<6;j++){let Q=j===0?C:R.map(a=>rnd(9)-4),w=Array.from({length:d},()=>rnd(25)-12),m=1+rnd(13),res=Array(m).fill(0);for(let x of count(d,R,Q)){let t=w.reduce((a,b,i)=>a+b*(x>>i&1),0);res[(t%m+m)%m]++}let z=fast(d,R,Q,W,w,m);if(z.some((a,i)=>a!==res[i]))throw Error("DP");parallel++;entries+=m}}
for(let k=0;k<2300;k++){let d=2+rnd(10),r=1+rnd(5),R=Array.from({length:r},()=>Array.from({length:d},()=>rnd(5)===0?rnd(5)-2:(rnd(3)===0?(rnd(2)?1:-1):0))),C=R.map(a=>rnd(5)-2);test(d,R,C)}
for(let d=2;d<=12;d++){for(let k=2;k<=Math.min(7,d);k++)test(d,[Array.from({length:d},(_,i)=>i<k?1:0)],[-Math.floor((k-1)/2)]);for(let type of [1,2]){if(d<=type)continue;let R=[];for(let j=type;j<d;j++)R.push(Array.from({length:d},(_,i)=>i<type||i===j?1:0));test(d,R,R.map(()=>type===1?0:-1))}}
for(let d=6;d<=12;d++){let R=[Array.from({length:d},(_,i)=>i<3?1:0),Array.from({length:d},(_,i)=>i>=3&&i<6?1:0)];test(d,R,[-1,-1])}
return {tested,hi,parallel,entries,sharp,maxprod}
})());
```

The proof gives a general FPT state reduction for all above-half quotient chambers with explicit excess; finer all-fiber spectra and odd-prime numerator catalogues at lower dyadic walls can now be obtained by finite exceptional-row enumeration. The previous special-wall exact results remain stronger where they specify those spectra and catalogues.


## 31. Nine-sixteenths quotient wall: exact exceptional families and sharp 128-orbit catalogue (31 December 2026)

**Cross-lane swarm, literature and overlap audit at `f99e86e424b4a220bafac36960fb2dc7d4510dee`.** Inspected the complete project roster (19 ordinary chats, one Work, zero supported sends); independent synthesis. Checked THEORY.md, both indexes, this note §§24–30, canonical asymptotic proof §§17.130–133, weighted normal form, exact general-tree-state-and-feasibility, sparse-digit chambers, fixed-defect ranks and canonical digit map. The numerical value 9/16 of cube capacity, and disjoint three-quarter examples, are existing [Groenland–Johnston Theorems 1/9](https://arxiv.org/html/1810.02729) (also see canonical high-count grammar: two independent K_2 blocks). The order-slack lift is §17.133, and §30 bounds exceptional support by six at 9/16. Neither a classification of all shared nonlinear direction families at THIS wall nor its 128 odd-unit orbit bound is in those results. The new step is a complete finite exceptional-state proof and simultaneous weighted coefficient catalogue using §§27–30, not a new isolated cube cardinality result.

### Exact finite state classification

Let A be the fixed rational quotient map on order-ideal indicators of a finite poset (all cover slacks appended), with d-dimensional kernel. Suppose some fiber has exactly 9*2^(d-4) admitted indicators. Section 30 implies that the union J of nonlinear pivot-row supports has size n<=6; n>=4 because the density must have denominator dividing 2^n and is 9/16. Every row slope is in {-1,0,1}, and no nonlinear row can have more than five nonzero coordinates (six or seven admit at most 35/64<9/16). Constants and unary rows are Boolean everywhere at this witness. The remaining free pivots outside J are uncoupled in every parallel fiber.

The exact finite family table below uses no prescribed forest shape; original rows and all slack rows are treated equally. Sign-normalize each nonlinear direction by requiring its first nonzero entry positive; sign reversal simply reflects its allowed adjacent level interval. For each n=4,5,6 enumerate every such direction of support 2..5 and its masks on the n-bit cube. A row mask admissible at the witness must have size at least 9*2^(n-4). Form all intersections of these masks, starting from the full cube, discarding states below the target and deduplicating the remaining bitmasks. Pruning is exact by monotonicity of intersections. Retain those with target cardinality and with every coordinate essential to their membership predicate. This last test exactly enforces support union J: if a nonlinear row used any coordinate on which the witness predicate did not depend, the projection of that row's forbidden set after dropping that coordinate would have density >=1/2 (both bit values can pass only at a prescribed signed sum of the other nonzero coordinates). But the witness predicate on those remaining bits has density 9/16>1/2 and cannot avoid that forbidden projection. Thus every variable in J must be essential.

For each retained witness mask H, list all directions that possess an admissible mask containing H. Enumerate subsets of those directions, and retain a direction family precisely if a choice of row masks containing H has intersection exactly H. Multiple parallel copies of a direction need not be listed separately at this stage: two distinct adjacent intervals intersect in at most one level, whose size is <=half capacity, so a high witness cannot use two different passing masks of the same direction. Deduplicate these direction families over witness masks. This is an exhaustive finite calculation with at most 64-bit bitmasks; it includes any possible actual map's direction family, and every abstract family is realizable by graph coordinates as below.

In any other parallel fiber of a given such family, each direction imposes a singleton or adjacent allowed level interval (or impossible), because repeated rows can intersect intervals. Unary constraints fix an arbitrary subset of bits. Enumerate the resulting masks; this includes every true parallel fiber even if some independent offset combinations are not attainable for a particular map. The complete table, computed by the included finite algorithm, is:

| n | retained intersection states (including larger counts) | essential nine-sixteenths witness masks | distinct direction families | nonempty exceptional fiber sizes | max odd nonunit mask catalogue |
|---:|---:|---:|---:|---|---:|
| 4 | 857 | 560 | 268 | 1,2,3,4,5,6,7,8,9 | 38 |
| 5 | 4,417 | 720 | 640 | 1,2,3,4,5,6,7,8,9,10,12,18 | 128 |
| 6 | 15,037 | 160 | 160 | 1,2,3,4,6,8,9,12,16,18,24,36 | 80 |

Here the last column counts distinct odd non-singleton masks after translating all fixed-one bits to zero, as in §29, for ONE common direction family, maximized over families. For clarity, the per-family distributions of these maxima/counts (number of families) are n=4: 8(12),32(176),38(80); n=5: 26(80),98(400),128(160); n=6:80(160). In particular, all parallel fibers have cardinality 2^k*m where the odd part m is in {1,3,5,7,9}. The uniform maximum is nine sixteenths, since every exceptional size in the table is <=9*2^(n-4). This is a joint constraint not implied by the dimension-only published size list.

In the six-coordinate branch there is also an elementary structure proof: the greedy support argument §30 reaches six bits only with two multi-new steps of three bits each at density (3/4)^2, or with a five-bit first row and one new bit. The latter cannot preserve 9/16: equality in the one-new step requires a half-cube of doubly admitted old assignments contained in the five-bit central two layers. Such a half-cube of a signed sum uses one or two old bits (only central binomials of widths one/two have probability half); fixing those bits cannot force the remaining >=3 bits to stay in two adjacent central levels. In the former branch, conditional three-bit admissibility of the second row must be exactly 3/4 on every admitted first-row assignment. Its old-coordinate contribution is therefore constant, because a three-bit row has a unique central two-level window. The first row's six vertices span its three-dimensional affine space (>half), forcing all old coefficients of the second row to vanish. The rows are disjoint triples. Any other nonlinear row mixing both groups would range over at least three integer values on their Cartesian product, since each nonconstant linear contribution on either full-dimensional group takes two or more integer values. It cannot remain Boolean on that witness. Within each group the §26 directions are unique up to sign. This agrees with the finite table's 160 direction families and product structure; two independent three-quarter 8-catalogues yield (8+1)^2-1=80.

### Weighted odd-unit extension and sharpness

Apply precisely the affine odd-prime monomial token model and S-free orbit representative N_S of §29. Every collected coefficient factors over independent free external bits and the exceptional mask; an odd representative forces no free outside bits, since every independent binomial has even numerator. Its exceptional cardinality must be odd; singleton gives only representative one. Translating fixed-one bits to zero multiplies the coefficient by an S-unit. Thus the finite table is an exact sharp upper bound of 128 on the number of distinct odd nonunit S-free representatives in a normalized profile on the nine-sixteenths wall, with the stronger subsidiary bounds 38/80 when n=4/6.

For n=5 a maximizing family consists of three signed triples (1,0,0,-1,-1), (0,1,0,-1,-1), (0,0,1,-1,-1). It has 64 normalized masks of size3, 48 of size5, and 16 of size9, totaling128. Construct a positive-weight scalar graph antichain as in §29: pivot bits, one unary duplicate per bit, two graph copies per nonlinear row, complement-double coordinates; use residual graph outputs plus pair sums with base-32 place weights (max output difference <=6). The desired direction family has a nine-sixteenths witness (the enumerated H); independent graph offsets realize each allowed singleton/adjacent level and fixed-bit mask. Each graph pivot direction is a signed binary difference, so the actual collision span is the supplied span. For any nonempty set S of odd primes, use primitive reciprocal base B=prod_(p in S)p and common slope 4^i on pivot i (add it to that original reciprocal exponent relative to its complement). Choose the common reciprocal offset C so B^C>=2^n. All nonleading coefficients are <=1 and leading coefficient is1 by positivity. The powers 4^i distinguish all signed difference vectors, so distinct normalized masks produce distinct N_S representatives: after subtracting minimum exponent the base-B expansion has distinct unit digits and constant1, hence coprime to S. This proves simultaneously sharp 38,128,80 as realized by the corresponding maximizing families. The construction is not an intrinsic minimum-cost assertion.

**New global consequence.** If >128 distinct odd nonunit representatives coexist in a coefficient profile, the full, three-quarter, five-eighths and nine-sixteenths walls are all impossible (previous sharp maxima none,8,54,128). Also an odd canonical ternary digit mass >15 rules out all four walls, since their odd raw counts are respectively at most 1,3,15,9. For d>=6 the next entry of the published large-cardinality spectrum is 35*2^(d-6), not 17*2^(d-5); hence EVERY raw coefficient count is at most 35/64 of capacity under these joint exclusions and the earlier support-lifting hypotheses. This is a structural screen for the supplied normalized literal-one/weighted model, not an unconditional integer-complexity bound. Odd-prime assumptions for orbit counts remain essential.

**Complete finite replay (BigInt masks).** The following code implements the full intersection closure, direction-family enumeration, all possible later interval masks and unary restrictions, and counts the normalized odd masks. This is exhaustive finite proof of the table, not a random search.

```javascript
console.log((()=>{
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function rows(n){let R=[],F=(1n<<BigInt(1<<n))-1n;for(let i=0;i<3**n;i++){let a=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3-1),k=a.filter(Boolean).length;if(k<2||k>5||a.find(Boolean)<0)continue;let vals=Array.from({length:1<<n},(_,x)=>a.reduce((s,u,j)=>s+u*(x>>j&1),0)),M=[],V=new Set();for(let lo=-n;lo<=n;lo++)for(let e=0;e<=1;e++){let m=0n;vals.forEach((v,x)=>{if(v===lo||e&&v===lo+1)m|=1n<<BigInt(x)});if(m)V.add(m);if(pop(m)>=9*(1<<(n-4)))M.push(m)}if(M.length)R.push({a,M:[...new Set(M)],V:[...V]})}return{R,F}}
function normal(m,n){let t=(1<<n)-1;for(let x=0;x<1<<n;x++)if((m>>BigInt(x))&1n)t&=x;let z=0n;for(let x=0;x<1<<n;x++)if((m>>BigInt(x))&1n)z|=1n<<BigInt(x^t);return z}
function unary(n,F){let U=[F];for(let j=0;j<n;j++){let z=0n;for(let x=0;x<1<<n;x++)if(x>>j&1)z|=1n<<BigInt(x);U=U.flatMap(u=>[u,u&z,u&(F^z)])}return U}
function catalogue(n,F,U,R){let Q=new Set([F]);for(let r of R){let V=new Set();for(let m of Q)for(let v of r.V)if(m&v)V.add(m&v);Q=V}let C=new Set(),sizes=new Set();for(let m of Q)for(let u of U){let z=m&u,k=pop(z);if(k)sizes.add(k);if(k>1&&k%2)C.add(normal(z,n))}let bands={};for(let v of C){let k=pop(v);bands[k]=(bands[k]||0)+1}return {C,sizes,bands}}
let result=[];for(let n=4;n<=6;n++){let {R,F}=rows(n),target=9*(1<<(n-4)),M=[...new Set(R.flatMap(r=>r.M))],seen=new Set([F]),queue=[F];for(let i=0;i<queue.length;i++){let x=queue[i];if(pop(x)===target)continue;for(let m of M){let z=x&m;if(pop(z)<target||seen.has(z))continue;seen.add(z);queue.push(z)}}let U=unary(n,F),fam=new Map(),targets=0,compatmax=0;for(let H of queue){if(pop(H)!==target)continue;let essential=Array.from({length:n},(_,j)=>{for(let x=0;x<1<<n;x++)if(((H>>BigInt(x))&1n)!==((H>>BigInt(x^(1<<j)))&1n))return true;return false});if(!essential.every(Boolean))continue;targets++;let avail=R.map((r,i)=>({...r,i})).filter(r=>r.M.some(m=>(m&H)===H));compatmax=Math.max(compatmax,avail.length);for(let ma=1;ma<1<<avail.length;ma++){let Q=avail.filter((r,i)=>ma>>i&1),key=Q.map(r=>r.i).join(",");if(fam.has(key))continue;let possible=new Set([F]);for(let r of Q){let V=new Set();for(let m of possible)for(let v of r.M)if((v&H)===H)V.add(m&v);possible=V}if(!possible.has(H))continue;fam.set(key,Q)}}
let max=-1,example=null,bands={},sizes=new Set(),hist={};for(let Q of fam.values()){let r=catalogue(n,F,U,Q);for(let k of r.sizes)sizes.add(k);let c=r.C.size;hist[c]=(hist[c]||0)+1;if(c>max){max=c;example={rows:Q.map(r=>r.a),bands:r.bands,templates:[...r.C].map(String)}}let key=JSON.stringify(r.bands);bands[key]=(bands[key]||0)+1}
result.push({n,states:seen.size,targets,compatmax,families:fam.size,max,sizes:[...sizes].sort((a,b)=>a-b),hist,bands,example})}return result
})());
```

**Weighted controls.** On the maximizing catalogues, checked 49,200 mixed affine slope evaluations over S={3},{5},{3,5},{3,5,7}; exact orbit parity held. The twelve separated slope constructions produced respectively 38,128,80 distinct odd nonunit representatives in all four prime menus. Replay uses exact arbitrary integers.

```javascript
console.log((()=>{
let s=416981;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
function val(mask,n,L,S){let E=[];for(let x=0;x<1<<n;x++)if((mask>>BigInt(x))&1n)E.push(S.map((p,k)=>L[k].reduce((a,v,i)=>a+v*(x>>i&1),0)));let min=S.map((_,k)=>Math.min(...E.map(v=>v[k])));let u=E.reduce((a,e)=>a+e.reduce((q,v,k)=>q*BigInt(S[k])**BigInt(v-min[k]),1n),0n);for(let p of S)while(u%BigInt(p)===0n)u/=BigInt(p);return u}
let cases=[{"n":4,"max":38,"templates":["241","3841","49","769","81","1281","4368","193","3073","16656","17744","69","1029","161","2561","8464","33040","34128","133","2053","9008","35","515","33584","131","2051","4081","817","1361","273","36848","143","2063","3265","1089","2721","545","2177"]},{"n":5,"max":128,"templates":["65281","16711681","3841","983041","13057","3342337","769","196609","21761","5570561","1281","327681","4353","1114113","16843008","61441","15728641","12289","3145729","20481","5242881","268501248","269553920","4113","1048593","52225","13369345","3073","786433","17409","4456449","67174656","49153","12582913","1073807616","1074860288","16401","4194321","67437824","1029","262149","1074070784","16389","4194309","1079334144","16469","4194389","43521","11141121","2561","655361","8705","2228225","33620224","40961","10485761","536936704","537989376","8209","2097169","34817","8912897","134283520","2147549440","2148602112","32785","8388625","134546688","2053","524293","2147812608","32773","8388613","2153075968","32853","8388693","33751808","515","131075","537068288","8195","2097155","540226304","8243","2097203","134415104","2051","524291","2147681024","32771","8388611","2150839040","32819","8388659","135204608","2063","524303","2148470528","32783","8388623","33023","8388863","986881","3355393","197377","5592321","328961","1118465","65793","15790081","3158017","5263361","1052673","13421569","789505","4473857","263169","12632065","4210689","11184641","657921","2236929","131585","10526721","2105345","8947713","526337","8421377"]},{"n":6,"max":80,"templates":["81","1281","4368","16656","69","1029","273","1089","196609","12884901889","281479271743488","15925329","1043677053009","251856129","16505559319809","858788112","56281251451152","22799821011222528","360574947103408128","1229501458975555584","3274719504","214610925863184","4688318750159536128","13566021","889058230341","202310661","13258564043781","53674257","3517578215697","19422069750300672","289642170624049152","76843841185972224","214107201","14031658157121","306530926928658432","562954248454144","45599294124785664","721144392269758464","2458984157247700992","9376565962252222464","38843843143335936","579279921659314176","153686509827981312","613057176566562816","131075","8589934595","4295032833","10617075","695784702195","167907075","11003706216195","572535600","37520834310960","347897659473","5501937059073","18760703414544","2183185200","143073950614320","71538066866448","9044175","592705487055","134876175","8839042698255","35783475","2345052144435","296357265477","4419588785157","1172543963409","142740675","9354438773955","4677290755137","8590065665","695795318865","11003874116865","37521406824720","143076133716240","592714530885","8839177569285","2345087926545","9354581509185"]}],checks=0,sharp=[];
for(let {n,max,templates} of cases){templates=templates.map(BigInt);for(let S of [[3],[5],[3,5],[3,5,7]]){let L=S.map(()=>Array.from({length:n},(_,i)=>4**i));let C=new Set(templates.map(m=>String(val(m,n,L,S))));if(C.size!==max||C.has("1"))throw Error("sharp");sharp.push({n,S:S.join(","),count:C.size});for(let k=0;k<50;k++){let R=S.map(()=>Array.from({length:n},()=>rnd(9)-4));for(let m of templates){let x=val(m,n,R,S);if(x%2n===0n)throw Error("odd");checks++}}}}return {checks,sharp}
})());
```

Next general dependency: the exceptional 35/64 wall has <=7 active pivots by §30 and can be treated by a similar intersection closure, but its exact parallel family/coefficient catalogue is not claimed here.


## 32. Exceptional thirty-five-sixty-fourths wall: single signed sum and sharp 328-orbit catalogue (31 December 2026)

**General bounds and overlap audit at `dc7887395445e6812824aed86fa92e093001c82f`.** Checked THEORY.md, both indexes, this note §§26–31, the canonical asymptotic proof §§17.131–133, fixed-defect rank shells, sparse-digit chambers, canonical digit map, weighted normal form and cube-first-collision-and-reflection. The exceptional cardinality 35*2^(d-6) is the published item in [Groenland–Johnston Theorem 1](https://arxiv.org/html/1810.02729); their Lemma 7 and Corollary 8 already give the single signed-row binomial counts and six/seven-bit central extrema. Canonical §17.133 explicitly imports this dimension-only value and its positive realization; §30 bounds the exceptional support by seven, and §31 treats 9/16 but leaves 35/64 open. The new statement proves that **the entire shared nonlinear direction family MUST be one signed sum** at the exceptional wall, not just that a single sum can achieve the known cardinality. The joint parallel-fiber spectrum and sharp common orbit counts follow; the published isolated cube cardinalities are not claimed as new.

### Complete direction rigidity

Let A be a rational quotient map on ideal indicators with d-dimensional kernel, using original pivot coordinates and the order-slack lift of §17.133. Suppose some fiber has exactly 35*2^(d-6) ideal indicators. Then d>=6 and the set J of pivot coordinates participating in nonlinear slope rows has n=6 or7 elements. Indeed §30 gives n<=7; the density 35/64 has reduced denominator64, forcing n>=6. Every nonlinear slope row is (up to sign) a SAME signed unit sum on all J, and every other row is Boolean constant or unary at the witness. Consequently every parallel fiber consists of free/fixed binary coordinates outside J and on J a single signed sum allowed to lie in a singleton/adjacent pair of levels (after unary fixes). In particular the uniform maximum raw cardinality is 35*2^(d-6).

**Proof of the compulsory wide row.** If n=7, equality holds in the bound epsilon*2^n<=6 of §30. Its proof shows that the first support-expanding row must have width seven: the other initial widths have smaller initial product and two multi-new rows have product at most four. If n=6 assume, for contradiction, that all nonlinear row widths are at most five. In the greedy proof of §30 choose a first row of maximum width k.

If k=5, to reach six active coordinates a later row must introduce one new bit. The first five-bit row must admit the full central layers 2,3 (size20); any other window allows at most half. For the second row to leave at least35 assignments among the 40 possible accepted old/new combinations, at least15 of the 20 old assignments must admit both values of the new bit. But that double-admission condition is one fixed signed sum on 1..4 of the old bits. If the old support has three/four bits, at most12 of all 32 old assignments can satisfy a fixed sum (central binomial count). If it has one bit, exactly10 of the 20 central-layer assignments can satisfy a fixed value. If it has two bits, the admissibility is either one corner or two opposite corners; for a specified two-bit corner with count one the remaining three bits have six allowed completions, versus four completions for counts zero or two. Thus at most12 old central-layer assignments can admit both options. Contradiction.

If k=4, the first row's density is at most5/8, preventing any later multi-new step (two or more new bits) while above half. At least two single-new steps are needed to reach six variables, yielding density at most 1/2+(1/8)/4=17/32<35/64. If k<=3, a single multi-new step followed by enough single-new steps gives at most 1/2+(1/4)/8=17/32 at six variables. In the case with two multi-new steps, §30 requires them to be the first two, with at most three new bits each. After two such steps density is at most9/16, so a later single-new step would reduce density to <=17/32. Hence the only possibility is exactly two steps introducing three bits each. Since all row widths are <=3, these rows have disjoint supports. They must both admit their full central layers (otherwise fewer than35 assignments survive); this leaves 36 configurations, the product of two three-bit central six-vertex sets.

No further affine row can reduce that specific product to exactly35. The product is invariant under simultaneous bit complementation. For any integer-slope linear form, complementation reflects its value about one common midpoint. If an adjacent two-level window admits35 of the36 configurations, its reflected window admits35 as well. If the windows are equal, the rejected set is complement-invariant and has even cardinality (complement has no fixed binary vertex), impossible for a single deletion. If they differ, their intersection has at most one integer level; at least34 configurations must lie on that one level. But any nonconstant form has a nonzero slope at some bit, and the product contains twelve disjoint edges in that bit direction (two edges in the corresponding central triple times six points in the other triple). A single level can meet at most one endpoint of each edge, hence at most24 configurations, contradiction. A constant form cannot remove exactly one either. Since any further row causing a strict reduction must thus leave <=34, no conjunction can give exactly35. All possibilities without a width-six row have been excluded.

**Uniqueness of the wide sum direction.** With n=6 or7 a width-n row must attain its maximum (35 of64 or70 of128 configurations), and hence its allowed set equals the entire witness. Complement its pivot signs to orient the signed sum positively. For n6 the accepted layers are 2,3 (or their reflection 3,4); for n7 they are 3,4. No proper-support nonlinear row can be redundant on these layers. The projection onto an (n-1)-coordinate subset misses just 7 of32 assignments (n6, projecting layers2,3) or14 of64 (n7); these fractions both equal7/32<1/4. Projections onto smaller subsets miss at most the same fraction, because projecting a forbidden predicate can only reduce the fraction of assignments with no allowed extension. A Boolean acceptance row of width >=2 excludes at least one quarter of all assignments to its support. Its forbidden set therefore cannot be contained in the unextendible assignments of any proper subset. Thus all nonlinear rows have full support J. Their accepted sets necessarily coincide with the witness (each has max density35/64). For n6, one-bit marginal counts of the signed layer pair are 15/35 or20/35, determining sign orientation up to simultaneous reflection. For n7, the pairwise bit-agreement count on central layers3,4 is30/70 for equal sign orientations and40/70 for opposite sign orientations (both-zero and both-one contribute 15 each before sign reflection). These counts determine all relative signs. Hence every nonlinear slope is the same or its negative. This includes slack rows, so there is no additional order coupling. The claimed common parallel product structure follows.

### Parallel spectrum and sharp odd-unit catalogue

For any other fiber, after fixing unary restrictions, let k<=n exceptional bits remain free. Their permitted mask is a singleton or two adjacent Hamming levels on k bits. Thus all cardinalities are sums of one/two adjacent binomial coefficients of order k, multiplied by a power of two for free outside bits. For k<=7 the common odd parts belong to {1,3,5,7,15,21,35}. In particular odd part nine is impossible jointly with the exceptional wall, even though nine is in the ordinary small-section spectrum.

Use the affine odd-prime monomial weight model of §29. Odd nonunit S-free numerator representatives require no free outside bits and an odd exceptional mask of more than one assignment. Translation by resetting fixed bits to zero preserves the S-free representative. For each k, count the odd masks on k free bits; each choice of the k-bit subset of J yields the same list of possible levels. For k<=5 the lists are those of §29. For k=6 the binomial row is (1,6,15,20,15,6,1): single odd nontrivial layers 2,4 have count15, and adjacent pairs have counts7,21,35,35,21,7. For k=7 the row is (1,7,21,35,35,21,7,1): the six non-end single layers are odd and adjacent pairs are even. Thus the sharp global odd nonunit orbit catalogue is

| n | size3 | size5 | size7 | size15 | size21 | size35 | max distinct odd nonunit S-free representatives |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 6 | 70 | 42 | 2 | 14 | 2 | 2 | 132 |
| 7 | 112 | 112 | 16 | 56 | 16 | 16 | 328 |

Each surviving non-singleton mask genuinely varies all its free coordinates (with k>=2); different masks and subsets therefore remain distinct after resetting fixed bits. The upper bound is sharp for every nonempty finite set S of odd primes by the graph construction and exponent-separation argument of §29: include unary duplicate coordinates and two copies of the full sum row, complement-double; quotient offsets realize any unary fixes and singleton/adjacent sum levels, giving the central high witness. Positive scalar weights encode the residual and pair-sum outputs with separated place values. Let B=prod_(p in S)p and primitive reciprocal exponents give slopes 4^i, so base-B expansion of the normalized mask sum has distinct unit digits, constant one, and different normalized masks yield distinct representatives. Choose the common reciprocal depth so the full product is normalized (leading1, all other coefficients <=1). This is sharpness in the supplied arithmetic monomial model, not an asserted intrinsic minimum presentation.

### New global coefficient bound

In the normalized ternary grammar, an odd numerator representative with canonical digit mass >35 or more than328 distinct odd nonunit numerators excludes this exceptional branch as well as all four larger walls (full, 3/4, 5/8, 9/16, whose sharp catalogue maxima are 0,8,54,128). Raw count data may give other joint exclusions, e.g. a known odd raw count with odd part nine contradicts the 35/64 branch. Once all five upper walls are excluded, the next published cube size for d>=6 is 17*2^(d-5), and the uniform raw-token cap is 17/32 of capacity. This follows from [Groenland–Johnston Theorem 1](https://arxiv.org/html/1810.02729) and §17.133's order-slack transfer; it is a simultaneous shape restriction on normalized coefficient profiles. Apply to a literal-one asymptotic intercept only under the canonical quotient and extraction hypotheses. In arbitrary weighted trees, the odd representative claims require the odd-prime affine monomial model explicitly.

**Exact independent finite checks.** A complete 6-bit intersection closure, using every high signed-row mask and all compatible shared direction families as in §31, found 15,101 intersection states above the >=35 threshold, 64 essential size35 mask witnesses, each with exactly one compatible direction, and 32 sign-normalized width-six families (all single-sum). Each yielded exactly 132 masks with the stated size bands. This independently corroborates the analytic compulsory-row proof. The following code replays the complete six-bit control.

```javascript
console.log((()=>{
const lookup=Uint8Array.from({length:65536},(_,i)=>i.toString(2).split('1').length-1);function pop(x){let n=0;while(x){n+=lookup[Number(x&65535n)];x>>=16n}return n}
function rows(n){let R=[],F=(1n<<BigInt(1<<n))-1n;for(let i=0;i<3**n;i++){let a=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3-1),k=a.filter(Boolean).length;if(k<2||k>6||a.find(Boolean)<0)continue;let vals=Array.from({length:1<<n},(_,x)=>a.reduce((s,u,j)=>s+u*(x>>j&1),0)),M=[],V=new Set();for(let lo=-n;lo<=n;lo++)for(let e=0;e<=1;e++){let m=0n;vals.forEach((v,x)=>{if(v===lo||e&&v===lo+1)m|=1n<<BigInt(x)});if(m)V.add(m);if(pop(m)>=35*(1<<(n-6)))M.push(m)}if(M.length)R.push({a,M:[...new Set(M)],V:[...V]})}return{R,F}}
function normal(m,n){let t=(1<<n)-1;for(let x=0;x<1<<n;x++)if((m>>BigInt(x))&1n)t&=x;let z=0n;for(let x=0;x<1<<n;x++)if((m>>BigInt(x))&1n)z|=1n<<BigInt(x^t);return z}
function unary(n,F){let U=[F];for(let j=0;j<n;j++){let z=0n;for(let x=0;x<1<<n;x++)if(x>>j&1)z|=1n<<BigInt(x);U=U.flatMap(u=>[u,u&z,u&(F^z)])}return U}
function catalogue(n,F,U,R){let Q=new Set([F]);for(let r of R){let V=new Set();for(let m of Q)for(let v of r.V)if(m&v)V.add(m&v);Q=V}let C=new Set(),sizes=new Set();for(let m of Q)for(let u of U){let z=m&u,k=pop(z);if(k)sizes.add(k);if(k>1&&k%2)C.add(normal(z,n))}let bands={};for(let v of C){let k=pop(v);bands[k]=(bands[k]||0)+1}return {C,sizes,bands}}
let result=[];for(let n=6;n<=6;n++){let {R,F}=rows(n),target=35*(1<<(n-6)),M=[...new Set(R.flatMap(r=>r.M))],seen=new Set([F]),queue=[F];for(let i=0;i<queue.length;i++){let x=queue[i];if(pop(x)===target)continue;for(let m of M){let z=x&m;if(pop(z)<target||seen.has(z))continue;seen.add(z);queue.push(z)}}let U=unary(n,F),fam=new Map(),targets=0,compatmax=0;for(let H of queue){if(pop(H)!==target)continue;let essential=Array.from({length:n},(_,j)=>{for(let x=0;x<1<<n;x++)if(((H>>BigInt(x))&1n)!==((H>>BigInt(x^(1<<j)))&1n))return true;return false});if(!essential.every(Boolean))continue;targets++;let avail=R.map((r,i)=>({...r,i})).filter(r=>r.M.some(m=>(m&H)===H));compatmax=Math.max(compatmax,avail.length);for(let ma=1;ma<1<<avail.length;ma++){let Q=avail.filter((r,i)=>ma>>i&1),key=Q.map(r=>r.i).join(",");if(fam.has(key))continue;let possible=new Set([F]);for(let r of Q){let V=new Set();for(let m of possible)for(let v of r.M)if((v&H)===H)V.add(m&v);possible=V}if(!possible.has(H))continue;fam.set(key,Q)}}
let max=-1,example=null,bands={},sizes=new Set(),hist={};for(let Q of fam.values()){let r=catalogue(n,F,U,Q);for(let k of r.sizes)sizes.add(k);let c=r.C.size;hist[c]=(hist[c]||0)+1;if(c>max){max=c;example={rows:Q.map(r=>r.a),bands:r.bands,templates:[...r.C].map(String)}}let key=JSON.stringify(r.bands);bands[key]=(bands[key]||0)+1}
result.push({n,states:seen.size,targets,compatmax,families:fam.size,max,sizes:[...sizes].sort((a,b)=>a-b),hist,bands,example})}return result
})());
```

For six/seven bits the direct single-sum mask enumeration and exact weighted S-free controls replay below. All catalogue sizes matched; 92,000 multivariate odd-prime rational evaluations had the expected odd parity, and the separated base slope lists gave exactly132 and328 different exponents-normalized representatives.

```javascript
console.log((()=>{
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function masks(n){let C=new Set(),bands={};for(let i=0;i<3**n;i++){let free=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3);let X=[];for(let x=0;x<1<<n;x++)if(free.every((b,j)=>b===0||(x>>j&1)===b-1))X.push(x);for(let a=-1;a<=n;a++)for(let e=0;e<=1;e++){let Y=X.filter(x=>{let k=pop(BigInt(x));return k===a||e&&k===a+1});if(Y.length<=1||Y.length%2===0)continue;let z=Y.reduce((u,v)=>u&v,(1<<n)-1),m=0n;for(let x of Y)m|=1n<<BigInt(x^z);C.add(m)}}for(let m of C){let k=pop(m);bands[k]=(bands[k]||0)+1}return {n,count:C.size,bands,templates:[...C].map(String)}}
return [masks(6),masks(7)]
})());
```
```javascript
console.log((()=>{
let s=70939;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
function val(mask,n,L,S){let E=[];for(let x=0;x<1<<n;x++)if((mask>>BigInt(x))&1n)E.push(S.map((p,k)=>L[k].reduce((a,v,i)=>a+v*(x>>i&1),0)));let min=S.map((_,k)=>Math.min(...E.map(v=>v[k])));let u=E.reduce((a,e)=>a+e.reduce((q,v,k)=>q*BigInt(S[k])**BigInt(v-min[k]),1n),0n);for(let p of S)while(u%BigInt(p)===0n)u/=BigInt(p);return u}
let cases=[{"n":6,"count":132,"bands":{"3":70,"5":42,"7":2,"15":14,"21":2,"35":2},"templates":["4295033111","282673290876798","282668995843688","78557348829757160","1692930046964590720","1614655367130677248","9144814683729985536","16753531353454084096","4295033108","282664700810580","1536946008108318720","1459236649085960192","4295033106","282656110744370","1383223149417472000","1306079076846403584","4295033105","1229500290726625280","4295033094","282604570347278","508359235697379328","434606160268492800","4295033093","361418268210102272","4295033091","216737931124015104","4295033088","282574505115648","4295032854","281573762465918","35466843513159808","29273947342110720","4295032853","23644172925796352","4295032851","14073886276583424","4295032848","281543697235968","4295032839","3940684034211840","4295032836","281492156841984","4295032834","281483566776320","4295032833","281479271743488","4294967574","1198295881598","139534897571968","114898965135360","4294967573","92633854656512","4294967571","55113020350464","4294967568","1168231108608","4294967559","15427522529280","4294967556","1116691497984","4294967554","1108101562880","4294967553","1103806595328","4294967319","996432412800","4294967316","85899345984","4294967314","77309411360","4294967313","73014444048","4294967302","25769803784","4294967301","21474836484","4294967299","12884901890","65814","18290558","2129193088","1753251840","65813","1413496832","65811","840966144","65808","17829888","65799","235407360","65796","17040384","65794","16908800","65793","16843008","65559","15204480","65556","1310784","65554","1179680","65553","1114128","65542","393224","65541","327684","65539","196610","279","59520","276","5184","274","4640","273","4368","262","1544","261","1284","259","770","22","104","21","84","19","50","7","14"]},{"n":7,"count":328,"bands":{"3":112,"5":112,"7":16,"15":56,"21":16,"35":16},"templates":["18446744078004584726","79229376568279087382969849448","5214322623900981569529889937713280","1443912986347755891193542738792448000","29785134324701140873580755745092141056","138906921747567057398617643881087369216","18446744078004584725","79229376549832343304965264724","79229376531385599226960680000","5214243394524450183930662977033280","1438698822182607972395211302776094720","1433484658017460053596879866759741440","28351649666683680819983875878332399616","111988756738900836632230647869514711040","18446744078004584723","79229376512938855148956095282","79229376494492111070951510560","5214084935771498093196677083181600","1428270969228570880390285920397434880","1423056963522175876789200314265763840","25515963434134613243213154802294849536","66628202335729745299345780417000112128","18446744078004584720","79229376476045366992946925840","1417843116274533788385360538018775040","1412629269026891699981520761771786240","18446744078004584711","79229376291577926212901078798","79229376273131182134896494088","5213134183256884601797866490301960","1365717162039546719134306764885329920","1360504107085666107663691033291522048","9377572718416149258625390245719310336","18650892577609810134192155694670544896","18446744078004584708","79229376254684438056891909380","1355291210590537968668463259472363520","1350078314095409829673235485653204992","18446744078004584706","79229376217790949900882739970","1344865892976538665382313713047961600","1339653154940162851288521272966774784","18446744078004584705","1334440575362539362096164166623559680","18446744078004584471","79229371864359347491800809598","79229371845912603413796225128","5194119134080273855659371900305640","119432810647106765714273422251917440","114238770742398337771217464147836928","654247785389564741920302387393724416","1204623012539624340600988453386059776","18446744078004584468","79229371827465859335791640660","109044889296433527866392021617868800","103851007850468717961566579087900672","18446744078004584466","79229371790572371179782471730","98657601780734319449574811170242560","93463878793512980009027260177711104","18446744078004584465","88270314265035111032757600722616320","18446744078004584454","79229371569211442243727458318","36347187220944102152937866076356608","31154414986180486445052559538257920","18446744078004584453","25961801210159898479587272427569152","18446744078004584451","15577049034347363054058884378394624","18446744078004584448","79229371440084233697695367168","18446744078004519191","79228167660905935356804732798","79228167642459191278800213608","22104657452418469073717938913000","476478169960083547893784127793280","454452740675307538011344989093888","2573964544861370007261884824190976","4715660233453476283515787999707136","18446744078004519188","79228167624012447200795694420","432585767725742659535151432744960","410718794776177781058957876396032","18446744078004519186","79228167587118959044786656050","389327190831803574943628958638080","367618674217302253921056948486144","18446744078004519185","346068613937864490352106484531200","18446744078004519174","79228167365758030108732425998","143086061567022098422132606240768","122328282959803069116185114050560","18446744078004519173","101728960687204875405987059597312","18446744078004519171","61005685145428272914967155441664","18446744078004519168","79228167236630821562700791808","18446744078004518934","79228162938539451387647885438","9982748481076951162883586130048","8239728903844674351713149255680","18446744078004518933","6655165652378795978849981038592","18446744078004518931","3961408126303512690173342121984","18446744078004518928","79228162809412242841616252928","18446744078004518919","1109194275347274678933651456000","18446744078004518916","79228162588051313905562025984","18446744078004518914","79228162551157825749552988160","18446744078004518913","79228162532711081671548469248","18446744073709617431","1214072461211194157897598","1214054014467120448280168","337401242391340829380607720","7271079176983846534725036160","6934891988606972825792708608","39276679977847339824267165696","71955869246372535795246432256","18446744073709617428","1214035567723046738662740","6601132834472057062918471680","6267373680337141300044234752","18446744073709617426","1213998674234899319427890","5940898186206241606313451520","5609566918739331199820365824","18446744073709617425","5280663537940426149708431360","18446744073709617414","1213777313306014804018958","2183386290928733054464165888","1866619244416850403042263040","18446744073709617413","1552279641851115338970693632","18446744073709617411","930882325836230203847737344","18446744073709617408","1213648186097498836697088","18446744073709617174","1209350094728324495900798","152328932916068376644157568","125730646423162869000437760","18446744073709617173","101550949439249568090816512","18446744073709617171","60446881276541817443057664","18446744073709617168","1209220967519808528580608","18446744073709617159","16925109048557398122823680","18446744073709617156","1208999606590924013174784","18446744073709617154","1208962713102776593940480","18446744073709617153","1208944266358702884323328","18446744073709551894","5146641596564964906878","599297821466675912960128","493487297459877924864000","18446744073709551893","397859376181767609270272","18446744073709551891","236708619953840966344704","18446744073709551888","5017514388048998043648","18446744073709551879","66260704712764709406720","18446744073709551876","4796153459164483421184","18446744073709551874","4759259971017064317440","18446744073709551873","4740813226943354765568","18446744073709551639","4279644625100615975040","18446744073709551636","368934881474191032384","18446744073709551634","332041393326771929120","18446744073709551633","313594649253062377488","18446744073709551622","110680464442257309704","18446744073709551621","92233720368547758084","18446744073709551619","55340232221128654850","4295033111","282673290876798","282668995843688","78557348829757160","1692930046964590720","1614655367130677248","9144814683729985536","16753531353454084096","4295033108","282664700810580","1536946008108318720","1459236649085960192","4295033106","282656110744370","1383223149417472000","1306079076846403584","4295033105","1229500290726625280","4295033094","282604570347278","508359235697379328","434606160268492800","4295033093","361418268210102272","4295033091","216737931124015104","4295033088","282574505115648","4295032854","281573762465918","35466843513159808","29273947342110720","4295032853","23644172925796352","4295032851","14073886276583424","4295032848","281543697235968","4295032839","3940684034211840","4295032836","281492156841984","4295032834","281483566776320","4295032833","281479271743488","4294967574","1198295881598","139534897571968","114898965135360","4294967573","92633854656512","4294967571","55113020350464","4294967568","1168231108608","4294967559","15427522529280","4294967556","1116691497984","4294967554","1108101562880","4294967553","1103806595328","4294967319","996432412800","4294967316","85899345984","4294967314","77309411360","4294967313","73014444048","4294967302","25769803784","4294967301","21474836484","4294967299","12884901890","65814","18290558","2129193088","1753251840","65813","1413496832","65811","840966144","65808","17829888","65799","235407360","65796","17040384","65794","16908800","65793","16843008","65559","15204480","65556","1310784","65554","1179680","65553","1114128","65542","393224","65541","327684","65539","196610","279","59520","276","5184","274","4640","273","4368","262","1544","261","1284","259","770","22","104","21","84","19","50","7","14"]}],checks=0,sharp=[];
for(let {n,count,templates} of cases){templates=templates.map(BigInt);let keys=new Set();for(let m of templates){let E=[];for(let x=0;x<1<<n;x++)if((m>>BigInt(x))&1n)E.push(Array.from({length:n},(_,j)=>x>>j&1?4**j:0).reduce((a,b)=>a+b));let t=Math.min(...E);keys.add(E.map(v=>v-t).sort((a,b)=>a-b).join(","))}if(keys.size!==count)throw Error("sharp");sharp.push({n,count:keys.size});for(let S of [[3],[5],[3,5],[3,5,7]])for(let k=0;k<50;k++){let R=S.map(()=>Array.from({length:n},()=>rnd(9)-4));for(let m of templates){let x=val(m,n,R,S);if(x%2n===0n)throw Error("odd");checks++}}}return {checks,sharp}
})());
```


## 33. Large exceptional supports force shared star directions and two-power parallel spectra (31 December 2026)

**Literature synthesis and overlap audit at `d11fdca94b3f2a32c7838d693f63504c1f0a56cc`.** Checked THEORY.md, both indexes, this note §§24–32, canonical asymptotic polynomial proof §§17.130–133, weighted normal form, general-tree-state-and-feasibility, sparse-digit chambers, and canonical digit map. Section 30 gives the general above-half support bound and exact counting algorithm; §§31–32 classify smaller exceptional supports and coefficient catalogues. The primary result used below is [Groenland–Johnston, Lemma 10 and Lemma 11](https://arxiv.org/html/1810.02729): under their minimality convention (each selected support contributes a new coordinate to the union) and support size at least eight, a large affine cube section's minimal nonlinear row shape is a (2,1)-star or (3,2)-star. Their Theorem 1 gives the numerical spectrum. Canonical §17.133 imports the spectrum to order-ideal fibers. We do NOT claim a new minimal star classification or cardinality spectrum. The extension takes the published MINIMAL cover shape, identifies ALL additional redundant or near-redundant row directions, and uses the common slope kernel to prove a **two-power multiplicity spectrum for every parallel ideal fiber** and the corresponding weighted odd-coefficient factorization.

### Full direction classification when nonlinear support has at least eight bits

Let A be a rational map on order-ideal indicators of a finite poset, d=dim ker A. Use fixed original pivot coordinates and append all cover slack forms as in §17.133. Let J be the union of all nonlinear slope-row supports, n=|J|>=8. Suppose some ideal fiber exceeds half capacity. Then, up to coordinate complements and permutations, all nonlinear slope rows in the lifted problem have one of exactly these forms:

- **Type I:** shared center c, n-1 leaves x_i. The directions are precisely +/- (c+x_i) for each leaf, with possible repeated rows.
- **Type II:** two shared centers c_1,c_2, n-2 leaves x_i. The directions are precisely +/- (c_1+c_2+x_i) for each leaf, with possible repetitions and optionally the additional central direction +/- (c_1+c_2).

All other rows are constant/unary; no additional directions on J or coupling to the exterior are possible. The above-half density at a witness is necessarily 1/2+2^-n in Type I and also in Type II with the optional central direction; in Type II without that direction it is 1/2+2^(1-n). Accordingly the above-half support can have n=l or l+1 at a density 1/2+2^-l, a sharpening of §30's general n<=l+2 when n>=8.

**Proof.** At any above-half witness all slopes are in {-1,0,1}, and unary rows do not restrict the witness. Choose any admitted vertex; reflect its 1-coordinates in the pivot and original/slack output cubes so the affine restriction becomes linear through zero. Delete the unary/constant rows and choose an inclusion-minimal subfamily of nonlinear rows whose supports cover J. After ignoring independent outside pivots, the restricted linear map on J satisfies the hypotheses of Groenland–Johnston Lemma 10: each selected row has support size>1, a private support coordinate relative to the others, and admits strictly less than the full cube, while their joint section remains above half. Thus the minimal support family is one of the two star shapes. Undoing all reflections preserves support positions; reorient the bits as needed in the next paragraphs.

**One-center case.** Each selected two-bit row forbids one corner. Divide its leaves according to which center bit activates a forced leaf restriction, with a,b counts and a+b=n-1. For the two centers the numbers of admitted leaf assignments are 2^(n-1-a) and 2^(n-1-b). If a,b>=1 their sum is at most 2^(n-1), impossible. Thus all restrictions activate on the same center value. Complement center and leaves to give the selected directions c+x_i and accepted levels0,1; the selected family has center0 with the complete leaf cube and center1 with only the all-zero leaf assignment. Its section has size2^(n-1)+1, so no further row can delete even one assignment while preserving above-half density. Any nonlinear row with at least two leaf coordinates fails to be Boolean on the complete center0 leaf cube; thus it is impossible. Every other nonlinear row must use the center and one leaf. Its single forbidden corner must coincide with the unique missing corner in that projection of the selected section, giving precisely the same direction up to sign. This proves Type I and its size.

**Two-center case.** Each selected triple row forbids an antipodal pair of triples; its active shared-center assignments are one of the two antipodal pairs of center corners (on those centers one value of its leaf is forced; on the other center corners both values are free). If two rows chose different active center pairs, their four-bit section would admit exactly two leaf assignments for each shared-center value, totaling eight of sixteen, impossible above half even before imposing the other rows. Thus the active pair is common. Complement centers so active means 00 or11, then complement each leaf to have all leaves forced to one at00 and zero at11. The selected directions are c_1+c_2+x_i with allowed sum levels1,2. Both mixed center corners01,10 have completely free leaf cubes. The two extreme centers have one assignment each. The selected section therefore has 2^(n-1)+2 vertices; all extra rows together may delete at most one while maintaining above half.

An additional nonlinear row with at least two leaf slopes rejects >=1/4 of a complete leaf slice (fix the centers, then use the two-bit affine-row bound of §26), hence removes at least 2^(n-4)>1. A row on one center and one leaf forbids a corner in one of the two free slices, removing >=2^(n-3)>1. These rows are impossible. A row on both centers and a leaf must have the SAME active center pair, otherwise it rejects half of one free slice; with that pair it must have the SAME forced leaf orientation, otherwise both existing extreme-center singleton assignments are removed. Thus this row is the original direction up to sign. The only remaining nonlinear row is on both centers alone: its forbidden corner must be one of the two active extremes, because forbidding a mixed center would delete a whole free slice. Its direction is therefore c_1+c_2 up to sign. It deletes one extreme singleton; any repeated such row must delete the same extreme at the witness. This yields Type II and the stated two possibilities for its density. All arguments apply to original and slack rows, so hidden order couplings are absent.

### Exact two-power spectra of all parallel fibers

For a different affine output the common slope rows are unchanged, although their integer offsets can differ. Intersect the constraints from each repeated direction to obtain a singleton or adjacent allowed integer interval (or reject). Collect unary fixed-bit constraints. In Type I, condition on center c=0 or1. Each leaf admits zero, one or two choices independently, and each leaf can be free (two choices) at at most one of the two center values, because its direction permits at most two adjacent levels. Thus the exceptional count is either one power of two or 2^a+2^b with a,b>=0 and a+b<=n-1; empty fibers have zero count. This formula is exact for a given set of allowed intervals and fixes.

In Type II condition on the center sum t=c_1+c_2 in {0,1,2}. Leaf intervals depend only on t; an individual leaf can be free at at most one t. For each feasible t let q_t be the number of its feasible center assignments (q_0,q_2 either 0 or1, q_1 in {0,1,2}), and let a_t count free leaf choices. Then the exact count is

```
sum_(feasible t) q_t 2^(a_t),     sum_(feasible t) a_t <= n-2.    (1)
```

If both extreme levels 0,2 are feasible, every leaf must have both choices available globally and its interval must be {1,2}: to permit some assignment at each extreme no fixed leaf can suffice because its total would range over three levels. Both centers are free (no unary fixed center permits both extremes); an optional central-row interval cannot permit both. Hence all three t are actually feasible and (1) is exactly 2^(n-1)+2 (middle twice, all leaves free; extremes singleton). Otherwise there are at most two feasible levels, q_1<=2, so (1) is a sum of at most two powers of two. In particular if the optional central direction is present, the maximum count is 2^(n-1)+1: for two levels the max occurs with all n-2 free leaf choices at the middle, q_1=2, plus one singleton extreme. In the absence of it the max is 2^(n-1)+2. Type I similarly has maximum 2^(n-1)+1. The above-half witness hence already reaches the global maximum for its shared map.

Including independent exterior choices multiplies every count by a power of two. We conclude:

```
Every nonempty parallel ideal fiber has binary digit mass <=2.
Its odd part is either 1 or 1+2^j (j>=1).
```

In particular odd parts 7,11,13,15,21,35 cannot coexist with ANY above-half fiber whose common nonlinear exceptional support has n>=8. The count and rank/unrank of an arbitrary parallel fiber take polynomial time even if n is large: condition on at most four center assignments, intersect unary leaf intervals, and count independent free bits; prefix rank/unrank just retains compatible center choices and multiplies their completion counts. Numerical values of an affine weight vector may have many bits; only counts of O(d) bits are manipulated here. The certificate is modularly compatible with the shift-convolution residue routine of §30, summing up to four such independent-product vectors.

### Weighted consequence and precise scope

For common odd-prime affine monomial token weights (§29), summing over a feasible fixed center assignment gives a common S-unit times a product of binomials (one per free leaf). When both mixed center assignments are permitted in Type II, their leaf product is identical, and the sum is the same product times a single additional binomial (the ratio of the two center monomials is an S-unit). Thus if all three center levels occur the total raw count is even. In every other case the collected coefficient is a sum of at most TWO monomial-times-binomial-product expressions, followed by the independent exterior product. If its S-free representative is odd and not one, there are no free exterior bits, and exactly one summand must be a singleton term, while the other has an even raw count. Therefore its S-free numerator is of the form

```
N_S(1 + u * prod_i(1+v_i)),     u,v_i in U_S, product nonempty,
```

with each v_i a common leaf slope unit or, for the combined middle pair, a ratio of the common center units. The relative monomial u is determined by the actual fixed-state bits and common slopes; it is not an independently adjustable coefficient. This extends the earlier full-fiber binomial law to the unbounded exceptional star regime. No claim of a dimension-independent number of odd orbit representatives in this regime is made.

This is a structural restriction for one supplied quotient map and common affine grammar. It does not say that all wide-rank maps have a high fiber; if n<8 the previously established finite-wall theorems apply where their thresholds are attained. The odd-prime condition remains necessary for the weighted parity deductions. For literal-one normalized extraction the transfer uses the canonical §17.131 interface. No fixed numerical target worked.

**Exact controls.** For the Type I and Type II witnesses on eight active bits, exhaustively enumerated every signed slope row in {-1,0,1}^8 of support>=2 up to sign, with all adjacent-level offsets. Of 104,704 row/window checks, exactly 15 retained above-half density, all belonging to the stated star or optional-central directions. Additionally generated 4,800 parallel star-state models on 8..12 active bits, with exact unary fixed states, singleton/adjacent leaf intervals and optional central intervals; constructed offsets through sampled witness bits and included inconsistent mutations. Of these,4,189 were nonempty and342 had odd size. Exhaustive cube counts matched the center-conditioned formula in all cases, and every count had binary digit mass <=2. Replay is supplemental to the proof.

```javascript
console.log((()=>{
let s=384957;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
function cnt(x){let k=0;while(x){x&=x-1;k++}return k}
let rowChecks=0,retained=0;for(let type of [1,2]){let n=8,H=[];for(let x=0;x<1<<n;x++){let c=cnt(x&((1<<type)-1)),tail=x>>type;if(type===1?(c===0||tail===0):(c===1||c===0&&tail===(1<<(n-type))-1||c===2&&tail===0))H.push(x)}for(let k=0;k<3**n;k++){let a=Array.from({length:n},(_,j)=>Math.floor(k/3**j)%3-1);if(a.filter(Boolean).length<2||a.find(Boolean)<0)continue;let vals=H.map(x=>a.reduce((v,c,i)=>v+c*(x>>i&1),0)),freq=Array(2*n+1).fill(0);for(let v of vals)freq[v+n]++;for(let q=-n;q<n;q++){let z=freq[q+n]+freq[q+n+1];rowChecks++;if(z<=1<<(n-1))continue;retained++;let support=a.map((v,i)=>v?i:-1).filter(i=>i>=0);let ok=type===1?support.length===2&&support[0]===0&&a[support[1]]===a[0]:(support.length===2&&support[0]===0&&support[1]===1&&a[0]===a[1]||support.length===3&&support[0]===0&&support[1]===1&&a[0]===a[1]&&a[0]===a[support[2]]);if(!ok)throw Error("extra row")}}}
let models=0,nonempty=0,odd=0;for(let type of [1,2])for(let z=0;z<2400;z++){let n=8+rnd(5),p=n-type,b0=rnd(1<<n),c0=cnt(b0&((1<<type)-1));let interval=Array.from({length:p},(_,j)=>{let v=c0+(b0>>(j+type)&1),q=rnd(3);return q===0?[v,v]:q===1?[v-1,v]:[v,v+1]}),fixed=Array.from({length:n},(_,j)=>rnd(4)===0?b0>>j&1:-1),central=type===2&&rnd(2)?(rnd(2)?[c0-1,c0]:[c0,c0+1]):[-1,4];if(z%5===0)interval[0]=[rnd(6)-2,rnd(6)-2];
let g=0;for(let x=0;x<1<<n;x++){if(fixed.some((v,i)=>v>=0&&v!==(x>>i&1)))continue;let c=cnt(x&((1<<type)-1));if(c<central[0]||c>central[1])continue;if(interval.every(([lo,hi],j)=>{let t=c+(x>>(j+type)&1);return t>=lo&&t<=hi}))g++}let v=0;for(let b=0;b<1<<type;b++){if(fixed.slice(0,type).some((x,i)=>x>=0&&x!==(b>>i&1)))continue;let c=cnt(b);if(c<central[0]||c>central[1])continue;let q=1;for(let j=0;j<p;j++){let f=fixed[j+type],a=0;for(let bit=0;bit<=1;bit++)if((f<0||f===bit)&&c+bit>=interval[j][0]&&c+bit<=interval[j][1])a++;q*=a}v+=q}models++;if(v!==g||cnt(v)>2)throw Error("count");if(v){nonempty++;if(v%2)odd++}}
return{rowChecks,retained,models,nonempty,odd}
})());
```


## 34. Exact radix carry ladders for an odd star unit coefficient (31 December 2026)

**Literal-one overlap and literature audit at `cf0bc96c6cd314748d483d116e0a86884e0f65cb`.** Checked THEORY.md, both topical indexes, this note §§26–33, canonical asymptotic polynomial proof §§6,10–19, especially §§17.61–67 (global raw grammar), §§17.128–133 (primitive reciprocal depth, quotient lifting, constant-denominator obstruction), sparse-digit chambers, fixed-defect shells, ranked-residue windows, canonical digit map and weighted normal form. Section 17.132 already gives the binomial numerator factor law for a FULL fiber; §17.133 excludes certain large *constant*-denominator reciprocal fibers. Section 33 gives the two-product star coefficient form, but no classification when one summand is a pure reciprocal and the sum is a pure reciprocal. The new result is an elementary exact product classification, two possible ternary denominator ladders, and a sharp minimum primitive-depth pressure on all-unit high star fibers. The normalization interface uses the existing low-defect framework (see [Altman–Arias de Reyna, Stability and self-similarity](https://arxiv.org/abs/2111.00671)); the star dependency is the shared-direction synthesis of [Groenland–Johnston](https://arxiv.org/html/1810.02729), §33. No new assertion of a published number-theoretic theorem's priority is made.

### Exact repunit-minus-one binomial products in odd radix

Let B>=3 be an odd integer (not necessarily prime). Consider

```
B^a - 1 = prod_(i=1)^j (1+B^(m_i)),      a>=1, m_i>=0.        (1)
```

The exact solutions, up to factor permutation, are the following.

- Necessarily B-1 is a power of two, write B-1=2^s, and a=2^t for integer t>=0.
- If B>=5, the list of m_i is s copies of zero and one each of 1,2,4,...,2^(t-1) (the latter empty when t=0).
- If B=3, one family consists of one zero and one each of 1,2,4,...,2^(t-1) for every t>=0. A second family, for t>=1, consists of three zeros and one each of 2,4,...,2^(t-1), with the power1 omitted. Both lists are exact and there are no others.

**Proof.** Each factor 1+B^m with m>0 divides B^a-1, so 2m divides a. In fact write a=qm+r, 0<=r<m, reduce B^a congruent to (-1)^q B^r modulo B^m+1. If r>0, neither B^r-1 nor B^r+1 can be zero modulo this strictly larger modulus; if r=0 the sign must be positive, hence q even. An odd prime dividing one of these factors has even multiplicative order of B modulo that prime: B^m=-1 there, so an odd order is impossible. No odd prime dividing B-1 (order one) can therefore divide the right side of (1); the m=0 factors are two. This forces B-1 to be a power of two.

Write a=2^t b with b odd. If b>1, B^b-1 divides B^a-1, and (B^b-1)/(B-1) is an odd integer >1 (sum of b odd terms). It has an odd prime divisor whose order of B divides odd b. Such a divisor cannot occur on the right of (1). Thus b=1 and a=2^t. Every positive m dividing a/2 is a power of two. Put F_k=1+B^(2^k). The repeated difference-of-squares identity gives

```
B^(2^t)-1 = (B-1) prod_(k=0)^(t-1) F_k.
```

Two different F_k cannot share an odd prime divisor, since that prime's order of B would have to be both 2^(k+1) and 2^(ell+1). Each F_k for k>=1 is 2 mod8 and >2, hence has some odd prime divisor. If B>=5 with B-1=2^s, s>=2, then F_0=B+1 is 2 mod4 and >2 and likewise has an odd prime divisor. Comparing valuations of one odd divisor from each F_k forces that factor to occur exactly once. The remaining power of two on the left is 2^s, hence exactly s zero exponents. If B=3, F_0=4 is exceptional. When t=0 the result is (2=2), with one zero. When t>=1 all F_k for k>=1 occur once, and what remains is 2*4=8. Hence the number u of zero exponents and the number v of exponents one satisfy u+2v=3; the possibilities are (1,1) and (3,0). This proves both necessity and sufficiency by the displayed factorization. No primitive-divisor theorem is needed.

### The exact depth ladders

Suppose a collected coefficient equal to B^-f (f>=0) consists of one raw monomial reciprocal and a product branch of j>=1 independent two-term reciprocal binomials, as in an odd non-singleton star coefficient of §33. After factoring out the minimum branch term, dividing the whole coefficient by B^-f puts it in the exact form

```
1 = B^-a + B^-b prod_(i=1)^j (1+B^(m_i)),       m_i>=0.
```

Both a and b are positive (all raw terms of this rescaled sum are strictly below one). The product is coprime to B. Multiplying by B^a gives B^a-1=B^(a-b)*product, forcing a=b (if a<b there is an uncancelled denominator, and if a>b a prime divisor of B would divide the left). Apply (1).

For B>=5 of the permitted form, and also the first B=3 family, the rescaled denominator depth multiset is EXACTLY B copies at depth a, and B-1 copies at each depth 1,...,a-1. Indeed the nonzero exponents of the product form a binary place basis through a/2, with subset sums 0,...,a-1 each once, and the zero exponents supply multiplicity B-1. The extra singleton raises the deepest multiplicity to B. This is the ordinary full carry ladder. In the second ternary family the subset sums are all even values from 0 to a-2, each with eight copies. The singleton adds one, giving precisely nine copies at depth a and eight at each positive even depth <a, with no odd-depth terms. This is an exact two-level carry ladder. For the original coefficient B^-f, add f to every depth.

At B=3 write N=1+2^j for the raw multiplicity. The full ladder has j=t+1, a=2^(j-1)=(N-1)/2; the grouped ladder has j=t+2, a=2^(j-2)=(N-1)/4 and requires j>=3. In all cases

```
max raw depth >= f + (N-1)/4,
diameter of raw depths >= (N-1)/4 - 2.                       (2)
```

The two possible ladder depths and exact multiplicities are stronger than the scalar inequality. For j=1 or2 only the full family is possible. For B>=5 with B-1=2^s, N=1+(B-1)a and a=(N-1)/(B-1), with the exact full ladder. For odd B whose B-1 is not a power of two, no such nontrivial pure reciprocal coefficient exists. This is a genuine obstruction for odd-radix weighted menus, under this particular binomial-branch hypothesis.

### Consequence for high unit fibers in large common stars

Apply §33 to a normalized ternary forest with a unit coefficient attaining above-half raw multiplicity and with n>=8 exceptional nonlinear pivot coordinates. Every raw coefficient is a reciprocal power of three, computed by boundary antichain depth j(x)=sum_(v in boundary(x)) j_v. A unit coefficient has odd raw count (carry reduces count by two). Therefore the extra d-n exterior bits cannot be free in the high witness: all exterior bits of that witness were independently free by the above-half property, so d=n. The two-center star with no central row has even high count 2^(d-1)+2 and is impossible for this unit coefficient. The remaining high star types have exact raw count 2^(d-1)+1; the odd-star factorization in §33 gives precisely one singleton branch and one product of j=d-1 binomials (including the mixed-center binomial when applicable). Thus the maximum primitive boundary-antichain depth

```
J_ant = max_(antichains C in F) sum_(v in C) j_v
```

satisfies the new exponential-in-deficiency pressure J_ant>=2^(d-3), and more precisely the high unit coefficient has one of the explicit ladders of depth 2^(d-2) or2^(d-3). The total primitive reciprocal budget J_total=sum_v j_v bounds J_ant from above; any extraction or declared menu with J_total<2^(d-3) therefore rejects these high-star unit candidates. If primitive depths are individually bounded by L on a forest of q nodes then qL<2^(d-3) suffices as well. The common exterior shift does not affect this depth bound. The independent nonzero slope magnitudes in the binomial branch are forced to be the dyadic list in (1), and the singleton depth equals the depth of a least-weight term in that branch (a=b). The conclusion holds for an individual unit coefficient even in a mixed profile, provided it is the above-half witness. It goes beyond §17.133's constant-denominator obstruction, where pure reciprocal coefficients already had no high-half count; here we describe exactly the nonconstant denominator pattern needed to permit such a high count.

These are necessary restrictions for the literal-one normalized quotient extraction with explicitly supplied primitive reciprocal depths. The original intrinsic complexity transfer still requires §17.131 and the bounded-addend normalization. In particular no universal bound relating J_total to C(n), or exclusion of *all* variable-denominator star profiles, is presumed without additional proof. No claim that the depth ladder alone suffices to realize a whole unit-coefficient profile.

**Exact general arithmetic controls.** Independently factored B^a-1 by every permissible binomial factor 1+B^m (including repeated factor2), on all odd B=3..31 and a=1..64, returning all multisets by exact recursive division. All 960 sets agreed exactly with the formulas in (1); 34 solution multisets occurred in this finite range. Replayed all 13 ternary solutions by enumerating their raw binomial terms and adding the singleton, verifying every denominator depth multiplicity of both ladders. This tests general algebraic identities, not any fixed exponent of the integer-complexity conjecture.

```javascript
console.log((()=>{
function pow(b,k){return BigInt(b)**BigInt(k)}
function factorizations(B,a){let N=pow(B,a)-1n,F=[2n];for(let m=1;m<=a;m++){let v=1n+pow(B,m);if(v>N)break;if(N%v===0n)F.push(v)}let M=F.map(v=>{let m=0;while(1n+pow(B,m)!==v)m++;return m}),ret=[];function dfs(n,i,L){if(n===1n){ret.push(L);return}if(i>=F.length||F[i]>n)return;dfs(n,i+1,L);if(n%F[i]===0n)dfs(n/F[i],i,[...L,M[i]])}dfs(N,0,[]);return ret.map(x=>x.join("," )).sort()}
function expected(B,a){let q=B-1,s=0;while(q%2===0){q/=2;s++}if(q!==1)return [];let t=0,z=a;while(z%2===0){z/=2;t++}if(z!==1)return [];if(B!==3)return [Array(s).fill(0).concat(Array.from({length:t},(_,j)=>2**j)).join(",")];let A=[0,...Array.from({length:t},(_,j)=>2**j)];if(!t)return[A.join(",")];let C=[0,0,0,...Array.from({length:t-1},(_,j)=>2**(j+1))];return [A.join(","),C.join(",")].sort()}
let checks=0,sols=0,ladders=0;for(let B=3;B<=31;B+=2)for(let a=1;a<=64;a++){let f=factorizations(B,a),e=expected(B,a);if(f.join(";")!==e.join(";"))throw Error(JSON.stringify({B,a,f,e}));checks++;sols+=f.length;if(B===3)for(let m of f){let L=m.split(",").map(Number),H=new Map();for(let x=0;x<1<<L.length;x++){let t=a-L.reduce((s,v,i)=>s+((x>>i&1)?v:0),0);H.set(t,(H.get(t)||0)+1)}H.set(a,(H.get(a)||0)+1);let v=L.filter(x=>x===0).length===3;for(let i=1;i<=a;i++){let q=v?(i%2?0:i===a?9:8):i===a?3:2;if((H.get(i)||0)!==q)throw Error("ladder")}ladders++}}
return {checks,sols,ladders}
})());
```

Open direction: combine the forced depth ladders across different unit coefficients of the same star with the shared denominator slope vector and boundary-antichain geometry. This may constrain or exclude whole high-star unit profiles; the present proof supplies the exact individual pattern and lower bound without assuming that cross-fiber completion.


## 35. Positive high-star quotients always contain a double fiber: all-unit rank-eight half-cap (31 December 2026)

**Cross-lane swarm duplicate audit at `bca0ca8eee463f450b33ec7a29d631bd36d684dc`.** Inspected full project roster (19 ordinary, one Work; zero eligible sends). Independently checked THEORY.md, both indexes, this note §§24–34, canonical asymptotic polynomial proof §§17.130–133, weighted normal form, cube-first-collision-and-reflection, sparse-digit chambers, fixed-defect ranks and canonical digit map. Section 17.132 excludes a full cube fiber in a genuinely fractional ALL-unit odd-radix profile; §17.133 gives per-fiber odd bounds (at high rank, at most half plus one) and the separate constant-denominator half bound. Section 33 proves complete shared star direction rigidity on >=8 active pivots using [Groenland–Johnston Lemma 10](https://arxiv.org/html/1810.02729), and §34 classifies a single high-star unit coefficient's depth ladder without excluding a whole all-unit profile. The new theorem below is a positive order-ideal **double-fiber existence** result, including the possible case where a star direction appears only as an order slack. This strictly strengthens the old uniform all-unit bound and does not assume constant denominator or use any dyadic target calculation.

### Double-fiber theorem

Let P be a finite poset (in particular a forest) with strictly positive weights w, and let V be a rational subspace of the weight kernel. Partition ideals by difference in V. Suppose some quotient fiber exceeds half of 2^d, where d=dim V, and the nonlinear pivot support J from the order-slack lift has n>=8 bits. Then some quotient fiber of P has EXACTLY TWO ideals.

If V is the actual collision span, or the quotient-to-weight map is injective on ideal images as in §17.131, this is an actual raw exponent double. For a merely supplied proper subspace it concerns that quotient partition only; further numerical merging may change parity.

By §33 the lifted original/slack slope rows, after fixed pivot complements, have either Type I directions c+x_i (one center), or Type II directions c_1+c_2+x_i (two centers), potentially with c_1+c_2. All other rows are unary or constant. Use the high witness to choose the following **free slice**: in Type I take c=0 (all leaves independent); in Type II take the union of the two mixed center assignments 01 and10 (both have all leaves independent). The exterior pivot bits (outside J) are also independently free at the high witness. Include their original-coordinate blocks in the free slice; we will freeze each at an extreme, not merely fix a pivot value that might still allow another quotient move. The proof uses original ideal indicators, not the slack values, for taking lattice meets and joins.

**Free-slice interval.** In Type I, the original coordinates varying in this slice break into disjoint leaf blocks D_i, one for each independent x_i. In Type II there is additionally a block E of original coordinates with unary center slope (varying under the exchange of 01 and10); each leaf still has its block D_i. Each independent exterior pivot has its own disjoint original unary-slope block as well, because no nonlinear row contains that pivot. Every original coordinate in a varying block switches between opposite binary values as that block's bit is varied; all combinations of the varied bits occur among legal ideals. Hence no two coordinates from different varying blocks can be comparable (take the independent forbidden assignment). The meet and join of all these ideals both belong to the ideal lattice; on the union of the varying blocks they have all zeros and all ones, and they share a fixed exterior. Therefore every ideal of the induced poset on the varying union extends with that exterior (§15's interval property), independently across blocks. In particular, any block can be put at its all-zero or all-one extreme while the other blocks remain in one of their special slice states.

Write v_i for the common direction changing x_i by one while keeping centers fixed. Its support is exactly D_i, and w dot v_i=0. Strict positivity ensures it has both a positive and a negative coordinate. In Type II the center exchange direction v_{c1}-v_{c2} is supported exactly on E and has the same mixed-sign property. Thus from an extreme all-zero or all-one assignment on such a block there is no nonzero move in its respective same-center (or same-center-sum) direction: one would have nonnegative or nonpositive coordinates, contrary to balance. Each exterior pivot direction likewise has mixed signs by positivity and lies entirely in its own block. Freeze every exterior block at an arbitrary extreme; no exterior pivot can then move in the constructed quotient fiber. Conversely at a special slice assignment of a leaf there are precisely two allowed values while centers are unchanged, by its original pivot bit, and both are realized. These are the basic singleton and doubled block states.

### A blocker for a changing center or center sum

Let s denote the one center c in Type I, or the sum c_1+c_2 in Type II. On a leaf block D_i split the original coordinates into B_i (unary leaf slope +/-x_i) and C_i (nonlinear slope +/-(s+x_i)). The pivot guarantees B_i nonempty. Suppose first that C_i is nonempty. A change delta in s and z in the leaf pivot changes the indicator vector by z v_i on B_i and (z+delta)v_i on C_i. For any positive delta, at least one of the extremes of this block forbids ALL such moves, independently of z. Here is the complete sign table; “mixed” means containing both signs of v_i, and 0/1 denotes the all-zero/all-one extreme chosen.

| signs on B_i | signs on C_i | blocking extreme for delta>0 |
|---|---|---:|
| + only | - only or mixed | 0 |
| - only | + only or mixed | 1 |
| mixed | + only | 1 |
| mixed | - only | 0 |
| mixed | mixed | either |

The missing same-pure-sign cases contradict w dot v_i=0. To verify the table, at extreme0 every change must be nonnegative, so positive signs on B_i require z>=0, negative signs require z<=0 and mixed signs require z=0; the same rules apply on C_i to z+delta. At extreme1 inequalities are reversed. Each listed row produces incompatible constraints for delta>0 (and swapping extremes gives the negative-delta blocker). The proof applies to delta=+2 as well as +1, since it only uses sign. This is an original-coordinate blocker regardless of order constraints.

If C_i is empty, the star row on that leaf can occur only as a slack coordinate: the difference across a cover edge of two original slope rows. In Type I it must be an edge joining a unary center coordinate to a unary leaf coordinate. In Type II, it must join an original center-sum coordinate (slope +/-s) to a unary leaf coordinate: all other original rows involving i are unary, and no available row containing a different leaf can create this support by subtraction. At the free center slice, the center coordinate on this edge must have a value allowing BOTH leaf options. If the center coordinate is the parent, that value is1; if it is the child, that value is0. Any allowed nonzero change of s that changes the binary center coordinate flips it to the restrictive value. Set D_i to the opposite conflicting leaf extreme (all-one for a restrictive parent0, all-zero for a restrictive child1). Since C_i is empty, a change in s leaves original leaf coordinates unchanged apart from z v_i; the mixed-sign property at this extreme forces z=0. The edge violation therefore cannot be repaired. This is a blocker for any nonzero change of s that is otherwise allowed at the implicated center coordinate. All other changes are already impossible on that coordinate. This argument is why the original/slack distinction matters; it is not valid to assume every nonlinear slope is an original vertex.

### Constructing the exact double

**Type I.** Select one leaf as a blocker for delta=+1 (either of the two constructions above), and another leaf as the free two-choice leaf. Freeze every remaining leaf block at an arbitrary extreme. Take these choices in the free-slice interval, with all center-only and exterior original coordinates fixed as in the free slice. The center stays c=0 at the chosen ideal (its pivot original coordinate was not varied). No same-exterior quotient member can change it to1: the blocker forbids that. Within a fixed center all frozen leaves admit no move, and the selected free leaf admits exactly two choices. Thus the quotient fiber has precisely two ideals.

**Type II.** Freeze E at either all-zero or all-one, choose one free leaf, and arrange blockers as follows. If at least one original center-sum coordinate exists, its binary value in the free-slice exterior permits at most one sign of a nonzero change in s (possibly neither, due to other such coordinates). This coordinate is outside all varying blocks E,D_i and remains fixed at the chosen ideal. Choose a distinct leaf as blocker for the permitted sign, using the original-coordinate table if C_i is nonempty or the edge argument if empty. If there is no original center-sum coordinate, then every C_i is nonempty: otherwise no original row or slack difference could have direction s+x_i. Use two separate leaves as blockers, one for each sign; the chosen free leaf is distinct from both. The sizes n>=8 ensure all these choices exist. Freeze every other leaf at an extreme. The free-slice interval proves the resulting test indicator is an ideal.

For this chosen indicator, every nonzero change in s is impossible (whether +/-1 or +/-2). Its current s need not equal1 after freezing E; the blockers work on signed changes from the chosen ideal, not on a presupposed center assignment. At fixed s, any center change is the center-exchange direction supported on E, forbidden by the extreme and w positivity. All frozen leaves then admit no move, and the single free leaf admits its two slice states. Therefore this quotient fiber also contains exactly two ideals. This completes the theorem for both star types. The constructive proof works for smaller pure star shapes whenever sufficiently many distinct leaves for the stated blockers are available, but the high-fiber classification used here is guaranteed for n>=8.

### Consequence for normalized literal-one unit profiles

In a whole normalized unit-coefficient polynomial over odd radix B, every collected coefficient equals one and every raw reciprocal token is a power of B. Hence raw token count at every occupied coefficient is 1 modulo B-1, in particular odd. More generally an odd-prime affine unit profile whose collected coefficients all have odd S-free representatives also has odd raw counts everywhere (§29). A quotient-to-exponent injective profile of this kind cannot contain the exact double just proved.

Suppose such a profile with kernel dimension d>=8 had ANY fiber above half capacity. In its lifted pivot representation all nonlinear slopes are supported on J, and every pivot outside J is free at the above-half witness (unary rows cannot restrict such a witness); so the witness count is divisible by 2^(d-|J|). Odd parity forces |J|=d>=8. The shared-star theorem §33 now applies, and this theorem yields a doubled fiber, contradiction. Therefore the new unconditional **within the supplied positive quotient grammar** uniform bound is

```
all-unit odd-radix profile, d>=8, strictly positive shifts:
        every raw coefficient count <= 2^(d-1).
```

This strengthens canonical §17.133's previous odd-count upper bound of 2^(d-1)+1 at d>=7, WITHOUT assuming constant denominator or excluding configurations by an auxiliary depth budget. It is a genuinely whole-profile obstruction rather than the individual high-unit depth lemma of §34. Zero shifts are excluded: the mixed-sign argument for all moving original blocks uses strict positivity. In the normalized literal-one asymptotic extraction apply only when positivity and the quotient-lifting conditions of §17.131 hold for the competitor. In particular, with target canonical coefficient mass W and candidate quotient deficiency d>=8, the cap requires W<=2^(d-1), an improvement over the former allowance of the odd last point. For an arbitrary numerical integer C(N) with possible carrying between exponent fibers there is no such direct inference; numerical carry across fibers may create all-unit digits despite an even raw fiber.

**Exact controls.** Built 130 supplied positive graph quotient forests on 8..10 active pivots in the two star types, with a mixture of original nonlinear rows and slack-only star directions (21 all slack-only, 19 all original, 90 mixed). Original graph coordinates were complement-doubled, guaranteeing a strictly positive conserved weight vector (all ones). Added deterministic compatible forest edges preserving the entire high-witness set; both types and optional central directions were included. Tested candidate free-leaf plus frozen-extreme indicators in the constructive ideal interval, and for each candidate enumerated all pivot assignments in its SAME affine quotient fiber. At most a few candidates per fixture were needed: 146 candidate checks, and all 130 fixtures had a verified exact double. These are exact quotient tests, not presumed scalar-injectivity tests; the analytic proof applies to any positive actual kernel or injective quotient evaluation under the stated assumptions. Replay:

```javascript
console.log((()=>{
let s=59208;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
let checks=0,fixtures=0,slackOnly=0,original=0,mixed=0,even=0;
function test(type,n,present,central,extra){let rows=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),off=Array(n).fill(0),p=Array(n).fill(-1);let add=(v,c)=>{rows.push(v);off.push(c);p.push(-1);return rows.length-1};let pairs=[];for(let i=0;i<n;i++){let a=add(rows[i].map(v=>-v),1);pairs[i]=a}
let ct=-1,ctc=-1;if(type===2&&central){let v=Array.from({length:n},(_,i)=>+(i<2));ct=add(v,-1);ctc=add(v.map(v=>-v),2)}
let star=[];for(let i=type;i<n;i++)if(present[i-type]){let v=Array.from({length:n},(_,j)=>+(j<type||j===i));let a=add(v,type===1?0:-1);add(v.map(x=>-x),type===1?1:2);star.push(a)}else p[i]=type===1?pairs[0]:ctc;
function bits(t,C=off){return rows.map((a,i)=>C[i]+a.reduce((sum,v,j)=>sum+v*(t>>j&1),0))}
function valid(x){return x.every((v,i)=>(v===0||v===1)&&(p[i]<0||v<=x[p[i]]))}
let H=[];for(let t=0;t<1<<n;t++){let x=bits(t);if(valid(x))H.push({t,x})}if(H.length<=(1<<(n-1)))throw Error("initial high");
for(let k=0;k<extra;k++){let child=rnd(rows.length),parent=rnd(rows.length);if(child===parent||p[child]>=0)continue;let a=parent,ok=true;while(a>=0){if(a===child){ok=false;break}a=p[a]}if(ok&&H.every(({x})=>x[child]<=x[parent]))p[child]=parent}
let m=present.filter(Boolean).length;if(m===0)slackOnly++;else if(m===present.length)original++;else mixed++;
let slice=H.filter(({t})=>type===1?(t&1)===0:((t&3)===1||(t&3)===2));
let groups=[];if(type===2)groups.push(rows.map((a,i)=>a[0]!==a[1]&&a.slice(2).every(x=>x===0)?i:-1).filter(i=>i>=0));for(let j=type;j<n;j++)groups.push(rows.map((a,i)=>a[j]!==0?i:-1).filter(i=>i>=0));
let base=slice[0].x;let success=false;for(let j=type;j<n&&!success;j++){let free=type===1?j-1:j-1; // group index leaf j-1 in either type
for(let mask=0;mask<1<<groups.length;mask++){let x=base.slice();for(let z=0;z<groups.length;z++)if(z!==free)for(let i of groups[z])x[i]=mask>>z&1;if(!valid(x))throw Error("interval");
let t=0;for(let i=0;i<n;i++)if(x[i])t|=1<<i;let C=x.map((v,i)=>v-rows[i].reduce((a,b,j)=>a+b*(t>>j&1),0));let count=0;for(let y=0;y<1<<n;y++){let v=bits(y,C);if(valid(v))count++}checks++;if(count===2){success=true;even++;break}}
}if(!success)throw Error("no double "+JSON.stringify({type,n,present,central,p}));fixtures++}
for(let k=0;k<130;k++){let n=8+rnd(3),type=k%2+1,present=Array.from({length:n-type},()=>rnd(2)===1);if(k%7===0)present.fill(false);if(k%7===1)present.fill(true);let central=type===2&&(present.includes(false)||rnd(2)===1);test(type,n,present,central,20)}
return {fixtures,slackOnly,original,mixed,checks,even}
})());
```

Remaining open dependency: extend the double/odd-fiber obstruction to the smaller exceptional directions (notably the six/seven-coordinate 35/64 signed-sum family), and characterize necessary zero-shift modifications. The present theorem completely eliminates the large-support positive above-half stars from all-unit coefficient profiles; the earlier individual depth analysis remains useful for mixed profiles.


## 36. Single-sum walls force a weighted binomial coefficient run and endpoint price (31 December 2026)

**Weighted synthesis and overlap audit at `0d481c317642f8f7301496a882c3da31b4628bfb`.** Checked THEORY.md, both topical indexes, this note §§24–35, weighted normal form, structural-divisibility-and-reconstruction, general-tree-state-and-feasibility, canonical asymptotic proof §§17.130–133, sparse-digit chambers, cube-first-collision-and-reflection and canonical digit map. Section 17.132's full-cube result concerns independent signed blocks with multiplicity powers of two. Sections 26,28,32 establish single-sum directions at several large-fiber walls; §35 excludes large stars from all-odd positive profiles but leaves the single-sum family open. The new strict extension is a complete forced binomial run of collected coefficient fibers, sharp multiplicative endpoint inequalities, and the consequent exclusion of the central single-sum branch from WHOLE unit-coefficient profiles. This does not assume that the common prime weight slopes coincide, or that an arbitrary weighted tree has already been normalized. The underlying cube-section and order-ideal tools are [Groenland–Johnston](https://arxiv.org/html/1810.02729) and [Stanley](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf), with the prior quotient-lift proofs; the binomial run and endpoint inequalities here follow independently.

### From one central single-sum witness to a full quotient binomial run

Let P be any finite poset with strictly positive numerical weights w on its original vertices. Supply a rational relation subspace V contained in the weight kernel (numerical transfer assumes distinct quotient classes have distinct exponents). Include order slacks. Assume that all nonlinear pivot slope rows have, up to sign, the SAME signed sum on an exceptional set J of n>=3 pivot variables, and there is a fiber with every assignment in two adjacent INTERIOR levels h,h+1 on J permitted, 1<=h<=n-2, and all exterior pivot bits independently free. This is exactly the central single-sum family of §§26,28,32 with three or more active bits. Complement the pivot bits as required so the common sum is s=sum_(i in J)t_i.

Partition original varying coordinates into B_i for unary slope +/-t_i, C for slope +/-s, and independent exterior blocks. Every B_i is nonempty because it contains its original pivot. C is nonempty: otherwise a slack difference of two original unary/constant slopes could never have nonlinear support n>=3. Each block has two complementary special assignments when its controlling parameter moves between the witness values. The two adjacent interior layers realize all four value combinations for two different pivot bits (both-one, both-zero and both orientations), and each individual bit varies in BOTH layers. Hence any two original vertices from different B_i blocks are incomparable, and every vertex of any B_i is incomparable to every vertex of C. Comparability would forbid one of the four indicator orientations realized by the witness. The exterior free pivot blocks are likewise incomparable to these and to each other. Each original coordinate in each of these blocks varies across the witness. The meet and join of all witness ideals therefore have all zeros and all ones, respectively, on their varying union with a fixed exterior. By the exact interval property of §15, ALL ideals of the induced poset on that union extend with this fixed exterior; because the blocks are pairwise incomparable, every combination of their local special assignments is legal.

Fix the exterior independent blocks at all-zero or all-one extremes in this interval, so they cannot move within a quotient class (their signed direction is supported on their own block and mixed by positivity of w). Now restrict B_1,...,B_n,C to their special pairs. Denote the B_i state by t_i and the C state by u in {0,1}, chosen to increase in the same oriented sum direction as the higher witness layer. Each allowed original coordinate difference on B_i is its signed row multiplied by delta t_i; on C the common direction demands delta u=sum_i delta t_i. Thus within this entire (n+1)-cube of combinations, quotient classes are exactly the levels of

```
k = sum_i t_i + (1-u),        0<=k<=N=n+1.
```

These fibers cannot acquire additional ideals outside this special cube. A same-quotient move on a B_i block either leaves its current special assignment unchanged or flips the ENTIRE block to the other special assignment; the B_i pivot has two states, and no other direction affects the block. Similarly a nonzero allowed move on C changes the oriented sum by exactly one (every C coordinate is binary), flipping precisely to its complementary special assignment. The exterior blocks were frozen. Therefore for every k the entire quotient fiber consists of exactly binom(N,k) raw labels. In particular the two extreme fibers are singleton. When evaluation is injective on quotient classes, these are distinct occupied exponents in arithmetic progression (successive levels differ by a constant nonzero weight, from w dot V=0). The progression need not be consecutive in the full ordered support; it is an actual progression of N+1 distinct collected positions.

### Exact weighted factorization and sharp price

Assume the supplied raw token weight is affine multiplicative in the original and slack indicators, i.e. a positive weight of the form prod a_j^(ell_j(x)) for fixed positive factors a_j and integer affine forms ell_j (or an equivalent positive exponential of an affine real form). This includes the reciprocal-radix and multivariate odd-prime normalized grammars. It does not assume the profile already has intrinsic minimal cost.

On the special cube above, with independent bits z_i=t_i on B_i and z_N=1-u on C, the raw weight factors as U prod_(i=1)^N r_i^z_i for some U>0, r_i>0, because every original and slack linear form is affine in z. Let U and W=U prod_i r_i be the two singleton endpoint coefficients. The FULL collected coefficients along the progression are exactly the coefficients of

```
U prod_(i=1)^N (1+r_i Z).
```

Unlike the full-kernel product law of §17.132, this is a binomial run ACROSS distinct coefficient fibers, derived from a single-sum wall and positive exterior freezing. If c_k denotes its kth coefficient, elementary AM-GM over the binom(N,k) distinct positive raw weights gives

```
c_k >= binom(N,k) U^(1-k/N) W^(k/N).                       (1)
```

Each factor r_i occurs in binom(N-1,k-1) products, giving the displayed geometric mean exactly. Equality holds for every k if all r_i coincide; for a fixed interior k equality likewise forces all r_i equal by comparing two subsets differing in one element. Thus the bound is sharp for any positive equal-ratio special-cube token assignment. Consequences include

```
c_k c_(N-k) >= binom(N,k)^2 U W,
sum_k c_k >= (U^(1/N)+W^(1/N))^N.
```

If the profile has collected coefficient cap one, this forces

```
U W <= binom(N,floor(N/2))^-2,
min(U,W) <= binom(N,floor(N/2))^-1.                          (2)
```

In the reciprocal radix-B case U=B^-a,W=B^-b, (2) gives a+b>=ceil(2 log_B binom(N,floor(N/2))) (depths a,b nonnegative because of the cap). In particular **the two endpoint coefficients cannot both be one**. Hence no complete normalized ALL-UNIT coefficient profile with strictly positive numerical weights can contain any such central single-sum witness with n>=3. This conclusion works in any radix, even with affine positive factors that are not odd units; the endpoint price (1) does not rely on parity. For the 35/64 wall n=6 or7 (§32), or the single-sum 5/8 wall n=4 or5, this excludes the entire branch in all-unit normalized profiles. The n=3 three-quarter single-sum branch is excluded as well. The n=2 branch may use a non-interior level and is not addressed by this argument.

### Supplement: exact odd-count parity classification

There is a useful separate combinatorial statement even without affine token weights. Suppose every quotient fiber in the positive supplied model has odd cardinality. The forced binomial row above requires N=n+1 to be of the form 2^t-1: over F_2, (1+Z)^m=prod_(j with binary bit1 of m)(1+Z^(2^j)), so all m+1 binomial coefficients are odd iff the binary digits of m are all ones.

Moreover if any B_i or C had a third local ideal beyond its special pair in this full interval, choose that nonspecial assignment and keep all other blocks special. A same-quotient move cannot change that block: a nonzero adjustment of its single controlling parameter would be +/-1 on every original coordinate, requiring a complementary special assignment at the starting end. Hence the remaining special cube gives another FULL binomial run of order N-1 (fixing a B_i state or fixing the sum state C leads to the level count for the other bits). Both N and N-1 would have to be of the form 2^t-1, impossible for N>=4. All blocks must therefore have exactly two ideal assignments, which forces each to consist of a single original vertex (prefixes of a linear extension of a k-element poset give at least k+1 ideals). Positive weights then force these N incomparable active vertices to have exactly equal numerical weights: the kernel relation changes a B_i and C with opposite signs and zero weighted sum. Its V is exactly the sum-zero plane on these vertices, apart from independent exterior directions. In an odd profile there cannot be free exterior pivots at the high witness, so d=n and no such exterior directions remain.

Conversely in this singleton-block case, for each fixed exterior indicator context, the allowed choices on the N active incomparable vertices are a cube with some bits forced. If m bits remain free, the entire local quotient histogram is the binomial row m. Thus odd fibers globally are equivalent to every nonempty exterior context having m of form 2^r-1 (including zero). For n=3..7 the central single-sum high branch could pass parity only at n=6,N=7, e.g. seven isolated equal weights with raw binomial multiplicities; the endpoint inequality above excludes that last case for an all-unit normalized coefficient profile regardless of fractional primitive depths. This clarifies the distinction between all-odd counts and actual unit coefficients.

Consequently in positive normalized ternary all-unit profiles, in addition to §35's rank>=8 half-cap, the exceptional high raw count35 for d=6 is impossible by the mandatory single-sum structure of §32. The published large section spectrum and parity now leave only 2^5+1=33 above half at rank6; whether that remaining dyadic case can occur is not determined here. All transfers require actual quotient/exponent compatibility and positive shifts in the canonical §17.131 extraction; no arbitrary-weight cost lower bound or numerical carrying assertion is implied.

**Exact controls.** Independently formed 705 disjoint sign-subposet fixtures on n=3..7 pivot groups plus the common sum group (actual positive conserved weights all ones, with signed group total1 and sum group total-1), with singleton and extra signed coordinates and random within-sign forest edges. Exhaustive exact quotient grouping gave 101,888 nonempty fibers. All odd-count classification tests matched, including all 28 all-odd cases and explicit parity tests for binomial rows m=0..15. In a separate 500-fixture run assigned arbitrary signed integer exponent slopes to original coordinates with bases3,5,15 and checked fiber membership and affine product weights on every special assignment (49,600 labels). The binomial-run coefficient counts and the exact power-cleared AM-GM inequality c_k^N>=binom(N,k)^N U^(N-k) W^k matched all3,500 progression levels. Replay code below uses exact arbitrary integers; the proofs are independent of this finite range.

```javascript
console.log((()=>{
let s=5139721;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
let tests=0,allodd=0,bins=0,contextChecks=0;
function test(n,sizes){let rows=[],p=[],blocks=[];for(let i=0;i<=n;i++){let sign=i<n?1:-1,start=rows.length,L=[];for(let j=0;j<sizes[i];j++){let v=j===0?sign:j%2===1?sign:-sign;let id=rows.length;rows.push({i,sign:v});let ps=L.filter(k=>rows[k].sign===v);p.push(ps.length&&rnd(2)?ps[rnd(ps.length)]:-1);L.push(id)}blocks.push(L)}
let G=new Map();function walk(i,x){if(i===rows.length){let t=blocks.map(L=>rows[L[0]].sign===1?x[L[0]]:1-x[L[0]]);let z=rows.map(({i,sign},j)=>x[j]-sign*(i===n?t.slice(0,n).reduce((a,b)=>a+b,0):t[i])).join(",");G.set(z,(G.get(z)||0)+1);return}x.push(0);walk(i+1,x);x.pop();if(p[i]<0||x[p[i]]===1){x.push(1);walk(i+1,x);x.pop()}}walk(0,[]);let odd=[...G.values()].every(k=>k%2);let expected=sizes.every(x=>x===1)&&((n+2)&(n+1))===0;if(odd!==expected)throw Error(JSON.stringify({n,sizes,odd,expected}));tests++;bins+=G.size;if(odd)allodd++}
for(let n=3;n<=7;n++){test(n,Array(n+1).fill(1));for(let j=0;j<140;j++){let a=Array(n+1).fill(1);for(let k=0;k<rnd(4);k++)a[rnd(n+1)]+=2;test(n,a)}}
for(let m=0;m<=15;m++){let C=[1];for(let i=1;i<=m;i++){let A=Array(C.length+1).fill(0);C.forEach((x,j)=>{A[j]+=x;A[j+1]+=x});C=A}if(C.every(x=>x%2)!==(((m+1)&m)===0))throw Error("binom");contextChecks++}
return{tests,allodd,bins,contextChecks}
})());
```
```javascript
console.log((()=>{
let s=1428191;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n}
let fixtures=0,levels=0,inequalities=0,terms=0;
for(let n=3;n<=7;n++)for(let rep=0;rep<100;rep++){let sizes=Array(n+1).fill(1);for(let q=0;q<rnd(3);q++)sizes[rnd(n+1)]+=2;let rows=[],p=[],blocks=[];for(let i=0;i<=n;i++){let sign=i<n?1:-1,L=[];for(let j=0;j<sizes[i];j++){let v=j===0?sign:j%2===1?sign:-sign;rows.push({i,sign:v});let id=rows.length-1,ps=L.filter(k=>rows[k].sign===v);p.push(ps.length&&rnd(2)?ps[rnd(ps.length)]:-1);L.push(id)}blocks.push(L)}
let z=rows.map(()=>rnd(9)-4),shift=-z.reduce((a,v)=>a+Math.min(0,v),0),B=[3n,5n,15n][rnd(3)];function key(x){let t=blocks.map(L=>rows[L[0]].sign===1?x[L[0]]:1-x[L[0]]),sum=t.slice(0,n).reduce((a,b)=>a+b,0);return rows.map(({i,sign},j)=>x[j]-sign*(i===n?sum:t[i])).join(",")}
function val(x){return B**BigInt(shift+x.reduce((a,v,i)=>a+v*z[i],0))}
let G=new Map();function walk(i,x){if(i===rows.length){let k=key(x),r=G.get(k)||[0,0n];r[0]++;r[1]+=val(x);G.set(k,r);return}x.push(0);walk(i+1,x);x.pop();if(p[i]<0||x[p[i]]===1){x.push(1);walk(i+1,x);x.pop()}}walk(0,[])
let C=Array.from({length:n+2},()=>[0,0n,null]);for(let y=0;y<1<<(n+1);y++){let t=Array.from({length:n+1},(_,i)=>y>>i&1),k=t.slice(0,n).reduce((a,b)=>a+b,0)+t[n];t[n]=1-t[n];let x=rows.map(({i,sign})=>sign===1?t[i]:1-t[i]);let h=key(x),r=C[k];r[0]++;r[1]+=val(x);if(r[2]!==null&&r[2]!==h)throw Error("same level");r[2]=h;terms++}
let U=C[0][1],V=C[n+1][1],N=n+1;if(new Set(C.map(a=>a[2])).size!==N+1)throw Error("distinct");
for(let k=0;k<=N;k++){let r=C[k],g=G.get(r[2]);if(g[0]!==r[0]||g[1]!==r[1])throw Error("fiber");let lhs=r[1]**BigInt(N),rhs=BigInt(r[0])**BigInt(N)*U**BigInt(N-k)*V**BigInt(k);if(lhs<rhs)throw Error("amgm");levels++;inequalities++}fixtures++}
return{fixtures,levels,inequalities,terms}
})());
```


## 37. Exact strict-boundary recovery and rank-parameter unit verification by depth moments (31 December 2026)

**Exact-state synthesis and overlap audit at `bc54c8e7ca6d52df9c1fc7dae0ce0db75608cd35`.** Checked THEORY.md, both indexes, this note §§24–36, canonical asymptotic proof §§17.128–137 (especially the exact ideal-boundary expansion and singleton-boundary availability in §17.130, the quotient token cap in §17.131, and existing reverse-carry depth bounds), weighted normal form, general-tree-state-and-feasibility, structural-divisibility-and-reconstruction, gate-count theory, sparse-digit chambers. Section 24 already computes actual/forced quotient fiber multiplicities and residue histograms in fixed collision rank via pivot-conditioned moments. Section 17.130 enumerates full normalized profiles after reconstructing forest shifts and bounding primitive depths; it does not give a rank-parameter all-unit coefficient verifier on a supplied forest and quotient with binary-size reciprocal exponents. The new exact state is a forced-boundary zero pattern recovered from collisions alone, followed by depth moment Möbius inversion and sparse carry verification for every fiber simultaneously. The simple maximum-depth cap is inherited from the canonical reverse-carry argument, not claimed new. Literature context is the order-ideal normalization of [Altman–Arias de Reyna](https://arxiv.org/abs/2111.00671) and classical Boolean lattice incidence algebra/binomial inversion; the exact sparse-state combination is established below.

### Recover the strict primitive set from the collision partition

Let F be a rooted forest on r vertices, with supplied rational relation subspace V of dimension d contained in the weight kernel. Ideals I are binary ancestor-closed indicators, quotient classes given by I'-I in V. Supply the reciprocal-radix grammar with primitive weights B^-j_v, integers j_v>=0, radix B>=2. The uncollected token of ideal I has depth

```
J(I)=sum_(v in boundary(I)) j_v,
boundary(I)={v absent, parent present, virtual parent present at roots}.
```

Equivalently J is affine in ideal indicators (the order-slack formula from §17.133). Numerical coefficient transfer assumes V is the actual collision span, or the quotient images are injectively evaluated. A nontrivial quotient class means one of cardinality >=2.

Write I_v=F minus the entire descendant subtree rooted at v. It has singleton boundary {v}. If EVERY collected coefficient equals one, then:
- a singleton ideal's token depth must be zero;
- every raw term in a nontrivial fiber has strictly positive depth (otherwise that term alone equals one and the other positive terms exceed it).

Consequently the set of vertices with positive primitive depths is **uniquely determined by the quotient partition**:

```
S = { v : the quotient fiber of I_v has more than one label }.
```

For every ideal I, a necessary condition for an all-unit profile is the exact equivalence

```
I is singleton in its quotient fiber   iff   boundary(I) intersect S is empty.    (1)
```

This depends on no primitive weight magnitudes. In particular every positive-weight root in an intended unit profile must have depth zero: the empty ideal is its own entire fiber by strict positivity, so its boundary of roots is disjoint from S. The singleton ideal set must be a sublattice. More precisely the right-hand side of (1) imposes x_v=x_parent for each strict nonroot v, because x_v<=x_parent already holds, and x_v=1 for strict roots. It is the ideals of the forest with those edges contracted, subject to the rooted constraints. It is an exposed face of the original order polytope given by zero strict-boundary cost. In particular a meeting/intersection or union of two singleton ideals cannot collide if an all-unit profile exists. This gives cheap purely combinatorial rejection tests before denominator search.

There is also a simple **local per-vertex** depth bound, sharpening use of a global clipping depth: if the fiber of I_v has m_v labels, then

```
0<=j_v<=floor((m_v-1)/(B-1)).
```

For a unit sum of m_v primitive powers of B, canonical reduction needs exactly (m_v-1)/(B-1) elementary merges. Reversing these merges from unit depth zero increases the maximum depth by at most one per split; hence every constituent raw term has at most that depth. Apply to the token of singleton-boundary ideal I_v. Because each fiber has <=2^d labels, all strict depths are bounded above by L=floor((2^d-1)/(B-1)). This depth inequality is the earlier canonical reverse-carry bound applied at the recovered per-vertex boundary, not a new carry theorem. The equivalence (1) and the local bound are not sufficient by themselves: actual sums must still be exactly one. For example, a zero-shift ternary chain with three tokens 1/9,1/3,1/3 at its common constant fiber has strictly positive depths as required but sums to7/9.

### Exact pattern and weighted verification without enumerating the ideals

Use the pivot-conditioned move catalogue of §24. Select d pivot coordinates P on which projection of V is an isomorphism. For each pivot assignment b in {0,1}^d and each c!=b there is exactly one possible z in V projecting to c-b; compute it by rational Gaussian elimination. Keep only z in {-1,0,1}^r. For an ideal x with pivot b, define move validity x+z in J(F). Section 24 proves this is exactly a forced-bit conjunction: moved coordinates must start at the opposite binary value, each affected parent-child relation either gives one more fixed bit, fails outright, or is already satisfied. Denote the resulting list of moves by D_b, with at most 2^d-1 elements. Every label in a fiber has precisely all other labels accessible by its valid moves. In particular compute m_v and S by applying this finite catalogue to the r explicit ideals I_v; no raw exponent enumeration is needed.

For fixed b and subset A of its candidate moves, impose the joint forced bits (including pivot assignment); inconsistent assignments contribute zero. Bottom-up forest DP now computes four exact integers over all ideals satisfying these forced bits:

```
(C_A,M_A,Q_A,Z_A)
  = (number of ideals, sum J(I), sum J(I)^2,
                      number with boundary(I) intersect S empty).
```

For fixed supplied j_v these depths are affine, but importantly we do NOT create a polynomial over all possibly huge depth indices. At a vertex, the included branch (if not forced out) multiplies the child states, with no depth fee. The excluded branch is available iff no node in that subtree is forced in; since its parent is selected in this DP, the only boundary token contributed there is j_v. Its state is (1,j_v,j_v^2,indicator[v not in S]). Add included/excluded branches componentwise. Roots use the virtual parent and multiply over trees. An empty product is (1,0,0,1). Combining independent branches whose additive depths sum uses the exact rule

```
(C,M,Q,Z) times (C',M',Q',Z')
 = (CC', MC'+CM', QC'+2MM'+CQ', ZZ').
```

This follows by expanding (J+J')^2. A bottom-up forced-in-subtree flag ensures exclusions do not violate deep forced assignments. State entries use polynomial bit length in r and the given binary j sizes (and in the catalogue after inversion). Pattern-only verification can use j_v=0 everywhere, still computing Z for the recovered S.

Apply superset Möbius inversion independently to the four arrays for each b:

```
E_A = sum_(T superset A) (-1)^|T minus A| (C_T,M_T,Q_T,Z_T).
```

Its four entries count and aggregate exactly the ideals whose SET of valid nonzero moves is A, not merely at least those moves. There are at most 2^d pivot catalogues; fast Boolean-lattice inversion requires O(2^(2d) * 2^(2^d-1)) additions/subtractions across them, and polynomial-size integer arithmetic. The count C is nonnegative; discard C=0. If A is empty, test Z=C, and if nonempty test Z=0. This is an exact decision of the global necessary equivalence (1), with no enumeration of all ideals. It can return the offending pivot/subset as a failure certificate; a concrete counterexample ideal is obtained by successively forcing one more bit and repeating the same count on the offending state until all bits are fixed.

For exact unit verification with supplied depths, use J(x+z)=J(x)+J_lin(z), where J_lin is the linear part of the boundary depth functional. All ideals with exact valid move set A have collected coefficient

```
c(x)=B^(-J(x)) * K_A,
K_A=1+sum_(z in A) B^(-J_lin(z)).
```

The scalar K_A is COMMON to the entire pattern. Hence unit coefficients at every label with this pattern are equivalent to J(x) being constant on the pattern, and K_A equaling that integral power of B. If its depth moments are (C,M,Q), the exact zero-variance criterion is

```
C*Q=M*M,     H=M/C in Z,     K_A=B^H.                        (2)
```

Indeed C*Q-M^2 is the sum over unordered pairs of squared depth differences, zero exactly when all depths equal H. This is why only two moments are needed, even if the input primitive depths have thousands of binary bits. There is no pseudo-polynomial depth-index table.

To verify the final equality in (2) in bit time, treat K_A as a short sparse list of integral exponents e=0, -J_lin(z). Group equal exponents; at an exponent with multiplicity k>=B replace floor(k/B) groups of B by that many terms at exponent e+1, leaving k mod B. Each elementary merge reduces term count by B-1, so at most (2^d-1)/(B-1) are needed. Use a dictionary with arbitrary signed integer exponent keys, not arrays indexed by exponent magnitudes. Once each multiplicity is <B, uniqueness of finite radix digits (after shifting all exponents to be nonnegative) yields equality iff the only remaining nonzero digit is one at H. This verifies exact reciprocal sums across fibers even with enormous depth exponents.

**Complexity and search corollary.** All catalogues, forced-assignment combinations, moment products and sparse carry comparisons cost f(d) times a polynomial in r and input bit lengths; a direct bound uses 2^d 2^(2^d-1) times polynomial factors. Given V and primitive depths, this is an exact FPT(d) verifier of EVERY unit coefficient (and the zero pattern) on a supplied forest. It does not discover V from weights and does not assert the existence of a normalized presentation. For unit-profile search on a supplied forest and quotient, first recover S and reject via (1). Then enumerate 1<=j_v<=floor((m_v-1)/(B-1)) for v in S and j_v=0 elsewhere, using the exact verifier on each candidate. This is an exact FPT(d,|S|) algorithm, with at most L^|S| trials, and finite exhaustion is a complete failure certificate. Unlike the earlier full profile inversion in terms of all r primitive choices, no assignments to nonstrict vertices need be tried and all-fiber verification itself only depends exponentially on d. No claim of FPT(d) for the search over unknown depths is made. For intrinsic complexity apply only with the normalization and quotient-evaluation hypotheses of §17.131; no fixed target computations.

**Exact independent controls.** Generated small parent-before-child forests with weights and primitive depths including zero, random odd/even radix, and explicit genuine unit presentations using a zero-shift unary chain carrying B equal reciprocal tokens. For each retained actual rank<=3, group ideals exhaustively by weight and independently compute unit sums by scaling to a common denominator. Recover the actual collision span by exact integer row reduction. Compare the forced strict set, its boundary equivalence, per-vertex bounds and the move/depth-moment verifier. Of 1,710 retained fixtures (ranks 0,1,2,3 respectively595,474,440,201), 833 satisfied the necessary zero pattern and96 were genuine whole-unit normalized profiles. The verifier processed 8,328 nonempty exact-pattern states; every fixture-level decision matched. Included 80 mutations with one 10^40 primitive depth, checked separately by exhaustive raw group sparse carry; all were correctly rejected without constructing enormous powers. Unit-depth bounds checked on every valid example. Finite tests complement the exact derivation. Replay below uses BigInt moments, exact signed carry exponents and the pivot move catalogue; exhaustive ideal enumeration is ONLY the control path for small cases.

```javascript
console.log((()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function basis(rows,n){let A=[],P=[];function norm(v,p){let g=0n;for(let a of v)g=gcd(g,a);if(!g)return v;v=v.map(a=>a/g);if(v[p]<0n)v=v.map(a=>-a);return v}
for(let row of rows){let v=row.map(BigInt);for(let k=0;k<P.length;k++){let p=P[k],a=A[k];if(v[p])v=norm(v.map((x,i)=>x*a[p]-a[i]*v[p]),p)}
let p=v.findIndex(x=>x!==0n);if(p<0)continue;v=norm(v,p);for(let k=0;k<P.length;k++){let a=A[k];if(a[p])A[k]=norm(a.map((x,i)=>x*v[p]-a[p]*v[i]),P[k])}P.push(p);A.push(v)}
return {A,P}}
function ideals(p){let r=p.length, ret=[];for(let x=0;x<1<<r;x++){if(p.every((v,i)=>v<0||!(x>>i&1)||(x>>v&1)))ret.push(x)}return ret}
function brute(p,w){let xs=ideals(p),G=new Map();for(let x of xs){let t=w.reduce((s,a,i)=>s+((x>>i&1)?a:0),0);if(!G.has(t))G.set(t,[]);G.get(t).push(x)}let rows=[];for(let L of G.values())for(let x of L.slice(1))rows.push(p.map((_,i)=>(x>>i&1)-(L[0]>>i&1)));return {xs,G,...basis(rows,p.length)}}
function boundary(p,x){return p.map((v,i)=>i).filter(i=>!(x>>i&1)&&(p[i]<0||(x>>p[i]&1)))}
function single(p,v){let m=(1<<p.length)-1;for(let i=0;i<p.length;i++){let j=i;while(j>=0&&j!==v)j=p[j];if(j===v)m&=~(1<<i)}return m}
function catalogue(p,A,P){let r=p.length,d=P.length,D=1<<d,den=A.reduce((a,v,k)=>a*v[P[k]],1n),res=[];
function force(req,i,v){if(req[i]!==-1&&req[i]!==v)return false;req[i]=v;return true}
for(let b=0;b<D;b++){let base=Array(r).fill(-1);P.forEach((p,k)=>base[p]=b>>k&1);let moves=[];
for(let c=0;c<D;c++){if(c===b)continue;let z=Array(r).fill(0n);A.forEach((row,k)=>{let s=BigInt((c>>k&1)-(b>>k&1))*den/row[P[k]];for(let i=0;i<r;i++)z[i]+=s*row[i]});if(z.some(a=>a%den!==0n||a>den||a<-den))continue;z=z.map(a=>Number(a/den));let req=base.slice(),ok=true;for(let i=0;i<r;i++)if(z[i])ok=force(req,i,z[i]===1?0:1)&&ok;
for(let i=0;i<r;i++){let j=p[i];if(j<0)continue;let a=z[j],q=z[i];if(a&&q){if(q===1&&a===-1)ok=false}else if(a){if(a===-1)ok=force(req,i,0)&&ok}else if(q){if(q===1)ok=force(req,j,1)&&ok}}
if(ok)moves.push({z,req})}res.push({base,moves})}
return res}
function coeffCarry(es,B,target){let m=new Map();for(let e of es)m.set(e,(m.get(e)||0)+1);while(true){let found=false;for(let [e,k] of m){if(k>=B){let q=Math.floor(k/B);m.set(e,k%B);m.set(e+1n,(m.get(e+1n)||0)+q);found=true;break}}if(!found)break}return [...m].filter(([e,k])=>k>0).length===1&&m.get(target)===1}
function moments(p,req,j,strict){let r=p.length,ch=Array.from({length:r+1},()=>[]);p.forEach((a,i)=>ch[a<0?r:a].push(i));let forced=Array(r).fill(false);for(let i=r-1;i>=0;i--)forced[i]=req[i]===1||ch[i].some(k=>forced[k]);
function plus(a,b){return a.map((v,i)=>v+b[i])}
function product(a,b){return [a[0]*b[0],a[1]*b[0]+a[0]*b[1],a[2]*b[0]+2n*a[1]*b[1]+a[0]*b[2],a[3]*b[3]]}
const one=[1n,0n,0n,1n],zero=[0n,0n,0n,0n];
function rec(i){let v=zero;if(req[i]!==0){v=one;for(let k of ch[i])v=product(v,rec(k))}if(!forced[i])v=plus(v,[1n,j[i],j[i]*j[i],strict[i]?0n:1n]);return v}
let a=one;for(let k of ch[r])a=product(a,rec(k));return a}
function verify(p,A,P,j,B){let C=catalogue(p,A,P),r=p.length;function active(x){let b=P.reduce((v,p,i)=>v+((x>>p&1)<<i),0);return C[b].moves.filter(({req})=>req.every((v,i)=>v<0||v===(x>>i&1))).length}
let strict=p.map((_,v)=>active(single(p,v))>0),bound=p.map((_,v)=>Math.floor(active(single(p,v))/(B-1))),pattern=true,valid=true,states=0;
for(let {base,moves} of C){let D=1<<moves.length,S=[];for(let mask=0;mask<D;mask++){let req=base.slice(),ok=true;for(let k=0;k<moves.length;k++)if(mask>>k&1){for(let i=0;i<r;i++){let v=moves[k].req[i];if(v<0)continue;if(req[i]>=0&&req[i]!==v){ok=false;break}req[i]=v}if(!ok)break}S.push(ok?moments(p,req,j,strict):[0n,0n,0n,0n])}
for(let k=0;k<moves.length;k++)for(let mask=0;mask<D;mask++)if(!(mask>>k&1))S[mask]=S[mask].map((a,i)=>a-S[mask|(1<<k)][i]);
for(let mask=0;mask<D;mask++){let [c,u,v,z]=S[mask];if(c===0n)continue;states++;if(mask===0?z!==c:z!==0n)pattern=false;if(c*v!==u*u){valid=false;continue}let depth=u/c,exps=[0n];for(let k=0;k<moves.length;k++)if(mask>>k&1){let a=moves[k].z,lin=j.reduce((s,v,i)=>s+v*BigInt(p[i]<0?-a[i]:a[p[i]]-a[i]),0n);exps.push(-lin)}if(!coeffCarry(exps,B,depth))valid=false}}
return{strict,bound,pattern,valid,states}}
let seed=172901;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let cases=0,states=0,valids=0,patterns=0,ranks=[0,0,0,0],large=0,largeValid=0;
function test(p,w,j,B){let Q=brute(p,w),d=Q.P.length;if(d>3)return;let R=verify(p,Q.A,Q.P,j.map(BigInt),B),groups=new Map();for(let a of Q.G.values())for(let x of a)groups.set(x,a.length);let S=p.map((_,v)=>groups.get(single(p,v))>1),pat=Q.xs.every(x=>(groups.get(x)>1)===boundary(p,x).some(v=>S[v]));if(pat!==R.pattern||S.some((v,i)=>v!==R.strict[i]))throw Error("pattern");let big=j.some(v=>BigInt(v)>100n),ok;
if(!big){let J=j.reduce((a,b)=>a+Number(b),0),target=BigInt(B)**BigInt(J);ok=[...Q.G.values()].every(a=>a.reduce((s,x)=>s+BigInt(B)**BigInt(J-boundary(p,x).reduce((s,v)=>s+Number(j[v]),0)),0n)===target)}else{ok=[...Q.G.values()].every(a=>coeffCarry(a.map(x=>-boundary(p,x).reduce((s,v)=>s+BigInt(j[v]),0n)),B,0n));large++;if(ok)largeValid++}
if(ok!==R.valid)throw Error("unit "+JSON.stringify({p,w,j:j.map(String),B,ok,R}));if(ok&&!pat)throw Error("necessary");if(ok&&j.some((v,i)=>BigInt(v)>BigInt(R.bound[i])))throw Error("depth");cases++;ranks[d]++;states+=R.states;if(ok)valids++;if(pat)patterns++}
for(let k=0;k<2000;k++){let n=2+rnd(7),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=Array.from({length:n},()=>rnd(12)),j=Array.from({length:n},()=>rnd(5));test(p,w,j,2+rnd(4))}
for(let k=0;k<80;k++){let n=3+rnd(4),p=[-1,0,1],w=[0,0,10],j=[1,1,1];for(let i=3;i<n;i++){p.push(-1);w.push(20*2**(i-3));j.push(0)}test(p,w,j,3);let a=[...j];a[2]=10n**40n;test(p,w,a,3)}
for(let B=2;B<=4;B++){let p=Array.from({length:B},(_,i)=>i-1),w=Array(B).fill(0);w[B-1]=10;test(p,w,Array(B).fill(1),B)}
return{cases,ranks,states,valids,patterns,large,largeValid}
})());
```


## 38. Strict-support rank bound and fixed-parameter search of unknown reciprocal depths (31 December 2026)

**Swarm synthesis / duplicate audit at `67d9a2cb68280975110adc0db3c0e25d70fb6d88`.** Checked the entire 20-chat project roster (19 ordinary and one Work, zero supported direct sends). Read THEORY.md, both topical indexes, this packet §§24,35–37, canonical asymptotic proof §§17.130–137 (especially singleton-boundary inversion, reverse-carry cap and positive subtree mass), cube-first-collision-and-reflection, and general-tree-state-and-feasibility. Section 37 already recovers the strict support and gives an FPT(d,|S|) search for unknown depths; the canonical antichain bounds and chain collapse depend on strict structure but do not bound the cardinality of the recovered strict set by the supplied relation rank. **Strict extension:** use unique positive-root or negative-terminal move witnesses to bound |S| by a function of d alone, then invoke the existing verifier, without enumerating primitive depths at nonstrict vertices. No fixed exponent, no new chat, no Drive operation.

**Theorem.** Let F be a rooted forest, nonnegative numerical shifts w, and require every descendant subtree to have strictly positive *total* shift. Let V be a supplied rational d-dimensional subspace of ker(w). As in §37, quotient order ideals by differences in V. Put I_v=F minus T_v, where T_v is the subtree at v, and S={v : I_v has a nonsingleton quotient fiber}. Then

```
|S| <= |V intersect {-1,0,1}^r minus {0}| <= 3^d-1.
```

This is a combinatorial bound even without a unit profile; the nonnegative shifts and positive subtree masses are required. All strictly positive shifts satisfy it. The positive subtree mass condition also holds for the canonical unit polynomial grammar, where a degree-zero rooted subtree with its leading unit plus positive constant violates normalization.

**Proof.** Choose any nonzero valid move z=I'-I_v for each v in S. Its positive support, if nonempty, lies entirely in T_v, and must contain v because I' is ancestor closed. In this case v is the unique ancestor-minimal element (root) of the positive support. Thus z uniquely determines v.

Otherwise z is nonpositive. Weight conservation and nonnegative shifts imply every removed vertex has shift zero. If a removed vertex a is not an ancestor of v, it lies outside T_v and its entire subtree was in I_v. Ancestor closure of I' forces its whole subtree removed, contradicting strictly positive subtree mass. Therefore the nonempty removed set consists solely of ancestors of v; it contains parent(v) because removal of an ancestor forces removal of every intervening descendant originally present. Its unique deepest member is u=parent(v). If u had any other child, that child's whole positive-mass subtree would also have to be removed, contradiction. Thus u has exactly one child, v, so this nonpositive z again uniquely determines v. A root v cannot fall into this second case. Every selected z is a distinct nonzero ternary vector of V. Projection onto d independent pivot coordinates is injective on V and maps these vectors into the nonzero ternary cube of size 3^d−1. This proves the bound. In particular the negative-only argument needs positive subtree mass even when individual shifts vanish.

**Strict-edge localization for strictly positive shifts.** Let D be the set of original coordinates on which some vector of V is nonzero. Suppose the necessary singleton-boundary equivalence (1) of §37 holds. Then every v in S is nonroot, and both v and its parent belong to D. Proof: fix the indicator outside D to any realizable exterior context. Ideals with that exterior context are closed under union and intersection, so have unique minimum and maximum under inclusion. These extrema are singleton quotient fibers: a move in V preserves the exterior context, and any other ideal in the context strictly increases weight above its minimum and strictly decreases weight below its maximum. For v outside D, choose the context of I_v, in which v is fixed absent. The maximum still contains its parent (if any), hence has v in its boundary. For v in D but parent(v) outside D, the minimum in the context of I_v still excludes v and contains its fixed parent. In both cases the singleton ideal with boundary v contradicts (1). Roots are excluded because the global empty ideal is singleton and has every root as boundary. In particular if D has no original forest edge inside it and all shifts are positive, a nontrivial collision cannot occur in a whole-unit reciprocal profile. This is not a claim about an arbitrary supplied poset or about zero-shift roots.

**FPT(d) feasibility, including unknown depths.** Recover S and each m_v by §37's pivot catalogue. The necessary strict depth range is 1 <= j_v <= floor((m_v−1)/(B−1)), and j_v=0 outside S. Every m_v <=2^d, so L=floor((2^d−1)/(B−1)). Reject immediately if a strict interval is empty. Otherwise search at most max(1,L)^(3^d−1) assignments, applying the exact fixed-rank depth-moment and sparse carry verifier of §37. This is deterministic FPT in d **alone**, with polynomial factors in input bit size and forest length; it is a feasibility/constructive search of all nonnegative integer primitive depths, not just a verifier of given depths. In the all-unit case the sum of all primitive depths is bounded by (3^d−1)L. The exact local bound can be substantially smaller. No claim is made that such a parameterized algorithm discovers V or solves the unrestricted intrinsic complexity problem; use canonical §17.131 for numerical quotient injectivity and literal-one transfer. This is a direct synthesis of the old reverse-carry theorem, the exact §37 algorithm, and the new rank-only support bound.

**Exact independent controls.** 9,638 retained positive-subtree-mass forest fixtures with integer shifts (including zero), exact scalar collision groups, ranks 0 through 8 and radices 2–6. All 34,218 mixed/positive-root and 4,592 purely negative move witnesses uniquely reconstructed their strict vertex; no direction reused across distinct strict vertices. The rank cap and positive edge localization matched every applicable case (3,092 positive-shift fixtures satisfying the singleton pattern); 3,122 whole-unit controls, including 30 fractional ones, matched the depth cap. These checks complement the proof; they do not imply numerical kernel discovery at large sizes. Replay below is deterministic and uses exact integer weight sums and BigInt fraction-free row elimination.

```javascript
console.log((()=>{
let seed=90538;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
function test(p,w,B){let r=p.length,n=1<<r,sub=p.map((_,i)=>1<<i);for(let i=r-1;i>=0;i--)if(p[i]>=0)sub[p[i]]|=sub[i];let mass=sub.map(m=>w.reduce((a,b,i)=>a+((m>>i&1)?b:0),0));if(mass.some(v=>v===0))return;
let xs=[],G=new Map(),groups=new Map();for(let x=0;x<n;x++){if(p.some((j,i)=>j>=0&&(x>>i&1)&&!(x>>j&1)))continue;xs.push(x);let t=w.reduce((a,b,i)=>a+((x>>i&1)?b:0),0);if(!G.has(t))G.set(t,[]);G.get(t).push(x)}
let rows=[],D=0;for(let L of G.values())for(let x of L){groups.set(x,L);if(x!==L[0]){D|=x^L[0];rows.push(p.map((_,i)=>BigInt((x>>i&1)-(L[0]>>i&1))))}}
let A=[],P=[];function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}for(let v of rows){v=v.slice();for(let i=0;i<A.length;i++){let a=A[i],q=P[i];if(v[q]){v=v.map((x,j)=>x*a[q]-a[j]*v[q]);let g=v.reduce(gcd,0n);if(g)v=v.map(x=>x/g)}}let q=v.findIndex(x=>x!==0n);if(q>=0){A.push(v);P.push(q)}}let d=A.length,S=0,used=new Map();
for(let v=0;v<r;v++){let x=(n-1)^sub[v],L=groups.get(x);if(L.length<2)continue;S|=1<<v;for(let y of L){if(y===x)continue;let plus=y&~x,minus=x&~y,z=plus+','+minus;if(plus){if(!(plus>>v&1)||(plus&~sub[v]))throw Error('positive support');positive++}else{let u=minus.toString(2).length-1;if(p[v]!==u||p.filter(a=>a===u).length!==1||w[u]!==0)throw Error('negative parent');negative++}if(used.has(z)&&used.get(z)!==v)throw Error('duplicate');used.set(z,v)}}
let count=m=>m.toString(2).replace(/0/g,'').length;if(count(S)>3**d-1)throw Error('bound');if([...used].length>3**d-1)throw Error('moves bound');
let boundary=x=>p.reduce((m,j,i)=>m|((!(x>>i&1)&&(j<0||(x>>j&1)))?1<<i:0),0);let pattern=xs.every(x=>(groups.get(x).length>1)===Boolean(boundary(x)&S));if(pattern&&w.every(a=>a>0)){for(let v=0;v<r;v++)if(S>>v&1){if(!(D>>v&1)||p[v]<0||!(D>>p[v]&1))throw Error('localization')}posPatterns++}
let j=p.map((_,i)=>S>>i&1?1+rnd(3):0),depth=x=>j.reduce((a,b,i)=>a+(boundary(x)>>i&1?b:0),0),J=j.reduce((a,b)=>a+b,0),target=BigInt(B)**BigInt(J),ok=[...G.values()].every(L=>L.reduce((a,x)=>a+BigInt(B)**BigInt(J-depth(x)),0n)===target);if(ok){unit++;if(S)fractional++;if(!pattern)throw Error('unit pattern');for(let v=0;v<r;v++)if(j[v]>Math.floor((groups.get((n-1)^sub[v]).length-1)/(B-1)))throw Error('depth cap')}
cases++;maxS=Math.max(maxS,count(S));ranks[d]=(ranks[d]||0)+1}
let cases=0,positive=0,negative=0,posPatterns=0,unit=0,fractional=0,maxS=0,ranks={};for(let k=0;k<12000;k++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=Array.from({length:n},()=>rnd(12));test(p,w,2+rnd(4));}
for(let B=2;B<=6;B++)for(let k=0;k<100;k++){let p=Array.from({length:B},(_,i)=>i-1),w=Array(B).fill(0);w[B-1]=1+rnd(5);for(let i=0;i<3;i++){p.push(-1);w.push(50*2**i)}test(p,w,B)}
return {cases,positive,negative,posPatterns,unit,fractional,maxS,ranks};
})());
```


## 39. Exact zero-shift rank splitting, sharper strict support and collision-free positive-skeleton classification (31 December 2026)

**Bounds synthesis / overlap audit at `9a9dd5bb5dab7c90de79ff289104a183af176617`.** Checked THEORY.md, both indexes, this packet §§24,37–38, fixed-defect-rank-shells, canonical ternary digit map, gate-count growth and weighted normal form, and canonical asymptotic proof §§17.130–145 (including deletion of zero nodes in §17.137 and unary unit-root/first-branch reductions). Zero-node deletion preserves the unweighted support and prior constant-path results give direct-support reductions under bounded zero budgets; neither is new. The strict extension below splits actual numerical collision rank exactly, improves the strict-vertex bound by the zero-reduced rank, and gives a complete primitive-coefficient classification in the zero-reduced rank-zero stratum, without a zero-budget cap. Distinguish the actual numerical span from an arbitrary supplied kernel subspace.

Let F have nonnegative shifts w and positive total mass in every descendant subtree. Let Z={v:w_v=0}, z=|Z|, P=F minus Z with the induced ancestor order (connect each positive vertex to its nearest positive ancestor if present), and V the **actual** rational span of differences of equal-weight ideals. Write V_+ for the corresponding actual collision span on P, with d_+=dim V_+, d=dim V.

**1. Rank identity.** Projection of F ideals to P ideals is surjective: take the downward closure in F of the selected positive vertices. Every zero vertex u has e_u in V: the ideal consisting of its proper ancestors can be enlarged by u alone without changing weight. Hence V contains the entire zero-coordinate subspace. Projecting any original equal-weight pair to P gives an equal-weight pair, and every equal-weight pair on P lifts by the stated downward closures. Therefore

```
V = Q^Z direct-sum V_+   (under the original coordinate splitting),
d = z + d_+.
```

The rank identity is exact and does not merely count the zero vertices as a lower bound.

**2. Sharper strict support.** Let n_1 be the number of zero vertices having exactly one original child, which is positive. For the recovered set S of §37 (even before checking a unit profile),

```
|S| <= z + n_1 + 3^(d-z)-1 <= 2z+3^(d-z)-1.
```

Proof: every zero vertex is in S, since adding it to I_v preserves weight. Consider any positive v in S. If I_v has a valid witness move z' with nonempty positive support, that support contains v and is wholly within its subtree, as in §38. Its projection onto P still contains v and determines it as unique ancestor-minimal positive support element. Projection is a nonzero ternary vector in V_+, so there are at most 3^d_+−1 distinct possible v of this witness type. Otherwise every witness is nonpositive; §38 proves parent(v) is zero and has v as its sole child. There are at most n_1 such v. Taking the union proves the bound, and the search of §38 may use its minimum with 3^d−1 and r. When d_+=0, the description of S is exact: all zero vertices and precisely the positive children of unary zero parents. Indeed deleting that zero parent alone from I_v is legal (its only descendant child is already absent) and weight-preserving; the preceding proof excludes every other positive strict vertex.

**3. Exact all-unit profiles when d_+=0.** In this stratum the primitive depths j_v>=0 produce a whole-unit normalized reciprocal-B polynomial if and only if:
- Every zero vertex is unary (zero leaves were already ruled out by subtree mass).
- Partition F into maximal zero chains together with their terminal positive vertex; positive vertices with no preceding zeros are singleton blocks. For each block C, sum_(v in C) B^-j_v=1.

To prove necessity, replace each positive shift by its own distinct variable x_v and every zero-shift factor by 1, obtaining a multiaffine forest polynomial. Its support consists of positive-skeleton ideals; d_+=0 says distinct skeleton ideals cannot collide under numerical evaluation. Consequently this multivariate polynomial itself has all occupied coefficients exactly one. Different forest roots have disjoint variable sets and every factor's full monomial has coefficient one (unique all-selected original ideal). Coefficients of a product of disjoint-variable factors are products, so by selecting the full monomial of every other factor, each individual factor must also have all coefficients one. Proceed recursively. A positive root of a unit subtree requires its primitive constant one, with its child product unit. At a zero root of a unit subtree, follow the unary zero chain until reaching the first branching zero or positive terminal vertex; all preceding primitive constants contribute only to the overall constant. If the terminal vertex is a branching zero, its product contains at least two nonconstant disjoint-variable factors. For ANY coefficient in one factor, choose the complete monomials of the other factors; the result is a nonconstant monomial, hence its coefficient is one and unaffected by the outer additive constants. Thus every child factor has constant one, and the overall constant exceeds one by positivity of the primitive constants. This is impossible. If the terminal vertex is positive, the sum of primitive constants on the chain and terminal equals one, and its child product is all-unit. Repeat. The converse follows by collapsing each block's sum to unit and using the injective positive-skeleton evaluation; the resulting forest has all primitives one. This argument uses disjoint *formal* variable sets, not a claim of numerical disjointness when d_+>0.

The condition can be checked and each actual block reduced by the sparse carry routine of §37. Every nontrivial block has length congruent to 1 modulo B−1, and maximum depth at most (|C|−1)/(B−1), by reverse carry. A nontrivial block contains at least B vertices, so every nonzero zero budget in this stratum is at least B−1. The exact strict set agrees with part2: in a block of length>1 every primitive is strictly subunit; singletons have j=0.

**4. Rank bound for genuine fractional advantage.** For the established ternary normalization, the existing nine-zero necessary condition for a strictly cheaper fractional realization (canonical first-branch reductions through the eight-zero range) combines with d=z+d_+ and the zero-reduced collision-free classification. Such a witness must satisfy z>=9 and d_+>=1, hence **actual collision rank d>=10**. Equivalently every supplied normalized ternary whole-unit forest at actual collision rank <=9 admits an integral direct-support forest at no greater budget: if z<=8 use the canonical reduction; if z=9, d_+=0 and use part3. This is a rank-relative strengthening, not an unconditional exact intercept theorem or fixed-target result. If d_+ is positive, zero branching is not universally excluded: in radix2, a two-vertex zero chain with primitive constants 1/2 then 1/4, ending at a branching zero with two positive unit-shift leaves of constant1/2, realizes 3/4+(x+1/2)^2=1+x+x^2. (The root zero has one child and the second zero has two.) Its z=2,d_+=1, showing why the rank-zero hypothesis in part3 cannot be dropped. This example admits a cheaper direct support and is not a genuine fractional advantage.

**Exact controls.** In 12,360 deterministic positive-subtree-mass forest fixtures (including generated unary carry blocks, invalid block mutations, and the explicit rank-one branching example), exact fraction-free ranks matched d=z+d_+ and the refined strict bound. 2,385 fixtures strictly tightened the prior bound. Among 5,398 zero-reduced rank-zero cases, the two-part criterion matched every exact scaled coefficient evaluation, including 942 unit profiles (400 fractional), and 126 zero-branch exclusions. The unique deliberately constructed rank-one branching fixture passed. Finite controls are not used as the proof.

```javascript
console.log((()=>{
let seed=51173;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
function rank(rows){let A=[],P=[];function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}for(let v of rows){v=v.map(BigInt);for(let i=0;i<A.length;i++){let a=A[i],q=P[i];if(v[q]){v=v.map((x,j)=>x*a[q]-a[j]*v[q]);let g=v.reduce(gcd,0n);if(g)v=v.map(x=>x/g)}}let q=v.findIndex(x=>x!==0n);if(q>=0){A.push(v);P.push(q)}}return A.length}
function groups(p,w){let n=1<<p.length,G=new Map();for(let x=0;x<n;x++){if(p.some((j,i)=>j>=0&&(x>>i&1)&&!(x>>j&1)))continue;let t=w.reduce((a,b,i)=>a+((x>>i&1)?b:0),0);if(!G.has(t))G.set(t,[]);G.get(t).push(x)}let rows=[];for(let a of G.values())for(let x of a.slice(1))rows.push(p.map((_,i)=>(x>>i&1)-(a[0]>>i&1)));return {G,d:rank(rows)}}
function test(p,w,j,B){let r=p.length,n=1<<r,sub=p.map((_,i)=>1<<i),ch=p.map((_,i)=>p.map((v,k)=>v===i?k:-1).filter(k=>k>=0));for(let i=r-1;i>=0;i--)if(p[i]>=0)sub[p[i]]|=sub[i];if(sub.some(m=>w.reduce((a,b,i)=>a+((m>>i&1)?b:0),0)===0))return;
let Z=w.map((a,i)=>a===0?i:-1).filter(i=>i>=0),U=w.map((a,i)=>a>0?i:-1).filter(i=>i>=0),z=Z.length, pp=U.map(i=>{let a=p[i];while(a>=0&&w[a]===0)a=p[a];return U.indexOf(a)}),W=U.map(i=>w[i]),R=groups(p,w),Q=groups(pp,W),d=R.d;if(d!==z+Q.d)throw Error('split');let sizes=new Map();for(let L of R.G.values())for(let x of L)sizes.set(x,L.length);let S=p.map((_,i)=>i).filter(v=>sizes.get((n-1)^sub[v])>1),N=Z.filter(v=>ch[v].length===1&&w[ch[v][0]]>0).length;if(S.length>z+N+3**Q.d-1)throw Error('bound');if(S.length>z+2**z*(3**Q.d-1)+z)throw Error('bad');
let J=j.reduce((a,b)=>a+b,0),target=BigInt(B)**BigInt(J),depth=x=>j.reduce((a,b,i)=>a+(!(x>>i&1)&&(p[i]<0||(x>>p[i]&1))?b:0),0);let ok=[...R.G.values()].every(L=>L.reduce((a,x)=>a+BigInt(B)**BigInt(J-depth(x)),0n)===target);
if(Q.d===0){let expect=Z.every(i=>ch[i].length===1);if(expect){for(let v of U){let block=[v],a=p[v];while(a>=0&&w[a]===0){block.push(a);a=p[a]}if(block.reduce((a,i)=>a+BigInt(B)**BigInt(J-j[i]),0n)!==target)expect=false}}if(expect!==ok)throw Error('classification');zeroRank++;if(ok){zeroUnit++;if(z)zeroFractional++}if(Z.some(i=>ch[i].length>1))branchExcluded++}
if(ok&&Q.d===1&&Z.some(i=>ch[i].length>1))rankOneBranch++;if(ok)unit++;if(z+N+3**Q.d-1<3**d-1)strictCap++;cases++}
let cases=0,zeroRank=0,zeroUnit=0,zeroFractional=0,branchExcluded=0,strictCap=0,rankOneBranch=0,unit=0;
for(let k=0;k<16000;k++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=Array.from({length:n},()=>rnd(8)),j=Array.from({length:n},()=>rnd(4));test(p,w,j,2+rnd(4))}
for(let B=2;B<=5;B++){for(let k=0;k<100;k++){let p=Array.from({length:B},(_,i)=>i-1),w=Array(B).fill(0),j=Array(B).fill(1);w[B-1]=1+rnd(3);p.push(-1);w.push(100);j.push(0);test(p,w,j,B);let bad=j.slice();bad[0]=2;test(p,w,bad,B)}}
test([-1,0,1,1],[0,0,1,1],[1,2,1,1],2); // (1/2+1/4)+(x+1/2)^2
return {cases,zeroRank,zeroUnit,zeroFractional,branchExcluded,strictCap,rankOneBranch,unit};
})());
```


## 40. First-branch Newton rank reserve and rank-thirteen fractional-advantage barrier (31 December 2026)

**Literature and overlap audit at `5288258ddb449bc5b5f8d2c670d959593dbfe94a`.** Read THEORY.md, both topical indexes, this packet §§22,37–39, fixed-defect ranks, canonical digit map and canonical asymptotic proof §§17.130,137–145,159,165,168. Primary sources checked: [Gao–Lauder, Decomposition of polytopes and polynomials, Lemma 1](https://arxiv.org/html/math/0012099), the classical Newton Minkowski-sum law; [Guàrdia–Montes–Nart](https://arxiv.org/abs/0807.2620), valuation Newton polygon context; [Altman–Arias de Reyna, §§2.2–2.3, Proposition 2.15 and Definition 2.30](https://arxiv.org/html/2111.00671v6), multilinear/read-once low-defect grammar. These are background, not claims they prove the rank barrier. Canonical §17.159 already supplies the precise multivariate almost-unit Newton homothety and pairwise distinct positive depth code in dimension at least two. Section 17.145 already supplies direct-support reduction for at most eight zeros; §39 supplies actual rank splitting and the rank-zero positive skeleton classification. **Strict extension:** connect homothety to each child's positive-coordinate span, rule out rank-one internal kernels supplying multiple thick rays, and combine with direct chain replacement. No dependence on the 44-term universal intercept theorem; no target-solving computation.

### A rank-one quotient has at most one thick positive ray

Let A:Q^s -> W be linear with one-dimensional kernel, and assume a positive linear weight on the original s coordinates factors through A. Consider the set of images of any collection of binary vectors. A thick ray from zero contains two distinct nonzero images on that ray. Then at most ONE ray is thick.

Proof. For one such pair x,y choose orientation A(y)=lambda A(x), lambda>1. The nonzero vector v=y−lambda*x lies in the kernel. Its negative support is exactly the support of x (since x,y binary and lambda>1); its positive support is precisely supp(y) minus supp(x). All positive entries are one. The factored strictly positive weight forces both signs. For a second pair oriented to increasing image, its corresponding kernel vector is a nonzero multiple of v. If a positive multiple, the negative support is identical, so its smaller binary member is exactly x and its ray the same. If a negative multiple, all negative entries of v must have the same magnitude, since the second vector has its positive entries all one. The negative entries of v have magnitudes lambda or lambda−1, so either supp(x) is disjoint from supp(y), or supp(x) is contained in supp(y). In either case the support of the smaller member of the second pair is supp(y) minus supp(x), whose binary indicator is y or y−x respectively; its image is a strictly positive multiple of A(x). Therefore it again lies on the same ray. A zero-dimensional kernel has no thick rays because distinct nonzero binary vectors cannot be positive scalar multiples. The lemma concerns distinct **collected images**, not raw multiplicity at one image, and does not assert a bound on the number of points on its single thick ray.

### Exposed fractional branch rank accounting

In a unit normalized reciprocal-radix forest, strip products of monic unit factors and positive-shift unit roots as in §17.145 (monic integral product over Q implies integral monic factors by Gauss's lemma, and positivity plus leading coefficient one bounds each coefficient by one). Follow an exposed zero-shift root down its unary zero chain. If it ends at a positive-shift root, the chain constant sum is one and can be replaced by the corresponding unit positive root; then repeat on its unit child product. Otherwise it ends at a branching zero with k>=2 nonconstant child factors F_i. The component polynomial is the sum of the positive constants along the exposed zero chain and the product H=prod F_i. Thus H has subunit positive constant and every occupied nonconstant coefficient one. Each F_i is monic, has coefficients <=1, has positive constant and support at positive shifts except at zero.

Use the actual collision quotient on the positive skeleton of THIS CHILD FOREST, not necessarily the ambient global quotient: every local equal-weight pair extends to original ideals with fixed exterior by adding the appropriate ancestor path, so its actual relation space is embedded in the global positive-skeleton space. As in §39, the quotient lattice is free after saturating the rational relation space, with numerical evaluation injective on the support of H and each F_i. Write W_i for the span of the positive coordinate images in child i, r_i for its positive vertex count, r=sum r_i, d_loc for the actual collision rank of this positive child forest. Each child support spans W_i because differences of path ideals give all its coordinate vectors. The positivity of actual shifts supplies a common positive functional.

Apply canonical §17.159 to the lifted product. The Newton polytopes of the factors are homothetic to a common t-dimensional pointed polytope at zero, t>=1, so all W_i are the SAME t-dimensional space. In particular the full coordinate image has dimension t. Set a_i=r_i−t (the kernel dimension of the quotient restricted to child i's original positive-coordinate subspace). Then the exact reserve is

```
r = kt + sum_i a_i,
d_loc = (k−1)t + sum_i a_i <= d_+ (global positive collision rank).
```

This accounts for internal coordinate kernels as well as the necessary cross-factor alignment. The internal a_i may include relations generated globally within the child forest, not merely equal sums within factor i.

If t>=2, §17.159 forces the homothety depths to be distinct. If every a_i=0, each factor support on an origin extreme ray has just its positive endpoint (injective binary projection). The k distinct homothety lengths then give a unique smallest positive product exponent on that ray, contributed by exactly one factor; its coefficient is at most the product of the other subunit constants, strictly less than one. Contradiction. Thus at least one a_i>=1.

For k=2, if either a_i=0 its support on every common origin ray is a binomial. On each ray the two factors' smallest positive support positions must coincide: otherwise the smaller position receives a single nonconstant term times the other subunit constant, strictly less than one. The binomial's positive position is its endpoint. The opposite factor must therefore be at least as long on every ray, and strictly longer since the homothety depths are distinct. It has two distinct positive positions on EACH common origin ray. A pointed t-dimensional polytope has at least t origin rays, so for t>=2 the rank-one quotient lemma excludes a_i=1 on that opposite side. Hence when exactly one child is injective, the opposite internal kernel dimension is >=2; if neither injective the sum is already >=2. In all cases k=2,t>=2 requires d_loc>=t+2. For k>=3,t>=2, the cross-factor reserve alone is >=4 (and the all-injective exclusion strengthens it by one). In particular

```
d_+ <= 3  implies t=1 at every exposed branching zero.
```

This does not impose homothety on arbitrary internal subunit children that are not an exposed almost-unit product.

### Ternary rank barrier and constructive replacement

For the normalized ternary unit grammar, EVERY profile with global positive-skeleton collision rank d_+<=3 has a direct-support realization of no greater node/addend budget. Strip unit products and positive roots, collapse unary zero chains as above, and induct on unit subproblems. At an exposed branching zero, if its entire unit component has <=8 zeros, use canonical §17.145. Otherwise its zero count z_C>=9 and t=1 by the reserve. All positive vertices of this component lie in the child forest, as the exposed chain is zero. The exact local rank formula gives r=d_loc+1<=4. Let N be its number of distinct occupied exponents. There are at most 2^r positive-skeleton ideals, and differences within each equal-sum class are generated by at most (class size−1) vectors. Summing yields

```
N <= 2^r−d_loc = 2^r−r+1.
```

Any unit polynomial with N distinct exponents starting at zero has a direct unit chain using N−1 additions, with successive positive shifts the gaps in sorted support. For r=2,3,4 the costs are at most 2,5,12 respectively (r>=2 from branching), all <=r+9<=r+z_C, so replace the entire unit component by that chain. This is an exact direct-support rewrite, not merely a lower bound on the number of terms. Recombine stripped factors: original coefficients one imply no product collisions after the replacements, since their polynomial values are unchanged and their representations individually direct. This completes induction without assuming unknown-depth bounds or universal direct-support equivalence at arbitrary ranks.

Consequently a genuinely cheaper fractional ternary witness needs both z>=9 (canonical §17.145) AND d_+>=4 (above). By §39,

```
d=z+d_+ >= 13.
```

Every normalized ternary whole-unit forest of actual collision rank <=12 therefore admits an integral collision-free direct-support representation at no greater budget. This strengthens the previous rank-ten barrier and is only asserted for the stated normalized model; intrinsic ordinary/stable complexity transfer still requires the canonical extraction hypotheses.

**Executed controls.** Exhaustive mixed-sign rational kernel generators with integer coordinates −2..2 in dimensions2..6, plus deterministic larger controls in dimensions7..9: 18,828 one-dimensional quotient fixtures, 1,407,840 distinct projected positive ray groups and 8,506 thick rays. No quotient had two thick rays; 1,694 fixtures had at least three distinct positive collected positions on a single ray, so the conclusion is specifically about the number of rays. Three exact cost envelopes matched the chain replacement bound. This finite replay independently tests the key new linear-algebra lemma; the Newton theorem, support-rank bound and induction are analytic.

```javascript
console.log((()=>{function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
let seed=1924;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
let cases=0,rays=0,multi=0,opposite=0;
function raycheck(z){let n=z.length;if(!z.some(a=>a>0)||!z.some(a=>a<0))return;let k=z.findIndex(a=>a!==0),D=new Map();for(let x=1;x<1<<n;x++){let v=z.filter((_,i)=>i!==k).map((_,j)=>{let i=j>=k?j+1:j;return z[k]*(x>>i&1)-z[i]*(x>>k&1)}),g=v.reduce(gcd,0);if(!g)throw Error('nonzero image');let sig=v.map(a=>a/g).join(','),key=v.join(',');if(!D.has(sig))D.set(sig,new Map());let S=D.get(sig);if(!S.has(key))S.set(key,x)}let M=[...D.values()].filter(a=>a.size>1);if(M.length>1)throw Error('multiple rays: '+z);cases++;rays+=D.size;multi+=M.length;if(M.length&&[...M[0].values()].length>2)opposite++}
for(let n=2;n<=6;n++){for(let u=0;u<5**n;u++){let a=u,z=[];for(let i=0;i<n;i++){z.push(a%5-2);a=Math.floor(a/5)}raycheck(z)}}
for(let k=0;k<1500;k++){let n=7+rnd(3),z=Array.from({length:n},()=>rnd(11)-5);raycheck(z)}
let envelopes=0;for(let d=1;d<=3;d++){let r=d+1,M=2**r-d,cap=r+9;if(M-1>cap)throw Error('replacement');envelopes++}
return{cases,rays,multi,threeOrMore:opposite,envelopes};
})());
```


## 41. Mixed-corner obstruction and rank-four positive-skeleton elimination via Universal44 (31 December 2026)

**Literal-one synthesis / overlap audit at `07c50de58f4657818c94172fc060cf6b28327e57`.** Checked current THEORY.md and both topical indexes, this packet §§37–40, canonical asymptotic proof §§10–19 (especially §§17.130,145,159–160,165,168), sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells and ranked-residue-window-counting. Canonical §17.159 supplies common homothety and distinct depths when t>=2; §17.160 counts mixed ray rectangles without cancellation; §40 proved that a rank-one kernel has at most one thick ray and that d_+<=3 implies direct realizability. The **strict extensions** are the internal-rank requirement on the LARGER of two factors irrespective of the smaller factor's rank, a mixed-corner coefficient obstruction, and a complete reduction of the remaining d_+=4 case using canonical §17.168's already established 44-term normalized supplied-budget theorem. This explicitly relies on that theorem; it is not a new independent Universal44 proof. Published background remains [Gao–Lauder, Lemma 1](https://arxiv.org/html/math/0012099) and [Altman–Arias de Reyna, Proposition 2.15 and Definition 2.30](https://arxiv.org/html/2111.00671v6). No fixed-target computation.

### Larger-factor thick-ray reserve

Consider the exposed two-factor almost-unit product in §40, with Newton dimension t>=2 and each positive skeleton restricted to its actual local product quotient. Label A as the factor with smaller homothety depth and B as the larger, which are distinct by §17.159. The constants alpha,beta satisfy 0<alpha,beta<1. On every origin ray of the common Newton polytope, the smallest positive exponents of A and B must coincide: otherwise the isolated smallest exponent gives exactly one positive coefficient times the opposite subunit constant, violating the unit requirement. The endpoint of A is strictly shorter than the endpoint of B. Thus B necessarily has two distinct strictly positive support positions on EVERY origin ray, regardless of whether A is thin or thick. Since t>=2, the rank-one quotient lemma of §40 forces a_B>=2. In particular a pair with both internal restricted ranks one is impossible at dimension two or more. This is stronger than the earlier sum-of-internal-ranks bound for distinguishing the (1,1) allocation.

### A full unit mixed corner forbids the exposed product

Suppose a two-factor almost-unit positive product has two linearly independent origin rays with primitive occupied least positive A positions u,v, and the three A coefficients at u,v,u+v are all one. (Here "primitive occupied" means first occupied, not necessarily primitive lattice vector.) As argued above, B has the same least positive positions on both rays. Positivity and extremality of each ray imply the coefficient equation at u and v is exactly
```
A_u beta + alpha B_u = A_v beta + alpha B_v = 1,
B_u=B_v=(1−beta)/alpha.
```
The coefficient at u+v is at least beta+2(1−beta)/alpha, strictly greater than one since 0<alpha,beta<1. Contradiction. This strengthens the mixed-rectangle cardinality count to an actual coefficient obstruction for a unit parallelogram corner. It does not assume there are no other contributions (they only increase it).

In particular, a child positive skeleton consisting of precisely two incomparable vertices with injective quotient cannot be either factor of a dimension-two exposed product: its four support points form a parallelogram, and its three nonzero vertices all have coefficient one by Newton homothety (§17.159). Zero shifts inside that child are allowed; no change to the four support points or vertex coefficients.

### Complete d_+=4 direct-support reduction (integer shifts, ternary)

As in §40, strip unit factors and unit positive roots and collapse unary zero chains. At an exposed branching zero let d_loc<=d_+<=4 be the local actual positive collision rank, t the Newton dimension, k the child count, r the number of positive vertices of the unit component (all lie in the child forest), and a_i=r_i−t its restricted internal kernel dimensions. We have r=t+d_loc, and d_loc=(k−1)t+sum_i a_i.

- If t=1, r<=5. There are at most 2^r positive-skeleton ideals, so the occupied support has at most 2^r<=32 terms (even before subtracting d_loc).
- If t>=2,k>=3, the reserve (k−1)t and the all-injective exclusion of §40 together give d_loc>=5. Impossible.
- For k=2,t>=2, the larger factor needs a_B>=2. Thus d_loc>=t+2, and the only possible remaining case is d_loc=4,t=2,r=6. Necessarily (a_A,a_B)=(0,2), so the smaller child has precisely two positive vertices and the larger child has four. If the full six-vertex induced positive skeleton were an antichain, the smaller child's two positive vertices would be incomparable with injective quotient, and its unit mixed corner would be impossible. Therefore at least one comparable pair exists in the six-vertex skeleton. Among 2^6 possible binary assignments this pair forbids one of its four joint states, giving at most 3*2^4=48 ideals. The actual support has at most 48−d_loc=44 terms: the rank d_loc of all equal-weight differences is at most the sum over fibers of (fiber size−1).

Hence any exposed unit component in this rank range has at most44 occupied positions. Apply the *supplied normalized budget* conclusion of canonical §17.168 part5: for monic unit polynomial with <=44 terms and supplied budget q<=42, a direct construction exists at no greater budget. If q>=43, the elementary positive-gap chain uses at most43 additions, again <=q. This is why the theorem suffices even when the exposed subtree has arbitrarily many zeros/deep denominators. Integer shifts and the canonical reciprocal ternary normalization are required. In the root case with no branching, the unary/positive-root reductions from §40 already suffice. Replace each exposed unit component as a whole, then reassemble stripped unit products and positive roots; their unchanged unit coefficients ensure the direct representations cannot create colliding raw contributions. This establishes direct-support realizability at no greater supplied addend budget for global d_+<=4 under exactly that canonical theorem's hypotheses.

Combining the existing necessary z>=9 for genuine fractional gain (§17.145), the new d_+>=5 requirement, and exact rank splitting (§39), gives

```
any genuinely cheaper fractional ternary witness has d=z+d_+ >=14.
```

Equivalently total actual collision rank <=13 is now excluded. This strengthens §40's rank-thirteen barrier by one and does not extend Universal44 itself to another term count. The conclusion is conditional on the canonical Universal44 theorem already proved in the repository, not an intrinsic lower bound outside its normalized extraction hypotheses.

**Exact checks.** Enumerated all 872 parent-before-child forests of sizes2..6; the six-vertex non-antichain ideal maximum is48 (two or more distinct comparable pairs yield at most40 in the controls). Exact integer corner inequalities were checked on 10,145 feasible first-ray constants in radices2..5 with denominator B^3. Enumerated all integer rank/arity/dimension allocations for d_loc<=4: exactly ten t=1 rows and one t=2 row (4,2,2,6,2), matching the analytic case split. These checks complement the proof and use no numerical complexity frontier.

```javascript
console.log((()=>{let forests=0,maxOneEdge=0,maxNonAntichain=0,maxTwoEdges=0,antichains=0;for(let n=2;n<=6;n++){let p=Array(n).fill(-1);function work(i){if(i===n){let M=0;for(let x=0;x<1<<n;x++)if(p.every((a,k)=>a<0||!(x>>k&1)||(x>>a&1)))M++;let pairs=0;for(let k=0;k<n;k++){let j=p[k];while(j>=0){pairs++;j=p[j]}}if(pairs===0){if(M!==2**n)throw Error('cube');antichains++}else if(M>3*2**(n-2))throw Error('single edge bound');if(n===6&&pairs){maxNonAntichain=Math.max(maxNonAntichain,M);if(pairs===1)maxOneEdge=Math.max(maxOneEdge,M);else maxTwoEdges=Math.max(maxTwoEdges,M)}forests++;return}for(let a=-1;a<i;a++){p[i]=a;work(i+1)}}work(0)}
let cases=0,feasible=0;for(let B=2;B<=5;B++){let D=B**3;for(let a=1;a<D;a++)for(let b=1;b<D;b++){// constants a/D,b/D; first-ray B coefficient (D-b)/a
if(D-b>a)continue;feasible++;if(b*a+2*(D-b)*D<=D*a)throw Error('mixed corner');cases++}}
let rows=[];for(let d=1;d<=4;d++)for(let t=1;t<=5;t++)for(let k=2;k<=5;k++){let r=t+d,S=r-k*t;if(S<0)continue;if(t>=2&&S===0)continue;if(t>=2&&k===2&&S<2)continue;rows.push([d,t,k,r,S]);if(r>6)throw Error('rank envelope');if(t===1&&2**r-d>44)throw Error('rank one support');if(t>=2&&(d!==4||t!==2||k!==2||r!==6||S!==2))throw Error('residual')}return{forests,antichains,maxOneEdge,maxNonAntichain,maxTwoEdges,cases,feasible,rows}
})());
```


## 42. Positive-skeleton coefficient lattice inequality and quantitative origin-ray component overlap (31 December 2026)

**Swarm / cross-lane overlap audit at `4938f47c81e57196a93ed923dc77fcd7686c4138`.** Inspected all 20 ordinary-project/Work records (19 ordinary, one Work, zero supported direct sends). Checked current THEORY.md, both indexes, this packet §§37–41, canonical asymptotic proof §§17.130,137,145,159–160,165,168, general-tree-state-and-feasibility, and weighted normal form. The earlier mixed-rectangle support bound (§17.160) and mixed-corner coefficient obstruction (§41) apply to particular Newton-ray coefficient patterns. Neither supplies a coefficient inequality before the actual collision quotient from arbitrary zero-shift forest integration, nor the resulting quantitative positive-root-component overlap. This is a **strict cross-lane extension**, starting in arbitrary declared positive primitive scalars and specializing carefully to the normalized ternary almost-unit model. No claim of new intrinsic complexity outside that transfer.

### Multiplicative lattice inequality after zero integration

Let F be a rooted forest with nonnegative shifts and positive total shift on every descendant subtree. For this statement allow arbitrary positive real primitive constants b_v (reciprocal radix powers are a specialization). Replace positive-shift vertices by independent variables x_v and every zero shift by 1. Let P be the induced positive skeleton from §39, and c(I)>0 the collected coefficient at the multiaffine monomial of a positive-skeleton ideal I. Then all skeleton ideals occur, and

```
c(I intersect J) c(I union J) >= c(I)c(J)              (1)
```

for arbitrary ideals I,J. This log-supermodularity is a property of the supplied forest's coefficient lattice, not an assumption about arbitrary positive polynomials.

Proof by recursion in the subtree/forest grammar. Products on disjoint positive coordinates multiply coefficient arrays, preserving (1) by componentwise intersection and union. At a positive-shift root the empty ideal has the primitive constant and every nonempty ideal contains the root; for pairs both nonempty, remove the common root and apply (1) to the child product, and for a pair involving the empty ideal (1) is equality. At a zero-shift root only the coefficient of the empty ideal of the child product is increased by its primitive constant. If neither operand is empty, the right side of (1) stays unchanged and only the left side can increase; if one is empty, both sides remain equal. This proves (1) for every root and forest. No independence assumption is made about zero-shift vertices shared among several positive-skeleton root components.

### Exact quantitative overlap across distinct extreme rays

Let A project the positive-skeleton coordinate space to a rational exponent lattice, with a strictly positive real linear functional on every individual coordinate image. Use the pointed cone C generated by all nonzero projected ideal sums. Let H be the projected collected polynomial, gamma=H_0=c(empty)>0. Work with two distinct extreme rays R,S of C. Let u,v be the least occupied positive exponents on those rays, ordered by the common functional. Every skeleton ideal representing u lies wholly inside ONE positive-skeleton root component T: if it used two or more components, each component alone would be a nonempty ideal, their projected images lie on the same extreme ray (face property), and each would have strictly smaller positive functional value. This contradicts minimality of u. The same holds for v.

Define m_RT as the sum of c(I) over ideals representing u in root component T, and similarly m_ST over v. Then sum_T m_RT=H_u and sum_T m_ST=H_v. For every pair (I,J) drawn from DIFFERENT root components, the ideals are disjoint and their union has projected exponent u+v; inequality (1) gives c(I union J)>=c(I)c(J)/gamma. The union map on these pairs is injective because the union has exactly two nonempty root components and the summed ideal in each has image on precisely one of the two distinct rays. Hence

```
gamma H_(u+v) >= H_u H_v − sum_T m_RT m_ST.             (2)
```

There may be further positive contributions to H_(u+v); ignoring them preserves the inequality. If the right side is positive then u+v is necessarily occupied. This holds also for arbitrary positive declared primitive constants; the output is a coefficient lower bound for the actual supplied positive tree, not automatically a literal-one cost bound.

### Specialization to an almost-unit first branch

For the exposed product H of §§40–41 all nonconstant occupied coefficients are one and 0<gamma<1. Thus for every pair of distinct rays,

```
sum_T m_RT m_ST >= 1−gamma,        sum_T m_RT=1.        (3)
```

In particular:
- Every pair of distinct origin rays has some root component contributing to both minimum positions. If M is the number of rays and h_T is the number of rays to whose minimum T contributes, then binom(M,2)<=sum_T binom(h_T,2). Since a component with s_T vertices has at most 2^(s_T−1) nonempty ideals, we may further bound h_T<=min(M,2^(s_T−1)). This is a root-component support reserve, independent of the reciprocal depths.
- If the entire positive skeleton is an antichain, each component is a singleton and can contribute to only one ray. Therefore t>=2 is impossible for an almost-unit product in this case, at ANY arity or collision rank. This generalizes §41's injective two-child mixed-corner case. More generally when all individual projected positive-shift coordinate images belong to C, ideals on different extreme rays use disjoint coordinate sets; (1) and the same injective union argument then force gamma H_(u+v)>=1, impossible if gamma<1. Thus a higher-dimensional almost-unit branch must have some positive coordinate image outside the cone generated by its ideal supports, despite that coordinate evaluating positively under the numerical functional.
- If the positive skeleton has only one comparable pair, at most one component has two vertices; it can cover at most one pair of rays. In dimension>=3 there are at least three extreme rays and hence at least three distinct pairs, contradiction.
- If gamma<1/2, every pair of vectors m_R,m_S of root-component masses has dot product >=1−gamma>1/2. Each has a unique component with mass >=1−gamma (dot product is at most its maximum coordinate). These dominant components must be the SAME for every ray: if probability vectors have distinct dominant entries a,b>1/2, their dot product is <=a(1−b)+(1−a)b<1/2. Consequently one common positive-root component contributes at least 1−gamma at EVERY ray minimum and has at least 1+ceil(log_2 M) positive vertices. This is a concentration result, not an assertion that other components cannot contribute.
- In a two-factor branch aggregate the root masses by their factor membership, writing x_R for the first factor's share at ray R. Dot product can only increase on aggregation, so (3) implies (2x_R−1)(2x_S−1)>=1−2gamma. This yields a simultaneous cross-ray restriction on the actual leading coefficient split rather than independent univariate tests.

The same reasoning uses only positive supports and the common positive functional; numerical transfer of a lifted almost-unit branch requires the actual local quotient as in §40. In particular for literal-one ternary use gamma as the collected subunit constant of the first exposed branch, with all other occupied coefficients one.

### Additional multi-factor rank reserve

In the homothetic t>=2 case from §40 all k factors have distinct homothety lengths. For ANY ray at least one factor must be thick: if all were binomial along the ray, their distinct endpoints would give a unique first positive product contribution times other subunit constants, impossible. A factor with restricted internal rank zero has no thick rays and one with rank one has at most one thick ray (§40). Hence if all a_i are zero or one, sum_i a_i>=M>=t (in addition to d_loc=(k−1)t+sum a_i). In particular the local candidate d_loc=5,t=2,k=3, internal ranks (1,0,0), is excluded. More generally k>=3,t>=2 gives d_loc>=(k−1)t+min(2,t) (if any a_i>=2 this is immediate; otherwise use the ray coverage). This is a strict multi-factor refinement of §40's all-injective exclusion. It does **not** yet eliminate every positive rank-five case, especially the dimension-one case and two-factor branches; the rank-fourteen total barrier of §41 remains the proved global endpoint.

**Exact controls.** 2,145 retained small positive-subtree-mass forests with integer positive primitive reciprocal weights and two-dimensional shift images (allowing negative second coordinate). All 2,692,897 coefficient-lattice comparisons (1) matched. In 2,113 noncollinear support cones every two-dimensional pair of extreme ray minima satisfied the single-root rule (4,250 contributing ideals) and inequality (2); 750 had component overlap and 145 had a strict lower estimate. All 293 antichain cases matched the zero-overlap implication. Independently enumerated rational three-component mass pairs with denominator3..15; all 7,863 pairs with dot product >1/2 had the common dominant coordinate and the asserted mass bound. These are exact integer-scaled checks of the general inequalities, not an experimental inference of all-unit profile existence.

```javascript
console.log((()=>{let seed=91073;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
let cases=0,pairs=0,raychecks=0,shared=0,strict=0,minlabels=0,antichain=0,dominance=0;
for(let rep=0;rep<3800;rep++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=Array.from({length:n},()=>rnd(6)),v=w.map(a=>a===0?0:rnd(19)-9),B=2+rnd(4),j=p.map(()=>rnd(4)),sub=p.map((_,i)=>1<<i);for(let i=n-1;i>=0;i--)if(p[i]>=0)sub[p[i]]|=sub[i];if(sub.some(m=>w.reduce((a,b,i)=>a+((m>>i&1)?b:0),0)===0))continue;let U=w.map((a,i)=>a>0?i:-1).filter(i=>i>=0),q=U.map(i=>{let a=p[i];while(a>=0&&w[a]===0)a=p[a];return U.indexOf(a)}),root=q.map((a,i)=>{while(q[i]>=0)i=q[i];return i}),J=j.reduce((a,b)=>a+b,0),scale=BigInt(B)**BigInt(J),C=new Map();
for(let x=0;x<1<<n;x++){if(p.some((a,i)=>a>=0&&(x>>i&1)&&!(x>>a&1)))continue;let y=U.reduce((m,k,i)=>m+((x>>k&1)<<i),0),depth=j.reduce((m,b,i)=>m+(!(x>>i&1)&&(p[i]<0||(x>>p[i]&1))?b:0),0);C.set(y,(C.get(y)||0n)+BigInt(B)**BigInt(J-depth))}
for(let [x,a] of C)for(let [y,b] of C){if(C.get(x&y)*C.get(x|y)<a*b)throw Error('LSM');pairs++}
let D=new Map(),L=[];for(let [x,c] of C){let X=U.reduce((a,k,i)=>a+((x>>i&1)?w[k]:0),0),Y=U.reduce((a,k,i)=>a+((x>>i&1)?v[k]:0),0),key=X+','+Y;D.set(key,(D.get(key)||0n)+c);if(X)L.push({x,X,Y,c})}
if(!L.length)continue;L.sort((a,b)=>a.Y*b.X-b.Y*a.X||a.X-b.X);let a=L[0],b=L[L.length-1];if(a.Y*b.X===b.Y*a.X){cases++;continue}let low=L.filter(t=>t.Y*a.X===a.Y*t.X).reduce((m,t)=>t.X<m.X?t:m,a),high=L.filter(t=>t.Y*b.X===b.Y*t.X).reduce((m,t)=>t.X<m.X?t:m,b);function labels(t){let R=new Map();for(let o of L)if(o.X===t.X&&o.Y===t.Y){let A=new Set(root.filter((_,i)=>o.x>>i&1));if(A.size!==1)throw Error('multiple components at min');let z=[...A][0];R.set(z,(R.get(z)||0n)+o.c);minlabels++}return R}
let R=labels(low),S=labels(high),gamma=C.get(0),M=D.get(low.X+','+low.Y),N=D.get(high.X+','+high.Y),overlap=0n;for(let [k,c] of R)overlap+=c*(S.get(k)||0n);let sum=D.get((low.X+high.X)+','+(low.Y+high.Y))||0n;if(gamma*sum<M*N-overlap)throw Error('ray inequality');if(overlap)shared++;if(gamma*sum>M*N-overlap)strict++;if(q.every(a=>a<0)){if(overlap!==0n||gamma*sum<M*N)throw Error('antichain');antichain++}raychecks++;cases++}
for(let D=3;D<=15;D++)for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let c=0;c<=D;c++)for(let d=0;d<=D-c;d++){let x=[a,b,D-a-b],y=[c,d,D-c-d],dot=x.reduce((m,z,i)=>m+z*y[i],0);if(2*dot<=D*D)continue;let i=x.indexOf(Math.max(...x)),k=y.indexOf(Math.max(...y));if(i!==k||x[i]*D<dot||y[k]*D<dot)throw Error('dominance');dominance++}
return{cases,pairs,raychecks,shared,strict,minlabels,antichain,dominance}
})());
```


## 43. Collision-rank sparsity of primitive blocks and near-linear oracle reconstruction (31 December 2026)

**Swarm cross-lane synthesis / overlap audit at `26676d45f9b8284426892ea31fb5c093fe35e5ec`.** Inspected all 20 project records (19 ordinary, one Work; zero supported sends). Checked THEORY.md, both indexes, this packet §§24,37–42, canonical asymptotic proof §§17.130–145, cube-first-collision-and-reflection, and general-tree-state-and-feasibility §§28–29. Section 38 bounded strict primitive *original forest* vertices by rank, §39 splits off zero coordinates, and §42 gives coefficient lattice supermodularity. The newly indexed exact weighted frontier hierarchy and canonical primitive additive-block inversion (§§28–29 of the state map) require a formal positive-skeleton coefficient table. **Strict cross-lane extension:** in the numerical whole-unit quotient, localize all exceptional collapsed blocks to bounded numbers of collided path and top-hole ideals in the zero-reduced skeleton. This yields an oracle reconstruction using only O(r 3^d) measurements rather than arbitrary coefficient enumeration, and localizes the exact reciprocal cost to a rank-bounded list of constants. No fixed-target solving or claim to recover coefficients from numerical unit values alone.

Let P be the positive skeleton on r vertices with strictly positive numerical shifts, with actual equal-weight collision span V_+ of dimension d=d_+. Let c(I)>0 be the formal skeleton coefficient array of any admissible positive primitive forest giving a whole-unit numerical polynomial after projection. Thus the sum of c(I) within each actual fiber is one. Strict positivity of each coefficient implies

```
c(I)=1 iff I is singleton,
and 0<c(I)<1 iff I is in a nonsingleton fiber.
```

The empty and full ideals are singleton because every shift is positive. Write Path_v for the ideal consisting of v and its proper ancestors, Hole_v=P minus the descendant subtree at v. Let M_path,M_hole be the numbers of nonsingleton path/hole ideals respectively.

### Two rank-bounded exceptional lists

Each of M_path,M_hole is at most 3^d−1 (and trivially at most r). For a collided Path_v choose any other equal-weight ideal and its ternary difference z in V_+. Strictly positive shifts force a nonzero difference to have both signs. Its negative support is contained in Path_v and contains v, because removing any ancestor would force v absent in the other ideal. Thus v is the unique deepest negative vertex, recovered from z. Distinct collided path vertices choose distinct directions. For Hole_v use §38's positive-root witness argument: the positive part of a difference is nonempty, lies inside the omitted subtree, and contains v; v is uniquely recovered as its ancestor-minimal positive coordinate. In either case projecting V_+ onto d independent pivot coordinates injects the direction catalogue into the ternary cube. The bounds require strictly positive skeleton weights, not zero-shift original vertices with arbitrary supplied relation subspaces.

### Sparse observable hierarchy

Use the formal coefficient reconstruction of general-tree-state-and-feasibility §28 with marginal ell_v=c(Path_v)/c(Path_parent), taking the empty path for roots. For siblings u,v with common proper ancestor path A, K_uv=c(A)c(A union {u,v})/(c(Path_u)c(Path_v))>=1. If both paths are singleton, the denominator is one while the numerator is <=1 by the unit coefficient cap. Thus K_uv is exactly one (also c(A)=1). In every recovered nonsingleton frontier cluster all pairs have K_uv>1, since lambda_C>1. So **each such cluster has at most one singleton path vertex**.

Within a maximal cluster of size s, the laminar family of distinct nonsingleton clusters has <=s−1 members (view its strict hierarchy as a rooted tree with s singleton leaves and each internal vertex at least binary). At least s−1 of those leaves have collided paths. Maximal clusters in a sibling group are disjoint, and sibling groups partition the skeleton. Hence the number Z_branch of reconstructed branching zero blocks satisfies

```
Z_branch <= M_path <= 3^d−1.
```

Moreover if a parent path collides, at most one of its child paths can be singleton: otherwise the pair above would force c(A)=1. A nonunit marginal ell_v requires either its path or parent's path to collide; among singleton paths at most one child per collided parent can have a nonunit marginal. Thus at most 2 M_path marginals differ from one. All these statements concern the recovered hierarchy, not arbitrary original unary zero nodes. In particular if all path ideals are singleton, every ell_v=1 and every pair K_uv=1, so §28's formula gives c(I)=1 for every ideal, making any nontrivial collision impossible. A nontrivial unit quotient necessarily contains at least one collided path.

### Top holes directly give canonical constants

Consider the unique collapsed positive-skeleton realization F* of §28 of the state packet: one zero vertex per recovered nonsingleton cluster C, no singleton-frontier zeros, arbitrary effective positive constants. For a positive vertex v, its canonical primitive equals **b*_v=c(Hole_v)**. Indeed all positive vertices outside its own subtree are selected; every zero vertex outside the corresponding canonical subtree is forced included by some selected positive descendant. In particular every enclosing zero frontier is nonsingleton and contains some other sibling outside that subtree. All terms realizing this skeleton hole therefore contribute precisely the constant of the omitted subtree, and the selected exterior contributes the leading unit. The omitted positive-root constant is b*_v. The singleton-frontier zero chains were already absorbed into this positive primitive; the formula would fail for individual uncollapsed primitives.

For a nonsingleton cluster C of siblings define Hole_C=P minus the union of the positive descendant subtrees at its members. Exactly the same reasoning shows c(Hole_C) equals the constant C*_C of its canonical branching-zero subtree: every strict enclosing frontier has an extra sibling outside C, hence is forced included. If U_C denotes its immediate canonical children (maximal proper subclusters and separate remaining positive vertices), its primitive is

```
b*_C = c(Hole_C) − product_(u in U_C) C*_u,
C*_v=c(Hole_v) for positive vertices.
```

All b*_C are strictly positive (by construction), strictly below one (each c(Hole_C)<=1 and the child product is positive). Positive b*_v=1 exactly at singleton Hole_v, otherwise 0<b*_v<1. Therefore the entire canonical primitive list has **at most M_hole+M_path <=2(3^d−1)** exceptional blocks; all other positive vertices contribute exactly one node under reciprocal-radix costing. Every admissible primitive forest with the same formal table and skeleton contracts to these constants by §29 of the state map. In the reciprocal-B model, with unrestricted depths, the exact minimum compatible node count can consequently be evaluated as

```
(r−M_hole) + sum_(v: Hole_v collides) m_B(c(Hole_v))
           + sum_(C recovered) m_B(b*_C).
```

Here m_B is the canonical reciprocal digit mass defined and proved in that state theorem. This is an exact sparse cost interface, not a bound on how many digits arbitrary actual collided coefficients can require; depth or digit masses could still be large. Restricted menus can use the independent local marked-terminal pricing recurrence on the same bounded exceptional list (ordinary unit blocks still need their applicable menu test).

### Parameterized reconstruction with formal coefficient queries

Given P, its positive weights and the supplied actual relation space, test membership in nonsingleton fibers of the O(r) path/hole ideals using the existing §24 pivot move catalogue: a label has at most 2^d−1 candidate moves and validity is a forced-bit test. This identifies which coefficients are known to be 1 without querying the formal array. Query only the collided paths, and in each sibling group only the pairs incident to at least one collided path (all other K_uv=1); there are at most r M_path such pairs, and each needed ancestor path coefficient is already known or queried. Threshold those ratios as in state §28 to recover all clusters. Query c(Hole_v) only for collided holes, and c(Hole_C) for recovered clusters (known singleton holes can also be skipped). Then compute all canonical constants by the exact top-hole formulas. The number of formal coefficient queries is O(r(3^d−1)) with O(3^d) nontrivial primitive blocks, instead of the potentially exponential number of ideals; all comparisons are exact rational if supplied that way. This is an oracle algorithm on a promised whole-unit normalized profile with actual V_+. The numerical projected coefficients alone all equal one and do not supply these hidden formal values. No claim of finding the unknown relation space or the optimum over all possible positive-skeleton tables is made.

**Exact controls.** 6,500 deterministic positive-weight forests of sizes2..9 verified both move-injections with 67,253 valid path/hole move witnesses and exact fraction-free collision ranks. Tested the formal coefficient implications on 457 whole-unit fixtures, including 400 constructed fractional examples (radices2/3 branching constants, optionally wrapped in positive roots or multiplied by isolated unit factors). Across these, all 500 canonical branching-frontier blocks, 1,000 nonunit marginals and 1,000 exceptional top holes respected the derived counts and the exact top-hole constant identities; maximum path exceptional count was four. Finite controls use general small supplied examples and do not claim completeness of all possible unit profiles.

```javascript
console.log((()=>{function g(a,b){while(b)[a,b]=[b,a%b];return a}function Q(a,b=1n){let d=g(a,b);return[a/d,b/d]}const one=Q(1n),zero=Q(0n),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),eq=(a,b)=>a[0]*b[1]===a[1]*b[0];
let seed=100507;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
function rank(rows,n){let A=[],P=[];for(let r of rows){let v=r.map(BigInt);for(let i=0;i<A.length;i++){let a=A[i],q=P[i];if(v[q]){v=v.map((x,j)=>x*a[q]-a[j]*v[q]);let t=v.reduce((s,x)=>g(s,x<0n?-x:x),0n);if(t)v=v.map(x=>x/t)}}let q=v.findIndex(x=>x!==0n);if(q>=0){A.push(v);P.push(q)}}return A.length}
function groups(p,w){let n=p.length,G=new Map(),M=new Map(),rows=[];for(let x=0;x<1<<n;x++){if(p.some((a,i)=>a>=0&&(x>>i&1)&&!(x>>a&1)))continue;let t=w.reduce((a,b,i)=>a+((x>>i&1)?b:0),0);if(!G.has(t))G.set(t,[]);G.get(t).push(x)}for(let L of G.values()){for(let x of L){M.set(x,L);if(x!==L[0])rows.push(p.map((_,i)=>(x>>i&1)-(L[0]>>i&1)))}}let d=rank(rows,n),path=p.map((_,i)=>{let m=0;while(i>=0){m|=1<<i;i=p[i]}return m}),sub=p.map((_,i)=>1<<i);for(let i=n-1;i>=0;i--)if(p[i]>=0)sub[p[i]]|=sub[i];let X=0,Y=0,seenP=new Map(),seenH=new Map();for(let i=0;i<n;i++){let x=path[i],y=((1<<n)-1)^sub[i];if(M.get(x).length>1)X++;if(M.get(y).length>1)Y++;for(let [z,seen,type] of [[x,seenP,0],[y,seenH,1]])for(let t of M.get(z)){if(t===z)continue;let a=t&~z,b=z&~t;if(!a||!b)throw Error('positivity');if(type===0&&!(b>>i&1))throw Error('path endpoint');if(type===1&&(!(a>>i&1)||(a&~sub[i])))throw Error('hole root');let k=a+','+b;if(seen.has(k)&&seen.get(k)!==i)throw Error('move injection');seen.set(k,i);moves++}}if(X>3**d-1||Y>3**d-1)throw Error('rank cap');return{G,M,d,path,sub,X,Y}}
function testUnit(p,w,b){let n=p.length,U=p.map((_,i)=>i).filter(i=>w[i]>0),q=U.map(i=>{let a=p[i];while(a>=0&&!w[a])a=p[a];return U.indexOf(a)}),W=U.map(i=>w[i]),R=groups(q,W),C=new Map();for(let x=0;x<1<<n;x++){if(p.some((a,i)=>a>=0&&(x>>i&1)&&!(x>>a&1)))continue;let y=U.reduce((s,i,k)=>s+((x>>i&1)<<k),0),c=one;for(let i=0;i<n;i++)if(!(x>>i&1)&&(p[i]<0||(x>>p[i]&1)))c=mul(c,b[i]);C.set(y,add(C.get(y)||zero,c))}if(![...R.G.values()].every(L=>eq(L.reduce((s,x)=>add(s,C.get(x)),zero),one)))return;unit++;if(R.d)fractional++;let pathNon=0,margNon=0,holeNon=0,clusters=0,subtree=p.map((_,i)=>1<<i);for(let i=n-1;i>=0;i--)if(p[i]>=0)subtree[p[i]]|=subtree[i];for(let i=0;i<U.length;i++){let x=R.path[i],par=q[i]<0?0:R.path[q[i]],hole=((1<<U.length)-1)^R.sub[i];if(!eq(C.get(x),one))pathNon++;if(!eq(C.get(x),C.get(par)))margNon++;if(!eq(C.get(hole),one))holeNon++;if(!eq(C.get(hole),b[U[i]]))throw Error('canonical positive hole');if(!eq(C.get(x),one)){let k=q.map((_,j)=>j).filter(j=>q[j]===i&&eq(C.get(R.path[j]),one)).length;if(k>1)throw Error('singleton children')}}
let constants=p.map(()=>one);for(let i=n-1;i>=0;i--){let child=p.reduce((a,k,v)=>k===i?mul(a,constants[v]):a,one);constants[i]=w[i]?b[i]:add(b[i],child)}let fronts=new Set();for(let i=0;i<n;i++)if(!w[i]){let F=U.map((v,k)=>({v,k})).filter(({v,k})=>(subtree[i]>>v&1)&&(q[k]<0||!(subtree[i]>>U[q[k]]&1))).map(({k})=>k);if(F.length>=2){if(F.filter(k=>eq(C.get(R.path[k]),one)).length>1)throw Error('cluster path');let omit=F.reduce((a,k)=>a|R.sub[k],0),hole=((1<<U.length)-1)^omit;if(!eq(C.get(hole),constants[i]))throw Error('canonical cluster hole');fronts.add(F.join(','))}}clusters=fronts.size;
if(pathNon!==R.X||holeNon!==R.Y||clusters>pathNon||margNon>2*pathNon)throw Error('sparsity');if(R.d&&!pathNon)throw Error('collision-free criterion');branches+=clusters;maxPath=Math.max(maxPath,pathNon);allMarg+=margNon;allHole+=holeNon;}
let arbitrary=0,moves=0,unit=0,fractional=0,branches=0,maxPath=0,allMarg=0,allHole=0;for(let k=0;k<6500;k++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=p.map(()=>1+rnd(12));groups(p,w);arbitrary++;if(k<3500)testUnit(p,w,p.map(()=>Q(1n,BigInt(2+rnd(2))**BigInt(rnd(3)))))}
for(let k=0;k<400;k++){let B=k%2+2,p=[-1,0,0],w=[0,1,1],b=B===2?[Q(3n,4n),Q(1n,2n),Q(1n,2n)]:[Q(7n,9n),Q(1n,3n),Q(2n,3n)];if(k%3===0){p=p.map(a=>a<0?0:a+1);p.unshift(-1);w.unshift(3);b.unshift(one)}if(k%4===0){let off=p.length;p.push(-1,off,off);w.push(0,11,11);b.push(Q(3n,4n),Q(1n,2n),Q(1n,2n))}for(let i=0;i<k%3;i++){p.push(-1);w.push(80*2**i);b.push(one)}testUnit(p,w,b)}
return{arbitrary,moves,unit,fractional,branches,maxPath,allMarg,allHole}
})());
```


## 44. Sharp linear path/hole collision-rank bound and polynomial exceptional support (31 December 2026)

**Bounds synthesis / overlap audit at `ef99ce2619c8de34a61f1320b92798aa1356fc25`.** Checked THEORY.md, both indexes, this packet §§24,37–43, canonical asymptotic proof §§17.130–145, fixed-defect-rank-shells, canonical ternary digit/growth map, and state/feasibility §§28–29. Section 38 used injective ternary move directions for a 3^d−1 strict-support cap, §39 gave exact zero-rank splitting, and §43 gave the analogous exponential path/hole cap for canonical reciprocal primitive costing. The new argument is a **strict strengthening** to sharp linear bounds on the collided path/hole lists, by grouping equal weights and block-triangular linear independence. It also sharpens original strict support in the nonnegative actual collision model, without any new carry or digit-mass assumption. No numerical target solving.

### General linear bound, including a supplied relation subspace

Let P be a rooted forest with strictly positive real weights w and supplied rational V subset ker(w) of dimension d. Partition its ideals by differences in V. Let Path_v be the path ideal of v and ancestors, Hole_v the complement of its descendant subtree. For either one of the two lists, retain exactly the vertices whose listed ideal is in a nonsingleton quotient fiber. Write M for the retained number. Partition the retained ideals by quotient class, and order classes for paths by increasing path weight W_v=sum_(u in Path_v) w_u; for holes order by increasing omitted subtree weight Q_v=sum_(u in T_v) w_u (equivalently decreasing ideal weight). If classes have the same numerical weight, order them arbitrarily. Let m_g denote class size within the retained list. Then

```
d >= sum_g max(1,m_g−1) >= ceil(M/2).
```

In particular
```
M_path <= 2d,          M_hole <= 2d.
```

If all retained path weights are distinct, M_path<=d; likewise for distinct omitted subtree weights. For the ACTUAL relation span, equal numerical weights within a list are precisely its quotient classes and the displayed grouped bound uses just multiplicities; for a supplied proper V the quotient classes may split a numerical tie and are used as stated.

**Path proof.** Restrict all chosen difference rows to the coordinates of the retained vertices. If a class is a singleton v in the retained list, choose any other ideal J in the same quotient fiber as Path_v and use z=J−Path_v. The endpoint v must be absent from J: otherwise ancestor closure contains the whole path and strict weights forbid a different equal-weight ideal. Thus z_v=−1. For any retained vertex u of greater path weight W_u>W_v, u cannot lie in Path_v, and cannot lie in J since all of Path_u would lie in J and exceed its weight. Thus z_u=0. For an equal-weight endpoint u in a DIFFERENT class, u is absent from Path_v (positive shifts make different tied vertices incomparable), and if u lay in J, strict weights would imply J=Path_u, putting it in the same class, contradiction. Thus that coordinate too is zero.

For a class of m>=2, choose one anchor v_0 and the m−1 differences Path_v−Path_v0 for the other members. On the class coordinates these are e_v−e_v0, linearly independent. All coordinates in later classes of greater or equal path weight vanish by strict positivity, because such endpoints cannot be in either path. For a singleton class the chosen row has its nonzero class coordinate as above. Consequently in increasing class order the selected rows have zeros in all later group columns and have full row rank on their own class. Consider the last class with nonzero coefficient in any dependence: its own class block forces all those coefficients zero, and continue backward. Thus the selected restricted rows, and hence their original versions in V, are independent, proving the sum bound.

**Hole proof.** For a singleton class v choose J unequal to Hole_v in its fiber, z=J−Hole_v. Some positive vertex must be added because otherwise J is a proper subideal with lower weight; additions lie in T_v and ancestor closure forces v added. Thus z_v=+1. If Q_u>Q_v, u cannot be a descendant of v, and cannot be newly excluded in J: the complement of J is upward closed, so omitting u would omit the entire T_u of mass Q_u, exceeding its total omitted mass Q_v. Hence z_u=0. At equal omitted weight a different u is incomparable to v; if J omits u, its omitted filter must be exactly T_u by positivity and total mass, so J=Hole_u. This is impossible for a different quotient class. For a tied class m>=2, differences of Hole ideals restrict to signed e_v−e_v0 on own endpoints and vanish on later greater/equal omitted-weight group coordinates (larger-mass vertices cannot belong to either smaller omitted subtree). The same triangular certificate proves the bound.

This proof covers different numerical ties and all ancestor/descendant configurations, not merely antichains. It needs positive weights for the strict containment and ordered-weight arguments. The bound is SHARP even simultaneously for both lists: take an antichain of d pairs of equal shifts 3^j for j=0,...,d−1. Its subset sum determines counts 0,1,2 in each pair by unique base-three digits, so the actual collision span is generated by the d within-pair swaps and has rank d. Every single-vertex path and every one-vertex-complement hole collides, giving 2d in both lists. This sharp example is a structural quotient example, not a whole-unit normalized polynomial claim.

### Consequences for the canonical weighted reconstruction

For a whole-unit numerical profile on the positive skeleton of §43 with rank d_+, the number of recovered nonsingleton zero-frontier clusters is <=M_path<=2d_+, the number of nonunit marginals <=2M_path<=4d_+, and the number of exceptional positive constants is M_hole<=2d_+. Hence the exact reciprocal primitive cost formula from §43 has **at most 4d_+ nontrivial blocks**, all other positive nodes being unit. The formal coefficient oracle query bound improves from O(r(3^d_+−1)) to O(r d_+) (use the same prior exact pivot catalogue to identify collision status; this statement counts coefficient queries, not total kernel discovery complexity). If all retained path weights and all retained omitted masses are pairwise distinct in their respective lists, the exceptional block cap improves to 2d_+. This is a linear bound on how many special constants need digit/price computation, not a bound on their individual denominator magnitudes.

### Linear original strict-support cap including zero shifts

For a nonnegative-shift original forest with positive total subtree mass, use the ACTUAL collision span of total rank D. Let z be the number of zero-shift vertices, d_+=D−z via §39, and n_1<=z the number of zero vertices having precisely one child and that child positive. As proved in §39, the recovered set S={v: Hole_v nonsingleton} contains all zero vertices. Every admitted positive v with a witness adding v projects to a collided Hole_v of the positive skeleton; otherwise a nonpositive witness forces its parent to be a unary zero vertex. Distinct positive v of the latter type are counted in n_1. The new linear hole cap therefore gives

```
|S| <= z+n_1+M_hole <= z+n_1+2d_+ <= 2D.
```

This is a strict improvement over §38/39's exponential cap when D grows, under the stated actual-span hypothesis. For arbitrary supplied V and nonnegative shifts with zero coordinates, keep the earlier §38 bound unless the actual splitting hypotheses have been verified.

Combining the linear support cap with §37's rank-D unit-depth upper bound L=floor((2^D−1)/(B−1)), an exact reciprocal primitive search on a supplied original forest with ACTUAL quotient rank D needs at most max(1,L)^(2D) primitive-depth assignments after strict-pattern recovery, rather than max(1,L)^(3^D−1). Each assignment can use the existing fixed-rank depth-moment/sparse carry verifier. No claim is made that this bound removes its separate move-pattern costs or discovers the actual V. The maximum total primitive depth in a unit profile is also <=2D L, by the old per-vertex reverse-carry bound. These are arithmetic-tree structural complexity refinements and hold with any reciprocal radix B>=2; literal-one transfer still requires the canonical normalization.

**Exact controls.** Deterministic tests on 9,777 strictly positive actual-span forest fixtures (including five sharp paired antichains), plus 1,200 proper supplied-subspace cases, checked 21,954 separate path/hole lists. All 47,069 collided endpoints and 36,092 selected restricted difference rows matched the full-rank triangular certificate, and equality M=2d at nonzero d was observed 1,717 times. Separately 688 nonnegative-shift positive-subtree-mass fixtures verified the linear original strict-support cap including 2,370 strict vertices. Exact fraction-free rank arithmetic was used throughout. The grouped bound and search refinement follow from the analytic argument, not these finite examples.

```javascript
console.log((()=>{let seed=10241;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function basis(rows){let A=[],P=[];function red(v){for(let i=0;i<A.length;i++){let a=A[i],q=P[i];if(v[q]){v=v.map((x,j)=>x*a[q]-a[j]*v[q]);let t=v.reduce(gcd,0n);if(t)v=v.map(x=>x/t)}}return v}for(let row of rows){let v=red(row.map(BigInt)),q=v.findIndex(x=>x!==0n);if(q>=0){A.push(v);P.push(q)}}return {A,P,red}}
function test(p,w,partial){let n=p.length,F=(1<<n)-1,sub=p.map((_,i)=>1<<i),path=p.map((_,i)=>{let m=0;while(i>=0){m|=1<<i;i=p[i]}return m});for(let i=n-1;i>=0;i--)if(p[i]>=0)sub[p[i]]|=sub[i];const mass=x=>w.reduce((a,b,i)=>a+((x>>i&1)?b:0),0);if(sub.some(m=>mass(m)===0))return;let G=new Map(),rows=[],M=new Map();function diff(y,x){return p.map((_,i)=>(y>>i&1)-(x>>i&1))}for(let x=0;x<=F;x++)if(p.every((a,i)=>a<0||!(x>>i&1)||(x>>a&1))){let t=mass(x);if(!G.has(t))G.set(t,[]);G.get(t).push(x)}for(let L of G.values()){for(let x of L)M.set(x,L);for(let y of L.slice(1))rows.push(diff(y,L[0]))}
let V=basis(partial?rows.filter(()=>rnd(2)):rows),d=V.P.length;function equivalent(x,y){return mass(x)===mass(y)&&(!partial||V.red(diff(x,y).map(BigInt)).every(a=>!a))}
let group=x=>M.get(x).filter(y=>equivalent(x,y));if(w.every(v=>v>0)){for(let L of [path,sub.map(m=>F^m)]){let S=p.map((_,i)=>i).filter(i=>group(L[i]).length>1),groups=[];for(let v of S){let a=groups.find(Q=>equivalent(L[Q[0]],L[v]));if(a)a.push(v);else groups.push([v])}groups.sort((a,b)=>{let ma=mass(L[a[0]]),mb=mass(L[b[0]]);return L===path?ma-mb:mb-ma});// holes sorted by omitted mass ascending
let R=[],expected=0;for(let a of groups){if(a.length===1){let i=a[0],x=L[i],y=group(x).find(y=>y!==x);R.push(diff(y,x));expected++}else{for(let i of a.slice(1))R.push(diff(L[i],L[a[0]]));expected+=a.length-1}}
let actual=basis(R.map(row=>S.map(i=>row[i]))).P.length;if(actual!==expected||actual>d||S.length>2*d)throw Error('group rank');lists++;endpoints+=S.length;certificates+=expected;if(S.length===2*d&&d)sharp++}if(partial)proper++;else positive++}else if(!partial){let z=w.filter(v=>v===0).length,N=p.filter((_,i)=>w[i]===0&&p.filter(k=>k===i).length===1&&w[p.indexOf(i)]>0).length,S=sub.filter(m=>group(F^m).length>1).length;if(S>z+N+2*(d-z)||S>2*d)throw Error('zero support');withZero++;strict+=S}
}
let lists=0,endpoints=0,certificates=0,sharp=0,proper=0,positive=0,withZero=0,strict=0;for(let k=0;k<8500;k++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=p.map(()=>1+rnd(10));test(p,w,false);if(k<1200)test(p,w,true);if(k<4500)test(p,w.map(a=>rnd(4)?a:0),false)}
for(let d=1;d<=5;d++){let p=Array(2*d).fill(-1),w=p.map((_,i)=>3**Math.floor(i/2));test(p,w,false)}
return{positive,proper,withZero,strict,lists,endpoints,certificates,sharp}
})());
```


## 45. Rectangular collision quotient rigidity and exact independent-block decomposition (31 December 2026)

**Literature synthesis / overlap audit at `d76c78127b5bf5523e95a7ca694ede5c8f9c2ca2`.** Checked THEORY.md, both topical indexes, this packet §§14–15,24,39–44, cube-first-collision-and-reflection, canonical asymptotic proof §17.159, weighted normal form, structural-divisibility-and-reconstruction, canonical ternary digit map, and state/feasibility §§28–29. Section 15 already tensorizes raw local collision partitions, allowing accidental merges; §42 gives log-supermodularity, §43–44 locate exceptional blocks, and state §28 reconstructs the precise interaction hierarchy. The strict synthesis is an equality rigidity for **weighted coefficient pushforwards with a genuinely rectangular quotient**, its near-unit obstruction, and a canonical decomposition computable before primitive costs are known. The lattice inequality belongs to the classical total-positivity framework of [Karlin–Rinott, 1980](https://doi.org/10.1016/0047-259X(80)90065-2); [Fallat et al., Total positivity in Markov structures](https://arxiv.org/abs/1510.01290) studies probabilistic conditional independence and factorization. Neither is cited for the arithmetic collision quotient or primitive-cost conclusions. The proof below uses just a finite positive sum and exact arithmetic, not a probabilistic independence theorem.

### Rectangular quotient and coefficient saturation

Let P be a positive skeleton forest with strictly positive shifts w, and c(I)>0 its formal coefficient array after zero-shift integration as in state §28. Let V be a rational subspace of ker(w); in particular V may be the actual equal-weight collision span. Partition the vertices into two nonempty unions A,B of root components of P. Assume

    V = (V intersect Q^A) direct sum (V intersect Q^B).          (1)

All ideals are uniquely I union J with I in J(A), J in J(B). For the respective restricted quotient labels a,b, the global quotient fibers are exactly the Cartesian products of the restricted fibers. This follows immediately from (1) and holds even if V is supplied proper, rather than actual. The empty ideal is a singleton in each block by positive weights. Write

    H(a,b) = sum_(I in a,J in b) c(I union J),
    gamma = c(empty) = H(0,0).

The coefficient lattice inequality, or state §28 cross-ratio formula, gives for every such disjoint pair

    gamma c(I union J) >= c(I)c(J).

Hence summing over the exact rectangular fiber proves

    gamma H(a,b) >= H(a,0) H(0,b).                               (2)

More precisely the difference is the sum of nonnegative individual cross-ratio excesses. If a zero-frontier cluster C crosses the partition, it is a cluster of positive ROOTS (all other sibling groups lie within one root component). Choose u in C intersect A, v in C intersect B. The ideals {u},{v} have cross-ratio at least lambda_C>1. For their respective labels a,b the excess in (2) is at least

    (lambda_C−1)c({u})c({v}) > 0.                                (3)

Conversely, if no recovered cluster crosses, the cross-ratio formula is identically one across the partition, so equality holds at every cell. Therefore (2) is a sharp **detectability criterion**: strictness in at least one cell is equivalent to a crossing branching interaction. This is not a claim that every arbitrary coordinate projection of a log-supermodular array is rectangular or that all scalar marginals preserve its lattice order.

**Whole-unit rigidity.** If every occupied numerical quotient coefficient is one, then gamma=1 and both sides of (2) equal one. All individual summands are nonnegative, so they vanish individually. In particular c(I union J)=c(I)c(J), no zero frontier crosses, and the block tables themselves have unit quotient sums H(a,0)=H(0,b)=1. By induction over any number of independent blocks the full table factors into valid local whole-unit profiles, with no primitive block shared between factors. Conversely a product of local whole-unit profiles has whole-unit quotient coefficients under (1). Thus the canonical minimum reciprocal node cost from state §29 is additive over the blocks (each local full coefficient is one, by the local unit top singleton or by taking the full selected ideal). The same additivity applies to independent local marked-terminal fees. This is a supplied-forest/profile cost statement, not a universal cost decomposition of a scalar integer across its numerical prime factors.

**Almost-unit obstruction.** Suppose instead 0<gamma<1 and all other occupied quotient coefficients are one. Each nonempty block has a nonzero label. For any such a,b, (2) requires gamma>=1, contradiction. Thus a positive-skeleton almost-unit branch (e.g. the locally exposed branch in §40) cannot admit ANY nontrivial split of the form (1). This needs neither reciprocal denominators nor a rank cap. It complements §17.159: Newton homothety uses reciprocal valuation; the present obstruction is instead a rank/interaction test valid for arbitrary strictly positive real primitives in the grammar.

Quantitative version: if each nonzero occupied cell is in [1−epsilon,1+epsilon] for 0<=epsilon<1, any rectangular split requires gamma >= (1−epsilon)^2/(1+epsilon). If also gamma lies in this interval, the excess in (2) is at most 4 epsilon (subtract the squared lower endpoint from the squared upper endpoint). Equation (3) therefore prices any crossing cluster by (lambda_C−1)c({u})c({v})<=4 epsilon for each opposite-side root pair. The coefficient scale here is fixed at one.

### Compute the finest independent partition from the relation space

Construct a graph on the positive vertices: join each parent to its child in P; for each nonzero row of the reduced row-echelon basis of V join its support by a spanning star. The connected components are exactly the finest partition into unions of root components for which (1) holds across each cut. Indeed every row is supported on one component, and the rows spanning that component supply its entire restricted subspace (disjoint supports). Conversely any valid partition must contain every tree edge. In an RREF basis every row whose pivot belongs to a block is supported on that block: its projection onto any other block belongs to V by (1) and is zero at every pivot coordinate, hence is zero by injectivity of pivot projection on V. Thus no row support crosses a valid split. This also proves independence of the finest partition from coordinate ordering in RREF.

This is a polynomial-time exact graph construction given a rational basis of V (Gaussian elimination, then at most r−1 forest edges and O(rd) star edges). No enumeration of ideals or primitive costs is needed to determine the partition; discovering the actual collision span from numerical weights is a separate problem. In a whole-unit instance the independent components can be reconstructed and priced separately. The actual ranks are additive, each factor's local quotient classes are its own, and the previous fixed-rank verification/search may be applied independently to each factor. In an almost-unit instance the graph MUST be connected. These tests are valid only for the correct actual or explicitly supplied quotient. A proper V cannot certify factorization of the actual numerical coefficients unless actual accidental merges are ruled out.

The distinction is necessary: for a two-root antichain with equal positive shifts, the valid whole-unit relaxed profile is c(empty)=c(full)=1, c({u})=c({v})=1/2. Its numerical polynomial is 1+X^w+X^(2w). It has a single branching zero with primitive 3/4 and two positive primitives 1/2, so the crossing interaction is real. Its collision space contains e_u−e_v, which violates (1) for the split into individual roots. Conversely arbitrary independent copies of this pair with shifts placed at distinct base-three positions give exact whole-unit examples with one independent component per pair; their local normalized coefficient tables multiply and their primitive cost sums.

**Exact controls.** 3,500 positive-skeleton forests with two independent root-block labels, arbitrary positive integer multiplicative k-factors in the state §28 profile and a possible root zero cluster (lambda>1): all 69,807 rectangular coefficient cells verified (2); 13,341 strict cells occurred, and strictness somewhere agreed exactly with crossing of the cluster in all 1,187 crossing cases. The scaled pair-antichain construction also gave 1,089 verified whole-unit quotient coefficients over five block counts. Integer arithmetic only; these controls independently exercise the inequality and equality condition, not evidence of a global integer-complexity theorem. The component graph statement follows from the RREF proof.

```javascript
console.log((()=>{let seed=18345;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>9)%n}let cases=0,cells=0,strict=0,cross=0,unit=0;for(let t=0;t<3500;t++){let n=2+rnd(7),p=[],block=[],w=[];for(let i=0;i<n;i++){let j=i<2?-1:rnd(i+1)-1;p.push(j);block.push(j<0?(i<2?i:rnd(2)):block[j]);w.push(1+rnd(5))}let roots=p.map((x,i)=>x<0?i:-1).filter(i=>i>=0),F=(1<<n)-1;let subsets=p.map((_,i)=>1<<i);for(let i=n-1;i>=0;i--)if(p[i]>=0)subsets[p[i]]|=subsets[i];let cluster=roots.filter(()=>rnd(2)),mask=cluster.reduce((s,i)=>s|subsets[i],0),hasCross=cluster.some(i=>block[i]===0)&&cluster.some(i=>block[i]===1);if(hasCross)cross++;let k=p.map(()=>BigInt(1+rnd(3))),lambda=2n+BigInt(rnd(3));let A=new Map(),B=new Map(),M=new Map();function add(m,key,v){m.set(key,(m.get(key)||0n)+v)}for(let s=0;s<=F;s++){if(!p.every((j,i)=>j<0||!(s>>i&1)||(s>>j&1)))continue;let c=1n,a=0,b=0;for(let i=0;i<n;i++){if(!(s>>i&1))c*=k[i];else if(block[i]===0)a+=w[i];else b+=w[i]}if(cluster.length>1&&!(s&mask))c*=lambda;add(M,a+','+b,c);if(a===0)add(B,b,c);if(b===0)add(A,a,c)}let c0=M.get('0,0'),found=false;for(let [a,x] of A)for(let [b,y] of B){let z=M.get(a+','+b);if(z===undefined||c0*z<x*y)throw Error('inequality');if(c0*z>x*y){strict++;found=true}cells++}if(found!==hasCross)throw Error('interaction');cases++}
// Paired antichains with equal shifts in each independent block:
// coefficient table scaled by 2^h: each selected count 0/2 has weight 2,
// each chosen one has weight 1. Cross zero root adds weight only at empty.
for(let h=2;h<=6;h++){let full=(1<<(2*h))-1,scale=2n**BigInt(h),m=new Map();for(let s=0;s<=full;s++){let code=0,c=1n;for(let j=0;j<h;j++){let count=(s>>(2*j)&1)+(s>>(2*j+1)&1);code+=count*3**j;c*=count===1?1n:2n}m.set(code,(m.get(code)||0n)+c)}if([...m.values()].some(x=>x!==scale))throw Error('unit');unit+=m.size;
}
return{cases,cells,strict,cross,unit}})());
```



## 46. Boolean singleton rigidity for positive antichains and exact root-bundle recovery (31 December 2026)

**Literal-one synthesis / existing-idea audit at `16d945a3ade8823819ecd4c4d44315cfa2821828`.** Checked THEORY.md, both topical indexes, this packet §§37–45, canonical polynomial proof §§17.130–145,159,168 and §§18–19, sparse-digit-chambers-and-cube-rigidity, fixed-defect-rank-shells, ranked-residue-window-counting, cube-first-collision-and-reflection, canonical digit map, and state/feasibility §§28–29. The strict boundary-lattice test of §37 is for original raw tokens, §42 proves collected coefficient log-supermodularity, §43–44 bound exceptional positive-skeleton paths/holes, and §45 gives rectangular quotient rigidity for an already supplied independent partition. The new direction recovers the partition from singleton saturation and proves an exact dimension identity and support bound; it also identifies the actual root bundles from the collision space even before formal coefficients are supplied. [Altman–Arias de Reyna](https://arxiv.org/abs/2111.00671) is background for low-defect multilinear polynomial structure; [Stanley's hyperplane-arrangement lectures](https://ocw.mit.edu/courses/18-315-combinatorial-theory-hyperplane-arrangements-fall-2004/pages/lecture-notes/) supply classical sign-chamber geometry. The unique-maximizer argument below is elementary, not a new zonotope theorem. No fixed-target solving.

### Singleton Boolean algebra in the positive antichain

Let r strictly positive integral shifts w_i be the coordinates of a full positive-skeleton antichain. More generally take **any** positive rational array c(S) on all subsets of [r] satisfying the lattice inequality c(S intersection T)c(S union T)>=c(S)c(T), and suppose the collected scalar polynomial

    H(X)=sum_S c(S) X^(sum_(i in S) w_i)

has every occupied coefficient one. (The normalized forest coefficient model meets the log-supermodularity and rationality hypotheses by §42 and state §28.) Let V be the ACTUAL span of differences of equal-weight binary subsets, d=dim V, and let L be the family of subsets with singleton actual fiber. By strict positivity, c(S)=1 exactly on L, and c(S)<=1 everywhere. Therefore S,T in L imply both S intersection T and S union T in L. In a full antichain complementation preserves *every* fiber multiplicity by reflection of subset weights about the total; hence L is also complement-closed. Empty and full belong to L. Thus L is a Boolean subalgebra of the power set, with unique partition into atoms B_1,...,B_m, and

    L = {unions of whole B_j},     |L|=2^m.                      (1)

This does not require the original arithmetic forest (with added zero nodes) to be an antichain.

### Derive the independent partition; no assumption of rectangular fibers

Write f(S)=log c(S), a supermodular set function with f(empty)=0. For a partition cut A,B given by a union of atoms and its complement, f(A)=f(B)=f(A union B)=0. For U subset A and W subset B define the cross difference D(U,W)=f(U union W)−f(U)−f(W)+f(empty). Supermodularity makes D nonnegative and separately nondecreasing under inclusion: for U subset U', compare U' and U union W in the lattice inequality; do the same for W. Since D(A,B)=0, every cross difference vanishes. Repeatedly split off atoms to conclude

    c(S)=product_j c(S intersect B_j).                           (2)

Hence H is the product of the rational polynomials on the individual atoms, each monic with constant one (the whole atom is singleton). By Gauss's lemma every monic rational factor of a monic integral univariate polynomial is integral. Each factor here has positive occupied coefficients; since the other factors have leading coefficient one, no coefficient can exceed one. Its occupied coefficients are therefore all exactly one. Furthermore no distinct tuples of local occupied positions can add to the same global position, since their positive integral contributions would sum to at least two. This establishes the rectangular actual quotient, rather than assuming it.

The actual collision span is exactly the direct sum of the local actual spans: local equal-weight differences extend with exterior empty, and each global equal-weight pair must agree in its local weights by the no-repeated-tuple conclusion. Thus d=sum_j d_j.

### Every atom uses all but one local rank dimension

Each local atom of size b has only its empty and full ideal singleton: a proper nonempty local singleton would be a global singleton with all other atoms empty, contradicting (1). Pass to its actual rational quotient Q^b/V_j. Every projected coordinate is nonzero because the positive weight factors through the quotient. If dimension>=2, two coordinate images are not collinear. A real linear functional can be chosen positive on one, negative on the other, and nonzero on every projected coordinate (perturb away from the finitely many hyperplanes). Over all binary subsets of this atom its unique maximizing subset selects precisely the positive coordinates. It is nonempty and proper. It must be singleton, because every actual equal-weight subset projects to the same point. Contradiction. Therefore the local quotient dimension is exactly one and d_j=b−1, including the singleton b=1.

In particular the atom count and singleton count are determined **exactly** by actual positive collision rank:

    m = r−d,       #singleton subsets = 2^(r−d).                 (3)

If a local atom has b vertices, its 2^b raw labels have exactly two singleton fibers, all other fibers having at least two labels. Its support size N_j<=2^(b−1)+1. With the uniquely decodable product from (2),

    N = product_j N_j <= product_j (2^(|B_j|−1)+1),
    N <= 2^(r−1)+2^(r−d−1).                                      (4)

The second bound also follows directly by counting global nonsingleton labels. For any fixed atom partition, (4) is an upper bound on collected support, not a claim of sharpness for all block sizes or existence of a reciprocal primitive realization. A single rank-one pair has exactly three occupied positions, and a separated product of such pairs is a genuine example.

Contrast two necessary qualifications. Without unit saturation, the positive antichain weights (1,10,12,14,17,20) have rank5 and 55 occupied positions, so a bare determinant/rank census would NOT eliminate large one-dimensional supports. Closure of singleton sets alone also does not suffice for (3): weights (2,2,1,3) have singleton Boolean atoms {first two}, {last two}, yet actual rank3 rather than2. Thus the rational positive coefficient factorization is essential to the claimed identity; no unjustified extension to arbitrary real coefficient tables is made.

### Root bundles of an arbitrary positive skeleton are identified by the actual relation graph

Return to the normalized positive-primitive FOREST grammar with rational primitives, positive skeleton not necessarily an antichain. Its top-level bundles are the positive subtrees at all roots in a maximal nonsingleton root-frontier cluster, or the subtree at an isolated root. Equivalently these are the positive skeletons of the original root factors (including any singleton zero chains). Different bundles are independent factors of H, each monic. The identical Gauss/no-overlap argument proves that each is a whole-unit factor and that the actual collision span splits over these coordinate sets.

Conversely the finest partition graph of §45 cannot split such a bundle. If it contains a single root component, forest edges alone connect it. If it is a maximal nonsingleton frontier cluster, any nontrivial cut into unions of its root components crosses that strictly positive cluster; §45 rules out an actual independent partition across that cut. Consequently the connected components of the parent-edge plus RREF-support graph of §45 are **exactly** the top-level canonical bundles. This recovers the maximal root interactions from a promised whole-unit actual quotient without querying c at all; it does not recover nested clusters inside a bundle. In an antichain, these top-level bundles coincide with the Boolean atoms in (1): (2) and the cross-ratio formula forbid clusters crossing atoms; the Gauss factorization along the bundles shows each full/empty bundle selection is singleton. These complementary implications identify exactly the same partition.

For a whole-unit antichain profile, all branching zero clusters are nested within the nontrivial atoms. Their total number is therefore <=sum_j(|B_j|−1)=d, by the laminar hierarchy bound. The exceptional positive constants of state §29 occur precisely at holes of vertices in nonsingleton atoms, whose count is at most 2d. Thus the canonical reciprocal primitive list has **at most 3d exceptional blocks** in this stratum (vs 4d in general, §44). Equality for the block count is attained by d separated two-root pairs with primitive constants 1/2,1/2 and branching-zero constant 3/4 in the reciprocal binary model; all three collapsed primitives are subunit. This does not assert the same sharpness for a prescribed odd radix.

### Literal-one consequence: close the remaining rank-five one-dimensional exposed case

In the ternary unit-normalized model of §§40–42, suppose a first exposed branching zero has t=1 and local positive collision rank d_loc<=5. Its positive vertex count r=d_loc+1<=6. The entire exposed UNIT component (including the positive constant restored by the zero chain) has exactly the same occupied support as its almost-unit child product. If its skeleton has any comparable pair, at most 3*2^(r−2) binary labels are ideals; subtracting d_loc from that ideal bound gives at most 43 terms when r=6, and at most32 when r<=5 by the unrestricted label bound. If its skeleton is an antichain, (3) gives exactly one singleton atom for t=1, so (4) gives N<=2^(r−1)+1<=33. In all cases N<=44, and the canonical Universal44 (§17.168) replaces this component by a direct realization at no greater supplied budget. The case r<=5 was previously covered by §41; **the rank-five t=1 case is now entirely closed**, including the formerly outstanding six-vertex full cube.

The overall fractional-advantage barrier D>=14 is unchanged: rank-five local cases of dimension two (two factors, r=7, internal ranks sum3) and dimension three (two factors, r=8, internal ranks (0,2)) from §42 remain to be excluded. The argument above does NOT claim Universal45 or an unrestricted literal-one lower bound. Transfer to ordinary/stable integer complexity still requires the canonical extraction conditions.

**Exact independent controls.** In 7,896 positive-weight antichain fixtures, 4,740 had singleton Boolean algebras; every such case obeyed d>=r−m from the sign-chamber argument restricted to an atom (the projected coordinate images within an atom must be positively collinear, because any unique sign selection separates noncollinear coordinates). 4,722 had equality; the other 18 demonstrate why the extra unit profile hypothesis matters. All 96 generated rational log-supermodular unit tables for integer partitions of r<=9 verified (3)–(4), 6,421 exact scalar coefficient sums and 191,084 adjacent lattice square inequalities. The generated tables use reciprocal binomial counts within equal-weight independent blocks; they are general rational arrays, not a claimed restricted-primitive construction. Separately 992 mixed positive-root-chain / paired-zero-root grammar fixtures checked 188,607 labelled ideals, 91,940 quotient classes and the exact recovery of 3,436 root bundles from the rank basis. All checks were exact integer/rational arithmetic on structural examples only.

```javascript
console.log((()=>{let seed=72191;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}function rank(rows,n){let R=[],P=[];for(let v of rows){v=v.slice();for(let k=0;k<R.length;k++){let p=P[k];if(v[p]){let a=v[p],b=R[k][p];v=v.map((c,j)=>b*c-a*R[k][j]);if(v.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');let g=v.reduce(gcd,0);if(g)v=v.map(x=>x/g)}}let p=v.findIndex(x=>x);if(p>=0){P.push(p);R.push(v)}}return R.length}
function data(w){let n=w.length,F=(1<<n)-1,g=new Map(),rows=[];for(let m=0;m<=F;m++){let s=w.reduce((a,b,i)=>a+((m>>i&1)?b:0),0);if(!g.has(s))g.set(s,[]);g.get(s).push(m)}let S=new Set();for(let L of g.values()){if(L.length===1)S.add(L[0]);for(let m of L.slice(1))rows.push(w.map((_,i)=>(m>>i&1)-(L[0]>>i&1)))}let d=rank(rows,n);return{g,S,d,F}}
let tested=0,boolean=0,ineq=0,exact=0,unit=0,cells=0,squares=0,examples=[];
function test(w,required){let{g,S,d,F}=data(w);tested++;let n=w.length,L=[...S],closed=L.every(x=>S.has(F^x)&&L.every(y=>S.has(x|y)&&S.has(x&y)));if(!closed){if(required)throw Error('unit lattice');return}boolean++;let sig=new Set(w.map((_,i)=>L.map(m=>m>>i&1).join(''))),b=sig.size;if(S.size!==2**b||d<n-b)throw Error('rank inequality');ineq++;if(d===n-b){exact++;if(g.size>2**(n-1)+2**(b-1))throw Error('support')}else if(examples.length<3)examples.push({w,d,b});if(required&&(d!==n-b||g.size>2**(n-1)+2**(b-1)))throw Error('unit')}
for(let n=1;n<=6;n++){for(let t=0;t<1000;t++)test(Array.from({length:n},()=>1+rnd(18)),false)}
for(let t=0;t<1800;t++){let n=2+rnd(8);test(Array.from({length:n},()=>1+rnd(40)),false)}
function binom(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
for(let r=1;r<=9;r++){function visit(parts,left,min){if(left){for(let x=min;x<=left;x++)visit([...parts,x],left-x,x);return}let w=[],block=[],scale=1n;for(let j=0;j<parts.length;j++){let s=parts[j];for(let i=0;i<s;i++){w.push((r+1)**j);block.push(j)}for(let k=0;k<=s;k++)scale*=binom(s,k)}test(w,true);let D=data(w),c=[];for(let m=0;m<=D.F;m++){let cnt=parts.map(()=>0);for(let i=0;i<r;i++)if(m>>i&1)cnt[block[i]]++;c[m]=scale/cnt.reduce((a,b,j)=>a*binom(parts[j],b),1n)}for(let L of D.g.values()){if(L.reduce((a,m)=>a+c[m],0n)!==scale)throw Error('unit sum');cells++}for(let m=0;m<=D.F;m++)for(let i=0;i<r;i++)if(!(m>>i&1))for(let j=i+1;j<r;j++)if(!(m>>j&1)){if(c[m]*c[m|1<<i|1<<j]<c[m|1<<i]*c[m|1<<j])throw Error('lsm');squares++}unit++}visit([],r,1)}
let bad=data([1,10,12,14,17,20]);return{tested,boolean,ineq,exact,unit,cells,squares,examples,counter:{d:bad.d,N:bad.g.size,S:bad.S.size}}})());
console.log((()=>{let seed=543209;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}let fixtures=0,ideals=0,classes=0,components=0;for(let t=0;t<1000;t++){let p=[],w=[],g=[],base=1,k=2+rnd(4),pairs=[];for(let z=0;z<k;z++){let type=rnd(2),start=p.length;if(type){p.push(-1,-1);w.push(base,base);g.push(z,z);pairs.push(start);base*=3}else{let m=1+rnd(3);for(let i=0;i<m;i++){p.push(i===0?-1:start+rnd(i));w.push(base*2**i);g.push(z)}base*=2**m}}let n=p.length;if(n>12)continue;let M=new Map(),scale=2**pairs.length;for(let x=0;x<1<<n;x++){if(!p.every((q,i)=>q<0||!(x>>i&1)||(x>>q&1)))continue;let a=w.reduce((s,v,i)=>s+v*(x>>i&1),0),c=scale;for(let i of pairs)if(((x>>i&1)+(x>>(i+1)&1))===1)c/=2;if(!M.has(a))M.set(a,[]);M.get(a).push([x,c]);ideals++}let R=[],P=[];for(let L of M.values()){if(L.reduce((s,a)=>s+a[1],0)!==scale)throw Error('unit');for(let [x] of L.slice(1)){let v=p.map((_,i)=>(x>>i&1)-(L[0][0]>>i&1));for(let j=0;j<R.length;j++){let q=P[j];if(v[q]){let a=v[q],b=R[j][q];v=v.map((c,i)=>b*c-a*R[j][i]);let s=v.reduce(gcd,0);if(s)v=v.map(c=>c/s)}}let q=v.findIndex(x=>x);if(q>=0){R.push(v);P.push(q)}}}for(let j=R.length-1;j>=0;j--)for(let a=0;a<j;a++){let q=P[j];if(R[a][q]){let s=R[a][q],b=R[j][q];R[a]=R[a].map((v,i)=>b*v-s*R[j][i]);let d=R[a].reduce(gcd,0);if(d)R[a]=R[a].map(v=>v/d)}}let U=p.map((_,i)=>i);function root(a){while(U[a]!==a)a=U[a];return a}function join(a,b){U[root(a)]=root(b)}for(let i=0;i<n;i++)if(p[i]>=0)join(i,p[i]);for(let v of R){let q=v.findIndex(x=>x);for(let i=0;i<n;i++)if(v[i])join(q,i)}for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((root(i)===root(j))!==(g[i]===g[j]))throw Error('components');fixtures++;classes+=M.size;components+=k}return{fixtures,ideals,classes,components}})());
```



## 47. Singleton preorder geometry and exact linear frontier constraints for general forests (31 December 2026)

**Swarm cross-lane synthesis / overlap audit at `cbb78c0e775b5b1c1419108fa04b1b22232fb576`.** All 20 project records were checked (19 ordinary, one Work; zero supported sends), so this is independent theory work. Checked THEORY.md, both topical indexes, this packet §§37–46, state/feasibility §§28–29, canonical asymptotic §§17.130–145,159,168, and weighted normal form. Section 37 gives a stricter original-raw-token singleton sublattice test; §43 uses pairs of singleton paths; §45 proves rectangular rigidity; §46 identifies the Boolean singleton algebra for a positive antichain. The new conclusions concern collected positive-skeleton coefficients on an arbitrary rooted forest: a quotient-vertex theorem and dimension constraint, plus exact multiplicative equations on the entire singleton sublattice. Classical finite sublattices of a Boolean algebra and order-polytope faces are background ([Stanley, Two poset polytopes](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf)); the arithmetic identification of every interaction's unique minimum singleton block and linear parameter constraints is the synthesis. No target solving.

### All exposed quotient vertices are singleton

Let P be any finite poset with r vertices, strictly positive integral (or real) shifts w, and actual equal-weight collision span V of dimension d. Let A:Q^r -> Q^r/V be the quotient, with polytope Q=A(conv{1_I:I in J(P)}). Strictly positive w factors through A. Every actual equal-weight pair has the same A image, and conversely A equality implies equal weight.

For a real linear functional on the quotient, its maximizing ideals form a sublattice: the induced objective is additive in indicators, so the sum of objectives of I,J equals that of their intersection and union. If I,J are both maximizing, both intersection and union must maximize too. Thus the preimage ideals of every exposed face have a unique least and greatest ideal, their meet and join. **Both endpoint ideals are singleton:** any equal-weight witness lies in the same exposed face, hence contains the least ideal (or is contained by the greatest); strict positivity forbids proper inclusion at equal weight. In particular, for a functional exposing a single quotient vertex, its entire fibre consists of a single ideal, since the least maximizing ideal is singleton.

This geometric statement needs no weighted coefficient hypothesis, and also holds for a supplied V subset ker(w) using supplied quotient singleton fibers. It shows the convex hull of projected singleton ideals is the entire quotient polytope. The dimension of Q is r−d because the path/principal ideal indicators span the full coordinate space (subtract their proper ancestor ideals). For every exposed face the same endpoint statement holds, even when its internal faces contain collisions.

### Singleton family is an exact preorder under unit saturation

Assume henceforth a positive-skeleton forest with the whole-unit coefficient profile c(I)>0 of §42/state §28. The singleton family L={I:c(I)=1} is closed under meet and join by the lattice inequality and 0<c<=1. It contains empty/full. For each vertex v define

    L_v = intersection of all singleton ideals containing v,
    u <=_L v iff u in L_v.

This is a preorder extending the skeleton order: reflexive by definition, transitive since membership v in a singleton ideal forces membership of its entire least singleton ideal. Its two-way equivalence blocks E consist of vertices with identical membership in all singleton ideals. Let m be the number of blocks. Every member of L is a lower ideal of the preorder; conversely any lower ideal I of the preorder is the union of the L_v for v in I, hence belongs to L by finite closure. Thus L is precisely the order-ideal lattice of the partial order on the m equivalence blocks. The linear span of L's indicators has dimension m: block membership constraints bound it above; the least singleton ideal of each block minus that ideal with its maximal block removed generates its block indicator. By the exposed-vertex theorem, the image of this span covers Q's linear span. Therefore

    r−d <= m,        r−m <= d.                                  (1)

This recovers the rank lower bound from any singleton lattice of a positive poset. It is not in general equality; §46 proves equality under its rational full-antichain hypotheses. Unlike the original forest edge-contraction test §37, this preorder can have extra implication relations between positive coordinates that are not adjacent or comparable in the original forest.

### Every zero-frontier cluster has a unique minimum singleton block

Let C be a nonsingleton recovered frontier cluster with interaction strength lambda_C>1 in the state §28 hierarchy. If I,J in L both meet C but their intersection misses C, then their four-way coefficient cross-ratio is >=lambda_C>1. Yet all four ideals belong to L, so it is one. Contradiction. The family of singleton ideals hitting C is therefore closed under intersections, and its least member hits C. Let u_C be any vertex of C in that least member. For **every** singleton ideal I,

    I intersects C iff u_C belongs to I.                        (2)

All such choices of u_C lie in precisely one equivalence block, and u_C <=_L v for every v in C (apply (2) to L_v). In other words C must have a LEAST equivalence block, not merely one or several minimal incomparable members. Conversely (2) guarantees no pair of singleton ideals has a positive cross-ratio contribution from C. This is an exact purely combinatorial test on candidate zero frontiers, prior to any reciprocal denominator or primitive-depth search. It specializes to containment in one Boolean atom for antichains, explaining the interaction part of §46 directly.

### Linear equations for all singleton coefficients

Use the state §28 representation after integrating unary singleton chains: c(I)=c(empty) times product of effective positive-node activation ratios t_v over selected vertices, times product of lambda_C^-1 over hit nonsingleton clusters. Here t_v>0 is the inverse of the effective k_v after absorbing singleton-frontier zero factors; all lambda_C>1. The normalizing constant is c(empty)=1 for whole-unit profiles. If all candidate clusters have a least block E_C in the singleton preorder, on L equation (2) makes each cluster activation the indicator of that single block. Define

    R_E = (product_(v in E) t_v) / product_(C:E_C=E) lambda_C.

Then c(I)=product_(E contained in I) R_E on the entire singleton lattice. Therefore all singleton coefficients equal one **if and only if**

    c(empty)=1,      product_(v in E) t_v = product_(C:E_C=E) lambda_C
                    for every equivalence block E.             (3)

Necessity uses the least ideal of E and its proper ideal obtained by removing E; dividing their unit coefficients isolates R_E. Sufficiency is direct multiplication. If the positive parameters of a proposed hierarchy are written as powers or rational multiplicative variables, (3) is linear in their log/valuation exponents, without querying any of the possibly exponentially many singleton coefficients. Conversely if the proposed cluster family has a cluster with no least block, no assignment of strictly positive branch strengths can fit all singleton coefficients by the cross-ratio argument. This is a complete singleton-table test for a supplied hierarchy, NOT a complete whole-unit profile test: one must still match sums on nonsingleton fibers and restricted primitive realizability. Discovery of the entire singleton family/preorder from a supplied collision basis remains a separate task. The equations and anchor test apply after it has been computed.

**Independent exact controls.** 6,000 strictly positive forest fixtures with 190,467 ideals; 11,106 tested linear-objective exposed-face endpoints were singleton. All 2,578 fixtures with closed singleton families satisfied the preorder reconstruction and rank inequality. Of 765 candidate sibling frontiers, 30 had least singleton blocks, exactly matching the pairwise intersection criterion; exact signed exponent block balancing then verified 20,533 singleton coefficient identities. This finite replay tests general structural inputs and the singleton subsystem, not the feasibility of every nonsingleton coefficient or a numerical complexity target.

```javascript
console.log((()=>{let seed=44190;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}function basis(rows,n){let R=[],P=[];for(let v of rows){v=v.slice();for(let k=0;k<R.length;k++){let p=P[k];if(v[p]){let a=v[p],b=R[k][p];v=v.map((c,j)=>b*c-a*R[k][j]);if(v.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');let g=v.reduce(gcd,0);if(g)v=v.map(x=>x/g)}}let p=v.findIndex(x=>x);if(p>=0){P.push(p);R.push(v)}}return {R,P}}
let fixtures=0,closed=0,ideals=0,clusters=0,admissible=0,coeff=0,rank=0,maxima=0;for(let t=0;t<6000;t++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=p.map(()=>1+rnd(20)),F=(1<<n)-1,I=[],G=new Map(),rows=[];for(let x=0;x<=F;x++)if(p.every((a,i)=>a<0||!(x>>i&1)||(x>>a&1))){I.push(x);let s=w.reduce((a,b,i)=>a+b*(x>>i&1),0);if(!G.has(s))G.set(s,[]);G.get(s).push(x)}let L=[];for(let A of G.values()){if(A.length===1)L.push(A[0]);else for(let x of A.slice(1))rows.push(p.map((_,i)=>(x>>i&1)-(A[0]>>i&1)))}let d=basis(rows,n).P.length,S=new Set(L);fixtures++;ideals+=I.length;
// Search exact integer linear objectives by projecting integer vector onto nullspace via repeated orthogonalization only if it already annihilates collision rows (weight and zero coordinate tests).
for(let a=0;a<3;a++){let q=a===0?w:p.map(()=>rnd(7)-3);if(rows.some(v=>v.reduce((s,x,i)=>s+x*q[i],0)!==0))continue;let M=-Infinity,K=[];for(let x of I){let m=q.reduce((s,v,i)=>s+v*(x>>i&1),0);if(m>M){M=m;K=[x]}else if(m===M)K.push(x)}let lo=K.reduce((a,b)=>a&b,F),hi=K.reduce((a,b)=>a|b,0);if(!S.has(lo)||!S.has(hi))throw Error('exposed endpoints');maxima++}
if(!L.every(x=>L.every(y=>S.has(x&y)&&S.has(x|y))))continue;closed++;let principal=p.map((_,i)=>L.filter(x=>x>>i&1).reduce((a,b)=>a&b,F)),Q=new Map();for(let i=0;i<n;i++){if(!Q.has(principal[i]))Q.set(principal[i],[]);Q.get(principal[i]).push(i)}if(n-Q.size>d)throw Error('rank');rank++;let rebuild=I.filter(x=>p.every((_,i)=>!(x>>i&1)||(x&principal[i])===principal[i]));if(rebuild.length!==L.length||rebuild.some(x=>!S.has(x)))throw Error('preorder');let Cs=[];for(let j=-1;j<n;j++){let C=p.map((a,i)=>a===j?i:-1).filter(i=>i>=0);if(C.length<2)continue;let T=C.filter(()=>rnd(2));if(T.length<2)continue;let mask=T.reduce((a,b)=>a|1<<b,0),H=L.filter(x=>x&mask),A=H.reduce((a,b)=>a&b,F)&mask,ok=H.every(x=>H.every(y=>(x&y&mask)!==0));if(ok!==!!A)throw Error('anchor');clusters++;if(ok){admissible++;Cs.push({mask,u:T.find(i=>A>>i&1),e:1+rnd(4)})}}
let e=p.map(()=>rnd(9)-4);for(let block of Q.values()){let rhs=Cs.filter(C=>block.includes(C.u)).reduce((s,C)=>s+C.e,0);e[block[0]]+=rhs-block.reduce((s,i)=>s+e[i],0)}for(let x of L){let s=e.reduce((s,v,i)=>s+v*(x>>i&1),0)-Cs.reduce((s,C)=>s+((x&C.mask)?C.e:0),0);if(s!==0)throw Error('coefficient');coeff++}}
return{fixtures,ideals,closed,clusters,admissible,coeff,rank,maxima}})());
```



## 48. Rank-local singleton preorder reconstruction and fixed-parameter unknown zero-topology feasibility (31 December 2026)

**Exact-state synthesis / overlap audit at `3a75d5114ff48b633926e628b14a0a8a83adcd65`.** Checked current THEORY.md, both topical indexes, this packet §§24,37–47, canonical asymptotic proof §§17.130–145 and 159, general-tree-state-and-feasibility §§28–29, gate-count theory, and weighted normal form. Section 24 supplies pivot-conditioned forced ideal counting; §37 uses depth moments to verify a *supplied original forest*; §38 and §44 give rank-parameterized unknown depths on that already specified forest. State §28 reconstructs a zero hierarchy *from a supplied formal coefficient table*, and §29 inverts its effective primitive constants. Section 47 supplies necessary singleton preorder and cluster constraints but explicitly leaves discovery of that preorder open. **Strict extension:** recover the singleton preorder with only O(d^2) rank-conditioned count queries, test closure exactly, localize all possible branching frontier vertices to <=4d coordinates, and decide existence of an original reciprocal forest with unknown zero topology and bounded extra zero budget, given only its positive skeleton, weights and actual quotient. This is structural parameterized theory, not a way to discover the numerical collision space or solve a fixed target.

### Exact singleton counting with forced bits

Let P be a rooted positive skeleton with r vertices, strictly positive weights w, and a supplied rational collision subspace V subset ker(w) of dimension d. Quotient fibers are defined by differences in V. Numerical transfer requires the actual V. For any partial forced-bit assignment F, let C(F) count the quotient-singleton ideals satisfying F. Use §24's pivot-conditioned catalogue of at most 2^d−1 valid nonzero move predicates D_b at pivot assignment b. Each predicate is an exact conjunction of forced bits. If N(F,b,A) counts ideals satisfying F, b and every move predicate indexed by A subset D_b, then

    C(F) = sum_b sum_(A subset D_b) (-1)^|A| N(F,b,A).           (1)

This is inclusion-exclusion over the events that a nonzero move is valid. N is the ordinary bottom-up forced-ideal count in a forest (the m=1 recurrence in §24); inconsistent constraints contribute zero. Thus C(F) takes 2^d 2^(2^d−1) poly(r,L) bit time on binary input length L. Only the empty moment is needed, not inversion of the full histogram. All intermediate counts have polynomial bit length in r and 2^d. No enumeration of w-sized arrays or the entire ideal lattice.

### Only collided paths and top holes can add implications

Write S_p={v:Path_v is nonsingleton}, S_h={u:Hole_u is nonsingleton}, using the lists of §44. Their cardinalities are each at most 2d. They are computable by testing the move catalogue on the explicit path/hole ideals. Put E=S_p union S_h, so |E|<=4d.

Define u <=_L v to mean every singleton ideal containing v also contains u, **even if** the singleton family is not yet known to be closed. The original ancestor order always implies this. If u is not an ancestor of v and Path_v is singleton, Path_v is a singleton witness containing v without u; if Hole_u is singleton, then v lies outside T_u and Hole_u is another such witness. Therefore

    every extra (non-ancestor) implication u <=_L v
       has u in S_h and v in S_p.                               (2)

Compute just those at most 4d^2 pairs by asking whether C({v=1,u=0})=0. This gives the entire preorder (add the original ancestor order and take its reflexive transitive closure; equivalently retain all the already evaluated relations). No coefficient measurements are used. The sparse relation list is also sufficient for counting its lower ideals. Enumerate the <=2^(4d) assignments on E, discard those violating any extra implication, and count each remaining assignment's forest ideals by the ordinary forced-ideal DP. Sum these disjoint counts to obtain T. Every quotient-singleton ideal satisfies every implication, so C(empty)<=T. Equality is equivalent to the singleton family being exactly the lower ideals of this preorder, hence closed under meet and join. The converse follows from the finite preorder construction in §47. This is a complete, fixed-rank **sublattice rejection test** before choosing any primitives. If T>C(empty), a nonsingleton ideal that satisfies all implications can be extracted by successively forcing each bit and maintaining a positive difference T(F)−C(F); recompute the same two counts under the added constraints. This is a verifiable counterexample to closure, not a claim that any closed family is numerically realizable.

### All branching frontier members lie in a rank-bounded set

Assume an all-unit positive-skeleton profile exists. Let C be any nonsingleton positive frontier in its zero hierarchy. Section 43 shows C has at most one vertex v with a singleton Path_v. Every other member lies in S_p. If such v exists, Path_v contains precisely v among these siblings. By §47's least-block condition, v must be in the least singleton block of C (because every singleton ideal hitting C contains a representative of that block, and Path_v hits only v). For any other u in C, every singleton ideal containing u must contain v. They are distinct siblings, so this is an extra implication v <=_L u. Equation (2) forces v in S_h. Consequently

    every member of every nonsingleton zero frontier lies in E,
    |E|<=4d.                                                     (3)

This is stronger than the earlier bound on the NUMBER of clusters: it excludes the need to choose unknown extra singleton-path siblings out of the r vertices. The laminar hierarchy itself can now be enumerated on at most 4d marked vertices. Enumerate rooted laminar forests with these labelled leaves, at most |E|−1 internal nodes (each has >=2 children), including isolated leaves. Discard a cluster crossing original sibling groups or lacking a least singleton block. The number of candidate hierarchies is |E|^O(|E|) (e.g. enumerate labelled parent pointers on <=2|E|−1 vertices and reject invalid forests, duplicates harmless). The number of nontrivial clusters in any valid solution is <=2d by §44, so impose this as well. This bound is independent of the number and size of unmarked sibling groups.

### Decide an unknown zero topology with bounded zero budget

Fix a reciprocal radix B>=2 and total allowed zero vertices Z>=0, encoded as numerical parameter. Supply ONLY the positive skeleton P, its weights and its actual collision span V. The class of candidate original forests is the normalized grammar b_v+X^w_v product_child, where primitive b_v=B^-j_v, j_v nonnegative integers, and every subtree contains at least one positive vertex. Zero vertices may be inserted at arbitrary positions as unary chains or branching ancestors of siblings, while preserving P and its positive shifts. The question is whether such an original forest with <=Z zero vertices has whole-unit collected coefficients. The following algorithm is fixed-parameter tractable in d+Z, with all dependence on r and the bit length of weights and basis polynomial.

1. Compute S_p,S_h,E and the singleton preorder via (1)–(2), reject nonclosure as above. Enumerate the candidate laminar families on E from (3).
2. For a given family C, construct its collapsed canonical zero topology (one branching zero per nonsingleton cluster, positive vertices in their skeleton positions). By state §§28–29, every original realization of this hierarchy expands the canonical primitive constants into independent sums of reciprocal terms: a chain of unary zeros preceding the terminal branching zero or positive vertex. The canonical constants of nonexceptional positive vertices (outside S_h) are exactly 1 by §43; replace any chain realizing such a constant by a single unit positive primitive, without changing any coefficient or increasing zero count. Every canonical constant at a vertex in S_h or a branching cluster is strictly between zero and one by §43. Each reciprocal term in its expanding sum must therefore have strictly positive depth.
3. For each exceptional positive block choose a length ell_v>=1 (one terminal positive node, ell_v−1 zero predecessors); for each cluster choose ell_C>=1 (ell_C zero vertices, terminal branching). Enumerate lengths satisfying

    sum_(v in S_h) (ell_v−1) + sum_C ell_C <= Z.

    All other positive vertices receive a single primitive unit. There are <=4d exceptional blocks, and the TOTAL number of their primitive terms is <=|S_h|+Z<=2d+Z. Use the fixed canonical hierarchy to attach each local chain in its required position.
4. Enumerate the positive depths of those exceptional terms in the finite range

    1 <= j <= L_0=floor((2^(d+Z)−1)/(B−1)).

    Empty ranges reject candidates needing exceptional terms. This bound is complete: in any normalized unit original witness of z<=Z zeros the actual collision rank is D=d+z by §39 (the zero coordinate subspace splits off exactly). Section 37's reverse-carry bound limits EVERY original primitive depth by floor((2^D−1)/(B−1)). Removing unit-block chains does not increase other depths. Thus some enumerated witness exists for every feasible input of budget <=Z.
5. Verify each candidate with §37's exact depth-moment / sparse radix verifier using the known extended actual subspace V direct sum Q^z. It checks all unit coefficients, including the nontrivial fibers; the prior singleton tests alone are not sufficient. Accept only a verified candidate. Return the least consumed z among all accepted, or infeasible for this bounded budget. Any accepted candidate directly supplies an original grammar realization, so the converse is immediate.

The bounded hierarchy count is (4d)^O(d); length enumeration has at most (Z+1)^(4d) options; depth enumeration at most max(1,L_0)^(2d+Z). Multiplying by the fixed-rank verifier at D<=d+Z and the preorder algorithm yields f(d+Z) poly(r,L,log B) bit time. For d=0 the cluster and strict lists are empty, and the obvious unit realization suffices by §39. In particular no r^Z choices of possible zero-frontier locations or r^d extra siblings remain. If the input V is merely a proper supplied kernel subspace, the corresponding formal quotient problem has the same structural tests, but the numerical existence/verification statement here is for the ACTUAL collision relation; extra numerical collisions cannot be ignored. This is a bounded, positive-skeleton-normalized reciprocal primitive result; it is neither an unbounded intrinsic integer-complexity algorithm nor a fixed-target experiment.

**Exact independent controls.** 4,000 positive forest fixtures checked 145,075 ordered implication pairs, all sparse endpoint claims and exact compressed preorder counts; 1,786 singleton families were closed. The forced-move inclusion-exclusion oracle independently matched 300 rank<=3 fixtures and 377 additional forced-pair queries. In 110 small positive-skeleton examples, all zero insertions up to two additional vertices were independently enumerated (509 tested original forest shapes, 6,406 locally bounded primitive-depth assignments, 111 accepted shapes); restricting branching frontiers to E and disallowing singleton-frontier chains at unit positive blocks preserved every minimum feasible zero count. The latter test uses explicit original-shape enumeration and raw scalar coefficient sums, not the proposed sparse hierarchy search. All arithmetic is exact; these regressions complement the proofs rather than certify arbitrary numerical inputs.

```javascript
console.log((()=>{let seed=59117;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function data(p,w){let n=p.length,F=(1<<n)-1,I=[],G=new Map(),paths=p.map((_,i)=>{let m=0;while(i>=0){m|=1<<i;i=p[i]}return m}),holes=p.map((_,i)=>F^paths.reduce((m,x,j)=>m|((x>>i&1)?1<<j:0),0));for(let x=0;x<=F;x++)if(p.every((a,i)=>a<0||!(x>>i&1)||(x>>a&1))){I.push(x);let a=w.reduce((s,v,i)=>s+v*(x>>i&1),0);if(!G.has(a))G.set(a,[]);G.get(a).push(x)}let counts=new Map(),L=[],rows=[],moves=new Map();for(let A of G.values()){for(let x of A)counts.set(x,A.length);if(A.length===1)L.push(A[0]);for(let x of A.slice(1))rows.push(p.map((_,i)=>(x>>i&1)-(A[0]>>i&1)));for(let x of A)for(let y of A)if(x!==y){let z=p.map((_,i)=>(y>>i&1)-(x>>i&1));moves.set(z.join(','),z)}}let R=[],P=[];for(let v of rows){v=v.slice();for(let k=0;k<R.length;k++){let q=P[k];if(v[q]){let a=v[q],b=R[k][q];v=v.map((c,i)=>b*c-a*R[k][i]);if(v.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');let g=v.reduce(gcd,0);if(g)v=v.map(x=>x/g)}}let q=v.findIndex(x=>x);if(q>=0){P.push(q);R.push(v)}}return{I,G,counts,L,paths,holes,P,moves:[...moves.values()]}}
function count(p,on,off){if(on&off)return 0;let ch=p.map((_,i)=>p.map((a,j)=>a===i?j:-1).filter(x=>x>=0));function rec(v){let C=1,req=!!(on>>v&1);for(let j of ch[v]){let [a,b]=rec(j);C*=a;req=req||b}return[(off>>v&1?0:C)+(req?0:1),req]}return p.reduce((a,q,i)=>q<0?a*rec(i)[0]:a,1)}
function calc(p,D,on,off){let n=p.length,s=0;for(let b=0;b<1<<D.P.length;b++){let yes=on,no=off;D.P.forEach((i,j)=>{if(b>>j&1)yes|=1<<i;else no|=1<<i});if(yes&no)continue;let A=[];for(let z of D.moves){let a=yes,c=no;for(let i=0;i<n;i++){if(z[i]<0)a|=1<<i;if(z[i]>0)c|=1<<i}if(a&c)continue;for(let i=0;i<n;i++){let q=p[i];if(q<0)continue;if(z[q]<0&&z[i]===0)c|=1<<i;else if(z[i]>0&&z[q]===0)a|=1<<q;else if(z[i]>0&&z[q]<0){a|=1<<i;c|=1<<i}}if(a&c)continue;A.push([a,c])}if(A.length>2**D.P.length-1)throw Error('catalogue');function rec(i,a,c,sign){if(a&c)return 0;if(i===A.length)return sign*count(p,a,c);return rec(i+1,a,c,sign)+rec(i+1,a|A[i][0],c|A[i][1],-sign)}s+=rec(0,yes,no,1)}return s}
let fixtures=0,pairs=0,counts=0,closed=0,IE=0,forcedTests=0,compressed=0,clusters=0,shapeFixtures=0,shapes=0,assignments=0,valid=0;for(let t=0;t<4000;t++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=p.map(()=>1+rnd(25)),D=data(p,w),{L,paths,holes}=D,DP=p.map((_,i)=>i).filter(i=>D.counts.get(paths[i])>1),DH=p.map((_,i)=>i).filter(i=>D.counts.get(holes[i])>1),E=[...new Set([...DP,...DH])],extra=[];for(let u=0;u<n;u++)for(let v=0;v<n;v++){let implied=L.every(x=>!(x>>v&1)||(x>>u&1)),base=!!(paths[v]>>u&1);if(implied&&!base){if(!DP.includes(v)||!DH.includes(u))throw Error('support');extra.push([u,v])}pairs++}let c=0;for(let b=0;b<1<<E.length;b++){let a=0,o=0;E.forEach((v,j)=>{if(b>>j&1)a|=1<<v;else o|=1<<v});if(extra.some(([u,v])=>(a>>v&1)&&(o>>u&1)))continue;c+=count(p,a,o)}let Q=D.I.filter(x=>extra.every(([u,v])=>!(x>>v&1)||(x>>u&1)));if(c!==Q.length||c<L.length)throw Error('count');let S=new Set(L),cl=L.every(x=>L.every(y=>S.has(x|y)&&S.has(x&y)));if(cl!==(c===L.length))throw Error('closure');if(cl)closed++;fixtures++;counts++;if(D.P.length<=3&&IE<300){if(calc(p,D,0,0)!==L.length)throw Error('IE');for(let v of DP)for(let u of DH){if(calc(p,D,1<<v,1<<u)!==L.filter(x=>(x>>v&1)&&!(x>>u&1)).length)throw Error('forced IE');forcedTests++}IE++}}
// Exhaustive insertion at up to two zero vertices, and all locally bounded strict depths in original forest.
function insert(p){let A=[];for(let q=-1;q<p.length;q++){let C=p.map((x,i)=>x===q?i:-1).filter(x=>x>=0);for(let m=1;m<1<<C.length;m++){let P=p.slice(),v=p.length;P.push(q);C.forEach((i,j)=>{if(m>>j&1)P[i]=v});A.push(P)}}return A}
function feasible(p,w){shapes++;let D=data(p,w),n=p.length,bd=D.I.map(x=>p.reduce((m,q,i)=>m|((!(x>>i&1)&&(q<0||x>>q&1))?1<<i:0),0)),index=new Map(D.I.map((x,i)=>[x,i])),J=D.holes.map(x=>D.counts.get(x)-1),S=J.reduce((m,k,i)=>m|(k?1<<i:0),0);for(let i=0;i<D.I.length;i++)if((D.counts.get(D.I[i])===1)!==!(bd[i]&S))return false;let j=Array(n).fill(0);function dfs(i,total){if(i===n){assignments++;let scale=1n<<BigInt(total);for(let A of D.G.values()){let a=0n;for(let x of A){let B=bd[index.get(x)],k=j.reduce((s,v,i)=>s+v*(B>>i&1),0);a+=1n<<BigInt(total-k)}if(a!==scale)return false}return true}for(let k=J[i]?1:0;k<=J[i];k++){j[i]=k;if(dfs(i+1,total+k))return true}return false}return dfs(0,0)}
function admissible(p,r,H,E){for(let i=r;i<p.length;i++){let C=[];for(let v=0;v<r;v++){let a=p[v],ok=true;while(a>=0&&a!==i){if(a<r){ok=false;break}a=p[a]}if(ok&&a===i)C.push(v)}if(C.length===1){if(!H.includes(C[0]))return false}else{if(C.length<2||C.some(v=>!E.includes(v)))return false}}return true}
for(let t=0;t<110;t++){let r=1+rnd(3),p=Array.from({length:r},(_,i)=>rnd(i+1)-1),w=p.map(()=>1+rnd(5)),D=data(p,w),P=p.map((_,i)=>i).filter(i=>D.counts.get(D.paths[i])>1),H=p.map((_,i)=>i).filter(i=>D.counts.get(D.holes[i])>1),E=[...new Set([...P,...H])],A=[p],min=-1,rm=-1;for(let z=0;z<=2;z++){let found=false,restrict=false;for(let q of A){let ok=feasible(q,[...w,...Array(z).fill(0)]);if(ok){valid++;found=true;if(admissible(q,r,H,E))restrict=true}}if(found&&min<0)min=z;if(restrict&&rm<0)rm=z;if(min>=0&&rm>=0)break;A=A.flatMap(insert)}if(min!==rm)throw Error('minimal lift mismatch '+p+' '+w+' '+min+' '+rm);shapeFixtures++}
return{fixtures,pairs,counts,closed,IE,forcedTests,shapeFixtures,shapes,assignments,valid}})());
```



## 49. Universal finite polynomial atlas and unbounded real-primitive topology decision (31 December 2026)

**Cross-lane synthesis / overlap audit at `60a886c160d0bff346e7878b2a4671f096a09dd0`.** All 20 project records checked (19 ordinary, one Work; zero supported sends). Reviewed THEORY.md, both topical indexes, this packet §§24,37–49 (through existing §48), canonical asymptotic proof §§17.130–145, state/feasibility §§28–29, weighted normal form, and gate-count theory. Section 37 verifies supplied integral reciprocal depths by numerical moment identities; §48 searches unknown zero topology and depths with a supplied additional zero budget; state §29 provides exact reciprocal price for known effective rational constants. The new result removes the depth and zero-budget parameters in the **relaxed positive-real grammar**, by constructing the complete simultaneous polynomial coefficient system on a rank-bounded variable list. It also gives an exact reciprocal decision for finite real solution sets and an explicit positive-dimensional example. Effective real closed field feasibility and algebraic sampling are standard, see [Basu, Algorithms in Real Algebraic Geometry, survey](https://arxiv.org/abs/1409.1534); the rank-bounded conversion of all forest coefficients to this input is the derived theorem. No numerical target work, and no assumption that arbitrary positive-dimensional rational feasibility follows from real feasibility.

### Exact polynomial atlas, not independent coefficient bounds

Fix P, its strictly positive weights and the ACTUAL collision span V of rank d. For each admissible candidate collapsed hierarchy from §48, let F be the positive skeleton plus its q<=2d canonical branching zeros. In the arbitrary positive-real primitive model we may collapse all duplicate/unary zero chains by simple scalar addition, without a reciprocal-depth constraint. The actual collision space of F is V direct sum Q^q, rank D=d+q<=3d. Every nonexceptional positive primitive is 1 and every exceptional primitive b_i is in (0,1), by §43 (the coefficient argument there holds for arbitrary strictly positive real constants). Let S be the list of exceptional positive vertices and branching nodes, s<=4d. Introduce one independent real variable b_i for each i in S. Initially do NOT assign values or choose denominators.

The local boundary of an ideal x consists of its unselected vertices whose parent is selected (virtual parent selected). Its formal raw coefficient is a squarefree monomial

    M(x) = product_(i in S intersect boundary(x)) b_i.

Let K contain S and all their nonvirtual original parents, so |K|<=2s<=8d. Given x restricted to K and any valid known move z, M(x+z) is determined; no other coordinate of x participates. Use the §24 pivot-conditioned list of at most 2^D−1 possible moves D_a for each pivot assignment a. Enumerate a, all assignments t to K, and every subset A of D_a. Determine whether there exists an ideal with exactly that move set and these assigned bits: jointly forced-bit counts N_T for T subset D_a plus superset Möbius inversion give precisely

    E_A = sum_(T superset A) (-1)^|T minus A| N_T.

Discard inconsistent assignments and E_A=0. For every surviving state form the actual polynomial

    P_(a,t,A)(b) = M(t) + sum_(z in A) M(t+z),                  (1)

where notation M(t+z) means use only the boundary bits on K. This polynomial is EXACTLY the collected coefficient of the complete fiber of every ideal with that state. Indeed the pivot projection is injective on the relation space, and the valid moves enumerate every other fiber member once. Every occupied fiber appears in at least one surviving state. Consequently a primitive assignment produces a whole-unit polynomial if and only if it satisfies the single simultaneous system

    P_(a,t,A)(b)=1 for every surviving state,   0<b_i<1.          (2)

There is no independent relaxation of the equations and no hidden exponential variable per occupied exponent. All polynomials have nonnegative integral coefficients, multiaffine monomials in s variables, degree<=s, and total coefficient mass<=2^D. Equal polynomials may be deduplicated; row reduction on the augmented coefficient vectors in the squarefree monomial basis removes redundant linear equations among monomial values and can certify inconsistency even before the nonlinear decision. Retain the nonlinear monomial equalities implicit in the b_i variables: an arbitrary solution of the row-reduced linear system over freely independent monomial variables is NOT sufficient.

Construction takes at most 2^D 2^(8d) 2^(2^D−1) poly(r,L) arithmetic/bit work up to the Möbius transform factor, using the exact forest counting routine. For fixed d there are only finitely many possible distinct systems (2) even when r, shifts and weight bit lengths are unbounded: the variable count, monomial catalogue and bounded integral coefficient vectors all depend only on d. This is an effective universal polynomial atlas by rank, not a catalogue of actual numerical support positions.

### Unbounded real-primitive decision and the precise rational boundary

Enumerate the rank-bounded laminar families of §48 (after its singleton-preorder feasibility test), form (2), and decide its semialgebraic feasibility over the real closed field by exact quantifier elimination or algebraic sampling. Because the entire resulting polynomial input size and coefficients are bounded by a computable function of d, this is f(d) poly(r,L) bit time, with no need for a zero budget Z. A nonempty system supplies an exact real algebraic sample point, giving a valid original forest directly: no unary duplicate zeros are needed in the relaxed grammar. Minimize the number q of canonical clusters among feasible families to find the minimum zero-vertex count; every other original realization collapses to one of these q-branch forms. This result applies to arbitrary positive real primitives, not ones or a reciprocal-radix-restricted menu.

For a fixed radix B, if for **each** candidate topology the feasible set of (2) is finite (zero-dimensional after inequalities, or empty), exact real algebraic sampling enumerates every isolated feasible point. Test whether each coordinate is rational and positive in Z[1/B] (reduce its denominator and repeatedly divide gcd with B until 1 or a coprime remainder). For these points state §29 computes the exact minimum reciprocal node cost by radix digit mass; choose the least among all feasible points and topologies. This gives a complete unbounded reciprocal decision in the finite-solution stratum. Some positive-dimensional systems can be solved by explicit arithmetic parametrizations, but a real algebraic sample alone does not establish a rational, let alone radix-localized, point. Accordingly the general unbounded restricted-menu decision remains open here; the bounded-budget algorithm §48 remains valid for every instance. No arbitrary Diophantine decidability assertion is made.

### Smallest nontrivial positive-dimensional system: exact all-radix price

For two equal-weight positive roots, rank1, the only possible nontrivial hierarchy joins them under a zero root (otherwise the unit whole profile would factor without resolving the collision). Its collapsed variables u,v,z satisfy

    u+v=1,     z+uv=1,     0<u,v,z<1.

The complete solution set is u=t, v=1−t, z=1−t(1−t), 0<t<1. Thus real feasible does not mean finite even at rank one. For reciprocal radix B and t in Z[1/B], let D_t>=1 be its minimum base-B fractional depth; write t=a/B^D_t with 1<=a<B^D_t, B not dividing a. The exact digit-mass identity

    m_B(t)+m_B(1−t)=1+(B−1)D_t

follows from the base-B complement addition: the lowest nonzero fractional digits add to B, every higher fractional pair to B−1, and the carry finishes at one. The remaining node price m_B(1−t(1−t)) is at least one. For D_t>=2 the full price is therefore >=2B. At D_t=1, the choice a=1 gives price exactly 2B (the root constant numerator B^2−B+1 has digit mass B). So a minimum always occurs at D_t=1 and the exact unrestricted reciprocal node budget for the equal pair is

    K_B = B + min_(1<=a<B) s_B(B^2−a(B−a)),                    (3)

where s_B is the ordinary digit sum. There are K_B−2 zero vertices at the optimum (two positive shifts). For example K_2=4, K_3=6, K_4=7; in base four the midpoint t=1/2 makes the zero-root constant 3/4 with digit mass three. This proves the exact unbounded price of this fixed positive skeleton for every radix, not an intrinsic complexity formula for an integer. It is an example of handling a positive-dimensional atlas by arithmetic analysis instead of claiming real feasibility is sufficient.

**Independent exact controls.** 2,440 retained forest fixtures with positive subtree mass gave 38,485 actual collected groups and 63,181 raw ideal state evaluations; the polynomial atlas reconstructed every complete fiber polynomial from pivot moves and boundary bits. The independent complete forced-bit/Möbius DP reproduced the set of fiber equations on 350 rank<=2 fixtures (1,219 nonempty DP states), and 2,440 randomly supplied rational-depth assignments matched direct raw coefficient evaluation. Separately 11,011 reduced reciprocal parameter values at depths one through three in radices 2–14 matched the analytic lower bound (3), including the composite-radix improvement. These are exact controls for the reduction and the pair price; a general real closed field decision implementation was not benchmarked, since its use follows from the standard theorem.

```javascript
console.log((()=>{let seed=80249;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function data(p,w){let n=p.length,F=(1<<n)-1,I=[],G=new Map(),paths=p.map((_,i)=>{let m=0;while(i>=0){m|=1<<i;i=p[i]}return m}),holes=p.map((_,i)=>F^paths.reduce((m,x,j)=>m|((x>>i&1)?1<<j:0),0));for(let x=0;x<=F;x++)if(p.every((a,i)=>a<0||!(x>>i&1)||(x>>a&1))){I.push(x);let a=w.reduce((s,v,i)=>s+v*(x>>i&1),0);if(!G.has(a))G.set(a,[]);G.get(a).push(x)}if(holes.some(x=>w.reduce((s,v,i)=>s+((x>>i&1)?0:v),0)===0))return null;let count=new Map(),rows=[],moves=new Map();for(let A of G.values()){for(let x of A)count.set(x,A.length);for(let x of A.slice(1))rows.push(p.map((_,i)=>(x>>i&1)-(A[0]>>i&1)));for(let x of A)for(let y of A)if(x!==y){let z=p.map((_,i)=>(y>>i&1)-(x>>i&1));moves.set(z.join(','),z)}}let R=[],P=[];for(let v of rows){v=v.slice();for(let k=0;k<R.length;k++){let q=P[k];if(v[q]){let a=v[q],b=R[k][q];v=v.map((c,i)=>b*c-a*R[k][i]);if(v.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');let g=v.reduce(gcd,0);if(g)v=v.map(x=>x/g)}}let q=v.findIndex(x=>x);if(q>=0){P.push(q);R.push(v)}}return{I,G,count,holes,P,moves:[...moves.values()]}}
function cnt(p,on,off){if(on&off)return 0;let ch=p.map((_,i)=>p.map((a,j)=>a===i?j:-1).filter(x=>x>=0));function rec(v){let C=1,req=!!(on>>v&1);for(let j of ch[v]){let [a,b]=rec(j);C*=a;req=req||b}return[(off>>v&1?0:C)+(req?0:1),req]}return p.reduce((a,q,i)=>q<0?a*rec(i)[0]:a,1)}
function sig(A){return A.slice().sort((a,b)=>a-b).join(',')}
let fixtures=0,groups=0,patterns=0,exactDP=0,dpPatterns=0,evals=0,radix=0,radixChecks=0;for(let t=0;t<4200;t++){let n=2+rnd(8),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),w=p.map(()=>rnd(6)?1+rnd(15):0),D=data(p,w);if(!D)continue;let S=p.map((_,i)=>i).filter(i=>D.count.get(D.holes[i])>1),K=[...new Set(S.flatMap(i=>p[i]<0?[i]:[i,p[i]]))],Kmask=K.reduce((m,i)=>m|1<<i,0),piv=D.P,actual=new Set(),map=new Map(),atlas=new Set();function mask(x){return S.reduce((m,i,j)=>m|((!(x>>i&1)&&(p[i]<0||x>>p[i]&1))?1<<j:0),0)}
for(let A of D.G.values()){let a=sig(A.map(mask));actual.add(a);for(let x of A)map.set(x,A)}
let plans=[];for(let b=0;b<1<<piv.length;b++){let yes=0,no=0;piv.forEach((i,j)=>{if(b>>j&1)yes|=1<<i;else no|=1<<i});let moves=[];for(let z of D.moves){let a=yes,c=no;for(let i=0;i<n;i++){if(z[i]<0)a|=1<<i;if(z[i]>0)c|=1<<i}if(a&c)continue;for(let i=0;i<n;i++){let q=p[i];if(q<0)continue;if(z[q]<0&&z[i]===0)c|=1<<i;else if(z[i]>0&&z[q]===0)a|=1<<q;else if(z[i]>0&&z[q]<0){a|=1<<i;c|=1<<i}}if(a&c)continue;moves.push({a,c,z})}plans.push({yes,no,moves})}
function maskAt(x,z){let m=0;for(let j=0;j<S.length;j++){let i=S[j],q=p[i],v=(x>>i&1)+(z?z[i]:0),a=q<0?1:(x>>q&1)+(z?z[q]:0);if(!v&&a)m|=1<<j}return m}
for(let x of D.I){let b=piv.reduce((m,i,j)=>m|((x>>i&1)<<j),0),M=plans[b].moves.filter(({a,c})=>(x&a)===a&&!(x&c));let a=sig([maskAt(x&Kmask),...M.map(v=>maskAt(x&Kmask,v.z))]);if(a!==sig(map.get(x).map(mask)))throw Error('polynomial atlas');atlas.add(a);patterns++}
if(atlas.size!==actual.size||[...atlas].some(x=>!actual.has(x)))throw Error('atlas set');let j=S.map(()=>1+rnd(3)),scale=1n<<BigInt(j.reduce((a,b)=>a+b,0));function val(a){return a.split(',').reduce((s,x)=>{let k=j.reduce((q,v,i)=>q+v*(Number(x)>>i&1),0);return s+(scale>>BigInt(k))},0n)}if([...atlas].every(a=>val(a)===scale)!==[...D.G.values()].every(A=>val(sig(A.map(mask)))===scale))throw Error('evaluation');evals++;
if(piv.length<=2&&exactDP<350){let B=new Set();for(let plan of plans)for(let k=0;k<1<<K.length;k++){let on=plan.yes,off=plan.no;K.forEach((i,j)=>{if(k>>j&1)on|=1<<i;else off|=1<<i});if(on&off)continue;let M=plan.moves.filter(v=>!((on|v.a)&(off|v.c))),T=Array(1<<M.length).fill(0);for(let l=0;l<T.length;l++){let a=on,c=off;M.forEach((v,j)=>{if(l>>j&1){a|=v.a;c|=v.c}});T[l]=cnt(p,a,c)}for(let j=0;j<M.length;j++)for(let l=0;l<T.length;l++)if(!(l>>j&1))T[l]-=T[l|1<<j];for(let l=0;l<T.length;l++)if(T[l]){if(T[l]<0)throw Error('negative');B.add(sig([maskAt(on&Kmask),...M.filter((_,j)=>l>>j&1).map(v=>maskAt(on&Kmask,v.z))]));dpPatterns++}}if(B.size!==actual.size||[...B].some(x=>!actual.has(x)))throw Error('DP polynomial set');exactDP++}groups+=D.G.size;fixtures++}
function mass(n,b){let s=0;while(n){s+=n%b;n=Math.floor(n/b)}return s}for(let b=2;b<=14;b++){let opt=Infinity;for(let a=1;a<b;a++)opt=Math.min(opt,b+mass(b*b-a*(b-a),b));for(let D=1;D<=3;D++){let q=b**D;for(let a=1;a<q;a++){if(a%b===0)continue;let s=mass(a,b)+mass(q-a,b)+mass(q*q-a*(q-a),b);if(s<opt)throw Error('pair optimum');radixChecks++}}radix++}
return{fixtures,groups,patterns,exactDP,dpPatterns,evals,radix,radixChecks}})());
```



## 50. Sharp active-coordinate core bound, exact branch decomposition and rank-one classification (31 December 2026)

**Bounds synthesis / overlap audit at `215710a28d21afb1c111cd56a26db3e69793399e`.** Checked THEORY.md, both topical indexes, this packet §§37–49, canonical asymptotic proof §§17.130–145,159,168, fixed-defect-rank-shells, digit/shell map, weighted normal form and state/feasibility §§28–29. Section 40 already gives local Newton homothety and r_local=d_local+t for an exposed fractional branch, §§43–44 sparsify exceptional primitives, §46 identifies root bundles in a promised unit quotient, and §§48–49 solve unknown topology using rank-bounded branching location lists. **Strict synthesis:** the homothety plus recursive *unit* factor decomposition bounds the entire positive coordinate support of the actual relation space, not just exceptional constants or maximal fiber pivot bits. It identifies all exposed branching components from V before any primitive search, gives an exact rank-one classification with the all-radix price of §49, and reduces bounded reciprocal feasibility to a forest with O(d+Z) nodes. Newton polytope product and homothety background was checked in §40 and canonical §17.159, including [Gao–Lauder](https://arxiv.org/abs/math/0012099). No target solving or unrestricted intrinsic lower-bound claim.

### Recursive unit factor decomposition and its actual rank bookkeeping

Take a whole-unit normalized forest with strictly positive rational primitives (in particular reciprocal-B primitives), nonnegative shifts, and every original descendant subtree containing a positive vertex. Let P be its positive skeleton, V its ACTUAL equal-weight collision span of rank d. At a product of root subtrees whose collected product is unit, all factors are monic rational polynomials. Gauss's lemma makes each factor integral; positivity and leading coefficients one make each occupied coefficient one. No two distinct tuples of occupied local positions can collide in the product. Consequently the actual positive-skeleton collision span splits as the direct sum of the actual local spans on these root subtrees. The same holds for a product after recursively removing a positive root: its root constant is unit, and the shifted child product is unit. All positive-coordinate collisions below such a root keep that root coordinate fixed, since empty versus nonempty cannot collide at strictly positive shifts.

Follow every exposed zero-shift unary chain until its terminal vertex. If it ends at a positive vertex, the sum forming its constant is one (the child product is shifted strictly positively), so replace the chain plus terminal primitive by a single unit positive root and continue with the unit child product. If it ends at a branching zero, STOP recursion inside that component: call the entire resulting unit component (including its exposed zero chain and all positive descendants) a **stopped branch**. Necessarily it has at least two nonconstant child factors in the almost-unit product described in §40. All other positive vertices encountered before stopping are ordinary unit vertices: their coordinate in every actual collision relation is zero. Thus, if C_i denote the disjoint positive vertex sets of the stopped branches and V_i their actual local relation spaces,

    V = direct sum_i V_i   (embedded on disjoint coordinates),
    d = sum_i d_i,        d_i=dim V_i.                           (1)

This uses actual collision spaces and the no-cross-position conclusion, not just a decomposition of syntactic trees.

### Every coordinate of a stopped branch is active; sharp 2d core

For a given stopped branch, its children give the normalized almost-unit product H with gamma in (0,1) rational at zero and all other occupied coefficients one. Apply §40 / canonical §17.159 to the local quotient by V_i. The reciprocal-radix hypothesis of that valuation theorem is satisfied for arbitrary rational primitives by choosing a common base whose prime divisors include all denominators. Write k_i>=2 for the child count, t_i>=1 for the common dimension of their homothetic Newton polytopes, and a_j for the restricted kernel ranks. In particular the images of the coordinate spaces of EVERY child span the same t_i-dimensional space. For each positive coordinate v in one child, its image lies in the image span of any other child. Choose a rational linear combination of those other coordinates with that image. Subtracting gives a vector of V_i whose v-coordinate is one. Hence EVERY positive vertex of a stopped branch belongs to the coordinate support of V_i; no vertex can be inert.

Using §40's exact reserve,

    r_i = d_i+t_i,   d_i=(k_i−1)t_i+sum_j a_j,   t_i<=d_i.

Let A={v:some z in V has z_v nonzero} be the support of a rational basis of V. Combining with (1) proves the sharp conclusion

    A = disjoint union_i C_i,      |A| = sum_i(d_i+t_i) <= 2d.   (2)

In particular A is descendant-closed in P: a stopped branch contains ALL positive descendants of its roots. Every stopped branch's minimal active roots are siblings in P, at least two, attached to either one ordinary parent or the virtual parent. If a supplied actual span has |A|>2d, any active vertex with an inactive descendant, or a single isolated minimal active root where no branching sibling group can occur, the reciprocal/rational whole-unit profile is impossible, independently of any denominator depths or zero budget. This is a necessary rational-primitive statement; it is not asserted for arbitrary positive real primitives in §49, where denominator homothety need not hold.

Recover the exact branch components by constructing the parent-edge plus RREF-support graph on A only. Edges cannot cross stopped branches by (1) and ordinary vertices having been removed. Within a stopped branch, a disconnected graph would split the local quotient into independent parts across its positive root subtrees. Its top nontrivial zero frontier joins all those roots, so the whole-unit rectangular rigidity of §45 (or exact root-bundle recovery §46) forbids the split. Thus the connected components are EXACTLY the C_i, with no coefficient oracle. The count d_i is computed as the rank of the restriction of V to that component. This yields additional exact rejection criteria: each component must have at least two minimal positive roots sharing the SAME original positive parent or virtual parent, and size<=2d_i.

The bound (2) is attained by separated equal-weight root pairs, independently for arbitrary d. Moreover if d_i>=2, equality r_i=2d_i cannot occur: t_i=d_i>=2 would require k_i=2 and all a_j=0, excluded by §40. If t_i>=2, §§41–42 give deficit d_i−t_i>=2 (for two factors internal rank reserve at least two; for >=3 factors already d_i>=2t_i). For t_i=1 the deficit equals d_i−1. Hence

    2d−|A| = sum_i(d_i−t_i)
      >= # stopped branches of rank >=2.

Equality |A|=2d holds exactly when all stopped branches have rank one. At |A|=2d−1 there is precisely one rank-two, three-positive-vertex stopped branch and all others have rank one; the t>=2 cases cannot contribute deficit one. This is a near-maximal-active-core classification, not a raw high-multiplicity rank bound.

### Complete rank-one reciprocal classification and exact cost

For actual positive rank d=1, the sole stopped branch has k=2,t=1,r=2 with one positive vertex per child. They must be distinct sibling LEAVES of P, with equal shift (the only collision between positive subset sums on two coordinates is the swap). Conversely if V is precisely span(e_u−e_v) for equal-weight sibling leaves u,v, use the pair profile of §49 as their joint zero-root component, leaving every other positive primitive unit. Actual quotient fibers elsewhere either are singleton or swap the two leaves with the exterior fixed; hence all coefficients are one. Thus a supplied rank-one skeleton has a reciprocal realization if and only if its active coordinates are two such leaves and the actual relation is their swap.

For any radix B>=2 the exact minimum number of original nodes is then

    r−2 + K_B,
    K_B = B + min_(1<=a<B) s_B(B^2−a(B−a))                    (3)

by §49. All extra zero vertices are confined to that pair (minimum K_B−2), and unit unary chains outside it only increase the node count. In particular a rank-one long signed relation on three or more coordinates can NEVER be whole-unit, even with unlimited zero vertices, and an equal-shift swap with one nonleaf active vertex also cannot: e.g. two equal roots of weight 1, one with a child of weight 10, have rank-one support on the two roots but violate descendant closure. For global rank d and |A|=2d, the exact minimum number of extra zeros is d(K_B−2), as the pair blocks have independent actual quotient fibers. The formula describes normalized tree costs with supplied positive skeleton, not integer complexity of an unrestricted value.

### Reduce reciprocal feasibility to the active core, with single-exponential-square parameter bound

For an arbitrary supplied actual V, test the necessary support and component conditions above. If they pass, form the independent subproblems on the positive forests induced by each C_i, with the local shifts and restricted actual relation space. There is a global reciprocal unit realization iff every local subproblem has one, with costs additive after charging one primitive per ordinary positive vertex. Necessity was proved by stopping the decomposition. For sufficiency, attach a local realization over its sibling root group at the known ordinary parent, and make all other vertices unit positive roots. For any fixed outside ideal, a component is either activated (its parent included, or virtual) or absent. Actual V is zero outside A and splits over the components by the RREF-support construction; thus two global ideals are in one actual fiber iff they agree outside A and agree in local quotient positions in all activated blocks. Each such fiber's coefficient is a product of its local unit sums. No extra collision is silently assumed away. This also proves additive minimum extra zero budgets, and applies whether or not all components can be realized.

The core has at most 2d positive vertices TOTAL. With zero budget Z, enumerate all original zero insertions above nonempty subsets of siblings in these local forests up to Z times (including virtual sibling groups). Every possible original local topology with positive-descendant mass arises by such insertions (remove zeros promoting children, then reverse). The core candidate has <=2d+Z original nodes. The entire bounded reciprocal feasibility problem can now be solved by **direct** local enumeration, instead of the double-exponential-in-rank move-subset verifier of §48:
- enumerate zero insertion shapes using <=(2d+Z) 2^(2d+Z) possibilities per step;
- all primitive depths are bounded by L=floor((2^(d+Z)−1)/(B−1)) from §37/39; enumerate <=(L+1)^(2d+Z) assignments;
- enumerate <=2^(2d+Z) raw ideal labels, combine their scalar exponent positions exactly, and normalize each short list of reciprocal exponents by sparse radix carries. No expansion of huge exponents as actual powers is needed.

The resulting bit-time bound is

    2^O((d+Z)^2) poly(r, binary input length, log B),

with direct constraints (and smaller local budgets) available for practical variants. Ordinary unit chains do not need to be enumerated; they cannot improve the minimum zero count. This strengthens the f(d+Z) existence result in §48 with an explicit quadratic-exponential parameter dependence, after the support test. The weight input is still required to give the ACTUAL relation span.

One can even eliminate the huge SHIFT magnitudes in each local core for this feasibility problem. For n<=2d local positive coordinates, enumerate the signed differences of every pair of local ideals. Preserve every sign of w dot z by rational linear constraints z dot w' >=1 or <=−1 for nonzero signs and equality for zero, also w'_i>=1. Original integer weights are feasible (or scale an original positive rational instance). Minimizing sum w'_i gives an attained bounded optimal face, containing a vertex with n independent active equations. Cramer's rule with entries in {-1,0,1} and right sides 0 or 1, followed by clearing the common determinant, supplies positive integral shifts <=n^(n/2) by Hadamard's inequality. They preserve the full local fiber partition and even its order of occupied positions. Enumerating active constraints is an effective function only of n. This yields an FPT reduction to a bounded-size, bounded-bit local structural instance (not a claim of polynomial-time kernelization in the formal complexity-theory sense). Restore the originally supplied shifts for any verified construction. If the original shifts are real but exactly specified with computable signs, feasibility of the same constraints follows by scaling the positive minimal nonzero margin; the reduction still concerns the supplied combinatorial relations, not equality testing arbitrary real oracles.

**Exact independent controls.** Generated 2,295 whole-unit rational-primitive forest fixtures by products with separated positive shift scales, unit-root wrapping, rank-one equal-root pairs, and rank-two three-root/chain-plus-root units. Across 227,351 original raw ideals and 44,171 positive quotient classes, the total actual positive rank was 5,904; all 9,466 active-coordinate instances matched the stopped-branch vertex sets and their graph recovered precisely 3,562 independent stopped components. The sharp |A|=2d case occurred 474 times at nonzero rank; all 358 rank-one fixtures matched the equal-sibling-leaf condition. Exact raw coefficient sums and fraction-free rank tests were independent of the structural decomposition algorithm. Controls concern the stated rational grammar, not fixed target verification.

```javascript
console.log((()=>{let seed=75531;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function basis(rows,n){let R=[],P=[];for(let v of rows){v=v.slice();for(let k=0;k<R.length;k++){let q=P[k];if(v[q]){let a=v[q],b=R[k][q];v=v.map((x,i)=>b*x-a*R[k][i]);if(v.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');let g=v.reduce(gcd,0);if(g)v=v.map(x=>x/g)}}let q=v.findIndex(x=>x);if(q>=0){R.push(v);P.push(q)}}for(let j=R.length-1;j>=0;j--)for(let a=0;a<j;a++){let q=P[j];if(R[a][q]){let s=R[a][q],b=R[j][q];R[a]=R[a].map((v,i)=>b*v-s*R[j][i]);if(R[a].some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');let d=R[a].reduce(gcd,0);if(d)R[a]=R[a].map(v=>v/d)}}return R}
function unit(type){if(type===0)return {p:[-1],w:[1],b:[[1,1]],g:[-1]};if(type===1)return{p:[-1,0,0],w:[0,1,1],b:[[7,9],[1,3],[2,3]],g:[-1,0,0]};if(type===2)return{p:[-1,0,1,1,0],w:[0,0,1,1,1],b:[[20,27],[2,3],[1,3],[1,3],[1,3]],g:[-1,-1,0,0,0]};return{p:[-1,0,1,0],w:[0,1,1,1],b:[[13,27],[7,9],[1,3],[2,3]],g:[-1,0,0,0]}}
function product(A,B){let n=A.p.length,scale=A.w.reduce((s,x)=>s+x,0)+1,offset=1+Math.max(...A.g,-1);return{p:[...A.p,...B.p.map(x=>x<0?-1:x+n)],w:[...A.w,...B.w.map(x=>x*scale)],b:[...A.b,...B.b],g:[...A.g,...B.g.map(x=>x<0?-1:x+offset)]}}
function wrap(A){return{p:[-1,...A.p.map(x=>x<0?0:x+1)],w:[1,...A.w],b:[[1,1],...A.b],g:[-1,...A.g]}}
function check(F){let{p,w,b,g}=F,n=p.length;if(n>14)return;let pos=w.map((a,i)=>a>0?i:-1).filter(i=>i>=0),r=pos.length,pp=pos.map(i=>{let q=p[i];while(q>=0&&!w[q])q=p[q];return pos.indexOf(q)}),ppG=pos.map(i=>g[i]),raw=new Map(),num=b.map(x=>BigInt(x[0])),den=b.map(x=>BigInt(x[1])),scale=den.reduce((a,b)=>a*b,1n);for(let m=0;m<1<<n;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1))){let c=scale;for(let i=0;i<n;i++)if(!(m>>i&1)&&(p[i]<0||m>>p[i]&1))c=c/den[i]*num[i];let v=w.reduce((s,a,i)=>s+a*(m>>i&1),0);raw.set(v,(raw.get(v)||0n)+c);rawIdeals++}if([...raw.values()].some(x=>x!==scale))throw Error('constructed not unit');let H=new Map(),rows=[];for(let m=0;m<1<<r;m++)if(pp.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1))){let a=pos.reduce((s,v,i)=>s+w[v]*(m>>i&1),0);if(!H.has(a))H.set(a,[]);H.get(a).push(m)}for(let A of H.values())for(let m of A.slice(1))rows.push(pos.map((_,i)=>(m>>i&1)-(A[0]>>i&1)));let R=basis(rows,r),d=R.length,active=pos.map((_,i)=>R.some(v=>v[i]!==0));if(active.some((v,i)=>v!==(ppG[i]>=0)))throw Error('active mismatch');let s=active.filter(Boolean).length;if(s>2*d)throw Error('support');let C=pos.map((_,i)=>i);function root(i){while(C[i]!==i)i=C[i];return i}function join(i,j){C[root(i)]=root(j)}for(let i=0;i<r;i++)if(pp[i]>=0&&active[pp[i]]){if(!active[i])throw Error('descendant');join(i,pp[i])}for(let v of R){let q=v.findIndex(a=>a);for(let i=0;i<r;i++)if(v[i])join(q,i)}for(let i=0;i<r;i++)for(let j=0;j<r;j++)if(active[i]&&active[j]&&((root(i)===root(j))!==(ppG[i]===ppG[j])))throw Error('component');let G=new Map();active.forEach((v,i)=>{if(v){let k=root(i);if(!G.has(k))G.set(k,[]);G.get(k).push(i)}});let sum=0;for(let A of G.values()){let dr=basis(R.map(v=>A.map(i=>v[i])),A.length).length,roots=A.filter(i=>pp[i]<0||!A.includes(pp[i]));if(A.length>2*dr||roots.length<2||new Set(roots.map(i=>pp[i])).size!==1)throw Error('local');sum+=dr;components++}if(sum!==d)throw Error('rank sum');if(s===2*d&&d)sharp++;if(d===1){let x=active.flatMap((v,i)=>v?[i]:[]);if(x.length!==2||pp[x[0]]!==pp[x[1]]||pp.some(i=>x.includes(i))||w[pos[x[0]]]!==w[pos[x[1]]])throw Error('rank1');rank1++}fixtures++;classes+=H.size;totalRank+=d;activeCount+=s}
let fixtures=0,rawIdeals=0,classes=0,totalRank=0,activeCount=0,components=0,sharp=0,rank1=0;for(let t=0;t<2500;t++){let F=unit(rnd(4));for(let j=0;j<rnd(4);j++){F=product(F,unit(rnd(4)));if(rnd(2))F=wrap(F)}check(F)}return{fixtures,rawIdeals,classes,totalRank,activeCount,components,sharp,rank1}})());
```



## 51. Complete rank-two rational branch classification and unbounded reciprocal prices (31 December 2026)

**Literature synthesis / overlap audit at `bb5bce0b296c7aec34c9c1f4532476ad16b45157`.** Checked THEORY.md, both topical indexes, this packet §§20–25,37–50, canonical asymptotic proof §§17.130–145,159,168, state/feasibility §§28–29, sparse-digit-chambers-and-cube-rigidity, and the separately indexed rank-two-at-even-roots-and-the-price-of-halving (its two-bit Fourier rank is a different object). Prior rank-two separated RAW unit-token carry classifications are not the current collected positive-skeleton rank. Section 40 forces a rank-two exposed branch into dimension one, §49 prices the reciprocal equal pair, and §50 gives exact active-component decomposition. **Strict extension:** classify all rank-two rational stopped branches, solve their complete coefficient systems, and obtain all-radix bounded-depth exact optimization with no supplied zero budget; base-three prices are closed explicitly. [Altman, Representing Numbers of Bounded Defect](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna](https://arxiv.org/abs/2111.00671) supply the low-defect expression and stable complexity context. They do not claim the present supplied-skeleton primitive-menu classification; this distinction matters because unrestricted direct support may be cheaper. No fixed numerical target solving.

### Exactly three possible rank-two stopped cores

Work in the rational normalized whole-unit grammar of §50. A stopped branch of ACTUAL positive rank2 must have t=1 and r=3 by §40 (dimension >=2 requires rank>=4). It has at least two positive skeleton roots, so the only forests are a three-vertex antichain or a two-vertex chain plus an isolated root. Classify the equal-weight relations explicitly:

- Three positive antichain weights sorted a<=b<=c: an equal-weight pair of distinct subsets, after removing common coordinates, is either equality of singleton weights or one singleton equal to the sum of the two other weights. Two independent relations require either (a,a,a) or (a,a,2a). In particular a single pair of equal LARGE weights and a smaller positive singleton cannot produce a second relation.
- Chain root of weight u, its child of weight v, and isolated root of weight w: the only possible repeated positions between nonempty distinct ideals in the list u,u+v,w,u+w,u+v+w are u=w, u+v=w, or v=w. Two independent such relations are possible only for u=v=w. This indeed has actual rank2.

Now use the canonical collapsed hierarchy: a stopped root-frontier cluster contains all its skeleton roots, with at most one nested proper two-element cluster when there are three roots. Each effective positive primitive is its top-hole coefficient; every one is subunit in these three cores. The following are **complete** coefficient equations, with variables denoting collapsed primitive constants, not necessarily individual reciprocal nodes.

**Type C: equal-weight chain plus root.** Let p be the chain child's primitive, q the isolated root's primitive, and r the chain root primitive. The only branching zero has primitive z. The two interior unit-coefficient equations and constant equation give exactly

    p+q=1,
    r=1−pq,
    z=1−qr.

Thus free 0<p<1, q=1−p. All four primitives are positive and <1, every occupied coefficient is one, and the support is 1+X^a+X^(2a)+X^(3a). There is no other nontrivial frontier on these roots.

**Type H: antichain (a,a,2a).** The unit coefficient at degree3a says the two light-root primitives p,q satisfy p+q=1. Without a nested pair, or with the two light roots as the nested pair, the degree-a coefficient would be r(p+q)=r<1, where r is the heavy-root primitive. Hence the proper nested pair must join the heavy root with one light root (choose p to be that inside light root and q the outside one). The degree-2a coefficient forces r=1−pq. Writing the inner primitive beta and outer primitive gamma, the degree-a and constant equations give

    p+q=1,
    r=1−pq,
    beta=pq,
    gamma=1−q+q^2 r.

All are strictly positive and <1 for free 0<p<1. Substitution verifies every coefficient of the five-term progression 1+X^a+X^(2a)+X^(3a)+X^(4a).

**Type E: equal three-root antichain.** The degree-2a unit coefficient says p+q+r=1 for the three positive primitives. A single root cluster with no nested pair would give degree-a coefficient pq+pr+qr<=1/3, impossible. Thus one proper nested pair is required; name its primitives p,q, leaving r outside. The remaining unit equations uniquely yield

    p+q+r=1,
    beta=1−pq−pr−qr,
    gamma=1−r+r^2−r^3.

All five primitives are in (0,1) on the open positive simplex, and every coefficient of the four-term unit progression is one. The possible choice of nested pair is equivalent under relabelling equal roots.

This establishes necessity and sufficiency over positive rational parameters and explicitly supplies realizations over Z[1/B] for every B>=2 (use p=q=1/B,r=(B−2)/B for type E when B>=3, or p=q=1/4,r=1/2 for B=2; use p=1/B in the one-parameter types). There is no unbounded rational feasibility gap left at rank two. The formulas are for stopped cores, including their proper hierarchy; all inactive positive vertices of a global supplied skeleton remain unit as in §50.

### All-radix unbounded exact minimum via bounded parameter depth

For a positive B-localized rational x<1 let m_B(x) be its terminating radix fractional digit mass (§29). Every listed collapsed primitive is a sum of ordinary reciprocal primitives along an independent chain, so the sum of their digit masses is EXACTLY the minimum node count at those parameters. Thus optimize the following three functions over the displayed domains:

    K_C(p)=m_B(p)+m_B(q)+m_B(r)+m_B(z),
    K_H(p)=m_B(p)+m_B(q)+m_B(r)+m_B(beta)+m_B(gamma),
    K_E(p,q,r)=m_B(p)+m_B(q)+m_B(r)+m_B(beta)+m_B(gamma).

These are finite optimization problems **without an external depth budget**. If p+q=1 and D is their common minimum terminating fractional depth, §49 gives m_B(p)+m_B(q)=1+(B−1)D. More generally if p+q+r=1 and D is their maximum minimum fractional depth, the three digit masses sum to at least 1+(B−1)D: their canonical reciprocal tokens merge to one, and reversing a token of depth D requires at least D splits. All auxiliary primitives have digit mass at least one.

For type C, p=1/B gives respective digit mass sum B, B, B for (p,q), r, z: the latter two numerators are B^2−B+1 and 2B^2−2B+1 at depths two and three. Thus K_C<=3B. D>=3 costs at least 1+3(B−1)+2=3B; it cannot improve the depth-one representative. Enumerate only D<=2.

For type H, p=1/B gives costs B for p,q, B for r, B−1 for beta, and <=2B−1 for gamma. For B>=3 the numerator of gamma at depth four is B^4−2B^3+4B^2−3B+1, whose nonnegative digit expression (B−2)B^3+3B^2+(B−3)B+1 gives the bound after carries; for B=2 direct substitution gives mass3. Hence K_H<=5B−2. D>=5 costs at least 1+5(B−1)+3=5B−1. Enumerate only D<=4.

For type E when B>=3, the depth-one example above costs B for p,q,r and at most 2(B−1)+3(B−1) for beta and gamma, because their denominators divide B^2 and B^3. Thus K_E<=6B−5; D>=6 costs at least 1+6(B−1)+2=6B−3. For B=2 the example (1/4,1/4,1/2) has total cost8, whereas D>=6 costs >=9. In either case enumerate only D<=5.

These finite formulas enumerate positive numerators on the indicated B^D grids, with p+q=1 or p+q+r=1, and compare exact digit masses. The cutoffs are independent of the unknown zero-node budget and apply to every radix; no sufficiency inference from a real sample or unproved rational point decision is required. They are not asserted polynomial in log B.

### Closed ternary prices and global rank-two result

For B=3, every terminating rational x strictly between 2/3 and 1 has digit mass at least3 (first ternary digit two, positive remainder).

- Type C: r=1−pq>=3/4, hence m_3(r)>=3. D>=2 gives total cost >=5+3+1=9. At p=1/3,q=2/3, r=7/9,z=13/27 the masses sum to 3+3+3=9. Minimum9 nodes, six extra zeros.
- Type H: again m_3(r)>=3. Also gamma=1−q+q^2(1−q+q^2)>=1−q+(3/4)q^2>=2/3, with strict inequality because the two equalities require different q (1/2 and 2/3). Thus m_3(gamma)>=3 and m_3(beta)>=1. D>=2 costs at least 5+3+3+1=12. At D=1 the two choices p=1/3 or2/3 cost11 and13, respectively: the first has beta=2/9, r=7/9, gamma=55/81. Minimum11 nodes, eight extra zeros.
- Type E: beta>=2/3, equality only for p=q=r=1/3. In that case beta=2/3, gamma=20/27 and cost is 3+2+4=9. Otherwise the first three digit masses sum to >=5 (odd by the radix carry invariant, and sum3 would require three unit tokens necessarily at depth1 each); beta>2/3 forces mass>=3, and gamma mass>=1. Thus cost>=9. Minimum9 nodes, six extra zeros.

For an arbitrary supplied positive skeleton of ACTUAL rank2, §50's active-core graph must consist either of two rank-one leaf-pair components or one stopped rank-two component from C,H,E. This is also sufficient when the indicated local weight relations and original sibling-parent placement hold, because their local unit profiles combine with the ordinary unit skeleton and no accidental cross-collisions. In the ternary grammar the total minimum extra zero count is **8** for two pairs, **6** for C or E, and **8** for H. In every case the exact total primitive-node cost is the positive vertex count plus that extra zero count. A numerical integer may have a cheaper different positive skeleton/direct support; these are exact prices for a supplied skeleton, not an unrestricted integer-complexity formula.

**Independent exact controls.** Exhausted integer weight triples in [1,10] on the two allowable forest shapes (2,000 structural fixtures, 35 rank-two survivors), with exact actual rank and precisely the classified weight patterns. Evaluated 6,072 one-parameter grid states and 58,525 simplex states, and independently expanded and checked 5,815 full raw-coefficient polynomials using exact rational arithmetic. Ternary costs exactly (9,11,9); all depth<=5 ternary simplex states were checked as well as the shallower one-parameter grids. Other radix samples are controls, not asserted complete minima beyond the analytic finite-depth cutoff. No exponent-specific numerical computation.

```javascript
console.log((()=>{function mass(n,b){b=BigInt(b);let s=0;while(n){s+=Number(n%b);n/=b}return s}
function prices(B,Q,A){let q=BigInt(Q),a=BigInt(A),b=q-a,c=q*q-a*b,z=q*q*q-b*c,inner=a*b,outer=q**4n-b*(q**3n-b*c);return{chain:mass(a,B)+mass(b,B)+mass(c,B)+mass(z,B),heavy:mass(a,B)+mass(b,B)+mass(c,B)+mass(inner,B)+mass(outer,B),c,z,inner,outer}}
function equal(B,Q,A,C){let q=BigInt(Q),a=BigInt(A),b=BigInt(C),c=q-a-b,inner=q*q-a*b-a*c-b*c,outer=q**3n-c*(q*q-c*(a+b));return{cost:mass(a,B)+mass(b,B)+mass(c,B)+mass(inner,B)+mass(outer,B),inner,outer}}
function coeff(p,w,nums,dens){let n=p.length,den=dens.reduce((a,b)=>a*b,1n),G=new Map();for(let x=0;x<1<<n;x++)if(p.every((a,i)=>a<0||!(x>>i&1)||(x>>a&1))){let k=den;for(let i=0;i<n;i++)if(!(x>>i&1)&&(p[i]<0||x>>p[i]&1))k=k/dens[i]*nums[i];let a=w.reduce((s,v,i)=>s+v*(x>>i&1),0);G.set(a,(G.get(a)||0n)+k)}if([...G.values()].some(x=>x!==den))throw Error('equation');return G.size}
let pairCases=0,tripleCases=0,poly=0,costs=[],rankFixtures=0,rank2=0;
for(let B=2;B<=12;B++){let best=[Infinity,Infinity,Infinity];for(let D=1;D<=3;D++){let Q=B**D;for(let A=1;A<Q;A++){if(A%B===0&&D>1)continue;let P=prices(B,Q,A),q=BigInt(Q),a=BigInt(A),b=q-a;best[0]=Math.min(best[0],P.chain);best[1]=Math.min(best[1],P.heavy);if(D<=2||A%13===1){if(coeff([-1,0,1,0],[0,1,1,1],[P.z,P.c,a,b],[q**3n,q*q,q,q])!==4)throw Error('chain count');if(coeff([-1,0,1,1,0],[0,0,1,2,1],[P.outer,P.inner,a,P.c,b],[q**4n,q*q,q,q*q,q])!==5)throw Error('heavy count');poly+=2}pairCases++}}
for(let D=1;D<=(B===3?5:2);D++){let Q=B**D;for(let A=1;A<Q-1;A++)for(let C=1;C<Q-A;C++){if(D>1&&A%B===0&&C%B===0)continue;let P=equal(B,Q,A,C),q=BigInt(Q),a=BigInt(A),b=BigInt(C),c=q-a-b;best[2]=Math.min(best[2],P.cost);if((A+C)%17===0||D===1){if(coeff([-1,0,1,1,0],[0,0,1,1,1],[P.outer,P.inner,a,b,c],[q**3n,q*q,q,q,q])!==4)throw Error('equal count');poly++}tripleCases++}}costs.push([B,...best])}
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=10;c++)for(let p of [[-1,-1,-1],[-1,0,-1]]){let G=new Map(),I=[];for(let m=0;m<8;m++)if(p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1))){let s=[a,b,c].reduce((z,w,i)=>z+w*(m>>i&1),0);if(!G.has(s))G.set(s,[]);G.get(s).push(m)}let R=[];for(let A of G.values())for(let x of A.slice(1))R.push([0,1,2].map(i=>(x>>i&1)-(A[0]>>i&1)));let d=R.length?(R.some(v=>v.some((z,i)=>R[0].some((x,j)=>z*x!==v[j]*R[0][i])))?2:1):0;let W=[a,b,c].sort((a,b)=>a-b),expected=p[1]===0?a===b&&b===c:W[0]===W[1]&&(W[2]===W[0]||W[2]===2*W[0]);if((d===2)!==expected)throw Error('rank classification');rankFixtures++;if(d===2)rank2++}
if(costs[1].join(',')!=='3,9,11,9')throw Error('ternary minima');return{pairCases,tripleCases,poly,costs,rankFixtures,rank2}})());
```



## 52. Odd-radix thin-face obstruction and rank-five dimension-three elimination (31 December 2026)

**Literal-one synthesis / overlap audit at `2cad655d62f9a7402eadbfd1100f19c094f727f3`.** Checked THEORY.md, both topical indexes, this packet §§40–42,46–51, canonical asymptotic proof §§17.130–145,159–161,168, sparse-digit-chambers-and-cube-rigidity, fixed-defect ranks, ranked windows and digit/shell map. Section 40 proves the thin/thick ray reserve, §41 the mixed-corner obstruction for two distinct root components, §42 reduces the rank-five frontier, §46 closes the dimension-one case. Canonical §17.159 gives homothetic Newton polytopes and §17.160 counts cross-ray support. The new strict obstruction uses a **complete near-axis coefficient recurrence** rather than a support count: a thin simplicial two-ray face in a smaller injective factor forces alpha=1/2 and homothety ratio2. This closes the rank-five dimension-three case and one of the dimension-two kernel allocations in the ternary grammar. Newton face decomposition is classical ([Gao–Lauder](https://arxiv.org/abs/math/0012099)); the arithmetic recurrence and its rational-root restriction are derived below. No fixed numerical target solving.

### Thin triangular face forces an even denominator

Consider a normalized two-factor almost-unit product H=A B with positive rational coefficients in Z[1/b_0] (radix b_0>=2), subunit constants alpha, beta>0, all other occupied H coefficients one and all factor coefficients <=1. Use the pointed quotient Newton setting of §17.159 and label A the smaller homothety factor, B the larger, with ratio L>1. Suppose an origin two-dimensional cone face restricts A to

    A_F = alpha + X^u + X^v

with independent extreme generators u,v. The restriction of B has triangular Newton polytope conv{0,L u,L v} by homothety, and the two nonzero endpoint coefficients are one. Face restriction is multiplicative, because a sum on a cone face has both summands there, by a supporting functional. Thus H_F has the same almost-unit property.

**Lattice closure.** Every B_F exponent lies in the additive monoid N u + N v. Otherwise take a least exponent outside that monoid in the strictly positive numerical weight order among B_F's finite support. Contributions from X^u or X^v times a smaller B term are impossible (any predecessor would also be outside the monoid). Its coefficient in H_F would be just alpha times a B coefficient, strictly between zero and one, contradiction. Hence the endpoint L u forces L to be an integer >=2.

Use b_j for the coefficient at j u in B_F, j=0,...,L. Endpoint b_L=1. Backward induction gives

    b_(j−1) = 1−alpha b_j,     b_j = sum_(k=0)^(L−j) (−alpha)^k.   (1)

Indeed the product coefficient at j u is occupied by alpha b_j>0 and must be one, so the predecessor b_(j−1)>0 since alpha<1 and b_j<=1. All axis positions are therefore occupied.

Let g_j be the coefficient at (j−1)u+v, with g_0=0 (outside cone), j=1,...,L. At L u+v the product receives b_L=1 and g_L via X^u, with no possible constant contribution from B beyond its triangular support. Thus g_L=0. For 1<=j<=L the position (j−1)u+v of H_F is occupied by b_(j−1)>0 via X^v, hence

    alpha g_j + g_(j−1) + b_(j−1) = 1,
    g_(j−1) = alpha (b_j−g_j).                                   (2)

Solve backward from g_L=0 and use (1). At j=0 the known absence of B_F outside the cone gives

    0=g_0=alpha sum_(j=1)^L (−alpha)^(j−1)b_j
         =alpha sum_(m=0)^(L−1) (m+1)(−alpha)^m.                 (3)

The final identity counts m+1 terms in the convolution of the two geometric sums. The rational root theorem applied to (3)'s integer polynomial with constant one forces alpha=1/q, integer q>=2. For q>2 the alternating terms (m+1)/q^m strictly decrease, so their finite alternating sum is positive. For q=2 only the first two terms tie and cancel, while all subsequent terms strictly decrease; the sum is zero only if L=2. Consequently

    alpha=1/2, L=2, beta=b_0=3/4.                               (4)

The restricted B is then necessarily

    3/4 + (X^u+X^v)/2 + X^(2u)+X^(2v),

because the degree-one positions are forced by first coefficients, degree-two off-axis g_2=0, and there are no other monoid positions in the triangle. Direct multiplication confirms sharpness of (4) over even radix denominator rings. In every ODD radix b_0, alpha=1/2 is inadmissible, so no such face can occur. The argument does not require denominator-depth or term-count upper bounds.

### Extension to any smaller factor with an integral height-one base

The same obstruction applies when A's Newton polytope is a pyramid over a base face and all its nonzero support is at height one for a linear functional. Suppose dimension>=2. Choose an edge of the base polygon/polytope, and restrict both factors to the two-dimensional cone over that edge. Write X for the exponent at one endpoint and Y for a positive primitive lattice direction along the base edge; the restricted factor is alpha+X Q(Y), where Q has nonnegative rational coefficients, constant and leading one, and positive degree. The other factor's support belongs to the additive monoid of A's positive support by the same least-outside-monoid argument, so its grade L is an integer and its layer at grade zero is just beta.

The top layer of H_F is the rational monic polynomial product of Q and the appropriately shifted top layer of B_F, and is integral with occupied coefficients one. By Gauss's lemma Q is integral and therefore itself unit at every occupied position. Let m>0 be its least positive occupied Y degree. On the X-axis the same recurrence (1) holds. At transverse degree m, no contribution from lower positive transverse positions exists, by the additive-monoid property and minimality of m. Replacing g_j above by the B coefficient at grade j and Y-degree m gives precisely (2): the off-axis A term there has coefficient one, the term at (grade L+1, Y-degree m) forces g_L=0, and g_0=0. The identical rational equation (3) follows, so (4) remains necessary. Thus an odd-radix smaller height-one factor of Newton dimension>=2 is impossible even with additional nonzero terms along the base. This extension uses the base-edge factor of the homothetic polygon, not a claim that every subunit factor admits such a grading.

### Consequence for an injective smaller positive skeleton

First suppose A has restricted local kernel rank zero as in §§40–41. Every ideal indicator is a vertex of its order polytope and remains a vertex under the injective quotient map. Hence every nonempty ideal coefficient is one by §17.159. If the positive skeleton has two distinct roots, their two singleton ideals and their union are vertices with coefficient one. The mixed-corner argument of §41 excludes them: the H coefficients on the two individual root rays force equal positive first B contributions (1−beta)/alpha, so the H coefficient at their sum is >=beta+2(1−beta)/alpha>1. The positive-root square can equivalently be isolated as a cone face by setting all other coordinates zero. If instead A is a single rooted tree, every nonempty ideal includes its root and all these ideal indicators lie on the affine height-one plane (root coordinate). The quotient injectivity gives this genuine grading on the exponent space, so the preceding height-one obstruction applies. Therefore:

    In a two-factor odd-radix exposed almost-unit branch with t>=2,
    the smaller child cannot have restricted kernel rank zero.

A larger injective child was already ruled out by the thick-ray condition; §41 also proves the larger child's restricted rank is at least two. We obtain the strengthened reserve

    a_small>=1, a_large>=2, hence d_loc >= t+3                    (5)

for two-factor branches in odd radix, with t>=2. This is strictly stronger than t+2. It does not apply to an arbitrary internal product with subunit coefficients, nor to even radix, where the thin-face counterexample exists.

There is one more localization for the surviving rank-one smaller child. For any factor A in this setting (possibly noninjective) all nonzero Newton vertices have coefficient one, and every vertex has a unique positive-skeleton ideal preimage by the exposed-vertex theorem §47 (applied to the local supplied restricted quotient, which preserves positive weights). These ideal coefficients equal one. Their intersections remain unit by log-supermodularity and the upper coefficient cap, so intersection of all nonzero vertex ideals is nonempty (the empty ideal coefficient is alpha<1). Choose a positive root u in that intersection. If its coordinate annihilated the restricted kernel, root membership would be a genuine linear grading on the quotient; all nonzero vertices would have height one, and every nonzero support term would have height one, since any term of height zero in their convex hull plus zero must equal zero. (Positive-skeleton indicators give heights only 0 or1.) The height-one obstruction would then apply. Hence in an odd-radix smaller factor every common-root choice of this sort must lie in the support of its restricted kernel. This is a necessary filter on the remaining rank-one smaller shapes, not their complete classification.

### Exact frontier consequence

At d_loc=5 and t=3, §42 leaves only a two-factor split with internal ranks (0,2), smaller injective by the larger overhang requirement. Equation (5) excludes it entirely. At t=2 and d_loc=5, only (a_small,a_large)=(1,2) remains, since (0,3) is now likewise excluded. The earlier dimension-one case was closed in §46; higher-factor t>=2 cases were eliminated in §42. Thus the only remaining rank-five local geometry for a genuinely cheaper ternary fractional component has

    t=2, k=2, r_small=3, r_large=4, a_small=1, a_large=2,

and the common vertex-root of the smaller child is active in its restricted kernel. Global fractional-advantage barrier D>=14 remains in force; we have NOT proved absence of the final configuration or Universal45. The explicit even-radix example prevents an invalid generalization of (5). Ordinary/stable integer-complexity transfer retains the canonical normalized extraction assumptions.

**Exact controls.** 25,381 reduced rational alpha/length pairs with denominators<=70 and 2<=L<=18 independently verified forward/backward identities and the rational polynomial (3); precisely one zero occurred, alpha=1/2,L=2. Independently multiplied the sharp even-radix simplex family A=1/2+sum_i X_i, B=3/4+(sum_i X_i)/2+sum_i X_i^2 in dimensions2..8 (364 collected coefficients) to confirm every nonconstant occupied coefficient equals one. This is a polynomial example, not a claim of a restricted read-once tree realization at every dimension. The analytic root theorem, rather than the finite tests, excludes all other rational alpha/L.

```javascript
console.log((()=>{function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function Q(a,b=1n){let g=gcd(a,b);if(b<0n)g=-g;return[a/g,b/g]}function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}let count=0,zero=0,bad=0;for(let b=2;b<=70;b++)for(let a=1;a<b;a++){if(gcd(BigInt(a),BigInt(b))!==1n)continue;let A=Q(BigInt(a),BigInt(b));for(let L=2;L<=18;L++){let c=[...Array(L),Q(1n)],g=[...Array(L),Q(0n)];for(let j=L;j>=1;j--){c[j-1]=add(Q(1n),neg(mul(A,c[j])));g[j-1]=mul(A,add(c[j],neg(g[j])))}let sum=Q(0n),pow=Q(1n);for(let m=0;m<L;m++){sum=add(sum,mul(Q(BigInt(m+1)),pow));pow=mul(pow,neg(A))}if(!eq(g[0],mul(A,sum)))throw Error('recurrence');if(g[0][0]===0n){zero++;if(a!==1||b!==2||L!==2)throw Error('extra root')}if(c.some(x=>x[0]<=0n||x[0]>x[1]))throw Error('axis');count++}}
let products=0;for(let t=2;t<=8;t++){let A=new Map(),B=new Map(),G=new Map(),key=x=>x.join(','),z=Array(t).fill(0);A.set(key(z),2);B.set(key(z),3);for(let i=0;i<t;i++){let x=z.slice();x[i]=1;A.set(key(x),4);B.set(key(x),2);x[i]=2;B.set(key(x),4)}for(let [a,u] of A)for(let [b,v] of B){let x=a.split(',').map((s,i)=>Number(s)+Number(b.split(',')[i])),k=key(x);G.set(k,(G.get(k)||0)+u*v)}for(let [k,v] of G){if(v!==(k===key(z)?6:16))throw Error('sharp example');products++}}
return{count,zero,products}})());
```



## 53. Repeated-support and unit-label bounds for the last rank-five configuration (31 December 2026)

**Swarm synthesis / overlap audit at `82b160a90a7567877db0aad7e15684cc32ff10e1`.** All 20 project records checked (19 ordinary, one Work; zero supported sends). Checked THEORY.md, both indexes, this packet §§40–42,46–52, canonical asymptotic §§17.130–145,159–168 and state/feasibility §§28–29. Section 17.160 gives a lower bound on cross-ray support; §52 leaves the local rank-five configuration t=2, child positive sizes3 and4, ranks1 and2. The following strengthens the upper-bound screen using mandatory collisions at every positive factor position, unit-label concentration in a common root component, and the no-injective-factor result. No fixed numerical target solving. The direct-support transfer continues to use the canonical Universal44 of §17.168.

### Two elementary upper bounds on almost-unit products

For a normalized almost-unit H=A B with subunit positive constants alpha,beta and coefficients of both factors in (0,1] on support, write m,n for support counts and p,q for numbers of coefficients exactly one in A,B. Every nonzero exponent in supp(A) union supp(B) receives a contribution from the other factor's constant strictly smaller than one. It therefore needs >=2 representations in the positive Cartesian product. This gives the exact necessary bound from counting labels minus distinct positions

    N_H <= mn−|supp(A) union supp(B)|+1 <= mn−max(m,n)+1.

Separately, the pq pairs of unit-coefficient terms yield pq unique nonzero positions, each occupied by precisely that pair; collision with ANY other positive contribution is impossible. The constant pair is unique. Every remaining pair has product <1, so each remaining occupied nonzero position consumes >=2 such pairs. Hence

    N_H <= 1+pq+floor((mn−pq−1)/2) = floor((mn+pq+1)/2).         (1)

These are upper bounds, not lower support bounds; on separated supports the almost-unit constraint can fail altogether. All positions are computed in the same actual quotient.

### Root concentration for a subunit factor

By §52 all singleton ideal preimages of nonzero Newton vertices have coefficient one, and their intersection contains at least one common positive root u (using the lattice inequality and subunit empty coefficient). Any other singleton **unit** ideal must also contain every vertex in the intersection of ALL formal unit ideals, in particular there exists a positive root u common to all formal unit ideals (the intersection is unit and nonempty). Its root component must span the entire origin cone: if some other root-component ideal image lay outside that component's closed pointed cone, a separating functional could be made strictly negative on its nonzero points (perturb by a small negative multiple of the common positive functional) while positive on the exterior image. A generic such functional exposes a nonzero vertex without u, contradiction. The cone here is generated by the ideal images of the component, and the support set of the entire skeleton is the sum of root component supports, irrespective of integrated zero interactions.

Consequently a subunit factor of dimension>=2 cannot have a positive-skeleton antichain, nor can an isolated root be its distinguished common root. With M raw positive-skeleton ideals, n occupied positions, and M_u ideals containing the common root, the numerical unit coefficient count satisfies

    q <= min(n−1, M_u + M−n).                                   (2)

Indeed every singleton numerical unit coefficient has its raw ideal containing u. At most M−n nonsingleton fibers can supply additional unit coefficients, because each consumes at least one raw-label excess. Empty is subunit. This does not presume uncollected coefficients of every collided unit fiber are one.

### Shape reductions in the surviving rank-five branch

A and B have 3 and 4 positive vertices respectively, and common quotient dimension2. By root concentration neither can be a full antichain. Thus A is a chain (M_A=4), a rooted two-leaf fork (M_A=5), or a two-vertex chain plus an isolated root (M_A=6); B has M_B<=12. If B has at least two comparable vertex pairs its ideal count is <=10 (two comparisons sharing an endpoint remove at least 6 cube labels; two disjoint comparisons remove 7). If B is connected its ideal count is <=9 (every nonempty ideal contains the root). If M_B>=10, its only possible forest types are chain plus two isolated roots (12) or two-leaf fork plus isolated root (10).

The following cases are replaced by Universal44, using the support upper bounds above:

- A has at most4 occupied positions: N_H<=3*12+1=37.
- A has at most5 occupied positions and B at most10: N_H<=4*10+1=41.
- A has 6 occupied positions (necessarily chain plus isolated root, no internal subset-sum collision), and B at most9 occupied positions: the common root must be the chain root, M_u=4, so p<=4 by (2); q<=n−1 and (1) give N_H<=43.

For A with 5 occupied positions and B with n=11 or12, B must be a chain plus two isolated roots. Its common root is the chain root, M_u=8 and M=12. Thus (2) gives q<=9 at n=11, q<=8 at n=12. If n=11 and q=9, exactly one two-label collision is present among the 12 raw ideals. To have nine unit positions, at least two of the four ideals missing the chain root must be in this unique collision fiber (otherwise at least three positions, including empty, are singleton and subunit). The four omitted-root ideals are the empty set, the two isolated singletons and their union. Strict positivity allows only the equal-weight isolated-singleton pair to collide. But that pair also collides after adjoining the chain root, producing a second collision fiber at strictly larger weight. Contradiction. Hence q<=8 when n=11; with p<=4, (1) gives N_H<=44. If n=12, to attain N_H>=45 one needs p=4 and q=8. In this n=12 case all B ideals containing the chain root must have coefficient one, all four lacking it are subunit, and its three positive primitives at the chain child and the two isolated roots are unit (their singleton-boundary holes contain the chain root); only the chain-root primitive is subunit. Any proper zero-frontier cluster joining both isolated roots without the chain root is impossible by the unit cross-ratio inequality: use the chain root plus either isolated root as the two unit ideals.

Thus the only unresolved large-support shape cases are:
- A has 5 support positions, B has 12, and p=4,q=8 with the just-described B coefficient pattern;
- A has 6 positions, B has >=10, with B one of the two disconnected shapes above, p<=4 and the additional restrictions (1)–(2).

This is a strict narrowing of the remaining rank-five allocation, NOT elimination of all rank-five branches or an improvement of the global D>=14 barrier yet. The listed support counts bound the stopped unit component too, since it differs from H only by its restored positive constant. Any component with <=44 positions can be replaced with no greater budget by §17.168.

**Exact controls.** Enumerated 8,674 small positive rational factor pairs, including 25 explicitly constructed binomial-ray almost-unit products of different lengths; all 36 almost-unit survivors obeyed both support bounds (72 checks). Independently exhausted all 30 parent-before-child forests of sizes3 and4 to check the raw ideal shape counts and root mask bounds. These are structural controls only; the analytic unit/shape reductions carry the result.

```javascript
console.log((()=>{let tested=0,valid=0,bounds=0,shape=0;function test(A,B,scale){let H=new Map();for(let[a,u]of A)for(let[b,v]of B)H.set(a+b,(H.get(a+b)||0n)+u*v);tested++;if([...H].some(([x,v])=>x&&v!==scale*scale)||!(H.get(0)>0n&&H.get(0)<scale*scale))return;valid++;let m=A.size,n=B.size,p=[...A.values()].filter(x=>x===scale).length,q=[...B.values()].filter(x=>x===scale).length,U=new Set([...A.keys(),...B.keys()]);if(H.size>m*n-U.size+1||H.size>Math.floor((m*n+p*q+1)/2))throw Error('support bound');bounds+=2}
for(let D=1;D<=25;D++){let scale=2n**BigInt(D),A=new Map([[0,scale/2n],[1,scale]]),B=new Map([[D,scale]]);for(let j=D;j>0;j--)B.set(j-1,scale-B.get(j)/2n);test(A,B,scale)}
function menu(D){let out=[];for(let a=1;a<4;a++){function f(i,A){if(i===D){A.set(D,4n);out.push(new Map(A));A.delete(D);return}for(let t=0;t<=4;t++){if(t)A.set(i,BigInt(t));f(i+1,A);A.delete(i)}}f(1,new Map([[0,BigInt(a)]]))}return out}
let M=[...menu(1),...menu(2),...menu(3)];for(let A of M)for(let B of M)test(A,B,4n);
for(let n of [3,4]){function f(p){if(p.length===n){let I=[];for(let m=0;m<1<<n;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let C=0;for(let i=0;i<n;i++)for(let j=p[i];j>=0;j=p[j])C++;if(n===4&&((C>0&&I.length>12)||(C>1&&I.length>10)))throw Error('shape bound');if(n===4&&I.length>=10&&C>0){let sizes=p.map((v,i)=>v<0?I.filter(m=>m>>i&1).length:0);if(Math.max(...sizes)>8)throw Error('root mask')}shape++;return}for(let q=-1;q<p.length;q++)f([...p,q])}f([])}
return{tested,valid,bounds,shape}})());
```



## 54. Opposite-edge rigidity of planar star forests closes positive rank five (31 December 2026)

**Exact-state synthesis / overlap audit at `0fdd5f4e47f76608e318aa035de0f36e423f9a1c`.** Checked THEORY.md, both topical indexes, this packet §§40–42,46,47,50–53, canonical asymptotic §§17.145,159,168, cube-first-collision-and-reflection, sparse-digit-chambers-and-cube-rigidity, canonical digit/shell map, general-tree-state-and-feasibility §§28–29, structural-divisibility-and-reconstruction and weighted normal form. The preceding sections establish homothety, root concentration, the thin/thick rank-one reserve and the final support-count reduction; they do not detect thickness directly from the Newton polygon. The classical Minkowski face law is the geometric input (already cited in §40, Gao–Lauder); the following elementary **strict extension** identifies a shape class where thick origin rays are exactly the directions with opposite parallel polygon edges. It closes both remaining families in §53, without further coefficient enumeration, and strengthens the ternary actual-collision-rank barrier from fourteen to fifteen. All transfer uses the existing Universal44 and eight-zero elimination; no claim of Universal45 or fixed numerical target solving.

### Planar star-plus-isolates: exact geometric thickness criterion

Let a positive skeleton consist of one rooted star (one root with any number of leaf children), and any number of separate isolated roots. A two-vertex chain is a one-leaf star; a two-leaf fork is also included. Allow arbitrary positive collected raw ideal coefficients (including after all zero-frontier integration). Let the projected support be planar, all coordinate images admitting a common strictly positive functional, and assume the isolated root images lie in the cone generated by the star's nonempty ideal images. This last assumption holds for every such subunit child of dimension two in an exposed normalized almost-unit product by the common-root concentration theorem of §53: the distinguished root must be the star's root, not an isolated root.

Write u for the projected star root, s_1,...,s_l for its leaves, v_1,...,v_m for the isolated roots. The star support is

    T = {0} union {u + sum_(i in J) s_i : J subset [l]}.

Its hull is C = conv({0} union Q), where Q=u+sum_i [0,s_i] is a possibly degenerate centrally symmetric zonotope. The full Newton polygon is

    P = C + sum_j [0,v_j].

Indeed positive coefficients ensure every ideal image appears, and ideals of disjoint components combine by Minkowski addition even if their **coefficients** interact through zero frontiers. No independence of those coefficients is assumed.

Let R be an origin extreme ray of P's pointed cone. By the cone assumption it is also an extreme ray of the star's full-dimensional cone. Choose a linear functional f that vanishes on the line of R and is strictly positive on the rest of that cone. The minimum-f face of C is the radial segment on R from 0 to its furthest star support point; it has positive length because the star generates the cone. Q intersects R and lies in f>=0. Moreover max_Q f>0 since the cone is two-dimensional. By central symmetry, the minimum-f face of Q and the maximum-f face of Q have the same dimension and length. The latter is exactly the maximum-f face of C, since the origin has f=0. In particular:

- The star has at least two distinct nonzero support positions on R iff Q's minimum-f face has positive length. Indeed the endpoints of such a face are vertices of Q and thus subset-sum support positions (and neither is 0 by strict positivity). A point face gives exactly one star position.
- By the Minkowski face law, the maximum-f face of P has positive length iff either the maximum-f face of C has positive length or some isolated segment [0,v_j] is parallel to R. For a nonparallel segment its maximizing face is a point; all the summand faces here lie in parallel lines, so their lengths add without cancellation.
- The full support on R is exactly the radial star support plus subsets of those isolated roots on R. All other component summands have strictly positive f and cannot enter the ray. If even one isolated root lies on R, its union with any nonempty star ray ideal gives a second distinct positive position by strict positivity.

Combining the three facts proves the exact equivalence:

    R is thick (>=2 distinct nonzero support positions)
      iff the maximum-f face of P is an edge
      iff P has a pair of opposite parallel edges in direction R.      (1)

The first edge is always its origin radial edge. The criterion does not require injective evaluation; all terms count distinct projected positions. It also covers collinear Q not through zero: in that case a nonconstant f on Q has point extrema, and the same argument applies. A one-dimensional star cone is excluded by the stated full-dimensional cone assumption. This is a geometric observable of the full Newton polygon, not of its numerical coefficient values or of the arbitrary planar orientation.

### Homothety obstruction

Suppose two factors of an almost-unit product are both of the planar star-plus-isolates type above, with smaller factor A having one thin origin ray. The common cone/shape and exact homothety follow from canonical §17.159 in the rational reciprocal setting. By (1) the smaller polygon lacks an opposite parallel edge on that ray. Homothety forces the same absence in the larger polygon, and (1) for the larger factor makes that ray thin there too. But §41 proves that the larger factor is thick on **every** origin ray: the first positive positions must coincide, while its endpoint is strictly larger. Contradiction.

More generally, any two strictly homothetic such support polygons have identical thin/thick origin-ray patterns, irrespective of the scalar coefficients. Hence an almost-unit two-factor product of this shape class requires the smaller child to be thick on every origin ray. In particular its restricted positive kernel rank is at least two by §40. This statement is not confined to the small rank-five sizes or odd radix, although the rank-frontier reduction below uses the odd-radix theorem.

### Complete positive-rank-five reduction in the normalized ternary model

By §§41,42,46,52 the only unresolved positive-rank-five geometry is t=2, two factors with sizes 3 and 4 and restricted kernel ranks 1 and 2 respectively. The §53 count reduction either gives <=44 terms or leaves precisely these possibilities:

    A: fork (5 raw ideals), or chain plus isolated root (6 raw ideals),
       possibly collected to 5 positions;
    B: chain plus two isolated roots (12 raw ideals),
       or fork plus isolated root (10 raw ideals).

These are all planar star-plus-isolates. The common-root cone condition follows from §53 on each factor separately. There is at least one thin origin ray in A: the rank-one binary quotient theorem of §40 supplies at most one thick ray, while a full-dimensional pointed polygon has two origin rays. Therefore the homothety obstruction eliminates every listed case. This also eliminates the special m=5,n=12,p=4,q=8 case of §53 without needing its saturated unit-label coefficient pattern.

For any exposed ternary component with d_loc<=5, we now either have a prior direct replacement or at most 44 occupied terms. Apply canonical §17.168 part5 for supplied budget q<=42; for q>=43 the elementary positive-gap chain costs at most43 additions. The unit factor/positive-root stripping and unary-zero collapses from §§40–41 then reassemble these direct replacements without extra supplied budget. This proves no genuinely cheaper normalized fractional representation with global positive collision rank d_+<=5, retaining exactly the earlier integer-shift and reciprocal-ternary hypotheses.

By canonical §17.145 genuine fractional advantage also requires at least nine zero-shift vertices z. The exact actual rank splitting (§39) therefore improves the global necessary condition to

    D = z+d_+ >= 9+6 = 15.                                             (2)

Total actual collision rank <=14 is eliminated. This is a strict advance over the rank-fourteen necessary barrier of §41, **not** a proof of Universal45, nor an unconditional lower bound on unrestricted integer complexity. The obstruction for supplied weighted shapes is separate from the normalized literal-one direct-support transfer.

**Exact controls.** Enumerated 153,970 planar integer star/isolated-root fixtures with nonzero coordinate vectors in [0,4]^2, one or two star leaves, up to two isolated roots in the star cone (at most one isolate for two leaves). Built the convex hull from distinct support sums and independently tested antiparallel integer edge directions against exact ray cardinality (no floating-point computation). All 307,940 ray decisions matched, with 87,994 thick and 219,946 thin rays; 42,342 fixtures used degenerate Q. These checks are not exhaustive over arbitrary weights; the face proof establishes the result. Replay:

```javascript
console.log((()=>{const X=(a,b)=>a[0]*b[1]-a[1]*b[0],A=(a,b)=>[a[0]+b[0],a[1]+b[1]],D=(a,b)=>[a[0]-b[0],a[1]-b[1]],w=a=>a[0]+a[1],O=[0,0];function unique(S){return [...new Map(S.map(p=>[p.join(','),p])).values()]}function hull(S){S=unique(S).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(P){let H=[];for(let p of P){while(H.length>1&&X(D(H.at(-1),H.at(-2)),D(p,H.at(-1)))<=0)H.pop();H.push(p)}return H.slice(0,-1)}return [...half(S),...half([...S].reverse())]}let fixtures=0,rays=0,thick=0,thin=0,degenerateQ=0;function test(R,V){let H0=hull(R);if(H0.length<3)return;let i=H0.findIndex(p=>!w(p)),a=H0[(i+1)%H0.length],b=H0[(i+H0.length-1)%H0.length];if(V.some(v=>X(a,v)<0||X(v,b)<0))return;let S=R;for(let v of V)S=S.flatMap(p=>[p,A(p,v)]);S=unique(S);let H=hull(S);i=H.findIndex(p=>!w(p));let E=H.map((p,k)=>D(H[(k+1)%H.length],p));for(let j of [(i+1)%H.length,(i+H.length-1)%H.length]){let r=H[j],n=S.filter(p=>w(p)>0&&X(r,p)===0).length,pair=E.some(v=>X(r,v)===0&&w(v)>0)&&E.some(v=>X(r,v)===0&&w(v)<0);if((n>=2)!==pair)throw Error(JSON.stringify({R,V,H,r,n,pair}));rays++;if(pair)thick++;else thin++;}fixtures++;if(hull(R.slice(1)).length<3)degenerateQ++;}let W=[];for(let x=0;x<=4;x++)for(let y=0;y<=4;y++)if(x+y)W.push([x,y]);for(let u of W)for(let s of W){let R=[O,u,A(u,s)];test(R,[]);for(let v of W){test(R,[v]);for(let z of W)test(R,[v,z])}for(let t of W){let P=[O,u,A(u,s),A(u,t),A(A(u,s),t)];test(P,[]);for(let v of W)test(P,[v])}}return{fixtures,rays,thick,thin,degenerateQ}})());
```


## 55. Higher-dimensional opposite-face lengths and a stronger geometric reserve for star-shaped children (31 December 2026)

**Swarm / cross-lane overlap audit at `a220efeca3c9067c96e31ee20200361c60c56a0e`.** Checked all 20 active project records: 19 ordinary ChatGPT, one Work; none eligible for supported sends; no prompts/new chats. Read current THEORY.md, both indexes, this packet §§40–42,47,50,52–54, canonical asymptotic §§17.145,159–160,168, weighted normal form, general-tree-state-and-feasibility and sparse-digit chambers. Section 54 establishes the planar thick-ray equivalence but does not extract a metric invariant or charge distinct leaves/isolates to the rank. The new **strict extension** supplies exact opposite-face lengths in every dimension, an independent-pivot bound for star ray leaves, and a two-factor reserve forcing larger-child rank at least twice the number of extreme rays. The latter uses coefficient-one far faces and an irrational-ratio obstruction. Classical Minkowski face addition and symmetry of zonotopes are the geometric inputs. No fixed-target solving or independent claim of a new intrinsic complexity barrier.

### Opposite-face width identity in arbitrary dimension

Retain the star-plus-isolates skeleton of §54 but take quotient dimension t>=2. Require the star's pointed cone to span the whole support cone, as guaranteed by the common-root concentration theorem §53 in the almost-unit setting. Write its root/leaf hull Q=u+sum_i [0,s_i], C=conv(0,Q), and full hull P=C+sum_j [0,v_j]. Let R be an extreme origin ray and choose a supporting linear functional f with zero set on the cone exactly R. Such f exists by summing supporting facet functionals through that exposed ray (the cone is finitely generated and pointed). Choose a strictly positive weight functional w on all coordinate images; lengths on R and parallel segments are measured by w.

Set a_R=min{w(x): x in Q intersect R}, b_R=max of the same set, and I_R=sum_{j:v_j in R} w(v_j). These extrema are positive and occur at star-support positions. Let E_R be the radial edge length of P, and O_R the length of its maximum-f face (zero for a point). The latter is a segment or point parallel to R: central symmetry interchanges the min/max f faces of Q, and the maximum of f on Q is positive by the full cone dimension. Isolated segments contribute to face length exactly when f(v_j)=0. Hence the exact equations are

    E_R = b_R+I_R,    O_R = (b_R−a_R)+I_R,
    a_R = E_R−O_R.                                               (1)

Thus the rooted-first positive star position a_R is a metric invariant of the full support hull, even when hidden by zero integration or accidental collected collisions. The ray is thick iff O_R>0, because two distinct nonzero root-containing positions occur iff b_R>a_R, and any isolate on R supplies a further nonzero ray position. The actual earliest positive support weight is

    m_R=min(a_R, min_{j:v_j in R} w(v_j)),                         (2)

where the empty minimum is infinity. The face length and its reflected direction do not in general determine which contribution is a star chord versus an isolated label. Positivity here is essential; cancellation could remove a support extremum.

### Independent pivots charge thick star rays to restricted internal rank

Let M be the number of extreme rays and M_star the number on which Q intersects the ray in a nontrivial segment. For a star with r0 positive coordinates and full quotient dimension t,

    M_star <= r0−t.                                               (3)

Proof: a ray with positive Q-face length has at least one leaf s_j in that ray (the min-f face of the zonotope is obtained by choosing each negative-f segment endpoint, rejecting each positive-f segment endpoint, and retaining the zero-f segments). For each such ray choose one distinguished leaf j_R, and a raw star ideal x_R attaining its least ray support point with all zero-f leaves excluded; this is possible by w>0. Then x_R contains the root, avoids j_R, and avoids every other distinguished leaf j_S, because f_R(s_{j_S})>0 for S≠R. Writing A for the coordinate projection, A(e_{j_R})=lambda_R A(x_R) for lambda_R>0. Thus e_{j_R}−lambda_R x_R is a kernel vector with coordinate 1 at j_R and 0 at every other distinguished leaf. The M_star such rows are independent by the identity submatrix. In particular if the full ray is thick, either this rank pivot or an isolated root in that ray must be present. With r=r0+#isolates, the total restricted rank a=r−t is at least the number of thick rays. This sharpens the rank-one thickness bound on this declared structural class, and is not a general arbitrary-forest bound.

### Two-factor almost-unit products: forced isolated labels at the shared first position

Suppose A,B are two homothetic star-plus-isolates factors in a rational normalized almost-unit product, A smaller than B by ratio L>1 (canonical §17.159, so L is rational). On any common ray R, write a=a_R(A). By (1), a_R(B)=La. Both factors have the same first positive support weight m by the first-position argument (§41). Since m<=a<La, equation (2) forces B to have an isolate of weight m in R.

In fact **m=a** and A has no isolate of weight m in that ray. To prove this, restrict H=A B to its maximum-f face (same f exposing R as the minimum ray). All occupied coefficients of that product face are one: max f>0. Each factor face individually also has all occupied coefficients one. For completeness, apply a generic integer linear functional separating the finite face supports and their product, then translate the univariate degrees to be nonnegative; the generic leading terms have coefficient one since the product leading coefficient is one and both factor coefficients are <=1. The rational monic factor of the resulting monic integral polynomial has integer coefficients by Gauss's lemma, hence its original occupied coefficients equal one. Consequently no two face pairs may have the same sum. If both A and B contained an isolated root of projection weight m in R, their opposite faces would each contain a pair separated by that identical ray vector (choose inclusion versus exclusion of that isolate, holding all other choices fixed). Swapping the two choices would collide two unit face pairs, contradiction. A has no such isolate, so (2) gives m=a.

There is a further exclusion: B cannot have both a thin **star** ray and just one isolated root in R. Otherwise B's ray support weights would be exactly {0,a,La,(L+1)a}: one root-containing position La and the isolated label a together with its union with that root ideal. The endpoint of A is then (1+1/L)a by homothety, strictly between a and 2a. Its unit coefficient in A contributes only beta<1 at that exponent in H. No two positive positions can sum there, since their minimum is a. Thus B must also contain that exponent. The only possible B position in the required range equal to it is La. This would force L^2−L−1=0, impossible for rational L. Therefore each B ray with a thin star part has **at least two isolated roots** in its direction, while every B ray with thick star part has at least one. This argument remains valid when all other isolated roots lie off R; none can contribute to the radial face.

### Rank reserve and exact geometry filter

All homothetic star-plus-isolates factors have the same full thick-ray pattern by (1). In any almost-unit product with >=2 factors and t>=2 every ray must be thick in at least one factor (§42, distinct homothety ratios imply a unique least positive contribution otherwise). Thus **all M rays are thick in every such child** when all children have this skeleton class. Equation (3) and the isolated-root charge imply each restricted rank a_i>=M.

For two factors, let M_star(B) count thick star rays of the larger. Its star requires r0(B)>=t+M_star(B) by (3), while its isolated-root count is at least 2M−M_star(B) by the preceding forced-label theorem. Hence

    r_B >= t+2M,   a_B>=2M,   a_A>=M,
    d_loc = t+a_A+a_B >= t+3M >= 4t.                            (4)

For k>=3 if all children have this shape, the simpler common-pattern charge gives

    d_loc=(k−1)t+sum_i a_i >= (k−1)t+kM >= (2k−1)t.               (5)

These apply in all radices with rational normalized coefficients; no parity hypothesis is used in the new proof. In dimension two, any rank-six or rank-seven two-factor exposed branch must have at least one child outside the star-plus-isolates class, and any three-factor rank-six through rank-nine branch likewise. The same holds in higher dimension whenever the local rank lies below (4)/(5). The rank-five closure in §54 already established the global D>=15 necessary barrier for normalized ternary fractional advantage; **this new structural exclusion does not by itself eliminate all rank-six cases** (non-star child shapes and dimension one remain). No attainment of the new reserve is asserted. The small-rank higher-dimensional frontier now requires non-star shape analysis rather than unrestricted star-ray coefficient search.

**Exact controls.** Generated 5,911 full-dimensional integer star fixtures in dimensions 2,3,4, allowing signed coordinate components with strictly positive total weights, with isolates taken from the root cone. Enumerated support sums, and all nonzero supporting functional candidates with entries −2,...,2; restricted to exposed rays. Checked 40,531 exact exposed-face decisions, comprising 14,840 distinct fixture/ray pairs (1,605 in dimension2, 3,814 in dimension3, 9,421 in dimension4). Width identity, face direction, thickness, star leaf indicator and independent-rank bound all matched (287 thick star rays and 3,273 with isolates). These finite controls do not substitute for the proofs. Replay:

```javascript
console.log((()=>{let seed=19507;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}const sum=x=>x.reduce((a,b)=>a+b,0),add=(x,y)=>x.map((a,i)=>a+y[i]),dot=(x,y)=>x.reduce((a,b,i)=>a+b*y[i],0),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=x=>x.map(a=>a/x.reduce(gcd,0)).join(',');function uniq(A){return [...new Map(A.map(x=>[x.join(','),x])).values()]}function rank(A){A=A.map(x=>x.slice());let k=0;for(let j=0;j<A[0].length&&k<A.length;j++){let i=A.findIndex((x,i)=>i>=k&&x[j]!==0);if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];for(let i=k+1;i<A.length;i++){let a=A[k][j],b=A[i][j];if(b){A[i]=A[i].map((v,l)=>a*v-b*A[k][l]);let g=A[i].reduce(gcd,0);if(g)A[i]=A[i].map(v=>v/g)}}k++}return k}let fixtures=0,faces=0,rays=0,thick=0,isolated=0,byDim={};for(let dim of [2,3,4]){byDim[dim]=0;let FF=[];function fs(a){if(a.length===dim){if(a.some(x=>x))FF.push(a);return}for(let j=-2;j<=2;j++)fs([...a,j])}fs([]);for(let z=0;z<2000;z++){let vec=()=>{let x;do{x=Array.from({length:dim},()=>rng(7)-2)}while(sum(x)<=0);return x};let u=vec(),L=Array.from({length:dim-1+rng(3)},vec);if(rank([u,...L])!==dim)continue;let Q=[u];for(let s of L)Q=Q.flatMap(x=>[x,add(x,s)]);Q=uniq(Q);let V=Array.from({length:rng(5)},()=>Q[rng(Q.length)]),P=[Array(dim).fill(0),...Q];for(let v of V)P=P.flatMap(x=>[x,add(x,v)]);P=uniq(P);let seen=new Map();fixtures++;for(let f of FF){let qf=Q.map(q=>dot(q,f)),hi=Math.max(...qf);if(Math.min(...qf)!==0||hi<=0)continue;let min=Q.filter((q,i)=>qf[i]===0),key=norm(min[0]);if(min.some(x=>norm(x)!==key))continue;let hpf=Math.max(...P.map(x=>dot(x,f))),opp=P.filter(x=>dot(x,f)===hpf),rad=P.filter(x=>sum(x)>0&&dot(x,f)===0);if(rad.some(x=>norm(x)!==key))throw Error('ray');let a=Math.min(...min.map(sum)),b=Math.max(...rad.map(sum)),d=Math.max(...opp.map(sum))-Math.min(...opp.map(sum));if(b-d!==a||((rad.length>1)!==(d>0)))throw Error('width');if(opp.some(x=>{let y=x.map((a,i)=>a-opp[0][i]);return rank([y,min[0]])>1}))throw Error('parallel');let t=min.length>1,zz=V.filter(v=>dot(v,f)===0).length;if(t!==L.some(s=>dot(s,f)===0))throw Error('leaf ray');if((rad.length>1)!==(t||zz>0))throw Error('label');if(!seen.has(key)){seen.set(key,t);rays++;if(t)thick++;if(zz)isolated++;byDim[dim]++}faces++}if([...seen.values()].filter(Boolean).length>L.length+1-dim)throw Error('rank reserve')} }return{fixtures,faces,rays,thick,isolated,byDim}})());
```


## 56. Three-factor rank-six elimination by triangular faces and a prime-power diagonal obstruction (31 December 2026)

**Bounds synthesis / overlap audit at `8e4611cda190517e7332745356626bad024528a2`.** Checked THEORY.md, both topical indexes, this packet §§40–42,46,52–55, canonical asymptotic §§17.116,145,159–160,165,168, fixed-defect rank shells, sparse-digit chambers, digit/shell map, general-tree-state-and-feasibility and weighted normal form. The earlier many-factor diagonal price (§17.116) is a one-position continuous relaxation; §17.160 counts distinct cross-ray supports. The new **strict extension** uses the exact first coefficient equations on two rays, an isolated mixed coefficient, and prime-power denominator rigidity in a three-factor triangular shape. Together with the unit upper bound, it eliminates every three-or-more-factor exposed branch of positive rank six and dimension at least two in the normalized ternary model. The Newton triangle summand fact follows directly from classical Minkowski face addition (Gao–Lauder, already linked in §40). No unconditional intrinsic bound or higher-rank elimination is inferred.

### A unit-label upper bound for arbitrarily many factors

For a normalized almost-unit product H=product_i F_i in the positive rational setting, let m_i be each occupied support size and p_i its count of occupied coefficient-one terms. All factor constants are strictly between zero and one. The full Cartesian support has M=product m_i labels, with P=product p_i labels of contribution exactly one. Each such label occupies a distinct nonconstant H-position, and no other contribution may share it. The constant label is unique by strict positivity. Every remaining occupied positive coefficient must use at least two of the remaining M−P−1 subunit labels. Thus

    |supp H| <= 1+P+floor((M−P−1)/2) = floor((M+P+1)/2).         (1)

This is the exact arity-general form of §53's two-factor upper bound, independent of the primitive radix and with no assumption of raw-ideal injectivity.

### Local rank allocation and the triangular child

For local dimension t>=2, k>=3, §42 gives d_loc >= (k−1)t+min(2,t). Hence d_loc=6 forces k=3,t=2 and internal ranks summing to 2; unordered allocations are (0,0,2) and (0,1,1). A rank-zero child at dimension two has exactly two positive vertices. They cannot be an antichain by the common-root concentration theorem §53. The only shape is a two-vertex chain, whose three ideal images (including zero) are affinely independent. By §17.159 its factor is a thin triangle: subunit constant, two nonzero vertices of coefficient one, and no other terms. All three factors' Newton polygons are strictly homothetic triangles with origin vertex and two extreme rays. Canonical §17.159 ensures their distinct rational homothety depths. We use this geometric restriction for both allocations.

### Allocation (0,0,2): two thin triangular children and a four-vertex child

Call the two rank-zero factors A,C, and the remaining factor B. Both A,C are thin on both rays, so B must be thick on both by §42. The common Newton triangle has no pair of opposite parallel edges.

First, B cannot have an isolated positive root: its support hull is the Minkowski sum of the individual root-component hulls, irrespective of zero-frontier coefficient interactions. Adding a nontrivial segment to any hull introduces parallel nonpoint faces with the two opposite supporting normals, impossible in a triangle. If B has two root components, they must each be two-vertex chains (four vertices total, no isolates). Their support hulls cannot be segments for the same face argument. They are full-dimensional triangles, and each is homothetic to B's triangle: the edge normals of any full-dimensional summand appear among the three normals of the sum, since nonpoint faces cannot cancel by Minkowski addition. A full-dimensional polygon with just those three possible normals must be a triangle with the same directed edge directions, hence a translate of a positive multiple of the sum triangle; all these triangles have the common origin vertex, so translation is zero.

On either extreme ray, express the endpoints of A,C as a,b along the common primitive direction with a<b. The two chain components of B have positive endpoints x,y on that ray, and B's positive ray support is {x,y,x+y} (distinct positions if x≠y). At the least positive occupied exponent of H, at least two factor contributions must occur, since a unique contribution is multiplied by two subunit constants and cannot be one. Since A,C start at different positions a,b, this forces min(x,y)=a. Thus one of B's component triangles has exactly A's homothety length. Now restrict H to its far edge opposite the origin, as in §55. All occupied coefficients on that edge of each factor are one by monic rational Gauss factorization. The far edge of A contains its two nonzero vertices. The far-face support of B arises by choosing either nonzero endpoint of each chain triangle, and therefore contains a pair whose difference is exactly A's corresponding edge vector (hold the other component endpoint fixed). Swapping the choices gives two unit contributions in the same H face position, contradiction. This argument remains valid if x=y or other B raw labels collide; the two indicated positions themselves are distinct because the triangle has positive edge length.

Consequently B must be connected. If B is a three-leaf star, §55's opposite-face theorem says it is thin on both rays of the triangle, contradiction. Every other connected four-vertex rooted tree has at most seven ideals: after selecting the root, the child forest is either a connected size-three tree (at most five ideals), a chain of two plus an isolated leaf (six ideals), or a path of three (four ideals); adding the empty ideal gives at most seven. The three-child star was excluded. Thus m_B<=7 and p_B<=m_B−1. The two thin factors each have m=3,p=2, and (1) yields

    |supp H| <= floor((9m_B+4(m_B−1)+1)/2) <=44.                (2)

The restored whole-unit exposed component has the same support, so canonical Universal44 supplies its no-greater-budget replacement under the usual normalized ternary assumptions. This allocation is therefore entirely replaced or impossible.

### Allocation (0,1,1): an exact diagonal constant restriction

Let A be the rank-zero triangular child, and B,C the two rank-one children of three positive vertices. A is thin on both origin rays. Each rank-one factor is thick on at most one ray by §40; every ray needs a thick factor by §42. Consequently B is thick on exactly one ray and C on exactly the other. Each has just three nonzero raw ideal positions if a chain, but the following geometry argument does not need to presume its shape: because the homothetic triangle has no opposite parallel edges, any star-plus-isolates child is thin on both rays by §54. The size-three non-antichain shapes are fork, chain plus isolate, and chain of three; the first two are star-plus-isolates, and the antichain is forbidden by root concentration. Thus both B,C are three-vertex chains, each with four raw ideals including zero. The thick ray has precisely two distinct positive positions and the other has one, so no other nonzero support is available.

A must have smallest homothety length. If B instead had smallest endpoint, on its thick ray its earliest support would be strictly shorter than its endpoint and hence shorter than the two other thin children (A,C), violating the necessary repeated least contribution. The same rules out C smallest. Rescale the coordinates so A's two nonzero vertex vectors are u,v, linearly independent. Then on the u-ray the first B position equals u, since C is thin and larger than A; similarly the first C position on the v-ray equals v. In particular all factors have exactly the following occupied support and coefficients, with ratios L,K>1 and constants alpha,beta,gamma in (0,1):

    A = alpha + X^u + X^v,
    B = beta  + x X^u + X^(L u) + X^(L v),
    C = gamma + y X^v + X^(K u) + X^(K v).

Here x,y>0 are <=1; the far vertices have coefficient one by homothety. The H-coefficient at u is gamma(beta+alpha*x), and at v is beta(gamma+alpha*y). Both equal one, so with s=beta*gamma,

    x=(1−s)/(alpha*gamma),  y=(1−s)/(alpha*beta).                (3)

Since L,K>1 and the two rays are independent, the only contributions at u+v are from distinct factors' first axis positions: beta*y, gamma*x, and alpha*x*y. No far vertex or three positive choices can reach this exponent. This coefficient is occupied and must be one. Substitution gives the exact identity

    1 = beta*y + gamma*x + alpha*x*y
      = (2(1−s)+(1−s)^2/s)/alpha = (1/s−s)/alpha,
    alpha = 1/s−s.                                               (4)

In a prime-power reciprocal radix (including ternary), all three constants are in Z[1/p] for a prime p. Then s and 1/s=alpha+s both belong to that ring, so the reduced numerator of s is 1. Since 0<s<1, necessarily s=p^{-j} for j>=1, whence alpha>=p−1/p>1. Contradiction. For arbitrary composite radix (4) remains an exact necessary scalar restriction, but the prime-power impossibility is not asserted there. This proof uses exact positive coefficient sums, not a continuous diagonal lower bound or an assumed coefficient distribution.

### Frontier consequence

Every exposed local rank-six branch with t>=2 and k>=3 is now replaced at its supplied budget or impossible in the ternary grammar. The direct replacement in (2) uses the already-established Universal44; the other exclusions are structural. The remaining positive-rank-six cases are dimension one and two-factor branches of dimensions two or three (the t>=4 allocation is excluded by §52). The global necessary total rank>=15 of §54 is preserved; it is not yet improved to sixteen because those cases remain.

**Exact checks.** Independently enumerated 32 parent-before-child forests with sizes2–4, confirming the maximum seven ideals in the five connected non-star labelled size-four cases. For primes2,3,5,7, enumerated 28,049 pairs of subunit constants on respective fixed reciprocal grids of denominator64,81,125,49. Exactly 2,310 pairs gave the candidate (4) lying strictly between zero and one; all had a reduced denominator with an outside prime. Independently cross-multiplied all 2,310 first/diagonal identities. Also checked 20,255 small integer scale triples for the far-edge collision with one repeated component scale; every triple had repeated face sums. These are finite structural controls; the proofs are independent of grid or scale.

```javascript
console.log((()=>{let forests=0,nonstar=0,connectedMax=0,powerPairs=0,properAlpha=0,forbidden=0,diagonal=0,triangleFace=0;function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}function reduced(n,d){let g=gcd(n,d);return[n/g,d/g]}for(let p of [2n,3n,5n,7n]){let D=p===2n?64n:p===3n?81n:p===5n?125n:49n;for(let b=1n;b<D;b++)for(let c=1n;c<D;c++){powerPairs++;let [n,d]=reduced(b*c,D*D),[a,e]=reduced(d*d-n*n,n*d);if(a<=0n||a>=e)continue;properAlpha++;let q=e;while(q%p===0n)q/=p;if(q===1n)throw Error('prime-power alpha');forbidden++; // independently cross-multiply diagonal expression using x=(1-s)/(alpha*gamma), y=(1-s)/(alpha*beta)
let xN=(D*D-b*c)*e,xD=D*a*c,yN=(D*D-b*c)*e,yD=D*a*b;let zN=b*yN*xD*e+c*xN*yD*e+D*a*xN*yN,zD=D*xD*yD*e;if(zN!==zD)throw Error('diagonal identity');diagonal++}}
function parent(p,n){if(p.length===n){forests++;let roots=p.filter(x=>x<0).length;if(n===4&&roots===1&&!p.slice(1).every(x=>x===0)){let N=0;for(let m=0;m<1<<n;m++)if(p.every((x,i)=>x<0||!(m>>i&1)||(m>>x&1)))N++;nonstar++;connectedMax=Math.max(connectedMax,N);if(N>7)throw Error('nonstar')}return}for(let x=-1;x<p.length;x++)parent([...p,x],n)}for(let n of [2,3,4])parent([],n);
for(let a=1;a<=30;a++)for(let b=a+1;b<=40;b++)for(let c=a+1;c<=40;c++){// B two root triangles with radial scales a,c; smallest thin A scale a. Far-edge coefficients pair labels collapse to univariate positions.
let A=[0,a],B=[0,a,c,a+c],D=[0,b],H=new Map();for(let x of A)for(let y of B)for(let z of D)H.set(x+y+z,(H.get(x+y+z)||0)+1);if(Math.max(...H.values())<2)throw Error('unit-face collision');triangleFace++}
return{forests,nonstar,connectedMax,powerPairs,properAlpha,forbidden,diagonal,triangleFace}})());
```


## 57. Injective origin-face descent for projected order polytopes and universal child rank reserves (31 December 2026)

**Literature synthesis and overlap audit at `21a4d0bf2f97b0b0b687fce9aee6de83dd7ad972`.** Checked THEORY.md, both topical indexes, this packet §§40–42,47,50,52–56, canonical asymptotic §§17.145,159–160,165,168, sparse-digit chambers, fixed-defect ranks, canonical digit map, general-tree-state-and-feasibility and weighted normal form. Section 47 establishes the exposed ideal sublattice and singleton vertex property; §52 excludes an injective smaller factor in dimension>=2 in odd radix; §55 supplies strong but star-specific bounds. The new **strict extension** descends from any projected order polytope to an injective origin face while losing at least one kernel dimension per facet restriction. It converts §52 into an arbitrary-poset rank reserve and eliminates the last dimension-three rank-six two-factor allocation.

Primary-source comparison: [R. P. Stanley, *Two Poset Polytopes*, Discrete Comput. Geom. 1 (1986), 9–23](https://math.mit.edu/~rstan/pubs/pubfiles/66.pdf), §1, equations (3a–c), Theorem 1.2 and Corollary 1.3: the order polytope is full-dimensional, its facets are coordinate bounds and cover equalities, its faces correspond to connected compatible partitions, and its vertices are ideal indicators (taking the dual poset in Stanley's filter convention). Those are classical, not new claims. The projected facet/kernel argument below, the quantitative injective-face dimension guarantee, and the arithmetic consequence are independent deductions; no publication priority asserted. [Gao–Lauder, Decomposition of polytopes and polynomials](https://arxiv.org/abs/math/0012099) supplies the Newton/Minkowski context already used in the canonical proof. No fixed numerical target.

### Projection lemma: at least one origin facet drops kernel rank

Let P be any finite poset with r elements; use the lower-ideal order polytope O=conv{1_I:I ideal in P} in R^r. Let A:R^r -> W be linear of rank t>=1 and kernel K of dimension a=r−t>0. Assume a strictly positive linear coordinate weight w (all r entries positive) factors through A. Thus K has no nonzero vector with all entries nonnegative, and the cone of A(O) at the origin is pointed and full-dimensional in W (w is positive on every nonempty ideal image).

The origin-containing facets of O have homogeneous hyperplanes of the form x_i=0 or x_i=x_j, for coordinate lower bounds and cover inequalities, by Stanley §1 (reverse the order convention for lower ideals). Facets x_i=1 do not contain the origin. Let E be the span of normals of those origin-facet hyperplanes that contain K; E is contained in K-perp. We claim

    dim E < t.                                                  (1)

If equality held, E=K-perp, so K=E-perp would be exactly the common solution space of a family of equations x_i=x_j and x_i=0 (with no inhomogeneous terms). This is the space of vectors constant on each connected component of the equality graph, with the blocks meeting any zero equation pinned to zero. Since K is nonzero, some unpinned block remains, and its indicator vector is a nonzero nonnegative member of K. Contradiction. This proof does not use the special shape of the forest or any coefficient array.

Each facet of A(O) containing the origin is exposed by a nonzero supporting functional on W; their normals span W* because its tangent cone is pointed. Pull them back by A* to K-perp. If every such facet's preimage in O were an original facet, all the pulled-back normals would be proportional to normals used in E. This would imply dim E=t, contradicting (1). Therefore at least one origin facet G of A(O) has a preimage F that is a face of O of dimension at most r−2 (it is proper and not a raw facet). Since A(F)=G and F contains zero, the restriction to the span of F has rank dim G=t−1 and kernel dimension

    a_F = dim F−(t−1) <= (r−2)−(t−1) = a−1.                   (2)

Thus an origin facet can always be chosen to decrease both projected dimension and actual linear-restriction kernel dimension, the latter by at least one.

### Face contraction and iterated injective-face guarantee

Every origin-containing face of an order polytope is specified by setting some coordinates to zero and identifying coordinates along tight cover inequalities. No x_i=1 facet can be tight throughout such a face. Remove the zero-pinned block and take the closed equality blocks for the remaining coordinates, with their induced order. By the connected-compatible partition description (Stanley Theorem 1.2), this face is the order polytope of the induced finite quotient poset on these blocks. Concretely its vertices are indicators of lower ideals, lifted to unions of the blocks; the linear embedding sends each new coordinate to the indicator of its block. In the rooted-forest case, the surviving blocks arise by contracting connected tree pieces and removing zero-pinned subtrees, and the order is again a rooted forest. The positive weight on a new coordinate is the sum of the original weights on its block, strictly positive, and still factors through the projected map. The raw ideal coefficient array restricts to a positive array on the new ideals (the face is closed under union/intersection as in §47); no equality of unrelated collected coefficients is assumed.

Apply (2) repeatedly while the restricted kernel is nonzero and the projected dimension is positive. In at most a steps one reaches a projected origin face on whose raw preimage span the coordinate projection is injective, with projected dimension

    t_final >= max(0,t−a).                                      (3)

If the procedure reaches dimension zero, the preimage is just zero by the positive weight, so its kernel is also zero. Each nested projected face is a face of the original projected polytope, and the contracted raw coefficients/weights remain in precisely the stated poset setting. This is a constructive structural lemma: find a projected origin facet whose pulled-back normal lies outside E, take its exact equality blocks, and repeat. Importantly this certifies injectivity on the linear span (not merely no collisions among the currently listed binary labels). It makes no complexity claim about enumerating all facets of a large polytope.

### Arithmetic rank reserves for two factors

For an exposed two-factor normalized almost-unit product H=A_pol B_pol of the canonical reciprocal model, let the common Newton dimension be t>=2 with smaller factor A_pol and strictly larger B_pol, homothetic by canonical §17.159. Each child support is a projected ideal support with positive weights, and its restricted kernel rank is a_A or a_B. Any origin face of either factor restricts the other and H multiplicatively to the same cone face, with unchanged subunit constants and the same strictly ordered homothety ratio. This follows from a supporting functional of one sign on all the supports. Subsequent nested origin-face restrictions preserve that property.

For the smaller child in odd radix, suppose a_A<=t−2. Lemma (3) gives an injective raw-preimage face of dimension>=2. Its restricted support is exactly the ideal-vertex set of a finite quotient poset, with injective projection. All nonzero projected vertices have coefficient one by canonical Newton homothety. If the quotient poset has two minimal elements, the two singleton indicators are independent origin rays and their union is an additional unit position; the restricted product violates the mixed-corner inequality (§41). Otherwise the poset has a unique minimal element, necessarily below every element of the finite poset, so every nonempty ideal includes it. Its coordinate becomes a genuine linear height-one grading (injectivity). The odd-radix height-one obstruction of §52 then rules out the product. This is the injective smaller-factor proof applied to the contracted poset, not an assumption that the original factor is a pyramid.

For the larger child, suppose a_B<=t−1. Lemma (3) gives an injective raw face of dimension>=1. There every origin ray is thin: independent coordinate projection cannot map two distinct nonzero binary vectors to unequal positive scalar multiples of one another. But the larger factor is thick on every origin ray of every nontrivial restricted face, since the two factors must have equal first positive positions and the larger endpoint is strictly further (§41; this first-position argument also holds in dimension one after restriction). Contradiction. This part does not use odd radix.

We obtain the universal two-factor necessary reserve

    a_A >= t−1   (odd radix),      a_B >= t   (all radices),
    d_loc = t+a_A+a_B >= 3t−1      (odd radix).                  (4)

This strengthens the earlier t+3 requirement of §52 in every dimension t>=3 (equal at t=2). It does not need the star-plus-isolates hypothesis of §55; that stronger bound for its special shape remains separate. These are restricted actual linear kernel ranks in the common local quotient; no transfer to an arbitrary unrelated supplied collision matrix is asserted. No attainment of (4) is claimed.

At dimension t=3, (4) forces d_loc>=8, so the previously remaining rank-six dimension-three two-factor allocation (a_A,a_B)=(1,2) is impossible, and the rank-seven dimension-three allocations also disappear. Together with §56, every remaining rank-six configuration is now either dimension one or a dimension-two two-factor branch (a_A,a_B)=(1,3) or (2,2). The global rank>=15 necessary barrier remains in force; these low-dimensional cases must still be addressed before improving it.

**Exact structural controls.** Generated 3,900 full-rank integer projections of finite poset ideal supports in dimensions1–3, with extra raw coordinates, strictly positive first row and random signed remaining rows; arbitrary acyclic parent constraints, not just rooted forests. Enumerated exact projected origin facet normals by perpendiculars/cross products of support ray vectors. For 4,077 rank-drop steps checked 9,526 facets, then independently reconstructed zero/equality blocks from the raw face labels and checked all 9,895 candidate quotient-ideal membership decisions. Every step dropped kernel rank, and all 3,900 terminal faces met (3), 2,491 with positive dimension. These are finite checks of the general face/rank lemma, not tests of a fixed complexity instance. The proof above establishes the result in any dimension.

```javascript
console.log((()=>{let seed=861973;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n}const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),dot=(a,b)=>a.reduce((x,v,i)=>x+v*b[i],0),norm=x=>x.map(v=>v/(x.reduce(gcd,0)||1)),rank=(A,n)=>{let R=[],P=[];for(let v of A){v=v.slice();for(let k=0;k<R.length;k++){let p=P[k];if(v[p])v=norm(v.map((c,j)=>R[k][p]*c-v[p]*R[k][j]))}let p=v.findIndex(x=>x!==0);if(p>=0){R.push(norm(v));P.push(p)}}return R.length};function basisCols(C){let rows=C[0].map((_,i)=>C.map(v=>v[i])),sel=[];for(let i=0;i<rows.length;i++)if(rank([...sel.map(j=>rows[j]),rows[i]],C.length)>sel.length)sel.push(i);return C.map(v=>sel.map(j=>v[j]))}const bits=(m,n)=>Array.from({length:n},(_,i)=>(m>>i)&1),proj=(m,C)=>C[0].map((_,i)=>C.reduce((s,v,j)=>s+((m>>j)&1)*v[i],0));let fixtures=0,steps=0,facetChecks=0,contractedLabels=0,terminals=0,nonzero=0,byDim={};
function descend(C,I){C=basisCols(C);let n=C.length,t=C[0].length,a=n-t,init=t,initA=a,depth=0;while(a>0&&t>0){let S=I.map(m=>proj(m,C)),R=[...new Map(S.filter(x=>x.some(Boolean)).map(x=>[norm(x).join(','),norm(x)])).values()],F=new Map();function tryF(f){if(!f.some(Boolean))return;let s=R.map(x=>dot(x,f));if(s.every(x=>x<=0)){f=f.map(x=>-x);s=s.map(x=>-x)}if(!s.every(x=>x>=0))return;f=norm(f);if(F.has(f.join(',')))return;if(rank(R.filter(x=>dot(x,f)===0),t)!==t-1)return;F.set(f.join(','),f)}if(t===1)tryF([1]);if(t===2)for(let v of R)tryF([v[1],-v[0]]);if(t===3)for(let i=0;i<R.length;i++)for(let j=0;j<i;j++){let x=R[i],y=R[j];tryF([x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]])}let best=null;for(let f of F.values()){let J=I.filter((m,i)=>dot(S[i],f)===0),d=rank(J.map(m=>bits(m,n)),n);facetChecks++;if(d<=n-2&&!best)best={J,d}}if(!best)throw Error('no rank-drop facet');let {J,d}=best,B=new Map();for(let i=0;i<n;i++){let sig=J.map(m=>(m>>i)&1).join('');if(!sig.includes('1'))continue;if(!B.has(sig))B.set(sig,[]);B.get(sig).push(i)}let blocks=[...B.values()];if(blocks.length!==d)throw Error('block dimension');let K=J.map(m=>blocks.reduce((y,b,k)=>y|(((m>>b[0])&1)<<k),0)),KS=new Set(K);let implies=blocks.map((_,i)=>blocks.map((_,j)=>K.every(m=>!(m>>i&1)||(m>>j&1))));for(let m=0;m<1<<d;m++){let ok=implies.every((r,i)=>r.every((v,j)=>!v||!(m>>i&1)||(m>>j&1)));if(ok!==KS.has(m))throw Error('not ideal lattice');contractedLabels++}steps++;depth++;if(!d){t=0;a=0;break}let V=blocks.map(b=>C[0].map((_,j)=>b.reduce((s,i)=>s+C[i][j],0)));C=basisCols(V);I=K;let next=C[0].length;if(next!==t-1||d-next>=a)throw Error('rank decrease');n=d;t=next;a=n-t}if(t<Math.max(0,init-initA)||depth>initA)throw Error('terminal dimension');terminals++;if(t>0)nonzero++}
for(let t of [1,2,3]){byDim[t]=0;for(let z=0;z<1300;z++){let n=t+1+rng(4);if(n>7)continue;let pred=Array.from({length:n},(_,i)=>{let m=0;for(let j=0;j<i;j++)if(rng(5)===0)m|=1<<j;return m}),I=[];for(let m=0;m<1<<n;m++)if(pred.every((v,i)=>!(m>>i&1)||(m&v)===v))I.push(m);let C=Array.from({length:n},()=>[1+rng(5),...Array.from({length:t-1},()=>rng(9)-4)]);if(rank(C,t)!==t)continue;descend(C,I);fixtures++;byDim[t]++}}
return{fixtures,steps,facetChecks,contractedLabels,terminals,nonzero,byDim}})());
```


## 58. Prime-reciprocal sparse triangular obstruction with an additional arbitrary interior-cone term (31 December 2026)

**Literal-one synthesis / overlap audit at `12a6d41df3785bc9f39a88922ef781c740db377b`.** Checked THEORY.md, both topical indexes, this packet §§40–42,52–57, canonical asymptotic §§17.145,159,165,168, sparse-digit chambers, fixed-defect ranks, ranked residue windows, canonical digit/shell map and weighted normal form. Section 52 eliminates the thin triangular three-term factor and the height-one base case; canonical §17.165 proves common support monoids and a valuation-weighted inverse for prime-reciprocal coefficients. The new strict extension eliminates a smaller planar factor with **exactly one extra occupied term anywhere in the relative interior of the origin cone**, whether inside or outside the triangle, when both origin rays are thin. It combines the first off-axis recurrence with divisibility and the strict coefficient-depth grid, not simply vertex counting. No fixed-target or new universal term-count endpoint is asserted.

### Setting and necessary ray equations

Work in a reciprocal radix that is a power of an odd prime p (in particular the canonical ternary). Suppose H=A B is a normalized positive almost-unit rational product as in §17.159, with A the smaller child, homothety ratio L>1, constants alpha,beta in (0,1), and all occupied positive coefficients of H equal one. Suppose A is planar, its two origin rays are thin, and

    A = alpha + X^u + X^v + theta X^w,
    w = c u + d v,     c,d>0,  0<theta<=1,

where u,v are independent ray vectors. The nonzero ray endpoints have coefficient one by homothety. The extra term may be a polygon vertex or a nonvertex. By the common positive support monoid theorem of §17.165, every B exponent is a nonnegative integral combination of u,v,w. Thus on either extreme ray it is an integral multiple of that ray's A endpoint. In particular L is an integer >=2. The endpoint of B has coefficient one, and backwards evaluation of H on the u-ray gives every coefficient

    b_j = sum_(i=0)^(L−j) (−alpha)^i  (0<=j<=L),
    beta=b_0, b_L=1.                                            (1)

As in §52, all these positions really occur: the predecessor coefficient is 1−alpha*b_j>0. By symmetry the same coefficients hold on the other ray.

### Case I: an additional term with a transverse coordinate less than one

If either c or d is less than one, exchange the two axes if necessary and suppose 0<d<1. By the monoid membership, the minimal strictly positive transverse coordinate of A or B is d; B positions in this layer can only be w+j u for j>=0 an integer. Write g_j for their coefficients, absent positions being zero (so g_(-1)=0).

The position w+L u is outside the Newton hull of B=L Newt(A), so g_L=0. Indeed if c+d<=1, the upper u-coordinate of the scaled triangle at transverse height d is L−d < L+c. If c+d>1, the upper boundary at that height lies on the edge from L u to L w, and its u-coordinate is L+c−1, again strictly less than L+c. This argument applies also when w lies on the base of the triangle. For j=0,...,L, the coefficient of H at w+j u is occupied by theta*b_j>0; no v-term contribution is possible, since its transverse coordinate 1 exceeds d. Therefore

    alpha*g_j + g_(j−1) + theta*b_j = 1,   j=0,...,L.           (2)

Backward substitution from g_L=0 and b_j in (1) gives at g_(-1)=0

    theta = S_L/T_L,
    S_L=sum_(j=0)^L (−alpha)^j,
    T_L=sum_(j=0)^L (j+1)(−alpha)^j.                            (3)

For example, inductively g_(L−h)=S_(h−1)−theta*T_(h−1) for h=1,...,L+1. Since 0<theta<=1, necessarily T_L>=S_L>0. If L is odd, S_L=(1−alpha^(L+1))/(1+alpha) has negative derivative for 0<alpha<1, and T_L=S_L+alpha*S_L'<S_L. Thus L is even. In that case S_L=(1+alpha^(L+1))/(1+alpha)>1/2.

Write alpha=u_0/D where D=p^e, e>=1 and gcd(u_0,p)=1. Let S_N=D^L S_L and T_N=D^L T_L be integers. We have gcd(S_N,p)=gcd(S_N,u_0)=1 by looking at the first and last terms of S_N. The identity

    (D+u_0) T_N = D S_N + (L+1) u_0^(L+1)

follows from (1+alpha)T_L=S_L+(L+1)alpha^(L+1). Hence gcd(S_N,T_N) divides L+1. Since theta=S_N/T_N belongs to Z[1/p], the prime-to-p part of T_N must divide L+1.

Set nu=v_p(L+1). If e>nu, the top summand in T_N has valuation nu, while every other summand has valuation at least e; therefore v_p(T_N)=nu. But T_N>=S_N>D^L/2, so its prime-to-p part is greater than

    p^(eL−nu)/2 >= p^L/2 > L+1        (p>=3, even L>=2),

contradiction. If e<=nu, every summand in T_N is divisible by p^e. Since S_N is a p-unit, equation (3) forces v_p(theta)<=−e. This violates the strict Newton valuation grid for a nonzero coefficient of A: canonical §17.159's weighted valuation minimum at the constant implies v_p(A_x)>−e at every nonzero support exponent x (choose a strictly positive generic linear functional on the finite pointed support). The valuation contribution from its positive exponent is strictly positive. Thus both cases are impossible. This strict grid step is essential; the scalar recurrence alone allows alpha=2/3,L=2,theta=7/9, but that theta has denominator depth exceeding the constant's depth.

### Case II: the additional term is not below either unit transverse level

Now c,d>=1. If w=u+v, it is a nonzero Newton vertex of A (coefficient theta=1); §41's unit mixed corner makes H_(u+v)>1. Otherwise w cannot contribute at u+v, whether paired with B's constant or a nonzero B exponent, because at least one coordinate would exceed the target and B lies in the same nonnegative cone. The only positive-positive contributions at u+v are the two pairs of first axis positions. Their weight is 2b_1, and the coefficient is occupied. Thus

    alpha*B_(u+v) + 2b_1 = 1,
    B_(u+v) = (1−2b_1)/alpha >=0.                              (4)

Write alpha=u_0/D as above. By (1), the numerator of 1−2b_1 after multiplying by D^(L−1) is congruent to −D^(L−1) modulo u_0. Since D is coprime to u_0, membership of (4) in Z[1/p] forces u_0=1 (including the possibility B_(u+v)=0, which yields the same congruence). But alpha=1/D<=1/3 gives b_1>=1−alpha>=2/3, so 2b_1>1, contradiction.

Hence no positive almost-unit factor pair over Z[1/p] for odd p admits the stipulated smaller planar factor. The two-ray support restriction is crucial; if the extra A term lies on an origin ray instead, this proof does not apply. Nor is the arity or arbitrary-composite-radix version claimed. In particular, for the rank-six planar allocation (a_A,a_B)=(1,3), a three-vertex chain on the smaller side with both rays thin is now impossible: it has four raw ideals including zero, and either three positive positions as above or just the thin triangular three-term profile previously excluded. The chain case with a thick ray and the richer fork/chain-plus-isolate cases remain. The global necessary rank>=15 result is unchanged.

**Exact controls.** Tested 15,252 rational parameter rows with p in {3,5,7}, denominator depths1–3, and L=2,...,32. Among 1,734 rows whose candidate (3) was in (0,1], exactly one had a reciprocal-prime denominator and it failed the strict depth condition; all others had an outside prime in the denominator. Independently checked 1,443 nonnegative candidate diagonals (4); none were admissible reciprocal-prime values. These checks are finite replay of the scalar necessary equations, not searches over a numerical complexity target or a proof substitute.

```javascript
console.log((()=>{const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;let tests=0,proper=0,lower=0,upper=0,diag=0;for(let p of [3n,5n,7n])for(let e=1;e<=3;e++){let D=p**BigInt(e);for(let u=1n;u<D;u++)if(u%p){for(let L=2;L<=32;L++){let S=0n,T=0n;for(let j=0;j<=L;j++){let q=(-u)**BigInt(j)*D**BigInt(L-j);S+=q;T+=BigInt(j+1)*q}tests++;if(T>=S&&S>0n){proper++;let g=gcd(S,T);if((BigInt(L+1)%g)!==0n)throw Error('gcd');let den=T/g,v=0;while(den%p===0n){den/=p;v++}if(den===1n&&v<e)throw Error('admissible interior coefficient');if(den===1n)lower++;else upper++}let b=0n;for(let j=0;j<L;j++)b+=(-u)**BigInt(j)*D**BigInt(L-1-j);let z=D**BigInt(L-1)-2n*b;if(z>=0n){let N=z*D,Q=D**BigInt(L-1)*u,g=gcd(N,Q);Q/=g;while(Q%p===0n)Q/=p;if(Q===1n)throw Error('diagonal admissible');diag++}}}}return{tests,proper,gridDepthFailures:lower,outsidePrimeFailures:upper,nonnegativeDiagonalFailures:diag}})());
```


## 59. First transverse coset valuation and complete planar rank-one smaller-child elimination (31 December 2026)

**Swarm synthesis / overlap audit at `f2d8724b9d04c29dc660c676ec872f6d087130bc`.** Checked all 20 project chats (19 ordinary, one Work; zero supported sends). Read THEORY.md, both indexes, this packet §§40–42,52–58, canonical asymptotic §§17.159,165,168, sparse-digit and rank-shell packets, digit/shell map, weighted normal form and state/feasibility. Section 58 eliminates a four-term profile when both rays are thin, but its first-layer recurrence assumed a geometric cap. The new **strict extension** obtains the cap by valuation alone, including off-axis congruence classes, adjacent pairs and a short second-degree layer. Combined with the three-vertex positive skeleton list, it excludes every planar rank-one smaller child in ternary. The remaining rank-six planar allocation is (2,2); no global barrier increase yet.

### Exact first-transverse coset identity and valuation-forced degree

Use the two-factor prime-reciprocal normalized setting of §58. Let u be a thin origin-ray endpoint of smaller A and f>=0 a supporting functional with zero set exactly that ray. By common support monoids (§17.165) and the thin-ray argument, the homothety ratio L is integral >=2, and the B-axis coefficients b_j are precisely (1) of §58. Let delta be the minimum positive f-value among A's support. All B exponents on this first transverse layer are an A exponent on the layer plus a nonnegative integer multiple of u (no sum of two off-axis generators can have f=delta). Split the layer into congruence classes modulo Z u; for one class choose its least A position z in the direction of u. Define univariate layer polynomials

    Q(Y)=sum_{j=0}^r A_(z+j u) Y^j,
    G(Y)=sum_{j>=0} B_(z+j u) Y^j,
    C(Y)=sum_{j=0}^L b_j Y^j.

Absent coefficients are zero, Q_0,Q_r>0. All B positions in the class have j>=0 by common monoids. Every contribution to H's class at f=delta uses exactly one axis term and one off-axis term in that class. Thus its polynomial is

    P(Y)=(alpha+Y)G(Y)+Q(Y)C(Y),     P(-alpha)=Q(-alpha) T_L,   (1)

where T_L=sum_{j=0}^L(j+1)(-alpha)^j. P has coefficients 0 or1, with P_0=P_N=1 for N=deg P, and N>=L+r by positivity. Write alpha=u_0/D, D=p^e, in lowest terms. All Q coefficients on support have p-valuations strictly greater than -e by the Newton depth grid, and <=0 since positive reciprocal-prime coefficients are at most one. Consequently the last term of Q(-alpha) has strictly smaller p-valuation than all earlier terms, and

    v_p(Q(-alpha))=v_p(Q_r)−er,
    v_p(P(-alpha))=−eN,
    v_p(T_L)=−eL+nu_T,   nu_T=v_p(D^L T_L)>=0.

The equal valuation in (1) hence implies

    N=L+r,      nu_T=−v_p(Q_r)<e.                               (2)

Indeed if N>L+r, the right-hand valuation would require v_p(Q_r)+nu_T<=−e, impossible. In particular deg G<=L+r−1 without any geometric face estimate; if Q_r=1 then nu_T=0. This identity holds with gaps in Q or P and even if Q(-alpha) is negative (it is nonzero by unique least valuation).

For a **singleton coset** r=0, Q=theta, positivity fills all P positions0,...,L and (1) is precisely theta=S_L/T_L. The divisibility/grid contradiction of §58 Case I applies verbatim, without its former thin-two-ray or geometric boundary assumptions. Thus every nonempty first-transverse coset of A must contain at least two positions in odd prime radix.

### Consecutive pair and short monic layer exclusions

Suppose Q degree1 with both coefficients positive and Q_1=1. Now P contains every position0,...,L+1 and (1) gives Q(-alpha)=S_(L+1)/T_L. Equation (2) gives nu_T=0. Let S_N^{(k)}=D^k S_k and T_N=D^L T_L denote integral scaled polynomials. The identity

    S_N^{(L+1)}=(D+u_0)T_N+(L+2)(−u_0)^(L+1)

shows gcd(T_N,S_N^{(L+1)}) divides L+2 since gcd(T_N,u_0)=1. Membership of Q(-alpha) in Z[1/p] and nu_T=0 forces |T_N|<=L+2. On the other hand |Q(-alpha)|=|Q_0−alpha|<1 and S_(L+1)>=1−alpha>=1/D imply |T_N|>D^(L−1). For L>=3 this exceeds L+2 (D>=3). At L=2 and p=3, T_N mod3 is zero, contradicting nu_T=0; for p>=5 already D>L+2. Thus a consecutive monic pair on the first layer is impossible in odd prime radix.

We will also use the ternary-only short quadratic case Q=1+theta Y+Y^2 with 0<=theta<=1. By L>=2 the intervals from its two endpoints alone cover 0,...,L+2, so P is the entire unit interval. By (1)–(2)

    Q(-alpha)=S_(L+2)/T_L,   nu_T=0,
    S_N^{(L+2)}=D(D+u_0) T_N +
                   [D(L+2)−u_0](−u_0)^(L+1).

Thus |T_N|<=D(L+2)−u_0, since T_N divides the scaled S numerator and is coprime to u_0. But Q(-alpha)>0 and <2, and S_(L+2)>=1/D, giving T_N>D^(L−1)/2. Hence D^(L−2)<2(L+2). For p=3 this excludes L>=5, and the L=2 case violates nu_T=0 as above. At L=3 only D=3,9 remain, and at L=4 only D=3. Exact substitution theta=(1+alpha^2−S_(L+2)/T_L)/alpha gives no subunit-or-unit ternary theta in the ten reduced numerator rows. At L=4,D=3,u_0=2 the only candidate in [0,1] is theta=191/195, whose denominator is inadmissible. The finite replay below records all ten; all other rows either have T_N<=0 or theta outside [0,1]. In particular Q=1+Y^2 is impossible.

### Exhaust the rank-one smaller planar positive skeletons

If t=2,a_A=1, the smaller child has exactly three positive vertices. Root concentration forbids a full antichain. By §40 at least one origin ray is thin. The remaining shapes are a chain of three, a fork, or a two-vertex chain plus isolated root.

**Chain of three.** There are at most three distinct nonzero positions. Relative to a thin ray, if the first transverse layer has a single position, the singleton-coset obstruction applies. If it has two, both other nonzero positions lie on a common line of positive f; the two are the other possible positions and their convex-hull relation is as follows. One is on the other origin ray, the other in the cone interior. If they lie in distinct cosets they each give a singleton. If in one coset, write z,z+r u at that height with z on the other extreme ray, r>=1. But here both origin rays are thin, and the extra position z+r u is in the cone interior (with transverse coordinate equal to the other-ray endpoint); §58 Case II excludes it when r>=1. If the other origin ray is thick instead, the two other positions have distinct transverse heights, so the singleton obstruction applies. Thus every three-vertex chain is excluded (including collected support of size three).

**Chain plus isolated root.** Its projected labels have support set {0,u,v,c,u+c,v+c}, where u,v are the independent cumulative chain positions, and c in their closed cone by §53. If c is on a ray, say c=lambda*u, the other ray v is thin. For lambda<1 the first transverse layer contains c,c+v (a consecutive pair with top vertex coefficient one); for lambda>1 it contains only u; for lambda=1 it contains the collected u and u+v consecutive pair with top coefficient one. Each is excluded. If c is in the cone interior, both u,v rays are thin. Write c=s*u+t*v with s,t>0. If one of s,t<1, use the corresponding thin-ray direction with the other coordinate as the longitudinal coordinate; the first transverse layer consists of c and its translate by that ray endpoint, a consecutive pair with top vertex unit. If s,t>=1 and (s,t)!=(1,1), none of the three extra positions can contribute at u+v; §58's diagonal equation applies unchanged and excludes it. Finally c=u+v gives first transverse layer v,u+v,2u+v with Q=1+theta Y+Y^2: v and 2u+v are Newton vertices, so their coefficients are one. This is the short quadratic case excluded above.

**Fork.** The nonzero points form a translated parallelogram Q0. If Q0 is degenerate then either they span a line not through zero (height-one base, §52), or the Newton dimension is one, impossible. On a thin ray with endpoint u, the parallelogram touches that ray at a single vertex. The other three points can be written u+s,u+t,u+s+t with strictly positive transverse values f(s),f(t)>0. If f(s)!=f(t), the first layer is a singleton; if equal, its two adjacent points are either in different cosets (both singleton), or differ by r u for an integer r>=1. Put v equal to the lower of those two along u. The four nonzero points are then

    u, v, v+r u, 2v+(r−1)u.

The other origin ray is v. The top point v+r u on the first layer is a Newton vertex, so if r=1 the monic consecutive-pair obstruction applies. If r>=3, v is thin and its first transverse layer is just u, impossible. If r=2, the five projected positions are {0,u,v,2u+v,u+2v}; each nonzero one is a Newton vertex. The first layer at v has Q=1+Y^2, impossible by the short quadratic case. This exhausts all forks, including the case of collected collisions in a degenerate parallelogram.

### Consequence and exact replay

Every planar smaller child of rank one is impossible in the normalized ternary model, regardless of the size or shape of the larger child. Thus its rank must be >=2, and the larger rank>=2 by §41. In particular d_loc>=6 for t=2. The rank-six allocation (1,3) is excluded; the only dimension-two rank-six possibility is now (2,2), plus the separate dimension-one cases. The proof also gives generic layer obstructions for larger skeletons with the specified first-layer patterns.

Exact quadratic replay (ten numerator rows; only one candidate lies in [0,1], and fails the reciprocal denominator condition):

```javascript
console.log((()=>{let rows=[];const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;for(let L of [3,4])for(let D of [3,9]){if(L===4&&D===9)continue;for(let u=1;u<D;u++)if(u%3){let S=0n,T=0n;for(let j=0;j<=L;j++)T+=BigInt(j+1)*BigInt(-u)**BigInt(j)*BigInt(D)**BigInt(L-j);for(let j=0;j<=L+2;j++)S+=BigInt(-u)**BigInt(j)*BigInt(D)**BigInt(L+2-j);let n=(BigInt(D)**2n+BigInt(u)**2n)*T-S,d=BigInt(D*u)*T;if(d<0n){n=-n;d=-d}if(n>=0n&&n<=d){let g=gcd(n,d);n/=g;d/=g;let q=d;while(q%3n===0n)q/=3n;if(q===1n)throw Error('quadratic survivor')}rows.push([L,D,u,String(n),String(d)])}}return rows})());
```


## 60. Grouping reserve, corrected zero-rank bound, and exact literal-token scale-lift budget (31 December 2026)

**Exact-state cross-packet reconciliation and overlap audit at `55613ac29e3efb8218ff04d9f9548f02413ed7e9`.** Checked THEORY.md, both topical indexes, this packet §§39–42,46,52–59, state/feasibility §30, canonical asymptotic §§16.1–3,17.109,128–131,145–148,153,159,164,166–168, sparse-digit chambers, fixed-defect ranks, first-collision/reflection and digit/shell map. **Important source correction:** earlier §§39–59 used the eight-zero theorem §17.145, giving z>=9. The canonical result already advances through nine zeros in §17.146 and **ten zeros in §17.148**. Its full exact constant-state/branch proof applies to the same normalized reciprocal ternary forest; the operative necessary condition is z>=11. Reusing this stronger existing theorem is not a new eleven-zero exclusion. The new deductions are an all-arity grouping reserve, the joint rank/zero barrier, and an exact scale-lift DP that distinguishes reciprocal-token budget from actual paid addend budget. The earlier unrestricted paid-budget39 theorem (§17.109) must NOT be silently recast as a node-count39 theorem for arbitrary reciprocal-token forests; free normalization with independently chosen primitive depths is a relaxation of feasible integer leading scales. This audit preserves both results and makes their interface explicit. No numerical target solving.

### Every exposed child pays the two-factor reserve

Let a normalized ternary exposed almost-unit product H=product_{i=1}^k F_i have common Newton dimension t>=2, every constant strictly subunit and each child represented by a positive-skeleton forest as in §40. Let a_i=r_i−t be its restricted internal kernel dimension in the actual local coordinate quotient.

For any child i, group the other k−1 factors into G_i. Both F_i and G_i are positive monic rational polynomials with subunit constants. Their coefficients are <=1: any group coefficient occurs as a contribution to H when the other factor chooses its leading monomial. The grouped support uses the disjoint union of the positive skeletons, and the same pointed quotient, since any internal equal-weight support difference is also a global child-product difference by adjoining the other factors' empty ideals. Canonical §17.159 gives homothety with ordered distinct positive lengths for this two-factor grouping; equality of two complementary group depths would contradict the distinct positive depth-subset-sum theorem (§17.159 part2) in dimension at least two. Thus each grouping satisfies the two-factor hypotheses.

The smaller and larger ternary children both have internal kernel rank at least t by state/feasibility §30, combining the rank descent of §57 and the planar rank-one exclusion of §59. Apply this to the single-child side of each grouping separately, regardless of which side is smaller. Hence

    a_i >= t  for every i,
    d_loc=(k−1)t+sum_i a_i >= (2k−1)t.                           (1)

This is uniform in arity and stronger than §42's earlier capped-arity thick-ray count or the all-star restriction of §55. In arbitrary odd radix the smaller reserve t−1 from §57 and the larger reserve t are still available for each grouping, and give the weaker uniform d_loc>=(2k−1)t−k. In ternary the improved planar theorem removes that loss. No analogous distinct-depth grouping assertion is made for t=1.

### Correct global necessary total collision rank

In a normalized reciprocal ternary unit forest, recursively strip integral unit products and positive-unit roots, and collapse unary zero chains ending at positive roots exactly as in §40. If the remaining exposed unit components all have direct realizations at no greater token-node budget, reassembly does also. Therefore a genuinely cheaper fractional witness has at least one exposed branching unit component not so replaceable. Use z_loc for that component's zero count, r for its positive count, t for its actual positive-quotient Newton dimension and d_loc=r−t. Its actual full rank is D_loc=z_loc+d_loc by §39, embedded in the full forest's actual rank D=z+d_+.

By canonical §17.148 (complete ten-zero elimination), z_loc>=11, not merely nine. Section 54 excludes positive collision rank <=5. Thus d_loc>=6 and

    D >= D_loc >= 11+6 = 17.                                    (2)

In the higher-dimensional exposed case (1) gives D_loc>=11+(2k−1)t; for k>=3 and t>=2 this already means D_loc>=21. The surviving planar rank-six allocation remains (2,2); the dimension-one rank-six cases remain. The global barrier (2) is a rigorous cross-packet strengthening of the older D>=15 claim without purporting to exclude either rank-six case independently.

### Exact scale-lift budget for a fixed reciprocal-token forest

There are two different budgets. The declared normalized reciprocal grammar of §17.128/130 counts q primitive token nodes with independent normalized b_v=3^(-j_v), j_v>=0. A particular integer-power-leading-scale lift using one literal reciprocal addend at each of those fixed nodes must also honor integrality and nondecreasing actual leading scales. This is an exact additional state, not implicit in an arbitrary coefficient-cap check.

Let E_v denote the nonnegative integer exponent of 3 in the actual leading coefficient at node v. Ignoring exterior monomial degrees as in the normalized reduction, powers of three may be multiplied on the selected branch before its addend. Then the necessary and sufficient local conditions for this *fixed skeleton, split-token* lift are

    E_v >= j_v,   E_v >= sum_(children u) E_u.

The first makes the actual integer addend 3^(E_v−j_v), the second allows the product of actual child leading coefficients to be increased to 3^E_v by a nonnegative radix multiplier. Conversely those choices and the original shift give the desired normalized polynomial after dividing by the chosen leading scale. The exact paid addend charge is

    C(3^delta) = 1 if delta=0, and 3*delta if delta>=1.

This is the ordinary known integer complexity of a power of three, not an approximation, using C(1)=1. Multipliers used for leading scale are accounted for by the usual leading-coefficient contribution, not charged as constant additions. The paid-addend charge is nondecreasing in E_v. Therefore the simultaneous least scales

    e_v = max(j_v, sum_(children u) e_u)                           (3)

obtained bottom-up minimize every node's paid charge, since any feasible E_v>=e_v by induction. There is no benefit to raising a child's scale in this fixed skeleton. The minimal paid budget for these split-token lifts is exactly

    b_lift = sum_v C(3^(e_v−j_v)) = q+epsilon,
    epsilon=sum_(v: e_v>j_v) [3(e_v−j_v)−1].                     (4)

In particular epsilon=0 iff j_v >= sum_(children u) j_u at every node, and each nonzero overhead term is at least two. This is a linear-size exact dynamic program with integer labels. It can be used as a failure certificate for a prescribed paid-budget bound on this literal-token skeleton; it does not minimize over regrouping several addends into a larger integer correction or replacing/changing the normalized skeleton. Such regrouping may have lower cost than the split-token lift and requires its own state. Nor does it claim unrestricted intrinsic polynomial or numerical complexity equals (4).

A simple limiting example is the two-node shifted chain with child primitive 1/3^5 and parent primitive 1/3. It costs two reciprocal tokens in the declared grammar, but has least scales 5,5 and paid addend budget 1+C(3^4)=13 in this fixed split-token lift. One must not use a paid-addend screen on that declared node count.

### Paid-budget and rank can now be safely intersected

For an exposed unit component with q=z_loc+r=D_loc+t and a fixed split-token lift which would strictly improve its direct cost, the paid budget b_lift>=40 by canonical §17.109's completed **paid normalized budget39** theorem. Under the extraction hypotheses of the canonical ordinary polynomial grammar, that theorem resolves all first fractional splits through paid budget39; it does not exclude smaller arbitrary reciprocal-token counts. Applying (4) gives the exact necessary joint screen

    D_loc+t+epsilon >=40.

Combine with z_loc>=11, (1) and (2). For t>=2, k>=2,

    D_loc >= max(17, 11+(2k−1)t, 40−t−epsilon),
    2k D_loc+(2k−1)epsilon >= 40(2k−1)+11.                     (5)

For t=1 the necessary budget inequality is D_loc+epsilon>=39, along with D_loc>=17. Thus the all-arity joint bound 4D_loc+3epsilon>=131 holds for genuine improving **split-token lifts** (for t=1 it follows from 3(D_loc+epsilon)+D_loc>=117+17). This does not use a false bound on q independent of epsilon.

For zero-overhead lifts we can make a further exact refinement. With epsilon=0, (5) already gives D_loc>=33 at k=2 and D_loc>=36 for k>=3; t=1 requires D_loc>=39. If D_loc<=34 then necessarily k=2, and (D_loc,t,b_lift) is one of (33,7,40), (34,6,40), (34,7,41). The smaller child's r_A>=2t>=12 by (1). At paid budget40 the only unresolved groups *without using a term-count cap* from canonical §17.153's all-ratio screen are (3,5;23,151),(3,5;14,187),(3,5;10,233),(3,5;22,155), with smaller paid budget x<=10. At paid budget41, §17.166 part2's twelve pre-term-cap groups have maximum smaller factor budget x<=11 (read the maximal-x column before any term-cap mass filtering). Every retained positive vertex costs at least one addition in a zero-overhead lift, so x>=r_A, contradicting these peak upper bounds. Therefore

    D_loc >=35 for every genuinely improving zero-overhead split-token lift.    (6)

All uses of the budget40/41 peak lists above precede the later term-count cap and so do not assume <=42 or43 terms. In the arbitrary reciprocal-token setting, only (1)–(2) apply unconditionally. In particular (6) is **not** a global minimum rank35 for arbitrary forest witnesses. The distinction is important for future automated searches: retain epsilon as a paid-lift state, or use the declared-only bound when no paid-lift model is given.

**Exact controls.** For 1,200 random fixed reciprocal forests through six vertices, primitive denominator exponents 0..5, independently computed every feasible finite leading-scale state with child-scale sum knapsacks, versus the least-scale formula (3). All 48,927 states' per-subtree minima (4,161 subtrees) agreed with the minimal scale lift; 602 forests had zero overhead and 598 positive overhead. Independently enumerated the integer constraints (5) and the pre-term-cap peak checks for several overhead caps. Necessary low-rank floors for overhead caps 0,2,4,5,8,12,16,20,24 are respectively 35,33,31,30,27,24,21,18,17. These are relaxed necessary floors, not attainment or a numerical target computation; for each candidate D below the floor t is bounded by (5). Replay:

```javascript
console.log((()=>{let seed=12387;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}let fixtures=0,states=0,zero=0,nonzero=0,totalE=0,controls=0;for(let z=0;z<1200;z++){let n=1+rnd(6),p=Array.from({length:n},(_,i)=>rnd(i+1)-1),j=p.map(()=>rnd(6)),N=j.reduce((a,b)=>a+b,0),E=Array(n),cost=Array(n),dp=Array(n);for(let i=n-1;i>=0;i--){let C=p.map((v,k)=>v===i?k:-1).filter(k=>k>=0),q=C.reduce((s,k)=>s+E[k],0);E[i]=Math.max(j[i],q);let delta=E[i]-j[i];cost[i]=(delta?3*delta:1)+C.reduce((s,k)=>s+cost[k],0);let K=Array(N+1).fill(Infinity);K[0]=0;for(let c of C){let T=Array(N+1).fill(Infinity);for(let a=0;a<=N;a++)for(let b=0;a+b<=N;b++)T[a+b]=Math.min(T[a+b],K[a]+dp[c][b]);K=T}let m=Infinity;dp[i]=K.map((a,e)=>{m=Math.min(m,a);return e<j[i]?Infinity:m+(e===j[i]?1:3*(e-j[i]))});if(Math.min(...dp[i])!==cost[i]||dp[i][E[i]]!==cost[i])throw Error('lift min');states+=N+1}let r=p.map((v,i)=>v<0?i:-1).filter(i=>i>=0),g=r.reduce((s,i)=>s+cost[i],0),min=r.reduce((s,i)=>s+Math.min(...dp[i]),0);if(g!==min)throw Error('forest');fixtures++;controls+=n;if(g===n)zero++;else nonzero++;totalE+=g-n}let tab=[];for(let cap of [0,2,4,5,8,12,16,20,24]){let lower=100;for(let D=17;D<50;D++)for(let t=1;t<=40;t++){if(t>=2&&D<11+3*t)continue;for(let e=0;e<=cap;e++){if(e===1||e===3)continue;let b=D+t+e;if(b<40)continue;if(t>=2&&b===40&&2*t>10)continue;if(t>=2&&b===41&&2*t>11)continue;lower=Math.min(lower,D)}}tab.push([cap,lower])}return{fixtures,states,controls,zero,nonzero,totalE,tab}})());
```


## 61. Monoid-atom corner rigidity and complete seven-vertex antichain rank-six elimination (31 December 2026)

**Swarm / cross-lane overlap audit at `77a0713aef83e26948c5c3f7cdde8a5e9cd08da2`.** Checked all 20 project records (19 ordinary, one Work, no supported sends). Read THEORY.md, both indexes, this packet §§40–42,46–47,52–60, canonical asymptotic §§17.130–148,159–160,165,168, fixed-defect ranks, sparse-digit/cube rigidity, canonical digit/shell map and exact state/feasibility. Section 42 supplies the origin-ray component overlap inequality, §46 identifies the singleton Boolean algebra in whole-unit antichains, and §17.165 supplies support monoids. The new strict step replaces the origin-ray minima by **all indecomposable additive support generators**, giving a one-generator obstruction for exposed antichains. It combines with a finite, complete generator-form enumeration (not a coefficient or numerical-target search) to close the seven-positive-vertex antichain case of rank six. Non-antichain dimension-one cases and the planar (2,2) allocation remain; the global D>=17 bound from §60 is not yet increased.

### Monoid-atom overlap inequality

Let H be the almost-unit child product of an exposed normalized positive-scalar forest, with constant gamma in (0,1), all other occupied coefficients one, original positive-skeleton forest P and formal ideal array c(I)>0 satisfying the log-supermodular inequality of §42. Let M be the additive monoid generated by the nonzero projected ideal images, with positive weight on every coordinate image. An atom a of M means a nonzero element not expressible as x+y with x,y nonzero in M. Every such atom lies in the actual occupied support. Any ideal representing an atom is confined to one root component: if it encompassed two different components, its two nonempty restrictions would give a positive decomposition of the atom.

For distinct atoms a,b, define m_R and n_R as the total coefficient masses of their representing ideals in root component R, so sum_R m_R=sum_R n_R=1, since H_a=H_b=1. For ideals I,J representing a,b in DIFFERENT components, their intersection is empty and union is an ideal representing a+b. The map of such ordered pairs to unions is injective: the two components are visible in the union, and the component weight a versus b is distinguished because a!=b. By log-supermodularity c(I)c(J)<=gamma*c(I union J). Summing all such pairs gives

    gamma * H_(a+b) >= 1−sum_R m_R n_R.

In particular the common-root overlap condition is

    sum_R m_R n_R >= 1−gamma >0.                                (1)

Unlike the earlier ray-minimum bound, (1) applies also to nonextreme atoms of the numerical or projected monoid, without any ray geometry, coefficient-depth or prime-radix assumption. Terms in both atoms' supports can collide, and the argument uses their genuine masses.

If P is an antichain, each root component is a single coordinate; two different atoms cannot share one component since it has only one positive support position. The right-hand overlap in (1) vanishes, contradiction. Thus an exposed almost-unit product with positive antichain skeleton has exactly one monoid atom, and all its positive weights are positive integral multiples of it. Indeed the finite generating set of positive weights generates M; decomposing any generator which is not an atom into smaller positive members terminates by positive numerical weight (bounded below by the minimum generator). For integral numerical weights, after primitive gcd compression the unique atom is 1. For multiple-dimensional projected support distinct directions cannot be generated by one atom, recovering the higher-dimensional antichain obstruction. The proof here applies even without the prime-radix monoid inverse.

### Complete finite enumeration at r=7, actual positive quotient dimension one

Consider a dimension-one exposed whole-unit component with seven positive vertices, all incomparable. Its actual positive collision rank is six, and its support agrees with the almost-unit H before the outer zero-chain constant is restored. Section 46 proves that exactly two raw subset labels have singleton fibers (the empty and the full set). For the desired direct replacement, support size <=44 is already covered by canonical §17.168. We need only the case of >44 distinct positions, primitive positive integer weights w_1<=...<=w_7, rank six, and exactly two singleton labels. By (1) the primitive minimum w_1=1.

The following finite form enumeration is complete for those conditions; it does **not** presume a bound for the largest weight.

1. Process each successive distinct-weight group in increasing order, with multiplicity g. If its multiplicity is one, its singleton subset must have a distinct alternative representation (it is neither empty nor full). Positivity forces that representation to use only earlier, strictly smaller weights. If the new value occurs several times, it may either be represented by a nonempty earlier subset or introduced as a new formal base variable. Introduce a new base only for g>=2. The first group therefore introduces a base with at least two copies, and there are at most three bases in seven vertices. The enumeration allows introducing a base even when a representation happens to exist, a safe enlargement.
2. Enumerate all compositions of seven into these multiplicities and all nonempty earlier subset-form sums as choices for the new group, or a new base e_j when allowed. Store each weight as a nonnegative integer vector in three formal base coordinates (unused coordinates zero). The resulting form templates are finite since there are at most seven slots. No relation between the formal bases is guessed yet; actual equalities/order are checked after numerical reconstruction.
3. If k bases were introduced, their forms occur among the weights, so the map from the seven raw coordinates to the base-form space has rank k. Let V be the actual six-dimensional span of equal-weight binary subset differences. Its image in form space has dimension at least 6−(7−k)=k−1 and lies in the hyperplane orthogonal to the positive base values. Hence precisely k−1 independent relation normals from differences of distinct subset-form sums determine the positive base ratios. At k=1 use base1. At k=2 enumerate primitive positive perpendiculars to each mixed-sign difference normal; at k=3 enumerate cross products of all pairs of distinct mixed-sign difference normals, retaining positive vectors up to sign. This necessarily includes the actual primitive weight ratio. All arithmetic is integral.
4. Evaluate each returned template, require strict increase between grouped values, normalize all weights by their gcd, and deduplicate. Build the exact 128-subset fiber table; retain >44 positions, exactly two singleton labels and rank six (integer row elimination of actual equal-weight differences). Finally apply (1): discard weights which do not have primitive minimum 1.

This exhaustive construction has 3,630 one-base templates, 2,418 two-base templates, 33 three-base templates; 76,407 relation-normal tests, 8,943 ordered template evaluations and 6,051 distinct primitive weight vectors. There are **408** candidates after the support/singleton/rank filter. Of these, 30 have primitive minimum >1 and violate the monoid-atom theorem; the remaining **378 all have full interval support** {0,1,...,N−1}. The complete count does not require checking realization of any of these arrays by positive coefficients, since the exclusions and direct replacements apply to all survivors.

For an interval of N positions, a direct forest of cost at most 2 floor(log2 N) is obtained by splitting even N into the direct sum of a half-length interval and {0,N/2}, and deleting the minimum for odd N. With seven positive vertices N<=128, so cost<=14. By the canonical ten-zero exclusion §17.148 a genuinely improving exposed component would require z>=11 and hence at least 18 total token nodes. These intervals therefore all admit no-greater-budget direct replacements. Combining with Universal44 shows **every dimension-one rank-six antichain exposed unit component is directly replaceable**, retaining exactly the normalized ternary assumptions.

**Replay and counterexample distinction.** The following enumeration is an exact finite certificate for the poset/weight necessary conditions. Without the one-atom filter there really are noninterval high-support arrays: e.g. weights (2,2,3,3,4,14,23) have 46 occupied positions and exactly two singleton labels, but they have two monoid atoms 2 and3, so no compatible exposed almost-unit antichain root is possible. The rank or singleton filter alone cannot make the interval conclusion. No exponent-specific numerical integer complexity test occurs.

```javascript
const R=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),norm=v=>{let g=v.reduce(gcd,0);return g?v.map(x=>x/g):v},key=x=>x.join(','),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],uniq=v=>[...new Map(v.map(x=>[key(x),x])).values()];
let templates=new Set(),counts=[0,0,0,0],relChecks=0,ordered=0,rawCandidates=new Set(),passing=new Map();function sums(W){let S=[[0,0,0]];for(let w of W)S=uniq([...S,...S.map(x=>add(x,w))]);return S}
function rank(rows){let R=[],P=[];for(let v of rows){v=v.slice();for(let k=0;k<R.length;k++){let p=P[k];if(v[p])v=norm(v.map((x,j)=>R[k][p]*x-v[p]*R[k][j]))}let p=v.findIndex(x=>x!==0);if(p>=0){P.push(p);R.push(norm(v))}}return R.length}
function evaluate(W,A,groups){let w=W.map(v=>dot(v,A));if(w.some(v=>v<=0))return;let j=0,last=0;for(let g of groups){if(w[j]<=last)return;last=w[j];j+=g}ordered++;let G=w.reduce(gcd,0);w=w.map(v=>v/G);let k=key(w);if(rawCandidates.has(k))return;rawCandidates.add(k);let M=new Map();for(let m=0;m<128;m++){let x=w.reduce((a,b,i)=>a+((m>>i&1)?b:0),0);if(!M.has(x))M.set(x,[]);M.get(x).push(m)}if(M.size<=44||[...M.values()].filter(x=>x.length===1).length!==2)return;let rows=[];for(let l of M.values())for(let m of l.slice(1))rows.push(w.map((_,j)=>(m>>j&1)-(l[0]>>j&1)));if(rank(rows)!==6)return;passing.set(k,[...M.keys()].sort((a,b)=>a-b))}
function finalize(W,k,groups){let sig=W.map(key).join(';');if(templates.has(sig))return;templates.add(sig);counts[k]++;if(k===1){evaluate(W,[1,0,0],groups);return}let S=sums(W),D=new Map();for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){let v=norm(sub(S[i],S[j]));if(!v.some(x=>x>0)||!v.some(x=>x<0))continue;if(v.find(x=>x)<0)v=v.map(x=>-x);D.set(key(v),v)}let R=[...D.values()];if(k===2){for(let v of R){relChecks++;let a=[Math.abs(v[1]),Math.abs(v[0]),0];if(a[0]&&a[1])evaluate(W,a,groups)}}else{let A=new Map();for(let i=0;i<R.length;i++)for(let j=0;j<i;j++){relChecks++;let a=norm(cross(R[i],R[j]));if(a.every(x=>x>0)||a.every(x=>x<0)){if(a[0]<0)a=a.map(x=>-x);A.set(key(a),a)}}for(let a of A.values())evaluate(W,a,groups)}}
function recurse(W,k,rem,groups){if(!rem){finalize(W,k,groups);return}let S=sums(W).filter(v=>v.some(Boolean));for(let g=1;g<=rem;g++){if(!W.length&&g<2)continue;if(g>=2&&k<3){let v=[0,0,0];v[k]=1;recurse([...W,...Array(g).fill(v)],k+1,rem-g,[...groups,g])}for(let v of S){if(W.some(w=>key(w)===key(v)))continue;recurse([...W,...Array(g).fill(v)],k,rem-g,[...groups,g])}}}
recurse([],0,7,[]);return{counts,relChecks,ordered,candidates:rawCandidates.size,passing:[...passing.entries()]}})();
const admissible=R.passing.filter(([v])=>v.split(',')[0]==='1');
if(admissible.some(([v,S])=>S.some((x,i)=>x!==i))) throw Error('noninterval survivor');
console.log({templates:R.counts,relationTests:R.relChecks,ordered:R.ordered,candidates:R.candidates,passing:R.passing.length,discarded:R.passing.length-admissible.length,intervals:admissible.length});
```


## 62. Complementary origin-ray face bases and bounded positive-support predecessor paths (31 December 2026)

**Bounds / exact-state overlap audit at `5ffee615954b5bd69238e43ebb20585e28377d9d`.** Checked THEORY.md, both topical indexes, this packet §§40–42,47,50,52–61, canonical asymptotic §§17.130–131,159–161,165,168, sparse-digit chambers, fixed-defect ranks, digit map, state/feasibility §30 and weighted normal form. Prior §57 proved rank-dropping facet descent, state §30 preserves actual normalized forests on exposed faces, and §17.165 proves common generated monoids and p-adic word-price bounds for prime-reciprocal factors. The new strict extension combines exact equality-block face spans with an incidence determinant: the critical four-coordinate larger child has two complementary two-block ray faces and a unimodular coordinate basis. A separate positive-convolution predecessor bound gives degree-ratio limits in terms of the actual face support size in any reciprocal radix. Together these reduce the remaining planar rank-six allocation to a small explicit normal-form family. No fixed integer target or improved global rank threshold yet.

### Independent projected faces have disjoint raw face spans

Let O be the lower-ideal order polytope of an r-element finite poset, and A its pointed projection with strictly positive coordinate weight w factored through it, as in §57. For an origin-containing exposed face G of A(O), its preimage F is a face of O with origin. Its linear span L_F consists of all vectors constant on each free connected equality block, zero on the pinned block (Stanley §1; §57). The free block indicators form a nonnegative disjoint-support basis.

Suppose two such projected faces have linear spans intersecting only in zero. Then L_F1 and L_F2 also intersect only in zero. Indeed their intersection consists of the solutions of the combined homogeneous equality/zero equations, so is itself a block-constant space with some pinned blocks. If nonzero it contains the nonnegative indicator of an unpinned equality block. But every vector in that intersection projects into both projected face spans and hence lies in ker A, which has no nonzero nonnegative vector because of the strictly positive w. Contradiction. Thus

    span F1 intersect span F2 = {0}.                            (1)

In particular if t=2, let F1,F2 be the preimages of the two origin radial edges. Both ranks are one, and if a ray is thick then its preimage uses at least two free blocks (one block gives only zero and one positive label). Write r_i=dim F_i. Their kernel spaces are independent by (1), so a child of total internal kernel rank a satisfies

    (r_1−1)+(r_2−1) <= a.                                      (2)

This holds irrespective of collected label collisions. For the larger factor in a two-factor almost-unit planar product, both rays are thick by §41. If it has the minimal possible internal rank a=2 (§57), then each ray preimage has exactly two free blocks, and the two spans are complementary in its entire four-coordinate space. In particular each ray restriction has at most four occupied support positions: either a two-block chain (three raw ideals) or a two-block antichain (four raw ideals, possibly collected).

### Unimodular two-ray basis and exact small-family parametrization

In the complementary four-coordinate case, form T whose four columns are the indicators of the two free blocks of F1 followed by those of F2. They are independent by (1). Every row has at most one 1 in each two-column group. Change the signs of the last two columns: the transpose is now an oriented graph incidence matrix with one omitted ground vertex, since each column has at most one +1 and at most one -1; a single nonzero column is the edge to ground. It is totally unimodular. For completeness, any square subdeterminant with a column of at most one nonzero expands to a smaller one, and if all columns have both entries their column sums vanish so the determinant is zero. Since T has full rank,

    det T=+1 or -1,   T^(-1) integral.                          (3)

Choose positive coordinates p,q for the images of the first ray's free blocks, and r,s for the second ray's free blocks. In axes along those rays, every raw ideal indicator m projects exactly to

    x = (p,q,0,0) T^(-1) m,
    y = (0,0,r,s) T^(-1) m.                                    (4)

The primitive positive weights of the original coordinates are the sum x+y of those two coordinates after choosing each axis normalized by the given positive functional. Formula (4) is an integral parametrization in four positive scalar weights. It is an exact geometric normal form, not an assumption of disjoint raw ray blocks across the two faces. For both factors' joint actual coefficients, the parameters still need homothety, coefficient and common-monoid tests.

The next finite shape screen is now simple and exact at the geometry level. For each parent-before-child four-vertex forest enumerate all two-dimensional raw faces containing zero by selecting cover-equality/leaf-zero constraints and extracting the corresponding ideal sets. Retain ordered-up-to-swap pairs whose ideal sets meet only at empty; reject singular T. Require that the projections by (4) lie in the nonnegative quadrant and that each coordinate vanishes exactly on its assigned opposite raw face. Require positive p,q,r,s and positive x+y for each original coordinate. All these nonzero tests are homogeneous strict linear inequalities with integral coefficients, and the zero tests are exact linear identities. Scaling the four parameters converts the finitely many >0 tests to >=1; exact Fourier–Motzkin elimination proves feasibility or failure. This validates the support geometry but not almost-unit coefficients. Finally apply the necessary distinguished-root cone condition of §53: one original root component must contain a nonempty ray ideal on each ray, since its cone spans both origin rays.

Exact enumeration over all 24 parent-before-child labelled four-vertex forests gives 169 two-block origin faces and 191 candidate unordered pairs with only the empty label in common; 46 are singular, 59 more infeasible under the inequalities, and 86 geometrically feasible. The root-cone concentration test leaves 74. Their counts by number of raw root components and ray-face shapes (C=chain, A=antichain) are

    #roots      CC    CA    AA
       1        28     0     0
       2         0    28     6
       3         0     0    12
       4         0     0     0

All nonsingular T in this replay have determinant ±1 as required. Counts refer to labelled forest/face pairs, not inequivalent unlabeled coefficient solutions. This is a finite exact **geometric superset** of all potential larger factors of internal rank two in the planar product. No remaining feasible geometric shape is asserted to have compatible reciprocal coefficients.

### Independent predecessor-chain bound in any positive almost-unit product

Suppose H=A_pol B_pol has subunit constants and all other occupied coefficients one. For any nonzero exponent y in B_pol's support, H_y is occupied. The contribution from the constant of A_pol times B_y is strictly less than one, so there must be another positive contribution A_x B_(y−x) with x nonzero. Positivity of the common weight ensures this predecessor y−x has strictly smaller weight. Iterating terminates at the constant, and chooses a descending chain of distinct B support positions. Consequently every B exponent is a sum of at most |supp B_pol|−1 nonzero A exponents. No prime-radix arithmetic is needed, and within any origin face each step stays on that face, since its supporting functional is nonnegative on the cone.

If B is the larger Newton factor with scale ratio L>1, on any origin ray its endpoint has weight L times A's endpoint. Since each predecessor step on the ray has weight at most A's endpoint, at least ceil(L) distinct nonzero B positions occur on that ray. Distinct rays share only zero. Writing M for the number of origin rays, we obtain

    |supp B_pol| >= 1+M ceil(L).                                (5)

In the rank-two planar larger-child normal form above, each contracted ray face has at most three nonzero positions, so L<=3; if either ray face is a chain, L<=2. If A has any thin ray then by common monoids (or simply the predecessor proof restricted to that ray) L is an integer, so it is 2 or3, and exactly2 in the chain case. This specializes the general all-ratio algebraic state to a small finite ratio list without bounding the denominator depths.

A further implementation-ready consequence: if the smaller factor support comes from r_A original positive coordinates, every B position admits a form vector over those coordinates with entries in [0,n_B−1], n_B=|supp B|, since each A ideal has a binary indicator. Choose such a bounded form vector for each B root-to-vertex path position. B's original positive shifts are differences of adjacent path forms; their integer coordinates over the A-shift basis have absolute values <=n_B−1. Thus for full local collision rank r_A+r_B−t the image of its collision space under the form map (identity on A coordinates) has rank r_A−t, and is generated by relation rows with coordinate magnitudes <=1+r_B(n_B−1). In the dimension-one case, choose r_A−1 independent rows and take their cofactors. The primitive positive A shift vector has each coordinate bounded by

    [sqrt(r_A−1) * (1+r_B(n_B−1))]^(r_A−1)                      (6)

for r_A>=2, by Hadamard, and the one-coordinate case uses primitive shift1. B shifts follow by the bounded form differences (expressing all shifts over A also proves the full integer gcd equals the gcd of A shifts). This supplies a finite word-form/primitive-ratio search with no dependence on actual numerical exponent gaps or denominator depth. In prime radix, the inverse-depth price of §17.165 can independently shorten the word limit when it is smaller. The necessary support rules are not sufficient for coefficient realizability; after choosing an exact support pattern, the bounded primitive-label algorithm (§17.130) or the finite rank-polynomial atlas (§49) supplies the appropriate coefficient test with its own hypotheses and caps.

### Frontier and validation

For the remaining rank-six planar allocation (a_A,a_B)=(2,2), the larger child is now restricted to the 74 labelled geometric face-pair records above, with L<=3 (and <=2 whenever one ray chain occurs). If both factors are thick on both rays, the same complementary basis theorem applies to A. The non-antichain one-dimensional cases remain separate. The global D>=17 from §60 is unchanged. This is an exact structural reduction, not a statement that all 74 records are reciprocal-feasible.

The exact enumeration and Fourier–Motzkin replay below verifies the stated counts and inverse determinants. The linear block-space proof and predecessor argument establish general completeness of the reductions; no numerical integer-complexity instance was tested.

```javascript
console.log((()=>{const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=x=>{let g=x.reduce(gcd,0);return g?x.map(v=>v/g):x},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),bits=m=>Array.from({length:4},(_,i)=>(m>>i)&1);function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))),0)}function inv(A,d){return A.map((_,i)=>A.map((_,j)=>(i+j)%2?-det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))/d:det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))/d))}
function feasible(ineq,dim){let R=[...new Map(ineq.map(x=>[x.join(','),x])).values()];for(let k=dim-1;k>=0;k--){let P=R.filter(x=>x[k]>0),N=R.filter(x=>x[k]<0),Z=R.filter(x=>x[k]===0).map(x=>x.filter((_,i)=>i!==k));for(let p of P)for(let n of N)Z.push(norm(p.map((a,i)=>a*(-n[k])+n[i]*p[k]).filter((_,i)=>i!==k)));let M=new Map();for(let v of Z){if(v.slice(0,-1).every(x=>!x)){if(v.at(-1)>0)return false;continue}let k=v.slice(0,-1).join(',');if(!M.has(k)||v.at(-1)>M.get(k).at(-1))M.set(k,v)}R=[...M.values()]}return true}
let forests=0,faces=0,pairs=0,singular=0,eqReject=0,lpReject=0,accepted=0,patterns={},concentrated=0,types={},bothChain=0,oneChain=0;function test(p){forests++;let I=[];for(let m=0;m<16;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let constraints=[];for(let i=0;i<4;i++){if(p[i]>=0)constraints.push(m=>(m>>i&1)===(m>>p[i]&1));if(!p.includes(i))constraints.push(m=>!(m>>i&1))}let FF=new Map();for(let f=0;f<1<<constraints.length;f++){let J=I.filter(m=>constraints.every((q,i)=>!(f>>i&1)||q(m)));let blocks=new Map();for(let i=0;i<4;i++){let s=J.map(m=>m>>i&1).join('');if(s.includes('1'))blocks.set(s,(blocks.get(s)||0)|(1<<i))}if(blocks.size===2)FF.set(J.join(','),{J,blocks:[...blocks.values()]})}let F=[...FF.values()];faces+=F.length;let mcount=0;for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){let A=F[i],B=F[j];if(A.J.some(m=>m&&B.J.includes(m)))continue;pairs++;let X=[...A.blocks,...B.blocks],T=bits(0).map((_,i)=>X.map(m=>m>>i&1)),d=det(T);if(!d){singular++;continue}if(Math.abs(d)!==1)throw Error('not unimodular');let V=inv(T,d);let ok=true,ineq=[[1,0,0,0,1],[0,1,0,0,1],[0,0,1,0,1],[0,0,0,1,1]];for(let m of I){let x=V.map(row=>dot(row,bits(m))),u=[x[0],x[1],0,0],v=[0,0,x[2],x[3]];for(let [vec,Z]of [[u,B.J],[v,A.J]])if(Z.includes(m)){if(vec.some(Boolean))ok=false}else ineq.push([...vec,1])}if(!ok){eqReject++;continue}for(let l=0;l<4;l++)ineq.push([...V.map(row=>row[l]),1]);if(!feasible(ineq,4)){lpReject++;continue}accepted++;mcount++;let roots=p.map((v,i)=>{while(p[i]>=0)i=p[i];return i}),good=[...new Set(roots)].some(root=>[A,B].every(F=>F.J.some(m=>m&&roots.every((v,i)=>!(m>>i&1)||v===root))));if(good){concentrated++;let rt=A.J.length===3&&B.J.length===3?'CC':A.J.length===3||B.J.length===3?'CA':'AA',key=p.filter(v=>v<0).length+':'+rt;types[key]=(types[key]||0)+1}}let k=p.filter(x=>x<0).length;patterns[k]=(patterns[k]||0)+mcount}
function rec(p){if(p.length===4){test(p);return}for(let j=-1;j<p.length;j++)rec([...p,j])}rec([]);return{forests,faces,pairs,singular,eqReject,lpReject,accepted,patterns,concentrated,types}})());
```


## 63. Short-ray rigidity and complete planar positive-rank-six elimination (31 December 2026)

**Literature synthesis / overlap audit at `52626d0573618a6abdfff24fecea95db5d26075d`.** Checked THEORY.md, both topical indexes, this packet §§40–42,52–62, canonical asymptotic §§17.159–161,165,168, sparse-digit chambers, fixed-defect ranks, canonical digit map and exact state/feasibility §30. Section 62 supplies the 74 complementary two-block face pairs, and §59 excludes smaller rank one. Canonical §17.165 gives common monoids; §62 gives a positive predecessor path without the prime restriction. The strict extension proves an arbitrary-positive-rational short-ray coefficient theorem for a larger child with a two-block ray face, then uses the exact unimodular face basis to eliminate the entire remaining planar rank-six allocation. Literature comparison: [Lev–Smeliansky, On addition of two distinct sets of integers, Acta Arithmetica 70 (1995), 85–91](https://matwbn.icm.edu.pl/ksiazki/aa/aa70/aa7016.pdf) treats cardinality and diameter of sumsets, already used in §17.161. [Coven–Meyerowitz, Tiling the integers with translates of one finite set](https://arxiv.org/abs/math/9802122) concerns disjoint translates and mask polynomial tilings. Neither alone asserts these coefficient-level obstructions for products with fractional constants; the following short-ray identities are direct positive-convolution deductions. No fixed target, no assertion of unrestricted integer-complexity exactness.

### Short-ray theorem: a larger two-block face forces a binomial smaller ray

Restrict an exposed two-factor almost-unit product to a common origin ray. This gives positive one-dimensional factors A,B with constants alpha,beta in (0,1), monic endpoints, A strictly shorter than B, every nonconstant product coefficient one. Their positive supports have the same first point s by §41, and the same generated monoid by the positive predecessor argument in §62 (or the prime-reciprocal inverse of §17.165). Suppose B's raw ray preimage has two free positive blocks. By state §30 its coefficient profile is a two-vertex chain or a two-vertex antichain (with any attached zero nodes integrated).

**Case 1: B has just two nonzero positions.** Write B=beta+b X^s+X^n, n>s. Since A's endpoint is shorter than n, the monoid condition implies every A position is a multiple of s (no term can use the larger generator n), and n is also an integer multiple of s. For every occupied positive exponent x of A, the product coefficient at n+x receives only the monic B-leading contribution A_x: all earlier B terms end at most deg A+s<n+s. It follows that every A positive coefficient is one. If A has any positive index i*s beyond its first, the H-coefficient at that index forces the preceding index (i−1)*s of A to be present, since otherwise beta<1. Thus beta+b=1. But H_s=beta+alpha*b=1, contradiction. Consequently A is binomial. Equation (1) of §58 (or the elementary backwards ray recurrence) then gives n=2s and homothety ratio L=2.

**Case 2: B has three distinct nonzero positions.** A two-block chain cannot give this; a two-block antichain has support {0,s,t,s+t} with 0<s<t. Write

    B = beta+b X^s+c X^t+X^(s+t),   0<b,c<=1.

Its two singleton labels and full label obey log-supermodularity, so beta>=bc. The common monoid and smaller endpoint imply A's support is a subset of {0,t} union the nonnegative multiples of s strictly below s+t. We first show t/s is integral.

If t/s is not an integer, t is a monoid atom and occurs in A. The coefficient at s+2t is then solely A_t, so A_t=1. If c=1, H_t=beta+alpha=1 forces both A_s and b equal one from H_s, contradicting beta>=bc. Thus c<1. In H_{2t} the self-term A_t B_t=c needs another contribution. The only possible additional term is b A_(2t−s): the complement t−s of B's leading exponent is not in A's monoid below t, and A itself ends below s+t<2t. Existence of that additional term requires 2t−s to be an integer multiple of s below s+t. Hence t=3s/2. Then A_{2s} is present and is the leading unit, making 2t's equation b+c=1. At s+t the coefficient is alpha+b+c A_s=1, giving alpha=c(1−A_s). At t and s the coefficients satisfy beta+alpha*c=1 and beta*A_s+alpha*b=1. Substitute b=1−c, A_s=1−alpha/c, beta=1−alpha*c: the last equation gives

    alpha+1 = 1/c+2c >= 2 sqrt(2) >2,

contradiction. Thus t=l*s for an integer l>=2.

Rescale s to 1, so deg B=l+1 and A has integer degree m<=l. If b<1 and m<=l−2, H_(m+1)=b<1, impossible. Thus m=l−1 or l, with every positive A term through l−1 occupied by the backwards predecessor (starting from A_1>0, b*A_(i−1)<1 forces A_i). If b=1, m cannot be below l: at H_l the sole alpha*c contribution is <1 if m<=l−2, and the additional leading A_(l−1)=1 makes it >1 if m=l−1. Hence m=l. At H_(2l) we have c+A_(l−1)=1; since beta>=bc=c and beta<1, the preceding coefficient is positive. A gap before it below l cannot restart, since beta*A_i alone is <1. Again every position1,...,m is occupied. We have therefore proved that A is an interval support of length m+1 with m=l−1 or l, and H's support is the full interval through m+l+1 by Minkowski addition.

Write a_i for the occupied A coefficients, a_m=1 and a_0=alpha. Read the equations from the high end: for j<l the coefficient at m+l+1−j gives a_(m−j)+c a_(m−j+1)=1 whenever the displayed index exists. This sets a_(m−1)=1−c, a_(m−2)=1−c+c^2 as applicable. For m=l−1 the latter formula also holds at m=2: the position n contains alpha+c a_1 only. At low indices 1<=i<l the formula is beta*a_i+b*a_(i−1)=1.

- If m=l−1>=2, the equations at m and m−1 are beta+b(1−c)=1 and beta(1−c)+b(1−c+c^2)=1. Subtracting (1−c) times the first from the second forces b=1. But H_l includes b*a_m+alpha*c=1+alpha*c, contradiction.
- If m=l>=4, compare the equations at m−1 and m−2 using the first three reverse coefficients (j=1,2,3<l). Their difference gives beta=b c, and substituting yields b=1. H_1 then reads alpha+c a_1=1, whereas H_(l+1) reads alpha+c a_1+b=1, contradiction.
- If m=l=2, set a=a_1=1−c from H_4. The equations H_3,H_2,H_1 are alpha+a c+b=1, beta+a b+alpha c=1, beta a+alpha b=1. Subtract the latter two: b(alpha+c−1)=c(beta+alpha)>0. Since 0<c<1 this forces b>c. But H_3 gives b=1−alpha−c+c^2<c^2<c, contradiction.
- If m=l=3, set d=a_2=1−c, a=a_1=1−c+c^2. Equations H_2 and H_3 give beta*d+b*a=1 and beta+b*d+alpha*c=1. Subtract d times the latter from the former: b*c−alpha*c*d=c, i.e. b=1+alpha*d>1, contradiction.

The only remaining m=l−1=1 has l=2. Hence A is binomial and B has ray support {0,s,2s,3s}, with L=3.

This proves the general short-ray theorem: **if the larger ray face has a two-block realization, the smaller ray is thin, and the only possible length scales are 2 (three B positions) or 3 (four B positions).** The coefficient/LSM theorem itself uses no prime-valuation bound.

### Exact planar rank-six face and lattice sieve

By §§57,59–60, the sole ternary dimension-two local rank-six allocation is two factors with internal ranks (2,2), four positive vertices each. For the larger side B, §62 proves its two ray preimages are complementary two-block spaces with unimodular block matrix T, and enumerates all 74 root-concentrated geometric records. The short-ray theorem now forces **both** A rays to be thin, with independent endpoints u,v and common L either 2 or3. In the coordinate basis u,v:

- For L=2, each B face's two free block images have length one on its ray. This holds for a chain (successive positions 1,2) or an antichain (two equal block weights giving support 0,1,2).
- For L=3, each B face must be an antichain with block lengths 1 and2 in some order. A chain cannot realize four positions.

Hence the integral inverse T^-1 determines the entire positive-coordinate projection of B in **integer** u,v coordinates, by exactly one choice per face pair at L=2 or four choices at L=3 when both faces are antichains. No continuous ratio inside B remains. Require the recorded exact ray preimages and nonnegative quadrant placement of all B ideal images. Require existence of a strictly positive weight functional on all B original coordinate images; in u,v coordinates this means some lambda>0 with lambda*x+y>0 at each original coordinate vector (x,y). Intersect the exact rational lower/upper bounds on lambda; strict comparisons are made by integer cross multiplication.

By the predecessor-path/monoid theorem (§62), every position of A is a sum of B's integer coordinate support vectors and hence lies on the same integer lattice. Homothety makes its hull exactly (1/L) Newt(B). Therefore every vertex of Newt(B) must have both coordinates divisible by L. These are necessary exact divisibility tests independent of any primitive denominator assignments.

The exhaustive geometry replay has 146 choices from the 74 records (74 at L=2 and72 at L=3); all pass the stipulated ray/quadrant checks, 16 fail strictly positive weight feasibility, 116 more fail vertex divisibility, and **14** remain (8 at L=2 and6 at L=3). In every one of these records, the larger hull is precisely

    conv{(0,0),(L,0),(0,L)}.

Consequently A has the standard unit lattice triangle for its Newton hull, and its integer support can contain only (0,0),(1,0),(0,1), all vertices. Its factor is exactly alpha+X^u+X^v. Section 52's odd-radix thin triangular obstruction excludes it. This removes every remaining planar rank-six branch. The ray theorem and integer squeeze are independent of the finite raw coefficient possibilities inside the B forest, so none have been assumed attainable.

### Frontier refinement

Thus **all positive-rank-six exposed components of Newton dimension >=2 in ternary are directly replaceable or impossible**: higher dimensions and higher arities have already been eliminated in §§56–60, and the planar (2,2) case is closed above. At dimension one §61 closes the full-antichain seven-vertex case; the only remaining rank-six cases are non-antichain seven-vertex skeletons of dimension one. The global D>=17 necessary bound remains until these are removed. The new short-ray theorem may be used elsewhere whenever the larger ray preimage has at most two free blocks. It is not itself an unrestricted unit-support exactness theorem.

**Exact replay.** Reconstruct the 74 geometric records by the complete four-vertex forest/face enumeration and exact Fourier–Motzkin feasibility from §62, then execute the integer ray assignment, strict rational positive-weight and convex-hull divisibility checks. All surviving hulls match the triangle claimed above. The ray coefficient theorem is proved algebraically, not inferred from a finite coefficient grid.

```javascript
console.log((()=>{const rec=((()=>{const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=x=>{let g=x.reduce(gcd,0);return g?x.map(v=>v/g):x},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),bits=m=>Array.from({length:4},(_,i)=>(m>>i)&1);function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))),0)}function inv(A,d){return A.map((_,i)=>A.map((_,j)=>(i+j)%2?-det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))/d:det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))/d))}
function feasible(ineq,dim){let R=[...new Map(ineq.map(x=>[x.join(','),x])).values()];for(let k=dim-1;k>=0;k--){let P=R.filter(x=>x[k]>0),N=R.filter(x=>x[k]<0),Z=R.filter(x=>x[k]===0).map(x=>x.filter((_,i)=>i!==k));for(let p of P)for(let n of N)Z.push(norm(p.map((a,i)=>a*(-n[k])+n[i]*p[k]).filter((_,i)=>i!==k)));let M=new Map();for(let v of Z){if(v.slice(0,-1).every(x=>!x)){if(v.at(-1)>0)return false;continue}let k=v.slice(0,-1).join(',');if(!M.has(k)||v.at(-1)>M.get(k).at(-1))M.set(k,v)}R=[...M.values()]}return true}
let forests=0,faces=0,pairs=0,singular=0,eqReject=0,lpReject=0,accepted=0,patterns={},concentrated=0,types={},records=[],bothChain=0,oneChain=0;function test(p){forests++;let I=[];for(let m=0;m<16;m++)if(p.every((a,i)=>a<0||!(m>>i&1)||(m>>a&1)))I.push(m);let constraints=[];for(let i=0;i<4;i++){if(p[i]>=0)constraints.push(m=>(m>>i&1)===(m>>p[i]&1));if(!p.includes(i))constraints.push(m=>!(m>>i&1))}let FF=new Map();for(let f=0;f<1<<constraints.length;f++){let J=I.filter(m=>constraints.every((q,i)=>!(f>>i&1)||q(m)));let blocks=new Map();for(let i=0;i<4;i++){let s=J.map(m=>m>>i&1).join('');if(s.includes('1'))blocks.set(s,(blocks.get(s)||0)|(1<<i))}if(blocks.size===2)FF.set(J.join(','),{J,blocks:[...blocks.values()]})}let F=[...FF.values()];faces+=F.length;let mcount=0;for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){let A=F[i],B=F[j];if(A.J.some(m=>m&&B.J.includes(m)))continue;pairs++;let X=[...A.blocks,...B.blocks],T=bits(0).map((_,i)=>X.map(m=>m>>i&1)),d=det(T);if(!d){singular++;continue}if(Math.abs(d)!==1)throw Error('not unimodular');let V=inv(T,d);let ok=true,ineq=[[1,0,0,0,1],[0,1,0,0,1],[0,0,1,0,1],[0,0,0,1,1]];for(let m of I){let x=V.map(row=>dot(row,bits(m))),u=[x[0],x[1],0,0],v=[0,0,x[2],x[3]];for(let [vec,Z]of [[u,B.J],[v,A.J]])if(Z.includes(m)){if(vec.some(Boolean))ok=false}else ineq.push([...vec,1])}if(!ok){eqReject++;continue}for(let l=0;l<4;l++)ineq.push([...V.map(row=>row[l]),1]);if(!feasible(ineq,4)){lpReject++;continue}accepted++;mcount++;let roots=p.map((v,i)=>{while(p[i]>=0)i=p[i];return i}),good=[...new Set(roots)].some(root=>[A,B].every(F=>F.J.some(m=>m&&roots.every((v,i)=>!(m>>i&1)||v===root))));if(good){concentrated++;let rt=A.J.length===3&&B.J.length===3?'CC':A.J.length===3||B.J.length===3?'CA':'AA',key=p.filter(v=>v<0).length+':'+rt;types[key]=(types[key]||0)+1;records.push({p:p.slice(),I:I.slice(),A:A.J,B:B.J,blocks:X,V,rt})}}let k=p.filter(x=>x<0).length;patterns[k]=(patterns[k]||0)+mcount}
function rec(p){if(p.length===4){test(p);return}for(let j=-1;j<p.length;j++)rec([...p,j])}rec([]);return{forests,faces,pairs,singular,eqReject,lpReject,accepted,patterns,concentrated,types,records}})()).records;const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),bits=m=>Array.from({length:4},(_,i)=>m>>i&1),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],key=a=>a.join(',');function hull(S){S=[...new Map(S.map(x=>[key(x),x])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(P){let H=[];for(let x of P){while(H.length>1&&cross(sub(H.at(-1),H.at(-2)),sub(x,H.at(-1)))<=0)H.pop();H.push(x)}return H.slice(0,-1)}return [...half(S),...half([...S].reverse())]}let total=0,badface=0,badw=0,baddiv=0,survivors=0,byL={};for(let f of rec)for(let L of [2,3]){if(L===3&&f.rt!=="AA")continue;let W=L===2?[[1,1,1,1]]:[[1,2,1,2],[1,2,2,1],[2,1,1,2],[2,1,2,1]];for(let w of W){total++;let C=f.p.map((_,i)=>[w[0]*f.V[0][i]+w[1]*f.V[1][i],w[2]*f.V[2][i]+w[3]*f.V[3][i]]),S=f.I.map(m=>[dot(C.map(v=>v[0]),bits(m)),dot(C.map(v=>v[1]),bits(m))]);if(S.some(([x,y],i)=>x<0||y<0||((x===0)!==f.B.includes(f.I[i]))||((y===0)!==f.A.includes(f.I[i])))){badface++;continue}let lo=[0,1],hi=null,ok=true;for(let [x,y]of C){if(x<0){if(y<=0)ok=false;let q=[y,-x];if(!hi||q[0]*hi[1]<hi[0]*q[1])hi=q}else if(x>0){let q=[-y,x];if(q[0]*lo[1]>lo[0]*q[1])lo=q}else if(y<=0)ok=false}if(!ok||(hi&&lo[0]*hi[1]>=hi[0]*lo[1])){badw++;continue}let H=hull(S);if(H.some(v=>v.some(x=>x%L))){baddiv++;continue}if(H.length!==3||H.some(v=>![[0,0],[L,0],[0,L]].some(w=>key(v)===key(w))))throw Error('nontriangle survivor');survivors++;byL[L]=(byL[L]||0)+1}}return{records:rec.length,total,badface,badw,baddiv,survivors,byL}})());
```


## 64. Binomial-component removal and exact arity/shape census for the final one-dimensional rank-six frontier (31 December 2026)

**Literal-one synthesis / overlap audit at `d0fca274689ca31b8fb31d6fe632bfe828debec6`.** Checked THEORY.md, both topical indexes, this packet §§40–42,46,53,56,59–63, canonical asymptotic §§17.2,143,148,159,165,168, fixed-defect ranks, ranked residue windows, sparse-digit chambers and digit/shell map, state/feasibility §30. Canonical §17.2 already forces a progression in a two-factor split with a binomial; its original paid-budget comparison is not used here. The new specialization to arbitrary exposed arity uses the weak reciprocal-token node price, then combines the exact arity-general unit bound of §56, root concentration and §53's repeated-position bound to enumerate all remaining small forest partitions. This is a complete shape/count screening theorem, not a coefficient-feasibility claim. No fixed-target solving.

### A binomial child yields a direct weak-budget removal

Suppose an exposed k-factor almost-unit product includes a child with precisely two support positions, hence a binomial alpha+X^s. Group every other child into a normalized monic factor B. Its coefficients are at most one by positivity and leading-unit transport, and its constant beta lies in (0,1). The predecessor-support theorem of §62 for this two-factor grouping implies every position of B is a nonnegative integer multiple of s. If the degree of B is Ls, backwards from its leading coefficient1 the coefficient of the almost-unit product at j*s gives B_((j−1)s)=1−alpha*B_(j*s)>0 for all j from L down to1. Thus all and only positions 0,s,...,Ls occupy B, and restoring the unit constant gives the full progression 0,s,...,(L+1)s. This proves the support conclusion without using the paid-addend estimate of §17.2.

For a positive skeleton with r vertices there are at most 2^r collected positions. A progression of N positions has direct cost at most 2 floor(log2 N) by even-length direct doubling and odd-length minimum deletion. Thus its direct cost is <=2r (and can be smaller by the exact interval grade §17.143). Every exposed unit component with z>=r is therefore replaced at its supplied q=z+r reciprocal-node budget. In particular a bad exposed rank-six dimension-one component has r=7,z>=11 by the ten-zero theorem §17.148, so it cannot have a binomial child. Any child with exactly one positive vertex is binomial (zero integration preserves its two support positions). Hence each child has at least two positive vertices.

The full antichain case is already solved in §61 and all dimension>=2 rank-six cases in §63. The remaining dimension-one rank-six case has a non-antichain seven-vertex positive skeleton with arity/size partition exactly one of

    2+5,    3+4,    2+2+3.

No k>=4, 1+6 or other singleton-child composition remains. This is a weak-budget argument independent of any paid-scale lift.

### Exact count screen: nineteen remaining unlabelled forest tuples

For a candidate child forest P_i, let M_i=number of raw ideals, and U_i=max over its roots u of the number of raw ideals including u. By the root concentration theorem §53, any coefficient-one formal raw ideal of that subunit factor must contain a common positive root; all coefficients are <=1. If m_i is collected support size and p_i is number of collected unit coefficients, each singleton unit label must be among those <=U_i, while there are at most M_i−m_i nonsingleton fibers. Since the constant is subunit,

    p_i <= min(m_i−1, U_i+M_i−m_i).

Also m_i<=M_i, m_i>=3 (else binomial), and m_i>=1+height(P_i) because a maximal ancestor path gives a strictly increasing sequence of positions. With M=product m_i, P=product p_i, §56 gives |supp H|<=floor((M+P+1)/2). Independently, at every nonzero exponent of the union of factor supports there is a product contribution consisting of one positive coefficient times the other subunit constants; thus the label needs >=2 representations. There are at least max_i(m_i)−1 such occupied positions, so

    |supp H| <= M−max_i m_i+1.

Take the minimum of the two upper bounds for every integer m_i in the allowed range, and then the maximum over those ranges. If this conservative maximum is <=44, the canonical Universal44 gives replacement of the exposed unit component at no greater budget. We did not assume availability of an arbitrary p_i value, simultaneous attainability of caps, or generic weights.

Enumerating the unlabelled rooted forest shapes on sizes 2,3,4,5 (respectively 2,4,9,20) via sorted rooted-parenthesis encodings gives the following exact shape counts. The all-antichain tuple in each partition has already been handled and is omitted:

    partition    non-antichain tuples   eliminated by <=44   remaining
    2+5                   39                   32               7
    3+4                   35                   26               9
    2+2+3                 11                    8               3

Here parentheses encode a root enclosing its sorted child shapes, () is a leaf, and concatenation is an unordered root forest. The remaining list with their conservative maximum H support:

```
2+5      ()() + (())()()()            64   m=4,24
2+5      ()() + (()())()()            56   m=4,20
2+5      ()() + (())(())()            48   m=4,18
2+5      ()() + (()()())()            52   m=4,18
2+5      ()() + (()()()())            50   m=4,17
2+5      (()) + ()()()()()            64   m=3,32
2+5      (()) + (())()()()            49   m=3,24
3+4      ()()() + (())()()            64   m=8,12
3+4      ()()() + (()())()            56   m=8,10
3+4      ()()() + (())(())            48   m=8,9
3+4      ()()() + (()()())            52   m=7,9
3+4      (())() + ()()()()            64   m=6,16
3+4      (())() + (())()()            52   m=6,12
3+4      (())() + (()())()            46   m=6,10
3+4      (()()) + ()()()()            56   m=5,15
3+4      (()()) + (())()()            46   m=5,12
2+2+3    ()() + ()() + (())()         56   m=4,4,6
2+2+3    ()() + ()() + (()())         48   m=4,4,5
2+2+3    (()) + ()() + ()()()         56   m=3,4,8
```

These nineteen shape tuples are necessary profiles, not nineteen realizations. In particular the displayed m values are maximizers of the relaxed count bound, not the only allowed actual support sizes. This is a complete arity/non-antichain shape reduction, before further monoid-atom/reciprocal constraints, and does not yet improve the global D>=17 lower bound. It gives a small exact frontier for subsequent coefficient or support analysis.

**Replay.** Enumerate each rooted forest through size5 by parent-before-child arrays; canonical parentheses remove duplicates. Enumerate all raw ideals to calculate M_i, U_i and the height lower bound; enumerate every allowed integer collected size tuple and compute the two bounds. The shape counts and surviving records above reproduce exactly. No numerical integer-complexity target is tested.

```javascript
console.log((()=>{function sh(p){function t(i){return '('+p.map((v,j)=>v===i?t(j):'').filter(Boolean).sort().join('')+')'}return p.map((v,i)=>v<0?t(i):'').filter(Boolean).sort().join('')}let lists={};for(let n=2;n<=5;n++){let H=new Map();function rec(p){if(p.length===n){let k=sh(p);if(H.has(k))return;let I=[];for(let m=0;m<1<<n;m++)if(p.every((v,i)=>v<0||!(m>>i&1)||(m>>v&1)))I.push(m);let u=Math.max(...p.map((v,i)=>v<0?I.filter(m=>m>>i&1).length:0));H.set(k,{shape:k,p,M:I.length,U:u,min:Math.max(3,1+Math.max(...p.map((_,i)=>{let h=1;for(let j=p[i];j>=0;j=p[j])h++;return h})))});return}for(let v=-1;v<p.length;v++)rec([...p,v])}rec([]);lists[n]=[...H.values()]}let parts=[[2,5],[3,4],[2,2,3]],rows=[],summary={};for(let part of parts){let k=part.join('+'),count=0,screen=0,antichain=0,max=0,remaining=[];function rec(ch){if(ch.length===part.length){if(ch.every(a=>a.p.every(x=>x<0))){antichain++;return}count++;let best=0,att=[];function sizes(M){if(M.length===ch.length){let prod=M.reduce((s,x)=>s*x,1),u=M.reduce((s,x,i)=>s*Math.min(x-1,ch[i].U+ch[i].M-x),1),b=Math.min(Math.floor((prod+u+1)/2),prod-Math.max(...M)+1);if(b>best){best=b;att=M.slice()}return}for(let i=ch[M.length].min;i<=ch[M.length].M;i++)sizes([...M,i])}sizes([]);max=Math.max(max,best);if(best<=44)screen++;else remaining.push([ch.map(a=>a.shape),best,att]);return}for(let v of lists[part[ch.length]]){if(ch.length&&part[ch.length]===part[ch.length-1]&&v.shape<ch.at(-1).shape)continue;rec([...ch,v])}}rec([]);summary[k]={count,screen,antichain,max,remaining:remaining.length};rows.push(...remaining.map(x=>[k,...x]))}return{shapes:Object.fromEntries(Object.entries(lists).map(([k,v])=>[k,v.length])),summary,rows}})());
```


## 65. Two-atom antichain child constant price and a four-zero reserve (31 December 2026)

**Swarm / cross-lane overlap audit at `c2071e856fcd818461e95e2ace51a4d4f1464385`.** Checked all 20 active project records (19 ordinary, one Work, zero supported sends). Read THEORY.md, both indexes, this packet §§42,53,56,60–64, canonical §§17.140,145–148,159,165,168, state/feasibility §§28–30, sparse-digit/cube rigidity, fixed-defect ranks and the digit map. The preceding work gives monoid-atom root overlap and the short-ray closure; the following **strict extension** charges the constant of a particular surviving small child using its exact two-atom coefficient equations and two-node laminar hierarchy, then obtains a necessary lower zero count in ternary. The nineteen shape tuples of §64 are not assumed feasible; no fixed-target computation or universal rank-threshold increase.

### Quantitative two-root atom corner for arbitrary positive scalars

In an exposed almost-unit product, select any child that has exactly two incomparable positive vertices, and group the others into B as in §60. Suppose the common support monoid has two distinct atoms a,b. By the predecessor/common-monoid theorem every factor generates that same monoid, so this child has projected support {0,a,b,a+b}, with a,b distinct and indecomposable in the common monoid (each atom must be one of its two coordinate weights). Write

    A = alpha + x X^a + y X^b + X^(a+b),    B_0=beta.

Here alpha,beta in (0,1), x,y in (0,1], and log-supermodularity of the two-root coefficient array gives xy<=alpha. Let u=B_a,v=B_b. The atom equations are beta*x+alpha*u=1 and beta*y+alpha*v=1, since no positive-positive sum gives either atom. In particular x,y>=(1−alpha)/beta=:l. The coefficient at a+b includes beta+x*v+y*u (and possibly alpha*B_(a+b)), hence

    beta + (x+y−2 beta*x*y)/alpha <=1.                           (1)

Set d=sqrt(x*y), so l<=d<=sqrt(alpha). Since x+y>=2d, the lower bound for the left side is beta+(2d−2 beta*d^2)/alpha, a concave quadratic in d. Its minimum on that interval is at an endpoint. At d=sqrt(alpha) it equals 2/sqrt(alpha)−beta>1. Thus the lower endpoint must satisfy (1):

    beta + 2(1−alpha)/beta <=1,
    alpha >= 1−beta(1−beta)/2 >= 7/8.                            (2)

Furthermore x,y must both be strictly below one. If x=1 then y<=alpha. For beta<=1/2 the left side of (1) is >=beta+1/alpha>1. For beta>1/2 it decreases in y, so even at y=alpha it is 1+1/alpha−beta>1. Interchange x,y for the other case. These are real scalar constraints, independent of radix and of how many grouped factors constitute B.

### Exact minimum zero reserve in ternary

In the reciprocal ternary forest, the two-root child above has the exact formal coefficients alpha,x,y,1. Since A is not a binomial, a product with no connecting zero-frontier cluster between its two positive roots would split into two binomials (hierarchy reconstruction, state §28). Flattening those into the exposed product forces progression support by §64, contrary to the common monoid having two atoms. Thus one nonsingleton frontier cluster is necessary. Its collapsed normalized primitive, and the two positive collapsed primitives, are

    z=alpha−xy>0,   x,   y.

By state §29 the exact minimum node price compatible with this formal coefficient table is m_3(x)+m_3(y)+m_3(z), where for subunit positive scalars m_3 is the finite ternary digit mass. Here z<1 and x,y<1. We prove this sum is >=6.

If it were <=5, all three digit counts are positive. A subunit value of digit mass <=1,2,3 is at most 1/3,2/3,7/9 respectively; in mass2 the next distinct value after 2/3 is at most4/9, and in mass3 the next after7/9 is at most19/27. With two positive collapsed values of mass at least1, the following exhaustive allocations bound alpha=xy+z:

- If both x,y mass1, then z has at most mass3. To meet alpha>=7/8 the only possibility is x=y=1/3,z=7/9, yielding alpha=8/9 (any next lower choice gives <=22/27).
- If x or y has mass2 and the other mass1, z has at most mass2. Again the only possibility is {x,y}={2/3,1/3},z=2/3, alpha=8/9 (the next options give <=22/27).
- If both x,y mass2, alpha<=4/9+1/3=7/9. If one has mass3 and the other mass1, alpha<=7/27+1/3. These exhaust the allocations of total<=5; smaller masses are included.

The second displayed possible profile violates (1) directly: beta+(1−4beta/9)/(8/9)=9/8+beta/2>1. For x=y=1/3, alpha=8/9, atom coefficient bounds u,v<=1 require beta>=1/3, while (2) in its exact pre-optimization form (1) gives 3/4+3beta/4<=1, so beta=1/3. Then A's denominator depth is2 and B's depth1; Newton homothety §17.159 forces A to be the larger factor by ratio2. But its two-root antichain support has two distinct monoid atoms and three nonzero positions. The short-ray theorem §63 (in dimension one use the whole factor as its ray) makes a two-block larger factor's smaller side binomial, impossible when the common monoid has two atoms. Thus no allocation of total<=5 works.

Consequently this specific two-positive antichain child in a two-atom exposed product needs at least six original primitive nodes, i.e.

    z_child >=4.                                                (3)

This node bound applies to normalized ternary reciprocal forests; an arbitrary real coefficient price does not acquire that digit cost.

### Consequences for the rank-six frontier

The screen applies to every antichain child with two positive vertices among the nineteen tuples of §64 whenever the common monoid has two atoms, also in the three-factor case by grouping the complementary factors. In particular a rank-six exposed shape with two such children requires >=8 zero shifts just in those children. For total zero count11, at most three zeros remain for the outer chain and any third child. Using the earlier necessary true-branch outer chain length L>=2 from §17.145, the L=2 option requires the third child to have <=1 zero: zero zeros gives a pure reciprocal <=1/3, incompatible with the L=2 branch constant >=5/9 (apart from the pure reciprocal branch already ruled out). One zero gives exactly two raw constant tokens and an even numerator; the parity-conditioned branch count for even L in §17.147 forbids any even child count. Hence with two atoms and both two-positive antichain children a rank-seventeen witness (z=11,d_loc=6) must have **L=3, exactly four zeros in each of those children, and no zeros in the third child**. This is a conditional small subcase reduction, not its elimination. The general one-atom case, other shapes, and larger zero budgets remain; the global D>=17 theorem is unchanged.

**Exact controls.** Enumerated 73,015 scalar grid tuples at denominators6,9,12,27 satisfying x,y>=l and xy<=alpha. All 1,304 tuples passing (1) satisfy (2) (finite minimum 8/9 on these grids). This checks the real numerical inequality, not sufficiency of the coefficients or the tree model. The exact digit-cost arguments above handle arbitrary ternary depth. Replay:

```javascript
console.log((()=>{let total=0,feasible=0,min=[1,1],boundChecks=0;for(let D of [6,9,12,27])for(let A=1;A<D;A++)for(let B=1;B<D;B++){let low=Math.ceil(D*(D-A)/B);for(let x=low;x<=D;x++)for(let y=low;y<=D;y++){if(x*y>A*D)continue;total++;if((x+y)*D*D-2*B*x*y>A*(D-B)*D)continue;feasible++;if(2*A*D<2*D*D-B*(D-B)||8*A<7*D)throw Error('constant bound');boundChecks++;if(A*min[1]<min[0]*D)min=[A,D]}}return{total,feasible,min,boundChecks}})());
```


## 66. Root-profile convolution with exact laminar interaction and repeated-atom screens (31 December 2026)

**Swarm synthesis / overlap audit at `4f230f181546879033355506b4441ae9178001d5`.** Inspected all 20 project records (19 ordinary, one Work, zero supported sends). Checked THEORY.md, both topical indexes, this packet §§42,61–65, canonical asymptotic §§17.145–148,159,165, state/feasibility §§28–31, structural reconstruction, weighted normal form, sparse-digit rigidity, fixed-defect ranks and the digit map. Section 42 gives LSM; §61 treats two DISTINCT monoid atoms; state §28 recovers every formal coefficient from sibling marginals and laminar strengths. The following strict synthesis groups entire root profiles rather than individual vertices, supplies an exact projected convolution and its simultaneous multiset-atom minorant, and gives a one-atom pure-complement exclusion independent of the two-atom assumption of state §31. No fixed numerical exponent solving; the general rank17 frontier is not closed.

### Exact projected root convolution

Use the positive skeleton P and coefficient c(I) of state §28, gamma=c(empty)>0, with arbitrary positive primitive scalars and a common strictly positive functional on positive coordinate shifts. For each skeleton root R let P_R be its descendant component, and
```
U_R(X)=sum_(nonempty ideals J of P_R) c(J) X^w(J).
```
Here c(J) is measured in the FULL skeleton, with all other components absent. For an ideal I let S be its occupied root components, I_R=I intersect P_R, and J_S the ideal consisting just of the roots in S. Formula (1) of state §28 shows
```
c(I) = c(J_S) product_(R in S) c(I_R)/c({R}).                 (1)
```
Indeed every zero frontier below a positive root is hit exactly according to its own component; every frontier above positive roots is hit according only to S. The same holds for the positive-node factors k_v. Dividing out the root-only coefficient separates all within-component contributions. Consequently
```
H(X) = sum_(S subset roots) c(J_S) product_(R in S) U_R(X)/c({R}).
     = gamma sum_S [product_(root-frontier clusters C)
          lambda_C^(|S intersect C|-1_(S intersects C))]
                     product_(R in S) U_R(X)/gamma.          (2)
```
The second identity follows from the root sibling version of state §28's formula (2), since ell_R=c({R})/gamma. All quantities are strictly positive, and collisions are summed, not discarded. Root-frontier clusters form a laminar hierarchy. A leaf R evaluated at a scalar t gives P_R(t)=1+t U_R/gamma; a nonsingleton cluster C with immediate child pieces D gives
```
P_C(t)=1+(product_D P_D(t lambda_C)-1)/lambda_C.
```
The top-level pieces are multiplied at t=1, then multiplied by gamma. The recursion follows by separating the empty root selection from all nonempty selections, for which one factor lambda_C is removed. It evaluates (2) using only tree-size many sparse polynomial products after obtaining the U_R, without enumerating all root masks. It is not a polynomial bound in the degree or size of the resulting sparse support.

### Joint atom minorant and repeated-atom concentration

Delete every term in every U_R except ordinary indecomposable positive atoms a of the actual support monoid, writing m_(a,R) for the retained coefficient mass. An atom is represented within a single root component (§61). Positivity and (2) imply the entire resulting polynomial is a coefficientwise lower bound on H. In particular, for ANY multiset of atoms with multiplicities n_a and total size s, its contributions are
```
gamma^(1-s) sum_(distinct root assignments modulo permutations
                   of equal atoms) 
    product_selected m_(a,R)
    product_C lambda_C^(|S intersect C|-1_(S intersects C)).
```
These contributions can be summed even across DIFFERENT multisets with the SAME exponent sum: the root-labelled union of ideals identifies the multiset from its nonempty component exponents, so no raw ideal is counted twice. This is stronger than testing individual pairs independently; the same sparse recursion computes the combined bound and identifies saturated coefficients for which all omitted positive contributions are forbidden. In particular, dropping the laminar factors for s=2 and two identical atoms yields
```
gamma H_(2a) >= sum_(R<T) m_(a,R)m_(a,T).                   (3)
```
There is no factor two, since identical atom assignments are unordered. For an almost-unit product sum m_(a,R)=1 and the right side is (1-sum m_R^2)/2. Hence M=max m_R>=1-2 gamma and M(1-M)<=gamma. If gamma<1/4, M>1/2, so
```
M >= (1+sqrt(1-4 gamma))/2.
```
In particular gamma<2/9 forces M>2/3 even for a monoid with only ONE atom. This is independent of prime grid and Newton homothety. It complements rather than supersedes §61's stronger distinct-atom overlap.

The laminar correction is genuinely needed. On three equal-shift isolated root labels take gamma=1/2 and singleton coefficients 1/3 each. Give the whole three-root cluster strength 3/2 and its nested pair {1,2} strength 3. Formula (2) gives full coefficient1, pair coefficients 1,1/3,1/3, all raw coefficients <=1. This is a realizable arbitrary-positive normalized forest by state §28. The atom coefficient is one, whereas at twice that atom the uncorrected e2 lower bound is 2/3 (passes the unit cap); the exact corrected coefficient is 5/3 (fails). Thus a screening rule retaining the interactions can reject mass states the unweighted repeated-atom test admits. No reciprocal-menu realization is asserted for this fixture.

### A zero-free small pure complementary factor

Let H=C D be an exposed almost-unit polynomial in prime radix p>=3, with nonconstant normalized factors, C having no zero vertices and at most three positive vertices, and all other factors grouped into D. By §17.159 every nonconstant factor has constant strictly between zero and one and coefficient cap1. In particular every original root of C is a nonconstant factor with pure reciprocal constant <=1/p. If C had at least two roots, group two of them as E,F and all other factors as G; at the least positive support slot the coefficient is at most E_0+F_0+E_0 F_0 <=2/p+1/p²<1 (use each positive coefficient <=1 and G_0<=1). This is impossible. Thus C is connected. Write c0=p^(-g), P=D_0, g>=1. At any ordinary common monoid atom a (§17.165) the boundary equation gives
```
P C_a + c0 D_a=1,   C_a >= (1-c0)/P > 2/3.
```
A connected zero-free tree on <=3 vertices has at most two raw ideals at any positive weight (positive chains have no collisions; a fork can collide only its two intermediate ideals). Each raw coefficient is one reciprocal power, so a sum >2/3 with coefficient cap1 must be exactly a SINGLE unit token, with no other raw token at that atom. Thus C_a=1 at every atom, even in the single-atom regime and with an arbitrary complementary tree D. Then
```
D_a=(1-P)/c0,   P>=1-c0;
H_(2a) >= D_a + P C_(2a).
```
In particular C_(2a) cannot be one, because (1-P)/c0+P>1. If two distinct atoms exist, the two cross terms at their sum give P>=1-c0/2. For c0=1/p the strict Newton grid (§17.159) forces every positive coefficient of C to be integral and hence unit: in that case 2a is ABSENT, not just forbidden as a unit. These necessary conditions apply to any of the surviving small pure child shapes, with no two-antichain or two-atom assumption. The special two-atom triple mode was already excluded more strongly in state §31; the present extension does not eliminate all single-atom rank17 modes.

**Exact finite controls.** Seed17, 1,400 parent-before-child random forests, n=2..8, parent uniform in {-1,...,i-1}, shifts 0..5, ternary primitive depths 0..2, LCG seed=(1664525 seed+1013904223) mod 2^32, draw=(seed>>>8) mod range. Retain only forests with a positive descendant in each subtree. Enumerate every original ancestor ideal, aggregate by positive-skeleton ideal using integer scale 3^(sum primitive depths) (boundary absent vertices whose parents are present, or absent roots, pay their primitive depth). For every positive-skeleton ideal compare the integer cross products in (1), and the iterated disjoint-root LSM bound. Build the actual numerical support, extract its atoms in increasing order by additive reachability from preceding atoms, and test (3) using exact integer masses. 801 retained forests, 13,529 root-profile equalities, 682 strict root LSM cases, 1,423 repeated-atom tests, all passed. The explicit three-root fixture above demonstrates strictness algebraically. The proofs do not depend on these finite controls.


## 67. Sparse first-three-coefficient obstruction for two antichain children and a pure fork (31 December 2026)

**Literature synthesis / overlap audit at `944051ca27ee82d3e1e03d4eff0fc612319997f9`.** Checked THEORY.md, both topical indexes, this packet §§42,61–66, canonical asymptotic §§17.141,145–148,159,165, state/feasibility §§28–31, sparse-digit chambers, fixed-defect ranks, digit map and weighted normal form. Primary source [Guàrdia–Montes–Nart, Newton polygons of higher order](https://arxiv.org/abs/0807.2620) builds arithmetic factorization from Newton-polygon valuation geometry; our exact common degree-depth rule is already proved independently in §17.159. [Yang–Chen, general h-fold sumsets](https://arxiv.org/abs/1406.7346) studies bounded-multiplicity sumset size rather than positive rational coefficient feasibility. Neither is claimed as a source for the following coefficient contradiction. Section 66 gives the pure-child unit-atom and 2a restriction; state §31 previously eliminates a special **two-atom, z=11** triple mode. The strict extension below excludes the pure three-vertex fork with two antichain-two children at ANY prime reciprocal depth and for **either** number of ordinary monoid atoms, irrespective of the total zero budget. It also gives a larger sparse-prefix class without requiring a fork.

### General sparse three-row obstruction

Let H=A B C be a nonnegative almost-unit univariate product in Z[1/p], p prime, with all factors nonconstant and normalized monic. Let A,B have two-positive-vertex ANTICHAIN skeletons with arbitrary zero-frontier hierarchies and hence supports
```
{0,a,u,a+u}, {0,b,v,b+v}
```
respectively (allow collisions). Suppose C_0=c=1/p^g, g>=1, and every positive coefficient of C is unit. Put alpha=A_0, beta=B_0, P=alpha beta. By the Newton and common monoid theorems §§17.159,165, all three constants are strictly subunit, there are at most two common ordinary atoms, and the factors' degrees are proportional to their reduced denominator depths. The least positive atom s occurs in all factors. The first coefficient in H gives
```
P+c(beta A_s+alpha B_s)=1.
```
Grouping D=AB, its coefficient cap is one, since C is monic and nonnegative. Thus P>=1-c. In particular alpha>P and beta>P, so the depth e_A of alpha and e_B of beta must each be STRICTLY GREATER than g: a subunit number of denominator depth at most g cannot exceed 1-p^(-g). Therefore both A and B have degree strictly greater than deg C. Moreover C_(2s) cannot be one, since at 2s the terms C_s D_s+P C_(2s) would give (1-P)/c+P>1. By the all-positive-unit assumption it is absent.

If the common monoid has a single atom s, all positive shifts are integral multiples of s: each support element is generated recursively by ordinary atoms, and A,B have their two positive shifts explicitly in their supports. Scale s to one. If deg C>=4, degree comparison implies A,B each have their second shift >=4 (degree at least5). The only positive coefficients of D below degree4 are then
```
D_1=M=beta x+alpha y=(1-P)/c,
D_2=xy, D_3=0, x=A_1>0, y=B_1>0.
```
Since C has no coefficient at2 and both M and xy are positive, H_2=1 forces M+c xy=1, hence M<1. At3, the contribution xy from C_1 D_2 is positive. If C_3=0 then xy=1, so x=y=1 and M=alpha+beta>1 (because P>=1-c>=1/2), impossible. Thus C_3=1 and H_3=1 gives xy+P=1. The two exact equations imply
```
(1-P)(1/c+c)=1,
P=1 - p^g/(p^(2g)+1).
```
The displayed denominator is coprime to p and also to the numerator (their difference is p^g), hence P is NOT in Z[1/p]. Contradiction. This proof uses no data at later positions and applies whenever both other factors have no positive positions at 2 or 3 and the same common atom1. For g=1 the weaker degree hypothesis deg C>=3 suffices since e_A,e_B>=2 imply degrees >=6. If g=1 and C is nonbinomial, absence of2 implies deg C>=3 automatically. At g=1 and two distinct atoms s<t, both A and B have support {0,s,t,s+t}; since e_A>=2 while C depth is one, deg C< t, contradicting t occurring in C. Thus at depth one, two antichain children cannot have ANY nonbinomial C as the third normalized factor, not only a zero-free fork.

### Application to every pure fork, all denominator depths

Suppose now C is a connected zero-free three-positive-vertex fork: root shift s and distinct positive child shifts u<v (equal child shifts will be excluded). Its polynomial is
```
C=c+X^s (b_1+X^u)(b_2+X^v), c=p^(-g),
```
with b_i reciprocal powers of p, <=1. Its least positive coefficient is b_1 b_2. Since D=AB has coefficient cap1, P<1 and c<=1/p, the first coefficient equation forces C_s >=(1-c)/P>1-1/p>=1/p. As C_s is a single reciprocal power, it is one and b_1=b_2=1. Equal u=v would now produce coefficient2, impossible. We have the pure unit support
```
S={s,s+u,s+v,s+u+v}.
```
The previous degree and 2s restrictions apply. If the common monoid has one atom s then u,v are distinct positive integral multiples of s; absence of2s implies u,v>=2s, hence deg C>=6s. The three-row obstruction excludes it for EVERY g.

If the monoid has two atoms s<t, the supports of A and B are each {0,s,t,s+t}. Because both have degree strictly greater than C, ALL positive C positions are <s+t. In the monoid generated by s,t any element less than s+t is either a multiple of s or t itself (two copies of t already exceed s+t). An atom t cannot be the root s. If t is one of the two intermediate fork positions, the other intermediate position is a multiple of s, so the terminal position exceeds or equals t+s, contradiction. If t is the terminal position, both intermediate positions are multiples of s, implying the terminal position is their sum minus s, a multiple of s, inconsistent with being an atom. Thus the two-atom case is excluded too.

Consequently the rank-six dimension-one tuple ()()+()()+(()()) of §64 is impossible whenever its third fork child is zero-free, regardless of g, total zero count or outer-chain length; this includes and strictly extends state §31's two-atom z=11 subcase. For the corresponding zero-free chain-plus-isolate third child in ()()+()()+(())(), §66 excludes multiple pure roots in p>=3. No exclusion is claimed for a fork with positive zero-node budget, or all remaining rank17 modes. The general necessary D>=17 therefore remains.

**Exact controls.** For each prime p in {2,3,5,7,11}, g=1..3, E=p^(g+2), Q=p^g, enumerate all grid numerators a,b in (E-E/Q,E), retain P=ab/E²>=1-1/Q. 52,059 pairs, 26,543 retained; none satisfies (E²-ab)(Q²+1)=E²Q. These include nonreduced numerator grids, so cover every shallower denominator. Separately for s=1..12, 1<=u<v<=24 form S, extract ordinary monoid atoms by increasing additive reachability: 407 one-atom forks, all with no2s satisfy max S>=6s; 1,283 two-atom forks satisfy max S>=sum of the two atoms. The proof itself covers all sizes and depths; no fixed-target computation or claimed literature priority.


## 68. Eleven-zero three-factor outer-chain census and depth-one antichain exclusion (31 December 2026)

**Literal-one synthesis / overlap audit at `46d9053f2176f5694bfe2883e5a2994c8aac50b1`.** Read THEORY.md, both indexes, this packet §§60–67, canonical asymptotic §§17.140–148,159,165, sparse-digit chambers, fixed-defect ranks, ranked-residue windows, state/feasibility §§28–31 and the digit map. The canonical ten-zero theorem is prior; §17.147 supplies the parity-conditioned raw cap without fixing arity three; §17.145 supplies exact coefficient rows and the equality obstruction. Section 67 excludes a particular sparse triple independently of budget. The following **strict extension** closes all ternary arity-three eleven-zero modes with outer length L=2 or L>=5, and L=3 with a pure reciprocal factor. This is an arity-specific general symbolic census, not a fixed target or complete rank17 closure.

### Parity-specific small constants

Use a first genuine normalized ternary product of three nonconstant monic factors with strict subunit constants c_i, and L>=2 preceding unary zero ancestors. The active-zero budgets z_i sum to <=11-L; the number of all zero nodes is eleven. The product c=1-sum_(j=1)^L 3^(-r_j)=a/3^d in lowest terms. By §§17.141,147 the reduced numerators are pairwise coprime, at most one even, and the product has even numerator iff L is odd. Raw active counts for z=0,1,2,3,4 are:
```
z     odd raw cap     even raw cap
0        1               -
1        -               2
2        3               -
3        5               4
4        9               6
```
A strict subunit constant of z<=2 is <=7/9, z<=3 <=8/9, z<=4 <=26/27 (§§17.144–145). **Odd numerator with z<=3 has improved cap 7/9**: at z=3 the only odd raw-count shape has root plus two one-zero children, both <=2/3 (a two-token constant cannot be unit). Thus its value <=1/3+(2/3)^2=7/9. A reciprocal scale or hidden zero only decreases this bound. If this shape's value is >2/3 then it must equal 7/9: a primitive smaller than1/3 reduces the bound to5/9, or one child smaller than2/3 is at most4/9, reducing it to17/27. For z=2 its three-token odd constant >2/3 necessarily has two 1/3 tokens and equals 2/3+3^-h,h>=2. The largest strictly subunit value of this form other than7/9 is19/27. Thus for ANY odd factor with z<=3, either constant7/9 or <=19/27 (including pure constants).

Every first positive coefficient obeys
```
c_1 c_2+c_1 c_3+c_2 c_3>=1.                              (1)
```
If equality holds all three first coefficients are unit, and the cross contributions at twice the same least exponent then total c_1+c_2+c_3>1 (since (1) equality and c_i<1), impossible. Two pure reciprocal factors are impossible at ANY arity: group remaining factors, and the first coefficient has upper bound 2/3+1/9<1.

### Symbolic exclusions L=2, L=3 with a pure factor, and L>=6

At L=2 a pure product constant is already excluded in §17.141; all factors then exceed c>=5/9, hence all active, odd budgets >=2. With total budget <=9 at least two factors have odd z<=3; their product is <=49/81<17/27. Thus c<17/27 and the only nonpure complement of two reciprocal terms in that range is c=5/9 (d=2), incompatible with three positive denominator depths. This extends the L2 arity exclusion of the ten-zero theorem.

At L=3 with a pure child, c<1/3 and the three outer terms must include exactly two thirds. Hence c=1/3-3^-d>=2/9 and the pure child equals1/3. The other product is P=1-3^(1-d). Since d>=3, P>=8/9, both other constants strictly exceed8/9, requiring at least four active zeros each. Available budget8 forces four each, so P<=(26/27)^2<26/27; consequently d=3, and three depth-one factors have other product <=4/9, contradiction.

For L>=8, at most three active zeros remain. There must be at least two nonpure factors, and if L even, both odd active counts require >=2 zeros each; if L odd>=9, one even and one odd require >=3, more than the available <=2. Thus impossible. For L=7 at most four zeros and even raw product force a pure child, an even one-zero child and an odd child of size2 or3. The bound (1) is at most (2/3)(7/9)+(2/3+7/9)/3=1, excluded by equality.

At L=6 at most five active zeros and odd product force a pure child and odd children of sizes <=2 and <=3. If the pure child is <=1/9, (1) fails even with both others7/9; hence its constant is1/3. Both others must exceed2/3 by (1) and equality exclusion. If neither is7/9, their caps19/27 give first-sum upper bound703/729<1. One is7/9, and the other cannot equal7/9 by numerator coprimality; consequently it must be 2/3+3^-h, h>=3, from a two-active-zero shape. The raw product cap is 3*5=15, hence d=h+3<=floor((15+6-1)/2)=10. For h=3..7 the complement numerator digit masses are 6,8,10,12,14, so only h=3 can have L=6. The normalized constants are then (1/3,19/27,7/9), and the exact first row is 7i+19j=110 with 1<=i<=9,1<=j<=3, which has no solution. This eliminates L6.

### Exhaustive L=5 finite coefficient census

Here the available active budget is six, raw product even. We give both pure and all-active cases; this is an exact necessary-row enumeration with every surviving row excluded, not a claim that raw constant caps are sufficient.

If a pure child occurs, the other two sizes (even,odd) are dominated by (1,5),(3,3),(4,2). A pure constant <=1/9 fails (1) for all three maximal cap pairs (2/3,1), (8/9,7/9), (26/27,7/9). Thus it is1/3. In the even-one-zero case, (1) with beta<1 forces alpha>1/2; two reciprocal tokens can exceed1/2 only at2/3. Both depth-one factors have first coefficient1 by strict Newton grid. The first-row equation for the remaining factor of constant beta and first coefficient b is beta+2b/9=1. The cross at2s is at least beta+b>1, impossible. More generally two depth-one factors whose constants sum to one cannot coexist with a third strict subunit factor in such a product (their cross and first-row equations give the same contradiction with coefficient c_1 c_2<1).

The remaining pure cases have even budget<=3 and odd<=3, or even<=4 and odd<=2. Their raw caps are 20 and18 respectively, giving d<=12 by complement clipping. Write H=3^h,K=3^k, h+k=d-1, even numerator u, odd numerator v, pure numerator1. For each reduced complement c=a/3^d with a=uv, generate every such divisor split, require u,v>1, gcd=1 and subunit constants, and use the relaxed caps
```
option 1: s3(u)<=4, 9u<=8H, s3(v)<=5, 9v<=7K;
option 2: s3(u)<=6, 27u<=26H, s3(v)<=3, 9v<=7K.
```
The exact first row is v i+u j=3^(d-1)-uv, with 1<=i<=H/3,1<=j<=K/3. At2s the necessarily occupied cross has numerator ij+vi+uj on scale3^(d-2), and must not exceed that scale. Enumerate d=3..12, all b=3^d-a with nonzero units digit, odd digit mass<=5, and a even >1. There are 3,792 such complements, 18 relaxed partitions, 5 admissible positive first rows and ZERO passing the second cross cap.

With all factors active, parity and size force even budget1, odd budgets dominated by2,3. Their raw caps 2,3,5 give d<=17. Order factor numerators (u,v,w) by these assigned budgets (even,odd,odd), each >1, pairwise coprime, with
```
s3(u)=2, 3u<=2*3^h;
s3(v)<=3, 9v<=7*3^j;
s3(w)<=5, 9w<=7*3^k; h+j+k=d.
```
For exact replay generate b digit vectors from least significant position, digits0..2 (first digit1 or2), total mass odd and <=5; set a=3^d-b even>1. Factor a by trial division, group each entire prime power in one of the three factors (2-power necessarily in u). Enumerate every ordered depth composition and apply the displayed caps. The exact first row, for positive entries x,y,z bounded respectively by 3^(h-1),3^(j-1),3^(k-1), is
```
vw x+uw y+uv z=3^(d-1).
```
Iterate the two entries having smaller bounds, solve the third exactly. Reject if cross xy w+xz v+yz u>3^(d-2). The complete census: 18,713 complements, 19 relaxed partitions, 8 first rows, 2 second-cross survivors:
```
(h,j,k)  (u,v,w)     first row (x,y,z)
(1,2,3)  (2,7,17)   (1,2,4)
(1,3,6)  (2,19,517) (1,7,69)
```
No positive-positive pair other than s+s contributes at2s, because s is the least positive support position. First survivor has cross numerator78, second row residual 3^5-3*78=9; all boundary weights119,34,14 exceed9, so no nonnegative row. Second survivor has cross numerator5896, residual3^9-3*5896=1995, boundary weights9823,1034,38: the first is too large and both remaining are even, so again impossible. This closes L5.

The two census loops are finite over general reciprocal normalized states, not a specific numerical target. In the pure branch replay use ordinary trial divisors u>=2 of a, v=a/u>1, even u and odd v, no shared prime; in the all-active replay use prime-power allocation as described. All arithmetic fits exact integers (largest 3^17=129140163; the products in rows are <= this scale). These counts include relaxed states with incompatible deeper coefficients, rejected only by the explicit tests above.

### Depth-one pure antichain obstruction and L4 scope

Independently, for any prime p, a normalized nonconstant factor C of an almost-unit product with constant1/p has all positive coefficients unit by the Newton grid. At the least common atom s, C_s=1 and C_(2s) cannot be one by §66's boundary argument (which only needs coefficient cap1). If its positive skeleton is an antichain of size >=2 and the smallest positive weight s is repeated, 2s is occupied, contradiction. If s is unique, the ideal consisting of that root and its complementary ideal consisting of ALL other roots are each unique in their numerical fibers: for the complement, the omitted total is the unique minimum weight. Their formal coefficients are both one, while the empty coefficient is 1/p and full coefficient one. LSM (§42) on these disjoint ideals would require 1/p>=1. Thus NO depth-one pure factor has a positive antichain of size >=2, even with arbitrary hidden zero-frontier interactions. This applies also when the factor's constant is pure but its original tree is not zero-free.

At L4 with a pure factor, c<1/3 forces exactly two of the four preceding reciprocals to be thirds (three would exhaust the unit constant), hence c>=1/9 and the pure factor has constant1/3. For the rank-six ternary tuples of §64, a pure antichain child is impossible by the preceding theorem, while any nonbinomial pure child opposite two antichain-two factors is excluded by §67 (at depth1). The only remaining pure L4 tuple mode has a chain-two pure factor with the complementary two- and three-positive antichains. The L3 all-active modes and L4 all-active/remaining pure mode are not yet closed. Overall D>=17 still applies. No unconditional increase of the global rank bound is asserted.


## 69. Complete eleven-zero higher-arity exclusion by unique-depth prime-power allocation (31 December 2026)

**Exact-state synthesis / pre-commit overlap at `2a9887e28ebb0e8044f030a1974da509ddb17317`.** Read THEORY.md, both topical indexes, canonical asymptotic §§17.140–148,159,165, ranked-residue windows, structural reconstruction, weighted normal form, state/feasibility §§28–32 and this packet §§60–68. Section 68 excludes arity-three L=2,L>=5 and L3 with a pure factor. The sharp parity envelopes in state §32 reduce all-active L3 to the single complement family 1/3-3^-d. The new **strict extension** closes that family and all L4 modes, then excludes every arity>=4 by general size/value bounds. The exact-state acceleration is that the reduced numerator fixes its depth when the factor constant is >1/3; no denominator composition or coefficient-row search is required. This is a general reciprocal forest theorem, not a fixed numerical integer-complexity target. [Sorenson–Webster](https://arxiv.org/abs/1509.00864) proves the first-13-prime-base strong pseudoprime threshold used for the bounded factorization replay; the arithmetic and forest deductions below are independent of that paper.

### L3, three active factors: one scalar state, then no first row

Use the notation of §68. With three all-active factors, L3 and z<=11, by state §32 the branch constant is c=1/3-3^-d, a=3^(d-1)-1, d>=3. The possible maximal active budgets (even;odd,odd) are
```
(1;2,5), (1;3,4), (3;2,3), (4;2,2).
```
The largest raw-count product is 2*3*17=102, so d<=52. At least two factors have value cap <=8/9 in all four allocations. If ANY factor is <=1/3, another is <=8/9 and the remaining one is strict subunit, hence c<8/27, contrary to d>=3. Consequently every factor constant u_i/3^h_i lies strictly in (1/3,1). Its reduced numerator u_i determines the unique depth h_i=min{h:3^h>u_i}. Also each factor has nonpure numerator >1; pairwise coprimality permits assigning each entire prime power of a to exactly one factor, the two-power to the even factor. Use the table from state §32 and §17.147:
```
parity/budget    raw/digit cap    value cap
even1                2              2/3
even3                4              8/9
even4                6             26/27
odd2                 3              7/9
odd3                 5              7/9
odd4                 9             25/27
odd5                17             79/81
```
For each d=3..52 factor a, allocate its prime powers, identify the two odd factors up to exchange, reject empty groups, compute the unique h_i and require their sum d, then require the digit-mass and value caps for some one of the four budget allocations (allow either order of odd groups). This is exhaustive; it relaxes actual constant-tree existence rather than assuming it.

The entire census consists of 50 complement numerators, 95,503 ordered-even/unordered-odd nonempty coprime allocations, 49,567 with correct depth sum, and exactly ONE passing the relaxed parity-conditioned price caps:
```
d=7, a=728, (u1,u2,u3)=(8,7,13), (h1,h2,h3)=(2,2,3).
```
At the least positive support exponent, the scaled boundary row is 91x+104y+56z=729 with positive bounds x,y<=3,z<=9. Reducing modulo7 gives 6y=1 mod7, hence y=6 mod7, impossible. All L3 modes are now closed at this zero budget.

### L4, pure or all active

If there is a pure factor, §68 already shows its constant is1/3 and the outer constant has exactly two preceding thirds: c=1/3-3^-j-3^-d, 2<=j<=d. Put P=3c, the product of the other two constants. The pure depth-one factor has unit first coefficient, so P>=2/3 by the first boundary equation and the coefficient cap of the other product. The other children have odd numerators and available total active budget<=7; their maximal allocations are (2,5),(3,4), giving P<=(7/9)(79/81)<7/9. But if j=2 then P=2/3-3^(1-d)<2/3, and if j>=3 then P>=7/9. Both impossible. This eliminates ALL pure L4 modes, including the chain-two case left by §68, without shape assumptions.

With all three factors active, parity is odd, budget<=7, so allocations are dominated by (2,2,3), raw product cap45 and d<=24. Every factor has constant<=7/9; thus c<=(7/9)^3. No preceding thirds would give c>=5/9, impossible. Exactly one preceding third requires exactly two further tokens of 1/9 and one smaller: if all three 1/9 then c=1/3 is a pure constant (excluded by §17.141), and if at most one 1/9 then c>=13/27>(7/9)^3. Therefore the only families to enumerate are
```
one third: c=4/9-3^-d, a=4*3^(d-2)-1, d>=3;
two thirds: c=1/3-3^-j-3^-d, a=3^(d-1)-3^(d-j)-1, 2<=j<=d.
```
The pure d=2 two-third case is excluded. If any factor <=1/3 then c<=49/243. The only surviving displayed nonpure complement below that cap is c=5/27 (d=3), whose three positive depths would all be one. Odd numerators at depth one are all1, contradicting all nonpure. Thus again all factors >1/3, and reduced numerator uniquely determines depth. Enumerate d=3..24 and the displayed families. Sort all three allocated nonempty odd groups to avoid exchange duplicates. Require depth sum d, all value caps<=7/9, all canonical digit masses<=5 and at least two <=3. Of 297 reduced complement numerators, 384 nonempty coprime unordered allocations, 176 correct-depth allocations, ZERO pass these caps. Thus L4 is closed.

### Reproducible exact-state replay and guards

Only ordinary integer arithmetic is used. For both families the program factors each candidate numerator (greatest <=3^51-1<3317044064679887385961981). Test prime factors with the 13 first prime bases 2,3,5,7,11,13,17,19,23,29,31,37,41 by the cited threshold. Pollard-rho is only a divisor discovery routine: for c=1,2,... start x=y=2 and iterate f(t)=t²+c mod n, x=f(x), y=f(f(y)), gcd(x-y,n). If n itself or iteration cutoff300000 occurs, change c. Every returned proper divisor is checked by exact divisibility and split recursively, and every terminal factor checked by the guarded test. Previously certified primes can be reused for trial divisions. Verify product of prime factors equals a, and group their powers before allocation. ALL 347 numerators were fully factored/verified; there were no timeout exclusions. A slower exhaustive trial-division replacement for the factorization step gives exactly the same mathematical census. In particular allocation completeness uses pairwise coprimality of reduced numerators, not a squarefree assumption.

Core replay (pseudocode, bigint operations):
```
for family in [L3,L4]:
  for (d,a) in the complement lists above:
    powers = factor_into_distinct_prime_powers(a)  # checked product
    seen = {}
    for assignment in {0,1,2}^len(powers):
      if L3 and the even power is not assigned 0: continue
      u = products_by_group(assignment,powers)
      if min(u)==1: continue
      if L3: sort only u[1:]; else: sort u
      if u in seen: continue
      seen.add(u); countAllocation++
      h = [least h with 3^h>v for v in u]
      if sum(h)!=d: continue
      countDepth++
      if L3:
        if not any parity_digit_value_caps_match(u,h,Z)
          for Z in [(1,2,5),(1,3,4),(3,2,3),(4,2,2)]
          allowing exchange of the odd sizes: continue
      else:
        m = ternary_digit_masses(u)
        if max(m)>5 or count(m<=3)<2: continue
        if any 9*u_i>7*3^h_i: continue
      countPrice++
      # coefficient row unique in its bounded box if it exists
      w = [a/u_i for each i]
      x = [(3^(d-1)*inverse(w_i mod u_i,u_i)) mod u_i for each i]
      if any x_i==0 or x_i>3^(h_i-1): continue
      if dot(w,x)!=3^(d-1): continue
      countFirst++
```
The unique bound-box test uses u_i>3^(h_i-1), which is why the >1/3 constant proof matters. There is no unresolved row: L3 gives one price row and zero first rows; L4 gives no price rows. This is a general exact algorithmic reduction for first-coefficient constraints whenever factor constants lie in (1/p,1), independent of the forest realization.

### Higher arity k>=4

There is at most one pure factor, by §68. For L>=6 the remaining budget<=5 is insufficient for at least three active odd factors (even L), or one even and two odd factors (odd L>=7). At L2 all factors active, at least four odd factors and budget9 imply at least three of size<=3; product <(7/9)^3<5/9. At L3 with all active, only k4 and allocation (even1;odd2,odd2,odd<=3) is possible. Product <=(2/3)(7/9)^3=686/2187<26/81. Yet c<1/3 would force two preceding thirds and c=1/3-3^-d>=26/81 since d>=4. With a pure factor at L3, pure constant1/3 and the other product P=1-3^(1-d)>=26/27 require all other children strictly exceeding26/27, at least five active zeros each, impossible. At L4 all active k4 already requires eight zeros; with a pure factor, the three odd children have at most seven in total, so each <=7/9 and their product <2/3, contrary to the pure first-row condition above. At L5 all-active k>=4 needs >=7 zeros, exceeding six. With a pure child, only k4, active sizes dominated by (1,2,3), is possible. At the least positive coefficient, the sum of complementary constant products is bounded by
```
(2/3)(7/9)^2+(1/3)[(7/9)^2+2(2/3)(7/9)]=77/81<1.
```
This contradicts a unit coefficient. All arity>=4 therefore also closed.

**Conclusion.** Any genuinely improving exposed reciprocal ternary branch with at most eleven zero vertices MUST be binary. This eliminates the entire three-factor part (three of the nineteen one-dimensional rank-six tuples in §64) of the last rank-seventeen frontier: only the sixteen binary tuples remain when z=11,d_+=6. It also excludes higher arities for all larger positive ranks at this zero budget. It does NOT eliminate all binary rank-six shapes, so the previously proved global D>=17 remains unchanged.


## 70. Long outer-chain binary census and zero-free small-branch fractional obstruction (31 December 2026)

**Swarm / cross-lane overlap audit at `ae5e7235231119d7a7b56ffa85920c84bc12cd3b`.** Inspected all 20 existing project records (19 ordinary, one Work, zero supported sends). Read THEORY.md, both topical indexes, this packet §§60–69, canonical asymptotic §§17.2–4,10,13,15,17–20,26,29–30,140–148,159,165, state/feasibility §32, sparse-digit rigidity, fixed-defect ranks and structural reconstruction. Prior global binomial/denominator subclasses, the lattice criterion (§17.18), and parity price caps are used explicitly rather than reproved as new. The **strict extension** closes binary branches behind L>=7 unary zero ancestors at total zero budget11, and closes L=6 for the rank-six dimension-one frontier by a new zero-free four-positive-vertex obstruction. Nonbinary branches at this budget were already eliminated in §69. No fixed-target computation or general D increase.

### Exact finite long-chain rows

By §17.147 raw complement clipping, at L=6,7,8,9,10,11 and total zero budget11 one may use reduced depth caps respectively 11,8,6,5,5,5 (the last is harmless even though no even raw product is possible with zero active vertices). Enumerate all d=2..cap and b=3^d-a with b not divisible by3, ternary digit mass <=L congruent L mod2, a>1. For each positive divisor pair u*v=a,u<=v,gcd=1, enumerate h+k=d positive with u<3^h,v<3^k. Require some allocation z_A+z_B<=11-L passing both parity-conditioned raw digit and sharp value caps from state §32 (z0 requires numerator1). Cap table (raw count, value) is odd z0(1,1/3), z2(3,7/9), z3(5,7/9), z4(9,25/27), z5(17,79/81); even z1(2,2/3), z3(4,8/9), z4(6,26/27), z5(10,80/81). These are only necessary caps. With R=3^(d-1), X=3^(h-1),Y=3^(k-1), enumerate every first row
```
v x+u y=R, 1<=x<=X,1<=y<=Y
```
and retain if the second row L(R-3xy) exists, where L(t)={(i,j):0<=i<=X,0<=j<=Y,vi+uj=t}. All arithmetic is exact small integer arithmetic; no approximate feasibility tests. For pseudocode, loop b in [1,3^d), then divisors u<=sqrt(a) by trial division, h=1..d-1, all allocations of active zeros, x=1..X solving y exactly, and i=0..X solving j exactly. Require integral states and their bounds. The full counts (complement, price+depth partitions, first rows, second-row survivors) are:
```
L6   5860   646   319   50
L7   1639   304   103   55
L8    338    79    10   10
L9    120    20     1    1
L10   116     0     0    0
L11   120     0     0    0
```
No degree assumption or fixed exponent is used. All depth-one cases are already excluded or necessarily binomial by §§17.3,10,15,17,26, since opposing depth<=10. Every binomial factor yields the direct progression of §17.2, with D+1 positions where D divides total d: direct normalized node cost <=D<=11, certainly <= the supplied eleven zero vertices plus positive vertices. Thus no such genuinely improving branch remains at z=11.

For L>=7 there are no non-depth-one second-state survivors at L>=8. At L7, aside from the depth classes (2,2),(2,3),(2,5),(2,6) already closed by §§17.4,13,29, the only survivors are (3,3;10,17),(3,3;1,26),(3,4;10,61), with (depths;numerators) notation up to exchange. In the two equal-depth rows constants sum to1. The first coefficients must both be1; the 2s coefficients vanish from the unit cross. If a next positive exponent t>s occurs, it must be different from2s and has no positive-positive contributions until t, so both coefficients there would have to be1 as well. The two cross terms at s+t then exceed1. Hence both factors binomial. For (3,4;10,61), R=729, first row(9,18) gives R-6xy<0, so §17.18 forces lattice-only support. Its unique states at s,2s,3s are (9,18),(3,6),(5,10). The fourth residual135 has no bounded solution. This closes every L>=7 binary branch.

### L6 remaining rows and symbolic exclusions

The 50 second-state survivors at L6 include 37 depth-one rows. The entire non-depth-one list is:
```
(2,3;1,25), (2,4;5,61), (2,4;7,41),
(2,5;7,103), (3,4;13,55), (2,5;7,95),
(2,6;7,505), (2,6;1,701), (2,7;7,829),
(2,7;1,2105), (3,7;13,1513), (2,8;1,6317), (2,9;1,18953).
```
Use §§17.13,29 for all (2,3),(2,5),(2,6) rows. For the next four rows the initial unique row and empty L(R-6xy) force lattice support; the necessary prefixes and last residual are:
```
(2,4;7,41)       (2,23),(0,15),(1,16)                 78
(3,4;13,55)      (9,18),(3,6),(5,10)                  135
(2,7;7,829)      (3,582),(0,189),(3,339)              -1728
(3,7;13,1513)    (8,583),(2,205),(4,401),(0,141)      11433
```
Each last residual has no bounded state; positive cross makes a zero output impossible. For (2,4;5,61) the same lattice criterion holds; the prefix is (3,12),(0,27),(0,0). If a next occupied position t>=4s exists it has first state (3,12), since all older cross terms are confined to <=3s. At s+t the two forced cross terms give residual R-6xy< or > zero but empty L (here R=243, R-6*3*12=27, and 61i+5j=27 has no integral bounded row). Thus none exists, the smaller factor is binomial and the direct replacement applies. These calculations are exact finite coefficient recurrences with no truncation used as an exclusion.

Three L6 rows remain in the general binary zero-budget problem:
```
(2,7;1,2105), (2,8;1,6317), (2,9;1,18953).
```
Their larger-depth factor constants all exceed25/27 and have odd numerators, so by state §32 each needs at least five active zeros. This consumes the entire available budget 11-L=5; hence the low-depth factor A of constant1/9 has ZERO actual zero-shift vertices, including hidden ones. The exact first rows are respectively (3,246),(3,732),(3,2190), and second rows (2,137),(2,461),(2,1433). Therefore A_s=1, A_(2s)=2/3, and since the first row is unique for each pair, every occupied exponent between s and2s has A coefficient one (no positive-positive pair can sum there).

### New small zero-free obstruction

Let a zero-free reciprocal ternary factor A with <=4 positive vertices be a nonconstant factor of an exposed almost-unit product, with A_s=1 at its least positive exponent s, A_(2s)=2/3, and all occupied coefficients strictly between s and2s unit. Its forest must be connected: two original root factors have pure constants <=1/3 by Newton stripping, and grouping the rest yields the impossible first-coefficient cap2/3+1/9. In the connected tree the root shift is s, its first positive raw coefficient is the product of immediate child constants, and A_s=1 forces all those primitive constants to equal1. Every zero-free raw coefficient is a single reciprocal power. Classify connected positive rooted trees with <=4 vertices:
- Chains have distinct cumulative support, so coefficient2/3 is impossible.
- A star with <=3 leaves has all child constants one, so all positive raw terms have unit coefficient and collisions give integers, not2/3.
- Root with one child and that child with two leaves: fractional terms can only arise below that child. At most two terms can collide, by equal leaf shifts. To sum2/3 both must be1/3, forcing both leaf constants1/3. The earlier position root+child then has coefficient1/9, strictly between s and2s if the collision occurs at2s. This violates the required unit condition; that earlier ideal is unique since every leaf shift is positive.
- Root with one isolated leaf child and one chain-two child: the only potentially fractional raw terms select the chain child and omit its grandchild, with isolated child optionally selected. Their exponents differ strictly by the isolated child's positive shift. Thus at any weight at most one fractional raw term occurs; all other terms unit, so no coefficient2/3 under coefficient cap1.
These exhaust the rooted trees. This is a structural obstruction in the supplied reciprocal forest model, not a claim for unrestricted real weights.

At the rank-six dimension-one binary frontier there are seven positive vertices, all shapes in §64 of sizes2+5 or3+4. For the remaining three L6 rows A is the strictly smaller-degree factor by Newton homothety. If A had five positive vertices, the opposite larger factor would have two, and the larger-two-block short-ray theorem §63 forces A binomial, impossible here. Thus A has <=4 vertices and the new obstruction rules it out. All L6 cases at z=11,d_+=6 (not necessarily at greater positive rank) are eliminated.

**Consequence.** After §69's arity exclusion, the final 16 binary shape tuples of rank17 now require outer chain length L in {2,3,4,5}; no L>=6 survives. The general higher-positive-rank problem at L6 retains the three explicitly listed rows. The necessary global D>=17 remains until the remaining shorter chains are resolved.


## 71. Exact constant-price projection closes length-five binary branches (31 December 2026)

**Literature synthesis / overlap audit at `5d3a7aa1f401ae3e8bccbcb3e1521c3f7dcf9338`.** Checked THEORY.md, both topical indexes, this packet §§60–70, canonical asymptotic §§17.2–4,10,13,15,17–20,26,29–30,140–148,159,165, state/feasibility §§28–32, ranked-residue windows, fixed-defect ranks and sparse-digit rigidity. [Altman, bounded-defect polynomials](https://arxiv.org/abs/1603.06122) gives finite low-defect polynomial coverings and exact defect truncation; [Altman–Arias de Reyna, stability and self-similarity](https://arxiv.org/abs/2111.00671) concerns substantial low-defect polynomials and stable families. These do not directly address the weak reciprocal-node support optimization of this section. Prior §§17.140,145 give exact constant-visible states including raw count, and §17.147 gives depth clipping. The following **strict extension** projects away the raw count for an exact minimum-active-zero-price query, combines it with unique coefficient rows, and closes every binary L5 branch at budget11. Prior denominator obstructions are used as canonical rather than relabelled new; no fixed exponent or global D increase.

### Exact price recursion without a raw-count coordinate

Let A(z,u,h) mean that a rooted normalized constant u/3^h in lowest terms, 0<u<=3^h, can be produced with exactly z active zero vertices, and F(z,u,h) the analogous forest state. For z=0 both mean u=1, allowing unit/reciprocal exits. The raw cap for A(z),z>=1 is M_z=1+2^(z-1), for F(z) is2^z. Reject digit mass above the corresponding cap. The direct existential recurrence is
```
A(z,u,h):
  for j=1..h+floor((M_z-s3(u))/2):
    c' = u/3^h - 3^-j
    if c'>0 and F(z-1,reduced(c')) accepts: accept
F(z,u,h):
  for r=0..h with u<=3^(h-r):
    if A(z,u,h-r) accepts: accept
  for i=1..z-1, v|u, j=0..h:
    if v<=3^j and u/v<=3^(h-j),
       F(i,v,j) and F(z-i,u/v,h-j) accept: accept
```
This is exactly the existential projection of the count-conditioned grammar in §17.145, not merely an upper bound: a root adds a single reciprocal token, a forest multiplies constants and can aggregate any pure exits into a scale, and products separate reduced numerator divisors and add depths without cancellation in prime radix. The outer primitive depth cutoff follows by reversing at most floor((M_z-s3(u))/2) ternary carries from the reduced constant; any actual representation has no primitive deeper than that. Conversely every accepted route realizes a permitted constant with separated positive positions by §17.140. Raw count need not be retained because no other constraint in the price query refers to its exact value. This does NOT determine feasibility of a prescribed polynomial or a joint raw count. Minimum price mu=0 for u=1, otherwise first accepted A(z,u,h) in increasing z. Memoizing both state types separately is sufficient; recursion terminates by reducing z after a root step or splitting into smaller positive z.

### L=5 binary finite census

At z<=11 and L5, six active zeros remain; §17.147 bounds raw product by34 and collected depth d<=19. The two constants are strict subunit and sum >=1. For each d=2..19 generate complement b=3^d-a by radix digits with nonzero units digit, odd digit mass<=5; keep even a>1. Allocate each prime power of a wholly to one numerator, sort u<=v, and scan every positive h+k=d, u<3^h,v<3^k. As a preliminary necessary cap use state §32's table through z5, plus even z6 raw cap18 and greedy subunit value cap 1-3^-9=19682/19683. Odd z6 cannot coexist with any even active factor at total budget6, so is not needed.

At least one numerator exceeds its corresponding upper coefficient bound X=3^(h-1) or Y=3^(k-1), since constants sum>=1. Thus each coefficient row L(t): vi+uj=t with 0<=i<=X,0<=j<=Y has at most one state; invert the coefficient of the variable whose modulus exceeds its allowed range, then solve the other exactly. If neither exceeds the bound then the first row is impossible. This extends §69's unique-depth all->1/3 shortcut to binary rows with a small constant, without losing any admissible coefficient row. Require positive first row L(R), R=3^(d-1), then second row L(R-3xy) for first state(x,y).

The exact replay gave 31,368 complement numerators, 189,205 prime-power allocation pairs (before depth filtering), 1,737 relaxed price/depth partitions, 1,191 first rows, 221 second rows. Of these, 120 are depth-one; among those only 23 have opposing depth>15, all with depth-one numerator2 and opposing depth16..18. For these 23 evaluate the other constant's price with <=5 zeros by the exact recursion above; NONE accepts (408 rooted evaluated states, 1,660 forest states, 1,100 divisor-cache entries). The remaining depth-one classes are resolved by canonical §§17.3,10,15,17,26. Thus every surviving depth-one factor is binomial or impossible.

For the 101 non-depth-one rows, the exact minimum-price test mu(u,h)+mu(v,k)<=6 retains 26 (283 rooted evaluated states, 1,444 forest states, 1,279 divisor-cache entries; 75 rejected). The retained numerator/depth classes, up to exchange, are:
```
(2,2;1,8),(2,2;2,7),(2,2;4,5),
(2,3;1,26),(2,3;8,19),(2,3;2,25),(2,3;7,20),(2,3;4,19),
(2,4;2,67),(3,3;8,19),(2,4;5,64),
(2,5;8,91),(2,5;5,178),(3,4;26,55),(2,5;2,229),
(3,4;19,62),(3,4;10,71),(2,5;7,172),
(3,5;19,98),(4,4;26,55),(2,6;4,533),(2,6;4,485),
(2,6;4,545),(2,7;4,1631),(3,7;26,757),(5,7;121,1460).
```
The (2,2),(2,3),(2,5),(2,6) classes are excluded or replaced by §§17.4,13,29. The equal-depth constants summing to one are binomial by the simple argument of §70. The (3,4) symmetric numerator sums81 are excluded by §17.20. For the remaining six rows the exact first row has empty L(R-6xy), so §17.18 forces lattice support. Five have the following unique prefixes (before no bounded state at the next positive-cross residual):
```
(2,4;5,64)       (2,23),(0,21)                 117
(3,5;19,98)      (7,79),(5,2)                  960
(2,7;4,1631)     (3,417),(0,702)               243
(3,7;26,757)     (9,495),(0,243),(6,330)       1863
(5,7;121,1460)   (76,547),(35,11),(70,124)     32850
```
For (2,4;2,67) the unique prefix (3,21),(0,27),(0,0) means every subsequent nonzero position t>=4s would have the first state, and then the forced two cross terms at s+t contradict the empty L(R-6xy) by the renewal-gap argument in §70. Thus the first factor is binomial.

All factorizations checked exact divisor products. For the large intermediate constant-price divisors, the primality test was guarded below the proven Sorenson–Webster first-13-prime-base bound (see §69), with checked Pollard-rho divisors; there were no incomplete searches. For outer complements <=3^19 trial primes through34092 suffice. To reproduce: enumerate b by recursive digit placement with total remaining budget5 and nonzero lowest digit, reject even digit mass, factor a by trial primes, enumerate prime-power allocation and depths, apply table then row inversions, then run the displayed A/F recursion on the 101 non-depth-one and 23 high-depth-one survivors. All numeric examples are general symbolic constant states; neither the finite loops nor the price recursion involve specific integer-complexity targets.

**Conclusion.** Every L5 binary witness with eleven zero vertices is impossible or contains a binomial factor. By §17.2 its restored unit output is a progression of at most d+1<=20 positions; the direct interval grade <=2 floor(log2 20)=8 (§17.143/§64) is below the supplied zero budget. Thus L5 is eliminated for all positive ranks at z=11. Combining §§69–70, at rank17 the sixteen remaining binary shapes now require L=2,3,4.

### A further depth-one pure-factor restriction at L4

For any normalized ternary almost-unit binary product A B with A constant1/3, all positive A coefficients unit by strict Newton grid. At least positive exponent s write B_0=beta, B_s=b=3(1-beta), so beta>=2/3. A_(2s) cannot be one because its boundary contribution plus B_s exceeds one; thus it vanishes. The forced product coefficient at 2s is b+B_(2s)/3=1. As B_(2s)<=1, b>=2/3 and beta<=7/9. This is the first-two coefficient screen underlying §17.10, stated in constant-only form.

At L4 if one factor is pure reciprocal, the four outer terms necessarily have two thirds (otherwise c>=1/3), c>=1/9 and the pure factor must be1/3. Hence beta=1-3^(1-j)-3^(1-d), j,d>=2. If j=2 then beta<2/3, contradiction. If j>=3, beta>=7/9, with equality only at j=d=3. Thus only (1/3,7/9) can remain; canonical depth-three rigidity §17.3 makes it binomial and directly replaceable. Consequently L4 pure-factor modes are already eliminated regardless of positive skeleton rank, leaving only its two nonpure odd-numerator factors. This does not claim all L4 modes or a global D>=18 theorem.


## 72. Two short-chain binary censuses and symmetric nonlattice rank-six obstruction (31 December 2026)

**Literal-one synthesis / overlap audit at `87674572a9fa409a1702897ad9425ab798919848`.** Read THEORY.md, both indexes, this packet §§60–71, state/feasibility §32, canonical asymptotic §§17.2–4,10,13,15,17–20,26,29–30,140–148,159,165, sparse-digit rigidity, fixed-defect ranks and ranked-residue windows. Prior exact constant grammar, parity caps, lattice criterion and denominator-class obstructions are retained as dependencies. The new strict extension closes the entire L4 binary census at eleven zeros, reduces L3 to two symmetric denominator classes, and rules out their nonlattice realizations at positive rank six using positive-skeleton structure. Thus only L2 remains at rank17. No fixed numerical integer-complexity target or new unconditional global rank bound.

### L4 all nonpure: three price rows, all excluded

The pure L4 factor cases were already excluded by §71. With two nonpure factors, parity is odd and available active budget is seven; sizes dominated by (2,5),(3,4) have raw product cap51, hence d<=27. Apply the exact price-cap table of state §32. Both numerators odd and >1, so both depths>=2. Generate b=3^d-a with reduced units digit, even digit mass<=4, 2<=d<=27, a odd>1. Factor a, allocate prime powers into two nonempty groups up to exchange, and scan positive depth pairs h+k=d with u<3^h,v<3^k. Apply relaxed parity prices and first-sum inequality, then unique first and second row as in §71. Factorization uses exact checked divisors and guarded primality below the Sorenson–Webster threshold, exactly as §69; no incomplete factorization occurred.

The counts are 27,052 complements, 93,700 nonempty numerator allocations, 329 price/depth/first-sum states, 111 first rows and 44 second-row survivors. Apply projected exact constant prices §71 with total active budget seven: 250 rooted states, 1,050 forest states, 858 divisor cache entries; three survive:
```
(h,k;u,v)          min prices    first       second
(2,3;7,23)           2,4         (2,5)       (1,4)
(3,5;19,179)         2,5         (5,68)      (1,52)
(2,10;7,25295)       2,5         (3,14466)   (1,3094)
```
The first is excluded by §17.13. For the other two L(R-6xy) is empty, hence lattice by §17.18. In (3,5;19,179) the third residual is1203 with no bounded state. In (2,10;7,25295) the third state (0,15129) is forced, fourth residual31704 impossible. This closes all L4 witnesses regardless of positive vertex count.

### L3 pure and even-one-zero modes

A pure factor at L3 would have constant1/3, since the outer complement c<1/3 forces two preceding thirds and c=1/3-3^-d>=2/9. The other constant beta=1-3^(1-d) must lie in [2/3,7/9] by the depth-one first-two screen of §71, so d=2 and both factors binomial by §17.3.

Now consider any even-one-zero constant alpha (whether or not its actual tree uses extra zeros). Then alpha is a sum of two strict subunit reciprocal tokens. If the three outer shifts contain no third, c>=2/3 contradicts c<alpha<=2/3. If exactly one, c>=4/9 forces alpha=2/3, hence depth one. For a general depth-one factor with constant alpha, its first positive coefficient is one and the other first coefficient b=(1-beta)/alpha. Its coefficient at2s must vanish since beta+b>1; hence b+alpha B_(2s)=1 implies b>=1-alpha and beta<=1-alpha(1-alpha). At alpha=2/3 the upper cap is7/9, c<=14/27. With exactly one outer third this forces the next token1/9 and d<=3, already covered by total depth two/three rigidity. Thus only two preceding thirds can occur. Then c=1/3-3^-d>=2/9 and alpha>c implies alpha=1/3+3^-h, numerator u=3^(h-1)+1, other numerator v=(3^(d-1)-1)/u, opposing depth k=d-h.

For h>=2 set m=h-1. The multiplicative order of 3 modulo 3^m+1 is exactly2m: it divides2m, neither an exponent below m nor m+r,0<=r<m, can give residue1 (3^(m+r)=-3^r mod this modulus). Hence 2m divides d-1; the quotient v is divisible by 3^m-1 and thus even, contrary to numerator coprimality. Only h=1 remains. Then v=(3^k-1)/2, and k must be odd by parity. The raw cap 2*g(7)=130 gives d<=66, k<=65. q=k=1,...,15 odd is covered by §§17.3,10,15,17,26. The remaining 25 odd k=17,...,65 all have unique first and second states and empty L(R-6xy). The exact lattice recurrence fails with positive cross at these next indices:
```
index4: k=17,23,25,31,33,39,41,47,49,55,57,63,65
index5: k=27,43,59
index6: k=19,29,35,37,51,61
index8: k=21,45,53
```
Replay by R=3^k, first x=1,y=(R-v)/2; for lattice index n solve vx+2y=R-3 sum_(i<n) x_i y_(n-i), 0<=x<=1,0<=y<=3^(k-1), and if cross zero also allow both zero. All listed failures occur without a preceding ambiguity or gap. The direct divisibility argument covers every large numerator without having to factor 3^65-1. This closes all even-one-zero modes at L3.

### L3 all-active other parity allocations

The remaining even budget is >=3, odd>=2; allocations dominated by (even;odd)=(3;5),(4;4),(5;3),(6;2) give raw caps68,54,50,54, hence d<=35. Enumerate reduced complements b=3^d-a with units digit nonzero, odd digit mass<=3, a even>1. Allocate checked prime powers into nonempty even and odd groups, enumerate positive depths and apply state §32's caps through5 and even-six cap18, value <=19682/19683. Use exactly the unique bounded first/second row screen of §71, including first-sum rejection. The census of 7,769 complements, 71,818 nonempty parity-ordered allocations, 225 price/depth/first-sum states, 102 first rows and 48 second-row survivors is exact. Use projected constant price §71; skip nine rows whose even factor has minimum price1 (excluded by previous subsection regardless of actual shape), test the remaining 39 with exact total budget8. 587 rooted states, 2,536 forest states and 1,993 divisor cache entries; 25 rejected, 14 retained:
```
(h,k;u,v)
(2,3;8,19),(4,2;68,7),(2,5;8,91),(3,4;26,55),
(5,3;190,23),(4,5;80,163),(3,7;26,757),
(5,6;242,487),(4,9;80,6643),(8,5;5840,91),
(11,2;75920,7),(6,7;728,1459),(5,11;242,59293),
(6,13;728,532171).
```
The first four, (4,5;80,163) and (3,7;26,757) are closed by §§17.13,15,20,29,148 and §71. Six more have an empty L(R-6xy) and the following forced lattice prefixes and next impossible residuals (retain the given factor order):
```
(5,3;190,23)       (29,8),(7,7),(20,5)                   1125
(4,9;80,6643)      (27,4401),(0,2187),(18,2934)          56133
(8,5;5840,91)      (1091,74),(1189,31),(220,25)           290199
(11,2;75920,7)     (43383,3),(20142,0)                    350163
(5,11;242,59293)   (81,39447),(0,19683),(54,26298)        1568079
(6,13;728,532171)  (243,354537),(0,177147),(162,236358)   42810525
```
The two symmetric rows (5,6;242,487),(6,7;728,1459) are the only unresolved general higher-positive-rank cases at L3. The exact finite census uses the factorization/guard of §69, digit recursion and prime-power allocation of §71, and its exact projected A/F price recurrence. No incomplete factorization or unproved constant feasibility was treated as a rejection. All 27,052 L4 and 7,769 L3 candidate numerators were factored and their factors/product checked; all guarded intermediate divisors in price recursion completed.

### Symmetric nonlattice exclusion at positive rank six

For the two remaining rows write h=5 or6, k=h+1, u=3^h-1, v=2*3^h+1, R=3^(2h) and M=3^(h-1). Since u+v=3^(h+1), the strict coefficient boxes imply that any residual divisible by 3^(h+1) has diagonal state: u(j-i)=0 modulo 3^(h+1), -M<=j-i<=3M, so i=j. In both rows, s denotes the least occupied positive exponent. First row (M,M) gives A_s=1,B_s=1/3. At2s the unique row (2M/3,2M/3) gives A_(2s)=2/3,B_(2s)=2/9. In (s,2s) every occupied position has first row. At3s, endpoint cross is4M²/3, and all extra ordered positive pairs contribute integer multiples of M². Its required residual is (5-3n)M² with n>=0; positivity forces n=0 or1. This is divisible by3^(h+1), so A_(3s) is either5/9 or2/9 and B_(3s) either5/27 or2/27.

If all support is on sZ, the exact lattice rows fail at index7 for h5 and index8 for h6:
```
h5: diagonal entries 81,54,45,39,35,32; residual21627 (no row).
h6: diagonal entries 243,162,135,117,105,96,89; residual182250 (no row).
```
Thus let t be the first positive occupied exponent not an integer multiple of s. As in §17.18, first row occurs at t, and the only two contributing positive pairs at s+t are (s,t),(t,s). Their residual is3M²; unique diagonal state (M/3,M/3) yields A_(s+t)=1/3, B_(s+t)=1/9. Also t is an ordinary common monoid atom: earlier occupied exponents are multiples of s, so it cannot be generated by them, and common support monoid is §17.165. The five mutually different positions s,2s,3s,t,s+t are thus occupied in BOTH factors. All five coefficients of B are strictly fractional; its leading coefficient one occurs at a sixth distinct position.

At positive rank6 and dimension1 the exposed binary tuple has seven positive vertices, hence at least one factor has <=3 positive vertices. If A has <=3 vertices and is not a full antichain, at most five positive raw labels exist (chain+isolated attains5); the five forced positions exhaust them if exactly5. But its only unit coefficients among those five are at s,t, both strictly before s+t. Its leading coefficient one cannot occur, contradiction. If A is an antichain of <=3 positive vertices, atoms s,t occupy disjoint singleton-root labels, and each atom has total coefficient one. LSM (§42) and injectivity of the distinct-root pairing within A then imply A_0 A_(s+t)>=1, impossible since A_0<1 and A coefficients<=1. Thus A necessarily has >=4 vertices.

Consequently B has <=3 positive vertices. Its at least six positive occupied positions force the full antichain on three roots (every other shape has at most five). An ordinary atom must be a singleton root shift, so two of its weights are s,t, with t>s a nonmultiple. To occupy2s the third root shift is s or2s: a root at t>s cannot combine with another weight >=s to sum to2s, and t itself is not2s. With the third shift s, 3s would be absent because no subset involving the nonmultiple t can give3s. Thus the three root weights are s,2s,t. All eight subset sums are distinct, since within the two layers {0,s,2s,3s} and its translate by nonmultiple t no cross-layer equality is possible. The singleton ideals at s and t have coefficients1/3, and their union at s+t has coefficient1/9. LSM on these two disjoint singleton ideals would require B_0*(1/9)>=(1/3)^2, i.e. B_0>=1, contradiction. This completes both symmetric rank-six exclusions without claiming their general larger-rank nonlattice cases solved.

**Conclusion.** At z=11,d_+=6, the remaining sixteen binary shape tuples of §64 MUST have outer length L=2. All higher arities are already excluded by §69, all L>=6 rank-six modes by §70, L5 by §71, and L3–4 by this section. This is a strict frontier reduction, not complete rank17 closure or a claim of intrinsic numerical lower bounds without the canonical extraction.


## 73. Complete length-two binary branch exclusion and global collision rank eighteen (31 December 2026)

**Swarm cross-lane synthesis / pre-commit overlap at `121183ecf7f81bcaa0685824b7332c262eb69c54`.** Inspected all 20 project records (19 ordinary, one Work, zero eligible sends). Read THEORY.md, both topical indexes, canonical asymptotic §§17.2–4,13,18,140–148,159,165, this packet §§60–72, state/feasibility §§28–32, sparse-digit rigidity, fixed-defect ranks and structural reconstruction. Prior §17.148 closes ten-zero branches; §§69–72 reduce rank17 at eleven zeros to a binary L2 root. The strict extension below closes this last L2 case for **all** positive ranks at the eleven-zero budget by direct numerator divisibility and one raw-shape contradiction. The resulting GLOBAL necessary actual collision rank is **D>=18** within the established normalized reciprocal witness model. No fixed numerical target, arbitrary weighted-cost transfer, or larger universal term endpoint is asserted.

### 1. Complete reduction of small active-zero factors

In the ternary L2 almost-unit binary branch put
```
c=1-3^-j-3^-d, 1<=j<=d;
a=3^d-3^(d-j)-1
```
in lowest terms. The special pure complement 1/3 is already excluded by §17.141. Otherwise c>=5/9, both strict subunit factor constants are >c and odd in reduced numerator by §17.147. Both are active; their total available active-zero count is nine. The maximal allocations are (2,7),(3,6),(4,5), giving raw product cap195 and d<=98. The sharp odd caps of state §32 apply.

If either factor has at most three active zeros, its constant alpha<=7/9 forces j=1 (otherwise c>=7/9). Total depth d<=3 is canonical §§17.3–4. For d>=4, c>=53/81. A size2 factor has three raw tokens and alpha>5/9, hence two thirds and one remaining reciprocal token:
```
alpha=2/3+3^-h, h>=2.
```
A size3 odd factor has raw5, root with two one-zero children, and alpha>53/81. Its root primitive must be1/3 (otherwise cap5/9), and neither child can be <=4/9 (otherwise cap17/27). Thus both are2/3 and alpha=7/9, which is already the same displayed constant at h=2. Pure reciprocal scales can only reduce the caps in this argument. Therefore every remaining small-budget case is of the displayed form, and direct numerator allocation needs no factoring.

For d=3..98,h=2..d-1, use a=2*3^(d-1)-1, u=2*3^(h-1)+1. Require u|a, v=a/u coprime to u, k=d-h with 3^(k-1)<v<3^k, and s3(v)<=65 (the largest odd value-count cap of the seven-zero complementary factor). The factor depth boxes yield unique coefficient rows because both constants >1/3. Set R=3^(d-1), X=3^(h-1),Y=3^(k-1). For integer t>=0 solve vi+uj=t by unique i=(t*(v^-1 mod u)) mod u then bounded j=(t-vi)/u (0<=i<=X,0<=j<=Y). Require positive L(R) and nonempty L(R-3xy). Counts:20 coprime divisible rows,12 relaxed price rows,7 first rows,2 second rows:
```
(d,h,k;u,v) = (5,2,3;7,23), (47,2,45;7,2532268034186428884551).
```
The first is the denominator (2,3) class of §17.13. The second has first and next lattice states
```
(2,542628864468520475261)
(2,77518409209788639323)
(2,11074058458541234189)
(1,363334584663567159820)
```
The residual R-6xy=2351391746030255392797 has no bounded row, forcing lattice-only support by §17.18. The fifth residual4523489212255557470154 is also impossible, with positive cross. Thus all cases having a factor with <=3 active zeros are excluded.

### 2. Remaining allocations: odd four-zero factor

Otherwise the active-budget pair is dominated by (4,5), raw product cap9*17=153 and d<=77. Let alpha be the four-zero factor, beta the other, both >c. Sharp caps give alpha<=25/27, beta<=79/81. Hence j>=3 impossible. For j=2 and d>=4, c>=71/81; odd four-zero raw-count possibilities are5 (unary chain),7 (size2+1),9 (three size1 children). The latter two have caps23/27 and17/27 (state §32), so only five raw tokens. To exceed71/81, a five-token sum must have exactly two thirds and at least two ninths: at most one third gives <=7/9, while two thirds and at most one ninth give <=23/27. The strictly subunit constant is therefore
```
alpha=8/9+3^-h, h>=3.
```
For d=4..77 and h=3..d-1 test a=8*3^(d-2)-1, u=8*3^(h-2)+1, exact divisibility and coprimality, k=d-h, v=a/u, depth box, s3(v)<=17 and beta<=79/81. There are10 coprime divisibilities,1 price row,0 first rows. d<=3 is already canonical total-depth rigidity. Thus j=2 excluded.

It remains j=1 and d>=4, c>=53/81. The raw9 four-zero factor is impossible by its cap17/27. For raw7, its structure is one primitive b plus the product of a two-active-zero constant x (three reciprocal tokens, possible unit) and a one-active-zero constant y (two reciprocal tokens, <=2/3), times a possible additional reciprocal scale. If b<=1/9, a nonunit x gives <=17/27; x=1 with y<=4/9 gives <=5/9; scale<1 gives <=1/3. Thus only x=1,y=2/3, scale1 remains, giving alpha=2/3+b, already excluded in part1. If b=1/3 then scaled xy>26/81, so scale1. With x=1, y must contain a third, giving alpha=2/3+3^-h or the forbidden unit. For strict-subunit x:
- y<=10/27 gives xy<=70/243<26/81.
- y=4/9 forces x>13/18, hence x=7/9; alpha=55/81.
- y=2/3 forces x>13/27. If its three-token constant has one third, only x=5/9 can exceed this strict threshold, giving alpha=19/27. If two thirds, x=2/3+3^-r,r>=2, giving alpha=7/9+2/3^(r+1). No other x qualifies.
This exhausts raw7, including possible internal unit constants.

For raw5, the chain sum has exactly one or two thirds. One third and at most two ninths would give <=17/27; hence with one third it has at least three ninths, giving alpha=2/3+3^-h, already excluded. With exactly two thirds it has the form
```
alpha=2/3+3^-i+3^-j'+3^-h, 2<=i<=j'<=h.
```
If all three deeper tokens coincide, carry them into one, reducing to the already excluded size2 constant or to a unit. Otherwise their greatest depth h is also the reduced denominator depth (one or two, not three, tokens at depth h), h>=3 or h=2 with all three equal already removed. This gives a complete direct enumeration with no factorization of the large complement numerator.

For clarity the candidate families in the last case are exactly
```
alpha=55/81, 19/27, 7/9+2/3^h (h>=3);
alpha=2/3+3^-i+3^-j'+3^-h (2<=i<=j'<=h, h>=3, not all equal).
```
Use d=4..77, h<d, a=2*3^(d-1)-1, the exact reduced numerator u of alpha, v=a/u and k=d-h. Require coprime divisibility, prime-to3 reduced depth boxes and beta<=79/81, s3(v)<=17. Deduplicate identical (u,h) within each d BEFORE testing. This gives1,423,722 candidate constant/depth pairs,18 coprime divisibilities,5 price rows,5 first rows and3 second rows:
```
(d,h,k;u,v)
(5,3,2;23,7)
(16,3,13;23,1247731)
(20,5,15;167,13919299).
```
The first is canonical (2,3). In the second the first (3,461118), second (6,117933), empty residual L(R-6xy) force lattice support, and third residual4987386 is impossible. The last row is excluded even before further coefficient analysis: s3(13919299)=17 (digits 222012011200121). A five-active-zero odd root can reach17 raw tokens only with FOUR size1 children, since the other size partitions give at most13,11,9,7. Such a constant cannot exceed 1/3+(2/3)^4=43/81, whereas beta=13919299/3^15>43/81. With fewer than five active zeros the raw cap<=9 is insufficient. Thus the last relaxed row is not a possible supplied constant state. This is why separate raw-count and value maxima must not be treated as a jointly attained envelope.

**Replay details.** All three enumerations above use integer powers of three (arbitrary precision), exact remainder and gcd/extended Euclid, digit mass by repeated division by3, and exact row inversion (never search all numerator magnitudes). For the raw7 enumerate u=55,h4; u=19,h3; and u=7*3^(h-2)+2 for h=3..d-1. For raw5 enumerate h=3..d-1, i=2..h, j'=i..h, skip i=j'=h, u=2*3^(h-1)+3^(h-i)+3^(h-j')+1. For both families discard u outside (3^(h-1),3^h) or divisible by3 before deduplication. Use inverse residue for the first and second row; all constants exceed1/3, so bounded states are unique. These are symbolic complement/shape families with finitely bounded reduced depths, not tests of any fixed numerical integer-complexity target.

### 3. Rank enlargement and scope

Combining §69 (all higher arity), §70 (rank-six L>=6), §71 (L5) and §72 (L3–4 at rank six), the only prior rank-seventeen possibility was a dimension-one L2 binary exposed branch with seven positive vertices and eleven zero vertices, one of sixteen residual shapes in §64. Parts 1–2 above rule out L2 at this budget without using its positive vertex bound. The ten-zero theorem and the positive-rank-six obstructions of §§60–63 imply D=z+d_+>=17 and identify equality only at z=11,d_+=6. Equality is now impossible. Hence
```
D >= 18
```
for every genuinely improving fractional reciprocal ternary witness subject to the canonical extraction and actual-collision hypotheses of §§39–60. This is the strengthened unconditional necessary COLLISION-RANK barrier within that model; it is NOT an intrinsic lower bound on integer complexity for arbitrary n, and not a proof of the unrestricted normalized support equality. Higher-positive-rank L3 symmetric or L6 modes may still coexist with eleven zeros, and twelve-zero smaller-rank branches are not addressed. The next rank18 frontier consists of (z,d_+)=(11,7),(12,6); other rank allocations already lie above18.


## 74. Earliest fractional path reserve and complete eleven-zero rank-seven exclusion (31 December 2026)

**Exact-state synthesis / overlap audit at `1bf33958201de30488cee93cb2cc28edc35fc6d2`.** Checked THEORY.md, both indexes, this packet §§39–44,57–74 through §73 before insertion, canonical asymptotic §§17.128–148,159,165, state/feasibility §§28–32 (especially face restriction §30), weighted normal form, structural reconstruction, fixed-defect ranks and sparse-digit rigidity. Section 70 excludes small zero-free factors on <=4 positive vertices by shape cases; §72 excludes symmetric nonlattice pairs with <=7 local positive vertices; §73 closes rank17 and identifies the new two allocations. The following strict extension proves a general earliest fractional path identity/reserve, extends the small zero-free obstruction to five vertices with a controlled gap alternative, and transfers the two residual coefficient classes through exact origin-face contraction. This rules out the ENTIRE z=11,d_+=7 part of the rank18 frontier. No numerical target or assertion for the remaining z=12,d_+=6 allocation.

### Earliest fractional labels in a connected zero-free rooted component

Work in the normalized positive forest with a single positive root of shift s>0 and every vertex shift strictly positive. Primitive reciprocal B-powers b_v=B^(-j_v), j_v>=0, with B integer >=2; full leading coefficient one. For a nonempty order ideal I of the rooted positive skeleton, its single raw coefficient is product of omitted boundary primitives. It is strictly fractional iff some omitted child v of a selected parent has j_v>0. For each strict vertex v other than root define P_v as the entire proper ancestor path, an ideal. Every fractional ideal contains at least one P_v, with v absent. Since shifts strictly positive, its weight is at least the minimum weight m among these paths. Conversely each P_v at minimum m is itself fractional, with strict v on its boundary. Equality of weights for a fractional ideal implies it equals some such P_v, because every extra vertex would strictly increase weight.

Thus the fractional raw labels at the earliest fractional weight m are exactly the DISTINCT minimizing ancestor paths P_v. Their terminal parents are mutually incomparable: along a proper ancestor path weights strictly increase. Select one strict child of each terminal parent. These children are distinct and not any of the terminal parents (incomparability); therefore k distinct minimum fractional labels require at least 2k vertices among parents and chosen children. If all immediate root-child primitives are unit, the root cannot be one of these terminal parents and one further vertex is required:
```
#positive vertices >= 2k+1.                              (1)
```
At m, no other fractional raw labels exist; each has mass <=1/B. A unit raw label at the same weight would make the collected coefficient exceed one, violating the necessary coefficient cap. Therefore if all earlier raw labels are unit and the earliest fractional fiber must have collected coefficient one, k>=B and the reserve r>=2B+1 follows. This is a general earliest-fractional-fiber obstruction, distinct from the earlier collision-rank bound on all exceptional path ideals (§43). It concerns the supplied normalized reciprocal forest; arbitrary declared primitive values do not have the 1/B gap.

### Five-vertex gap rigidity and application to L6

Suppose B=3, A_s=1 and every occupied position strictly between s and2s has coefficient one, while A_(2s)=2/3. The root's first positive coefficient is the product of immediate child constants, so all these primitives are unit. With at most FIVE positive vertices, (1) bounds the number k of first fractional labels by2. The earliest fractional collected coefficient is then <=2/3, and must occur exactly at2s: any earlier fractional raw term could neither be made unit by at most two reciprocal fractional terms nor coexist with a unit raw term. At2s the value2/3 forces exactly two raw tokens each1/3. Equality in (1) forces five vertices, the root with two direct children and one strict grandchild below each. The two minimizing parent paths have weight2s, so both direct children have shift s. It follows that there are NO positive occupied positions in (s,2s). This argument extends §70's <=4 impossibility to a precise five-vertex shape/gap classification. It does not forbid this shape itself: it has the required first coefficients but no intermediate slots.

For the three L6 eleven-zero residual pairs of §70, A is the low-depth factor of constant1/9 and B the odd-numerator larger-depth factor with constant >25/27. B needs all five remaining active zeros by state §32, so A is entirely zero-free. It is connected: two original positive roots would have pure reciprocal subunit constants <=1/3 by Newton stripping, and grouping the rest yields the impossible first-coefficient upper bound 2/3+1/9. The exact first/second rows give A_s=1, A_(2s)=2/3, and every occupied position in (s,2s) has A coefficient one. If A has <=5 vertices the preceding lemma forces the gap there; uniqueness of the first row implies B has the same gap. Therefore at3s the only positive-positive contributions are the two endpoint pairs. The three forced residuals (factor numerators ordered low depth then high depth) are
```
(2,7;1,2105)     3852
(2,8;1,6317)    11142
(2,9;1,18953)   33012
```
None has a bounded coefficient state. This excludes the zero-free small factor at rank seven as well as rank six. In dimension one with positive local rank7 there are eight positive vertices in total; B must have >=3, since B is strictly larger in Newton length and the larger-two-block short-ray theorem §63 would otherwise force A binomial. Thus A has <=5 as required.

### Origin-ray transfer at local positive rank seven

At z=11 every genuinely improving reciprocal branch is binary by §69. Sections 70–73 leave only L6's three pure low-depth cases and L3's two symmetric nonlattice cases at higher positive rank. At positive local rank7 and Newton dimension t>=2, the ternary individual internal reserves a_i>=t (state §30, §60) force t=2, since d_local=t+a_A+a_B>=3t. There are r=9 positive vertices, each factor has at least four, hence neither more than five.

Every origin-ray face restriction preserves factor constants, the almost-unit property, and the normalized reciprocal-menu forest (state §30's exact restriction/edge contraction). The number of retained positive blocks on a ray is the dimension of its raw face span. In L6 restricting the zero-free factor cannot introduce zero nodes and cannot increase its positive-vertex count, so its ray polynomial has <=5 vertices, the three-row contradiction above applies on ANY such ray, eliminating this case.

For the two L3 symmetric pairs ((5,6;242,487),(6,7;728,1459)), the proof of §72 shows that ANY one-dimensional realization must have at least EIGHT positive vertices across the two factors: if <=7 then at least one factor has <=3 and the symmetric earliest atom/nonlattice argument excludes it. This is a local theorem about these constants, independent of global zero budget. Apply it to each of two independent origin rays of the common planar Newton cone. By §62, the raw preimage spans of two origin faces with disjoint projected spans have disjoint raw spans (a common positive equality-block vector in the kernel is impossible). Consequently the sum of positive free-block dimensions of the restrictions to both rays is at most the total original positive skeleton dimension r=9, whereas the two symmetric restrictions require at least8+8=16. Contradiction.

Thus every exposed branch with eleven zeros and local positive rank <=7 is excluded, using earlier rank-six closure for the lower ranks. In particular equality D=18 can no longer occur with z=11,d_+=7. The surviving global rank18 allocation is now **z=12,d_+=6** (local dimension-one non-antichain cases as in §64, but with one additional zero). The global necessary D>=18 remains unchanged; we do not claim rank19 until twelve-zero rank-six witnesses are excluded.

**Exact general-input controls.** Independently enumerated parent-before-child connected rooted trees of n=2..5, each shift in {1,2,3}, root depth2, all direct child depths0, all deeper primitive depths0..2. Enumerate every nonempty ancestor ideal, raw boundary depth and coefficient on the integer scale 3^(sum primitive depths); aggregate equal weights. Among 70,425 assignments, 64,044 have fractional raw labels; in every such case the minimum fractional fiber consists entirely of distinct minimizing proper ancestor paths, with at most two labels. Six assignments meet the additional conditions all positive coefficients<=1, A_s=1, A_(2s)=2/3 and every earlier occupied coefficient unit; all six have exactly five vertices, two equal-shift direct children and NO occupied point strictly between s and2s. The symbolic lemma proves the full unbounded statement; these are matched finite structural controls. The three L6 first-through-third row residuals are as in §70 and verified again by the bounded row equation. No fixed-target solver or literature priority claimed.


## 75. Twelve-zero arity-three short and long outer-chain exclusions (31 December 2026)

**Swarm cross-lane synthesis / overlap audit at `1d9cbd0d94ab9244d593336ce9b904174d71935b`.** Inspected all 20 project records (19 ordinary, one Work, zero eligible sends). Checked THEORY.md, both indexes, this packet §§60–74, canonical asymptotic §§17.140–148,159,165, state/feasibility §§28–32, sparse-digit rigidity, fixed-defect ranks and structural reconstruction. Sections 68–69 close the eleven-zero higher-arity frontier, §74 leaves only z=12,d_+=6 at rank18. The new strict extension excludes ternary arity-three branches at twelve zeros for L2 and L>=6, plus pure-child L3–4 and no-third outer L4 modes. It applies the exact parity-refined price caps rather than extending eleven-zero conclusions without proof. No fixed-target work.

### L2 arity three at twelve zeros

As before, both outer terms are strict reciprocals, the nonpure branch constant c>=5/9 is odd, all three factors active odd, and their available total active budget<=10. The maximal allocations are (2,2,6),(2,3,5),(2,4,4),(3,3,4). Except (2,4,4), at least two child constants <=7/9, so c<(7/9)^2<17/27. The only nonpure two-term complement below17/27 is5/9 of depth2, impossible for three nonconstant factors. For (2,4,4), c<=(7/9)(25/27)^2<7/9, so the first outer primitive is1/3, c=2/3-3^-d. Depth d>=3, and the two-zero factor must have constant>c/(25/27)^2. This exceeds19/27 already at d=3. By §68's three-token constant gap, the two-zero factor must be7/9. Its reduced numerator7 divides a=2*3^(d-1)-1. Since 3 has order6 modulo7, d is congruent5 modulo6, so d>=5.

Now each four-zero factor is strictly greater than c/[(7/9)(25/27)] >= (2/3-1/3^5)/[(7/9)(25/27)]. This threshold strictly exceeds both23/27 and73/81 (=8/9+1/81). Its only possible odd raw shape is thus the five-token unary chain (state §32: other odd shapes have caps23/27,17/27). To exceed73/81 with five reciprocal tokens, the strict subunit constant must be exactly25/27: the greedy maximum needs two thirds and two ninths; with any deeper fifth token than1/27 it is<=73/81. Both factors would therefore have equal reduced numerator25, contradicting pairwise coprimality. This excludes L2 arity three at twelve zeros. More generally arity>=4 at L2 is impossible: with budget10 and each active odd budget>=2, at least three factors have <=3 active zeros, and their product <=(7/9)^3<5/9.

### Pure-child L3 and L4 modes

An almost-unit product cannot have two pure reciprocal factors (first coefficient <=7/9 by grouping remaining factors, §68). At L3 with a pure child, c<1/3 forces two preceding thirds, c=1/3-3^-d>=2/9, pure factor1/3. The other-factor product P=1-3^(1-d)>=8/9 for three factors, since d>=3. Both other factors strictly exceed8/9, each requires >=4 active zeros. Available budget9 gives sizes4+4 or4+5; state §32 caps their product by max((26/27)(79/81),(25/27)(80/81))<26/27. Thus d=3, and all depth-one constants are <=2/3, impossible for P>=8/9.

At L4 with a pure child c<1/3 forces two thirds and c>=1/9, hence pure factor1/3. The other product P=1-3^(1-j)-3^(1-d)>=2/3 by the first coefficient and cap of their grouped product; j,d>=2. If j=2 then P<2/3. Otherwise P>=7/9. The other two factors have odd numerators and available active budget eight. If either has <=3 active zeros its cap7/9 gives P<7/9; hence both have exactly4. The product cap (25/27)^2<71/81 gives j=3 and d<=4, since j>=4 forces P>=25/27 and at j=3,d>=5 gives P>=71/81. But both odd nonpure factors have depths>=2 and the pure child depth1, so d>=5. Contradiction.

If L4 has all three factors active, maximal odd allocations with budget8 are (2,2,4),(2,3,3), so c<=(7/9)^2*(25/27)=1225/2187. If no preceding third, the only possible complement below or equal to this cap is5/9 (four ninths); replacing even one ninth by a smaller reciprocal gives c>=17/27>1225/2187. Depth2 is impossible at three factors. Thus only one or two preceding thirds remain in all-active L4.

### Long chains L>=8

For L>=10, available active budget<=2 cannot accommodate two nonpure factors. At L9, budget3, odd L means exactly one even numerator, forcing pure child and (1,2) active allocation. The first-sum upper bound (2/3)(7/9)+(2/3+7/9)/3=1 and the equality obstruction of §68 exclude it. At L8, budget4, even L odd product forces pure child and two odd size2 factors. Pure constant <=1/9 fails the first sum, hence pure1/3. As in §68, both other constants must exceed2/3, and one is7/9 (otherwise both <=19/27, first-sum cap703/729<1). Coprimality forces the other2/3+3^-h,h>=3. Raw cap3*3=9 gives d=h+3<=8, h=3..5. Complement digit mass is respectively6,8,10, so h=5 fails. For h3,4 the first equation is respectively
```
7i+19j=110, 1<=i<=9,1<=j<=3;
7i+55j=344, 1<=i<=27,1<=j<=3.
```
Both impossible by direct bounded substitution.

### Exact L6–7 census

At L6 available active budget six, odd product. All-active sizes2,2,2 have raw cap27. Pure-child modes with two odd active factors have maximal allocations (2,4),(3,3), cap27; a pure constant <=1/9 fails first-sum even with the largest caps, so pure1/3 only. In all cases d<=16. At L7 budget5, all-active sizes (even1;odd2,odd2) raw cap18, d<=12. Pure child must be1/3 by the first-sum cap, and other active maximal allocations (1,4),(3,2). In the even1 case the first sum forces the even factor >1/2, hence2/3; two depth-one factors whose constants sum to one are impossible with a third strict subunit factor by §68. Pure case (3,2) raw cap12, d<=9 (we allow d<=12 in the broad census).

Replay by d=3..16 or3..12, b=3^d-a with nonzero final digit, canonical digit mass <=L congruent L mod2, a>1. Factor a by ordinary exact trial division (all inputs <=3^16). Allocate whole prime powers among three nonempty groups and order equivalent groups to avoid duplicates; for pure case allocate between the two nonempty groups and append numerator1 at depth1. Apply the displayed budget/parity digit and value caps and first-sum bound; enumerate positive depth compositions. With boundary row
```
sum_i (a/u_i)x_i=R=3^(d-1), 0<x_i<=3^(h_i-1)
```
at most one factor can be <=1/3 by the first-sum bound. Thus at least two variables are uniquely determined by CRT modulo their numerator because their coefficient box upper endpoint is smaller than that numerator. Solve the omitted variable by exact integer division; if all three fixed, check equality. Use the same box test with nonnegative variables for second row, whose residual is R-3 sum_(i<j) x_i x_j u_k (k the other factor). This proof of row uniqueness is independent of any cost price. In pure case the pure first row is forced1.

Exact counts (price includes first-sum rejection):
```
L    complements     all-active allocations   price/first/second   pure price/first/second
6       45079                 41122                 3/1/0                   24/5/0
7       20028                 41752                10/4/1                    8/3/0
```
The one surviving L7 all-active price/second row is
```
d=8; depths (1,3,4); numerators (2,19,55);
first x=(1,9,4), second y=(0,2,1), R=2187.
```
For a general three-factor product the nonmultiple-support criterion extends §17.18: if t is the least nonmultiple of least positive exponent s, all contributions at t from previous positive indices are absent, hence first row x. At s+t only two distinct-factor positive indices s,t can contribute (three positive terms involving t require >=t+2s; prior multiples cannot sum to s+t). Their cross equals twice the first cross sum C=sum_(i<j)x_i x_j u_k. If R-6C<0 no such t can exist. Here C=643, R-6C<0, so every support lies on sZ. At lattice index3 the pair endpoint sum is163, triple term36, residual2187-3*163-9*36=1374; unique row(0,8,13). At4s, pair convolution sum989 and triple convolution17 give residual2187-3*989-9*17=-933, impossible. This closes L7. All exact counts can be reproduced by digit-vector recursion with the budget parity and prime-power allocations above; no probabilistic factorization or unsupported coefficient-state assumption is used.

**Frontier consequence.** For z=12,d_+=6 the only arity-three shapes are still the three tuples of §64. They now require L in {3,4,5}; L3 and L4 cannot contain a pure child, and L4 must have one or two preceding thirds. All L2 and L>=6 arity-three modes are gone, independent of these positive shapes. Binary witnesses at twelve zeros and arity-three L3–5 are not yet resolved. Global D>=18 is unchanged.


## 76. Twelve-zero length-four triple exclusion by exact prime-power and coefficient census (31 December 2026)

**Literature synthesis / existing-idea audit at `32ccc74f3c1dfe69171375cc7ffc961bb4087056`.** Read THEORY.md, both topical indexes, this packet §§60–75, canonical asymptotic §§17.140–148,159,165, state/feasibility §§28–32, sparse-digit chambers, fixed-defect rank shells, and the ternary-digit/structural-reconstruction maps. Section 75 has already excluded pure L4 triples and supplied the all-active cap, but leaves one or two preceding thirds open. The eleven-zero L4 exclusions do not prove this twelve-zero case. This is a strict extension, using the same canonical structural machinery, with complete exact finite replay. Altman's [Representing Numbers of Bounded Defect](https://arxiv.org/abs/1603.06122) gives a finite low-defect polynomial representation of bounded intrinsic defects; Altman–Arias de Reyna [Stability and self-similarity](https://arxiv.org/abs/2111.00671) treats substantial low-defect polynomials and their eventual generic evaluations. Neither statement alone provides the collision-rank-specific reciprocal coefficient exclusion here. We use the normalized supplied forest hypotheses rather than identifying all bounded-defect integers with this restricted reciprocal family.

**Theorem.** No genuine three-factor almost-unit normalized ternary reciprocal branch with four preceding unary zero roots and at most twelve zero vertices exists. This is independent of its positive-skeleton shape.

Proof. The pure case is §75. Let the remaining all-active factors have reduced constants u_i/3^(h_i), pairwise coprime odd u_i>1 and sum h_i=d. Their active budgets are dominated by permutations of (2,2,4) or (2,3,3). By state §32, the pairs (raw-token cap, subunit value cap) are (3,7/9),(5,7/9),(9,25/27) at odd sizes 2,3,4. Their product c=a/3^d has c<=1225/2187. The raw-token cap M<=81 implies d<=floor((M+4-1)/2)=42 by the complement digit identity in §17.147. The reduced complement b=3^d-a has nonzero units digit, canonical ternary mass 2 or 4, and a>1. Enumerating this relaxed set gives 1,720 complements, so it is harmless to include a complement with additional representations not attainable by exactly four outer reciprocals.

For each a factor it into prime powers, allocate these intact among three nonempty groups (coprime reduced numerators), sort the three numerators, then enumerate every positive ordered depth composition h1+h2+h3=d. Impose the two alternative raw/value budget allocations including product digit mass bound 81 or75. Each factor must be strict subunit and the first-coefficient necessary sum <= its upper bound, yielding c1*c2+c1*c3+c2*c3>=1. Seven rows remain:
```
d    u1,u2,u3          h1,h2,h3
8    5,19,23           2,3,3
10   7,23,163          2,3,5
11   5,19,619          2,3,6
12   5,7,5059          2,2,8
13   19,29,643         3,4,6
15   19,55,4577        3,4,8
15   5,19,50347        2,3,10
```
By common least positive exponent s (§17.165), the coefficient row is sum_i (a/u_i)x_i=3^(d-1) with 1<=x_i<=3^(h_i-1). Only the final line admits a row, namely x=(3,1,17489). At 2s the cross terms are compulsory; C=3*1*50347+3*17489*19+1*17489*5=1235359. The remaining row has right side 4782969-3*C=1076892 and nonnegative variables. Reducing modulo5 requires x1 congruent4 modulo5, while its box upper endpoint is3. Contradiction. Thus even this relaxed constant/row census is empty.

**Exact replay specification.** The following is sufficient to reproduce all counts without a heuristic pruning assumption. All integer operations are exact; primality was checked using Sorenson–Webster's proved [first thirteen prime-base threshold](https://arxiv.org/abs/1509.00864), 3317044064679887385961981, which strictly exceeds 3^42. The bases are 2,3,5,7,11,13,17,19,23,29,31,37,41 (separate small-prime divisibility checks). Pollard rho was used only to discover divisors; every returned split, primality claim and reconstructed product was checked. Exact trial division is an alternative, not required for speed.
```
counts = [0,0,0,0,0] # allocations, price, price+sum, first, second
for d in 3..42:
  for b in all d-digit ternary words with digit sum in {2,4} and b%3!=0:
    a=3^d-b
    if a<=1 or 2187*a>1225*3^d or s3(a)>81: continue
    for distinct sorted u=(u1,u2,u3) from assignments of whole prime powers of a
        to 3 nonempty bins:
      counts[0]++
      for h positive ordered composition of d into 3 parts:
        if any ui>=3^hi: continue
        if not any permutation z of (2,2,4) or (2,3,3) with:
            s3(a)<=prod raw(zi), s3(ui)<=raw(zi),
            ui/3^hi <= cap(zi) for all i: continue
        counts[1]++
        if u1*u2*3^h3+u1*u3*3^h2+u2*u3*3^h1<3^d: continue
        counts[2]++
        x=row(a,u,h,3^(d-1),1)
        if x is absent: continue
        counts[3]++
        C=x1*x2*u3+x1*x3*u2+x2*x3*u1
        if row(a,u,h,3^(d-1)-3*C,0) exists: counts[4]++
```
For row(A,u,h,R,lo), reject negative R. At most one ui<=3^(hi-1) by the first-sum cap (if two constants <=1/3, pair sum<7/9). For every other i solve xi=(R*(A/ui)^(-1)) mod ui, choose the least nonnegative representative, and reject unless lo<=xi<=3^(hi-1)<ui. Subtract these contributions. If one variable remains it is fixed by exact division; otherwise residual must vanish. This is valid for both rows, even when second-row support is absent in some factors. Measured counts [9842,7,7,1,0]. The complement count is 2d-2 at each depth d=3..42. All seven explicit candidate rows and the lone first row were inspected separately.

**Frontier.** With §75 this leaves only L3 or L5 for arity three at twelve zeros (L3 all-active; L5 pure/all-active); binary modes are unchanged. Global D>=18 remains the proved necessary rank. The finite census is a general structural theorem about the normalized ternary grammar and not fixed-exponent solving or an intrinsic integer-complexity lower bound outside the stated model.


## 77. Complete twelve-zero length-five triple exclusion (31 December 2026)

**Literal-one synthesis / overlap audit at `3dc547a9eeafb67156addf9391db1284aaf7c92d`.** Read THEORY.md, both topical indexes, canonical asymptotic §§17.140–148,159,165, this packet §§60–76, state/feasibility §§28–32, sparse-digit chambers, fixed-defect rank shells and ranked-residue windows. The eleven-zero length-five census (§68) and twelve-zero L4 exclusion (§76) are prior results, not proofs of L5 at twelve zeros. The following strict extension completes that mode, leaving only L3 at arity three. It is an exact general grammar exclusion with no fixed endpoint solving; compare Altman's bounded-defect representation (https://arxiv.org/abs/1603.06122) for the distinction between a supplied normalized reciprocal grammar and all intrinsic low-defect expressions.

**Theorem.** No normalized ternary three-factor almost-unit branch preceded by five unary zero roots has total zero budget <=12, regardless of its positive-skeleton shape.

Proof: put c=a/3^d=1-sum_(j=1)^5 3^(-r_j), in lowest terms, with factors c_i=u_i/3^(h_i). Product numerator a is even, exactly one factor has even numerator, positive depths sum d, numerators are pairwise coprime. All factors strict subunit, common least positive exponent, and positive coefficients integral on the corresponding Newton grid as in §§17.141,159,165. Available active-zero budget is seven.

If a pure reciprocal factor has constant gamma, group the other two into D. Every coefficient of D is <=1 by multiplication with the leading term of the pure factor; first row entails D0>=1-gamma. Gamma<=1/9 is impossible because both active budgets sum <=7, and their parity-conditioned value product is <8/9: possible allocations dominated by (even1,odd6),(even3,odd4),(even4,odd3),(even5,odd2), with the odd-six cap <1 sufficient for the first allocation. Thus gamma=1/3, and c>=2/9. In the even-one case, first-coefficient bound forces even factor >1/2, hence exactly2/3. Two depth-one factors with constants summing to one are impossible by §68. The remaining pure allocations are (even3,odd4),(even4,odd3),(even5,odd2) with maximum raw product 36, giving d<=20.

All-active allocations are dominated by (even1;odd2,odd4), (even1;odd3,odd3), (even3;odd2,odd2). Maximum raw product54 gives d<=29. Product value <=392/729 (state §32); the bound applies to the pure modes as well. For all modes enumerate d=3..29, b=3^d-a with nonzero units digit and canonical ternary mass 1,3,5, a>1, s3(a)<=54, c<=392/729; for pure modes additionally d<=20 and c>=2/9 (a relaxed extra cap c<=800/2187 was imposed and is automatic for any pure factor1/3). This gives 4,841 complements, including 1,140 pure candidates. Next allocate whole prime powers of a to distinct nonempty numerator groups; put even group first and other active odd groups in increasing order. Pure gamma=1/3 is appended as u3=1,h3=1. Enumerate all ordered positive depth compositions; impose strict subunit, individual raw digit mass/value caps of at least one matching allocation, and product digit mass cap for that allocation. For reproducibility the menu pairs (raw,value) are
```
even1 (2,2/3)    even3 (4,8/9)    even4 (6,26/27)    even5 (10,80/81)
odd2  (3,7/9)    odd3  (5,7/9)    odd4  (9,25/27)
pure  (1,1/3)
```
Use all permutations of the odd positions of a menu, with the even group first. Apply the first-sum inequality, first row, and second row defined in §76, with exact modular inversion on the large-numerator boxes. The same complete prime-base check applies since 3^29 is below its threshold; all splits and products verified. Exact replay totals:
```
                 allocations   price   price+sum   first   second
all-active          60158        100       82        28       1
pure                 5527          0        0         0       0
```
The only survivor has d=7, a=710, u=(2,5,71), h=(1,2,4), first x=(1,2,9), second y=(0,0,6). R=3^(d-1)=729, first cross C=223, and R-6C=-609<0. Thus the general triple nonmultiple criterion (§75) confines all support to multiples of the common first exponent s. At 3s pair convolution C3=54, triple T3=18 and residual R-3*C3-9*T3=405. Unique row z=(1,0,5). At 4s pair convolution C4=232, triple T4=12 and residual 729-696-108=-75<0. Contradiction.

These row steps are compulsory: every positive cross coefficient requires an occupied term of H, hence total exactly one. More explicitly, at level n use C_n=sum_(i=1)^(n-1) [w1(i)w2(n-i)u3+w1(i)w3(n-i)u2+w2(i)w3(n-i)u1] and T_n=sum_(i+j+k=n;i,j,k>=1) w1(i)w2(j)w3(k). Apply row(a,u,h,R-3*C_n-9*T_n,0), with previously forced w rows. No assumption on subsequent degree or shape is needed. All 28 first-row outcomes were checked; the three displayed forced rows and negative residual were separately evaluated exactly.

**Frontier.** By §§75–77 a twelve-zero arity-three branch can occur only at L3 and must be all-active. Binary branches at twelve zeros remain open; global D>=18 is unchanged. This is a normalized reciprocal structural theorem and not an unrestricted intrinsic lower bound.


## 78. Complete twelve-zero length-three triple exclusion by odd-prime order and finite coefficient state (31 December 2026)

**Exact structural synthesis / overlap audit at `02b3775162971c31624eeb5784abbda1aba3499e`.** Read THEORY.md, both topical indexes, this packet §§60–77, canonical asymptotic §§17.140–148,159,165, state/feasibility §§28–33, structural-divisibility-and-reconstruction and weighted normal form. The eleven-zero L3 census (§69), prior symmetric pair order argument (§72), twelve-zero L4/L5 exclusions (§§76–77), and new six-zero joint scalar cap (§33 of state/feasibility) are prior. The new strict extension combines ternary quadratic characters, raw-shape prices and exact coefficient states to close every remaining twelve-zero triple. Compare bounded-defect polynomial theory (https://arxiv.org/abs/1603.06122); this theorem is about the normalized reciprocal model and does not presume such a model captures all unrestricted optimal expressions.

**Theorem.** No three-factor almost-unit normalized ternary reciprocal branch with three preceding unary zero ancestors and at most twelve zeros exists. Together with §§75–77, every arity-three branch at twelve zeros is excluded.

Proof. Pure factors were excluded in §75. The first branch constants c_i=u_i/3^(h_i) have pairwise coprime reduced numerators, exactly one even, all u_i>1; product c=a/3^d, sum h_i=d. Available active budget nine. Maximal allocations (even;odd,odd) are
```
(1;2,6), (1;3,5), (1;4,4), (3;2,4), (3;3,3), (4;2,3), (5;2,2).
```
State §§32–33 give c<=1400/2187 (8/9*7/9*25/27 is the largest relevant product), so the three outer primitive reciprocals must include at least one third. With two thirds c=1/3-3^-d, a=3^(d-1)-1. With one third c=2/3-3^-j-3^-d, 2<=j<=d; j>=4 would give c>=52/81>1400/2187, hence j=2 or3. These families have reduced denominator depth d, and cover all allowed outer descriptions including repeated smaller reciprocals.

### Even-one mode: order and shape compression

Let the even one-zero constant alpha be present. With two preceding thirds, c>=2/9; since the other constants are strict subunit, alpha>2/9. Therefore its two primitive tokens include a third and alpha=1/3+3^-h, h>=1. If h>=2, u=3^(h-1)+1 divides 3^(d-1)-1. The order of 3 mod u is exactly 2(h-1) (if exponent is less than h-1 the residue is not1; between h-1 and 2(h-1), reduce by 3^(h-1)=-1). Consequently the quotient (3^(d-1)-1)/u is even, since 3^(h-1)-1 divides that quotient. This violates pairwise coprimality because u is even. Thus alpha=2/3, and N=d-1 is odd by the exact 2-adic valuation of 3^N-1. In particular no numerator v with Jacobi symbol (3/v)=-1 can divide a: 3^N=1 mod v would contradict multiplicativity for odd N. For odd v prime to3, quadratic reciprocity gives (3/v)=-1 when v=5 or7 mod12. This is a useful directional obstruction, not the reverse implication.

If either odd factor has at most two active zeros, it has a three-token constant beta. Since d>=5, the product of the odd factors is (1-3^(1-d))/2>=40/81, so beta>40/81>13/27. Its three-token value must be5/9 or 2/3+3^-h (h>=2). Indeed with one third but fewer than two ninths it is <=13/27, and without a third <=1/3. These reduced numerators are5 or 2*3^(h-1)+1=7 mod12, all forbidden by the odd-N Jacobi argument. Hence (1;2,6), including every lower budget with a size-two odd factor, is eliminated here without factoring.

In the remaining even-one allocations it suffices to bound d<=51; the following checks even strengthen that implication in some margins. If odd budgets <=4 each, raw count product at most2*9*9. A depth d>51 requires one raw9 odd-four star and the other raw>=7. Two raw9 stars have value<=17/27 each and cannot have product >=(1-3^(1-d))/2. If one raw9 and other raw7, the latter has cap23/27. The star must exceed43/81: otherwise product <=(43/81)(23/27), below the required value for d>51. Above43/81 the star must have its primitive1/3 and all three one-zero child constants2/3 (else one child<=4/9, or primitive<=1/9), so its constant is17/27. Numerator17 has (3/17)=-1, contradiction. When neither raw9, the raw product<=98 gives d<=50.

For budgets3+5 with both odd factors larger than two, the odd-three child has raw5 and constant<=7/9. A depth d>51 requires the odd-five raw count>=11. Its only possible high-raw shapes are raw17 (four singleton children, cap43/81), raw13 (children2,1,1, cap7/9), raw11 (odd three-zero child plus one-zero, cap23/27). The raw17 mode fails the product requirement even at the largest other value. At raw13, the odd-three constant must exceed17/27, hence be7/9. At raw11 it must exceed47/81: otherwise product <=1081/2187, below the required value. The odd-three fork is b+p*c1*c2, each c_i two-token <=2/3; to exceed47/81 it must have b=1/3,p=1 and either both c_i=2/3 or one 2/3 and one4/9. Any further reduction (one below4/9 is at most10/27, both <=4/9, or smaller b or p) gives <=47/81. The possible values 7/9 and17/27 have forbidden numerators7,17. This closes all d>51 in the two-thirds even-one mode.

With exactly one preceding third, c>=4/9, and the other-factor product is at most max(7/9*2173/2187,7/9*79/81,(25/27)^2)=(25/27)^2. Hence alpha>1/2 and is2/3. Allocations (1;2,6),(1;3,5) have total value cap strictly below14/27, impossible since the one-third complement has c>=14/27 at d>=3. The only even-one menu is (1;4,4), with j=2; j=3 gives c>=16/27 above its cap. As d>=5 both odd factors exceed23/27 by product comparison against the other's cap25/27 and alpha2/3. Thus both must use raw5 chains rather than raw7/raw9 shapes. Now M<=2*5*5=50, so d<=26.

### Remaining exact bounded depth and finite state

For other even budgets, only (3;2,4) has raw cap above100: M<=4*3*9=108 and d<=55; all other menus give d<=51. At depth>51 this high raw menu requires raw9 four-zero star, so its constant <=17/27. With one third its total cap <=(8/9)(7/9)(17/27)=952/2187<4/9, impossible. With two thirds, the odd two-zero factor must exceed5/9, because otherwise total cap <=(8/9)(5/9)(17/27)=680/2187 < 1/3-3^-d. Thus beta=2/3+3^-h and its numerator has Jacobi symbol -1. Consequently if N=d-1 is odd this high-depth case fails. For N even, factor a exactly via a=(3^(N/2)-1)(3^(N/2)+1). Both factors are far below the proved first thirteen prime-base threshold 3317044064679887385961981 of [Sorenson–Webster](https://arxiv.org/abs/1509.00864). Merge prime powers of the two factors, including the shared 2-power, before assigning them to bins. At d<=52 the two-thirds numerator itself is below the threshold; at d<=51 so is any one-third numerator. No unverified probable-prime assumption is used.

Now enumerate the two-thirds family for d=3..55 (omit d54 by odd N), and one-third for d=3..51 and j=2,3 where j<=d, imposing the global cap. Allocate each whole prime power of a to one of three nonempty groups, even group first, the odd groups in increasing order. For every ordered positive depth composition apply these relaxed menus (raw count/value cap):
```
even1 2,2/3; even3 4,8/9; even4 6,26/27; even5 10,80/81
odd2 3,7/9; odd3 5,7/9; odd4 9,25/27; odd5 17,79/81; odd6 33,2173/2187.
```
Require each c_i<1, raw mass s3(u_i) <= its cap, s3(a)<= product of caps, and associated value cap for at least one displayed allocation (also permute the two odd positions). The even-one menu enforces u1=2,h1=1,d<=51. In two-thirds exclude its odd2 allocation; in one-third use only (1;4,4) with d<=26 and both odd raw caps5. For other menus using larger relaxed caps in the census is safe after the depth proof.

Next impose sum c_i*c_j>=1; use the exact bounded modular coefficient row solver of §76, then its second row. At most one numerator is <= its first coefficient box endpoint by the first-sum bound. The exact counts are
```
complement rows       150
coprime allocations   125385
menu/depth accepted   11
first-sum accepted    11
first row accepted    5
second row accepted   0
```
Each prime factorization reconstructed and each split checked by exact integer arithmetic. All five first-row survivors belong to the two-thirds family. Display u,h and first-row x, then one of the second-row modular contradictions:
```
d  u                   h         x                second residue>box
13 5840,7,13           8,2,3     1091,3,5         j3:11>9
13 15184,5,7           9,2,2     2603,2,3         j1:13052>6561
16 2,1573,4561         1,7,8     1,224,1631       j3:3517>2187
18 2,1871,34511        1,7,10    1,648,5303       j3:33368>19683
19 8,7,6918223         2,2,15    1,2,4076810      j1:5>3
```
These follow by R=3^(d-1), C=sum_(i<j)x_i*x_j*u_k, residual R-3C, and reduction modulo the indicated u_j (multiply by inverse of a/u_j). Thus no admissible coefficient profile remains. The census is a direct exact finite algorithm, regardless of whether a value passing any single relaxed menu could itself be realized.

**Frontier.** All twelve-zero arity-three modes are now excluded. At necessary actual collision rank D=18 only binary least branches remain (z=12,d_+=6); higher arities must also be treated, where not already excluded by their separate budget arguments. No increase in the global D>=18 bound is claimed before those branches close. The result is independent of the rank-six positive-shape list and applies to any positive-skeleton rank with the stated zero budget. No fixed-exponent work.


## 79. Complete long-chain binary exclusion at twelve zeros (31 December 2026)

**General bounds synthesis / existing-idea audit at `e5b244822bf58df1440299bd68f955d78e9ab35e`.** Checked THEORY.md, both topical indexes, this packet §§60–78, canonical asymptotic §§17.2–4,10,13,15,17–20,26,29–30,140–148,159,165, state/feasibility §§28–33 (six-zero sharp caps and finite reciprocal clipping), fixed-defect rank shells, the ternary digit/shell map and general weighted normal form. §70's long-chain result at eleven zeros, §71's exact projected price recurrence and §78's complete triple exclusion are prior. The new strict extension uses the sharp six-zero value caps and minimum constant price to eliminate **all binary L>=6 branches at twelve zeros**, irrespective of positive-skeleton rank. This is a general structural bound on the supplied reciprocal grammar, not a fixed endpoint calculation.

Proof. For a binary strict subunit almost-unit product with L>=6 preceding unary zero additions, total zero budget 12 gives active budget m=12-L. The reduced constant c=a/3^d has b=3^d-a with nonzero units digit, canonical mass <=L congruent to L mod2; the two reduced constant numerators u,v are coprime, a=uv, depths h+k=d. The raw cap M from §17.147 at L=6,7,8,9,10,11 is respectively 33,18,9,6,3,2; at L12 both would be pure<=1/3, contradicting first-sum. Complement depth bounds floor((M+L-1)/2) are 19,12,8,7,6,6 respectively.

Enumerate b by ternary digit recursion over those depths, with a>1 and s3(a)<=M. Allocate whole prime powers of a to two coprime groups, sort u<=v, allowing unity for a pure numerator (its relaxed cost is zero even if a supplied tree used extra zeros). For each positive h+k=d retain strict subunit values and at least one nonnegative active budget split i+j<=m with matching parity, and both raw-digit/value caps from state §§32–33:
```
z   odd (raw,cap)       even (raw,cap)
0   1,1/3               -
1   -                   2,2/3
2   3,7/9               -
3   5,7/9               4,8/9
4   9,25/27             6,26/27
5   17,79/81            10,80/81
6   33,2173/2187        18,728/729
```
Use z0 exactly for numerator1, product raw bound and opposite-factor parity product equal to 1-L mod2. The unit first coefficient requires u/3^h+v/3^k>=1. Use unique row L(t) of §71, with R=3^(d-1), first positive w=(x,y) solving vx+uy=R and second bounded row solving vi+uj=R-3xy. No unbounded or approximate arithmetic. Exact replay counts:
```
L   complements  allocations   cap/depth  sum    first  second
6   115308        385764        4800       3394   2789   240
7    18731         81175        2240       1342   1064   412
8     1565          2642         592        186    165    64
9      461          1171         228         40     35    19
10      50            61          55          4      4     4
11      20            30          35          1      1     1
```
Different allocations sharing a numerator/depth tuple are deduplicated. All divisor products verified. Largest outer numerator <3^19, and all intermediate divisor inputs in the exact price recurrence below were handled with the checked primality guard of §71; none was incomplete.

For every second-row state with a depth-one factor and opposing depth<=15, §§17.3,10,15,17,26 already imply binomial or impossible. These account respectively for 92,302,56,15,4,1 rows at lengths6–11. All other states (including 45 depth-one high-depth cases at L6) are subjected to the projected exact min-price recursion A/F of §71, rejecting when mu(u,h)+mu(v,k)>m. Reuse memo tables A,F,divisors; measured 1384 rooted states, 5666 forest states, 4600 divisor lists. The numbers rejected are 129,70,1,0,0,0; retained 19,40,7,4,0,0, respectively. No high-depth-one survivor remains. In particular the formerly relaxed pure high-depth L6 pairs (2,7;1,2105),(2,8;1,6317),(2,9;1,18953) fail the exact scalar price test even with six active zeros; this strengthens the earlier shape-specific exclusion §74 without assuming that constant price suffices for full factorization.

Of the retained 70 rows, any depths (2,2),(2,3),(2,5),(2,6) up to exchange are impossible or binomial by §§17.4,13,29. Equal-depth rows with constants summing to1 are binomial by §70's elementary first-cross argument. The symmetric (3,4) numerator sum81 class is resolved by §17.20. Apply §17.18 to all remaining rows; each has empty L(R-6xy), hence support in sZ. The following list gives all remaining positive-cross failures, with factors in the stated numerator/depth order, the forced coefficient prefix, and next residual:
```
L  h,k   u,v       forced prefix                     residual
6  2,4   7,41      (2,23),(0,15),(1,16)                   78
6  3,4   13,55     (9,18),(3,6),(5,10)                   135
6  3,4   11,65     (8,19),(2,13)                         303
6  4,5   67,163    (16,59),(20,7)                       2685
6  3,6   19,571    (6,165),(0,189),(5,16)               3798
6  2,7   7,829     (3,582),(0,189),(3,339)             -1728
6  3,7   13,1513   (8,583),(2,205),(4,401),(0,141)     11433
6  3,8   19,2761   (9,1800),(3,114),(7,1076)           -8829
7  2,4   5,64      (2,23),(0,21)                        117
7  3,4   10,61     (9,18),(3,6),(5,10)                 135
7  3,5   19,110    (9,63),(2,14),(8,29)                -192
7  3,5   10,193    (9,45),(4,20)                       1107
7  3,5   23,82     (9,63),(2,14)                       1431
7  3,5   11,166    (9,63),(2,14)                       1431
7  4,5   40,163    (27,54),(9,18),(15,30),(5,10)       3321
8  3,4   19,55     (6,21),(5,4),(0,18)                  345
8  3,4   13,55     (9,18),(3,6),(5,10)                  135
```
Each residual has no bounded integer row; the preceding cross is nonzero, so it cannot correspond to an absent coefficient. The four remaining rows are
```
L  h,k  u,v      prefix
6  2,4  7,67     (3,6),(0,27),(0,0)
6  2,4  5,61     (3,12),(0,27),(0,0)
7  2,4  2,67     (3,21),(0,27),(0,0)
8  2,4  1,73     (3,24),(0,27),(0,0)
```
For these the second and third slots already imply the only old cross positions are 2s and3s. If no later positive position exists, the first factor is binomial. If t>=4s is the next occupied position, there is no earlier positive-positive contribution there; hence its unique state equals the first state. At s+t the two forced cross terms violate the empty L(R-6xy), even allowing any additional positive terms, because old terms alone are confined to <=3s and there is no other contributing new pair at s+t. This is the renewal-gap argument of §70. Thus the first factor is binomial, giving the direct progression replacement (§17.2), at most d+1<=20 positions and grading <=2 floor(log2 20)=8, below the supplied twelve zero nodes alone.

For exact implementation use the digit recursion, whole-prime-power allocations and row modular inversion of §71. For each surviving pair apply its minimum-price recurrence with total budget m, then the canonical denominator screens above. For the lattice rows, at index n with previous forced vectors (x_i,y_i) use L(R-3 sum_(i=1)^(n-1)x_i*y_(n-i)); stop as an exclusion only on a positive-cross impossible row or the proved renewal gap, not a finite truncation. Both factors' grid and common minimal exponent are the stated structural assumptions. All numbers above are general constant/profile states, not numerical integer-complexity targets.

**Frontier.** All binary outer-chain lengths L>=6 at twelve zeros are closed. Together with §§75–78 and the local dimension rank bound, only binary lengths 2,3,4,5 remain at D=18 (z=12,d_+=6). Global D>=18 is unchanged pending those short-chain exclusions.


## 80. Twelve-zero length-five binary closure at positive rank six (31 December 2026)

**Literature synthesis / pre-commit overlap at `a5de221bd71ee574cf642174b6bcdaec505b618f`.** Checked THEORY.md, both topical indexes, this packet §§60–79 (especially §§42,63–64,71–74), canonical asymptotic §§17.2–4,13,15,20,26,29,148,159,165,168, state/feasibility §§28–33, sparse-digit chambers, fixed-defect ranks and ranked-residue windows. Altman's [bounded defect representation](https://arxiv.org/abs/1603.06122) characterizes intrinsic bounded-defect integers by finite low-defect polynomial families, and [integer complexity algorithms](https://arxiv.org/abs/1606.03635) compute stable representatives. Those finite algorithms do not supply the present exact inverse support test in a prescribed normalized reciprocal tree. The eleven-zero L5 theorem §71 and twelve-zero long-chain theorem §79 are prior. This new strict extension leaves no length-five improving binary branch at positive rank six.

### Exact scalar/profile census

At L5 and total zero budget12, active budget seven. The even/odd parity raw product cap66 gives d<=35. Use §79's parity-conditioned digit/value table and add the safe even-seven cap raw34, strict value<=1-3^-17 (from §32's greedy bound). For d<=20 execute precisely the §79 complement, coprime prime-power bin, depth, price caps, first-sum and coefficient row enumeration, with L=5. Exact counts:
```
d<=20: complements 39843; allocations 254329; cap/depth 5674;
       first-sum 5199; first row 4153; second row 529.
```
For larger depths, all menus except even-one+odd-six have raw product<=36 (pure even-seven cap34), hence d<=20. Instead of factoring large a, use the even-one factor directly: its two primitive tokens sum to alpha=(1+3^(h-j))/3^h with 1<=j<=h. Because five reciprocal tokens sum strictly below1, state §32 gives c>=2/27. Since alpha>c, j<=2. If the even factor has depth h, enumerate h=1..d-2 and j=1,2 up to h. For odd-six factor apply state §33's joint (raw,value) menu. For admissible raw count t we need t>=d-2 by complement clipping and alpha>=1-cap by first-sum. Skip any (h,j) with alpha<=2/27 or no menu satisfying these two bounds. For each reduced complement (same digit recursion with L5, d=21..35 and s3(a)<=66), test u=1+3^(h-j) divides a, v=a/u>1 odd, gcd(u,v)=1 and v<3^(d-h). Require some joint menu with s3(v)<=t,s3(a)<=2t and v/3^(d-h)<=cap. Then the first-sum, first and second row tests are unchanged. Exact counts:
```
d21..35: complements 521002; divisibility/depth 33152; joint cap 570;
         first-sum 444; first row 398; second row 143.
```
This direct route avoids assuming any unverified primality for large complements. Smaller complements and exact price recursion factorization use the checked Sorenson–Webster primality bound as in §71 (https://arxiv.org/abs/1509.00864); all factorizations completed.

For d<=20 the 127 depth-one states with opposing depth<=15 are binomial or impossible by prior §§17.3,10,15,17,26. Apply §71's exact projected constant-price recurrence with total budget seven to the other 402 states (99 high depth-one), retaining 92 (including seven high depth-one), rejecting310. Memo tables: 7372 rooted, 42006 forest, 33213 divisor lists. For high depths all 143 second-state rows receive the same price test: 139 reject, four remain (all depth-one), with 8201 rooted,48702 forest,36067 divisor-list states. The following proof excludes all 96 retained states or replaces their output at the given twelve-zero weak budget.

### Lattice-only and canonical exclusions

29 of the lower-depth retained rows fall in already-resolved classes (2,2),(2,3),(2,5),(2,6) up to exchange, equal depths with constants summing to one, or (3,4) with numerator sum81. Of the other 63 lower-depth rows, 56 have empty L(R-6xy); so by §17.18 their support lies on the least-exponent lattice. The four high-depth rows also have empty L(R-6xy). Apply the exact coefficient recurrence L(R-3 sum_(i<n) x_i y_(n-i)) at lattice index n, with first and second rows already fixed. All output failures below have positive cross, so no alternative zero state; entries are (depths; numerators; failure index; residual):
```
2,4;7,68;4;78
2,4;8,59;3;84
2,4;5,64;3;117
3,5;23,190;4;1125
4,4;58,67;3;822
3,5;16,131;3;1431
3,5;11,184;5;897
3,5;19,98;3;960
3,5;7,208;4;-321
3,6;22,595;5;2628
2,7;7,932;4;-489
2,7;4,1631;3;243
2,7;4,1619;3;2790
3,6;22,287;3;444
3,6;11,508;3;4560
3,7;25,1486;3;5526
2,8;8,4465;3;8163
3,7;26,1009;3;8772
3,7;26,757;4;1863
2,8;8,2459;3;14724
2,8;7,2810;4;5661
4,6;31,634;3;10926
3,7;19,1034;4;1059
4,6;56,337;3;12879
4,6;67,272;3;-420
2,8;4,4313;3;14184
2,9;8,9811;4;19086
3,8;20,2947;3;28731
2,9;4,14699;3;23742
5,6;239,244;5;29247
2,9;4,14215;3;9234
2,9;4,13115;3;40671
2,10;4,44273;5;58926
5,7;121,1460;4;32850
2,10;8,21323;3;-18684
3,9;20,7861;3;115716
5,8;91,5840;4;290199
4,9;80,6643;4;56133
2,11;4,127939;4;246792
3,10;22,22367;5;-112587
3,10;10,47239;3;62721
3,11;22,72469;4;-213810
1,16;2,21523279;4;2690145
5,12;121,355754;3;22260024
3,14;26,1655587;3;5331432
1,16;2,21522631;5;39014784
1,16;2,21516799;4;2668275
1,16;2,20991919;4;896805
1,16;2,16740391;3;37665882
1,18;2,150663523;4;-250209069
1,19;2,581130733;6;-417687720
2,18;8,145281043;4;-144435195
2,18;8,134521003;3;-133932474
2,18;4,225995285;3;998818452
1,20;2,1743385639;6;-1253132655
1,20;2,1700345479;6;-1709089350
1,20;2,1355971711;3;3050936352
1,22;2,12203745403;4;-20266934334
```
The two renewal-gap cases are (2,4;8,73) with prefix (3,3),(0,27),(0,0) and (2,4;2,67) with (3,21),(0,27),(0,0). As in §79, any later occupied t would force the first row at t and the impossible two endpoints at s+t. Hence first factor binomial. Direct progression replacement by §17.2 and §64 costs at most 2 floor(log2(d+1))<=10 <12 (or <=2r from the support count). Thus all 60 empty-nonlattice-row cases close without a positive-rank assumption.

### Nonlattice rank-six exclusions

Of the remaining seven lower-depth constellations, (4,5;80,163) is the full symmetric class excluded by §17.148. The other six have a positive-cross impossibility on the lattice, so require a first occupied exponent t not in sZ, t>s. All earlier positive exponents are integer multiples of s. At t the first coefficient row recurs, because positive-positive sums of earlier indices cannot contribute. At s+t the only cross terms involving nonlattice exponents are precisely the two endpoints (any larger nonlattice exponent leaves a slot smaller than s); previous lattice exponents cannot sum to s+t. Thus the coefficient row at s+t is L(R-6xy). In all six cases both entries of the first, second and s+t rows are strictly positive, and both s+t entries are strictly below their leading unit bounds. The four distinct mandatory positive slots s,2s,t,s+t and their larger monic endpoint give each factor at least five positive occupied positions. For explicit replay:
```
h,k  u,v       first   second  s+t     lattice failure (index,residual)
4,4  64,67     25,8    17,7     9,6     3,1254
3,5  19,224    9,9     8,8      7,7     4,375
4,5  76,163    23,37   12,27    1,17    5,2925
2,7  2,2065    3,183   2,392    1,601   3,1935
3,7  19,1952   4,625   3,333    2,41    3,10062
5,6  121,650   78,69   58,43    38,17   3,36981
```
The equal-depth pair (4,4;64,67) has equal Newton length by §17.159 and constant sum 131/81>1. At their common leading exponent the two leading-times-constant contributions already exceed one; impossible independently of rank.

In positive rank six, §63 excludes Newton dimension>=2, §64 gives seven positive vertices. No child can have two or fewer positive vertices (at most three positive support slots), so the partition is 3+4. A three-vertex factor with >=5 positive slots must be the full antichain or a two-chain plus isolated leaf; chain-three and fork-three have fewer slots. We claim that any such three-vertex factor C necessarily satisfies
```
C0*C_(s+t) >= C_s*C_t.                                  (*)
```
For the antichain, s and t are both atoms of the support monoid (t cannot be a sum of smaller multiples of s). Raw ideals representing atoms are singleton roots. All pairs of roots with different weights s,t are distinct; their unions give disjoint raw labels at s+t. State §28/§42 gives log-supermodularity, and summation over these pairs proves (*), including repeated singleton masses. For a two-chain plus singleton, raw positive weights are p,p+q,r,p+r,p+q+r with p,q,r>0. All five must be distinct, and top is last. If p,r are multiples of s then p+r is another multiple distinct from s,2s (distinct p,r and both >=s), contradicting the only two multiple slots allowed among four pretop slots. If a root is nonlattice, the first such t must be a root: the only alternative is p=s, p+q=t<r nonlattice, but then r must equal s+t from the four slots and p+r exceeds that slot, impossible. Hence roots are s,t, union s+t and (*) is the raw LSM inequality. This also proves that for this forest B of three vertices, remaining slot p+q=2s, so its degree is either 3s or 2s+t.

In scaled coefficient variables (*) reads u*gap>=3*x^2 for one factor, with u its reduced numerator, x its first scaled coefficient and gap its scaled s+t coefficient. For the five remaining rows the signed differences in factor order are
```
19,224    -110,1325
76,163    -1511,-1336
2,2065    -25,1140598
19,1952   -10,-1091843
121,650   -13654,-3233
```
Thus three rows fail whichever factor is size three. Only (3,5;19,224) and (2,7;2,2065) remain with the *larger-depth* factor B necessarily size three. Let A be the shorter factor. Newton homothety §17.159 gives deg A=(h/k) deg B (linear coordinate along common normalized positive ray), and deg A>s+t by both positive gap entries nonunit. In the chain-plus-singleton case just proved, deg B<=max(3s,2s+t); both h/k=3/5 and2/7 give deg A < s+t for t>s. So B is a three-root antichain. Its root weights include s,t and a third r. Its positive coefficient at2s forces r=s or2s because t>s is nonlattice and there is only one other root. If r=s, deg B=2s+t and again deg A<s+t. If r=2s, deg B=3s+t. The ratio2/7 still makes deg A<s+t, excluding (2,7;2,2065).

For the ratio3/5, deg A=(3/5)(3s+t)>s+t forces s<t<2s. In particular deg A<3s. The common generated support monoid (§17.165) is generated by s,t, since B has root weights s,t,2s. Below3s the only member strictly above s+t is 2t (when 2t<3s). Hence deg A=2t and t=9s/7. The first state has A_t=1 and B_t=9/81=1/9, and A_(2t)=1 is its monic leading coefficient. But H_(2t) has at least the two contributions B0*A_(2t)+B_t*A_t=224/243+1/9=251/243>1. Contradiction. No assumptions on unobserved larger coefficients were used.

**Frontier.** All L5 binary branches at z=12,d_+=6 are now excluded, together with L>=6 and all triples. Only binary L2,L3,L4 remain at actual D=18. For higher positive rank the finite nonlattice list is a necessary screen, not a general exclusion. No global increase in D>=18 is asserted, nor an intrinsic general complexity lower bound outside the normalized model.


## 81. Twelve-zero length-four binary closure at positive rank six (31 December 2026)

**Literal-one synthesis / pre-commit overlap at `e0be084311a0ed00b0e87107f16f1146a27ccd13`.** Read THEORY.md, both topical indexes, this packet §§60–80 (especially §§42,63–64,71–72,78–80), canonical asymptotic §§17.2–4,13,15,20,26,29,148,159,165,168, state/feasibility §§28–33, sparse-digit chambers, fixed-defect shells and ranked-residue windows. The pure L4 restriction §71, eleven-zero L4 complete exclusion §72, and twelve-zero six-vertex joint raw/value table and low-cost monoid obstruction §80 are prior. The new strict extension closes twelve-zero length four at positive rank six, using a joint scalar-price screen and an exact nonlattice degree-denominator argument. This is a general normalized reciprocal-tree theorem, not a fixed numerical target.

### Complete finite price census

For L4, pure reciprocal factor is already ruled out by §71 without a zero bound. Both active factors have odd numerators >1 and depth >=2, with available active budget eight. Maximal allocations (2,6),(3,5),(4,4) have raw caps99,85,81, so d<=51. Use the joint raw/value menus
```
odd2: (3,7/9)
odd3: (5,7/9)
odd4: (5,25/27),(7,23/27),(9,17/27)
odd5: (7,79/81),(9,25/27),(11,23/27),(13,7/9),(17,43/81)
odd6: (11,2173/2187),(13,235/243),(19,79/81),
      (21,59/81),(25,17/27),(33,113/243).
```
These follow from §32–33 and the raw-count partitions (odd-five raw11 has an odd-three child and a one-zero child, cap1/3+(7/9)(2/3)=23/27; raw9 uses even-three plus one-zero; raw13 uses 2+1+1 and permits unit size-two child). They dominate all lower active budgets as well. For any menu pair (M,A),(N,B) on either maximal allocation, impose s3(a)<=MN, c<=AB, and c>=min(A(1-A),B(1-B)). The latter is necessary since constants alpha,beta satisfy alpha+beta>=1, alpha<=A,beta<=B; alpha(1-alpha) is concave on [1-B,A]. This inexpensive joint filter precedes factorization.

Generate b=3^d-a with nonzero lowest digit and mass 2 or4, a>1,s3(a)<=99. For d=4..44 retain complements with at least one passing joint menu, factor a into exact checked prime powers, allocate intact to two nonempty bins, sort numerators u<=v. Enumerate h+k=d with h,k>=2 and strict subunit values; require some passing joint menu in one of the two orientations, individual numerator digit masses and value caps, first-sum, first row, second row as in §79. All factor inputs there are <3^44, below the proven Sorenson–Webster threshold of §71. For d45..51, only allocation (2,6) is possible, and odd-six raw cap must be33 because s3(a)>=2d-3>85; hence its constant<=113/243. The odd-two constant must be>=130/243. A strict sum of three reciprocals this large is either5/9 or 2/3+3^-h,h>=2 (one third and fewer than two ninths gives <=13/27). Therefore directly enumerate h=2..d-2, u=2*3^(h-1)+1, plus u=5 at h=2. Test u|a and v=a/u with the exact same individual caps and row tests, without factoring high-depth complements.

Exact counts:
```
depth         complements joint-prepass allocations/divisibility individual+depth sum first second
4..44           177407          5808          21491               614             599   197   82
45..51          137506           329            133                 0               0     0    0
```
The complement count is after digit mass cap99; the high divisibility count includes candidates subsequently rejected for gcd/strict value/caps. Reproducible sparse digit recursion: choose units digit j=1,2, total mass t=2,4, then choose t-j nondecreasing positive digit exponents from1..d-1 with no exponent repeated more than twice. All computations exact; all factor/divisor products verified. Apply §71 projected min-price A/F with budget8 to the 82 rows: 68 reject,14 remain. Memo tables 3047 rooted,15477 forest,12334 divisor lists. Four already resolved by §17.13,29's denominator classes (2,3),(2,5), or equal Newton lengths with sum of constants >1 (5,5;103,191),(5,5;163,241): the two constant-times-leading contributions then exceed one at their common leading position. By §17.18 eight more lack a nonlattice row and their lattice recurrence fails at positive cross:
```
h,k  u,v      index residual
3,5  19,179       3 1203
3,7  23,1711      4 10821
2,8  5,3931       3 12159
3,8  23,5131      3 26988
2,9  7,16867      5 4695
2,10 7,25295      4 31704
2,10 5,35429      3 109125
6,7  271,1961     4 169446
```
For reproduction, initialize first/second coefficient rows and at n compute L(R-3 sum_(i=1)^(n-1)x_i y_(n-i)) exactly. All preceding positive-cross rows admit a single bounded solution and the stated residual admits none. No rejection from a mere truncation.

### Two nonlattice cases and exact rank-six closure

The remaining rows, in factor order, are
```
h,k   u,v       first(s)  second(2s)  gap(s+t)  lattice fail(3s)
3,7   19,2059   8,169     4,389       0,609      8319
2,10  5,47239   3,7086    2,3779      1,472      100620
```
As in §80, each requires a first nonmultiple t>s, its coefficient row equals the first row, and s+t has exactly the two endpoint cross contributions. At rank six dimension one the positive skeleton has seven vertices; dimension>=2 was eliminated in §63. In the second pair both factors have >=5 positive slots (s,2s,t,s+t and strictly later leading unit). Thus sizes3+4, and on either size-three factor §80's LSM necessity u*gap>=3*x^2 applies. The two differences are 5-27=-22 and 47239*472-3*7086^2<0, contradiction in either orientation.

For the first pair A has A_s=A_t=8/9,A_(2s)=4/9,A_(s+t)=0. Its four mandatory positive positions s,2s,t and a separate leading unit imply >=3 positive vertices. B has five mandatory slots (all three initial/gap coefficients strictly subunit, then leading unit), requiring >=3; hence sizes3+4.

If B is size three, it must be antichain or chain-plus-singleton by §80. For the latter deg B<=max(3s,2s+t), too small to give deg A=(3/7)degB>max(2s,t). For the antichain its root weights include s,t, and a third r. The positive coefficient at2s forces r=s or2s, so deg B<=3s+t. The strict inequality deg A>max(2s,t) would require 5s/3<t<9s/4 and deg A<=9s/4. However the common support monoid is generated by s,t, since r is a multiple of s. Its smallest element strictly above max(2s,t) is at least min(3s,s+t,2t)>8s/3, contradiction.

If A is size three, its antichain case is impossible because s,t are two atoms and LSM gives A0*A_(s+t)>=A_s*A_t>0. A chain has at most three positive positions. A fork has exactly four distinct positive positions in this situation: the root s, two root-plus-child labels, then top. Those middle positions must be 2s,t, forcing top s+t, which is absent. Therefore A is a chain plus isolated leaf. Its two atom fibers s,t must both lie within the same component (otherwise the union of raw ideals from distinct occupied roots would contribute positively at s+t); the only component capable of both atoms is the chain. The root shift is s, its full chain label t, and the isolated shift r cannot equal s or t (else another union contributes at s+t). It is >s by minimality. The five raw positive positions are s,t,r,s+r,t+r. Since 2s is occupied, t not a multiple of s, and r>s, necessarily r=2s. Thus the monic degree of A is 2s+t, and the shared monoid of both factors is generated by s,t.

Now the unavoidable lattice failure at3s must be repaired by at least one nonlattice cross term: if none, all contributions except the row at3s are the known endpoint pairs at s,2s, and residual8319 has no bounded state. The only nonlattice positive A slot below3s that could contribute is t (the other t+2s exceeds3s). Hence B_(3s-t)>0 and 3s-t is nonlattice, at least t. As it lies in the monoid generated by s,t, write 3s-t=i s+j t with nonnegative integers i,j. Nonlattice requires j>=1 and t>s, so 3s=i s+(j+1)t forces i=0,j=1,t=3s/2 (i=1,j=1 would yield t=s). Then deg A=7s/2, and Newton homothety forces deg B=(7/3)(7s/2)=49s/6. This is not in the shared monoid, which consists only of integer multiples of s/2. Contradiction.

**Frontier.** At z=12 and d_+=6 the length-four binary mode is now entirely excluded. At actual collision rank18 only binary outer lengths 2 or3 remain. The higher-positive-rank version is only a two-row necessary screen, not a universal exclusion. No global D increase is asserted until the remaining modes close.


## 82. Twelve-zero length-three binary closure at positive rank six (31 December 2026)

**Swarm cross-lane synthesis / pre-commit overlap at `760565a52e37dbb2ec89238f4e8da54bef570146`.** Checked the entire 20-record project roster (19 ordinary, one Work, zero supported sends; no chat/tab launched), THEORY.md, both indexes, current packet §§60–81, canonical asymptotic §§17.2–4,13,15,20,26,29,148,159,165, state/feasibility §§28–33, structural-divisibility-and-reconstruction and weighted normal form. Pure and even-one exclusions at eleven zeros (§72), the complete twelve-zero triple exclusion (§78), and the rank-six length-four/five monoid arguments (§§80–81) are prior. The following strict extension eliminates the twelve-zero binary L3 mode at positive rank six, combining a larger exact scalar census with a new same-root profile contradiction. No fixed exponent, no assertion of intrinsic numerical complexity outside the stated normalized reciprocal model.

### Pure and minimum even-one modes

Pure L3 is already excluded by §72 independently of budget. For even-one constant, the argument of §72 again gives exactly alpha=2/3 and odd opposing depth k in the two-thirds complement family, apart from the small depth classes already treated there. At active budget nine the raw product cap is 2*(1+2^7)=258, hence d<=130 and k<=129. The canonical low depth-one classes k<=15 are binomial/impossible. For every odd k from17 through129, use
```
u=2, v=(3^k-1)/2, h=1, R=3^k;
x=1, y=(R-v)/2.
```
The first and second rows are unique and L(R-6xy) empty in every case; all lattice recurrences have positive-cross failure. Exact indices:
```
4: 17,23,25,31,33,39,41,47,49,55,57,63,65,71,73,79,81,87,89,95,97,103,105,111,113,119,121,127,129
5: 27,43,59,75,91,107,123
6: 19,29,35,37,51,61,67,69,83,93,99,101,115,125
7: 77
8: 21,45,53,109
9: 85
11: 117
```
There is no untested exponent in this finite *constant-family* range and no numerical complexity target. Consequently we can discard any reduced even numerator with ternary digit mass2: its two reciprocal digits give minimum active price1 regardless of the supplied topology.

### Exact bounded-depth census for the other allocations

The remaining even active budget is >=3, odd>=2; maximal allocations (3,6),(4,5),(5,4),(6,3),(7,2) have raw caps132,102,90,90,102 respectively, hence d<=67. Use even shape caps (raw,value) (4,8/9),(6,26/27),(10,80/81),(18,728/729),(34,1-3^-17) respectively, and odd joint menus of §81. With c=a/3^d and b=3^d-a, enumerate b with nonzero units digit and mass1 or3. Prepass the raw digit mass s3(a), product value cap and min-product lower bound from §81. For d=3..52 assign entire prime powers of a to its even and odd numerator; a is even, so remove the exact 2-power first. The remaining odd factor is <=floor(3^52/2)=3230540944613336649466120 <3317044064679887385961981, the proved 13-base threshold of §71. Every factor/primality and reconstructed product checked. Enumerate positive depth compositions, require strict subunit, individual joint menu bounds, first-sum, unique first and second rows.

For d>52, only even-three+odd-six can pass raw mass, and s3(a)>=2d-2 requires odd-six raw33, the five-singleton star of state §33 with cap113/243. Thus c<=(8/9)*(113/243)<4/9, forcing two preceding thirds. This gives the single family a=3^(d-1)-1 at each depth. Also the even-three four-token constant alpha>=1-113/243=130/243. A subunit sum of four primitive reciprocals this large either has two thirds plus two minor tokens, or one third plus at least two ninths (one ninth and two twenty-sevenths would give at most14/27<130/243). The even-one case already removed includes the carry to2/3. Directly enumerate h=2..d-2, u=2*3^(h-1)+3^(h-i)+1 for 2<=i<=h, and u=5*3^(h-2)+1 for h>=3. Test exact divisibility, gcd and grids; no factorization of the large complement is needed.

Measured counts after raw prepass:
```
depth     complement joint-prepass bins/divisibility cap/depth sum first second
3..52         24800         1794           27928        484    484   204   98
53..67           15           15              50          4      4     2    1
```
Generate low complements by choosing units digit j=1,2 <=t, t=1,3, then t-j nondecreasing positive digit exponents with repetition at most two. At high depths the single family above gives one complement each. Among the 99 second-row states 13 are minimum-even-one (digit mass2) and four further states are prior full denominator classes/equal-depth contradiction. For each other state use the exact coefficient lattice recurrence as in §79. Of them 56 have empty L(R-6xy), and each fails on positive cross at the following index and residual (depths;numerators;failure index;residual):
```
4,2;68,7;4;78
4,3;68,25;3;342
5,3;190,23;4;1125
7,3;1708,23;3;4365
3,7;26,757;4;1863
7,4;1936,61;4;28596
11,2;75920,7;3;350163
8,5;5840,91;4;290199
4,9;80,6643;4;56133
2,13;8,1195651;3;1812438
3,13;26,1103761;5;2622468
5,11;242,59293;4;1568079
7,10;1088,39565;3;27746721
3,16;26,29800819;3;264951630
6,13;728,532171;4;42810525
7,12;2072,186979;6;54219192
4,15;56,6918223;4;11125938
17,2;55345784,7;4;253816089
4,17;80,87162967;3;1954361175
17,5;128347892,163;3;3910176087
20,2;2988672332,7;3;2683705806
20,2;2982522812,7;4;5978151477
7,15;2186,4785157;4;1160135703
2,21;8,7845257521;3;11154975999
20,4;3421040318,55;3;59642696763
2,23;8,70606786249;4;205064773524
22,3;21725348960,13;4;90075650280
16,9;42515360,6643;4;169338226632
8,17;6560,43053283;4;31361927733
24,2;242082459806,7;3;387825981633
23,4;92431484666,55;3;1227169279809
2,25;8,635465859211;3;486531276246
2,25;8,635418029521;3;1856760364413
23,4;90719790506,55;3;1015768543725
9,19;19682,387440173;4;847116422559
2,27;8,5719149686179;3;4378944929229
2,27;8,5715275481289;3;8126652489486
28,2;19608678563828,7;3;17607795241158
10,21;59048,3486843451;4;22875242773005
6,25;488,421908057571;3;134087727184476
29,3;65017701695510,19;3;308609662420803
31,2;529434339671954,7;3;475410427460532
11,23;177146,31381236757;4;617659449146343
24,13;282042116720,532171;4;90838250868580089
12,25;531440,282430067923;4;16677056175428133
2,37;8,168856464709124011;5;209957513370011862
13,27;1594322,2541867422653;4;450282776172851439
14,29;4782968,22876797237931;4;12157655291593615485
8,35;4376,25004339381058583;3;71238926144446763370
15,31;14348906,205891146443557;4;328256875887367257783
44,5;876554319526071536960,91;3;16824740903962141357953
32,17;1852737759321920,43053283;4;48324545314324011553002
16,33;43046720,1853020231898563;4;8862937296087972717333
2,49;8,89737248461481573596281;3;-68705080853321829784653
17,35;129140162,16677181828806733;4;239299321818536774182719
2,65;8,3862894297829076545240080225441;3;5733983723340035496840744084639
```
No scalar price rejection is needed for these 56 or the 17 prior cases; this avoids unsupported factorization for large *intermediate* divisors in min-price inversion. The remaining 26 have nonempty nonlattice row, but all fail on lattice-only support.

### Nonlattice rank-six elimination

Thirteen are symmetric u=3^h-1,v=2*3^h+1, k=h+1, h=5..17. Exact forced lattice failure indices for successive h are 7,8,9,9,10,11,12,13,14,17,18,18,19. The rank-six proof of §72 for h=5,6 uses only the identities u+v=3^(h+1), M=3^(h-1), first (M,M), second (2M/3,2M/3), third (5M/9,5M/9) or (2M/9,2M/9), and nonlattice row (M/3,M/3), with M divisible by9 and relevant diagonal congruences; these hold for all h>=5. It excludes all thirteen once their lattice failure is checked.

For the other thirteen states, let s be the least occupied exponent and t the first nonmultiple of s, t>s. First state occurs at t and L(R-6xy) at s+t. The following exact rows give first, second and gap states, plus both signed LSM differences u_i*gap_i-3*x_i^2:
```
h,k   u,v                               first                 second                 gap                 LSM signs
2,9   8,14761                           1,5536                1,3460                 1,1384              +,-
11,2  151736,7                          32567,2               26329,1                20091,0             -,-
12,2  430214,7                          43383,3               49064,2                54745,1             +,-
10,6  51788,553                         19111,73              14914,37               10717,1             -,-
12,6  397844,541                        98983,190             63085,97               27187,4             -,-
17,2  110691568,7                       39532703,1            22590116,1             5647529,1           -,+
19,2  995996354,7                       71256477,3            121926200,2            172595923,1         +,-
19,3  1101089798,19                     144880243,7           158605732,4            172331221,1         +,-
20,2  2988663908,7                      1067384185,1          609933820,1            152483455,1         -,+
2,21  8,7845264811                      3,980658147           2,858075833            1,735493519         -,+
4,21  80,7017153607                     23,1512937544         15,909744273           7,306551002         -,-
24,3  267564796064,19                   77452981267,4         56700024263,2          35947067259,0       -,-
2,31  8,462937313984419                 3,58026030862323      2,50613910390262       1,43201789918201    -,+
```
For every positive-gap factor the four distinct slots s,2s,t,s+t and later leading unit are occupied; a missing-gap factor still has s,2s,t and separate leading unit (first and second subunit). Thus neither factor can have <=2 positive vertices. At positive rank six the partition must be3+4. By §80 a size-three factor with positive gap must be antichain or chain-plus-singleton, and satisfy the displayed LSM inequality. This immediately excludes (10,6;51788,553),(12,6;397844,541),(4,21;80,7017153607), both signs negative.

For five rows (12,2;430214,7),(19,2;995996354,7),(19,3;1101089798,19),(2,21;8,7845264811),(2,31;8,462937313984419), only the larger-depth factor can be size three. That factor has degree <=3s+t, since in the chain-plus-singleton case §80 gives deg<=max(3s,2s+t), and in the antichain case the first atoms s,t and occurrence at2s force the third root s or2s. Smaller degree is >s+t; ratio of degrees <(3s+t)/(s+t)<2. But the larger/smaller depth ratio is >2, contradicting Newton homothety.

In (11,2;151736,7), smaller factor B lacks gap, larger A fails LSM and has five positive slots, hence B must be size three. The missing-gap argument of §81 forces chain plus isolated leaf, with root s, chain-full label t, isolated shift2s, hence deg B=2s+t and shared monoid generated s,t. The lattice third row failure requires a nonlattice cross term at3s. The only such B slot below3s that can contribute is t, since t+2s>3s. This forces t=3s/2 as in §81; degree B=7s/2, degree A=(11/2)*(7s/2)=77s/4, not in s/2 times the nonnegative integers.

For three of the four remaining rows exact scalar price suffices. Perform §71's A/F minimum-price recursion only on these four states, strengthening the rooted raw cap to the exact parity cap §17.147 (an even numerator needs even raw count, etc.). Even budget <=7 since the odd factor needs >=2, and total budget9. The even numerator-depth pairs (110691568,17),(2988663908,20),(267564796064,24) fail every price<=7. No incomplete factorization here: the checked divisor guard completed, and measured memo counts for four queries are 675 rooted,4542 forest,3740 divisor lists. The surviving (2,9;8,14761) has prices(3,6).

### Final three-vertex monoid and same-root ratio contradiction

In (2,9;8,14761), A coefficients at s,2s,t,s+t are all1/3, and B fails LSM. Thus A has three positive vertices and is antichain or chain-plus-singleton. Each has monoid generated s,t: for antichain the third root s or2s; for chain-plus-singleton the roots are s,t and chain-full label2s by §80. The degree-three lattice residual 32061 has no bounded row, so a nonlattice positive-positive pair contributes at3s. For either shape the sole nonlattice A slot which could contribute there is t (s+t>2s leaves a partner smaller than s, all later nonlattice A slots are later still). Consequently B_(3s-t)>0. Since B's shared monoid is generated by s,t and 3s-t is nonlattice, write 3s-t=i s+j t, j>=1. As before t=3s/2. If A antichain, its degree is 2s+t or3s+t, i.e. 7s/2 or9s/2; if chain-plus-singleton with chain root s it is 2s+t=7s/2. The larger degree B=(9/2)deg A would then be 63s/4 or81s/4, not an integer multiple of s/2.

The sole remaining forest has chain root t=3s/2, full chain label2s, singleton root s, degree3s. Its distinct raw positive slots are s,t,2s,s+t,3s. In formula (1) of §66, selecting the same root components and changing the ideal inside the chain multiplies the full coefficient by the same ratio independent of the singleton. In particular
```
A_(s+t)/A_t = A_(3s)/A_(2s).
```
All displayed denominators positive. The left side is (1/3)/(1/3)=1, the right is 1/(1/3)=3. This contradicts the exact laminar root-profile factorization. Hence every remaining length-three pair is excluded at positive rank six.

**Frontier.** At actual collision rank18, z=12,d_+=6, all modes except binary outer length2 have been excluded. The global D>=18 theorem still holds, and the only remaining obligation for D>=19 is the twelve-zero binary L2 mode. No claim is yet made that this obligation is empty.


## 83. Complete twelve-zero binary length-two exclusion at positive rank six and global collision rank nineteen (31 December 2026)

**Weighted/general synthesis / overlap audit at `75290212311e01c7496ca695da329cb1ebe0365d`.** Checked current THEORY.md, both topical indexes, canonical asymptotic §§17.2–4,13,18,140–148,159,165,168, this packet §§60–82, general-tree-state-and-feasibility §§28–33, structural-divisibility-and-reconstruction and weighted normal form. The eleven-zero L2 exclusion §73, sharp six-zero and joint parity menus of state §33, exact price recurrence §71, and the rank-six nonlattice LSM screen §80 are prior. The following strict extension resolves the last remaining actual rank18 mode, proving the necessary global barrier **D>=19** in the canonical normalized reciprocal witness model. It uses direct finite reciprocal-shape inversion instead of unrestricted factorization; neither this result nor earlier barriers assert unrestricted intrinsic integer complexity equality.

Let L=2 and total zero budget12. The reduced constant is c=a/3^d=1-3^-j-3^-d,1<=j<=d, a=3^d-3^(d-j)-1. Pure product is already excluded by §17.141; otherwise c>=5/9 and both factors strict subunit, >c, with pairwise coprime odd reduced numerators. The maximal active allocations (2,8),(3,7),(4,6),(5,5) have raw product caps387,325,297,289 respectively. Hence d<=194. The canonical small total depths <=3 are already treated by §§17.3–4, so assume d>=4.

For every direct constant-family enumeration below, write alpha=u/3^h, beta=v/3^k, k=d-h; require u<3^h, u prime to3, alpha>c, exact divisibility v=a/u, gcd(u,v)=1, beta<1, beta>c, and the indicated other-factor digit/value menu. The product mass bound s3(a)<=raw(alpha)*raw(beta) is also checked when using a joint menu. Use R=3^(d-1), positive first row L(R)=(x,y), second row L(R-3xy), with bounded unique states L as in §71. All arithmetic is exact; no large numerator factorizations are needed in the large-depth direct families.

### Small active-budget factor (size <=3)

The argument of §73 requires j=1 and alpha=2/3+3^-h,h>=2, because odd size<=3 has cap7/9, and d>=4 gives c>=53/81. Use d<=194, h<d, u=2*3^(h-1)+1. For this screen allow alpha raw5 and complementary raw129 with value<=1 (relaxation including both possible small budget sizes). Exact counts:
```
candidate alpha/depth pairs 18527; coprime divisibilities 38;
joint price 26; first 13; second 5.
```
Four second rows are classified as follows:
```
d    h,k     u,v                                        result
5    2,3     7,23                                      prior §17.13
47   2,45    7,2532268034186428884551                   lattice failure index5
77   2,75    7,521371532325735179245443422244738263     lattice failure index5
86   5,81    163,440706080339706249887217424296333022295 lattice failure index3
```
In the three noncanonical cases L(R-6xy) is empty, and the exact recurrence yields impossible positive-cross residuals respectively 4523489212255557470154, 145054637065219116924596503981459875, 18723489633543484811512183851960766459779. For reproduction use the generic row recurrence below.

The last row d119 has h=2,k=117,u=7,v=57047946029029562235339042206654128245443670715487336711. Its complementary numerator has digit mass119. Odd size<=7 gives raw cap65. In size8, any root shape other than the star on seven singleton children has some child size r>=2. Its raw bound 1+2^(r-1) <=(3/4)2^r reduces the root raw cap to 1+(3/4)2^7=97. Thus the large numerator must use the raw129 star with seven one-zero factors. Its value <=1/3+(2/3)^7<5/9, contradicting beta>c. This correlated raw/value exclusion does not assume the independent extrema are attained by the same shape.

### Odd four-zero factor (other budget <=6)

Now j<=2 because alpha<=25/27, and j>=3 would give c>=25/27. The complete classification identifying alpha's raw5/raw7 families in §73 remains valid: raw9 with three one-zero children has cap17/27<53/81. At j2, alpha>71/81 forces the five-token chain alpha=8/9+3^-h,h>=3. Use raw cap5*33, d<=83, u=8*3^(h-2)+1. With the sharp joint odd-six menu from state §33 the counts (alpha/depth,divisibilities,price,first,second) are (3240,12,2,0,0). Hence j2 closes.

At j1 the raw7 families (besides the smaller-budget family already closed) are alpha=55/81,19/27,7/9+2/3^h,h>=3; raw5 chains are alpha=2/3+3^-i+3^-j'+3^-h, 2<=i<=j'<=h, not all equal. The deepest h is reduced denominator depth; all three equal carry into the size-two family or the forbidden unit. Use d<=116 for raw7, d<=83 for raw5, and the exact same state §33 joint menu (raw/value), respecting s3(a)<=raw(alpha)*raw(beta):
```
raw7: 6666,19,5,4,2
raw5: 1926180,16,6,5,4.
```
Raw7 second rows are (d,h,k;u,v)=(5,3,2;23,7),(16,3,13;23,1247731); raw5 has those two and (18,3,15;25,10331213),(20,5,15;167,13919299). The first is canonical §17.13. The second has no nonlattice row and next lattice residual4987386 impossible. For (3,15;25,10331213), exact projected min-price §71 with parity raw cap §17.147 gives mu(25,3)=4, and no price<=6 for 10331213/3^15 (98 rooted,313 forest,215 divisor-list entries; all factorizations completed under checked guard). Thus the latter cannot occur at total active budget ten. This leaves only (5,15;167,13919299), to be resolved below at positive rank six.

### Both factors five active zeros: complete high-value reciprocal shapes

Odd size5 permits raw counts7,9,11,13,17; the last has four singleton children and cap43/81<5/9, so is unavailable. All other root shape caps and forms are as follows. Write b for a primitive reciprocal, p for a possible aggregate reciprocal scale <=1, x for an inner subtree constant, and y,z for one-zero constants. We require alpha>c>=53/81 throughout.

**Raw13 (child sizes2,1,1):** alpha=b+p*x*y*z. Necessarily b=1/3, p=1, y=z=2/3: b<=1/9 gives <=5/9; p<=1/3 or either y,z<=4/9 gives insufficient product. Then x>13/18, hence the three-token x is1 or7/9, so alpha=7/9 or55/81.

**Raw11 (child odd-three fork and one-zero):** alpha=b+p*x*y. Since x<=7/9, y<=2/3, require b=1/3,p=1. y<=10/27 gives insufficient product. y=4/9 requires x=7/9, giving55/81. If y=2/3 then x>13/27. Its fork has x=b_x+p_x*y_1*y_2. For b_x<=1/9 or p_x<1 the only possible high case is b_x=1/9,p_x=1,y_1=y_2=2/3 (a smaller child would give <=11/27; b_x<=1/27 with both max yields alpha<=53/81). This gives alpha=19/27. Otherwise b_x=1/3,p_x=1, y_1*y_2>4/27; both y_i must contain a third, so y_i=1/3+3^-r_i. If both r_i>=3 the product <=(10/27)^2<4/27. Hence the direct family, including all possible high profiles, is
```
alpha=5/9+(2/3)(1/3+3^-i)(1/3+3^-j'), 1<=i<=2, j'>=i.
```

**Raw9 (child even-three chain and one-zero):** x is a four-token sum with cap8/9. If b<=1/9 then require p=1,y=2/3 and x>22/27, hence x=8/9. Only b=1/9 can give alpha>53/81; it gives19/27. If b=1/3 require p=1. A one-zero y below10/27 is <=28/81 or <=2/9 and gives insufficient product. For y=10/27, x>13/15 forces8/9; alpha=161/243. For y4/9, x>13/18 forces two thirds, x=2/3+3^-i+3^-j', i,j'>=2. For y2/3, x>13/27 forces either two thirds as just displayed or one third and at least one ninth, x=1/3+1/9+3^-i+3^-j', i,j'>=2. Include alpha=1/3+yx from these three families, retaining only strict subunit and high enough. At j2 the stronger c>=71/81 forces y=2/3,x=8/9,b=1/3,p=1, hence alpha=25/27; raw11 and13 excluded by their caps23/27,7/9. At j3, c>=77/81>25/27, so only raw7 can occur. j>=4 impossible by the strict size-five cap79/81.

**Raw7 (unary above even-four):** a seven-token sum. If both factors raw7, total raw cap49 gives d<=25. For one raw7 and one higher raw count, the other factor is already parametrized above. The high families (raw9/11/13) with other raw cap <=13 have d<=85 by the product digit identity. Run the direct test for all parametrized alpha at j1 and j2 with the joint other-factor menu, retaining only strict alpha>c. At j1 enumerate the fixed constants and displayed products with all exponents up to d-3 for raw9/11's variable parts (the denominator depths of the product terms are h_x+1 or h_x+2, or i+j'+1, their exact reduced depths computed before testing). This upper loop bound is safe: for raw9 with y=2/3, the only way deepest x-depth d-2 can yield reduced alpha-depth d-2 or less is carry of at least three deepest terms, impossible for the two variable tokens i,j'>=2 except x's all three identical ninths, already included at tiny depth; the term y=2/3 itself adds one to denominator depth, with no 3-divisibility in its numerator. For raw11 with both factors two-token constants, deepest product numerator prime to3, hence alpha depth i+j'+1<d with each i,j'<=d-3 for other factor depth>=2. The loops also include one extra borderline h before value checking, not an omission. Deduplicate identical numerator, depth and raw count before exact divisibility. For both raw7, directly factor the small a at d<=25,j<=3, assign whole prime powers into two nonempty coprime groups, sort, enumerate both depth compositions and require both digit masses <=7, value <=79/81, product digit cap49. Such inputs are within the proved primality guard of §71; exact products verified.

Measured counts (candidate alpha/depth,coprime divisibilities,joint price,first,second):
```
direct higher-raw: 102327,53,4,4,4 (duplicates across shape classes)
both raw7:              1, 1,1,1,1 (after individual raw7/value caps)
```
The complete deduplicated second-row list across both enumerations is (d,h,k;u,v)=(5,2,3;7,23),(16,3,13;23,1247731), the same two already excluded above. To verify the direct formulas mechanically: raw11 product family denominator i+j'+1 and numerator 5*3^(i+j'-1)+2*(3^(i-1)+1)*(3^(j'-1)+1); raw9 four-token x numerator 2*3^(h-1)+3^(h-i)+1 or 3^(h-1)+3^(h-2)+3^(h-i)+1, for 2<=i<=h, then add the outer primitive and multiply by y4/9 or2/3 as specified. Raw13 and fixed constants as above. At j2 include25/27 only. All rational values reduced exactly before comparing. This resolves size5+5.

### Last rank-six row and global rank theorem

For (5,15;167,13919299) the scaled first row is (47,3042242), second (31,1807228), and nonlattice row (15,572214). If support is lattice-only then next forced failure at index4 has residual485283621 with positive cross. Otherwise earliest nonmultiple t>s gives the first row at t, and gap row at s+t by §80. All four slots s,2s,t,s+t are strictly positive, both gap coefficients strictly below the leading unit. Thus each factor needs at least five positive positions, and at rank six the partition is 3+4. The necessary small-factor LSM inequality of §80 fails on either factor:
```
167*15-3*47^2 = -4122;
13919299*572214-3*3042242^2 = -19800891401706.
```
Contradiction. This closes L2 at twelve zeros and positive rank six, independently of its residual unlabelled shape.

All lattice checks above use L(R-3 sum_(i<n)x_i y_(n-i)) with exact modular inversion and integer coefficient box, and use empty L(R-6xy) to establish lattice-only support unless a nonlattice case is explicitly treated. Every impossibility is at positive cross. Only the final rank-six row required the positive-skeleton restriction.

Combining §§73–74 and §§75–82 with this theorem, actual D=z+d_+, z>=11, d_+>=6, previously D>=18. At D=18 the two possible allocations are (11,7),(12,6). The entire first is excluded by §74. For the second, §63 rules out planar and higher dimension, §64 limits to binary or triple arity, §§75–78 remove all triple branches, §§79–82 remove binary L>=3, and the present section removes binary L2. Therefore
```
D >= 19.
```
This is a necessary actual collision-rank barrier for genuinely improving fractional ternary reciprocal-tree witnesses under canonical extraction §§39–60, **not** an intrinsic lower bound for every positive integer or a solution of the unrestricted conjecture. The equality frontier moves to (z,d_+)=(11,8),(12,7),(13,6), subject to prior proofs and any further rank transfers. No prior numerical certificate is modified.


## 84. Binomial-constant rigidity, planar rank-seven face screens, and rank-nineteen two-ray transfer (31 December 2026)

**Exact-state synthesis / pre-commit overlap at `ae6cd330b0cef5d556a9e97eb37dd9433ef4864b`.** Checked THEORY.md, both topical indexes, this packet §§39–42,47,52–64,72–74,79–83, canonical asymptotic §§17.2–4,26,159,165,168, state/feasibility §§28–33, structural divisibility/reconstruction and weighted normal form. The exact prior interfaces are §62's complementary four-coordinate origin-face basis, §63's short-ray theorem, §59's first-transverse identities, §72/82's symmetric nonlattice rank reservation, and §83's actual D>=19 bound. The new strict extensions are (i) binomial-constant rigidity for ratio two and every odd integer ratio in odd prime reciprocal radix, (ii) planar rank-seven complementary five-coordinate elimination and remaining one-parameter modular screen, (iii) a rank-nineteen two-ray transfer for the eleven-zero symmetric modes. Classical order-polytope face and incidence facts are those cited in §57/62; our new arithmetic tests are independent deductions. No fixed numerical target, no new global rank threshold claimed.

### 1. Binomial constants force the one-dimensional binomial for ratio 2 or odd L

Let p be an odd prime, A,B normalized positive monic reciprocal-prime rational polynomials in a common pointed one-dimensional support order, with all occupied nonconstant product coefficients equal1 and strict subunit constants alpha,beta. Their Newton coefficient grids and constant hypotheses are exactly §17.159; let alpha=u/D, D=p^h,h>=1, gcd(u,p)=1. Suppose
```
beta=b_0=sum_(i=0)^L (-alpha)^i,   L>=2 integer,
b_j=sum_(i=0)^(L-j) (-alpha)^i,   0<=j<=L.
```
This is the constant relation forced by any common origin-ray binomial smaller factor of scale L (backward coefficients as in §58). Then if L=2 or L is odd, A necessarily has only its constant and leading unit at the first positive position s, and B has the complete progression through Ls with the displayed coefficients.

Proof. Beta's reduced numerator v=sum_(i=0)^L (-u)^i D^(L-i) is prime to p and coprime to u (v mod u=D^L mod u). Beta depth is Lh. Each bounded coefficient row v x+u y=R uses boxes x<=p^(h-1),y<=p^(Lh-1) and R=p^(h+Lh-1). Alpha+beta>=1 (beta+alpha*b_1=1), so at least one numerator exceeds its grid endpoint; modular inversion gives unique row, as in §71. The first row thus agrees with the binomial candidate: A_s=1,B_s=b_1. Let t>s be the first occupied exponent not a multiple of s, if any. At t no earlier positive-positive contribution is possible, so A_t=1,B_t=b_1. At s+t only the two earlier nonlattice endpoint pairs contribute, giving coefficient cross 2b_1. If L odd, b_1=(1+alpha^L)/(1+alpha)>1/2; contradiction. Therefore lattice-only support. Induction along n=2..L+1 forces exactly the candidate rows (A_n=0, B_n=b_n for 2<=n<=L, both zero at L+1) since A_s B_(n-1)>0 and these rows solve the unique equations. Any first later occupied position t has no former positive-positive contribution and repeats first state, giving the same impossible 2b_1 at s+t. This proves odd L.

For L=2, b_1=1-alpha and b_2=1. The row at 2s is forced A_(2s)=0, B_(2s)=1 even if a first nonlattice t occurs between s and2s: no positive-positive contribution involving t can yet reach2s. At s+t, cross gives beta*A_(s+t)+alpha*B_(s+t)=2alpha-1. At 2s+t the single contribution B_(2s)*A_t=1 forces B_(s+t)=0. Hence beta*A_(s+t)=2alpha-1. If alpha<1/2 this is impossible; equality alpha=1/2 is unavailable in odd prime radix. Otherwise A_(s+t)=D*(2u-D)/v with v=D^2-uD+u^2 >=3D^2/4>D; since gcd(v,p)=1, membership in Z[1/p] requires v|2u-D, impossible because 0<2u-D<D. So no nonlattice t. Along the lattice the state at3s is zero on both factors because A_s B_(2s)=1. If a next occupied t>=4s exists, first state repeats and exactly the same s+t,2s+t contradiction applies. This proves the new constant-class rigidity. It does not require any particular positive skeleton shape or paid budget. It excludes alternate thick ray profiles sharing these binomial-ray constants, rather than only inferring the length from a ray already known thin.

### 2. Planar rank seven: complementary five-coordinate geometry is impossible

In ternary suppose local positive collision rank is seven and Newton dimension at least two. By §60, t=2, k=2, and restricted child internal ranks (2,3) or(3,2). Larger B has four or five positive coordinates. By §62 its two thick origin rays' preimage dimensions r_1,r_2 obey (r_1-1)+(r_2-1)<=a_B<=3, so at least one has exactly two free blocks. Section 63 forces that smaller ray binomial and L in {2,3}. Part1 now propagates to the OTHER origin ray since constants common: both A rays thin, both B rays the full arithmetic progressions of length L+1. Every free ray block has positive projected weight an integer multiple of that ray's A endpoint: take differences of consecutive ideal indicators in a maximal chain of the contracted ray order polytope; each difference is one free block and both support positions are integers on the progression. Their weights sum L along the ray. Thus each larger ray has at most L free blocks.

If B has four coordinates, it has a complementary 2+2 basis, and the exact integer-lattice triangle/vertex argument of §63 applies irrespective of whether A has four or five coordinates: no other use of A's coordinate count occurs there. Hence impossible. If B has five, the only new complementary configuration is 2+3 with L=3 (or its swap). The free block indicators give five independent columns by §62. As in its incidence argument, each row has at most one entry in each of the two groups; sign-reverse the second group to see every full minor is ±1 or0. The five-by-five basis is unimodular. On the three-block ray all block weights 1; on the two-block ray the weights are1,2 in either order. Coordinates in the A-ray endpoint basis are therefore integral for every B ideal. By the predecessor monoid theorem of §62, all A positions are integral; homothety makes B vertices multiples of3 in both coordinates.

Here is an exact finite geometry replay, deliberately using no root-concentration pruning. Enumerate the 120 parent-before-child five-vertex forests (each parent -1 or less than child index), all order ideals, and every origin-containing face by imposing subsets of parent-child equality and maximal-vertex-zero constraints. For each distinct face recover free equality blocks by equal nonzero coordinate columns in its indicator matrix. Take all ordered pairs with block counts2,3. Check nonsingular T and both assignments of 1,2 to the two-block ray, with 1,1,1 on the other. Solve projections using integer inverse T. Require nonnegative ideal coordinates, the exact given zero-coordinate faces, both axis supports {0,1,2,3}, and strict positivity of a common weight lambda*x+y on original coordinates. The last check is intersection of strict rational bounds on lambda>0 (cross multiplication). Compute the exact convex hull by integer cross products; reject any vertex not divisible3 in both coordinates. Counts:
```
forests 120; candidate ordered face pairs 22256; nonsingular 3788;
axis/quadrant assignments accepted 1340; positive-weight accepted 1220;
vertex divisibility accepted 150.
```
The 150 hulls are exactly 120 squares conv{(0,0),(3,0),(3,3),(0,3)} and 30 triangles conv{(0,0),(3,0),(0,3)}. In the scaled A hull the only integral positions are its three or four vertices. All are occupied, monic away from zero. The triangle is forbidden by §52, and the square is the single interior-cone term specialization of §58 (theta=1,w=u+v). Hence no complementary five-coordinate (2,3) face pair survives. This leaves only B size5, A size4, two two-block B rays with one unmatched coordinate. A is thin on both rays; L=2 or3.

### 3. Exact one-unmatched-coordinate modular normal-cone screen

This is an implementation-ready necessary geometry screen for that remaining case, not a claim it is solved. Let T be the five-by-four matrix of the two free-block groups (2+2), rank4 by §62. Some four-row minor is nonzero, hence unimodular by the same signed incidence argument. Omit its fifth row, and solve T^T x and T^T y with that coordinate w=(q,r) free; right sides are the integer block lengths (1,1 on each ray for L2, 1,2 in either order for L3). Thus every B ideal image is
```
(X+C q, Y+C r),    (X,Y,C) in Z^3,
```
computable by the integral minor inverse. Because the actual rank quotient is rational, q,r rational. Write (q,r)=(b/d,c/d) with primitive gcd(b,c,d)=1,d>0. The lattice generated by the projected integer ray endpoints and w is isomorphic to Z^3 / Z(-b,-c,d). B support lies in this lattice; A support does too by the predecessor theorem. In particular any lifted point m projecting to a Newton vertex of B must be divisible by L in this lattice since the scaled vertex occurs in A. For L prime (2 or3) this requires every such m mod L to belong to the SAME one-dimensional subspace generated by primitive (-b,-c,d) mod L. Neither denominator size nor equality of individual coordinates modulo L needs to be guessed.

For the finite lifted point set S, construct its three-dimensional convex hull. Its facet normals n are integer cross products with consistently outward orientation; enumerate supporting triples and deduplicate normalized (n,offset). For any lifted vertex v forbidden by the modular line, or having no unique raw ideal containing the common distinguished root (§53/§47), it cannot project to an exposed B vertex. Let K=(-q,-r,1). Necessary condition: all facet normals incident to v have n dot K>=0, or all <=0. Otherwise choose a strictly positive combination of incident facet normals with n dot K=0 (possible when signs strictly mixed). This lies in the interior normal cone of v and uniquely exposes v by a functional that factors through the projection. Its projected vertex would violate divisibility or root concentration; contradiction. The condition is necessary even in degenerate projections, not a claimed sufficient criterion for a given hull or coefficient profile.

Implementation: enumerate the two-block face pairs and assignments as above, choose any unimodular four-row minor. The exact required zero ray faces and strictly positive off-ray coordinates reduce to an open rectangle in (q,r); C values in the retained lifted sets are -1,0,1, so its finite bounds are integers. Retain a root only if its component has a nonempty ideal on each origin ray, a necessary consequence of §53 root-cone concentration. For each candidate root and each of the 7 (L2) or 13 (L3) projective residue lines, mark forbidden lifted vertices. For each forbidden vertex impose one of the two closed incident-normal sign systems. Branch over these sign choices and prune via exact two-variable Fourier–Motzkin elimination, keeping the rectangle strict. In the S-polytopes a lifted vertex with multiple ideal preimages is forbidden except origin; uniqueness of an exposed projected vertex's raw ideal follows because intersection/union average to the same projection and strict positive weight precludes distinct nested equal weights. The same argument applies if a unique preimage misses the common root.

Replay on the 120 forests yields 6097 unordered two-block face pairs with empty-only common ideal, 5223 rank4, 5599 ray/quadrant assignments (all ratios combined). Deduplication by (ratio,lifted point set, rectangle, root-forbidden flags) gives 301 L2 and132 L3 records. The exact modular and root-normal cone feasibility check visits 6726 and6354 branch states, leaving 212 L2 and74 L3 records with at least one feasible line (638 and398 record/line combinations). The strict rectangle test, integer facet normal tests and mixed-sign rejection require no approximations: eliminate r from a q+b r<=c by pairing positive/negative b, propagate strictness, then compare rational q lower and upper bounds by cross multiplication. These are only relaxed necessary geometric cases. Remaining tasks include monoid vertex (rather than lattice vertex) divisibility, the exact positive-weight functional, and reciprocal coefficient feasibility on their 2D supports.

### 4. Eleven-zero rank-nineteen planar transfer

At z=11, the only binary constant families that can remain nonreplaceable are the two symmetric L3 pairs (5,6;242,487),(6,7;728,1459) from §72–74. In particular the three L6 pure low-depth residuals of §70 were also excluded by the stricter exact min-price test in §79 even at six active zeros, so cannot affect the eleven-zero lane. The symmetric proof in §72 shows that a one-dimensional normalized reciprocal realization of either pair needs >=8 positive vertices irrespective of zero budget (first/second both positive, nonlattice unit/fractional slots); same proof for the larger symmetric list of §82. For any two independent origin rays of a planar realization, restrict both factors to the rays via state §30 with constants and grammar preserved. Each ray has >=8 free positive blocks across the two factors. By §62 disjoint raw face spans, these sum to <= total positive vertices r. Thus r>=16, and planar local positive rank >=14 for such a symmetric pair. In particular at z11,d_+=8 (r=10 in dimension2), impossible. Higher Newton dimensions cannot occur there by §60's d_loc>=3t, and arity>=3 in planar requires >=10. At rank19's z13,d_+=6 allocation all planar modes are already excluded by §63. For z12,d_+=7, parts1–3 reduce the planar mode to the B size5, A size4 unmatched-coordinate geometry. Dimension-one and that remaining geometry stay open. Global necessary D>=19 is unchanged.

No numerical instance tests or claim of full planar rank-seven closure are made. The novel binomial-constant theorem and complementary rank-seven exclusion both hold independently of zero budget.


## 85. Complete eleven-zero positive-rank-eight exclusion by four-vertex laminar profiles (31 December 2026)

**Swarm cross-lane synthesis / existing-idea audit at `ea245ad7c29301997c636abd5417f7c11e12c981`.** All 20 existing project records inspected (19 ordinary, one Work, zero eligible sends). Checked THEORY.md, both topical indexes, canonical asymptotic §§17.140–148,159,165,168, saturated-forest §§42,63–64,66,72–74,79,82–84, exact state/feasibility §28–30, structural-divisibility-and-reconstruction and weighted normal form. Section 72 excludes the symmetric L3 pair with a <=3-vertex side; §74 transfers it through the two-ray face argument; §79 excludes the three old pure L6 pairs by exact min-price; §84 removes the eleven-zero rank-eight planar case. The new strict extension proves that neither symmetric pair has a side with exactly FOUR positive vertices, using complete one-parameter ideal-weight geometry and sound relaxed interval feasibility under laminar interactions. The remaining profiles have exact symbolic contradictions. This closes the entire (z=11,d_+=8) allocation at actual rank19, not the remaining z12/13 allocations. No fixed numerical target.

### Mandatory profile and full geometry screen

For z11, all constant/profile modes except the two symmetric cases of §72 are already impossible or replaceable (the old L6 pure triples of denominator pairs fail the exact price bound of §79). Write h=5 or6, k=h+1, u=3^h-1, v=2*3^h+1; factors A,B have constants alpha=u/3^h,beta=v/3^k. Their lattice rows fail as previously proved. Let s be first positive exponent and t>s first nonmultiple of s. The first three lattice slots, the first nonlattice slot, and its mixed sum force the following coefficients:
```
slot      0        s       2s       3s             t     s+t     top
A         alpha    1       2/3      5/9 or 2/9     1     1/3      1
B         beta     1/3     2/9      5/27 or 2/27   1/3   1/9      1
```
The choice at3s is coupled between factors; for each small factor allow both values. The six positive positions are distinct (top separate because s+t and3s are fractional, and top is strictly largest; t,s precede s+t). By §72 neither side can have <=3 positive vertices.

Suppose a side C has exactly four positive vertices. Denote its first atom mass at s,t by R (R=1 or1/3), and constant gamma<1. As in §66, if no root component contributed at both atoms, the distinct-root pair sum and LSM would give gamma*C_(s+t)>=R^2, whereas C_(s+t)=R^2 and gamma<1. Thus some shared component contributes at s and t. Choose a raw ideal S representing s in that component; it is a singleton root because all coordinate weights strictly positive. Choose a raw ideal T representing t in the same component, containing S; t is an atom and cannot be a sum of labels from distinct components. Choose labels X,Y,G representing 2s,3s,s+t. All five distinct and none the full ideal (monic full label is later). Their indicator row vectors are denoted by the same capital letters. Normalize s=1; the necessary exact weight equations are
```
S*w=1, (X-2S)*w=0, (Y-3S)*w=0, (G-S-T)*w=0.
```
Enumerate every parent-before-child labelled four-vertex forest (24), every ideal, every shared-component S,T, and distinct X,Y,G not full. Gaussian elimination over rationals gives 3262 consistent systems: 2808 with no parameter and454 with one free parameter. No dimension>=2 system survives the linear consistency check. No assumption of generic coordinate weights occurs.

For clarity, the complete geometry replay procedure for each of these systems is:
```
solve integer RREF (normalize each eliminated row by gcd and sign);
write w_i=(a_i*x+b_i)/D with a common positive integer D;
for zero-dimensional systems set all a_i=0 and x=0;
for one-dimensional systems:
  enumerate all rational crossings of affine raw-ideal weights and
  individual coordinate weights, including the empty ideal weight 0;
  test each crossing and each open interval between adjacent crossings
  (including the two unbounded intervals).
keep only cells with all w_i>0, least positive position S*w=1,
  T*w>1, and the five mandatory positions earlier than full;
t must be noninteger; each ideal weight strictly below t is integer.
```
The last condition in an open interval is an exact one-parameter congruence test, not an irrational sampling shortcut. If all earlier labels have constant weights, check integrality directly and require t either varying or already constant noninteger. Otherwise choose one earlier affine label (a*x+b)/D with a!=0 and set it to integer n, so x=(D*n-b)/a. Each remaining earlier integer condition and t nonintegrality is now a linear congruence modulo abs(a)*D. Check every n residue and whether that arithmetic progression hits the open interval, by integer lower/upper bounds. In each feasible cell the support order and all coincident raw-ideal fibers are constant. A representative midpoint is used only to derive these fibers, not as proof of the congruence condition. At isolated crossings test the exact assigned rational weights. Keep fiber partition, ordered fibers, forest and seven mandatory slot indices, deduplicating identical geometry. These yield 93 feasible zero-parameter records and1308 one-parameter point/interval records, or **658 distinct fiber geometry patterns**. (All endpoints, order tests and interval arithmetic are on integer ratios, with small integer coefficients; no tolerance is used.)

### Sound coefficient interval rejection with laminar equalities

Use the exact finite formal ideal coefficient table c(I) on the four-vertex skeleton, before collecting coincident weights. Every c(I)>0 and <=1 by positive leading-unit transport. Assign raw coefficient interval [0,1] to each ideal; enforce each prescribed fiber total from the displayed profile and upper1 for other occupied fibers. Enforce c(full)=1. Use the following necessary inequalities/equalities, each allowing a relaxed arbitrary-real coefficient state:
1. All log-supermodular inequalities c(I)c(J)<=c(I intersect J)c(I union J) (§42).
2. For a fixed occupied root set, c(I) cannot decrease when a nonempty component's ideal is replaced by that component's full ideal. Indeed §66's root-profile identity isolates the normalized inner component, whose full leading coefficient is1 and every raw coefficient <=1 by the normalized subtree leading-unit cap. This inequality makes no claim of monotonicity for intermediate nested ideals.
3. For two pairs of raw ideals, if the unordered pairs of occupied root sets agree, and the per-component unordered pairs of internal ideals agree, the products of their coefficients agree by §66's factorization. Group pairs by this exact signature; choose one representative and use equality in both inequality directions.
4. For any group of exactly three siblings i,j,k (ancestor mask A0), branch over the possibly nested pair i,j; the other two pairs have the same interaction strength by the laminar hierarchy of state §28. Write a,b,c for the ideals A0+i,A0+j,A0+k, ab,ac,bc,abc for corresponding unions, and write c(label) for coefficient. Enforce
```
c(ac)c(b)=c(bc)c(a)
c(abc)c(a)=c(ab)c(ac)
c(abc)c(b)=c(ab)c(bc)
c(ac)c(b)<=c(ab)c(c).
```
All three choices of outsider k are allowed; if there is no strict nested pair any choice works. In four vertices the full antichain has already failed the shared-atom test, so sibling groups have size<=3. This does not assume a particular unknown numerical cluster strength.

For an exact inexpensive interval implementation use fixed scale S=10^12, integer lower endpoints rounded down and upper rounded up for every prescribed rational. For any fiber with sum in [l,u], tighten each raw term lower by l minus the sum of other uppers, and upper by u minus the sum of other lowers. For every inequality c_i*c_j<=c_k*c_l, reject if lo_i*lo_j>hi_k*hi_l. Tighten hi_i<=ceil(hi_k*hi_l/lo_j) if lo_j>0, similarly hi_j; tighten lo_k>=floor(lo_i*lo_j/hi_l) if hi_l>0, similarly lo_l. Equalities use both directions. Apply 2 directly to upper/lower endpoints. Reject a raw interval with lower>upper or upper<=0; all forced unit raw labels must have nonempty intersection (§53). Reiterate until unchanged, rejecting only a violated necessary interval. An iteration cap of100 is permitted only to RETAIN undecided cases (no survivor here hit the cap). Increments use integer exact product and directed division, so these relaxed intervals cannot exclude an actual admissible coefficient. This replay uses no numerical solver, approximate factorization or unproved sufficiency of LSM.

Measured exact rejection counts, identical for h5 and h6:
```
small side, 3s choice      fiber rejection  LSM/laminar rejection  retained
A, 5/9                         260                 389               9
A, 2/9                         127                 531               0
B, 5/27                        150                 499               9
B, 2/27                        136                 522               0
```
Each of the nine retained patterns has singleton fibers throughout: six labelled reorderings of one rooted three-leaf star pattern, and three reorderings of one rooted chain-child plus leaf pattern. These counts are for each h and side, hence 36 surviving relaxed records across all eight tests. No disconnected forest, no collision fiber, no low third-coefficient branch remains. Reproduction can retain all interval candidates until the following exact final contradictions.

### Final profiles: both exact contradictions

Let R=C_s=C_t, so R=1 for A or1/3 for B.

**Three-leaf star.** The only retained slot labelling up to permutation has root at s, one child a adding t-s, child b adding 2s-t, child c adding t. To avoid confusing labels with shifts use root-selected base notation: a,b,c are child-selected ideals; c(a)=R,c(b) unknown,c(c)=R/3; c(ab)=2R/3,c(bc)=5R/9,c(ac) unknown,c(abc)=1; base coefficient R. These incidences are exactly the six labelled survivor patterns (all raw labels distinct). Within this sibling group K_ab=(2/3)R/c(b), K_bc=(5/3)R/c(b), so K_bc>K_ab. State §28's three-sibling laminar law forces K_ac=K_ab with nested pair bc. Now c(abc)c(b)=c(ab)c(bc), giving c(b)=10 R^2/27. The equality K_ac=K_ab gives c(ac)c(b)=c(ab)c(c); hence
```
c(ac) = (2R^2/9)/(10R^2/27) = 3/5.
```
This is inadmissible in Z[1/3]. In the interval replay, all 24 such records across both h and sides enclose c(ac) within 4e-12 of3/5 for A or 6e-12 for B, and the Newton ternary grid contains no value there. The exact identity, not rounding, is the exclusion. (For the star label c above its shift is t since its root-plus-label occupies s+t.)

**Root with chain child and isolated leaf child.** The only retained slot assignment has primitive weights (s,s/2,s/2,3s/2), where the two s/2 are the chain child and grandchild. The root is s, the chain prefix occupies t=3s/2, chain-full 2s, root-plus-leaf s+t=5s/2, root-plus-prefix-plus-leaf 3s, and full has leading unit at 7s/2. All six positive positions singleton. Selecting the leaf leaves the chain component's full/prefix ratio invariant by the local state §28 formula (ancestor root already hit, same occupied sibling frontier; changing its inner ideal does not affect the leaf interaction). Hence
```
C_(2s)/C_t = C_full/C_(3s).
```
But the left is (2R/3)/R=2/3 and the right is 1/(5R/9)=9/(5R), incompatible. All twelve remaining relaxed records (three labelled shapes, two h, two sides) are therefore excluded. This is a same-component exact multiplicative ratio contradiction, not a borrowed independent-child assumption.

### Rank consequence

The finite proof establishes that any one-dimensional realization of either symmetric L3 family must have >=5 positive vertices in BOTH factors. At z=11,d_+=8 and dimension1, r=9, so impossible. At dimension2 the earlier two-ray reserve (§84) already forces r>=16 (indeed with this stronger one-dimensional bound each ray needs >=10, so r>=20); t>=3 impossible by §60 at d_+=8. Thus the eleven-zero lane at actual D=19 is completely closed. Only (z,d_+)=(12,7),(13,6) remain to test for rank19. The global necessary D>=19 theorem is unchanged; no claim is made about unrestricted intrinsic integer complexity.


## 86. Complete higher-arity exclusion at twelve zeros (31 December 2026)

**Literature synthesis / overlap audit at `dc482e477a04e77b1b19ea42547d7a7f8fe982b9`.** Checked THEORY.md, both topical indexes, this packet §§60,64,68–69,75–78,83–85, canonical asymptotic §§17.140–148,159,165,168, state/feasibility §§28–33, sparse-digit and fixed-defect shells. The rank18 proof only needed binary and triple arity under §64's seven-positive-vertex count. At rank19 with twelve zeros, the dimension-one positive rank7 skeleton has eight vertices so four factors of two positive vertices each would also be possible. The prior eleven-zero higher-arity theorem (§69), twelve-zero triple theorem (§78), and parity/digit cap machinery are dependencies. This new strict extension closes **every arity >=4 at total zero budget<=12**, independent of positive-skeleton dimension and rank. It uses exact scalar constants, not unsupported global low-defect equivalence. Altman's [bounded-defect polynomial representation](https://arxiv.org/abs/1603.06122) and [Altman–Arias de Reyna stability and self-similarity](https://arxiv.org/abs/2111.00671) provide the intrinsic-complexity context; the finite reciprocal-product exclusion is a separate normalized-grammar deduction.

Let exposed product H have k>=4 nonconstant monic strict-subunit factors, with L>=2 preceding primitive reciprocals and total zeros<=12. Put c=a/3^d, b=3^d-a. By §17.147 the reduced factor numerators are pairwise coprime; L even requires all odd, L odd exactly one even. A nonpure odd numerator requires >=2 active zeros, even >=1. The first positive coefficient implies

    e_(k-1)(c_1,...,c_k) >= 1,

where e_(k-1) is the elementary symmetric polynomial summing the products omitting one factor. At most one pure reciprocal constant is possible (§68).

**Exclude pure and arities above four.** L2 already gives c>=5/9 so pure impossible, and for k>=4 budget ten at least three odd factors have <=3 active zeros (or for k>=5 all <=2). Their product alone <=(7/9)^3<5/9, impossible (§75). For any L>=3 and a pure factor gamma<=1/3, group the other factors into D; its coefficients are <=1 by leading-term transport and first-row equation gives D0>=1-gamma>=2/3. If L odd, select the sole even factor and two of the odd active factors; their total budget <=9 with maximal allocations exactly as in §78, product cap<=1400/2187<2/3. If L even>=4, select three odd active factors with budget<=8; product<=1225/2187<2/3 by §75. Additional factors only decrease the product. Thus pure impossible. At L3 k>=5 needs at least one even-one and four odd-two factors (budget9), product <=(2/3)(7/9)^4<1/3-3^-d for d>=9; the only possible outer complement ranges are c>=1/3-3^-d (two thirds yields equality, one/no third gives >=4/9). At L>=4 budget<=8 and parity rule allow k<=4. Hence only all-active k4, L=3,4,5 remain; L>=6 has too few active zeros.

**L3 symbolic.** Budget9 gives (even;odd,odd,odd)=(1;2,2,4),(1;2,3,3),(3;2,2,2) as maximal allocations. All product caps strictly below4/9 (largest among them <=(8/9)(7/9)^3); hence exactly two preceding thirds, c=1/3-3^-d, a=3^(d-1)-1, d>=7 (odd factors depths>=2). If the even-one factor alpha is present, alpha>c>=2/9, so alpha=1/3+3^-h. For h>=2 the order/divisibility argument of §72/78 shows 3^(h-1)+1 and the other factors' numerator product share2, impossible. Hence alpha=2/3, and N=d-1 must be odd. The remaining three-factor product is (1-3^(1-d))/2, greater than (7/9)^3 for d>=7; thus (1;2,3,3) fails. In (1;2,2,4), either odd-two factor beta must exceed5/9 by comparison against the other two caps 7/9 and25/27. Thus beta=2/3+3^-g with numerator 2*3^(g-1)+1=7 mod12, which has Jacobi symbol (3/u)=-1. Such numerator cannot divide 3^N-1 for odd N (§78). In (3;2,2,2), any size-two constant <=5/9 would give product <=(8/9)(5/9)(7/9)^2<c. Hence all three are 2/3+3^-g, and pairwise coprime numerators imply distinct g. Three largest distinct possible values are7/9,19/27,55/81. Their product times8/9 is 58520/177147<1/3-3^-7. Contradiction.

**L4 complement restriction.** Budget8 and four odd factors force all sizes2. Product cap(7/9)^4. With no third c>=5/9; with one third the minimum c=1/3 is from three ninths, giving reduced depth1, impossible at d>=8; any smaller outer reciprocal gives c>=11/27>(7/9)^4. Thus exactly two thirds c=1/3-3^-j-3^-d,2<=j<=d. If j>=3 then c>=8/27-3^-8. Any size-two constant <=5/9 yields product <=(5/9)(7/9)^3 below this threshold. Otherwise the four odd size-two values are all 2/3+3^-g with distinct g, so their product <=(7/9)(19/27)(55/81)(163/243), again smaller than8/27-3^-8. Thus j=2, a=2*3^(d-2)-1. Raw cap3^4=81 gives d<=42 by complement digit clipping.

**L5 scalar reduction.** Budget7 forces (even1;odd2,odd2,odd2). Product cap (2/3)(7/9)^3=686/2187; raw cap54 gives d<=29. If even-one alpha<=2/9, then e_3<= (7/9)^3 +3(2/9)(7/9)^2<1. Therefore alpha=1/3+3^-h, h>=1, and its reduced numerator is 3^(h-1)+1. No other shape assumption needed.

### Exhaustive exact allocation/depth census (L4 and L5)

The following exact finite test excludes even the constant/first-sum candidates; no subsequent polynomial row needed. For L4 use d=8..42 and the single numerator a=2*3^(d-2)-1. For L5 use d=7..29, enumerate canonical ternary b with nonzero units digit and mass1,3,5, require a=3^d-b>1, s3(a)<=54, c<=686/2187. Generate nonzero digits of b sparsely: choose units digit1 or2 up to total mass, then choose remaining at most four nondecreasing exponents from1..d-1 with each exponent repeated at most twice. Factor a into verified prime powers and allocate whole prime powers to FOUR nonempty bins. Sort odd groups, with the even group first at L5; deduplicate numerator tuples. L4 all four odd groups; L5 exactly one even. Require individual s3(u_i)<=3 for odd, <=2 for even.

The first-sum inequality implies at most one constant <=1/3: if two were <=1/3, e3<2*(1/3)+2*(1/9)=8/9. Thus for each reduced numerator u_i choose minimal h_i^0 with 3^(h_i^0)>u_i, and assign the entire excess d-sum h_i^0 to at most one factor, trying each choice when positive (if negative reject). Any strictly larger depth makes its constant <1/3. No search over arbitrary depths is needed. L4/L5 require each odd u_i/3^h_i<=7/9; L5 even u_1<=2*3^(h_1-1) and u_1=3^(h_1-1)+1. Every surviving exact state would then face the first-sum constraint e3>=1.

Measured counts (all integer arithmetic):
```
L    complement states   coprime numerator allocations   individual cap/depth states
4           35                    77                              0
5          782                  6889                              0
```
The L5 complement count is after product digit/value prepass. For clarity, the full core loop is
```
for a,d in complement families:
  for u in distinct sorted 4-bin whole-prime-power assignments of a:
    require all bins nonempty, parities as specified
    if any s3(ui)>3-(ui even): continue
    h_i=least h>=1 with ui<3^h
    delta=d-sum h_i
    if delta<0: continue
    for i in {0,1,2,3} (once only if delta=0):
      H=h with H_i increased by delta
      if even-one condition and individual odd value caps pass: retain
```
All candidate factorizations reconstructed from verified divisors; largest input <3^42, below Sorenson–Webster's proved first thirteen prime-base threshold (https://arxiv.org/abs/1509.00864; see §71 for exact threshold and bases). No unverified factorization was rejected. At no stage was failure of a finite-support approximation treated as failure of a genuine candidate.

**Consequence.** For all z<=12, arity>=4 is impossible, regardless of positive skeleton dimension. With §78, every exposed genuinely improving branch at twelve zeros must be binary (and at eleven zeros the earlier theorem already says so). In particular the dimension-one positive-rank-seven allocation (z,d_+)=(12,7) at D=19 has only binary partitions of eight positive vertices, i.e. 2+6,3+5,4+4 (no binomial child by §64 and z>=r). The rank19 frontier is reduced but not fully closed; z13,d_+=6 and the residual binary modes at z12 remain.


## 87. Exact first-transverse modular obstruction closes twelve-zero planar rank seven (31 December 2026)

**Literal-one synthesis / pre-commit overlap at `8a4469a6e702cc885a92681c0e390f013662f702`.** Checked THEORY.md, both indexes, canonical asymptotic §§17.2–4,13,18,26,29,140–148,159,165, this packet §§52,58–60,62–64,71–73,79–84,86, state/feasibility §§28–33, fixed-defect and sparse-digit shells. Section 84 reduced the last planar rank-seven geometry to a five-coordinate larger child with one unmatched coordinate, and forced a thin smaller ray of scale 2 or3. The exact transverse coset identity §59 is prior, as are the complete scalar/shape screens at twelve zeros (§§79–83). The new strict extension combines their surviving constant classes with high-coefficient modular contradictions, skipping the unresolved continuous geometry entirely for the twelve-zero budget. It closes **all dimension-two positive-rank-seven ternary cases with z<=12**. No scalar profile sufficiency or fixed numerical target assumed.

### General new thin-ray obstructions at small denominator depth

Use precisely §59's first-transverse coset setup in a planar normalized two-factor ternary almost-unit product with smaller A thin on at least one common origin ray u. Let alpha=u_0/D, D=3^h, h>=1, u_0 prime to3, and scale L (integer). B's ray coefficients are b_j=sum_(i=0)^(L-j)(-alpha)^i, j=0..L. On the first positive-transverse layer choose any nonempty A coset modulo Z u, its least longitudinal position z, and write its polynomial Q(Y)=sum_(j=0)^r Q_jY^j; Q_0,Q_r>0. Every positive A coefficient lies on grid1/3^(h-1), and every B ray coefficient positive. The common monoid and minimality give P=(alpha+Y)G+Q C, C=sum b_jY^j, with P having 0/1 coefficients and P_0=P_N=1. By §59's valuation theorem:
```
P(-alpha)=Q(-alpha) T_L,
T_L=sum_(j=0)^L (j+1)(-alpha)^j,
N=L+r,   v_3(D^L T_L)=-v_3(Q_r)<h.
```
Additionally P_{r+L-1}=P_{r+L-2}=1 for L>=2, because Q_r times B's corresponding ray coefficient makes each positive. Set T_N=D^L T_L (subscript here denotes scaled numerator, not degree). Clear denominators to obtain the exact congruence identity
```
sum_(j=0)^(r+L) P_j (-u_0)^j D^(r+L-j)
  = T_N sum_(j=0)^r Q_j(-u_0)^j D^(r-j).
```
Terms on the right are integral after multiplying T_N, using the valuation equality for the final coefficient and the strict grid for earlier coefficients. Negative coefficient indices below mean absent zero.

**Scale 2, h=1 or2, arbitrary admissible alpha.** Here T_N=D²-2u_0D+3u_0², divisible by3. h1 impossible immediately by the strict valuation identity. At h2, D=9, T_N/3=27-6u_0+u_0² has valuation zero, so Q_r=m/3 with m in {1,2}, and all preceding terms on the right are divisible by9 (D times a coefficient in (1/3)Z, multiplied by the factor3 in T_N). Likewise earlier left terms divisible9. Reduce modulo9 and divide by the unit (-u_0)^r:
```
u_0² == m(27-6u_0+u_0²) mod9.
```
Modulo3 forces m=1; then modulo9 requires 6u_0=0 mod9, impossible. This new direct radix-grid obstruction is independent of layer length and not a singleton or short-monic-layer hypothesis.

**Scale 3, h=1, arbitrary admissible alpha.** Now D=3, u_0=1 or2, T_N=27-18u_0+9u_0²-4u_0³, prime to3. All Q_j are 0 or1 and Q_r=1. At modulus9, use P_(r+2)=1. Dividing by (-u_0)^r yields
```
-u_0³+3u_0² == -4u_0³+3 Q_(r-1) u_0² mod9,
u_0+1-Q_(r-1) ==0 mod3.
```
For u_0=1 impossible; for u_0=2 this requires Q_(r-1)=0. At modulus27 use P_(r+1)=1 too. With u_0=2, T_N=-5, the left residue is -8+12-18=-14=13 mod27, while the right residue is -5*(1+9*Q_(r-2)/4)=22 or4 mod27 (4 inverse7). Neither equals13. Thus no such coset regardless of degree.

**Scale 3, alpha=4/9 (h=2,u_0=4).** T_N=257, prime to3, gives Q_r=1; preceding Q_j=m_j/3 with m_j in {0,1,2,3}. Modulo9 the identity forces
```
-64 == 257(1-3*m_(r-1)/4) mod9,
8 == 5-6*m_(r-1) mod9.
```
Hence m_(r-1)=1. At modulus27 all terms earlier than that on right vanish (D²/3=27), and P_(r+2)=1. Left is -64+9*16=80=26 mod27, right 257*(1-3/4)=14*(1-21)=17 mod27. Contradiction. This is again a layer-independent exact denominator obstruction.

### Completeness of small constant classes at twelve-zero planar rank seven

By §60 and §84 the only dimension>=2 allocation at positive rank7 is t=2, binary internal ranks (2,3) or(3,2), and the larger factor has a two-free-block origin ray. Thus the smaller is binomial on that ray and L in {2,3}. Its constants must satisfy (in reduced form) k=Lh, v=sum_(i=0)^L(-u)^i 3^((L-i)h); this follows directly from backward ray coefficients. It suffices to screen the scalar candidates already exhaustively enumerated at twelve zeros, regardless of whether they later fail their full shape or lattice profile. In particular we use the relaxed second-row lists, not the rank-six conclusions as if they were higher-dimensional proofs.

For Lchain=2 use §83's direct three allocation enumerations (none of those second rows has ratio2 or3 with the required constant relation; d<=3 cannot meet c>=5/9 since the only small unequal depths (1,2) give alpha<=2/3,beta=7/9 and product<=14/27). Lchain=3 use §82's relaxed second rows; the discarded even-one family is covered separately by h=1,k=2 or3, and pure L3 already resolved (§72). Lchain=4 use §81's relaxed rows and pure pair(1,3). Lchain=5 use §80's all low/high-depth second rows before coefficient-price refinement. Lchain=6..11 use §79's second-row sets; Lchain12 has no two nonpure factors. For each row orient by smaller depth h and keep only k/h in {2,3} and the displayed alternating numerator test. Complete resulting DISTINCT candidates, allowing harmless extra pure/low-depth constant rows, are:
```
outer length   smaller alpha; scale L
2              none
3              1/3 or 2/3; 2    |  2/3; 3
4              1/3; 2
5              2/3; 2           |  1/3 or 2/3; 3
               2/9 or 8/9; 2    |  4/9; 3
6              1/3; 2           |  5/9 or 7/9; 2
7              2/3; 2           |  1/3 or 2/3; 3
               2/9; 2
8              1/3 or 1/9; 2
9              2/3; 2           |  1/3 or 2/3; 3
10             1/3; 2
11             none
```
For reproducibility the second-row filtering criterion is exactly:
```
for each returned row (h,k;u,v) of §§79–83 or earlier small class:
   orient h<k; if k!=2h and k!=3h continue;
   L=k/h; D=3^h;
   if v==sum_(i=0)^L (-u)^i D^(L-i): retain (u,h,L)
```
The equality is exact integer arithmetic; no factorization or new target solver. All retained scale2 candidates have h<=2, and all retained scale3 candidates have either h1 or alpha4/9. Every candidate is ruled out by the transverse modular identities above. Thus the unmatched-coordinate geometry of §84 is unnecessary for this budget; it remains open independently of z<=12.

**Rank consequence.** At z=12,d_+=7 all Newton dimension>=2 branches are now excluded. Together with §86, the remaining rank19 twelve-zero lane consists exclusively of **one-dimensional binary components of eight positive vertices**, partitions 2+6,3+5,4+4; the thirteen-zero rank-six lane remains. The global D>=19 barrier is unchanged pending these one-dimensional exclusions.


## 88. Exact price reconciliation reduces twelve-zero rank-seven to nine four-by-four profiles (31 December 2026)

**Swarm theorem synthesis / overlap audit at `bc0b010dd30564b3f9fb9f3021e0e8b1eb925907`.** Inspected entire active project roster (20 records, 19 ordinary, one Work, zero eligible supported sends). Checked THEORY.md, both indexes, canonical asymptotic §§17.140–148,159,165,168, this packet §§71–85,86–87, general state/feasibility §§28–33, structural divisibility/reconstruction. Prior §§80–83 eliminated the twelve-zero rank-six configurations using shape restrictions; this did not necessarily eliminate their remaining scalar profiles at rank seven. The new strict extension reopens ONLY their finite nonlattice survivor tables, applies the parity-refined exact price query, extends the four-vertex symmetric laminar obstruction, and consolidates all remaining rank-seven twelve-zero obligations to nine explicit constant pairs. No new chats, no fixed-target solving and no new unconditional D threshold asserted.

### Parity-refined exact constant pricing

For the §71 existential A/F recursion, a prescribed reduced numerator u fixes the raw-count parity (primitive ternary reciprocal token maps to1 mod2). Therefore the rooted A step may replace the unrestricted raw cap by the exact parity-specific cap of §17.147:
```
odd u:  z=1 unavailable; z>=2 cap 1+2^(z-1)
even u: z=1 cap2; z=2 unavailable; z>=3 cap2+2^(z-2)
z=0:    pure numerator1 only.
```
The bound applies also to unit intermediates. For the root primitive loop j<=h+floor((cap-s3(u))/2) this is an exact necessary clipping by reversing carries. Forest F retains its unrestricted raw cap 2^z, so no unproved coprime restriction is imposed on its INTERNAL product factors. This is the same exact existence recurrence as §71 with a valid parity speed/pruning improvement; its minimum price is not claimed sufficient for a prescribed polynomial. For the tests below all divisor factorizations completed under the checked first-thirteen-base Sorenson–Webster bound of §71; no incomplete test used as a rejection.

### Length two: scalar price eliminates the last nonlattice profile

In §83 the final twelve-zero L2 row (h,k;u,v)=(5,15;167,13919299) was excluded at rank six by the three-vertex LSM argument. The parity-refined exact price query now gives mu(167,5)=4, and no admissible rooted price <=6 for 13919299/3^15 (memo sizes40 rooted,130 forest,85 divisor lists). Since active budget ten, this rules out that constant pair independent of positive rank. All other L2 modes at twelve zeros were already closed without the rank assumption in §83. Thus **L2 is completely eliminated at z<=12**, not just at actual rank18.

### Length three: only two asymmetric nonlattice pairs remain

Section 82 has 26 nonlattice states after prior and lattice exclusions. Thirteen are symmetric u=3^h-1,v=2*3^h+1,k=h+1,h=5..17. For each, the odd price is2 (constant=2/3+3^(-h-1)); the even price under budget seven is respectively:
```
h=5,6: price6
h=7,8: price7
h=9..17: no price<=7.
```
Exact memo sizes935 rooted,3493 forest,2449 divisor lists. Hence only h5..8 can have total active budget nine. Section 85 already closes h5,6 for either side with <=4 positive vertices. Repeat its identical 658 exact weight/fiber geometry patterns, conservative directed interval arithmetic and laminar branch tests at h7,8 by substituting alpha=1-3^-h,beta=(2*3^h+1)/3^(h+1), leaving the mandated seven coefficient slots unchanged. For each h the measured counts are precisely those in §85:
```
side,3s             fiber  LSM/laminar  retained
A,5/9                 260       389         9
A,2/9                 127       531         0
B,5/27                150       499         9
B,2/27                136       522         0
```
All surviving patterns singleton: six reorderings of the star, three of the chain-child+leaf. Their exact contradictions in §85 (inadmissible coefficient3/5 and inconsistent same-root ratio) depend only on R=1 or1/3 and not on h. Thus h7,8 also require >=5 positive vertices on BOTH sides. The twelve-zero rank-seven dimension-one case has r=8, so cannot be symmetric. No need to increase the four-vertex geometry parameter dimension.

For the other 13 nonsymmetric rows of §82, apply the exact parity-refined price query with even budget<=7, then the odd price up to remaining active budget9; complete results (dash denotes no price within that supplied budget):
```
h,k   u,v                               even min  odd min/within remainder
2,9   8,14761                             3        6
11,2  151736,7                            -        -
12,2  430214,7                            7        2
10,6  51788,553                           7        -
12,6  397844,541                          -        -
17,2  110691568,7                         -        -
19,2  995996354,7                         -        -
19,3  1101089798,19                       -        -
20,2  2988663908,7                        -        -
2,21  8,7845264811                        3        -
4,21  80,7017153607                       5        -
24,3  267564796064,19                     -        -
2,31  8,462937313984419                   3        -
```
Memo sizes1604 rooted,10672 forest,8664 divisor lists. Exactly two asymmetric states survive. The rank-six proof of §82 excludes either factor having at most three positive vertices: in the (2,9) row the larger side fails the three-vertex LSM condition, and the smaller size-three profile is contradicted by monoid degree/ratio; in (12,2;430214,7) the smaller side fails LSM and a larger size-three factor would have degree ratio<2, not six. These side-specific exclusions do not require the opposing factor's exact positive count. Thus at rank seven both sides must have exactly four positive vertices.

### Consolidated residual atlas for z12,d_+=7

All higher arities have been excluded at z<=12 (§§78,86); §87 excludes all planar/higher dimensions at this rank. L>=6 is universally excluded by §79, and L2 by the first result here. For L4, §81's two nonlattice profiles each require >=4 vertices on both sides: (19,2059) has a missing gap on the smaller factor but §81 excludes either three-vertex possibility; (5,47239) has positive slots and fails the LSM small-side test both ways. For L5 the seven nonlattice states in §80 lose (4,5;80,163) by global §17.148 and (4,4;64,67) by equal Newton length/constant sum>1. The other five have both sides needing >=4: the three both-negative LSM rows and the two remaining larger-three ratio arguments are side-specific, not limited to r=7.

The exact remaining necessary atlas at actual D=19,z=12 (all dimension one, binary, positive sizes4+4) is therefore:
```
outer L     h,k     u,v
3           2,9     8,14761
3           12,2    430214,7
4           3,7     19,2059
4           2,10    5,47239
5           3,5     19,224
5           4,5     76,163
5           2,7     2,2065
5           3,7     19,1952
5           5,6     121,650
```
These are relaxed necessary states, not positive-skeleton or full polynomial realizations. Their compulsory first/s,t/second/gap coefficient rows and lattice failure are already tabulated in §§80–82. A natural next exact step is the four-by-four laminar support/monoid compatibility census using the §85 geometry and profile machinery with both factors and common degree ratio, allowing missing-gap rows separately. The eleven-zero rank19 lane is closed by §85; the thirteen-zero rank-six lane remains independently open. Global D>=19 continues to be the proved barrier within the normalized reciprocal model.


## 89. Complete twelve-zero rank-seven exclusion by joint four-by-four support arrangement (31 December 2026)

**Exact-state synthesis / pre-commit overlap at `82c7d74d022ee310c24891ef7070e411ef10c847`.** Checked THEORY.md, both topical indexes, this packet §§39–42,60–64,66,71,80–88, general-tree-state-and-feasibility §§28–33, canonical asymptotic §§17.140–148,159,165,168 and verified the new standalone replay [code/rank19-four-by-four-replay.cjs](../code/rank19-four-by-four-replay.cjs) at the pinned commit. Prior §85's single-side four-vertex geometry and laminar screens and §88's nine necessary four-by-four states are explicit dependencies; the joint geometry/degree/repair congruence and complete two-sided coefficient-arrangement census are the strict extension. All inputs are finite symbolic profile states, not fixed integer targets. The result establishes that the entire twelve-zero allocation at actual D=19 is impossible, not that all remaining rank19 allocations are impossible.

### Necessary support geometry of the two small factors

The residual atlas of §88 has exactly nine pairs, each side four positive vertices, common Newton dimension one and nonlattice support. Write h,k for constant depths, u,v reduced coprime numerators, R=3^(h+k-1). For each pair let n be its certified lattice failure index from §§80–82; s>0 is the common least positive exponent and t>s first positive exponent not in sZ. Normalize s=1. First positive state appears at both s and t, and the second at2s, the mixed state at s+t (one row has zero in its A-side mixed coefficient). The leading unit is later than every positive mandatory position of that side; when its gap coefficient is zero, impose no leading-vs-gap order. All positive factor coefficient grids and root-profile laminar assumptions are precisely those of §§71,80,85.

On either four-vertex side, enumerate the 24 parent-before-child forests, all raw ideals (binary masks), an ideal S={root} representing s (necessarily singleton by positivity), and an ideal T representing t contained wholly in ONE root component (if selecting two components it decomposes into two earlier positive labels, both multiples of s; then t would be a multiple). Choose also raw ideal X representing2s and G representing s+t when that coefficient is positive. All chosen mandatory occupied positions distinct and none the full ideal. For any side where the scaled LSM difference u_i*g_i-3*x_i^2 is negative, some shared root component must contribute at both atoms s,t: otherwise summing LSM on all distinct-component atom pairs would give C0*C_(s+t)>=C_s*C_t. Thus for such side choose S,T in the SAME root component; when the gap is absent this holds automatically. For positive LSM differences allow any S-root and single-component T. This covers every actual choice of weights, without presuming vertex uniqueness at the atoms.

Solve the exact linear normalization equations on the four positive primitive shifts w:
```
S*w=1; (X-2S)*w=0;
(G-S-T)*w=0 when the gap is occupied.
```
When gap absent simply require no raw support label equals (S+T)*w. All retained systems have one or two free parameters. Let w be the resulting affine rational form. Enumerate the complete arrangement of pairwise ideal-weight equalities and coordinate-weight zero equations (also equality with the virtual gap for missing-gap cases). For dimension one, test every rational breakpoint and every open interval. For dimension two, use exact vertical decomposition: x cuts are all vertical lines and x-coordinates of nonparallel line intersections; sample each cut and each open x interval. At every such x, sample all line y-crossings and open y intervals. Thus all zero/nonzero affine sign patterns, including collinear and coincidence cases, are represented. Retain only positive coordinate weights, least nonzero label1, t>1 distinct from2, top strictly after all occupied mandatory positions, and gap absence when required. This stage intentionally overapproximates t nonintegrality and the earlier integer lattice positions; those constraints are imposed or further relaxed below. Deduplicate ordered raw-fiber partitions and mandatory slot indices, with the forest.

Exact enumeration totals:
```
side kind                 consistent systems   feasible cell records   distinct patterns
shared root, gap positive       1060                  8538                  1814
arbitrary root, gap positive    6118                 59538                  8994
shared root, gap absent          256                 16654                  2384
```
The full side geometry is reconstructed from its ordered mask fibers and mandatory indices. Deduplication does not require distinct arbitrary parameters to give the same numerical weights; if two records share those fibers/slots, any realization of that geometry satisfies the chosen representative's defining equalities, because the corresponding raw masks are in the same fibers.

### Conservative laminar coefficient screen

For every individual side use §85's directed integer interval rejection at scale10^12, with now the six slots constant,s,2s,t,gap (if present),top. Keep full positivity, cap1, fixed grid coefficient totals, every log-supermodular inequality, inequalities from filling a chosen root component, root-set product equalities, three-sibling laminar branch identities and common-root necessity for unit raw labels as in §85. For singleton positive fibers tighten to the actual coefficient grid 1/3^(depth-1): if raw interval contains no positive grid point reject; otherwise round lower outward down from the smallest admissible grid point and upper outward up from the largest. Multi-label fibers do not receive this raw-singleton restriction. The termination cap of the interval algorithm is retention, never rejection. Deduplicate remaining patterns under all 24 permutations of four vertex indices, including their parent arrays, ordered raw-mask fibers and mandatory slots. This is equality of geometry/profile restrictions, not experimental similarity.

Let n be the first impossible positive-cross lattice index if there are NO nonlattice corrections. As the preceding rows are fixed by unique coefficient inversion, at least one extra cross pair of noninteger positions must contribute at some integer j in [3,n]. Any such pair consists of two nonlattice positions >=t, and therefore t<=n/2<n-1. All occupied positions below t are positive integer multiples of s=1. So an individual side can have at most n-2 positive slots before t; this necessary cardinality filter is imposed in the individual screen.

### Exact joint support compatibility and repair equations

For each surviving pair of individual patterns, combine their affine weight systems, each normalized s=1. Impose:
- all within-fiber equality equations and strict between-fiber order;
- all four primitive shifts per factor strictly positive;
- common t;
- Newton homothety k*degree(A)=h*degree(B);
- t<n-1, and every positive slot before t assigned a distinct increasing integer in1..n-2 (the slot s is1 and the second lattice slot is2 if before t).

Enumerate these finite early-integer assignments explicitly. This marks the true early-lattice constraint rather than relying on a representative weight sample to happen to give the integers. Eliminate exact linear equalities by integer row operations and check the remaining strict inequalities by exact Fourier–Motzkin elimination, normalized by gcd. Drop infeasible pairs. If a pair has feasible geometry, then enumerate the compulsory nonlattice repair witness: choose j=3..n, a positive A position p and positive B position q at or after t, choose integer z=1..j-2, and impose
```
p+q=j,     z<p<z+1.
```
The second strict interval ensures both positions noninteger. Necessity: until the first integer coefficient receiving a cross from noninteger support, a nonzero lattice coefficient equation has exactly its canonical lattice cross sum and unique bounded row. Since all nine lattice rows fail at positive cross at the specified n, some such repair exists, making these equations exhaustive. If no joint repair geometry exists reject; it is safe to retain a geometry with more nonlattice atoms or cross pairs than the mandatory minimum. Reduce each joint repair system to exact rational RREF and discard duplicate equations/repair bounds within a pair. All such systems have dimension0,1 or2.

### Complete joint product-cell coefficient check

For each feasible joint system write every A and B position as an affine function of its zero, one or two remaining rational parameters. Build the finite set of ALL product support affine expressions A_i+B_j, retaining all pairs, not just candidate atoms or first positions. Subdivide its feasible parameter region by every equality line of these expressions, together with the boundary lines of the strict feasibility inequalities. In dimension one enumerate breakpoint and open intervals; in dimension two use the exact same vertical decomposition including intersections, line points and open cells, with interval bounds from exact Fourier–Motzkin. On a cell the order and fiber partition of the full product support are fixed, so a representative determines all convolution equations, regardless of numerical exponent distances. Equality strata must be tested and are tested. No extrapolation from a finite exponent range is involved.

At each cell process product exponents in increasing order. At any occupied positive exponent z, earlier positive-positive pairs (i,j) with A_i+B_j=z are already assigned exact scaled coefficients x_i,y_j (positive A grid1/3^(h-1), B grid1/3^(k-1)). Their cross is C_z=sum x_i*y_j. The unique bounded boundary row must solve
```
v*x_z+u*y_z = R-3*C_z.
```
The x_z slot exists iff z lies in the sampled A support; if it exists require x_z>0, if absent require x_z=0; similarly y_z. Solve by modular inversion exactly as in §71. If neither boundary slot exists, the residual must be zero. All occupied product coefficients except constant are one, so this is exact. Just one earlier first-sum check ensures at least one numerator exceeds its grid endpoint, giving at most one row at every step. Require final leading units and the six mandatory slot coefficients. If a positive cross has no compatible row, the entire support-order cell is impossible. This is a complete finite coefficient test for the enumerated support patterns, irrespective of the raw-coefficient feasibility checks; any actual polynomial provides a row at every step.

### Verified counts

The standalone reproducible replay (run with Node.js on the checked-in file [code/rank19-four-by-four-replay.cjs](../code/rank19-four-by-four-replay.cjs), pinned replay commit `82c7d74d022ee310c24891ef7070e411ef10c847`) was executed end-to-end in an isolated JavaScript runtime. It uses directed BigInt intervals and BigInt exact coefficient inversions; geometric elimination and rational arrangement use integral coefficients and integer ratios with checked safe integer denominators/comparisons. No external packages or access to numerical target data. The measured exact replay contains these stages:
```
u,v            individual A,B     pairs   degree/early   repair pairs   systems dim0/1/2   tested cells
8,14761            161,16          2576          0           0              0/0/0               0
430214,7           101,13          1313        117          99             27/45/27            207
19,2059             53,62          3286        491         397            116/249/65        341234
5,47239             11,17           187          0           0              0/0/0               0
19,224              28,114         3192         54          22              4/17/7              58
76,163              48,53          2544         21          12              0/8/16              24
2,2065              10,62           620         32          32              6/16/10             86
19,1952             17,16           272          1           1              0/0/1                1
121,650             12,17           204         15          11              0/7/9               16
```
Total 630 joint repair systems (153 fixed,342 one-parameter,135 two-parameter) and **341626 exact product support-order cells, ZERO passing**. Counts include repeated isomorphic product-order cells rather than claiming all are distinct. Missing-gap and t-noninteger constraints are allowed to be relaxed after necessary prefilters (any true realization still included); the exhaustive zero result in the larger set establishes exclusion. The replay aborts if a coefficient-compatible cell is found. Code was independently rerun as a complete standalone source rather than relying on cached result rows.

**Rank consequence.** This eliminates all nine constant profiles at the twelve-zero positive-rank-seven configuration. Combined with §85 (complete eleven-zero positive-rank-eight exclusion), §86 (higher arity at twelve zeros), §87 (planar at twelve zeros), and §88 (all other twelve-zero binary modes), both (11,8) and (12,7) are now closed at actual D=19. The sole remaining rank-nineteen allocation is **(z,d_+)=(13,6)**. The global proved necessary barrier remains D>=19; no D>=20 assertion before thirteen-zero rank-six closure.

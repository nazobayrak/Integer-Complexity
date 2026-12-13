# Contextual carry prices and multipartition descent

Research continuation and targeted audit — 12 December 2026

## 0. Scope and audit status

I inventoried the 32 files in `05 Research notes and transcripts` and retrieved the 16 topical Markdown notes, including their section structures. I examined the research guide, unified descent, combinatorial minimum-counterexample, multifactor descent, frontier/cyclotomic, and thermodynamics material in greater depth. This is a targeted proof audit, not a line-by-line certification of every file, a replay of the large archives, or a literature-priority review. The existing guide reports equality for pure powers through exponent 134 and mixed powers with binary exponent at most 77 (all ternary exponents, excluding 1); these remain project-reported results, not independently replayed here. The new lemmas below are self-contained conditional deductions and do not extend the certified exponent range.

Primary dependencies and source links:
- [Project guide](https://drive.google.com/file/d/1uggzG334oU0OefIx_ijkQGFWjUSnRL9I/view)
- [Research guide](https://drive.google.com/file/d/1Rj6AA2IeogREcdHPXKn9DFy7_-G25moI/view)
- [Unified descent and contextual complexity](../contextual-descent/unified-descent-and-contextual-complexity.md), sections 4–8.
- [Combinatorial minimum counterexamples](../dyadic-theory/combinatorial-minimum-counterexamples.md), sections 2, 4, 5 and 7.
- [Multifactor descent](../integer-complexity/multifactor-descent-research.md), sections 2–3.
- [Frontier/cyclotomic modular defect](../arithmetic-trees/frontier-cyclotomic-modular-defect.md), sections 2–3 and 9.

Notation: C(n) is standard integer complexity; C₀(0)=0 and C₀(n)=C(n) for positive n. Zero is a formal deletion, not an allowed literal in a final positive formula. All frozen factors count at their full original leaf cost. The minimality assumption is numerical minimality in the chosen smooth family, or least exponent in the pure dyadic family. Write N=2^k (pure) or N=2^a3^b (mixed), K=2k or 2a+3b, and C(N)=K-e, e≥1. For a proper smooth divisor q=2^h3^j in the mixed case (q=2^h in the pure case), set d=2h+3j and H=N/q≥2. Minimality gives C(H)=K-d.

An affine skeleton follows both children of every sum and one child of every product, freezing the other child. A complete leaf cut ends at m literal leaves, with positive integer weights w₁,…,w_m and sum N. Let F be the total cost of frozen subtrees, so F+m=K-e. Let G be the set of context weights of ALL active nodes, including 1. Define

J(x)=min {Σ_{w∈G} C₀(a_w): Σ_{w∈G} w a_w=x, a_w nonnegative integers}.

Each coefficient is inserted at an active representative node of that weight. The retained skeleton is linear, so insertions at different nodes add, without copying frozen factors. Setting slots to zero, then simplifying 0 and 1, gives a positive formula of cost ≤F+J(x) for x>0. Thus J(N)=m by optimality and J(H)≥m+e-d. These facts are already in the unified descent note. Subadditivity of J follows from subadditivity of C₀.

## 1. Audit extension: arbitrary-slot rigidity

The earlier rigidity theorem concerns a complete leaf cut and indexed subsets of its unit slots. It extends to any affine frontier, not necessarily ending at leaves, with slot values x_i and costs C(x_i). For any indexed subset I,

J(Σ_{i∈I} w_i x_i) = Σ_{i∈I} C(x_i).

Here J is defined using all active context weights, as above. The ≤ direction comes from insertion of the corresponding original slot values. A strict improvement can be combined with the unaltered complementary slots and would contradict optimality. When a slot has an additive decomposition into disjoint subexpressions whose displayed costs sum to C(x_i), those pieces can also be treated as indexed contributions of the same weight. Consequently every collision between such subset sums preserves their full complexity cost, not merely their cardinality. For two subsets I,J with s_I≥s_J, subadditivity gives J(s_I-s_J)≥cost(I)-cost(J).

This is an unconditional theorem about optimal formulas for arbitrary positive endpoints. It does not require a conjectural smooth endpoint. It generalizes the cost-one rigidity/zero-sum tests; a search can apply these inequalities at a coarser frontier without expanding every slot into leaves.

## 2. Exact joint digit capacity of a pivot path

Consider any active node of context weight W>1, whose frozen multipliers along its path yield radices b₁,…,b_t≥2 with W=Π b_i. In this note the order is LEAST significant radix first (the multipliers encountered from root toward that node). Every partial product B_i=Π_{j≤i} b_j is an available context weight on that path. Set B₀=1. For 0≤x<W let x=Σ_{i=1}^t x_i B_{i-1}, 0≤x_i<b_i, and D(x)=Σ C₀(x_i). Then J(x)≤D(x).

Define the exact local complementary digit prices

A(b)=max_{0≤u<b}[C₀(u)+C₀(b-1-u)],
B(b)=max_{1≤u<b}[C(u)+C(b-u)].

Theorem 2.1 (exact digit capacity). The maximum of D(x)+D(W-x) over 0<x<W equals

P(b₁,…,b_t) = max_{1≤j≤t} [ B(b_j) + Σ_{i>j} A(b_i) ].

Proof. Let j be the least significant nonzero digit of x. In the digits of W-x, positions i<j are zero, the j-th digit is b_j-x_j, and higher digits are b_i-1-x_i. Thus the joint digit cost is the sum of exactly the local complementary prices associated with that pattern. For fixed j, all higher digits and the nonzero j-th digit are independently selectable. Each local maximum is attainable simultaneously; maximizing over j proves equality. ∎

Consequences:

J(x)+J(W-x)≤P≤1+Σ_i(b_i-1).

The second inequality uses C₀(u)≤u. Unlike the old linear radix-size bound, P can be much smaller for a large nonsmooth multiplier. The order of radices matters. This is a sharp bound for the digit construction, not necessarily for all contextual repairs; the exact J capacity may be smaller. A large radix can be bounded without computing exact C by substituting any constructive upper bound U in A,B. For example, the binary method gives C(n)≤3 floor(log₂ n)+1 for n≥1, and hence A(b), B(b)≤6 floor(log₂ b)+2. This yields an explicit logarithmic rather than linear upper bound in a large frozen multiplier. For b=2 or 3, A(b)=b-1 and B(b)=b, so the old smooth-path result is recovered exactly.

Theorem 2.2 (path-specific half exclusion). In any strict half crossing S<N/2<S+W of a complete leaf cut, where S is a subset sum excluding the pivot of weight W, a least dyadic or mixed counterexample with 2|N must satisfy

m+2e-3 ≤ J(N/2-S)+J(W-(N/2-S)) ≤ P(b₁,…,b_t).

Proof. Retain the subset of cardinality p for one half construction and retain the complement excluding the pivot for the other. The two repair costs have lower bounds m+e-2-p and p+e-1. Add them and use Theorem 2.1. ∎

In particular if P<m+2e-3, that pivot can never cross the half in any ordering. This allows preclassification of cheap pivots before solving the subset-sum problem. For every cut, if one can order its leaves so that all weights able to cross the half in that order are cheap (or an exact half occurs), the hypothetical tree is excluded. An exact half with m≥3 is excluded by retaining the smaller complementary subset; m=2 would require a single leaf weight N/2, which is impossible for an optimal least-counterexample tree by the independent one-leaf obstruction in the combinatorial note. In fact m≥3 here: optimal multiplication by 1 is forbidden, and each nonunit branch must encounter an addition when followed to a leaf. A nontrivial least-counterexample root is additive and cannot be 1+1.

## 3. Multiway complementary repair: general smooth quotients

The two-half argument is not restricted to halving. Let q,H,d be as above. Take any partition of the weighted leaves into q bins of value H, allowing a leaf weight w to be split into positive integer pieces assigned to different bins. This always exists: place the weights in any order on [0,N] and intersect with q consecutive intervals of length H. An unsplit leaf can be retained at cost one. For a split leaf i, write its r_i≥2 positive pieces as x_{i1},…,x_{ir_i}, summing to w_i. Each piece can be inserted using global J in its respective bin. Let I be the split index set.

Theorem 3.1 (multipartition obstruction). For EVERY such allocation,

Σ_{i∈I} [ Σ_{l=1}^{r_i} J(x_{il}) - 1 ] ≥ (q-1)m + q(e-d).                 (M)

Proof. Construct a formula for H in each bin, with at most F frozen cost, one leaf per unsplit weight assigned there, and contextual insertion cost for each split piece. Within a bin multiple contributions at one weight combine subadditively. Every bin costs at least K-d. Summing q inequalities gives

q(K-d)≤qF+(m-|I|)+Σ_{i∈I,l}J(x_{il}).

Substitute F=K-e-m and rearrange. ∎

This applies to nonconsecutive allocations too. For q=2 with a single pivot it gives the existing complementary inequality. For q=3 it is a new ternary allocation test on the same skeleton (requires mixed minimality and 3|N); for q=4 it yields a genuinely distinct dyadic test, not just an iteration of a known successful half-construction. It may be weaker in a given instance; no dominance over all halving tests is claimed.

## 4. Multiple-piece carry bound

Suppose r≥2 positive pieces x_l sum to W=Π b_i. Let x_{li} be their i-th mixed-radix digits (least significant first), and define carries c₀=0, c_t=1. Ordinary column addition gives

Σ_l x_{li} + c_{i-1} = b_i c_i.

By induction 0≤c_i≤r-1. Therefore

Σ_l D(x_l) ≤ Σ_{l,i} x_{li} = b_t + Σ_{i<t}(b_i-1)c_i
≤ b_t+(r-1)Σ_{i<t}(b_i-1).

Theorem 4.1. Combining this with (M) gives the directly computable necessary inequality

(q-1)m+q(e-d) ≤ Σ_{i∈I} [ b_{i,t_i}-1 + (r_i-1) Σ_{j<t_i}(b_{ij}-1) ].    (C)

Here each split leaf has its own path radices. For a consecutive allocation, Σ_{i∈I}(r_i-1)≤q-1, since each extra piece is caused by one interior boundary. Thus even a cheap allocation with several pivots can exclude a candidate, provided the sum of capacities is small enough. Do not multiply this bound by q a second time: the cost summation already included every bin.

A stronger digit-price DP is available. Define

L_b(r,s)=max{Σ_{l=1}^r C₀(z_l): 0≤z_l<b, Σ_l z_l=s},

with -∞ for infeasible s. Define V₀(0)=0 and V₀(c)=-∞ otherwise. Iterate

V_i(c)=max_{0≤u≤r-1} [ V_{i-1}(u) + L_{b_i}(r,b_i c-u) ], 0≤c≤r-1.

Then V_t(1) is the exact maximum joint digit cost over r NONNEGATIVE pieces totaling W, each less than W. Proof: choose independent digit columns with fixed carry transitions. If strictly positive pieces are required, tracking a bit mask of pieces already containing a nonzero digit makes the DP exact for that smaller class. Without the mask it remains a sound upper bound for positive pieces. With r=2, nonnegative pieces each <W are automatically positive, and V_t(1)=P. This DP replaces the simple carry bound in (C) without changing the descent proof. It is local to a pivot path and does not require the full J DP.

## 5. Circular averaging lemma: a global capacity constraint

The preceding bound concerns a chosen allocation. An independent necessary inequality can be obtained by averaging all circular offsets. Fix any order of the m leaves on a circle of circumference N. Choose an integer start z uniformly from {0,…,H-1}, and divide the circle into q intervals of length H. Assume every w_i≤H, so at most one boundary lies strictly inside any weight (if w_i=H, the same statement still holds). Therefore every split weight has exactly two pieces. For each integer offset a in {1,…,w_i-1}, exactly one of the H offsets produces an interior boundary at distance a from its left endpoint; endpoints themselves cause no split. Hence (M), averaged over z, gives

(q-1)m+q(e-d) ≤ (1/H) Σ_i Σ_{a=1}^{w_i-1} [J(a)+J(w_i-a)-1].              (A)

One can substitute local digit costs for J, or use the bound (w_i-1)(P_i-1) for the inner sum. This bound is independent of circular order, and gives a joint constraint on weighted repair capacity, not just an extreme pivot. If w_i=1 the sum is empty. For q=2, the assumption holds automatically in any optimal nontrivial tree: the parent of a unit leaf must be a sum, so its incidence fraction is at most 1/2, and further additions cannot increase it. The root is additive at a least counterexample, and the one-leaf half obstruction gives strict inequality. For q>2, check the weight condition first; otherwise multiple-boundary carry terms are necessary.

A closed form for the digit-cost substitute is available. For W=Π b_i, let S_b=Σ_{u=0}^{b-1} C₀(u). Every digit is uniformly distributed among all x=0,…,W-1. Hence Σ_{x=1}^{W-1} D(x)=W Σ_i S_{b_i}/b_i. Since x↦W-x permutes the nonzero residues,

Σ_{a=1}^{W-1}[D(a)+D(W-a)-1] = 2W Σ_i S_{b_i}/b_i -(W-1).

For q=2, define p_i=w_i/N, H=N/2. Then the averaged obstruction becomes

m+2e-4 ≤ 4 Σ_i p_i Σ_{j on path i} S_{b_{ij}}/b_{ij} - 2 + 2m/N.

Equivalently, with P_X the probability that a random affine slot (sampled by weight/N) lies below frozen multiplier X,

m+2e-2-2m/N ≤ 4 Σ_X P_X S_{n_X}/n_X.                                  (E)

This is a new coupling to the existing affine-cut entropy ledger. The same weights P_X occur in its multiplier credits; the coefficients here are mean digit complexities rather than logarithms. No independence hypothesis is used. For b=2,3, S_b/b is respectively 1/2,1. For a smooth-only radix skeleton, (E) reduces to a weighted sum of 2 per frozen two and 4 per frozen three. It can be compared against the entropy credit ledger without equating the two. At larger q, the same calculation works when all w_i≤H, with the factor 2 replaced by q before simplification.

## 6. Audit and independent computation

Executed `contextual_carry_audit.py` using exact complexity recurrence through 10,000 and exact ordered expression counts through 10. This reproduces:

- F(1..10) = 1,1,2,6,16,52,160,536,1796,6216 (forbid multiplication by 1, ordered binary trees).
- First even n with C(n)-C(n/2)≤0: 1486, minimum complexity 22 among such n in range.
- First with negative gain: 2998, minimum complexity 24; none with gain≤-2 through 10,000.
- Gain-one even values of cost at most 12: 2,46. C(2188),C(1094),C(547)=22,22,20.
- Standard maximum values M(12)=81, M(23)=4374, M(25)=8748 are below 10,000, so the finite cost-threshold conclusions in the unified note follow globally for these particular small budgets. This does not prove anything about arbitrary doubling gains.
- Checked 11,440 positive three-piece compositions across radix paths of length ≤3 with radices 2,3,4; all satisfy the carry bound. The proof above, not this finite check, establishes its general validity.

Exact complementary maxima, least-significant radix first:

| Path | W | Old raw bound | Exact digit P | Exact path-J maximum |
|---|---:|---:|---:|---:|
| 3,3,3,3 | 81 | 9 | 9 | 9 |
| 2,3,2,3 | 36 | 7 | 7 | 7 |
| 5,3,3 | 45 | 9 | 9 | 9 |
| 11 | 11 | 11 | 10 | 10 |
| 13,3 | 39 | 15 | 13 | 13 |
| 3,13 | 39 | 15 | 14 | 14 |
| 2,17 | 34 | 18 | 15 | 15 |
| 17,2 | 34 | 18 | 14 | 14 |

The examples show why order and true digit price matter for nonsmooth factors. Equality between the digit and exact contextual maxima in this small table is NOT asserted universally.

Audit conclusions: the reviewed contextual rigidity and complementary-half inequalities are sound with explicit zero simplifications, frozen-cost accounting and least-counterexample hypotheses. Their prior linear radix bound is valid but unnecessarily coarse for large factors; use Theorem 2.1 or the actual path-J DP. The older complementary identity cannot simply be reused for q>2 without tracking the number of pieces and carries; Theorems 3.1 and 4.1 supply the missing argument. Scalar entropy or signed-spectrum identities elsewhere in the archive are not automatically proof of a cost-saving legal edit. No direct contradiction to a reviewed theorem was established in this targeted pass. The long raw transcripts, large certificates, and complete proofs in other topical notes were not exhaustively audited.

## 7. Research priority

1. Integrate the cheap-pivot test, exact path digit prices, and multiway allocation costs into the existing affine frontier search. Optimize over skeleton choices as well as leaf order; all inequalities must use the same frozen-cost accounting.
2. Couple (E) to the entropy identity by dynamic programming over choices of frozen sibling, keeping the actual mean digit complexity and not replacing it by an unjustified constant times log. A candidate contradiction would arise from a legal cut for which the weighted capacity falls below the required m+2e-2-2m/N.
3. Test on explicit candidate trees and optimal non-counterexample controls. Compare q=2 and q=4; for mixed candidates include q=3. A proof that one such cut always exists is still missing, and a failed search is not evidence that a counterexample exists.
4. Independently replay the archived large certificate claims and perform a separate literature-priority audit before describing any of these results as publishably novel.

Status: self-contained elementary lemmas and independently reproduced small-range arithmetic; conditional counterexample exclusion criteria only. Existing files are preserved. No claim of a proof of C(2^k)=2k or C(2^a3^b)=2a+3b.

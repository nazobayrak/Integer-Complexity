# A genuine hole in arithmetic precision monoids
Recursive Arithmetic Geometry | Continuation of prime_fractional_compatibility.md

## 1. Main theorem
Put P={5,7,11,31,103,443}, M=544582115=prod P, and x=(1,1,1,1,1,1). The minimum complexity of a positive multiple of M is m(M)=62, and C(M)=62. The six pair constructions below yield a formula for M² with 122 leaves, each designated prime having uniform robustness exactly 2. Consequently, for the universal weighted precision problem,

    M_Z(x)=G_P(x)=R_P(x)=62,
    M_R(x)<=61,
    M_Z(2x)<=122, G_P(2x)<=122, R_P(2x)<=122.

Here G_P is uniform unit-weight inverse precision (endpoint free), R_P is fully robust unit-weight exact-endpoint complexity, M_Z and M_R minimize total leaf weight over nonnegative integer and real weights, respectively. Thus M_Z(x)>ceil(M_R(x)), not merely a rounding discrepancy. The real optimum is not determined exactly. This result resolves the existence question for nonnormal inverse-precision monoids negatively (normality is false in general). It also proves nonnormality of the fully robust exact-endpoint epigraph, and nonsaturation of the ordinary exact-endpoint budget semigroup, even without any weighted conditions. No ordinary power conjecture for 2 or for 2,3 is resolved.

## 2. Construction: two disjoint fractional triangles
Numbers in formulas are positive arithmetic abbreviations; a plain integer j is represented by j literal ones, powers are products of the designated flat atoms. The following are supplied costs, not assertions of separate optimality:

| Pair | Value | Formula | Cost |
|---|---:|---|---:|
| 5,11 | 55 | 1+2*3^3 | 12 |
| 5,443 | 2215 | 1+3^3*(1+3^4) | 23 |
| 11,443 | 4873 | 1+4*3*(1+5*3^4) | 26 |
| 7,31 | 217 | 1+2^3*3^3 | 16 |
| 7,103 | 721 | 1+2^4*3^2*5 | 20 |
| 31,103 | 3193 | 1+2^3*3*(1+2*3)*(1+2*3^2) | 25 |

Each triangle costs 61 leaves in total. Their product has value M² and 122 leaves. At uniform weight 1/2, a pair block contributes at least 1/2 full precision at each of its two primes: the empty incidence has p-valuation 1, and any nonempty incidence has weight at least 1/2. At all other designated primes precision is zero. Product additivity gives precision at least x, expenditure 61. At uniform unit weights the pair block has precision exactly 1 at each of its primes, since it is squarefree. Their product has full precision 2x. An integral 62-leaf construction for M is 2215*11*217*103, using supplied costs 23+8+16+15. Take 11=2+3² and 103=1+2*3*(1+4*4). It is fully robust because the endpoint is squarefree.

## 3. Exact minimum-multiple exclusion
The maximum E(k) of the value of a k-leaf expression is computed exactly from E(1)=1 and E(k)=max over a+b=k of E(a)+E(b), E(a)*E(b). It also bounds expressions with at most k leaves, since E is increasing. E(61)=4649045868. There are exactly eight positive multiples of M in that range.

Let F(n,k) be the existence of a formula of value n with at most k leaves. Reject immediately if n>E(k) or k<1. For n<=1500 compute C(n) exactly by all additive splits and proper factor pairs, and test C(n)<=k. For larger n, test the two possible reduced root types:
- Product: every proper factor pair d,n/d and every budget split s,k-s such that E(s)>=d and E(k-s)>=n/d.
- Sum: every 1<=s<=floor(k/2), t=k-s, and every integer a in [max(1,n-E(t)),min(E(s),n-1)]; recursively test F(a,s) and F(n-a,t).
The ordering of the additive children is by allocated budget, NOT by value. A feasible formula can have its unused budget allocated to either child; commutativity permits the smaller allocation to appear first. The product search covers all factor pairs and all possible allocations. Multiplication by one can be removed from any optimal formula. These recurrences are exhaustive and terminate (both children have smaller numerical values). No monotonicity of C(n) in n is used. Memoization does not affect completeness.

Two executable implementations independently exclude all eight multiples: Python uses base DP through 1500 and caches (n,k) states; C++ uses base DP through 5000, stores the largest failed budget at each n, and tests additive roots before products. Python visited 7013 distinct states; C++ reported 73584 recursive calls and 2808 negative memo entries. Both use integer arithmetic only. The explicit 62-leaf construction above proves m(M)=C(M)=62. The initial unrestricted high-value enumeration attempt timed out; it is not used as evidence. A preliminary scan of 350 pairs of overlapping triangles in a previously computed candidate list found no hole using this minimum-multiple test; this is neither exhaustive over prime systems nor a proof that six is minimal.

## 4. Transfer to arbitrary integer leaf weights (symbolic)
General unit-demand lemma: for any finite nonempty P and squarefree M=prod P, M_Z(1_P)=G_P(1_P)=m(M). Any formula for a multiple of M, at unit weights, has every designated precision >=1 (all nonempty observations cost >=1, and the empty observation has valuation >=1). Thus the upper bound is achieved by a minimum-cost multiple. For the lower bound with integer weights, condition on all zero-weight leaves. Exact zero-cost conditional localization gives every nonempty fiber a cardinality divisible by M. A fiber has a positive formula using at most the number of positively weighted leaves (fixed mandatory unit factors can be removed). Because M>1, it is not an empty product. Consequently m(M)<=number of positive-weight leaves<=total expenditure. This proves equality. For the uniform unit-weight case the same lower bound follows directly from divisibility.

More generally, for an integral vector x, full precision at least x implies m(prod p^x_p)<=M_Z(x) by the same conditional proof. If rational nonnegative multiplicities of arithmetic blocks supply x at integer total cost K, and m(prod p^x_p)>K, then the denominator-cleared block allocation supplies a multiple of (x,K) in the integral precision epigraph, but (x,K) itself is absent. This is a sufficient general hole certificate. When using exact-endpoint blocks the allocations must produce exactly the demanded exponent vector, not merely dominate it; the present example does.

## 5. Explicit normalization obstruction
For the epigraph S={(a,L): G_P(a)<=L}, let h=(1_P,61). Then h not in S, 2h in S. The group completion contains h: canonical prime witnesses yield generators with exponent coordinate e_p and some budget, and slack (0,1) is present. The same group-completion argument works for fully robust exact endpoints and ordinary exact endpoints. Thus the monomial U=(prod_{p in P} X_p)t^61 is in the fraction field of each corresponding semigroup algebra, satisfies the monic equation Z²-U²=0 with U² in the algebra, but is not in the algebra. These rings are not integrally closed. The inverse and fully robust semigroups are affine by the project's earlier finite-catalogue theorem; no finite generation is inferred for the ordinary or arbitrary-integer-weight versions. The counterexample transfers to every larger prime support by zero-padding the demand coordinates (and unchanged numerical endpoint where applicable). The subsequent [exact matching classification](six-prime-matching-normalization.md#5-complete-classification-of-the-rounding-gap-and-holes) gives G_P(kx)=R_P(kx)=61k+[k odd]. Ordinary and arbitrary-weight optima beyond the stated witness are not classified here.

## 6. Reproduction
Run python precision_hole_check.py and compile g++ -O3 precision_hole_independent.cpp -o check; run ./check 544582115 61. See precision_hole_replay.log. The proof uses the project's conditional localization and product precision laws and the stated exhaustive integer-complexity recurrence. No Lean verification, exhaustive priority review, minimal support proof, or six-prime body classification is asserted. Later [six-prime matching and normalization](six-prime-matching-normalization.md) proves the exact uniform homogeneous slope 61 and describes all uniform holes. The arbitrary-real-weight optimum M_R and smaller-support hole question are separate and remain unresolved here.

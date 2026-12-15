# Structural Integer Complexity XII — Inverse precision, duality and affine semigroups

Research continuation. This note develops the robust valuation model from the earlier project notes. It does not establish ordinary smooth-power complexity conjectures or publication priority. Standard LP duality, rational polytope counting, and graded Hilbert-series theory are used as established mathematics.

## 1. Three different optimization problems

Let P be a nonempty finite prime set of size d, x a nonnegative integral exponent vector, n(x)=prod p^x_p. For a positive expression tree T let L(T) be its leaf count and r_p(T) the minimum p-adic valuation of its multilinear leaf polynomial on the grid 1+p t (t nonnegative integral). The prior recurrence gives r_p<=v_p(V(T)), r_p additive on products, and on A+B: r_p=0 if p does not divide the sum; r_p=1 if p divides the sum but neither child; r_p=min(r_p(A),r_p(B)) otherwise. The second case is a birth and the third inheritance. Define:

- D_P(x)=min C(n) over positive multiples n of n(x).
- G_P(x)=min L(T) over expressions with r_P(T)>=x coordinatewise.
- R_P(x)=min L(T) over expressions with V(T)=n(x) and r_P(T)=x.

Use cost zero for the formal empty product at x=0, not for an actual literal one. Clearly D<=G<=R. Each is subadditive, and D,G are coordinatewise nondecreasing. The endpoint of a G-optimum is not constrained to be smooth.

For a prime p, m(p)=min_{j>=1} C(jp). This is finite and computable: enumerate multiples <= floor(3^(C(p)/3)), or use the exact integer-break maximum at cost C(p). A minimum-cost multiple has an additive-root optimum, neither child divisible by p (otherwise a proper subtree is a cheaper multiple); a product root would likewise have a cheaper multiple as a child. Its r_p is one. Induction on trees proves L>=m(p)r_p: for a birth use the definition of m; at an inherited sum use either child; at a product use additivity. Thus W_{p}=[0,m(p)] (correcting the earlier possible identification with C(p)). In particular G_{p}(a)=a m(p), by concatenating minimal witnesses.

## 2. Finite inverse-precision catalogue (proved)

Set M=sum_{p in P} m(p). The stronger [born-subset catalogue theorem, §1](prime-hypergraph-transfer.md#1-unconditional-finite-catalogue-improvement) proves that each additive-root block B in a reduced G-optimal formula satisfies L(B)<=2m(J)<=2M, where J is its nonempty set of born primes and m(J) is the minimum cost of a positive multiple of their product. It also bounds each child by m(J). The original singleton-replacement proof is [preserved in Git](https://github.com/nazobayrak/Integer-Complexity/blob/84d31fbd2cde78dff059afcb2b79786c549ed7e3/arithmetic-trees/inverse-precision-duality.md). This replacement works only for a free endpoint, not ordinary exact-endpoint complexity.

Enumerate all additive-root trees up to 2M leaves (or use the exact state recurrence on value and robust vector). Record robustness columns a_j and costs l_j; discard zero columns and dominated states. Then for integral x>=0,

    G_P(x)=min {l.z : Az>=x, z in N_0^k}.

Every such combination constructs the required precision; conversely optimality and the local block bound give such a combination. This also tightens the earlier universal-polytope finite certification bound by using m rather than C.

## 3. Exact duality and periodic asymptotics (proved)

Let g_P(x) be the same covering LP with z>=0 real. Its dual is

    g_P(x)=max {w.x : w>=0, A^T w<=l}.

The dual region is exactly W_P, the universal weights w>=0 with w.r(T)<=L(T) for all trees. One inclusion follows by testing catalogue blocks. The reverse follows because for every T a catalogue allocation of cost G_P(r(T))<=L(T) covers r(T); any such weight bounds the allocation's cost below by w.r(T).

An optimal basic feasible solution uses at most d nonzero block variables. Rounding these upward keeps Az>=x and adds at most 2dM to cost. Hence

    0<=G_P(x)-g_P(x)<=2dM
    lim_{k->infty} G_P(kx)/k=g_P(x)=max_{w in W_P} w.x.

A rational optimal fractional allocation at integral x has a common denominator D. Thus G_P(Dx)=Dg_P(x). The error G_P(kx)-kg_P(x) decreases weakly along steps of D, is bounded below, and changes by integers along each residue class. It is eventually constant on each residue class, proving eventual periodicity. This is a direct specialization of standard fixed-matrix parametric integer-programming phenomena, not a novelty claim about LP or IP.

## 4. Precision monoid and saturation (proved)

S_P={(x,L) integral nonnegative : G_P(x)<=L} is a finitely generated affine monoid. Generators are (0,1) and (u,l_j) for every integral 0<=u<=a_j. Indeed distribute requested exponents among the used blocks coordinatewise; use (0,1) for unused budget. The group completion is the full lattice because (e_i,C(p_i)) is attainable and (0,1) is a generator.

Its saturation in the lattice consists exactly of nonnegative integral pairs satisfying L>=g_P(x). One direction uses universal weight inequalities on a multiple of the pair. The other clears denominators of a rational optimum for the LP and uses the cost allowance. In particular S_P is normal iff G_P(x)=ceil(g_P(x)) for every integral x. All holes are removed by adding at most 2dM to the budget. The saturated monoid has the rational polyhedral cone determined by the universal weight inequalities and nonnegativity.

Let K_P={x>=0:g_P(x)<=1}. It is a bounded full-dimensional rational polytope (each individual prime weight is positive and all canonical prime constructions are feasible). For the cumulative precision count N_P(L)=#{x integral:G_P(x)<=L}, rounding bounds it between the lattice counts of (L-2dM)K_P and L K_P, for L>=2dM. Ehrhart theory or the elementary boundary estimate gives N_P(L)=vol(K_P)L^d+O_P(L^(d-1)). The semigroup algebra K[S_P] graded by the budget coordinate is finitely generated with positive generator degrees, and its Hilbert function equals N_P(L). Standard Hilbert-Serre theory yields a rational series with denominator a product of (1-z^j), hence eventual quasipolynomiality. The count is of *precision profiles*, not numerical endpoints or formula trees.

## 5. Exact example P={2,23}

The prior finite facet computation was rerun in this round, enumerating 8193 minimum-cost (value,r2,r23) states through 26 leaves. Its polytope is 0<=w2<=2, 0<=w23<=11, w2+w23<=12. The 12-leaf block 46=1+5*3^2 has robustness (1,1). The support function on the nonnegative cone is max(2a+10b,a+11b)=2a+11b-min(a,b). Products of the block 46 and the remaining single-prime blocks attain it, and have exactly the prescribed smooth endpoint. Thus G=R=g=2a+11b-min(a,b) on integral demands. Normality holds in this example. D may be smaller, not established here.

The unit precision body has vertices (0,0),(1/2,0),(1/12,1/12),(0,1/11), with area 13/528. The exact-cost series follows by partitioning into a>=b and b>a:

    sum_{a,b>=0} z^{G(a,b)} = (1-z^13)/[(1-z^12)(1-z^2)(1-z^11)].

Multiplying by 1/(1-z) gives the cumulative-count generating function. Therefore N(L)=(13/528)L^2+O(L). A direct finite catalogue DP rechecked every precision demand through budget 60: counts for L=12,24,36,48,60 were 9,24,46,75,111. The finite checks corroborate the exact proof, not its substitute.

## 6. Two strict separations (proved)

For every prime p, fully robust singleton complexity is exactly R_{p}(a)=a C(p), even if C(p) is not a universally admissible robustness weight. In a flattened fully robust optimum for p^a, each factor is itself fully robust and a pure p-power. An additive-root block of value p^b with b>=2 must inherit p, not give birth to it (a birth has robustness one). Both children are divisible by p^b, so its cost is >=2b*3 log_3 p>b C(p), using the elementary binary construction bound C(p)<2*3 log_3 p. Replacing the block by b prime constructions contradicts optimality. Blocks with b=1 cost at least C(p). This proves the formula.

Hence for every prime p and exponent a, G_{p}(a)=a m(p) and R_{p}(a)=a C(p). The difference is EXACTLY linear: a(C(p)-m(p)). Recomputed ordinary complexities by all additive splits and proper factors through 10000: C(1499)=25, C(2998)=24, C(4497)=27, C(5996)=26, C(37)=11. The largest integer constructible with 23 ones is 4374, so a cheaper multiple of 1499 could only be 1499 or 2998; both exceed cost 23. Therefore m(1499)=24, and G(a)=24a whereas R(a)=25a. The witness is 2998=1+81*37, cost 1+12+11=24. This difference arises from relaxing the endpoint, not hiding required p-adic robustness.

The other strict separation occurs for p=5. The logarithmic bound gives m(5)>=ceil(3 log_3 5)=5=C(5). So G_{5}(a)=R_{5}(a)=5a. But 5^6=1+8*9*(1+8*27) has a 29-leaf construction. Repeating it gives D_{5}(6k)<=29k<30k=G_{5}(6k). Ordinary divisibility can be cheaper than robust divisibility by an unbounded amount. Thus neither relaxation in D<=G<=R is vacuous.

## 7. Literature and limitations

Background: Altman, Integer complexity: the integer defect (Moscow Journal of Combinatorics and Number Theory, 2019), https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-s.pdf ; fixed divisors survey, https://www.numdam.org/item/CML_2019__11_1_29_0/ ; Eisenbrand and Shmonin, Parametric Integer Programming in Fixed Dimension (2008), https://doi.org/10.1287/moor.1080.0320 ; Shen, Parametrizing an Integer Linear Program by an Integer, https://arxiv.org/abs/1510.01343. Targeted literature search found standard ingredients, not a matching expression-tree inverse-precision catalogue or exact duality statement; this is not an exhaustive novelty audit. Prior archive sources: joint-prime robustness and finite-core audit (1HLdfOkXqZF-yLegEPY4mhK2-y7675t1h), prime robustness polytope (1JAYjXcqgl0EpR2IAZE7f3aL7ZWwqsOKd), robustness facets and fully robust complexity (1Xxan4DsYQtQHd9zDQiXsNVmIDnDB4pam). Existing archive is preserved. The exact finite state computation and all-splits ordinary recurrence are replayed for the specific examples above, not all historical certificates.

The subsequent [six-prime hole example](precision-nonnormality.md) disproves universal normality of S_P, and [the matching normalization theorem](six-prime-matching-normalization.md) determines all holes and the exact uniform G=R slope in that example. General normality and conditions for agreement of exact-endpoint and inverse-precision homogeneous costs on a face remain open; study D_P and its gap from G_P (the unbounded hidden-valuation obstacle); investigate whether a useful finite catalogue exists when endpoint cofactors are restricted to a fixed small set. Ordinary complexity is NOT recovered by the inverse-precision duality alone.

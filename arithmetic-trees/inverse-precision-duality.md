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

Set M=sum_{p in P} m(p). By the [born-subset catalogue theorem, §1](prime-hypergraph-transfer.md#1-unconditional-finite-catalogue-improvement), every additive-root block in a reduced G-optimum costs <=2m(J)<=2M, with each child costing <=m(J), where J is its nonempty born-prime set. This uses the free endpoint.

Enumerate all additive-root trees up to 2M leaves (or use the exact state recurrence on value and robust vector). Record robustness columns a_j and costs l_j; discard zero columns and dominated states. Then for integral x>=0,

    G_P(x)=min {l.z : Az>=x, z in N_0^k}.

Every such combination constructs the required precision; conversely optimality and the local block bound give such a combination. This also tightens the earlier universal-polytope finite certification bound by using m rather than C.

## 3. Exact duality and periodic asymptotics (proved)

**Common finite-menu theorem (covering and equality).** Let A have nonnegative integral nonzero columns a_j, positive real costs l_j, and include every unit vector with some cost c_i. Define J(x) by minimizing l.z over nonnegative integral z, subject to Az>=x (covering) or Az=x (exact allocation); j(x) is the real relaxation. Both have dual A^T w<=l, maximizing w.x; covering requires w>=0, equality permits signed w.

Rounding an optimal basic solution up in covering uses at most d columns and adds at most d max l_j. In equality, round down and fill the nonnegative integral remainder with unit vectors, adding at most sum_j c.a_j. Thus 0<=J-j<=K uniformly for the respective bound K. For integral x clear denominators D of a rational LP optimum; J(Dx)=Dj(x). Subadditivity gives e(k+D)<=e(k) for e(k)=J(kx)-kj(x). With an optimal dual w at x, the error of an integer optimizer z at kx is sum_j (l_j-w.a_j)z_j + w.(Az-kx), the last term zero in equality. All summands are nonnegative; each positive-price integer coordinate (including covering slack) is bounded by K divided by its price. Thus errors take finitely many values even for real costs, and stabilize on each residue class. In particular lim J(kx)/k=j(x). The epigraph monoid in §4 additionally requires integral costs.

For G_P the catalogue in §2 gives covering with max l_j<=2M, and g_P(x)=max_{w in W_P}w.x: universal weights pass every column test; conversely catalogue allocations of cost G_P(r(T))<=L(T) cover r(T). Hence K=2dM. For R_P the [exact-endpoint catalogue](robustness-facets-and-fully-robust-complexity.md#4-fully-robust-smooth-complexity-finite-integer-program-without-a-slack-bound) uses equality; its signed dual is not identified with W_P.

**Exact transfer criterion.** G_P=R_P on the entire integral orthant iff R_P(u)<=l_j for every inverse-precision catalogue column and every integral 0<=u<=a_j. Necessity uses G_P(u)<=l_j. For sufficiency distribute the requested coordinates among the copies in a covering optimum and replace each by its exact fully robust u-realization; use the formal empty product for u=0. This is a finite test even without squarefree transfer. Testing only u=a_j is insufficient as a proof unless surplus can be removed at no added cost.

## 4. Precision monoid and saturation (proved)

For either finite menu above, S={(x,L) integral nonnegative : J(x)<=L} is generated by (0,1) and (u,l_j), with 0<=u<=a_j integral in covering, or u=a_j in equality. For covering distribute demand among copies; equality is immediate. Unit columns and budget slack give the full lattice as group completion. Its saturation consists exactly of integral nonnegative pairs L>=j(x): one direction scales down a feasible integral allocation of a multiple, the other clears denominators of a rational LP optimum. Consequently normality is equivalent to J(x)=ceil(j(x)) for every integral x. Adding K (rounded up if necessary) to a saturated budget removes any hole. This common proof concerns finite-menu epigraphs, not arbitrary-weight or ordinary endpoint complexity without a finite catalogue.

For G_P use J=G_P, j=g_P, K=2dM; the saturated cone is defined by the universal weight inequalities and nonnegativity.

Let K_P={x>=0:g_P(x)<=1}. It is a bounded full-dimensional rational polytope (each individual prime weight is positive and all canonical prime constructions are feasible). For the cumulative precision count N_P(L)=#{x integral:G_P(x)<=L}, rounding bounds it between the lattice counts of (L-2dM)K_P and L K_P, for L>=2dM. Ehrhart theory or the elementary boundary estimate gives N_P(L)=vol(K_P)L^d+O_P(L^(d-1)). The semigroup algebra K[S_P] graded by the budget coordinate is finitely generated with positive generator degrees, and its Hilbert function equals N_P(L). Standard Hilbert-Serre theory yields a rational series with denominator a product of (1-z^j), hence eventual quasipolynomiality. The count is of *precision profiles*, not numerical endpoints or formula trees.

## 5. Exact example P={2,23}

The prior finite facet computation was rerun in this round, enumerating 8193 minimum-cost (value,r2,r23) states through 26 leaves. Its polytope is 0<=w2<=2, 0<=w23<=11, w2+w23<=12. The 12-leaf block 46=1+5*3^2 has robustness (1,1). The support function on the nonnegative cone is max(2a+10b,a+11b)=2a+11b-min(a,b). Products of the block 46 and the remaining single-prime blocks attain it, and have exactly the prescribed smooth endpoint. Thus G=R=g=2a+11b-min(a,b) on integral demands. Normality holds in this example. D may be smaller, not established here.

The unit precision body has vertices (0,0),(1/2,0),(1/12,1/12),(0,1/11), with area 13/528. The exact-cost series follows by partitioning into a>=b and b>a:

    sum_{a,b>=0} z^{G(a,b)} = (1-z^13)/[(1-z^12)(1-z^2)(1-z^11)].

Multiplying by 1/(1-z) gives the cumulative-count generating function. Therefore N(L)=(13/528)L^2+O(L). A direct finite catalogue DP rechecked every precision demand through budget 60: counts for L=12,24,36,48,60 were 9,24,46,75,111. The finite checks corroborate the exact proof, not its substitute.

## 6. Two strict separations (proved)

For every prime p, fully robust singleton complexity is R_p(a)=a C(p), even when C(p) is not a universal robustness weight. This is the M=1 specialization of the [singleton cofactor theorem, XIII §6](cofactor-resource-geometry.md#6-singleton-classification-and-exact-example): each one-demand factor must have cofactor one.

Hence for every prime p and exponent a, G_{p}(a)=a m(p) and R_{p}(a)=a C(p). The difference is EXACTLY linear: a(C(p)-m(p)). Recomputed ordinary complexities by all additive splits and proper factors through 10000: C(1499)=25, C(2998)=24, C(4497)=27, C(5996)=26, C(37)=11. The largest integer constructible with 23 ones is 4374, so a cheaper multiple of 1499 could only be 1499 or 2998; both exceed cost 23. Therefore m(1499)=24, and G(a)=24a whereas R(a)=25a. The witness is 2998=1+81*37, cost 1+12+11=24. This difference arises from relaxing the endpoint, not hiding required p-adic robustness.

The other strict separation occurs for p=5. The logarithmic bound gives m(5)>=ceil(3 log_3 5)=5=C(5). So G_{5}(a)=R_{5}(a)=5a. But 5^6=1+8*9*(1+8*27) has a 29-leaf construction. Repeating it gives D_{5}(6k)<=29k<30k=G_{5}(6k). Ordinary divisibility can be cheaper than robust divisibility by an unbounded amount. Thus neither relaxation in D<=G<=R is vacuous.

## 7. Literature and limitations

Background: Altman, Integer complexity: the integer defect (Moscow Journal of Combinatorics and Number Theory, 2019), https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-s.pdf ; fixed divisors survey, https://www.numdam.org/item/CML_2019__11_1_29_0/ ; Eisenbrand and Shmonin, Parametric Integer Programming in Fixed Dimension (2008), https://doi.org/10.1287/moor.1080.0320 ; Shen, Parametrizing an Integer Linear Program by an Integer, https://arxiv.org/abs/1510.01343. Targeted literature search found standard ingredients, not a matching expression-tree inverse-precision catalogue or exact duality statement; this is not an exhaustive novelty audit. Prior archive sources: joint-prime robustness and finite-core audit (1HLdfOkXqZF-yLegEPY4mhK2-y7675t1h), prime robustness polytope (1JAYjXcqgl0EpR2IAZE7f3aL7ZWwqsOKd), robustness facets and fully robust complexity (1Xxan4DsYQtQHd9zDQiXsNVmIDnDB4pam). Existing archive is preserved. The exact finite state computation and all-splits ordinary recurrence are replayed for the specific examples above, not all historical certificates.

The subsequent [six-prime hole example](precision-nonnormality.md) disproves universal normality of S_P, and [the matching normalization theorem](six-prime-matching-normalization.md) determines all holes and the exact uniform G=R slope in that example. General normality and conditions for agreement of exact-endpoint and inverse-precision homogeneous costs on a face remain open; study D_P and its gap from G_P (the unbounded hidden-valuation obstacle); investigate whether a useful finite catalogue exists when endpoint cofactors are restricted to a fixed small set. Ordinary complexity is NOT recovered by the inverse-precision duality alone.

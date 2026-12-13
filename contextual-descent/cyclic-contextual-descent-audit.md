# Cyclic contextual descent, radix capacity, and targeted audit

**Status.** Proved structural inequalities and independently replayed small computations. No new certified exponent range, no proof of the unrestricted conjecture, and no claim of literature priority. This is an additive update; the historical files are left intact.

## 1. Source audit and scope

Inspected the Drive project inventory and read `START HERE.txt`, the opening portion of `Research guide.md`, `unified-descent-and-contextual-complexity.md` (full text), `Divisor-DAG-research-summary-2026-12-12.md` (full text), and selected sections of `affine-cut-width-and-ternary-precision.md`, `General-tree-geometry-and-carrying.md`, and `spectral-sequences-and-counterexample-duality.md`. Also inspected the scope and theorem map of the multifactor, frontier/cyclotomic, thermodynamic, incidence/matroid, and recursive spectral notes. This was a targeted audit, not an exhaustive proof-by-proof review of the research dump, all papers, or every script and archive.

The recorded project frontier remains pure equality through exponent 134, mixed equality through binary exponent 77 for every ternary exponent (nonunit endpoints), savings at most two at pure exponents 135–139 and at most three at 140. The divisor-DAG note records the conditional exclusion of exterior 9 at exponent 140 and lower bounds 279 for exteriors 15 and 21. Those large certificates were not replayed here; do not upgrade any of them to a fresh independent result or claim exponent 140 is settled.

### Targeted checks

- The ordered reduced-expression recurrence in the guide gives counts 1, 1, 2, 6, 16, 52, 160, 536, 1796, 6216 for n=1,...,10. Fresh direct calculation agrees.
- The affine skeleton insertion construction, subset rigidity, zero-sum obstruction, and two complementary repair inequalities in Unified Descent §§6–7 are sound under their stated hypotheses. They use separate edited trees, each reusing its own frozen skeleton; they do not constitute simultaneous sharing of a formula's leaves.
- Independently recomputed C(n) through 10000 using the exact all-splits recurrence. Confirmed the first even n with division gain g(n)=C(n)-C(n/2) ≤0 is 1486, and with g≤−1 is 2998; minimum complexities in those classes within the range are respectively 22 and 24. No g≤−2 occurs through 10000. The maximum value with 25 leaves is 8748, so the latter class requires at least 26 leaves globally. Likewise the maximum values with 21 and 23 leaves are below 10000, establishing the stated global minimum costs 22 and 24. The gain-one even values at cost ≤12 are precisely 2 and 46 (maximum value at cost 12 is 81). Confirmed C(41)=12 and (C(2188),C(1094),C(547))=(22,22,20).
- Reproducibility gap: the Unified Descent note names `verify_contextual_complexity.py`, but this exact filename was not present in the direct listing of the Drive research-notes folder (the verification log was present). It may exist in a separate archive. The new `contextual_audit.cpp` independently reproduces the finite division-gain calculations and computes radix price tables.
- The prior two-repair bound by the sum of radix sizes minus one is valid, but potentially extremely loose on large nonsmooth multipliers. The lemmas below improve it and extend it to multiple simultaneous target classes and a cut-selection recursion.

## 2. Framework (inherited)

Let C(n) be integer complexity with separate occurrences paid separately, C(1)=1, and C0(0)=0, C0(n)=C(n) for n>0. Let N=2^k be a hypothetical first failing power, with an optimal formula T of cost L=2k-e, e≥1. For 1≤h<k, let q=2^h and H=N/q, so C(H)=2(k-h).

A complete affine leaf cut chooses both children at sums and one child at products, freezing the other. It consists of m active literal leaves, with positive integer carrier weights w_i (products of frozen sibling values), summing to N. The frozen cost is F=L−m. Let W be the set of weights of all active nodes (including the root), and define the inherited contextual cost

$$J(x)=\min\left\{\sum_{w\in W}C_0(a_w): a_w\in\mathbb Z_{\ge0},\ \sum_{w\in W}wa_w=x\right\}.$$

Every assignment of inserted values lifts to a formula of cost at most F+J(x) for x>0; zero branches and multiplicative units simplify. In particular J(w_i)=1, J(N)=m, and for any positive anchor H of known complexity,

$$J(H)\ge C(H)-F.$$

For the first dyadic failure this is J(H)≥m+e−2h. All new inequalities below apply to arbitrary legal affine cuts; the anchor inequality supplies the counterexample specialization. No assertion is made that an arbitrary weight list comes from an optimal tree.

## 3. Lemma A: exact greedy mixed-radix complementary capacity

For an active leaf of weight W=∏_{j=1}^t b_j, order the nonunit frozen multiplier values from the leaf toward the root, so b_1 is the most significant radix and b_t the least significant. The available weights include every suffix product of this list. For 0≤d<W, expand d=Σ a_j ∏_{r>j}b_r, 0≤a_j<b_j, and define the constructive digit cost D_b(d)=Σ C0(a_j). Thus J(d)≤D_b(d). Put

$$A(b)=\max_{0\le a<b}[C_0(a)+C_0(b-1-a)],\qquad B(b)=\max_{1\le a<b}[C_0(a)+C_0(b-a)].$$

**Theorem A.** If W>1, the exact maximum of the *greedy digit construction* joint cost over complementary positive residuals is

$$\max_{0<d<W}[D_b(d)+D_b(W-d)] = \max_{1\le j\le t}\left[B(b_j)+\sum_{i<j}A(b_i)\right]=:K(b).$$

Proof: let j be the least significant nonzero digit of d. In W−d the digits below j are zero, its j-th digit is b_j−a_j, and every higher digit is b_i−1−a_i. Once j is fixed, higher digits and the nonzero digit are freely selectable. Maximizing each independently gives the expression. Conversely each maximizing digit tuple is a valid d, proving equality. This is an exact cost of the specified greedy construction, not necessarily the maximum of J(d)+J(W−d), which can be smaller.

Since C0(a+1)≤C0(a)+1, B(b)≤A(b)+1. Therefore K(b)≤1+Σ A(b_i)≤1+Σ(b_i−1), recovering the old bound. Also A(b)≤6 log₂ b by the elementary binary upper bound, so the new capacity grows logarithmically in each radix, not linearly. A frozen product subtree can be flattened into its factors when establishing an equivalent path of available insertion positions, without copying the factors. If such a refinement is used, the resulting expanded skeleton must be explicitly justified (or constructed by reassociating the frozen product).

**Counterexample corollary.** For a strict half crossing S<H<S+W with H=N/2 and S a subset sum not containing the pivot leaf, the two inherited complementary constructions yield

$$m+2e-3\le J(H-S)+J(W-H+S)\le K(b).$$

Hence m+2e−3≤K(b), strengthening the old m+2e−4≤Σ(b_i−1). For example, if a crossing pivot has only one frozen multiplier 107 then K=25, not the previous upper bound 107 on joint repair cost. If m+2e−3>25 that crossing excludes the hypothetical tree. This example is a conditional screening criterion, not a claim that such a pivot is present at a surviving exponent.

| radix b | A(b) | B(b) | previous single-radix joint bound |
|---:|---:|---:|---:|
|2|1|2|2|
|3|2|3|3|
|5|4|5|5|
|13|11|11|13|
|107|27|25|107|
|729|38|39|729|
|1486|44|45|1486|

The table uses freshly computed exact small integer complexities.

## 4. Lemma B: multiway partition obstruction

Partition each carrier weight w_i into r_i≥1 positive integer pieces d_{ij} with sum w_i. Distribute all pieces among q groups, each summing to H. This is an integer transportation problem, with no assumption of equal cardinalities. Let r_i=1 mean an intact leaf, costing one in its assigned group. For split leaves use either J(d_{ij}) or their individual path insertion cost; denote the chosen constructive upper bound by R_i(d), with R_i(w_i)=1 and R_i(0)=0.

**Theorem B.** For every such partition,

$$q[C(H)-F]\le\sum_i\sum_{j=1}^{r_i} R_i(d_{ij}).$$

For a first dyadic failure the left side is q(m+e−2h). In particular

$$(q-1)m+q(e-2h)\le\sum_{i:r_i>1}\left[\sum_j R_i(d_{ij})-1\right].$$

Proof: for each group, retain its intact leaves and insert every partial piece into its original weight's context path, with all other cut leaves deleted. The insertion contributions sum linearly; coincident insertion sites may be combined by addition. Each group separately makes H with at most F plus its assigned piece cost. Sum the q lower bounds. No frozen subtree is duplicated within any one of the q constructions. Different constructions are charged independently. For q=2 and one strict crossing this recovers the complementary repair lemma; for no split it yields q(m+e−2h)≤m, an exact obstruction to sufficiently large equal-weight partitions.

**A radix-only multiway upper bound.** For a split weight W=∏b_i into r≥2 positive pieces d_j, each <W, use greedy digits. If c_i is the carry out of column i toward the more significant column, then c_1=1, c_{t+1}=0 and 0≤c_i≤r−1. The digit sum in column i is b_i c_i−c_{i+1}. Summing gives 1+Σ(b_i−1)c_i. Since C0(a)≤a,

$$\sum_{j=1}^r D_b(d_j)\le1+(r-1)\sum_i(b_i-1).$$

This extends the elementary previous bound; exact digit prices can be used in a max-plus carry DP if tighter capacity is needed. This upper bound is not a lower bound on the true contextual cost.

## 5. Lemma C: cyclic averaging eliminates the subset search

Arrange the m leaves as adjacent intervals of lengths w_i around a circle of circumference N=qH, in any order. For an offset s∈{0,...,H−1}, partition the circle into q consecutive intervals of length H with boundaries congruent to s modulo H. Intersections give a legal partition of Theorem B; if a leaf straddles the wraparound, count each connected intersection separately. All lengths are integers. Define E_H(w_i,R_i) as the expected cost of the pieces of leaf i, under a uniform offset. Exact counting gives

$$H E_H(w,R)=\begin{cases}H-w+1+2\sum_{d=1}^{w-1}R(d),&w\le H,\\ (w-H+1)R(H)+2\sum_{d=1}^{H-1}R(d),&w>H.\end{cases}$$

Proof: for w≤H, there are H−w+1 offsets with no interior boundary; the other w−1 offsets yield pieces d,w−d for each d=1,...,w−1 exactly once. For w>H, a full length-H interval can start at any of the w−H+1 integer positions inside the leaf, each occurring at exactly one offset. Each nonzero partial length d<H occurs once at each end. Endpoints coinciding with a boundary produce no zero-length piece. Linearity of expectation requires no independence among leaves.

**Theorem C.** Every legal cut and known positive anchor H dividing N satisfy

$$q[C(H)-F]\le\sum_i E_H(w_i,R_i).$$

Indeed Theorem B holds for every offset and hence for their average. The result is independent of ordering, although a search over orders or offsets may find an even cheaper construction. An average below the anchor threshold is a certificate that at least one offset produces a contradiction; one can recover it by explicit enumeration or prefix-sum search. The formula also applies to weights greater than H, unlike the simpler corollary below.

### Closed form for bounded carriers

Assume all w_i≤H. For b≥2 put μ(b)=b⁻¹Σ_{a=0}^{b−1}C0(a). Uniform d∈{0,...,w_i−1} has uniformly distributed digits in every radix position, so Σ_{d=0}^{w_i−1}D_i(d)=w_i Σ_{b on path i}μ(b). For w_i=1 the path is empty and the sum is zero. Choosing R_i=D_i for partial pieces, the exact expectation becomes

$$\sum_i E_H =m+\frac1H\sum_i\left[2w_i\sum_{b\in\mathrm{path}(i)}\mu(b)-(w_i-1)\right].$$

Writing p_i=w_i/N and using the least failure hypothesis yields the new necessary inequality

$$\boxed{(1-1/q)m+e-2h+1-m/N\ \le\ 2\sum_i p_i\sum_{b\in\mathrm{path}(i)}\mu(b).}$$

For paths of exposed twos and threes, 2μ(2)=1 and 2μ(3)=2, so the right side is Σ p_i(t_{2,i}+2t_{3,i}). This ties the contextual descent obstruction directly to the affine-cut probability distribution used in the entropy framework. Unlike the pointwise crossing bound, this inequality averages every weight and accounts for leaves with no useful repair capacity. Neither bound dominates all configurations; use both.

## 6. Lemma D: optimize the averaged exclusion by tree recursion

Fix H and q=N/H. In the bounded-carrier setting, multiply the previous boxed inequality by q and rearrange. With c=q−1−1/H and α=2/H, define the cut score

$$V(\mathcal F)=cm-\alpha\sum_i w_i\sum_{b\in\mathrm{path}(i)}\mu(b).$$

A first failure requires V(ℱ)+q(e−2h+1)≤0 on every cut with all w_i≤H. The maximum of V over these cuts is computable recursively without listing all cuts.

At subtree X with incoming carrier multiplier u, let D_X(u) maximize the score using only path radices *within* X, with global weights u times local weights. Infeasible states have value −∞. Set D_leaf(u)=c if u≤H, otherwise −∞. At addition,

$$D_{A+B}(u)=D_A(u)+D_B(u).$$

At multiplication, write a=V(A), b=V(B). Then

$$D_{AB}(u)=\max\{D_A(ub)-\alpha uab\mu(b),\ D_B(ua)-\alpha uab\mu(a)\}.$$

If a unit multiplier is present, set μ(1)=0. Proof: at multiplication choose one active child, so the sum of all final carrier weights below that node is uab; the newly appended frozen radix charges μ(b) or μ(a) to every leaf under it. At addition scores add. The ancestor contribution to every cut within X is constant because the weights sum to uV(X); hence the recursion is exact for the specified score. The root state is D_T(1). Rational arithmetic eliminates floating-point ambiguity. This is a new cut-selection method for a supplied tree, not a polynomial-time claim: the number of distinct u states and cost of exact μ(b) may be large. Any certified upper bound on μ may replace it and still produce a sufficient exclusion if the resulting lower score exceeds the threshold.

## 7. Verification and remaining work

`verify_cyclic_contextual.py` ran independently using exact integer arithmetic and exact C(n) through 2000: 780 mixed-radix paths (lengths 1–4, radices 2–6), 5449 path/target pairs checking the cyclic expectation including w>H, and 300 randomized whole-cut grouping instances. `contextual_audit.cpp` independently computed all complexities through 10000 and the radix table. The finite tests are not a replacement for the symbolic proofs and do not certify any larger dyadic exponent.

Next priorities: (i) evaluate D_T(1) and the pointwise K bounds on actual surviving tree candidates, (ii) use refined frozen factorization and global J to lower repair costs, (iii) couple the score with the exposed ternary count and the structural division spectrum, (iv) check whether all legal least-counterexample trees violate at least one of these bounds, or produce an explicit obstruction to that approach. The exact recursive filter on a supplied tree is the actionable result; universal exclusion remains an open step. Neither earlier certificate replay nor a comprehensive novelty search was performed here.

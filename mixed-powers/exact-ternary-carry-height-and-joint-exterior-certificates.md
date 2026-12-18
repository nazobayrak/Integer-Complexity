# Exact ternary carry height and joint exterior certificates

2026-12-13 — theorem, retrospective certificate audit, and reproducible reduction

Status and scope

New proved result: an exact formula for the maximum ternary valuation of a relaxed sparse positive sum with bounded coefficients and a distinguished constant term. The graph proof is elementary, independent of any integer-complexity conjecture. The application to mixed-power certificates assumes the previously stated expansion lemma and root normalization. Audited historical CSV request tables, paper text and status notes; did not extract or replay the large certificate ZIPs. No new exponent equality, verified runtime speedup, or priority claim. Original files remain unchanged.

Latest result (Section 7): exact valuation-frontier recursion and disjoint regional core costs give a computer-assisted ceiling b≤66 for the numerically least hypothetical failure of C(2^a3^b)=2a+3b with 1≤a≤77. This supersedes the earlier 128 and 145 height ceilings, not the existing equality certificates. The q=3 full enumeration did not finish; the completed analytical/sparse-core bound replaces it. The unrestricted conjectures and k=141 remain open; no new equality exponent or independent replay of the historical archives is asserted. Replay bundle: https://drive.google.com/file/d/11mYmXc2KdCuV54_Uz9s2s67XNEK7LXKe/view. On Drive readback the 22,262-byte ZIP matched the local SHA-256 9d282bffc16afac7613dc4ab5dda5bba804a6ca398d43d502d8bc238818d3509.

## 1. Pattern in the certificates

The historical Section 6D calculation enumerates 22 rows of binary exponents a=75–77,79–86,88–95,98–100, each with 262 positive ternary heights b and exterior A=1,…,27. All 5,764 target CSV rows have correct N=2^a3^b by exact integer arithmetic and distinct (a,b). The recorded tested saving e is respectively 1,2,3,4 by group. There are 155,628 outer requests. This rectangle discards the correlation between the cost of the exterior A and the possible height b. The expansion lemma gives r≤1+2^(q−1), ρq+η log₂(max cᵢ)≤δ(N), with ρ=.99 and η=log₃(9/8). The old carry estimate is 3^b≤T(1+T)^(2^(q−1)−1).

## 2. Sharp carry-height theorem

For positive integers T,s,L with L≤T, let H(T,s,L) be the maximum v₃(S) over positive sums S=Σ cᵢ3^jᵢ with at most s terms, 1≤cᵢ≤T, jᵢ≥0, and a distinguished term of exponent zero and coefficient ≤L. Set w=s−1, h=⌊log₃(T+1)⌋, m=⌊log₃L⌋. Then

H=hw+m, if T≠3^(h+1)−2;

H=hw+m+⌊(w+1_{L≥2·3^m})/2⌋, if T=3^(h+1)−2.

Proof: exact graph reduction. If S is divisible by 3^b, retain its distinguished term and discard terms at exponents ≥b (for b=0 there is nothing to prove). At each level j<b normalize triples of nondistinguished terms: among any three coefficients, a nonempty subset of at most three has sum divisible by 3, by prefix residues modulo 3. Replace this subset by its sum divided by 3 at level j+1. Its coefficient is at most T, and term count never increases. Discard terms reaching level b. At most two additional terms remain at each level. Start with carry u equal to the distinguished coefficient. Next carry v=(u+c)/3, where c is the sum of the additional coefficients. Positivity and u≤T imply 1≤v≤T. The graph on 1,…,T has edges u→v when 0≤3v−u≤2T, of minimum term cost k=⌈(3v−u)/T⌉∈{0,1,2}. Initial state ≤L, budget w. Conversely any path realizes a positive sum divisible by 3 to the path length by adding k positive coefficients ≤T at that level. Thus maximum height equals maximum feasible path length. Zero-cost edges strictly decrease state and cannot form cycles.

Proof: generic T. Assume T≥2 and T≤3^(h+1)−3, h≥1. Put φ(u)=⌊log₃u⌋. Every edge satisfies 1≤hk+φ(u)−φ(v). For k=0, v=u/3. For k=1 and r=φ(u)=0, u+T<3^(h+1); for r≥1 use 3^r+3^h≤3^(r+h), hence v<3^(r+h). For k=2, v<3^r+2·3^h≤3^(r+2h). These imply the asserted edge inequalities. Summing gives length ≤hw+m. To attain it, start at 3^m, divide freely to 1, then repeat the cost-one cycle 1→3^(h−1)→…→1 of length h (first added coefficient 3^h−1).

Proof: exceptional T=3^(h+1)−2, h≥1. Only the k=1 edge 2→3^h can have φ(v)−φ(u)=h. Let ψ(u)=φ(u)+½·1_{leading ternary digit of u is 2}. All edges satisfy 1≤(h+½)k+ψ(u)−ψ(v): for k=0 leading digit is invariant; for k=1 the exceptional edge decreases the leading-digit correction by ½, and all other edges have φ(v)−φ(u)≤h−1; for k=2 the bound φ(v)−φ(u)≤2h−1 suffices. Summing and taking integer floors yields the second formula. Sharpness follows from the cost-two cycle 1→2·3^(h−1)→…→2→3^h→…→1 of length 2h+1. Its first and second added coefficients are 2·3^h−1 and T, respectively. For an odd leftover term use the generic cycle. If L has leading ternary digit 2, start at 2·3^m, divide freely to 2 and use the exceptional edge and h free steps before the cycles. If w=0 simply start at 3^m. For T=1 the one-state graph has a cost-two loop, so H=⌊w/2⌋. This completes the proof.

Independent regression: exact min-cost dynamic programming over graph paths, all T=1,…,40, L=1,…,T and s=1,…,15 (12,300 triples), agrees with the closed form. This is a regression check, not the proof. Sharpness concerns relaxed sums, not necessarily optimal arithmetic expressions.

## 3. Joint application to exterior and height

Write D=ηa−e for a candidate improvement of e leaves. In a minimal counterexample the root is additive, N=A+B, A≤B, by the established induction/normalization. The root expansion contains A at level zero, q retained sums, at most 1+2^(q−1) terms, and coefficient bound 2^((D−ρq)/η). If (1+2^(q−1))T<2^a, at least one term lies at exponent ≥b; otherwise the sum is strictly less than 2^a3^b. The remaining low prefix is divisible by 3^b, includes A and has at most s=2^(q−1) terms. Therefore b≤H(T,s,A), provided A≤T; when q=1, sharpen to b≤v₃(A).

Additionally δ(N)=C(A)+δ(B)−3 log₃(N/B) and δ(B)≥ρ(q−1). For the audited rows, old A≤27 and N≥2^75 imply 3 log₃(N/B)<.001, checked by N^3000<3(N−27)^3000 at N=2^a. Thus C(A)<D−ρ(q−1)+.001. The same q controls both coefficient growth and the budget of A, rather than maximizing them independently.

All certificate calculations use integers. Exclude q unless 9^(100a)>8^(100a)·3^(100e+99q). Let p be the least nonnegative integer with 9^(100(3a−p))≤8^(100(3a−p))·3^(300e+297q); set T=⌊∛(2^p)⌋, a conservative coefficient cap. Check (s+1)T<2^a for each retained pair. Compute C(A) for A≤27 by the exact additive/multiplicative dynamic recurrence. For each A maximize its height over feasible q, with the exterior-cost screen above. The old defect cap is at most 7.26, hence q≤7. Each A is only required for heights 1≤b≤H_a(A). This does not assert those remaining pairs are feasible.

## 4. Exact retrospective counts

Old rectangle: 5,764 targets × 27 exteriors = 155,628 outer requests. New joint bounds: 3,678 target pairs and 15,186 outer requests, a reduction of 90.242…%. No claim about recursive query counts or wall-clock performance. Illustrative rows (a,e; max b; total exterior-height pairs): (75,1;186;912), (77,1;217;1,014), (84,2;186;912), (95,3;217;1,005), (100,4;150;538). At a=100,e=4, allowable height ceilings are A=1:150, 2:150, 3:113, 4:67, 5:28, 6:28, 9:2; all remaining A≤27 have zero positive height. The large-height obstruction concentrates at tiny exteriors. Reproduction script computes the complete row-specific bounds and exact arithmetic graph regression (provided alongside the chat).

## 5. Generalization and next frontier

For any integer radix p≥2 the same normalization of p terms by prefix residues yields at most p−1 nondistinguished coefficients per level and a graph with edges 0≤pv−u≤(p−1)T and term cost ⌈(pv−u)/T⌉. The valuation here is divisibility height by p, even for composite p. Thus this relaxation is an exact finite weighted graph problem in every radix. The ternary potential gives a closed form with a genuine exceptional cycle at T=3^(h+1)−2. A further research direction is to attach expression-resource labels to carries, reducing the gap between relaxed coefficient realizability and actual low-defect trees. No general complexity lower bound is claimed from graph height alone.

Current frontier: the newer status note reports pure equality through 140 and the mixed-84 archive, not independently replayed here. The earlier pure table is superseded. For k=141 the remaining Q−2 product-root verification has seven proper unordered divisor pairs according to the complete factorization note, versus 383 for Q−1; both require further proof. Carry height mainly attacks large ternary exponent b and does not settle pure targets with b=0. Retain the existing product-root and lower-bound machinery there. No archive was modified or replaced.

Sources (private project files; original data preserved)

Historical certificate paper, §§2,6D: https://drive.google.com/file/d/1AWl_zEPnwlubaUE-se_sj6jrG5IUyY-Q/view

Mixed request table: https://drive.google.com/file/d/1eShHlLs4HqL9kZBhJp6aqaGJD_UfIVXu/view

Height table: https://drive.google.com/file/d/1IkLlIUCkMjyErvOnaDvt2pP1nOua3xpF/view

Inverse carry forests: https://drive.google.com/file/d/1QbrGphabhXkhMXMTqbTahDcdrwDIBXoO/view

Current status and audit: https://drive.google.com/file/d/1I-eREa3pmNN_-UnGNTOv0L-Ob0eknj-k/view

Related literature: Harry Altman, low-defect polynomials and the well-ordering of integer complexity defects; the current result is a sharp bound on a coefficient relaxation, not a replacement for the low-defect polynomial classification. Literature review selective; priority not established.

## 6. Continuation — weighted antichain digit mass and parity consumption (13 December 2026)

New result, conditional application of the historical expansion/root reduction lemmas. No new exponent equality or full certificate archive replay. Reproducible computation: joint_carry_digit_budget.py, attached in the conversation.

6.1 Complement digit mass and leading-term deletion

For N=2^a3^b=A+B, D=ηa−e, retain the larger child at each addition above 512 in B and both at products. Let r=q−1 be the number of retained corrections d_i in B, and P the product of the ternary-free parts of all stopped values. Write λ=3 log₃, w₃ for ternary digit sum, w₃(0)=0. The exact ledger and historical small-stop bound δ(t)≥η log₂(t/3^{v₃(t)}) give η log₂P+Σ[C(d_i)−λ(1+d_i/Y_i)]≤δ(B). Retained descendant defects do not exceed δ(B) because all tolls are positive and product defects add. For the historical D≤7.26, C(d_i)≤δ(V_i)+λ(2)<10 hence d_i≤27. At V_i≥513 the charge is at least C(d_i)−λ(513/(513−d_i)). At the root λ(N/B)<.001 since A≤27, N≥2^75, and N^3000<3(N−27)^3000, checked exactly. Therefore

η log₂P+Σ[C(d_i)−λ(513/(513−d_i))]<D−C(A)+.001.

Let M₃(X)=max_{0≤z≤X}w₃(z). Formal monomials correspond to antichains I of the retained correction forest: ancestor and descendant corrections cannot both be chosen; product branches are independent. A term's coefficient is the product of selected d_i and a subset of stopped cores, so its digit weight is ≤M₃(P)∏_{i∈I}w₃(d_i). The empty antichain gives the all-retained monomial, of maximal exponent because all ternary shifts are nonnegative. The prior (s+1)T<2^a argument ensures this exponent is ≥b. It disappears modulo 3^b. If A<3^b, then B mod 3^b=3^b−A has digit sum 2b−w₃(A−1). Reduction modulo 3^b cannot increase digit sum, and digit sum is subadditive and submultiplicative. Thus

2b−w₃(A−1) ≤ M₃(P)[Σ_{I antichain}∏_{i∈I}w₃(d_i)−1] ≤ M₃(P)[∏_i(1+w₃(d_i))−1].

For A≥3^b use b≤floor(log₃ A). M₃(X) is computed exactly by comparing X itself to all first-smaller-digit prefixes completed by digits 2. This is a finite resource optimization, not a heuristic.

6.2 Nesting dichotomy and parity

If a comparable correction pair i,j exists, all subsets containing both are impossible. Writing W=∏(1+w₃(d_i)), their total weight is W·w₃(d_i)w₃(d_j)/[(1+w₃(d_i))(1+w₃(d_j))]≥W/4. Thus the bracket above is ≤floor(3W/4)−1. Otherwise the corrections are pairwise incomparable; flattening the retained products writes B=U∏_i(d_i+P_i3^{j_i}), with U a product of stops (possibly 1), j_i≥0, and disjoint retained regions whose core products P_i are factors of P. If A is odd, N even implies B odd, so each binomial is odd. Every odd d_i then forces P_i even; with t odd corrections, 2^t divides P. When I is selected, the retained region of each selected correction is absent, so the remaining product of stopped cores is at most P/2^{# odd corrections in I}. Let F(z)=∏_{d_i odd}(1+w₃(d_i)z)∏_{d_i even}(1+w₃(d_i))=Σ f_j z^j. The flat-case bound becomes

2b−w₃(A−1)≤Σ_{j=0}^t(f_j−[j=0]) M₃(floor(P/2^j)).

The empty antichain is removed as before. For even A use the original digit mass bound in the flat case. This couples 2-adic parity, ternary digit mass and expression-tree topology. The exact antichain polynomial for a fixed forest is computed recursively by F_i=w₃(d_i)+∏_{j child of i}F_j and product at the virtual external root. No claim of priority: the antichain/low-defect nesting description and digit-sum inequalities are existing tools; the combination with deletion of the leading term and parity region consumption is the development here.

6.3 Exact retrospective computation

Round each internal toll down to thousandths using exact integer powers of 3. Bound η above by 10722/100000, verified by 9^100000<8^100000·3^10722; round the core cap upward to the next one-third bit then use integer cube root. Enumerate all multisets of r≤6 corrections d_i≤27 with rounded toll sum≤7.261; for the unrefined bound one may keep maximal digit product at each cost and discard dominated states. For parity use full multiset enumeration with the odd-correction polynomial. Intersect with the preceding carry-height bound and maximize over r and nested/flat alternatives. For q=1 retain v₃(A). The program additionally checks M₃ against direct digit sums through 9999.

Original rectangle: 155,628 requests, 5,764 targets. Prior carry bound: 15,186 requests, 3,678 targets. Complement digit budget alone: 6,873 requests, 3,662 targets. With nesting and parity: 6,165 requests, 3,081 targets, a 96.04% reduction from the original and 59.40% from the prior bound. These are necessary outer obligation counts, not actual proof replay counts or runtime measurements. Examples: a=77,e=1 gives 373 requests (A=1 nested height≤172, flat≤179); a=84,e=2 gives 315 (A=1 nested≤138, flat≤156); a=100,e=4 gives 253 (A=1 nested≤110, flat≤131). At a=100 refined exterior heights: 1:131, 2:70, 3:29, 4:12, 5:4, 6:5, 9:2; other A≤27 have zero positive height. Previous A=1 bound was 150.

Next: attach residue constraints to each retained region, not only parity; use actual antichain structure rather than the worst comparable pair. A factor is a unit modulo p only when gcd(B,p)=1. The present method is especially useful at large ternary heights and does not by itself close k=141 or settle the pure-power conjecture.

## 7. Exact valuation-frontier certificates and a new height ceiling of 66 (13 December 2026)

Main result: if a counterexample to C(2^a3^b)=2a+3b exists with 1≤a≤77, its numerically least member has b≤66. This is a computer-assisted height theorem, not a new equality exponent. It supersedes the prior conditional 128 ceiling in Source-coefficient concentration and split carry certificates (https://docs.google.com/document/d/1AKD_9QmokmNlfke9evSEUx6-FuNb1aPdfU2Y7Cvzowo/edit). The complete small-forest calculations below were executed; the larger historical complexity archives were not replayed. No priority claim.

### 7.1. Forest normal form with exclusive regional coefficients

Write λ(x)=3 log₃x, η=log₃(9/8). Let N be a numerically first failure, N=A+B, C(N)=2a+3b−e, e≥1. As in the historical certificate paper, a≥10, N≥1024, the root must be additive, q≤7, and A≤27. We may assume b>0. In B retain products and the larger child of additions above 512, recording the smaller value d_i. Stop at values at most 512. There are r=q−1 corrections in B. Collapse the retained multiplication regions between corrections into an unordered rooted forest, including an external virtual product root. For a correction i define

F_i=d_i+y_i 3^{j_i}∏_{k child of i} F_k,

B=G3^J∏_{i maximal}F_i.

Here G and each y_i are products of ternary-free parts of the stopped terminal values exclusively assigned to that region. All are positive and coprime to 3; j_i,J≥0. Empty region products allowed. Put P=G∏y_i. These regions partition the stopped terminals. In particular δ_terminal≥η log₂P. Every leaf correction satisfies y_i3^{j_i}≥d_i and d_i+y_i3^{j_i}>512, giving an explicit minimum exponent m_i. Every nonleaf has m_i=0: a retained child contains at least one correction value >512, so its retained product is already >512. This suffices for all correction cutoff and smaller-child inequalities in this relaxed forest. For b>v₃(A), 0≤J≤v₃(A), since v₃(B)=v₃(A). Parity of every F_i is independent of the j_i, and B≡A (mod 2) is necessary. This is a precise skeleton representation of any retained optimum; conversely a relaxed skeleton satisfying these conditions need not be an optimum.

### 7.2. Exact finite valuation-frontier theorem

Fix a forest, positive A,G,d_i,y_i, J≥0, and lower bounds m_i≥0. Regard x_i=3^{j_i} as independent variables. Open a set S of correction vertices closed under ancestors. Assign j_i≥m_i at open vertices, and formally set x_i=0 at all unopened vertices. Let V_S be A plus this partial evaluation of B, h=v₃(V_S). Since A>0 all partial evaluations are positive. The frontier consists of unopened vertices whose ancestors are open. If i is on the frontier, let L_i=J+Σ_{k strict ancestor of i}j_k. Every newly introduced monomial whose first unopened ancestor is i is divisible by 3^{L_i+j_i}. Therefore, if every frontier exponent satisfies L_i+j_i>h, the full evaluation has valuation exactly h. For a full evaluation of valuation strictly greater than h, at least one frontier i must satisfy m_i≤j_i≤h−L_i. Branch over these finite choices, open i, and repeat. The search depth is at most r. Include the current h as a candidate maximum at every state: choosing all remaining j_i≥max(m_i,h+1) realizes h exactly. Induction on the number of unopened vertices proves that the maximum returned by this finite recursion is EXACT for the fixed relaxed forest. No exponent truncation or heuristic modular screen is involved. The branching can enumerate a configuration more than once, which does not affect the maximum. This works for positive-coefficient arithmetic polynomials in powers of any prime, using the corresponding valuation; the forest improves the generic search through the path length L_i. In particular the state space can be finite even with no prior bound on b or j_i.

### 7.3. Exact cost of a regional core

For 3∤u, define w(u)=min_{1≤t≤512, t/3^{v₃(t)}=u}(C(t)−3v₃(t)), with minimum over an empty set infinite, and allow w(1)=0 as empty product. Compute C(t) exactly by the additive/multiplicative DP through 512. Define W(1)=0 and W(u)=min_{s|u, 2≤s≤512}(w(s)+W(u/s)). This gives the minimum reduced literal cost among products of allowable terminal cores; allowing arbitrary padding makes it a lower bound on each region even at a fixed j_i. For a template with total core product P, its terminal defect is at least

W(G)+Σ W(y_i)−3 log₃P.

This is stronger than charging merely η log₂P. It also rejects a core with no factorization into allowed terminal cores. The bound counts disjoint source regions exactly once, so no double-counted defect. Sparse catalogues may be generated from primitive cores with bounded product and bounded defect: if total defect <D, each partial product has defect <D, since the primitive core defects are nonnegative. The price of a core is rounded DOWN to floor(100(W(u)−3log₃u)) using exact comparison of u^300 and 3^k. All feasible atom products survive the floor-sum cutoff. Keep the smallest reduced cost for each value; a cheaper realization can always replace a more expensive regional product for purposes of this lower bound. Final total defect comparisons use floor(100δ), including the integer correction to the minimum catalogue cost. This is exact at hundredth thresholds. The search does not assume arbitrary relaxed templates are realizable.

### 7.4. Uniform root ledger and small correction enumeration

Let D=ηa−e≤77η−1. From the source paper C(A)+δ(B)=D+λ(N/B), and C(A)≤D+λ(2)<10 implies A≤27. For a≤76, λ(N/B)≤λ(1024/997)<η by 8·1024³<9·997³. For a=77, λ(N/B)<.001 by (2^77)^3000<3(2^77−27)^3000. Thus in every row a≤77, C(A)+δ(B)<77η−1+.001, without assuming prior equality through row 74. Every retained descendant has defect≤D by nonnegative product defects and the positive retained-sum toll ≥.99. Hence each d_i≤27. Its exact toll is C(d_i)−λ(V_i/Y_i), where V_i=d_i+Y_i>512, Y_i≥d_i. The loss is bounded by λ(513/(513−d_i))<.15 since 513^20<3·486^20. If q≤5, K=C(A)+ΣC(d_i)≤7 by the uniform ledger and at most four such losses. For q=6, A=1 or 2. With A=1, the five corrections are either all 1, or one 2 and four 1: two corrections of cost≥2 would cost at least 3(.99)+2(1.85)=6.67, and a correction of cost≥3 would cost at least 4(.99)+2.85=6.81, both exceeding the available defect. With A=2, even one cost-two correction costs at least 4(.99)+1.85=5.81, too much. For q=7, A=1 and all six corrections are 1, since a cost-two correction would give at least 5(.99)+1.85=6.8. Hence in all q=3,...,7 cases K≤7. For q≥3 every d_i has cost≤5, so d_i≤6. For d≤4 the loss is <.006 C(d), and for d≤6 it is <.007 C(d); check exact integer comparisons 513^3000<3^(6C(d)) (513−d)^3000 or the analogous exponent 7C(d). Consequently δ_terminal <77η−1+.001−K+.006(K−1) for K≤6, and δ_terminal <77η−1+.001−7+.007·6 for K=7. The following conservative exact price/product table suffices: K=3: δ_terminal<4.28 and P<2^40; K=4: <3.28 and P<2^31; K=5: <2.29 and P<2^22; K=6: <1.29 and P<4096; K=7: <.30 and P<8. These use .107<η<.10722 and the sharper comparison 65η<6.969 (9^65000<8^65000·3^6969) for K=6. All constants were verified by integer powers. A and d_i with small literal costs are exhaustively enumerated; C(1..6)=(1,2,3,4,5,5).

### 7.5. An analytic flat-tree freeze lemma

For a flat forest B=G∏(d_i+y_i3^{j_i}), set h=v₃(A+G∏d_i). If every allowed y_i satisfies d_i+y_i3^h≤512, then all j_i>h by the cutoff, so v₃(A+B)=h. For q=6,A=1,all d_i=1, P<4096, odd B forces G odd and every y_i even. Thus y_i≤4095/(16G), 3^h≤G+1, and y_i3^h≤4095(G+1)/(16G)<512. All exponents freeze and b=h≤3 since G≤127 and G odd. A=1 with one d_i=2 is impossible in a flat forest: the other four odd corrections force P≥16, contradicting P≤7. For A=2 all five corrections are 1 and P≤7, so y_i3^h≤7(G+2)/G≤21; b≤2. A flat q=7 forest cannot satisfy P≤7 and the six even cores required by parity. These analytic checks agree with the exact all-shape search and exhibit the coupling between cutoff, parity, and valuation.

### 7.6. Completed all-shape numerical audit

Generate rooted forests up to isomorphism by parent arrays p_i∈{−1,0,...,i−1}, retaining one representative of each canonical sorted-parentheses code with virtual root. For r=3,4,5,6 there are respectively 4,9,20,48 shapes. Enumerate all regional core allocations satisfying P and the price bound; enforce B parity and J≤v₃(A); run the exact frontier recursion. For q=4 and q=5 use sparse catalogues; q=6,7 use the direct core divisor DP up to 4095. Executed outputs: q=4, 6,130,116 templates and 22,381,094 frontier states, max height 64; q=5, 1,571,468 templates and 7,368,216 states, max height 66; q=6, 107,353 templates and 633,862 states, max height 37; q=7, 555 templates and 5,107 states, max height 7. Counts include symmetric allocations and multiple paths, not unique actual expressions. For q=6, before exact core prices the maximum was 96 for A=1 and all five corrections 1; exact regional prices cut it to 37. The independent Python checker verified every printed attaining assignment (497 witnesses) and the rational constants. A separate small flat-template test compared 767 valuation recursions against finite brute-force maxima. Example of relaxed q=5 height 66: A=1,G=5,J=0, p=(-1,-1,0,0), all d=1, y=(2624,2,1,1), j=(1,33,8,16). This yields v₃(A+B)=66, but need not yield a power-of-two quotient, an actual optimum, or even a globally affordable fixed-shift construction. The next test is to impose the quotient and fixed regional shifts.

### 7.7. Small-q bounds and complete uniform conclusion

Use the historical expansion lemma: thresholds d_q=(19,28,38,47,56,65,74) give coefficient cap T_q(a)=2^(a−d_q+1)−1 and R_q=1+2^(q−1). Because R_q T_q(a)<2^a, at least one B term has exponent ≥b. Sort remaining lower terms with A first; each positive prefix is divisible by the next exponent's power of 3. With ℓ lower B terms each coefficient≤T, 3^b≤A(1+T)^ℓ. For q=1, b≤v₃(A)≤3; for q=2, ℓ≤1 and T≤2^50−1, hence b≤34. For q=3, K≥4 the new source-price caps give (K,A_max,T_max,b_max)=(4,2,2^32−2,61),(5,3,4(2^22−1),46),(6,4,6·4095,28),(7,6,63,12). Indeed a B coefficient is a product of a subset of the region cores and corrections and thus ≤P d_1d_2. With ℓ≤3 the stated bounds are exact integer comparisons. K=3 forces A=d_1=d_2=1. If nested, B has at most three terms, ℓ≤2, T≤2^40−1, hence b≤50. If flat, B=G(1+y_1 3^{j_1})(1+y_2 3^{j_2}), J=0, G odd and y_i even. Let j_1≤j_2, M=floor((2^40−1)/G), C_0=1+G, h=v₃(C_0), H=3^h. If j_1<b then j_1≤h by the prefix argument; if j_2<b then 3^{j_2}≤C_0+G y_1H. The highest monomial j_1+j_2≥b is absent from the low prefix. With y_i≤floor(M/2), y_1y_2≤M, its sum is at most C_0+G(C_0+H)floor(M/2)+G²MH. This also bounds the cases where one or both binomial exponents are ≥b. Enumerate only the universal core G using the exact ordered sparse catalogue with price <4.28 and cap 2^40−1. Dynamic programming in increasing product suffices, retaining minimal reduced cost; all partial defects of feasible products are within the bound. The completed catalogue contains 54,625 cores, and 7,675 odd candidates G≤(2^40−1)/4. Their maximum v₃(G+1) is 10, and the maximum integer prefix-height bound above is 46. Thus q=3 has b≤61. An attempted full q=3 allocation enumeration timed out; the independent completed prefix argument replaces it and no partial results are used.

Combining q=1,...,7 gives heights 3,34,61,64,66,37,7. Therefore b≤66 for the numerically first mixed failure anywhere in 1≤a≤77. This reduces the source paper's 262 ceiling by 74.8%, and the later 128 ceiling by 48.4%. No new equality exponent: a separate finite complexity verification inside the reduced rectangle remains the logical obligation if earlier archives are not accepted. The method also does not bound the unrestricted pure conjecture or close k=141. The proof uses the source paper's exact growth and expansion/toll lemmas, whose relevant statements were reread. It is not an external literature priority audit.

Reproduction: the [complete extracted forest-valuation package](../packages/forest-valuation-certificates/) contains the original C++17/Boost source and logs, independent Python witness and constants checker, and [original replay instructions](../packages/forest-valuation-certificates/forest_valuation_README.txt). Every member was verified byte-for-byte against the [historical ZIP](https://github.com/nazobayrak/Integer-Complexity/blob/1f4e8219a97fe5d4967a4b157121614cf6f8575a/certificates/forest-valuation-certificates.zip). The full q=3 timed-out experiment is not included. The q=3 prefix tool, q=4/5 catalogue tools, and q=6/7 exact forest tools all completed. Future direction: add exact 2-adic valuation of the quotient and target equality to the same frontier states; the remaining maximum 66 is a relaxed two-root shape, not an obstruction to an equality theorem.

Archived replay bundle in the research-notes folder: https://drive.google.com/file/d/11mYmXc2KdCuV54_Uz9s2s67XNEK7LXKe/view

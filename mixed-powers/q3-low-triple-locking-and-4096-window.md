# Three-addition cores: low-triple locking and complete exclusion through binary exponent 4096
Integer Complexity — Research and Algorithms

## 0. Scope, current archive, and main result

Continuation of `q3-architecture-and-effective-core-catalogue.md`, `two-addition-core-global-exclusion-XXXI.md`, and the normalized link-defect budgets. The latest read of DAG v30 reports the historical unrestricted equality through exponent 140, and new finite lower bounds C(Q−2)≥273 and C_+(Q−1)≥274 for Q=(2^141−1)/7, with the product-root part of C(Q−1) still open at that checkpoint. Those large certificates have not been replayed here. The value-sensitive defect ledger has also been read; we use the weaker previously proved uniform normalized ledger, so no new gate-price assumptions enter the calculation.

**Main theorem (finite computer-assisted, with unrestricted ternary exponent).** For every n=2^a 3^b>1 with 0≤a≤4096 and b≥0, no normalized optimal formula has exactly one, two, or three noncanonical additions. Here q counts all addition occurrences with output at least 5 after normalizing 4 as 2×2 and compressing 2 and 3. Consequently any such optimum with q≤3 is canonical, and any saving formula attaining C(n) in this binary-exponent window must have q≥4 after normalization. This is NOT an unrestricted equality result through 4096: higher-q optima are not ruled out.

All finite arithmetic searches here use exact integers. Importantly, the proof of this finite-window result can be made independent of the earlier global Matveev-based q=2, double-even and bounded-coefficient certificates: independently generated finite ternary digit tables suffice for those subcases. The general asymptotic inequality in §6 does use Matveev, separately. No claim of publication priority.

## 1. Standing structural inputs and elementary finite reduction

Let C(n) be minimum literal-one count, λ(n)=3 log_3 n, ε=2−λ(2), c=1−λ(5/4), and δ(n)=C(n)−λ(n). Let τ be the ternary-link invariant of Chapter XXX, and let U be the total count of binary atoms in the normalized formula (including buried atoms). The prior normalized ledgers, audited here, are

    δ ≥ ε τ + (ε+c) q,                  (1)
    δ ≥ ε U + c q.                     (2)

For (2), at products defects add, at a unit addition 1+B≥5 the cost above δ(B) is 1−λ((B+1)/B)≥c, and at a nonunit sum A+B≥5 the extra charge over child defects is λ(AB/(A+B))≥λ(6/5)>c. Canonical binary and ternary atoms have defects ε and 0. For (1), track δ−ετ instead. At nonunit sums with at least one nonternary child, τ_parent≤τ_A+τ_B and the extra charge is ≥λ(6/5)=ε+c. When both children are ternary powers, the charge is at least λ(3/2)−ε=1. At a unit addition with B=4 the normalized τ(B)=2 and τ_parent=1 give exactly ε+c; if B≥5 is nonternary the charge is at least 1−λ(6/5)>ε+c; if B is a ternary power then B≥9 and the charge is at least 1−λ(10/9)−ε>ε+c. A ternary output has τ=0, which only helps. The zero-defect equality classification for powers of three follows from the same growth identity: only 1+2 gives a zero-defect additive root, so optimal ternary powers are products of threes. This justifies the one-vertex link witness used in the τ inequalities. The literal-one boundary is handled separately; an omitted multiplicative unit has cost zero, not an ordinary expression of cost zero.

A noncanonical smooth optimal core is even and has τ≥1. As δ≤ε a for a smooth optimum, q=3 implies a≥15. Also (2) implies a≥U+11, and for saving s≥1 it implies a≥U+ceil((s+3c)/ε). These integer bounds follow from exact comparisons of powers of 9/8 and 3(4/5)^3 (e.g. 10<3c/ε<11). They apply to each optimal smooth factor separately, not just the entire endpoint.

Formal extraction (Chapter XXX): in the compressed positive polynomial in X=2,Y=3, the minimum exponent in either variable can be factored out at a cost saving of at least p per extracted p-atom, with an omitted multiplicative unit allowed. Prove recursively: product splits the extracted exponent between children; at a sum with h>0, divide both children by p^h and restore at most two literal units, so quotient cost is at most L−2ph+2≤L−ph. At a noncanonical additive root, factoring this power once outside the sum saves at least ph−2; if equality could occur, p=2,h=1 and both quotients are units, giving value 4, normalized away. Otherwise the actual saving is strict. Hence every optimal noncanonical additive-root factor has minimum formal binary exponent zero and minimum formal ternary exponent zero. All proper subtrees of an optimum are optimal. In particular, after flattening an outer product, each residual factor is smooth and optimal.

The finite table `q3_window_independent_audit.py` generates powers of two in ternary by repeated digit-array doubling, then verifies all 4097 weights independently by division of 2^a. For 0≤a≤4096 the complete lists are

    w3(2^a)≤4: 0,1,2,3,4,5,6,8;
    w3(2^a)≤8: 0,1,2,3,4,5,6,7,8,9,10,13;
    w3(2^a)≤10: 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,24;
    w3(2^a)≤12: 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,18,23,24,25.

Digit sum is invariant under multiplication by 3^b, so these tests apply for arbitrary b. A positive sum with W initial ternary unit tokens and minimum token exponent zero has b=v3(n)≤floor((W−1)/2): raising the least occupied exponent to b requires ≥b carries, each consuming two tokens. This bound is valid even if coefficients have internal carries, provided they are first expanded into canonical ternary digits (all coefficients used here are powers of 2, hence their lowest token is at exponent zero).

q=1: a noncanonical smooth additive root must be an even sum of two odd monomials; formal minima force 1+3^d, whose binary valuation is ≤2 and which is 3-free for d≥1. The d=0 case is 2. No such normalized gate can be smooth and noncanonical.

q=2: after stripping canonical factors there is a single additive-root core of shape A+B(C+D). Its three terms have exactly two odd terms and one even term. The joint ledger forces a≥9, so the even term's binary exponent u equals the valuation of the two odd terms, namely 1 or 2. The ternary digit sum is ≤4, contrary to the finite table. This proves q=2 exclusion in the entire window without the prior global digit theorem.

q=3: again there is one noncanonical smooth additive-root factor. Four terms are produced unless the two other noncanonical additions are multiplied under one root child, in which case there are five terms of shape A+B V_1 V_2. All four odd terms in the four-term case imply w3≤4, impossible for a≥15. In the five-term case each V_i is an additive-root binomial with formal minima zero, and gcd(A,B)=1 because the inner binomials have both formal minima zero. Thus B is odd, and the four-odd case consists of even A and both V_i even. Write V_1=1+3^d, V_2=1+3^e, d,e≥2. Then the binary exponent of A is u=2+(d mod 2)+(e mod 2)≤4 by equality of root operand valuations (a≥15). Its total ternary digit mass is ≤4+w3(2^u)≤8. Excluded by the finite table, for all b, without the global double-even certificate. The remaining three architectures are exactly the ones addressed below. This derivation does not assert the earlier all-exponent exclusions anew; it independently supplies the finite-window input needed here.

## 2. Universal low-triple lemma and dual-adic locking (new)

Consider

    G = 3^i + 3^j + 2^u 3^k,    i≤j, u∈{1,2},
    m=min(i,j,k), H=v2(G).

**Lemma A (no hidden ternary precision in a binary-locked triple).** If H≥3, then v3(G)=m.

Proof. Divide by 3^m, preserving H. At least one exponent is zero. One minimum term contributes a nonzero coefficient mod 3. Two minimum terms can sum to zero mod 3 only when they have coefficients 1 and 2 (u=1); in that case G/3^m=3+3^r, r≥1, which has binary valuation ≤2, a contradiction. Three minimum terms give 2+2^u, divisible by 3 only for u=2, when it is 6 of binary valuation 1. All possibilities for extra ternary valuation are impossible. QED.

**Lemma B (locking and small-gap exclusion).** If H>u, then u=1+[j−i odd], because v2(3^i+3^j)=1+[j−i odd]. Put d=j−i and W_d=(1+3^d)/2^u. Then

    ν = H−u = v2(W_d + 3^(k−i)),                     (3)

interpreting a negative exponent in the 2-adic unit group. Thus 3^(k−i) ≡ −W_d mod 2^ν, and not mod 2^(ν+1). If H≥5, d cannot be 0 or 1: for d=0, G=2(3^i+3^k) has H≤3; for d=1, G=4(3^i+3^k) has H≤4. In particular ν≥3 in that case. Modulo 8 the subgroup generated by 3 is {1,3}; so the necessary conditions for ν≥3 are

    u=1: d≡2 mod 4, k−i odd;
    u=2: d≡3 mod 8, k−i even; OR d≡5 mod 8, k−i odd.

These follow by reducing 3^d modulo 16 for u=1 and modulo 32 for u=2. At precision 2^ν the order of 3 is 2^(ν−2) (LTE), with subgroup exactly the residues 1 or 3 modulo 8. Whenever the locking residue is attainable, k−i is fixed modulo 2^(ν−2). This is a genuine coupling of the formerly independent ternary parameters and binary exponent, not merely a parity test.

**Finite-box valuation envelope.** For a known exponent cap K (i,j,k≤K), take H0=(2K).bit_length()+2, so 2^(H0−2)>2K. Precompute the distinct residues 3^t mod 2^H0 for −K≤t≤K. For each d=2,...,K, test the lookup of −W_d. A hit identifies the only possible t=k−i in the entire interval when ν≥H0. Check the tighter bound d−K≤t≤K and reconstruct normalized exponents i=max(0,−t), j=i+d, k=max(0,t). This is possible because any translation of all three exponents leaves H unchanged. Evaluate the exact ν for each surviving hit. All nonhits have ν≤H0−1. Therefore max(H0−1, all evaluated ν) is an unconditional upper bound over the whole exponent box (exact whenever an evaluated hit reaches the threshold). Small d=0,1 can separately use H≤4. The method uses O(K) residue/lookup operations plus at most K exact big-integer valuations at the selected precision, rather than scanning O(K²) differences; bit complexity still depends on K and the power construction. The companion implementation has 49 independent direct-box checks through K=50. This is a finite-box bound, not an assertion that ν=O(log K) uniformly as K tends to infinity.

## 3. Four-term case, all b, a≤4096

The relaxed equation is

    2^a3^b = G + 2^h3^l,
    G=3^i+3^j+2^u3^k, 1≤u≤2, h≥u,
    min(i,j,k,l)=0.                                  (4)

The even pair must match the valuation ≤2 of the odd pair, so u≤2. If h≤4, total ternary digit mass ≤8, excluded by §1. Otherwise h≥5 and a≥h+11 from (2), so H=v2(G)=h exactly: the large coefficient term has valuation h and the final endpoint has valuation a>h. Lemma A gives v3(G)=m. Since min(m,l)=0, if b>0 then necessarily m=l=0. In particular **every mixed four-term survivor has its large binary coefficient at ternary exponent zero.** If l>0, the endpoint is pure and G is normalized (m=0). The odd gap and u are fixed by Lemma B.

Case l>0: set K_p=floor(log_3 2^A) for the desired cap A. Enumerate all normalized i<j,k≤K_p, j−i≥2, min(i,k)=0. Calculate G and h=v2(G); reject h<5 or h+11>A. Divide by 2^h to obtain the odd 3-free integer g. The equality becomes

    2^(a−h)=g+3^l.                                    (5)

Choose depth M with O=ord_(3^M)(2)=2·3^(M−1)>A (LTE). For 1≤l<M, evaluate the right side exactly and check if a power of two. For l≥M, d_a=a−h is uniquely specified in [0,A] by 2^d_a≡g mod 3^M, if any. Precompute this finite residue map and test whether 2^d_a−g is a positive power of 3 of exponent at least M. No loop over all a or l is required per G. For a surviving candidate check a≥h+11, a≤A, and 2h+3 max(i,j,k,l)≤2a, since a monomial with h binary atoms and one with the largest ternary exponent together require at least those counts of distinct atom TYPES. (The binary and ternary counts do not overlap.)

Case l=0: the global minimum ternary exponent is already zero, so G need not be normalized if b=0. The resource inequality gives a much stronger finite cap on h. Set K_o=max(i,j,k). Since G≤6·3^K_o and L≥2h+3K_o, while L≤2a+3b, a−h≥11 gives

    2^a−2^(a−11) ≤ 6·3^floor(2(a−h)/3).              (6)

For each a, find by integer binary search the least K with 6·3^K≥2^a−2^(a−11); then h≤a−ceil(3K/2). For each h, b is bounded by the largest b with w3((-2^h) mod 3^b)≤4, because G=2^a3^b−2^h and w3(G)≤4. This suffix digit mass is monotone in b and eventually exceeds 4 (for 3^b>2^h it equals 2b−w3(2^h−1)). Enumerate those finite (a,h,b), including b=0. A suffix filter at 3^13 rejects impossible G before full evaluation. Recover all representations G=3^i+3^j+2^u3^k by an exact inverse-carry check: there are four initial ternary tokens (two from either 2 or 4). Canonical weight is 4 (no carries) or 2 (exactly one carry). Invert at most one carry, then choose an equal pair (u=1) or consecutive pair (u=2) of token exponents for the small even coefficient, check the remaining two exponents' gap and parity. This is exhaustive, not a heuristic weight filter. Include the resource cap 2h+3K_o≤2a+3b and m=0 if b>0.

Run `q3_four_term_gap_and_window.py --max-a 4096`:

* K_p=2584, M=8, modulus 6561, order 4374.
* 10,011,708 normalized G assignments in the l>0 branch; 1,877,922 survived the valuation/height tests and 11,282 the large-l residue test.
* For l=0, exact h cap ≤221 (over the whole window), b cap ≤10; 2,127,103 (a,h,b) checks, 2729 suffix hits.
* **Zero relaxed arithmetic candidates after necessary resource tests.** No cost optimization was needed to eliminate a survivor.

## 4. Five terms with one odd inner binomial

Write the shape, from the previous chapter, as

    F=2^u3^x + 3^v (1+3^d)(3^r+2^h3^s),
    d≥2, u=1+[d odd], h≥1,
    min(x,v)=min(r,s)=0.                               (7)

Indeed when A is even, exactly one even inner binomial supplies the two odd expanded terms; B is odd and the odd inner binomial has one even monomial. The root operand valuations agree for a≥15, so A has exponent u. The formula has U=u+h binary atoms, hence a≥u+h+11. Define P=1+3^d and split low and high parts:

    G'=2^u3^x+3^(v+r)P,
    high=2^h3^(v+s)P.

Since v2(high)=h+u<a, H=v2(G')=h+u exactly. The low triple determines h=H−u, which was previously a free unbounded parameter. Let m=min(x,v+r), t=v+s. Formal minima imply min(m,t)=0. For h≥3 (in fact H≥3 suffices), Lemma A gives v3(G')=m; P is a 3-unit. Thus b>0 forces m=t=0, i.e. **v=s=0 and min(x,r)=0**. Both translated pure cases are controlled by the same normalized low triple G=G'/3^m. With G0=G/2^(h+u) odd and W=P/2^u odd, the exact equation becomes

    2^(a−h−u)3^b = 3^m G0 + 3^t W,  min(m,t)=0.       (8)

There are three disjoint cases: m=t=0 (possibly mixed, evaluate smoothness exactly); t>0,m=0 (pure); m>0,t=0 (pure). For the two pure cases, use the same modulus 3^M and finite discrete-log map as §3. If the positive translation is <M try it directly; otherwise the unshifted summand determines a−h−u uniquely, and a single exact division/difference checks the remaining power of three. This covers every translation, not only a bounded sample of translations.

The finite exponent cap is tightened before enumeration. Total initial ternary token mass is Wtok=4+2w3(2^h), so b≤1+w3(2^h)≤2A+3 initially. Thus all normalized exponents ≤K_p+2A+3. Use the finite-box envelope from §2 to tighten h=H−u, then recompute bcap=max_(h≤hcap)(1+w3(2^h)), and K=K_p+bcap. Repeat while K shrinks. At A=4096 the recorded passes are

    K=10779 -> h≤32, b≤27, K≤2611;
    K=2611 -> h≤26, b≤19, K≤2603;
    K=2603 -> h≤26, b≤19 (stable).

These are rigorous finite-window caps, not observed maxima of actual smooth cores. The small h=1,2 layer has token mass ≤8 and is already excluded by the independent table. For h≥3, ν=h≥3 gives the mod8 locking in §2, and d≥2 by architecture. Every valid low triple is represented uniquely by d=j−i and k−i after normalizing minimum exponent to zero. Enumerate only the allowed parity class at each d. Once a smooth endpoint candidate is found, recover x=k+m, z=i+m=v+r, v=min(z,t), r=z−v, s=t−v. This exactly restores the formal min constraints. Its supplied leaf count is

    L=2(u+h)+3(x+v+d+r+s)+1+[r=0].                    (9)

Here the 1 is the literal one in the even binomial, and [r=0] restores the odd summand unit. The outer factor 3^v is omitted when v=0. Check L≤2a+3b. (No actual survivor reached this step.)

Run `q3_one_odd_window.py --max-a 4096`: 2,542,480 low triples after mod8 lock; 15,151 and 10,328 large-translation residue hits in the t and m cases. The raw small-exponent power hits [0,9,11] are all rejected by the proved a,h resource bounds. **Zero candidates satisfying those bounds, hence zero cost-cap survivors.** This excludes the full one-odd family for the binary window and all ternary exponents, not just h≤26 as an arbitrary cutoff (the latter bound was derived from the whole window).

## 5. Five terms with two odd inner binomials: one binary exponent is always small (new global theorem)

Let

    F=3^x+3^v(3^r1+2^u3^s1)(3^r2+2^h3^s2),
    min(x,v)=min(r1,s1)=min(r2,s2)=0,
    1≤u≤h.                                           (10)

Previously both binary exponents were potentially unbounded. They are not independent:

**Theorem.** For any such optimal q=3 smooth core, if u<h then u∈{1,2}; if u=h then u=h=1.

Proof. The two odd monomials have sum with binary valuation at most 2. If u<h, the three even monomials have distinct binary exponents u,h,u+h and their sum has valuation exactly u; matching the odd pair is necessary since a≥15. If u=h, the even part is 2^u times an even sum (two odd terms and a term divisible by 2^u), hence has valuation ≥u+1. Matching requires u≤1. QED. This is an unconditional global reduction from two free binary exponents to one.

For u<h, split

    G'=3^x+3^(v+r2)(3^r1+2^u3^s1),
    high=2^h3^(v+s2) W, W=3^r1+2^u3^s1.

W is odd and a 3-unit: if exactly one exponent is zero it is a unit mod 3; if both are zero and u=1 it would be 3 (not a noncanonical binomial), and if u=2 it is 5. Hence H=v2(G')=h exactly, since a>h (indeed a≥u+h+11). For h≥5, Lemmas A and B apply. Let m=min(x,v+r2), t=v+s2; min(m,t)=0, and b>0 again forces m=t=0. With normalized G=G'/3^m and odd G0=G/2^h, the reduced equation is

    2^(a−h)3^b = 3^m G0 + 3^t W, min(m,t)=0.         (11)

The low triple determines h and W up to the two possible assignments of its odd exponents to exterior vs product. If z0 is the normalized product odd exponent, x0 the exterior odd exponent and k the small even term's exponent, set r1=max(0,z0−k), s1=max(0,k−z0). Then W is fixed. The common power z=v+r2=min(z0+m,k+m), v=min(z,t), r2=z−v, s2=t−v, x=x0+m. Thus every candidate orientation determines the full formula. For h≥5, d≥2 and ν=h−u≥3. The same dual-adic algorithm checks all translations. Before testing the small translations, the necessary a−h≥u+11 allows the cheap congruence mod 2^(u+11); passing is not treated as equality.

The initial token mass is Wtok=4+w3(2^h)+w3(2^(u+h)). So b≤floor((Wtok−1)/2)≤2A+6. Apply the finite-box envelope to ν=H−u and use h≤νcap+2. At A=4096:

    K=10782 -> h≤34, b≤26, K≤2610;
    K=2610 -> h≤28, b≤23, K≤2607;
    K=2607 -> h≤28, b≤23 (stable).

For h≤4 including the equal case u=h=1, use the exact finite digit table and token caps to bound candidate a,b. For each coefficient pair and that small bound, directly enumerate all three pairs of ternary exponents with one zero in each, using their true upper bound K=floor(log3 2^amax)+bcap. This does not depend on the large-h locking lemma. 330,120 such assignments were checked; no matches. For the large-h branch enumerate all normalized low triples, both orientations, and solve (11). Check actual inner values≥5 and supplied cost

    L=2(u+h)+3(x+v+r1+s1+r2+s2)+[x=0]+[r1=0]+[r2=0]. (12)

Run `q3_two_odd_window.py --max-a 4096`: 2,550,298 low triples after mod8 lock, 1,912,642 valuation/height survivors, 3,825,284 oriented inner-binomial trials, 22,549 and 14,847 large-translation residue hits. **Zero relaxed candidates, zero cost-cap survivors.** No incomplete branch is omitted; after the finite box reduction every remaining parameter is either explicitly enumerated or uniquely inverted in the finite modulus range.

Together §§1,3–5 prove the main finite-window theorem. A hypothetical q=3 noncanonical smooth core, if it exists, has binary exponent at least 4097. In the 4096 window, using E_N=δ−ε(τ+q)≥cq, the earlier low-excess sufficient condition improves to E_N<4c (approximately 1.5626318371), instead of E_N<3c. This implication is restricted to this binary-exponent window; the older all-exponent bound remains unchanged.

## 6. Global slope restriction on the large four-term coefficient

This independent analytic observation does not depend on the finite 4096 run. In (4) with h≥5 and a≥h+11, set ρ=2^(h−a)3^(l−b)<1. If the displayed optimal expression saves s≥0, L=2a+3b−s. As G=(1−ρ)F≤6·3^K_o and L≥2h+3K_o, obtain the exact necessary inequality

    2h ≤ ε a − s + 3 log_3(6/(1−ρ)).                 (13)

If l=0, in particular for every mixed endpoint b>0 by Lemma A, ρ≤2^(-11). Therefore

    h ≤ 0.05360536964... a + 2.44706147229... − s/2.   (14)

The exact constant is (3/2)log_3(6/(1−2^(-11))). This implies a≥48 if h≥5, and a≥57 for an actual saving s≥1 in this case (check rational powers if exact integer decision needed).

For l>0, b=0 and ρ=2^(−(a−h))3^l. The two bases are fixed and 1−ρ>0. In the rational specialization D=1 of Matveev's multiplicative theorem, use t=2, A_2=1, A_3=2, B=a, valid since a−h≤a and l≤a. Its constant 1.4·30^5·2^4.5·2 is less than 2·10^9. Thus ln(1−ρ)>−2·10^9(1+ln a). Substitution in (13) gives a fully effective global inequality h≤(ε/2)a+O(log a), with explicit but enormous additive constant: (3/(2 ln3))[ln6+2·10^9(1+ln a)]−s/2. This shows that the limiting fraction of binary atoms in the large isolated term cannot exceed ε/2 along any unbounded sequence of these four-term cores. It is weaker than (14) for l=0 and not a practical replacement for the exact finite locking algorithm. Source: Matveev, Izv. Math. 64 (2000), 1217–1269; standard multiplicative formulation as quoted in *Curious Generalized Fibonacci Numbers*, Theorem 1, https://www.mdpi.com/2227-7390/9/20/2588 (checked during this round). The finite-window theorem in §§1–5 does NOT depend on this external theorem.

## 7. Optional exact formal cost optimization

A compressed expression with r expanded terms and no product of two nonmonomial polynomials is a binary additive tree with monomial factors at clusters. For a labeled multiset of monomial exponent pairs (b_i,t_i), put m(S)=(min_(i in S) b_i,min_(i in S) t_i) and w(b,t)=2b+3t. Maximal common factoring at every cluster cannot increase supplied cost: move common p-atoms from both children to their parent, restoring at most two literal summand units, so p≥2 pays for the restorations. This is the same extraction argument but here it preserves the formal monomial expansion. For a fixed partition tree, common atoms outside a cluster are therefore exactly the coordinatewise minima relative to its parent. A singleton residual is a literal one iff both residual exponents vanish. For non-singleton S let D(S) be minimum cost after removing its common monomial, with D(singleton)=0 for bookkeeping. Then

    D(S)=min_(A ⊔ B = S) Σ_(J=A,B) [w(m(J)−m(S)) + D(J)
                  + 1_(|J|=1 and m(J)=m(S))].         (15)

The total minimum for this restricted expansion class is w(m(S))+D(S), with singleton alone cost max(1,w(m(S))). This is an exact finite DP over labeled subsets, not an unrestricted complexity lower bound. It allows small sums, which may be normalized afterwards, so it is a safe lower envelope for four-term q=3 displays even if a minimizing grouping has fewer large additions. It does not cover products of two nonmonomial polynomials (the five-term architecture is handled separately). It was implemented and compared against a direct recursion allowing every possible partial common-factor allocation on 300 seeded four-term examples; all matched. No arithmetic candidate in the 4096 four-term run required this further test. This separates formal factoring optimization from unrestricted integer complexity and may be reusable at q=4.

## 8. Reproduction, limitations, and next direction

Files are separate from existing records; run in the same directory (Python 3, standard library only):

    python q3_window_independent_audit.py
    python q3_four_term_gap_and_window.py --max-a 4096
    python q3_one_odd_window.py --max-a 4096
    python q3_two_odd_window.py --max-a 4096

The independent audit additionally scanned all three relaxed architectures directly for a≤24, with no dual-adic locking: 220,370 four-term, 419,408 one-odd, and 1,963,840 two-odd assignments; no hits. It verified the entire finite ternary digit table by two independent implementations. The inverse-triple reconstruction was checked by exhaustive small exponent assignments and direct integer identities; the finite-box valuation envelope by 49 exact small boxes. All main runs completed with the logs provided. A first two-odd run timed out before completion; no conclusion was taken from that run. It was optimized with the necessary 2^(u+11) residue test and rerun to completion. Runtime logs are empirical, not performance guarantees. The arithmetic counts are checked assignments/branches, not distinct integers or new unrestricted complexity certificates.

Next target: exploit the new universal low-triple decomposition to push the finite cap further without quadratic enumeration, and eventually get an all-exponent q=3 exclusion. The finite-box locking procedure supplies exact valuation caps at any chosen K but is not a global bound on ν; extrapolating the observed 26–28 caps would be invalid. The global one-small-coefficient theorem and mixed-case zero-translation theorem reduce the unbounded problems substantially. At q=4, several high-coefficient terms can coexist, so the low-triple lemma cannot be invoked without an actual decomposition of the displayed architecture. A promising extension is a valuation-pruned additive subset DP or sparse low-group/high-group decomposition. The two-dimensional division/spectral work is complementary, not superseded. No large exponent-141 certificate replay, no unrestricted power conjecture proof, no literature-priority determination. Existing files preserved.

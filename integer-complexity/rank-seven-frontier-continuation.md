# Rank-seven frontier continuation

Continues the [canonical rank and reciprocal-witness packet through §150](thirteen-zero-rank-six-frontier.md); definitions, proofs and historical evidence retain their original section numbers. General normalized reciprocal theory only; no fixed exponent.

## 151. Strict boundary-subtree witness and earliest raw cancellation pair (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `4e3afbb772ad465bda99aa4f37625b50abf33412`.** Checked THEORY.md, both indexes, saturated forest §§37–46,53,64, canonical asymptotic §§17.130,134,137,159,165,168, state §§28,67,69, and this packet §§132,146–150. Prior canonical §17.134/137 identifies first fractional primitive antichain/denominator records in the ORIGINAL forest, including tied zero-shift chains. Here the state is the already zero-integrated positive skeleton, with arbitrary rational positive formal coefficient array of the exact laminar grammar and strictly positive weights. Section 149 gives exact sibling-group products; §150 localizes essential raw depths to single boundary groups. Strict extension: even within any one boundary group a strict omission must contain a strict individual boundary subtree, and its earliest raw cancellation forces equality of two distinct incomparable whole-subtree weights. This supplies a stronger linear raw-unit criterion and an extra geometry disjunction. Reviewed [first fractional closure](../code/first-fractional-reverse-closure-replay.cjs) and [omitted-frontier propagation](../code/omitted-frontier-strictness-replay.cjs) dependencies at prior blobs `9eff5cab91ec18cbf520a87dae769b40e887d484`, `67e914b3986dbaa50fe38fcc6cfefd7f75b65a86`. Both callable interfaces retain the original default replay results. No fixed target.

### Single-subtree strictness criterion

Use the supplied positive forest skeleton F, its raw coefficient c(I)>0 on each ideal, c(F)=1, and cap c(I)<=1. For a nonempty upper set U, its boundary B(U) consists of the ancestor-minimal omitted vertices. Their complete descendant subtrees T_i are disjoint and partition U. Write d_U=c(F\U), d_i=c(F\T_i) for i in B(U).

Log-supermodularity iterated on the complements of the disjoint subtrees gives
```
d_U >= product_(i in B(U)) d_i.
```
Indeed for two disjoint omissions, their complements' union is F and intersection is the complement of the combined omission; induction uses c(F)=1. Equivalently the exact laminar formula of §149 gives the product times strengths λ_C>1 of the fully omitted sibling clusters spanning different subtrees. Thus if d_U<1, at least one d_i<1, even when all boundary vertices belong to the *same sibling group*. Quantitatively min_i d_i <= d_U^(1/|B(U)|). This complements the earlier exact partition by sibling parent: the inequality, not equality, is the correct operation across individual subtrees of the same sibling group.

It follows that all raw formal coefficients are one **iff** the r single-subtree omission coefficients d_i are one, under the cap. The converse is immediate from the inequality and the cap, the forward direction by restriction. In this all-unit case no nonsingleton frontier cluster λ_C>1 can remain: choosing to omit all sibling subtrees in C would multiply their unit d_i by a factor strictly larger than one. Then the product of positive marginals in each subtree is d_i=1, so bottom-up all marginal factors equal1. This is a linear number of formal coefficient queries in the supplied scalar forest, not a claim that these queries recover unknown coefficients from collided numerical values.

More generally a strict subtree omission can be propagated by §149's exact external-sibling condition: if an ideal J omits T_i and includes its parent and every external sibling, then c(J)=d_i c(J∪T_i)<1. This is safe even if the individual subtree is part of a larger interacting boundary cluster.

### Earliest strict reverse position and mandatory cancellation pair

Put l(U)=sum weights of U, all weights strictly positive. Let rho be the least reverse deficit of a strict raw coefficient, when one exists. If d_U<1 at l(U)=rho and U has two or more boundary vertices, the witness above supplies a strict proper subtree T_i⊊U. Its smaller positive weight contradicts minimality. Thus **every strict raw omission at the earliest strict deficit is a single complete descendant subtree**, and rho is the minimum weight of a strict single-subtree omission.

Suppose the collected coefficients are in [0,1] and let δ be the first fractional collected reverse position (infinity if the collected profile is all-unit). If rho<δ, the occupied collected coefficient at rho must be one. It contains a strict raw contribution, so it cannot contain any raw unit and requires at least two strict raw contributions. By the previous theorem these are distinct single-subtree omissions with equal weights rho. Their roots are incomparable, since strictly positive weights make proper subtree inclusion strictly increase total weight. For prime-grid coefficients the deepest denominator digit at rho must cancel (all deepest terms are among these strict subtrees); the count of deepest terms is at least two and their p-unit residue sum is zero. This is after integration of the zero nodes, where distinct positive ancestor/descendant subtrees cannot have tied weights.

Two general consequences follow.
* If a normalized unit-coefficient forest has no pair of equal-weight incomparable positive subtrees, its formal coefficients are all unit: any strict coefficient would give the contradiction above with δ=infinity. With positivity the numerical ideal map is then injective (a collision of two unit raw terms exceeds the cap). This is a sufficient geometry-only condition, not an intrinsic complexity result for arbitrary evaluated trees or for the original zero-node coordinates.
* If a supplied raw omission U contributes to the first collected fractional deficit δ, d_U<1. Some boundary subtree T_i is strict. If T_i is proper in U then l(T_i)<δ; it is an earlier **raw** fraction even though its collected coefficient is unit. In addition to its own required alternate omitted set, there must exist a pair of distinct incomparable strict subtrees T_a,T_b with equal weight rho<=l(T_i)<δ. When an isolated minimum forces δ<s, these two cannot contain a positive root. The pair is not necessarily the originally selected T_i, so all possible pairs must be allowed.

### Exact refinement of the rank-seven disjunction

Start from the full §149 atlas. For each chosen strict sibling group U_j, select a single boundary subtree T_i in it as the required strict witness; impose its propagated raw-unit forbidden mask along with the preceding full-omission and group masks. If it equals the already chosen group, reuse that group's previous collision obligation. Otherwise its omission is proper in U and has a strictly smaller deficit than the first fraction; enumerate each possible distinct incomparable omitted upper set of the same weight and add that necessary equality. Restrict to root-free omissions when the prior leaf condition imposes δ<s. Do this independently on both factors. The [single-subtree replay](../code/strict-boundary-subtree-replay.cjs) uses the canonical §147 callable quotient screen, retaining all new alternatives. It first reduces the51 shapes to47, the259 minimum-root modes to238, and the7,209 first-fractional branches to5,669.

Then apply the earliest cancellation pair disjunction to each retained single-subtree branch. On a side where the chosen strict subtree is proper in its first fractional omission, enumerate all incomparable subtree pairs (excluding any proper superset of that chosen subtree, and any root when δ<s). Add equality of their masses, their two propagated raw-unit masks, and the necessary weak order bound that their mass is <= the selected strict subtree's mass. Reject sign-definite order contradictions after each partial quotient/closure. A side with no forced earlier strict subtree requires no pair. The [earliest pair replay](../code/earliest-subtree-cancellation-replay.cjs) tests until it finds one relaxed compatible pair or fully exhausts the choices. This is an existential **rejection** sieve: it does not choose a true pair or remove untested alternatives of a retained branch. The saved representative is only the first relaxation witness; further proof must still branch over all pairs. No surviving relaxed cap is strengthened using that single witness.

| partition | previous shapes / minimum modes | retained shapes / minimum modes | retained first-fractional branches |
|---|---:|---:|---:|
| 3+5 | 31 / 145 | 28 / 132 | 2,604 |
| 4+4 | 20 / 114 | 19 / 106 | 1,801 |
| total | 51 / 259 | 47 / 238 | 4,405 |

The single-subtree step enumerates26,486 choices with107,667 new collision alternatives;63,615 rejected, leaving44,052 finer branches. The earliest pair step has335,470 potential pair choices across those branches, of which214,828 are actually tested before first compatible relaxation or exhaustion;187,294 fail. 2,507 branches require no earlier pair. 14,011 entire single-subtree branches are rejected, leaving30,041. These are exact finite necessary tests with all shape/quotient inputs recovered from the earlier replays, not an arbitrary exponent search. The two extra wrappers expose their complete surviving atlases and the prior replay defaults retain the original results. The numerical frontier remains open; D>=23 unchanged.

**Matched general controls.** [Subtree strictness controls](../code/single-subtree-strictness-controls.cjs): 3,000 generated arbitrary rational positive/zero forests,75,945 omitted-set supermultiplicative comparisons;1,356 capped forests with exact r-query all-unit criterion,26,672 strict-omission witness checks,1,326 earliest raw strict-position checks. On874 collected-capped cases three random earlier cancellation witnesses occur, all tied incomparable subtree omissions. Explicit p=2 whole-unit and p=3 prefix-unit forests also pass the first raw cancellation identities. The exact enumeration for rank seven is independent of these random controls. No unrestricted intrinsic-complexity result or fixed-target solve is asserted.

## 152. Uniform all-unit tetranomial obstruction by edge stripes and finite equality atlas (1 January 2027 UTC)

**Exact-state / cross-lane synthesis and existing-idea audit at `d0d4ade2e084ff7fc0876abe22cbf56b39b9df0d`.** Checked THEORY.md, both indexes, prior rank packet §§124,136–141,144,148–149, continuation §151, canonical asymptotic §§17.152,159,165,168, saturated forest §§53,60–65, state §§66–70, and pinned [first fractional closure](../code/first-fractional-reverse-closure-replay.cjs), [earliest subtree pair](../code/earliest-subtree-cancellation-replay.cjs), [reverse denominator envelope](../code/reverse-denominator-essential-generator-replay.cjs) replay dependencies (blobs `a0d3f361dd1a33f7dc3063211b3030ce05c97faa`, `c98cc97991b7e8a77fc9d58c7792a8cc6fe71df2`, `405ddc3258145add75dcb18d581e3549bc19498f`). Prior §136–141 resolves a unit-first trinomial/two-chain child, not a general four-term factor; §144 treats symmetric four-term support, and §148 gives the common reverse denominator envelope. Strict synthesis: any factor with all nonconstant coefficients unit has a positive integral degree ratio and a forced full-depth terminal congruence for its word stripes. Use these to bound depths for a general all-unit tetranomial against <=24 occupied opposing positions, then exhaust all algebraically distinct finite word-label equality patterns without bounding numerical exponents. All cases fail; apply the resulting unit-mask cap to the three-chain shapes. No fixed target or new unrestricted intrinsic lower bound.

### All-unit-side integral ratio and inverse stripe theorem

Let H=AB be positive almost-unit in the canonical prime-reciprocal model. Suppose
```
A=alpha+sum_(a in S) X^a, alpha=u/p^h in (0,1), p does not divide u,
e=max S, |S|>=2,
B_0=v/p^k, f=deg B.
```
All positive A coefficients are one, while those of B need not be. The reversed A has only one fractional coefficient at deficit e with depth h, hence its sole essential reverse generator is (e,h). By §148 and canonical Newton homothety, k=hJ and f=Je with J a positive integer. This conclusion uses no assumption on the strict-gap regime of a single chosen positive coefficient.

Set F=p^h A, G=p^k B and M=p^(h+k). Canonical §17.165 gives the full inverse
```
G == v * R mod M,  R=sum_(j=0)^J (-p^h/u)^j (sum_(a in S) X^a)^j.
```
All longer words vanish at this precision. Because actual G coefficients lie in [0,p^k]⊂[0,M), R's nonzero residue support is *exactly* B's occupied support, independent of the unknown p-unit v.

Define the positive-letter deficit polynomial T(Z)=sum_(a in S) Z^(e−a), with constant1. For 0<=d<e, the label je−d lies in the j-th end stripe, greater than (j−1)e, so a word reaching it needs at least j letters. Exactly j-letter words contribute count C_(j,d)=[Z^d]T^j, and all longer words have price at least h(j+1). If C_(j,d) is nonzero modulo p^h, its valuation is <h; therefore the inverse residue has exact valuation hj+v_p(C_(j,d)) below h(j+1). For j<J each such position is forced occupied in B. At j=J the entire top stripe has no longer-word contributions. Since the top at d=0 must have G_f=p^k, its congruence fixes the common p-unit multiplier; every d<e satisfies
```
G_(f−d) == p^k C_(J,d) mod p^(h+k),
C_(J,d) in {0,1} mod p^h.
```
A coefficient residue 1 is exactly a unit B coefficient; all other nonzero residues (including p-units other than1) are impossible by the coefficient cap.

In addition, for any positive difference d=a'−a between letters of A, B_(f−d)=0. At f+a the term A_a B_f=1 precludes the extra positive term A_a' B_(f−d). Thus C_(J,d)==0 mod p^h for every such d. In particular let δ=e−second-largest(S)>0. It is the smallest nonzero deficit of T, so C_(J,δ)=J. Hence
```
p^h divides J.
```
Every pure-axis B position je (0<=j<=J) is forced, and for 1<=j<=J with p^h not dividing j the position je−δ is forced. The two families are distinct, so
```
|supp B| >= 2J+1−J/p^h. 
```
These are exact stripe bounds for arbitrary all-unit positive-letter sets, not only trinomials. The forward inverse supplies their digits, and the reverse envelope supplies the integral ratio.

### Complete tetranomial stripe screen

Specialize to p=3, A=alpha+X^s+X^t+X^e, 0<s<t<e, and |supp B|<=24. The preceding inequality and divisibility leave exactly (h,J)=(1,3),(1,6),(1,9),(1,12),(2,9); h>=3 is impossible. A five-positive non-antichain opponent has <=3*2^3=24 raw ideals, which is the relevant canonical rank-seven 3+5 case (§146 already excludes antichain opponents).

Let δ=e−t, Δ=e−s, rho=Δ/δ>1 and L=e/δ>rho. Then T has normalized deficit support 0,1,rho, and every j-word deficit is l+m*rho, l,m>=0,l+m<=j, with count binom(j,l)binom(j−l,m). The three forbidden top differences are 1,rho,rho−1. Group equal affine labels exactly modulo 3^h. A complete finite stripe atlas is obtained as follows. Sort the rational rho breakpoints >1 where any two distinct forms l+m*rho for l+m<=J, or the additional form rho−1, coincide. Test each singleton breakpoint and one rational representative of each open interval (including the unbounded interval). In such a cell all equalities and orderings are constant. For each ratio representative, sort the possible cut positions L>rho at the distinct word deficits and test their singleton/interval cells. Membership in the open stripe d<L is constant within each such joint cell. Thus the top residues and forced support count are exact throughout, not sampled at chosen integer weights.

| h,J | ratio cells | top-difference rejects (ratio cells) | L cells after difference test | top residue rejects | support>24 rejects | retained |
|---|---:|---:|---:|---:|---:|---:|
| 1,3 | 9 | 2 | 87 | 0 | 0 | 87 |
| 1,6 | 25 | 4 | 933 | 845 | 0 | 88 |
| 1,9 | 57 | 2 | 5,075 | 0 | 5,019 | 56 |
| 1,12 | 93 | 6 | 13,805 | 44 | 13,761 | 0 |
| 2,9 | 57 | 6 | 4,809 | 4,593 | 216 | 0 |

[Exact stripe replay](../code/all-unit-tetranomial-stripe-replay.cjs) uses only small exact rational cross-products and modular multinomial coefficients. It excludes J=12 and h=2 uniformly; no additional unit-pair collision estimates sampled between cuts are used. Only h=1,J=3,6,9 remain, with u in {1,2}.

### Full inverse by finite word-label equality pattern (no exponent cap)

For each remaining J, form W of all triples of nonnegative letter counts of total <=J+1; evaluate (a,b,c) at (s,t,e). This list covers *every* word label used in the finite inverse, plus every label needed to check the full product FG. The algebra of inverse residue collection and exact product checking depends only on equality of these finitely many labels, not on their numerical magnitudes. In particular order between distinct labels is irrelevant after enforcing positive s<t<e, because every inverse word has length <=J and exponent <=Je.

Let D be all primitive signed differences of distinct forms of W, retaining only rows with a solution s<t<e, s>0. The possible true difference span generated by actual equalities in W has dimension 0,1 or2 (orthogonal to the nonzero weight vector). Enumerate:
* rank0, a single generic injective code;
* rank1, every primitive row in D, quotient by that row; equality of W forms in the quotient is then exactly actual equality for this rank;
* rank2, every pair of independent rows in D. Cross products span the actual weight direction; retain positive strictly increasing primitive triples and deduplicate.

This is a complete algebraic pattern atlas even if all numerical weights have arbitrarily large common scale or magnitude. A rank1 row is feasible in the ordered positive cone precisely when its transformed coordinates on (s,t−s,e−t) have opposite signs. For rank0/1, use a balanced radix linear encoding of projected integer count vectors of total <=J+1; the base exceeds twice their coordinate bound, so no unintended fiber merging enters the arithmetic. For rank2 use the exact primitive triple. The enumeration is a finite form-difference computation, not a scan of numerical exponents.

For each pattern and u=1,2 collect R modulo 3^(J+1) from all count triples with j<=J, using exact signed modular multinomial coefficients. Reject residue support>24 or coefficient valuation>J. The top pure-axis residue fixes v modulo3. Lift v through all J base-three digits, retaining a prefix modulo3^m only if for every nonzero inverse residue R_y=3^b r_y (r_y a 3-unit),
```
v*r_y mod 3^min(m,J+1−b) <= 3^(J−b).
```
Every actual v must pass these prefix-cap checks. The pure-axis coefficients at je have exact valuation j: at the minimum length j the only representation is j copies of e, and longer words have higher price. At each successive lift a pure axis supplies a nonzero known lower residue and forces at most one next digit by its cap; nevertheless the implementation branches over all three digits and never assumes uniqueness. For each full surviving v compute G_y=v R_y mod 3^(J+1) and the exact integer product FG in the same quotient, requiring constant uv and each other occupied coefficient exactly 3^(J+1). By positivity the latter test also enforces the coefficient cap by monic transport.

[Full inverse equality replay](../code/all-unit-tetranomial-full-inverse-replay.cjs) output:

| J | primitive rows | row pairs | positive primitive triples | generic / line / triple tests (both u) | support rejects | prefix rejects | exact product rejects | survivors |
|---|---:|---:|---:|---|---:|---:|---:|---:|
| 3 | 45 | 990 | 165 | 2 / 90 / 330 | 0 | 299 | 123 | 0 |
| 6 | 255 | 32,385 | 4,273 | 2 / 510 / 8,546 | 9,049 | 9 | 0 | 0 |
| 9 | 700 | 244,650 | 29,255 | 2 / 1,400 / 58,510 | 59,911 | 1 | 0 | 0 |

No top-residue/valuation reject was needed beyond the support and prefix tests in these three h=1 lanes; maximum surviving prefix width one. Independent equality-partition controls on2,499 positive triples (some far beyond the cofactor range) compare actual and symbolic label groups in both directions:1,701 rank0,180 rank1 and618 rank2 identities pass. The proof of coverage is the form-difference span, not the finite controls. Thus **no canonical ternary strict-constant almost-unit product has an all-unit positive tetranomial factor with an opposing support of at most24**, uniformly in exponent and zero budget. The assertion is for this prime-reciprocal polynomial model, not the general real-scalar fairness problem.

### Rank-seven chain3 cap and exact replay

For a three-positive chain its four raw ideal positions are strictly ordered and injective; all three positive raw coefficients cannot be unit by the theorem. In the surviving 3+5 non-antichain shapes the opposing raw support cap is24. Thus a three-chain factor has raw unit count at most two. This uniform scalar exclusion supplies a new necessary mask cap in the §151 branch sieve. The [chain-unit-cap replay](../code/rank-seven-chain-unit-cap-replay.cjs) reuses the callable §147 screen and *retests all possible earliest-pair alternatives*, not merely the earlier representative witness, for each of the five affected shapes. The prior default replay behavior is preserved with the optional cap unset.

Across14 minimum modes and2,793 candidate subtree-collision branches before the earliest-pair sieve,1,681 are rejected and1,112 retained. There are17,616 exact pair tests with16,504 failures (including the87 branches without an extra pair requirement in the cap tests). The five shape tuples and14 modes still remain as conservative obligations, but their first-fractional branch count falls from154 to113. Other shape lanes are unchanged. The full univariate frontier therefore has47 shapes,238 modes and4,364 original first-fractional branch obligations after this stronger universal scalar theorem. D>=23 remains unchanged. No fixed exponent calculation.

## 153. Larger-factor fractional reserve and sole-essential edge catalogue (1 January 2027 UTC)

**Swarm / cross-lane synthesis and prior-idea audit at `59c0d0a5cb39aef3657fcb3957bc6fdaae52fb49`.** Inspected all763 active thread records across16 pages, including19 ordinary project chats and one Work, none with supported sends. Checked THEORY.md, both indexes, canonical §§17.152,159,165,168, saturated §§53,64, state §§66–70, prior literal §§105,138,147–150, continuation §§151–152 and the [projective-order](../code/zero-gap-trinomial-projective-edge-replay.cjs) and [chain-cap](../code/rank-seven-chain-unit-cap-replay.cjs) dependencies (blobs `872be24b0ff47161af89d248ce91be822aa5ba95`, `6d806f7be7712ce75fbad1f1b937010f50431d9f`). Section 148's common reverse essential generators and §152's all-unit ratio congruence are prior; §138's projective residual order is reused. Strict extension: the larger nonbinomial factor of any canonical odd-prime reciprocal almost-unit pair necessarily has at least two fractional positive coefficients. For a single nonconstant fraction the sole-essential case has a particularly small exact residual catalogue. No fixed target.

### Larger side cannot have only one positive fraction

Let A,B be nonbinomial monic positive factors of strict constants in a canonical prime-grid almost-unit product. Write degrees e,f, reduced constant depths h,k, slope λ=h/e=k/f. Suppose A has exactly one fractional nonconstant coefficient, at r with reduced depth q; reverse deficit δ=e−r. In A's reverse denominator envelope the only possible essential generators are (δ,q),(e,h), with the first always essential. Either (e,h) is essential, in which case by §148 B must have a reverse coefficient at deficit e of reduced depth h, or its envelope is generated by (δ,q) alone.

If e>f then e is not a B position, so the second alternative is forced. Endpoint equality in §148 implies
```
e=m δ, f=n δ, h=m q, k=n q, λ=q/δ, integers m>n>=1, m>=2.
```
Both reverse factors have all depth costs bounded by q floor(i/δ), strictly below the Newton line at nonmultiples of δ. Thus the single common edge variable Z represents deficit δ, and the reverse residual factor of A is
```
P(Z)=1+w Z+u Z^m in F_p[Z], w,u nonzero,
Q(Z) of degree n with Q(0)=1, P Q=1+c Z^(m+n), c nonzero.
```
This follows by scaling at each multiple jδ by p^(q j) and reducing mod p; every contribution off the δ lattice lies strictly above the common Newton line, and every occupied positive nonterminal output coefficient is integral, so these vanish on the edge. All positive coefficients of A other than its designated fraction and endpoint constant are unit, so their reverse edge residues are zero.

If n<=m−2, the residual interior coefficient at n+1 is w Q_n≠0 (the Z^m term cannot yet contribute), contradiction. Thus n=m−1, with Q_j=(-w)^j for j=0,...,m−1. If m>=3, at m+1<=2m−2 the only term is u Q_1, nonzero, contradiction. Hence e=2δ, f=δ, r=δ, m=2,n=1. The first fractional reverse position of B is δ=f, by the shared envelope or §147. Therefore B has **all** positive coefficients unit, its depth k=q>=1 and the larger/smaller degree ratio is2. The all-unit-side top-stripe theorem §152 applies to B since it is nonbinomial: p^k divides2. At every odd prime this is impossible. The p=2 exceptional depth k=1 and ratio2 are only necessary, not a sufficiency claim.

If the larger A had no positive fraction, its sole essential reverse generator (e,h) would force f to be a positive multiple of e by §148, also impossible. Equal-degree nonbinomial factors are excluded by the earlier §105 opposing first/top row argument. Therefore **for canonical odd-prime pairs the larger factor has at least two strictly subunit positive collected coefficients, in addition to its subunit constant**. In particular a factor with exactly one positive fraction is necessarily the smaller side; if it has an essential endpoint (e,h), the opposing reverse support must include deficit e with matching depth h. No raw coefficient injectivity, bounded zero budget or fixed target is required.

### Uniform sole-essential catalogue on the smaller side

When A is smaller, e<f, the one-positive-fraction sole-generator alternative still has e=mδ,f=nδ,h=mq,k=nq with n>m>=2. The same reverse edge trinomial P=1+wZ+uZ^m has a complementary polynomial Q as above. Necessarily n>=m−1, and its first m coefficients at indices0,...,m−1 are the nonzero residues (-w)^j. Each residual position consumes a distinct actual B term. Further every positive occupied Q position has an earlier predecessor by step1 or m (otherwise its coefficient would contribute alone to a forbidden interior product row). If |supp B|<=M then m<=M and n<=m(M−1). This is a uniform semigroup cap independent of scalar depth q or actual exponents.

For p=3,M=24, the [exact replay](../code/larger-factor-fractional-reserve-replay.cjs) enumerates m=2,...,24 and the four choices of w,u. Use §138's already-proved projective return: the class of Z in (F_3[Z]/P)^× has a first return to a nonzero scalar, and exactly its multiples are permissible lengths m+n; the unit group is used also for reducible P. Search the first return only through 24m by multiplying a reduced residue by Z. For each allowed length N=m+n, n>m, compute Q by its constant-one recurrence and check exact product and support<=24. Of92 trinomials,20 have such a return;110 larger-opponent multiples,56 fail support and54 remain. Their m values are only2,3,4 (respectively36,12,6 profiles) and largest n is35. The catalogue is *necessary* in the sole-essential mode, not a sufficient full-grid factorization; the other mode has the compulsory shared deficit e and depth h. Thus a single-positive-fraction shape can branch over explicit finite residual edge ratios or an additional geometric equality.

### Consequences for shape capacity

The larger factor with n collected positions has at most n−3 unit coefficients, rather than n−1 (constant and two positive strict coefficients excluded). Apply this in both possible degree orientations to saturated §64's usual bound floor((mn+pq+1)/2), with raw-root concentration and collected-size caps. The same finite replay imports the exact §152 atlas, keeping a shape only if at least one orientation has relaxed maximum>44. This rules out the complete three-plus-five tuple `(())() + ((()()()))`, cap44 in both orientations. Five further tuples are proved to require B larger (four from3+5 and one from4+4), which are saved as orientation constraints for subsequent exact geometry. The proof lets the larger-side coefficient count be used independently of any guessed numerical degree ordering. Total remaining univariate shapes46, minimum modes237, and4,363 first-fractional branch obligations, all conservative. D>=23 unchanged. No unconditional integer complexity or fixed exponent claim.


## 154. Universal singleton cuts and degree-oriented fractional reserve in the exact quotient (1 January 2027 UTC)

**Bounds / existing-idea and proof-overlap audit at `ef6c1364890fb9795c562dc97b0e5777910f2b32`.** Read THEORY.md, both topical indexes, canonical asymptotic §§17.152,159,165,168 and §18.3, saturated forest §§53,64, previous frontier §§105,145–150, and continuation §§151–153. Read the exact dependencies [first-fractional reverse closure](../code/first-fractional-reverse-closure-replay.cjs), [strict-grid mirror and leaf deficit](../code/strict-grid-mirror-and-leaf-deficit-replay.cjs), [strict boundary subtree](../code/strict-boundary-subtree-replay.cjs), [chain-unit cap](../code/rank-seven-chain-unit-cap-replay.cjs) and [larger-factor reserve](../code/larger-factor-fractional-reserve-replay.cjs). The stem count in §18.3, raw common-root concentration, collected prefix closure (§147), full earliest-pair disjunction (§151) and shape-only degree cap (§153) are prior. **Strict extension:** characterize the labels universally immune to raw ideal collisions, extract compulsory raw units from the known collected-unit prefix, and apply the larger-side two-fraction reserve inside every exact partial quotient, rather than only at shape level.

### Universal singleton cuts (arbitrary finite poset)

Let P be a finite poset, J(P) its order ideals, and w all strictly positive real vertex weights. The weighted ideal sum of I is w(I). Then I is a singleton fiber **for every** positive assignment w if and only if I is comparable by inclusion with every ideal J. Equivalently, every vertex of I is below every vertex outside I (an ordinal-sum cut, with empty and full cuts included).

Proof: comparable distinct ideals differ by nonempty positive weight and cannot collide. Conversely if J is incomparable with I, both X=I\\J and Y=J\\I are nonempty. Assign weight |Y| on X, |X| on Y, and 1 elsewhere; then w(I)=w(J). For the cut equivalence, if x in I and y outside I with x not <=y, the principal ideal down(y) contains y but not x, so is incomparable. Conversely if all inside vertices lie below every outside vertex, any ideal containing an outside vertex contains I, and all others are subsets of I. The positive integer counterassignment works without any magnitude bound; this is a characterization of universal singleton support, not of singleton support for a particular quotient.

For a positive rooted forest the nontrivial cuts are initial segments of its common unary stem, including the first branching vertex if there is one (or the entire chain if it never branches). A forest with multiple roots has no nontrivial cuts. This refines the §18.3 unary-stem ideal count with a converse about weight-independent collision exclusion.

In the canonical reciprocal almost-unit pair, every occupied reverse position strictly before the shared first fractional deficit has collected coefficient exactly one (§147). Whenever such a position is supplied by an ordinal-sum cut, its **raw** coefficient must be one, regardless of any unmodeled further weight identifications. Therefore every exact candidate raw unit mask must contain these compulsory cuts; for the complementary factor every relaxed eligible-unit superset must also contain them. A general incomparable label is not compulsory merely because its partial quotient currently has multiplicity one.

### Degree-dependent exact cap

As in §147, retain original positive weight coordinates after imposing all mandatory equations by fraction-free projection. Every coordinatewise nonnegative nonzero degree difference certifies its sign on the positive cone. If the projected leading difference is identically zero, the canonical nonbinomial pair is impossible by §105; otherwise retain both signs when undetermined, intersecting with §153's shape-level possible orientations. This is a necessary sign screen, not a claim that every remaining orientation has positive solutions.

Write M_A,M_B for raw ideal counts and m,n for actual collected support sizes. Let a be the size of an exact candidate raw unit mask of A, b an upper bound on B's compatible raw units. Each raw unit occupies its own actual collected position by positivity. Under the orientation A larger, §153 implies a<=m−3 and the collected unit caps are
```
p <= min(m−3, a+M_A−m),
q <= min(n−1, b+M_B−n).
```
For B larger swap roles and truncate b at n−3. Together with the singleton-product count of §145 and the two collected-support bounds of saturated §53, these are valid under further collisions. A known compulsory raw unit outside a selected mask or allowed superset excludes that branch. If the larger factor has an upper bound smaller than four collected positions it is impossible. If a (or B's compulsory unit count) exceeds the larger-side support bound minus three it is impossible.

For implementation m<=m_max and n<=n_max are the §147 prefix-deficient support caps. Evaluate the collected bounds at these maxima: mn+p(m)q(n) is nondecreasing in each support size since the cap min(m−j,a+M_A−m) falls by at most one per unit increase, while q<=n; likewise mn−max(m,n)+1 is nondecreasing. For B larger the truncated raw cap min(b,n−3) is nondecreasing, so using its value at n_max is conservative. The raw-singleton bound uses only an upper bound on compatible raw unit pairs. Maximize the minimum over all retained orientations and unit masks. No unproved simultaneous attainment of relaxed caps is used.

### Exact finite replay

[Replay](../code/rank-seven-oriented-reserve-replay.cjs) starts from §153's full retained branch atlas, including its shape orientations, preserves the chain-three raw cap, and re-enumerates **every** earliest-pair alternative until a compatible relaxation is found. A previous stored pair witness is not assumed unique. The optional reserve parameters leave the historical §147 default output identical. Weight sums, projection products and balanced-radix label bounds are checked for safe integer arithmetic; composite label encodings use BigInt.

| partition | shapes | minimum modes | first-fractional obligations | strict group branches | subtree branches |
|---|---:|---:|---:|---:|---:|
| 3+5 | 27 | 131 | 2552 | 3107 | 21728 |
| 4+4 | 18 | 105 | 1793 | 2136 | 6548 |
| total |45|236|4345|5243|28276|

From29,642 prior subtree-collision branches,1366 are eliminated;111,729 alternative-pair tests (83,453 failures) suffice to cover all necessary disjunctions, with2,484 branches requiring no extra pair. The entire removed shape is `((()()))+(()())()`. Independent controls enumerate all increasing-parent forests on1–6 vertices (873), testing19,688 ideals:1,945 ordinal-sum cuts match universal singleton status and17,743 explicit positive integer collision witnesses cover every other ideal. This general poset lemma is proven directly, not inferred from the controls. Rank-seven univariate obligations decrease from46 shapes,237 modes,4363 first-fractional branches to45,236,4345 respectively. The D>=23 and d_+>=7 bounds remain unchanged; no fixed-exponent or unconditional intrinsic-complexity conclusion.


## 155. Newton-edge fractional reserve and exact single-fraction chain branching (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `7bfd1131571c1b504d01af6cedf610b6c7dbc854`.** Checked THEORY.md, integer-complexity and arithmetic-trees indexes, canonical asymptotic §§17.152,159,165,168, §18.3, fixed-defect rank shells, sparse digit chambers, ranked residue windows, saturated forest §§53,64, previous §§138,147–150 and continuation §§151–154. Read [projective residual order](../code/zero-gap-trinomial-projective-edge-replay.cjs), [all-unit tetranomial exclusion](../code/all-unit-tetranomial-full-inverse-replay.cjs), [strict boundary subtree](../code/strict-boundary-subtree-replay.cjs), [chain-unit cap](../code/rank-seven-chain-unit-cap-replay.cjs), [larger-factor reserve](../code/larger-factor-fractional-reserve-replay.cjs), and [oriented reserve](../code/rank-seven-oriented-reserve-replay.cjs) dependencies. The Newton residual identity and periodic mandatory support charge in §138, sole-essential menu in §153 and degree-oriented unit cap in §154 are prior. **Strict extension:** transfer each nonzero residual edge coefficient into a mandatory strictly fractional collected coefficient, and transfer the complete one-positive-fraction disjunction to actual quotient geometry for every rank-seven three-chain branch, allowing exact extra relations instead of numerical exponent bounds.

### Edge support is a fractional reserve

In a canonical positive prime-reciprocal monic almost-unit factor B of degree f, with depth k>0, write its reverse coefficients b_d=B_(f−d), so b_0=1. The Newton edge has positive slope λ=k/f; by canonical §17.152 the reduced p-denominator depth of b_d is at most λd. At every d with λd integral, the edge coefficient is the reduction of p^(λd)b_d modulo p. If this reduction is nonzero and d>0, then the valuation is exactly −λd<0 and hence 0<b_d<1. The bound b_d<=1 comes from monic transport in the positive product. For d=f this is the strict constant; every other such d is a strictly fractional nonconstant position. This is a direct consequence of the classical Newton-edge identity already used in §17.152, not a new residual-factorization theorem.

If a residual factor has R nonzero coefficients (including both endpoints), a B support of size n therefore contains at least R−1 subunit coefficients, so its collected unit count and raw unit count are each at most n−R+1. The raw count bound follows because a raw unit cannot share its collected position with any other positive raw coefficient. This holds for arbitrary rank and multiple exposed components under the corresponding common Newton slope, not just the present univariate chain census. In a two-factor product it strengthens saturated §53's support cap using the actual residual support, not merely a lower bound on total B support.

In particular, in §153's sole-essential mode with single positive fraction on A, the reverse residual cofactor Q has precisely the given support of indices j, and each nonzero j>0 forces a B fractional position at deficit jδ of depth jq. Thus the compatible B raw and collected unit menus lose at least |supp Q|−1 positions (or three from §153 if stronger). The shared-essential-endpoint alternative instead forces one additional fractional B label at deficit e with depth h, distinct from the first fractional deficit δ and the strict constant f.

### Complete conditional branch menu in the three-chain

For A a three-positive chain its four ideal positions are universally singleton by §154. The earlier §152 exclusion limits it to at most two raw coefficient-one positions. The reverse first fractional omission mask U is either4 (last vertex) or6 (last two); mask7 (all three) would mean all three positive coefficients were unit and is excluded. If U=6, the top and its immediately preceding position are both unit and A has exactly one positive fraction. If U=4, either only the leading term is unit (two positive fractions), or precisely two terms are unit (one positive fraction). Branching on the exact raw mask size therefore exhausts the possibilities. Only for the one-fraction branch is the larger orientation of A forbidden; the two-fraction branch retains both prior feasible orientations.

In the one-fraction branch e<f, put δ=w(U). By §153 either the endpoint (e,h) is essential, so B has a proper nonempty omission V' with w_B(V')=e, carrying a collected fractional coefficient, or there are integers m,n with e=mδ,f=nδ,h=mq,k=nq and a residual profile P=1+wZ+uZ^m, Q of degree n. For p=3 and |supp B|<=24 the exact catalogue in §153 covers every such profile; deduplicating by (m,n,nonzero Q-deficits) leaves27 patterns from54 entries. The non-antichain five-vertex opponent has at most24 raw ideals. Each pattern whose support exceeds the actual raw ideal cap is impossible. In the shared-endpoint case branch over **all** proper nonempty upper sets V', imposing e=w_B(V'). In the sole case impose the two linear equalities e=mδ and f=nδ. These equations have positive homogeneous integer weights as variables and never require numerical exponent cutoffs.

The additional mandatory B fractional deficits are tested in the original positive coordinate cone after the fraction-free projection and the collective unit-prefix closure. A projected nonzero coordinatewise one-sign difference cannot vanish with positive weights. Reject if **every** B omission fails this necessary equality test for a required deficit. If a projected omission is already identically equal to a mandatory fractional label, it cannot supply a raw unit coefficient in any completion. Other potential equalities remain relaxed; we do not claim that independently possible fractional supports are simultaneously realized. For the sole case set the B loss to max(3,|supp Q|−1) in §154's two support caps, and require exact A unit mask size2. The larger-side fractional reserve is applied at the support-size maximum as in §154; increasing the loss parameter does not change the monotonicity argument.

### Exact replay

[Exact branch replay](../code/rank-seven-single-fraction-edge-replay.cjs) imports the §154 atlas and replays all prior earliest-pair alternatives for every affected chain-three fine branch. Every candidate either uses the two-fraction mode, all shared endpoint omissions, or every sole residual pattern; surviving witnesses are relaxation witnesses only, not unique mathematical cases. Unaffected shapes are copied unchanged. The callable shared screen gains optional exact two-side/scaled equality rows, mandatory fractional reverse labels and a larger-side loss parameter. Historical default §147 and §154 outputs are unchanged.

Five affected shapes,14 minimum modes,914 prior subtree-collision branches:3712 earlier-pair visits,953 two-fraction screens,66,306 shared-endpoint screens,78,247 sole edge screens. First compatible relaxation witnesses comprise109 two-fraction,693 shared-endpoint and11 sole-edge cases. Of914 fine branches,101 are excluded;813 remain. The entire shape `((()))+(()()()())` is excluded; four affected shapes with13 modes and96 first-fractional obligations survive, with all other shapes unchanged. Across both partitions **44 shapes,235 minimum modes,4329 original first-fractional obligations** remain, down from45,236,4345. The residual controls check all54 profiles against the exact modular product and construct648 positive bounded reverse coefficient arrays over varying slopes/spacings,24,744 positions and8424 mandatory strict edge coefficients; every reserve inequality passes. These arrays test the local transfer, not realizability of the full rational almost-unit product. The proof is by valuation and the complete branch disjunction, not by numerical experimentation. D>=23 and d_+>=7 remain unchanged. No fixed target or unrestricted intrinsic integer complexity assertion.


## 156. Essential reverse two-letter stripes with arbitrary integral letters (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `5d2a373c45129afcfe0dece8ee6a43fa2c6fc46c`.** Checked all764 active records in16 pages, including the20 project chats (19 ordinary, one Work); zero supported sends. Read THEORY.md, both indexes, saturated forest §§53,64, canonical asymptotic §§17.152,165,168, state §§69–70, older frontier §§136–138,147–150 and continuation §§153–155. Read [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs) and [single-fraction edge replay](../code/rank-seven-single-fraction-edge-replay.cjs). Section 136's forward min-price signed path digits, §137's forward two-letter strict-gap stripe, §148's reverse common max-plus envelope, and §153's endpoint-essential disjunction are prior. **Strict synthesis:** compute exact leading digits in the reverse endpoint-essential mode even with arbitrarily many additional zero-depth positive-index letters, and transfer these forced fractional coefficients to the actual quotient. This is a specialization of formal inverse valuation rather than a new Newton-edge factorization theorem.

### Mixed endpoint stripe

Let p be any prime. Suppose P(Z)=1+... is a rational polynomial whose only positive-index coefficients with negative p-valuation occur at deficits δ and e with 0<δ<e; write them w/p^q and u/p^h with p-units w,u and q,h positive integers. All its other coefficients are p-integral (possibly zero and of arbitrary sign). Assume the endpoint is essential, i.e.
```
h > q floor(e/δ).
```
Let H be a series with H_0=1 and p-integral coefficients through the indices under consideration, and Q=H/P. Then for every integer j>=1 with jδ<e, the coefficient Q_(jδ) has depth jq and
```
p^(jq) Q_(jδ) = (-w)^j mod p.
```
For every j>=0 with jδ<e,
```
p^(h+jq) Q_(e+jδ) = (-1)^(j+1) (j+1) u w^j mod p.
```
Here the scaled coefficient is p-integral. Hence the mixed coefficient has **exact** depth h+jq whenever p does not divide j+1, and strictly smaller depth otherwise.

Proof: expand P^(-1) as the signed ordered-word sum over nonconstant letters and multiply by H. At jδ<e no endpoint letter fits. The unique deepest count uses j copies of δ and no other letters or positive H index; every other term has fewer such copies. At e+jδ<2e at most one endpoint letter fits. Any word without it has depth at most q(floor(e/δ)+j)<h+jq. Words with one endpoint have at most j δ-letters and reach that depth only if all j occur, leaving no length for any other letter or positive H index. Exactly j+1 ordered placements of the endpoint contribute, each with sign (-1)^(j+1) and leading digit u w^j. All shallower terms vanish after scaling. This accounts for all cancellations at the claimed depth without assuming anything about the other integral letters. The same argument works for arbitrary signed integral-prefix factors and does not require a normalized forest.

### Canonical consequence and safe quotient transfer

In the one-positive-fraction A smaller branch of §153, reverse P=A*, H=A*B*. The latter is integral at every index strictly below e+f because its only fractional coefficient is at full reverse degree. Since f>e, all the stripe indices above are <2e<e+f. If the endpoint (e,h) is essential, all hypotheses hold: δ is the sole positive fractional position of the reverse factor, and the strict inequality is precisely essentiality against the earlier δ generator. Thus B must contain each positive jδ<e and each e+jδ with jδ<e and p not dividing j+1 as strictly fractional reverse coefficients. In particular for odd p, **f>=e+δ** and the coefficient at e+δ has depth h+q. If f=e+δ, comparison of constant depth k=h+q with common slope k/f=h/e forces q/δ=h/e (the sole fraction is on the common Newton line).

For M raw B ideals these mandatory deficits consume distinct actual collected positions, in addition to its top at deficit0. If their number is L, B has at most n−L collected or raw unit coefficients when its actual support size is n; if f exceeds the largest mandatory deficit, the strict constant contributes another independent loss. This is the same unit-reserve mechanism as §155, now from reverse depth prices rather than solely residual Newton-edge support.

In the exact partial quotient we need not guess δ,e numerically: j=1 always has jδ<e, since e−δ is the positive forward fractional position. For larger j retain a certified maximum J where e−jδ is coordinatewise nonnegative and nonzero in the original positive weights after projection. All smaller positive j then satisfy the strict condition as well. Checking j through M is sufficient for this conservative screen (a true longer stripe already exceeds the raw support cap once 1+J>M). For p=3 always include e and e+jδ for 1<=j<=J with j+1 not divisible by3, as well as jδ through J. Require equality-compatible raw B omissions, eliminate projected exact matches from raw unit eligibility, and add the constant loss if the projected f−largest deficit is strictly positive. Unlike the previous balanced-radix codes for raw-label sums, the new targets can lie outside the raw coordinate box before they are forced compatible; compare their vectors exactly for unit exclusions, not a possibly aliased radix integer. Mixed-sign comparisons are retained as possible further identifications, never assumed realized. This is a necessary relaxation with exact equality-replay branching, not a sufficiency result.

### Exact replay

[Essential stripe chain replay](../code/rank-seven-essential-stripe-replay.cjs) imports §155's full remaining fine-branch atlas. Every affected earliest-pair alternative and every one-fraction alternative is reconsidered, not merely the last surviving witness. For all four affected shapes/13 minimum modes,813 fine branches give3763 pair visits,554 two-fraction,70,698 shared-endpoint and83,713 sole-edge screens. In total146 fine branches are excluded, leaving667; first compatible witnesses are109 two-fraction,547 shared-endpoint and11 sole-edge cases. The original first-fractional branch census is unchanged at44 shapes,235 modes and4329 obligations, but the nested strict-collision alternatives in the affected lane fall from238 to228 and subtree alternatives from813 to667. Other lanes are unchanged.

Independent exact rational inverse controls over p=2,3,5,7, varied δ,e and strict depth gaps, and both constant-one and nontrivial integral H-prefixes, give3456 profiles,8160 pure-stripe valuation/digit checks,9528 nonzero mixed-stripe checks and2088 predicted leading cancellations. All pass, including1728 integral perturbations. The proof of the stripe is the ordered-word valuation argument, not the finite controls. Historical §147 and §155 replay outputs remain unchanged when the optional stripe screen is off. D>=23 and d_+>=7 unchanged; no fixed target or unrestricted intrinsic integer-complexity assertion.


## 157. Complete essential slope dichotomy and bounded residual primitive geometry (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `30abfaf17c2cde149a2439a187107406e0d9d11b`.** Checked all764 active records in16 pages, including20 project chats (19 ordinary, one Work), zero supported sends. Read THEORY.md, both indexes, canonical asymptotic §§17.152,159,165,168, saturated forest §§53,64, state §§68–71, previous §§124,136–138,148 and continuation §§153–156. Read [prime inverse quotient](../code/first-fractional-reverse-closure-replay.cjs), [essential stripe](../code/rank-seven-essential-stripe-replay.cjs), [zero-gap projective edge](../code/zero-gap-trinomial-projective-edge-replay.cjs) and [sole-generator catalogue](../code/larger-factor-fractional-reserve-replay.cjs) dependencies. Prior §124 uses predecessor relations for positive forest geometry; §136–137 give forward inverse strips; §138 gives projective-return residual support; §148 gives the reverse essential edge semigroup; §156 gives the first mixed reverse stripe. **Strict synthesis:** handle all successive mixed reverse stripes for a strict slope difference, force exact integer degree ratios and Lucas exclusions, and prove a support-only bound on primitive residual trinomial geometry over a finite field, without any forest positivity assumption for that residual lemma. These give completely finite necessary menus for both alternatives of the previously unrestricted endpoint-essential mode.

### Strict endpoint slope

In the canonical smaller factor A with exactly one positive strict coefficient, reverse P=A* has nonintegral coefficients at δ and e only, with depths q,h and p-unit numerators w,u. In the endpoint-essential alternative h>q floor(e/δ). The Newton line implies hδ>=qe. First assume strict hδ>qe. By the §148 common envelope and equality of the larger factor's constant depth with h f/e, its degree f must be a sum of generators on the common edge. Only e is on that edge here, so
```
f=J e, k_B=J h, J>=2.
```
Set L=ceil(e/δ)−1>=1, so exactly j=0,...,L satisfy 0<=jδ<e. At reverse index t=k e+jδ with k>=0, j<=L, t<e+f, the maximum depth in the exact inverse word sum is kh+jq. At most k endpoint letters fit. Words using k−l endpoint letters, l>=1, have at most j+floor(l e/δ) δ-letters, hence depth bounded by
```
(k−l)h+(j+floor(l e/δ))q < kh+jq.
```
Among words with k endpoint letters, reaching the indicated depth forces exactly j δ-letters, consuming all length. No integral positive-index P letter or integral positive H index can contribute at the maximum. As in §156 the normalized digit is therefore
```
p^(kh+jq) B*_(ke+jδ) = (-1)^(k+j) binom(k+j,j) u^k w^j mod p.
```
For k=j=0 read the coefficient as one. In all other cases a nonzero digit forces precisely that positive fractional depth; a zero digit only implies leading cancellation. The proof applies to arbitrary additional integral P letters and arbitrary integral H prefix. In particular at k=J and j=1,...,L these are beyond B's degree but below the product degree, so every such binomial must vanish modulo p. By Lucas's criterion (equivalently there is no carry in adding k and j), the smallest positive j with binom(J+j,j) nonzero modulo p is p^v_p(J+1). Consequently
```
p^v_p(J+1)>L.
```
For k=0,...,J−1 retain all j=0,...,L with p-unit binomial; the corresponding deficits are pairwise distinct as jδ<e. Add k=J,j=0 (B constant). If there are R retained deficits including zero, then |supp B|>=R and its raw/collected unit counts are at most |supp B|−R+1. With opposing support cap M, J,L<M since the pure endpoint and pure δ positions always occur. This is a uniform degree-free finite menu. For p=3,M=24 the exact nine (J,L,R) rows are:
```
(2,1,5) (2,2,6) (5,1,10) (5,2,12) (8,1,15)
(8,2,18) (8,3,24) (11,1,20) (11,2,24)
```
No inference of existence is made for these rows.

### Zero slope difference: support-only primitive bound

Now hδ=qe in the endpoint-essential case. Let g=gcd(e,δ), E=e/g, D=δ/g; gcd(E,D)=1 and 2<=D<E, since D=1 would make the endpoint dominated by δ words. The common edge depth per g is integral by Bezout. All on-edge B positions, including its degree f, lie in the g lattice: by the exact inverse expansion an edge term must use only the two edge letters and its entire length (any positive integral-index letter or H coefficient lies strictly above the depth/slope bound). Write F=f/g>E. The §17.152 residual product is then
```
(1+w' Z^D+u' Z^E) Q(Z)=1+c Z^(E+F)
```
over F_p, with w',u',c nonzero, Q_0=1, deg Q=F and |supp Q|<=|supp B|<=M.

**Primitive bound for arbitrary field binomial quotients.** Suppose the displayed polynomial identity holds over any field with 1<=D<E and gcd(D,E)=1 and at most M nonzero Q positions. Then E,D<=M and F<=(M−1)E. Proof: at every positive support position t of Q, the coefficient at t in the product is zero, so the recurrence Q_t=−w'Q_(t−D)−u'Q_(t−E) gives at least one nonzero predecessor. Choose one per position. Recursing to0 gives a nonnegative two-letter count label (a_t,b_t) with a_t+b_t<=M−1, t=a_t D+b_t E; in particular F<=(M−1)E.

Form the bivariate polynomial Qhat(X,Y)=sum_t Q_t X^a_t Y^b_t and multiply by 1+w'X+u'Y. Each resulting formal monomial has nonnegative count coordinates with sum<=M. If distinct formal monomial labels never identify under (X,Y)->(Z^D,Z^E), the binomial identity implies the bivariate product itself equals 1+c X^a Y^b with a+b>0. But substituting Y=−(1+w'X)/u' makes the left zero and the right nonzero: if a>0 its constant is1, and if a=0,b>0 its term of degree b is nonzero, in every characteristic. Contradiction. Thus two distinct formal labels identify, giving a nonzero relation rD+sE=0 with |r|,|s|<=M. Coprimality yields (r,s) a nonzero multiple of (E,−D), proving E,D<=M. This argument works with cancellation in Q and does not assume actual positive rational coefficients, forest ranks or no accidental numerical label equality. It is a residual-field extension of the positive predecessor method in §124.

For the canonical case p=3,M=24 enumerate all coprime 2<=D<E<=24 and nonzero w',u'. Use projective order from §138: Z is a unit in the residual quotient by the trinomial (its constant is1), exactly the multiples of its projective return order yield scalar powers. Enumerate return through M E, all allowed N=E+F with F>E, and compute constant-one Q exactly by recurrence. Reject |supp Q|>M. Of624 trinomials,24 have a return,66 larger multiples tested,48 fail support,18 survive; deduplication by (E,D,F,nonzero residual positions) produces9 patterns, with E only3 (12 profiles) or4 (6 profiles), F<=35. These bounds are complete by the support-only predecessor argument. All nonzero residual positions except zero force fractional coefficients as in §155. An independent direct recurrence over every allowed F compares12,420 support-bounded candidate products and obtains exactly the same18 profiles, independent of the return-order enumeration.

### Exact quotient transfer

[Catalogue and independent controls](../code/rank-seven-essential-slope-catalogue.cjs), [branch replay](../code/rank-seven-essential-slope-replay.cjs). The endpoint-essential branch now has two exhaustive subcases instead of an unrestricted shared deficit: strict (force f=J e and Lδ<e<=(L+1)δ, with mandatory k e+jδ deficits), or equal slope (force D e=E δ and D f=F δ with mandatory residual deficits jδ/D). In either case retain the required shared B endpoint-deficit omission e by considering every proper nonempty upper set of B that could realize it. Use exact scaled linear equalities in the existing quotient, sign-relaxed scaled inequalities, equality-compatible raw omissions for every compulsory strict label and the correct unit loss. In the rational deficit jδ/D comparisons multiply all actual B omission vectors by D; do not round any deficit or use a sampled numerical geometry. Exact vector coincidences forbid raw units; possible further identifications are conservatively retained. The separate sole-generator and two-positive-fraction modes from §155 are unchanged. Old essential-stripe screens remain preliminary necessary conditions, not selected prior witnesses.

From the four chain-three shapes/13 modes and667 retained fine branches,4280 earliest-pair alternatives are examined.581 two-fraction screens,88,442 preliminary shared screens,14,623 strict-slope profile screens,14,197 equal-slope screens and106,377 sole-generator screens. Exactly338 fine branches are excluded,329 remain; first compatible witnesses are109 two-positive-fraction,183 strict-slope,16 equal-slope and21 sole-generator. The chain-three original first-fractional obligations decrease from96 to84. Across both partitions **44 shapes,235 modes,4317 original first-fractional obligations** remain. Independent controls:576 exact Lucas comparisons,234 signed prime-rational inverse profiles over p=2,3,5 with additional integral letters and integral product perturbations,1938 nonzero stripe leading-digit comparisons and600 predicted cancellations all pass. Historical §147 and §156 outputs are unchanged with the optional profiles disabled. These test the proof's arithmetic; neither menu is a sufficiency assertion for canonical coefficient realization. The general D>=23 and d_+>=7 bounds remain unchanged. No fixed-exponent work.


## 158. Full residual collision rank and simplex-minor primitive bounds (1 January 2027 UTC)

**Literature / cross-lane synthesis and existing-idea audit at `5f74d4c54f45dd716d86e7d2a199e35e4bf2a8ad`.** Read THEORY.md, both topical indexes, canonical asymptotic §§17.152,165,168, saturated forest §§53,62–64, state §§66–68,71, canonical weighted normal form, previous §§124,136–138,148 and continuation §§153–157. Checked [local predecessor relation replay](../code/local-predecessor-relation-replay.cjs) and [essential slope catalogue](../code/rank-seven-essential-slope-catalogue.cjs). Prior §124 gives full projected local relation rank for *positive forest* geometry under its raw collision hypotheses, §157 proves the field-residual trinomial bound with two generators, and §138 gives the projective-period support charge. The present strict extension is an all-cardinality residual-field collision-rank theorem, with a determinant bound from the difference body of the count simplex, and a shortest-predecessor refinement. It applies even when signed residual words cancel. No publication-priority claim.

### Primary literature comparison

| primary source | established input | distinction here |
|---|---|---|
| [Gao, Absolute Irreducibility of Polynomials via Newton Polytopes (J. Algebra 237, 2001)](https://doi.org/10.1006/jabr.2000.8586), [author PDF](https://www.math.clemson.edu/~sgao/papers/polytope_irr.pdf) | Classical product Newton-polytope Minkowski identity and irreducibility consequences. | The identity is not new; here the quotient is forced by bounded predecessor count-label relations rather than specified exponents. |
| [Eisenbud–Sturmfels, Binomial Ideals](https://arxiv.org/abs/alg-geom/9401001), especially their Laurent lattice framework | Lattice/character descriptions of binomial ideals on a torus. | We use a saturated quotient of a count-label lattice and prove its dimension by a binomial product; no ideal primary-decomposition theorem or algebraic closure hypothesis is needed. |
| [Grenet, Bounded-degree factors of lacunary multivariate polynomials](https://arxiv.org/abs/1412.3570) | Exponent-geometric reductions for bounded-degree factorization in characteristic zero. | Here a bounded primitive degree is itself deduced from complementary support over an arbitrary field; this is a different sparse feasibility interface, not that bit-complexity result. |

The convex-geometric and lattice ingredients are standard. The new combined implication below is independently proved, including the precise comparison with §157.

### Field residual theorem

Let K be any field and
```
P(Z)=1+sum_(i=1..r)c_i Z^a_i,   0<a_1<...<a_r, c_i!=0,
Q(0)=1, |supp Q|=m<=M,
P Q=1+c Z^N, c!=0.
```
Assume both factors nonconstant when discussing reciprocal support monoids; the bound also allows Q=1. Set d=gcd(a_i). Then

1. The positive Q support is generated by the positive P shifts. Conversely the positive P support is generated by the Q shifts if Q is nonconstant, so their generated monoids and gcds agree.
2. There are r−1 independent *integer count-label collision rows*, each with sum of positive entries at most M and sum of absolute negative entries at most M; their span has kernel exactly the primitive positive exponent ray.
3. Each primitive exponent satisfies
```
a_i/d <= M^(r−1).
```
Writing E=deg P/d and F=deg Q/d gives F<=(M−1)E and N/d<=M^r. For fixed finite field, r and M this is a finite primitive residual catalogue with no external exponent bound.

**Sharper parameter:** let h be the maximum shortest predecessor distance from 0 to any Q support position in the directed graph of support steps by one P shift. The relation-row, primitive exponent and degree bounds hold with M replaced by h+1, where h<=m−1. This distance may be much smaller than the support count.

Proof: for each positive Q position t<=deg Q<N, the vanishing product row gives Q_t=−sum_i c_i Q_(t−a_i). Some earlier term is nonzero, so choose one predecessor. Choose, for example, a shortest predecessor path to each t recursively (arbitrary choices give the unrefined bound), with count label v_t in N^r and sum(v_t)<=h. Its evaluation at a=(a_i) is t. The reverse argument gives the other monoid inclusion if Q is nonconstant, since deg P<N. For Q=1 the product forces r=1 directly.

Consider formal polynomials
```
P_hat(X)=1+sum_i c_i X_i,
Q_hat(X)=sum_t Q_t X^v_t.
```
Their product labels lie in (h+1)Δ_r∩Z^r, where Δ_r=conv(0,e_1,...,e_r) is the standard simplex. Group the (r+1)m input product labels by their actual exponent x; compare each with one representative in that group. Let L be the rational span of all such difference rows, clearly contained in the kernel of evaluation at a. For the integral lattice quotient use its saturation L∩Z^r. The quotient is a free abelian group of rank r−dim L (the quotient is torsion-free by saturation). Its Laurent group algebra over K is a domain. Within the finite product label set, equality in the quotient is exactly equality of actual scalar exponents, since every true equality is represented in L and L is in the evaluation kernel. Thus after mapping into this Laurent group algebra the product is a binomial.

The Newton polytope of P_hat in the quotient has the origin and the images of all basis vectors among its support. They remain distinct because their numeric evaluations are distinct, and they span the quotient, so its dimension is r−dim L. The product polytope is a nondegenerate segment. The classical Newton-polytope Minkowski identity gives that each factor polytope has dimension at most one: translating P's polytope by any point of Q's polytope embeds it in the product segment. For completeness the identity follows by choosing a generic real linear functional exposing unique maximizing terms in each factor; their product is uniquely maximal and cannot cancel in a field, and continuity gives the support-function equality in every direction. Hence r−dim L<=1. Since evaluation is nonzero, r−dim L>=1, proving exact rank r−1, independent of which predecessor paths were chosen. This argument survives all cancellations at nonvertex labels and does not transfer a real-coefficient positivity premise to a residual finite field.

### Improved cofactor bound via simplex difference body

Every relation is the difference of two count labels of total length at most K_0=h+1. In particular the row divided by K_0 belongs to Δ_r−Δ_r=conv{e_i−e_j:0<=i,j<=r}, taking e_0=0. Choose r−1 independent rows and form the resulting (r−1) by r matrix A. Its primitive null direction is obtained by signed maximal minors, then divide by their common gcd. By multilinearity, the determinant of any selected square minor of A/K_0 is a convex weighted sum of determinants of rows chosen from the projected vectors e_i−e_j. Any square matrix built from such rows has determinant 0,+1 or−1: after restriction each row either has at most one unit entry, allowing induction by expansion, or has two opposite unit entries, in which case row sums are zero. This is precisely the elementary incidence-matrix total-unimodularity argument. The bound 1 on each normalized maximal minor therefore implies
```
|cofactor_i(A)| <= K_0^(r−1).
```
Since the actual primitive positive ray is the cofactor vector up to sign and gcd, each a_i/d obeys this bound. The top Q path has at most h steps and each at most a_r, so F<=hE; hence N/d<=K_0^r. The determinant bound is optimal for the ambient row difference body (take multiples of distinct coordinate rows), not claimed sharp for actual binomial factors. For r=2 it recovers precisely §157's E,D<=M without a separate bivariate substitution. For r>=3 it gives a complete relation-rank statement beyond the single nontrivial collision, which by itself would not bound all primitive coordinates.

### Algorithmic/canonical consequences

Given P,Q support, compute shortest predecessor labels in increasing Q support order by testing each of the r shifts against the known earlier positions. Collect at most (r+1)m product rows, eliminate by exact rational or fraction-free integer elimination, take r−1 independent rows and their signed maximal minors. This certifies the primitive exponent vector and the local bound even if residual coefficient signs cancel. The predecessor graph has O(rm) candidate arcs; row sizes are bounded by h+1 rather than numerical exponents.

For a finite coefficient field and fixed r,M, enumerate increasing primitive a_i up to M^(r−1) and c_i in K^*. The unit Z in K[Z]/(P) has finite projective order; test scalar returns only through M^r and enumerate all their multiples, reconstructing each Q by inverse recurrence and retaining |supp Q|<=M. This is finite and complete for the residual identity (and §138's periodic support reduction remains applicable with any P). It is not a polynomial-in-log M complexity claim. In a canonical Newton-edge interface, residual support is bounded by the actual opposing collected support or the raw ideal count; consequently these menus bound the primitive edge geometry for *any* number of fractional edge letters, and each nonzero residual label beyond zero consumes a strict fractional coefficient as in §155. Off-edge positive labels and integral coefficients are not automatically constrained to the same lattice; no unproved transfer to arbitrary declared formula weights or intrinsic complexity is made.

### Independent exact replay

[Residual collision-rank replay](../code/residual-binomial-collision-rank-replay.cjs) enumerates1607 constant-one polynomials over F_2,F_3,F_5 of several bounded degrees, reconstructs4509 actual binomial products by independent finite recurrence, and computes13,527 exact count-label certificates (first, last, and shortest predecessor choices).702,525 bounded row checks,13,527 full-rank checks,37,233 exact cofactor/primitive-ray comparisons and37,125 reciprocal predecessor checks all pass;3945 certificates involve four or more positive P letters. In2643 product cases the shortest-depth cap is strictly smaller than raw support size. A separate 7000 difference-simplex integer determinant controls across dimensions1–7 agree. The proof covers unbounded actual exponents and arbitrary fields; the finite controls verify the certificate construction only. This is a general theory refinement; no fixed exponent computation. The literal frontier D>=23 is unchanged.


## 159. Hall fractional-support reserve and mandatory unit-product exclusion (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `e43b73b5a682b83e644fd7e4e993f0be21768d2e`.** Read THEORY.md, both topical indexes, canonical asymptotic §§17.152,159,165,168, fixed-defect rank shells, sparse digit chambers, ranked residue windows, saturated forest §§53,64, state §§66–71, previous §§145–150 and continuation §§153–158. Checked [first-fractional reverse closure](../code/first-fractional-reverse-closure-replay.cjs), [essential-slope catalogue](../code/rank-seven-essential-slope-catalogue.cjs), and [essential-slope replay](../code/rank-seven-essential-slope-replay.cjs). Section 145's raw unit-pair singleton restriction, §147's collected unit-prefix closure, §154's compulsory raw unit cuts and §§155–157's mandatory fractional deficit lists are prior. The other prior matching tools (canonical early ordered-pair matching, saturated block grouping) address different matching graphs. **Strict extension:** a compulsory-support transversal with an exact minimum charge against each relaxed raw-unit set, and addition of compulsory symbolic fractional labels to the product's unit collision test, even before assigning them to particular raw ideals.

### General fractional support assignment

Let B be a supplied positive rational factor with raw positive contributions indexed by a finite set I (for a forest, its order ideals), grouped by actual exponent. Its collected coefficients are bounded above by1. Suppose a structural proof gives a list T of distinct mandatory collected labels with strictly subunit positive coefficients. The actual exponent is a linear form of positive weights; each mandatory label is given by a linear form on the same unknown weights. Work in a partial equality quotient preserving every imposed true identity. After clearing the common scale for rational target labels, possible equality T_i = label(J) is necessary only if the projected difference is identically zero or has mixed coordinate signs; an all-one-sign nonzero difference cannot vanish on positive remaining coordinates. This is a relaxation, not an assertion of existence in the positive cone.

Construct a bipartite graph between T and I with all such equality-compatible edges. If a raw contribution is certified unit, or its projected label is a known collected-unit prefix position, it cannot represent a required fractional target and may be removed from this graph. Likewise two distinct mandatory targets whose projected linear forms have already become identical make the branch impossible. **Every actual realization supplies a matching covering T:** choose one raw contribution in each required collected support fiber; distinct targets have disjoint fibers, and every raw contribution in a strict collected coefficient is itself strictly subunit. Thus Hall deficiency is a valid impossibility certificate, even when every individual target has an equality-compatible raw label. We use ordinary augmenting paths, with no claim that the graph's perfect matchings solve the full simultaneous weight equations.

Let S be any relaxed upper set of possible raw unit contributions (e.g. the allowed common-root unit menu conditioned on the exact opposing raw unit mask). Let R=|T| and let ν_out be the maximum matching size using only right vertices outside S. If the full graph has a T-saturating matching, the **minimum number of S vertices required by any such matching is exactly R−ν_out**. The lower bound is immediate. For equality, begin with a maximum matching on I\\S. It extends by augmenting paths to a full matching in the whole graph: a path ending at an unmatched right vertex never unmatches any previously matched right vertex, only changes partners. The retained ν_out outside vertices cannot increase beyond the maximum possible, so a full matching with precisely R−ν_out inside vertices is obtained. Consequently the actual raw-unit count satisfies
```
U_B <= |S|−(R−ν_out).
```
Every inside representative is necessarily strict and cannot be an actual raw unit. This is exact for the relaxed matching problem, and a necessary upper bound for the arithmetic realization even if further raw terms in those fibers must also be strict. It strengthens the previous independent marker test without enumerating all matching assignments. A maximum bipartite matching needs O(|T| × number of edges) using elementary augmentations. It depends only on the candidate graph and S, so repeated unit-menu comparisons can be cached if helpful. This result applies to arbitrary finite positive raw formulas with the supplied coefficient cap and linear exponents; no intrinsic complexity claim.

### Unit product excludes all mandatory fractional pair sums

In a positive product H=A B whose collected coefficients are at most1, if A has coefficient1 at a and B coefficient1 at b, then their product contributes exactly one at a+b. Every other distinct pair of collected positions with positive product must avoid that label. In particular for each required strict B label t and **every** positive raw A term at x, one must have
```
a+b != x+t.
```
The fractional B position cannot equal the unit position b, so these are necessarily distinct collected pairs (regardless of whether x shares a collected position with a). This is not limited to already collected raw label identities: if the two sides become identically equal as linear forms in the partial quotient, the actual pair is impossible, even if t is not yet associated with one particular raw B term.

For implementation form the exact vector set of x+t for all raw A positions and required B targets in reverse-deficit coordinates. If a selected A raw unit plus a known B collected prefix unit belongs to that set, reject that exact A unit-mask branch. An otherwise eligible B raw unit candidate may also be discarded if any selected A raw unit yields equality with that set. For residual profiles with denominator scale D as in §157, multiply raw reverse labels by D and compare integer vectors exactly, rather than rounding or using a radix encoding outside its coordinate box. Then construct the relaxed B root menu S from the remaining compatible raw units and apply the matching charge. The lower bound from the charge is independent of where the other non-unit contributions lie. Existing prefix-deficient support count reserves and §154's orientation bounds are retained: using the smaller feasible cap for raw units in the monotone collected-support formula is safe.

### Rank-seven transfer and matched checks

[Replay](../code/rank-seven-fractional-hall-replay.cjs) imports §157's full fine-branch atlas, re-enumerates every prior earliest-pair alternative and the complete strict-slope, equal-slope, sole-essential and two-fraction disjunction. Its callable quotient screen optionally applies the matching and symbolic pair restrictions after equality closure. It does **not** assume a previously stored witness uniquely characterizes the remaining branch. The historical §147 and §157 outputs were independently rerun and are unchanged when the option is off.

For the four prior three-chain shapes/13 minimum modes,329 fine branches give1406 pair visits,563 two-fraction,26,119 preliminary shared,5023 strict-slope,4626 equal-slope and30,127 sole-generator screens. Exactly26 fine branches are excluded and303 remain; first successful relaxation witnesses are109 two-positive-fraction,156 strict-slope,18 equal-slope and20 sole-generator. The entire shape `((()))+(()()())()` is excluded. Affected original first-fractional obligations fall from84 to80. Across both partitions **43 shapes,234 modes,4313 original first-fractional obligations** remain. Other lanes unchanged.

Independent controls enumerate1500 small bipartite graphs and all their injective assignments, including337 Hall-deficient graphs with nonempty individual neighbor sets;923 feasible graphs, all minimum-cost comparisons pass,495 with strictly positive matching charge. Separately 2000 positive finite coefficient-product fixtures (905 satisfying the cap),17,229 unit/strict pair checks with1026 exact clashes; every identified clash forces a coefficient above1. These control the combinatorial implications, not existence of every relaxed arithmetic profile. The general D>=23 and d_+>=7 bounds remain unchanged; no fixed exponent.


## 160. Exact mandatory fractional-label completion and rank-decreasing quotient search (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `a32c0a7b2c701506ce015648f59e3f1c20c0d25b`.** All764 active records across16 pages inspected, including20 project chats (19 ordinary, one Work), zero supported sends. Read THEORY.md, both indexes, canonical asymptotic §§17.152,159,165,168, saturated forest §§53,64, state §§66–73, previous §§145–150 and continuation §§153–159. Checked [first-fractional reverse closure](../code/first-fractional-reverse-closure-replay.cjs), [fractional Hall replay](../code/rank-seven-fractional-hall-replay.cjs) and [essential slope catalogue](../code/rank-seven-essential-slope-catalogue.cjs). State §67 already proves general row-obligation rank search, §66 gives a complete collision atlas, and §159 gives the compulsory fractional support matching relaxation. Thus the search paradigm itself is prior. **Strict synthesis:** complete the actual mandatory fractional-support equalities within each surviving finite residual profile, reapply all arithmetic-tree bounds at every new equality, and use simultaneous primitive-normalized exact projection to keep the computations small. This excludes modes that survive individual compatibility and full Hall matching. No fixed exponent.

### Equality completion theorem for mandatory labels

Let the supplied raw coefficient labels form finite linear forms L_1,...,L_M in unknown strictly positive weights, and suppose the arithmetic theory mandates distinct collected labels T_1,...,T_R (after multiplying each target and candidate by the same nonzero positive denominator factor). Represent a partial quotient by exact imposed homogeneous equality rows; actual positive solutions are a subset of the original positive-coordinate cone satisfying those rows. In this quotient:

- an identically equal target/candidate pair already witnesses that target, independently of remaining weight identifications;
- an all-one-sign nonzero difference has no positive solution, hence cannot be its witness;
- any other difference is only *potentially* satisfiable, not guaranteed.

The prior §159 Hall graph can reject impossible simultaneous injective assignments, but even a full matching does not impose the equalities defining its edges. The exact finite completion procedure chooses any unresolved target, preferably the one with fewest remaining candidate raw labels, and branches on imposing each candidate difference as a genuine equality. After each split rerun the complete quotient closure (old raw product identities, mandatory unit-prefix closure, known strict labels, Hall reserves, degree orientation and collected cardinality screens). If any necessary test fails, that branch is closed. Otherwise, continue until every target has at least one identically equal raw label. Every actual realization of the initial branch belongs to at least one of these children: pick a raw term from the actual target fiber. Its equality cannot be one-sign impossible, and the prior necessary screens preserve it. Conversely completion certifies the required labels in every positive solution of the remaining quotient, not existence of those positive solutions, any prescribed scalar coefficients, or absence of further collisions. At no point are numerical exponent magnitudes guessed.

**Termination:** each newly selected equality has a nonzero projected row, so increases the rank of imposed equality rows by at least one. Along any branch having a positive solution the rank is bounded by the initial weight dimension minus one. Hence all completion paths are finite, even when the number of mandatory target labels is larger than the weight dimension. Choosing the smallest candidate list affects runtime only. A terminal branch is such that every target is represented, or impossible by the necessary screens; we never reject a branch solely because the stored witness from a prior relaxation failed.

### Exact scaled rows and normalized projection

For a shared strict-slope profile of §157, required B reverse labels have forms k e+jδ. For equal-slope profiles they are jδ/D, and for sole-essential profiles jδ. A completion equation can therefore be written as a short signed sum of the original raw weight forms:
```
k w_A(full)+j w_A(U) − D w_B(O)=0
```
with the appropriate k,j,D for that target (in the strict profile D=1). Here U is the first fractional omission of A and O is the selected B omission. The full original form is retained when adding rows; this avoids imposing an equation only on a sampled geometry. If a target numerator and denominator have large common factors, the same denominator scale is used in its equality and all equality-compatible candidate tests.

For numerical exactness, given a nonzero equality row r with positive pivot r_i, replace each current weight form v by r_i v−v_i r. For tuples satisfying r·weights=0 this scales its value by the same positive factor, preserving all sign-based exclusions and every homogeneous equality. Divide r by its integer gcd first. Compute all projection products exactly with BigInt, then divide the entire projected family (all raw weights, common minimum and fractional deficit) by their joint positive gcd before converting to checked safe integers. This common normalization preserves all linear relations and comparisons; separate per-form normalizations would not be sound. Original positive coordinates remain nonnegative-domain basis variables, so the one-sign sign rejection remains necessary. Every conversion and subsequent arithmetic is guarded. This representation is a computational implementation of the earlier exact rank closure, not a new assumption about the positive cone.

### Exact rank-seven transfer

[Mandatory completion replay](../code/rank-seven-mandatory-completion-replay.cjs) starts from §159's remaining fine branches. For every earliest-pair alternative it retests the two-positive-fraction mode (unchanged), preliminary essential endpoint row, all strict/equal-slope profile choices from §157, and the sole-essential catalogue. For a final mandatory fractional profile, branch over unresolved target label equations as above. Only stop at the first surviving complete relaxation for that fine branch; record its explicit completion rows as **one** witness, not a unique actual geometry or a comprehensive terminal atlas. If that witness later fails a further arithmetic constraint, all completion alternatives must be reconsidered. The conditional catalogue and Hall masks are never treated as sufficient for exact scalar coefficient realization.

Three affected chain-three shapes and12 prior minimum modes,303 fine branches. The profile replay visits1412 earlier-pair alternatives,636 two-fraction screens,27,373 preliminary shared screens,6575 strict-profile and6498 equal-profile tests,32,162 sole-profile tests. Completion itself performs51,953 exact screen calls,592 unresolved-target splits and6718 equality-edge visits;51,251 calls close, maximum completion depth2. Among303 input fine branches,84 are excluded;219 retain a complete relaxation. Their first successful modes are109 two-positive-fraction,89 strict-slope,6 equal-slope and15 sole-generator. The affected minimum-mode count falls from12 to7 and first-fractional obligations from80 to65. Across both partitions **43 shapes,229 minimum modes,4298 first-fractional obligations** remain. All unaffected branches are copied unchanged. Historical §147 and §159 results are unchanged with the optional completion disabled.

Independent exact general-input controls:500 symbolic requirement fixtures with dimensions2–4,56,768 small positive weight evaluations,4695 satisfying all target-support requirements. Every such actual assignment lies in a terminal branch of the exact rank search;2485 search nodes,1370 terminal branches,1985 added-row visits and maximum depth3. The controls test coverage rather than prove that every projected terminal quotient admits positive weights. This finite replay further narrows the established canonical rank-seven problem; D>=23 and d_+>=7 remain unchanged. No fixed numerical target.


## 161. Unit-shifted fractional complement rows and chain-profile reserve (1 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `5347a15d443bb04f948b343c852d7ea88b04230c`.** Read THEORY.md, both indexes, canonical asymptotic §§17.152,159,165,168, fixed-defect rank shells, sparse digit chambers, ranked residue windows, saturated forest §§53,64, state §§68–74, older frontier §§132,144,146–148 and continuation §§153–160. Checked [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs) and [mandatory completion](../code/rank-seven-mandatory-completion-replay.cjs) dependencies. Prior §147 provides the complementary first fractional reverse row, §146 removes reflected supports, §§153–157 classify one-positive-fraction degree/edge profiles and §§159–160 use their mandatory labels. **Strict extension:** the remaining nonleading unit of a one-positive-fraction tetranomial forces an additional fractional reverse label of the opposing factor, with an exact complement equation and a depth incompatible with all the already-required edge or strict-slope labels at the same position. A second shifted complementary coefficient is compulsory in a certified short-unit-prefix subcase. These are real scalar/prime-grid statements, not guessed numerical exponents.

### Universal mixed complement row

Consider a canonical positive almost-unit product A B of nonbinomial monic factors, opposite strict constants, common Newton slope, and odd reciprocal prime p. Assume the smaller A has four collected terms and exactly one positive fractional (nonconstant) coefficient. In reverse notation write
```
P=A*=1+Z^ε+a Z^δ+α Z^e,
Q=B*, 0<ε,δ<e<f=deg B, ε!=δ,
a=u/p^q, α=v/p^h (reduced, 0<a,α<1).
```
Here h>q because q<=h δ/e and δ<e. All coefficients of P,Q lie in [0,1], and H*=PQ has coefficients0 or1 through every index below e+f. By §147 the shared first fractional reverse deficit is δ,
```
Q_δ=1−a,
Q_ε=0.
```
The second equality follows from the unit contribution P_ε Q_0=1 at ε, which excludes every other positive product contribution. The first follows from the synchronized first fractional row (if the unit ε is earlier then no additional earlier integral pair can contribute at δ).

Set t=ε+δ<2e<e+f. This output row is occupied because P_ε Q_δ=1−a>0. Thus its exact equation is
```
Q_t = a − α b,    b=Q_(t−e) if t>=e, and b=0 otherwise.
```
Indeed the other possible term P_δ Q_ε is zero. If t>=e then t−e<δ, so b is 0 or1 (including b=1 when t=e). If b=0 the right side is a>0 of depth q. If b=1 it cannot vanish, since the reduced depths h>q are unequal. It is nonnegative by positivity of Q and therefore strictly positive, of exact depth h. In either case Q_t<1 as well. The mirror case t=e is excluded by §146 (P has reflected support), so t!=e. Also t<f strictly: t>f would make Q_t=0, and t=f would contradict the depth of Q's strict constant f h/e>h. Thus **the opposing factor contains a new strictly fractional positive coefficient at ε+δ**, with the exact price identity Q_δ+Q_t=1−α b. This gives a complementary scalar equation usable independently of the support sieve.

### New position is distinct from all existing mandatory profile labels

For the one-positive-fraction case every required nonconstant fractional position in §§153–157 is of one of the following kinds.

* Sole essential generator or equal-slope residual edge: depth equals the common Newton slope times the reverse deficit; the first fraction at δ has depth q and the endpoint e has the reference depth h.
* Strict endpoint slope: required label k e+jδ, 0<=jδ<e, with nonzero leading binomial digit (including pure stripes), has depth kh+jq. In the preliminary essential-stripe screen the same statement holds for k=0,1 at its guaranteed labels.

If δ<t<e, any such old required position at t would have depth strictly greater than q (pure earlier stripe j>=2 in the strict case, or larger edge position on the common slope), whereas Q_t has depth q. If e<t<2e, any such old required position has depth strictly greater than h (a mixed strict stripe with k=1 and j>=1, or an equal-slope label beyond e), whereas Q_t has depth at most h. Hence the new strict label cannot equal any of those mandatory positions, even if their symbolic weight forms have not yet been resolved. This justifies increasing the number of required distinct fractional labels and the raw/collected loss reserve by one, not merely appending an additional possibly redundant support check. The proof works for all three profile families and arbitrary opposing rank.

### Second mixed row in the short-unit-prefix case

If 2ε<δ and δ+2ε<e, the first mixed row has Q_(δ+ε)=a. Before δ every occupied Q coefficient is integral unit, so Q_(2ε)=b_2 in {0,1}. At the next occupied output row δ+2ε, exact positive convolution gives
```
Q_(δ+2ε)=1−a(1+b_2).
```
It cannot vanish: if b_2=0 then a<1; if b_2=1 then a=1/2 would be necessary, outside the reduced odd-prime grid. Hence it is strictly positive and less than one. Its exact depth is q because 1+b_2 is a p-unit at odd p. It is distinct from the first mixed label and, by the preceding argument at deficit in (δ,e), from all older mandatory profile labels. This forces another fractional reserve under the two strict inequalities. If b_2=1 it also gives the strict scalar restriction a<1/2. These two implications are not asserted at p=2 or when the prefix assumptions fail.

### Exact chain profile implementation and replay

[Unit-shift mixed-row replay](../code/rank-seven-unit-shift-mixed-replay.cjs). For a three-positive chain in the one-positive-fraction mode the omitted first fractional mask U is4 or6; the other nonleading unit mask is6 or4 respectively. Recover ε from that complementary chain mask and append required reverse deficit δ+ε to every mandatory profile list. Reject a known reflected equality t=e or any coordinatewise-certified f<=t. Increment the fractional loss reserve; require a second strict target δ+2ε only when both short-prefix inequalities are certified by the partial quotient. In edge profiles with denominator scale D multiply the mixed target by D together with all raw B omission labels. Store its equality row as a short signed combination of e,δ,ε and B's omission form in §160's rank-decreasing completion. Since the new labels are known mathematically distinct from all profile labels, the Hall reserve and symbolic unit-exclusion apply simultaneously. The two-positive-fraction mode is left untouched. Prior stored relaxation witnesses are not assumed exhaustive; all earliest-pair and scalar-profile possibilities are reconsidered, and any surviving completion rows are one witness only.

The three affected chain shapes/7 prior minimum modes and219 fine branches give975 earlier-pair visits,459 two-fraction tests,18,278 preliminary shared tests,4160 strict-profile tests,4122 equal-slope tests and21,420 sole-profile tests. The completion makes32,639 calls,249 splits and2937 added-row visits, maximum depth2. Exactly38 fine branches close and181 remain. Their first relaxation witnesses are109 two-fraction,55 strict-slope,2 equal-slope and15 sole-generator. The entire shape `((()))+(())(())()` is eliminated; affected minimum modes fall7→5 and first-fractional obligations65→60. Across both partitions **42 shapes,227 modes,4293 original first-fractional branches** survive. All other shapes unchanged.

Independent exact coefficient controls enumerate896 ternary prime-reciprocal tetranomial profiles with varying δ,ε,e and depths, construct every compatible integral product prefix through the required row on an exact integer grid, and visit26,442 recursion nodes. All2786 surviving prefixes satisfy the first mixed-row equality and exact depth (2122 with b=0 and664 with b=1), and74 satisfy and verify the second row. These include local reflected-prefix controls but do not claim full canonical factor existence. Historical §147/160 replay output is unchanged when the new option is off. The general D>=23 and d_+>=7 bounds remain unchanged. No fixed target.


## 162. Two-positive-fraction essential-generator trichotomy and middle stripe (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `956ff9c4b2e12dce63eb7350187140a02b3f39e9`.** Checked all764 active records across16 pages, including20 project chats (19 ordinary, one Work), zero supported sends. Read THEORY.md, both indexes, canonical asymptotic §§17.152,159,165,168, saturated forest §§53,64, state §§66–74, previous §§136–138,147–150 and continuation §§152–161. Checked [first-fractional reverse closure](../code/first-fractional-reverse-closure-replay.cjs) and [one-fraction unit-shift replay](../code/rank-seven-unit-shift-mixed-replay.cjs). Prior §148 proves the general shared essential envelope, §153 analyzes a single fractional positive coefficient, §156 supplies an essential two-letter reverse stripe, and §158 bounds the primitive residual degree. **Strict synthesis:** specialize the common essential state to a factor with two positive fractions, with exact compulsory middle stripes and a larger-side restriction on the sole-generator branch. Apply those necessities to the previously unresolved two-fraction three-chain cases, without treating the earlier one-fraction catalogue as exhaustive for a different profile.

### Complete three-case essential state

Let A be a nonbinomial canonical positive prime-reciprocal factor with exactly two strictly fractional nonconstant collected coefficients. Its reverse P has three positive-depth positions: δ<η<e with depths q,l,h>0, the last its strict constant. Other reverse coefficients, when present, are integral units. Let Q=B* have degree f, strict constant depth k, and shared slope λ=h/e=k/f; the reversed product is integral through every index less than e+f. The first generator δ is essential (§148). Exactly one of the following alternatives occurs:

1. **Middle essential:** l>q floor(η/δ). The opposing Q must contain η with exact depth l as well as the common first fractional deficit δ. Its endpoint e may or may not be essential; this case does not require an orientation.
2. **Middle dominated, endpoint essential:** l<=q floor(η/δ) and h>q floor(e/δ). Since η can be replaced by earlier δ words, its insertion does not change the envelope, so the exact same strict endpoint condition holds after its insertion. The common essential generators are δ,e. In particular Q contains deficit e with exact depth h, forcing f>e in the canonical nonbinomial model (equal-degree pairs are excluded by §105).
3. **Sole δ:** l<=q floor(η/δ), h<=q floor(e/δ). Then the complete envelope is q floor(t/δ) for both factors. Endpoint equality with the common Newton slope forces e=mδ, f=nδ, λ=q/δ, h=mq, k=nq for positive integers m,n (m>=2 because e>δ).

This is an exhaustive disjunction on a supplied two-positive-fraction factor, regardless of its other integral letters and raw ideal collisions. No unknown valuations are guessed by treating a weak geometric fit as sufficient.

### Exact early and middle stripes

For every integer j>=1 with jδ<η, Q_(jδ) has exact depth jq and residue (-w)^j after scaling, where w=p^q P_δ mod p. Proof by the pure word argument of §156: neither η nor e fits, and achieving maximum depth consumes exactly j δ letters and leaves no room for an integral letter or positive integral product index. All these positions are below both η and e, hence below e+f.

In case1, for every integer j>=0 with jδ<η and η+jδ<e, the exact normalized residue at the mixed deficit is
```
p^(l+jq) Q_(η+jδ) = (-1)^(j+1)(j+1) u w^j mod p,
u=p^l P_η mod p.
```
Indeed the word price from δ-only is strictly below l+jq by middle essentiality; at most one η fits, and e cannot fit. The unique deepest count has one η and j δ occurrences, with j+1 ordered placements, and no length for any other integral letter or integral product index. This is the local §156 mechanism **strictly before the third generator e**, and thus does not assume the general three-letter inverse has the same two-letter formula beyond e. Each nonzero normalized residue forces a strictly fractional Q coefficient, and these mixed deficits are distinct from the pure earlier ones. At odd p the first mixed shift η+δ is compulsory if it lies below e. In particular if f<η+δ<e that case is impossible.

For case2 both the early δ stripe and the shared e are still compulsory, but there is no claim of the two-letter mixed endpoint stripe from §156: even dominated η can participate in some equal-price words, so ignoring it at those later indices could be unsound.

### Additional sole-state obstruction for a larger A at odd primes

Assume case3 with e>f. If η lies strictly off the common Newton edge (l<λη), the only nonconstant edge positions of P are δ and e. In the δ-lattice the residual factor is therefore 1+w Z+u Z^m with w,u nonzero, and the opposing residual has degree n<m. The argument in §153 forces m=2,n=1: for n<=m−2 the row n+1 has its unique nonzero w Q_n; for n=m−1 the first n coefficients follow (-w)^j, and when m>=3 the row m+1 has its unique nonzero u Q_1. Thus f=δ and e=2δ, so B has only integral unit coefficients at positive forward positions (its first reverse fraction is its constant). By §152 the all-unit-side scale congruence requires p^k |2, impossible at odd p.

Consequently in case3 when A is larger, η **must lie on the common Newton edge**. Since this edge is generated solely by δ, η=jδ for an integer j>=2 and e=mδ with m>j (in particular m>=3). The residual P now has three positive positions on the edge, at lattice indices1,j,m. By §158 and the available opposing support cap M_B, m<=M_B^2 and n<=(M_B−1)m. In the smaller orientation with η off-edge one obtains the analogous trinomial bound m<=M_B; the coarser bound M_B^2 works in all sole cases. These are necessary integer-ratio constraints, not a claim that every permitted degree ratio has a valid full residual/prime-grid profile.

### Exact two-fraction chain transfer

[Replay](../code/rank-seven-two-fraction-essential-replay.cjs). The three-positive chain with only leading unit has first fractional omission mask4 and next positive fractional omission mask6. Split every surviving two-positive-fraction relaxation into the above three essential cases (split sole further by degree orientation). Reapply the existing early-prefix and Hall tests, count the mandatory mixed and pure deficits certified to be before the next generator in the positive coordinate cone, and complete all required raw B target equalities by §160's rank-decreasing search. In the sole case enforce the integer degree/bound relations when the projected e or f form is already proportional to δ; for the larger orientation check the same for η. If forms are not yet proportional, retain them as relaxed rather than pretend the integer multiple is decided. This deliberately does not claim a completed residual catalogue for all two-fraction cases.

The number of mandatory distinct B fractional labels bounds its raw and collected unit capacity also when A is larger (reserve max(1,number of such labels), with §154's larger-side reserve still applied on A). In case2 restrict directly to B larger. Correctly retain the older one-fraction strict/equal-slope and sole-generator menus for the other exact mask.

For the remaining two affected three-chain shapes/5 modes and181 fine branches,673 earlier-pair visits reproduce the same181 conservative fine obligations. All109 prior two-fraction branches now have a first compatible relaxation in an explicit case:100 middle-essential,3 endpoint-essential/B larger,6 sole δ/A larger; none first survives in the sole-smaller case. The remaining witnesses derive from the previous one-fraction modes (55 strict-slope,2 equal-slope,15 sole). Across both partitions the high-level count is unchanged at42 shapes,227 modes,4293 first-fractional branches. This is a new structural restriction and classification rather than a numerical census improvement. Each stored witness is only one compatible relaxation, not the sole true profile.

Independent replay of1440 exact signed prime-rational three-depth inverse prefixes checks2952 pure digits,1764 nonzero middle mixed digits and162 leading cancellations, including a nonzero third generator and an integral product perturbation. In addition15,732 finite smaller-cofactor trinomial cases over four primes give13 valid residual products, all exactly m=2,n=1, independently matching the algebraic smaller-cofactor argument. The proof of the trichotomy and local depth identities is analytic, not a finite degree assumption. D>=23 and d_+>=7 unchanged; no fixed exponent.


## 163. Larger tetranomial residual catalogue and reflected sole-generator exclusion (1 January 2027 UTC)

**Swarm / cross-lane synthesis and pre-commit existing-idea audit at `44a93fd626a67bbfc93e565a253afeefaa01a89a`.** All 764 active thread records across 16 pages inspected: 20 project chats (19 ordinary, one Work), zero supported sends. Checked THEORY.md (blob 6caebc72344dfd710e0f0cf4b262f38fa3710219), integer-complexity/index.md and arithmetic-trees/index.md, canonical asymptotic §§17.159,165, saturated forest §§53,60,64, reciprocal frontier §§146,148, continuation §§153,157–162, general state §§71–75 and the [two-fraction replay](../code/rank-seven-two-fraction-essential-replay.cjs), [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs), [essential slope catalogue](../code/rank-seven-essential-slope-catalogue.cjs) and [larger-factor reserve](../code/larger-factor-fractional-reserve-replay.cjs). Section 158 bounds primitive degrees in arbitrary sparse residual binomial products, §162 proves that a larger two-positive-fraction sole-generator factor has its middle position on the common Newton edge, and §146 excludes reflected support for genuine canonical nonbinomial pairs. **Strict synthesis:** use the smaller cofactor to sharpen the residual degree bounds and determine the final positive position and coefficient without guessing, then combine the complete ternary catalogue with the independent mirror obstruction. This closes the larger sole-generator case for the entire affected three-chain class. Not a claim about arbitrary tetranomials or unrestricted intrinsic complexity.

### Smaller-cofactor inverse and sharp finite search envelope

Over any field let
```
P(Z)=1+wZ+v Z^j+u Z^m,  1<j<m, w v u !=0,
Q(0)=1, deg Q=n<m, |supp Q|<=M,
P Q=1+c Z^(m+n), c!=0.
```
Since m>n, Q is exactly the initial degree-n truncation of 1/(1+wZ+v Z^j). For 1<=t<=min(n,j−1), its coefficient is (-w)^t, nonzero. If n<j−1, the coefficient at n+1 in the product is w Q_n !=0, a contradiction. Thus n>=j−1 and **j<=M**. Each nonzero positive Q position has at least one nonzero predecessor at distance 1 or j, by the inverse recurrence. Starting from the highest position and following predecessors to zero uses at most M−1 steps; **n<=(M−1)j**.

Write T=(1+wZ+v Z^j)Q. Its degree is n+j with nonzero leading coefficient. The binomial identity reads T=1-u Z^m Q+c Z^(m+n); hence the first nonzero positive position in T is exactly m, with coefficient -u. Consequently **m<=n+j<=Mj**. Given j,w,v,n, generate the inverse recurrence only once, truncate at n, and find that first nonzero row in n+1,...,n+j. This determines m and u exactly. A candidate is valid if m>max(j,n) and all intermediate product coefficients vanish; the top coefficient is u Q_n !=0. This proof gives a complete finite catalogue at any finite field and support cap M, and does not use a numerical bound on the original factor exponents or valuations. The bound is sharper than §158's general degree bound and depends essentially on the smaller cofactor and the smallest edge index being one.

### Ternary M<=24 residual catalogue and mirror transfer

[Exact catalogue and independent product checks](../code/rank-seven-larger-tetranomial-residual-catalogue.cjs). For F_3 with M=24, enumerate j=2,...,24, w,v in {1,2} and n<=23j; discard branches as soon as the number of nonzero inverse coefficients exceeds24. The exact loop visits2780 candidate degrees, considers2116 nonzero admissible terminal prefixes and tests1058 determined products. Precisely46 residual rows pass. Every passing row has
```
n=j−1, m=j+1,
Q=Σ_(i=0)^(j−1) (-w)^i Z^i,
v=(-w)^j, u=w v.
```
The displayed family indeed multiplies to a binomial: P=(1+wZ)(1+vZ^j), Q=(1−(-w)^j Z^j)/(1+wZ). Exhaustiveness for the stated M is the checked finite recurrence, not an asserted all-M or all-prime classification. For instance characteristic two at j=2,m=4,n=3 also admits a non-reflected solution; different primes cannot inherit the ternary census. Independent direct pair-multiplication over p=2,3,5 and caps2–6 checks52,049 tuples with125 matching valid products, agreeing exactly with the first-tail determination method.

Apply this at rank-seven dimension-one binary3+5, with larger three-chain A having two positive fractional coefficients, only the leading unit, and sole essential δ. By §162 its middle η lies on the edge, so the full four-position reverse support is exactly {0,δ,jδ,mδ}; its smaller cofactor's residual support is bounded by its raw ideal count, at most24. The catalogue forces m=j+1, making A's entire support reflected. The genuine nonbinomial opposing factor cannot coexist with such reflection by §146. Thus the larger sole-generator branch is impossible in this class. The smaller orientation, middle-essential (including possible larger A), one-fraction cases and any wider factor with additional off-edge positions are not excluded by this argument. The two competing denominators need not be equal.

### Exact replay of all remaining alternatives

[Updated replay](../code/rank-seven-larger-tetranomial-mirror-replay.cjs) asserts the support cap and catalogue scope and removes only this proved sole-larger alternative. Starting from §162's atlas, re-enumerate all earlier-pair choices, optional one-fraction strict/edge-slope profiles and remaining two-fraction cases; do not interpret the earlier first witness as unique. For the two affected shapes and5 minimum modes, 715 earlier-pair visits and20,338 completion calls (185 splits and1056 added-row visits, maximum depth2) leave175/181 nested fine branches, of which103 have two-fraction witnesses (100 middle,3 endpoint) and72 one-fraction witnesses (55 strict,2 equal-slope,15 sole). All six former sole-larger first witnesses are now eliminated even after the other disjunctions are reconsidered. The affected first-fractional obligations fall60→59. Across the two partitions **42 shapes,227 minimum-root modes,4292 first-fractional branches** survive. No change to the general D>=23 or d_+>=7 bounds; no fixed target.


## 164. Two-generator smaller-cofactor lift and complete larger three-chain exclusion (1 January 2027 UTC)

**Bounds synthesis / existing-idea audit at `1240cd1fcd9647ca3ba5bf6e3a0500bb0fb4a80e`.** Checked THEORY.md (blob 6e2e53ab101740aace0090d707e6382b72b41686), both topical indexes, fixed-defect rank shells, canonical ternary-digit/growth/sparse-factor map, weighted normal form (scope distinction), canonical asymptotic §§17.159,165, prior reciprocal §§146,148, and continuation §§153,158,162–163. Reused the [collision-rank certificate](../code/residual-binomial-collision-rank-replay.cjs), [two-fraction essential cases](../code/rank-seven-two-fraction-essential-replay.cjs), and [smaller-cofactor catalogue](../code/rank-seven-larger-tetranomial-residual-catalogue.cjs). Section 158 gives a quadratic primitive exponent bound for three arbitrary positive residual shifts; §163 gives a linear bound on the second shift when the first primitive shift is one. **Strict extension:** remove the latter assumption using a two-generator label lift, derive a linear primitive box, and exhaust the full smaller-cofactor ternary residual geometry. Combined with endpoint reachability and the minimum/prime-grid obstructions this eliminates *every larger-side orientation* for the affected three-chain, including the previous middle-essential cases. The result is for the specified reciprocal positive model, not an unconditional formula-cost or integer-complexity lower bound.

### Primitive linear-box theorem with no unit-shift assumption

Let K be a field and
```
P=1+w Z^d+v Z^j+u Z^e, 0<d<j<e, w v u !=0,
Q(0)=1, deg Q=f<e, |supp Q|<=M,
P Q=1+c Z^(e+f), c!=0.
```
Since f<e, all positive Q support positions have a predecessor by d or j, with a path to zero of length at most M−1. Thus f<=(M−1)j and Q is the truncated inverse of 1+w Z^d+v Z^j. As in §163, e is the first nonzero positive position of T=(1+w Z^d+v Z^j)Q, and u=-T_e, so e<=f+j. In particular e has a count label (a,b) with a+b<=M in the same two-shift semigroup. Hence gcd(d,j,e)=gcd(d,j)=g.

Give each Q support position t a nonnegative two-dimensional count label v_t of total length <=M−1 by choosing any predecessor path. Lift to K[X,Y]:
```
P_hat=1+w X+v Y+u X^a Y^b,
Q_hat=Σ_t Q_t X^(v_t[1]) Y^(v_t[2]).
```
Evaluation (X,Y)=(Z^d,Z^j) recovers P,Q. The four P_hat labels are distinct and include 0,(1,0),(0,1), whose convex hull has dimension2. If evaluation did not identify any distinct labels among the formal product input pairs, the lifted product would already be a binomial: every coefficient at a degree other than zero and e+f would cancel at that same unique formal label. The Newton polytope Minkowski identity over a field (as used in §158) makes this impossible, since the lifted product contains a translated copy of the two-dimensional P_hat polytope.

Therefore there exist distinct product input labels with equal evaluated exponent. Unshifted input labels (from multiplying by 1,X,Y) have total length at most M. Shifted labels from the term X^a Y^b have length at most2M−1. If both labels are shifted their common (a,b) cancels, leaving two labels of length<=M−1. In all cases the equality difference is a nonzero integral multiple of (j/g,−d/g) and the two absolute coordinate differences are at most2M−1; at least one is at most M (for a mixed pair the coordinate in which the unshifted label is larger is bounded by M). Since d<j,
```
1<=d/g<=M,    d/g<j/g<=2M−1,
f/g<=(M−1)(j/g),    e/g<=M(j/g).
```
This is an all-field theorem. It improves the general determinant-box bound specifically in the larger-tetranomial orientation; it does not require any prior scalar integrality of j/d, and it does not claim these ambient ceilings are sharp for actual factors.

### Complete ternary smaller-cofactor catalogue

[Two-generator catalogue](../code/rank-seven-two-generator-smaller-cofactor-catalogue.cjs). In F_3 with M=24 enumerate coprime primitive pairs 1<=d<=24,d<j<=47 and w,v in {1,2}. Maintain the exact sparse nonzero positive coefficient map of (1+wZ^d+vZ^j)Q for each truncation. Starting at Q=1, its smallest pending positive index is the next nonzero inverse coefficient position; insert its negative coefficient into Q and update the three product terms. There are at most M−1 such insertions per profile. For a candidate stop, the smallest remaining pending position determines e and its negative determines u. Check e>max(f,j) and that adding u Z^e Q cancels every positive row except the top e+f. This enumerates every admissible nonzero terminal coefficient f, not merely a selection of gap lengths. All arithmetic is in the finite field.

Exactly2108 primitive coefficient profiles,48,484 truncations and39,066 determined product candidates give46 valid rows. **Every row has d=1, e=j+1, f=j−1**; they are precisely the §163 catalogue, now proved complete over the whole primitive box. Independent dense inverse/product calculations over p=2,3,5 and M=2,...,5 check42,851 tuples with88 matching products. The larger arbitrary tetranomial theorem is still finite-cap and characteristic-three specific; the linear-box lemma is independent of that census.

### Larger positive three-chain factor is impossible

Let A be the larger of two canonical nonbinomial ternary prime-reciprocal factors; suppose A has exactly four collected positions, its only unit at the leading degree, so the reverse P has support {0,δ,η,e}, 0<δ<η<e, all three positive-depth positions. The smaller cofactor has collected support at most24. The common reverse envelope (§148) cannot have e as an essential generator, since it would then occur as a shared reverse position on the smaller factor. The potential essential deficits of A are thus δ and η; δ is always essential.

If only δ is essential, §163 already excludes this configuration. Otherwise η is also essential. The common Newton endpoints e,f are sums of the essential edge generators by §148, so at least one of δ,η is on the common line.
- If just δ lies on the edge, both endpoints are integral multiples of δ. The edge residual of A is the trinomial 1+wZ+uZ^m, with smaller cofactor degree n<m. By §153, m=2,n=1 (its proof uses only nonzero residual coefficients). But f=δ<η, contradicting the shared essential η.
- If just η lies on the edge, the same trinomial argument gives e=2η,f=η. A's first positive forward position is e−η=η. In any genuine positive almost-unit pair the least positive forward position of both factors must agree: otherwise the earlier position has coefficient at most the opposing strict constant, less than one. Here B has a reverse position δ<η=f by common essentiality, so its corresponding positive forward position f−δ<η contradicts that equality.
- If both lie on the edge, the full reverse residual support has four positions, and the smaller cofactor residual has at most24 terms. By the new catalogue the primitive d=1 and η is a multiple of δ, with η depth exactly q times that multiple. This contradicts η being essential, since that depth is attainable by repetitions of δ. Alternatively e=δ+η makes the full support reflected, independently excluded by §146.

This proof does not need to decide whether other off-edge positions of B occur, its numerator, or the common slope. It assumes exactly four positions on A (no additional integral/off-edge letters), and genuine nonbinomial normalized factors. Together with §153's one-positive-fraction larger-side exclusion (and §152's all-unit result), it excludes the larger orientation of the three-positive chain factor in the present reciprocal rank-seven binary3+5 frontier. No equivalent theorem is asserted for weighted trees without the canonical hypotheses.

### Full affected atlas replay

[Orientation replay](../code/rank-seven-three-chain-orientation-replay.cjs) checks the new catalogue and raw opposing cap and restricts the middle-essential case to B larger, in addition to the already-proved endpoint and sole restrictions. Reconsider all earlier pair choices and one-fraction alternatives rather than treating stored first witnesses as unique. From §163, 682 earlier-pair visits and19,492 completion calls (179 splits,1032 added-row visits, maximum depth1) leave172/175 nested branches:100 two-fraction witnesses (97 middle and3 endpoint),72 one-fraction witnesses (55 strict,2 equal-slope,15 sole). Three nested branches and one first-fractional obligation eliminate after all other alternatives are reconsidered. Across both partitions **42 shapes,227 modes,4291 original first-fractional branches** survive. The established D>=23 and d_+>=7 remain unchanged. No fixed target.


## 165. Dominated-middle endpoint stripes and complete strict/equal residual menus (1 January 2027 UTC)

**Literal-one synthesis / pre-commit existing-idea audit at `c6e80ae3727a3e702615f8320886c175add82775`.** Checked THEORY.md (blob 68ec2f1e466950ddd9d45f39e63508277c67475a), both indexes, canonical asymptotic §§17.159,165, sparse-digit-chambers, fixed-defect rank shells and ranked-residue windows; reciprocal §§146,148 and continuation §§156–158,162–164. Reused [rank-seven three-chain orientation replay](../code/rank-seven-three-chain-orientation-replay.cjs), [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs) and the §157 essential slope catalogue. Section 156–157 derives strict stripes for two essential letters and other **integral** letters, §162 deliberately does not suppress a dominated but strictly fractional middle letter, and §164 eliminates the larger three-chain orientation. **Strict extension:** retain the exact contribution of that dominated letter when it attains the earlier local slope, prove a Frobenius stripe termination condition, and use a weighted two-generator lift for the extra edge letter in the equal-slope case. The resulting complete finite menus close the previous endpoint-essential first witnesses; alternate sole-smaller branches survive.

### Hypotheses and smaller-side endpoint essential branch

Reverse A has exactly four occupied positions
```
P=1+a Z^δ+b Z^η+α Z^e,  0<δ<η<e,
d(a)=q>0, d(b)=l>0, d(α)=h>0.
```
Here d is reciprocal p-depth. Q is the other reversed canonical positive prime-reciprocal factor, degree f>e, and H=PQ is p-integral through all positions below e+f. The branch of §162 under study has dominated η, but essential e:
```
l<=q floor(η/δ),    h>q floor(e/δ).
```
The common endpoint slope λ=h/e=k/f gives hδ>=qe. By the envelope theorem, e is a shared opposing fractional position. Define local slope q/δ: the dominated letter reaches that slope iff η=Kδ with an integer K>=2 and l=Kq (since otherwise l/η<q/δ). This distinction is exact even when η is off the δ lattice.

### Strict-slope stripe formula with a dominated fractional letter

Suppose hδ>qe. The sole common essential generator on the **global** Newton line is e, so f=J e for an integer J>=2. Let L=ceil(e/δ)−1, so tδ<e for integer 0<=t<=L. Let w=p^q a mod p, u=p^h α mod p. Define the local residual polynomial
```
W(X)=1+wX+v X^K     if η=Kδ and l=Kq, v=p^l b mod p;
W(X)=1+wX            otherwise.
```
For integers 0<=s<=J,0<=t<=L, the exact leading normalized digit of Q is
```
p^(s h+t q) Q_(s e+tδ) = (-u)^s [X^t] W(X)^(-(s+1)) mod p.
```
Proof: expand Q=H/P formally at the given index (including indices after f, where Q is zero). The index is strictly below e+f. A word can use at most s endpoint letters. With fewer than s their depth is strictly below s h+tq because even replacing the lost endpoint length by the local maximum slope q/δ cannot repay its strict depth premium. With exactly s endpoint letters, the only words attaining that depth use the full tδ remaining length, with all remaining letters at the local slope; in particular no positive index integral H coefficient helps, nor a sub-slope middle letter. Sum over all distributions of the local words into the s+1 slots between endpoint letters. Each contributes signed product of its leading digits, yielding the stated formal inverse power. This proof replaces the two-letter binomial digit by the correct mixed lower polynomial; it does not discard an equal-price dominated generator. For a sub-slope middle letter the §157 strict formula is recovered.

Every nonzero digit is a mandatory collected fractional Q position except the origin. Stripes for successive s are disjoint because tδ<e. The s=J stripe beyond t=0 lies past degree f, so the first L positive coefficients of W^(-(J+1)) must vanish. If J+1=p^r c with p not dividing c, Frobenius gives W^(-(J+1))=(W(X)^{-c})^(p^r) and the first nonzero positive term is at p^r, since its unscaled degree-one coefficient is -c w !=0. Thus **p^vp(J+1)>L** holds even for the extra dominated letter. The s,0 positions imply J+1<=M for opposing support cap M, so L<M, and the on-local-slope K satisfies 2<=K<=L.

For p=3,M=24, the [catalogue replay](../code/rank-seven-dominated-middle-endpoint-catalogue.cjs) builds all J,L satisfying the terminal gap, every on-local-slope K and all nonzero residue choices (or K=0 for sub-slope). It discards profiles having more than24 nonzero stripe digits. There are38 coefficient profiles and19 distinct (J,L,K,support) patterns, including the older sub-slope specialization. 25,326 truncated inverse/positive-power coefficient controls verify the convolution identities. The integer slope relation and all compulsory positions are general hypotheses/necessities, not finite numerical exponent samples.

### Equal-slope extra-edge catalogue with linear primitive bounds

Suppose hδ=qe. The essential endpoint condition forces e/δ noninteger. If the middle is off the local line, it is off the global edge too, so the complete trinomial edge profiles of §157 apply unchanged. If the middle is on the edge, η=Kδ for K>=2 as above. In primitive edge indices D,E (gcd(D,E)=1), with E>K D and D>=2, the full edge residual factor is
```
P_edge=1+wX^D+v X^(K D)+u X^E,    Q_edge(0)=1,
P_edge Q_edge=1+c X^(E+F),    F>E,
|supp Q_edge|<=M.
```
All coefficients before edge index K D follow the single-w inverse on multiples of D; at the E index the coefficient -u is nonzero, since E is not divisible by D and earlier shifts are. Consequently K+1<=M, so K<M.

For each nonzero positive Q_edge position choose a predecessor by D,K D or E. Paths of at most M−1 steps give a label in two coordinates, where these three shifts are (1,0),(K,0),(0,1); each product input label has first coordinate<=K M, second<=M. In the two-variable lift, P_hat contains the origin and both independent coordinate directions. As in §158 and §164, if no distinct product input labels were identified by projection to actual scalar exponents, the lifted product would be a binomial, violating the Newton-polytope Minkowski identity. Some equality therefore gives a nonzero multiple of the primitive vector (E,−D). The rectangular label bounds imply **D<=M, E<=K M**. This is a strict improvement of the general quadratic bound for this specific collinear-middle configuration and does not require enumerating any absolute original exponent.

Enumerate K=2,...,M−1, 2<=D<=M, KD<E<=KM, gcd(D,E)=1 and all nonzero field digits. A sparse pending-product recurrence for each inverse prefix records its first next nonzero index and digit. Each inverse is advanced through at most M−1 nonconstant terms; a prefix of degree F>E is a valid Q exactly when the pending map has the single top index E+F. This is complete because each nonzero Q indexed before the top is forced by the recurrence, irrespective of zero intervals. In F_3 at M=24 there are334,832 coefficient profiles and7,701,136 prefix steps, **four valid coefficient profiles in two support patterns**:
```
(K,D,E,F)=(2,2,5,19),   M_Q=15,
(K,D,E,F)=(2,4,9,31),   M_Q=16.
```
The full positive residual labels are stored in the replay. Dense direct multiplication independently confirms all four actual products; a further626 bounded-field dense candidate checks at p=2,3,5,M=3..5 agree with the sparse catalogue. This is a complete exact finite residual bound at the specified cap, not claimed to classify general larger-support sparse factors.

### Exact transfer and branch counts

[Dominated-middle endpoint replay](../code/rank-seven-dominated-middle-endpoint-replay.cjs). Add an optional endpoint-profile input to the existing [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs), leaving all prior modes unchanged when the option is absent. In the endpoint-essential branch, enumerate the19 strict stripe patterns with f=J e, Lδ<e<=(L+1)δ, and if K>0 impose η=Kδ. For equal slope, enumerate §157's nine off-edge trinomial support patterns and the two extra-edge patterns with D e=Eδ, D f=Fδ, η=Kδ when on edge. Supply all required fractional labels simultaneously to the Hall raw-target reserve and rank-decreasing completion (§§159–160), scaling by D for the equal-slope patterns. Reconsider all earlier-pair and other profile alternatives; a surviving witness is not a unique actual geometry.

At the two affected three-chain shapes and5 modes, 655 earlier-pair visits test57 strict endpoint profiles and33 equal endpoint profiles, with **no surviving endpoint profile**. The updated alternative replay makes30,925 completion calls,1385 splits and13,110 added-row visits, maximum depth3. All172 remaining prior fine branches still survive somewhere:97 two-fraction middle witnesses, zero endpoint witnesses, three sole-smaller witnesses (formerly endpoint), and72 one-fraction witnesses. Thus this closes a structural case among the surviving obligations but does not yet reduce the overall census: 42 shapes,227 modes,4291 first-fractional branches. The general D>=23 and d_+>=7 remain unchanged. The remaining sole-smaller two-fraction catalogue and middle-essential cases are separate open dependencies, not silently declared impossible. No fixed numerical target.


## 166. Smaller sole-generator tetranomial catalogue and recursive inverse-gap bound (1 January 2027 UTC)

**Swarm / existing-idea audit at `9e14a46d0a29f1ef21d8f58d29b2c13f2baf2d85`.** Inspected all764 active records across16 pages, including20 project chats (19 ordinary, one Work); zero supported sends. Checked THEORY.md (blob 791d48a21790a259f94adddc475aad5dca8580ee), integer-complexity/index.md, arithmetic-trees/index.md, prior reciprocal §§146,148, continuation §§153,158,162–165, general state §§73–76, and the [endpoint replay](../code/rank-seven-dominated-middle-endpoint-replay.cjs), [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs), [larger sole tetranomial catalogue](../code/rank-seven-larger-tetranomial-residual-catalogue.cjs) and [single-fraction residual catalogue](../code/larger-factor-fractional-reserve-replay.cjs). §163 handles the larger sole state; §164 excludes the larger three-chain entirely; §165 leaves three two-fraction witnesses in the smaller sole branch after reconsideration. **Strict extension:** a prefix-gain bound for smaller sparse factors with a larger cofactor, a complete finite ternary catalogue including the extra on-edge middle coefficient, and a mirror exclusion before the necessary equality-screen replay. No fixed exponent or unconditional intrinsic complexity claim.

### General inverse-gap bound for the smaller factor

Let a field polynomial have positive support positions 0<a_1<...<a_r=e, constant1 and all displayed coefficients nonzero, and suppose P Q=1+c Z^(e+f), Q(0)=1, deg Q=f>e, |supp Q|<=M. For any i>=2, truncate Q strictly before a_i to Q_<, of degree n_i<a_i. Its coefficients coincide with the corresponding formal inverse of P_<, obtained by discarding the P positions >=a_i. Write T=P_< Q_<. Then T has constant1 and all its coefficients at positive indices <a_i are zero by the product identity. Since both factors have nonzero leading coefficients, T has positive degree n_i+a_(i−1); in particular some positive coefficient occurs. The first such index is at least a_i, hence
```
a_i<=n_i+a_(i−1).
```
Every nonzero positive index of Q_< has a predecessor at one of the shifts a_1,...,a_(i−1), by the vanishing product row. Repeated predecessors end at zero, with at most |supp Q_<|−1 steps. Since Q has a nonzero highest index >e>=a_i, |supp Q_<|<=M−1. It follows that
```
a_i <= (M−1) a_(i−1)     for each i>=2.
```
This is a local adjacent-gap inequality for arbitrary fields and any count of positive shifts, and complements the primitive determinant bound §158. It does not require the residual coefficients to have any sign, and is not a bound on the numerical original exponents before primitive rescaling. For a first shift normalized to1 and a tetranomial at 1,j,m, this gives j<=M−1 and m<=(M−1)j. The slightly larger catalogue box m<=Mj used below is safe.

### Complete smaller sole-generator menu, with the dominated middle retained

Assume the canonical positive three-chain A is the smaller factor (degree e<f) with exactly two positive fractional nonconstant collected coefficients and only its leading unit. Its reverse polynomial has support {0,δ,η,e}. If the sole common essential generator is δ of depth q, then by §148 both endpoints satisfy e=mδ,f=nδ, h=mq,k=nq, and λ=q/δ. If η is off the common Newton edge, its digit disappears on that edge and the complete §153 residual trinomial catalogue applies. It remains necessary even though the full A now has a second strictly fractional off-edge letter. If η is on the edge, then η=jδ with 2<=j<m: equality of its depth with λη and domination by δ give l=jq. The residual has the whole four-position support
```
P_edge=1+wZ+v Z^j+u Z^m,  1<j<m<n,
Q_edge(0)=1, deg Q_edge=n, |supp Q_edge|<=M.
```
The inverse-gap theorem proves the complete finite search range 2<=j<M, j<m<=Mj. The sparse inverse recurrence of §165 extends directly: maintain the nonzero positive coefficient map of P_edge times each forced Q prefix; its first pending index is the next nonzero coefficient of the infinite inverse and its negative is that coefficient. At any truncated prefix of degree n>m, the pending map must consist just of the nonzero highest index n+m. After M terms no further prefix can satisfy the support cap. Thus no hidden numerical degree cutoff is used.

The [sole-smaller catalogue](../code/rank-seven-sole-smaller-tetranomial-catalogue.cjs) over F_3 at M=24 examines50,600 primitive coefficient profiles and1,163,800 nonzero inverse-prefix steps. It gives182 valid residual coefficient profiles,91 distinct support patterns. Of those,72 patterns have m=j+1, meaning the full four-position support of A is reflected. Section 146 excludes them in genuine canonical nonbinomial pairs irrespective of coefficient asymmetry. The remaining **19 on-edge patterns** are retained alongside the 27 off-edge trinomial support patterns of §153. These are necessary conditions on A's exact edge; they do not claim arbitrary full prime-rational lifts exist. Dense direct multiplication verifies all182 found residual products. Independently974 dense candidate checks over p=2,3,5, M=3..6 give60 matching valid products, agreeing with the sparse enumeration. The finite classification is restricted to the given cap and prime, while the preceding adjacent-gap theorem is uniform.

### Exact remaining sole-case transfer and census

[Full sole-smaller replay](../code/rank-seven-sole-smaller-tetranomial-replay.cjs) feeds the 27 off-edge and19 nonreflected on-edge profiles into the §160 rank-decreasing completion using e=mδ,f=nδ and, for an on-edge middle, η=jδ. All nonzero opposing residual labels are required simultaneously by the Hall reserve and exact target completion. The [common first-fractional screen](../code/first-fractional-reverse-closure-replay.cjs) has a new optional sole-profile field; prior code paths are unchanged when that field is absent. The screen is applied to every alternative earlier pair and scalar type, not only each prior first witness. Rebuilt the full prior atlas from the source replays §§145–165, independently reproducing 42 shapes,227 modes,4291 first-fractional branches and172 affected fine branches at §165.

The new replay tests81 off-edge and57 on-edge sole-smaller profiles, with **zero surviving sole-smaller witnesses**. It also reconsiders57 strict endpoint and33 equal endpoint profiles, plus every prior one-fraction and middle-essential alternative. Across655 earlier-pair visits,33,508 completion calls (1523 splits and14,934 added-row visits, maximum depth3), the three formerly sole-smaller fine branches fail all alternatives. The two affected shapes and5 modes now have169 fine branches, of which97 are two-fraction middle-essential witnesses and72 one-fraction witnesses (55 strict,2 equal,15 sole). Affected first-fractional obligations fall58→55. Across both partitions **42 shapes,227 modes,4288 first-fractional branches** remain. In the affected two-fraction three-chain cases the only surviving scalar type is now middle-essential with B larger (endpoint may or may not be essential). D>=23 and d_+>=7 unchanged; no fixed numerical target.


## 167. Middle-essential complete slope disjunction and half-integral edge concentration (1 January 2027 UTC)

**Swarm / cross-lane audit at `397f76d9567ac36b619ca686d369c01494a2444c`.** Inspected all764 active records across16 pages, including20 project chats (19 ordinary, one Work); zero supported sends. Checked THEORY.md (blob 94aae4e7e91f7005efe2f8d9d202e54c8ca3b464), both indexes, canonical asymptotic §§17.159,165, reciprocal §§146,148, continuation §§153,156–158,162–166, general state §§75–78 and the [sole-smaller replay](../code/rank-seven-sole-smaller-tetranomial-replay.cjs), [essential slope catalogue](../code/rank-seven-essential-slope-catalogue.cjs), [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs). §162 identifies the middle-essential case and its early mixed digit; §164 restricts the three-chain to smaller A, §§165–166 close endpoint and sole first witnesses after replay. **Strict synthesis:** split the remaining middle-essential relaxation by the actual edge generators, adapt the earlier trinomial menus when only one local letter lies on the full Newton edge, extend strict-slope terminal stripes with a different local winner, and add the all-edge half-integral distinction and exact semigroup check. This is a complete case disjunction with conservative surviving relaxations, not a full all-edge residual catalogue.

### Edge-letter disjunction

Let reverse P have support {0,δ,η,e}, depths q,l,h positive with 0<δ<η<e<f, and η essential: l>q floor(η/δ). Let Q be the opposing canonical nonbinomial factor, slope λ=h/e=k/f. The common envelope includes δ,η as essential and possibly e. At least one essential generator lies on the full Newton line; e lies there regardless of essentiality. The following cases are exhaustive.

**Exactly one of δ,η on the full edge.** Denote that letter g, the other z. If e is dominated, both endpoints belong to the semigroup of g, by §148; the residual P is the primitive trinomial 1+wZ+uZ^m with smaller cofactor orientation e=m g, f=n g, n>m, and its complete §153 support catalogue applies. If e is essential, e/g cannot be integral, since repetitions of g would attain h. The exact §157 primitive equal-slope trinomial catalogue applies to g,e instead. In both cases the other lower letter z is strictly off the Newton edge yet an actual essential generator of Q at its exact depth. Its position is necessarily distinct from every nonzero opposing residual edge label: a shared numerical position would force the exact depth to be on the edge. Include z as an additional mandatory fractional target outside that residual menu.

**Neither δ nor η on the full edge.** Then e must itself be essential, and f=J e, J>=2, since e is the only essential generator attaining λ. Set the lower local slope to max(q/δ,l/η)<λ. If exactly one lower letter g wins this local slope, the §157 strict stripe formula holds with g in place of δ. Indeed at index k e+j g with j g<e, using fewer than k endpoint letters is strictly suboptimal by the local slope bound; with k letters, any use of the other lower letter has strict local slope loss, so only pure g words attain the digit. Thus the complete strict profile necessities (J,L=ceil(e/g)−1, p^vp(J+1)>L, Lucas support stripes) transfer with g. The other essential lower letter is distinct from these required labels: if g=η then δ<g; if g=δ then η cannot equal an integer multiple jδ because η essential would imply l>j q, contradicting the strict local winner. Include this other mandatory target too.

**Neither on the full edge, both tied at the lower local slope.** Now q/δ=l/η<λ and η/δ is not integral by essentiality. The same inverse-power proof as §165 uses the lower slope algebra W=1+wZ^δ+vZ^η (finite ordered support in the exponent lattice), where w,v are the respective leading digits. For k endpoint letters and a remainder t<e, the highest possible digit of Q at k e+t, when that bound is integral, is the corresponding coefficient of (-u)^k W^(-(k+1)). In particular at t=δ,η only the single lower letter can contribute (η is not a multiple of δ). The exact digits at these positions are
```
(-u)^k (−(k+1) w),   (-u)^k (−(k+1) v)
```
respectively after scaling by p^(kh+q) and p^(kh+l). The e stripe k e is always compulsory, and the two mixed positions if p does not divide k+1. Frobenius shows the first nonzero positive index of W^(-(J+1)) is p^vp(J+1)δ; the smallest local monomial δ is unique. It must be >=e, so L=ceil(e/δ)−1 satisfies L<p^vp(J+1)<=J+1<=M. This bounds the terminal stripe and permits finite exact J,L branching without knowing the rational ratio η/δ. More complicated lower-word collisions at other positions are retained as open, rather than mispriced.

**Both δ,η on the full edge.** This gives q/δ=l/η=λ and η/δ nonintegral. The endpoint is essential iff e is **not** in the semigroup generated by δ,η: domination at depth h=λe requires a word of exact length and entirely edge letters, and any representation gives such a word. For t<min(e,2η), every pure index t=jδ has its exact pure digit (-w)^j, even when t>=η: a representation with one η is impossible by nonintegrality, and with two η exceeds t. This strictly extends the §162 pure strip stopping at η. At 2η<e, the pure double-middle digit v² is compulsory unless 2η is an integer multiple of δ. Distinguish the primitive denominator 2 (η=Jδ/2 for odd J,3<=J<2M, the limit following from the consecutive pure δ stripe before η) from denominator >=3. In the latter case no representation of 2η with zero or one η can occur; the former may have leading cancellation and is not assumed to force that digit. The same early mixed stripes of §162 still hold.

The full residual P in this last case has three positive edge shifts. When their ratios and the opposing endpoint are already decided in an exact linear quotient, use §158: divide the four indices by the gcd of the three P shifts, require f in that integer lattice, e<=M² and f<=(M−1)e in primitive units. Check the essential/dominated status by exact nonnegative semigroup membership in the two earlier shifts. When the quotient has not decided proportionality, retain the relaxations instead of imposing a guessed ratio. In the essential endpoint subcase require opposing e as an additional exact fractional target.

### Exact checks and retained atlas

[Leading digit controls](../code/rank-seven-middle-essential-slope-controls.cjs) independently reconstruct signed prime-rational inverse prefixes with integral H perturbations, using exact scaled integers. 9600 equal-local strict mixed digits (including2400 zeros) verify the two local derivative coefficients over p=2,3,5;14,814 field-edge prefix checks confirm the extended pure and double-middle necessities, with240 half-integral collision cases kept separate.

[Full middle-slope replay](../code/rank-seven-middle-essential-slope-replay.cjs) adds the new optional middle profile to the common screen. Each fixed one-line residual or strict-profile witness supplies its full compulsory Q labels plus the other essential position. The equal-local strict case supplies the original early stripes, all e stripes and the two mixed positions wherever k+1 is nonzero modulo3. Both-edge cases enumerate the half-integral ratios and the complementary denominator class, with the extra pure and double-middle labels and the essential endpoint when required. All profile equalities and compulsory labels enter the Hall reserve and rank-decreasing target completion. Old cases still run when their options are absent. The procedure preserves distinct mathematically required labels; undetermined ratio and semigroup states remain conservative relaxations.

Starting from §166's169 fine branches, 652 earlier-pair visits test6130 one-line edge profiles,1261 unequal-local strict profiles,2480 equal-local strict profiles, and273 both-edge profiles. 67,400 completion calls,3503 splits,39,540 added-row visits, maximum depth3. All97 two-fraction branches survive in some refined middle-essential type. Their **first** compatible witnesses concentrate sharply:85 half-integral (denominator2) both-edge essential endpoints, four denominator>=3 both-edge dominated endpoints, three one-η-edge dominated and five one-δ-edge dominated endpoints. No strict or one-line essential profile is a first witness. The stored first choices are **not** a uniqueness or global absence result for unvisited alternatives. One-fraction witnesses remain72 (55 strict,2 equal,15 sole). Overall census unchanged:42 shapes,227 modes,4288 first-fractional branches. The half-integral full residual case is the main next exact catalogue obligation. General D>=23 and d_+>=7 remain unchanged; no fixed exponent.


## 168. Complete half-integral all-edge residual catalogue and essential-endpoint exclusion (1 January 2027 UTC)

**Bounds synthesis / existing-idea audit at `3289c346fcfc803374ce1ab2a350e16beb91c9b0`.** Checked THEORY.md (blob d3c71aa2f3916a9bcb54465befe693f8fa91648b), both indexes, canonical fixed-defect rank shells, ternary digit/growth/sparse-factor map, reciprocal §§146,148 and continuation §§158,164–167. Read [middle-essential slope replay](../code/rank-seven-middle-essential-slope-replay.cjs) (blob 358abddea7e2893acb697e816c6fde901255db42) and [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs) (blob 0ca74c880c2b0b3b232ec56897558a1f88f0ec1b). §167 concentrates 85/97 first middle-essential witnesses in the half-integral essential-endpoint branch, but does not establish exclusivity of those witnesses. §158 gives a general determinant bound for three residual shifts, §164's two-generator lift bounds primitive smaller-cofactor geometry, and §166's adjacent inverse-gap lemma bounds the smaller factor's successive shifts. **Strict synthesis:** exploit the two-generator lower numerical semigroup <2,J> to distinguish exactly the dominated and essential endpoints, obtain a rectangular primitive bound using a two-coordinate lift, and exhaust both half-integral finite residual catalogues. In the stated ternary cap model the essential half-integral case is impossible.

### Primitive geometry of the half-integral case

Assume the three-chain A has four occupied positions with all positive reverse deficits on the common Newton edge, middle essential, and smaller degree e<f. In the half-integral branch η/δ=J/2 for odd J>=3. Scale the three A positions by their common gcd to (2a,Ja,E), where gcd(a,E)=1 (because J odd). The full edge residual over F_p is
```
P=1+w Z^(2a)+v Z^(J a)+u Z^E,  2a<J a<E,
P Q=1+c Z^(E+F),   F>E, |supp Q|<=M,
w,v,u,c!=0,  Q(0)=1.
```
The positive Q positions lie in the monoid generated by these P shifts, so F is in the primitive lattice; no hidden divisibility of E by the original δ/2 is assumed. All pure multiples of 2a before Ja occur in Q's inverse, hence (J+1)/2<=M, i.e. J<2M.

By §148, the endpoint E is dominated by the two earlier generators iff it is in their nonnegative semigroup: all are on the same line. In the half-integral case, gcd(a,E)=1 gives the following exact equivalence:
- if a=1, *every* integer E>J is in <2,J> (even: multiples of 2; odd: J plus a nonnegative even number). The endpoint is necessarily dominated;
- if a>=2, E is not divisible by a and cannot be in the lower semigroup. The endpoint is necessarily essential.

This distinguishes the two geometries, not merely the known first witness labels.

For a=1 the adjacent inverse-gap theorem §166 gives E<=(M−1)J. The slightly larger E<=MJ is safe for enumeration. For a>=2, lift P to two independent variables as
```
P_hat=1+w X²+v X^J+u Y,     X↦Z^a, Y↦Z^E.
```
Assign each nonzero Q support position a predecessor path of at most M−1 steps by the three P shifts. Their count labels in lifted coordinates have first coordinate <=J(M−1) and second <=M−1, so every input product label is in the rectangle [0,JM]×[0,M]. If evaluation identified no distinct product labels, the lifted product would be a binomial, impossible by the Newton-polytope Minkowski identity because P_hat's support spans two dimensions. A nonzero collision is a multiple of the primitive vector (E,−a); the rectangle therefore implies **a<=M, E<=JM**. This is an all-field primitive bound and does not require any bound on the absolute original exponent or denominator depth. It is stronger in this split than a blind three-generator enumeration to M² for all indices.

### Complete ternary enumeration at opposing support cap24

[Exact half-edge catalogue](../code/rank-seven-half-edge-catalogue.cjs). For each odd J=3,...,47, a=2,...,24 in the essential case or a=1 in the dominated case, each J a<E<=24J with gcd(a,E)=1, and every triple of nonzero digits w,v,u in F_3, advance the sparse inverse until at most24 nonzero Q coefficients (including constant). The smallest nonzero pending index in P times the truncated inverse is the next forced nonzero Q coefficient; its negative is that coefficient. A prefix of degree F>E passes iff the pending positive product map consists of the single highest index E+F. This exhausts the binomial identity under the derived bound, with no numerical F cutoff.

Essential case: **699,472 coefficient profiles,16,087,856 nonzero inverse-prefix steps, zero valid residual products**. Hence every half-integral essential endpoint is excluded in the canonical ternary model under cap24. This is a finite-degree theorem certified by the exact recurrence and proved primitive box, not an all-prime or all-cap classification.

Dominated case:105,800 coefficient profiles and2,433,400 inverse-prefix steps give48 valid coefficient profiles,24 distinct support patterns. Twelve patterns satisfy E=J+2, making A's entire original four-position support reflected; §146 independently excludes them when the opposing genuine nonbinomial factor is present. The remaining **12 exact half-integral dominated support profiles** are stored in the catalogue. Dense direct multiplication verifies all48 valid products; an additional3063 dense candidate comparisons over p=2,3,5 and M=3..6 give12 valid products, matching sparse enumeration, including nontrivial positive controls. The all-field bound is analytic; the ternary emptiness conclusion uses the finite executable certificate.

### Rank-seven transfer

[Half-edge replay](../code/rank-seven-half-edge-replay.cjs). Replace only the half denominator essentials by the proved empty catalogue and the half dominated by the12 nonreflected profiles, imposing the exact equations 2η=Jδ, 2a e=Eδ, 2a f=Fδ. All nonzero opposing residual labels become simultaneous fractional targets, scaled by 2a for the common Hall reserve and rank-decreasing completion. Other strict/equal-slope and both-edge denominator>=3 disjunctions are retained and all earlier-pair/profile alternatives are reconsidered, rather than treating prior half first witnesses as unique.


All169 previous fine branches have their alternatives reconsidered:652 earlier-pair visits;42 exact half-dominated profile tests;64,757 completion calls,3349 splits,37,035 added-row visits (maximum depth3). No half profile remains a first witness. The97 two-fraction first witnesses redistribute to 85 denominator>=3 essential, four denominator>=3 dominated, three single-η-edge dominated and five single-δ-edge dominated. All72 one-fraction witnesses remain. Thus the half-essential class closes rigorously but **the broader denominator>=3 relaxations still retain all169 prior fine branches**. Overall 42 shapes,227 modes,4288 first-fractional obligations are unchanged. The surviving larger-denominator edge geometry requires a separate exact catalogue; no fixed exponent. D>=23 and d_+>=7 unchanged.


## 169. General lower-edge primitive box, denominators three through five and extended coprime stripe reserve (1 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `fa5388869e3d21cd57c09b63ef687190c97fe196`.** Checked THEORY.md (blob d73e96f54ec3d36159a7fb6281ebd584a169679f), both indexes, sparse digit chambers, fixed-defect rank shells, ranked-residue windows, reciprocal §§146,148 and continuation §§158,164–168. Reused [half-integral catalogue](../code/rank-seven-half-edge-catalogue.cjs), [half-edge replay](../code/rank-seven-half-edge-replay.cjs) (blob 875ffb94cd18b74b7cf92b4cd00d9bcd96147725), [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs). §168 proves the special denominator-two classification. **Strict extension:** use the same two-dimensional lift for every lower-edge coprime ratio; enumerate all primitive residual possibilities for denominators3,4,5 under the ternary opposing support cap24; extend the mandatory pure/mixed stripe reserve for every larger denominator using uniqueness of rectangled count labels. This is a general structural finite catalogue, not a numerical pure-power search.

### Arbitrary denominator primitive bound and essential endpoint test

In the all-edge three-chain case, normalize the lower two deficits as D a,J a with 1<D<J, gcd(D,J)=1; D>1 because η/δ noninteger by essentiality of η. Write the primitive endpoint E and opposing endpoint F>E, so gcd(a,E)=1. The field residual is
```
P=1+wZ^(D a)+vZ^(J a)+uZ^E,   E>J a,
P Q=1+c Z^(E+F),  |supp Q|<=M.
```
The pure D a stripe before J a gives ceil(J/D)<=M, hence J<D M because D,J are coprime. The §168 lift now has support {0,(D,0),(J,0),(0,1)} in two variables with evaluation (X,Y)=(Z^a,Z^E). As before, shortest predecessor labels of Q and their product labels lie in the rectangle [0,JM]×[0,M]; at least two distinct labels collide by the Newton-polytope product identity. Their difference is a nonzero integer multiple of (E,−a), so
```
a<=M, E<=J M.
```
The general three-shift primitive theorem §158 independently gives E<=M² and F<=(M−1)E. Together these form a finite explicit search box for each D without guessing actual absolute exponents. Moreover the endpoint is dominated iff a=1 and E belongs to the numerical semigroup <D,J>; if a>1 then E is not in the lower lattice, hence is essential. When a=1 the exact semigroup test (not merely congruence) is necessary; unlike D=2 there can be gaps above J. All statements are for an arbitrary coefficient field.

A useful further symmetry: in a finite field the scaling Z↦tZ, t in the nonzero multiplicative group, acts on primitive coefficient triples by w↦t^(Da)w, v↦t^(Ja)v, u↦t^E u; the induced opposing residual has unchanged support. That action is free because gcd(Da,Ja,E)=1. In F_3 the two sign-related profiles therefore have identical support patterns. The present enumeration retains both coefficient rows rather than relying on an orbit quotient, so the symmetry is a consistency check and a possible later constant-factor reduction.

### Complete D=3,4,5 residual catalogue at M=24 over F_3

[Exact low-denominator catalogue](../code/rank-seven-low-denominator-edge-catalogue.cjs) enumerates J from D+1 through D M−1, a<=M and J a<E<=min(JM,M²), with the coprimality conditions above. For each of the eight nonzero digit triples, the sparse pending-product inverse enumerates all Q prefixes up to M nonzero terms, accepting precisely when F>E and only the final pending exponent E+F remains. The hull of these finite primitive profiles is completely checked even though the original variable weights are not bounded.

| D | essential digit profiles / inverse-prefix steps / valid | dominated digit profiles / inverse-prefix steps / valid |
|---|---:|---:|
| 3 | 688184 / 15828232 / 10 | 165528 / 3807144 / 14 |
| 4 | 591640 / 13607720 / 2 | 160936 / 3701528 / 2 |
| 5 | 1044856 / 24031688 / 0 | 296192 / 6812416 / 0 |

All D=5 cases are excluded under cap24. At D=3 the10 essential rows have five distinct support patterns, at D=4 the two essential rows have one. For the dominated cases, the seven D=3 patterns include six reflected A supports, and the one D=4 pattern is reflected. The reflected criterion E=(D+J)a is excluded by §146 for the actual four-position positive factor. Thus precisely **six essential and one dominated nonreflected support profiles** remain across D=3,4,5. Their (D,J,a,E,F) indices are
```
essential: (3,4,1,5,19), (3,4,2,9,17), (3,4,2,9,43),
           (3,4,3,13,27), (3,4,3,13,67), (4,5,1,7,19);
dominated: (3,5,1,6,34).
```
All28 valid residual coefficient products are independently checked by dense inverse/product multiplication; another5417 dense bounded-field candidate comparisons over p=2,3,5 and caps3–5 agree (none gives a valid product at those smaller caps in this denominator range). The finite catalogue is exact subject to the stated cap, not a general claim of absence for other support budgets.

### Larger-denominator mandatory pure and mixed grid

If the primitive lower denominator is D>=6 and all lower letters lie on the common edge, the residual Q below E is the inverse of 1+wZ^(Da)+vZ^(Ja). At any pure index jδ<min(e,6η), a representation using a positive number b of η would require D dividing b, so b>=6, impossible at this index. Thus the pure residual digit is (-w)^j. This extends the earlier pure strip ending at 2η and works at arbitrary actual rational lower ratio with denominator>=6.

More generally for 0<=b<6, j>=0 and jδ<η, the count label (j,b) is uniquely represented by the lower letters: relative to any other pair, the difference is a nonzero integer multiple of (J,−D); either j would have to be at least J or b at least D to maintain nonnegativity. Here j<η/δ=J/D<J and b<D. At t=jδ+bη<e the corresponding exact edge digit is
```
(-1)^(j+b) binom(j+b,b) w^j v^b  mod p.
```
Every nonzero one is a distinct required residual Q position. For p=3 use Lucas's criterion (no carrying when adding j and b in base3). This is a uniform extension of the mixed stripe beyond the prior one-middle and two-middle cases. The replay adds only positions whose strict range inequalities are certified in the present quotient, leaving unresolved geometry relaxed. 1317 independent finite-field inverse-coefficient controls over p=2,3,5, D=6..10 confirm the pure and rectangled representations.

### Transfer and exact narrowed cases

[Low-denominator replay](../code/rank-seven-low-denominator-edge-replay.cjs) replaces the D=3,4,5 both-edge branches by the seven exact nonreflected menus and adds the larger-denominator grid with D>=6. For a catalogue profile impose Dη=Jδ, D a e=Eδ, D a f=Fδ and scale the opposing raw omissions by D a for the Hall/completion target equations. Half-integral cases from §168, one-edge and strict profiles remain as prior; all earlier alternatives are reconsidered. For the D>=6 branch, only certified pure/mixed labels before e are added, and when the quotient determines the ratios the primitive denominator test rejects <6. A general D>=6 residual classification remains open.

All169 fine branches are rechecked. 533 exact low-denominator profile tests and42 half-dominated tests give no first witness there, after all the existing one-line and strict alternatives are also considered. Across652 earlier-pair visits,65,874 completion calls (3415 splits,37,619 added-row visits, maximum depth3), the97 two-fraction witnesses now concentrate in D>=6 both-edge cases (85 essential, four dominated) plus the same eight one-line dominated witnesses. All72 one-fraction witnesses remain. These are first surviving relaxations, not unique geometries. Overall frontier unchanged:42 shapes,227 modes,4288 first-fractional obligations, established D>=23 and d_+>=7. No fixed target.


## 170. Residue-class pre-wrap stripes and sharp improvement of the lower-grid index bound (1 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `184fa2cdb7df97539f165e41b767366372ef0460`.** Inspected all764 active thread records across16 pages (20 project chats,19 ordinary, zero supported sends). Checked THEORY.md (blob 207a8e1dadcad16479bf7da47067bc3c190db7e3), both indexes, continuation §§158,164,167–169, general state §§77–79 and [low denominator replay](../code/rank-seven-low-denominator-edge-replay.cjs) (blob aca11c7bf6ea837012af8fefa156d5759bfce746), [primitive catalogue](../code/rank-seven-low-denominator-edge-catalogue.cjs), [first-fractional closure](../code/first-fractional-reverse-closure-replay.cjs). Section 169 gives a<=M from a two-coordinate collision box, and lower inverse digits before the endpoint; §157 gives endpoint stripes for a strict Newton slope. **Strict extension:** all-edge residue classes with a nontrivial lower-grid index behave independently through the first a endpoint stripes, even with *equal* Newton slopes. Their exact inverse digits yield a stronger all-prime coefficient support charge, degree bound and a linear-size prefilter for every decided primitive profile.

### Primitive index and mandatory degree

Use the all-edge residual setting of §169 over a field K, with
```
P=1+w Z^(D a)+v Z^(J a)+u Z^E,
gcd(D,J)=gcd(a,E)=1,   1<D<J,   J a<E<F,
P Q=1+c Z^(E+F),   |supp Q|<=M,
```
and all displayed field digits nonzero. The lower-grid index a may be 1; here assume a>=2 (automatically essential endpoint). Then
```
F >= (a−1)E.
```
Proof: if F<(a−1)E, any predecessor path for a Q support label has at most a−2 endpoint E letters, since all shifts are positive. Lift the lower shifts to X powers D,J and E to Y as in §169. Every raw product label then has second coordinate between0 and a−1. Two distinct labels cannot have the same scalar evaluation (X,Y)=(Z^a,Z^E), because any collision difference has second coordinate a nonzero multiple of a. Thus the lifted product is a binomial, impossible because its P factor has two-dimensional Newton polytope. This proof gives a degree lower bound; unlike the previous determinant upper bound it does not rely on any primitivity of the combined three count labels beyond gcd(a,E)=1.

### Exact pre-wrap inverse coefficients

Write W(X)=1+w X^D+v X^J. The formal inverse expansion is
```
1/P = Σ_(s>=0) (-u)^s Z^(s E) W(Z^a)^(-(s+1)).
```
At indices **0<=s<a, t>=0, a t<E**, the index sE+a t is below aE and hence below or equal to E+F−1 by the preceding degree bound. Thus the binomial product implies Q agrees there with this inverse. A distinct endpoint count s' in the sum could contribute only if s'≡s modulo a; the smaller count would be negative, the larger at least a and already at index>=aE. Therefore the exact field coefficient at the index is
```
Q_(sE+a t) = (-u)^s [X^t] W(X)^(-(s+1)).
```
This is a residue-class argument, not a dominant valuation-word argument: it holds at equal slopes and survives arbitrary collisions of the two lower letters inside W. Distinct pairs (s,t) in this strip range give distinct scalar indices because 0<=s<a. Each nonzero digit is compulsory and also forces F>=sE+at (Q vanishes beyond degree). The terminal bound is not merely an average support estimate.

In particular the t=0 positions give a nonzero labels. The t=D and t=J digits are (−1)(s+1)w and (−1)(s+1)v times (-u)^s, since D does not divide J, so the J coefficient cannot come from repetitions of D. For K of characteristic p this proves
```
M >= a + 2(a−floor(a/p)) = 3a−2 floor(a/p).
```
For the ternary opposing cap24, **a<=10** (previously a<=24). At a=10 the three compulsory stripes already fill all24 available positions; for every a>=2 in odd characteristic Q necessarily contains E+D a and E+J a as exact edge coefficients, requiring F>=E+J a. These two mixed labels did not follow from the strict-slope or half-integral arguments, which cannot be transferred when other lower fields collide. All-field degree and pre-wrap identities apply without finite numerical exponent search.

### Exact residue prefilter and transfer

For a known primitive (D,J,a,E,F), let h=floor((E−1)/a). For each nonzero lower digit pair w,v compute the prefix arrays V_s=[X^t]W^(-(s+1)) for 0<=t<=h by the triangular recurrence
```
V_(-1)(t)=1 if t=0, else0,
V_s(t)=V_(s−1)(t)−w V_s(t−D)−v V_s(t−J),
negative indices zero.
```
Count nonzero entries, rejecting if more than M across all a rows or if any sE+at>F. Each possible u has the same support in this prefix, so this costs O(a h) field operations per w,v pair, and can stop at the first budget violation. At least one pair must pass for a true binomial cofactor. Equivalently the full inverse catalogue can prune all impossible lower-grid pairs before iterating the third digit or computing the tail. For the current ternary cap there are only four lower digit pairs and a<=10, h<=M² by §158 (often far smaller). This is a new necessary finite prefilter independent of the absolute original exponent values.

[Pre-wrap controls](../code/rank-seven-prewrap-edge-controls.cjs) independently compute ordinary full inverse prefixes over p=2,3,5 for2688 coprime primitive profiles. 80,064 pre-wrap coefficient comparisons agree with the product of lower inverse powers; all2688 support reserves hold. Direct finite binomial controls found16 qualifying products and verify the degree/support necessities. No bounded numerical pure-power instance is involved.

[Refined middle replay](../code/rank-seven-prewrap-edge-replay.cjs) splits the D>=6 both-edge essential case into trivial lower-grid index a=1 and nontrivial index a>=2. The latter requires E+D a and E+J a as opposing fractional targets (the unscaled labels e+δ,e+η), rules out a too-short opposing degree, and, when the exact linear quotient already decides primitive ratios, checks a<=10, F>=(a−1)E and the entire four-pair pre-wrap support reserve. The trivial class still requires the earlier numerical-semigroup gap test; if ratios are unresolved, retain a relaxation rather than force a specific index. The dominated case can only have a=1. All earlier one-edge, strict, half and low-denominator alternatives are unchanged and reconsidered.

The exact replay of the169 prior affected branches makes652 earlier-pair visits,75,814 completion calls,4262 splits and47,476 added-row visits, max depth3. All97 two-fraction branches have a remaining first witness:79 denominator>=6 essential with a=1, six nontrivial index, four denominator>=6 dominated with a=1, and eight single-lower-line dominated. All72 one-fraction witnesses persist. This concentrates the open all-edge obligations on primitive coprime lower semigroup gaps (not on generalized nontrivial-index geometry); alternate witnesses are still nonunique. Overall 42 shapes,227 modes,4288 first-fractional obligations unchanged, D>=23 and d_+>=7 unchanged.


## 171. Coprime gap rectangles and dual linear-certificate quotient branching (2 January 2027 UTC)

**Swarm / cross-lane synthesis and existing-idea audit at `d10feb13fb8bf2c87fcd1a4d71c57e49b7c55924`.** Inspected all764 active records across16 pages, including20 project chats (19 ordinary, one Work), no supported sends. Checked THEORY.md (blob 53199fef95a24a251bca975357871399e8cb5c9b), both indexes, continuation §§158–160,168–170, the [primitive catalogue](../code/rank-seven-low-denominator-edge-catalogue.cjs) and [pre-wrap replay](../code/rank-seven-prewrap-edge-replay.cjs), [existing linear quotient screen](../code/first-fractional-reverse-closure-replay.cjs). Section 169–170 concentrates 79 first middle-essential witnesses in the primitive coprime lower-grid gap case with a=1. Section 160 branches on individual mandatory target equalities and §158 on product label relations. **Strict synthesis:** derive an entire exact one-endpoint shifted coefficient patch over a numerical-semigroup gap and use linear inconsistency certificates over the residual field to force new quotient equality disjunctions without guessing which raw target labels are nonzero. The new certificate solver is independent of the rank-seven atlas and is not yet a replay of all its cases. The previous 4288 obligation count is preserved.

### Coprime gap rectangle and exact one-endpoint shifted digits

For primitive coprime lower indices D<J with a=1 and essential endpoint E>J, E is a gap in the numerical semigroup <D,J>. The classical two-generator residue computation gives a unique representation
```
E = D J − i D − j J,  1<=i<J, 1<=j<D.
```
Here is an elementary proof of the particular form used: choose the unique residue b∈[0,D−1] with E≡bJ (mod D). Since E is a gap, b is positive and E−bJ=−iD<0; positivity of E bounds i<J. Set j=D−b. For any a,b>=0 with t=aD+bJ, one has **E+t is a gap iff a<i and b<j**. If a>=i, rewrite E+t=(a−i)D+(D−j+b)J; if b>=j, use (J−i+a)D+(b−j)J. If both a<i,b<j, the same positive-coordinate gap representation persists (its least nonnegative J-residue has a strictly negative D coefficient). This includes the usual E<=D J−D−J bound. It is not a novel numerical semigroup theorem; the new implication below is its joint coefficient use.

For P=1+wZ^D+vZ^J+uZ^E over F_p and P Q=1+cZ^(E+F), F>E, write W=1+wZ^D+vZ^J. At t<E, the lower representation t=aD+bJ, when it exists, is unique because E<DJ. The exact coefficient Q_t equals (-1)^(a+b) binom(a+b,a) w^a v^b. In the shifted row E+t<2E, the inverse expansion has just contributions W^(-1) and −uZ^E W^(-2) (terms with two endpoint letters cannot yet occur). If E+t is a gap, the W^(-1) coefficient at that exponent vanishes, so
```
Q_(E+t) = (-u)(-1)^(a+b)(a+b+1) binom(a+b,a) w^a v^b.
```
The exact rectangular condition a<i,b<j decides when no lower-only cancellation is possible. By Lucas, the ordinary and shifted residues are determined as zero/nonzero by count digits and (a+b+1) mod p, independent of the nonzero choices w,v,u. Since both patches are disjoint and strictly below E+F, nonzero labels must be occupied by Q. Let n count the ordinary nonzero positions <E (including0), and m count the nonzero shifted positions E+t certified by the gap rectangle (including E). Then opposing support cap M requires **max(n+2,n+m)<=M**: E and the distinct endpoint F are both needed, but F may itself be a shifted target, so we do not double count it.

[Gap-prefilter replay](../code/rank-seven-gap-rectangle-prefilter.cjs) streams the entire primitive a=1,D>=6 box of §169, E<=min(JM,M²,DJ−D−J), J<DM, gcd(D,J)=1 and E gap. At p=3,M=24, 96,281 lower pairs and17,556,138 candidate gap triples yield16,292,168 after the original ordinary-prefix reserve and15,205,150 after the shifted reserve, rejecting an additional1,087,018 triples before any coefficient-triple inverse enumeration. This is expressly a **necessary screen**, not a claim those 15,205,150 triples admit a residual factorization. Independently45,840 semigroup gap checks and44,478 field shifted-row controls at smaller generic coprime inputs over p=2,3,5 agree. These shifted targets can also be handed to an equality solver rather than enumerating primitive triples.

### Linear certificate for a necessary collision

Let the exponents of a fixed field polynomial P be integer linear forms in positive real scalar weights; its coefficients p_i are fixed nonzero residues, monic convention irrelevant here other than P(0)=1. Let q_b be a finite list of possible opposing exponent forms, including the unique constant form0 and degree form f, with unknown residues x_b∈F_p. In a reciprocal arithmetic-tree application use the projected raw opposing ideal omissions as candidate labels; if several actual labels coincide, their contributions can sum. Fix x_0=1 and x_f to a nonzero field choice, so the nonzero required top product coefficient is p_e x_f.

Work in any partial rational quotient of the exponent variables. Group all candidate product forms a_i+q_b by their equality in this quotient. Introduce one affine field row for each group, with coefficient of x_b equal to the sum of p_i visiting that group. The right side is1 for the origin, p_e x_f for the combined top, and0 otherwise. Add the two fixed-coefficient rows as separate linear constraints. If this system is consistent, the quotient admits a **field-label relaxation**; that is not yet proof of a physically realizable positive rational factor or any intrinsic formula. If inconsistent, Gaussian elimination supplies a dual vector y on these rows such that y^T A=0 but y^T b !=0 in F_p.

Every actual further exponent equality coarsens the current product groups. Its product equations are exactly the sums of the constituent rows; the two fixed-coefficient equations do not merge. If y were constant on each actual merged product group, one could take that common coefficient on the summed equation, leaving the fixed rows weighted as before, and obtain the same impossible equality 0=y^T b. Therefore:

**An actual solution must identify at least two distinct current product forms whose dual coefficients differ.**

This is a necessary equality disjunction, not just a failed consistency check. It generalizes an unpaired-label collision trigger to simultaneous linear incompatibilities with unknown opposing residues. A dual certificate can be chosen by any exact elimination routine (a sparse one can reduce the branch set); no assumption about residues being unit coefficients or known in advance is required.

Enumerate those different-dual-weight pairs. If a proposed difference has all coefficients of one sign in the current free positive original-coordinate variables, reject that pair: it cannot be zero in any admissible completion. Otherwise impose equality, eliminate an occupied pivot using a positive multiplier (fraction-free rational quotient), normalize by a positive common gcd, recollect all product rows and recompute a certificate. Any true solution follows at least one branch of this disjunction. Every imposed nontrivial row reduces the free-coordinate rank, and there are finitely many product-pair branches at each depth. If all branches reject, no positive-weight completion can satisfy the field factorization; a consistent leaf is only a retained relaxation unless positive feasibility and all required distinctions are separately established. A node-budget cutoff returns unknown, never a false exclusion. This is different from treating inconsistency in one numerical or generic quotient as proof of global absence.

### Exact finite controls and applicability

[Dual linear certificate quotient replay](../code/residual-dual-certificate-quotient-replay.cjs) implements field elimination with full dual row tracking, exact sign-certified fraction-free equality branches, primitive row deduplication, and an explicit unknown cutoff. At each inconsistent matrix it independently checks y^T A=0 and y^T b!=0. The rank-two controls enumerate all possible positive equality ratios (and a generic no-new-equality ratio) independently, and compare with the certificate recursion:1800 finite field/exponent-label fixtures over p=2,3,5, seven supported and1793 rejected;3881 inconsistency certificates,2552 branch edges and2659 no-mixed-sign-pair closures. An additional180 known positive geometric binomial embeddings in three free weight coordinates all survive (no false reject or cutoff). The rank-two equivalence is a fixture check, not a claim that arbitrary higher-dimensional consistent leaves are realizable.

For future rank-seven replay, the coprime gap rectangles identify mandatory Q variables (their nonzero values can also be used as extra fixed or linear field constraints where known), while this solver can force exact cross-side equality rows even when none of those few individual label obligations eliminates a branch. Only the standalone theorem and controls are asserted here; integration with the full rank-decreasing Hall completion is a separate next step. No fixed target; 42 shapes,227 modes,4288 first-fractional obligations and general D>=23,d_+>=7 remain unchanged.


## 172. Fixed mandatory edge residues and variable-top dual completion (2 January 2027 UTC)

**Bounds / existing-idea audit at `dce11e83624e5311140677ef70a2f670b3b776d2` (rechecked after the unrelated §82 weighted-tree commit; original rank-seven audit at `69f868d8a476c7a0a59b4d641061cd6470960d20`).** Checked THEORY.md (blob 60d8313395751c526db00830ddaf4d9a7090853f), both indexes, fixed-defect rank shells, ternary-digit/growth map, continuation §§159–160,168–171, [standalone dual-certificate solver](../code/residual-dual-certificate-quotient-replay.cjs) (blob b52dd77cf74b623d7ee29f98b4e08c9ea6b05cc4), [pre-wrap replay](../code/rank-seven-prewrap-edge-replay.cjs), [common screen](../code/first-fractional-reverse-closure-replay.cjs). Prior §171 establishes the necessary different-dual-weight collision disjunction for each fixed field digit and top coefficient. **Strict extension:** eliminate the unknown top digit as a linear variable; impose exact mandatory edge digits on representative raw opposing variables without falsely fixing all unresolved coefficients, and combine the resulting field inconsistency branch with the existing Hall and rank-decreasing support completion. The new bound works on an abstract field-label relaxation only; positive prime-rational lifts and full formula geometry are separate.

### Free top digit and representative constraints

Fix all nonzero residual P digits over F_p, with P_0=1, but do not guess the opposing highest coefficient q_f. In the product-row matrix impose
```
P Q − p_e q_f Z^(e+f) = 1
```
as an affine linear system in the Q residue variables. Algebraically subtract the P_e coefficient in the column of q_f at the combined-top row, and keep constant RHS1 at the origin and zero elsewhere. Under any admissible positive realization the extreme labels 0 and e+f occur only from their extreme terms. If the system has a solution q_f=0, then P Q=1 in a torsion-free exponent group algebra. Since P has distinct nonconstant support, this is impossible: the Newton-polytope product identity makes the product polytope at least as large-dimensional as P's nontrivial segment (or use that Laurent polynomial units over a field are monomials). Thus every true solution has q_f!=0; treating it as variable loses no genuine factorization, and no enumeration of the p−1 possible top values is necessary. The same observation holds for a consistent formal partial quotient with distinct P labels. No new equality-merging assumption is introduced, since the combined-top equation, including its linear variable term, coarsens exactly like every other product equation.

Now restrict to the full-Newton-edge both-lower-letter case of §§167–170. All compulsory residual Q digits derived there are explicit monomials in P's nonzero edge digits. For lower count labels (j,b) with unique representation, the residue is
```
(-1)^(j+b) binom(j+b,b) w^j v^b.
```
At an essential endpoint e the coefficient is -u, since no lower words attain that edge index. At e+δ and e+η in the nontrivial-index case of §170, residues are 2u w and 2u v, respectively. In F_3 they are nonzero. These values must be used only when that compulsory label is proved by the relevant uniqueness/pre-wrap argument.

Suppose Hall target completion has identified at least one candidate opposing raw omission with the exact projected label t of such a mandatory residual coefficient C_t. Pick one deterministic representative candidate among the already equal labels (not a known prefix unit), fix its unknown field variable to C_t, and set the other currently equal candidates to zero. This is a **legitimate relaxation**: in any true further completion the residual field polynomial can be represented by assigning each actual collected coefficient to one of its compatible raw labels, particularly the established preferred representative for every compulsory label. The actual compulsory labels are distinct by their proofs. Additional not-yet-identified candidates can be given zero in that witness; we need not forbid their unknown future collisions. This variable encoding is not a claim that each raw arithmetic contribution itself has the assigned residue. At every known positive reverse prefix before δ, the collected coefficient is integral unit or absent (§147); its Newton residue is zero at positive edge height λt, so choose zero for all raw candidates already known to lie at those positions. Exclude the opposing leading reverse constant0 from this zero restriction.

Fixing representatives after mandatory target completion is essential: if no actual raw label for t has yet been identified, one cannot arbitrarily restrict a variable that might not belong to that target. Fixed-representative equations are unaffected by further product-group coarsening, which is exactly the hypothesis used in §171's dual certificate.

### Choice-free quotient branch and bounded exactness

For any current quotient, enumerate the nonzero P digit triples (eight over F_3), form the linear system with the variable-top equation and all fixed mandatory/zero rows, and find a contradiction certificate when it is inconsistent. Choose a certificate with a small set of different-weight mixed-sign product pairs among available inconsistent rows. If one coefficient triple has a consistent field solution, the current quotient is a retained relaxation. If all are inconsistent, take the union of their candidate equality disjunctions: every true solution realizes one digit triple, and by §171 must satisfy an equality between differently weighted product groups for that triple. Triples with no feasible mixed-sign pair can be discarded. If the union is empty, the current branch is impossible. Otherwise impose a candidate equality, recompute the projected labels and all mandatory target positions, and recur. The product-pair representative formula supplies exact signed rows in the original A/B omission coordinates.

A bounded variant remains sound: when the dual search budget or depth is exhausted, retain the current relaxation without claiming a contradiction. Only a complete necessary disjunction with every child rejected may eliminate the branch. The variable-top and fixed-digit tests are exact field feasibility, while the outer rank cap, positivity filters, and unfinished search remain necessary conditions. No feasibility of the full prime-reciprocal geometry is inferred from a surviving field leaf.

[Residual top-free dual module](../code/residual-top-free-dual-screen.cjs) verifies1000 independent symbolic matrices against enumeration of both nonzero top digits per ternary P choice, agrees on all inconsistency results and certificates (1426 union equality candidates,210 empty disjunctions), confirms100 known geometric binomial cofactors with fixed first residual digit, and10 genuine four-letter residual fixtures with fixed lower and essential endpoint digits. Gaussian elimination tracks the exact field dual, explicitly verifying its zero left side and nonzero RHS. The tests concern symbolic label equations and generic finite cofactors, not an intrinsic integer-complexity formula.

### Integrated rank-seven replay, exact budget and durable checkpoint

[Integrated dual replay](../code/rank-seven-prewrap-edge-dual-replay.cjs) extends the existing [common screen](../code/first-fractional-reverse-closure-replay.cjs) only for the both-edge subcase after the mandatory Hall/completion labels have exact projected representatives. It fixes all compulsory nonzero residual digits by the preceding monomial identities, excludes known positive integral-unit prefix labels, and uses the free top column. Distinct-dual-weight candidate pairs become signed original A/B omission equations, followed by the same normalized projection and rerun. Prior screen behavior remains unchanged without enabling this option.

Rebuilt the full input atlas from its source replays at d10feb13fb8bf2c87fcd1a4d71c57e49b7c55924, verifying every previous stage's counts and the §170 terminal 42 shapes,227 modes,4288 first-fractional branches. Replayed the two affected chain shapes (5 modes,55 first-fractional obligations,169 fine branches) with the new dual depth cap2 and budget32 candidate edges per profile. There are125 dual calls and1000 field-triple tests, **zero consistent field systems at the tested partial quotients**, 125 necessary collision disjunctions,2848 attempted equality edges, and89 retained cutoffs. All169 prior fine branches remain under this conservative budget. The old first profile distribution persists; a retained cutoff is not a feasible field solution. The overall count 42/227/4288 and bounds D>=23,d_+>=7 remain unchanged. This exposes a precise implementation bottleneck: do not charge instantly failed geometric or support-screen edges toward the expensive field-certificate budget in a subsequent pass; all discarded rows already have exact geometric reasons.

To avoid rebuilding the full historic atlas for every future affected-branch pass, the [source-pinned three-chain checkpoint](../tables/rank-seven-three-chain-checkpoint-172.json) preserves these exact retained witness states, the unchanged contribution of the other40 shapes (222 modes,4233 first-fractional branches), and the compact source-menu data from the rebuilt catalogues. The [affected-checkpoint runner](../code/rank-seven-checkpoint-replay.cjs) loads the screen without regenerating unrelated prior shapes, checks shape/count metadata, feeds the retained affected atlas into the next source wrapper, and adds the unchanged totals. A default full replay remains available and is the source of the complete historical census; the checkpoint is a verified relaxation snapshot, not an independent proof or a claim every listed witness is unique. Do not use it to change unaffected shapes. All prior source files, proofs and replay evidence are preserved. No fixed target.


## 173. Simultaneous dual-coordinate criterion for collision coarsening (2 January 2027 UTC)

**Scope and overlap audit.** Source pin `a45c32fc3b1500f8a173ca9a490c4a292f786c02`. Checked [THEORY](../THEORY.md), [integer-complexity index](index.md), [arithmetic-tree index](../arithmetic-trees/index.md), §§171–172 of this continuation, the general-tree state checkpoint §82, and [the variable-top residual screen](../code/residual-top-free-dual-screen.cjs), [common projection screen](../code/first-fractional-reverse-closure-replay.cjs) and [affected replay](../code/rank-seven-prewrap-edge-dual-replay.cjs). This is a strict extension of the single-dual-vector collision disjunction: it tests all dual directions together and groups all equalities forced by one geometric row. No change to any integer-complexity bound is claimed until integrated replay.

Let A x=b be the current affine system over a field, including its distinct current product rows and all fixed digit rows. Write W=ker(A^T), and choose any basis y_1,...,y_s of W. Put B=(y_i^T b)_i in F^s. If an equality identifies product rows r,t, put C_{rt}=(y_i[r]−y_i[t])_i. Fixed rows remain distinct. A collection E of such row identifications is a graph on product rows, with connected components exactly the merged row groups (isolated vertices included). Then:

**The affine system obtained by summing the rows in every connected component is consistent if and only if B belongs to span{C_{rt} : {r,t} in E}.**

Proof. A dual vector surviving the coarsening is precisely y in W constant on every component, with free coefficients at fixed rows. In basis coordinates y=sum_i h_i y_i, these conditions are h^T C_{rt}=0 for every edge. Such a vector obstructs consistency precisely when h^T B is nonzero. The annihilator of the annihilator of the column span is that span, over any field. The merged system therefore has no dual contradiction exactly when the displayed membership holds. This does not constrain actual coefficients beyond the affine system; positive geometric realizability remains a separate obligation. The top variable of §172 is an ordinary column, so its treatment does not alter the proof. A spanning forest suffices per merged group, and changing the chosen W basis applies the same invertible linear map to all vectors.

**Necessary geometric consequences.** Compute the family of pairs whose projected difference has both signs (or otherwise has not been proved impossible) in the positive-coordinate model. If B is outside the span even of their entire union, no further admissible quotient can satisfy the field equations. This is stronger than checking one inconsistent basis certificate at a time. For each primitive rational geometric difference row g, group all product pairs with normalized difference g, allowing either orientation. Imposing just g identifies precisely the corresponding pairs in the current quotient; its exact *one-row* field feasibility is determined by B membership in the span of that group's difference columns. In particular if B=0 the current field system is consistent; if B≠0 and B belongs to no such one-row span, any actual completion must have at least two linearly independent new geometric equality rows. More generally an allowed collection of geometric equality rows provides a computable obstruction via all pairs forced into their rational span, not just the generating pairs. A single sign-mixed row may force many pair mergers, so counting pair edges alone cannot certify a geometric rank lower bound. The full rank claim follows because distinct primitive lines are not proportional, and any rank-one completion has precisely one such line. Enumerate nonzero P digit tuples as in §172; reject only if every tuple rejects. No inference about an intrinsic complexity lower bound is valid without the normalized reciprocal-witness hypotheses.

[Exact dual-coordinate coarsening replay](../code/residual-dual-span-coarsening-replay.cjs) independently compares the span test to direct Gaussian consistency after merging rows: 14,400 exact tests over F_2,F_3,F_5, 5,525 consistent, 802 instances in which even the union of all admitted edges cannot repair the system, 3,727 unsuccessful single-group tests, and 1,800 order-independence controls. A minimal joint obstruction over F_3 has two zero coefficient rows with RHS 1,1 and the sole candidate edge joining them: both elementary dual certificates individually see a candidate, whereas B=(1,1) is outside span(1,−1). Thus a joint criterion can certify failure where an arbitrary choice of one basis certificate merely branches. These are finite linear-algebra fixtures, not a census of the reciprocal atlas. Next integrate the simultaneous criterion into the source-pinned §172 checkpoint, charging expensive field calls rather than inexpensive geometrically rejected rows.


## 174. Positive-coordinate joint coarsening and rank-two residual completion (2 January 2027 UTC)

**Existing-idea/proof-overlap audit at `3b5c455acf3463e164ccb07f8560c87c07378200`.** Checked THEORY.md, both proof indexes, §§167–173, the [source-pinned §172 checkpoint](../tables/rank-seven-three-chain-checkpoint-172.json), [ordinary dual screen](../code/residual-top-free-dual-screen.cjs), [full dual-span replay](../code/residual-dual-span-coarsening-replay.cjs), common projection screen and prior wrapper. §173 gives a full-dual span criterion but does not apply actual geometric positivity restrictions or integrate it with the atlas. **Strict extension:** prefilter each primitive product-row difference by direct positivity constraints, apply the full joint coarsening in its connected-component form and exact one-line tests when the current product-label rank is at most two. Previous proof and replay defaults are preserved.

### Geometry-filtered full coarsening

Every current exponent coordinate has an evaluation against positive original-coordinate values X_i. Known strict inequalities are linear forms L(X)>0 and weak ones are L(X)≥0. In particular include every projected individual factor weight, strict nonminimal-root excess, the consecutive strictly increasing P-support gaps, and the established extra ordering forms of the common screen (honoring their strict/weak flags). Suppose a candidate equality between two product positions is represented by primitive signed row g, normalized to have g_h>0 at its first nonzero coordinate. On the locus g(X)=0 we have
```
g_h L(X) = (g_h L − L_h g)(X).
```
If the transformed form has no positive coordinate, a strict inequality is impossible. For a weak inequality the same conclusion follows only if at least one transformed coordinate is negative. This generalizes the original mixed-sign check without a linear-programming oracle; it uses exact integer cross multiplication, and does not assert that passing proves simultaneous positivity. The check is per primitive equality line, not per raw representative pair.

Let G be the graph of current distinct product-label groups with edges only for still-allowed equalities. Any true completed quotient merges groups within connected components of G, never across them. Summing every product equation within each full connected component gives a system that is a relaxation of every allowed completion, since fixed coefficient rows are not merged. If this maximally coarsened system is inconsistent, all actual completions fail. This is exactly §173's full-span test: component forests span all edge-difference columns in the dual-coordinate space. Performing the equivalent coarsened Gaussian test is particularly cheap for large components and avoids repeatedly constructing all dual-coordinate edge vectors.

### Rank-two joint line test

Let V be the rational linear span of the current P and Q exponent labels (both include origin), and suppose dim V≤2. Any actual evaluation is a nonzero linear map V→R because the P support strictly increases. Its kernel has rational dimension at most one. If the current field system is inconsistent, at least one new product-row equality must hold, and hence the entire set of new equalities lies on a single primitive rational line in V. For each remaining allowed line g, merge **all** current product pairs whose difference is proportional to g (not merely a representative edge). The resulting grouped affine field system must be consistent for any genuine completion with that equality line. If every allowed line fails, the current coefficient tuple is impossible. Otherwise the allowed dual certificate disjunction can be intersected with the successful lines. This tests the exact field equations after a one-dimensional geometric equality kernel, not merely one inconsistent dual basis vector. Success still does not certify positive-weight geometry or the whole arithmetic formula. The dimension bound is checked by exact 2-by-2 minor cross multiplication with the label coordinates; no floating rank test.

For higher-dimensional V only the general component obstruction and the filtered single-dual disjunction are applied; one-line failure alone does not eliminate a higher-rank witness. Coefficient tuples are enumerated as in §172. For each tuple the grouped-label allowed edges are precomputed once and reused across its Gaussian certificate rows and other tuples, rather than recomputing their primitive difference for each certificate. In rank≤2 tests every line separately, with actual merged equations plus unchanged fixed rows, including the free top variable.

### Controls and integrated effect

[Joint positive dual replay module](../code/residual-joint-positive-dual-screen.cjs) reuses the prior 1000 variable-top controls, with 973 empty equality disjunctions after the stronger test (old 210); all 100 known geometric binomial fixtures and 10 four-letter fixtures remain consistent. Independent rank-two checks evaluate 3936 admissible positive ratios across 450 symbolic fixtures, including 90 constructed geometric embeddings: 101 actual consistent evaluations and every such evaluation either has a consistent current quotient or follows a retained equality line. These are finite checked evaluations, not a general empirical proof of the positivity converse. All projected coordinate additions and subtractions are checked safe integers, with BigInt cross multiplication for the geometry tests.

[Joint affected-branch wrapper](../code/rank-seven-joint-positive-dual-replay.cjs) enables the stronger screen only in the both-edge case after exact mandatory target completion. It charges a budget of six expensive joint field obligations per profile, with a separate conservative cap of192 raw edges, at most two dual levels (overall depth cap8 also retains unknown); cuts never assert rejection. Applied to the source-pinned §172 affected checkpoint, the same two shapes, five modes, 55 first-fractional branches and169 finer alternatives were replayed. Across 623 field obligations (4984 coefficient triple tests), 74,263 distinct primitive-line instances were tested and 33,219 excluded by explicit strict/weak positivity restrictions. The full component coarsening closes702 digit triples. All2248 tested rank-two equality lines fail their grouped affine system, giving244 additional rank-two tuple closures; 88 complete field obligations have an empty required disjunction, zero current field systems are consistent, and 535 nonempty disjunctions prompt8593 equality edge tests. There are85 conservative cutoffs. Two finer alternatives close, leaving **167** within the two affected chain shapes. Global counts remain **42 shapes, 227 modes, 4288 first-fractional branches**; D≥23,d_+≥7 unchanged.

[Current verified checkpoint](../tables/rank-seven-three-chain-checkpoint-174.json) retains the new affected atlas and unchanged40 other shapes (222 modes and4233 first-fractional obligations). The [checkpoint runner](../code/rank-seven-checkpoint-replay.cjs) accepts both historical and joint source wrappers; the previous file and defaults are retained. These are exact necessary disjunctions and finite screen bypasses, not a search for an exponent or a claim of fully realized witness geometry. Next extend the exact rank-based test to rank three constrained positive flats and improve remaining high-rank certificates; the rank-two closure is especially strong.


## 175. Positive rank-three collision planes and exact coordinate-cone rays (2 January 2027 UTC)

**Overlap audit at `3d48d37c93e5752194fd6ce9a79f5ff28f19234b`.** Checked THEORY.md, both proof indexes, [fixed-defect rank shells](fixed-defect-rank-shells.md), [canonical digit map](../research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md), §§171–174 and the [joint positive dual screen](../code/residual-joint-positive-dual-screen.cjs), [common projection screen](../code/first-fractional-reverse-closure-replay.cjs), and [§174 affected checkpoint](../tables/rank-seven-three-chain-checkpoint-174.json). §174 tests the entire possible collision kernel for rank two; for higher rank it only applies full-component and single-certificate tests. **Strict extension:** exact two-dimensional kernel coarsening in rank three, with a complete strict-positive-original-coordinate ray criterion. The new bound concerns normalized reciprocal forest witnesses under their established hypotheses, not arbitrary positive formulas or intrinsic integer-complexity lower bounds.

### Projective rank-three completion

Let V be the rational span of all current P,Q labels, of dimension3, when the current grouped affine field system is inconsistent. It includes both origins. Any actual nonzero evaluation V→R has kernel of rational dimension at most2; new equality rows must lie in this kernel. There are three possibilities. No further collision cannot repair the current system. A rank-one collision span is tested by coarsening every pair whose difference is proportional to one primitive signed row, as in §174. A rank-two collision span is generated by two independent admitted product differences; enumerate their rational plane and all product pairs lying in it. Select three original coordinates inducing an injective linear map V→Q^3 by independent 3-by-3 minors, using exact determinant tests to verify the whole label span. In these coordinates a collision plane has primitive normal vector n (unique up to sign), obtained from the cross product of its two generator rows. Product equations coarsen exactly by the integer labels n·v. Distinct primitive normal vectors modulo sign enumerate all such planes. Fixed field equations remain distinct.

A candidate two-row geometric completion is tested by this whole-plane affine system, not by just the two chosen generator equalities. Any real solution follows at least one of these rank-one or rank-two possibilities. When a line g is contained in a tested admissible plane, a consistent one-line coarsening would force that plane coarsening to be consistent as well: summing additional product rows preserves consistency. Therefore it suffices to test the admissible planes and separately test only the lines that occur in **no admitted plane**. For a given digit tuple retain every allowed primitive line belonging to a consistent plane or a separately consistent isolated line, and intersect with an existing dual certificate disjunction. If none remains, the tuple is impossible. The field test is exact for the specified coarsening, while a positive geometry leaf may still fail other arithmetic conditions; do not claim physical realization from feasibility of the matrix.

### Exact strict-positive original coordinate cone

The sign filter of §174 is necessary for a single equation, but individual transformed inequalities need not imply joint positive feasibility. For rank-three evaluation rays one can decide the original-coordinate positivity exactly. Choose basis a,b,c of V in the full original coordinate row space, with three-coordinate projections A,B,C and nonzero determinant E=det(A,B,C). For each original coordinate h define the integer column
```
C_h = sign(E) [ a_h (B×C) + b_h (C×A) + c_h (A×B) ].
```
Then for every v in V, dot(proj(v),C_h)=|E| v_h, by the three basis identities and linearity. Thus the evaluation vector in three coordinates induced by original positive variables X_h is, up to a positive common scaling, exactly Σ_h X_h C_h. The columns span R^3 because the projected basis is invertible. A direction n admits an evaluation with **all** original X_h>0 if and only if n is in the interior of their finitely generated convex cone. Indeed a strictly positive combination is strictly positive on every nonzero supporting dual direction. Conversely, for an interior point subtract a sufficiently small positive multiple of Σ C_h while staying in the cone, represent the remainder by nonnegative coefficients, and add that positive quantity to every coefficient.

This interior test has an exact constant-dimensional implementation. The dual cone consists of z with z·C_h≥0 for all h and is pointed by full column span. If not {0}, the sum of the columns is strictly positive on its nonzero points; slice by its value1 to get a bounded polytope. Every vertex has at least two linearly independent active column constraints in addition to the slice equation, giving a dual extreme ray proportional to a cross product C_i×C_j. Enumerate these cross products in both orientations, retain only nonzero normals having nonnegative dot product with every column. The dual cone is generated by the resulting rays by the vertex description of the slice. Hence the exact strict-interior criterion is
```
n·z > 0 for every retained nonzero dual facet normal z.
```
If none exists, the original cone is all R^3 and the criterion is vacuous. Rank or zero boundary rays do not pass unless the cone is all space. This proof also covers lineality in the original cone; no unwarranted assumption that it is pointed is made.

Test both signs of a plane normal with this criterion and the additional established strict/weak forms lying in V, whose evaluations are exact n dot their projected coordinates. Forms outside V may safely be ignored for this necessary screen, not claimed satisfied. If neither sign passes, reject the plane before any field arithmetic. This is a complete check for **original positive coordinates on the evaluation ray**, with all tested extra forms inside V accounted for, not a complete test of all original witness restrictions. The integer projection and cross-product proof is independent of p.

### Bounded integration, controls and applicability

[Rank-three positive-plane screen](../code/residual-rank-three-plane-dual-screen.cjs) precomputes distinct admissible lines, enumerates normalized plane normals, applies the cone and strict/weak filters once to each and reuses exact coarsening maps across digit tuples. If the line-pair catalogue would exceed30,000 or there are more than256 admitted planes, retain the §174 necessary disjunction rather than claiming complete rank-three exclusion. Higher-dimensional cases still use the earlier safe screens. This conservative cap affects only pruning completeness. The underlying rank-three theorem is finite and exact without caps, and independent of the numerical exponent target.

All historical §174 controls replay unchanged (1000 variable-top, 450 rank-two fixtures/3936 ratio evaluations, 90 known rank-two embeddings). A new independent rank-three evaluator enumerates positive normal rays from raw pair differences plus small positive evaluation vectors: 110 fixtures, 2610 distinct enumerated positive rays, 4906 direct field checks, 171 actual consistent evaluations including169 with at least two independent collisions, and 40 known geometric constructions. Every actual consistent evaluated ray follows a retained equality or an already consistent current quotient; all70 random non-embedding fixtures have empty candidate disjunctions. These controls are not a census of all real directions. An independent conic-basis enumeration for the strict-positive cone solves feasibility of n−εΣ C_h with ε>0 by examining all independent triples of columns and exact rational intervals for ε (conic Carathéodory in dimension3, extend a smaller independent support to a basis with zero coefficients). 397 full-rank column fixtures give 3176 cone comparisons, 1452 positive, and 397 constructed positive-coordinate controls; all match the dual-facet criterion (931 normals across fixtures).


**Integrated affected replay.** [Rank-three wrapper](../code/rank-seven-plane-positive-dual-replay.cjs) applies the new screen only in the both-edge residual regime after mandatory target completion, retaining §174's six expensive-obligation,192-raw-edge and two-dual-level budgets. Replayed [§174 snapshot](../tables/rank-seven-three-chain-checkpoint-174.json), containing two affected shapes, five modes,55 first-fractional branches and167 finer alternatives. Across620 field calls and4960 coefficient tuples, there are367,407 distinct plane-normal instances tested, 328,690 excluded by exact positive-cone and established strict/weak orientation tests, 296,711 admitted plane/field tests **all inconsistent**, and 67,237 remaining isolated one-line field tests all inconsistent. The resulting rank-three test closes3355 coefficient tuples, in addition to508 full-component closures. Four rank-three catalogue caps are conservatively skipped. Overall477 field obligations have empty required disjunctions (previous88); 143 have nonempty disjunctions and 3043 candidate equality edges are visited. No current uncoarsened field system is consistent. All85 remaining conservative cutoffs persist; all167 fine alternatives and global42 shapes,227 modes,4288 first-fractional obligations are unchanged. This is a stronger necessary screen, **not** a claim of a new rank bound: D≥23,d_+≥7 remain. The reduction in dual branches from535 to143 is genuine within the recorded replay, although the full plane test adds substantial work.

[Updated affected checkpoint](../tables/rank-seven-three-chain-checkpoint-175.json) makes the new retained witness rows and unchanged other40 shapes available without rebuilding the full atlas. [Runner](../code/rank-seven-checkpoint-replay.cjs) lazily loads the appropriate dual screen for historical, rank-two and rank-three wrappers; older files and evidence remain. The concentrated unresolved obstruction is now higher-dimensional or a conservative budget cutoff, not a rank-three system surviving an exhaustive admitted-plane field test. Future work: enumerate planes only through the chosen short dual disjunction, caching geometric normals and coarsened systems across tuples, and use the now-complete rank-three test as a child closure after one or more independent high-rank equality rows. Do not give fixed-target significance to this result.


## 176. Certificate-targeted planes and inherited field-only quotient closure (2 January 2027 UTC)

**Literal-one synthesis / existing-idea audit at `6866c4f18d9dc6f8bc117d10e1a3539dabd03890`.** Checked THEORY.md, both topical indexes, [fixed-defect rank shells](fixed-defect-rank-shells.md), [sparse-digit chambers](sparse-digit-chambers-and-cube-rigidity.md), [ranked residue window counting](ranked-residue-window-counting.md), §§171–175, [rank-three screen](../code/residual-rank-three-plane-dual-screen.cjs), the [common screen](../code/first-fractional-reverse-closure-replay.cjs) and [§175 affected checkpoint](../tables/rank-seven-three-chain-checkpoint-175.json). §175 enumerates all admitted geometric planes, or falls back if its catalogue cap is reached; the next exact outer quotient choice still reruns all full geometric/Hall conditions. **Strict extension:** prove and use a certificate-conditioned plane family and field-only child closure with inherited fixed residues, including higher rank parent quotients. The older full plane theorem and replay defaults remain intact.

### Localizing the rank-three proof to a single certificate row

Let A x=b be a currently inconsistent field system with product rows grouped by projected exponent labels, and fixed rows representing compulsory coefficients. Pick any exact dual certificate y^T A=0,y^T b≠0. Its set S of admissible primitive difference lines between product groups weighted differently by y is a necessary disjunction (§171); every actual completion follows at least one g in S. There is no need to enumerate collision planes that contain no g in S. For given g, first test the affine system after summing precisely the groups identified by that one line. If consistent, retain g as a field relaxation. If inconsistent and the current label span has rank at most2, g is impossible by the exact one-line argument of §174. If the span has rank3, every actual further equality kernel containing g is either this line alone or lies in a rank-two plane generated by g and a second admissible difference h. Enumerate just those normals g×h in the rank-three coordinates of §175. Deduplicate the primitive normal and apply its exact positive-coordinate cone test and tested extra inequalities. The whole-plane coarsening must have a consistent field system for any true completion following g. Therefore if all such admitted planes fail, g itself may be removed from the selected necessary disjunction. This conclusion is independent of whether any planes not containing g are consistent or even enumerated.

A plane is tested at most once per digit tuple even if it occurs through multiple lines of S; its geometry and grouping depend only on label positions, so they can be cached across digit tuples. This is a logical reduction of the candidate family, not an assumption that solving one line forces a particular second line. A cap on a single line's plane tests retains that line as unknown. In particular one incompletely enumerated family's cap does not force abandoning exact exclusions in other families.

### Higher rank field-only child lemma

Suppose the current label span is higher than three and g is a necessary candidate equality line. Form the exact quotient by the normalized projected row g as follows: choose its first nonzero entry g_h>0 and replace each row form v by
```
v' = g_h v − v_h g.
```
Divide all new coordinates by any common positive integer gcd to control growth. This maps all current product labels and established strict/weak geometric forms through the same linear quotient. The row g is killed, every actual point satisfying g(X)=0 evaluates v' as a positive common multiple of v, and the rank of the span of labels drops by one. Form the child affine field system by summing the original product rows that now have equal projected labels; **keep all original field unknowns and all fixed coefficient rows**. The right-hand side, including any variable-top contribution, is transformed by the same group summation. This is exact for that coarsening.

The old fixed representative constraints from §172 remain necessary: for an actual further completion, the chosen representative of a previously identified mandatory label can still be assigned the prescribed collected residue and other candidates for that label can be zero. Mandatory labels proved distinct by their hypotheses cannot merge in an actual completion; extra raw candidate variables remain permitted and may merge. No fixed field variable is deleted, merged, or assigned anew. Thus any actual solution following g satisfies the child system, despite any omitted new constraints which a full arithmetic/Hall screen might later force. If the projected positive-coordinate component obstruction, rank-two line test, or certificate-targeted rank-three plane test proves the child has no possible further field solution, then g itself can be excluded **without** running the full outer arithmetic/Hall replay. A retained child is only a relaxation and must still undergo the full necessary geometry checks if pursued.

This lemma applies to any rank, with the strongest current child closure when the parent rank is four (one equality leaves rank three); higher rank children may already fail the maximal component coarsening. The proof can be iterated with arbitrary finite depth, but the implementation below uses only one additional field-only look-ahead. It reuses child geometry across coefficient tuples but recomputes each tuple's exact grouped field equations; a budget cut or oversized transformed coordinate conservatively retains the original candidate. This is not a replacement for the full geometric screen and cannot assert physical witness existence.

### Exact controls

[Targeted quotient dual module](../code/residual-targeted-quotient-dual-screen.cjs) preserves the established 1000 variable-top, 450 rank-two and110 rank-three fixtures, 397 positive-cone tests and all known embeddings. It additionally checks 150 four-coordinate fixtures by independent direct evaluation at 2400 positive integer directions, including 50 known geometric embeddings. Among those evaluations101 have consistent field equations; every one follows a retained equality line or consistent current quotient. 459 distinct projected child contexts and1493 digit-specific child checks are performed in these fixtures, ruling out1104 parent line alternatives by the inherited child tests. These finite fixtures compare exact field equations, not actual intrinsic integer-complexity values. BigInt quotient arithmetic is exact; only when results are provably safe integers are they converted for the current replay, otherwise that child is retained as unknown.


A further 500 independent projected-variable matrix reconstructions (9341 rows) compare the inherited group-sum matrix directly against reconstruction from projected P,Q labels and the same fixed coefficient rows, with exact agreement. This specifically checks that the free top and compulsory coefficient terms survive the quotient without reassigning raw variables.

**Integrated affected replay.** [Certificate-conditioned wrapper](../code/rank-seven-targeted-child-dual-replay.cjs) enables the field-only child test with at most four distinct child geometries per root obligation (one extra field-only level), reusing them across coefficient tuples. Throughout it preserves the six expensive outer calls/192 raw edges/two dual levels from §175, plus conservative rank-three caps per selected line. On the [§175 affected checkpoint](../tables/rank-seven-three-chain-checkpoint-175.json) the 167 fine alternatives are all retained, with no claim of a new rank lower bound. Across620 outer field calls and4960 root digit triples,564 projected child contexts yield4318 digit-specific child checks, **4272** contradictions, and46 retained child relaxations. 24,056 candidate-line instances are left unknown by the distinct-child cap; none overflow. In the root and internal child field systems together there are276,487 plane-normal tests, 250,676 excluded by positivity, 196,797 admitted plane-field tests (four pass), 94,800 single-line field checks (all fail), 7348 rank-three closures and803 whole-component closures. No rank-three plane catalogue is skipped. Of the root obligations,479 have empty required disjunctions,141 require branching,2483 geometric edges are visited, and85 conservative outer cutoffs remain. This reduces the outer branch-edge count from3043 with the inherited child lemma, while preserving the two affected shapes, five modes,55 first-fractional branches and unchanged40 other shapes. Overall **42/227/4288**, D≥23 and d_+≥7 unchanged.

[Source-pinned updated checkpoint](../tables/rank-seven-three-chain-checkpoint-176.json) preserves the retained affected states. [Runner](../code/rank-seven-checkpoint-replay.cjs) lazily selects the new module without changing historical modes. The new 4272/4318 child contradiction count reveals that the main remaining obstacle is the conservative number of distinct higher-rank child geometries allowed rather than individual lower-rank field systems. Next derive a sufficient shared certificate or a quotient-line equivalence that collapses many of those 24,056 candidate-line instances at once, instead of simply raising a raw budget. No pure-power target or intrinsic complexity improvement claimed.


## 177. Conditional positive pair compatibility and higher-rank neighborhood coarsening (2 January 2027 UTC)

**Bounds synthesis / existing-idea audit at `f2e1ca3fca1ec3a9e45955d69e652e98a055f668`.** Checked THEORY.md, both topical indexes, [fixed-defect rank shells](fixed-defect-rank-shells.md), [canonical digit map](../research-ops/consolidation-2026-12-15/ternary-digits-growth-shells-and-sparse-factors.md), [weighted normal forms](../arithmetic-trees/general-weighted-formula-normal-form-2026-12-15/README.md), §§171–176, the [targeted child screen](../code/residual-targeted-quotient-dual-screen.cjs), common screen, wrapper and §176 checkpoint. §174 tests individually admissible equality lines and maximal component merging, §175 tests exact rank-three planes, §176 inherits a field-only child with a distinct-child cap. **Strict extension:** condition the maximal component obstruction on each necessary equality line simultaneously with every other possible line, in arbitrary rank, before spending any field-only child budget. The restriction is conservative: it does not require the relaxed neighborhood to be jointly realizable, and it does not transfer to intrinsic complexity without the normalized reciprocal forest hypotheses.

### Pair positivity criterion

Let g,h be two distinct primitive rational difference lines of current product labels, hence independent. In original positive coordinates X∈R^d write columns c_i=(g_i,h_i). Then

```
∃ X_i>0 with g·X=h·X=0
  ⇔ cone(c_1,…,c_d)=R²
  ⇔ for every nonzero c_i, there are columns c_j,c_k
     with det(c_i,c_j)>0 and det(c_i,c_k)<0.
```

The columns span R². If the positive equation holds then −c_i is a nonnegative linear combination of other columns for each i, so the conical hull contains the full linear span. Conversely if the cone is the entire plane, for every nonzero column express −c_i as a nonnegative combination of columns and add those dependencies with coefficient1 on that column. Zero columns can receive an arbitrary positive coefficient. The sum of the dependencies is strictly positive on every coordinate. For the last equivalence, a full-rank proper finitely generated plane cone is contained in a closed halfplane whose bounding line contains at least one nonzero generator (choose a supporting boundary of the angular hull). Thus for that generator every determinant has the same weak sign. Conversely a generator with all determinants of one weak sign defines a proper containing halfplane. The test uses only pair determinants and supplies the exact positive-equation decision, independently of finite-field coefficients.

For an additional established strict or weak form L, pick two pivot coordinates i,j with D=g_i h_j−g_j h_i≠0 and set A=L_i h_j−L_j h_i and B=g_i L_j−g_j L_i. The row

```
L' = sign(D)(D L − A g − B h)
```

has L'(X)=|D|L(X) on the simultaneous equality kernel. For a strict form, reject if every coordinate of L' is nonpositive. For a weak form, reject if all are nonpositive with at least one negative. This is a sufficient rejection, not a complete joint test of all inequalities. Both tests use exact integer arithmetic (safe small coordinate products or BigInt); the pivot projection for arbitrary forms uses BigInt without truncation.

### Conditional neighborhood coarsening and general fixpoint

Let G contain all individually admissible equality lines, each with its full set of product-row pairs. For a selected certificate-disjunction line g, define N(g) to consist of g and all h∈G passing both joint positivity and the additional necessary-form screen. If an actual completion satisfies g·X=0, every product-row equality at X lies in N(g). Merge **all** row pairs belonging to N(g) into connected components, including those that might not coexist. If the inherited affine field system, with product rows summed by these components and all fixed rows unchanged, is inconsistent, no actual completion following g exists: any actual equality partition refines this maximal neighborhood partition, and further merging a consistent field system preserves consistency. Thus elimination is sound even in ranks higher than four, without projecting all geometric data or exhausting a specific lower-rank child catalogue.

The theorem also permits a monotone fixed-point variant. Maintain a set U of lines not yet excluded for the current coefficient tuple. For each g∈U, use N(g)∩U to form the coarsening. Delete g if that relaxed system is inconsistent. Inductively every line realized by an actual completion remains in U, because all its equality pairs are mutually compatible and none has been excluded earlier; each coarsening is coarser than the actual equality partition. The process stabilizes after at most |G| deletions and any empty selected dual disjunction proves inconsistency. This is a general higher-rank finite certificate propagation theorem, not a claim that the surviving lines form a realizable equality kernel. The integrated implementation below uses only the first conditional neighborhood check on the chosen certificate lines, not the full fixpoint. Shared compatibility and component maps are cached across every digit tuple of a geometric obligation.

### Replay and applicability

[Conditional pair module](../code/residual-pair-compatible-dual-screen.cjs) retains all previous independent rank-two/three/four and inherited-matrix controls. Its positive-pair criterion is independently compared to the union of supports of nonnegative kernel extreme rays: each extreme ray has support at most three by the two independent equations and the one-dimensional minimal-support dependence criterion; one- and two-column supports and all triple cofactors are enumerated. A positive vector exists iff the union covers all coordinates. Across 17,969 independent pairs, 13,967 are positive; 2,564 use large exact coordinates and 5,970 have an explicitly constructed positive null vector. All agree. The inherited 150 rank-four fixtures/2,400 direct evaluations again retain every tested actually consistent evaluation; 500 independent inherited matrix reconstructions/9,341 rows remain exact.

[Integrated wrapper](../code/rank-seven-pair-compatible-dual-replay.cjs) and [checkpoint](../tables/rank-seven-three-chain-checkpoint-177.json) replay the two affected chain shapes, five modes and55 first-fractional branches from §176. In 619 field obligations (4,952 root coefficient tuples), there are 451,468 distinct joint line-pair geometry tests, 229,637 excluded; 3,623 cached neighborhood contexts and 28,374 digit-specific neighborhood field tests exclude **3,369** higher-rank candidate line instances before inherited child construction. The unchanged four-child cap now leaves 20,768 line instances unknown rather than24,056; 4,185 of4,237 child tests exclude their conditioned lines. There are478 empty root disjunctions and141 branched obligations, with2,199 outer dual-edge visits rather than2,483 (§176); 85 conservative outer cutoffs remain. Different retained witness choices can change the number of field calls, so these are measured replay counts, not a uniform per-instance speed bound. All167 finer alternatives remain; global **42 shapes,227 modes,4,288 first-fractional branches, D≥23 and d_+≥7** unchanged. The new proof/pruning is stronger, not a new global rank lower bound. No fixed numerical exponent tested.


## 178. Second certificate disjunction and common-neighborhood closure without projected children (2 January 2027 UTC)

**Literal-one synthesis / overlap audit at `ed539a3fcf625d8607496d63c79fde2d9a66f779`.** Checked THEORY.md, both topical indexes, [asymptotic synthesis](asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md), [fixed-defect rank shells](fixed-defect-rank-shells.md), [sparse-digit chambers](sparse-digit-chambers-and-cube-rigidity.md), [ranked residue windows](ranked-residue-window-counting.md), §§171–177, the [pair-neighborhood screen](../code/residual-pair-compatible-dual-screen.cjs), common source screen, wrapper and §177 affected checkpoint. §176 explicitly constructs a projected child and reuses its geometry, with only four distinct expensive children per root. §177 adds a necessary pair-compatibility neighborhood and monotone line-elimination principle, but does not exploit a second dual certificate within each conditioned line. **Strict extension:** derive another exact necessary disjunction using the original product-row graph and the field quotient by one line, then test simultaneous two-line neighborhoods without constructing a projected child geometry. This is rank-independent and keeps all compulsory coefficient variables and fixed equations.

### Original-coordinate second-certificate lemma

Let G be the set of all individually admitted nonzero primitive difference lines between original grouped product labels; each line contains every corresponding row pair. Let N(g) be the pair-compatible neighborhood of §177. Let M_g be the affine system obtained by merging precisely the original groups joined by g. The quotient partition can be represented by a map π from original product row indices to consecutive distinct group indices. The fixed coefficient rows follow these grouped product rows unchanged. If M_g is consistent, g remains a necessary relaxation and this lemma alone cannot eliminate it.

If M_g is inconsistent, choose any dual certificate y on its rows: yᵀA_g=0, yᵀb_g≠0. Pull the product part of y back by π. An actual completion satisfying g must contain a second original line in the finite set

```
D_g = { h in N(g) \ {g} : some original pair (u,v) on h
        has π(u)≠π(v) and y[π(u)]≠y[π(v)] }.
``

Proof: every actual extra equality line is in N(g); if none of its pairs connects two g-groups of different dual weights, each actual final group has constant weight y. Summing product rows according to that actual coarser partition preserves the dual contradiction, while fixed rows retain the same certificate coefficients. This contradicts existence of a field solution. Thus D_g is a necessary disjunction even if multiple distinct original lines project to a single child equality, and no projection of their geometric forms or coefficient variables is needed. It is sound to choose the shortest such D_g among exact available certificate rows, with no independence assumption beyond the fact that h ≠ g survives the first quotient.

For each h∈D_g, every actual additional original equality line lies in **N(g)∩N(h)**, by §177's pair necessity. Coarsen the original field system by all row pairs on those intersecting-neighborhood lines at once, leaving fixed rows unchanged. (Both g and h belong to this intersection because they are mutually compatible.) If that coarsened system is inconsistent, g and h cannot both be realized. If every h in D_g is excluded in this way, g itself is impossible. This is strictly more restrictive than testing N(g) alone, because consistency after merging a larger collection does not ensure consistency after merging a smaller one. The test does not claim all lines in a common neighborhood can coexist; it remains a maximal-merger relaxation. It is independent of rank, and can be iterated: a certificate on the coarsening by an already conditioned tube of lines yields a new necessary disjunction of additional original lines, restricted to their common compatibility neighborhood. At each node, an inconsistent relaxation by the full remaining common neighborhood closes that node. If the full finite search is used, the actual equality kernel is never discarded. This does not establish completeness of geometric realization, because simultaneous positive feasibility and additional forms could still obstruct a field-consistent quotient.

### Bounded integrated evidence

[Second certificate module](../code/residual-second-certificate-neighborhood-screen.cjs) factors the original field elimination into a reusable checked dual-witness routine. For a candidate g left unknown by §176's four-distinct-child cap, it builds only the one-line group map π and the corresponding affine field system. At most twelve second-disjunction lines and 64 distinct double-neighborhood group maps per geometry are tested. Any cap conservatively retains the candidate. All original row sums and fixed coefficients are inherited. Geometry is cached across digit tuples; the double neighborhoods use a symmetric key for g,h. The earlier 17,969 pair controls, 150 rank-four fixtures, 500 direct inherited reconstructions, and all rank-two/three/cone controls still pass. New independent rank-five controls use 120 fixtures and 3,840 direct positive evaluation directions; all80 actually consistent evaluations are retained, including40 known embeddings. These small fixtures exercise four second-certificate calls and two double-neighborhood field tests; they are regression controls, not an exhaustive real-direction census.

[Integrated wrapper](../code/rank-seven-second-certificate-neighborhood-replay.cjs) and [checkpoint](../tables/rank-seven-three-chain-checkpoint-178.json) replay the affected §177 atlas. Across 618 root field calls/4,944 coefficient tuples, the previous pair screen retains its 3,369 exclusions. All20,768 candidates where the expensive projected child was unavailable are subjected to the second-certificate lemma; none has a consistent one-line quotient. 11,835 have second disjunctions wider than twelve and are safely retained. 1,579 distinct double neighborhoods give10,278 field tests, of which8,642 are relaxation-consistent; **291 parent line instances** are completely excluded by the new second disjunction. The 64-context cap is not reached. The remaining child-unknown count is20,477; outer dual-edge visits fall from2,199 to2,161, with141 branched obligations and85 prior outer cutoffs. All167 fine alternatives remain and the unchanged other40 shapes are preserved. Global **42 shapes,227 modes,4,288 first-fractional branches; D≥23 and d_+≥7** unchanged. This is genuinely stronger necessary theory, but no new numerical rank bound. The main weakness is that pairwise compatibility does not imply joint positivity of three independent equality forms. A next mathematical screen can test simultaneous rank-three positivity in original coordinates for each additional line conditioned on g,h, reducing N(g)∩N(h) without enumerating full projected children. No fixed numerical exponent tested.


## 179. Exact simultaneous three-line positive closure and projected-form neighborhood pruning (2 January 2027 UTC)

**Arithmetic bounds synthesis / overlap audit at `6fb41befe943d7e64af6a94d6796456b921d223f`.** Checked THEORY.md, the two topical indexes, fixed-defect rank shells, canonical ternary digit/growth map, weighted normal forms, §§171–178 and the second-certificate source, common screen, wrapper and §178 snapshot. §175 tests positive evaluation rays in a rank-three *label span*, §177 tests pairs of equality forms in original coordinates, and §178 conditions two lines but uses only intersection of their pairwise neighborhoods. **Strict extension:** exact simultaneous positivity of three equality rows in arbitrary ambient rank, then necessary projected-form tests, before the double-neighborhood coarsening. It also yields a general fixed-row-rank common-neighborhood construction. No full projected child is required and no fixed-exponent computation is involved.

### General full-rank column-cone test

For an r×d real matrix B of rank r, with columns C_j, there exists X∈R^d with every X_j>0 and BX=0 iff cone(C_j)=R^r. The same proof as §177 works in every dimension: a strictly positive dependence expresses each −C_i as a nonnegative combination of other columns, and conversely choose such a representation individually for each nonzero column and add the dependencies; zero columns receive arbitrary positive coefficients. Since columns span R^r, their cone is full-dimensional. Its dual cone is pointed (a vector and its negative satisfying every dual inequality would annihilate the entire span). If the primal cone is proper then the nonzero pointed polyhedral dual has an extreme ray. Such a ray is supported by at least r−1 linearly independent active columns: otherwise a nonzero direction transverse to the ray within the nullspace of active columns permits sufficiently small positive and negative perturbations preserving all other strict inequalities, contradicting extremality. Thus **for r≥2** the primal cone is all of R^r iff no hyperplane spanned by r−1 independent columns has all columns on one closed side. Conversely any such supporting hyperplane directly certifies the impossibility of strictly positive X. For r=1 the criterion is positive and negative entries. This gives a finite determinant test polynomial in ambient coordinate count for fixed row rank, or one may use exact rational LP for arbitrary rank by scaling X_j≥1.

For independent g,h,l (three original label-difference lines), take C_j=(g_j,h_j,l_j). For every pair C_i,C_j with nonzero cross product n, require that the determinants n·C_k have both signs. The existence of any one-sided nonzero normal proves no common strictly positive evaluation. If rank is≤2, the third row is dependent on the first two independent rows; the already accepted pair stays valid for the equality positivity test. In the implementation a nonzero determinant establishes rank three and a valid pivot; all-zero determinants for a nonzero column-pair normal can occur only in rank≤2. This is **simultaneous** positivity, which is stronger than checking pairs separately.

For a rank-three compatible triple, let I be three pivot coordinates, D=det([g_I;h_I;l_I])≠0, and for any additional form v let A=det([v_I;h_I;l_I]), B'=det([g_I;v_I;l_I]), C=det([g_I;h_I;v_I]). Define

```
v' = sign(D)(D v − A g − B' h − C l).
```

On the simultaneous kernel, v'(X)=|D|v(X). Reject a required strict form if every coordinate of v' is nonpositive; reject a weak form if all are nonpositive and at least one is negative. This is a necessary sign filter, not a complete joint feasibility test for all forms. When l lies in span(g,h), the existing two-row projected-form check suffices for this particular rejection rule. The determinant positivity implementation uses small exact integer products with |entry|≤100,000 (absolute intermediate determinant bound6·10^15<2^53), and BigInt otherwise. All projected-form determinants use BigInt. No floating tolerance decides an equality or rejects a potential witness.

### Stronger double neighborhood and arbitrary-rank interpretation

For the first and second necessary certificate lines g,h of §178, replace N(g)∩N(h) by the subset of lines l for which the joint triple positivity criterion and projected-form sign filters pass (retaining g,h themselves). Every actual completion satisfying g and h has all its additional equality lines in this reduced family, so coarsening according to all their row pairs is still coarser than its actual equality partition. Inconsistency of the coarsened affine system excludes g,h. If this excludes every h of the second certificate disjunction, g is impossible. The proof uses the same inherited fixed rows and variables and dual lifting as §178. It remains valid in any higher ambient label dimension. More generally, condition any independent set of r original equality rows and admit a further line only if the joint equality matrix passes the general column-cone test (and optional projected-form necessary conditions); the maximal row partition yields the same sound field obstruction. The implementation uses triples only, keeps prior rank/plane modules unchanged and preserves all former conservative bounds on outer search and child counts.

### Independent and affected replay

[Triple positive module](../code/residual-triple-positive-neighborhood-screen.cjs) compares the strict-positive column-cone criterion to an independent nonnegative-kernel extreme-ray oracle: a support-minimal nonnegative relation of three rows has at most four nonzero coordinates, so enumerate all 1–4-column supports and appropriate cofactor dependencies, verify the exact equations and signs, and test whether the union covers every coordinate. Among 9,998 independent rank-three fixtures, 6,485 are strictly positive, with1,429 large-coordinate generated fixtures; 3,332 explicit positive null-vector cases confirm positivity and19,992 additional form tests confirm the projected strict/weak filters at their known feasible points. All match. The established prior pair, cone and rank-four/rank-five direct positive evaluation controls and inherited matrix reconstructions continue to pass.

[Integrated wrapper](../code/rank-seven-triple-positive-neighborhood-replay.cjs) and [checkpoint](../tables/rank-seven-three-chain-checkpoint-179.json) replay the affected two chain shapes from §178. 191,811 triple geometry instances are checked: 70,435 fail strict simultaneous positivity, 74,887 more fail an inherited form, and8,950 are dependent and retained by the earlier pair logic. In 613 root calls/4,904 tuples, 6,094 double-neighborhood contexts give42,563 field tests, only4,114 relaxation-consistent. The strengthened second disjunction excludes **3,944** higher-rank parent line instances (versus291 in §178), with 13,050 wide disjunctions and1,414 double-context cap instances conservatively retained. Pair screens exclude3,449 instances; inherited child-unknown count drops to18,578 and the outer dual-edge visits to1,968 (from2,161). There are152 branched obligations and85 prior cutoffs; the altered retained witnesses change the exact call mix, so the counts are measured replay improvements, not monotone per-obligation claims. All167 finer alternatives remain. The other40 shapes are unchanged: global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7**. This is a substantial stronger necessary screen, not a new global rank bound. Next candidates include simultaneous joint geometric forms via positive slack-column augmentation, or conditioning further certificate rows with the general fixed-rank column-cone test, while preserving exact replay scope.


## 180. Exact single-form and paired-strict kernel-ray tests with a negative frontier result (2 January 2027 UTC)

**Literal-one synthesis / overlap audit at `684d9b94f7c785164adf9a065e632d35096487eb`.** Checked THEORY.md, both topical indexes, asymptotic synthesis, fixed-defect rank shells, sparse-digit chambers, ranked residue windows, §§171–179, the triple-positive screen, common source, wrapper and §179 affected snapshot. §179's projected-form sign check is a sufficient rejection only; its positivity test for equality rows is exact but does not decide additional forms. **Strict general mathematical extension, negative on current affected frontier:** the nonnegative kernel's extreme rays decide each strict/weak form exactly under the positive-coordinate requirement, and decide pairs of strict forms simultaneously. The integrated replay finds **zero** further exclusions after §179; preserve the theory/negative evidence without treating the more costly screen as the new default.

### Exact individual-form test using the kernel cone

Let B be a rank-r equality matrix and K={X≥0:BX=0}. Assume there exists X*∈K with all coordinates strictly positive, as certified by §179. The cone K is pointed and generated by finitely many extreme rays. Every extreme ray has support of size≤r+1: on the minimal nonzero support S, if the restricted column matrix had kernel dimension≥2, an independent relation could be added and subtracted in sufficiently small multiples while retaining nonnegativity on S, contradicting extremality. Conversely a one-dimensional dependence with all coordinates on its support of one sign determines an extreme ray. Thus for fixed r enumerate supports through r+1, compute signed cofactors of a full-row-rank restriction, verify the exact kernel equation and retain nonnegative primitive rays. Rank-three cases use supports1–4, including zero columns and lower rank subsets; no full-dimensional ray assumption is made.

For each extra form L, evaluate L on all nonnegative extreme rays. Then:

- There exists X>0, BX=0, L(X)>0 iff **at least one extreme ray has positive L**. Necessity follows from conic decomposition; for sufficiency add a sufficiently small positive multiple of X* to that positive-L ray.
- There exists X>0, BX=0, L(X)≥0 iff at least one extreme ray has positive L **or every ray has L=0**. If all ray values are nonpositive and some ray R has negative value, then any X>0 in K can subtract a sufficiently small positive multiple of R while remaining in K; this forces L(X)<0. Otherwise take the previous strictly feasible construction or X* when the form vanishes identically.

This is exact for each individual form, including weak forms, unlike the projected-coordinate-sign screen. A rejection is a direct exact certificate. It does not ensure simultaneous feasibility of all individually accepted forms.

### Exact pair of strict forms

Let L,M be two additional strict forms and let a_i=L(R_i), b_i=M(R_i) be their values on the extreme rays. A simultaneous strictly positive solution on both forms exists exactly when the 2D cone of the ray-value vectors intersects the strict positive quadrant. Indeed, any nonnegative kernel vector with both values positive may be perturbed by a sufficiently small positive X* to make all original coordinates positive. By conic Carathéodory in dimension2, at most two ray-value vectors suffice. Therefore either one ray has a_i>0 and b_i>0, or there are two complementary rays p,q with a_p>0,b_p≤0 and a_q≤0,b_q>0 satisfying

```
a_p b_q > a_q b_p.
``

For the latter case this strict inequality is exactly the nonempty open interval of positive mixing ratios that makes both values positive (including zero-axis cases). Conversely any positive pair combination without a single ++ ray must use complementary vectors, and the two strict inequalities give the determinant inequality. This test is exact for the pair of strict forms under the equality kernel, not a substitute for requiring every extra weak form and arbitrary sets of three or more strict forms simultaneously. Any failed pair safely removes that equality line from the common neighborhood of §179. All computations use exact coefficients and cross products; the small numeric kernel-ray branch uses |entry|≤3000 to bound each determinant/cofactor evaluation safely, and the form evaluation branch requires |ray coefficient|≤10^9 and |form entry|≤10^6 with at most four products, below 2^53; the final determinant margin uses BigInt.

### Exact controls and measured absence of additional pruning

[Kernel-ray diagnostic module](../code/residual-kernel-ray-form-screen.cjs) retains the prior 9,998 triple geometry controls and all inherited positive-direction tests. A further 2,183 independent rank-three positive-kernel fixtures verify ray support coverage on13,520 coordinates, including1,498 explicitly feasible common form fixtures. It constructs12,858 sparse rays, tests7,795 individual forms and325 nontrivial strict pairs; in random controls470 individual-form and54 strict-pair contradictions are detected. A separate rational interval oracle independently tests 12,000 two-form value cones (9,273 feasible), including large exact coordinates, and agrees with every determinant predicate. Thus the stronger rule is not generally equivalent to the earlier sign screen.

However, [diagnostic wrapper](../code/rank-seven-kernel-ray-form-replay.cjs) on the [§179 affected snapshot](../tables/rank-seven-three-chain-checkpoint-179.json) performs37,539 kernel-ray contexts (225,234 rays) and558,819 individual-form tests, with **zero** additional individual exclusions. Every tested strict pair in these surviving triple contexts already has a common positive ray, so even the nontrivial two-ray ratio test is never needed. All integrated counts are identical to §179 (3,944 second-disjunction exclusions, 1,968 outer dual-edge visits,85 conservative cutoffs), and the retained atlas is byte-identical as serialized. No extra snapshot is needed. The active recommended replay remains the §179 triple-positive wrapper; the diagnostic is optional and records a useful negative result rather than consuming repeat work. Global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7** unchanged. The geometric ray stage is not currently the limiting screen on these particular three-line neighborhoods. A stronger next direction is to handle the 13,050 wide second disjunctions using witness-selected dual certificates or an exact conditional three-line field quotient, or to test complete all-form feasibility on a small set of remaining field-consistent neighborhoods before investing in more per-form geometry. No fixed exponent tested.


## 181. Inconsistency-preserving quotient compression of wide dual disjunctions (2 January 2027 UTC)

**Arithmetic bounds synthesis / overlap audit at `0828a2498ce813748e9cc853bb89894f84a03edf`.** Checked THEORY.md, both topical indexes, fixed-defect rank shells, canonical ternary digit/growth map, weighted normal forms, §§171–180, the triple-positive module, common screen, wrapper and §179 affected checkpoint. §171 introduces a dual certificate disjunction, §173 describes dual span under pair merging, §178 derives the second disjunction from the one-line quotient, and §180 records no further gain from individual/pair form geometry on the current atlas. The active §179 replay has13,050 second disjunctions wider than its twelve-line limit. **Strict extension:** compress those necessary disjunctions by maximal inconsistency-preserving row-group contractions, deriving a smaller necessary hitting set without increasing the second-disjunction width or expensive-child cap. The idea is field/partition-theoretic and applies to any finite affine field system with grouped rows, not only this frontier.

### Quotient hitting-set equivalence

Let M be an inconsistent affine system with product rows indexed by V and additional fixed rows that must never be merged. Let G be the finite family of candidate equality lines, each carrying the set of all product-row pairs it identifies. For S⊆G write M/S for the system obtained by summing original product rows along the connected components of all pairs carried by S; fixed rows stay unchanged. If M/S is consistent, any further coarsening M/T for T⊇S is consistent, because the same field vector solves every sum of already satisfied equations. Thus consistency is upward-closed and inconsistency downward-closed in the merge family. We deliberately do not assume that every geometrically admitted collection of lines is simultaneously realizable.

A set D⊆G is a necessary disjunction for the unconstrained merge model (every consistent coarsening must use a line in D) **iff M/(G\\D) is inconsistent**. If this largest coarsening avoiding D were consistent it would itself be a counterexample to the necessity claim; conversely any smaller coarsening avoiding D refines it and cannot be consistent. In the arithmetic setting, necessity in this relaxed merge model implies necessity for actual geometric completions; the reverse need not hold because geometry can exclude some consistent relaxed coarsenings. A certificate y with yᵀA=0,yᵀb≠0 gives exactly such a sufficient disjunction by collecting every candidate line carrying a differently weighted product-row pair. For all omitted lines every pair has equal y weights, so y descends to their joint coarsening and still exhibits the nonzero contradiction. Conversely whenever M/(G\\D) is inconsistent, an affine dual certificate of that quotient lifts to the original rows and is constant on every omitted merge group. Its own differing-weight line set is contained in D. This makes the quotient test an exact search for another (possibly linear-combination) dual certificate, without restricting the search to the initially chosen elimination-basis rows.

### Certified greedy block compression

Start at the inconsistent component partition generated by G\\D. For a subset B⊆D tentatively merge all of its line groups into the current partition. If the new inherited field matrix remains inconsistent, accept the block of contractions and delete all B from the necessary disjunction. Otherwise reject that joint contraction and try smaller subsets. A block whose pairs are already contained in current components may be accepted without field arithmetic. Invariance: the accumulated omitted set always has an inconsistent coarsening; by the equivalence above, every retained disjunction is necessary. If a single unaccepted line restores consistency, it can never become acceptable after more contractions (upward monotonicity). Therefore if the process runs to exhaustion, the omitted line set is inclusion-maximal among inconsistent extensions of the initial omitted set, and its complement is inclusion-minimal for the relaxed hitting-set condition. It need not have minimum cardinality. A balanced divide-and-conquer order of tentative blocks can remove many lines in a single check. A cap can leave any untested lines in the disjunction, still with a certified necessary disjunction; no maximality claim is then made.

In the §178 second certificate, take M=M_g, the one-line field quotient; take G to be all original compatible lines whose pairs connect distinct g-groups. The quotient group map π sends those pairs to the exact g-group indices. The first g merge and all fixed rows are unchanged. All actual further merges following g lie in this G, and the compressed disjunction consists of original line labels. Thus its alternatives can be fed directly to the §179 triple-positive double-neighborhood test, even if several original lines induce the same projected pair pattern. No possible actual completion is discarded merely by contracting a line in the inconsistent relaxation: contraction is an operation for producing another necessary disjunction, **not proof that the contracted line itself is geometrically impossible**.

### Exact controls and active replay

[Compact dual module](../code/residual-compact-dual-disjunction-screen.cjs) preserves every previous pair/triple positivity and inherited affine reconstruction control. New independent random affine systems with arbitrary finite row-pair groups test all subsets of candidate lines: 1,397 inconsistent starting systems and97,272 coarsenings, of which41,973 are actually field-consistent, satisfy the compressed hitting-set implication. 658 fixture disjunctions shrink. This independently tests the quotient invariant, including fixed rows, rather than only the specific reciprocal forest models.

[Integrated wrapper](../code/rank-seven-compact-dual-disjunction-replay.cjs) on the §179 snapshot uses the new compression only for second disjunctions wider than12 and at most24 tentative block field checks per such call (untested lines retained). All earlier geometry, child and outer-recursion caps remain. Across13,050 wide calls, total second-disjunction line instances fall from274,134 to224,255: 30,362 accepted contractions plus19,517 already-redundant line deletions, using239,389 field contraction tests. **4,726** wide disjunctions are reduced to≤12 and then receive the exact §179 conditioned neighborhood test; 8,324 remain wide after the conservative contraction cap. 7,695 distinct double neighborhoods give54,197 field tests, with5,720 relaxation-consistent;4,286 double-context cap instances are retained. Second-disjunction parent-line exclusions increase to4,192 (from3,944), child-unknown count falls to18,330, and outer dual-edge visits to1,922 (from1,968), with85 prior outer cutoffs. The call mix changes slightly (615 roots/4,920 digit tuples); these are measured affected replay counts, not a uniform speed claim. All167 finer alternatives survive and the unaffected40 shapes are unchanged: global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23 and d_+≥7**. This is a genuinely stronger necessary screen, not a new global rank lower bound.

[Source-pinned checkpoint](../tables/rank-seven-three-chain-checkpoint-181.json) records the exact new retained states and historical §179 input; the §180 ray diagnostics remain optional and are not used in the new active module. Next priority is the remaining large certificate/coarsening branches and double-context cap; one can search for a maximum-rank inconsistent coarsening using the full dual span and cached component partitions, or recursively apply compact disjunctions after two conditioned lines, rather than repeatedly adding geometric form tests already shown redundant. No numerical target tested.


## 182. Exact two-line quotient and third-certificate closure of higher-rank neighborhoods (2 January 2027 UTC)

**Literal-one synthesis / overlap audit at `9a1accde95d291ff32fd42f4329d303799ed44a9`.** Checked THEORY.md, both topical indexes, asymptotic synthesis, fixed-defect rank shells, sparse-digit chambers, ranked residue windows, §§171–181, the active compact dual module, common screen, wrapper and §181 snapshot. §178 conditions a second dual line from an exact one-line quotient; §179 tests simultaneous triple positivity when forming the double neighborhood; §181 compresses its wide disjunctions. A consistent double-neighborhood relaxation still need not correspond to a consistent exact two-line field quotient. **Strict extension:** compute that quotient exactly and derive a third necessary disjunction, with complete rank-four closure when the chosen three lines exhaust the possible nonzero evaluation kernel. This uses original field variables and proves a rank-independent optional refinement rather than inflating the projected-child budget.

### Exact two-row quotient

For two independent primitive conditioned equality rows g,h choose coordinates i,j with D=g_i h_j−g_j h_i≠0. Define the linear transformation of any original row label/form v by

```
Π(v) = D v − (v_i h_j−v_j h_i) g − (g_i v_j−g_j v_i) h.
``

The map kills g,h and its kernel is exactly their span: the forward implication follows immediately, while Π(v)=0 expresses v as a linear combination because D≠0. Both pivot coordinates vanish. Consequently two product labels coalesce under the exact two-line quotient iff their difference lies in span(g,h), including cases neither individually on g nor on h. This is stronger than merely merging pairs carried by those two individual lines. On any simultaneous evaluation X with g(X)=h(X)=0, Π(v)(X)=D v(X), so equality of evaluations is unchanged. For equality grouping the sign of D is irrelevant. Use BigInt coordinates and exact group keys, with no conversion overflow. Sum the corresponding original product rows and keep **all** fixed rows and field unknowns intact, including variable top terms.

Let M_gh be this exact quotient field system. If it is consistent, retain the pair as a relaxation. If it is inconsistent, choose a checked dual certificate on M_gh, pulling its product-row weights back to original labels. Every actual completion following g,h must then identify another pair of distinct double-quotient groups with different dual weights. Its original difference direction l is present in the pairwise and simultaneously triple-positive neighborhood of §179, and lies outside span(g,h). Thus the original directions of these differently weighted pairs form a necessary **third disjunction**. An actual completion cannot avoid every member, by the same constant-weight dual contradiction under further merging as §178. The third disjunction need not be formed in projected geometric coordinates; original line labels and exact inherited quotient groups suffice.

### Exact rank-four closure and general higher-rank refinement

If the original label span has rank at most four, the exact two-row quotient label span has rank at most two (origin is a product label, and g,h lie in the span of label differences). A genuine normalized reciprocal positive-exponent evaluation is nonzero on this label span: the original P and Q have distinct positive exponent labels from the origin. Hence its equality kernel in the remaining span has dimension at most one. For any retained third line l outside span(g,h), the nonzero quotient direction Π(l) determines this entire remaining kernel if the quotient rank is two; if the quotient rank is one, a nonzero evaluation admits no further line at all. In particular the actual final field partition, whenever such a third line can be realized, is exactly the partition by the span of Π(l) in the double quotient. Group these projected labels with a further exact one-row quotient (as §176), and test its inherited field system. If inconsistent then l cannot occur in an actual completion following g,h. If every l of the third disjunction fails, close the pair g,h. A consistent quotient is still only a field relaxation; further positivity, Hall and physical forest conditions remain. This argument assumes nonzero genuine exponent evaluation, not arbitrary zero evaluation on an unrelated affine label model.

For higher-rank label spans, use a weaker but still sound maximal-coarsening relaxation: start with the full original lines admitted jointly with g,h in §179. Retain only those further lines k also pair-compatible with l and triple-positive with (g,l) and (h,l), including the inherited projected-form sign filters. All original equality lines of an actual completion following g,h,l must survive these conditions. Merge all their product row pairs, maintaining fixed rows, and exclude l if that coarser system is inconsistent. This need not realize a common kernel and does not claim the full four-line positivity test; it is a necessary common-neighborhood obstruction. Caching each unordered triple by its primitive line keys is valid because the exact span of three independent directions and the intersection of their pair/triple admissibility families do not depend on the order of conditioning. Thus strong new exclusions are possible even when the broad double neighborhood is field-consistent.

### Independent and integrated replay

[Third-certificate quotient module](../code/residual-third-certificate-quotient-screen.cjs) preserves all earlier independent dual, geometric, compression and inherited-matrix controls. A new direct double-projection oracle checks all three-row minors of g,h and each pair-label difference: 1,499 independent row-pair fixtures and179,880 pair comparisons agree exactly with quotient grouping, including constructed equal cosets. All earlier rank-four/five measured consistent positive evaluations remain retained. The integrated [third-certificate wrapper](../code/rank-seven-third-certificate-quotient-replay.cjs) uses the extra screen only after a consistent §179 double-neighborhood field test; at most eight third lines and32 distinct triple contexts per root are tested, with prior caps unchanged. Any unresolved cap remains unknown.

On the [§181 affected snapshot](../tables/rank-seven-three-chain-checkpoint-181.json), 9,268 double-neighborhood field-consistent instances undergo the third step and1,563 exact double geometries are cached. **None** of these exact double field systems is already consistent. Of 24,153 third-line field tests only29 are relaxation-consistent; 3,633 exact rank-at-most-four triple quotient geometries and28 higher-rank common neighborhoods are cached. **5,307** conditioned double-line pairs are entirely excluded by their third disjunction. 2,264 disjunctions are wider than eight and1,668 third-context caps remain conservative. This increases the second-disjunction parent-line exclusions to5,243 (from4,192 in §181), reduces child-unknown instances to17,591 and outer dual-edge visits to1,874, with155 branched obligations and85 prior outer cutoffs. The changed witness selection raises some geometry counts, so these are measured replay results, not a uniform speed estimate. All167 finer alternatives remain. The unaffected40 shapes are unchanged and the global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23 and d_+≥7** still hold. This is a strict necessary screen improvement, not a new global rank bound. [Updated checkpoint](../tables/rank-seven-three-chain-checkpoint-182.json) preserves the exact affected atlas and input source; next possible improvement is dual compression on the wide third disjunctions and shared rank-four coarsening signatures instead of raising raw context budgets. No fixed exponent tested.


## 183. Canonical equality partitions collapse rank-four third-certificate geometries (2 January 2027 UTC)

**Arithmetic bounds synthesis / overlap audit at `9d3f7e45cb12b253d1bda96611747fee96ee2f47`.** Checked THEORY.md, both topical indexes, fixed-defect rank shells, canonical ternary digit/growth map, weighted normal forms, §§171–182 and the active third-certificate source, common screen, wrapper and §182 snapshot. §175 caches rank-three planes by primitive normals; §176 localizes to a first certificate line; §181 derives smaller disjunctions by inconsistency-preserving coarsening; §182 uses an exact two-line quotient and conditional third closure, but its third-geometry budget counts original triples of line labels. **Strict synthesis:** canonicalize exact equality partitions, identify all alternative bases generating the same equality subspace, and share the corresponding field test within each coefficient tuple. Apply the existing dual compression also to the third disjunction. This eliminates duplicate geometry/field states while preserving the full quotient mathematics and the existing distinct-context limits.

### Exact partition/subspace equivalence

Let V={v_i} be the current finite list of original product labels, and W≤span(V−V) any rational subspace generated by specified original difference lines. Define the equality partition π_W of original row indices by i∼j iff v_i−v_j∈W. This is exactly the row grouping of a linear quotient with kernel W (independent of chosen basis or quotient coordinates). Moreover

```
W = span{v_i−v_j : π_W(i)=π_W(j)}.
``

The inclusion into W is immediate. Conversely every original generating difference line of W joins two rows in the same equivalence class, so their span is contained in the right-hand side. It follows that **two subspaces generated by original row differences are equal iff their exact row partitions agree**. This is stronger than comparing numbers or sizes of groups, which can coincide for distinct subspaces. In particular many different ordered or unordered triples of independent original line generators can represent exactly the same three-dimensional equality kernel in the rank-four span; they are one geometric state, not distinct cases requiring separate field tests. A partition can be canonically encoded by giving groups consecutive IDs in order of first occurrence among the fixed original row order. This avoids a choice of normal-vector basis, but is equivalent to the projective kernel normal description in codimension one.

For an arbitrary relaxed grouping (which need not be exact quotient by a row-generated subspace), identical canonical partitions still give identical product-row sums and identical affine systems with all fixed rows inherited. One may share **field consistency only** across such partitions even if their geometric realization spaces differ; a geom-etric positive or negative witness should not be blindly transported unless its conditions are also shared. For exact quotients in the nonzero rank-four evaluation regime of §182, the full equality kernel itself agrees, so the exact merged field obligation is identical. In either case the field-coefficient tuple remains part of the state: geometry is reusable across tuples, but consistency results cannot be transferred to a different tuple just because its row partition is equal.

Thus count the third-context budget by distinct canonical partitions rather than histories of original line triples. When the exact third quotient can be computed directly, canonicalize it before the cap: if its class was already visited, no new geometry is needed; if the cap is exhausted and it is genuinely new, conservatively retain it. Higher-rank relaxed neighborhoods may still use a preliminary cap before their costly construction. Within one fixed digit tuple, field consistency of an already seen canonical partition is cached; an inconsistent class defeats every conditioning history leading to it. This is a mathematical state equivalence, not an increase in the allowed number of distinct quotient states.

### Third-disjunction compression and exact controls

If the third dual disjunction is wider than eight, the §181 monotone inconsistent-contraction principle applies word-for-word to the exact M_gh product rows and their original-line pair groups. Start by merging lines omitted by its chosen dual certificate and greedily add contraction blocks while retaining inconsistency; the complement remains a necessary disjunction. This includes original distinct generators of the same quotient direction without assuming that they can independently be excluded. The new implementation uses at most16 tentative field checks in that compression, with the previous eight-alternative limit and32 distinct-third-partition cap unchanged.

[Canonical triple quotient module](../code/residual-canonical-triple-quotient-screen.cjs) adds independent controls for the exact span equivalence: 999 independent generated three-subspaces, with alternative bases obtained by invertible elementary row operations, give exactly the same canonical group map; 999 different generated subspaces give distinct maps. 15,958 affine product/fixed rows compare identical after canonical coarsening. All preceding179,880 two-line quotient comparisons,97,272 compressed coarsenings, positive triple and lower-rank controls still pass. These controls test both directions of geometric equality for generated subspaces and the actual field-row invariant, not just partition cardinality.

### Integrated reduction

[Wrapper](../code/rank-seven-canonical-triple-quotient-replay.cjs) and [checkpoint](../tables/rank-seven-three-chain-checkpoint-183.json) replay the §182 affected atlas. Among 3,571 initially wide third disjunctions, 1,946 shrink to≤8 (48,954 original candidate instances become35,616, in33,039 tentative contraction checks);1,625 remain conservatively wide. Canonical partition equivalence recognizes6,062 duplicate triple histories; only2,062 distinct exact quotient contexts are required despite the larger number of admitted alternatives. The third-field layer has58,002 requests, but44,301 share an already checked same-tuple partition, leaving13,701 actual field tests. **Every third field test is inconsistent**, versus29 relaxation-consistent requests previously (the retained witness selection changes which contexts are reached; no individual earlier field result is contradicted). Third-context cutoff instances drop from1,668 to31. Overall 12,026 conditioned double-line instances are excluded by the third disjunction (previous5,307), and second-disjunction parent-line exclusions increase from5,243 to7,054. Child-unknown line instances fall to16,468; outer dual-edge visits to1,740 (previous1,874); 85 previous conservative outer cutoffs remain. There are613 root field calls and4,904 coefficient tuples in this replay, and different retained witnesses cause other branch counts to vary. These are measured improvements for the source-pinned affected family, not a uniform runtime or rank bound.

All167 finer alternatives remain. The unchanged other40 shapes yield the same global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23 and d_+≥7**. The canonical quotient screen is genuinely stronger through state equivalence, but no new global rank lower bound has been established. The remaining bottleneck is shifted back to wide second disjunctions and distinct double-neighborhood caps (6,084 cap instances); the exact third layer is almost closed under its current budget. A natural next step is to canonicalize exact two-line partitions and use full subspace-equivalence at the double-neighborhood stage, keeping the distinction between exact geometry and relaxed field grouping. No fixed exponent tested.


## 184. Canonical two-space neighborhoods and all-generator compatibility closure (2 January 2027 UTC)

**Literal-one synthesis / overlap audit at `c546842a5f4805d47cc886cabca02b1594434f73`.** Checked THEORY.md, both topical indexes, asymptotic synthesis, fixed-defect rank shells, sparse-digit chambers, ranked residue windows, §§171–183 and the active canonical-triple screen, common source, wrapper and §183 checkpoint. §179 makes a simultaneous geometric neighborhood from two triggering lines; §182 gives their exact quotient; §183 proves exact equality partition/subspace equivalence and reuses canonical triple classes. The latter's remaining double context limit still counts different generating pairs of the same exact subspace. **Strict synthesis:** use the full canonical conditioned two-space and every original admissible line contained therein, rather than a specific triggering basis, to define a shared necessary neighborhood. This gives sound geometry sharing and stronger compatibility conditions; merely caching relaxed group counts without canonical geometry would not suffice.

### Conditioning a subspace rather than a basis pair

Given independent candidate difference lines g,h, let W=span(g,h), and compute the exact original label partition by the two-row quotient of §182. Because W is generated by original product-row differences, §183 proves that this partition determines W uniquely. Define I(W) to be **every individually admitted primitive difference line from the original product rows contained in W**. Both g and h lie in I(W); normalized distinct members are independent when used as a pair. If an actual completion satisfies g(X)=h(X)=0, it necessarily satisfies all lines in I(W). If any pair of lines in I(W) fails the §177 pair-positivity or inherited-form test, this entire conditioned subspace is impossible. Likewise, any actual additional equality line l must pass the pair-compatibility test with every member of I(W), not just with the two lines that opened this branch.

To retain the simultaneous three-row geometric screen as a canonical property, choose a fixed basis g_0,h_0 from the lexicographically ordered primitive lines of I(W) (take the first two distinct). For every proposed l outside W, apply the §179 triple positivity criterion and projected strict/weak form rejection to g_0,h_0,l; for dependent l these add no new equality to W. All candidate difference lines are drawn from the original individually admitted set. An actual equality family following W passes every one of these necessary tests. Therefore the partition formed by merging **all** row pairs of the admitted lines is coarser than the actual equality partition. Its inconsistent inherited field system excludes W. If consistent, the exact two-row quotient, its third dual certificate, and any subsequent exact triple partition test remain valid as in §§182–183. This builds a repeatable necessary neighborhood solely from W and the original row/form geometry; different triggering g,h with their own original pair-neighborhood descriptions are not assumed to have identical relaxed partitions. The canonical construction is what allows basis-free caching. Applying every generator pair restriction can strengthen the earlier basis-specific pair filter, while the particular projected-form tests remain conservative, not a claim of complete joint realization.

### Shared field states and implementation

Encode W by the canonical first-occurrence group map of its exact quotient (not by the cardinality of the groups). Before using another double-context budget slot check whether that class was already processed. Its canonical admitted neighborhood and its exact quotient matrix group map can be reused on any alternative conditioned basis. The underlying partition of the relaxed maximal coarsening, canonically encoded in the same original row order, also identifies its exact inherited affine system. Reuse consistency results for identical relaxed partitions **only within the same field-coefficient tuple**, whether or not their conditioned subspaces agree. The fixed rows and original unknowns are unchanged. Distinct subspaces whose relaxed merged partitions happen to agree still retain their own exact quotient and geometry. This preserves all actual branches and shares evidence only under the appropriate equivalence. A cap that is reached by genuinely new classes remains an unknown branch. For higher-rank optional third relaxations any separately computed common-neighborhood field failure is necessarily valid for the same simultaneous conditioned lines; a relaxation-consistent cached value is only conservative retention, not a geometric witness. The number of distinct allowed double/third contexts, wide-disjunction limits and outer caps are retained.

### Independent controls and integrated effect

[Canonical double-span module](../code/residual-canonical-double-span-screen.cjs) adds1,199 direct two-space equality and distinction controls: different bases spanning the same original difference subspace produce identical partitions, while subspaces generated by a different third supplied difference yield distinct partitions when their span differs. These account for109,109 original row-pair comparisons. Prior rank-three partition equivalence, exact two-row minor oracle, all compressed coarsenings, strict positivity controls and direct rank-four/five positive evaluations remain passing. No assertion is made that equal numbers of row groups identify a canonical state.

[Integrated wrapper](../code/rank-seven-canonical-double-span-replay.cjs) and [checkpoint](../tables/rank-seven-three-chain-checkpoint-184.json) replay the exact §183 affected atlas. The new double-space state cache recognizes3,282 duplicate triggering pairs; 8,845 distinct canonical two-spaces are processed (no all-internal-generator pair contradictions occur in this sample). Of 88,778 double-field requests,29,366 share a same-tuple canonical relaxed partition, leaving59,412 actual field checks. The canonical basis/inside-generator filter performs176,445 triple geometry tests, excluding25,650 for strict positivity and53,184 for projected forms. The conservative double-context cutoff count drops to3,783 (from6,084) despite changed retained-witness choices. Subsequent third layer processes17,970 double-field passes, excludes15,757 conditioned double-line instances, and raises second-disjunction parent-line exclusions to9,165 (from7,054). There are 76,799 third-field requests,59,764 cache hits,17,035 actual fields;34 relaxation-consistent requests and178 third-context caps remain. Wide second and third disjunctions are still retained conservatively; outer dual-edge visits fall from1,740 to1,654 and child-unknown instances from16,468 to15,105. The new branch mix uses606 root field calls/4,848 coefficient tuples rather than613, so numerical counts are measured replay outcomes, not a pointwise monotonicity assertion. All167 finer alternatives remain and85 outer cutoffs persist. Global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7** unchanged. This is a substantive necessary screen/state equivalence refinement, not a new overall rank bound. Remaining obstacles include9,109 wide second disjunctions,3,783 distinct double-space caps and the outer 85 cutoffs. No fixed numerical exponent tested.


## 185. Full-annihilator incremental span compression of collision disjunctions (2 January 2027 UTC)

**Bounds synthesis / overlap audit at `30dc8f8be96bc11b13fa0bdf2e5151e652d904a5`.** Checked THEORY.md, both topical indexes, fixed-defect-rank-shells.md, ternary-digits-growth-shells-and-sparse-factors.md, weighted normal forms, continuation §§173,178,181–184 and the canonical double-span module, common screen, wrapper, checkpoint runner and §184 affected snapshot. §173 gives the dual-coordinate span criterion and §181 obtains smaller necessary disjunctions by greedily testing full coarsened systems, with a fixed external trial cap. §184 shares canonical double subspaces but retains this cap. **Strict algorithmic synthesis:** preserve the entire dual nullspace from the original field solve, quotient once by all already-accepted identifications, and replace repeated coarsened affine solves by incremental rank insertion of grouped difference columns. A complete singleton scan yields an inclusion-minimal necessary disjunction (in the candidate-line family). Its proof is a refinement of §§173 and181, not a new independent coarsening theorem. The current integrated atlas comparison is mixed, with no rank or obligation reduction; retain §184 as the active checkpoint.

### Exact update state

For original inconsistent M=(A|b), row order includes all product rows and all fixed digit rows. Gaussian elimination of A augmented by an identity row-operation matrix gives a basis Y of ker(A^T) consisting of every row-operation row below rank(A), including those with zero transformed right side. Write B=Yb≠0 and C_(ij)=Y(e_i−e_j) for a permitted product-row identification. Fixed rows are never identified. For S a collection of candidate lines, each line carries **all** its product-row pairs; let W(S) be the span of those difference columns. By §173 the summed-row system M/S is consistent iff B∈W(S). In particular this criterion uses the *complete* annihilator, not the single certificate chosen when obtaining the disjunction.

If a necessary disjunction D is supported by a single dual vector, the coarsening by G\D is inconsistent. Let W₀=W(G\D). Compute its basis using only one spanning tree of each merged row graph component; telescoping C_(ij)=C_(ir)−C_(jr) proves these suffice. Reduce B and the columns of Y modulo W₀ by the exact pivot-reduction map. Keep only coordinates at the nonpivot positions. This is a linear quotient map with kernel W₀, so the initial B̄ is nonzero and the images of all further C_(ij) can be computed as differences of the already-projected Y columns.

Maintain an echelon basis of the span W̄ of accepted projected columns. To test an entire line group or a block of groups, copy the pivot pointer list, reduce each candidate projected difference in turn, and insert its independent residual when nonzero. Earlier pivot vectors are never mutated. The trial is acceptable precisely when reducing B̄ by the new basis leaves a nonzero remainder. If accepted, replace the stored basis; otherwise discard the trial and keep the line group in the necessary disjunction. A trial with zero rank increase is automatically accepted. This is **exactly the same inconsistency test as a full fresh primal row-sum field solve**, including fixed digit rows; only the representation and reuse change. A single insertion or membership query uses O(d²) field operations for residual dual dimension d; the initial full-nullspace elimination and initial projection occur only once per field tuple/conditioned system, and at most d−1 independent accepted residuals can accumulate while B̄ stays outside the span. The initial quotient is particularly useful where product rows have already collapsed into a few canonical groups.

### Inclusion-minimal compact disjunction with no external elimination cap

Following §181, test blocks first to accept large unions cheaply. If a block fails, split when useful. After its old block trial budget, run through every remaining singleton unless the desired width has already been reached. If adding a singleton has been found consistent, every larger accepted span plus this singleton remains consistent. Thus a rejected singleton never needs retesting. After a complete singleton pass, the accepted set S is inclusion-maximal among inconsistent coarsenings **containing that S**: for each remaining line l, B belongs to W(S)+W({l}). Its complement D'=G\S is a necessary equality hitting disjunction; removing any one of its groups would no longer be certified necessary by the exact relaxed-row-coarsening model. This is inclusion minimality, not minimum cardinality, and neither a geometrical witness nor a proof of minimality in the actual positive-coordinate model. When stopped early because the width goal is met, only necessity is asserted.

The proof gives the reason to remove the old fixed trial cap: the full scan has at most one terminal singleton rejection per line and polynomial finite-field work, without repeated primal elimination. The geometry layer and outer atlas budgets are separate, unchanged in this replay. In particular changing the chosen disjunction can change which later canonical geometries consume those budgets; pointwise shorter necessary disjunctions do not imply monotone end-to-end branch counts.

### Exact controls and measured integrated trade-off

[Incremental span module](../code/residual-incremental-dual-span-screen.cjs) preserves all earlier canonical-geometry checks and verifies the inclusion-minimal property against full row-sum consistency on the earlier 1397 random systems (97272 coarsenings). An additional 865 inconsistent affine systems across F₂,F₃,F₅,F₇ compare rank inclusion directly against full coarsened primal consistency on 65204 subsets (18969 consistent). All match; each returned full-scan disjunction and its single removals are independently checked. No assumption that only one nonzero dual RHS exists is used.

[Integrated diagnostic wrapper](../code/rank-seven-incremental-dual-span-replay.cjs) replays [source checkpoint184](../tables/rank-seven-three-chain-checkpoint-184.json) using exactly the earlier two affected chain shapes and the preserved common-screen defaults. Across the second/third compactions the summed original dual dimensions are 655,035, dropping to 110,775 after the starting quotient; 24,950 accepted rank increments, 11,198 full-scan starts, and 8,597 additional line-group removals occur after the block stage. The second-width retention count is 8,813 vs §184's9,109. Nevertheless the downstream choice/cap effects give 9,137 parent closures vs9,165, 4,009 double-space caps vs3,783, 1,671 outer edges vs1,654, and 15,133 child-unknown instances vs15,105. All167 finer alternatives,85 outer cutoffs, and global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7** remain. The legacy stats name compCap now counts second disjunctions still above threshold after the full scan, not an incomplete field scan. The variant is useful exact field-state algebra but **does not improve the global atlas or supersede checkpoint184**. Keep the latter as the active starting state; test alternative order selection or use separately budgeted closure on previously wide disjunctions next. No numerical target solving, unsupported bound, Drive changes, or deletion of evidence.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-184.json code/rank-seven-incremental-dual-span-replay.cjs`.


## 186. Exact minimum group-weight affine dual code for collision disjunctions (2 January 2027 UTC)

**Literal-one synthesis / overlap audit at `33b42d84ae8d77bedeb755502dbde79bb2215118`.** Checked THEORY.md, both topical indexes, asymptotic-complexity-and-ternary-digit-rigidity-synthesis-and-proof-audit.md opening structural sections and THEORY's indexed later support results, sparse-digit-chambers-and-cube-rigidity.md, fixed-defect-rank-shells.md, ranked-residue-window-counting.md, continuation §§173,181,183–185, incremental span module, common screen, wrapper, runner and active checkpoint184. §173 gives the exact dual span criterion, §181 necessity of complement-inconsistent disjunctions, and §185 an inclusion-minimal disjunction after complete singleton contraction. It did not prove minimum cardinality. **Strict structural extension:** characterize minimum-width relaxed disjunctions as minimum block-Hamming weight in an affine dual evaluation code, reduce the effective dimension to the span of the right-side and pair columns, and certify exact optimal widths at small effective dimension. This tests whether the wide disjunction obstacle is mainly poor greedy selection. The integrated experiment says largely no.

### Minimum width equals a constrained dual group weight

Retain the §185 setup M=(A|b), all fixed rows unchanged, full left-kernel basis Y, nonzero B=Yb, pair columns C_(ij)=Y(e_i−e_j). Let G be the complete current candidate-line family. Fix any starting necessary disjunction D⊆G, and W₀=span of all pair columns from lines in G\D. Quotient by W₀; write b̄ for B's image (nonzero), and V_l for the subspace spanned by all projected pair columns carried by l∈D.

For any finite-field functional h on the quotient with h(b̄)=1, define its group support

```
supp_D(h) = { l∈D : h|_(V_l) is not identically zero } .
```

The minimum possible size of a necessary relaxed disjunction contained in D is exactly

```
min{ |supp_D(h)| : h(b̄)=1 }.
```

Proof. Every h as above annihilates every pair column from a line outside its group support; it annihilates the deleted W₀ automatically. The complement merged system is inconsistent by §173. Thus its group support is a necessary disjunction by §181. Conversely if T⊆D has inconsistent complement, b̄ is outside the span of all V_l for l∈D\T. There is a functional vanishing on that span but nonzero on b̄, normalized by dividing its value on b̄. Its support lies inside T. Hence the two optima are equal. This is an exact result for the relaxed row-sum model; it does not say these equalities suffice for actual geometric or arithmetic feasibility. In particular if one starts with a particular certificate D, the optimum is confined to its subsets; unconstrained global minimum width would take D=G and W₀=0.

### Effective code dimension and exact enumeration

Let U=span({b̄}∪⋃V_l). Only restrictions to U influence the objective, and every functional on U extends to the full quotient. Since b̄≠0, the affine normalization has exactly q^(dim U−1) distinct possibilities over F_q. Construct any echelon basis of U from b̄ and the projected pair columns. Restrict coordinates to its pivot positions: the basis matrix on those columns is triangular with nonzero diagonal, so this coordinate projection is a linear isomorphism of U onto the effective coordinate space. There is no loss from dropping the other coordinates here. Within each group keep only a basis of its projected pair-column span; annihilating that basis is precisely annihilating the entire V_l. Each candidate's weight is then the number of groups with at least one nonzero inner product with its basis. Shared normalized vectors across groups may reuse the same evaluated inner product. Solve one nonzero coefficient of b̄ for the corresponding coordinate of h, enumerate the remaining q^(dim U−1) assignments, and keep the smallest support. This gives exact minimum width in time polynomial per affine assignment; group scoring may stop once the current weight reaches the best known width. Initial incumbent is §185's valid contraction disjunction. If the code enumeration reaches a useful target width early, it returns only a certified necessary support, not a proof of minimum. If dimension is too large, preserve the incumbent; do not infer a lower bound from a skipped search. This is the finite-dimensional block-weight counterpart of the exact span contraction, not scalar weight or count of row pairs.

### Independent controls and frontier outcome

[Minimum group-code module](../code/residual-minimum-group-code-screen.cjs) retains all earlier geometry and rank tests. An additional 1149 random inconsistent affine systems over F₂,F₃,F₅,F₇ exhaustively test 17,140 candidate subsets for true minimum width (full primal row-sum consistency), and all 1149 complete affine enumerations agree. The minimum reduces the initial certificate in 648 fixtures; on the older complete-greedy compression corpus, only10 of761 remaining nonempty disjunctions shrink further. A complete enumeration is independently checked to produce an inconsistent complement; greedy order effects are not used to certify optimality.

[Integrated diagnostic wrapper](../code/rank-seven-minimum-group-code-replay.cjs) starts independently from [the active §184 checkpoint](../tables/rank-seven-three-chain-checkpoint-184.json), allowing the minimum-code refinement only after the preceding compaction still exceeds its width goal. The effective affine enumeration budget is729 assignments per attempted code. There are 10,763 code attempts: 10,712 completed and 51 stop early at the width threshold, with 112 over-budget dimension skips. Exactly 448,072 normalized affine evaluations shrink 164 disjunctions; aggregate attempted width 201,525 becomes 200,931. The second-width retention falls only from §185's8,813 to 8,790, still substantial. The measured 9,160 parent-line exclusions and 1,669 outer edges compare to §184's9,165 /1,654; the downstream geometry cap remains 4,030 and the child-unknown count 15,110. All167 finer alternatives and85 outer cutoffs survive. Global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7** unchanged.

**Decision:** keep checkpoint184 active. The minimum-width code is a useful exact finite-field theorem and a negative diagnostic for the current relaxation: almost all considered wide disjunctions cannot be made small by better selection within the original certificate. More greedy order changes or larger assignment caps alone are unlikely to resolve this obstacle. Target new geometric or rank restrictions on feasible simultaneous equality spaces, or derive an additional independent certificate from actual row-label geometry, rather than repeatedly re-running the compact-disjunction variants. No numerical target computation or unrestricted intrinsic complexity bound is claimed.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-184.json code/rank-seven-minimum-group-code-replay.cjs`.


## 187. Nonzero opposing top digit: affine certificates under coarsening (2 January 2027 UTC)

**Bounds / same-idea and proof-overlap audit at `63550372489559aae43faf0091b37a28f0573613`.** Checked THEORY.md, both topical indexes, fixed-defect rank shells, ternary-digit/growth consolidation map, weighted normal-form scope, prior literal proof §§172–186 and the common first-fractional screen, §184 canonical-double module, wrapper, runner and checkpoint. §172 already proves that the actual opposing highest digit is nonzero without enumerating possible top values. However earlier partial field coarsening screens check plain affine consistency, which may admit a relaxation whose top variable is forced to zero. **Strict refinement of the relaxation** (not a new Newton-support theorem): preserve the existing mandatory nonzero top through every coarsening and produce an exact affine certificate for consistent but top-zero systems. Other raw opposing coefficients may still vanish; treating every raw omission as a nonzero digit would be unjustified.

### Exact nonzero-top predicate and collision certificate

For the field system M x=b of §172, let t be its last column (the top coefficient). The actual distinct positive label configuration has P nonconstant, Q with constant1, and P Q−p_e x_t Z^(e+f)=1. If x_t=0 then P Q=1 in the torsion-free exponent-group algebra, contradicting the nonunit Newton support of P. Thus every genuine completion has x_t≠0. This condition survives any row coarsening because it is a restriction on the same variable. It does not require all other raw coefficients nonzero. The full omission on the opposing side is the unique highest omission at a positive evaluation, so a representative collision cannot transfer this condition to a different raw top column.

Gaussian elimination in column order with t last gives the exact test. If the system is inconsistent, reject. Otherwise if t is free, some assignment has x_t≠0. If t is a pivot, its row (the last pivot row) is x_t=c: all previous pivot columns vanish below their pivots, all previous nonpivot columns vanish in the rows not yet pivoted when they were scanned, and there is no later column. Hence reject exactly when c=0. No back-solving, p−1-way branching or additional matrix row is needed.

For the ordinary inconsistency case retain the §171 dual relation y M=0, y b≠0. For a consistent system forcing top zero, the recorded elimination row instead gives
```
y M = e_t^T,   y b = 0.
```
If an actual row grouping merges only product rows with identical y weights, this equation descends to the sum of grouped rows with those same weights (fixed representative rows are never merged). It would force x_t=0 in the completed system. Therefore the set of available equality-line groups connecting differently weighted rows is again a necessary collision disjunction. If no such group is geometrically feasible, the branch is impossible. This establishes the same coarsening/compaction logic as §§173–184 with a broader failure predicate. It also explains why full-span certificate compression for ordinary inconsistent affine systems alone cannot detect this extra obstruction. The two certificates are exact, and an unfinished search still retains its branch.

### Controls and integrated comparison

[Nonzero-top field module](../code/residual-nonzero-top-dual-screen.cjs) tests 1,700 independent small affine systems over F₂,F₃,F₅,F₇ with full-vector enumeration and 47,104 coarsenings; 473 consistent top-zero systems receive the new certificate, and 18,116 admitted coarsenings all obey the necessary disjunction. One hundred known positive-degree binomial cofactor systems retain a genuine nonzero top.

[Integrated wrapper](../code/rank-seven-nonzero-top-dual-replay.cjs) starts at the established §184 checkpoint with the previous exact geometry and original compaction budgets unchanged. It adds 4,845 forced-top-zero predicate rejections at intermediate coarsenings; there were zero new top-zero disjunctions at the branching call sites (ordinary inconsistency remained the available certificate). This is a strict improvement of the field feasibility predicate, not 4,845 disjoint unresolved branches. The comparison is mixed at individual history counts but improves the outer replay: 1,595 attempted equality edges versus 1,654, 14,771 child-unknown instances versus 15,105, second wide 8,539 versus 9,109; second parent-line closures 8,930 versus 9,165 and 85 outer cutoffs unchanged. All 167 fine alternatives remain. Global **42 shapes, 227 modes, 4,288 first-fractional obligations; D≥23, d_+≥7** unchanged. The retained witness labels can change, and do not certify solutions.

**Decision:** adopt [checkpoint187](../tables/rank-seven-three-chain-checkpoint-187.json) as the active stronger-field-predicate continuation, preserving checkpoint184 and both diagnostic variants. Neither the global count nor the collision-rank lower bound has changed. The next research should impose genuine simultaneous geometry or additional support-derived identities, not make all optional raw opposing variables nonzero. No numerical target computation or intrinsic complexity claim.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-184.json code/rank-seven-nonzero-top-dual-replay.cjs`.


## 188. Degree-certified multi-endpoint gap stripes and large-denominator screen (2 January 2027 UTC)

**Literal-one synthesis / same-idea and proof-overlap audit at `a7fd7d4e37b223a809c920db0b388bbf3074f253`.** Checked THEORY.md, both topical indexes, the canonical asymptotic synthesis, sparse-digit chambers, fixed-defect rank shells, ranked residue windows, reciprocal §§136–138,148 and continuation §§158,169–172,187; [one-endpoint gap prefilter](../code/rank-seven-gap-rectangle-prefilter.cjs), common quotient screen and checkpoint187. §170 treats a nontrivial lattice index a≥2; §171 treats one endpoint letter in the primitive coprime gap case a=1. **Strict extension:** exact pre-wrap digits with an arbitrary number of endpoint letters while all intermediate lower-only alternatives are excluded by the numerical-semigroup residue test; a degree-certified induction decides when it is legitimate to charge the next stripe. This is not a completed factorization catalogue or a new intrinsic integer-complexity bound.

### Arbitrary endpoint count with no competing lower representation

Let D<J be positive coprime lower indices with E>J an essential gap of S=<D,J>. As in §171, E<DJ, and every t=aD+bJ<E has a unique nonnegative representation (a,b), with b<D. Write b_E in [0,D−1] for E J^(-1) mod D. For k≥1, the least nonnegative J-coordinate of kE+t is (k b_E+b) mod D. Consequently
```
kE+t notin S  iff  kE+t < J ((k b_E+b) mod D).
```
This is an exact integer residue test, using the same elementary two-generator semigroup description as §171, not a new general semigroup theorem. For k=1 it gives precisely the older gap rectangle.

For nonzero w,v,u over a field of characteristic p let P=1+w Z^D+v Z^J+u Z^E and P Q=1+c Z^(E+F), F>E. If s≥1 and t=aD+bJ<E, require
```
kE+t notin S for all 1<=k<=s.
```
Any path to sE+t uses at most s endpoint letters. A smaller endpoint count s−k would require kE+t in S, forbidden by hypothesis. The only remaining count vector is (a,b,s): hence the formal inverse coefficient is exactly
```
(-1)^(a+b+s) multinomial(a+b+s; a,b,s) w^a v^b u^s.
```
This is nonzero iff both binom(a+b,a) and binom(a+b+s,s) are nonzero modulo p, or equivalently the respective digit additions have no carries. Its nonvanishing does not depend on the nonzero field choices. The formula is for the formal inverse at every such label, but a mandatory Q label requires sE+t<E+F.

### The degree guard: do not silently pass a binomial return

The pure t=0 condition requires kE gaps for 1≤k≤s. Suppose F>(s−1)E, so that sE<E+F. The pure inverse coefficient (-u)^s is then compulsory, proving F≥sE. This makes every sE+t with 0≤t<E lie **strictly below** E+F; all nonzero unique coefficients in that stripe are mandatory actual Q support. The lower bound F≥sE+t holds for every such coefficient. If even one mixed t>0 is mandatory it follows that F>sE, which permits the next stripe. At s=1 the stronger inequality F>E is already assumed, so testing s=2 is always legitimate if 2E is a gap. In all subsequent stripes, stop if no certified positive t is present, even when the next multiple of E remains a gap. Without this guard the possible equality F=sE would make (s+1)E the binomial return rather than an inverse coefficient in Q; extrapolating to that stripe would be unsound. Also stop when any pure multiple ceases to be a gap. Thus this induction makes no claim that every stripe before semigroup wrap must occur.

Maintain the lower labels t<E whose ordinary binomial coefficient is nonzero. At each successive certified stripe intersect this list with the newly required gap test, count the labels with binom(a+b+s,s) nonzero, and retain the full filtered list for the next s (do not remove labels just because a particular stripe digit vanishes). The intervals [sE,(s+1)E) are disjoint. Add their exact support charges to the ordinary lower patch, stopping at a violation of M. The earlier n+2 reserve is unchanged (E and F are distinct compulsory labels). Every rejected primitive profile fails a necessary support bound irrespective of the third coefficient, and every retained profile is merely unresolved. The procedure costs O(M·L·log_p M) digit work plus integer arithmetic for a lower patch of L entries, since each certified stripe charges at least its pure endpoint and a cap M cannot permit more than M such stripes. Numeric exponents may remain symbolic outside the decided primitive box; a residue test on guesses must not be treated as a proof for an unresolved quotient.

### Complete primitive-box prefilter and independent controls

[Multi-endpoint gap prefilter](../code/rank-seven-multi-endpoint-gap-prefilter.cjs) streams exactly the §171 coprime a=1,D≥6 primitive box at cap24 in F₃. It first reproduces all earlier counts (96,281 lower pairs, 17,556,138 raw gap triples, 16,292,168 ordinary-prefix survivors, 15,205,150 one-endpoint survivors). The degree-certified extension leaves **9,577,917** triples, removing **5,627,233** further profiles (37.01% of the previous survivors), respectively 536,012 / 1,555,574 / 1,448,668 / 762,987 / 1,278,554 / 37,124 / 8,314 at stripes 2 through 8. The remaining profiles include 926,664 pure-wrap stops and 8,651,253 degree-guard stops; these are unresolved, not factorizations. Aggregate new mandatory digit instances including rejected profiles: 89,869,594 (not distinct geometric obligations).

Independent small-coprime controls cover940 gap fixtures, 28,793 residue/gap comparisons, 224,676 exact inverse-digit comparisons across 11,280 field coefficient choices in characteristics2,3,5, and34 qualifying binomial cofactor instances. Ordinary direct inverse recurrence and all detected degree/support requirements agree. This is a strictly stronger general support prefilter for the concentrated essential-gap case, with explicit controls for a terminal stripe. It is not yet integrated into the partial-form atlas; retain checkpoint187, global **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7** unchanged. No fixed exponent computation.


## 189. Complete large-denominator coprime essential-gap residual exclusion (2 January 2027 UTC)

**Swarm synthesis and pre-commit same-idea/proof-overlap audit at `589c897a7ad32d2d3e5122d70453ed3c0903fc77`.** Inspected all764 active thread records (16 pages): 19 ordinary project chats plus one Work, zero supported sends; independent synthesis only. Checked current THEORY.md, both topical indexes, canonical reciprocal §§138,148 and continuation §§158,164–171,187–188, [one-endpoint prefilter](../code/rank-seven-gap-rectangle-prefilter.cjs), [complete small-denominator sparse pending map](../code/rank-seven-low-denominator-edge-catalogue.cjs), [degree-certified multi-endpoint prefilter](../code/rank-seven-multi-endpoint-gap-prefilter.cjs) and existing rank-seven wrapper. The pending-map recurrence and projective-order periodic-support theorem are already established; the following is a strict sparse enumeration improvement and a new **complete exclusion of the D≥6, primitive a=1, essential-gap all-edge residual case over F₃ at opposing support cap24**. No fixed numerical integer-complexity target is involved.

### Maximum inverse gap is an exact binomial return

Let P(Z)=1+Σ_(i=1..r) c_i Z^a_i over any field, with strictly increasing positive a_i, degree E=a_r and all c_i nonzero. List the nonzero coefficients of its formal inverse in increasing positions 0=t_0<t_1<… (an infinite list because a nonconstant polynomial cannot have a polynomial inverse). Let Q_j be the truncation of the inverse through its nonzero term at F=t_j. Then
```
t_(j+1)−t_j ≤ E,
P Q_j is a constant-plus-top binomial iff t_(j+1)−t_j=E.
```
Indeed P Q_j has constant1, zero intermediate coefficients through F, and nonzero highest coefficient c_r [Z^F]Q_j at F+E. Its first nonzero positive coefficient is at t_(j+1): the missing next inverse term cancels that coefficient, while all earlier omitted terms vanish. Thus the gap cannot exceed E; equality means that the first positive product coefficient is already the nonzero top and nothing else can remain. Conversely every binomial cofactor with constant1 is exactly such a truncation. Consequently all cofactors with at most M nonzero terms are found by generating **the first M+1 nonzero inverse positions**, checking the preceding gap, without any polynomial-degree sweep or separate pending-map singleton test. §138's projective order remains an equivalent description of the scalar returns; the gap criterion is directly useful for support-capped enumeration.

### Merge sorted predecessor streams

Each shift a_i gives a sorted stream of positions t_j+a_i, carrying coefficient c_i [Z^t_j]P^(-1). Start with the known constant1 in the inverse. Maintain one cursor per shift on the already emitted terms. At the smallest currently available shifted position, advance every stream with that position and add its field contributions, then negate. If the result is nonzero, append that term to the emitted inverse and to the tail of each of the shifted streams; otherwise append nothing. All shifts are positive, so a newly appended entry can only occur later in each stream and no unknown inverse term can affect an earlier event. The construction is exactly formal triangular inversion.

Before emitting M+1 nonzero positions, at most rM shifted entries are consumed (the final emitted term need not be processed). Scanning r heads costs O(r² M) elementary comparisons/field operations, or use a heap for O(r M log r), with O(M+r) memory for common support, coefficients and cursors. For r=3 a fixed three-head merge avoids maps, sorting, dense arrays indexed by exponent magnitude and repeated min-key searches. Bit lengths of exponents stay bounded by O(log(M E)), since the maximum gap theorem bounds the support position. No reliance on heuristic cancellation or random sampling in the finite census.

### Complete primitive essential-gap census

The exact bounds in §§158,169 imply that any normalized, coprime gap residual here has
```
6≤D<J<DM, J<E≤min(JM,M²,DJ−D−J),
gcd(D,J)=1, E notin <D,J>, deg Q=F>E, |supp Q|≤M=24.
```
In particular D≤575 is a conservative finite bound. All integer triples in this box are enumerated. Use the exact §188 ordinary and multi-endpoint prefilter (including its terminal degree guard), which is independent of nonzero digit choices. For each retained triple, test all coefficient choices modulo the free involution Z↦−Z: since D,J are coprime at least one of them is odd, so normalize w=1 if D is odd, otherwise v=1. Every original F₃ coefficient triple occurs in one of these four sign orbits, and inverse support and gaps are preserved. There is no irreducibility or squarefreeness assumption. A cap on the number of terms, not on the absolute exponent being represented by an arithmetic tree, exhausts every possible Q.

[Exact queue catalogue](../code/rank-seven-primitive-gap-queue-catalogue.cjs) with [complete batch counts](../tables/rank-seven-primitive-gap-queue-catalogue-189.json) exhausts the entire D=6,…,575 box in 19 consecutive ranges. The census matches §188 exactly at 17,556,138 primitive triples, of which 9,577,917 pass the necessary support prefilter. For every surviving triple, the four field-sign orbit representatives are tested, giving **38,311,668 exact coefficient profiles and 1,739,585,589 consumed shifted entries; zero binomial cofactors with F>E and at most24 nonzero terms**. The other sign choices are covered by the proven involution. An independent 3,000 dense formal-inverse checks over F₂,F₃,F₅,F₇ confirm all gap-return locations including 187 nonempty qualifying cofactor returns. The whole census is finite and exact under the stated residual hypotheses, with no cutoff.

**Consequence:** the large-denominator a=1 essential-gap all-edge subcase is empty for every admissible positive scale, not merely for a sampled primitive range. Small denominators remain governed by §§168–169. Nontrivial lower-grid index a≥2, dominated endpoint a=1, one-line and strict slopes are not excluded by this result. The earlier 79 first-witness concentration in this subcase (§170; 64 in §187) can no longer certify survival and must be rechecked against remaining alternatives. Checkpoint187 still records the preceding atlas pending that separate integration; **4,288 old obligations and D≥23, d_+≥7 unchanged in recorded global counts**. Do not infer a new unrestricted intrinsic bound. No fixed target.


## 190. Integrated essential-gap exclusion and dominated-endpoint concentration (2 January 2027 UTC)

**Exact-state / same-idea audit at `8210060b999cc4ae9d5a9fbf3ce63d3e79f1ce9b`.** Checked current THEORY.md, both topical indexes, canonical reciprocal §§138,148, continuation §§158,169–172,187–189, [full primitive gap catalogue](../code/rank-seven-primitive-gap-queue-catalogue.cjs) and [its batch manifest](../tables/rank-seven-primitive-gap-queue-catalogue-189.json), common screen, nonzero-top dual module, source-pinned checkpoint187 and prior wrapper. §189 already proves the residual case empty. **Strict integration into the canonical support-state search:** remove this exact subcase from the affected shape replay rather than duplicating its finite catalogue. All other admissible cases and original conservative caps are preserved. A first relaxed witness is not the set of all possible witnesses.

### Exact applicability and source-pinned exclusion

In the two-fraction middle-essential all-edge subcase, the profile splitter first chooses denominator2,3–5 or≥6. For the latter it distinguishes a nontrivial lower-grid index from the primitive a=1 index, and essential from dominated endpoint. Section189 excludes the combination denominator≥6, a=1, essential endpoint (coprime numerical-semigroup gap) over F₃ if the opposing support cap is ≤24. The wrapper checks the manifest's field, cap, primitive scope, full denominator range, exact profile count and empty output. It then suppresses only this specific case under that cap; no cofactor with nontrivial index, lower-on-single-edge behavior, strict slope or dominated endpoint is discarded by this new theorem. The complete catalogue's source is pinned, so the wrapper does not redo the 38-million-profile enumeration every time.

[Integrated replay](../code/rank-seven-complete-essential-gap-replay.cjs) independently reloads [checkpoint187](../tables/rank-seven-three-chain-checkpoint-187.json), reruns all167 fine alternatives in its two affected shapes and reconsiders eligible pair choices and alternate profiles, rather than merely deleting the prior witness labels. It excludes87 appearances of the now-impossible primitive essential-gap case before geometric/field checks. Remaining first two-fraction middle witnesses are now **85 large-denominator dominated-endpoint a=1 and the same eight one-lower-line dominated** (93 total); none is a both-edge essential witness. All74 other fine alternatives remain. In particular the old concentration of 64 essential-gap first witnesses at §187 does not imply elimination of 64 branches: each retained branch can still have a different necessary relaxation.

Compared with §187, the outer equality-edge attempts decrease from1,595 to1,283, child-unknown instances from14,771 to11,271, wide second disjunctions from8,539 to7,205. The number of second conditional parent-line closures rises from8,930 to11,098. These are search-history measurements, not disjoint eliminated mathematical branches. All167 fine alternatives and85 outer cutoffs remain, and the global totals are still **42 shapes,227 modes,4,288 first-fractional obligations; D≥23, d_+≥7**. This distinguishes exact subcase closure from unresolved relaxation survival.

**Decision:** [checkpoint190](../tables/rank-seven-three-chain-checkpoint-190.json) is the new active affected-atlas source. The prior checkpoints and compaction diagnostics remain preserved. The next structural task is to complete the large-denominator **dominated endpoint** a=1 residual catalogue (where E∈<D,J>, not a gap), then separately check a≥2. The §189 inverse-position merge can be reused, but its gap-specific prefilter cannot be transferred to dominated endpoints. This is a sharply narrower residual obstruction, not a new intrinsic bound or a fixed numerical target calculation.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-187.json code/rank-seven-complete-essential-gap-replay.cjs`.


## 191. Directional predecessor bound and complete large-denominator dominated-endpoint exclusion (2 January 2027 UTC)

**Swarm synthesis and same-idea/proof-overlap audit at `34ec34784c9056e097a926e60f2cf91fb2d499cb`.** Inspected all764 active thread rows across16 pages (19 ordinary project chats plus one Work, zero supported sends). Checked THEORY.md, both topical indexes, canonical reciprocal §§138,148 and continuation §§158,165,168–171,188–190, [queue catalogue](../code/rank-seven-primitive-gap-queue-catalogue.cjs), its manifest, prior affected checkpoint190 and current wrapper. §158 gives the general three-shift bound E≤M² by full count-label collision rank; §169 separates a=1 dominated endpoints from gaps and gives E≤JM. §189 closes all large-denominator coprime gaps. **Strict new directional projection bound:** a dominated endpoint admits a two-variable lift with a short transverse integer linear form: necessarily D≤M, independently of the exponent magnitude. This permits a complete remaining large-denominator dominated residual catalogue without copying the gap prefilter into an invalid scope.

### Two-variable directional bound over any field

Suppose P=1+wZ^D+vZ^J+uZ^E, 0<D<J<E, gcd(D,J)=1, E=aD+bJ for some integers a,b≥0, all coefficients nonzero, and P Q=1+cZ^(E+F), Q(0)=1, |supp Q|≤M, c≠0. As in §158, every occupied positive Q position has a shorter occupied predecessor obtained by subtracting one positive P shift. Choose a shortest predecessor path, of maximum depth h≤M−1. Lift P into a two-variable polynomial
```
P_hat=1+w X+v Y+u X^a Y^b,
```
and lift Q by the count vectors along its chosen predecessor paths: replace each D-step by (1,0), J-step by (0,1), E-step by (a,b). The evaluation (X,Y)=(Z^D,Z^J) gives the actual coefficients and positions. Since P_hat has the distinct terms 0,(1,0),(0,1), its Newton polytope has dimension2. If no two **distinct raw lifted product labels** collide under evaluation, the evaluated binomial product forces the lifted product to be a binomial, contradicting the Newton-polytope Minkowski identity. Thus there exists a nonzero difference of lifted product labels in ker(D,J), i.e. a nonzero integer multiple of (J,−D). Every product label is a sum of at most h+1 of the allowed vectors.

For any linear form L on the lift, the difference of two such labels is bounded by (h+1) times the width of L on the four P labels (include the zero vector to pad lengths). In the coordinate directions this gives
```
J ≤ (h+1) max(1,a),   D ≤ (h+1) max(1,b).
```
Choose instead L(x,y)=b x−a y. Its values on the four labels are 0,b,−a,0, of width a+b. On the primitive collision direction its value is bJ+aD=E. Hence
```
E ≤ (h+1)(a+b) ≤ M(a+b).
```
Because E=aD+bJ≥D(a+b), with a+b>0, it follows immediately that **D≤h+1≤M** (and if a=0 then J≤M). Equivalently E/(a+b)≤M: the average shift in *every* nonnegative representation of the dominated endpoint is bounded by the inverse-support budget. The representation was arbitrary, so every such representation must meet all three bounds; the one of shortest length gives the strongest transverse bound. This proof works in every characteristic, notwithstanding cancellations, and strengthens the earlier uniform M² bound in the dominated case. It is not applicable to a primitive essential gap or nontrivial lower-grid index.

### Complete dominated catalogue for D≥6 at ternary cap24

At M=24, the new theorem restricts D to 6,…,24; the old complete primitive bounds remain J<DM, J<E≤min(JM,M²), gcd(D,J)=1. For every E representable in <D,J>, check the three inequalities above using every representation, then apply the exact inverse-gap three-stream recurrence of §189. Z↦−Z again gives four representatives for the field coefficients because gcd(D,J)=1. No profile with insufficient support can be admitted by the sign normalization or finite cap.

[Complete dominated endpoint replay](../code/rank-seven-dominated-endpoint-directional-catalogue.cjs) and [per-denominator manifest](../tables/rank-seven-dominated-endpoint-catalogue-191.json) exhaust 407,562 representable triples within D=6,…,24; 253,367 pass the directional necessities, giving **1,013,468 exact coefficient profiles and 35,099,244 shifted entries; zero constant-plus-top cofactors with F>E and support≤24**. All D>24 are excluded by proof, not omitted from enumeration. As a separate check, the same bound and recurrence on D=2,3,4,5 reproduce respectively24,7,1,0 field-sign orbit returns (48,14,2,0 original digit profiles) from §§168–169. All 2,928 independent random dominated-input controls over F₂,F₃,F₅,F₇ agree with direct dense inverse recurrence, including22 qualifying binomial returns and53 representation-specific direction tests.

**Consequence:** the entire large-denominator D≥6 primitive **a=1** both-edge residual case is now empty, whether the endpoint is a semigroup gap (§189) or dominated (this section). No other case has been discarded, and the small-denominator catalogues remain in force. Section190's85 first large-denominator dominated witnesses now require an alternate subcase. The atlas has not yet been re-run with this new exclusion: checkpoint190 remains active, with **4,288 recorded obligations and D≥23, d_+≥7**. Next integrate both complete a=1 exclusions; the only large-denominator both-edge class left is the nontrivial lower-grid index a≥2. No fixed exponent calculation or unrestricted integer-complexity claim.


## 192. Complete large-denominator nontrivial-index residual exclusion (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `06e96fabf300fbe8accdaf590624552d6e292b95`.** Checked THEORY.md, both topical indexes, fixed-defect rank shells, canonical digit/growth map and weighted normal-form scope, reciprocal §§138,148 and continuation §§158,169–172,188–191, [inverse-gap queue catalogue](../code/rank-seven-primitive-gap-queue-catalogue.cjs), [dominated-endpoint catalogue](../code/rank-seven-dominated-endpoint-directional-catalogue.cjs), prior wrapper and checkpoint190. §170 proves the necessary nontrivial-index degree bound F≥(a−1)E, exact pre-wrap coefficients and a≤10 (at ternary cap24). §§189 and191 prove both primitive a=1 large-denominator subcases empty. **Strict synthesis / complete finite exclusion:** combine the pre-wrap reserve with a digit-independent unique lower-grid count and the exact queue recurrence to exhaust the other a≥2 possibilities. This is a structural residual catalogue, not a numerical target solver.

### Pre-wrap support count independent of coefficient choices

Let D<J be coprime, a≥2, gcd(a,E)=1, Ja<E<F, and P=1+wZ^(Da)+vZ^(Ja)+uZ^E over a field of characteristic p, with nonzero digits and P Q=1+cZ^(E+F). By §170 the actual Q agrees with its formal inverse throughout sE+a t, 0≤s<a, a t<E. The coefficient there is (-u)^s [X^t](1+wX^D+vX^J)^(-(s+1)). When t=mD+bJ<DJ the nonnegative lower representation is unique: a second representation differs by (J,−D), forcing degree at least DJ. Its exact digit is
```
(-1)^(s+m+b) multinomial(s+m+b; s,m,b) u^s w^m v^b.
```
Its nonvanishing is equivalent to the two Lucas tests for binom(m+b,m) and binom(m+b+s,s). Because gcd(a,E)=1 and s ranges through a complete residue set, the indices sE+a t in these strips are all distinct. Consequently define a simple coefficient-independent prefix counter by adding one at t for each s,m,b with the two digit tests passing, 0≤s<a, t=mD+bJ<DJ. Its cumulative count through floor((E−1)/a), clipped at DJ−1, must be ≤M for every actual Q. This is a specialization of §170's general pre-wrap recurrence, cheaper when no lower-grid collision is possible. It does not decide coefficient cancellations beyond DJ or beyond the pre-wrap interval; the exact inverse queue handles all of them and does not assume those unknown digits vanish.

### Exhaustive finite box

Section169 bounds 1<D<J<DM, Ja<E≤min(JM,M²), and §170 gives 3a−2 floor(a/3)≤24, hence 2≤a≤10, at ternary cap24. Enumerate all integers in that box satisfying gcd(D,J)=gcd(a,E)=1 and D≥6. In particular J<M²/a; D≤575 is a safe redundant global limit. Apply the above unique lower-grid count. The primitive exponent triple (Da,Ja,E) has gcd1, so at least one of its three shifts is odd. Normalize the coefficient of the first odd shift to1 via Z↦−Z; each of the four remaining F₃ digit representatives then covers two original profiles. The exact queue scanner of §189 evaluates the first M+1 inverse nonzero positions in every retained profile, detects every binomial-return gap of E, and retains all returns with F>E. No implicit exponent or search-depth cutoff appears.

[Nontrivial-index queue catalogue](../code/rank-seven-nontrivial-index-queue-catalogue.cjs) and [per-index manifest](../tables/rank-seven-nontrivial-index-catalogue-192.json) exhaust **5,282,709** primitive triples with 2≤a≤10, D≥6. The pre-wrap support reserve retains4,164,778; all **16,659,112 field-sign representatives** are tested exactly, consuming742,220,974 shifted entries, with **zero** qualifying residual cofactors. The per-a retained profile counts are 7,725,120 / 4,388,496 / 1,614,304 / 1,432,496 / 377,248 / 564,120 / 234,208 / 246,288 / 76,832 for a=2,…,10. This is the complete nontrivial-index large-denominator case, not a sampled restriction.

Independent controls compare 42,237 unique pre-wrap digits against full dense inverse recurrence on1,466 coprime instances in characteristics2,3,5 and compare all their sparse-return locations (none qualify at the tested cap). The small-denominator companion enumeration D=2,…,5 independently reproduces exactly the four nontrivial-index sign-orbit returns already in §169: (D,J,a,E,F)=(3,4,2,9,17),(3,4,2,9,43),(3,4,3,13,27),(3,4,3,13,67). Their listed support counts9,18,11,22 and dense inverses verify the known qualifying cases (eight original field digit rows).

**Consequence:** §§189,191,192 together exclude the **entire D≥6 both-edge residual class at ternary cap24**, covering a=1 essential gap, a=1 dominated endpoint, and every a≥2 primitive lower-grid index. Small-denominator catalogues, one-lower-line and strict slope alternatives are separate and must be replayed. The atlas has not yet incorporated §§191–192: checkpoint190 remains active; the prior global **4,288 obligations and D≥23, d_+≥7** are unchanged until a complete replay. This finite proof concerns generic normalized arithmetic-tree residual factorizations, not a numerical fixed power or an intrinsic integer-complexity result.


## 193. Complete large-denominator integration and six first-fractional closures (2 January 2027 UTC)

**Literature synthesis and pre-commit overlap audit at `f23734d97ad99baaff89fec356b94da6cfd33052`.** Checked THEORY.md, both topical indexes, reciprocal §§138,148 and continuation §§158,169–172,187–192, all three new residual catalogue sources/manifests, prior checkpoint190, source wrapper, common screen and nonzero-top dual dependencies. Primary comparison: Gao, [*Absolute Irreducibility of Polynomials via Newton Polytopes* (2001)](https://doi.org/10.1006/jabr.2000.8586), Lemma2.1 (product Newton polytope equals the Minkowski sum); Gao and Rodrigues, [*Irreducibility of Polynomials Modulo p via Newton Polytopes* (2003)](https://www.math.clemson.edu/~sgao/papers/GM01.pdf), §2 uses the classical Ostrowski identity in a finite-field coefficient-support argument. These are established geometric factorization tools, not a claim that their irreducibility criteria decide our binomial cofactor screen. The bounded predecessor lift, directional width reserve and exact support-capped field catalogues of §§158,189,191,192 are the repository's specific deduction. **Strict integration and measured global progress:** combine those three disjoint large-denominator cases into one complete exclusion and replay every surviving finer alternative. No duplicate catalogue is added.

### Exhaustive three-way partition and exact scope

For the middle-essential all-edge residual in the three-chain orientation with opposing raw ideal cap≤24 over F₃, any primitive lower ratio η/δ has denominator D. When D≥6, normalizing the deficits as Da,Ja,E with gcd(D,J)=gcd(a,E)=1 gives exactly three disjoint cases:

| class | complete source | coefficient representatives | qualifying cofactors |
|---|---|---:|---:|
| a=1, E a numerical-semigroup gap | [§189 manifest](../tables/rank-seven-primitive-gap-queue-catalogue-189.json) | 38,311,668 | 0 |
| a=1, E in the lower semigroup | [§191 manifest](../tables/rank-seven-dominated-endpoint-catalogue-191.json) | 1,013,468 | 0 |
| a≥2, hence essential E off the lower lattice | [§192 manifest](../tables/rank-seven-nontrivial-index-catalogue-192.json) | 16,659,112 | 0 |

The proved finite bounds and sign-orbit symmetry guarantee completeness, including all unresolved continuous weight scales. The sum 55,984,248 counts field-sign representatives (not unique exponent profiles or actual arithmetic formulas); every field identity in these classes is impossible at the support cap. Thus the entire denominator≥6 both-edge branch is empty. Small denominators, one-lower-line, strict/equal-low slope, endpoint and sole-generator branches still require their existing checks. Do not apply this exclusion outside the stated four-letter residual class or to a larger opposing support cap.

### Integrated replay, actual branch reduction

[Complete large-denominator wrapper](../code/rank-seven-complete-large-denominator-replay.cjs) validates the three manifests (scope, field, cap, denominator and index range, exact zero-return census), then omits each of the three cases only under the supported cap. Replay starts at [checkpoint190](../tables/rank-seven-three-chain-checkpoint-190.json), preserving every unaffected shape and revisiting all167 fine alternatives of the two affected chain shapes. It skips87 instances of each eliminated class, and needs **zero** variable-top dual calls in the now-empty large-denominator lane (previously518). Other modes use the unchanged support/geometry/target completion tests; they are not presumed impossible because the formerly reported first witness is gone.

The recheck tests888 eligible pair configurations, 113,839 completion calls, 5,942 target splits and66,521 equality-edge visits. It eliminates66 of167 fine alternatives;101 remain. The earlier93 two-fraction middle witnesses reduce to the eight one-line dominated witnesses (three eta, five delta);19 sole-smaller off-edge witnesses take their place among surviving alternatives. The existing57 shared-slope and17 sole-edge witnesses persist. Across the full affected projection this eliminates **six distinct first-fractional obligations**, leaving49 of55 in the two affected shapes, with their five modes intact. The unaffected contribution is still40 shapes,222 modes,4,233 obligations. Hence the verified global frontier is now

**42 shapes, 227 modes, 4,282 first-fractional obligations (previously4,288); D≥23, d_+≥7 unchanged.**

This is an actual strict atlas reduction, not merely a smaller coefficient catalogue, a smaller dual search budget or a changed first-witness distribution. No new collision-rank bound is asserted, since the remaining mode set is not empty.

**Decision:** use [checkpoint193](../tables/rank-seven-three-chain-checkpoint-193.json) as active source. Preserve all earlier checkpoints and independent replays. The surviving three-chain alternatives concentrate in the one-lower-line dominated, sole-smaller off-edge, and shared/sole-edge single-fraction cases; next examine whether the possible positive rational lifts of these small explicit residual diagrams can be excluded using the common reciprocal depth/valuation recurrence. This is general normalized reciprocal theory, not a fixed k computation.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-190.json code/rank-seven-complete-large-denominator-replay.cjs`.


## 194. Higher-precision terminal stripes and thin strict-slope corridors (2 January 2027 UTC)

**Literal-one synthesis / same-idea and proof-overlap audit at `2d1aa427ed9a035cbb0c9751ddaefc9377c00972`.** Checked THEORY.md, both topical indexes, fixed-defect rank shells, sparse digit chambers, ranked residue windows, canonical asymptotic synthesis §§17.152,165,168 and reciprocal §§137–141,147–148, continuation §§153,156–157,161 and193 with the common rank-seven screen and checkpoint193. The earlier forward strict-gap trinomial scale congruence (§137) already constrains min(d,h−ell), and §157 proves the reverse leading-digit stripe even with arbitrary integral letters. **Strict reverse higher-precision extension:** the actual finite depth gap to every competing count word gives an explicit valuation corridor at all terminal stripes, including integral extra letters and integral H-prefix perturbations; at the first terminal stripe the full integral-letter correction gives a sharper scalar constraint. These are necessary conditions on a normalized reciprocal factorization, not an unrestricted complexity bound.

### All terminal stripe prices, not just leading digits

Let P= P_0+(w/p^q) Z^δ+(u/p^h) Z^e, where P_0(0)=1, the other coefficients of P_0 are p-integral, 0<δ<e, q,h positive integers, and w,u p-units. Let H have p-integral coefficients and H_0=1 through the relevant prefix, and Q=H/P. In the smaller one-positive-fraction strict endpoint slope setting of §157 assume hδ>q e and f=J e with J≥2. Define
```
L=ceil(e/δ)−1,
gamma_J=min_(1≤k≤J) {k h−q floor(k e/δ)} >0,
g_J=min(q,gamma_J).
```
The strict slope hypothesis proves every term in the minimum positive; no assumption that floor(k e/δ)=k floor(e/δ) is made. For 1≤j≤L the terminal position t=J e+jδ is strictly between f and f+e. The largest possible depth in the signed inverse word expansion is D_t=Jh+jq. The unique deepest count uses exactly J endpoint letters and j δ letters with no room for other letters or a positive H index, with normalized coefficient
```
B_j=(-1)^(J+j) binom(J+j,j) u^J w^j.
```
A word with the same number of endpoints and fewer than j δ letters loses at least q in depth. A word with J−k endpoints has at most j+floor(k e/δ) δ letters, so loses at least k h−q floor(k e/δ). These estimates also cover every term containing other integral letters or a positive H index. Consequently
```
p^(D_t) Q_t ≡ B_j    mod p^g_J.
```
In particular if v_p(binomial)<g_J the coefficient has exact depth D_t−v_p(binomial) and leading digit equal to B_j/p^v mod p. Unlike §157's mod-p stripe, this can certify nonzero coefficients even when the leading binomial vanishes modulo p.

For the actual polynomial Q of degree f, every terminal Q_t must be zero. It follows that
```
g_J ≤ min_(1≤j≤L) v_p binom(J+j,j).
```
Write s=v_p(J+1). The known §157 condition L<p^s follows also here. For 1≤j<p^s, the product expression for the binomial gives v_p binom(J+j,j)=s−v_p(j): for l=2,…,j the valuation of J+l equals that of l−1, because l−1<p^s. Thus the necessary higher-precision condition is
```
min(q,gamma_J) ≤ c := s−floor(log_p L).
```
The logarithm denotes the exact integer digit length (largest r with p^r≤L). In the ternary cap24 strict-profile menu of §157, c=1 except J=8 with L=1 or2, where c=2. If q>c, some k∈[1,J] has 0<kh−q n≤c, n=floor(k e/δ), and therefore
```
n/k ≤ e/δ < h/q ≤ n/k + c/(k q).
```
This puts the geometric ratio in one of finitely many narrow rational corridors rather than assuming denominator depth bounded. For J=2,p=3 with L=1 or2 (all55 surviving shared-strict first witnesses in checkpoint193, respectively52 and3), either q=1 or:
- h=qL+1 and L<e/δ<L+1/q;
- 2h=q(2L+1)+1, q odd, and L+1/2≤e/δ<L+1/2+1/(2q);
- h=q(L+1)+1 and e/δ=L+1.

These follow from the integer possibilities for k=1,2 and L<e/δ≤L+1; in the second case parity forces the odd value floor(2e/δ)=2L+1. The cases are necessary and may overlap other domain restrictions. In particular treating high q as entirely free in the strict branch is not justified. The same gap computation for a nonterminal stripe k e+jδ (k<J) gives exact additional occupied fractional labels whenever its binomial valuation is below min(q,gamma_k), even for p-divisible binomials. Known valuation corridors can therefore strengthen the already-certified profile losses, without claiming that every freely varying weight has one of the same finite scalar numerators.

### Exact first-terminal integral correction

At t=J e+δ, retain the entire contribution with exactly J endpoint letters, treating P_0 exactly rather than only its leading unit. Put C_δ=[Z^δ] H P_0^(-(J+1)), a p-integral coefficient. Expanding in powers of the endpoint term and then of the fractional δ letter gives the identity of the J-endpoint contribution
```
(-u/p^h)^J (C_δ − (J+1)w/p^q).
```
Every contribution with fewer endpoint letters is divisible by p^gamma_J after normalization by p^(Jh+q), so the actual absent terminal coefficient gives
```
p^q C_δ ≡ (J+1) w mod p^gamma_J.
```
This retains more precision than the first min-gap congruence when gamma_J>q. It also states exactly which integral state matters, rather than ignoring unit letters.

For the one-fraction three-chain P_0=1+Z^ε and H_δ=1 by the first fractional reverse row. If δ<p^s ε, Frobenius gives P_0^(-(J+1)) ≡ (1+Z^(p^s ε))^(-(J+1)/p^s) mod p, so C_δ≡1 mod p. If additionally gamma_J>q, the terminal congruence forces q=s and
```
w ≡ ((J+1)/p^s)^(-1) mod p.
```
Indeed both sides must have the same valuation q<gamma_J and one may divide their congruence by p^q. In particular at p=3,J=2, δ<3ε and gamma_J>q the exact strictly fractional reverse coefficient is **w/p^q=1/3** (because q=1 and 0<w<3). No such conclusion is drawn when competing endpoint-count words reach the same low precision or when δ≥p^s ε. This is a conditional scalar restriction for the remaining three-chain witnesses, not a proof that their symbolic geometry forces the condition.

### Exact controls

[Strict terminal depth-corridor replay](../code/rank-seven-strict-terminal-depth-corridor-replay.cjs) tests 2,400 exact integer-scaled inverse recurrences over p=2,3,5,7, including 1,200 signed integral perturbations. 3,577 terminal coefficient congruences, 3,294 higher-precision exact surviving digits, 846 Lucas valuation comparisons and 2,400 refined first-terminal congruences agree. 1,149 independent Frobenius integral-letter coefficient controls verify the unit correction; nine compatible full-precision first-row cases verify the additional digit requirement. These controls are arbitrary generic polynomials, not purported actual positive canonical products. No fixed target. Integrating valuation-corridor constraints with exact support geometry or a full reciprocal lift remains open; checkpoint193 and **42 shapes,227 modes,4,282 obligations; D≥23, d_+≥7** remain unchanged.


## 195. Off-grid depth reserve and new forced fraction in the (2,4) edge profile (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `604ec592370317fb975e0c84d36d61c6b37a7f96`.** Inspected 764 active account records over16 pages (19 ordinary project chats, one Work, no supported sends). Checked THEORY.md, both topical indexes, canonical asymptotic §§17.152,165,168, reciprocal §§138,147–148, continuation §§153,155–157,161,166,193–194, [sole generator residual replay](../code/larger-factor-fractional-reserve-replay.cjs), [two-fraction smaller menu](../code/rank-seven-sole-smaller-tetranomial-catalogue.cjs), common target screen and checkpoint193. The original Newton-edge reduction is only mod p at scaled coefficients; the higher terminal strict-slope result §194 concerns the opposite, endpoint-essential case. **Strict edge-lattice precision refinement:** on the sole δ grid use full p^q congruences despite dominated off-grid letters, and p^(2q) for the integral off-grid letter above δ. In the surviving one-fraction (m,n)=(2,4) profile with that unit letter, this forces a new strict opposing coefficient at deficit 2δ which the mod-p edge support misses.

### Grid precision uniform in the scalar depth

Let P have constant1, edge positions positive integer multiples of δ with coefficients p^(-j q) u_j, u_j p-integral, and any other positive positions i not in δZ with depths d_i≤q floor(i/δ). Let H have integral p-adic coefficients and constant1 through jδ in question, and Q=H/P. Put z=p^q and define R(X)=1/(1+Σ u_j X^j), the exact grid inverse. Then
```
z^j Q_(jδ) ≡ R_j mod z.
```
To see this, in the ordered-word expansion any word with off-grid letters consumes total off-grid length T>0. Sum the integer parts floor(i/δ) over those letters. The sum of their strictly positive fractional parts is positive, so ceil(T/δ)≥1+Σ floor(i/δ). At the total integer grid index jδ the other grid letters can therefore use at most j−ceil(T/δ) grid units; integral H length only reduces this. The total depth ≤q(j−1). A word with only grid letters and a positive H index requires that H index also be on the grid, and again loses at least q. The remaining terms are exactly the full signed grid inverse with H_0=1, whose scaled coefficients are R_j. This proves the mod-z congruence even when many off-grid letters collide with each other. It does not apply if an omitted on-grid letter has an arbitrary subedge depth; that letter must be included in the grid polynomial.

Now suppose the only other P letter is an integral unit at ε with δ<ε<2δ (in particular it is off-grid). Any word containing it consumes more than one grid unit, hence loses at least2q. For pure grid words the only H index contributing above that precision is δ. Thus the sharper identity
```
z^j Q_(jδ) ≡ R_j + z H_δ R_(j−1) mod z²
```
holds for j≥1. This uses the full integral coefficient H_δ, not a guessed leading residue; it holds for every q, even when q is arbitrarily large.

### Terminal obstruction and exact extra fractional coefficient

In the sole-generator smaller three-chain one-positive-fraction profile with e=2δ, f=4δ, first fractional omission U=4 and ε the other nonleading unit at mask6, positivity puts δ<ε<2δ. Write
```
P=1+(w/z) Z^δ+ Z^ε+(u/z²) Z^(2δ),
1≤w<z, 1≤u<z², gcd(wu,3)=1, z=3^q.
```
The canonical product prefix has H_δ=1 (§147), and Q_5δ=0 because f=4δ while 5δ<e+f. In the grid inverse (1+wX+uX²)^(-1), direct recurrence gives
```
R_1=−w,  R_2=w²−u,
R_4=w⁴−3w²u+u²,
R_5=−w(w²−u)(w²−3u).
```
First reduce the terminal row modulo z: as w and w²−3u are ternary units, it forces u≡w² mod z. Write u=w²+z v with v integral. The second precision terminal equation is R_5+z R_4≡0 mod z². Substituting and dividing by z yields −2w³v−w⁴≡0 mod z, hence v≡−w/2 mod z (2 invertible). The strict bound 0<u<z² determines the constant numerator uniquely for each w,q:
```
u ≡ w²−z w/2 mod z².
```
At deficit 2δ, the higher-precision grid coefficient is z² Q_(2δ)≡−z(v+w)≡−z w/2 mod z². Since w is a unit, the actual coefficient has **exact depth q**, rather than the maximal edge depth 2q. In the positive canonical almost-unit model it must lie strictly between 0 and1, so its numerator is exactly the least positive residue of −w/2 modulo z.

This is a new mandatory opposing fractional position at 2δ, absent from the original edge menu [δ,3δ,4δ], and distinct from the unit-shifted mandatory deficit ε+δ of §161 (strictly between2δ and3δ). It gives one additional strict fractional reserve in that specific one-fraction profile and can be appended as a mandatory geometric equality, without asserting it is a mod-p edge letter. For q=1, w=1 or2, the unique u values are4 and1 respectively, and Q_(2δ)=w/3. The derivation holds for all q and does not reduce q to a finite tested range.

In the two-positive-fraction sole-smaller off-edge profile with δ<η<2δ and extra depth l≤q, the first mod-z terminal argument still forces u≡w² mod z, so Q_(2δ) has depth at most q, but the second precision can receive extra fractional-word contributions. **Do not impose** the one-fraction strict target or the stronger numerator congruence in that case without a separate derivation. This distinguishes subunit from unit extra letters explicitly.

### Exact controls and next transfer

[Higher grid precision replay](../code/rank-seven-edge-grid-high-precision-replay.cjs) checks15,070 generic scaled-grid congruences over 2,000 random odd-prime profiles with arbitrary dominated off-grid coefficients, then2,845 second-precision grid rows among569 one-fraction terminal numerator candidates. All84 residue-compatible cases exhibit the exact new depth-q coefficient; the80 possible w,q pairs at q≤4 each force its unique positive numerator u. Further4,500 first-precision rows on900 two-fraction profiles verify the weaker reserve. The proof itself has no bound on q. These exact local recurrences and congruence-compatible examples do not certify entire positive almost-unit products.

Checkpoint193 contains17 first sole-edge witnesses at (m,n)=(2,4), U=4. They must be replayed with the **additional strict 2δ target** and loss reserve, while all other sole/strict/two-fraction alternatives remain available. The new theorem is not yet integrated; the global frontier remains **42 shapes,227 modes,4,282 obligations; D≥23, d_+≥7**. General normalized reciprocal theory only.


## 196. Integrated extra grid fraction and six further first-fractional closures (2 January 2027 UTC)

**Bounds synthesis and pre-commit same-idea/proof-overlap audit at `708dcba51833a87c45e51214d2bfe82bf675fe45`.** Checked THEORY.md, both topical indexes, fixed-defect and ternary-digit/growth maps, weighted normal-form scope, §§153,155,157,161,166,193–195, three complete residual manifests, common first-fractional screen, prior wrapper and checkpoint193. §195 proves the scalar congruence and new strict depth-q position; this is the **strict exact support-state transfer** of that proof (not a duplicate residue catalogue). The added target is off the Newton-edge support in valuation, not an extra residual field digit. The two-positive-fraction sole-smaller case is specifically not covered.

### Scope and exact Hall target

In a three-positive chain the forward coefficient support has exactly four distinct positions, so a one-positive-fraction sole-generator candidate with first fractional omission U=4 and at least two raw unit coefficients has three nonconstant reverse labels δ,ε,e with δ<ε<e, ε an integral unit, and e the strict constant. The profile m=2,n=4 imposes e=2δ,f=4δ. All hypotheses of §195 hold at p=3; the new strictly fractional Q label 2δ is distinct from the three residual support positions δ,3δ,4δ and the prior mixed-unit target ε+δ. Append this as a necessary raw opposing omission target and increase the strict coefficient loss reserve by one. The ordinary exact mandatory-target completion, Hall matching, unit exclusions and support cap handle it together with the original targets, requiring a compatible target on a genuine positive-weight quotient. We do not fix its unknown residual edge digit to a nonzero value. The saved first-witness record preserves the old residual list and separately marks the extra fractional target.

No other sole profile, U=6 orientation, two-fraction sole branch, or shared essential slope profile is excluded by this argument. The exact three-catalogue exclusion from §193 remains in use unchanged. No inference from an individual partial-quotient mismatch to a complete branch is made unless every allowed alternative has been tested.

### Measured complete affected replay

[Integrated extra-grid-fraction wrapper](../code/rank-seven-extra-grid-fraction-replay.cjs) starts from [checkpoint193](../tables/rank-seven-three-chain-checkpoint-193.json), reconsiders all101 remaining fine alternatives and every eligible earlier-pair/degree/edge choice. It adds the 2δ condition in155 relevant (2,4) sole one-fraction profile attempts and retains **zero** such witnesses. Across396 attempted earlier-pair configurations,36,189 target completion calls,1,818 rank-increasing splits and19,339 completion edges, all17 previous sole-edge fine alternatives are removed;84 survive. The other first-witness categories are unchanged:55 shared strict slope,2 shared equal slope,8 one-line dominated middle,19 sole-smaller off-edge. These remain relaxations, not realized scalar factors.

This removes **six additional distinct first-fractional obligations**, leaving43 of the affected chain obligations (two shapes, five modes). The unaffected contribution remains40 shapes,222 modes,4,233 first-fractional obligations. Therefore the current exact recorded frontier is

**42 shapes, 227 modes, 4,276 first-fractional obligations (previously4,282); D≥23, d_+≥7 unchanged.**

Across §§193 and196, 83 of the original167 affected fine alternatives and12 distinct first-fractional obligations have been eliminated. [Checkpoint196](../tables/rank-seven-three-chain-checkpoint-196.json) is now the active continuation source; historical checkpoints and proofs remain intact. Next use the distinct two-fraction off-edge scalar state (do not assume its second precision equals the unit case) and the strict terminal corridors §194 to attack the remaining 84 alternatives. This is a strict actual frontier reduction within the normalized reciprocal support model; no fixed exponent calculation or unrestricted intrinsic complexity claim.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-193.json code/rank-seven-extra-grid-fraction-replay.cjs`.


## 197. Two-fraction off-grid correction and mandatory shifted support disjunction (2 January 2027 UTC)

**Literature synthesis / existing-idea and proof-overlap audit at `03b3372308f9fd079f3538305236cc29ec5e1640`.** Read THEORY.md, integer-complexity/index.md, arithmetic-trees/index.md, consolidation README, reciprocal §147 and continuation §§155–157,161,166,193–196; inspected the sole-smaller catalogue, common first-fractional screen, extra-grid wrapper and §195 exact recurrence. The prior §195 unit-late argument explicitly stops at depth at most q for the second fractional letter. **Strict extension:** retain every competing off-grid word through the first surviving ternary digit, yielding an unconditional disjunction of additional fractional support or two short prefix units in the two-fraction (2,4) profile. Compare Gao, [Absolute Irreducibility of Polynomials via Newton Polytopes](https://www.math.clemson.edu/~sgao/papers/polytope_irr.pdf), J. Algebra 237 (2001), Lemma 2.1 (Ostrowski): the Newton polytope of a product is the Minkowski sum, which is the geometric baseline already used in §155; this finer digit correction is independently derived below, not a published Gao theorem.

### Scalar correction at arbitrary depth

Use ternary reciprocal normalization, with P=1+(w/z)Z^δ+(v/3^l)Z^η+(u/z²)Z^(2δ), z=3^q, q≥l≥1, δ<η<2δ, w,v,u ternary units, and Q=H/P. Assume H_0=H_δ=1 and H coefficients zero or one through 5δ. In the canonical sole-smaller off-edge profile of degrees 2δ and 4δ these hypotheses follow from §§147,166 and domination of the η-letter by floor(η/δ)=1 copy of δ; Q_5δ=0. More generally the following proof only requires that terminal coefficient vanish at the stated congruence precision. No assumption about realizability of the full product is used.

Let R(X)=(1+wX+uX²)^(-1). Splitting the inverse expansion by s copies of the off-grid term gives, modulo z²,
```
z^j Q_(jδ) = R_j + z R_(j−1)
 + Σ_{s≥1,k≥ceil(sη/δ),k≤j}
      (−v)^s 3^(qk−ls) H_(kδ−sη) [X^(j−k)]R^(s+1).
```
Only loss qk−ls<2q can contribute to the displayed precision. Indeed the other letters lie on the δ grid, and multiplication by H must occupy the remaining length kδ−sη. Since η>δ, k≥s+1 and loss≥q. Set H_t=0 for negative indices. Consequently the mod-z terminal equation is exactly the same as §195 and forces u=w²+z a for integral a. Modulo z, R_1=−w, R_2=0, R_3=w³, R_4=−w⁴. For j=5 the only possible remaining pairs (s,k) are (1,2),(2,3),(3,4),(4,5): all others lose at least2q (and s≥5 cannot fit). Their inverse-power coefficients modulo z are respectively 2w³, 3w², −4w, 1. Define b_s=H_((s+1)δ−sη) for 1≤s≤4; each is zero or one (including H_0=1).

With C the sum of the s=2,3,4 terms at j=5, the terminal equation is
```
0 ≡ −2z w³(a + v 3^(q−l)b_1 + w/2) + C mod z².
z² Q_(2δ) ≡ −z(a+w+v 3^(q−l)b_1) mod z²
          ≡ −z w/2 − C/(2w³) mod z².
```
Here division by 2w³ is modular division by a ternary unit. The s=2 term is divisible by 3z because of its factor 3w². The s=3 and4 terms are divisible by 3z whenever l<q. If l=q they reduce after division by z to 4w v³ b_3 and v⁴ b_4 respectively. Thus
```
z Q_(2δ) ≡ w                       mod 3  if l<q,
z Q_(2δ) ≡ w+v b_3+w b_4            mod 3  if l=q.
```
The quantity on the left is 3-integral. If l<q or 3η>4δ, the residue is nonzero (in the latter case b_3=b_4=0), and Q_(2δ) has exact depth q. In particular the second fraction's equal-depth cancellation cannot be assumed for all off-edge positions. Generally a zero residue requires l=q, b_3=1, η≤4δ/3, and v≡−w mod3 if b_4=0 or v≡w mod3 if b_4=1.

### Mandatory extra fractional position, even after the grid cancellation

For every index x<δ, Q_x=H_x because P has no positive exponent below δ. In the zero-residue case with η<4δ/3 put h=4δ−3η∈(0,δ). Then Q_h=b_3=1. At t=δ+h=5δ−3η∈(δ,2δ), the direct coefficient identity is
```
z Q_t = z H_t − w − v b_4.
```
The last two numerators have nonzero sum modulo3: if b_4=0 this is w; if b_4=1 then v≡w and 2w is nonzero. Therefore t is an additional **exact depth-q** fractional position distinct from all mandatory residual edge positions δ,3δ,4δ. It is not permissible to drop the extra support merely because Q_(2δ) loses its depth-q digit.

The only remaining equality case is η=4δ/3. Put h=δ/3, so v≡−w mod3. If Q_h=H_h=0, Q_η has depth q by the direct row at η. Otherwise Q_h=1. The row at 5δ/3 gives z Q_(5δ/3)≡−w H_(2h)−v mod3, so if Q_(2h)=0 it too has depth q. If both rows can cancel at that depth, Q_h=Q_(2h)=1. Hence every profile admits at least one of the following necessary alternatives:
- exact depth-q extra fraction at 2δ;
- δ<η<4δ/3, prefix unit at 4δ−3η and exact depth-q extra fraction at 5δ−3η;
- η=4δ/3 and additional exact depth-q fraction at η or 5δ/3;
- η=4δ/3 and two distinct collected unit prefix positions δ/3 and 2δ/3.

In the last alternative there is no extra strict-fraction loss implied by this argument, only two required collected (not necessarily raw) units. The alternatives need not be mutually exclusive. All are linear exact equality/positive inequalities over supplied exponent geometry; multiply by3 before testing rational positions. Future replay must consider every alternative and not transfer the one-fraction loss to the two-unit case. No claim for the separate middle-essential depth l>q branch.

### Exact controls and integration boundary

[Two-fraction precision replay](../code/rank-seven-two-fraction-grid-correction-replay.cjs) compares the sparse expansion against the independent integer-scaled inverse recurrence of §195 on 18,691 generic exact inputs (q=1..5, δ=2..30, all intermediate integer η, mixed random binary H). All 93,455 grid rows agree through z². For all 7,160 terminal-congruence compatible trials the first surviving digit agrees; 6,867 force the grid fraction and 293 enter the exceptional case. All 257 positive-prefix exceptions force the shifted fraction; among36 boundary exceptions,18 force the η fraction,8 the 5δ/3 fraction, and10 the two-prefix-unit requirement. These are congruence-compatible local controls, not complete positive factorizations. The proof is uniform in q. Exact atlas integration pending: checkpoint196 remains active, **42 shapes,227 modes,4,276 first-fractional obligations; D≥23,d_+≥7 unchanged**. Theory building only, no fixed exponent.


## 198. Integrated two-fraction support disjunction and six additional first-fractional closures (2 January 2027 UTC)

**Literal-one synthesis / existing-idea and proof-overlap audit at `48748744af1bb18851f7aecffaa6b2035778ab22`.** Checked THEORY.md, integer-complexity/index.md, arithmetic-trees/index.md, reciprocal §§147–148, continuation §§155,161,166,193–197, checkpoint196, the §197 correction replay, all three residual manifests and the common first-fractional screen. §197 gives a complete necessary scalar disjunction; this is the **strict support-state transfer**, not another copy of its coefficient proof. Only the two-positive-fraction off-edge sole-smaller m=2,n=4,j=0 case is strengthened; no assumption about the separate middle-essential family.

### Exact transfer of all five alternatives

Let δ be the omission of A mask4, η that of mask6, with degree e=2δ, f=4δ. The three previously mandatory opposing fractional deficits are δ,3δ,4δ. For the first alternative append 2δ and increase the mandatory loss by one. For the shifted alternative enumerate **all nonempty proper opposing upper sets O** with weight 4δ−3η, designate its actual collected position as a unit (it is strictly between0 andδ), and append the distinct strict deficit 5δ−3η. Its positivity and strict inequality follow from the actual positive O weight and η>δ; this does not presume a raw unit at O.

For η=4δ/3, branch separately on the extra fraction at 4δ/3 and 5δ/3, scaling the entire mandatory B target system by3. The final case enumerates all ordered distinct nonempty proper opposing upper sets with weights δ/3 and 2δ/3, requiring both actual collected positions to be units; **no extra strict loss** is asserted in this last branch. Each explicitly designated collected prefix is fed to the existing §147 collective-unit closure and deficient-singleton bound, which do not require injective raw fibers. Fraction targets are completed by the existing exact linear equality closure, Hall reserve and loss bounds. Unresolved possibilities are conservatively retained, and the old optional screen paths are unchanged. Other profiles, earlier-pair choices, and alternatives are all reconsidered.

### Complete affected checkpoint replay

[Replay wrapper](../code/rank-seven-two-fraction-grid-support-replay.cjs) uses [checkpoint196](../tables/rank-seven-three-chain-checkpoint-196.json) with the augmented common screen. It tests all84 fine alternatives (385 actual earlier-pair visits,39,682 completion calls,1,579 splits and15,650 completion edges). For the19 relevant two-fraction grid profile attempts the five alternatives respectively require19,407,18,18 and8,316 screens. Only one shifted-fraction relaxation witness survives; all other alternatives return zero compatible witnesses. No field dual was called. Eighteen fine alternatives are eliminated, leaving66:55 shared strict,2 shared equal,8 one-line dominated middle, and one shifted sole-smaller.

The single remaining sole-smaller first witness is the chain shape `((()))+(()())()()`, root masks R=S=1, leaf=null, U=4,V=25, with strict and subtree masks also (4,25) and no secondary collisions. Its extra strict deficit 5δ−3η is represented by B mask12 in the recorded completion row; the actual scalar realization is not certified. It remains a candidate for the sign-dependent prefix constraints of §197.

Six distinct affected first-fractional obligations close (43→37). The other40 shapes,222 modes and4,233 obligations are unchanged. Therefore **42 shapes,227 modes,4,270 first-fractional obligations; D≥23,d_+≥7 unchanged.** From checkpoint193, 35 fine alternatives and12 distinct obligations have been removed. [Checkpoint198](../tables/rank-seven-three-chain-checkpoint-198.json) is now active. No fixed target or unrestricted intrinsic complexity claim.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-196.json code/rank-seven-two-fraction-grid-support-replay.cjs`.


## 199. Two-letter prefix transition and shifted fractional run reserve (2 January 2027 UTC)

**Swarm / same-idea and proof-overlap audit at `1417618fa1efee957bce6b776a971788bfe27cdb`.** Checked all764 active records over16 pages:19 ordinary project chats and one Work, zero supported sends. Read THEORY.md, both topical indexes, §147 unit-prefix closure, continuation §§161,195–198, exact grid correction and the active support-state checkpoint. §161's one integral letter shift is different; §197 gives the first shifted fraction in the two-fraction case, §198 geometrically transfers it. **Strict extension:** the entire same-depth two-letter prefix transition below twice the first fraction is a binary boundary operator; if a second shifted fraction is not present it forces a run of collected prefix units. This is an exact direct coefficient identity, not a new Newton polygon factorization claim.

### General prefix transition theorem

Let p be any odd prime, z=p^q, 0<δ<η<2δ, w,v p-units, and P=1+(w/z)Z^δ+(v/z)Z^η+terms of exponent at least 2δ. Assume H integral with binary coefficients through all indices under discussion and Q=H/P. Put g=η−δ and b(x)=H_x=Q_x for 0≤x<δ, b(x)=0 for x<0. For every δ≤t<2δ, the only nonconstant P letters contributing are δ,η and the residual Q indices are below δ. Thus
```
z Q_t = z H_t − w b(t−δ) − v b(t−η).
```
If the right side is nonzero modulo p, Q_t has exact depth q. This criterion is an XOR of the two binary prefix entries when w+v=0 in F_p; otherwise it is their OR. Consequently an occupied prefix x with x+g<δ and no exact depth-q coefficient at t=δ+x+g can only propagate to a second occupied prefix x+g with v≡−w modulo p. This is independent of p-adic depth and of any coefficients at exponents≥2δ.

On each arithmetic progression of prefix positions spaced g, the leading fractional support below 2δ is therefore the discrete boundary of runs of occupied positions in the opposite-sign case, and the union with its one-step translate in the other case, clipped to δ≤t<2δ. At equal-depth opposite digits no assertion of full rational cancellation is made: vanishing of the first digit may still leave a smaller positive depth. The formula works for supplied sparse normalized reciprocal arrays, without needing literal-one optimality. Interpreted in arithmetic support geometry, every nonzero boundary position consumes a distinct strict coefficient and every propagated unit requires a collected position; no raw-unit conclusion follows from the latter.

### Additional reserve in the surviving shifted sole-smaller case

Apply §197 when the 2δ row loses its depth-q digit and η<4δ/3. Then q=l, g∈(0,δ/3), Q_(δ−3g)=1, and t0=2δ−3g=5δ−3η has depth q. Put
```
t1=2δ−2g=4δ−2η,    t2=2δ−g=3δ−η.
```
Both lie strictly between t0 and 2δ, so are distinct from the retained strict targets δ,t0,3δ,4δ. The general transition theorem at t1 forces either an extra strict fraction at t1 or the unit Q_(δ−2g)=1 with complementary digits. In the latter case t2 forces either an extra strict fraction at t2 or the unit Q_(δ−g)=1. Therefore the surviving shifted case admits the stronger necessary disjunction:

* additional depth-q fraction at t1;
* additionally a collected prefix unit at δ−2g and depth-q fraction at t2;
* three distinct collected unit prefixes δ−3g, δ−2g, δ−g (no further strict fraction claimed in this branch).

The first two consume an additional opposing strict loss, the third consumes two additional collected prefix positions. If the §197 coefficient b4 is one, its sign condition gives v≡w mod3, so the first alternative is compulsory. These hypotheses and alternative targets do not transfer to any distinct middle-essential or strict-endpoint case. Every relation is homogeneous linear in δ,η and actual B omissions. The next exact replay may focus on the single remaining shifted first witness of §198, preserving every alternative and all other existing witnesses.

### Exact controls and frontier

[Prefix run replay](../code/rank-seven-prefix-unit-run-replay.cjs) checks 28,981 direct rows over1,800 generic odd-prime exact recurrences, including8,749 XOR and20,232 OR rows and1,215 explicit unit propagation tests. In7,200 ternary local terminal-congruence-compatible shifted examples (δ=4..48, q=1..5), every first shifted fraction has exact depth q; 5,107 force t1,1,049 force t2 after propagation,1,044 force all three prefix units. All2,882 positive b4 cases force t1. These are local congruence controls, not a certification of complete positive products. Atlas integration is not yet performed: checkpoint198 active, **42 shapes,227 modes,4,270 obligations; D≥23,d_+≥7 unchanged**. General theory only.


## 200. Integrated shifted-prefix run reserve and next sole-generator relaxation (2 January 2027 UTC)

**Swarm / same-idea and proof-overlap audit at `adc3c95470f82d2aa36c59fa3dfe060ccabf942c`.** Inspected all764 active records over16 pages (19 ordinary project chats, one Work, zero supported sends). Checked THEORY.md, both indexes, §§147,166,195–199, checkpoint198, the common screen, §199 transition replay and prior wrapper/manifests. **Strict transfer:** add the next two shifted fraction / collected-prefix alternatives of §199 to the last (2,4) shifted first witness, not a duplicate of its scalar proof. The only affected fine alternative had the shifted sole-smaller profile; all65 other fine alternatives have unaltered prior first witnesses and remain as recorded.

For every possible positive opposing prefix omission O at 4δ−3η, first verify the old shifted target 5δ−3η with the §198 screen. If possible, branch into §199's compulsory disjunction: a second fractional label at 4δ−2η, or a second prefix unit at 3δ−2η and a second fraction at 3δ−η, or two additional collected prefix units at 3δ−2η and 2δ−η. Enumerate every distinct nonempty proper opposing upper set for the latter prefix positions. The first two cases add one strict fractional loss; the last case does not. The common target screen now accepts multiple scaled extra targets while historical single-target and earlier profile paths are unchanged. These labels are exact linear forms and the prefix designations use the established collective-unit closure; no raw-unit assumption is introduced.

[Targeted exact wrapper](../code/rank-seven-shifted-prefix-run-support-replay.cjs) from [checkpoint198](../tables/rank-seven-three-chain-checkpoint-198.json) retests the sole affected fine alternative, rechecking every earlier-pair, essential type and scalar profile as needed. Of18 old shifted base attempts only2 survive; all2 second-fraction,34 propagated-fraction and544 three-prefix-unit attempts fail. The other (2,4) branches also fail (one grid, two boundary fractions and306 boundary two-unit attempts). Thus **all surviving (2,4) shifted alternatives have been closed** in this affected branch. However the complete replay finds a different sole-smaller relaxation at (m,n,j)=(2,10,0), mandatory edge [1,3,4,6,7,9,10], with an exact completion row 3δ=B mask4. This is neither a realized scalar factorization nor a new eliminated first-fractional obligation. The earlier (2,4) lemma may not be applied to it by changing n without a new proof.

The targeted replay uses2,836 completion calls,186 splits and1,798 completion edges, no field dual calls. All65 unaffected fine alternatives are byte-identical to the prior saved records, and the single remaining one changes first witness only. [Checkpoint200](../tables/rank-seven-three-chain-checkpoint-200.json) is now active with66 fine alternatives,37 affected first-fractional obligations. Global **42 shapes,227 modes,4,270 obligations; D≥23,d_+≥7 unchanged.** The next task is the distinct larger terminal degree: higher precision on the missing 2,5,8 grid rows for n=10, including all fractional-word competitors. No fixed exponent work.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-198.json code/rank-seven-shifted-prefix-run-support-replay.cjs`.


## 201. Repeated-root (2,10) terminal digit reserve and last recorded sole-smaller closure (2 January 2027 UTC)

**Bounds synthesis / same-idea and proof-overlap audit at `0384acfc79ef13c08ca03fe62ecd1ae7268760bc`.** Checked THEORY.md, both topical indexes, fixed-defect rank shells, canonical digit/growth and weighted normal-form maps, §§166,193–200, full trinomial residual catalogue, §195,197,199 recurrences and checkpoint200. **Strict extension:** repeated-root degree (2,10) must have an additional strict collected coefficient outside its original edge support, with two such coefficients in its exceptional cancellation profiles. This is separate from the (2,4) result and from the distinct irreducible-residual degree (2,10) profile. No fixed exponent or unrestricted intrinsic complexity claim.

### Three missing grid digits at arbitrary denominator depth

Take P=1+(w/z)Z^δ+(v/3^l)Z^η+(u/z²)Z^(2δ), z=3^q, δ<η<2δ, 1≤l≤q, w,v,u ternary units, H binary through11δ, H_0=H_δ=1 and Q=H/P. Assume Q_(11δ)=0 (degree Q=10δ in the sole-smaller profile). Restrict to the **repeated-root residual** u≡w² mod3: the opposing edge indices are 1,3,4,6,7,9,10. The other (2,10) residual with u≡2w² mod3 has edge 1,2,4,5,6,8,9,10 and is not covered.

Write R(X)=(1+wX+uX²)^(-1). As in §195 its scaled grid inverse is valid mod z even with the dominated fractional letter. At u=w² the exact series R^0=(1−wX)/(1−w³X³) has R^0_11=0 identically. The derivative of R_11 wrt u at w² is −[X^9](R^0)^2=−4w^9, a ternary unit. Therefore R_11 is divisible as a polynomial by u−w² and its quotient is a ternary unit at every u≡w² mod3; the terminal mod-z equation forces u=w²+z a with integral a.

For j=3k+2, k=0,1,2,3, use the §197 second-precision inverse expansion. The exact grid term R_j≡−z a(k+1)w^(3k) mod z² by the derivative, and the Hδ term is −z w^(3k+1). Put g=η−δ, b_s=H_(δ−s g), taking b_s=0 at negative index and b_s=1 if that index is zero. Off-grid terms with s letters and consumption h grid units lose qh−ls≥q. To affect the residue after dividing by z modulo3 they must have l=q and h=s+1; all other contributions have at least one more factor of3. For the relevant coefficient, set A=a/w mod3 and θ=v/w mod3 in {1,−1}. The normalized digit D_k=z^(3k+1)Q_((3k+2)δ)/w^(3k+1) modulo3 is
```
D_k = −(k+1)A−1 + Σ_(s=1..3k+1) c_(k,s)(−θ)^s b_s
```
when l=q, with the sum zero when l<q. The c_(k,s) are the coefficients [X^(3k+1−s)]((1−X)/(1−X³))^(s+1) modulo3, explicitly
```
k=0: 1
k=1: 2,0,2,1
k=2: 0,0,0,1,0,2,1
k=3: 1,0,0,1,0,1,0,0,2,1.
```
These finite rows follow by multiplication or the binomial series; their depth proof is uniform in q. Since D_3=0 at the terminal row, eliminate A. For l<q we obtain (D_0,D_1,D_2)=(0,1,2). For l=q:
```
D_0 = −b4−b6−θ b9−b10
D_1 = 1−b4+b6+θ b9+b10+θ b3
D_2 = −1+b4−b6−θ b7.
```
Every nonzero D_k forces an exact fractional coefficient at j=3k+2 with depth (j−1)q, hence strictly below its full edge depth but necessarily occupied. For the shallower extra letter case both 5δ and 8δ are forced.

### Complete all-zero exception and two off-grid fractions

If l=q and all three digits vanish, D_0=0 reduces D_1=0 to 1+b4+θ b3=0 mod3. With θ=1 this forces b3=b4=1; D_2=0 forces b6=b7=0, then D_0=0 forces b9=b10=1. With θ=−1 it forces b3=1,b4=0; D_2=0 forces b6=0,b7=1, then D_0=0 forces b9=b10 (both zero or both one). These are the only three binary profiles of (b3,b4,b6,b7,b9,b10), with b1,b2,b5,b8 irrelevant to the test.

Since b7 or b10 is one, g≤δ/7 and hence the following positions all lie strictly between δ and2δ. At t_s=2δ−s g=(s+2)δ−sη, §199 gives the exact depth-q digit proportional to −(b_s+θ b_(s+1)). In the θ=1 case s=3 and4 necessarily give nonzero residues; in the θ=−1 case s=3 and6 give nonzero residues. Thus if all grid positions 2δ,5δ,8δ lose the asserted depth, two distinct off-grid strict positions are mandatory: (5δ−3η,6δ−4η) in the plus case or (5δ−3η,8δ−6η) in the minus case. All are distinct from the seven original residual positions. In addition the plus case requires positive collected unit prefixes δ−3g,δ−4g,δ−9g and a nonnegative δ−10g prefix; the minus case requires positive δ−3g and nonnegative δ−7g. No raw-unit assertion follows. The disjunction of the three grid fractions and these two off-grid pairs is necessary without any bounded denominator assumption.

[Exact terminal reserve replay](../code/rank-seven-long-grid-terminal-reserve-replay.cjs) checks all128 signed binary patterns (three all-zero cases;29 with one nonzero digit,57 with two and39 with three), 990 generic exact ternary local fixtures, 21,780 higher-precision grid rows and1,980 terminal lift comparisons. All990 terminal-congruence-compatible cases have the predicted three digits;450 shallower-letter cases force both grid fractions. Ninety deliberately constructed exceptional cases across all three binary patterns verify both off-grid strict positions. These are congruence tests, not full positive product realizations.

### Integrated support-state result

[Long-grid support wrapper](../code/rank-seven-long-grid-support-replay.cjs) reconsiders the single remaining sole-smaller first witness of checkpoint200 (65 other fine witnesses unchanged). Only the repeated-root (2,10) profile is strengthened; the separate order-four residual is tested under its original conditions. For the repeated-root profile all three single additional strict-grid target possibilities and both two-extra-off-grid possibilities fail the existing exact equality, Hall and loss screen. No additional prefix completion was needed. The full replay then reconsiders every other allowed scalar profile, including the independently rechecked (2,4) alternatives, all endpoint/middle and one-fraction possibilities. None survives. The single affected fine alternative is therefore eliminated (66→65), and its entire first-fractional obligation closes (37→36). Across3,880 completion calls,285 splits and2,618 edges there is no field dual invocation. The other65 records remain unchanged, with first witnesses55 shared strict,2 shared equal and8 one-line dominated middle. These still are only relaxation witnesses, not uniquely realized scalar types.

[Checkpoint201](../tables/rank-seven-three-chain-checkpoint-201.json) is now active. **42 shapes,227 modes,4,269 first-fractional obligations; D≥23,d_+≥7 unchanged.** All recorded sole-smaller first witnesses in the affected atlas have been eliminated, not a claim that no other branch could use that type. Future replay can first investigate the distinct middle-essential and shared-strict profiles. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-200.json code/rank-seven-long-grid-support-replay.cjs`.


## 202. Unit-shift terminal crossing and sharpened ternary strict-slope corridors (2 January 2027 UTC)

**Literature synthesis / same-idea and proof-overlap audit at `f0b754c62fed09ccb0fc12080e5572afddbd1035`.** Checked THEORY.md, both topical indexes, canonical continuation §§146–148 (earlier packet), §§156–157,161,194,195,197,199–201, common target screen and checkpoint201. All55 current shared-strict first witnesses use U=6 (unit shift ε<δ), J=2, L=1 in52 cases and L=2 in3. The §194 depth corridor only examines terminal shifts jδ; §161 examines a nonterminal mixed-unit coefficient. **Strict extension:** the terminal at the smaller unit shift forces a finite geometric crossing disjunction, and the J=2,L=1 high-depth corridor is reduced to one half-integral band with mandatory extra fractional support. Compare G. Dumas, [Sur quelques cas d'irréductibilité des polynômes à coefficients rationnels](https://www.numdam.org/item/JMPA_1906_6_2__191_0/), J. Math. Pures Appl. 2 (1906), §5 and the subsequent Newton polygon factorization arguments: their slope structure is background for the already-used reciprocal Newton identity, not the following refined terminal-unit digit statement. The derivation here is a separate coefficient argument.

### General terminal unit-crossing theorem

Let P=1+Z^ε+(w/p^q)Z^δ+(u/p^h)Z^e with 0<ε<δ<e, p prime, w,u p-units, q,h positive and hδ>qe. Let H be p-integral, H_0=H_ε=1, and Q=H/P have degree Je, J≥2. Assume p does not divide J. At t=Je+ε, the contribution with exactly J endpoint letters has no δ letter and is
```
(-u/p^h)^J [Z^ε] H(1+Z^ε)^(-(J+1))
= (-u/p^h)^J (-J).
```
Every term using J−k endpoint letters has depth at most (J−k)h+q floor((ke+ε)/δ), k=1,…,J, regardless of the integral word letters or positive H index. Thus if each of these depths is <Jh, the coefficient Q_t has exact depth Jh, impossible beyond its degree. Necessarily
```
there exists k∈[1,J] with kh ≤ q floor((ke+ε)/δ).
```
In particular floor((ke+ε)/δ)>floor(ke/δ) for some k, using strict slope. If e/δ is integral the strict inequalities cannot cross a grid boundary since ε<δ, so **an integral degree ratio e/δ is impossible** in this setting. This gives a geometric restriction independent of the unknown scalar depths, not merely a bound on them.

For J=2 and L=ceil(e/δ)−1, this is the following necessary two-cell linear disjunction, with e<(L+1)δ strict in both:
```
2e < (2L+1)δ  and  2e+ε ≥ (2L+1)δ,
or
2e ≥ (2L+1)δ  and  e+ε ≥ (L+1)δ.
```
Indeed below the half-integer ratio the k=1 crossing implies the k=2 crossing, and above it the k=2 crossing implies the k=1 crossing (with the exact half-integer assigned to the upper cell). At q=1, the very same necessary depth condition gives h≤L+1 since floor((ke+ε)/δ)≤k(L+1); strict slope forces h=L+1. Both the strict exclusion of the integral endpoint and the two crossing cells are valid for every q. They can be imposed in the support-state replay without assigning a sampled numerical slope.

### Ternary J=2,L=1 refinement for q>1

The §194 necessary corridors give either h=q+1 with δ<e<(1+1/q)δ, or 2h=3q+1 with odd q≥3 and 3δ/2≤e<3δ/2+δ/(2q), or e=2δ,h=2q+1. The last is excluded by the unit-crossing theorem.

For the low corridor h=q+1, at t=2e+δ the dominant contribution after scaling by 3^(2h+q) is −3u²w. The same endpoint-count terms with fewer δ letters lose ≥q≥2. With one endpoint, the only potentially competing count is two δ letters; its depth loss is1 but its coefficient carries the factor binom(3,1)=3. This factor survives multiplication by the entire integral correction [Z^(e−δ)]H(1+Z^ε)^(-4), by the exact grouped inverse expansion
```
Σ_{a,b≥0} (−1)^(a+b) binom(a+b,a) (u/p^h)^a(w/p^q)^b
 Z^(a e+bδ) H(1+Z^ε)^(-(a+b+1)).
```
All remaining terms lose at least2 in depth (in particular floor(2e/δ)=2, so the no-endpoint contribution loses2h−2q=2). Hence the normalized coefficient is −3u²w mod9, nonzero, excluding the entire low corridor. This uses the binomial valuation in a *competing* count class rather than forgetting it in a maximal-depth estimate.

Only the half-integral band remains. Let s=2e−3δ, so 0≤s<δ/q. The unit crossing gives ε≥2δ−e, hence s<ε for odd q≥3. At t=2e+δ, the two-endpoint leading term is −3u²w as before. One fewer endpoint loses h−q=(q+1)/2≥2. The no-endpoint class of four δ letters loses exactly1 and has residual integral index s<ε, so its correction is H_s. The exact mod9 equation is
```
3^(2h+q) Q_(2e+δ) ≡ 3(−u²w+w^4 H_s) mod9.
```
Thus for a genuine terminal zero in the binary model, H_s=1 and w≡1 modulo3. If s>0 this is a collected unit Q_s=1 (there is no P letter before ε). At t=δ+s<e, only Pδ Q_s and the integral correction Pε Q_(δ+s−ε) can contribute beyond H_t, since the latter Q index is <δ. Consequently Q_(δ+s) has exact depth q. The new strict fraction at δ+s=2e−2δ is distinct from δ, e, e+δ,2e and the prior δ+ε target, as 0<s<ε and s<e−δ.

For s=0, e=3δ/2, ε≥δ/2. Examine t=2e+ε and r=ε−δ/2∈[0,ε). The class with one endpoint and two δ letters has coefficient −3u w² H_r and nominal depth h+2q. Its actual depth, if H_r=1, is h+2q−1. The two-endpoint contribution has exact depth2h with leading residue −2u² (since H_ε=1); all other classes have smaller depth than2h. If q≥5, the first class when present has strictly greater depth than2h, and when absent the second is nonzero. Therefore q≥5 is impossible at the boundary. For q=3,h=5 the two actual depths tie; the terminal congruence at scale 3^(2h+1) modulo9 is
```
3(−2u²−u w² H_r) ≡0 mod9.
```
It forces H_r=1, u≡1 mod3. If r=0 the support {0,ε,δ,e} is reflected (ε+δ=e), excluded in the canonical nonbinomial regime by §146. Thus r>0, Q_r=1, and Q_(δ+r)=Q_(ε+δ/2) has exact depth q by the same direct row, since r<ε and δ+r<e. This is again a strict target distinct from all existing stripe and mixed-unit targets.

In summary every high-depth q>1 ternary strict J=2,L=1 canonical one-unit case has an extra strict opposing position, either the nonzero half-band slack 2e−2δ, or the boundary q=3 position ε+δ/2. The q=1 branch is separate, with h=2; it must not be assigned the high-depth loss. For L=2 the unit crossing theorem and q=1 depth h=3 still apply; the refined low-band exclusion above depends on L=1 and is not claimed for L=2.

### Exact controls and next transfer

[Unit terminal crossing replay](../code/rank-seven-unit-terminal-crossing-replay.cjs) tests2,200 generic exact recurrences over p=3,5,7; 1,741 positive-gap terminal leading congruences agree, with1,362 forced nonzero unit terminals when p∤J. It checks502 low-corridor noncancellations,190 half-band terminal congruences,79 compatible cases,49 positive-slack strict shifts. Among45 exact half-boundary cases30 exclude q≥5; all15 q=3 tie congruences agree, five residue-compatible cases, four positive-slack strict shifts. The proof is uniform in q, not a search over bounded denominator depth. Controls are local integral-product recurrences, not asserted full positive factorizations.

The next support replay can impose the two linear crossing cells on all U=6 shared-strict J=2 profiles, without excluding q=1. A further scalar q=1 case analysis would distinguish when the additional high-depth reserve becomes compulsory. No updated atlas yet: checkpoint201 remains active, **42 shapes,227 modes,4,269 first-fractional obligations; D≥23,d_+≥7 unchanged.**


## 203. Small-depth unit-terminal exclusion and unconditional strict-branch support reserve (2 January 2027 UTC)

**Literal-one synthesis / same-idea and proof-overlap audit at `f9ff2fea3861fde2ecdaa680c57a390fbe1be358`.** Checked THEORY.md, both indexes, §§146–148,156–157,161,194,202 and active checkpoint201, unit-terminal and common support replay dependencies. §202 leaves q=1 uncategorized and proves the extra fraction when q>1,L=1. **Strict extension:** the terminal unit row also excludes q=1,L=1 entirely, so the extra support disjunction is unconditional in that canonical strict profile. The separate L=2 q=1 and high-depth low-corridor cases yield partial scalar conditions. These are general reciprocal structure results only.

### Exact small-depth digit in the unit terminal

In the setting of §202, p=3,J=2, q=1, h=L+1. At the unit terminal t=2e+ε the largest possible depth is 2h. With a=2 endpoint letters, the scaled digit is −2u². With a=1 endpoint letter, depth 2h is reached only by h δ letters, with binomial factor h+1, sign (−1)^(h+1), and slack s1=e+ε−hδ. With a=0 it is reached only by 2h δ letters, with slack s2=2e+ε−2hδ. Both slacks are <ε, because e<hδ. Thus, taking H_s=0 for s<0 and H_0=1,
```
3^(2h) Q_(2e+ε) ≡ −2u² + (−1)^(h+1)(h+1)u w^h H_s1
                         +w^(2h) H_s2 mod3.
```
When L=1,h=2 the middle coefficient is divisible by3, and the other two are 1+H_s2 in F_3, nonzero for every binary H_s2. This proves **q=1 is impossible in the entire J=2,L=1 canonical unit-shift strict branch**. Combining §202, every genuine such profile must be in the half band with its extra strict deficit in one of two alternatives:
- 3δ<2e and 6e<10δ, e+ε≥2δ; prefix unit at 2e−3δ and an extra depth-q fraction at 2e−2δ;
- 2e=3δ, 2ε>δ; prefix unit at ε−δ/2 and an extra depth-q fraction at ε+δ/2.

The upper bound 6e<10δ follows from q≥3 in §202. The second branch necessarily has q=3,h=5, but the linear support transfer needs only the proven geometry. Both additional strict fractions are distinct from all old obligatory stripes and δ+ε. Neither alternative leaves q=1 untested.

For L=2,h=3 the same terminal equation reduces to 1+uw³ H_s1+H_s2=0 mod3. Thus H_s1=1, e+ε≥3δ, and uw≡−1 if H_s2=0 or uw≡1 if H_s2=1. If s1>0 then Q_s1 is a collected prefix unit, and the direct row δ+s1 forces a strictly fractional coefficient of depth1, by §202's short-slack argument. If s1=0, the prefix is just the reverse constant, no new positive support asserted. This is a q=1 condition only.

### Further L=2 low-corridor restriction

For q>1,L=2, the low corridor of §194 has e=2δ+s, 0<s<δ/q, h=2q+1. The unit crossing forces 2e+ε≥5δ, equivalently s2=2s+ε−δ≥0, and define s1=s+ε−δ. Both are <ε. At t=2e+ε the two-endpoint contribution has exact depth4q+2 and leading residue −2u²≡1. A one-endpoint count with three δ letters (when s1≥0) has depth5q+1, binomial factor4, residual H_s1, hence that exact depth if nonzero; otherwise the entire count class vanishes. A zero-endpoint class with five δ letters has depth5q and residual H_s2, hence exact depth5q if nonzero. Lower count classes have depth below4q+2. If q≥3 these three possible depths are distinct; whichever greatest nonzero contribution occurs cannot cancel. This excludes the entire L=2 low corridor for q≥3. For q=2 the latter two lower depths tie (5q=4q+2), so the first class must be absent and the tie equation gives H_s2=1,w≡1 mod3. No high-q conclusion is transferred to the separate L=2 half-integral corridor.

[Exact small-depth replay](../code/rank-seven-unit-terminal-small-depth-replay.cjs) checks1,570 L=1,q=1 terminal rows (all nonzero);1,570 L=2,q=1 rows,224 residue-compatible and167 positive-prefix strict shifts. It also checks719 L=2 low-corridor q≥3 noncancellations and823 q=2 rows (226 compatible leading cancellations). These local exact controls do not claim full positive canonical factorizations.

### Exact support transfer

[Exact crossing and strict-unit support wrapper](../code/rank-seven-unit-terminal-crossing-support-replay.cjs) starts from [checkpoint201](../tables/rank-seven-three-chain-checkpoint-201.json), reconsiders all55 recorded shared-strict J=2,U=6 fine alternatives, and preserves the ten other prior witnesses verbatim. For every eligible shared strict J=2,L=1 profile, branch over the two unconditional alternatives above. For the open half band impose its linear constraints, append the strict target 2e−2δ, enumerate every proper nonempty opposing omission realizing the positive prefix 2e−3δ, and designate that collected position as unit. At the exact half ratio impose 2e=3δ, 2ε>δ, multiply all target comparisons by2, append ε+δ/2 and enumerate every omission realizing ε−δ/2. The previous stripe and mixed-unit support targets are retained; the strict loss reserve increases by one in both cases, with no raw-unit assumption. The common screen accepts general signed multi-term inequality rows and scales the prior stripe system before appending the new one. L=2,J=2 receives just §202's two necessary crossing cells and the strict exclusion of integral ratio (no high-depth loss forced by this replay).

All competing profiles and earlier-pair choices are reconsidered where required; no J>2 or equal-slope profile receives this new restriction. Across364 earlier-pair visits,25,890 completion calls,775 splits and10,301 edges, there are307 open-band and302 exact-half L=1 preliminary tests,193 prefix completions and only five open-band witnesses. No exact-half alternative survives its precheck. There are302 lower-cell and301 upper-cell L=2 tests with just one lower-cell witness. Thus 42 of55 retested fine alternatives close; the remaining13 have first witnesses five J=2,L=1, one J=2,L=2, three J=5,L=1, three J=5,L=2 and one equal-slope (E,D,F)=(3,2,13). The ten preserved alternatives consist of two equal-slope (3,2,5) and eight one-line dominated middle. As always these are first relaxation witnesses, not exhaustive unique scalar types.

Thirteen distinct affected first-fractional obligations close (36→23). The affected fine count falls65→23. With40 unaffected shapes,222 modes and4,233 obligations unchanged, the exact current global frontier is **42 shapes,227 modes,4,256 first-fractional obligations; D≥23,d_+≥7 unchanged.** [Checkpoint203](../tables/rank-seven-three-chain-checkpoint-203.json) is now active. In particular the next separate terminal work must address J=5 as well as the small remaining J=2 bands; the J=2 small-depth cancellation proof cannot be applied to J=5 without recalculating the binomial contributions.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-201.json code/rank-seven-unit-terminal-crossing-support-replay.cjs`.


## 204. Binomial-weighted strict terminal corridors and J=5 prefix disjunction (2 January 2027 UTC)

**Swarm / pre-commit same-idea audit at `24c77761c4a80cb3089f0a8833cb599b85689aa4`.** Checked all764 active records over16 pages:19 ordinary project chats and one Work, no supported sends. Read THEORY.md, both topical indexes, §§194,202–203, current checkpoint203 and their exact recurrence dependencies. The unweighted gap of §194 and the single low-lane binomial refinement of §202 are prior. **Strict extension:** incorporate the valuation of every competing multinomial count and apply the resulting uniform corridor theorem to J=5, plus the exact small-depth unit terminal prefix reserve. This is general structural arithmetic support theory, not a fixed exponent calculation.

### Binomial-weighted competitor gap

For the strict reciprocal model P=P0+(w/p^q)Z^δ+(u/p^h)Z^e, hδ>qe, deg Q=Je and integral P0,H, the terminal coefficient at Je+jδ, 1≤j<e/δ, has top normalized term B_j=(−1)^(J+j) binom(J+j,J)u^J w^j. The same grouped inverse expansion as §202 yields a sharper guaranteed congruence modulo p^g where
```
g=min(q, min_{1≤k≤J, 0≤b≤j+floor(ke/δ)}
  [kh+q(j−b)+v_p(binom(J−k+b,J−k))]).
```
Indeed a contribution with J−k endpoint letters and b δ letters includes that binomial factor independently of the integral correction H P0^(-(J−k+b+1)). Its depth loss is at least kh+q(j−b) plus the valuation of the binomial. Terms with J endpoints and fewer δ letters lose ≥q. The formula includes all feasible counts and no cancellation assumption; a zero terminal coefficient therefore requires g≤v_p(binom(J+j,J)). It strengthens §194's gap by a nonnegative valuation, and when q exceeds the maximum allowed valuation only the largest b can satisfy the condition in a competing count class.

For p=3,J=5,L=1,2 both terminal valuations (at j=1 and j=2 when present) are one. If q>1, for each j there must be some k with n=floor(ke/δ), kh−qn=1, and binom(5−k+n+j,5−k) nonzero modulo3. This places e/δ in [n/k,h/q), with gcd(k,n)=1. For q≥5 at most one k∈[1,5] solves kh≡1 mod q, so that same k must work for all j. Excluding integral e/δ by §202, the complete eligible corridor pairs (k,n) for q≥5 are:
```
L=1: (2,3),(3,5),(4,5),(5,6),(5,7),(5,8),(5,9)
L=2: (1,2),(4,11),(5,11),(5,12),(5,13),(5,14).
```
These are necessary, not sufficient. For q=2,3,4, h is in [qL+1,q(L+1)] by the unit-crossing inequality of §202. Enumerating possible k for each j gives the finite small-depth bands e/δ∈[lower,h/q), also strictly greater than L:
```
L=1: (q,h,lower)=(2,3,7/5),(3,4,5/4),(3,5,3/2),
                 (4,5,6/5),(4,7,5/3).
L=2: (2,5,2),(3,7,2),(3,8,13/5),(4,9,2).
```
For each j take the minimum lower ratio among compatible k; the maximum of these minima is necessary for simultaneous terminal cancellation. Since all compatible n/k=h/q−1/(kq), the listed thresholds follow by finite modular arithmetic. The geometric unit-crossing condition at Je+ε from §202 remains independently necessary.

### Small-depth J=5 unit terminal

For q=1, h=L+1 using §202. Put d0=hδ−e>0, and b_k=H_(ε−k d0), zero on negative indices, H_0=1. At t=Je+ε, scaled by 3^(Jh) and divided by (−u)^J, the only top-depth competitors have J−k endpoints and kh δ letters. Their coefficients are the signed binomials (−1)^(k(h−1))binom(J+k(h−1),J−k)(w^h/u)^k b_k modulo3. The leading k=0 contribution is −J≡1. With θ=w^h/u mod3:
```
L=1,h=2: 0=1−b2−θ b3−θ b5.
L=2,h=3: 0=1−θ b1+θ b3+b4+θ b5.
```
The binomial coefficients for k=1,…,5 are respectively (0,2,2,0,2) and (2,0,1,1,1). Thus any true terminal cancellation requires at least one occupied nonnegative prefix s_k=ε−k(hδ−e), with k in {2,3,5} for L=1 or in {1,3,4,5} for L=2. If s_k=0, this gives the exact linear equality ε=k(hδ−e). Otherwise 0<s_k<ε and Q_s_k=1. In L=1, k≥2 implies s_k<2e−3δ<e−δ; in L=2, s_k<ε<δ<e−δ. Therefore the direct coefficient at δ+s_k<e has exact depth1: the δ-letter contributes w/3 times a unit and the ε-letter's remaining index is below δ and integral. This adds a strict opposing target distinct from δ and the usual stripe and δ+ε targets. The q=1 J=5 support can therefore be transferred by a finite disjunction of prefix equalities (with extra strict fraction when positive) or zero-prefix equality; no such extra loss is assigned to the high-depth corridor without a separate proof.

### Exact controls and status

[Weighted competitor replay](../code/rank-seven-binomial-weighted-terminal-replay.cjs) verifies3,435 terminal congruences on1,700 generic exact integer-scaled inverse recurrences, including631 precision improvements over the unweighted gap and3,078 forced valuations. It checks2,598 J=5 small-depth terminal rows,352 compatible leading cancellations,294 positive-prefix fractional shifts and111 zero-prefix alternatives (several may occur in one trial). Direct enumeration of the finite binomial table gives23 nonzero candidate rows before gcd and simultaneous-coverage restrictions. These are local arithmetic tests, not existence of a full canonical factorization. At checkpoint203, six current J=5 first witnesses remain (three per L); no geometry transfer performed yet. Global **42 shapes,227 modes,4,256 obligations; D≥23,d_+≥7 unchanged.**


## 205. Pure-grid terminal obstruction and removal of the open strict half-band (2 January 2027 UTC)

**Bounds synthesis / same-idea and proof-overlap audit at `5f7f4d303441bb98a369bf2504d8fa8b02908d13`.** Checked THEORY.md, both topical indexes, consolidation README, continuation §§146–148,156–157,194,202–204 and checkpoint203; exact depth-corridor, unit-terminal, binomial-weighted and common support replay dependencies. §194/204 address positions (Je+j\delta); §202/203 address (Je+\epsilon). **Strict extension:** use the first pure lower-grid multiple beyond the cofactor degree, where the unit-coefficient pure-grid word itself is dominant. No depth or integral-unit prefix extrapolation is needed.

### General arbitrary-prime terminal grid digit

In the strict two-fraction endpoint setting of §202, let (m=\lfloor Je/\delta\rfloor+1), (T=m\delta>Je). The numerator H is p-integral with constant1; permit even additional p-integral letters of positive degree in P0, provided P0 has constant1. Since (T\le Je+\delta<(J+1)e), at most J upper-endpoint letters occur. The pure count a=0,b=m contributes ((-w)^m/p^{mq}) exactly. Other pure-lower counts lose at least q powers of p. For each count a≥1 and b≥0 with ae+bδ≤T, the grouped contribution is

`(-1)^(a+b) binom(a+b,a) (u/p^h)^a (w/p^q)^b [Z^(T−ae−bδ)] H P0^(−a−b−1)`.

Its valuation is at least (-ah-bq+v_p\binom{a+b}{a}). Hence define the exact integer lower gap

`G=min(q, min_{1≤a≤J, 0≤b≤m−ceil(ae/δ)} [q(m−b)−ah+v_p binom(a+b,a)])`.

If G>0 then (p^{mq}Q_T\equiv(-w)^m\pmod {p^G}), in particular (Q_T\ne0). A degree-Je quotient necessarily has G≤0. A simpler sufficient obstruction is (ah<q\lceil ae/\delta\rceil) for every 1≤a≤J, which makes every competing count lose depth even before binomial weighting. The binomial-weighted test is strictly sharper. Both conditions are uniform in depths and do not rely on a finite coefficient enumeration.

### Complete open half-band exclusion for ternary J=2,L=1

Sections202–203 already exclude q=1 and the low/integral slope corridors. In their remaining open half band (3\delta<2e<(3+1/q)\delta), (2h=3q+1), odd q≥3, the first pure-grid terminal is T=4δ. The a=1 competitor can have at most two δ letters, so its nominal depth is at most h+2q=(7q+1)/2<4q. The a=2 competitor can have **no** δ letters, because 2e+δ>4δ; its nominal depth is 2h=3q+1<4q. Thus the sole depth-4q term is the pure-grid fourth power with constant correction H0=1. Its residue is (w^4=1\bmod3), so Q_(4δ) cannot vanish. **Every open half-band profile is impossible.** Only the exact boundary 2e=3δ survives this argument, where two endpoints and one δ letter reach the terminal and the extra binomial factor 3 makes cancellation possible. There §202's q=3,h=5, prefix at ε−δ/2, strict target ε+δ/2 remain mandatory, as does ε>δ/2 by §146. Do not exclude that boundary based on the open inequality.

[Pure-grid terminal replay](../code/rank-seven-pure-grid-terminal-replay.cjs) checks 2,200 arbitrary-prime local recurrences;84 forced nonzero terminal digits, including two cases where nominal depth exceeds mq but a binomial coefficient restores the congruence. 2,463 open ternary half-band rows all have nonzero grid-terminal digit;640 exact-boundary controls are distinguished and not eliminated. This is a uniform proof with finite local recurrence controls, not a numerical witness search.

### Support geometry transfer

[New wrapper](../code/rank-seven-pure-grid-terminal-support-replay.cjs) reconsiders the five recorded open-band J=2,L=1 first witnesses from checkpoint203. The strict profile's open alternative is removed, exact-half alternative and all other profile/earlier pair choices are still tested. Eighteen untouched fine alternatives are retained byte-identically. 1,328 completion calls,63 splits and838 edges; all five candidates reconsidered, four fine and four distinct first-fractional obligations close. A new exact-half J=2,L=1 first witness replaces one eliminated open profile; it is not the old open witness. The affected sector now has one shape, four modes and19 fine/first-fractional obligations; one shape and one mode disappear. The unchanged other sector contributes40 shapes,222 modes and4,233 obligations. **Current global frontier: 41 shapes,226 modes,4,252 first-fractional obligations; D≥23,d₊≥7 unchanged.** [Checkpoint205](../tables/rank-seven-three-chain-checkpoint-205.json) is active. This narrows a structural rank-equality atlas, not a fixed exponent computation.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-203.json code/rank-seven-pure-grid-terminal-support-replay.cjs`.


## 206. Pure-grid rational-wall rigidity and complete high-depth J=5 exclusion (2 January 2027 UTC)

**Literature synthesis / same-idea audit at `68e7ee212b82cc5d2dce55da66d6cc65a7ab23e1`.** Checked THEORY.md, both topical indexes, consolidation README, §§194,202–205, checkpoint205, the binomial-weighted terminal and pure-grid recurrence dependencies. §204 gives necessary half-open rational corridors, while §205 proves the next pure-grid obstruction. **Strict extension:** combine them to turn narrow high-depth corridors into exact rational rays and exclude every q≥5 ternary J=5,L=1,2 case by a finite table independent of q. For comparison, H. W. Lenstra Jr., [Finding small degree factors of lacunary polynomials](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1999a/art.pdf), theorem in §1 and Proposition3.2, bounds and algorithmically finds low-degree irreducible factors of a supplied sparse polynomial by its binary input and degree cap. This does not give a uniform constraint on unknown real/symbolic endpoint degree ratios or on the p-adic terminal of an inverse cofactor; the following is a separate necessary geometry theorem. The rational-wall reduction could enable ordinary sparse-factor methods after a discrete degree parametrization, but does not claim a factorization in the original unrestricted arithmetic model.

### Uniform rational-wall theorem

Use P=P0+(w/p^q) Z^δ+(u/p^h) Z^e with positive exponents δ<e, positive integer depths q,h, P0 integral of constant1, H of constant1 and deg(H/P)=Je. In the canonical product H is p-integral strictly below (J+1)e, with its sole top fractional coefficient of depth (J+1)h by §157. For the initial pure-grid terminal T<(J+1)e only the integral prefix is needed. Suppose a previous terminal restriction gives integers k,n with 1≤k≤J, kh−qn=1, and n/k≤r=e/δ<h/q=n/k+1/(kq). In particular gcd(k,n)=1. If q>J and r>n/k, for every a=1,…,J:
- if k divides a, ceil(ar)≥an/k+1>ah/q;
- otherwise ceil(ar)−an/k≥1/k>a/(kq), so again ceil(ar)>ah/q.

The sufficient pure-grid criterion of §205 now excludes the entire open corridor. Hence **q>J forces r=n/k exactly**, independently of the integral letters or H's other coefficients.

At such an exact ray, consider any grid terminal T=mδ>Je, with A=floor(mk/n) the maximum endpoint count (possibly >J). When q≥A, a nonmultiple a of k has ceil(ar)−an/k≥1/k≥a/(kq), so its nominal depth cannot exceed mq. For a=i k the highest feasible lower count is b=m−i n, with exact slack zero. Its effective depth is
```
mq + i − v_p(binom(ik+m−in,ik)).
```
Every smaller b in that endpoint class loses at least q of nominal depth, hence cannot exceed mq (since i≤A≤q). Pure lower counts also have maximum mq. **Canonical full-product correction (verified §207):** when T≥(J+1)e the fractional term of H at (J+1)e must also enter. Its inverse word with a' endpoints is treated as effective a=J+1+a', with total nominal depth ah+bq. If all feasible effective a≥J+1 are nonmultiples of k, these top-product contributions have depth≤mq by the same inequality, without assuming a binomial factor. The exact rays used in the table below have this property: A≤7, k=4 with A≤6 or k=5 with A≤7 whenever T≥6e, so no effective a≥6 is divisible by k. For T<6e the correction vanishes identically. Therefore if the highest **positive** excess among multiples i is attained by exactly one i, that count contributes the unique leading valuation and Q_T cannot vanish. This second test is valid even when T permits more than J endpoint letters, since the proof uses A rather than J. It avoids extrapolating the maximum endpoint count beyond the first terminal.

### Ternary J=5, L=1,2: all q≥6 excluded

For q>5, §204's list of (k,n) is complete; every open interior is excluded by the rational-wall theorem. The k=1,n=2 exact boundary is integral r=2, excluded by §202's unit-shift crossing (the canonical one-unit letter is essential there). The other exact rays have the following pure-grid terminal m; the unique effective positive excess is 1 in every row:

| L | k | n | m | leading endpoint count a | b |
|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 3 | 8 | 4 | 2 |
| 1 | 3 | 5 | 9 | 3 | 4 |
| 1 | 4 | 5 | 8 | 4 | 3 |
| 1 | 5 | 6,7,8,9 | n+3 | 5 | 3 |
| 2 | 4 | 11 | 14 | 4 | 3 |
| 2 | 5 | 11,12,13,14 | n+3 | 5 | 3 |

For k=2,n=3, a=2 has b=5 and binomial21 of valuation1, whereas a=4,b=2 has binomial15 of valuation1, hence excess2−1=1. For k=3 the leading binomial35 is a unit; for k=4 the leading binomial35 is a unit; for k=5 it is56, also a unit. All these m satisfy m>5n/k. The count cap A≤q holds automatically for q≥8 (A≤7); for q=6,7 check the congruence kh−qn=1: the k=5 row can only have n≡4 mod5 at q6 (n9,14; A≤6) or n≡2 mod5 at q7 (n7,12; A≤7). The k=4,n5 row has A=6, and every other non-k5 row A≤5. This proves a uniform contradiction for every remaining q≥6, not just the q values sampled in a replay.

### Borderline q=5 also excluded

At q=5, integrality of h=(5n+1)/k leaves only (k,n,h)=(1,2,11),(2,3,8),(4,11,14). The exact k=1 ray is integral and excluded by §202; the exact k=2 and k=4 rays use the same table above with A≤5. For the open ratio n/k<r<h/5, the rational-wall inequality for a=1,…,4 still holds, since a<q; their nominal depth is below 5m at every pure grid terminal. Choose m=h+1, so T>5e. For the three allowed parameters, (h+1)≤6n/k and r>n/k ensure T<6e, hence at most five endpoint counts. For a=5 the largest allowed b is exactly1: 5r lies strictly between h−1/k and h, so 1<m−5r<1+1/k≤2. At this count nominal depth is 5h+5=5m and the binomial6 has valuation1, decreasing its actual depth. All lower b lose at least5. The pure lower-grid term of depth5m has unit residue, no competitor can cancel it. This excludes all open q=5 corridors, completing **q≤4** for the canonical ternary shared-strict J=5, L=1 or2, one-unit profile. The small depths q=1,2,3,4 require their own scalar and support analysis; no transfer of high-depth rows to them.

[High-depth rational-wall replay](../code/rank-seven-rational-wall-terminal-replay.cjs): 140 admissible congruence corridors for q=5,…,40; 137 interior rows for q>5 and three q=5 interior rows all give a pure-grid nonzero digit. 104 exact nonintegral boundary rows give the predicted unique extra depth;36 integral boundary rays are separately excluded by §202. These 244 exact coefficient comparisons validate the table; the updated replay in §207 also checks all65 boundary rows reaching the fractional product endpoint and verifies its strictly smaller depth. The controls validate the table, not a bound on q in the uniform proof. The six recorded J=5 profiles must now be reconsidered using only the q=1 prefix disjunction and the finite q=2,3,4 bands from §204. No geometry transfer performed in this section; checkpoint205 remains active, **41 shapes,226 modes,4,252 obligations; D≥23,d₊≥7 unchanged.**


## 207. Complete small-depth J=5 terminal classification and support transfer (2 January 2027 UTC)

**Literal-one synthesis / same-idea and proof-overlap audit at `1570a188c4d99f66fc6f7b8e7faeb68b70a26b03`.** Checked THEORY.md, both topical indexes, consolidation README, canonical §§146,156–157,194,202–206, checkpoint205, all terminal and support-screen dependencies. §206 leaves q≤4; §204 gives the small-depth bands and q=1 unit prefix disjunction. **Strict extension:** finite exact rational-cell terminal classification plus two compulsory collected units and one fractional target on the sole remaining half ray. This is general normalized reciprocal structure only.

**Audit correction to §206:** the canonical product H is integral only *below* its full reverse degree (J+1)e, with an endpoint of depth (J+1)h. The original proof phrasing omitted that endpoint for later test positions. The amended paragraph in §206 explicitly includes it: every effective count a≥6 that fits the later terminals is nondivisible by k, so its depth is ≤mq while the unique inverse term has excess1. The updated [§206 replay](../code/rank-seven-rational-wall-terminal-replay.cjs) zeros the integral numerator beyond product degree and separately verifies65 top-fraction contribution bounds. All244 original local comparisons and these65 pass. The q≤4 theorem remains valid. The small-depth proof below uses ONLY terminals strictly between 5e and6e, so it never needs the fractional endpoint correction. No earlier atlas removal depended on the omitted endpoint.

### Finite exact rational-cell terminal mask

Use §204's complete nine q=2,3,4 intervals, plus q=1,h=L+1. For q=1,L=1 the unit terminal requires some occupied prefix with k≥2; since ε<δ this gives e>3δ/2. Thus the q=1 ratio ranges are (3/2,2) for L=1 and (2,3) for L=2. In each half-open small-depth band, consider every terminal T=a₀e+b₀δ with 0≤a₀≤5,0≤b₀≤17 and 5e<T<6e. For every feasible count a,b with ae+bδ≤T, its effective depth is ah+bq−v₃ binom(a+b,a), independently of the integral correction factor. The largest depth among these is D_T. If *any* count at that depth has positive slack, do not infer a leading digit, since the unknown integral correction can enter. Otherwise all maximizing counts have zero slack, and the normalized digit at depth D_T is exactly the sum of their signed binomial unit parts times u^a w^b modulo3. Intersect the resulting allowed masks on (w mod3,u mod3)∈{1,2}² across every such row. Empty intersection proves impossibility.

This is a finite exact proof on cells of the real ratio r=e/δ, not a sampled integer-degree conjecture. Feasibility, equality, and terminal endpoint comparisons are all signs of (a−a')r+(b−b'), with endpoint a'=5 or6, and all count a≤5 because T<6e. Thus every sign is constant on open cells cut by all rational ratios with reduced denominator at most6. Include every rational point separately, both corridor endpoints as cuts, strict upper endpoints excluded. The mediant (sum numerators/sum denominators) is an exact representative of each open cell. For r<3, T<18δ ensures every b≤17. The integer binomial valuations and residues are fixed on each cell. No assumption on ε or on positive H prefix values occurs in this test. Independent exact recurrence checks vary the unknown integral coefficients.

The [small-depth terminal-mask replay](../code/rank-seven-j5-small-depth-terminal-replay.cjs) covers 71 exact cells across eleven depth menus (some terminal masks leave no digit restriction until the next row). All close except the single point **q=3,h=5,L=1,2e=3δ,w≡1 mod3**. The full per-menu cell census is 11,2,2,4,2,2,23,11,7,2,5; their sum is 71. There are288 exact leading-digit recurrence comparisons on eliminative masks. No numerical interval approximation is used.

### Two mandatory collected units on the remaining ray

At 2e=3δ, q=3,h=5, w≡1, J=5, the unit-crossing theorem implies ε≥δ/2. At T=5e+ε, the a=5,b=0 count has depth25 and normalized digit 5u⁵≡2u. The only possible competitor at this effective depth is a=4,b=2 with nominal depth26 and binomial15 of valuation1, with slack r=ε−δ/2<ε; its scaled digit is 5u⁴w² H_r≡2H_r. All other count classes have smaller depth (a=2,b=5 has binomial21 of valuation1). Thus H_r=1,u≡2. If ε=δ/2 then ε+δ=e gives reflected support, excluded by §146; hence r>0.

At T=8δ (which is <6e=9δ), the a=4,b=2 class still has effective depth25 and zero slack. The only other maximum class is a=5,b=0 with slack δ/2<ε. Its digit is −u⁵ H_(δ/2), so the terminal congruence 0=2−uH_(δ/2) implies H_(δ/2)=1. Therefore Q has collected units at the two distinct positive positions ε−δ/2 and δ/2, both less than ε. The first gives the compulsory exact depth-q coefficient at ε+δ/2 (because this target lies between δ and e and the unit-letter remainder is integral). The second would give the endpoint e, so no double-counted fractional position is claimed. The replay checks210 unit-terminal and190 strict-prefix congruences.

### Exact support transfer

[New wrapper](../code/rank-seven-j5-small-depth-support-replay.cjs) starts from checkpoint205 and retests all six recorded J=5 shared-strict first witnesses. Remove J=5,L=2 outright in the canonical U=6 case. For J=5,L=1 impose 2e=3δ and 2ε>δ, include the extra fraction ε+δ/2, and require distinct opposing collected-unit omissions at ε−δ/2 and δ/2. The common screen's strict-unit extension guard now permits J=5,L=1 only in addition to the earlier J=2,L=1; existing caps remain unchanged. No J other than 5 receives the new scalar exclusion, and every other earlier-pair/profile alternative is reconsidered. Thirteen untouched alternatives are retained verbatim.

Across3,250 completion calls,246 splits and2,929 edges, all15 J=5 exact-half prechecks fail; no prefix completion was necessary. Three of six fine/first-fractional obligations close, the remaining three now have J=11,L=1 first witnesses, not J=5. Affected sector one shape/four modes/16 fine and first-fractional branches; 40 shapes,222 modes,4,233 obligations unchanged. **Current frontier 41 shapes,226 modes,4,249 first-fractional obligations; D≥23,d₊≥7 unchanged.** [Checkpoint207](../tables/rank-seven-three-chain-checkpoint-207.json) active.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-205.json code/rank-seven-j5-small-depth-support-replay.cjs`.


## 208. Complete J=11,L=1 strict-slope depth and half-ray classification (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `ea567126aeee90c1a14091986186389e8274070f`.** All764 active account records scanned (16 pages): 19 ordinary project chats, one Work, no supported sends. Checked THEORY.md, both topical indexes, consolidation README, §§146,156–157,194,202–207 and active checkpoint207; exact depth, binomial-weighted, pure-grid, rational-wall and small-depth terminal-mask dependencies. §207 closes J=5 support and leaves three first witnesses at J=11,L=1. **Strict extension:** apply the complementary grid and finite cell methods at J=11, with the full-product fractional endpoint handled explicitly; prove every such shared strict profile has q=3,h=5, exact half slope, two unit prefixes and one extra fraction. No claim for J=11,L=2.

### All q≥12 excluded uniformly

For p=3,J=11,L=1, the first terminal valuation is v₃ binom(12,11)=1. By §204's general competitor gap, q>1 forces some 1≤k≤11 with kh−qn=1, n=floor(ke/δ), k≤n<2k and binom(12−k+n,11−k) a 3-unit. The feasible corridor is n/k≤r=e/δ<h/q. For q>11 the unique k (if it exists) is determined modulo q. The §206 rational-wall theorem forces r=n/k exactly. The 26 admissible coprime pairs, and an integer pure-grid terminal m from the table below, suffice to disprove every exact ray when q≥14. The table is exhaustively generated by the displayed binomial condition, not a numerical search in depths.

| k | n | terminal m | effective excess above mq |
|---:|---|---|---|
| 2 | 3 | 17 | 4 |
| 5 | 8,9 | 18,20 | 1 |
| 6 | 11 | 21 | 1 |
| 7 | 8,9,11,12 | 13,17,19,20 | 0 |
| 8 | 9,11,13 | 13,16,18 | 0 |
| 9 | 11,14,17 | 14,18,21 | 1 |
| 10 | 11,17 | 14,20 | 1 |
| 11 | 12 through21 | n+3 | 1 |

For each m, repeated endpoint count a=ik has b=m−in. Its maximal effective depth is mq+i−v₃ binom(ik+b,ik), and its leading digit is the signed unit part of that binomial times u^a w^b. For a=0 use signed pure count (−w)^m at depth mq. All smaller lower counts lose at least q and all nonmultiples have nominal depth strictly less than mq when A=floor(mk/n)<q. The table has A≤13 and no multiple of k in [12,A]. Thus even when mδ≥12e, the canonical H fractional top (depth12h) multiplied by an inverse word has effective endpoint count a≥12, never divisible by k, so its nominal depth is below mq. This is the full-product correction of §207, not an assumption of globally integral H. The greatest effective depth in every row has nonzero total digit for all four residue pairs (u,w)∈{1,2}²; in the excess-zero rows it is just the pure term, whereas positive rows have a unique positive-excess count. Every m>11n/k by construction.

The only two smaller high depths are q=12,13. Retest the congruence kh−qn=1 and the finite table with A≤q; if A=q require strictly positive excess so any nonmultiple at depth mq still cannot compete. All admissible pairs have a certificate in the same m<14n/k range; at q=12,k=7,n=11 use m=20, A=12 and excess1 instead of m=19. This finishes all q≥12, without a depth cap or scalar search. [High-depth ray replay](../code/rank-eleven-rational-wall-terminal-replay.cjs) regenerates all26 rows including the exact signed residue tests, checks q=12,13 separately, and compares146 exact local inverse coefficients (73 open and73 rational boundary instances at sampled q=12,…,32). For28 rows reaching the fractional product endpoint it also verifies the endpoint contribution is strictly below the stated depth.

### Complete q≤11 classification in the integral prefix

The general unit-crossing inequality forces h≤2q. For q=1,h=2, the terminal at11e+ε has top competing counts with 11−k endpoints and 2k lower letters. The k=1 coefficient binom(12,10)=66 vanishes modulo3. Thus every possible leading cancellation requires some k≥2 with occupied prefix ε−k(2δ−e)≥0; since ε<δ this implies r>3/2. For q=2,…,11, enumerate q+1≤h≤2q and admissible k,n by kh−qn=1 and the same binomial-unit test. For each (q,h), the least eligible n/k is a necessary inclusive lower bound on r, with strict upper h/q. This gives 27 finite depth menus including q=1.

Use the exact mask of §207, now for 11e<T<12e, 0≤a₀≤11,0≤b₀≤23. Only integral H prefix indices enter. Every feasible count has a≤11,b≤23, and the signs needed for feasibility, endpoint comparisons, exact slack and target order are constant on the open ratio cells cut by rationals of reduced denominator≤12. Include rational points separately and all corridor endpoints; use exact mediants only to evaluate the constant sign pattern. The finite census contains131 cells and136 eligible exact-leading rows. The [small-depth J11 mask replay](../code/rank-eleven-small-depth-terminal-replay.cjs) generates all27 menus, independently verifies544 terminal digits on the eliminative masks and finds exactly one surviving rational point: **q=3,h=5,e/δ=3/2,w≡1 mod3**. This parameter classification is exact for the specified local inverse model.

### Remaining half ray requires two units

At T=11e+ε in the sole remaining ray, §202 gives ε≥δ/2. The a=11,b=0 group has depth55 and normalized digit 11u¹¹≡2u. The only other possible group at this effective depth is a=10,b=2 with nominal depth56 and binomial66 of valuation1; its digit is 22u¹⁰w² H_(ε−δ/2)≡H_(ε−δ/2). All other groups have smaller effective depth (including a=8,b=5 whose binomial is divisible by9). Thus H_(ε−δ/2)=1,u≡1. Reflection excludes ε=δ/2 by §146, so both ε−δ/2 and δ/2 are positive indices less than ε. At the separate pure terminal T=17δ<12e, the a=10,b=2 group again has effective depth55 and exact slack0, whereas a=11,b=0 has slack δ/2. The tie digit is 1−uH_(δ/2), forcing H_(δ/2)=1. Therefore both distinct prefix positions are collected units in Q. The first gives exact depth3 at ε+δ/2<e by the §202 direct row; the second simply reaches the already required endpoint e, not an additional fraction. Another210 unit-terminal and190 pure-grid-prefix exact comparisons match these congruences.

Consequently the sole J=11,L=1 candidate has the same *geometric* disjunction as the J=5 half ray from §207: 2e=3δ,2ε>δ, two occupied collected-unit prefixes at ε−δ/2 and δ/2, extra strict target ε+δ/2. Note u≡1 here versus u≡2 for J=5; the scalar residues are not interchangeable. The transfer to the three J11 first-witness geometries remains pending. **Checkpoint207 remains active:41 shapes,226 modes,4,249 obligations; D≥23,d₊≥7 unchanged.**


## 209. Complete J=2,L=2 exclusion and shared-strict half-ray consolidation (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `d4b4bf997d3a808f9489da987f4ad94e2439941c`.** Checked THEORY.md, both topical indexes, consolidation README, §§146,156–157,194,202–208; checkpoint207, J11 exact ray and mask, previous J5 wrapper and common screen. §203 gives a partial L=2 depth restriction; §205 excludes the L=1 open half band; §208 leaves J11 support integration. **Strict extension:** complete the J=2,L=2 scalar exclusion at every depth, force a second unit prefix on the J=2,L=1 half ray, and unify the geometry of the J=2,5,11 L=1 boundary cases. This is local reciprocal arithmetic theory only.

### Complete J=2,L=2 canonical one-unit profile exclusion

Use the §194 necessary corridors and §202's integral-ratio exclusion, with 2δ<e<3δ. Every terminal used here lies strictly between 2e and3e, so H is integral throughout.

* **q=1**: §202 gives h=3. Take T=e+4δ. The one-endpoint/four-lower group has exact depth7, sign minus, binomial5 a unit and zero slack. Pure lower groups have b≤6, hence depth≤6. The two-endpoint class can have at most one lower letter; if one, nominal depth7 but binomial3 contributes a factor of3, so effective depth≤6. Thus the unique depth7 coefficient cannot vanish.
* **Low q>1 corridor**: §203 already excludes q≥3 at h=2q+1 and 2<e/δ<2+1/q. At q=2,h=5, use T=6δ. Since 2δ<e<5δ/2, the one-endpoint class fits at most three lower letters, nominal depth≤11. The two-endpoint class fits at most one lower letter; its nominal depth12 drops to11 by binomial3. No third endpoint fits. Pure six-lower group has depth12, sign plus and zero slack, giving unique nonzero digit.
* **Open half band q odd≥3**, 2h=5q+1, 5δ<2e<(5+1/q)δ: at T=6δ the one-endpoint class fits at most three lower letters, with h+3q=(11q+1)/2<6q; two endpoints fit no lower letter and have depth2h=5q+1<6q. Pure six-lower count uniquely reaches6q. Contradiction.
* **Exact half band**, 2e=5δ, odd q≥3, same h: at T=2e+ε the two-endpoint group has depth2h and residue −2u²≡1. The sole potentially deeper class is a=1,b=3 (binomial4 a unit) whenever ε≥δ/2, with slack r=ε−δ/2<ε. Its integral correction is H_r; if absent it vanishes, if present its depth h+3q>2h is exact. Other a=1,b≤2 have strictly smaller nominal depth, as do no-endpoint counts b≤5. Either way the highest nonzero group is unique. Thus no unit-terminal cancellation is possible.

All q=1, q=2, q≥3 low and half cases, and integral boundary cases are now excluded; **there is no J=2,L=2 canonical U=6 shared-strict scalar profile**. The separate J=2,L=1 boundary remains.

### Second compulsory prefix in J=2,L=1

By §§202–205 the only J=2,L=1 candidate has q=3,h=5,2e=3δ,w≡u≡1 and ε>δ/2, with H_(ε−δ/2)=1. Consider another integral-prefix terminal T=e+2δ>2e. Maximal possible groups are a=1,b=2 with nominal depth11 and binomial3 reducing to depth10, exact slack0; and a=2,b=0 with depth10 and slack δ/2<ε. The pure-lower group at most b=3 has depth≤9. Hence the normalized depth10 digit is −u w²+u²H_(δ/2)≡−1+H_(δ/2). Its vanishing requires H_(δ/2)=1. Since δ/2<ε, Q has a collected unit at δ/2. This is distinct from the earlier ε−δ/2 and does not introduce a new fraction at e (already mandatory). Thus J=2,5,11 at L=1 have identical necessary **geometric** support constraints: 2e=3δ,2ε>δ, both collected units at ε−δ/2 and δ/2, and strict coefficient at ε+δ/2. The scalar u sign differs for J5, as documented; geometry equivalence is not scalar equivalence.

[Complete J2 terminal replay](../code/rank-seven-j2-terminal-complete-replay.cjs) independently checks3954 q1,1927 q2 low,1839 open-half,555 exact-half L2 nonzero terminal rows, and435 J2,L1 half-grid prefix congruences. Proofs above are uniform over all q; recurrences are local exact controls.

### Consolidated support transfer

[New geometry wrapper](../code/rank-seven-j2-j11-closure-support-replay.cjs) from checkpoint207 retests all five recorded U=6 first witnesses of the J11,L1 (three), J2,L1 (one) and J2,L2 (one) classes. J=2,L=2 is removed outright. All J=2,5,11,L=1 use the two-unit exact-half condition; J5,L2 stays excluded. The strict-unit extension guard adds J11,L1 only, retaining J2 and J5 guards; J11,L2, J8, equal-slope and two-fraction alternatives are not narrowed by this argument. All earlier-pair and alternative profile choices are reconsidered for the retested branches. Eleven other fine alternatives remain byte-identical.

3,000 completion calls,152 splits and1,771 edges. Forty-five exact-half preliminary tests,924 double-prefix completion tests and no strict witness. All three J11 fine/first-fractional obligations close; the two J2 first witnesses are replaced by equal-slope profiles. Thus the affected sector has exactly13 fine/first-fractional obligations, one shape/four modes; 40 shapes,222 modes,4,233 obligations are untouched. **Current global frontier:41 shapes,226 modes,4,246 first-fractional obligations; D≥23,d₊≥7 unchanged.** [Checkpoint209](../tables/rank-seven-three-chain-checkpoint-209.json) active. All recorded first witnesses in the affected sector are now nonstrict: five shared equal-slope (four E3,D2,F5 and one F13) and eight one-line dominated middle two-fraction (three base eta,m2,n4; four base delta,m2,n4; one base delta,m2,n6). They are first relaxed witnesses, not unique scalar profiles.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-207.json code/rank-seven-j2-j11-closure-support-replay.cjs`.


## 210. Off-grid unit-terminal obstruction for every primitive (E,D)=(3,2) equal-slope profile (2 January 2027 UTC)

**Literature synthesis / same-idea audit at `f75a2843cd20ad03face25025b3e1bf1f6f10cc9`.** Checked THEORY.md, both topical indexes, consolidation README, canonical §§146,156–157,161,165,170,195,197–199,205–209, the essential-slope catalogue, common support screen and active checkpoint209. §157 reduces equal slope to a residual binomial quotient; §161 forces a mixed unit row below the opponent's degree; §§195,197 address a two-fraction dominated off-grid correction. **Strict extension:** use missing *terminal* coefficients to exclude every off-grid integral unit whenever one residual convolution digit is nonzero. This provides a uniform obstruction for the entire (3,2) primitive family, not just the five recorded first witnesses. Compare X. Caruso, D. Roe, T. Vaccon, [Division and Slope Factorization of p-Adic Polynomials](https://arxiv.org/abs/1602.01303), abstract and slope-factorization construction: Newton iteration and p-adic precision control for supplied polynomials are established. The present result instead constrains the unknown exponent of an integral letter via exact absence of coefficients above a prescribed degree. It follows by a grouped inverse expansion, not an assertion of new general Newton polygon theory or a use of their factorization algorithm.

### General terminal residue-chain theorem

Suppose a reverse factor has P=P_edge+Z^ε with P_edge=1+w/p^(aD) Z^(Dg)+u/p^(aE) Z^(Eg), 1≤D<E, a a positive integer, p-units w,u, and 0<ε<Eg. The cofactor Q=H/P has degree Fg; H is binary below (E+F)g and H_0=H_ε=1. Let R(X)=1/(1+w X^D+u X^E) as a p-integral formal power series, and assume its modulo-p coefficient R_F is nonzero. In the canonical equal-slope model this is exactly the nonzero leading residual coefficient of the opposing polynomial. Suppose ε is off-grid, ε=r g+s with r≥0 and 0<s<g.

Expand the inverse by the number l of unit letters:
```
Q_t = sum_(l,j≥0) (-1)^l p^(-aj) [X^j]R^(l+1) · H_(t−jg−lε).
```
Negative indices give zero; only finitely many positive-exponent labels contribute to any coefficient. For i=0,…,r−1, examine the terminal t=Fg+s+i g (strictly between Fg and Fg+ε). Any contribution at grid index j>F has l=0 and H index from s,…,s+(i−1)g. By induction these indices vanish, starting with no such nonnegative index when i=0. At j=F only l=0 can fit, giving residue R_F H_(s+ig) after scaling by p^(aF); every smaller j loses at least a powers of p. Because Q_t=0, R_F is nonzero and the H coefficient is binary, **H_(s+ig)=0** exactly, proving the induction. At t=Fg+ε itself the j>F terms vanish by these forced zeros. For j=F, l=0 produces R_F H_ε=R_F and l=1 produces −(R²)_F H_0; l≥2 cannot fit. Lower j again lose at least a. Thus a necessary off-grid condition is
```
R_F − [X^F]R² ≡ 0 mod p.
```
It holds at arbitrary scalar depth a, and for arbitrary nonnegative real exponent labels on the integral g-grid plus the shifted unit; the algebra uses exact labels, not rounding. Binary coefficients are key for upgrading residue-zero H to exact zeros. All terminal positions are strictly below the fractional product endpoint (F+E)g; neither its value nor an extension of the binary hypothesis beyond it is used.

### Complete ternary (3,2) primitive family

For p=3,E=3,D=2, the two nonzero residue choices for each of w,u give four base residual trinomials. The essential-slope catalogue §157 obtains least projective return N=8 when w=1 and N=13 when w=2, independently of u∈{1,2}. Direct recurrence confirms these returns and the base quotients B=(1+c X^N)/(1+wX²+uX³) of degree N−3. For all four base cases, B_(N−3)≠0 but [X^(N−3)]B²=0 in F₃. In particular the actual first-witness F values5 and13 have this digit zero with nonzero R_F.

Any binomial return degree is a positive multiple kN by multiplicative order modulo scalars; its quotient is B times a geometric sum G(X^N) with degree k−1 and nonzero highest coefficient. Its degree is F=kN−3. Since deg B²=2N−6<2N−3, the only index of B² congruent to N−3 modulo N in its degree range is N−3 itself. Therefore [X^F](B G(X^N))²=0 for every k≥1, while its top coefficient is nonzero. The inverse prefix up to F is exactly this quotient, so R_F−(R²)_F≠0 uniformly for every return. The terminal residue-chain theorem forces ε on the primitive g-grid. In the canonical U=6 one-unit smaller-chain case 0<ε<δ=2g, so ε=g. But then ε+δ=e=3g, a reflected support specifically excluded by §146 for nonbinomial genuine canonical witnesses. Hence **all U=6 shared equal-slope profiles with E=3,D=2 are impossible**. This does not exclude E=4,D=3 or units on the other ordering of the chain without checking the corresponding grid and reflected equality.

[Exact unit-terminal equal-slope replay](../code/rank-seven-equal-slope-unit-terminal-replay.cjs) checks600 arbitrary-prime local cases with varying primitive degrees, grids and depths;1,034 forced earlier residue rows and916 terminal digit congruences,891 nonzero. It checks the four base binomial quotients,80 return multiples and672 nonreflected off-grid ternary canonical samples (including both residue choices and arbitrary lifts). The formal block proof, not the finite bound of 20 multiples, establishes the universal (3,2) statement.

The next support pass can remove E=3,D=2 in the canonical U=6 shared-edge branch and retest all five recorded first witnesses with all other choices preserved. No geometry transfer in this section. **Checkpoint209 remains 41 shapes,226 modes,4,246 obligations; D≥23,d₊≥7 unchanged.**


## 211. Terminal obstruction for a fraction essential off the sole-generator edge (2 January 2027 UTC)

**Literal-one synthesis / same-idea audit at `07752e39c03fde45992140afaac756922c9e8b1e`.** Checked THEORY.md, both topical indexes, consolidation README, canonical §§146,157,162,165,167,195,197–201,209–210; prior larger-factor catalogue, equal-slope unit-terminal replay, common screen, checkpoint209. §210 concerns an integral off-grid unit; §195–201 concerns a dominated off-grid fraction in the sole-smaller branch. **Strict extension:** a strictly fractional *essential* off-edge letter forces a different leading terminal digit, independent of whether it lies before or after the sole grid generator. Combine this with §210 to close the recorded one-line and shared-edge first witnesses.

### Essential off-edge leading terminal digit

Let the common full edge have sole essential primitive generator g, positive depth a, and endpoint m g (m≥2); opposing degree f=ng>mg. Thus
```
P=1+(w/p^a)Z^g+(u/p^(ma))Z^(mg)+(v/p^b)Z^η,
R(X)=1/(1+wX+uX^m),
```
with p-unit numerators. The additional positive coefficient is strictly off the common edge but essential relative to the single generator: a floor(η/g)<b<aη/g; necessarily η is nonintegral in g units. Suppose 0<η<mg and H=PQ is p-integral through the product prefix. At terminal T=ng+η>f and <(m+n)g, group Q's inverse expansion by number l of off-edge letters and grid exponent j. The nominal depth is aj+lb. If l=0, j≤n+floor(η/g) and the depth is <an+b by strict essentiality. If l≥2, j≤n−ceil((l−1)η/g), so the depth is at most an+b+(l−1)b−a ceil((l−1)η/g)<an+b by strict local slope. If l=1, j≤n; to attain an+b exactly requires j=n and zero leftover exponent. Its signed grid convolution coefficient is −v [X^n]R². Hence the absent terminal yields
```
p^(an+b) Q_(ng+η) ≡ −v [X^n]R² mod p =0.
```
**Necessary condition: [X^n]R²=0 mod p.** This includes η<g as well as η>g, unlike the earlier dominated-middle grid-precision analysis. It must not be imposed when the off-edge letter is dominated (b≤a floor(η/g)), because then the zero-off-letter count can tie or dominate. Nor is the inequality automatically valid for a primitive edge with no actual step-g letter.

In the §167 one-line dominated-endpoint two-fraction middle-essential branch, this is precisely the situation: the sole common edge generator is g=δ or η and the other lower fraction is essential. For base η, the other lower deficit δ<g is automatically essential relative to this grid and positive-depth; for base δ, the other deficit η is essential by the middle-essential branch assumption. Thus the same square-digit rule applies to both orientations with endpoint e=mg. The prior full residual binomial catalogue supplies every allowed mod-p grid coefficient pattern.

### Finite ternary catalogue transfer

[Exact off-edge terminal replay](../code/rank-seven-essential-off-edge-terminal-replay.cjs) independently reconstructs all54 scalar residual profiles from the original cap24 primitive catalogue by direct recurrence; 27 distinct support keys (m,n,edge). Fourteen of these support patterns have nonzero square digit for every residue pair realizing the same edge support; their full keys are generated in the replay. In particular for m=2,n=4 and m=2,n=6 the compatible w,u mod3 pairs are respectively (w=1 or2,u=1) and (w=1 or2,u=2), and the digit [X^n]R² is2 for all four. So all eight recorded middle one-line dominated first witnesses are impossible. The 13 patterns with zero or possibly zero digits are not excluded here. Exact local integer-scaled controls check1,224 terminal digits,961 nonzero, with407 extra letters below g and817 above g;224 canonical m2,n4 or6 rows all nonzero.

### Combined exact geometry transfer

[New wrapper](../code/rank-seven-mixed-edge-terminal-support-replay.cjs) starts from checkpoint209. Reconsider all13 affected fine alternatives (the five E3,D2 shared equal-slope and eight m2,n4 or6 middle one-line dominated first witnesses). The §210 equal-slope exclusion is applied only when U=6, E3,D2 in the shared-edge branch. In the two-fraction middle branch, calculate every scalar residual square digit from the original undeduplicated profiles; exclude a support pattern **only if every residue variant is nonzero**, exactly14 keys. The same rule is applied for both base choices but only to the dominated endpoint of the one-line middle-essential case; other strict, equal-local, essential-endpoint, sole-edge and two-fraction profiles remain available. Thus all old structural restrictions and all earlier-pair choices are retained.

20,453 completion calls,1,579 splits and17,041 edges. There are234 excluded shared E3,D2 profile visits and107 excluded one-line dominated square-digit visits. Two of13 fine and distinct first-fractional obligations close; the remaining11 first witnesses switch to:
- three shared strict J=8,L=1;
- three middle-essential **strict** profiles base η, J=2,L=1;
- two middle one-line **essential** endpoints base δ, E3,D2,F5;
- three middle one-line dominated endpoints base δ,m2,n7 (where the square digit is zero).

Each is only a first compatible relaxation, not a unique actual solution. The affected sector is one shape/four modes/11 fine and first-fractional obligations; 40 shapes,222 modes,4,233 obligations remain unchanged. **Current global frontier:41 shapes,226 modes,4,244 first-fractional obligations; D≥23,d₊≥7 unchanged.** [Checkpoint211](../tables/rank-seven-three-chain-checkpoint-211.json) active. The new first witnesses identify distinct scalar dependencies for future analysis.

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-209.json code/rank-seven-mixed-edge-terminal-support-replay.cjs`.


## 212. Ternary J=8,L=1 strict corridor reduction to three scalar rays (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `7b2176d2ad90bfc1ca3a60105e5464784019cb78`.** Scanned all764 account records, 19 ordinary project chats/one Work and no supported sends. Checked THEORY.md, both topical indexes, consolidation README, §§194,202–209,211, active checkpoint211; J5/J11 rational-wall and exact terminal-mask dependencies. §194 gives the higher c=2 corridor for J8 but previous classifications assume c=1. **Strict extension:** use full primitive-lattice terminal rows (not just pure δ multiples) to exclude every high-depth J8,L1 corridor, then exact finite cell masks and the unit terminal reduce remaining depths to three exact rays. No J8,L2 orL3 result asserted.

### Full primitive terminal rational-wall theorem for gap c≤2

For J=8,L=1, first terminal valuation v₃ binom(9,8)=2. If q>2, §204's weighted count formula forces some 1≤k≤8 with c=kh−qn∈{1,2}, n=floor(ke/δ), k≤n<2k, and c+v₃ binom(9−k+n,8−k)≤2. Thus n/k≤r=e/δ<h/q=n/k+c/(kq). Reduce k,n by their gcd, also dividing c by it (the gcd divides c); retain the reduced coprime triple.

If q>2J=16, the open corridor is excluded by the §206 rational-wall proof with a/(kq) replaced by ca/(kq)≤16/(kq)<1/k. Explicitly for every endpoint count a≤8, ceil(ar)>ah/q on the strict open ratio; the pure-grid terminal has unique highest group. Thus r=n/k exactly, excluding the integral ray r=1 by the defining e>δ.

For a nonintegral exact ray let g=δ/k=e/n. Instead of only mδ, consider **every primitive terminal T=M g**, 8n<M<9n. At a feasible count (a,b), the nominal depth minus q M/k is
```
(ca−q(M−an−bk))/k.
```
Since a≤8, if there is positive slack M−an−bk≥1, that depth is strictly below q M/k for q≥17. All exact length counts have a,b≥0 with an+bk=M; their effective depth is (q M+ca−k v₃ binom(a+b,a))/k, and their slack correction is H0=1. Let G be the greatest numerator excess ca−k v₃ over exact-length counts. If G≥0 and the signed unit-part sum of all counts at this excess is nonzero for every possible residue pair (w,u), the terminal is impossible. This uses only the integral product prefix (T<9e), so no fractional endpoint correction is needed. Unlike a pure-grid test it can expose a unique high-depth term in a nonzero primitive residue class.

The [primitive terminal replay](../code/rank-eight-primitive-terminal-replay.cjs) generates the 31 reduced nonintegral (k,n,c) triples from the binomial test and for each finds a terminal M∈(8n,9n) with G≥0 and all four residues nonzero. This exact finite table is completely independent of q once q≥17. E.g., (k,n,c)=(2,3,1) at M25 has unique maximal numerator excess3 from a7,b2, whereas the first pure-grid row can cancel; (3,5,1) at M44 has excess4 from a7,b3. 92 open and92 exact-ray comparisons for congruence-compatible q=17,…,32 confirm the coefficient digits. The proof excludes all larger depths, not just these samples.

### Finite small-depth terminal masks and unit-terminal reduction

For q≤16, §202 forces h≤2q. For q≥3 use the finite least n/k generated by the displayed c=1,2 binomial condition for each (q,h), yielding half-open corridor [lower,h/q). For q=1,h=2, the unit terminal at8e+ε has first potentially nonzero competitor k=5, since binom(8+k,8−k) is divisible by3 for k=1,2,3,4. Cancellation requires ε≥5(2δ−e)>0, so e>9δ/5. For q=2 allow both h=3,4 and the full interval 1<e/δ<h/q. This yields 67 menus.

Apply §207's exact-terminal mask with J8: all T=a₀e+b₀δ strictly between8e and9e, 0≤a₀≤8,0≤b₀≤17. All feasible counts satisfy those same limits; rational cell cuts have denominator≤9. The [small-depth mask replay](../code/rank-eight-small-depth-terminal-replay.cjs) exhausts257 exact cells,236 eligible rows,904 independent exact terminal-digit comparisons. Survivors are q2,h3 with r≤4/3; q2,h4 with r≤3/2; and four exact rays (q,h,r)=(3,4,5/4),(3,5,3/2),(4,5,6/5),(5,8,3/2). The latter masks respectively give w=2, w=1, u=1 (w arbitrary), and w=1 modulo3.

At unit terminal T=8e+ε the eight-endpoint contribution has exact depth8h and residue −8u⁸=1. Any competitive count a=8−j,b has bq≥jh and hence positive deficit offset bδ−je; its integral residual is shorter than ε, hence just a binary H coefficient. For q2,h3,r≤4/3 the potentially dangerous j=1,b=2 loses two via binomial36, so max effective depth<8h. j=2,b=3 and j=4,b=6 have one binomial factor3 and lose depth; j=3 and5 cannot fit their next required b because ε<δ, and j≥6 cannot catch up at all. For q2,h4,r≤3/2 only j=1,b=2 can reach nominal 8h, but binomial36 again lowers it. Both q2 cases contradict the unique leading unit terminal. At q3,h5,r=3/2 every feasible competitor also has effective depth<8h: the finite count menu directly verifies this (use a=0,…,7 and b≤16, bound bδ−je∈(0,δ)). Thus the old exact half ray with q3 is excluded as well. Replays verify2077 q2 and225 q3-half unit-terminal nonzero digits.

The three remaining exact rays have the following necessary prefix conditions; let g be the primitive grid.

* **q=3,h=4,r=5/4:** w≡2. Writing B_j=H_(ε−jg), the only competing depth32 counts are a3,b7 and a7,b2 with offset3g, and a6,b3 with offset2g. Their signed residues give 0=1+B₂+u B₃ mod3. Therefore ε≥3g and B₃=1 (if u=1 then B₂=1, if u=2 then B₂=0). When ε>3g, the positive prefix s=ε−3g<g is a collected unit of Q and forces exact depth q at δ+s.
* **q=4,h=5,r=6/5:** u≡1. At depth41 the two offset3g contributions (a1,b9 and a6,b3) cancel modulo3, whereas the offset4g contribution (a7,b2) is −B₄. Thus B₄=0. If B₃=0 too, the depth40 residue is 1+B₂≠0, contradiction. Consequently B₃=1, ε≥3g, ε≠4g (H0=1). If ε>3g, s=ε−3g is a positive unit prefix. At δ+s the δ contribution has exact depth q; the endpoint, if it fits, has depth h>q and integral remainder <δ. The unit letter's remainder is δ−3g=2g<δ. These terms cannot cancel the fractional contribution (and Q is capped), hence δ+s is strict, distinct from e by ε≠4g. If ε=3g there is only the zero-prefix equality, no new positive position claimed.
* **q=5,h=8,r=3/2:** w≡1; at the unit terminal the sole tying count a7,b2 gives −u B₁. Therefore u≡1, B₁=1, ε≥g. The reflected equality ε=g is disallowed by §146 (e=3g,δ=2g). Thus ε>g, positive prefix s=ε−g and additional strict target δ+s<e follow by the short-row identity.

Additional465,585,225 exact unit terminal rows verify the three respective residual constraints. The small-depth masks are necessary relaxations of the unknown binary prefix; none asserts actual existence of a surviving scalar factor. All three rays have either the explicit zero-prefix boundary or one fresh strict target (third ray always positive). This is a finite geometry disjunction for the three J8,L1 first witnesses, to be transferred in a later pass.

**Checkpoint211 is unchanged:41 shapes,226 modes,4,244 obligations; D≥23,d₊≥7 unchanged.**


## 213. Primitive essential off-edge terminal windows (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `c9014189c120fa0818d0d49f466d5d3d23bcda38`.** All764 account records inspected; 19 ordinary project chats, one Work, no supported sends. Checked THEORY.md, both topical indexes, consolidation README, canonical §§146,148,157,167,210–212, checkpoint211, full scalar catalogue and exact inverse recurrence. §211 uses only the final shifted terminal with an actual primitive generator; §210 is an integral-unit argument. **Strict extension:** every terminal in a shifted window must vanish, including when neither edge letter has primitive step one. This closes a scalar profile missed by the last-terminal test.

Let (p) be prime, (1\le D<E<F) positive integers, (g,a>0) with integral exponent labels and depths, and let

```
P = 1 + w/p^(aD) Z^(Dg) + u/p^(aE) Z^(Eg) + v/p^b Z^η,
R(X) = (1+w X^D+u X^E)^(-1),
0 < η < Eg,   a floor(η/g) < b < aη/g.
```

Numerators are p-units and depths a,b are positive integers. Suppose (H=PQ) has constant coefficient 1 and is p-integral below degree ((E+F)g), with (Q) capped at degree (Fg). Then for **every** integer (F-\lfloor η/g\rfloor\le j\le F),

```
p^(aj+b) Q_(jg+η) ≡ −v [X^j] R(X)^2 = 0 mod p.
```

Proof: (T=jg+η) lies strictly between (Fg) and ((E+F)g). Group the inverse series by off-edge multiplicity l, whose grid-index ℓ has depth (aℓ+lb). For l=0, ℓ≤j+floor(η/g), hence strictly lower depth than aj+b. For l≥2, ℓ≤j−ceil((l−1)η/g), so strict off-edge slope again yields lower depth. For l=1 only ℓ=j can attain the bound, and its residual H index is zero. The inverse derivative coefficient is −v times the convolution of the two identical grid inverse series; all other terms vanish under scaling mod p. The argument does not require grid degree j to be representable by D,E: the digit is simply zero if it is not. The capped Q coefficient is zero at every such terminal. This proves the window simultaneously, not merely a sample of terminal indices. The primitive-grid condition is essential: if the strict floor inequality fails, zero-off-edge words may dominate, and nothing here excludes that case.

**Ternary transfer.** In §167 middle-essential, base δ, essential endpoint E3,D2,F5, the edge is δ=2g, e=3g at depths 2a,3a; the off-edge η satisfies 2g<η<3g and b>2a by the original middle-essential condition. Thus the stronger primitive floor condition holds automatically. For all four pairs w,u∈F₃×, the final two square digits at j=4,5 are zero, but j=3 is 2(−u)≠0. Therefore **all two recorded first scalar witnesses of this type are impossible**. This does not assert their corresponding forest obligations close, since other pairs or scalar profiles may replace them. No automatic transfer to other primitive denominators: check the floor inequality first. For the three m2,n7 dominated-endpoint first witnesses the terminal window is j=6,7 and both square digits vanish for both compatible residue pairs; this test is genuinely inconclusive there.

[Independent exact recurrence controls](../code/rank-seven-shifted-essential-terminal-replay.cjs) check 3,067 shifted terminal digits across 1,021 fixtures (2,046 strictly earlier terminals, 1,365 nonzero digits), including112 canonical primitive fixtures and the retained m2,n7 zero digits. General prime-rational inputs and arbitrary integral H prefixes are used, not fixed-target search. The proof applies at all depths; the tests check signs, scaling and nonrepresentable grid positions. Geometry replay of these two former first witnesses and §212 is pending. **Checkpoint211 remains 41 shapes,226 modes,4,244 first-fractional obligations; D≥23,d₊≥7 unchanged.**


## 214. Three-ray and shifted-window support transfer (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `b7b015e78f91b687ccedda3e0921612908fb076f`.** Checked current THEORY.md, both topical indexes, canonical §§167,209–213, checkpoint211, the two J8 exact terminal replay dependencies, shifted essential-terminal code, primitive and dominated catalogues, prior geometry wrapper and shared screen. §§212–213 already prove the scalar exclusions; this is a **strict structural transfer** through the necessary target and prefix conditions, not a second scalar proof.

For shared strict U=6,J8,L1, retain every one of §212's rays. Write k e=n δ with (k,n,t)=(4,5,3),(5,6,3),(2,3,1), where the positive unit prefix is O=ε−tδ/k. For k=4,5 keep the zero-prefix branch kε=tδ; for k=2 this equality is excluded by reflection, so only strict positivity remains. In each positive branch impose kε>tδ, an actual collected unit position with kO=kε−tδ, and the additional strict target δ+O = ((k−t)δ+kε)/k. For k=5 split kε<4δ and kε>4δ, excluding exactly the forbidden reflected equality. No absence conditions on other prefixes are imposed, hence no stronger scalar claim is assumed. The [shared screen](../code/first-fractional-reverse-closure-replay.cjs) now permits J8 for precisely that previously guarded strict-unit interface. In middle-essential base δ, apply §213 only to E3,D2,F5, for which the primitive floor essentiality is automatic. In particular the F13 or other primitive cases are not excluded by this transfer, and the m2,n7 cases are retained.

[Wrapper](../code/rank-seven-j8-primitive-window-replay.cjs) retests all five recorded first witnesses of the selected types, rechecking all possible earlier pairs and other scalar profiles, with the six other recorded fine branches unchanged. 66 zero-prefix tests, 132 positive-prefix preliminary tests (none survive to omission assignment), 11,481 completion calls, 874 splits and 10,869 edges. Three distinct fine and first-fractional obligations are eliminated. Two otherwise survive, with first relaxation witnesses switching to E3,D2,F13 (essential middle base δ) and J2,L1 strict middle base δ. The three earlier J2,L1 strict base η and three m2,n7 dominated base δ remain. A first witness is not a unique geometry.

**Global frontier: 41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.** Eight affected obligations remain (one shape, four modes); 40 shapes,222 modes,4,233 obligations are untouched. Active [checkpoint214](../tables/rank-seven-three-chain-checkpoint-214.json).

Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-211.json code/rank-seven-j8-primitive-window-replay.cjs`.


## 215. Projective-return block law for terminal windows (2 January 2027 UTC)

**Literature synthesis / same-idea audit at `7190fbe6351dbdd8336f18fa320847f41f7246d4`.** Read THEORY.md, both indexes, consolidation README, §§153,157,167,210–214, checkpoint214 and the primitive equal-slope catalogue/shifted-window code. [McKenzie and Overbay, *Purely Periodic Second Order Linear Recurrences*, Fibonacci Quarterly 46/47(2), Theorems 1.1 and 1.3](https://www.fq.math.ca/Papers1/46_47-2/McKenzie_Overbay.pdf) relate recurrence periods and finite polynomial quotients, a standard generating-function mechanism even over finite rings. The projective scalar return mechanism is already in §§153,157,210. **Strict repository extension:** combine the projective block factorization with the whole terminal window of §213, not only its last coefficient. The following independent deduction explains exactly when all the window tests are target-blind under repetitions. No claim that the underlying finite-field recurrence theory is new.

Let W∈F_p[X], W(0)=1, degree E≥1. X is a unit modulo W; in the finite quotient unit group, modulo the scalar subgroup, let N be its order. Write W B=1−cX^N with c∈F_p× and deg B=N−E. Every scalar binomial return has degree kN for some positive integer k, and its scalar is c^k. Indeed the return exponents form the kernel of the map from Z into the finite group modulo scalar units. For the quotient of that return and its inverse prefix, put F=kN−E and R=1/W:

```
Q_k=B(X)(1+cX^N+...+c^(k−1)X^((k−1)N)),
R²=B²(X)/(1−cX^N)².
```

Since deg B<N, the k blocks of Q_k have disjoint supports, hence |supp Q_k|=k |supp B|. The shifted terminal window has a simple exact formula for 0≤s<E with F−s≥0:

```
[X^(F−s)] R² = k c^(k−1) [X^(N−E−s)] B²,
```

where negative indices mean zero. To see this, numerator exponents congruent to N−E−s mod N other than that index cannot contribute: the next one, 2N−E−s, exceeds deg B²=2N−2E; the preceding one is negative. The denominator coefficient at block k−1 is exactly k c^(k−1). This also handles N−E−s<0 because the next representative is still above the numerator degree. Thus every shifted square digit in the last E indices vanishes **automatically** for p|k. Otherwise all such zero/nonzero statuses equal the one-block statuses. This is stronger than the §210 terminal-only calculation, and applies to arbitrary W, not just primitive trinomials. In particular, if even one required base-block terminal digit is nonzero, the §213 essential off-edge assumptions imply p|k and the opposing edge-support cap M must satisfy M≥p|supp B| (plus any distinct obligatory off-edge labels). The converse is only a leading-digit compatibility test, not existence of a factor pair.

### Adjacent primitive endpoint application

In §167 middle-essential base δ, essential endpoint, E=D+1, the strict middle location implies Dg<η<(D+1)g and b>Da, so §213's strict floor condition is automatic for the primitive grid. The terminal window comprises s=0,…,D, exactly the last E digits. Exhaust the existing **unduplicated** ternary primitive profile menu with support cap24, restricting E=D+1. There are18 scalar profiles grouped into nine support patterns. Seven patterns have a nonzero required digit for every residue variant: (E,D,F)=(3,2,5),(3,2,13),(3,2,29),(3,2,10),(3,2,23),(4,3,9),(4,3,22). The two remaining patterns are (3,2,21) and (4,3,35), both k=3. In particular the F13 first witness from checkpoint214 is now excluded. The two surviving patterns are the exact obstruction to proving impossibility from the leading window alone. The m2,n7 case of §213 likewise has N=3,k=3, explaining both observed zero digits; no closure is claimed for it. For nonadjacent E,D, original middle-essentiality need not imply the stronger floor inequality, so the adjacent catalogue rule cannot be carried over without a separate check.

[Exact replay](../code/rank-seven-projective-return-window-replay.cjs) checks 8,279 window coefficients across 494 independent finite-field polynomial fixtures and 3,659 returns, plus all18 adjacent canonical scalar profiles. The code independently obtains the minimal scalar return from the recurrence, checks projective block size/support and compares every terminal coefficient with direct convolution. Finite controls do not replace the all-k identity. Geometry transfer of the seven excluded support keys is pending. Checkpoint214 remains 41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.


## 216. Adjacent return catalogue and one-line earlier terminal transfer (2 January 2027 UTC)

**Literal-one synthesis / same-idea audit at `97d6906bebd2ea83d16bfda2b6631b625159c3f3`.** Checked current THEORY.md, both topical indexes, consolidation README, §§167,210–215, checkpoint214, scalar return code, full original one-line profile catalogue in checkpoint menus, shared screen and prior wrapper. §215 already proves the adjacent return exclusion. **Strict extension / transfer:** apply the earlier shifted terminal also to the dominated endpoint base δ class and combine both results in the exact support relaxation. No additional restrictions on the base η class are inferred.

For the §167 one-line dominated endpoint, base δ, primitive grid g=δ, η>g, η<mg and b>a floor(η/g) by middle essentiality. Consequently §213 forces not only the last square digit j=n but also the penultimate j=n−1 to vanish, since floor(η/g)≥1. In base η the off-edge δ is shorter than g, so the penultimate test is not justified there. Reevaluate every original scalar residue variant for each one-line support key. Nineteen of the27 keys are closed in base δ (at least one of the two square digits nonzero for every variant); §211 had 14 closed keys for either base, so five additional keys are now excluded only for base δ. Their (m,n) pairs are (3,5),(3,13),(3,29),(3,10),(3,23), with exact support keys generated by recurrence in the wrapper. This is a conservative transfer of the known coefficient identity, not a claim that all remaining keys are attainable. In particular both m2,n7 digits vanish and no elimination follows.

For the middle-essential primitive endpoint, base δ, use exactly the seven (E,D,F) triples classified in §215. Each has all variants excluded, so the set membership test is independent of residue representative selection. All other patterns are retained. Both filters apply at the original scalar profile selection stage, not at the forest branch level. The complete earlier-pair and alternative-profile search is retained. No extra assumptions are introduced in either orientation of strict or both-edge profiles.

[New wrapper](../code/rank-seven-projective-window-support-replay.cjs) retests the one former E3,D2,F13 first witness, preserving seven previous fine branches verbatim. 1,902 completion calls,154 splits,1,891 edges. There are seven adjacent primitive and18 one-line excluded profile visits (repetitions counted). The affected branch survives but now first admits the strict middle-essential J2,L1, base δ relaxation. All eight affected obligations now have only three recorded first-witness classes: three strict base η J2,L1, two strict base δ J2,L1, and three one-line dominated base δ m2,n7. Alternative witnesses may appear if these classes are closed later.

**Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint216](../tables/rank-seven-three-chain-checkpoint-216.json) has one affected shape, four modes and eight obligations. Other 40 shapes,222 modes,4,233 obligations preserved. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-214.json code/rank-seven-projective-window-support-replay.cjs`.


## 217. Higher off-edge multiplicity terminal obstruction and the triple-return corridor (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `4e4c3e4291e970513edf19b9e8a4590f566ea526`.** Inspected all764 active account records (19 ordinary project chats, one Work, no supported sends). Checked THEORY.md, both topical indexes, consolidation README, reciprocal canonical §§146,148,157,167,210–216, earlier rank-six proof packet, strict-depth recurrence and active checkpoint216. §213 treats a single essential off-edge letter and §215 explains its window's automatic vanishing at triple returns. **Strict extension:** compare several copies of that letter against all lower and higher multiplicities, obtaining an explicit finite rational depth corridor even when every single-copy terminal digit is zero.

### Multiplicity-separated leading digit

Let P's on-edge part have primitive grid g, depth slope a per grid unit, residual polynomial W(X) of degree E; its constant term is1 and all nonconstant grid coefficients have the corresponding exact depth. Let the only off-edge letter be (v/p^b)Z^η, where 0<η<Eg and b<aη/g. Put R=1/W over F_p, and suppose H=PQ is p-integral through the product prefix and H(0)=1. Fix a positive integer l. Assume the **strict lower-multiplicity gap conditions**

```
h b > a floor(hη/g)   for all 1≤h≤l.
```

For any j≥0 with T=jg+lη below the product degree,

```
p^(aj+lb) Q_T ≡ (−v)^l [X^j] R^(l+1) mod p.
``

Proof: expand the inverse in powers of the off-edge letter, leaving l'+1 on-edge inverse factors and a coefficient of H. With l'<l, any grid index ℓ satisfies ℓ≤j+floor((l−l')η/g); the gap condition with h=l−l' forces aℓ+l'b<aj+lb. If l'>l, then ℓ≤j−ceil((l'−l)η/g), and strict off-edge slope likewise forces aℓ+l'b<aj+lb. At l'=l, only ℓ=j can attain aj+lb, requiring H index0. All other residual terms are p-integral after scaling and vanish modulo p. The surviving coefficient comes from the l-th inverse expansion term with sign (−v)^l, proving the identity. It permits zero leading digits when the grid index is not represented, and is valid for arbitrary p-integral H, not merely binary. A nonzero digit below the Q cap forces a fractional support position; above its cap but below product degree it is impossible. The gap conditions for all h≤l are essential; knowing the one-copy gap alone is insufficient.

### Ternary m2,n7 triple-return restriction

In the remaining middle-essential base δ dominated endpoint profile m2,n7, write g=δ, e=2g, f=7g, 1<r=η/g<2 and a<b<ar. The sole compatible residual signs have u=1,w∈{1,2}, so W=1+wX+X²=(1−ρX)² for ρ=w over F₃ (−2ρ=ρ). The single-copy terminal digits vanish because this is k=3 in §215. Choose l=4. Then R^5=(1−ρX)^−10, whose coefficients at j=0,1,2,3,4 equal ρ^j modulo3: by Lucas, binom(9+j,9)≡1 for these j (indeed for 0≤j≤8). For every r∈(1,2) choose the integer j=max(0,floor(7−4r)+1). It lies between0 and3, and 7<j+4r≤8<9. The four-copy terminal is absent but its digit is nonzero whenever the four lower-multiplicity gaps hold. Therefore a necessary restriction is

```
b/a ≤ max { floor(r), floor(2r)/2, floor(3r)/3, floor(4r)/4 }.
```

For 1<r<5/4 the right side is exactly1, contradicting essentiality b>a. Hence **η≥5δ/4**. On the successive half-open intervals starting at 5/4,4/3,3/2,5/3,7/4 and ending at2, the right side is respectively 5/4,4/3,3/2,5/3,7/4. The bound includes the exact rational walls (there it may not improve the strict original slope). It is only necessary: neither the residual intervals nor matching scalar profiles are claimed attainable. This establishes a restriction independent of the depth scale for the three currently recorded m2,n7 first witnesses. The strict two-fraction J2 branches are not covered by the common-edge hypothesis.

[Exact multiple-off-edge replay](../code/rank-seven-multiple-off-edge-terminal-replay.cjs) verifies 6,512 terminal coefficients across 820 prime-rational fixtures, with 2,626 nonzero digits, including238 canonical m2,n7 profiles and476 nonzero fourth-copy terminal tests. The finite controls use arbitrary integral H prefixes, multiple primes and different geometric positions; the proof above covers every depth. Geometry transfer pending; checkpoint216 remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.


## 218. Triple-return interior fractional stripe and exact geometry transfer (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `d8193c20c05b5036cce8abc32b6662a7c191d9fb`.** Checked THEORY.md, both indexes, consolidation README, canonical §§167,211–217, checkpoint216, original one-line catalogue, multi-copy recurrence source and shared support screen. §213 proves the shifted terminal, §217 extends it to interior support; §167 supplied only the initial off-edge target. **Strict extension:** exploit the whole mandatory single-copy interior stripe in the m2,n7 triple-return profile, and transfer it together with the proven four-copy ratio bound.

Let δ=g, e=2g, f=7g, and η∈(g,2g), with a<b<aη/g. As in §217, compatible W=(1−ρX)² in F₃, ρ∈F₃×. The single-copy version of the interior coefficient formula at T=jg+η gives the digit −v [X^j](1−ρX)^−4. For j=0,…,5 these coefficients equal ρ^j binom(j+3,3), with binomial residues 1,1,1,2,2,2 respectively. Every digit is nonzero, and each T<7g. Thus all **six** distinct positions η+jg (0≤j≤5) must be actual collected fractional deficits of Q, at exact positive depth ja+b. The original edge positions jg cannot coincide with them since η/g is nonintegral; essentiality and strict off-edge depth also rule out equality with an edge generator. This is a stronger requirement than merely the six-term edge support plus the single off-edge η. The last two digits j=6,7 vanish as already proved, so nothing is inferred there. Together with the four-copy theorem impose η≥5g/4. No unproved constraints on the p-adic depth corridor are inserted into the geometry.

[Replay extension](../code/rank-seven-multiple-off-edge-terminal-replay.cjs) independently checks all twelve mandatory interior digits and the retained zero terminal digits for both residue pairs; all previous 6,512 recurrence checks remain unchanged. The [shared screen](../code/first-fractional-reverse-closure-replay.cjs) includes the additional five targets only in the guarded middle-essential base δ, dominated D1,E2,F7 profile (its earlier η target is already present). Use exact linear inequality 4η−5δ≥0 in the same profile. All other profiles and all earlier-pair alternatives remain available.

[Wrapper](../code/rank-seven-triple-return-interior-stripe-replay.cjs) retests all three recorded m2,n7 first witnesses; the five existing strict first witnesses are preserved verbatim. 4,919 completion calls,375 splits and4,886 edges. The added triple-return stripe is visited three times; no old recorded m2,n7 witness survives it. However all three branches have alternative strict J2,L1 base δ relaxation witnesses, so none of the distinct geometric obligations closes in this pass. The finite first-witness menu has narrowed to **only** two classes: three strict middle-essential J2,L1 base η and five strict middle-essential J2,L1 base δ. This is a list of first compatible relaxations, not an exclusivity assertion for actual geometries.

**Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint218](../tables/rank-seven-three-chain-checkpoint-218.json); one affected shape/four modes/eight obligations, others40 shapes/222 modes/4,233 untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-216.json code/rank-seven-triple-return-interior-stripe-replay.cjs`.


## 219. Strict middle-essential smallest-winner terminal classification at J2,L1 (2 January 2027 UTC)

**Literature synthesis / same-idea audit at `fc24b3dfaf3d63482387c5dcb69fbdd2f4ccea29`.** Read THEORY.md, both indexes, consolidation README, canonical §§162,167,194,202–209,217–218, existing strict terminal code and checkpoint218. Granville's [Binomial coefficients modulo prime powers](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/granville.pdf), introduction and §1, develops the classical Kummer/Lucas valuation and residue rules. The small multinomial digits here follow directly from factorials, not an asserted novel congruence. §167 gives the strict lower-winner stripe, but the later J2 terminal closures apply only to an **integral** fourth coefficient, not this all-fractional chain. **Strict extension:** exact first-terminal classification for the strict largest local slope at the smallest fraction, using the earliest competing lower word, rather than assuming the terminal competitors already occur at equality.

Let P have exactly the nonconstant letters δ,η,e with ternary depths q,l,h and 3-unit numerators w,v,u respectively. Suppose

```
0<δ<η<e≤2δ,   f=2e,
l>q floor(η/δ)=q,
q/δ>l/η,  h/e>q/δ.
```

These are §167 strict middle-essential base δ with J2,L1, and Q has degree f while H=PQ has constant1 and integral coefficients below3e. In particular q≥2: l≥q+1 but l<qη/δ<2q. Also h>l. Write T=2e+δ and U=2h+q−1. The two-endpoint plus one-δ word has nominal depth U+1 and multinomial coefficient3, hence its actual leading digit at depth U is −u²w. Every other two-endpoint word below or at T has depth at most2h<U, since η>δ. All words with fewer than two endpoints have nominal depth **strictly** less than 2h+q by the strict upper slope at e; indeed at one endpoint their depth is bounded by h+(e+δ)q/δ, and at zero endpoints by (2e+δ)q/δ. Since depths are integers, they have nominal depth ≤U. These are uniform estimates, not only for words with zero integral slack.

### Interior e<2δ: five exact cancelling cells

With one endpoint, the remaining length is <3δ, so at most two lower letters occur. If there are exactly two, the relevant multinomial is3 or6, and any nominal depth≤U loses at least one ternary valuation; if there are fewer, their nominal depth≤h+l<U. Thus no one-endpoint word contributes at depth U. A pure lower word (b copies of δ,c copies of η) uses at most four letters. With ≤2 letters its depth is below U. Among three letters only the all-identical counts have unit binomial coefficients, and 3q<U; among four letters only c=2 has a factor3. Therefore the only potentially competing pairs are

```
(b,c)∈{(0,3),(4,0),(3,1),(1,3),(0,4)},
bq+cl=U,   bδ+cη≤T.
```

If there are none, T has the unique nonzero digit −u²w, hence cannot be absent from Q. Otherwise choose the earliest exponent among those pairs. Equal nominal depth of two distinct pairs implies that their exponents differ, since l/q<η/δ: explicitly bδ+cη=(U/q)δ+c(η−lδ/q), strictly increasing in c. Thus the earliest pair is unique. Its exponent is >2e since its depth U>2h cannot fit within 2e on the smaller slope. If its exponent is <T, it has a unique nonzero leading digit at that earlier terminal (all higher-depth words and the two-endpoint δ word are unavailable). The integral H slack cannot provide another leading contribution; any other pair with depth U starts later. This contradicts the cap. Hence the earliest competing pair must satisfy the **exact equality**

``
bδ+cη=2e+δ,   bq+cl=2h+q−1.
```

There are only two tying effective-depth words at T, both with zero slack, and their sum must vanish modulo3. For (0,3) this requires v=−w; for (4,0) and (0,4), w=1; for (3,1) and (1,3), v=1. The endpoint residue u² is1 here. Combining the two equalities gives the depth reserve

```
2(h−qe/δ) + c(qη/δ−l) = 1.
```

In particular the endpoint's strict excess is ≤1/2, and for c>0 the lower slope gap is <1/c. The geometry disjunction is therefore exactly five necessary rational lines (not assertions of actual existence). The c=0 line gives 2e=3δ. The earlier terminal argument is crucial: merely allowing a lower word with exponent≤T would miss all these exact equalities.

### Boundary e=2δ

Here h≥2q+1. For one endpoint and three lower letters only three copies of δ can fit; their multinomial is4, a unit. This word reaches depth U exactly only if h=2q+1; if h is greater, all one-endpoint words are strictly below U. All zero-endpoint words have depth≤5q<U. Hence the unique possible tie has h=2q+1 and leading digit −u²w+4u w³, requiring u=1 modulo3. It contributes the sixth necessary geometric line  e=2δ. No fractional depth case with q=1, or strict larger-winner η, receives these conclusions.

[Exact earliest-terminal replay](../code/rank-seven-strict-middle-smallest-terminal-replay.cjs) compares the predicted scaled digit at the earliest terminal with an independent exact prime-rational inverse recurrence for14,942 random admissible integer parameter fixtures and arbitrary integral H prefixes:136 early-terminal contradictions,11,057 interior unique terminals,662 interior ties and3,087 exact-boundary cases including2,467 possible boundary ties. The five possible pure-lower count types all occur in the local controls;1,611 tie residues cancel (necessary local compatibility only, not actual full factor pairs). The algebraic proof holds uniformly at all depths and positive exponent ratios. Geometry transfer of the six lines into the five recorded base-δ strict first witnesses is pending. Checkpoint218 remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.


## 220. Smallest-winner interior support and six-line transfer (2 January 2027 UTC)

**Literal-one synthesis / same-idea audit at `d83b7747fbce37f9cec2af1face74b3aef921f25`.** Checked current THEORY.md, both topical indexes, consolidation README, canonical §§167,202–209,217–219, exact J2 terminal source, common screen and active checkpoint218. §219 proves six necessary geometry lines; §167 contains only strictly maximal local slope stripes and does not force the mixed interior lower target across e. **Strict extension:** the terminal depth reserve forces a new mixed fractional target on every interior line, and another pure target on the half line. Transfer both while retaining all scalar alternatives.

In the assumptions of §219, for the five interior lines e<2δ, one has h≤qe/δ+1/2<2q+1/2, so the integer h satisfies h≤2q. Together with l>q this implies h<q+l. At t=δ+η we have e<t<2e and t<3δ. The unique highest-depth word is one δ and one η, depth q+l and leading digit 2wv≠0 modulo3. It is unique because two δ have smaller depth, two η do not fit, three lower letters do not fit, and one endpoint can be accompanied only by integral H slack (t−e<δ); its depth h is strictly smaller. Hence Q has the extra collected fractional target δ+η at exact depth q+l. This new label is distinct from δ,η,e,e+δ and 2e: it is strictly between e and e+δ and below 2e. No such blanket claim is made on the e=2δ boundary, where h=2q+1 and l=q+1 can tie.

On the interior c=0 line 2e=3δ and 2h=3q+1 with q≥2, so h<2q. At 2δ the pure double-δ word has depth2q and digit w²≠0. All other words have smaller depth (η or e followed only by integral slack) or do not fit, giving another mandatory collected fractional target 2δ. It is distinct from the preceding targets and from δ+η, since η>δ. [Expanded exact terminal replay](../code/rank-seven-strict-middle-smallest-terminal-replay.cjs) verifies662 mixed stripe digits and417 half-line pure stripe digits in addition to the unchanged14,942 terminal controls.

### Exact disjunction transfer

[New wrapper](../code/rank-seven-strict-smallest-line-support-replay.cjs) retests the five recorded strict middle-essential base δ J2,L1 first witnesses. Use the e=2δ boundary without an extra target, and separately all five §219 interior equalities (b−1)δ+cη=2e with e<2δ. The [guarded screen](../code/first-fractional-reverse-closure-replay.cjs) appends δ+η on each interior hypothesis, and 2δ on c=0 only. No residue or depth constraint is incorrectly encoded as a geometric inequality. In each retained relaxation record its first terminalLine for future case analysis. All earlier-pair choices, alternative profiles, prior closed filters and other orientations remain in the search.

Exact replay:9,702 completion calls,732 splits,9,637 edges. Five boundary tests,10 interior line tests and four interior first witnesses. No additional fine or first-fractional obligations close yet. Among the five affected base-δ first witnesses their necessary first line now is e=2δ (one), (b,c)=(0,3) (one), or (3,1) (three). Three pre-existing strict base η J2,L1 first witnesses remain unchanged. This is only a first relaxation menu; other lines may replace these upon stronger restrictions. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint220](../tables/rank-seven-three-chain-checkpoint-220.json); one affected shape/four modes/eight obligations, other 40 shapes/222 modes/4,233 obligations untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-218.json code/rank-seven-strict-smallest-line-support-replay.cjs`.


## 221. Strict middle-essential larger-winner earliest terminal disjunction (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `0a1c1907337109b702626506e35a6c62a663247e`.** Inspected all764 account records,19 ordinary project chats, one Work, zero supported sends. Checked THEORY.md, both topical indexes, consolidation README, canonical §§162,167,194,202–209,219–220, both exact J2 terminal dependencies and checkpoint220. §219 handles the smallest fraction as the strictly winning lower slope; it does not cover the other orientation, and §167 only proves its strict stripes. **Strict extension:** classify every possible earliest competitor to the J2 terminal in the larger-winning orientation by exact effective depth, derive a finite geometric line disjunction even when an earlier terminal can have multiple ties, and explicitly retain those ties rather than incorrectly applying the smallest-winner proof.

Let P have exactly letters δ,η,e, depths q,l,h and unit numerators w,v,u in F₃, with 0<δ<η<e≤2η, f=2e, l/η>q/δ and h/e>l/η. Then l≥2 (q≥1 and l>qη/δ>q). Write T=2e+η, U=2h+l−1; H=PQ is integral below3e with H(0)=1. The two-endpoint one-η term has nominal depth U+1 but multinomial3, giving the effective digit −u²v at T. All words with fewer than two endpoints have nominal depth strictly less than 2h+l by the upper bound l/η on lower slopes, hence ≤U. Other two-endpoint words can use only δ letters, since one η consumes the full leftover length at T. Their nominal lower depth is ≤floor(η/δ)q<l; hence total nominal depth≤U. The two-endpoint term without any lower letters has depth2h<U. Consequently every effective-depth-U competitor except the specified terminal word must have nominal depth U and a multinomial not divisible by3.

### Finite candidate list and earliest exponent

Enumerate all triples (a,b,c) with a∈{0,1,2}, b,c nonnegative integers satisfying

``
a h+b q+c l=U,
a e+b δ+c η≤T,
3 ∤ multinomial(a+b+c; a,b,c).
```

Here a counts endpoints, b the small lower letter and c the winning lower letter. Use b=(U−ah−cl)/q and c≤5, since T≤5η. Every such exponent t exceeds2e, by the strict largest endpoint slope and U>2h, while T<3e. If the list is empty, T has unique nonzero scaled digit −u²v, a contradiction. Otherwise take its earliest exponent t₀≤T. At t₀ the depth-U digit is exactly the sum over triples at t₀ of their signed unit multinomial products (−1)^(a+b+c) u^a w^b v^c; include the additional −u²v precisely if t₀=T. All these leading words have zero slack at the earliest index; any other word loses positive depth or is unavailable. Integral H coefficients cannot add another depth-U contribution from an earlier position. The scaled digit must be zero. This is a complete necessary first-terminal test, not a sufficient factorization condition.

Within fixed a, fixed nominal U makes the exponent an affine strictly increasing function of b:

``
t = Uη/l − a(hη/l−e) + b(δ−qη/l).
```

Thus there is at most one earliest triple per endpoint count. At t₀<T a single earliest triple is impossible; an earlier tie between distinct counts is genuinely possible at the local relaxation level. If two endpoint counts a₁>a₀ tie, then b₁>b₀ by the displayed relation, and c₀−c₁≥a₁−a₀+1 because h>l and q>0. An early tie between a=1 and a=2 alone cannot occur: the a=2 competitor has c₂=0, so the a=1 competitor needs c₁≥2. For c₁=2 the multinomial is divisible by3 (the a=1 and c=2 base-three units already carry); c₁≥3 cannot fit strictly below T since e+3η≥T. Therefore every earlier tie includes an a=0 word. Its c₀≤4 because t₀<T≤5η. These statements include the possibility that several candidates tie at exactly T, without assuming the residue sum nonzero there.

### Finite geometric disjunction independent of depth

Suppose the opposing support cap is M. The pure δ words jδ<η have exact depth jq and nonzero digit, since no other positive P letter fits and all other words have lower depth. All lie below the Q cap and, with its constant, imply ceil(η/δ)≤M, hence η≤Mδ. In particular any candidate has b≤5M. The necessary geometric relation is one of the following types:

* A terminal equality (2−a)e=(c−1)η+bδ with a∈{0,1,2}, 0≤c≤5, 0≤b≤5M and a unit multinomial; exclude the tautological terminal special word (a,b,c)=(2,0,1), which has the wrong nominal depth. At a=2 only c=0,b>0 is possible. At a=1,c=2 loses the digit; c=3 forces e=2η and b=0. For a=0,c=5 likewise forces e=2η and b=0.
* An earlier equal-depth tie of a=0 with a∈{1,2}: a e+Bδ=Cη, with B=b_a−b_0>0, a+1≤C≤4 and B<(C−a)M (since e>η). At a=2 only C=3,4 are possible.

These are finite necessary linear relations at every depth, with at most M=24 in the affected atlas. They are deliberately conservative: geometry transfer can impose the whole finite menu, but the nominal depth equations and signed residue tests must still be checked if any scalar claim is made. The earliest exponent being strictly before T is not enough to exclude a tied competitor family. This correct distinction is the reason the larger-winning orientation needs a different disjunction from §219.

[Exact larger-winner replay](../code/rank-seven-strict-middle-larger-terminal-replay.cjs) verifies the first-terminal digit using independent integer-scaled recurrence for14,000 random admissible integer fixtures with arbitrary integral H. 12,245 unique designated terminals without competitors,152 unique earlier contradictions,13 earliest ties (six a0/a1, seven a0/a2),1,590 earliest-at-terminal cases;768 local residue sums cancel. No fixture is labeled a full factorization. The theorem is uniform and its finite candidate menu does not rely on random samples. Transfer pending for the three recorded base-η witnesses; checkpoint220 remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.


## 222. Larger-winner pure and mixed support line atlas (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `54f413f8430b405466e4f6d7acfa55483f24936c`.** Checked current THEORY.md, both indexes, consolidation README, canonical §§167,219–221, active checkpoint220, exact larger-winner code, prior wrapper and shared screen. §221 gives the finite relation disjunction and already proves the pure δ prefix. **Strict support extension / exact transfer:** use the other four compulsory strict-profile targets to improve the position bound, branch the exact pure prefix length and force the mixed lower target where it lies below e. Preserve all possible earlier ties and alternative profiles; no scalar existence claim.

In §221 base η, let k=ceil(η/δ)−1. The pure δ stripe jδ for j=0,…,k is compulsory by the unique pure word argument. §167 strict J2,L1 also requires η,e,e+η,2e at exact fractional depths (all distinct, larger than the pure prefix). The four additional positions imply k+1+4≤M, hence η≤(M−4)δ. In the active affected shape M=24, giving η≤20δ. If e>δ+η, then t=δ+η admits the unique greatest-depth lower word one of each, depth q+l; pure δ words have depth≤q(1+floor(η/δ))<q+l by essentiality, two η and endpoint letters do not fit, so digit 2wv≠0. Thus δ+η is an additional required Q target in this strict high cell. No such claim is made when e≤δ+η.

### Complete finite line/cell transfer

Generate the §221 geometric menu using M'=M−4. For terminal equality write (2−a)e−bδ+(1−c)η=0 with 0≤c≤5−2a, 0≤b≤(5−2a−c)M'. These bounds follow from e≤2η; retain only unit multinomials using the base-three digit sum criterion. At a=2 require b>0,c=0; at a=1,c≥2 exclude c=2 by carries and replace c=3 by the explicit e=2η boundary; c=5 at a=0 is the same boundary. Trivial or geometrically impossible zero-b candidates are omitted. Add all earlier-tie lines a e+Bδ−Cη=0 with 1≤a≤2, a+1≤C≤4, 1≤B<(C−a)M'. Primitive integer normalize each line and remove duplicates. The resulting conservative menu has415 lines for M'=20; it contains all necessary relations, not just those with observed scalar witnesses.

For each line branch k=1,…,M'−1 with kδ<η≤(k+1)δ and distinguish e≤δ+η versus e>δ+η. [Wrapper](../code/rank-seven-strict-larger-line-support-replay.cjs) uses exact rational interval comparisons in the one variable η/δ to skip provably empty cells: if the e coefficient is nonzero, substitute the linear expression for e/δ and intersect the resulting half-lines with (k,k+1]; otherwise require the vertical line's exact ratio. Then pass the actual line, inequalities and strict-profile data to the full support screen. The [screen](../code/first-fractional-reverse-closure-replay.cjs) requires all pure jδ up to k (j=1 already present) and the extra mixed target in the high cell only. No depth or residue conditions are converted to guessed geometry. [Line catalogue controls](../code/rank-seven-j2-larger-line-catalogue-controls.cjs) verify coverage of 1,602 sampled candidate-bearing scalar fixtures (1,594 terminal and eight earlier ties) and 93,264 direct exact integer geometry-cell inclusions. [Expanded scalar replay](../code/rank-seven-strict-middle-larger-terminal-replay.cjs) additionally checks81,878 pure prefix digits and10,392 mixed high-cell digits, with all original14,000 terminal checks unchanged.

Reconsider all three recorded strict base-η first witnesses, retaining the five base-δ witnesses verbatim. 9,415 completion calls,927 splits,9,139 edges;147 feasible line/cell preliminary tests,99 in the high cell, three compatible first witnesses. Each's first relation is **2e+η=14δ, 3δ<η≤4δ, e>δ+η** (k=3 and high); these are recorded explicitly. This may not be the unique compatible line. No distinct geometric obligation closes yet, but all three earlier unconstrained winning-larger first witnesses have been reduced to a concrete first cell. Other recorded classes remain one e=2δ, one (0,3), and three (3,1) in base δ. **Global frontier remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint222](../tables/rank-seven-three-chain-checkpoint-222.json), one affected shape/four modes/eight obligations, others40 shapes/222 modes/4,233 untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-220.json code/rank-seven-strict-larger-line-support-replay.cjs`.


## 223. Pure-fourteen larger-winner line forces a short unit prefix (2 January 2027 UTC)

**Literature synthesis / same-idea audit at `18f8686935da604f288d759fa144e0e924c2e586`.** Checked THEORY.md, both indexes, consolidation README, canonical §§167,194,202–209,221–222, current line menu, exact inverse recurrence and checkpoint222. Granville's prime-power coefficient rules (source linked in §219) are the background for the few small multinomial valuations used below. §221 yields the pure-fourteen terminal candidate, and §222 records it as the first compatible geometry in all three high-base witnesses. **Strict extension:** retain its actual depth equality and use an earlier pure-grid terminal to reduce all admissible depths to a single affine family with an obligatory short binary prefix and two fresh fractional positions. Other terminal and earlier-tie relations remain distinct disjuncts and are not assumed to satisfy this depth equality.

### Scope and exact depth constraints

Write δ=g, r=η/g, e/g=(14−r)/2, with 3<r≤4 and e>η+g. The last inequality gives r<4. Retain strict larger-winning lower slope l/η>q/g and h/e>l/η and the pure14δ terminal competitor from §221, which requires nominal depth matching

``
2e+η=14g,  2h+l=14q+1.
``

This line is unique to the (a,b,c)=(0,14,0) terminal candidate in the normalized geometry catalogue: earlier-tie lines have the opposite sign on the small-letter coefficient, and a=1 terminal relations cannot normalize to its primitive coefficient2 on e and coefficient1 on η. Thus if this candidate is used, its depth equality may be retained without imposing it on other disjuncts. Let ε_l=l−qr and ε_h=h−q e/g. Both are positive and 2ε_h+ε_l=1. Moreover strict top slope gives ε_h/(e/g)>ε_l/r, so ε_l<r/14. Consequently 3q<l≤4q−1 (l odd from the depth equation; the strict reserve makes l<4q+1), and 2h≤11q.

### Earlier terminal at 11g

The degree of Q is f=14g−η<11g and 11g<3e. We examine depth 11q at t=11g. The pure δ word has unit digit (−w)^11=−w modulo3. For two endpoints the leftover is η−3g∈(0,g), so only the bare endpoint pair can compete, at depth2h, equal to11q only when l=3q+1. For one endpoint and no η, at most five δ fit and h+5q<11q. With one endpoint and one η, at most two δ fit; h+l+2q≤11q with equality only when l=4q−1, and that multinomial is12, so its effective depth drops. Two η with one endpoint exceed11g.

With no endpoint, one η allows at most seven δ, with depth l+7q<11q. Two η allow at most four δ if r≤7/2, else at most three; the depth is ≤11q in the former (2ε_l<1), and strictly less in the latter. Equality in the former must use four δ, whose multinomial is15 and hence loses the digit. With three η, at most one δ fits. When one δ fits, r≤10/3 and 3ε_l<1 gives 3l≤10q; equality 3l=10q is impossible since it forces l even, contradicting the depth parity. With no δ and three η, possible only for r≤11/3, the same reserve gives 3l≤11q. If equality holds, q is a positive multiple of3 and r<11/3 but r>7/2 (use ε_l<r/14 and q≥3). Then 3η lies strictly between f and11g, and the pure triple-η word has a unique nonzero digit at depth11q **at that earlier terminal**. The endpoint pair cannot tie because l=11q/3 is not 3q+1 for any integer q. All other words just analyzed are strictly lower effective depth or require exponent11g. Four η exceed11g. This gives a contradiction when 3l=11q; otherwise the triple-η word cannot cancel the pure11δ digit.

Thus the only compatible case is

``
l=3q+1, h=11q/2, q even,
(3q+1)/(q+1/14)<r<3+1/q.
``

Set s=η−3g. Then 0<s<g/q<g (indeed q≥2). The tied depth-11q digit at 11g is −w + u² H_s = −w+H_s modulo3. It must vanish, so the canonical binary prefix condition H_s∈{0,1} forces w=1, H_s=1. Here binary H below product degree is essential; for arbitrary p-integral H only its residue is forced. Since s<g, Q_s=H_s=1 gives an actual collected unit prefix. For j=1,2, the index jg+s is less than η, and its exact leading digit is (−w)^j H_s at depth jq: only j copies of δ can attain that depth, with remaining integral H index s. This forces **two additional distinct fractional deficits g+s,2g+s**, strictly between the pure δ stripe positions, in addition to the positive unit s. They do not coincide with η, e or the existing mixed target η+g. The unit prefix cannot be identified with either fractional position.

[Exact pure-fourteen replay](../code/rank-seven-pure-fourteen-terminal-replay.cjs) tests the earlier-terminal digit and the prefix relation over525 valid random or targeted integer depth/geometric fixtures, including22 earlier unique triple-η terminals,418 unique grid terminals and85 prefix ties;27 binary ties cancel and94 compulsory interior digits are verified, with63 specifically constructed compatible-depth profiles. The algebraic argument supplies the all-depth result, not extrapolation from these samples. Transfer must be guarded to the pure-fourteen line only, retaining every other §221 line and all earlier-pair choices. **Checkpoint222 unchanged:**41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.


## 224. Pure-fourteen prefix and interior support transfer (2 January 2027 UTC)

**Literal-one synthesis / same-idea audit at `6381a6e615b9731f565654166e7b03a1c1269ea9`.** Checked THEORY.md, both indexes, consolidation README, canonical §§221–223, active checkpoint222, exact pure-fourteen code, common geometry screen and prior line wrapper. §223 proves the scalar depth family, positive unit and two fractional targets only for the pure-fourteen line in k=3 high cell. **Strict support transfer:** enforce the exact consequences with explicit prefix omissions and guarded target labels, while leaving every other line/cell and earlier pair available.

On normalized line 2e+η=14δ, with pureCount=3 and e>δ+η, §223 yields even q≥2 and s=η−3δ with 0<s<δ/q≤δ/2. Thus add exact strict inequality 2η<7δ, targets η−2δ and η−δ (the fractional labels δ+s and2δ+s), and an actual positive collected unit prefix at s. [Common screen](../code/first-fractional-reverse-closure-replay.cjs) augments the existing strict larger-winner targets only under the pure-fourteen guard (base η,J2,L1,k3, high). First test with the new bound and two mandatory fractions, then if necessary enumerate a nontrivial opposing omission O with η−3δ exactly equal to its numerical deficit; mark that omission as a collected prefix unit for the existing exact screen. No h,l,q depth constraint is directly asserted as a geometric equality. The same line outside the specified cell, and different terminal candidate lines, retain all previous hypotheses and are not subjected to this prefix theorem. The earlier scalar line atlas, pure and mixed prefixes, earlier-pair and residual profile alternatives all remain active.

[Wrapper](../code/rank-seven-pure-fourteen-prefix-support-replay.cjs) retests the three former pure-fourteen first witnesses. All three preliminary tests already fail after adding the strict ratio and two fractional targets, so no explicit unit omission loop is needed in this pass. Thus all three prior first scalar relaxations are removed. However each has a different surviving compatible first relay among the retained menu: **2e+η=15δ, 3δ<η≤4δ, e>δ+η**, rather than the former 14δ line. This is the first compatible relaxation only, not a uniqueness or new factorization claim. The other five recorded base δ first witnesses are unchanged. Totals:9,460 completion calls,930 splits,9,175 edges,156 larger-winner line/cell and105 high-cell visits. No separate first-fractional branch closes in this pass. **Global frontier remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint224](../tables/rank-seven-three-chain-checkpoint-224.json); one affected shape/four modes/eight obligations, other40 shapes/222 modes/4,233 obligations untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-222.json code/rank-seven-pure-fourteen-prefix-support-replay.cjs`.


## 225. Pure-fifteen larger-winner line: short-prefix disjunction and two exceptional walls (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `50fcf8c35606db345f839e897e872dedf69ee7c2`.** Inspected all764 account records,19 ordinary project chats, one Work, zero supported sends. Checked THEORY.md, both indexes, consolidation README, canonical §§219–224, pure-fourteen proof and recurrence, line-wrapper provenance and checkpoint224. §223's short-prefix conclusion applies to the pure-fourteen line, not this subsequent pure-fifteen relation. **Strict extension:** classify the next exact pure terminal relation using its own depth equality, preserving exceptional earlier ties and deriving three new fractional prefix shifts off the pure grid.

### Depth reserve and earlier grid terminal

Use strict larger-lower winner hypotheses of §221 with δ=g, r=η/g∈(3,4], e>η+g, e≤2η. The line 2e+η=15g uniquely arises in the normalized line menu from terminal candidate (a,b,c)=(0,15,0) (not an earlier-tie line or another terminal count); its actual depth relation is 2h+l=15q+1. As in §223 write ε_l=l−qr>0 and ε_h=h−qe/g>0. Then 2ε_h+ε_l=1 and strict top slope gives ε_l<r/15. In particular r=4 is impossible by integrality of l, so 3<r<4 and 3q+1≤l≤4q. Put D=l−3q∈[1,q], then 2h=12q+1−D, so D is odd. The opposing cap f=15g−η lies between11g and12g; T=12g is strictly below product degree and is an absent terminal.

At T examine depth12q, whose pure δ digit is (−w)^12=1. Two endpoints permit no further lower letter and have depth2h≤12q, with equality iff D=1. With one endpoint and no η, at most six δ fit; h+6q≤12q, equality iff D=1, with multinomial7 a unit. With one endpoint and one η at most two δ fit, giving h+l+2q≤(23q+1)/2≤12q, equality only possibly q=1 but the multinomial12 then loses a ternary digit. One endpoint plus two η exceeds T. For no endpoint, one η permits at most eight δ with depth≤12q; equality requires l=4q and eight δ, whose multinomial9 loses. Two η allow at most five δ for r≤7/2 (2ε_l<1 gives 2l≤7q), else at most four; equality uses the respective multinomials21 or15, both divisible by3. Three η allow at most two δ; for b=2,1,0 the respective geometric bounds r≤10/3,11/3,4 and 3ε_l<1 give depths≤12q. The possible equality data are (b,l)=(2,10q/3),(1,11q/3),(0,4q), all with unit multinomials. The middle option is excluded by D odd (11q/3 requires q divisible by3, giving D=2q/3 even). Four η do not fit.

Thus if D>1, every competing depth12q word is either the pure lower triple with two δ when l=10q/3, or the pure triple η when l=4q. Both occur strictly earlier than T but strictly after f: from ε_l<r/15 and the displayed l/q values one has respectively r>13/4 or r>15/4. The former requires q≥3, the latter q≥1. These competitors are distinct cases and unique leading digits at their earliest index, while the endpoint pair has smaller depth. Hence they contradict the degree cap; if neither occurs, T itself has a unique nonzero pure-grid digit. It follows that **D=1, l=3q+1, h=6q** for every surviving profile of this pure-fifteen disjunct. In particular s=η−3g satisfies 0<s<g/q and e=6g−s/2.

### Shorter terminal, conditional exceptions

With D=1 the two-endpoint word at f has full depth12q. The next one-endpoint six-δ word is at t₀=e+6g=f+s/2 with unit multinomial7 and residue −u (since w^6=1). The only possible additional earlier depth12q candidates from the no-endpoint table have q=3 (two δ plus three η, t₁=2g+3η) or q=1 (three η, t₁=3η). Both have digit −v modulo3. In these exceptional cases t₁−f=4s−κg, where κ=1 for q3 or κ=3 for q1, and strict slope gives κg/4<s<κg/3. The upper bound also follows from s<g/q; the lower bound follows from ε_l<r/15. Thus t₁ is an absent terminal before12g. Let t=min(t₀,t₁), with t₁=∞ in nonexceptional profiles. The only depth12q contributions at t are the endpoint pair with residual H_(t−f) and the word(s) first reaching t. In F₃ the exact digit is

``
H_(t−f) − u 1{t=t₀} − v 1{t=t₁}.
```

If exactly one of t₀,t₁ attains the minimum, the binary prefix coefficient is forced to1 and the corresponding unit residue u or v is1. Thus define the positive unit prefix p as follows:

* Normal branch (including exceptional cases with t₀<t₁): p=s/2.
* Exceptional earlier branch: p=4s−κg, with κ=1 or3 and κg/4<s<2κg/7.
* Exceptional equal terminal: exact wall s=2κg/7 (r=23/7 or27/7). There the two-unit cancellation can permit H_p=0 or1 depending on residues; no unconditional positive unit is asserted.

In either non-wall branch 0<p<s<g. For j=1,2,3, jg+p<η=3g+s. The unique highest-depth words at those positions consist of j copies of δ and integral H_p=1, giving digit (−w)^j at depth jq. This forces an actual collected unit prefix p and **three distinct additional fractional deficits g+p,2g+p,3g+p**, all below η, none at a pure δ grid point. Other pure-fifteen geometric cells and all other candidate lines must remain available; this conclusion is guarded to current cell with actual pure15 depth equality.

[Exact pure-fifteen replay](../code/rank-seven-pure-fifteen-terminal-replay.cjs) verifies 907 scalar depth/geometric fixtures with binary integral prefixes:412 unique pure-grid cases,32 unique earlier cases,463 prefix cases including119 exceptional earlier,168 exceptional later and73 exact walls;140 residues permit local cancellation,116 force a positive unit,732 extra interior digit checks. Includes346 targeted parity and exceptional-wall fixtures. Finite tests supplement the uniform all-depth argument and do not claim actual factorization. Geometry transfer pending; checkpoint224 remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.


## 226. Pure-fifteen prefix and exceptional wall support transfer (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `2bd7298806c0bf78df1a387952c454b98e962c27`.** Inspected all764 account records,19 ordinary project chats, one Work, no supported sends. Checked THEORY.md, both indexes, consolidation README, canonical §§221–225, exact pure-fifteen controls, active checkpoint224, common support screen and pure-fourteen wrapper. §225 already proves the scalar conditional prefix and two wall alternatives; **strict support transfer** applies all its disjuncts, preserving earlier pairs and other geometric lines and reporting their actual first compatible replacement.

In the pure-fifteen line 2e+η=15δ, k=3 high cell, write s=η−3δ. Keep the normal prefix p=s/2 without extra geometric restrictions beyond positivity; for the two exceptional earlier profiles keep κ=1,3 and κδ/4<s<2κδ/7 and p=4s−κδ. These are a conservative union, not asserting that every s in the normal branch satisfies its actual scalar case. In every positive prefix branch require all three fractional targets jδ+p, j=1,2,3 and an actual collected unit prefix omission O=p. In the normal branch 2O=η−3δ; in the two earlier branches O=4η−(12+κ)δ. Both exceptional exact walls 7η=(21+2κ)δ are retained without asserting an additional unit. The other cells of this normalized line, and every other line, retain their previous conditions.

The [common screen](../code/first-fractional-reverse-closure-replay.cjs) appends those three exact fractional positions only on the guarded strict base-η J2,L1 k3 high branch, scaling all prior target vectors/specifications uniformly by the positive denominator D=2 in the normal case (D=1 otherwise). Every target is distinct from the earlier pure stripe and from the larger winner η since 0<p<s. The [wrapper](../code/rank-seven-pure-fifteen-prefix-support-replay.cjs) first checks additional targets and geometric restrictions, then loops certified unit omissions if still needed, and finally retains both wall equalities with no positive-prefix claim. All original previous scalar restrictions, geometric line cells and earlier-pair choices are available. This is a necessary support transfer, not scalar depth evaluation on guessed geometry.

Exact retest of the three former pure-fifteen first witnesses (five other recorded branches unchanged):25,429 completion calls,2,281 splits and22,000 edges;3,288 larger-winner line/cell visits including2,679 high-cell visits. All nine prefix preliminary tests and six wall tests fail; no explicit prefix enumeration is needed. So all three old pure-fifteen first relaxations are displaced. The new first compatible relation for each is **e=η+2δ, k=1 high**, which together with δ<η≤2δ and e≤2η forces the exact integer grid η=2δ,e=4δ. This is the recorded first relaxation, not a uniqueness claim; the full alternative menu is retained. All five strict base-δ first witnesses remain unchanged. **Global frontier again41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint226](../tables/rank-seven-three-chain-checkpoint-226.json) one affected shape/four modes/eight obligations; other40 shapes/222 modes/4,233 unaffected. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-224.json code/rank-seven-pure-fifteen-prefix-support-replay.cjs`.


## 227. Complete strict larger-winner 1,2,4 grid exclusion (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `62881ee58321e6076b42a12768d890af31f5a16a`.** Checked THEORY.md, both indexes, consolidation README, canonical §146 positive almost-unit numerator caps, §§162,167,193–209,221–226, independent integer-scaled recurrence and checkpoint226. §221 only required a terminal/earlier-tie line; after §§223–226 the three larger-winner first witnesses lie on the exact 1,2,4 grid. Prior strict J2,L2 or equal-slope exclusions concern different local slopes or an integral fourth coefficient. **Strict extension:** fully exclude the all-fractional strict larger-winner grid at every possible depth, by three terminal digits followed by positive numerator caps and a finite exact affine numerator table. Other grids and other line alternatives are untouched.

### Three depth terminal reductions

Set the primitive length g=δ, η=2g, e=4g, f=8g. In the canonical model write X=Z^g and

```
P=1+w/3^q X + v/3^l X² + u/3^h X⁴,
q≥1, l>2q, h>2l.
``

Numerators w,v,u are units at3, and by positivity and monic transport each coefficient is strictly between0 and1. Let H be the product, binary below degree12g and H0=1 in reciprocal notation. Inverse expansions at integer-grid labels use H_j=H_(jg); off-grid H terms cannot enter them. With Q capped at 8g, the three grid indices9,10,11 are all absent. The following leading digits are uniformly valid, independently of other integral H coefficients.

At 9g, use depth 2h+q−1. The two-endpoint plus one δ word has nominal depth one more and multinomial3, giving −u²w; the endpoint pair with residual H1 can tie only if q=1. With one endpoint the highest possible lower words have at most two η and residual δ; their maximum nominal depth h+2l+q loses one valuation in multinomial12 (counts1,2,1), and all smaller count words have lower nominal depth than the target (use h>2l and l>2q). Zero-endpoint words have depth≤4l+q<2h+q−1. Thus the digit is −u²w+1{q=1}u²H1. Absence implies **q=1,w≡1,H1=1** by binarity.

At 10g, use depth 2h+l−1. The two-endpoint plus η word gives −u²v, its monopole and δ alternatives lower (the two-δ multinomial6 loses one valuation and 2q<l). The one-endpoint plus three η word, multinomial4, ties only if h=2l+1; all other lower words have smaller depth since 2q<l. Zero-endpoint depth≤5l<2h+l−1. The leading digit is −u²v+1{h=2l+1}4u v³. Hence **h=2l+1,u≡1**.

At 11g with these depth relations, depth 2h+l=5l+2 is possible from two endpoints plus η and δ (multinomial12, divided by3) giving 4u²vw, and one endpoint plus three η and δ (multinomial20) giving −20u v³w. Two endpoints plus three δ tie precisely at l=3 (multinomial10), giving −10u²w³. All other two-endpoint contributions using integral H slack are below target; one-endpoint alternatives use at most two η and at most three δ, with depth≤h+2l+3<5l+2; zero-endpoint depth≤5l+1. Mod3 the sum under w=u=1 residues is 2v−1{l=3}. For l>3 it is nonzero; for l=3 cancellation forces v≡2. Since l>2q=2, this proves **q=1,l=3,h=7**, with residues w≡u≡1,v≡2. All statements are independent of the grid spacing and make no assumption on larger off-grid H support.

### Positive canonical numerator reduction and contradiction at 9g

The first numerator is exactly w=1 by 0<w<3 and its residue. The only possible integer numerator v is one of 2,5,…,26, and 1≤u<2187 with u≡1 mod3. From §167, Q has nonzero strict targets δ,η,e,e+η,2e; also δ+η=3g<e is mandatory by §222's mixed stripe proof. Consequently H_j=1 for all j=0,…,9 (indeed through10): transport Q0 with Pδ,Pη,Pe at 1,2,4; Qδ with Pη,Pe at3,5; Qη with Pe at6; Q_(3g) with Pe at7; Qe with Pe at8; Q2e with Pδ,Pη at9,10. All positive terms force these occupied product positions, and binary H caps them at1. Thus the exact grid constituent equals the first nine terms of the geometric series; no missing grid coefficient is guessed.

Expand the reciprocal through index9 with the integral grid H prefix. Put R=(1+X/3+vX²/27)^−1. The X⁹ coefficient of H/(1+X/3+vX²/27+uX⁴/2187) is

``
[X^9] H R − u/2187 [X^5] H R² + (u/2187)² [X^1] H R³.
``

The last coefficient is exactly H1−3/3=0, so 3^15 Q_9=A(v)+B(v)u is affine, not genuinely quadratic. The simple exact inverse recurrence gives the entire nine-row numerator table:

| v | A(v) | B(v) |
|---:|---:|---:|
|2|10195290|−3321|
|5|9449253|−2700|
|8|8784378|−1917|
|11|8120475|−972|
|14|7342362|135|
|17|6299865|1404|
|20|4807818|2835|
|23|2646063|4428|
|26|−440550|6183|

Every B is nonzero and in no row does B divide A. Thus no integer u, in particular no positive canonical u, can make Q_9=0. The exact grid 1,2,4 strict larger-winner profile is **impossible at all depths**. The proof uses positive canonical caps and the forced occupied grid prefix; it does not claim the same for arbitrary signed reciprocal factors or arbitrary integral H.

[Exact grid replay](../code/rank-seven-strict-grid-124-terminal-replay.cjs) verifies5,144 independent depth fixtures at each of the two initial terminal digits and232 refined third digits, then exhausts all 6,561 canonical w,v,u numerator combinations using the exact all-one prefix. Not one Q9 is zero, with3,556 cases nonnegative subunit through the opposing degree. A separate affine table calculation independently confirms nondivisibility and the cancellation of the quadratic term. This is a finite exhaustive scalar check after the uniform depth proof, not a finite-depth heuristic. Geometry transfer pending for the three recorded strict larger-winner grid first witnesses. Checkpoint226 remains41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7 unchanged.


## 228. Primitive terminal depth-lattice obstruction and exact 1,2,4 geometry transfer (2 January 2027 UTC)

**Literature synthesis / same-idea audit at `036096bb685ac957eb219075de7a88ed274583e6`.** Checked THEORY.md, both indexes, consolidation README, canonical §§221–227, existing larger-winner line menu/interval checker, strict124 exact scalar replay, common screen and checkpoint226. The primitivity condition below is an elementary Diophantine consequence of §221's exact nominal depth equation; §222 previously normalized geometry rows without testing this depth-lattice obstruction. **Strict extension:** nonprimitive raw terminal rows cannot ever certify an actual cancelling word, prior to normalization; combine with §227's exact grid exclusion. This is not an assertion that every primitive line is attainable or that earlier-tie equalities have the same obstruction.

For any terminal competitor (a,b,c) in §221, both the geometry and nominal-depth equations are

``
(2−a)e−bδ+(1−c)η=0,
(2−a)h−bq+(1−c)l=1.
``

The second follows immediately from ah+bq+cl=2h+l−1. Since h,q,l are integers, the raw coefficient tuple (2−a,−b,1−c) must have gcd1. A nonprimitive row cannot be salvaged by dividing its geometry line by the gcd: doing so divides the depth equation's right side by that gcd, making it impossible in integers. In contrast the earlier-tie difference equation has right side0 and can be normalized normally. Therefore discard nonprimitive terminal rows *before* primitive normalization and deduplication. This shrinks the complete conservative M'=20 geometry menu from415 to387 distinct relations, excluding for instance e=η+2δ as a terminal relation, since its only possible raw terminal provenance is (a,b,c)=(0,4,3) and then 2h−4q−2l=1 is impossible. No earlier-tie line supplies that sign pattern. This is an all-depth exact lattice obstruction, independent of the finite scalar sample sizes.

For the strict larger-winner k=1 cell, δ<η≤2δ and e≤2η≤4δ. Exactly e=4δ would force η=2δ, impossible by §227. So the only necessary additional restriction is e<4δ. Apply it to every k=1 line, not just the previously recorded grid line, since the same geometry could be encoded by several linear relations. Insert the inequality into both the actual geometry screen and the exact univariate interval prefilter (when the line determines e/δ). The latter is necessary because the general screen can retain relaxations of systems that are jointly inconsistent even though individual inequalities pass. For vertical lines the remaining e interval is retained by the full screen. No k≥2 cell is affected, nor any base-δ or equal-slope profile.

[Independent catalogue controls](../code/rank-seven-primitive-terminal-line-controls.cjs) reuse the exact candidate depth formula and verify1,767 sampled candidate-bearing fixtures outside the known 1,2,4 grid against the reduced primitive menu and rational interval prefilter. All remain represented. The test also confirms elimination of the e=η+2δ row and exact empty k1 high cells for three line representatives of the prohibited grid; remaining such line representatives can still describe other valid ratios. These are controls of the finite structural disjunction, not fixed-target solver trials.

[Wrapper](../code/rank-seven-primitive-terminal-line-support-replay.cjs) retests the three recorded strict larger-winner grid first witnesses; the five others are unchanged. 23,656 completion calls,2,082 splits and20,059 edges;3,456 larger-winner line/cell visits with2,961 high-cell and60 k1 restrictions. All old exact-grid first witnesses are excluded, along with impossible nonprimitive terminal provenance. Each now first admits **e+η=9δ, 3δ<η≤4δ, e>δ+η**, represented by normalized row(1,−9,1). This is the a=1,b=9,c=0 terminal line and may have further alternatives not yet analyzed. The three redesigned first witnesses do not close the distinct geometric obligations. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint228](../tables/rank-seven-three-chain-checkpoint-228.json), one affected shape/four modes/eight obligations; other40 shapes/222 modes/4,233 untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-226.json code/rank-seven-primitive-terminal-line-support-replay.cjs`.


## 229. Strict smallest-winner second terminal excludes boundary and (3,1) interior lines (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `1c761aeed979c46f948efe75236f497760c1e760`.** All764 active account records inspected,19 ordinary project chats, one Work, no supported sends. Checked THEORY.md, both topical indexes, consolidation README, canonical §§167,202–209,219–220,221–228, existing smallest-winner terminal and exact integer-scaled inverse replays, checkpoint228. §219's six necessary lines are derived at T=2e+δ; it does not test the second terminal 2e+η on those lines. **Strict extension:** exclude two entire scalar disjuncts (the boundary and interior b,c=(3,1)) using the next endpoint terminal and, where necessary, an earlier unique competing word. The proof covers every depth and all ternary unit residues. Other lines are not ruled out by this section.

Retain §219's strict base δ assumptions: 0<δ<η<e≤2δ, f=2e, q/δ>l/η with l>q, h/e>q/δ; q≥2. Numerators w,v,u are units. At T=2e+η<3e use designated depth D=2h+l−1. The two-endpoint and one-η word has multinomial3, giving the nonzero digit −u²v. Other two-endpoint words have at most one δ (or none with integral H remainder) and effective depth less than D since l>q≥2. Any earlier candidate of depth≥D in the following proofs occurs strictly above f; H is integral before the product cap and its constant is1.

### Boundary e=2δ

The necessary depth relation from §219 is h=2q+1, and essential strict lower slope gives q<l<2q. Here T=4δ+η and D=4q+l+1. With one endpoint the residual length is 2δ+η<4δ, so at most three lower letters occur. Three pure δ have depth h+3q<D. Two δ and one η have multinomial12, losing one ternary valuation, at depth h+2q+l−1<D; one δ and two η or three η cannot fit. At most two lower letters have depth at most h+2l (and if two, multinomial3 or6 loses one), strictly below D in effective depth. Zero-endpoint words can have c counts of η and b counts of δ as follows.

* c0: b≤5, depth≤5q<D.
* c1: b≤4, depth≤4q+l<D.
* c2: b≤2, depth≤2q+2l<D by l<2q.
* c3: b≤1. If b=1 fits, η≤3δ/2 gives 2l<3q and 3l+q<D. If b=0 then 3l<D.
* c4: only b=0 can fit and η≤4δ/3, so 3l<4q and 4l<D. Larger c cannot fit.

Thus no competing depth-D word exists at T; the unique digit −u²v contradicts the cap. This excludes the entire boundary line, not just cases compatible with particular residues at the first terminal.

### Interior (B,C)=(3,1)

Here capital B,C label the *first* terminal competitor of §219, not the factors. Its exact equalities are 2e=2δ+η and 2h=2q+l+1. Hence T=2δ+2η and D=2q+2l. In the one-endpoint sector, residual length e+η<4δ. Three lower letters can fit only if all three are δ: 2δ+η exceeds e+η since e<2δ, and more η only increases the length. At most two lower letters with one endpoint lose the digit or have effective depth <D, since h>l. Therefore the only possible high competitor in this sector is one endpoint plus three δ at t₁=e+3δ, nominal unit depth h+3q; retain it only if t₁≤T and its depth≥D.

In the pure lower sector, c2,b2 reaches nominal D at exact T but its binomial6 has ternary valuation1. For c2,b<2 the depth is strictly less. For c≥3, at most c3,b0 can fit since η>δ, and 3l<D. For c1 one has b≤3 and depth≤3q+l<D. For c0 at most five δ fit, of which the first four are below D. Thus the only remaining high competitor is the pure five-δ word at t₂=5δ, nominal depth5q; retain it only if t₂≤T and its depth≥D.

If neither persists, T has its unique designated nonzero digit. If a competitor persists, both t₁ and t₂ (where defined) exceed f, and t₁<t₂ because e<2δ. At the earliest competitor strictly before T its nominal depth≥D has just one unit word possible, with zero integral slack (all other depth≥D terms occur later); its digit is nonzero. If instead the earliest occurs exactly at T, then t₁=T means η=4δ/3, and equality h+3q=D would force 3l=4q+1, contrary to l<4q/3. Or t₂=T means η=3δ/2, and l<3q/2 implies 5q>D. In either case the competing word at T necessarily has depth **greater** than D and is the unique leader there. Thus it is also impossible. This excludes the entire (3,1) first-terminal line for all depths, independently of its residue constraint v=1.

[Exact second-terminal replay](../code/rank-seven-strict-smallest-second-terminal-replay.cjs) checks 4,786 boundary and2,960 interior depth/geometric fixtures against the exact scaled inverse recurrence with arbitrary integral H prefixes. Interior cases:2,455 unique designated terminals,212 earlier endpoint competitors,73 earlier pure-grid competitors,220 strictly higher digits at the designated terminal. Every certified absent terminal has nonzero predicted digit. These are exact algebraic consequences and the finite controls only check the count comparisons and residues. Four recorded base-δ first witnesses (one boundary, three (3,1)) now have impossible scalar lines, but their full forest geometry alternatives must be revisited before any obligation count can decrease. **Checkpoint228 unchanged:**41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.


## 230. Transfer of the two strict smallest-winner second-terminal exclusions (2 January 2027 UTC)

**Literal-one synthesis / same-idea audit at `a9af2ff65c8145ee349293fc4c4de9dabded07f7`.** Checked current THEORY.md, both indexes, consolidation README, canonical §§219–220,228–229, exact second-terminal replay, common screen and checkpoint228/current wrapper. §229 already excludes both the e=2δ boundary and the (b,c)=(3,1) interior terminal depth disjunct for strict middle-essential base δ,J2,L1. **Strict geometry transfer:** remove these two specific scalar disjuncts at profile selection, without eliminating possible intersections from other independently necessary scalar lines or extending to L2. All other profiles and alternative earlier-pair choices remain available.

[Wrapper](../code/rank-seven-strict-smallest-second-line-support-replay.cjs) retests the four recorded affected first witnesses (one boundary, three (3,1)) from checkpoint228; the other four branches are preserved verbatim. In base δ,J2,L1 use now only the four remaining interior candidate pairs (0,3),(4,0),(1,3),(0,4). The earlier §220 mixed δ+η and half-line 2δ support requirements still apply to the appropriate disjuncts. Removing the (3,1) candidate retains other lines even if they intersect its geometric equality, because their actual depth provenance need not be the same. The removed boundary was excluded for all depths under this strict J2,L1 scope. L2 and larger-winner profiles are unchanged, including the §228 lower primitive line menu and exact grid exclusions.

8,368 completion calls,630 splits and8,312 edges. Four boundary exclusion visits and13 remaining interior line tests; one first witness in that group. None of the distinct obligations closes because other scalar profiles remain: among the four retested, one now first admits the (0,3) strict base δ J2,L1 interior, and three now first admit strict base δ J2,L2. Accounting for the unchanged branches gives the current first-witness menu: three base η J2,L1 on e+η=9δ, two base δ J2,L1 on (0,3), and three base δ J2,L2. No assertion that these are the only geometries is made. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint230](../tables/rank-seven-three-chain-checkpoint-230.json); one affected shape/four modes/eight obligations, other40 shapes/222 modes/4,233 obligations untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-228.json code/rank-seven-strict-smallest-second-line-support-replay.cjs`.


## 231. Second terminal excludes the strict smallest-winner three-middle first line (2 January 2027 UTC)

**Bounds synthesis / same-idea audit at `32767a649cbb5e9db44421ae1a183daa240cab7d`.** Checked THEORY.md, both topical indexes, consolidation README, fixed-defect rank shells, historical rank-six and current rank-seven packets, §§219–220,229–230, checkpoint230 and the exact terminal-depth corridor and second-terminal replays. §229 excludes the boundary and (3,1) interior first lines, not the (0,3) alternative. **Strict extension:** the same second-terminal method rules out the entire (0,3) scalar profile, before geometry transfer.

Retain the assumptions and notation of §219 with e<2δ and first terminal type (b,c)=(0,3). Thus 2e+δ=3η, 2h+q−1=3l, and v=−w modulo3. Normalize r=η/δ and s=e/δ=(3r−1)/2; then 1<r<5/3 and 1<s<2. Let γ=qr−l>0 and Δ=h−qs>0. The first-line depth reserve is 2Δ+3γ=1, so γ<1/3. Also l>q≥2, h>l. At T=2e+η=(4r−1)δ>2e use depth D=2h+l−1=4l−q. The designated two-endpoint plus η word has effective depth D and digit −u²v. All other two-endpoint words at or before T have lower effective depth: at most one δ fits, with actual depth 2h+q−1<D, and the word with no lower letter has depth 2h<D. Three endpoint letters cannot fit because η<e.

### Exhaustion of the higher or equal-depth competitors

For one endpoint, the remaining length is e+η<4δ. Three lower letters can fit only if all are δ, since 2δ+η>e+η; at most two lower letters have smaller effective depth (two lose one ternary digit, and h>l). Thus the only possible equal-or-higher effective word is one endpoint and three δ at t₁=e+3δ with depth h+3q, retained if t₁≤T and depth≥D.

For purely lower words with counts (b,c), c≤3 since T<4η. At t=bδ+cη≤T their nominal depth satisfies
```
bq+cl = qt/δ−cγ ≤ D+(4−c)γ.
```
For c≥1 the last bound is strictly less than D+1, so a competing word must have nominal depth exactly D and unit binomial coefficient. The equality is (b+1)q=(4−c)l. With 1<l/q<5/3:
- c=3 admits no integer b+1.
- c=2 forces b=2, but binomial(4,2)=6 loses one ternary digit.
- c=1 forces b=3, with binomial(4,1)=4 a unit; tₘ=(3+r)δ and nominal depth D. In particular tₘ<T by γ>0, since at t=T and c=1 its depth would be D+3γ>D.
- c=0 has possible depth D or D+1. Since D>3q and T<17δ/3, only b=4 or 5 can compete, at their pure-grid exponents.

Every listed high competitor is strictly beyond f=2e, since its nominal depth≥D>2h and all slopes are bounded by h/e. Their possible positions are distinct: 4δ, tₘ=(3+r)δ, t₁=(3r+5)δ/2, 5δ in that strict increasing order (discard absent competitors). Any earliest high word strictly before T therefore supplies its unique nonzero effective leading digit at its own exponent. Integral H slack cannot bring a later word earlier, and at its starting exponent H has constant1. The cap is contradicted.

If a high word first occurs exactly at T, it cannot be tₘ, as already shown. A pure-grid word at T has nominal depth qT/δ=D+4γ>D. An endpoint competitor at T forces r=7/5 and
```
2(D−h−3q)=5l−7q−1=−5γ−1<0,
```
so it too has strictly higher depth than the designated word. The possible competitors are distinct and the earlier alternatives absent; hence this digit cannot cancel either. If no high competitor occurs, the designated digit −u²v is nonzero. This excludes (0,3) at every depth and admissible scalar ratio, independently of the residue condition inherited from the first terminal. No conclusion for J2,L2 or the other surviving J2,L1 first lines is claimed.

[Exact three-middle replay](../code/rank-seven-strict-smallest-three-middle-terminal-replay.cjs) checks14,980 admissible rational ratio/depth fixtures with arbitrary integral H prefixes, where v=−w modulo3. It compares 281,110 integer multinomial word/slack terms and the independent exact scaled inverse recurrence against every predicted unique leading digit:13,367 designated terminals,412 earlier pure-grid,274 earlier mixed,486 earlier one-endpoint,441 strictly higher terminal competitors. All agree. The all-depth proof above is independent of the tested cutoffs. Two recorded first witnesses in checkpoint230 have this excluded line; retesting their other scalar alternatives is required before changing any obligations. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.**


## 232. Three-middle line exclusion and canonical first-witness transfer (2 January 2027 UTC)

**Literature/geometry synthesis and same-idea audit at `b8f9a0cdd8555d5b6cddc60676cec87d0dfa79d2`.** Checked THEORY.md, both topical indexes, consolidation README, §§219–220,229–231, prior checkpoint230, the two second-terminal digit replays, guarded common screen and the three exact coefficient catalogues. Granville's [Binomial coefficients modulo prime powers](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/granville.pdf), introduction and §1, identifies the classical carry/valuation mechanism underlying the first and second terminal word reductions. The scalar theorem in §231 is already proved, not another independent congruence. **Strict applicability extension:** its eliminated depth provenance is removed from the finite three-chain relaxation while preserving every other scalar alternative. This is not a proof that the remaining first witnesses are realizable.

Specifically the strict base δ J2,L1 alternatives have successively reduced from six at §219 (boundary plus five interior b,c types) to four at §229 (remove boundary and (3,1)) and now three at §231 (also remove (0,3)): (4,0), (1,3), (0,4). The first-terminal equality is (b−1)δ+cη=2e; the second terminal test uses 2e+η. The strict mixed target δ+η of §220 remains mandatory on all interior lines; on (4,0) the extra 2δ target remains mandatory. The classical multinomial valuations supply digit eliminations, while equality of the earliest competing exponents and the forest support transfer are separate mathematical steps of this repository.

[Exact transfer wrapper](../code/rank-seven-strict-smallest-three-middle-line-support-replay.cjs) retests only the two prior strict base δ J2,L1 first witnesses with (0,3), exploring all earlier pair choices and alternative profiles and retaining the old filters. 4,288 completion calls,329 splits,4,265 edges; three remaining interior line tests with two first witnesses. One first witness now has (4,0) (2e=3δ); the other has (1,3) (2e=3η). The six other retained branches remain verbatim: three strict base η J2,L1 first witnesses on e+η=9δ, and three strict base δ J2,L2. No distinct forest obligation has closed and no global rank bound changes. **Global frontier remains 41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint232](../tables/rank-seven-three-chain-checkpoint-232.json); one affected shape/four modes/eight obligations, with the other40 shapes/222 modes/4,233 obligations unchanged. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-230.json code/rank-seven-strict-smallest-three-middle-line-support-replay.cjs`.


## 233. Half-line strict smallest-winner depth collapse and forced half-prefix (2 January 2027 UTC)

**Literal-one synthesis / overlap audit at `abd612490855dd5235a8d9bb756c60e0060b38d6`.** Checked THEORY.md, both topical indexes, consolidation README, canonical asymptotic synthesis, fixed-defect shells, sparse digit chambers, ranked residue windows, continuation §§162,167,194,219–220,223–226,229–232, active checkpoint232 and the exact terminal-depth corridor replay. §220 proves 2δ is a mandatory fraction on the (4,0) line; §§223–226 force prefix corrections on distinct strict larger-winner cells. **Strict extension:** the strict base δ J2,L1 half-line itself forces a fixed small depth, a first collected unit prefix and a new off-grid fractional target, or is impossible. The old half-line relaxation allowed arbitrary depth.

Retain §219's assumptions, with first competitor (b,c)=(4,0), so e=3δ/2, h=(3q+1)/2, w=1 mod3, q odd≥3, q<l<3q/2, δ<η<3δ/2. P has no other letters. Normalize H=PQ with constant1 and integral coefficients below3e, and degree Q=2e=3δ. At the earlier terminal T=e+2δ=7δ/2, the designated one-endpoint and two-δ word gives effective depth D=h+2q−1=(7q−1)/2 and digit −u w². Other one-endpoint words with two lower letters cannot fit, while those with fewer have lower depth. Two endpoints fit but no further lower letter does; their depth is 2h=3q+1. In the pure lower sector at most three letters fit, the two mixed three-letter counts lose one ternary valuation, and all depths except possibly the pure three-η word are less than D. Indeed 3q<D, 2q+l−1<D, q+2l−1<D using l<h and l<3q/2; shorter lower words have depth≤2l<D.

### Depth q≥5 is impossible

Here 2h<D. If three η's fit below T, then 3l<3qη/δ≤7q/2, giving 3l≤D by integer parity. Thus the only possible competitor has depth exactly D and exponent 3η≤T. If it occurs earlier it is the unique high word at its first exponent (strictly above 2e since D>2h), a contradiction. If it does not compete, the designated digit is nonzero. It must therefore tie at T, forcing η=7δ/6 and l=(7q−1)/6, with q≡1 mod6, q≥7, and v=−u modulo3. The exceptional ray also fails: at T'=e+δ+η=11δ/3, use D'=h+q+l−1=(11q−2)/3. The word with one of each letter has effective digit −2u w v. With two endpoints no lower letter fits and depth 2h<D'. With one endpoint, at most two lower letters fit; two η's exceed the remainder δ+η, two δ's have smaller depth, and the one-of-each lower word is the designated one. Pure lower words at or before T' use at most three letters and have nominal depth at most 3l<D' (q≥7). Hence this is a unique nonzero effective digit at an absent Q coefficient strictly between 2e and3e. All q≥5 are excluded.

### Depth q=3 forces a canonical unit prefix and a mixed fraction

In the only remaining case q=3, l=4, h=5 and 4δ/3<η<3δ/2. For every integer index 0<j<δ/2, the coefficient at 2e+j, beyond Q's degree, has potential depth10 solely from the two-endpoint word (using integral H_j); all other words have effective depth≤9. In fact one endpoint with two lower letters cannot yet fit, three δ have depth9, two δ and one η lose a digit at depth9, and two η plus one δ or three η exceed the available length. Thus H_j≡0 mod3 for every such j. At T=2e+δ/2, there is the extra one-endpoint two-δ word of depth10. The exact leading congruence is
```
0 = u² H_(δ/2) − u w² (mod 3).
```
The canonical reciprocal normalization has binary integral prefixes: Q_j=H_j∈{0,1} for 0<j<δ since P has no earlier nonconstant letters. (The integer index δ/2 is available because e=3δ/2 is integer.) Hence Q_j=0 below δ/2, Q_(δ/2)=H_(δ/2)=1, and u=1 mod3. This is stronger than merely postulating an integral slack contribution. At t=η+δ/2∈(e,2δ), no two lower letters can fit. The η word with slack δ/2 contributes −v at depth4. The e word could have depth5 but its required slack η−δ lies in (δ/3,δ/2), where H vanishes. The δ word has depth3 and pure integral slack depth0. Therefore Q has a strictly fractional collected coefficient at η+δ/2, precise depth4 and nonzero digit −v. This label is distinct from δ,η,e,2δ,δ+η,e+δ,2e and the unit prefix. The prefix absence and positive unit rely on binary integral normalization; for arbitrary integral H only the congruences hold.

[Exact half-prefix replay](../code/rank-seven-strict-smallest-half-prefix-replay.cjs) evaluates40,982 ratio/depth fixtures against the independent exact inverse recurrence:40,692 unique first terminals,25 earlier three-middle competitors,130 exact exceptional rays (55 cancel at the first and all55 fail at the next),135 low-depth cases with the precise integral correction,2,700 earlier prefix congruences and135 conditional mixed fractional digits. These are finite checks of the proof, not all-depth enumeration. One recorded first witness in checkpoint232 uses this line; it must be retested with the new actual positive unit prefix and extra fraction, retaining the other two scalar lines and other profiles. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.**


## 234. Strict half-line prefix support transfer (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `5e95038469c1a9b8760563ea2715f6eb433c07de`.** All765 active account entries checked (16 pages),19 ordinary project chats, one Work; no supported sends. Checked THEORY.md, both topical indexes, consolidation README, canonical §§219–220,229–233, current guarded completion source, checkpoint232 and exact half-prefix replay. §233 already proves the only surviving depths on the (4,0) line and its prefix/fraction necessities. **Strict geometric applicability extension:** transfer the new half-line restrictions into the exact affected forest relaxation, with the alternative scalar cases preserved.

On strict base δ J2,L1 line 2e=3δ require 3η>4δ (l=4, q=3 with strict lower slope), retain the two prior mixed and pure targets δ+η and2δ, and add the collected fractional label η+δ/2 from §233. The latter has rational-linear denominator2, so the common screen scales every existing target and its matching omission by2 before adding numerator 2η+δ. This preserves equality tests and does not confuse integer-label feasibility with fractional-coefficient depth. The [guarded screen](../code/first-fractional-reverse-closure-replay.cjs) uses this only when the earlier strict half-line guard is present. The positive actual collected unit prefix δ/2 is handled, if needed, by enumerating nonzero proper reverse omissions O of the opposing factor, adding the equality δ=2O and the certified prefix-unit mask. Before such enumeration use the larger necessary relaxation without the unit requirement; if this already fails, no true pair with the prefix can survive.

[Transfer wrapper](../code/rank-seven-strict-smallest-half-line-support-replay.cjs) retests the single prior first (4,0) witness among the eight affected branches. 1,992 completion calls,164 splits,1,980 edges; one half-line precheck fails already, so no prefix candidate enumeration is needed. The same obligation now first admits (1,3), i.e. 2e=3η. The seven other branches remain verbatim. Current first menu: three strict base η J2,L1 on e+η=9δ, two strict base δ J2,L1 on (1,3), and three strict base δ J2,L2. This is not an exclusion of all half-line occurrences for all shapes: remaining first witnesses could have other alternatives, and the new guard stays active on any subsequent targeted replay. **Global count remains 41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint234](../tables/rank-seven-three-chain-checkpoint-234.json); one affected shape/four modes/eight obligations, other40 shapes/222 modes/4,233 obligations unchanged. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-232.json code/rank-seven-strict-smallest-half-line-support-replay.cjs`.


## 235. Strict smallest-winner one-small three-middle depth corridor and two prefix targets (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `a31c67e03a07a9a477863155da6e224e3db47aa4`.** All765 active account entries checked (16 pages),19 ordinary project chats and one Work, no supported sends. Checked THEORY.md, both topical indexes, consolidation README, historical rank-six and current rank-seven packets, §§219–220,229–234, checkpoint234 and the exact terminal-depth and half-prefix replays. §233 collapses the distinct (4,0) half-line, not the present (1,3) scalar type. **Strict extension:** the first-line depth reserve plus an earlier absent terminal excludes all but one depth corridor and forces an actual collected prefix and up to two additional fractional labels.

Retain the strict base δ J2,L1 assumptions of §219 and first terminal type (b,c)=(1,3). Thus 2e=3η, 2h=3l+1, v=1 mod3, q<l<qη/δ<4q/3, h≤2q. Write ε=2δ−e, so 0<ε<δ/2. At T=e+2δ=2e+ε, the designated one-endpoint and two-δ word has effective depth D=h+2q−1, digit −u w². All other one-endpoint words have fewer than two lower letters (η>δ) and lower depth. At most two endpoints can fit, and when two fit no lower letter does. The possible two-endpoint contribution has nominal depth2h with slack ε. Pure lower words have at most three letters since T<4δ. Apart from three η, which lie at 3η=2e with depth3l=2h−1, all have effective depth <D. In fact 3q<D since h>q+1, the two mixed triple words have effective depths 2q+l−1 and q+2l−1, smaller since h>l and q+h>2l (from l<4q/3 and h=(3l+1)/2). Shorter pure lower words also have depth≤2l<D. These comparisons hold for all integral H slack.

### Depth collapse

If h≤2q−2, both 2h and3l are smaller than D and the designated digit is unique, impossible. If h=2q, the two-endpoint word supplies the unique possible digit at depth2h=D+1, equal to u²H_ε. It must vanish. Canonical binary integral normalization gives H_ε=Q_ε∈{0,1}, so H_ε=0. Both the two-endpoint and pure three-η contributions then vanish exactly at T because both require precisely this same slack. The designated depth-D digit again cannot cancel. This excludes h=2q (it is essential here that the canonical unit prefix is binary rather than arbitrary integral).

The only remaining case is h=2q−1, so 3l=4q−3, q≡0 mod3, and from l>q we have q≥6. For any integer 0<j<ε, the coefficient at 2e+j has only one possible depth-D term, u²H_j from two endpoints, because the designated one-endpoint pair first occurs at T and three η have depth D−1. As Q vanishes above 2e, this forces H_j=Q_j=0 by binary normalization. At T the leading congruence is u²H_ε−u w²=0 modulo3, so H_ε=Q_ε=1 and u=1 modulo3. The exact ratio reserve 2(h−qe/δ)+3(qη/δ−l)=1 now yields
```
4/3−1/q < η/δ < 4/3−2/(3q),
δ/q < ε < 3δ/(2q).
```
All inequalities are strict. No fixed numerical complexity target is involved.

### Two mixed prefixes, with a single exceptional wall

At t=η+ε=2δ−η/2, we have η<t<e<2δ (since η>δ). The η word with slack ε has depth l and digit −v; any δ-only single letter has smaller depth, while two lower letters and the endpoint cannot fit. Hence Q has an actual fractional coefficient at η+ε, exact depth l. At t'=δ+ε=3δ−e<e<2δ, the δ word with ε slack has depth q and digit −w. If t'<η there is no competing η word. If t'>η, the η word requires H_(δ+ε−η)=0 because its slack is strictly between0 and ε. In both cases this is another actual fractional coefficient at depth q. These two labels are distinct and do not duplicate the old mixed δ+η or the other mandatory labels. If t'=η, no additional δ prefix fraction is claimed; the wall forces η=6δ/5, e=9δ/5. The open ratio corridor and q≥6 divisible by3 imply q=6, l=7, h=11 there. Even on that wall the actual collected unit ε and extra η+ε fraction persist.

[Exact one-three prefix replay](../code/rank-seven-strict-smallest-one-three-prefix-replay.cjs) compares8,730 admissible ratio/depth fixtures with the exact integer-scaled inverse recurrence under arbitrary integral prefix perturbations and the appropriate binary corrections:7,778 low-depth contradictions,362 highest-depth contradictions upon setting forced zero prefix,590 intermediate cases,2,136 earlier prefix congruences and590 mandatory η+ε digits,574 distinct δ+ε digits and16 exceptional wall cases. The proof covers all admissible depths independently of the control range. Two checkpoint234 first witnesses on (1,3) must be retested with the additional mandatory supports and exact wall alternatives. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.**


## 236. Exact one-three prefix and wall transfer (2 January 2027 UTC)

**Bounds consolidation / same-idea audit at `61544e649ccdb5fbda13ce108ac16514edde1be7`.** Checked THEORY.md, both topical indexes, consolidation README, §§219–220,229–235, exact one-three prefix replay, checkpoint234, the guarded common screen and all three finite coefficient catalogues. §235 establishes the scalar corridor and necessary unit/fraction supports; **strict geometry transfer** applies these to two recorded first witnesses without conflating earlier equality and off-wall alternatives.

On (b,c)=(1,3), 2e=3η, use the uniform coarser lower bound 6η>7δ (q≥6), preserve strict e<2δ and all prior targets. In the [guarded screen](../code/first-fractional-reverse-closure-replay.cjs) add η+2δ−e in every such profile, and 3δ−e when it is distinct from η. Split the geometry into both signs of 3δ−e−η and its exact zero wall, with the corresponding targets. Enumerate actual positive unit prefix omissions O=2δ−e after the larger precheck succeeds. The wall retains only the one new fractional label since the other coincides with η. No unknown depth is guessed or used as a spurious geometric inequality.

[Transfer wrapper](../code/rank-seven-strict-smallest-one-three-line-support-replay.cjs) retests the two (1,3) branches. 5,047 completion calls,378 splits,5,001 edges; two earlier half-line prechecks fail, four one-three prechecks and19 prefix tests, one one-three prefix witness. One obligation now first admits (0,4), i.e. 2e=4η−δ. The other still has a first (1,3) relaxation on the strict side **3δ−e>η**, with prefix omission mask8. This gives a further necessary scalar restriction: η/δ<6/5 and §235's open lower corridor make q≥9 impossible, since 4/3−1/9=11/9>6/5. Hence this first-side cell has q=6,l=7,h=11, with 7δ/6<η<6δ/5. This statement applies to that side, not the other sign or other profiles. The six unretargeted obligations remain byte-for-byte equal. Current first menu: three base η J2,L1 on e+η=9δ; one base δ J2,L1 (0,4), one base δ J2,L1 (1,3) on the just-described side, and three base δ J2,L2. **Global count remains 41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint236](../tables/rank-seven-three-chain-checkpoint-236.json); one affected shape/four modes/eight obligations, other40 shapes/222 modes/4,233 obligations untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-234.json code/rank-seven-strict-smallest-one-three-line-support-replay.cjs`.


## 237. Four-middle strict smallest-winner corridor and shared earliest-terminal prefix principle (2 January 2027 UTC)

**Literature consolidation / same-idea audit at `88b18d896fa96f6ca23c5f0eae5b34ca59352043`.** Checked THEORY.md, both topical indexes, consolidation README, historical rank-six and continuation packets, §§219–220,229–236, exact strict terminal/half/one-three replays and checkpoint236. Compare Granville, [Binomial coefficients modulo prime powers](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/granville.pdf), introduction and §1, for the classical carry interpretation of the ternary valuation (in particular the mixed triples lose one ternary digit). The arithmetic-tree necessity comes instead from the absence of earlier coefficient positions and the special actual binary prefix; no novel carry theorem is asserted. §235 proves the one-small three-middle corridor. **Strict extension and proof consolidation:** the last four-middle first-terminal line obeys the same prefix mechanism, with a different divisibility constraint on depths and exact exceptional geometry. The common mechanism is stated below with its hypotheses rather than copied as an unrestricted identity.

Let the §219 assumptions hold on the (b,c)=(0,4) interior line. Then
```
2e=4η−δ, 2h+q−1=4l, w=1 (mod3),
1<η/δ<5/4, q<l<5q/4, h≤2q.
```
Write ε=2δ−e, 0<ε<δ/2, and T=e+2δ=2e+ε. The designated one-endpoint, two-δ word has effective depth D=h+2q−1 and digit −u w². At or before T, words with one endpoint and fewer than two lower letters have lower depth, while any other choice of two lower letters does not fit (η>δ). With two endpoints no lower letter fits. Pure lower words use at most three letters since T<4δ; even their maximum nominal depth 3l is strictly below D, since h=(4l−q+1)/2 and D=2l+(3q−1)/2>3l. These comparisons hold with arbitrary integral product slack, without assuming the remaining terms start at the terminal row.

### Shared prefix mechanism and depth corridor

More generally, in a canonical J2,L1 case at this T, suppose (i) the designated word is unique in its one-endpoint sector at effective depth D, (ii) all pure lower words have effective depth <D, except possibly a word **at f=2e** of depth 2h−1, and (iii) the only other possible high word uses two endpoints and slack ε. Then if h≤2q−2, 2h<D and the designated digit cannot cancel. If h=2q, the digit at 2h=D+1 forces H_ε=0 by binary integral normalization, which also removes any exceptional pure lower word at f; the designated depth-D digit remains and is nonzero. Thus h=2q−1 is necessary. At f+j for 0<j<ε the designated word is not yet present, the exceptional pure word has depth D−1, and the sole depth-D candidate is u²H_j. Consequently H_j=Q_j=0. At T the congruence u²H_ε−u w²=0 modulo3 forces H_ε=Q_ε=1 and u=1. This mechanism includes §235 (the pure three-η word at f is the exceptional possibility) and the present (0,4) line (no such exception). It does not extend to the (4,0) half-line high-depth cancellation cells or J2,L2 without rechecking the sector hypotheses.

In the four-middle case, h=2q−1 implies 4l=5q−3, q≡3 mod4 and q≥7. Let γ=qη/δ−l>0. The first-line reserve 2(h−qe/δ)+4γ=1 gives γ<1/4, hence
```
5/4−3/(4q) < η/δ < 5/4−1/(2q),
δ/q < ε < 3δ/(2q).
```

### Mandatory mixed fractional labels

The coordinate η+ε=(5/2)δ−η lies strictly between η and e because 1<η/δ<5/4. It also lies below2δ. The η letter with slack ε has digit −v at exact depth l; all other words are of lower depth, because the endpoint and two lower letters cannot fit. At δ+ε<e, either the η letter is too late, or it requires a positive slack less than ε where H vanishes, unless δ+ε=η. Off that equality the δ letter with ε slack is unique at depth q and supplies a mandatory new fractional label. The two mixed labels are distinct from the prior required positions and from one another. On the exact wall δ+ε=η, equivalently η=7δ/6, e=11δ/6, the open ratio corridor implies q=7,l=8,h=13 (q≥11 would have η/δ>13/11>7/6). Only the fraction η+ε and the actual unit ε are asserted there. On the side δ+ε>η one likewise necessarily has q=7, l=8, h=13.

[Exact four-middle replay](../code/rank-seven-strict-smallest-zero-four-prefix-replay.cjs) tests4,921 ratio/depth fixtures against the independent scaled inverse recurrence:4,415 low-depth contradictions,183 high-depth contradictions after the forced zero prefix,323 intermediate cases;1,045 earlier prefix congruences,323 mandatory η+ε digits,309 distinct δ+ε digits and14 wall cases. These are exact algebraic controls of the generic proof, not a numerical complexity search. The one recorded (0,4) first witness must be retested under the additional labels and prefix condition. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.**


## 238. Four-middle prefix transfer and all-smallest-strict profile retest (2 January 2027 UTC)

**Literal-one synthesis / same-idea audit at `a52f59a7fcb63fbf30afc37491f146ef97023d2f`.** Checked THEORY.md, both topical indexes, consolidation README, fixed-defect shell, sparse-digit and ranked-residue packets, continuation §§219–220,229–237, active checkpoint236, exact four-middle replay and guarded common completion/certificate dependencies. §237 already establishes the scalar theorem. **Strict applicability extension:** apply its last strict-smallest first-line restriction, consolidating the identical one-three and four-middle target-generation logic under separate guarded provenance tags.

For (0,4) impose the uniform bound 7η>8δ (q≥7, ratio>5/4−3/(4q)); keep the exact first terminal equality 2e=4η−δ and earlier strict conditions. On all three sign/wall cells of 3δ−e−η transfer η+2δ−e, and off the wall add 3δ−e, with the actual unit omission O=2δ−e if the larger precheck succeeds. The [common screen](../code/first-fractional-reverse-closure-replay.cjs) shares these formulas with §236's (1,3) guard, but the scalar equalities and lower corridor bounds are separate; the tags cannot be simultaneously active. Other half-line, larger-winner and edge menus are unchanged.

[Wrapper](../code/rank-seven-strict-smallest-zero-four-line-support-replay.cjs) retests just the recorded (0,4) first branch:12,513 completion calls,977 splits,12,477 edges. One half-line precheck, all three one-three prechecks, and all three four-middle prechecks fail for this branch; hence none requires actual prefix candidate enumeration. The surviving first profile is instead a strict off-edge smaller coefficient with **base η on the full Newton edge, endpoint essential, E=3,D=2,F=5**, residual leading unit numerators w=u=1 (mod3), opposing edge support labels 2,3,4,5. This is distinct from the earlier base-δ primitive terminal return cases; in particular its off-edge letter δ is smaller than the primitive edge generator η=2g, and that change of orientation must be checked before any scalar proof transfers. The other seven first witnesses remain unchanged: three strict base η J2,L1 on e+η=9δ, one base δ J2,L1 one-three positive-side prefix, three base δ J2,L2. No distinct obligation is closed. **Global frontier remains 41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.** Active [checkpoint238](../tables/rank-seven-three-chain-checkpoint-238.json), one affected shape/four modes/eight obligations, other40 shapes/222 modes/4,233 obligations untouched. Replay: `node code/rank-seven-checkpoint-replay.cjs tables/rank-seven-three-chain-checkpoint-236.json code/rank-seven-strict-smallest-zero-four-line-support-replay.cjs`.


## 239. Larger-base primitive five-return off-edge corridor and mixed-support dichotomy (2 January 2027 UTC)

**Swarm synthesis / same-idea audit at `94658e35b29bb3cc0711f51a05a16cd4d9439a1a`.** All765 active account records checked,16 pages,19 ordinary project chats and one Work, no supported sends. Checked THEORY.md, both topical indexes, consolidation README, canonical reciprocal historical and continuation §§165,167,213–217,219–238, checkpoint238 and exact terminal-depth replay. §§213 and215 exclude a different orientation where the off-edge letter is larger than the base δ and the maximal line can repay one off-edge copy only under its own gap. §217 already proves the general multiplicity-separated inverse identity under explicit floor-gap conditions. **Strict specialization and extension:** use that identity at a later terminal for the new smaller off-edge, base η orientation; when the gap fails, retain the exact competing integral prefix and prove new support necessities. No claim that the older base-δ exclusion applies by symmetry.

Suppose the recorded essential full-edge profile has η=2g, e=3g, f=5g, positive depth a per unit g, so η,e have depths2a,3a and ternary unit residues w=u=1. The only off-edge letter is at δ∈(0,2g), depth q>0 with strict slope q<aδ/g and unit residue v. Denote the normalized inverse of the edge polynomial over F₃ by R=(1+X²+X³)^{-1}. Its first coefficients through index7 are (1,0,2,2,1,2,0,0); those of R² are (1,0,1,1,0,0,2,0). All necessary coefficients follow by multiplying the finite truncations, without invoking an infinite numerical approximation. As always H=PQ is integral below e+f, H(0)=1, degree Q=f.

### Terminal corridor

If q>a floor(δ/g), apply §217 with one off-edge copy at j=6. The index 6g+δ lies strictly between f=5g and e+f=8g. Its normalized digit at depth6a+q is −v[X⁶]R²=−2v≠0. This contradicts the absent Q coefficient. Thus q≤a floor(δ/g), forcing **g≤δ<2g and q≤a**. This covers every depth and ratio in the new orientation, including those not constrained by the former middle-essential floor inequality. At δ=g the original strict slope forces q<a. Treat this exact grid-aligned wall separately; none of the following extra non-grid labels is asserted there.

### Mixed-support comparison off the grid

Let g<δ<2g and put s=δ−g∈(0,g). Since s<δ is before every nonconstant P letter, Q_s=H_s is a canonical binary integral coefficient. Put b=H_s∈{0,1}. At T₁=2g+δ and T₂=3g+δ (both below5g), enumerate the possible maximal-depth words:
- At T₁, the highest pure-edge term has grid index3 and slack s, at depth3a with digit −u b=−b. If b=0, it vanishes exactly; pure-edge terms at smaller grid indices have depth≤2a. With one off-edge letter, the highest remaining grid index2 attains depth2a+q at zero slack with digit 2vw=2v. Two off-edge copies without grid have depth≤2q, and no two off-edge copies plus a nonconstant grid term or three off-edge copies can fit.
- At T₂, the highest pure-edge term has grid index4 and slack s, at depth4a with digit w² b=b. If b=0 it vanishes exactly; smaller grid indices have depth≤3a. One off-edge with grid index3 has depth3a+q and digit 2vu=2v. A word with two off-edge copies plus grid index2 cannot fit because δ>g; pure off-edge words have at most three copies and depth≤3q<3a+q. Remaining one-off-edge words have smaller depth.

Therefore if q<a, both T₁,T₂ are mandatory fractional collected labels: when b=1 the pure-edge digit dominates and is nonzero; when b=0 the respective one-off-edge digit is unique. If q=a, the precise leading digits at depths3a and4a are respectively
```
−b+2v,  b+2v (mod 3).
```
They cannot both vanish. If b=0 both are nonzero. If exactly one vanishes, b=1 necessarily and Q_s=1 is an actual additional unit prefix. More explicitly T₁ can vanish at this leading depth only when v=2, T₂ only when v=1. This gives a complete necessary *support disjunction*: either both fractions, or one fraction plus an actual unit prefix δ−g. Even a zero leading digit does not assert that the collected coefficient is absent. The two extra fractional labels are strictly off the grid and distinct from δ and the original mandatory grid labels 2g,3g,4g,5g. The binary-prefix hypothesis matters: arbitrary integral H_s would permit other residues, though the two leading digits could still not both vanish.

[Exact larger-base five-return replay](../code/rank-seven-larger-base-off-edge-five-return-replay.cjs) checks35,593 scaled reciprocal digits with arbitrary integral H and the specified binary prefix. 11,503 forbidden-gap profiles,644 exact-wall profiles (no new digits claimed),12,045 off-grid profiles including9,366 forcing both fraction labels and2,679 allowing one leading cancellation with the necessary unit prefix. The proof holds uniformly across depths. One checkpoint238 first witness has this orientation; transfer must keep the exact grid wall and all other profile alternatives. **Global frontier unchanged:41 shapes,226 modes,4,241 first-fractional obligations; D≥23,d₊≥7.**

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

# Sharp affine-pruning efficiency and forbidden high Smith channels at a least dyadic counterexample

2026-12-13 — New proofs track. Independent synthesis of the current main-branch minimality and Smith arguments. All assertions about a least counterexample are conditional on its existence. The sharp efficiency theorem and the residual-rank refinement below are symbolic proofs, independent of the finite checks. No new exponent certificate, unrestricted conjecture proof, or publication-priority claim.

## 1. Main improvements

Let N=2^k be a numerically least dyadic failure, L=C(N)=2k-e, e>=1. A complete affine cut follows both children at addition and one child at multiplication; freeze the other child. A pruning of this cut sets any subset of its marked literal leaves to zero, deletes zero subtrees and simplifies multiplication by one.

**New sharp bound (all reduced positive trees).** If a cut pruning of a tree with value N gives R>=2 and saves d leaves after full simplification, then N/R<=M(d), where

    M(0)=1, M(1)=3/2, M(d)=1+E(d-1) for d>=2,

and E(c) is the maximum possible value of a formula with c ones. This bound is sharp for every d, over reduced trees without an optimality assumption. It is considerably smaller than the universal arbitrary-pruning bound (3/2)^d.

**New conditional dyadic obstruction.** For a least failure, a complete-cut pruning to 2^(k-j)>=2 requires

    2^j <= M(2j-e).

In particular the first allowable exponent distance by this inequality is 19 for e=1, rather than 4 from the general Boolean restriction theorem. The exact threshold is 30 for e=2, 38 for e=3. At an odd–odd root this excludes an explicit family of high-valuation Smith channels arising from a single affine cut: the maximal signed magnitude in each of the first 17 nontrivial precision-loss shells is forbidden for e=1 (subject to the quotient being >=2). For loss one, this excludes the entire cut-compatible shell.

**New rank refinement.** Under the endpoint saturation condition j_0=2, the multiplicity of the first residual Smith valuation is bounded by the dimension of the leading evaluation space minus *two*, rather than minus one, whenever some squared-channel character has valuation 3. The second direction in the kernel is furnished by the squared-channel element divided by two. At a least failure, only non-cut-compatible channels may contribute to this residual layer. The rank refinement is also valid for nonoptimal odd-root dyadic displays satisfying its hypotheses.

## 2. Proof of the sharp independent-pruning efficiency theorem

Use reduced expressions: a multiplication may not have a value-one child. Costs are displayed leaf counts, not necessarily optimal. Value zero is a formal omitted expression of cost zero. A surviving value one has cost one, except that a multiplicative unit is omitted at no cost.

Let E(1)=1 and let E(c), c>=1, be the exact unrestricted maximum value at c leaves. A few elementary facts suffice:

* E is strictly increasing: add one.
* E(a+b)>=E(a)+E(b): add maximum expressions.
* E(a+b-1)>=E(a)+E(b)-1: replace one literal in a maximum a-leaf expression by a maximum b-leaf expression. The chosen leaf has positive integral derivative, so the value increases by at least E(b)-1.
* E(c)<=2E(c-1) for c>=2. For example, the standard maximum-product formula is E(3m)=3^m, E(3m+1)=4*3^(m-1) for m>=1, E(3m+2)=2*3^m, with E(1)=1. It follows by induction from the exact recurrence maximizing sums and products of the two child maxima; alternatively the usual integer-break normalization gives the formula. The displayed inequality follows in each residue class.

Consequently an additive-root expression with c>=2 leaves has value at most 1+E(c-1), by the third fact.

A complete cut chooses one active child at each product. If its positive restriction has value one, the original subtree, unless itself a literal, must have an additive root: at a product the frozen child has value at least two, so a positive restricted product cannot be one. Thus if the original cost is c>=2, and the restriction is one, its original value is <=1+E(c-1). This is an important extra restriction missing for arbitrary nonlinear pruning.

We prove the theorem by induction on the tree. For a restriction of cost L', d=L-L'. For d=0 no literal has been deleted, so N=R. The following cases cover d>0.

**Multiplication.** The frozen child is unchanged. If the active child restricts to a value at least two, the ratio and the leaf saving are those of the active child, so apply induction. If it restricts to one, its entire original cost c=d disappears in the simplified product. The original active child has value >1 and additive root, so the ratio is at most 1+E(d-1)=M(d); here d>=2. A zero active child gives R=0, outside the claim.

**Addition, both restricted children positive.** The new ratio is a weighted mean of the two child ratios, weighted by their restricted values. Write d_i for the respective savings; d=d_1+d_2. A child restricting to >=2 has ratio <=M(d_i), by induction. A child restricting to one with d_i>0 has original cost d_i+1 and value <=1+E(d_i). If d>=2 and d_i<d, this last ratio is <=M(d). The only outstanding case is a child restricting to one with d_i=d, leaving the other child unchanged at value Z>=1. Its combined ratio is <=(1+E(d)+Z)/(1+Z)<=1+E(d)/2<=M(d). An unchanged child has ratio one. If d=1, at most one child changes; when it restricts to one its original value is at most two and the sum ratio is <=3/2. The other cases follow from the weighted mean and induction.

**Addition, one restricted child zero.** Let c>=1 be the entire original cost of that child, and let d_1=d-c be the saving in the surviving child, of restricted value R>=2. Then

    N/R <= M(d_1)+E(c)/2.

If d_1=0 and c>=2, this is <=1+E(c-1)=M(d). If d_1=1, then 3/2+E(c)/2<=1+E(c)=M(d). If d_1>=2, use superadditivity of E:
    
    1+E(d_1-1)+E(c)/2 <= 1+E(d_1+c-1)=M(d).

The case d=1 consists of deleting a singleton from a surviving value >=2 and has ratio <=3/2. Both children zero are excluded. This completes the induction.

**Sharpness.** For d=1 take 3->2 by deleting one literal. For each d>=2 let F be any (d-1)-leaf formula attaining E(d-1). Use the reduced formula 2*(1+F). Choose the cut in the second factor, and at its addition retain the literal 1 and zero all active leaves of F. The result is 2, omitting the multiplicative unit. The cost drops from d+2 to 2; the ratio equals 1+E(d-1). This proves exact sharpness on reduced formulas. The example is not asserted optimal for every d.

The theorem also applies to deletion of any independent set of leaf occurrences (no two co-occur in a monomial): such a set extends to a complete cut, by recursively following its one occupied child at a multiplication and both children at addition. It does not apply to simultaneous deletion in both children of a multiplication in general. For example 3^m->2^m, deleting one leaf in each ternary factor, has ratio (3/2)^m, exceeding M(m) for m>=2. There is no conflict with the arbitrary-pruning theorem.

## 3. Consequence of leastness: new exact exponent-distance table

In a hypothetical optimal least dyadic failure, every smaller power of two >1 has canonical cost. If a cut pruning reaches R=2^(k-j)>=2, then its resulting cost is at least 2(k-j), so d<=2j-e. Since M is increasing,

    2^j <= M(2j-e).

If 2j-e<0 there is no possible pruning; if it equals zero, a proper pruning is impossible. For all feasible j with 2j-e>=2, the inequality is equivalently

    2^j-1 <= E(2j-e-1).

This is an exact integer inequality, not a floating point estimate. Let J(e) be the least positive j satisfying it with the stated small-d conventions. The ordinary arbitrary-deletion bound gives h_e=ceil(e log(3/2)/log(9/8)), whereas the new complete-cut bound gives:

| Saving e | Earlier necessary distance h_e | New necessary distance J(e) |
|---:|---:|---:|
|1|4|19|
|2|7|30|
|3|11|38|
|4|14|49|
|5|18|57|
|6|21|68|
|7|25|76|
|8|28|84|
|9|31|95|

These are first admissible distances for the numerical inequality, not existence of a pruning at those distances. For e=1,j=18 the right side is 1+E(34)=236197<262144, while at j=19 it is 1+E(36)=531442>=524288. All smaller j were checked exactly. At j=19 necessarily d=37: M(36)=354295<524288. Thus even the first new admissible layer has no spare leaf cost. The exact threshold grows as (e+1)/(2-3 log_3 2)+O(1), since E(c) differs from 3^(c/3) by at most an absolute constant factor. For example, at k=141 and saving one, none of 2^123,...,2^140 can occur as a complete-cut pruning. No assertion of a failure at 141 is made.

## 4. Transfer to the high Smith spectrum

We now combine the new inequality with the existing intrinsic sign group algebra. All notation in this section is separate from the saving d in Section 2.

At an odd–odd additive root A+B=N=2^k, write P,Q for the signed intrinsic child polynomials, and the root as P+xQ with x the independent relative sign. The child sign cubes have dimensions d_A,d_B, total d=d_A+d_B. The group algebra is R_2=Z_2[(C_2)^d]. Values at characters h=(h_A,h_B) are signed odd integers p=P(h_A),q=Q(h_B). Put f=Q^2-P^2. At the origin v_2(f)=k+1 for k>=2. At any other character with f!=0, both |p+q|,|p-q| are strictly below N (the only intrinsic character giving full magnitude in both children is the origin); exactly one has valuation one, and the other has valuation >=2. Thus v_2(f)<=k.

Call a child character cut-compatible if it can be induced, up to overall sign, by changing signs only on one complete affine cut. A pair h is cut-compatible if both its child characters are. Both choices of the relative phase x can then be realized by a single complete cut of the additive root: flip all signs of one child's cut to reverse its phase. In a complete cut the polynomial is a positive linear form in the active leaves with weights summing to N. A signed root value w therefore gives both fiber values (N+w)/2 and (N-w)/2 by complementary legal cut prunings.

For a nonorigin character h with precision loss s=k+1-v_2(f(h)), 1<=s<=k-2, the high-valuation relative phase has absolute signed root value

    |w| = t*2^(k-s),   t odd, 1<=t<=2^s-1.

(The other relative phase has valuation one.) Its minority fiber is

    R_h = (2^s-t)*2^(k-s-1).

In particular the **upper edge of shell s**, defined by t=2^s-1, has minority fiber exactly 2^(k-s-1). If h is cut-compatible, this is a legal pruning to a smaller dyadic power. Combining with Section 3 proves:

**Forbidden-edge theorem.** For a least dyadic counterexample, every upper-edge character of loss s satisfying s+1<J(e) and k-s-1>=1 is necessarily non-cut-compatible. In particular no cut-compatible loss-one character exists. For e=1 this excludes the edge through loss s=17 (or through k-2 if smaller). Earlier arbitrary-pruning threshold h_1=4 excludes only the first two such edges by the same argument. Not every character of a shell s>1 lies on its upper edge.

The cut-compatible condition is computable without enumerating cuts. In intrinsic coordinates define the subset U(T) recursively:

    U(1)={0};
    U(A+B)=U(A) x U(B) x F_2;
    U(AB)=(U(A) x {0}) union ({0} x U(B)).

These formulas follow from the cut recursion, because each cut can realize either overall phase by flipping all its active leaves. In particular for an odd product with several displayed factors, a cut-compatible character changes at most one factor's intrinsic character. Let c_X(z) count cut-compatible intrinsic characters of magnitude z in child X. For each forbidden-edge value w_s=(2^s-1)2^(k-s), one obtains the arithmetic support obstruction

    sum_{a,b>0 : a+b=w_s or |a-b|=w_s} c_A(a)c_B(b) = 0.

Since the children are odd, the two alternatives cannot hold for the same pair. This equation is a concrete rejection test on independent child sign profiles, prior to computing a Smith matrix. For a unit root A=1 it forbids cut-compatible magnitudes w_s-1 and w_s+1 of B (if positive). For loss one all the relevant magnitudes are covered. For larger s, magnitudes in other parts of the shell need not give a pure dyadic minority fiber; the theorem does not exclude them.

Example showing the leastness/cost hypothesis is essential: 16=1+3*(1+2*2) has nine leaves. Choose the cut with carriers 1,3,6,6; its subset 1+3=4 gives signed magnitude 8. The child signed magnitude 9 has v_2(9^2-1)=4, hence loss one. This is a valid cut-compatible edge in a nonsaving display, not a counterexample to the complexity conjecture.

## 5. A second improvement: a universal extra kernel in the first residual Smith layer

This section makes the transfer to Smith multiplicities precise and provides a complementary rank refinement independent of Section 2. We give the needed lattice argument, so the distinction between a spectral channel and an actual Smith elementary divisor is explicit.

Let S be the saturated image of multiplication by f on R_2, i.e. its rational image intersected with R_2. The Fourier transform over Q_2 diagonalizes multiplication by f and identifies S with the integral group-ring elements whose evaluations vanish on Z_f={h:f(h)=0}. Every evaluation of an element of S is divisible by 4. Here is a proof of the last assertion. For odd read-once trees the locus of signed magnitudes one affinely spans the intrinsic sign cube; simultaneously for even trees the magnitude <=2 locus spans, and a zero signing exists. At a product, combine the respective low loci if at least one child is odd; if both are even, the union of slices where either child is zero spans the product. At an odd+odd sum, unit pairs and both phases give magnitudes 0 or 2. At an even+odd sum, all projected low-even/unit-odd pairs admit a phase of magnitude one, and at an even zero both phases do, so the projection and relative-phase direction span. At an even+even sum, the union with either child zero and the other low spans the child cube and both phases are allowed. The literal base case is immediate. This proves the simultaneous induction. Z_f contains the product of the two unit loci and therefore affinely spans. For u in S, its evaluations modulo 4 equal augmentation(u) minus twice a linear function of h; vanishing at one point forces even augmentation, and vanishing on an affine spanning set forces the resulting affine function divided by two modulo two to be zero everywhere. This proves the divisibility.

Write l_h(u)=u(h)/4, and let Q_lead be the F_2 vector space of all functions h -> l_h(u) mod 2 for u in S. (This is the leading evaluation space called Q in the logarithmic-group-algebra note; do not confuse it with the child polynomial Q.) Let j_0=min_{u in S} v_2(u(0)). Assume j_0=2. We restrict to k>=4 for the following improvement.

Multiplication by f is self-adjoint for the coefficient pairing. On its saturated image the induced injection S^* -> S has inverse pairing

    B_f(u,v)=2^(-d) sum_{h not in Z_f} u(h)v(h)/f(h).

Indeed the Fourier basis gives this inverse, and saturation identifies the quotient of R_2 by the kernel with S^*. Its negative integral Smith valuations are the finite Smith valuations lambda_i of multiplication by f, with sign reversed. Put Lambda=k+d-3. The scaled pairing is

    2^Lambda B_f = sum_{h not in Z_f} 2^delta_h a_h l_h tensor l_h,

where delta_h=k+1-v_2(f(h)), a_h is a 2-adic unit. The origin is the unique delta=0 channel. All others have delta>=1. Since j_0=2, l_0 surjects to Z_2; split S=Z_2 e_0 + W with l_0(e_0)=1 and W=ker l_0. Modulo 2 the scaled pairing has rank one. Its origin block is a unit, so lambda_1=Lambda uniquely. Removing this block by integral Schur complement changes the W block only by terms divisible by 4 (both off-diagonal blocks are even). Consequently the multiplicity n_1 of lambda_i=Lambda-1, including zero valuations if relevant, is exactly the rank over F_2 of

    H_1 = sum_{delta_h=1} (l_h|_W mod 2) tensor (l_h|_W mod 2).

For a least counterexample, the sum has only non-cut-compatible h, by Section 4.

Previously one could bound n_1 by dim Q_lead-1: the image of W in Q_lead is Q_0={q in Q_lead:q(0)=0}, of codimension one. To check surjectivity onto Q_0, lift q by u in S and subtract l_0(u)e_0; the multiplier is even, hence the leading function is unchanged.

**New radical direction.** The group-ring element g=f/2 belongs to R_2, since both odd child polynomials square to 1 modulo 2 in the elementary binary group ring. It vanishes at every zero of f, so g is in S. Its normalized leading function is

    q_g(h)=f(h)/8 mod 2.

At the origin it is zero (v_2(f(0))=k+1). At every loss-one character it is zero because v_2(f(h))=k>=4. If there is any character with v_2(f(h))=3, then q_g is nonzero. Thus q_g belongs to Q_0 and is in the common kernel of every loss-one evaluation functional. This gives an additional independent radical direction, beyond the endpoint condition. Consequently

    n_1 <= min(# loss-one channels, dim Q_lead - 1 - I),

where I=1 if some f(h) has valuation 3, and I=0 otherwise. At a least counterexample, the channel-count term may be taken over non-cut-compatible channels only; all cut-compatible candidates are forbidden. The improvement by one in the dimension bound is exact as a proven bound, not a claim that the new bound is attained.

**Unit-root specialization.** Suppose A=1 and B=product B_i over independent displayed odd factors. The zero locus is the Cartesian product of unit loci. Each local integral evaluation kernel K_i on the unit locus splits as a Z_2 module because its quotient is torsion-free. Hence S is the sum of K_i tensor the other full group rings. Taking evaluations divided by four modulo two gives the direct sum of the local quadratic spaces Q_i (other factors' evaluations modulo two are constants). They have no nonzero constant function, since they vanish on a nonempty unit locus. If some B_i is 3 or 5 modulo 8, the local element (F_i^2-1)/2 tensored with identities proves j_0=2, and setting the remaining factors to unit magnitudes gives a channel with v_2(f)=3. Therefore

    n_1 <= sum_i dim Q_i - 2 <= sum_i binom(d_i,2)-2.

For a two-factor unit root with both local spaces of dimension one and such a congruence factor, lambda_2<=Lambda-2 if a second finite entry exists. This strengthens the earlier first-residual bound of sum_i dim Q_i-1; it does not show that all least unit-root failures have these local space dimensions. If j_0>2, or no valuation-three channel exists, the extra-kernel argument cannot be invoked in this form. If k=3, loss-one channels have valuation 3 and q_g need not vanish on them, so the restriction k>=4 is essential.

## 6. Exact finite checks executed for this note

These checks are independent of the historical large-exponent archives. No actual least failure is supplied.

**A. Independent pruning states:** exact dynamic programming over all reduced tree realizations of up to 17 leaves, tracking triples (original value, restricted value, simplified restricted cost) at fixed original leaf budget. Combine both independent restrictions at sums; at products choose only one active child and keep the other original subtree, remove zero and unit factors. This is a complete state recurrence, not enumeration of optimal trees only. All 81,906 distinct positive R>=2 states (counted with their original leaf budgets) passed the sharp inequality. The exact maximum ratio attained the bound for every saving d=1,...,15. For example d=6 gives 7 instead of (3/2)^6; d=15 gives 163. The recurrence also independently checks the numerical theorem hypotheses.

**B. Intrinsic signs and cut flags:** all 2,183 commutative reduced binary tree shapes of at most 11 leaves, including the literal, were enumerated. All 772,003 intrinsic characters were evaluated exactly. For each tree the set of magnitudes of cut-compatible characters equaled the set {|N-2R|: R a cut pruning}. Among 60 odd-root dyadic displays of value >=8, there were 3,616 nontrivial high channels with loss in [1,k-2], including 1,298 upper-edge channels; 1,280 were cut-compatible, and each gave the predicted positive dyadic pruning. These are counts in general nonsaving displays, not a contradiction to the conditional theorem or a frequency prediction for optimal failures. The remaining 18 edges illustrate that high channels are not automatically cut-compatible.

**C. Direct modular Smith check:** built the XOR convolution matrix of f from its exact inverse Walsh transform, and performed least-valuation pivot elimination modulo 2^24 and 2^26. All five spectra agreed at both precisions and the nonzero rank equaled the count of nonzero Fourier channels. Tracking inverse row operations also recovered the saturated-image leading evaluation space: with precision at least max finite valuation+3, the corresponding divided image columns are congruent modulo 8 to the inverse-row basis and are a saturated lattice basis. All normalized evaluations were divisible by four. The two examples with j_0=2 satisfy the extra-kernel bound; the other three had endpoint evaluation zero in the leading space, so the j_0=2 hypothesis did not hold.

| Odd root | d | dim Q_lead | j_0=2? | Loss-one channels | Some f(h) v2=3? | Largest finite valuation | Multiplicity at Lambda-1 (if applicable) |
|---|---:|---:|---|---:|---|---:|---:|
|1+3*5=16|5|2|yes|1|yes|6|0|
|1+3*3*7=64|8|3|yes|0|yes|11|0|
|7+9=16|8|1|no|26|yes|7|not applicable|
|3+13=16|7|1|no|4|yes|4|not applicable|
|5+27=32|9|1|no|0|yes|9|not applicable|

Use 5=1+2*2, 7=1+2*3, 13=1+3*(2*2); 9,27 as products of threes. These are exact finite algebra checks, not large counterexample searches. The 16 unit-root case has one loss-one character but its residual rank is zero; the new dimension argument proves this directly.

### Reproduction of A, B, and the distance table (Python 3, no external dependencies)

```python
from fractions import Fraction
from functools import lru_cache

M=17
E=[0,1]+[0]*(M-1)
for c in range(2,M+1):
    E[c]=max(c,max(E[i]*E[c-i] for i in range(1,c)))
S=[set() for _ in range(M+1)]
S[1]={(1,0,0),(1,1,1)}
checks=0
best={}
for L in range(2,M+1):
    for i in range(1,L//2+1):
        j=L-i
        for n,r,c in S[i]:
            for m,s,t in S[j]:
                S[L].add((n+m,r+s,c+t))
                if n>1 and m>1:
                    S[L].add((n*m,r*m,0 if r==0 else j if r==1 else c+j))
                    S[L].add((n*m,n*s,0 if s==0 else i if s==1 else i+t))
    for n,r,c in S[L]:
        if r<2: continue
        d=L-c
        checks+=1
        B=1 if d==0 else Fraction(3,2) if d==1 else 1+E[d-1]
        assert Fraction(n,r)<=B
        if d: best[d]=max(best.get(d,0),Fraction(n,r))
assert checks==81906
assert all(best[d]==(Fraction(3,2) if d==1 else 1+E[d-1])
           for d in range(1,M-1))

@lru_cache(None)
def trees(l):
    if l==1: return (None,)
    out=[]
    for i in range(1,l//2+1):
        j=l-i
        for ai,a in enumerate(trees(i)):
            for bi,b in enumerate(trees(j)):
                if i==j and ai>bi: continue
                out.append(('+',a,b))
                if i>1 and j>1: out.append(('*',a,b))
    return tuple(out)
@lru_cache(None)
def val(T):
    if T is None: return 1
    op,A,B=T
    return val(A)+val(B) if op=='+' else val(A)*val(B)
@lru_cache(None)
def spectrum(T):
    if T is None: return ((1,True),)
    op,A,B=T
    a,b=spectrum(A),spectrum(B)
    if op=='+':
        return tuple((x+phase*y,ca and cb)
                     for x,ca in a for y,cb in b for phase in (1,-1))
    return tuple((x*y,(ca and j==0) or (cb and i==0))
                 for i,(x,ca) in enumerate(a) for j,(y,cb) in enumerate(b))
@lru_cache(None)
def cuts(T):
    if T is None: return frozenset((0,1))
    op,A,B=T
    if op=='+':
        return frozenset(x+y for x in cuts(A) for y in cuts(B))
    return (frozenset(x*val(B) for x in cuts(A)) |
            frozenset(val(A)*y for y in cuts(B)))
def v2(n):
    assert n
    return (abs(n)&-abs(n)).bit_length()-1
shapes=chars=roots=high=edges=compatible=0
for L in range(1,12):
    for T in trees(L):
        n=val(T)
        spec=spectrum(T)
        shapes+=1
        chars+=len(spec)
        assert {abs(x) for x,c in spec if c}=={abs(n-2*r) for r in cuts(T)}
        if T is None or T[0]!='+' or n<8 or n&(n-1): continue
        _,A,B=T
        if not (val(A)%2 and val(B)%2): continue
        k=n.bit_length()-1
        roots+=1
        for i,(p,cp) in enumerate(spectrum(A)):
            for j,(q,cq) in enumerate(spectrum(B)):
                f=q*q-p*p
                if not f or (i==0 and j==0): continue
                a=v2(f)-1
                if a<2: continue
                loss=k-a
                assert 1<=loss<=k-2
                w=abs(p+q) if v2(p+q)==a else abs(p-q)
                t=w//2**a
                assert t%2 and 1<=t<2**loss
                high+=1
                if t==2**loss-1:
                    edges+=1
                    if cp and cq:
                        compatible+=1
                        assert 2**(k-loss-1) in cuts(T)
assert (shapes,chars,roots,high,edges,compatible)==(2183,772003,60,3616,1298,1280)
def grow(l):
    if l<2: return int(l==1)
    a,b=divmod(l,3)
    return 3**a if b==0 else 4*3**(a-1) if b==1 else 2*3**a
def bound(d): return 1 if d<=0 else Fraction(3,2) if d==1 else 1+grow(d-1)
assert [next(j for j in range(1,1000) if 2**j<=bound(2*j-e))
        for e in range(1,10)]==[19,30,38,49,57,68,76,84,95]
```

For C, exact Walsh inversion gives coefficients c_g=2^(-d) sum_h f(h)(-1)^(g.h); the matrix entry at (i,j) is c_(i XOR j). At each elimination step over Z/(2^p), select an entry of minimal valuation v in the remaining block, swap to the diagonal, divide its odd part using the modular inverse so the pivot is 2^v, then subtract the row and column multiples obtained by exact division by 2^v. Record v. Track inverse left operations on an identity matrix Uinv (a row swap swaps corresponding Uinv columns; scaling a pivot row by a unit inverse scales the corresponding Uinv column by that unit; subtracting multiples of pivot row from other rows adds those multiples of the corresponding Uinv columns to the pivot column). For rank r, the first r columns of Uinv modulo 8 give a saturated image basis modulo 8: the divided transformed image columns are integral, belong to S, and have independent reductions modulo 2. The precision margin p>=max(v)+3 ensures their mod-8 agreement. Apply the integer Walsh transform to these columns, reduce mod 8 and divide by 4 to get the matrix of leading evaluation functions; GF(2) row elimination yields dim Q_lead. Its origin row is nonzero iff j_0=2. This describes the exact checks in C, including the saturation calculation and rank comparison, without using floating point or a rational Fourier approximation.

## 7. Boundaries and remaining work

The principal new result is an exact independent-cut efficiency theorem, with a provably sharp resource envelope and a substantially enlarged forbidden range when combined with leastness. The spectral transfer is a restriction on actual cut-compatible character loci, not a proof that a high Smith layer must contain such a character. The radical refinement removes one more dimension from the first residual layer, but does not guarantee the layer vanishes except in the stated small-dimensional cases. For non-cut-compatible characters, the two sign fibers may duplicate multiplicative contexts, so neither the new efficiency theorem nor a cost-free fiber reconstruction is valid. No claim that a forbidden-edge channel is inevitable, that every least root has j_0=2, or that the next residual Smith gap resolves the conjecture is made.

An especially focused next problem is to show that the actual first residual form cannot be supported entirely on non-cut-compatible channels under the low-defect and minimal-root-factor constraints, or to construct an optimal nonsaving family showing that such a stronger implication fails. Another is to quantify the cost of a small number of simultaneous active product branches between the sharp cut bound and the arbitrary-pruning bound. Both are open here.

Inputs read on current Git main before developing the proof:
* [Combinatorial structure of minimum counterexamples](combinatorial-minimum-counterexamples.md), §§6–10 (blob a80174c0c1fdda62d441da1b2f569045d8f18107): universal arbitrary-deletion efficiency and leastness.
* [Logarithmic group algebras and high torsion](logarithmic-group-algebras-and-high-torsion.md), §§3–9 (blob 7c9dbe60cf4acb30fb3561a93a20f83d2674cb11): saturation, inverse pairing and first residual rank.
* [Homological complexity and binary rigidity](homological-complexity-binary-rigidity-xxix.md) (blob dbe34ba802e54b83182d9b726f0e9e0aa56cfd4e), [cost-filtered spectral repair](cost-filtered-spectral-repair.md), and [Gram geometry](gram-matrix-tree-theory.md) were consulted to distinguish the present independent-pruning and Smith arguments from prior invariants. No new Betti inequality is claimed.

No Drive migration, deletion, archive replay, changes to existing proofs, or repository visibility changes were performed. The prior results are preserved. The sharp theorem, spectral edge transfer, and extra radical proof are independent of the finite regression counts.

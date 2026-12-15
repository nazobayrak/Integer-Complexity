# S57 general prime-cost menus: bounded periods and exact cone tail removal

Sources: d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones/README.md; 688ce662aa3d417dae668b6e55e0a6aaff29c6ad/research-tracks/ic-s57/general-prime-order-plateaus-dec15.md.
Scope: reusable positive weighted arithmetic-tree atoms A_e=1+c*b^e, integer b>=2,c>=1,e>=0, distinct primes p,r neither dividing bc, augmented charge g(e)=gamma+beta*e with gamma,beta>=0; product tree without sharing. Fixed finite menu may coexist. No literal-one complexity.

## Bounded horizon theorem
For horizons P,R>=1 let M=lcm(ord_{p^P}(b),ord_{r^R}(b)). The capped vector (min(P,v_p(A_e)),min(R,v_r(A_e))) is periodic modulo M by modular equality of A_e. Replacing each exponent by its least nonnegative residue modulo M preserves capped valuations and cannot increase charge. For any nonnegative covering target q<=(P,R), capped feasibility equals full feasibility, since capped sums reach each threshold iff original sums do. Thus all such optimum costs (or infima) coincide with those for the finite menu e=0,...,M-1. Each family in a finite union is reduced independently. For positive-only exponents use representatives 1,...,M. Negative slope defeats the least-residue replacement: costs tend to minus infinity within any live class if repetitions/exponents are unrestricted. Zero slope works for bounded horizons.

## Exact distinction between periods
b=3,c=40,p=11,r=7,P=R=2: ord_121(3)=5 (plateau from 3^5-1=242), ord_49(3)=42, M=210. At e=31 and e=241 the full valuation vectors are (3,0),(2,0), while their capped vectors are both (2,0). For tight lattice Lambda=Z(2,1)+Z(1,2), index 3, the residue is coordinate sum mod 3. These exponents are congruent mod M but have distinct lattice classes. Thus capped exponent periods cannot be used as periods of the full valuation quotient.

## Exact tail-removal criterion for a fixed cone
Assume a finite fixed menu with independent tight v1,v2 and a nonnegative support lambda; let ell(e)=g(e)-lambda*d(e), and suppose all reduced charges are nonnegative. Include the formal negative unit slack steps of the pinned theorem, with lengths lambda_j. Let L^B_s be shortest residue distances for fixed menu plus e<B, on Z^2/Lambda. Infinite and finite shortest distances coincide iff every omitted atom satisfies ell(e)>=L^B_[d(e)]. Necessity: the omitted one-step path would otherwise improve a distance. Sufficiency: replace each omitted edge by a finite shortest path of the same residue and no larger charge. This is an iff for graph distances, not an iff for all covering costs. For each residue choose a finite shortest simple path of signed displacement z_s. As in the pinned theorem, if q-z_[q] is in the nonnegative span of v1,v2, it is also in their integer span, so append tight atoms; discarding formal slack yields a covering multiset. The infinite optimum and finite optimum equal lambda*q+L^B_[q] there. Outside these shifted cones no equality is asserted.

Effective sufficient hypothesis: kappa=max(lambda_1/log(p),lambda_2/log(r)), beta>kappa*log(b). Since p^v_p*r^v_r divides A_e, lambda*d(e)<=kappa*log(A_e)<=kappa*(log(c+1)+e*log(b)). Let U be maximum residue distance in graph of fixed menu and slack alone. Then B=max(0,ceil((U-gamma+kappa*log(c+1))/(beta-kappa*log(b)))) suffices: all e>=B have ell(e)>=U>=L^B_[d(e)]. Check e<B for ell>=0 to certify global support. Logs can be bounded rigorously or replaced by exact integer comparisons as in control. Strict slope condition is sufficient, not necessary; exact iff is the residue-tail test. For zero slope a uniform finite covering reduction on unbounded targets can fail: b=3,c=40,p=11,r=7,g=1, no fixed menu. By the live 11-adic lift every q has some atom covering (q,0), so optimum=1 for all positive q. Any finite subset has bounded 11-valuation per atom and eventually requires multiple atoms (or is infeasible). This is not a counterexample to the positive-support cone theorem.

## Concrete cone control
Fixed atoms (2,1),(1,2), charge 3 each, realized as arbitrary weighted leaves 11^2*7 and 11*7^2. lambda=(1,1), g(e)=1+e. Slack-only residue distances <=2. For e>=9, A_e<=41*3^e < 7^(2+2e/3) because 41<49 and 3^3<7^2; sum of valuations <=log_7(A_e). Thus ell(e)>e/3-1>=2. Exact cutoff B=9 suffices. At e=0..8 reduced charges are [1,0,3,4,4,6,5,8,9], so support is global. Atom e=1 has d=(2,0), charge 2, zero reduced length. Its class 2 generates all three classes, hence L_s=0 for all. Choose signed displacements z_0=(0,0), z_1=(4,0), z_2=(2,0) (paths of 0,2,1 copies of e=1). On q-z in the tight cone, H(q)=q_1+q_2; actual product cost subtracts outer multiplication fee mu for nonempty targets. These chosen paths are simple in quotient. This is a concrete marginal improvement over the fixed-only residue graph. Charge 1+e is realizable by nonnegative schema weights, e.g. outer fee zero, coefficient leaf weight 1, unit leaf weight 0, base leaf weight 1 and node fees zero.

## Executed exact replay (Python 3)
```python
from math import lcm

def v(n,p):
    k=0
    while n%p==0:n//=p;k+=1
    return k

def order(b,m):
    x=b%m;d=1
    while x!=1:x=x*b%m;d+=1
    return d

def atom(e):
    n=1+40*3**e
    return (v(n,11),v(n,7),1+e)

def dp(menu,B):
    H=[[0]*(B+1) for _ in range(B+1)]
    for x in range(B+1):
        for y in range(B+1):
            if x or y:
                H[x][y]=min((g+H[max(0,x-a)][max(0,y-b)] for a,b,g in menu if (x and a) or (y and b)),default=10**9)
    return H
M=lcm(order(3,121),order(3,49));assert M==210
for e in range(3*M):
    assert tuple(min(2,x) for x in atom(e)[:2])==tuple(min(2,x) for x in atom(e%M)[:2])
assert atom(31)[:2]==(3,0) and atom(241)[:2]==(2,0)
fixed=[(2,1,3),(1,2,3)]
assert dp(fixed+[atom(e) for e in range(M)],2)==dp(fixed+[atom(e) for e in range(3*M)],2)
assert [g-a-b for a,b,g in map(atom,range(9))]==[1,0,3,4,4,6,5,8,9]
B=40
# B copies of (2,1) cover all q in [0,B]^2 at cost 3B.
# Positive charges imply no optimum uses e>=3B.
full=dp(fixed+[atom(e) for e in range(3*B)],B)
finite=dp(fixed+[atom(e) for e in range(9)],B)
assert all(full[x][y]>=x+y for x in range(B+1) for y in range(B+1))
inside=0;outside_diff=0;outside_strict=0
for x in range(B+1):
    for y in range(B+1):
        if not (x or y):continue
        z=[0,4,2][(x+y)%3];u=x-z
        if 2*u>=y and 2*y>=u:
            assert full[x][y]==finite[x][y]==x+y
            inside+=1
        else:
            outside_diff+=full[x][y]!=finite[x][y]
            outside_strict+=full[x][y]>x+y
print(M, 'period checks',3*M,'inside',inside,'outside difference',outside_diff,'outside strict',outside_strict)
```
Observed output: 210 period checks 630 inside 838 outside difference 0 outside strict 518.
The full reference DP is exact even for the initially unbounded menu on this rectangle, by the 120 upper bound on cost. Of 1680 nonzero targets, 838 lie in the chosen shifted cones, 842 outside; 518 outside strictly exceed the residue lower bound. The nine-exponent menu also agrees on the other targets in this finite rectangle, not claimed globally. Replay does not enumerate an infinite tail; the inequalities prove the reduction. No other research tracks modified.

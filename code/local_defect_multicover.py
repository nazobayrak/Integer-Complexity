#!/usr/bin/env python3
"""Certified low-rung local-defect thresholds (odd primes !=3), CRT, multicover.
Exact thresholds 1+r*epsilon for r<=3; otherwise returns lower bound
1+c0 and a constructive upper bound if r<=search_r. No unsupported exact claims.
"""
from itertools import combinations
from functools import lru_cache
from fractions import Fraction
from math import gcd, lcm, isqrt
from itertools import product

def vp(n,p):
    assert n>0
    k=0
    while n%p==0: k+=1; n//=p
    return k

def prime(p):
    return p>=2 and all(p%d for d in range(2,isqrt(p)+1))

@lru_cache(None)
def order(p):
    x=3%p; r=1
    while x!=1: x=x*3%p; r+=1
    return r

@lru_cache(None)
def local(p,E):
    m=p**E; d={1:0}; x=3%m
    while x!=1:
        d[x]=len(d); x=x*3%m
    return m,len(d),d

def crt(a,m,b,n):
    g=gcd(m,n)
    if (b-a)%g: return None
    k=((b-a)//g*pow(m//g,-1,n//g))%(n//g) if n//g>1 else 0
    return (a+m*k)%lcm(m,n),lcm(m,n)

@lru_cache(None)
def compatibility(P,r):
    assert P and all(prime(p) and p not in (2,3) for p in P)
    a,m=0,1; rows=[]
    for p in P:
        o=order(p); e=vp(3**o-1,p)
        E=e+max((vp(order(q),p) for q in P if q!=p),default=0)
        mod,period,logs=local(p,E)
        target=(-pow(2,-r,mod))%mod
        if target not in logs: return None
        b=logs[target]; rows.append((p,mod,b,period))
        z=crt(a,m,b,period)
        if z is None: return None
        a,m=z
    assert all(pow(3,a,mod)*pow(2,r,mod)%mod==mod-1 for p,mod,b,period in rows)
    return a,m,tuple(rows)

@lru_cache(None)
def rung(P):
    for r in range(4):
        if compatibility(P,r) is not None: return r
    return None

def cost_less(a,b):
    # a=(s,r) represents s+r*epsilon. Exact comparison via 3^(ds+2dr) vs 2^(3dr).
    s,r=a[0]-b[0],a[1]-b[1]; u=s+2*r; v=3*r
    left=Fraction(3)**u; right=Fraction(2)**v
    return left<right

def multicover(P,demand):
    """Exact if all nonempty subset rungs known; otherwise no silent approximation."""
    subsets=[]
    for j in range(1,len(P)+1):
        for inds in combinations(range(len(P)),j):
            S=tuple(P[i] for i in inds); r=rung(S)
            if r is None: raise ValueError(f'Unresolved threshold {S}')
            subsets.append((inds,S,r))
    @lru_cache(None)
    def dp(x):
        if not any(x): return (0,0),()
        i=next(i for i,v in enumerate(x) if v)
        best=None
        for inds,S,r in subsets:
            if i not in inds: continue
            y=tuple(max(0,v-(j in inds)) for j,v in enumerate(x))
            val,blocks=dp(y); cand=(val[0]+1,val[1]+r)
            if best is None or cost_less(cand,best[0]): best=cand,(S,)+blocks
        return best
    return dp(tuple(demand))

def test_lifts(P,r,j):
    a,m=0,1
    for p in P:
        mod,per,logs=local(p,j)
        target=(-pow(2,-r,mod))%mod
        if target not in logs:return False
        z=crt(a,m,logs[target],per)
        if z is None:return False
        a,m=z
    assert all((pow(3,a,p**j)*pow(2,r,p**j)+1)%p**j==0 for p in P)
    return True

def exact_eleven():
    # Defect comparisons are exact: 3^delta = 3^cost/n^3.
    D=Fraction(3**11,40**3)
    assert D<3 and Fraction(243,125)**2>D
    assert Fraction(3)/Fraction(41,40)**3>D
    assert Fraction(9)/Fraction(42,40)**3>D
    assert Fraction(27,8)>D
    # All noncanonical additive blocks at defect <= log_3 D have a<=2,b<40.
    C=[0]+[100]*41; C[1]=1
    for n in range(2,42):
        C[n]=min([C[i]+C[n-i] for i in range(1,n//2+1)] +
                 [C[i]+C[n//i] for i in range(2,isqrt(n)+1) if n%i==0])
    atoms=[]
    for n in range(5,42):
        c=min(C[i]+C[n-i] for i in range(1,n//2+1)); q=Fraction(3**c,n**3)
        if q<=D:atoms.append((n,c,q))
    ys={}
    for n,c,q in [(1,0,Fraction(1))]+atoms:
        r=0
        while q*Fraction(9,8)**r<=D:
            z=n*2**r
            while z%3==0:z//=3
            t=q*Fraction(9,8)**r
            ys[z]=min(t,ys.get(z,t));r+=1
    targets={(-pow(3,v,121))%121 for v in range(5)}
    matches={y:q for y,q in ys.items() if y%121 in targets}
    assert matches=={40:D}
    print('11 threshold correction: order lifting exponent',vp(3**order(11)-1,11))
    print('11 noncanonical atoms (value, cost):',[(n,c) for n,c,q in atoms])
    print('11 candidate cores:',sorted(ys),'matching core:',matches)
    print('11 exact A=Theta=12-3log_3(40)')

def main():
    exact_eleven()
    ps=tuple(p for p in range(5,100) if prime(p)); singles={p:rung((p,)) for p in ps}
    print('Singleton rungs:',singles)
    count=0; violations=[]; exact=0
    for triple in combinations(ps,3):
        t=rung(triple)
        for b in triple:
            a,c=[p for p in triple if p!=b]
            ab=rung(tuple(sorted((a,b)))); bc=rung(tuple(sorted((b,c)))); br=singles[b]
            if None in (ab,bc,br): continue
            # If unknown triple, use strict bound >=1+c0 >1+3 epsilon.
            if t is not None and ab+bc<t+br or t is None and ab+bc<=3+br:
                violations.append((a,b,c,ab,bc,br,t))
                exact+=t is not None
        count+=1
    print('Triples scanned:',count,'certified oriented submodularity violations:',len(violations),'all four thresholds exact:',exact)
    for v in sorted(violations,key=lambda v:(max(v[:3]),v[:3]))[:12]: print('witness',v)
    for a,b,c,ab,bc,br,t in sorted(violations,key=lambda v:(max(v[:3]),v[:3]))[:1]:
        for S in [tuple(sorted((a,b))),(b,),tuple(sorted((b,c))),tuple(sorted((a,b,c)))]:
            print('CRT certificate',S,[(r,compatibility(S,r)) for r in range(4)])
    for x in [(0,0),(1,1),(2,3),(4,1),(10,10)]:
        ans,bs=multicover((5,7),x); assert ans==(max(x),min(x)); print('5,7 demand',x,'cost (units, eps)',ans,'blocks',bs)
    for S in [(5,7),(7,79),(7,),(5,79),(5,7,79)]:
        r=rung(S); print('Exact witness',S,r,compatibility(S,r))
    P=(5,7,79); closed_checks=0
    for a,b,c in product(range(7),repeat=3):
        m=max(a,b,c); x=max(0,a+b-m); y=max(0,a+c-m)
        ans,_=multicover(P,(a,b,c))
        assert ans==(m,x+y+max(0,x+y-a)),((a,b,c),ans)
        closed_checks+=1
    print('Three-prime closed formula checks:',closed_checks)
    checks=0
    for size in (1,2,3):
        for P in combinations((5,7,11,13,17,19),size):
            for r in range(4):
                expected=compatibility(P,r) is not None
                # Precision 3 suffices for these small primes, verified independently.
                assert test_lifts(P,r,3)==expected,(P,r)
                checks+=1
    print('Independent precision-three CRT lift checks:',checks)
if __name__=='__main__':main()

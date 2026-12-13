#!/usr/bin/env python3
"""Exact finite window for four-term q=3 smooth cores (see companion note).
No use of floating point.  Every surviving tuple is a relaxed arithmetic
candidate, not automatically an expression of minimum complexity.
"""
import argparse
from bisect import bisect_left
from itertools import combinations
from time import perf_counter


def digits3(n):
    pos = []
    j = 0
    while n:
        n, r = divmod(n, 3)
        pos.extend([j] * r)
        if len(pos) > 4:
            return None
        j += 1
    return pos


def inverse_G(g):
    """All i<j, j-i>=2, k>=0, u=1+[(i-j) odd] with
       g=3^i+3^j+2^u 3^k.  Exactly four initial trit tokens."""
    digits = digits3(g)
    if digits is None or len(digits) not in (2, 4):
        return set()
    bags = [digits] if len(digits) == 4 else [
        digits[:t] + digits[t+1:] + [e-1]*3
        for t, e in enumerate(digits) if e > 0]
    out = set()
    for bag in bags:
        for p,q in combinations(range(4),2):
            x,y = sorted((bag[p],bag[q]))
            if y-x not in (0,1): continue
            u = 1 if x==y else 2
            i,j = sorted(bag[t] for t in range(4) if t not in (p,q))
            if j-i>=2 and u==1+(j-i)%2:
                out.add((i,j,x,u))
    return out


def v2(n): return (n & -n).bit_length()-1


def minimum_laminar_cost(terms):
    """Exact additive-only formal expansion cost, unit restored at sum leaves.
    Each entry (binary exponent, ternary exponent).  Allows small sums, which
    can subsequently be normalized without increasing q or cost."""
    m = len(terms)
    mins = [(0,0)]*(1<<m)
    dp = [0]*(1<<m)
    for s in range(1,1<<m):
        ids=[j for j in range(m) if s>>j&1]
        b=min(terms[j][0] for j in ids); t=min(terms[j][1] for j in ids)
        mins[s]=(b,t)
        if len(ids)==1: continue
        best=10**99
        a=(s-1)&s
        while a:
            z=s^a
            if z and a<z:
                cost=0
                for child in (a,z):
                    c,d=mins[child]
                    w=2*(c-b)+3*(d-t)
                    cost+=w+dp[child]
                    if child&(child-1)==0 and w==0: cost+=1
                best=min(best,cost)
            a=(a-1)&s
        dp[s]=best
    b,t=mins[-1]
    return 2*b+3*t+dp[-1] if m>1 else max(1,2*b+3*t)


def window(A):
    assert A>=15
    p2=[1<<a for a in range(A+1)]
    # Enough powers for N=2^a 3^b, b<=A+2 by four-token carry bound.
    p3=[1]
    for _ in range(2*A+4): p3.append(p3[-1]*3)
    puremax=bisect_left(p3,p2[A]+1)-1
    powers3={p3[j]:j for j in range(puremax+1)}
    mod=3
    depth=1
    while 2*(mod//3)<=A:
        mod*=3; depth+=1
    dlog={pow(2,d,mod):d for d in range(A+1)}
    assert len(dlog)==A+1
    candidates=set(); checks0=checks1=0; acceptedG=0; modular_hits=0
    # Pure l>0: min(i,j,k)=0.  h is EXACTLY v2(G), since a>h.
    def check_G(i,j,k,u):
        nonlocal checks1,acceptedG,modular_hits
        G=p3[i]+p3[j]+(p3[k]<<u)
        checks1+=1
        if G>=p2[A] or G%32: return
        h=v2(G)
        if h+11>A: return
        acceptedG+=1
        odd=G>>h
        def add(d,l):
            a=d+h
            if a<15 or a>A or d<11: return
            if 2*h+3*max(i,j,k,l)>2*a: return
            candidates.add((a,0,h,l,i,j,k,u))
        # small positive l: exactly test binary power
        for l in range(1,depth):
            n=odd+p3[l]
            if n&(n-1)==0:
                add(n.bit_length()-1,l)
        # large l: d determined uniquely by odd mod 3^depth
        d=dlog.get(odd%mod)
        if d is None or d+h>A or d<11: return
        modular_hits+=1
        l=powers3.get(p2[d]-odd)
        if l is not None and l>=depth: add(d,l)
    for j in range(2,puremax+1):
        for k in range(puremax+1):
            check_G(0,j,k,1+j%2)
    for i in range(1,puremax+1):
        for j in range(i+2,puremax+1):
            check_G(i,j,0,1+(j-i)%2)
    # l=0: covers both b=0 and b>0. All b>0 must have l=0.
    # For each h find largest b with digit mass of (-2^h) mod 3^b <=4.
    # The suffix digit mass is monotone and eventually unbounded.
    bcap={}
    K0=[6*p for p in p3]
    maxh=0
    caps={}
    for a in range(15,A+1):
        K=bisect_left(K0,p2[a]-p2[a-11])
        hmax=min(a-11,a-(3*K+1)//2)
        caps[a]=hmax; maxh=max(maxh,hmax)
    for h in range(5,maxh+1):
        b=1
        while digits3((-p2[h])%p3[b]) is not None: b+=1
        bcap[h]=b-1
    # Suffix check at a fixed modulus, precomputed by enumerating all
    # at-most-four-token bags (equivalent to digit sum <=4).
    from itertools import combinations_with_replacement
    depth0=13; mod0=3**depth0
    good={0}
    for r in range(1,5):
        for xs in combinations_with_replacement(range(depth0),r):
            if any(xs.count(x)>2 for x in xs): continue
            good.add(sum(p3[x] for x in xs))
    p2mod=[x%mod0 for x in p2]
    bmax=max(bcap.values(),default=0)
    p3mod=[p3[b]%mod0 for b in range(bmax+1)]
    suffix_hits=0
    for a in range(15,A+1):
        for h in range(5,caps[a]+1):
            for b in range(bcap[h]+1):
                checks0+=1
                if (p2mod[a]*p3mod[b]-p2mod[h])%mod0 not in good: continue
                suffix_hits+=1
                G=p2[a]*p3[b]-p2[h]
                for i,j,k,u in inverse_G(G):
                    if min(i,j,k)>0 and b>0: continue
                    if 2*h+3*max(i,j,k)>2*a+3*b: continue
                    candidates.add((a,b,h,0,i,j,k,u))
    print('A',A,'pure l>0 exponent max',puremax,'modulus',mod,'order',2*mod//3)
    print('normalized G assignments',checks1,'v2/height survivors',acceptedG,'large-l residue hits',modular_hits)
    print('l=0 h cap max',maxh,'b cap max',bmax,'(a,h,b) checks',checks0,'suffix hits',suffix_hits)
    print('relaxed arithmetic candidates after necessary resource tests',len(candidates))
    survivors=[]
    for a,b,h,l,i,j,k,u in sorted(candidates):
        assert p2[a]*p3[b]==p3[i]+p3[j]+(p3[k]<<u)+(p3[l]<<h)
        c=minimum_laminar_cost([(0,i),(0,j),(u,k),(h,l)])
        if c<=2*a+3*b:
            survivors.append((a,b,h,l,i,j,k,u,c))
    print('candidates within exact laminar cost envelope',len(survivors))
    print('survivors',survivors[:50])
    return candidates,survivors


def regression():
    from collections import defaultdict
    from itertools import product
    # Independent exhaustive three-term generation tests inverse coverage
    for i,j,k in product(range(8),repeat=3):
        if j-i<2: continue
        u=1+(j-i)%2; g=3**i+3**j+(1<<u)*3**k
        assert (i,j,k,u) in inverse_G(g)
    for g in range(1,2000):
        for i,j,k,u in inverse_G(g):
            assert g==3**i+3**j+(1<<u)*3**k
    # Compare exact laminar recurrence against direct allocation of all
    # common binary/ternary atoms, rather than forced maximal factoring.
    from functools import lru_cache
    @lru_cache(None)
    def brute(ts):
        if len(ts)==1: return max(1,2*ts[0][0]+3*ts[0][1])
        best=10**9; m=len(ts)
        for b in range(min(x for x,y in ts)+1):
            for t in range(min(y for x,y in ts)+1):
                for mask in range(1,(1<<m)-1):
                    l=tuple((x-b,y-t) for k,(x,y) in enumerate(ts) if mask>>k&1)
                    r=tuple((x-b,y-t) for k,(x,y) in enumerate(ts) if not mask>>k&1)
                    best=min(best,2*b+3*t+brute(l)+brute(r))
        return best
    import random
    rng=random.Random(20261213)
    for _ in range(300):
        ts=tuple((rng.randrange(4),rng.randrange(5)) for _ in range(4))
        assert brute(ts)==minimum_laminar_cost(ts),ts
    print('regression: inverse enumeration and 300 independent exhaustive allocation checks passed')

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--max-a',type=int,default=1024)
    args=parser.parse_args();start=perf_counter();regression();window(args.max_a)
    print('wall seconds',round(perf_counter()-start,3))

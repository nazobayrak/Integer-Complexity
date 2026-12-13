#!/usr/bin/env python3
"""Conditional U-root sieve at the hypothetical first failing exponent k.
Requires Python 3 + sympy. Only fully factored Mersenne numbers with prime
factors below 2**64 are used (sympy.isprime is deterministic in that range).
This is not a proof of any entire exponent unless every root class is excluded.
"""
import itertools, math, sympy as sp
from functools import lru_cache

MAXC=1000
M=[0,1]+[0]*(MAXC-1)
for c in range(2,MAXC+1):
    q,r=divmod(c,3)
    M[c]=3**q if r==0 else (4*3**(q-1) if r==1 else 2*3**q)
from bisect import bisect_left

def g(n): return bisect_left(M,n,1)

# exact small costs via recurrence
LIM=2048
C=[0,1]+[0]*(LIM-1)
for n in range(2,LIM+1):
    C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,math.isqrt(n)+1):
        if n%a==0:C[n]=min(C[n],C[a]+C[n//a])

@lru_cache(None)
def ub(n):
    if n<=LIM:return C[n]
    # radix Horner, valid positive expression (zero digits omitted)
    ans=10**9
    for b in (2,3,4,5,6,7,8,9,12,16):
        x=n; cost=0
        while x>=b:
            x,r=divmod(x,b);cost+=C[b]+C[r]
        ans=min(ans,cost+C[x])
    return ans

def padded(n,k,Q=64):
    """C(n) >= max(2j - U(q) - U(2**j-q*n)), q>=1, j<k.
    If q=1 no factor cost; if remainder=0 no addition cost.
    It suffices here to test the first dyadic anchor above q*n; not exhaustive.
    """
    best=g(n)
    for q in range(1,Q+1):
        z=q*n; j=(z-1).bit_length()
        if j>=k:break
        r=(1<<j)-z
        best=max(best,2*j-(0 if q==1 else C[q])-ub(r))
    return best

def divisors(f):
    ds=[1]
    for p,e in f.items():ds=[d*p**i for d in ds for i in range(e+1)]
    return sorted(ds)

def run(k):
    B=(1<<k)-1
    f=sp.factorint(B,limit=100000)
    if any(p>=2**64 or not sp.isprime(p) for p in f):return None
    assert math.prod(p**e for p,e in f.items())==B
    ds=divisors(f)
    pairs=[(d,B//d) for d in ds if 1<d<=math.isqrt(B)]
    if not pairs:return {'k':k,'pairs':0}
    # 1+PQ requires C(P)+C(Q)<=2k-2 for even one leaf saving.
    budget=2*k-2
    b0=[(d,q) for d,q in pairs if g(d)+g(q)<=budget]
    bounds={d:(C[d] if d<=LIM else padded(d,k)) for d in ds if d>1}
    b1=[(d,q) for d,q in b0 if bounds[d]+bounds[q]<=budget]
    # Bottom-up product/add lower bound. Use exact small costs. Every divisor
    # has all its factor pairs in ds; optional skip expensive DP for large lattices.
    if len(ds)<=4096:
        for i,d in enumerate(ds):
            if d<=LIM:continue
            add=1+g(d-1) if d>2 else 2
            mul=10**9
            for a in ds[1:i]:
                if a*a>d:break
                if d%a==0:mul=min(mul,bounds[a]+bounds[d//a])
            bounds[d]=max(bounds[d],min(add,mul))
    b2=[(d,q) for d,q in b1 if bounds[d]+bounds[q]<=budget]
    return {'k':k,'pairs':len(pairs),'growth_survivors':len(b0),'padding_survivors':len(b1),'recursive_survivors':len(b2),'dp':len(ds)<=4096,'max_gain':max(bounds[d]-g(d) for d in bounds),'smallest_remaining_pair':b2[0] if b2 else None}

if __name__=='__main__':
    import sys,json
    ks=map(int,sys.argv[1:]) if len(sys.argv)>1 else (135,136)
    for k in ks:
        print(json.dumps(run(k) or {'k':k,'skipped':'unverified complete factorization below 2**64'}),flush=True)

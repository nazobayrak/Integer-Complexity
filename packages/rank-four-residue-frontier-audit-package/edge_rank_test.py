"""Test rank-four residue additive bounds on the two unresolved lattices."""
from topk_test import read,rejects,small_cost,maxval
from itertools import product
from math import prod,isqrt,gcd
from bisect import bisect_left
from functools import cache
import sympy as s

@cache
def cert(p):
    if p<1000000:return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
    if not s.isprime(p):return False
    F=1
    for q,e in s.factorint(p-1,limit=500000).items():
        q=int(q)
        if cert(q) and any(pow(a,p-1,p)==1 and gcd(pow(a,(p-1)//q,p)-1,p)==1 for a in range(2,80)):
            F*=q**e
        if F*F>p:return True
    return False

families={15:[103,56401,20607870062509,11642393040307020093043],21:[5,1427,205721717,215783795363,4400544809067809803]}
M=maxval(280);C=small_cost(2000)
D={};A={};B={}
for a,ps in families.items():
    assert len(set(ps))==len(ps) and all(cert(p) for p in ps) and prod(ps)==2**140-a
    D[a]=sorted(prod(p for p,b in zip(ps,bits) if b) for bits in product((0,1),repeat=len(ps)))
    A[a]={n:bisect_left(M,n) for n in D[a][1:-1]};B[a]=A[a].copy()
    # exact additive complexity for small values
    for n in A[a]:
        if n<len(C):A[a][n]=B[a][n]=min(C[i]+C[n-i] for i in range(1,n//2+1))
for m in (2,3,4,5,6,7,8,9,10,12,15,16,18,24,27,30,32,36,48,60,64,81,96,128):
    rows=read(280,m)
    for a in families:
        for n in A[a]:
            while A[a][n]<=280 and rejects(n,rows[A[a][n],n%m][1]):A[a][n]+=1
            while B[a][n]<=280 and (not (v:=rows[B[a][n],n%m][1]) or v[0]<n):B[a][n]+=1
for a in families:
    def shortest(weights):
        d={1:0}
        for n in D[a][1:]:
            d[n]=min(d[x]+weights[n//x] for x in d if n%x==0 and n//x in weights)
        return d[D[a][-1]]+C[a]
    print('A',a,'certified primes; improved edge bounds',[(n,B[a][n],A[a][n]) for n in A[a] if A[a][n]>B[a][n]],'max-only total lower bound',shortest(B[a]),'rank-four total lower bound',shortest(A[a]))

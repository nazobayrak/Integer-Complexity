"""Exact integer support and certified lower-bound comparison, one optimal tree per child.
No proof of dyadic complexity conjecture is inferred from this sample.
"""
from functools import lru_cache
from math import isqrt
from pathlib import Path
import csv
N=1024
C=[0]*(N+1); T=[None]*(N+1); C[1]=1;T[1]=1
for n in range(2,N+1):
    c,a,b,op=min((C[a]+C[n-a],a,n-a,'+') for a in range(1,n//2+1))
    for d in range(2,isqrt(n)+1):
        if n%d==0 and C[d]+C[n//d]<=c:c,a,b,op=C[d]+C[n//d],d,n//d,'*'
    C[n]=c;T[n]=(op,T[a],T[b])

def lb(n):return n&-n

def idx(S,e):
    """Exact least weighted Boolean degree isolating e, high-bit recursion."""
    if len(S)==1:return 0
    h=1<<(max(S).bit_length()-1)
    A={s for s in S if s<h};B={s-h for s in S if s>=h};f=e%h
    if f in A and f in B:return h+idx(A&B,f)
    return idx(A|B,f)

@lru_cache(None)
def data(t):
    if t==1:return 1,1,0,1,frozenset((0,1))
    op,A,B=t; x,f,p,d,S=data(A);y,g,q,e,U=data(B)
    if op=='+':
        v=x+y; F=f+g;P=max(p+g,f+q);D=d+e;W=frozenset(s+u for s in S for u in U)
    else:
        v=x*y; l=lb(x);k=lb(y)
        u=2*(f//(2*l));w=2*(g//(2*k))
        # Odd-unit algebra leading sign terms square to zero.
        bonus=2 if u%4==2 and w%4==2 else 0
        if A==B and u%4==2:bonus=4
        cross=l*k*(u+w+bonus)
        F=max(k*f,l*g,cross);P=max(k*p,l*q,cross);D=max(k*d,l*e)
        W=frozenset(s*u for s in S for u in U)
    assert F<=idx(W,v),(t,F,idx(W,v))
    assert P<=idx(W-{0},v),(t,P,idx(W-{0},v))
    assert F>=D
    return v,F,P,D,W

# Independent brute force test of isolation index via parity moments and linear spans.
def brute_index(S,e):
    others=list(S-{e}); M=1<<max(S).bit_length()
    # Test if endpoint row vector lies in span of others at each degree cutoff.
    rows={u:sum(1<<j for j in range(M) if j&u==j) for u in S}
    for k in range(M):
        mask=(1<<(k+1))-1; basis={}
        for u in others:
            x=rows[u]&mask
            while x:
                p=x.bit_length()-1
                if p in basis:x^=basis[p]
                else:basis[p]=x;break
        x=rows[e]&mask
        while x and x.bit_length()-1 in basis:x^=basis[x.bit_length()-1]
        if x:return k
    raise AssertionError
from random import Random
rng=Random(413)
for _ in range(500):
    S=set(rng.sample(range(64),rng.randint(1,25)));e=rng.choice(sorted(S))
    assert idx(S,e)==brute_index(S,e)

# Independent tests on arbitrary parity distributions (not just pruning supports).
def order(S):
    if not S:return float('inf')
    poly=0
    for u in S:
        j=u
        while True:
            poly ^= 1<<j
            if j==0:break
            j=(j-1)&u
    return lb(poly).bit_length()-1

def prod_support(S,U):
    out=set()
    for s in S:
        for u in U:out.symmetric_difference_update({s*u})
    return out

for _ in range(1500):
    S=set(rng.sample(range(1,32,2),rng.randint(1,16)))
    U=set(rng.sample(range(1,32,2),rng.randint(1,16)))
    v,w=order(S),order(U)
    assert order(prod_support(S,U))>=v+w+(2 if v%4==w%4==2 else 0)
    assert order(prod_support(S,S))>=2*v+(4 if v%4==2 else 0)
    A=set(rng.sample(range(64),rng.randint(1,32)))
    e=rng.choice(sorted(A)); k=rng.randint(1,5); mod=1<<k
    assert order({x for x in A if x%mod==e%mod}) >= mod*(order(A)//mod)
print('1500 arbitrary odd-unit products, squares and residue projections passed')

rows=[]; improvements=[]
for a in range(3,11):
    n=2**a;m=n//2; counts=[0]*6
    for x in range(1,m+1):
        v,F,P,D,W=data(('+',T[x],T[n-x]));I=idx(W-{0},n)
        assert (I>=m)==(m in W)
        counts[0]+=D>m;counts[1]+=P>=m;counts[2]+=I>=m;counts[3]+=F>D;counts[4]+=P>=m and D<=m;counts[5]+=P>=m and D>m
        if P>=m and D<=m:improvements.append((a,x,D,F,P,I))
    rows.append([a,m,*counts])
header=['a','splits','carrier_certificate','positive_index_certificate','exact_half','strict_full_index_improvement','new_index_certificate','both_certificates']
with open(Path(__file__).with_suffix('.csv'),'w',newline='') as f:
    w=csv.writer(f);w.writerow(header);w.writerows(rows)
print(header)
for row in rows:print(row)
print('totals', [sum(r[i] for r in rows) for i in range(1,8)])
print('first new certificates',improvements[:20]);print('500 independent linear-span checks passed; all recursive bounds checked against exact index')

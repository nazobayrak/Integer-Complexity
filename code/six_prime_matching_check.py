#!/usr/bin/env python3
"""Exact finite checks for the six-prime matching theorem. Standard library only."""
from math import prod,isqrt
from functools import cache
from bisect import bisect_left
from fractions import Fraction as F
from itertools import combinations,product
P=(5,7,11,31,103,443)
# A formula is represented by (value, supplied leaves).
def lit(n):return n,n
def add(*xs):return sum(n for n,c in xs),sum(c for n,c in xs)
def mul(*xs):return prod(n for n,c in xs),sum(c for n,c in xs)
def pow_(p,k):return p**k,p*k
one=lit(1);two=lit(2);three=lit(3)
n11=add(two,pow_(3,2));n13=add(one,mul(two,two,three));n17=add(one,pow_(2,4))
blocks={
(0,):lit(5),(1,):add(one,mul(two,three)),(2,):n11,
(3,):add(one,mul(two,three,lit(5))),
(4,):add(one,mul(two,three,add(one,mul(lit(4),lit(4))))),
(5,):add(one,mul(two,n13,n17)),
(0,2):add(one,mul(two,pow_(3,3))),
(0,5):add(one,mul(pow_(3,3),add(one,pow_(3,4)))),
(2,5):add(one,mul(lit(4),three,add(one,mul(lit(5),pow_(3,4))))),
(1,3):add(one,mul(pow_(2,3),pow_(3,3))),
(1,4):add(one,mul(pow_(2,4),pow_(3,2),lit(5))),
(3,4):add(one,mul(pow_(2,3),three,add(one,mul(two,three)),add(one,mul(two,pow_(3,2))))),
(4,5):add(one,mul(n11,n17,add(one,pow_(3,5))))}
for inds,(n,c) in blocks.items():assert n==prod(P[i] for i in inds)
print('blocks',[(tuple(P[i] for i in s),n,c) for s,(n,c) in blocks.items()])
@cache
def match(mask):
    if not mask:return 0
    i=(mask&-mask).bit_length()-1
    v=blocks[(i,)][1]+match(mask^(1<<i))
    for j in range(i+1,6):
        if mask>>j&1 and (i,j) in blocks:v=min(v,blocks[(i,j)][1]+match(mask^(1<<i)^(1<<j)))
    return v
E=[0,1]+[0]*122
for k in range(2,len(E)):E[k]=max(max(E[a]+E[k-a],E[a]*E[k-a]) for a in range(1,k))
N=1500;C=[0,1]+[10**9]*(N-1)
for n in range(2,N+1):
    c=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,isqrt(n)+1):
        if n%a==0:c=min(c,C[a]+C[n//a])
    C[n]=c
@cache
def can(n,k):
    if k<1 or n>E[k]:return False
    if n<=N:return C[n]<=k
    for a in range(2,isqrt(n)+1):
        if n%a:continue
        b=n//a
        for s in range(bisect_left(E,a),k-bisect_left(E,b)+1):
            if can(a,s) and can(b,k-s):return True
    for s in range(1,k//2+1):
        t=k-s
        for a in range(max(1,n-E[t]),min(E[s],n-1)+1):
            if can(a,s) and can(n-a,t):return True
    return False
count=0
for mask in range(1,64):
    m=prod(p for i,p in enumerate(P) if mask>>i&1);L=match(mask)-1
    for n in range(m,E[L]+1,m):
        assert not can(n,L),(mask,n,L)
        count+=1
print('subset costs (mask order 1..63):',[match(i) for i in range(1,64)])
print('minimum-multiple lower-bound checks:',count,can.cache_info())
# Exact vertices of the two isolated triangle polytopes, without external solvers.
A=((1,0,0),(0,1,0),(0,0,1),(1,1,0),(1,0,1),(0,1,1),(-1,0,0),(0,-1,0),(0,0,-1))
def solve(rows,rhs):
    mat=[[F(x) for x in a]+[F(b)] for a,b in zip(rows,rhs)]
    for i in range(3):
        j=next((j for j in range(i,3) if mat[j][i]),None)
        if j is None:return None
        mat[i],mat[j]=mat[j],mat[i];a=mat[i][i];mat[i]=[x/a for x in mat[i]]
        for j in range(3):
            if j!=i:
                a=mat[j][i];mat[j]=[x-a*y for x,y in zip(mat[j],mat[i])]
    return tuple(a[-1] for a in mat)
def maximal_vertices(b):
    b=tuple(b)+(0,0,0);V=set()
    for ix in combinations(range(9),3):
        x=solve([A[i] for i in ix],[b[i] for i in ix])
        if x is not None and all(sum(a*t for a,t in zip(row,x))<=v for row,v in zip(A,b)):V.add(x)
    return sorted(x for x in V if not any(y!=x and all(a<=b for a,b in zip(x,y)) for y in V))
va=maximal_vertices([5,8,20,12,23,26]);vb=maximal_vertices([6,11,15,16,20,25]);print('maximal vertices:',va,vb)
# ell_p = 3 log_3(p). Verify 3 log_3 2 + sum positive(c_p-ell_p) < 3 log_3 25.
# Raise both sides of 2 * product max(3^(c_p/3)/p,1)<25 to the sixth power.
for aa,bb in product(va,vb):
    cc=(aa[0],bb[0],aa[1],bb[1],bb[2],aa[2]);assert all((2*d).denominator==1 for d in cc)
    pos=[(p,int(2*d)) for p,d in zip(P,cc) if 3**int(2*d)>p**6]
    assert 64*3**sum(d for p,d in pos)<25**6*prod(p**6 for p,d in pos)
print('growth criterion passed at all',len(va)*len(vb),'maximal product vertices')
# One explicit supporting weight, and its tight subset signatures.
cc2=(9,11,15,21,29,37)
assert all(sum(d for i,d in enumerate(cc2) if mask>>i&1)<=2*match(mask) for mask in range(1,64))
tight=[]
for mask in range(1,64):
    if sum(d for i,d in enumerate(cc2) if mask>>i&1)==2*match(mask):
        tight.append(mask)
        assert sum(mask>>i&1 for i in (0,2,5))%2==0
        assert sum(mask>>i&1 for i in (1,3,4))%2==0
assert sum(cc2)==122
print('supporting doubled coefficients',cc2,'tight subsets',tight)
print('PASS')
# Regression of the all-holes classification on demands 0..3 in each coordinate.
# Fractional b-matching is half-integral (proof in note), so twice its value
# equals the exact integer matching optimum at twice the demand.
@cache
def H(x):
    if not any(x):return 0
    i=next(i for i,a in enumerate(x) if a);y=list(x);y[i]-=1
    v=blocks[(i,)][1]+H(tuple(y))
    for j in range(i+1,6):
        if y[j] and (i,j) in blocks:
            y[j]-=1;v=min(v,blocks[(i,j)][1]+H(tuple(y)));y[j]+=1
    return v
holes=0
for x in product(range(4),repeat=6):
    l=H(x);h2=H(tuple(2*a for a in x));assert 0<=2*l-h2<=2
    A0=tuple(x[i] for i in (0,2,5));B0=tuple(x[i] for i in (1,3,4))
    predicted=all(sum(v)%2 and 2*max(v)<=sum(v) for v in (A0,B0))
    actual=l>(h2+1)//2
    assert actual==predicted,(x,l,h2)
    holes+=actual
    if actual:assert h2==sum(c*a for c,a in zip(cc2,x))
print('hole-pattern regression: 4096 profiles,',holes,'holes;',H.cache_info())


"""Reproducible positive-pruning comparison. One DP-optimal tree per child value.
Not an exhaustive enumeration of expression trees or a new complexity certificate.
"""
from functools import lru_cache
from math import isqrt
import csv
from pathlib import Path
N = 1024
C = [0]*(N+1)
T = [None]*(N+1)
C[1]=1; T[1]=1
for n in range(2,N+1):
    c,a,b,op=min((C[a]+C[n-a],a,n-a,'+') for a in range(1,n//2+1))
    for d in range(2,isqrt(n)+1):
        if n%d==0 and C[d]+C[n//d]<=c:
            c,a,b,op=C[d]+C[n//d],d,n//d,'*'
    C[n]=c; T[n]=(op,T[a],T[b])
@lru_cache(None)
def profile(t):
    if t==1: return 1,1,frozenset((0,1)),{0:0,1:1},1,1
    op,a,b=t
    x,l,U,P,d,e=profile(a); y,m,V,Q,f,g=profile(b)
    if op=='+':
        z=x+y; W=frozenset(i+j for i in U for j in V); d0=d+f; e0=max(z&-z,e+g)
    else:
        z=x*y; W=frozenset(i*y for i in U)|frozenset(x*j for j in V)
        d0=max(d*(y&-y),f*(x&-x)); e0=max(z&-z,e*(y&-y),g*(x&-x))
    R={}
    for i,k in P.items():
        for j,h in Q.items():
            w=i+j if op=='+' else i*j
            if w==0: cost=0
            elif w==1: cost=1
            elif op=='*' and i==1: cost=h
            elif op=='*' and j==1: cost=k
            else: cost=k+h
            R[w]=min(R.get(w,10**9),cost)
    return z,l+m,W,R,d0,e0

def brute_masks(t):
    """Enumerate all literal-leaf masks, independently of profile()."""
    if t==1: return [(0,0),(1,1)]
    op,a,b=t; out=[]
    for i,k in brute_masks(a):
        for j,h in brute_masks(b):
            if op=='+': w=i+j; cost=k+h
            else:
                w=i*j
                cost=0 if not w else h if i==1 else k if j==1 else k+h
            out.append((w,cost))
    return out

rows=[]; brute_count=0
for a in range(3,11):
    n=2**a; m=n//2; mass=coarse=aff=non=save=0; mincost=10**9
    for x in range(1,m+1):
        t=('+',T[x],T[n-x]); _,l,W,R,d,_=profile(t)
        ep=profile(T[x])[-1]+profile(T[n-x])[-1]
        mass+=d>m; coarse+=ep>m; aff+=m in W; non+=m in R; save+=R.get(m,10**9)<=l-2
        if m not in R: mincost=min(mincost,l)
        assert W <= R.keys()
        assert all(C[v]<=k for v,k in R.items() if v)
        if l<=15 and a<=6:
            B={}
            for v,k in brute_masks(t): B[v]=min(B.get(v,10**9),k)
            assert B==R,(a,x)
            brute_count+=1
    rows.append([a,m,mass,coarse,aff,non,save,m-non,mincost if m>non else ''])
header=['a','splits','literal_mass','coarse_mass','affine_half','arbitrary_half','arbitrary_half_two_leaf_saving','no_half','min_no_half_cost']
with open(Path(__file__).with_suffix('.csv'),'w',newline='') as f:
    w=csv.writer(f);w.writerow(header);w.writerows(rows)
print(','.join(header))
for row in rows: print(*row,sep=',')
print('Independent full mask profile comparisons:',brute_count)
print('Totals:',[sum(r[i] for r in rows) for i in range(1,8)])

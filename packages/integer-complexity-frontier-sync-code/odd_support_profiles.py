"""Conditional on successful IC18 joint replay and complete Q-1 prime certificate.
Exact integer relaxation: collapse smooth-only factors, partition six other primes.
Usage: python odd_support_profiles.py path/to/verified/joint.cert
"""
from functools import cache
from collections import Counter
from itertools import product
from math import prod,isqrt
from bisect import bisect_left
from pathlib import Path
import sys
Q=(2**141-1)//7;n=Q-1;P=(47,139,178481,2796203,168749965921,10052678938039);T=273
V=[prod(p for j,p in enumerate(P) if m>>j&1) for m in range(64)]
if 72*V[63]!=n:raise ValueError('factor product')
D=sorted({2**i*3**j*v for i in range(4) for j in range(3) for v in V})
M=[0]+[i if i<=4 else (3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3)) for i in range(1,T+2)]
A=[0,0]+[max(M[i]+M[t-i] for i in range(1,t)) for t in range(2,len(M))]
C=[0,1]
for x in range(2,3001):
    C.append(min(min(C[a]+C[x-a] for a in range(1,x//2+1)),min((C[a]+C[x//a] for a in range(2,isqrt(x)+1) if x%a==0),default=10**6)))
for i,j in product(range(4),range(3)):
    d=2**i*3**j
    if d>1 and C[d]!=2*i+3*j:raise ValueError('smooth costs')
L0={d:(min(C[a]+C[d-a] for a in range(1,d//2+1)) if d<len(C) else bisect_left(A,d)) for d in D if 1<d<n}
L=L0.copy()
for line in Path(sys.argv[1]).read_text().splitlines():
    z=line.split()
    if z[:2] in (['N','A'],['N','C']) or (z[:2] in (['R','A'],['R','C']) and z[-1]=='0'):
        d,t=map(int,z[2:4]);
        if d in L:L[d]=max(L[d],t+1)
print('proper divisors',len(L),'improved verified labels',sum(L[d]>L0[d] for d in L))
# Profile counts indexed by (# nonsmooth atoms,total lower-bound cost).
# Use the least remaining prime as pivot, so every unordered profile appears once.
def run(L):
    @cache
    def F(mask,i,j):
        if not mask:return Counter({(0,2*i+3*j):1})
        p=mask&-mask;out=Counter();s=mask
        while s:
            if s&p:
                for a,b in product(range(i+1),range(j+1)):
                    d=V[s]*2**a*3**b
                    if d==n:continue
                    w=L[d]
                    for (k,c),count in F(mask^s,i-a,j-b).items():out[k+1,c+w]+=count
            s=(s-1)&mask
        return out
    H=F(63,3,2)
    # Independent ordinary divisor-lattice minimum cross-check.
    @cache
    def best(x):
        if x==1:return 0
        p=next(p for p in (2,3,*P) if x%p==0)
        return min(L[d]+best(x//d) for d in L if d%p==0 and x%d==0)
    if min(c for k,c in H)!=best(n):raise ValueError('minimum mismatch')
    print('odd blocks | profiles | minimum | profiles <=273')
    for k in range(1,7):
        print(k,sum(v for (a,c),v in H.items() if a==k),min(c for a,c in H if a==k),sum(v for (a,c),v in H.items() if a==k and c<=T))
    print('total',sum(H.values()),'cheap',sum(v for (k,c),v in H.items() if c<=T),'min',best(n))
    print('full-odd-core demands: d smooth, current label, ceiling')
    for i,j in product(range(4),range(3)):
        d=2**i*3**j
        if d<72:print(d,L[d*V[63]],T-(12-2*i-3*j))
print('BASELINE');run(L0);print('VERIFIED-JOINT LABELS');run(L)

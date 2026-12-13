#!/usr/bin/env python3
"""Exact proof replay: no positive multiple of 544582115 costs <=61 ones.
Uses only integer arithmetic; no external packages."""
from math import isqrt, prod
from bisect import bisect_left
from functools import cache
P=(5,7,11,31,103,443)
M=prod(P); L=61
E=[0,1]+[0]*L
for k in range(2,L+2):
    E[k]=max(max(E[a]+E[k-a],E[a]*E[k-a]) for a in range(1,k))
# Exact base DP, independent of C++ run (different base threshold).
N=1500
C=[0,1]+[10**9]*(N-1)
for n in range(2,N+1):
    c=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,isqrt(n)+1):
        if n%a==0:c=min(c,C[a]+C[n//a])
    C[n]=c
@cache
def feasible(n,k):
    if k<1 or n>E[k]:return False
    if n<=N:return C[n]<=k
    # multiplicative root: exact divisor pairs and every feasible budget split
    for a in range(2,isqrt(n)+1):
        if n%a:continue
        b=n//a
        low=bisect_left(E,a); high=k-bisect_left(E,b)
        for s in range(low,high+1):
            if feasible(a,s) and feasible(b,k-s):return True
    # additive root: order children by their supplied budget, not by their values
    for s in range(1,k//2+1):
        t=k-s
        for a in range(max(1,n-E[t]),min(E[s],n-1)+1):
            if feasible(a,s) and feasible(n-a,t):return True
    return False
print('M',M,'E(61)',E[L], 'multiples',E[L]//M,flush=True)
for n in range(M,E[L]+1,M):
    assert not feasible(n,L),(n,L)
    print(n,'excluded',feasible.cache_info(),flush=True)
# Arithmetic formula objects: integer terminals abbreviate flat sums of ones.
def plus(a,b):return (a[0]+b[0],a[1]+b[1])
def times(a,b):return (a[0]*b[0],a[1]+b[1])
def lit(n):return n,n
def power3(k):return (3**k,3*k)
def power2(k):return (2**k,2*k)
# Pair blocks from explicit formulae, not an assumed complexity table.
A=plus(lit(1),times(lit(2),power3(3))) #55: 12
B=plus(lit(1),times(power3(3),plus(lit(1),power3(4)))) #2215: 23
D=plus(lit(1),times(times(lit(4),lit(3)),plus(lit(1),times(power3(4),lit(5))))) #4873:26
F=plus(lit(1),times(power2(3),power3(3)))
G=plus(lit(1),times(power2(4),times(power3(2),lit(5)))) #721: 20
H=plus(lit(1),times(power2(3),times(lit(3),times(plus(lit(1),times(lit(2),lit(3))),plus(lit(1),times(lit(2),power3(2))))))) #3193:25
blocks=[A,B,D,F,G,H]
assert blocks==[(55,12),(2215,23),(4873,26),(217,16),(721,20),(3193,25)],blocks
assert prod(v for v,c in blocks)==M*M and sum(c for v,c in blocks)==122
# 103=1+2*3*(1+4*4); 11=2+9.
n11=plus(lit(2),power3(2))
n103=plus(lit(1),times(times(lit(2),lit(3)),plus(lit(1),times(lit(4),lit(4)))))
assert n103==(103,15),n103
assert n11==(11,8)
assert prod(x[0] for x in [B,n11,F,n103])==M
assert sum(x[1] for x in [B,n11,F,n103])==62
print('pair blocks:',blocks)
print('62-leaf witness:',[B,n11,F,n103])
print('PASS: m(M)=62; m(M^2)<=122; universal integral hole at (ones,61)')


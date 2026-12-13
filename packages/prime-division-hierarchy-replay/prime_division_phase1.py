"""Exact one-correction phase threshold catalogue, cutoff 1.999.
Requires the published Altman--Zelinsky classification delta<1.
All membership and cost comparisons are exact. Float only for display.
"""
from functools import lru_cache
from math import log, gcd
from fractions import Fraction
from itertools import product
import csv
D=Fraction(1999,1000)
def defect_lt(n,c,d):
    e=c*d.denominator-d.numerator
    return e<0 or 3**e<n**(3*d.denominator)
# Each listed cost is the canonical ordinary complexity, except omitted 1.
core={1:0}
for k in range(1,10): core[2**k]=2*k
for p,c,m in [(5,5,3),(7,6,2),(13,8,0),(19,9,0)]:
    for k in range(m+1): core[p*2**k]=c+2*k
h=1
while defect_lt(3**h+1,3*h+1,D-1):
    n=3**h+1; c=3*h+1
    if n in core: assert core[n]==c
    core[n]=c; h+=1
core={n:c for n,c in core.items() if defect_lt(n,c,D-1)}
# compare c-3 log_3(n) by minimizing rational 3**c/n**3
pairs=sorted(((Fraction(3**(1+ch+cc),(h*c)**3),h,c,1+ch+cc)
              for h,ch in core.items() for c,cc in core.items()
              if defect_lt(h*c,ch+cc,D-1)))
def vp(n,p):
    k=0
    while n%p==0: n//=p; k+=1
    return k
@lru_cache(None)
def ord3(p,k):
    m=p**k
    if p==2: return 1 if k==1 else 2**max(1,k-2)
    # compute order mod p by direct multiplication (small primes only)
    t=1; r=3%p
    while r!=1: r=r*3%p; t+=1
    while pow(3,t,m)!=1: t*=p
    return t
@lru_cache(None)
def member(p,k,c):
    m=p**k
    if gcd(c,m)>1: return False
    x=(-pow(c,-1,m))%m
    if p==2:
        return k<=2 or x%8 in (1,3)
    return pow(x,ord3(p,k),m)==1
@lru_cache(None)
def exact_val(p,k,c):
    assert k>=1
    return member(p,k,c) and (not member(p,k+1,c) or ord3(p,k+1)>ord3(p,k))
def threshold(p,a,j):
    for ratio,h,c,cost in pairs:
        r=vp(h,p)
        if r<j and exact_val(p,a-r,c): return ratio,h,c,cost
    return None
# Verify modular test independently on all residues c mod p^(k+1) in small cases.
checks=0
for p in [2,5,7,11,13,17,19,23]:
    for k in range(1,5):
        m=p**(k+1)
        if m>100000: continue
        possible=set(); r=1
        for _ in range(ord3(p,k+1)):
            # c == -1/r mod p^k, but not equal mod p^(k+1)
            c0=(-pow(r,-1,m))%m
            possible.update((c0+j*p**k)%m for j in range(1,p))
            r=r*3%m
        assert r==1
        for c in core:
            assert exact_val(p,k,c)==(c%m in possible),(p,k,c)
            checks+=1
print('cores',len(core),'pairs',len(pairs),'modular regression',checks,'first omitted binomial exponent',h)
print('cores ordered by defect:')
for n,c in sorted(core.items(),key=lambda nc:Fraction(3**nc[1],nc[0]**3)):
    print(n,c,round(c-3*log(n,3),9))
ps=[2,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
with open('prime_division_phase1.csv','w') as f:
    w=csv.writer(f);w.writerow(['p','valuation_a','depth_j','status','h','c','limiting_cost_offset','threshold_display'])
    for p in ps:
        print('p',p,'ord',ord3(p,1),'lift',vp(3**ord3(p,1)-1,p))
        for a in range(1,9):
            row=[]
            for j in range(1,a+1):
                v=threshold(p,a,j)
                if v:
                    ratio,h,c,cost=v; d=cost-3*log(h*c,3)
                    w.writerow([p,a,j,'EXACT',h,c,cost,d]); row.append(f'{d:.6f}({h},{c})')
                else:
                    w.writerow([p,a,j,'>=1.999','','','','']);row.append('>=1.999')
            if p in [2,11,13,23,47,61,73] or a<=2: print(a,' '.join(row))

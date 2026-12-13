#!/usr/bin/env python3
"""Reproducible checks of Gram tree invariants, using exact integer arithmetic where possible."""
from collections import Counter
from math import log, ceil
from functools import lru_cache
from itertools import product
from fractions import Fraction

def vp(n,p=2):
    assert n>0
    v=0
    while n%p==0: n//=p; v+=1
    return v

# State = (value, additive dimension, robust valuation, Gram determinant valuation, exposed binary atoms).
# Counts are ordered reduced binary trees; the supplied cost is the index.
eta=2-3*log(2)/log(3); lam=2/(2+eta)

def states(max_l=18):
    S=[Counter() for _ in range(max_l+1)]; S[1][(1,0,0,0,0)]=1
    for l in range(2,max_l+1):
        for i in range(1,l):
            for (a,d,r,j,t),m in S[i].items():
                for (b,e,u,k,w),n in S[l-i].items():
                    R=1 if a%2 and b%2 else min(r,u)
                    S[l][(a+b,d+e+1,R,j+k,int(a==b==1))]+=m*n
                    if a>1 and b>1:
                        S[l][(a*b,d+e,r+u,j+k+e*vp(a)+d*vp(b),t+w)]+=m*n
    return S

def check(max_l=18):
    S=states(max_l); seen=set(); total=optimal=eq=0; counter=[]; reduced=0
    for l in range(1,max_l+1):
        for (n,d,r,j,t),count in S[l].items():
            sig=j+2*d-(d+1)*r; delta=l-3*log(n)/log(3)
            assert sig>=0
            assert sig+lam*(delta-eta*t)+t-l/2>=-1e-8, (l,n,d,r,j,t)
            if l<=12:
                reduced+=count
                if abs(sig+lam*(delta-eta*t)+t-l/2)<1e-8: eq+=count
            if n not in seen and l>1:
                optimal+=1
                if l-2*t>2*sig: counter.append((l,n,d,r,j,t,sig))
        seen.update(n for n,*_ in S[l]); total+=len(S[l])
    print('reduced ordered trees through 12:',reduced,'coupled equality:',eq)
    print('distinct cost-indexed states through',max_l,':',total,'optimal nonleaf states:',optimal)
    print('defect-free conjecture failures:',len(counter),counter[:10])
    print('coupled inequality checked using floating log with tolerance 1e-8; symbolic proof is independent.')

if __name__=='__main__': check()

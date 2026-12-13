#!/usr/bin/env python3
"""Exact distinct-value top-K residue recurrences. No external dependencies."""
from itertools import product
from collections import defaultdict

def trim(s,k): return tuple(sorted(s, reverse=True)[:k])

def ranked(m,k,L):
    assert m>=1 and k>=1 and L>=1
    # At most budget l. A, P require additive and nontrivial multiplicative root.
    F=[[() for _ in range(m)] for _ in range(L+1)]
    A=[[() for _ in range(m)] for _ in range(L+1)]
    P=[[() for _ in range(m)] for _ in range(L+1)]
    F[1][1%m]=(1,)
    for l in range(2,L+1):
        a=[set(x) for x in A[l-1]]; p=[set(x) for x in P[l-1]]
        for i in range(1,l//2+1):
            j=l-i
            for r,X in enumerate(F[i]):
                if not X: continue
                for s,Y in enumerate(F[j]):
                    if not Y: continue
                    a[(r+s)%m].update(x+y for x,y in product(X,Y))
                    p[(r*s)%m].update(x*y for x,y in product(X,Y) if x>1 and y>1)
        for r in range(m):
            A[l][r]=trim(a[r],k); P[l][r]=trim(p[r],k)
            F[l][r]=trim(set(A[l][r])|set(P[l][r])|set(F[l-1][r]),k)
    return F,A,P

def excluded(row,n,k):
    """True only if the complete list or its strict upper segment excludes n."""
    return n not in row and (len(row)<k or n>row[-1])

def full(L):
    F=[set() for _ in range(L+1)]; A=[set() for _ in F]; P=[set() for _ in F]
    F[1]={1}
    for l in range(2,L+1):
        A[l]=A[l-1].copy(); P[l]=P[l-1].copy()
        for i in range(1,l//2+1):
            for x,y in product(F[i],F[l-i]):
                A[l].add(x+y)
                if x>1 and y>1: P[l].add(x*y)
        F[l]=F[l-1]|A[l]|P[l]
    return F,A,P

def verify():
    L=16; exact=full(L); checks=0; ex=0
    for m in [1,2,3,4,5,7,8,11,12]:
        for k in [1,2,4,8]:
            got=ranked(m,k,L)
            for E,G in zip(exact,got):
                for l in range(1,L+1):
                    for r in range(m):
                        expected=trim({x for x in E[l] if x%m==r},k)
                        assert G[l][r]==expected,(m,k,l,r)
                        checks+=1
            # Projection consistency, including nontrivial product-root lists.
            if m%2==0:
                coarse=ranked(2,k,L)
                for G,H in zip(got,coarse):
                    for l in range(1,L+1):
                        for r in range(2):
                            assert trim({v for s in range(r,m,2) for v in G[l][s]},k)==H[l][r]
                            ex+=1
    print('Exact exhaustive ranked cells:',checks,'CRT projection cells:',ex)

def experiment():
    # For first-failure product-root exterior B=2^a-A with saving >=1.
    # Only an illustrative finite scan: small A and exponent window.
    costs={}
    for l,S in enumerate(full(16)[0]):
        for n in S: costs.setdefault(n,l)
    mods=[2,3,4,5,7,8,11,12,16]; K=8; L=43
    tables={m:ranked(m,K,L)[2] for m in mods}
    counts=[0,0,0]; examples=[]
    for a in range(6,23):
        for A in range(1,min(60,2**(a-1))+1):
            t=2*a-1-costs[A]; B=2**a-A
            if t<1:continue
            rows=[tables[m][t][B%m] for m in mods]
            old=any(excluded(row[:1],B,1) for row in rows)
            new=any(excluded(row,B,K) for row in rows)
            assert not old or new
            counts[0]+=1; counts[1]+=old; counts[2]+=new
            if new and not old: examples.append((a,A,B,t,next(m for m,row in zip(mods,rows) if excluded(row,B,K))))
    print('Exterior candidates, rank-1 excluded, rank-8 excluded:',counts)
    print('Extra exclusions:',len(examples),'first 20 (exponent,A,B,budget,modulus):',examples[:20])
if __name__=='__main__': verify(); experiment()

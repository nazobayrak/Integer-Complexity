#!/usr/bin/env python3
"""Exact high-value tails at fixed integer budget defect; Python 3, stdlib only."""
from bisect import bisect_left
from collections import Counter
from itertools import combinations
from math import comb
from time import perf_counter


def ceil_cuberoot(x):
    if x <= 1: return x
    lo, hi = 0, 1 << ((x.bit_length()+2)//3)
    while hi-lo > 1:
        mid=(lo+hi)//2
        if mid**3 >= x: hi=mid
        else: lo=mid
    return hi


def bound(l,d):
    return 1 if l<=d else ceil_cuberoot(3**(l-d))


def full_rows(L):
    """Independent unrestricted at-most-budget enumeration."""
    R=[set(),{1}]
    for l in range(2,L+1):
        row=set(R[-1])
        for i in range(1,l//2+1):
            for a in R[i]:
                for b in R[l-i]:
                    row.add(a+b); row.add(a*b)
        R.append(row)
    return R[:L+1]


def tails(L,d,root_rows=False):
    if L<1 or d<0: raise ValueError('positive L and nonnegative integer d required')
    small=full_rows(min(L,d+1)); T=[[]]
    stats=Counter(); A=[[]]; P=[[]]
    for l in range(1,L+1):
        low=bound(l,d)
        add={x for x in (2,3) if x<=l and x>=low}; mul=set()
        for i in range(1,l//2+1):
            X,Y=T[i],T[l-i]
            if not X or not Y or X[-1]*Y[-1]<low: continue
            for a in X:
                if a==1: continue
                k=bisect_left(Y,max(2,(low+a-1)//a))
                stats['product pairs visited']+=len(Y)-k
                mul.update(a*b for b in Y[k:])
        for i in range(1,min(d+1,l-1)+1):
            Y=T[l-i]
            for a in small[i]:
                k=bisect_left(Y,max(a,low-a))
                stats['sum pairs visited']+=len(Y)-k
                add.update(a+b for b in Y[k:])
        T.append(sorted(add|mul|({1} if low==1 else set())))
        if root_rows: A.append(sorted(add)); P.append(sorted(mul))
    return (T,stats,A,P) if root_rows else (T,stats)


def sparse_family(S,d,h=0,t=None):
    """Leading ternary digit 1 at S; d further digits 1, with fixed low residue.

    If t is None, all d positions are >= h. Otherwise one position is t<h,
    and the remaining d-1 positions are >= h. Exact displayed cost <= 3*S+d.
    """
    if t is None:
        return {3**S+sum(3**i for i in es) for es in combinations(range(h,S),d)}
    if not (0<=t<h<=S and d>=1): raise ValueError('invalid fixed residue')
    return {3**S+3**t+sum(3**i for i in es) for es in combinations(range(h,S),d-1)}


def defect_one_formula(S):
    """Closed tail from Altman–Zelinsky Theorem 6.2, filtered by 3*S+1."""
    base=3**S
    return {base}|{base+3**i for i in range(S)}|({32*3**(S-3)} if S>=3 else set())|({256*3**(S-5)} if S>=5 else set())

def main():
    if not __debug__: raise RuntimeError("Run verification without -O")
    start=perf_counter(); R=full_rows(22); checks=0
    AR=[set() for _ in R]; PR=[set() for _ in R]
    for l in range(2,23):
        for i in range(1,l//2+1):
            for a in R[i]:
                for b in R[l-i]:
                    AR[l].add(a+b)
                    if a>1 and b>1: PR[l].add(a*b)
    for d in range(7):
        T,_,A,P=tails(22,d,root_rows=True)
        for l in range(1,23):
            expect={n for n in R[l] if n**3>=3**(max(0,l-d))}
            assert set(T[l])==expect,(l,d)
            assert set(A[l])==AR[l]&expect,(l,d,"add")
            assert set(P[l])==PR[l]&expect,(l,d,"product")
            checks+=3
    print('Independent row comparisons (all/add/product):',checks,flush=True)
    for d,L in [(0,141),(1,141),(2,141),(3,72),(4,30)]:
        st=perf_counter(); T,stats=tails(L,d)
        print('d,L,final row,total entries,pairs,seconds:',d,L,len(T[L]),sum(map(len,T)),dict(stats),round(perf_counter()-st,3),flush=True)
        for S in (8,16,24,32,40):
            l=3*S+d
            if d==0 or l>L: continue
            row=set(T[l]); actual={x for x in row if x>3**S}; family=sparse_family(S,d)
            assert len(family)==comb(S,d) and family<=actual
            h=2;t=1
            fixed=sparse_family(S,d,h,t)
            target=3**S+3**t
            exact={x for x in row if x>=target and x%3**h==target%3**h}
            assert len(fixed)==comb(S-h,d-1) and fixed<=exact
            div=sparse_family(S,d,h)
            assert len(div)==comb(S-h,d) and div<={x for x in actual if x%3**h==0}
            print('  S,rank,sparse lower,v3=1 inclusive rank,lower,zero residue lower:',S,len(actual),len(family),len(exact),len(fixed),len(div),flush=True)
        if d==1:
            for S in range((L-1)//3+1):
                assert set(T[3*S+1])==defect_one_formula(S)
            print('  defect-one closed formula checks:',(L-1)//3+1)
            for S in (20,40,46):
                if 3*S+1>L: continue
                n=3**S+18; row=T[3*S+1]
                assert n not in row
                rank=sum(x>n and x%9==0 for x in row)
                assert rank==S-1
                print('  rank-hole S,budget,n,rank mod 9:',S,3*S+1,n,rank)
    print('Total seconds:',round(perf_counter()-start,3),flush=True)

if __name__=='__main__': main()

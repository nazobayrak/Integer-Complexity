#!/usr/bin/env python3
"""Exact relation-space closure for positive distinct weights with power-of-3 fibers.
No assumptions about numeric weight magnitudes. Unresolved leaves fail closed.
"""
from fractions import Fraction as Q
from collections import defaultdict,Counter
from itertools import combinations
from math import lcm
import sys

def extend(L,row):
    row=list(map(Q,row))
    for R in L:
        p=next(i for i,x in enumerate(R) if x)
        if row[p]:
            f=row[p];row=[x-f*y for x,y in zip(row,R)]
    if not any(row):return L
    p=next(i for i,x in enumerate(row) if x);f=row[p];R=tuple(x/f for x in row)
    out=[]
    for A in L:
        f=A[p];out.append(tuple(x-f*y for x,y in zip(A,R)))
    out.append(R);return tuple(sorted(out,key=lambda A:next(i for i,x in enumerate(A) if x)))

def partition(L,r):
    piv=[next(i for i,x in enumerate(R) if x) for R in L]
    free=[i for i in range(r) if i not in piv]
    D=lcm(*(x.denominator for R in L for x in R))
    bases=[]
    for i in range(r):
        a=[int(i==j)*D for j in free]
        if i in piv:a=[-int(D*L[piv.index(i)][j]) for j in free]
        bases.append(tuple(a))
    if len(set(bases))<r:return None,'equal'
    if any(not any(x) for x in bases):return None,'zero'
    groups=defaultdict(list);vec=[(0,)*len(free)]
    groups[vec[0]].append(0)
    for s in range(1,1<<r):
        low=s&-s;v=tuple(x+y for x,y in zip(vec[s-low],bases[low.bit_length()-1]));vec.append(v);groups[v].append(s)
    for G in groups.values():
        if any(a&b in (a,b) for a,b in combinations(G,2)):return None,'comparable'
    return list(groups.values()),None

def power3(n):
    while n%3==0:n//=3
    return n==1

def run(r,ns,min_groups=1):
    L=();blocks=[];offset=0
    for n in ns:blocks.append(sum(1<<i for i in range(offset,offset+n)));offset+=n
    diff=lambda a,b:[int(bool(a>>i&1))-int(bool(b>>i&1)) for i in range(r)]
    for b in blocks[1:]:L=extend(L,diff(blocks[0],b))
    seen=set();stats=Counter();leaves=[]
    def rec(L):
        if L in seen:stats['duplicate']+=1;return
        seen.add(L);stats['nodes']+=1
        G,reason=partition(L,r)
        if reason:stats[reason]+=1;return
        if sum(len(g)%2 for g in G)<min_groups:stats['odd_bound']+=1;return
        bad=[g for g in G if not power3(len(g))]
        if not bad:stats['unresolved']+=1;leaves.append((L,G));return
        g=(max if "--largest" in sys.argv else min)(bad,key=lambda g:(len(g),g[0]))
        for h in G:
            if h is g:continue
            rec(extend(L,diff(g[0],h[0])))
    rec(L);print(r,ns,'min groups',min_groups,dict(stats),flush=True)
    if leaves:raise AssertionError(('UNRESOLVED',r,ns,len(leaves)))
    return len(seen)

if __name__=='__main__':
    total=0
    for r in (5,6):
        for ns in [(1,2,2),(1,2,3),(2,2,2)]:
            if sum(ns)<=r:total+=run(r,ns)
    total+=run(7,(2,2,2),min_groups=96)
    print('total unique relation states:',total,'unresolved: 0')

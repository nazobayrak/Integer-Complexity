#!/usr/bin/env python3
"""Exact combinatorial checks for first-collision / parity-component bounds.
Not a proof of the unrestricted half-cube conjecture or any power endpoint.
"""
from collections import Counter
from itertools import combinations_with_replacement, combinations
from math import prod
from random import Random
import heapq


def require(x, msg):
    if not x: raise AssertionError(msg)


def loss_bound(r):
    q,t=divmod(r,3)
    return 2**(q+1)*(3+t)-8 if r>=3 else 0


def block_bound(sizes, unused):
    g=len(sizes); total=0
    for mask in range(1<<g):
        m=mask.bit_count()
        total+=prod(2**n-2 for i,n in enumerate(sizes) if not (mask>>i)&1)*(2**m-2**m.bit_count())
    return total*2**unused


def explicit_block_bound(sizes, unused):
    r=sum(sizes)+unused; N=1<<r; parent=list(range(N))
    masks=[]; shift=0
    for n in sizes:
        masks.append(((1<<n)-1)<<shift);shift+=n
    def find(x):
        while parent[x]!=x:
            parent[x]=parent[parent[x]];x=parent[x]
        return x
    for x in range(N):
        for a,b in combinations(masks,2):
            if (x&a==a and x&b==0) or (x&b==b and x&a==0):
                p,q=find(x),find(x^a^b);parent[p]=q
    counts=Counter(find(x) for x in range(N))
    return N-sum(n%2 for n in counts.values())


def comps(n,g):
    if g==1:
        if n>=1: yield (n,)
    else:
        for i in range(1,n-g+2):
            for tail in comps(n-i,g-1):yield (i,)+tail


def subset_counts(a):
    c=Counter({0:1})
    for w in a:
        q=c.copy()
        for x,n in c.items():q[x+w]+=n
        c=q
    return c


def normalize(c):
    c=c.copy();heap=list(c);heapq.heapify(heap);digits={}
    while heap:
        x=heapq.heappop(heap)
        if x not in c:continue
        q,d=divmod(c.pop(x),3)
        if d:digits[x]=d
        if q:
            if x+1 not in c:heapq.heappush(heap,x+1)
            c[x+1]+=q
    return digits


def power3(n):
    while n%3==0:n//=3
    return n==1


def audit(a,c,digits):
    r=len(a);P=sorted(digits);k=len(P);E=2**r-k
    if any(v!=1 for v in digits.values()) or E<=0 or E%2:return None
    T=E//2
    if any(y-x<=2*T for x,y in zip(P,P[1:])):return None
    require(min(a)>T,('min-weight',a,E))
    x=min(s for s,m in c.items() if m>1)
    blocks=[m for m in range(1<<r) if sum(a[i] for i in range(r) if m>>i&1)==x]
    require(len(blocks)==c[x] and len(blocks)%3==0,('first triple',a,x))
    require(all(not (u&v) for u,v in combinations(blocks,2)),('disjoint',a,x))
    sizes=[m.bit_count() for m in blocks];unused=r-sum(sizes)
    require(E>=block_bound(sizes,unused)>=loss_bound(r),('bound',a,E,sizes))
    require(E%4==0,('mod4',a,E))
    if len(set(a))<r:require(E>=2**(r-1),('repeated',a,E))
    if len(set(a))==r and len(blocks)==3 and unused==0:raise AssertionError(('exhaustive first triple',a))
    return E


def main():
    checks=0
    for r in range(3,9):
        for s in range(3,r+1):
            for g in range(3,s+1):
                for ns in comps(s,g):
                    v=block_bound(ns,r-s)
                    require(v==explicit_block_bound(ns,r-s),('graph',r,ns))
                    require(v>=loss_bound(r),('uniform',r,ns));checks+=1
    print('component formula vs independent union-find:',checks,flush=True)
    print('r, old bound, new bound, half loss')
    for r in range(3,17):print(r,2**((r+2)//3+1),loss_bound(r),2**(r-1))
    # In a large uniform dilation, distinct exact sums cannot carry into each other.
    # All nonzero subset-sum multiplicities must then be powers of 3.
    ntest=odd_collision=valid=distinct_valid=0
    for r in range(3,9):
        bmax=0; witness=None; local=0
        for a in combinations_with_replacement(range(1,13),r):
            support=parity=1
            for w in a:support|=support<<w;parity^=parity<<w
            ntest+=1
            if support!=parity or support.bit_count()==2**r:continue
            odd_collision+=1;c=subset_counts(a)
            if not all(power3(n) for n in c.values()):continue
            scale=2**r+1; aa=tuple(scale*w for w in a)
            cc=Counter({scale*x:n for x,n in c.items()});d=normalize(cc)
            E=audit(aa,cc,d);require(E is not None,('scale',a))
            valid+=1;local+=1;distinct_valid+=len(set(a))==r
            if len(d)>bmax:bmax=len(d);witness=a
        print('scaled r',r,'valid collision cases',local,'largest k',bmax,'witness',witness,flush=True)
    print('scaled tested',ntest,'odd-collision candidates',odd_collision,'unit collision cases',valid,'all-distinct unit collision cases',distinct_valid,flush=True)
    rng=Random(20261213);passed=0;half_violations=0;distinct=0
    for trial in range(10000):
        r=rng.randint(3,9);a=[rng.randint(1,2000) for _ in range(r)]
        if trial%3==0:a[1]=a[2]=a[0]
        if trial%3==1:a=[1000*rng.randint(1,15)+rng.randint(0,2) for _ in a]
        c=subset_counts(a);d=normalize(c);E=audit(a,c,d)
        if E is not None:
            passed+=1;half_violations+=E<2**(r-1);distinct+=len(set(a))==r
    print('unscaled randomized cases 10000; separated unit collisions',passed,'all-distinct',distinct,'half-conjecture violations',half_violations)

if __name__=='__main__':main()

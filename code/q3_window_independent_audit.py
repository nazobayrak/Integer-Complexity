#!/usr/bin/env python3
"""Independent elementary digit audit and small-window direct architecture scan.
No Matveev input, no modular inverse or valuation locking used in the scan.
"""
from itertools import product
from bisect import bisect_left
from time import perf_counter


def w3(n):
    w=0
    while n:
        n,r=divmod(n,3);w+=r
    return w


def independent_digit_audit(A):
    # Generate actual ternary arrays by multiplication by two with carry.
    d=[1];weights=[]
    for a in range(A+1):
        weights.append(sum(d))
        carry=0
        for i,t in enumerate(d):
            carry,d[i]=divmod(2*t+carry,3)
        if carry:d.append(carry)
    assert all(w==w3(1<<a) for a,w in enumerate(weights))
    print('independent ternary-array/digit division agreement through',A)
    for W in (4,8,10,12):
        print('digit mass <=',W,':',[a for a,w in enumerate(weights) if w<=W])
    assert all(w>4 for w in weights[9:])
    assert all(w>8 for w in weights[15:])
    return weights


def direct_small(A,weights):
    p3=[3**j for j in range(4*A+10)]
    p2=[1<<a for a in range(A+1)]
    sums=[0,0,0];hits=[set(),set(),set()]
    def targets(W,binlower):
        B=(W-1)//2
        aa=[a for a in range(max(15,binlower+11),A+1) if weights[a]<=W]
        if not aa:return {},0
        K=bisect_left(p3,p2[max(aa)]+1)-1+B
        return {p2[a]*p3[b]:(a,b) for a in aa for b in range(B+1)},K
    for u in (1,2):
        for h in range(u,A-10):
            W=2+weights[u]+weights[h]
            # Only lower bound max(h,u) on binary atoms in four terms.
            target,K=targets(W,h)
            if target:
                for i in range(K+1):
                    for j in range(i,K+1):
                        for k in range(K+1):
                            # min(i,j,k,l)=0. No parity or valuation filter.
                            ls=range(K+1) if min(i,k)==0 else (0,)
                            G=p3[i]+p3[j]+(p3[k]<<u)
                            for l in ls:
                                n=G+(p3[l]<<h);sums[0]+=1
                                if n in target:hits[0].add((target[n],u,h,i,j,k,l))
            # one-odd binomial: h is any positive large-branch exponent.
        for h in range(1,A-u-10):
            target,K=targets(4+2*weights[h],u+h)
            if not target:continue
            pairs=[(0,t) for t in range(K+1)]+[(t,0) for t in range(1,K+1)]
            for d in range(2,K+1):
                if u!=1+d%2:continue
                P=1+p3[d]
                for (x,v),(r,s) in product(pairs,repeat=2):
                    V=p3[r]+(p3[s]<<h)
                    if V<5:continue
                    n=(p3[x]<<u)+p3[v]*P*V;sums[1]+=1
                    if n in target:hits[1].add((target[n],u,h,d,x,v,r,s))
        for h in range(u,A-u-10):
            # Allow all equal/distinct h>=u<=2, even impossible parity cases.
            target,K=targets(2+weights[u]+weights[h]+weights[u+h],u+h)
            if not target:continue
            pairs=[(0,t) for t in range(K+1)]+[(t,0) for t in range(1,K+1)]
            for (x,v),(r1,s1),(r2,s2) in product(pairs,repeat=3):
                U=p3[r1]+(p3[s1]<<u);V=p3[r2]+(p3[s2]<<h)
                if U<5 or V<5:continue
                n=p3[x]+p3[v]*U*V;sums[2]+=1
                if n in target:hits[2].add((target[n],u,h,x,v,r1,s1,r2,s2))
    print('independent direct small-window A',A,'assignment counts',sums)
    print('hits by family',*[sorted(h) for h in hits])
    # A relaxed arithmetic search may retain over-budget formulas. In this
    # particular window there are none at all, checked rather than assumed.
    assert not any(hits)

if __name__=='__main__':
    t=perf_counter();weights=independent_digit_audit(4096);direct_small(24,weights)
    print('wall seconds',round(perf_counter()-t,3))

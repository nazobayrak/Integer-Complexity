#!/usr/bin/env python3
"""Finite exact arithmetic window for the five-term q=3, one-odd-binomial family.
See companion research note. No floating point or primality assumptions.
"""
from bisect import bisect_left
from time import perf_counter
import argparse
from q3_four_term_gap_and_window import v2


def w3(n):
    w=0
    while n:
        n,r=divmod(n,3);w+=r
    return w


def max_normalized_triple_h(K,p3):
    """Upper bound on v2(3^i+3^j+2^u 3^k)-u, i<j, j-i>=2,
    j,k<=K, u=1+[(j-i) odd]. Includes all triples, not just min=0.
    A high-valuation witness has a unique t=k-i in [-K,K].
    """
    H=(2*K).bit_length()+2
    mod=1<<H
    z=pow(3,-K,mod)
    log={}
    for t in range(-K,K+1):
        log[z]=t;z=z*3%mod
    assert len(log)==2*K+1
    cap=H-1;hits=0
    for d in range(2,K+1):
        u=1+d%2
        W=((p3[d]+1)>>u)%mod
        t=log.get((-W)%mod)
        if t is None or t<d-K: continue
        i=max(0,-t);k=max(0,t);j=i+d
        assert j<=K and k<=K
        h=v2(p3[i]+p3[j]+(p3[k]<<u))-u
        assert h>=H
        cap=max(cap,h);hits+=1
    return cap,H,hits


def exact_window(A):
    p2=[1<<a for a in range(A+1)]
    p3=[1]
    for _ in range(4*A+10): p3.append(p3[-1]*3)
    Kpure=bisect_left(p3,p2[A]+1)-1
    # F has 4+2 w3(2^h) trit tokens; b<=1+w3(2^h)<=2A+3.
    bcap=2*A+3;K=Kpure+bcap;hcap=A
    while True:
        Hcap,H,hits=max_normalized_triple_h(K,p3)
        hcap=min(hcap,Hcap)
        bnew=max(1+w3(p2[h]) for h in range(1,hcap+1))
        newK=Kpure+bnew
        print('locking pass K',K,'threshold',H,'high-valuation hits',hits,
              'h cap',hcap,'new b cap',bnew,'new K',newK,flush=True)
        bcap=min(bcap,bnew)
        if newK>=K:break
        K=newK
    # For h=1 or 2, W<=8; shift invariant w3(2^a), screen entire range.
    small=[a for a in range(15,A+1) if w3(p2[a])<=8]
    print('h<=2 possible a from digit mass',small)
    assert not small, 'small h layer not excluded in this window'
    # For h>=3, low triple v3 is exactly its formal minimum (lemma).
    # Thus m>0 or t>0 implies b=0; m=t=0 is the sole mixed possibility.
    mod=3;depth=1
    while 2*(mod//3)<=A:
        mod*=3;depth+=1
    dlog={pow(2,d,mod):d for d in range(A+1)}
    p3dict={p3[j]:j for j in range(Kpure+1)}
    allc=set();raw=[0,0,0];cost_survivors=set();checked=passed=0;mhits=0;phits=0
    def add(a,b,h,u,d,i,k,m,t):
        if a<15 or a>A or a<h+u+11 or b<0 or b>bcap:return
        if min(m,t)!=0:return
        # reconstruct original parameters uniquely, using min(r,s)=0
        x=k+m; z=i+m;v=min(z,t);r=z-v;s=t-v
        assert min(x,v)==min(r,s)==0
        # Check exact formula and cost, no lower-bound approximations.
        n=(p3[x]<<u)+p3[v]*(1+p3[d])*(p3[r]+(p3[s]<<h))
        assert n==p2[a]*p3[b]
        L=2*(h+u)+3*(x+v+d+r+s)+1+(r==0)
        row=(a,b,h,u,d,x,v,r,s,L)
        allc.add(row)
        if L<=2*a+3*b:cost_survivors.add(row)
    def inspect(i,j,k,u):
        nonlocal checked,passed,mhits,phits
        checked+=1
        d=j-i;P=1+p3[d];G=p3[i]+p3[j]+(p3[k]<<u)
        if G%(1<<(u+3)):return
        h=v2(G)-u
        if h<3 or h>hcap or h+u+11>A:return
        passed+=1
        # min(i,j,k)=0. High low-triple valuation proves 3-free G.
        assert G%3
        W=P>>u;G0=G>>(h+u)
        # m=t=0: exact smoothness, all mixed cases included.
        X=G0+W
        z=v2(X);a=h+u+z
        if 15<=a<=A and z>=11:
            X>>=z;b=0
            while X%3==0:X//=3;b+=1
            if X==1:
                raw[0]+=1;add(a,b,h,u,d,i,k,0,0)
        # m or t positive: b=0. G and P necessarily <= 2^A.
        if max(i,j,k)>Kpure or G>=p2[A]:return
        dmax=A-h-u
        for t in range(1,depth):
            X=G0+p3[t]*W
            if X&(X-1)==0:
                raw[1]+=1;add(h+u+X.bit_length()-1,0,h,u,d,i,k,0,t)
        da=dlog.get(G0%mod)
        if da is not None and 11<=da<=dmax:
            phits+=1
            rem=p2[da]-G0
            if rem>0 and rem%W==0:
                t=p3dict.get(rem//W)
                if t is not None and t>=depth:
                    raw[1]+=1;add(h+u+da,0,h,u,d,i,k,0,t)
        for m in range(1,depth):
            X=p3[m]*G0+W
            if X&(X-1)==0:
                raw[2]+=1;add(h+u+X.bit_length()-1,0,h,u,d,i,k,m,0)
        da=dlog.get(W%mod)
        if da is not None and 11<=da<=dmax:
            mhits+=1
            rem=p2[da]-W
            if rem>0 and rem%G0==0:
                m=p3dict.get(rem//G0)
                if m is not None and m>=depth:
                    raw[2]+=1;add(h+u+da,0,h,u,d,i,k,m,0)
    # Iterate only the 2-adically admissible t=k-i using locking at precision
    # h>=3. Each allowed d has at most one residue class t mod 2.
    # For h>=3, -(1+3^d)/2^u must be 1 or 3 modulo 8.
    for d in range(2,K+1):
        u=1+d%2;target=(-((1+p3[d])>>u))%8
        if target not in (1,3):continue
        parity=0 if target==1 else 1
        for t in range(d-K+((parity-(d-K))%2),K+1,2):
            i=max(0,-t);k=max(0,t);j=i+d
            inspect(i,j,k,u)
    print('A',A,'Kpure',Kpure,'K',K,'dlog modulus',mod,'order',2*mod//3)
    print('low triples enumerated after necessary mod8 lock',checked,
          'h/height survivors',passed,'large t hits',phits,'large m hits',mhits)
    print('raw smooth/power hits by case (m=t=0,t>0,m>0)',raw)
    print('relaxed candidates satisfying a,b,h bounds',len(allc))
    print('candidates within exact displayed canonical cap',len(cost_survivors))
    print('survivors',sorted(cost_survivors)[:50])
    return allc,cost_survivors


def regression():
    # Direct exhaustive checks of finite-box valuation envelope.
    p3=[3**i for i in range(51)]
    for K in range(2,51):
        cap,H,hits=max_normalized_triple_h(K,p3)
        brute=max(v2(p3[i]+p3[j]+(p3[k]<<(1+(j-i)%2)))-(1+(j-i)%2)
                  for i in range(K+1) for j in range(i+2,K+1)
                  for k in range(K+1) if min(i,k)==0)
        assert brute<=cap
        if brute>=H: assert brute==cap
    print('regression: 49 exact small-box valuation envelope checks passed')

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--max-a',type=int,default=1024)
    args=parser.parse_args();start=perf_counter();regression();exact_window(args.max_a)
    print('wall seconds',round(perf_counter()-start,3))

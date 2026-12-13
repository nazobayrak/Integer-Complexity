#!/usr/bin/env python3
"""Finite exact window for the five-term, two-odd-binomial q=3 family."""
from bisect import bisect_left
from itertools import product
from time import perf_counter
import argparse
from q3_four_term_gap_and_window import v2
from q3_one_odd_window import w3,max_normalized_triple_h


def exact_window(A):
    p2=[1<<a for a in range(A+3)]
    p3=[1]
    for _ in range(4*A+15):p3.append(p3[-1]*3)
    Kpure=bisect_left(p3,p2[A]+1)-1
    digitweights=[w3(p) for p in p2]
    # Small cases: equal exponents can only both be 1; distinct min <=2.
    small_raw=small_checked=0;small_candidates=set();small_survivors=set()
    for u,h in ((1,1),(1,2),(1,3),(2,3),(1,4),(2,4)):
        W=4+digitweights[h]+digitweights[u+h] if u!=h else 8
        possible=[a for a in range(max(15,u+h+11),A+1) if digitweights[a]<=W]
        B=(W-1)//2
        if not possible:
            print('small (u,h)',u,h,'W',W,'no candidate exponents');continue
        K=bisect_left(p3,p2[max(possible)]+1)-1+B
        pairs=[(0,t) for t in range(K+1)]+[(t,0) for t in range(1,K+1)]
        found=0;targets={p2[a]*p3[b]:(a,b) for a in possible for b in range(B+1)}
        for (x,v),(r1,s1),(r2,s2) in product(pairs,repeat=3):
            U=p3[r1]+(p3[s1]<<u);V=p3[r2]+(p3[s2]<<h)
            if U<5 or V<5:continue
            n=p3[x]+p3[v]*U*V;small_checked+=1
            if n not in targets:continue
            a,b=targets[n];L=2*(u+h)+3*(x+v+r1+s1+r2+s2)+(x==0)+(r1==0)+(r2==0)
            row=(a,b,u,h,x,v,r1,s1,r2,s2,L)
            small_candidates.add(row);found+=1
            if L<=2*a+3*b:small_survivors.add(row)
        print('small (u,h)',u,h,'W',W,'a',possible,'B',B,'K',K,'matches',found)
    print('small full assignments',small_checked,'candidates',len(small_candidates),
          'within cost cap',len(small_survivors))
    print('small survivors',sorted(small_survivors))
    # h>=5; low triple G has v2(G)=h, and h-u>=3. d>=2.
    bcap=2*A+6;K=Kpure+bcap;hcap=A
    while True:
        vcap,H,hits=max_normalized_triple_h(K,p3)
        hcap=min(hcap,vcap+2)
        bnew=max((3+digitweights[h]+digitweights[h+u])//2
                 for h in range(5,hcap+1) for u in (1,2)) if hcap>=5 else 0
        newK=Kpure+bnew
        print('locking pass K',K,'threshold',H,'high-valuation hits',hits,
              'h cap',hcap,'new b cap',bnew,'new K',newK,flush=True)
        bcap=min(bcap,bnew)
        if newK>=K:break
        K=newK
    mod=3;depth=1
    while 2*(mod//3)<=A:mod*=3;depth+=1
    dlog={pow(2,d,mod):d for d in range(A+1)}
    p3dict={p3[j]:j for j in range(Kpure+1)}
    allc=set();survivors=set();raw=[0,0,0];checked=passed=orientations=phits=mhits=0
    def add(a,b,u,h,x0,i,k,m,t):
        if a<15 or a>A or a<h+u+11 or b<0 or b>bcap:return
        if min(m,t)!=0:return
        # i is the odd term from the product; x0 is the exterior odd term.
        x=x0+m;i0=i+m;k0=k+m
        z=min(i0,k0);r1=i0-z;s1=k0-z
        v=min(z,t);r2=z-v;s2=t-v
        assert min(x,v)==min(r1,s1)==min(r2,s2)==0
        U=p3[r1]+(p3[s1]<<u);V=p3[r2]+(p3[s2]<<h)
        if U<5 or V<5:return
        n=p3[x]+p3[v]*U*V
        assert n==p2[a]*p3[b]
        L=2*(u+h)+3*(x+v+r1+s1+r2+s2)+(x==0)+(r1==0)+(r2==0)
        row=(a,b,u,h,x,v,r1,s1,r2,s2,L);allc.add(row)
        if L<=2*a+3*b:survivors.add(row)
    def inspect(i,j,k,u):
        nonlocal checked,passed,orientations,phits,mhits
        checked+=1
        G=p3[i]+p3[j]+(p3[k]<<u)
        if G%32:return
        h=v2(G)
        if h>hcap or h+u+11>A:return
        assert G%3
        passed+=1;G0=G>>h
        for x0,z0 in ((i,j),(j,i)):
            # product low odd exponent z0, small even exponent k.
            r1=max(0,z0-k);s1=max(0,k-z0)
            W=p3[r1]+(p3[s1]<<u)
            if W<5:continue
            assert W%3 and W%2
            orientations+=1
            mask=(1<<(u+11))-1;g0mod=G0&mask;wmod=W&mask
            X=G0+W if (g0mod+wmod)&mask==0 else 1
            da=v2(X);a=h+da
            if 15<=a<=A and da>=u+11:
                X>>=da;b=0
                while X%3==0:X//=3;b+=1
                if X==1:
                    raw[0]+=1;add(a,b,u,h,x0,z0,k,0,0)
            if max(i,j,k)>Kpure or G>=p2[A] or W>=p2[A-h]:continue
            dmax=A-h
            for t in range(1,depth):
                if (g0mod+p3[t]*wmod)&mask:continue
                X=G0+p3[t]*W
                if X&(X-1)==0:
                    raw[1]+=1;add(h+X.bit_length()-1,0,u,h,x0,z0,k,0,t)
            da=dlog.get(G0%mod)
            if da is not None and u+11<=da<=dmax:
                phits+=1;rem=p2[da]-G0
                if rem>0 and rem%W==0:
                    t=p3dict.get(rem//W)
                    if t is not None and t>=depth:
                        raw[1]+=1;add(h+da,0,u,h,x0,z0,k,0,t)
            for m in range(1,depth):
                if (p3[m]*g0mod+wmod)&mask:continue
                X=p3[m]*G0+W
                if X&(X-1)==0:
                    raw[2]+=1;add(h+X.bit_length()-1,0,u,h,x0,z0,k,m,0)
            da=dlog.get(W%mod)
            if da is not None and u+11<=da<=dmax:
                mhits+=1;rem=p2[da]-W
                if rem>0 and rem%G0==0:
                    m=p3dict.get(rem//G0)
                    if m is not None and m>=depth:
                        raw[2]+=1;add(h+da,0,u,h,x0,z0,k,m,0)
    for d in range(2,K+1):
        u=1+d%2;target=(-((1+p3[d])>>u))%8
        if target not in (1,3):continue
        parity=0 if target==1 else 1
        for t in range(d-K+((parity-(d-K))%2),K+1,2):
            i=max(0,-t);k=max(0,t);j=i+d
            inspect(i,j,k,u)
    print('A',A,'Kpure',Kpure,'K',K,'modulus',mod,'order',2*mod//3)
    print('low triples after mod8 lock',checked,'v2/height survivors',passed,
          'oriented inner bins',orientations,'large t hits',phits,'large m hits',mhits)
    print('raw smooth/power hits by case',raw)
    print('large-h candidates satisfying a,b,h bounds',len(allc),'within cost cap',len(survivors))
    print('large-h survivors',sorted(survivors)[:50])
    print('total cost-cap survivors',len(small_survivors|survivors))
    return small_survivors|survivors

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--max-a',type=int,default=1024)
    args=parser.parse_args();start=perf_counter();exact_window(args.max_a)
    print('wall seconds',round(perf_counter()-start,3))

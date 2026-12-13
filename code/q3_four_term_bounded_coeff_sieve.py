#!/usr/bin/env python3
"""Exact global sieve for 2^a 3^b = 3^i+3^j+2^u 3^k+2^h 3^l,
min(i,j,k,l)=0, 1<=u<=2, u<=h<=4. Matveev gives a<10**50;
ternary carry count gives b<=3. Unknown exponents are >= the suffix depth.
"""
from itertools import product
import sys

BOUND=10**50
BMAX=3

def p3_table(n):
    p=[1]
    for _ in range(n):p.append(3*p[-1])
    return p

def make_context(bound,extra=None):
    M=1;order=2
    while order<bound:M+=1;order*=3
    P=2*M+BMAX+20 if extra is None else M+BMAX+extra
    p=p3_table(P)
    finalmod=p[P]
    steps=[None]*M; orders=[None]*M
    for n in range(1,M):
        order=2*p[n-1];step=pow(2,order,finalmod)
        steps[n]=(1,step,step*step%finalmod,(step//p[n])%3)
        orders[n]=order
    return M,P,p,finalmod,steps,orders

def fixed_search(c0,cs,bound,context):
    M,P,p,finalmod,steps,orders=context
    # states (i,j,k,b,a,z). -1 exponents are unassigned, >= current depth.
    # b=-1 means valuation not yet known; otherwise a is seed, z=2^a mod finalmod.
    states=[(-1,-1,-1,-1,0,0)]; sol=set(); peak=1; complete=0
    c1,c2,c3=cs; eq12=c1==c2;eq23=c2==c3
    for m in range(P):
        new=[]; nextmod=p[m+1]
        for i,j,k,b,a,z in states:
            if b>=0 and m-b>=M and m-b>=a and a>0:continue
            # a=0 cannot have any still unknown exponent >=m>b either.
            if b>=0 and m-b>=M and a==0:continue
            for ii in ((-1,m) if i==-1 else (i,)):
                v1=c1*p[ii] if ii!=-1 else 0
                for jj in ((-1,m) if j==-1 else (j,)):
                    if eq12 and jj!=-1 and (ii==-1 or ii>jj):continue
                    v2=c2*p[jj] if jj!=-1 else 0
                    for kk in ((-1,m) if k==-1 else (k,)):
                        if eq23 and kk!=-1 and (jj==-1 or jj>kk):continue
                        F=c0+v1+v2+(c3*p[kk] if kk!=-1 else 0)
                        if ii!=-1 and jj!=-1 and kk!=-1:
                            complete+=1
                            nn=F;bb=0
                            while nn%3==0:nn//=3;bb+=1
                            if nn&(nn-1)==0 and nn.bit_length()-1<bound:
                                assert bb<=BMAX
                                sol.add((nn.bit_length()-1,bb))
                            continue
                        if b==-1:
                            if F%nextmod==0:
                                if m+1<=BMAX:new.append((ii,jj,kk,-1,0,0))
                            else:
                                # previous suffix was zero, so valuation is exactly m.
                                aa=0 if (F//p[m])%3==1 else 1
                                if m<=BMAX and aa<bound:new.append((ii,jj,kk,m,aa,1<<aa))
                            continue
                        n=m-b; Fn=F//p[b] # b fixed and all unknown contributions vanish mod 3^m
                        if n<M:
                            s0,s1,s2,inv=steps[n];j0=(((Fn-z)//p[n])%3)*inv*(z%3)%3
                            aa=a+j0*orders[n]
                            if aa>=bound:continue
                            zz=z if j0==0 else z*(s1 if j0==1 else s2)%finalmod
                            new.append((ii,jj,kk,b,aa,zz))
                        elif (Fn-z)%p[n+1]==0:
                            new.append((ii,jj,kk,b,a,z))
        states=new;peak=max(peak,len(states))
        if not states:break
    return sol,states,peak,complete

def search(bound,extra=None,verbose=True):
    ctx=make_context(bound,extra);M,P,*_=ctx
    if verbose:print('bound',bound,'unit precision',M,'max depth',P,flush=True)
    result={}; all_unresolved=[]
    for u in (1,2):
      for h in range(u,5):
        coeffs=[1,1,1<<u,1<<h];ss=set();unresolved=0;peak=0;complete=0
        for c0 in sorted(set(coeffs)):
            cs=coeffs.copy();cs.remove(c0);cs.sort()
            sol,rest,p,c=fixed_search(c0,cs,bound,ctx)
            ss.update(sol);unresolved+=len(rest);peak=max(peak,p);complete+=c
            all_unresolved.extend((u,h,c0,tuple(cs),r) for r in rest)
        result[(u,h)]=sorted(ss)
        if verbose:print('u,h',u,h,'peak',peak,'complete tests',complete,'unresolved',unresolved,'solutions',sorted(ss),flush=True)
    return result,all_unresolved

def small_direct(bound):
    # With a<bound,b<=3, all exponents <bound+3.
    p=p3_table(bound+3);result={}
    for u in (1,2):
      for h in range(u,5):
        coeffs=[1,1,1<<u,1<<h];sol=set()
        for c0 in sorted(set(coeffs)):
          cs=coeffs.copy();cs.remove(c0)
          for i,j,k in product(range(bound+3),repeat=3):
            F=c0+cs[0]*p[i]+cs[1]*p[j]+cs[2]*p[k];b=0
            while F%3==0:F//=3;b+=1
            if F&(F-1)==0 and F.bit_length()-1<bound:
                assert b<=BMAX;sol.add((F.bit_length()-1,b))
        result[(u,h)]=sorted(sol)
    return result

if __name__=='__main__':
    small,rest=search(20,extra=80,verbose=False)
    assert not rest and small==small_direct(20),(small,rest)
    print('Direct small exhaustive cross-check (a<20) agrees.',flush=True)
    bound=BOUND if len(sys.argv)==1 else 10**int(sys.argv[1])
    res,rest=search(bound)
    print('global max a in solutions',max(a for v in res.values() for a,b in v),flush=True)
    print('unresolved total',len(rest),flush=True)
    if rest:print(rest[:10]);sys.exit(2)

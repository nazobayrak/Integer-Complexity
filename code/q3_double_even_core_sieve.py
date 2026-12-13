#!/usr/bin/env python3
"""Exhaust the pure-power branch 2^a=2^u*3^x+3^v*(1+3^d)*(1+3^e).
Conditions: a>=5, d,e>=2, d<=e, min(x,v)=0, u=2+(d%2)+(e%2).
Analytic bound a<10**64 from Matveev in chapter XXXIII. No float arithmetic.
Partial assignments use -1 for an exponent >= current suffix depth.
"""
from itertools import product
from collections import defaultdict
import sys

BOUND=10**64

def power3_table(P):
    p=[1]
    for _ in range(P): p.append(3*p[-1])
    return p

def valid(u,d,e):
    # -1 means unknown, and unknowns exceed all assigned exponents.
    if d!=-1 and d<2 or e!=-1 and e<2: return False
    if e!=-1 and (d==-1 or d>e): return False
    known=(d%2 if d!=-1 else 0)+(e%2 if e!=-1 else 0)
    missing=(d==-1)+(e==-1)
    return known<=u-2<=known+missing

def value(kind,u,d,e,t,p):
    # For incomplete states unknown powers vanish modulo the current modulus.
    D=p[d] if d!=-1 else 0; E=p[e] if e!=-1 else 0
    T=p[t] if t!=-1 else 0
    if kind==0: return (1<<u)+T*(1+D)*(1+E) # x=0, v=t
    return (1<<u)*T+(1+D)*(1+E) # v=0, x=t>=1

def add_solution(solutions,kind,u,d,e,t,F,bound):
    if F>0 and F&(F-1)==0:
        a=F.bit_length()-1
        if 5<=a<bound:
            x,v=(0,t) if kind==0 else (t,0)
            solutions.add((a,u,x,v,d,e))

def choices(n,m,lower):
    if n!=-1:return (n,)
    return (-1,m) if m>=lower else (-1,)

def search(bound,extra=None,verbose=True):
    M=1; order=2
    while order<bound:M+=1;order*=3
    P=2*M+20 if extra is None else M+extra
    p=power3_table(P)
    if verbose:print('bound',bound,'first unique exponent precision',M,'final precision',P,flush=True)
    solutions=set(); unresolved=[]
    for kind in (0,1):
      for u in (2,3,4):
        # seed at modulus 3: d,e>=2 are unknown; t=0 only permitted in kind 0
        states=[]
        for t in ((0,-1) if kind==0 else (-1,)):
            F=value(kind,u,-1,-1,t,p)%3
            if F:states.append((-1,-1,t,0 if F==1 else 1,F))
        mod=3; order=2; finalmod=p[M]; peak=len(states); finished=0
        # Stage 1: maintain 2^a modulo 3^M, a unique residue seed modulo current order.
        for m in range(1,M):
            step=pow(2,order,finalmod); step2=step*step%finalmod
            inv=(step//mod)%3
            mult=(1,step,step2); new=[]
            for d,e,t,a,z in states:
                for dd in choices(d,m,2):
                    for ee in choices(e,m,2):
                        if not valid(u,dd,ee):continue
                        for tt in choices(t,m,kind):
                            F=value(kind,u,dd,ee,tt,p)
                            if dd!=-1 and ee!=-1 and tt!=-1:
                                finished+=1;add_solution(solutions,kind,u,dd,ee,tt,F,bound);continue
                            j=(((F-z)//mod)%3)*inv*(z%3)%3
                            aa=a+j*order
                            if aa>=bound:continue
                            zz=z*mult[j]%finalmod if j else z
                            # Parent agreement ensures this lift is exactly the desired next trit.
                            new.append((dd,ee,tt,aa,zz))
            states=new;mod*=3;order*=3;peak=max(peak,len(states))
        assert order>=bound
        # Every remaining seed is now the only possible actual exponent below bound.
        before=len(states)
        states=[(d,e,t,a,pow(2,a,p[P])) for d,e,t,a,z in states if a>=M]
        after=len(states)
        # Stage 2: a is fixed, so only parameter assignments can be lifted.
        for m in range(M,P):
            new=[];nextmod=p[m+1]
            for d,e,t,a,z in states:
                if a<m+1: # if some exponent remains >=m, a>=m+1 is necessary; check full assignments first below
                    # At this stage a>=m was invariant. Any still-unknown or newly assigned m exponent requires 3^m<=2^a, impossible if a<=m.
                    continue
                for dd in choices(d,m,2):
                    for ee in choices(e,m,2):
                        if not valid(u,dd,ee):continue
                        for tt in choices(t,m,kind):
                            F=value(kind,u,dd,ee,tt,p)
                            if dd!=-1 and ee!=-1 and tt!=-1:
                                finished+=1;add_solution(solutions,kind,u,dd,ee,tt,F,bound);continue
                            if (F-z)%nextmod==0:new.append((dd,ee,tt,a,z))
            states=new
            if not states:break
        unresolved.extend((kind,u,d,e,t,a) for d,e,t,a,z in states)
        if verbose:print('kind',kind,'u',u,'peak',peak,'fully assigned tests',finished,'at unique depth',before,'after magnitude',after,'unresolved',len(states),flush=True)
    return sorted(solutions),unresolved

def small_direct(bound):
    p=power3_table(bound)
    sol=set()
    for d in range(2,bound):
      for e in range(d,bound):
        if d+e>=bound:break
        u=2+d%2+e%2
        for kind in (0,1):
            for t in range(kind,bound):
                F=value(kind,u,d,e,t,p)
                if F.bit_length()>bound:break
                add_solution(sol,kind,u,d,e,t,F,bound)
    return sorted(sol)

if __name__=='__main__':
    small,unresolved=search(80,extra=100,verbose=False)
    brute=small_direct(80)
    assert not unresolved and small==brute,(small,brute,unresolved)
    print('small direct enumeration through exponent 79 agrees:',small,flush=True)
    bound=BOUND if len(sys.argv)==1 else 10**int(sys.argv[1])
    solutions,unresolved=search(bound)
    print('solutions (a,u,x,v,d,e):',solutions,flush=True)
    print('unresolved:',unresolved[:20], 'total',len(unresolved),flush=True)
    if unresolved:sys.exit(2)

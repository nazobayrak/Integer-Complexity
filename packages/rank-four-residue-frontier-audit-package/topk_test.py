"""Check exact rank-four residue frontiers and test dyadic root splits.
Run: python topk_test.py [--wide] (requires C++17 and Boost headers).
"""
from pathlib import Path
from subprocess import run,check_output
import sys,math
from itertools import product
from functools import cache
HERE=Path(__file__).resolve().parent
EXE=HERE/'topk_residue'
R=4

def read(L,m):
    rows={}
    for line in check_output([EXE,str(L),str(m)],text=True).splitlines():
        l,r,*v=map(int,line.split()); rows[l,r]=tuple(tuple(x for x in v[i:i+R] if x) for i in (0,R,2*R))
    assert len(rows)==L*m
    return rows

def brute(L):
    D=[set(),{1}];A=[set(),set()];P=[set(),set()]
    for l in range(2,L+1):
        a=A[-1].copy();p=P[-1].copy()
        for i in range(1,l//2+1):
            a.update(x+y for x,y in product(D[i],D[l-i]));p.update(x*y for x,y in product(D[i],D[l-i]) if x>1 and y>1)
        A.append(a);P.append(p);D.append(a|p|{1})
    return D,A,P

def exact_check():
    L=18;D,A,P=brute(L); checks=0
    for m in (1,2,3,4,5,7,8,11,16,32):
        rows=read(L,m)
        for l in range(1,L+1):
            for r in range(m):
                expected=tuple(tuple(sorted((n for n in S[l] if n%m==r),reverse=True)[:R]) for S in (D,A,P))
                assert rows[l,r]==expected,(m,l,r,rows[l,r],expected)
                checks+=3
    print('Exhaustive independent top-four comparisons:',checks)

def maxval(L):
    M=[0,1,2,3,4];
    for i in range(5,L+1):M.append(3*M[i-3])
    return M

def width(N,t,M):
    return min(N//2,max((M[i] for i in range(1,t) if M[i]+M[t-i]>=N and 2*M[t-i]>=N),default=0))

def small_cost(N):
    c=[0,1]
    for n in range(2,N+1):c.append(min([c[a]+c[n-a] for a in range(1,n//2+1)]+[c[a]+c[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0]))
    return c

def rejects(v,vals):return v not in vals and (len(vals)<R or v>vals[-1])

def screen(mods):
    M=maxval(280); C=small_cost(500)
    # Each tuple is a possible exterior with the larger child required to have
    # a nontrivial product root. This does not claim all exteriors have that root.
    qs=[]
    for k in range(135,141):
        for e in range(1,4):
            N=1<<k;t=2*k-e;w=width(N,t,M)
            assert w<=500
            for a in range(1,w+1):
                if M[t-C[a]]>=N-a:qs.append((k,e,a,t-C[a],N-a))
    print('Widths:',{(k,e):width(1<<k,2*k-e,M) for k in range(135,141) for e in range(1,4)})
    max_ok=set(qs);rank_ok=set(qs)
    for m in mods:
        rows=read(280,m); before=len(rank_ok)
        max_ok={q for q in max_ok if (v:=rows[q[3],q[4]%m][2]) and v[0]>=q[4]}
        rank_ok={q for q in rank_ok if not rejects(q[4],rows[q[3],q[4]%m][2])}
        print('m',m,'max survivors',len(max_ok),'rank survivors',len(rank_ok),'new rank rejections',before-len(rank_ok),flush=True)
    print('Extra rank-four exclusions over all selected maxima:',sorted((k,e,a) for k,e,a,t,n in max_ok-rank_ok))
    print('A=15/21 at k=140,e=1 survivors:',[(q[2],q in max_ok,q in rank_ok) for q in qs if q[:2]==(140,1) and q[2] in (15,21)])

if __name__=='__main__':
    run(['g++','-O3','-std=c++17',str(HERE/'topk_residue.cpp'),'-o',str(EXE)],check=True)
    exact_check();screen((2,3,4,5,6,7,8,9,10,12,15,16,18,24,27,30,32,36,48,60,64,81,96,128) if '--wide' in sys.argv else (2,3,4,5,7,8,9,11,16,24,32))

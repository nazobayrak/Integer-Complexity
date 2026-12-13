from sympy import n_order
from math import gcd,lcm
from itertools import combinations
from functools import lru_cache
P=(79,157,233,379,389,397)
Y=sorted(set([2**i for i in range(10)]+[5*2**i for i in range(4)]+[7*2**i for i in range(3)]+[13,19]))
forms=[(y,1) for y in Y]+[(1,2)]
def vp(n,p):
    z=0
    while n%p==0:n//=p;z+=1
    return z
r={p:int(n_order(3,p)) for p in P}
e={p:vp(3**r[p]-1,p) for p in P}
E={p:e[p]+max([vp(r[q],p) for q in P if q!=p]+[0]) for p in P}
R={p:int(n_order(3,p**E[p])) for p in P}
for p,q in combinations(P,2):
    assert gcd(R[p],R[q])==gcd(R[p]*p**4,R[q]*q**4)
print('local data (p,r,e,E,R,v2r)',[(p,r[p],e[p],E[p],R[p],vp(r[p],2)) for p in P])
roots={}; lin={}
for p in P:
    m=p**E[p]; vals=[pow(3,i,m) for i in range(R[p])]
    # Independent exhaustive double-loop root enumeration.
    roots[p]=[(i,j) for i,x in enumerate(vals) for j,y in enumerate(vals) if (1+x+y)%m==0]
    lin[p]=[next((i for i,x in enumerate(vals) if (a*x+c)%m==0),None) for a,c in forms]
print('full root counts',{p:len(roots[p]) for p in P})
for i,form in enumerate(forms):
    miss=next((p for p in P if lin[p][i] is None),None)
    if miss is not None: print('linear excluded',form,'by prime',miss)
    else:
        pair=next(( (p,q) for p,q in combinations(P,2) if (lin[p][i]-lin[q][i])%gcd(R[p],R[q])),None)
        assert pair is not None
        print('linear excluded',form,'by pair',pair,'residues',tuple(lin[p][i] for p in pair))
def crt(a,m,b,n):
    d=gcd(m,n)
    assert (a-b)%d==0
    k=n//d
    return (a+m*((b-a)//d*pow(m//d,-1,k)%k))%(m*k) if k>1 else a%m

def solve(S):
    # Keep the full local exponent data. Enumerate every compatible state,
    # merging via exact CRT. Record how many shared states survive at each step.
    shared={p:gcd(R[p],lcm(*(R[q] for q in S if q!=p))) for p in S}
    local={p:sorted(set((a%shared[p],b%shared[p]) for a,b in roots[p])) for p in S}
    order=sorted(S,key=lambda p:(len(local[p]),p));states={(0,0)};m=1;trace=[]
    for p in order:
        n=shared[p];g=gcd(m,n)
        states={(crt(a,m,x,n),crt(b,m,y,n)) for a,b in states for x,y in local[p] if (a-x)%g==0 and (b-y)%g==0}
        m=lcm(m,n);trace.append((p,n,len(local[p]),len(states)))
        if not states:return None,trace
    # Recover a full modular witness from a shared state using each full root set.
    a,b=min(states);mm=m
    for p in S:
        n=R[p];g=gcd(mm,n)
        x,y=next((x,y) for x,y in roots[p] if (a-x)%g==0 and (b-y)%g==0)
        a,b=crt(a,mm,x,n),crt(b,mm,y,n);mm=lcm(mm,n)
    assert all((1+pow(3,a,p**E[p])+pow(3,b,p**E[p]))%p**E[p]==0 for p in S)
    return (a,b,mm),trace
ans,trace=solve(P); print('full nonlinear result',ans,'trace',trace);assert ans is None
assert len({vp(r[p],2) for p in P})>2 or 0 in {vp(r[p],2) for p in P}
for omit in P:
    S=tuple(p for p in P if p!=omit); classes={vp(r[p],2) for p in S}
    if 0 not in classes and len(classes)<=2: print('delete',omit,'partition',classes);continue
    good=False
    for i,f in enumerate(forms):
        if all(lin[p][i] is not None for p in S) and all((lin[p][i]-lin[q][i])%gcd(R[p],R[q])==0 for p,q in combinations(S,2)):
            a,m=0,1
            for p in S:a,m=crt(a,m,lin[p][i],R[p]),lcm(m,R[p])
            assert all((f[0]*pow(3,a,p**E[p])+f[1])%p**E[p]==0 for p in S)
            print('delete',omit,'linear',f,'exponent',a,'modulus',m);good=True;break
    if good:continue
    ans,trace=solve(S);assert ans is not None
    print('delete',omit,'nonlinear u,v,modulus',ans,'trace',trace)
print('ALL SIX DELETIONS AND ALL FULL-SET EXCLUSIONS VERIFIED')
# Compact four-prime nonlinear exclusion: intersect local choices inside
# each pair, then compare their projections onto their common modulus 6.
def pair_projection(p,q,m):
    d=gcd(R[p],R[q]);assert d%m==0
    inter={(a%d,b%d) for a,b in roots[p]} & {(a%d,b%d) for a,b in roots[q]}
    return inter,{(a%m,b%m) for a,b in inter}
I,A=pair_projection(79,157,6);J,B=pair_projection(379,397,6)
assert A=={(2,4),(4,2)} and not A&B
print('compact nonlinear certificate: first pair full intersection',sorted(I),'mod 6',sorted(A))
print('second pair intersection size',len(J),'mod 6',sorted(B))
assert all(len({(a%4,b%4) for a,b in roots[p]})==16 for p in (233,389))
print('233 and 389 have all 16 residue pairs modulo 4')

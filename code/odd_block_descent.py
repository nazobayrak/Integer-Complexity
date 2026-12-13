"""Compare scalar and grouped geometric-witness pruning bounds.
Exact pruning sets used to discover common replacement candidates; not a fast certificate search.
"""
from functools import lru_cache
from math import isqrt
from collections import defaultdict
from pathlib import Path
import csv
N=1024;C=[0]*(N+1);T=[None]*(N+1);C[1]=1;T[1]=1
for n in range(2,N+1):
    c,a,b,op=min((C[a]+C[n-a],a,n-a,'+') for a in range(1,n//2+1))
    for d in range(2,isqrt(n)+1):
        if n%d==0 and C[d]+C[n//d]<=c:c,a,b,op=C[d]+C[n//d],d,n//d,'*'
    C[n]=c;T[n]=(op,T[a],T[b])
def lb(n):return n&-n
def idx(S,e):
    if len(S)==1:return 0
    h=1<<(max(S).bit_length()-1);A={s for s in S if s<h};B={s-h for s in S if s>=h};f=e%h
    return h+idx(A&B,f) if f in A&B else idx(A|B,f)
def factors(t):
    if t!=1 and t[0]=='*':return factors(t[1])+factors(t[2])
    return [t]
def geom(n,m,b):
    # n and m are odd, n>m; order of b identical two-point witnesses.
    if n%4==m%4:return b*lb(n-m)
    return (b//2)*lb(n*n-m*m)+2*(b%2)
def recprod(x,y,f,g,p,q,same):
    l,k=lb(x),lb(y);u,w=2*(f//(2*l)),2*(g//(2*k))
    bonus=2 if u%4==w%4==2 else 0
    if same and u%4==2:bonus=4
    H=l*k*(u+w+bonus)
    return max(k*f,l*g,H),max(k*p,l*q,H)
@lru_cache(None)
def data(t):
    if t==1:return 1,1,0,1,0,frozenset((0,1))
    op,A,B=t;x,f,p,F,P,S=data(A);y,g,q,G,Q,U=data(B)
    if op=='+':
        n=x+y;f0=f+g;p0=max(p+g,f+q);F0=F+G;P0=max(P+G,F+Q);W=frozenset(s+u for s in S for u in U)
    else:
        n=x*y;f0,p0=recprod(x,y,f,g,p,q,A==B);F0,P0=recprod(x,y,F,G,P,Q,A==B);W=frozenset(s*u for s in S for u in U)
        groups=defaultdict(list)
        for child in factors(t):
            v,_,_,_,_,R=data(child);groups[v].append(R)
        # For each group choose a common replacement. Keep the exact order of
        # its signless component A and the gap to the order of its z component.
        # DP: (largest gap, parity of number attaining it) -> largest total A order.
        states={(0,0):0}
        for v,sets in groups.items():
            l=lb(v);common=set.intersection(*(set(s) for s in sets));b=len(sets)
            opts={(0,0)}
            for m in common:
                if not (0<m<v and lb(m)==l):continue
                u,w=v//l,m//l;neg=(u%4!=w%4)
                p=lb(u+w if neg else u-w)//4
                opts.add((b*p,p if neg and b%2 else 0))
            nxt={}
            for (d,tie),Psum in states.items():
                for pp,dd in opts:
                    key=(dd,1) if dd>d else ((d,tie^1) if dd==d and dd else (d,tie))
                    nxt[key]=max(nxt.get(key,-1),Psum+pp)
            states=nxt
        def certified(Psum,d,tie):
            return 4*Psum if d==0 else min(4*Psum, 4*(Psum-d+(not tie))+2)
        H=lb(n)*max(certified(p,d,tie) for (d,tie),p in states.items())
        F0=max(F0,H);P0=max(P0,H)
    assert f0<=F0<=idx(W,n),(t,n,f0,F0,idx(W,n))
    assert p0<=P0<=idx(W-{0},n),(t,n,p0,P0,idx(W-{0},n))
    return n,f0,p0,F0,P0,W
rows=[];first=[]
for a in range(3,11):
    n=2**a;M=n//2;old=new=exact=improved=0
    for x in range(1,M+1):
        _,f,p,F,P,S=data(('+',T[x],T[n-x]));old+=p>=M;new+=P>=M;exact+=M in S;improved+=P>p
        if p<M<=P:first.append((a,x,p,P))
    rows.append([a,M,old,new,exact,improved])
with open(Path(__file__).with_suffix('.csv'),'w',newline='') as f:
    w=csv.writer(f);w.writerow(['a','splits','scalar_certificates','grouped_certificates','exact_half','strict_positive_bound_improvements']);w.writerows(rows)
print(rows);print('totals', [sum(r[i] for r in rows) for i in range(1,6)]);print('new examples',first[:20])

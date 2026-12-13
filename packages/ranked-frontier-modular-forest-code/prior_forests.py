"""Labelled-forest gap reconstruction and modular leading coefficients."""
from itertools import product
from fractions import Fraction
from math import factorial,gcd
from collections import Counter

def trees(d):
    # Prufer sequences on vertices 0..d, with 0 fixed as root.
    for seq in product(range(d+1),repeat=d-1):
        deg=[1]*(d+1)
        for v in seq: deg[v]+=1
        adj=[[] for _ in deg]
        for v in seq:
            u=next(i for i in range(d+1) if deg[i]==1)
            adj[u].append(v);adj[v].append(u);deg[u]-=1;deg[v]-=1
        u,v=[i for i in range(d+1) if deg[i]==1]
        adj[u].append(v);adj[v].append(u)
        par=[-1]*(d+1); todo=[0]
        for v in todo:
            for u in adj[v]:
                if u==par[v]:continue
                par[u]=v;todo.append(u)
        yield par

def ideals(par):
    d=len(par)-1
    return [tuple(v for v in range(1,d+1) if mask>>(v-1)&1) for mask in range(1<<d) if all(not(mask>>(v-1)&1) or par[v]==0 or mask>>(par[v]-1)&1 for v in range(1,d+1))]

def verify_forest(par):
    d=len(par)-1; B=2*d+2; e=[0]+[B**i for i in range(d)]
    I=ideals(par); k=sum(e); gaps={k-sum(e[v] for v in J) for J in I}
    if len(gaps)!=len(I): raise RuntimeError('collision')
    S=gaps-{0}; w={s for s in S if not any(s-a in S for a in S if a<s)}
    if len(w)!=d: raise RuntimeError('primitive count')
    truew={}
    for v in range(1,d+1):
        desc=[]
        for u in range(1,d+1):
            p=u
            while p and p!=v:p=par[p]
            if p==v:desc.append(u)
        truew[v]=sum(e[u] for u in desc)
    if w!=set(truew.values()):raise RuntimeError('weights')
    for v in range(1,d+1):
        a=truew[v]; ancestors=[b for b in w if b>a and a+b not in S]
        p=min(ancestors,default=0)
        expected=truew[par[v]] if par[v] else 0
        if p!=expected:raise RuntimeError('parent')
        child=[u for u in range(1,d+1) if par[u]==v]
        if a-sum(truew[u] for u in child)!=e[v]:raise RuntimeError('e')

def coeff(d,m,phase):
    q=m; v=0
    while q%3==0:q//=3;v+=1
    p=1
    if q>1:
        z=3%q
        while z!=1:z=z*3%q;p+=1
    count=Counter()
    for par in trees(d):
        I=ideals(par)
        for e in product(range(p),repeat=d):
            e0=(phase-sum(e))%p
            r=sum(pow(3,e0+sum(e[v-1] for v in J),q) for J in I)%q if q>1 else 0
            # CRT with r=0 mod 3^v
            r=next(a for a in range(r,m,q) if a%3**v==0)
            count[r]+=1
    return {r:Fraction(count[r],p**d*factorial(d)**2) for r in range(m)}

if __name__=='__main__':
    for d in range(1,6):
        n=0
        for par in trees(d):verify_forest(par);n+=1
        if n!=(d+1)**(d-1):raise RuntimeError('Cayley count')
        print('forest degree',d,'reconstructed',n,'leading coefficient',Fraction(n,factorial(d)**2))
    for d in (2,3):
        for m in (2,5,6):
            print('d,m,phase',d,m,0,'coefficients',coeff(d,m,0))

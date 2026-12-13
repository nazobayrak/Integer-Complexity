#!/usr/bin/env python3
"""Exact sparse inverse for the saturated forest family (not a general C solver).
Parents -1 or earlier index. Every leaf weight positive, other weights nonnegative.
No large 3**position constructed except independent small tests.
"""
from collections import Counter
from functools import lru_cache
from itertools import product
from heapq import heapify, heappop, heappush
from random import Random

@lru_cache(None)
def forests(r):
    return tuple(product(*(range(-1,i) for i in range(r))))

@lru_cache(None)
def ideals(par):
    return tuple(s for s in range(1<<len(par)) if all(not (s>>i&1) or p<0 or s>>p&1 for i,p in enumerate(par)))

@lru_cache(None)
def leaves(par):
    return tuple(i for i in range(len(par)) if i not in par)

def canonical(exps):
    c=Counter(exps); q=list(c); heapify(q); out=[]
    while q:
        e=heappop(q); n=c.pop(e,0)
        if n%3: out.append((e,n%3))
        if n//3:
            if e+1 not in c: heappush(q,e+1)
            c[e+1]+=n//3
    return tuple(out)

def tokens(par,j,a):
    return [j+sum(a[i] for i in range(len(a)) if s>>i&1) for s in ideals(par)]

def inverse_one(par,P):
    """Find a representation with j+sum(a)=max(P); P sorted distinct nonnegative unit positions."""
    r=len(par); M=len(ideals(par)); k=len(P); h=P[-1]
    if M<k or (M-k)%2: return None
    T=(M-k)//2
    # Every token is at distance <=T below a target root. Empty ideal gives j.
    D=sorted({p-d for p in P for d in range(T+1) if p>=d})
    leaf=set(leaves(par)); target=tuple((p,1) for p in P)
    def visit(j,t,a):
        i=len(a)
        if i==r:
            if j+sum(a)==h and canonical(tokens(par,j,a))==target: return j,tuple(a)
            return None
        parent=j if par[i]<0 else t[par[i]]
        for x in D:
            w=x-parent
            if w<int(i in leaf) or j+sum(a)+w>h: continue
            z=visit(j,t+[x],a+[w])
            if z is not None:return z
        return None
    # Smallest token j maps to first digit if the gaps exceed T, but not needed.
    for j in D:
        if j>P[0]: break
        z=visit(j,[],[])
        if z is not None: return z
    return None

def inverse(r,P):
    for par in forests(r):
        w=inverse_one(par,P)
        if w is not None:return par,*w
    return None

def check_small():
    # Independent brute force over j, all nonnegative weights with exact height,
    # then direct integer conversion to ternary; compare all unit patterns of height h.
    checks=positive=0
    for r in range(1,4):
      for h in range(1,8):
        expected=set()
        for par in forests(r):
          for a in product(range(h+1),repeat=r):
            j=h-sum(a)
            if j<0 or any(a[i]<1 for i in leaves(par)):continue
            N=sum(3**e for e in tokens(par,j,a)); ds=[]; p=0
            while N:
                N,d=divmod(N,3)
                if d==2:break
                if d:ds.append(p)
                p+=1
            else:
                if ds[-1]==h:expected.add(tuple(ds))
        for mask in range(1<<h):
            P=tuple(i for i in range(h) if mask>>i&1)+(h,)
            w=inverse(r,P)
            assert (w is not None)==(P in expected),(r,h,P,w)
            if w is not None:
                par,j,a=w;assert sum(3**p for p in P)==sum(3**e for e in tokens(par,j,a));positive+=1
            checks+=1
    print('small inverse decisions',checks,'positive',positive)

def check_forest_counts():
    for r in range(1,9):
        hist=Counter()
        for par in forests(r):
            M=len(ideals(par)); hist[M]+=1
            edges=sum(p>=0 for p in par)
            if edges:assert 4*M<=3*(1<<r)
            if edges>=2:assert 8*M<=5*(1<<r)
        print('r',r,'ordered forests',sum(hist.values()),'distinct ideal counts',sorted(hist))

def check_cube():
    rng=Random(20261213); totals=Counter(); examples={}
    # Affine slopes plus small offsets, with deliberately injected additive relations.
    for r in range(3,10):
      for _ in range(2500):
        slopes=[rng.randrange(1,40) for _ in range(r)]
        if rng.randrange(2)==0: slopes[-1]=slopes[0]+slopes[1]
        if rng.randrange(3)==0: slopes[-2]=slopes[-1]
        a=[1000*s+rng.randrange(4) for s in slopes]
        par=(-1,)*r; raw=tokens(par,0,a); C=canonical(raw); totals['samples']+=1
        if any(d!=1 for _,d in C):continue
        P=[p for p,_ in C];k=len(P);E=(1<<r)-k;T=E//2
        if P[-1]!=sum(a) or min((v-u for u,v in zip(P,P[1:])),default=0)<=2*T:continue
        totals['separated unit cubes']+=1
        assert E%4==0
        if E:
            assert E>=1<<( (r+2)//3 + 1),(r,k,a)
            totals['nontrivial separated collisions']+=1
            examples.setdefault((r,k),a)
        # Reconstruct actual token-to-root cluster using separation (unique root within T).
        groups=Counter(); assignment={}
        for x in raw:
            roots=[p for p in P if 0<=p-x<=T];assert len(roots)==1
            assignment[x]=roots[0];groups[roots[0]]+=1
        assert all(v%2 for v in groups.values())
        for x,p in assignment.items():
            q=assignment[sum(a)-x];assert groups[p]==groups[q] and p!=q
    print(dict(totals));print('collision examples',examples)

if __name__=='__main__':
    check_small();check_forest_counts();check_cube()
    H=10**9; a,b,c=17,71,H-88
    # star: j + {0,a,a+b,a+c,a+b+c}; no huge integer evaluation
    P=(0,a,a+b,a+c,H)
    w=inverse(3,P);assert w is not None
    print('billion-place 5-digit star',P,w)

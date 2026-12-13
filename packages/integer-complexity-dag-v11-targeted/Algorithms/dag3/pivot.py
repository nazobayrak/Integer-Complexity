"""Canonical factor partition DAG on divisors. Root direct edge is forbidden."""
from collections import Counter
from math import prod
from itertools import product
class Pivot:
    def __init__(self,n,fs):
        self.n=n;self.primes=tuple(sorted(set(fs)));assert prod(fs)==n
        powers=[tuple(p**i for i in range(e+1)) for p,e in sorted(Counter(fs).items())]
        coords={prod(t):t for t in product(*powers)}
        ds=sorted(coords);self.ds=ds;self.edges={}
        for d in ds[1:]:
            t=coords[d];j=next(i for i,v in enumerate(t) if v>1)
            boxes=[tuple(v for v in pp if v<=u and (i!=j or v>1)) for i,(pp,u) in enumerate(zip(powers,t))]
            self.edges[d]=tuple(f for f in sorted(prod(z) for z in product(*boxes)) if not (d==n and f==n))
    def solve(self,weight):
        D={1:0};parent={};INF=10**9
        for d,es in self.edges.items():
            D[d],parent[d]=min(((weight(f)+D[d//f],f) for f in es),default=(INF,0))
        path=[];d=self.n
        while d>1 and parent[d]:
            f=parent[d];path.append(f);d//=f
        return D[self.n],path

def full_distance(n,fs,weight):
    # Independent replay, all factor orders and all proper divisor choices.
    ds=sorted(prod(t) for t in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())))
    D={1:0};count=0
    for d in ds[1:]:
        vals=[]
        for f in ds[1:]:
            if f>d:break
            if d%f or (d==n and f==n):continue
            count+=1;vals.append(weight(f)+D[d//f])
        D[d]=min(vals,default=10**9)
    return D[n],count

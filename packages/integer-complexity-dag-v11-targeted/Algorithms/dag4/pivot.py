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

class IncrementalPivot(Pivot):
    """Indexed, monotone shortest-path repair. Exact even for decreased weights
    (those force a full reset). The verifier still uses full_distance."""
    def __init__(self,n,fs):
        super().__init__(n,fs)
        ix={d:i for i,d in enumerate(self.ds)}
        self.ie=[()]+[tuple((ix[f],ix[d//f]) for f in self.edges[d]) for d in self.ds[1:]]
        self.D=None;self.W=None;self.parent=None;self.last_checks=0;self.last_reused=0
    def solve(self,weight):
        ds=self.ds;N=len(ds);INF=10**9
        # The root's direct edge is omitted, so its weight is never queried.
        W=[0]+[weight(f) for f in ds[1:-1]]+[0]
        fresh=self.W is None or any(a<b for a,b in zip(W,self.W))
        if fresh:self.D=[0]+[INF]*(N-1);self.parent=[None]*N
        D,P=self.D,self.parent;checks=reused=0
        for i in range(1,N):
            old=P[i]
            if not fresh and old is not None and W[old[0]]+D[old[1]]==D[i]:
                reused+=1;continue
            if not self.ie[i]:D[i]=INF;P[i]=None;continue
            best=INF;arg=None
            for f,r in self.ie[i]:
                v=W[f]+D[r];checks+=1
                if v<best or (v==best and (arg is None or f<arg[0])):best=v;arg=(f,r)
            D[i]=best;P[i]=arg
        self.W=W;self.last_checks=checks;self.last_reused=reused
        path=[];i=N-1
        while i and P[i] is not None:
            f,i=P[i];path.append(ds[f])
        return D[-1],path

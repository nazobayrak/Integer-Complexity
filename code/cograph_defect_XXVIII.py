from random import Random
from collections import Counter
from math import log
rng=Random(1729)
# Returns graph adjacency masks, value, maximum clique, maximum induced triangle packing.
def generate(n):
    if n==1:return [0],1,1,[]
    k=rng.randrange(1,n); A,a,ca,ta=generate(k); B,b,cb,tb=generate(n-k)
    adj=A+[x<<k for x in B]
    if rng.randrange(2):
        for i in range(k):adj[i]|=((1<<n)-1)^((1<<k)-1)
        for i in range(k,n):adj[i]|=(1<<k)-1
        cl=ca+cb
        # A maximum clique is needed only to construct a triangle when both packs empty.
        pack=max((ta,[x<<k for x in tb]),key=len)
        if not pack and cl>=3:
            from itertools import combinations
            for u,v,w in combinations(range(n),3):
                if adj[u]>>v&1 and adj[u]>>w&1 and adj[v]>>w&1:pack=[(1<<u)|(1<<v)|(1<<w)];break
        return adj,a+b,cl,pack
    return adj,a*b,max(ca,cb),ta+[x<<k for x in tb]
def mis(adj):
    n=len(adj); allv=(1<<n)-1; out=[]
    for s in range(1<<n):
        covered=s; valid=True
        for i in range(n):
            if s>>i&1:
                if adj[i]&s:valid=False;break
                covered|=adj[i]
        if valid and covered==allv:out.append(s)
    return out
checks=0; graph_checks=0; poly_checks=0
for n in range(1,13):
    for _ in range(50):
        adj,v,cl,tri=generate(n); t=len(tri); full=(1<<n)-1
        assert v*v<=3**(2*t)*2**(n-3*t)
        assert sum(x.bit_count() for x in tri)==3*t
        assert all(not any(adj[i]&b for i in range(n) if a>>i&1) for j,a in enumerate(tri) for b in tri[j+1:])
        facets=mis(adj); assert len(facets)==v
        checks+=1
        B=full^sum(tri)
        exceptional=[s for s in tri if any(0<(adj[i]&s).bit_count()<3 for i in range(n) if B>>i&1)]
        assert len(exceptional)<=B.bit_count()
        B|=sum(exceptional)
        rem=[s for s in tri if s not in exceptional]; types=Counter()
        for s in rem:
            patterns={adj[i]&B for i in range(n) if s>>i&1}
            assert len(patterns)==1
            types[patterns.pop()]+=1
        assert B.bit_count()<=4*(n-3*t)
        coeff=Counter(); total=0
        I=B
        while True:
            if all(not (adj[i]&I) for i in range(n) if I>>i&1):
                active=tuple(sorted(S for S in types if not S&I))
                cover=I
                for i in range(n):
                    if I>>i&1:cover|=adj[i]&B
                for S in active:cover|=S
                if cover==B:
                    coeff[active]+=1
                    total+=3**sum(types[S] for S in active)
            if I==0:break
            I=(I-1)&B
        assert total==v
        poly_checks+=1
        # Link formula via direct facet count for selected independent sets.
        for s in facets[:min(len(facets),4)]:
            I=0
            for i in range(n):
                if s>>i&1 and rng.randrange(2):I|=1<<i
            blocked=I
            for i in range(n):
                if I>>i&1:blocked|=adj[i]
            vs=[i for i in range(n) if not blocked>>i&1]
            sub=[sum(((adj[i]>>j)&1)<<k for k,j in enumerate(vs)) for i in vs]
            assert sum(1 for f in facets if f&I==I)==len(mis(sub))
            graph_checks+=1
print('random cographs',checks,'triangle type polynomial checks',poly_checks,'link count checks',graph_checks)

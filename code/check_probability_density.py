from itertools import product
from collections import Counter
from math import comb
from random import Random

rng = Random(12122026)

def allocations(s,q):
    if q == 1:
        yield (s,)
    else:
        for j in range(s+1):
            for rest in allocations(s-j,q-1):
                yield (j,)+rest

def evaluate(e,parents,c,d):
    z=[d[i]+c[i]*3**e[i] for i in range(len(e))]
    p=[1]*len(e); out=1
    for i in reversed(range(len(e))):
        z[i]=d[i]+c[i]*3**e[i]*p[i]
        if parents[i]<0: out*=z[i]
        else: p[parents[i]]*=z[i]
    return out

counts=Counter()
for trial in range(60):
    q=rng.randint(2,5)
    parents=[-1]+[rng.randrange(-1,i) for i in range(1,q)]
    c=[rng.randint(1,6) for _ in range(q)]
    d=[rng.randint(1,6) for _ in range(q)]
    for M in (1,2,3):
        mod=3**M
        states=[]
        for T in product(range(M+1),repeat=q):
            if any(T[i]<T[p] for i,p in enumerate(parents) if p>=0): continue
            base=tuple(T[i]-(T[p] if p>=0 else 0) for i,p in enumerate(parents))
            states.append((T,sum(base),T.count(M),evaluate(base,parents,c,d)%mod))
        for S in range(8):
            fibers=Counter(); residues=Counter(); targets=Counter()
            for e in allocations(S,q):
                T=[]
                for i,p in enumerate(parents): T.append(min(M,e[i]+(T[p] if p>=0 else 0)))
                T=tuple(T); base=tuple(T[i]-(T[p] if p>=0 else 0) for i,p in enumerate(parents))
                val=evaluate(e,parents,c,d)
                assert val%mod==evaluate(base,parents,c,d)%mod
                counts['saturation']+=1
                fibers[T]+=1; residues[val%mod]+=1; targets[val]+=1
            predicted=Counter()
            for T,W,k,r in states:
                n=0 if S<W else (comb(S-W+k-1,k-1) if k else int(S==W))
                assert fibers[T]==n
                counts['fiber']+=1
                predicted[r]+=n
            assert predicted==residues
            counts['residue histograms']+=1
            for n in targets.values():
                assert n<=2*comb(S+q-2,q-2)
                counts['simplex target bounds']+=1
for _ in range(1000):
    degree=rng.randint(1,4); a=rng.randint(2,9)
    coef=[rng.randint(-30,30) for _ in range(degree)]+[rng.randint(1,30)]
    nu=(coef[-1]&-coef[-1]).bit_length()-1
    if a<=nu: continue
    m=(a-nu+degree-1)//degree
    roots={x%(2**m) for x in range(2**a) if sum(b*x**i for i,b in enumerate(coef))%(2**a)==0}
    assert len(roots)<=degree
    counts['polynomial congruence']+=1
print(dict(counts))

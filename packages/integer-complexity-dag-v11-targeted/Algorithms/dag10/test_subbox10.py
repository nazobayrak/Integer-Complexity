"""Check mixed-radix sub-box coverage against independent factor enumeration."""
import itertools,math,random
from collections import Counter
rng=random.Random(1010);rows=pairs=0
for _ in range(500):
    ps=[2,3,5,7,11][:rng.randint(1,5)];es=[rng.randint(1,3) for p in ps];rs=[e+1 for e in es]
    ds=[1];ss=[]
    for p,e in zip(ps,es):
        old=len(ds);ss.append(old)
        for j in range(1,e+1):ds.extend(ds[i]*p**j for i in range(old))
    for idx,n in enumerate(ds[1:],1):
        sub=[0];q=idx
        for r,s in zip(rs,ss):
            e=q%r;q//=r;sub=[i+j*s for j in range(e+1) for i in sub]
        assert q==0 and sub[-1]==idx
        got=Counter(tuple(sorted((ds[a],ds[idx-a]))) for a in sub[1:(len(sub)-1)//2+1])
        want=Counter((d,n//d) for d in ds if 1<d<=n//d and n%d==0)
        assert got==want,(n,got,want)
        rows+=1;pairs+=len(got)
print('PASS',rows,'subboxes',pairs,'unordered nontrivial factor pairs')

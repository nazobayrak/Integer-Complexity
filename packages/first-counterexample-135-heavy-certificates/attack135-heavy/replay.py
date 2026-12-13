"""Replay the heavy-atom bounds using only recorded certified factorizations.
No call to factor, SymPy primality, or a probabilistic oracle during replay.
"""
import json,math,sys
from functools import cache
from collections import Counter
import run_heavy
archive=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'heavy.json'))
proofs=archive['primes']; factorizations=archive['factorizations']
@cache
def prime(p):
    assert p>=2
    row=proofs[str(p)]
    if row.get('trial'):
        assert all(p%d for d in range(2,math.isqrt(p)+1));return True
    F=1;seen=set()
    for q,e,a in row['pocklington']:
        assert q<p and q not in seen and e>=1 and prime(q)
        seen.add(q);F*=q**e
        assert pow(a,p-1,p)==1
        assert math.gcd(pow(a,(p-1)//q,p)-1,p)==1
    assert (p-1)%F==0 and F*F>p
    return True
for p in proofs:assert prime(int(p))
for n,fs in factorizations.items():assert math.prod(fs)==int(n) and all(prime(f) for f in fs)
print('verified',len(proofs),'prime proofs and',len(factorizations),'factorizations',flush=True)
class Replay(run_heavy.HeavySolver):
    def certified_factors(self,n):
        if n in self.factor_cache:return self.factor_cache[n]
        fs=factorizations.get(str(n))
        assert fs is not None,('missing factorization',n)
        ds=[1]
        for p,e in Counter(fs).items():ds=[d*p**j for d in ds for j in range(e+1)]
        self.factor_cache[n]=sorted(d for d in ds if 1<d<=n//d)
        self.factorizations[str(n)]=fs
        return self.factor_cache[n]
s=Replay(235,128,'small-costs.bin');s.factorizations={};s.heavy_stats=[0,0]
for row in archive['results']:
    a,c,n,goal=(row[k] for k in ('a','c','n','goal'))
    assert a*n==2**135-1 and c+goal==269
    u=s.C[a-1]+1
    width=max([0]+[min(s.M[i],a//2) for i in range(1,(u-1)//2+1) if s.M[i]+s.M[u-1-i]>=a])
    assert min([u]+[s.C[i]+s.C[a-i] for i in range(1,width+1)])==c
    assert s.add(n,goal-1) is False
    print('verified bound',a,c,goal,flush=True)
assert set(s.factorizations)==set(factorizations)
print('all three complexity bounds reproduced; decision counts',s.counts,'heavy branch counts',s.heavy_stats)

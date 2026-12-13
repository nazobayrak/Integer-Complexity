"""Factor transport across dyadic/ternary shifts of known factored ancestors.
No factoring oracle needed. Exact division and complete source factor list
are the certificate; primality of source factors must be independently verified.
"""
from collections import Counter
from math import prod
from functools import cache

def strip(n):
    a=(n&-n).bit_length()-1;n>>=a;b=0
    while n%3==0:n//=3;b+=1
    return n,a,b

class Transport:
    def __init__(self):self.ancestors={};self.cache={};self.hits=0;self.ancestor_tests=0
    def add(self,fs):
        core,a,b=strip(prod(fs));row=tuple(sorted(p for p in fs if p not in (2,3)))
        assert prod(row)==core
        self.ancestors[core]=row;self.cache[core]=row
    def get(self,n):
        core,a,b=strip(n);row=self.cache.get(core)
        if row is None:
            for A,fs in self.ancestors.items():
                self.ancestor_tests+=1
                if A%core:continue
                r=core;out=[]
                for p in fs:
                    if r%p==0:r//=p;out.append(p)
                if r==1:row=tuple(out);self.cache[core]=row;break
        if row is None:return None
        ans=(2,)*a+(3,)*b+row
        assert prod(ans)==n
        self.hits+=1;return ans

if __name__=='__main__':
    import json,time
    from pathlib import Path
    from itertools import product
    from collections import Counter
    from heavy7 import ROOT,divisors
    fac=next(r[2] for r in map(json.loads,(ROOT/'dag3'/'combined-factors135.jsonl').read_text().splitlines()) if r[:2]==[135,1]);fs=[p for p,e,ok in fac for _ in range(e)]
    t=Transport();t.add(fs)
    data=json.loads(Path('case-139-9.json').read_text());targets=[n for n,_ in data['factors']]
    for n,expected in data['factors']:
        got=t.get(n);assert got==tuple(sorted(expected));print('TRANSPORT',n,'core',strip(n)[0],'factors',got,flush=True)
    # Stress all smooth shifts of divisors of B135. This is an intentionally
    # structured workload, not a general factorization speed benchmark.
    ds=divisors(fs);queries=[d*(2**a)*(3**b) for d in ds for a in range(8) for b in range(4)]
    start=time.monotonic()
    for n in queries:
        z=t.get(n);assert z and prod(z)==n or n==1 and z==()
    print('queries',len(queries),'unique cores',len(t.cache),'ancestor tests',t.ancestor_tests,'seconds',time.monotonic()-start,flush=True)

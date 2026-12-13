"""Independent exact factorization and inexpensive product-root screens.
No third-party libraries needed for replay. Generation of witness data was separate.
"""
import json, math, sys
from pathlib import Path
Q=(2**141-1)//7
DATA=Path(__file__).with_name('k141-factor-certificate.json')
D=json.loads(DATA.read_text())
checked=set()
def prime(p):
    if p in checked:return
    assert p>=2
    if p<=1000:
        assert all(p%d for d in range(2,math.isqrt(p)+1))
    else:
        row=D['witnesses'][str(p)]; fac={int(q):e for q,e in row['factors'].items()};a=row['witness']
        assert all(e>=1 for e in fac.values()) and math.prod(q**e for q,e in fac.items())==p-1
        for q in fac:prime(q)
        assert 1<a<p and pow(a,p-1,p)==1
        assert all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in fac)
    checked.add(p)

def M(t):
    if t<=0:return 0
    if t<=4:return t
    q,r=divmod(t,3)
    return 3**q if r==0 else (4*3**(q-1) if r==1 else 2*3**q)
E=[M(i) for i in range(283)]
from bisect import bisect_left
def growth(n):return bisect_left(E,n)
# Exact small costs, independently by all last operations (all sums, proper divisors).
N=5000
C=[0]*(N+1);C[1]=1
for n in range(2,N+1):
    C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,math.isqrt(n)+1):
        if n%a==0:C[n]=min(C[n],C[a]+C[n//a])

def residue_envelope(m):
    R=[[0]*m for _ in E];R[1][1%m]=1
    for t in range(2,len(E)):
        row=R[t];row[:]=R[t-1]
        for i in range(1,t//2+1):
            j=t-i
            for r,a in enumerate(R[i]):
                if not a:continue
                for s,b in enumerate(R[j]):
                    if not b:continue
                    u=(r+s)%m;v=(r*s)%m
                    row[u]=max(row[u],a+b);row[v]=max(row[v],a*b)
    return list(zip(*R))

from itertools import product
for k,t in [(1,273),(2,272)]:
    n=Q-k;fac={int(p):e for p,e in D['targets'][str(k)].items()}
    assert math.prod(p**e for p,e in fac.items())==n
    for p in fac:prime(p)
    div=[math.prod(p**e for p,e in zip(fac,exps)) for exps in product(*(range(e+1) for e in fac.values()))]
    pairs=sorted((d,n//d) for d in div if 1<d<=math.isqrt(n))
    L=lambda x:C[x] if x<=N else growth(x)
    survivors=[(a,b) for a,b in pairs if L(a)+L(b)<=t]
    print(f'Q-{k}: exact factorization {fac}; {len(pairs)} proper unordered pairs; growth+small DP survivors {len(survivors)}',flush=True)
    D.setdefault('screen',{})[str(k)]={'pairs':len(pairs),'growth_small_survivors':len(survivors)}
    if '--modular' in sys.argv:
        if k==1: envelopes={m:residue_envelope(m) for m in (2,3,4,5,7,9,11,13)}
        def L2(x):return max(L(x),*(bisect_left(R[x%m],x) for m,R in envelopes.items()))
        survivors=[(a,b) for a,b in survivors if L2(a)+L2(b)<=t]
        print('modular survivors',len(survivors),'min pair LB',min(L2(a)+L2(b) for a,b in pairs),flush=True)
    for a,b in survivors[:8]:print('  ',a,b,L(a)+L(b))
print('Certified primes including recursive dependencies:',len(checked))

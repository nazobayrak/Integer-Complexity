# S47 partial certificate. No residue-table exclusions claimed.
# Base: 97387ed89e3f0c286127c53a9a9c424e2dbd52f3
from math import isqrt,prod
from itertools import product
import json
N=5530938789318110898198342825557629341760
F={2:6,5:1,13:1,23:1,67:1,89:1,397:1,683:1,2113:1,20857:1,4327489:1,312709:1,599479:1}
assert prod(p**e for p,e in F.items())==N
assert all(all(p%d for d in range(2,isqrt(p)+1)) for p in F)
def E(k):
    if k==1:return 1
    q,r=divmod(k,3)
    return 3**q if r==0 else 4*3**(q-1) if r==1 else 2*3**q
def L(n):return next(k for k in range(1,261) if E(k)>=n)
D=sorted(prod(p**a for p,a in zip(F,es)) for es in product(*(range(e+1) for e in F.values())))
assert len(D)==len(set(D))==28672
P=[(a,N//a) for a in D if 1<a<=isqrt(N)]
assert len(P)==14335
C=[0,1]
for n in range(2,1001):
    C.append(min([C[a]+C[n-a] for a in range(1,n//2+1)]+[C[a]+C[n//a] for a in range(2,isqrt(n)+1) if n%a==0]))
rows=[]
for a,b in P:
    l=C[a] if a<=1000 else L(a)
    r=L(b)
    if l+r<=260:
        rows.append(dict(id=str(a),a=str(a),b=str(b),k_min=l,k_max=260-r,complement_max=260-l,above255=260-l>255))
assert len(rows)==14335
assert sum(x['k_max']-x['k_min']+1 for x in rows)==141795
assert [x['id'] for x in rows if x['above255']]==['2','4']
print(json.dumps(rows,indent=2))
# Run python replay.py > frontier.json.
# Exact conservative frontier after growth and small-child DP only.
# Pinned README fetched; replay-F.js at the stated directory returned 404.
# No higher-horizon row extrapolation, no additive-root or exponent claim.

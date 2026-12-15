# S61 Dec15 — d=2234 +1 head closed independently

Scope: only the d=2234, +1 head in be9b53b23c71c80de5c9d8d6455e1ca958094bab/dyadic-certificates/IC-141-factor21-minus1-additive-heads. Not the factor12131 branch. No parent/exponent closure.

N=263378037586576709438016325026553778178; H=N/2234-1=117895271972505241467330494640355316. Exact exhaustive DP through 2234 gives C(2234)=24, hence trial 249-24-1=224. Let P=29473817993126310366832623660088829, U=2P, Z=U-1=58947635986252620733665247320177657. Complete factors: H=4P, U=2P, Z=3*7*13*47*4594157586022338144623587196647.

Independently regenerated all ten tables through 258 using a local transcription of the exact sorted mode-2 recurrence at da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp. All ten SHA256 digests matched the pinned ladder tables.sha256 exactly. The following independent census ran locally, with complete recursive Lucas checks and all operand allocations. No imported lower bounds used.

|target|trial|cap|additive (a, complement budget)|product (d, allocations to d)|
|---|---:|---:|---|---|
|H|224|3|[]|[(2,[2])]|
|U|222|3|[(1,221)]|[]|
|P|220|3|[]|[]|
|Z|221|2|[]|[]|

Thus C(Z)>=222, then C(U)>=223, then C(H)>=225. This closes exactly the assigned head. The P row is an independent control, not needed for the propagation. The full ladder and factor21 remain outside scope.

## Replay
Generate tables with pinned builder in mode 2 through 258 and verify SHA256 against the pinned ladder file. Run this standalone Python verifier in the table directory. The transcription below consolidates the executed local checks; it has not itself been rerun after transcription.

```python
from math import gcd,prod,isqrt
from itertools import product
from pathlib import Path
H=117895271972505241467330494640355316
P=29473817993126310366832623660088829
Q=4594157586022338144623587196647
U=2*P; Z=U-1
assert H==4*P and Z==3*7*13*47*Q
N=263378037586576709438016325026553778178
assert N==2234*(H+1)
cert={
1759:([2,3,293],6),1619:([2,809],2),23087:([2,7,17,97],5),
4617401:([2,2,2,5,5,23087],3),92348021:([2,2,5,4617401],7),
1654691840279:([2,17,17,31,92348021],7),
29784453125023:([2,3,3,1654691840279],5),
780023374961852345713:([2,2,2,2,3,337,1619,29784453125023],5),
56161682997253368891337:([2,2,2,3,3,780023374961852345713],13),
4189001988789981575729480338273:([2,2,2,2,2,3,3,3,131,659,56161682997253368891337],7),
P:([2,2,1759,4189001988789981575729480338273],2),
3324283:([2,3,13,17,23,109],2),29867:([2,109,137],2),
761927:([2,11,59,587],5),227564737091:([2,5,29867,761927],2),
455129474183:([2,227564737091],5),232985329129019531:([2,5,7,71,103,455129474183],2),
Q:([2,3,3,7,179,263,3324283,232985329129019531],5)}
def prime(p):
 if p<1000:return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
 f,a=cert[p]
 return prod(f)==p-1 and all(prime(q) for q in f) and pow(a,p-1,p)==1 and all(gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(f))
assert all(prime(p) for p in cert)
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,259)]
C=[0,1]
for x in range(2,2235):
 C.append(min([C[i]+C[x-i] for i in range(1,x//2+1)]+[C[i]+C[x//i] for i in range(2,isqrt(x)+1) if x%i==0]))
assert C[2234]==24
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in [64,81,125,128,169,243,256,343,625,729]}
assert all(len(t)==259 and all(len(r)==m for r in t) for m,t in D.items())
def ok(x,b):
 return b>=1 and (C[x]<=b if x<len(C) else E[b]>=x and all(x<=t[b][x%m] for m,t in D.items()))
def scan(x,b,fs):
 assert prod(fs)==x and all(prime(p) for p in fs)
 cap=max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=x),default=0)
 A=[(a,b-C[a]) for a in range(1,cap+1) if ok(x-a,b-C[a])]
 R=[]
 for d in sorted(set(prod(z) for z in product(*[(1,p) for p in fs]))):
  if 1<d<=isqrt(x):
   alloc=[i for i in range(1,b) if ok(d,i) and ok(x//d,b-i)]
   if alloc:R.append((d,alloc))
 return cap,A,R
assert scan(H,224,[2,2,P])==(3,[],[(2,[2])])
assert scan(U,222,[2,P])==(3,[(1,221)],[])
assert scan(P,220,[P])==(3,[],[])
assert scan(Z,221,[3,7,13,47,Q])==(2,[],[])
print('d=2234 +1 head closed')
```

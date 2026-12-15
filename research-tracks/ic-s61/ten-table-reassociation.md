# S61 ten-table root census and reassociation

Target T=455934283185072203297200793467779188 at trial 229; U=T/2=227967141592536101648600396733889594; V=T/4=113983570796268050824300198366944797.
Factorization T=2^2*2419873*2312096153*20372474980721988613. Rechecked all 22 odd Lucas witnesses from the preceding S61 packet by recursive factorization of p-1, product equality, modular power and gcd tests. No imported descendant exclusions used.

## Matched table replay
Regenerated all ten tables through 258 with the exact sorted/pruned recurrence of da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp. All ten SHA256 values matched e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier/tables.sha256:
```
1b237d586e5d686e426c35cfe93d09fb4dd255c94b3b6d91bf818015288d7b8f  m64
b59e13463eb429b1eb1f4b6ad02a2c44f17d50d366c6dae2fc986fcfd0ae5fa6  m81
7c43c2492858533adab3970ebba7a1bf49fca7f2c52b290002227bb66621e7e0  m125
6dad90380124e5c3c3247f33496ff1ab1d4fdf0bc9f99422eddc63bc488e102c  m128
646ca8eb0fbaca1a9eec8b6492defb6c8edf32aa38f097dff9c951a5f7d78908  m169
aea773a8a490079bed3fa4649648570322963ab7ca5ed4c9b2e86e48ffe1e824  m243
6c8237291b3d61ab198b7d3c57cb4b1e0886182160cc8f3d334db781a6189df4  m256
ac9433e8a93f488f301d0bebce3cfcbf44dd332d00078d09c04b2a2a6ce01f67  m343
ba06d2efecf76357de79347b5a9f313adafdabc311e908b57d35482c64a31018  m625
423229bf3b428ed442c8fd7dc84dce4ea94548c07f3b164087ec566ace10a42e  m729
```
Small moduli 7,8,9,13,16,27,32 also regenerated through 258; all seven U maxima at 227 exactly matched prior S61. Strongest small maximum 569606941580684311054921269722647552 (27); strongest ten-table maximum 377018483468117870815431830003059900 (729), still above U.

## Complete screen census
Additive entries (a,b-C(a)); product entries (d, all surviving allocations to d), remaining budget b-i. Exact additive cap 4 in all six scans.
Small:
T229 A=[(1,228),(2,227)] P=[(2,[2,3,4]),(4,[4,5,6]),(2419873,[43]),(4839746,[45]),(9679492,[46]),(2312096153,[62]),(4624192306,[63]),(9248384612,[65]),(5594979054048569,[101]),(11189958108097138,[103]),(22379916216194276,[105])]
U227 A=[(1,226),(2,225)] P=[(2,[2,3,4]),(2419873,[43]),(4624192306,[63]),(5594979054048569,[101]),(11189958108097138,[103])]
V225 A=[(1,224),(2,223)] P=[(5594979054048569,[101])]
Ten:
T229 A=[(1,228),(2,227)] P=[(2,[2,3]),(4,[4])]
U227 A=[(1,226)] P=[(2,[2])]
V225 A=[(1,224)] P=[]

## Reassociation
Every nonempty proper union of maximal multiplication atoms must be an allowed top product ID after taking the smaller side. Given only IDs 2 and 4 at T and complete factorization, the only possible multi-atom multisets are (2,U), (4,V), (2,2,V). Proof: every atom or its complement must be 2 or 4; the unique atom containing any odd prime must contain all three odd primes, since otherwise a grouping splits the odd primes and neither side can be 2 or 4. Remaining atoms partition the two copies of 2. In optimal positive formulas no value-one factor survives. A(2)=2 and A(4)=4 by exact small costs and additive witnesses. Thus the factor-two lane is not just A(U)<=227: it also permits A(V)<=225 via (2,2,V), while the direct factor-four lane is covered by the same V obligation. Together with direct sums at T the exact equivalent residual test is existence of one of C(T-1)<=228, C(T-2)<=227, C(U-1)<=226, C(V-1)<=224. Necessity uses the complete screened roots and sufficiency uses explicit 1+, 2+, and products with exact small witnesses. No exclusion of these four, no T/W/Y/141 closure. 

## Reproduction
Fetch pinned builder above and run mode 2 through 258 for all 17 moduli; check the ten hashes. Verify the Lucas packet first (its certificate rows were rechecked in this pass). The scan below is the local executed algorithm, with expected results documented above.
```python
import math,itertools
T=455934283185072203297200793467779188
F=[2,2,2419873,2312096153,20372474980721988613]
assert math.prod(F)==T
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,259)]
C=[0,1]
for n in range(2,1001):
 C.append(min([C[i]+C[n-i] for i in range(1,n//2+1)]+[C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0]))
for mods in [(7,8,9,13,16,27,32),(64,81,125,128,169,243,256,343,625,729)]:
 D={m:[list(map(int,l.split())) for l in open('m'+str(m))] for m in mods}
 assert all(len(D[m])==259 and all(len(row)==m for row in D[m]) for m in mods)
 def ok(n,b):return b>=1 and (C[n]<=b if n<=1000 else E[b]>=n and all(n<=D[m][b][n%m] for m in mods))
 def scan(n,b,fs):
  cap=min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0));assert cap<=1000
  A=[(a,b-C[a]) for a in range(1,cap+1) if ok(n-a,b-C[a])]
  ds=sorted({math.prod(z) for z in itertools.product(*[(1,p) for p in fs])});P=[]
  for d in ds:
   if 1<d<=math.isqrt(n):
    alloc=[i for i in range(1,b) if ok(d,i) and ok(n//d,b-i)]
    if alloc:P.append((d,alloc))
  print(n,b,'cap',cap,'A',A,'P',P)
 print(mods);print('U maxima',[(m,D[m][227][(T//2)%m]) for m in mods]);scan(T,229,F);scan(T//2,227,F[1:]);scan(T//4,225,F[2:])
```
No inherited W boundary replay in this pass; this packet is independent at T. The initial table run timed out during m729; the separate rerun completed and matched its hash. No timings claimed.

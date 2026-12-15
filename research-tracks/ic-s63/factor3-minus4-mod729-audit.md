# Factor-3 minus-four residual: S63 no-gain control
Target X=1843646263106036966066114275185876447249, trial 252, matched to (4,252) in factor-3 merged row at 72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation/additive-results.jsonl. No other residual or parent product branch studied.

Regenerated mod729 at horizon 258 using a local equivalent implementation of the pinned mode-2 recurrence (da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp). Exact SHA256 423229bf3b428ed442c8fd7dc84dce4ea94548c07f3b164087ec566ace10a42e matches e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier/tables.sha256. The pinned consolidation gives the parent slot, not this residual's own census; the latter is newly computed here. Exact small costs through 1000; L(n)=first mod729 budget for larger n. E(b)=max table row. Root L(X)=250; X lies outside the 75% shell at all costs 250..252 (already at 250, 4X<3E(250)). S63 price combines by max only.

Additive cap 4 by E(i)+E(252-i), smaller cost i<=126. Exact small costs 1,2,3,4. Rows (a, complementary budget, v2, mod729 maximum at budget, L, S63):
1,251,4,2645960526553106034670625367892046686175,251,248
2,250,0,1920501004406974740260548926028618109440,250,247
3,249,1,1319330662550272871080594579990310175606,250,247
4,248,0,884014398143413203920607402606078435020,251,247
Only 1,2 survive baseline; neither changes. Both large surviving operands are outside shell at every permitted actual cost.

Complete factorization X=3*11*13*4297543736843909011809124184582462581. Recursive Lucas certificates below. Unordered proper factor IDs are 3,11,13,33,39,143,429. Product rows (a,L(a),L(X/a),S63(a),S63(X/a), full-budget admissible left allocations):
3,3,247,3,244,3..5
11,8,244,7,241,8
13,8,243,8,240,8..9
33,11,241,10,238,11
39,11,240,11,237,11..12
143,16,237,14,234,empty
429,19,234,17,231,empty
All odd; price <= existing bounds. Every large cofactor is outside shell even at its minimum allowed cost, hence at every allowed actual cost. All small operands are already exact DP controlled. Thus 2 additive IDs and 5 product IDs (9 full-budget product allocations) survive unchanged. This is a mod729-only control, not a claim that other residue tables cannot prune. No new root exclusion. At-most-budget shell applicability checked at actual-cost intervals, not simply at maximum cap.

## Replay
Generate m729 at horizon 258 using pinned builder mode 2. Python:
```python
import hashlib,math,itertools
X=1843646263106036966066114275185876447249
B=252
raw=open('m729','rb').read()
assert hashlib.sha256(raw).hexdigest()=='423229bf3b428ed442c8fd7dc84dce4ea94548c07f3b164087ec566ace10a42e'
D=[list(map(int,l.split())) for l in raw.splitlines()]
E=list(map(max,D))
C=[0,1]
for n in range(2,1001):
 C.append(min([C[i]+C[n-i] for i in range(1,n//2+1)]+[C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0]))
def L(n):
 return C[n] if n<=1000 else next(i for i,r in enumerate(D) if r[n%729]>=n)
def S(n):
 if n==1:return 1
 k=(n&-n).bit_length()-1
 u,w=(9**k,8**k) if k<=9 else (3*(2**k-1)**3,2**(3*k))
 return next(i for i in range(1,259) if 3**i*w>=n**3*u)
cert={
2700517:(2,[(2,2),(3,1),(7,1),(13,1),(2473,1)]),
10802069:(2,[(2,2),(2700517,1)]),
36939662526197:(2,[(2,2),(854921,1),(10802069,1)]),
9729479:(7,[(2,1),(11,1),(467,1),(947,1)]),
3570888599728927033:(11,[(2,3),(3,1),(16987,1),(900241,1),(9729479,1)]),
4297543736843909011809124184582462581:(6,[(2,2),(3,2),(5,1),(181,1),(36939662526197,1),(3570888599728927033,1)])}
def prime(p):
 assert p>1
 if p<1000000:
  assert all(p%i for i in range(2,math.isqrt(p)+1));return
 a,f=cert[p]
 assert math.prod(q**e for q,e in f)==p-1
 for q,e in f:
  prime(q);assert math.gcd(pow(a,(p-1)//q,p)-1,p)==1
 assert pow(a,p-1,p)==1
F=[3,11,13,4297543736843909011809124184582462581]
for p in F:prime(p)
assert math.prod(F)==X
assert L(X)==250 and 4*X<=3*E[250]
cap=max(E[i] for i in range(1,B//2+1) if E[i]+E[B-i]>=X)
assert cap==4
A=[]
for a in range(1,cap+1):
 y=X-a;t=B-C[a];l=L(y);s=S(y)
 assert s<=l
 if l<=t:
  assert 4*y<=3*E[l]
  A.append(a)
P=[];alloc=0
for mask in range(1,2**len(F)-1):
 a=math.prod(p for i,p in enumerate(F) if mask>>i&1)
 if a*a>X:continue
 y=X//a;l,r=L(a),L(y)
 assert S(a)<=l and S(y)<=r
 if l+r<=B:
  assert 4*y<=3*E[r] and a<=1000
  P.append(a);alloc+=B-l-r+1
assert A==[1,2] and sorted(P)==[3,11,13,33,39] and alloc==9
print(A,sorted(P),alloc)
```
Constituent exact calculations and Lucas witness checks executed locally; combined replay script not separately run as one file. Shell theorem and nonlinear price used from S63 pinned proofs. No claim of a new dyadic endpoint, no changes outside S63.

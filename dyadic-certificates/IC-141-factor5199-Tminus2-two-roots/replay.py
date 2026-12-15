import json,sys,math,itertools,hashlib
from pathlib import Path
from functools import cache
from bisect import bisect_left
N=1063846660765168474360135184758151439
B=231
E=[0,1]+[3**(k//3) if k%3==0 else 4*3**(k//3-1) if k%3==1 else 2*3**(k//3) for k in range(2,B+1)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,B+1))
C=[0,1]
for n in range(2,1001):C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
M=(729,225)
tables={}
for m in M:
 p=Path(f'm{m}')
 if not p.exists():continue
 t=[list(map(int,l.split())) for l in p.read_text().splitlines()]
 if len(t)!=B+1:continue
 assert all(len(v)==m and max(v)==E[b] and all(x==0 or x%m==i for i,x in enumerate(v)) for b,v in enumerate(t))
 assert all(all(x<=y for x,y in zip(a,b)) for a,b in zip(t,t[1:]))
 tables[m]=list(zip(*t))
assert tuple(tables)==M
cert=json.loads(Path('seed.json').read_text())
fact={N:[3,3,17,251,431,82777938833,776465214160323931]}
@cache
def prime(p):
 assert p>1
 if p<1000000:
  assert all(p%i for i in range(2,math.isqrt(p)+1)),p
  return True
 t=cert[str(p)];a=int(t['witness']);qs=list(map(int,t['factors']));v=p-1
 assert pow(a,p-1,p)==1 and 1<a<p and len(qs)==len(set(qs))
 for q in qs:
  assert q<p and prime(q) and v%q==0 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1
  while v%q==0:v//=q
 assert v==1
 return True
@cache
def res(n):
 if n<=1000:return C[n]
 return max([bisect_left(E,n)]+[bisect_left(v[n%m],n) for m,v in tables.items()])
known={};proof=[]
def lower(n):return max(known.get(n,0),res(n))
def splits(n,b):
 cap=min(n//2,max([0]+[E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n]))
 assert cap<=1000,(str(n),b,cap)
 A=[(a,b-C[a]) for a in range(1,cap+1) if C[a]+lower(n-a)<=b]
 f=fact[n];assert math.prod(f)==n and all(prime(p) for p in set(f))
 pp=sorted(set(f));ds=sorted(math.prod(p**i for p,i in zip(pp,js)) for js in itertools.product(*(range(f.count(p)+1) for p in pp)))
 P=[(a,b-lower(a),b-lower(n//a)) for a in ds if 1<a<=math.isqrt(n) and lower(a)+lower(n//a)<=b]
 return A,P
def rule(n,b):
 assert lower(n)<=b and n>1000 and splits(n,b)==([],[]),(n,b)
 known[n]=b+1;proof.append([str(n),b])
def derive_parts(n):
 for a,_,_ in splits(n,B)[1] if n==N else []:
  for v in [a,n//a]:
   t=v;z=[]
   for p in fact[n]:
    if t%p==0:z.append(p);t//=p
   assert t==1
   fact[v]=z
def install_factorization(n):
 remain=n;f=[]
 for p in fact[N]:
  if remain%p==0:f.append(p);remain//=p
 assert remain==1 and f
 fact[n]=f
 return f
baseline=splits(N,231)
assert [x[0] for x in baseline[1]]==[3,9,17,51,153,38403]
assert res(12801)==29 and res(N//12801)==203
for a,b in [(38403,200),(153,216),(51,219),(17,222)]:
 z=N//a;assert z*a==N;install_factorization(z);rule(z,b)
# Reuse the independently replayed predecessor bound for N-1 = T-3.
known[N-1]=231
after=splits(N,231)
assert after==([],[ (3,228,4),(9,225,7)])
for a in (3,9):install_factorization(N//a)
known[N//3-1]=228  # N-1 = 3*(N/3-1), C(3)=3.
out=dict(hashes={str(m):hashlib.sha256(Path(f'm{m}').read_bytes()).hexdigest() for m in M},baseline=baseline,proofRows=proof,final=after,children={str(a):splits(N//a,231-C[a]) for a in (3,9)})
print(json.dumps(out,separators=(',',':')))

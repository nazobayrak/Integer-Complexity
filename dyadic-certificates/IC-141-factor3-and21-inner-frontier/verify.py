import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
target=5530938789318110898198342825557629341761-2
factor=int(sys.argv[2])
assert target%factor==0
target//=factor
mods=tuple(map(int,sys.argv[1].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,260)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,260))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=1000; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
known={}; proof=[]; F={}; cert={int(k):[[int(q) for q in v[0]],int(v[1])] for k,v in json.loads("{\"1433\":[[\"2\",\"2\",\"2\",\"179\"],\"3\"],\"1511\":[[\"2\",\"5\",\"151\"],\"11\"],\"1733\":[[\"2\",\"2\",\"433\"],\"2\"],\"3023\":[[\"2\",\"1511\"],\"5\"],\"4519\":[[\"2\",\"3\",\"3\",\"251\"],\"3\"],\"7549\":[[\"2\",\"2\",\"3\",\"17\",\"37\"],\"2\"],\"18077\":[[\"2\",\"2\",\"4519\"],\"2\"],\"27697\":[[\"2\",\"2\",\"2\",\"2\",\"3\",\"577\"],\"5\"],\"329591\":[[\"2\",\"5\",\"23\",\"1433\"],\"13\"],\"3145399\":[[\"2\",\"3\",\"29\",\"18077\"],\"3\"],\"264213517\":[[\"2\",\"2\",\"3\",\"7\",\"3145399\"],\"6\"],\"4664509977443441\":[[\"2\",\"2\",\"2\",\"2\",\"5\",\"73\",\"3023\",\"264213517\"],\"3\"],\"165389807681234219\":[[\"2\",\"7549\",\"10954418312441\"],\"2\"],\"10954418312441\":[[\"2\",\"2\",\"2\",\"5\",\"273860457811\"],\"3\"],\"273860457811\":[[\"2\",\"3\",\"5\",\"27697\",\"329591\"],\"2\"]}").items()}
parent_primes=[3,7,197,1733,4664509977443441,165389807681234219]
assert math.prod(parent_primes)==target*factor
F[target]=[p for p in parent_primes if target%p==0]
def islow(n,b,ms=mods):
 if n<=S:return C[n]<=b
 if b<1 or E[b]<n or known.get(n,0)>b:return False
 if b>=B:return True
 return all(n<=D[m][b][n%m] for m in ms)
def fullalloc(a,y,b,ms=mods):
 return [i for i in range(1,b) if islow(a,i,ms) and islow(y,b-i,ms)]
def capped(n,b):
 return min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
def addroots(n,b):
 cap=capped(n,b)
 if cap>S:return None
 return [(a,b-C[a]) for a in range(1,cap+1) if islow(n-a,b-C[a])]

@functools.cache
def prime(p):
 if p<=1000:return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
 if p not in cert:return False
 pp,a=cert[p]
 return math.prod(pp)==p-1 and all(prime(q) for q in pp) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(pp))
def products(n,b):
 from collections import Counter
 pp=F[n]
 assert math.prod(pp)==n and all(prime(p) for p in pp)
 ds=sorted(math.prod(z) for z in itertools.product(*([p**i for i in range(e+1)] for p,e in Counter(pp).items())))
 return [(a,min(alloc)) for a in ds if 1<a<=math.isqrt(n) and (alloc:=fullalloc(a,n//a,b))]
def row(n,b):
 A=addroots(n,b);assert A is not None
 return A,products(n,b)
for n,(bound,source) in json.loads(Path('imports'+str(factor)+'.json').read_text()).items():
 known[int(n)]=bound
pack=json.loads(Path('clean'+str(factor)+'.json').read_text())
cert.update({int(k):v for k,v in pack['cert'].items()})
F.update({int(k):v for k,v in pack['factor'].items()})
alloc=fullalloc(factor,target,259);cap=259-min(alloc)
assert cap==pack['cap'] and alloc==pack['alloc']
baseline=row(target,cap)
if factor==3 and 729 in mods:
 for a,b in ((8,250),(9,250),(10,249)):
  n=target-a
  assert b==cap-C[a] and n>D[729][b][n%729]
  assert islow(n,b,tuple(m for m in mods if m not in (512,729)))
assert json.loads(json.dumps(baseline))==pack['baseline']
for n,b in pack['proof']:
 assert row(n,b)==([],[]),(n,b)
 known[n]=max(known.get(n,0),b+1)
final=row(target,cap)
assert json.loads(json.dumps(final))==pack['final']
print(json.dumps(dict(alloc=alloc,cap=cap,baseline=baseline,final=final,rows=len(pack['proof'])),separators=(',',':')))

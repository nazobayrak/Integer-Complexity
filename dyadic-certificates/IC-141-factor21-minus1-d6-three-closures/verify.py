import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
cap=249
W=263378037586576709438016325026553778179
target=W-1
mods=tuple(map(int,sys.argv[2].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,260)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,260))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=1000; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
known={}; proof=[]; F={}; cert={int(k):[[int(q) for q in v[0]],int(v[1])] for k,v in json.loads("{\"1433\":[[\"2\",\"2\",\"2\",\"179\"],\"3\"],\"1511\":[[\"2\",\"5\",\"151\"],\"11\"],\"1733\":[[\"2\",\"2\",\"433\"],\"2\"],\"3023\":[[\"2\",\"1511\"],\"5\"],\"4519\":[[\"2\",\"3\",\"3\",\"251\"],\"3\"],\"7549\":[[\"2\",\"2\",\"3\",\"17\",\"37\"],\"2\"],\"18077\":[[\"2\",\"2\",\"4519\"],\"2\"],\"27697\":[[\"2\",\"2\",\"2\",\"2\",\"3\",\"577\"],\"5\"],\"329591\":[[\"2\",\"5\",\"23\",\"1433\"],\"13\"],\"3145399\":[[\"2\",\"3\",\"29\",\"18077\"],\"3\"],\"264213517\":[[\"2\",\"2\",\"3\",\"7\",\"3145399\"],\"6\"],\"4664509977443441\":[[\"2\",\"2\",\"2\",\"2\",\"5\",\"73\",\"3023\",\"264213517\"],\"3\"],\"165389807681234219\":[[\"2\",\"7549\",\"10954418312441\"],\"2\"],\"10954418312441\":[[\"2\",\"2\",\"2\",\"5\",\"273860457811\"],\"3\"],\"273860457811\":[[\"2\",\"3\",\"5\",\"27697\",\"329591\"],\"2\"]}").items()}
parent_primes=[3,7,197,1733,4664509977443441,165389807681234219]
def islow(n,b,ms=mods):
 if n<=S:return C[n]<=b
 if b<1 or E[b]<n or known.get(n,0)>b:return False
 if b>=B:return True
 return all(n<=D[m][b][n%m] for m in ms)
def fullalloc(a,y,b,ms=mods):
 def least(n):
  lo,hi=0,b
  if not islow(n,hi,ms):return b+1
  while hi-lo>1:
   i=(lo+hi)//2
   if islow(n,i,ms): hi=i
   else:lo=i
  return hi
 return range(least(a),b-least(y)+1)
def capped(n,b):
 return min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
def addroots(n,b):
 cap=capped(n,b)
 if cap>S:return None
 return [(a,b-C[a]) for a in range(1,cap+1) if islow(n-a,b-C[a])]
@functools.cache
def factors(n):



 try:
  out=subprocess.check_output(['factor',str(n)],timeout=1.4,text=True)
  pp=list(map(int,out.partition(':')[2].split()))
  return pp if math.prod(pp)==n else None
 except subprocess.TimeoutExpired:return None
@functools.cache
def prime(p):
 if p<=1000:return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
 if p in cert:
  data=cert[p]
 else:
  if sys.argv[1]!='search':return False
  pp=factors(p-1)
  if not pp:return False
  data=None
  for a in range(2,400):
   if pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(pp)):
    data=[pp,a];break
  if not data:return False
 pp,a=data
 yes=math.prod(pp)==p-1 and all(prime(q) for q in pp) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(pp))
 if yes:cert[p]=data
 return yes
def products(n,b):
 if n not in F:
  if sys.argv[1]!='search':return None
  pp=factors(n)
  if pp is None or not all(prime(p) for p in pp):return None
  F[n]=pp
 pp=F[n]
 assert math.prod(pp)==n and all(prime(p) for p in pp)
 from collections import Counter
 ds=sorted(math.prod(z) for z in itertools.product(*([p**i for i in range(e+1)] for p,e in Counter(pp).items())))
 out=[]
 for a in ds:
  if 1<a<=math.isqrt(n) and (alloc:=fullalloc(a,n//a,b)):
   z=n//a
   for r in (a,z):
    if r not in F:
     rr=r; ff=[]
     for p in pp:
      if rr%p==0:ff.append(p);rr//=p
     assert rr==1
     F[r]=ff
   out.append((a,alloc.start))
 return out
def row(n,b):
 A=addroots(n,b);P=products(n,b)
 return A,P
todo={}
@functools.cache
def close(n,b,dep):
 if not islow(n,b):return True
 if dep<=0 or n<=S or time.time()>stop:return False
 A,P=row(n,b)
 if A is None or P is None:return False
 todo[(n,b)]=[A,P]
 for a,c in sorted(A,key=lambda op:op[1]):
  close(n-a,c,dep-1)
 # When the last divisor is small, solve additive-headed atoms only.
 if P and P[-1][0]<=S and n>P[-1][0]**3:
  states=[(n//a,b-C[a]) for a,k in P]
  for z,c in states:
   A1=addroots(z,c)
   if A1 is not None:
    for x,k in A1: close(z-x,k,dep-1)
  if all(addroots(z,c)==[] for z,c in states) and not addroots(n,b):
   known[n]=max(known.get(n,0),b+1);proof.append([n,b]);return True
 for a,k in P:
  if a<=S:close(n//a,b-C[a],dep-1)
  else:
   rem=fullalloc(a,n//a,b)
   if rem and not close(n//a,b-min(rem),dep-1):close(a,max(rem),dep-1)
 if row(n,b)!=([],[]):return False
 assert row(n,b)==([],[])
 known[n]=max(known.get(n,0),b+1);proof.append([n,b]);return True


h=43896339597762784906336054171092296363
cases=[(h-i,244-i) for i in [1,2,3,4]]
mode=sys.argv[1]
working=Path('packet.json')
if mode=='verify':
 pack=json.loads(working.read_text())
 cert.update({int(k):v for k,v in pack['cert'].items()})
 F.update({int(k):v for k,v in pack['factor'].items()})
else:
 for n,b in cases:
  try:
   pp=[2,2,2,5,984094458572588669,1115145482615399461] if n==43896339597762784906336054171092296360 else list(map(int,subprocess.check_output(['factor',str(n)],timeout=8,text=True).partition(':')[2].split()))
   if math.prod(pp)==n and all(prime(p) for p in pp):F[n]=pp
  except subprocess.TimeoutExpired:pass
def valid(n,b):
 a,p=row(n,b)
 if a!=[] or p is None:return False
 if not p:return True
 D=p[-1][0]
 return D<=S and n>D**3 and all(addroots(n//x,b-C[x])==[] for x,k in p)
def frontier():
 return [(str(n),b,row(n,b),not islow(n,b)) for n,b in cases]
base=frontier()
if mode=='search':
 for n,b in cases:
  if n not in F:print("NO FACTORIZATION",n,file=sys.stderr)
  else:print("BASE",n,b,row(n,b),file=sys.stderr)
 for d in [3,6,9,16]:
  for n,b in cases:
   if n not in F or not islow(n,b):continue
   stop=time.time()+6
   close.cache_clear();close(n,b,d)
  need={n for n,b in proof}|{n for n,b in cases}
  fin=frontier()
  print("FRONTIER",d,len(proof),fin,file=sys.stderr,flush=True)
  working.write_text(json.dumps(dict(base=base,proof=proof,factor={n:F[n] for n in need if n in F},cert=cert,final=fin),separators=(',',':')))
  if all(v[3] for v in fin):break
else:
 assert json.loads(json.dumps(base))==pack['base']
 for n,b in pack['proof']:
  assert valid(n,b),(n,b,row(n,b))
  known[n]=max(known.get(n,0),b+1);proof.append([n,b])
 assert json.loads(json.dumps(frontier()))==pack['final']
print(json.dumps(dict(base=base,proofRows=len(proof),final=frontier()),separators=(',',':')))


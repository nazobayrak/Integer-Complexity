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
usedF=set();usedP=set();known={}; proof=[]; F={}; cert={int(k):[[int(q) for q in v[0]],int(v[1])] for k,v in json.loads("{\"1433\":[[\"2\",\"2\",\"2\",\"179\"],\"3\"],\"1511\":[[\"2\",\"5\",\"151\"],\"11\"],\"1733\":[[\"2\",\"2\",\"433\"],\"2\"],\"3023\":[[\"2\",\"1511\"],\"5\"],\"4519\":[[\"2\",\"3\",\"3\",\"251\"],\"3\"],\"7549\":[[\"2\",\"2\",\"3\",\"17\",\"37\"],\"2\"],\"18077\":[[\"2\",\"2\",\"4519\"],\"2\"],\"27697\":[[\"2\",\"2\",\"2\",\"2\",\"3\",\"577\"],\"5\"],\"329591\":[[\"2\",\"5\",\"23\",\"1433\"],\"13\"],\"3145399\":[[\"2\",\"3\",\"29\",\"18077\"],\"3\"],\"264213517\":[[\"2\",\"2\",\"3\",\"7\",\"3145399\"],\"6\"],\"4664509977443441\":[[\"2\",\"2\",\"2\",\"2\",\"5\",\"73\",\"3023\",\"264213517\"],\"3\"],\"165389807681234219\":[[\"2\",\"7549\",\"10954418312441\"],\"2\"],\"10954418312441\":[[\"2\",\"2\",\"2\",\"5\",\"273860457811\"],\"3\"],\"273860457811\":[[\"2\",\"3\",\"5\",\"27697\",\"329591\"],\"2\"]}").items()}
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
 usedP.add(p)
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
 usedF.add(n)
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


mode=sys.argv[1]
prior=json.loads(Path('prior.json').read_text())
cert.update({int(k):v for k,v in prior['cert'].items()})
F.update({int(k):v for k,v in prior['factor'].items()})
def valid(n,b):
 a,p=row(n,b)
 if a!=[] or p is None:return False
 if not p:return True
 d=p[-1][0]
 return d<=S and n>d**3 and all(addroots(n//x,b-C[x])==[] for x,k in p)
for n,b in prior['proof']:
 assert valid(n,b),(n,b)
 known[n]=max(known.get(n,0),b+1)

targets=[(131689018793288354719008162513276889087,245),(131689018793288354719008162513276889088,246),(87792679195525569812672108342184592725,245),(538605393837580182899828885534874801,230)]
if mode=='search':
 res=[]
 for n,b in targets:
  first=row(n,b)
  stop=time.time()+30
  yes=close(n,b,20)
  last=row(n,b)
  res.append(dict(n=str(n), b=b, first=first,last=last,closed=yes))
  print(res[-1],file=sys.stderr,flush=True)
 Path('packet.json').write_text(json.dumps(dict(cert=cert,factor=F,proof=proof,results=res),separators=(',',':')))
else:
 f=json.loads(Path('packet.json').read_text()); cert.update({int(k):v for k,v in f['cert'].items()}); F.update({int(k):v for k,v in f['factor'].items()})
 for n,b in f['proof']:
  assert valid(n,b),(n,b)
  known[n]=max(known.get(n,0),b+1)
 for k,(n,b) in enumerate(targets):
  r=f['results'][k]
  assert r['n']==str(n) and r['b']==b
  assert json.loads(json.dumps(row(n,b)))==r['last']
  assert r['closed']==(not islow(n,b))
 print([(x['n'],x['closed'],len(x['last'][1])) for x in f['results']])
 if mode=='trim':
  g=dict(cert={str(k):cert[k] for k in usedP if k in cert and str(k) not in prior['cert']},factor={str(k):F[k] for k in usedF if k in F and str(k) not in prior['factor']},proof=f['proof'],results=[{k:v for k,v in x.items() if k!='first'} for x in f['results']])
  Path('trimmed.json').write_text(json.dumps(g,separators=(',',':')))
 if mode=='heads':
  n,b=targets[2]
  print([(d, [(n//d-x,k) for x,k in addroots(n//d,b-C[d])]) for d,_ in products(n,b)])

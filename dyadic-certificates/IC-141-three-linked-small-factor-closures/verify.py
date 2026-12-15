import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
target=5530938789318110898198342825557629341761-2
factor=int(sys.argv[3])
assert target%factor==0
target//=factor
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
def factors(n):



 try:
  out=subprocess.check_output(['factor',str(n)],timeout=3,text=True)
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
 return [(a,min(alloc)) for a in ds if 1<a<=math.isqrt(n) and (alloc:=fullalloc(a,n//a,b))]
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
 for a,k in reversed(P):
  if a<=S:close(n//a,b-C[a],dep-1)
  else:
   rem=fullalloc(a,n//a,b)
   if rem and not close(n//a,b-min(rem),dep-1):close(a,max(rem),dep-1)
 if row(n,b)!=([],[]):return False
 assert row(n,b)==([],[])
 known[n]=max(known.get(n,0),b+1);proof.append([n,b]);return True
alloc=fullalloc(factor,target,259) if factor not in (341401,1024203) else []
if alloc:assert (259-min(alloc)) < B and max(alloc)<B
cap={341401:219,1024203:216}.get(factor,259-min(alloc) if alloc else None)
assert cap is not None
mode=sys.argv[1]
if mode=='search':
    stop=time.time()+85
else:
    pack=json.loads(Path('pack'+str(factor)+'.json').read_text());cert.update({int(k):v for k,v in pack['cert'].items()});F.update({int(k):v for k,v in pack['factor'].items()})
baseline=row(target,cap)
assert baseline[0] is not None and baseline[1] is not None
for f in Path('old').glob('pack*.json'):
 for n,b in json.loads(f.read_text())['proof']:known[n]=max(known.get(n,0),b+1)
print('TARGET',target,'CAP',cap,'ROOTS',baseline,flush=True,file=sys.stderr)
if mode=='search':
    close(target,cap,44)
    subset=set(n for n,b in proof)|{target}
    Path('pack'+str(factor)+'.json').write_text(json.dumps({'baseline':baseline,'cert':cert,'factor':{n:F[n] for n in subset if n in F},'proof':proof,'final':row(target,cap)},separators=(',',':')))
else:
    assert json.loads(json.dumps(baseline))==pack['baseline']
    for n,b in pack['proof']:
        assert row(n,b)==([],[])
        known[n]=max(known.get(n,0),b+1);proof.append([n,b])
if mode!='search':
 assert json.loads(json.dumps(row(target,cap)))==pack['final']

assert mode=='verify-imports'
imports=json.loads("{\"197\":{\"771462408096568871907277146307579\":214,\"2314387224289706615721831438922737\":217,\"1336944353231353855015311294551034407\":234,\"5400236856675982103350940024153053\":217,\"16200710570027946310052820072459159\":220,\"4010833059694061565045933883653103221\":237,\"9358610472619476985107179061857240849\":240},\"591\":{\"771462408096568871907277146307579\":214,\"2314387224289706615721831438922737\":217,\"1336944353231353855015311294551034407\":234,\"5400236856675982103350940024153053\":217},\"1379\":{\"771462408096568871907277146307579\":214,\"2314387224289706615721831438922737\":217,\"1336944353231353855015311294551034407\":234},\"341401\":{\"771462408096568871907277146307579\":214,\"2314387224289706615721831438922737\":217,\"1336944353231353855015311294551034407\":234,\"5400236856675982103350940024153053\":217},\"1024203\":{\"771462408096568871907277146307579\":214,\"2314387224289706615721831438922737\":217,\"1336944353231353855015311294551034407\":234}}")[str(factor)]
for n,b in imports.items():known[int(n)]=max(known.get(int(n),0),b)
assert row(target,cap)==([],[])
known[target]=max(known.get(target,0),cap+1)
print(json.dumps({'factor':str(factor),'target':str(target),'cap':cap,'alloc':alloc,'bound':cap+1,'rows':len(proof),'roots':row(target,cap)},separators=(',',':')))

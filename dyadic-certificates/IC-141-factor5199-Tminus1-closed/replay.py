import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=232
target=int(json.loads(Path('prior.json').read_text())['blockers'][1][0])
tracked=[int(z[0]) for z in json.loads(Path('prior.json').read_text())['blockers'][1][2]['P']]
assert len(tracked)==14 and len(set(tracked))==14
mods=tuple(map(int,sys.argv[2].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,B+1)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,B+1))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=1000; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
known={target-1:232}; proof=[]; F={}; cert={}
def islow(n,b,ms=mods):
 if n<=S:return C[n]<=b
 if b<1 or E[b]<n or known.get(n,0)>b:return False
 assert b<B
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
if sys.argv[1] in ('verify','baseline','search'):
 data=json.loads(Path('old-certs.json' if sys.argv[1]=='search' else 'certs.json').read_text());cert.update({int(k):v for k,v in data['cert'].items()});F.update({int(k):v for k,v in data['factor'].items()})
 for n,b in (data['proof'] if sys.argv[1]!='baseline' else []):
  assert row(n,b)==([],[])
  known[n]=max(known.get(n,0),b+1);proof.append([n,b])
if sys.argv[1]=='search':
 stop=time.time()+85
 ctl=[(d,B-C[d]) for d in [2,4,5,8,10,16]]
 for d,cb in reversed(ctl):
  assert target%d==0
  print('checking',d,cb,flush=True,file=sys.stderr)
  close(target//d,cb,18)
  print('rows now',len(proof),flush=True,file=sys.stderr)
 checked=set(n for n,b in proof)|{target}|{target//d for d in [2,4,5,8,10,16]}
 # Include complete data when available for replay of the initial census.
 products(target,B)
 Path('certs.json').write_text(json.dumps({'cert':cert,'factor':{n:F[n] for n in checked if n in F},'proof':proof},separators=(',',':')))
root=products(target,B)
assert root is not None; print(addroots(target,B),file=sys.stderr)
detail=[[d,B-C[d],*row(target//d,B-C[d])] for d in [2,4,5,8,10,16] if any(j[0]==d for j in root)]
print(json.dumps({'directChildFrontiers':detail,'tracked':tracked,'allComputedSurvivors':root,'trackedSurvivors':[j for j in root if j[0] in tracked],'proofRows':len(proof)},separators=(',',':')))



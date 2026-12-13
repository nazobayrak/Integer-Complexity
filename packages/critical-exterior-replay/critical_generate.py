"""Critical sum residuals: verify complete prime factorization using Pocklington,
then sharpen all divisor bounds using exact root-envelope exclusions."""
import audit_lattice as l, sympy as s, math, functools, itertools,json
from pathlib import Path
l.mods=set(l.T);l.use_add=True;l.use_anchor=False
certs={}
recorded_factors={}
hints={648869240729762109952327:{6415134643:1,101146628533789:1},30901957058784536303055011:{2064347141:1,14969360746088071:1}}
@functools.cache
def prime(p):
 if p<1000000:
  return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
 if not s.isprime(p):return False
 fac=s.factorint(p-1,limit=50000);F=1;entries=[]
 for q,e in sorted(fac.items(),key=lambda x:-int(x[0])):
  q=int(q)
  if not prime(q):continue
  for a in range(2,100):
   if pow(a,p-1,p)==1 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1:
    F*=q**e;entries.append([q,e,a]);break
  if F*F>p:
   certs[p]=entries;return True
 return False
@functools.cache
def factors(n):
 f={int(p):e for p,e in s.factorint(n,limit=50000).items()}
 for p in list(f):
  if p in hints:
   e=f.pop(p)
   for q,j in hints[p].items():f[q]=f.get(q,0)+e*j
 if math.prod(p**e for p,e in f.items())!=n or not all(prime(p) for p in f):return None
 recorded_factors[n]=f
 return f

def divisors(f):return sorted(math.prod(p**i for (p,e),i in zip(f.items(),es)) for es in itertools.product(*(range(e+1) for e in f.values())))

def factor_bound(n,t):
 f=factors(n)
 if f is None:return l.lb(n),False,[]
 D=divisors(f); L={1:1};witness=[]
 for d in D[1:]:
  if d<len(l.C):L[d]=l.C[d];continue
  prod=min((L[a]+L[d//a] for a in D[1:] if a*a<=d and d%a==0),default=l.K+1)
  lo=l.addlb(d)
  # Need only test up to t; reject sums conservatively with modular product oracle.
  while lo<=min(t,prod-1) and not l.sum_possible(d,lo):lo+=1
  L[d]=max(l.lb(d),min(lo,prod))
  if d==n:witness=[lo,prod]
 return L[n],True,witness

rows=[r for r in map(json.loads,open('lattice_results.jsonl')) if r['mods']==39 and not r['anchor']]
for r in rows:
 B=2**140-r['a'];W={int(k):v for k,v in r['weights'].items()};D=sorted([1,*W,B]); dist={1:0};back={B:0}
 # Prove all factors of the outer target as well.
 ff=next(f for k,a,f in map(json.loads,open('factors.jsonl')) if k==140 and a==r['a'])
 if not all(prime(p) for p,e,_ in ff):print('outer primes uncertified',r['a'],flush=True);continue
 for n in D[1:]:dist[n]=min(dist[d]+W[n//d] for d in D if d<n and n%d==0 and n//d in W)
 for d in reversed(D[:-1]):back[d]=min(W[n//d]+back[n] for n in D if n>d and n%d==0 and n//d in W)
 for f,w in W.items():
  if f<2000 or not any(d*f in back and dist[d]+w+back[d*f]==dist[B] for d in D):continue
  h=l.bisect.bisect_left(l.M,(f+1)//2); width=min(f//2,l.M[w-h]);
  if width>3000:continue
  residual=[]
  for x in range(1,width+1):
   if l.lb(x)+l.lb(f-x)<=w and l.possible(f-x,w-l.lb(x)):
    n=f-x;t=w-l.lb(x);lo,ok,detail=factor_bound(n,t);residual.append([x,n,t,lo,ok,detail]);print('residual',r['a'],f,x,t,lo,ok,detail,flush=True)
  if all(lo>t for x,n,t,lo,ok,detail in residual):W[f]+=1
 dist={1:0};prev={}
 for n in D[1:]:dist[n],prev[n]=min((dist[d]+W[n//d],d) for d in D if d<n and n%d==0 and n//d in W)
 path=[];n=B
 while n>1:d=prev[n];path.append([n//d,W[n//d]]);n=d
 print('RESULT',r['a'],dist[B]+l.C[r['a']],path,flush=True)
 Path('weights-'+str(r['a'])+'.json').write_text(json.dumps(W,indent=2))
Path('pocklington.json').write_text(json.dumps(certs,indent=2))

Path("residual-factors.json").write_text(json.dumps(recorded_factors,indent=2))

from bisect import bisect_left
from pathlib import Path
from math import isqrt
import sympy as sp
mods=[11,13,16,19,23,27,31,32,37,49,64,81,96,125,128]
F={};G={}
for m in mods:
 f=[[0]*290 for _ in range(m)];g=[[0]*290 for _ in range(m)]
 for line in Path(f'/tmp/141mod{m}.txt').read_text().splitlines():
  c,r,u,v=map(int,line.split());f[r][c]=u;g[r][c]=v
 F[m]=f;G[m]=g
RF={};RG={};ranks={1:64,7:4,11:4,16:4,27:4,32:4}
for m,R in ranks.items():
 f=[[[] for _ in range(290)] for _ in range(m)];g=[[[] for _ in range(290)] for _ in range(m)]
 for line in Path(f'/tmp/141rank{m}.txt').read_text().splitlines():
  c,r,n,*rest=map(int,line.split());f[r][c]=rest[:n];g[r][c]=rest[n+1:];assert rest[n]==len(g[r][c])
 RF[m]=f;RG[m]=g
 if m in F:
  assert all((f[r][c][0] if f[r][c] else 0)==F[m][r][c] and (g[r][c][0] if g[r][c] else 0)==G[m][r][c] for r in range(m) for c in range(1,290))
def rpass(n,c,table):
 return all(n in (v:=table[m][n%m][c]) or (len(v)==R and n<v[-1]) for m,R in ranks.items())
def rootpass(n,c):
 return all(G[m][n%m][c]>=n for m in mods) and rpass(n,c,RG)
E=[max(F[11][r][c] for r in range(11)) for c in range(290)]
C=[0,1]
for n in range(2,2001): C.append(min(min(C[j]+C[n-j] for j in range(1,n//2+1)),min((C[j]+C[n//j] for j in range(2,isqrt(n)+1) if n%j==0),default=10**9)))
N=2**141
for s in range(1,16):
 L=282-s
 Amax=E[L-next(c for c,v in enumerate(E) if 3*v>2*N)]
 cand=[a for a in range(1,Amax+1) if a<N//3 and E[L-C[a]]>=N-a]
 res=[a for a in cand if rootpass(N-a,L-C[a])]
 print(s,Amax,len(cand),len(res),res,flush=True)
import functools, json, time
from math import gcd
from itertools import product
@functools.lru_cache(None)
def lb(n):
 if n<len(C):return C[n]
 c=max(bisect_left(F[m][n%m],n) for m in mods)
 while c<290 and not rpass(n,c,RF):c+=1
 return c
@functools.lru_cache(None)
def ub(n):
 if n<len(C):return C[n]
 out=10**9
 for b in range(2,33):
  digs=[];x=n
  while x:digs.append(x%b);x//=b
  out=min(out,C[digs[-1]]+sum(C[b]+C[d] for d in digs[:-1]))
 return out
@functools.lru_cache(None)
def plus(n):
 if n<=2000:return min(C[a]+C[n-a] for a in range(1,n//2+1))
 lo=lb(n);j=bisect_left(E,(n+1)//2)
 # For each trial cost, a<=E[c-j]. If width exceeds small table, retain lower bound.
 for c in range(lo,290):
  if c<=j:continue
  w=min(n//2,E[c-j]);
  if w>=len(C):return c
  if any(C[a]+lb(n-a)<=c for a in range(1,w+1)):return c
 return 290
certs={}
@functools.lru_cache(None)
def prime(n):
 if n<2:return False
 if n<100000:return all(n%d for d in range(2,isqrt(n)+1))
 if not sp.isprime(n):return False # proposal only; does not reject branch
 fac=sp.factorint(n-1,limit=100000)
 good=[];p=1
 for q,e in sorted(fac.items(),reverse=True):
  q=int(q);e=int(e)
  if prime(q):good.append((q,e));p*=q**e
 if p*p<=n:return False
 witnesses=[]
 for q,e in good:
  for a in range(2,80):
   if pow(a,n-1,n)==1 and gcd(pow(a,(n-1)//q,n)-1,n)==1:break
  else:return False
  witnesses.append([q,e,a])
 certs[n]=witnesses
 return True
@functools.lru_cache(None)
def factors(n):
 f={int(p):int(e) for p,e in sp.factorint(n,limit=100000).items()}
 if __import__('math').prod(p**e for p,e in f.items())!=n:return None
 return f if all(prime(p) for p in f) else None
@functools.lru_cache(None)
def divisors(n):
 f=factors(n)
 if f is None:return None
 return sorted(__import__('math').prod(p**a for p,a in zip(f,exps)) for exps in product(*(range(e+1) for e in f.values())))
# For actual optimal root factors, every proper subproduct is optimal. Thus a lower-bound path
# cannot exceed its constructive upper bound, nor the dyadic anchor-derived cap.
def cap(d,a,s):
 z=ub(d)
 q=2;j=1
 while a%q==0 and d%q==0:
  z=min(z,ub(d//q) + 2*j-s-C[a]+C[a//q])
  q*=2;j+=1
 return z

def dag(B,a,s,D):
 t=282-s-C[a];best={1:0};plain={1:0}
 for d in D[1:]:
  p=290;h=290
  for f in D[1:]:
   if f>d:break
   if d%f:continue
   if f==B:continue # root must be nontrivial product
   x=d//f
   if x in plain:p=min(p,plain[x]+plus(f))
   if x in best and plus(f)<=cap(f,a,s):h=min(h,best[x]+plus(f))
  plain[d]=p
  if h<=cap(d,a,s) and h<=t:best[d]=h
 return plain[B],best.get(B,290)
rows=[]
for a in range(1,244):
 B=N-a
 if E[281-C[a]]<B or not rootpass(B,281-C[a]):continue
 D=divisors(B)
 if D is None:
  print('unfactored',a,flush=True);rows.append({'A':a,'status':'unknown'});continue
 if len(D)>3000:
  rec={'A':a,'status':'large_lattice','factors':factors(B),'divisors':len(D),'tests':{}}
  for s in range(1,16):
   t=282-s-C[a]
   if t<1 or E[t]<B or not rootpass(B,t):rec['tests'][s]={'modular_excluded':True};continue
   if B%2==0 and B%4!=0:
    z=min((plus(f)+lb(B//f) for f in D if f%2==0 and f<B and plus(f)<=cap(f,a,s)),default=290)
    rec['tests'][s]={'even_atom_bound':z,'budget':t,'excluded':z>t}
  print(a,len(D),rec['tests'],flush=True);rows.append(rec);continue
 f=factors(B); rec={'A':a,'status':'factored','factors':f,'divisors':len(D),'tests':{}}
 for s in range(1,16):
  t=282-s-C[a]
  if t<1 or E[t]<B or not rootpass(B,t):rec['tests'][s]={'modular_excluded':True};continue
  p,h=dag(B,a,s,D);rec['tests'][s]={'plain':p,'conditional':h,'budget':t,'excluded':h>t}
 print(a,len(D),rec['tests'][1],flush=True);rows.append(rec)
 Path('rank-results.json').write_text(json.dumps({'rows':rows,'certs':certs},indent=2))
Path('rank-results.json').write_text(json.dumps({'rows':rows,'certs':certs},indent=2))

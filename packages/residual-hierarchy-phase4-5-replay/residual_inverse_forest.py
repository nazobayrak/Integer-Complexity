"""Complete inverse covering of additive atoms of defect <= 3.90.
No complexity computation for large integers. Full Lucas primality verification.
Use Python 3, GNU factor for proposing p-1 factorizations. Assertions enabled.
"""
from fractions import Fraction as F
from math import isqrt,gcd,prod
from functools import lru_cache
import subprocess,json
T=4096; D=F(39,10); L=F(1,200); B=D+3*L
# D+3log_3(2)<6; actually < 6, hence E(5)=6.
assert 3**21 > 2**30  # 3log_3 2 < 2.1; D+2.1=6
assert T**600 < 3*(T-6)**600 # logarithmic loss < .005
assert 4*(1-L)>D and B<4
C=[0]*T;C[1]=1
for n in range(2,T):
 c=min(C[i]+C[n-i] for i in range(1,n//2+1))
 for i in range(2,isqrt(n)+1):
  if n%i==0:c=min(c,C[i]+C[n//i])
 C[n]=c

def ok(n,c,d):
 p,q=d.numerator,d.denominator; z=q*c-p
 return z<=0 or 3**z<=n**(3*q)

def norm(n):
 s=0
 while n%3==0:n//=3;s+=1
 return n,s

@lru_cache(None)
def cores(b):
 gen={}
 for n in range(2,T):
  if not ok(n,C[n],b):continue
  d,s=norm(n);c=C[n]-3*s
  if d!=1:gen[d]=min(c,gen.get(d,c))
 items=sorted(gen.items()); out={1:0}
 def dfs(start,d,c):
  out[d]=min(c,out.get(d,c))
  for i in range(start,len(items)):
   a,b2=items[i];u,v=d*a,c+b2
   if ok(u,v,b):dfs(i,u,v)
 dfs(0,1,0)
 return out

# Independent Lucas certificates for the complete target factorizations.
# Proposal only: every returned factorization verified, every prime proved recursively.
cert=json.load(open("./residual_lucas.json"))
@lru_cache(None)
def prove(p):
 if p==2:return
 if str(p) in cert:return
 assert p>2 and p%2
 parts=list(map(int,subprocess.check_output(['factor',str(p-1)],text=True,timeout=15).split(':')[1].split()))
 assert prod(parts)==p-1
 for q in set(parts):prove(q)
 for a in range(2,10000):
  if pow(a,p-1,p)==1 and all(gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(parts)):
   cert[str(p)]=[a,parts];return
 raise RuntimeError(f'no Lucas witness {p}')

def divisors(fac,n):
 assert prod(p**e for p,e in fac)==n
 out=[1]
 for p,e in fac:
  prove(p);out=[x*p**j for x in out for j in range(e+1)]
 assert len(out)==len(set(out))
 return sorted(out)

Q=(2**141-1)//7
FACS=[[(2,3),(3,2),(47,1),(139,1),(178481,1),(2796203,1),(168749965921,1),(10052678938039,1)],[(17,1),(1100591,1),(39529547999,1),(538436660154627448799047,1)]]
DIV=[divisors(fac,Q-i-1) for i,fac in enumerate(FACS)]
# Reverify generated certificate without using factor or probabilistic primality.
def replay(p):
 if p==2:return
 a,parts=cert[str(p)]; assert prod(parts)==p-1 and all(2<=q<p for q in parts)
 assert pow(a,p-1,p)==1
 for q in set(parts):
  assert gcd(pow(a,(p-1)//q,p)-1,p)==1
  replay(q)
for fac in FACS:
 for p,e in fac:replay(p)
print('Lucas witnesses',len(cert),'divisors',list(map(len,DIV)),flush=True)
with open('./residual_lucas.json','w') as f:json.dump(cert,f,indent=2)

# All nontrivial regional multipliers are e*3^u, e in cores.
# An empty multiplier is allowed, cost 0. Exponents of 3 may be arbitrarily large
# in principle but inverse matching gives their finite exact range.
def multipliers(n,K):
 z,t=norm(n)
 for e,c in K.items():
  if z%e:continue
  h=n//e
  for u in range(t+1):
   yield e,c+3*u,h
   h//=3

def mono(n,K):
 if n<=0:return None
 d,u=norm(n)
 if d not in K:return None
 return d,K[d]+3*u

# Direct normalized-core membership for the one-correction branch.
# If a large prime remains after trial division through T-1, no product
# of small atoms can equal this core. Otherwise solve the exact small-atom
# product-cost recurrence, in a fixed target divisor cone.
@lru_cache(None)
def genlist(b):
 out={}
 for n in range(2,T):
  if ok(n,C[n],b):
   d,u=norm(n);c=C[n]-3*u
   if d>1:out[d]=min(c,out.get(d,c))
 return out
@lru_cache(None)
def corecost(d,b):
 if d==1:return 0
 if not allprime(d):return 10**6
 best=10**6
 for f,c in genlist(b).items():
  if d%f==0:best=min(best,c+corecost(d//f,b))
 return best
@lru_cache(None)
def allprime(n):
 for p in range(2,T):
  while n%p==0:n//=p
  if n==1:return True
 return n==1
def mono_direct(n,b):
 if n<=0:return None
 d,u=norm(n);c=corecost(d,b)
 if c>=10**6 or not ok(d,c,b):return None
 return d,c+3*u

# The inverse search over the two rooted shapes on 3 vertices and both
# rooted shapes with fewer vertices. Combined core defect is bounded by B-s.
def search(n):
 if n<T:return None
 for a in (1,2,3):
  z=mono_direct(n-a,B-a)
  if z is not None and ok(n,a+z[1],D):return ('one',a,z,a+z[1])
 for a,b in ((1,1),(1,2),(2,1)):
  K=cores(F(2) if a+b==2 else F(1))
  for e,c,h in multipliers(n-a,K):
   if h<T:continue
   z=mono(h-b,K)
   if z is None:continue
   if ok(n,a+b+c+z[1],D):return ('chain2',a,b,e,h,z,a+b+c+z[1])
 K=cores(F(1))
 for e,c,h in multipliers(n-1,K):
  if h<T:continue
  for f,b,g in multipliers(h-1,K):
   if g<T:continue
   z=mono(g-1,K)
   if z is None:continue
   if ok(n,3+c+b+z[1],D):return ('chain3',e,h,f,g,z,3+c+b+z[1])
  # fork: H1,H2 are large, choose the smaller child. Both interior
  # monomials are e*3^u (with an independent ternary scale).
  if h<T*T:continue
  for d,b in K.items():
   x=d;v=0
   while (x+1)**2<=h:
    f=x+1
    if f>=T and h%f==0:
     g=h//f;z=mono(g-1,K)
     if z is not None and ok(n,3+c+b+3*v+z[1],D):return ('fork3',e,f,g,z,3+c+b+3*v+z[1])
    x*=3;v+=1
 return None
for b in [F(2),F(1)]:print('core cutoff',b,'size',len(cores(b)),flush=True)
for i,div in enumerate(DIV):
 hits=[]
 for n in div:
  if n<T:continue
  res=search(n)
  if res is not None:hits.append((n,res))
 print('R',i+1,'large',sum(n>=T for n in div),'possible grammar hits',len(hits),hits,flush=True)
 print('small divisors',[(n,C[n]) for n in div if 1<n<T],flush=True)
 # All small divisors can be replaced by canonical prime factors at no extra cost.
 for n in div:
  if n<=1 or n>=T:continue
  m=n;c=0
  for p,e in FACS[i]:
   while m%p==0:m//=p;c+=C[p]
  assert m==1 and c==C[n]

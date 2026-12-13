"""Budget-specific decision recurrence. No omissions on factor timeout.
Use --replay to verify using saved factor/primality rows, no calls to GNU factor.
"""
from pathlib import Path
import sys
REPLAY='--replay' in sys.argv
# In replay mode the old source reads its base Lucas file, but all target primes
# are already certified; no factor proposals occur in the base replay.
exec(Path('./residual_inverse_forest.py').read_text().split('for b in [F(2),F(1)]')[0])
from collections import Counter
D=F(59,10);loss=F(9,1000)
replay=lru_cache(None)(replay)
assert T**3000 < 3**9*(T-12)**3000
assert 6*(1-loss)>D and D+5*loss<6
P=Path('./residual_degree_decision_v2_cert.json')
old=Path('./residual_degree_budget_cert.json')
data=json.loads((P if P.exists() else old).read_text());cert.update(data['Lucas']);saved=data['factorizations'];used={}
@lru_cache(None)
def pairs(n):
 p=saved.get(str(n))
 if p is None:
  assert not REPLAY, ('missing factor',n)
  p=list(map(int,subprocess.check_output(['factor',str(n)],text=True,timeout=5).split(':')[1].split()))
 assert prod(p)==n
 for q in set(p):
  if not REPLAY:prove(q)
  replay(q)
 used[str(n)]=p
 ds=[1]
 for q,e in Counter(p).items():ds=[d*q**i for d in ds for i in range(e+1)]
 return tuple(sorted((d,n//d) for d in ds if 1<d<=n//d))
# exact unrestricted growth lower bounds
@lru_cache(None)
def grow(t):
 if t<1:return 0
 if t==1:return 1
 q,r=divmod(t,3)
 return 3**q if r==0 else (4*3**(q-1) if r==1 else 2*3**q)
@lru_cache(None)
def lower(n):
 lo,hi=0,3*n.bit_length()+1
 while hi-lo>1:
  m=(lo+hi)//2
  if grow(m)>=n:hi=m
  else:lo=m
 return hi
@lru_cache(None)
def cap(n):
 lo,hi=0,3*n.bit_length()+10
 while hi-lo>1:
  m=(lo+hi)//2
  if ok(n,m,D):lo=m
  else:hi=m
 return lo

@lru_cache(None)
def trim(n,t,r):
 # All retained correction costs r_actual pay strictly >0.99*r_actual defect.
 # If the available defect is <=0.99*r, r is impossible.
 while r and ok(n,t,F(99*r,100)):r-=1
 return r

@lru_cache(None)
def pure(n):
 if n<T:return C[n]
 if not allprime(n):return 10**6
 # Here all prime factors are <T; no large additions allowed.
 return min((C[a]+pure(n//a) for a in range(2,T) if n%a==0),default=10**6)

def dec(n,t,r,add=False):
 if t<lower(n):return False
 if n>=T:
  t=min(t,cap(n));r=trim(n,t,r)
 return dp(n,t,r,add)
@lru_cache(None)
def dp(n,t,r,add):
 if t<lower(n):return False
 if n<T:
  return min(C[a]+C[n-a] for a in range(1,n//2+1))<=t if add else C[n]<=t
 if r==0:return False if add else pure(n)<=t
 for a in range(1,7):
  c=C[a]
  if c<=r and grow(t-c)>=n-a and dec(n-a,t-c,r-c):return True
 if add:return False
 for x,y in pairs(n):
  lx,ly=lower(x),lower(y)
  if lx+ly>t:continue
  if x<T:
   if dec(y,t-C[x],r):return True
  else:
   for i in range(lx,t-ly+1):
    for k in range(r+1):
     if dec(x,i,k) and dec(y,t-i,r-k):return True
 return False
if __name__=='__main__':
 # all four saturated atom targets, not merely the last
 for n in [1100591,18710047,39529547999,43505864761767409]:
  t=cap(n);z=dec(n,t,5,True)
  print(n,'budget',t,'possible',z,'states',dp.cache_info().currsize,'factor rows',len(used),flush=True)
  if not REPLAY:P.write_text(json.dumps({'factorizations':used,'Lucas':cert},indent=2))

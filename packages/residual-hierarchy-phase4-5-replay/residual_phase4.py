"""Defect-4.9 inverse atom exclusion. Uses previous exact small-table and Lucas replay.
Run with assertions. All cutoff inequalities are integer comparisons.
"""
from pathlib import Path
exec(Path('./residual_inverse_forest.py').read_text().split('for b in [F(2),F(1)]')[0])
D=F(49,10); loss=F(7,1000); B=D+4*loss
assert 3**21>2**30
assert T**3000 < 3**7*(T-9)**3000
assert 5*(1-loss)>D and B<5
# Any retained subtree has defect <= D by positive charges.
# Correction cost s<=4. For s>=2, regional core defect <5-s.
@lru_cache(None)
def trees(s):
 out=[]
 for a in range(1,s+1):
  def forests(rem,lower=()):
   if rem==0:yield ();return
   for b in range(1,rem+1):
    for tr in trees(b):
     if lower and tr<lower:continue
     for tail in forests(rem-b,tr):yield (tr,)+tail
  for ch in forests(s-a):out.append((a,ch))
 return tuple(out)

def leafdivs(n,a,K):
 for d,c in K.items():
  x=d;u=0
  while x+a<=n:
   f=x+a
   if f>=T and n%f==0:yield f,a+c+3*u
   x*=3;u+=1

def forestcost(n,ch,K,bound):
 if not ch:return 0 if n==1 else None
 if len(ch)==1:return treecost(n,ch[0],K,bound)
 idx=next(i for i,t in enumerate(ch) if not t[1]);a=ch[idx][0]
 others=ch[:idx]+ch[idx+1:];best=None
 for f,c in leafdivs(n,a,K):
  if c>=bound or n//f<T**len(others):continue
  z=forestcost(n//f,others,K,bound-c)
  if z is not None:best=c+z if best is None else min(best,c+z)
 return best

def treecost(n,tr,K,bound):
 if n<T or bound<=0:return None
 a,ch=tr
 if not ch:
  z=mono(n-a,K)
  return a+z[1] if z is not None and a+z[1]<=bound else None
 best=None
 for e,c,h in multipliers(n-a,K):
  if h<T**len(ch) or a+c>=bound:continue
  z=forestcost(h,ch,K,bound-a-c)
  if z is not None:best=a+c+z if best is None else min(best,a+c+z)
 return best

@lru_cache(None)
def maxcost(n):
 lo,hi=0,n.bit_length()*3+10
 while hi-lo>1:
  m=(lo+hi)//2
  if ok(n,m,D):lo=m
  else:hi=m
 return lo

@lru_cache(None)
def cone(n,b):
 d,u=norm(n)
 items=[(a,c) for a,c in genlist(b).items() if d%a==0]
 out={1:0}
 def dfs(start,x,c,rem):
  out[x]=min(c,out.get(x,c))
  for i in range(start,len(items)):
   a,v=items[i]
   if rem%a==0 and ok(x*a,c+v,b):dfs(i,x*a,c+v,rem//a)
 dfs(0,1,0,d)
 return out

@lru_cache(None)
def search4(n):
 bound=maxcost(n);best=None
 for a in range(1,5):
  z=mono_direct(n-a,F(5-a))
  if z is not None and a+z[1]<=bound:
   best=a+z[1] if best is None else min(best,a+z[1])
 # Two corrections, both labels 1; use the exact divisor cone rather
 # than materializing the entire high-defect core catalogue.
 for e,c,h in multipliers(n-1,cone(n-1,F(3))):
  if h<T or c+2>bound:continue
  z=mono_direct(h-1,F(3))
  if z is not None and c+2+z[1]<=bound:
   v=c+2+z[1];best=v if best is None else min(best,v)
 for s in range(3,5):
  K=cores(F(5-s))
  for tr in trees(s):
   if not tr[1]:continue
   c=treecost(n,tr,K,bound)
   if c is not None:best=c if best is None else min(best,c)
 return best

if __name__=='__main__':
 for s in range(1,5):print('shapes',s,len(trees(s)),trees(s),flush=True)
 for s in (3,4):print('core count',5-s,len(cores(F(5-s))),flush=True)
 hits={}
 for j,div in enumerate(DIV,1):
  ct=0;h=[]
  for n in div:
   if n<T:continue
   z=search4(n);ct+=1
   if z is not None:h.append((n,z))
   if ct%100==0:print('progress',j,ct,len(h),flush=True)
  print('R',j,'large',ct,'hits',h,flush=True)
  hits[str(j)]={str(n):c for n,c in h}
 Path('./residual_phase4_hits.json').write_text(json.dumps(hits,indent=2))

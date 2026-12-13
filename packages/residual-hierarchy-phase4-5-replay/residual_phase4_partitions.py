"""Partition bounds conditional on the inverse forest and the certified factors.
Run residual_inverse_forest.py and residual_atom_casework.py first.
"""
from math import prod
from collections import Counter
from functools import lru_cache
import json
Q=(2**141-1)//7
FACS=[[(2,3),(3,2),(47,1),(139,1),(178481,1),(2796203,1),(168749965921,1),(10052678938039,1)],[(17,1),(1100591,1),(39529547999,1),(538436660154627448799047,1)]]
small={2:2,3:3,47:13,139:16,17:9}; T=4096; special=2**23+1
@lru_cache(None)
def lb(n,j):
 if n<T:return small[n]
 hit=H[str(j)].get(str(n))
 if hit is not None:return hit
 # smallest integer t with t-3 log_3 n > 39/10.
 t=1
 while 10*t-49<=0 or 3**(10*t-49)<=n**30:t+=1
 return t
H=json.load(open("./residual_phase4_hits.json"))
for j,(fac,t) in enumerate(zip(FACS,(273,272)),1):
 N=Q-j;div=[1]
 for p,e in fac:div=[x*p**i for x in div for i in range(e+1)]
 atoms=sorted(x for x in div if x>=T or x in small)
 out=[];all_count=Counter();anchor_count=Counter()
 def walk(n,start,path,cost):
  if n==1:
   r=sum(x>=T for x in path);all_count[r]+=1
   # Y=8(2^138-1)/7. If an affordable optimal formula has two
   # explicit factors 2, deleting them contradicts C(Y/4)>=270.
   if j==1 and path.count(2)>=2:return
   anchor_count[r]+=1;out.append((path,cost));return
  for i in range(start,len(atoms)):
   f=atoms[i]
   if f>n:break
   if n%f:continue
   c=lb(f,j)
   if cost+c<=t:walk(n//f,i,path+[f],cost+c)
 walk(N,0,[],0)
 print('R',j,'budget',t,'partitions passing atom bounds by number large',dict(sorted(all_count.items())), 'after anchors',dict(sorted(anchor_count.items())))
 print('three-large survivors',[(p,c) for p,c in out if sum(f>=T for f in p)==3])
 print('product-root survivors',sum(len(p)>1 for p,c in out),'one-large survivors',sum(sum(f>=T for f in p)==1 for p,c in out),'two-large survivors',sum(sum(f>=T for f in p)==2 for p,c in out))
 if j==2:print('all survivors',out)
 # Grouped exact growth and each proper grouped lower bound from supplied labels
 # can be added in a future proof. Report deficits to avoid treating possible as real.
 print('min lower bound among surviving product-root partitions',min((c for p,c in out if len(p)>1),default=None))

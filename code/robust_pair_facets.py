from collections import defaultdict
from fractions import Fraction
import sys

def solve(p,q,cp,cq):
 N=2*(cp+cq)
 levels=[[] for _ in range(N+1)];levels[1]=[(1,0,0)];seen={(1,0,0)};root={};
 def r(a,b,ra,rb,p):
  if (a+b)%p:return 0
  if a%p:return 1
  return min(ra,rb)
 for l in range(2,N+1):
  ns=set()
  for i in range(1,l//2+1):
   j=l-i
   for a,ap,aq in levels[i]:
    for b,bp,bq in levels[j]:
     x=(a+b,r(a,b,ap,bp,p),r(a,b,aq,bq,q)); v=x[1:];
     if v not in root:root[v]=(l,x[0],a,b)
     if x not in seen:ns.add(x)
     if a>1 and b>1:
      x=(a*b,ap+bp,aq+bq)
      if x not in seen:ns.add(x)
  levels[l]=list(ns);seen.update(ns)
 # all vertices from clipping
 poly=[(Fraction(0),Fraction(0)),(Fraction(cp),Fraction(0)),(Fraction(cp),Fraction(cq)),(Fraction(0),Fraction(cq))]
 for (a,b),(l,*_) in root.items():
  if not a+b:continue
  new=[]
  for x,y in zip(poly,poly[1:]+poly[:1]):
   u=a*x[0]+b*x[1]-l;v=a*y[0]+b*y[1]-l
   if u<=0:new.append(x)
   if (u<0<v or v<0<u):new.append(tuple(x[i]+(y[i]-x[i])*u/(u-v) for i in range(2)))
  poly=list(dict.fromkeys(new))
 print(p,q,cp,cq,'budget',N,'states',len(seen),'vertices',poly,flush=True)
 print('active constraints',[(k,v) for k,v in root.items() if sum(k)>0 and sum(k[i]*pt[i] for i in range(2))==v[0] for pt in []]) if False else None
 print('edge constraints',[(k,v) for k,v in root.items() if sum(k)>0 and sum(sum(k[i]*pt[i] for i in range(2))==v[0] for pt in poly)>=2],flush=True)
 return root
if __name__=='__main__':
 for args in [(2,23,2,11),(2,41,2,12),(3,11,3,8),(5,7,5,6),(5,11,5,8),(7,11,6,8)]:solve(*args)

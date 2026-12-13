from lowdefect import *
from time import monotonic
class Proof:
 def __init__(self,cap=80):self.done={};self.fail=set();self.rows=[];self.cap=cap;self.calls=0
 def bound(self,n):return max(lower(n),self.done.get(n,0))
 def prove(self,n,g,anc=None):
  if self.bound(n)>=g:return True
  if n<len(small):return False
  if (n,g) in self.fail or self.calls>=self.cap:return False
  self.calls+=1
  h=g-1
  if h>=6 and 3**(h-6)>=n**3:return False
  w=width(n,h)
  if w>2000:return False
  # Inherit complete low-defect divisor set along product edges only.
  ds=candidates(n) if anc is None else tuple(d for d in anc if 1<d<n and n%d==0)
  pairs=set(tuple(sorted((x,n//x))) for x in ds)
  for a,b in [(a,n-a) for a in range(1,w+1)]+sorted(pairs):
   x,y=self.bound(a),self.bound(b)
   if x+y>=g:continue
   inherited=ds if a*b==n else None
   if not (self.prove(b,g-x,inherited) or self.prove(a,g-y,inherited)):
    self.fail.add((n,g));return False
  self.done[n]=max(g,self.done.get(n,0));self.rows.append([n,g,w,len(pairs)]);return True
 def add(self,n,g):
  w=width(n,g-1)
  if w>2000:return False
  for a in range(1,w+1):
   b=n-a;x,y=self.bound(a),self.bound(b)
   if x+y>=g:continue
   if not (self.prove(b,g-x) or self.prove(a,g-y)):return False
  return True
if __name__=='__main__':
 q=(N-1)//7;P=Proof(100)
 for g in (267,268,269,270):
  s=monotonic();ok=P.add(q,g);print(g,ok,'calls',P.calls,'rows',len(P.rows),'seconds',monotonic()-s,flush=True)
  if not ok:break
  json.dump({'target':q,'goal':g,'rows':P.rows},open('unit-recursive.json','w'),indent=2)

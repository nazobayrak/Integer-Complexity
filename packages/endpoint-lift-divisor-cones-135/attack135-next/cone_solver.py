"""Use complete lifted scan lists for high-defect queries. No factorization
or primality oracle; an uncovered query is UNKNOWN, never a rejection.
"""
import json
from hybrid_fast import Solver
scans=json.load(open('multi-hits.json'));N,T=scans[0]['n'],scans[0]['t']
class Cone(Solver):
 def certified_factors(self,n):raise RuntimeError('factor oracle prohibited')
 def product_by_scan(self,n,t):
  scan=next((s for s in scans if s['n']%n==0 and t<=s['t']),None)
  if scan is None or 3**max(0,4*t-34)>n**12:
   self.missing.add((n,t));return None
  self.scanqueries+=1;unknown=False;hits=dict(scan['hits'])
  for f,c in hits.items():
   if f>=n or n%f or c>t-2:continue
   self.probes+=1;r=self.possible(n//f,t-c)
   if r is True:return True
   unknown|=r is None
  for f,c,a,j in scan['boundary']:
   if f>=n or n%f or c>t-2 or hits.get(f,T+1)<=c:continue
   self.probes+=1;r=self.possible(n//f,t-c)
   if r is False:continue
   v=self.possible(f-a,j)
   if v is False:continue
   if r is True and v is True:return True
   unknown=True
  return None if unknown else False
 def high_defect(self,n,t):
  r=self.add(n,t)
  if r is True:return True
  p=self.product_by_scan(n,t)
  if p is True:return True
  return False if r is False and p is False else None
s=Cone(243,128,'small-costs.bin');s.scanqueries=s.probes=0;s.missing=set()
r=s.product_by_scan(N,T);print('product root',N,T,r,'scanqueries',s.scanqueries,'probes',s.probes,'missing',sorted(s.missing),flush=True)
r2=s.possible(N,T);print('overall',r2,'scanqueries',s.scanqueries,'probes',s.probes,'missing',sorted(s.missing),flush=True)

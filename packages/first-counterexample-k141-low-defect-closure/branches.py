from recursive import *
from collections import Counter
from itertools import product
from time import monotonic
from pathlib import Path

def enumerate_parts(A,fs):
 B=N-A;assert prod(p**e for p,e,_ in fs)==B and all(checkprime(p) for p,e,_ in fs)
 ds=sorted(prod(t) for t in product(*(tuple(p**i for i in range(e+1)) for p,e,_ in fs)))
 @lru_cache(None)
 def parts(d):
  if d==1:return ((),)
  p=next(p for p,e,_ in fs if d%p==0)
  return tuple(set(tuple(sorted((f,)+path)) for f in ds[1:-1] if f<=d and f%p==0 and d%f==0 for path in parts(d//f)))
 return ds[1:-1],parts(B)
if __name__=='__main__':
 fsmap={a:fs for a,fs,t in map(json.loads,open('factors.jsonl'))};pr=Proof(1800); claims={};results=[]; start=monotonic()
 for A in (17,14,6,12,3):
  ds,paths=enumerate_parts(A,fsmap[A]);lab={f:max(addlow(f),claims.get(f,0)) for f in ds};g=282-small[A];fail=set()
  # Atom and grouped subproduct descent are used only as necessary upper caps.
  paths=[p for p in paths if all(lab[f]<=cap(A,f,1) for f in p)]
  baseline=min((sum(lab[f] for f in p) for p in paths),default=10000)
  def eligible(p):return all(lab[f]<=cap(A,f,1) for f in p)
  while True:
   bad=[p for p in paths if eligible(p) and sum(lab[f] for f in p)<g]
   if not bad:break
   counts=Counter(f for p in bad for f in set(p) if f>=len(small) and (f,lab[f]+1) not in fail)
   if not counts or monotonic()-start>22:break
   f=max(counts,key=lambda f:(counts[f],-f));h=lab[f]+1
   ok=pr.add(f,h); print('attempt',A,g,f,h,ok,'covers',counts[f],flush=True)
   if ok:lab[f]=h;claims[f]=max(claims.get(f,0),h)
   else:fail.add((f,h))
  mn=min((sum(lab[f] for f in p) for p in paths if eligible(p)),default=10000)
  res={'A':A,'goal':g,'baseline':baseline,'minimum':mn,'eligible_paths':sum(eligible(p) for p in paths),'open_paths':sum(eligible(p) and sum(lab[f] for f in p)<g for p in paths)};results.append(res);print('RESULT',res,flush=True)
  json.dump({'claims':list(claims.items()),'rows':pr.rows,'results':results},open('branches.json','w'),indent=2)
  if monotonic()-start>22:break

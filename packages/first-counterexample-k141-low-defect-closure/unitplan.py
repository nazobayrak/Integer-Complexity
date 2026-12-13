from recursive import *
from collections import Counter
from itertools import product
from pathlib import Path
from time import monotonic
fs=json.loads(open('factors.jsonl').readline())[1];B=N-1
assert prod(p**e for p,e,_ in fs)==B and all(checkprime(p) for p,e,_ in fs)
ds=sorted(prod(t) for t in product(*(tuple(p**i for i in range(e+1)) for p,e,_ in fs)))
lab={d:addlow(d) for d in ds[1:-1]}
@lru_cache(None)
def parts(d):
 if d==1:return ((),)
 p=next(p for p,e,_ in fs if d%p==0)
 return tuple((f,)+path for f in ds[1:-1] if f<=d and f%p==0 and d%f==0 for path in parts(d//f))
P=parts(B);assert len(P)==202
for file in ('unit-recursive.json','second-path.json'):
 z=json.load(open(file));lab[z['target']]=max(lab[z['target']],z['goal'])
print('seed minimum',min(sum(lab[f] for f in p) for p in P),flush=True)
start=monotonic();pr=Proof(1600);claims=[];fail=set()
for goal in range(276,282):
 while True:
  bad=[p for p in P if sum(lab[f] for f in p)<goal]
  if not bad:print('PASSED',goal,flush=True);break
  counts=Counter(f for p in bad for f in p if f>=len(small) and (f,lab[f]+1) not in fail)
  if not counts or monotonic()-start>20:break
  f=max(counts,key=lambda f:(counts[f],-f));g=lab[f]+1
  ok=pr.add(f,g);print('attempt',goal,f,g,ok,'covers',counts[f],'rows',len(pr.rows),flush=True)
  if ok:lab[f]=g;claims.append([f,g])
  else:fail.add((f,g))
  json.dump({'claims':claims,'rows':pr.rows,'labels':lab,'min':min(sum(lab[f] for f in p) for p in P)},open('unit-plan.json','w'),indent=2)
 if any(sum(lab[f] for f in p)<goal for p in P):break
print('minimum',min(sum(lab[f] for f in p) for p in P),'histogram',Counter(sum(lab[f] for f in p) for p in P),flush=True)

import sys,time,tempfile,math,json
from pathlib import Path
from dag8 import DAG8,ROOT,SplitPool
from inverse6 import InverseDAG
from mixed import catalogue
from extension5 import InverseBound
from tables import root3
from incidence8 import SeededIncidence
from fastindex8 import FastTree
K=280; start=time.monotonic()
with tempfile.TemporaryDirectory() as dd:
 d=Path(dd);_,prices,atoms=catalogue(K,3,1);s=InverseDAG(K,d,prices,atoms,tree=FastTree(atoms,d));roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots);inv.native_cuts(d)
 cases=[(k,a,[p for p,e,_ in fac for _ in range(e)]) for k,a,fac in map(json.loads,(ROOT/'dag3'/'combined-factors135.jsonl').read_text().splitlines()) if all(ok for _,_,ok in fac) and math.prod(e+1 for _,e,_ in fac)<=2048]
 pool=SplitPool(.3,400)
 for _,_,fs in cases:pool.seed_divisors(fs)
 x=DAG8(K,d,prices,atoms,s.tree,pool=pool);x.inv=inv;x.ancestor_index=SeededIncidence(s.tree,pool,K);x.limit=40000
 print('setup',time.monotonic()-start,flush=True)
 for n,t in [(60273556255291525561533250606132687,224),(125150181925978212640000315349110657,226),(60273556255291525561533250606132687,225),(125150181925978212640000315349110657,227),(60273556255291525561533250606132687,226),(125150181925978212640000315349110657,228)]:
  print(n,t,x.check(n,t,1),dict(x.stats),flush=True)
  claims=[[n,kind,t,x.methods[n,kind]] for (n,kind),t in x.proofs.items()];used={n:x.used[n] for n,kind,t,m in claims if m in ('heavygraph','full')}
  Path(sys.argv[1] if len(sys.argv)>1 else 'target11.json').write_text(json.dumps(dict(claims=claims,factors=sorted(used.items())),separators=(',',':')))

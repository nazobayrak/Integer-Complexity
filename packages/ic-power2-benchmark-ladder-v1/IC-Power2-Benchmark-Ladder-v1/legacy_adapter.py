"""Historical search APIs, not new arithmetic. No prior negative bound seeds."""
import json,sys,time,tempfile,subprocess
from pathlib import Path
root=Path(sys.argv[1]).resolve();v=int(sys.argv[2]);k=int(sys.argv[3]);out=Path(sys.argv[4]);limit=int(sys.argv[5]);seconds=float(sys.argv[6]);small=Path(sys.argv[7]) if len(sys.argv)>7 else None
n=1<<k;t=2*k-1;st=time.monotonic()
if v==8:
 sys.path.insert(0,str(root/'dag8'));from dag8 import DAG8,SplitPool
 from mixed import catalogue
 from extension5 import InverseBound
 from tables import root3
 with tempfile.TemporaryDirectory() as d:
  d=Path(d);_,prices,atoms=catalogue(t,3,1);s=DAG8(t,d,prices,atoms,pool=SplitPool(.08,300),atommap=dict(atoms));s.inv=InverseBound(prices,t,[root3(3**i) for i in range(t+1)]);s.inv.native_cuts(d);s.limit=limit
  setup=time.monotonic()-st; print('SETUP',setup,flush=True);start=time.monotonic();a=s.check(n,t,0);elapsed=time.monotonic()-start
  data={'claims':[[x,m,b,s.methods[x,m]] for (x,m),b in s.proofs.items()], 'factors':list(s.used.items()),'stats':dict(s.stats)}
elif v==15:
 sys.path.insert(0,str(root/'dag14/v15'));from frontier15 import Wide,Reuse,Counter;from hybrid_fast import Solver
 # Bypass frontier-specific initializers which load prior Q claims/factor hints.
 s=Wide.__new__(Wide);Solver.__init__(s,t,128,str(small));s.atommap={f:c for _,_,A in s.blocks for f,c in A};s.hitcache={};s.incidence=Counter();s.cap=seconds;s.no={};s.yes={};s.unknown=set();s.ancestors=[];s.stats=Counter();s.used={};s.extra={};s.seed=set()
 setup=time.monotonic()-st;print('SETUP',setup,flush=True);s.start=time.monotonic();a=s.possible(n,t);elapsed=time.monotonic()-s.start
 data={'negative':s.no,'used':s.used,'unknown':sorted(s.unknown),'counts':s.counts,'stats':dict(s.stats)}
else:raise ValueError(v)
data.update(n=n,budget=t,answer='NO' if a is False else 'YES' if a is True else 'UNKNOWN',setup_seconds=setup,search_seconds=elapsed)
out.write_text(json.dumps(data,default=str));print('RESULT',data['answer'],flush=True);sys.exit(0 if a is False else 2)

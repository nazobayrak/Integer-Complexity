"""Paired search-only comparison with shared immutable setup; caches cold each run."""
import json,time,tempfile,sys
from pathlib import Path
from engine3 import Ctx,Search
from engine import Context,Search as V2
from bounds import Residues

def run(k):
 with tempfile.TemporaryDirectory() as d:
    c=Ctx(k,Path(d),True);res=c.res;setup=dict(c.stats);results=[]
    for mode in ('v2','modular','full','full','modular','v2'):
        Ctx.base.cache_clear();Context.base.cache_clear();Context.atom_hits.cache_clear();Context.factor.cache_clear();Residues.lower.cache_clear();c.stats.clear();c.res=None if mode=='v2' else res
        s=V2(c,'add') if mode=='v2' else Search(c,mode=='full');t=time.perf_counter();h=s.prove(1<<k,2*k);elapsed=time.perf_counter()-t
        result=dict(mode=mode,lower=h,seconds=elapsed,rows=len(s.rows),addrows=len(getattr(s,'addrows',{})),**c.stats);results.append(result);print(result,flush=True)
    return dict(k=k,setup=setup,runs=results)
if __name__=='__main__':Path(sys.argv[2]).write_text(json.dumps(run(int(sys.argv[1])),indent=2)+'\n')

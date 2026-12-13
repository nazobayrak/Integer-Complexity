"""Shared proof DAG across a batch of frontier roots. No old unverified
negative claims imported. Replay the entire returned shard together."""
import json,sys,time,math,tempfile
from pathlib import Path
from bisect import bisect_left
from dag8 import DAG8,ROOT,SplitPool
from inverse6 import InverseDAG
from mixed import catalogue
from extension5 import InverseBound
from tables import root3
from pivot import IncrementalPivot
from incidence8 import SeededIncidence
from fastindex8 import FastTree

def main():
    K=280;start=time.monotonic()
    with tempfile.TemporaryDirectory() as dd:
        d=Path(dd);_,prices,atoms=catalogue(K,3,1);s=InverseDAG(K,d,prices,atoms,tree=FastTree(atoms,d));roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots);inv.native_cuts(d)
        cases=[(k,a,[p for p,e,_ in fac for _ in range(e)]) for k,a,fac in map(json.loads,(ROOT/'dag3'/'combined-factors135.jsonl').read_text().splitlines()) if all(ok for _,_,ok in fac) and math.prod(e+1 for _,e,_ in fac)<=2048]
        pool=SplitPool(.7,400)
        for _,_,fs in cases:pool.seed_divisors(fs)
        index=SeededIncidence(s.tree,pool,K);x=DAG8(K,d,prices,atoms,s.tree,pool=pool);x.inv=inv;x.ancestor_index=index
        print('setup',time.monotonic()-start,'seed atom incidences',index.seed_atoms,flush=True)
        wanted=[tuple(map(int,a.split(','))) for a in sys.argv[1:]] or [(k,a) for k,a,fs in cases if a!=1]+[(135,1)]
        results=[];out=[]
        for k,a in wanted:
            fs=next(fs for j,b,fs in cases if (j,b)==(k,a));B=(1<<k)-a;g=IncrementalPivot(B,fs);H=2*k-s.C[a]
            W={f:(s.C[f] if f<len(s.C) else max(x.lb(f,1),inv.lower(f))) for f in g.ds[1:-1]}
            dead=set();t=time.monotonic();rounds=0;oldstats=x.stats.copy();oldfac=pool.calls;oldto=pool.timeouts;x.limit=x.stats['expanded']+12000;initial,_=g.solve(W.__getitem__)
            while True:
                dist,path=g.solve(W.__getitem__)
                if dist>=H:break
                opts=[f for f in set(path) if f not in dead]
                if not opts:break
                f=min(opts,key=lambda f:(W[f]-3*math.log(f,3),f.bit_length(),f));old=W[f];cap=min(old+1,bisect_left(roots,f)+10,K)
                new=x.lower(f,cap,1,old) if cap>old else old
                if new<=old:dead.add(f)
                else:W[f]=new
                rounds+=1
            r=dict(k=k,A=a,initial=initial,bound=dist,goal=H,rounds=rounds,seconds=time.monotonic()-t,live_factor_calls=pool.calls-oldfac,timeouts=pool.timeouts-oldto,stats=dict(x.stats-oldstats));results.append(r);print(r,flush=True)
            out.append(dict(k=k,A=a,fs=fs,weights=sorted(W.items()),bound=dist,claims=[],factors=[]))
            claims=[[n,kind,t,x.methods[n,kind]] for (n,kind),t in x.proofs.items()];used={n:x.used[n] for n,kind,t,m in claims if m in ('heavygraph','full')}
            # Shard format: first entry carries union of claims, all entries
            # must be replayed together; the driver explodes only to temp files.
            out[0]['claims']=claims;out[0]['factors']=sorted(used.items())
            Path('batch8-cases.json').write_text(json.dumps(out,separators=(',',':')));Path('batch8-results.json').write_text(json.dumps(results,indent=2))
if __name__=='__main__':main()

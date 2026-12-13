"""Paired frontier benchmark; unresolved cases are diagnostic."""
import time,tempfile,json,sys
from pathlib import Path
from math import prod,log
from bisect import bisect_left
from heavy7 import HeavyDAG,SplitPool,ROOT
from inverse6 import InverseDAG
from mixed import catalogue
from extension5 import InverseBound
from tables import root3
from pivot import IncrementalPivot

def main():
    K=280;t=time.monotonic()
    with tempfile.TemporaryDirectory() as d:
        d=Path(d);_,prices,atoms=catalogue(K,3,1);s=InverseDAG(K,d,prices,atoms);print('shared setup',time.monotonic()-t,flush=True)
        roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots);inv.native_cuts(d)
        cases=[(k,a,fac) for k,a,fac in map(json.loads,(ROOT/'dag3'/'combined-factors135.jsonl').read_text().splitlines()) if all(ok for _,_,ok in fac) and prod(e+1 for _,e,_ in fac)<=2048]
        wanted=[tuple(map(int,x.split(','))) for x in sys.argv[1:]] or [(135,1),(136,15),(136,21),(140,9)]
        rows=[];pool=SplitPool(.06,400)
        for k,a in wanted:
            row=next((r for r in cases if r[:2]==(k,a)),None)
            if row is None:continue
            _,_,fac=row;fs=[p for p,e,_ in fac for _ in range(e)];B=(1<<k)-a;g=IncrementalPivot(B,fs);H=2*k-s.C[a];pool.seed_divisors(fs)
            W0={f:(s.C[f] if f<len(s.C) else max(bisect_left(s.M,f),min(K,bisect_left(roots,f)+3,s.affine_price(f)),inv.lower(f))) for f in g.ds[1:-1]}
            for mode in ('v6','v7','v7-anchor'):
                g=IncrementalPivot(B,fs);W=W0.copy();x=InverseDAG(K,d,prices,atoms,s.tree) if mode=='v6' else HeavyDAG(K,d,prices,atoms,s.tree,pool=pool);x.limit=12000;dead=set();t=time.monotonic();rounds=0;start=pool.calls;timeouts=pool.timeouts
                if mode=='v7-anchor':
                    from anchor7 import Anchors
                    x.anchor=Anchors(x)
                    for f in W:W[f]=max(W[f],x.anchor.lower(f))
                initial,_=g.solve(W.__getitem__)
                while True:
                    dist,path=g.solve(W.__getitem__)
                    if dist>=H:break
                    opts=[f for f in set(path) if f not in dead]
                    if not opts:break
                    f=min(opts,key=lambda f:(W[f]-3*log(f,3),f.bit_length(),f));old=W[f];cap=min(old+1,bisect_left(roots,f)+(7 if mode=='v6' else 10),K)
                    new=x.lower(f,cap,1,old) if cap>old else old
                    if new<=old:dead.add(f)
                    else:W[f]=new
                    rounds+=1
                r=dict(k=k,A=a,mode=mode,initial=initial,bound=dist,goal=H,rounds=rounds,seconds=time.monotonic()-t,live_factor_calls=pool.calls-start,timeouts=pool.timeouts-timeouts,stats=dict(x.stats));rows.append(r);print(r,flush=True)
                if mode!='v6':
                    claims=[[n,kind,t,x.methods[n,kind]] for (n,kind),t in x.proofs.items()];used={n:x.used[n] for n,kind,t,m in claims if m=='heavy'}
                    Path(f'case-{k}-{a}'+('-anchor' if x.anchor else '')+'.json').write_text(json.dumps(dict(k=k,A=a,fs=fs,weights=sorted(W.items()),claims=claims,factors=sorted(used.items()),bound=dist,anchors=sorted(x.anchor.proofs.items()) if x.anchor else []),separators=(',',':')))
                Path('bench7.json').write_text(json.dumps(rows,indent=2))
if __name__=='__main__':main()

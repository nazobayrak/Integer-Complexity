"""Same frontier query, shared setup, cold logical caches, fixed expansion cap."""
import time,tempfile,json
from pathlib import Path
from math import prod
from bisect import bisect_left
from inverse6 import InverseDAG,ROOT
from mixed import catalogue
from extension5 import InverseBound
from tables import root3
from pivot import IncrementalPivot
from bounds4 import Residues

def main():
    K=280;t=time.monotonic()
    with tempfile.TemporaryDirectory() as d:
        d=Path(d);_,prices,atoms=catalogue(K,3,1);s=InverseDAG(K,d,prices,atoms);print('shared setup',time.monotonic()-t,flush=True)
        t=time.monotonic();res=Residues(K,d);print('modular setup',time.monotonic()-t,flush=True)
        roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots);inv.native_cuts(d)
        k,a,fac=next(row for row in map(json.loads,(ROOT/'dag3'/'combined-factors135.jsonl').read_text().splitlines()) if row[:2]==[135,1]);fs=[p for p,e,_ in fac for _ in range(e)];B=(1<<k)-a;g=IncrementalPivot(B,fs);H=2*k-s.C[a]
        W0={f:(s.C[f] if f<len(s.C) else max(bisect_left(s.M,f),min(K,bisect_left(roots,f)+3,s.affine_price(f)),inv.lower(f))) for f in g.ds[1:-1]};rows=[]
        for use in (False,True):
            g=IncrementalPivot(B,fs);W=W0.copy();x=InverseDAG(K,d,prices,atoms,s.tree);x.res=res if use else None;x.limit=5000;dead=set();t=time.monotonic();rounds=0
            if use:
                for f in W:W[f]=max(W[f],res.lower(f,1))
            initial,_=g.solve(W.__getitem__)
            while True:
                dist,path=g.solve(W.__getitem__)
                if dist>=H:break
                opts=[f for f in set(path) if f not in dead]
                if not opts:break
                f=min(opts,key=lambda f:(f.bit_length(),f));old=W[f];cap=min(old+(H-dist+path.count(f)-1)//path.count(f),bisect_left(roots,f)+7,K)
                new=x.lower(f,cap,1,old) if cap>old else old
                if new<=old:dead.add(f)
                else:W[f]=new
                rounds+=1
            row=dict(modular=use,initial=initial,bound=dist,goal=H,rounds=rounds,seconds=time.monotonic()-t,stats=dict(x.stats));rows.append(row);print(row,flush=True)
        Path('compare6.json').write_text(json.dumps(rows,indent=2))
if __name__=='__main__':main()

import time,json,tempfile,resource
from pathlib import Path
from math import prod
from bisect import bisect_left
from inverse6 import InverseDAG,ROOT
from mixed import catalogue
from extension5 import InverseBound
from tables import root3
from pivot import IncrementalPivot

def main():
    K=280;t=time.monotonic()
    with tempfile.TemporaryDirectory() as d:
        d=Path(d);_,prices,atoms=catalogue(K,3,1);print('catalogue',len(prices),len(atoms),time.monotonic()-t,flush=True)
        s=InverseDAG(K,d,prices,atoms);print('index setup',time.monotonic()-t,'RSS',resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,flush=True)
        roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots);inv.native_cuts(d)
        rows=[];source=ROOT/'dag3'/'combined-factors135.jsonl'
        cases=[(k,a,fac) for k,a,fac in map(json.loads,source.read_text().splitlines()) if k in (135,140) and a in (1,9,15,21) and all(ok for _,_,ok in fac) and prod(e+1 for _,e,_ in fac)<=2048]
        cases.sort(key=lambda row:(row[1]==1,prod(e+1 for _,e,_ in row[2])))
        for k,a,fac in cases:
            B=(1<<k)-a;fs=[p for p,e,_ in fac for _ in range(e)];g=IncrementalPivot(B,fs);H=2*k-s.C[a]
            W={f:(s.C[f] if f<len(s.C) else max(bisect_left(s.M,f),min(K,bisect_left(roots,f)+3,s.affine_price(f)),inv.lower(f))) for f in g.ds[1:-1]}
            baseline,_=g.solve(W.__getitem__);t0=time.monotonic();start=s.stats.copy();dead=set();rounds=0;s.limit=s.stats['expanded']+5000
            while True:
                dist,path=g.solve(W.__getitem__)
                if dist>=H:break
                opts=[f for f in set(path) if f not in dead]
                if not opts:break
                f=min(opts,key=lambda f:(f.bit_length(),f));old=W[f];need=old+(H-dist+path.count(f)-1)//path.count(f);cap=min(need,bisect_left(roots,f)+7,K)
                new=s.lower(f,cap,1,old) if cap>old else old
                if new<=old:dead.add(f)
                else:W[f]=new
                rounds+=1
            r=dict(k=k,A=a,baseline=baseline,bound=dist,target=H,rounds=rounds,seconds=time.monotonic()-t0,stats=dict(s.stats-start));rows.append(r);print(r,flush=True)
            Path('bench6-partial.json').write_text(json.dumps(rows,indent=2))
            if dist>=H and baseline<H:
                Path(f'case-{k}-{a}.json').write_text(json.dumps(dict(k=k,A=a,fs=fs,weights=sorted(W.items()),claims=[[n,kind,t] for (n,kind),t in s.proofs.items()]),separators=(',',':')))
        print('TOTAL',dict(s.stats),flush=True)
if __name__=='__main__':main()

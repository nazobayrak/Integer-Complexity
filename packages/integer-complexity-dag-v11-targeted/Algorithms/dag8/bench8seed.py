import sys,json,time,tempfile,math
from pathlib import Path
from collections import Counter
from bisect import bisect_left
from dag8 import DAG8,ROOT,SplitPool,HeavyDAG
from inverse6 import InverseDAG
from mixed import catalogue
from extension5 import InverseBound
from tables import root3
from pivot import IncrementalPivot

def main():
    K=280;start=time.monotonic()
    with tempfile.TemporaryDirectory() as dd:
        d=Path(dd);_,prices,atoms=catalogue(K,3,1);s=InverseDAG(K,d,prices,atoms);roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots);inv.native_cuts(d);atommap=dict(atoms);assert len(atommap)==len(atoms)
        print('setup',time.monotonic()-start,flush=True)
        cases=[(k,a,fac) for k,a,fac in map(json.loads,(ROOT/'dag3'/'combined-factors135.jsonl').read_text().splitlines()) if all(ok for _,_,ok in fac) and math.prod(e+1 for _,e,_ in fac)<=2048]
        wanted=[tuple(map(int,x.split(','))) for x in sys.argv[1:]] or [(135,1),(138,9),(139,9)]
        from incidence8 import SeededIncidence
        seed=SplitPool(.06,400)
        for _,_,fac0 in cases:seed.seed_divisors([p for p,e,_ in fac0 for _ in range(e)])
        t0=time.monotonic();index=SeededIncidence(s.tree,seed,K)
        print('seed index setup',time.monotonic()-t0,'core divisors',index.seed_cores,'stored incidences',index.seed_atoms,flush=True)
        rows=[]
        for k,a in wanted:
            _,_,fac=next(r for r in cases if r[:2]==(k,a));fs=[p for p,e,_ in fac for _ in range(e)];B=(1<<k)-a;g=IncrementalPivot(B,fs);H=2*k-s.C[a]
            W0={f:(s.C[f] if f<len(s.C) else max(bisect_left(s.M,f),min(K,bisect_left(roots,f)+3,s.affine_price(f)),inv.lower(f))) for f in g.ds[1:-1]}
            for mode in ('v8','v8-seed'):
                pool=SplitPool(.06,400)
                for _,_,fac0 in cases:pool.seed_divisors([p for p,e,_ in fac0 for _ in range(e)])
                g=IncrementalPivot(B,fs);W=W0.copy();x=HeavyDAG(K,d,prices,atoms,s.tree,pool=pool) if mode=='v7' else DAG8(K,d,prices,atoms,s.tree,pool=pool,atommap=atommap,mode='full' if mode=='v8-full' else 'hybrid');x.limit=12000
                if mode!='v7':x.inv=inv
                if mode=='v8-seed':
                    index.pool=pool;x.ancestor_index=index
                dead=set();t=time.monotonic();rounds=0;initial,_=g.solve(W.__getitem__)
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
                r=dict(k=k,A=a,mode=mode,initial=initial,bound=dist,goal=H,rounds=rounds,seconds=time.monotonic()-t,live_factor_calls=pool.calls,timeouts=pool.timeouts,stats=dict(x.stats));rows.append(r);print(r,flush=True)
                if mode!='v7':
                    claims=[[n,kind,t,x.methods[n,kind]] for (n,kind),t in x.proofs.items()];used={n:x.used[n] for n,kind,t,m in claims if m in ('heavygraph','full')}
                    Path(f'case-{k}-{a}-{mode}.json').write_text(json.dumps(dict(k=k,A=a,fs=fs,weights=sorted(W.items()),claims=claims,factors=sorted(used.items()),bound=dist),separators=(',',':')))
                Path('bench8seed.json').write_text(json.dumps(rows,indent=2))
if __name__=='__main__':main()

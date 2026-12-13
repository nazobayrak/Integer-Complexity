"""Independent replay: scan atom divisibility linearly, check all sum/product obligations."""
from pathlib import Path
import sys,json,subprocess,tempfile,time
from bisect import bisect_left
from math import prod
from collections import Counter
from inverse6 import ROOT
from mixed import catalogue
from extension5 import InverseBound,small_dp
from tables import maximum,root3
from pivot import full_distance
from widebase import eligible,witness_rows
from factor5 import FactorPool
from primes4 import lucas

def need(x,msg):
    if not x:raise ValueError(msg)

def main():
    start=time.monotonic();paths=list(map(Path,sys.argv[1:]));cases=[json.loads(p.read_text()) for p in paths];K=max(2*c['k'] for c in cases)
    with tempfile.TemporaryDirectory() as wd:
        wd=Path(wd);stats=Counter();pool=FactorPool(stats);ps={p for c in cases for p in c['fs']};witness_path=Path(__file__).with_name("lucas6.json");w=json.loads(witness_path.read_text()) if witness_path.exists() else None
        if not isinstance(w,list):w=witness_rows(ps,pool.factor)
        witnesses=w
        (wd/'w').write_text(''.join(' '.join(map(str,row))+'\n' for row in w));prime=lucas(wd/'w',wd/'p');need(all(prime(p) for p in ps),'prime')
        for c in cases:need(prod(c['fs'])==(1<<c['k'])-c['A'],'factor product')
        print('prime witnesses',len(w),'elapsed',time.monotonic()-start,flush=True)
        _,prices,atoms=catalogue(K,3,1);M=[maximum(i) for i in range(K+1)];C=small_dp(512);roots=[root3(3**i) for i in range(K+1)];inv=InverseBound(prices,K,roots,True)
        claims={}
        for c in cases:
            for n,kind,t in c['claims']:claims[n,kind]=max(t,claims.get((n,kind),0))
        targets=[(n,t) for (n,kind),t in claims.items() if kind!=1];target_ids={nt:i for i,nt in enumerate(targets)};hits=[[] for _ in targets];inp=wd/'scan.in';exe=wd/'scan'
        subprocess.run(['g++','-O3','-std=c++17',Path(__file__).with_name('linear6.cpp'),'-o',exe,'-lgmpxx','-lgmp'],check=True)
        with inp.open('w') as f:
            print(len(atoms),len(targets),file=f)
            for a,b in sorted(atoms):print(a,b,file=f)
            for n,t in targets:print(n,t,file=f)
        with inp.open() as f:raw=subprocess.check_output([exe],stdin=f,text=True)
        for line in raw.splitlines():
            i,a,b=map(int,line.split());n,t=targets[i]
            if eligible(n,t,a,b):hits[i].append((a,b))
        print('linear scan targets',len(targets),'raw hits',len(raw.splitlines()),'elapsed',time.monotonic()-start,flush=True)
        def price(n):
            if n==1:return 1
            m=K+1;z=0
            while True:
                m=min(m,prices.get(n,K+1)+z)
                if n%3:break
                n//=3;z+=3
            return m
        done={};sums=products=0
        def no(n,t):
            if t<1 or n>M[t]:return True
            if n<len(C):return C[n]>t
            if done.get((n,0),-1)>=t:return True
            return (t<=3 or 3**(t-3)<=n**3) and price(n)>t
        for (n,kind),t in sorted(claims.items()):
            need(1<=t<=K and kind in (0,1,2) and n>=2,'claim domain')
            if kind!=2:
                # Independently compute width by taking the union of all
                # feasible leaf-budget splits, without relying on early break.
                w=max([0]+[min(M[i],n//2) for i in range(1,t) if 2*M[t-i]>=n and M[i]+M[t-i]>=n]);need(w<len(C),'width')
                for a in range(1,w+1):
                    sums+=1;need(no(n-a,t-C[a]),('sum',n,t,a))
            if kind!=1:
                need(t<=6 or 3**(t-6)<=n**3,('coverage',n,t))
                for a,b in hits[target_ids[n,t]]:
                    products+=1;need(no(n//a,t-b),('product',n,t,a))
            done[n,kind]=t
        for c,p in zip(cases,paths):
            weights=dict(c['weights']);k,a=c['k'],c['A'];n=(1<<k)-a
            for f,h in weights.items():
                baseline=C[f] if f<len(C) else max(bisect_left(M,f),min(K,bisect_left(roots,f)+3,price(f)),inv.lower(f))
                need(h<=max(baseline,done.get((f,0),-1)+1,done.get((f,1),-1)+1),('weight',f,h,baseline))
            dist,edges=full_distance(n,c['fs'],weights.__getitem__);need(dist+C[a]>=2*k,('unresolved',k,a,dist));print('VERIFIED',k,a,'product lower',dist,'total',dist+C[a],'edges',edges,flush=True)
        print('verified claims',len(done),'sum checks',sums,'product checks',products,'seconds',time.monotonic()-start,flush=True)
        Path('lucas6.json').write_text(json.dumps(witnesses))
if __name__=='__main__':main()

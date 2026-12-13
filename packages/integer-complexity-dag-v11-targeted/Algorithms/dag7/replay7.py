"""Replay v7 with full divisor enumeration and independent linear atom scan.
Only anchor-free certificates are accepted here. Prior catalogue completeness
is the same mathematical dependency as v6.
"""
import sys,json,tempfile,time,subprocess,math
from pathlib import Path
from collections import Counter
from itertools import product
from bisect import bisect_left,bisect_right
from heavy7 import ROOT
from mixed import catalogue
from extension5 import InverseBound,small_dp
from tables import maximum,root3
from pivot import full_distance
from widebase import eligible,witness_rows
from factor5 import FactorPool
from primes4 import lucas

def need(x,msg):
    if not x:raise ValueError(msg)
def divs(fs):return sorted(math.prod(v) for v in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())))

def main():
    start=time.monotonic();paths=list(map(Path,sys.argv[1:]));cases=[json.loads(p.read_text()) for p in paths];K=280
    need(all(not c.get('anchors') for c in cases),'anchor-dependent certificate not supported')
    with tempfile.TemporaryDirectory() as tmp:
        wd=Path(tmp);ps=set();fsrows={};claims={}
        for c in cases:
            ps.update(c['fs']);need(math.prod(c['fs'])==(1<<c['k'])-c['A'],'outer factor product')
            for n,fs in c['factors']:
                need(math.prod(fs)==n,'inner factor product');ps.update(fs);fsrows[n]=fs
            for n,kind,t,m in c['claims']:
                if (n,kind) not in claims or t>claims[n,kind][0]:claims[n,kind]=(t,m)
        wpath=Path(__file__).with_name('lucas7.json')
        if wpath.exists():w=json.loads(wpath.read_text())
        else:w=witness_rows(ps,FactorPool(Counter()).factor)
        (wd/'w').write_text(''.join(' '.join(map(str,row))+'\n' for row in w));prime=lucas(wd/'w',wd/'p');need(all(prime(p) for p in ps),'prime coverage');wpath.write_text(json.dumps(w));print('prime coverage passed',len(ps),flush=True)
        _,prices,atoms=catalogue(K,3,1);M=[maximum(i) for i in range(K+1)];p3=[3**i for i in range(K+1)];C=small_dp(512);roots=[root3(x) for x in p3];inv=InverseBound(prices,K,roots,True);INF=10**9
        A=[INF,INF]+[min(C[a]+C[n-a] for a in range(1,n//2+1)) for n in range(2,len(C))];P=[INF,INF]+[min([INF]+[C[a]+C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0]) for n in range(2,len(C))]
        targets=[(n,t) for (n,kind),(t,m) in claims.items() if kind!=1];target_ids={nt:i for i,nt in enumerate(targets)};hits=[[] for _ in targets];inp=wd/'scan.in';exe=wd/'scan'
        subprocess.run(['g++','-O3','-std=c++17',ROOT/'dag6'/'linear6.cpp','-o',exe,'-lgmpxx','-lgmp'],check=True)
        with inp.open('w') as f:
            print(len(atoms),len(targets),file=f)
            for a,b in sorted(atoms):print(a,b,file=f)
            for n,t in targets:print(n,t,file=f)
        with inp.open() as f:raw=subprocess.check_output([exe],stdin=f,text=True)
        for line in raw.splitlines():
            i,a,b=map(int,line.split());n,t=targets[i]
            if eligible(n,t,a,b):hits[i].append((a,b))
        print('linear scan targets',len(targets),'raw hits',len(raw.splitlines()),'seconds',time.monotonic()-start,flush=True)
        from functools import cache
        @cache
        def price(n):
            if n==1:return 1
            m=K+1;z=0
            while True:
                m=min(m,prices.get(n,K+1)+z)
                if n%3:return m
                n//=3;z+=3
        @cache
        def floorlog(n):return bisect_right(p3,n**3)-1
        done={};counts=Counter()
        def no(n,t,kind=0):
            if t<1 or n>M[t]:return True
            if n<len(C):return (C,A,P)[kind][n]>t
            if done.get((n,kind),-1)>=t or done.get((n,0),-1)>=t:return True
            return (t<=3 or 3**(t-3)<=n**3) and price(n)>t
        for (n,kind),(t,method) in sorted(claims.items()):
            need(1<=t<=K and kind in (0,1,2) and n>=2,'claim domain')
            if kind!=2:
                w=max([0]+[min(M[i],n//2) for i in range(1,t) if 2*M[t-i]>=n and M[i]+M[t-i]>=n]);need(w<len(C),'width')
                for a in range(1,w+1):
                    counts['sums']+=1;need(no(n-a,t-C[a]),('sum',n,t,a))
            if kind!=1:
                if method=='atom':need(t<=6 or 3**(t-6)<=n**3,('atom coverage',n,t))
                else:need(method=='heavy' and (t<9 or 3**(t-9)<n**3) and n in fsrows,('heavy coverage',n,t))
                for a,b in hits[target_ids[n,t]]:
                    counts['atom_checks']+=1;need(no(n//a,t-b),('atom',n,t,a))
                if method=='heavy':
                    counts['heavy_claims']+=1
                    for a in divs(fsrows[n]):
                        if a<2:continue
                        b=n//a
                        if a>b:break
                        # Independently enumerate the entire feasible budget interval
                        # for two atoms of defect >3. Constructive caps safe by optimality.
                        Ua=C[a] if a<len(C) else price(a);Ub=C[b] if b<len(C) else price(b)
                        for j in range(floorlog(a)+4,min(Ua,t-floorlog(b)-4)+1):
                            if Ub<floorlog(b)+4:continue
                            counts['heavy_budgets']+=1
                            need(no(a,j,1) or no(b,min(Ub,t-j),1),('heavy pair',n,t,a,j))
            done[n,kind]=t
        for c in cases:
            weights=dict(c['weights']);k,a=c['k'],c['A'];n=(1<<k)-a
            for f,h in weights.items():
                baseline=C[f] if f<len(C) else max(bisect_left(M,f),min(K,bisect_left(roots,f)+3,price(f)),inv.lower(f))
                need(h<=max(baseline,done.get((f,0),-1)+1,done.get((f,1),-1)+1),('weight',f,h,baseline))
            dist,edges=full_distance(n,c['fs'],weights.__getitem__);need(dist>=c['bound'],('bound',k,a,dist));print('VERIFIED',k,a,'product lower',dist,'total',dist+C[a],'edges',edges,'excludes',dist+C[a]>=2*k,flush=True)
        print('verified claims',len(done),'counts',dict(counts),'seconds',time.monotonic()-start,flush=True)
if __name__=='__main__':main()

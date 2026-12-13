"""Replay v7 with full divisor enumeration and independent linear atom scan.
Only anchor-free certificates are accepted here. Prior catalogue completeness
is the same mathematical dependency as v6.
"""
import sys,json,tempfile,time,subprocess,math
from pathlib import Path
from collections import Counter
from functools import cache
from itertools import product
from bisect import bisect_left,bisect_right
from dag8 import ROOT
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
    start=time.monotonic();paths=list(map(Path,sys.argv[1:]));cases=[]
    for p in paths:
        c=json.loads(p.read_text());cases.extend(c if isinstance(c,list) else [c])
    K=280
    need(all(not c.get('anchors') for c in cases),'anchor-dependent certificate not supported')
    with tempfile.TemporaryDirectory() as tmp:
        wd=Path(tmp);ps=set();fsrows={};claims={}
        for c in cases:
            if 'fs' in c:
                ps.update(c['fs']);need(math.prod(c['fs'])==(1<<c['k'])-c['A'],'outer factor product')
            for n,fs in c['factors']:
                need(math.prod(fs)==n,'inner factor product');ps.update(fs);fsrows[n]=fs
            for n,kind,t,m in c['claims']:
                if (n,kind) not in claims or t>claims[n,kind][0]:claims[n,kind]=(t,m)
        wpath=Path(__file__).with_name('lucas8.json')
        w=json.loads(wpath.read_text()) if wpath.exists() else []
        known={row[0]:row for row in w};missing={p for p in ps if p>=2**32 and p not in known}
        if missing:
            known.update({row[0]:row for row in witness_rows(missing,FactorPool(Counter()).factor)})
        w=[known[p] for p in sorted(known)]
        (wd/'w').write_text(''.join(' '.join(map(str,row))+'\n' for row in w));prime=lucas(wd/'w',wd/'p');need(all(prime(p) for p in ps),'prime coverage');wpath.write_text(json.dumps(w));print('prime coverage passed',len(ps),flush=True)
        _,prices,atoms=catalogue(K,3,1);M=[maximum(i) for i in range(K+1)];p3=[3**i for i in range(K+1)];C=small_dp(512);roots=[root3(x) for x in p3];inv=InverseBound(prices,K,roots,True);inv.lower=cache(inv.lower);INF=10**9
        A=[INF,INF]+[min(C[a]+C[n-a] for a in range(1,n//2+1)) for n in range(2,len(C))];P=[INF,INF]+[min([INF]+[C[a]+C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0]) for n in range(2,len(C))]
        targets=[(n,t) for (n,kind),(t,m) in claims.items() if kind!=1 and m!='full'];target_ids={nt:i for i,nt in enumerate(targets)};hits=[[] for _ in targets];inp=wd/'scan.in';exe=wd/'scan'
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
                low=t<=6 or 3**(t-6)<=n**3
                if method=='atom':need(low,('atom coverage',n,t))
                else:need(method in ('heavygraph','full') and n in fsrows,('graph coverage',n,t))
                if method!='full':
                    for a,b in hits[target_ids[n,t]]:
                        counts['atom_checks']+=1;need(no(n//a,t-b),('atom',n,t,a))
                if method in ('heavygraph','full'):
                    counts['graph_claims']+=1;ds=divs(fsrows[n]);weights={}
                    for f in ds[1:-1]:
                        base=A[f] if f<len(C) else max(bisect_left(M,f),min(floorlog(f)+4,price(f)),inv.lower(f),done.get((f,0),-1)+1,done.get((f,1),-1)+1)
                        if method=='heavygraph':base=max(base,floorlog(f)+4)
                        cap=C[f] if f<len(C) else price(f)
                        weights[f]=base if base<=cap else INF
                    if method=='heavygraph' and (t<9 or 3**(t-9)<n**3):
                        for f in ds[1:-1]:
                            g=n//f
                            if f>g:break
                            counts['heavy_pairs']+=1;need(weights[f]+weights[g]>t,('heavy pair',n,t,f,weights[f],weights[g]))
                    else:
                        dist,edges=full_distance(n,fsrows[n],weights.__getitem__);counts['graph_edges']+=edges;need(dist>t,('full graph',n,t,dist))
            done[n,kind]=t
        for c in cases:
            if 'fs' not in c:
                for n,h in [(60273556255291525561533250606132687,226),(125150181925978212640000315349110657,229)]:
                    need(done.get((n,1),-1)>=h-1,('target',n,h));print('VERIFIED additive lower',n,h,flush=True)
                continue
            weights=dict(c['weights']);k,a=c['k'],c['A'];n=(1<<k)-a
            for f,h in weights.items():
                baseline=C[f] if f<len(C) else max(bisect_left(M,f),min(K,bisect_left(roots,f)+3,price(f)),inv.lower(f))
                need(h<=max(baseline,done.get((f,0),-1)+1,done.get((f,1),-1)+1),('weight',f,h,baseline))
            dist,edges=full_distance(n,c['fs'],weights.__getitem__);need(dist>=c['bound'],('bound',k,a,dist));print('VERIFIED',k,a,'product lower',dist,'total',dist+C[a],'edges',edges,'excludes',dist+C[a]>=2*k,flush=True)
        print('verified claims',len(done),'counts',dict(counts),'seconds',time.monotonic()-start,flush=True)
if __name__=='__main__':main()

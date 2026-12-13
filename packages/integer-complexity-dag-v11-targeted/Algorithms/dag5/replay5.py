"""Replay v3 with independent modular recurrence, full divisor DAG and linear atom scan."""
import sys,json,tempfile,subprocess,time
from pathlib import Path
from collections import Counter
from math import prod,isqrt
from itertools import product
from engine5 import Ctx,need,S,ROOT
from widebase import eligible
from primes4 import lucas
from pivot import full_distance

def replay(data):
    k=data['k'];need(type(k) is int and k>=21,'bad k');start=time.monotonic();counts=Counter()
    with tempfile.TemporaryDirectory() as d:
        d=Path(d);c=Ctx(k,d,data['modular'],data['mode'],True,inverse=data.get('inverse',False))
        (d/'witness').write_text(''.join(' '.join(map(str,r))+'\n' for r in data['lucas']));prime=lucas(d/'witness',d/'large.dat')
        rows={r[0]:r[1:] for r in data['rows']};adds=dict(data['addrows']);need(len(rows)==len(data['rows']) and len(adds)==len(data['addrows']),'duplicate')
        incidence={};checked={};ac={}
        if any(r[1]=='atom' for r in rows.values()):
            (d/'atoms').write_text(''.join(f'{f} {cost}\n' for f,cost in c.atoms if f<=data['n']//2))
            (d/'queries').write_text(''.join(f'{n}\n' for n,r in rows.items() if r[1]=='atom'))
            subprocess.run(['g++','-O3','-std=c++17',Path(__file__).with_name('linear4.cpp'),'-o',d/'linear','-lgmpxx','-lgmp'],check=True)
            for line in subprocess.check_output([d/'linear',d/'atoms',d/'queries'],text=True).splitlines():
                n,*vals=map(int,line.split());need(n not in incidence and len(vals)%2==0,'bad incidence');incidence[n]=list(zip(vals[::2],vals[1::2]))
        extrows=[(n,r[0]-1) for n,r in rows.items() if r[1]=='extended']
        ext={}
        if extrows:
            from extension5 import reference_query
            from mixed import catalogue
            _,prices,_=catalogue(2*k,3,1)
            ext=dict(zip((n for n,t in extrows),reference_query(extrows,prices)))
        def low(n):return max(c.base(n),checked.get(n,0))
        def alow(n):return max(low(n),c.root_bound(n,1),ac.get(n,0))
        def check_add(n,h):
            if c.root_bound(n,1)>=h:counts['modular_sum_skips']+=1;return
            for a in range(1,c.width(n,h-1)+1):
                counts['sum_pairs']+=1;need(low(a)+low(n-a)>=h,('sum',n,h,a))
        for n in sorted(rows.keys()|adds.keys()):
            need(type(n) is int and 2<=n<=data['n'],'bad n')
            if n in adds:
                h=adds[n];need(type(h) is int and 0<h<=2*k,'bad additive h');check_add(n,h);ac[n]=h;counts['addrows']+=1
            if n not in rows:continue
            h,m,*fs=rows[n];need(type(h) is int and 0<h<=2*k and n>S,'bad row')
            if alow(n)<h:check_add(n,h)
            if m=='residue':need(not fs and c.root_bound(n,2)>=h,'bad product residue');counts['modular_product_skips']+=1
            elif m=='atom':
                need(not fs and c.atom_cover(n,h-1),'atom guard')
                for f,cost in incidence[n]:
                    if eligible(n,h-1,f,cost):counts['atom_pairs']+=1;need(cost+low(n//f)>=h,('atom',n,h,f))
            elif m=='extended':
                from extension5 import guard
                need(not fs and guard(n,h-1),'extended guard')
                for f,cost in ext[n].items():
                    counts['extended_pairs']+=1;need(cost+low(n//f)>=h,('extended',n,h,f))
                counts['extended_rows']+=1
            elif m in ('factor','pivot'):
                need(fs and prod(fs)==n and all(prime(p) for p in set(fs)),'bad factorization')
                if m=='pivot':
                    dist,edges=full_distance(n,fs,alow);counts['full_graph_edges']+=edges;need(dist>=h,('graph',n,h,dist))
                else:
                    for choices in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())):
                        a=prod(choices)
                        if 2<=a<=isqrt(n):counts['product_pairs']+=1;need(low(a)+low(n//a)>=h,('product',n,h,a))
            else:raise ValueError(m)
            checked[n]=h;counts['rows']+=1
        need(1<=data['lower']<=data['requested']<=2*k and low(data['n'])>=data['lower'],'missing endpoint');print('VERIFIED',k,dict(counts),'elapsed',round(time.monotonic()-start,4),flush=True)
if __name__=='__main__':replay(json.loads(Path(sys.argv[1]).read_text()))

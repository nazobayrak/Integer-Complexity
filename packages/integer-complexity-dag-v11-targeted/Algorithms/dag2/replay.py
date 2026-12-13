"""Independent proof checker for mixed atom/factor rows.
Regenerates catalogues and exact small table; does not run search or factor.
The --linear option independently enumerates every atom (no GCD-tree logic).
"""
from pathlib import Path
import tempfile,json,sys,time,argparse,subprocess
from math import prod,isqrt
from itertools import product
from collections import Counter
from engine import Context,need,S,eligible
from verify import lucas

def replay(data,linear=False):
    k=data['k'];need(type(k) is int and 21<=k<=127,'bad k');start=time.monotonic()
    with tempfile.TemporaryDirectory() as d:
        d=Path(d);c=Context(k,d,'hybrid' if any(r[2]=='atom' for r in data['rows']) else 'factor',linear,data.get('budgeted',False))
        (d/'witness').write_text(''.join(' '.join(map(str,r))+'\n' for r in data['lucas']))
        prime=lucas(d/'witness',d/'large.dat');checked={};sums=products=atoms=0
        incidence={}
        if linear and any(r[2]=='atom' for r in data['rows']):
            # Independent compiled linear scan: no defect ordering or GCD pruning.
            (d/'atoms').write_text(''.join(f'{f} {cost}\n' for f,cost in c.atoms if f<=2**(k-1)))
            (d/'queries').write_text(''.join(f'{r[0]}\n' for r in data['rows'] if r[2]=='atom'))
            subprocess.run(['g++','-O3','-std=c++17',Path(__file__).with_name('linear.cpp'),'-o',d/'linear'],check=True)
            for line in subprocess.check_output([d/'linear',d/'atoms',d/'queries'],text=True).splitlines():
                n,*vals=map(int,line.split());need(n not in incidence and len(vals)%2==0,'bad incidence');incidence[n]=list(zip(vals[::2],vals[1::2]))

        def low(n):return max(c.base(n),checked.get(n,0))
        for row in sorted(data['rows']):
            n,h,m,*fs=row
            need(type(n) is int and type(h) is int and S<n<=2**k and 0<h<=2*k and n not in checked,'invalid row')
            # All children strictly smaller; already checked, not just claimed.
            for a in range(1,c.width(n,h-1)+1):
                sums+=1;need(low(a)+low(n-a)>=h,('uncovered sum',n,h,a))
            if m=='atom':
                need(not fs and c.atom_cover(n,h-1),'atom guard')
                hits=incidence[n] if linear else c.atom_hits(n,h-1 if c.budgeted else None)
                for f,cost in hits:
                    if c.budgeted and not eligible(n,h-1,f,cost):continue
                    atoms+=1;need(cost+low(n//f)>=h,('uncovered atom',n,h,f,cost))
            elif m=='factor':
                need(fs and prod(fs)==n and all(prime(p) for p in set(fs)),'unproved factors')
                # Independently enumerate divisor exponent tuples.
                for choices in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())):
                    a=prod(choices)
                    if 2<=a<=isqrt(n):
                        products+=1;need(low(a)+low(n//a)>=h,('uncovered product',n,h,a))
            else:raise ValueError('unknown method')
            checked[n]=h
        need(low(2**k)>=2*k,'missing endpoint')
        print(f'VERIFIED k={k} rows={len(checked)} sums={sums} atom_pairs={atoms} product_pairs={products} linear={linear} elapsed={time.monotonic()-start:.3f}s',flush=True)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('file',type=Path);p.add_argument('--linear',action='store_true');a=p.parse_args();replay(json.loads(a.file.read_text()),a.linear)

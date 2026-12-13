"""Independently replay two first-counterexample exterior exclusions.
The numerical product-root bound is unconditional; application to least
counterexamples uses the previously established flattened-root theorem.
No archived lower bounds or probable-prime assertions are used.
"""
import json,tempfile,time
from pathlib import Path
from math import prod
from bisect import bisect_left
from collections import Counter
from itertools import product
from extension5 import InverseBound,small_dp
from mixed import catalogue
from tables import root3,maximum
from pivot import full_distance
from primes4 import lucas
from widebase import need

def main():
    data=json.loads(Path(__file__).with_name('frontier-proof-targets.json').read_text());K=max(2*k for k,a,fs in data['targets']);start=time.monotonic()
    with tempfile.TemporaryDirectory() as d:
        d=Path(d);(d/'w').write_text(''.join(' '.join(map(str,row))+'\n' for row in data['lucas']));prime=lucas(d/'w',d/'p')
        for k,a,fs in data['targets']:need(prod(fs)==(1<<k)-a and all(prime(p) for p in fs),'factor coverage')
        _,prices,_=catalogue(K,3,1);roots=[root3(3**i) for i in range(K+1)];M=[maximum(i) for i in range(K+1)];C=small_dp(512);inv=InverseBound(prices,K,roots,True)
        def low(n):
            if n<len(C):return C[n]
            c=min(K,bisect_left(roots,n)+3);z=0;u=n
            while True:
                c=min(c,z+prices.get(u,K+1))
                if u%3:break
                u//=3;z+=3
            return max(bisect_left(M,n),c)
        for k,a,fs in data['targets']:
            B=(1<<k)-a;ds=sorted(prod(t) for t in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())))
            weights={f:max(low(f),inv.lower(f)) for f in ds[1:-1]}
            dist,edges=full_distance(B,fs,weights.__getitem__);total=dist+C[a];need(total>=2*k,('unresolved',k,a,total))
            print(f'VERIFIED k={k} A={a} C(A)={C[a]} C_times(B)>={dist} total>={total} full_edges={edges}',flush=True)
    print('Elapsed',round(time.monotonic()-start,3),flush=True)
if __name__=='__main__':main()

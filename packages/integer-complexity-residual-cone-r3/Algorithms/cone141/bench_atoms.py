"""Differential raw-hit tests, using a sorted direct scan as the independent oracle."""
import argparse,json,random,time
from atoms import Atoms
from nativeatoms import NativeAtoms
from collections import Counter
from bisect import bisect_right
p=argparse.ArgumentParser();p.add_argument('--start',type=int,default=0);p.add_argument('--end',type=int,default=10000);args=p.parse_args()
r=json.load(open('slice.json'));queries=[(n,h-1,m) for n,h,m,fs in r['rows'] if m in ('atom','heavy')]
b=NativeAtoms();a=b.a;vals=[x[0] for x in a];rng=random.Random(123)
for j in range(50):
    f,c=rng.choice(a);q=rng.randrange(2,2**20);queries.append((f*q,282,'random'))
t=time.monotonic();counts=Counter()
for n,t0,m in queries[args.start:args.end]:
    end=bisect_right(vals,n//2)
    h=tuple((f,c) for f,c in a[:end] if c<=t0-2 and n%f==0)
    g=b.raw(n,t0-2)
    assert h==g,(n,t0,h,g)
    counts[m]+=1
b.close();print('PASS',dict(counts),'elapsed',time.monotonic()-t)

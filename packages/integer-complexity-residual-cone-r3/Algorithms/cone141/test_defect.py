"""Exact cross-backend differential tests: complete certificate and adversarial near-boundary queries."""
import random,json,time
from bisect import bisect_left,bisect_right
from nativeatoms import NativeAtoms,DefectAtoms
from atoms import eligible
r=random.Random(14128);a=[tuple(map(int,l.split())) for l in open('atoms.dat')];queries=[(n,h-1) for n,h,m,fs in json.load(open('slice.json'))['rows'] if m in ('atom','heavy')];random_queries=[]
for j in range(100):
    f,c=r.choice(a);q=r.randrange(2,2**14);n=f*q
    # Find exact minimal t satisfying eligibility for selected f, with c<=t-2.
    lo,hi=0,282
    if not eligible(n,hi,f,c) or c>hi-2:continue
    while lo<hi:
        mid=(lo+hi)//2
        if c<=mid-2 and eligible(n,mid,f,c):hi=mid
        else:lo=mid+1
    for t in (max(0,lo-1),lo,min(282,lo+1)):random_queries.append((n,t))
A=NativeAtoms(a);D=DefectAtoms(a);start=time.monotonic()
for n,t in queries+random_queries:
    ref=tuple((f,c) for f,c in A.raw(n,max(0,t-2)) if c<=t-2 and eligible(n,t,f,c));got=D.hits(n,t,True)
    assert got==ref,(n,t,got,ref)
A.close();D.close();print('PASS',len(queries),'certificate queries',len(random_queries),'near-boundary queries',time.monotonic()-start,'s')

import random, json, time, math
from collections import Counter
from pathlib import Path
from r3 import R3Tables, SmoothAtoms, FactorService
from cone import Tables
from nativeatoms import NativeAtoms,DefectAtoms
from atoms import eligible
from template_sieve import transform,content,activation_price,evaluate,weight
from itertools import product
r=random.Random(14103);start=time.monotonic()
T=R3Tables();B=Tables();ks=list(B.core);assert all(T.core.get(k,-1)==B.core[k] for k in r.sample(ks,20000));assert all(T.low(n)==B.low(n) for n in [r.randrange(1,2**141) for _ in range(5000)])
for _ in range(20000):
    t=r.randrange(1,282);n=r.randrange(2,2*T.M[t]+1);assert T.width(n,t)==B.width(n,t)
print('PASS 20,000 catalogue rows, 5,000 lower bounds, 20,000 widths',flush=True)
# Exact full residual fixture + adversarial threshold queries.
a=[tuple(map(int,l.split())) for l in open('atoms.dat')];queries=[(n,h-1) for n,h,m,fs in json.load(open('slice.json'))['rows'] if m in ('atom','heavy')];random_queries=[]
for j in range(100):
    f,c=r.choice(a);q=r.randrange(2,2**14);n=f*q
    if not eligible(n,282,f,c) or c>280:continue
    lo,hi=0,282
    while lo<hi:
        m=(lo+hi)//2
        if c<=m-2 and eligible(n,m,f,c):hi=m
        else:lo=m+1
    random_queries.extend((n,t) for t in (max(0,lo-1),lo,min(282,lo+1)))
D=DefectAtoms(a);S=SmoothAtoms(a);R=SmoothAtoms(a,defect=False)
for n,t in queries+random_queries:
    ref=D.hits(n,t,True);assert S.hits(n,t,True)==ref;assert tuple((f,c) for f,c in R.raw(n,max(0,t-2)) if c<=t-2 and eligible(n,t,f,c))==ref
D.close();S.close();R.close();print('PASS',len(queries),'certificate queries,',len(random_queries),'boundary queries',flush=True)
# Known-prime product fixture; UNKNOWN never treated as factorization.
ps=[2,3,5,7,11,13,47,139,1009,65537,1000003,1000033,1000037];F=FactorService();ok=0
for _ in range(500):
    fs=sorted(r.choices(ps,k=r.randrange(1,8)));got=F.ask(math.prod(fs),3000)
    if got is not None:assert got==fs;ok+=1
F.close();print('PASS',ok,'complete correct native proposals of 500; remaining UNKNOWN',flush=True)
# Supplied budget-content example and joint-activation strict separation.
P=transform({0:1,1:1,2:1,3:1},[1,1],[1,1]);assert P=={0:16,1:24,2:24,3:36};assert content(P,[1,1],1)==24 and content(P,[1,1],2)==12
P=transform({0:24,1:6,2:4,3:1},[0,0],[1,1]);assert P=={0:35,1:14,2:10,3:4};assert content(P,[1,1],1)==2 and activation_price(P,[1,1],47)==2
for _ in range(300):
    d=r.randrange(1,5);h=[r.randrange(1,4) for i in range(d)];b=[r.randrange(0,3) for i in range(d)];F={m:r.randrange(-4,6) for m in range(1<<d)};S=r.randrange(0,6);P=transform(F,b,h);g=0
    for t in product(*(range(S//w+1) for w in h)):
        cost=sum(w*x for w,x in zip(h,t))
        if cost>S:continue
        n=evaluate(F,[3**(z+w*x) for z,w,x in zip(b,h,t)]);g=math.gcd(g,n-P.get(0,0));p=activation_price(P,h,n);assert p is not None and p<=cost
    assert g==content(P,h,S)
print('PASS 300 exhaustive symbolic budget fixtures and supplied strict-separation examples',flush=True)
print('all tests',time.monotonic()-start,'seconds',flush=True)

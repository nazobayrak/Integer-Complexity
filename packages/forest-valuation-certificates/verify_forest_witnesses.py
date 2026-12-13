#!/usr/bin/env python3
"""Independent exact check of constants and all printed attaining assignments."""
from pathlib import Path
from math import prod
BASE=Path(__file__).resolve().parent

def v3(n):
    assert n>0
    h=0
    while n%3==0:n//=3;h+=1
    return h
assert 8*1024**3<9*997**3
assert (2**77)**3000<3*(2**77-27)**3000
assert 9**1000>8**1000*3**107
assert 9**100000<8**100000*3**10722
assert 9**65000<8**65000*3**6969
assert 513**20<3*486**20
for d in range(1,7):
    c=min(d,5);num=(6 if d<=4 else 7)*c
    assert 513**3000<3**num*(513-d)**3000
for T,A,l,b in [(2**50-1,27,1,34),(2**40-1,1,2,50),(2**32-2,2,3,61),(4*(2**22-1),3,3,46),(6*4095,4,3,28),(63,6,3,12)]:
    assert 3**b<=A*(1+T)**l<3**(b+1)
for name in ('forest_valuation_audit.log','q4_sparse_core_forest_audit.log','q5_sparse_core_forest_audit.log'):
    count=0
    for l in (BASE/name).read_text().splitlines():
        if not l.startswith('mode='):continue
        x=dict(s.split('=',1) for s in l.split());h=int(x['h']);n=int(x['templates']);mode=int(x['mode'])
        if h<0:assert n==0;continue
        p,y,j=[list(map(int,x[k].rstrip(',').split(','))) for k in ('p','y','j')]
        G=int(x['G']);J=int(x.get('J',0));assert G>0 and G%3 and all(k>0 and k%3 for k in y)
        if name=='forest_valuation_audit.log':
            A=2 if mode==1 else 1;d=[1]*len(p)
            if int(x['d2'])>=0:d[int(x['d2'])]=2
        else:
            A=int(x.get('A', [1,1,1,1,2,2,3][mode] if name.startswith('q5') else 0));d=list(map(int,x['d'].rstrip(',').split(',')))
        f=[0]*len(p);B=G*3**J
        for i in reversed(range(len(p))):
            t=y[i]*3**j[i]*prod(f[k] for k in range(i+1,len(p)) if p[k]==i)
            assert t>=d[i] and t+d[i]>512
            f[i]=t+d[i]
            if p[i]<0:B*=f[i]
        assert B%2==A%2 and v3(A+B)==h
        count+=1
    print(name,': verified',count,'attaining assignments')
print('All constants and witness checks passed.')

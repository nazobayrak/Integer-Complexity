from flint import fmpz
from math import prod
import sys
K=129
N=1<<K
M=lambda i:i if i<5 else (1,4,2)[i%3]*3**(i//3-(i%3==1))
cost=[0,1]
splits=[]
fout=open('roots129','w')
for a in range(1,82):
    if a>1:
        c=min(cost[j]+cost[a-j] for j in range(1,a))
        for d in range(2,a):
            if a%d==0:c=min(c,cost[d]+cost[a//d])
        cost.append(c)
    t=257-cost[a]
    n=N-a
    if n>M(t): continue
    fs=[int(p) for p,e in fmpz(n).factor() for _ in range(e)]
    assert prod(fs)==n and all(fmpz(p).is_prime() for p in fs)
    print(a,*fs,file=fout)
    ds={1}
    for p in fs: ds|={x*p for x in ds}
    for x in ds:
        y=n//x
        if 1<x<=y:
            assert y<1<<128
            splits.append((a,x,y,t))
print(len(splits))
with open('pairs','w') as f:
    for row in sorted(splits):print(*row,file=f)

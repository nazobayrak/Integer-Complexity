from flint import fmpz
from pathlib import Path
from math import prod
from time import sleep,monotonic
import sys
while not Path('small').exists():sleep(.2)
cost=Path('small').read_bytes()
U=1<<128
M=[i if i<5 else (1,4,2)[i%3]*3**(i//3-(i%3==1)) for i in range(301)]
facts={}
lower={U:256}
def factor(n):
    if n not in facts:
        fs=sorted(int(p) for p,e in fmpz(n).factor() for _ in range(e))
        assert prod(fs)==n
        facts[n]=fs
    return facts[n]
def require(n,t):
    if t<1 or n>M[t] or lower.get(n,0)>t:return
    if n<U:
        print(1,n,t+1,file=out)
        return
    if n==U:
        raise ValueError('oversized')
    if n&(n-1):
        fs=factor(n)
        ds={1}
        for p in fs:ds|={x*p for x in ds}
        for x in sorted(ds):
            if x==1:continue
            y=n//x
            if x>y:break
            if y>=U:
                assert x<len(cost)
                require(y,t-cost[x])
            elif x>=len(cost) or y<=M[t-cost[x]]:
                print(x,y,t,file=out)
        print(n,t+1,*fs,file=high)
    else:
        assert n==(1<<k)
    w=0
    for i in range(1,t):
        if 2*M[t-i]<n:break
        if M[i]+M[t-i]>=n:w=M[i]
    for a in range(1,w+1):
        if n-a<=M[t-cost[a]]:require(n-a,t-cost[a])
    lower[n]=t+1

for k in range(134,int(sys.argv[1])+1):
    st=monotonic()
    with open('pairs'+str(k),'w') as out,open('high'+str(k),'w') as high:
        require(1<<k,2*k-1-int(sys.argv[2]))
    Path('ok'+str(k)).touch()
    print(k,len(facts),monotonic()-st,flush=True)

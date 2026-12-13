"""Necessary conditions only. Verify a first-failure screen at k=130,...,150."""
import csv
from collections import Counter
from pathlib import Path
from bisect import bisect_left
from math import prod,isqrt
from tables import maximum, root3, catalogue
from verify import lucas,check

root=Path(__file__).resolve().parent
S=1500000
M=[maximum(i) for i in range(301)]
R=[root3(3**i) for i in range(301)]
def initial():
    dp=bytearray([127])*(S+1)
    dp[1]=1
    reducible=bytearray(S+1)
    for n in range(2,S+1):
        product=dp[n]
        c=min(product,1+dp[n-1])
        w=0
        for i in range(1,c-1):
            if 2*M[c-1-i]<n:break
            if M[c-1-i]+M[i]>=n:w=M[i]
        for x in range(2,min(n//2,w)+1):
            c=min(c,dp[x]+dp[n-x])
        dp[n]=c
        reducible[n]=(c==product)
        for j in range(2,min(n,S//n)+1):
            v=n*j
            if c+dp[j]<dp[v]:dp[v]=c+dp[j]
    return dp,reducible

def divisors(fs,n):
    limit=isqrt(n)
    ds=[1]
    for p,e in Counter(fs).items():
        block=len(ds)
        power=1
        for _ in range(e):
            power*=p
            for j in range(block):
                v=ds[j]*power
                if v<=limit:ds.append(v)
    return ds[1:]

def main():
    from tempfile import TemporaryDirectory
    with TemporaryDirectory() as temp:
        prime=lucas(root/'top.lucas',Path(temp)/'unused')
    costs,red=initial()
    print('First even value without a positive halving gain',
          next(n for n in range(2,S+1,2) if costs[n]<=costs[n//2]),flush=True)
    prices=catalogue(300)
    def lb(n):
        if n<=S:return costs[n]
        b=bisect_left(R,n)+3
        z=0
        while n%3==0:n//=3;z+=3
        return min(b,z+prices.get(n,1000))
    def plus(n):
        if n<=S:return costs[n]
        # Any cheaper additive root than this trial bound would have
        # a smaller child of cost <4+kappa<6, hence of value <=6.
        h=bisect_left(R,n)+4
        for x in range(1,7):
            if costs[x]+bisect_left(R,n-x)>=h:continue
            h=min(h,costs[x]+lb(n-x))
        return max(h,lb(n))
    def cap(a,d):
        if d%2 or d>S:return 1000
        return 2-costs[a]+costs[a//2]-costs[d]+costs[d//2]
    supplied={}
    for line in (root/'top.txt').read_text().splitlines():
        k,a,*fs=map(int,line.split())
        check(prod(fs)==(1<<k)-a and all(prime(p) for p in set(fs)),(k,a))
        check((k,a) not in supplied,'duplicate')
        supplied[k,a]=fs
    with open('screen.csv','w') as out:
        w=csv.writer(out)
        w.writerow(['k','A','pairs','after_halving','after_normalization','surviving_choices','max_saving'])
        for k in range(130,151):
            N=1<<k
            width=max(M[i] for i in range(1,2*k-1) if
                      M[i]+M[2*k-1-i]>=N and 2*M[2*k-1-i]>=N)
            counts=[0]*6
            possible=[]
            for a in range(1,width+1):
                n=N-a
                t=2*k-costs[a]
                if n>M[t-1]:continue
                fs=supplied.pop((k,a))
                pairs=divisors(fs,n)
                halved=normalized=survivors=best=0
                for f in pairs:
                    g=n//f
                    e=min(cap(a,f),cap(a,g))
                    if e<1:continue
                    halved+=1
                    if f<=S and red[f]:continue
                    if f*f>g and g<=S and red[g]:continue
                    normalized+=1
                    # No other factor in this display can be smaller than f.
                    # If g < f^2 it must itself be irreducible.
                    e=min(e,t-plus(f)-(plus(g) if f*f>g else lb(g)))
                    if e<1:continue
                    survivors+=1
                    best=max(best,e)
                w.writerow([k,a,len(pairs),halved,normalized,survivors,best])
                for j,z in enumerate([1,len(pairs),halved,normalized,survivors,bool(best)]):
                    counts[j]+=z
                if best:possible.append((a,best))
            out.flush()
            print(k,counts,possible,flush=True)
    check(not supplied,'unaccounted factorizations')

if __name__=='__main__':main()

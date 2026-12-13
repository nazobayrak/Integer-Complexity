from flint import fmpz
from math import prod,isqrt
from time import monotonic
c=open('small','rb').read()
M=[i if i<5 else (1,4,2)[i%3]*3**(i//3-(i%3==1)) for i in range(301)]
s=monotonic()
with open('top.txt','w') as out:
 for k in range(130,151):
    N=1<<k
    w=max(M[i] for i in range(1,2*k-1) if M[i]+M[2*k-1-i]>=N and 2*M[2*k-1-i]>=N)
    count=total=mx=0
    for a in range(1,w+1):
        n=N-a
        if M[2*k-1-c[a]]<n:continue
        fs=sorted(int(p) for p,e in fmpz(n).factor() for _ in range(e))
        need=prod(fs)==n and all(fmpz(p).is_prime() for p in set(fs))
        if not need:raise ValueError(n)
        print(k,a,*fs,file=out)
        total+=prod(fs.count(p)+1 for p in set(fs))
        mx=max(mx,prod(fs.count(p)+1 for p in set(fs)))
        count+=1
    print(k,w,count,total,mx,round(monotonic()-s,2),flush=True)

from functools import lru_cache
from math import log2
from collections import Counter
# All attainable (value, total Betti number, binary polynomial term count,
# minimum monomial exponent, robust v2, outer exposed K2 count) on optimal trees.
N=500
C=[0]+[1]+[1000]*(N-1)
for n in range(2,N+1):
    C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,int(n**.5)+1):
        if n%a==0:C[n]=min(C[n],C[a]+C[n//a])
def v2(n):return (n&-n).bit_length()-1
@lru_cache(None)
def states(n):
    if n==1:return {(0,1,0,0,0)}
    out=set()
    if n==2:return {(1,1,1,1,1)}
    for a in range(1,n//2+1):
        b=n-a
        if C[a]+C[b]!=C[n]:continue
        for x in states(a):
            for y in states(b):
                r=0 if n%2 else (1 if a%2 else min(x[3],y[3]))
                B=x[0]+y[0]+1; t=x[1]+y[1]; m=min(x[2],y[2])
                assert m==0 or (a==b==2 and m==1)
                assert v2(n)<=B-1 if n%2==0 else True
                out.add((B,t,m,r,0))
    for a in range(2,int(n**.5)+1):
        if n%a:continue
        b=n//a
        if C[a]+C[b]!=C[n]:continue
        for x in states(a):
            for y in states(b):out.add((x[0]*y[0],x[1]*y[1],x[2]+y[2],x[3]+y[3],x[4]+y[4]))
    assert out
    return out
count=0; maxstates=0; theta=log2(3)-1.5
for n in range(2,N+1):
    ss=states(n);maxstates=max(maxstates,len(ss))
    for B,t,m,r,e in ss:
        count+=1
        assert t<=B
        assert v2(n)<=m+t-1
        assert v2(n)-r<=B-1
        assert v2(n)-e<=B-1
        assert C[n]+2*theta*log2(B)+1e-10>=2*log2(n)
        assert (B==1)==(n==2**e and C[n]==2*e)
        if e and n>2:assert C[n]==2+C[n//2]
print('N',N,'distinct optimal invariant states',count,'largest state set',maxstates)
print('All term count, valuation, exposed factor, homological growth and recognition assertions passed.')
print('For selected n: n, C(n), min beta, max beta, number states')
for n in [4,8,16,32,64,128,256,437,500]:
    ss=states(n);print(n,C[n],min(x[0] for x in ss),max(x[0] for x in ss),len(ss))

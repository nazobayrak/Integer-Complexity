from itertools import combinations_with_replacement
from math import prod
from random import Random
from time import perf_counter
from collections import Counter

def strip(n,p):
    d=0
    while n%p==0:
        n//=p;d+=1
    return n,d

def valuation_scan(N,d):
    assert N>0 and d>=0
    n,j=strip(N,3)
    k=n.bit_length()
    p=3**k
    large=[]
    visits=0
    while k>=2:
        b=p+1
        if b<=n:
            while True:
                visits+=1
                q,r=divmod(n,b)
                if r:
                    break
                n=q
                large.append(k)
                if len(large)>d:
                    return None,visits
                if n<b:break
        k-=1;p//=3
    if n & (n-1):
        return None,visits
    t=n.bit_length()-1
    r=d-len(large)
    a=t-r
    z=2*r-t
    if a<0 or z<0:
        return None,visits
    return (j, (0,)*z+(1,)*a+tuple(reversed(large))),visits

def value(k,j):
    return 3**j*prod(1+3**x for x in k)

def exhaustive_known_window(n,d):
    n,j=strip(n,3);bound=0
    while 3**(bound+1)<=n:bound+=1
    out=[]
    for k in combinations_with_replacement(range(bound+1),d):
        if sum(k)<=bound and value(k,0)==n:out.append((j,k))
    return out

def main():
    queries=0
    for d in range(4):
        positives={value(k,j):(j,k)
                   for k in combinations_with_replacement(range(6),d) for j in range(3)}
        assert len(positives)==3*sum(1 for _ in combinations_with_replacement(range(6),d))
        for n in set(positives)|{13*x for x in positives}|set(range(1,301)):
            a,h=valuation_scan(n,d)
            x=exhaustive_known_window(n,d)
            assert len(x)<=1 and a==(x[0] if x else None),(n,d,a,x)
            if a:assert value(a[1],a[0])==n
            queries+=1
    for d in range(2,12):
        for z in range(d+1):
            out,_=valuation_scan(2**(2*d-z),d)
            assert out==(0,(0,)*z+(1,)*(d-z))
    rng=Random(20261213)
    batch=[]
    for i in range(36):
        d=(4,6,8)[i%3]
        k=tuple(sorted(rng.choice((0,1,2,5,17,39,100,400,900)) for _ in range(d)))
        j=i%5;v=value(k,j)
        batch.extend(((v,d,(j,k)),(13*v,d,None)))
    start=perf_counter()
    visits=0
    for n,d,x in batch:
        y,used=valuation_scan(n,d)
        assert x==y,(n,d,x,y)
        visits+=used
    print(f'{queries} exact-set comparisons with a sorted exponent enumerator.')
    print(f'72 degree 4/6/8 queries (36 hits): {visits} exact divisibility tests in {perf_counter()-start:.4f}s.')
if __name__=='__main__':main()


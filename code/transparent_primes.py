"""Exact verification of the defect-two transparency criterion.
Standard library + sympy. No approximate comparison is used in the criterion.
"""
from math import gcd,lcm
from sympy import primerange,n_order,divisors
from itertools import combinations

def vp(n,p):
    k=0
    while n%p==0:k+=1;n//=p
    return k

def powers(p,r):
    vals=[1]
    for _ in range(1,r):vals.append(vals[-1]*3%p)
    return vals

def criterion(p,r,m):
    # p-2 > (e^2-1)*sqrt(p), compare positive squares.
    e=(p-1)*m//r
    return (p-2)**2 > (e*e-1)**2*p

def pairs(p,vals,m):
    rev={v:i for i,v in enumerate(vals)}
    return {(i%m,rev[(-1-x)%p]%m) for i,x in enumerate(vals) if (-1-x)%p in rev}

if __name__=='__main__':
    checked=certified=actual=0;examples=[];nonsharp=[]
    for p in primerange(5,5001):
        r=int(n_order(3,p));vals=powers(p,r)
        for m in divisors(r):
            m=int(m);ok=criterion(p,r,m);transparent=len(pairs(p,vals,m))==m*m
            checked+=1;actual+=transparent;certified+=ok
            assert not ok or transparent,(p,r,m)
            if ok and m>=2 and len(examples)<10:examples.append((p,r,m,(p-1)*m//r))
            if transparent and not ok and m>=2 and len(nonsharp)<5:nonsharp.append((p,r,m))
    print('prime bound 5000; (p,m|ord_p(3)) checks',checked,'certified',certified,'actually transparent',actual)
    print('first certified examples (p,r,m,index)',examples)
    print('transparent despite failure of sufficient bound',nonsharp)
    for cap in (100,400,1000,5000):
        P=list(primerange(5,cap+1));r={p:int(n_order(3,p)) for p in P};E={p:vp(3**r[p]-1,p)+max([0]+[vp(r[q],p) for q in P if q!=p]) for p in P}
        R={p:r[p]*p**(E[p]-vp(3**r[p]-1,p)) for p in P}
        T=[];A=[]
        for p in P:
            if E[p]!=1:continue
            m=gcd(r[p],lcm(*(R[q] for q in P if q!=p)))
            if criterion(p,r[p],m):T.append(p)
            if len(pairs(p,powers(p,r[p]),m))==m*m:A.append(p)
        print('universe bound',cap,'primes',len(P),'certified transparent',len(T),'exact transparent at E=1',len(A),'first certified',T[:10])
    # Burnside count of the S3 action on shared residue pairs.
    for B in range(1,101):
        unseen={(x,y) for x in range(B) for y in range(B)};n=0
        while unseen:
            x,y=next(iter(unseen));orbit={(x,y),(y,x),((-x)%B,(y-x)%B),((y-x)%B,(-x)%B),((-y)%B,(x-y)%B),((x-y)%B,(-y)%B)}
            unseen.difference_update(orbit);n+=1
        assert 6*n==B*B+3*B+2*gcd(B,3)
    print('S3 orbit formula checked for B=1..100')

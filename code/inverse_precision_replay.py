"""Replay exact examples in Chapter XII. Requires numpy and the earlier robust_pair_facets.py."""
import math
import numpy as np
from fractions import Fraction
from robust_pair_facets import solve

def exact_complexity(N):
    c=np.zeros(N+1,dtype=np.int32); c[1]=1
    for n in range(2,N+1):
        k=n//2
        b=int(np.min(c[1:k+1]+c[n-1:n-k-1:-1]))
        for d in range(2,math.isqrt(n)+1):
            if n%d==0: b=min(b,int(c[d]+c[n//d]))
        c[n]=b
    return c

def main():
    c=exact_complexity(10000)
    expected={1499:25,2998:24,4497:27,5996:26,37:11,23:11,46:12}
    assert all(c[n]==v for n,v in expected.items())
    print('exact complexity:',{n:int(c[n]) for n in expected})
    r=solve(2,23,2,11)
    N=60
    S=[set() for _ in range(N+1)]; S[0].add((0,0))
    blocks=[(a,b,l[0]) for (a,b),l in r.items() if a+b]
    # Independently check every catalogue inequality at proposed vertices.
    for a,b,l in blocks:
        for u,v in [(0,0),(2,0),(2,10),(1,11),(0,11)]:
            assert a*u+b*v<=l
    assert r[(1,1)][0]==12 and r[(1,0)][0]==2 and r[(0,1)][0]==11
    for k in range(1,N+1):
        S[k].update(S[k-1])
        for a,b,l in blocks:
            if l<=k:
                for u,v in S[k-l]: S[k].add((u+a,v+b))
        down={(a,b) for u,v in S[k] for a in range(u+1) for b in range(v+1)}
        expected={(a,b) for a in range(k//2+1) for b in range(k//10+1) if 2*a+11*b-min(a,b)<=k}
        assert down==expected,(k,down^expected)
        if k%12==0: print('budget',k,'count',len(down))
    print('all profiles through budget 60 verified')
    area=(Fraction(1,2)*Fraction(1,12)+Fraction(1,12)*Fraction(1,11))/2
    assert area==Fraction(13,528)
    print('area',area)
if __name__=='__main__': main()

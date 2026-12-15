from itertools import combinations
from math import comb
from random import Random
from fractions import Fraction

INF=10**9

def pivot_cost(c,p):
    if len(c)==1: return list(c)
    h=len(c)//p
    fibers=[sorted(c[r+j*h] for j in range(p)) for r in range(h)]
    return sum((pivot_cost([f[j] for f in fibers],p) for j in range(p)),[])

def direct_pivots(S,Q,p):
    basis={}
    for s in S:
        v=[comb(s,i)%p if i<=s else 0 for i in range(Q)]
        for i in range(Q):
            if not v[i]: continue
            if i not in basis:
                a=pow(v[i],-1,p);basis[i]=[(x*a)%p for x in v];break
            a=v[i];v=[(x-a*y)%p for x,y in zip(v,basis[i])]
    return tuple(sorted(basis))

def vp(n,p):
    if not n:return INF
    n=abs(n);v=0
    while n%p==0:n//=p;v+=1
    return v

def vpq(n,p):
    return vp(n.numerator,p)-vp(n.denominator,p) if n else INF

def smith_p(A,p):
    A=[list(map(Fraction,row)) for row in A];out=[]
    while A and A[0]:
        v,i,j=min((vpq(x,p),i,j) for i,row in enumerate(A) for j,x in enumerate(row))
        if v==INF:break
        assert v>=0
        A[0],A[i]=A[i],A[0]
        for row in A:row[0],row[j]=row[j],row[0]
        a=A[0][0];out.append(v)
        A=[[A[i][j]-A[i][0]*A[0][j]/a for j in range(1,len(A[0]))] for i in range(1,len(A))]
    return tuple(out)

def mat(S,d):return [[comb(s,i) if i<=s else 0 for i in range(d+1)] for s in S]

def find_witness():
    for p,Q in [(2,16),(3,9),(3,27)]:
        for size in range(3,5):
            seen={}
            for S in combinations(range(Q),size):
                piv=direct_pivots(S,Q,p)
                for d in range(1,min(Q,7)):
                    sig=smith_p(mat(S,d),p);key=(piv,d)
                    if key in seen and seen[key][1]!=sig:
                        return p,Q,d,piv,seen[key],(S,sig)
                    seen[key]=(S,sig)

def main():
    rng=Random(1812);checks=0
    for p,Q in [(2,2),(2,8),(2,16),(3,3),(3,9),(3,27),(5,5),(5,25),(7,49)]:
        for _ in range(80):
            c=[rng.choice([0,1,2,3,4,INF]) for _ in range(Q)];k=pivot_cost(c,p)
            assert sorted(k)==sorted(c)
            for b in range(5):
                assert tuple(i for i,x in enumerate(k) if x<=b)==direct_pivots([i for i,x in enumerate(c) if x<=b],Q,p)
                checks+=1
    print('budget thresholds checked:',checks)
    witness=find_witness()
    assert witness==(2,16,3,(0,1,2,4),((0,1,2,4),(0,0,0,2)),((0,1,2,5),(0,0,0,1)))
    print('higher Bockstein witness:',witness)

if __name__=='__main__':main()

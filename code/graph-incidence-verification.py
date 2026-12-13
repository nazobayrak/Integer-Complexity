"""Finite consistency checks accompanying graph-incidence research note.
Python 3 standard library only. Not a proof of integer-complexity conjectures.
"""
from itertools import product, combinations
from collections import Counter
from functools import lru_cache
from math import gcd
import random

@lru_cache(None)
def shapes(n):
    if n==1: return (None,)
    return tuple((op,a,b) for i in range(1,n) for a in shapes(i) for b in shapes(n-i) for op in ('+','*'))

def label(T,p,offset=0):
    if T is None: return [(1<<offset,())],0,offset+1
    op,a,b=T
    A,r,j=label(a,p,offset); B,s,k=label(b,p,j)
    if op=='*': return [(x|y,u+v) for x,u in A for y,v in B],r+s,k
    n=len(A)+len(B)
    if n%p: return [(x,()) for x,u in A+B],0,k
    if len(A)%p: return [(x,(i%p,)) for i,(x,u) in enumerate(A+B)],1,k
    d=min(r,s)
    return [(x,u[:d]) for x,u in A+B],d,k

def partition(T,q,offset=0):
    if T is None:
        assert q==1
        return [[1<<offset]],offset+1
    op,a,b=T
    A0,j=partition(a,1,offset); B0,k=partition(b,1,j)
    A0,B0=A0[0],B0[0]
    if op=='+':
        A,_=partition(a,q,offset); B,_=partition(b,q,j)
        return [x+y for x,y in zip(A,B)],k
    u=q//gcd(q,len(B0)); v=q//gcd(q,len(A0)); s=q//(u*v)
    A,_=partition(a,u,offset); B,_=partition(b,v,j)
    out=[[] for _ in range(q)]
    for i,X in enumerate(A):
        for j0,Y in enumerate(B):
            assert len(X)%s==len(Y)%s==0
            for ix,x in enumerate(X):
                for iy,y in enumerate(Y):
                    h=(ix%s+iy%s)%s
                    out[(i*v+j0)*s+h].append(x|y)
    return out,k

def rank(cols,p):
    rows=[list(x) for x in cols]; r=0
    if not rows:return 0
    for j in range(len(rows[0])):
        pivot=next((i for i in range(r,len(rows)) if rows[i][j]%p),None)
        if pivot is None:continue
        rows[r],rows[pivot]=rows[pivot],rows[r]
        u=pow(rows[r][j]%p,-1,p); rows[r]=[(x*u)%p for x in rows[r]]
        for i in range(r+1,len(rows)):
            u=rows[i][j]; rows[i]=[(x-u*y)%p for x,y in zip(rows[i],rows[r])]
        r+=1
    return r

def cost(cols,p):
    n=len(cols)
    @lru_cache(None)
    def R(s):return rank([cols[i] for i in range(n) if s>>i&1],p)
    @lru_cache(None)
    def F(s):
        if s.bit_count()==1:return p**(1-R(s))
        a=(s-1)&s; best=float('inf'); low=s&-s
        while a:
            if a&low:
                b=s^a; best=min(best,p**(R(a)+R(b)-R(s))*(F(a)+F(b)))
            a=(a-1)&s
        return best
    return F((1<<n)-1)

def run():
    rng=random.Random(20261212)
    trees=[T for n in range(1,7) for T in shapes(n)]
    def rnd(n):
        if n==1:return None
        i=rng.randrange(1,n);return (rng.choice(['+','*']),rnd(i),rnd(n-i))
    trees += [rnd(rng.randrange(7,15)) for _ in range(200)]
    pc=hc=nt=0
    for T in trees:
        A,_,n=label(T,2); M=[x for x,u in A]; N=len(M)
        g=0
        for i in range(n):g=gcd(g,sum(x>>i&1 for x in M))
        for q in range(1,g+1):
            if g%q:continue
            classes,_=partition(T,q)
            assert Counter(x for c in classes for x in c)==Counter(M)
            target=[sum(x>>i&1 for x in M)//q for i in range(n)]
            assert all(len(c)==N//q and [sum(x>>i&1 for x in c) for i in range(n)]==target for c in classes)
            pc+=1;nt+=q>1
        for p in (2,3,5):
            A,r,_=label(T,p)
            for size in range(r+1):
                fail=False
                for I in combinations(range(n),size):
                    mask=sum(1<<i for i in I)
                    sub=[u for x,u in A if x&mask==mask]
                    if len(sub)%p:fail=True
                    for h in product(range(p),repeat=r):
                        if sum(v!=0 for v in h)<=size:continue
                        freq=Counter(sum(x*y for x,y in zip(h,u))%p for u in sub)
                        assert len({freq[j] for j in range(p)})==1
                        hc+=1
                assert fail == (size == r)
    print(f'trees={len(trees)}; first-order partitions={pc}; nontrivial={nt}; character-incidence checks={hc}')
    for p,r in [(2,4),(2,7),(2,8),(3,8),(5,8)]: print(f'parity p={p} r={r}: {cost([(1,)]*r,p)}')
    print('two parity pairs:',cost([(1,0)]*2+[(0,1)]*2,2))
    simplex=[tuple((i>>j)&1 for j in range(3)) for i in range(1,8)]
    # Generator of the orthogonal complement (binary Hamming code).
    words=[tuple((i>>j)&1 for j in range(7)) for i in range(1,128) if all(sum(((i>>j)&1)*simplex[j][k] for j in range(7))%2==0 for k in range(3))]
    basis=[]
    for w in words:
        if rank(basis+[w],2)>len(basis):basis.append(w)
    hamming=list(zip(*basis))
    print('simplex row space:',cost(simplex,2))
    print('Hamming row space:',cost(hamming,2))
if __name__=='__main__':run()

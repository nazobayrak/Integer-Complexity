#!/usr/bin/env python3
"""Explicit monomial-coordinate verification on all ordered trees through seven leaves."""
from functools import lru_cache
from itertools import product
from math import prod
from fractions import Fraction

def vp(n,p=2):
    assert n>0; v=0
    while n%p==0: n//=p; v+=1
    return v

def det(M):
    A=[list(row) for row in M]; n=len(A); last=1; sign=1
    for k in range(n-1):
        if A[k][k]==0:
            j=next((j for j in range(k+1,n) if A[j][k]),None)
            if j is None: return 0
            A[k],A[j]=A[j],A[k]; sign=-sign
        v=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n): A[i][j]=(A[i][j]*v-A[i][k]*A[k][j])//last
        for i in range(k+1,n): A[i][k]=0
        last=v
    return sign*A[-1][-1]

def rank(M,p):
    A=[[x%p for x in row] for row in M]; r=0
    for j in range(len(A[0])):
        k=next((k for k in range(r,len(A)) if A[k][j]),None)
        if k is None: continue
        A[k],A[r]=A[r],A[k]; inv=pow(A[r][j],-1,p); A[r]=[(x*inv)%p for x in A[r]]
        for k in range(r+1,len(A)):
            if A[k][j]:
                v=A[k][j]; A[k]=[(a-v*b)%p for a,b in zip(A[k],A[r])]
        r+=1
    return r

def gram(rows,bs):
    return [[sum((z & (s|t))==(s|t) for z in rows) for t in bs] for s in bs]

@lru_cache(None)
def trees(l):
    if l==1:return (None,)
    return tuple((op,a,b) for i in range(1,l) for a in trees(i) for b in trees(l-i) for op in '+*')

@lru_cache(None)
def data(T):
    if T is None:return 1,0,(1,),(0,),(0,),1,0, (1,1,1)
    op,A,B=T
    l,d,ma,za,ba,DA,ra,ranksA=data(A); m,e,mb,zb,bb,DB,rb,ranksB=data(B)
    a,b=len(ma),len(mb); shift=lambda z:z<<d
    if op=='+':
        mo=ma+tuple(x<<l for x in mb); z=za+tuple(shift(x)|(1<<(d+e)) for x in zb)
        basis=tuple(set(ba)|{shift(x) for x in bb}|{1<<(d+e)}); dim=d+e+1
        D=DA*DB; r=1 if a%2 and b%2 else min(ra,rb)
        ranks=tuple(x+y for x,y in zip(ranksA,ranksB))
    else:
        mo=tuple(x|(y<<l) for x,y in product(ma,mb)); z=tuple(x|shift(y) for x,y in product(za,zb))
        basis=tuple(x|shift(y) for x,y in product(ba,bb)); dim=d+e; D=a**e*b**d*DA*DB; r=ra+rb
        sa=[sum(bool(x&(1<<i)) for x in za) for i in range(d)]
        sb=[sum(bool(x&(1<<i)) for x in zb) for i in range(e)]
        ranks=tuple(x+y-1 if a%p and b%p else x if b%p else y if a%p else 2*int(any(s%p for s in sa) and any(s%p for s in sb)) for p,x,y in zip((2,3,5),ranksA,ranksB))
    return l+m,dim,mo,z,tuple(sorted(basis,key=lambda x:(x.bit_count(),x))),D,r,ranks

def main():
    count=sharp=improved=0
    for l in range(1,8):
        for T in trees(l):
            l,d,mo,z,bs,D,r,ranks=data(T); n=len(mo); count+=1
            assert len(set(z))==n==len(bs)
            K=gram(z,[0]+[1<<i for i in range(d)])
            assert det(K)==D
            assert tuple(rank(K,p) for p in (2,3,5))==ranks
            actual=min(vp(abs(v)) for h in range(1<<l) if (v:=sum((-1)**((h&m).bit_count()%2) for m in mo)))
            assert actual==r
            exact=min(s.bit_count()+vp(m) for s in bs if (m:=sum((x&s)==s for x in z)))
            assert exact==r
            assert det(gram(z,bs))==1
            bound=(vp(D)+2*d)//(d+1); assert r<=bound; sharp+=r==bound
            better=False
            for q in range(1,max(s.bit_count() for s in bs)+1):
                bq=[s for s in bs if s.bit_count()<=q]; Dq=det(gram(z,bq))
                bnd=(vp(Dq)+2*sum(s.bit_count() for s in bq))//len(bq)
                assert r<=bnd; better|=bnd<bound
            improved+=better
    print('ordered trees (including multiplication by 1):',count,'rank tests:',3*count,'integer first-order bound sharp:',sharp,'higher-degree strictly improves:',improved)
if __name__=='__main__':main()

#!/usr/bin/env python3
"""Exact top-K distinct positive values by residue and root operation.
No floating point, no third-party dependencies. Run for reproducible small checks.
"""
from collections import defaultdict
from itertools import product
from math import isqrt

def rank_tables(B,m,K):
    if min(B,m,K)<1: raise ValueError('positive B,m,K required')
    allv=[{} for _ in range(B+1)]
    add=[{} for _ in range(B+1)]
    mul=[{} for _ in range(B+1)]
    allv[1]={1%m:(1,)}
    def trim(d):return {r:tuple(sorted(v,reverse=True)[:K]) for r,v in d.items() if v}
    for b in range(2,B+1):
        a=defaultdict(set,{r:set(v) for r,v in add[b-1].items()})
        p=defaultdict(set,{r:set(v) for r,v in mul[b-1].items()})
        for i in range(1,b//2+1):
            for r,X in allv[i].items():
                for s,Y in allv[b-i].items():
                    for h,x in enumerate(X):
                        for y in Y[:K-h]:
                            a[(r+s)%m].add(x+y)
                            if x>1 and y>1:p[(r*s)%m].add(x*y)
        add[b],mul[b]=trim(a),trim(p)
        d=defaultdict(set,{r:set(v) for r,v in allv[b-1].items()})
        for src in (add[b],mul[b]):
            for r,v in src.items():d[r].update(v)
        allv[b]=trim(d)
    return allv,add,mul

def rejected(n,table,m,K):
    v=table.get(n%m,())
    return n not in v and (len(v)<K or n>=v[-1])

def exact(B):
    V=[set() for _ in range(B+1)];A=[set() for _ in V];P=[set() for _ in V];V[1]={1}
    for b in range(2,B+1):
        A[b]=A[b-1].copy();P[b]=P[b-1].copy()
        for i in range(1,b//2+1):
            for x,y in product(V[i],V[b-i]):
                A[b].add(x+y)
                if x>1 and y>1:P[b].add(x*y)
        V[b]=V[b-1]|A[b]|P[b]
    return V,A,P

def direct(v,m,K):
    d=defaultdict(list)
    for n in sorted(v,reverse=True):
        if len(d[n%m])<K:d[n%m].append(n)
    return {r:tuple(x) for r,x in d.items()}

def main():
    B=21; E=exact(B); count=0
    for m in (1,2,3,5,7,13,19):
        for K in (1,2,4,8):
            R=rank_tables(B,m,K)
            for j in range(3):
                for b in range(1,B+1):
                    if R[j][b]!=direct(E[j][b],m,K):raise AssertionError((m,K,j,b))
                    count+=1
    print('Exact set comparisons:',count)
    # A concrete exclusion beyond ordinary residue-conditioned maximum.
    for root,j in [('all',0),('add',1),('product',2)]:
        R=rank_tables(B,13,4)[j];M=rank_tables(B,13,1)[j]
        hits=[]
        for b in range(2,B+1):
            for r,V in R[b].items():
                for n in range(max(1,V[0]-100),V[0]+1):
                    if n%13==r and not rejected(n,M[b],13,1) and rejected(n,R[b],13,4):
                        if n in E[j][b]:raise AssertionError('false exclusion')
                        hits.append((b,n,V))
        print(root,'extra exclusions in last 100 below each residue maximum:',len(hits),'example:',hits[-1] if hits else None)
    # Candidate root filters for first failing powers; count only growth-feasible A.
    B=45; m=13; K=4; R=rank_tables(B,m,K)[2]; M=rank_tables(B,m,1)[2]
    C={}
    for b,values in enumerate(E[0]):
        for n in values:C.setdefault(n,b)
    def maximum(b):return b if b<5 else (1,4,2)[b%3]*3**(b//3-(b%3==1))
    # For these endpoints width <= all values covered by E; verify explicitly.
    for k in range(10,24):
        N=1<<k;t=2*k-1
        width=min(N//2,max((maximum(i) for i in range(1,t) if maximum(i)+maximum(t-i)>=N and 2*maximum(t-i)>=N),default=0))
        if width>0 and any(x not in C for x in range(1,width+1)):raise AssertionError('small DP range insufficient')
        q=[(a,t-C[a],N-a) for a in range(1,width+1) if maximum(t-C[a])>=N-a]
        base=[(a,b,n) for a,b,n in q if not rejected(n,M[b],m,1)]
        extra=[a for a,b,n in base if rejected(n,R[b],m,K)]
        if extra:print('power',k,'width',width,'max survivors',len(base),'rank extra cuts',extra)
if __name__=='__main__':main()

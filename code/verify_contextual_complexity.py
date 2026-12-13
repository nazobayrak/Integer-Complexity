#!/usr/bin/env python3
"""Reproduce finite claims in the unified descent note, using exact integer DP."""
from math import isqrt

def complexity(N):
    C=[0,1]+[0]*(N-1)
    for n in range(2,N+1):
        c=C[n-1]+1
        for a in range(2,n//2+1):
            c=min(c,C[a]+C[n-a])
        for a in range(2,isqrt(n)+1):
            if n%a==0: c=min(c,C[a]+C[n//a])
        C[n]=c
    return C

def contextual(C, weights, N):
    D=[0]+[N+1]*N
    for w in sorted(set(weights)):
        E=D.copy()
        for n in range(1,N+1):
            for a in range(1,n//w+1):
                E[n]=min(E[n],D[n-a*w]+C[a])
        D=E
    return D

def main():
    C=complexity(10000)
    for threshold in (0,-1,-2):
        ns=[n for n in range(2,10001,2) if C[n]-C[n//2]<=threshold]
        print('gain <=',threshold,'first:',ns[0] if ns else None,'min cost:',min((C[n] for n in ns),default=None))
    print('first obstructions:',[(n,C[n],C[n//2]) for n in range(2,10001,2) if C[n]<=C[n//2]][:12])
    print('gain one, cost <=12:',[n for n in range(2,10001,2) if C[n]<=12 and C[n]-C[n//2]==1])
    print('2188 chain:',[(n,C[n]) for n in [2188,1094,547]])
    for bases in ([3,3,3,3],[2,3,2,3],[3,3,5]):
        w=[1]
        for b in bases[::-1]:w.append(w[-1]*b)
        W=w[-1]; J=contextual(C,w,W)
        pairs=[(C[d]+C[W-d],J[d]+J[W-d]) for d in range(1,W)]
        print(bases,'W',W,'max independent',max(a for a,b in pairs),'max contextual',max(b for a,b in pairs),'max improvement',max(a-b for a,b in pairs))
        if W==81: print('individual improvements:',sum(J[d]<C[d] for d in range(W)),'max saving',max(C[d]-J[d] for d in range(W)),'41:',C[41],J[41])
if __name__=='__main__':main()

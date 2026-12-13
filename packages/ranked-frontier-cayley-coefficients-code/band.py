"""Exact bounded-defect windows using integer threshold comparisons."""
from bisect import bisect_left
import argparse,csv,time

def ceil_cuberoot(n):
    lo,hi=0,1 << ((n.bit_length()+2)//3)
    while lo+1<hi:
        mid=(lo+hi)//2
        if mid**3>=n:hi=mid
        else:lo=mid
    return hi

def small_sets(B):
    S=[set() for _ in range(B+1)]
    for b in range(1,B+1):
        S[b]={1}
        for i in range(1,b):
            for x in S[i]:
                for y in S[b-i]: S[b].update((x+y,x*y))
    return S

def bands(D,B):
    assert D>=0 and B>=1
    small=small_sets(min(B,D+1))
    V=[[] for _ in range(B+1)]
    for L in range(1,B+1):
        T=ceil_cuberoot(3**max(0,L-D))
        A={n for n in (2,3) if T<=n<=L}
        P=set()
        for i in range(1,min(D+1,L-1)+1):
            Y=V[L-i]
            for x in small[i]:
                j=bisect_left(Y,max(x,T-x))
                A.update(x+y for y in Y[j:])
        for i in range(1,L//2+1):
            X,Y=V[i],V[L-i]
            if not X or not Y: continue
            for x in X[bisect_left(X,max(2,(T+Y[-1]-1)//Y[-1])):]:
                j=bisect_left(Y,max(2,(T+x-1)//x))
                P.update(x*y for y in Y[j:])
        U=A|P
        if T==1: U.add(1)
        V[L]=sorted(U)
        yield L,U,A,P

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('d',type=int);ap.add_argument('L',type=int);args=ap.parse_args()
    w=csv.writer(__import__('sys').stdout);w.writerow(['L','d','k','all','add','product']);t=time.monotonic()
    for L,U,A,P in bands(args.d,args.L):
        if (L-args.d)%3==0 and L>args.d: w.writerow([L,args.d,(L-args.d)//3,len(U),len(A),len(P)])
    print('seconds',time.monotonic()-t,file=__import__('sys').stderr)

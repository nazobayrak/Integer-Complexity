from itertools import product
from math import prod,isqrt

def complexity(n):
    C=[0,1]+[0]*(n-1)
    for x in range(2,n+1):
        z=C[x-1]+1
        for a in range(2,x//2+1):
            z=min(z,C[a]+C[x-a])
        for a in range(2,isqrt(x)+1):
            if x%a==0:z=min(z,C[a]+C[x//a])
        C[x]=z
    return C

def path_J(path,C):
    W=prod(path); G=[1]
    for b in path:G.append(G[-1]*b)
    J=[0]+[10**9]*W
    for w in G:
        for x in range(W+1):
            # unbounded coins at price C(a); repeated coefficient at same generator
            # can be combined by subadditivity, so this is exact.
            for a in range(1,x//w+1):
                J[x]=min(J[x],J[x-a*w]+C[a])
    return J

def digit_price(path,C):
    # digits indexed from least to most significant
    A=[max(C[a]+C[b-1-a] for a in range(b)) for b in path]
    B=[max(C[a]+C[b-a] for a in range(1,b)) for b in path]
    return max(B[j]+sum(A[j+1:]) for j in range(len(path)))

def digit_cost(x,path,C):
    z=0
    for b in path:
        x,a=divmod(x,b);z+=C[a]
    assert x==0
    return z

def count_formulas(n):
    F=[0,1]
    for x in range(2,n+1):
        F.append(sum(F[a]*F[x-a] for a in range(1,x))+sum(F[a]*F[x//a] for a in range(2,x) if x%a==0))
    return F[1:]

if __name__=='__main__':
    C=complexity(10000)
    print('F(1..10)',count_formulas(10))
    for g in (0,-1,-2):
        v=[x for x in range(2,len(C),2) if C[x]-C[x//2]<=g]
        print('gain <=',g,'first',min(v,default=None),'min cost',min((C[x] for x in v),default=None))
    print('gain one cost <=12',[x for x in range(2,len(C),2) if C[x]<=12 and C[x]-C[x//2]==1])
    print('n=2188,1094,547:',[C[x] for x in (2188,1094,547)])
    print('path (LSF), W, raw, digit exact, contextual exact')
    for path in [(3,3,3,3),(2,3,2,3),(5,3,3),(11,),(13,3),(3,13),(7,7),(2,17),(17,2),(8,9)]:
        W=prod(path); raw=1+sum(b-1 for b in path); D=digit_price(path,C); J=path_J(path,C)
        assert D==max(digit_cost(x,path,C)+digit_cost(W-x,path,C) for x in range(1,W))
        R=max(J[x]+J[W-x] for x in range(1,W));assert R<=D<=raw
        print(path,W,raw,D,R)
    tests=0
    # Exhaustive small paths and positive two-/three-piece compositions.
    for t in range(1,4):
        for path in product(range(2,5),repeat=t):
            W=prod(path)
            for x in range(1,W):
                for y in range(1,W-x):
                    parts=(x,y,W-x-y);r=len(parts)
                    bound=path[-1]+(r-1)*sum(b-1 for b in path[:-1])
                    assert sum(digit_cost(a,path,C) for a in parts)<=bound
                    tests+=1
    print('three-piece carry checks:',tests)

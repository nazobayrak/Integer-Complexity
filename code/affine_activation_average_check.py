from fractions import Fraction as F
from itertools import product
from functools import lru_cache

# C is computed from all additive and multiplicative splits.
NMAX=1200
C=[0]+list(range(1,NMAX+1))
for n in range(2,NMAX+1):
    C[n]=min(C[i]+C[n-i] for i in range(1,n//2+1))
    for i in range(2,int(n**.5)+1):
        if n%i==0: C[n]=min(C[n],C[i]+C[n//i])
S=[0]
for c in C:S.append(S[-1]+c)

def hits(N,H,M,B,m):
    d=H-2*B+1
    return min(N,M+d) if d>=0 else M+m*d

def overlap(a,w,z,H,N):
    return sum(max(0,min(a+w,z+H+j*N)-max(a,z+j*N)) for j in (-1,0,1))

checks=0
for N in range(2,25):
    for H in range(1,N//2+1):
        if N%H:continue
        for B in range(1,H+1):
            for m in range(1,4):
                for ww in product(range(B,H+1,B),repeat=m):
                    M=sum(ww)
                    if M>N:continue
                    a=0; intervals=[]
                    for w in ww:intervals.append((a,w));a+=w
                    got=sum(any(overlap(a,w,z,H,N)>=B for a,w in intervals) for z in range(N))
                    assert got==hits(N,H,M,B,m),(N,H,B,ww,got,hits(N,H,M,B,m))
                    checks+=1
print('activation interval checks',checks)

# Tree tuple: (value, leaves, operation, left, right).
def leaf():return (1,1,'1',None,None)
def gate(op,a,b):return (a[0]+b[0] if op=='+' else a[0]*b[0],a[1]+b[1],op,a,b)
@lru_cache(None)
def tree(n):
    if n==1:return leaf()
    for i in range(2,int(n**.5)+1):
        if n%i==0 and C[i]+C[n//i]==C[n]:return gate('*',tree(i),tree(n//i))
    for i in range(1,n//2+1):
        if C[i]+C[n-i]==C[n]:return gate('+',tree(i),tree(n-i))
    raise AssertionError(n)

# DP objective: expected total cost of q bins plus q (constant).
def solve(T,q,charged=True):
    N=T[0];H=N//q
    def rec(T,t):
        n,L,op,a,b=T
        if op=='1':return (F(H+1,H),[t],[]) if t<=H else None
        if op=='+':
            A,B=rec(a,t),rec(b,t)
            if A is None or B is None:return None
            return A[0]+B[0],A[1]+B[1],A[2]+[(x+len(A[1]),y+len(A[1]),r,l) for x,y,r,l in B[2]]
        opts=[]
        for active,frozen in [(a,b),(b,a)]:
            radix=frozen[0];B=t*radix;M=t*n
            sub=rec(active,B)
            if sub is None:continue
            w=sub[1];m=len(w)
            assert sum(w)==M
            h=F(hits(N,H,M,B,m),H) if charged else F(q)
            local=F(2*M*S[radix],H*radix)+frozen[1]*h
            opts.append((sub[0]+local,w,sub[2]+[(0,m,B,frozen[1])]))
        return min(opts,key=lambda x:x[0]) if opts else None
    res=rec(T,1)
    return None if res is None else (res[0]-q,res[1],res[2])

# Independently reconstruct actual digit costs and frozen activity for each integer offset.
def replay(T,q,res):
    N=T[0]; H=N//q
    _,ww,frozen=res
    offsets=[0]
    for w in ww:offsets.append(offsets[-1]+w)
    paths=[]
    for i,w in enumerate(ww):
        bs=sorted(B for x,y,B,L in frozen if x<=i<y)
        assert (bs[-1] if bs else 1)==w
        paths.append([1]+bs)
    total=0
    for z in range(N):
        pieces=[overlap(a,w,z,H,N) for a,w in zip(offsets,ww)]
        cost=0
        for x,w,p in zip(pieces,ww,paths):
            if x==w:cost+=1
            elif x:
                for a,b in zip(p,p[1:]):cost+=C[(x//a)%(b//a)]
        for i,j,B,L in frozen:
            if any(x>=B for x in pieces[i:j]):cost+=L
        assert cost>=C[H],(N,q,z,cost,C[H])
        total+=cost
    assert F(total,H)==res[0],(N,q,F(total,H),res[0])

cases=0; improvements=[]
for n in range(2,301):
    T=tree(n)
    for q in (2,3,4,5):
        if n%q:continue
        r=solve(T,q)
        if r is None:continue
        replay(T,q,r);cases+=1
        old=solve(T,q,False)
        improvement=old[0]-r[0]
        assert improvement>=0
        improvements.append((improvement,n,q,old[0],r[0],C[n//q]))
print('optimal-tree replay cases',cases)
print('strict improvements',sum(x[0]>0 for x in improvements))
for x in sorted(improvements,reverse=True)[:8]:print('improvement,n,q,old,new,C(H)',*x)
for n in (16,64,128,256,148,  298):
    r=solve(tree(n),2);old=solve(tree(n),2,False)
    print('control',n,'old',old[0],'new',r[0],'C(H)',C[n//2])

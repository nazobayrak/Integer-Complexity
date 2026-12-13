from band import bands,small_sets
from fractions import Fraction
from itertools import product
from math import factorial,comb
import csv

def require(ok,msg):
    if not ok: raise RuntimeError(msg)

# Full independent at-most sets through 22 leaves, including root-specific values.
S=small_sets(22); checks=0
for D in range(5):
    for L,U,A,P in bands(D,22):
        T=3**max(0,L-D)
        a={x+y for i in range(1,L) for x in S[i] for y in S[L-i] if (x+y)**3>=T}
        p={x*y for i in range(1,L) for x in S[i] if x>1 for y in S[L-i] if y>1 and (x*y)**3>=T}
        u={n for n in S[L] if n**3>=T}
        require((U,A,P)==(u,a,p),(D,L)); checks+=1
print('full-window set comparisons',checks)

# Existing independent C++ enumerator data through 36 leaves.
rows=list(csv.DictReader(open('previous-counts.csv'))); count=0
for d in range(6):
    target={3*int(r['k'])+d:r for r in rows if int(r['d'])==d}
    for L,U,A,P in bands(d,max(target)):
        if L in target:
            r=target[L]; require((len(U),len(A),len(P))==tuple(int(r[c]) for c in ('all','add','product')),(L,d));count+=1
print('earlier C++ count comparisons',count)

# Unit forests in degree two: explicit two shapes, exact overlap audit.
for k in range(2,81):
    chain=set();ind=set()
    for a in range(1,k):
        for b in range(1,k-a+1):
            j=k-a-b
            chain.add(3**j*(1+3**a*(1+3**b)))
            ind.add(3**j*(1+3**a)*(1+3**b))
    require(len(chain)==comb(k,2) and len(ind)==k*k//4 and not chain&ind,k)
print('degree-two forest identities',79)

# Exact eventual offset recurrence for A=1; compare finite values where stable already.
B=60
C=[0]+[10000]*B
for n in range(1,B+1):
    C[n]=n
    for a in range(1,n//2+1):
        C[n]=min(C[n],C[a]+C[n-a]);
        if a>1 and n%a==0: C[n]=min(C[n],C[a]+C[n//a])
g=[0]*(B+1)
for b in range(1,B+1):
    g[b]=min(C[x]+g[b-x] for x in range(1,b+1))
    if b%3==0: g[b]=min(g[b],g[b//3])
print('offsets b=0..30:',g[:31])
# Independent exact DP on n, small enough to use every split.
N=3**8+B; dp=[0]+[10000]*N
for n in range(1,N+1):
    z=n if n<=3 else dp[n-1]+1
    for a in range(2,n//2+1): z=min(z,dp[a]+dp[n-a])
    for a in range(2,__import__('math').isqrt(n)+1):
        if n%a==0:z=min(z,dp[a]+dp[n//a])
    dp[n]=z
for k in range(4,9):
    xs=[b for b in range(B+1) if dp[3**k+b]-3*k!=g[b]]
    require(all(dp[3**k+b]-3*k<=g[b] for b in range(B+1)),k)
    print('offset comparison k',k,'matches',B+1-len(xs),'early cheaper',xs)

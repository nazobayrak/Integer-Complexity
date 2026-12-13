from math import isqrt
from functools import lru_cache
from time import perf_counter

LIM=281; JMAX=90; SMALL=3000
M=[0,1,2,3,4]+[3**(r//3) if r%3==0 else 4*3**((r-4)//3) if r%3==1 else 2*3**((r-2)//3) for r in range(5,LIM+1)]
E=[[0]*(LIM+1) for _ in range(LIM+1)];E[0][0]=1
for r in range(1,LIM+1):
    for s in range(1,r+1):
        E[r][s]=max((1+M[d])*E[r-d-1][s-1] for d in range(r-s+1))
# P[t][J][D] = max prod(t+M(d_i)), d_i >= 0, sum d_i=D.
P={}
for t in (1,2,3):
    T=[[0]*(LIM+1) for _ in range(JMAX+1)];T[0][0]=1
    for j in range(1,JMAX+1):
        for d in range(LIM+1):
            T[j][d]=max((t+M[i])*T[j-1][d-i] for i in range(d+1))
    P[t]=T
# Closed-form extremizers: for t>=1, at most one part >=4 is needed;
# at t=3, at most one part >=3 is needed. Check every computed table entry.
for t,T in P.items():
    K=2 if t==3 else 3
    for j in range(1,JMAX+1):
        for d in range(LIM+1):
            if j==1: v=t+M[d]
            else:
                v=0
                for x in range(max(0,d-K*(j-1)),d+1):
                    u,h=divmod(d-x,j-1)
                    v=max(v,(t+M[x])*(t+u)**(j-1-h)*(t+u+1)**h)
            assert v==T[j][d],(t,j,d,v,T[j][d])
print('Closed-form envelope: ',len(P)*JMAX*(LIM+1),'exact DP table entries PASS')
C=[0]+[1]*SMALL
for n in range(2,SMALL+1):
    C[n]=min(min(C[a]+C[n-a] for a in range(1,n//2+1)), min((C[a]+C[n//a] for a in range(2,isqrt(n)+1) if n%a==0),default=n))
# exact prefix bitsets to query existence of a small leading coefficient of cost <=r.
small_prefix=[]
for r in range(LIM+1):
    v=[0]
    for a in range(1,SMALL+1):v.append(v[-1]+(C[a]<=r))
    small_prefix.append(v)

def ceildiv(a,b):return -(-a//b)
@lru_cache(None)
def sigma(n,j):
    w=0
    for _ in range(j):n,d=divmod(n,3);w+=d
    return n+w

@lru_cache(None)
def weighted_sigma(n,j,t):
    w=0
    for i in range(j):n,d=divmod(n,3);w+=d*t**i
    return n*t**j+w

def interval(n,j,R,s,D,use_middle=True):
    # r is the number of retained residual leaves in the top coefficient.
    r=R-D; h=3**j
    # no discarded branch means F is a monomial.
    if D==0:
        if n%h:return (1,0)
        a=n//h
        return a,min(a,E[r][s])
    # D>=1: every discarded branch is an optimal subexpression, hence value >= leaves.
    hi=min((n-D)//h,E[r][s])
    z=sigma(n,j-1)
    lo=max(1,ceildiv(n,P[3][j][D]),ceildiv(z,P[1][j][D]+2),ceildiv(z-E[R][s],2))
    # F(1)>=a+D; not needed for a stronger cap if E[r][s] already <=E[R][s].
    hi=min(hi,E[R][s]-D)
    if use_middle:
        lo=max(lo,ceildiv(weighted_sigma(n,j-1,2),P[2][j][D]+2**(j-1)))
    return lo,hi

def exists_small(lo,hi,r):
    if lo>hi:return False
    if hi>SMALL:return True # unknown above exact table; retain
    return small_prefix[r][hi]>small_prefix[r][lo-1]

# Independent DP on formal positive expressions with mutually compatible marked x blocks.
# A state is polynomial coefficients, retained residual count r, discarded count D, witness size s.
# Marked x is a single free symbol (stands for a 3-block), residual literal one costs one.
# s=-1 means no compatible link witness tracked; here only envelope, not witness constraint.
# Build all formula states for <=8 total symbols (free markers and residual literals).
def conv(a,b):
    out=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for k,y in enumerate(b):out[i+k]+=x*y
    return tuple(out)
def add(a,b):
    return tuple((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b))))
# j = count of x markers; degree must equal j. At a sum at most one child can contain markers.
S=[set() for _ in range(9)];S[1]={(0,1,0,(1,)),(1,0,0,(0,1))}
checks=0;strict=0
for k in range(1,9):
    for i in range(1,k):
        for j,r,d,f in S[i]:
            for j2,r2,d2,g in S[k-i]:
                S[k].add((j+j2,r+r2,d+d2,conv(f,g)))
                if j and j2:continue
                if not j and not j2:S[k].add((0,r+r2,0,add(f,g)))
                elif j:S[k].add((j,r,d+r2,add(f,g)))
                else:S[k].add((j2,r2,d2+r,add(f,g)))
    for j,r,d,f in S[k]:
        assert j+r+d==k and len(f)==j+1
        if not j:continue
        a=f[-1]
        assert a<=(M[r] if r else 1)
        for t in (1,2,3):assert sum(x*t**i for i,x in enumerate(f))<=a*P[t][j][d]
        # The ternary coefficient identity is independent of optimality.
        n=sum(x*3**i for i,x in enumerate(f))
        assert sigma(n,j-1)<=sum(f)+2*a
        assert weighted_sigma(n,j-1,2)<=sum(x*2**i for i,x in enumerate(f))+a*2**(j-1)
        checks+=1
print('Arbitrary compatible-marker expressions, up to eight symbols:',checks,'states PASS; total',sum(map(len,S)))

# Independent optimal formula DP for witnessed core and actual r,D. Each state (j,s,r,D,p).
# j=0 is the unmarked case: only the maximal face is tracked, all leaves retained.
N=500
W=[set() for _ in range(N+1)];W[1]={(0,1,1,0,(1,))};checks=0;local_strict=0
for n in range(2,N+1):
    ops=[(a,n-a,0) for a in range(1,n//2+1)]+[(a,n//a,1) for a in range(2,isqrt(n)+1) if n%a==0]
    for a,b,op in ops:
        if C[a]+C[b]!=C[n] or (n==4 and not op):continue
        if op:
            for j,s,r,d,f in W[a]:
                for k,u,v,w,g in W[b]:W[n].add((j+k,s+u,r+v,d+w,conv(f,g)))
        else:
            for a1,b1 in ((a,b),(b,a)):
                for j,s,r,d,f in W[a1]:
                    if not s:continue
                    if j:W[n].add((j,s,r,d+C[b1],add(f,(b1,))))
                    else:W[n].add((0,s,C[n],0,(n,)))
    if n==3:W[n].add((1,0,0,0,(0,1)))
    for j,s,r,d,f in W[n]:
        assert r+d==C[n]-3*j
        if not j:continue
        assert f[-1]<=E[r][s]
        lo,hi=interval(n,j,r+d,s,d)
        assert lo<=f[-1]<=hi,(n,j,s,r,d,f,lo,hi)
        assert C[f[-1]]<=r or (f[-1]==1 and r==0)
        if r: assert exists_small(lo,hi,r)
        checks+=1
print('Normalized optimal witnessed states through',N,':',checks,'positive-core states PASS; total',sum(map(len,W)))

# Frontier: reproduce previous additive exterior sieve and compare exact same states.
# Run the interval test on all previous digit survivors; use exact C on small
# coefficient intervals, and retain unknown large intervals.
Q=(2**141-1)//7
for name,n,L,Jmin in [('2^141',2**141,281,12),('Q',Q,274,20),('Q-1',Q-1,273,24),('Q-2',Q-2,272,29)]:
    cap=max(M[i] for i in range(1,L) if 2*M[L-i]>=n)
    exteriors=[a for a in range(1,cap+1) if M[L-C[a]]>=n-a]
    jmax=0
    while 3**(jmax+1)<=n:jmax+=1
    base=tested=kept=interval_reject=small_reject=high_test=high_reject=middle_reject=0
    removed=[];removedpairs=[]; details=[]
    for a in exteriors:
        b=n-a; byj=[]; remain=[]
        for j in range(Jmin,jmax+1):
            R=L-C[a]-3*j
            if R<0:continue
            z=sigma(b,j)
            ss=[s for s in range(1,R//2+1) if E[R][s]>=z]
            if not ss:continue
            base+=len(ss)
            high=b//3**j<=SMALL
            high_test+=len(ss) if high else 0
            tested+=len(ss); survivors=0
            for s in ss:
                # r=R-D may be smaller than 2s: leading projection need not be optimal.
                ok=ok_small=ok_before_middle=False
                for D in range(R-s+1):
                    lo0,hi0=interval(b,j,R,s,D,False)
                    if lo0>hi0:continue
                    if exists_small(lo0,hi0,R-D):ok_before_middle=True
                    lo,hi=interval(b,j,R,s,D)
                    if lo<=hi:
                        ok=True
                        if exists_small(lo,hi,R-D):ok_small=True;break
                if not ok_small and ok_before_middle:middle_reject+=1
                if not ok:interval_reject+=1
                elif not ok_small:small_reject+=1
                else:survivors+=1
            kept+=survivors
            if high:high_reject+=len(ss)-survivors
            if not survivors:removedpairs.append((a,j))
            else:remain.append(j)
        if not remain:removed.append(a)
    print(f'{name}: previous digit survivors {base}; all states tested {tested}; high-core states {high_test}, rejected {high_reject}; interval rejected {interval_reject}; exact-small rejected {small_reject}; additional interior t=2 rejects {middle_reject}; remaining {kept}; fully removed (a,J) pairs {len(removedpairs)}; whole exteriors removed {removed}; a<=2 removed pairs {[p for p in removedpairs if p[0]<=2]}')

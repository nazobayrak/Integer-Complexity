from functools import lru_cache
from math import isqrt

MAX=300
# Exact maximum value for r literal ones; M(0)=0 for omitted additive branch.
M=[0,1,2,3,4]
for r in range(5,301):
    M.append(3**(r//3) if r%3==0 else 4*3**((r-4)//3) if r%3==1 else 2*3**((r-2)//3))
E=[[0]*301 for _ in range(301)]
E[0][0]=1
for r in range(1,301):
    for s in range(1,r+1):
        E[r][s]=max((1+M[i-1])*E[r-i][s-1] for i in range(1,r-s+2))

def sigma(n,j):
    w=0
    for _ in range(j):
        n,d=divmod(n,3);w+=d
    return n+w

@lru_cache(None)
def mindigits(lo,hi,j):
    # Ordinary base-3 digit sum minimum in [lo,hi] subset [0,3**j).
    if lo==0:return 0
    if lo==hi:return sigma(lo,j)
    p=3**(j-1)
    a,x=divmod(lo,p); b,y=divmod(hi,p)
    if a==b:return a+mindigits(x,y,j-1)
    return min(a+mindigits(x,p-1,j-1),a+1)

def minsigma(lo,hi,j):
    assert 0<=lo<=hi
    p=3**j; a,x=divmod(lo,p); b,y=divmod(hi,p)
    if a==b:return a+mindigits(x,y,j)
    return min(a+mindigits(x,p-1,j),a+1)

# Independent brute-force regression for interval digit minimizer.
import random
rng=random.Random(32)
for _ in range(10000):
    lo=rng.randrange(10000);hi=lo+rng.randrange(60);j=rng.randrange(10)
    assert minsigma(lo,hi,j)==min(sigma(x,j) for x in range(lo,hi+1))
print('Interval digit minimizer: 10000 random intervals PASS')

# Exact C and normalized optimal state enumeration. Each state is (J,s,coeff tuple),
# representing any independent face whose link is a union of J triple blocks.
def conv(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return tuple(c)

def sumconst(p,a):return (p[0]+a,)+p[1:]
C=[0]+[1]*MAX
S=[set() for _ in C];S[1]={(0,1,(1,))}
checks=0; strict=0; rootchecks=0; stronger=0
for n in range(2,MAX+1):
    ops=[(C[a]+C[n-a],0,a,n-a) for a in range(1,n//2+1)]
    ops += [(C[a]+C[n//a],1,a,n//a) for a in range(2,isqrt(n)+1) if n%a==0]
    C[n]=min(x[0] for x in ops)
    for l,m,a,b in ops:
        if l!=C[n] or (n==4 and not m):continue
        if m:
            for j,s,p in S[a]:
                for k,t,q in S[b]:S[n].add((j+k,s+t,conv(p,q)))
        else:
            for x,y in ((a,b),(b,a)):
                for j,s,p in S[x]:
                    if not s:continue
                    R=C[n]-3*j; r=C[y]
                    assert sum(p)<=E[R-r][s]
                    assert sigma(x,j)<=sum(p)
                    assert minsigma(max(1,n-M[r]),n-1,j)<=E[R-r][s]
                    rootchecks+=1
                    S[n].add((j,s,sumconst(p,y)))
            if n==3:S[n].add((1,0,(0,1)))
    for j,s,p in S[n]:
        R=C[n]-3*j
        assert len(p)==j+1 and sum(a*3**i for i,a in enumerate(p))==n
        assert s<=R//2
        assert sigma(n,j)<=sum(p)<=E[R][s]
        # E <= M except empty projection convention
        assert E[R][s] <= (M[R] if R else 1)
        strict+=E[R][s] < (M[R] if R else 1)
        checks+=1
print(f'Optimal states through {MAX}: {checks}, root transitions {rootchecks}, E<M on {strict} states; PASS')

# Verify E is the exact attainable maximum for small arbitrary read-once formulas
# with a specified maximal independent face of cardinality s, via independent recurrence.
D=[{} for _ in range(19)];D[1][1]=1
for r in range(2,19):
    for a in range(1,r):
        b=r-a
        for s,x in D[a].items():
            D[r][s]=max(D[r].get(s,0),x+M[b])
            for t,y in D[b].items():D[r][s+t]=max(D[r].get(s+t,0),x*y)
    assert all(D[r][s]==E[r][s] for s in range(1,r+1))
print('Exact witness envelope: all 171 (R,s) pairs through 18 leaves PASS')

# Actual frontier screens at exact leaf caps, not claims of complexity lower bounds.
Q=(2**141-1)//7
for name,n,L,Jmin,root in [('2^141',2**141,281,12,True),('Q',Q,274,20,True),('Q-1',Q-1,273,24,False),('Q-2',Q-2,272,29,False)]:
    pairs=coarse=digits=roots=rootdigits=0
    jmax=0
    while 3**(jmax+1)<=n:jmax+=1
    for j in range(Jmin,jmax+1):
        R=L-3*j
        for s in range(1,R//2+1):
            pairs+=1
            if 3**j*E[R][s]<n:continue
            coarse+=1
            if E[R][s]<sigma(n,j):continue
            digits+=1
            if root:
                # The witness-bearing side contains all selected core triples.
                # Exclude impossible splits of residual leaf budget.
                valid=[r for r in range(1,R-s+1) if 3**j*E[R-r][s]+M[r]>=n]
                if not valid:continue
                roots+=1
                if not any(minsigma(max(1,n-M[r]),n-1,j)<=E[R-r][s] for r in valid):continue
                rootdigits+=1
    print(f'{name}: exact cap {L}, J={Jmin}..{jmax}; candidate pairs {pairs}; value envelope {coarse}; coefficient/digit envelope {digits}; root envelope {roots if root else "NA"}; root digit envelope {rootdigits if root else "NA"}')

# Known-small-exterior version. Costs are exact by recurrence above (all caps <= MAX).
for name,n,L,Jmin in [('2^141',2**141,281,12),('Q',Q,274,20),('Q-1',Q-1,273,24),('Q-2',Q-2,272,29)]:
    cap=max(M[i] for i in range(1,L) if 2*M[L-i]>=n)
    assert cap<=MAX
    exteriors=[a for a in range(1,cap+1) if M[L-C[a]]>=n-a]
    jmax=0
    while 3**(jmax+1)<=n:jmax+=1
    assert all(3**Jmin>a for a in exteriors)
    # Here assume additive root only. For Q-1,Q-2 the theorem is being applied only to additive branches.
    counts=[0,0]; removed=[]; removedj=[]
    for a in exteriors:
        before=after=0; jb=set();ja=set()
        for j in range(Jmin,jmax+1):
            R=L-C[a]-3*j
            if R<0:continue
            # If the core-bearing child is exactly all ternary blocks, empty face is legal there,
            # but at the parent the chosen face must be nonempty. Hence s>=1.
            for s in range(1,R//2+1):
                if 3**j*E[R][s]<n-a:continue
                before+=1;jb.add(j)
                if E[R][s]>=sigma(n-a,j):after+=1;ja.add(j)
        counts[0]+=before;counts[1]+=after
        if before>0 and after==0:removed.append(a)
        if jb-ja:removedj.append((a,sorted(jb-ja)))
    print(f'{name}: additive growth exterior cap {cap}, {len(exteriors)} exteriors; exact-cap (a,J,s) states {counts[0]} -> {counts[1]}; entirely removed exteriors {removed}; fully removed (a,J) pairs {sum(len(v) for _,v in removedj)}; removed J at a=1,2 {[(a,v) for a,v in removedj if a<=2]}')

# Independent finite check of the inverse residual-skeleton construction.
# Original side: DP over all positive read-once formulas, including nonoptimal ones.
A=[set() for _ in range(13)]
A[1]={(1,0,1)}
for L in range(2,13):
    for a in range(1,L):
        b=L-a
        for n,j,s in A[a]:
            for m,k,t in A[b]:
                A[L].add((n*m,j+k,s+t))
                if s:A[L].add((n+m,j,s))
                if t:A[L].add((n+m,k,t))
    if L==3:A[L].add((3,1,0))

@lru_cache(None)
def trees(r):
    if r==1:return (None,)
    return tuple((op,a,b) for i in range(1,r) for a in trees(i) for b in trees(r-i) for op in (0,1))

def residual_info(tree):
    # Return MIS bitmasks, the root support, and (operation, support, child supports)
    # in a globally numbered leaf set.
    idx=0;nodes=[]
    def visit(t):
        nonlocal idx
        if t is None:
            mask=1<<idx;idx+=1;return mask,[mask]
        op,a,b=t;ma,sa=visit(a);mb,sb=visit(b)
        nodes.append((op,ma|mb,ma,mb))
        return ma|mb,(sa+sb if op==0 else [x|y for x in sa for y in sb])
    full,mis=visit(tree)
    return full,mis,nodes

def comps(j,q):
    if q==1:yield (j,);return
    for i in range(j+1):
        for rest in comps(j-i,q-1):yield (i,)+rest

sets=0;tuples=0
for R in range(1,7):
    predicted={(j,s):set() for j in range(3) for s in range(1,R+1)}
    for h in trees(R):
        full,mis,nodes=residual_info(h)
        for S0 in mis:
            s=S0.bit_count()
            # A region visit event is the root or the selected child of an active sum.
            marks=[full]
            for op,mask,a,b in nodes:
                if op==0 and mask&S0:
                    assert bool(a&S0)!=bool(b&S0)
                    marks.append(a if a&S0 else b)
            assert len(marks)<=1+R-s
            events=[tuple(bool(U&m) for m in marks) for U in mis]
            for j in range(3):
                for es in comps(j,len(marks)):
                    val=sum(3**sum(e for e,hit in zip(es,ev) if hit) for ev in events)
                    predicted[j,s].add(val);tuples+=1
    for (j,s),p in predicted.items():
        want={n for n,k,t in A[R+3*j] if k==j and t==s}
        assert p==want,(R,j,s,p^want)
        sets+=1
print(f'Inverse residual skeleton: {sets} full attainable-value sets matched; {tuples} insertion assignments checked; PASS')

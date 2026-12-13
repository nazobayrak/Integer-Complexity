"""Self-contained finite certificate for all 2^a 3^b with 0<=a<=74.
Run with Python 3. No primality or factorization routines are needed.
"""
from functools import lru_cache
from bisect import bisect_left
from height import rows
from tables import maximum
import time

def require(x, info):
    if not x:
        raise ValueError(info)

def ceil_root(z,k):
    if z<=1: return 1
    l,r=0,1<<((z.bit_length()+k-1)//k)
    while r-l>1:
        mid=(l+r)//2
        if mid**k>=z: r=mid
        else: l=mid
    return r

def catalogue(limit,p,r):
    # Retain every necessary cost-m representative of defect <= p/r.
    # Threes may be attached to any representative, at 3 leaves per copy.
    cuts=[ceil_root(3**max(0,m*r-p),3*r) for m in range(limit+1)]
    reps=[[] for _ in cuts]
    atoms=[[] for _ in cuts]
    costs={1:0}
    simple=[(3,3)]
    for m in range(2,limit+1):
        cut=cuts[m]
        adds={m} if m<=4 else set()
        for a in range(1,min(m//2,4)+1):
            j=m-a
            if j%3==0 and 3**(j//3)+a>=cut:
                adds.add(3**(j//3)+a)
            for b in range(j,1,-3):
                scale=3**((j-b)//3)
                for v in reps[b]:
                    n=v*scale+a
                    if n<cut: break
                    adds.add(n)
        products=set()
        for i in range(2,m-1):
            ys=reps[m-i]
            if not ys: continue
            for x in atoms[i]:
                if x*ys[0]<cut: break
                for y in ys:
                    if x*y<cut: break
                    products.add(x*y)
        for n in sorted(adds|products,reverse=True):
            # Omit only if an actual construction at this scale exists.
            z,c=n,m
            while z not in costs and z%3==0:
                z//=3
                c-=3
                if costs.get(z,limit+1)>c and z in costs:
                    # Earlier costs at this z might not allow this padding.
                    # Keeping n anyway is harmless.
                    break
            if costs.get(z,limit+1)<=c: continue
            costs[n]=m
            reps[m].append(n)
            if n not in products:
                atoms[m].append(n)
                simple.append((n,m))
    simple.sort()
    return cuts,costs,simple

def verify(K=74,p=3,r=1):
    start=time.monotonic()
    require(0<p<=3*r and 10<=K, 'parameters')
    chart=list(rows(K))
    H=max(row[-1] for row in chart)
    limit=2*K+3*H
    print(f'Row {K}, height {H}, budget {limit}, defect cutoff {p}/{r}',flush=True)
    M=[maximum(i) for i in range(limit+1)]
    cuts,prices,simple=catalogue(limit,p,r)
    twice=[ceil_root(3**max(0,m*r-2*p),3*r) for m in range(limit+1)]
    print(f'{len(prices):,} representatives including 1, {len(simple):,} possible factors, '
          f'{time.monotonic()-start:.2f} s',flush=True)
    counts=[0]*5
    from batch import screen
    # The two thresholds correspond to defects 1.98 and 3.96.
    cheap=[ceil_root(3**max(0,50*m-99),150) for m in range(limit+1)]
    high=[ceil_root(3**max(0,25*m-99),75) for m in range(limit+1)]
    small=[(f,c) for f,c in simple if f>=cheap[c]]
    large=[(f,c) for f,c in simple if f<cheap[c]]
    del simple
    print(f'Small list {len(small):,}, large list {len(large):,}',flush=True)
    seen=set()
    filtered=None
    # A sum costs <=t only if n <= M[i]+M[t-i] for its smaller
    # operand cost i, with M[t-i]>=ceil(n/2).
    def splits(n,t):
        hi=0
        for i in range(1,t):
            if 2*M[t-i]<n: break
            if M[t-i]+M[i]>=n: hi=M[i]
        for x in range(1,min(n//2,hi)+1):
            c=bisect_left(M,x)
            if c<t and n-x<=M[t-c]:
                yield x,t-c

    @lru_cache(None)
    def possible(n,t):
        if n<=0 or t<1 or n>M[t]: return False
        if n==1: return True
        if n>=cuts[t]:
            counts[0]+=1
            while True:
                if prices.get(n,limit+1)<=t: return True
                if n%3: return False
                n//=3
                t-=3
        require(n>=twice[t], ('insufficient catalogue',n,t))
        counts[1]+=1
        for a,budget in splits(n,t):
            if possible(n-a,budget): return True
        if n<high[t]:
            if filtered is None:
                seen.add(n)
            else:
                require(n in seen, ('new high query',n,t))
                for f,c in filtered:
                    if 2*f>n: break
                    if n%f==0:
                        counts[2]+=1
                        if possible(n//f,t-c): return True
        for f,c in small:
            if 2*f>n: break
            if n%f==0:
                counts[2]+=1
                if possible(n//f,t-c): return True
        return False

    for phase in range(2):
        if phase==1:
            filtered=screen(seen,large)
            print(f'Filtered list {len(filtered):,}, {time.monotonic()-start:.2f} s',flush=True)
            del large
            counts[:]=[0]*5
            possible.cache_clear()
        for a in range(10,K+1):
            for b in range(H+1):
                N=(1<<a)*3**b
                t=2*a+3*b-1
                if N>M[t]: continue
                counts[3]+=1
                for A,z in splits(N,t):
                    counts[4]+=1
                    require(not possible(N-A,z),('unresolved',a,b,A,z))
            if a%10==0 or a==K:
                print(a,counts,round(time.monotonic()-start,3),flush=True)
    print(f'VERIFIED through a={K}, all b. Counts are catalogue lookups, expanded queries, '
          'factor hits, root budgets, and root splits.')
    return counts

if __name__=='__main__':
    import sys
    verify(*map(int,sys.argv[1:]))

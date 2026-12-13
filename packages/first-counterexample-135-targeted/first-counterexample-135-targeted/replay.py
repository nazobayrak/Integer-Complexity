"""Exact factorization-free checks for two additive-root bounds, no previous
power-of-two anchor or archival lower bound is used. Python 3.10+; ~850 MB RAM.
"""
import math
import time
from functools import cache

K = 228
P, R = 13, 4  # low-defect cutoff 13/4; double cutoff 13/2

def maximum(i):
    if i < 5:
        return i
    return (1, 4, 2)[i % 3] * 3**(i // 3 - (i % 3 == 1))

def ceil_root(z, k):
    if z <= 1:
        return 1
    lo, hi = 0, 1 << ((z.bit_length() + k - 1) // k)
    while hi - lo > 1:
        mid = (hi + lo) // 2
        if mid**k >= z:
            hi = mid
        else:
            lo = mid
    return hi

def small_dp(S):
    C = [0, 1] + [0]*(S-1)
    for n in range(2,S+1):
        C[n] = min([C[a]+C[n-a] for a in range(1,n//2+1)] +
                   [C[a]+C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0])
    return C

def catalogue(limit):
    # Extension of mixed.py in the existing project: <= 13/4 defect permits
    # a smaller addend costing <=5, hence values 1..6, with C(6)=5.
    cuts = [ceil_root(3**max(0,m*R-P),3*R) for m in range(limit+1)]
    reps = [[] for _ in cuts]
    atoms = [[] for _ in cuts]
    costs = {1:0}  # empty product of threes, not complexity of literal 1
    simple = [(3,3)]
    for m in range(2,limit+1):
        cut = cuts[m]
        adds = {m} if m<=4 else set()
        for a, ac in ((1,1),(2,2),(3,3),(4,4),(5,5),(6,5)):
            if 2*ac > m:
                continue
            j = m-ac
            if j%3==0 and 3**(j//3)+a>=cut:
                adds.add(3**(j//3)+a)
            for b in range(j,1,-3):
                scale = 3**((j-b)//3)
                for v in reps[b]:
                    n = v*scale+a
                    if n < cut:
                        break
                    adds.add(n)
        products=set()
        for i in range(2,m-1):
            ys = reps[m-i]
            if not ys:
                continue
            for x in atoms[i]:
                if x*ys[0] < cut:
                    break
                for y in ys:
                    if x*y < cut:
                        break
                    products.add(x*y)
        for n in sorted(adds|products,reverse=True):
            z,c=n,m
            while z not in costs and z%3==0:
                z//=3; c-=3
            if costs.get(z,limit+1)<=c:
                continue
            costs[n]=m
            reps[m].append(n)
            if n not in products:
                atoms[m].append(n)
                simple.append((n,m))
    return costs,simple

def main():
    start=time.monotonic()
    M=[maximum(i) for i in range(K+1)]
    C=small_dp(512)
    price,atoms=catalogue(K)
    print('catalogue',len(price),'representatives;',len(atoms),'atoms',flush=True)
    # Sort by exact inverse defect. For the least-defect factor f of a
    # hypothetical optimal flattened product, delta(f) <= delta_budget/2.
    pow3=[3**i for i in range(2*K+1)]
    rows=sorted(((f**3*pow3[K-c],f,c) for f,c in atoms),reverse=True)
    blocks=[]
    for i in range(0,len(rows),128):
        a=rows[i:i+128]
        blocks.append((a[0][0],math.prod(f for _,f,c in a),a))
    del rows,atoms
    print('GCD blocks',len(blocks),flush=True)
    counts=[0]*4
    def add(n,t):
        # If a split has smaller cost i, its smaller VALUE is <= E(i),
        # regardless of which operand has smaller cost.
        width=max([0]+[min(M[i],n//2) for i in range(1,t//2+1)
                        if M[i]+M[t-i]>=n])
        if width>=len(C):
            raise RuntimeError(('uncovered additive width',n,t,width))
        for a in range(1,width+1):
            if t>C[a] and possible(n-a,t-C[a]):
                return True
        return False
    @cache
    def possible(n,t):
        counts[0]+=1
        if t<1 or n>M[t]:
            return False
        if n<len(C):
            return C[n]<=t
        if t*R<=P or 3**(R*t-P)<=n**(3*R):
            counts[1]+=1
            while True:
                if price.get(n,K+1)<=t:
                    return True
                if n%3:
                    return False
                n//=3; t-=3
        if not (t*R<=2*P or 3**(R*t-2*P)<=n**(3*R)):
            raise RuntimeError(('outside certified defect range',n,t))
        if add(n,t):
            return True
        z=n**3*pow3[2*K-t]
        q=math.isqrt(z); q+=q*q<z
        for key,product,A in blocks:
            if key<q:
                break
            counts[2]+=1
            if math.gcd(n,product)==1:
                continue
            for key,f,c in A:
                if key<q:
                    break
                if f>=n or c>t-2 or n%f:
                    continue
                counts[3]+=1
                if possible(n//f,t-c):
                    return True
        return False
    for n,t in [(60273556255291525561533250606132687,226),
                (125150181925978212640000315349110657,228)]:
        if add(n,t):
            raise RuntimeError(('counterexample to claimed bound',n,t))
        print(f'C_plus({n}) >= {t+1}; cumulative counts {counts}',flush=True)
    print('PASS; elapsed seconds',round(time.monotonic()-start,3),flush=True)
if __name__=='__main__':
    main()

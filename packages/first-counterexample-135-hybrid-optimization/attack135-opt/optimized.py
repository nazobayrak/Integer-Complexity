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

class Solver:
    def __init__(self,K=228,block_size=512):
        self.K=K
        self.M=[maximum(i) for i in range(K+1)]
        self.C=small_dp(512)
        self.counts=[0]*6
        self.no={};self.yes={}
        start=time.monotonic()
        self.price,atoms=catalogue(K)
        print('catalogue',len(self.price),'representatives;',len(atoms),'atoms',flush=True)
        self.pow3=[3**i for i in range(2*K+1)]
        pow3=self.pow3
        def key(row):
            f,c=row
            return f**3*pow3[K-c]
        # Store keys only for block leaders. Atom keys computed once by sort,
        # then discarded. Within positive-gcd blocks evaluate key only for divisors.
        atoms.sort(key=key,reverse=True)
        self.blocks=[]
        for i in range(0,len(atoms),block_size):
            a=atoms[i:i+block_size]
            self.blocks.append((key(a[0]),math.prod(f for f,c in a),a))
        del atoms
        print('GCD blocks',len(self.blocks),'setup',round(time.monotonic()-start,3),flush=True)
    def add(self,n,t):
        M,C=self.M,self.C
        if t<2:return False
        if t>self.K:return None
        # For all feasible smaller-cost allocations, a numerical small addend
        # cannot exceed the corresponding maximum. No floating-point screening.
        width=0
        for i in range(1,t//2+1):
            if M[i]+M[t-i]>=n:width=min(M[i],n//2)
        unknown=width>=len(C)
        for a in range(1,min(width,len(C)-1)+1):
            if t<=C[a]:continue
            r=self.possible(n-a,t-C[a])
            if r is True:return True
            unknown|=r is None
        return None if unknown else False
    def possible(self,n,t):
        if t<1:return False
        if t>self.K:return None
        if n>self.M[t]:return False
        if n<len(self.C):return self.C[n]<=t
        if t<=self.no.get(n,0):self.counts[4]+=1;return False
        if t>=self.yes.get(n,self.K+1):self.counts[4]+=1;return True
        self.counts[0]+=1
        r=self._possible(n,t)
        if r is False:self.no[n]=max(t,self.no.get(n,0))
        if r is True:self.yes[n]=min(t,self.yes.get(n,self.K+1))
        return r
    def _possible(self,n,t):
        K=self.K;pow3=self.pow3
        n12=n**12
        if t*R<=P or 3**(R*t-P)<=n12:
            self.counts[1]+=1
            # A stripped unit represents a product of threes, not literal 1;
            # n is above the exact small table here, so at least one 3 is used.
            while t>=0:
                if self.price.get(n,K+1)<=t:return True
                if n%3:return False
                n//=3;t-=3
            return False
        if t*R>2*P and 3**(R*t-2*P)>n12:
            self.counts[5]+=1;return None
        r=self.add(n,t)
        if r is True:return True
        unknown=r is None
        z=n**3*pow3[2*K-t]
        q=math.isqrt(z);q+=q*q<z
        for key,product,A in self.blocks:
            if key<q:break
            self.counts[2]+=1
            g=math.gcd(n,product)
            if g==1:continue
            for f,c in A:
                if f>=n or c>t-2 or g%f:continue
                if f**3*pow3[K-c]<q:continue
                self.counts[3]+=1
                r=self.possible(n//f,t-c)
                if r is True:return True
                unknown|=r is None
        return None if unknown else False

def main():
    import argparse,json
    p=argparse.ArgumentParser();p.add_argument('--limit',type=int,default=228);p.add_argument('--block',type=int,default=512);p.add_argument('--targets');p.add_argument('--output');p.add_argument('--max-extra',type=int,default=15);args=p.parse_args()
    start=time.monotonic();s=Solver(args.limit,args.block)
    old=[(722641,42,60273556255291525561533250606132687,227),(348031,40,125150181925978212640000315349110657,229)]
    rows=old if not args.targets else json.load(open(args.targets))[:args.max_extra]
    results=[]
    for a,c,n,goal in rows:
        begin=time.monotonic();result=s.add(n,goal-1)
        # If outside supported domain, try weaker bounds; no negative result
        # may be inferred from a resource limit or unsupported state.
        best=None
        if result is False:best=goal
        elif result is None:
            for g in range(goal-1,max(goal-5,1),-1):
                if s.add(n,g-1) is False:best=g;break
        print(a,c,n,'goal',goal,'status',result,'bound',best,'seconds',round(time.monotonic()-begin,3),'counts',s.counts,flush=True)
        results.append(dict(a=a,c=c,n=n,goal=goal,status=result,bound=best))
        if args.output:json.dump(results,open(args.output,'w'),indent=2)
    print('elapsed',round(time.monotonic()-start,3),flush=True)
    if not args.targets:assert all(x['bound']==x['goal'] for x in results)
if __name__=='__main__':main()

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
    def __init__(self,K=228,block_size=128,small_table=None):
        self.K=K
        self.M=[maximum(i) for i in range(K+1)]
        self.C=small_dp(512) if small_table is None else open(small_table,"rb").read()
        self.counts=[0]*6
        self.no={};self.yes={};self.factor_stats=[0]*5;self.factor_proofs={};self.factor_cache={};self.prime_cache={};self.high_seen=set()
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
    def prove_prime(self,p):
        # All accepted primes have an explicit trial or Pocklington proof.
        if p in self.prime_cache:return self.prime_cache[p]
        if p<2:return False
        if p<10000:
            ok=all(p%d for d in range(2,math.isqrt(p)+1))
            if ok:self.factor_proofs[str(p)]={'trial':True}
            self.prime_cache[p]=ok;return ok
        from sympy import isprime,factorint
        if not isprime(p):self.prime_cache[p]=False;return False
        fs=factorint(p-1,limit=50000)
        F=1;proof=[]
        for q,e in fs.items():
            q,e=int(q),int(e)
            if not self.prove_prime(q):continue
            for a in range(2,50):
                if pow(a,p-1,p)==1 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1:
                    proof.append([q,e,a]);F*=q**e;break
        ok=(p-1)%F==0 and F*F>p
        if ok:self.factor_proofs[str(p)]={'pocklington':proof}
        self.prime_cache[p]=ok;return ok
    def certified_factors(self,n):
        if n in self.factor_cache:return self.factor_cache[n]
        from sympy import factorint
        self.factor_stats[0]+=1
        fs={int(p):int(e) for p,e in factorint(n,limit=50000).items()}
        if math.prod(p**e for p,e in fs.items())!=n or not all(self.prove_prime(p) for p in fs):
            self.factor_stats[1]+=1;print("UNFACTORED",n,fs,flush=True);self.factor_cache[n]=None;return None
        self.factor_stats[2]+=1
        ds=[1]
        for p,e in fs.items():ds=[d*p**j for d in ds for j in range(e+1)]
        self.factor_cache[n]=sorted(d for d in ds if 1<d<=n//d)
        return self.factor_cache[n]
    def high_defect(self,n,t):
        # Deliberately bounded domain. Unknown is propagated as such.
        if 3**(4*t-32)>n**12 or len(self.high_seen)>=1000:return None
        self.high_seen.add(n)
        r=self.add(n,t)
        if r is True:return True
        unknown=r is None
        ds=self.certified_factors(n)
        if ds is None:return None
        for a in ds:
            b=n//a
            from bisect import bisect_left
            la=max(bisect_left(self.M,a),self.no.get(a,0)+1);lb=max(bisect_left(self.M,b),self.no.get(b,0)+1)
            if a<len(self.C):la=self.C[a];hi=la
            else:hi=min(t-lb,self.yes.get(a,self.K+1))
            if b<len(self.C):lb=self.C[b];hi=min(hi,t-lb)
            for i in range(la,min(hi,t-lb)+1):
                self.factor_stats[3]+=1
                ra=self.possible(a,i)
                if ra is False:continue
                rb=self.possible(b,t-i)
                if rb is False:continue
                if ra is True and rb is True:return True
                unknown=True
        self.factor_stats[4]+=1
        return None if unknown else False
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
            self.counts[5]+=1;return self.high_defect(n,t)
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
    p=argparse.ArgumentParser();p.add_argument('--limit',type=int,default=228);p.add_argument('--block',type=int,default=128);p.add_argument('--small-table');p.add_argument('--targets');p.add_argument('--output');p.add_argument('--max-extra',type=int,default=15);args=p.parse_args()
    start=time.monotonic();s=Solver(args.limit,args.block,args.small_table)
    old=[(722641,42,60273556255291525561533250606132687,227),(348031,40,125150181925978212640000315349110657,229)]
    rows=old if not args.targets else json.load(open(args.targets))[:args.max_extra]
    results=[]
    for a,c,n,goal in rows:
        if a<len(s.C):
            u=s.C[a-1]+1
            width=max([0]+[min(s.M[i],a//2) for i in range(1,(u-1)//2+1) if s.M[i]+s.M[u-1-i]>=a])
            assert min([u]+[s.C[i]+s.C[a-i] for i in range(1,width+1)])==c
        assert a*n==2**135-1 and c+goal==269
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
        if args.output:
            json.dump(results,open(args.output,'w'),indent=2)
            json.dump(s.factor_proofs,open(args.output+'.primes.json','w'),indent=2)
        print('factor stats',s.factor_stats,flush=True)
    print('elapsed',round(time.monotonic()-start,3),flush=True)
    if not args.targets:assert all(x['bound']==x['goal'] for x in results)
if __name__=='__main__':main()

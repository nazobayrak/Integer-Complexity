"""Factor-free additive lift: exact cutoffs, finite regression on exact table."""
from hybrid_fast import catalogue,ceil_root,maximum
import bisect, time, random, math
N=3_000_000
C=open('small-costs.bin','rb').read();assert len(C)>N
K=60
cut_light=[ceil_root(3**max(0,4*t-13),12) for t in range(K+1)]
cut_lift=[ceil_root(3**max(0,5*t-21),15) for t in range(K+1)]
assert 56**60<3*55**60 # correction 3 log_3(56/55)<1/20
assert 56**3<3*47**3 # correction < 1
assert 3**(5*7-21)>2**15 # C(a) <= 6 if delta <= 4.2, a <= b

def build(N):
    # A cap based on value and defect, not on the unknown factorization.
    cap=min(K, next(t for t in range(1,K+1) if cut_light[t]>N)-1)
    reps,_=catalogue(cap)
    light={1:1}
    for v,c in reps.items():
        if v==1:v,c=3,3
        while v<=N and c<=cap:
            if v>=cut_light[c]:light[v]=min(light.get(v,K+1),c)
            v*=3;c+=3
    lift={}
    def record(f,t):
        if f<=N and f>=cut_lift[t]:lift[f]=min(lift.get(f,K+1),t)
    for f in range(2,min(N,55)+1):
        record(f,min(C[a]+C[f-a] for a in range(1,f//2+1)))
    for b,c in light.items():
        for a in range(1,5):
            if b>=a and b+a>=56:record(b+a,c+C[a])
    return light,lift

start=time.monotonic();light,lift=build(N)
reference={}
for f in range(2,N+1):
    t=min(C[a]+C[f-a] for a in range(1,min(f//2,4 if f>=56 else 27)+1))
    if f>=cut_lift[t]:reference[f]=t
assert light=={n:C[n] for n in range(1,N+1) if n>=cut_light[C[n]]}
assert lift==reference,(len(lift),len(reference),list(set(lift)^set(reference))[:20])
# Independently exhaust unrestricted additive partitions through 2000.
for f in range(2,2001):
    t=min(C[a]+C[f-a] for a in range(1,f//2+1))
    assert lift.get(f)==(t if f>=cut_lift[t] else None)
print('light values',len(light),'lifted additive values',len(lift),'exact coverage',N,flush=True)
# No divisor oracle: iterate additive candidates, use divisibility and exact
# complementary cost. Compare with full divisor enumeration for regression.
# Select all budgets from growth lower bound through actual C(n)+1, capped
# by defect 8.4 (twice the lift cutoff).
cut_product=[ceil_root(3**max(0,5*t-42),15) for t in range(K+1)]
items=sorted(lift.items());rng=random.Random(135)
nums=list(range(4,1000))+rng.sample(range(1000,N+1),500)
# Build witnesses and use candidates only up to n/2 where BOTH sides are
# light-lifted; otherwise the smaller-defect atom may be larger than sqrt(n).
checks=0;eligible=0
for n in nums:
    # reference minimal product-root cost by actual divisors, unrestricted.
    best=min((C[a]+C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0),default=K+1)
    # For product-root complexity, flatten optimal product into unrestricted
    # optimal factors. Even if overall C(n) is smaller, defect budget is additive.
    candidate=min((c+C[n//f] for f,c in items if f<n and n%f==0),default=K+1)
    lo=next(t for t in range(1,K+1) if maximum(t)>=n)
    for t in range(lo,min(K,C[n]+2)+1):
        if n<cut_product[t]:continue
        assert (candidate<=t)==(best<=t),(n,t,best,candidate)
        checks+=1
    eligible+=best<=K and n>=cut_product[best]
print('factor-free product decision comparisons',checks,'integers',len(nums),'eligible products',eligible,'elapsed',round(time.monotonic()-start,3),flush=True)

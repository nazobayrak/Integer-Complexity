"""Small exhaustive checks and integer boundary checks for the digit proof."""
from height import Height,ds,small_table,terminal_cost
from math import isqrt
from gmpy2 import mpz,iroot
if not __debug__: raise RuntimeError("use normal Python")
h=Height()
for n,c in enumerate(h.dp):
    if not n:continue
    x=n
    while x%3==0:x//=3;c-=3
    assert 2**c>=x*x
    if terminal_cost(n,h.dp[n])<=410:
        assert h.cost[x]<=terminal_cost(n,h.dp[n])
print("All 512 terminal inequalities passed")
# Compare with an independent bottom-up DP, all sums and product pairs.
T=8192
dp=[T]*(T+1);dp[1]=1
for n in range(2,T+1):
    dp[n]=min(dp[n],min(dp[x]+dp[n-x] for x in range(1,n//2+1)))
    for x in range(2,min(n,T//n)+1):
        dp[x*n]=min(dp[x*n],dp[x]+dp[n])
assert dp[1:513]==h.dp[1:]
for n in range(1,T+1):
    z=terminal_cost(n,dp[n])+1
    if z<=800:assert h.allowed(n,z),n
print("No false rejection among",sum(terminal_cost(n,dp[n])+1<=800 for n in range(1,T+1)),"eligible exact costs out of",T)
for a in range(78,85):
    D,rows=h.bounds(a)
    for x in rows:
        for b in [3,7,30,140,1000]:
            assert ds((1<<a)*3**b-x)==ds((1<<a)-1)+2*b-ds(x-1)
    print(a,D,sum(map(len,rows.values())),max(max(bs,default=0) for bs in rows.values()))
for t in [1,512,610]:
    for p in [1990,2030,3981,2989,7010]:
        def direct(i):
            y,e=iroot(mpz(3)**max(i*1000-p,0),3000)
            return int(y)+int(not e)
        assert direct(t)==(direct(t+3)+2)//3
print("Digit identities and ceiling-root checks passed")
for x in range(1,6):assert 4097**3000 <= 3**x * (4097-x)**3000
print("Addition charges passed")

from math import log,isqrt
from fractions import Fraction
from itertools import combinations_with_replacement
from functools import lru_cache
T=4096
C=[0]*T;C[1]=1
for n in range(2,T):
    C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,isqrt(n)+1):
        if n%a==0:C[n]=min(C[n],C[a]+C[n//a])
# Defect <= 1+5 eps iff 3^(cost-11)*2^15 <= n^3
# Represent exact comparisons by normalized ratio 3^cost/n^3.
def ratio(n,c): return Fraction(3**c,n**3)
cap=Fraction(3**11,2**15)
def strip(n,c):
    while n%3==0:n//=3;c-=3
    return n,c
small={}
for n in range(1,T,2):
    if ratio(n,C[n])<=cap:
        d,k=strip(n,C[n]);
        if d>1:small[d]=min(small.get(d,1000),k)
print('odd normalized small factors:',sorted(small.items()))
# A defect <= 11/20 terminal factor must be smooth, canonical, binary exponent <=5.
for n in range(2,T):
    if 3**(20*C[n])<=3**11*n**60:
        a=n;r=s=0
        while a%2==0:a//=2;r+=1
        while a%3==0:a//=3;s+=1
        assert a==1 and r<=5 and C[n]==2*r+3*s,(n,C[n],r,s,a)
# Odd terminal factors cost > 1/2 defect => at most 3, and actually > 0.6 => at most 2.
assert all(3**(5*c)>3**3*d**15 for d,c in small.items())
# test compatibility via actual v2=1 and v61=1 modulo 4*61^2.
M=4*61**2;period=610;H=[pow(3,v,M) for v in range(period)];assert pow(3,period,M)==1
# reduce mod 244 then exact lift automatically since ord61=10, ord61^2=610.
assert pow(3,10,61)==1 and pow(3,10,61**2)!=1

def ok(n):return n%4==2 and n%61==0 and n%61**2!=0
@lru_cache(None)
def binomial(c):
    return next((v for v,h in enumerate(H) if ok(1+c*h)),None)
# enumerate no large correction in interior core
hits=[]
for k in range(3):
    for ds in combinations_with_replacement(sorted(small),k):
        d=1;cost=0
        for f in ds:d*=f;cost+=small[f]
        if ratio(d,cost)<=cap and binomial(d%M)!=None:hits.append((ratio(d,cost),d,cost,'small product',binomial(d%M)))
# one large correction, odd core 1+2^r 3^u; normalized defect invariant under ternary shift.
# For fixed r smallest admissible u within full period gives minimum displayed defect.
for r in range(1,6):
    for u,h in enumerate(H):
        if binomial((1+2**r*h)%M)!=None:
            d=1+2**r*3**u;cost=1+2*r+3*u
            if ratio(d,cost)<=cap:hits.append((ratio(d,cost),d,cost,f'nested core r={r},u={u}',binomial(d%M)))
            break
hits.sort()
print('W=1 best candidate(s):')
for R,d,c,shape,v in hits[:10]:print(d,c,shape,'outer v',v,'threshold',1+c-3*log(d,3))
# W=2 all regions have binary cores total exponent <=5. Drop outer multiplier (must odd, hence ternary).
# For modular feasibility only need u,v mod 10 for mod244. If solution has valuation exactly one mod61^2 via a lift, directly verify using H.
# using complete H enumeration for each r,s until witness.
for rtotal in range(6):
    out=[]
    for r in range(rtotal+1):
        s=rtotal-r
        for shape in ('nested','product'):
            # mod4*61 feasibility then exact verification via independent lifts
            candidates=[]
            for u in range(10):
                for v in range(10):
                    a=2**r*H[u];b=2**s*H[v]
                    n=1+a*(1+b) if shape=='nested' else (1+a)*(1+b)
                    if n%4==2 and n%61==0:candidates.append((u,v))
            for u,v in candidates:
                found=False
                for i in range(61):
                    for j in range(61):
                        a=2**r*H[u+10*i];b=2**s*H[v+10*j]
                        n=1+a*(1+b) if shape=='nested' else (1+a)*(1+b)
                        if ok(n):out.append((shape,r,s,u+10*i,v+10*j));found=True;break
                    if found:break
                if found:break
    # a=2 with 2^r 3^u: if r=0 odd; if r>=1 coefficients both even, premium bounded.
    print('W=2 exponent',rtotal,'hits',out)
assert len(hits)==1 and hits[0][1:3]==(23329,29)
assert 3**27<23329**3<3**28
assert 3**(20*28)<=3**11*23329**60 # cost 28 would violate smooth rigidity
assert hits[0][0]<Fraction(3**11,2**15)
assert ok(1+23329*pow(3,2,M))
print('Exact threshold = 30 - 3 log_3(23329); witness exponent 2 mod 610.')

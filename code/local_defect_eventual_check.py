from math import gcd,log
from decimal import Decimal,localcontext

def crt(a,m,b,n):
    g=gcd(m,n);assert (b-a)%g==0
    k=n//g
    return (a+m*((b-a)//g*pow(m//g,-1,k)%k))%(m*k) if k>1 else a%m

def lift(p,r,a,j):
    m=r
    assert (1+2*pow(3,a,p))%p==0
    for s in range(2,j+1):
        mod=p**s
        opts=[a+t*m for t in range(p) if (1+2*pow(3,a+t*m,mod))%mod==0]
        assert len(opts)==1
        a=opts[0];m*=p
    return a,m

# Explicit proof cutoff for P={5,7}: N=10, d<=3 and block value >=5^4.
eps=2-3*log(2)/log(3);D=1+eps
err=3*log(1+6/625)/log(3)
assert int(D/eps)==10 and err<eps and 2*(1-err)>D and 2-err>D
print('epsilon',eps,'D',D,'uniform correction bound',err,'cutoff j=31')
# Check first-rung compatibility: y=1 fails and y=2 succeeds.
assert {i%4 for i in range(4) if (1+pow(3,i,5))%5==0}=={2}
assert {i%6 for i in range(6) if (1+pow(3,i,7))%7==0}=={3}
assert {i%4 for i in range(4) if (1+2*pow(3,i,5))%5==0}=={3}
assert {i%6 for i in range(6) if (1+2*pow(3,i,7))%7==0}=={1}
prev=None
for j in range(1,41):
    a,m=lift(5,4,3,j);b,n=lift(7,6,1,j);L=m*n//gcd(m,n);z=crt(a,m,b,n)
    assert 0<z<L and (1+2*pow(3,z,5**j))%(5**j)==0 and (1+2*pow(3,z,7**j))%(7**j)==0
    if prev:assert z%prev[1]==prev[0] and z>=prev[0]
    prev=(z,L)
    if j<=5 or j>=31:
        with localcontext() as c:
            c.prec=60
            # log10 gap asymptotic: log10(3/(2 ln 3)) - z log10 3.
            approx=(Decimal(3)/(2*Decimal(3).ln())).log10()-Decimal(z)*Decimal(3).log10()
        print('j',j,'least a',z,'period',L,'asymptotic log10 gap',approx)
print('40 exact CRT/lifting checks passed; first five exponents illustrative, exact minimum theorem for j>=31 only')

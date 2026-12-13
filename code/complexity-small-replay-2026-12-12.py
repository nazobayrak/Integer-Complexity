from math import isqrt
N=6000
C=[0,1]; M=[0,10**9]
for n in range(2,N+1):
    a=min(C[i]+C[n-i] for i in range(1,n//2+1))
    m=min((C[d]+C[n//d] for d in range(2,isqrt(n)+1) if n%d==0),default=10**9)
    C.append(min(a,m)); M.append(m)
print('DP limit',N)
for n in [107,214,428,856,321,299,598,897,46,55,82,121,253,529,649,1081]:
    print(n,C[n],M[n] if M[n]<10**9 else 'prime')
print('composite atoms <=4000',sum(C[n]<M[n]<10**9 for n in range(2,4001)))
for p in [2,3,5,7,11,13,23]: print('m(p)',p,min(C[p::p]))
print('m<1000 coprime6 with positive gain',sum(any(C[m*2**a*3**b]<C[m]+2*a+3*b for a in range(14) for b in range(9) if m*2**a*3**b<=N) for m in range(2,1000) if m%2 and m%3))

# S58 standalone exact child screen. Python 3, no factorizer in verify.
import math,itertools,hashlib
from functools import cache
Z=1595769991147752711540202777137227161
B=233
M=[125,128,169,243,343,256,729]
cert={"1259":[[2,17,37],2],"1409":[[2,2,2,2,2,2,2,11],3],"2081":[[2,2,2,2,2,5,13],3],"2819":[[2,1409],2],"3821":[[2,2,5,191],3],"50291":[[2,5,47,107],2],"120397":[[2,2,3,79,127],2],"481589":[[2,2,120397],2],"575077":[[2,2,3,17,2819],2],"692347":[[2,3,23,29,173],2],"924683":[[2,11,11,3821],2],"1570427":[[2,11,13,17,17,19],2],"4154083":[[2,3,692347],2],"5779069":[[2,2,3,481589],6],"12563417":[[2,2,2,1570427],3],"41570057":[[2,2,2,11,227,2081],3],"175887839":[[2,7,12563417],7],"564955289":[[2,2,2,17,4154083],3],"2110654069":[[2,2,3,175887839],2],"84426162761":[[2,2,2,5,2110654069],3],"132199537627":[[2,3,3,13,564955289],3],"766757318236601":[[2,2,2,5,5,29,132199537627],3],"160592705528483":[[2,151,575077,924683],2],"963556233170899":[[2,3,160592705528483],2],"2396708307587019551":[[2,5,5,131,1259,50291,5779069],11]}
@cache
def prime(p):
    if p<=1000:
        return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
    F,a=cert[str(p)]
    return math.prod(F)==p-1 and all(prime(q) for q in F) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(F))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,B+1)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,B+1))
hashes={125:'5bec1c9e0663865f878b2e574dfb0933e576afec7c68c0b8a3215804b685e35e',128:'1dece2a246f859bea6a278c6c8ca638f3893404573647fc2195088b4e515a991',169:'a93fc7e1dad549b1117a34b92da56ca76898a8100199b69dbfc41ab805a8011f',243:'26272498276c5f943275e0bce91cb66ad58e06cc6dbb2138745e82898e2c19f9',343:'863bd92430a6ee7afe1d74d887ce31cad04d438ef1683af90396ad42637eb5c9',256:'98a9a23318c2d1d3c2610f996e936cb104a0efc6282a2d5540eb0e723b2c2ba1',729:'5623a371cd221d1bbdcfab90d80bed4ad3e2fc157baf8168a222706821d38a9c'}
D={}
for m in M:
    raw=open('m'+str(m),'rb').read()
    assert hashlib.sha256(raw).hexdigest()==hashes[m]
    T=D[m]=[list(map(int,l.split())) for l in raw.splitlines()]
    assert len(T)==233 and all(len(r)==m and max(r)==E[b] and all(v==0 or v%m==j for j,v in enumerate(r)) for b,r in enumerate(T))
    assert all(all(x<=y for x,y in zip(a,b)) for a,b in zip(T,T[1:]))
C=[0,1]
for n in range(2,1001):
    C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
# Independent screen does not require inherited bounds: these two are pinned imports.
known={Z-1:232,Z:233}
def ok(n,b):
    if b<1:return False
    if n<=1000:return C[n]<=b
    if known.get(n,0)>b or E[b]<n:return False
    assert b<=232
    return all(n<=D[m][b][n%m] for m in M)
def screen(n,b,F):
    assert math.prod(F)==n and all(prime(p) for p in F)
    cap=min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
    assert cap<=1000
    A=[(a,b-C[a]) for a in range(1,cap+1) if ok(n-a,b-C[a])]
    ds=sorted(set(math.prod(s) for k in range(len(F)+1) for s in itertools.combinations(F,k)))
    P=[]
    for a in ds:
        if 1<a<=math.isqrt(n):
            alloc=[i for i in range(1,b) if ok(a,i) and ok(n//a,b-i)]
            if alloc:P.append([a,alloc])
    return cap,A,P
F=[593,41570057,84426162761,766757318236601]
F2=[691,963556233170899,2396708307587019551]
assert screen(Z,233,F)==(6,[(1,232),(2,231)],[])
assert screen(Z-2,231,F2)==(3,[],[])
known[Z-2]=232
assert screen(Z,233,F)==(6,[(1,232)],[])
print('S58: Z-2 excluded at 231; Z at 233 retains additive ID 1 only in independent screen.')

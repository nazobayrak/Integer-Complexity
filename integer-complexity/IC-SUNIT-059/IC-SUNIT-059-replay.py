from collections import Counter
from fractions import Fraction as F
from hashlib import sha256
from math import gcd,isqrt,prod
from sys import argv

P=(2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53)
N=4096
C=[0,1];plus=[None,None]
for n in range(2,N+1):
    w=min(C[k]+C[n-k] for k in range(1,n//2+1))
    plus.append(w)
    C.append(min(w,min((C[k]+C[n//k] for k in range(2,isqrt(n)+1)
                       if n%k==0),default=w)))

def strip(n,p):
    v=0
    while n%p==0:
        v+=1
        n//=p
    return n,v

def smooth(n):
    n,u=strip(n,2)
    n,v=strip(n,3)
    return (2*u+3*v) if n==1 else None

def weigh(n):
    w=0; rad=1; powp={}
    for p in P:
        if n==1: break
        n,k=strip(n,p)
        if k:
            powp[p]=k
            rad*=p
            w+=k*C[p]
    assert n==1
    bonus=min(powp.get(2,0),powp.get(23,0))+min(powp.get(5,0),powp.get(11,0))
    return max(1,w-bonus),rad

assert C[46]==C[2]+C[23]-1 and C[55]==C[5]+C[11]-1
assert all(C[n]==weigh(n)[0] for n in range(1,59))
small=[n for n in range(5,N+1) if smooth(n) is not None]
assert all(plus[n]>C[n] and C[n]==smooth(n) for n in small)
assert max(n for n in small if n<=58)==54
print(f'Canonical costs and strictly nonoptimal additive roots: {len(small)} smooth values up to {N}.')
print('Atoms 46 and 55 reproduce all optimal costs through 58.')

hist=Counter(); scope=Counter(); mingap=1000; ex=[]; pairs=set()
last_r=0
dig=sha256()
with open(argv[1],'rb') as stream:
    for line in stream:
        dig.update(line)
        if not line.strip() or line.startswith(b'#'):continue
        fields=line.split()
        assert len(fields)==7 and fields[2]==b'+' and fields[4]==b'='
        r,a,b,c=int(fields[0][:-1]),int(fields[1]),int(fields[3]),int(fields[5])
        assert a+b==c and 0<a<=b<c and gcd(a,b)==1
        assert r>=last_r
        if r!=last_r:
            pairs.clear()
            last_r=r
        assert (a,b) not in pairs
        pairs.add((a,b))
        wa,ra=weigh(a);wb,rb=weigh(b);wc,rc=weigh(c)
        assert ra*rb*rc==r
        p=max(p for p in P if r%p==0)
        hist[p]+=1
        sc=smooth(c)
        if sc is not None and c>=5:
            case=wa+wb-sc
            assert case>0,(a,b,c,case)
            scope[p]+=1
            if case<mingap:
                ex=[];mingap=case
            if case==mingap:ex.append((a,b,c))
hash=dig.hexdigest()
assert hash=='80f3cd4e2535285f9a5c5811d9646b60523f7caef6fb0506202af761a743da98'
assert sum(hist.values())==1663449 and sum(v for p,v in hist.items() if p<=47)==839638
assert sum(v for p,v in hist.items() if p<=43)==412791
print(f'{sum(hist.values())} validated rows; {sum(scope.values())} smooth c>=5; min gap {mingap}; examples {ex}')
assert pow(3,8)+1==6562
def req(heavy,remaining,saved):
    # ratio is 3 to the power of the defect lower bound.
    rhs=F(9,8)*F(3,1)*F(N,N+1)**3*heavy*remaining*3**saved
    a=0
    while F(9,8)**a<rhs:a+=1
    return a
g5=F(6,5)**3;g82=F(177147,68921)
assert g82<3*F(58,59)**3
print('q=3 necessary a, then a for a saving:',
      [req(g82,g5,s) for s in (0,1)], [req(g82,g82,s) for s in (0,1)])


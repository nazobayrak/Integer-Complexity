"""Exact check of conditional unit-root 2^135 -> 2^131 restriction.
No third-party packages. Run normally (without -O) to enable assertions.
"""
from math import gcd, prod, isqrt
from itertools import product
from fractions import Fraction
from functools import lru_cache
FACTORS = {131: {263: 1, 10350794431055162386718619237468234569: 1},
 135: {7: 1,
       31: 1,
       73: 1,
       151: 1,
       271: 1,
       631: 1,
       23311: 1,
       262657: 1,
       348031: 1,
       49971617830801: 1}}
CERT = {2: (1, {}),
 3: (2, {2: 1}),
 5: (2, {2: 2}),
 7: (3, {2: 1, 3: 1}),
 11: (2, {2: 1, 5: 1}),
 13: (2, {2: 2, 3: 1}),
 17: (3, {2: 4}),
 19: (2, {2: 1, 3: 2}),
 23: (5, {2: 1, 11: 1}),
 29: (2, {2: 2, 7: 1}),
 31: (3, {2: 1, 3: 1, 5: 1}),
 37: (2, {2: 2, 3: 2}),
 41: (6, {2: 3, 5: 1}),
 43: (3, {2: 1, 3: 1, 7: 1}),
 47: (5, {2: 1, 23: 1}),
 59: (2, {2: 1, 29: 1}),
 61: (2, {2: 2, 3: 1, 5: 1}),
 67: (2, {2: 1, 3: 1, 11: 1}),
 73: (5, {2: 3, 3: 2}),
 83: (2, {2: 1, 41: 1}),
 131: (2, {2: 1, 5: 1, 13: 1}),
 151: (6, {2: 1, 3: 1, 5: 2}),
 167: (5, {2: 1, 83: 1}),
 173: (2, {2: 2, 43: 1}),
 263: (5, {2: 1, 131: 1}),
 271: (6, {2: 1, 3: 3, 5: 1}),
 631: (3, {2: 1, 3: 2, 5: 1, 7: 1}),
 877: (2, {2: 2, 3: 1, 73: 1}),
 1289: (6, {2: 3, 7: 1, 23: 1}),
 1777: (5, {2: 4, 3: 1, 37: 1}),
 5077: (2, {2: 2, 3: 3, 47: 1}),
 7109: (2, {2: 2, 1777: 1}),
 11329: (7, {2: 6, 3: 1, 59: 1}),
 12329: (3, {2: 3, 23: 1, 67: 1}),
 23311: (3, {2: 1, 3: 2, 5: 1, 7: 1, 37: 1}),
 45317: (2, {2: 2, 11329: 1}),
 102103: (5, {2: 1, 3: 1, 7: 1, 11: 1, 13: 1, 17: 1}),
 227489: (3, {2: 5, 7109: 1}),
 262657: (5, {2: 9, 3: 3, 19: 1}),
 348031: (3, {2: 1, 3: 3, 5: 1, 1289: 1}),
 1238789: (2, {2: 2, 61: 1, 5077: 1}),
 64875199: (3, {2: 1, 3: 1, 877: 1, 12329: 1}),
 49971617830801: (11, {2: 4, 3: 3, 5: 2, 45317: 1, 102103: 1}),
 114282372716711: (11,
                   {2: 1, 5: 1, 11: 1, 23: 1, 29: 1, 41: 1, 167: 1, 227489: 1}),
 4114641232003272535381657: (10,
                             {2: 3,
                              3: 1,
                              7: 1,
                              173: 1,
                              1238789: 1,
                              114282372716711: 1}),
 10350794431055162386718619237468234569: (3,
                                          {2: 3,
                                           37: 1,
                                           131: 1,
                                           64875199: 1,
                                           4114641232003272535381657: 1})}

@lru_cache(None)
def prime(n):
    if n == 2: return True
    a, f = CERT[n]
    assert all(2 <= p < n and e >= 1 and prime(p) for p,e in f.items())
    assert prod(p**e for p,e in f.items()) == n-1
    assert pow(a,n-1,n)==1
    assert all(gcd(pow(a,(n-1)//p,n)-1,n)==1 for p in f)
    return True

def proper_divisors(k):
    f=FACTORS[k]
    assert all(prime(p) for p in f)
    assert prod(p**e for p,e in f.items()) == 2**k-1
    return sorted(prod(p**e for p,e in zip(f,es))
                  for es in product(*(range(v+1) for v in f.values())))[1:-1]

B,D=2**135-1,2**131-1
fs,gs=proper_divisors(135),proper_divisors(131)
# Order the restricted factors by placing the smaller factor first.
# Its original partner need not be smaller.
hits=[]
for g in gs:
    h=D//g
    if g>h:continue
    for f in fs:
        u=B//f
        for m in range(8):
            if (g<=f and h<=u and f*2**m<=g*3**m
                and u*2**(7-m)<=h*3**(7-m)
                and (f==g)==(m==0) and (u==h)==(m==7)):
                hits.append((f,g,m,u,h))
print('Verified complete prime factorisations; divisors:',len(fs),len(gs))
print('Paired ratio survivors:',hits)
assert [(f,g,m) for f,g,m,_,_ in hits]==[(1897,263,5)]

nmax=max(max(f,g) for f,g,*_ in hits)
c=[0,1]+[0]*(nmax-1)
for n in range(2,nmax+1):
    c[n]=min(c[j]+c[n-j] for j in range(1,n//2+1))
    for j in range(2,isqrt(n)+1):
        if n%j==0:c[n]=min(c[n],c[n//j]+c[j])
for f,g,m,_,_ in hits:
    print(f'C({f})={c[f]}, C({g})={c[g]}, difference={c[f]-c[g]}, required={m}')
    assert c[f]-c[g]!=m
print('PASS: no unit-root first-admissible-layer Boolean restriction at k=135, e=1.')

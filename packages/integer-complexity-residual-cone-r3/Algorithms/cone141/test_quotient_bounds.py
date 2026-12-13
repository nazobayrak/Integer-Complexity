"""Differential checks for R3 search. Run after make prepare-r3."""
from bisect import bisect_left, bisect_right
from random import Random
from r3 import R3Tables
from r3_heavy import R3Heavy, quotient_hits
from atoms import eligible

T=R3Tables()
rng=Random(141)
C=T.C
search=R3Heavy(T,[])

# Use all small factors (a superset of the atom catalogue). Compare
# against a direct scan using cross-multiplication, including equality.
factors=[(f,C[f]) for f in range(2,301)]
def reference(n,t):
    return tuple((d,k) for d,k in factors if n%d==0 and 2*d<=n
                 and k+2<=t and n**3*3**(2*k)<=d**6*3**t)

cases=0
for f,c in factors[:40]:
    for n in (4,9,27,81,105,256,360,729,840,2310,65536):
        for t in range(C[n],C[n]+7):
            if not eligible(f*n,t+c,f,c):continue
            parent=reference(f*n,t+c)
            assert (f,c) in parent
            child=quotient_hits(n,t,parent)
            assert child==reference(n,t)
            cases+=1
assert cases>1000

# A positive screen must imply the original verifier inequality. Include
# powers of three and both endpoints of the exact small table.
def weight(x):
    floor=bisect_right(T.p3,x**3)+3
    if x<len(C) and C[x]<floor:return 283
    return max(floor,T.low(x),*(bisect_left(R[1][x%m],x) for m,R in T.res.items()))

xs=[2,3,4,len(C)-1,len(C),len(C)+1]+[3**i for i in range(1,41)]
xs.extend(rng.randrange(2,2**60) for _ in range(300))
for _ in range(5000):
    a,b=rng.choices(xs,k=2)
    h=bisect_right(T.p3,(a*b)**3)+rng.randrange(6,10)
    if search.heavy_excluded(a,b,h):
        assert weight(a)+weight(b)>=h
print('PASS',cases,'quotient scans and 5000 heavy pairs')

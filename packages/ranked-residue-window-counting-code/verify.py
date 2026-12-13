"""Independent small-budget reachable-set oracle and sparse carry checks."""
from itertools import combinations, product
from collections import Counter
from pathlib import Path
import csv, random, math
P=Path(__file__).parent
rows={(int(r['k']),int(r['d'])):tuple(int(r[z]) for z in ('all','add','product')) for r in csv.DictReader((P/'counts.csv').open())}
# exact leaf-count (rather than at-most DP) with explicit cumulative unions
B=22
exact=[set() for _ in range(B+1)]; exact[1]={1}
allset={1}; aset=set(); pset=set(); checks=0
for b in range(2,B+1):
    a=set(); p=set(); mult=set()
    for i in range(1,b):
        for x in exact[i]:
            for y in exact[b-i]:
                a.add(x+y); mult.add(x*y)
                if x>1 and y>1:p.add(x*y)
    exact[b]=a|mult; allset|=exact[b]; aset|=a; pset|=p
    for d in range(6):
        if b-d>=3 and (b-d)%3==0:
            k=(b-d)//3; lo=3**k
            got=tuple(sum(n>=lo for n in s) for s in (allset,aset,pset))
            if got!=rows[k,d]: raise RuntimeError((k,d,got,rows[k,d]))
            checks+=3
print('independent exact-cost count comparisons:',checks)
# Explicit distinct ternary digit families from the degree lower proof.
checks=0
for (k,d),(u,a,p) in rows.items():
    if k<=d or k<2: continue
    bounds=(math.comb(k,d),math.comb(k-1,d-1) if d else 0,math.comb(k-1,d))
    if any(v<w for v,w in zip((u,a,p),bounds)):raise RuntimeError((k,d,bounds,(u,a,p)))
    checks+=3
print('binomial lower bound comparisons:',checks)
# Canonical carry, compare with independent integer expansion; coefficients may collide.
def canon(tokens):
    c=Counter(tokens)
    while True:
        k=next((i for i,v in c.items() if v>=3),None)
        if k is None:break
        c[k]-=3;c[k+1]+=1
    return tuple(sorted(((i,v) for i,v in c.items() if v),reverse=True))
def digits(n):
    out=[];i=0
    while n:
        n,r=divmod(n,3)
        if r:out.append((i,r))
        i+=1
    return tuple(reversed(out))
rng=random.Random(726)
for _ in range(10000):
    d=rng.randrange(1,6); ex=[rng.randrange(31) for _ in range(d)]
    terms=[(rng.randrange(1,10),rng.randrange(1<<d)) for j in range(rng.randrange(1,12))]
    tokens=[];value=0
    for coef,mask in terms:
        e=sum(ex[i] for i in range(d) if mask>>i&1);tokens.extend([e]*coef);value+=coef*3**e
    if canon(tokens)!=digits(value):raise RuntimeError('carry mismatch')
    # Lexicographic sparse tuple comparison is exact, including prefix cases.
    other=value+rng.randrange(-min(value,100),101)
    if (canon(tokens)>digits(other))!=(value>other):raise RuntimeError('comparison mismatch')
print('carry and sparse comparison checks: 10000 each')

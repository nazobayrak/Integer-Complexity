"""Joint prime threshold calculation, using exact CRT inclusion-exclusion.
Uses the preceding one-correction catalogue and modular classification.
"""
from fractions import Fraction
from itertools import combinations
from math import gcd,log
from functools import lru_cache
import csv
# Load definitions only: no display/regression rerun.
from pathlib import Path
exec(Path(__file__).with_name('prime_division_phase1.py').read_text().split('# Verify modular test')[0])
@lru_cache(None)
def congr(p,k,c):
    if not member(p,k,c): return None
    m=p**k; x=(-pow(c,-1,m))%m; r=1
    t=ord3(p,k)
    for v in range(t):
        if r==x: return (v,t)
        r=r*3%m
    raise AssertionError((p,k,c))
def crt(A,B):
    if A is None or B is None: return None
    a,m=A;b,n=B; g=gcd(m,n)
    if (b-a)%g:return None
    u=n//g
    t=((b-a)//g*pow(m//g,-1,u))%u if u>1 else 0
    return ((a+m*t)%(m*u),m*u)
def joint_density(spec,h,c):
    base=(0,1); forbidden=[]
    for p,a,j in spec:
        r=vp(h,p)
        if r>=j:return Fraction(0)
        k=a-r
        base=crt(base,congr(p,k,c))
        if base is None:return Fraction(0)
        f=congr(p,k+1,c)
        if f is not None: forbidden.append(f)
    density=Fraction(1,base[1])
    for s in range(1,len(forbidden)+1):
        for S in combinations(forbidden,s):
            v=base
            for f in S: v=crt(v,f)
            if v is not None: density+=Fraction((-1)**s,v[1])
    assert density>=0
    return density
def joint(spec):
    for ratio,h,c,cost in pairs:
        d=joint_density(spec,h,c)
        if d:return ratio,h,c,cost,d
    return None
# Independent brute force for small cases.
from math import lcm
checks=0
for p,q in combinations([2,5,7,11,13],2):
    for a,b in [(1,1),(1,2),(2,1),(2,2)]:
        period=lcm(ord3(p,a+1),ord3(q,b+1))
        if period>20000:continue
        for h,c in [(1,c) for c in core]:
            den=joint_density(((p,a,1),(q,b,1)),h,c)
            count=sum((1+c*pow(3,v,p**(a+1)))%p**a==0 and (1+c*pow(3,v,p**(a+1)))%p**(a+1)!=0 and (1+c*pow(3,v,q**(b+1)))%q**b==0 and (1+c*pow(3,v,q**(b+1)))%q**(b+1)!=0 for v in range(period))
            assert den==Fraction(count,period),(p,q,a,b,h,c,den,count,period)
            checks+=1
print('Independent CRT density regressions',checks)
ps=[2,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
rows=[]
for p,q in combinations(ps,2):
    spec=((p,1,1),(q,1,1));v=joint(spec);x=threshold(p,1,1);y=threshold(q,1,1)
    base=max(x[0],y[0]);
    if v:
        ratio,h,c,cost,d=v; value=cost-3*log(h*c,3); diff=3*0 # display only
        base_display=log(float(base),3)
        rows.append((p,q,'EXACT',h,c,cost,value,base_display,value-base_display,str(d),ratio>base))
    else:rows.append((p,q,'>=1.999','','','','',log(float(base),3),'','',True))
with Path('simultaneous_division_phase1.csv').open('w') as f:
    w=csv.writer(f);w.writerow(['p','q','status','h','c','cost_offset','joint_threshold','max_individual','excess','density','strictly_larger']);w.writerows(rows)
from collections import Counter
print('pair statuses',Counter(r[2] for r in rows),'strict',sum(r[-1] for r in rows))
print('largest gaps:')
for r in sorted(rows,key=lambda r:float(r[8]) if r[8]!='' else 2,reverse=True)[:30]:print(r)
for p,q in [(5,7),(5,17),(11,23),(23,47),(13,71),(2,11)]:
    print('Pair',p,q,joint(((p,1,1),(q,1,1))))
for spec in [((5,1,1),(7,1,1),(17,1,1)),((11,2,1),(23,1,1)),((2,3,1),(11,2,1)),((23,1,1),(47,1,1),(71,1,1))]:
    print('Joint',spec,joint(spec))

"""Complete the infinite binomial-core tail in one-correction phase <2,
for pair demands a=j=1. Uses exact modular periods, no complexity table.
"""
from math import lcm,gcd
from fractions import Fraction
import csv
from pathlib import Path
from functools import lru_cache
exec(Path(__file__).with_name('simultaneous_division_phase1.py').read_text().split('# Independent brute force')[0])
@lru_cache(None)
def log_table(p,k):
    m=p**k; r=1; table={}
    for e in range(ord3(p,k)):
        table[r]=e; r=r*3%m
    assert r==1
    return table
@lru_cache(None)
def local_classes(p,c):
    if c%p==0:return None,None
    r=(-pow(c,-1,p))%p; s=log_table(p,1).get(r)
    if s is None:return None,None
    r=(-pow(c,-1,p*p))%(p*p); t=log_table(p,2).get(r)
    return (s,ord3(p,1)),None if t is None else (t,ord3(p,2))
def allowed(p,q,cp,cq):
    A,A1=local_classes(p,cp);B,B1=local_classes(q,cq)
    base=crt(A,B)
    if base is None:return False
    d=Fraction(1,base[1]);X=crt(base,A1);Y=crt(base,B1)
    if X:d-=Fraction(1,X[1])
    if Y:d-=Fraction(1,Y[1])
    XY=crt(X,Y)
    if XY:d+=Fraction(1,XY[1])
    assert d>=0
    return d>0
rows=list(csv.DictReader(open('simultaneous_division_phase1.csv')))
print('Infinite-core tail tests (p,q,period,first feasible u>=8; None means no hit):')
remain=[]
for r in rows:
    if r['status']=='EXACT':continue
    p=int(r['p']);q=int(r['q']); period=lcm(ord3(p,2),ord3(q,2));u0=8
    rp=pow(3,u0,p*p);rq=pow(3,u0,q*q);hit=None
    for u in range(u0,u0+period):
        if allowed(p,q,(1+rp)%(p*p),(1+rq)%(q*q)):
            hit=u;break
        rp=rp*3%(p*p);rq=rq*3%(q*q)
    print(p,q,period,hit,flush=True)
    if hit is not None:
        r['status']='EXACT_TAIL';r['h']='1';r['c']=f'3^{hit}+1';r['cost_offset']=str(3*hit+2);r['joint_threshold']=f'2-3log_3(1+3^(-{hit}))'
    else:
        r['status']='>=2';remain.append((p,q))
print('Remaining no phase-one solution:',remain)
# Exact phase-two boundary for odd pairs with individual threshold 1.
# Construct separate exact-valuation binomials with the other prime absent.
for r in rows:
    if r['status']!='>=2':continue
    p=int(r['p']);q=int(r['q'])
    if p==2 or q==2:continue
    if threshold(p,1,1)[0]!=3 or threshold(q,1,1)[0]!=3:continue
    P=lcm(ord3(p,2),ord3(q,2));a=b=None
    for v in range(P):
        u=1+pow(3,v,p*p);z=1+pow(3,v,q*q)
        if a is None and u%p==0 and u%(p*p)!=0 and z%q!=0:a=v
        if b is None and z%q==0 and z%(q*q)!=0 and u%p!=0:b=v
        if a is not None and b is not None:break
    if a is not None and b is not None:
        r['status']='EXACT_TWO';r['joint_threshold']='2';r['c']=f'product binomials e1={a}, e2={b} mod {P}'
        print('Exact boundary 2:',p,q,'period',P,'exponents',a,b)
with open('simultaneous_phase2_boundary.csv','w') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
from collections import Counter
print('Final status counts',Counter(r['status'] for r in rows))
# Complete the boundary 2 by testing pure-ternary-core two-correction forms.
def local_rhs(p,x,x2):
    t=log_table(p,1).get(x%p)
    if t is None:return None,None
    u=log_table(p,2).get(x2%(p*p))
    return (t,ord3(p,1)), None if u is None else (u,ord3(p,2))
def allowed_classes(A,A1,B,B1):
    base=crt(A,B)
    if base is None:return None
    X=crt(base,A1);Y=crt(base,B1);XY=crt(X,Y)
    d=Fraction(1,base[1])- (Fraction(1,X[1]) if X else 0)-(Fraction(1,Y[1]) if Y else 0)+(Fraction(1,XY[1]) if XY else 0)
    assert d>=0
    if not d:return None
    # Find a residue witness by scanning the intersection class (finite period).
    P=lcm(base[1],A1[1] if A1 else 1,B1[1] if B1 else 1)
    for v in range(base[0],P,base[1]):
        if all(f is None or v%f[1]!=f[0] for f in (A1,B1)):return v,P
    raise AssertionError('positive density without witness')
print('Boundary two nested/weight-two tests:')
for r in rows:
    if r['status']!='>=2':continue
    p=int(r['p']);q=int(r['q']);P=lcm(ord3(p,2),ord3(q,2))
    w=allowed_classes(*local_rhs(p,-2,-2),*local_rhs(q,-2,-2))
    if w:
        r['status']='EXACT_TWO';r['joint_threshold']='2';r['c']=f'2+3^v, v={w[0]} mod {w[1]}'
        print(p,q,r['c']);continue
    if p==2 or q==2:
        print(p,q,'NO (parity)');r['status']='>2';continue
    a=b=1;hit=None
    for u in range(P):
        x=-(1+pow(a,-1,p*p));y=-(1+pow(b,-1,q*q))
        w=allowed_classes(*local_rhs(p,x,x),*local_rhs(q,y,y))
        if w:hit=(u,w);break
        a=a*3%(p*p);b=b*3%(q*q)
    if hit:
        u,(v,R)=hit;r['status']='EXACT_TWO';r['joint_threshold']='2';r['c']=f'1+3^u(1+3^v), u={u} mod {P}, v={v} mod {R}'
        print(p,q,r['c'])
    else:
        r['status']='>2';print(p,q,'NO after',P,'u residues')
print('Updated status counts',Counter(r['status'] for r in rows))
with open('simultaneous_phase2_boundary.csv','w') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)

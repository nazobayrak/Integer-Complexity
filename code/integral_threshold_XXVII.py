"""Exact CRT replay for integer threshold two; conditional on published defect<1 list and project partition/lifting theorem."""
from itertools import combinations
from math import gcd,lcm
from sympy import primerange,n_order
Y=sorted(set([2**a for a in range(10)]+[5*2**a for a in range(4)]+[7*2**a for a in range(3)]+[13,19]))
def vp(n,p):
    v=0
    while n%p==0: v+=1;n//=p
    return v
P=list(primerange(5,200))
r={p:int(n_order(3,p)) for p in P}
e={p:vp(3**r[p]-1,p) for p in P}
def local(p,q):
    E=e[p]+vp(r[q],p)
    mod=p**E; R=r[p]*p**(E-e[p]); rev={pow(3,i,mod):i for i in range(R)}
    assert len(rev)==R
    lin=[rev.get(-pow(y,-1,mod)%mod) if y%p else None for y in Y]
    roots=[(u,rev[(-1-x)%mod]) for x,u in rev.items() if (-1-x)%mod in rev]
    return R,lin,roots
witness=[];tested=0
for p,q in combinations(P,2):
    if min(vp(r[p],2),vp(r[q],2))==0 or vp(r[p],2)==vp(r[q],2):continue
    tested+=1
    R,lp,x=local(p,q);S,lq,y=local(q,p);g=gcd(R,S)
    assert gcd(R*p**3,S*q**3)==g
    if any(a is not None and b is not None and (a-b)%g==0 for a,b in zip(lp,lq)):continue
    if {(a%g,b%g) for a,b in x}&{(a%g,b%g) for a,b in y}:continue
    witness.append((p,q))
print('distinct-positive-signature pairs tested:',tested)
print('certified threshold-two pairs:',len(witness),witness)
assert (5,41) in witness
for p,q in [(5,41),(41,5)]:
    R,lin,roots=local(p,q)
    print('witness local',p,'modulus order',R,'linear feasible',[(y,b) for y,b in zip(Y,lin) if b is not None],'nonlinear',roots)
checks=0
# Check exact order formulas, valuations and mutual nondivisibility for all certified pairs.
for p,q in witness:
    for j in range(1,11):
        a=r[p]*p**max(0,j-e[p])//2;b=r[q]*q**max(0,j-e[q])//2
        assert (1+pow(3,a,p**j))%p**j==0
        assert (1+pow(3,b,q**j))%q**j==0
        assert (1+pow(3,a,q))%q!=0
        assert (1+pow(3,b,p))%p!=0
        checks+=1
print('order/exclusive-support checks:',checks)
for j in range(1,6):
    print('5,41',j,2*5**(j-1),4*41**(j-1))

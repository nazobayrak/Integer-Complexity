from math import gcd
from decimal import Decimal, localcontext
from sympy import factorint, n_order
from itertools import product

# General elementary cyclotomic residue lemma, for base 3.
count=0
for q in (3,5,7,11):
    for a in (1,2,3,5,9,27,81):
        X=3**a; Q=sum(X**i for i in range(q)); target=sum(X**i for i in range(q-1))
        assert pow(3,q*a,Q)==1
        vals=[(-pow(3,s,Q))%Q for s in range(q*a)]
        assert min(vals)==target and vals.count(target)==1
        count+=len(vals)
print('general cyclotomic residue checks:',count)
Y=sorted(set([2**i for i in range(10)]+[5*2**i for i in range(4)]+[7*2**i for i in range(3)]+[13,19]))
for t in range(1,7):
    a=3**(t-1); X=3**a; Q=X*X+X+1; M=3*a
    residues={(-pow(3,s,Q))%Q for s in range(M)}
    assert min(residues)==X+1
    assert (1+X)*pow(3,a,Q)%Q==Q-1
    compatible=[y for y in Y if y%Q in residues]
    first=next(b for b in range(1,a+1) if (1+3**b)%Q in residues)
    assert first==a
    if t>=3: assert not compatible
    with localcontext() as ctx:
        ctx.prec=max(100,a+20)
        gap=Decimal(3)*(1+Decimal(3)**(-a)).ln()/Decimal(3).ln()
    print('t',t,'a',a,'fixed cores compatible',compatible,'first nested exponent',first,'gap',format(gap,'.9E'))
    if t<=3:
        fac=factorint(Q);assert all(int(n_order(3,p**e))==M for p,e in fac.items())
        print('factorization',fac)

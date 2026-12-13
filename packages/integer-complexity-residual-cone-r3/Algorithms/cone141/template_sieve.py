"""Optional exact symbolic budget-content and joint-activation sieves.
Multilinear coefficient maps use a bit mask for each monomial support.
Not part of the explicit-atom production search or its performance claims.
"""
from math import gcd
from itertools import product

def weight(mask,h):return sum(w for i,w in enumerate(h) if mask>>i&1)
def submasks(mask):
    s=mask
    while True:
        yield s
        if not s:return
        s=(s-1)&mask

def transform(F,r,h):
    """F(3^r_i + 3^r_i*(3^h_i-1)*Y_i), exact support coefficients."""
    if len(r)!=len(h) or any(x<0 for x in r) or any(x<=0 for x in h):raise ValueError('exponent domain')
    if any(m<0 or m>=1<<len(h) for m in F):raise ValueError('support domain')
    A=[3**x for x in r];D=[a*(3**w-1) for a,w in zip(A,h)];P={}
    for m,c in F.items():
        for s in submasks(m):
            v=c
            for i in range(len(h)):
                if m>>i&1:v*=D[i] if s>>i&1 else A[i]
            P[s]=P.get(s,0)+v
    return P

def content(P,h,S):
    g=0
    for m,c in P.items():
        if m and weight(m,h)<=S:g=gcd(g,c)
    return g

def divides(g,d):return d==0 if g==0 else d%g==0

def possible_content(P,h,S,N):return divides(content(P,h,S),N-P.get(0,0))

def activation_price(P,h,N):
    d=N-P.get(0,0);best=None
    for V in range(1<<len(h)):
        w=weight(V,h)
        if best is not None and w>=best:continue
        g=0
        for I in submasks(V):
            if I:g=gcd(g,P.get(I,0))
        if divides(g,d):best=w
    return best

def mandatory_divisor(P,h,S):return gcd(P.get(0,0),content(P,h,S))

def evaluate(F,values):
    z=0
    for m,c in F.items():
        for i,x in enumerate(values):
            if m>>i&1:c*=x
        z+=c
    return z

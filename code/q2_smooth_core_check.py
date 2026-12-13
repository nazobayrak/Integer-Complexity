#!/usr/bin/env python3
"""Exact q=2 normalized smooth-core relaxation, no primality/floating point.
Every even core of binary exponent >=3 has form 2^u 3^x + 3^y + 3^z,
u in {1,2}, min(x,y,z)=0, ternary valuation zero (proof in note).
Enumerate ALL triples in this relaxation for pure powers through supplied bound.
"""
import sys
from itertools import combinations

def scan(A):
    powers={1:0}; p=1
    while p < 1 << A:
        p*=3; powers[p]=len(powers)
    def pexp(n):
        return powers.get(n) if n>0 else None
    def v3(n):
        # repeated exact division; n positive
        e=0
        while n%3==0:
            n//=3;e+=1
        return e
    def pair(R,c,d):
        if R<=0:return set()
        out=set()
        # equal exponent: no need to use v3(R) because c+d can be divisible by 3
        if R%(c+d)==0:
            j=pexp(R//(c+d))
            if j is not None:out.add((j,j))
        # distinct exponents: the smaller equals v3(R), since c,d are units mod 3
        j=v3(R); P=3**j; W=R//P
        if (W-c)>0 and (W-c)%d==0:
            t=pexp((W-c)//d)
            if t is not None and t>0:out.add((j,j+t))
        if (W-d)>0 and (W-d)%c==0:
            t=pexp((W-d)//c)
            if t is not None and t>0:out.add((j+t,j))
        return out
    rows=[]
    for a in range(3,A+1):
        n=1<<a
        for u in (1,2):
            co=(1<<u,1,1); sol=set()
            # It suffices to consider x=0 or y=0, using symmetry y<->z.
            for i in (0,1):
                j,k=[j for j in range(3) if j!=i]
                for ej,ek in pair(n-co[i],co[j],co[k]):
                    e=[0]*3;e[j]=ej;e[k]=ek
                    x,y,z=e;y,z=sorted((y,z))
                    assert (1<<u)*3**x+3**y+3**z==n and min(x,y,z)==0
                    sol.add((x,y,z))
            for x,y,z in sorted(sol):
                e=(x,y,z); k=max(e)
                # Every q=2 display needs at least u twos and k threes.
                # Literal-one charges are omitted, making this a lower bound.
                lower=2*u+3*k
                # Exact cheapest representation over all three possible groupings,
                # not necessarily normalized or globally optimal.
                costs=[]
                for i in range(3):
                    j,l=[j for j in range(3) if j!=i]
                    v=min(e[j],e[l]); cst=0
                    for ind,h in ((i,e[i]),(j,e[j]-v),(l,e[l]-v)):
                        w=2*u*(ind==0)+3*h
                        cst+=w or 1
                    costs.append(cst+3*v)
                rows.append((a,u,x,y,z,lower,min(costs)))
    return rows

def regression():
    # Independent direct triple enumeration for a<=16.
    brute=set()
    for u in (1,2):
        for x in range(12):
            for y in range(12):
                for z in range(y,12):
                    if min(x,y,z):continue
                    N=(1<<u)*3**x+3**y+3**z
                    if N&(N-1):continue
                    a=N.bit_length()-1
                    if 3<=a<=16:brute.add((a,u,x,y,z))
    assert brute=={r[:5] for r in scan(16)}
    print('Independent direct enumeration through a=16 agrees:',len(brute),'triples')

if __name__=='__main__':
    regression(); A=int(sys.argv[1]) if len(sys.argv)>1 else 20000
    rows=scan(A)
    print('Exact relaxed scan: 3 <= a <=',A)
    print('a,u,x,y,z,leaf lower bound,cheapest grouped display')
    for row in rows:print(','.join(map(str,row)))
    print('Total triples:',len(rows))
    print('Triples with a saving possible by exact grouped cost:',sum(r[-1]<2*r[0] for r in rows))

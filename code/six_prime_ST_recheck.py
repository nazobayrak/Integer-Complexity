#!/usr/bin/env python3
"""Exact ST integration check; input is the archived certified matching table."""
from functools import cache
from math import prod
P=(5,7,11,31,103,443)
s=(5,6,8,11,15,20)
blocks={1<<i:c for i,c in enumerate(s)}
for i,j,c in [(0,2,12),(0,5,23),(2,5,26),(1,3,16),(1,4,20),(3,4,25),(4,5,34)]:
    blocks[(1<<i)|(1<<j)]=c
@cache
def m(q):
    if not q:return 0
    v=q&-q
    return min(c+m(q^b) for b,c in blocks.items() if b&q==b and b&v)
E=[0,1]
for k in range(2,65):
    E.append(max(max(E[j]+E[k-j],E[j]*E[k-j]) for j in range(1,k)))
first=second=0
for i,p in enumerate(P):
    for q in range(1,64):
        if q&(1<<i):continue
        b=prod(P[j] for j in range(6) if q&(1<<j))
        if m(q)<=2*s[i]:first+=1
        else:
            assert b*p*p>2*E[m(q)-1],(p,q,m(q))
            second+=1
assert (first,second)==(74,112)
print(f'ST: {first+second} cases, {first} first alternative, {second} second alternative; PASS')


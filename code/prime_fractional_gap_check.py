#!/usr/bin/env python3
# Exact minimum-multiple complexity for all subsets of {2,23,41}.
from math import isqrt
N=4374
C=[0,1]+[10**9]*(N-1)
for n in range(2,N+1):
    c=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,isqrt(n)+1):
        if n%a==0: c=min(c,C[a]+C[n//a])
    C[n]=c
E=[1,1]+[0]*23
for l in range(2,25):
    E[l]=max(max(E[a]+E[l-a],E[a]*E[l-a]) for a in range(1,l))
for M,L in [(2,2),(23,11),(41,12),(46,12),(82,13),(943,22),(1886,24)]:
    assert E[L-1]<=N
    smaller=[(j,C[j]) for j in range(M,E[L-1]+1,M)]
    assert all(c>=L for j,c in smaller)
    assert C[M]==L
    print(f'm({M})={L}; E({L-1})={E[L-1]}; tested multiples={smaller}')
# Verify integer triangle allocation formula by independent finite enumeration.
from itertools import product
count=0
for a,b,c in product(range(11),repeat=3):
    best=max(x+y+z for x in range(min(a,b)+1) for y in range(min(a-x,c)+1) for z in range(min(b-x,c-y)+1))
    assert best==min((a+b+c)//2,a+b+c-max(a,b,c))
    count+=1
print('triangle allocation checks:',count)


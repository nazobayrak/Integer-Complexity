#!/usr/bin/env python3
"""Exact independent replay of squarefree transfer and the denominator-three example."""
from math import prod,isqrt
from functools import cache
from bisect import bisect_left
from itertools import product
from fractions import Fraction
P=(5,11,29,47)
# (value, supplied cost); constants are flat sums of ones.
def lit(n):return n,n
def add(*v):return sum(n for n,c in v),sum(c for n,c in v)
def mul(*v):return prod(n for n,c in v),sum(c for n,c in v)
one,two,three,four,five=map(lit,range(1,6))
N9=mul(three,three); N7=add(one,mul(two,three)); N13=add(one,mul(three,four))
N11=add(two,N9); N29=add(one,mul(four,N7)); N47=add(two,mul(N9,five))
N43=add(one,mul(two,three,N7)); N16=mul(four,four)
blocks={1:five,2:N11,4:N29,8:N47,
        3:add(one,mul(two,three,N9)),5:add(one,mul(N16,N9)),
        9:add(one,mul(two,N9,N13)),10:add(one,mul(three,four,N43)),
        14:add(one,mul(N16,add(one,mul(two,four,N9,N13))))}
assert blocks=={1:(5,5),2:(11,8),4:(29,11),8:(47,13),3:(55,12),5:(145,15),9:(235,17),10:(517,20),14:(14993,30)},blocks
@cache
def match(s):
 if not s:return 0
 i=s&-s
 return min(c+match(s^q) for q,(n,c) in blocks.items() if q&i and q&s==q)
M={s:prod(p for i,p in enumerate(P) if s>>i&1) for s in range(1,16)}
E=[0,1]+[0]*40
for k in range(2,len(E)):E[k]=max(max(E[a]+E[k-a],E[a]*E[k-a]) for a in range(1,k))
N=1200;C=[0,1]+[10**9]*(N-1)
for n in range(2,N+1):
 v=min(C[a]+C[n-a] for a in range(1,n//2+1))
 for a in range(2,isqrt(n)+1):
  if n%a==0:v=min(v,C[a]+C[n//a])
 C[n]=v
@cache
def can(n,k):
 if k<1 or n>E[k]:return False
 if n<=N:return C[n]<=k
 for a in range(2,isqrt(n)+1):
  if n%a:continue
  b=n//a
  for s in range(bisect_left(E,a),k-bisect_left(E,b)+1):
   if can(a,s) and can(b,k-s):return True
 for s in range(1,k//2+1):
  for a in range(max(1,n-E[k-s]),min(n-1,E[s])+1):
   if can(a,s) and can(n-a,k-s):return True
 return False
cnt=0
for s,n in M.items():
 h=match(s)
 for j in range(n,E[h-1]+1,n):
  assert not can(j,h-1),(s,j,h);cnt+=1
 print('subset',s,n,h,E[h-1]//n)
print('independent targeted exclusions:',cnt,can.cache_info())
# General strict-violation transfer criterion, all born subsets disjoint from repeated p.
checks=0; numerical=0
for i,p in enumerate(P):
 for q,b in M.items():
  if q>>i&1:continue
  checks+=1
  if match(q)<=2*match(1<<i):continue
  numerical+=1;assert b*p*p>2*E[match(q)-1],(p,q)
print('squarefree transfer:',checks,'cases,',numerical,'using integer-break inequality')
# Candidate vertex; verify every coalition, and all four independent tight columns.
c=(Fraction(14,3),Fraction(22,3),Fraction(31,3),Fraction(37,3))
for s in M:assert sum(c[i] for i in range(4) if s>>i&1)<=match(s)
tight=[s for s in M if sum(c[i] for i in range(4) if s>>i&1)==match(s)]
assert tight==[3,5,9,14],tight
print('vertex',c,'tight masks',tight,'sum',sum(c))
# Independent exhaustive allocation DP compared with closed formula.
@cache
def H(x):
 if not any(x):return 0
 i=next(i for i,a in enumerate(x) if a)
 return min(l+H(tuple(a-(q>>j&1) for j,a in enumerate(x)))
            for q,(n,l) in blocks.items() if q>>i&1 and all(a>=1 for j,a in enumerate(x) if q>>j&1))
def formula(x):
 a,b,c,d=x;Y=b+c+d;u=min(b,d);m=min(b,c,d)
 save=min(Y,a+u+m,(a+Y+m)//2,(a+u+Y)//2,(a+2*Y)//3)
 return 5*a+8*b+11*c+13*d-save
profiles=0
for x in product(range(9),repeat=4):
 assert H(x)==formula(x),(x,H(x),formula(x));profiles+=1
print('allocation regression',profiles,'profiles, PASS')
for k in range(1,13):assert H((k,)*4)==(104*k+2)//3
print('equal-demand ray k=1..12, PASS')


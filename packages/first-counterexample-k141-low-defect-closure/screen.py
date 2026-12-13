from collections import defaultdict
from bisect import bisect_left
from math import isqrt
from functools import lru_cache
import json
K=281; N=2**141
M=[0]+[i if i<5 else (1,4,2)[i%3]*3**(i//3-(i%3==1)) for i in range(1,K+1)]
C=[0,1]+[0]*3000
for n in range(2,len(C)):
 C[n]=min(C[i]+C[n-i] for i in range(1,n//2+1))
 for i in range(2,isqrt(n)+1):
  if n%i==0:C[n]=min(C[n],C[i]+C[n//i])
T=defaultdict(lambda:[[],[],[]]);mods=set()
for line in open('residues.tsv'):
 m,l,r,*vals=map(int,line.split());mods.add(m)
 for j,v in enumerate(vals):assert len(T[m,r][j])==l;T[m,r][j].append(v)
@lru_cache(None)
def low(n,kind=0):
 if n==1:return 1 if kind==0 else K+1
 return max(C[n] if n<len(C) else 0,*(bisect_left(T[m,n%m][kind],n) for m in mods))
def width(n,h):return max([min(n//2,M[i]) for i in range(1,h) if 2*M[h-i]>=n and M[i]+M[h-i]>=n],default=0)
if __name__=='__main__':
 for e in (1,2,3,4):
  h=282-e; w=width(N,h); A=[a for a in range(1,w+1) if M[h-C[a]]>=N-a]; P=[a for a in A if low(N-a,2)<=h-C[a]]
  print(e,w,len(A),len(P),P,flush=True)

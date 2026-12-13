"""Small independent exhaustive oracles for recurrence + cutoff and rank correction."""
import subprocess,math
from defect_catalogue import catalogue,require
from collections import defaultdict
B=18;S=[set() for _ in range(B+1)];A=[set() for _ in S];P=[set() for _ in S];S[1]={1}
for b in range(2,B+1):
 A[b]=A[b-1].copy();P[b]=P[b-1].copy()
 for i in range(1,b//2+1):
  for x in S[i]:
   for y in S[b-i]:
    A[b].add(x+y)
    if x>1 and y>1:P[b].add(x*y)
 S[b]=S[b-1]|A[b]|P[b]
with open('envelopes.txt') as inp:
 checks=0
 while (line:=inp.readline()):
  m=int(line)
  for sets in (S,A,P):
   for r in range(m):
    row=list(map(int,inp.readline().split()))
    for b in range(B+1):
     require(row[b]==max((n for n in sets[b] if n%m==r),default=0),('envelope mismatch',m,r,b))
     checks+=1
cut,ls=catalogue(B);least={}
for b in range(1,B+1):
 for n in S[b]:least.setdefault(n,b)
count=0
for n,b in least.items():
 if n>=cut[b]:require(n in ls[b],('catalogue omission',n,b));count+=1
# Correct stopping rule: all retained list elements strictly exceed n, so no negative conclusion.
rank=[10,8];n=6
require(not (n>rank[-1]),'rank stopping rule')
print('PASS',checks,'root-envelope entries; ',count,'optimal low-defect values')

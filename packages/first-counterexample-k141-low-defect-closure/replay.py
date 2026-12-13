# Independent verifier of all claimed unrestricted rows and additive targets.
# Reads proofs, reconstructs widths and all catalogue-covered product splits.
from lowdefect import *
from pathlib import Path
from time import monotonic

def replay(files):
 data=[json.load(open(f)) for f in files]; rows={}
 for d in data:
  for n,g,*_ in d['rows']:
   assert n>=len(small) and g<=K+1
   rows[n]=max(rows.get(n,0),g)
 def L(n):return max(lower(n),rows.get(n,0))
 # Derive complete divisor candidate lists from maximal claimed integers.
 maximal=[]; lists={}
 for n in sorted(rows,reverse=True):
  parent=next((m for m in maximal if m%n==0),None)
  if parent is None: maximal.append(n);lists[n]=candidates(n)
  else:lists[n]=[d for d in lists[parent] if d<n and n%d==0]
 addchecks=prodchecks=0
 for n,g in sorted(rows.items()):
  h=g-1;assert h<6 or 3**(h-6)<n**3,(n,g,'defect')
  w=width(n,h);assert w<=2000
  for a in range(1,w+1):
   assert L(a)+L(n-a)>=g,(n,g,'sum',a,L(a),L(n-a));addchecks+=1
  for a,b in set(tuple(sorted((x,n//x))) for x in lists[n]):
   assert 1<a<n and 1<b<n and a*b==n
   assert L(a)+L(b)>=g,(n,g,'prod',a,L(a),L(b));prodchecks+=1
 claims={}
 for d in data:
  targets=d.get('claims',[]) if 'claims' in d else [(d['target'],d['goal'])]
  for n,g in targets:claims[n]=max(g,claims.get(n,0))
 for n,g in claims.items():
  w=width(n,g-1);assert w<=2000
  for a in range(1,w+1):
   assert L(a)+L(n-a)>=g,(n,g,a,L(a),L(n-a));addchecks+=1
  print('VERIFIED additive target',n,g,flush=True)
 print('VERIFIED',len(rows),'rows',len(maximal),'maximal roots',addchecks,'sum checks',prodchecks,'product checks',flush=True)
 return claims
if __name__=='__main__':
 import sys
 replay(sys.argv[1:])

"""Exact finite controls for width-two support-sum NP-completeness.
Mathematical reduction in general-tree-state-and-feasibility §49."""
from math import prod
from random import Random
from itertools import combinations
import json
def exact_cover(sets,n):
 U=(1<<n)-1
 for a in range(1<<len(sets)):
  z=0
  for i,s in enumerate(sets):
   if (a>>i)&1:
    if z&s: break
    z|=s
  else:
   if z==U:return True
 return False
def reduction(sets,n):
 primes=[2,3,5,7,11,13,17,19][:n]
 a=[prod(p for i,p in enumerate(primes) if mask>>i&1) for mask in sets if mask]
 P=prod(a);T=prod(primes)
 return a+[P,T*T],P*T
def selected_weight(a,mask):
 # Independent support OR convolution of the chosen linear forms.
 v=[1,0,0,0]
 for i,x in enumerate(a):
  c,d=(x,1) if mask>>i&1 else (1,x)
  z=[0,0,0,0]
  for b,w in enumerate(v):
   z[b|1]+=w*c
   z[b|2]+=w*d
  v=z
 return v[3]
def check(a,K):
 C=prod(u+1 for u in a)
 tau=C-2*K;assert tau>0 and prod(a)==K*K
 best=0;pp=False;controls=0
 for b in range(1<<len(a)):
  X=prod(u for i,u in enumerate(a) if b>>i&1)
  if X==K:pp=True
  W=selected_weight(a,b);assert W==C-X-K*K//X
  best=max(best,W);controls+=1
 assert (best>=tau)==pp
 return pp,controls
def main():
 rng=Random(10649);cases=1200;controls=0;yes=no=0
 for j in range(cases):
  n=rng.randrange(1,9);m=rng.randrange(0,9)
  sets=[rng.randrange(1,1<<n) for _ in range(m)]
  expected=exact_cover(sets,n)
  a,K=reduction(sets,n);got,c=check(a,K)
  assert got==expected
  controls+=c;yes+=got;no+=not got
 # Tiny full-formula independent subset-support maxima via expansion.
 from pathlib import Path
 import hashlib,runpy
 dep=Path(__file__).with_name("bounded-overlap-support-dp-replay.py")
 b=dep.read_bytes();assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="8c4bba36a56f490e21a4577577cf3435750d6f44"
 mod=runpy.run_path(str(dep));hull,exact,fold=(mod[k] for k in ("hull","exact","fold"))
 full=0;witness=0
 for a in [[1,4],[2,2],[2,8,4],[1,1,1],[3,3,4,4],[2,3,5,30],[2,6,3,1]]:
  N=len(a);P=prod(a);K=__import__('math').isqrt(P);assert K*K==P
  ts=[]
  for i,q in enumerate(a):
   x=('v',0);y=('v',1);r=('v',2+2*i);s=('v',3+2*i)
   ts.append(('+',('*',r,('+',('*',('c',q),x),y)),('*',s,('+',x,('*',('c',q),y)))))
  t=fold(ts,'*');M,p=exact(t);B,R,w,st=hull(t)
  assert not B and w<=2
  v,mask=max(R[N+2].items());assert v[0]==M[N+2][0]
  assert (v[0]>=prod(q+1 for q in a)-2*K)==check(a,K)[0]
  assert sum(c for m,c in p.items() if m&mask==mask)==v[0]
  full+=2**(2*N+2);witness+=1
 print(json.dumps(dict(exact_cover_instances=cases,yes=yes,no=no,selected_support_controls=controls,full_formula_subset_controls=full,full_formula_witnesses=witness)))
if __name__=='__main__':main()

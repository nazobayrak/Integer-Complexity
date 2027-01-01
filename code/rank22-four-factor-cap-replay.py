"""Exact small-budget scalar controls for arity four, no fixed target."""
from fractions import Fraction as F
from itertools import product
from math import prod
import json
O=lambda i: F(7,9) if i in (2,3) else F(25,27) if i==4 else F(79,81) if i==5 else F(1)
E=lambda i: F(2,3) if i in (1,2) else F(8,9) if i==3 else F(1)
def odd_tuples(k,B):
 return [t for t in product(range(2,B+1),repeat=k) if tuple(sorted(t))==t and sum(t)<=B]
def capL2(z):
 arr=odd_tuples(4,z-2)
 return max((prod(map(O,t)),t) for t in arr)
def pure_cap(L,z=15):
 B=z-L
 if L%2==0:
  arr=[(prod(map(O,t)),t) for t in odd_tuples(3,B)]
 else:
  arr=[(E(e)*prod(map(O,t)),(e,*t)) for e in range(1,B+1) for t in odd_tuples(2,B-e)]
 return max(arr) if arr else (F(0),())
def main():
 result={}
 c,t=capL2(15);assert c< F(5,9); result['L2']=[str(c),t]
 caps={L:pure_cap(L) for L in range(4,16)}
 assert caps[4][0]<F(7,9)
 assert caps[5][0]<F(20,27)
 for L in range(6,16):assert caps[L][0]<F(2,3)
 result['pure_caps']={L:[str(c),t] for L,(c,t) in caps.items()}
 # E1 dominated maximal triples and conservative individual lower values.
 triples=[t for t in odd_tuples(3,11) if sum(t)==11]
 P=(1-F(1,3**7))/2
 checks=[]
 for t in triples:
  caps0=[O(i) for i in t]
  assert F(2,3)*prod(caps0)<F(5,9)-F(1,3**7)
  q=P/prod(caps0[1:])
  cutoff=F(13,27) if t[0]==2 else F(47,81)
  assert q>cutoff
  checks.append([t,str(q),str(cutoff)])
 result['E1_L3']=checks
 print(json.dumps(result,indent=2))
if __name__=='__main__':main()

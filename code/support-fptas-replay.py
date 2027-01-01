"""Exact integer bucket approximation of positive support-sum state tables (§51)."""
from pathlib import Path
from collections import defaultdict
from fractions import Fraction
from random import Random
import hashlib,json
dep=Path(__file__).with_name("bounded-overlap-support-dp-replay.py")
b=dep.read_bytes()
assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="8c4bba36a56f490e21a4577577cf3435750d6f44"
src=b.decode()
def replace(old,new):
 global src
 assert old in src
 src=src.replace(old,new)
replace('def hull(t,outer=set(),prune=True):','def hull(t,outer=set(),prune=True,trim=None):')
replace('hull(t[1],outer|Y,prune);BR,R,w2,n2=hull(t[2],outer|X,prune)','hull(t[1],outer|Y,prune,trim);BR,R,w2,n2=hull(t[2],outer|X,prune,trim)')
replace(' return B,ret,w,n1+n2+sum(map(len,ret.values()))',' if trim is not None:ret={k:trim(T) for k,T in ret.items()}\n return B,ret,w,n1+n2+sum(map(len,ret.values()))')
ns={'__name__':'replay_dependency'};exec(compile(src,str(dep),'exec'),ns)
hull,exact,variables,subsets,bits,fold=map(ns.get,['hull','exact','variables','subsets','bits','fold'])
def size(t): return 1 if t[0] in ('c','v') else 1+size(t[1])+size(t[2])
def bucket(v,q):
 if v==0:return (-1,0)
 e=v.bit_length()-1
 return (e,(q*(v-(1<<e)))>>e)
def approximation(t,eps,outer=set()):
 s=size(t);q=(s*eps.denominator+eps.numerator-1)//eps.numerator
 def trim(T):
  seen={}
  for v,I in T.items():
   B=tuple(bucket(x,q) for x in v)
   seen.setdefault(B,(v,I))
  return dict(seen.values())
 return hull(t,outer,False,trim),q
def main():
 rng=Random(2027010151);nforms=700;subset_controls=witnesses=approx_controls=bucket_controls=0;maxwidth=states=0;worst=Fraction(1,1)
 for j in range(10000):
  q=rng.randrange(1,10000);e=rng.randrange(0,200);u=rng.randrange(1<<e,1<<(e+1));E,J=bucket(u,q)
  lo=((q+J)*(1<<E)+q-1)//q
  hi=((q+J+1)*(1<<E)+q-1)//q-1
  assert lo<=u<=hi and bucket(lo,q)==bucket(hi,q)==(E,J)
  assert hi*q<=lo*(q+1);bucket_controls+=1
 for it in range(nforms):
  n=rng.randrange(1,9);ts=[('v',i) for i in range(n)]
  for _ in range(rng.randrange(0,9)):ts.append(('v',rng.randrange(n)))
  for _ in range(rng.randrange(0,5)):
   ts.append(('c',rng.randrange(1,1<<rng.randrange(1,81))))
  rng.shuffle(ts)
  while len(ts)>1:
   a=ts.pop(rng.randrange(len(ts)));b=ts.pop(rng.randrange(len(ts)));ts.append((rng.choice(('+','*')),a,b))
  t=ts[0];M,p=exact(t);subset_controls+=2**len(variables(t))
  for eps in [Fraction(1,2),Fraction(1,10),Fraction(1,50)]:
   (B,R,w,st),q=approximation(t,eps);assert not B;maxwidth=max(maxwidth,w);states+=st
   for k,T in R.items():
    v,mask=max(T.items());W=v[0];opt=M[k][0]
    assert W<=opt and W*eps.denominator>=opt*(eps.denominator-eps.numerator)
    assert mask.bit_count()==k and W==sum(c for m,c in p.items() if m&mask==mask)
    if opt:worst=min(worst,Fraction(W,opt))
    approx_controls+=1;witnesses+=1
 # Nontrivial width-one Pareto loss control on subtrees: independent full expansion,
 # and componentwise cover for every exact internal selection, not only root max.
 pareto_controls=0
 for n in range(1,9):
  t=fold([ns['factor'](i,p) for i,p in enumerate([2,3,5,7,11,13,17,19][:n])],'*')
  B,EX,w,_=hull(t,{0},True);assert B=={0} and w==1
  eps=Fraction(1,2);(B,R,w,st),q=approximation(t,eps,{0});states+=st
  for k,T in EX.items():
   for v in T:
    assert any(all(x*2>=y for x,y in zip(u,v)) for u in R[k])
    pareto_controls+=1
 print(json.dumps(dict(forms=nforms,subset_controls=subset_controls,witnesses=witnesses,approx_controls=approx_controls,bucket_controls=bucket_controls,pareto_controls=pareto_controls,max_width=maxwidth,retained_states=states,worst_ratio=str(worst))))
if __name__=="__main__":main()

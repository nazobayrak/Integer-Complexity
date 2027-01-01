"""Exact boundary-distribution DP for positive arithmetic formula support sums.
All formal variables may repeat; no fixed numerical complexity target."""
from collections import defaultdict
from random import Random
import json
# tree representation ('c',n), ('v',id), ('+',a,b), ('*',a,b)
def variables(t):
 if t[0]=='v':return {t[1]}
 if t[0]=='c':return set()
 return variables(t[1])|variables(t[2])
def expand(t):
 o=t[0]
 if o=='v':return {1<<t[1]:1}
 if o=='c':return {0:t[1]}
 a,b=expand(t[1]),expand(t[2]);z=defaultdict(int)
 if o=='+':
  for q in (a,b):
   for m,c in q.items():z[m]+=c
 else:
  for i,x in a.items():
   for j,y in b.items():z[i|j]+=x*y
 return dict(z)
def bits(S):return sum(1<<i for i in S)
def subsets(S):
 m=bits(S);q=m
 while True:
  yield q
  if q==0:return
  q=(q-1)&m
def hull(t,outer=set(),prune=True):
 o=t[0];V=variables(t);B=V&outer;order=sorted(subsets(B));pos={m:i for i,m in enumerate(order)}
 if o in ('v','c'):
  r=defaultdict(dict)
  if o=='c':r[0][(t[1],)]=0
  elif B:r[0][(0,1)]=0
  else:r[0][(1,)]=0;r[1][(1,)]=1<<t[1]
  return B,r,len(B),sum(map(len,r.values()))
 X,Y=variables(t[1]),variables(t[2]);S=X&Y;J=S-B
 BL,L,w1,n1=hull(t[1],outer|Y,prune);BR,R,w2,n2=hull(t[2],outer|X,prune)
 assert BL==(B&X)|S and BR==(B&Y)|S
 lm=sorted(subsets(BL));rm=sorted(subsets(BR));ret=defaultdict(dict);w=max(w1,w2,len(B|S))
 for kl,sl in L.items():
  for kr,sr in R.items():
   for j in subsets(J):
    k=kl+kr+j.bit_count()
    for a,ia in sl.items():
     for b,ib in sr.items():
      z=[0]*len(order)
      if o=='*':
       for x,c in zip(lm,a):
        if not c:continue
        for y,d in zip(rm,b):
         if d and (x|y)&j==j:z[pos[(x|y)&bits(B)]]+=c*d
      else:
       if kr==0:
        for x,c in zip(lm,a):
         if x&j==j:z[pos[x&bits(B)]]+=c
       if kl==0:
        for y,d in zip(rm,b):
         if y&j==j:z[pos[y&bits(B)]]+=d
      vec=tuple(z);ret[k].setdefault(vec,ia|ib|j)
 if prune:
  for k,T in ret.items():
   A=list(T)
   # Pareto componentwise dominance, preserve one witness for each retained vector.
   ret[k]={x:T[x] for x in A if not any(y!=x and all(u>=v for u,v in zip(y,x)) for y in A)}
 return B,ret,w,n1+n2+sum(map(len,ret.values()))
def exact(t):
 p=expand(t);V=variables(t);M={}
 for q in subsets(V):
  k=q.bit_count();x=sum(v for m,v in p.items() if m&q==q)
  if k not in M or x>M[k][0]:M[k]=(x,q)
 return M,p
def fold(ts,op):
 q=ts[0]
 for t in ts[1:]:q=(op,q,t)
 return q
def factor(i,p):
 x=('v',0);y=('v',2*i+1);z=('v',2*i+2);C=p+1
 return ('+',('*',y,('+',('c',p),('*',('c',C-p),x))),('*',z,('+',('c',1),('*',('c',C-1),x))))
def main():
 rng=Random(20270101);forms=800;cases=0;witnesses=0;maxw=0;totalstates=0
 for it in range(forms):
  n=rng.randrange(1,8)
  ts=[('v',i) for i in range(n)]
  for _ in range(rng.randrange(0,7)):ts.append(('v',rng.randrange(n)))
  for _ in range(rng.randrange(0,5)):ts.append(('c',rng.randrange(1,7)))
  rng.shuffle(ts)
  while len(ts)>1:
   a=ts.pop(rng.randrange(len(ts)));b=ts.pop(rng.randrange(len(ts)))
   ts.append((rng.choice(('+','*')),a,b))
  t=ts[0];M,p=exact(t);B,F,w,states=hull(t);assert not B
  maxw=max(maxw,w);totalstates+=states
  assert set(M)==set(F)
  for k,T in F.items():
   v,q=max(T.items())
   assert v==(M[k][0],)
   assert q.bit_count()==k and sum(c for m,c in p.items() if m&q==q)==v[0]
   witnesses+=1
  cases+=2**len(variables(t))
 primes=[2,3,5,7,11,13,17,19]
 profile=[]
 for n in range(1,9):
  t=fold([factor(i,p) for i,p in enumerate(primes[:n])],'*')
  B,R,w,states=hull(t,{0})
  assert B=={0} and w==1
  A=R[n]
  assert len(A)==2**n
  C=1
  for p in primes[:n]:C*=p+1
  assert all(sum(v)==C for v in A)
  assert len({v[0] for v in A})==2**n
  profile.append([n,len(A),C])
 print(json.dumps(dict(forms=forms,subset_controls=cases,witnesses=witnesses,max_width=maxw,retained_states=totalstates,pareto_profile=profile)))
if __name__=='__main__':main()

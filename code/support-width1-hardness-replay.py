"""Exact controls for a width-one support-sum NP-completeness reduction (§50)."""
from random import Random
from math import prod
import hashlib,runpy,json
from pathlib import Path
def params(a,T):
 A=sum(a);assert A>=1 and 0<=T<=A
 M=8*A*A+1;N=len(a);D=M**(2*N);C=prod(M*(M+x) for x in a)
 b=M*C;c=2*(M+T)*D-b;assert c>0
 num=b*D*(4*(M+T)**2-1);den=4*M*M
 tau=(num+den-1)//den;assert tau>0
 return M,D,C,b,c,tau
def check(a,T):
 M,D,C,b,c,tau=params(a,T);N=len(a);Qden=M**N
 yes=False;matches=0
 for mask in range(1<<N):
  S=sum(x for i,x in enumerate(a) if mask>>i&1)
  q=prod((M+x) if mask>>i&1 else M for i,x in enumerate(a))
  gap=abs(M*q-(M+T)*Qden)
  assert (2*gap<=Qden)==(S==T)
  # Independent OR-support recurrence (absent/present x).
  absent,present=1,0
  for i,x in enumerate(a):
   z0,z1=((M+x)**2,0) if mask>>i&1 else (M*M,M*x)
   absent,present=absent*z0,absent*z1+present*(z0+z1)
  W=absent*c+present*(b+c)
  assert W==b*D*( (M+T)**2*Qden**2-(M*q-(M+T)*Qden)**2 )//(M*M*Qden**2)
  assert (W>=tau)==(S==T)
  yes|=(S==T);matches+=1
 return yes,matches
def full_fixture(a,T,hull,exact,fold):
 M,D,C,b,c,tau=params(a,T);x=('v',0);ts=[]
 for i,z in enumerate(a):
  r=('v',2*i+1);s=('v',2*i+2)
  ts.append(('+',('*',r,('+',('c',M*M),('*',('c',M*z),x))),('*',s,('c',(M+z)**2))))
 t=('*',fold(ts,'*'),('+',('c',b),('*',('c',c),x)))
 N=len(a);A,p=exact(t);B,R,w,st=hull(t);assert not B and w==1
 v,mask=max(R[N+1].items());assert v[0]==A[N+1][0]
 assert (v[0]>=tau)==check(a,T)[0]
 assert sum(c for m,c in p.items() if m&mask==mask)==v[0]
 return 2**(2*N+1)
def main():
 rng=Random(2027010150);yes=no=checks=0
 for i in range(1000):
  n=rng.randrange(1,11);a=[rng.randrange(1,10**rng.randrange(1,7)) for j in range(n)]
  T=sum(x for x in a if rng.randrange(2)) if i%2==0 else rng.randrange(sum(a)+1)
  y,m=check(a,T);yes+=y;no+=not y;checks+=m
 dep=Path(__file__).with_name("bounded-overlap-support-dp-replay.py");b=dep.read_bytes()
 assert hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()=="8c4bba36a56f490e21a4577577cf3435750d6f44"
 mod=runpy.run_path(str(dep));hull,exact,fold=(mod[k] for k in ("hull","exact","fold"))
 fixtures=[([1],0),([2],1),([2,4],3),([2,4],6),([1,4,6],5),([2,3,7],1),([1,3,8,9],12),([5,11,13,17,19],31)]
 full=sum(full_fixture(a,T,hull,exact,fold) for a,T in fixtures)
 print(json.dumps(dict(instances=yes+no,yes=yes,no=no,selector_controls=checks,full_formula_subset_controls=full,full_witnesses=len(fixtures))))
if __name__=='__main__':main()

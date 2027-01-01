"""Reverse congruence index and signed contraction bounds for thin reciprocal carries.
Exact graph tests on general parameter families, no numerical conjecture target.
"""
from math import gcd
from collections import deque,Counter
import json,sys
def sys0(h,m,u):
 D=3**h;K=D//3;U=-u;A=K*U**m;T=sum((j+1)*U**j*D**(m-j) for j in range(m+1))
 amin=min(0,A)+min(0,-K*T);amax=max(0,A)+max(0,-K*T);den=D*D-u*u
 L=-(-(D*amin-u*amax)//den);H=(D*amax-u*amin)//den
 assert L<=0<=H and gcd(T,u)==1
 inv=pow(T,-1,u) if u>1 else 0
 return D,K,U,A,T,L,H,inv
def prev(S,c,p):
 D,K,U,A,T,L,H,inv=S;u=-U
 r=(-D*c*inv)%u
 return {(D*c-p*A+T*q)//U for q in range(r,K+1,u) if L<=(D*c-p*A+T*q)//U<=H}
def slow(S,c,p):
 D,K,U,A,T,L,H,inv=S
 return {(D*c-p*A+T*q)//U for q in range(K+1) if (D*c-p*A+T*q)%U==0 and L<=(D*c-p*A+T*q)//U<=H}
def back(S,guard=10000):
 seen={0};todo=deque([0]);work=0
 while todo:
  c=todo.popleft()
  for p in (0,1):
   for v in prev(S,c,p):
    if v not in seen:seen.add(v);todo.append(v)
   work+=1
  if len(seen)>guard:return None,work
 return seen,work
def forward_prefix(h,m,u,S):
 D,K,U,A,T,L,H,_=S;g=gcd(T,D);d=D//g;iv=pow(T//g,-1,d) if d>1 else 0
 cur={0}
 for i in range(m+1):
  nxt=set()
  for c in cur:
   n=U*c+A
   if n%g:continue
   r=((n//g)*iv)%d
   if i==0 and not r:r=d
   nxt.update((n-T*q)//D for q in range(r,K+1,d))
  if not nxt:return set()
  assert all(L<=c<=H for c in nxt)
  cur=nxt
 return cur
def test(H):
 report=[];controls=0
 for h in range(1,5):
  D=3**h
  for m in range(2,9):
   for u in range(1,D):
    if u%3==0:continue
    S=sys0(h,m,u)
    for c in range(-15,16):
     for p in (0,1):
      a=prev(S,c,p);b=slow(S,c,p);assert a==b
      assert len(a)<=S[1]//u+1
      controls+=1
 for m in range(2,9):
  C=Counter();maxstates=0;work=0
  for h in range(1,H+1):
   D=3**h
   for u in range(1,D):
    if u%3==0:continue
    S=sys0(h,m,u);fp=forward_prefix(h,m,u,S)
    if not fp:C['prefix_empty']+=1;continue
    # Compute only when reverse congruence is sparse: else use forward proof.
    if u<=S[1]:C['small_u_skipped']+=1;continue
    b,w=back(S)
    work+=w
    if b is None:C['unresolved']+=1;continue
    maxstates=max(maxstates,len(b));assert not b.intersection(fp)
    C['reverse_closed']+=1
    if len(b)==1:C['zero_only']+=1
  report.append(dict(m=m,**C,work=work,maxstates=maxstates))
  print(report[-1],flush=True)
 interval=0
 for h in range(1,13):
  D=3**h
  for u in range((601*D+999)//1000,609*D//1000+1):
   if u%3==0:continue
   S=sys0(h,3,u)
   assert prev(S,0,0)=={0} and prev(S,0,1)==set()
   interval+=1
 assert interval==4251
 print('FINAL '+json.dumps(dict(H=H,controls=controls,interval_controls=interval,report=report)),flush=True)
if __name__=='__main__':test(int(sys.argv[1]) if len(sys.argv)>1 else 9)

import sys
from math import isqrt
from functools import lru_cache
LIM=281; JMAX=90; SMALL=3000
M=[0,1,2,3,4]+[3**(r//3) if r%3==0 else 4*3**((r-4)//3) if r%3==1 else 2*3**((r-2)//3) for r in range(5,LIM+1)]
E=[[0]*(LIM+1) for _ in range(LIM+1)];E[0][0]=1
for r in range(1,LIM+1):
 for s in range(1,r+1):
  E[r][s]=max((1+M[d])*E[r-d-1][s-1] for d in range(r-s+1))
P={}
for t in (1,2,3):
 T=[[0]*(LIM+1) for _ in range(JMAX+1)];T[0][0]=1
 for j in range(1,JMAX+1):
  for d in range(LIM+1):
   T[j][d]=max((t+M[i])*T[j-1][d-i] for i in range(d+1))
 P[t]=T
C=[0]+[1]*SMALL
for n in range(2,SMALL+1):
 C[n]=min(min(C[a]+C[n-a] for a in range(1,n//2+1)),min((C[a]+C[n//a] for a in range(2,isqrt(n)+1) if n%a==0),default=n))
small_prefix=[]
for r in range(LIM+1):
 v=[0]
 for a in range(1,SMALL+1):v.append(v[-1]+(C[a]<=r))
 small_prefix.append(v)
def ceildiv(a,b):return -(-a//b)
@lru_cache(None)
def sigma(n,j,t=1):
 w=0
 for i in range(j):n,d=divmod(n,3);w+=d*t**i
 return n*t**j+w
@lru_cache(None)
def cap_a(r,s,D,nonempty):
 if r<2*s:return 0
 t=min(s,r-2*s,r//3,D+int(nonempty and s==1))
 return min(E[r][s],isqrt(2**(r-3*t)*9**t))
def exists(lo,hi,r):
 if lo>hi:return False
 if hi>SMALL:return True
 return small_prefix[r][hi]>small_prefix[r][lo-1]
# If all backbone factors are binary products or single ternary blocks, the
# witness size determines the exact leading coefficient 2^(s-t)*3^t.
# Otherwise one noncanonical gate incurs ratio squared <=25/32 (XXXI).
@lru_cache(None)
def strict_cap(r,s,D):
 if r<2*s+1 or r<5:return 0
 t=min(s,r-2*s-1,(r-5)//3,D+int(s==1))
 return isqrt((2**(r-3*t)*9**t*25)//32)
@lru_cache(None)
def smooth_values(r,s,D):
 tmax=min(s,r-2*s,r//3,D+int(s==1))
 return tuple(2**(s-t)*3**t for t in range(tmax+1))
from bisect import bisect_left
def gap_exists(lo,hi,r,s,D):
 if exists(lo,min(hi,strict_cap(r,s,D)),r):return True
 vals=smooth_values(r,s,D)
 i=bisect_left(vals,lo)
 return i<len(vals) and vals[i]<=hi
# State (J,Jplus,j,s,r,D,a,t,bad): max core for same tree, nonempty max,
# witnessed j,s, backbone leaves, discarded leaves, leading value, number of
# backbone factors equal to 3, whether a backbone factor has Jplus>0.
N=700;W=[set() for _ in range(N+1)]
W[1]={(0,0,0,1,1,0,1,0,False)}
checks=strict=nonmax_bad=0
for n in range(2,N+1):
 ops=[(a,n-a,0) for a in range(1,n//2+1)]+[(a,n//a,1) for a in range(2,isqrt(n)+1) if n%a==0]
 for a,b,op in ops:
  if C[a]+C[b]!=C[n] or (n==4 and not op):continue
  for A,Ap,j,s,r,d,x,t,bad in W[a]:
   for B,Bp,k,u,v,w,y,z,bad2 in W[b]:
    if op:
     J=A+B;Jp=max(Ap+B,A+Bp)
     if j+k:W[n].add((J,Jp,j+k,s+u,r+v,d+w,x*y,t+z,bad or bad2))
     else:W[n].add((J,Jp,0,s+u,C[n],0,n,int(n==3),Jp>0))
    else:
     Jp=max(Ap,Bp);J=1 if n==3 else Jp
     if s:
      if j:W[n].add((J,Jp,j,s,r,d+C[b],x,t,bad))
      else:W[n].add((J,Jp,0,s,C[n],0,n,int(n==3),Jp>0))
     if u:
      if k:W[n].add((J,Jp,k,u,v,w+C[a],y,z,bad2))
      else:W[n].add((J,Jp,0,u,C[n],0,n,int(n==3),Jp>0))
     if n==3:W[n].add((1,0,1,0,0,0,1,0,False))
 for J,Jp,j,s,r,d,a,t,bad in W[n]:
  if not j:continue
  assert r+d==C[n]-3*j
  assert r>=2*s and a>=2**s and a>=r,(n,j,s,r,d,a)
  if j!=J and (not s or j!=Jp):
   nonmax_bad+=bad;continue
  assert not bad,(n,J,Jp,j,s,r,d,a,t,bad)
  assert t<=min(s,r-2*s,r//3,d+int(s==1 and j==Jp)),(n,J,Jp,j,s,r,d,a,t)
  if j==J:assert t<=d,(n,J,Jp,j,s,r,d,a,t)
  assert a<=cap_a(r,s,d,j!=J or (s>0 and j==Jp)),(n,J,Jp,j,s,r,d,a,t)
  assert a in smooth_values(r,s,d) or a<=strict_cap(r,s,d),(n,J,Jp,j,s,r,d,a,t)
  checks+=1;strict+=cap_a(r,s,d,True)<E[r][s]
print(f'Optimal witness states through {N}: {checks} maximal or nonempty-maximal positive-core checks; {strict} strictly smaller coefficient caps; {nonmax_bad} nonmaximal witnesses with a missed positive link; total {sum(map(len,W))} states',flush=True)
# At each fixed exterior and j, precompute s-independent pieces of old and new interval.
Q=(2**141-1)//7
OddCore=(Q-1)//72
Jodd=next(j for j in range(88) if 36*OddCore**2<=25*2**(261-3*j)*9**j)
for name,n,L,Jmin in [('2^141',2**141,281,12),('Q',Q,274,20),('Q-1',Q-1,273,24),('Q-2',Q-2,272,29),('odd-core',OddCore,261,Jodd)]:
 cap=max(M[i] for i in range(1,L) if 2*M[L-i]>=n)
 exteriors=[a for a in range(1,cap+1) if M[L-C[a]]>=n-a]
 if '--odd-only' in sys.argv and name!='odd-core':continue
 if '--q2-only' in sys.argv and name!='Q-2':continue
 if name=='odd-core' and '--odd-only' not in sys.argv:continue
 if name=='odd-core':exteriors=[a for a in exteriors if a in list(range(1,17))+[18]]
 elif not ('--all-q2' in sys.argv and name=='Q-2'):exteriors=[a for a in exteriors if a<=2]
 jmax=0
 while 3**(jmax+1)<=n:jmax+=1
 old=new=gap=0;removed=[];gap_removed=[];old_removed=[];pairs=gap_pairs=0;small_new=[]
 for a in exteriors:
  b=n-a;oa=na=ga=0
  for j in range(Jmin,jmax+1):
   R=L-C[a]-3*j
   if R<0:continue
   h=3**j; z=sigma(b,j-1);w=sigma(b,j-1,2);z0=sigma(b,j)
   low=[max(1,ceildiv(b,P[3][j][d]),ceildiv(z,P[1][j][d]+2),ceildiv(w,P[2][j][d]+2**(j-1))) for d in range(R+1)]
   high=[(b-d)//h for d in range(R+1)]
   if b%h:low[0]=1;high[0]=0
   else:low[0]=high[0]=b//h
   oj=nj=gj=0
   for s in range(1,R//2+1):
    if E[R][s]<z0:continue
    base=ceildiv(z-E[R][s],2)
    def test(new,sharp=False):
     for d in range(R-(2 if new else 1)*s+1):
      r=R-d
      lo=max(low[d],2**s if new else 1,base if d else 1)
      hi=min(high[d],cap_a(r,s,d,True) if new else E[r][s],E[R][s]-d if d else E[r][s])
      if (gap_exists(lo,hi,r,s,d) if sharp else exists(lo,hi,r)):return True
     return False
    if test(True):
     nj+=1;oj+=1
     if '--base-only' not in sys.argv and test(True,True):gj+=1
    elif test(False):oj+=1
   oa+=oj;na+=nj;ga+=gj
   if oj and not nj:pairs+=1
   if oj and not gj:gap_pairs+=1
  old+=oa;new+=na;gap+=ga
  if not oa:old_removed.append(a)
  elif not na:removed.append(a)
  if oa and not ga:gap_removed.append(a)
  if a<=2:small_new.append((a,oa,na,ga))
 print(f'{name}: Jmin={Jmin}; exteriors tested={len(exteriors)}; XXXIII survivors={old}; new={new}; base removed={old-new}; base additional whole (A,J) pairs={pairs}; base additional whole exteriors={removed}; previous whole exteriors={old_removed}',flush=True)
 if '--base-only' not in sys.argv:print(f'  gap={gap}; total removed={old-gap}; total additional whole (A,J) pairs={gap_pairs}; total additional whole exteriors={gap_removed}; A<=2 counts (A,old,new,gap)={small_new}',flush=True)

from math import isqrt
N=158026822551946025662809795015932266907
B=246
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,B+1)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,B+1))
cap=max(E[i] for i in range(1,B//2+1) if E[i]+E[B-i]>=N)
C=[0,1]
for n in range(2,cap+1): C.append(min([C[i]+C[n-i] for i in range(1,n//2+1)]+[C[i]+C[n//i] for i in range(2,isqrt(n)+1) if n%i==0]))
A=[(a,B-C[a]) for a in range(1,cap+1) if a+E[B-C[a]]>=N]
P=[]
for p in [925789,3614362902961,47226638607907778183]:
 a,b=sorted((p,N//p)); assert a*b==N
 P.append((a,b,[i for i in range(1,B) if E[i]>=a and E[B-i]>=b]))
print('cap',cap,'A',A,'P',P,flush=True)
for m in [8,9,16,27,32,64]:
 D=[[0]*m for _ in range(B+1)];D[1][1]=1
 for k in range(2,B+1):
  row=D[k-1].copy()
  for i in range(1,k//2+1):
   for a in D[i]:
    if not a:continue
    for b in D[k-i]:
     if not b:continue
     s=a+b;t=a*b
     if s>row[s%m]:row[s%m]=s
     if t>row[t%m]:row[t%m]=t
  D[k]=row
 def ok(n,k):return n<=D[k][n%m]
 A=[(a,k) for a,k in A if ok(N-a,k)]
 P=[(a,b,[i for i in ks if ok(a,i) and ok(b,B-i)]) for a,b,ks in P]
 print(m,A,P,flush=True)
assert A==[(1,245),(2,244),(3,243)]
assert [ks for a,b,ks in P]==[[40,41],[81,82,83],[119,120]]

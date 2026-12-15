from math import isqrt
N=158026822551946025662809795015932266904; B=243
p=74854050596333515687;q=263891568480608149
cert={p:(6,[2,3,37,6427,79379,660919261]),660919261:(2,[2,3,5,23,478927]),q:(6,[2,3,359,5521,11095121761]),11095121761:(7,[2,3,5,53,257,1697])}
def prime(n):
 if n<1000000:return n>=2 and all(n%i for i in range(2,isqrt(n)+1))
 a,fs=cert[n];t=n-1
 for f in fs:
  assert prime(f) and t%f==0 and pow(a,(n-1)//f,n)!=1
  while t%f==0:t//=f
 assert t==1 and pow(a,n-1,n)==1
 return True
assert prime(p) and prime(q) and N==8*p*q
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,B+1)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,B+1))
cap=max(E[i] for i in range(1,B//2+1) if E[i]+E[B-i]>=N)
C=[0,1]
for n in range(2,cap+1):C.append(min([C[i]+C[n-i] for i in range(1,n//2+1)]+[C[i]+C[n//i] for i in range(2,isqrt(n)+1) if n%i==0]))
A=[(a,B-C[a]) for a in range(1,cap+1) if a+E[B-C[a]]>=N]
P=[(a,[i for i in range(1,B) if E[i]>=a and E[B-i]>=N//a]) for a in sorted({2**e*p**f*q**g for e in range(4) for f in range(2) for g in range(2)}) if 1<a<=isqrt(N)]
print('cap',cap,'A',A,'P',P,flush=True)
for m in [8,9,16,27,32]:
 D=[[0]*m for _ in range(B)];D[1][1]=1
 for k in range(2,B):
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
 P=[(a,[i for i in ks if ok(a,i) and ok(N//a,B-i)]) for a,ks in P]
 print(m,A,P,flush=True)
assert not A and [(a,ks) for a,ks in P if ks]==[(2,[2]),(4,[4]),(8,[6])]

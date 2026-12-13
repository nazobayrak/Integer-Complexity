from prime_helly_search import *
from fractions import Fraction
from itertools import combinations
# compare supplied defect <= 11-3log_3(40), using 3^defect
D=Fraction(3**11,40**3)
def cplx(N):
 C=[0]+[1]+[0]*(N-1)
 for n in range(2,N+1):
  C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
  for a in range(2,isqrt(n)+1):
   if n%a==0:C[n]=min(C[n],C[a]+C[n//a])
 return C
C=cplx(41)
def def3(n,c):return Fraction(3**c,n**3)
blocks=[(n,min(C[a]+C[n-a] for a in range(1,n//2+1))) for n in range(5,42)]
blocks=[(n,c) for n,c in blocks if def3(n,c)<=D]
assert blocks==[(5,5),(7,6),(10,7),(28,10)]
Y={}
for n,c in [(1,0)]+blocks:
 while n%3==0:n//=3;c-=3
 r=0
 while def3(n*2**r,c+2*r)<=D:
  y=n*2**r;Y[y]=min(Y.get(y,1000),c+2*r);r+=1
Y=sorted(Y,key=lambda n:def3(n,Y[n]))
assert sorted(Y)==[1,2,4,5,7,8,10,14,16,20,28,32,40,64,128,256]
def ymask(U):
 data=[]
 for p,e in moduli(U):
  m,d=logs(p,e);data.append((m,d))
 result=0
 for i,y in enumerate(Y):
  a=[]
  for m,d in data:
   if gcd(y,m)>1:break
   v=d.get((-pow(y,-1,m))%m)
   if v is None:break
   a.append((len(d),v))
  if len(a)==len(data) and all((v-w)%gcd(t,u)==0 for (t,v),(u,w) in combinations(a,2)):result|=1<<i
 return result

def search(N):
 P=primes(N);s={p:ymask((p,)) for p in P};P=[p for p in P if s[p]];pairs={u:ymask(u) for u in combinations(P,2)}
 print('N',N,'eligible primes',len(P),'cores',Y,flush=True)
 def f(U):
  m=(1<<len(Y))-1
  for p in U:m&=s[p]
  for a,b in combinations(U,2):m&=pairs[a,b]
  return m
 for k in range(2,6):
  c=0;first=None
  for U in combinations(P,k):
   if not f(U) and all(f(t) for t in combinations(U,k-1)):
    c+=1
    if first is None:first=U
  print('minimal size',k,'count',c,'first',first,flush=True)
  if first:
   assert ymask(first)==0
   print('deletions',[(t,[y for i,y in enumerate(Y) if f(t)>>i&1]) for t in combinations(first,k-1)],flush=True)
 print('5,7,37 viable cores',[y for i,y in enumerate(Y) if ymask((5,7,37))>>i&1])
if __name__=='__main__':search(100)

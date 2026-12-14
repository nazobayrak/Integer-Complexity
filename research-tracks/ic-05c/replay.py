from itertools import product
N=17; C=3
A=[set() for _ in range(N+1)]; W=[set() for _ in A]
A[1]={1}; W[1]={(0,1,1)}
for l in range(2,N+1):
 for a in range(1,l):
  b=l-a
  for x in A[a]:
   for y in A[b]:
    A[l].add(x+y)
    if min(x,y)>1:A[l].add(x*y)
  for j,s,x in W[a]:
   for y in A[b]:W[l].add((j,s,x+y))
   if x>1 and b%3==0 and j+b//3<=C:W[l].add((j+b//3,s,x*3**(b//3)))
   if x>1:
    for k,t,y in W[b]:
     if y>1 and j+k<=C:W[l].add((j+k,s+t,x*y))
shapes={1:[(-1,)],2:[(-1,-1),(-1,0)],3:[(-1,-1,-1),(-1,-1,0),(-1,0,0),(-1,0,1)]}
def pred(s,J):
 out=set()
 for t,plist in shapes.items():
  for ps in plist:
   for a in product(range(s+1),repeat=t+1):
    if sum(a)!=s or any(a[i]==0 and i not in ps for i in range(t)):continue
    parents=list(ps)+[i for i in range(t) for _ in range(a[i])]+[-1]*a[-1]
    for d in product(range(4-t),repeat=s+t):
     if sum(d)!=3-t:continue
     for e in product(range(J+1),repeat=t):
      if sum(e)!=J:continue
      f=[2+d[i] for i in range(s+t)]
      for i in reversed(range(t)):
       v=3**e[i]
       for k,p in enumerate(parents):
        if p==i:v*=f[k]
       f[i]=1+d[i]+v
      n=1
      for i,p in enumerate(parents):
       if p==-1:n*=f[i]
      if n%3:out.add(n)
 return out
cases=total=odd=0
for J in range(1,C+1):
 for s in range(1,N):
  l=2*s+3+3*J
  if l>N:continue
  actual={x for j,t,x in W[l] if j==J and t==s and x%3}; expected=pred(s,J)
  assert actual==expected,(s,J,actual-expected,expected-actual)
  print(s,J,len(actual),sum(x%2 for x in actual));cases+=1;total+=len(actual);odd+=sum(x%2 for x in actual)
assert (cases,total,odd)==(11,307,135)
print(cases,total,odd)

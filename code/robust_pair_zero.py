from fractions import Fraction
p,q=2,23
N=26
levels=[[] for _ in range(N+1)];levels[1]=[(1,0,0)];seen={(1,0,0)};roots={}
def r(a,b,ra,rb,p):
 if (a+b)%p:return 0
 if a%p:return 1
 return min(ra,rb)
for l in range(2,N+1):
 ns=set()
 for i in range(1,l//2+1):
  for a,ap,aq in levels[i]:
   for b,bp,bq in levels[l-i]:
    x=(a+b,r(a,b,ap,bp,p),r(a,b,aq,bq,q)); roots.setdefault(x,l)
    if x not in seen:ns.add(x)
    if a>1 and b>1:
     x=(a*b,ap+bp,aq+bq)
     if x not in seen:ns.add(x)
 levels[l]=list(ns);seen.update(ns)
for w,v in [(2,10),(1,11),(Fraction(3,2),Fraction(21,2)),(2,5),(Fraction(1,2),11),(1,5)]:
 print((w,v), sorted((l,n,a,b) for (n,a,b),l in roots.items() if l==w*a+v*b))

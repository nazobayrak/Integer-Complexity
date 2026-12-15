import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
which=int(sys.argv[2])
target={54:538605393837580182899828885534874801,56:158026822551946025662809795015932266904}[which]
mods=tuple(map(int,sys.argv[1].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,260)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,260))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=1000; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
known={}; F={}; cert={}

def islow(n,b,ms=mods):
 if n<=S:return C[n]<=b
 if b<1 or E[b]<n or known.get(n,0)>b:return False
 if b>=B:return True
 return all(n<=D[m][b][n%m] for m in ms)
def fullalloc(a,y,b,ms=mods):
 return [i for i in range(1,b) if islow(a,i,ms) and islow(y,b-i,ms)]
def capped(n,b):
 return min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
def addroots(n,b):
 cap=capped(n,b)
 if cap>S:return None
 return [(a,b-C[a]) for a in range(1,cap+1) if islow(n-a,b-C[a])]

@functools.cache
def prime(p):
 if p<10**6:return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
 if p not in cert:return False
 pp,a=cert[p]
 return math.prod(pp)==p-1 and all(prime(q) for q in pp) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(pp))
def products(n,b):
 from collections import Counter
 pp=F[n]
 assert math.prod(pp)==n and all(prime(p) for p in pp)
 ds=sorted(math.prod(z) for z in itertools.product(*([p**i for i in range(e+1)] for p,e in Counter(pp).items())))
 return [(a,min(alloc)) for a in ds if 1<a<=math.isqrt(n) and (alloc:=fullalloc(a,n//a,b))]
def row(n,b):
 A=addroots(n,b);assert A is not None
 return A,products(n,b)

cert={**cert,**{74854050596333515687:([2,3,37,6427,79379,660919261],6),660919261:([2,2,3,5,23,478927],2),263891568480608149:([2,2,3,359,5521,11095121761],6),11095121761:([2,2,2,2,2,3,5,53,257,1697],7),
432632903:([2,13,13,41,31219],5),1903639:([2,3,11,28843],3),107388083269:([2,2,3,3,1567,1903639],2),12681979493486439103934795159:([2,11,19,653033,432632903,107388083269],7),169532701868926717941400341685513:([2,2,2,3,557,12681979493486439103934795159],5)}}
B0={54:228,56:243}[which]
F[target]={54:[3,3,353,169532701868926717941400341685513],56:[2,2,2,74854050596333515687,263891568480608149]}[which]

A,P=row(target,B0)
assert A==[] and P==({54:[(3,3),(9,6)],56:[(2,2),(4,4),(8,6)]}[which])
R=[[a,str(target//a),B0-k,addroots(target//a,B0-k)] for a,k in P]
assert all(r[3]==[] for r in R)
print(json.dumps(dict(track=which,target=str(target),budget=B0,A=A,P=P,additiveChildren=R),separators=(',',':')))

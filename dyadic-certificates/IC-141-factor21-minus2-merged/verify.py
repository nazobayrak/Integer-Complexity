import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
target=5530938789318110898198342825557629341761-2

mods=tuple(map(int,sys.argv[1].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,260)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,260))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=1000; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))

known={}; local={}; used={}
def allowed(n,b):
 if b<1:return False
 if n<=S:return C[n]<=b
 if E[b]<n or any(n>D[m][b][n%m] for m in mods):return False
 if known.get(n,0)>b:
  if local.get(n,0)<=b:used[n]=known[n]
  return False
 return True
def additive(n,b):
 cap=min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
 assert cap<=S
 return cap,[[a,b-C[a]] for a in range(1,cap+1) if allowed(n-a,b-C[a])]



from functools import cache
from collections import Counter
from itertools import product
X=1595769991147752711540202777137227160
Z=X+1
Y=2*Z+1
assert Y==3191539982295505423080405554274454323
ders=[2,3,4,5,6,8,10,12,13,15,20,24,26,30,145,290,2197]
for n in range(S+1,max(ders)+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
S=max(ders)
FZ=[593,41570057,84426162761,766757318236601]
FX=[2]*3+[3,5]+[13]*5+[29,8627,18617,7689618456814257391]
F2=[691,963556233170899,2396708307587019551]
cert={}; fact={Z:FZ,X:FX,Y-1:[2]+FZ,Z-2:F2,Y-4:[Y-4]}
@cache
def prime(p):
 if p<=1000:return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
 F,a=cert[p];return math.prod(F)==p-1 and all(2<=d<p and prime(d) for d in F) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//d,p)-1,p)==1 for d in set(F))
def roots(n,b):
 pp=fact[n]
 assert math.prod(pp)==n and all(prime(p) for p in pp)
 A=additive(n,b)[1]
 ds=sorted(math.prod(z) for z in product(*([p**i for i in range(e+1)] for p,e in Counter(pp).items())))
 P=[]
 for d in ds:
  if 1<d<=math.isqrt(n) and any(allowed(d,i) and allowed(n//d,b-i) for i in range(1,b)):P.append(d)
 return (A,P)
def save(n,k):
 known[n]=max(known.get(n,0),k+1);local[n]=max(local.get(n,0),k+1)

N=263378037586576709438016325026553778177
p0=217235731249149229
q0=1212406615026450395813
assert p0*q0==N
assert N==5530938789318110898198342825557629341759//21-2
H=json.loads(Path('w2cert.json').read_text())
cert.clear()
cert.update({int(k):v for k,v in H.items()})
fact[N]=[p0,q0];fact[q0]=[q0]
A,P=roots(N,248)
assert A==[[1,247],[2,246]] and P==[p0]
alloc=[[i,248-i] for i in range(1,248) if allowed(p0,i) and allowed(q0,248-i)]
assert alloc==[[112,136]]
assert roots(q0,136)==([],[])
save(q0,136)
known[N-2]=247 # imported exact +4 closure at trial 246
assert roots(N,248)==([[1,247]],[])
print(json.dumps(dict(target=str(N),trial=248,alloc=alloc,primeChild=str(q0),primeChildTrial=136,remaining=[[1,247]],mergedTarget=str(N-1)),separators=(',',':')))

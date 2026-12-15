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

pack=json.loads(Path('certificate.json').read_text())
assert pack['imports']=={str(Y-2):235,str(Y-3):234}
for n,b in pack['imports'].items():known[int(n)]=b
cert.update({int(k):v for k,v in pack['cert'].items()})
fact.update({int(k):v for k,v in pack['factor'].items()})
cert[Y-4]=[[2]+F2,11]
R={}
for d in ders:
 n=X//d;B=232-C[d]; A=additive(n,B)[1]
 if A:R[d]=A
print('ATOMIC',json.dumps(R,separators=(',',':')))
assert sum(map(len,R.values()))==11 and C[1733]==23
for n,b in pack['proof']:
 assert roots(n,b)==([],[]),(n,b,roots(n,b))
 save(n,b)
for d in ders:assert additive(X//d,232-C[d])[1]==[]
assert math.prod(FX)==X and all(prime(p) for p in FX)
save(X,232) # imported 17-ID product frontier, and exhaustive regrouping argument
assert roots(Z-2,231)==([],[])
save(Z-2,231)
assert roots(Z,233)==([],[])
save(Z,233)
assert roots(Y-4,232)==([],[])
save(Y-4,232)
assert roots(Y-1,235)==([],[]),roots(Y-1,235)
save(Y-1,235)
assert additive(Y,236)[1]==[],additive(Y,236)
assert all(b>0 for b in used.values())
print(json.dumps(dict(closed=[str(X),str(Z),str(Y-1)],trials=[232,233,235],proofRows=len(pack['proof']),Y_additive_trial=236,Y_additive=[],imports={str(n):b for n,b in used.items()}),separators=(',',':')))

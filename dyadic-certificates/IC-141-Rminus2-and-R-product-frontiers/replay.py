import json,sys,math,hashlib,itertools
from bisect import bisect_left
from pathlib import Path
from functools import cache
R=((2**141-1)//7-1)//72
assert R==5530938789318110898198342825557629341761
E=[0,1]+[3**(b//3) if b%3==0 else 4*3**(b//3-1) if b%3==1 else 2*3**(b//3) for b in range(2,262)]
assert all(E[b]==max(max(E[i]+E[b-i],E[i]*E[b-i]) for i in range(1,b//2+1)) for b in range(2,262))
C=[0,1]
for n in range(2,1001):
  C.append(min(min(C[a]+C[n-a] for a in range(1,n//2+1)),min((C[a]+C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0),default=n)))
EXACT=50000
for n in range(1001,EXACT+1):
 u=min(C[n-1]+1,min((C[a]+C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0),default=n))
 cap=min(n//2,max([0]+[E[i] for i in range(1,(u-1)//2+1) if E[i]+E[u-1-i]>=n]))
 C.append(min([u]+[C[a]+C[n-a] for a in range(1,cap+1)]))
H=259
M=tuple(map(int,sys.argv[1:])) or (125,128,169,243,343)
S={}
hashes={}
for m in M:
 data=Path(f'm{m}').read_bytes();t=[list(map(int,x.split())) for x in data.splitlines()]
 w=[list(map(int,x.split())) for x in Path(f'w{m}').read_text().splitlines()]
 assert len(t)==H+1 and len(w)==26 and w==t[:26]
 assert all(len(row)==m and max(row)==E[b] and all(x==0 or x%m==r for r,x in enumerate(row)) for b,row in enumerate(t))
 assert all(all(x<=y for x,y in zip(a,b)) for a,b in zip(t,t[1:]))
 S[m]=list(zip(*t));hashes[m]=hashlib.sha256(data).hexdigest()
known={R-i:v for i,v in enumerate([259,258,257,257,256,256,256,255,254,255,254,253],3)}
# Independent S46 primality replay. Optional delta factors use the same oracle.
seedbytes=Path('s46.json').read_bytes()
assert hashlib.sha256(seedbytes).hexdigest()=='5de6fd881f619bc1d2aff058067f6a5f9824ed56a2a154a6897ee029eecff8b7'
seed=json.loads(seedbytes)
cert=dict(seed['cert'])
factor={R-2:list(map(int,seed['factors']))}
ver=[]
if Path('delta.json').exists():
 d=json.loads(Path('delta.json').read_text())
 for p,c in d['cert'].items():
  assert p not in cert or cert[p]==c
  cert[p]=c
 for n,F in d['factor'].items():
  assert int(n) not in factor or factor[int(n)]==list(map(int,F))
  factor[int(n)]=list(map(int,F))
 ver=[list(map(int,row)) for row in d['ver']]
@cache
def prime(p):
 assert p>1
 if p<1000000:
  assert all(p%q for q in range(2,math.isqrt(p)+1))
  return p
 rec=cert[str(p)];qs=list(map(int,rec['factors']));a=int(rec['witness']);rem=p-1
 assert len(qs)==len(set(qs))>0 and 1<a<p and pow(a,p-1,p)==1
 for q in qs:
  assert q<p and prime(q) and rem%q==0 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1
  while rem%q==0:rem//=q
 assert rem==1
 return p
@cache
def pairs(n):
 F=factor[n];assert F and math.prod(F)==n and all(prime(p) for p in F)
 f={p:F.count(p) for p in set(F)}
 ds=sorted(math.prod(p**j for p,j in zip(f,js)) for js in itertools.product(*(range(e+1) for e in f.values())))
 assert len(ds)==len(set(ds))
 return [a for a in ds if 1<a<=math.isqrt(n)]
@cache
def simple(x):
 if x<=EXACT:return C[x]
 return bisect_left(E,x)
@cache
def mod(x):
 if x<=EXACT:return C[x]
 return max([simple(x)]+[bisect_left(S[m][x%m],x) for m in M])
@cache
def digit(x):
 n=x;d=0
 while n:n,v=divmod(n,3);d+=v
 f=x**300
 b=0
 for e,cap in [(2,16),(3,32),(4,80),(5,160),(6,320)]:
  if d>cap:b=max(b,bisect_left(w,f*3**(100*e+1)+1))
 return b
w=[3**(100*i) for i in range(262)]
def lo(x,mode):
 if mode=='growth':return simple(x)
 l=max(simple(x),known.get(x,0))
 if mode=='imports':return l
 return max(l,mod(x),digit(x))
def split(n,B,mode,products=True,adds=True):
 assert 2<=B<=261
 cap=min(n//2,max([0]+[E[i] for i in range(1,B//2+1) if E[i]+E[B-i]>=n])) if adds else 0
 assert cap<=1000
 A=[(a,B-C[a]) for a in range(1,cap+1) if C[a]+lo(n-a,mode)<=B]
 P=[(a,B-lo(a,mode),B-lo(n//a,mode)) for a in pairs(n) if lo(a,mode)+lo(n//a,mode)<=B] if products else None
 return dict(cap=cap,A=A,P=P)
initial={}
for n,b,p in [(R-2,259,True),(R-1,260,False)]:
 initial[str(n)]=[split(n,b,k,p) for k in ('growth','imports','all')]
initial[str(R)]=[split(R,261,k,True,False) for k in ('growth','imports','all')]
checked=[]
# Ascending proper subproducts share the fully proof-checked R-2 prime list.
for N,root_budget in [(R-2,259),(R,261)]:
 pairs(N)
 pool=sorted(math.prod(a) for k in range(1,len(factor[N])) for a in itertools.combinations(factor[N],k))
 assert len(pool)==len(set(pool))==62
 for x in pool:
  if x<=EXACT:continue
  factor[x]=[p for p in factor[N] if x%p==0]
  b=lo(x,'all')
  max_budget=root_budget-lo(N//x,'all')
  while b<=max_budget:
   z=split(x,b,'all')
   if z['A'] or z['P']:break
   known[x]=b+1
   checked.append((str(N),str(x),b,z['cap'],len(pairs(x))))
   b+=1
for n,b in ver:
 assert n in factor
 if lo(n,'all')>b:raise ValueError('redundant row')
 z=split(n,b,'all')
 assert not z['A'] and not z['P'],(n,b,z)
 known[n]=b+1
 checked.append((str(n),b,z['cap'],len(pairs(n))))
fin={str(n):split(n,b,'all',p) for n,b,p in [(R-2,259,True),(R-1,260,False)]}
fin[str(R)]=split(R,261,'all',True,False)
print(json.dumps(dict(hashes=hashes,initial=initial,checked=checked,final=fin),separators=(',',':')))

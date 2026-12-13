"""Independent bounded recursive lower bounds, conditional on prior anchors if enabled."""
import math,bisect,functools,json,itertools,sys
K=280
M=[0,1,2,3,4]+[0]*(K-4)
for i in range(5,K+1):M[i]=3*M[i-3]
T,A,P={},{},{}
with open('envelopes.txt') as f:
 while (line:=f.readline()):
  m=int(line)
  for D in (T,A,P):
   D[m]=[list(map(int,f.readline().split())) for _ in range(m)]
   if any(len(r)!=K+1 or any(x>y for x,y in zip(r,r[1:])) for r in D[m]):raise ValueError('bad table')
C=[0,1]+[999]*1999; CA=[999]*len(C)
for n in range(2,len(C)):
 CA[n]=min(C[i]+C[n-i] for i in range(1,n//2+1));C[n]=CA[n]
 for i in range(2,math.isqrt(n)+1):
  if n%i==0:C[n]=min(C[n],C[i]+C[n//i])
anchors=sorted({2**a*3**b:2*a+3*b for a in range(135) for b in range(151) if (b==0 or a<=77) and (a or b) and 2**a*3**b<2**150}.items()); av=[x for x,c in anchors]
def upper(n):return C[n] if n<len(C) else 2*(n.bit_length()-1)+n.bit_count()
@functools.cache
def anchorlb(n):
 z=0
 for u in range(1,17):
  j=bisect.bisect_left(av,u*n)
  for x,c in anchors[j:j+2]:z=max(z,c-(C[u] if u>1 else 0)-upper(x-u*n))
 return z
EXTRA={}
BASE={2,3,4,5,6,7,8,9,10,12,15,16,18,24,27,30,32,36,48,60,64,81,96,128}
@functools.cache
def lb(n):
 if n<len(C):return C[n]
 return max(EXTRA.get(n,0),bisect.bisect_left(M,n),*(bisect.bisect_left(rows[n%m],n) for m,rows in T.items() if m in mods))
@functools.cache
def addlb(n):
 if n<len(C):return CA[n]
 return max(lb(n),*(bisect.bisect_left(rows[n%m],n) for m,rows in A.items() if m in mods)) if use_add else lb(n)
@functools.cache
def possible(n,t):
 if t<lb(n):return False
 if n<len(C):return C[n]<=t
 if all(rows[n%m][t]>=n for m,rows in P.items() if m in mods):return True
 return sum_possible(n,t)
@functools.cache
def sum_possible(n,t):
 if t<addlb(n):return False
 if n<len(C):return CA[n]<=t
 h=bisect.bisect_left(M,(n+1)//2)
 if t<=h:return False
 width=min(n//2,M[t-h])
 if width>3000:return True
 for a in range(1,width+1):
  if lb(a)+lb(n-a)<=t and possible(n-a,t-lb(a)):return True
 return False

def solve(k,a,fac):
 B=2**k-a
 if math.prod(p**e for p,e,_ in fac)!=B:raise ValueError('bad factorization')
 D=sorted(math.prod(p**i for (p,e,_),i in zip(fac,es)) for es in itertools.product(*(range(e+1) for p,e,_ in fac)))
 L={1:1}; cap=2*k-C[a]; weights={}
 for n in D[1:-1]:
  lo=max(addlb(n),anchorlb(n) if use_anchor else 0);top=cap-lb(B//n)
  while lo<=top and not sum_possible(n,lo):lo+=1
  weights[n]=lo
 dist={1:0};pred={}
 for n in D[1:]:
  dist[n],pred[n]=min((dist[d]+weights[n//d],d) for d in D if d<n and n%d==0 and n//d in weights)
 path=[];n=B
 while n>1:
  d=pred[n];path.append([n//d,weights[n//d]]);n=d
 return dict(k=k,a=a,anchor=use_anchor,mods=len(mods),add=use_add,product_lb=dist[B],total_lb=dist[B]+C[a],path=path,weights=weights)
if __name__=='__main__':
 for use_anchor in (False,True):
  for mods,use_add in ((BASE,False),(BASE,True),(set(T),True)):
   for fn in (lb,addlb,possible,sum_possible):fn.cache_clear()
   for k,a,f in map(json.loads,open('factors.jsonl')):
    if k==140 and a in (15,21):
     r=solve(k,a,f);print(json.dumps(r),flush=True)

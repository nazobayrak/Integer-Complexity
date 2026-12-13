from screen import *
from math import prod,gcd
from itertools import product
from pathlib import Path
from time import monotonic
small=Path('small.bin').read_bytes()
from catalogue import root3
R=[root3(3**i) for i in range(K+1)]
cores={int(n):int(c) for n,c in map(str.split,open('cores.tsv'))}
@lru_cache(None)
def catlow(n):
 g=bisect_left(M,n); c=min(K,bisect_left(R,n)+3);z=0
 while n%3==0:n//=3;z+=3
 return max(g,z if n==1 else min(c,z+cores.get(n,K+1)))
certdata=json.load(open('certs.json')); certs={int(p):v for p,v in certdata['certs'].items()}
@lru_cache(None)
def checkprime(p):
 if p<100000:return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
 fs=certs.get(p,[]);F=prod(q**e for q,e,a in fs)
 return F*F>p and (p-1)%F==0 and len({q for q,e,a in fs})==len(fs) and all(e>0 and checkprime(q) and pow(a,p-1,p)==1 and gcd(pow(a,(p-1)//q,p)-1,p)==1 for q,e,a in fs)
@lru_cache(None)
def upper(n):
 if n<len(small):return small[n]
 best=1000
 for b in (2,3,4,5,6,7,8,9,10,11,12,16,18,24,27,32,64,81):
  c=0;v=n
  while v>=len(small):v,r=divmod(v,b);c+=small[b]+small[r]
  best=min(best,c+small[v])
 return best
@lru_cache(None)
def anchor(n):
 if n<len(small):return small[n]
 ans=0
 # nearest anchor for each small multiplier, with correction zero allowed
 for u in range(1,17):
  x=u*n;j=(x-1).bit_length()
  if j>140:break
  ans=max(ans,2*j-(0 if u==1 else small[u])-upper((1<<j)-x))
 return ans
@lru_cache(None)
def lower(n):return small[n] if n<len(small) else max(low(n),catlow(n),anchor(n))
@lru_cache(None)
def addlow(n):
 if n<len(small):
  h=small[n-1]+1;w=width(n,h-1)
  return min([h]+[small[i]+small[n-i] for i in range(1,w+1)])
 h=max(lower(n),low(n,1))
 # prove additional additive-root inequalities by all feasible splits
 for goal in range(h+1,min(K+1,h+7)+1):
  w=width(n,goal-1)
  if w>2000 or any(lower(a)+lower(n-a)<goal for a in range(1,w+1)):break
  h=goal
 return h
def cap(A,n,e):
 # if n is a displayed subproduct in the root, any actual cost t must be <= upper(n/q)+2j-e-C(A)+C(A/q)
 r=10000;j=1
 while A%(1<<j)==0 and n%(1<<j)==0:
  q=1<<j;u=0 if n==q else upper(n//q)
  r=min(r,u+2*j-e-small[A]+small[A//q]);j+=1
 return r

def scan(A,fs):
 B=N-A; assert prod(p**e for p,e,_ in fs)==B and all(checkprime(p) for p,e,_ in fs)
 ds=sorted(prod(t) for t in product(*(tuple(p**i for i in range(e+1)) for p,e,_ in fs)))
 assert len(ds)==len(set(ds)); divs=ds[1:-1]
 budget=281-small[A]; g=0; remain=[]; remcap=[]
 for d in divs:
  v=B//d
  if d>v:break
  if lower(d)+lower(v)>budget:continue
  remain.append((d,v))
  if lower(d)>cap(A,d,1) or lower(v)>cap(A,v,1):continue
  remcap.append((d,v))
 ans={'A':A,'budget':budget,'divisors':len(ds),'pairs_remaining':len(remain),'pairs_after_descent':len(remcap)}
 if not remcap:ans['excluded']=True;return ans
 if len(ds)>4096:ans['excluded']=False;ans['status']='pair-only';return ans
 # Exact min partition relaxation with additive labels and descent on all suffix groups.
 # Inductive recurrence chooses factor containing a fixed prime; all atom partitions covered.
 labels={d:addlow(d) for d in divs}; INF=10000
 D={1:0};parent={};D0={1:0}
 for d in ds[1:]:
  p=next(p for p,e,_ in fs if d%p==0)
  choices=[f for f in ds[1:] if f<=d and f%p==0 and d%f==0 and not (d==B and f==B)]
  D0[d]=min((labels[f]+D0[d//f] for f in choices),default=INF)
  best=min(((labels[f]+D[d//f],f) for f in choices if labels[f]<=cap(A,f,1)),default=(INF,0))
  D[d]=best[0] if d==B or best[0]<=cap(A,d,1) else INF;parent[d]=best[1]
 ans.update(atom_bound=D0[B],descent_bound=D[B],excluded=D[B]>budget)
 if D[B]<INF:
  path=[];d=B
  while d>1:
   f=parent[d];path.append([f,labels[f]]);d//=f
  ans['path']=path
 return ans
if __name__=='__main__':
 rows=[]
 for A,fs,t in map(json.loads,open('factors.jsonl')):
  if not all(b and checkprime(p) for p,e,b in fs):continue
  if prod(e+1 for p,e,b in fs)>4096:continue
  start=monotonic();r=scan(A,fs);print(r,'seconds',monotonic()-start,flush=True);rows.append(r)
  json.dump(rows,open('lattice-refined.json','w'),indent=2)

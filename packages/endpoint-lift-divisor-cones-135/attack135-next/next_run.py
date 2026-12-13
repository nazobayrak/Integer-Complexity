import json,math,time,subprocess
from collections import Counter
from run_heavy import HeavySolver
class Next(HeavySolver):
 def prove_prime(self,p):
  if p in self.prime_cache:return self.prime_cache[p]
  if p<10000:return super().prove_prime(p)
  try:
   fs=Counter(map(int,subprocess.check_output(['factor',str(p-1)],text=True,timeout=8).split(':')[1].split()))
  except subprocess.TimeoutExpired:return False
  F=1;proof=[]
  for q,e in fs.items():
   if not self.prove_prime(q):continue
   for a in range(2,100):
    if pow(a,p-1,p)==1 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1:
     proof.append([q,e,a]);F*=q**e;break
  ok=(p-1)%F==0 and F*F>p
  if ok:self.factor_proofs[str(p)]={'pocklington':proof}
  self.prime_cache[p]=ok;return ok
 def certified_factors(self,n):
  if n in self.factor_cache:return self.factor_cache[n]
  if str(n) in self.factorizations:fs=self.factorizations[str(n)]
  else:
   try:
    fs=list(map(int,subprocess.check_output(['factor',str(n)],text=True,timeout=12).split(':')[1].split()))
    assert math.prod(fs)==n and all(self.prove_prime(p) for p in set(fs))
   except (subprocess.TimeoutExpired,ValueError,AssertionError,subprocess.CalledProcessError):
    self.factor_cache[n]=None;print('UNFACTORED',n,flush=True);return None
   self.factorizations[str(n)]=fs
  ds=[1]
  for p,e in Counter(fs).items():ds=[d*p**j for d in ds for j in range(e+1)]
  self.factor_cache[n]=sorted(d for d in ds if 1<d<=n//d)
  return self.factor_cache[n]
start=time.monotonic();s=Next(243,128,'small-costs.bin');s.heavy_stats=[0,0]
old=json.load(open('new.json'));s.factorizations=old['factorizations'];s.factor_proofs=old['primes'];s.prime_cache={int(p):True for p in s.factor_proofs}
for n,fs in [(3951387368763505699293472716253862927,[599,183123377,36022926852371374426220249]),(219521520486861427738526262014103495,[3,5,13,47,23952157172598082677416940754403])]:
 assert math.prod(fs)==n and all(s.prove_prime(p) for p in fs);s.factorizations[str(n)]=fs
results=[]
for a,c,n,goal in json.load(open('targets.json')):
 if a not in (11023,4417,19561,58807,262657,4681,15841):continue
 assert a*n==2**135-1 and c+goal==269
 u=s.C[a-1]+1; width=max([0]+[min(s.M[i],a//2) for i in range(1,(u-1)//2+1) if s.M[i]+s.M[u-1-i]>=a]);assert min([u]+[s.C[i]+s.C[a-i] for i in range(1,width+1)])==c
 r=s.add(n,goal-1);best=goal if r is False else None
 if r is None:
  for g in range(goal-1,goal-4,-1):
   if s.add(n,g-1) is False:best=g;break
 results.append(dict(a=a,c=c,n=n,goal=goal,status=r,bound=best));print(results[-1], 'elapsed',round(time.monotonic()-start,2),flush=True)
 json.dump(dict(results=results,factorizations=s.factorizations,primes=s.factor_proofs),open('next.json','w'),indent=2)

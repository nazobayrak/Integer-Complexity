import json,subprocess,math
from functools import cache
from collections import Counter
from sympy import factorint,isprime
from concurrent.futures import ThreadPoolExecutor
@cache
def cert(p):
 if p<100000:
  if p<2 or any(p%d==0 for d in range(2,math.isqrt(p)+1)):return None
  return {'p':p,'trial':True}
 if not isprime(p):return None
 try:
  s=subprocess.check_output(['factor',str(p-1)],text=True,timeout=3).split(':')[1].split();fs=Counter(map(int,s))
 except subprocess.TimeoutExpired:fs=factorint(p-1,limit=10000)
 F=1;out=[]
 for q,e in sorted(fs.items(),key=lambda z:z[0]**z[1],reverse=True):
  q,e=int(q),int(e);z=cert(q)
  if z is None:continue
  a=next((a for a in range(2,1000) if pow(a,p-1,p)==1 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1),None)
  if a is None:continue
  out.append([q,e,a,z]);F*=q**e
  if F*F>p:break
 if F*F<=p:return None
 return {'p':p,'factors':out}
rows=json.load(open('lattice.json'));targets=[r for r in rows if r['excluded'] or r['bound']>=r['target']-1 or r['A'] in (12,16,24,30)]
ps=sorted({p for r in targets for p,e,ok in r['factors']})
with ThreadPoolExecutor(max_workers=6) as pool:d=dict(zip(ps,pool.map(cert,ps)))
json.dump(d,open('prime-certificates.json','w'),indent=2)
for r in targets: print(r['A'], 'saving1' if r['excluded'] else 'saving2',all(d[p] is not None for p,e,ok in r['factors']),[p for p,e,ok in r['factors'] if d[p] is None])

import sympy as s
from math import gcd,isqrt,prod
import json
from functools import cache
certs={}
@cache
def cert(p):
 if p<100000:return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
 if not s.isprime(p):return False
 F=1;used=[]
 for q,e in s.factorint(p-1,limit=100000).items():
  q=int(q);e=int(e)
  if not cert(q):continue
  a=next((a for a in range(2,100) if pow(a,p-1,p)==1 and gcd(pow(a,(p-1)//q,p)-1,p)==1),None)
  if a is None:continue
  F*=q**e;used.append((q,e,a))
  if F*F>p:
   certs[p]=used;return True
 return False
if __name__=='__main__':
 rows=[]
 for a,fs,t in map(json.loads,open('factors.jsonl')):
  if not all(b for p,e,b in fs):continue
  ok=all(cert(p) for p,e,b in fs);print(a,ok,flush=True)
  if ok:rows.append(a)
 json.dump({'certs':certs,'complete':rows},open('certs.json','w'))

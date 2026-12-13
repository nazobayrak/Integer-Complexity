import sympy as s,json,time,sys
from screen import *
from concurrent.futures import ProcessPoolExecutor
A=[a for a in range(1,width(N,281)+1) if M[281-C[a]]>=N-a and low(N-a,2)<=281-C[a]]
def f(a):
 t=time.monotonic(); x=s.factorint(N-a,limit=100000); return a,[(int(p),int(e),bool(s.isprime(p))) for p,e in x.items()],time.monotonic()-t
if __name__=='__main__':
 with ProcessPoolExecutor(max_workers=8) as pool:
  with open('factors.jsonl','w') as out:
   for row in pool.map(f,A):print(row,flush=True);out.write(json.dumps(row)+'\n');out.flush()

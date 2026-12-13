import subprocess,json,concurrent.futures
from math import prod
from collections import Counter
from sympy import isprime,factorint
A=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,40,42,45,48,54]
N=2**135

def run(a):
 n=N-a
 try:
  s=subprocess.check_output(['factor',str(n)],text=True,timeout=2).split(':')[1].split();f=Counter(map(int,s))
 except subprocess.TimeoutExpired:
  f=factorint(n,limit=3000)
 return a,[(int(p),int(e),bool(isprime(p))) for p,e in f.items()]
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 d=dict(pool.map(run,A))
json.dump(d,open('factors135.json','w'),indent=2)
for a,f in d.items(): print(a,f)

"""Normalize the original k60 factor fixture; no complexity bounds are exported."""
import sys,math
from collections import Counter
from pathlib import Path
from sympy import factorint
root,out=map(Path,sys.argv[1:]);sys.path.insert(0,str(root));from tables import write_tables;from verify import lucas
wd=out/'oracle60';wd.mkdir(exist_ok=True);write_tables(wd,120);prime=lucas(root/'examples/k60.lucas',wd/'large.dat')
source=[list(map(int,l.split())) for l in (root/'examples/k60.txt').read_text().splitlines() if l.strip()];old={p:(a,Counter(fs)) for p,a,*fs in (map(int,l.split()) for l in (root/'examples/k60.lucas').read_text().splitlines() if l.strip())};done=set();lines=[]
def prove(p):
 if p<100000:
  assert all(p%d for d in range(2,math.isqrt(p)+1));return
 if p in done:return
 assert prime(p)
 if p in old:a,fs=old[p]
 else:
  fs=Counter({int(q):int(e) for q,e in factorint(p-1).items()});a=next(i for i in range(2,p) if pow(i,p-1,p)==1 and all(math.gcd(pow(i,(p-1)//q,p)-1,p)==1 for q in fs))
 assert math.prod(q**e for q,e in fs.items())==p-1
 for q in sorted(fs):prove(q);assert math.gcd(pow(a,(p-1)//q,p)-1,p)==1
 assert pow(a,p-1,p)==1
 lines.append('P '+str(p)+' '+' '.join(f'{q} {e} {a}' for q,e in sorted(fs.items())));done.add(p)
for n,_,*fs in source:
 assert math.prod(fs)==n
 for p in fs:prove(p)
for n,_,*fs in source:lines.append('F '+str(n)+' '+' '.join(map(str,fs)))
(out/'oracle60.hints').write_text('\n'.join(lines)+'\n');print(len(source),'factor rows',len(done),'prime witnesses')

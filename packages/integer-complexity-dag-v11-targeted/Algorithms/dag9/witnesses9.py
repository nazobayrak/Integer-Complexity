"""Extract the transitive Lucas witness closure for selected factor primes."""
import sys,zipfile
from pathlib import Path
rows,archive,out=sys.argv[1:]
needed=set()
for line in Path(rows).open():needed.update(p for p in map(int,line.split()[2:]) if p>=2**32)
z=zipfile.ZipFile(archive);W={}
for line in z.open('new.lucas'):
    p,a,*fs=map(int,line.split());W[p]=(a,fs)
used=set()
def visit(p):
    if p<2**32 or p in used:return
    a,fs=W[p]
    for q in fs:visit(q)
    used.add(p)
for p in needed:visit(p)
with open(out,'w') as f:
    for p in sorted(used):print(p,*[W[p][0],*W[p][1]],file=f)
print('large prime factors',len(needed),'witness closure',len(used))

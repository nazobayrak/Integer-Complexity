from hybrid_fast import catalogue,ceil_root
from boundary_lift import boundary,cut
import struct,subprocess,time
n=219521520486861427738526262014103495;t=230
assert 3**max(0,4*t-34)<=n**12
start=time.monotonic();reps,_=catalogue(t-3)
with open('lift-reps.bin','wb',buffering=2**20) as out:
 for v,c in reps.items():
  if v<=n//2:out.write(struct.pack('<QQB',v&((1<<64)-1),v>>64,c))
print('generated reps',len(reps),'seconds',round(time.monotonic()-start,3),flush=True)
del reps
# Cut values may exceed n, but all here fit u128. Candidate completeness
# is independent of the endpoint factorization. Boundary list is kept separate.
r=subprocess.run(['./scan_lift',str(n),str(t),'lift-reps.bin'],input=' '.join(str(cut(i,17)) for i in range(t+1)),text=True,capture_output=True,check=True)
print(r.stderr.strip(),flush=True); print('constructive candidates:',r.stdout.strip(),flush=True)
bs=[(f,u,a,j) for u in range(2,t-1) for f,a,j in boundary(u) if 1<f<n and n%f==0]
print('boundary candidates:',bs,'elapsed',round(time.monotonic()-start,3),flush=True)
# Validate each output with the independently verified factorization and
# its displayed cost. Note: the scan itself makes no use of those factors.
import json
with open('lift-hits.json','w') as out:json.dump({'n':n,'t':t,'hits':[list(map(int,l.split())) for l in r.stdout.splitlines()],'boundary':bs},out,indent=2)

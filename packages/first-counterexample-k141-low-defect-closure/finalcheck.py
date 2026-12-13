from lattice import *
from collections import Counter
from pathlib import Path
from time import monotonic

# Certificate stage: run replay.py separately on the three disjoint packages first.
claims={}
for file in ('unit-recursive.json','second-path.json','unit-plan.json','branches.json'):
 d=json.load(open(file));items=d['claims'] if 'claims' in d else [(d['target'],d['goal'])]
 for n,g in items:claims[n]=max(claims.get(n,0),g)

def direct_partitions(fs):
 states={()}
 for p,e,_ in fs:
  for _ in range(e):
   new=set()
   for t in states:
    new.add(tuple(sorted(t+(p,))))
    for i,f in enumerate(t):new.add(tuple(sorted(t[:i]+t[i+1:]+(p*f,))))
   states=new
 return [t for t in states if len(t)>1]

fsmap={a:fs for a,fs,t in map(json.loads,open('factors.jsonl'))}
rows=[]
for A in (1,6,14,17,12):
 fs=fsmap[A];B=N-A;assert prod(p**e for p,e,_ in fs)==B and all(checkprime(p) for p,e,_ in fs)
 paths=direct_partitions(fs); assert all(prod(p)==B for p in paths)
 @lru_cache(None)
 def lb(f):return max(addlow(f),claims.get(f,0))
 eligible=[p for p in paths if all(lb(f)<=cap(A,f,1) for f in p)]
 dist=min((sum(lb(f) for f in p) for p in eligible),default=10000)
 cheapest=[p for p in eligible if sum(lb(f) for f in p)==dist]
 rows.append(dict(A=A,paths=len(paths),eligible=len(eligible),minimum=dist,required=282-small[A],cheapest=[[[f,lb(f)] for f in p] for p in cheapest]))
 print(rows[-1],flush=True)
assert rows[0]['minimum']==275 and len(rows[0]['cheapest'])==1
assert all(row['minimum']>=row['required'] for row in rows[1:4])
# Final count of exteriors with a remaining candidate.
w=width(N,281);A=[a for a in range(1,w+1) if M[281-C[a]]>=N-a];P=[a for a in A if low(N-a,2)<=281-C[a]]
base=[r['A'] for r in json.load(open('lattice-refined.json')) if r['excluded']]
assert len(base)==12 and len(P)==53 and len(A)==114
extra=[6,14,17];left=sorted(set(P)-set(base)-set(extra));assert len(left)==38
out={'width':w,'growth_survivors':A,'residue_survivors':P,'lattice_excluded':sorted(base),'recursive_excluded':extra,'remaining':left,'new_path_checks':rows}
json.dump(out,open('final-results.json','w'),indent=2);print('FINAL',w,len(A),len(P),len(base),len(extra),len(left),left,flush=True)

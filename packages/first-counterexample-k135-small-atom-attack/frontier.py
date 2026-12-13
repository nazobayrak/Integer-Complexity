"""Audit exact small atom costs, two checked large-atom upgrades and archive proposals.
Only the `checked` track inherits v8/v9 verified inputs; proposal track is planning.
"""
import sys,json,zipfile,math
from collections import Counter
from pathlib import Path
from overlap import partitions,grouping,feasible
casepath,archive,small,out=sys.argv[1:]
C=Path(small).read_bytes();assert len(C)>=2000001
c=next(c for c in json.load(open(casepath)) if c['k']==135 and c['A']==1)
ds=[1]
for p in c['fs']:ds += [p*d for d in ds]
assert math.prod(c['fs'])==(1<<135)-1 and len(set(c['fs']))==len(c['fs'])
old=dict(c['weights']);old[ds[-1]//7]=261
W=old.copy();small_updates=[]
for n in ds[1:-1]:
    if n<len(C):
        a=min(C[i]+C[n-i] for i in range(1,n//2+1))
        if a>W[n]:small_updates.append([n,W[n],C[n],a]);W[n]=a
small_only=W.copy()
for n,h in [(60273556255291525561533250606132687,225),(125150181925978212640000315349110657,227)]:W[n]=max(W[n],h)
P={}
with zipfile.ZipFile(archive) as z:
    for fn in ('new.txt','new-roots.txt'):
        for line in z.open(fn):
            n,h=map(int,line.split(maxsplit=2)[:2])
            if n in W:P[n]=max(P.get(n,0),h)
tracks={'old':old,'small_only':small_only,'checked':W,'proposals':{n:max(h,P.get(n,0)) for n,h in W.items()}}
counts={k:Counter() for k in tracks};remaining=[]
for p in partitions(len(ds)-1):
    if len(p)<2:continue
    ns=[ds[i] for i in p]
    for k,w in tracks.items():counts[k][sum(w[n] for n in ns)]+=1
    if sum(W[n] for n in ns)<265:remaining.append(ns)
result={'status':'checked track uses prior v8/v9 certificates and two fresh shard replays; proposals NOT independently verified','small_updates':small_updates,'partitions':sum(counts['old'].values()),'tracks':{k:{'minimum':min(v),'below':{str(g):sum(a for b,a in v.items() if b<g) for g in range(265,270)},'histogram':dict(sorted(v.items()))} for k,v in counts.items()},'checked_below_265':remaining}
Path(out).write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:v for k,v in result.items() if k!='checked_below_265'},indent=2))

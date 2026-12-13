"""Exact maximum lower bound supplied by disjoint unions of atom blocks.
Uses historical archive proposals for diagnostics only. Not a proof.
"""
import json,math,sys,time
from pathlib import Path
from collections import Counter
from functools import cache
from pathcover10 import partitions

def main():
    start=time.monotonic();archive,goal,out=sys.argv[1:];goal=int(goal)
    c=next(c for c in json.load(open(Path(__file__).resolve().parents[1]/'dag8/batch8-cases.json')) if c['k']==135 and c['A']==1)
    ds=[1]
    for p in c['fs']:ds += [p*d for d in ds]
    root=len(ds)-1;w=dict(c['weights']);w[ds[root]//7]=261;W=[w.get(f,0) for f in ds];p={}
    for l in open(archive):
        f,h=map(int,l.split(maxsplit=2)[:2]);
        if f in w:p[f]=max(p.get(f,0),h)
    P=[p.get(f,0) for f in ds];hist=Counter();unresolved=[];checked=0
    for path in partitions(root):
        if len(path)<2:continue
        v=sum(W[i] for i in path)
        if v>=goal:continue
        checked+=1;U=[(0,0)]
        for i in path:U += [(u|i,s+W[i]) for u,s in U]
        full=len(U)-1
        G=[max(s,P[u]) if i!=full else s for i,(u,s) in enumerate(U)]
        @cache
        def dp(m):
            if not m:return 0
            s=m;best=0
            while s:
                if s&(m&-m):best=max(best,G[s]+dp(m^s))
                s=(s-1)&m
            return best
        h=dp(full);hist[h]+=1
        if h<goal:unresolved.append({'path':[ds[i] for i in path],'baseline':v,'all_group_proposals':h})
    data=dict(status='diagnostic only',goal=goal,cheap_partitions=checked,group_bound_histogram=dict(sorted(hist.items())),unresolved=len(unresolved),witnesses=unresolved,seconds=time.monotonic()-start)
    Path(out).write_text(json.dumps(data,indent=2)+'\n');print({k:v for k,v in data.items() if k!='witnesses'})
if __name__=='__main__':main()

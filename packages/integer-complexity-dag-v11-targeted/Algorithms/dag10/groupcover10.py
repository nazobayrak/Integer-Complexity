"""Group-constraint planning for a squarefree factored product. Proposal-only.
For each cheap atom partition, any proper union of its blocks can be bounded
by an unrestricted C(D) lower bound. No additive-root claim is transported to
an arbitrary product. A single group improvement is enough when it absorbs
the entire remaining deficit on the path. Greedy set cover chooses demands.
"""
import json,math,sys,time
from pathlib import Path
from collections import defaultdict,Counter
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
    P=[p.get(f,0) for f in ds];paths=[];inc=defaultdict(set);unsupported=0
    for path in partitions(root):
        if len(path)<2:continue
        v=sum(W[i] for i in path)
        if v>=goal:continue
        j=len(paths);paths.append(path);unions=[(0,0)];opts=0
        for i in path:unions += [(u|i,c+W[i]) for u,c in unions]
        for u,s in unions[1:-1]:
            h=goal-v+s
            if P[u]>=h:inc[u,h].add(j);opts+=1
        if not opts:unsupported+=1
    # Stronger demand at same group also covers weaker demands.
    by=defaultdict(list)
    for u,h in inc:by[u].append(h)
    for u,hs in by.items():
        acc=set()
        for h in sorted(hs):acc |= inc[u,h];inc[u,h]=acc.copy()
    uncovered=set(range(len(paths)));selected={};hist=[]
    while uncovered:
        k,cover=max(inc.items(),key=lambda it:(len(it[1]&uncovered),-ds[it[0][0]].bit_length(),-it[0][1]))
        if not (new:=cover&uncovered):break
        u,h=k;selected[u]=max(selected.get(u,0),h);uncovered-=new;hist.append(len(new))
    # Verify each covered partition directly, using selected unrestricted proposals.
    independent=0
    for path in paths:
        v=sum(W[i] for i in path);unions=[(0,0)]
        for i in path:unions += [(u|i,c+W[i]) for u,c in unions]
        if any(selected.get(u,0)+v-s>=goal for u,s in unions[1:-1]):independent+=1
    assert independent==len(paths)-len(uncovered)
    result=dict(status='proposal plan only',goal=goal,cheap_partitions=len(paths),unsupported=unsupported,covered=independent,remaining=len(uncovered),selected_groups=len(selected),largest_coverage=max(hist,default=0),requests=[[ds[u],h] for u,h in sorted(selected.items())],seconds=time.monotonic()-start)
    Path(out).write_text(json.dumps(result,indent=2)+'\n');print({k:v for k,v in result.items() if k!='requests'})
if __name__=='__main__':main()

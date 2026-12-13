"""Integer-feasibility group cuts, diagnostic unless supplied weights are certified."""
import sys,json,zipfile,math,time
from functools import lru_cache
from collections import Counter
from pathlib import Path

def partitions(mask):
    if not mask:
        yield ();return
    p=mask&-mask;s=mask
    while s:
        if s&p:
            for tail in partitions(mask^s):yield (s,)+tail
        s=(s-1)&mask

def feasible(base,groups,cap):
    # Each state is the vector of increments to the atom bounds. If a group
    # is violated, every feasible extension increases some coordinate in it.
    r=len(base); limit=cap-sum(base)
    if limit<0:return None
    demands=[]
    for m,g in enumerate(groups):
        if m==0 or m==(1<<r)-1:continue
        ix=tuple(i for i in range(r) if m>>i&1)
        d=g-sum(base[i] for i in ix)
        if d>0:demands.append((ix,d))
    @lru_cache(None)
    def rec(x):
        left=limit-sum(x)
        if left<0:return None
        bad=[]
        for ix,d in demands:
            need=d-sum(x[i] for i in ix)
            if need>left:return None
            if need>0:bad.append((ix,need))
        if not bad:return tuple(a+b for a,b in zip(base,x))
        ix,need=min(bad,key=lambda p:(len(p[0]),-p[1]))
        for i in ix:
            y=list(x);y[i]+=1
            z=rec(tuple(y))
            if z is not None:return z
        return None
    return rec((0,)*r)

def grouping(G):
    @lru_cache(None)
    def dp(m):
        if not m:return 0
        best=0;s=m
        while s:
            if s&(m&-m):best=max(best,G[s]+dp(m^s))
            s=(s-1)&m
        return best
    return dp(len(G)-1)

def main():
    casepath,archive,out=sys.argv[1:];t=time.monotonic()
    c=next(c for c in json.load(open(casepath)) if c['k']==135 and c['A']==1)
    ds=[1]
    for p in c['fs']:ds += [p*d for d in ds]
    W0=dict(c['weights']);W0[ds[-1]//7]=261
    W=[W0.get(d,0) for d in ds];P={}
    with zipfile.ZipFile(archive) as z:
        for fn in ('new.txt','new-roots.txt'):
            for l in z.open(fn):
                n,h=map(int,l.split(maxsplit=2)[:2])
                if n in W0:P[n]=max(P.get(n,0),h)
    P=[P.get(d,0) for d in ds];paths=list(partitions(len(ds)-1));data={}
    for goal in (267,268,269):
        old=0;new=0;improvements=[];remaining=[];cheap=0
        for path in paths:
            if len(path)<2:continue
            base=[W[i] for i in path]
            if sum(base)>=goal:continue
            cheap+=1;U=[(0,0)]
            for i in path:U += [(u|i,s+W[i]) for u,s in U]
            full=len(U)-1;G=[max(s,P[u]) if i!=full else s for i,(u,s) in enumerate(U)]
            g=grouping(G)
            if g>=goal:continue
            old+=1;v=feasible(base,G,goal-1)
            if v is None:
                improvements.append(dict(path=[ds[i] for i in path],base=base,group_bounds=G,disjoint_bound=g))
            else:
                new+=1;remaining.append(dict(path=[ds[i] for i in path],cost_vector=v,disjoint_bound=g))
        data[goal]=dict(cheap=cheap,disjoint_survivors=old,overlap_survivors=new,improvements=improvements,remaining=remaining)
        print(goal,cheap,old,new,'improvements',len(improvements),flush=True)
    Path(out).write_text(json.dumps(dict(status='unverified archive proposals; planning only',seconds=time.monotonic()-t,goals=data),indent=2)+'\n')
if __name__=='__main__':main()

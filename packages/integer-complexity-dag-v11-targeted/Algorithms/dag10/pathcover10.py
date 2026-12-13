"""Select promising *unverified* archive proposals using all cheap partitions.
Only a planning algorithm. The caller must independently prove selected bounds.
Squarefree exterior; bit masks encode the distinct prime factors.
"""
import argparse, json, math, time
from pathlib import Path
from collections import Counter, defaultdict
from functools import cache


def partitions(mask):
    if not mask:
        yield (); return
    sub=mask; pivot=mask&-mask
    while sub:
        if sub&pivot:
            for rest in partitions(mask^sub): yield (sub,)+rest
        sub=(sub-1)&mask


def solve(fs, weights, proposals, goal):
    ds=[1]
    for p in fs: ds += [p*d for d in ds]
    root=len(ds)-1
    W=[weights.get(d,0) for d in ds]; P=[max(w,proposals.get(d,0)) for d,w in zip(ds,W)]
    if not all(W[1:root]): raise ValueError('incomplete weights')
    if len(set(fs))!=len(fs): raise ValueError('requires squarefree exterior')
    bad=[]; incidence=defaultdict(list); initial=Counter(); available=Counter()
    for path in partitions(root):
        if len(path)<2:continue
        v=sum(W[i] for i in path); initial[v]+=1
        available[sum(P[i] for i in path)]+=1
        if v<goal:
            if sum(P[i] for i in path)<goal: return {'status':'insufficient proposals','witness':[ds[i] for i in path],'initial_cost':v,'proposed_cost':sum(P[i] for i in path)}
            j=len(bad);bad.append(goal-v)
            for i in path:
                if P[i]>W[i]:incidence[i].append(j)
    initial_bad=len(bad); pending=initial_bad; selected=Counter();scores={i:len(ids) for i,ids in incidence.items()}; reverse=[[] for _ in bad]
    for i,ids in incidence.items():
        for j in ids:reverse[j].append(i)
    while pending:
        # One increment covers one outstanding unit on each incident path.
        i=max(scores,key=lambda i:(scores[i],-ds[i])); score=scores[i]
        if score<=0:raise AssertionError('uncovered feasible path')
        selected[i]+=1; W[i]+=1
        for j in incidence[i]:
            if bad[j]:
                bad[j]-=1
                if not bad[j]:
                    pending-=1
                    for k in reverse[j]:
                        if k in scores:scores[k]-=1
        if W[i]>=P[i]:del scores[i]
    # Independent enumeration of the new proposed partition bound.
    best=min(sum(W[i] for i in path) for path in partitions(root) if len(path)>1)
    return {'status':'proposal plan only','initial_min':min(initial),'proposed_min':best,'all_proposals_min':min(available),'partitions':sum(initial.values()),'cheap_partitions':initial_bad,'upgraded_labels':len(selected),'increments':sum(selected.values()),'requests':[[ds[i],W[i]] for i in sorted(selected)]}

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('archive_rows');ap.add_argument('--case',default=str(Path(__file__).resolve().parents[1]/'dag8/batch8-cases.json'));ap.add_argument('--goal',type=int,default=265);ap.add_argument('--out',default='pathcover10.json');a=ap.parse_args();start=time.monotonic()
    c=next(c for c in json.load(open(a.case)) if c['k']==135 and c['A']==1);w=dict(c['weights']);q=math.prod(c['fs'])//7;w[q]=max(w[q],261);p={}
    for l in open(a.archive_rows):
        f,h=map(int,l.split(maxsplit=2)[:2]);
        if f in w:p[f]=max(p.get(f,0),h)
    r=solve(c['fs'],w,p,a.goal);r['goal']=a.goal;r['seconds']=time.monotonic()-start
    Path(a.out).write_text(json.dumps(r,indent=2)+'\n');print({k:v for k,v in r.items() if k!='requests'})

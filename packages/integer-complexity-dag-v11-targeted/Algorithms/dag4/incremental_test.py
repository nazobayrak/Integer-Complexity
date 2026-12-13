from pivot import Pivot,IncrementalPivot,full_distance
from math import prod
import random,time,json
random.seed(2026);checks=0;full=inc=0;fullt=inct=0
for trial in range(100):
    fs=[random.choice([2,3,5,7,11,13]) for _ in range(random.randint(2,7))];n=prod(fs);a=Pivot(n,fs);b=IncrementalPivot(n,fs);W={f:random.randint(1,30) for f in a.ds[1:-1]};edges=sum(map(len,a.edges.values()))
    for step in range(20):
        if step:
            if W:
                f=random.choice(list(W));W[f]+=random.randrange(1,5) if step!=10 else -1
        t=time.perf_counter();v,p=a.solve(W.__getitem__);fullt+=time.perf_counter()-t
        t=time.perf_counter();w,q=b.solve(W.__getitem__);inct+=time.perf_counter()-t
        assert v==w,(n,v,w);assert sum(W[x] for x in q)==w and prod(q)==n
        if step==0:assert v==full_distance(n,fs,W.__getitem__)[0]
        full+=edges;inc+=b.last_checks;checks+=1
r=dict(comparisons=checks,full_edges=full,incremental_edges=inc,full_seconds=fullt,incremental_seconds=inct);print(r);open('incremental-test.json','w').write(json.dumps(r,indent=2)+'\n')

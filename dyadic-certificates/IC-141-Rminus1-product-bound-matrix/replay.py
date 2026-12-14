import json,sys,hashlib
from pathlib import Path
from bisect import bisect_left,bisect_right
B=260
mods=(128,243,125,169,343,625)
seed=json.loads(Path('frontier.json').read_text())
assert len(seed)==14335 and [r['id'] for r in seed if r['above255']]==['2','4']
assert sum(r['k_max']-r['k_min']+1 for r in seed)==141795
E=[0,1]+[(3**(i//3) if i%3==0 else 2*3**(i//3) if i%3==2 else 4*3**(i//3-1)) for i in range(2,B+1)]
base={}
metadata={}
for m in mods:
    data=Path(f'm{m}').read_bytes()
    T=[list(map(int,line.split())) for line in data.splitlines()]
    W=[list(map(int,line.split())) for line in Path(f'w{m}').read_bytes().splitlines()]
    assert len(T)==259 and len(W)==26 and W==T[:26]
    assert all(len(row)==m and max(row)==E[k] and all(x==0 or x%m==j for j,x in enumerate(row)) for k,row in enumerate(T))
    assert all(all(x<=y for x,y in zip(a,b)) for a,b in zip(T,T[1:]))
    base[m]=list(zip(*T))
    metadata[m]={'horizon':258,'unprunedPrefix':25,'sha256':hashlib.sha256(data).hexdigest()}
caps={2:16,3:32,4:80,5:160,6:320}
powers=[3**(100*k) for k in range(B+1)]
scales={e:3**(100*e+1) for e in caps}
def digit(x):
    s=0
    while x:
        x,r=divmod(x,3);s+=r
    return s
from functools import cache
@cache
def lbD(x):
    s=digit(x)
    if s<=min(caps.values()):return 0
    x300=x**300
    return max([0]+[bisect_right(powers,x300*scales[e]) for e,cap in caps.items() if s>cap])
def lbM(m,x):
    return bisect_left(base[m][x%m],x)
def stat(rows):return {'roots':len(rows),'allocations':sum(r[2]-r[1]+1 for r in rows)}
def digest(rows):return hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest()
def sweep(which,useD=False):
    out=[]
    for seedrow in seed:
        a,b=int(seedrow['a']),int(seedrow['b'])
        lo,hi=seedrow['k_min'],seedrow['k_max']
        if useD:lo=max(lo,lbD(a));hi=min(hi,B-lbD(b))
        for m in which:
            lo=max(lo,lbM(m,a));hi=min(hi,B-lbM(m,b))
            # Return value 259 means no row <=258 reaches x. Every original operand budget is <=258.
        if lo<=hi:out.append((seedrow['id'],lo,hi))
    return out
stages=[]
for tag,ms,d in [('growth',[],False),('digit',[],True),('128+243',mods[:2],False),('six-moduli',mods,False),('six+digit',mods,True)]:
    rows=sweep(ms,d)
    stages.append({'stage':tag,**stat(rows),'sha256':digest(rows),'above255':[r for r in rows if r[0] in ('2','4')]})
    if tag=='six+digit':
        Path('survivors.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
print(json.dumps({'tables':metadata,'results':stages,'digitTargets':lbD.cache_info().currsize},indent=2))

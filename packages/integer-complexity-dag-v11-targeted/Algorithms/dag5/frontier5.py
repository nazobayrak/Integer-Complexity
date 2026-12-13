"""Wide frontier benchmark using archived factor proposals; graph diagnostics only."""
import json,time,resource
from pathlib import Path
from math import prod
from bisect import bisect_left
from extension5 import InverseBound,small_dp
from mixed import catalogue
from tables import root3,maximum
from pivot import IncrementalPivot

def main():
    K=280;start=time.monotonic();_,prices,atoms=catalogue(K,3,1);setup=time.monotonic()-start
    roots=[root3(3**i) for i in range(K+1)];M=[maximum(i) for i in range(K+1)];C=small_dp(512)
    core={}
    for n,c in prices.items():
        while n%3==0:n//=3;c-=3
        core[n]=min(c,core.get(n,K+1))
    inv=InverseBound(prices,K,roots);ref=InverseBound(prices,K,roots,True)
    def lower(n):
        if n<len(C):return C[n]
        u=n;z=0
        while u%3==0:u//=3;z+=3
        if u==1:return z
        return max(bisect_left(M,n),min(K,bisect_left(roots,n)+3,z+core.get(u,K+1)))
    print('catalogue',len(prices),len(atoms),'seconds',setup,'RSS KiB',resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,flush=True)
    rows=[];source=Path(__file__).resolve().parents[1]/'dag3'/'combined-factors135.jsonl'
    for k,a,fs in map(json.loads,source.read_text().splitlines()):
        if k not in (135,140) or prod(e+1 for p,e,ok in fs)>2048 or not all(ok for p,e,ok in fs):continue
        B=(1<<k)-a;factors=[p for p,e,ok in fs for _ in range(e)];assert prod(factors)==B
        g=IncrementalPivot(B,factors);ds=g.ds[1:-1];t=time.monotonic();old={f:lower(f) for f in ds};oldtime=time.monotonic()-t;t=time.monotonic();new={f:max(old[f],inv.lower(f)) for f in ds};newtime=time.monotonic()-t
        assert all(inv.lower(f)==ref.lower(f) for f in ds)
        d0,_=g.solve(old.__getitem__);d1,_=g.solve(new.__getitem__)
        r=dict(k=k,A=a,divisors=len(ds),raised=sum(new[f]>old[f] for f in ds),baseline=d0,inverse=d1,target=2*k-C[a],base_seconds=oldtime,inverse_seconds=newtime);rows.append(r);print(r,flush=True)
    print(json.dumps(dict(K=K,reps=len(prices),atoms=len(atoms),setup_seconds=setup,rows=rows,rss_kib=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss)),flush=True)
if __name__=='__main__':main()

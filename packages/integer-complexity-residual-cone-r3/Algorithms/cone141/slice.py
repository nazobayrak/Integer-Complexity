"""Reachability-based proof shard extraction from a verified certificate.
All selected claims are rechecked by replay.py. Proposals alone are never proofs.
"""
from pathlib import Path
import math,json,time,heapq
from collections import Counter
from bisect import bisect_right
from cone import Tables,divisors,Q,K
from atoms import Atoms

def main():
    start=time.monotonic();T=Tables();A=Atoms();data=json.load(open('search.json'));factors={int(n):fs for n,fs in json.load(open('factors.json')).items()};claims={};added=dict(data.get('addrows',[]));stats=Counter()
    def store(n,h,m,fs):
        if h>claims.get(n,(0,None,None))[0]:claims[n]=(h,m,fs)
    for r in json.load(open('cone.json')):
        fs=factors[r['n']]
        for n,h,*_ in r['labels']:
            x=n;f=[]
            for p in sorted(set(fs)):
                while x%p==0:x//=p;f.append(p)
            if x!=1:raise ValueError('nondivisor')
            store(n,h,'factor',f)
    for n,h,m,fs in data['rows']:store(n,h,m,fs)
    seen=set();todo=[];retained=[];arows=[]
    def base(n,kind):
        if kind==0:return T.low(n)
        # The unconditional cheap root-specific bound. T.low includes root-residue
        # envelopes and unrestricted catalogue floor.
        return max(T.low(n),T.low(n,1))
    def options(n,heavy=False):
        if not heavy:
            b=base(n,0);v=claims.get(n,(0,None,None))[0]
            return [(b,None)]+([(v,(n,0))] if v>b else [])
        floor=bisect_right(T.p3,n**3)-1+4
        if n<len(T.C) and T.C[n]<floor:return [(K+1,None)]
        b=max(floor,base(n,1));opts=[(b,None)];v=claims.get(n,(0,None,None))[0];a=added.get(n,0)
        if v>b:opts.append((v,(n,0)))
        if a>b:opts.append((a,(n,1)))
        return opts
    def require(key):
        if key is None or key in seen:return
        seen.add(key);heapq.heappush(todo,(-key[0],key[1]))
    def one(n,h):
        if h<=base(n,0):return
        if claims.get(n,(0,None,None))[0]<h:raise ValueError(('missing demand',n,h))
        require((n,0))
    def pair(a,b,h,heavy=False):
        # Choose existing selected dependencies before opening new ones; then
        # prefer the lower number of claims and smaller argument bit lengths.
        opts=[]
        for u,x in options(a,heavy):
            for v,y in options(b,heavy):
                if u+v<h:continue
                keys={k for k in (x,y) if k is not None};new=keys-seen
                opts.append((len(new),len(keys),sum(k[0].bit_length() for k in new),sorted(keys)))
        if not opts:raise ValueError(('uncovered pair',a,b,h,heavy))
        for key in min(opts)[-1]:require(key)
    def sums(n,h):
        w=T.width(n,h-1)
        if w>=len(T.C):raise ValueError('width cap')
        for a in range(1,w+1):one(n-a,h-T.C[a]);stats['sum_checks']+=1
    one(Q-2,271);one(Q-1,270)
    while todo:
        neg,kind=heapq.heappop(todo);n=-neg
        if kind==1:
            h=added[n];sums(n,h);arows.append([n,h]);continue
        h,m,fs=claims[n];retained.append([n,h,m,fs]);sums(n,h)
        if m in ('atom','heavy'):
            for f,c in A.hits(n,h-1,m=='heavy'):one(n//f,h-c);stats['atom_checks']+=1
        if m in ('factor','heavy'):
            for a in divisors(fs)[1:]:
                if a*a>n:break
                pair(a,n//a,h,m=='heavy');stats['heavy_pairs' if m=='heavy' else 'product_pairs']+=1
    # Put all selected seed rows in the certificate itself. No need for a
    # separate cone ledger in the verifier when replaying the minimal shard.
    out={'targets':[[Q-2,271,True],[Q-1,270,True]],'rows':sorted(retained),'addrows':sorted(arows),'seedless':True}
    Path('slice.json').write_text(json.dumps(out,indent=2));print('source unrestricted',len(claims),'selected',len(retained),'source additive',len(added),'selected',len(arows),'checks',dict(stats),'seconds',time.monotonic()-start,flush=True)
if __name__=='__main__':main()

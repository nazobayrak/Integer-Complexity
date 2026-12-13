"""Modular and lazy divisor-DAG extensions of v2."""
import sys, tempfile, time, argparse, json
from pathlib import Path
from math import prod
from functools import cache
from collections import Counter
ROOT=Path(__file__).resolve().parents[1];sys.path[:0]=[str(ROOT/'dag2'),str(ROOT)]
from widebase import Context,need,S,witness_rows
from bounds4 import Residues
from pivot import Pivot,IncrementalPivot
class Ctx(Context):
    def __init__(self,k,work,modular,mode='hybrid',reference=False,inverse=False):
        super().__init__(k,work,mode,scan=reference,budgeted=True);self.res=None;self.inv=None
        if inverse and mode!='factor':
            from extension5 import InverseBound
            self.inv=InverseBound(self.prices,self.limit,self.roots,reference)
            if not reference:self.inv.native_cuts(work)
        if modular:
            t=time.monotonic();self.res=Residues(2*k,work,reference);self.stats['residue_setup_seconds']=round(time.monotonic()-t,5)
    @cache
    def base(self,n):
        b=super().base(n)
        if self.res and n>S:
            r=self.res.lower(n);self.stats['modular_base_raises']+=int(r>b);b=max(b,r)
        return b
    @cache
    def root_bound(self,n,kind):
        l=self.res.lower(n,kind) if self.res else 0
        if kind==1 and self.inv:
            x=self.inv.lower(n);self.stats['inverse_add_raises']+=int(x>l);l=max(l,x)
        return l
class Search:
    def __init__(self,c,pivot=True,incremental=True):self.c=c;self.pivot=pivot;self.incremental=incremental;self.rows={};self.addrows={};self.blocked={};self.addblocked={};self.stats=c.stats;self.extended={}
    def low(self,n):return max(self.c.base(n),self.rows.get(n,(0,))[0])
    def addlow(self,n):return max(self.low(n),self.c.root_bound(n,1),self.addrows.get(n,0))
    def prove_add(self,n,h):
        c=self.c;s=self.stats;s['add_calls']+=1;l=self.addlow(n)
        if l>=h or self.addblocked.get(n,0)>=h:return l
        cap=h;s['add_expansions']+=1
        for a in range(1,c.width(n,cap-1)+1):
            if cap<=l:break
            s['sum_pairs']+=1;u=c.small[a]
            if u+self.low(n-a)<cap:cap=min(cap,u+self.prove(n-a,cap-u))
        need(cap>=l,('add regression',n,h,l,cap))
        if cap>l:self.addrows[n]=cap;s['add_upgrades']+=1
        if cap<h:self.addblocked[n]=max(h,self.addblocked.get(n,0))
        return cap
    def prove(self,n,h):
        c=self.c;s=self.stats;s['calls']+=1;l=self.low(n)
        if l>=h or n<=S or self.blocked.get(n,0)>=h:return l
        cap=h;s['expansions']+=1;method='';fs=()
        if c.root_bound(n,1)>=cap:s['modular_sum_skips']+=1
        else:cap=min(cap,self.prove_add(n,cap))
        if cap>l:
            if c.root_bound(n,2)>=cap:method='residue';s['modular_product_skips']+=1
            elif c.mode!='factor' and c.atom_cover(n,cap-1):
                method='atom';s['atom_expansions']+=1
                for f,cost in c.atom_hits(n,cap-1):
                    if cap<=l:break
                    s['atom_hits']+=1;q=n//f
                    if cost+self.low(q)<cap:cap=min(cap,cost+self.prove(q,cap-cost))
            elif n in self.extended and cap-1<=self.extended[n][0]:
                from widebase import eligible
                method='extended';s['extended_expansions']+=1
                for f,cost in sorted(self.extended[n][1].items()):
                    if cap<=l:break
                    if not eligible(n,cap-1,f,cost):continue
                    s['extended_hits']+=1;q=n//f
                    if cost+self.low(q)<cap:cap=min(cap,cost+self.prove(q,cap-cost))
            else:
                fs=c.factor(n)
                if self.pivot and prod(e+1 for e in Counter(fs).values())<=256:
                    method='pivot';s['pivot_expansions']+=1;g=(IncrementalPivot if self.incremental else Pivot)(n,fs);edges=sum(map(len,g.edges.values()));s['pivot_graph_edges']+=edges;dead=set()
                    while cap>l:
                        weights={f:self.addlow(f) for f in g.ds[1:-1]}
                        d,path=g.solve(weights.__getitem__);s['pivot_relaxations']+=1;s['pivot_edge_checks']+=getattr(g,'last_checks',edges);s['pivot_reused_vertices']+=getattr(g,'last_reused',0)
                        if d>=cap:break
                        options=[f for f in set(path) if f not in dead]
                        if not options:cap=min(cap,d);break
                        f=min(options,key=lambda f:(f.bit_length(),-path.count(f),f));old=weights[f];mult=path.count(f);req=old+(cap-d+mult-1)//mult
                        new=self.prove_add(f,req);s['pivot_refinements']+=1
                        if new<=old:dead.add(f)
                        else:s['pivot_successful_refinements']+=1
                else:
                    method='factor'
                    for a in c.divisors(n,fs):
                        if cap<=l:break
                        s['product_pairs']+=1;b=n//a;u,v=self.low(a),self.low(b)
                        if u+v>=cap:continue
                        u=self.prove(a,cap-v)
                        if u+v>=cap:continue
                        v=self.prove(b,cap-u);cap=min(cap,u+v)
        need(cap>=l,('lower regression',n,cap,l))
        if cap>l:
            need(bool(method),'missing product coverage');self.rows[n]=(cap,method,fs);s['upgrades']+=1
        if cap<h:self.blocked[n]=max(h,self.blocked.get(n,0))
        return cap

def main():
    p=argparse.ArgumentParser();p.add_argument('k',type=int);p.add_argument('--out',type=Path,required=True);p.add_argument('--bound',type=int);p.add_argument('--n',type=int);p.add_argument('--no-modular',action='store_true');p.add_argument('--no-pivot',action='store_true');p.add_argument('--no-incremental',action='store_true');p.add_argument('--mode',choices=['hybrid','factor'],default='hybrid');p.add_argument('--batch-requests',type=Path);p.add_argument('--inverse',action='store_true');a=p.parse_args();need(a.k>=21,'k>=21')
    with tempfile.TemporaryDirectory() as d:
        c=Ctx(a.k,Path(d),not a.no_modular,a.mode,inverse=a.inverse);s=Search(c,not a.no_pivot,not a.no_incremental);t=time.monotonic()
        if a.batch_requests:
            from extension5 import query,guard
            requests=json.loads(a.batch_requests.read_text());need(a.mode=='hybrid','batch requires hybrid')
            need(len({n for n,t in requests})==len(requests) and all(2<=t<=2*a.k-1 and n>=4 and guard(n,t) for n,t in requests),'batch requests')
            start=time.monotonic();hits,stats=query(requests,c.prices,Path(d));s.extended={n:(t,h) for (n,t),h in zip(requests,hits)};c.stats['batch_setup_seconds']=round(time.monotonic()-start,5);c.stats['batch_candidates']=int(stats['scan_counts'].split()[1]);c.stats['batch_requests']=len(requests)
        t=time.monotonic();n=a.n if a.n is not None else 1<<a.k;target=a.bound if a.bound is not None else 2*a.k;need(2<=target<=2*a.k and n>=2,'target');h=s.prove(n,target);c.stats['search_seconds']=round(time.monotonic()-t,5);c.stats['search_factor_calls']=c.stats['factor_calls'];t=time.monotonic();ps={p for _,_,fs in s.rows.values() for p in fs};w=witness_rows(ps,c.factor);c.stats['witness_seconds']=round(time.monotonic()-t,5)
        data={'version':5,'inverse':a.inverse,'k':a.k,'n':n,'requested':target,'lower':min(h,target),'modular':not a.no_modular,'mode':a.mode,'pivot':not a.no_pivot,'rows':[[n,b,m,*fs] for n,(b,m,fs) in sorted(s.rows.items())],'addrows':[[n,b] for n,b in sorted(s.addrows.items()) if s.rows.get(n,(0,))[0]<b],'lucas':w,'stats':dict(c.stats)};a.out.write_text(json.dumps(data,separators=(',',':'))+'\n');print('lower',h,'rows',len(s.rows),'addrows',len(s.addrows),'stats',dict(c.stats),flush=True);return 0 if h>=target else 2
if __name__=='__main__':sys.exit(main())

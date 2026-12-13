"""Factored product closure and cache-aware incidence. UNKNOWN is not a proof."""
import sys,math
from pathlib import Path
from functools import cache
from collections import Counter
from bisect import bisect_left
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'dag7'))
from heavy7 import HeavyDAG,SplitPool,divisors,INF
from widebase import eligible
from pivot import IncrementalPivot

class DAG8(HeavyDAG):
    def __init__(self,*a,atommap=None,mode='hybrid',max_divisors=4096,**kw):
        super().__init__(*a,**kw);self.atommap=atommap if atommap is not None else dict(self.atoms);self.mode=mode;self.max_divisors=max_divisors;self.graphs={};self.product_neg={};self.divcache={};self.inv=None;self.ancestor_index=None
    def known_factors(self,n):
        fs=self.pool.known.get(n)
        if fs is None:fs=self.pool.transport.get(n)
        if fs is not None and math.prod(fs)==n:return fs
    def ds(self,fs):
        fs=tuple(fs)
        if fs not in self.divcache:self.divcache[fs]=divisors(fs)
        return self.divcache[fs]
    def hits(self,n,t):
        old=self.hit_cache.get(n)
        if old is not None and old[0]>=t:
            self.stats['incidence_cache']+=1
            return ((f,c) for f,c in old[1] if eligible(n,t,f,c))
        if self.ancestor_index is not None:
            got=self.ancestor_index.hits(n,t,self.stats)
            if got is not None:
                self.hit_cache[n]=(t,got);return got
        fs=self.known_factors(n)
        if fs is not None and math.prod(e+1 for e in Counter(fs).values())<=self.max_divisors:
            self.stats['factored_incidence']+=1
            a=[]
            for f in self.ds(fs)[1:-1]:
                self.stats['divisor_probes']+=1
                c=self.atommap.get(f)
                if c is not None and eligible(n,t,f,c):a.append((f,c))
            self.used[n]=fs
            self.hit_cache[n]=(t,tuple(a));return a
        return super().hits(n,t)
    def lb(self,n,kind=0):
        if n<len(self.C):return (self.C,self.small_add,self.small_mul)[kind][n]
        return max(self.base(n,kind),self.neg.get((n,0),-1)+1,self.inv.lower(n) if kind==1 and self.inv else 0)
    def cap(self,n):return self.C[n] if n<len(self.C) else self.affine_price(n)
    def factored_product(self,n,t,fs,heavy=False):
        # If heavy=True, all factors must be optimal atoms with defect >3.
        # For heavy=False every flattened product of optimal additive factors
        # is covered, independent of defect. Edges use additive-root bounds.
        ds=self.ds(fs)
        if len(ds)>self.max_divisors:return None
        self.stats['graph_queries']+=1
        if len(ds)==2:return False
        if heavy and (t<9 or self.p3[t-9]<n**3):return self.heavy_pairs(n,t,ds)
        if math.prod((e+1)*(e+2)//2 for e in Counter(fs).values())>180000:return None
        W={};caps={};floor=self.floorlog
        for f in ds[1:-1]:
            l=self.lb(f,1);u=self.cap(f)
            if heavy:l=max(l,floor(f)+4)
            # Every additive atom in an optimum has cost <= constructive
            # upper bound on unrestricted C(f). Infeasible heavy factors
            # may therefore be removed completely.
            caps[f]=u
            W[f]=l if l<=u else INF
        # Restrict construction to feasible factor budgets. For an unrestricted
        # product optimum, replacing a nonoptimal factor only improves cost.
        key=tuple(fs)
        g=self.graphs.get(key)
        if g is None:g=IncrementalPivot(n,fs);self.graphs[key]=g
        blocked=set();positive={}
        while True:
            dist,path=g.solve(W.__getitem__);self.stats['graph_edge_checks']+=g.last_checks
            if dist>t:return False
            options=[f for f in set(path) if f not in blocked and f not in positive]
            if not options:
                # At most W[f] leaves per factor. If every label is a
                # constructive positive answer, this path is a formula.
                if all(f in positive for f in path):return True
                return None
            f=min(options,key=lambda f:(W[f]-3*math.log(f,3),f.bit_length(),f))
            self.stats['graph_refinements']+=1
            v=self.check(f,W[f],1)
            if v is False:
                W[f]=max(W[f]+1,self.lb(f,1));W[f]=W[f] if W[f]<=caps[f] else INF
            elif v is True:positive[f]=W[f]
            else:blocked.add(f)
    def heavy_pairs(self,n,t,ds):
        # For d<9, exactly two heavy atoms. Use the interval of possible
        # costs, and increase lower bounds only until the pair is infeasible.
        unknown=False
        for a in ds[1:-1]:
            b=n//a
            if a>b:break
            self.stats['heavy_pair_probes']+=1
            aa=[a,b];L=[max(self.floorlog(f)+4,self.lb(f,1)) for f in aa];U=[self.cap(f) for f in aa]
            if L[0]+L[1]>t or any(l>u for l,u in zip(L,U)):continue
            self.stats['heavy_pairs']+=1
            blocked=set();pos=set()
            while sum(L)<=t and all(l<=u for l,u in zip(L,U)):
                choices=[i for i in range(2) if i not in blocked and i not in pos]
                if not choices:
                    if len(pos)==2:return True
                    unknown=True;break
                i=min(choices,key=lambda i:(L[i]-3*math.log(aa[i],3),aa[i].bit_length()))
                self.stats['pair_refinements']+=1
                ok=self.check(aa[i],L[i],1)
                if ok is False:L[i]=max(L[i]+1,self.lb(aa[i],1))
                elif ok is True:pos.add(i)
                else:blocked.add(i)
        return None if unknown else False
    def check(self,n,t,kind=0):
        self.stats['calls']+=1
        if t<1:return False
        if t>self.K:raise ValueError('budget out of range')
        if n>self.M[t]:return False
        if n==1:return kind==0
        if n<len(self.C):return (self.C,self.small_add,self.small_mul)[kind][n]<=t
        if self.neg.get((n,kind),-1)>=t or self.neg.get((n,0),-1)>=t:self.stats['negative_cache']+=1;return False
        if self.pos.get((n,kind),self.K+1)<=t:self.stats['positive_cache']+=1;return True
        if kind==0:
            p=self.affine_price(n)
            if p<=t:return True
            if self.defect_le(n,t,3):return False
        if self.limit is not None and self.stats['expanded']>=self.limit:return None
        self.stats['expanded']+=1;unknown=False
        if kind!=2:
            splits=self.splits(n,t)
            if splits is None:unknown=True
            else:
                for a,budget in splits:
                    self.stats['sum_checks']+=1;ok=self.check(n-a,budget)
                    if ok is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                    if ok is None:unknown=True
        method='sum'
        if kind!=1:
            # Only the product branch needs complete factorization. Reuse
            # certified ancestors where available; no factoring on low defect.
            low=self.defect_le(n,t,6)
            fs=self.known_factors(n)
            direct=self.mode=='full' and fs is not None and not low and math.prod(e+1 for e in Counter(fs).values())<=self.max_divisors
            if direct:
                ok=self.factored_product(n,t,fs)
                method='full';self.used[n]=fs
                if ok is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                if ok is None:unknown=True
            else:
                # Need only test low-defect atoms; then any remaining product
                # is entirely heavy, irrespective of its total defect.
                self.stats['atom_queries']+=1;method='atom';atom_unknown=False
                for f,c in self.hits(n,t):
                    if c>t-2:continue
                    self.stats['atom_pairs']+=1;ok=self.check(n//f,t-c)
                    if ok is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                    if ok is None:atom_unknown=True
                unknown|=atom_unknown
                if not low:
                    if unknown or (self.limit is not None and self.stats['expanded']>=self.limit):return None
                    fs=fs or self.pool.factor(n)
                    if fs is None:return None
                    method='heavygraph';self.used[n]=fs
                    ok=self.factored_product(n,t,fs,heavy=True)
                    if ok is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                    if ok is None:unknown=True
        if unknown:return None
        self.neg[n,kind]=max(t,self.neg.get((n,kind),-1));self.proofs[n,kind]=self.neg[n,kind];self.methods[n,kind]=method
        return False

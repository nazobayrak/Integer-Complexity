"""Budget-capped inverse decision DAG. Unknown is never rejection."""
from pathlib import Path
import sys
from collections import Counter
from functools import cache
ROOT=Path(__file__).resolve().parents[1];sys.path[:0]=[str(ROOT/'dag5'),str(ROOT)]
from mixed import catalogue
from tables import maximum
from extension5 import small_dp
from native import NativeTree

class InverseDAG:
    def __init__(self,K,work,prices=None,atoms=None,tree=None,small=512):
        self.K=K;self.stats=Counter();self.M=[maximum(i) for i in range(K+1)];self.p3=[3**i for i in range(K+1)];self.C=small_dp(small)
        if prices is None:_,prices,atoms=catalogue(K,3,1)
        self.prices=prices;self.atoms=atoms;self.tree=tree if tree is not None else NativeTree(atoms,work)
        self.neg={};self.pos={};self.proofs={};self.limit=None;self.res=None;self.hit_cache={}
    @cache
    def affine_price(self,n):
        if n==1:return 1
        best=self.K+1;z=0
        while True:
            if n in self.prices:best=min(best,self.prices[n]+z)
            if n%3:break
            n//=3;z+=3
        return best
    def defect_le(self,n,t,d):return t<=d or self.p3[t-d]<=n**3
    def splits(self,n,t):
        w=0
        for i in range(1,t):
            if 2*self.M[t-i]<n:break
            if self.M[i]+self.M[t-i]>=n:w=max(w,self.M[i])
        w=min(w,n//2)
        if w>=len(self.C):return None
        return [(a,t-self.C[a]) for a in range(1,w+1) if t>self.C[a] and n-a<=self.M[t-self.C[a]]]
    def check(self,n,t,kind=0):
        # True: constructive; False: impossible; None: unresolved.
        self.stats['calls']+=1
        if t<1:return False
        if t>self.K:raise ValueError('budget out of range')
        if n>self.M[t]:return False
        if n==1:return kind==0
        if self.res is not None and self.res.lower(n,kind)>t:self.stats["residue_rejects"]+=1;return False
        if kind==0 and n<len(self.C):return self.C[n]<=t
        if self.neg.get((n,kind),-1)>=t or (kind and self.neg.get((n,0),-1)>=t):self.stats['negative_cache']+=1;return False
        if self.pos.get((n,kind),self.K+1)<=t:self.stats['positive_cache']+=1;return True
        if kind==0:
            if self.affine_price(n)<=t:return True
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
        if kind!=1:
            if not self.defect_le(n,t,6):unknown=True
            else:
                self.stats['atom_queries']+=1
                for f,c in self.hits(n,t):
                    if c>t-2:continue
                    self.stats['atom_pairs']+=1;ok=self.check(n//f,t-c)
                    if ok is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                    if ok is None:unknown=True
        if unknown:return None
        self.neg[n,kind]=max(t,self.neg.get((n,kind),-1));self.proofs[n,kind]=self.neg[n,kind]
        return False
    def hits(self,n,t):
        from widebase import eligible
        old=self.hit_cache.get(n)
        if old is not None and old[0]>=t:
            self.stats["incidence_cache"]+=1
            return ((f,c) for f,c in old[1] if eligible(n,t,f,c))
        a=tuple(self.tree.hits(n,self.stats,t));self.hit_cache[n]=(t,a);return a
    def lower(self,n,h,kind=0,base=0):
        for t in range(min(h-1,self.K),base-1,-1):
            if self.check(n,t,kind) is False:return t+1
        return base

"""Demand-directed high-defect extension with bounded live factorization.
All proposals must be certified by replay; timeouts are UNKNOWN.
"""
import sys, subprocess, math
from pathlib import Path
from itertools import product
from collections import Counter
from bisect import bisect_left
from functools import cache
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'dag6'))
from inverse6 import InverseDAG
from tables import maximum
from widebase import eligible

INF=10**9
class SplitPool:
    def __init__(self,timeout=.08,max_calls=300):
        self.timeout=timeout;self.max_calls=max_calls;self.calls=0;self.timeouts=0;self.known={};self.pool=set();self.reused=0
        from transport7 import Transport
        self.transport=Transport()
    def add(self,n,fs):
        assert math.prod(fs)==n and all(p>1 for p in fs)
        self.known[n]=tuple(sorted(fs));self.pool.update(fs)
        self.transport.add(fs)
    def factor(self,n):
        if n in self.known:return self.known[n]
        known=self.transport.get(n)
        if known is not None:self.reused+=1;self.known[n]=known;return known
        r=n;fs=[]
        for p in sorted(self.pool):
            while r%p==0:r//=p;fs.append(p)
            if r==1:break
        if r==1:self.reused+=1;self.add(n,fs);return self.known[n]
        if self.calls>=self.max_calls:return None
        self.calls+=1
        try:
            raw=subprocess.check_output(['factor',str(r)],text=True,timeout=self.timeout).split()
        except (subprocess.TimeoutExpired,subprocess.CalledProcessError):self.timeouts+=1;return None
        if not raw or raw[0]!=f'{r}:':return None
        tail=list(map(int,raw[1:]))
        if math.prod(tail)!=r or not all(p>1 for p in tail):return None
        self.add(n,fs+tail);return self.known[n]
    def seed_divisors(self,fs):
        # Seed only the factored ancestor. Descendant divisor rows are
        # reconstructed lazily via smooth-core transport, not materialized.
        self.add(math.prod(fs),fs)

def divisors(fs):
    return sorted(math.prod(x) for x in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())))

class HeavyDAG(InverseDAG):
    def __init__(self,*args,pool=None,heavy=True,**kw):
        super().__init__(*args,**kw);self.pool=pool or SplitPool();self.anchor=None;self.heavy=heavy;self.methods={};self.used={};self.small_add=[INF]+[INF]+[min(self.C[a]+self.C[n-a] for a in range(1,n//2+1)) for n in range(2,len(self.C))];self.small_mul=[INF]+[INF]+[min([INF]+[self.C[a]+self.C[n//a] for a in range(2,math.isqrt(n)+1) if n%a==0]) for n in range(2,len(self.C))]
    @cache
    def growth(self,n):return bisect_left(self.M,n)
    @cache
    def floorlog(self,n):
        # floor(lambda(n)); using exact cube comparison, no floating rounding.
        return bisect_left(self.p3,n**3+1)-1
    def base(self,n,kind=0):
        if n<len(self.C):return self.C[n]
        g=self.floorlog(n);return max(self.anchor.lower(n) if self.anchor else 0,self.growth(n),min(g+4,self.affine_price(n)),self.neg.get((n,0),-1)+1,self.neg.get((n,kind),-1)+1)
    def check(self,n,t,kind=0):
        self.stats['calls']+=1
        if t<1:return False
        if t>self.K:raise ValueError('budget out of range')
        if n>self.M[t]:return False
        if n==1:return kind==0
        if n<len(self.C):return (self.C,self.small_add,self.small_mul)[kind][n]<=t
        if self.neg.get((n,kind),-1)>=t or (kind and self.neg.get((n,0),-1)>=t):self.stats['negative_cache']+=1;return False
        if self.pos.get((n,kind),self.K+1)<=t:self.stats['positive_cache']+=1;return True
        if kind==0:
            if self.affine_price(n)<=t:return True
            if self.defect_le(n,t,3):return False
        if self.anchor and self.anchor.lower(n)>t:self.stats['anchor_rejects']+=1;return False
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
            # At d<=6 the old coverage suffices. At d<9, all remaining
            # optimal products after the atom test have exactly two heavy atoms.
            low=self.defect_le(n,t,6)
            high=self.heavy and (t<9 or self.p3[t-9]<n**3)
            if not (low or high):unknown=True
            else:
                method='atom';self.stats['atom_queries']+=1
                for f,c in self.hits(n,t):
                    if c>t-2:continue
                    self.stats['atom_pairs']+=1;ok=self.check(n//f,t-c)
                    if ok is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                    if ok is None:unknown=True
                if not low:
                    if unknown or (self.limit is not None and self.stats['expanded']>=self.limit):return None
                    self.stats['heavy_queries']+=1;fs=self.pool.factor(n)
                    if fs is None:return None
                    method='heavy';self.used[n]=fs
                    for a in divisors(fs):
                        if a<2:continue
                        b=n//a
                        if a>b:break
                        # The atom costs strictly exceed lambda+3.
                        u=max(self.floorlog(a)+4,self.base(a,1));v=max(self.floorlog(b)+4,self.base(b,1))
                        # Optimality cap: actual constructions with lower cost
                        # eliminate a proposed high-defect optimal atom.
                        Ua=self.C[a] if a<len(self.C) else self.affine_price(a)
                        Ub=self.C[b] if b<len(self.C) else self.affine_price(b)
                        if u>Ua or v>Ub:self.stats['optimality_prunes']+=1;continue
                        if u+v>t:continue
                        self.stats['heavy_pairs']+=1
                        # Enumerate every feasible integer budget allocation.
                        # TRUE here is an actual product of additive expressions,
                        # not an assertion that both are optimal heavy atoms.
                        for j in range(u,min(Ua,t-v)+1):
                            x=self.check(a,j,1)
                            if x is False:continue
                            y=self.check(b,min(Ub,t-j),1)
                            if y is False:continue
                            if x is True and y is True:self.pos[n,kind]=min(t,self.pos.get((n,kind),t));return True
                            unknown=True
        if unknown:return None
        self.neg[n,kind]=max(t,self.neg.get((n,kind),-1));self.proofs[n,kind]=self.neg[n,kind];self.methods[n,kind]=method
        return False

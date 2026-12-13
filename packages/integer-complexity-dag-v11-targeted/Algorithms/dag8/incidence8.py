"""Ancestor-saturated atom incidence: one GCD query per known smooth core.
No primality needed for this coverage: exact integer divisibility suffices.
"""
from collections import Counter
from ctypes import c_uint64
from functools import cache
from transport7 import strip
from widebase import eligible

class AncestorIncidence:
    def __init__(self,tree,pool,K):
        self.tree=tree;self.pool=pool;self.K=K;self.lists={};self.core_to_ancestor={}
        # K leaves imply value <=3^(K/3) < 2^K, so exponents of 2 and 3
        # in any catalogue atom are <=K. The extra 2 ensures f<=N/2.
        self.saturation=(2**(K+1))*(3**K)
    def ancestor(self,n,stats):
        core,_,_=strip(n)
        if core in self.core_to_ancestor:return self.core_to_ancestor[core]
        for a in self.pool.transport.ancestors:
            stats['ancestor_tests']+=1
            if a%core==0:
                self.core_to_ancestor[core]=a;return a
        return None
    def hits(self,n,t,stats):
        a=self.ancestor(n,stats)
        if a is None:return None
        if a not in self.lists:
            s=self.tree;cnt=(c_uint64*3)();N=a*self.saturation
            size=s.lib.query(s.ptr,str(N).encode(),len(s.atoms),s.out,cnt)
            if not 0<=size<=len(s.atoms):raise RuntimeError('native query')
            self.lists[a]=tuple(s.atoms[s.out[i]] for i in range(size))
            stats['saturated_queries']+=1
            stats['saturated_atoms']+=size
            for k,v in zip(('defect_block_prunes','gcd_tests','atom_mods'),cnt):stats[k]+=v
        stats['saturated_incidence']+=1;out=[]
        for f,c in self.lists[a]:
            stats['saturated_probes']+=1
            if f<=n//2 and n%f==0 and eligible(n,t,f,c):out.append((f,c))
        return tuple(out)

class SeededIncidence(AncestorIncidence):
    """One shared scan, retain only atoms whose stripped core divides a seed.
    Seed factor lists are proposals; independent replay checks complete atom
    coverage using its linear scan, and proves any heavy factorizations.
    """
    def __init__(self,tree,pool,K):
        super().__init__(tree,pool,K)
        from heavy7 import divisors
        import math
        # For each factorized seed, record which core divisor can occur.
        # The small index is built from one scan of the original catalogue.
        d2a={}
        for a,fs in pool.transport.ancestors.items():
            if math.prod(e+1 for e in Counter(fs).values())>65536:continue
            self.lists[a]=[]
            for d in divisors(fs):d2a.setdefault(d,[]).append(a)
        for f,c in tree.atoms:
            core,_,_=strip(f)
            for a in d2a.get(core,()):self.lists[a].append((f,c))
        self.seed_cores=len(d2a);self.seed_atoms=sum(map(len,self.lists.values()))
        self.lists={a:tuple(row) for a,row in self.lists.items()}

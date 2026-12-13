"""Supplemental exact-search variant: reverse width, cached raw incidence, cheap exact powers."""
from bisect import bisect_left,bisect_right
from functools import cache
from cone import Tables
from atoms import eligible,cover
from nativeatoms import NativeAtoms,DefectAtoms
from search_hook import Search
import os,math
class FastTables(Tables):
    @cache
    def width(self,n,t):
        if t<2:return 0
        # i<=t-1, with M(t-i)>=ceil(n/2); search largest eligible i first.
        j=bisect_left(self.M,(n+1)//2)
        for i in range(min(t-1,t-j),0,-1):
            if self.M[i]+self.M[t-i]>=n:return min(self.M[i],n//2)
        return 0
class AdaptiveAtoms:
    def __init__(self):
        self.a=[tuple(map(int,l.split())) for l in open('atoms.dat')];self.vals=[f for f,c in self.a];self.native=None;self.direct_queries=0
    @cache
    def hits(self,n,t,heavy=False):
        if not cover(n,t) and not heavy:raise ValueError('outside atom coverage')
        end=bisect_right(self.vals,n//2)
        if end<=2048 or self.direct_queries<8:
            self.direct_queries+=1
            return tuple((f,c) for f,c in self.a[:end] if c<=t-2 and n%f==0 and eligible(n,t,f,c))
        if self.native is None:
            self.native=DefectAtoms(self.a) if os.getenv('IC_SEARCH_BACKEND')=='defect' else NativeAtoms(self.a)
        if isinstance(self.native,DefectAtoms):return self.native.hits(n,t,heavy)
        return tuple((f,c) for f,c in self.native.raw(n,280) if c<=t-2 and eligible(n,t,f,c))
    def close(self):
        if self.native:self.native.close()
class FastSearch(Search):
    def factor(self,n,long=False):
        if n in self.fs:return super().factor(n,long)
        if n>1 and n&(n-1)==0:
            self.fs[n]=[2]*(n.bit_length()-1);self.prime_pool.add(2);self.stats['dyadic_factor']+=1;return self.fs[n]
        return super().factor(n,long)
    def prove(self,n,h):
        # Install adapter only when existing engine asks for atoms.
        if self.atom is None and self.low(n)<h and n>=len(self.T.C):self.atom=LazyAdaptive()
        return super().prove(n,h)
class LazyAdaptive:
    def __init__(self):self.inner=None
    def hits(self,*args):
        if self.inner is None:self.inner=AdaptiveAtoms()
        return self.inner.hits(*args)
    def close(self):
        if self.inner:self.inner.close()

class CoverFirstSearch(FastSearch):
    def factor_goal(self,n,h):
        if cover(n,h-1) and n not in self.fs and n&(n-1):
            self.stats['factor_skipped']+=1
            return None
        return super().factor_goal(n,h)

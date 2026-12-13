"""Exact splitting identities and reuse of factorizations; primality checked by replay."""
import subprocess
from math import prod,gcd
from functools import cache
class FactorPool:
    def __init__(self,stats,algebraic=True):
        self.stats=stats;self.pool=set((2,3,5,7,11,13,17,19,23,29,31));self.algebraic=algebraic
    @cache
    def factor(self,n):
        self.stats['factor_calls']+=1
        f=self.split(n);assert prod(f)==n and all(p>=2 for p in f)
        self.pool.update(f);return tuple(sorted(f))
    def split(self,n):
        if n==1:return []
        r=n;f=[]
        for p in sorted(self.pool):
            if p>r:break
            while r%p==0:f.append(p);r//=p;self.stats['pool_factor_hits']+=1
            if r==1:break
        if r==1:return f
        if self.algebraic and (n+1)&n==0:
            k=n.bit_length();d=next((i for i in range(2,k) if k%i==0),0)
            if d:
                a=gcd(r,(1<<(k//d))-1)
                if 1<a<r:
                    self.stats['algebraic_splits']+=1
                    return f+self.split(a)+self.split(r//a)
        self.stats['factor_processes']+=1
        s=subprocess.check_output(['factor',str(r)],text=True,timeout=12).split()
        assert s[0]==str(r)+':'
        z=list(map(int,s[1:]));assert prod(z)==r and all(p>=2 for p in z)
        self.pool.update(z);return f+z

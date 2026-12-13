"""Low-defect product cover using exact GCD block rejection."""
from pathlib import Path
from math import gcd,prod
from functools import cache
from bisect import bisect_right
from cone import K

def eligible(n,t,f,c):
    # 2(c-3log_3(f))<=t-3log_3(n).
    e=2*c-t
    return n**3*3**e<=f**6 if e>=0 else n**3<=f**6*3**(-e)

def cover(n,t):return t<=6 or 3**(t-6)<=n**3
class Atoms:
    def __init__(self):
        self.a=[tuple(map(int,l.split())) for l in open('atoms.dat')]
        self.blocks=[]
        for i in range(0,len(self.a),128):
            b=self.a[i:i+128];self.blocks.append((b[0][0],prod(f for f,c in b),b))
    @cache
    def hits(self,n,t,heavy=False):
        if not cover(n,t) and not heavy:raise ValueError('outside atom coverage')
        out=[]
        for minimum,p,b in self.blocks:
            if minimum>n//2:break
            g=gcd(n,p)
            if g<minimum:continue
            for f,c in b:
                if f>n//2:break
                if c<=t-2 and g%f==0 and eligible(n,t,f,c):out.append((f,c))
        return tuple(out)
    def reference(self,n,t):
        if not cover(n,t):raise ValueError('outside atom coverage')
        out=[]
        for f,c in self.a:
            if f>n//2:break
            if c<=t-2 and n%f==0 and eligible(n,t,f,c):out.append((f,c))
        return tuple(out)

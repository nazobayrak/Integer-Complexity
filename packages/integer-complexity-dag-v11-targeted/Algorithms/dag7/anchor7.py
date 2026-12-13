"""Optional certified-anchor transport. Depends on C(2^j)=2j for j<=134.
The returned lower bound is conditional on that explicit premise.
"""
from functools import cache

class Anchors:
    def __init__(self,oracle,top=134):self.s=oracle;self.top=top;self.proofs={}
    @cache
    def upper(self,n):
        if n==0:return 0
        if n<len(self.s.C):return self.s.C[n]
        # Actual Horner constructions, omitting zero digits.
        def horner(b):
            d=[];m=n
            while m:d.append(m%b);m//=b
            return self.s.C[d[-1]]+sum(b+self.s.C[a] for a in d[:-1])
        return min(horner(2),horner(3),self.s.affine_price(n)) if self.s.affine_price(n)<=self.s.K else min(horner(2),horner(3))
    @cache
    def lower(self,n):
        if n.bit_length()<24:return 0
        best=0;proof=None
        for j in range((n-1).bit_length(),self.top+1):
            q,r=divmod(1<<j,n)
            if r>=len(self.s.C):continue
            h=2*j-(0 if q==1 else self.upper(q))-self.s.C[r]
            if h>best:best=h;proof=(j,q,r)
        if proof:self.proofs[n]=(best,*proof)
        return best

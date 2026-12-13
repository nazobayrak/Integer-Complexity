"""Experimental prime-pivot root solver. No claims accepted without replay."""
from fastsearch import CoverFirstSearch,LazyAdaptive
from cone import K,divisors
from atoms import cover
from collections import Counter
from bisect import bisect_right
from pivotlogic import pivot,upper
import math,time
class PivotSearch(CoverFirstSearch):
    def alow(self,n):return max(self.low(n),self.T.low(n,1),self.addrows.get(n,0))
    def prove_add(self,n,h):
        if self.alow(n)>=h:return True
        if n<=1 or h>K or time.monotonic()>=self.deadline or self.stats['expanded']>=self.limit:return False
        self.stats['expanded']+=1;self.stats['add_expanded']+=1
        ss=self.T.sums(n,h,self.low)
        if ss is None:return False
        for a,b,_ in sorted(ss,key=lambda x:(x[2],x[0])):
            if not self.prove(b,h-self.T.C[a]):return False
        self.addrows[n]=max(h,self.addrows.get(n,0));return True
    def prove(self,n,h):
        self.stats['calls']+=1
        if self.low(n)>=h:return True
        if n<len(self.T.C):return False
        if self.fails.get(n,K+2)<=h:return False
        if time.monotonic()>=self.deadline or self.stats['expanded']>=self.limit:return False
        self.stats['expanded']+=1
        # Additive branch is cheap to enumerate and does not require factoring.
        sums=self.T.sums(n,h,self.low)
        if sums is None:return False
        # Factor before recursing so a missing complete product cover cannot waste additive work.
        fs=self.factor_goal(n,h)
        large=fs is not None and math.prod(e+1 for e in Counter(fs).values())>4096
        heavy=large and not cover(n,h-1) and (h-1<=9 or 3**(h-1-9)<=n**3)
        if large:self.stats['divisor_cap']+=1
        if fs is None or (large and cover(n,h-1)) or heavy:
            if not cover(n,h-1) and not heavy:self.fails[n]=min(self.fails.get(n,K+2),h);return False
            if self.atom is None:self.atom=LazyAdaptive()
            self.stats['atom_queries']+=1
            for f,c in self.atom.hits(n,h-1,heavy):
                self.stats['atom_checks']+=1
                if not self.prove(n//f,h-c):self.fails[n]=min(self.fails.get(n,K+2),h);return False
            method='atom'
            if heavy:
                ds=divisors(fs)
                if len(ds)>250000:return False
                for a in ds[1:]:
                    if a*a>n:break
                    b=n//a
                    self.stats['heavy_checks']+=1
                    def weight(x):
                        floor=bisect_right(self.T.p3,x**3)-1+4
                        if x<len(self.T.C) and self.T.C[x]<floor:return K+1
                        return max(floor,self.T.low(x,1),self.low(x))
                    la,lb=weight(a),weight(b)
                    if la+lb>=h:continue
                    # A heavy atom in an optimal flattened product has an additive root.
                    # Strengthen its additive-root bound using already known unrestricted child bounds.
                    def addbound(x,base,goal):
                        while base<goal:
                            ss=self.T.sums(x,base+1,self.low)
                            if ss is None or ss:break
                            base+=1
                        if base>max(self.T.low(x,1),self.low(x),bisect_right(self.T.p3,x**3)-1+4):
                            self.addrows[x]=max(self.addrows.get(x,0),base)
                        return base
                    la=addbound(a,la,h-lb);lb=addbound(b,lb,h-la)
                    if la+lb<h:
                        self.stats['heavy_unresolved']+=1;print('open heavy',n,h,a,b,la,lb,flush=True);return False
                method='heavy'
        else:
            ds=divisors(fs)
            if len(ds)>250000:return False
            p=pivot(fs)
            candidates=[(f,n//f) for f in ds[1:-1] if f%p==0]
            candidates.sort(key=lambda ab:(self.alow(ab[0])+self.low(ab[1]),ab[1]))
            for f,b in candidates:
                self.stats['pivot_checks']+=1
                la,lb=self.alow(f),self.low(b);u=upper(f,self.T.C)
                if la>u or la+lb>=h:continue
                # Try to exclude the optimal atom, or meet the quotient budget.
                gap=h-la-lb;ok=False
                for i in sorted(range(gap+1),key=lambda i:(min(i,gap-i),-i)):
                    target=la+i
                    # Requiring more than u+1 is unnecessary: that atom is impossible.
                    if self.prove_add(f,min(target,u+1)):
                        if self.alow(f)>u or self.prove(b,h-self.alow(f)):
                            ok=True;break
                    if self.alow(f)>u or self.alow(f)+self.low(b)>=h:
                        ok=True;break
                if not ok:
                    self.fails[n]=min(self.fails.get(n,K+2),h);self.stats['pivot_unresolved']+=1;return False
            method='pivot'
        for a,b,_ in sorted(sums,key=lambda x:(x[2],x[0])):
            self.stats['sum_checks']+=1
            if not self.prove(b,h-self.T.C[a]):self.fails[n]=min(self.fails.get(n,K+2),h);self.stats['sum_unresolved']+=1;print('open sum',n,h,a,b,self.T.C[a],self.low(b),flush=True);return False
        self.rows[n]=max(h,self.rows.get(n,0));self.methods[n]=method;self.stats['proved_rows']+=1;return True

"""R3 heavy-pair recursive additive proof search, still replayed by R2 verifier."""
import math,time
from collections import Counter
from bisect import bisect_right
from cone import K,divisors
from atoms import cover,Atoms,eligible
from r3 import R3Cover,LazyPrefix

def quotient_hits(n,t,parent_hits):
    """Restrict a complete parent scan after paying for a light factor.

    For N=f*n and T=c+t, f**3 <= 3**c implies
    3**t/n**3 <= 3**T/N**3. The child eligibility threshold only
    tightens. Divisibility, cost and size also imply their parent tests.
    """
    return tuple((d,k) for d,k in parent_hits
                 if d<=n//2 and k<=t-2 and n%d==0 and eligible(n,t,d,k))


class R3Heavy(R3Cover):
    def heavy_floor(self,x):
        # Strict defect > 3, including the exact power-of-three boundary.
        return bisect_right(self.T.p3,x**3)+3

    def heavy_excluded(self,a,b,h):
        # Only two heavy additive atoms can survive the light-atom scan.
        # Their joint cost must lie below h. Test the cheapest bounds first.
        C=self.T.C
        la=self.heavy_floor(a)
        if a<len(C):
            if C[a]<la:return True
            la=C[a]
        lb=self.heavy_floor(b)
        if b<len(C):
            if C[b]<lb:return True
            lb=C[b]
        if la+lb>=h:return True
        # Any surviving additive root must reach its value in every
        # residue envelope at the largest budget left by the other atom.
        for m,R in self.T.res.items():
            if R[1][a%m][h-1-lb]<a or R[1][b%m][h-1-la]<b:
                return True
        return False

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
    def prove(self,n,h,*,parent_hits=None):
        if n>self.root:
            if self.atom:self.atom.close()
            self.root=n;self.atom=LazyPrefix(n)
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
            if self.atom is None:self.atom=Atoms()
            if parent_hits is None:
                self.stats['atom_queries']+=1
                hits=self.atom.hits(n,h-1,heavy)
            else:
                self.stats['inherited_queries']+=1
                hits=quotient_hits(n,h-1,parent_hits)
            for f,c in hits:
                self.stats['atom_checks']+=1
                if not self.prove(n//f,h-c,parent_hits=hits):
                    self.fails[n]=min(self.fails.get(n,K+2),h)
                    return False
            method='atom'
            if heavy:
                ds=divisors(fs)
                if len(ds)>250000:return False
                for a in ds[1:]:
                    if a*a>n:break
                    b=n//a
                    self.stats['heavy_checks']+=1
                    if self.heavy_excluded(a,b,h):
                        self.stats['heavy_screened']+=1
                        continue
                    la=max(self.heavy_floor(a),self.alow(a))
                    lb=max(self.heavy_floor(b),self.alow(b))
                    if la+lb>=h:continue
                    # A heavy atom in an optimal flattened product has an additive root.
                    # Strengthen its additive-root bound using already known unrestricted child bounds.
                    def addbound(x,base,goal):
                        while base<goal:
                            ss=self.T.sums(x,base+1,self.low)
                            if ss is None or ss:break
                            base+=1
                        if base>max(self.alow(x),bisect_right(self.T.p3,x**3)-1+4):
                            self.addrows[x]=max(self.addrows.get(x,0),base)
                        return base
                    la=addbound(a,la,h-lb);lb=addbound(b,lb,h-la)
                    if la+lb<h:
                        # The heavy floor is conditional; only prove_add writes an unconditional additive row.
                        gap=h-la-lb;ok=False
                        for i in sorted(range(gap+1),key=lambda i:(min(i,gap-i),i)):
                            if (i==0 or self.prove_add(a,la+i)) and (gap==i or self.prove_add(b,lb+gap-i)):
                                ok=True;break
                            if max(la,self.alow(a))+max(lb,self.alow(b))>=h:ok=True;break
                        if not ok:
                            self.stats['heavy_unresolved']+=1;print('open heavy',n,h,a,b,la,lb,flush=True);return False
                        self.stats['heavy_recursive_closed']+=1
                method='heavy'
        else:
            ds=divisors(fs)
            if len(ds)>250000:return False
            pairs=[(a,n//a) for a in ds[1:] if a*a<=n and self.low(a)+self.low(n//a)<h]
            pairs.sort(key=lambda ab:(self.low(ab[0])+self.low(ab[1]),ab[1]))
            for a,b in pairs:
                self.stats['product_checks']+=1
                if self.low(a)+self.low(b)>=h:continue
                la,lb=self.low(a),self.low(b);gap=h-la-lb
                opts=sorted(range(gap+1),key=lambda i:(min(i,gap-i),-i if a<=b else i))
                ok=False
                for i in opts:
                    if self.prove(a,la+i) and self.prove(b,h-la-i):ok=True;break
                    if self.low(a)+self.low(b)>=h:ok=True;break
                if not ok:self.fails[n]=min(self.fails.get(n,K+2),h);self.stats['product_unresolved']+=1;print('open product',n,h,a,b,self.low(a),self.low(b),flush=True);return False
            method='factor'
        for a,b,_ in sorted(sums,key=lambda x:(x[2],x[0])):
            self.stats['sum_checks']+=1
            if not self.prove(b,h-self.T.C[a]):self.fails[n]=min(self.fails.get(n,K+2),h);self.stats['sum_unresolved']+=1;print('open sum',n,h,a,b,self.T.C[a],self.low(b),flush=True);return False
        self.rows[n]=max(h,self.rows.get(n,0));self.methods[n]=method;self.stats['proved_rows']+=1;return True

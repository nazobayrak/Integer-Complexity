"""Ternary digit budgets for paired terms in a read-once formula."""
from math import isqrt
from functools import lru_cache

def small_table(T):
    dp=[0,1]
    for n in range(2,T+1):
        c=min(dp[j]+dp[n-j] for j in range(1,n//2+1))
        for j in range(2,isqrt(n)+1):
            if n%j==0:c=min(c,dp[j]+dp[n//j])
        dp.append(c)
    return dp

def ds(x):
    s=0
    while x:
        x,r=divmod(x,3)
        s+=r
    return s

def terminal_cost(n,c):
    # floor(100 * defect). Use an exact comparison of powers.
    target=3**(100*c)
    base=n**300
    lo,hi=0,100*c+1
    assert base<=target
    while hi-lo>1:
        mid=(lo+hi)//2
        if base*3**mid<=target:lo=mid
        else:hi=mid
    return lo

LIMIT=410

def build(dp):
    atoms={}
    for x,c in enumerate(dp):
        if x<=1: continue
        z=terminal_cost(x,c)
        while x%3==0:x//=3
        if x>1:atoms[x]=min(atoms.get(x,z),z)
    items=sorted((z,x) for x,z in atoms.items())
    options={1:0}
    for z,x in items:
        assert z>0
        if z>LIMIT:break
        if options.get(x,LIMIT+1)<=z:continue
        # Multiply by arbitrarily many copies of this atom.
        for y,h in tuple(options.items()):
            if h+z>LIMIT:continue
            p=y*x;g=h+z
            while g<=LIMIT:
                if g<options.get(p,LIMIT+1):options[p]=g
                p*=x;g+=z
    return options

@lru_cache(None)
def analytic(z):
    # eta log2(core) <= z/100.  s3(m) <= 2 * number of ternary digits.
    h=1
    while 9**(100*h)<=8**(100*h)*3**z:h+=1
    r=1
    while 3**r<2**h:r+=1
    return 2*r

class Height:
    def __init__(self):
        self.dp=small_table(512)
        self.cost=build(self.dp)
        self.by=sorted((z,x,ds(x)) for x,z in self.cost.items())
    @lru_cache(None)
    def cap(self,z):
        if z>LIMIT:return analytic(z)
        return max(d for g,x,d in self.by if g<=z)
    @lru_cache(None)
    def pair(self,z,m):
        # The common part is paid once.
        w=z-self.cost[m]
        best=[0]*(w+1)
        for g,x,d in self.by:
            if g>w:break
            best[g]=max(best[g],ds(x*m))
        for i in range(1,w+1):best[i]=max(best[i],best[i-1])
        return max(best[i]+best[w-i] for i in range(w+1))
    def allowed(self,n,z):
        d=ds(n)
        # q counts sums in this residual alone.
        for q in range(0,z//99+1):
            w=z-99*q
            if d>(1<<q)*self.cap(w):continue
            if w>LIMIT or q==0:return True
            for g,m,_ in self.by:
                if g>w:break
                if n%m==0 and d<=(1<<(q-1))*self.pair(w,m):return True
        return False
    def bounds(self,a):
        # For x <= 27 the exact root charge differs from C(x) by < .001.
        D=0
        left=9**(1000*a); right=8**(1000*a)*3**999
        while left>right:D+=1;right*=59049
        assert 3**(10*D+999)*8**(1000*a)>=9**(1000*a)
        assert (2**a)**3000 < 3*(2**a-27)**3000
        assert D<=801 and 2**300<3**199
        rows={}
        for x in range(1,28):
            z=D-100*self.dp[x]
            if z<0:continue
            B=max((1<<q)*self.cap(z-99*q) for q in range(z//99+1))
            end=max(3,(B-ds(2**a-1)+ds(x-1))//2)
            rows[x]=[b for b in range(1,end+1) if self.allowed((2**a)*3**b-x,z)]
        return D,rows
if __name__=='__main__':
 h=Height();print(len(h.cost))
 for a in range(78,84):
    D,rows=h.bounds(a)
    print(a,D,{x:(len(v),max(v,default=0)) for x,v in rows.items()})

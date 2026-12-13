"""Supplementary defect test for the mixed rows 75 through 150.
This cross-check needs gmpy2. The assumptions on the rectangle are checked
against explicit constants in the text and do not come from the first run.
"""
import time
from math import prod
from functools import cache
from gmpy2 import iroot,mpz

start=time.monotonic()
def note(*a):
    print(*a,'seconds',round(time.monotonic()-start,1),flush=True)
def need(cond,obj):
    if not cond: raise ValueError(obj)

K,H=150,141
L=2*K+3*H
def minvalue(m,p,r):
    z=mpz(3)**max(m*r-p,0)
    y,exact=iroot(z,3*r)
    return int(y) + (not exact)
def cuts(p,r):
    return [minvalue(i,p,r) for i in range(L+1)]
cut=cuts(99,50)
high=cuts(99,25)
factor=cuts(271,100)
full=cuts(271,50)
maximum=[int(iroot(mpz(3)**t,3)[0]) for t in range(L+1)]
# Integer comparisons in the coefficient and carry argument.
for q,h in enumerate([51,42,33,23,14,5],1):
    need(9**(100*h)>8**(100*h)*3**(641-99*q), 'coefficient bound')
    need(2**(h*2**(q-1))<3**(H+1), 'height bound')
    need((1+2**(q-1))*2**h<2**75, 'high term')
# Charge for a potential first exception to the defect floor.
def saving(a):
    e=1
    while 9**(100*a)>8**(100*a)*3**(641+100*e):
        e+=1
    return e
need(saving(125)==7 and saving(150)==10, 'endpoint savings')
# Full small table without maximum pruning.
dp=[0,1]
for n in range(2,513):
    cost=min(dp[i]+dp[n-i] for i in range(1,n))
    for d in range(2,n):
        if n%d==0: cost=min(cost,dp[d]+dp[n//d])
    dp.append(cost)

def layers():
    whole=[[],[1]]
    sums=[[],[1]]
    for m in range(2,L+1):
        t=cut[m]
        bag=set()
        for i in range(1,min(m,4)):
            for b in whole[m-i]:
                if b+i<t: break
                bag.add(b+i)
        sums.append(sorted(bag,reverse=True))
        # Every product splits off an additive-root factor.
        for i in range(2,m-1):
            ys=whole[m-i]
            if not ys: continue
            for x in sums[i]:
                if x*ys[0]<t: break
                for y in ys:
                    if x*y<t: break
                    bag.add(x*y)
        whole.append(sorted(bag,reverse=True))
    return whole,sums

whole,sums=layers()
small=sorted(set((n,m) for m in range(2,L+1) for n in sums[m]))
indices=[set(xs) for xs in whole]
note('Explicit layer entries',sum(map(len,whole)),'small atoms',len(small))

def additional():
    # For larger irreducible factors, a sum f=u+v of defect <=2.71
    # with f>512 has u<=2 and defect(v)<1.98.
    for n in range(2,513):
        if factor[dp[n]]<=n<cut[dp[n]]: yield (n,dp[n])
    for m in range(2,L+1):
        for u in [1,2]:
            for v in whole[m-u]:
                f=u+v
                if f<=512 or f<factor[m]: break
                if f<cut[m]: yield (f,m)

# Partial pass obtains a superset of high queries. Second pass checks coverage.
active=set()
def search(extra):
    # Select a superset of atoms of defect <= half the query defect.
    levels=[(i,cuts(i,10)) for i in range(10,20)]
    groups=[[(f,c) for f,c in small if f>=thresholds[c]]
            for _,thresholds in levels]+[small]
    gates=[cuts(i,5) for i in range(10,20)]
    @cache
    def reject(n,t):
        if t<1: return True
        if n>maximum[t]: return True
        if n<=512: return dp[n]>t
        if n>=cut[t]:
            return all(n not in indices[i] for i in range(t,max(-1,t-3),-1))
        need(n>=full[t],('large defect',n,t))
        if n<high[t]:
            if extra is None: active.add(n)
            else:
                need(n in active,'unseen value')
                for f,c in extra:
                    if f>=n: break
                    if n%f==0 and not reject(n//f,t-c): return False
        # A>=13 would cost at least eight leaves, exceeding 5.94+kappa.
        for x in range(1,13):
            if not reject(n-x,t-dp[x]): return False
        group=0
        while group<len(gates) and n<gates[group][t]:
            group+=1
        for f,c in groups[group]:
            if f>=n: break
            if n%f==0 and not reject(n//f,t-c): return False
        return True
    for a in range(75,K+1):
        e=saving(a)
        for b in range(H+1):
            n=(1<<a)*3**b
            # At the first root, A costs at most eight and A<=18.
            for x in range(1,19):
                need(reject(n-x,2*a+3*b-e-dp[x]),(a,b,x))
    note('Root requests',76*142*18,'different targets',reject.cache_info().currsize)
    reject.cache_clear()

def screen(P,block):
    tree=[[mpz(f) for f,c in block]]
    while len(tree[-1])>1:
        a=tree[-1]
        tree.append([prod(a[j:j+4]) for j in range(0,len(a),4)])
    mods=[P%tree[-1][0]]
    for layer in tree[-2::-1]:
        mods=[mods[i//4]%x for i,x in enumerate(layer)]
    return [fc for fc,r in zip(block,mods) if not r]

search(None)
note('High values',len(active))
P=prod(mpz(n) for n in active)
block=[]
kept=[]
count=0
for pair in additional():
    count+=1
    block.append(pair)
    if len(block)>=16384:
        kept.extend(screen(P,block))
        block=[]
if block: kept.extend(screen(P,block))
note('Additional factors',count,'screened to',len(kept))
search(sorted(kept))
note('VERIFIED defect floor above 6.41 for any saving, through',K,H)

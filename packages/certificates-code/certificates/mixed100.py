"""Supplementary defect test for the mixed rows 75 through 100.
This cross-check needs gmpy2. The assumptions on the rectangle are checked
against explicit constants in the text and do not come from the first run.
"""
import time,sys
from pathlib import Path
import hashlib
from math import prod
from functools import cache
from gmpy2 import iroot,mpz

start=time.monotonic()
def note(*a):
    print(*a,'seconds',round(time.monotonic()-start,1),flush=True)
def need(cond,obj):
    if not cond: raise ValueError(obj)

K,H=100,262
L=2*K+3*H
def minvalue(m,p,r):
    z=mpz(3)**max(m*r-p,0)
    y,exact=iroot(z,3*r)
    return int(y) + (not exact)
def cuts(p,r):
    return [minvalue(i,p,r) for i in range(L+1)]
cut=cuts(99,50)
high=cuts(99,25)
factor=cuts(297,100)
full=cuts(297,50)
ceiling=cuts(627,100)
wide=cuts(330,100)
free=cuts(231,100)
maximum=[int(iroot(mpz(3)**t,3)[0]) for t in range(L+1)]
# Integer comparisons in the coefficient and carry argument.
for q,h in enumerate([59,50,41,31,22,13,4],1):
    need(9**(100*h)>8**(100*h)*3**(726-99*q), 'coefficient bound')
    need(2**(h*2**(q-1))<3**(H+1), 'height bound')
    need((1+2**(q-1))*2**h<2**75, 'high term')
# Charge for a potential first exception to the defect floor.
def saving(a):
    e=1
    while 9**(100*a)>8**(100*a)*3**(726+100*e):
        e+=1
    return e
need(saving(77)==1 and saving(78)==2 and saving(100)==4, 'endpoint savings')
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

note('Explicit layer entries',sum(map(len,whole)),'small atoms',len(small))

# A large factor of defect <=2.97 opens as 1+v or 2+v.
def additional():
    for n in range(2,513):
        if factor[dp[n]]<=n<cut[dp[n]]: yield (n,dp[n])
    for m in range(2,L+1):
        for u in [1,2]:
            for v in whole[m-u]:
                f=u+v
                if f<=512 or f<factor[m]: break
                if f<cut[m]: yield (f,m)

# Only 3-free children are needed here. No 3-free product contains a
# factor divisible by three. Factors of a retained product have no more
# defect than that product, so all optimal factors occur by induction.
def free_children():
    reps=[[],[]]
    atoms=[[],[]]
    for m in range(2,L):
        t=free[m]
        bag=set()
        for n in range(2,513):
            if dp[n]==m and n>=t and n%3:bag.add(n)
        for x in (1,2):
            for v in whole[m-x]:
                y=x+v
                if y<=512 or y<t:break
                if y%3:bag.add(y)
        atoms.append(sorted(bag,reverse=True))
        for i in range(2,m-1):
            ys=reps[m-i]
            if not ys:continue
            for x in atoms[i]:
                if x*ys[0]<t:break
                for y in ys:
                    if x*y<t:break
                    bag.add(x*y)
        reps.append(sorted(bag,reverse=True))
        for y in bag:yield y,m
    note('3-free layer entries',sum(map(len,reps)))

def special():
    for f in range(2,513):
        c=dp[f]
        if f%6==5 and wide[c]<=f<factor[c]: yield f,c
    for m in range(3,L+1):
        for x in (2,3):
            for v in whole[m-x]:
                f=x+v
                if f<=512 or f<wide[m]:break
                if f%6==5 and f<factor[m]:yield f,m
    for y,c in free_children():
        f=y+1
        if f>512 and f%6==5 and wide[c+1]<=f<factor[c+1]:
            yield f,c+1

def screen(P,block):
    tree=[[mpz(f) for f,c in block]]
    while len(tree[-1])>1:
        a=tree[-1]
        tree.append([prod(a[j:j+4]) for j in range(0,len(a),4)])
    mods=[P%tree[-1][0]]
    for layer in tree[-2::-1]:
        mods=[mods[i//4]%x for i,x in enumerate(layer)]
    return [fc for fc,r in zip(block,mods) if not r]

def filter_batch(numbers,stream,name):
    from batch import product
    P=product([mpz(n) for n in numbers])
    note(name,'targets',len(numbers),'bits',P.bit_length())
    count=0
    block=[]
    kept=[]
    for pair in stream:
        count+=1
        block.append(pair)
        if len(block)>=16384:
            kept.extend(screen(P,block))
            block=[]
            if count%1048576==0:note(name,'processed',count,'kept',len(kept))
    if block:kept.extend(screen(P,block))
    note(name,'screened',count,'kept',len(kept))
    with open(name+'.tsv','w') as f:
        for x,c in sorted(kept):print(x,c,file=f)
    return sorted(kept)

# Only use the newly needed rows above the previously certified defect
# floor 6.41. A failing row would have a numerically least violation.
roots=[]
for a in range(75,K+1):
    e=saving(a)
    if 9**(100*a)<=8**(100*a)*3**(641+100*e):continue
    for b in range(1,H+1):
        roots.append(((1<<a)*3**b,2*a+3*b-e,a,b))
special_targets={n-1 for n,t,a,b in roots if n-1<full[t-1]}
# Resume only after the covering filters have been regenerated by this program.
# The public command (without --resume) does every step from scratch.
def load_pairs(name):
    with open(name+'.tsv') as f:
        return [tuple(map(int,line.split())) for line in f]
resume='--resume' in sys.argv
if resume:
    for key,digest in {'active.txt': 'fa95f44d93824ee69dac51f7e3edcbca4ccbc03e6a6a01b9e5ba089f594f97db', 'regular.tsv': '09cfeb9bb9220274a99077bce367e966edcf2a0f7104eac81f3912d10343f2be', 'special.tsv': 'cae3668323273e6942c9a2235a8c496542111ab837060b1622b0ed47927accac'}.items():
        need(hashlib.sha256(Path(key).read_bytes()).hexdigest()==digest,('unexpected first-pass data',key))
oversize=load_pairs('special') if resume else filter_batch(special_targets,special(),'special')
indices=[set(xs) for xs in whole]
active=set()
# A divisor introduced by the ordinary second list costs >1.98 in
# defect, so even a 6.27 parent leaves <4.29. Verify the 4.30 cap and
# enumerate ALL (unfiltered) factors through defect 2.15 at a new value.
direct_limit=cuts(43,10)
direct_factor=cuts(43,20)
unseen=set()
def direct_candidates():
    for n in range(2,513):
        if direct_factor[dp[n]]<=n<cut[dp[n]]: yield n,dp[n]
    for m in range(2,L+1):
        for u in (1,2):
            for v in whole[m-u]:
                f=u+v
                if f<=512 or f<direct_factor[m]:break
                if f<cut[m]:yield f,m
direct=sorted(direct_candidates())
note('Unfiltered extra factors for new queries',len(direct))
def search(extra):
    levels=[cuts(i,10) for i in range(10,20)]
    groups=[[(f,c) for f,c in small if f>=thresholds[c]]
            for thresholds in levels]+[small]
    gates=[cuts(i,5) for i in range(10,20)]
    @cache
    def reject(n,t):
        if t<1 or n>maximum[t]:return True
        if n<=512:return dp[n]>t
        if n>=cut[t]:
            return all(n not in indices[i] for i in range(t,max(-1,t-3),-1))
        need(n>=ceiling[t],('large defect',n,t))
        if n<full[t]:
            need(n in special_targets and n%6==5,('need another residue',n,t))
            for f,c in oversize:
                if f>=n:break
                if n%f==0 and not reject(n//f,t-c):return False
        if n<high[t]:
            if extra is None:active.add(n)
            else:
                if n not in active:
                    need(n>=direct_limit[t],('uncovered',n,t))
                    unseen.add((n,t))
                for f,c in (extra if n in active else direct):
                    if f>=n:break
                    if n%f==0 and not reject(n//f,t-c):return False
        # Exact growth test bounds the possible smaller summand by 18.
        for x in range(1,19):
            if t>dp[x] and maximum[t-dp[x]]>=n-x and not reject(n-x,t-dp[x]):return False
        group=0
        while group<len(gates) and n<gates[group][t]:group+=1
        for f,c in groups[group]:
            if f>=n:break
            if n%f==0 and not reject(n//f,t-c):return False
        return True
    for n,t,a,b in roots:
        for x in range(1,28):
            need(reject(n-x,t-dp[x]),(a,b,x))
        if b==H:note('row',a,'states',reject.cache_info().currsize)
    note('Requests',len(roots)*27,'different targets',reject.cache_info().currsize)
    reject.cache_clear()

if resume:
    with open('active.txt') as f:active.update(map(int,f))
    regular=load_pairs('regular')
    note('Continuing with first-pass data',len(active),len(regular),len(oversize))
else:
    search(None)
    with open('active.txt','w') as f:
        for n in sorted(active):print(n,file=f)
    regular=filter_batch(active,additional(),'regular')
search(regular)
with open('direct.tsv','w') as f:
    for n,t in sorted(unseen):print(n,t,file=f)
note('New query pairs checked directly',len(unseen))
note('Completed final pass from saved filters' if resume else 'VERIFIED defect floor above 7.26 for any saving, through',K,H)

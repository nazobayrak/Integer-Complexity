"""One-row mixed-power exclusion. Run in increasing order after a known prefix."""
import sys,time
from math import prod
from functools import cache
from gmpy2 import iroot,mpz
from height import Height, small_table
start=time.monotonic()
def note(*a):print(*a,"seconds",round(time.monotonic()-start,3),flush=True)
def need(cond,obj):
    if not cond: raise ValueError(obj)
need(__debug__,"use normal Python without -O")
a=int(sys.argv[1])
need(78<=a<=84,"unsupported row")
T=4096
height=Height()
D,requests=height.bounds(a)
H=max(max(bs,default=0) for bs in requests.values())
L=2*a+3*H
note("row",a,"height",H,"root counts",{x:len(bs) for x,bs in requests.items() if bs})
with open("requests.txt","w") as f:
    for x,bs in requests.items():
        for b in bs: print(a,b,x,file=f)
dp=small_table(T)
Q=10*D-1000
# Thresholds in thousandths of a leaf.
A={78:1980,79:1980,80:1990,81:1990,82:1990,83:1990,84:2030}[a]
F=A+999
W=Q-F
Y=W-999
assert A<=2150 and W<=3982 and Y<=2983 and Q<=7010
assert Y-999<=A and W-1998<=A and Y<2997 and W<3996
assert (4097**3000 < 3*4096**3000)
def minvalue(m,p,r):
    z=mpz(3)**max(m*r-p,0)
    y,exact=iroot(z,3*r)
    return int(y) + (not exact)
def cuts(p,r):
    # Compute three ceiling roots, then divide by 3 with upward rounding.
    values=[0]*(L+1)
    for i in range(L,L-3,-1): values[i]=minvalue(i,p,r)
    for i in range(L-3,-1,-1): values[i]=(values[i+3]+2)//3
    return values

cut=cuts(A,1000)
high=cuts(2*A,1000)
factor=cuts(F,1000)
full=cuts(2*F,1000)
ceiling=cuts(Q,1000)
wide=cuts(W,1000)
free=cuts(Y,1000)
rare=cuts(Y-600,1000)
rare_atom=cuts(W-600,1000)
rare_query=cuts(Q-600,1000)
maximum=[int(iroot(mpz(3)**t,3)[0]) for t in range(L+1)]
# Integer upper bounds on digit mass for every recursive call.
# Bucket upward to a tenth of a leaf. The envelope is monotone.
digit_limits=[]
for z in range(0,711,10):
    bound=max((1<<q)*height.cap(z-99*q) for q in range(z//99+1))
    if digit_limits and digit_limits[-1][0]==bound:digit_limits.pop()
    digit_limits.append((bound,cuts(z,100)))
@cache
def gate(d):
    # Last layer with a strictly smaller digit envelope.
    return next((layer for cap,layer in reversed(digit_limits) if cap<d),None)
@cache
def digit_gate(n):
    s=mpz(n).digits(3)
    return gate(s.count("1")+2*s.count("2"))
def layers():
    whole=[[],[1]]
    sums=[[],[1]]
    for m in range(2,L+1):
        t=cut[m]
        bag=set()
        for i in range(1,min(m,5)):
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

# Insert the next layer of additive factors.
def additional():
    for n in range(2,4097):
        if factor[dp[n]]<=n<cut[dp[n]]: yield (n,dp[n])
    for m in range(2,L+1):
        for u in range(1,min(m,4)):
            for v in whole[m-u]:
                f=u+v
                if f<=4096 or f<factor[m]: break
                if f<cut[m]: yield (f,m)

# Cofactors of special atoms need at most one factor of three.
# Multiples of 3 are needed only below the tighter nonunit cap.
def children():
    reps=[None,None]
    atoms=[None,None]
    def group(values):
        classes=[[],[],[]]
        for y in sorted(values,reverse=True):
            classes[0 if y%3 else 1 if y%9 else 2].append(y)
        return classes
    count=0
    for m in range(2,L):
        t=free[m]; u=rare[m]
        def usable(y):
            return y%3 or (y>=u and (y%9 or m<=160))
        bag={n for n in range(2,4097) if dp[n]==m and n>=t and usable(n)}
        for x in (1,2):
            for v in whole[m-x]:
                y=x+v
                if y<=4096 or y<t:break
                if usable(y):bag.add(y)
        atoms.append(group(bag))
        for i in range(2,m-1):
            for j,xs in enumerate(atoms[i]):
                if not xs:continue
                for k,ys in enumerate(reps[m-i]):
                    if not ys or (m>160 and j+k>=2):continue
                    floor=u if j+k else t
                    if xs[0]*ys[0]<floor:continue
                    for x in xs:
                        if x*ys[0]<floor:break
                        for y in ys:
                            z=x*y
                            if z<floor:break
                            bag.add(z)
        reps.append(group(bag))
        count+=len(bag)
        for y in bag:yield y,m
    note("Child layer entries",count)

def eligible(f,c):
    return f<factor[c] and ((f%6==5 and f>=wide[c]) or
                            ((f%9!=1 or c<=160) and f>=rare_atom[c]))

def special():
    for f in range(2,4097):
        c=dp[f]
        if eligible(f,c):yield f,c
    for m in range(3,L+1):
        for x in (2,3):
            for v in whole[m-x]:
                f=x+v
                if f<=4096 or f<wide[m]:break
                if eligible(f,m):yield f,m
    for y,c in children():
        if y>4095 and eligible(y+1,c+1):yield y+1,c+1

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


roots=[((1<<a)*3**b,2*a+3*b-1-dp[x],x,b) for x,bs in requests.items() for b in bs]
special_targets=set()
oversize=[]
indices=[set(xs) for xs in whole]
active=set()
direct_limit=cuts(Q-A,1000)
direct_factor=cuts(Q-A,2000)
unseen=set()
def direct_candidates():
    for n in range(2,4097):
        if direct_factor[dp[n]]<=n<cut[dp[n]]: yield n,dp[n]
    for m in range(2,L+1):
        for u in range(1,min(m,4)):
            for v in whole[m-u]:
                f=u+v
                if f<=4096 or f<direct_factor[m]:break
                if f<cut[m]:yield f,m
direct=sorted(direct_candidates())
note('Unfiltered extra factors for new queries',len(direct))
def search(extra):
    levels=[cuts(i,10) for i in range(10,20)]
    groups=[[(f,c) for f,c in small if f>=thresholds[c]]
            for thresholds in levels]+[small]
    gates=[cuts(i,5) for i in range(10,20)]
    saved=0
    @cache
    def reject(n,t):
        nonlocal saved
        if t<1 or n>maximum[t]:return True
        if n<=4096:return dp[n]>t
        if n>=cut[t]:
            return all(n not in indices[i] for i in range(t,max(-1,t-4),-1))
        threshold=digit_gate(n)
        if threshold is not None and n>=threshold[t]:
            saved+=1
            return True
        need(n>=ceiling[t],('large defect',n,t))
        if n<full[t]:
            need(n%6==5 or ((n%9!=1 or t<=160) and n>=rare_query[t]),('need another residue',n,t))
            if extra is None:special_targets.add(n)
            else:need(n in special_targets,'new high query')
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
        # Q/1000 + lambda(2) < 9.
        for x in range(1,19):
            if t>dp[x] and maximum[t-dp[x]]>=n-x and not reject(n-x,t-dp[x]):return False
        group=0
        while group<len(gates) and n<gates[group][t]:group+=1
        for f,c in groups[group]:
            if f>=n:break
            if n%f==0 and not reject(n//f,t-c):return False
        return True
    for n,t,x,b in roots:
        need(reject(n-x,t),(a,b,x))
    note("Requests",len(roots),"distinct targets",reject.cache_info().currsize)
    note("Digit exclusions",saved)
    reject.cache_clear()

search(None)
with open("active.txt","w") as f:
    for n in sorted(active):print(n,file=f)
oversize=filter_batch(special_targets,special(),"special")
regular=filter_batch(active,additional(),"regular")
search(regular)
with open("direct.tsv","w") as f:
    for n,t in sorted(unseen):print(n,t,file=f)
note("Direct checks",len(unseen))
note("VERIFIED conditional row",a)

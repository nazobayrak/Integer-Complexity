from math import gcd,lcm
from itertools import combinations
from functools import lru_cache
from random import Random
from sympy import primerange,n_order
from time import monotonic

def vp(n,p):
    i=0
    while n%p==0:n//=p;i+=1
    return i

def crt(a,m,b,n):
    g=gcd(m,n); q=n//g
    return (a+m*((b-a)//g*pow(m//g,-1,q)%q))%lcm(m,n) if q>1 else a%m

P=list(primerange(5,1500)); R={p:int(n_order(3,p)) for p in P}
D={}
for p in P:
    pw=[pow(3,i,p) for i in range(R[p])];rev={x:i for i,x in enumerate(pw)}
    D[p]=tuple((i,rev[(-1-x)%p]) for i,x in enumerate(pw) if (-1-x)%p in rev)

@lru_cache(maxsize=200000)
def proj(p,m):return frozenset((a%m,b%m) for a,b in D[p])

@lru_cache(maxsize=150000)
def nonlinear(S):
    ds={p:gcd(R[p],lcm(*(R[q] for q in S if p!=q))) for p in S}
    domains={p:proj(p,ds[p]) for p in S}
    if any(not d for d in domains.values()):return False
    S=tuple(sorted((p for p in S if len(domains[p])<ds[p]**2),key=lambda p:len(domains[p])))
    def dfs(i,a,b,m):
        if i==len(S):return True
        p=S[i];n=ds[p];g=gcd(m,n)
        for x,y in domains[p]:
            if (a-x)%g or (b-y)%g:continue
            if dfs(i+1,crt(a,m,x,n),crt(b,m,y,n),lcm(m,n)):return True
        return False
    return dfs(0,0,0,1)

Y=sorted(set([2**a for a in range(10)]+[5*2**a for a in range(4)]+[7*2**a for a in range(3)]+[13,19]))
forms=[(y,1) for y in Y]+[(1,2)]

def exact(S):
    r={p:R[p] for p in S};e={p:vp(3**r[p]-1,p) for p in S}
    E={p:e[p]+max([0]+[vp(r[q],p) for q in S if q!=p]) for p in S}
    mod={p:p**E[p] for p in S};L={p:r[p]*p**(E[p]-e[p]) for p in S}
    pw={p:[pow(3,i,mod[p]) for i in range(L[p])] for p in S};rev={p:{x:i for i,x in enumerate(pw[p])} for p in S}
    classes={vp(r[p],2) for p in S}
    if 0 not in classes and len(classes)<=2:return ('partition',sorted(classes))
    for y,c in forms:
        if any(y%p==0 for p in S):continue
        loc={p:rev[p].get(-c*pow(y,-1,mod[p])%mod[p]) for p in S}
        if None not in loc.values() and all((loc[p]-loc[q])%gcd(L[p],L[q])==0 for p,q in combinations(S,2)):return ('linear',y,c,loc)
    ds={p:gcd(L[p],lcm(*(L[q] for q in S if q!=p))) for p in S}
    dom={p:{(i%ds[p],rev[p][(-1-x)%mod[p]]%ds[p]) for i,x in enumerate(pw[p]) if (-1-x)%mod[p] in rev[p]} for p in S}
    order=sorted(S,key=lambda p:len(dom[p]))
    def dfs(i,a,b,m):
        if i==len(order):return (a,b,m)
        p=order[i];n=ds[p];g=gcd(m,n)
        for x,y in dom[p]:
            if (a-x)%g or (b-y)%g:continue
            z=dfs(i+1,crt(a,m,x,n),crt(b,m,y,n),lcm(m,n))
            if z is not None:return z
        return None
    z=dfs(0,0,0,1)
    if z is not None:return ('nonlinear',z)
    return None

if __name__=='__main__':
    rng=Random(88271);start=monotonic();cores=set();best=0;checked=0;witness=None
    pools={s:[p for p in P if vp(R[p],2)==s and D[p]] for s in range(1,8)}
    print('pools', {s:len(v) for s,v in pools.items()},flush=True)
    for t in range(2500):
        if monotonic()-start>12:break
        s=rng.choices([1,2,3,4],[6,3,2,1])[0];pool=pools[s]
        if len(pool)<5:continue
        S=tuple(sorted(rng.sample(pool,min(len(pool),rng.randrange(5,11)))))
        if nonlinear(S):continue
        seq=list(S);rng.shuffle(seq)
        for p in seq:
            T=tuple(q for q in S if q!=p)
            if not nonlinear(T):S=T
        if S in cores:continue
        cores.add(S)
        if len(S)>best:best=len(S);print('new nonlinear core',S,'class',s,flush=True)
        if len(S)<5:continue
        other=[p for p in P if vp(R[p],2)>0 and vp(R[p],2)!=s]
        for z in range(80):
            p,q=rng.sample(other,2)
            if vp(R[p],2)==vp(R[q],2):continue
            T=tuple(sorted(S+(p,q)));checked+=1
            if exact(T) is None and all(exact(tuple(x for x in T if x!=v)) is not None for v in T):
                witness=T;print('EXACT WITNESS',T,flush=True)
                print('deletions',[(v,exact(tuple(x for x in T if x!=v))) for v in T],flush=True);break
        if witness:break
    print('trials',t+1,'unique cores',len(cores),'by size',{k:sum(len(S)==k for S in cores) for k in range(1,best+1)},'extensions',checked,'seconds',round(monotonic()-start,3),flush=True)

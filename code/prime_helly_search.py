"""Exact low-rung compatibility and minimal obstruction tests, standard library."""
from math import gcd,lcm,isqrt
from itertools import combinations
from functools import lru_cache
from collections import Counter,defaultdict

def primes(N):
    return [p for p in range(5,N+1,2) if all(p%d for d in range(2,isqrt(p)+1))]
def val(n,p):
    a=0
    while n%p==0:a+=1;n//=p
    return a
@lru_cache(None)
def logs(p,e):
    m=p**e; a=1; d={}
    while a not in d:d[a]=len(d);a=a*3%m
    return m,d
@lru_cache(None)
def base(p):
    o=len(logs(p,1)[1]); e=1
    while pow(3,o,p**(e+1))==1:e+=1
    return o,e

def moduli(P):
    return [(p,base(p)[1]+max([0]+[val(base(q)[0],p) for q in P if q!=p])) for p in P]

def accepts(P,r,negative=True):
    data=[]
    for p,e in moduli(P):
        m,d=logs(p,e);a=d.get(((-1 if negative else 1)*pow(pow(2,r,m),-1,m))%m)
        if a is None:return False
        data.append((len(d),a))
    return all((a-b)%gcd(o,t)==0 for (o,a),(t,b) in combinations(data,2))
@lru_cache(None)
def mask(P):
    return sum(1<<r for r in range(4) if accepts(P,r))
def factors(n):
    p=2;out=[]
    while p*p<=n:
        if n%p==0:
            out.append(p)
            while n%p==0:n//=p
        p+=1
    if n>1:out.append(n)
    return out
@lru_cache(None)
def signature(P):
    # order of class of 2 in U(M)/<3>, and least nonnegative r for -1
    t=lcm(*[(p-1)*p**(e-1) for p,e in moduli(P)])
    for q in factors(t):
        while t%q==0 and accepts(P,t//q,False):t//=q
    assert accepts(P,t,False)
    r=0 if accepts(P,0) else (t//2 if t%2==0 and accepts(P,t//2) else None)
    return t,r

def run(N=600):
    P=primes(N);single={p:mask((p,)) for p in P};P=[p for p in P if single[p]]
    pairs={u:mask(u) for u in combinations(P,2)}
    def f(U):
        m=15
        for p in U:m&=single[p]
        for a,b in combinations(U,2):m&=pairs[a,b]
        return m
    # all singleton/pair signatures checked against direct CRT
    for U in [(p,) for p in P]+list(pairs):
        t,r=signature(U)
        assert mask(U)==sum(1<<a for a in range(4) if r is not None and (a-r)%t==0)
    print('eligible primes <=',N,len(P),'pair mask histogram',sorted(Counter(pairs.values()).items()),flush=True)
    # minimal triple obstructions; validate direct CRT for each triple
    count=0;first=None
    for U in combinations(P,3):
        m=f(U)
        if not m and all(pairs[t] for t in combinations(U,2)):
            count+=1
            if first is None:first=U
    print('minimal triples',count,'first',first,flush=True)
    print('first deletion signatures',[(t,signature(t),f(t)) for t in combinations(first,2)],'full',signature(first),flush=True)
    # by trace Helly, minimal 4 obstruction must consist of two disjoint incompatible pairs
    groups=defaultdict(list)
    for u,m in pairs.items():
        if m and m!=15:groups[m].append(u)
    found=set();probes=0
    for m,n in combinations(groups,2):
        if m&n:continue
        for a in groups[m]:
            for b in groups[n]:
                U=tuple(sorted(set(a+b)))
                if len(U)!=4:continue
                probes+=1
                if all(f(t) for t in combinations(U,3)):
                    found.add(U)
    print('disjoint incompatible pair probes',probes,'minimal quadruples',len(found),flush=True)
    if found:
        U=min(found);print('first',U,[(t,signature(t)) for t in combinations(U,3)],signature(U))
    # explicit higher-order numerical example
    U=(5,7,37)
    print('example',U,'all subset signatures',[(t,signature(t)) for k in range(1,4) for t in combinations(U,k)],flush=True)
    # previous non-submodularity example
    U=(5,7,79)
    print('prior example',U,'all subset signatures',[(t,signature(t)) for k in range(1,4) for t in combinations(U,k)],flush=True)
if __name__=='__main__':
    import sys
    run(int(sys.argv[1]) if len(sys.argv)>1 else 600)

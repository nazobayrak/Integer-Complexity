from math import prod
from random import Random

def complexity(n):
    c=[0]+list(range(1,n+1))
    for x in range(2,n+1):
        c[x]=min(c[a]+c[x-a] for a in range(1,x//2+1))
        for a in range(2,int(x**.5)+1):
            if x%a==0:c[x]=min(c[x],c[a]+c[x//a])
    return c

def counts(n):
    f=[0,1]
    for x in range(2,n+1):
        f.append(sum(f[a]*f[x-a] for a in range(1,x))+sum(f[d]*f[x//d] for d in range(2,x) if x%d==0))
    return f

def digitcost(d,bs,c):
    W=prod(bs)
    if d==W:return 1
    s=0
    for b in reversed(bs):
        d,a=divmod(d,b);s+=c[a]
    assert d==0
    return s

def profile(W,H,bs,c):
    R=lambda d:digitcost(d,bs,c)
    if W<=H:return (H-W+1)+2*sum(R(d) for d in range(1,W))
    return (W-H+1)*R(H)+2*sum(R(d) for d in range(1,H))

def tree(n,c,rng):
    if n==1:return 1
    opts=[('+',a,n-a) for a in range(1,n) if c[a]+c[n-a]==c[n]]
    opts += [('*',a,n//a) for a in range(2,n) if n%a==0 and c[a]+c[n//a]==c[n]]
    op,a,b=rng.choice(opts)
    return op,tree(a,c,rng),tree(b,c,rng)

def val(t):
    if t==1:return 1
    op,a,b=t;return val(a)+val(b) if op=='+' else val(a)*val(b)

def cut(t,rng,bs=()):
    if t==1:return 0,[bs]
    op,a,b=t
    if op=='+':
        F,A=cut(a,rng,bs);G,B=cut(b,rng,bs);return F+G,A+B
    if rng.randrange(2):a,b=b,a
    F,A=cut(a,rng,(val(b),)+bs);return F+c[val(b)],A

def shift_costs(paths,H,q,offset,c):
    pos=0; bins=[0]*q
    for bs in paths:
        W=prod(bs);end=pos+W
        while pos<end:
            j=(pos-offset)//H; stop=min(end,offset+(j+1)*H)
            bins[j%q]+=digitcost(stop-pos,bs,c);pos=stop
    return bins

if __name__=='__main__':
    c=complexity(10000)
    print('counts through 10:',counts(10)[1:])
    print('division obstruction first nonpositive:',next(n for n in range(2,10001,2) if c[n]-c[n//2]<=0))
    print('division obstruction first negative:',next(n for n in range(2,10001,2) if c[n]-c[n//2]<0))
    print('minimum gains:',min(c[n]-c[n//2] for n in range(2,10001,2)))
    print('minimum costs:',*[min(c[n] for n in range(2,10001,2) if c[n]-c[n//2]<=g) for g in (0,-1)])
    print('nonconcavity example:',[c[n] for n in (2188,1094,547)])
    rng=Random(20261212); cases=shifts=0; strict=0; max_improvement=0
    for N in range(2,301):
        for _ in range(3):
            F,paths=cut(tree(N,c,rng),rng);m=len(paths)
            assert F+m==c[N] and sum(map(prod,paths))==N
            for q in range(2,N+1):
                if N%q:continue
                H=N//q; predicted=sum(profile(prod(bs),H,bs,c) for bs in paths)
                coarse=H*m+sum((prod(bs)-1)*sum(b-1 for b in bs) for bs in paths)
                actual=0
                for offset in range(H):
                    bins=shift_costs(paths,H,q,offset,c); actual+=sum(bins);shifts+=1
                    assert all(c[H]<=F+x for x in bins)
                assert actual==predicted and predicted<=coarse
                assert H*q*(c[H]-F)<=predicted
                if predicted<coarse:strict+=1;max_improvement=max(max_improvement,(coarse-predicted)/H)
                cases+=1
    print('cut/divisor cases:',cases,'offsets:',shifts,'strict improvements over coarse:',strict,'largest average-cost improvement:',max_improvement)


from verify_digit_context_averaging import C, value, cost, optimal, cuts, pick, describe, closed, ctx_numerator
from functools import lru_cache
from random import Random
from itertools import product
from bisect import bisect_right

# Total local savings with (active=True) or without a paid multiplier.
def gain(a,c,b,active):
    s=a+c
    best=C[s]
    if active and s>=b: best=min(best,1+C[s-b])
    return C[a]+C[c]-best

@lru_cache(None)
def profile(u,b,D,active):
    W=u*b; D%=W
    bp=sorted({0,W}|{j*u+1 for j in range(b)}|{(j*u-D)%W for j in range(b)})
    vv=[gain(((-t)%W)//u,((t+D)%W)//u,b,active) for t in bp[:-1]]
    ps=[0]
    for a,z,v in zip(bp,bp[1:],vv):ps.append(ps[-1]+(z-a)*v)
    return bp,vv,ps

def prefix(u,b,D,active,n):
    W=u*b; q,r=divmod(n,W); bp,vv,ps=profile(u,b,D%W,active)
    j=bisect_right(bp,r)-1
    return q*ps[-1]+ps[j]+(r-bp[j])*vv[j]

def interval(u,b,D,active,l,r):
    if r<=l:return 0
    return prefix(u,b,D,active,r)-prefix(u,b,D,active,l)

def inactive(u,b,D):
    W=u*b; lo=max(1,D-W+1); hi=min(W-1,D-1)
    if lo>hi:return 0
    return interval(u,b,D,True,W-hi,W-lo+1)-interval(u,b,D,False,W-hi,W-lo+1)

def discount(N,H,u,b,S,m,l,Z,carry=True):
    W=u*b
    # The sum over long carriers uses w multiple of W and periodicity.
    inside=interval(u,b,H,carry,0,S-H)
    across=interval(u,b,H-N,carry,N-H,S)
    long=Z//W*prefix(u,b,H,carry,W)+l*prefix(u,b,H,carry,-H)
    out=inside+across-long
    if carry:out-=(m-1)*inactive(u,b,H)+inactive(u,b,H-N+S)
    assert out>=0,(N,H,u,b,S,m,l,Z,out)
    return out

def ctx_stats(s,H):
    N,leaves,ctx=describe(s)
    return N,leaves,ctx,{p:(len(ws),sum(ws)) for p in ctx for ws in [[w for _,w,anc in leaves if p in anc and w>H]]}

def symbolic(s,H,carry=True):
    N,leaves,ctx,stats=ctx_stats(s,H)
    return {p:discount(N,H,u,b,S,m,*stats[p],carry) for p,(u,b,tau,S,m) in ctx.items()}

def direct(s,H):
    N,leaves,ctx,stats=ctx_stats(s,H)
    starts=[];t=0
    for p,w,anc in leaves:starts.append((t,p,w,anc));t+=w
    observed={p:0 for p in ctx};merged={p:0 for p in ctx};total=base=0
    for x in range(N):
        digits={};used=set()
        for a,p,w,anc in starts:
            for z in (a,a+N):
                d=max(0,min(z+w,x+H)-max(z,x))
                if not d:continue
                if d==w:
                    digits.setdefault(p,[]).append(1);used.update(anc)
                else:
                    for j in anc:
                        u,b,*_=ctx[j];k=(d//u)%b
                        if k:digits.setdefault(j,[]).append(k)
                        if d>=u*b:used.add(j)
        def ev(t,p):
            ds=digits.get(p,[]);a=sum(ds);raw=sum(C[z] for z in ds)
            if t==1:return a,raw,raw
            op,X,Y=t;v,c,orig=ev(X,p+(0,))
            if op=='+':
                w,d,old=ev(Y,p+(1,));return v+w,c+d,orig+old
            b=value(Y);tau=cost(Y)
            assert len(ds)<=2 and (v>0)==(p in used)
            merged[p]+=raw-C[a]
            price=C[a];r=a
            if v and a>=b and 1+C[a-b]<price:
                price=1+C[a-b];v+=1;r-=b
            observed[p]+=raw-price
            # Original activation remains unchanged. Charge literal appended one in price.
            return b*v+r,c+price+(tau if v else 0),orig+raw+(tau if v else 0)
        val,k,old=ev(s,());assert val==H and k>=C[H],(s,H,x,val,k)
        total+=k;base+=old
    assert base==closed(s,H)
    assert observed==symbolic(s,H,True),(N,H,observed,symbolic(s,H,True))
    assert merged==symbolic(s,H,False)
    assert total==base-sum(observed.values())
    return base,total,sum(merged.values()),sum(observed.values())

def optimized(t,H):
    N=value(t)
    @lru_cache(None)
    def dp(t,u):
        S=u*value(t)
        if t==1:return {(1,int(u>H),u if u>H else 0):max(0,H-u+1)}
        op,a,b=t;res={}
        def put(k,v):res[k]=min(res.get(k,v),v)
        if op=='+':
            for (m,l,z),v in dp(a,u).items():
                for (m2,l2,z2),v2 in dp(b,u).items():put((m+m2,l+l2,z+z2),v+v2)
        else:
            for x,y in [(a,b),(b,a)]:
                bv=value(y)
                for (m,l,z),v in dp(x,u*bv).items():
                    put((m,l,z),v+ctx_numerator(N,H,u,bv,cost(y),S,m,l,z)-discount(N,H,u,bv,S,m,l,z))
        return res
    return min(dp(t,1).values())

def random_tree(n,rng):
    if n==1:return 1
    a=rng.randrange(1,n);b=n-a
    x,y=random_tree(a,rng),random_tree(b,rng)
    return ('*' if a>1 and b>1 and rng.randrange(2) else '+',x,y)

if __name__=='__main__':
    rng=Random(20261213);cases=contexts=strict=merge_strict=carry_strict=dpchecks=0;example=None;largest=(0,None)
    for n in range(2,161):
        for _ in range(2):
            t=optimal(n,rng);s=pick(t,rng);N,leaves,ctx=describe(s)
            for H in range(1,N//2+1):
                if N%H:continue
                old,new,mg,cg=direct(s,H);cases+=1;contexts+=len(ctx)
                strict+=new<old;merge_strict+=mg>0;carry_strict+=cg>mg
                if cg>mg and example is None:example=(n,H,t,s,old,new,mg,cg)
                if (old-new)/H>largest[0]:largest=((old-new)/H,(n,H,old,new,mg,cg,s))
                if n<=65:
                    assert optimized(t,H)==min(closed(z,H)-sum(symbolic(z,H).values()) for z in cuts(t));dpchecks+=1
    extra=0
    for _ in range(400):
        t=random_tree(rng.randrange(2,12),rng);s=pick(t,rng);N=value(t)
        if N>300:continue
        H=rng.randrange(1,N);direct(s,H);extra+=1
    print('optimal tree / divisor cases:',cases)
    print('local context comparisons:',contexts)
    print('strict improvement from aggregation and carries:',strict)
    print('strict aggregation-only improvements:',merge_strict)
    print('strict additional carry improvements:',carry_strict)
    print('DP vs exhaustive cut minimum:',dpchecks)
    print('arbitrary reduced tree / arbitrary H cases:',extra)
    print('first carry example:',example)
    print('maximum reduction in expected total over q bins:',largest)

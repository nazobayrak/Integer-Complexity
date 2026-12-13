from functools import lru_cache
from itertools import product
from random import Random

LIMIT=300
C=[0,1]+[0]*(LIMIT-1)
roots=[[] for _ in C]
for n in range(2,LIMIT+1):
    choices=[('+',a,n-a) for a in range(1,n//2+1)]
    choices += [('*',a,n//a) for a in range(2,int(n**.5)+1) if n%a==0]
    C[n]=min(C[a]+C[b] for op,a,b in choices)
    roots[n]=[(op,a,b) for op,a,b in choices if C[a]+C[b]==C[n]]
@lru_cache(None)
def value(t):
    if t==1:return 1
    op,a,b=t
    return value(a)+value(b) if op=='+' else value(a)*value(b)
@lru_cache(None)
def cost(t):
    return 1 if t==1 else cost(t[1])+cost(t[2])
def optimal(n,rng):
    if n==1:return 1
    op,a,b=rng.choice(roots[n]);return (op,optimal(a,rng),optimal(b,rng))
# A skeleton has fixed multiplier gates ('m', active child, frozen tree).
def cuts(t):
    if t==1:return [1]
    op,a,b=t
    if op=='+':return [('+',x,y) for x,y in product(cuts(a),cuts(b))]
    return [('m',x,b) for x in cuts(a)]+[('m',y,a) for y in cuts(b)]
def pick(t,rng):
    if t==1:return 1
    op,a,b=t
    if op=='+':return ('+',pick(a,rng),pick(b,rng))
    if rng.randrange(2):a,b=b,a
    return ('m',pick(a,rng),b)
def describe(s):
    leaves=[];ctx={}
    def walk(t,p,u,anc):
        if t==1:leaves.append((p,u,anc));return u
        op,a,b=t
        if op=='+':return walk(a,p+(0,),u,anc)+walk(b,p+(1,),u,anc)
        v=value(b); start=len(leaves)
        S=walk(a,p+(0,),u*v,anc+(p,))
        ctx[p]=(u,v,cost(b),S,len(leaves)-start)
        return S
    N=walk(s,(),1,());return N,leaves,ctx

def use_numerator(N,H,S,W,m):
    if H<W:return 0
    if H>=2*W-1:return min(N,S+H-2*W+1)
    return S+m*(H-2*W+1)

def digit_prefix(H,u,b):
    cycles,rem=divmod(H,u*b);a,r=divmod(rem,u)
    return cycles*u*sum(C[:b])+u*sum(C[:a])+r*C[a]

def ctx_numerator(N,H,u,b,tau,S,m,ml,SL):
    # 2*(S-SL)*mu(b) is integral since each short weight is a multiple of u*b.
    digit=2*((S-SL)//b)*sum(C[:b])+2*ml*digit_prefix(H,u,b)+(SL-ml*(H-1))*C[(H//u)%b]
    return digit+tau*use_numerator(N,H,S,u*b,m)

def closed(s,H):
    N,leaves,ctx=describe(s)
    num=sum(H-w+1 for p,w,anc in leaves if w<=H)
    for p,(u,b,tau,S,m) in ctx.items():
        long=[w for _,w,anc in leaves if p in anc and w>H]
        num+=ctx_numerator(N,H,u,b,tau,S,m,len(long),sum(long))
    return num

def direct(s,H):
    N,leaves,ctx=describe(s);q=N//H
    total=old=0; observed={p:0 for p in ctx}
    for shift in range(H):
        insert=[{} for _ in range(q)]; used=[set() for _ in range(q)]; old_used=[set() for _ in range(q)]
        a=0
        for p,w,anc in leaves:
            fragments={}
            # each leaf intersects bins of the unwrapped grid; merge only bin bookkeeping, never distinct fragments.
            z=a
            while z<a+w:
                k=(z-shift)//H;j=k%q
                end=min(a+w,shift+(k+1)*H);d=end-z
                old_used[j].update(anc)
                if d==w:
                    insert[j].setdefault(p,[]).append(1);used[j].update(anc)
                else:
                    for c in anc:
                        u,b,*_=ctx[c];digit=(d//u)%b
                        if digit:insert[j].setdefault(c,[]).append(digit)
                        if d>=u*b:used[j].add(c)
                z=end
            a+=w
        for j in range(q):
            def eval_s(t,p):
                ds=insert[j].get(p,[]);v0=sum(ds);l0=sum(C[d] for d in ds)
                if t==1:return v0,l0
                op,a,b=t
                x,l=eval_s(a,p+(0,))
                if op=='+':
                    y,r=eval_s(b,p+(1,));return x+y+v0,l+r+l0
                assert (x>0)==(p in used[j])
                return x*value(b)+v0,l+(cost(b) if x else 0)+l0
            val,ell=eval_s(s,());assert val==H and ell>=C[H],(s,H,shift,j,val,ell)
            insertcost=sum(C[d] for ds in insert[j].values() for d in ds)
            assert ell==insertcost+sum(ctx[p][2] for p in used[j])
            total+=ell;old+=insertcost+sum(ctx[p][2] for p in old_used[j])
            for p in used[j]:observed[p]+=1
    for p,(u,b,tau,S,m) in ctx.items():assert observed[p]==use_numerator(N,H,S,u*b,m)
    assert total==closed(s,H)
    return total,old

def optimize(t,H):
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
                bval=value(y)
                for (m,l,z),v in dp(x,u*bval).items():
                    put((m,l,z),v+ctx_numerator(N,H,u,bval,cost(y),S,m,l,z))
        return res
    return min(dp(t,1).values())

if __name__=='__main__':
    rng=Random(20261213);cases=contexts=strict=dpchecks=0;largest=(0,None)
    for n in range(2,181):
        for _ in range(2):
            t=optimal(n,rng);s=pick(t,rng)
            N,leaves,ctx=describe(s);assert N==n
            for H in range(1,n//2+1):
                if n%H:continue
                new,old=direct(s,H);cases+=1;contexts+=len(ctx)
                if new<old:strict+=1
                improvement=(old-new)/H
                if improvement>largest[0]:largest=(improvement,(n,H,t,s,new,old))
                if n<=65:
                    assert optimize(t,H)==min(closed(x,H) for x in cuts(t));dpchecks+=1
    print('optimal-tree cut/target cases:',cases)
    print('context usage identities:',contexts)
    print('strict improvement over support-only accounting:',strict)
    print('DP vs exhaustive cut minima:',dpchecks)
    print('largest reduction in summed expected displayed cost:',largest)
    t=('*',('+',1,1),('+',1,1));s=cuts(t)[0]
    print('4, H=2:',direct(s,2),'(numerators; divide by H)')

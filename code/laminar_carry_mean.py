"""Exact cyclic mean of laminar floor rounding; integer arithmetic, no large-N phase scan."""
from phase_rounding_audit import *
from functools import lru_cache
from fractions import Fraction

def ub(n):
    return 0 if not n else 1 if n==1 else 2*(n.bit_length()-1)+n.bit_count()-1

def ubprefix(M):
    """Sum ub(n), 0<=n<M, in O(log M) arithmetic operations."""
    if M<=1:return 0
    L=(M-1).bit_length();logs=bits=0
    for j in range(L):
        z=1<<j
        logs+=j*max(0,min(M,2*z)-z)
        q,r=divmod(M,2*z)
        bits+=q*z+max(0,r-z)
    return 2*logs+bits-max(0,M-2)

def periodic_price_prefix(M,w,b):
    """Sum ub(floor(d/w) mod b), 0<=d<M."""
    q,r=divmod(M,w*b);a,t=divmod(r,w)
    return q*w*ubprefix(b)+w*ubprefix(a)+t*ub(a)

def residue_prefix(M,w):
    q,r=divmod(M,w)
    return q*w*(w-1)//2+r*(r-1)//2

def floor_prefix(M,w):
    q,r=divmod(M,w)
    return w*q*(q-1)//2+q*r

def law(M,H,N):
    """(lo,hi,count_lo,count_hi); interior counts are 2; if lo=hi, all N at lo."""
    lo=max(0,M+H-N);hi=min(M,H)
    if lo==hi:return lo,hi,N,0
    a=abs(N-M-H)+1;b=abs(M-H)+1
    assert a+b+2*(hi-lo-1)==N
    return lo,hi,a,b

def lawsum(M,H,N,f,prefix):
    lo,hi,a,b=law(M,H,N)
    if lo==hi:return N*f(lo)
    return a*f(lo)+b*f(hi)+2*(prefix(hi)-prefix(lo+1))

def count_range(M,H,N,low,high):
    lo,hi,a,b=law(M,H,N)
    if lo==hi:return N*int(low<=lo<high)
    return a*int(low<=lo<high)+b*int(low<=hi<high)+2*max(0,min(hi,high)-max(lo+1,low))

def Q(g,H,N):
    return lawsum(g.end-g.start,H,N,lambda d:d//g.w,lambda x:floor_prefix(x,g.w))

def mean(g,H,N,stop=False,root=True):
    """Minimum NUMERATOR over fixed floor-rounding cuts, with optional stops."""
    M=g.end-g.start;w=g.w;t=g.t
    if t.op=='1':return Q(g,H,N)
    if t.op=='+':
        carry=Q(g,H,N)-Q(g.a,H,N)-Q(g.b,H,N)
        assert carry>=0
        out=mean(g.a,H,N,stop,False)+mean(g.b,H,N,stop,False)+carry
    else:
        opts=[]
        for u,f in ((g.a,t.b),(g.b,t.a)):
            W=u.w;b=f.n
            positive=count_range(M,H,N,W,M+1)
            one=count_range(M,H,N,W,2*W)
            price=lawsum(M,H,N,lambda d:ub((d//w)%b),lambda x:periodic_price_prefix(x,w,b))
            opts.append(mean(u,H,N,stop,False)+f.l*positive-one+price)
        out=min(opts)
    if stop:
        # Stop with binary construction, retaining the supplied original if the demand is full.
        price=lawsum(M,H,N,lambda d:ub(d//w),lambda x:periodic_price_prefix(x,w,t.n+1))
        price-=count_range(M,H,N,M,M+1)*max(0,ub(t.n)-t.l)
        out=min(out,price)
    return out

def cuts(g):
    if not g.a:return [None]
    if g.t.op=='+':return [(a,b) for a in cuts(g.a) for b in cuts(g.b)]
    return [(0,a) for a in cuts(g.a)]+[(1,b) for b in cuts(g.b)]

def cut_cost(g,cut,s,H,N):
    """Return exact constructed floor cost and total raw/normalized unit digit data."""
    d=overlap(g,s,H,N);v=d//g.w
    if not g.a:return v,[d],v,0,0,0
    if g.t.op=='+':
        A=cut_cost(g.a,cut[0],s,H,N);B=cut_cost(g.b,cut[1],s,H,N)
        carry=v-overlap(g.a,s,H,N)//g.w-overlap(g.b,s,H,N)//g.w
        assert carry in (0,1)
        return A[0]+B[0]+carry,A[1]+B[1],A[2]+B[2]+carry,A[3]+B[3],A[4]+B[4],A[5]+B[5]
    i,sub=cut;u,f=(g.a,g.t.b) if i==0 else (g.b,g.t.a)
    A=cut_cost(u,sub,s,H,N);a,r=divmod(v,f.n)
    assert a==overlap(u,s,H,N)//u.w
    k=a-sum(x//u.w for x in A[1]);assert k>=0
    # Raw digits at this node, without laminar carrying.
    raw=sum(x//g.w-f.n*(x//u.w) for x in A[1])
    drop=f.l*int(a==0)+int(a==1)
    cost=A[0]+f.l*int(a>0)-int(a==1)+ub(r)
    return cost,A[1],A[2]+r,A[3]+raw,A[4]+(f.n-1)*k,A[5]+drop

def active_leaves(g,cut):
    if not g.a:return [g]
    if g.t.op=='+':return active_leaves(g.a,cut[0])+active_leaves(g.b,cut[1])
    return active_leaves(g.a if cut[0]==0 else g.b,cut[1])

def oracle_binary(n):
    if n<=1:return ONE if n else ZERO
    a,r=divmod(n,2)
    return add(mul(oracle_binary(a),add(ONE,ONE)),ONE if r else ZERO)

def prior_binary(g,H,N):
    if g.t.op=='1':
        W=g.w
        def p(d):
            if d==W:return 1
            ans=0
            for b in g.path:d,r=divmod(d,b);ans+=ub(r)
            return ans
        if W<=H:return H-W+1+2*sum(p(d) for d in range(1,W))
        return (W-H+1)*p(H)+2*sum(p(d) for d in range(1,H))
    if g.t.op=='+':return prior_binary(g.a,H,N)+prior_binary(g.b,H,N)
    return min(N*g.t.b.l+prior_binary(g.a,H,N),N*g.t.a.l+prior_binary(g.b,H,N))

def main():
    for M in range(500):assert ubprefix(M)==sum(ub(n) for n in range(M));assert ub(M)==oracle_binary(M).l
    lawtests=0
    for N in range(2,37):
        for M in range(1,N+1):
            for H in range(1,N):
                counts=[0]*(min(M,H)+1)
                for s in range(N):
                    d=max(0,min(M,s+H)-s)+max(0,min(M,s+H-N)) if s+H>N else max(0,min(M,s+H)-s)
                    counts[d]+=1
                lo,hi,a,b=law(M,H,N)
                expected=[0]*len(counts);expected[lo]=a;expected[hi]+=b
                for d in range(lo+1,hi):expected[d]=2
                assert counts==expected
                lawtests+=1
    c,ch=table(140);rng=Random(20261213)
    cfg=cutchecks=phasechecks=mean_strict=mean_floor_strict=stop_strict=over_oracle=0
    example=None
    for N in range(4,141):
        hs=[H for H in range(2,N) if N%H==0]
        if not hs:continue
        t=draw(N,ch,rng);g=geom(t);allcuts=cuts(g)
        for H in hs:
            cfg+=1;expected=[]
            for cut in allcuts:
                cutchecks+=1;cost=0;leaves=active_leaves(g,cut)
                for s in range(N):
                    a,fr,norm,raw,gain,drop=cut_cost(g,cut,s,H,N)
                    top=sum(d//v.w for d,v in zip(fr,leaves))
                    assert raw+top-norm==gain
                    assert c[H]<=a
                    phasechecks+=1;cost+=a
                expected.append(cost)
            z=mean(g,H,N);zs=mean(g,H,N,True);old=prior_binary(g,H,N)
            assert z==min(expected);assert N*c[H]<=zs<=min(z,N*ub(H))
            mean_strict+=z<old;mean_floor_strict+=z//N<old//N;stop_strict+=zs<z
            if zs//N<min(old//N,ub(H)):
                over_oracle+=1
                if example is None:example=(N,H,old//N,ub(H),z//N,zs//N,c[H])
    print('overlap_laws',lawtests,'configs',cfg,'cuts',cutchecks,'cut_phase_pairs',phasechecks)
    print('fixed_floor_mean_strict_vs_prior',mean_strict,'integer_bound_strict',mean_floor_strict,'optional_stop_strict',stop_strict,'better_than_prior_and_binary_oracle',over_oracle,'example',example)
    # Large-N test of arithmetic only. No exponent lower bound is claimed.
    t=ONE
    for _ in range(141):t=mul(t,add(ONE,ONE))
    g=geom(t);N=t.n;H=N//2
    print('canonical_control','k',141,'nodes',2*t.l-1,'quotient_floor_bound',mean(g,H,N)//N,'with_stops',mean(g,H,N,True)//N)
if __name__=='__main__':main()


"""Cyclic phase-adaptive rounding. Standard library; no certificate dependencies."""
from dataclasses import dataclass
from functools import lru_cache
from math import prod
from random import Random

@dataclass(frozen=True)
class T:
    n:int
    l:int
    op:str='1'
    a:object=None
    b:object=None
ONE=T(1,1)
ZERO=T(0,0,'0')
def add(a,b):
    if not a.n:return b
    if not b.n:return a
    return T(a.n+b.n,a.l+b.l,'+',a,b)
def mul(a,b):
    if not a.n or not b.n:return ZERO
    if a.n==1:return b
    if b.n==1:return a
    return T(a.n*b.n,a.l+b.l,'*',a,b)
@lru_cache(None)
def oracle(n):
    if n<=1:return ONE if n else ZERO
    opts=[]
    for b in (2,3):
        a,r=divmod(n,b)
        if not a:continue
        radix=add(ONE,ONE) if b==2 else add(add(ONE,ONE),ONE)
        opts.append(add(mul(oracle(a),radix),oracle(r)))
    return min(opts,key=lambda t:t.l)

def table(B):
    c=[0,1]+[0]*(B-1); choices=[[],[]]+[None]*(B-1)
    for n in range(2,B+1):
        opts=[(c[i]+c[n-i],'+',i,n-i) for i in range(1,n//2+1)]
        opts += [(c[i]+c[n//i],'*',i,n//i) for i in range(2,int(n**.5)+1) if n%i==0]
        c[n]=min(o[0] for o in opts)
        choices[n]=[o[1:] for o in opts if o[0]==c[n]]
    return c,choices

def draw(n,choices,rng):
    if n==1:return ONE
    op,a,b=rng.choice(choices[n]); a,b=draw(a,choices,rng),draw(b,choices,rng)
    if rng.randrange(2):a,b=b,a
    return add(a,b) if op=='+' else mul(a,b)

@dataclass
class G:
    t:T
    w:int
    start:int
    path:tuple
    a:object=None
    b:object=None
    @property
    def end(self):return self.start+self.w*self.t.n

def geom(t,w=1,start=0,path=()):
    g=G(t,w,start,path)
    if t.op=='+':
        g.a=geom(t.a,w,start,path);g.b=geom(t.b,w,start+w*t.a.n,path)
    elif t.op=='*':
        # Root-to-leaf order = least significant radix first.
        g.a=geom(t.a,w*t.b.n,start,path+(t.b.n,));g.b=geom(t.b,w*t.a.n,start,path+(t.a.n,))
    return g

def overlap_parts(g,s,H,N):
    ranges=[(s,min(N,s+H))]
    if s+H>N:ranges.append((0,s+H-N))
    return [d for a,b in ranges if (d:=max(0,min(b,g.end)-max(a,g.start)))>0]
def overlap(g,s,H,N):return sum(overlap_parts(g,s%N,H,N))
@lru_cache(None)
def price(path,d):
    W=prod(path)
    assert 0<=d<=W
    if d==W:return 1
    cost=0
    for b in path:
        d,r=divmod(d,b);cost+=oracle(r).l
    assert not d
    return cost

def prior(g,H,N):
    """Numerator of best original fixed-cut cyclic average bound."""
    if g.t.op=='1':
        W=g.w
        if W<=H:return H-W+1+2*sum(price(g.path,d) for d in range(1,W))
        return (W-H+1)*price(g.path,H)+2*sum(price(g.path,d) for d in range(1,H))
    if g.t.op=='+':return prior(g.a,H,N)+prior(g.b,H,N)
    return min(N*g.t.b.l+prior(g.a,H,N),N*g.t.a.l+prior(g.b,H,N))

def raw(g,s,H,N):
    """Pointwise optimization of raw path-digit prices, no whole-cut enumeration."""
    parts=overlap_parts(g,s,H,N);d=sum(parts)
    if not d:return 0
    if g.t.op=='1':return min(price(g.path,d),sum(price(g.path,x) for x in parts))
    if g.t.op=='+':return raw(g.a,s,H,N)+raw(g.b,s,H,N)
    return min(g.t.b.l+raw(g.a,s,H,N),g.t.a.l+raw(g.b,s,H,N))

def normalized(g,s,H,N):
    """Return a formula for each of the two rounded local targets."""
    d=overlap(g,s,H,N);lo,r=divmod(d,g.w)
    targets=(lo,) if not r else (lo,lo+1)
    if len(targets)==1 and lo==0:return {0:ZERO}
    if len(targets)==1 and lo==g.t.n:return {lo:g.t}
    A=normalized(g.a,s,H,N) if g.a else {};B=normalized(g.b,s,H,N) if g.b else {}
    ans={}
    for t in targets:
        opts=[oracle(t)]
        if t==g.t.n:opts.append(g.t)
        if g.t.op=='+':
            for a,x in A.items():
                for b,y in B.items():
                    if a+b<=t:opts.append(add(add(x,y),oracle(t-a-b)))
        if g.t.op=='*':
            for D,frozen in ((A,g.t.b),(B,g.t.a)):
                a,r=divmod(t,frozen.n)
                assert a in D
                opts.append(add(mul(D[a],frozen),oracle(r)))
        ans[t]=min(opts,key=lambda x:x.l)
        assert ans[t].n==t
    return ans

def all_nodes(g):
    yield g
    if g.a:yield from all_nodes(g.a);yield from all_nodes(g.b)

def phases(g,H,N):
    """Exact event representatives for the normalized two-state recurrence."""
    out={0};bound=1
    for v in all_nodes(g):
        M=v.end-v.start
        delta=min(H,M,N-H,N-M)
        if not delta:continue
        bound+=4*(delta//v.w+1)
        cuts=sorted({0,N,v.start%N,v.end%N,(v.start-H)%N,(v.end-H)%N})
        for a,b in zip(cuts,cuts[1:]):
            x,y=overlap(v,a,H,N),overlap(v,b,H,N)
            if x==y:continue
            assert abs(y-x)==b-a
            step=1 if y>x else -1
            low,high=sorted((x,y))
            for k in range((low+v.w-1)//v.w,high//v.w+1):
                p=a+step*(k*v.w-x)
                out.add(p%N);out.add((p+1)%N)
    assert len(out)<=bound,(len(out),bound)
    return out,bound

def check_formula(t):
    if t.op=='0':assert (t.n,t.l)==(0,0);return 0,0
    if t.op=='1':assert (t.n,t.l)==(1,1);return 1,1
    a,l=check_formula(t.a);b,m=check_formula(t.b)
    assert a and b
    n=a+b if t.op=='+' else a*b
    assert (n,l+m)==(t.n,t.l)
    return n,l+m

def main():
    B=240;c,choices=table(B);rng=Random(20261213)
    configs=shifts=events=raw_improved=combined_improved=norm_vs_raw=raw_vs_norm=cap_improved=0
    max_gain=0;example=None;best_phase_example=None
    for N in range(4,B+1):
        hs=[H for H in range(2,N) if N%H==0]
        if not hs:continue
        for _ in range(2):
            t=draw(N,choices,rng);g=geom(t)
            assert t.l==c[N]
            for H in hs:
                configs+=1;old=prior(g,H,N)//N
                R=[];D=[]
                for s in range(N):
                    R.append(raw(g,s,H,N));v=normalized(g,s,H,N)[H];D.append(v.l)
                    assert check_formula(v)==(H,v.l)
                    assert c[H]<=R[-1] and c[H]<=D[-1]
                E,bound=phases(g,H,N);events+=len(E);shifts+=N
                assert min(D)==min(D[s] for s in E)
                # Check complete state vector constancy on all event-free intervals.
                sig=lambda s:tuple(divmod(overlap(v,s,H,N),v.w)[0:1]+(bool(overlap(v,s,H,N)%v.w),) for v in all_nodes(g))
                for s in range(N):
                    if s not in E:assert sig(s)==sig((s-1)%N)
                r,d=min(R),min(D);combined=min(r,d)
                assert c[H]<=r<=old and c[H]<=d<=oracle(H).l
                raw_improved+=r<old;combined_improved+=combined<old
                norm_vs_raw+=d<r;raw_vs_norm+=r<d
                cap_improved+=combined<min(old,oracle(H).l)
                if old-combined>max_gain:
                    max_gain=old-combined;example=(N,H,t.l,old,r,d,c[H],len(E),repr(t))
                if d<r and (best_phase_example is None or r-d>best_phase_example[0]):
                    best_phase_example=(r-d,N,H,old,r,d,c[H],repr(t))
    print('configs',configs,'phases',shifts,'event_representatives',events)
    print('raw_strict_vs_prior',raw_improved,'combined_strict_vs_prior',combined_improved,'normalized_strict_vs_raw',norm_vs_raw,'raw_strict_vs_normalized',raw_vs_norm,'combined_strict_vs_prior_capped_by_oracle',cap_improved)
    print('max_gain_vs_prior',max_gain,'example',example)
    print('max_normalized_gain_vs_raw',best_phase_example)
if __name__=='__main__':main()


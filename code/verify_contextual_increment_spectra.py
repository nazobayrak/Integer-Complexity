"""Check bounded signed increment spectra on affine skeletons. Python 3, no deps.
Requires verify_digit_context_averaging.py for tree/cut generation only.
Uses fresh complexity table and explicit expression witnesses.
"""
from functools import lru_cache
from random import Random
from math import isqrt,lcm
from verify_digit_context_averaging import value,cost,optimal,pick,describe
from verify_hierarchical_context_carries import symbolic,closed,random_tree

LIMIT=1000
C=[0,1]+[0]*(LIMIT-1)
E=[0,1]+[None]*(LIMIT-1)
def add(a,b):
    if a==0:return b
    if b==0:return a
    return ('+',a,b)
def mul(a,b):
    if a==0 or b==0:return 0
    if a==1:return b
    if b==1:return a
    return ('*',a,b)
for n in range(2,LIMIT+1):
    c,a=min((C[a]+C[n-a],a) for a in range(1,n//2+1))
    e=add(E[a],E[n-a])
    for a in range(2,isqrt(n)+1):
        if n%a==0 and C[a]+C[n//a]<c:c=C[a]+C[n//a];e=mul(E[a],E[n//a])
    C[n]=c;E[n]=e
@lru_cache(None)
def ev(t):
    if t==0:return 0,0
    if t==1:return 1,1
    op,a,b=t;v,c=ev(a);w,d=ev(b)
    return (v+w if op=='+' else v*w),c+d

def expr(n):
    if n<=LIMIT:return E[n]
    # exact small prices, constructive binary prices outside table
    return add(mul(E[2],expr(n//2)),E[n%2])

def baseline(s,H,x,desc=None):
    N,leaves,ctx=desc or describe(s);digits={};z=0
    for p,w,anc in leaves:
        for a in (z,z+N):
            d=max(0,min(a+w,x+H)-max(a,x))
            if not d:continue
            if d==w:digits[p]=digits.get(p,0)+1
            else:
                for j in anc:
                    u,b,*_=ctx[j];digits[j]=digits.get(j,0)+(d//u)%b
        z+=w
    V={}
    def walk(t,p):
        a=digits.get(p,0)
        if t==1:v=a
        elif t[0]=='+':v=walk(t[1],p+(0,))+walk(t[2],p+(1,))
        else:v=value(t[2])*walk(t[1],p+(0,))+a
        V[p]=v;return v
    assert walk(s,())==H
    return digits,V

# each state stores a witness (cost tie arbitrary). Append is nonrecursive within a node.
def profile(s,digits,V,R,coherent=False,normalized=False,append=True):
    def walk(t,p):
        v=V[p];a=digits.get(p,0);out={}
        def put(r,e):
            if abs(r)>R or v+r<0:return
            w,c=ev(e);assert w==v+r,(p,r,v,w)
            if r not in out or c<ev(out[r])[1]:out[r]=e
        if t==1:
            for r in range(-R,R+1):
                if v+r>=0:put(r,expr(v+r))
        elif t[0]=='+':
            A=walk(t[1],p+(0,));B=walk(t[2],p+(1,))
            for r,e in A.items():
                for z,f in B.items():
                    if coherent and r*z<0:continue
                    put(r+z,add(e,f))
        else:
            A=walk(t[1],p+(0,));b=value(t[2]);y=V[p+(0,)]
            for r in range(-R,R+1):
                for z,e in A.items():
                    q=a+r-b*z
                    if q<0 or (normalized and q>2*b-2):continue
                    put(r,add(mul(t[2],e),expr(q)))
        if -R<=-v<=R:put(-v,0) # zero deletion
        if append and not normalized:
            before=list(out.items())
            for r,e in before:
                for z in range(r+1,R+1):put(z,add(e,expr(z-r)))
        return out
    return walk(s,())

# Old simultaneous carry price, including no simplification of units (as in paper).
def old(s,digits,V):
    def walk(t,p):
        a=digits.get(p,0)
        if t==1:return C[a]
        c=walk(t[1],p+(0,))
        if t[0]=='+':return c+walk(t[2],p+(1,))
        b=value(t[2]);y=V[p+(0,)];price=C[a]
        if y and a>=b:price=min(price,1+C[a-b])
        return c+price+(cost(t[2]) if y else 0)
    return walk(s,())

# Independent brute force: enumerate legal offsets by value rather than DP offsets.
# This version tests normalized, sign-coherent family, no append, with no radius
# restriction at internal nodes. Values bounded by the root target, as all are positive.
def brute_normalized(s,digits,V,M):
    def walk(t,p):
        a=digits.get(p,0);v=V[p];out={}
        def put(n,c):
            if 0<=n<=M:out[n]=min(out.get(n,10**9),c)
        if t==1:
            for n in range(M+1):put(n,C[n])
        elif t[0]=='+':
            A=walk(t[1],p+(0,));B=walk(t[2],p+(1,))
            for x,c in A.items():
                for y,d in B.items():
                    if (x-V[p+(0,)])*(y-V[p+(1,)])>=0:put(x+y,c+d)
        else:
            A=walk(t[1],p+(0,));b=value(t[2]);tau=cost(t[2])
            for x,c in A.items():
                for r in range(2*b-1):put(b*x+r,C[r]+(0 if not x else tau+(c if x>1 else 0)))
        # zero deletion is free; in theorem normalization at zero requires recursive
        # zero witness (always exists since each child can be zeroed coherently).
        put(0,0);return out
    return walk(s,())

# Period compression: partition integer start positions at leaf boundaries and
# translated boundaries, isolate the boundary starts themselves. Inside each cell,
# changes in the two partial lengths are +1/-1, or the window is entirely one leaf.
def cells(s,H,R):
    N,leaves,ctx=describe(s);starts=[];z=0
    for p,w,anc in leaves:starts.append(z);z+=w
    cuts={0,N}
    for z in starts:
        for x in (z,(z-H)%N):cuts.add(x);cuts.add(x+1)
    cuts=sorted(cuts)
    # Detect the variable paths by locating the boundary leaves; singleton cells need no compression.
    from bisect import bisect_right
    for lo,hi in zip(cuts,cuts[1:]):
        if hi-lo<=1:yield lo,hi,1;continue
        i=bisect_right(starts,lo)-1;j=bisect_right(starts,(lo+H)%N)-1
        # Same lifted leaf: no variable partial lengths. Wrap case with same leaf has two.
        same=i==j and lo+H<N
        if same:yield lo,hi,1;continue
        P=lcm(leaves[i][1],leaves[j][1]);d0,V0=baseline(s,H,lo,(N,leaves,ctx));d1,V1=baseline(s,H,hi-1,(N,leaves,ctx))
        # one variable boundary in a node: baseline is monotone, split at small-value thresholds
        pi,pj=leaves[i][0],leaves[j][0];sub={lo,hi}
        for p in V0:
            left=pi[:len(p)]==p;right=pj[:len(p)]==p
            if left==right:continue
            if V0[p]==V1[p]:continue
            inc=V0[p]<V1[p]
            for k in range(1,R+3):
                if not min(V0[p],V1[p])<k<=max(V0[p],V1[p]):continue
                a,b=lo,hi
                while a<b:
                    m=(a+b)//2;_,v=baseline(s,H,m,(N,leaves,ctx))
                    if (v[p]>=k)==inc:b=m
                    else:a=m+1
                sub.add(a)
        sub=sorted(sub)
        for a,b in zip(sub,sub[1:]):yield a,b,P

if __name__=='__main__':
    rng=Random(20261213);cases=windows=strict=deeper=more2=more4=normchecks=periodchecks=0;largest=(0,None);first=None;firstdeep=None;maxneg=(0,None)
    for n in range(2,131):
        for _ in range(2):
            s=pick(optimal(n,rng),rng);N,ls,ctx=describe(s)
            Hs=[h for h in range(1,n) if n%h==0]
            Hs.append(rng.randrange(1,n))
            for H in Hs:
                oldsum=newsum=one=two=four=0;vals=[]
                for x in range(n):
                    d,V=baseline(s,H,x,(N,ls,ctx));o=old(s,d,V)
                    f0=profile(s,d,V,0);f1=profile(s,d,V,1);f2=profile(s,d,V,2)
                    z0=ev(f0[0])[1];z1=ev(f1[0])[1];z2=ev(f2[0])[1]
                    assert C[H]<=z2<=z1<=min(z0,o) and ev(f2[0])[0]==H
                    windows+=1;strict+=z2<o;deeper+=z1<z0;more2+=z2<z1
                    if z2<z1 and firstdeep is None:firstdeep=(n,H,x,s,o,z0,z1,z2)
                    if z1<z0 and first is None:first=(n,H,x,s,o,z0,z1,z2)
                    oldsum+=o;newsum+=z2;one+=z1;two+=z2;vals.append(z2)
                    if n<=35 and x in (0,n//2):
                        f=profile(s,d,V,2,True,True,False);b=brute_normalized(s,d,V,H+2)
                        for r in range(-2,3):
                            if H+r>=0:assert ev(f[r])[1]==b[H+r],(s,H,x,r,ev(f[r]),b[H+r]);normchecks+=1
                    if x==0 or (x==n//2 and n<=75):
                        f4=profile(s,d,V,4);z4=ev(f4[0])[1];assert C[H]<=z4<=z2;more4+=z4<z2
                        for r in (0,1):
                            if r in f2 and r+1 in f2:
                                gap=ev(f2[r+1])[1]-ev(f2[r])[1];assert gap<=1
                                if -gap>maxneg[0]:maxneg=(-gap,(n,H,x,s,r,gap))
                # Verify periodic partition predicts every value and total exactly.
                check=0;work=0
                for a,b,P in cells(s,H,2):
                    k=min(P,b-a);period=vals[a:a+k];q,r=divmod(b-a,P)
                    check+=q*sum(period)+sum(period[:r]);work+=k
                    assert all(vals[x]==vals[a+(x-a)%P] for x in range(a,b))
                assert check==newsum;periodchecks+=1
                assert oldsum==closed(s,H)-sum(symbolic(s,H).values())
                cases+=1
                if (oldsum-newsum)/n>largest[0]:largest=((oldsum-newsum)/n,(n,H,s,oldsum,newsum))
    print('cut / target cases:',cases)
    print('explicit reconstructed windows:',windows)
    print('R=2 strict over old local carry rule:',strict)
    print('R=1 strict over R=0 (merging and unit simplification):',deeper)
    print('R=2 strict over R=1:',more2)
    print('sampled R=4 strict over R=2:',more4)
    print('unbounded normalized coherent brute force comparisons:',normchecks)
    print('periodic cell aggregate checks:',periodchecks)
    print('first R=1 gain:',first)
    print('first R=2 gain:',firstdeep)
    print('largest mean gain over old:',largest)
    print('largest observed negative incremental cost:',maxneg)
    print('cascade family (t, old mean excess numerator over 2t, denominator, R=1 mean cost):')
    for t in range(1,10):
        s=('+',1,1)
        for _ in range(t):s=('m',s,('+',1,1))
        H=2**t;N=2*H;desc=describe(s);assert desc[0]==N
        o=0;z=0
        for x in range(N):
            d,V=baseline(s,H,x,desc);p=old(s,d,V);v=ev(profile(s,d,V,1)[0])[1]
            a=x%H
            pred=2*t+1 if not a else max(2*t,3*t-((a&-a).bit_length()-1)-2)
            assert p==pred and v<=2*t,(t,x,p,pred,v)
            if H<=LIMIT:assert v==C[H]==2*t
            o+=p;z+=v
        assert o-2*t*N==2*((t-3)*H+5)
        print(t,(o-2*t*N)//2,H,z/N)
    print('general radix cascade family (b,t, old mean excess numerator over t*C(b), denominator, R=1 mean cost):')
    for b in (3,4,5,7):
        tau=C[b];c=C[b-1]
        for t in range(1,5):
            s=('+',1,1)
            for _ in range(t):s=('m',s,E[b])
            H=b**t;N=2*H;desc=describe(s);o=z=0
            for x in range(N):
                d,V=baseline(s,H,x,desc);p=old(s,d,V);v=ev(profile(s,d,V,1)[0])[1]
                a=x%H
                if a==0:pred=t*tau+1
                else:
                    j=0
                    while a%b==0:a//=b;j+=1
                    pred=t*tau if j==t-1 else (t-1)*tau+1+(t-j-1)*c
                assert p==pred and v<=t*tau,(b,t,x,p,pred,v)
                o+=p;z+=v
            ex=1+(b-1)*sum(b**j*(1-tau+j*c) for j in range(1,t))
            assert o-t*tau*N==2*ex
            print(b,t,ex,H,z/N)

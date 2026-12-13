"""All-cut signed window profile: compare geometry DP with exhaustive cut enumeration.
Requires verify_contextual_increment_spectra.py and its two earlier dependencies.
Python 3. The comparison uses the same constructive prices in both algorithms.
"""
from functools import lru_cache
from random import Random
from math import lcm
from verify_digit_context_averaging import value,cost,optimal,cuts
from verify_contextual_increment_spectra import baseline,profile,ev,expr,add,mul,C
from verify_hierarchical_context_carries import random_tree


def geometry(t,H,x,R=2, coherent=False, normalized=False, append=True, details=False):
    N=value(t);assert 0<H<N and 0<=x<N
    intervals=[(x,min(N,x+H))]
    if x+H>N: intervals.insert(0,(0,x+H-N))
    def intersect(A,S):
        return tuple((max(A,a),min(A+S,b)) for a,b in intervals if max(A,a)<min(A+S,b))
    def geom(T,A,u):
        I=intersect(A,u*value(T))
        ambiguous=[(a,b) for a,b in I if (a-A)%u and (b-A)%u]
        assert len(ambiguous)<=1
        return I,ambiguous[0] if ambiguous else None
    def base(A,u,I,B,bit):
        return sum((b-A)//u-((a-A+u-1)//u) if (a,b)==B and bit==1 else (b-a)//u for a,b in I)
    # A profile state stores the witness, the selected affine cut, and the baseline.
    # The witness only needs one cut per state. Structural children have disjoint slots.
    count=0
    def walk(T,A,u):
        nonlocal count
        I,B=geom(T,A,u);out={}
        def v(bit):return base(A,u,I,B,bit)
        def put(bit,r,e,s):
            if abs(r)>R or v(bit)+r<0:return
            assert ev(e)[0]==v(bit)+r
            k=(bit,r)
            if k not in out or ev(e)[1]<ev(out[k][0])[1]:out[k]=(e,s)
        if T==1:
            for r in range(-R,R+1):
                if v(0)+r>=0:put(0,r,expr(v(0)+r),1)
        else:
            op,Y,Z=T
            if op=='+':
                mid=A+u*value(Y)
                Yp,YI,YB=walk(Y,A,u);Zp,ZI,ZB=walk(Z,mid,u)
                for (b1,p),(e,s) in Yp.items():
                    for (b2,q),(f,t) in Zp.items():
                        if coherent and p*q<0:continue
                        bit=0
                        if B:
                            if B[0]<mid<B[1]:bit=1
                            elif B[1]<=mid:
                                assert YB==B;bit=b1
                            else:
                                assert ZB==B;bit=b2
                        assert v(bit)==base(A,u,YI,YB,b1)+base(mid,u,ZI,ZB,b2)
                        put(bit,p+q,add(e,f),('+',s,t))
            else:
                for Y,Z in [(Y,Z),(Z,Y)]:
                    b=value(Z);P,J,Q=walk(Y,A,u*b)
                    if B:assert Q==B
                    for (k,p),(e,s) in P.items():
                        bit=k if B else 0
                        y=base(A,u*b,J,Q,k);a=v(bit)-b*y
                        assert 0<=a<=2*b-2,(T,A,u,I,B,J,Q,k,a)
                        for r in range(-R,R+1):
                            d=a+r-b*p
                            if d<0 or (normalized and d>2*b-2):continue
                            put(bit,r,add(mul(Z,e),expr(d)),('m',s,Z))
        # Zero deletion does not remove the need for a feasible cut of this type.
        # Each feasible type has a structural state at offset zero: merge baseline digits.
        for bit in {k[0] for k in out}:
            assert (bit,0) in out
            if v(bit)<=R:put(bit,-v(bit),0,out[(bit,0)][1])
        if append and not normalized:
            # Exact C0 is subadditive for these small offsets. For arbitrary prices,
            # process offsets in increasing order instead of taking a snapshot.
            for r in range(-R,R+1):
                for bit in {k[0] for k in out}:
                    for z in range(-R,r):
                        if (bit,z) in out:
                            e,s=out[bit,z];put(bit,r,add(e,expr(r-z)),s)
        assert len(out)<=2*(2*R+1)
        count+=len(out)
        return out,I,B
    P,I,B=walk(t,0,1);assert B is None
    result={r:(e,s) for (k,r),(e,s) in P.items()}
    return (result,count) if details else result


def explicit(T,H,x,R,ss=None,coherent=False,normalized=False,append=True):
    ss=ss or cuts(T);ans={}
    for s in ss:
        d,V=baseline(s,H,x)
        for r,e in profile(s,d,V,R,coherent,normalized,append).items():
            ans[r]=min(ans.get(r,10**9),ev(e)[1])
    return ans



def all_window_cells(T,H,R):
    """Partition start range; periodicity holds for every optimized offset cost."""
    N=value(T);layout=[]
    def walk(t,A,u):
        S=u*value(t);layout.append((A,A+S,u))
        if t==1:return
        op,a,b=t
        if op=='+':walk(a,A,u);walk(b,A+u*value(a),u)
        else:walk(a,A,u*value(b));walk(b,A,u*value(a))
    walk(T,0,1)
    events={0,N}
    for A,B,u in layout:
        for edge in (A,B):
            for z in (edge%N,(edge-H)%N):events.update((z,z+1))
    events=sorted(events)
    def overlap(A,B,x):
        return max(0,min(B,x+H,N)-max(A,x))+max(0,min(B,x+H-N)-A)
    for lo,hi in zip(events,events[1:]):
        if hi-lo<=1:yield lo,hi,1;continue
        p=(lo+H)%N;P=1;sub={lo,hi}
        for A,B,u in layout:
            left=A<lo<B;right=A<p<B
            if left or right:P=lcm(P,u)
            if left==right:continue
            # Only one moving boundary: unique baseline, monotone in this cell.
            a=overlap(A,B,lo)//u;b=overlap(A,B,hi-1)//u
            if a==b:continue
            inc=a<b
            for k in range(1,R+3):
                if not min(a,b)<k<=max(a,b):continue
                c,d=lo,hi
                while c<d:
                    m=(c+d)//2
                    if (overlap(A,B,m)//u>=k)==inc:d=m
                    else:c=m+1
                sub.add(c)
        sub=sorted(sub)
        for a,b in zip(sub,sub[1:]):yield a,b,P

def main():
    rng=Random(20261213);cases=windows=states=coherent_checks=adaptive_strict=arbitrary=0
    best=(0,None);maxcuts=0;first=None;witness_checks=0;period_checks=0;period_evals=0
    for n in range(2,56):
        for _ in range(1):
            T=optimal(n,rng);ss=cuts(T);maxcuts=max(maxcuts,len(ss))
            for H in sorted({n//2, rng.randrange(1,n)}):
                R=2
                totals=[0]*len(ss);adaptive=0;allprofiles=[]
                for x in range(n):
                    got,count=geometry(T,H,x,R,details=True)
                    want={}
                    for i,s in enumerate(ss):
                        d,V=baseline(s,H,x);pr=profile(s,d,V,R)
                        totals[i]+=ev(pr[0])[1]
                        for r,e in pr.items():want[r]=min(want.get(r,10**9),ev(e)[1])
                    assert {r:ev(e)[1] for r,(e,s) in got.items()}==want,(T,H,x,want,got)
                    for r,(e,s) in got.items():
                        assert ev(e)[0]==H+r and ev(e)[1]>=C[H+r]
                        assert s in ss
                        d,V=baseline(s,H,x);assert ev(profile(s,d,V,R)[r])[1]==ev(e)[1]
                        witness_checks+=1
                    allprofiles.append(tuple(sorted(want.items())))
                    windows+=1;states+=count;adaptive+=ev(got[0][0])[1]
                    if n<=35 and x in (0,n//2,n-1):
                        z=geometry(T,H,x,R,True,True,False)
                        zz=explicit(T,H,x,R,ss,True,True,False)
                        assert {r:ev(e)[1] for r,(e,s) in z.items()}==zz
                        coherent_checks+=1
                period_sum=0
                for a,b,P in all_window_cells(T,H,R):
                    k=min(P,b-a);period=allprofiles[a:a+k]
                    assert all(allprofiles[x]==period[(x-a)%P] for x in range(a,b))
                    q,r=divmod(b-a,P)
                    period_sum+=q*sum(dict(z)[0] for z in period)+sum(dict(z)[0] for z in period[:r])
                    period_evals+=k
                assert period_sum==adaptive;period_checks+=1
                fixed=min(totals);assert adaptive<=fixed
                if adaptive<fixed:
                    adaptive_strict+=1
                    if first is None:first=(n,H,T,adaptive,fixed)
                if (fixed-adaptive)/n>best[0]:best=((fixed-adaptive)/n,(n,H,T,adaptive,fixed))
                cases+=1
    for _ in range(150):
        T=random_tree(rng.randrange(2,13),rng);n=value(T)
        H=rng.randrange(1,n);x=rng.randrange(n);R=rng.choice([0,1,2,4]);ss=cuts(T)
        got=geometry(T,H,x,R);want=explicit(T,H,x,R,ss)
        assert {r:ev(e)[1] for r,(e,s) in got.items()}==want
        arbitrary+=1
    print('optimal display / target cases:',cases)
    print('all-cut window comparisons:',windows)
    print('stored state counts summed:',states)
    print('root offset witness replays:',witness_checks)
    print('normalized coherent comparisons:',coherent_checks)
    print('arbitrary reduced display comparisons:',arbitrary)
    print('all-cut periodic aggregate comparisons:',period_checks)
    print('period sample evaluations versus explicit windows:',period_evals,windows)
    print('maximum exhaustive cut count:',maxcuts)
    print('strict adaptive-mean improvements:',adaptive_strict)
    print('first strict adaptive example (N,H,T,adaptive numerator,fixed numerator):',first)
    print('largest observed mean gain:',best)
    # A family with exponentially many distinct positional cuts: product choices
    # at independent summands. Do not enumerate those cuts.
    b=('*',('+',1,1),('+',1,('+',1,1)));T=b
    for _ in range(31):T=('+',T,b)
    H=value(T)//2;x=7
    z,num=geometry(T,H,x,2,details=True)
    print('32 independent product choices: 2^32 positional cuts, N,H,R,root cost,total state entries:',value(T),H,2,ev(z[0][0])[1],num)
    print('all assertions passed')
if __name__=='__main__':main()

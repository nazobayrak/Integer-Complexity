"""Exact rational-direction compression for opposite-sign product edits.
Pure Python. No probabilistic tests or large complexity oracle. Run normally.
"""
from math import gcd, prod
from random import Random
from collections import Counter

def ceildiv(a,b): return -((-a)//b)

def cf_convergents(num,den):
    """Canonical finite CF; all reduced convergents, incl exact target."""
    h0,h1,k0,k1=0,1,1,0
    while den:
        c,num,den=num//den,den,num%den
        h0,h1=h1,c*h1+h0
        k0,k1=k1,c*k1+k0
        yield h1,k1

def lincon(c,z,m):
    """cx=z mod m; return (residue,modulus) or None."""
    g=gcd(c,m)
    if z%g: return None
    m//=g
    if m==1:return 0,1
    return (z//g)*pow(c//g,-1,m)%m,m

def crt(x,y):
    if x is None or y is None:return None
    r,m=x;s,n=y;g=gcd(m,n)
    if (s-r)%g:return None
    k=n//g
    t=0 if k==1 else ((s-r)//g)*pow(m//g,-1,k)%k
    M=m*k
    return (r+m*t)%M,M

def first_true(lo,hi,pred):
    """First true of a false-then-true predicate on [lo,hi], or hi+1."""
    l,r=lo,hi+1
    while l<r:
        m=(l+r)//2
        if pred(m):r=m
        else:l=m+1
    return l

def quadratic_intervals(W,P,L,low,high):
    """Integral l in [1,L] with low<=lW-l^2P<=high. <=2 intervals."""
    if L<1 or low>high:return []
    f=lambda l:l*(W-P*l)
    peak=max(1,min(L,(W+P)//(2*P)))
    res=[]
    for a,b,inc in ((1,peak,True),(peak+1,L,False)):
        if a>b:continue
        if inc:
            l=first_true(a,b,lambda x:f(x)>=low)
            r=first_true(a,b,lambda x:f(x)>high)-1
        else:
            l=first_true(a,b,lambda x:f(x)<=high)
            r=first_true(a,b,lambda x:f(x)<low)-1
        if l<=r:res.append((l,r))
    return res

def rays(a,b,A,q,T,D,Jmax):
    """Return all feasible primitive (t0,d0) if sufficient precision holds.
    None means the CF completeness hypothesis fails. This function does not
    certify C or enumerate shift pairs outside the specified sign/budget box.
    """
    D=min(D,b-1)
    if D<1 or T<1:return []
    E=max(A,abs(A-q*Jmax))
    # use the larger factor as the rational approximation's denominator
    if a>=b:
        if a<=2*T*(T*D+E):return None
        pairs=((v,u) for u,v in cf_convergents(b,a))
    else:
        if b<=2*D*(T*D+E):return None
        pairs=cf_convergents(a,b)
    out=[]
    for t,d in pairs:
        if not (1<=t<=T and 1<=d<=D):continue
        L=min(T//t,D//d)
        W=t*b-d*a;P=t*d
        ints=quadratic_intervals(W,P,L,A-q*Jmax,A)
        if ints:out.append((t,d,ints))
    # Any candidate in the same repair interval has |E|<=Emax, so unique ray.
    assert len(out)<=1
    return out

def compressed(a,b,A,e,f,T,D,Jmax):
    q=e*f;R=rays(a,b,A,q,T,D,Jmax)
    if R is None:return None
    out=[]
    for t,d,ints in R:
        con=crt(lincon(t,-a,e),lincon(d,b,f))
        if con is None:continue
        z,m=con
        for l,r in ints:
            first=l+(z-l)%m;last=r-(r-z)%m
            if first<=last:out.append((t,d,first,last,m))
    return out

def expand(R):
    return {(t*l,d*l) for t,d,a,b,m in R for l in range(a,b+1,m)}

def brute(a,b,A,e,f,T,D,Jmax):
    q=e*f;out=set()
    for t in range(1,T+1):
        for d in range(1,min(D,b-1)+1):
            if (a+t)%e or (b-d)%f:continue
            E=t*b-d*a-t*d
            if (A-E)%q==0 and 0<=A-E<=q*Jmax:out.add((t,d))
    return out

def integer_break(l):
    if l<=1:return l
    a,b=divmod(l,3)
    return 3**a if b==0 else (4*3**(a-1) if b==1 else 2*3**a)

def width(H,L):
    """Exact necessary width from growth of additive formula at cost <=L."""
    if L<2:return 0
    M=[integer_break(i) for i in range(L+1)]
    return max((min(M[i],H//2) for i in range(1,L) if M[L-i]*2>=H and M[i]+M[L-i]>=H),default=0)

def regress():
    rng=Random(20261213);nquad=0;nr=0;hits=0;skipped=0;ncurv=0
    for _ in range(20000):
        W=rng.randrange(-100,101);P=rng.randrange(1,30);L=rng.randrange(1,80);low=rng.randrange(-2000,100);high=low+rng.randrange(0,1500)
        ints=quadratic_intervals(W,P,L,low,high)
        assert {x for l,r in ints for x in range(l,r+1)}=={x for x in range(1,L+1) if low<=x*(W-P*x)<=high}
        nquad+=1
    for z in range(18000):
        T=rng.randrange(1,11);D=rng.randrange(1,11);Jmax=rng.randrange(0,31);e=rng.choice([1,2,3,4,6,8]);f=rng.choice([1,2,3,4,6,8]);q=e*f
        if z%2:
            # generate an actual near-ray with a known shift and small repair
            t=rng.randrange(1,T+1);d=rng.randrange(1,D+1);j=rng.randrange(Jmax+1)
            # make a+t and b-d multiples of e,f, choosing a large pair
            x=e*rng.randrange(10000,30000);y0=(d*x)//t
            y=f*max(1,round(y0/f))+f*rng.randrange(-1,2)
            a=x-t;b=y+d
            E=t*b-d*a-t*d;A=E+q*j
            if A<=0:continue
        else:
            a=rng.randrange(1,10**6);b=rng.randrange(2,10**6);A=(-a*b)%q or q
        if (A+a*b)%q:continue
        R=compressed(a,b,A,e,f,T,D,Jmax)
        if R is None:skipped+=1;continue
        B=brute(a,b,A,e,f,T,D,Jmax)
        assert expand(R)==B,(a,b,A,e,f,T,D,Jmax,R,B)
        nr+=1;hits+=bool(B)
        if R:
            t,d=R[0][:2];m=R[0][4];K=len(B);P=t*d
            assert P*m*m*((K-1)**2//4)<=q*Jmax
            for t1,d1 in B:
                assert (A-(t1*b-d1*a-t1*d1))%q==0
            ncurv+=1
    print('quadratic tests',nquad,'complete CF/CRT comparisons',nr,'nonempty',hits,'precision skips',skipped,'curvature checks',ncurv)

# Exact Lucas primality certificates. Only the search for these witnesses used
# SymPy; verification below has no third-party dependencies.
CERT = {
    3: (2, ((2, 1),)),
    5: (2, ((2, 2),)),
    7: (3, ((2, 1), (3, 1))),
    11: (2, ((2, 1), (5, 1))),
    13: (2, ((2, 2), (3, 1))),
    17: (3, ((2, 4),)),
    23: (5, ((2, 1), (11, 1))),
    31: (3, ((2, 1), (3, 1), (5, 1))),
    41: (6, ((2, 3), (5, 1))),
    43: (3, ((2, 1), (3, 1), (7, 1))),
    47: (5, ((2, 1), (23, 1))),
    71: (7, ((2, 1), (5, 1), (7, 1))),
    83: (2, ((2, 1), (41, 1))),
    193: (5, ((2, 6), (3, 1))),
    307: (5, ((2, 1), (3, 2), (17, 1))),
    569: (3, ((2, 3), (71, 1))),
    1361: (3, ((2, 4), (5, 1), (17, 1))),
    2297: (5, ((2, 3), (7, 1), (41, 1))),
    2351: (13, ((2, 1), (5, 2), (47, 1))),
    4513: (7, ((2, 5), (3, 1), (47, 1))),
    10889: (3, ((2, 3), (1361, 1))),
    15107: (2, ((2, 1), (7, 1), (13, 1), (83, 1))),
    13264529: (3, ((2, 4), (31, 1), (47, 1), (569, 1))),
    40115077: (2, ((2, 2), (3, 1), (307, 1), (10889, 1))),
    4375578271: (3, ((2, 1), (3, 1), (5, 1), (7, 1), (47, 1), (193, 1), (2297, 1))),
    37948862843: (2, ((2, 1), (11, 1), (43, 1), (40115077, 1))),
    646675035253258729: (19, ((2, 3), (3, 1), (47, 1), (15107, 1), (37948862843, 1))),
}

def verify_prime(p,seen):
    if p in seen:return
    g,fs=CERT[p]
    assert 1<g<p and prod(r**j for r,j in fs)==p-1
    assert len({r for r,j in fs})==len(fs)
    for r,j in fs:
        assert 2<=r<p and j>=1
        verify_prime(r,seen)
        assert gcd(pow(g,(p-1)//r,p)-1,p)==1
    assert pow(g,p-1,p)==1
    seen.add(p)

def adaptive_radius(a,b,A,q,Jmax):
    E=max(A,abs(A-q*Jmax))
    def ok(S):
        D=min(S,b-1)
        precision=(a>2*S*(S*D+E)) if a>=b else (b>2*D*(S*D+E))
        return precision and (a+1)*(b-D)>q*Jmax
    lo,hi=0,max(a,b)+1
    assert ok(lo) and not ok(hi)
    while hi-lo>1:
        mid=(hi+lo)//2
        if ok(mid):lo=mid
        else:hi=mid
    return lo

def frontier():
    k=141;N=2**k;A=1
    ps=[7,2351,4513,13264529,4375578271,646675035253258729]
    seen={2}
    for p in ps:verify_prime(p,seen)
    assert len(seen)==28 and prod(ps)==N-A and len(set(ps))==6
    pairs=set()
    for mask in range(1,(1<<len(ps))-1):
        a=prod(p for i,p in enumerate(ps) if mask>>i&1);b=(N-A)//a
        pairs.add(tuple(sorted((a,b))))
    assert len(pairs)==31
    print('Lucas certificate primes',len(seen),'binary partitions',len(pairs))
    for adaptive in (False,True):
        stats=Counter();radii=[];matches=[];pre=[]
        for pair in sorted(pairs):
            for a,b in [pair,pair[::-1]]:
                for h in range(1,41):
                    q=2**h;H=N//q;m=k-h;Jmax=width(H,2*m-1)
                    T=D=adaptive_radius(a,b,A,q,Jmax) if adaptive else 2**23
                    radii.append(T);DD=min(D,b-1)
                    stats['oriented_pair_scale']+=1
                    assert (a+1)*(b-DD)>q*Jmax # product cannot be small summand
                    R=rays(a,b,A,q,T,D,Jmax)
                    assert R is not None # precision verified, not presumed
                    if not R:stats['no_ray']+=1;continue
                    stats['ray_before_congruence']+=1
                    pre.append((a,b,h,R,Jmax))
                    for i in range(h+1):
                        C=compressed(a,b,A,2**i,2**(h-i),T,D,Jmax)
                        assert C is not None
                        if C:
                            stats['feasible_allocation']+=1;matches.append((a,b,h,i,C,Jmax))
        assert not matches and stats['no_ray']==2479 and stats['ray_before_congruence']==1
        print('k=141 unit exterior, h=1..40, adaptive',adaptive,'radius min/max',min(radii),max(radii))
        print(dict(stats),'pre-congruence',pre,'feasible',matches)
    # A nonempty sanity case from the canonical pair at even exponent.
    k=80;N=2**k;a=2**40+1;b=2**40-1;A=1
    for h in range(1,11):
        q=2**h;H=N//q
        R=compressed(a,b,A,q,1,2**12,2**12,q)
        assert R is not None and (q-1,q-1) in expand(R)
        t=d=q-1;J=(A-(t*b-d*a-t*d))//q
        assert J==q
    print('canonical pair controls: even k=80, h=1..10, shift q-1 repair q retained')

if __name__=='__main__':regress();frontier()


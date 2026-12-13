from functools import cache
from fractions import Fraction
from math import gcd
from collections import Counter, defaultdict
from itertools import combinations
ONE=('1',)
def add(a,b): return ('+',*sorted((a,b)))
def mul(*xs):
    factors=[]
    for x in xs:
        if x==ONE: continue
        factors.extend(x[1:] if x[0]=='*' else [x])
    if not factors:return ONE
    if len(factors)==1:return factors[0]
    return ('*',*sorted(factors))
B=add(ONE,ONE)
@cache
def inv(t):
    if t==ONE:return 1,0,0,1,0 # N,d,rho,L,q
    if t[0]=='*':
        N,d,r,L,q=1,0,0,0,0
        for u in t[1:]:
            n,e,s,l,k=inv(u); N*=n;d+=e;r+=s;L+=l;q+=k
        return N,d,r,L,q
    a,b=map(inv,t[1:]);n,d,r,L,q=a;m,e,s,J,k=b
    return n+m,d+e+1,(0 if (n+m)%2 else 1 if n%2 else min(r,s)),L+J,q+k+(t!=B)
def E(t):
    n,d,r,_,_=inv(t);return ((1<<d)-n)//(1<<r)
def p(t):
    n,d,*_=inv(t);return Fraction(n,1<<d)
def pretty(t):
    if t==ONE:return '1'
    if t==B:return 'B'
    if t[0]=='+':return '('+'+'.join(map(pretty,t[1:]))+')'
    return '*'.join(map(pretty,t[1:]))
@cache
def by_d(d):
    if not d:return (ONE,)
    s=set()
    for i in range(d):
        for a in by_d(i):
            for b in by_d(d-i-1):s.add(add(a,b))
    for i in range(1,d):
        for a in by_d(i):
            for b in by_d(d-i):s.add(mul(a,b))
    return tuple(sorted(s))
def cores_E(K):
    b=(2*K+1).bit_length()-1
    children=[t for i in range(b+1) for t in by_d(i)]
    factors=sorted({add(a,b) for i,a in enumerate(children) for b in children[i:] if 0<E(add(a,b))<=K})
    out=set()
    def rec(t,start):
        for i in range(start,len(factors)):
            u=mul(t,factors[i]);
            if E(u)<=K:out.add(u);rec(u,i)
    rec(ONE,0)
    return factors,out
@cache
def by_n(n):
    if n==1:return (ONE,)
    s=set()
    for i in range(1,n):
        for a in by_n(i):
            for b in by_n(n-i):s.add(add(a,b))
    for i in range(2,n):
        if n%i==0:
            for a in by_n(i):
                for b in by_n(n//i):s.add(mul(a,b))
    return tuple(sorted(s))
def small_cores():
    children=[t for i in range(1,7) for t in by_n(i)]
    factors=sorted({add(a,b) for i,a in enumerate(children) for b in children[i:] if add(a,b)!=B and p(add(a,b))>=Fraction(1,4)})
    out={ONE}
    def rec(t,start):
        for i in range(start,len(factors)):
            u=mul(t,factors[i]);
            if p(u)>=Fraction(1,4):out.add(u);rec(u,i)
    rec(ONE,0)
    return factors,out
if __name__=='__main__':
    f,c=cores_E(32);print('dimension counts', [len(by_d(i)) for i in range(7)])
    print('deficit factors, cores',len(f),len(c));
    for k in range(1,33):print(k, ', '.join(pretty(t) for t in sorted(c) if E(t)==k) or '-')
    N=max(inv(t)[0] for t in c); C=[0]+[1]*N
    for n in range(2,N+1):C[n]=min([C[i]+C[n-i] for i in range(1,n//2+1)]+[C[i]+C[n//i] for i in range(2,int(n**.5)+1) if n%i==0])
    print('optimal cores',sum(C[inv(t)[0]]==inv(t)[3] for t in c))
    f,c=small_cores();print('small factors, cores',len(f),len(c),Counter(inv(t)[4] for t in c));
    for q in range(5):print('q',q, ', '.join(pretty(t)+' '+str(p(t)) for t in sorted(c) if inv(t)[4]==q))

# Independent affine geometry check: expand distinct leaf labels, then enumerate
# subspaces of the intrinsic affine hull via bit-vector Gaussian elimination.
from itertools import product
@cache
def subspaces(d):
    levels=[{frozenset({0})}]
    for r in range(d):
        levels.append({H|frozenset(x^v for x in H) for H in levels[-1] for v in range(1,1<<d) if v not in H})
    return levels

def support(t):
    if t==ONE:return {1},1
    if t[0]=='+':
        (a,l),(b,m)=map(support,t[1:]);return a|{x<<l for x in b},l+m
    a,l={0},0
    for u in t[1:]:
        b,m=support(u);a={x|(y<<l) for x in a for y in b};l+=m
    return a,l

def intrinsic(t):
    S,L=support(t); base=min(S); S={x^base for x in S}; mapping={0:0};d=0
    for x in sorted(S):
        if x not in mapping:
            mapping.update({x^y:z|(1<<d) for y,z in list(mapping.items())});d+=1
    return frozenset(mapping[x] for x in S),d

@cache
def profile(t):
    if t==ONE:return (1,)
    if t[0]=='*':
        a=(1,)
        for x in t[1:]:
            b=profile(x);a=tuple(max(a[i]*b[k-i] for i in range(len(a)) if 0<=k-i<len(b)) for k in range(len(a)+len(b)-1))
        return a
    a,b=map(profile,t[1:]);d=len(a)+len(b)-1
    return tuple(max([a[min(k,len(a)-1)],b[min(k,len(b)-1)]]+[a[i]+b[j] for i in range(len(a)) for j in range(len(b)) if i+j+1<=k]) for k in range(d+1))

def check_geometry(max_d=5):
    trees=sections=0
    for d in range(max_d+1):
        for t in by_d(d):
            S,e=intrinsic(t);assert e==d
            N,_,rho,*_=inv(t);assert N==len(S)
            # independent direct signed evaluation via Walsh transform
            g=0
            for h in range(1<<d):g=gcd(g,abs(sum((-1)**((h&x).bit_count()%2) for x in S)))
            assert g==1<<rho
            m=[];gs=[]
            for k,Hs in enumerate(subspaces(d)):
                mx=gg=0
                for H in Hs:
                    remaining=set(range(1<<d))
                    while remaining:
                        x=min(remaining);F={x^y for y in H};remaining-=F
                        n=len(F&S);mx=max(mx,n);gg=gcd(gg,n);sections+=1
                m.append(mx);gs.append(gg)
            assert tuple(m)==profile(t),(t,m,profile(t))
            assert all(gs[d-r]==2**max(rho-r,0) for r in range(1,d+1))
            trees+=1
    return trees,sections

if __name__=='__main__':print('independent affine checks (d<=5):',check_geometry())

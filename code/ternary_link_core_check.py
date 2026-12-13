from fractions import Fraction as F
from math import isqrt,log
N=4000
C=[0]*(N+1); C[1]=1
# states (j,jplus,tau,pi,B,B5); j is maximum # K3 components in a link graph;
# jplus same for nonempty face; tau/pi minimum face size for ternary facet count.
S=[{} for _ in range(N+1)];S[1][(0,0,0,1,0,0)]=0
E=F(9,8); c=F(6,5)**3; d=F(3)*F(6,7)**3
# Compare 3^(2 delta) to 3^(twice charge). cprime=c/E^(3/2).
checks=0; strict=0; maxgain=(-1,None); example=None; eq=0
for n in range(2,N+1):
    roots=[(a,n-a,False) for a in range(1,n//2+1)]
    roots += [(a,n//a,True) for a in range(2,isqrt(n)+1) if n%a==0]
    C[n]=min(C[a]+C[b] for a,b,_ in roots)
    for a,b,p in roots:
        if C[a]+C[b]!=C[n] or (n==4 and not p): continue
        for (ja,ka,ta,pa,ba,fa),beta_a in S[a].items():
            for (jb,kb,tb,pb,bb,fb),beta_b in S[b].items():
                if p:
                    j=ja+jb; k=max(ka+jb,ja+kb); t=ta+tb; v=min(pa+tb,ta+pb)
                else:
                    k=max(ka,kb); j=1 if n==3 else k
                    v=min(pa,pb); t=0 if n==3 else v
                B=ba+bb+int(not p and n>=5); B5=fa+fb+int(not p and n==5)
                R=C[n]-3*j
                beta=beta_a*beta_b if p else beta_a+beta_b+1
                assert beta>=2**j
                if not p and n!=3 and j>0: assert beta>=2**j+1
                assert R>=2*t
                assert j-k in (0,1)
                z=F(3**C[n],n**3)**2
                # delta >= eps R/2 + (c-3eps/2)*B5+c*(B-B5)
                new=E**(R-3*B5)*c**(2*B)
                old=E**(2*t)*c**(2*B5)*d**(2*(B-B5))
                assert z>=new,(n,a,b,p,(j,k,t,v,B,B5),z,new)
                assert z>=old
                checks+=1
                if z==E**(R-3*B)*c**(2*B):
                    eq+=1
                    q=n
                    for prime in (2,3,5):
                        while q%prime==0:q//=prime
                    assert q==1
                if new>old:
                    strict+=1
                    gain=log(float(new/old),3)/2
                    if example is None: example=(n,C[n],a,b,p,j,k,t,B,B5,R)
                    if gain>maxgain[0]: maxgain=(gain,(n,C[n],a,b,p,j,k,t,B,B5,R))
                state=(j,k,t,v,B,B5)
                S[n][state]=min(S[n].get(state,beta),beta)
print('N',N,'transitions',checks,'distinct states',sum(map(len,S)),'max states',max(map(len,S)))
print('new stratified budget strictly stronger transitions',strict,'first example',example,'max gain',maxgain)
print('equality transitions for unstratified bound',eq)
# exact integer cap on R for root-specific disallowed budgets, using root-only price.
# unit charge q(n)-eps/2 (assuming n-1 nonternary), nonunit >= min charge
# at a=2 b=n-2: h(n)-1.5 eps if b ternary, and >= this or generic lower from a>=3.
Q=(2**141-1)//7
for n,L,root in [(2**141,281,True),(Q,274,True),(Q-1,273,False),(Q-2,272,False)]:
    q=3*F(n-1,n)**3
    h=F(2*(n-2),n)**3
    h3=F(3*(n-3),n)**3
    # unit b not ternary; a=2 and a=3 exact size; a>=4 general lower 2-4.5 eps
    b=n-1
    while b%3==0:b//=3
    price=min(F(81)/E**9,q*q/(E**4 if b==1 else E),h*h/E**3,h3*h3/E**6) if root else F(1)
    # If no non-5 gate, tree is product of 2,3,5 blocks.
    x=n
    for p in (2,3,5):
        while x%p==0:x//=p
    if not root and x!=1: price=c*c
    j=next(j for j in range(L//3+1) if F(3**L,n**3)**2>=E**(L-3*j)*price)
    print('target',n,'budget',L,'min retained triples',j,'min retained vertices',3*j,'max removed at cap',L-3*j)

# Independent graph check for one normalized optimal display for each n<=100.
# Closed-neighborhood deletion, connected components, and clique adjacency checked directly.
G=[None]*101;G[1]=[0]
for n in range(2,101):
    roots=[(a,n-a,False) for a in range(1,n//2+1)]+[(a,n//a,True) for a in range(2,isqrt(n)+1) if n%a==0]
    a,b,p=next((a,b,p) for a,b,p in roots if C[a]+C[b]==C[n] and not (n==4 and not p))
    A,B=G[a],G[b]; m,k=len(A),len(B)
    G[n]=[v if p else v|(((1<<k)-1)<<m) for v in A]+[(v<<m) if p else (v<<m)|((1<<m)-1) for v in B]
checked=0
for n in range(1,101):
    g=G[n]; m=len(g); full=(1<<m)-1; js=[-1,-1]
    for s in range(1<<m):
        near=0
        for i in range(m):
            if s>>i&1:near|=g[i]
        if s&near: continue
        rem=full&~(s|near); r=rem; count=0
        while r:
            i=(r&-r).bit_length()-1; comp=(g[i]&rem)|(1<<i)
            if comp.bit_count()!=3 or any(((g[j]&rem)|(1<<j))!=comp for j in range(m) if comp>>j&1): break
            r&=~comp;count+=1
        if not r:
            js[0]=max(js[0],count)
            if s:js[1]=max(js[1],count)
    assert tuple(js) in {(x[0],x[1]) for x in S[n]},(n,js)
    checked+=1
print('independent explicit graph link checks',checked)

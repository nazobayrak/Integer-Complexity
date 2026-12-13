from math import gcd,lcm
from itertools import combinations,product
from functools import lru_cache
from sympy import primerange, n_order

def vp(n,p):
    z=0
    while n%p==0:
        z+=1;n//=p
    return z

def crt(a,m,b,n):
    g=gcd(m,n)
    if (b-a)%g:return None
    q=n//g
    return (a+m*((b-a)//g*pow(m//g,-1,q)%q))%(m*q) if q>1 else a%m

P=list(primerange(5,100))
r={p:int(n_order(3,p)) for p in P}
e={p:vp(3**r[p]-1,p) for p in P}
E={p:e[p]+max(0,max(vp(r[q],p) for q in P if q!=p)-vp(r[p],p)) for p in P}
R={p:int(n_order(3,p**E[p])) for p in P}
M={p:gcd(R[p],lcm(*(R[q] for q in P if q!=p))) for p in P}
for p,q in combinations(P,2):
    assert gcd(R[p],R[q])==gcd(R[p]*p**4,R[q]*q**4)
Y=sorted(set([2**a for a in range(10)]+[5*2**a for a in range(4)]+[7*2**a for a in range(3)]+[13,19]))
# One-variable polynomial y*x+1, and x+2.
forms=[(y,1) for y in Y]+[(1,2)]
lin={p:[] for p in P}; roots={}
for p in P:
    mod=p**E[p]; pw=[pow(3,i,mod) for i in range(R[p])]; rev={v:i for i,v in enumerate(pw)}
    for a,c in forms:
        v=(-c*pow(a,-1,mod))%mod if a%p else -1
        lin[p].append(rev.get(v))
    # (1+3^a)3^b+1; project away private exponent coordinates
    roots[p]=sorted({(i%M[p],rev[-pow((1+x)%mod,-1,mod)%mod]%M[p]) for i,x in enumerate(pw) if (1+x)%p and -pow((1+x)%mod,-1,mod)%mod in rev})

@lru_cache(None)
def variable(S):
    # Remove prime-specific residue coordinates not shared within this subset.
    local={p:gcd(M[p],lcm(*(M[q] for q in S if q!=p))) for p in S}
    choices={p:sorted({(a%local[p],b%local[p]) for a,b in roots[p]}) for p in S}
    S=sorted(S,key=lambda p:len(choices[p]))
    def dfs(i,a,b,m):
        if i==len(S):return (a,b,m)
        p=S[i]; n=local[p]; g=gcd(m,n)
        for x,y in choices[p]:
            if (a-x)%g or (b-y)%g:continue
            aa=crt(a,m,x,n); bb=crt(b,m,y,n)
            ans=dfs(i+1,aa,bb,lcm(m,n))
            if ans is not None:return ans
        return None
    return dfs(0,0,0,1)

@lru_cache(None)
def feasible(S):
    # Product of at most two defect-one atoms, each a same-v2 order class.
    classes={vp(r[p],2) for p in S}
    if 0 not in classes and len(classes)<=2:return ('partition',tuple(sorted(classes)))
    for i,form in enumerate(forms):
        if any(lin[p][i] is None for p in S):continue
        if all((lin[p][i]-lin[q][i])%gcd(R[p],R[q])==0 for p,q in combinations(S,2)):
            return ('linear',form)
    z=variable(S)
    if z is not None:return ('two-variable',z)
    return None

print('primes',P,'constant cores',Y,'shared moduli',M)
print('Wieferich exceptions',{p:e[p] for p in P if e[p]>1})
print('five-prime witness from XIX',feasible((23,31,59,79,83)))
# Every minimal obstruction of size <= 6: a set is minimal iff all one-deletions feasible.
# Enumerate level-wise from feasible sets only.
front={()}; counts={}; examples={}
for k in range(1,7):
    next_front=set(); bad=[]
    for S in combinations(P,k):
        if k>1 and any(S[:i]+S[i+1:] not in front for i in range(k)):continue
        if feasible(S) is None:bad.append(S)
        else:next_front.add(S)
    counts[k]=len(bad); examples[k]=bad[:3]; front=next_front
    print('size',k,'minimal obstructions',len(bad),'examples',bad[:3],'eligible feasible',len(front),flush=True)
    if bad:
        S=bad[0]
        print('deletion certificates',[(p,feasible(tuple(q for q in S if q!=p))) for p in S],flush=True)
print('completed',counts)

# Exact threshold of the earlier five-prime obstruction. Exhaust all fixed
# core families, then the increasing-defect sequence y=1+3^a.
S=(23,31,59,79,83)
assert len({vp(r[p],2) for p in S})>2 or any(vp(r[p],2)==0 for p in S)
assert not any(all(lin[p][i] is not None for p in S) and all((lin[p][i]-lin[q][i])%gcd(R[p],R[q])==0 for p,q in combinations(S,2)) for i in range(len(forms)))
rev={p:{pow(3,i,p**E[p]):i for i in range(R[p])} for p in S}
for a in range(1,64):
    b={}
    for p in S:
        mod=p**E[p]; x=(1+pow(3,a,mod))%mod
        if x%p==0 or -pow(x,-1,mod)%mod not in rev[p]:break
        b[p]=rev[p][-pow(x,-1,mod)%mod]
    else:
        if all((b[p]-b[q])%gcd(R[p],R[q])==0 for p,q in combinations(S,2)):
            print('first compatible a',a, 'local certificates (p,E,R,b)',[(p,E[p],R[p],b[p]) for p in S]);break
else:raise AssertionError('no compatible exponent')
assert a==63
bb=0; mm=1
for p in S:
    bb=crt(bb,mm,b[p],R[p]);mm=lcm(mm,R[p])
assert all(((1+pow(3,a,p**E[p]))*pow(3,bb,p**E[p])+1)%p**E[p]==0 for p in S)
print('combined b',bb,'mod',mm)
# independently recompute full local root constraints for the new five-prime
# witness and compare the shared-coordinate CSP with full CRT backtracking.
S=(17,19,29,37,67)
assert feasible(S) is None
assert all(feasible(tuple(q for q in S if q!=p)) is not None for p in S)
full={}
for p in S:
    mod=p**E[p]; vals=[pow(3,i,mod) for i in range(R[p])]
    full[p]=[(i,j) for i,x in enumerate(vals) for j,y in enumerate(vals) if ((x+1)*y+1)%mod==0]
def direct(S,a=0,b=0,m=1):
    if not S:return True
    p,*rest=S;n=R[p];g=gcd(m,n)
    return any(direct(rest,crt(a,m,x,n),crt(b,m,y,n),lcm(m,n)) for x,y in full[p] if (a-x)%g==0 and (b-y)%g==0)
assert not direct(sorted(S,key=lambda p:len(full[p])))
print('new obstruction full local root counts', {p:len(full[p]) for p in S},'direct CRT check passed')

from collections import defaultdict
from functools import lru_cache
LIM=17
JCAP=3
@lru_cache(None)
def val(f): return sum(a*3**i for i,a in enumerate(f))
@lru_cache(None)
def mul(f,g):
    h=[0]*(len(f)+len(g)-1)
    for i,a in enumerate(f):
        for j,b in enumerate(g):
            h[i+j]+=a*b
    return tuple(h)
scalar=[set() for _ in range(LIM+1)]
orig=[set() for _ in range(LIM+1)]
scalar[1].add((1,1))
leaf=(0,1,0,1,(1,))
orig[1].add(leaf)
for l in range(2,LIM+1):
    for a in range(1,l):
        b=l-a
        for x,p in scalar[a]:
            for y,t in scalar[b]:
                scalar[l].add((x+y,p+t-1))
                if min(x,y)>1: scalar[l].add((x*y,p+t))
        # active branch on the left; swapping children has same state
        for j,s,q,p,f in orig[a]:
            for y,t in scalar[b]:
                orig[l].add((j,s,q+1,p+t-1,(f[0]+y,)+f[1:]))
            if val(f)>1 and b%3==0 and j+b//3<=JCAP:
                e=b//3
                orig[l].add((j+e,s,q,p+e,(0,)*e+f))
            if a<=b and val(f)>1:
                for k,t,v,h,g in orig[b]:
                    if j+k<=JCAP and val(g)>1:
                        orig[l].add((j+k,s+t,q+v,p+h,mul(f,g)))
# Catalogue: a product region is a bare witness, or a nonempty product
# of active addition gates optionally times a pure power of 3.
cat=[set() for _ in range(LIM+1)]
atom=[set() for _ in range(LIM+1)]
bare=[set() for _ in range(LIM+1)]
cat[1].add(leaf)
for l in range(2,LIM+1):
    for a in range(1,l):
        for j,s,q,p,f in cat[a]:
            for y,t in scalar[l-a]:
                atom[l].add((j,s,q+1,p+t-1,(f[0]+y,)+f[1:]))
    bare[l].update(atom[l])
    for a in range(2,l-1):
        for j,s,q,p,f in atom[a]:
            for k,t,v,h,g in bare[l-a]:
                if j+k<=JCAP:
                    bare[l].add((j+k,s+t,q+v,p+h,mul(f,g)))
    for e in range(min(JCAP,(l-2)//3)+1):
        for j,s,q,p,f in bare[l-3*e]:
            if j+e<=JCAP: cat[l].add((j+e,s,q,p+e,(0,)*e+f))
total=free=0
for l in range(1,LIM+1):
    assert orig[l]==cat[l], (l,len(orig[l]-cat[l]),len(cat[l]-orig[l]))
    total+=len(orig[l])
    for j,s,q,p,f in orig[l]:
        if l==1: continue
        assert s<=q<=l-3*j-s and 2*s<=l-3*j
        if j>0 and f[0]%3:
            free+=1
            assert q>=s+1 and 2*s+1<=l-3*j
            assert p-j>=s
print(f"Matched {total:,} different (L,J,s,q,p,F) states (L <= {LIM}, J <= {JCAP}); {free:,} are 3-free with J > 0.")

def predicted(R,J,s):
    ans=set()
    D=3**J
    if R==2*s+1:
        for j in range(1,s+1):
            ans.add(2**(s-j)*(1+2**j*D))
    if R==2*s+2:
        for j in range(1,s+1):
            h=s-j
            ans.add(2**h*(2+2**j*D))
            ans.add(2**h*(1+3*2**(j-1)*D))
        for j in range(s+1):
            for k in range(1,s-j+1):
                h=s-j-k
                for u in range(J+1):
                    v=J-u
                    if j:
                        ans.add(2**h*(1+2**j*3**u)*(1+2**k*3**v))
                    ans.add(2**h*(1+2**j*3**u*(1+2**k*3**v)))
    return {n for n in ans if n%3}

cases=count=odd=0
for J in range(1,JCAP+1):
    for s in range(1,LIM+1):
        for R in (2*s+1,2*s+2):
            if R+3*J>LIM:continue
            actual={val(f) for j,t,q,p,f in orig[R+3*J] if j==J and s==t and val(f)%3}
            expect=predicted(R,J,s)
            assert actual==expect,(R,J,s,actual-expect,expect-actual)
            if R==2*s+1:assert {n for n in actual if n%2}=={1+2**s*3**J}
            cases+=1
            count+=len(expect)
            odd+=sum(n%2 for n in expect)
print(f'{cases} minimal/next-to-minimal resource profiles, {count} attainable values ({odd} odd), exact equality.')

